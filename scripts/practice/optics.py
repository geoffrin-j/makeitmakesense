"""Figure helpers for IGCSE Physics Unit 3 (Waves): wave graphs, mirrors, blocks, lenses, prisms, ripple tanks,
oscilloscope traces. Scene coordinates: x right, y down."""
import math
from bank import scene, graph, panels

def r(v): return round(v, 1)
def ang(d): return math.radians(d)


def wave(alt, lam, amp, length, xlabel="distance / m", ylabel="displacement / cm", xticks=None, yticks=None, cycles_offset=0.0):
    """Displacement against distance (or time) for a sine wave of wavelength (or period) lam and amplitude amp."""
    n = max(16, int(length / lam * 16))
    pts = [(r(length * i / n * 100) / 100, round(amp * math.sin(2 * math.pi * (length * i / n / lam + cycles_offset)), 3)) for i in range(n + 1)]
    return graph(alt, (xlabel, length, xticks), (ylabel, amp * 1.4, yticks or [-amp, 0, amp], -amp * 1.4), [{"points": pts, "smooth": True}])


def traces(alt, specs, cols=10, rows=8):
    """Oscilloscope screens side by side: specs = [(label, amplitude in divisions, waves across the screen)]."""
    ps = []
    for label, a, k in specs:
        n = 120
        pts = [(round(cols * i / n, 3), round(rows / 2 + a * math.sin(2 * math.pi * k * i / n), 3)) for i in range(n + 1)]
        g = graph(label, ("", cols, list(range(0, cols + 1, 2))), ("", rows, list(range(0, rows + 1, 2))), [{"points": pts, "smooth": True}])
        ps.append(g)
    return panels(alt, *ps)


def mirror(alt, i, ray_from="left", reflected=True, labels=None, w=240, h=150, normal=True):
    """A plane mirror along the bottom; a ray at angle of incidence i hits it at the middle."""
    P = (w / 2, h - 30); L = 100
    s, c = math.sin(ang(i)), math.cos(ang(i))
    sgn = -1 if ray_from == "left" else 1
    A = (P[0] + sgn * L * s, P[1] - L * c); B = (P[0] - sgn * L * s, P[1] - L * c)
    items = [{"poly": [(20, P[1]), (w - 20, P[1]), (w - 20, P[1] + 10), (20, P[1] + 10)], "closed": True, "fill": "hatch"},
             {"line": [20, P[1], w - 20, P[1]]},
             {"line": [r(A[0]), r(A[1]), r((A[0] + P[0]) / 2), r((A[1] + P[1]) / 2)], "arrow": True, "accent": True},
             {"line": [r((A[0] + P[0]) / 2), r((A[1] + P[1]) / 2), P[0], P[1]], "accent": True}]
    if normal: items.append({"line": [P[0], P[1], P[0], 12], "dashed": True, "thin": True})
    if reflected:
        items += [{"line": [P[0], P[1], r((B[0] + P[0]) / 2), r((B[1] + P[1]) / 2)], "arrow": True, "accent": True},
                  {"line": [r((B[0] + P[0]) / 2), r((B[1] + P[1]) / 2), r(B[0]), r(B[1])], "accent": True}]
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def boundary(alt, i, r_deg, top="air", bottom="glass", up=False, w=240, h=170, labels=None, reflected=False):
    """A ray crossing a flat boundary (middle of the figure) at angle of incidence i, refracting at r_deg.
    up=False: the ray comes from the top medium; up=True: it comes from the bottom medium."""
    P = (w / 2, h / 2); L = 75
    items = [{"poly": [(0, P[1]), (w, P[1]), (w, h), (0, h)], "closed": True, "fill": "soft"},
             {"line": [P[0], 8, P[0], h - 8], "dashed": True, "thin": True},
             {"text": top, "at": [w - 8, 18], "anchor": "end"}, {"text": bottom, "at": [w - 8, h - 8], "anchor": "end"}]
    sy = 1 if up else -1  # incident ray starts below (up) or above
    A = (P[0] - L * math.sin(ang(i)), P[1] - sy * L * math.cos(ang(i)))
    items += [{"line": [r(A[0]), r(A[1]), r((A[0] + P[0]) / 2), r((A[1] + P[1]) / 2)], "arrow": True, "accent": True},
              {"line": [r((A[0] + P[0]) / 2), r((A[1] + P[1]) / 2), P[0], P[1]], "accent": True}]
    if r_deg is not None:
        B = (P[0] + L * math.sin(ang(r_deg)), P[1] + sy * L * math.cos(ang(r_deg)))
        items += [{"line": [P[0], P[1], r((B[0] + P[0]) / 2), r((B[1] + P[1]) / 2)], "arrow": True, "accent": True},
                  {"line": [r((B[0] + P[0]) / 2), r((B[1] + P[1]) / 2), r(B[0]), r(B[1])], "accent": True}]
    if reflected:
        C = (P[0] + L * math.sin(ang(i)), P[1] - sy * L * math.cos(ang(i)))
        items += [{"line": [P[0], P[1], r((C[0] + P[0]) / 2), r((C[1] + P[1]) / 2)], "arrow": True, "thin": True},
                  {"line": [r((C[0] + P[0]) / 2), r((C[1] + P[1]) / 2), r(C[0]), r(C[1])], "thin": True}]
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def rect_block(alt, i, n=1.5, w=260, h=180, labels=None):
    """A ray passing through a rectangular glass block, entering the top face at angle i."""
    top, bot, left, right = 50, 130, 40, 220
    x0 = 100
    rr = math.degrees(math.asin(math.sin(ang(i)) / n))
    A = (x0 - 45 * math.tan(ang(i)), top - 45)
    Q = (x0 + (bot - top) * math.tan(ang(rr)), bot)
    E = (Q[0] + 45 * math.tan(ang(i)), bot + 45)
    items = [{"poly": [(left, top), (right, top), (right, bot), (left, bot)], "closed": True, "fill": "soft"},
             {"line": [x0, top - 40, x0, top + 30], "dashed": True, "thin": True},
             {"line": [r(Q[0]), bot - 30, r(Q[0]), bot + 40], "dashed": True, "thin": True},
             {"line": [r(A[0]), r(A[1]), r((A[0] + x0) / 2), r((A[1] + top) / 2)], "arrow": True, "accent": True},
             {"line": [r((A[0] + x0) / 2), r((A[1] + top) / 2), x0, top], "accent": True},
             {"line": [x0, top, r(Q[0]), r(Q[1])], "accent": True},
             {"line": [r(Q[0]), r(Q[1]), r((Q[0] + E[0]) / 2), r((Q[1] + E[1]) / 2)], "arrow": True, "accent": True},
             {"line": [r((Q[0] + E[0]) / 2), r((Q[1] + E[1]) / 2), r(E[0]), r(E[1])], "accent": True}]
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def semicircle(alt, i, outcome="refract", n=1.5, w=260, h=170, labels=None):
    """A semicircular block (flat side on top); a ray enters the curved side aimed at the centre and meets the flat
    face at angle i. outcome: 'refract' (draw refracted + weak reflected), 'critical' (grazing), 'tir'."""
    C = (130, 60); R = 90
    pts = [(r(C[0] + R * math.cos(math.pi * k / 24)), r(C[1] + R * math.sin(math.pi * k / 24))) for k in range(25)]
    items = [{"poly": pts, "closed": True, "fill": "soft"}, {"line": [C[0], 10, C[0], 160], "dashed": True, "thin": True}]
    S = (C[0] - R * math.sin(ang(i)), C[1] + R * math.cos(ang(i)))
    items += [{"line": [r(S[0] - 25 * math.sin(ang(i))), r(S[1] + 25 * math.cos(ang(i))), r((S[0] + C[0]) / 2), r((S[1] + C[1]) / 2)], "arrow": True, "accent": True},
              {"line": [r((S[0] + C[0]) / 2), r((S[1] + C[1]) / 2), C[0], C[1]], "accent": True}]
    Rf = (C[0] + 80 * math.sin(ang(i)), C[1] + 80 * math.cos(ang(i)))
    if outcome == "tir":
        items += [{"line": [C[0], C[1], r(Rf[0]), r(Rf[1])], "arrow": True, "accent": True}]
    else:
        items += [{"line": [C[0], C[1], r(Rf[0]), r(Rf[1])], "arrow": True, "thin": True}]
        if outcome == "critical":
            items.append({"line": [C[0], C[1], 250, C[1]], "arrow": True, "accent": True})
        else:
            rr = math.degrees(math.asin(min(1, n * math.sin(ang(i)))))
            items.append({"line": [C[0], C[1], r(C[0] + 70 * math.sin(ang(rr))), r(C[1] - 70 * math.cos(ang(rr)))], "arrow": True, "accent": True})
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def lens(alt, u_f=None, kind="converging", f=40, rays=None, w=320, h=170, image=None, labels=None, marks=True):
    """A thin lens at x = w/2 on a principal axis, F and 2F marked. u_f: object distance in focal lengths
    (an upright arrow). rays: list of point lists to draw (with an arrow on the first segment); image: (x_f, height_f)."""
    X, Y = w / 2, h / 2 + 15
    items = [{"line": [5, Y, w - 5, Y], "thin": True}]
    if kind == "converging":
        items += [{"line": [X, Y - 65, X, Y + 65]}, {"line": [X - 6, Y - 57, X, Y - 65]}, {"line": [X + 6, Y - 57, X, Y - 65]},
                  {"line": [X - 6, Y + 57, X, Y + 65]}, {"line": [X + 6, Y + 57, X, Y + 65]}]
    else:
        items += [{"line": [X, Y - 65, X, Y + 65]}, {"line": [X - 6, Y - 71, X, Y - 65]}, {"line": [X + 6, Y - 71, X, Y - 65]},
                  {"line": [X - 6, Y + 71, X, Y + 65]}, {"line": [X + 6, Y + 71, X, Y + 65]}]
    if marks:
        for j, t in ((-2, "2F"), (-1, "F"), (1, "F"), (2, "2F")):
            if 0 < X + j * f < w:
                items += [{"line": [X + j * f, Y - 4, X + j * f, Y + 4]}, {"text": t, "at": [X + j * f, Y + 18], "anchor": "middle", "small": True}]
    if u_f is not None:
        ox = X - u_f * f
        items += [{"line": [r(ox), Y, r(ox), Y - 30], "arrow": True, "accent": True}]
    if image is not None:
        ix, ih = X + image[0] * f, image[1] * 30
        items += [{"line": [r(ix), Y, r(ix), r(Y - ih)], "arrow": True, "dashed": image[0] < 0}]
    for path in rays or []:
        pts = [(X + px * f, Y - py * 30) for px, py in path]
        for k in range(len(pts) - 1):
            items.append({"line": [r(pts[k][0]), r(pts[k][1]), r(pts[k + 1][0]), r(pts[k + 1][1])], "arrow": k == 0, "accent": True})
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def prism(alt, labels=None, w=260, h=170, spread=True):
    """White light entering a triangular prism and dispersing; optional labels at the spectrum ends."""
    A, B, C = (130, 15), (55, 150), (205, 150)
    items = [{"poly": [A, B, C], "closed": True, "fill": "soft"},
             {"line": [5, 105, 50, 95], "arrow": True, "accent": True}, {"line": [50, 95, 92, 85], "accent": True}]
    if spread:
        for k in range(4):
            ex = (165 + k * 2, 82 + k * 4)
            items += [{"line": [92, 85, ex[0], ex[1]], "thin": True}, {"line": [ex[0], ex[1], 250, 100 + k * 16], "thin": True}]
    else:
        items += [{"line": [92, 85, 166, 84], "accent": True}, {"line": [166, 84, 250, 104], "arrow": True, "accent": True}]
    for t, at in (labels or []):
        items.append({"text": t, "at": list(at), "anchor": "middle", "small": True})
    return scene(alt, w, h, items)


def ripple_gap(alt, gap, lam, spread_full, w=260, h=150):
    """Straight wavefronts meeting a barrier with a gap; spread_full draws near-semicircular fronts after it."""
    bx, cy, hgap = 110, h / 2, gap / 2
    items = [{"line": [bx, 0, bx, r(cy - hgap)]}, {"line": [bx, r(cy + hgap), bx, h]}]
    x = 15
    while x < bx - 4:
        items.append({"line": [r(x), 10, r(x), h - 10], "accent": True}); x += lam
    d = lam
    while bx + d < w - 5:
        spread = 80 if spread_full else 18
        pts = []
        for k in range(-12, 13):
            a = math.radians(spread * k / 12)
            yc = cy - hgap if k < 0 else cy + hgap if k > 0 else cy
            pts.append((r(bx + d * math.cos(a)), r(yc + d * math.sin(a))))
        items.append({"poly": pts, "accent": True}); d += lam
    return scene(alt, w, h, items)


def spectrum(alt, cells, w=300, h=70):
    """A row of seven boxes for the EM spectrum (low to high frequency); cells = text in each (\"\" for blank)."""
    bw = (w - 20) / 7
    items = []
    for k, t in enumerate(cells):
        x = 10 + k * bw
        items += [{"poly": [(r(x), 15), (r(x + bw), 15), (r(x + bw), 50), (r(x), 50)], "closed": True}, {"text": t, "at": [r(x + bw / 2), 37], "anchor": "middle", "small": True}]
    items += [{"text": "increasing frequency →", "at": [w - 10, 66], "anchor": "end", "small": True}]
    return scene(alt, w, h, items)
