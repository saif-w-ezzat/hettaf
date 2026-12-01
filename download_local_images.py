import urllib.request
import os

img_dir = r"e:\hettaf\public\images"
os.makedirs(img_dir, exist_ok=True)

images = [
    {
        "name": "hero_architectural.jpg",
        "url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
    },
    {
        "name": "residence_malqa.jpg",
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
    },
    {
        "name": "villas_hittin.jpg",
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85"
    },
    {
        "name": "tower_business.jpg",
        "url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85"
    },
    {
        "name": "oasis_narjis.jpg",
        "url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85"
    },
    {
        "name": "lifestyle_community.jpg",
        "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"
    }
]

headers = {'User-Agent': 'Mozilla/5.0'}

for img in images:
    dest = os.path.join(img_dir, img["name"])
    if not os.path.exists(dest) or os.path.getsize(dest) < 1000:
        print(f"Downloading {img['name']}...")
        try:
            req = urllib.request.Request(img["url"], headers=headers)
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = resp.read()
                with open(dest, "wb") as f:
                    f.write(data)
            print(f"✓ Saved {img['name']} ({len(data)} bytes)")
        except Exception as e:
            print(f"Error downloading {img['name']}: {e}")
    else:
        print(f"Already exists: {img['name']}")

print("Image bundling complete!")
