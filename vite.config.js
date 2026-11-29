import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { parsePost } from './src/posts/parse.js'

const SITE = 'https://uminocelo.github.io'

const escape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Social networks don't run JavaScript, so each published post gets its own
// dist/blog/<slug>/index.html with the title, description and Open Graph tags.
// The page still loads the app, which then renders the post as usual.
function postPages() {
  return {
    name: 'post-pages',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url))
      const dir = fileURLToPath(new URL('./src/posts/published', import.meta.url))
      if (!existsSync(dir)) return
      const shell = readFileSync(join(dist, 'index.html'), 'utf8')

      for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
        const post = parsePost(file, readFileSync(join(dir, file), 'utf8'), false)
        const url = `${SITE}/blog/${post.slug}`
        const description = post.excerpt || post.content[0] || ''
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
    }
  }
}

export default defineConfig({
  plugins: [vue(), postPages()],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
