# LiveUX FileManager Protocolspecificatie

Deze repository definieert het canonieke HTTP/JSON/Media-contract voor alle LiveUX FileManager frontends (`@liveux/file-manager`) en backends (Puur PHP, Symfony, Node.js/Next.js, Go, Rust).

## Protocol-endpoints (15 routes + 20 acties)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Verplichte beveiligingsregels

- Fail-closed autorisatie (`403 Forbidden`) per profiel, volume, bron- en doelpad.
- CSRF-validatie via de header `X-LiveUX-FM-CSRF` of `_token` bij alle `POST`-verzoeken.
- Strikte padnormalisatie en symlink-afscherming (weiger `..` en NUL-bytes).
- Veilige headers: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## De conformiteitssuite uitvoeren

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
