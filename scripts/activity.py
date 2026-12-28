"""Refresh optional public profile data before the Pages build."""
import json
import os
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen


def fetch(url, **params):
    with urlopen(url + '?' + urlencode(params), timeout=10) as response:
        return response.read(2_000_000)


def steam():
    data = json.loads(fetch('https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/',
                            key=os.environ['STEAM_API_KEY'], steamid=os.environ['STEAM_ID'], count=1))
    game = data['response']['games'][0]
    return dict(title=game['name'], platform='Steam',
                cover=f"https://cdn.cloudflare.steamstatic.com/steam/apps/{int(game['appid'])}/header.jpg")


def lastfm():
    data = json.loads(fetch('https://ws.audioscrobbler.com/2.0/',
                            method='user.getrecenttracks', api_key=os.environ['LASTFM_API_KEY'],
                            user=os.environ['LASTFM_USER'], limit=1, format='json'))
    track = data['recenttracks']['track'][0]
    return f"{track['name']} · {track['artist']['#text']}"


def goodreads():
    user = int(os.environ['GOODREADS_ID'])
    feed = fetch(f'https://www.goodreads.com/review/list_rss/{user}', shelf='currently-reading')
    item = ET.fromstring(feed).find('./channel/item')
    return dict(title=item.findtext('title'), author=item.findtext('author_name'),
                cover=item.findtext('book_large_image_url'))


if __name__ == '__main__':
    result = {}
    for field, source, required in [
        ('game', steam, ['STEAM_API_KEY', 'STEAM_ID']),
        ('song', lastfm, ['LASTFM_API_KEY', 'LASTFM_USER']),
        ('book', goodreads, ['GOODREADS_ID'])
    ]:
        if all(os.getenv(name) for name in required):
            try:
                result[field] = source()
            except Exception:
                # Exception messages can include the URL with an API key.
                print(f'::warning::Sem dados de {source.__name__}. Usando perfil manual.')
    if result:
        result['updated'] = date.today().isoformat()
    Path('src/data/activity.json').write_text(json.dumps(result) + '\n')
