"""Class 12 Physics, Chapter 5 Magnetism and Matter: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/magnetism_matter.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

BM, MS, MF, EA = "bar-magnet", "magnet-solenoid", "magnet-in-field", "electrostatic-analogue"
GM, MG, DP, FM = "gauss-magnetism", "magnetisation", "dia-para", "ferromagnetism"
mu0 = 4 * math.pi * 1e-7
k = 1e-7  # μ₀/4π


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    # easy
    assert near(200 * 0.5 * 1e-3, 0.1) and near(k * 2 * 0.1 / 0.5 ** 3, 1.6e-7)
    assert near(1.5 * 0.4, 0.6)
    assert near(k * 2 * 0.5 / 0.2 ** 3, 1.25e-5) and near(k * 0.5 / 0.2 ** 3, 6.25e-6)
    assert near(0.02 * 3e-5, 6e-7) and near(2 * 0.02 * 3e-5, 1.2e-6)
    # average
    assert near(1.6e-4 * 0.1 ** 3 / (2 * k), 0.8) and near(k * 0.8 / 0.1 ** 3, 8e-5)
    assert near(0.5 * 0.2 * (0.5 + 1), 0.15)
    assert near(mu0 * 1000 * 2000, 2.51) and near(999 * 2000, 2.0e6)
    assert near(0.032 / (0.16 * 0.5), 0.4) and near(0.4 * 0.16 * math.cos(math.radians(30)), 0.0554)
    assert near(1000 * 2 * 1e-4, 0.2) and near(k * 2 * 0.2 / 1, 4e-8)
    assert near(8 / 2e4, 4e-4) and near(mu0 * (2e4 + 8), 2.51e-2)
    # difficult
    assert near(0.1 / 2 ** (1 / 3), 0.0794)
    assert near(1.2 / mu0 - 1000, 9.54e5) and near((1.2 / mu0 - 1000) / 1000, 954)
    assert near(k * 2 * 0.6 / 0.15 ** 3, 3.56e-5) and near(0.15 * 2 ** (1 / 3), 0.189)
    assert near(2 * 0.05 * 0.5, 0.05) and near(2 * 0.05 * (math.cos(math.radians(30)) - math.cos(math.radians(150))), 0.173)
    mur = 0.5 / (mu0 * 400)
    assert near(mur, 995) and near(0.5 / mu0 - 400, 3.97e5) and near(mu0 * 400, 5.03e-4)
    assert near(3 * 0.05, 0.15) and near(2 * 3 * 0.05, 0.3) and near(3 * 0.05 * 0.5, 0.075)


check()

QS = [
    # ===================== EASY =====================
    M(BM, "inside", 1, "easy", "Inside a bar magnet, the magnetic field lines run", [
        ("from the south pole to the north pole", True, "That completes each closed loop."),
        ("from the north pole to the south pole", False, "That's outside."),
        ("nowhere: B = 0 inside", False, "The lines continue through it."),
        ("in circles round the magnet's axis", False, "They run along the axis, S to N."),
    ]),
    M(MG, "unit", 1, "easy", "The SI unit of magnetisation is", [
        ("A m⁻¹", True, "Magnetic moment (A m²) per volume (m³)."),
        ("A m²", False, "That's magnetic moment."),
        ("T", False, "That's B."),
        ("dimensionless", False, "That's susceptibility."),
    ]),
    M(DP, "bismuth", 1, "easy", "Which of these is diamagnetic?", [
        ("Bismuth", True, "χ is small and negative."),
        ("Aluminium", False, "Paramagnetic."),
        ("Iron", False, "Ferromagnetic."),
        ("Oxygen", False, "Paramagnetic."),
    ]),
    AR(GM, "ar-flux", "easy",
       "The net magnetic flux through any closed surface is zero.",
       "Magnetic field lines form closed loops.", 0, [
        "Correct. Every line leaving re-enters.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(FM, "ar-iron", "easy",
       "Iron is strongly attracted by a magnet.",
       "Iron is a diamagnetic material.", 2, [
        "R is false: iron is ferromagnetic.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(MF, "ar-align", "easy",
       "A compass needle free to turn in a uniform field lines up with the field.",
       "Magnetic field lines never intersect.", 1, [
        "Both are true, but R doesn't explain A. The torque m × B turns the needle.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(MS, "solenoid-e", 2, "easy",
      "A short solenoid has 200 turns of area 10 cm² and carries 0.5 A. Find its magnetic moment and the field on its axis 50 cm away.",
      "m = NIA = 200 × 0.5 × 10⁻³ = 0.1 A m².\n"
      "B = (μ₀/4π)(2m/r³) = 10⁻⁷ × 0.2/0.125 = 1.6 × 10⁻⁷ T."),
    Q(MF, "torque-e", 2, "easy",
      "A bar magnet of moment 1.5 A m² is placed at right angles to a uniform field of 0.4 T. Find the torque on it and its potential energy.",
      "τ = mB sin 90° = 1.5 × 0.4 = 0.6 N m.\n"
      "U = −mB cos 90° = 0, since the zero of energy is taken at 90°."),
    Q(MG, "type-e", 2, "easy",
      "A material has a susceptibility of 4 × 10⁻⁵. Find its relative permeability and state what kind of material it is.",
      "μᵣ = 1 + χ = 1.00004.\n"
      "χ is small and positive, so the material is paramagnetic."),
    Q(BM, "lines-e", 3, "easy",
      "State three properties of magnetic field lines.",
      "Magnetic field lines form continuous closed loops, going from N to S outside a magnet and from S to N inside it.\n"
      "The tangent to a field line at a point gives the direction of the field there, and the closeness of the lines shows its strength.\n"
      "Two field lines never intersect, since the field can have only one direction at a point."),
    Q(EA, "fields-e", 3, "easy",
      "A short bar magnet has moment 0.5 A m². Find the field 20 cm from its centre on its axis and on its equatorial line, and state the direction of each.",
      "On the axis, B = (μ₀/4π)(2m/r³) = 10⁻⁷ × 1/0.008 = 1.25 × 10⁻⁵ T.\n"
      "On the equatorial line, B = (μ₀/4π)(m/r³) = 6.25 × 10⁻⁶ T.\n"
      "The axial field points along m, and the equatorial field points opposite to m."),
    Q(DP, "classify-e", 3, "easy",
      "How do diamagnetic, paramagnetic and ferromagnetic materials differ in susceptibility and in their behaviour in a non-uniform field?",
      "Diamagnetic materials have a small negative susceptibility and move from stronger to weaker regions of a field.\n"
      "Paramagnetic materials have a small positive susceptibility and are weakly drawn towards stronger regions.\n"
      "Ferromagnetic materials have a very large positive susceptibility and are strongly attracted towards stronger regions."),
    CASE(MF, "compass-e", "easy",
         "A compass needle has a magnetic moment of 0.02 A m². It is placed where the horizontal magnetic field is 3 × 10⁻⁵ T, uniform over the size of the needle.",
         [("When the needle is at right angles to the field, the torque on it is", [
             ("6 × 10⁻⁷ N m", True, "mB = 0.02 × 3 × 10⁻⁵."),
             ("zero", False, "That's when it's aligned."),
             ("6 × 10⁻⁵ N m", False, "Check the powers of ten."),
             ("3 × 10⁻⁷ N m", False, "sin 90° = 1."),
         ]),
          ("The needle comes to rest", [
              ("with its magnetic moment along the field", True, "Lowest energy: stable."),
              ("at right angles to the field", False, "The torque is largest there."),
              ("opposite to the field", False, "That's unstable."),
              ("in any direction", False, "It turns to align."),
          ]),
          ("The work needed to turn it from its rest position to the opposite direction is", [
              ("1.2 × 10⁻⁶ J", True, "2mB."),
              ("6 × 10⁻⁷ J", False, "That's to 90°."),
              ("zero", False, "Energy rises from −mB to +mB."),
              ("3 × 10⁻⁷ J", False, "It's 2mB."),
          ]),
          ("The net force on the needle in this uniform field is", [
              ("zero", True, "Equal and opposite forces on the two poles."),
              ("mB", False, "That's a torque, in N m."),
              ("towards the north", False, "Only a torque acts."),
              ("2mB", False, "The net force is zero."),
          ])]),
    CASE(FM, "magnets-e", "easy",
         "A workshop uses two kinds of magnet. A scrapyard crane uses an electromagnet with a soft iron core. A loudspeaker uses a permanent magnet made of alnico.",
         [("Iron, cobalt and nickel are", [
             ("ferromagnetic", True, "Very large positive χ."),
             ("diamagnetic", False, "They're strongly attracted."),
             ("paramagnetic", False, "Their χ is far larger."),
             ("non-magnetic", False, "They're strongly magnetic."),
         ]),
          ("Soft iron is chosen for the crane because it", [
              ("loses its magnetisation when the current is switched off", True, "So the scrap drops."),
              ("keeps its magnetisation permanently", False, "That's a hard ferromagnet."),
              ("is diamagnetic", False, "It's ferromagnetic."),
              ("conducts electricity well", False, "The point is its magnetic behaviour."),
          ]),
          ("Alnico suits a permanent magnet because it", [
              ("keeps its magnetisation after the field is removed", True, "It's a hard ferromagnet."),
              ("loses its magnetisation easily", False, "That's soft iron."),
              ("is paramagnetic", False, "It's ferromagnetic."),
              ("has χ = −1", False, "That's a superconductor."),
          ]),
          ("If the alnico magnet is heated strongly, it", [
              ("loses its magnetisation as its domains break up", True, "It becomes paramagnetic."),
              ("becomes a stronger magnet", False, "Heat disturbs the alignment."),
              ("becomes diamagnetic", False, "It becomes paramagnetic."),
              ("is unaffected", False, "Ferromagnetism depends on temperature."),
          ])]),
    CASE(DP, "levitate-e", "easy",
         "A small magnet placed above a cooled superconducting disc floats in mid-air. The superconductor pushes the magnetic field out of itself completely, behaving as a perfect diamagnet.",
         [("The susceptibility of a superconductor is", [
             ("−1", True, "Perfect diamagnet."),
             ("0", False, "That's vacuum."),
             ("+1", False, "It's negative."),
             ("very large and positive", False, "That's a ferromagnet."),
         ]),
          ("Its relative permeability is", [
              ("0", True, "μᵣ = 1 + χ = 0."),
              ("1", False, "μᵣ = 1 + (−1)."),
              ("−1", False, "μᵣ = 1 + χ."),
              ("2", False, "χ is −1."),
          ]),
          ("The expulsion of the field from a superconductor is called", [
              ("the Meissner effect", True, "Perfect diamagnetism."),
              ("ferromagnetism", False, "That's strong attraction."),
              ("Lenz's law", False, "That's about induced currents."),
              ("magnetisation", False, "The name is the Meissner effect."),
          ]),
          ("An ordinary diamagnetic material in a non-uniform field", [
              ("moves weakly from the stronger to the weaker region", True, "χ is small and negative."),
              ("moves strongly towards the stronger region", False, "That's a ferromagnet."),
              ("doesn't respond at all", False, "It's weakly repelled."),
              ("floats in any field", False, "Only very strong fields can levitate it."),
          ])]),
    Q(MF, "derive-e", 5, "easy",
      "Derive the potential energy of a magnetic dipole in a uniform magnetic field. State the positions of stable and unstable equilibrium. Find the work needed to turn a magnet of moment 2 A m² from the stable to the unstable position in a field of 0.1 T.",
      "A dipole m at angle θ to a uniform field B feels a torque τ = mB sin θ.\n"
      "Turning it slowly through dθ against this torque needs work mB sin θ dθ, stored as potential energy; integrating with U = 0 at 90° gives U = −mB cos θ = −m·B.\n"
      "U is least (−mB) at θ = 0°, where m is along B: stable equilibrium.\n"
      "U is greatest (+mB) at θ = 180°, where m is opposite to B: unstable equilibrium.\n"
      "The work from stable to unstable is 2mB = 2 × 2 × 0.1 = 0.4 J."),
    Q(MG, "define-e", 5, "easy",
      "Define magnetisation, magnetic intensity and magnetic susceptibility. Derive the relation between relative permeability and susceptibility.",
      "Magnetisation M is the net magnetic moment per unit volume of a material, measured in A m⁻¹.\n"
      "Magnetic intensity is H = B/μ₀ − M; inside a solenoid it equals nI, depending only on the current.\n"
      "The susceptibility χ is defined by M = χH; it is dimensionless.\n"
      "From B = μ₀(H + M) = μ₀(H + χH) = μ₀(1 + χ)H.\n"
      "Writing B = μ₀μᵣH, the relative permeability is μᵣ = 1 + χ."),
    Q(DP, "origin-e", 5, "easy",
      "Explain the origin of diamagnetism, paramagnetism and ferromagnetism in terms of atomic magnetic moments. Give one example of each.",
      "In diamagnetic materials the atoms have no net magnetic moment; an applied field alters the electrons' orbital motion and induces a small moment opposite to the field.\n"
      "So diamagnets have a small negative susceptibility and are weakly repelled; bismuth is an example.\n"
      "In paramagnetic materials each atom has a permanent moment; a field partly aligns these against thermal agitation, giving a small positive susceptibility; aluminium is an example.\n"
      "In ferromagnetic materials, neighbouring atomic moments align spontaneously in domains.\n"
      "A field makes aligned domains grow and others rotate, giving a very large susceptibility; iron is an example."),

    # ===================== AVERAGE =====================
    M(MS, "lengthwise", 1, "average", "A bar magnet of moment m is cut into two equal halves along its length. Each half has moment", [
        ("m/2", True, "Same length, half the cross-section."),
        ("m", False, "Each half has half the 'current loops'."),
        ("2m", False, "It can't increase."),
        ("m/4", False, "Only the area halves."),
    ]),
    M(EA, "ratio", 1, "average", "At the same distance from a short magnet, the ratio of its axial field to its equatorial field is", [
        ("2 : 1", True, "2m/r³ against m/r³."),
        ("1 : 2", False, "The axial field is larger."),
        ("1 : 1", False, "There's a factor of 2."),
        ("4 : 1", False, "It's 2 : 1."),
    ]),
    M(MG, "mur", 1, "average", "A material has susceptibility 499. Its relative permeability is", [
        ("500", True, "μᵣ = 1 + χ."),
        ("498", False, "Add 1."),
        ("499", False, "μᵣ = 1 + χ."),
        ("1/499", False, "Add, don't invert."),
    ]),
    AR(DP, "ar-weak", "average",
       "A diamagnetic rod in a non-uniform field moves towards the weaker part of the field.",
       "A diamagnetic material is magnetised opposite to the applied field.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(GM, "ar-north", "average",
       "Magnetic field lines form closed loops.",
       "The net magnetic flux through a closed surface drawn round only the north pole of a magnet is positive.", 2, [
        "R is false: the lines continue through the magnet, so the net flux is zero.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(MS, "ar-monopole", "average",
       "The magnetic field of a bar magnet, far along its axis, varies as 1/r².",
       "Far away, a bar magnet behaves like a single magnetic pole.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: it varies as 1/r³.",
        "Correct. It's a dipole field (1/r³), and there are no single poles.",
    ]),
    Q(EA, "find-m-m", 2, "average",
      "The field 10 cm along the axis of a short magnet is 1.6 × 10⁻⁴ T. Find its magnetic moment and its equatorial field at 10 cm.",
      "m = Br³/(2 × 10⁻⁷) = 1.6 × 10⁻⁴ × 10⁻³/(2 × 10⁻⁷) = 0.8 A m².\n"
      "The equatorial field at the same distance is half the axial field, 8 × 10⁻⁵ T."),
    Q(MF, "work-m", 2, "average",
      "A magnet of moment 0.5 A m² is in a uniform field of 0.2 T. Find the work needed to turn it from 60° to 180° with the field.",
      "W = mB(cos θ₁ − cos θ₂) = 0.5 × 0.2 × (cos 60° − cos 180°).\n"
      "W = 0.1 × (0.5 + 1) = 0.15 J."),
    Q(FM, "transformer-m", 2, "average",
      "Why is soft iron used for transformer cores and electromagnets rather than steel?",
      "Soft iron has a very high permeability, so it concentrates the magnetic field strongly.\n"
      "It is a soft ferromagnet, so it loses its magnetisation easily when the current changes or stops."),
    Q(MG, "core-m", 3, "average",
      "A solenoid with 500 turns per metre carries 4 A. Its core has relative permeability 1000. Find H, B and M in the core.",
      "H = nI = 500 × 4 = 2000 A m⁻¹.\n"
      "B = μ₀μᵣH = 4π × 10⁻⁷ × 1000 × 2000 ≈ 2.5 T.\n"
      "M = χH = (μᵣ − 1)H = 999 × 2000 ≈ 2.0 × 10⁶ A m⁻¹."),
    Q(MF, "energy-m", 3, "average",
      "A magnet at 30° to a uniform field of 0.16 T feels a torque of 0.032 N m. Find its magnetic moment, its potential energy, and the work needed to turn it to 90°.",
      "m = τ/(B sin 30°) = 0.032/(0.16 × 0.5) = 0.4 A m².\n"
      "U = −mB cos 30° = −0.4 × 0.16 × 0.866 ≈ −0.055 J.\n"
      "At 90°, U = 0, so the work needed is 0 − (−0.055) ≈ 0.055 J."),
    Q(GM, "sketch-m", 3, "average",
      "Using Gauss's law for magnetism, explain which of these could represent a magnetic field: (a) lines spreading out from a point, (b) closed circles round a wire, (c) two lines crossing.",
      "(a) cannot be a magnetic field: a small surface round the point would have net outward flux, which would need a magnetic monopole.\n"
      "(b) can be a magnetic field: closed loops leave and enter any closed surface equally, giving zero net flux (this is a straight current's field).\n"
      "(c) cannot be any field: at the crossing point the field would have two directions."),
    CASE(MS, "equivalent-m", "average",
         "A student wants to replace a bar magnet in an experiment with a short solenoid. The solenoid has 1000 turns, each of area 1 cm², and carries 2 A.",
         [("The solenoid's magnetic moment is", [
             ("0.2 A m²", True, "NIA = 1000 × 2 × 10⁻⁴."),
             ("2000 A m²", False, "Convert cm² to m²."),
             ("0.002 A m²", False, "Include all 1000 turns."),
             ("20 A m²", False, "1 cm² = 10⁻⁴ m²."),
         ]),
          ("Its field on its axis 1 m away is", [
              ("4 × 10⁻⁸ T", True, "10⁻⁷ × 2 × 0.2/1³."),
              ("2 × 10⁻⁸ T", False, "That's the equatorial value."),
              ("4 × 10⁻⁷ T", False, "Check the powers of ten."),
              ("2.5 × 10⁻⁴ T", False, "Use the dipole formula."),
          ]),
          ("Looking at one end, the current flows anticlockwise. That end behaves as", [
              ("a north pole", True, "Field lines come out towards you."),
              ("a south pole", False, "Clockwise would be south."),
              ("neither", False, "It acts like a pole."),
              ("both", False, "Each end is one pole."),
          ]),
          ("If the solenoid is replaced by one with half the turns (same current and area), its moment becomes", [
              ("0.1 A m²", True, "m ∝ N."),
              ("0.4 A m²", False, "Fewer turns, smaller moment."),
              ("0.2 A m²", False, "m = NIA depends on N."),
              ("0.05 A m²", False, "It halves."),
          ])]),
    CASE(MG, "salt-m", "average",
         "A sample of a paramagnetic salt is placed in a magnetic intensity of 2 × 10⁴ A m⁻¹ at room temperature. It acquires a magnetisation of 8 A m⁻¹.",
         [("Its susceptibility is", [
             ("4 × 10⁻⁴", True, "χ = M/H."),
             ("2.5 × 10³", False, "That's H/M."),
             ("1.6 × 10⁵", False, "Divide M by H."),
             ("−4 × 10⁻⁴", False, "Paramagnets have positive χ."),
         ]),
          ("Its relative permeability is", [
              ("1.0004", True, "1 + χ."),
              ("4 × 10⁻⁴", False, "μᵣ = 1 + χ."),
              ("0.9996", False, "χ is positive."),
              ("400", False, "χ is small."),
          ]),
          ("The field B inside the sample is about", [
              ("2.5 × 10⁻² T", True, "μ₀(H + M)."),
              ("2.5 T", False, "Check the powers of ten."),
              ("1 × 10⁻⁵ T", False, "That's μ₀M alone."),
              ("2 × 10⁴ T", False, "Multiply by μ₀."),
          ]),
          ("If the sample is cooled in the same H, its magnetisation", [
              ("increases", True, "Less thermal agitation disturbs the alignment."),
              ("decreases", False, "Cooling helps alignment."),
              ("becomes negative", False, "It stays paramagnetic."),
              ("stays the same", False, "Paramagnetism depends on temperature."),
          ])]),
    CASE(GM, "filings-m", "average",
         "Iron filings sprinkled on a card over a bar magnet show the field lines outside it. A student imagines a closed spherical surface enclosing only the north pole.",
         [("Outside the magnet, the field lines run", [
             ("from the north pole to the south pole", True, "N to S outside."),
             ("from the south pole to the north pole", False, "That's inside."),
             ("in circles round the magnet", False, "They loop from N to S."),
             ("straight outwards to infinity", False, "They curve back to S."),
         ]),
          ("The net magnetic flux through the student's sphere is", [
              ("zero", True, "Gauss's law for magnetism."),
              ("positive", False, "Lines return inside the magnet."),
              ("negative", False, "Outward and inward flux balance."),
              ("infinite", False, "It's zero."),
          ]),
          ("This is because", [
              ("lines leaving the sphere re-enter through the part of the magnet inside it", True, "Closed loops."),
              ("there's no field near the north pole", False, "The field is strong there."),
              ("the sphere has no area", False, "It has area; the fluxes cancel."),
              ("the north pole is a magnetic charge", False, "There are no magnetic charges."),
          ]),
          ("The filings never show two lines crossing because", [
              ("B has only one direction at each point", True, "Lines can't intersect."),
              ("the field is zero at crossings", False, "There are no crossings."),
              ("filings repel each other", False, "It's about field direction."),
              ("the magnet is too weak", False, "Strength isn't the reason."),
          ])]),
    Q(MS, "full-m", 5, "average",
      "Explain how a bar magnet can be regarded as an equivalent solenoid. Write the axial field of a bar magnet at a large distance. A short solenoid of 400 turns, area 5 cm², carries 1 A: find its magnetic moment and its axial field 20 cm away.",
      "Atoms in a magnet contain circulating electron currents, which act like tiny current loops; side by side, they behave like the turns of a solenoid.\n"
      "Observations confirm this: the field pattern of a bar magnet matches that of a finite solenoid, and a compass deflects in the same way near both.\n"
      "Far along the axis, both fields have the dipole form B = (μ₀/4π)(2m/r³), so the bar magnet has the same moment as its equivalent solenoid.\n"
      "Here m = NIA = 400 × 1 × 5 × 10⁻⁴ = 0.2 A m².\n"
      "B = 10⁻⁷ × 2 × 0.2/(0.2)³ = 10⁻⁷ × 0.4/0.008 = 5 × 10⁻⁶ T."),
    Q(EA, "full-m", 5, "average",
      "State the analogy between an electric dipole and a magnetic dipole, giving corresponding expressions for the axial field, equatorial field, torque and energy. Where does the analogy break down?",
      "The magnetic results follow from the electric ones by replacing p with m, E with B and 1/ε₀ with μ₀.\n"
      "Axial field: 2p/(4πε₀r³) corresponds to μ₀2m/(4πr³), along the dipole moment.\n"
      "Equatorial field: −p/(4πε₀r³) corresponds to −μ₀m/(4πr³), opposite to the dipole moment.\n"
      "Torque p × E corresponds to m × B, and energy −p·E corresponds to −m·B.\n"
      "The analogy breaks down at the source: an electric dipole is two separate charges, but there are no magnetic monopoles, so magnetic field lines form closed loops."),
    Q(FM, "domains-m", 5, "average",
      "Explain ferromagnetism using the domain picture. Distinguish between hard and soft ferromagnets, giving one use of each. What happens to a ferromagnet at high temperature?",
      "In a ferromagnet, neighbouring atomic magnetic moments align spontaneously in small regions called domains, each with about 10¹¹ atoms.\n"
      "In an unmagnetised sample, the domains point randomly and cancel; in an applied field, aligned domains grow and others rotate, so the material becomes strongly magnetised.\n"
      "Hard ferromagnets, such as alnico, keep their magnetisation when the field is removed and are used for permanent magnets.\n"
      "Soft ferromagnets, such as soft iron, lose their magnetisation when the field is removed and are used in electromagnets and transformer cores.\n"
      "At a high enough temperature, the domain structure breaks up and the material becomes paramagnetic."),

    # ===================== DIFFICULT =====================
    M(MF, "sixty", 1, "difficult", "The work needed to turn a magnetic dipole from θ = 0° to θ = 60° in a uniform field is", [
        ("mB/2", True, "mB(cos 0° − cos 60°)."),
        ("mB", False, "That's to 90°."),
        ("mB√3/2", False, "Use cosines, not sines."),
        ("2mB", False, "That's to 180°."),
    ]),
    M(MG, "core", 1, "difficult", "A core of relative permeability μᵣ is inserted into a long solenoid, keeping the current the same. The quantity that stays unchanged inside is", [
        ("H", True, "H = nI depends only on the current."),
        ("B", False, "B is multiplied by μᵣ."),
        ("M", False, "M was zero before."),
        ("the flux through the coil", False, "It rises with B."),
    ]),
    M(DP, "super", 1, "difficult", "For a superconductor, the susceptibility and relative permeability are", [
        ("−1 and 0", True, "Perfect diamagnet."),
        ("0 and 1", False, "That's vacuum."),
        ("−1 and 1", False, "μᵣ = 1 + χ."),
        ("1 and 2", False, "Superconductors repel fields."),
    ]),
    AR(FM, "ar-heat", "difficult",
       "A ferromagnet loses its ferromagnetism when heated strongly.",
       "Thermal agitation breaks up the alignment of atomic moments within domains.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(EA, "ar-torque", "difficult",
       "The torque on a bar magnet in a uniform field is m × B.",
       "Isolated magnetic poles do not exist.", 1, [
        "Both are true, but R doesn't explain A. The torque follows from the magnet acting as a dipole.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(MF, "ar-nonuniform", "difficult",
       "A magnetic dipole in a non-uniform field can feel a net force.",
       "The torque on a magnetic dipole is always zero in a non-uniform field.", 2, [
        "R is false: there's generally a torque too.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    Q(EA, "equal-d", 2, "difficult",
      "The axial field of a short magnet at 10 cm equals its equatorial field at distance x. Find x.",
      "Setting (μ₀/4π)(2m/0.1³) = (μ₀/4π)(m/x³) gives x³ = 0.1³/2.\n"
      "So x = 0.1/∛2 ≈ 0.079 m, about 7.9 cm."),
    Q(MF, "from-torque-d", 2, "difficult",
      "A magnet feels a largest torque of 0.1 N m in a uniform field. Find its potential energy when it is aligned with the field, and the work to turn it through 180° from there.",
      "The largest torque is mB = 0.1 N m, so the aligned energy is U = −mB = −0.1 J.\n"
      "The work to turn it through 180° is 2mB = 0.2 J."),
    Q(MG, "find-m-d", 2, "difficult",
      "In an iron rod, B = 1.2 T when H = 1000 A m⁻¹. Find the magnetisation and the susceptibility.",
      "M = B/μ₀ − H = 1.2/(4π × 10⁻⁷) − 1000 ≈ 9.54 × 10⁵ A m⁻¹.\n"
      "So the susceptibility is χ = M/H ≈ 954, typical of a ferromagnet."),
    Q(EA, "distance-d", 3, "difficult",
      "A short magnet of moment 0.6 A m² is on a table. Find its axial and equatorial fields at 15 cm, and the axial distance at which its field is half the value at 15 cm.",
      "Axial field at 15 cm: B = 10⁻⁷ × 2 × 0.6/(0.15)³ ≈ 3.6 × 10⁻⁵ T, along m.\n"
      "Equatorial field at 15 cm is half of this, about 1.8 × 10⁻⁵ T, opposite to m.\n"
      "Since B ∝ 1/r³, the axial field halves at r = 15 × ∛2 ≈ 19 cm."),
    Q(DP, "saturate-d", 3, "difficult",
      "Explain why the magnetisation of a paramagnetic sample increases when the applied field is increased or the temperature is lowered. What is the largest magnetisation it can reach?",
      "Each atom of a paramagnet has a permanent magnetic moment; the applied field tends to align these, while thermal agitation tends to randomise them.\n"
      "A stronger field increases the aligning effect, and a lower temperature reduces the disordering effect, so in either case more moments line up and M increases.\n"
      "When all the atomic moments are aligned, the magnetisation reaches its largest (saturation) value, equal to the number of atoms per unit volume times each atom's moment."),
    Q(GM, "surface-d", 3, "difficult",
      "A closed surface is placed in a magnetic field. The flux entering it through one part is 3 × 10⁻⁵ T m². What is the flux leaving through the rest? Would your answer change if a magnet were inside the surface? Explain.",
      "By Gauss's law for magnetism, the net flux through any closed surface is zero.\n"
      "So the flux leaving through the rest of the surface is also 3 × 10⁻⁵ T m².\n"
      "The answer is the same with a magnet inside, because a magnet has no net magnetic charge: every line that leaves the surface re-enters it."),
    CASE(MF, "energy-d", "difficult",
         "A bar magnet of moment 2 A m² can turn freely in a uniform field of 0.05 T.",
         [("The torque on it at 30° to the field is", [
             ("0.05 N m", True, "mB sin 30° = 0.1 × 0.5."),
             ("0.087 N m", False, "Use sin 30°."),
             ("0.1 N m", False, "That's the largest torque, at 90°."),
             ("zero", False, "Only at 0° and 180°."),
         ]),
          ("Its potential energies at 0°, 90° and 180° are", [
              ("−0.1 J, 0, +0.1 J", True, "U = −mB cos θ."),
              ("0, 0.1 J, 0", False, "Use −mB cos θ."),
              ("+0.1 J, 0, −0.1 J", False, "Aligned is lowest."),
              ("0, −0.1 J, 0", False, "U = 0 at 90°."),
          ]),
          ("The work needed to turn it from 30° to 150° is about", [
              ("0.17 J", True, "mB(cos 30° − cos 150°) = 0.1 × 1.732."),
              ("0.1 J", False, "Compute both cosines."),
              ("zero", False, "The energy rises."),
              ("0.2 J", False, "That's from 0° to 180°."),
          ]),
          ("Released from rest at 150°, the magnet will", [
              ("swing towards 0°, overshoot, and oscillate about the field direction", True, "The torque points it back towards the field."),
              ("stay at 150°", False, "There's a torque there."),
              ("turn to 180° and stop", False, "180° is unstable."),
              ("move bodily towards one pole", False, "A uniform field gives no net force."),
          ])]),
    CASE(DP, "sorting-d", "difficult",
         "Three samples have susceptibilities: A, −2 × 10⁻⁵; B, 5 × 10⁻⁴; C, 3000. Each is hung as a small rod between the poles of a strong magnet.",
         [("Sample A is", [
             ("diamagnetic", True, "Small negative χ."),
             ("paramagnetic", False, "χ is negative."),
             ("ferromagnetic", False, "χ is tiny."),
             ("a superconductor", False, "That would be χ = −1."),
         ]),
          ("Sample B is", [
              ("paramagnetic", True, "Small positive χ."),
              ("diamagnetic", False, "χ is positive."),
              ("ferromagnetic", False, "χ is small."),
              ("non-magnetic", False, "It responds weakly."),
          ]),
          ("The rod that settles across the field (perpendicular to it) is", [
              ("A", True, "Diamagnets avoid the strong field near the poles."),
              ("B", False, "B lines up along the field."),
              ("C", False, "C lines up strongly along the field."),
              ("none of them", False, "The diamagnet settles across."),
          ]),
          ("For sample C, μᵣ is about", [
              ("3001", True, "1 + χ."),
              ("2999", False, "Add 1."),
              ("1.003", False, "χ is 3000, not 0.003."),
              ("3000²", False, "μᵣ = 1 + χ."),
          ])]),
    CASE(MG, "core-d", "difficult",
         "A long solenoid with 800 turns per metre carries 0.5 A. With a ferromagnetic core inside, the field in the core is measured as 0.5 T.",
         [("The magnetic intensity H in the core is", [
             ("400 A m⁻¹", True, "nI."),
             ("0.5 A m⁻¹", False, "H = nI = 800 × 0.5."),
             ("1600 A m⁻¹", False, "Multiply n by I."),
             ("4 × 10⁵ A m⁻¹", False, "That's about M."),
         ]),
          ("The relative permeability of the core is about", [
              ("1000", True, "B/(μ₀H) = 0.5/(5.03 × 10⁻⁴)."),
              ("100", False, "Check the arithmetic."),
              ("10⁴", False, "0.5/5 × 10⁻⁴ ≈ 1000."),
              ("1.0", False, "That's vacuum."),
          ]),
          ("The magnetisation of the core is about", [
              ("4 × 10⁵ A m⁻¹", True, "B/μ₀ − H."),
              ("400 A m⁻¹", False, "That's H."),
              ("0.5 A m⁻¹", False, "M = B/μ₀ − H."),
              ("4 × 10⁸ A m⁻¹", False, "Check the powers of ten."),
          ]),
          ("If the core is removed, the field inside becomes about", [
              ("5 × 10⁻⁴ T", True, "μ₀nI."),
              ("0.5 T", False, "The core provided most of it."),
              ("zero", False, "The current still makes a field."),
              ("5 × 10⁻² T", False, "μ₀ × 400 ≈ 5 × 10⁻⁴."),
          ])]),
    Q(MF, "full-d", 5, "difficult",
      "Derive the expressions for the torque on and potential energy of a magnetic dipole in a uniform field. A magnet of moment 3 A m² is in a field of 0.05 T: find the largest torque, the work needed to turn it from 0° to 180°, and its energy at 60°.",
      "The forces on a magnetic dipole in a uniform field form a couple, giving a torque τ = m × B of size mB sin θ, which tends to align m with B.\n"
      "Turning it through dθ against this torque needs work mB sin θ dθ; integrating with U = 0 at 90° gives U = −mB cos θ = −m·B.\n"
      "The largest torque, at 90°, is mB = 3 × 0.05 = 0.15 N m.\n"
      "The work from 0° to 180° is U(180°) − U(0°) = 2mB = 0.3 J.\n"
      "At 60°, U = −mB cos 60° = −0.075 J."),
    Q(MG, "classify-d", 5, "difficult",
      "Define susceptibility and relative permeability and show how they are related. Using these, classify magnetic materials, giving the typical range of χ and μᵣ for each class.",
      "Susceptibility χ is the ratio of magnetisation to magnetic intensity, M = χH, and relative permeability μᵣ is defined by B = μ₀μᵣH.\n"
      "Since B = μ₀(H + M) = μ₀(1 + χ)H, the two are related by μᵣ = 1 + χ.\n"
      "Diamagnetic materials have small negative χ (about −10⁻⁵), so μᵣ is just below 1; a superconductor is the extreme case with χ = −1 and μᵣ = 0.\n"
      "Paramagnetic materials have small positive χ (about 10⁻⁵ to 10⁻³), so μᵣ is just above 1.\n"
      "Ferromagnetic materials have very large positive χ, with μᵣ in the hundreds or thousands."),
    Q(GM, "full-d", 5, "difficult",
      "State Gauss's law for magnetism and compare it with Gauss's law in electrostatics. Explain what it tells us about magnetic field lines and how it can be used to reject impossible field patterns.",
      "Gauss's law for magnetism states that the net magnetic flux through any closed surface is zero: ∮B·dS = 0.\n"
      "In electrostatics, the net flux through a closed surface is q/ε₀, which can be non-zero because isolated charges exist.\n"
      "The magnetic law means that there are no isolated magnetic poles (monopoles): the 'magnetic charge' enclosed is always zero.\n"
      "So magnetic field lines can't start or end anywhere: they form closed loops, and every line leaving a closed surface must re-enter it.\n"
      "Any sketch in which field lines spread out from, or converge into, a point in space would give non-zero flux through a small surface around that point, so it cannot be a magnetic field."),
]

from figs12p import apply
apply("magnetism-and-matter", QS)
build("physics-12", "magnetism-and-matter", QS)
