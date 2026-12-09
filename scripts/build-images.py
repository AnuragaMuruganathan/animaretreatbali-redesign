"""Resize the original Anima assets into compact WebP variants for /public/img.
Usage: python -P scripts/build-images.py <raw-asset-dir>
Writes public/img/<key>-<w>.webp and lib/img-manifest.json.
"""
import sys, os, json
from PIL import Image, ImageOps

RAW = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "img")
os.makedirs(OUT, exist_ok=True)

# key: (source file, max width, alt text)
A = {
  # hero
  "hero-pool": ("2025_02_Untitled-1.webp", 1600, "Main swimming pool and open lobby at Anima Retreat"),
  "hero-palms": ("2025_01_slider3.webp", 1600, "Infinity pool lined with coconut palms"),
  "hero-garden": ("2025_02_garden-and-living-room-scaled.webp", 1920, "Tropical garden in front of the living pavilion"),
  "hero-room": ("2025_02_slider2.webp", 1600, "Suite with canopy bed and wooden floors"),
  # welcome
  "guests-hug": ("2025_02_happiness-at-anima-scaled.webp", 960, "Guests sharing a warm moment at Anima"),
  "garden-lawn": ("2025_02_garden1-scaled.webp", 960, "Traveller palms around the garden lawn"),
  # philosophy
  "soul-tree": ("2025_02_yoga-11-scaled.webp", 1400, "Morning practice beside the carved tree trunk"),
  "soul-buddha": ("2025_02_garden-scaled.webp", 900, "Stone statue seen through banana leaves"),
  # rooms
  "room-ganesha": ("2025_02_ganesha-scaled.webp", 1400, "Ganesha house bedroom with canopy bed"),
  "room-gladak": ("2025_02_gladak-house-scaled.webp", 1400, "Gladak teak-wood house framed by garden plants"),
  "room-mandala": ("2025_02_IMGL0360-scaled.webp", 1400, "Mandala two-floor house with staircase"),
  "room-wayang": ("2025_02_IMGL0277-scaled.webp", 1400, "Wayang room with wooden floors and garden windows"),
  "room-kecil": ("2025_01_2dc46c_96a9d841101b423fb80f77868ee1fba4mv2.jpg", 1143, "Kecil double room with canopy bed"),
  "room-sungai": ("2025_02_garden2-scaled.webp", 1400, "Garden path beside Sungai House"),
  # villa the edge
  "edge-house": ("2025_02_thehouse.avif", 600, "Villa The Edge loft-style living space"),
  "edge-night": ("2025_02_living-romo-buy-night.webp", 984, "Villa The Edge living room at night"),
  "edge-pool": ("2025_02_pool-by-night.webp", 984, "Villa The Edge pool lit at night"),
  "edge-aerial": ("2025_02_bird-eye-veiw.webp", 1419, "Aerial view of Villa The Edge and its garden"),
  # experiences
  "exp-spa": ("2025_01_AE2A5623.jpg", 1400, "Hot stone massage in the garden spa"),
  "exp-yoga": ("2025_02_AE2A5588.webp", 1400, "Yoga class in the open-air shala"),
  "exp-rituals": ("2025_02_rituals-scaled.webp", 1400, "Guests gathered around the sacred fire circle"),
  "exp-healing": ("2025_02_yoga-practice-mountains-scaled.webp", 1400, "Meditation silhouette at sunset"),
  "exp-dance": ("2025_02_balinese-dancer-4.jpg", 1400, "Balinese dancer in traditional costume"),
  "exp-excursions": ("2025_02_pura-taman-ayun-profile1645742550.jpeg", 1000, "Pura Taman Ayun temple towers"),
  # rituals
  "rit-water": ("2025_02_IMG_1291_JPG.avif", 600, "Priest blessing a guest during Melukat"),
  "rit-fire": ("2025_02_sweat-lodge-ceremony--scaled.webp", 1000, "Fire ceremony circle in the jungle"),
  "rit-wind": ("2025_02_sweat-loday-cermony--scaled.webp", 1000, "Wind purification led by the priest"),
  "rit-sound": ("2025_02_a39b2181-e17d-4431-b297-28393cf840b9_JPG.avif", 498, "Sound healing with Tibetan singing bowls"),
  # excursions
  "ex-kelecung": ("2025_02_Klecung-_BPN.avif", 446, "Pantai Kelecung rock formations"),
  "ex-pasut": ("2025_02_8afc0f30f00e-1.avif", 446, "Long black-sand shore of Pantai Pasut"),
  "ex-waterfall": ("2025_02_IMG_8558_HEIC.avif", 446, "Waterfall hidden in the Tabanan jungle"),
  "ex-jatiluwih": ("2025_02_eb.avif", 446, "Jatiluwih rice terraces"),
  "ex-tanahlot": ("2025_02_e3.avif", 446, "Tanah Lot temple on its rock"),
  "ex-beratan": ("2025_02_Berwisata-Ke-Danau-Beratan-Bedugul-Yang-Eksotis-Abiss.avif", 446, "Ulun Danu Beratan temple on the lake"),
  "ex-beji": ("2025_02_kolam-dengan-patung-dewata-nawa-sanga-di-pura-beji-tirta-amerta-gangga-desa-tegalmengkeb-k.avif", 446, "Statues at Pura Beji Amerta Gangga"),
  "ex-tamanayun": ("2025_02_pura-taman-ayun-profile1645742550.jpeg", 900, "Pura Taman Ayun"),
  "ex-butterfly": ("2025_02_DSCF0164_1200.avif", 446, "Atlas moth at Bali Butterfly Park"),
  "ex-rambut": ("2025_02_1-an___jpg.avif", 446, "Carved temple gate"),
  # cuisine
  "food-table": ("2025_02_lunch-and-diner-6-scaled.webp", 1200, "Guests sharing dinner by the pool"),
  "food-plate": ("2025_02_PHOTO-2023-12-12-10-21-16-1.jpg", 900, "Nasi campur on a banana leaf"),
  "food-mie": ("2025_02_IMG_4799-scaled.jpg", 900, "Local dishes served at lunch"),
  "food-bowl": ("2025_02_IMG_9412-scaled.jpg", 900, "Dragon fruit smoothie bowl"),
  "food-drink": ("2025_02_75.jpg", 700, "Fresh orange cocktail"),
  "chef-luhgede": ("2025_02_Chef-LuhGede.avif", 363, "Chef LuhGede"),
  "chef-dewa": ("2025_02_Chef-Dewa.avif", 363, "Chef Dewa"),
  # team
  "team-dewa": ("2025_01_2dc46c_2af730580d3a4519bb67477c277f5cb5mv2.avif", 440, "Pak Dewa, resort manager"),
  "team-ibu": ("2025_01_2dc46c_87dd2e2b00244b4f88d89389d8b33399mv2.avif", 440, "Ibu Mita and Ibu Risal, housekeeping"),
  "dog-thor": ("2025_02_thor-1.webp", 640, "Thor, the golden founder of Anima"),
  "furry-family": ("2025_02_our-furry-faimly.webp", 1024, "Two of the resort dogs waiting for a cuddle"),
  "dog-django": ("2025_02_django.webp", 640, "Django, the white dog"),
  "dog-ginger": ("2025_02_IMG_9731_heic.avif", 257, "Ginger, the black princess"),
  "dog-baloo": ("2025_02_balo.webp", 800, "Baloo, the brown guardian"),
  # gallery
  "g-pool": ("2025_02_main-swimimg-pool-scaled.webp", 900, "Main pool"),
  "g-second-pool": ("2025_02_second-swiming-pool-scaled.webp", 900, "Second swimming pool"),
  "g-living": ("2025_02_living-room-4-scaled.webp", 900, "Living pavilion with red cushions"),
  "g-yoga": ("2025_02_yoga6-scaled.webp", 900, "Group yoga practice"),
  "g-garden": ("2025_02_garden3-scaled.webp", 900, "Palm garden"),
  "g-lunch": ("2025_02_lunch-and-diner-scaled.webp", 900, "Lunch with guests"),
  "exc-beach": ("2025_02_beach-nearby.webp", 1182, "One of the resort dogs on the black-sand beach nearby"),
  "g-thor-pool": ("2025_02_thor.webp", 900, "Thor greeting a guest in the pool"),
  "g-yoga-shala": ("2025_02_yoga2-scaled.webp", 900, "Partner yoga in the shala"),
  "g-sweat": ("2025_02_sweat-lodge-cermony--scaled.webp", 900, "Ceremony gathering"),
  "g-gladak": ("2025_02_living-room2-scaled.webp", 900, "Lounge chairs facing the garden"),
  "g-guests": ("2025_02_happy-guests-scaled.webp", 900, "Happy guests"),
  # contact
  "lobby": ("2025_01_lobby.webp", 1600, "Open lobby and pool at Anima Retreat"),
}

def save(im, path, q):
    im.save(path, "WEBP", quality=q, method=6)

manifest = {}
total = 0
for key, (src, maxw, alt) in A.items():
    p = os.path.join(RAW, src)
    im = Image.open(p); im = ImageOps.exif_transpose(im).convert("RGB")
    W, H = im.size
    top = min(maxw, W)
    widths = sorted({w for w in (480, 960, 1600) if w < top} | {top})
    if top > 1600: widths = sorted({480, 960, 1600, top})
    outs = []
    for w in widths:
        h = round(H * w / W)
        r = im.resize((w, h), Image.LANCZOS) if w != W else im
        fp = os.path.join(OUT, f"{key}-{w}.webp")
        save(r, fp, 74 if w > 900 else 78)
        total += os.path.getsize(fp); outs.append(w)
    manifest[key] = {"w": top, "h": round(H * top / W), "widths": outs, "alt": alt}

# logo (keep original pixels, lossless) and favicon emblem
logo = Image.open(os.path.join(RAW, "2025_01_Anima-Logo-06.avif")).convert("RGBA")
logo.save(os.path.join(ROOT, "public", "anima-logo.png"), optimize=True)
bbox = logo.getbbox(); em = logo.crop((0, 0, 92, logo.size[1])).crop(logo.crop((0,0,92,logo.size[1])).getbbox())
s = max(em.size); sq = Image.new("RGBA", (s + 8, s + 8), (1, 0, 39, 255)); sq.alpha_composite(em, ((s + 8 - em.size[0]) // 2, (s + 8 - em.size[1]) // 2))
sq.resize((64, 64), Image.LANCZOS).save(os.path.join(ROOT, "app", "icon.png"))


json.dump(manifest, open(os.path.join(ROOT, "lib", "img-manifest.json"), "w"), indent=1)
print(f"{len(manifest)} images, {total/1024/1024:.2f} MB written")
