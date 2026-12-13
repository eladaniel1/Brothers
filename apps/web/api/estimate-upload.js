/* global process */
// Browser uploads for the estimate form. The file bytes go to Vercel Blob,
// not through this function, so they are not limited by the 4.5 MB request cap.
// Requires BLOB_READ_WRITE_TOKEN from a private Blob store connected to this project.
// The form has no account, so this route is public and only allows the
// estimates/ folder, the photo and PDF types, and the size cap below.

import { handleUpload } from '@vercel/blob/client';
import {
    ALLOWED_CONTENT_TYPES,
    BLOB_TTL_DAYS,
    MAX_FILE_BYTES,
    isEstimatePathname,
} from '../src/lib/estimateFiles.js';

const NOT_CONFIGURED = 'File upload is not set up yet. You can still send this form without files.';

const readJson = (req) => {
    const body = req.body;
    if (body == null || body === '') return null;
    if (typeof body === 'string') {
        try {
            return JSON.parse(body);
        } catch {
            return null;
        }
    }
    return body;
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Use POST.' });
    }
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
        return res.status(503).json({ error: NOT_CONFIGURED });
    }
    const body = readJson(req);
    if (!body || typeof body !== 'object') {
        return res.status(400).json({ error: 'The upload request was not valid.' });
    }
    try {
        const json = await handleUpload({
            body,
            request: req,
            onBeforeGenerateToken: async (pathname) => {
                if (!isEstimatePathname(pathname)) {
                    throw new Error('That file name is not allowed.');
                }
                return {
                    addRandomSuffix: true,
                    allowedContentTypes: ALLOWED_CONTENT_TYPES,
                    maximumSizeInBytes: MAX_FILE_BYTES,
                    ttlDays: BLOB_TTL_DAYS,
                    validUntil: Date.now() + (15 * 60 * 1000),
                };
            },
        });
        return res.status(200).json(json);
    } catch (error) {
        const message = error instanceof Error ? error.message : '';
        const safe = message === 'That file name is not allowed.'
            ? message
            : 'That file could not be uploaded. Use a JPG, PNG, HEIC, WEBP, or PDF under 8 MB.';
        return res.status(400).json({ error: safe });
    }
}
