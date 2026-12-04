# Specyfikacja Protokołu LiveUX FileManager

To repozytorium definiuje kanoniczny kontrakt HTTP/JSON/Media współdzielony przez wszystkie frontendy (`@liveux/file-manager`) i backendy (czysty PHP, Symfony, Node.js/Next.js, Go, Rust) LiveUX FileManager.

## Punkty końcowe protokołu (15 tras + 20 akcji)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Obowiązkowe zasady bezpieczeństwa

- Autoryzacja fail-closed (`403 Forbidden`) dla profilu, woluminu oraz ścieżek źródłowej i docelowej.
- Walidacja CSRF nagłówkiem `X-LiveUX-FM-CSRF` lub polem `_token` dla każdego żądania `POST`.
- Ścisła normalizacja ścieżek i izolacja dowiązań symbolicznych (odrzucanie `..` i bajtów NUL).
- Bezpieczne nagłówki: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Uruchamianie testów zgodności

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
