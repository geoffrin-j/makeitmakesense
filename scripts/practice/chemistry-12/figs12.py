"""Graph figures for Class 12 Chemistry banks, and a helper to swap a text item for a figure item."""
import math
from bank import graph, panels


def swap(qs, name, new):
    """Replace the item whose id ends with .p-<name> by `new` (same form and level keeps the bank counts)."""
    for i, q in enumerate(qs):
        if q["id"].endswith(".p-" + name):
            assert (q.get("form"), q["marks"], q["level"], q["kind"]) == (new.get("form"), new["marks"], new["level"], new["kind"]), name
            qs[i] = new
            return
    raise KeyError(name)


def r(v, d=3):
    return round(v, d)


# ---------- Solutions ----------
PA, PB = 40, 100


def vp(xb, a):
    xa = 1 - xb
    return PA * xa * math.exp(a * xb * xb) + PB * xb * math.exp(a * xa * xa)


def vp_panel(a, title):
    pts = [[r(k / 10, 2), r(vp(k / 10, a), 1)] for k in range(11)]
    return graph(title, ("x(B)", 1, [0, 0.5, 1]), ("p", 130, [40, 100]), [{"points": pts, "smooth": True}])


def deviation_panels():
    falling = graph("p(A) only", ("x(B)", 1, [0, 0.5, 1]), ("p", 130, [40, 100]), [[[0, 40], [1, 0]]])
    return panels(
        "Four graphs of vapour pressure p (y-axis, 0 to 130 kPa) against mole fraction of B (x-axis, 0 to 1), with pure A at 40 kPa and pure B at 100 kPa. "
        "(a) A straight line from 40 to 100. (b) A curve from 40 to 100 that bulges above the straight line, peaking at about 104 near x(B) = 0.8. "
        "(c) A curve from 40 to 100 that sags below the straight line, dipping to about 38 near x(B) = 0.2. (d) A straight line falling from 40 to 0.",
        vp_panel(0, "ideal"), vp_panel(1.4, "positive"), vp_panel(-1.4, "negative"), falling)


def total_line():
    return graph("Total vapour pressure of an ideal solution of A and B against mole fraction of B: a straight line from 80 kPa at x(B) = 0 to 120 kPa at x(B) = 1.",
                 ("mole fraction of B", 1, [0, 0.25, 0.5, 0.75, 1]), ("p total (kPa)", 130, [80, 90, 100, 110, 120], 70),
                 [[[0, 80], [1, 120]]])


def bp_curves():
    solvent = [[360, 0.6], [366, 0.8], [373, 1.013], [378, 1.2]]
    solution = [[x + 4, y] for x, y in solvent]
    return graph("Sketch, not to scale: vapour pressure against temperature for a pure solvent and for a solution of a non-volatile solute. The solution's curve lies below and to the right. "
                 "A dashed horizontal line at 1.013 bar meets the solvent curve at 373 K and the solution curve at 377 K.",
                 ("T (K)", 385, [360, 370, 380], 355), ("p (bar)", 1.3, [0.5, 1.0], 0.4),
                 [{"points": solvent, "smooth": True}, {"points": solution, "smooth": True, "accent": True},
                  {"points": [[355, 1.013], [385, 1.013]], "dashed": True}],
                 labels=[((357, 1.08), "1.013 bar"), ((363, 1.22), "solvent"), ((379, 0.75), "solution")])


# ---------- Electrochemistry ----------
def lam_kcl(c):
    return 149.9 - 92 * math.sqrt(c)


def lam_hac(c):
    ka = 1.8e-5
    a = (-ka + math.sqrt(ka * ka + 4 * ka * c)) / (2 * c)
    return 390.5 * a


def conductivity_panels():
    xs = [k / 100 for k in range(1, 31)]
    strong = graph("strong", ("√c", 0.3, None), ("Λm", 400, None), [[[r(x, 2), r(lam_kcl(x * x), 1)] for x in [0.02, 0.3]]])
    weak = graph("weak", ("√c", 0.3, None), ("Λm", 400, None), [{"points": [[r(x, 2), r(lam_hac(x * x), 1)] for x in xs], "smooth": True}])
    flat = graph("flat", ("√c", 0.3, None), ("Λm", 400, None), [[[0, 200], [0.3, 200]]])
    rising = graph("rising", ("√c", 0.3, None), ("Λm", 400, None), [[[0, 50], [0.3, 300]]])
    return panels("Four graphs of molar conductivity (y-axis, 0 to 400) against the square root of concentration (x-axis, 0 to 0.3). "
                  "(a) A nearly flat straight line falling gently from about 148 to 122. (b) A curve that falls very steeply near zero concentration, from about 134, and then flattens out below 20. "
                  "(c) A horizontal line. (d) A straight line rising from 50 to 300.",
                  strong, weak, flat, rising)


def kcl_line():
    pts = [[x, r(lam_kcl(x * x), 1)] for x in [0.05, 0.1, 0.15, 0.2, 0.25, 0.3]]
    return graph("Molar conductivity of a strong electrolyte against √c: measured points lie on a straight line falling from about 145 at √c = 0.05 to about 122 at √c = 0.3; "
                 "a dashed extension of the line meets the y-axis (√c = 0) at about 150 S cm² mol⁻¹.",
                 ("√c", 0.32, [0, 0.1, 0.2, 0.3]), ("Λm (S cm² mol⁻¹)", 160, [110, 130, 150], 100),
                 [{"points": pts}, {"points": [[0, 150], [0.05, r(lam_kcl(0.0025), 1)]], "dashed": True}])


def nernst_line():
    return graph("Cell potential E (y-axis, 1.00 to 1.20 V) against log Q (x-axis, −2 to +2) for a cell at 298 K: a straight line falling from 1.159 V at log Q = −2 "
                 "through 1.100 V at log Q = 0 to 1.041 V at log Q = +2.",
                 ("log Q", 2, [-2, -1, 0, 1, 2], -2), ("E (V)", 1.2, [1.04, 1.1, 1.16], 1.0),
                 [[[-2, 1.159], [2, 1.041]]])


# ---------- Kinetics ----------
def order_panels():
    zero = graph("[R] vs t", ("t", 10, None), ("[R]", 1, None), [[[0, 0.9], [9, 0.1]]])
    first = graph("[R] vs t curve", ("t", 10, None), ("[R]", 1, None), [{"points": [[t, r(0.9 * math.exp(-0.25 * t))] for t in range(11)], "smooth": True}])
    ln = graph("ln[R] vs t", ("t", 10, None), ("ln[R]", 1, None), [[[0, 0.85], [10, 0.15]]])
    rate = graph("rate vs [R]", ("[R]", 1, None), ("rate", 1, None), [[[0, 0], [1, 0.9]]])
    return panels("Four graphs. (a) Concentration [R] against time: a straight line falling from 0.9 to 0.1. (b) [R] against time: a curve that falls steeply and then levels off. "
                  "(c) ln[R] against time: a straight line falling. (d) Rate against [R]: a straight line rising from the origin.",
                  zero, first, ln, rate)


def half_life_curve():
    k = 0.693 / 8
    pts = [[t, r(40 * math.exp(-k * t), 2)] for t in range(0, 33, 2)]
    return graph("Mass of iodine-131 (mg) against time (days): a curve starting at 40 mg that falls to 20 mg at 8 days, 10 mg at 16 days, 5 mg at 24 days and 2.5 mg at 32 days. "
                 "Dashed guide lines mark 20 mg at 8 days and 10 mg at 16 days.",
                 ("t (days)", 32, [0, 8, 16, 24, 32]), ("mass (mg)", 44, [10, 20, 30, 40]),
                 [{"points": pts, "smooth": True}, {"points": [[0, 20], [8, 20], [8, 0]], "dashed": True},
                  {"points": [[0, 10], [16, 10], [16, 0]], "dashed": True}])


def arrhenius_line():
    return graph("Graph of ln k (y-axis, 4 to 8) against 1/T (x-axis, 3.0 to 3.4, in units of 10⁻³ K⁻¹): a straight line falling from ln k = 7.0 at 1/T = 3.0 × 10⁻³ K⁻¹ to ln k = 4.6 at 1/T = 3.4 × 10⁻³ K⁻¹.",
                 ("1/T (10⁻³ K⁻¹)", 3.4, [3.0, 3.1, 3.2, 3.3, 3.4], 3.0), ("ln k", 8, [5, 6, 7], 4),
                 [[[3.0, 7.0], [3.4, 4.6]]])


def mb_curves():
    def f(E, T):
        rt = 8.314e-3 * T
        return 2 * math.sqrt(E / math.pi) * rt ** -1.5 * math.exp(-E / rt)
    es = [0.01] + [k * 0.4 for k in range(1, 41)]
    t1 = [[r(e, 2), r(f(e, 300), 4)] for e in es]
    t2 = [[r(e, 2), r(f(e, 500), 4)] for e in es]
    return graph("Sketch: two curves of fraction of molecules against kinetic energy. The cold curve is tall and narrow with its peak at low energy; the warm curve is lower and flatter, "
                 "with its peak further to the right and more molecules at high energy. A vertical dashed line marks the activation energy Ea on the right.",
                 ("kinetic energy", 16, None), ("fraction", 0.22, None),
                 [{"points": t1, "smooth": True}, {"points": t2, "smooth": True, "accent": True}, {"points": [[8, 0], [8, 0.16]], "dashed": True}],
                 labels=[((2.3, 0.175), "cold"), ((4.2, 0.135), "warm"), ((8.3, 0.15), "Ea")])


def figp(qs, name, figure, sentence):
    """Attach a figure to a case and add a sentence to its passage."""
    for q in qs:
        if q["id"].endswith(".p-" + name):
            q["figure"] = figure
            q["passage"] = q["passage"].rstrip() + " " + sentence
            return
    raise KeyError(name)
