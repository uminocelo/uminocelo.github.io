# Como atualizar o perfil

Edite o objeto `personal` em [src/data/content.js](src/data/content.js). Os exemplos comentados mostram os campos aceitos. Use imagens em `public/capas` com caminhos como `/capas/livro.jpg`. Deixe listas vazias para ocultar seções.

- Em `games`, informe `platform` por jogo e `progress` de 0 a 100. Em `consoles`, liste os aparelhos que possui. Use `year` para o ano em que terminou um jogo.
- Em `books`, informe `page` e `pages` para calcular o progresso. Use `favorite: true` em qualquer livro ou jogo para destacá-lo também nos favoritos.
- Em `playlists`, cole o link público de uma playlist do Spotify em `spotify`. Apenas a seleção atual carrega o player. Em `music`, informe a faixa que está ouvindo.
- A seção Agora usa as mesmas informações na página inicial e no perfil. A data vem do último commit de content.js ou de uma sincronização bem-sucedida no build.
- Os três mundos alteram o visual do Pingo. O nível fica salvo no navegador. Entre meia-noite e 6h no horário do visitante, ele dorme. Três carinhos revelam o jogo.
- O jogo em `public/pingo` é uma cópia da versão dae0834. Para atualizar, copie index.html, game.js, physics.js e style.css do projeto do Skyrunner.

## Integrações opcionais

Em Settings → Secrets and variables → Actions, configure apenas as contas cuja atividade deseja tornar pública.

| Serviço | Variables | Secrets |
| --- | --- | --- |
| Steam | STEAM_ID (SteamID64) | STEAM_API_KEY |
| Last.fm | LASTFM_USER | LASTFM_API_KEY |
| Goodreads | GOODREADS_ID (número do perfil com RSS acessível) | — |

A cada deploy, o script consulta o primeiro jogo recente, a última faixa e o primeiro livro da lista currently-reading. Os dados manuais têm prioridade na tela. O arquivo gerado no build contém dados públicos, inclusive quando há uma entrada manual. Não coloque chaves em content.js. Para atualizar entre commits, execute o workflow de deploy na main. Não há consultas contínuas no navegador.
