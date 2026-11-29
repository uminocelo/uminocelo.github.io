// Blog posts live as Markdown files:
//   src/posts/published/<slug>.md  -> always on the site
//   src/posts/drafts/<slug>.md     -> only in `npm run dev`; the build leaves them out
//
// Each file starts with a small frontmatter between `---`
// lines (title, date, tags, excerpt, image). The body is plain paragraphs separated by
// blank lines. Published posts also get their own HTML page with Open Graph tags at build
// time (see vite.config.js), so link previews work.

import { parsePost } from './parse.js'

const published = import.meta.glob('./published/*.md', { query: '?raw', import: 'default', eager: true })
const drafts = import.meta.env.DEV
  ? import.meta.glob('./drafts/*.md', { query: '?raw', import: 'default', eager: true })
  : {}

export const posts = [
  ...Object.entries(drafts).map(([p, raw]) => parsePost(p, raw, true)),
  ...Object.entries(published).map(([p, raw]) => parsePost(p, raw, false))
].sort((a, b) => b.date.localeCompare(a.date))
