// Build-time prerendering. Runs AFTER `vite build` has emitted the client
// bundle to dist/apps/web. It renders every route listed in the sitemap to
// static HTML (full content + react-helmet head: title, meta description,
// canonical link, JSON-LD scripts) and writes one index.html per route,
// leaving the React bundle in place so the app hydrates on top.
//
// Invoked from the package.json `build` script and apps/web/vercel.json.
import path from 'node:path';
import fs from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { createServer } from 'vite';

const root = process.cwd();
// PRERENDER_OUT_DIR lets a host build into its own folder (Vercel uses apps/web/dist).
const outDir = path.resolve(root, process.env.PRERENDER_OUT_DIR || '../../dist/apps/web');

process.env.NODE_ENV = 'production';

const vite = await createServer({
    root,
    logLevel: 'error',
    server: { middlewareMode: true },
    appType: 'custom',
});

try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const { getRoutes } = await vite.ssrLoadModule('/src/prerenderRoutes.js');
    const routes = getRoutes();

    const builtTemplatePath = path.join(outDir, 'index.html');
    const sourceTemplatePath = path.join(root, 'index.html');
    const templatePath = existsSync(builtTemplatePath) ? builtTemplatePath : sourceTemplatePath;
    const template = await fs.readFile(templatePath, 'utf-8');

    let succeeded = 0;
    const failed = [];

    for (const route of routes) {
        try {
            const { html: appHtml, helmet } = render(route);

            const headInjection = [
                helmet.title ? helmet.title.toString() : '',
                helmet.meta ? helmet.meta.toString() : '',
                helmet.link ? helmet.link.toString() : '',
                helmet.script ? helmet.script.toString() : '',
            ].join('');

            // Guarantee a canonical link on every prerendered route: pages that
            // do not declare one in their own <Helmet> get one derived from the route.
            // Every non-root canonical uses a trailing slash so it matches the sitemap.
            const canonicalUrl = route === '/' ? 'https://brothersremodelers.com/' : `https://brothersremodelers.com${route.endsWith('/') ? route : `${route}/`}`;
            const canonicalTag = `<link data-prerender="canonical" rel="canonical" href="${canonicalUrl}" />`;
            const finalHead = /rel="canonical"/.test(headInjection) ? headInjection : `${headInjection}${canonicalTag}`;

            const html = template
                // Drop the empty placeholder title/description so Helmet's are authoritative.
                .replace(/<title>[\s\S]*?<\/title>/i, '')
                .replace(/<meta\s+name="description"[^>]*>/i, '')
                .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
                .replace('</head>', `${finalHead}</head>`);

            const rel = route === '/' ? 'index.html' : `${route.replace(/^\//, '').replace(/\/+$/, '')}/index.html`;
            const filePath = path.join(outDir, rel);
            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await fs.writeFile(filePath, html, 'utf-8');
            succeeded += 1;
        } catch (err) {
            failed.push({ route, message: err?.message || String(err) });
        }
    }

    console.log(`Prerendered ${succeeded}/${routes.length} routes -> ${path.relative(root, outDir) || outDir}`);
    if (failed.length) {
        console.error('Prerender failures:');
        for (const f of failed) {
            console.error(`  ${f.route}: ${f.message}`);
        }
        process.exitCode = 1;
    }

    // Prerender a standalone 404.html from the catch-all NotFoundPage so the
    // host can serve it (with a real 404 status via ErrorDocument) for any URL
    // that has no prerendered page. The route is intentionally unknown so the
    // StaticRouter falls through to the "*" route.
    try {
        const { html: appHtml, helmet } = render('/__not_found__');

        const headInjection = [
            helmet.title ? helmet.title.toString() : '',
            helmet.meta ? helmet.meta.toString() : '',
            helmet.link ? helmet.link.toString() : '',
            helmet.script ? helmet.script.toString() : '',
        ].join('');

        // Guarantee a noindex robots directive on the 404 page so unknown URLs
        // are never indexed, even if the component's Helmet output is missing.
        const noindexTag = '<meta name="robots" content="noindex, nofollow" />';
        const final404Head = /name="robots"/.test(headInjection) ? headInjection : `${headInjection}${noindexTag}`;

        const html = template
            .replace(/<title>[\s\S]*?<\/title>/i, '')
            .replace(/<meta\s+name="description"[^>]*>/i, '')
            .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
            .replace('</head>', `${final404Head}</head>`);

        const filePath = path.join(outDir, '404.html');
        await fs.writeFile(filePath, html, 'utf-8');
        console.log(`Prerendered 404 page -> ${path.relative(root, filePath)}`);
    } catch (err) {
        console.error(`404 page prerender failed: ${err?.message || String(err)}`);
        process.exitCode = 1;
    }

    // Write an Apache/LiteSpeed .htaccess into the build output so the deployed
    // origin returns a real HTTP 404 (serving /404.html) for unknown URLs
    // instead of a soft-200 SPA fallback to /index.html. The site is fully
    // prerendered, so every real route already has its own index.html file and
    // no SPA fallback is needed.
    try {
        const htaccessPath = path.join(outDir, '.htaccess');
        const htaccess = [
            '# Brothers Remodelers — prerendered multi-page site.',
            '<IfModule mod_rewrite.c>',
            '    RewriteEngine On',
            '# 301 redirect the Sarasota County Lakewood Ranch page to the Manatee',
            '# County page (the canonical one). Runs before the 404 rule.',
            '    RewriteRule ^service-areas/?$ /areas-we-serve/ [R=301,L]',
            '    RewriteRule ^services/roofing(/.*)?$ /services/ [R=301,L]',
            '    RewriteRule ^services/roof-repair(/.*)?$ /services/ [R=301,L]',
            '    RewriteRule ^services/roof-insulation(/.*)?$ /services/ [R=301,L]',
            '    RewriteRule ^areas-we-serve/sarasota/university-park/?$ /areas-we-serve/manatee/university-park/ [R=301,L]',
            '    RewriteRule ^areas-we-serve/sarasota/lakewood-ranch/?$ /areas-we-serve/manatee/lakewood-ranch/ [R=301,L]',
            '    RewriteRule ^services/(ac-repair|plumbing|garage-doors|electrical|windows|pools|hvac|solar|epoxy-flooring|fencing|driveways)/venice/?$ /services/$1/ [R=301,L]',
            '    RewriteRule ^services/(ac-repair|plumbing|bathroom-remodeling|garage-doors|electrical|windows|pools|hvac|solar|epoxy-flooring|fencing|driveways)/palm-harbor/?$ /services/$1/ [R=301,L]',
            '    RewriteRule ^services/(ac-repair|plumbing|kitchen-remodeling|bathroom-remodeling|garage-doors|electrical|windows|pools|hvac|solar|epoxy-flooring|fencing|driveways)/(new-port-richey|temple-terrace|valrico|lutz|apollo-beach|plant-city|tarpon-springs|dunedin|pinellas-park|seminole|ellenton|parrish|palmetto|north-port|land-o-lakes)/?$ /services/$1/ [R=301,L]',
            '# 301 redirect any slashless URL to its trailing-slash canonical form (the',
            '# homepage keeps its single slash). Only real directories (prerendered',
            '# routes) are redirected; unknown slashless URLs fall through to the 404 rule.',
            '    RewriteCond %{REQUEST_FILENAME} !-f',
            '    RewriteCond %{REQUEST_FILENAME} -d',
            '    RewriteCond %{REQUEST_URI} !/$',
            '    RewriteRule ^(.*)$ /$1/ [R=301,L]',
            '# Unknown URLs return a real HTTP 404 (not a soft-200 fallback).',
            '# The 404 response carries a noindex X-Robots-Tag so unknown URLs are',
            '# never indexed, in addition to the noindex meta tag inside 404.html.',
            '    RewriteCond %{REQUEST_FILENAME} !-f',
            '    RewriteCond %{REQUEST_FILENAME} !-d',
            '    RewriteRule . - [R=404,L]',
            '</IfModule>',
            'ErrorDocument 404 /404.html',
            '<IfModule mod_headers.c>',
            '    <Files "404.html">',
            '        Header set X-Robots-Tag "noindex, nofollow"',
            '    </Files>',
            '</IfModule>',
            '',
        ].join('\n');
        await fs.writeFile(htaccessPath, htaccess, 'utf-8');
        console.log(`Wrote .htaccess -> ${path.relative(root, htaccessPath)}`);
    } catch (err) {
        console.error(`.htaccess write failed: ${err?.message || String(err)}`);
        process.exitCode = 1;
    }

    // ---- sitemap.xml ----
    // Generated from the same route list used for prerendering, so every live
    // page is listed. Every URL uses a trailing slash (the homepage keeps its
    // single slash) so it matches the canonical tag exactly.
    // lastmod is derived from the mtime of the source file(s) that produce each
    // route's content — not today's date for every entry. No changefreq/priority.
    try {
        const routeSourceFiles = (route) => {
            const files = [];
            if (route === '/') {
                files.push('src/pages/HomePage.jsx', 'src/components/Seo.jsx');
            } else if (route === '/services/kitchen-remodeling') {
                files.push('src/pages/KitchenRemodelingPage.jsx');
            } else if (route === '/services/bathroom-remodeling') {
                files.push('src/pages/BathroomRemodelingPage.jsx');
            } else if (route === '/services/general-contracting') {
                files.push('src/pages/GeneralContractingPage.jsx');
            } else if (route === '/services/home-additions') {
                files.push('src/pages/HomeAdditionsPage.jsx');
            } else if (route.startsWith('/guides/kitchen-remodel-cost') || route.startsWith('/guides/bathroom-remodel-cost') || route.startsWith('/services/cabinet-refacing') || route.startsWith('/services/outdoor-kitchens') || route.startsWith('/services/sunrooms-lanais') || route.startsWith('/services/garage-conversions') || route.startsWith('/services/whole-home-remodeling') || route.startsWith('/services/windows/impact-windows') || route.startsWith('/services/home-additions/tampa') || route.startsWith('/services/home-additions/st-petersburg') || route.startsWith('/services/kitchen-remodeling/venice') || route.startsWith('/services/kitchen-remodeling/palm-harbor') || route.startsWith('/services/bathroom-remodeling/venice') || route.startsWith('/services/accessory-dwelling-units/tampa') || route.startsWith('/services/stucco/tampa') || route.startsWith('/services/flooring/tampa') || route.startsWith('/services/painting/tampa') || route.startsWith('/services/bathroom-remodeling/tub-to-shower') || route.startsWith('/services/bathroom-remodeling/walk-in')) {
                files.push('src/pages/TopicPage.jsx', 'src/data/topicPages.js');
            } else if (route.startsWith('/services/bathroom-remodeling/bathtub-replacement') || route.startsWith('/guides/driveway-cost-florida') || route.startsWith('/guides/epoxy-garage-floor-cost-florida') || route.startsWith('/guides/ac-replacement-cost-florida') || route.startsWith('/guides/walk-in-tub-cost-florida')) {
                files.push('src/pages/TopicPage.jsx', 'src/data/topicPages.js');
            } else if (/^\/services\/[^/]+\/[^/]+$/.test(route)) {
                files.push('src/pages/LocalServicePage.jsx', 'src/data/localTrades.js', 'src/data/localCities.js');
            } else if (route === '/services' || route.startsWith('/services/')) {
                files.push('src/pages/Pages.jsx', 'src/data/site.js');
            } else if (route === '/areas-we-serve' || /^\/areas-we-serve\/(hillsborough|pinellas|pasco|sarasota|manatee)$/.test(route)) {
                files.push('src/pages/Pages.jsx', 'src/data/site.js');
            } else if (route === '/areas-we-serve/hillsborough/tampa') {
                files.push('src/pages/TampaPage.jsx');
            } else if (route === '/areas-we-serve/hillsborough/brandon') {
                files.push('src/pages/BrandonPage.jsx');
            } else if (route.startsWith('/areas-we-serve/hillsborough/')) {
                files.push('src/pages/HillsboroughCityPage.jsx', 'src/data/cities.js');
            } else if (route.startsWith('/areas-we-serve/')) {
                files.push('src/pages/CityPage.jsx', 'src/data/allCities.js');
            } else if (route.startsWith('/guides/')) {
                files.push('src/pages/Fema50PercentRuleGuidePage.jsx', 'src/pages/RemodelingPermitsGuidePage.jsx', 'src/pages/RemodelingCostGuidePage.jsx');
            } else {
                files.push('src/pages/Pages.jsx');
            }
            return files;
        };

        const lastmodFor = (route) => {
            const files = routeSourceFiles(route);
            let max = 0;
            for (const rel of files) {
                try {
                    const st = statSync(path.join(root, rel));
                    if (st.mtimeMs > max) max = st.mtimeMs;
                } catch { /* ignore missing */ }
            }
            if (!max) return new Date().toISOString().slice(0, 10);
            return new Date(max).toISOString().slice(0, 10);
        };

        const sitemapEntries = routes.filter((route) => route !== '/sitemap').map((route) => {
            const url = route === '/' ? 'https://brothersremodelers.com/' : `https://brothersremodelers.com${route.endsWith('/') ? route : `${route}/`}`;
            const lastmod = lastmodFor(route);
            return `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`;
        });

        const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`;
        const sitemapPath = path.join(outDir, 'sitemap.xml');
        await fs.writeFile(sitemapPath, sitemapXml, 'utf-8');
        console.log(`Generated sitemap.xml with ${sitemapEntries.length} URLs -> ${path.relative(root, sitemapPath)}`);
    } catch (err) {
        console.error(`sitemap.xml generation failed: ${err?.message || String(err)}`);
        process.exitCode = 1;
    }

    // Generate the crawler policy in the build output. The source robots.txt is
    // platform-managed, so the prerendered deployment artifact is authoritative.
    try {
        const robotsTxt = [
            'User-agent: Googlebot',
            'Allow: /',
            '',
            'User-agent: Bingbot',
            'Allow: /',
            '',
            'User-agent: GPTBot',
            'Allow: /',
            '',
            'User-agent: ClaudeBot',
            'Allow: /',
            '',
            'User-agent: PerplexityBot',
            'Allow: /',
            '',
            'User-agent: Google-Extended',
            'Allow: /',
            '',
            'User-agent: OAI-SearchBot',
            'Allow: /',
            '',
            'User-agent: *',
            'Allow: /',
            '',
            'Sitemap: https://brothersremodelers.com/sitemap.xml',
            '',
        ].join('\n');
        const robotsPath = path.join(outDir, 'robots.txt');
        await fs.writeFile(robotsPath, robotsTxt, 'utf-8');
        console.log(`Generated robots.txt -> ${path.relative(root, robotsPath)}`);
    } catch (err) {
        console.error(`robots.txt generation failed: ${err?.message || String(err)}`);
        process.exitCode = 1;
    }

    // ---- llms.txt / llms-full.txt ----
    // Plain-text summary of the business for AI assistants (llmstxt.org format),
    // generated from the same data the pages render, so it never drifts from
    // the site. llms.txt links every service and area; llms-full.txt adds each
    // service's scope, brands and FAQs inline.
    try {
        const { company, services, areas, faqs } = await vite.ssrLoadModule('/src/data/site.js');
        const { brandsFor } = await vite.ssrLoadModule('/src/data/brands.js');
        const { localTrades } = await vite.ssrLoadModule('/src/data/localTrades.js');
        const { tradePageCities } = await vite.ssrLoadModule('/src/data/localCities.js');
        const redirected = new Set(['roofing', 'roof-repair', 'roof-insulation']);
        const liveServices = services.filter((service) => !redirected.has(service.slug));
        const liveTrades = localTrades.filter((trade) => !redirected.has(trade.slug));
        const site = 'https://brothersremodelers.com';
        const brandLine = (slug) => brandsFor(slug).map(([cat, names]) => `${cat}: ${names.join(', ')}`).join('; ');
        const areaNames = areas.map((a) => a.city).join(', ');
        const guides = [
            ['FEMA 50% Rule Guide', '/guides/fema-50-percent-rule/', 'How the FEMA substantial improvement rule affects remodels in Florida flood zones.'],
            ['Remodeling Permits in Tampa Bay & Sarasota', '/guides/remodeling-permits-tampa-bay-sarasota/', 'Which city or county issues your permit and what remodels need one.'],
            ['Remodeling Cost Guide for Tampa Bay', '/guides/remodeling-cost-tampa-bay/', 'What drives remodeling cost in the Tampa Bay area.'],
            ['Kitchen Remodel Cost', '/guides/kitchen-remodel-cost/', 'National Cost vs. Value kitchen figures, framed for Tampa Bay.'],
            ['Bathroom Remodel Cost', '/guides/bathroom-remodel-cost/', 'National Cost vs. Value bathroom figures, framed for Tampa.'],
        ];

        const header = [
            `# ${company.name}`,
            '',
            `> ${company.name} is a licensed Florida remodeling contractor. Certified General Contractor license ${company.licenseNumber} is held by Daniel Alejandro Cardenas Romero d/b/a Brothers Remodelers, qualifier for Republic Renovations Inc d/b/a Brothers Remodelers. The company remodels homes across ${areaNames}.`,
            '',
            `- Phone: ${company.phone}`,
            `- Email: ${company.email}`,
            `- Address: ${company.address}`,
            `- Hours: ${company.hours}`,
            `- License: Florida CGC ${company.licenseNumber}, held by Daniel Alejandro Cardenas Romero d/b/a Brothers Remodelers`,
            `- Service area: ${areaNames} (Tampa Bay and Sarasota region, Florida Gulf Coast)`,
            `- Free estimates: ${site}/quote/`,
            '',
        ];

        const llms = [
            ...header,
            '## Services',
            '',
            ...liveServices.map((s) => `- [${s.title}](${site}/services/${s.slug}/): ${s.summary}`),
            '',
            '## Specialty pages',
            '',
            ...(await vite.ssrLoadModule('/src/data/topicRoutes.js')).topicIndex.map((item) => `- [${item.label}](${site}${item.to}): ${item.blurb}`),
            '',
            '## Services by city',
            '',
            ...liveTrades.map((t) => `- ${t.name}: ${tradePageCities.map((c) => `[${c.name}](${site}/services/${t.slug}/${c.slug}/)`).join(', ')}`),
            '',
            '## Service areas',
            '',
            ...areas.map((a) => `- [${a.city}](${site}/areas-we-serve/${a.slug}/): ${a.blurb}`),
            '',
            '## Guides',
            '',
            ...guides.map(([t, u, d]) => `- [${t}](${site}${u}): ${d}`),
            '',
            '## Optional',
            '',
            `- [Full details for every service](${site}/llms-full.txt)`,
            `- [About ${company.name}](${site}/about/)`,
            `- [Frequently asked questions](${site}/faq/)`,
            `- [Contact](${site}/contact/)`,
            '',
        ].join('\n');

        const full = [
            ...header,
            '## Frequently asked questions',
            '',
            ...faqs.flatMap(([q, a]) => [`### ${q}`, '', a, '']),
            '## Services',
            '',
            ...liveServices.flatMap((s) => [
                `### ${s.title}`,
                '',
                `URL: ${site}/services/${s.slug}/`,
                '',
                s.intro || s.summary,
                '',
                ...(s.scope?.length ? ['What is included:', ...s.scope.map((x) => `- ${x}`), ''] : []),
                ...(brandsFor(s.slug).length ? [`Brands we install: ${brandLine(s.slug)}.`, ''] : []),
                ...(s.faqs?.length ? s.faqs.flatMap(([q, a]) => [`Q: ${q}`, `A: ${a}`, '']) : []),
            ]),
        ].join('\n');

        await fs.writeFile(path.join(outDir, 'llms.txt'), llms, 'utf-8');
        await fs.writeFile(path.join(outDir, 'llms-full.txt'), full, 'utf-8');
        console.log(`Generated llms.txt (${liveServices.length} services) and llms-full.txt -> ${path.relative(root, outDir) || outDir}`);
    } catch (err) {
        console.error(`llms.txt generation failed: ${err?.message || String(err)}`);
        process.exitCode = 1;
    }

    // Every prerendered page gets Open Graph and Twitter tags, even when the
    // page component did not set them. Existing tags are left alone.
    // The LCP photo is in the body. Repeat its srcset as a preload immediately
    // after the GTM snippet so the image request starts before CSS and our bundle.
    const heroPreload = (html) => {
        const img = html.match(/<img\b[^>]*(?:class="[^"]*\bhero-img\b[^"]*"|fetchpriority="high")[^>]*>/i);
        if (!img) return html;
        const tag = img[0];
        const src = (tag.match(/\ssrc="([^"]+)"/i) || [])[1];
        if (!src) return html;
        const srcset = (tag.match(/\ssrcset="([^"]+)"/i) || [])[1];
        const sizes = (tag.match(/\ssizes="([^"]+)"/i) || [])[1] || '100vw';
        const link = srcset
            ? `<link rel="preload" as="image" href="${src}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high">`
            : `<link rel="preload" as="image" href="${src}" fetchpriority="high">`;
        let next = html
            .replace(/<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/gi, '')
            .replace(/<link\b[^>]*as="image"[^>]*rel="preload"[^>]*>/gi, '');
        // After the viewport meta. A preload before it is sized against the
        // default 980px layout width and downloads the desktop candidate too.
        const viewport = '<meta name="viewport" content="width=device-width, initial-scale=1.0" />';
        if (next.includes(viewport)) return next.replace(viewport, `${viewport}\n\t\t${link}`);
        return next.replace('</head>', `${link}</head>`);
    };

    const walkHtml = async (dir) => {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) await walkHtml(full);
            else if (entry.name.endsWith('.html')) {
                let html = await fs.readFile(full, 'utf8');
                const clip = (value, max) => {
                    const clean = value.replace(/\s+/g, ' ').trim();
                    if (clean.length <= max) return clean;
                    const cut = clean.slice(0, max);
                    const sp = cut.lastIndexOf(' ');
                    return (sp > max * 0.6 ? cut.slice(0, sp) : cut).trim();
                };
                const rawTitle = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [, ''])[1].trim();
                let title = rawTitle.replace(/ \| Brothers$/, ' | Brothers Remodelers');
                let desc = (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) || html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i) || [, ''])[1];
                // Keep the full brand suffix. Clipping at 60 characters was cutting
                // "| Brothers Remodelers" off the longer service titles.
                const shortTitle = title.endsWith(' | Brothers Remodelers') ? title : clip(title, 60);
                const shortDesc = clip(desc, 155);
                let dirty = false;
                if (title !== rawTitle) {
                    html = html.replaceAll(rawTitle, title);
                    dirty = true;
                }
                if (shortTitle !== title) {
                    html = html.replaceAll(title, shortTitle);
                    title = shortTitle;
                    dirty = true;
                }
                if (shortDesc && shortDesc !== desc) {
                    html = html.replaceAll(desc, shortDesc);
                    desc = shortDesc;
                    dirty = true;
                }
                const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i) || [, ''])[1];
                const bits = [];
                if (title && !html.includes('property="og:title"')) bits.push(`<meta property="og:title" content="${title}">`);
                if (desc && !html.includes('property="og:description"')) bits.push(`<meta property="og:description" content="${desc}">`);
                if (canonical && !html.includes('property="og:url"')) bits.push(`<meta property="og:url" content="${canonical}">`);
                if (!html.includes('property="og:type"')) bits.push('<meta property="og:type" content="website">');
                if (!html.includes('property="og:site_name"')) bits.push('<meta property="og:site_name" content="Brothers Remodelers">');
                if (title && !html.includes('name="twitter:title"')) bits.push(`<meta name="twitter:title" content="${title}">`);
                if (desc && !html.includes('name="twitter:description"')) bits.push(`<meta name="twitter:description" content="${desc}">`);
                if (!html.includes('name="twitter:card"')) bits.push('<meta name="twitter:card" content="summary_large_image">');
                if (bits.length) {
                    html = html.replace('</head>', `${bits.join('')}</head>`);
                    dirty = true;
                }
                html = html.replace(/\ssrcSet=/g, ' srcset=').replace(/\sfetchPriority=/g, ' fetchpriority=');
                const withHeroPreload = heroPreload(html);
                if (withHeroPreload !== html) {
                    html = withHeroPreload;
                    dirty = true;
                }
                html = html.replace(/<img\b([^>]*?)\/?>/g, (full, attrs) => {
                    const clean = attrs.replace(/\s*\/\s*$/, '');
                    if (/\bloading=/.test(clean) || /hero-img|class="logo"|ftr-logo|fetchpriority="high"|fetchPriority/.test(clean)) return full;
                    dirty = true;
                    return `<img${clean} loading="lazy" decoding="async">`;
                });
                const slashed = html.replace(/href="(\/[^"#?]*)"/g, (full, href) => {
                    if (href === '/' || href.endsWith('/') || href.startsWith('/assets') || href.startsWith('/images') || href.startsWith('/fonts') || /\.[a-z0-9]+$/i.test(href)) return full;
                    dirty = true;
                    return `href="${href}/"`;
                });
                html = slashed;
                if (dirty) await fs.writeFile(full, html);
            }
        }
    };
    await walkHtml(outDir);
} finally {
    await vite.close();
}
