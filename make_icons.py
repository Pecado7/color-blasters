# Генератор PNG-иконок без внешних библиотек
import struct, zlib, os

ART = [
    "................",
    "................",
    "...RR.....RR....",
    "..RRRR...RRRR...",
    ".RRKRRR.RRRRRR..",
    ".RKKRRRRRRRRRR..",
    ".RRRRRRRRRRRRR..",
    "..RRRRRRRRRRR...",
    "...RRRRRRRRR....",
    "....RRRRRRR.....",
    ".....RRRRR......",
    "......RRR.......",
    ".......Y........",
    "......BYB.......",
    ".....BBBBB......",
    ".....BBBBB......",
]
PAL = {'.': (27, 31, 59), 'R': (255, 77, 77), 'K': (255, 126, 182), 'Y': (255, 217, 61), 'B': (61, 123, 255)}

def make(size, path):
    n = len(ART)
    pad = size // 8  # запас под maskable
    cell = (size - 2 * pad) / n
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            gx, gy = int((x - pad) // cell), int((y - pad) // cell)
            ch = ART[gy][gx] if 0 <= gx < n and 0 <= gy < n else '.'
            row += bytes(PAL[ch])
        rows.append(bytes(row))
    raw = b''.join(rows)
    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)) \
        + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
    open(path, 'wb').write(png)

here = os.path.dirname(os.path.abspath(__file__))
make(192, os.path.join(here, 'icon-192.png'))
make(512, os.path.join(here, 'icon-512.png'))
print('ok')
