# Generuje grafiki sprzedażowe z prawdziwego zdjęcia produktu.
# Uruchom: python _szablony/grafiki.py
import pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

R = pathlib.Path(__file__).resolve().parent.parent
F = "C:/Windows/Fonts/"
BLACK = F + "seguibl.ttf"; BOLD = F + "segoeuib.ttf"; REG = F + "segoeui.ttf"
BLUE = (44, 116, 214); SKY = (234, 245, 252); ORANGE = (243, 122, 31); INK = (22, 36, 58); CREAM = (251, 240, 223); WHITE = (255, 255, 255)
W, H = 1080, 1350  # 4:5

src = Image.open(R / "materialy/dziewczynka_z_pingo.webp").convert("RGB")  # 572x1024
mascot = Image.open(R / "img/ikona.png").convert("RGBA")


def font(path, size): return ImageFont.truetype(path, size)


def cover(img, w, h, fy=0.4):
    s = max(w / img.width, h / img.height)
    im = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x = (im.width - w) // 2; y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))


def text_c(d, y, txt, f, fill, w=W):
    tw = d.textlength(txt, font=f); d.text(((w - tw) / 2, y), txt, font=f, fill=fill)


def pill(d, xy, txt, f, bg, fg, pad=(28, 12)):
    x, y = xy; tw = d.textlength(txt, font=f); bb = f.getbbox(txt)
    hgt = bb[3] - bb[1]
    d.rounded_rectangle((x, y, x + tw + pad[0] * 2, y + hgt + pad[1] * 2 + 8), radius=40, fill=bg)
    d.text((x + pad[0], y + pad[1] - bb[1] + 4), txt, font=f, fill=fg)
    return x + tw + pad[0] * 2


def gradient(img, top=0.0, bottom=0.75, start=0.45):
    g = Image.new("L", (1, H))
    for y in range(H):
        t = y / H
        a = 0 if t < start else (t - start) / (1 - start)
        g.putpixel((0, y), int(255 * (top + (bottom - top) * a)))
    ov = Image.new("RGB", img.size, INK)
    img.paste(ov, (0, 0), g.resize(img.size))
    return img


# ---------- 1. CAŁE zdjęcie, bez przycinania ----------
bgp = cover(src, W, H, 0.5).filter(ImageFilter.GaussianBlur(40))
bgp = ImageEnhance.Brightness(bgp).enhance(0.75)
fit = src.resize((round(src.width * H / src.height), H), Image.LANCZOS)
bgp.paste(fit, ((W - fit.width) // 2, 0))
bgp.save(R / "img/g1-hook.webp", quality=86)

# ---------- 2. ZBLIŻENIE z opisami ----------
crop = src.crop((15, 470, 255, 800))  # dłoń + pingwinek + smycz (bez twarzy)
crop = crop.resize((crop.width * 3, crop.height * 3), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 80, 2))
im = Image.new("RGB", (W, H), SKY)
ph = cover(crop, 840, 1000, 0.2)
mask = Image.new("L", ph.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, *ph.size), 48, fill=255)
im.paste(ph, (120, 250), mask)
d = ImageDraw.Draw(im)
text_c(d, 70, "Mały. Uroczy. Głośny.", font(BLACK, 78), INK)
text_c(d, 165, "Mieści się w dłoni dziecka", font(BOLD, 40), BLUE)
x = 120; y = 1150
for t in ["Pociągnij = alarm", "Smycz + kółko", "Bez aplikacji"]:
    x = pill(d, (x, y + 30), t, font(BOLD, 32), WHITE, INK, (22, 10)) + 14
im.save(R / "img/g2-zblizenie.webp", quality=86)

# ---------- 3. JAK DZIAŁA 1-2-3 ----------
im = Image.new("RGB", (W, H), WHITE)
d = ImageDraw.Draw(im)
d.rectangle((0, 0, W, 420), fill=BLUE)
text_c(d, 70, "Jak działa PINGO?", font(BLACK, 84), WHITE)
text_c(d, 180, "Prosto. Tak, żeby dziecko pamiętało.", font(BOLD, 40), (210, 228, 250))
m = mascot.resize((210, 246), Image.LANCZOS)
im.paste(m, ((W - 210) // 2, 300), m)
steps = [("1", "Przypnij do plecaka", "Kółko i smycz – zakładasz w sekundę."),
         ("2", "Pociągnij, gdy coś jest nie tak", "Jeden ruch. Bez telefonu i aplikacji."),
         ("3", "Głośny alarm zwraca uwagę", "Dorośli dookoła od razu się odwracają.")]
y = 620
for n, a, b in steps:
    d.ellipse((90, y, 190, y + 100), fill=ORANGE)
    nb = font(BLACK, 58); tw = d.textlength(n, font=nb); d.text((140 - tw / 2, y + 12), n, font=nb, fill=WHITE)
    d.text((225, y - 2), a, font=font(BLACK, 50), fill=INK)
    d.text((225, y + 62), b, font=font(REG, 36), fill=(91, 107, 128))
    y += 220
im.save(R / "img/g3-jak-dziala.webp", quality=88)

# ---------- 4. ZESTAWY ----------
im = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(im)
text_c(d, 80, "Dla rodzeństwa taniej", font(BLACK, 80), INK)
text_c(d, 185, "Wybierz zestaw – dostawa gratis", font(BOLD, 40), BLUE)
rows = [("1 alarm", "89 zł", "", None), ("2 alarmy", "149 zł", "74,50 zł / szt.", "NAJCZĘŚCIEJ WYBIERANY"), ("3 alarmy", "199 zł", "66,33 zł / szt.", "NAJLEPSZA OFERTA")]
y = 330
for name, price, unit, badge in rows:
    hl = badge is not None and "NAJCZ" in badge
    d.rounded_rectangle((80, y, W - 80, y + 250), 36, fill=WHITE, outline=BLUE if hl else (217, 230, 243), width=6 if hl else 3)
    cnt = int(name[0])
    for i in range(cnt):
        m = mascot.resize((96, 112), Image.LANCZOS); im.paste(m, (120 + i * 70, y + 70), m)
    tx = 120 + cnt * 70 + 70
    d.text((tx, y + 62), name, font=font(BLACK, 56), fill=INK)
    if unit: d.text((tx, y + 140), unit, font=font(BOLD, 36), fill=BLUE)
    pf = font(BLACK, 68); tw = d.textlength(price, font=pf); d.text((W - 120 - tw, y + 82), price, font=pf, fill=INK)
    if badge:
        bf = font(BOLD, 28); bw = d.textlength(badge, font=bf) + 44
        d.rounded_rectangle((W - 120 - bw, y - 24, W - 120, y + 28), 26, fill=BLUE if hl else ORANGE)
        d.text((W - 120 - bw + 22, y - 20), badge, font=bf, fill=WHITE)
    y += 310
text_c(d, 1290 - 40, "14 dni na zwrot  •  BLIK  •  Przelewy24  •  karta", font(BOLD, 34), (91, 107, 128))
im.save(R / "img/g4-zestawy.webp", quality=88)
print("ok")
