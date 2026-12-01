import urllib.request
import re
from PIL import Image
import os

print("--- ANALYZING ALRAMZRE.COM ---")
try:
    req = urllib.request.Request('https://alramzre.com/', headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        
    print("Page title:", re.findall(r'<title>(.*?)</title>', html))
    
    # Extract nav items
    nav_links = re.findall(r'<a[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', html, re.S)
    print("\n--- NAV ITEMS ---")
    seen = set()
    for h, t in nav_links:
        clean = re.sub(r'<[^>]+>', '', t).strip()
        if clean and len(clean) < 30 and (clean, h) not in seen and not h.startswith('#'):
            seen.add((clean, h))
            print(f"  {clean}: {h}")

    # Extract sections / headings
    print("\n--- KEY HEADINGS ---")
    for tag in ['h1', 'h2', 'h3']:
        for item in re.findall(rf'<{tag}[^>]*>(.*?)</{tag}>', html, re.S)[:8]:
            c = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', item)).strip()
            if c:
                print(f"[{tag}] {c}")

except Exception as e:
    print("Error fetching alramzre:", e)
