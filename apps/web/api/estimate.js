/* global process */
// Vercel serverless function. Delivers estimate and contact form posts.
// Requires RESEND_API_KEY and ESTIMATE_FROM_EMAIL (a sender Resend has
// verified for brothersremodelers.com). Without them the function returns
// 503 and does not pretend the lead was sent.
// Recipient defaults to support@; override with ESTIMATE_TO_EMAIL.

const TO = process.env.ESTIMATE_TO_EMAIL || 'support@brothersremodelers.com';

const clean = (value, max = 2000) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);

const escapeHtml = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ ok: false, error: 'Use POST.' });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    // Bots fill the hidden field. Pretend the lead was accepted and do not send.
    if (clean(body.company_website, 300)) {
        return res.status(200).json({ ok: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 180);
    const phone = clean(body.phone, 40);
    const message = clean(body.message, 4000);
    if (!name || !email || !phone) {
        return res.status(400).json({ ok: false, error: 'Name, email, and phone are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    }

    const key = process.env.RESEND_API_KEY;
    const from = process.env.ESTIMATE_FROM_EMAIL;
    if (!key || !from) {
        return res.status(503).json({
            ok: false,
            error: 'Email delivery is not configured. Set RESEND_API_KEY and ESTIMATE_FROM_EMAIL.',
        });
    }

    const fields = [
        ['Name', name],
        ['Email', email],
        ['Phone', phone],
        ['City / ZIP', clean(body.city, 80)],
        ['Service', clean(body.service, 120)],
        ['Budget', clean(body.budget, 80)],
        ['Timeline', clean(body.timeline, 80)],
        ['Source page', clean(body.source_page, 180)],
        ['Details', message || '(no details)'],
    ];
    const text = fields.map(([label, value]) => `${label}: ${value}`).join('\n');
    const rows = fields.map(([label, value]) => (
        `<tr><th style="text-align:left;padding:6px 16px 6px 0;vertical-align:top;font-family:sans-serif;font-size:14px;">${escapeHtml(label)}</th>`
        + `<td style="padding:6px 0;font-family:sans-serif;font-size:14px;">${escapeHtml(value)}</td></tr>`
    )).join('');
    const html = `<!DOCTYPE html><html><body><h1 style="font-family:sans-serif;font-size:18px;">Estimate request from ${escapeHtml(name)}</h1><table style="border-collapse:collapse;">${rows}</table></body></html>`;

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
