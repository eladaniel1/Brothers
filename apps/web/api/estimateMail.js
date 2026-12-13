import { attachmentLabel, formatBytes } from '../src/lib/estimateFiles.js';

const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const buildEstimateEmail = ({ name, rows, files = [] }) => {
    const textLines = rows.map(([label, value]) => `${label}: ${value}`);
    if (files.length) {
        textLines.push('Files (download links expire in 7 days):');
        for (const file of files) {
            textLines.push(`- ${file.filename} (${file.sizeLabel}): ${file.url}`);
        }
    }
    const text = textLines.join('\n');
    const table = rows.map(([label, value]) => (
        `<tr><th style="text-align:left;padding:6px 16px 6px 0;vertical-align:top;font-family:sans-serif;font-size:14px;">${escapeHtml(label)}</th>`
        + `<td style="padding:6px 0;font-family:sans-serif;font-size:14px;">${escapeHtml(value)}</td></tr>`
    )).join('');
    const fileHtml = files.length
        ? `<h2 style="font-family:sans-serif;font-size:16px;">Files</h2><p style="font-family:sans-serif;font-size:14px;">Download links expire in 7 days.</p><ul>${files.map((file) => (
            `<li style="font-family:sans-serif;font-size:14px;"><a href="${escapeHtml(file.url)}">${escapeHtml(file.filename)}</a> (${escapeHtml(file.sizeLabel)})</li>`
        )).join('')}</ul>`
        : '';
    const html = `<!DOCTYPE html><html><body><h1 style="font-family:sans-serif;font-size:18px;">Estimate request from ${escapeHtml(name)}</h1><table style="border-collapse:collapse;">${table}</table>${fileHtml}</body></html>`;
    return { text, html };
};

export const fileLink = ({ filename, size, url }) => ({
    filename: attachmentLabel(filename),
    sizeLabel: formatBytes(size),
    url,
});
