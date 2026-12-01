import os, re

src_dir = r'e:\hettaf\src'
print('=== IMAGES IN CODE ===')
for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.jsx', '.js')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8') as file:
                lines = file.readlines()
                for idx, line in enumerate(lines, 1):
                    if any(term in line for term in ['/images/', 'unsplash', '.jpg', '.png', '.webp', '<img', 'backgroundImage']):
                        print(f"{f}:{idx} -> {line.strip()[:100]}")

print('\n=== PHONE NUMBERS / DUMMY NUMBERS ===')
for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.jsx', '.js')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8') as file:
                lines = file.readlines()
                for idx, line in enumerate(lines, 1):
                    if any(term in line for term in ['966', '05', 'tel:', 'phone', 'whatsapp']):
                        print(f"{f}:{idx} -> {line.strip()[:100]}")
