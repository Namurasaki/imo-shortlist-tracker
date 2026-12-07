import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface LatexRendererProps {
  content: string;
  className?: string;
}

const AOPS_KATEX_MACROS: Record<string, string> = {
  '\\RR': '\\mathbb{R}',
  '\\NN': '\\mathbb{N}',
  '\\ZZ': '\\mathbb{Z}',
  '\\QQ': '\\mathbb{Q}',
  '\\CC': '\\mathbb{C}',
  '\\dg': '^\\circ',
  '\\degree': '^\\circ',
  '\\cycsum': '\\sum_{\\text{cyc}}',
  '\\symsum': '\\sum_{\\text{sym}}',
  '\\cycprod': '\\prod_{\\text{cyc}}',
  '\\symprod': '\\prod_{\\text{sym}}',
  '\\ol': '\\overline{#1}',
  '\\ul': '\\underline{#1}',
  '\\wt': '\\widetilde{#1}',
  '\\wh': '\\widehat{#1}',
  '\\eps': '\\varepsilon',
  '\\emp': '\\varnothing',
  '\\floor': '\\left\\lfloor #1 \\right\\rfloor',
  '\\ceil': '\\left\\lceil #1 \\right\\rceil',
  '\\abs': '\\left| #1 \\right|',
  '\\lcm': '\\operatorname{lcm}',
  '\\cis': '\\operatorname{cis}',
  '\\pow': '\\operatorname{Pow}',
};

/**
 * Custom SVG Diagrams for the two problems in Big Beautiful Shortlist v2.1
 * that include \begin{asy} blocks (2023 C3 and 2023 C6).
 */
const AsyDiagram: React.FC<{ code: string }> = ({ code }) => {
  const isJapaneseTriangle = code.includes('lightred') || code.includes('unitcircle');
  const isGridPaths = code.includes('miterjoin') || code.includes('(5,-5)');

  if (isJapaneseTriangle) {
    const redIndices = [0, 0, 2, 2, 3, 0];
    const pathCols = [0, 1, 1, 2, 2, 2];
    const rowStepY = 30;
    const colStepX = 34;
    const centerX = 130;
    const startY = 26;

    const getCoords = (row: number, col: number) => ({
      x: centerX - (row * colStepX) / 2 + col * colStepX,
      y: startY + row * rowStepY,
    });

    const pathPoints = pathCols.map((col, row) => getCoords(row, col));
    const polylinePoints = pathPoints.map((p) => `${p.x},${p.y}`).join(' ');

    return (
      <div className="my-4 flex flex-col items-center justify-center">
        <svg
          width="260"
          height="220"
          viewBox="0 0 260 220"
          className="overflow-visible text-slate-800 dark:text-slate-200"
        >
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: r + 1 }).map((__, c) => {
              const { x, y } = getCoords(r, c);
              const isRed = redIndices[r] === c;
              const isOnPath = pathCols[r] === c;
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={x}
                  cy={y}
                  r={10}
                  fill={isRed ? '#f87171' : '#ffffff'}
                  stroke={isOnPath ? '#0f172a' : '#64748b'}
                  strokeWidth={isOnPath ? '2.5' : '1.5'}
                  className={isRed ? '' : 'dark:fill-slate-800 dark:stroke-slate-400'}
                />
              );
            })
          )}
          <line
            x1={35}
            y1={200}
            x2={225}
            y2={200}
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon points="35,200 42,196 42,204" fill="currentColor" />
          <polygon points="225,200 218,196 218,204" fill="currentColor" />
          <text
            x="130"
            y="216"
            textAnchor="middle"
            className="fill-current text-xs font-serif italic"
          >
            n = 6
          </text>
        </svg>
      </div>
    );
  }

  if (isGridPaths) {
    const scale = 32;
    const pad = 16;
    const toSvg = (x: number, y: number) => `${pad + x * scale},${pad + -y * scale}`;
    const poly = (pts: [number, number][]) => pts.map(([x, y]) => toSvg(x, y)).join(' ');

    return (
      <div className="my-4 flex flex-col items-center justify-center">
        <svg
          width={5 * scale + pad * 2}
          height={5 * scale + pad * 2}
          viewBox={`0 0 ${5 * scale + pad * 2} ${5 * scale + pad * 2}`}
          className="text-slate-900 dark:text-slate-100"
        >
          {[1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <line
                x1={pad + i * scale}
                y1={pad}
                x2={pad + i * scale}
                y2={pad + 5 * scale}
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
              <line
                x1={pad}
                y1={pad + i * scale}
                x2={pad + 5 * scale}
                y2={pad + i * scale}
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </React.Fragment>
          ))}
          <rect
            x={pad}
            y={pad}
            width={5 * scale}
            height={5 * scale}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <polyline
            points={poly([
              [0, -1],
              [3, -1],
              [3, -2],
              [1, -2],
              [1, -4],
              [4, -4],
              [4, -3],
              [2, -3],
              [2, -2],
            ])}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <polyline
            points={poly([
              [3, 0],
              [3, -1],
            ])}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <polyline
            points={poly([
              [1, -4],
              [1, -5],
            ])}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <polyline
            points={poly([
              [4, -3],
              [4, -1],
              [5, -1],
            ])}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    );
  }

  return null;
};

/**
 * Interactive AoPS-style collapsible [hide=Title]...[/hide] block.
 */
const AopsHideBox: React.FC<{ title?: string; body: string }> = ({ title, body }) => {
  const [open, setOpen] = useState(false);
  const displayTitle = title?.trim() || 'Click to reveal hidden text';

  return (
    <div className="my-2.5 rounded-lg border border-slate-300/80 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-800/50 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center gap-1.5 px-3 py-2 text-left text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-slate-200/60 dark:hover:bg-slate-700/50 transition-colors"
      >
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        )}
        <span
          dangerouslySetInnerHTML={{
            __html: renderMathAndFormatting(displayTitle),
          }}
        />
      </button>
      {open && (
        <div className="px-3.5 py-2.5 border-t border-slate-300/60 dark:border-slate-700/60 bg-white/70 dark:bg-slate-900/50">
          <LatexRenderer content={body} />
        </div>
      )}
    </div>
  );
};

function sanitizeColor(raw: string): string | null {
  const cleaned = raw.trim().replace(/^["']|["']$/g, '');
  if (/^#[0-9a-fA-F]{3,8}$/.test(cleaned)) return cleaned;
  if (/^[a-zA-Z]{2,25}$/.test(cleaned)) return cleaned;
  if (/^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/.test(cleaned)) return cleaned;
  return null;
}

function sanitizeUrl(raw: string): string | null {
  const cleaned = raw.trim().replace(/^["']|["']$/g, '');
  if (/^https?:\/\/[^\s"'<>]+$/i.test(cleaned)) return cleaned;
  return null;
}

function sanitizeFontSize(raw: string): string | null {
  const cleaned = raw.trim().replace(/^["']|["']$/g, '');
  const numMatch = cleaned.match(/^(\d+(?:\.\d+)?)(%|px|em)?$/i);
  if (!numMatch) return null;
  const val = parseFloat(numMatch[1]);
  const unit = (numMatch[2] || '%').toLowerCase();
  if (unit === '%') {
    const clamped = Math.min(200, Math.max(70, val));
    return `${clamped}%`;
  }
  if (unit === 'px') {
    const clamped = Math.min(28, Math.max(10, val));
    return `${clamped}px`;
  }
  if (unit === 'em') {
    const clamped = Math.min(2, Math.max(0.7, val));
    return `${clamped}em`;
  }
  return null;
}

/**
 * Renders inline math, AoPS BBCode, and LaTeX prose formatting within a block of text.
 */
function renderMathAndFormatting(raw: string): string {
  let text = raw;

  // Normalize AoPS [tex]...[/tex] and [latex]...[/latex] tags
  text = text.replace(/\[(?:tex|latex)\]([\s\S]*?)\[\/(?:tex|latex)\]/gi, (_, inner) => {
    const trimmed = inner.trim();
    if (trimmed.startsWith('$') || trimmed.startsWith('\\[') || trimmed.startsWith('\\begin{')) {
      return trimmed;
    }
    return `$${trimmed}$`;
  });

  // Normalize align, align*, eqnarray, eqnarray*, equation, equation*, gather, gather*, multline* into $$ ... $$
  text = text.replace(
    /\\begin\{(align\*?|eqnarray\*?|gather\*?|multline\*?)\}([\s\S]*?)\\end\{\1\}/g,
    (_, env: string, inner: string) => {
      if (env.startsWith('gather')) {
        return `$$\\begin{gathered}${inner}\\end{gathered}$$`;
      }
      return `$$\\begin{aligned}${inner}\\end{aligned}$$`;
    }
  );
  text = text.replace(
    /\\begin\{equation\*?\}([\s\S]*?)\\end\{equation\*?\}/g,
    (_, inner: string) => `$$${inner}$$`
  );

  // Normalize \[ ... \] to $$ ... $$
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => `$$${inner}$$`);

  // Normalize \( ... \) to $ ... $
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner) => `$${inner}$`);

  // Tokenize math blocks so we don't accidentally apply text/BBCode replacements inside math
  const mathBlocks: { display: boolean; math: string }[] = [];

  // Extract display math $$ ... $$
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
    const id = mathBlocks.length;
    mathBlocks.push({ display: true, math: math.trim() });
    return `@@MATH_BLOCK_${id}@@`;
  });

  // Extract inline math $ ... $ (allowing escaped \$ inside)
  text = text.replace(/\$((?:\\.|[^\$\\])+?)\$/g, (_, math) => {
    const id = mathBlocks.length;
    mathBlocks.push({ display: false, math: math.trim() });
    return `@@MATH_BLOCK_${id}@@`;
  });

  // Tokenize [code]...[/code] blocks so their contents aren't formatted
  const codeBlocks: string[] = [];
  text = text.replace(/\[code\]([\s\S]*?)\[\/code\]/gi, (_, code) => {
    const id = codeBlocks.length;
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    codeBlocks.push(escaped);
    return `@@CODE_BLOCK_${id}@@`;
  });

  // Escape raw HTML characters in prose
  text = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Remove \begin{center} and \end{center} wrappers
  text = text.replace(/\\begin\{center\}/g, '<div class="text-center my-2">');
  text = text.replace(/\\end\{center\}/g, '</div>');

  // Handle \href{url}{label}
  text = text.replace(/\\href\{([^}]+)\}\{([^}]+)\}/g, (_, url, label) => {
    const safeUrl = sanitizeUrl(url);
    if (!safeUrl) return label;
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 underline hover:opacity-80">${label}</a>`;
  });

  // Handle AoPS BBCode [url=...]...[/url] and [url]...[/url]
  text = text.replace(/\[url=([^\]]+)\]([\s\S]*?)\[\/url\]/gi, (_, url, label) => {
    const safeUrl = sanitizeUrl(url);
    if (!safeUrl) return label;
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 underline hover:opacity-80">${label}</a>`;
  });
  text = text.replace(/\[url\]([\s\S]*?)\[\/url\]/gi, (_, url) => {
    const safeUrl = sanitizeUrl(url);
    if (!safeUrl) return url;
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 underline hover:opacity-80">${safeUrl}</a>`;
  });

  // Handle AoPS BBCode inline formatting (multi-pass to support nested tags like [b][i]...[/i][/b])
  for (let pass = 0; pass < 3; pass++) {
    text = text.replace(/\[b\]([\s\S]*?)\[\/b\]/gi, '<strong>$1</strong>');
    text = text.replace(/\[i\]([\s\S]*?)\[\/i\]/gi, '<em>$1</em>');
    text = text.replace(/\[u\]([\s\S]*?)\[\/u\]/gi, '<span class="underline">$1</span>');
    text = text.replace(/\[s\]([\s\S]*?)\[\/s\]/gi, '<span class="line-through">$1</span>');
    text = text.replace(/\[center\]([\s\S]*?)\[\/center\]/gi, '<div class="text-center my-2">$1</div>');
    text = text.replace(/\[color=([^\]]+)\]([\s\S]*?)\[\/color\]/gi, (_, color, inner) => {
      const safeColor = sanitizeColor(color);
      return safeColor ? `<span style="color:${safeColor}">${inner}</span>` : inner;
    });
    text = text.replace(/\[size=([^\]]+)\]([\s\S]*?)\[\/size\]/gi, (_, size, inner) => {
      const safeSize = sanitizeFontSize(size);
      return safeSize ? `<span style="font-size:${safeSize}">${inner}</span>` : inner;
    });
    text = text.replace(
      /\[spoiler\]([\s\S]*?)\[\/spoiler\]/gi,
      '<span class="px-1 rounded bg-slate-800 text-slate-800 dark:bg-slate-200 dark:text-slate-200 hover:bg-transparent hover:text-inherit transition-colors cursor-pointer" title="Hover to reveal spoiler">$1</span>'
    );
  }

  // Handle nested or simple LaTeX text commands (\textbf, \textit, \emph, \underline, \textsc)
  for (let pass = 0; pass < 2; pass++) {
    text = text.replace(/\\textbf\{([^{}]*)\}/g, '<strong>$1</strong>');
    text = text.replace(/\\textit\{([^{}]*)\}/g, '<em>$1</em>');
    text = text.replace(/\\emph\{([^{}]*)\}/g, '<em>$1</em>');
    text = text.replace(/\\underline\{([^{}]*)\}/g, '<span class="underline">$1</span>');
    text = text.replace(
      /\\textsc\{([^{}]*)\}/g,
      '<span class="uppercase tracking-wider text-xs font-semibold">$1</span>'
    );
    text = text.replace(/\\text\{([^{}]*)\}/g, '$1');
  }

  // Handle LaTeX special prose symbols
  text = text
    .replace(/``/g, '“')
    .replace(/''/g, '”')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/\\ldots/g, '…')
    .replace(/\\dots/g, '…')
    .replace(/\\noindent\b\s*/g, '')
    .replace(/\\normalsize\b\s*/g, '')
    .replace(/\\newpage\b\s*/g, '')
    .replace(/\\vspace\*?\{[^}]*\}/g, '')
    .replace(/\\hspace\*?\{[^}]*\}/g, ' ')
    .replace(/\\,/g, '&#8239;')
    .replace(/~/g, '&nbsp;')
    .replace(/\\&/g, '&amp;')
    .replace(/\\%/g, '%')
    .replace(/\\#/g, '#')
    .replace(/\\_/g, '_');

  // Convert double newlines to paragraph breaks
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  let htmlWithPlaceholders =
    paragraphs.length > 1
      ? paragraphs
          .map((p) => `<p class="mb-3 last:mb-0">${p.replace(/\\\\/g, '<br/>')}</p>`)
          .join('')
      : text.replace(/\\\\/g, '<br/>');

  // Restore [code] blocks
  htmlWithPlaceholders = htmlWithPlaceholders.replace(/@@CODE_BLOCK_(\d+)@@/g, (_, idxStr) => {
    const code = codeBlocks[Number(idxStr)] ?? '';
    if (code.includes('\n')) {
      return `<pre class="my-2 p-2.5 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto"><code>${code.trim()}</code></pre>`;
    }
    return `<code class="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 font-mono text-[0.9em]">${code}</code>`;
  });

  // Restore math blocks and render with KaTeX
  return htmlWithPlaceholders.replace(/@@MATH_BLOCK_(\d+)@@/g, (_, idxStr) => {
    const block = mathBlocks[Number(idxStr)];
    if (!block) return '';
    try {
      const cleanedMath = block.math
        .replace(/\\mbox\{/g, '\\text{')
        .replace(/\\bold\{/g, '\\mathbf{');

      return katex.renderToString(cleanedMath, {
        displayMode: block.display,
        throwOnError: false,
        trust: true,
        strict: false,
        macros: { ...AOPS_KATEX_MACROS },
      });
    } catch {
      return `<code>${block.math}</code>`;
    }
  });
}

interface ParsedSegment {
  type: 'prose' | 'enumerate' | 'itemize' | 'asy' | 'hide' | 'quote' | 'bb_list';
  content: string;
  title?: string;
  items?: { label?: string; body: string }[];
  enumStyle?: string;
}

/**
 * Finds the matching closing tag for a nested block (e.g. [hide]...[/hide] or \begin{itemize}...\end{itemize}).
 */
function findMatchingEnd(
  text: string,
  startAfterOpen: number,
  openRegex: RegExp,
  closeRegex: RegExp
): { endStart: number; endFinish: number } | null {
  let depth = 1;
  let pos = startAfterOpen;

  while (pos < text.length) {
    openRegex.lastIndex = pos;
    closeRegex.lastIndex = pos;

    const nextOpen = openRegex.exec(text);
    const nextClose = closeRegex.exec(text);

    if (!nextClose) return null;

    if (nextOpen && nextOpen.index < nextClose.index) {
      depth += 1;
      pos = nextOpen.index + nextOpen[0].length;
    } else {
      depth -= 1;
      if (depth === 0) {
        return {
          endStart: nextClose.index,
          endFinish: nextClose.index + nextClose[0].length,
        };
      }
      pos = nextClose.index + nextClose[0].length;
    }
  }

  return null;
}

/**
 * Splits a LaTeX / AoPS BBCode string into top-level structural segments
 * (prose, enumerate, itemize, asy, [hide], [quote], [list]).
 */
function parseSegments(statement: string): ParsedSegment[] {
  const segments: ParsedSegment[] = [];
  const openTokenRegex =
    /\\begin\{(asy|enumerate|itemize)\}(?:\[([^\]]*)\])?|\[(hide|quote|list)(?:=([^\]]*))?\]/gi;

  let cursor = 0;

  while (cursor < statement.length) {
    openTokenRegex.lastIndex = cursor;
    const match = openTokenRegex.exec(statement);

    if (!match) {
      const rem = statement.slice(cursor).trim();
      if (rem) segments.push({ type: 'prose', content: rem });
      break;
    }

    const openStart = match.index;
    const openEnd = match.index + match[0].length;

    const latexEnv = match[1]?.toLowerCase() as 'asy' | 'enumerate' | 'itemize' | undefined;
    const latexOpt = match[2] || '';
    const bbTag = match[3]?.toLowerCase() as 'hide' | 'quote' | 'list' | undefined;
    const bbArg = (match[4] || '').trim().replace(/^["']|["']$/g, '');

    let endBounds: { endStart: number; endFinish: number } | null = null;

    if (latexEnv) {
      endBounds = findMatchingEnd(
        statement,
        openEnd,
        new RegExp(`\\\\begin\\{${latexEnv}\\}`, 'g'),
        new RegExp(`\\\\end\\{${latexEnv}\\}`, 'g')
      );
    } else if (bbTag) {
      endBounds = findMatchingEnd(
        statement,
        openEnd,
        new RegExp(`\\[${bbTag}(?:=[^\\]]*)?\\]`, 'gi'),
        new RegExp(`\\[\\/${bbTag}\\]`, 'gi')
      );
    }

    // If unclosed tag, treat the opening token as literal prose and continue
    if (!endBounds) {
      const chunk = statement.slice(cursor, openEnd);
      if (segments.length > 0 && segments[segments.length - 1].type === 'prose') {
        segments[segments.length - 1].content += chunk;
      } else if (chunk.trim()) {
        segments.push({ type: 'prose', content: chunk });
      }
      cursor = openEnd;
      continue;
    }

    if (openStart > cursor) {
      const before = statement.slice(cursor, openStart).trim();
      if (before) {
        segments.push({ type: 'prose', content: before });
      }
    }

    const innerContent = statement.slice(openEnd, endBounds.endStart);

    if (latexEnv === 'asy') {
      segments.push({ type: 'asy', content: innerContent.trim() });
    } else if (latexEnv === 'enumerate' || latexEnv === 'itemize') {
      const itemParts = innerContent.split(/\\item(?=\s|\[)/);
      const parsedItems: { label?: string; body: string }[] = [];

      for (const part of itemParts) {
        const trimmed = part.trim();
        if (!trimmed) continue;
        const optMatch = trimmed.match(/^\[([^\]]*)\]\s*([\s\S]*)$/);
        if (optMatch) {
          let customLabel = optMatch[1].trim();
          if (customLabel === '$\\bullet$' || customLabel === '\\bullet') {
            customLabel = '';
          }
          parsedItems.push({
            label: customLabel,
            body: optMatch[2].trim(),
          });
        } else {
          parsedItems.push({ body: trimmed });
        }
      }

      segments.push({
        type: latexEnv,
        content: innerContent,
        items: parsedItems,
        enumStyle: latexOpt,
      });
    } else if (bbTag === 'hide') {
      segments.push({
        type: 'hide',
        title: bbArg,
        content: innerContent.trim(),
      });
    } else if (bbTag === 'quote') {
      segments.push({
        type: 'quote',
        title: bbArg,
        content: innerContent.trim(),
      });
    } else if (bbTag === 'list') {
      const itemParts = innerContent.split(/\[\*\]/);
      const parsedItems = itemParts
        .map((p) => p.trim())
        .filter(Boolean)
        .map((body) => ({ body }));
      segments.push({
        type: 'bb_list',
        content: innerContent,
        items: parsedItems,
        enumStyle: bbArg,
      });
    }

    cursor = endBounds.endFinish;
  }

  return segments;
}

export const LatexRenderer: React.FC<LatexRendererProps> = ({ content, className = '' }) => {
  const segments = useMemo(() => parseSegments(content), [content]);

  return (
    <div className={`latex-content leading-relaxed ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'asy') {
          return <AsyDiagram key={idx} code={seg.content} />;
        }

        if (seg.type === 'hide') {
          return <AopsHideBox key={idx} title={seg.title} body={seg.content} />;
        }

        if (seg.type === 'quote') {
          return (
            <blockquote
              key={idx}
              className="my-2.5 pl-3.5 pr-3 py-2 rounded-r-lg border-l-4 border-indigo-400/70 dark:border-indigo-500/70 bg-slate-100/70 dark:bg-slate-800/40"
            >
              {seg.title && (
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  {seg.title} wrote:
                </div>
              )}
              <LatexRenderer content={seg.content} />
            </blockquote>
          );
        }

        if (seg.type === 'bb_list' && seg.items) {
          const isOrdered = Boolean(seg.enumStyle);
          if (isOrdered) {
            return (
              <ol key={idx} className="my-2.5 ml-5 space-y-1.5 list-none">
                {seg.items.map((item, i) => {
                  const label =
                    seg.enumStyle === 'a'
                      ? `(${String.fromCharCode(97 + i)})`
                      : seg.enumStyle === 'A'
                      ? `(${String.fromCharCode(65 + i)})`
                      : `${i + 1}.`;
                  return (
                    <li key={i} className="flex items-baseline gap-2">
                      <span className="font-semibold text-slate-600 dark:text-slate-400 shrink-0 select-none text-xs">
                        {label}
                      </span>
                      <div className="flex-1 min-w-0">
                        <LatexRenderer content={item.body} />
                      </div>
                    </li>
                  );
                })}
              </ol>
            );
          }
          return (
            <ul key={idx} className="my-2.5 ml-5 space-y-1.5 list-disc marker:text-slate-400">
              {seg.items.map((item, i) => (
                <li key={i} className="pl-1">
                  <LatexRenderer content={item.body} />
                </li>
              ))}
            </ul>
          );
        }

        if (seg.type === 'enumerate' && seg.items) {
          return (
            <ol key={idx} className="my-3 ml-5 space-y-2 list-none">
              {seg.items.map((item, i) => {
                let defaultLabel = `(${String.fromCharCode(97 + i)})`;
                if (seg.enumStyle?.includes('i') || seg.enumStyle?.includes('roman')) {
                  const romans = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];
                  defaultLabel = `(${romans[i] || i + 1})`;
                } else if (seg.enumStyle?.includes('1')) {
                  defaultLabel = `${i + 1}.`;
                }
                const labelHtml = item.label
                  ? renderMathAndFormatting(item.label)
                  : defaultLabel;

                return (
                  <li key={i} className="flex items-baseline gap-2.5">
                    <span
                      className="font-semibold text-slate-600 dark:text-slate-400 shrink-0 select-none text-sm"
                      dangerouslySetInnerHTML={{ __html: labelHtml }}
                    />
                    <div
                      className="flex-1 min-w-0"
                      dangerouslySetInnerHTML={{ __html: renderMathAndFormatting(item.body) }}
                    />
                  </li>
                );
              })}
            </ol>
          );
        }

        if (seg.type === 'itemize' && seg.items) {
          return (
            <ul key={idx} className="my-3 ml-5 space-y-2 list-disc marker:text-slate-400">
              {seg.items.map((item, i) => (
                <li key={i} className="pl-1">
                  {item.label ? (
                    <span
                      className="font-semibold mr-2"
                      dangerouslySetInnerHTML={{ __html: renderMathAndFormatting(item.label) }}
                    />
                  ) : null}
                  <span
                    dangerouslySetInnerHTML={{ __html: renderMathAndFormatting(item.body) }}
                  />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <div
            key={idx}
            className="mb-3 last:mb-0"
            dangerouslySetInnerHTML={{ __html: renderMathAndFormatting(seg.content) }}
          />
        );
      })}
    </div>
  );
};
