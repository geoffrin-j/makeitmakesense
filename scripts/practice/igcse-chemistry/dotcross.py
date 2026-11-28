"""Dot-and-cross and shell diagrams for IGCSE Chemistry Topic 2, as scene figures (circles and text)."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import scene

DOT, CROSS = "•", "×"


def _shell(items, cx, cy, r, marks):
    """Circle of radius r with electrons (text marks) evenly spaced, starting at the top, in pairs where possible."""
    items.append({"circle": [cx, cy, r]})
    n = len(marks)
    if not n: return
    # Pair electrons at the four compass points, as textbooks draw them.
    slots = []
    for k in range(4):
        base = -90 + 90 * k
        slots += [base - 12, base + 12]
    order = [0, 2, 4, 6, 1, 3, 5, 7] if n <= 8 else list(range(n))
    angles = [slots[i] for i in order[:n]] if n <= 8 else [-90 + 360 * i / n for i in range(n)]
    for a, mk in zip(angles, marks):
        x = cx + r * math.cos(math.radians(a)); y = cy + r * math.sin(math.radians(a))
        items.append({"text": mk, "at": [round(x, 1), round(y + 4, 1)], "anchor": "middle"})


def atom(symbol, config, alt=None, mark=DOT):
    """Full shell diagram of an atom (or ion when config sums differently): config e.g. [2, 8, 1]."""
    items = []
    cx = cy = 20 + 14 * len(config)
    items.append({"text": symbol, "at": [cx, cy + 5], "anchor": "middle"})
    for k, n in enumerate(config):
        _shell(items, cx, cy, 16 + 14 * k, [mark] * n)
    size = 2 * cx
    return scene(alt or f"A shell diagram of {symbol} with electron configuration {','.join(map(str, config))}.", size, size, items)


def ion(symbol, marks, charge, cx, cy, items, r=24):
    """An ion drawn with its outer shell, square brackets and the charge."""
    items.append({"text": symbol, "at": [cx, cy + 5], "anchor": "middle"})
    _shell(items, cx, cy, r, marks)
    b = r + 9
    for side in (-1, 1):
        x = cx + side * b
        items.append({"line": [x, cy - b, x, cy + b], "thin": True})
        items.append({"line": [x, cy - b, x - side * 6, cy - b], "thin": True})
        items.append({"line": [x, cy + b, x - side * 6, cy + b], "thin": True})
    items.append({"text": charge, "at": [cx + b + 4, cy - b + 4], "anchor": "start"})


def ionic(alt, *ions_):
    """ions_: (symbol, marks, charge). Drawn left to right."""
    items, x = [], 45
    for sym, marks, charge in ions_:
        ion(sym, marks, charge, x, 50, items)
        x += 95
    return scene(alt, x - 30, 100, items)


def molecule(alt, atoms, bonds, w=200, h=140, r=24):
    """atoms: (symbol, x, y, outer electrons, mark); bonds: (i, j, order). Outer shells only."""
    items = []
    used = {i: [] for i in range(len(atoms))}
    shared = {i: 0 for i in range(len(atoms))}
    for i, j, order in bonds:
        (_, x1, y1, _, m1), (_, x2, y2, _, m2) = atoms[i], atoms[j]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); px, py = -dy / L, dx / L
        for k in range(2 * order):
            t = (k - (2 * order - 1) / 2) * 7
            items.append({"text": m1 if k % 2 == 0 else m2, "at": [round(mx + px * t, 1), round(my + py * t + 4, 1)], "anchor": "middle"})
        used[i].append(math.degrees(math.atan2(dy, dx))); used[j].append(math.degrees(math.atan2(-dy, -dx)))
        shared[i] += order; shared[j] += order
    for i, (sym, x, y, outer, mk) in enumerate(atoms):
        items.append({"circle": [x, y, r]})
        items.append({"text": sym, "at": [x, y + 5], "anchor": "middle"})
        lone = outer - shared[i]
        cands = sorted([-90, 0, 90, 180, -45, 45, 135, -135], key=lambda a: -min([abs(((a - u + 180) % 360) - 180) for u in used[i]] or [999]))
        pairs = [2] * (lone // 2) + ([1] if lone % 2 else [])
        for a, n in zip(cands, pairs):
            for s in ([-10, 10] if n == 2 else [0]):
                ang = math.radians(a + s)
                items.append({"text": mk, "at": [round(x + r * math.cos(ang), 1), round(y + r * math.sin(ang) + 4, 1)], "anchor": "middle"})
    return scene(alt, w, h, items)


# Common molecules (outer shells only). Atom 0 uses crosses, the others dots, unless stated.
def H2(): return molecule("Dot-and-cross diagram of a hydrogen molecule, H₂: two overlapping circles sharing one pair of electrons (one dot and one cross).", [("H", 80, 70, 1, CROSS), ("H", 118, 70, 1, DOT)], [(0, 1, 1)])
def Cl2(): return molecule("Dot-and-cross diagram of a chlorine molecule, Cl₂: two overlapping outer shells sharing one pair of electrons; each Cl also has three lone pairs (6 non-bonding electrons).", [("Cl", 80, 70, 7, CROSS), ("Cl", 118, 70, 7, DOT)], [(0, 1, 1)])
def HCl(): return molecule("Dot-and-cross diagram of hydrogen chloride, HCl: H and Cl share one pair of electrons; Cl has three lone pairs.", [("Cl", 85, 70, 7, CROSS), ("H", 123, 70, 1, DOT)], [(0, 1, 1)])
def H2O(): return molecule("Dot-and-cross diagram of water, H₂O: O in the centre shares one pair with each of two H atoms and has two lone pairs.", [("O", 100, 70, 6, CROSS), ("H", 62, 70, 1, DOT), ("H", 138, 70, 1, DOT)], [(0, 1, 1), (0, 2, 1)])
def CH4(): return molecule("Dot-and-cross diagram of methane, CH₄: C in the centre shares one pair with each of four H atoms; no lone pairs.", [("C", 100, 75, 4, CROSS), ("H", 62, 75, 1, DOT), ("H", 138, 75, 1, DOT), ("H", 100, 37, 1, DOT), ("H", 100, 113, 1, DOT)], [(0, 1, 1), (0, 2, 1), (0, 3, 1), (0, 4, 1)], h=150)
def NH3(): return molecule("Dot-and-cross diagram of ammonia, NH₃: N in the centre shares one pair with each of three H atoms and has one lone pair.", [("N", 100, 70, 5, CROSS), ("H", 62, 70, 1, DOT), ("H", 138, 70, 1, DOT), ("H", 100, 108, 1, DOT)], [(0, 1, 1), (0, 2, 1), (0, 3, 1)])
def O2(): return molecule("Dot-and-cross diagram of an oxygen molecule, O₂: two O atoms share two pairs of electrons (a double bond); each has two lone pairs.", [("O", 80, 70, 6, CROSS), ("O", 118, 70, 6, DOT)], [(0, 1, 2)])
def N2(): return molecule("Dot-and-cross diagram of a nitrogen molecule, N₂: two N atoms share three pairs of electrons (a triple bond); each has one lone pair.", [("N", 80, 70, 5, CROSS), ("N", 118, 70, 5, DOT)], [(0, 1, 3)])
def CO2(): return molecule("Dot-and-cross diagram of carbon dioxide, CO₂: C in the centre shares two pairs with each O atom (two double bonds); each O has two lone pairs.", [("C", 100, 70, 4, CROSS), ("O", 62, 70, 6, DOT), ("O", 138, 70, 6, DOT)], [(0, 1, 2), (0, 2, 2)])
def C2H4(): return molecule("Dot-and-cross diagram of ethene, C₂H₄: the two C atoms share two pairs (a double bond) and each C shares one pair with each of two H atoms.", [("C", 82, 75, 4, CROSS), ("C", 120, 75, 4, DOT), ("H", 60, 44, 1, DOT), ("H", 60, 106, 1, DOT), ("H", 142, 44, 1, CROSS), ("H", 142, 106, 1, CROSS)], [(0, 1, 2), (0, 2, 1), (0, 3, 1), (1, 4, 1), (1, 5, 1)], w=210, h=150)
def CH3OH(): return molecule("Dot-and-cross diagram of methanol, CH₃OH: C shares one pair with each of three H atoms and one with O; O shares one pair with C and one with H, and has two lone pairs.", [("C", 82, 75, 4, CROSS), ("O", 120, 75, 6, DOT), ("H", 82, 37, 1, DOT), ("H", 82, 113, 1, DOT), ("H", 44, 75, 1, DOT), ("H", 158, 75, 1, CROSS)], [(0, 1, 1), (0, 2, 1), (0, 3, 1), (0, 4, 1), (1, 5, 1)], w=210, h=150)


def NaCl(): return ionic("Dot-and-cross diagram of sodium chloride: [Na]⁺ with a full outer shell of 8 dots, and [Cl]⁻ with a full outer shell of 7 crosses and 1 dot (the electron gained from sodium).",
                         ("Na", [DOT] * 8, "+"), ("Cl", [CROSS] * 7 + [DOT], "−"))
def MgO(): return ionic("Dot-and-cross diagram of magnesium oxide: [Mg]²⁺ with a full outer shell of 8 dots, and [O]²⁻ with 6 crosses and 2 dots (two electrons gained from magnesium).",
                        ("Mg", [DOT] * 8, "2+"), ("O", [CROSS] * 6 + [DOT] * 2, "2−"))
