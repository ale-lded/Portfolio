import { work } from '../content'

const kadolu = work.kadolu

/**
 * The code the title crumbles into: Kadolu's card in the projects tab, as HTML, written from
 * the card's own copy, so every line says exactly what the card will show. Line i lands on
 * the element marked data-line="i" in components/stage/Work.tsx. The first line, all tag, is
 * the preview of the app: its outline draws itself, and the editor docks into it.
 */
export const CODE_LINES: readonly string[] = [
  `<iframe src="${kadolu.href}">`,
  `<h3>${kadolu.tab}</h3>`,
  `<p>${kadolu.lines[0]}`,
  `   ${kadolu.lines[1]}</p>`,
  `<a>${kadolu.cta}</a>`,
]

/** The colour family of each character (ParticleScene maps them onto the palette) */
export type TokenKind = 'punct' | 'tag' | 'attr' | 'str' | 'text' | 'type' | 'fn' | 'lit'

/**
 * Minimal HTML highlighter, one token kind per character: tag names (tag), attribute
 * names (attr), quoted values (str), the brackets and = dim (punct), the words in between (text).
 * Every line starts outside a tag, as the lines above do.
 */
export function tokenizeLine(line: string): TokenKind[] {
  const chars = [...line]
  const out: TokenKind[] = []
  let inTag = false
  let afterName = false
  let i = 0
  while (i < chars.length) {
    const c = chars[i]
    if (!inTag) {
      if (c === '<') {
        inTag = true
        afterName = false
        const close = chars[i + 1] === '/'
        out.push('punct')
        if (close) out.push('punct')
        i += close ? 2 : 1
      } else {
        out.push('text')
        i++
      }
      continue
    }
    if (c === '>' || (c === '/' && chars[i + 1] === '>')) {
      inTag = false
      out.push('punct')
      i++
    } else if (c === '"' || c === "'") {
      const end = chars.indexOf(c, i + 1)
      const n = (end === -1 ? chars.length : end + 1) - i
      for (let k = 0; k < n; k++) out.push('str')
      i += n
    } else if (/[\w-]/.test(c)) {
      const word = chars.slice(i).join('').match(/^[\w-]+/)![0]
      for (let k = 0; k < word.length; k++) out.push(afterName ? 'attr' : 'tag')
      afterName = true
      i += word.length
    } else {
      out.push(c === ' ' ? 'text' : 'punct')
      i++
    }
  }
  return out
}

/**
 * The words of a line, outside its tags: [first column, end column) of that run, trimmed.
 * Empty (start === end) for a line that is all tag, like <img>.
 */
export function contentSpan(line: string): [start: number, end: number] {
  const chars = [...line]
  let inTag = false
  let start = -1
  let end = -1
  chars.forEach((c, i) => {
    if (c === '<') inTag = true
    if (!inTag && c !== ' ') {
      if (start < 0) start = i
      end = i + 1
    }
    if (c === '>') inTag = false
  })
  return start < 0 ? [0, 0] : [start, end]
}
