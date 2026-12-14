/* global process */
// Vercel serverless function. Delivers estimate and contact form posts.
// Requires RESEND_API_KEY and ESTIMATE_FROM_EMAIL (a sender Resend has
// verified for brothersremodelers.com). Without them the function returns
// 503 and does not pretend the lead was sent.
// Recipient defaults to support@; override with ESTIMATE_TO_EMAIL.
// Optional photos and PDFs are uploaded to a private Blob store first.
// This function emails 7-day download links. It does not receive the file bytes.

import { head, issueSignedToken, presignUrl, setTtl } from '@vercel/blob';
import { buildEstimateEmail, fileLink } from './estimateMail.js';
import {
    BLOB_TTL_DAYS,
    LINK_TTL_MS,
    MAX_FILE_BYTES,
    MAX_FILES,
    MAX_TOTAL_BYTES,
    isEstimatePathname,
    storedTypeAllowed,
} from '../src/lib/estimateFiles.js';

const TO = process.env.ESTIMATE_TO_EMAIL || 'support@brothersremodelers.com';
const UPLOAD_NOT_CONFIGURED = 'File upload is not set up yet. You can still send this form without files.';

const clean = (value, max = 2000) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);

const readJson = (req) => {
    const body = req.body;
    if (typeof body === 'string') {
        try {
            return JSON.parse(body || '{}');
        } catch {
            return {};
        }
    }
    return body || {};
};

const attachmentError = (body) => {
    if (body.attachments == null) return { files: [] };
    if (!Array.isArray(body.attachments)) {
        return { error: 'The attached files could not be read. Remove them and try again.' };
    }
    if (body.attachments.length > MAX_FILES) {
        return { error: 'You can attach up to 6 files.' };
    }
    let total = 0;
    const files = [];
    for (const item of body.attachments) {
        const pathname = item && item.pathname;
        const size = Number(item && item.size);
        if (!isEstimatePathname(pathname) || !Number.isFinite(size) || size <= 0 || size > MAX_FILE_BYTES) {
            return { error: 'One of those files could not be accepted. Remove it and try a JPG, PNG, HEIC, WEBP, or PDF under 8 MB.' };
        }
        total += size;
        if (total > MAX_TOTAL_BYTES) {
            return { error: 'Those files together must be 32 MB or smaller.' };
        }
        files.push({
            pathname,
            filename: item.filename,
            size,
        });
    }
    return { files };
};

const verifyFiles = async (files) => {
    if (!files.length) return { links: [] };
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
        return { error: UPLOAD_NOT_CONFIGURED, status: 503 };
    }
    const verified = [];
    for (const file of files) {
        let meta;
        try {
            meta = await head(file.pathname, { access: 'private' });
        } catch {
            return { error: 'One of those files did not finish uploading. Please attach it again.', status: 400 };
        }
        if (!meta || meta.pathname !== file.pathname || !storedTypeAllowed(meta.contentType, meta.pathname)) {
            return { error: 'One of those files could not be accepted. Remove it and try a JPG, PNG, HEIC, WEBP, or PDF under 8 MB.', status: 400 };
        }
        if (meta.size > MAX_FILE_BYTES) {
            return { error: 'One of those files is too large. Each file must be 8 MB or smaller.', status: 400 };
        }
        verified.push({ ...file, size: meta.size, pathname: meta.pathname });
    }
    const total = verified.reduce((sum, file) => sum + file.size, 0);
    if (total > MAX_TOTAL_BYTES) {
        return { error: 'Those files together must be 32 MB or smaller.', status: 400 };
    }
    const validUntil = Date.now() + LINK_TTL_MS;
    let issued;
    try {
        issued = await issueSignedToken({
            operations: ['get'],
            validUntil,
        });
    } catch {
        return { error: UPLOAD_NOT_CONFIGURED, status: 503 };
    }
    const links = [];
    for (const file of verified) {
        try {
            await setTtl(file.pathname, { access: 'private', ttlDays: BLOB_TTL_DAYS });
        } catch {
            // The lead still goes out if the expiry could not be set.
        }
        const signed = await presignUrl(issued, {
            operation: 'get',
            pathname: file.pathname,
            access: 'private',
            validUntil,
        });
        links.push(fileLink({ filename: file.filename, size: file.size, url: signed.presignedUrl }));
    }
    return { links };
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ ok: false, error: 'Use POST.' });
    }

    const body = readJson(req);

    // Bots fill the hidden field. Pretend the lead was accepted and do not send.
    if (clean(body.company_website, 300)) {
        return res.status(200).json({ ok: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 180);
    const phone = clean(body.phone, 40);
    if (!name || !email || !phone) {
        return res.status(400).json({ ok: false, error: 'Name, email, and phone are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    }

    const requested = attachmentError(body);
    if (requested.error) {
        return res.status(400).json({ ok: false, error: requested.error });
    }
    const stored = await verifyFiles(requested.files);
    if (stored.error) {
        return res.status(stored.status || 400).json({ ok: false, error: stored.error });
    }

    const key = process.env.RESEND_API_KEY;
    const from = process.env.ESTIMATE_FROM_EMAIL;
    if (!key || !from) {
        return res.status(503).json({
            ok: false,
            error: 'Email delivery is not configured. Set RESEND_API_KEY and ESTIMATE_FROM_EMAIL.',
        });
    }

    const rows = [
        ['Name', name],
        ['Email', email],
        ['Phone', phone],
        ['City / ZIP', clean(body.city, 80)],
        ['Service', /whole[\s-]*home/i.test(clean(body.service, 120)) ? 'Remodel' : clean(body.service, 120)],
        ['Budget', clean(body.budget, 80)],
        ['Timeline', clean(body.timeline, 80)],
        ['Source page', clean(body.source_page, 180)],
    ];
    const { text, html } = buildEstimateEmail({ name, rows, files: stored.links });

    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            from,
            to: [TO],
            reply_to: email,
            subject: `Estimate request from ${name}`,
            text,
            html,
        }),
    });

    if (!response.ok) {
        return res.status(502).json({ ok: false, error: 'The message could not be sent. Please call us.' });
    }
    return res.status(200).json({ ok: true });
}
