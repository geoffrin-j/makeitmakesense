"""Class 12 Physics, Chapter 6 Electromagnetic Induction: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/induction.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

FE, MX, FL, LZ = "faraday-experiments", "magnetic-flux", "faraday-law", "lenz-law"
ME, MI, SI, AG = "motional-emf", "mutual-inductance", "self-inductance", "ac-generator"
mu0 = 4 * math.pi * 1e-7


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    # easy
    assert near(0.4 * 0.05 * 0.5, 0.01) and near(30 * 0.01, 0.3)
    assert near(500 * 2e-3 / 0.1, 10)
    assert near(0.2 * 1 * 5, 1) and near(1 / 4, 0.25)
    assert near(0.5 * 4 / 0.2, 10) and near(0.5 * 0.5 * 16, 4)
    assert near(200 * 0.25 * 0.02 * 2 * math.pi * 25, 157)
    assert near(0.4 * 0.25 * 3, 0.3) and near(0.3 / 0.5, 0.6) and near(0.6 * 0.25 * 0.4, 0.06) and near(0.06 * 3, 0.18)
    assert near(500 * 0.1 * 2e-3 * 100, 10) and near(100 / (2 * math.pi), 15.9)
    # average
    assert near(100 * 4e-3 / 20, 0.02)
    assert near(0.15 / 30, 5e-3) and near(5e-3 * 2, 0.01)
    assert near(100 / (50 * 0.5 * 0.04), 100)
    L = mu0 * 2000 ** 2 * 1e-3 * 0.5
    assert near(L, 2.51e-3) and near(0.5 * L * 9, 0.0113) and near(100 * L, 0.251)
    assert near(0.5 * 0.5 * 2 * math.pi * 5 * 1, 7.85)
    Mx = mu0 * 2000 * 1000 * math.pi * 1e-4 * 0.4
    assert near(Mx, 3.16e-4) and near(Mx * 5 / 0.02, 0.079)
    assert near(2e-6 * 1 / 0.5e-6, 4)
    assert near(10 * 0.03 / 0.1, 3) and near(10 * 0.03 / 0.05, 6) and near(10 * 0.03 / 2, 0.15)
    assert near(0.5 * 0.2 * 25, 2.5) and near(0.2 * 5 / 0.01, 100)
    # difficult
    assert near(300 * math.sin(2 * math.pi * 50 / 600), 150)
    assert near(100 * 2 * 0.5 * 0.02 / 0.05, 40)
    assert near(0.05 * 2 * 100 * math.pi, 31.4)
    assert near(0.02 * 9.8 * 1 / (0.5 ** 2 * 0.4 ** 2), 4.9) and near(0.02 * 9.8 * 4.9, 0.96)
    assert near(0.5 ** 2 / (2 * mu0), 9.95e4) and near(9.95e4 * 1e-4, 9.95)
    e0 = 100 * 0.05 * 0.1 * 2 * math.pi * 50
    assert near(e0, 157) and near(e0 * math.sin(math.radians(60)), 136) and near(0.05 * 0.1 * 0.5, 2.5e-3)
    assert near(12 / 8, 1.5) and near(0.5 * 0.4 * 1.5 ** 2, 0.45) and near(0.4 * 1.5 / 2e-3, 300)
    assert near(0.5 * 0.4 * 4, 0.8) and near(0.8 / 2, 0.4) and near(0.4 * 0.4 * 0.5, 0.08) and near(0.08 * 4, 0.32) and near(0.4 ** 2 * 2, 0.32)
    assert near(0.5 * 0.1 * 4, 0.2) and near(0.2 ** 2 / (2 * mu0), 1.59e4)


check()

QS = [
    # ===================== EASY =====================
    M(MX, "unit", 1, "easy", "The SI unit of magnetic flux is the", [
        ("weber", True, "1 Wb = 1 T m²."),
        ("tesla", False, "That's the unit of B."),
        ("henry", False, "That's inductance."),
        ("gauss", False, "That's a unit of B."),
    ]),
    M(LZ, "energy", 1, "easy", "Lenz's law is a consequence of the conservation of", [
        ("energy", True, "An induced current aiding the change would create energy from nothing."),
        ("charge", False, "That's behind Kirchhoff's junction rule."),
        ("momentum", False, "It's about energy."),
        ("mass", False, "It's about energy."),
    ]),
    M(SI, "energy", 1, "easy", "The energy stored in an inductor L carrying current I is", [
        ("½LI²", True, "Work done against the back emf."),
        ("LI", False, "That's the flux linkage."),
        ("LI²", False, "Don't forget the ½."),
        ("½L²I", False, "It's ½LI²."),
    ]),
    AR(FL, "ar-steady", "easy",
       "No emf is induced in a coil at rest in a steady magnetic field.",
       "An emf is induced only when the flux linked with a coil changes.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(AG, "ar-source", "easy",
       "An AC generator converts mechanical energy into electrical energy.",
       "The magnetic field of the generator is the source of the electrical energy it produces.", 2, [
        "R is false: the energy comes from the work done turning the coil.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(MI, "ar-iron", "easy",
       "An iron core through two coils increases their mutual inductance.",
       "The SI unit of inductance is the henry.", 1, [
        "Both are true, but the unit doesn't explain A (the core's large permeability does).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(MX, "linkage-e", 2, "easy",
      "A coil of 30 turns and area 0.05 m² is in a uniform field of 0.4 T at 60° to its normal. Find the flux through each turn and the flux linkage.",
      "The flux through each turn is Φ = BA cos 60° = 0.4 × 0.05 × 0.5 = 0.01 Wb.\n"
      "The flux linkage is NΦ = 30 × 0.01 = 0.3 Wb."),
    Q(FL, "avg-e", 2, "easy",
      "The flux through each turn of a 500-turn coil changes by 2 × 10⁻³ Wb in 0.1 s. Find the average induced emf.",
      "By Faraday's law, |ε| = NΔΦ/Δt = 500 × 2 × 10⁻³/0.1.\n"
      "So the average induced emf is 10 V."),
    Q(ME, "rod-e", 2, "easy",
      "A rod 1 m long moves at 5 m s⁻¹ perpendicular to a field of 0.2 T, sliding on rails joined by a 4 Ω resistor. Find the emf and the current.",
      "The emf is ε = Blv = 0.2 × 1 × 5 = 1 V.\n"
      "The current is I = ε/R = 1/4 = 0.25 A."),
    Q(SI, "coil-e", 3, "easy",
      "The current in a 0.5 H inductor rises steadily from 0 to 4 A in 0.2 s. Find the back emf while it rises and the energy stored at 4 A. Which way does the back emf act?",
      "The back emf is |ε| = L dI/dt = 0.5 × 4/0.2 = 10 V.\n"
      "The energy stored at 4 A is ½LI² = ½ × 0.5 × 16 = 4 J.\n"
      "The back emf opposes the rise in current, acting against the source that drives it."),
    Q(LZ, "cases-e", 3, "easy",
      "Using Lenz's law, state the polarity of the near face of a coil when (a) the north pole of a magnet approaches it, (b) the north pole moves away, (c) the south pole approaches.",
      "(a) The near face becomes a north pole, repelling the approaching north pole and opposing the increase in flux.\n"
      "(b) The near face becomes a south pole, attracting the retreating north pole and opposing the decrease in flux.\n"
      "(c) The near face becomes a south pole, repelling the approaching south pole."),
    Q(AG, "peak-e", 3, "easy",
      "A generator coil of 200 turns and area 0.02 m² rotates at 25 revolutions per second in a field of 0.25 T. Find its peak emf. In what position of the coil is the emf at its peak?",
      "The angular speed is ω = 2π × 25 ≈ 157 rad s⁻¹.\n"
      "The peak emf is ε₀ = NBAω = 200 × 0.25 × 0.02 × 157 ≈ 157 V.\n"
      "The emf is at its peak when the plane of the coil is parallel to the field, so that the flux through it is zero but changing fastest."),
    CASE(FE, "magnet-e", "easy",
         "A student connects a coil to a sensitive galvanometer with its zero in the middle of the scale. The student pushes the north pole of a bar magnet into the coil, holds it still inside, and then pulls it out.",
         [("While the magnet is pushed in, the needle", [
             ("deflects to one side", True, "The flux through the coil is increasing."),
             ("stays at zero", False, "The flux is changing."),
             ("deflects both ways alternately", False, "It deflects one way while the flux increases."),
             ("deflects only if the magnet touches the coil", False, "Contact isn't needed."),
         ]),
          ("While the magnet is held still inside the coil, the needle", [
              ("returns to zero", True, "No change in flux, no emf."),
              ("stays deflected", False, "A steady flux induces nothing."),
              ("deflects further", False, "Nothing is changing."),
              ("oscillates", False, "Nothing is changing."),
          ]),
          ("As the magnet is pulled out, the needle", [
              ("deflects the opposite way", True, "The flux now decreases."),
              ("deflects the same way", False, "Decreasing flux reverses the current."),
              ("stays at zero", False, "The flux is changing."),
              ("deflects only if pulled out slowly", False, "Any change works; faster gives more."),
          ]),
          ("Moving the magnet faster", [
              ("gives a larger deflection", True, "The emf depends on the rate of change of flux."),
              ("gives a smaller deflection", False, "Faster change, larger emf."),
              ("makes no difference", False, "Rate matters."),
              ("reverses the deflection", False, "Direction depends on in or out, not speed."),
          ])]),
    CASE(ME, "rails-e", "easy",
         "A metal rod 25 cm long slides at a steady 3 m s⁻¹ along horizontal rails in a vertical magnetic field of 0.4 T. The rails are joined by a 0.5 Ω resistor; other resistances are negligible.",
         [("The emf induced in the rod is", [
             ("0.3 V", True, "Blv = 0.4 × 0.25 × 3."),
             ("1.2 V", False, "Use l = 0.25 m."),
             ("3 V", False, "Blv = 0.3 V."),
             ("0.03 V", False, "Check the arithmetic."),
         ]),
          ("The current in the circuit is", [
              ("0.6 A", True, "0.3/0.5."),
              ("0.15 A", False, "Divide ε by R."),
              ("6 A", False, "0.3/0.5 = 0.6."),
              ("1.5 A", False, "I = ε/R."),
          ]),
          ("The force needed to keep the rod moving steadily is", [
              ("0.06 N, along the motion", True, "IlB = 0.6 × 0.25 × 0.4, balancing the magnetic drag."),
              ("zero", False, "The magnetic force on the current opposes the motion."),
              ("0.6 N", False, "F = IlB."),
              ("0.06 N, against the motion", False, "You must push forwards to balance the drag."),
          ]),
          ("The power you supply is", [
              ("0.18 W, all turned into heat in the resistor", True, "Fv = I²R = 0.18 W."),
              ("0.06 W", False, "P = Fv = 0.06 × 3."),
              ("zero", False, "You do work against the drag."),
              ("0.9 W", False, "I²R = 0.36 × 0.5."),
          ])]),
    CASE(AG, "dynamo-e", "easy",
         "A bicycle dynamo has a coil of 500 turns, each of area 2 × 10⁻³ m², rotating in a field of 0.1 T. At a certain speed, it turns at 100 rad s⁻¹.",
         [("The peak emf is", [
             ("10 V", True, "NBAω = 500 × 0.1 × 2 × 10⁻³ × 100."),
             ("1 V", False, "Include all 500 turns."),
             ("100 V", False, "Check the area: 2 × 10⁻³ m²."),
             ("0.1 V", False, "NBAω = 10 V."),
         ]),
          ("The frequency of the alternating emf is about", [
              ("16 Hz", True, "ω/2π = 100/6.28."),
              ("100 Hz", False, "That's ω in rad s⁻¹."),
              ("628 Hz", False, "Divide by 2π."),
              ("50 Hz", False, "That's the mains frequency."),
          ]),
          ("If the rider pedals twice as fast, the peak emf", [
              ("doubles", True, "ε₀ ∝ ω."),
              ("stays the same", False, "ε₀ = NBAω."),
              ("quadruples", False, "It's proportional to ω."),
              ("halves", False, "Faster rotation, more emf."),
          ]),
          ("The energy to light the lamp comes from", [
              ("the rider, who has to pedal a little harder", True, "Work is done against the opposing torque."),
              ("the magnet, which slowly weakens", False, "The magnet isn't used up."),
              ("the lamp", False, "The lamp uses the energy."),
              ("nowhere: it's free", False, "Energy is conserved."),
          ])]),
    Q(LZ, "laws-e", 5, "easy",
      "State Faraday's and Lenz's laws of electromagnetic induction. Write Faraday's law as an equation and explain the minus sign. Show that Lenz's law follows from conservation of energy.",
      "Faraday's law: the emf induced in a circuit equals the rate of change of magnetic flux linked with it.\n"
      "For a coil of N turns, ε = −N dΦ/dt; the minus sign expresses Lenz's law.\n"
      "Lenz's law: the induced current flows in a direction that opposes the change in flux producing it.\n"
      "If the induced current aided the change, a magnet pushed towards a coil would be attracted further in, gaining speed and inducing larger currents without any work being done.\n"
      "That would create energy from nothing; so the current must oppose the change, and the work done against this opposition becomes electrical energy."),
    Q(ME, "derive-e", 5, "easy",
      "Derive the emf induced in a rod of length l moving with speed v on rails perpendicular to a field B. Find the force needed to keep it moving and show that the power supplied equals the heat produced in a resistance R.",
      "With the rod a distance x from the closed end, the flux through the circuit is Φ = Blx, and dx/dt = v.\n"
      "So the induced emf is ε = dΦ/dt = Blv (also obtained from the force qvB on each charge, doing work qvBl).\n"
      "The current is I = Blv/R, and the rod carrying it feels a magnetic force IlB = B²l²v/R opposing its motion (Lenz's law), so this force must be applied to keep it moving.\n"
      "The power supplied is P = Fv = B²l²v²/R.\n"
      "The heat produced per second is I²R = (Blv/R)²R = B²l²v²/R, the same, as energy conservation requires."),
    Q(AG, "derive-e", 5, "easy",
      "Describe the AC generator and derive the expression for the emf induced in its coil. Where is the emf greatest and where is it zero?",
      "An AC generator has a coil of N turns and area A rotated at constant angular speed ω in a uniform magnetic field B, driven by a turbine or engine.\n"
      "At time t the normal to the coil makes an angle ωt with B, so the flux through each turn is Φ = BA cos ωt.\n"
      "By Faraday's law, ε = −N dΦ/dt = NBAω sin ωt = ε₀ sin ωt, with peak emf ε₀ = NBAω and frequency ω/2π.\n"
      "The emf is greatest when the plane of the coil is parallel to the field, where the flux is zero but changing fastest.\n"
      "It is zero when the plane is perpendicular to the field, where the flux is greatest but momentarily not changing."),

    # ===================== AVERAGE =====================
    M(FL, "charge", 1, "average", "The charge that flows through a coil when the flux through it changes does NOT depend on", [
        ("the time taken for the change", True, "q = NΔΦ/R."),
        ("the number of turns", False, "q ∝ N."),
        ("the resistance of the coil", False, "q ∝ 1/R."),
        ("the change in flux", False, "q ∝ ΔΦ."),
    ]),
    M(SI, "turns", 1, "average", "A solenoid is rewound with twice as many turns over the same length and area. Its self-inductance", [
        ("becomes 4 times as large", True, "L ∝ n²."),
        ("doubles", False, "n appears squared."),
        ("halves", False, "More turns, more L."),
        ("stays the same", False, "L depends on n²."),
    ]),
    M(ME, "lengthwise", 1, "average", "A straight rod moves along its own length, perpendicular to a uniform magnetic field. The emf between its ends is", [
        ("zero", True, "The force qv × B is then perpendicular to the rod, not along it."),
        ("Blv", False, "That's when v is perpendicular to the rod."),
        ("½Blv", False, "It's zero."),
        ("maximum", False, "No charge is pushed along the rod."),
    ]),
    AR(SI, "ar-spark", "average",
       "A spark may jump across a switch when a circuit containing a large inductor is broken.",
       "The rapid fall in current induces a large back emf in the inductor.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(MX, "ar-sin", "average",
       "The flux through a loop is greatest when the plane of the loop is perpendicular to the field.",
       "Flux equals BA sin θ, where θ is the angle between B and the normal to the loop.", 2, [
        "R is false: with θ from the normal, Φ = BA cos θ.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(LZ, "ar-aid", "average",
       "An induced current always flows so as to aid the change in flux producing it.",
       "Lenz's law is a consequence of conservation of charge.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: it opposes the change.",
        "Correct. It opposes the change, and Lenz's law follows from conservation of energy.",
    ]),
    Q(FL, "q-m", 2, "average",
      "The flux through each turn of a 100-turn coil of resistance 20 Ω changes by 4 × 10⁻³ Wb. How much charge flows through the coil?",
      "The charge is q = NΔΦ/R = 100 × 4 × 10⁻³/20.\n"
      "So q = 0.02 C, whatever the time taken."),
    Q(MI, "find-m", 2, "average",
      "A current changing at 30 A s⁻¹ in one coil induces an emf of 0.15 V in another. Find their mutual inductance, and the flux linkage of the second coil when the first carries 2 A.",
      "M = |ε|/(dI/dt) = 0.15/30 = 5 × 10⁻³ H.\n"
      "The flux linkage is MI = 5 × 10⁻³ × 2 = 0.01 Wb."),
    Q(AG, "omega-m", 2, "average",
      "A coil of 50 turns and area 0.04 m² rotates in a field of 0.5 T. What angular speed gives a peak emf of 100 V?",
      "From ε₀ = NBAω, ω = ε₀/(NBA) = 100/(50 × 0.5 × 0.04).\n"
      "So ω = 100 rad s⁻¹, about 16 revolutions per second."),
    Q(SI, "solenoid-m", 3, "average",
      "A solenoid 50 cm long has 1000 turns of area 10 cm². Find its self-inductance and the energy stored at 3 A. What would L be with an iron core of μᵣ = 100?",
      "n = 1000/0.5 = 2000 m⁻¹, so L = μ₀n²Al = 4π × 10⁻⁷ × 4 × 10⁶ × 10⁻³ × 0.5 ≈ 2.5 × 10⁻³ H.\n"
      "The energy stored at 3 A is ½LI² = ½ × 2.5 × 10⁻³ × 9 ≈ 0.011 J.\n"
      "With the iron core, L = μᵣ × 2.5 × 10⁻³ ≈ 0.25 H."),
    Q(ME, "rotate-m", 3, "average",
      "A metal rod 1 m long rotates at 5 revolutions per second about one end, in a plane perpendicular to a field of 0.5 T. Find the emf between its ends.",
      "The speed along the rod rises from 0 at the pivot to ωl at the free end, with ω = 2π × 5 ≈ 31.4 rad s⁻¹.\n"
      "Using the average speed ωl/2, the emf is ε = Bl × ωl/2 = ½Bωl².\n"
      "ε = ½ × 0.5 × 31.4 × 1² ≈ 7.9 V."),
    Q(MI, "coaxial-m", 3, "average",
      "An inner solenoid of radius 1 cm with 2000 turns per metre lies inside an outer solenoid with 1000 turns per metre; both are 40 cm long. Find M, and the emf in the inner coil when the outer current rises by 5 A in 0.02 s.",
      "M = μ₀n₁n₂πr₁²l = 4π × 10⁻⁷ × 2000 × 1000 × π × 10⁻⁴ × 0.4.\n"
      "So the mutual inductance is M ≈ 3.2 × 10⁻⁴ H.\n"
      "The induced emf is |ε| = M ΔI/Δt = 3.2 × 10⁻⁴ × 5/0.02 ≈ 0.079 V."),
    CASE(MI, "wireless-m", "average",
         "A wireless phone charger has a flat coil in its base and another in the phone. An alternating current in the base coil induces an emf in the phone's coil. Take their mutual inductance as 2 μH.",
         [("The charger works by", [
             ("mutual induction", True, "A changing current in one coil induces an emf in the other."),
             ("self-induction", False, "That's the emf in the same coil."),
             ("motional emf", False, "Nothing is moving."),
             ("static electricity", False, "It's magnetic induction."),
         ]),
          ("If the base current changes by 1 A in 0.5 μs, the average emf in the phone coil is", [
              ("4 V", True, "M dI/dt = 2 × 10⁻⁶ × 2 × 10⁶."),
              ("2 V", False, "dI/dt = 2 × 10⁶ A s⁻¹."),
              ("1 μV", False, "Divide by the time."),
              ("0.5 V", False, "M × ΔI/Δt."),
          ]),
          ("Lifting the phone a few centimetres off the base", [
              ("reduces M, and the charging becomes much weaker", True, "Less flux links the phone's coil."),
              ("increases M", False, "Separation reduces coupling."),
              ("doesn't change M", False, "M depends on separation."),
              ("reverses the emf", False, "It weakens it."),
          ]),
          ("A steady direct current in the base coil would", [
              ("induce no emf in the phone", True, "No change in flux."),
              ("charge the phone faster", False, "Induction needs a change."),
              ("induce a steady emf", False, "Constant current, constant flux, no emf."),
              ("damage the phone", False, "It would simply do nothing."),
          ])]),
    CASE(FL, "graph-m", "average",
         "The flux through each turn of a 10-turn coil of resistance 2 Ω rises steadily from 0 to 0.03 Wb in 0.1 s, stays constant for the next 0.1 s, and then falls steadily to zero in 0.05 s.",
         [("The emf while the flux rises is", [
             ("3 V", True, "10 × 0.03/0.1."),
             ("0.3 V", False, "Multiply by the 10 turns."),
             ("6 V", False, "That's while it falls."),
             ("30 V", False, "0.03/0.1 = 0.3 per turn."),
         ]),
          ("The emf while the flux is constant is", [
              ("zero", True, "No change, no emf."),
              ("3 V", False, "Constant flux induces nothing."),
              ("0.3 V", False, "dΦ/dt = 0."),
              ("0.03 V", False, "It's zero."),
          ]),
          ("The emf while the flux falls is", [
              ("6 V, opposite in sign to the first", True, "Twice the rate, opposite direction."),
              ("3 V, same sign", False, "The rate is twice as large and the flux is falling."),
              ("6 V, same sign", False, "A falling flux reverses the emf."),
              ("zero", False, "The flux is changing."),
          ]),
          ("The charge that flows while the flux rises is", [
              ("0.15 C", True, "NΔΦ/R = 10 × 0.03/2."),
              ("0.3 C", False, "Divide by R = 2 Ω."),
              ("1.5 C", False, "NΔΦ/R."),
              ("0.015 C", False, "Include the 10 turns."),
          ])]),
    CASE(SI, "magnet-m", "average",
         "A large electromagnet has a self-inductance of 0.2 H and carries a steady 5 A. It is switched off, and the current falls to zero in 0.01 s.",
         [("The energy stored in it before switching off is", [
             ("2.5 J", True, "½LI² = ½ × 0.2 × 25."),
             ("1 J", False, "That's LI."),
             ("5 J", False, "Include the ½."),
             ("0.5 J", False, "Square the current."),
         ]),
          ("The average back emf while it switches off is", [
              ("100 V", True, "L ΔI/Δt = 0.2 × 5/0.01."),
              ("1 V", False, "Divide by 0.01 s."),
              ("10 V", False, "0.2 × 500 = 100."),
              ("2.5 V", False, "That's the energy in joules."),
          ]),
          ("This back emf", [
              ("tries to keep the current flowing, which can cause a spark at the switch", True, "It opposes the fall in current."),
              ("helps the current fall faster", False, "It opposes the change."),
              ("is zero, as the switch is open", False, "The rapid change induces a large emf."),
              ("only appears in AC circuits", False, "Any changing current induces it."),
          ]),
          ("Inductance is often compared with", [
              ("mass (inertia), resisting changes in current as mass resists changes in velocity", True, "½LI² ↔ ½mv²."),
              ("friction", False, "Friction dissipates energy; inductance stores it."),
              ("capacitance", False, "The mechanical analogue is mass."),
              ("resistance", False, "Resistance doesn't oppose change specifically."),
          ])]),
    Q(SI, "full-m", 5, "average",
      "Define self-inductance and its SI unit. Derive the self-inductance of a long solenoid and the energy stored in an inductor. Find both for a solenoid with 800 turns per metre, length 0.5 m and area 4 × 10⁻⁴ m², carrying 2 A.",
      "Self-inductance L is the flux linkage of a coil per unit current, NΦ = LI, so that ε = −L dI/dt; its unit is the henry, the inductance in which a current changing at 1 A s⁻¹ induces 1 V.\n"
      "For a long solenoid, B = μ₀nI passes through all nl turns of area A, so NΦ = μ₀n²AlI and L = μ₀n²Al.\n"
      "Building up the current against the back emf takes power LI dI/dt, so the energy stored is ∫LI dI = ½LI².\n"
      "Here L = 4π × 10⁻⁷ × 800² × 4 × 10⁻⁴ × 0.5 ≈ 1.6 × 10⁻⁴ H.\n"
      "The energy stored at 2 A is ½ × 1.6 × 10⁻⁴ × 4 ≈ 3.2 × 10⁻⁴ J."),
    Q(MI, "full-m", 5, "average",
      "Define mutual inductance. Derive the mutual inductance of two long coaxial solenoids, and show that M₁₂ = M₂₁ in this case. List the factors on which M depends.",
      "The mutual inductance M of two coils is the flux linkage of one per unit current in the other, N₁Φ₁ = M₁₂I₂, so that ε₁ = −M dI₂/dt.\n"
      "For an inner solenoid (radius r₁, n₁ turns per metre) inside an outer one (n₂ turns per metre), both of length l, a current I₂ in the outer gives B = μ₀n₂I₂ through each of the n₁l inner turns of area πr₁², so M₁₂ = μ₀n₁n₂πr₁²l.\n"
      "A current I₁ in the inner solenoid gives a field μ₀n₁I₁ only within radius r₁, so the flux through each of the n₂l outer turns is μ₀n₁I₁πr₁², giving M₂₁ = μ₀n₁n₂πr₁²l.\n"
      "So the two mutual inductances are equal: M₁₂ = M₂₁ = M.\n"
      "M depends on the numbers of turns, the sizes of the coils, their separation and relative orientation, and the permeability of the core."),
    Q(LZ, "examples-m", 5, "average",
      "State Lenz's law and explain it with the example of a magnet approaching and leaving a coil. Explain why a magnet dropped through a vertical copper tube falls slowly, and why an emf but no opposing force arises when the coil's circuit is open.",
      "Lenz's law: an induced current flows in the direction that opposes the change in flux that produces it.\n"
      "As a north pole approaches a coil, the flux increases and the near face becomes a north pole, repelling the magnet; as it leaves, the near face becomes a south pole, attracting it back.\n"
      "In a copper tube, the falling magnet changes the flux through the rings of the tube, inducing currents that oppose its motion, so it falls slowly, its energy becoming heat.\n"
      "With an open circuit, the changing flux still induces an emf, but no current can flow.\n"
      "With no current, there is no opposing magnetic force, and no extra work is needed to move the magnet."),

    # ===================== DIFFICULT =====================
    M(MX, "flip", 1, "difficult", "A loop of area A lies perpendicular to a uniform field B and is flipped over through 180°. The change in flux through it has magnitude", [
        ("2BA", True, "From +BA to −BA."),
        ("BA", False, "The flux reverses, so the change is 2BA."),
        ("zero", False, "The field now passes through the other way."),
        ("BA/2", False, "It changes from +BA to −BA."),
    ]),
    M(AG, "phase", 1, "difficult", "In an AC generator, the emf is greatest at the instant when the flux through the coil is", [
        ("zero", True, "That's when the flux changes fastest."),
        ("greatest", False, "Then dΦ/dt = 0."),
        ("half its greatest value", False, "ε ∝ sin ωt, Φ ∝ cos ωt."),
        ("negative and greatest", False, "dΦ/dt is zero there too."),
    ]),
    M(ME, "spin", 1, "difficult", "A rod of length l rotates with angular speed ω about one end, perpendicular to a uniform field B. The emf between its ends is", [
        ("½Bωl²", True, "Average speed ωl/2."),
        ("Bωl²", False, "Average the speed along the rod."),
        ("Bωl", False, "Check the units."),
        ("2Bωl²", False, "It's half, not double."),
    ]),
    AR(ME, "ar-falling", "difficult",
       "A metal rod falling horizontally through a horizontal magnetic field perpendicular to it develops an emf between its ends.",
       "Free charges in the moving rod feel a magnetic force along its length.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(SI, "ar-n2", "difficult",
       "The energy stored in an inductor carrying a current I is ½LI².",
       "The self-inductance of a long solenoid is proportional to the square of its number of turns per unit length.", 1, [
        "Both are true, but R doesn't explain A. A comes from the work done against the back emf.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(FL, "ar-rate", "difficult",
       "The charge that flows through a coil because of a change in flux doesn't depend on how fast the change happens.",
       "The emf induced in a coil doesn't depend on the rate of change of flux.", 2, [
        "R is false: the emf is proportional to the rate of change.",
        "R is false.",
        "Correct. A is true (q = NΔΦ/R); R is false.",
        "A is true.",
    ]),
    Q(AG, "instant-d", 2, "difficult",
      "A 50 Hz generator has a peak emf of 300 V, and its emf is zero at t = 0. Find the emf at t = 1/600 s.",
      "The emf is ε = ε₀ sin ωt with ω = 2π × 50, so ωt = 2π × 50/600 = π/6.\n"
      "So ε = 300 sin 30° = 150 V."),
    Q(MX, "flip-d", 2, "difficult",
      "A 100-turn coil of area 0.02 m² lies perpendicular to a field of 0.5 T. It is flipped over through 180° in 0.05 s. Find the average emf induced.",
      "The flux through each turn changes from +BA to −BA, a change of 2BA = 2 × 0.5 × 0.02 = 0.02 Wb.\n"
      "The average emf is NΔΦ/Δt = 100 × 0.02/0.05 = 40 V."),
    Q(SI, "sine-d", 2, "difficult",
      "The current in a 50 mH inductor varies as I = 2 sin(100πt) amperes. Find the largest back emf across it.",
      "The back emf is ε = −L dI/dt = −L × 2 × 100π cos(100πt).\n"
      "Its largest value is L × 200π = 0.05 × 628 ≈ 31 V."),
    Q(ME, "terminal-d", 3, "difficult",
      "A rod of mass 20 g and length 0.4 m slides without friction down a pair of vertical rails joined by a 1 Ω resistor, in a horizontal field of 0.5 T perpendicular to the rails. Find its terminal speed. (g = 9.8 m s⁻²)",
      "At speed v, the current is Blv/R, and the magnetic force on the rod is B²l²v/R, acting upward against its motion.\n"
      "At terminal speed, this force balances the weight: B²l²v/R = mg, so v = mgR/(B²l²).\n"
      "v = 0.02 × 9.8 × 1/(0.25 × 0.16) = 4.9 m s⁻¹."),
    Q(SI, "density-d", 3, "difficult",
      "Show that the energy per unit volume stored in a magnetic field B is B²/2μ₀. Find the energy stored in a region of volume 1 × 10⁻⁴ m³ where B = 0.5 T.",
      "For a long solenoid, L = μ₀n²Al and B = μ₀nI, so the stored energy ½LI² = ½μ₀n²AlI² = (B²/2μ₀) × Al.\n"
      "Since Al is the volume inside the solenoid, the energy per unit volume is B²/2μ₀.\n"
      "Here u = 0.25/(2 × 4π × 10⁻⁷) ≈ 9.9 × 10⁴ J m⁻³, so the energy is about 9.9 × 10⁴ × 10⁻⁴ ≈ 9.9 J."),
    Q(LZ, "ring-d", 3, "difficult",
      "An aluminium ring rests on top of a vertical coil with an iron core. Explain why the ring jumps up when the current in the coil is switched on, and why a ring with a cut in it doesn't.",
      "Switching on the current makes the flux through the ring increase rapidly, inducing a current in the ring.\n"
      "By Lenz's law, the ring's current opposes the increase, so its magnetic field is opposite to the coil's, and the ring is repelled and jumps up.\n"
      "In a cut ring an emf is induced but no current can flow, so there is no repulsive force and the ring doesn't jump."),
    CASE(ME, "fall-d", "difficult",
         "A horizontal rod of mass 20 g and length 0.4 m can slide freely down two vertical conducting rails, joined at the top by a 1 Ω resistor. A horizontal field of 0.5 T is perpendicular to the plane of the rails. The rod is released from rest. (g = 9.8 m s⁻²)",
         [("As the rod speeds up, the magnetic force on it", [
             ("grows and acts upward, opposing its fall", True, "F = B²l²v/R, opposing the motion."),
             ("stays constant", False, "It's proportional to v."),
             ("acts downward, speeding it up", False, "Lenz's law: it opposes the motion."),
             ("is zero", False, "A current flows in the rod."),
         ]),
          ("Its terminal speed is", [
              ("4.9 m s⁻¹", True, "mgR/B²l² = 0.196/0.04."),
              ("0.49 m s⁻¹", False, "B²l² = 0.25 × 0.16 = 0.04."),
              ("9.8 m s⁻¹", False, "Divide mgR by B²l²."),
              ("it never reaches one", False, "The drag grows until it balances the weight."),
          ]),
          ("At terminal speed, the current in the circuit is", [
              ("0.98 A", True, "Blv/R = 0.5 × 0.4 × 4.9."),
              ("4.9 A", False, "I = Blv/R."),
              ("0.2 A", False, "Include v."),
              ("9.8 A", False, "Check Blv = 0.98 V."),
          ]),
          ("At terminal speed, the rate at which heat is produced in the resistor is about", [
              ("0.96 W, equal to the rate gravity does work, mgv", True, "Energy conservation."),
              ("zero", False, "A current flows."),
              ("0.196 W", False, "That's mg in newtons; multiply by v."),
              ("4.8 W", False, "mgv = 0.196 × 4.9."),
          ])]),
    CASE(AG, "position-d", "difficult",
         "A generator coil of 100 turns and area 0.1 m² rotates at 50 revolutions per second in a uniform field of 0.05 T.",
         [("Its peak emf is about", [
             ("157 V", True, "NBAω = 100 × 0.05 × 0.1 × 314."),
             ("50 V", False, "Use ω = 2π × 50."),
             ("15.7 V", False, "Include all 100 turns."),
             ("314 V", False, "B = 0.05 T."),
         ]),
          ("When the plane of the coil is at 30° to the field, the emf is about", [
              ("136 V", True, "The normal is at 60°, so ε = ε₀ sin 60°."),
              ("79 V", False, "Angle to the plane is 30°, so the normal is at 60°."),
              ("157 V", False, "That's with the plane parallel to the field."),
              ("zero", False, "That's with the plane perpendicular to the field."),
          ]),
          ("At that same instant, the flux through each turn is", [
              ("2.5 × 10⁻³ Wb", True, "BA cos 60°."),
              ("4.3 × 10⁻³ Wb", False, "Use the angle between B and the normal: 60°."),
              ("5 × 10⁻³ Wb", False, "That's the largest flux."),
              ("0.25 Wb", False, "That's the flux linkage of all 100 turns."),
          ]),
          ("Doubling the number of turns while halving the area of each, the peak emf", [
              ("stays the same", True, "NA is unchanged."),
              ("doubles", False, "The area halves too."),
              ("halves", False, "N doubles."),
              ("quadruples", False, "NBAω is unchanged."),
          ])]),
    CASE(SI, "switch-d", "difficult",
         "A coil of self-inductance 0.4 H and resistance 8 Ω is connected to a 12 V supply. When the switch is opened, the current falls to zero in about 2 ms.",
         [("The steady current in the coil is", [
             ("1.5 A", True, "V/R."),
             ("30 A", False, "In the steady state only R limits the current."),
             ("4.8 A", False, "I = V/R = 12/8."),
             ("0.67 A", False, "Divide V by R."),
         ]),
          ("The energy stored in the coil is", [
              ("0.45 J", True, "½ × 0.4 × 1.5²."),
              ("0.6 J", False, "That's LI in Wb, not energy."),
              ("0.9 J", False, "Include the ½."),
              ("28.8 J", False, "Use ½LI²."),
          ]),
          ("The average emf induced when it switches off is", [
              ("300 V", True, "L ΔI/Δt = 0.4 × 1.5/0.002."),
              ("12 V", False, "The induced emf can be far larger than the supply."),
              ("0.3 V", False, "Divide by 0.002 s."),
              ("3 V", False, "0.6/0.002 = 300."),
          ]),
          ("The stored energy mainly ends up as", [
              ("heat and light in the spark at the switch, and heat in the coil", True, "It's dissipated as the current collapses."),
              ("energy returned to the supply", False, "The circuit is broken."),
              ("energy that stays in the coil", False, "With no current, the field is gone."),
              ("kinetic energy of the coil", False, "The coil doesn't move."),
          ])]),
    Q(ME, "energy-d", 5, "difficult",
      "A rod of length l slides at constant speed v on rails in a field B perpendicular to the plane, the rails being joined by a resistance R. Derive the emf, the current, the force needed and show that energy is conserved. Evaluate these for B = 0.5 T, l = 0.4 m, v = 4 m s⁻¹, R = 2 Ω.",
      "The flux through the circuit is Blx, increasing at rate Blv, so the emf is ε = Blv and the current is I = Blv/R.\n"
      "The rod carrying I in field B feels a force IlB = B²l²v/R opposing its motion, so an equal force must be applied to keep v constant.\n"
      "The mechanical power supplied, Fv = B²l²v²/R, equals the heat produced per second, I²R = B²l²v²/R, so energy is conserved.\n"
      "Here ε = 0.5 × 0.4 × 4 = 0.8 V and I = 0.8/2 = 0.4 A.\n"
      "The force needed is 0.4 × 0.4 × 0.5 = 0.08 N, and the power is 0.08 × 4 = 0.32 W, equal to I²R = 0.16 × 2 = 0.32 W."),
    Q(SI, "density-full-d", 5, "difficult",
      "Explain what is meant by the back emf of an inductor and why inductance is called electrical inertia. Derive the energy stored in an inductor and hence show that the energy density of a magnetic field is B²/2μ₀. Find it for B = 0.2 T.",
      "When the current in a coil changes, the changing flux linked with it induces an emf ε = −L dI/dt in the coil itself, called the back emf, which opposes the change.\n"
      "So an inductor resists changes in current, as mass resists changes in velocity; the stored energy ½LI² corresponds to ½mv².\n"
      "To build up the current against the back emf, the source supplies power LI dI/dt, so the work done is ∫LI dI = ½LI², stored in the magnetic field.\n"
      "For a long solenoid, L = μ₀n²Al and B = μ₀nI, so ½LI² = (B²/2μ₀)(Al), and since Al is the volume, the energy density is B²/2μ₀.\n"
      "For B = 0.2 T, u = 0.04/(2 × 4π × 10⁻⁷) ≈ 1.6 × 10⁴ J m⁻³."),
    Q(FL, "graph-d", 5, "difficult",
      "State Faraday's law. Show that the charge that flows in a coil depends only on the change of flux, not the rate. A 50-turn coil of resistance 5 Ω has the flux through each turn rise uniformly from 0 to 0.02 Wb in 0.1 s and then fall to zero in 0.4 s: find the emf and charge in each stage.",
      "Faraday's law: the induced emf equals the rate of change of flux linkage, ε = −N dΦ/dt.\n"
      "The current is (N/R) dΦ/dt in size, so the charge is q = ∫I dt = (N/R)∫dΦ = NΔΦ/R, which depends only on the total change of flux.\n"
      "While the flux rises, |ε| = 50 × 0.02/0.1 = 10 V, and q = 50 × 0.02/5 = 0.2 C.\n"
      "While it falls, |ε| = 50 × 0.02/0.4 = 2.5 V, in the opposite direction.\n"
      "The charge in the second stage is again 0.2 C (in the opposite direction), since the change of flux is the same."),
]

from figs12p import apply
apply("electromagnetic-induction", QS)
build("physics-12", "electromagnetic-induction", QS)
