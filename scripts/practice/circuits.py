"""Circuit-diagram and magnetism figures for IGCSE Physics Unit 4 questions. Scene coordinates: x right, y down.

Components are drawn on a straight wire, along (u) and across (v) it, with u from −18 to 18.
Kinds: cell, battery, lamp, resistor, varres, fuse, switch, closed, ammeter, voltmeter, motor, ldr, thermistor,
diode, led, heater."""
import math
from bank import scene, graph

def r(v): return round(v, 1)


def _sym(kind, cx, cy, vertical=False):
    P = (lambda u, v: [r(cx + v), r(cy + u)]) if vertical else (lambda u, v: [r(cx + u), r(cy + v)])
    L = lambda u1, v1, u2, v2, **o: {"line": P(u1, v1) + P(u2, v2), **o}
    it = []
    def wires(a, b=None):
        b = a if b is None else b
        it.extend([L(-18, 0, -a, 0), L(b, 0, 18, 0)])
    if kind == "cell":
        wires(4); it += [L(-4, -14, -4, 14), L(4, -7, 4, 7), L(5, -7, 5, 7), L(3, -7, 3, 7)]
    elif kind == "battery":
        wires(10); it += [L(-10, -14, -10, 14), L(-4, -7, -4, 7), L(-3, -7, -3, 7), L(-3, 0, 3, 0, dashed=True), L(4, -14, 4, 14), L(10, -7, 10, 7), L(11, -7, 11, 7)]
    elif kind == "lamp":
        wires(9); it += [{"circle": [*P(0, 0), 9]}, L(-6.4, -6.4, 6.4, 6.4), L(-6.4, 6.4, 6.4, -6.4)]
    elif kind in ("resistor", "varres", "ldr", "thermistor", "heater"):
        wires(12)
        it.append({"poly": [P(-12, -5), P(12, -5), P(12, 5), P(-12, 5)], "closed": True})
        if kind == "varres": it.append(L(-13, 11, 13, -11, arrow=True))
        if kind == "thermistor": it += [L(-14, 10, 10, -10), L(10, -10, 16, -10)]
        if kind == "heater": it += [L(-6, -5, -6, 5), L(0, -5, 0, 5), L(6, -5, 6, 5)]
        if kind == "ldr":
            it += [{"circle": [*P(0, 0), 15]}, L(-16, -26, -7, -15, arrow=True), L(-6, -28, 3, -17, arrow=True)]
    elif kind == "fuse":
        it += [L(-18, 0, 18, 0), {"poly": [P(-12, -4), P(12, -4), P(12, 4), P(-12, 4)], "closed": True}]
    elif kind in ("switch", "closed"):
        wires(10); it += [{"circle": [*P(-10, 0), 2]}, {"circle": [*P(10, 0), 2]}]
        it.append(L(-10, 0, 10, 0) if kind == "closed" else L(-10, 0, 9, -10))
    elif kind in ("ammeter", "voltmeter", "motor"):
        wires(10); it += [{"circle": [*P(0, 0), 10]}, {"text": {"ammeter": "A", "voltmeter": "V", "motor": "M"}[kind], "at": [r(cx), r(cy + 5)], "anchor": "middle", "small": True}]
    elif kind in ("diode", "led"):
        wires(7); it += [{"poly": [P(-7, -7), P(-7, 7), P(7, 0)], "closed": True}, L(7, -7, 7, 7)]
        if kind == "led": it += [L(0, -10, 8, -20, arrow=True), L(6, -8, 14, -18, arrow=True)]
    else:
        raise ValueError(kind)
    return it


def _place(comps, a, b, fixed, vertical, items):
    """Place comps evenly between a and b along one wire at constant `fixed`; draw the wire pieces between them."""
    n = len(comps)
    xs = [a + (b - a) * (k + 1) / (n + 1) for k in range(n)]
    edges = [a] + [v for x in xs for v in (x - 18 * (1 if b > a else -1), x + 18 * (1 if b > a else -1))] + [b]
    for k in range(0, len(edges), 2):
        p, q = edges[k], edges[k + 1]
        items.append({"line": [fixed, r(p), fixed, r(q)] if vertical else [r(p), fixed, r(q), fixed]})
    for x, c in zip(xs, comps):
        kind, label, *opt = c if isinstance(c, tuple) else (c, None)
        cx, cy = (fixed, x) if vertical else (x, fixed)
        items.extend(_sym(kind, cx, cy, vertical))
        if label:
            items.append({"text": label, "at": [r(cx + 20), r(cy + 4)] if vertical else [r(cx), r(cy + 28)], "anchor": "start" if vertical else "middle", "small": True})
        if opt and opt[0].get("v") and not vertical:  # a voltmeter across this component, drawn above it
            vy = cy - 32
            items += [{"line": [r(cx - 24), cy, r(cx - 24), r(vy)]}, {"line": [r(cx - 24), r(vy), r(cx - 10), r(vy)]},
                      {"line": [r(cx + 10), r(vy), r(cx + 24), r(vy)]}, {"line": [r(cx + 24), r(vy), r(cx + 24), cy]},
                      {"circle": [r(cx), r(vy), 10]}, {"text": "V", "at": [r(cx), r(vy + 5)], "anchor": "middle", "small": True},
                      {"text": opt[0]["v"], "at": [r(cx + 14), r(vy - 12)], "anchor": "start", "small": True}]


def loop(alt, top=(), right=(), bottom=(), left=(), w=260, h=170, extra=None):
    """A single series loop. Each side lists components: kind, or (kind, label[, {"v": "V₁"}])."""
    x0, y0, x1, y1 = 25, 45, w - 25, h - 25
    items = []
    _place(list(top), x0, x1, y0, False, items)
    _place(list(bottom), x0, x1, y1, False, items)
    _place(list(left), y0, y1, x0, True, items)
    _place(list(right), y0, y1, x1, True, items)
    return scene(alt, w, h, items + (extra or []))


def parallel(alt, supply, branches, main=(), w=260, h=None, gap=48, extra=None):
    """Branches (lists of components) between two vertical rails; the supply on the bottom wire and optional
    components (e.g. a main ammeter) on the left rail below the branches."""
    n = len(branches)
    top = 45
    yb = [top + k * gap for k in range(n)]
    ybot = yb[-1] + (90 if main else 60)
    h = h or ybot + 30
    x0, x1 = 25, w - 25
    items = []
    for y, br in zip(yb, branches):
        _place(list(br), x0, x1, y, False, items)
    _place(list(supply), x0, x1, ybot, False, items)
    _place(list(main), yb[-1], ybot, x0, True, items)
    items.append({"line": [x0, top, x0, yb[-1]]})
    items.append({"line": [x1, top, x1, ybot]})
    for y in yb[:-1] + [yb[-1]]:
        items += [{"circle": [x0, y, 2.5], "fill": "solid"}, {"circle": [x1, y, 2.5], "fill": "solid"}] if y != yb[0] else []
    return scene(alt, w, h, items + (extra or []))


def iv(alt, kind, vmax=6, imax=None, labels=None):
    """Current–voltage graph for 'resistor', 'lamp' or 'diode' (both quadrants)."""
    pts = []
    for k in range(-30, 31):
        v = vmax * k / 30
        if kind == "resistor": i = v / vmax
        elif kind == "lamp": i = math.copysign(abs(v / vmax) ** 0.55, v)
        else: i = 0 if v <= 0.12 * vmax else min(1, (v - 0.12 * vmax) * 3 / vmax)
        pts.append((round(v, 3), round(i, 3)))
    return graph(alt, ("V", vmax, None, -vmax), ("I", 1.2, None, -1.2), [{"points": pts, "smooth": kind != "diode"}], labels=labels)


def _field_lines(cx, cy, a, w, h, starts=(-95, -108, -122, -140)):
    """Field lines of two poles (N at cx + a, S at cx − a), traced from the N pole; top half, then mirrored."""
    def B(x, y):
        bx = by = 0.0
        for px, q in ((cx + a, 1), (cx - a, -1)):
            dx, dy = x - px, y - cy
            r3 = (dx * dx + dy * dy) ** 1.5 or 1
            bx += q * dx / r3; by += q * dy / r3
        return bx, by
    lines = []
    for ang in starts:
        x, y = cx + a + 7 * math.cos(math.radians(ang)), cy + 7 * math.sin(math.radians(ang))
        pts = [(x, y)]
        for _ in range(900):
            bx, by = B(x, y); l = math.hypot(bx, by) or 1
            x += 2 * bx / l; y += 2 * by / l
            pts.append((x, y))
            if math.hypot(x - (cx - a), y - cy) < 7 or not (-20 < x < w + 20 and -20 < y < h + 20): break
        lines.append(pts)
    return lines


def bar_magnet(alt, w=260, h=170, left="S", right="N", points=None, lines=True):
    """A bar magnet with field lines traced from pole to pole (arrows N to S); points = [(label, (x, y))] marked with dots."""
    cx, cy, a = w / 2, h / 2, 42
    items = []
    if lines:
        flip = right != "N"
        for pts in _field_lines(cx, cy, a, w, h):
            if flip: pts = [(2 * cx - x, y) for x, y in pts]
            for mirror in (False, True):
                q = [(r(x), r(2 * cy - y if mirror else y)) for x, y in pts[::3]]
                items.append({"poly": q, "accent": True})
                k = min(range(len(q)), key=lambda i: q[i][1] if not mirror else -q[i][1])
                if 0 < k < len(q) - 1:
                    items.append({"line": [q[k][0], q[k][1], r(q[k][0] + (q[k + 1][0] - q[k][0]) * 3), r(q[k][1] + (q[k + 1][1] - q[k][1]) * 3)], "arrow": True})
        out = 1 if right == "N" else -1
        items += [{"line": [r(cx + out * (a + 8)), r(cy), r(cx + out * (w / 2 - 6)), r(cy)], "accent": True},
                  {"line": [r(cx - out * (w / 2 - 6)), r(cy), r(cx - out * (a + 8)), r(cy)], "accent": True}]
    items += [{"poly": [(r(cx - 50), r(cy - 12)), (r(cx + 50), r(cy - 12)), (r(cx + 50), r(cy + 12)), (r(cx - 50), r(cy + 12))], "closed": True, "fill": "soft"},
              {"line": [r(cx), r(cy - 12), r(cx), r(cy + 12)], "thin": True},
              {"text": left, "at": [r(cx - 25), r(cy + 6)], "anchor": "middle"}, {"text": right, "at": [r(cx + 25), r(cy + 6)], "anchor": "middle"}]
    for lab, (x, y) in points or []:
        items += [{"circle": [x, y, 3], "fill": "solid"}, {"text": lab, "at": [x + 6, y - 4]}]
    return scene(alt, w, h, items)


def poles_wire(alt, field="right", current="out", w=240, h=140, labels=None):
    """End-on view of a wire (• out of page, × into page) between two magnetic poles (N on the left if field='right')."""
    items = [{"poly": [(10, 30), (50, 30), (50, 110), (10, 110)], "closed": True, "fill": "soft"},
             {"poly": [(w - 50, 30), (w - 10, 30), (w - 10, 110), (w - 50, 110)], "closed": True, "fill": "soft"},
             {"text": "N" if field == "right" else "S", "at": [30, 76], "anchor": "middle"}, {"text": "S" if field == "right" else "N", "at": [w - 30, 76], "anchor": "middle"},
             {"circle": [w / 2, 70, 10]}]
    for y in (45, 95):
        items.append({"line": [55, y, w - 55, y] if field == "right" else [w - 55, y, 55, y], "arrow": True, "thin": True, "dashed": True})
    if current == "out": items.append({"circle": [w / 2, 70, 3], "fill": "solid"})
    else: items += [{"line": [w / 2 - 6, 64, w / 2 + 6, 76]}, {"line": [w / 2 - 6, 76, w / 2 + 6, 64]}]
    for t, at in labels or []:
        items.append({"text": t, "at": list(at), "anchor": "middle"})
    return scene(alt, w, h, items)


def transformer(alt, np_label, ns_label, vp_label="", vs_label="", w=260, h=150):
    """Two coils on a square soft-iron core with turns and voltage labels."""
    items = [{"poly": [(70, 20), (190, 20), (190, 130), (70, 130)], "closed": True, "fill": "soft"},
             {"poly": [(95, 45), (165, 45), (165, 105), (95, 105)], "closed": True}]
    for k in range(6):
        y = 32 + k * 16
        items += [{"line": [60, y, 95, y + 6]}, {"line": [165, y, 200, y + 6]}]
    items += [{"text": np_label, "at": [55, 145], "anchor": "middle", "small": True}, {"text": ns_label, "at": [205, 145], "anchor": "middle", "small": True},
              {"text": vp_label, "at": [30, 80], "anchor": "middle", "small": True}, {"text": vs_label, "at": [232, 80], "anchor": "middle", "small": True}]
    return scene(alt, w, h, items)


def emf_time(alt, periods=2, peak=1.0, tmax=0.04, labels=None):
    """An a.c. e.m.f.–time graph (sine) with the given number of cycles over tmax seconds."""
    n = 96
    pts = [(round(tmax * k / n, 5), round(peak * math.sin(2 * math.pi * periods * k / n), 4)) for k in range(n + 1)]
    return graph(alt, ("time / s", tmax, None), ("e.m.f. / V", peak * 1.3, [-peak, 0, peak], -peak * 1.3), [{"points": pts, "smooth": True}], labels=labels)
