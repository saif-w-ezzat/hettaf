import fitz # PyMuPDF
import os
from PIL import Image

pdf_path = r"c:\Users\AL - ELMIA\Downloads\Hettaf Real Estate Company 4 (1).pdf"
out_dir = r"e:\hettaf\assets\brand"
os.makedirs(out_dir, exist_ok=True)

doc = fitz.open(pdf_path)
print(f"Total pages: {len(doc)}")

# Render each page in high resolution (300 DPI -> zoom 300/72 = 4.16)
zoom = 4.166
mat = fitz.Matrix(zoom, zoom)

for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=mat, alpha=True)
    img_path = os.path.join(out_dir, f"page_{i+1}_hires.png")
    pix.save(img_path)
    print(f"Saved: {img_path} ({pix.width}x{pix.height})")

# Let's inspect colors from page 1
page1_img = Image.open(os.path.join(out_dir, "page_1_hires.png"))
# The palette is on the left side of page 1
# Let's sample colors down the left vertical bar (say at x = 50, y = 200, 600, 1000, 1400, 1800)
width, height = page1_img.size
print(f"Page 1 dimensions: {width} x {height}")

samples_y = [int(height * frac) for frac in [0.1, 0.3, 0.5, 0.7, 0.9]]
sampled_colors = []
for y in samples_y:
    rgb = page1_img.getpixel((int(width * 0.05), y))[:3]
    hex_col = '#{:02x}{:02x}{:02x}'.format(*rgb)
    sampled_colors.append((y, hex_col, rgb))
    print(f"Sample at y={y}: {hex_col}")

# Crop clean logo from page 2 (white background) and page 3 (dark background)
# Find bounding box of non-background content
def crop_logo(page_num, bg_color_test, out_name):
    img = Image.open(os.path.join(out_dir, f"page_{page_num}_hires.png")).convert("RGBA")
    # crop central region where logo is
    w, h = img.size
    # logo is roughly centered or slightly right
    crop_box = (int(w * 0.15), int(h * 0.3), int(w * 0.98), int(h * 0.7))
    cropped = img.crop(crop_box)
    
    # get bbox of content
    # For transparent background on page 2:
    cropped.save(os.path.join(out_dir, out_name))
    print(f"Saved logo: {out_name}")

crop_logo(2, lambda c: c[0]>240 and c[1]>240 and c[2]>240, "hettaf_logo_dark_text.png")
crop_logo(3, lambda c: c[0]<80 and c[1]<80 and c[2]<80, "hettaf_logo_light_text.png")
crop_logo(4, None, "hettaf_logo_taupe_bg.png")

print("Brand extraction complete!")
