# Glossy 3D rainbow cannon mascot PNG icon generator (zero external dependencies)
import math, struct, zlib, os

def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else (hi if v > hi else v)

def lerp(a, b, t):
    return a + (b - a) * t

def mix(c1, c2, t):
    return (lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t))

def hsv_to_rgb(h, s, v):
    h = (h % 1.0) * 6.0
    i = int(h)
    f = h - i
    p = v * (1.0 - s)
    q = v * (1.0 - f * s)
    t = v * (1.0 - (1.0 - f) * s)
    if i == 0: r, g, b = v, t, p
    elif i == 1: r, g, b = q, v, p
    elif i == 2: r, g, b = p, v, t
    elif i == 3: r, g, b = p, q, v
    elif i == 4: r, g, b = t, p, v
    else: r, g, b = v, p, q
    return (r * 255.0, g * 255.0, b * 255.0)

def sd_round_box(px, py, bx, by, r):
    qx = abs(px) - bx + r
    qy = abs(py) - by + r
    return math.hypot(max(qx, 0.0), max(qy, 0.0)) + min(max(qx, qy), 0.0) - r

def sample(u, v):
    # u, v in [-1, 1]
    # Royal-indigo glossy radial+vertical backdrop matching the game
    bg_t = clamp((v + 1.0) * 0.5)
    bg = mix((106.0, 92.0, 212.0), (31.0, 23.0, 77.0), bg_t)
    glow = math.exp(-((u + 0.05) ** 2 + (v + 0.1) ** 2) * 2.2)
    col = mix(bg, (158.0, 142.0, 255.0), glow * 0.42)

    # Soft ground shadow under mascot
    sh_d = math.hypot((u + 0.05) / 0.54, (v - 0.50) / 0.13)
    if sh_d < 1.3:
        col = mix(col, (16.0, 10.0, 46.0), clamp(1.0 - sh_d / 1.3) * 0.55)

    # 3D stubby paws underneath
    for (px, py, hue) in [(-0.32, 0.42, 0.78), (-0.06, 0.46, 0.55), (0.18, 0.40, 0.94)]:
        d = math.hypot(u - px, v - py) - 0.12
        if d < 0.02:
            a = clamp((0.02 - d) / 0.03)
            lit = clamp(0.82 - (v - py) * 2.0 - (u - px) * 0.8, 0.35, 1.0)
            pc = hsv_to_rgb(hue, 0.78, lit)
            col = mix(col, pc, a)

    # Cute rounded ears on top
    for (ex, ey, ang, hue) in [(-0.34, -0.34, -0.35, 0.06), (-0.04, -0.38, 0.25, 0.14)]:
        ca, sa = math.cos(ang), math.sin(ang)
        rx = (u - ex) * ca - (v - ey) * sa
        ry = (u - ex) * sa + (v - ey) * ca
        d = math.hypot(rx / 0.12, ry / 0.19) - 1.0
        if d < 0.08:
            a = clamp((0.08 - d) / 0.12)
            ec = hsv_to_rgb(hue, 0.76, clamp(0.95 - ry * 1.4, 0.45, 1.0))
            col = mix(col, ec, a)

    # Main plush rainbow vinyl cannon torso
    bx, by = u + 0.12, v - 0.03
    bd = sd_round_box(bx, by, 0.43, 0.38, 0.20)
    if bd < 0.02:
        a = clamp((0.02 - bd) / 0.03)
        # Smooth rainbow gradient from warm yellow-orange-pink to cyan-violet
        hue = (0.13 + (bx + 0.43) * 0.62 + (by + 0.38) * 0.35) % 1.0
        # 3D spherical lighting + rim highlight
        nx = clamp(bx / 0.45, -1.0, 1.0)
        ny = clamp(by / 0.40, -1.0, 1.0)
        nz = math.sqrt(max(0.05, 1.0 - 0.55 * (nx * nx + ny * ny)))
        light = clamp(0.55 + (-0.38 * nx - 0.48 * ny + 0.55 * nz) * 0.65, 0.32, 1.15)
        bc = hsv_to_rgb(hue, 0.78, min(1.0, light))
        # Specular vinyl sheen
        spec = math.exp(-((bx + 0.14) ** 2 / 0.045 + (by + 0.19) ** 2 / 0.016))
        bc = mix(bc, (255.0, 255.0, 255.0), spec * 0.65)
        col = mix(col, bc, a)

    # Protruding glossy cannon snout/muzzle on right
    mx, my = u - 0.25, v + 0.02
    md = math.hypot(mx / 0.21, my / 0.25) - 1.0
    if md < 0.06:
        a = clamp((0.06 - md) / 0.09)
        mc = hsv_to_rgb(0.88, 0.78, clamp(0.92 - my * 1.1, 0.45, 1.0))
        spec = math.exp(-((mx + 0.04) ** 2 + (my + 0.12) ** 2) * 28.0)
        mc = mix(mc, (255.0, 255.0, 255.0), spec * 0.55)
        col = mix(col, mc, a)
        # Dark recessed bore
        bore = math.hypot((mx - 0.04) / 0.11, my / 0.15) - 1.0
        if bore < 0.06:
            ba = clamp((0.06 - bore) / 0.09)
            bc2 = mix((46.0, 16.0, 82.0), (140.0, 24.0, 96.0), clamp(0.5 + my * 2.5))
            col = mix(col, bc2, ba)

    # Glossy golden energy orb being fired!
    ox, oy = u - 0.62, v - 0.02
    od = math.hypot(ox, oy) - 0.17
    halo = math.exp(-(ox * ox + oy * oy) * 14.0)
    col = mix(col, (255.0, 224.0, 92.0), halo * 0.42)
    if od < 0.02:
        a = clamp((0.02 - od) / 0.03)
        oc = mix((255.0, 238.0, 110.0), (255.0, 138.0, 12.0), clamp((oy + 0.16) / 0.34))
        ospec = math.exp(-((ox + 0.055) ** 2 + (oy + 0.065) ** 2) * 180.0)
        oc = mix(oc, (255.0, 255.0, 255.0), ospec * 0.85)
        col = mix(col, oc, a)

    return (int(clamp(col[0], 0, 255)), int(clamp(col[1], 0, 255)), int(clamp(col[2], 0, 255)))

def make(size, path):
    rows = []
    inv = 2.0 / size
    for y in range(size):
        row = bytearray([0])
        v = (y + 0.5) * inv - 1.0
        for x in range(size):
            u = (x + 0.5) * inv - 1.0
            r, g, b = sample(u, v)
            row.append(r); row.append(g); row.append(b)
        rows.append(bytes(row))
    raw = b''.join(rows)
    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)) \
        + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
    with open(path, 'wb') as f:
        f.write(png)

if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    make(192, os.path.join(here, 'icon-192.png'))
    make(512, os.path.join(here, 'icon-512.png'))
    print('icons generated ok')
