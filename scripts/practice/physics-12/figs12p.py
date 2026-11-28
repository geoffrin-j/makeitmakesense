"""Graph and diagram figures for the Class 12 Physics banks. Each chapter script calls apply(chapter, QS) before build().
Figures are attached to existing items (same form, level and topic), so the bank counts don't change."""
import math
from bank import graph, panels, scene, opts
from circuits import loop, parallel, bar_magnet, _sym
from optics import prism, spectrum


def r(v, d=3): return round(v, d)


def _find(qs, name):
    for q in qs:
        if q["id"].endswith(".p-" + name): return q
    raise KeyError(name)


def figq(qs, name, figure, prefix=None, question=None):
    q = _find(qs, name); q["figure"] = figure
    if question: q["question"] = question
    elif prefix: q["question"] = prefix + " " + q["question"]


def figp(qs, name, figure, sentence):
    q = _find(qs, name); q["figure"] = figure
    q["passage"] = q["passage"].rstrip() + " " + sentence


def remcq(qs, name, figure, question, options):
    q = _find(qs, name); assert q["kind"] == "mcq", name
    q["figure"] = figure; q["question"] = question; q["options"] = opts(options)


def sine(peak, period, tmax, n=81, phase=0.0, f=None):
    return [[r(tmax * k / (n - 1), 3), r((f or math.sin)(2 * math.pi * tmax * k / (n - 1) / period + phase) * peak, 3)] for k in range(n)]


def dots(points):
    return [((x, y), "", {"dot": True}) for x, y in points]


# ---------------- Alternating current ----------------
def ac(QS):
    figq(QS, "rms", graph("Graph of voltage (V) against time (ms): a sine wave between +311 V and −311 V, repeating every 20 ms, drawn from 0 to 40 ms.",
                          ("t (ms)", 40, [0, 10, 20, 30, 40]), ("V (V)", 350, [-311, 0, 311], -350), [{"points": sine(311, 20, 40), "smooth": True}]),
         "The figure shows an AC voltage.")
    figq(QS, "square", graph("Graph of current (A) against time (ms): 2 A from 0 to 10 ms, zero from 10 to 20 ms, then the same again from 20 to 40 ms.",
                             ("t (ms)", 40, [0, 10, 20, 30, 40]), ("i (A)", 2.5, [0, 1, 2]),
                             [[[0, 2], [10, 2], [10, 0], [20, 0], [20, 2], [30, 2], [30, 0], [40, 0]]]),
         "The figure shows the current.")
    O = (40, 145)
    figq(QS, "add", scene("Phasor diagram: a 5 V phasor drawn to the right from the origin and a 12 V phasor drawn straight up from it, at 90°. "
                          "A dashed arrow from the origin to the corner of the rectangle they make shows their sum.", 220, 165, [
        {"line": [*O, 90, 145], "arrow": True, "accent": True}, {"line": [*O, 40, 25], "arrow": True, "accent": True},
        {"line": [*O, 90, 25], "arrow": True, "dashed": True}, {"line": [90, 145, 90, 25], "thin": True}, {"line": [40, 25, 90, 25], "thin": True},
        {"text": "5 V", "at": [65, 162], "anchor": "middle"}, {"text": "12 V", "at": [34, 85], "anchor": "end"},
        {"text": "sum", "at": [96, 70]}]), "The figure shows their phasors.")
    pts = [[w, r(10 / math.sqrt(100 + (0.2 * w - 1 / (20e-6 * w)) ** 2))] for w in range(150, 1001, 25)]
    figp(QS, "experiment-d", graph("Graph of rms current (A) against angular frequency ω (rad s⁻¹) from 150 to 1000: a sharp peak of 1.0 A at ω = 500 rad s⁻¹, falling to below 0.2 A on either side.",
                                   ("ω (rad s⁻¹)", 1000, [250, 500, 750, 1000], 150), ("I (A)", 1.1, [0.5, 1.0]), [{"points": pts, "smooth": True}]),
         "The figure shows how the rms current varies with the angular frequency ω.")


# ---------------- Atoms ----------------
def levels(alt, ns, ymin=-14.5):
    lines, labels = [], []
    for n in ns:
        E = -13.6 / n / n
        lines.append([[0.15, r(E, 2)], [0.85, r(E, 2)]])
        labels.append(((0.87, r(E, 2) - 0.3), f"n = {n}"))
    lines.append({"points": [[0.15, 0], [0.85, 0]], "dashed": True}); labels.append(((0.87, 0.6), "n = ∞"))
    return graph(alt, ("", 1.25, None), ("E (eV)", 1.5, [-13.6, -3.4, 0], ymin), lines, labels=labels)


def atoms(QS):
    figp(QS, "case-levels", levels("Energy-level diagram for hydrogen: horizontal lines at −13.6 eV (n = 1), −3.4 eV (n = 2) and −1.51 eV (n = 3), and a dashed line at 0 eV (n = ∞), with the levels crowding together towards the top.", [1, 2, 3]),
         "The figure shows the lowest levels.")
    figp(QS, "case-transitions", levels("Energy-level diagram for hydrogen: horizontal lines at −13.6 eV (n = 1), −3.4 eV (n = 2) and −1.51 eV (n = 3), and a dashed line at 0 eV (n = ∞).", [1, 2, 3]),
         "The figure shows the levels involved.")
    ls = [656, 486, 434, 410]
    figp(QS, "case-visible", graph("Line spectrum along a wavelength axis from 380 to 700 nm: four bright lines at 410, 434, 486 and 656 nm, closer together towards the short-wavelength end.",
                                   ("λ (nm)", 700, [400, 500, 600, 700], 380), ("", 1.45, None),
                                   [[[l, 0], [l, 1]] for l in ls], labels=[((l - 6, 1.08 + (0.18 if l == 410 else 0)), str(l)) for l in ls]),
         "The figure shows the lines.")
    pts = [[a, r(math.log10(1 / math.sin(math.radians(a) / 2) ** 4), 2)] for a in range(10, 181, 5)]
    figp(QS, "case-geiger", graph("Graph of log₁₀ of the count rate (relative to the count at 180°) against scattering angle from 10° to 180°: about 4.2 at 10°, falling steeply to about 1 at 60° and slowly to 0 at 180°.",
                                  ("θ (°)", 180, [0, 30, 60, 90, 120, 150, 180]), ("log₁₀ count", 4.5, [0, 1, 2, 3, 4]), [{"points": pts, "smooth": True}]),
         "The figure shows how the count (on a log scale) fell as the scattering angle grew.")


# ---------------- Current electricity ----------------
def current(QS):
    figp(QS, "torch-e", loop("Circuit: a cell (emf 1.5 V, internal resistance 0.3 Ω) on the top wire and a bulb of 2.7 Ω on the bottom wire, in a single loop.",
                             top=[("cell", "1.5 V, 0.3 Ω")], bottom=[("lamp", "2.7 Ω")]), "The figure shows the circuit.")
    figp(QS, "lamp-m", loop("Circuit: four cells in series along the top wire, all facing the same way, and a 5 Ω lamp on the bottom wire.",
                            top=["cell"] * 4, bottom=[("lamp", "5 Ω")], w=300), "The figure shows the series arrangement with the lamp.")
    figp(QS, "car-d", parallel("Circuit: the alternator (14 V, 0.1 Ω) and the battery (12 V, 0.05 Ω) on two parallel branches between two rails, positive terminals on the same side, "
                               "and the headlamps (1 Ω) on the bottom wire across the rails.",
                               [("lamp", "headlamps 1 Ω")], [[("cell", "alternator 14 V, 0.1 Ω")], [("cell", "battery 12 V, 0.05 Ω")]], gap=56),
         "The figure shows the circuit.")
    figq(QS, "alpha", graph("Graph of resistance (Ω) against temperature (°C): a straight line from 10 Ω at 0 °C to 12 Ω at 100 °C.",
                            ("T (°C)", 100, [0, 25, 50, 75, 100]), ("R (Ω)", 12.5, [10, 11, 12], 9), [[[0, 10], [100, 12]]]),
         question="The figure shows how a wire's resistance changes with temperature. Its temperature coefficient of resistance is")


# ---------------- Dual nature ----------------
def dual(QS):
    figp(QS, "case-millikan", graph("Graph of stopping potential V₀ (V) against frequency ν (10¹⁴ Hz): a straight line starting on the ν axis at 5.0 and rising to about 2.1 V at 10.",
                                    ("ν (10¹⁴ Hz)", 10, [0, 2, 4, 6, 8, 10]), ("V₀ (V)", 2.5, [0, 1, 2]), [[[5, 0], [10, 2.07]]]),
         "The figure shows the line.")
    data = [(6, 0.48), (7, 0.90), (8, 1.31), (9, 1.72)]
    figp(QS, "case-data", graph("The student's four points plotted as V₀ (V) against ν (10¹⁴ Hz), with a straight line through them: (6.0, 0.48), (7.0, 0.90), (8.0, 1.31), (9.0, 1.72).",
                                ("ν (10¹⁴ Hz)", 10, [4, 6, 8, 10], 4), ("V₀ (V)", 2, [0, 0.5, 1.0, 1.5, 2.0]),
                                [[[4.85, 0], [9.5, 1.93]]], labels=dots(data)),
         "The figure shows her results.")
    def pc(sat):
        return [[v, r(sat * min(1, (v + 1) / 1.6) ** 0.6 if v > -1 else 0)] for v in [-1.5, -1.25, -1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 1, 1.5, 2, 3]]
    figp(QS, "case-photocell", graph("Graph of photocurrent against collector potential for dim and bright light of the same frequency. Both curves are zero below the same negative potential, "
                                     "rise and then level off; the bright-light curve levels off at about twice the current of the dim one.",
                                     ("collector potential", 3, None, -1.5), ("current", 2.3, None),
                                     [{"points": pc(1), "smooth": True}, {"points": pc(2), "smooth": True, "accent": True}],
                                     labels=[((2, 1.12), "dim"), ((2, 2.12), "bright")]),
         "The figure shows the two curves.")


# ---------------- Electric charges and fields ----------------
def charges(QS):
    xs = [k / 20 for k in range(1, 21)]
    p = lambda f: [[x, r(min(1, f(x)))] for x in xs]
    remcq(QS, "wire", panels("Four graphs of field E against 1/r. (a) A straight line through the origin. (b) A curve through the origin bending upwards, steeper and steeper. "
                             "(c) A horizontal line. (d) A curve that stays flat near the origin and then shoots up steeply.",
                             graph("", ("1/r", 1, None), ("E", 1, None), [[[0, 0], [1, 0.9]]]),
                             graph("", ("1/r", 1, None), ("E", 1, None), [{"points": p(lambda x: 0.9 * x * x), "smooth": True}]),
                             graph("", ("1/r", 1, None), ("E", 1, None), [[[0, 0.5], [1, 0.5]]]),
                             graph("", ("1/r", 1, None), ("E", 1, None), [{"points": p(lambda x: 0.9 * x ** 3), "smooth": True}])),
          "Each graph plots field E against 1/r. Which one is for a long straight uniformly charged wire?", [
              ("(a)", True, "E = λ/2πε₀r, so E is proportional to 1/r: a straight line through the origin."),
              ("(b)", False, "E ∝ (1/r)² is a point charge."),
              ("(c)", False, "A field independent of r is an infinite sheet."),
              ("(d)", False, "E ∝ (1/r)³ is a dipole far away."),
          ])
    R = 0.3
    out = lambda r0: [[x, r(min(1, 0.09 * 0.9 / x / x))] for x in [r0 + k * (1 - r0) / 20 for k in range(21)]]
    remcq(QS, "inside", panels("Four graphs of field E against distance r from the centre of a sphere of radius R (marked). (a) Zero inside, jumping to a maximum at R and then falling. "
                               "(b) Rising in a straight line inside, then falling outside. (c) Constant inside, then falling outside. (d) Very large near the centre and falling all the way out.",
                               graph("", ("r", 1, None), ("E", 1, None), [[[0, 0], [R, 0]], [[R, 0], [R, 0.9]], {"points": out(R), "smooth": True}], labels=[((R, -0.1), "R")]),
                               graph("", ("r", 1, None), ("E", 1, None), [[[0, 0], [R, 0.9]], {"points": out(R), "smooth": True}], labels=[((R, -0.1), "R")]),
                               graph("", ("r", 1, None), ("E", 1, None), [[[0, 0.9], [R, 0.9]], {"points": out(R), "smooth": True}], labels=[((R, -0.1), "R")]),
                               graph("", ("r", 1, None), ("E", 1, None), [{"points": out(0.1), "smooth": True}], labels=[((R, -0.1), "R")])),
          "Which graph shows how the electric field varies with distance r from the centre of a uniformly charged thin spherical shell of radius R?", [
              ("(a)", True, "Inside the shell E = 0; just outside it is kq/R², then falls as 1/r²."),
              ("(b)", False, "A field rising linearly inside is a uniformly charged solid sphere."),
              ("(c)", False, "The field inside the shell is zero, not constant and non-zero."),
              ("(d)", False, "That is a point charge; a shell has no field inside."),
          ])
    figp(QS, "case-spheres", scene("Two small spheres 20 cm apart: the left one carries +4 μC and the right one +1 μC.", 260, 110, [
        {"circle": [60, 50, 16], "fill": "soft"}, {"circle": [200, 50, 12], "fill": "soft"},
        {"text": "+4 μC", "at": [60, 22], "anchor": "middle"}, {"text": "+1 μC", "at": [200, 26], "anchor": "middle"},
        {"line": [60, 88, 200, 88], "arrow": True, "thin": True}, {"line": [200, 88, 60, 88], "arrow": True, "thin": True},
        {"text": "20 cm", "at": [130, 104], "anchor": "middle"}]), "The figure shows the arrangement.")
    A, B, C = (50, 170), (230, 170), (140, 14)
    figp(QS, "case-triangle", scene("Equilateral triangle of side 30 cm: A (+2 μC) at bottom left, B (−2 μC) at bottom right and C (+1 μC) at the top.", 280, 200, [
        {"poly": [A, B, C], "closed": True}, *[{"circle": [*P, 5], "fill": "solid"} for P in (A, B, C)],
        {"text": "A +2 μC", "at": [44, 192], "anchor": "start"}, {"text": "B −2 μC", "at": [236, 192], "anchor": "end"},
        {"text": "C +1 μC", "at": [152, 20]}, {"text": "30 cm", "at": [140, 162], "anchor": "middle"}]), "The figure shows the triangle.")


# ---------------- EM waves ----------------
def emwaves(QS):
    figp(QS, "case-hospital", spectrum("The electromagnetic spectrum as seven boxes in order of increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.",
                                       ["radio", "micro", "IR", "light", "UV", "X-ray", "γ"]),
         "The figure shows the electromagnetic spectrum in order of frequency.")
    figp(QS, "case-wave", graph("Graph of the electric field E (V m⁻¹) against z (m) at t = 0: a sine wave of amplitude 24 V m⁻¹ that repeats every 0.10 m, drawn from 0 to 0.20 m.",
                                ("z (m)", 0.2, [0, 0.05, 0.1, 0.15, 0.2]), ("E (V m⁻¹)", 30, [-24, 0, 24], -30), [{"points": sine(24, 0.1, 0.2), "smooth": True}]),
         "The figure shows E along the z axis at t = 0.")


# ---------------- Electromagnetic induction ----------------
def induction(QS):
    figp(QS, "graph-m", graph("Graph of flux per turn (Wb) against time (s): rising in a straight line from 0 to 0.03 Wb between 0 and 0.1 s, constant until 0.2 s, then falling in a straight line to zero at 0.25 s.",
                              ("t (s)", 0.3, [0, 0.1, 0.2, 0.3]), ("Φ (Wb)", 0.035, [0, 0.01, 0.02, 0.03]), [[[0, 0], [0.1, 0.03], [0.2, 0.03], [0.25, 0]]]),
         "The figure shows the flux.")
    figp(QS, "position-d", graph("Graph of emf (V) against time (ms): a sine wave between +157 V and −157 V, repeating every 20 ms, drawn from 0 to 40 ms.",
                                 ("t (ms)", 40, [0, 10, 20, 30, 40]), ("ε (V)", 180, [-157, 0, 157], -180), [{"points": sine(157, 20, 40), "smooth": True}]),
         "The figure shows the emf over two turns of the coil.")
    dots_b = [{"circle": [x, y, 2], "fill": "solid"} for x in range(70, 251, 30) for y in (35, 75, 115)]
    figp(QS, "rails-e", scene("Seen from above: two horizontal rails 25 cm apart joined at the left end by a 0.5 Ω resistor. A rod lies across the rails and moves to the right at 3 m s⁻¹. "
                              "Dots show the magnetic field of 0.4 T, vertical (out of the page).", 280, 150, [
        {"line": [30, 20, 265, 20]}, {"line": [30, 130, 265, 130]}, {"line": [30, 20, 30, 60]}, {"line": [30, 90, 30, 130]},
        {"poly": [(24, 60), (36, 60), (36, 90), (24, 90)], "closed": True}, {"text": "0.5 Ω", "at": [42, 80]},
        {"line": [170, 14, 170, 136], "accent": True}, {"line": [176, 75, 222, 75], "arrow": True, "accent": True},
        {"text": "3 m/s", "at": [200, 12], "anchor": "middle", "small": True}, {"text": "25 cm", "at": [160, 148], "anchor": "end", "small": True},
        *dots_b]), "The figure shows the set-up from above; the dots show the field, pointing up out of the page.")


# ---------------- Magnetism and matter ----------------
def magnetism(QS):
    figp(QS, "filings-m", bar_magnet("A bar magnet, N on the right, with curved field lines running from the N pole round to the S pole outside the magnet."),
         "The figure shows the field lines outside the magnet.")
    figq(QS, "inside", bar_magnet("A bar magnet, N on the right, with field lines drawn only outside it, running from the N pole round to the S pole."),
         "The figure shows a bar magnet's field lines outside it.")
    # No hysteresis figure: hysteresis is not in the rationalised Chapter 5.


# ---------------- Moving charges and magnetism ----------------
def moving(QS):
    xs = [{"line": [x - 4, y - 4, x + 4, y + 4], "thin": True} for x in range(110, 261, 30) for y in range(25, 146, 30)]
    xs += [{"line": [x - 4, y + 4, x + 4, y - 4], "thin": True} for x in range(110, 261, 30) for y in range(25, 146, 30)]
    figp(QS, "beam-e", scene("An electron beam travelling to the right enters a region of uniform magnetic field (crosses: into the page) at right angles to the field.", 280, 170, [
        {"poly": [(92, 8), (272, 8), (272, 162), (92, 162)], "closed": True, "dashed": True}, *xs,
        {"line": [10, 85, 92, 85], "arrow": True, "accent": True}, {"text": "e⁻ beam", "at": [12, 76], "small": True},
        {"text": "B into page", "at": [180, 160], "anchor": "middle", "small": True}]), "In the figure, the field points into the page.")
    figp(QS, "busbar-m", scene("End-on view of the two bars, 5 cm apart: the left one carries 1000 A out of the page (dot), the right one 1000 A into the page (cross).", 260, 120, [
        {"circle": [70, 55, 18]}, {"circle": [70, 55, 3], "fill": "solid"}, {"circle": [190, 55, 18]},
        {"line": [180, 45, 200, 65]}, {"line": [180, 65, 200, 45]},
        {"text": "out", "at": [70, 25], "anchor": "middle", "small": True}, {"text": "in", "at": [190, 25], "anchor": "middle", "small": True},
        {"line": [70, 95, 190, 95], "arrow": True, "thin": True}, {"line": [190, 95, 70, 95], "arrow": True, "thin": True},
        {"text": "5 cm", "at": [130, 112], "anchor": "middle"}]), "The figure shows the bars end-on.")


# ---------------- Nuclei ----------------
def nuclei(QS):
    be = [(2, 1.1), (4, 7.07), (12, 7.68), (20, 8.03), (40, 8.55), (56, 8.79), (90, 8.71), (120, 8.5), (160, 8.2), (200, 7.9), (238, 7.57)]
    figp(QS, "case-curve", graph("Graph of binding energy per nucleon (MeV) against mass number A from 0 to 240: rising steeply from about 1 MeV for A = 2 to about 8 MeV by A = 20, peaking at about 8.8 MeV near A = 56, "
                                 "then falling slowly to about 7.6 MeV at A = 238.",
                                 ("A", 240, [0, 56, 120, 180, 240]), ("B.E./A (MeV)", 9.5, [2, 4, 6, 8]), [{"points": be, "smooth": True}],
                                 labels=[((62, 7.6), "Fe-56"), ((190, 6.3), "U-238")]),
         "The figure shows the graph.")
    figp(QS, "case-electrons", graph("Graph of nuclear radius R (fm) against A^(1/3): a straight line through the origin, reaching 7.2 fm at A^(1/3) = 6.",
                                     ("A^(1/3)", 6, [0, 1, 2, 3, 4, 5, 6]), ("R (fm)", 8, [0, 2, 4, 6, 8]), [[[0, 0], [6, 7.2]]]),
         "The figure shows the straight line their results give.")


# ---------------- Potential and capacitance ----------------
def cap(x, y, label=None, vertical=False):
    if vertical:
        it = [{"line": [x - 12, y - 3, x + 12, y - 3]}, {"line": [x - 12, y + 3, x + 12, y + 3]}]
    else:
        it = [{"line": [x - 3, y - 12, x - 3, y + 12]}, {"line": [x + 3, y - 12, x + 3, y + 12]}]
    if label: it.append({"text": label, "at": [x, y + 28], "anchor": "middle", "small": True})
    return it


def potential(QS):
    L, Rr, y1, y2, y3 = 30, 250, 35, 95, 160
    items = [{"line": [L, y1, L, y3]}, {"line": [Rr, y1, Rr, y3]},
             {"line": [L, y1, 107, y1]}, {"line": [113, y1, 167, y1]}, {"line": [173, y1, Rr, y1]}, *cap(110, y1, "2 μF"), *cap(170, y1, "2 μF"),
             {"line": [L, y2, 137, y2]}, {"line": [143, y2, Rr, y2]}, *cap(140, y2, "3 μF"),
             {"line": [L, y3, 122, y3]}, {"line": [158, y3, Rr, y3]}, *_sym("battery", 140, y3),
             {"text": "10 V", "at": [140, y3 - 20], "anchor": "middle", "small": True},
             {"circle": [L, y2, 2.5], "fill": "solid"}, {"circle": [Rr, y2, 2.5], "fill": "solid"}]
    figp(QS, "mixed-m", scene("Circuit: two 2 μF capacitors in series on the top branch, a 3 μF capacitor on the middle branch in parallel with them, and a 10 V battery on the bottom wire.", 280, 185, items),
         "The figure shows the circuit.")
    items = [{"line": [20, y, 260, y], "arrow": True, "thin": True} for y in (30, 70, 110, 150)]
    items += [{"line": [x, 12, x, 168], "dashed": True, "accent": True} for x in (70, 140, 210)]
    items += [{"text": t, "at": [x, 182], "anchor": "middle", "small": True} for x, t in ((70, "V₁"), (140, "V₂"), (210, "V₃"))]
    items += [{"text": "E", "at": [266, 34], "small": True}]
    figp(QS, "surfaces-e", scene("A uniform field: parallel field lines (arrows) pointing to the right, crossed at right angles by three dashed equipotential planes labelled V₁, V₂ and V₃ from left to right.", 280, 190, items),
         "The figure shows a uniform field with three equipotentials.")
    figp(QS, "partial-d", scene("Side view of a parallel plate capacitor: two horizontal plates a distance d apart; a slab of the same area and thickness d/2 lies on the lower plate.", 280, 150, [
        {"line": [40, 20, 220, 20]}, {"line": [40, 130, 220, 130]},
        {"poly": [(40, 75), (220, 75), (220, 130), (40, 130)], "closed": True, "fill": "soft", "accent": True},
        {"text": "slab", "at": [130, 108], "anchor": "middle"},
        {"line": [244, 20, 244, 130], "arrow": True, "thin": True}, {"line": [244, 130, 244, 20], "arrow": True, "thin": True}, {"text": "d", "at": [252, 80]},
        {"line": [30, 75, 30, 130], "thin": True}, {"text": "d/2", "at": [24, 106], "anchor": "end", "small": True}]),
         "The figure shows a slab in the gap.")


# ---------------- Ray optics ----------------
def ray(QS):
    figp(QS, "case-lab", prism("A ray passing through a triangular prism at minimum deviation: inside the prism it runs parallel to the base, then bends down as it leaves.",
                               labels=[("60°", (130, 42))], spread=False), "The figure shows the ray at minimum deviation.")
    data = [(35, 42.3), (40, 39.5), (49, 38.0), (58, 39.1), (71, 44.1)]
    figp(QS, "case-data", graph("Graph of angle of deviation δ against angle of incidence i, through the five measured points: a U-shaped curve with its lowest point, about 38°, at i ≈ 49°.",
                                ("i (°)", 75, [30, 40, 50, 60, 70], 30), ("δ (°)", 46, [36, 38, 40, 42, 44, 46], 36),
                                [{"points": [list(p) for p in data], "smooth": True}], labels=dots(data)),
         "The figure plots the results.")
    zig = [(10, 80), (60, 44), (110, 116), (160, 44), (210, 116), (260, 44)]
    figp(QS, "case-fibre", scene("Side view of an optical fibre: a core between two layers of cladding. A ray zig-zags along the core, reflecting each time it meets the core–cladding boundary.", 280, 160, [
        {"poly": [(5, 20), (275, 20), (275, 140), (5, 140)], "closed": True}, {"line": [5, 44, 275, 44]}, {"line": [5, 116, 275, 116]},
        *[{"line": [*zig[k], *zig[k + 1]], "accent": True, "arrow": k == 0} for k in range(len(zig) - 1)],
        {"text": "cladding 1.45", "at": [140, 36], "anchor": "middle", "small": True}, {"text": "core 1.50", "at": [140, 84], "anchor": "middle", "small": True},
        {"text": "cladding 1.45", "at": [140, 134], "anchor": "middle", "small": True}]), "The figure shows a ray in the fibre.")


# ---------------- Semiconductors ----------------
def bands(title, gap, overlap=False):
    vb = (110, 150)
    cb = (80, 120) if overlap else (110 - gap - 40, 110 - gap)
    items = [{"poly": [(15, vb[0]), (105, vb[0]), (105, vb[1]), (15, vb[1])], "closed": True, "fill": "soft"},
             {"poly": [(15, cb[0]), (105, cb[0]), (105, cb[1]), (15, cb[1])], "closed": True, "accent": True},
             {"text": "VB", "at": [60, vb[1] - 12], "anchor": "middle", "small": True},
             {"text": "CB", "at": [60, cb[0] + 14], "anchor": "middle", "small": True},
             {"text": title, "at": [60, 168], "anchor": "middle", "small": True}]
    return scene("", 120, 175, items)


def semis(QS):
    fwd = [(0, 0), (0.5, 0.1), (0.6, 1), (0.7, 10), (0.8, 30)]
    figp(QS, "case-iv", graph("Graph of forward current (mA) against forward voltage (V) for the diode: almost zero up to about 0.6 V, 10 mA at 0.7 V and 30 mA at 0.8 V, rising steeply.",
                              ("V (V)", 0.9, [0, 0.2, 0.4, 0.6, 0.8]), ("I (mA)", 32, [0, 10, 20, 30]),
                              [{"points": [[0, 0], [0.4, 0.02], [0.5, 0.1], [0.6, 1], [0.65, 4], [0.7, 10], [0.75, 19], [0.8, 30]], "smooth": True}], labels=dots(fwd[1:])),
         "The figure plots the forward readings.")
    hump = lambda t: abs(math.sin(math.pi * t / 10))
    ripple = [[t, r(0.95 + 0.05 * math.cos(math.pi * (t % 10) / 10 * 2) if True else 0)] for t in range(0, 41)]
    figp(QS, "case-scope", panels("Two oscilloscope traces of output voltage against time over 40 ms. (a) S open: positive humps, one every 10 ms, touching zero between them. (b) S closed: a nearly steady line just below the hump height, with a small ripple.",
                                  graph("", ("t (ms)", 40, [0, 20, 40]), ("V", 1.2, None), [{"points": [[t / 2, r(hump(t / 2))] for t in range(0, 81)], "smooth": True}]),
                                  graph("", ("t (ms)", 40, [0, 20, 40]), ("V", 1.2, None), [{"points": [[t, r(1 - 0.08 * ((t % 10) / 10))] if t % 10 else [t, 1] for t in range(0, 41)]}])),
         "The figure shows the display with S open (a) and with S closed (b).")
    figp(QS, "case-materials", panels("Energy-band sketches. (a) Copper: the conduction band overlaps the valence band. (b) Silicon: a small gap between the filled valence band and the empty conduction band. "
                                      "(c) Glass: a large gap between them.",
                                      bands("copper", 0, overlap=True), bands("silicon", 15), bands("glass", 60)),
         "The figure sketches the energy bands of copper (a), silicon (b) and glass (c).")
    half = [[t / 2, r(max(0, math.sin(math.pi * t / 2 / 10)))] for t in range(0, 121)]
    figq(QS, "half-freq", graph("Graph of output voltage against time (ms) from 0 to 60 ms: a positive half-wave pulse from 0 to 10 ms, zero from 10 to 20 ms, and the same pattern repeating every 20 ms.",
                                ("t (ms)", 60, [0, 10, 20, 30, 40, 50, 60]), ("V", 1.2, None), [{"points": half, "smooth": True}]),
         question="The figure shows the output of a half-wave rectifier. The frequency of the output pulses is")


# ---------------- Wave optics ----------------
def wave(QS):
    def sinc2(y):
        a = math.pi * y / 9
        return 1.0 if abs(a) < 1e-9 else (math.sin(a) / a) ** 2
    pts = [[y / 2, r(sinc2(y / 2))] for y in range(-54, 55)]
    figp(QS, "case-diffraction", graph("Graph of intensity on the wall against distance from the centre (mm), −27 to +27 mm: a tall central maximum with its first minima at ±9 mm, and much weaker side maxima between 9 and 18 mm on each side.",
                                       ("y (mm)", 27, [-18, -9, 0, 9, 18], -27), ("I", 1.1, None), [{"points": pts, "smooth": True}]),
         "The figure shows the intensity on the wall.")
    pts = [[x / 40, r(4 * math.cos(math.pi * x / 40) ** 2)] for x in range(-40, 41)]
    figp(QS, "case-intensity-x", graph("Graph of intensity (in units of I₀) against x/β from −1 to 1: a cos² pattern with maxima of 4 at x = 0 and x = ±β, and zeros at x = ±β/2.",
                                       ("x/β", 1, [-1, -0.5, 0, 0.5, 1], -1), ("I/I₀", 4.4, [0, 1, 2, 3, 4]), [{"points": pts, "smooth": True}]),
         "The figure shows the intensity across the screen.")


APPLY = {"alternating-current": ac, "atoms": atoms, "current-electricity": current, "dual-nature": dual,
         "electric-charges-and-fields": charges, "electromagnetic-waves": emwaves, "electromagnetic-induction": induction,
         "magnetism-and-matter": magnetism, "moving-charges-and-magnetism": moving, "nuclei": nuclei,
         "potential-and-capacitance": potential, "ray-optics": ray, "semiconductor-electronics": semis, "wave-optics": wave}


def apply(chapter, QS):
    APPLY[chapter](QS)
