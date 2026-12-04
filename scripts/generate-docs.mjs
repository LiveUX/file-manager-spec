import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DOCS = {
    en: {
        title: 'LiveUX FileManager Protocol Specification',
        intro: 'This repository defines the canonical HTTP/JSON/Media contract shared by all LiveUX FileManager frontends (`@liveux/file-manager`) and backends (Pure PHP, Symfony, Node.js/Next.js, Go, Rust).',
        endpointsTitle: 'Protocol Endpoints (15 Routes + 20 Actions)',
        securityTitle: 'Mandatory Security Invariants',
        securityItems: [
            'Fail-closed authorization (`403 Forbidden`) per profile, volume, source path, and destination path.',
            'CSRF validation via `X-LiveUX-FM-CSRF` header or `_token` form parameter on all `POST` requests.',
            'Strict path normalization & OS-level symlink confinement (reject `..`, NUL bytes, control chars, dot-segments).',
            'Safe media delivery headers: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Running the Conformance Suite',
    },
    tr: {
        title: 'LiveUX FileManager Protokol Spesifikasyonu',
        intro: 'Bu depo, tüm LiveUX FileManager önyüzleri (`@liveux/file-manager`) ile arka uçları (Saf PHP, Symfony, Node.js/Next.js, Go, Rust) arasındaki resmi HTTP/JSON/Medya sözleşmesini tanımlar.',
        endpointsTitle: 'Protokol Uç Noktaları (15 Rota + 20 Aksiyon)',
        securityTitle: 'Zorunlu Güvenlik Kuralları',
        securityItems: [
            'Profil, disk (volume), kaynak ve hedef yol bazında fail-closed yetkilendirme (`403 Forbidden`).',
            'Tüm `POST` isteklerinde `X-LiveUX-FM-CSRF` başlığı veya `_token` alanı ile CSRF doğrulaması.',
            'Katı yol normalizasyonu ve symlink hapsi (`..`, NUL baytları, kontrol karakterleri reddedilir).',
            'Güvenli medya başlıkları: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Uyumluluk Test Paketini Çalıştırma',
    },
    fr: {
        title: 'Spécification du Protocole LiveUX FileManager',
        intro: 'Ce dépôt définit le contrat HTTP/JSON/Média canonique partagé par tous les frontends (`@liveux/file-manager`) et backends (PHP pur, Symfony, Node.js/Next.js, Go, Rust) de LiveUX FileManager.',
        endpointsTitle: 'Points de terminaison du protocole (15 routes + 20 actions)',
        securityTitle: 'Invariants de sécurité obligatoires',
        securityItems: [
            'Autorisation fail-closed (`403 Forbidden`) par profil, volume, chemin source et destination.',
            'Validation CSRF via l’en-tête `X-LiveUX-FM-CSRF` ou le champ `_token` sur toutes les requêtes `POST`.',
            'Normalisation stricte des chemins et confinement des liens symboliques (rejet de `..` et octets NUL).',
            'En-têtes sûrs : `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Exécuter la suite de conformité',
    },
    de: {
        title: 'LiveUX FileManager Protokoll-Spezifikation',
        intro: 'Dieses Repository definiert den kanonischen HTTP/JSON/Media-Vertrag für alle LiveUX FileManager Frontends (`@liveux/file-manager`) und Backends (Reines PHP, Symfony, Node.js/Next.js, Go, Rust).',
        endpointsTitle: 'Protokoll-Endpunkte (15 Routen + 20 Aktionen)',
        securityTitle: 'Verbindliche Sicherheitsanforderungen',
        securityItems: [
            'Fail-Closed-Autorisierung (`403 Forbidden`) pro Profil, Volume, Quell- und Zielpfad.',
            'CSRF-Prüfung über den Header `X-LiveUX-FM-CSRF` oder das Feld `_token` bei allen `POST`-Anfragen.',
            'Strikte Pfadnormalisierung und Symlink-Eingrenzung (`..`, NUL-Bytes und Steuerzeichen werden abgelehnt).',
            'Sichere Antwort-Header: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Konformitätstest-Suite ausführen',
    },
    es: {
        title: 'Especificación del Protocolo LiveUX FileManager',
        intro: 'Este repositorio define el contrato HTTP/JSON/Media canónico compartido por todos los frontends (`@liveux/file-manager`) y backends (PHP puro, Symfony, Node.js/Next.js, Go, Rust) de LiveUX FileManager.',
        endpointsTitle: 'Endpoints del protocolo (15 rutas + 20 acciones)',
        securityTitle: 'Reglas obligatorias de seguridad',
        securityItems: [
            'Autorización fail-closed (`403 Forbidden`) por perfil, volumen, ruta origen y destino.',
            'Validación CSRF mediante la cabecera `X-LiveUX-FM-CSRF` o el parámetro `_token` en toda petición `POST`.',
            'Normalización estricta de rutas y confinamiento de enlaces simbólicos (rechazo de `..` y bytes NUL).',
            'Cabeceras seguras: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Ejecutar la suite de conformidad',
    },
    ar: {
        title: 'مواصفات بروتوكول LiveUX FileManager',
        intro: 'يحدد هذا المستودع عقد HTTP/JSON/الوسائط القياسي المشترك بين جميع واجهات LiveUX FileManager (`@liveux/file-manager`) والخدمات الخلفية (PHP الخالص، Symfony، Node.js/Next.js، Go، Rust).',
        endpointsTitle: 'نقاط نهاية البروتوكول (15 مساراً + 20 إجراءً)',
        securityTitle: 'متطلبات الأمان الإلزامية',
        securityItems: [
            'تفويض آمن افتراضياً (`403 Forbidden`) لكل ملف تعريف ووحدة تخزين ومسار مصدر وهدف.',
            'التحقق من CSRF عبر الترويسة `X-LiveUX-FM-CSRF` أو الحقل `_token` في جميع طلبات `POST`.',
            'تطبيع صارم للمسارات وعزل الروابط الرمزية (رفض `..` وبايتات NUL وأحرف التحكم).',
            'ترويسات تسليم آمنة: `X-Content-Type-Options: nosniff` و `Content-Security-Policy: sandbox` و `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'تشغيل اختبارات المطابقة',
    },
    it: {
        title: 'Specifica del Protocollo LiveUX FileManager',
        intro: 'Questo repository definisce il contratto HTTP/JSON/Media canonico condiviso da tutti i frontend (`@liveux/file-manager`) e backend (PHP puro, Symfony, Node.js/Next.js, Go, Rust) di LiveUX FileManager.',
        endpointsTitle: 'Endpoint del protocollo (15 rotte + 20 azioni)',
        securityTitle: 'Requisiti di sicurezza obbligatori',
        securityItems: [
            'Autorizzazione fail-closed (`403 Forbidden`) per profilo, volume, percorso sorgente e destinazione.',
            'Validazione CSRF tramite header `X-LiveUX-FM-CSRF` o parametro `_token` su tutte le richieste `POST`.',
            'Normalizzazione rigorosa dei percorsi e confinamento dei symlink (rifiuto di `..` e byte NUL).',
            'Header sicuri: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Esecuzione della suite di conformità',
    },
    pt: {
        title: 'Especificação do Protocolo LiveUX FileManager',
        intro: 'Este repositório define o contrato HTTP/JSON/Mídia canônico compartilhado por todos os frontends (`@liveux/file-manager`) e backends (PHP puro, Symfony, Node.js/Next.js, Go, Rust) do LiveUX FileManager.',
        endpointsTitle: 'Endpoints do protocolo (15 rotas + 20 ações)',
        securityTitle: 'Requisitos obrigatórios de segurança',
        securityItems: [
            'Autorização fail-closed (`403 Forbidden`) por perfil, volume, caminho de origem e destino.',
            'Validação CSRF via cabeçalho `X-LiveUX-FM-CSRF` ou campo `_token` em todas as requisições `POST`.',
            'Normalização estrita de caminhos e confinamento de symlinks (rejeição de `..` e bytes NUL).',
            'Cabeçalhos seguros: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Executando a suíte de conformidade',
    },
    nl: {
        title: 'LiveUX FileManager Protocolspecificatie',
        intro: 'Deze repository definieert het canonieke HTTP/JSON/Media-contract voor alle LiveUX FileManager frontends (`@liveux/file-manager`) en backends (Puur PHP, Symfony, Node.js/Next.js, Go, Rust).',
        endpointsTitle: 'Protocol-endpoints (15 routes + 20 acties)',
        securityTitle: 'Verplichte beveiligingsregels',
        securityItems: [
            'Fail-closed autorisatie (`403 Forbidden`) per profiel, volume, bron- en doelpad.',
            'CSRF-validatie via de header `X-LiveUX-FM-CSRF` of `_token` bij alle `POST`-verzoeken.',
            'Strikte padnormalisatie en symlink-afscherming (weiger `..` en NUL-bytes).',
            'Veilige headers: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'De conformiteitssuite uitvoeren',
    },
    pl: {
        title: 'Specyfikacja Protokołu LiveUX FileManager',
        intro: 'To repozytorium definiuje kanoniczny kontrakt HTTP/JSON/Media współdzielony przez wszystkie frontendy (`@liveux/file-manager`) i backendy (czysty PHP, Symfony, Node.js/Next.js, Go, Rust) LiveUX FileManager.',
        endpointsTitle: 'Punkty końcowe protokołu (15 tras + 20 akcji)',
        securityTitle: 'Obowiązkowe zasady bezpieczeństwa',
        securityItems: [
            'Autoryzacja fail-closed (`403 Forbidden`) dla profilu, woluminu oraz ścieżek źródłowej i docelowej.',
            'Walidacja CSRF nagłówkiem `X-LiveUX-FM-CSRF` lub polem `_token` dla każdego żądania `POST`.',
            'Ścisła normalizacja ścieżek i izolacja dowiązań symbolicznych (odrzucanie `..` i bajtów NUL).',
            'Bezpieczne nagłówki: `X-Content-Type-Options: nosniff`, `Content-Security-Policy: sandbox`, `Cache-Control: private, no-store`.',
        ],
        conformanceTitle: 'Uruchamianie testów zgodności',
    },
    ja: {
        title: 'LiveUX FileManager プロトコル仕様',
        intro: 'このリポジトリは、すべての LiveUX FileManager フロントエンド（`@liveux/file-manager`）およびバックエンド（Pure PHP、Symfony、Node.js/Next.js、Go、Rust）で共有される標準 HTTP/JSON/メディアプロトコルを定義します。',
        endpointsTitle: 'プロトコルエンドポイント（15ルート + 20アクション）',
        securityTitle: '必須セキュリティ要件',
        securityItems: [
            'プロファイル・ボリューム・ソースパス・宛先パスごとのフェイルクローズ認可（`403 Forbidden`）。',
            'すべての `POST` リクエストに対する `X-LiveUX-FM-CSRF` ヘッダーまたは `_token` による CSRF 検証。',
            '厳格なパス正規化およびシンボリックリンク隔離（`..` や NUL バイトを拒否）。',
            '安全なメディア配信ヘッダー：`X-Content-Type-Options: nosniff`、`Content-Security-Policy: sandbox`、`Cache-Control: private, no-store`。',
        ],
        conformanceTitle: '適合性テストスイートの実行',
    },
    zh_CN: {
        title: 'LiveUX FileManager 协议规范',
        intro: '本仓库定义了所有 LiveUX FileManager 前端（`@liveux/file-manager`）与后端（纯 PHP、Symfony、Node.js/Next.js、Go、Rust）共享的标准 HTTP/JSON/媒体协议。',
        endpointsTitle: '协议端点（15 个路由 + 20 个操作）',
        securityTitle: '强制安全要求',
        securityItems: [
            '按配置、存储卷、源路径和目标路径执行默认拒绝（Fail-Closed）授权（`403 Forbidden`）。',
            '所有 `POST` 请求必须通过 `X-LiveUX-FM-CSRF` 请求头或 `_token` 字段验证 CSRF。',
            '严格路径规范化与符号链接隔离（拒绝 `..`、NUL 字节及控制字符）。',
            '安全响应头：`X-Content-Type-Options: nosniff`、`Content-Security-Policy: sandbox`、`Cache-Control: private, no-store`。',
        ],
        conformanceTitle: '运行一致性测试套件',
    },
};

for (const [locale, d] of Object.entries(DOCS)) {
    const dir = path.join(ROOT, 'docs', locale);
    fs.mkdirSync(dir, { recursive: true });
    const md = `# ${d.title}

${d.intro}

## ${d.endpointsTitle}

- \`GET /api/list\` · \`GET /api/tree\` · \`GET /api/trash\` · \`GET /api/preview-text\` · \`GET /api/i18n\`
- \`POST /api/action\` (\`createFolder\`, \`rename\`, \`clone\`, \`move\`, \`bulkMove\`, \`checkUsage\`, \`delete\`, \`restoreTrash\`, \`purgeTrash\`, \`emptyTrash\`, \`saveMetadata\`, \`saveFileMetadata\`, \`togglePin\`, \`extractZip\`, \`createShareLink\`, \`suggestFileMetadata\`, \`quotaDetails\`, \`clearCache\`, \`importUrl\`, \`abortUpload\`)
- \`POST /upload\` · \`POST /upload/presign\` · \`POST /upload/presign/complete\` · \`POST /upload/presign/abort\`
- \`POST /image-edit\` · \`GET /download\` · \`GET /share\` · \`POST /zip\` · \`GET /thumb\`

Full OpenAPI 3.1 schema: [\`openapi.yaml\`](../../openapi.yaml)

## ${d.securityTitle}

${d.securityItems.map((i) => `- ${i}`).join('\n')}

## ${d.conformanceTitle}

\`\`\`bash
npm test
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager npm run conformance
\`\`\`
`;
    fs.writeFileSync(path.join(dir, 'README.md'), md, 'utf8');
}
console.log(`Generated docs for ${Object.keys(DOCS).length} locales.`);
