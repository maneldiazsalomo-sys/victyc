#!/usr/bin/env python3
"""Genera las versiones HD de las fotos (img/hd/NOMBRE-ANCHO.webp) y la foto base img/NOMBRE.jpg.
Uso: python3 tools/fotos-hd.py carpeta_con_originales [ancho_máximo]  (3840 por defecto; 2400 para las fotos de país)   (cada original se llama NOMBRE.jpg, a 3840 px)
Los originales salen de Unsplash (licencia Unsplash); créditos en img/hd/CREDITOS.md."""
import io, os, sys
from PIL import Image, ImageCms, ImageOps
WIDTHS = [640, 1080, 1600, 2400, 3840]
src = sys.argv[1]; MAXW = int(sys.argv[2]) if len(sys.argv) > 2 else 3840; out = os.path.join('img', 'hd'); os.makedirs(out, exist_ok=True)
srgb = ImageCms.createProfile('sRGB')
for f in sorted(os.listdir(src)):
    if not f.endswith('.jpg'): continue
    n = f[:-4]; im = ImageOps.exif_transpose(Image.open(os.path.join(src, f)))
    icc = im.info.get('icc_profile')
    if icc: im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), srgb, outputMode='RGB')
    im = im.convert('RGB')
    for w in WIDTHS:
        if w > im.width or w > MAXW: continue
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(out, f'{n}-{w}.webp'), 'WEBP', quality=80 if w <= 1600 else 74, method=6)
    im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS).save(os.path.join('img', n + '.jpg'), 'JPEG', quality=84, progressive=True)
    print(n, 'ok')
