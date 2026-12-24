/**
 * Minimal HTML tokenizer shared by the link checkers.
 *
 * It yields real start tags with parsed attributes and the raw text of
 * `<style>` elements. Comments, doctypes, closing tags, and raw-text element
 * bodies (`<script>`, `<textarea>`, `<title>`, `<xmp>`) are skipped so
 * attribute-looking text inside them is not checked as a link.
 */

const TAG_NAME_RE = /[a-zA-Z][^\s/>]*/y;

function isWhitespace(ch) {
  return ch === ' ' || ch === '\t' || ch === '\n' || ch === '\f' || ch === '\r';
}

function findTagEnd(html, from) {
  let quote = null;
  for (let i = from; i < html.length; i += 1) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '>') {
      return i + 1;
    }
  }
  return html.length;
}

function parseAttributes(html, from) {
  const attrs = [];
  let i = from;
  const length = html.length;

  while (i < length) {
    while (i < length && isWhitespace(html[i])) i += 1;
    if (i >= length) break;

    const ch = html[i];
    if (ch === '>') return { attrs, end: i + 1 };
    if (ch === '/') {
      i += 1;
      continue;
    }

    const nameStart = i;
    while (
      i < length &&
      !isWhitespace(html[i]) &&
      html[i] !== '>' &&
      html[i] !== '/' &&
      html[i] !== '='
    ) {
      i += 1;
    }
    const name = html.slice(nameStart, i).toLowerCase();
    if (name === '') {
      i += 1;
      continue;
    }

    while (i < length && isWhitespace(html[i])) i += 1;
    let value = '';
    if (html[i] === '=') {
      i += 1;
      while (i < length && isWhitespace(html[i])) i += 1;
      if (html[i] === '"' || html[i] === "'") {
        const quote = html[i];
        i += 1;
        const valueStart = i;
        while (i < length && html[i] !== quote) i += 1;
        value = html.slice(valueStart, i);
        if (html[i] === quote) i += 1;
      } else {
        const valueStart = i;
        while (i < length && !isWhitespace(html[i]) && html[i] !== '>') i += 1;
        value = html.slice(valueStart, i);
      }
    }
    attrs.push({ name, value });
  }

  return { attrs, end: length };
}

function findRawTextEnd(lowerHtml, html, from, tagName) {
  const needle = `</${tagName}`;
  let searchFrom = from;

  while (searchFrom < lowerHtml.length) {
    const found = lowerHtml.indexOf(needle, searchFrom);
    if (found === -1) return { contentEnd: html.length, afterEnd: html.length };

    const nextChar = html[found + needle.length];
    if (
      nextChar === undefined ||
      isWhitespace(nextChar) ||
      nextChar === '>' ||
      nextChar === '/'
    ) {
      return {
        contentEnd: found,
        afterEnd: findTagEnd(html, found + needle.length),
      };
    }
    searchFrom = found + needle.length;
  }

  return { contentEnd: html.length, afterEnd: html.length };
}

export function* scanHtml(html) {
  const lowerHtml = html.toLowerCase();
  let i = 0;

  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) return;

    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      i = end === -1 ? html.length : end + 3;
      continue;
    }
    if (html.startsWith('<![CDATA[', lt)) {
      const end = html.indexOf(']]>', lt + 9);
      i = end === -1 ? html.length : end + 3;
      continue;
    }

    const next = html[lt + 1];
    if (next === '!' || next === '?' || next === '/') {
      i = findTagEnd(html, lt + 2);
      continue;
    }

    TAG_NAME_RE.lastIndex = lt + 1;
    const nameMatch = TAG_NAME_RE.exec(html);
    if (!nameMatch) {
      i = lt + 1;
      continue;
    }

    const tagName = nameMatch[0].toLowerCase();
    const { attrs, end } = parseAttributes(
      html,
      nameMatch.index + nameMatch[0].length,
    );
    yield { type: 'startTag', tagName, attrs };

    if (tagName === 'style') {
      const { contentEnd, afterEnd } = findRawTextEnd(lowerHtml, html, end, tagName);
      yield { type: 'styleText', text: html.slice(end, contentEnd) };
      i = afterEnd;
    } else if (
      tagName === 'script' ||
      tagName === 'textarea' ||
      tagName === 'title' ||
      tagName === 'xmp'
    ) {
      const { afterEnd } = findRawTextEnd(lowerHtml, html, end, tagName);
      i = afterEnd;
    } else {
      i = end;
    }
  }
}

export function decodeHtmlEntities(value) {
  return value.replace(
    /&(?:#(?:[xX]([0-9a-fA-F]+)|([0-9]+))|([a-zA-Z][a-zA-Z0-9]+));/g,
    (match, hex, decimal, name) => {
      if (hex !== undefined || decimal !== undefined) {
        const codePoint = hex !== undefined ? Number.parseInt(hex, 16) : Number.parseInt(decimal, 10);
        if (
          !Number.isFinite(codePoint) ||
          codePoint === 0 ||
          codePoint > 0x10ffff ||
          (codePoint >= 0xd800 && codePoint <= 0xdfff)
        ) {
          return match;
        }
        try {
          return String.fromCodePoint(codePoint);
        } catch {
          return match;
        }
      }
      if (name !== undefined && Object.hasOwn(NAMED_ENTITIES, name)) {
        return NAMED_ENTITIES[name];
      }
      return match;
    },
  );
}

// Named character references that can legitimately appear inside URL
// attributes or srcset values. Numeric references are handled above.
const NAMED_ENTITIES = {
  Tab: '\t',
  NewLine: '\n',
  nbsp: '\u00a0',
  NonBreakingSpace: '\u00a0',
  excl: '!',
  quot: '"',
  QUOT: '"',
  apos: "'",
  num: '#',
  dollar: '$',
  percnt: '%',
  amp: '&',
  AMP: '&',
  lpar: '(',
  rpar: ')',
  ast: '*',
  midast: '*',
  plus: '+',
  comma: ',',
  period: '.',
  sol: '/',
  colon: ':',
  semi: ';',
  lt: '<',
  LT: '<',
  equals: '=',
  gt: '>',
  GT: '>',
  quest: '?',
  commat: '@',
  lsqb: '[',
  lbrack: '[',
  bsol: '\\',
  rsqb: ']',
  rbrack: ']',
  Hat: '^',
  lowbar: '_',
  UnderBar: '_',
  grave: '`',
  DiacriticalGrave: '`',
  lcub: '{',
  lbrace: '{',
  verbar: '|',
  vert: '|',
  VerticalLine: '|',
  rcub: '}',
  rbrace: '}',
  tilde: '~',
  hyphen: '\u2010',
  dash: '\u2010',
};

/**
 * Parse an HTML srcset attribute into candidate URLs without splitting commas
 * that belong to a data URL. Returns the URL part of each candidate.
 */
export function parseSrcset(rawValue) {
  const value = decodeHtmlEntities(rawValue);
  const urls = [];
  let i = 0;
  const length = value.length;

  while (i < length) {
    while (i < length && (isWhitespace(value[i]) || value[i] === ',')) i += 1;
    if (i >= length) break;

    const start = i;
    while (i < length && !isWhitespace(value[i])) i += 1;
    let url = value.slice(start, i);

    if (url.endsWith(',')) {
      url = url.replace(/,+$/, '');
      if (url !== '') urls.push(url);
      continue;
    }

    if (url !== '') urls.push(url);

    // Skip descriptors (for example `2x` or `(max-width: 600px) 2x`) up to
    // the comma that starts the next candidate, respecting parentheses.
    let depth = 0;
    while (i < length) {
      const ch = value[i];
      if (ch === '(') {
        depth += 1;
      } else if (ch === ')' && depth > 0) {
        depth -= 1;
      } else if (ch === ',' && depth === 0) {
        i += 1;
        break;
      }
      i += 1;
    }
  }

  return urls;
}
