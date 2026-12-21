// Últimos posts nas redes sociais (@uminocelo).
//
// Como adicionar um post:
// 1. Abra o TikTok ou o Instagram e copie a URL do post.
// 2. Cole a URL em `url` abaixo (o parser aceita a URL completa ou só o ID).
// 3. Opcional: `date` (AAAA-MM-DD) e `title`.
//
// Exemplos (comentados de propósito — NÃO são posts publicados.
// Troque pelos links reais quando for publicar):
//
// {
//   platform: 'tiktok',
//   url: 'https://www.tiktok.com/@uminocelo/video/VIDEO_ID',
//   date: '2026-12-20',
//   title: 'Título opcional'
// },
// {
//   platform: 'instagram',
//   url: 'https://www.instagram.com/p/SHORTCODE/',
//   // também aceita reel: 'https://www.instagram.com/reel/SHORTCODE/'
//   date: '2026-12-20'
// },
//
// Também funciona colar só o ID:
// { platform: 'tiktok', url: 'VIDEO_ID' }
// { platform: 'instagram', url: 'SHORTCODE' }  // post /p/
// { platform: 'instagram', url: 'SHORTCODE', kind: 'reel' }

export const socialProfiles = {
  tiktok: 'https://www.tiktok.com/@uminocelo',
  instagram: 'https://www.instagram.com/uminocelo/',
  youtube: 'https://www.youtube.com/@uminocelo',
  x: 'https://x.com/uminocelo'
}

// Deixe vazio até existirem URLs reais de posts. O site mostra um estado
// pronto, com links para os perfis, até o primeiro item entrar nesta lista.
export const socialPosts = []

const TIKTOK_ID = /^\d{8,}$/
const INSTAGRAM_CODE = /^[A-Za-z0-9_-]{5,}$/

function hostnameOf(value) {
  try {
    return new URL(value).hostname.replace(/^www\./, '').replace(/^m\./, '')
  } catch {
    return ''
  }
}

function pathOf(value) {
  try {
    return new URL(value).pathname
  } catch {
    return ''
  }
}

export function parseTikTokId(input) {
  const raw = String(input || '').trim()
  if (!raw) return ''
  if (TIKTOK_ID.test(raw)) return raw

  const host = hostnameOf(raw)
  if (host && host !== 'tiktok.com' && host !== 'vm.tiktok.com' && host !== 'vt.tiktok.com') {
    return ''
  }

  const path = pathOf(raw) || raw
  const fromPath =
    (path.match(/\/video\/(\d{8,})/) || [])[1] ||
    (path.match(/\/embed\/v2\/(\d{8,})/) || [])[1] ||
    (path.match(/\/embed\/(\d{8,})/) || [])[1] ||
    ''
  return TIKTOK_ID.test(fromPath) ? fromPath : ''
}

export function parseInstagramRef(input, kindHint) {
  const raw = String(input || '').trim()
  if (!raw) return null

  if (INSTAGRAM_CODE.test(raw) && !raw.includes('/')) {
    const kind = kindHint === 'reel' ? 'reel' : 'p'
    return { shortcode: raw, kind }
  }

  const host = hostnameOf(raw)
  if (host && host !== 'instagram.com' && host !== 'instagr.am') return null

  const path = pathOf(raw) || raw
  const match = path.match(/\/(p|reel|tv)\/([A-Za-z0-9_-]+)/)
  if (!match) return null

  const kind = match[1] === 'reel' ? 'reel' : 'p'
  const shortcode = match[2]
  return INSTAGRAM_CODE.test(shortcode) ? { shortcode, kind } : null
}

export function resolveSocialPost(entry, index = 0) {
  if (!entry || typeof entry !== 'object') return null

  const platform = String(entry.platform || '').toLowerCase()
  const source = entry.url || entry.id || ''
  const date = entry.date || ''
  const title = entry.title || ''

  if (platform === 'tiktok') {
    const id = parseTikTokId(source)
    if (!id) return null
    return {
      key: `tiktok-${id}-${index}`,
      platform: 'tiktok',
      id,
      date,
      title,
      href: /^https?:\/\//i.test(String(source))
        ? String(source).split('?')[0]
        : `https://www.tiktok.com/@uminocelo/video/${id}`,
      embedUrl: `https://www.tiktok.com/embed/v2/${id}`
    }
  }

  if (platform === 'instagram') {
    const parsed = parseInstagramRef(source, entry.kind)
    if (!parsed) return null
    const pathKind = parsed.kind === 'reel' ? 'reel' : 'p'
    return {
      key: `instagram-${parsed.shortcode}-${index}`,
      platform: 'instagram',
      id: parsed.shortcode,
      kind: pathKind,
      date,
      title,
      href: `https://www.instagram.com/${pathKind}/${parsed.shortcode}/`,
      embedUrl: `https://www.instagram.com/${pathKind}/${parsed.shortcode}/embed/`
    }
  }

  return null
}

export function listSocialPosts(entries = socialPosts) {
  return entries.map(resolveSocialPost).filter(Boolean)
}
