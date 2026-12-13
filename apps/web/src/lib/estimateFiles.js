// Shared rules for the optional estimate-form attachments.
// The browser checks these before upload. The API checks them again.

export const MAX_FILES = 6;
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 32 * 1024 * 1024;
export const BLOB_TTL_DAYS = 14;
// Signed download links max out at 7 days. Stay a minute under that cap.
export const LINK_TTL_MS = (7 * 24 * 60 * 60 * 1000) - (60 * 1000);

const EXT_TO_TYPE = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    heic: 'image/heic',
    heif: 'image/heif',
    webp: 'image/webp',
    pdf: 'application/pdf',
};

export const ALLOWED_CONTENT_TYPES = [...new Set(Object.values(EXT_TO_TYPE))];

export const ACCEPT_ATTR = [
    '.jpg', '.jpeg', '.png', '.heic', '.heif', '.webp', '.pdf',
    'image/jpeg', 'image/png', 'image/heic', 'image/heif', 'image/webp', 'application/pdf',
].join(',');

const STORED_PATH = /^estimates\/[A-Za-z0-9][A-Za-z0-9._-]{0,180}\.(jpg|jpeg|png|heic|heif|webp|pdf)$/;

export const extensionOf = (name) => {
    const base = String(name || '').split(/[/\\]/).pop() || '';
    const dot = base.lastIndexOf('.');
    if (dot <= 0) return '';
    return base.slice(dot + 1).toLowerCase();
};

export const formatBytes = (bytes) => {
    const size = Number(bytes) || 0;
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
    const mb = size / (1024 * 1024);
    return `${mb >= 10 ? Math.round(mb) : mb.toFixed(1)} MB`;
};

export const attachmentLabel = (name) => {
    const cleaned = String(name || 'attachment').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 120);
    return cleaned || 'attachment';
};

export const uploadPathname = (filename) => {
    const ext = extensionOf(filename);
    const base = String(filename || '').split(/[/\\]/).pop() || 'file';
    const stem = base.slice(0, Math.max(0, base.length - (ext.length + 1)))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40) || 'file';
    return `estimates/${stem}.${ext}`;
};

export const isEstimatePathname = (pathname) => typeof pathname === 'string' && STORED_PATH.test(pathname);

const looseType = (reported, expected) => {
    if (!reported || reported === 'application/octet-stream') return true;
    if (reported === 'image/heic-sequence' || reported === 'image/heif-sequence') {
        return expected === 'image/heic' || expected === 'image/heif';
    }
    if (reported === 'image/jpg' || reported === 'image/pjpeg') return expected === 'image/jpeg';
    return false;
};

export const inspectFile = (file) => {
    const name = String(file?.name || 'That file');
    const expected = EXT_TO_TYPE[extensionOf(name)];
    if (!expected) {
        return { ok: false, error: `${name} must be a JPG, PNG, HEIC, WEBP, or PDF.` };
    }
    const reported = String(file?.type || '').toLowerCase();
    if (reported && reported !== expected && !looseType(reported, expected)) {
        return { ok: false, error: `${name} must be a JPG, PNG, HEIC, WEBP, or PDF.` };
    }
    if (!Number.isFinite(file?.size) || file.size <= 0) {
        return { ok: false, error: `${name} is empty.` };
    }
    if (file.size > MAX_FILE_BYTES) {
        return { ok: false, error: `${name} is too large. Each file must be 8 MB or smaller.` };
    }
    return { ok: true, contentType: expected };
};

export const mergeFiles = (current, incoming) => {
    const next = [...current];
    const errors = [];
    for (const file of incoming) {
        if (next.length >= MAX_FILES) {
            errors.push('You can attach up to 6 files.');
            break;
        }
        const inspected = inspectFile(file);
        if (!inspected.ok) {
            errors.push(inspected.error);
            continue;
        }
        const duplicate = next.some((item) => (
            item.name === file.name && item.size === file.size && item.lastModified === file.lastModified
        ));
        if (duplicate) continue;
        const total = next.reduce((sum, item) => sum + item.size, 0) + file.size;
        if (total > MAX_TOTAL_BYTES) {
            errors.push('Those files together must be 32 MB or smaller.');
            continue;
        }
        next.push(file);
    }
    return { files: next, error: errors[0] || '' };
};

export const selectionError = (files) => {
    if (!files?.length) return '';
    if (files.length > MAX_FILES) return 'You can attach up to 6 files.';
    const total = files.reduce((sum, file) => sum + file.size, 0);
    if (total > MAX_TOTAL_BYTES) return 'Those files together must be 32 MB or smaller.';
    for (const file of files) {
        const inspected = inspectFile(file);
        if (!inspected.ok) return inspected.error;
    }
    return '';
};

const allowedExtension = (pathname) => Boolean(EXT_TO_TYPE[extensionOf(pathname)]);

export const storedTypeAllowed = (contentType, pathname) => {
    const type = String(contentType || '').toLowerCase();
    if (ALLOWED_CONTENT_TYPES.includes(type)) return true;
    if ((!type || type === 'application/octet-stream') && allowedExtension(pathname)) return true;
    return false;
};
