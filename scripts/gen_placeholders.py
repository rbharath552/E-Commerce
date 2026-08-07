"""
Generates simple placeholder product images (colored garment silhouette + label)
into public/products/. These stand in for real Figma-exported product photography.
Run: python3 scripts/gen_placeholders.py
"""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "products")
os.makedirs(OUT, exist_ok=True)

products = [
    ("gradient-graphic-tshirt", "#7c8ba1", "Gradient\nGraphic Tee"),
    ("polo-with-tipping-details", "#b5566a", "Polo w/\nTipping"),
    ("black-striped-tshirt", "#222222", "Black\nStriped Tee"),
    ("skinny-fit-jeans", "#33517a", "Skinny\nFit Jeans"),
    ("checkered-shirt", "#7a2f3d", "Checkered\nShirt"),
    ("sleeve-striped-tshirt", "#c1531f", "Sleeve\nStriped Tee"),
    ("vertical-striped-shirt", "#4c6b4d", "Vertical\nStriped Shirt"),
    ("courage-graphic-tshirt", "#d9622f", "Courage\nGraphic Tee"),
    ("loose-fit-bermuda-shorts", "#6f88a8", "Bermuda\nShorts"),
    ("faded-skinny-jeans", "#1c1c1c", "Faded\nSkinny Jeans"),
    ("one-life-graphic-tshirt", "#5a5537", "One Life\nGraphic Tee"),
    ("polo-with-contrast-trims", "#1a7d8c", "Polo w/\nContrast Trims"),
]

W, H = 800, 800

def draw_tshirt(draw, cx, cy, scale, color):
    # very simplified t-shirt silhouette
    body_w, body_h = 260*scale, 300*scale
    sleeve_w, sleeve_h = 90*scale, 140*scale
    left = cx - body_w/2
    top = cy - body_h/2
    draw.rounded_rectangle([left, top, left+body_w, top+body_h], radius=20*scale, fill=color)
    draw.polygon([
        (left, top+10*scale), (left-sleeve_w, top+30*scale),
        (left-sleeve_w+20*scale, top+sleeve_h), (left+10*scale, top+70*scale)
    ], fill=color)
    right = left + body_w
    draw.polygon([
        (right, top+10*scale), (right+sleeve_w, top+30*scale),
        (right+sleeve_w-20*scale, top+sleeve_h), (right-10*scale, top+70*scale)
    ], fill=color)
    draw.ellipse([cx-45*scale, top-10*scale, cx+45*scale, top+40*scale], fill=(240,240,240))

for slug, color, label in products:
    img = Image.new("RGB", (W, H), "#F0F0F0")
    d = ImageDraw.Draw(img)
    draw_tshirt(d, W/2, H/2 - 30, 1.3, color)

    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 28)
    except Exception:
        font = ImageFont.load_default()

    lines = label.split("\n")
    y = H - 110
    for line in lines:
        bbox = d.textbbox((0,0), line, font=font)
        w = bbox[2]-bbox[0]
        d.text(((W-w)/2, y), line, fill="#666666", font=font)
        y += 36

    img.save(os.path.join(OUT, f"{slug}.jpg"), quality=87)

print(f"Generated {len(products)} placeholder images in {OUT}")
