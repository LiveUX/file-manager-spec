# Especificação do Protocolo LiveUX FileManager

Este repositório define o contrato HTTP/JSON/Mídia canônico compartilhado por todos os frontends (`@liveux/file-manager`) e backends (PHP puro, Symfony, Node.js/Next.js, Go, Rust) do LiveUX FileManager.

## Endpoints do protocolo (15 rotas + 20 ações)

- `GET /api/list` · `GET /api/tree` · `GET /api/trash` · `GET /api/preview-text` · `GET /api/i18n`
- `POST /api/action` (`createFolder`, `rename`, `clone`, `move`, `bulkMove`, `checkUsage`, `delete`, `restoreTrash`, `purgeTrash`, `emptyTrash`, `saveMetadata`, `saveFileMetadata`, `togglePin`, `extractZip`, `createShareLink`, `suggestFileMetadata`, `quotaDetails`, `clearCache`, `importUrl`, `abortUpload`)
- `POST /upload` · `POST /upload/presign` · `POST /upload/presign/complete` · `POST /upload/presign/abort`
- `POST /image-edit` · `GET /download` · `GET /share` · `POST /zip` · `GET /thumb`

Full OpenAPI 3.1 schema: [`openapi.yaml`](../../openapi.yaml)

## Requisitos obrigatórios de segurança

- Autorização fail-closed (`403 Forbidden`) por perfil, volume, caminho de origem e destino.
- Validação CSRF via cabeçalho `X-LiveUX-FM-CSRF` ou campo `_token` em todas as requisições `POST`.
- Normalização estrita de caminhos e confinamento de symlinks (rejeição de `..` e bytes NUL).
- Cabeçalhos seguros: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.

## Executando a suíte de conformidade

```bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
```
