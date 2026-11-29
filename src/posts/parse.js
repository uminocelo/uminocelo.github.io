// Parses a post file (frontmatter + paragraphs). Plain JS, so vite.config.js can use it too.
export function parsePost(path, raw, draft) {
  const slug = path.split('/').pop().replace(/\.md$/, '')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const meta = {}
  const body = match ? match[2] : raw

  for (const line of (match ? match[1] : '').split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i < 0) continue
    const key = line.slice(0, i).trim()
    let value = line.slice(i + 1).trim()
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((v) => v.trim()).filter(Boolean)
    }
    meta[key] = value
  }

  return {
    slug,
    title: meta.title || slug,
    date: meta.date || '',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    excerpt: meta.excerpt || '',
    image: meta.image || '',
    draft,
    content: body.split(/\r?\n\s*\r?\n/).map((p) => p.replace(/\s*\r?\n\s*/g, ' ').trim()).filter(Boolean)
  }
}
