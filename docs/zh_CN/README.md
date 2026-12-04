# LiveUX FileManager 协议规范

本仓库定义了所有 LiveUX FileManager 前端（`@liveux/file-manager`）与后端（纯 PHP、Symfony、Node.js/Next.js、Go、Rust）共享的标准 HTTP/JSON/媒体协议。

## 协议端点（15 个路由 + 20 个操作）

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## 强制安全要求

- 按配置、存储卷、源路径和目标路径执行默认拒绝（Fail-Closed）授权（`403 Forbidden`）。
- 所有 `POST` 请求必须通过 `X-LiveUX-FM-CSRF` 请求头或 `_token` 字段验证 CSRF。
- 严格路径规范化与符号链接隔离（拒绝 `..`、NUL 字节及控制字符）。
- 安全响应头：`X-Content-Type-Options: nosniff`、`Content-Security-Policy: sandbox`、`Cache-Control: private, no-store`。

## 运行一致性测试套件

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
