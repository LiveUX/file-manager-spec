import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED_LOCALES = ['ar', 'de', 'en', 'es', 'fr', 'it', 'ja', 'nl', 'pl', 'pt', 'tr', 'zh_CN'];

test('all 12 locale i18n JSON catalogs exist and have 100% key parity', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/manifest.json'), 'utf8'));
    assert.deepEqual(manifest.locales, EXPECTED_LOCALES);

    const enCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/en.json'), 'utf8'));
    const enKeys = Object.keys(enCatalog).sort();
    assert.ok(enKeys.length >= 450, `Expected >=450 keys, got ${enKeys.length}`);

    for (const locale of EXPECTED_LOCALES) {
        const filePath = path.join(ROOT, `i18n/${locale}.json`);
        assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
        const catalog = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        const keys = Object.keys(catalog).sort();
        assert.deepEqual(keys, enKeys, `Key mismatch in locale ${locale}`);
        for (const [k, v] of Object.entries(catalog)) {
            assert.equal(typeof v, 'string', `Non-string value for ${locale}.${k}`);
            assert.ok(v.trim().length > 0, `Empty value for ${locale}.${k}`);
        }
    }
});

test('all 6 icon sets, _ui icons, and _folder_badges are bundled', () => {
    for (const setName of ['classic', 'windows11', 'macos', 'linux', 'minimal', 'vscode']) {
        const dir = path.join(ROOT, 'icons', setName);
        assert.ok(fs.existsSync(path.join(dir, 'folder.svg')), `Missing ${setName}/folder.svg`);
        assert.ok(fs.existsSync(path.join(dir, 'file.svg')), `Missing ${setName}/file.svg`);
    }
    const uiIcons = fs.readdirSync(path.join(ROOT, 'icons/_ui')).filter((f) => f.endsWith('.svg'));
    assert.ok(uiIcons.length >= 45, `Expected >=45 UI icons, got ${uiIcons.length}`);
    const badges = fs.readdirSync(path.join(ROOT, 'icons/_folder_badges')).filter((f) => f.endsWith('.svg'));
    assert.ok(badges.length >= 14, `Expected >=14 folder badges, got ${badges.length}`);
});

test('all 12 language docs directories exist with README.md', () => {
    for (const locale of EXPECTED_LOCALES) {
        const docPath = path.join(ROOT, 'docs', locale, 'README.md');
        assert.ok(fs.existsSync(docPath), `Missing doc: ${docPath}`);
        const content = fs.readFileSync(docPath, 'utf8');
        assert.ok(content.trim().length >= 150, `Doc too short: ${docPath}`);
    }
});
