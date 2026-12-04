# Spécification du Protocole LiveUX FileManager

Ce dépôt définit le contrat HTTP/JSON/Média canonique partagé par tous les frontends (`@liveux/file-manager`) et backends (PHP pur, Symfony, Node.js/Next.js, Go, Rust) de LiveUX FileManager.

## Points de terminaison du protocole (15 routes + 20 actions)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Invariants de sécurité obligatoires

- Autorisation fail-closed (`403 Forbidden`) par profil, volume, chemin source et destination.
- Validation CSRF via l’en-tête `X-LiveUX-FM-CSRF` ou le champ `_token` sur toutes les requêtes `POST`.
- Normalisation stricte des chemins et confinement des liens symboliques (rejet de `..` et octets NUL).
- En-têtes sûrs : `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Exécuter la suite de conformité

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
