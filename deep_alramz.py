import urllib.request, re

req = urllib.request.Request('https://alramzre.com/', headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

# What is the hero? Is it video?
videos = re.findall(r'<video[^>]*>.*?</video>', html, re.S)
print("Videos found:", len(videos))
for v in videos:
    print(v[:200])

# What are the sections on alramzre?
sections = re.findall(r'<section[^>]*>(.*?)</section>', html, re.S)
print(f"Total sections: {len(sections)}")

# Let's see containers and text
texts = re.findall(r'<div class="elementor-widget-container">(.*?)</div>', html, re.S)
print(f"Widget containers: {len(texts)}")
for t in texts[:20]:
    clean = re.sub(r'<[^>]+>', '', t).strip()
    if clean and len(clean) > 5 and len(clean) < 150:
        print(" ->", clean)
