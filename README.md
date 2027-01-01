# pradutta.com

Personal site, architecture case studies, and weekly engineering blog for **Prachurjya Dutta** ([pradutta.com](https://pradutta.com)).

Zero runtime dependencies. Pure static HTML, CSS, and minimal JavaScript compiled from Markdown via Node.js (`scripts/build.mjs`) and automatically deployed to GitHub Pages on push to `main`.

---

## Publishing a Weekly Blog Post (Push-a-`.md` Workflow)

Create a Markdown file inside `content/blog/` named `YYYY-MM-DD-your-post-slug.md`:

```markdown
---
title: "Your Post Title"
date: 2027-01-08
summary: "One-to-two sentence summary used on the blog index, homepage, RSS feed, and social cards."
tags: [Distributed Systems, Agentic AI]
---

Write standard Markdown here — headings, code fences, tables, blockquotes, and inline SVG diagrams are supported.
```

Then commit and push to `main`:

```bash
git add content/blog/2027-01-08-your-post-slug.md
git commit -m "blog: add post title"
git push
```

GitHub Actions (`.github/workflows/deploy.yml`) automatically builds `dist/` and deploys to `https://pradutta.com`:
- Generates `/blog/<slug>/index.html` with `BlogPosting` JSON-LD and Open Graph tags
- Updates `/blog/` and the **Weekly Writing** list on `/`
- Regenerates `/rss.xml` and `/sitemap.xml`

> Set `draft: true` in frontmatter if you want to commit a work-in-progress post without publishing it yet.

### Confidentiality Convention
Keep weekly posts and architecture write-ups focused on **generalizable engineering patterns, trade-offs, failure modes, and public metrics**—never confidential employer/client schemas, internal hostnames, or proprietary source code.

---

## One-Time GitHub Pages Setup (Required After Pushing This Redesign)

Because the site now builds Markdown posts into `dist/` via GitHub Actions:

1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, switch from *Deploy from a branch* to **GitHub Actions**.
3. Keep your custom domain set to `pradutta.com` with **Enforce HTTPS** checked (root `CNAME` is automatically copied into `dist/CNAME` on every build).

---

## Enabling Cookie-Less Analytics

Edit `src/site.config.mjs` and paste either a **Cloudflare Web Analytics** token or a **GoatCounter** site code:

```js
analytics: {
  provider: 'cloudflare', // 'cloudflare' | 'goatcounter' | 'none'
  cloudflareToken: 'YOUR_TOKEN_HERE',
  goatcounterCode: '',
}
```

When left empty, no third-party analytics script is emitted.

---

## Local Development

Requires Node.js 20+ (no `npm install` needed):

```bash
# Build static output into dist/
npm run build

# Build and start local preview server on http://127.0.0.1:4173
npm run preview
```

---

## Repository Layout

```text
pradutta.com/
├── .github/workflows/deploy.yml   # Auto-builds and deploys dist/ on push to main
├── content/blog/                  # Weekly Markdown blog posts
├── scripts/
│   ├── build.mjs                  # Static site generator (HTML, RSS, sitemap)
│   ├── markdown.mjs               # Zero-dependency Markdown + frontmatter compiler
│   └── preview.mjs                # Local static preview server
├── src/
│   ├── site.config.mjs            # Site metadata, social links, analytics config
│   ├── styles.css                 # Light editorial + dark toggle + print styles
│   ├── main.js                    # Theme toggle, mobile drawer, copy email
│   ├── favicon.svg                # Shared monogram favicon
│   ├── data/case-studies.mjs      # RFC-style architecture case studies & SVG diagrams
│   └── templates/                 # Layout shell and page templates
├── CNAME                          # Custom domain (pradutta.com)
├── og-image.png                   # 1200×630 Open Graph social preview card
└── robots.txt
```

---

## Entity & Technical SEO Notes

Every page emits a unified JSON-LD `@graph` connecting `WebSite`, `Person` (`@id: https://pradutta.com/#person`), `TechArticle` (case studies), and `BlogPosting` (blog posts). To maximize search visibility for `"Prachurjya Dutta"` and your technical essays:

- Link `https://pradutta.com` consistently from your GitHub profile, repository homepages (including `docklaw`), and LinkedIn Featured/Contact sections.
- If cross-posting weekly blog articles to Dev.to, Hashnode, or Medium, set the post's **canonical URL** to `https://pradutta.com/blog/<slug>/`.
- Submit `https://pradutta.com/sitemap.xml` in Google Search Console after deploying.
