# Specifica del Protocollo LiveUX FileManager

Questo repository definisce il contratto HTTP/JSON/Media canonico condiviso da tutti i frontend (`@liveux/file-manager`) e backend (PHP puro, Symfony, Node.js/Next.js, Go, Rust) di LiveUX FileManager.

## Endpoint del protocollo (15 rotte + 20 azioni)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Requisiti di sicurezza obbligatori

- Autorizzazione fail-closed (`403 Forbidden`) per profilo, volume, percorso sorgente e destinazione.
- Validazione CSRF tramite header `X-LiveUX-FM-CSRF` o parametro `_token` su tutte le richieste `POST`.
- Normalizzazione rigorosa dei percorsi e confinamento dei symlink (rifiuto di `..` e byte NUL).
- Header sicuri: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Esecuzione della suite di conformità

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
