// Parses a post file (frontmatter + Markdown body). Plain JS, so vite.config.js can use it too.
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import elixir from 'highlight.js/lib/languages/elixir'
import go from 'highlight.js/lib/languages/go'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import kotlin from 'highlight.js/lib/languages/kotlin'
import markdown from 'highlight.js/lib/languages/markdown'
import python from 'highlight.js/lib/languages/python'
import ruby from 'highlight.js/lib/languages/ruby'
import rust from 'highlight.js/lib/languages/rust'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('elixir', elixir)
hljs.registerLanguage('go', go)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('kotlin', kotlin)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('python', python)
hljs.registerLanguage('ruby', ruby)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('yaml', yaml)

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false,
  breaks: false,
  highlight(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
      } catch {
        // fall through to escaped plain text
      }
    }
    return md.utils.escapeHtml(code)
  }
})

const defaultLinkOpen =
  md.renderer.rules.link_open ||
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet('href') || ''
  if (isExternalUrl(href)) {
    tokens[idx].attrSet('target', '_blank')
    tokens[idx].attrSet('rel', 'noopener noreferrer')
  }
  return defaultLinkOpen(tokens, idx, options, env, self)
}

function isExternalUrl(href) {
  if (!/^https?:\/\//i.test(href)) return false
  try {
    const { hostname } = new URL(href)
    return hostname !== 'uminocelo.github.io' && hostname !== 'www.uminocelo.github.io'
  } catch {
    return true
  }
}

// A paragraph holding nothing but a YouTube link becomes an embedded player.
// Links inside a sentence stay plain links.
const YOUTUBE_ONLY_PARAGRAPH = /<p><a href="([^"]+)"[^>]*>[^<]*<\/a><\/p>/g

function youtubeId(href) {
  try {
    const url = new URL(href.replace(/&amp;/g, '&'))
    const host = url.hostname.replace(/^(www\.|m\.)/, '')
    let id = ''
    if (host === 'youtu.be') id = url.pathname.slice(1)
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = url.searchParams.get('v') || (url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/) || [])[1] || ''
    }
    return /^[\w-]{11}$/.test(id) ? id : ''
  } catch {
    return ''
  }
}

function embedYoutube(html) {
  return html.replace(YOUTUBE_ONLY_PARAGRAPH, (whole, href) => {
    const id = youtubeId(href)
    if (!id) return whole
    return (
      `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}" ` +
      `title="YouTube video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" ` +
      `allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
      `allowfullscreen></iframe></div>`
    )
  })
}

const WORDS_PER_MINUTE = 200

function plainText(html) {
  return decodeEntities(html.replace(/<pre[\s\S]*?<\/pre>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
}

function firstParagraphPlain(html) {
  const match = html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)
  const source = match ? match[1] : html
  return decodeEntities(source.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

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

  const html = embedYoutube(md.render(body).trim())
  const text = plainText(html)
  const words = text ? text.split(' ').length : 0

  return {
    slug,
    title: meta.title || slug,
    date: meta.date || '',
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    excerpt: meta.excerpt || '',
    image: meta.image || '',
    draft,
    html,
    firstParagraph: firstParagraphPlain(html),
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    searchText: [meta.title, ...(Array.isArray(meta.tags) ? meta.tags : []), meta.excerpt, text]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
  }
}
