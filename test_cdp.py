import urllib.request
import json
import subprocess
import time

# Launch Edge with remote debugging
edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
proc = subprocess.Popen([
    edge_path,
    "--headless=new",
    "--remote-debugging-port=9222",
    "--window-size=390,844",
    "http://localhost:3000/"
])

time.sleep(2)

try:
    # Get tabs from CDP
    req = urllib.request.urlopen("http://localhost:9222/json")
    tabs = json.loads(req.read().decode('utf-8'))
    print("Found tabs:", len(tabs))
    ws_url = tabs[0].get('webSocketDebuggerUrl')
    print("WebSocket URL:", ws_url)
finally:
    proc.terminate()
