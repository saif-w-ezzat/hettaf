import subprocess
import os
import time

browser_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if not os.path.exists(browser_path):
    browser_path = r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"

out_dir = r"e:\hettaf\test-results"
artifact_dir = r"C:\Users\AL - ELMIA\.gemini\antigravity\brain\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea"
os.makedirs(out_dir, exist_ok=True)
os.makedirs(artifact_dir, exist_ok=True)

tests = [
    {"name": "desktop_hero", "width": 1440, "height": 900, "url": "http://localhost:3000/"},
    {"name": "tablet_view", "width": 768, "height": 1024, "url": "http://localhost:3000/#projects"},
    {"name": "mobile_view", "width": 390, "height": 844, "url": "http://localhost:3000/"},
]

print(f"Using browser: {browser_path}")

for t in tests:
    out_file = os.path.join(out_dir, f"{t['name']}.png")
    cmd = [
        browser_path,
        "--headless=new",
        "--disable-gpu",
        f"--window-size={t['width']},{t['height']}",
        f"--screenshot={out_file}",
        "--hide-scrollbars",
        t["url"]
    ]
    print(f"Capturing {t['name']} ({t['width']}x{t['height']})...")
    res = subprocess.run(cmd, capture_output=True, timeout=20)
    if os.path.exists(out_file) and os.path.getsize(out_file) > 1000:
        print(f"✓ Saved {t['name']}: {os.path.getsize(out_file)} bytes")
        # Also copy to artifact dir
        dest = os.path.join(artifact_dir, f"{t['name']}.png")
        with open(out_file, 'rb') as f_src, open(dest, 'wb') as f_dst:
            f_dst.write(f_src.read())
    else:
        print(f"✗ Failed {t['name']}: {res.stderr.decode('utf-8', errors='ignore')}")

print("\nScreenshot testing completed!")
