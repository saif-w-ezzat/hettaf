from PIL import Image
import numpy as np
import os

out_dir = r"e:\hettaf\assets\brand"

# Load page 2 (white background with dark logo)
img = Image.open(os.path.join(out_dir, "page_2_hires.png")).convert("RGBA")
arr = np.array(img)

# Find bounding box of dark pixels (pixels with R, G, B < 200)
mask = (arr[:, :, 0] < 200) | (arr[:, :, 1] < 200) | (arr[:, :, 2] < 200)
y_indices, x_indices = np.where(mask)
if len(y_indices) > 0:
    min_y, max_y = y_indices.min(), y_indices.max()
    min_x, max_x = x_indices.min(), x_indices.max()
    pad = 50
    min_y = max(0, min_y - pad)
    max_y = min(arr.shape[0], max_y + pad)
    min_x = max(0, min_x - pad)
    max_x = min(arr.shape[1], max_x + pad)

    cropped = img.crop((min_x, min_y, max_x, max_y))
    
    # Make background transparent: if pixel is close to white (>245 in RGB), make alpha 0
    crop_arr = np.array(cropped)
    is_white = (crop_arr[:, :, 0] > 245) & (crop_arr[:, :, 1] > 245) & (crop_arr[:, :, 2] > 245)
    crop_arr[is_white, 3] = 0
    
    clean_logo_dark = Image.fromarray(crop_arr)
    clean_logo_dark.save(os.path.join(out_dir, "hettaf_logo_dark.png"))
    print(f"Created transparent dark logo: {clean_logo_dark.size}")

# Load page 3 (dark background with white logo)
img3 = Image.open(os.path.join(out_dir, "page_3_hires.png")).convert("RGBA")
arr3 = np.array(img3)
# Find bounding box of white/light pixels
mask3 = (arr3[:, :, 0] > 150) | (arr3[:, :, 1] > 150) | (arr3[:, :, 2] > 150)
y_idx, x_idx = np.where(mask3)
if len(y_idx) > 0:
    min_y, max_y = y_idx.min(), y_idx.max()
    min_x, max_x = x_idx.min(), x_idx.max()
    pad = 50
    min_y = max(0, min_y - pad)
    max_y = min(arr3.shape[0], max_y + pad)
    min_x = max(0, min_x - pad)
    max_x = min(arr3.shape[1], max_x + pad)

    cropped3 = img3.crop((min_x, min_y, max_x, max_y))
    crop_arr3 = np.array(cropped3)
    # Background color is around #443f35 (68, 63, 53)
    # If pixel is dark (r < 100, g < 100, b < 100), set alpha 0
    is_dark_bg = (crop_arr3[:, :, 0] < 120) & (crop_arr3[:, :, 1] < 120) & (crop_arr3[:, :, 2] < 120)
    crop_arr3[is_dark_bg, 3] = 0
    
    clean_logo_light = Image.fromarray(crop_arr3)
    clean_logo_light.save(os.path.join(out_dir, "hettaf_logo_light.png"))
    print(f"Created transparent light logo: {clean_logo_light.size}")

# Also extract symbol only (the square emblem)
# In page 2 crop, the symbol is on the right side (Arabic layout)
w, h = clean_logo_dark.size
# Let's crop just the emblem icon
emblem_dark = clean_logo_dark.crop((int(w * 0.68), 0, w, h))
# trim empty space
emb_arr = np.array(emblem_dark)
alpha = emb_arr[:, :, 3]
y_nz, x_nz = np.where(alpha > 0)
if len(y_nz) > 0:
    emblem_dark = emblem_dark.crop((x_nz.min(), y_nz.min(), x_nz.max(), y_nz.max()))
    emblem_dark.save(os.path.join(out_dir, "hettaf_emblem_dark.png"))
    print("Emblem saved!")

print("All logo variations generated cleanly.")
