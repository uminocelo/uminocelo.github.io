// Splits a paragraph into text and link parts, for templates to render without v-html.
// Understands [text](https://…) and bare https:// URLs.
const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g

export function linkify(text) {
  const parts = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) })
    parts.push(m[1] ? { text: m[1], href: m[2] } : { text: m[3], href: m[3] })
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}
