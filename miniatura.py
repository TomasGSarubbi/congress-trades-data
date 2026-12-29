"""Miniatura vertical (9:16) de un Short de Pregunta Clave (mismo generador que Cifra Clave), con el mismo estilo que las de los videos largos:
una cifra gigante, pocas palabras, una pregunta, un dibujo generico y colores de mucho contraste.

Uso:
  python3 kit/miniatura.py <spec.json> <carpeta> <salida.jpg>
      Lee el bloque "miniatura" del spec, lo valida y escribe:
        <salida.jpg>                      la miniatura para subir a YouTube (2160x3840, JPG)
        <carpeta>/miniatura_prueba.jpg    hoja de control: zona segura, recortes 4:5 y 1:1, y como se ve en chico
      Termina en "MINIATURA OK" o en "MINIATURA: REVISAR" (y sale con error).
  python3 kit/miniatura.py dibujos <carpeta>
      Escribe <carpeta>/dibujos.jpg con todos los dibujos disponibles y sus nombres.

Bloque del spec (solo "cifra" es obligatorio):
  "miniatura": {"etiqueta": "ARGENTINA · 2001", "prefijo": "USD", "cifra": "250", "abajo": "POR SEMANA",
                "pregunta": "¿Y EL RESTO?", "dibujo": "candado", "dibujo2": "banco", "fondo": "azul",
                "titulo": "USD 250 por semana: así empezó el corralito hace 25 años"}
  Otros campos: "arriba" (linea antes de la cifra), "sufijo" (unidad despues de la cifra). Ver la seccion 8 del README.
"""
import sys, os, re, json, html
from pathlib import Path

W, H = 1080, 1920                      # lienzo en px CSS; se fotografia al doble (2160x3840, lo que recomienda YouTube)
SEG = (60, 380, 1020, 1540)            # zona segura del texto: x0, y0, x1, y1 (entra en el recorte 4:5 con margen)
C45 = (285, 1635)                      # recorte central 4:5 (Inicio, Explorar y Suscripciones muestran los Shorts en 4:5)
C11 = (420, 1500)                      # recorte central 1:1 (por si alguna superficie recorta mas)
BL = "#F5F2EA"                         # blanco calido del canal
PESOS = "M126 76 q-9 -20 -30 -20 q-28 0 -28 24 q0 20 30 26 q30 6 30 28 q0 24 -30 24 q-24 0 -32 -20 M96 40 V160"
SOMBRA = '<ellipse cx="102" cy="190" rx="{rx}" ry="7" fill="rgba(8,10,32,.35)"/>'

PALETAS = {  # fondo (3 tonos del degradado), cifra, relieve de la cifra, etiqueta (fondo, letra)
    "azul":    {"bg": ("#2A3788", "#1A2358", "#121840"), "cifra": "#FFC83D", "relieve": "#9a6a00", "etq": ("#FF6A3D", "#1b0b05")},
    "violeta": {"bg": ("#5B2E9E", "#3B1E73", "#241247"), "cifra": "#FFC83D", "relieve": "#9a6a00", "etq": ("#FF6A3D", "#1b0b05")},
    "verde":   {"bg": ("#0B5F54", "#073E3B", "#042828"), "cifra": "#FFC83D", "relieve": "#9a6a00", "etq": ("#FF6A3D", "#1b0b05")},
    "rojo":    {"bg": ("#B8321F", "#861F14", "#4F1009"), "cifra": "#FFE9A8", "relieve": "#5a1206", "etq": ("#FFC83D", "#1c1400")},
}

DIBUJOS = {  # dibujos genericos (sin marcas ni personas), en un cuadro de 200 x 200
 "candado": SOMBRA.format(rx=72) + f'<path d="M62 100 V66 a38 38 0 0 1 76 0 V100" fill="none" stroke="{BL}" stroke-width="32"/><path d="M62 100 V66 a38 38 0 0 1 76 0 V100" fill="none" stroke="#8792B8" stroke-width="14"/><rect x="28" y="92" width="144" height="94" rx="20" fill="#FF6A3D" stroke="{BL}" stroke-width="9"/><circle cx="100" cy="128" r="14" fill="#1b0b05"/><path d="M100 130 V160" stroke="#1b0b05" stroke-width="13" stroke-linecap="round"/>',
 "banco": SOMBRA.format(rx=90) + f'<rect x="26" y="78" width="148" height="82" fill="#141C48" stroke="{BL}" stroke-width="9"/><path d="M100 12 L188 68 H12 Z" fill="#FFC83D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><circle cx="100" cy="46" r="10" fill="#9a6a00"/><rect x="18" y="66" width="164" height="18" rx="3" fill="{BL}"/><path d="M45 88 V154 M82 88 V154 M118 88 V154 M155 88 V154" stroke="{BL}" stroke-width="18"/><rect x="18" y="154" width="164" height="14" rx="3" fill="#C9D2E8" stroke="{BL}" stroke-width="6"/><rect x="8" y="168" width="184" height="18" rx="3" fill="#8792B8" stroke="{BL}" stroke-width="6"/>',
 "billete": f'<g transform="rotate(-10 100 100)"><rect x="12" y="50" width="176" height="104" rx="14" fill="#35E0A1" stroke="{BL}" stroke-width="9"/><rect x="27" y="65" width="146" height="74" rx="8" fill="none" stroke="#0B5A43" stroke-width="5"/><circle cx="100" cy="102" r="27" fill="#0B5A43"/><g transform="translate(100 102) scale(.3) translate(-96 -100)"><path d="{PESOS}" fill="none" stroke="#DFFBEF" stroke-width="17" stroke-linecap="round"/></g></g>',
 "moneda": f'<ellipse cx="106" cy="110" rx="80" ry="80" fill="#9a6a00"/><circle cx="96" cy="100" r="80" fill="#FFE08A" stroke="{BL}" stroke-width="9"/><circle cx="96" cy="100" r="62" fill="none" stroke="#E0B040" stroke-width="5"/><path d="{PESOS}" fill="none" stroke="#1c1400" stroke-width="14" stroke-linecap="round"/>',
 "alcancia": SOMBRA.format(rx=74) + f'<circle cx="98" cy="32" r="21" fill="#FFE08A" stroke="{BL}" stroke-width="8"/><rect x="50" y="146" width="24" height="38" rx="8" fill="#E0563A" stroke="{BL}" stroke-width="8"/><rect x="120" y="146" width="24" height="38" rx="8" fill="#E0563A" stroke="{BL}" stroke-width="8"/><path d="M60 76 L50 44 L90 62 Z" fill="#FF8A6A" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="96" cy="118" rx="74" ry="52" fill="#FF8A6A" stroke="{BL}" stroke-width="9"/><ellipse cx="166" cy="118" rx="18" ry="22" fill="#E0563A" stroke="{BL}" stroke-width="8"/><circle cx="162" cy="111" r="3.5" fill="#1b0b05"/><circle cx="170" cy="124" r="3.5" fill="#1b0b05"/><circle cx="130" cy="98" r="6" fill="#1b0b05"/><rect x="76" y="74" width="44" height="9" rx="4.5" fill="#1b0b05"/><path d="M22 114 q-14 -4 -10 -18 q6 -10 14 -2" fill="none" stroke="{BL}" stroke-width="8" stroke-linecap="round"/>',
 "bolsa": SOMBRA.format(rx=72) + f'<path d="M72 46 L56 14 Q100 30 144 14 L128 46 Z" fill="#35E0A1" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M72 50 C18 90 14 150 40 174 Q100 196 160 174 C186 150 182 90 128 50 Z" fill="#35E0A1" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><rect x="62" y="40" width="76" height="17" rx="8" fill="#FFC83D" stroke="{BL}" stroke-width="7"/><g transform="translate(100 122) scale(.44) translate(-96 -100)"><path d="{PESOS}" fill="none" stroke="#0B5A43" stroke-width="18" stroke-linecap="round"/></g>',
 "tarjeta": f'<g transform="rotate(-10 100 100)"><rect x="12" y="46" width="176" height="112" rx="16" fill="#FFC83D" stroke="{BL}" stroke-width="9"/><rect x="16" y="70" width="168" height="24" fill="#1c1400"/><rect x="30" y="110" width="44" height="30" rx="7" fill="{BL}" stroke="#9a6a00" stroke-width="4"/><path d="M92 118 H166 M92 136 H140" stroke="#9a6a00" stroke-width="8" stroke-linecap="round"/></g>',
 "sube": f'<rect x="8" y="8" width="184" height="184" rx="24" fill="#141C48" stroke="{BL}" stroke-width="9"/><path d="M38 36 V162 H166" fill="none" stroke="#8792B8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 140 L86 108 L110 126 L146 78" fill="none" stroke="#35E0A1" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M168 50 L122 64 L156 98 Z" fill="#35E0A1" stroke="#35E0A1" stroke-width="8" stroke-linejoin="round"/>',
 "baja": f'<rect x="8" y="8" width="184" height="184" rx="24" fill="#141C48" stroke="{BL}" stroke-width="9"/><path d="M38 36 V162 H166" fill="none" stroke="#8792B8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 58 L86 90 L110 72 L146 120" fill="none" stroke="#FF6A3D" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M168 148 L122 134 L156 100 Z" fill="#FF6A3D" stroke="#FF6A3D" stroke-width="8" stroke-linejoin="round"/>',
 "grafico": f'<rect x="8" y="8" width="184" height="184" rx="24" fill="#141C48" stroke="{BL}" stroke-width="9"/><rect x="34" y="118" width="26" height="46" rx="5" fill="#C9D2E8"/><rect x="70" y="92" width="26" height="72" rx="5" fill="#C9D2E8"/><rect x="106" y="106" width="26" height="58" rx="5" fill="#C9D2E8"/><rect x="142" y="42" width="26" height="122" rx="5" fill="#35E0A1"/><path d="M28 168 H174" stroke="#8792B8" stroke-width="7" stroke-linecap="round"/>',
 "calendario": SOMBRA.format(rx=70) + f'<rect x="24" y="36" width="152" height="148" rx="18" fill="{BL}"/><path d="M24 54 a18 18 0 0 1 18 -18 h116 a18 18 0 0 1 18 18 v30 H24 Z" fill="#FF6A3D"/><rect x="24" y="36" width="152" height="148" rx="18" fill="none" stroke="{BL}" stroke-width="9"/><rect x="56" y="18" width="16" height="40" rx="8" fill="#141C48" stroke="{BL}" stroke-width="6"/><rect x="128" y="18" width="16" height="40" rx="8" fill="#141C48" stroke="{BL}" stroke-width="6"/><rect x="42" y="100" width="30" height="28" rx="5" fill="#C9D2E8"/><rect x="85" y="100" width="30" height="28" rx="5" fill="#C9D2E8"/><rect x="128" y="100" width="30" height="28" rx="5" fill="#C9D2E8"/><rect x="42" y="140" width="30" height="28" rx="5" fill="#C9D2E8"/><rect x="85" y="140" width="30" height="28" rx="5" fill="#FFC83D" stroke="#1c1400" stroke-width="5"/><rect x="128" y="140" width="30" height="28" rx="5" fill="#C9D2E8"/>',
 "reloj": SOMBRA.format(rx=66) + f'<rect x="87" y="8" width="26" height="24" rx="6" fill="#FF6A3D" stroke="{BL}" stroke-width="7"/><circle cx="100" cy="108" r="76" fill="#FFF7E0" stroke="{BL}" stroke-width="9"/><circle cx="100" cy="108" r="60" fill="none" stroke="#141C48" stroke-width="6"/><path d="M100 108 V64" stroke="#141C48" stroke-width="11" stroke-linecap="round"/><path d="M100 108 L132 126" stroke="#FF6A3D" stroke-width="11" stroke-linecap="round"/><circle cx="100" cy="108" r="8" fill="#141C48"/>',
 "documento": SOMBRA.format(rx=62) + f'<path d="M44 14 H122 L162 54 V176 a10 10 0 0 1 -10 10 H44 a10 10 0 0 1 -10 -10 V24 a10 10 0 0 1 10 -10 Z" fill="{BL}" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M122 14 L162 54 H132 a10 10 0 0 1 -10 -10 Z" fill="#C9D2E8"/><path d="M56 84 H140 M56 110 H140 M56 136 H104" stroke="#8792B8" stroke-width="10" stroke-linecap="round"/><circle cx="134" cy="152" r="19" fill="#FF6A3D"/>',
 "capitolio": SOMBRA.format(rx=92) + f'<path d="M100 8 V32" stroke="{BL}" stroke-width="7" stroke-linecap="round"/><path d="M102 9 L122 17 L102 25 Z" fill="#FF6A3D"/><rect x="88" y="32" width="24" height="18" rx="4" fill="{BL}"/><path d="M54 98 a46 50 0 0 1 92 0 Z" fill="{BL}" stroke="{BL}" stroke-width="8" stroke-linejoin="round"/><path d="M78 94 V64 M100 94 V54 M122 94 V64" stroke="#C9D2E8" stroke-width="6" stroke-linecap="round"/><rect x="46" y="98" width="108" height="22" rx="3" fill="#C9D2E8" stroke="{BL}" stroke-width="7"/><rect x="14" y="120" width="172" height="50" fill="{BL}" stroke="{BL}" stroke-width="8" stroke-linejoin="round"/><path d="M34 128 V164 M60 128 V164 M86 128 V164 M114 128 V164 M140 128 V164 M166 128 V164" stroke="#8792B8" stroke-width="10"/><rect x="6" y="170" width="188" height="16" rx="3" fill="#8792B8" stroke="{BL}" stroke-width="7"/>',
 "casa": SOMBRA.format(rx=84) + f'<rect x="40" y="92" width="120" height="92" fill="{BL}" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M100 16 L188 98 H12 Z" fill="#FF6A3D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><rect x="62" y="126" width="32" height="58" rx="4" fill="#141C48"/><rect x="112" y="122" width="30" height="30" rx="4" fill="#8792B8"/>',
 "barril": SOMBRA.format(rx=64) + f'<rect x="42" y="18" width="116" height="168" rx="20" fill="#3A4470" stroke="{BL}" stroke-width="9"/><path d="M42 60 H158 M42 144 H158" stroke="{BL}" stroke-width="8"/><path d="M100 72 C84 96 78 106 78 116 a22 22 0 0 0 44 0 C122 106 116 96 100 72 Z" fill="#FFC83D"/>',
 "lupa": f'<path d="M124 124 L176 176" stroke="{BL}" stroke-width="34" stroke-linecap="round"/><path d="M128 128 L176 176" stroke="#FF6A3D" stroke-width="18" stroke-linecap="round"/><circle cx="84" cy="84" r="58" fill="#243070" stroke="{BL}" stroke-width="16"/><path d="M52 78 a34 34 0 0 1 30 -28" fill="none" stroke="#C9D2E8" stroke-width="9" stroke-linecap="round"/>',
 "lingotes": SOMBRA.format(rx=90) + f'<path d="M20 180 L36 130 H96 L112 180 Z" fill="#FFC83D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M92 180 L108 130 H168 L184 180 Z" fill="#FFC83D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M56 128 L72 78 H132 L148 128 Z" fill="#FFE08A" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M48 156 H84 M120 156 H156 M84 104 H120" stroke="#9a6a00" stroke-width="8" stroke-linecap="round"/>',
 "porcentaje": f'<path d="M150 30 L50 170" stroke="{BL}" stroke-width="36" stroke-linecap="round"/><circle cx="54" cy="56" r="27" fill="none" stroke="{BL}" stroke-width="36"/><circle cx="146" cy="144" r="27" fill="none" stroke="{BL}" stroke-width="36"/><path d="M150 30 L50 170" stroke="#FFC83D" stroke-width="19" stroke-linecap="round"/><circle cx="54" cy="56" r="27" fill="none" stroke="#FFC83D" stroke-width="19"/><circle cx="146" cy="144" r="27" fill="none" stroke="#FFC83D" stroke-width="19"/>',
 "pregunta": f'<circle cx="100" cy="100" r="88" fill="#FF6A3D" stroke="{BL}" stroke-width="9"/><path d="M70 78 a30 30 0 1 1 46 26 q-16 10 -16 28" fill="none" stroke="{BL}" stroke-width="20" stroke-linecap="round"/><circle cx="100" cy="158" r="12" fill="{BL}"/>',
 "sol": f'<circle cx="100" cy="100" r="98" fill="#141C48" stroke="{BL}" stroke-width="9"/><path d="M100 20 V40 M100 160 V180 M20 100 H40 M160 100 H180 M44 44 L58 58 M142 142 L156 156 M156 44 L142 58 M58 142 L44 156" stroke="#FFC83D" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="100" r="44" fill="#FFC83D" stroke="{BL}" stroke-width="9"/>',
 "planeta": f'<circle cx="100" cy="100" r="84" fill="#2F7BE0" stroke="{BL}" stroke-width="9"/><path d="M52 60 q22 -18 44 -6 q10 18 -8 30 q-10 22 -30 14 q-14 -18 -6 -38 Z M118 104 q26 -10 40 8 q-4 26 -26 36 q-18 -8 -14 -44 Z" fill="#35E0A1"/>',
 "luna": f'<path d="M132 20 a82 82 0 1 0 48 112 a64 64 0 0 1 -48 -112 Z" fill="#FFE08A" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><circle cx="84" cy="104" r="9" fill="#E0B040"/><circle cx="108" cy="146" r="6" fill="#E0B040"/>',
 "gota": SOMBRA.format(rx=58) + f'<path d="M100 14 C70 62 40 96 40 126 a60 60 0 0 0 120 0 C160 96 130 62 100 14 Z" fill="#4FB6FF" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M68 128 a32 32 0 0 0 24 30" fill="none" stroke="{BL}" stroke-width="9" stroke-linecap="round"/>',
 "rayo": f'<path d="M118 8 L40 112 H92 L76 192 L162 82 H108 Z" fill="#FFC83D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/>',
 "foco": SOMBRA.format(rx=44) + f'<path d="M100 14 a60 60 0 0 0 -34 110 q8 8 8 22 h52 q0 -14 8 -22 a60 60 0 0 0 -34 -110 Z" fill="#FFE08A" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><rect x="74" y="146" width="52" height="32" rx="8" fill="#8792B8" stroke="{BL}" stroke-width="8"/><path d="M86 104 L100 84 L114 104" fill="none" stroke="#9a6a00" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
 "corazon": f'<path d="M100 178 C40 132 14 100 14 66 a44 44 0 0 1 86 -14 a44 44 0 0 1 86 14 C186 100 160 132 100 178 Z" fill="#FF6A3D" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/>',
 "huella": f'<ellipse cx="100" cy="134" rx="46" ry="38" fill="{BL}"/><ellipse cx="42" cy="88" rx="18" ry="24" fill="{BL}"/><ellipse cx="80" cy="52" rx="18" ry="25" fill="{BL}"/><ellipse cx="122" cy="52" rx="18" ry="25" fill="{BL}"/><ellipse cx="160" cy="88" rx="18" ry="24" fill="{BL}"/>',
 "hoja": f'<path d="M30 170 C20 80 80 22 176 24 C178 120 120 180 30 170 Z" fill="#35E0A1" stroke="{BL}" stroke-width="9" stroke-linejoin="round"/><path d="M34 166 L140 60 M76 124 V84 M104 96 H146" fill="none" stroke="#0B5A43" stroke-width="8" stroke-linecap="round"/>',
 "globo": f'<circle cx="100" cy="100" r="84" fill="#243070" stroke="{BL}" stroke-width="9"/><path d="M16 100 H184 M100 16 V184 M100 16 q-56 84 0 168 M100 16 q56 84 0 168 M30 58 q70 26 140 0 M30 142 q70 -26 140 0" fill="none" stroke="#C9D2E8" stroke-width="6"/>',
}

PLANTILLA = """<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
#t{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:'Inter',sans-serif;color:#F5F2EA;
 background:radial-gradient(900px 760px at 0% 12%,rgba(255,200,61,.26),transparent 70%),linear-gradient(165deg,__BG0__ 0%,__BG1__ 52%,__BG2__ 100%)}
.an{font-family:'Anton','Archivo Black',sans-serif;font-weight:400;line-height:1;letter-spacing:.01em;white-space:nowrap;text-transform:uppercase}
.abs{position:absolute}
#puntos{inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 3px,transparent 4px);background-size:54px 54px}
#rays{left:478px;top:1066px;width:700px;height:700px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,200,61,.96) 0 9deg,rgba(255,170,40,.96) 9deg 18deg);-webkit-mask:radial-gradient(circle,#000 0 56%,transparent 68%);mask:radial-gradient(circle,#000 0 56%,transparent 68%)}
#marca{left:60px;top:300px;font-size:38px;background:#FFC83D;color:#1c1400;padding:9px 18px 12px;border-radius:10px}
#etq{left:62px;top:404px;background:__ETQ0__;color:__ETQ1__;font-weight:800;font-size:44px;letter-spacing:.06em;padding:12px 26px;border-radius:14px;transform:rotate(-2deg);transform-origin:left center;white-space:nowrap;text-transform:uppercase}
#col{left:60px;top:506px;width:960px;height:604px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
#arr,#aba{display:inline-block;font-size:112px;text-shadow:0 .075em 0 rgba(8,10,32,.6)}
#cif{display:inline-block;font-size:560px;line-height:.86;color:__CIF__;text-shadow:0 .034em 0 __REL__,0 .064em .1em rgba(0,0,0,.45);margin:.02em 0 .07em}
#cif small{font-size:.42em;color:#F5F2EA;text-shadow:0 .075em 0 rgba(8,10,32,.6)}
#cif b{font-weight:400;text-transform:none}
#cif small.pre{margin-right:.14em}#cif small.suf{margin-left:.1em}
#preg{left:70px;top:1244px;display:inline-block;font-size:100px;background:#F5F2EA;color:#141C48;padding:12px 30px 18px;border-radius:18px;transform:rotate(-5deg);transform-origin:left center;box-shadow:0 12px 0 rgba(8,10,32,.5)}
#dib{left:642px;top:1130px;width:370px;height:370px;transform:rotate(8deg);overflow:visible}
#dib2{left:806px;top:290px;width:204px;height:204px;transform:rotate(-8deg);overflow:visible}
</style></head><body><div id="t">
<svg width="0" height="0" style="position:absolute"><defs><filter id="r" filterUnits="userSpaceOnUse" x="-30" y="-30" width="260" height="260"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs></svg>
<div class="abs" id="puntos"></div>
<div class="abs" id="rays"></div>
<div class="abs an" id="marca">__MARCA__</div>
__ETQ__
<div class="abs" id="col">__ARR____CIF____ABA__</div>
__PREG__
<svg class="abs" id="dib" viewBox="0 0 200 200" fill="none"><g filter="url(#r)">__DIB__</g></svg>__DIB2__
</div>
<script>
const fitW=(e,mw)=>{ if(!e) return; const w=e.offsetWidth; if(w>mw) e.style.fontSize=Math.floor(parseFloat(getComputedStyle(e).fontSize)*mw/w)+'px'; };
const $=id=>document.getElementById(id);
function ajustar(){
  const col=$('col'), cif=$('cif'), arr=$('arr'), aba=$('aba'), preg=$('preg'), etq=$('etq');
  fitW(arr,960); fitW(aba,960); fitW(cif,960);
  const otros=(arr?arr.offsetHeight:0)+(aba?aba.offsetHeight:0);            // la cifra ocupa el alto que dejan las otras lineas
  let fs=parseFloat(getComputedStyle(cif).fontSize);
  for(let i=0;i<60 && cif.offsetHeight+fs*.09+otros>col.offsetHeight;i++){ fs=Math.floor(fs*.98); cif.style.fontSize=fs+'px'; }
  fitW(preg,__PREGW__); fitW(etq,__ETQW__);
  const caja=e=>{ if(!e) return null; const r=e.getBoundingClientRect(); return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]; };
  return {arr:caja(arr),cif:caja(cif),aba:caja(aba),preg:caja(preg),etq:caja(etq),marca:caja($('marca')),dib:caja($('dib')),dib2:caja($('dib2')),
          px:{cif:Math.round(parseFloat(getComputedStyle(cif).fontSize)),arr:arr?Math.round(parseFloat(getComputedStyle(arr).fontSize)):0,
              aba:aba?Math.round(parseFloat(getComputedStyle(aba).fontSize)):0,preg:preg?Math.round(parseFloat(getComputedStyle(preg).fontSize)):0}};
}
</script></body></html>"""

PRUEBA = """<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1600px;height:1040px;background:#e9e9e9;font-family:'Inter',sans-serif;color:#111;position:relative;overflow:hidden}
.t{position:absolute;font-weight:700;font-size:19px}
.c{position:absolute;overflow:hidden;background:#000}
.c img{position:absolute;left:0}
.g{position:absolute;border:3px dashed}
.lab{position:absolute;font-weight:800;font-size:15px;padding:2px 6px;color:#fff}
</style></head><body>
<div class="t" style="left:20px;top:10px">1 · Completa (9:16): verde = texto, amarillo = 4:5, rojo = 1:1</div>
<div class="c" style="left:20px;top:44px;width:549px;height:976px"><img src="__IMG__" style="width:549px;top:0">
 <div class="g" style="left:0;width:549px;top:__Y45A__px;height:__H45__px;border-color:#FFD400"></div>
 <div class="g" style="left:0;width:549px;top:__Y11A__px;height:__H11__px;border-color:#FF3B30"></div>
 <div class="g" style="left:__SX__px;width:__SW__px;top:__SY__px;height:__SH__px;border-color:#22C55E"></div></div>
<div class="t" style="left:600px;top:10px">2 · Recorte 4:5 (Inicio, Suscripciones)</div>
<div class="c" style="left:600px;top:44px;width:360px;height:450px"><img src="__IMG__" style="width:360px;top:-95px"></div>
<div class="t" style="left:600px;top:520px">3 · Recorte 1:1</div>
<div class="c" style="left:600px;top:554px;width:360px;height:360px"><img src="__IMG__" style="width:360px;top:-140px"></div>
<div class="t" style="left:1000px;top:10px">4 · En chico, como en el celular (fondo oscuro y claro)</div>
<div style="position:absolute;left:1000px;top:44px;width:580px;height:400px;background:#0f0f0f"></div>
<div class="c" style="left:1020px;top:64px;width:202px;height:360px;border-radius:10px"><img src="__IMG__" style="width:202px;top:0"><div style="position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(transparent,rgba(0,0,0,.75))"></div><div style="position:absolute;left:10px;right:10px;bottom:26px;color:#fff;font-weight:600;font-size:13px;line-height:1.2">__TIT__</div><div style="position:absolute;left:10px;bottom:8px;color:#ddd;font-size:11px">12 K vistas</div></div>
<div class="c" style="left:1242px;top:64px;width:146px;height:260px;border-radius:8px"><img src="__IMG__" style="width:146px;top:0"></div>
<div class="c" style="left:1408px;top:64px;width:101px;height:180px;border-radius:6px"><img src="__IMG__" style="width:101px;top:0"></div>
<div style="position:absolute;left:1000px;top:464px;width:580px;height:300px;background:#fff"></div>
<div class="c" style="left:1020px;top:484px;width:146px;height:260px;border-radius:8px"><img src="__IMG__" style="width:146px;top:0"></div>
<div class="c" style="left:1186px;top:484px;width:160px;height:200px;border-radius:8px"><img src="__IMG__" style="width:160px;top:-42px"></div>
<div class="t" style="left:1366px;top:484px;width:210px;font-weight:600;font-size:15px;line-height:1.3">A este tamaño se tiene que leer la cifra y entender el dibujo sin esfuerzo.</div>
<div class="t" style="left:1000px;top:784px">5 · En gris (contraste)</div>
<div class="c" style="left:1000px;top:818px;width:112px;height:200px;border-radius:6px"><img src="__IMG__" style="width:112px;top:0;filter:grayscale(1)"></div>
<div class="c" style="left:1132px;top:818px;width:160px;height:200px;border-radius:6px"><img src="__IMG__" style="width:160px;top:-42px;filter:grayscale(1)"></div>
<div class="t" style="left:1312px;top:818px;width:270px;font-weight:600;font-size:15px;line-height:1.3">__NOTA__</div>
</body></html>"""

VETADAS = ["CONVIENE", "COMPRA YA", "COMPRÁ", "HAZTE RICO", "GARANTIZAD", "SIN RIESGO", "VA A SUBIR", "VA A BAJAR", "100% SEGURO", "SECRETO", "URGENTE"]


def luz(hexa):
    """Luminancia relativa (WCAG) de un color #RRGGBB."""
    v = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    v = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in v]
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]


def contraste(a, b):
    la, lb = sorted((luz(a), luz(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def palabras(*textos):
    return [w for t in textos for w in re.findall(r"[0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ%$.,+\-]+", t or "")]


def textos(x):
    """Todos los textos y numeros de las escenas, para comprobar que la cifra de la miniatura esta en el video."""
    if isinstance(x, dict): return " ".join(textos(v) for v in x.values())
    if isinstance(x, list): return " ".join(textos(v) for v in x)
    return str(x) if isinstance(x, (str, int, float)) and not isinstance(x, bool) else ""


def check(m, spec=None):
    """Devuelve (errores, avisos) del bloque "miniatura"."""
    E, A = [], []
    if not isinstance(m, dict): return ["falta el bloque \"miniatura\" en el spec"], A
    cifra = str(m.get("cifra", "")).strip()
    if not cifra: E.append("falta 'cifra' (el numero o la palabra gigante)")
    num = re.sub(r"[^0-9,]", "", cifra).strip(",")
    if num and spec and spec.get("scenes"):
        video = re.sub(r"[.\s]", "", textos(spec["scenes"]))
        if num not in video and num.replace(",", ".") not in re.sub(r"\s", "", textos(spec["scenes"])):
            A.append(f"la cifra de la miniatura ({cifra}) no aparece en el video: la miniatura tiene que mostrar un numero que el video diga y muestre")
    if len(cifra) > 9: A.append(f"'cifra' larga ({len(cifra)} letras): con mas de 7 se achica mucho. Redondear o pasar la unidad a 'sufijo'")
    if m.get("fondo", "azul") not in PALETAS: E.append(f"'fondo' desconocido: {m.get('fondo')!r} (validos: {', '.join(PALETAS)})")
    for campo in ("dibujo", "dibujo2"):
        d = m.get(campo, "moneda" if campo == "dibujo" else None)
        if d is None: continue
        if isinstance(d, dict):
            if not str(d.get("svg", "")).strip(): E.append(f"'{campo}' propio: falta 'svg' (formas SVG en un cuadro de 200 x 200)")
            if re.search(r"<\s*(script|image|foreignObject|use|iframe|style|text)|href|url\(|on\w+\s*=", str(d.get("svg", "")), re.I):
                E.append(f"'{campo}' propio: solo formas simples (path, rect, circle, ellipse, g); sin imagenes, texto, enlaces ni scripts")
        elif d not in DIBUJOS: E.append(f"'{campo}' desconocido: {d!r} (validos: {', '.join(DIBUJOS)}; o un dibujo propio {{\"svg\": \"...\"}})")
    principal = palabras(m.get("arriba"), m.get("prefijo"), cifra, m.get("sufijo"), m.get("abajo"))
    if len(principal) > 5: A.append(f"mucho texto junto a la cifra ({len(principal)} palabras): lo que mejor rinde son 3 a 5 en total")
    if len(palabras(m.get("pregunta"))) > 3: A.append("'pregunta' larga: hasta 3 palabras")
    for k, mx in (("arriba", 18), ("abajo", 18), ("pregunta", 16), ("etiqueta", 24), ("prefijo", 4), ("sufijo", 6)):
        if len(str(m.get(k, ""))) > mx: A.append(f"'{k}' tiene {len(str(m[k]))} letras (mejor hasta {mx}): se achica para entrar")
    if m.get("pregunta") and not re.match(r"^¿.*\?$", m["pregunta"].strip()): A.append("'pregunta' sin signos de apertura y cierre (¿...?)")
    todo = " ".join(str(m.get(k, "")) for k in ("etiqueta", "arriba", "prefijo", "cifra", "sufijo", "abajo", "pregunta")).upper()
    for v in VETADAS:
        if v in todo: E.append(f"texto no permitido en el canal ({v!r}): la miniatura no promete ni aconseja")
    return E, A


def svg_de(d):
    return d["svg"] if isinstance(d, dict) else DIBUJOS[d]


def armar(m):
    p = PALETAS[m.get("fondo", "azul")]
    e = lambda k: html.escape(str(m.get(k, "")).strip())
    d = m.get("dibujo", "moneda")
    cif = (f'<small class="pre">{e("prefijo")}</small>' if m.get("prefijo") else "") + f'<b>{e("cifra")}</b>' + \
          (f'<small class="suf">{e("sufijo")}</small>' if m.get("sufijo") else "")
    rep = {"__BG0__": p["bg"][0], "__BG1__": p["bg"][1], "__BG2__": p["bg"][2], "__CIF__": p["cifra"], "__REL__": p["relieve"],
           "__ETQ0__": p["etq"][0], "__ETQ1__": p["etq"][1],
           "__ETQ__": f'<div class="abs" id="etq">{e("etiqueta")}</div>' if m.get("etiqueta") else "",
           "__ARR__": f'<div class="an" id="arr">{e("arriba")}</div>' if m.get("arriba") else "",
           "__ABA__": f'<div class="an" id="aba">{e("abajo")}</div>' if m.get("abajo") else "",
           "__PREG__": f'<div class="abs an" id="preg">{e("pregunta")}</div>' if m.get("pregunta") else "",
           "__MARCA__": html.escape(str(m.get("marca") or "PREGUNTA CLAVE").strip()), "__PREGW__": "540", "__ETQW__": "680" if m.get("dibujo2") else "900", "__DIB__": svg_de(d),
           "__DIB2__": f'<svg class="abs" id="dib2" viewBox="0 0 200 200" fill="none"><g filter="url(#r)">{svg_de(m["dibujo2"])}</g></svg>' if m.get("dibujo2") else ""}
    out = PLANTILLA.replace("__CIF____ABA__", f'<div class="an" id="cif">{cif}</div>__ABA__')
    for k, v in rep.items(): out = out.replace(k, v)
    return out


def chrome(pw):
    args = ["--no-sandbox", "--hide-scrollbars"]
    try: return pw.chromium.launch(channel="chrome", headless=True, args=args)
    except Exception: return pw.chromium.launch(headless=True, args=args)


def dentro(c, z, tol=2):
    return c is None or (c[0] >= z[0] - tol and c[1] >= z[1] - tol and c[2] <= z[2] + tol and c[3] <= z[3] + tol)


def pisa(a, b, tol=6):
    return a is not None and b is not None and a[0] < b[2] - tol and b[0] < a[2] - tol and a[1] < b[3] - tol and b[1] < a[3] - tol


def main():
    if len(sys.argv) > 3 and sys.argv[1] != "dibujos":       # estilo 3D (29/12/2026): la miniatura se dibuja en escenas.js
        e = Path(sys.argv[2]) / "escenas.js"
        if e.exists() and "export const miniatura" in e.read_text(encoding="utf-8"):
            import subprocess
            raise SystemExit(subprocess.run([sys.executable, str(Path(__file__).resolve().parent / "lienzo" / "filmar.py"), "miniatura", sys.argv[2], sys.argv[3]]).returncode)
    from playwright.sync_api import sync_playwright
    a = sys.argv[1:]
    if len(a) == 2 and a[0] == "dibujos":
        os.makedirs(a[1], exist_ok=True)
        celdas = "".join(f'<div style="width:250px;text-align:center;font:700 22px Inter,sans-serif;color:#F5F2EA"><svg width="200" height="200" viewBox="0 0 200 200" fill="none" style="overflow:visible"><g filter="url(#r)">{s}</g></svg><div style="margin-top:8px">{n}</div></div>' for n, s in DIBUJOS.items())
        pag = f'<!doctype html><meta charset="utf-8"><body style="margin:0;background:#1A2358"><svg width="0" height="0" style="position:absolute"><defs><filter id="r" filterUnits="userSpaceOnUse" x="-30" y="-30" width="260" height="260"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs></svg><div style="display:flex;flex-wrap:wrap;gap:30px 10px;padding:30px;width:1620px">{celdas}</div></body>'
        open(a[1] + "/dibujos.html", "w", encoding="utf-8").write(pag)
        with sync_playwright() as pw:
            b = chrome(pw); pg = b.new_page(viewport={"width": 1620, "height": 900}); pg.goto(Path(a[1], "dibujos.html").resolve().as_uri())
            pg.evaluate("document.fonts.ready.then(()=>1)"); pg.screenshot(path=a[1] + "/dibujos.jpg", type="jpeg", quality=90, full_page=True); b.close()
        print("dibujos:", ", ".join(DIBUJOS), "->", a[1] + "/dibujos.jpg"); return
    if len(a) != 3: sys.exit(__doc__)
    spec_path, work, out = a
    spec = json.load(open(spec_path, encoding="utf-8"))
    m = spec.get("miniatura")
    if isinstance(m, dict) and spec.get("brand"): m.setdefault("marca", spec["brand"])   # la marca sale del spec
    E, A = check(m, spec)
    for x in A: print("AVISO:", x)
    for x in E: print("ERROR:", x)
    if E: sys.exit(f"MINIATURA: REVISAR ({len(E)} error(es) en el bloque \"miniatura\" del spec)")
    os.makedirs(work, exist_ok=True)
    open(work + "/miniatura.html", "w", encoding="utf-8").write(armar(m))
    p = PALETAS[m.get("fondo", "azul")]
    with sync_playwright() as pw:
        b = chrome(pw)
        pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(Path(work, "miniatura.html").resolve().as_uri()); pg.evaluate("document.fonts.ready.then(()=>1)")
        fuentes = pg.evaluate("document.fonts.check('100px Anton') && document.fonts.check('800 40px Inter')")
        c = pg.evaluate("ajustar()")
        if errs: sys.exit("ERROR en la pagina: " + " | ".join(errs[:3]))
        pg.screenshot(path=out, type="jpeg", quality=92)
        # hoja de control
        y = lambda v: round(v * 976 / H)
        nota = "Si en gris la cifra no se separa del fondo, falta contraste."
        tit = html.escape(str(m.get("titulo") or "Título del Short, como se ve sobre la miniatura"))
        hoja = PRUEBA.replace("__IMG__", Path(out).resolve().as_uri()).replace("__TIT__", tit).replace("__NOTA__", nota)
        for k, v in {"__Y45A__": y(C45[0]), "__H45__": y(C45[1] - C45[0]), "__Y11A__": y(C11[0]), "__H11__": y(C11[1] - C11[0]),
                     "__SX__": y(SEG[0]), "__SW__": y(SEG[2] - SEG[0]), "__SY__": y(SEG[1]), "__SH__": y(SEG[3] - SEG[1])}.items():
            hoja = hoja.replace(k, str(v))
        open(work + "/miniatura_prueba.html", "w", encoding="utf-8").write(hoja)
        p2 = b.new_page(viewport={"width": 1600, "height": 1040}, device_scale_factor=1)
        p2.goto(Path(work, "miniatura_prueba.html").resolve().as_uri()); p2.wait_for_load_state("networkidle")
        p2.screenshot(path=work + "/miniatura_prueba.jpg", type="jpeg", quality=90); b.close()
    # controles automaticos
    R = []
    if not fuentes: R.append("faltan las fuentes Anton y/o Inter: correr setup.sh")
    for k, nombre in (("etq", "etiqueta"), ("arr", "arriba"), ("cif", "cifra"), ("aba", "abajo"), ("preg", "pregunta")):
        if not dentro(c[k], SEG): R.append(f"'{nombre}' se sale de la zona segura {SEG}: caja {c[k]}")
    if not dentro(c["dib"], (0, C45[0], W, C45[1]), 30): R.append(f"el dibujo se sale del recorte 4:5: caja {c['dib']}")
    for k, nombre in (("arr", "arriba"), ("cif", "cifra"), ("aba", "abajo")):
        if pisa(c[k], c["preg"]): R.append(f"la pregunta pisa '{nombre}'")
        if pisa(c[k], c["dib"], 40): R.append(f"el dibujo pisa '{nombre}'")
    if pisa(c["preg"], c["dib"], 30): R.append("la pregunta pisa el dibujo: acortarla")
    if pisa(c["etq"], c["arr"] or c["cif"]): R.append("la etiqueta pisa el texto")
    tinta = c["cif"] and [c["cif"][0], c["cif"][1] - round(c["px"]["cif"] * .07), c["cif"][2], c["cif"][3] + round(c["px"]["cif"] * .08)]   # la tinta sobresale de la caja
    for k, caja, nombre in (("etq", c["etq"], "la etiqueta"), ("arr", c["arr"], "'arriba'"), ("cif", tinta, "la cifra")):
        if pisa(caja, c["dib2"], 4): R.append(f"el segundo dibujo pisa {nombre}: acortar ese texto o quitar 'dibujo2'")
    if c["px"]["cif"] < 230: R.append(f"la cifra quedo chica ({c['px']['cif']} px): acortarla, o quitar 'arriba' o 'abajo'")
    for k, nombre in (("arr", "arriba"), ("aba", "abajo"), ("preg", "pregunta")):
        if c[k] and c["px"][k] < 72: R.append(f"'{nombre}' quedo chica ({c['px'][k]} px): acortarla")
    cr = contraste(p["cifra"], p["bg"][1])
    if cr < 7: R.append(f"contraste cifra/fondo {cr:.1f}:1 (minimo 7:1)")
    from subprocess import run
    pr = json.loads(run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "json", out], capture_output=True, text=True).stdout)["streams"][0]
    peso = os.path.getsize(out) / 1e6
    if (pr["width"], pr["height"]) != (2 * W, 2 * H): R.append(f"medidas {pr['width']}x{pr['height']} (se esperaba {2*W}x{2*H})")
    if peso > 2: print(f"AVISO: pesa {peso:.1f} MB: YouTube acepta hasta 50 MB desde la computadora, pero mejor menos de 2")
    n = len(palabras(m.get("arriba"), m.get("prefijo"), m.get("cifra"), m.get("sufijo"), m.get("abajo")))
    preg = " + pregunta" if m.get("pregunta") else " (sin pregunta)"
    print(f"{out}: {pr['width']}x{pr['height']} JPG | {peso:.2f} MB | cifra {c['px']['cif']} px | {n} palabras{preg} | contraste {cr:.1f}:1 | hoja: {work}/miniatura_prueba.jpg")
    for x in R: print("REVISAR:", x)
    if R: sys.exit("MINIATURA: REVISAR (corregir el bloque \"miniatura\" y volver a correr)")
    print("MINIATURA OK | mirar la hoja de control antes de entregar")


if __name__ == "__main__":
    main()
