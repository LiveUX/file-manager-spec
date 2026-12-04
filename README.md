# LiveUX FileManager Protocol Specification

<p>
  <a href="https://github.com/LiveUX/file-manager-spec/actions/workflows/ci.yml"><img src="https://github.com/LiveUX/file-manager-spec/actions/workflows/ci.yml/badge.svg" alt="CI Status"></a>
  <a href="https://liveux.github.io/file-manager-playground/"><img src="https://img.shields.io/badge/Live_Demo-Interactive_Playground-0EA5E9?style=flat-square" alt="Live Demo"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=flat-square" alt="MIT License"></a>
</p>

**Canonical OpenAPI 3.1 HTTP/JSON/Media specification, 12-language UI catalogs (499 keys), 6 SVG icon sets, and executable HTTP/Security Conformance Test Suite** shared across the entire LiveUX FileManager ecosystem.

**Documentation (12 Languages):**
[English](docs/en/README.md) · [Türkçe](docs/tr/README.md) · [Français](docs/fr/README.md) · [Deutsch](docs/de/README.md) · [Español](docs/es/README.md) · [العربية](docs/ar/README.md) · [Italiano](docs/it/README.md) · [Português](docs/pt/README.md) · [Nederlands](docs/nl/README.md) · [Polski](docs/pl/README.md) · [日本語](docs/ja/README.md) · [简体中文](docs/zh_CN/README.md)

## Ecosystem Repositories

| Repository | Stack | Role |
| :--- | :--- | :--- |
| `LiveUX/file-manager-spec` | OpenAPI 3.1, JSON, SVG | Shared protocol, 12-language i18n catalogs, icon assets & conformance suite |
| `LiveUX/file-manager-js` | TypeScript, React, Vite, Next.js, Web Components | Framework-agnostic UI core, React/Next bindings, Node/Edge server adapter, 9 editor adapters |
| [`LiveUX/file-manager-playground`](https://github.com/LiveUX/file-manager-playground) | Pure HTML/CSS/JS ([Live Demo](https://liveux.github.io/file-manager-playground/)) | Zero-backend live interactive playground (IndexedDB) + 12-language demo |
| `LiveUX/file-manager-php` | Pure PHP 8.3+ (PSR-7/14/16 + SAPI) | Framework-agnostic PHP backend (zero external deps for local disk; optional Flysystem for S3/R2/GCS) |
| `LiveUX/file-manager-bundle` | Symfony 6.4/7.x/8.x | Full Symfony UX TwigComponent + EasyAdmin + Doctrine + Symfony AI bundle |
| `LiveUX/file-manager-go` | Go (`net/http`, `os.OpenRoot`) | High-performance Go backend adapter |
| `LiveUX/file-manager-rs` | Rust (`tower`/`axum`, OpenDAL) | High-performance Rust backend crate |

## Contents

- [`openapi.yaml`](openapi.yaml) — Complete OpenAPI 3.1 specification (15 HTTP endpoints + 20 `POST /api/action` commands).
- [`i18n/`](i18n/) — 12 flattened UTF-8 JSON catalogs (`ar, de, en, es, fr, it, ja, nl, pl, pt, tr, zh_CN`, 499 keys each) + `manifest.json`.
- [`icons/`](icons/) — 6 MIT SVG icon sets (`classic`, `windows11`, `macos`, `linux`, `minimal`, `vscode`), 49 `_ui` icons, and 14 `_folder_badges`.
- [`conformance/run.mjs`](conformance/run.mjs) — Black-box HTTP & security conformance suite runnable against any backend implementation.

## Running Tests & Conformance

```bash
# Verify 12-language key parity, SVG assets, and 12-language docs parity
npm test

# Validate any running backend against the LiveUX protocol
LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager \
LIVEUX_FM_CSRF_TOKEN=your-csrf-token \
npm run conformance
```

## License

MIT License — see [LICENSE](LICENSE).
