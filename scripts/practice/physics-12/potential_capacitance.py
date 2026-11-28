"""Class 12 Physics, Chapter 2 Electrostatic Potential and Capacitance: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/physics-12/potential_capacitance.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

EP, PP, DP, SP, EQ, PS, PE = "electric-potential", "point-potential", "dipole-potential", "system-potential", "equipotentials", "pe-system", "pe-external"
CO, DI, CA, PL, DC, CB, CE = "conductors", "dielectrics", "capacitance", "parallel-plate", "dielectric-capacitance", "capacitor-combination", "capacitor-energy"
k, e0, e = 9e9, 8.85e-12, 1.6e-19


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def ser(*cs): return 1 / sum(1 / c for c in cs)


def check():
    # easy
    assert near(k * 2e-9 / 0.3, 60) and near(3e-6 * 60, 1.8e-4)
    assert near(0.5 * 4e-6 * 50 ** 2, 5e-3) and near(4e-6 * 50, 2e-4)
    assert near(ser(3, 6), 2)
    assert near(e0 * 0.01 / 0.002, 4.425e-11) and near(4.425e-11 * 100, 4.4e-9) and near(100 / 0.002, 5e4)
    assert near(0.5 * 100e-6 * 300 ** 2, 4.5) and near(100e-6 * 300, 0.03)
    assert near(100 / 500, 0.2)  # equipotential spacing 10 V / 500 V m⁻¹ = 2 cm
    assert near(ser(2, 2, 2), 2 / 3) and near(ser(2, 2) + 2, 3)
    # medium
    assert near(k * 2e-6 * -3e-6 / 0.3, -0.18)
    assert near(4e-9 * 2e4, 8e-5) and near(k * 2e-9 / 0.2 ** 2, 450)
    assert near(ser(4, 12), 3) and near(3 * 64, 192) and near(192 / 4, 48) and near(192 / 12, 16)
    assert near(k * (4e-9 - 2e-9) / 0.3, 60) and near(4 / 0.4, 2 / 0.2)
    assert near(10e-12 * 50, 5e-10) and near(5e-10 / 50e-12, 10)
    assert near(0.5 * 10e-12 * 50 ** 2, 1.25e-8) and near((5e-10) ** 2 / (2 * 50e-12), 2.5e-9)
    assert near(3 * k * 1e-12 / 0.1, 0.27)
    assert near(60e-12 * 100, 6e-9) and near(2e-9 / 60e-12, 33.3)
    assert near(500 * e, 8e-17) and near(500 / 0.02, 2.5e4)
    assert near(6.2e-30 * 1e5, 6.2e-25) and near(2 * 6.2e-30 * 1e5, 1.24e-24)
    assert near(ser(2, 2) + 3, 4) and near(4 * 10, 40) and near(3 * 10, 30)
    assert near(k * 6e-12 / 0.5, 0.108) and near(k * 6e-12 / 0.25 - 0.108, 0.108)
    # difficult
    assert near(2 * 120 / (2 + 4), 40)
    assert near(1 / (0.5 + 0.25), 4 / 3)
    assert near(k * 2e-9 / 0.1, 180)
    assert near(2e-6 * (-30 - 50), -1.6e-4)
    assert near(k * 2e-6 / (0.2 / math.sqrt(2)), 1.27e5) and near(1e-6 * 1.27e5, 0.127)
    assert near(0.5 * e0 * 1e5 ** 2, 0.0443) and near(0.0443 * 0.02 * 1e-3, 8.85e-7)
    assert near(0.5 * (e0 * 0.02 / 1e-3) * 100 ** 2, 8.85e-7)
    assert near(4 * 100 / 6, 66.7) and near(0.5 * 4e-6 * 100 ** 2, 0.02) and near(0.5 * 6e-6 * (400 / 6) ** 2, 0.01333)
    assert near(0.02 - 0.5 * 6e-6 * (400 / 6) ** 2, 6.67e-3)
    assert near(10 / (0.5 + 0.125), 16) and near(10 / 0.5, 20)
    assert near(1e8 / 1000, 1e5) and near(10 * 1e8, 1e9)
    assert near(k * (1 * 2 + 2 * -3 + 1 * -3) * 1e-12 / 0.3, -0.21)
    assert near(2 * 1e-8 * 1e4, 2e-4)
    assert near(1e-8 * 1e4 * (math.cos(0) - math.cos(math.radians(60))), 5e-5)


check()

QS = [
    # ===================== EASY =====================
    M(CA, "farad", 1, "easy", "One farad is equal to", [
        ("one coulomb per volt", True, "C = Q/V."),
        ("one volt per coulomb", False, "That's the inverse."),
        ("one joule per coulomb", False, "That's the volt."),
        ("one coulomb per metre", False, "That's a linear charge density."),
    ]),
    M(PP, "falls", 1, "easy", "The potential due to a point charge at a distance r from it varies as", [
        ("1/r", True, "V = kq/r."),
        ("1/r²", False, "That's the field."),
        ("r", False, "It falls with distance."),
        ("1/r³", False, "That's a dipole's field at large distance."),
    ]),
    M(CB, "parallel", 1, "easy", "Two 6 μF capacitors are connected in parallel. The equivalent capacitance is", [
        ("12 μF", True, "In parallel, capacitances add."),
        ("3 μF", False, "That's series."),
        ("6 μF", False, "Parallel adds them."),
        ("36 μF", False, "Add, don't multiply."),
    ]),
    M(EQ, "work", 1, "easy", "The work done in moving a charge between two points on the same equipotential surface is", [
        ("zero", True, "W = qΔV and ΔV = 0."),
        ("positive", False, "There's no potential difference."),
        ("negative", False, "There's no potential difference."),
        ("dependent on the path taken", False, "Electrostatic work never depends on the path."),
    ]),
    AR(EQ, "ar-perp", "easy",
       "Electric field lines are perpendicular to equipotential surfaces.",
       "No work is done moving a charge along an equipotential surface, so the field has no component along it.", 0, [
        "Correct. Any component along the surface would do work.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CA, "ar-charge", "easy",
       "The capacitance of a capacitor is unchanged when the charge on it is doubled.",
       "Capacitance is proportional to the charge stored on a capacitor.", 2, [
        "R is false: C depends only on geometry and the dielectric.",
        "R is false.",
        "Correct. A is true (V doubles too); R is false.",
        "A is true.",
    ]),
    AR(CO, "ar-centre", "easy",
       "The electric field inside a charged conductor is greatest at its centre.",
       "In electrostatics, the charge on a conductor is spread uniformly through its volume.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: the field inside is zero everywhere.",
        "Correct. The field inside is zero, and the charge resides on the surface.",
    ]),
    AR(PE, "ar-min", "easy",
       "The potential energy of a dipole in a uniform field is least when it points along the field.",
       "The net force on a dipole in a uniform field is zero.", 1, [
        "Both are true, but zero net force doesn't explain where the energy is least (U = −pE cos θ does).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(PP, "point-e", 2, "easy",
      "Find the potential at 30 cm from a point charge of 2 nC. How much work is needed to bring a charge of 3 μC from infinity to that point? (k = 9 × 10⁹ N m² C⁻²)",
      "The potential is V = kq/r = 9 × 10⁹ × 2 × 10⁻⁹/0.3 = 60 V.\n"
      "The work needed is W = qV = 3 × 10⁻⁶ × 60 = 1.8 × 10⁻⁴ J."),
    Q(CA, "define-e", 2, "easy",
      "Define the capacitance of a capacitor. Name two factors on which it depends.",
      "Capacitance is the ratio of the charge on either conductor to the potential difference between them, C = Q/V.\n"
      "It depends on the size and separation of the conductors and on the dielectric between them."),
    Q(CE, "energy-e", 2, "easy",
      "A 4 μF capacitor is charged to 50 V. Find the charge on it and the energy stored.",
      "The charge on it is Q = CV = 4 × 10⁻⁶ × 50 = 2 × 10⁻⁴ C.\n"
      "The energy stored is U = ½CV² = ½ × 4 × 10⁻⁶ × 2500 = 5 × 10⁻³ J."),
    Q(CB, "two-e", 2, "easy",
      "Find the equivalent capacitance of 3 μF and 6 μF capacitors connected (a) in series, (b) in parallel.",
      "In series, 1/C = 1/3 + 1/6 = 1/2, so the equivalent capacitance is 2 μF.\n"
      "In parallel, the capacitances add, giving 3 + 6 = 9 μF."),
    Q(EP, "define-e", 3, "easy",
      "Define electric potential and potential difference. State the SI unit of each.",
      "The potential at a point is the work done by an external agent in bringing a unit positive charge slowly from infinity to that point.\n"
      "The potential difference between two points is the work done per unit positive charge in moving a test charge slowly from one to the other.\n"
      "Both are measured in volts, where one volt is one joule per coulomb."),
    Q(CO, "props-e", 3, "easy",
      "State three electrostatic properties of a conductor.",
      "The electric field inside a conductor is zero in electrostatics.\n"
      "Any net charge resides on the outer surface of the conductor, and the field just outside is perpendicular to the surface.\n"
      "The potential is the same throughout the conductor and on its surface."),
    Q(PL, "plates-e", 3, "easy",
      "A parallel plate capacitor has plates 10 cm × 10 cm, 2 mm apart in air. Find its capacitance, the charge on it at 100 V and the field between the plates. (ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)",
      "The capacitance is C = ε₀A/d = 8.85 × 10⁻¹² × 0.01/0.002 = 4.4 × 10⁻¹¹ F (about 44 pF).\n"
      "The charge at 100 V is Q = CV = 4.4 × 10⁻¹¹ × 100 = 4.4 × 10⁻⁹ C.\n"
      "The field between the plates is E = V/d = 100/0.002 = 5 × 10⁴ V m⁻¹."),
    Q(DI, "polar-e", 3, "easy",
      "Distinguish between polar and non-polar molecules. What happens to each in an external electric field?",
      "A non-polar molecule has the centres of its positive and negative charges together, so it has no permanent dipole moment.\n"
      "In a field, the charges of a non-polar molecule are pulled apart slightly, so it gets an induced dipole moment along the field.\n"
      "A polar molecule already has a permanent dipole moment; a field tends to line these dipoles up, against the disorder caused by thermal motion."),
    CASE(CE, "flash-e", "easy",
         "A camera flash unit charges a 100 μF capacitor to 300 V. When the button is pressed, the capacitor discharges through the flash tube in about a millisecond, giving a bright burst of light.",
         [("The charge stored on the capacitor is", [
             ("0.03 C", True, "Q = CV = 10⁻⁴ × 300."),
             ("3 C", False, "Convert μF to F."),
             ("3 × 10⁻⁷ C", False, "Multiply C by V."),
             ("0.3 C", False, "Check the powers of ten."),
         ]),
          ("The energy stored is", [
              ("4.5 J", True, "½CV² = ½ × 10⁻⁴ × 9 × 10⁴."),
              ("9 J", False, "Don't forget the ½."),
              ("0.015 J", False, "Square the voltage."),
              ("45 J", False, "Check the powers of ten."),
          ]),
          ("If the capacitor is charged to only 150 V, the energy becomes", [
              ("one quarter as much", True, "U ∝ V²."),
              ("half as much", False, "Energy goes as V²."),
              ("the same", False, "Energy depends on V."),
              ("twice as much", False, "Less voltage, less energy."),
          ]),
          ("The energy of a charged capacitor is stored", [
              ("in the electric field between the plates", True, "Energy density ½ε₀E²."),
              ("in the metal of the plates", False, "It's in the field."),
              ("in the connecting wires", False, "It's in the field."),
              ("in the battery that charged it", False, "It has left the battery."),
          ])]),
    CASE(EQ, "surfaces-e", "easy",
         "An equipotential surface is one on which the potential is the same everywhere. Around an isolated point charge, these surfaces are concentric spheres. In a uniform field, they are parallel planes perpendicular to the field lines.",
         [("The equipotential surfaces of a uniform field pointing along +x are", [
             ("planes perpendicular to the x-axis", True, "They are perpendicular to the field."),
             ("planes containing the x-axis", False, "These would be parallel to the field."),
             ("spheres", False, "That's a point charge."),
             ("cylinders", False, "That's a line charge."),
         ]),
          ("In a uniform field of 500 V m⁻¹, equipotentials 10 V apart are separated by", [
              ("2 cm", True, "d = ΔV/E = 10/500 m."),
              ("50 m", False, "Divide ΔV by E."),
              ("5 cm", False, "10/500 = 0.02 m."),
              ("0.5 cm", False, "10/500 = 0.02 m."),
          ]),
          ("The field always points", [
              ("towards decreasing potential", True, "E = −dV/dr."),
              ("towards increasing potential", False, "The minus sign says decreasing."),
              ("along an equipotential surface", False, "It's perpendicular to them."),
              ("in no fixed direction", False, "It points down the potential."),
          ]),
          ("Two equipotential surfaces cannot intersect because", [
              ("a point would then have two different potentials", True, "Each point has one potential."),
              ("charges would move along them", False, "No work is done along them."),
              ("field lines are closed curves", False, "Electrostatic lines aren't closed."),
              ("the field is zero there", False, "The reason is single-valued potential."),
          ])]),
    CASE(CO, "box-e", "easy",
         "Delicate instruments are often kept inside closed metal boxes. When the box is placed in a strong external field, charges on the box rearrange themselves so that the field inside the box is zero. This is called electrostatic shielding.",
         [("The induced charges on the box reside", [
             ("on its outer surface", True, "Charge on a conductor sits on the surface."),
             ("uniformly through the metal", False, "There's no charge inside a conductor."),
             ("on the instrument inside", False, "The instrument is shielded."),
             ("only at the corners", False, "They cover the outer surface (denser at sharp corners)."),
         ]),
          ("Just outside the surface of the box, the field is", [
              ("perpendicular to the surface", True, "Otherwise charges would move along it."),
              ("parallel to the surface", False, "That would move surface charges."),
              ("zero", False, "Only inside is it zero."),
              ("at 45° to the surface", False, "It's normal."),
          ]),
          ("If the surface charge density at a point is σ, the field just outside is", [
              ("σ/ε₀", True, "From Gauss's law with a small pillbox."),
              ("σ/2ε₀", False, "That's a thin sheet with both sides open."),
              ("2σ/ε₀", False, "It's σ/ε₀."),
              ("zero", False, "That's inside."),
          ]),
          ("During a lightning storm, the safest place among these is", [
              ("inside a car with the windows closed", True, "The metal body shields its inside."),
              ("under a tall tree", False, "Tall objects attract strikes."),
              ("in an open field", False, "You'd be the tallest object."),
              ("on a hilltop", False, "High ground is risky."),
          ])]),
    CASE(CB, "network-e", "easy",
         "A student has three identical 2 μF capacitors and connects them in different ways to get different capacitances.",
         [("All three in series give", [
             ("2/3 μF", True, "C/n."),
             ("6 μF", False, "That's parallel."),
             ("2 μF", False, "Series reduces it."),
             ("1 μF", False, "1/C = 3/2."),
         ]),
          ("All three in parallel give", [
              ("6 μF", True, "nC."),
              ("2/3 μF", False, "That's series."),
              ("2 μF", False, "Parallel adds."),
              ("4 μF", False, "Add all three."),
          ]),
          ("Two in series, with the third in parallel with that pair, give", [
              ("3 μF", True, "1 μF + 2 μF."),
              ("4 μF", False, "The pair in series is 1 μF."),
              ("1.5 μF", False, "Add the third in parallel."),
              ("2/3 μF", False, "That's all in series."),
          ]),
          ("In a series combination, each capacitor has the same", [
              ("charge", True, "Charge passes on by induction."),
              ("voltage only if they differ", False, "Equal capacitors share the voltage equally, but it's the charge that's always equal."),
              ("energy, always", False, "Energy depends on each C."),
              ("capacitance, always", False, "Not necessarily."),
          ])]),
    Q(PL, "derive-e", 5, "easy",
      "Derive an expression for the capacitance of a parallel plate capacitor. How does it change when a dielectric of constant K fills the gap?",
      "Let each plate have area A and the separation be d, with charges +Q and −Q, so the surface charge density is σ = Q/A.\n"
      "Between the plates, the fields of the two sheets add to give a uniform field E = σ/ε₀ = Q/(ε₀A); outside, they cancel.\n"
      "The potential difference is V = Ed = Qd/(ε₀A).\n"
      "So the capacitance is C = Q/V = ε₀A/d, assuming d is small compared with the plate size.\n"
      "With a dielectric of constant K filling the gap, the field is reduced by K for the same charge, so C = Kε₀A/d."),
    Q(PP, "derive-e", 5, "easy",
      "Derive an expression for the potential at a distance r from a point charge q. Sketch how V and E vary with r, and explain the difference.",
      "The field of the charge at distance r′ is kq/r′², directed radially outwards.\n"
      "The work done against it in bringing a unit positive charge from infinity to r is W = −∫kq/r′² dr′ from ∞ to r = kq/r.\n"
      "So the potential is V = q/(4πε₀r).\n"
      "Both graphs are curves that fall towards zero as r increases, never touching the axis.\n"
      "V falls as 1/r while E falls as 1/r², so the field drops off more quickly than the potential."),
    Q(CB, "derive-e", 5, "easy",
      "Derive the formulas for the equivalent capacitance of capacitors in series and in parallel.",
      "In series, each capacitor carries the same charge Q, because the inner plates are charged by induction.\n"
      "The voltages add: V = Q/C₁ + Q/C₂ + Q/C₃, and for the equivalent capacitor V = Q/C, so 1/C = 1/C₁ + 1/C₂ + 1/C₃.\n"
      "In parallel, each capacitor has the same potential difference V across it.\n"
      "The charges add: Q = C₁V + C₂V + C₃V, and for the equivalent capacitor Q = CV.\n"
      "So for capacitors in parallel, C = C₁ + C₂ + C₃."),
    Q(CE, "derive-e", 5, "easy",
      "Derive an expression for the energy stored in a capacitor. Hence find the energy density of the field between the plates of a parallel plate capacitor.",
      "When the capacitor has charge Q′, the potential difference is Q′/C, so moving a further charge dQ′ needs work (Q′/C)dQ′.\n"
      "The total work in charging from 0 to Q is W = ∫(Q′/C)dQ′ = Q²/2C, which is stored as potential energy.\n"
      "So U = Q²/2C = ½CV² = ½QV.\n"
      "For a parallel plate capacitor, C = ε₀A/d and V = Ed, so U = ½(ε₀A/d)(Ed)² = ½ε₀E² × Ad.\n"
      "Since Ad is the volume between the plates, the energy density is u = ½ε₀E²."),

    # ===================== AVERAGE =====================
    M(DP, "equator", 1, "average", "The potential at any point on the equatorial line of an electric dipole is", [
        ("zero", True, "The two charges are equidistant, so their potentials cancel."),
        ("kp/r²", False, "That's on the axis."),
        ("2kp/r³", False, "That's an axial field."),
        ("maximum", False, "It's zero."),
    ]),
    M(DC, "isolated", 1, "average", "A dielectric of K = 5 fills the gap of an isolated capacitor charged to a voltage V. The new voltage is", [
        ("V/5", True, "Q fixed, C × 5, so V ÷ 5."),
        ("5V", False, "Voltage falls."),
        ("V", False, "C changes, so V changes."),
        ("V/25", False, "V ∝ 1/C."),
    ]),
    M(SP, "square", 1, "average", "Charges +q, +q, −q and −q are placed at the corners of a square. The potential at its centre is", [
        ("zero", True, "All four are the same distance away and the charges add to zero."),
        ("4kq/r", False, "Two charges are negative."),
        ("2kq/r", False, "Add with signs."),
        ("it depends on the order of the charges", False, "Potential adds as scalars: the order doesn't matter."),
    ]),
    M(PS, "pair", 1, "average", "Charges of +2 μC and −3 μC are 0.3 m apart. The potential energy of the system is (k = 9 × 10⁹ N m² C⁻²)", [
        ("−0.18 J", True, "kq₁q₂/r = 9 × 10⁹ × (−6 × 10⁻¹²)/0.3."),
        ("+0.18 J", False, "Unlike charges: negative energy."),
        ("−0.6 J", False, "Divide by r, not r²."),
        ("−0.054 J", False, "Divide by r."),
    ]),
    AR(DC, "ar-battery", "average",
       "Inserting a dielectric slab into a capacitor connected to a battery increases the charge on it.",
       "The capacitance increases while the battery keeps the voltage fixed.", 0, [
        "Correct. Q = CV rises with C.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CE, "ar-net", "average",
       "A charged capacitor stores energy.",
       "The total charge on a charged capacitor is zero.", 1, [
        "Both are true, but the zero total charge doesn't explain the stored energy (it's work done separating the charges).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true: the plates carry +Q and −Q.",
        "A is true.",
    ]),
    AR(EP, "ar-zero", "average",
       "The potential can be zero at a point where the electric field is not zero.",
       "Since the field is minus the gradient of potential, the field must be zero wherever the potential is zero.", 2, [
        "R is false: E depends on how V changes, not on its value.",
        "R is false.",
        "Correct. On a dipole's equatorial line, V = 0 but E ≠ 0.",
        "A is true.",
    ]),
    AR(SP, "ar-mid", "average",
       "The potential at the midpoint between two equal positive charges is zero.",
       "The electric field at the midpoint between two equal positive charges is not zero.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: V = 2kq/r there.",
        "Correct. V = 2kq/r ≠ 0, and the two fields cancel, so E = 0.",
    ]),
    Q(EQ, "cross-m", 2, "average",
      "Why can two equipotential surfaces never intersect? Why must the field be perpendicular to an equipotential surface?",
      "If two equipotentials crossed, a point on both would have two different potentials, which is impossible.\n"
      "No work is done moving a charge along an equipotential, so the field can have no component along it and must be perpendicular."),
    Q(PE, "rotate-m", 2, "average",
      "A dipole of moment 4 × 10⁻⁹ C m is aligned with a uniform field of 2 × 10⁴ N C⁻¹. Find the work needed to turn it through 90°.",
      "The work done is W = pE(cos θ₀ − cos θ₁) = pE(cos 0° − cos 90°).\n"
      "So W = 4 × 10⁻⁹ × 2 × 10⁴ × 1 = 8 × 10⁻⁵ J."),
    Q(DP, "axial-m", 2, "average",
      "A short dipole has dipole moment 2 × 10⁻⁹ C m. Find the potential at 0.2 m from its centre (a) on its axis, (b) on its equatorial line.",
      "On the axis, V = kp/r² = 9 × 10⁹ × 2 × 10⁻⁹/0.04 = 450 V.\n"
      "On the equatorial line, the potential is zero, because the two charges are equidistant and cancel."),
    Q(CB, "series-m", 2, "average",
      "Capacitors of 4 μF and 12 μF are connected in series across 64 V. Find the charge on each and the voltage across each.",
      "The equivalent capacitance is 4 × 12/16 = 3 μF, so each carries Q = 3 × 10⁻⁶ × 64 = 192 μC.\n"
      "The voltages are 192/4 = 48 V across the 4 μF and 192/12 = 16 V across the 12 μF capacitor."),
    Q(SP, "zero-m", 3, "average",
      "Charges of +4 nC and −2 nC are at points A and B, 0.6 m apart. Find the potential at the midpoint of AB, and the point between A and B where the potential is zero. (k = 9 × 10⁹ N m² C⁻²)",
      "At the midpoint, each charge is 0.3 m away, so V = 9 × 10⁹ × (4 − 2) × 10⁻⁹/0.3 = 60 V.\n"
      "At a point x from A between the charges, the potential is zero when 4/x = 2/(0.6 − x).\n"
      "This gives 2.4 − 4x = 2x, so x = 0.4 m from A (0.2 m from B)."),
    Q(DC, "energy-m", 3, "average",
      "A 10 pF air capacitor is charged to 50 V and disconnected. Its gap is then filled with a dielectric of K = 5. Find the new voltage and the energy before and after.",
      "The charge stays fixed at Q = CV = 10 × 10⁻¹² × 50 = 5 × 10⁻¹⁰ C, and the capacitance becomes 50 pF, so V = Q/C = 10 V.\n"
      "The energy before is ½CV² = ½ × 10 × 10⁻¹² × 2500 = 1.25 × 10⁻⁸ J.\n"
      "The energy after is Q²/2C = (5 × 10⁻¹⁰)²/(2 × 50 × 10⁻¹²) = 2.5 × 10⁻⁹ J, one fifth of the original."),
    Q(PS, "triangle-m", 3, "average",
      "Three charges of 1 μC each are at the corners of an equilateral triangle of side 10 cm. Find the potential energy of the system and the work needed to assemble it. (k = 9 × 10⁹ N m² C⁻²)",
      "There are three pairs, each separated by 0.1 m, so U = 3 × kq²/a.\n"
      "U = 3 × 9 × 10⁹ × (10⁻⁶)²/0.1 = 0.27 J.\n"
      "The work needed to bring the charges together from infinity equals this potential energy, 0.27 J."),
    Q(CO, "surface-m", 3, "average",
      "Using the fact that the field inside a conductor is zero, explain why (a) a charge given to a conductor resides on its surface, (b) the field just outside is perpendicular to the surface.",
      "Take a Gaussian surface just inside the conductor: the field is zero on it, so the flux and the enclosed charge are zero.\n"
      "So there can be no net charge inside, and any charge given to the conductor must reside on its surface.\n"
      "If the field just outside had a component along the surface, it would move surface charges, so in equilibrium the field must be perpendicular to the surface."),
    CASE(DC, "slab-m", "average",
         "A 20 pF air capacitor is connected to a 100 V battery. A slab of dielectric constant 3 is slid in to fill the gap completely while the battery stays connected.",
         [("The new capacitance is", [
             ("60 pF", True, "KC₀."),
             ("20 pF", False, "The dielectric increases C."),
             ("6.7 pF", False, "Multiply by K."),
             ("23 pF", False, "Multiply, don't add."),
         ]),
          ("The charge on the capacitor now is", [
              ("6 nC", True, "Q = 60 pF × 100 V."),
              ("2 nC", False, "That was before."),
              ("0.67 nC", False, "Q rises with C."),
              ("60 nC", False, "Check the powers of ten."),
          ]),
          ("Compared with before, the stored energy is", [
              ("3 times as large", True, "½CV² with V fixed."),
              ("one third as large", False, "That's for an isolated capacitor."),
              ("the same", False, "C changes."),
              ("9 times as large", False, "U ∝ C at fixed V."),
          ]),
          ("If the battery had been disconnected before inserting the slab, the voltage would become about", [
              ("33 V", True, "Q fixed: V = 100/3."),
              ("100 V", False, "Without the battery, V changes."),
              ("300 V", False, "V falls."),
              ("11 V", False, "V ∝ 1/K."),
          ])]),
    CASE(EP, "gun-m", "average",
         "In an electron gun, electrons leave a hot cathode almost at rest and are accelerated towards an anode held at 500 V relative to the cathode. The anode is 2 cm from the cathode.",
         [("The kinetic energy gained by each electron is", [
             ("500 eV", True, "eV for a charge e through 500 V."),
             ("250 eV", False, "No half here: KE = eV."),
             ("1000 eV", False, "One electron charge."),
             ("500 J", False, "That's in electronvolts."),
         ]),
          ("In joules, this energy is", [
              ("8 × 10⁻¹⁷ J", True, "500 × 1.6 × 10⁻¹⁹."),
              ("3.2 × 10⁻²² J", False, "Multiply by 500."),
              ("8 × 10⁻¹⁹ J", False, "Check the powers of ten."),
              ("1.6 × 10⁻¹⁹ J", False, "That's 1 eV."),
          ]),
          ("If the field between them is uniform, its magnitude is", [
              ("2.5 × 10⁴ V m⁻¹", True, "E = V/d = 500/0.02."),
              ("10 V m⁻¹", False, "Use metres: 0.02 m."),
              ("250 V m⁻¹", False, "Divide by 0.02 m."),
              ("1 × 10⁴ V m⁻¹", False, "500/0.02 = 25 000."),
          ]),
          ("A proton accelerated through the same 500 V (in the opposite direction) gains", [
              ("the same energy, 500 eV, but less speed", True, "Same charge size; larger mass."),
              ("more energy, as it is heavier", False, "Energy = qV, independent of mass."),
              ("less energy", False, "Same charge magnitude."),
              ("the same speed", False, "It's heavier, so it's slower."),
          ])]),
    CASE(PE, "water-m", "average",
         "A water molecule has a permanent dipole moment of about 6.2 × 10⁻³⁰ C m. In a microwave oven, the electric field reverses direction billions of times a second, and the molecules keep trying to turn with it. Take the field strength as 1 × 10⁵ N C⁻¹.",
         [("The potential energy of a molecule aligned with the field is", [
             ("−6.2 × 10⁻²⁵ J", True, "−pE."),
             ("+6.2 × 10⁻²⁵ J", False, "Aligned is the lowest energy: negative."),
             ("zero", False, "That's at 90°."),
             ("−1.24 × 10⁻²⁴ J", False, "That's 2pE."),
         ]),
          ("The work needed to turn it from aligned to opposite is", [
              ("1.24 × 10⁻²⁴ J", True, "2pE."),
              ("6.2 × 10⁻²⁵ J", False, "From −pE to +pE is 2pE."),
              ("zero", False, "Energy changes."),
              ("3.1 × 10⁻²⁵ J", False, "It's 2pE."),
          ]),
          ("The torque on the molecule is greatest when its dipole is", [
              ("at 90° to the field", True, "τ = pE sin θ."),
              ("along the field", False, "Torque is zero there."),
              ("opposite to the field", False, "Torque is zero there too."),
              ("at 45° to the field", False, "sin θ is largest at 90°."),
          ]),
          ("A molecule with its dipole opposite to the field is in", [
              ("unstable equilibrium", True, "Zero torque, but maximum energy."),
              ("stable equilibrium", False, "That's aligned."),
              ("neutral equilibrium", False, "Energy changes with angle."),
              ("no equilibrium", False, "Torque is zero there."),
          ])]),
    CASE(CB, "mixed-m", "average",
         "Two 2 μF capacitors are joined in series. This pair is connected in parallel with a 3 μF capacitor, and the whole arrangement is connected across a 10 V battery.",
         [("The capacitance of the series pair is", [
             ("1 μF", True, "C/2."),
             ("4 μF", False, "That's parallel."),
             ("2 μF", False, "Series halves equal capacitors."),
             ("0.5 μF", False, "1/C = 1/2 + 1/2."),
         ]),
          ("The equivalent capacitance of the arrangement is", [
              ("4 μF", True, "1 + 3."),
              ("7 μF", False, "The pair is 1 μF."),
              ("0.75 μF", False, "The pair is in parallel with 3 μF."),
              ("5 μF", False, "1 + 3."),
          ]),
          ("The charge on the 3 μF capacitor is", [
              ("30 μC", True, "It has the full 10 V."),
              ("10 μC", False, "That's the series pair's charge."),
              ("40 μC", False, "That's the total."),
              ("7.5 μC", False, "Q = CV with 10 V."),
          ]),
          ("The voltage across each capacitor of the series pair is", [
              ("5 V", True, "Equal capacitors split the 10 V equally."),
              ("10 V", False, "They share the 10 V."),
              ("2.5 V", False, "Two capacitors share 10 V."),
              ("3.3 V", False, "Two equal parts."),
          ])]),
    Q(EP, "relation-m", 5, "average",
      "Derive the relation between electric field and potential. Use it to explain why the field points from high to low potential and why equipotentials are closer together where the field is stronger.",
      "Consider two equipotentials at V and V + dV, a small perpendicular distance dl apart.\n"
      "Moving a unit positive charge from the higher to the lower one, the field does work E dl on it, which equals the fall in potential |dV|.\n"
      "So the field is E = −dV/dl, the negative of the rate of change of potential along the normal.\n"
      "The minus sign shows that the field points in the direction in which the potential falls most steeply.\n"
      "Since E = |dV|/dl, for a fixed step in potential the spacing dl is smaller where E is larger, so equipotentials crowd together in strong fields."),
    Q(DP, "derive-m", 5, "average",
      "Derive an expression for the potential due to an electric dipole at a point at distance r from its centre, at angle θ to its axis (r much larger than the dipole length). Deduce the potential on the axis and on the equatorial line.",
      "Let charges −q and +q be 2a apart; the distances from them to the point are r₁ and r₂, so V = kq(1/r₂ − 1/r₁).\n"
      "For r ≫ a, r₂ ≈ r − a cos θ and r₁ ≈ r + a cos θ.\n"
      "Then 1/r₂ − 1/r₁ ≈ 2a cos θ/r², so V = k(2qa) cos θ/r² = p cos θ/(4πε₀r²).\n"
      "On the axis, θ = 0°, so V = p/(4πε₀r²), which falls as 1/r² (not 1/r as for a point charge).\n"
      "On the equatorial line, θ = 90°, so V = 0 at every point."),
    Q(DC, "polar-m", 5, "average",
      "Explain how a dielectric slab placed between capacitor plates reduces the field. Derive the capacitance when it fills the gap, and state what happens to Q and V when it is inserted (a) with the battery connected, (b) with the capacitor isolated.",
      "The field of the plates polarises the dielectric, inducing a surface charge −σp on the face next to the positive plate and +σp next to the negative plate.\n"
      "These induced charges produce a field opposing the original one, so the net field is (σ − σp)/ε₀ = σ/(Kε₀) = E₀/K.\n"
      "The potential difference becomes V = Ed = Qd/(Kε₀A), so C = Q/V = Kε₀A/d = KC₀.\n"
      "With the battery connected, V stays the same and the charge increases K times.\n"
      "With the capacitor isolated, Q stays the same and the potential difference falls to 1/K of its value."),
    Q(PS, "derive-m", 5, "average",
      "Derive the potential energy of a system of two point charges. Charges of +2 μC and +3 μC are 0.5 m apart. Find the energy of the system and the work needed to bring them to 0.25 m apart. (k = 9 × 10⁹ N m² C⁻²)",
      "Bringing q₁ from infinity needs no work, as there is no field yet.\n"
      "Bringing q₂ to a distance r from q₁ needs work q₂ × kq₁/r, so the potential energy of the system is U = kq₁q₂/r.\n"
      "At 0.5 m, U = 9 × 10⁹ × 6 × 10⁻¹²/0.5 = 0.108 J.\n"
      "At 0.25 m, U = 9 × 10⁹ × 6 × 10⁻¹²/0.25 = 0.216 J.\n"
      "The work needed to push them closer is the increase in energy, 0.216 − 0.108 = 0.108 J."),

    # ===================== DIFFICULT =====================
    M(CE, "share", 1, "difficult", "A 2 μF capacitor charged to 120 V is connected across an uncharged 4 μF capacitor. The common voltage is", [
        ("40 V", True, "Charge 240 μC shared by 6 μF."),
        ("60 V", False, "Charge divides in proportion to C, not equally."),
        ("80 V", False, "Q/(C₁ + C₂) = 240/6."),
        ("120 V", False, "Charge spreads to the second capacitor."),
    ]),
    M(DC, "half", 1, "difficult", "A slab of dielectric constant 2 and thickness d/2 is placed in a parallel plate capacitor of separation d and capacitance C₀. The new capacitance is", [
        ("4C₀/3", True, "C = ε₀A/(d − t + t/K) = ε₀A/(3d/4)."),
        ("2C₀", False, "Only half the gap is filled."),
        ("3C₀/2", False, "Use d − t + t/K."),
        ("C₀", False, "The slab does increase C."),
    ]),
    M(CO, "centre", 1, "difficult", "A hollow metal sphere of radius 10 cm carries a charge of 2 nC. The potential at its centre is (k = 9 × 10⁹ N m² C⁻²)", [
        ("180 V", True, "Inside, V equals the surface value kq/R."),
        ("zero", False, "The field is zero inside; the potential isn't."),
        ("1800 V", False, "kq/R = 18/0.1."),
        ("infinite", False, "No charge is at the centre."),
    ]),
    M(PE, "alpha", 1, "difficult", "An α particle (charge 2e) accelerated from rest through 1 kV gains a kinetic energy of", [
        ("2 keV", True, "qV = 2e × 1000 V."),
        ("1 keV", False, "Its charge is 2e."),
        ("4 keV", False, "Energy is proportional to charge, not its square."),
        ("0.5 keV", False, "Multiply by 2."),
    ]),
    AR(CO, "ar-hollow", "difficult",
       "Every point inside a hollow charged conducting sphere is at the same potential.",
       "The electric field inside the cavity of a charged conductor is zero.", 0, [
        "Correct. Zero field means no change in potential.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CB, "ar-small", "difficult",
       "In a series combination, the smallest capacitor has the largest voltage across it.",
       "The equivalent capacitance of capacitors in series is less than the smallest of them.", 1, [
        "Both are true, but R doesn't explain A. A follows from the equal charge: V = Q/C.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CE, "ar-apart", "difficult",
       "When the plates of an isolated charged capacitor are pulled apart, its stored energy increases.",
       "The charge on the capacitor decreases as the plates are separated.", 2, [
        "R is false: an isolated capacitor keeps its charge.",
        "R is false.",
        "Correct. Q is fixed and C falls, so Q²/2C rises; the extra comes from the work done separating the plates.",
        "A is true.",
    ]),
    AR(DI, "ar-reduce", "difficult",
       "The field inside a dielectric placed in an external field is less than the external field.",
       "Induced surface charges on the dielectric produce a field opposing the external field.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(PL, "apart-d", 2, "difficult",
      "An isolated charged parallel plate capacitor has its plate separation doubled. What happens to (a) the field between the plates, (b) the potential difference?",
      "The charge, and hence σ, stays the same, so the field between the plates E = σ/ε₀ does not change.\n"
      "The potential difference V = Ed doubles, because the same field now extends over twice the distance."),
    Q(CE, "halves-d", 2, "difficult",
      "A capacitor C charged to V is connected to an identical uncharged capacitor. Show that half the stored energy is lost.",
      "The charge CV is shared equally, so each capacitor ends at V/2, and the total energy is 2 × ½C(V/2)² = ¼CV².\n"
      "This is half the original ½CV²; the other half is dissipated as heat (and radiation) in the connecting wires."),
    Q(EP, "work-d", 2, "difficult",
      "A charge of 2 μC is moved from point A at 50 V to point B at −30 V. Find the work done by an external agent and by the field.",
      "The external agent does work W = q(VB − VA) = 2 × 10⁻⁶ × (−30 − 50) = −1.6 × 10⁻⁴ J.\n"
      "The field does +1.6 × 10⁻⁴ J, since the positive charge moves to a lower potential."),
    Q(CB, "rating-d", 2, "difficult",
      "You have many 2 μF capacitors, each able to withstand 100 V. How would you get a combination of 2 μF that can withstand 300 V?",
      "Three capacitors in series share 300 V as 100 V each, but their capacitance is only 2/3 μF.\n"
      "Connecting three such series rows in parallel gives 3 × 2/3 = 2 μF at 300 V, using 9 capacitors."),
    Q(DC, "slab-d", 3, "difficult",
      "A dielectric slab of thickness t and dielectric constant K is placed between the plates of a parallel plate capacitor of plate area A and separation d (t < d). Derive the capacitance.",
      "With charge Q on the plates, the field in the air gaps is E₀ = Q/(ε₀A), and inside the slab it is E₀/K.\n"
      "The potential difference is V = E₀(d − t) + (E₀/K)t = (Q/ε₀A)(d − t + t/K).\n"
      "So C = Q/V = ε₀A/(d − t + t/K), which is C₀ when t = 0 and Kε₀A/d when t = d."),
    Q(SP, "square-d", 3, "difficult",
      "Charges of +1 μC, +1 μC, +1 μC and −1 μC are placed at the corners of a square of side 0.2 m. Find the potential at the centre and the work needed to bring a charge of +1 μC from infinity to the centre. (k = 9 × 10⁹ N m² C⁻²)",
      "Each corner is a distance 0.2/√2 = 0.141 m from the centre, and the charges add to +2 μC.\n"
      "So the potential at the centre is V = 9 × 10⁹ × 2 × 10⁻⁶/0.141 = 1.27 × 10⁵ V.\n"
      "The work needed is W = qV = 10⁻⁶ × 1.27 × 10⁵ = 0.127 J."),
    Q(CO, "spheres-d", 3, "difficult",
      "Two conducting spheres of radii r₁ and r₂ (r₁ > r₂) are connected by a thin wire. Show that the surface charge density is larger on the smaller sphere, and use this to explain why charge collects at sharp points.",
      "Connected conductors are at the same potential, so kq₁/r₁ = kq₂/r₂, giving q₁/q₂ = r₁/r₂.\n"
      "The surface charge densities are σ = q/(4πr²), so σ₁/σ₂ = (q₁/q₂)(r₂²/r₁²) = r₂/r₁, which is larger on the smaller sphere.\n"
      "A sharp point behaves like a sphere of very small radius, so the charge density and the field near it are very high."),
    Q(CE, "density-d", 3, "difficult",
      "A parallel plate capacitor with plates of area 0.02 m², 1 mm apart in air, has a field of 1 × 10⁵ V m⁻¹ between its plates. Find the energy density, and the total energy by two methods. (ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)",
      "The energy density is u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × 10¹⁰ = 0.044 J m⁻³.\n"
      "The volume between the plates is 0.02 × 10⁻³ = 2 × 10⁻⁵ m³, so U = u × volume = 8.9 × 10⁻⁷ J.\n"
      "Check: C = ε₀A/d = 1.77 × 10⁻¹⁰ F and V = Ed = 100 V, so ½CV² = 8.9 × 10⁻⁷ J, the same."),
    CASE(CE, "loss-d", "difficult",
         "A 4 μF capacitor is charged to 100 V and disconnected from the supply. It is then connected across an uncharged 2 μF capacitor, and charge flows until both are at the same voltage.",
         [("The common voltage is about", [
             ("67 V", True, "400 μC shared over 6 μF."),
             ("50 V", False, "Charge divides in proportion to C."),
             ("100 V", False, "Charge spreads out."),
             ("33 V", False, "That's the fraction of charge on the 2 μF."),
         ]),
          ("The energy stored before connecting is", [
              ("0.02 J", True, "½ × 4 × 10⁻⁶ × 10⁴."),
              ("0.04 J", False, "Include the ½."),
              ("2 × 10⁻⁴ J", False, "Square the voltage."),
              ("0.2 J", False, "Check the powers of ten."),
          ]),
          ("The energy stored after connecting is about", [
              ("0.013 J", True, "½ × 6 × 10⁻⁶ × 66.7²."),
              ("0.02 J", False, "Energy is lost in sharing."),
              ("0.027 J", False, "It can't increase."),
              ("0.007 J", False, "That's the loss."),
          ]),
          ("The lost energy has gone", [
              ("into heat and radiation in the connecting wires", True, "Charge flowing through resistance loses energy."),
              ("into the battery", False, "The battery was disconnected."),
              ("nowhere: energy isn't conserved here", False, "Energy is conserved; it leaves as heat and radiation."),
              ("into the plates, raising their capacitance", False, "Capacitance is fixed by geometry; the energy leaves as heat."),
          ])]),
    CASE(DC, "partial-d", "difficult",
         "A parallel plate capacitor has capacitance C₀ = 10 pF with air between its plates, a distance d apart. Different slabs, each the same area as the plates, are placed in the gap parallel to the plates.",
         [("With a dielectric slab of K = 4 and thickness d/2, the capacitance becomes", [
             ("16 pF", True, "C₀d/(d − t + t/K) = 10/(0.5 + 0.125)."),
             ("40 pF", False, "Only half the gap is filled."),
             ("20 pF", False, "That's a metal slab of thickness d/2."),
             ("25 pF", False, "Use d − t + t/K."),
         ]),
          ("With a metal slab of thickness d/2 instead, the capacitance becomes", [
              ("20 pF", True, "The field inside metal is zero: effective gap d/2."),
              ("10 pF", False, "The metal reduces the effective gap."),
              ("40 pF", False, "The effective gap is d/2."),
              ("infinite", False, "Only if it fills the gap."),
          ]),
          ("Inside the metal slab, the electric field is", [
              ("zero", True, "It's a conductor in electrostatics."),
              ("the same as in the air gaps", False, "Charges in the metal cancel it."),
              ("halved", False, "It's cancelled completely."),
              ("doubled", False, "It's zero."),
          ]),
          ("A metal slab filling the whole gap would", [
              ("short the plates together", True, "Like K → ∞: the plates would be connected."),
              ("double the capacitance", False, "The plates would be joined."),
              ("make the capacitance zero", False, "It connects the plates."),
              ("have no effect", False, "It joins the plates."),
          ])]),
    CASE(CO, "storm-d", "difficult",
         "Before a lightning strike, the base of a thundercloud, 1 km above flat ground, may be at a potential of about 10⁸ V relative to the ground. Assume the field between the cloud base and the ground is uniform.",
         [("The field between the cloud and the ground is about", [
             ("1 × 10⁵ V m⁻¹", True, "E = V/d = 10⁸/10³."),
             ("1 × 10⁸ V m⁻¹", False, "Divide by the 1000 m."),
             ("1 × 10¹¹ V m⁻¹", False, "Divide, don't multiply."),
             ("100 V m⁻¹", False, "10⁸/10³ = 10⁵."),
         ]),
          ("The equipotential surfaces between them are", [
              ("horizontal planes", True, "Perpendicular to the vertical field."),
              ("vertical planes", False, "They're perpendicular to the field lines."),
              ("spheres around the cloud", False, "For a uniform field they're planes."),
              ("there are none", False, "Every field has equipotentials."),
          ]),
          ("If 10 C of charge flows to the ground in a strike, the energy released is about", [
              ("10⁹ J", True, "qV = 10 × 10⁸."),
              ("10⁷ J", False, "Multiply q by V."),
              ("5 × 10⁸ J", False, "For charge moved through V, use qV."),
              ("10⁵ J", False, "Use qV."),
          ]),
          ("Lightning tends to strike tall, pointed objects because", [
              ("charge collects at sharp points, making the field there very strong", True, "σ ∝ 1/r of curvature."),
              ("pointed objects have higher capacitance", False, "It's about charge density at points."),
              ("the field is weaker near the ground", False, "It's stronger near sharp points."),
              ("metal attracts lightning", False, "Height and sharpness matter."),
          ])]),
    CASE(PS, "assemble-d", "difficult",
         "Charges of +1 μC, +2 μC and −3 μC are placed at the corners of an equilateral triangle of side 0.3 m. (k = 9 × 10⁹ N m² C⁻²)",
         [("The potential energy of the system is", [
             ("−0.21 J", True, "k(2 − 6 − 3) × 10⁻¹²/0.3."),
             ("+0.21 J", False, "Add the three products with their signs: −7 × 10⁻¹²."),
             ("−0.33 J", False, "Use all three pairs with signs."),
             ("zero", False, "The charges add to zero, but the pair energies don't."),
         ]),
          ("The work needed to separate all three to infinity is", [
              ("+0.21 J", True, "−U."),
              ("−0.21 J", False, "Separating a bound system needs positive work."),
              ("zero", False, "U isn't zero."),
              ("0.42 J", False, "It's −U."),
          ]),
          ("The potential at the centre of the triangle is", [
              ("zero", True, "All are equidistant and the charges add to zero."),
              ("positive", False, "Total charge is zero."),
              ("negative", False, "Total charge is zero."),
              ("infinite", False, "No charge is at the centre."),
          ]),
          ("The field at the centre is", [
              ("not zero", True, "Fields are vectors and don't cancel here."),
              ("zero, because V is zero", False, "V = 0 doesn't mean E = 0."),
              ("zero, because the charges add to zero", False, "Unequal charges: the vectors don't cancel."),
              ("infinite", False, "It's finite."),
          ])]),
    Q(CE, "share-d", 5, "difficult",
      "Derive the energy stored in a capacitor. A capacitor C₁ charged to V₁ is connected to an uncharged capacitor C₂. Find the common voltage and show that energy is lost. Where does it go?",
      "Charging from 0 to Q needs work ∫(Q′/C)dQ′ = Q²/2C, so the stored energy is U = Q²/2C = ½CV².\n"
      "When connected, the charge C₁V₁ is shared at a common voltage V = C₁V₁/(C₁ + C₂).\n"
      "The final energy is ½(C₁ + C₂)V² = ½C₁²V₁²/(C₁ + C₂).\n"
      "The loss is ½C₁V₁² − ½C₁²V₁²/(C₁ + C₂) = C₁C₂V₁²/2(C₁ + C₂), which is always positive.\n"
      "The lost energy is dissipated as heat in the resistance of the connecting wires (and some as electromagnetic radiation)."),
    Q(DC, "slab-full-d", 5, "difficult",
      "Derive the capacitance of a parallel plate capacitor with a dielectric slab of thickness t and dielectric constant K between its plates. Discuss the cases t = 0, t = d, and a metal slab of thickness t.",
      "With charges ±Q on plates of area A, the field in air is E₀ = Q/(ε₀A); the dielectric is polarised and reduces the field inside it to E₀/K.\n"
      "The potential difference is V = E₀(d − t) + E₀t/K = (Q/ε₀A)(d − t + t/K).\n"
      "So the capacitance is C = ε₀A/(d − t + t/K).\n"
      "For t = 0, this gives C₀ = ε₀A/d; for t = d, it gives Kε₀A/d, the result for a gap completely filled.\n"
      "For a metal slab, the field inside is zero (K → ∞), so C = ε₀A/(d − t), larger than C₀ because the effective gap is reduced."),
    Q(EQ, "spheres-d", 5, "difficult",
      "Show that the work done in moving a charge in an electrostatic field doesn't depend on the path. Hence show that the equipotentials of a point charge are spheres, and explain why equipotentials for equal steps in V get further apart as r increases.",
      "The force kQq/r² on a test charge is radial, so only the radial part of any displacement does work: dW = F dr.\n"
      "The work between two points is therefore ∫kQq/r² dr, which depends only on the starting and ending distances, not on the path.\n"
      "This allows a potential V = kQ/r, which depends only on r, so every point at the same distance has the same potential: the equipotentials are concentric spheres.\n"
      "For equal steps ΔV, the spacing is Δr ≈ ΔV/E, and the field E = kQ/r² falls with r.\n"
      "So the spacing between equipotentials grows with distance from the charge, as the field becomes weaker."),
    Q(PE, "dipole-d", 5, "difficult",
      "Derive the potential energy of a dipole in a uniform electric field. A dipole of moment 10⁻⁸ C m is in a uniform field of 10⁴ N C⁻¹. Find the work needed to turn it from θ = 0° to θ = 60°, and from θ = 0° to θ = 180°.",
      "The torque on the dipole at angle θ is τ = pE sin θ, so turning it slowly from θ₀ to θ₁ needs work W = ∫pE sin θ dθ = pE(cos θ₀ − cos θ₁).\n"
      "Taking U = 0 at θ = 90°, the potential energy is U = −pE cos θ = −p·E.\n"
      "From 0° to 60°, W = pE(cos 0° − cos 60°) = 10⁻⁸ × 10⁴ × 0.5 = 5 × 10⁻⁵ J.\n"
      "From 0° to 180°, W = pE(1 − (−1)) = 2pE = 2 × 10⁻⁴ J.\n"
      "The aligned position (θ = 0°) has the least energy and is stable; the opposite position has the most and is unstable."),
]

from figs12p import apply
apply("potential-and-capacitance", QS)
build("physics-12", "potential-and-capacitance", QS)
