# LiveUX FileManager Protokol Spesifikasyonu

Bu depo, tüm LiveUX FileManager önyüzleri (`@liveux/file-manager`) ile arka uçları (Saf PHP, Symfony, Node.js/Next.js, Go, Rust) arasındaki resmi HTTP/JSON/Medya sözleşmesini tanımlar.

## Protokol Uç Noktaları (15 Rota + 20 Aksiyon)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Zorunlu Güvenlik Kuralları

- Profil, disk (volume), kaynak ve hedef yol bazında fail-closed yetkilendirme (`403 Forbidden`).
- Tüm `POST` isteklerinde `X-LiveUX-FM-CSRF` başlığı veya `_token` alanı ile CSRF doğrulaması.
- Katı yol normalizasyonu ve symlink hapsi (`..`, NUL baytları, kontrol karakterleri reddedilir).
- Güvenli medya başlıkları: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Uyumluluk Test Paketini Çalıştırma

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
