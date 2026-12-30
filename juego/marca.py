"""Dibuja marca/perfil.png (1600x1600) y marca/banner.png (2560x1440).  python3 kit/juego/marca.py"""
import io, os
from filmar import AQUI, KIT, Pagina
from PIL import Image
for n, w, h in (("perfil", 1600, 1600), ("banner", 2560, 1440)):
    P = Pagina(AQUI + "/marca", f"?mini&w={w}&h={h}", w, h); P.p.evaluate("miniatura()"); im = Image.open(io.BytesIO(P.p.screenshot(type="png"))).convert("RGB"); P.cerrar()
    im.save(f"{KIT}/marca/{n}.png", optimize=True); print(n, im.size, f"{os.path.getsize(f'{KIT}/marca/{n}.png') / 1e6:.1f} MB", *P.err)
