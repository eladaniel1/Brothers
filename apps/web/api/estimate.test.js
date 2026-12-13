/* global process */
import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import handler from './estimate.js';
import uploadHandler from './estimate-upload.js';
import { buildEstimateEmail } from './estimateMail.js';
import { inspectFile, isEstimatePathname, mergeFiles, uploadPathname } from '../src/lib/estimateFiles.js';

const originalFetch = globalThis.fetch;
const env = { ...process.env };

const mockRes = () => {
    const res = { statusCode: 200, payload: null, headers: {} };
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };
    res.json = (payload) => {
        res.payload = payload;
        return res;
    };
    res.setHeader = (key, value) => {
        res.headers[key] = value;
    };
    return res;
};

const post = (body) => handler({ method: 'POST', body }, mockRes());

const file = (name, size, type = '') => ({ name, size, type, lastModified: 1 });

afterEach(() => {
    globalThis.fetch = originalFetch;
    process.env = { ...env };
});

describe('estimate files', () => {
    it('accepts a photo with no browser type and rejects the wrong type and size', () => {
        assert.equal(inspectFile(file('kitchen.heic', 2000)).ok, true);
        assert.equal(inspectFile(file('plan.pdf', 2000, 'application/pdf')).contentType, 'application/pdf');
        assert.match(inspectFile(file('notes.txt', 20, 'text/plain')).error, /JPG, PNG, HEIC, WEBP, or PDF/);
        assert.match(inspectFile(file('photo.jpg', 9 * 1024 * 1024, 'image/jpeg')).error, /8 MB/);
    });

    it('keeps a valid file when another file in the same selection is rejected', () => {
        const result = mergeFiles([], [
            file('ok.png', 1000, 'image/png'),
            file('bad.exe', 1000),
        ]);
        assert.equal(result.files.length, 1);
        assert.match(result.error, /bad.exe/);
    });

    it('builds an estimates pathname and only accepts that folder', () => {
        assert.equal(uploadPathname('My Kitchen.HEIC'), 'estimates/my-kitchen.heic');
        assert.equal(isEstimatePathname('estimates/my-kitchen-AbC123.heic'), true);
        assert.equal(isEstimatePathname('../secrets.pdf'), false);
        assert.equal(isEstimatePathname('estimates/../note.pdf'), false);
    });
});

describe('estimate email', () => {
    it('leaves out the project description and the file section when nothing was attached', () => {
        const { text, html } = buildEstimateEmail({
            name: 'Ada <script>',
            rows: [['Name', 'Ada <script>'], ['Phone', '8135550100']],
        });
        assert.equal(text.includes('Details'), false);
        assert.equal(text.includes('Files'), false);
        assert.equal(html.includes('Details'), false);
        assert.equal(html.includes('<script>'), false);
        assert.match(html, /Ada &lt;script&gt;/);
    });

    it('adds download links only when files were stored', () => {
        const { text, html } = buildEstimateEmail({
            name: 'Ada',
            rows: [['Name', 'Ada']],
            files: [{ filename: 'kitchen.jpg', sizeLabel: '1.2 MB', url: 'https://example.private.blob.vercel-storage.com/a?sig=1' }],
        });
        assert.match(text, /kitchen.jpg \(1\.2 MB\)/);
        assert.match(html, /href="https:\/\/example\.private\.blob\.vercel-storage\.com\/a\?sig=1"/);
        assert.match(text, /expire in 7 days/);
    });
});

describe('estimate handler', () => {
    it('sends the same lead email without a details row when no files are attached', async () => {
        process.env.RESEND_API_KEY = 'test-key';
        process.env.ESTIMATE_FROM_EMAIL = 'estimates@brothersremodelers.com';
        delete process.env.BLOB_READ_WRITE_TOKEN;
        let sent;
        globalThis.fetch = async (url, init) => {
            sent = { url, body: JSON.parse(init.body) };
            return { ok: true };
        };
        const res = await post({
            name: 'Ada Lovelace',
            email: 'ada@example.com',
            phone: '8135550100',
            city: '33613',
            service: 'Kitchen',
            budget: 'Not sure yet',
            timeline: 'Within 3 months',
            message: 'This old field should not appear',
            source_page: '/contact/',
        });
        assert.equal(res.statusCode, 200);
        assert.equal(res.payload.ok, true);
        assert.equal(sent.url, 'https://api.resend.com/emails');
        assert.equal(sent.body.subject, 'Estimate request from Ada Lovelace');
        assert.equal(sent.body.to[0], 'support@brothersremodelers.com');
        assert.equal(sent.body.reply_to, 'ada@example.com');
        assert.equal(sent.body.text.includes('Details'), false);
        assert.equal(sent.body.text.includes('This old field'), false);
        assert.match(sent.body.text, /City \/ ZIP: 33613/);
        assert.match(sent.body.text, /Service: Kitchen/);
    });

    it('writes Remodel when an older whole-home label is submitted', async () => {
        process.env.RESEND_API_KEY = 'test-key';
        process.env.ESTIMATE_FROM_EMAIL = 'estimates@brothersremodelers.com';
        let sent;
        globalThis.fetch = async (url, init) => {
            sent = JSON.parse(init.body);
            return { ok: true };
        };
        const res = await post({
            name: 'Ada',
            email: 'ada@example.com',
            phone: '8135550100',
            service: 'Whole-home remodel',
        });
        assert.equal(res.statusCode, 200);
        assert.match(sent.text, /Service: Remodel/);
        assert.equal(sent.text.includes('Whole'), false);
    });

    it('rejects a bad attachment before emailing', async () => {
        process.env.RESEND_API_KEY = 'test-key';
        process.env.ESTIMATE_FROM_EMAIL = 'estimates@brothersremodelers.com';
        let called = false;
        globalThis.fetch = async () => {
            called = true;
            return { ok: true };
        };
        const res = await post({
            name: 'Ada',
            email: 'ada@example.com',
            phone: '8135550100',
            attachments: [{ pathname: 'https://evil.example/file.pdf', filename: 'file.pdf', size: 100 }],
        });
        assert.equal(res.statusCode, 400);
        assert.equal(called, false);
    });

    it('tells the customer to send without files when storage is not configured', async () => {
        delete process.env.BLOB_READ_WRITE_TOKEN;
        const res = await post({
            name: 'Ada',
            email: 'ada@example.com',
            phone: '8135550100',
            attachments: [{ pathname: 'estimates/kitchen.jpg', filename: 'kitchen.jpg', size: 1000 }],
        });
        assert.equal(res.statusCode, 503);
        assert.match(res.payload.error, /without files/);
    });

    it('still accepts a honeypot submission without emailing', async () => {
        let called = false;
        globalThis.fetch = async () => {
            called = true;
            return { ok: true };
        };
        const res = await post({
            name: 'Bot',
            email: 'bot@example.com',
            phone: '8135550100',
            company_website: 'https://spam.example',
        });
        assert.equal(res.statusCode, 200);
        assert.equal(called, false);
    });
});

describe('estimate upload route', () => {
    it('says storage is not configured instead of accepting a file', async () => {
        delete process.env.BLOB_READ_WRITE_TOKEN;
        const res = mockRes();
        await uploadHandler({ method: 'POST', body: { type: 'blob.generate-client-token' } }, res);
        assert.equal(res.statusCode, 503);
        assert.match(res.payload.error, /without files/);
    });
});
