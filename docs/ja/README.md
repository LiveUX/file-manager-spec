# LiveUX FileManager プロトコル仕様

このリポジトリは、すべての LiveUX FileManager フロントエンド（`@liveux/file-manager`）およびバックエンド（Pure PHP、Symfony、Node.js/Next.js、Go、Rust）で共有される標準 HTTP/JSON/メディアプロトコルを定義します。

## プロトコルエンドポイント（15ルート + 20アクション）

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## 必須セキュリティ要件

- プロファイル・ボリューム・ソースパス・宛先パスごとのフェイルクローズ認可（`403 Forbidden`）。
- すべての `POST` リクエストに対する `X-LiveUX-FM-CSRF` ヘッダーまたは `_token` による CSRF 検証。
- 厳格なパス正規化およびシンボリックリンク隔離（`..` や NUL バイトを拒否）。
- 安全なメディア配信ヘッダー：`X-Content-Type-Options: nosniff`、`Content-Security-Policy: sandbox`、`Cache-Control: private, no-store`。

## 適合性テストスイートの実行

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
