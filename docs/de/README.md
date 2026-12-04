# LiveUX FileManager Protokoll-Spezifikation

Dieses Repository definiert den kanonischen HTTP/JSON/Media-Vertrag für alle LiveUX FileManager Frontends (`@liveux/file-manager`) und Backends (Reines PHP, Symfony, Node.js/Next.js, Go, Rust).

## Protokoll-Endpunkte (15 Routen + 20 Aktionen)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Verbindliche Sicherheitsanforderungen

- Fail-Closed-Autorisierung (`403 Forbidden`) pro Profil, Volume, Quell- und Zielpfad.
- CSRF-Prüfung über den Header `X-LiveUX-FM-CSRF` oder das Feld `_token` bei allen `POST`-Anfragen.
- Strikte Pfadnormalisierung und Symlink-Eingrenzung (`..`, NUL-Bytes und Steuerzeichen werden abgelehnt).
- Sichere Antwort-Header: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Konformitätstest-Suite ausführen

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
