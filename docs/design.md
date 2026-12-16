# 設計書（ナゾトキ・キャンパス）

## 1. 技術スタック

| 領域 | 採用技術 | 選定理由 |
| --- | --- | --- |
| UIライブラリ | React 19 (JavaScript) | 状態遷移と各ステージの宣言的UI記述に適している |
| ビルドツール | Vite 6 | 高速なHMRとシンプルなVitest統合 |
| CSSフレームワーク | Tailwind CSS v4 | `@theme` の色トークンと `@layer components` の最小共通クラスにより、余分なUIライブラリ依存なしでプロトタイプの世界観を軽量に再現できる |
| 単体・結合テスト | Vitest + Testing Library + jsdom | Vite設定を共有し、純粋関数からReactコンポーネント結合まで高速に検証可能 |
| E2Eテスト | Playwright | 実ブラウザ上で全4コース攻略・画面操作・レスポンシブ幅を検証可能 |

---

## 2. アーキテクチャ・ディレクトリ構成

コースデータと汎用ステージUIを分離するレジストリ構造を採用しており、問題の差し替え・コース追加をデータ定義の編集中心で行えます。

```text
src/
├── App.jsx                         # ゲーム全体の状態管理（プレイ記録・タイマー・履歴・タブ・仕様モード）
├── main.jsx                        # React エントリーポイント
├── index.css                       # Tailwind CSS v4（@theme色トークン・共通ボタンクラス）
├── data/
│   ├── common.js                   # 共通定数・ホーム/ゴール/robots.txt/404メタデータ
│   └── courses/
│       ├── index.js                # 4コース登録レジストリ・パス解決 (resolvePage)
│       ├── kids.js                 # 小学生向けコース定義 (K-1〜K-3, K-2b)
│       ├── jhs.js                  # 中学生向けコース定義 (J-1〜J-3)
│       ├── students.js             # 近大高専生向けコース定義 (S-1〜S-3, S-3g)
│       └── adults.js               # 一般の方向けコース定義 (A-1〜A-3)
├── utils/
│   ├── router.js                   # 偽ブラウザ用URLパーサー・パス正規化・ドメイン定数
│   ├── format.js                   # 回答正規化・経過時間整形・HTMLコメント安全分割
│   ├── answerJudge.js              # テキスト回答の正誤判定
│   ├── codeMatcher.js              # C言語・CSS編集ステージの安全な静的文字列判定
│   └── storage.js                  # sessionStorage によるプレイ記録の保存・復元・検証
├── components/
│   ├── Header.jsx                  # タイトル・進行バッジ・仕様モードトグル
│   ├── BrowserFrame.jsx            # 偽ブラウザ枠（ツールバー・履歴・タブ・ソース/コンソール/ヒント表示）
│   ├── SpecPanel.jsx               # 仕様モードの設計メモ表示
│   ├── Footer.jsx                  # 注意書き・操作ヒント
│   ├── AnswerForm.jsx              # テキスト入力ステージ共通の回答フォーム
│   └── stages/
│       ├── StageRenderer.jsx       # ページ種別・stage.type に応じたディスパッチとブロック描画
│       ├── HomeStage.jsx           # ホーム（4コース選択カード・遊び方・体験分野）
│       ├── GoalStage.jsx           # ゴール（プレイ記録・近大高専公式サイトリンク・再挑戦）
│       ├── NotFoundStage.jsx       # 404 Not Found 画面
│       ├── TextInputStage.jsx      # テキスト入力型ステージ (text-input)
│       ├── UrlExploreStage.jsx     # URL探索型ステージ (url-explore)
│       ├── FileExplorerStage.jsx   # ファイルリネーム・開封ステージ (file-rename)
│       ├── CssEditorStage.jsx      # CSS編集・プレビューステージ (css-edit)
│       ├── CodeMatchStage.jsx      # コード修正・擬似実行ステージ (code-match)
│       └── QueryGateStage.jsx      # URLクエリ権限判定ステージ (query-gate)
└── __tests__/                      # 単体テスト・結合テスト
```

### コンポーネント・データフロー

```mermaid
flowchart TD
  App["App (状態管理 / sessionStorage連携)"]
  Header["Header (ステータス / 仕様モード)"]
  Browser["BrowserFrame (アドレスバー / 履歴 / タブ)"]
  Spec["SpecPanel (仕様メモ)"]
  Footer["Footer"]
  Renderer["StageRenderer (種別ディスパッチ)"]
  Special["HomeStage / GoalStage / NotFoundStage"]
  Stages["6種の汎用ステージUI (text-input / url-explore / file-rename / css-edit / code-match / query-gate)"]

  App --> Header
  App --> Browser
  App --> Spec
  App --> Footer
  Browser --> Renderer
  Renderer --> Special
  Renderer --> Stages
```

---

## 3. 状態設計

アプリケーションの状態は `src/App.jsx` に集約し、単方向データフローで子コンポーネントへ渡します。プレイ進行記録は `src/utils/storage.js` を通じて `sessionStorage`（キー: `nazotoki.play`、`version: 1`）へ永続化し、タブ再読み込み時にもルート・経過時間・ヒント回数を復元します。

| State | 型 | 役割 |
| --- | --- | --- |
| `playRecord` | `{ version, routeId, startedAt, endedAt, hintStageIds } \| null` | 進行中またはクリア済みのプレイ記録（`sessionStorage` 同期） |
| `now` | `number` | 進行中（`endedAt === null`）のみ 500ms 間隔で更新される現在時刻 |
| `history` / `historyIndex` | `string[]` / `number` | 偽ブラウザの遷移履歴スタックと現在位置 |
| `reloadCount` | `number` | 遷移・再読み込み時に増加し、`viewKey` として子ステージ状態を確実にリセット |
| `activeTab` | `'page' \| 'src' \| 'console' \| 'hint'` | 現在選択中のタブ |
| `specMode` | `boolean` | 仕様メモパネルの表示フラグ |

### 状態遷移と StrictMode 対策

- **計測開始**: いずれかのコースのステージ 1（`isFirstStage`）へ到達した際、未開始・別コース・クリア済みであれば新規記録を作成する。同じ進行中コースのステージ 1 に戻った場合は継続する。
- **計測終了**: 進行中に `/goal` へ到達した時点で `endedAt` を 1 回だけ確定する。未計測のまま直接 `/goal` を開いた場合は記録欄を表示しない。
- **ヒント重複防止**: ヒント加算はタブクリックイベント（`handleSelectTab`）内で行い、`hintStageIds` にステージ ID を記録することで同一ステージでの重複加算および React StrictMode 二重レンダリングによる誤加算を防止する。

---

## 4. セキュリティ・堅牢性設計

1. **`eval` / `Function`・DOM への任意 CSS 注入の排除**
   - `src/utils/codeMatcher.js` の `evaluateCodeMatch`（C 言語修正）と `evaluateCssMatch`（CSS 編集）は、コメント除去と静的文字列パターン照合のみで判定し、任意コード実行やスタイル注入のリスクを排除しています。
2. **XSS 防止（`dangerouslySetInnerHTML` 不使用）**
   - `ソースを表示` タブの HTML コメントハイライトは `splitHtmlComments()` により配列へ分割し、React 要素として安全に描画しています。
   - 404 パスやクエリ値もすべて React のテキストノードとして自動エスケープされます。
3. **タイマー・非同期遷移のクリーンアップと多重送信防止**
   - `AnswerForm` と `CodeMatchStage` は正解後に `solved` 状態で入力・送信ボタンを無効化し、`TRANSITION_DELAY_MS`（2.6 秒）後に自動遷移します。遷移途中でページ移動した場合は `useEffect` のクリーンアップで `clearTimeout` します。
4. **URL・ストレージ入力耐性**
   - `parseUrl` / `normalizePath` は `decodeURIComponent` を `try/catch` で保護し、不正な `%` シーケンスでも例外を投げません。正規ドメイン（`https://ninja-net.ktc`）以外の `http(s)://...` はそのまま保持して 404 とします。
   - `storage.js` は破損 JSON・未知バージョン・不正コース ID を自動破棄し、`sessionStorage` が利用できない環境でもメモリ上で動作を継続します。
5. **外部リンクの保護**
   - 近大高専公式サイトリンクには `target="_blank" rel="noopener noreferrer"` を付与しています。

---

## 5. デザイン・テーマ設計

`src/index.css` の `@theme` にて色トークンを定義し、`@layer components` に最小限の共通ボタンクラス（`btn-accent` / `btn-primary` / `btn-sub`）を集約することで、プロトタイプ（`prototype/game.html`）の配色と質感を踏襲しています。

- **背景（藍色の机）**: `night` (`#1c2846`) / パネル `night-2` (`#25345c`)
- **偽ブラウザ本文（紙面）**: `paper` (`#fbfbf7`) / テキスト `ink` (`#1a2132`) / 枠 `chrome` (`#e4e8f1`)・`chrome-dark` (`#d3d9e6`)
- **アクセント（山吹色）**: `yama` (`#e9b52b`)（仕様モード・注目ボタン・選択時文字色）
- **フォント**: 見出しに `DotGothic16`、本文に `Zen Kaku Gothic New`、アドレスバー・コード・行列表示に `JetBrains Mono`
