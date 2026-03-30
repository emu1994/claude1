# トレーニング管理アプリ バックエンド

個人ユーザーが日々のトレーニング（筋トレ・有酸素運動・ランニング）を記録・管理・分析するためのRESTful APIサーバーです。

## 技術スタック

| カテゴリ | 技術 | バージョン |
|---|---|---|
| ランタイム | Node.js | 20.x LTS |
| 言語 | TypeScript | 5.x |
| Webフレームワーク | Express.js | 4.x |
| ORM | Prisma | 5.x |
| データベース | MySQL | 8.0 |
| 認証 | JWT (jsonwebtoken) | 9.x |
| バリデーション | Zod | 3.x |
| テスト | Jest + Supertest | 最新安定版 |

## ディレクトリ構成

```
src/
├── config/          # 環境設定、DB接続設定
├── controllers/     # HTTPリクエスト・レスポンス処理
├── services/        # ビジネスロジック
├── repositories/    # データアクセス層（Prismaラッパー）
├── middlewares/     # 認証・バリデーション・エラーハンドリング
├── routes/          # Expressルーター定義
├── schemas/         # Zodバリデーションスキーマ
├── types/           # TypeScript型定義
├── utils/           # ヘルパー関数
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── app.ts           # Expressアプリエントリポイント
```

## セットアップ

### 必要な環境

- Node.js 20.x 以上
- MySQL 8.0

### インストール手順

```bash
# 1. 依存パッケージのインストール
npm install

# 2. 環境変数の設定
cp .env.example .env
# .env を編集して各値を設定

# 3. データベースのマイグレーション
npx prisma migrate dev --name init

# 4. 初期データの投入（システム定義の種目マスター）
npm run prisma:seed

# 5. 開発サーバーの起動
npm run dev
```

### 環境変数

| 変数名 | 説明 | 例 |
|---|---|---|
| `DATABASE_URL` | MySQL接続文字列 | `mysql://user:pass@localhost:3306/training_db` |
| `JWT_SECRET` | JWTアクセストークン用シークレット | ランダム256bit文字列 |
| `JWT_REFRESH_SECRET` | リフレッシュトークン用シークレット | ランダム256bit文字列 |
| `PORT` | サーバーポート番号 | `3000` |
| `NODE_ENV` | 実行環境 | `development` / `production` |
| `CORS_ORIGIN` | 許可するフロントエンドURL | `http://localhost:5173` |

## 利用可能なコマンド

```bash
npm run dev          # 開発サーバー起動（ホットリロード）
npm run build        # TypeScriptのビルド
npm start            # 本番サーバー起動
npm test             # テスト実行
npm run prisma:seed  # 初期データ投入
```

## APIエンドポイント

### 認証

| メソッド | エンドポイント | 説明 | 認証 |
|---|---|---|---|
| POST | `/api/auth/register` | ユーザー登録 | 不要 |
| POST | `/api/auth/login` | ログイン・JWT発行 | 不要 |
| POST | `/api/auth/refresh` | アクセストークン更新 | 不要 |
| POST | `/api/auth/logout` | ログアウト | 不要 |
| GET | `/api/auth/profile` | プロフィール取得 | 必要 |
| PUT | `/api/auth/profile` | プロフィール更新 | 必要 |

### トレーニング記録

| メソッド | エンドポイント | 説明 | 認証 |
|---|---|---|---|
| GET | `/api/workouts` | ワークアウト一覧 | 必要 |
| POST | `/api/workouts` | ワークアウト作成 | 必要 |
| GET | `/api/workouts/:id` | ワークアウト詳細 | 必要 |
| PUT | `/api/workouts/:id` | ワークアウト更新 | 必要 |
| DELETE | `/api/workouts/:id` | ワークアウト削除 | 必要 |

### 種目マスター

| メソッド | エンドポイント | 説明 | 認証 |
|---|---|---|---|
| GET | `/api/exercises` | 種目一覧（カテゴリ・名前・筋群で絞り込み可） | 必要 |
| POST | `/api/exercises` | カスタム種目作成 | 必要 |
| DELETE | `/api/exercises/:id` | カスタム種目削除 | 必要 |

### 有酸素・ランニング記録

| メソッド | エンドポイント | 説明 | 認証 |
|---|---|---|---|
| GET | `/api/cardio` | 有酸素記録一覧 | 必要 |
| POST | `/api/cardio` | 有酸素記録作成 | 必要 |
| GET | `/api/running` | ランニング記録一覧 | 必要 |
| POST | `/api/running` | ランニング記録作成 | 必要 |

### 統計・体重管理

| メソッド | エンドポイント | 説明 | 認証 |
|---|---|---|---|
| GET | `/api/stats/summary` | 週間サマリー | 必要 |
| GET | `/api/stats/progress/:exerciseId` | 種目別進捗（1RM推移） | 必要 |
| GET | `/api/body-metrics` | 体重記録一覧 | 必要 |
| POST | `/api/body-metrics` | 体重記録作成 | 必要 |

## 認証フロー

1. `/api/auth/login` でメール・パスワードを送信
2. アクセストークン（有効期限15分）とリフレッシュトークン（有効期限30日）を受け取る
3. APIリクエスト時は `Authorization: Bearer <アクセストークン>` ヘッダーを付与
4. アクセストークンの期限切れ後は `/api/auth/refresh` でリフレッシュトークンを使って再発行

## セキュリティ

- パスワードは bcrypt（saltRounds=12）でハッシュ化
- Prismaのパラメータ化クエリによるSQLインジェクション防止
- Helmetによるセキュリティヘッダー付与
- レート制限: 15分あたり100リクエスト
- CORS: 環境変数で許可オリジンを制御
