import { siteConfig } from '../site.config.mjs';
import { caseStudies } from '../data/case-studies.mjs';
import { escapeHtml } from '../../scripts/markdown.mjs';
import { renderLayout } from './layout.mjs';

export function formatShortDate(isoDate) {
  const [y, m, d] = String(isoDate).split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function renderHomePage(posts) {
  const latestPosts = posts.slice(0, 4);

  const studiesHtml = caseStudies
    .map(
      (study) => `
      <article class="study-item">
        <div class="study-meta">
          <span>${escapeHtml(study.org)}</span>
          <span>·</span>
          <span>${escapeHtml(study.period)}</span>
        </div>
        <h3 class="study-title">
          <a href="/work/${escapeHtml(study.slug)}/">${escapeHtml(study.title)}</a>
        </h3>
        <p class="study-summary">${escapeHtml(study.summary)}</p>
        <p class="study-outcome"><strong>Outcome:</strong> ${escapeHtml(study.outcome)}</p>
        <div class="study-footer">
          <span class="meta-stack">${escapeHtml(study.stack.slice(0, 5).join(' · '))}</span>
          <a class="read-more" href="/work/${escapeHtml(study.slug)}/">Read architecture notes →</a>
        </div>
      </article>`
    )
    .join('\n');

  const latestPostsHtml = latestPosts
    .map(
      (post) => `
      <article class="post-row">
        <time class="post-date" datetime="${escapeHtml(post.date)}">${escapeHtml(formatShortDate(post.date))}</time>
        <div class="post-row-body">
          <h3 class="post-row-title"><a href="/blog/${escapeHtml(post.slug)}/">${escapeHtml(post.title)}</a></h3>
          <p class="post-row-summary">${escapeHtml(post.summary)}</p>
          <div class="post-row-meta">${escapeHtml(post.readingTime.label)}${
        post.tags.length ? ` · ${escapeHtml(post.tags.join(', '))}` : ''
      }</div>
        </div>
      </article>`
    )
    .join('\n');

  const bodyHtml = `
  <!-- HERO -->
  <section class="hero">
    <div class="container">
      <div class="hero-top">
        <div class="hero-portrait">
          <picture>
            <source srcset="/assets/portrait.webp" type="image/webp" />
            <img src="/assets/portrait.jpg" alt="${escapeHtml(siteConfig.name)}" width="176" height="176" fetchpriority="high" decoding="async" />
          </picture>
        </div>
        <div class="hero-copy">
          <p class="hero-kicker">Distributed Systems &amp; AI Platform Engineering · ${escapeHtml(siteConfig.location.city)}, ${escapeHtml(siteConfig.location.country)}</p>
          <h1>${escapeHtml(siteConfig.name)}</h1>
          <p class="hero-lead">
            Backend and AI platform architect with <strong>16 years of experience</strong> building distributed systems and production AI at enterprise scale. Currently leading technical direction and two engineering teams (10–12 engineers) at <strong>Kanerika Software</strong> delivering evaluation and observability capabilities for OneTrust’s AI Governance platform, while architecting agentic AI platforms and an internal multi-agent software factory for enterprise clients.
          </p>
          <p class="hero-secondary">
            Previously spent <strong>10+ years at Oracle</strong> leading the monolith-to-microservices re-architecture of Oracle’s Customer Data Platform (Java/Spring Boot, Python/FastAPI, Kafka, OpenSearch, Kubernetes on OCI), building a database-native AI agent framework automating FCPA compliance classification, and serving six years as sole technical owner of a 100M+ record master-data platform. Earlier co-founded a D2C startup.
          </p>
          <div class="hero-links">
            <a href="#systems">Architecture Case Studies</a>
            <a href="/blog/">Weekly Engineering Blog</a>
            <a href="${escapeHtml(siteConfig.social.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="${escapeHtml(siteConfig.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
      <div class="fact-ledger" aria-label="Career scale highlights">
        <div class="fact-item">
          <span class="fact-value">16 yrs</span>
          <span class="fact-label">Distributed systems &amp; enterprise AI engineering</span>
        </div>
        <div class="fact-item">
          <span class="fact-value">100M+</span>
          <span class="fact-label">Master customer records owned across Sales &amp; Finance</span>
        </div>
        <div class="fact-item">
          <span class="fact-value">4–5M</span>
          <span class="fact-label">Rows migrated at FY2025 close with zero errors</span>
        </div>
        <div class="fact-item">
          <span class="fact-value">100+ / 75+</span>
          <span class="fact-label">Engineers onboarded &amp; technical interviews conducted</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ARCHITECTURE CASE STUDIES -->
  <section id="systems" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Selected Systems</h2>
        <p class="ledger-rail-note">RFC-style breakdowns of architecture decisions, trade-offs, and failure modes across production platforms.</p>
      </div>
      <div class="ledger-content">
        <div class="study-list">
          ${studiesHtml}
        </div>
      </div>
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section id="experience" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Experience</h2>
        <p class="ledger-rail-note">Hands-on platform architecture, technical ownership, and engineering leadership across 16 years.</p>
      </div>
      <div class="ledger-content">
        <div class="role-list">

          <article class="role-item">
            <div class="role-head">
              <h3 class="role-title">Engineering Manager</h3>
              <span class="role-period">Aug 2026 – Present</span>
            </div>
            <div class="role-org">Kanerika Software · Hyderabad</div>
            <p class="role-scope">OneTrust AI Governance engagement, internal AI platform initiatives, and technical hiring bar</p>
            <ul class="role-bullets">
              <li>Lead technical direction, design and code reviews, delivery planning, and client communication across <strong>two engineering teams (10–12 engineers)</strong> building evaluation and observability capabilities for OneTrust’s AI Governance platform.</li>
              <li>Initiated and built Kanerika’s internal <strong>agentic software factory</strong> (multi-agent PM, architect, developer, QA, and DevOps personas on OpenCode and Spec Kit with a self-hosted Qwen model), turning a single spec into a working application with docs, API collection, frontend, and backend for client PoCs including an AI operating system demo.</li>
              <li>Architected enterprise AI proofs of concept across cloud platforms: a governed agent platform, a ChatGPT Enterprise and Microsoft 365 integration, and demand forecasting on Microsoft Fabric.</li>
              <li>Designed and ran onboarding for a wave of <strong>~100 engineers</strong> joining Kanerika’s OneTrust engagements (two-day platform ramp-up followed by project deep dives).</li>
              <li>Interview panelist for Senior AI Engineer, AI Architect, Java, and Engineering Manager roles (<strong>75+ technical interviews</strong>); built a structured hiring system with scorecards, an 80-question bank with answer keys and tests, and an AI-fluency assessment.</li>
            </ul>
          </article>

          <article class="role-item">
            <div class="role-head">
              <h3 class="role-title">Project Lead</h3>
              <span class="role-period">Apr 2025 – Jul 2026</span>
            </div>
            <div class="role-org">Oracle · Hyderabad</div>
            <p class="role-scope">NextGen CRA: ground-up re-architecture of Oracle’s Customer Data Platform from a decade-old monolith to cloud-native microservices</p>
            <ul class="role-bullets">
              <li>Led 4–5 engineers across design, development, testing, and release; ran quarterly PI planning and unblocked cross-org dependencies across engineering, QA, and business stakeholders.</li>
              <li>Architected the microservices replacement using <strong>Java Spring Boot</strong> and <strong>Python FastAPI</strong>, distributed search on <strong>OpenSearch</strong>, <strong>Kafka</strong> event streaming, and Helm deployments on managed Kubernetes (OKE) on Oracle Cloud.</li>
              <li>Built and shipped a <strong>DB-native AI agent integration framework</strong> for asynchronous invocation of Fusion AI Studio agents from Oracle databases (token caching, isolated transactions, job-status scheduling, full audit trails). New agents onboard with zero infrastructure changes; powers automated FCPA compliance classification removing hundreds of hours of manual review daily.</li>
              <li>Built a <strong>Cross-Org Data API</strong> (DB-backed REST layer over Oracle’s customer database) used by 3+ downstream Sales Planning teams, keeping consumer contracts stable across database tenancy migrations.</li>
              <li>Designed and delivered a cloud-native <strong>Annual Sales Territory Migration platform</strong> (Python/FastAPI on OKE with a Streamlit control surface) replacing a laptop-run script; migrates 4–5M rows at fiscal year-end with zero errors and zero post-migration issues in FY2025.</li>
            </ul>
          </article>

          <article class="role-item">
            <div class="role-head">
              <h3 class="role-title">Senior Consultant (de facto Technical Lead)</h3>
              <span class="role-period">May 2019 – Apr 2025</span>
            </div>
            <div class="role-org">Oracle · Hyderabad</div>
            <p class="role-scope">Customer Data Management platform: 100M+ party records shared across global Sales and Finance</p>
            <ul class="role-bullets">
              <li>Sole technical owner for <strong>6 years across 10+ PI cycles</strong>: set roadmap, prioritized by consequence of failure, presented business cases to leadership, and aligned legal, finance, and operations while coordinating 10+ contributors.</li>
              <li>Grew the self-service platform from 10 to <strong>20+ operation types</strong> (account merges, inactivations, bulk classification, fraud automation, territory migration, AI-assisted duplicate detection), removing daily engineering involvement in routine data operations.</li>
              <li>Designed a <strong>composable 6-stage pipeline</strong> (upload, load, automated veto, staging, execution, reporting) cutting onboarding time for new operations by <strong>~80%</strong> so new flows shipped in a single sprint.</li>
              <li>Led the <strong>Cerner enterprise data migration</strong>: 3-stage validation pipeline (source profiling, staging validation, post-load reconciliation), schema transformation, and bulk creation of 100K+ accounts with zero rollback.</li>
              <li>Built a REST abstraction layer over the customer database enabling downstream tenancy moves with zero consumer code changes, and established end-user observability (diagnostic reporting, batch error pattern analysis) as a launch-blocking requirement.</li>
            </ul>
          </article>

          <article class="role-item">
            <div class="role-head">
              <h3 class="role-title">Founder &amp; VP Operations (Technology)</h3>
              <span class="role-period">Jun 2016 – Dec 2018</span>
            </div>
            <div class="role-org">Vedic Roots · Hyderabad</div>
            <ul class="role-bullets">
              <li>Co-founded an organic products startup as sole technologist: built a Python data pipeline and pricing dashboard, an internal CRM for 500+ customers, and a D2C e-commerce platform with payment gateway integration.</li>
            </ul>
          </article>

        </div>

        <div class="earlier-roles">
          <h3>Earlier Roles</h3>
          <div class="earlier-list">
            <p class="earlier-item">
              <strong>IT Consultant, Oracle Incentive Compensation · Oracle</strong> <span class="mono">(Mar 2013 – Jul 2016)</span>: Implemented Oracle Incentive Compensation on Oracle EBS for enterprise customers; PL/SQL development and SQL tuning over millions of transactions.
            </p>
            <p class="earlier-item">
              <strong>Systems Engineer · Infosys</strong> <span class="mono">(Jul 2010 – Feb 2013)</span>: Requirements engineering and business analysis; lead BA on enterprise delivery projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- LATEST WRITING (WEEKLY BLOG) -->
  <section id="writing" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Weekly Writing</h2>
        <p class="ledger-rail-note">Notes on distributed systems, AI platform architecture, and projects I build each week.</p>
      </div>
      <div class="ledger-content">
        <div class="post-list">
          ${latestPostsHtml}
        </div>
        <div class="section-foot-link">
          <a class="text-link" href="/blog/">All blog posts →</a>
          <a class="text-link" href="/rss.xml">Subscribe via RSS</a>
        </div>
      </div>
    </div>
  </section>

  <!-- OPEN SOURCE -->
  <section id="open-source" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Open Source</h2>
        <p class="ledger-rail-note">Tools and reproducible setups built outside work.</p>
      </div>
      <div class="ledger-content">
        <article class="oss-entry">
          <div class="oss-header">
            <h3>docklaw: Self-Hosted AI Assistant Setup</h3>
            <span class="mono" style="color:var(--muted);">Docker · OpenClaw · OpenRouter · 2026</span>
          </div>
          <p class="study-summary" style="margin-bottom:0;">
            A reproducible Docker setup for running OpenClaw (an open-source self-hosted AI assistant) on constrained hardware, tested on an 8 GB RAM Intel MacBook Pro 2015 without a GPU. Covers Rancher Desktop, Docker Compose, OpenRouter API routing, Telegram bot integration, and a patched <code>entrypoint.sh</code> resolving OOM crashes, nginx startup failures, and CLI/gateway state mismatches.
          </p>
          <div class="oss-links">
            <a class="text-link" href="/projects/">Read project overview →</a>
            <a class="text-link" href="https://github.com/prachurjyadutta/docklaw" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- CAPABILITIES & CREDENTIALS -->
  <section id="capabilities" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Capabilities</h2>
        <p class="ledger-rail-note">Core stack, cloud platforms, AI engineering, and leadership scope.</p>
      </div>
      <div class="ledger-content">
        <table class="spec-table" aria-label="Core technical capabilities">
          <tbody>
            <tr>
              <th scope="row">Backend &amp; Distributed Systems</th>
              <td>Java, Spring Boot, Python (FastAPI, Flask), Kafka, RabbitMQ, REST &amp; microservices, OpenSearch, Oracle DB, PL/SQL, Docker, Kubernetes (Helm, OKE)</td>
            </tr>
            <tr>
              <th scope="row">AI Platforms</th>
              <td>Agentic AI &amp; multi-agent systems, MCP, LangGraph, RAG &amp; vector search, AI evaluation &amp; observability, AI governance, spec-driven development with AI coding agents</td>
            </tr>
            <tr>
              <th scope="row">Cloud &amp; Data Platforms</th>
              <td>Oracle Cloud Infrastructure (certified), Azure (AI Foundry, Microsoft Fabric), cloud-agnostic platform design</td>
            </tr>
            <tr>
              <th scope="row">Technical Leadership</th>
              <td>Architecture direction, engineering management, structured technical hiring &amp; interviewing, roadmap &amp; PI planning, cross-org stakeholder alignment, Agile/SAFe</td>
            </tr>
          </tbody>
        </table>

        <div class="credentials-row">
          <div>
            <div class="credential-label">Education</div>
            <div class="credential-title">B.Tech, Chemical Engineering</div>
            <div class="credential-sub">National Institute of Technology Surat (SVNIT), 2010</div>
          </div>
          <div>
            <div class="credential-label">Certification</div>
            <div class="credential-title">Oracle Cloud Infrastructure 2024</div>
            <div class="credential-sub">Certified Developer Professional</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="band">
    <div class="container ledger-layout">
      <div class="ledger-rail">
        <h2>Contact</h2>
        <p class="ledger-rail-note">${escapeHtml(siteConfig.location.city)}, ${escapeHtml(siteConfig.location.country)}</p>
      </div>
      <div class="ledger-content">
        <p class="contact-prose">
          Open to Staff / Principal backend and AI platform engineering roles, as well as technical conversations on distributed systems, agentic AI, and AI governance (evaluation and observability). Email is the fastest way to reach me.
        </p>
        <div class="contact-list">
          <div class="contact-row">
            <span class="contact-key">Email</span>
            <div class="contact-val-group">
              <a class="contact-val text-link" href="mailto:${escapeHtml(siteConfig.email)}">${escapeHtml(siteConfig.email)}</a>
              <button id="copy-email" class="btn-subtle" type="button" data-email="${escapeHtml(siteConfig.email)}">Copy</button>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-key">LinkedIn</span>
            <div class="contact-val-group">
              <a class="contact-val text-link" href="${escapeHtml(siteConfig.social.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(siteConfig.social.linkedinHandle)} ↗</a>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-key">GitHub</span>
            <div class="contact-val-group">
              <a class="contact-val text-link" href="${escapeHtml(siteConfig.social.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(siteConfig.social.githubHandle)} ↗</a>
            </div>
          </div>
          <div class="contact-row">
            <span class="contact-key">RSS Feed</span>
            <div class="contact-val-group">
              <a class="contact-val text-link" href="/rss.xml">pradutta.com/rss.xml</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    canonicalPath: '/',
    ogType: 'profile',
    activeNav: '',
    jsonLdNodes: [
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.seo.defaultTitle,
        mainEntity: { '@id': `${siteConfig.url}/#person` },
      },
    ],
    bodyHtml,
  });
}

export function renderCaseStudyPage(study, index) {
  const prev = index > 0 ? caseStudies[index - 1] : null;
  const next = index < caseStudies.length - 1 ? caseStudies[index + 1] : null;

  const sectionsHtml = study.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
      const bullets = sec.bullets
        ? `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join('\n')}</ul>`
        : '';
      return `<h2>${escapeHtml(sec.heading)}</h2>\n${paras}\n${bullets}`;
    })
    .join('\n');

  const tradeoffsHtml = study.tradeoffs
    .map(
      (t) => `
      <tr>
        <td><strong>${t.decision}</strong></td>
        <td>${t.alternative}</td>
        <td>${t.rationale}</td>
      </tr>`
    )
    .join('\n');

  const guardrailsHtml = study.guardrails.map((g) => `<li>${g}</li>`).join('\n');
  const impactHtml = study.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n');

  const bodyHtml = `
  <article>
    <header class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/#systems">Systems</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(study.shortTitle)}</span>
        </nav>
        <h1>${escapeHtml(study.title)}</h1>
        <p class="page-head-lead">${escapeHtml(study.summary)}</p>
        <div class="article-meta">
          <span>${escapeHtml(study.org)}</span>
          <span>·</span>
          <span>${escapeHtml(study.role)}</span>
          <span>·</span>
          <span>${escapeHtml(study.period)}</span>
        </div>
        <div class="tag-list">
          ${study.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('\n          ')}
        </div>
      </div>
    </header>

    <div class="container">
      <div class="article-body-wide prose">
        <figure class="diagram-figure">
          ${study.diagramSvg}
          <figcaption>${escapeHtml(study.diagramCaption)}</figcaption>
        </figure>

        ${sectionsHtml}

        <h2>Key Trade-offs &amp; Rejected Alternatives</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Decision</th>
                <th>Alternative Considered</th>
                <th>Why We Chose This</th>
              </tr>
            </thead>
            <tbody>
              ${tradeoffsHtml}
            </tbody>
          </table>
        </div>

        <h2>Failure Modes &amp; Guardrails</h2>
        <ul>
          ${guardrailsHtml}
        </ul>

        <h2>Measured Impact</h2>
        <ul>
          ${impactHtml}
        </ul>

        <nav class="article-nav" aria-label="Case study navigation">
          <div>${prev ? `<a class="text-link" href="/work/${escapeHtml(prev.slug)}/">← ${escapeHtml(prev.shortTitle)}</a>` : '<a class="text-link" href="/#systems">← All Selected Systems</a>'}</div>
          <div>${next ? `<a class="text-link" href="/work/${escapeHtml(next.slug)}/">${escapeHtml(next.shortTitle)} →</a>` : '<a class="text-link" href="/blog/">Read Weekly Blog →</a>'}</div>
        </nav>
      </div>
    </div>
  </article>
  `;

  return renderLayout({
    title: `${study.title} · ${siteConfig.name}`,
    description: study.summary,
    canonicalPath: `/work/${study.slug}/`,
    ogType: 'article',
    activeNav: 'systems',
    jsonLdNodes: [
      {
        '@type': 'TechArticle',
        headline: study.title,
        description: study.summary,
        url: `${siteConfig.url}/work/${study.slug}/`,
        author: { '@id': `${siteConfig.url}/#person` },
        publisher: { '@id': `${siteConfig.url}/#person` },
        keywords: study.stack.join(', '),
      },
    ],
    bodyHtml,
  });
}

export function renderBlogIndexPage(posts) {
  const rowsHtml = posts
    .map(
      (post) => `
      <article class="post-row">
        <time class="post-date" datetime="${escapeHtml(post.date)}">${escapeHtml(formatShortDate(post.date))}</time>
        <div class="post-row-body">
          <h2 class="post-row-title"><a href="/blog/${escapeHtml(post.slug)}/">${escapeHtml(post.title)}</a></h2>
          <p class="post-row-summary">${escapeHtml(post.summary)}</p>
          <div class="post-row-meta">${escapeHtml(post.readingTime.label)}${
        post.tags.length ? ` · ${escapeHtml(post.tags.join(', '))}` : ''
      }</div>
        </div>
      </article>`
    )
    .join('\n');

  const bodyHtml = `
  <header class="page-head">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span>Blog</span>
      </nav>
      <h1>Engineering Blog</h1>
      <p class="page-head-lead">
        Weekly notes on distributed systems, backend architecture, agentic AI workflows, and things I’m building. Follow via <a class="text-link" href="/rss.xml">RSS</a>.
      </p>
    </div>
  </header>

  <section class="band">
    <div class="container">
      <div class="post-list">
        ${rowsHtml}
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    title: `Blog · ${siteConfig.name}`,
    description:
      'Weekly engineering writing by Prachurjya Dutta on distributed systems, backend architecture, AI governance (evaluation and observability), and self-hosted AI tools.',
    canonicalPath: '/blog/',
    ogType: 'website',
    activeNav: 'blog',
    jsonLdNodes: [
      {
        '@type': 'Blog',
        '@id': `${siteConfig.url}/blog/#blog`,
        url: `${siteConfig.url}/blog/`,
        name: `${siteConfig.name} · Engineering Blog`,
        author: { '@id': `${siteConfig.url}/#person` },
      },
    ],
    bodyHtml,
  });
}

export function renderBlogPostPage(post, prevPost, nextPost) {
  const bodyHtml = `
  <article>
    <header class="page-head">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/blog/">Blog</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(post.slug)}</span>
        </nav>
        <h1>${escapeHtml(post.title)}</h1>
        <p class="page-head-lead">${escapeHtml(post.summary)}</p>
        <div class="article-meta">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatShortDate(post.date))}</time>
          <span>·</span>
          <span>${escapeHtml(post.readingTime.label)}</span>
          <span>·</span>
          <span>By ${escapeHtml(siteConfig.name)}</span>
        </div>
        ${
          post.tags.length
            ? `<div class="tag-list">${post.tags
                .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                .join('')}</div>`
            : ''
        }
      </div>
    </header>

    <div class="container">
      <div class="article-body prose">
        ${post.html}

        <nav class="article-nav" aria-label="Post navigation">
          <div>${prevPost ? `<a class="text-link" href="/blog/${escapeHtml(prevPost.slug)}/">← ${escapeHtml(prevPost.title)}</a>` : '<a class="text-link" href="/blog/">← All posts</a>'}</div>
          <div>${nextPost ? `<a class="text-link" href="/blog/${escapeHtml(nextPost.slug)}/">${escapeHtml(nextPost.title)} →</a>` : '<a class="text-link" href="/rss.xml">Subscribe via RSS</a>'}</div>
        </nav>
      </div>
    </div>
  </article>
  `;

  return renderLayout({
    title: `${post.title} · ${siteConfig.name}`,
    description: post.summary,
    canonicalPath: `/blog/${post.slug}/`,
    ogType: 'article',
    activeNav: 'blog',
    articleMeta: {
      publishedTime: post.date,
      tags: post.tags,
    },
    jsonLdNodes: [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        url: `${siteConfig.url}/blog/${post.slug}/`,
        image: siteConfig.seo.ogImage,
        author: { '@id': `${siteConfig.url}/#person` },
        publisher: { '@id': `${siteConfig.url}/#person` },
        keywords: post.tags.join(', '),
      },
    ],
    bodyHtml,
  });
}

export function renderProjectsPage() {
  const docklawSvg = `<svg viewBox="0 0 740 190" role="img" aria-label="docklaw self-hosted AI assistant stack: MacBook Pro to Rancher Desktop and Docker to OpenClaw, OpenRouter API, Web UI and Telegram bot" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
    </marker>
    <marker id="arr-d-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>

  <rect x="16" y="64" width="136" height="64" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="84" y="92" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">8 GB Intel Mac</text>
  <text x="84" y="110" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Rancher Desktop</text>

  <line x1="152" y1="96" x2="188" y2="96" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-d)"/>

  <rect x="192" y="34" width="212" height="124" rx="6" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="206" y="54" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">DOCKER COMPOSE (DOCKLAW)</text>
  <rect x="208" y="68" width="180" height="34" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="298" y="89" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.5">Patched entrypoint.sh</text>
  <rect x="208" y="112" width="180" height="34" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="298" y="133" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10.5">OpenClaw + nginx</text>

  <line x1="404" y1="74" x2="454" y2="54" stroke="var(--accent)" stroke-width="1.3" marker-end="url(#arr-d-acc)"/>
  <line x1="404" y1="96" x2="454" y2="96" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-d)"/>
  <line x1="404" y1="118" x2="454" y2="138" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-d)"/>

  <rect x="458" y="26" width="262" height="44" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="589" y="52" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">OpenRouter API (5 Providers · 0 GPU)</text>

  <rect x="458" y="76" width="262" height="40" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="589" y="100" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Web Chat UI (localhost:8080)</text>

  <rect x="458" y="122" width="262" height="42" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="589" y="147" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Telegram Bot &amp; Persistent Workspace</text>
</svg>`;

  const bodyHtml = `
  <header class="page-head">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span>Projects</span>
      </nav>
      <h1>Open Source &amp; Tools</h1>
      <p class="page-head-lead">
        Practical setups, utilities, and technical experiments built outside work and shared on GitHub.
      </p>
    </div>
  </header>

  <section class="band">
    <div class="container">
      <article class="article-body-wide prose" style="padding:0;">
        <div class="study-meta">
          <span>Open Source</span>
          <span>·</span>
          <span>Self-Hosted AI &amp; DevOps</span>
          <span>·</span>
          <span>2026</span>
        </div>
        <h2 style="margin-top:6px;">docklaw: Self-Hosted AI Assistant Setup</h2>
        <p>
          A reproducible Docker setup for running <strong>OpenClaw</strong> (an open-source self-hosted AI assistant) on constrained hardware, tested end-to-end on a <strong>MacBook Pro 2015 (Intel, 8 GB RAM, macOS 12)</strong> without a GPU. Covers Rancher Desktop, Docker Compose, OpenRouter API routing across five providers, and Telegram bot integration in roughly 30 minutes from scratch.
        </p>
        <p>
          Includes a patched <code>entrypoint.sh</code> that eliminates OOM crashes, nginx startup failures, and CLI/gateway state-directory mismatches that otherwise break the default installation on low-RAM machines.
        </p>

        <figure class="diagram-figure">
          ${docklawSvg}
          <figcaption>Architecture of docklaw: single .env configuration running OpenClaw, nginx, and Telegram integration cleanly on an 8 GB host.</figcaption>
        </figure>

        <div class="summary-strip">
          <div class="summary-box">
            <h3>Problem</h3>
            <p>The default OpenClaw setup crashes or fails silently on older Intel Macs, with no unified guide covering Rancher Desktop, Docker, OpenRouter, and Telegram together.</p>
          </div>
          <div class="summary-box">
            <h3>Solution</h3>
            <p>A single patched <code>entrypoint.sh</code>, <code>docker-compose.yml</code>, and step-by-step setup guide configured purely through <code>.env</code>, with no manual JSON editing, no OOM crashes, and reliable nginx startup.</p>
          </div>
          <div class="summary-box">
            <h3>Result</h3>
            <p>Local web chat UI at <code>localhost:8080</code>, Telegram bot access, persistent workspace, scheduled tasks, web search, and skills, with no GPU and no mandatory cloud subscription.</p>
          </div>
        </div>

        <div class="tag-list" style="margin-bottom:24px;">
          <span class="tag">Docker</span>
          <span class="tag">OpenClaw</span>
          <span class="tag">OpenRouter</span>
          <span class="tag">Telegram Bot</span>
          <span class="tag">Rancher Desktop</span>
          <span class="tag">nginx</span>
          <span class="tag">macOS</span>
        </div>

        <div class="oss-links">
          <a class="text-link" href="https://github.com/prachurjyadutta/docklaw" target="_blank" rel="noopener noreferrer">View Repository on GitHub ↗</a>
          <a class="text-link" href="https://github.com/prachurjyadutta/docklaw#readme" target="_blank" rel="noopener noreferrer">Read Full README ↗</a>
          <a class="text-link" href="/blog/self-hosted-ai-assistant-on-8gb-ram/">Read Engineering Notes →</a>
        </div>
      </article>
    </div>
  </section>

  <section class="band">
    <div class="container">
      <p class="contact-prose" style="margin-bottom:0;">
        New tools and technical write-ups are published regularly on the <a class="text-link" href="/blog/">weekly blog</a> and on <a class="text-link" href="${escapeHtml(siteConfig.social.github)}" target="_blank" rel="noopener noreferrer">github.com/prachurjyadutta ↗</a>.
      </p>
    </div>
  </section>
  `;

  return renderLayout({
    title: `Projects · ${siteConfig.name}`,
    description:
      'Open source projects and self-hosted AI tools by Prachurjya Dutta, including docklaw (Docker setup for OpenClaw on constrained hardware).',
    canonicalPath: '/projects/',
    ogType: 'website',
    activeNav: 'projects',
    jsonLdNodes: [
      {
        '@type': 'CollectionPage',
        name: `Projects · ${siteConfig.name}`,
        url: `${siteConfig.url}/projects/`,
        author: { '@id': `${siteConfig.url}/#person` },
      },
    ],
    bodyHtml,
  });
}

export function renderNotFoundPage() {
  const bodyHtml = `
  <section class="hero" style="border-bottom:none;">
    <div class="container">
      <p class="hero-kicker">404 · Page Not Found</p>
      <h1>That page isn’t here.</h1>
      <p class="hero-lead">
        The link may have moved during the site redesign. You can head back to the homepage, browse the architecture case studies, or read the latest blog posts.
      </p>
      <div class="hero-links" style="margin-bottom:0;">
        <a href="/">Home</a>
        <a href="/#systems">Architecture Case Studies</a>
        <a href="/blog/">Weekly Blog</a>
        <a href="/projects/">Projects</a>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    title: `Page Not Found · ${siteConfig.name}`,
    description: 'The requested page could not be found on pradutta.com.',
    canonicalPath: '/404.html',
    ogType: 'website',
    activeNav: '',
    bodyHtml,
  });
}
