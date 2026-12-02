# 設計書（電脳忍法帖 — ナゾトキ・キャンパス）

## 1. 技術スタック

| 領域 | 採用技術 | 選定理由 |
| --- | --- | --- |
| UIライブラリ | React 19 (JavaScript) | 状態遷移と各ステージの宣言的UI記述に適している |
| ビルドツール | Vite 6 | 高速なHMRとシンプルなVitest統合 |
| CSSフレームワーク | Tailwind CSS v4 + DaisyUI v5 | ユーティリティ設計とセマンティックUIパーツ（`btn`, `badge`, `input`, `card`, `textarea`）を軽量に両立し、カスタムテーマでプロトタイプの世界観を忠実に再現できる |
| 単体・結合テスト | Vitest + Testing Library + jsdom | Vite設定を共有し、純粋関数からReactコンポーネント結合まで高速に検証可能 |
| E2Eテスト | Playwright | 実ブラウザ上で全ルート攻略・コンソール出力・遷移を検証可能 |

---

## 2. アーキテクチャ・ディレクトリ構成

```text
src/
├── App.jsx                         # ゲーム全体の状態管理（ルート・タイマー・ヒント・履歴・タブ・仕様モード）
├── main.jsx                        # React エントリーポイント
├── index.css                       # Tailwind CSS v4 + DaisyUI カスタムテーマ (ninja-desk)
├── data/
│   └── pages.js                    # 全ステージのメタデータ（title, hint, src, console, spec）と定数
├── utils/
│   ├── format.js                   # 入力正規化・経過時間整形・HTMLコメント安全分割
│   ├── router.js                   # 偽ブラウザ用URLパーサー・ドメイン・ルート名定義
│   └── vaultEvaluator.js           # M-3 金庫制御プログラムの安全な静的判定
├── components/
│   ├── Header.jsx                  # タイトル・進行バッジ・仕様モードトグル
│   ├── BrowserFrame.jsx            # 偽ブラウザ枠（ツールバー・タブ・ビュー切替）
│   ├── SpecPanel.jsx               # 仕様モードの設計メモ表示
│   ├── AnswerForm.jsx              # K-1 / M-1 / H-2 共通の回答フォーム
│   └── stages/
│       ├── StageContent.jsx        # パスに応じた各ステージUIの振り分け
│       ├── FileExplorer.jsx        # K-3 ファイル一覧・リネーム・開封UI
│       └── VaultEditor.jsx         # M-3 コード編集・実行・リセットUI
└── __tests__/                      # 単体テスト・結合テスト
```

### コンポーネント・データフロー

```mermaid
flowchart TD
  App["App (状態管理)"]
  Header["Header (ステータス/仕様モード)"]
  Browser["BrowserFrame (アドレスバー/履歴/タブ)"]
  Spec["SpecPanel (仕様メモ)"]
  Stage["StageContent (ステージ振分)"]
  Answer["AnswerForm (K-1/M-1/H-2)"]
  Files["FileExplorer (K-3)"]
  Vault["VaultEditor (M-3)"]

  App --> Header
  App --> Browser
  App --> Spec
  Browser --> Stage
  Stage --> Answer
  Stage --> Files
  Stage --> Vault
```

---

## 3. 状態設計

アプリケーションの状態はすべて `src/App.jsx` に集約し、単方向データフローで子コンポーネントへ渡します。

| State / Ref | 型 | 役割 |
| --- | --- | --- |
| `route` | `'kids' \| 'mid' \| 'high' \| null` | 選択中の難易度ルート |
| `startTime` / `endTime` | `number \| null` | タイマー開始時刻・ゴール到達時刻 |
| `now` | `number` | タイマー進行中のみ 500ms 間隔で更新される現在時刻 |
| `hints` / `hintedPathsRef` | `number` / `Set<string>` | ヒント閲覧回数と閲覧済みパス集合 |
| `history` / `historyIndex` | `string[]` / `number` | 偽ブラウザの遷移履歴スタックと現在位置 |
| `reloadCount` | `number` | 遷移・再読み込み時に増加し、ビューの `key` として子ステージ状態を確実にリセット |
| `activeTab` | `'page' \| 'src' \| 'console' \| 'hint'` | 現在選択中のタブ |
| `specMode` | `boolean` | 仕様メモパネルの表示フラグ |

### React StrictMode 対策

`hintedPathsRef` の更新・ヒント数加算はタブクリックイベント（`handleSelectTab`）内、ゴール時のタイマー停止は遷移ハンドラ（`navigate`）内で行うことで、開発時の `StrictMode` 二重レンダリングによる誤加算や副作用を防止しています。

---

## 4. セキュリティ・堅牢性設計

1. **`eval` / `Function` の排除（M-3 金庫ステージ）**
   - `src/utils/vaultEvaluator.js` でコメント除去と許可パターンの静的照合のみを行い、任意コード実行のリスクを排除しています。
2. **XSS 防止（`dangerouslySetInnerHTML` 不使用）**
   - `ソースを表示` タブのHTMLコメントハイライトは `splitHtmlComments()` により配列へ分割し、React要素として安全に描画しています。
   - 404パスやクエリ値もすべてReactのテキストノードとして自動エスケープされます。
3. **タイマー・非同期遷移のクリーンアップ**
   - `AnswerForm` と `VaultEditor` の正解後 1.1 秒遅延遷移は `useEffect` のクリーンアップで `clearTimeout` し、遷移途中で「戻る」を押した場合の意図しない画面ジャンプを防ぎます。
4. **入力耐性**
   - `parseUrl` は `decodeURIComponent` を `try/catch` で保護し、不正な `%` シーケンスでも例外を投げません。
5. **外部リンクの保護**
   - 近大高専公式サイトリンクには `target="_blank" rel="noopener noreferrer"` を付与しています。

---

## 5. デザイン・テーマ設計

`src/index.css` にて DaisyUI v5 カスタムテーマ `ninja-desk` を定義し、プロトタイプ（`prototype/game.html`）の配色と質感を踏襲しています。

- **背景（藍色の机）**: `#1c2846` / パネル `#25345c`
- **偽ブラウザ本文（紙面）**: `#fbfbf7` / テキスト `#1a2132`
- **アクセント（山吹色）**: `#e9b52b`（仕様モード・注目ボタン・選択時文字色）
- **フォント**: 見出しに `DotGothic16`、本文に `Zen Kaku Gothic New`、アドレスバー・コード表示に `JetBrains Mono`
