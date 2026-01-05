# Strapi Hello World Plugin

Strapi 5用のシンプルなHello Worldプラグインです。

## インストール

### ローカルプラグインとして使用

1. このプラグインをStrapiプロジェクトの `src/plugins/hello-world` にコピーします。

2. `config/plugins.ts` にプラグインを追加：

```typescript
export default {
  'hello-world': {
    enabled: true,
    resolve: './src/plugins/hello-world'
  },
};
```

3. Strapiを再起動します。

### npm パッケージとして使用

```bash
npm install strapi-plugin-hello-world
```

## 使い方

### API エンドポイント

プラグインは以下のエンドポイントを提供します：

- `GET /api/hello-world` - Hello Worldメッセージを取得
- `GET /api/hello-world/greet/:name` - パーソナライズされた挨拶を取得

### レスポンス例

```json
{
  "message": "Hello World from Strapi!",
  "timestamp": "2025-01-05T00:00:00.000Z"
}
```

```json
{
  "message": "Hello, John!",
  "timestamp": "2025-01-05T00:00:00.000Z"
}
```

### 管理パネル

プラグインをインストールすると、管理パネルの左メニューに「Hello World」が表示されます。

## 設定

`config/plugins.ts` でカスタムメッセージを設定できます：

```typescript
export default {
  'hello-world': {
    enabled: true,
    resolve: './src/plugins/hello-world',
    config: {
      message: 'カスタムメッセージ！'
    }
  },
};
```

## 開発

```bash
# 依存関係のインストール
npm install

# 開発モードで監視
npm run watch

# ビルド
npm run build
```

## ファイル構造

```
strapi-plugin-hello-world/
├── admin/
│   └── src/
│       ├── components/
│       │   ├── Initializer.tsx
│       │   └── PluginIcon.tsx
│       ├── pages/
│       │   ├── App.tsx
│       │   └── HomePage.tsx
│       ├── translations/
│       │   ├── en.json
│       │   └── ja.json
│       ├── utils/
│       │   └── getTranslation.ts
│       ├── index.ts
│       └── pluginId.ts
├── server/
│   └── src/
│       ├── controllers/
│       │   ├── hello-world.ts
│       │   └── index.ts
│       ├── routes/
│       │   └── index.ts
│       ├── services/
│       │   ├── hello-world.ts
│       │   └── index.ts
│       ├── bootstrap.ts
│       ├── config.ts
│       ├── destroy.ts
│       ├── index.ts
│       └── register.ts
├── package.json
├── tsconfig.json
└── README.md
```

## ライセンス

MIT
