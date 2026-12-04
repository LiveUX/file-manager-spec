#!/usr/bin/env node
/**
 * LiveUX FileManager HTTP Protocol & Security Conformance Suite
 *
 * Runs language-agnostic black-box tests against ANY LiveUX FileManager backend
 * (Pure PHP, Symfony Bundle, Node.js/Next.js, Go, Rust).
 *
 * Usage:
 *   LIVEUX_FM_BASE_URL=http://127.0.0.1:8090/_liveux-file-manager \
 *   LIVEUX_FM_CSRF_TOKEN=... \
 *   node conformance/run.mjs
 */
import assert from 'node:assert/strict';

const BASE_URL = (process.env.LIVEUX_FM_BASE_URL || '').replace(/\/+$/, '');
const PROFILE = process.env.LIVEUX_FM_PROFILE || 'default';
const VOLUME = process.env.LIVEUX_FM_VOLUME || '';
const CSRF_TOKEN = process.env.LIVEUX_FM_CSRF_TOKEN || '';
const REQUIRE_CSRF = process.env.LIVEUX_FM_REQUIRE_CSRF !== '0';

if (!BASE_URL) {
    console.error('Error: Set LIVEUX_FM_BASE_URL (e.g. http://127.0.0.1:8090/_liveux-file-manager)');
    process.exit(2);
}

const results = [];

async function test(name, fn) {
    const start = performance.now();
    try {
        await fn();
        results.push({ name, ok: true, ms: (performance.now() - start).toFixed(1) });
        console.log(`  PASS  ${name} (${(performance.now() - start).toFixed(1)}ms)`);
    } catch (err) {
        results.push({ name, ok: false, error: err });
        console.error(`  FAIL  ${name}\n        ${err?.message || err}`);
    }
}

function buildQuery(extra = {}) {
    const params = new URLSearchParams({ profile: PROFILE, ...(VOLUME ? { volume: VOLUME } : {}), ...extra });
    return params.toString();
}

function postHeaders(withCsrf = true) {
    const h = {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    };
    if (withCsrf && CSRF_TOKEN) {
        h['X-LiveUX-FM-CSRF'] = CSRF_TOKEN;
    }
    return h;
}

async function apiAction(action, body = {}, withCsrf = true) {
    const res = await fetch(`${BASE_URL}/api/action`, {
        method: 'POST',
        headers: postHeaders(withCsrf),
        body: JSON.stringify({
            action,
            profile: PROFILE,
            ...(VOLUME ? { volume: VOLUME } : {}),
            ...body,
        }),
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
}

const runId = `conformance_${Date.now().toString(36)}`;
const folderName = `${runId}_dir`;
const renamedFolder = `${runId}_dir_renamed`;
const uploadedName = `${runId}_hello.txt`;

console.log(`\nLiveUX FileManager Protocol Conformance Suite`);
console.log(`Target: ${BASE_URL} (profile=${PROFILE}${VOLUME ? `, volume=${VOLUME}` : ''})\n`);

await test('GET /api/list returns canonical directory payload', async () => {
    const res = await fetch(`${BASE_URL}/api/list?${buildQuery({ path: '' })}`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(typeof data.volume, 'string');
    assert.ok(Array.isArray(data.items));
    assert.ok(Array.isArray(data.breadcrumbs));
    assert.equal(typeof data.total, 'number');
    assert.equal(typeof data.page, 'number');
    assert.equal(typeof data.perPage, 'number');
    assert.equal(typeof data.totalPages, 'number');
});

await test('GET /api/list rejects path traversal (../)', async () => {
    const res = await fetch(`${BASE_URL}/api/list?${buildQuery({ path: '../../etc/passwd' })}`);
    assert.ok(res.status >= 400 && res.status < 500, `Expected 4xx, got ${res.status}`);
    const data = await res.json().catch(() => ({}));
    assert.equal(data.ok, false);
});

await test('GET /api/tree returns folder array', async () => {
    const res = await fetch(`${BASE_URL}/api/tree?${buildQuery({ path: '' })}`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.ok(Array.isArray(data.folders));
});

await test('GET /api/i18n serves English and Turkish dictionaries', async () => {
    for (const locale of ['en', 'tr', 'ar']) {
        const res = await fetch(`${BASE_URL}/api/i18n?${buildQuery({ locale })}`);
        assert.equal(res.status, 200);
        const data = await res.json();
        assert.equal(data.ok, true);
        assert.equal(typeof data.messages, 'object');
        assert.ok(Object.keys(data.messages).length >= 50, `Expected >=50 keys for ${locale}`);
    }
});

if (REQUIRE_CSRF && CSRF_TOKEN) {
    await test('POST /api/action rejects missing CSRF token with 403', async () => {
        const { res, data } = await apiAction('createFolder', { parentPath: '', name: 'csrf_should_fail' }, false);
        assert.equal(res.status, 403);
        assert.equal(data.ok, false);
    });
}

await test('POST /api/action createFolder -> rename lifecycle', async () => {
    const create = await apiAction('createFolder', { parentPath: '', name: folderName });
    assert.equal(create.res.status, 200, JSON.stringify(create.data));
    assert.equal(create.data.ok, true);

    const rename = await apiAction('rename', { path: folderName, newName: renamedFolder });
    assert.equal(rename.res.status, 200, JSON.stringify(rename.data));
    assert.equal(rename.data.ok, true);
});

await test('POST /upload -> GET /api/preview-text -> GET /download security headers', async () => {
    const form = new FormData();
    form.append('profile', PROFILE);
    if (VOLUME) form.append('volume', VOLUME);
    form.append('path', renamedFolder);
    form.append('file', new Blob(['Hello LiveUX Conformance!\n'], { type: 'text/plain' }), uploadedName);

    const headers = {};
    if (CSRF_TOKEN) headers['X-LiveUX-FM-CSRF'] = CSRF_TOKEN;

    const up = await fetch(`${BASE_URL}/upload`, { method: 'POST', headers, body: form });
    assert.equal(up.status, 200);
    const upData = await up.json();
    assert.equal(upData.ok, true);

    const filePath = `${renamedFolder}/${uploadedName}`;
    const preview = await fetch(`${BASE_URL}/api/preview-text?${buildQuery({ path: filePath })}`);
    assert.equal(preview.status, 200);
    const pData = await preview.json();
    assert.equal(pData.ok, true);
    assert.ok(pData.content.includes('Hello LiveUX Conformance!'));

    const dl = await fetch(`${BASE_URL}/download?${buildQuery({ path: filePath, inline: '1' })}`);
    assert.equal(dl.status, 200);
    assert.equal(dl.headers.get('x-content-type-options'), 'nosniff');
    const body = await dl.text();
    assert.equal(body, 'Hello LiveUX Conformance!\n');
});

await test('POST /api/action delete -> GET /api/trash -> purge/cleanup', async () => {
    const del = await apiAction('delete', { paths: [renamedFolder] });
    assert.equal(del.res.status, 200, JSON.stringify(del.data));
    assert.equal(del.data.ok, true);

    const trash = await fetch(`${BASE_URL}/api/trash?${buildQuery()}`);
    assert.equal(trash.status, 200);
    const trashData = await trash.json();
    assert.equal(trashData.ok, true);
    assert.ok(Array.isArray(trashData.entries));

    const match = trashData.entries.find((e) => e.name === renamedFolder || e.originalPath === renamedFolder);
    if (match) {
        const purge = await apiAction('purgeTrash', { id: match.id });
        assert.equal(purge.res.status, 200);
        assert.equal(purge.data.ok, true);
    }
});

const failed = results.filter((r) => !r.ok);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} passed.`);
if (failed.length > 0) {
    process.exit(1);
}
