import urllib.request
import re

req = urllib.request.Request('https://alramzre.com/', headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

# Find CSS styles, fonts, main structure
print("--- STYLESHEETS ---")
for s in re.findall(r'<link[^>]*href=["\']([^"\']+\.css[^"\']*)["\']', html)[:10]:
    print(s)

print("\n--- IMAGES ---")
for img in re.findall(r'<img[^>]*src=["\']([^"\']+)["\']', html)[:15]:
    print(img)

print("\n--- HERO SECTION RAW ---")
hero_match = re.search(r'<section[^>]*hero[^>]*>.*?</section>', html, re.S | re.I)
if not hero_match:
    hero_match = re.search(r'<header[^>]*>.*?</header>', html, re.S | re.I)
if hero_match:
    print(hero_match.group(0)[:1000])

print("\n--- FONTS USED ---")
fonts = re.findall(r'font-family:[^;]+', html)
print(set(fonts[:20]))
