import urllib.request
import json
import urllib.parse

def search_wikipedia_wikidata(query):
    # let's just search the Arabic wikipedia again, we can just use time.sleep(1) to avoid rate limits maybe?
    pass

url = "https://ar.wikipedia.org/w/api.php?action=query&titles=%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF&prop=pageimages&format=json&pithumbsize=500"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
response = urllib.request.urlopen(req)
print("Abdulbasset:", json.loads(response.read()))

import time
time.sleep(2)

url = "https://ar.wikipedia.org/w/api.php?action=query&titles=%D9%85%D8%B4%D8%A7%D8%B1%D9%8A_%D8%A7%D9%84%D8%B9%D9%81%D8%A7%D8%B3%D9%8A&prop=pageimages&format=json&pithumbsize=500"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
response = urllib.request.urlopen(req)
print("Afasy:", json.loads(response.read()))

time.sleep(2)
url = "https://ar.wikipedia.org/w/api.php?action=query&titles=%D9%85%D8%AD%D9%85%D8%AF_%D8%B5%D8%AF%D9%8a%D9%82_%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A7%D9%88%D9%8A&prop=pageimages&format=json&pithumbsize=500"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
response = urllib.request.urlopen(req)
print("Minshawi:", json.loads(response.read()))
