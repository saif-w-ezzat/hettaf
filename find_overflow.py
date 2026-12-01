
import urllib.request
import re

# Let's inspect CSS for any fixed widths like w-[...] or min-w-[...] or 100vw
with open('e:/hettaf/src/index.css', 'r', encoding='utf-8') as f:
    css = f.read()

import os
for root, dirs, files in os.walk('e:/hettaf/src'):
    for file in files:
        if file.endswith('.jsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
                # find min-w, w-screen, fixed widths
                overflow_suspects = re.findall(r'(w-\[[^\]]+\]|min-w-\[[^\]]+\]|w-screen|-mx-[0-9]+)', content)
                if overflow_suspects:
                    print(f'{file}: {set(overflow_suspects)}')
