// Turns a LinkedIn draft (as the drafting agent writes it) into the text that gets posted.
//
// Draft rules (see the project instructions):
// - A line with only `&nbsp;` separates paragraphs  -> one empty line on LinkedIn.
// - Paragraphs separated by a normal blank line belong together -> consecutive lines.
// - **bold** phrases                                -> Unicode bold letters and digits.
// - Everything after a line with only `---` is feedback, not part of the post.

const BOLD_UPPER = 0x1d5d4; // MATHEMATICAL SANS-SERIF BOLD CAPITAL A
const BOLD_LOWER = 0x1d5ee; // MATHEMATICAL SANS-SERIF BOLD SMALL A
const BOLD_DIGIT = 0x1d7ec; // MATHEMATICAL SANS-SERIF BOLD DIGIT ZERO

export function toUnicodeBold(text) {
  let out = '';
  for (const ch of text) {
    const c = ch.codePointAt(0);
    if (c >= 65 && c <= 90) out += String.fromCodePoint(BOLD_UPPER + c - 65);
    else if (c >= 97 && c <= 122) out += String.fromCodePoint(BOLD_LOWER + c - 97);
    else if (c >= 48 && c <= 57) out += String.fromCodePoint(BOLD_DIGIT + c - 48);
    else out += ch;
  }
  return out;
}

function inline(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, (_, inner) => toUnicodeBold(inner))
    .replace(/\\([\\`*_{}\[\]()#+\-.!>|~])/g, '$1') // markdown escapes like \# or \*
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+$/gm, '');
}

export function draftToPost(draft) {
  const lines = String(draft).replace(/\r\n?/g, '\n').split('\n');

  // Drop everything from the first `---` line on (feedback after the post).
  const end = lines.findIndex((l) => /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l));
  const body = (end === -1 ? lines : lines.slice(0, end)).join('\n');

  // Split into markdown paragraphs, then group them on `&nbsp;` separators.
  const paragraphs = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const groups = [];
  let current = [];
  for (const p of paragraphs) {
    if (/^(&nbsp;| )$/.test(p)) {
      if (current.length) groups.push(current);
      current = [];
    } else {
      current.push(inline(p).trim());
    }
  }
  if (current.length) groups.push(current);

  return groups.map((g) => g.join('\n')).join('\n\n');
}

// LinkedIn's "little text" format: these characters must be escaped with a backslash,
// except `#` when it starts a hashtag (#word, starting with a letter), which LinkedIn turns into a
// real hashtag. "Tip #8" stays plain text.
export function escapeLittleText(text) {
  return text.replace(/[\\|{}@\[\]()<>*_~#]/g, (ch, i, s) => {
    if (ch === '#' && /\p{L}/u.test(s[i + 1] || '') && !/[\p{L}\p{N}]/u.test(s[i - 1] || '')) {
      return ch;
    }
    return '\\' + ch;
  });
}

// LinkedIn counts characters roughly like this; the confirm page shows it as a guide.
export function charCount(text) {
  return [...text].length;
}
