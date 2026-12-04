# مواصفات بروتوكول LiveUX FileManager

يحدد هذا المستودع عقد HTTP/JSON/الوسائط القياسي المشترك بين جميع واجهات LiveUX FileManager (`@liveux/file-manager`) والخدمات الخلفية (PHP الخالص، Symfony، Node.js/Next.js، Go، Rust).

## نقاط نهاية البروتوكول (15 مساراً + 20 إجراءً)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## متطلبات الأمان الإلزامية

- تفويض آمن افتراضياً (`403 Forbidden`) لكل ملف تعريف ووحدة تخزين ومسار مصدر وهدف.
- التحقق من CSRF عبر الترويسة `X-LiveUX-FM-CSRF` أو الحقل `_token` في جميع طلبات `POST`.
- تطبيع صارم للمسارات وعزل الروابط الرمزية (رفض `..` وبايتات NUL وأحرف التحكم).
- ترويسات تسليم آمنة: `X-Content-Type-Options: nosniff` و `Content-Security-Policy: sandbox` و `Cache-Control: private, no-store`.

## تشغيل اختبارات المطابقة

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
