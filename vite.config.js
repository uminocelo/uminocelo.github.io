import { spawnSync } from "node:child_process"
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, renameSync } from 'node:fs'
import { join } from 'node:path'
import { parsePost } from './src/posts/parse.js'

const SITE = 'https://uminocelo.github.io'

const escape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function rss() {
  const dir = fileURLToPath(new URL('./src/posts', import.meta.url))
  const entries = readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => parsePost(file, readFileSync(join(dir, file), 'utf8'), false))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(post => {
      const url = escape(`${SITE}/blog/${post.slug}`)
      const date = new Date(post.date)
      return `<item><title>${escape(post.title)}</title><link>${url}</link>
        <guid>${url}</guid><description>${escape(post.excerpt || post.firstParagraph || '')}</description>
        ${Number.isNaN(date.getTime()) ? '' : `<pubDate>${date.toUTCString()}</pubDate>`}</item>`
    })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Blog do Celo</title><link>${SITE}/blog</link>
<description>Textos e notas do Celo</description><language>pt-BR</language>
${entries.join('\n')}
</channel></rss>`
}

// Social networks don't run JavaScript, so each published post gets its own
// dist/blog/<slug>/index.html with the title, description and Open Graph tags.
// The page still loads the app, which then renders the post as usual.
function postPages() {
  return {
    name: 'post-pages',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url))
      const dir = fileURLToPath(new URL('./src/posts', import.meta.url))
      const shell = readFileSync(join(dist, 'index.html'), 'utf8')

      for (const page of ['sobre', 'projetos', 'blog']) {
        mkdirSync(join(dist, page), { recursive: true })
        writeFileSync(join(dist, page, 'index.html'), shell.replace(
          'content="https://uminocelo.github.io/"', `content="${SITE}/${page}"`
        ))
      }
      for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
        const post = parsePost(file, readFileSync(join(dir, file), 'utf8'), false)
        const url = `${SITE}/blog/${post.slug}`
        const description = post.excerpt || post.firstParagraph || ''
        const image = post.image && `${SITE}${post.image}`
        const tags = [
          `<title>${escape(post.title)} — Celo</title>`,
          `<meta name="description" content="${escape(description)}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="article" />`,
          `<meta property="og:site_name" content="Celo" />`,
          `<meta property="og:title" content="${escape(post.title)}" />`,
          `<meta property="og:description" content="${escape(description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          post.date && `<meta property="article:published_time" content="${escape(post.date)}" />`,
          ...post.tags.map((t) => `<meta property="article:tag" content="${escape(t)}" />`),
          image && `<meta property="og:image" content="${escape(image)}" />`,
          `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
          `<meta name="twitter:title" content="${escape(post.title)}" />`,
          `<meta name="twitter:description" content="${escape(description)}" />`,
          image && `<meta name="twitter:image" content="${escape(image)}" />`
        ].filter(Boolean)

        // Replace the site-wide block between the markers in index.html with the post's tags.
        const html = shell.replace(
          /<!-- meta:start -->[\s\S]*?<!-- meta:end -->/,
          `<!-- meta:start -->\n    ${tags.join('\n    ')}\n    <!-- meta:end -->`
        )
        mkdirSync(join(dist, 'blog', post.slug), { recursive: true })
        writeFileSync(join(dist, 'blog', post.slug, 'index.html'), html)
      }
      writeFileSync(join(dist, 'feed.xml'), rss())
    }
  }
}

// Turn Markdown posts into JS modules at build/dev time so markdown-it and
// highlight.js stay out of the client bundle.
function markdownPosts() {
  const pattern = /[\\/]src[\\/]posts[\\/](drafts[\\/])?[^/\\]+\.md$/
  return {
    name: 'markdown-posts',
    configureServer(server) {
      server.middlewares.use('/feed.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
        res.end(rss())
      })
    },
    transform(code, id) {
      const file = id.split('?')[0]
      const match = file.match(pattern)
      if (!match) return null
      const post = parsePost(file, code, Boolean(match[1]))
      return {
        code: `export default ${JSON.stringify(post)}`,
        map: null
      }
    }
  }
}

// Dev-only API behind the /blog/editor page: list, read, save, preview and
// publish/unpublish posts. `apply: 'serve'` keeps it out of the build.
function postEditor() {
  const root = fileURLToPath(new URL('./src/posts', import.meta.url))
  const FOLDERS = ['drafts', 'published']
  const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

  // Published posts sit directly in src/posts; drafts in src/posts/drafts.
  const dirOf = (folder) => (folder === 'drafts' ? join(root, 'drafts') : root)
  const fileOf = (folder, slug) => {
    if (!FOLDERS.includes(folder) || !SLUG.test(slug || '')) throw new Error('invalid folder or slug')
    return join(dirOf(folder), `${slug}.md`)
  }

  const readBody = (req) =>
    new Promise((resolve, reject) => {
      let data = ''
      req.on('data', (chunk) => (data += chunk))
      req.on('end', () => {
        try {
          resolve(data ? JSON.parse(data) : {})
        } catch (err) {
          reject(err)
        }
      })
      req.on('error', reject)
    })

  return {
    name: 'post-editor',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__editor', async (req, res) => {
        const send = (status, body) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        }
        try {
          const url = new URL(req.url, 'http://localhost')
          const route = `${req.method} ${url.pathname}`

          if (route === 'GET /posts') {
            const list = FOLDERS.filter((folder) => existsSync(dirOf(folder))).flatMap((folder) =>
              readdirSync(dirOf(folder))
                .filter((f) => f.endsWith('.md'))
                .map((f) => ({ folder, slug: f.replace(/\.md$/, '') }))
            )
            return send(200, list)
          }
          if (route === 'GET /post') {
            const file = fileOf(url.searchParams.get('folder'), url.searchParams.get('slug'))
            return send(200, { content: readFileSync(file, 'utf8') })
          }
          if (route === 'PUT /post') {
            const { folder, slug, content, create } = await readBody(req)
            const file = fileOf(folder, slug)
            const other = fileOf(folder === 'drafts' ? 'published' : 'drafts', slug)
            if (create && (existsSync(file) || existsSync(other))) return send(409, { error: 'a post with this slug already exists' })
            mkdirSync(dirOf(folder), { recursive: true })
            writeFileSync(file, content)
            return send(200, { ok: true })
          }
          if (route === 'POST /move') {
            const { slug, from, to } = await readBody(req)
            const target = fileOf(to, slug)
            if (existsSync(target)) return send(409, { error: `${to}/${slug}.md already exists` })
            mkdirSync(dirOf(to), { recursive: true })
            renameSync(fileOf(from, slug), target)
            return send(200, { ok: true })
          }
          if (route === 'POST /preview') {
            const { content } = await readBody(req)
            return send(200, parsePost('preview.md', content || '', true))
          }
          send(404, { error: 'not found' })
        } catch (err) {
          send(400, { error: err.message })
        }
      })
    }
  }
}

export default defineConfig({
  define: { __PROFILE_DATE__: JSON.stringify(spawnSync("git", ["log", "-1", "--format=%cs", "--", "src/data/content.js"], { encoding: "utf8" }).stdout?.trim() || "") },
  plugins: [markdownPosts(), vue(), postPages(), postEditor()],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
