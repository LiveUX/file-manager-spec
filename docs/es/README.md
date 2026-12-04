# Especificación del Protocolo LiveUX FileManager

Este repositorio define el contrato HTTP/JSON/Media canónico compartido por todos los frontends (`@liveux/file-manager`) y backends (PHP puro, Symfony, Node.js/Next.js, Go, Rust) de LiveUX FileManager.

## Endpoints del protocolo (15 rutas + 20 acciones)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Reglas obligatorias de seguridad

- Autorización fail-closed (`403 Forbidden`) por perfil, volumen, ruta origen y destino.
- Validación CSRF mediante la cabecera `X-LiveUX-FM-CSRF` o el parámetro `_token` en toda petición `POST`.
- Normalización estricta de rutas y confinamiento de enlaces simbólicos (rechazo de `..` y bytes NUL).
- Cabeceras seguras: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Ejecutar la suite de conformidad

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
