import { siteConfig } from '../site.config.mjs';
import { escapeHtml } from '../../scripts/markdown.mjs';

function renderAnalyticsSnippet() {
  const { analytics } = siteConfig;
  if (!analytics) return '';
  const scripts = [];

  if (analytics.cloudflareToken) {
    scripts.push(
      `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({
        token: analytics.cloudflareToken,
      })}'></script>`
    );
  }

  if (analytics.goatcounterCode) {
    scripts.push(
      `<script data-goatcounter="https://${escapeHtml(analytics.goatcounterCode)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
    );
  }

  return scripts.join('\n  ');
}

export function buildPersonNode() {
  return {
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: siteConfig.name,
    alternateName: siteConfig.wordmark,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.portrait}`,
    jobTitle: `${siteConfig.currentRole} & ${siteConfig.roleHeadline}`,
    worksFor: {
      '@type': 'Organization',
      name: siteConfig.currentCompany,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'National Institute of Technology Surat (SVNIT)',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.countryCode,
    },
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
    knowsAbout: siteConfig.seo.knowsAbout,
    description: siteConfig.seo.defaultDescription,
  };
}

export function renderLayout({
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
  activeNav = '',
  jsonLdNodes = [],
  articleMeta = null,
  bodyHtml,
}) {
  const fullTitle = title || siteConfig.seo.defaultTitle;
  const metaDesc = description || siteConfig.seo.defaultDescription;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.seo.defaultDescription,
      publisher: { '@id': `${siteConfig.url}/#person` },
    },
    buildPersonNode(),
    ...jsonLdNodes,
  ];

  const navItems = [
    { id: 'systems', label: 'Systems', href: '/#systems' },
    { id: 'experience', label: 'Experience', href: '/#experience' },
    { id: 'blog', label: 'Blog', href: '/blog/' },
    { id: 'projects', label: 'Projects', href: '/projects/' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
  ];

  const navLinksHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}"${activeNav === item.id ? ' aria-current="page"' : ''}>${item.label}</a>`
    )
    .join('\n          ');

  const articleOgTags = articleMeta
    ? `
  <meta property="article:published_time" content="${escapeHtml(articleMeta.publishedTime)}" />
  <meta property="article:author" content="${escapeHtml(siteConfig.name)}" />${(articleMeta.tags || [])
      .map((t) => `\n  <meta property="article:tag" content="${escapeHtml(t)}" />`)
      .join('')}`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}" />
  <meta name="author" content="${escapeHtml(siteConfig.name)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

  <!-- Open Graph -->
  <meta property="og:site_name" content="${escapeHtml(siteConfig.name)}" />
  <meta property="og:title" content="${escapeHtml(fullTitle)}" />
  <meta property="og:description" content="${escapeHtml(metaDesc)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:image" content="${escapeHtml(siteConfig.seo.ogImage)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />${articleOgTags}

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
  <meta name="twitter:image" content="${escapeHtml(siteConfig.seo.ogImage)}" />

  <!-- Entity verification & syndication -->
  <link rel="me" href="${escapeHtml(siteConfig.social.linkedin)}" />
  <link rel="me" href="${escapeHtml(siteConfig.social.github)}" />
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(siteConfig.name)} · Blog RSS" href="${siteConfig.url}/rss.xml" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <!-- Theme initialization before first paint (prevents flash on dark mode) -->
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('theme');
        if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      } catch (_) {}
    })();
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />

  <!-- Structured Data -->
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
  ${renderAnalyticsSnippet()}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="wordmark" aria-label="${escapeHtml(siteConfig.name)}, home">${escapeHtml(siteConfig.wordmark)}</a>
      <div class="header-right">
        <nav class="site-nav" aria-label="Primary">
          ${navLinksHtml}
        </nav>
        <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false" title="Toggle light / dark theme">
          <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>
          </svg>
          <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
          </svg>
        </button>
        <button id="menu-toggle" class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>
      </div>
    </div>
    <div id="mobile-drawer" class="mobile-drawer">
      <nav aria-label="Mobile">
        ${navLinksHtml}
      </nav>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>© <span id="current-year">2027</span> ${escapeHtml(siteConfig.name)} · ${escapeHtml(siteConfig.location.city)}, ${escapeHtml(siteConfig.location.country)}</span>
      <nav class="footer-links" aria-label="Footer">
        <a href="/blog/">Blog</a>
        <a href="/projects/">Projects</a>
        <a href="/rss.xml">RSS</a>
        <a href="${escapeHtml(siteConfig.social.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${escapeHtml(siteConfig.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
    </div>
  </footer>

  <script src="/main.js" defer></script>
</body>
</html>
`;
}
