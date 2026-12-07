// Blog posts live as Markdown files:
//   src/posts/<slug>.md         -> published, always on the site
//   src/posts/drafts/<slug>.md  -> only in `npm run dev`; the build leaves them out
//
// Drafts only exist on the `dev` branch: `npm run release` copies dev to
// `main` (the deployed branch) without src/posts/drafts.
//
// Each file starts with a small frontmatter between `---`
// lines (title, date, tags, excerpt, image). The body is Markdown (headings,
// lists, emphasis, links, images, blockquotes, fenced code blocks). Raw HTML
// is disabled. Vite turns each file into a parsed module at build/dev time
// (see vite.config.js). Published posts also get their own HTML page with
// Open Graph tags at build time, so link previews work.

const published = import.meta.glob('./*.md', { eager: true, import: 'default' })
const drafts = import.meta.env.DEV
  ? import.meta.glob('./drafts/*.md', { eager: true, import: 'default' })
  : {}

export const posts = [
  ...Object.values(drafts),
  ...Object.values(published)
].sort((a, b) => b.date.localeCompare(a.date))
