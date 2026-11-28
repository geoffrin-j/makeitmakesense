"""Class 12 Physics, Chapter 4 Moving Charges and Magnetism: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/moving_charges.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

LF, FC, CM, BS, LA, AL = "lorentz-force", "force-on-conductor", "charge-motion", "biot-savart", "loop-axis", "ampere-law"
SO, PC, LT, LD, GV = "solenoid", "parallel-currents", "loop-torque", "loop-dipole", "galvanometer"
e, me, mp, mu0 = 1.6e-19, 9.1e-31, 1.67e-27, 4 * math.pi * 1e-7


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    # easy
    assert near(e * 3e6 * 0.1, 4.8e-14)
    assert near(mu0 * 50 * 2 / 0.2, 6.28e-4)
    assert near(3 / 1e-3 - 100, 2900)
    assert near(mp * 2e6 / (e * 0.2), 0.104) and near(2 * math.pi * mp / (e * 0.2), 3.28e-7) and near(e * 0.2 / (2 * math.pi * mp), 3.05e6)
    assert near(4 * 0.2 * 0.5, 0.4) and near(0.4 * 0.5, 0.2)
    assert near(100 * 1 * 5e-3, 0.5) and near(0.5 * 0.2, 0.1) and near(0.1 * math.sin(math.radians(60)), 0.0866)
    assert near(mu0 * 2000 * 50, 0.126)
    assert near(me * 1e7 / (e * 1e-3), 0.0569) and near(2 * math.pi * me / (e * 1e-3), 3.57e-8)
    assert near(2e-3 * 40 / (2 - 2e-3), 0.04) and near(10 / 2e-3 - 40, 4960)
    # average
    assert near(2e-7 * 20 / 0.04, 1e-4)
    assert near(mu0 * 3 * 0.04 ** 2 / (2 * (0.04 ** 2 + 0.03 ** 2) ** 1.5), 2.41e-5)
    assert near(2e-7 * 16 / 0.2, 1.6e-5) and near(8 / 0.16, 2 / 0.04)
    assert near(100 * 4e-4 * 0.25 / 2e-6, 5000) and near(5000 * 1e-4, 0.5) and near(5000 / 50, 100)
    assert near(e * 2.2e6 / (2 * math.pi * 0.53e-10), 1.06e-3) and near(e * 2.2e6 * 0.53e-10 / 2, 9.33e-24)
    assert near(2e-7 * 1000 ** 2 / 0.05, 4)
    vp, vl = 3e6 * math.sin(math.radians(60)), 3e6 * math.cos(math.radians(60))
    T = 2 * math.pi * mp / (e * 0.3)
    assert near(mp * vp / (e * 0.3), 0.0904) and near(T, 2.19e-7) and near(vl * T, 0.328)
    assert near(2 * 0.1 * 3.5e-5 / (mu0 * 20), 0.279) and near(1 / (2 * math.sqrt(2)), 0.354)
    assert near(30 * 1e-3 / (1 - 1e-3), 0.030)
    assert near(2e-7 * 5 * 4 / 0.1, 4e-5)
    # difficult
    assert near(2 * 0.5 * 0.4, 0.4)
    v = math.sqrt(2 * e * 1000 / mp)
    assert near(v, 4.38e5) and near(mp * v / (e * 0.1), 0.0457)
    n = 8e-3 / (mu0 * 4)
    assert near(n, 1592) and near(n * 0.6, 955)
    assert near(1e-3 * (1 + 100 / 0.1), 1.001)
    assert near(2e-7 * 10 * 0.01 / 0.02 ** 2, 5e-5) and near(2e-7 * 10 / 0.02, 1e-4) and near(2e-7 * 10 / 0.04, 5e-5)
    assert near(50 * 0.5 * 1e-3 * 0.2, 5e-3) and near(5e-3 / 0.01, 0.5)
    assert near(2e-7 * 25 / 0.1 + 2e-7 * 25 / 0.2, 7.5e-5)
    assert near(math.sqrt(22 / 20), 1.049)
    assert near(2e-7 * 50 * 50 / 0.02, 0.025) and near(0.025 / 9.8, 2.55e-3)
    assert near(4e-3 * 25 / (1 - 4e-3), 0.1004) and near(20 / 4e-3 - 25, 4975)
    vperp, vpar = 4e6 * 0.5, 4e6 * math.cos(math.radians(30))
    T = 2 * math.pi * me / (e * 1e-3)
    assert near(me * vperp / (e * 1e-3), 0.01138) and near(T, 3.57e-8) and near(vpar * T, 0.1237)
    assert near(mu0 * 4 / (4 * 0.05), 2.51e-5) and near(mu0 * 4 / (2 * 0.05), 5.03e-5)


check()

QS = [
    # ===================== EASY =====================
    M(LF, "rest", 1, "easy", "The magnetic force on a charge at rest in a magnetic field is", [
        ("zero", True, "F = qvB sin θ and v = 0."),
        ("qB", False, "The force needs the charge to move."),
        ("maximum", False, "No motion, no magnetic force."),
        ("along the field", False, "It's zero."),
    ]),
    M(SO, "formula", 1, "easy", "The magnetic field inside a long solenoid with n turns per unit length carrying current I is", [
        ("μ₀nI", True, "From Ampere's law."),
        ("μ₀I/2πr", False, "That's a long straight wire."),
        ("μ₀nI/2", False, "That's at the ends."),
        ("μ₀I/2R", False, "That's the centre of a loop."),
    ]),
    M(PC, "opposite", 1, "easy", "Two long parallel wires carry currents in opposite directions. They", [
        ("repel each other", True, "Unlike currents repel."),
        ("attract each other", False, "That's for currents in the same direction."),
        ("feel no force", False, "Each is in the other's field."),
        ("twist about their midpoint", False, "The forces push them apart."),
    ]),
    AR(GV, "ar-shunt", "easy",
       "A galvanometer is converted into an ammeter by connecting a low resistance in parallel with it.",
       "Most of the current then flows through the low resistance, so only a small current passes through the coil.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(AL, "ar-radial", "easy",
       "The magnetic field of a long straight wire falls off as 1/r.",
       "The magnetic field of a long straight wire points radially away from the wire.", 2, [
        "R is false: the field lines are circles round the wire.",
        "R is false.",
        "Correct. A is true; R is false (the field is circular, not radial).",
        "A is true.",
    ]),
    AR(LF, "ar-along", "easy",
       "A charged particle moving along a magnetic field line feels no magnetic force.",
       "The SI unit of magnetic field is the tesla.", 1, [
        "Both are true, but the unit doesn't explain A (sin 0° = 0 does).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(LF, "electron-e", 2, "easy",
      "An electron moves at 3 × 10⁶ m s⁻¹ perpendicular to a field of 0.1 T. Find the force on it. How would the force on a proton at the same velocity differ?",
      "F = qvB = 1.6 × 10⁻¹⁹ × 3 × 10⁶ × 0.1 = 4.8 × 10⁻¹⁴ N.\n"
      "A proton feels a force of the same size but in the opposite direction, since its charge is opposite."),
    Q(BS, "coil-e", 2, "easy",
      "A circular coil of 50 turns and radius 10 cm carries 2 A. Find the field at its centre.",
      "B = μ₀NI/2R = 4π × 10⁻⁷ × 50 × 2/(2 × 0.1).\n"
      "B ≈ 6.3 × 10⁻⁴ T, along the axis of the coil."),
    Q(GV, "voltmeter-e", 2, "easy",
      "A galvanometer of resistance 100 Ω gives full-scale deflection at 1 mA. How can it be made into a voltmeter of range 0–3 V?",
      "The series resistance needed is R = V/I_g − G = 3/(1 × 10⁻³) − 100 = 2900 Ω.\n"
      "A 2900 Ω resistor must be connected in series with the galvanometer."),
    Q(CM, "proton-e", 3, "easy",
      "A proton (m = 1.67 × 10⁻²⁷ kg) moves at 2 × 10⁶ m s⁻¹ perpendicular to a field of 0.2 T. Find the radius of its path, its period and its frequency.",
      "The radius is r = mv/qB = 1.67 × 10⁻²⁷ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 0.2) ≈ 0.10 m.\n"
      "The period is T = 2πm/qB = 2π × 1.67 × 10⁻²⁷/(3.2 × 10⁻²⁰) ≈ 3.3 × 10⁻⁷ s.\n"
      "The frequency is 1/T ≈ 3.0 × 10⁶ Hz (3 MHz)."),
    Q(FC, "angles-e", 3, "easy",
      "A wire 20 cm long carrying 4 A is placed in a uniform field of 0.5 T. Find the force on it when it is (a) perpendicular to the field, (b) at 30° to it, (c) along it.",
      "(a) Perpendicular to the field, F = IlB = 4 × 0.2 × 0.5 = 0.4 N.\n"
      "(b) At 30°, F = IlB sin 30° = 0.4 × 0.5 = 0.2 N.\n"
      "(c) Along the field, sin 0° = 0, so there is no force."),
    Q(LT, "coil-e", 3, "easy",
      "A coil of 100 turns and area 50 cm² carries 1 A in a field of 0.2 T. Find its magnetic moment, the largest torque on it, and the torque when its normal is at 60° to the field.",
      "The magnetic moment is m = NIA = 100 × 1 × 5 × 10⁻³ = 0.5 A m².\n"
      "The largest torque, with the normal at 90° to B, is mB = 0.5 × 0.2 = 0.1 N m.\n"
      "At 60°, τ = mB sin 60° ≈ 0.087 N m."),
    CASE(SO, "mri-e", "easy",
         "A laboratory electromagnet is a long solenoid 1.5 m long with 3000 turns of wire, carrying a current of 50 A. Well inside it, the field is uniform.",
         [("The number of turns per metre is", [
             ("2000", True, "3000/1.5."),
             ("3000", False, "That's the total; divide by the length."),
             ("4500", False, "Divide, don't multiply."),
             ("1500", False, "3000/1.5 = 2000."),
         ]),
          ("The field inside is about", [
              ("0.13 T", True, "μ₀nI = 4π × 10⁻⁷ × 2000 × 50."),
              ("1.3 T", False, "Check the powers of ten."),
              ("0.063 T", False, "That's at the ends (half)."),
              ("0.19 T", False, "Use n = 2000, not 3000."),
          ]),
          ("If the current is doubled, the field inside", [
              ("doubles", True, "B ∝ I."),
              ("quadruples", False, "B ∝ I, not I²."),
              ("stays the same", False, "B depends on I."),
              ("halves", False, "More current, more field."),
          ]),
          ("The field just outside the middle of the solenoid is", [
              ("nearly zero", True, "Fields of neighbouring turns cancel outside."),
              ("equal to the field inside", False, "It's almost zero outside."),
              ("half the field inside", False, "That's at the ends, on the axis."),
              ("twice the field inside", False, "It's much weaker."),
          ])]),
    CASE(CM, "beam-e", "easy",
         "In a lab demonstration, a beam of electrons moving at 1 × 10⁷ m s⁻¹ enters a uniform magnetic field of 1 × 10⁻³ T at right angles to it. The beam glows as it passes through low-pressure gas. (m = 9.1 × 10⁻³¹ kg)",
         [("Inside the field, the beam follows", [
             ("a circle", True, "The force is perpendicular to v."),
             ("a parabola", False, "That's a uniform electric field."),
             ("a straight line", False, "The force bends it."),
             ("a helix", False, "Only if v has a component along B."),
         ]),
          ("The radius of the circle is about", [
              ("5.7 cm", True, "mv/eB = 9.1 × 10⁻²⁴/1.6 × 10⁻²²."),
              ("57 m", False, "Check the powers of ten."),
              ("0.57 mm", False, "mv/eB ≈ 0.057 m."),
              ("1.7 cm", False, "Compute mv/eB."),
          ]),
          ("As the electrons go round, their speed", [
              ("stays the same", True, "The magnetic force does no work."),
              ("increases", False, "No work is done on them."),
              ("decreases", False, "No work is done on them."),
              ("changes direction only at the edges", False, "Its size stays constant; its direction changes continuously."),
          ]),
          ("If faster electrons are used, the time for one revolution", [
              ("stays the same", True, "T = 2πm/eB."),
              ("decreases", False, "Bigger circle, same time."),
              ("increases", False, "T doesn't depend on v."),
              ("becomes zero", False, "T is fixed by m, e and B."),
          ])]),
    CASE(GV, "meter-e", "easy",
         "A moving coil galvanometer has a coil resistance of 40 Ω and gives full-scale deflection for a current of 2 mA. Its coil turns in a radial magnetic field.",
         [("The radial field ensures that", [
             ("the torque on the coil is NIAB at every angle, so the scale is linear", True, "The plane of the coil stays parallel to B."),
             ("no current flows through the coil", False, "The current produces the torque."),
             ("the coil doesn't need a spring", False, "The spring gives the restoring torque."),
             ("the deflection is proportional to I²", False, "It's proportional to I."),
         ]),
          ("To make an ammeter of range 0–2 A, connect", [
              ("about 0.04 Ω in parallel", True, "r = I_gG/(I − I_g) = 0.08/1.998."),
              ("about 0.04 Ω in series", False, "A shunt goes in parallel."),
              ("about 960 Ω in series", False, "That's for a voltmeter."),
              ("about 40 Ω in parallel", False, "The shunt must be much smaller."),
          ]),
          ("To make a voltmeter of range 0–10 V, connect", [
              ("4960 Ω in series", True, "V/I_g − G = 5000 − 40."),
              ("5000 Ω in parallel", False, "The resistor goes in series."),
              ("4960 Ω in parallel", False, "It must be in series."),
              ("40 Ω in series", False, "That's G itself."),
          ]),
          ("The ammeter made this way is connected in a circuit", [
              ("in series with the component", True, "It must carry the same current."),
              ("in parallel with the component", False, "That's how a voltmeter is connected."),
              ("across the cell", False, "A low-resistance meter across a cell would short it."),
              ("in either way", False, "An ammeter goes in series."),
          ])]),
    Q(SO, "ampere-e", 5, "easy",
      "State Ampere's circuital law. Use it to derive the magnetic field (a) of a long straight wire, (b) inside a long solenoid.",
      "Ampere's law: the line integral of B around any closed loop equals μ₀ times the total current threading the loop, ∮B·dl = μ₀I.\n"
      "(a) For a long straight wire, the field lines are circles centred on the wire, with B constant along each; taking a circle of radius r, B × 2πr = μ₀I, so B = μ₀I/2πr.\n"
      "(b) For a long solenoid, the field inside is uniform and along the axis and the field outside is nearly zero; take a rectangle with one side of length h inside.\n"
      "Only the inside side contributes to the integral, giving Bh, and the rectangle is threaded by nh turns, so the enclosed current is nhI.\n"
      "So Bh = μ₀nhI, giving B = μ₀nI inside the solenoid."),
    Q(LT, "derive-e", 5, "easy",
      "Derive an expression for the torque on a rectangular current loop in a uniform magnetic field. Express it in vector form and describe the positions of equilibrium.",
      "Take a rectangular loop with sides a and b carrying current I, with its normal at angle θ to a uniform field B.\n"
      "The forces on the two sides of length a are equal, opposite and along the same line, so they cancel; the forces on the sides of length b are each IbB, equal and opposite.\n"
      "These form a couple with perpendicular separation a sin θ, so the torque is τ = IbB × a sin θ = IAB sin θ, or NIAB sin θ for N turns.\n"
      "With the magnetic moment m = NIA along the normal, τ = m × B, and the net force on the loop is zero.\n"
      "The torque is zero when m is parallel to B (stable equilibrium) or antiparallel to it (unstable equilibrium)."),
    Q(CM, "derive-e", 5, "easy",
      "Show that a charged particle moving perpendicular to a uniform magnetic field moves in a circle. Derive its radius and period. Describe its path if it enters at an angle to the field.",
      "The magnetic force q(v × B) is always perpendicular to the velocity and has constant size qvB, so it changes only the direction of motion and the speed stays constant.\n"
      "This force acts as the centripetal force: qvB = mv²/r, so the radius is r = mv/qB.\n"
      "The period is T = 2πr/v = 2πm/qB, which doesn't depend on the speed.\n"
      "If the particle enters at an angle, the component of velocity along B is unaffected, while the perpendicular component gives circular motion.\n"
      "So it moves along a helix, with radius mv⊥/qB and pitch v∥T = 2πmv∥/qB."),

    # ===================== AVERAGE =====================
    M(CM, "double-v", 1, "average", "The speed of a charged particle moving at right angles to a uniform field is doubled. The radius of its path", [
        ("doubles", True, "r = mv/qB."),
        ("halves", False, "r ∝ v."),
        ("stays the same", False, "r depends on v; it's T that doesn't."),
        ("quadruples", False, "r ∝ v, not v²."),
    ]),
    M(LA, "ratio", 1, "average", "The field on the axis of a circular loop at a distance equal to its radius from the centre, compared with the field at the centre, is", [
        ("1/(2√2) times", True, "R³/(2R²)^{3/2}."),
        ("1/2 times", False, "Work out (x² + R²)^{3/2} at x = R."),
        ("1/4 times", False, "The power is 3/2, not 2."),
        ("the same", False, "It falls along the axis."),
    ]),
    M(PC, "ampere", 1, "average", "Two long parallel wires 1 m apart in vacuum each carry 1 A. The force per metre on each is", [
        ("2 × 10⁻⁷ N", True, "This defines the ampere."),
        ("4π × 10⁻⁷ N", False, "That's μ₀ in SI units."),
        ("1 N", False, "It's very small."),
        ("10⁻⁷ N", False, "μ₀/2π = 2 × 10⁻⁷."),
    ]),
    AR(SO, "ar-radius", "average",
       "The field inside a long solenoid does not depend on its radius.",
       "By Ampere's law, B = μ₀nI, which contains only the turns per unit length and the current.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(LD, "ar-charges", "average",
       "A current loop behaves like a magnetic dipole.",
       "A current loop carries a north magnetic charge on one face and a south magnetic charge on the other.", 2, [
        "R is false: there are no magnetic charges; the dipole comes from the circulating current.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(FC, "ar-loop", "average",
       "The net force on a closed current loop in a uniform field is greatest when its plane is parallel to the field.",
       "The torque on a current loop in a uniform field is always zero.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: the net force is always zero in a uniform field.",
        "Correct. The net force is always zero, and the torque generally isn't.",
    ]),
    Q(AL, "wire-m", 2, "average",
      "A long straight wire carries 20 A. Find the field 4 cm from it, and the distance at which the field is half as strong.",
      "B = μ₀I/2πr = 2 × 10⁻⁷ × 20/0.04 = 1 × 10⁻⁴ T.\n"
      "Since B ∝ 1/r, the field is half as strong at twice the distance, 8 cm."),
    Q(LA, "axis-m", 2, "average",
      "A circular loop of radius 4 cm carries 3 A. Find the field on its axis 3 cm from its centre.",
      "Here x² + R² = 0.0009 + 0.0016 = 0.0025 m², so (x² + R²)^{3/2} = 0.05³ = 1.25 × 10⁻⁴ m³.\n"
      "B = μ₀IR²/2(x² + R²)^{3/2} = 4π × 10⁻⁷ × 3 × 0.0016/(2 × 1.25 × 10⁻⁴) ≈ 2.4 × 10⁻⁵ T."),
    Q(CM, "deuteron-m", 2, "average",
      "A proton and a deuteron (same charge, twice the mass) have the same kinetic energy and move perpendicular to the same field. Find the ratio of the radii of their paths.",
      "The radius is r = mv/qB = √(2mK)/qB, so for equal K and q, r ∝ √m.\n"
      "So r_p : r_d = 1 : √2."),
    Q(PC, "null-m", 3, "average",
      "Two long parallel wires 20 cm apart carry 8 A and 2 A in the same direction. Find the force per metre between them, and the point between them where the magnetic field is zero.",
      "The force per metre is f = 2 × 10⁻⁷ × 8 × 2/0.2 = 1.6 × 10⁻⁵ N m⁻¹, and it is attractive.\n"
      "Between the wires, their fields are opposite, so they cancel where 8/x = 2/(0.2 − x), x being the distance from the 8 A wire.\n"
      "This gives 1.6 − 8x = 2x, so x = 0.16 m: 16 cm from the 8 A wire (4 cm from the 2 A wire)."),
    Q(GV, "sens-m", 3, "average",
      "A galvanometer coil has 100 turns of area 4 cm² in a radial field of 0.25 T. The spring constant is 2 × 10⁻⁶ N m rad⁻¹ and the coil resistance is 50 Ω. Find its current sensitivity, the deflection for 0.1 mA, and its voltage sensitivity.",
      "The current sensitivity is NAB/k = 100 × 4 × 10⁻⁴ × 0.25/(2 × 10⁻⁶) = 5000 rad A⁻¹.\n"
      "For 0.1 mA, the deflection is 5000 × 10⁻⁴ = 0.5 rad (about 29°).\n"
      "The voltage sensitivity is (NAB/k)/R = 5000/50 = 100 rad V⁻¹."),
    Q(LD, "orbit-m", 3, "average",
      "In a hydrogen atom, the electron moves in a circle of radius 0.53 × 10⁻¹⁰ m at 2.2 × 10⁶ m s⁻¹. Find the equivalent current and the magnetic moment of the orbit.",
      "The electron goes round v/2πr times per second, so the current is I = ev/2πr.\n"
      "I = 1.6 × 10⁻¹⁹ × 2.2 × 10⁶/(2π × 0.53 × 10⁻¹⁰) ≈ 1.1 × 10⁻³ A.\n"
      "The magnetic moment is m = Iπr² = evr/2 = 1.6 × 10⁻¹⁹ × 2.2 × 10⁶ × 0.53 × 10⁻¹⁰/2 ≈ 9.3 × 10⁻²⁴ A m²."),
    CASE(PC, "busbar-m", "average",
         "In a power station, two long parallel copper bars 5 cm apart carry 1000 A each, in opposite directions, to and from a large generator. They must be clamped firmly.",
         [("The force per metre on each bar is", [
             ("4 N", True, "2 × 10⁻⁷ × 10⁶/0.05."),
             ("0.04 N", False, "Check the powers of ten."),
             ("40 N", False, "f = 2 × 10⁻⁷ I²/d."),
             ("4 × 10⁻³ N", False, "I² = 10⁶."),
         ]),
          ("The bars", [
              ("repel each other", True, "Opposite currents repel."),
              ("attract each other", False, "That's for currents in the same direction."),
              ("feel no force", False, "Each is in the other's field."),
              ("twist", False, "The force pushes them apart."),
          ]),
          ("If the bars are moved to 10 cm apart, the force per metre becomes", [
              ("2 N", True, "f ∝ 1/d."),
              ("1 N", False, "It's 1/d, not 1/d²."),
              ("8 N", False, "Larger d, smaller force."),
              ("4 N", False, "It depends on d."),
          ]),
          ("During a fault, the current briefly rises to 4000 A. The force per metre becomes", [
              ("64 N", True, "f ∝ I_aI_b: 16 times."),
              ("16 N", False, "Both currents rise 4 times."),
              ("8 N", False, "f ∝ I²."),
              ("4 N", False, "f depends on the currents."),
          ])]),
    CASE(CM, "helix-m", "average",
         "A proton moving at 3 × 10⁶ m s⁻¹ enters a uniform field of 0.3 T at 60° to the field direction. (m = 1.67 × 10⁻²⁷ kg)",
         [("The proton's path is", [
             ("a helix with its axis along the field", True, "v∥ is unchanged; v⊥ gives circles."),
             ("a circle", False, "There's a component along B."),
             ("a straight line", False, "The perpendicular component is bent."),
             ("a parabola", False, "That's an electric field."),
         ]),
          ("The radius of the helix is about", [
              ("9 cm", True, "mv sin 60°/qB."),
              ("10.4 cm", False, "Use only v⊥ = v sin 60°."),
              ("5.2 cm", False, "v⊥ = v sin 60°, not v cos 60°."),
              ("0.9 cm", False, "Check the powers of ten."),
          ]),
          ("The time for one turn is about", [
              ("0.22 μs", True, "2πm/qB."),
              ("2.2 μs", False, "2π × 1.67 × 10⁻²⁷/4.8 × 10⁻²⁰."),
              ("0.022 μs", False, "Check the powers of ten."),
              ("It depends on the angle", False, "T doesn't depend on v or the angle."),
          ]),
          ("The pitch of the helix is about", [
              ("33 cm", True, "v cos 60° × T = 1.5 × 10⁶ × 2.19 × 10⁻⁷."),
              ("57 cm", False, "Use v∥ = v cos 60°."),
              ("9 cm", False, "That's the radius."),
              ("3.3 cm", False, "Check the powers of ten."),
          ])]),
    CASE(BS, "cancel-m", "average",
         "To cancel the horizontal component of the Earth's field (3.5 × 10⁻⁵ T) at a point, a student places a flat circular coil of 20 turns and radius 10 cm there, with its axis along that component, so the point is at the coil's centre.",
         [("The field at the centre of the coil, for current I, is", [
             ("μ₀NI/2R", True, "N times the single-loop value."),
             ("μ₀I/2R", False, "There are 20 turns."),
             ("μ₀NI/2πR", False, "That's a straight wire's form."),
             ("μ₀nI", False, "That's a long solenoid."),
         ]),
          ("The current needed is about", [
              ("0.28 A", True, "I = 2RB/μ₀N."),
              ("2.8 A", False, "Check the powers of ten."),
              ("5.6 A", False, "Include all 20 turns."),
              ("0.028 A", False, "I = 7 × 10⁻⁶/2.5 × 10⁻⁵."),
          ]),
          ("For the fields to cancel, the coil's field at the centre must", [
              ("point opposite to the Earth's horizontal field", True, "Equal and opposite."),
              ("point along the Earth's horizontal field", False, "That doubles it."),
              ("be vertical", False, "It must be along the same line, opposite."),
              ("be perpendicular to the Earth's field", False, "Then they wouldn't cancel."),
          ]),
          ("At a point on the axis 10 cm from the centre, the coil's field is", [
              ("about 0.35 of its value at the centre, so cancellation fails there", True, "1/(2√2)."),
              ("the same as at the centre", False, "It falls along the axis."),
              ("zero", False, "It's weaker, not zero."),
              ("twice as large", False, "It weakens with distance."),
          ])]),
    Q(LA, "derive-m", 5, "average",
      "Using the Biot–Savart law, derive the magnetic field at a point on the axis of a circular current loop. Find the field at the centre and show that far away it behaves like a dipole field.",
      "Each element dl of a loop of radius R is at distance √(x² + R²) from a point P on the axis, and dl is perpendicular to the line joining it to P.\n"
      "By the Biot–Savart law, each element gives dB = μ₀I dl/4π(x² + R²), at right angles to that line.\n"
      "The components perpendicular to the axis cancel for opposite elements; the axial components dB × R/√(x² + R²) add, giving B = μ₀IR²/2(x² + R²)^{3/2}.\n"
      "At the centre (x = 0), this gives B = μ₀I/2R.\n"
      "For x ≫ R, B ≈ μ₀IR²/2x³ = (μ₀/4π)(2m/x³) with m = IπR², the same form as an electric dipole's axial field, so the loop is a magnetic dipole."),
    Q(GV, "full-m", 5, "average",
      "Explain the principle and working of a moving coil galvanometer. Why is the field radial? A galvanometer of resistance 30 Ω gives full-scale deflection at 1 mA: how can it be converted into an ammeter of range 0–1 A?",
      "Principle: a current-carrying coil in a magnetic field experiences a torque, which here is balanced by the restoring torque of a spring.\n"
      "The coil of N turns and area A carries current I in field B, so the torque NIAB turns it until the spring torque kφ balances it, giving φ = (NAB/k)I.\n"
      "The field is made radial by curved pole pieces and a soft iron core, so the plane of the coil is always along B and the torque is NIAB at every angle, giving a linear scale.\n"
      "To convert it into an ammeter, a small shunt is connected in parallel: r_s = I_gG/(I − I_g) = 10⁻³ × 30/(1 − 0.001).\n"
      "So r_s ≈ 0.03 Ω, connected in parallel with the galvanometer."),
    Q(PC, "derive-m", 5, "average",
      "Derive an expression for the force per unit length between two long parallel current-carrying wires. Define the ampere. Find the force on 2 m of each of two wires 10 cm apart carrying 5 A and 4 A in the same direction.",
      "Wire a carrying I_a produces a field B_a = μ₀I_a/2πd at wire b, perpendicular to b.\n"
      "A length L of wire b carrying I_b feels a force I_bLB_a, so the force per unit length is μ₀I_aI_b/2πd, attractive for like currents and repulsive for unlike currents.\n"
      "One ampere is the current which, in each of two long parallel wires 1 m apart in vacuum, gives a force of 2 × 10⁻⁷ N per metre on each.\n"
      "Here the force per metre is 2 × 10⁻⁷ × 5 × 4/0.1 = 4 × 10⁻⁵ N m⁻¹.\n"
      "So on 2 m of each wire, the force is 8 × 10⁻⁵ N, attractive."),

    # ===================== DIFFICULT =====================
    M(FC, "curved", 1, "difficult", "A wire of any shape joins points A and B, 0.5 m apart, and carries 2 A in its plane, which is perpendicular to a uniform field of 0.4 T. The net force on it is", [
        ("0.4 N", True, "Only the straight line AB matters: IlB = 2 × 0.5 × 0.4."),
        ("zero", False, "That's for a closed loop."),
        ("it depends on the shape", False, "In a uniform field, it doesn't."),
        ("0.8 N", False, "Use l = 0.5 m."),
    ]),
    M(AL, "half-radius", 1, "difficult", "A long wire of radius a carries a current spread uniformly over its cross-section. The field at r = a/2 is", [
        ("half the field at the surface", True, "Inside, B ∝ r."),
        ("twice the field at the surface", False, "Inside, B rises from zero at the axis."),
        ("zero", False, "Only at the axis."),
        ("the same as at the surface", False, "B ∝ r inside."),
    ]),
    M(CM, "momentum", 1, "difficult", "A proton and an alpha particle with equal momenta move perpendicular to the same field. The ratio r_p : r_α is", [
        ("2 : 1", True, "r = p/qB; the alpha has twice the charge."),
        ("1 : 2", False, "Larger charge, smaller radius."),
        ("1 : 1", False, "Equal p but different q."),
        ("4 : 1", False, "r ∝ 1/q at fixed p."),
    ]),
    AR(LT, "ar-stable", "difficult",
       "A current loop in a uniform field is in stable equilibrium when its magnetic moment is parallel to the field.",
       "In that position the torque is zero, and a small rotation produces a torque that turns it back.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(PC, "ar-beams", "difficult",
       "Two parallel beams of electrons moving in the same direction at ordinary speeds repel each other.",
       "Parallel currents in the same direction attract each other.", 1, [
        "Both are true, but R doesn't explain A: R predicts attraction. The electric repulsion between the electrons is much larger than the magnetic attraction at low speeds.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CM, "ar-period", "difficult",
       "The period of revolution of a charged particle in a uniform magnetic field doesn't depend on its speed.",
       "The radius of its circular path doesn't depend on its speed.", 2, [
        "R is false: r = mv/qB grows with v.",
        "R is false.",
        "Correct. A is true; R is false. The radius grows with v, so the time stays the same.",
        "A is true.",
    ]),
    Q(LF, "accelerated-d", 2, "difficult",
      "A proton is accelerated from rest through 1000 V and then enters a field of 0.1 T at right angles. Find the radius of its path. (m = 1.67 × 10⁻²⁷ kg)",
      "Its speed is v = √(2qV/m) = √(2 × 1.6 × 10⁻¹⁹ × 1000/1.67 × 10⁻²⁷) ≈ 4.4 × 10⁵ m s⁻¹.\n"
      "The radius is r = mv/qB = 1.67 × 10⁻²⁷ × 4.4 × 10⁵/(1.6 × 10⁻¹⁹ × 0.1) ≈ 4.6 cm."),
    Q(SO, "turns-d", 2, "difficult",
      "A solenoid 60 cm long must give a field of 8 × 10⁻³ T inside it with a current of 4 A. How many turns does it need?",
      "From B = μ₀nI, n = B/(μ₀I) = 8 × 10⁻³/(4π × 10⁻⁷ × 4) ≈ 1590 turns per metre.\n"
      "So the total number of turns is about 1590 × 0.6 ≈ 955."),
    Q(GV, "range-d", 2, "difficult",
      "A galvanometer of resistance 100 Ω gives full-scale deflection at 1 mA. A 0.1 Ω shunt is connected across it. What is the range of the ammeter formed?",
      "The voltage across both is the same at full scale: I_gG = (I − I_g)S, so I = I_g(1 + G/S).\n"
      "I = 10⁻³ × (1 + 100/0.1) = 10⁻³ × 1001 ≈ 1.0 A."),
    Q(AL, "thick-d", 3, "difficult",
      "A long wire of radius 2 cm carries 10 A spread uniformly over its cross-section. Find the field at 1 cm, 2 cm and 4 cm from the axis.",
      "Inside, B = μ₀Ir/2πa², so at 1 cm B = 2 × 10⁻⁷ × 10 × 0.01/0.0004 = 5 × 10⁻⁵ T.\n"
      "At the surface (2 cm), B = μ₀I/2πa = 2 × 10⁻⁷ × 10/0.02 = 1 × 10⁻⁴ T.\n"
      "Outside, at 4 cm, B = μ₀I/2πr = 2 × 10⁻⁷ × 10/0.04 = 5 × 10⁻⁵ T."),
    Q(LT, "spring-d", 3, "difficult",
      "A coil of 50 turns and area 10 cm² carries 0.5 A in a radial field of 0.2 T. It is attached to a spring of torsion constant 0.01 N m rad⁻¹. Find the torque on it and the angle through which it turns.",
      "In a radial field, the plane of the coil is always parallel to B, so the torque is NIAB = 50 × 0.5 × 10⁻³ × 0.2 = 5 × 10⁻³ N m.\n"
      "At equilibrium, this equals the spring's restoring torque kφ.\n"
      "So φ = 5 × 10⁻³/0.01 = 0.5 rad, about 29°."),
    Q(PC, "three-d", 3, "difficult",
      "Three long parallel wires A, B and C lie in a plane, 10 cm apart in that order, each carrying 5 A in the same direction. Find the force per metre on B and on A.",
      "B is pulled equally towards A and towards C by forces of 2 × 10⁻⁷ × 25/0.1 = 5 × 10⁻⁵ N m⁻¹, so the net force on B is zero.\n"
      "A is attracted towards B with 5 × 10⁻⁵ N m⁻¹ and towards C (20 cm away) with 2 × 10⁻⁷ × 25/0.2 = 2.5 × 10⁻⁵ N m⁻¹.\n"
      "Both act towards the other wires, so the net force on A is 7.5 × 10⁻⁵ N m⁻¹, towards B."),
    CASE(CM, "isotopes-d", "difficult",
         "Ions of two neon isotopes, mass 20 u and 22 u, each with charge +e, are accelerated from rest through the same potential difference V and then enter a uniform field B at right angles. They travel half-circles and strike a detector.",
         [("For an ion accelerated through V, the radius of its path is", [
             ("√(2mV/q)/B", True, "½mv² = qV gives v; then r = mv/qB."),
             ("2mV/qB", False, "Find v from ½mv² = qV first."),
             ("mV/qB", False, "Find v first."),
             ("√(qV/2m)/B", False, "r = mv/qB with v = √(2qV/m)."),
         ]),
          ("The ratio of the radii r₂₂ : r₂₀ is about", [
              ("1.05", True, "√(22/20)."),
              ("1.1", False, "r ∝ √m."),
              ("1.21", False, "r ∝ √m, not m²."),
              ("1", False, "The masses differ."),
          ]),
          ("If B is doubled, every radius", [
              ("halves", True, "r ∝ 1/B."),
              ("doubles", False, "Stronger field, tighter circle."),
              ("falls to a quarter", False, "r ∝ 1/B."),
              ("stays the same", False, "r depends on B."),
          ]),
          ("The ratio of the times the two ions take for their half-circles, t₂₂ : t₂₀, is", [
              ("1.1", True, "T ∝ m at the same q and B."),
              ("1.05", False, "Time depends on m, not √m."),
              ("1", False, "T = 2πm/qB depends on m."),
              ("0.91", False, "The heavier ion takes longer."),
          ])]),
    CASE(PC, "float-d", "difficult",
         "A long horizontal wire is fixed on a table and carries 50 A. A second, parallel wire carrying 50 A is free to move and floats 2 cm directly above it, held up only by the magnetic force. (g = 9.8 m s⁻²)",
         [("For the upper wire to float, the currents must be", [
             ("in opposite directions, so the wires repel", True, "The force on the upper wire must be upward."),
             ("in the same direction", False, "That would pull it down."),
             ("in either direction", False, "Direction matters."),
             ("zero", False, "Then there's no force."),
         ]),
          ("The magnetic force per metre on the upper wire is", [
              ("0.025 N m⁻¹", True, "2 × 10⁻⁷ × 2500/0.02."),
              ("0.25 N m⁻¹", False, "Check the powers of ten."),
              ("2.5 × 10⁻⁴ N m⁻¹", False, "I² = 2500."),
              ("0.0125 N m⁻¹", False, "Use μ₀/2π = 2 × 10⁻⁷."),
          ]),
          ("So the upper wire's mass per metre must be about", [
              ("2.6 g", True, "0.025/9.8 kg."),
              ("25 g", False, "Divide the force by g."),
              ("0.26 g", False, "0.025/9.8 = 2.6 × 10⁻³ kg."),
              ("250 g", False, "Divide by g."),
          ]),
          ("If the upper wire is pushed down slightly, it", [
              ("moves back up, since the repulsion grows as the gap shrinks", True, "Stable for vertical displacements."),
              ("falls onto the lower wire", False, "The repulsion increases as d falls."),
              ("stays where it is", False, "The forces no longer balance."),
              ("flies away", False, "It returns to the balance point."),
          ])]),
    CASE(GV, "multimeter-d", "difficult",
         "A multimeter uses one galvanometer of resistance 25 Ω, which gives full-scale deflection at 4 mA. A switch connects either a shunt (for current ranges) or a series resistor (for voltage ranges).",
         [("For the 0–1 A current range, the shunt is about", [
             ("0.1 Ω", True, "4 × 10⁻³ × 25/0.996."),
             ("1 Ω", False, "Check the arithmetic: 0.1/0.996."),
             ("250 Ω", False, "A shunt is small."),
             ("0.01 Ω", False, "I_gG/(I − I_g) ≈ 0.1 Ω."),
         ]),
          ("For the 0–20 V range, the series resistor is", [
              ("4975 Ω", True, "20/0.004 − 25."),
              ("5000 Ω", False, "Subtract G."),
              ("5025 Ω", False, "Subtract G, don't add it."),
              ("80 Ω", False, "V/I_g = 5000 Ω."),
          ]),
          ("The resistance of the meter on the 0–20 V range is", [
              ("5000 Ω", True, "G + R."),
              ("25 Ω", False, "Add the series resistor."),
              ("4975 Ω", False, "Include G."),
              ("0.1 Ω", False, "That's the ammeter range."),
          ]),
          ("A student accidentally connects the meter on its 0–1 A range across a 6 V battery. The likely result is", [
              ("a very large current that could damage the meter or the battery", True, "The ammeter's resistance is only about 0.1 Ω."),
              ("a reading of 6 V", False, "It's set as an ammeter."),
              ("no current", False, "Its resistance is tiny, so a huge current flows."),
              ("a reading of 1 A exactly", False, "The current would be far above 1 A."),
          ])]),
    Q(BS, "full-d", 5, "difficult",
      "State the Biot–Savart law in vector form and compare it with Coulomb's law. Use it to derive the field at the centre of a circular coil of N turns. Find the field at the centre of a semicircular wire of radius 5 cm carrying 4 A.",
      "The Biot–Savart law: a current element I dl produces at displacement r a field dB = (μ₀/4π) I dl × r/r³, of magnitude (μ₀/4π) I dl sin θ/r².\n"
      "Like Coulomb's law, it is an inverse square law obeying superposition; unlike it, the source I dl is a vector and dB is perpendicular to both dl and r.\n"
      "At the centre of a loop of radius R, every element is at distance R with dl ⊥ r, so each gives μ₀I dl/4πR² along the axis; adding over 2πR gives B = μ₀I/2R, or μ₀NI/2R for N turns.\n"
      "A semicircle is half of a loop, so its field at the centre is μ₀I/4R (the straight leads, if along the diameter, add nothing).\n"
      "B = 4π × 10⁻⁷ × 4/(4 × 0.05) ≈ 2.5 × 10⁻⁵ T."),
    Q(CM, "helix-d", 5, "difficult",
      "Explain why a charged particle entering a uniform magnetic field at an angle moves along a helix, and derive its radius and pitch. An electron enters a field of 1 × 10⁻³ T at 4 × 10⁶ m s⁻¹, at 30° to the field: find the radius and pitch. (m = 9.1 × 10⁻³¹ kg)",
      "The velocity can be split into v∥ along B, on which the magnetic force has no effect, and v⊥ across B, which gives uniform circular motion.\n"
      "The combination is a helix with radius r = mv⊥/qB, period T = 2πm/qB, and pitch p = v∥T = 2πmv∥/qB.\n"
      "Here v⊥ = 4 × 10⁶ × sin 30° = 2 × 10⁶ m s⁻¹, so r = 9.1 × 10⁻³¹ × 2 × 10⁶/(1.6 × 10⁻¹⁹ × 10⁻³) ≈ 1.1 cm.\n"
      "The period is T = 2π × 9.1 × 10⁻³¹/(1.6 × 10⁻²²) ≈ 3.6 × 10⁻⁸ s.\n"
      "With v∥ = 4 × 10⁶ × cos 30° ≈ 3.46 × 10⁶ m s⁻¹, the pitch is about 3.46 × 10⁶ × 3.6 × 10⁻⁸ ≈ 12 cm."),
    Q(LD, "full-d", 5, "difficult",
      "Show that a current loop behaves as a magnetic dipole. Derive the magnetic moment of an electron moving at speed v in a circular orbit of radius r. State one important difference between electric and magnetic dipoles.",
      "Far along its axis, a loop of radius R carrying current I produces B = μ₀IR²/2x³ = (μ₀/4π)(2m/x³), where m = IπR² = IA.\n"
      "This has the same form as the axial field of an electric dipole, and the loop also feels a torque m × B in a uniform field, so it behaves as a magnetic dipole of moment m = IA.\n"
      "An electron in an orbit of radius r at speed v goes round v/2πr times per second, so it is equivalent to a current I = ev/2πr.\n"
      "Its magnetic moment is m = Iπr² = (ev/2πr) × πr² = evr/2, directed opposite to its angular momentum since its charge is negative.\n"
      "Difference: an electric dipole is two separate charges, but isolated magnetic poles don't exist; magnetic dipoles arise from currents."),
]

from figs12p import apply
apply("moving-charges-and-magnetism", QS)
build("physics-12", "moving-charges-and-magnetism", QS)
