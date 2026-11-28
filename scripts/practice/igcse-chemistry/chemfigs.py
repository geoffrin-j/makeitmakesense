"""Figures for IGCSE Chemistry Unit 1: particle boxes, heating/cooling curves, diffusion set-ups."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import scene, panels, graph

W, H, RR = 110, 90, 6


def _box():
    return [{"poly": [(0, 0), (W, 0), (W, H), (0, H)], "closed": True}]


def solid_pts(spacing=12):
    return [(13 + c * spacing, H - 7 - r * spacing) for r in range(4) for c in range(8) if 13 + c * spacing <= W - 6]


LIQUID = [(8, 83), (20, 84), (32, 83), (44, 84), (57, 83), (69, 84), (81, 83), (94, 84), (104, 79),
          (14, 72), (26, 72), (38, 71), (51, 73), (63, 72), (75, 72), (88, 72), (100, 68),
          (20, 61), (33, 60), (45, 61), (58, 62), (70, 61), (82, 60), (8, 63)]
GAS = [(14, 14), (60, 12), (98, 20), (36, 42), (80, 46), (16, 76), (56, 74), (98, 80)]


def particles_scene(pts, alt):
    items = _box() + [{"circle": [x, y, RR], "fill": "soft"} for x, y in pts]
    return scene(alt, W, H, items)


def solid(alt="Particles touching, in regular rows."): return particles_scene(solid_pts(), alt)
def liquid(alt="Particles touching but in an irregular arrangement, filling the bottom of the box."): return particles_scene(LIQUID, alt)
def gas(alt="A few particles far apart, spread randomly through the whole box."): return particles_scene(GAS, alt)
def spaced_rows(alt="Particles in regular rows but with large gaps between them."): return particles_scene(solid_pts(24), alt)


def four_states(alt, *ps):
    return panels(alt, *ps)


def heating_curve(alt, pts, ymin=-30, ymax=130, xmax=None, yticks=None, xticks=None, labels=None):
    xmax = xmax or pts[-1][0]
    return graph(alt, ("time / min", xmax, xticks), ("temperature / °C", ymax, yticks, ymin), [pts], labels=labels)


def tube(alt, left="cotton wool soaked in ammonia solution", right="cotton wool soaked in concentrated hydrochloric acid", ring=None, marks=()):
    """A horizontal glass tube with cotton wool at each end; ring = fraction from the left, or None;
    marks = (fraction, letter) positions labelled under the tube."""
    L, x0, y0 = 220, 20, 40
    items = [{"poly": [(x0, y0 - 10), (x0 + L, y0 - 10), (x0 + L, y0 + 10), (x0, y0 + 10)], "closed": True},
             {"poly": [(x0 - 10, y0 - 12), (x0 + 6, y0 - 12), (x0 + 6, y0 + 12), (x0 - 10, y0 + 12)], "closed": True, "fill": "hatch"},
             {"poly": [(x0 + L - 6, y0 - 12), (x0 + L + 10, y0 - 12), (x0 + L + 10, y0 + 12), (x0 + L - 6, y0 + 12)], "closed": True, "fill": "hatch"},
             {"text": "A", "at": [x0, y0 + 30], "anchor": "middle"}, {"text": "B", "at": [x0 + L, y0 + 30], "anchor": "middle"}]
    for f, letter in marks:
        items.append({"line": [x0 + L * f, y0 + 10, x0 + L * f, y0 + 18], "thin": True})
        items.append({"text": letter, "at": [x0 + L * f, y0 + 30], "anchor": "middle"})
    if ring is not None:
        items.append({"poly": [(x0 + L * ring - 3, y0 - 10), (x0 + L * ring + 3, y0 - 10), (x0 + L * ring + 3, y0 + 10), (x0 + L * ring - 3, y0 + 10)], "closed": True, "fill": "soft", "accent": True})
        items.append({"text": "white ring", "at": [x0 + L * ring, y0 - 16], "anchor": "middle"})
    return scene(alt, 260, 80, items)


def gas_jars(alt, top="air", bottom="bromine"):
    items = [{"poly": [(40, 10), (40, 70), (100, 70), (100, 10)], "closed": False}, {"line": [36, 70, 104, 70], "thin": True},
             {"poly": [(40, 70), (40, 130), (100, 130), (100, 70)], "closed": False}, {"line": [40, 130, 100, 130]},
             {"poly": [(41, 71), (41, 129), (99, 129), (99, 71)], "closed": True, "fill": "soft"},
             {"text": top, "at": [70, 44], "anchor": "middle"}, {"text": bottom, "at": [70, 104], "anchor": "middle"}]
    return scene(alt, 140, 140, items)


def two_gases(alt, solid_pts, soft_pts):
    """A box with two kinds of gas particle: filled circles and open (soft) circles."""
    items = _box() + [{"circle": [x, y, 5], "fill": "solid"} for x, y in solid_pts] + [{"circle": [x, y, 5], "fill": "soft"} for x, y in soft_pts]
    return scene(alt, W, H, items)


LEFT = [(12, 14), (30, 40), (14, 66), (40, 78), (44, 18), (24, 54)]
RIGHT = [(70, 14), (96, 30), (66, 50), (90, 70), (74, 82), (100, 52)]
MIX_A = [(12, 14), (66, 50), (14, 66), (90, 70), (44, 18), (74, 82)]
MIX_B = [(30, 40), (70, 14), (40, 78), (96, 30), (24, 54), (100, 52)]
BOTTOM = [(14, 80), (30, 82), (46, 80), (62, 82), (78, 80), (94, 82)]
TOP = [(14, 12), (32, 14), (50, 12), (68, 14), (86, 12), (100, 26)]
