import { personal } from './content'
import activity from './activity.json'

function withFallback(list, group, recent) {
  const filled = list.filter(item => item.title)
  return recent && !filled.some(item => item.group === group)
    ? [{ ...recent, group }, ...filled] : filled
}

export const games = withFallback(personal.games, 'jogando', activity.game)
export const books = withFallback(personal.books, 'lendo', activity.book)
export const watchlist = personal.screen.filter(item => item.title).map(item => ({
  ...item,
  note: [item.season && `temporada ${item.season}`, item.episode && `episódio ${item.episode}`]
    .filter(Boolean).join(' · ')
}))
export const song = personal.music || activity.song
export const playlists = personal.playlists.map(({ title, spotify }) => ({
  title,
  id: spotify.trim().match(/^(?:https:\/\/open\.spotify\.com\/(?:intl-[\w-]+\/)?playlist\/)?([a-zA-Z0-9]{22})(?:[?#].*)?$/)?.[1]
})).filter(item => item.id)

const current = (list, group, key) => list.filter(item => item.group === group)
  .map(item => [item.title, item[key]].filter(Boolean).join(' · ')).join(', ')

export const now = {
  construindo: personal.now.construindo,
  [activity.game && !personal.games.some(g => g.title && g.group === 'jogando') ? 'recente na Steam' : 'jogando']: current(games, 'jogando', 'platform'),
  lendo: current(books, 'lendo', 'author'),
  [personal.music ? 'ouvindo' : 'última faixa']: song,
  assistindo: current(watchlist, 'assistindo', 'note'),
  estudando: personal.now.estudando
}
export const updated = [__PROFILE_DATE__, activity.updated].filter(Boolean).sort().at(-1)
