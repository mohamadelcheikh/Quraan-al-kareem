import urllib.request
import json
import urllib.parse

def get_wiki_image(title):
    url = f"https://ar.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=pageimages&format=json&pithumbsize=500"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        response = urllib.request.urlopen(req)
        data = json.loads(response.read())
        pages = data['query']['pages']
        for page_id in pages:
            if 'thumbnail' in pages[page_id]:
                print(f"{title}:", pages[page_id]['thumbnail']['source'])
            else:
                print(f"{title}: No thumbnail")
    except Exception as e:
        print(f"Error for {title}: {e}")

get_wiki_image("سعد الغامدي")
get_wiki_image("خالد الغامدي")
get_wiki_image("خالد بن علي الغامدي")
