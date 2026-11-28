"""Class 12 Physics, Chapter 3 Current Electricity: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/physics-12/current_electricity.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

EC, OL, DV, LM, RS, TR = "electric-current", "ohms-law", "drift-velocity", "ohm-limits", "resistivity", "temperature-resistivity"
PW, EM, CC, KR, WB = "electric-power", "emf-internal", "cell-combinations", "kirchhoff", "wheatstone"
e, me = 1.6e-19, 9.1e-31


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def par(*rs): return 1 / sum(1 / r for r in rs)


def node(branches, load):
    """Common terminal voltage of parallel (emf, r) branches feeding a load resistor."""
    return sum(E / r for E, r in branches) / (sum(1 / r for _, r in branches) + 1 / load)


def check():
    # easy
    assert near(1.1e-6 * 2 / 0.5e-6, 4.4) and near(2.2 / 4.4, 0.5)
    assert near(5e18 * e, 0.8) and near(0.8 * 60, 48)
    assert near(2 / 4, 0.5) and near(2 - 0.5 * 0.5, 1.75)
    assert near(60 / 230, 0.261) and near(230 ** 2 / 60, 881.7) and near(60 * 5 / 1000, 0.3)
    assert near(4.5 / (3.6 + 0.9), 1) and near(1 * 3.6, 3.6)
    assert near(4 * 6 / 2, 12)
    assert near(5 * 2, 10) and near(2 * 3600, 7200) and near(14400 / 7200, 2) and near(2 / e, 1.25e19)
    assert near(2000 / 230, 8.7) and near(230 ** 2 / 2000, 26.45) and near(2 * 1.5, 3)
    assert near(1.5 / 3, 0.5) and near(1.5 - 0.5 * 0.3, 1.35) and near(0.5 ** 2 * 2.7, 0.675) and near(1.5 / 0.3, 5)
    # average
    assert near((12 - 10) / (10 * 100), 2e-3)
    assert near(2e-4 / 0.05, 4e-3) and near(4e-3 * me / e, 2.275e-14)
    assert near((6 - 2) / (1 + 1 + 2), 1) and near(6 - 1, 5)
    V = node([(8, 2), (4, 4)], 4)
    assert near(V, 5) and near((8 - V) / 2, 1.5) and near((4 - V) / 4, -0.25) and near(V / 4, 1.25)
    assert near(52 / 50 - 1, 200 * 2e-4) and near(27 + 200, 227)
    assert near((2.5 - 2.0) / (1 - 0.5), 1) and near(2.5 + 0.5 * 1, 3) and near(3 / 1, 3)
    assert near(par(30, 90), 22.5) and near(9 / 22.5, 0.4)
    assert near(2e5 / 2e4, 10) and near(10 ** 2 * 4, 400) and near(100 ** 2 * 4, 4e4)
    vd = 3.4 / (8.5e28 * e * 2e-6)
    assert near(vd, 1.25e-4) and near(1 / vd, 8000)
    assert near(6 / (5 + 1), 1) and near(0.25 / 4, 0.0625)
    assert near(100 * (1 + 3.9e-3 * 100), 139) and near((119.5 / 100 - 1) / 3.9e-3, 50)
    V = node([(10, 2), (5, 1)], 2)
    assert near(V, 5) and near((10 - V) / 2, 2.5) and abs(5 - V) < 1e-9
    # difficult
    assert near(par(20, 20), 10)
    assert near(3 * 3 * 10, 90)
    assert near((18 - 12) / 3, 2) and near(12 + 2 * 0.5, 13)
    assert near(par(40, 40), 20)
    assert near(1000 * (200 / 220) ** 2, 826)
    V = node([(6, 1), (4, 2)], 4)
    assert near(V, 4.571) and near((6 - V) / 1, 1.429) and near((4 - V) / 2, -0.286)
    assert near((6 * 2 + 4 * 1) / 3, 5.333) and near(par(1, 2), 0.667) and near(5.333 / 4.667, 1.143)
    assert near(4e-3 / 5e-4, 8)
    assert near(10 + 15, 25) and near(10 * 15 / 25, 6)
    V = node([(14, 0.1), (12, 0.05)], 1)
    assert near(V, 12.26) and near((14 - V) / 0.1, 17.42) and near((12 - V) / 0.05, -5.16)
    assert near(0.24 / 120, 0.002)
    tau = me / (8.5e28 * e ** 2 * 1.7e-8)
    assert near(tau, 2.46e-14) and near(e * tau / me, 4.3e-3)
    assert near(12 / 6, 2) and near(12 - 2 * 2, 8) and near(2 ** 2 * 2, 8) and near(8 / 12, 0.667)
    assert near(10 * (1 + 4e-3 * 100), 14) and near(7 / 10, 0.7) and near(7 / 14, 0.5)
    assert near(4 + par(6, 3), 6) and near(12 / 7, 1.714) and near(1.714 / 3, 0.571) and near(12 - 12 / 7, 10.29)
    assert near((12 / 7) ** 2 * 1, 2.94)
    assert near(1e6 / 11e3, 90.9) and near((1e6 / 11e3) ** 2 * 10, 8.26e4) and near((1e6 / 110e3) ** 2 * 10, 826)


check()

QS = [
    # ===================== EASY =====================
    M(OL, "unit", 1, "easy", "The SI unit of resistivity is", [
        ("Ω m", True, "ρ = RA/l: Ω × m²/m."),
        ("Ω m⁻¹", False, "Area over length gives m, not m⁻¹."),
        ("Ω", False, "That's resistance."),
        ("S m⁻¹", False, "That's conductivity."),
    ]),
    M(EC, "charge", 1, "easy", "A steady current of 2 A flows for 3 s. The charge that passes is", [
        ("6 C", True, "Q = It."),
        ("1.5 C", False, "Multiply, don't divide."),
        ("0.67 C", False, "Q = It."),
        ("5 C", False, "Multiply I by t."),
    ]),
    M(PW, "power", 1, "easy", "A current of 2 A flows through a 10 Ω resistor. The power dissipated is", [
        ("40 W", True, "P = I²R = 4 × 10."),
        ("20 W", False, "Square the current."),
        ("5 W", False, "P = I²R."),
        ("200 W", False, "I² = 4, not 20."),
    ]),
    M(EM, "emf", 1, "easy", "The emf of a cell equals its terminal voltage when", [
        ("no current is drawn from it", True, "Then there's no Ir drop."),
        ("it is short-circuited", False, "Then the terminal voltage is zero."),
        ("the external resistance is very small", False, "Then V is much less than ε."),
        ("it is being charged", False, "Then V = ε + Ir."),
    ]),
    AR(KR, "ar-junction", "easy",
       "Kirchhoff's junction rule holds at every junction of a circuit carrying steady currents.",
       "Charge is conserved and does not accumulate at a junction.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(TR, "ar-copper", "easy",
       "The resistance of a copper wire increases when it is heated.",
       "The number of free electrons in copper increases sharply with temperature.", 2, [
        "R is false: in a metal n hardly changes; τ falls.",
        "R is false.",
        "Correct. A is true; R is false (that's a semiconductor).",
        "A is true.",
    ]),
    AR(RS, "ar-heater", "easy",
       "Copper is used for heating elements because of its high resistivity.",
       "Copper has a higher resistivity than nichrome.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: heating elements are nichrome.",
        "Correct. Copper's resistivity is low, much lower than nichrome's.",
    ]),
    AR(DV, "ar-opp", "easy",
       "Free electrons in a metal drift opposite to the direction of the applied electric field.",
       "The drift speed of electrons is much smaller than their random thermal speed.", 1, [
        "Both are true, but R doesn't explain A. A follows from the negative charge of electrons.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(OL, "nichrome-e", 2, "easy",
      "A nichrome wire (ρ = 1.1 × 10⁻⁶ Ω m) is 2 m long with a cross-section of 0.5 mm². Find its resistance and the current through it when 2.2 V is applied.",
      "R = ρl/A = 1.1 × 10⁻⁶ × 2/(0.5 × 10⁻⁶) = 4.4 Ω.\n"
      "The current is I = V/R = 2.2/4.4 = 0.5 A."),
    Q(EC, "electrons-e", 2, "easy",
      "5 × 10¹⁸ electrons pass a section of a wire every second. Find the current and the charge that passes in one minute.",
      "The current is I = ne/t = 5 × 10¹⁸ × 1.6 × 10⁻¹⁹ = 0.8 A.\n"
      "The charge in one minute is Q = It = 0.8 × 60 = 48 C."),
    Q(EM, "terminal-e", 2, "easy",
      "A cell of emf 2 V and internal resistance 0.5 Ω is connected to a 3.5 Ω resistor. Find the current and the terminal voltage.",
      "The current is I = ε/(R + r) = 2/(3.5 + 0.5) = 0.5 A.\n"
      "The terminal voltage is V = ε − Ir = 2 − 0.5 × 0.5 = 1.75 V."),
    Q(LM, "fail-e", 2, "easy",
      "Give two ways in which a device can fail to obey Ohm's law, with an example of each.",
      "The V–I relation may be non-linear, as in a filament bulb whose resistance rises as it heats up.\n"
      "The current may depend on the direction of V, as in a diode, which conducts well only one way."),
    Q(PW, "bulb-e", 3, "easy",
      "A bulb is rated 60 W, 230 V. Find the current it draws, its resistance when lit, and the energy it uses in 5 hours in kWh.",
      "The current is I = P/V = 60/230 ≈ 0.26 A.\n"
      "Its resistance is R = V²/P = 230²/60 ≈ 880 Ω.\n"
      "The energy in 5 hours is 0.060 kW × 5 h = 0.3 kWh."),
    Q(CC, "series-e", 3, "easy",
      "Three cells, each of emf 1.5 V and internal resistance 0.3 Ω, are connected in series to a 3.6 Ω resistor. Find the current and the terminal voltage of the battery.",
      "In series, the emf is 3 × 1.5 = 4.5 V and the internal resistance is 3 × 0.3 = 0.9 Ω.\n"
      "The current is I = 4.5/(3.6 + 0.9) = 1 A.\n"
      "The terminal voltage is V = IR = 1 × 3.6 = 3.6 V (or 4.5 − 1 × 0.9)."),
    Q(WB, "balance-e", 3, "easy",
      "In a Wheatstone bridge, P = 2 Ω, Q = 4 Ω and R = 6 Ω. Find S for balance, and explain why no current flows through the galvanometer then.",
      "At balance, P/Q = R/S, so S = QR/P = 4 × 6/2 = 12 Ω.\n"
      "At balance, the two ends of the galvanometer (B and D) are at the same potential.\n"
      "With no potential difference across it, no current flows through the galvanometer."),
    Q(TR, "explain-e", 3, "easy",
      "How does the resistivity of (a) a metal, (b) a semiconductor change with temperature? Explain each briefly.",
      "In a metal, the resistivity increases with temperature.\n"
      "This is because the ions vibrate more, so electrons collide more often and the relaxation time falls, while the number of free electrons stays the same.\n"
      "In a semiconductor, the resistivity decreases with temperature, because many more charge carriers are freed, which outweighs the fall in relaxation time."),
    CASE(PW, "charger-e", "easy",
         "A phone charger supplies a steady current of 2 A at 5 V. The phone's battery is labelled 4000 mAh, which means it can store 4 A × 1 h, or 14 400 C, of charge.",
         [("The power delivered by the charger is", [
             ("10 W", True, "P = VI = 5 × 2."),
             ("2.5 W", False, "Multiply V by I."),
             ("7 W", False, "Multiply, don't add."),
             ("20 W", False, "5 × 2 = 10."),
         ]),
          ("The charge it delivers in one hour is", [
              ("7200 C", True, "Q = It = 2 × 3600."),
              ("2 C", False, "Convert 1 hour to seconds."),
              ("120 C", False, "One hour is 3600 s."),
              ("14 400 C", False, "That's the battery's full capacity."),
          ]),
          ("The time to supply the full 14 400 C at 2 A is", [
              ("2 hours", True, "t = Q/I = 7200 s."),
              ("1 hour", False, "1 hour gives 7200 C."),
              ("4 hours", False, "t = 14 400/2 s."),
              ("30 minutes", False, "t = Q/I."),
          ]),
          ("The number of electrons passing through the cable each second is about", [
              ("1.25 × 10¹⁹", True, "n = I/e = 2/1.6 × 10⁻¹⁹."),
              ("2", False, "Each electron carries only 1.6 × 10⁻¹⁹ C."),
              ("3.2 × 10⁻¹⁹", False, "Divide I by e."),
              ("6.25 × 10¹⁸", False, "That's for 1 A."),
          ])]),
    CASE(RS, "heater-e", "easy",
         "A room heater rated 2000 W runs on the 230 V mains. Its element is a coil of nichrome wire, while the cables supplying it are made of copper.",
         [("The current drawn by the heater is about", [
             ("8.7 A", True, "I = P/V = 2000/230."),
             ("0.115 A", False, "I = P/V, not V/P."),
             ("460 A", False, "Divide P by V."),
             ("26 A", False, "That's close to the resistance in ohms."),
         ]),
          ("The resistance of the hot element is about", [
              ("26 Ω", True, "R = V²/P = 230²/2000."),
              ("8.7 Ω", False, "That's roughly the current in amperes."),
              ("0.04 Ω", False, "R = V²/P."),
              ("460 Ω", False, "Square V, then divide by P."),
          ]),
          ("The cables are copper because", [
              ("copper's low resistivity means little power is wasted in them", True, "Heat should be produced in the element, not the cable."),
              ("copper's resistivity rises sharply when hot", False, "That isn't the reason."),
              ("copper doesn't oxidise", False, "It does slowly; its low resistivity is the point."),
              ("copper has high resistivity", False, "It has very low resistivity."),
          ]),
          ("If the heater runs for 1.5 hours, it uses", [
              ("3 kWh", True, "2 kW × 1.5 h."),
              ("3000 kWh", False, "Use kW, not W."),
              ("1.33 kWh", False, "Multiply power by time."),
              ("2 kWh", False, "It ran for 1.5 h."),
          ])]),
    CASE(EM, "torch-e", "easy",
         "A torch cell has an emf of 1.5 V and an internal resistance of 0.3 Ω. It lights a bulb of resistance 2.7 Ω.",
         [("The current in the circuit is", [
             ("0.5 A", True, "I = ε/(R + r) = 1.5/3."),
             ("0.56 A", False, "Include r in the total resistance."),
             ("5 A", False, "That's the short-circuit current."),
             ("4.5 A", False, "Divide ε by R + r."),
         ]),
          ("The terminal voltage of the cell is", [
              ("1.35 V", True, "V = ε − Ir = 1.5 − 0.15."),
              ("1.5 V", False, "Current flows, so V < ε."),
              ("0.15 V", False, "That's the drop inside the cell."),
              ("1.65 V", False, "Subtract Ir when discharging."),
          ]),
          ("The power delivered to the bulb is about", [
              ("0.68 W", True, "I²R = 0.25 × 2.7."),
              ("0.75 W", False, "That's the total εI."),
              ("0.075 W", False, "That's the power wasted inside the cell."),
              ("1.35 W", False, "P = I²R."),
          ]),
          ("If the cell's terminals are shorted by a thick wire, the current is about", [
              ("5 A", True, "ε/r = 1.5/0.3."),
              ("infinite", False, "The internal resistance limits it."),
              ("0.5 A", False, "The external resistance is now almost zero."),
              ("zero", False, "A large current flows."),
          ])]),
    CASE(KR, "rules-e", "easy",
         "To analyse a circuit with several branches, you mark a current in each branch, apply the junction rule at the junctions, and apply the loop rule round enough loops to get as many equations as unknowns.",
         [("The junction rule is a statement of conservation of", [
             ("charge", True, "Charge can't pile up at a junction."),
             ("energy", False, "That's the loop rule."),
             ("momentum", False, "Not involved here."),
             ("mass", False, "It's about charge."),
         ]),
          ("At a junction, 3 A flows in along one wire and 1 A flows out along another. The third wire carries", [
              ("2 A out of the junction", True, "In = out: 3 = 1 + 2."),
              ("4 A out of the junction", False, "Total out must equal total in."),
              ("2 A into the junction", False, "3 in already exceeds 1 out."),
              ("nothing", False, "The difference must flow somewhere."),
          ]),
          ("The loop rule follows from the fact that", [
              ("the potential at a point has only one value", True, "Going round a loop returns to the same potential."),
              ("current is the same everywhere in a circuit", False, "Not in branched circuits."),
              ("resistances add in series", False, "That follows from the rules, not the reverse."),
              ("charge is quantised", False, "It's about energy and potential."),
          ]),
          ("Crossing a resistor R in the same direction as its current I, the change in potential is", [
              ("−IR", True, "Potential falls in the direction of current."),
              ("+IR", False, "That's going against the current."),
              ("zero", False, "There's a drop across a resistor carrying current."),
              ("−I/R", False, "The drop is IR."),
          ])]),
    Q(DV, "derive-e", 5, "easy",
      "What is meant by drift velocity? Derive an expression for it in terms of the relaxation time, and hence show that I = neAv_d.",
      "Drift velocity is the average velocity that the free electrons of a conductor acquire in the direction opposite to an applied electric field.\n"
      "Between collisions, each electron has an acceleration −eE/m, so after a time t its velocity is v = u − eEt/m, where u is its random velocity after the last collision.\n"
      "Averaging over all electrons, the random velocities average to zero and t averages to the relaxation time τ, so v_d = −eEτ/m.\n"
      "In time Δt, all electrons within a length v_dΔt of a section of area A cross it: that is nAv_dΔt electrons, carrying charge neAv_dΔt.\n"
      "So the current is I = neAv_d, where n is the number of free electrons per unit volume."),
    Q(EM, "derive-e", 5, "easy",
      "Define the emf and internal resistance of a cell. Derive expressions for the current in a circuit and for the terminal voltage. Sketch the graph of terminal voltage against current.",
      "The emf ε of a cell is the potential difference between its terminals when no current is drawn from it.\n"
      "The internal resistance r is the resistance offered by the electrolyte and electrodes inside the cell.\n"
      "When the cell drives a current I through an external resistance R, the same current flows through r, so ε = IR + Ir, giving I = ε/(R + r).\n"
      "The terminal voltage is V = IR = ε − Ir, which is less than ε whenever a current flows.\n"
      "A graph of V against I is a straight line with intercept ε on the V-axis and slope −r."),
    Q(WB, "derive-e", 5, "easy",
      "State Kirchhoff's rules. Use them to derive the balance condition for a Wheatstone bridge.",
      "The junction rule: the sum of the currents entering any junction equals the sum of the currents leaving it.\n"
      "The loop rule: the algebraic sum of the changes in potential around any closed loop is zero.\n"
      "For a bridge with arms P (AB), Q (BC), R (AD) and S (DC), with the galvanometer across BD, at balance I_g = 0, so the current I₁ in P also flows in Q and I₂ in R also flows in S.\n"
      "Loop ABDA gives −I₁P + I₂R = 0, and loop BCDB gives −I₁Q + I₂S = 0.\n"
      "Dividing the two equations gives the balance condition P/Q = R/S."),
    Q(PW, "derive-e", 5, "easy",
      "Derive an expression for the power dissipated in a resistor in three forms. Show why power is transmitted at high voltage.",
      "When a charge ΔQ moves through a resistor with a potential difference V across it, its potential energy falls by ΔQ V = IVΔt.\n"
      "This energy is transferred to the ions of the conductor as heat, so the power dissipated is P = VI.\n"
      "Using V = IR, this can also be written P = I²R = V²/R.\n"
      "If a power P is sent through cables of resistance Rc at voltage V, the current is P/V, so the loss in the cables is Pc = P²Rc/V².\n"
      "Since the loss falls as 1/V², power is sent at very high voltage and stepped down near the consumer."),

    # ===================== AVERAGE =====================
    M(OL, "stretch", 1, "average", "A wire of resistance R is stretched to twice its length, keeping its volume constant. Its new resistance is", [
        ("4R", True, "l doubles and A halves."),
        ("2R", False, "The area halves too."),
        ("R/2", False, "Stretching raises resistance."),
        ("R", False, "Both l and A change."),
    ]),
    M(DV, "narrow", 1, "average", "A steady current flows through a wire whose cross-section varies along its length. The drift speed is greatest where the wire is", [
        ("thinnest", True, "v_d = I/(neA): smallest A, largest v_d."),
        ("thickest", False, "More area means slower drift."),
        ("the same everywhere", False, "Same I, but A varies."),
        ("longest", False, "It's about area at each section."),
    ]),
    M(CC, "parallel", 1, "average", "n identical cells, each of emf ε and internal resistance r, are connected in parallel. The combination has", [
        ("emf ε and internal resistance r/n", True, "Same emf; resistances in parallel."),
        ("emf nε and internal resistance nr", False, "That's series."),
        ("emf ε/n and internal resistance r/n", False, "The emf stays ε."),
        ("emf nε and internal resistance r/n", False, "Parallel doesn't add emfs."),
    ]),
    M(TR, "alpha", 1, "average", "A wire has a resistance of 10 Ω at 0 °C and 12 Ω at 100 °C. Its temperature coefficient of resistance is", [
        ("2 × 10⁻³ °C⁻¹", True, "α = 2/(10 × 100)."),
        ("2 × 10⁻² °C⁻¹", False, "Divide by 100 °C as well."),
        ("1.67 × 10⁻³ °C⁻¹", False, "Use R₀ = 10 Ω in the denominator."),
        ("0.2 °C⁻¹", False, "α = ΔR/(R₀ΔT)."),
    ]),
    AR(PW, "ar-series", "average",
       "When a 60 W and a 100 W bulb (both rated for 230 V) are connected in series to 230 V, the 60 W bulb glows brighter.",
       "In series, both carry the same current, and the 60 W bulb has the higher resistance.", 0, [
        "Correct. P = I²R is larger for it.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(EM, "ar-drop", "average",
       "The terminal voltage of a cell is less than its emf while it supplies a current.",
       "The emf of a cell depends on the materials of its electrodes and electrolyte.", 1, [
        "Both are true, but R doesn't explain A. The drop is Ir across the internal resistance.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(OL, "ar-stretch", "average",
       "The resistivity of a wire does not change when the wire is stretched.",
       "The resistance of a wire does not change when the wire is stretched.", 2, [
        "R is false: stretching increases the resistance.",
        "R is false.",
        "Correct. ρ depends only on the material and temperature; R rises.",
        "A is true.",
    ]),
    AR(WB, "ar-swap", "average",
       "The balance of a Wheatstone bridge is disturbed when the cell and the galvanometer are interchanged.",
       "The balance condition of a Wheatstone bridge depends on the emf of the cell.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: swapping keeps P/Q = R/S true.",
        "Correct. The balance stays, and the condition has no emf in it.",
    ]),
    Q(DV, "mobility-m", 2, "average",
      "Electrons in a wire drift at 2 × 10⁻⁴ m s⁻¹ in a field of 0.05 V m⁻¹. Find their mobility and the relaxation time. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)",
      "The mobility is μ = v_d/E = 2 × 10⁻⁴/0.05 = 4 × 10⁻³ m² V⁻¹ s⁻¹.\n"
      "The relaxation time is τ = μm/e = 4 × 10⁻³ × 9.1 × 10⁻³¹/1.6 × 10⁻¹⁹ ≈ 2.3 × 10⁻¹⁴ s."),
    Q(CC, "oppose-m", 2, "average",
      "A 6 V cell and a 2 V cell, each of internal resistance 1 Ω, are connected in series with opposing emfs across a 2 Ω resistor. Find the current and the terminal voltage of the 6 V cell.",
      "The net emf is 6 − 2 = 4 V and the total resistance is 1 + 1 + 2 = 4 Ω, so I = 1 A.\n"
      "The terminal voltage of the 6 V cell is 6 − 1 × 1 = 5 V."),
    Q(PW, "cut-m", 2, "average",
      "A heater coil is cut to half its length, and the half is used on the same supply. How does the power change? Explain.",
      "Halving the length halves the resistance, since R ∝ l.\n"
      "At the same voltage, P = V²/R, so the power doubles."),
    Q(RS, "mass-m", 2, "average",
      "Two wires of the same material have equal mass, and their lengths are in the ratio 1 : 2. Find the ratio of their resistances.",
      "With equal mass and density, the volumes are equal, so A ∝ 1/l and R = ρl/A ∝ l².\n"
      "So R₁ : R₂ = 1² : 2² = 1 : 4."),
    Q(KR, "two-loop-m", 3, "average",
      "Two cells, 8 V with a 2 Ω resistor and 4 V with a 4 Ω resistor, are connected in parallel (positive terminals to the same junction) across a 4 Ω resistor. Neglecting internal resistance, find the current in each branch.",
      "Let V be the potential of the top junction relative to the bottom. Applying the junction rule, (8 − V)/2 + (4 − V)/4 = V/4.\n"
      "Multiplying by 4: 16 − 2V + 4 − V = V, so V = 5 V.\n"
      "So 1.5 A flows from the 8 V cell, 0.25 A flows backwards through the 4 V cell (charging it), and 1.25 A flows through the 4 Ω resistor."),
    Q(TR, "element-m", 3, "average",
      "A heating element has a resistance of 50 Ω at 27 °C. When it is hot, its resistance is 52 Ω. If α = 2.0 × 10⁻⁴ °C⁻¹, find its temperature.",
      "Using R = R₀[1 + α(T − T₀)], the fractional change is 52/50 − 1 = 0.04.\n"
      "So T − T₀ = 0.04/(2.0 × 10⁻⁴) = 200 °C.\n"
      "The temperature of the element is 27 + 200 = 227 °C."),
    Q(EM, "two-readings-m", 3, "average",
      "A battery gives a terminal voltage of 2.5 V when supplying 0.5 A, and 2.0 V when supplying 1.0 A. Find its emf, internal resistance and short-circuit current.",
      "From V = ε − Ir: 2.5 = ε − 0.5r and 2.0 = ε − 1.0r.\n"
      "Subtracting gives 0.5r = 0.5, so r = 1 Ω and ε = 2.5 + 0.5 = 3 V.\n"
      "The short-circuit current is ε/r = 3/1 = 3 A."),
    Q(WB, "equiv-m", 3, "average",
      "A Wheatstone bridge has P = 10 Ω, Q = 20 Ω, R = 30 Ω and S = 60 Ω, with a galvanometer between B and D. A 9 V cell of negligible internal resistance is connected across A and C. Find the current drawn from the cell.",
      "P/Q = R/S = 1/2, so the bridge is balanced and no current flows through the galvanometer.\n"
      "The circuit is then (10 + 20) Ω in parallel with (30 + 60) Ω, giving 30 × 90/120 = 22.5 Ω.\n"
      "The current from the cell is I = 9/22.5 = 0.4 A."),
    CASE(PW, "grid-m", "average",
         "A town needs 200 kW of power from a station some distance away. The transmission cables have a total resistance of 4 Ω. Engineers compare sending the power at 20 kV and at 2 kV.",
         [("At 20 kV, the current in the cables is", [
             ("10 A", True, "I = P/V = 2 × 10⁵/2 × 10⁴."),
             ("100 A", False, "That's at 2 kV."),
             ("0.1 A", False, "I = P/V."),
             ("5000 A", False, "Divide P by V, not V by R."),
         ]),
          ("At 20 kV, the power lost in the cables is", [
              ("400 W", True, "I²R = 100 × 4."),
              ("40 W", False, "Square the current."),
              ("4 kW", False, "I²R = 10² × 4."),
              ("40 kW", False, "That's at 2 kV."),
          ]),
          ("At 2 kV, the power lost is", [
              ("40 kW, a fifth of the power", True, "100² × 4."),
              ("4 kW", False, "The current is 100 A."),
              ("400 W", False, "That's at 20 kV."),
              ("400 kW", False, "100² × 4 = 40 000 W."),
          ]),
          ("Raising the transmission voltage 10 times reduces the loss by a factor of", [
              ("100", True, "Loss ∝ 1/V²."),
              ("10", False, "It's 1/V²."),
              ("1000", False, "Square, not cube."),
              ("it doesn't change", False, "It drops sharply."),
          ])]),
    CASE(DV, "copper-m", "average",
         "A copper wire of cross-sectional area 2 mm² carries a current of 3.4 A. Copper has about 8.5 × 10²⁸ free electrons per cubic metre.",
         [("The drift speed of the electrons is about", [
             ("1.25 × 10⁻⁴ m s⁻¹", True, "I/(neA) = 3.4/(2.72 × 10⁴)."),
             ("1.25 × 10⁻¹ m s⁻¹", False, "Convert 2 mm² to 2 × 10⁻⁶ m²."),
             ("2.5 × 10⁻⁴ m s⁻¹", False, "Check: neA = 2.72 × 10⁴."),
             ("3 × 10⁸ m s⁻¹", False, "That's the speed of light, not the drift."),
         ]),
          ("At this speed, an electron would take about how long to drift 1 m?", [
              ("8000 s, over 2 hours", True, "1/(1.25 × 10⁻⁴)."),
              ("1 s", False, "Drift is very slow."),
              ("8 s", False, "1/(1.25 × 10⁻⁴) s."),
              ("8 × 10⁷ s", False, "Check the powers of ten."),
          ]),
          ("A lamp lights almost instantly when switched on because", [
              ("the field is set up throughout the wire almost at once, so electrons everywhere start drifting", True, "Electrons near the lamp start moving at once."),
              ("the electrons travel at the speed of light", False, "They drift slowly."),
              ("the lamp stores charge", False, "It doesn't."),
              ("current doesn't need electrons", False, "In metals, electrons carry it."),
          ]),
          ("If the current is doubled in the same wire, the drift speed", [
              ("doubles", True, "v_d ∝ I."),
              ("halves", False, "v_d = I/(neA)."),
              ("stays the same", False, "v_d ∝ I."),
              ("quadruples", False, "It's proportional to I."),
          ])]),
    CASE(CC, "lamp-m", "average",
         "An emergency lamp uses four identical cells, each of emf 1.5 V and internal resistance 0.25 Ω. The designer compares connecting them all in series with connecting them all in parallel.",
         [("All in series, the emf and internal resistance are", [
             ("6 V and 1 Ω", True, "4 × 1.5 and 4 × 0.25."),
             ("1.5 V and 0.0625 Ω", False, "That's parallel."),
             ("6 V and 0.0625 Ω", False, "Internal resistances add in series."),
             ("1.5 V and 1 Ω", False, "Emfs add in series."),
         ]),
          ("All in parallel, the emf and internal resistance are", [
              ("1.5 V and 0.0625 Ω", True, "ε and r/4."),
              ("6 V and 1 Ω", False, "That's series."),
              ("1.5 V and 1 Ω", False, "Parallel divides r by 4."),
              ("0.375 V and 0.0625 Ω", False, "The emf stays 1.5 V."),
          ]),
          ("With the series arrangement, a 5 Ω lamp draws", [
              ("1 A", True, "6/(5 + 1)."),
              ("1.2 A", False, "Include the internal resistance."),
              ("0.3 A", False, "Use the series emf, 6 V."),
              ("6 A", False, "6 V across 6 Ω."),
          ]),
          ("A parallel arrangement is the better choice when", [
              ("a large current is needed through a small external resistance", True, "Low r matters most then."),
              ("a high voltage is needed", False, "Series raises the voltage."),
              ("the external resistance is very large", False, "Then series is better."),
              ("the cells are all different", False, "That's not the deciding factor."),
          ])]),
    CASE(TR, "thermometer-e", "average",
         "A platinum resistance thermometer has a resistance of 100 Ω at 0 °C. Platinum's temperature coefficient of resistance is 3.9 × 10⁻³ °C⁻¹, and is nearly constant over a wide range.",
         [("Its resistance at 100 °C is", [
             ("139 Ω", True, "100(1 + 0.39)."),
             ("100.39 Ω", False, "αΔT = 0.39, so multiply 100 by 1.39."),
             ("390 Ω", False, "R = R₀(1 + αΔT)."),
             ("61 Ω", False, "Metals' resistance rises with temperature."),
         ]),
          ("When it reads 119.5 Ω, the temperature is", [
              ("50 °C", True, "ΔT = 0.195/3.9 × 10⁻³."),
              ("19.5 °C", False, "Divide the fractional change by α."),
              ("5 °C", False, "0.195/0.0039 = 50."),
              ("195 °C", False, "Use the fractional change 0.195."),
          ]),
          ("Platinum is suitable because", [
              ("its resistance changes steadily and nearly linearly with temperature over a wide range", True, "That gives a reliable scale."),
              ("its resistance doesn't change with temperature", False, "Then it couldn't measure temperature."),
              ("it's a semiconductor", False, "It's a metal."),
              ("it has a negative α", False, "Its α is positive."),
          ]),
          ("A thermistor made from a semiconductor would, on heating, show", [
              ("a decrease in resistance", True, "More carriers are freed."),
              ("an increase in resistance", False, "That's a metal."),
              ("no change", False, "Semiconductors are very temperature-sensitive."),
              ("a resistance that doubles every degree", False, "It falls with temperature."),
          ])]),
    Q(DV, "rho-m", 5, "average",
      "Using the idea of drift velocity, derive an expression for the resistivity of a metal in terms of the relaxation time. Use it to explain how the resistivity of metals and of semiconductors changes with temperature.",
      "The drift speed of electrons in a field E is v_d = eEτ/m, and the current density is j = nev_d.\n"
      "So j = (ne²τ/m)E; comparing with j = σE gives the conductivity σ = ne²τ/m and the resistivity ρ = m/(ne²τ).\n"
      "In a metal, n is practically independent of temperature, but τ falls because the ions vibrate more and collisions are more frequent.\n"
      "So the resistivity of a metal increases with temperature.\n"
      "In a semiconductor, n increases sharply with temperature, which outweighs the fall in τ, so its resistivity decreases."),
    Q(CC, "parallel-m", 5, "average",
      "Derive expressions for the equivalent emf and internal resistance of two cells connected in parallel. What do they become for two identical cells?",
      "Let cells (ε₁, r₁) and (ε₂, r₂) be in parallel with their positive terminals joined, so they have a common terminal voltage V, and the currents add: I = I₁ + I₂.\n"
      "For each cell, V = ε₁ − I₁r₁ and V = ε₂ − I₂r₂, so I₁ = (ε₁ − V)/r₁ and I₂ = (ε₂ − V)/r₂.\n"
      "Adding, I = ε₁/r₁ + ε₂/r₂ − V(1/r₁ + 1/r₂), which can be rearranged into V = ε_eq − Ir_eq.\n"
      "This gives ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) and 1/r_eq = 1/r₁ + 1/r₂.\n"
      "For two identical cells (ε, r), the emf stays ε and the internal resistance becomes r/2."),
    Q(KR, "solve-m", 5, "average",
      "State Kirchhoff's rules. A 10 V cell in series with 2 Ω and a 5 V cell in series with 1 Ω are connected in parallel (positive terminals to the same junction) across a 2 Ω resistor. Neglecting internal resistance, find the current in each branch.",
      "Junction rule: the total current entering a junction equals the total current leaving it.\n"
      "Loop rule: the algebraic sum of the changes in potential around any closed loop is zero.\n"
      "Let V be the potential of the top junction relative to the bottom; the branch currents are (10 − V)/2, (5 − V)/1 and V/2, and the junction rule gives (10 − V)/2 + (5 − V) = V/2.\n"
      "Multiplying by 2: 10 − V + 10 − 2V = V, so V = 5 V.\n"
      "So 2.5 A flows from the 10 V cell through the 2 Ω resistor, and no current flows in the 5 V branch, since its emf just equals the junction voltage."),
    Q(OL, "local-m", 5, "average",
      "Distinguish between resistance and resistivity. Starting from V = IR and R = ρl/A, show that j = σE. A wire is stretched to three times its length: how do its resistivity and resistance change?",
      "Resistance R = V/I belongs to a particular conductor and depends on its material, temperature and dimensions.\n"
      "Resistivity ρ is a property of the material alone (and its temperature), equal to the resistance of a sample of unit length and unit area.\n"
      "For a wire of length l with a uniform field, V = El and I = jA, so El = jA × ρl/A, giving E = ρj, or j = σE with σ = 1/ρ.\n"
      "Stretching the wire doesn't change its material, so its resistivity stays the same.\n"
      "At constant volume, l becomes 3l and A becomes A/3, so R = ρl/A becomes 9 times as large."),

    # ===================== DIFFICULT =====================
    M(WB, "all-equal", 1, "difficult", "Five 10 Ω resistors form a Wheatstone bridge, with one of them as the middle branch. The equivalent resistance between the two corners connected to the cell is", [
        ("10 Ω", True, "Balanced: (20 ∥ 20) = 10 Ω."),
        ("50 Ω", False, "They aren't all in series."),
        ("2 Ω", False, "They aren't all in parallel."),
        ("5 Ω", False, "Each side is 20 Ω."),
    ]),
    M(EM, "half", 1, "difficult", "A cell of emf ε and internal resistance r drives a current through an external resistance R. The current is half the short-circuit current when", [
        ("R = r", True, "ε/(R + r) = ε/2r."),
        ("R = 2r", False, "That gives one third."),
        ("R = r/2", False, "That gives two thirds."),
        ("R = 0", False, "That's the full short-circuit current."),
    ]),
    M(DV, "both-double", 1, "difficult", "Both the potential difference across a wire and its length are doubled. The drift speed of its electrons", [
        ("stays the same", True, "E = V/l is unchanged."),
        ("doubles", False, "The field V/l doesn't change."),
        ("halves", False, "Both V and l double."),
        ("quadruples", False, "E is unchanged."),
    ]),
    M(PW, "parallel", 1, "difficult", "Three identical resistors in series take 10 W from a supply. Connected in parallel to the same supply, they take", [
        ("90 W", True, "Resistance falls from 3R to R/3, 9 times smaller."),
        ("30 W", False, "R falls by a factor of 9."),
        ("10 W", False, "The resistance changes."),
        ("3.3 W", False, "Lower R at the same V means more power."),
    ]),
    AR(DV, "ar-length", "difficult",
       "If the length of a wire is doubled at a fixed potential difference, the drift speed of its electrons halves.",
       "The drift speed is proportional to the electric field in the wire, which equals V/l.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(KR, "ar-charging", "difficult",
       "Kirchhoff's loop rule applies even to loops containing a cell that is being charged.",
       "Kirchhoff's junction rule follows from conservation of charge.", 1, [
        "Both are true, but R is about the junction rule, so it doesn't explain A.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CC, "ar-parallel-r", "difficult",
       "When identical cells are connected in parallel, the emf of the combination equals the emf of one cell.",
       "In parallel, the internal resistance of the combination is n times that of one cell.", 2, [
        "R is false: it's r/n.",
        "R is false.",
        "Correct. A is true; R is false (it's r/n).",
        "A is true.",
    ]),
    AR(TR, "ar-manganin", "difficult",
       "Manganin is used for making standard resistors.",
       "The resistivity of manganin changes very little with temperature.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(EM, "charge-d", 2, "difficult",
      "A 12 V battery of internal resistance 0.5 Ω is charged from an 18 V supply through a 2.5 Ω resistor. Find the charging current and the battery's terminal voltage while charging.",
      "The emfs oppose, so I = (18 − 12)/(2.5 + 0.5) = 2 A.\n"
      "While charging, the current enters the positive terminal, so V = ε + Ir = 12 + 2 × 0.5 = 13 V."),
    Q(WB, "shunt-d", 2, "difficult",
      "In a Wheatstone bridge, P = Q = 10 Ω, R = 20 Ω and S = 40 Ω. What resistance must be connected in parallel with S to balance the bridge?",
      "For balance, P/Q = R/S′, so the combination S′ must equal 20 Ω.\n"
      "So 40X/(40 + X) = 20, giving X = 40 Ω in parallel with S."),
    Q(PW, "low-mains-d", 2, "difficult",
      "A heater rated 1000 W at 220 V is used on a 200 V supply. Find the power it gives, assuming its resistance is unchanged.",
      "Its resistance is R = V²/P = 220²/1000 = 48.4 Ω.\n"
      "At 200 V, P = 200²/48.4 ≈ 826 W."),
    Q(DV, "ratio-d", 2, "difficult",
      "Two wires of the same material, with diameters in the ratio 1 : 2, are joined in series and carry a current. Find the ratio of the drift speeds in them.",
      "The same current flows through both, and v_d = I/(neA), so v_d ∝ 1/A ∝ 1/d².\n"
      "So the ratio of drift speeds is 2² : 1² = 4 : 1, faster in the thinner wire."),
    Q(CC, "same-d", 3, "difficult",
      "n identical cells, each (ε, r), can be joined all in series or all in parallel across a resistor R. Show that the current through R is the same in both cases if R = r.",
      "In series, the current is I = nε/(R + nr), and in parallel it is I = ε/(R + r/n) = nε/(nR + r).\n"
      "Equal currents need R + nr = nR + r.\n"
      "So R(n − 1) = r(n − 1), which gives R = r."),
    Q(KR, "parallel-cells-d", 3, "difficult",
      "A 6 V cell (internal resistance 1 Ω) and a 4 V cell (internal resistance 2 Ω) are connected in parallel, positive to positive, across a 4 Ω resistor. Find the current in the resistor and in each cell.",
      "The equivalent cell has ε = (6 × 2 + 4 × 1)/3 = 5.33 V and r = 2/3 Ω, so the current in the resistor is 5.33/(4 + 0.67) ≈ 1.14 A.\n"
      "The terminal voltage is 1.14 × 4 ≈ 4.57 V.\n"
      "So the 6 V cell supplies (6 − 4.57)/1 ≈ 1.43 A, and (4 − 4.57)/2 ≈ −0.29 A flows in the 4 V cell: 0.29 A is driven into it, charging it."),
    Q(TR, "compensate-d", 3, "difficult",
      "A resistor is made by joining in series a wire of resistance R₁ with α₁ = 4 × 10⁻³ °C⁻¹ and a carbon rod of resistance R₂ with α₂ = −5 × 10⁻⁴ °C⁻¹. Find R₂/R₁ for the total resistance not to change with temperature.",
      "The total resistance is R₁(1 + α₁ΔT) + R₂(1 + α₂ΔT) = (R₁ + R₂) + (R₁α₁ + R₂α₂)ΔT.\n"
      "It doesn't depend on temperature if R₁α₁ + R₂α₂ = 0.\n"
      "So R₂/R₁ = −α₁/α₂ = 4 × 10⁻³/5 × 10⁻⁴ = 8."),
    Q(PW, "kettle-d", 3, "difficult",
      "A kettle has two coils. On the same supply, one alone boils the water in 10 min and the other in 15 min. How long will it take with the coils (a) in series, (b) in parallel?",
      "At fixed V, P = V²/R, and the heat needed is the same, so the time is proportional to R.\n"
      "In series, the resistances add, so t = 10 + 15 = 25 min.\n"
      "In parallel, 1/t = 1/10 + 1/15, so t = 10 × 15/25 = 6 min."),
    CASE(KR, "car-d", "difficult",
         "In a car, the alternator (emf 14 V, internal resistance 0.1 Ω) and the battery (emf 12 V, internal resistance 0.05 Ω) are connected in parallel, positive to positive, and together supply the headlamps, of total resistance 1 Ω.",
         [("Using Kirchhoff's rules, the voltage across the headlamps is about", [
             ("12.3 V", True, "(14 − V)/0.1 + (12 − V)/0.05 = V/1 gives V = 380/31."),
             ("14 V", False, "Current through r drops some voltage."),
             ("13 V", False, "Solve the junction equation."),
             ("26 V", False, "The sources are in parallel, not series."),
         ]),
          ("The current supplied by the alternator is about", [
              ("17.4 A", True, "(14 − 12.26)/0.1."),
              ("14 A", False, "Use (ε − V)/r."),
              ("12.3 A", False, "That's the lamp current."),
              ("140 A", False, "ε/r is the short-circuit current."),
          ]),
          ("In the battery, about 5.2 A flows", [
              ("into its positive terminal, so the battery is being charged", True, "(12 − 12.26)/0.05 is negative."),
              ("out of its positive terminal, so it helps light the lamps", False, "The sign shows current flows into it."),
              ("in neither direction", False, "V differs from its emf."),
              ("only when the engine is off", False, "With the engine running, the alternator charges it."),
          ]),
          ("The currents check out at the junction because", [
              ("17.4 A in = 5.2 A to the battery + 12.3 A to the lamps (within rounding)", True, "Junction rule."),
              ("all three currents are equal", False, "They differ."),
              ("the battery current adds to the alternator's", False, "The battery current is reversed."),
              ("the lamp current is zero", False, "The lamps carry about 12 A."),
          ])]),
    CASE(WB, "gauge-d", "difficult",
         "A strain gauge is a thin wire whose resistance rises slightly when stretched. One is used as arm S of a Wheatstone bridge, with P = Q = R = 120 Ω. Unstretched, the gauge is 120 Ω and the bridge is balanced.",
         [("When a load stretches the gauge to 120.24 Ω, the galvanometer", [
             ("shows a small current, since P/Q no longer equals R/S", True, "The bridge is unbalanced."),
             ("still reads zero", False, "The ratio has changed."),
             ("reads zero only if the cell is reversed", False, "Reversing doesn't restore balance."),
             ("burns out", False, "The change is tiny."),
         ]),
          ("To rebalance, R must be changed to", [
              ("120.24 Ω", True, "R = PS/Q, with P = Q."),
              ("119.76 Ω", False, "R must match S here."),
              ("240.24 Ω", False, "R = PS/Q = S."),
              ("120 Ω", False, "That was the old balance."),
          ]),
          ("The fractional change in the gauge's resistance is", [
              ("0.2 %", True, "0.24/120 = 0.002."),
              ("2 %", False, "0.24/120 = 0.002."),
              ("0.02 %", False, "0.24/120 = 0.2 %."),
              ("24 %", False, "Divide 0.24 by 120."),
          ]),
          ("If the wire's volume stays constant, a small stretch by a fraction x changes R by a fraction of about", [
              ("2x, since l rises and A falls", True, "R ∝ l² at constant volume."),
              ("x", False, "The area falls too."),
              ("x/2", False, "R ∝ l²."),
              ("x²", False, "For small x, ΔR/R ≈ 2x."),
          ])]),
    CASE(DV, "tau-d", "difficult",
         "Copper has about 8.5 × 10²⁸ free electrons per m³ and a resistivity of 1.7 × 10⁻⁸ Ω m at room temperature. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)",
         [("The relaxation time of electrons in copper is about", [
             ("2.5 × 10⁻¹⁴ s", True, "τ = m/(ne²ρ)."),
             ("2.5 × 10⁻⁸ s", False, "Square e in the denominator."),
             ("4 × 10¹³ s", False, "That's 1/τ."),
             ("1.7 × 10⁻⁸ s", False, "That's ρ in Ω m."),
         ]),
          ("Their mobility is about", [
              ("4.3 × 10⁻³ m² V⁻¹ s⁻¹", True, "μ = eτ/m."),
              ("4.3 × 10³ m² V⁻¹ s⁻¹", False, "Check the powers of ten."),
              ("1.6 × 10⁻¹⁹ m² V⁻¹ s⁻¹", False, "That's e."),
              ("2.5 × 10⁻¹⁴ m² V⁻¹ s⁻¹", False, "That's τ."),
          ]),
          ("When copper is heated, its resistivity rises mainly because", [
              ("τ decreases as the ions vibrate more", True, "More frequent collisions."),
              ("n decreases", False, "n is nearly constant in a metal."),
              ("the electrons' mass increases", False, "m is constant."),
              ("e decreases", False, "Charge is constant."),
          ]),
          ("In the formula ρ = m/(ne²τ), the quantity that changes most with temperature in a semiconductor is", [
              ("n", True, "Many more carriers are freed when hot."),
              ("τ", False, "τ changes, but n changes far more."),
              ("m", False, "Constant."),
              ("e", False, "Constant."),
          ])]),
    CASE(EM, "efficiency-d", "difficult",
         "A battery of emf 12 V and internal resistance 2 Ω is connected to a load of resistance 4 Ω.",
         [("The current is", [
             ("2 A", True, "12/(4 + 2)."),
             ("3 A", False, "Include the internal resistance."),
             ("6 A", False, "That's the short-circuit current."),
             ("1 A", False, "12/6 = 2."),
         ]),
          ("The terminal voltage is", [
              ("8 V", True, "12 − 2 × 2."),
              ("12 V", False, "A current flows, so V < ε."),
              ("4 V", False, "That's the drop inside."),
              ("16 V", False, "Discharging: subtract Ir."),
          ]),
          ("The power wasted inside the battery is", [
              ("8 W", True, "I²r = 4 × 2."),
              ("16 W", False, "That's the power in the load."),
              ("24 W", False, "That's the total εI."),
              ("4 W", False, "I²r = 2² × 2."),
          ]),
          ("The fraction of the battery's power delivered to the load is about", [
              ("67 %", True, "V/ε = 8/12."),
              ("33 %", False, "That's the fraction wasted."),
              ("100 %", False, "Some is lost in r."),
              ("50 %", False, "That's when R = r."),
          ])]),
    Q(TR, "full-d", 5, "difficult",
      "Write the relation for the variation of resistance with temperature and define α. A wire has a resistance of 10 Ω at 20 °C, with α = 4 × 10⁻³ °C⁻¹. Find its resistance at 120 °C and the current at each temperature with 7 V across it. Why does a semiconductor behave differently?",
      "Over a limited range, R_T = R₀[1 + α(T − T₀)], where α is the fractional change in resistance per degree rise in temperature.\n"
      "At 120 °C, R = 10[1 + 4 × 10⁻³ × 100] = 14 Ω.\n"
      "With 7 V across it, the current is 7/10 = 0.7 A at 20 °C and 7/14 = 0.5 A at 120 °C.\n"
      "In a metal, the rise in R comes from a fall in the relaxation time, as ions vibrate more and collisions become more frequent.\n"
      "In a semiconductor, the number of charge carriers rises steeply with temperature, so its resistance falls and α is negative."),
    Q(CC, "parallel-full-d", 5, "difficult",
      "Derive the equivalent emf and internal resistance of two cells connected in parallel. Two cells (2 V, 1 Ω) and (2 V, 1 Ω) are connected in parallel across a 1.5 Ω resistor. Find the current in the resistor and in each cell.",
      "With a common terminal voltage V, the cell currents are I₁ = (ε₁ − V)/r₁ and I₂ = (ε₂ − V)/r₂, and the total current is I = I₁ + I₂.\n"
      "Rearranging I = ε₁/r₁ + ε₂/r₂ − V(1/r₁ + 1/r₂) gives V = ε_eq − Ir_eq with ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) and r_eq = r₁r₂/(r₁ + r₂).\n"
      "For the two identical cells, ε_eq = 2 V and r_eq = 0.5 Ω.\n"
      "The current in the resistor is I = 2/(1.5 + 0.5) = 1 A.\n"
      "By symmetry, each cell supplies half of it, 0.5 A."),
    Q(KR, "network-d", 5, "difficult",
      "A battery of emf 12 V and internal resistance 1 Ω is connected to a 4 Ω resistor in series with a parallel pair of 6 Ω and 3 Ω. Find the current from the battery, the current in each resistor of the pair, the terminal voltage, and the power wasted in the battery.",
      "The parallel pair is 6 × 3/9 = 2 Ω, so the external resistance is 4 + 2 = 6 Ω.\n"
      "The current from the battery is I = 12/(6 + 1) ≈ 1.71 A, which flows through the 4 Ω resistor.\n"
      "The voltage across the pair is 1.71 × 2 ≈ 3.43 V, so 0.57 A flows in the 6 Ω and 1.14 A in the 3 Ω resistor (the junction rule checks: 0.57 + 1.14 = 1.71).\n"
      "The terminal voltage is ε − Ir = 12 − 1.71 × 1 ≈ 10.3 V.\n"
      "The power wasted inside the battery is I²r = 1.71² × 1 ≈ 2.9 W."),
    Q(PW, "transmission-d", 5, "difficult",
      "Derive the power lost in transmission cables in terms of the power sent and the transmission voltage. A station sends 1 MW through lines of total resistance 10 Ω. Compare the loss at 11 kV and at 110 kV.",
      "If power P is delivered at voltage V, the current in the cables is I = P/V.\n"
      "The power lost in cables of resistance Rc is Pc = I²Rc = P²Rc/V².\n"
      "At 11 kV, I = 10⁶/(1.1 × 10⁴) ≈ 91 A, so the loss is 91² × 10 ≈ 83 kW, about 8 % of the power.\n"
      "At 110 kV, I ≈ 9.1 A, so the loss is about 830 W, under 0.1 %.\n"
      "Raising the voltage ten times cuts the loss a hundredfold, which is why power is transmitted at high voltage and stepped down near users."),
]

from figs12p import apply
apply("current-electricity", QS)
build("physics-12", "current-electricity", QS)
