import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from '../src/site.config.mjs';
import { caseStudies } from '../src/data/case-studies.mjs';
import {
  escapeHtml,
  parseFrontmatter,
  estimateReadingTime,
  renderMarkdown,
} from './markdown.mjs';
import {
  renderHomePage,
  renderCaseStudyPage,
  renderBlogIndexPage,
  renderBlogPostPage,
  renderProjectsPage,
  renderNotFoundPage,
} from '../src/templates/pages.mjs';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const blogSourceDir = path.join(rootDir, 'content', 'blog');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relPath, content) {
  const fullPath = path.join(distDir, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content, 'utf8');
}

function copyIfExists(srcRel, destRel) {
  const src = path.join(rootDir, srcRel);
  if (fs.existsSync(src)) {
    const dest = path.join(distDir, destRel);
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
  }
}

function loadBlogPosts() {
  if (!fs.existsSync(blogSourceDir)) return [];

  const files = fs
    .readdirSync(blogSourceDir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'));

  const posts = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(blogSourceDir, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    // Extract optional YYYY-MM-DD prefix from filename
    const fileMatch = file.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
    const slug = data.slug || (fileMatch ? fileMatch[2] : file.replace(/\.md$/, ''));
    const date = String(data.date || (fileMatch ? fileMatch[1] : '2027-01-01'));
    const title = data.title || slug.replace(/-/g, ' ');
    const summary =
      data.summary ||
      body
        .split('\n\n')[0]
        .replace(/[#>*_`[\]()]/g, '')
        .slice(0, 180);
    const tags = Array.isArray(data.tags) ? data.tags : [];

    posts.push({
      slug,
      title,
      date,
      updated: data.updated ? String(data.updated) : date,
      summary,
      tags,
      readingTime: estimateReadingTime(body),
      html: renderMarkdown(body),
    });
  }

  // Sort newest first
  posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  return posts;
}

function toRfc822(isoDate) {
  const [y, m, d] = String(isoDate).split('-').map(Number);
  const date = y && m && d ? new Date(Date.UTC(y, m - 1, d, 9, 0, 0)) : new Date();
  return date.toUTCString();
}

function buildRssXml(posts) {
  const itemsXml = posts
    .map(
      (post) => `    <item>
      <title>${escapeHtml(post.title)}</title>
      <link>${siteConfig.url}/blog/${escapeHtml(post.slug)}/</link>
      <guid isPermaLink="true">${siteConfig.url}/blog/${escapeHtml(post.slug)}/</guid>
      <pubDate>${toRfc822(post.date)}</pubDate>
      <description>${escapeHtml(post.summary)}</description>
    </item>`
    )
    .join('\n');

  const lastBuild = posts.length ? toRfc822(posts[0].date) : new Date().toUTCString();

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(siteConfig.name)} · Engineering Blog</title>
    <link>${siteConfig.url}/blog/</link>
    <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeHtml(siteConfig.seo.defaultDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;
}

function buildSitemapXml(posts) {
  const latestDate = posts.length ? posts[0].date : new Date().toISOString().slice(0, 10);

  const entries = [
    { loc: `${siteConfig.url}/`, lastmod: latestDate, priority: '1.0', changefreq: 'weekly' },
    { loc: `${siteConfig.url}/blog/`, lastmod: latestDate, priority: '0.9', changefreq: 'weekly' },
    { loc: `${siteConfig.url}/projects/`, lastmod: latestDate, priority: '0.8', changefreq: 'monthly' },
    ...caseStudies.map((study) => ({
      loc: `${siteConfig.url}/work/${study.slug}/`,
      lastmod: latestDate,
      priority: '0.9',
      changefreq: 'monthly',
    })),
    ...posts.map((post) => ({
      loc: `${siteConfig.url}/blog/${post.slug}/`,
      lastmod: post.updated || post.date,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${escapeHtml(e.loc)}</loc>
    <lastmod>${escapeHtml(e.lastmod)}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

function buildRedirectHtml(targetPath, label) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=${escapeHtml(targetPath)}" />
  <link rel="canonical" href="${siteConfig.url}${escapeHtml(targetPath)}" />
  <title>Redirecting to ${escapeHtml(label)}...</title>
</head>
<body>
  <p>Moved permanently to <a href="${escapeHtml(targetPath)}">${escapeHtml(targetPath)}</a>.</p>
</body>
</html>
`;
}

function main() {
  fs.rmSync(distDir, { recursive: true, force: true });
  ensureDir(distDir);

  const posts = loadBlogPosts();

  // 1. Pages
  writeFile('index.html', renderHomePage(posts));
  writeFile('blog/index.html', renderBlogIndexPage(posts));
  writeFile('projects/index.html', renderProjectsPage());
  writeFile('projects.html', buildRedirectHtml('/projects/', 'Projects'));
  writeFile(
    'work/ai-governance-and-agentic-factory/index.html',
    buildRedirectHtml('/work/agentic-software-factory/', 'Multi-Agent Software Factory')
  );
  writeFile('404.html', renderNotFoundPage());

  // 2. Architecture case studies
  caseStudies.forEach((study, idx) => {
    writeFile(`work/${study.slug}/index.html`, renderCaseStudyPage(study, idx));
  });

  // 3. Individual blog posts
  posts.forEach((post, idx) => {
    const newerPost = idx > 0 ? posts[idx - 1] : null;
    const olderPost = idx < posts.length - 1 ? posts[idx + 1] : null;
    writeFile(`blog/${post.slug}/index.html`, renderBlogPostPage(post, olderPost, newerPost));
  });

  // 4. Feeds & SEO
  writeFile('rss.xml', buildRssXml(posts));
  writeFile('sitemap.xml', buildSitemapXml(posts));

  // 5. Static assets
  copyIfExists('src/styles.css', 'styles.css');
  copyIfExists('src/main.js', 'main.js');
  copyIfExists('src/favicon.svg', 'favicon.svg');
  copyIfExists('src/assets/portrait.webp', 'assets/portrait.webp');
  copyIfExists('src/assets/portrait.jpg', 'assets/portrait.jpg');
  copyIfExists('CNAME', 'CNAME');
  copyIfExists('robots.txt', 'robots.txt');
  copyIfExists('og-image.png', 'og-image.png');

  // Ensure GitHub Pages does not invoke Jekyll on static output
  writeFile('.nojekyll', '');

  console.log(
    `Built pradutta.com -> dist/ (${caseStudies.length} case studies, ${posts.length} blog posts, rss.xml, sitemap.xml)`
  );
}

main();
