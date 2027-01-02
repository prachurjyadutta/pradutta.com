/**
 * Sanitized RFC-style architecture case studies grounded strictly in public
 * resume achievements across Kanerika Software (internal initiative) and Oracle.
 */

export const caseStudies = [
  {
    slug: 'agentic-software-factory',
    title: 'Multi-Agent Software Factory',
    shortTitle: 'Agentic Software Factory',
    org: 'Kanerika Software · Internal AI Platform Initiative',
    period: '2026 – Present',
    role: 'Creator & Platform Architect',
    summary:
      'Designed and built an internal multi-agent software factory at Kanerika using OpenCode, Spec Kit, and a self-hosted Qwen model, splitting delivery across PM, architect, developer, QA, and DevOps personas to turn a single specification into a working full-stack application.',
    outcome:
      'Converted single product specifications into working full-stack applications (documentation, API collections, frontend, and backend) to accelerate enterprise client proofs of concept, including an AI operating system demo.',
    stack: ['Agentic AI', 'Multi-Agent Systems', 'OpenCode', 'Spec Kit', 'Self-Hosted Qwen', 'Spec-Driven Development'],
    diagramCaption:
      'Figure 1: Spec-driven multi-agent software factory pipeline at Kanerika with artifact-gated handoffs across specialized personas.',
    diagramSvg: `<svg viewBox="0 0 740 190" role="img" aria-label="Architecture diagram of Kanerika multi-agent software factory pipeline" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
    </marker>
    <marker id="arr-a-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>

  <text x="16" y="24" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="0.06em">SPEC-DRIVEN MULTI-AGENT SOFTWARE FACTORY (OPENCODE + SPEC KIT + SELF-HOSTED QWEN)</text>

  <rect x="16" y="42" width="112" height="68" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="72" y="70" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Single Spec</text>
  <text x="72" y="88" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="10">Requirements</text>

  <line x1="128" y1="76" x2="156" y2="76" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-a)"/>

  <rect x="160" y="38" width="388" height="76" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="174" y="57" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="500">PERSONA ORCHESTRATION (SELF-HOSTED QWEN)</text>
  <rect x="174" y="68" width="62" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="205" y="88" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10">PM</text>
  <rect x="246" y="68" width="76" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="284" y="88" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10">Architect</text>
  <rect x="332" y="68" width="70" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="367" y="88" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10">Dev</text>
  <rect x="412" y="68" width="54" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="439" y="88" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10">QA</text>
  <rect x="476" y="68" width="60" height="32" rx="4" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>
  <text x="506" y="88" text-anchor="middle" fill="var(--ink)" font-family="IBM Plex Mono, monospace" font-size="10">DevOps</text>

  <line x1="548" y1="76" x2="576" y2="76" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arr-a-acc)"/>

  <rect x="580" y="42" width="144" height="68" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="652" y="70" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Working App</text>
  <text x="652" y="88" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Docs · API · UI · BE</text>

  <rect x="160" y="134" width="388" height="38" rx="4" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="354" y="157" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="10">Artifact Gates: Specs · Contracts · API Collection · Automated Checks</text>
  <line x1="354" y1="114" x2="354" y2="132" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#arr-a)"/>
</svg>`,
    sections: [
      {
        heading: 'Context & Constraints',
        paragraphs: [
          'Engineering teams building enterprise proofs of concept often lose weeks on boilerplate scaffolding, mismatched API contracts, and undocumented prototypes before stakeholders can validate an idea.',
          'As an internal initiative at Kanerika Software, I wanted to test whether spec-driven development paired with a self-hosted open-weights model could compress the path from a single requirements document to a working, inspectable full-stack application without sending sensitive prospect specifications to external model APIs.',
        ],
      },
      {
        heading: 'Architecture & Workflow',
        bullets: [
          '<strong>Explicit persona decomposition:</strong> Built on OpenCode and Spec Kit, the workflow divides execution across five distinct personas: PM, Architect, Developer, QA, and DevOps. Each persona operates on bounded responsibilities rather than one sprawling unverified prompt.',
          '<strong>Structured intermediate artifacts:</strong> Every stage emits inspectable deliverables before downstream execution starts, including product specifications, architectural boundaries, runnable API collections, backend services, frontend UI, and deployment configuration.',
          '<strong>Self-hosted Qwen inference:</strong> Running a self-hosted Qwen model keeps specification and code context inside controlled infrastructure while providing predictable compute costs during iterative multi-agent loops.',
          '<strong>Rapid enterprise validation:</strong> Used the pipeline to generate working client proofs of concept, including an interactive AI operating system demo built from a single specification.',
        ],
      },
    ],
    tradeoffs: [
      {
        decision: 'Explicit multi-persona pipeline (PM, Architect, Dev, QA, DevOps) on Spec Kit',
        alternative: 'Single general-purpose coding agent operating directly from a free-form prompt',
        rationale:
          'Separating specification, architecture, implementation, and verification produces inspectable intermediate artifacts and sharply reduces silent drift across full-stack prototypes.',
      },
      {
        decision: 'Self-hosted Qwen model for internal software factory workflows',
        alternative: 'Routing all exploratory enterprise PoC specs through external hosted LLM APIs',
        rationale:
          'Eliminates data-residency concerns for sensitive prospect specifications, keeps iterative agent loops cost-predictable, and proves viability under strict enterprise privacy rules.',
      },
      {
        decision: 'Artifact-gated stage handoffs with API collections and tests',
        alternative: 'Unchecked end-to-end code generation directly into a repository',
        rationale:
          'Verifying contracts and documentation at each stage lets engineers step in, correct assumptions early, and reuse outputs reliably across client demos.',
      },
    ],
    guardrails: [
      '<strong>Artifact-gated handoffs:</strong> Every persona emits structured specs, API collections, or test outputs before the next stage executes.',
      '<strong>Human-in-the-loop architecture review:</strong> Generated code is treated as an accelerated draft that still goes through explicit engineering review before client demonstrations or downstream reuse.',
      '<strong>Local data boundary:</strong> Self-hosted inference ensures confidential specifications never leave controlled infrastructure.',
    ],
    impact: [
      'Turned a single product specification into a working application with docs, API collection, frontend, and backend.',
      'Accelerated enterprise client proofs of concept at Kanerika, including an AI operating system demo.',
      'Established a repeatable internal blueprint for spec-driven development with AI coding agents.',
    ],
  },
  {
    slug: 'db-native-ai-agents',
    title: 'DB-Native AI Agent Integration Framework',
    shortTitle: 'DB-Native AI Agent Framework',
    org: 'Oracle · Customer Data Platform',
    period: '2025 – 2026',
    role: 'Project Lead & Principal Architect',
    summary:
      'Designed and shipped a reusable database-native framework for asynchronous invocation of Fusion AI Studio agents directly from Oracle databases, complete with token caching, isolated transactions, job scheduling, and full audit trails to automate FCPA compliance classification.',
    outcome:
      'New AI agents onboard with zero infrastructure changes; powers automated FCPA compliance classification across Oracle’s global customer data, removing hundreds of hours of expert manual review daily.',
    stack: ['Oracle DB', 'PL/SQL', 'Fusion AI Studio', 'Async Job Scheduling', 'Token Caching', 'Audit Trails'],
    diagramCaption:
      'Figure 2: Asynchronous DB-native AI agent execution path isolating external AI latency and failure modes from core transactional tables.',
    diagramSvg: `<svg viewBox="0 0 740 240" role="img" aria-label="Architecture diagram of DB-native async AI agent integration framework" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
    </marker>
    <marker id="arr-b-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>

  <rect x="16" y="18" width="490" height="204" rx="6" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="30" y="38" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="10.5">ORACLE DATABASE BOUNDARY (ZERO EXTRA INFRA PER AGENT)</text>

  <rect x="32" y="56" width="132" height="58" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="98" y="81" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Core Data Write</text>
  <text x="98" y="99" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Customer Party</text>

  <line x1="164" y1="85" x2="196" y2="85" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-b)"/>

  <rect x="200" y="56" width="132" height="58" rx="5" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="266" y="81" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Async Job Queue</text>
  <text x="266" y="99" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Scheduler + State</text>

  <line x1="332" y1="85" x2="364" y2="85" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-b)"/>

  <rect x="368" y="56" width="124" height="58" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="430" y="81" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Token Cache</text>
  <text x="430" y="99" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Isolated Txns</text>

  <rect x="200" y="146" width="292" height="56" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="346" y="170" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Immutable Audit Trail &amp; Classification Store</text>
  <text x="346" y="188" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Request · Response · Status · FCPA Decision</text>

  <line x1="266" y1="114" x2="266" y2="142" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#arr-b)"/>
  <line x1="430" y1="114" x2="430" y2="142" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#arr-b)"/>

  <rect x="548" y="72" width="176" height="96" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="636" y="106" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="13" font-weight="600">Fusion AI Studio</text>
  <text x="636" y="125" text-anchor="middle" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="10">Pluggable Agents</text>
  <text x="636" y="145" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">FCPA · Risk · Triage</text>

  <line x1="492" y1="96" x2="544" y2="108" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arr-b-acc)"/>
  <line x1="544" y1="138" x2="496" y2="164" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arr-b-acc)"/>
</svg>`,
    sections: [
      {
        heading: 'Context & Constraints',
        paragraphs: [
          'Global customer master data required Foreign Corrupt Practices Act (FCPA) compliance classification across incoming and updated accounts. Manual expert review consumed hundreds of hours daily, yet calling AI agents synchronously from transactional database workflows was unacceptable: model latency is measured in seconds, external endpoints fail unpredictably, and regulatory compliance demands complete, tamper-evident audit trails.',
          'Equally important, FCPA classification was only the first AI use case on the customer data platform. Building a one-off integration pipeline with separate middleware deployments for every new agent would slow onboarding to weeks per workflow.',
        ],
      },
      {
        heading: 'Architecture',
        bullets: [
          '<strong>Decoupled asynchronous invocation:</strong> Core customer writes enqueue classification jobs rather than blocking on external HTTP calls. A scheduled DB-native dispatcher manages polling, retries, and job-status transitions cleanly.',
          '<strong>Isolated transactions &amp; token caching:</strong> Auth tokens for Fusion AI Studio are cached and refreshed centrally inside isolated autonomous transactions, preventing auth bursts under batch load and ensuring status and audit commits survive downstream failures.',
          '<strong>Pluggable registry model:</strong> Agent endpoint metadata, payload mappings, and retry policies are configuration-driven. New Fusion AI Studio agents onboard with zero new microservices, containers, or infrastructure changes.',
          '<strong>Full regulatory auditability:</strong> Every invocation records payload state, job lifecycle timestamps, token-safe execution metadata, and classification outputs for downstream compliance audits.',
        ],
      },
    ],
    tradeoffs: [
      {
        decision: 'DB-native asynchronous framework inside Oracle DB',
        alternative: 'Standing up a dedicated external microservice + separate message broker per AI workflow',
        rationale:
          'Customer master data and compliance workflows already lived transactionally in Oracle DB. Keeping orchestration DB-native eliminated cross-system sync lag, cut operational footprint to zero new infrastructure per agent, and gave immediate atomic consistency between record state and job queue.',
      },
      {
        decision: 'Isolated autonomous transactions for job state &amp; audit logging',
        alternative: 'Coupling audit/status updates to the caller’s primary business transaction',
        rationale:
          'If an external agent call times out or a downstream update rolls back, audit logs and failure states must never vanish with the rollback. Isolated transactions guarantee observability under partial failure.',
      },
      {
        decision: 'Centralized token caching with expiry-aware refresh',
        alternative: 'Fetching fresh OAuth/API tokens on every agent invocation',
        rationale:
          'Batch classification bursts would otherwise throttle the identity provider and inflate tail latency. Caching tokens safely within the framework keeps invocation overhead predictable.',
      },
    ],
    guardrails: [
      '<strong>Blast-radius isolation:</strong> External AI latency or outages degrade only asynchronous classification queues, never blocking core Sales or Finance customer operations.',
      '<strong>Idempotent job-status machine:</strong> Explicit queued / in-flight / succeeded / retryable-failed transitions prevent duplicate classification storms.',
      '<strong>End-to-end audit trail:</strong> Satisfies legal and regulatory review requirements for automated FCPA compliance decisions.',
    ],
    impact: [
      'Powers automated FCPA compliance classification across Oracle’s global customer master data.',
      'Removed hundreds of hours of expert manual compliance review every day.',
      'Turned AI agent onboarding from a multi-week infrastructure project into a zero-infrastructure configuration change.',
    ],
  },
  {
    slug: 'cdp-rearchitecture',
    title: 'NextGen Customer Data Platform, Tenancy Abstraction & Zero-Error Migrations',
    shortTitle: 'NextGen CDP & Data Migrations',
    org: 'Oracle · Customer Data Management',
    period: '2019 – 2026',
    role: 'Project Lead (2025 – 2026) · Technical Lead (2019 – 2025)',
    summary:
      'Six years as sole technical owner of Oracle’s 100M+ record Customer Data Management platform, followed by leading its ground-up monolith-to-microservices re-architecture, Cross-Org Data API, and cloud-native Annual Sales Territory Migration platform.',
    outcome:
      'Re-architected a decade-old monolith onto OCI/OKE microservices, cut new data-operation onboarding by ~80% (single sprint), migrated 100K+ Cerner accounts with zero rollback, and ran FY2025 territory migration across 4–5M rows with zero errors.',
    stack: ['Java Spring Boot', 'Python FastAPI', 'Kafka', 'OpenSearch', 'Kubernetes (OKE/Helm)', 'Oracle DB', 'Streamlit'],
    diagramCaption:
      'Figure 3: Target cloud-native NextGen CDP microservices topology paired with the DB-backed REST contract shielding downstream consumers across tenancy boundaries.',
    diagramSvg: `<svg viewBox="0 0 740 255" role="img" aria-label="Architecture diagram of NextGen Customer Data Platform microservices and tenancy boundary REST abstraction" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
    </marker>
    <marker id="arr-c-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
    </marker>
  </defs>

  <text x="16" y="22" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="10.5">OCI / MANAGED KUBERNETES (OKE + HELM)</text>

  <rect x="16" y="34" width="150" height="58" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="91" y="59" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Self-Service Ops</text>
  <text x="91" y="77" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">20+ Ops · Streamlit</text>

  <line x1="166" y1="63" x2="198" y2="63" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-c)"/>

  <rect x="202" y="34" width="176" height="58" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="290" y="59" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Core Services</text>
  <text x="290" y="77" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Spring Boot · FastAPI</text>

  <line x1="378" y1="63" x2="412" y2="63" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-c)"/>

  <rect x="416" y="34" width="128" height="58" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="480" y="59" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Kafka Stream</text>
  <text x="480" y="77" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Event Backbone</text>

  <line x1="544" y1="63" x2="574" y2="63" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-c)"/>

  <rect x="578" y="34" width="146" height="58" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="651" y="59" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">OpenSearch</text>
  <text x="651" y="77" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Distributed Search</text>

  <line x1="290" y1="92" x2="290" y2="146" stroke="var(--accent)" stroke-width="1.3" marker-end="url(#arr-c-acc)"/>

  <rect x="16" y="150" width="212" height="74" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="122" y="177" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">3+ Sales Planning Teams</text>
  <text x="122" y="196" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Stable REST Contract</text>
  <text x="122" y="211" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Zero Consumer Rewrites</text>

  <line x1="228" y1="187" x2="262" y2="187" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#arr-c-acc)"/>

  <rect x="266" y="150" width="214" height="74" rx="5" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.4"/>
  <text x="373" y="177" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Cross-Org Data API</text>
  <text x="373" y="196" text-anchor="middle" fill="var(--accent)" font-family="IBM Plex Mono, monospace" font-size="9.5">DB-Backed REST Abstraction</text>
  <text x="373" y="211" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">Tenancy Boundary Shield</text>

  <line x1="480" y1="187" x2="514" y2="187" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#arr-c)"/>

  <rect x="518" y="150" width="206" height="74" rx="5" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="621" y="177" text-anchor="middle" fill="var(--ink)" font-family="Inter, sans-serif" font-size="12" font-weight="600">Master Customer DB</text>
  <text x="621" y="196" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">100M+ Party Records</text>
  <text x="621" y="211" text-anchor="middle" fill="var(--muted)" font-family="IBM Plex Mono, monospace" font-size="9.5">6-Stage Validated Pipeline</text>
</svg>`,
    sections: [
      {
        heading: 'Context & Constraints',
        paragraphs: [
          'Oracle’s internal Customer Data Management platform serves as the master-data backbone for 100M+ party records shared across global Sales and Finance. As sole technical owner for six years across 10+ PI cycles, I evolved a decade-old monolith without risking downstream financial or territory disruptions, aligning legal, finance, operations, and 10+ contributors on every major release.',
          'In 2025 – 2026, I led a team of 4–5 engineers on NextGen CRA: re-architecting the monolith into cloud-native microservices while simultaneously replacing fragile fiscal year-end territory migration scripts and insulating downstream Sales Planning consumers from database tenancy moves.',
        ],
      },
      {
        heading: 'Key Architectural Pillars',
        bullets: [
          '<strong>Cloud-native microservices replacement:</strong> Replaced monolithic batch and query paths with Java Spring Boot and Python FastAPI services, OpenSearch for distributed entity search, Kafka for event streaming, and Helm-managed deployments on OCI Kubernetes (OKE).',
          '<strong>Composable 6-stage self-service pipeline:</strong> Standardized every data operation onto a single invariant-enforcing pipeline: <em>upload → load → automated veto → staging → execution → reporting</em>. Grew self-service coverage from 10 to 20+ operation types (merges, inactivations, bulk classification, fraud automation, territory migration, AI-assisted duplicate detection), eliminating daily engineering involvement in routine data ops.',
          '<strong>Cross-Org Data API &amp; tenancy boundary abstraction:</strong> Built a DB-backed REST contract over the customer database consumed by 3+ downstream Sales Planning teams so underlying database tenancies could migrate with zero consumer code changes. That pattern was later reused for subsequent tenancy migrations.',
          '<strong>Annual Sales Territory Migration platform:</strong> Replaced a brittle laptop-run fiscal year-end script with a cloud-native Python/FastAPI service on OKE and a Streamlit operational control surface, migrating 4–5M rows at fiscal year-end.',
        ],
      },
    ],
    tradeoffs: [
      {
        decision: 'DB-backed REST abstraction layer over the customer DB for Cross-Org Data API',
        alternative: 'Standalone synced microservice with an independent read replica/cache',
        rationale:
          'Avoided dual-write complexity and synchronization lag during active database tenancy migrations while giving 3+ Sales Planning teams a clean, topology-independent REST contract.',
      },
      {
        decision: 'Composable 6-stage pipeline with mandatory automated veto &amp; end-user observability',
        alternative: 'Bespoke ETL scripts per data operation requested by business teams',
        rationale:
          'Up-front investment in shared staging, veto rules, diagnostic reporting, and batch error pattern analysis cut onboarding time for new operations by ~80% (shipping new flows in a single sprint) and turned observability into a launch-blocking platform standard.',
      },
      {
        decision: 'Three-stage validation pipeline for Cerner acquisition migration (profiling → staging → reconciliation)',
        alternative: 'Direct bulk upsert with post-hoc manual cleanup',
        rationale:
          'With 100K+ enterprise accounts entering a 100M+ master-data graph, silent schema drift is far costlier than pre-load verification. Three-stage validation achieved zero rollback.',
      },
    ],
    guardrails: [
      '<strong>Prioritization by consequence of failure:</strong> Roadmap sequencing anchored on blast radius across global Sales and Finance.',
      '<strong>Automated veto stage:</strong> Blocks malformed or policy-violating batch records before execution touches production master tables.',
      '<strong>Launch-blocking end-user observability:</strong> Diagnostic reporting and batch error pattern analysis became mandatory release criteria rather than afterthoughts.',
    ],
    impact: [
      'Cut onboarding time for new self-service data operations by ~80%; new flows ship in a single sprint across 20+ operation types.',
      'Completed FY2025 Annual Sales Territory Migration across 4–5 million rows with zero errors and zero post-migration issues.',
      'Delivered Cerner enterprise migration (100K+ accounts) with zero rollback.',
      'Protected 3+ downstream Sales Planning teams from rewrites across database tenancy migrations.',
    ],
  },
];
