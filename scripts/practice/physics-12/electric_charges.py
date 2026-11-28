"""Class 12 Physics, Chapter 1 Electric Charges and Fields: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/physics-12/electric_charges.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

EC, CP, CL, MC, EF, FL, FX = "electric-charge", "charge-properties", "coulombs-law", "multiple-charges", "electric-field", "field-lines", "electric-flux"
ED, DF, CC, GL, GW, GS = "electric-dipole", "dipole-in-field", "continuous-charge", "gauss-law", "gauss-wire-sheet", "gauss-shell"
k, e0, e = 9e9, 8.854e-12, 1.6e-19


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    assert near(k * 5e-6 * 2e-6 / 0.1 ** 2, 9.0) and near(k * 1e-6 * 4e-6 / 0.2 ** 2, 0.9)
    assert near(8e-7 / e, 5e12) and near(1.6e-12 / e, 1e7)
    assert near(k * 2e-9 / 0.3 ** 2, 200) and near(k * 5e-9 / 0.05 ** 2, 1.8e4)
    assert near(2 * k * 2e-12 / 0.1 ** 3, 36) and near(k * 2e-12 / 0.1 ** 3, 18)
    assert near(3e-9 * 2e4 * 0.5, 3e-5) and near(3e-9 * 2e4, 6e-5)
    assert near(2e-6 / e0, 2.26e5) and near(2e-6 / e0 / 6, 3.76e4)
    assert near(2 * k * 3e-6 / 0.2, 2.7e5) and near(4.425e-9 / (2 * e0), 250) and near(8.85e-10 / e0, 100)
    assert near(k * 3e-6 / 0.3 ** 2, 3e5)
    assert near(1.6e-19 * 1e3 / 9.1e-31, 1.76e14)
    assert near(math.sqrt(3) * k * (1e-6) ** 2 / 0.1 ** 2, 1.56)
    assert near(500 * 0.02 * math.cos(math.radians(60)), 5)
    assert near(2.5e-7 / (4 * math.pi * 0.05 ** 2), 7.96e-6)
    # null point between +16 μC and +4 μC, 0.6 m apart: 16/x² = 4/(0.6 − x)²  → x = 0.4
    assert near(4 / 0.4 ** 2, 1 / 0.2 ** 2)
    assert near(k * 4e-6 * 1e-6 / 0.04 ** 2 * 1, 22.5)


check()

QS = [
    # ===================== EASY =====================
    M(EC, "rub", 1, "easy", "When a glass rod is rubbed with silk, the glass becomes positively charged because", [
        ("electrons move from the glass to the silk", True, "Losing electrons leaves it positive."),
        ("protons move from the silk to the glass", False, "Protons don't move in rubbing."),
        ("charge is created by friction", False, "Charge is transferred, not created."),
        ("the glass gains electrons", False, "Gaining electrons would make it negative."),
    ]),
    M(CL, "triple", 1, "easy", "If the distance between two point charges is tripled, the force between them becomes", [
        ("1/9 of its value", True, "F ∝ 1/r²."),
        ("1/3 of its value", False, "Square the factor."),
        ("3 times its value", False, "Larger distance, weaker force."),
        ("9 times its value", False, "It decreases."),
    ]),
    M(EF, "unit", 1, "easy", "The SI unit of electric field is", [
        ("N C⁻¹", True, "Force per unit charge (also V m⁻¹)."),
        ("C N⁻¹", False, "It's force per charge."),
        ("N m² C⁻¹", False, "That's flux."),
        ("C m", False, "That's dipole moment."),
    ]),
    M(GS, "inside", 1, "easy", "The electric field inside a uniformly charged thin spherical shell is", [
        ("zero", True, "No charge is enclosed by a Gaussian surface inside."),
        ("maximum at the centre", False, "It's zero everywhere inside."),
        ("kq/R²", False, "That's just outside."),
        ("kq/r²", False, "That's outside."),
    ]),
    AR(FL, "ar-cross", "easy",
       "Two electric field lines never cross each other.",
       "At any point the electric field has only one direction.", 0, [
        "Correct. A crossing would mean two directions at one point.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CP, "ar-quant", "easy",
       "A body can carry a charge of 4.8 × 10⁻¹⁹ C.",
       "The charge on any body must be less than the charge of one electron.", 2, [
        "R is false: charges are whole multiples of e, so they can be much larger than e.",
        "R is false.",
        "Correct. A is true (3e); R is false.",
        "A is true.",
    ]),
    AR(GL, "ar-shape", "easy",
       "The flux through a closed surface depends on the shape of the surface.",
       "The flux through a closed surface depends on the charges outside it.", 3, [
        "A is false: the flux depends only on enclosed charge.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: only the enclosed charge matters, not the shape or outside charges.",
    ]),
    AR(CL, "ar-water", "easy",
       "Two charges attract each other less strongly in water than in air.",
       "Water is a good conductor of heat.", 1, [
        "Both are true, but heat conduction doesn't explain the weaker force (water's high dielectric constant does).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(EC, "conductors", 2, "easy", "Why can a plastic rod be charged by rubbing while held in the hand, but a metal rod cannot?",
      "Plastic is an insulator, so the charge produced by rubbing stays where it is on the rod.\n"
      "Metal is a conductor, so the charge flows through it and the person's body to the earth (unless the rod has an insulating handle)."),
    Q(CP, "electrons", 2, "easy", "A body has a charge of +8 × 10⁻⁷ C. How many electrons has it lost?",
      "n = q/e = 8 × 10⁻⁷/1.6 × 10⁻¹⁹.\n"
      "So n = 5 × 10¹² electrons have been removed."),
    Q(EF, "point-field", 2, "easy", "Find the electric field 30 cm from a point charge of 2 nC.",
      "E = kq/r² = 9 × 10⁹ × 2 × 10⁻⁹/(0.30)².\n"
      "So E = 18/0.09 = 200 N C⁻¹, directed away from the charge."),
    Q(FX, "define", 2, "easy", "Define electric flux. Write its SI unit.",
      "Electric flux through a surface is the sum of E·ΔS = E ΔS cos θ over the surface, a measure of the number of field lines crossing it.\n"
      "Its SI unit is N m² C⁻¹ (V m)."),
    Q(CL, "force", 3, "easy", "Two point charges of +5 μC and +2 μC are 10 cm apart in air. Find the force between them. What happens to the force if the distance is halved?",
      "F = kq₁q₂/r² = 9 × 10⁹ × 5 × 10⁻⁶ × 2 × 10⁻⁶/(0.1)².\n"
      "So F = 0.09/0.01 = 9.0 N, repulsive.\n"
      "If the distance is halved, the force becomes four times as large: 36 N."),
    Q(ED, "dipole-define", 3, "easy", "Define electric dipole and dipole moment. Write the expressions for the dipole field on its axis and on its equatorial line at large distances.",
      "An electric dipole is a pair of equal and opposite charges ±q separated by a small distance 2a; its dipole moment p = q × 2a points from −q to +q.\n"
      "On the axis, at distance r ≫ a, E = 2p/(4πε₀r³), along p.\n"
      "On the equatorial line, E = p/(4πε₀r³), opposite to p."),
    Q(GL, "state", 3, "easy", "State Gauss's law. A closed surface encloses charges +3 μC, −5 μC and +4 μC. Find the net flux through it.",
      "Gauss's law states that the total electric flux through a closed surface equals the net charge enclosed divided by ε₀.\n"
      "The net enclosed charge is +3 − 5 + 4 = +2 μC.\n"
      "So the flux is 2 × 10⁻⁶/8.854 × 10⁻¹² ≈ 2.26 × 10⁵ N m² C⁻¹."),
    Q(FL, "properties", 3, "easy", "State three properties of electric field lines.",
      "Field lines start on positive charges and end on negative charges (or at infinity).\n"
      "Two field lines never cross, because the field has a single direction at each point.\n"
      "They are closer together where the field is stronger, and never form closed loops in electrostatics."),
    CASE(EC, "case-sweater", "easy",
         "On a dry winter day Meera pulls off a woollen sweater over her nylon shirt and hears crackling. Later, her plastic comb picks up small bits of paper after she combs her hair.",
         [("The crackling is due to", [
              ("small sparks as charges, separated by rubbing, jump across gaps", True, "Rubbing transfers electrons; sparks follow."),
              ("the wool tearing", False, "It's electrical."),
              ("magnetism", False, "It's static electricity."),
              ("air pressure changes", False, "It's static discharge."),
          ]),
          ("When she combs her hair, the comb becomes charged because", [
              ("electrons are transferred between the hair and the comb", True, "Charge is transferred, not created."),
              ("the comb creates new charge", False, "Charge is conserved."),
              ("protons move into the comb", False, "Electrons move."),
              ("the comb is a conductor", False, "Plastic is an insulator."),
          ]),
          ("If the comb becomes negative, her hair becomes", [
              ("positive, by an equal amount", True, "Conservation of charge."),
              ("negative too", False, "Electrons moved from hair to comb."),
              ("neutral", False, "It lost electrons."),
              ("magnetic", False, "It's charged."),
          ]),
          ("Such effects are weak on humid days because", [
              ("damp air conducts charge away", True, "Moisture lets charge leak."),
              ("humidity destroys charge", False, "Charge leaks away; it isn't destroyed."),
              ("wool doesn't rub in humid air", False, "Rubbing still happens."),
              ("electrons can't move when it's humid", False, "The charge leaks away."),
          ])]),
    CASE(CL, "case-spheres", "easy",
         "Two small identical metal spheres carry charges +4 μC and +1 μC and are placed 20 cm apart in air (k = 9 × 10⁹ N m² C⁻²).",
         [("The force between them is", [
              ("0.9 N, repulsive", True, "9 × 10⁹ × 4 × 10⁻¹²/0.04."),
              ("0.9 N, attractive", False, "Like charges repel."),
              ("9 N, repulsive", False, "Check r² = 0.04 m²."),
              ("0.18 N, repulsive", False, "Use r² not r."),
          ]),
          ("The force on the +1 μC sphere compared with that on the +4 μC sphere is", [
              ("equal and opposite", True, "Newton's third law."),
              ("4 times smaller", False, "The forces are equal in size."),
              ("4 times larger", False, "Equal in size."),
              ("zero", False, "Both feel the force."),
          ]),
          ("If they touch and are put back 20 cm apart, each charge is", [
              ("+2.5 μC", True, "Total +5 μC shared equally."),
              ("+4 μC and +1 μC", False, "Identical spheres share charge equally."),
              ("+5 μC", False, "The total is shared."),
              ("zero", False, "They keep the total +5 μC."),
          ]),
          ("The new force is", [
              ("about 1.4 N", True, "9 × 10⁹ × 6.25 × 10⁻¹²/0.04."),
              ("0.9 N", False, "2.5 × 2.5 = 6.25 > 4."),
              ("zero", False, "Both are still charged."),
              ("2.25 N", False, "Check: 5.625 × 10⁻²/0.04."),
          ])]),
    CASE(GS, "case-car", "easy",
         "Lightning strikes a car. The charge spreads over the outer metal body, and the passengers inside are unharmed. A metal shell of this kind behaves like a charged hollow conductor.",
         [("The charge on the car body lies", [
              ("on its outer surface", True, "Charge on a conductor resides on its outer surface."),
              ("inside the cabin air", False, "It stays on the metal's outside."),
              ("on the passengers", False, "It stays on the metal."),
              ("in the engine only", False, "It spreads over the outer surface."),
          ]),
          ("The field inside the closed metal body is", [
              ("nearly zero", True, "Electrostatic shielding."),
              ("very large", False, "The shell shields the inside."),
              ("the same as outside", False, "It's shielded."),
              ("directed towards the roof", False, "It's (nearly) zero."),
          ]),
          ("This is called", [
              ("electrostatic shielding", True, "A closed conductor keeps the field out."),
              ("electromagnetic induction", False, "That's about changing magnetic flux."),
              ("polarisation", False, "Not quite: it's shielding."),
              ("dielectric breakdown", False, "That's sparking through an insulator."),
          ]),
          ("The result follows from Gauss's law because a Gaussian surface inside", [
              ("encloses no charge", True, "So the flux, and the field, are zero."),
              ("encloses all the charge", False, "The charge is on the outside."),
              ("is not closed", False, "It is closed."),
              ("has infinite area", False, "Any closed surface inside works."),
          ])]),
    CASE(ED, "case-water", "easy",
         "A water molecule has its centre of negative charge near the oxygen atom and its centre of positive charge between the two hydrogen atoms. It behaves as an electric dipole with a dipole moment of about 6 × 10⁻³⁰ C m.",
         [("Water is called a", [
              ("polar molecule", True, "Permanent dipole moment."),
              ("non-polar molecule", False, "It has a permanent dipole."),
              ("charged ion", False, "It's neutral overall."),
              ("conductor", False, "It's about the molecule's dipole."),
          ]),
          ("The dipole moment points", [
              ("from the oxygen side towards the hydrogen side", True, "From − to +."),
              ("from hydrogen to oxygen", False, "p points from − to +."),
              ("perpendicular to the molecule's symmetry axis", False, "Along it, from − to +."),
              ("nowhere: it's zero", False, "Water has a dipole moment."),
          ]),
          ("Far from the molecule, its field falls off as", [
              ("1/r³", True, "Dipole field."),
              ("1/r²", False, "That's a single charge."),
              ("1/r", False, "That's a line charge."),
              ("it doesn't fall off", False, "It falls as 1/r³."),
          ]),
          ("Which of these has no permanent dipole moment?", [
              ("CO₂", True, "Its symmetric linear shape cancels the bond dipoles."),
              ("H₂O", False, "It's polar."),
              ("HCl", False, "It's polar."),
              ("NH₃", False, "It's polar."),
          ])]),
    Q(ED, "derive-axis", 5, "easy",
      "Derive the expression for the electric field at a point on the axial line of an electric dipole, and show that for r ≫ a it becomes 2p/(4πε₀r³).",
      "Let charges −q and +q be at distance 2a apart, and P be on the axis at distance r from the centre, on the +q side.\n"
      "The field of +q at P is q/(4πε₀(r − a)²) along p̂, and that of −q is q/(4πε₀(r + a)²) opposite to p̂.\n"
      "The resultant is E = (q/4πε₀)[1/(r − a)² − 1/(r + a)²] = (q/4πε₀) × 4ar/(r² − a²)² along p̂.\n"
      "For r ≫ a, (r² − a²)² ≈ r⁴, so E = 4qa/(4πε₀r³).\n"
      "Since p = 2qa, E = 2p/(4πε₀r³), along the dipole moment."),
    Q(GW, "derive-sheet", 5, "easy",
      "Using Gauss's law, derive the electric field due to an infinite plane sheet of uniform surface charge density σ. Hence find the field between two such parallel sheets with charge densities +σ and −σ.",
      "By symmetry the field of the sheet is perpendicular to it, pointing away on both sides (σ > 0), with equal magnitude at equal distances.\n"
      "Take a cylindrical Gaussian pillbox crossing the sheet, with flat ends of area A parallel to it; the curved surface gives no flux.\n"
      "The flux through the two ends is 2EA and the enclosed charge is σA, so 2EA = σA/ε₀, giving E = σ/2ε₀.\n"
      "Between two sheets with +σ and −σ, both fields point from + to −, so they add: E = σ/ε₀.\n"
      "Outside the pair, the two fields are opposite and cancel, so E = 0."),
    Q(EC, "charge-full", 5, "easy",
      "What is electric charge? Explain charging by rubbing, state the basic properties of charge, and distinguish conductors from insulators.",
      "Electric charge is the property of matter by which it experiences a force in an electric field; there are two kinds, positive and negative, and like charges repel while unlike attract.\n"
      "When two materials are rubbed, electrons are transferred from one to the other, so one becomes negative and the other equally positive.\n"
      "Charge is additive (total = algebraic sum), conserved (the total in an isolated system is constant) and quantised (q = ne, e = 1.6 × 10⁻¹⁹ C).\n"
      "Conductors, such as metals and the human body, allow charge to move freely, so charge spreads through them.\n"
      "Insulators, such as glass and plastic, resist the movement of charge, so it stays where it is placed."),
    Q(FL, "lines-full", 5, "easy",
      "What is an electric field line? Describe (in words) the field lines of (a) an isolated positive charge, (b) an electric dipole, (c) two equal positive charges, and (d) a uniform field.",
      "An electric field line is a curve whose tangent at every point gives the direction of the field; the density of lines shows its strength.\n"
      "(a) For an isolated positive charge, the lines are straight and radially outwards, to infinity.\n"
      "(b) For a dipole, the lines start on +q, curve round and end on −q.\n"
      "(c) For two equal positive charges, the lines start on each charge and bend away from each other, leaving a neutral point midway with no lines.\n"
      "(d) A uniform field has straight, parallel, equally spaced lines."),

    # ===================== AVERAGE =====================
    M(CP, "possible", 1, "average", "Which of these charges is possible on an oil drop?", [
        ("4.8 × 10⁻¹⁹ C", True, "3e."),
        ("2.4 × 10⁻¹⁹ C", False, "1.5e."),
        ("5.6 × 10⁻¹⁹ C", False, "3.5e."),
        ("0.8 × 10⁻¹⁹ C", False, "0.5e."),
    ]),
    M(DF, "torque-max", 1, "average", "The torque on a dipole in a uniform field is maximum when the angle between p and E is", [
        ("90°", True, "τ = pE sin θ."),
        ("0°", False, "Then τ = 0."),
        ("180°", False, "Then τ = 0."),
        ("45°", False, "sin 45° < 1."),
    ]),
    M(GW, "wire", 1, "average", "The field due to a long straight uniformly charged wire varies with distance r as", [
        ("1/r", True, "E = λ/2πε₀r."),
        ("1/r²", False, "That's a point charge."),
        ("1/r³", False, "That's a dipole."),
        ("independent of r", False, "That's a sheet."),
    ]),
    M(FX, "cube-centre", 1, "average", "A charge q is at the centre of a cube. The flux through one face is", [
        ("q/6ε₀", True, "Total q/ε₀ split six ways."),
        ("q/ε₀", False, "That's through all six faces."),
        ("q/8ε₀", False, "That's a charge at a corner."),
        ("6q/ε₀", False, "Divide, don't multiply."),
    ]),
    AR(EF, "ar-test", "average",
       "The test charge used to measure an electric field should be very small.",
       "A large test charge could disturb the distribution of the source charges.", 0, [
        "Correct. It would change the field it measures.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CC, "ar-lambda", "average",
       "Linear charge density is measured in C m⁻¹.",
       "Volume charge density is the charge per unit area.", 2, [
        "R is false: that's surface charge density.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(DF, "ar-uniform", "average",
       "A dipole in a uniform field experiences no net force.",
       "The forces on its two charges are equal and opposite.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(MC, "ar-superpose", "average",
       "The net force on a charge due to several charges is found by vector addition.",
       "The force between two charges depends on the medium between them.", 1, [
        "Both are true, but the medium's effect doesn't explain vector addition (superposition does).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(MC, "triangle", 2, "average", "Three charges of +1 μC each are at the corners of an equilateral triangle of side 10 cm. Find the force on any one of them.",
      "Each of the other two exerts F = kq²/r² = 9 × 10⁹ × 10⁻¹²/0.01 = 0.9 N, and the two forces are at 60° to each other.\n"
      "The resultant is √3 F = √3 × 0.9 ≈ 1.56 N, directed away from the centre of the triangle."),
    Q(EF, "near-charge", 2, "average", "Find the field 5 cm from a 5 nC charge, and the force on an electron placed there.",
      "E = kq/r² = 9 × 10⁹ × 5 × 10⁻⁹/(0.05)² = 1.8 × 10⁴ N C⁻¹, away from the charge.\n"
      "The force on the electron is eE = 1.6 × 10⁻¹⁹ × 1.8 × 10⁴ ≈ 2.9 × 10⁻¹⁵ N, towards the charge."),
    Q(FX, "angle", 2, "average", "A uniform field of 500 N C⁻¹ passes through a flat surface of area 0.02 m² whose normal makes 60° with the field. Find the flux.",
      "φ = EA cos θ = 500 × 0.02 × cos 60°.\n"
      "So φ = 10 × 0.5 = 5 N m² C⁻¹."),
    Q(CC, "sphere-sigma", 2, "average", "A conducting sphere of radius 5 cm carries a charge of 0.25 μC on its surface. Find its surface charge density.",
      "σ = Q/(4πR²) = 0.25 × 10⁻⁶/(4π × 0.05²).\n"
      "So σ ≈ 8.0 × 10⁻⁶ C m⁻²."),
    Q(DF, "torque-derive", 3, "average", "Derive the expression for the torque on an electric dipole in a uniform electric field. When is the dipole in stable equilibrium?",
      "The forces on +q and −q are qE and −qE: equal, opposite and along different lines, so the net force is zero but they form a couple.\n"
      "The perpendicular distance between their lines of action is 2a sin θ, so τ = qE × 2a sin θ = pE sin θ, i.e. τ = p × E.\n"
      "The dipole is in stable equilibrium when p is along E (θ = 0), since a small rotation produces a torque that turns it back."),
    Q(GL, "cube-face", 3, "average", "A charge of 2 μC is at the centre of a cube of side 10 cm. Find the flux through (a) the whole cube, (b) one face. Would it change if the cube's side were doubled?",
      "(a) By Gauss's law, φ = q/ε₀ = 2 × 10⁻⁶/8.854 × 10⁻¹² ≈ 2.26 × 10⁵ N m² C⁻¹.\n"
      "(b) By symmetry, each of the six faces gets one sixth: about 3.8 × 10⁴ N m² C⁻¹.\n"
      "Doubling the side doesn't change the enclosed charge, so neither flux changes."),
    Q(CL, "null", 3, "average", "Charges +16 μC and +4 μC are 60 cm apart. Where on the line joining them must a third charge be placed so that it feels no net force?",
      "The point must lie between the charges, where the forces are opposite; let it be x from the 16 μC charge.\n"
      "For balance, 16/x² = 4/(0.6 − x)², so 4/x = 2/(0.6 − x), giving 2.4 − 4x = 2x.\n"
      "So x = 0.4 m: 40 cm from the 16 μC charge (20 cm from the 4 μC charge), whatever the third charge is."),
    Q(GW, "wire-num", 3, "average", "An infinitely long wire carries a uniform charge of 3 μC per metre. Find the field at 20 cm from it, and the force on a 1 nC charge placed there.",
      "E = λ/(2πε₀r) = 2kλ/r = 2 × 9 × 10⁹ × 3 × 10⁻⁶/0.2.\n"
      "So E = 2.7 × 10⁵ N C⁻¹, radially outwards.\n"
      "The force on 1 nC is qE = 10⁻⁹ × 2.7 × 10⁵ = 2.7 × 10⁻⁴ N, away from the wire."),
    CASE(DF, "case-dipole-field", "average",
         "A dipole of moment p = 3 × 10⁻⁹ C m is placed in a uniform field of 2 × 10⁴ N C⁻¹. A student rotates it from θ = 0° to 90° and then to 180°.",
         [("At θ = 30°, the torque is", [
              ("3 × 10⁻⁵ N m", True, "pE sin 30° = 6 × 10⁻⁵ × 0.5."),
              ("6 × 10⁻⁵ N m", False, "That's at 90°."),
              ("5.2 × 10⁻⁵ N m", False, "That uses cos 30°."),
              ("zero", False, "Only at 0° or 180°."),
          ]),
          ("The maximum torque is", [
              ("6 × 10⁻⁵ N m at 90°", True, "pE."),
              ("6 × 10⁻⁵ N m at 0°", False, "At 0° the torque is zero."),
              ("3 × 10⁻⁵ N m", False, "That's at 30°."),
              ("1.5 × 10⁻¹³ N m", False, "Multiply p and E."),
          ]),
          ("At θ = 180°, the dipole is in", [
              ("unstable equilibrium", True, "A small tilt makes it swing round."),
              ("stable equilibrium", False, "That's at 0°."),
              ("motion along the field", False, "Net force is zero."),
              ("maximum torque", False, "Torque is zero there."),
          ]),
          ("The net force on the dipole at any angle is", [
              ("zero", True, "Uniform field."),
              ("pE", False, "That's the maximum torque."),
              ("qE", False, "The two forces cancel."),
              ("2qE", False, "They're opposite."),
          ])]),
    CASE(GL, "case-cube", "average",
         "A cube of side 20 cm surrounds a region in which there are charges of +5 nC and −3 nC. A further charge of +10 nC lies just outside the cube. (ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²)",
         [("The net charge enclosed is", [
              ("+2 nC", True, "+5 − 3."),
              ("+12 nC", False, "The +10 nC is outside."),
              ("+18 nC", False, "Only inside charges count."),
              ("−3 nC", False, "Add both inside charges."),
          ]),
          ("The net flux through the cube is about", [
              ("226 N m² C⁻¹", True, "2 × 10⁻⁹/8.854 × 10⁻¹²."),
              ("1356 N m² C⁻¹", False, "That includes the outside charge."),
              ("2.26 × 10⁵ N m² C⁻¹", False, "Check: 2 nC, not 2 μC."),
              ("zero", False, "The enclosed charge isn't zero."),
          ]),
          ("The +10 nC charge outside", [
              ("affects the field on the surface but not the net flux", True, "Its lines enter and leave."),
              ("adds to the flux", False, "Outside charges give zero net flux."),
              ("has no effect on the field", False, "It changes E at the surface."),
              ("makes the flux negative", False, "Its net flux is zero."),
          ]),
          ("If the cube were replaced by a sphere enclosing the same charges, the flux would", [
              ("stay the same", True, "Shape doesn't matter."),
              ("increase", False, "Only enclosed charge matters."),
              ("decrease", False, "Same enclosed charge."),
              ("become zero", False, "Same enclosed charge."),
          ])]),
    CASE(EF, "case-oil", "average",
         "In an oil-drop experiment, a tiny oil drop carrying 3 extra electrons is held still between two horizontal plates. The field between the plates is 2 × 10⁴ N C⁻¹, directed downwards, so the force on the negative drop is upwards. Take g = 9.8 m s⁻².",
         [("The charge on the drop is", [
              ("−4.8 × 10⁻¹⁹ C", True, "3 × (−1.6 × 10⁻¹⁹)."),
              ("+4.8 × 10⁻¹⁹ C", False, "Extra electrons make it negative."),
              ("−1.6 × 10⁻¹⁹ C", False, "There are three electrons."),
              ("−3 C", False, "Multiply by e."),
          ]),
          ("For the drop to be held still, the electric force must", [
              ("balance its weight, acting upwards", True, "qE = mg."),
              ("act downwards", False, "It must balance the weight."),
              ("be zero", False, "It must cancel gravity."),
              ("be twice the weight", False, "They must be equal."),
          ]),
          ("The electric force on the drop is", [
              ("9.6 × 10⁻¹⁵ N", True, "4.8 × 10⁻¹⁹ × 2 × 10⁴."),
              ("4.8 × 10⁻¹⁵ N", False, "Check: 4.8 × 2 = 9.6."),
              ("2 × 10⁴ N", False, "That's E."),
              ("9.6 × 10⁻¹⁹ N", False, "Multiply by 2 × 10⁴."),
          ]),
          ("The mass of the drop is about", [
              ("9.8 × 10⁻¹⁶ kg", True, "qE/g = 9.6 × 10⁻¹⁵/9.8."),
              ("9.6 × 10⁻¹⁵ kg", False, "Divide the force by g."),
              ("1 × 10⁻¹⁰ kg", False, "Check the powers of ten."),
              ("4.9 × 10⁻¹⁶ kg", False, "qE/g ≈ 9.8 × 10⁻¹⁶ kg."),
          ])]),
    CASE(GS, "case-shell", "average",
         "A thin metal shell of radius 10 cm carries a charge of 3 μC spread uniformly over it.",
         [("The field 5 cm from the centre is", [
              ("zero", True, "Inside the shell."),
              ("1.08 × 10⁷ N C⁻¹", False, "That treats the point as outside."),
              ("2.7 × 10⁶ N C⁻¹", False, "Inside, E = 0."),
              ("depends on direction", False, "It's zero everywhere inside."),
          ]),
          ("The field just outside the surface is", [
              ("2.7 × 10⁶ N C⁻¹", True, "kq/R² = 9 × 10⁹ × 3 × 10⁻⁶/0.01."),
              ("zero", False, "That's inside."),
              ("1.35 × 10⁶ N C⁻¹", False, "That's σ/2ε₀ thinking."),
              ("2.7 × 10⁵ N C⁻¹", False, "R² = 0.01 m²."),
          ]),
          ("The field 30 cm from the centre is", [
              ("3 × 10⁵ N C⁻¹", True, "kq/r² with r = 0.3."),
              ("2.7 × 10⁶ N C⁻¹", False, "Use r = 0.3 m."),
              ("9 × 10⁵ N C⁻¹", False, "r² = 0.09."),
              ("zero", False, "It's outside."),
          ]),
          ("From outside, the shell behaves like", [
              ("a point charge of 3 μC at its centre", True, "Gauss's law."),
              ("an infinite sheet", False, "It's like a point charge."),
              ("a dipole", False, "It has net charge."),
              ("a neutral body", False, "It's charged."),
          ])]),
    Q(ED, "derive-eq", 5, "average",
      "Derive the electric field at a point on the equatorial line of a dipole at distance r from its centre. Compare it with the field on the axis at the same distance.",
      "Let ±q be 2a apart and P be on the perpendicular bisector at distance r; both charges are at distance √(r² + a²) from P.\n"
      "Each field has magnitude q/(4πε₀(r² + a²)); their components perpendicular to the axis cancel.\n"
      "Their components parallel to the axis add, each being the magnitude times a/√(r² + a²), both pointing from +q towards −q (opposite to p).\n"
      "So E = 2qa/(4πε₀(r² + a²)^(3/2)) opposite to p, which for r ≫ a becomes E = p/(4πε₀r³).\n"
      "On the axis E = 2p/(4πε₀r³) along p, so at the same distance the axial field is twice the equatorial field and in the opposite direction."),
    Q(GS, "derive-shell", 5, "average",
      "Using Gauss's law, find the electric field due to a uniformly charged thin spherical shell (charge q, radius R) at a point (a) outside, (b) inside the shell. Sketch (describe) the E–r graph.",
      "By symmetry the field is radial and has the same magnitude at all points at distance r from the centre, so use concentric spherical Gaussian surfaces.\n"
      "(a) For r > R, the flux is E × 4πr² and the enclosed charge is q, so E = q/(4πε₀r²): as if all the charge were at the centre.\n"
      "(b) For r < R, the Gaussian sphere encloses no charge, so E × 4πr² = 0 and E = 0.\n"
      "At the surface E = q/(4πε₀R²) = σ/ε₀.\n"
      "The E–r graph is zero up to R, jumps to its maximum at R, and then falls off as 1/r²."),
    Q(CL, "coulomb-full", 5, "average",
      "State Coulomb's law in scalar and vector form. Show that the forces obey Newton's third law. How does the force change in a medium of dielectric constant K? Compare it with gravity.",
      "Coulomb's law: the force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance: F = (1/4πε₀)q₁q₂/r².\n"
      "In vector form, the force on q₂ due to q₁ is F₂₁ = (1/4πε₀)(q₁q₂/r²) r̂₂₁, where r̂₂₁ points from q₁ to q₂.\n"
      "Since r̂₁₂ = −r̂₂₁, F₁₂ = −F₂₁: the forces are equal and opposite, as Newton's third law requires.\n"
      "In a medium of dielectric constant K, the force is reduced to F/K.\n"
      "The electric force between two protons is about 10³⁶ times their gravitational attraction."),
    Q(GL, "gauss-full", 5, "average",
      "State Gauss's law and prove it for a point charge enclosed by a sphere. Explain why the shape of the surface and charges outside it do not affect the total flux.",
      "Gauss's law states that the total flux through a closed surface equals the enclosed charge divided by ε₀: ∮E·dS = q/ε₀.\n"
      "For a charge q at the centre of a sphere of radius r, E = q/(4πε₀r²) is radial and parallel to every area element.\n"
      "So the flux is E × 4πr² = q/ε₀, independent of r.\n"
      "For any other closed surface round q, the same field lines cross it, so the flux is the same: the shape doesn't matter.\n"
      "A charge outside sends lines that enter and then leave the surface, giving zero net flux."),

    # ===================== DIFFICULT =====================
    M(CL, "share", 1, "difficult", "Two identical spheres with charges +8 μC and −2 μC attract with force F. After touching and returning to the same separation, the force is", [
        ("9F/16, repulsive", True, "Each gets +3 μC: 9 vs 16."),
        ("F, repulsive", False, "Charges change: 3 × 3 = 9."),
        ("zero", False, "Total +6 μC is shared."),
        ("9F/16, attractive", False, "Both are now positive."),
    ]),
    M(EF, "electron-acc", 1, "difficult", "An electron is released in a uniform field of 1000 N C⁻¹. Its acceleration is about", [
        ("1.8 × 10¹⁴ m s⁻²", True, "eE/m = 1.6 × 10⁻¹⁹ × 10³/9.1 × 10⁻³¹."),
        ("1.6 × 10⁻¹⁶ m s⁻²", False, "That's the force in N."),
        ("9.8 m s⁻²", False, "Gravity is negligible here."),
        ("1.0 × 10¹¹ m s⁻²", False, "That's closer to a proton's."),
    ]),
    M(GL, "corner", 1, "difficult", "A charge q is placed at a corner of a cube. The flux through the cube is", [
        ("q/8ε₀", True, "Eight cubes would surround the corner."),
        ("q/ε₀", False, "The charge isn't enclosed."),
        ("q/6ε₀", False, "That's centre, per face."),
        ("zero", False, "Some lines pass through."),
    ]),
    M(ED, "ratio", 1, "difficult", "At the same distance r ≫ a, the ratio of the axial to equatorial field of a dipole is", [
        ("2 : 1", True, "2p/r³ against p/r³."),
        ("1 : 1", False, "The axial field has a factor 2."),
        ("1 : 2", False, "The axial field is larger."),
        ("4 : 1", False, "It's 2 : 1."),
    ]),
    AR(GW, "ar-sheet", "difficult",
       "The field of an infinite plane sheet of charge does not depend on the distance from it.",
       "The field lines of an infinite sheet spread out as they go away from it.", 2, [
        "R is false: the lines are parallel and don't spread, which is why E is constant.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(FX, "ar-zero-flux", "difficult",
       "If the net flux through a closed surface is zero, the field on the surface must be zero everywhere.",
       "The net charge inside a closed surface with zero net flux must be positive.", 3, [
        "A is false: equal inward and outward flux gives zero net flux with non-zero E.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: zero flux means zero net enclosed charge, and E can be non-zero on the surface.",
    ]),
    AR(DF, "ar-paper", "difficult",
       "A charged comb attracts neutral bits of paper.",
       "The electric field near a dipole falls off as 1/r³.", 1, [
        "Both are true, but R doesn't explain A (induced dipoles are pulled into the comb's stronger, non-uniform field).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CP, "ar-conserve", "difficult",
       "In the decay of a neutron into a proton and an electron (and an antineutrino), charge is conserved.",
       "The total charge of an isolated system remains constant even when particles are created or destroyed.", 0, [
        "Correct. 0 = +e − e + 0.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(MC, "square", 2, "difficult", "Charges +q, +q, +q and +q sit at the corners of a square, and a charge Q is at its centre. What is the net force on Q? What if one corner charge is removed?",
      "With all four, the forces on Q from opposite corners cancel in pairs, so the net force is zero.\n"
      "With one removed, the net force equals the force the missing charge would have exerted, reversed: kqQ/(a²/2) directed towards the empty corner (for like charges)."),
    Q(GS, "jump", 2, "difficult", "Show that the field just outside a charged spherical shell equals σ/ε₀, where σ is its surface charge density.",
      "Just outside, E = q/(4πε₀R²), and q = σ × 4πR².\n"
      "So E = σ × 4πR²/(4πε₀R²) = σ/ε₀."),
    Q(FL, "no-loop", 2, "difficult", "Why can't electrostatic field lines form closed loops?",
      "The electrostatic field is conservative: the work done in taking a charge round any closed path is zero.\n"
      "If a field line formed a closed loop, a charge moved along it would have work done on it all the way round, giving non-zero work, which is impossible."),
    Q(CC, "rod-field", 2, "difficult", "Why is Gauss's law easy to use for an infinitely long wire but not for a short charged rod?",
      "For an infinitely long wire, symmetry means E is radial and constant on a coaxial cylinder, so the flux integral is simply E × 2πrl.\n"
      "For a short rod, the field varies in size and direction over any simple surface, so E can't be taken out of the flux integral."),
    Q(ED, "dipole-num", 3, "difficult", "A dipole consists of charges ±2 nC separated by 1 mm. Find the dipole moment and the field at 10 cm from its centre (a) on the axis, (b) on the equatorial line.",
      "The dipole moment is p = q × 2a = 2 × 10⁻⁹ × 10⁻³ = 2 × 10⁻¹² C m.\n"
      "(a) On the axis, E = 2kp/r³ = 2 × 9 × 10⁹ × 2 × 10⁻¹²/(0.1)³ = 36 N C⁻¹, along p.\n"
      "(b) On the equatorial line, E = kp/r³ = 18 N C⁻¹, opposite to p."),
    Q(GW, "sigma-calc", 3, "difficult", "Two large parallel plates carry +4.425 × 10⁻⁹ C m⁻² and −4.425 × 10⁻⁹ C m⁻². Find the field (a) of one plate alone, (b) between the plates, (c) outside them.",
      "(a) One plate alone gives E = σ/2ε₀ = 4.425 × 10⁻⁹/(2 × 8.854 × 10⁻¹²) ≈ 250 N C⁻¹.\n"
      "(b) Between the plates the two fields add: E = σ/ε₀ ≈ 500 N C⁻¹, from the positive to the negative plate.\n"
      "(c) Outside the plates the two fields are opposite and cancel: E = 0."),
    Q(CL, "tension", 3, "difficult", "Two small balls each carrying +1 μC are 4 cm apart, and a third ball carrying +4 μC is placed midway between them. Find (a) the net force on the 4 μC ball, (b) the force between the two 1 μC balls, (c) the force on each 1 μC ball due to the 4 μC ball.",
      "(a) The 4 μC ball is 2 cm from each 1 μC ball; the two repulsions are equal and opposite, so the net force on it is zero.\n"
      "(b) The force between the two 1 μC balls is kq²/r² = 9 × 10⁹ × 10⁻¹²/(0.04)² ≈ 5.6 N.\n"
      "(c) Each 1 μC ball is pushed outwards by the 4 μC ball with force 9 × 10⁹ × 4 × 10⁻¹²/(0.02)² = 90 N."),
    Q(EF, "two-charges", 3, "difficult", "Charges +4 μC and −1 μC are 30 cm apart. Find a point on the line joining them, other than at infinity, where the field is zero.",
      "Between the charges both fields point the same way (towards −1 μC), so the null point lies outside, beyond the smaller charge.\n"
      "At distance x beyond the −1 μC charge: 4/(0.3 + x)² = 1/x², so 2x = 0.3 + x.\n"
      "So x = 0.3 m: 30 cm beyond the −1 μC charge (60 cm from the +4 μC charge)."),
    CASE(GW, "case-wire", "difficult",
         "A long straight wire carries a uniform linear charge density of 2 μC m⁻¹. Point A is 10 cm from it and point B is 20 cm from it. An electron is released from rest at B.",
         [("The field at A is", [
              ("3.6 × 10⁵ N C⁻¹", True, "2kλ/r = 2 × 9 × 10⁹ × 2 × 10⁻⁶/0.1."),
              ("1.8 × 10⁵ N C⁻¹", False, "That's at B."),
              ("7.2 × 10⁵ N C⁻¹", False, "Check: 3.6 × 10⁴/0.1."),
              ("3.6 × 10⁶ N C⁻¹", False, "r = 0.1 m."),
          ]),
          ("The ratio E_A/E_B is", [
              ("2", True, "E ∝ 1/r."),
              ("4", False, "That's 1/r²."),
              ("1/2", False, "A is closer: stronger."),
              ("1", False, "It depends on r."),
          ]),
          ("The electron moves", [
              ("towards the wire", True, "Attracted by the positive wire."),
              ("away from the wire", False, "Opposite charges attract."),
              ("parallel to the wire", False, "The field is radial."),
              ("in a circle", False, "It accelerates radially."),
          ]),
          ("The Gaussian surface used to find E is", [
              ("a coaxial cylinder", True, "Matches the symmetry."),
              ("a sphere", False, "Wrong symmetry."),
              ("a cube", False, "Use a cylinder."),
              ("a flat disc", False, "Not closed."),
          ])]),
    CASE(MC, "case-triangle", "difficult",
         "Charges q_A = +2 μC, q_B = −2 μC and q_C = +1 μC are at the corners A, B and C of an equilateral triangle of side 30 cm.",
         [("The force on C due to A is", [
              ("0.2 N, away from A", True, "9 × 10⁹ × 2 × 10⁻¹²/0.09."),
              ("0.2 N, towards A", False, "Like charges repel."),
              ("0.6 N", False, "r² = 0.09."),
              ("2 N", False, "Check the powers of ten."),
          ]),
          ("The force on C due to B is", [
              ("0.2 N, towards B", True, "Opposite charges attract."),
              ("0.2 N, away from B", False, "They attract."),
              ("0.4 N", False, "Same distance and size of charge as A."),
              ("zero", False, "B is charged."),
          ]),
          ("The angle between these two forces is", [
              ("120°", True, "Away from A and towards B."),
              ("60°", False, "One is away, one is towards."),
              ("90°", False, "It's 120°."),
              ("180°", False, "Not opposite."),
          ]),
          ("The resultant force on C is", [
              ("0.2 N, parallel to AB", True, "Two equal forces at 120° give the same magnitude."),
              ("0.4 N", False, "They're 120° apart."),
              ("0.35 N", False, "That's for 60°."),
              ("zero", False, "They don't cancel."),
          ])]),
    CASE(FX, "case-flux", "difficult",
         "A uniform field E = (3 × 10³ N C⁻¹) î passes through a closed cylinder of radius 5 cm and length 10 cm whose axis is along x. No charge is inside.",
         [("The flux through the flat face where the field enters is", [
              ("−23.6 N m² C⁻¹", True, "−E × πr² = −3000 × 0.00785."),
              ("+23.6 N m² C⁻¹", False, "Entering: negative (outward normal opposite to E)."),
              ("zero", False, "E is along this face's normal."),
              ("−300 N m² C⁻¹", False, "Area = π(0.05)²."),
          ]),
          ("The flux through the curved surface is", [
              ("zero", True, "E is parallel to the curved surface."),
              ("+23.6 N m² C⁻¹", False, "E is parallel to it."),
              ("−23.6 N m² C⁻¹", False, "No lines cross it."),
              ("94 N m² C⁻¹", False, "Zero."),
          ]),
          ("The total flux through the cylinder is", [
              ("zero", True, "In = out; no charge enclosed."),
              ("+47 N m² C⁻¹", False, "In and out cancel."),
              ("−23.6 N m² C⁻¹", False, "Add the other face."),
              ("3000 N m² C⁻¹", False, "Zero."),
          ]),
          ("If a charge of +1 nC were placed inside, the total flux would become about", [
              ("113 N m² C⁻¹", True, "q/ε₀ = 10⁻⁹/8.854 × 10⁻¹²."),
              ("zero", False, "Enclosed charge gives flux."),
              ("23.6 N m² C⁻¹", False, "Use q/ε₀."),
              ("1.13 × 10⁵ N m² C⁻¹", False, "That's for 1 μC."),
          ])]),
    CASE(CC, "case-rod", "difficult",
         "A thin rod 50 cm long has 5 μC spread uniformly along it. A thin square plate of side 10 cm has 2 μC spread uniformly over one face, and a solid insulating sphere of radius 3 cm has 1.13 μC spread through its volume.",
         [("The rod's linear charge density is", [
              ("10 μC m⁻¹", True, "5 μC/0.5 m."),
              ("2.5 μC m⁻¹", False, "Divide by 0.5, not multiply."),
              ("5 μC m⁻¹", False, "The rod is 0.5 m long."),
              ("100 μC m⁻¹", False, "Check: 5/0.5."),
          ]),
          ("The plate's surface charge density is", [
              ("200 μC m⁻²", True, "2 μC/0.01 m²."),
              ("20 μC m⁻²", False, "Area = 0.01 m²."),
              ("2 μC m⁻²", False, "Divide by the area."),
              ("2000 μC m⁻²", False, "0.1 × 0.1 = 0.01."),
          ]),
          ("The sphere's volume charge density is about", [
              ("0.01 C m⁻³", True, "1.13 × 10⁻⁶/(4/3 π × 2.7 × 10⁻⁵) ≈ 1.13 × 10⁻⁶/1.13 × 10⁻⁴."),
              ("1 C m⁻³", False, "Check the volume: about 1.13 × 10⁻⁴ m³."),
              ("10⁻⁴ C m⁻³", False, "Divide charge by volume."),
              ("1.13 C m⁻³", False, "Check the powers of ten."),
          ]),
          ("To find the field of the short rod at a nearby point, you would", [
              ("add the fields of small charge elements (integrate)", True, "No symmetry for Gauss's law."),
              ("use Gauss's law with a cylinder", False, "A short rod lacks the needed symmetry."),
              ("treat it as a point charge always", False, "Only far away."),
              ("use σ/2ε₀", False, "That's a sheet."),
          ])]),
    Q(GW, "derive-wire-d", 5, "difficult",
      "Using Gauss's law, derive the field of an infinitely long straight wire with linear charge density λ. Show how the field varies with distance and compare this with a point charge and an infinite sheet.",
      "By symmetry the field of the wire is radial, perpendicular to it, and of equal size at equal distances r.\n"
      "Choose a coaxial Gaussian cylinder of radius r and length l: the flat ends contribute no flux, since E is parallel to them, and the curved surface gives E × 2πrl.\n"
      "The enclosed charge is λl, so E × 2πrl = λl/ε₀, giving E = λ/(2πε₀r).\n"
      "So the field of a line charge falls as 1/r.\n"
      "By comparison, a point charge's field falls as 1/r², and an infinite sheet's field (σ/2ε₀) does not depend on distance."),
    Q(DF, "dipole-full-d", 5, "difficult",
      "Derive the torque on a dipole in a uniform field and explain the conditions for stable and unstable equilibrium. What happens to a dipole placed in a non-uniform field?",
      "In a uniform field the forces on +q and −q are qE and −qE, so the net force is zero.\n"
      "They form a couple whose arm is 2a sin θ, so τ = qE × 2a sin θ = pE sin θ, or τ = p × E.\n"
      "At θ = 0 (p along E) the torque is zero and any small displacement produces a restoring torque: stable equilibrium.\n"
      "At θ = 180° the torque is also zero, but a small displacement produces a torque that turns it further away: unstable equilibrium.\n"
      "In a non-uniform field the forces on the two charges differ, so there is a net force as well as a torque; a dipole aligned with the field is pulled towards the stronger field."),
    Q(EF, "superpose-full-d", 5, "difficult",
      "Define electric field. Charges +3 nC and −3 nC are at points 0.20 m apart. Find the field at the midpoint and at a point 0.20 m from each charge (equilateral position). (k = 9 × 10⁹ N m² C⁻²)",
      "The electric field at a point is the force per unit positive test charge placed there: E = F/q.\n"
      "At the midpoint, each charge is 0.10 m away and gives E = 9 × 10⁹ × 3 × 10⁻⁹/0.01 = 2700 N C⁻¹, both pointing towards −3 nC.\n"
      "So the field at the midpoint is 5400 N C⁻¹, directed towards the negative charge.\n"
      "At the equilateral point, each field has size 9 × 10⁹ × 3 × 10⁻⁹/0.04 = 675 N C⁻¹, one away from +q and one towards −q, at 120° to each other.\n"
      "Their resultant is 675 N C⁻¹, parallel to the line from +q to −q."),
    Q(GS, "conductor-d", 5, "difficult",
      "Explain electrostatic shielding using Gauss's law. Why is it safer to sit inside a car than under a tree during a thunderstorm?",
      "For a closed conducting shell, charge resides on its outer surface.\n"
      "A Gaussian surface drawn inside the cavity encloses no charge, so the flux through it, and hence the field inside, is zero.\n"
      "So a closed conductor keeps external electric fields out of the region it encloses: electrostatic shielding.\n"
      "A car's metal body acts as such a shell: if lightning strikes, the charge flows over the outside and the field inside stays nearly zero.\n"
      "A tree gives no such protection, and charge can pass through it and nearby people to the ground."),
]

from figs12p import apply
apply("electric-charges-and-fields", QS)
build("physics-12", "electric-charges-and-fields", QS)
