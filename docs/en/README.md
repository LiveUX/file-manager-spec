# LiveUX FileManager Protocol Specification

This repository defines the canonical HTTP/JSON/Media contract shared by all LiveUX FileManager frontends (`@liveux/file-manager`) and backends (Pure PHP, Symfony, Node.js/Next.js, Go, Rust).

## Protocol Endpoints (15 Routes + 20 Actions)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Mandatory Security Invariants

- Fail-closed authorization (`403 Forbidden`) per profile, volume, source path, and destination path.
- CSRF validation via `X-LiveUX-FM-CSRF` header or `_token` form parameter on all `POST` requests.
- Strict path normalization & OS-level symlink confinement (reject `..`, NUL bytes, control chars, dot-segments).
- Safe media delivery headers: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Running the Conformance Suite

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
