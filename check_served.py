import urllib.request
import re

with urllib.request.urlopen('http://localhost:3000/') as resp:
    html = resp.read().decode('utf-8')
    print('HTML length:', len(html))
    css_files = re.findall(r'href="(/assets/[^"]+\.css)"', html)
    js_files = re.findall(r'src="(/assets/[^"]+\.js)"', html)
    print('Referenced CSS in served HTML:', css_files)
    print('Referenced JS in served HTML:', js_files)
