from PIL import Image
import os

out_dir = r"e:\hettaf\assets\brand"

# Open page 2
img2 = Image.open(os.path.join(out_dir, "page_2_hires.png")).convert("RGBA")
datas = img2.getdata()
newData = []
for item in datas:
    # item is (R, G, B, A)
    # If it's near white, make it transparent
    if item[0] > 240 and item[1] > 240 and item[2] > 240:
        newData.append((255, 255, 255, 0))
    else:
        newData.append(item)

img2.putdata(newData)
bbox = img2.getbbox()
if bbox:
    # pad slightly
    pad = 20
    w, h = img2.size
    crop_box = (max(0, bbox[0]-pad), max(0, bbox[1]-pad), min(w, bbox[2]+pad), min(h, bbox[3]+pad))
    logo_dark = img2.crop(crop_box)
    logo_dark.save(os.path.join(out_dir, "hettaf_logo_dark.png"), "PNG")
    print(f"Saved hettaf_logo_dark.png: {logo_dark.size}")

# Open page 3 (dark background)
img3 = Image.open(os.path.join(out_dir, "page_3_hires.png")).convert("RGBA")
datas3 = img3.getdata()
newData3 = []
for item in datas3:
    # Background color is dark (#443f35 / ~68, 63, 53)
    # If it's close to background color, make transparent
    if item[0] < 120 and item[1] < 120 and item[2] < 120:
        newData3.append((0, 0, 0, 0))
    else:
        newData3.append(item)

img3.putdata(newData3)
bbox3 = img3.getbbox()
if bbox3:
    pad = 20
    w, h = img3.size
    crop_box = (max(0, bbox3[0]-pad), max(0, bbox3[1]-pad), min(w, bbox3[2]+pad), min(h, bbox3[3]+pad))
    logo_light = img3.crop(crop_box)
    logo_light.save(os.path.join(out_dir, "hettaf_logo_light.png"), "PNG")
    print(f"Saved hettaf_logo_light.png: {logo_light.size}")

print("Pure PIL extraction succeeded!")
