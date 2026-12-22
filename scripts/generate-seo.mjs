// Runs after prerender (see package.json "postbuild"). Writes into dist/:
//   guides/<slug>.html, guides.html (hub), sitemap.xml, llms.txt
// All of them are rebuilt on every build, so lastmod dates and llms.txt never go stale.
import { mkdirSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { GUIDES } from './seo/guides.mjs'

const SITE = 'https://paynudgeio.vercel.app'
const NAME = 'PayNudge'
const EMAIL = 'contact.agbusinesssolutions@gmail.com'
const PHONE_DISPLAY = '7317482162'
const OG_IMAGE = `${SITE}/og-image.png`

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, '..', 'dist')
const root = path.join(__dirname, '..')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const words = (s) => s.trim().split(/\s+/).length
const url = (slug) => `${SITE}/guides/${slug}`

// ---------- checks: fail the build instead of shipping a bad page ----------
function check(cond, msg) {
  if (!cond) {
    console.error(`SEO check failed: ${msg}`)
    process.exit(1)
  }
}
const slugs = new Set(GUIDES.map((g) => g.slug))
for (const g of GUIDES) {
  const fullTitle = `${g.title} | ${NAME}`
  check(fullTitle.length <= 60, `title too long (${fullTitle.length}): ${fullTitle}`)
  check(g.description.length <= 155, `description too long (${g.description.length}): ${g.slug}`)
  const n = words(g.answer)
  check(n >= 40 && n <= 60, `answer is ${n} words (need 40-60): ${g.slug}`)
  check(!g.body.includes('<h1'), `body must not contain an h1: ${g.slug}`)
  for (const r of g.related) check(slugs.has(r), `unknown related slug ${r} in ${g.slug}`)
  for (const m of g.body.matchAll(/href="\/guides\/([^"]+)"/g))
    check(slugs.has(m[1]), `broken internal link /guides/${m[1]} in ${g.slug}`)
}

// ---------- shared pieces ----------
const ORG_REF = { '@id': `${SITE}/#organization` }

const STYLE = `
:root{--ink:#0f172a;--mute:#475569;--line:#e2e8f0;--brand:#4f46e5;--soft:#eef2ff}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif;color:var(--ink);line-height:1.65;background:#fff}
a{color:var(--brand)}
header.top{border-bottom:1px solid var(--line)}
.wrap{max-width:720px;margin:0 auto;padding:0 20px}
header.top .wrap{display:flex;justify-content:space-between;align-items:center;padding:14px 20px}
header.top a.brand{font-weight:600;color:var(--ink);text-decoration:none}
header.top nav a{margin-left:18px;color:var(--mute);text-decoration:none;font-size:.95rem}
nav.crumbs{font-size:.85rem;color:var(--mute);margin:28px 0 8px}
nav.crumbs a{color:var(--mute)}
h1{font-size:2rem;line-height:1.25;margin:.2rem 0 .4rem;letter-spacing:-.01em}
h2{font-size:1.35rem;margin:2rem 0 .5rem}
.meta{color:var(--mute);font-size:.875rem}
.answer{font-size:1.1rem;background:var(--soft);border-radius:10px;padding:16px 18px;margin:20px 0}
blockquote{background:#f8fafc;border-left:4px solid #94a3b8;margin:1rem 0;padding:.5rem 1rem}
table{border-collapse:collapse;width:100%;font-size:.92rem;margin:1rem 0;display:block;overflow-x:auto}
th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:#f8fafc}
.cta{margin:2.5rem 0;padding:18px 20px;background:var(--soft);border-radius:10px}
footer{border-top:1px solid var(--line);margin-top:3rem;padding:24px 0 40px;font-size:.9rem;color:var(--mute)}
footer a{color:var(--mute);margin-right:16px}
`

const head = ({ title, description, canonical, type, jsonld }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${canonical}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<meta property="og:type" content="${type}" />
<meta property="og:site_name" content="${NAME}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${OG_IMAGE}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${OG_IMAGE}" />
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<style>${STYLE}</style>
</head>
<body>
<header class="top"><div class="wrap">
<a class="brand" href="/">${NAME}</a>
<nav aria-label="Main"><a href="/guides">Guides</a><a href="/signup">Join the beta</a></nav>
</div></header>
<div class="wrap">
`

const foot = `
<footer>
<p><a href="/">Home</a><a href="/guides">All guides</a><a href="/signup">Join the beta</a></p>
<p>Questions? Email <a href="mailto:${EMAIL}">${EMAIL}</a> or call ${PHONE_DISPLAY}.</p>
<p>© ${new Date().getFullYear()} ${NAME}</p>
</footer>
</div>
</body>
</html>
`

const crumbsLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
})

// ---------- article pages ----------
function articlePage(g) {
  const canonical = url(g.slug)
  const title = `${g.title} | ${NAME}`
  const crumbs = [
    { name: 'Home', url: `${SITE}/` },
    { name: 'Guides', url: `${SITE}/guides` },
    { name: g.title, url: canonical },
  ]
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: g.h1,
        description: g.description,
        datePublished: g.published,
        dateModified: g.modified,
        inLanguage: 'en',
        mainEntityOfPage: canonical,
        image: OG_IMAGE,
        author: ORG_REF,
        publisher: ORG_REF,
      },
      crumbsLd(crumbs),
      {
        '@type': 'FAQPage',
        mainEntity: g.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
  const related = g.related
    .map((s) => GUIDES.find((x) => x.slug === s))
    .map((r) => `<li><a href="/guides/${r.slug}">${esc(r.h1)}</a></li>`)
    .join('\n')
  return (
    head({ title, description: g.description, canonical, type: 'article', jsonld }) +
    `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/guides">Guides</a> › ${esc(g.title)}</nav>
<article>
<h1>${esc(g.h1)}</h1>
<p class="meta">Published ${g.published} · Updated ${g.modified}</p>
<p class="answer">${esc(g.answer)}</p>
${g.body}
<h2>Frequently asked questions</h2>
${g.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join('\n')}
<div class="cta"><p><strong>Don't want to send these by hand?</strong> <a href="/">${NAME}</a> tracks the invoices you have already sent and emails reminders before and after the due date. It is free during the beta. <a href="/signup">Join the beta</a>.</p></div>
<h2>Related guides</h2>
<ul>
${related}
</ul>
</article>` +
    foot
  )
}

// ---------- hub page ----------
function hubPage() {
  const canonical = `${SITE}/guides`
  const title = `Invoice Reminder Guides | ${NAME}`
  const description =
    'Plain answers on chasing late invoices: reminder email templates, schedules, UPI payments, partial payments and automatic reminders.'
  check(title.length <= 60 && description.length <= 155, 'hub title/description too long')
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Invoice reminder guides',
        url: canonical,
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: ORG_REF,
      },
      crumbsLd([
        { name: 'Home', url: `${SITE}/` },
        { name: 'Guides', url: canonical },
      ]),
    ],
  }
  return (
    head({ title, description, canonical, type: 'website', jsonld }) +
    `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › Guides</nav>
<h1>Guides to getting invoices paid</h1>
<p>Short, practical answers for freelancers and small agencies who invoice clients in India and abroad.</p>
<ul>
${GUIDES.map((g) => `<li><a href="/guides/${g.slug}"><strong>${esc(g.h1)}</strong></a><br>${esc(g.description)}</li>`).join('\n')}
</ul>
<div class="cta"><p><a href="/">${NAME}</a> sends these reminders for you. Free during the beta. <a href="/signup">Join the beta</a>.</p></div>` +
    foot
  )
}

// ---------- write files ----------
mkdirSync(path.join(dist, 'guides'), { recursive: true })
for (const g of GUIDES) writeFileSync(path.join(dist, 'guides', `${g.slug}.html`), articlePage(g))
writeFileSync(path.join(dist, 'guides.html'), hubPage())

// lastmod: the app's last real change in git, falling back to today
function lastCommitDate(paths) {
  try {
    const out = execSync(`git log -1 --format=%cs -- ${paths}`, { cwd: root }).toString().trim()
    return out || null
  } catch {
    return null
  }
}
const today = new Date().toISOString().slice(0, 10)
const homeMod = lastCommitDate('src index.html') || today
const guidesMod = GUIDES.map((g) => g.modified).sort().at(-1)

const entries = [
  { loc: `${SITE}/`, lastmod: homeMod, priority: '1.0' },
  { loc: `${SITE}/guides`, lastmod: guidesMod, priority: '0.8' },
  ...GUIDES.map((g) => ({ loc: url(g.slug), lastmod: g.modified, priority: '0.7' })),
]
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map((e) => `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <priority>${e.priority}</priority>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`
)

const llms = `# ${NAME}

> ${NAME} is an invoice reminder tool for freelancers and small agencies in India and abroad. It tracks invoices you have already sent and emails clients polite-to-firm payment reminders before and after the due date, until the invoice is paid. It is not an invoicing or accounting app. Free during the beta.

## What it does

- Tracks invoices (amount, currency, due date, client, status: draft, sent, overdue, partially paid, paid, void).
- Sends one optional heads-up before the due date and up to three escalating reminders after it, each with its own timing and editable subject and body.
- Shows Stripe (your own Payment Link), UPI, bank transfer and a QR code in the same reminder email, in any combination.
- Tracks partial payments, so reminders quote the remaining balance.
- Never holds your Stripe API key or your money. Payments go straight to your account.

## Key pages

- [Home](${SITE}/): what ${NAME} does and how it works, with FAQs.
- [Join the beta](${SITE}/signup): create a free account.
- [Guides](${SITE}/guides): all help articles.

## Guides

${GUIDES.map((g) => `- [${g.h1}](${url(g.slug)}): ${g.description}`).join('\n')}

## Contact

- Email: ${EMAIL}
- Phone: ${PHONE_DISPLAY}
`
check(llms.split('\n').length < 150, 'llms.txt is over 150 lines')
writeFileSync(path.join(dist, 'llms.txt'), llms)

console.log(`SEO: wrote ${GUIDES.length} guides, hub, sitemap.xml (${entries.length} URLs), llms.txt`)
