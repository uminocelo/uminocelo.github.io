export const profile = {
  name: 'Celo',
  handle: 'uminocelo',
  description: 'Curto inteligência artificial e uso agentes de IA pra criar projetos e ferramentas de código aberto. Também adoro jogos, animes e mangás.',
  links: {
    github: 'https://github.com/uminocelo',
    x: 'https://x.com/uminocelo',
    instagram: 'https://www.instagram.com/uminocelo/',
    tiktok: 'https://www.tiktok.com/@uminocelo',
    youtube: 'https://youtube.com/@uminocelo'
  }
}

// Blog posts are Markdown files in src/posts (see src/posts/index.js).
export { posts } from '@/posts'

// Edite aqui. Entradas vazias ficam ocultas. Uma capa pode ser uma URL ou /capas/arquivo.jpg.
export const personal = {
  routine: 'Hoje eu trabalho e estudo. No tempo livre, vivo pensando em ferramentas que quero criar e planejando novas funcionalidades pros meus projetos. Também tô sempre de olho no X (Twitter) e no YouTube.',
  avatar: 'https://github.com/uminocelo.png?size=240',
  now: { construindo: 'Meu cantinho na internet', estudando: '' },
  consoles: ['PS5'],
  profiles: { Steam: '', PSN: '', Xbox: '' },
  games: [
    { title: 'Overwatch 2', platform: 'PC', group: 'jogando', note: 'Quase todos os dias' },
    { title: "Marvel's Spider-Man: Miles Morales", platform: 'PS5', group: 'jogando', note: 'Mais nos fins de semana' },
    // { title: '', platform: '', cover: '', progress: 45, group: 'jogando', favorite: true },
    // { title: '', platform: '', group: 'zerados', year: 2026 },
    // { title: '', group: 'backlog' },
  ],
  books: [
    { title: 'Duna', author: 'Frank Herbert', group: 'lendo', note: 'Começando' },
    { title: 'Aprenda Programação Funcional', publisher: "O’Reilly", group: 'lendo' },
    // { title: '', author: '', cover: '', page: 20, pages: 300, group: 'lendo', favorite: true },
    // Outros grupos: 'concluídos', 'quero ler'. Para favoritos avulsos use só favorite: true.
  ],
  screen: [
    { title: 'One Piece', type: 'Anime', episode: 855, group: 'assistindo' },
    { title: 'Tokyo Ghoul', type: 'Anime e mangá', favorite: true },
    { title: 'Sword Art Online', type: 'Anime e mangá', favorite: true },
    { title: 'Bleach', type: 'Anime e mangá', favorite: true },
    { title: 'Ao no Exorcist', type: 'Anime e mangá', favorite: true },
    { title: 'Como Treinar o Seu Dragão', type: 'Minha animação favorita', favorite: true },
    // { title: '', type: 'Série', season: 1, episode: 1, group: 'assistindo' },
    // { title: '', type: 'Filme', group: 'quero assistir' },
    // Use group: 'assistidos' para títulos concluídos e favorite: true para favoritos.
  ],
  music: '',
  playlists: [
    // Cole a URL pública ou o ID do Spotify em spotify.
    { title: 'Para programar', spotify: '' },
    { title: 'Trilhas de jogos', spotify: '' },
    { title: 'Madrugada', spotify: '' },
    { title: 'Minha playlist', spotify: '6sk0q6cqTh8FQJkylZon7d' }
  ],
  universes: [
    { name: 'Digimon', details: { parceiro: '', temporada: '', evolução: '' }, secret: 'Um sinal digital chegou. Pingo aprendeu a trocar de cor!', power: 'digital' },
    { name: 'Sword Art Online', details: { personagem: '', arco: '', mundo: '' }, secret: 'Menu de sistema aberto. Pingo equipou duas lâminas!', power: 'dual' },
    { name: 'Kingdom Hearts', details: { jogo: '', Keyblade: '', mundo: '' }, secret: 'Você encontrou a fechadura. Pingo ganhou uma coroa!', power: 'crown' }
  ],
  setup: {
    sistemas: ['macOS', 'Windows'], computadores: [], periféricos: [], editor: [],
    terminal: [], tema: [], linguagens: [], ferramentas: []
  },
  facts: {
    'rede social favorita': 'Pinterest',
    'gênero de filme favorito': 'Animação',
    'comida favorita': '', bebida: '', 'primeiro videogame': '', 'primeiro computador': '',
    'primeiro jogo zerado': '', 'primeira linguagem': '', 'Pokémon favorito': '',
    'origem do Atlana': 'Minhas ferramentas de IA nunca ficavam iguais nos dois computadores.'
  },
  bookmarks: [] // { title: '', url: '' }
}
