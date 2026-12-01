import os

# Check available python libraries
libs = ['pypdf', 'fitz', 'pdfplumber', 'pypdf2', 'PIL', 'cairosvg', 'svglib']
for l in libs:
    try:
        __import__(l)
        print(f"Module {l}: Available")
    except ImportError:
        print(f"Module {l}: Not available")
