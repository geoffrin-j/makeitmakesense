"""Scene helpers for force diagrams. Coordinates: x right, y down."""
import math
from bank import scene

def r(v): return round(v, 1)

def incline(alt, deg, block="m", w=220, h=170, extra=None, frac=0.5, arrows=None):
    """Incline rising to the right at `deg`, block on the slope. arrows: list of (kind, label) where
    kind is 'up-slope', 'down-slope', 'horizontal-in', 'weight', 'normal'."""
    t = math.radians(deg)
    A = (20, h - 20); B = (w - 20, h - 20)
    H = (B[0] - A[0]) * math.tan(t)
    C = (B[0], A[1] - H)
    P = (A[0] + frac * (C[0] - A[0]), A[1] + frac * (C[1] - A[1]))
    u = (math.cos(t), -math.sin(t)); n = (-math.sin(t), -math.cos(t)); s = 30
    blk = [P, (P[0] + s * u[0], P[1] + s * u[1]), (P[0] + s * u[0] + s * n[0], P[1] + s * u[1] + s * n[1]), (P[0] + s * n[0], P[1] + s * n[1])]
    cx = sum(p[0] for p in blk) / 4; cy = sum(p[1] for p in blk) / 4
    items = [{"poly": [A, B, C], "closed": True, "fill": "soft"},
             {"poly": [[r(x), r(y)] for x, y in blk], "closed": True, "fill": "soft", "accent": True},
             {"text": block, "at": [r(cx + 30 * n[0] - 4), r(cy + 30 * n[1] - 2)], "anchor": "end"},
             {"text": f"{deg}°", "at": [A[0] + 34, A[1] - 6]}]
    L = 42
    for kind, label in arrows or []:
        if kind == "up-slope": d = u
        elif kind == "down-slope": d = (-u[0], -u[1])
        elif kind == "horizontal-in": d = (1, 0)
        elif kind == "weight": d = (0, 1)
        elif kind == "normal": d = n
        start = (cx, cy) if kind != "horizontal-in" else (cx - L - 14, cy)
        if kind == "horizontal-in":
            items.append({"line": [r(start[0]), r(start[1]), r(cx - 14), r(cy)], "arrow": True})
            items.append({"text": label, "at": [r(start[0] - 2), r(cy - 6)], "anchor": "end"})
        else:
            end = (cx + L * d[0], cy + L * d[1])
            items.append({"line": [r(cx), r(cy), r(end[0]), r(end[1])], "arrow": True})
            items.append({"text": label, "at": [r(end[0] + (6 if d[0] >= 0 else -6)), r(end[1] + (14 if d[1] > 0.5 else -4))], "anchor": "start" if d[0] >= 0 else "end"})
    items += extra or []
    return scene(alt, w, h, items)

def table_pulley(alt, top="M", hang="m", w=220, h=170):
    return scene(alt, w, h, [
        {"line": [10, 80, 150, 80]}, {"line": [20, 80, 20, 160], "thin": True}, {"line": [140, 80, 140, 160], "thin": True},
        {"poly": [[50, 52], [92, 52], [92, 80], [50, 80]], "closed": True, "fill": "soft", "accent": True}, {"text": top, "at": [71, 71], "anchor": "middle"},
        {"circle": [160, 76, 10]}, {"line": [150, 80, 152, 80], "thin": True},
        {"line": [92, 66, 160, 66], "thin": True}, {"line": [170, 76, 170, 118], "thin": True},
        {"poly": [[151, 118], [189, 118], [189, 148], [151, 148]], "closed": True, "fill": "soft", "accent": True}, {"text": hang, "at": [170, 138], "anchor": "middle"},
    ])

def atwood(alt, left="m₁", right="m₂", w=200, h=170):
    return scene(alt, w, h, [
        {"line": [50, 10, 150, 10]}, {"line": [100, 10, 100, 22], "thin": True}, {"circle": [100, 36, 14]},
        {"line": [86, 36, 86, 100], "thin": True}, {"poly": [[66, 100], [104, 100], [104, 136], [66, 136]], "closed": True, "fill": "soft", "accent": True}, {"text": left, "at": [85, 123], "anchor": "middle"},
        {"line": [114, 36, 114, 70], "thin": True}, {"poly": [[108, 70], [146, 70], [146, 100], [108, 100]], "closed": True, "fill": "soft", "accent": True}, {"text": right, "at": [127, 90], "anchor": "middle"},
    ])

def two_strings(alt, a_left, a_right, weight, labels=("T₁", "T₂"), w=260, h=170, ref="horizontal"):
    """Weight hanging from a ceiling by two strings at angles with the horizontal (or vertical)."""
    if ref == "vertical": a_left, a_right = 90 - a_left, 90 - a_right
    small = min(a_left, a_right)
    dy = min(80, 110 * math.tan(math.radians(small)))
    K = (130, 20 + dy)
    lx = K[0] - dy / math.tan(math.radians(a_left)); rx = K[0] + dy / math.tan(math.radians(a_right))
    return scene(alt, w, h, [
        {"line": [5, 20, 255, 20]},
        {"line": [r(lx), 20, K[0], K[1]], "accent": True}, {"text": labels[0], "at": [r((lx + K[0]) / 2 - 10), r((20 + K[1]) / 2)], "anchor": "end"},
        {"line": [r(rx), 20, K[0], K[1]], "accent": True}, {"text": labels[1], "at": [r((rx + K[0]) / 2 + 8), r((20 + K[1]) / 2)]},
        {"line": [K[0], r(K[1]), K[0], r(K[1] + 26)], "thin": True},
        {"poly": [[116, r(K[1] + 26)], [144, r(K[1] + 26)], [144, r(K[1] + 52)], [116, r(K[1] + 52)]], "closed": True, "fill": "soft"}, {"text": weight, "at": [148, r(K[1] + 45)]},
    ])

def blocks_in_contact(alt, left, right, force, w=230, h=110, push_from="left"):
    items = [{"line": [5, 90, 225, 90]},
             {"poly": [[70, 48], [122, 48], [122, 90], [70, 90]], "closed": True, "fill": "soft", "accent": True}, {"text": left, "at": [96, 74], "anchor": "middle"},
             {"poly": [[122, 48], [174, 48], [174, 90], [122, 90]], "closed": True, "fill": "soft", "accent": True}, {"text": right, "at": [148, 74], "anchor": "middle"}]
    if push_from == "left":
        items += [{"line": [20, 70, 68, 70], "arrow": True}, {"text": force, "at": [20, 62]}]
    else:
        items += [{"line": [222, 69, 176, 69], "arrow": True}, {"text": force, "at": [190, 61]}]
    return scene(alt, w, h, items)
