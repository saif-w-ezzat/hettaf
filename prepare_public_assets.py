import os
import shutil
from PIL import Image

public_dir = r"e:\hettaf\public"
brand_dir = r"e:\hettaf\assets\brand"
os.makedirs(os.path.join(public_dir, "brand"), exist_ok=True)
os.makedirs(os.path.join(public_dir, "projects"), exist_ok=True)

# Copy logos
shutil.copy(os.path.join(brand_dir, "hettaf_logo_dark.png"), os.path.join(public_dir, "brand", "hettaf_logo_dark.png"))
shutil.copy(os.path.join(brand_dir, "hettaf_logo_light.png"), os.path.join(public_dir, "brand", "hettaf_logo_light.png"))

# Create emblem icon (the square architectural mark)
dark_logo = Image.open(os.path.join(public_dir, "brand", "hettaf_logo_dark.png"))
w, h = dark_logo.size
# The emblem is on the right side in the Arabic logo: from ~65% to 100% width
emblem_box = (int(w * 0.65), 0, w, h)
emblem = dark_logo.crop(emblem_box)
bbox = emblem.getbbox()
if bbox:
    emblem = emblem.crop(bbox)
    emblem.save(os.path.join(public_dir, "brand", "hettaf_emblem_dark.png"))
    # Also save as favicon.ico / png
    emblem.resize((64, 64), Image.Resampling.LANCZOS).save(os.path.join(public_dir, "favicon.png"))
    print("Emblem and favicon created successfully!")

# Also create light emblem
light_logo = Image.open(os.path.join(public_dir, "brand", "hettaf_logo_light.png"))
w_l, h_l = light_logo.size
emblem_box_l = (int(w_l * 0.65), 0, w_l, h_l)
emblem_l = light_logo.crop(emblem_box_l)
bbox_l = emblem_l.getbbox()
if bbox_l:
    emblem_l = emblem_l.crop(bbox_l)
    emblem_l.save(os.path.join(public_dir, "brand", "hettaf_emblem_light.png"))
    print("Light emblem created successfully!")

print("All brand assets positioned in public/brand!")
