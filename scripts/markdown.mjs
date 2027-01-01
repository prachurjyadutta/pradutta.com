/**
 * Zero-dependency Markdown + YAML frontmatter compiler for pradutta.com.
 * Supports headings (with anchor IDs), paragraphs, bold/italic/strike, inline code,
 * links, images, fenced code blocks with lightweight syntax highlighting, tables,
 * blockquotes, ordered/unordered lists, horizontal rules, and raw HTML/SVG blocks.
 */

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { data: {}, body: normalized };
  }

  const fmText = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data = {};
  let currentListKey = null;

  for (const rawLine of fmText.split('\n')) {
    const line = rawLine.trimEnd();
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (currentListKey && /^\s*-\s+/.test(line)) {
      const val = stripQuotes(line.replace(/^\s*-\s+/, '').trim());
      data[currentListKey].push(val);
      continue;
    }
    currentListKey = null;

    const match = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!match) continue;
    const [, key, rawVal] = match;
    const val = rawVal.trim();

    if (val === '') {
      data[key] = [];
      currentListKey = key;
    } else if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(',').map((item) => stripQuotes(item.trim())).filter(Boolean)
        : [];
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else {
      data[key] = stripQuotes(val);
    }
  }

  return { data, body };
}

function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

export function estimateReadingTime(markdownBody) {
  const words = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return { words, minutes, label: `${minutes} min read` };
}

function highlightCode(code, lang) {
  const safe = escapeHtml(code);
  const normalizedLang = (lang || '').toLowerCase();
  if (!normalizedLang || normalizedLang === 'text' || normalizedLang === 'txt') {
    return safe;
  }

  // Tokenize safely in a single pass so injected <span> tags are never re-matched
  const tokenPatterns = {
    sql: /(--[^\n]*|\/\*[\s\S]*?\*\/|'[^']*'|\b(?:SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|OR|REPLACE|PACKAGE|PROCEDURE|FUNCTION|BEGIN|END|COMMIT|ROLLBACK|PRAGMA|AUTONOMOUS_TRANSACTION|RETURN|DECLARE|EXCEPTION|WHEN|THEN|ELSE|IF|END IF|FOR|LOOP|AS|IS|IN|OUT|AND|NOT|NULL|JOIN|ON|GROUP|BY|ORDER|INDEX|TABLE|VARCHAR2|NUMBER|CLOB|TIMESTAMP)\b|\b\d+(?:\.\d+)?\b)/gi,
    yaml: /(#[^\n]*|"[^"]*"|'[^']*'|^[ \t]*[A-Za-z0-9_.-]+(?=\s*:)|\b(?:true|false|null)\b|\b\d+(?:\.\d+)?\b)/gm,
    yml: /(#[^\n]*|"[^"]*"|'[^']*'|^[ \t]*[A-Za-z0-9_.-]+(?=\s*:)|\b(?:true|false|null)\b|\b\d+(?:\.\d+)?\b)/gm,
    bash: /(#[^\n]*|"[^"]*"|'[^']*'|\$\{?[A-Za-z0-9_]+\}?|\b(?:if|then|else|fi|for|do|done|export|set|exec|echo|docker|kubectl|helm|git|npm|node|python3|curl|mkdir|cd|cp|rm)\b)/gm,
    sh: /(#[^\n]*|"[^"]*"|'[^']*'|\$\{?[A-Za-z0-9_]+\}?|\b(?:if|then|else|fi|for|do|done|export|set|exec|echo|docker|kubectl|helm|git|npm|node|python3|curl|mkdir|cd|cp|rm)\b)/gm,
    json: /("[^"]*"(?=\s*:)|"[^"]*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b)/g,
    python: /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\n]*"|'[^'\n]*'|\b(?:async|await|def|class|return|import|from|as|if|elif|else|for|in|while|try|except|finally|with|raise|yield|None|True|False|and|or|not|pass|lambda)\b|\b\d+(?:\.\d+)?\b)/g,
    java: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"[^"\n]*"|@[A-Za-z0-9_]+|\b(?:public|private|protected|class|interface|record|extends|implements|static|final|void|return|new|if|else|for|while|try|catch|finally|throw|throws|import|package|boolean|int|long|double|var|null|true|false)\b|\b\d+(?:\.\d+)?\b)/g,
    default: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"[^"\n]*"|'[^'\n]*'|`[^`\n]*`|\b(?:const|let|var|function|async|await|return|if|else|for|while|try|catch|export|import|from|default|class|new|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b)/g,
  };

  const regex = tokenPatterns[normalizedLang] || tokenPatterns.default;

  return safe.replace(regex, (token) => {
    if (
      token.startsWith('//') ||
      token.startsWith('/*') ||
      token.startsWith('#') ||
      token.startsWith('--')
    ) {
      return `<span class="tok-comment">${token}</span>`;
    }
    if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith('`')
    ) {
      if (normalizedLang === 'json' && safe.includes(`${token}:`)) {
        return `<span class="tok-key">${token}</span>`;
      }
      return `<span class="tok-string">${token}</span>`;
    }
    if (token.startsWith('@') || token.startsWith('$')) {
      return `<span class="tok-key">${token}</span>`;
    }
    if (/^-?\d/.test(token)) {
      return `<span class="tok-number">${token}</span>`;
    }
    if ((normalizedLang === 'yaml' || normalizedLang === 'yml') && !/^(true|false|null)$/.test(token)) {
      return `<span class="tok-key">${token}</span>`;
    }
    return `<span class="tok-keyword">${token}</span>`;
  });
}

function renderInline(text) {
  // Preserve inline code spans first
  const codeSpans = [];
  let out = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // Escape raw HTML in inline text (except safe inline tags like <kbd> or <br>)
  out = escapeHtml(out);

  // Images
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, title) => {
    const titleAttr = title ? ` title="${title}"` : '';
    return `<img src="${src}" alt="${alt}"${titleAttr} loading="lazy" />`;
  });

  // Links
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label, href, title) => {
    const isExternal = /^https?:\/\//.test(href) && !href.startsWith('https://pradutta.com');
    const rel = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const titleAttr = title ? ` title="${title}"` : '';
    return `<a href="${href}"${titleAttr}${rel}>${label}</a>`;
  });

  // Bold, italic, strikethrough
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/(^|\s)_([^_]+)_(?=\s|[.,!?;:]|$)/g, '$1<em>$2</em>');
  out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Restore inline code spans
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
  return out;
}

export function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks
    const fenceMatch = trimmed.match(/^```([A-Za-z0-9_-]*)$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // consume closing fence
      const codeText = codeLines.join('\n');
      const langLabel = lang ? `<span class="code-lang">${escapeHtml(lang)}</span>` : '';
      html.push(
        `<div class="code-block">${langLabel}<pre><code class="lang-${escapeHtml(lang || 'text')}">${highlightCode(codeText, lang)}</code></pre></div>`
      );
      continue;
    }

    // Raw HTML block passthrough (e.g., <figure>, <svg>, <details>)
    if (/^<(figure|svg|details|div)\b/i.test(trimmed)) {
      const tag = trimmed.match(/^<([a-z0-9]+)/i)[1].toLowerCase();
      const rawLines = [line];
      i++;
      if (!trimmed.includes(`</${tag}>`)) {
        while (i < lines.length) {
          rawLines.push(lines[i]);
          if (lines[i].includes(`</${tag}>`)) {
            i++;
            break;
          }
          i++;
        }
      }
      html.push(rawLines.join('\n'));
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].trim();
      const id = slugify(content);
      html.push(`<h${level} id="${id}">${renderInline(content)}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      html.push('<hr />');
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      html.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    // Table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]+\s*$/.test(lines[i + 1])
    ) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i++;
      }
      html.push(`<ul>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      html.push(`<ol>${items.map((item) => `<li>${renderInline(item)}</li>`).join('')}</ol>`);
      continue;
    }

    // Paragraph (accumulate consecutive non-block lines)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|```|>|[-*+]\s|\d+\.\s|(-{3,}|\*{3,}|_{3,})$|<(figure|svg|details|div)\b)/i.test(
        lines[i].trim()
      )
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
  }

  return html.join('\n');
}
