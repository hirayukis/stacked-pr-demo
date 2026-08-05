# stacked-pr-demo

GitHub Stacked Pull Requests の体験用デモリポジトリです。

シンプルなショッピングアシスタント Web アプリに、商品検索機能を **4 層のスタック PR** で追加するシナリオを実演します。

## セットアップ

```bash
npm install
npm test       # テスト実行
npm start      # サーバー起動 → http://localhost:3000
```

## スタック構成

| Layer | Branch | 内容 |
|-------|--------|------|
| L1 | `feat/catalog-data` | 商品カタログ型定義 + データアクセス |
| L2 | `feat/search-api` | 検索 API エンドポイント |
| L3 | `feat/chat-grounding` | チャットと API の結線 |
| L4 | `feat/grounded-ui` | 商品カード UI + 状態管理 |

## 関連記事

- [Turn one giant AI-generated pull request to a reviewable stack](https://github.blog/engineering/turn-one-giant-ai-generated-pull-request-to-a-reviewable-stack/)
