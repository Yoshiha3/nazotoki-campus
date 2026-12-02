# ナゾトキ・キャンパス（電脳忍法帖）

サイト探索型のWeb謎解き脱出ゲームです。画面内の偽ブラウザ（`https://ninja-net.ktc`）を操作し、URLの書き換え・HTMLソース閲覧・コンソール解析・ファイル拡張子変更・コード改変などを通じて、近大高専の公式サイトへたどり着くことを目指します。

公開リンク: https://yoshiha3.github.io/nazotoki-campus/

## 技術スタック

- **React (JavaScript)**
- **Tailwind CSS v4** + **DaisyUI v5**
- **Vite**
- **Vitest** + **Testing Library**（単体テスト・結合テスト）
- **Playwright**（E2Eテスト）

## クイックスタート

```bash
npm install
npm run dev
```

### テスト実行

```bash
# 単体テスト + 結合テスト
npm test

# E2Eテスト
npm run test:e2e

# 全テスト一括実行
npm run test:all
```

## ドキュメント

- [仕様書](docs/specification.md) — ルート・全ステージ仕様、偽ブラウザ機能、判定ルール
- [設計書](docs/design.md) — アーキテクチャ、状態管理、セキュリティ設計、テーマ構成
- [テストドキュメント](docs/testing.md) — 単体・結合・E2E のテスト方針とケース一覧
- [使い方ガイド](docs/usage.md) — セットアップ、プレイヤー操作、展示運営ガイド
