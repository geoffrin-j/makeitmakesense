"""Class 12 Physics, Chapter 8 Electromagnetic Waves: practice bank (72 items, 4 per form × level).
Run: BANK_COURSE=physics-12 python3 scripts/practice/physics-12/em_waves.py
Every numerical is checked in check() below before the bank is written."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ.setdefault("BANK_COURSE", "physics-12")
from bank import Q, M, AR, CASE, build

DC, NAT, RI, VG = "displacement-current", "em-wave-nature", "spectrum-radio-infrared", "spectrum-visible-gamma"
C, EPS0, MU0 = 3.0e8, 8.85e-12, 4 * math.pi * 1e-7


def check():
    near = lambda a, b, tol=0.02: abs(a - b) <= tol * abs(b)
    assert near(4e-6 * 250, 1.0e-3)                       # 2-mark average: i_d = C dV/dt
    assert near(60 / C, 2.0e-7)                           # B0 = E0/c
    assert near(C / 900e6, 0.333)                         # 900 MHz
    assert near(2 * math.pi / 400, 1.57e-2) and near(1.2e11 / (2 * math.pi), 1.91e10) and near(36 / C, 1.2e-7)
    assert near(2 * math.pi / 1.0e3, 6.28e-3) and near(3.0e11 / (2 * math.pi), 4.77e10) and near(2.0e-8 * C, 6.0)
    assert near(0.20 / (EPS0 * 0.020), 1.13e12)          # case average dc
    assert near(C / 1.5, 2.0e8) and near(2.0e8 / 5.0e14, 4.0e-7)
    assert near(2.0e-3 / EPS0, 2.26e8) and near(2.0e-3 / (EPS0 * 0.010), 2.26e10)
    assert near(1 / math.sqrt(MU0 * EPS0), 3.0e8, 0.01) and near(MU0 * EPS0, 1.112e-17, 0.01)
    assert near(C / 0.10e-9, 3.0e18) and near(C / 500e-9, 6.0e14) and near(3.0e18 / 6.0e14, 5000)
    assert near(24e9 / 100e6, 240) and near(C / 24e9, 1.25e-2)
    assert near(C / 1.0e6, 300) and near(C / 1.0e8, 3.0) and near(C / 600e3, 500) and near(C / 15e6, 20)
    assert near(EPS0 * 0.05 * 1.5e11, 0.0664, 0.01)       # 5-mark difficult dc
    assert near(2.0e-6 * 3.0e5, 0.60)                    # 5-mark average dc
    assert near(C / 2.45e9, 0.122) and near(C / 5e-3, 6.0e10)
    assert near(1 / math.sqrt(MU0 * 4 * EPS0), 1.5e8, 0.01)
    assert near(24 / C, 8.0e-8) and near(2 * math.pi / 0.10, 62.8) and near(C / 3.0e9, 0.10)  # case-wave
    assert near(C / 6e9, 0.05) and near(500 / 0.05, 1e4) and near(C / 0.01e-9, 3e19)
    assert near(C / 1.0e-3 / 1e9, 300)                   # 1 mm ↔ 300 GHz


check()

QS = [
    # ===================== EASY =====================
    # --- MCQ ---
    M(DC, "source", 1, "easy", "Displacement current is produced by", [
        ("an electric field that changes with time", True, "Yes: $i_d = \\varepsilon_0\\, d\\Phi_E/dt$."),
        ("a steady electric field", False, "A steady field has $d\\Phi_E/dt = 0$, so no displacement current."),
        ("electrons crossing the gap between capacitor plates", False, "No charge crosses the gap. Displacement current needs no moving charge."),
        ("a steady magnetic field", False, "Displacement current comes from a changing electric field, not a magnetic one."),
    ]),
    M(NAT, "angle", 1, "easy", "In an electromagnetic wave, the angle between the electric field and the magnetic field is", [
        ("90°", True, "They are perpendicular to each other and to the direction of travel."),
        ("0°", False, "Parallel fields would not make a transverse electromagnetic wave."),
        ("180°", False, "That is still along the same line. They are at right angles."),
        ("45°", False, "The fields are exactly perpendicular."),
    ]),
    M(RI, "remote", 1, "easy", "The remote control of a TV set sends its signals using", [
        ("infrared waves", True, "An LED in the remote gives out infrared."),
        ("microwaves", False, "Microwaves are used in radar and ovens, not TV remotes."),
        ("ultraviolet rays", False, "UV would be harmful and is absorbed easily. Remotes use infrared LEDs."),
        ("gamma rays", False, "Gamma rays come from nuclei and are dangerous."),
    ]),
    M(VG, "shortest", 1, "easy", "Which of these has the shortest wavelength?", [
        ("Gamma rays", True, "They have the highest frequency and shortest wavelength of all."),
        ("Ultraviolet rays", False, "UV is shorter than visible light but much longer than gamma rays."),
        ("Visible light", False, "Visible light (400–700 nm) is far longer than gamma rays."),
        ("Infrared waves", False, "Infrared is longer than visible light."),
    ]),
    # --- Assertion–reason ---
    AR(DC, "ar-units", "easy",
       "While a capacitor is charging, the displacement current between its plates equals the conduction current in the wires.",
       "The SI unit of electric flux is V m.", 1, [
        "Both are true, but the unit of flux doesn't explain why the currents are equal.",
        "Correct. Both are true ($\\Phi_E$ is in N m² C⁻¹ = V m), but R is unrelated to A, which follows from $\\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$.",
        "R is true: N m² C⁻¹ is the same as V m.",
        "Both are true.",
    ]),
    AR(NAT, "ar-vacuum", "easy",
       "Light from the Sun reaches the Earth through empty space.",
       "Electromagnetic waves do not need a material medium to travel.", 0, [
        "Correct. Light is an electromagnetic wave, so it crosses vacuum.",
        "R is exactly why light can cross empty space.",
        "R is true: the oscillating quantities are fields, not matter.",
        "Both are true.",
    ]),
    AR(RI, "ar-physio", "easy",
       "Infrared lamps are used in physiotherapy.",
       "Infrared waves have shorter wavelengths than visible light.", 2, [
        "R is false: infrared has longer wavelengths than visible light.",
        "R is false, so it can't be a true statement that fails to explain A.",
        "Correct. A is true (infrared heats the tissue it is absorbed by), but infrared lies beyond the red end, at longer wavelengths.",
        "A is true: infrared lamps warm muscles.",
    ]),
    AR(VG, "ar-welder", "easy",
       "Welders wear masks with glass windows while welding.",
       "Ordinary glass absorbs ultraviolet radiation.", 0, [
        "Correct. The arc gives out intense UV, and the glass absorbs it.",
        "R is the reason the glass window protects the eyes.",
        "R is true.",
        "Both are true.",
    ]),
    # --- 2 marks ---
    Q(DC, "law", 2, "easy", "Write the Ampere–Maxwell law and name the two currents on its right-hand side.",
      r"The law states $\oint \vec B\cdot d\vec l = \mu_0\left(i_c + \varepsilon_0 \frac{d\Phi_E}{dt}\right)$ for any closed loop." "\n"
      r"$i_c$ is the conduction current (flow of charges) and $\varepsilon_0\, d\Phi_E/dt$ is the displacement current (changing electric flux)."),
    Q(NAT, "source", 2, "easy", "What is the source of electromagnetic waves? How is the frequency of the wave related to the source?",
      "Electromagnetic waves are produced by accelerated charges, for example a charge oscillating to and fro.\n"
      "The frequency of the wave equals the frequency at which the charge oscillates."),
    Q(RI, "name-two", 2, "easy", "Name the part of the electromagnetic spectrum (a) used in radar systems for aircraft navigation, (b) called heat waves.",
      "(a) Radar for aircraft navigation uses microwaves.\n(b) Infrared waves are called heat waves."),
    Q(VG, "medicine", 2, "easy", "Give one medical use each of X-rays and gamma rays.",
      "X-rays are used to take images for diagnosis, for example of broken bones (and to treat some cancers).\n"
      "Gamma rays are used to destroy cancer cells."),
    # --- 3 marks ---
    Q(DC, "define", 3, "easy", "Define displacement current. Write its expression and state when it is zero between the plates of a capacitor.",
      "Displacement current is the current that arises from an electric field (electric flux) changing with time; it produces a magnetic field just as a conduction current does.\n"
      r"Its expression is $i_d = \varepsilon_0\, d\Phi_E/dt$." "\n"
      "It is zero when the electric field between the plates is not changing, for example once the capacitor is fully charged by a steady source."),
    Q(NAT, "three-props", 3, "easy", "State three characteristics of electromagnetic waves.",
      "The electric and magnetic fields oscillate perpendicular to each other and to the direction of propagation, so the waves are transverse.\n"
      "They need no material medium and travel in vacuum at $c = 3 \\times 10^8$ m s⁻¹, whatever their wavelength.\n"
      "The electric and magnetic fields oscillate in phase with $E_0/B_0 = c$, and the waves carry energy."),
    Q(RI, "order-oven", 3, "easy", "Arrange in order of increasing wavelength: X-rays, microwaves, visible light, radio waves, infrared. Which of them heats food in an oven, and why does it heat food containing water?",
      "Increasing wavelength: X-rays, visible light, infrared, microwaves, radio waves.\n"
      "Microwaves heat food in a microwave oven.\n"
      "Their frequency matches a resonant frequency of water molecules, so energy is transferred efficiently to the molecules' motion and the food warms up."),
    Q(VG, "visible-ends", 3, "easy", "State the approximate wavelength range of visible light. Name the radiation just beyond each end of this range and give one use of each.",
      "Visible light ranges from about 400 nm (violet) to 700 nm (red).\n"
      "Beyond the red end (longer wavelength) is infrared, used in TV remote controls or physiotherapy lamps.\n"
      "Beyond the violet end (shorter wavelength) is ultraviolet, used in germ-killing lamps in water purifiers or LASIK eye surgery."),
    # --- Case studies ---
    CASE(DC, "case-capacitor", "easy",
         "Riya connects an uncharged parallel-plate capacitor, with air between its plates, to a battery through a resistor. For a short time a current flows in the wires and the charge on the plates grows. Using a sensitive probe, she finds a magnetic field circling the gap between the plates, even though no charge crosses the gap.",
         [("What produces the magnetic field in the gap?", [
              ("The changing electric field between the plates", True, "That is the displacement current."),
              ("Electrons jumping across the gap", False, "No charge crosses the air gap."),
              ("The battery's steady magnetic field", False, "A battery has no magnetic field of its own here."),
              ("Static charge on the plates", False, "Static charge gives a steady electric field, not a magnetic one."),
          ]),
          ("While the capacitor charges, the displacement current between the plates is", [
              ("equal to the current in the wires", True, "$i_d = dQ/dt = i_c$."),
              ("zero", False, "The field is changing while the capacitor charges, so $i_d \\ne 0$."),
              ("larger than the current in the wires", False, "It equals the conduction current."),
              ("smaller than the current in the wires", False, "It equals the conduction current."),
          ]),
          ("After a long time the capacitor is fully charged. The magnetic field in the gap is then", [
              ("zero", True, "The field between the plates no longer changes, so there is no displacement current."),
              ("at its largest", False, "The field is largest, but it has stopped changing."),
              ("unchanged", False, "It disappears once the flux stops changing."),
              ("reversed", False, "It does not reverse; it falls to zero."),
          ]),
          ("The expression for the displacement current is", [
              ("$\\varepsilon_0\\, d\\Phi_E/dt$", True, "Permittivity of free space times the rate of change of electric flux."),
              ("$\\mu_0\\, d\\Phi_E/dt$", False, "$\\mu_0$ appears in the Ampere–Maxwell law, not in $i_d$ itself."),
              ("$\\varepsilon_0 \\Phi_E$", False, "It depends on the rate of change of flux, not the flux."),
              ("$d\\Phi_B/dt$", False, "That is the rate of change of magnetic flux (Faraday's law)."),
          ])]),
    CASE(NAT, "case-history", "easy",
         "Maxwell's equations predicted waves of electric and magnetic fields travelling at $1/\\sqrt{\\mu_0\\varepsilon_0}$. Hertz first produced and detected such waves at radio frequencies in 1887. A few years later, Jagadish Chandra Bose in Kolkata produced waves 25 mm to 5 mm long, and Marconi sent waves over many kilometres.",
         [("The speed $1/\\sqrt{\\mu_0\\varepsilon_0}$ is about", [
              ("$3 \\times 10^8$ m s⁻¹", True, "The speed of light."),
              ("$3 \\times 10^6$ m s⁻¹", False, "Too small by 100. $\\mu_0\\varepsilon_0 \\approx 1.1 \\times 10^{-17}$ s² m⁻²."),
              ("$340$ m s⁻¹", False, "That is sound in air."),
              ("$9 \\times 10^{16}$ m s⁻¹", False, "That is $c^2$."),
          ]),
          ("Why were the first experiments done with radio waves rather than light?", [
              ("Circuits cannot oscillate fast enough to make light", True, "Light is about $10^{14}$ Hz; circuits reach about $10^{11}$ Hz."),
              ("Light is not an electromagnetic wave", False, "Light is an electromagnetic wave; it just has too high a frequency for circuits."),
              ("Radio waves travel faster", False, "All travel at $c$ in vacuum."),
              ("Radio waves need no medium but light does", False, "Neither needs a medium."),
          ]),
          ("Bose's waves (25 mm to 5 mm) belong to the region of", [
              ("microwaves", True, "0.1 m to 1 mm is the microwave region."),
              ("visible light", False, "Visible light is 400–700 nm."),
              ("X-rays", False, "X-rays are around a nanometre or shorter."),
              ("long radio waves", False, "Long radio waves are metres to kilometres long."),
          ]),
          ("In these waves the electric and magnetic fields are", [
              ("perpendicular to each other and to the direction of travel", True, "So the waves are transverse."),
              ("parallel to each other", False, "They are perpendicular."),
              ("along the direction of travel", False, "That would make a longitudinal wave."),
              ("out of phase by 90°", False, "They oscillate in phase."),
          ])]),
    CASE(RI, "case-radio", "easy",
         "A city has an AM station at 1000 kHz, an FM station at 100 MHz and a mobile-phone tower working in the UHF band. All of them use radio waves, produced by charges accelerating to and fro in their aerials.",
         [("The wavelength of the AM station is", [
              ("300 m", True, "$\\lambda = 3 \\times 10^8/10^6 = 300$ m."),
              ("3 m", False, "That is the FM station's wavelength."),
              ("30 m", False, "Check: $3 \\times 10^8 / 1 \\times 10^6$."),
              ("3 km", False, "That would be 100 kHz."),
          ]),
          ("The FM band lies between", [
              ("88 MHz and 108 MHz", True, "That's the FM band."),
              ("530 kHz and 1710 kHz", False, "That is the AM band."),
              ("54 MHz and 890 MHz", False, "That is the TV band."),
              ("1 GHz and 300 GHz", False, "That is the microwave region."),
          ]),
          ("Compared with the AM wave, the FM wave in air travels", [
              ("at the same speed", True, "All electromagnetic waves travel at (nearly) $c$ in air."),
              ("100 times faster", False, "Its frequency is 100 times higher, not its speed."),
              ("100 times slower", False, "The speed is the same; the wavelength is 100 times shorter."),
              ("faster, because its wavelength is shorter", False, "Speed doesn't depend on wavelength."),
          ]),
          ("Radio waves are produced by", [
              ("accelerated charges in aerials", True, "Oscillating charges in the aerial radiate."),
              ("hot bodies", False, "Hot bodies give out mainly infrared."),
              ("radioactive nuclei", False, "Nuclei give out gamma rays."),
              ("electrons hitting a metal target", False, "That produces X-rays."),
          ])]),
    CASE(VG, "case-hospital", "easy",
         "A hospital uses several kinds of electromagnetic radiation: an X-ray machine to look at broken bones, a source of gamma rays to treat a tumour, and ultraviolet lamps to sterilise water. Staff working with X-rays and gamma rays wear badges with photographic film to check their exposure.",
         [("The X-rays are produced by", [
              ("fast electrons striking a metal target", True, "That's how an X-ray tube works."),
              ("radioactive nuclei", False, "That's the source of gamma rays."),
              ("hot bodies", False, "Hot bodies give out infrared (and visible light if very hot)."),
              ("an aerial", False, "Aerials produce radio waves."),
          ]),
          ("Gamma rays are used on the tumour because they", [
              ("destroy living cells", True, "High-energy gamma rays kill cancer cells."),
              ("heat the tumour gently", False, "That would describe infrared."),
              ("show its shape on film", False, "Gamma rays are used here to destroy the cells."),
              ("are absorbed by water molecules", False, "That describes microwaves and infrared."),
          ]),
          ("The UV lamps sterilise water because ultraviolet", [
              ("kills germs", True, "UV lamps kill germs in water purifiers."),
              ("dissolves dirt", False, "UV does not dissolve anything; it kills microorganisms."),
              ("heats the water to boiling", False, "UV lamps don't boil the water."),
              ("is absorbed by glass", False, "That's true, but it isn't why UV sterilises water."),
          ]),
          ("Photographic film can detect", [
              ("both X-rays and gamma rays", True, "Film is darkened by both."),
              ("only X-rays", False, "Gamma rays also darken film."),
              ("only gamma rays", False, "X-rays also darken film."),
              ("neither", False, "Both darken photographic film."),
          ])]),
    # --- 5 marks ---
    Q(DC, "full-ampere", 5, "easy",
      "(a) Explain the inconsistency Maxwell found when Ampere's circuital law is applied to a capacitor being charged. (b) How did he remove it? (c) Write the Ampere–Maxwell law. (d) Show that the displacement current between the plates equals the current in the connecting wires.",
      "(a) For a loop round the wire, a flat surface pierced by the wire carries current $i$, but a surface with the same edge passing between the plates carries no conduction current, so Ampere's law gives two different values of $B$ for the same loop.\n"
      "(b) Maxwell added a displacement current, $i_d = \\varepsilon_0\\, d\\Phi_E/dt$, due to the changing electric field between the plates, so the total current is the same through every surface.\n"
      "(c) The corrected (Ampere–Maxwell) law is $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0\\, d\\Phi_E/dt\\right)$, with the total current on the right.\n"
      "(d) Between plates of area $A$ with charge $Q$, $E = Q/(\\varepsilon_0 A)$, so $\\Phi_E = EA = Q/\\varepsilon_0$.\n"
      "Then $i_d = \\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$, which is the conduction current $i_c$ in the wires."),
    Q(NAT, "full-nature", 5, "easy",
      "(a) Describe an electromagnetic wave travelling along the $z$-axis with its electric field along the $x$-axis: along which axis is its magnetic field? (b) Write the equations for the two fields. (c) Write the expression for its speed in vacuum and its value. (d) How are the amplitudes of the fields related? (e) Why is the wave called transverse?",
      "(a) The magnetic field oscillates along the $y$-axis, perpendicular to both $\\vec E$ and the direction of travel.\n"
      "(b) $E_x = E_0 \\sin(kz - \\omega t)$ and $B_y = B_0 \\sin(kz - \\omega t)$, oscillating in phase.\n"
      "(c) Its speed in vacuum is $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, which is about $3 \\times 10^8$ m s⁻¹.\n"
      "(d) The amplitudes are related by $E_0 = cB_0$, so the magnetic amplitude is $B_0 = E_0/c$.\n"
      "(e) Both fields oscillate at right angles to the direction of propagation, so the wave is transverse."),
    Q(RI, "full-three", 5, "easy",
      "For radio waves, microwaves and infrared waves, state how each is produced and give one use of each. Arrange them in order of increasing frequency.",
      "Radio waves are produced by charges accelerating in conducting wires (aerials); they are used for radio and TV broadcasting and mobile phones.\n"
      "Microwaves are produced by klystrons, magnetrons and Gunn diodes; they are used in radar and microwave ovens.\n"
      "Infrared waves are produced by hot bodies and vibrating molecules; they are used in remote controls and physiotherapy lamps.\n"
      "Increasing frequency: radio waves, microwaves, infrared.\n"
      "All of them travel at the same speed $c$ in vacuum; only frequency and wavelength differ."),
    Q(VG, "full-four", 5, "easy",
      "For visible light, ultraviolet rays, X-rays and gamma rays, state how each is produced and give one use of each.",
      "Visible light is given out when electrons in atoms move from a higher to a lower energy level; it lets us see the world around us.\n"
      "Ultraviolet comes from special lamps, very hot bodies and the Sun; it is used in germ-killing lamps in water purifiers and in LASIK eye surgery.\n"
      "X-rays are produced when high-energy electrons strike a metal target in an X-ray tube; they are used to take medical images and to treat some cancers.\n"
      "Gamma rays are emitted by radioactive nuclei and in nuclear reactions; they are used to destroy cancer cells.\n"
      "In order of increasing frequency: visible, ultraviolet, X-rays, gamma rays."),

    # ===================== AVERAGE =====================
    # --- MCQ ---
    M(DC, "equal", 1, "average", "A capacitor is being charged by a current of 0.5 A in the connecting wires. The displacement current between its plates is", [
        ("0.5 A", True, "While charging, $i_d = dQ/dt = i_c$."),
        ("zero, since no charge crosses the gap", False, "Displacement current needs no moving charge, only a changing field."),
        ("more than 0.5 A, because the gap is narrow", False, "It equals the conduction current, whatever the gap."),
        ("$0.5/\\varepsilon_0$ A", False, "$\\varepsilon_0$ is already inside $i_d = \\varepsilon_0 d\\Phi_E/dt$; the result is just $dQ/dt$."),
    ]),
    M(NAT, "b0", 1, "average", "The electric field amplitude of an electromagnetic wave in vacuum is 30 V m⁻¹. The magnetic field amplitude is", [
        ("$1.0 \\times 10^{-7}$ T", True, "$B_0 = E_0/c = 30/(3 \\times 10^8)$."),
        ("$9.0 \\times 10^9$ T", False, "That multiplies by $c$. Divide: $B_0 = E_0/c$."),
        ("$1.0 \\times 10^{-8}$ T", False, "Check the powers of ten: $30/3 \\times 10^{-8} = 10 \\times 10^{-8}$."),
        ("30 T", False, "$E$ and $B$ have different units; $B_0 = E_0/c$."),
    ]),
    M(RI, "phone", 1, "average", "A mobile network uses radio waves of frequency 900 MHz. Their wavelength is about", [
        ("33 cm", True, "$\\lambda = 3 \\times 10^8 / 9 \\times 10^8 \\approx 0.33$ m."),
        ("3.3 m", False, "That would be 90 MHz."),
        ("3.3 cm", False, "That would be 9 GHz."),
        ("270 m", False, "That multiplies instead of dividing."),
    ]),
    M(VG, "ozone", 1, "average", "Most of the ultraviolet radiation from the Sun is absorbed by", [
        ("the ozone layer in the upper atmosphere", True, "About 40–50 km up."),
        ("water vapour near the ground", False, "Water vapour absorbs infrared, not most UV."),
        ("carbon dioxide", False, "Carbon dioxide traps infrared (greenhouse effect)."),
        ("clouds", False, "Clouds do not remove most of the UV; the ozone layer does."),
    ]),
    # --- AR ---
    AR(DC, "ar-ampere", "average",
       "Ampere's circuital law in its original form gives contradictory results for the magnetic field near a capacitor being charged.",
       "The original law includes only the conduction current through the surface.", 0, [
        "Correct. A surface between the plates carries no conduction current, so the original law gives a different answer for it.",
        "R pinpoints exactly why the contradiction arises.",
        "R is true: the displacement-current term was Maxwell's addition.",
        "Both are true.",
    ]),
    AR(NAT, "ar-speed", "average",
       "X-rays and radio waves travel at the same speed in vacuum.",
       "The speed of electromagnetic waves in vacuum depends only on $\\mu_0$ and $\\varepsilon_0$.", 0, [
        "Correct. $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ contains no wavelength, so all electromagnetic waves share it.",
        "R explains A: the speed has no dependence on frequency.",
        "R is true.",
        "Both are true.",
    ]),
    AR(RI, "ar-magnetron", "average",
       "Microwave ovens heat food containing water.",
       "Microwaves are produced by magnetrons.", 1, [
        "Both are true, but how microwaves are made doesn't explain why food heats up (the frequency matches a resonance of water molecules).",
        "Correct. Both statements are true, but R does not explain A.",
        "R is true: magnetrons and klystrons produce microwaves.",
        "Both are true.",
    ]),
    AR(VG, "ar-gamma-long", "average",
       "Gamma rays are emitted by radioactive nuclei.",
       "Gamma rays have the longest wavelengths in the electromagnetic spectrum.", 2, [
        "R is false: gamma rays have the shortest wavelengths.",
        "R is false.",
        "Correct. A is true, but gamma rays are at the short-wavelength, high-frequency end.",
        "A is true.",
    ]),
    # --- 2 marks ---
    Q(DC, "rate", 2, "average", "The voltage across a 4.0 µF capacitor is increasing at 250 V s⁻¹. Find the displacement current between its plates.",
      "Between the plates $i_d = dQ/dt$ and $Q = CV$, so $i_d = C\\, dV/dt$.\n"
      "Substituting the values gives $i_d = 4.0 \\times 10^{-6} \\times 250 = 1.0 \\times 10^{-3}$ A, that is 1.0 mA."),
    Q(NAT, "direction", 2, "average", "A plane electromagnetic wave travels in vacuum along the $+y$ direction. Its electric field is along the $z$-axis with amplitude 60 V m⁻¹. Find the amplitude of its magnetic field and the axis along which it oscillates.",
      "The magnetic amplitude is $B_0 = E_0/c = 60/(3 \\times 10^8) = 2.0 \\times 10^{-7}$ T.\n"
      "$\\vec B$ is perpendicular to both $\\vec E$ ($z$) and the direction of travel ($y$), so it oscillates along the $x$-axis (with $\\vec E \\times \\vec B$ along $+y$)."),
    Q(RI, "heat-waves", 2, "average", "Why are infrared waves called heat waves? Give one use of infrared radiation.",
      "Water molecules and molecules such as CO₂ and NH₃ absorb infrared readily, which increases their thermal motion, so whatever absorbs infrared gets hotter.\n"
      "Infrared is used in physiotherapy lamps (or in TV remote controls, or satellites observing crops)."),
    Q(VG, "ozone-role", 2, "average", "What is the role of the ozone layer, and why is its depletion a cause for concern?",
      "The ozone layer, about 40–50 km up, absorbs most of the Sun's ultraviolet radiation.\n"
      "Chlorofluorocarbons (such as freon) deplete it, letting more harmful UV reach the ground, which affects people everywhere."),
    # --- 3 marks ---
    Q(DC, "symmetry", 3, "average", "Explain how the idea of displacement current makes the laws of electricity and magnetism more symmetrical, and why this leads to electromagnetic waves.",
      "Faraday's law says a magnetic field changing with time produces an electric field.\n"
      "Displacement current means an electric field changing with time produces a magnetic field, the symmetrical counterpart.\n"
      "So changing electric and magnetic fields can produce each other and keep each other going through space with no charges or currents nearby, which is an electromagnetic wave."),
    Q(NAT, "equation", 3, "average", "The electric field of an electromagnetic wave in vacuum is $E_y = E_0 \\sin(kz - \\omega t)$, with $E_0 = 36$ V m⁻¹, $k = 4.0 \\times 10^2$ m⁻¹ and $\\omega = 1.2 \\times 10^{11}$ rad s⁻¹. Find (a) the wavelength, (b) the frequency, (c) the amplitude of the magnetic field.",
      "(a) With $k = 4.0 \\times 10^2$ m⁻¹, so the wavelength is $\\lambda = 2\\pi/k \\approx 1.57 \\times 10^{-2}$ m (1.57 cm).\n"
      "(b) The angular frequency is $\\omega = 1.2 \\times 10^{11}$ rad s⁻¹, so the frequency is $\\nu = \\omega/2\\pi \\approx 1.91 \\times 10^{10}$ Hz.\n"
      "(c) The magnetic amplitude is $B_0 = E_0/c = 36/(3 \\times 10^8) = 1.2 \\times 10^{-7}$ T."),
    Q(RI, "identify", 3, "average", "Name the region of the electromagnetic spectrum, and a source, for waves of wavelength (a) 5 cm, (b) 10 µm, (c) 300 m.",
      "(a) 5 cm is in the microwave region; produced by a magnetron, klystron or Gunn diode.\n"
      "(b) 10 µm is in the infrared region; given out by warm and hot bodies (vibrating molecules).\n"
      "(c) 300 m is a radio wave; produced by charges oscillating in a transmitter's aerial (an AM station)."),
    Q(VG, "uv-pd", 3, "average", "How is ultraviolet radiation produced and detected? Give one useful application and one harmful effect of UV.",
      "Ultraviolet is produced by special lamps and very hot bodies; the Sun is a major source.\n"
      "It is detected by photocells and photographic film.\n"
      "It is used in germ-killing lamps in water purifiers (or LASIK eye surgery); in large doses it harms people, for example causing sunburn and eye damage."),
    # --- Case studies ---
    CASE(DC, "case-numbers", "average",
         "A parallel-plate capacitor has plates of area 0.020 m² with air between them. It is charged by a steady current of 0.20 A until a switch is opened. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
         [("While charging, the rate of change of charge on the plates is", [
              ("0.20 C s⁻¹", True, "$dQ/dt$ is the current."),
              ("zero", False, "Charge is arriving at 0.20 C every second."),
              ("$0.20 \\varepsilon_0$ C s⁻¹", False, "$dQ/dt$ is just the current."),
              ("0.010 C s⁻¹", False, "That divides by the area; $dQ/dt = i$."),
          ]),
          ("The displacement current between the plates is", [
              ("0.20 A", True, "It equals the conduction current."),
              ("0", False, "The field is changing, so $i_d \\ne 0$."),
              ("0.40 A", False, "It equals the conduction current, not twice it."),
              ("$2.3 \\times 10^{10}$ A", False, "That divides by $\\varepsilon_0$; $i_d = dQ/dt$."),
          ]),
          ("The rate at which the field between the plates increases is about", [
              ("$1.1 \\times 10^{12}$ V m⁻¹ s⁻¹", True, "$dE/dt = i/(\\varepsilon_0 A) = 0.20/(8.85 \\times 10^{-12} \\times 0.020)$."),
              ("$2.3 \\times 10^{10}$ V m⁻¹ s⁻¹", False, "You've left out the area."),
              ("$3.5 \\times 10^{-14}$ V m⁻¹ s⁻¹", False, "That multiplies by $\\varepsilon_0$ instead of dividing."),
              ("$4.4 \\times 10^{11}$ V m⁻¹ s⁻¹", False, "Check: $8.85 \\times 10^{-12} \\times 0.020 = 1.77 \\times 10^{-13}$."),
          ]),
          ("After the switch is opened and the charge stays constant, the displacement current is", [
              ("zero", True, "The field no longer changes."),
              ("0.20 A", False, "No current flows and the field is steady."),
              ("at its maximum", False, "A steady field gives no displacement current."),
              ("negative", False, "It is simply zero."),
          ])]),
    CASE(NAT, "case-glass", "average",
         "Light of frequency $5.0 \\times 10^{14}$ Hz passes from vacuum into a glass that is non-magnetic ($\\mu = \\mu_0$) and has permittivity $\\varepsilon = 2.25\\varepsilon_0$. In any medium, the speed of an electromagnetic wave is $1/\\sqrt{\\mu\\varepsilon}$.",
         [("The speed of light in the glass is", [
              ("$2.0 \\times 10^8$ m s⁻¹", True, "$v = c/\\sqrt{2.25} = c/1.5$."),
              ("$1.33 \\times 10^8$ m s⁻¹", False, "That divides by 2.25; the speed depends on the square root."),
              ("$4.5 \\times 10^8$ m s⁻¹", False, "A larger permittivity slows light down."),
              ("$3.0 \\times 10^8$ m s⁻¹", False, "That's the speed in vacuum."),
          ]),
          ("The frequency of the light in the glass is", [
              ("$5.0 \\times 10^{14}$ Hz", True, "Frequency is set by the source and doesn't change between media."),
              ("$3.3 \\times 10^{14}$ Hz", False, "Frequency doesn't change on entering a medium; wavelength does."),
              ("$7.5 \\times 10^{14}$ Hz", False, "Frequency stays the same."),
              ("$2.2 \\times 10^{14}$ Hz", False, "Frequency stays the same."),
          ]),
          ("Its wavelength in the glass is", [
              ("400 nm", True, "$\\lambda = v/\\nu = 2.0 \\times 10^8 / 5.0 \\times 10^{14}$."),
              ("600 nm", False, "That's the wavelength in vacuum."),
              ("900 nm", False, "Wavelength gets shorter in glass, not longer."),
              ("267 nm", False, "Divide by 1.5, not 2.25."),
          ]),
          ("The ratio of the speed in vacuum to the speed in the glass, 1.5, is the glass's", [
              ("refractive index", True, "Refractive index is the ratio of speeds."),
              ("permittivity", False, "The relative permittivity is 2.25; the speed ratio is its square root."),
              ("permeability", False, "The glass is non-magnetic; $\\mu = \\mu_0$."),
              ("dielectric strength", False, "That's about breakdown, not speed."),
          ])]),
    CASE(RI, "case-greenhouse", "average",
         "Sunlight, mostly visible light, passes easily through the atmosphere and is absorbed by the ground. The warm ground then radiates energy as infrared. Carbon dioxide and water vapour in the air absorb much of this infrared, keeping the Earth's average temperature higher than it would otherwise be.",
         [("Compared with the visible light absorbed, the radiation given out by the ground has", [
              ("a longer wavelength", True, "Infrared lies beyond red, at longer wavelengths."),
              ("a shorter wavelength", False, "Infrared is longer than visible."),
              ("a higher frequency", False, "Infrared has a lower frequency than visible light."),
              ("a higher speed", False, "Both travel at the same speed."),
          ]),
          ("This trapping of infrared by atmospheric gases is called", [
              ("the greenhouse effect", True, "Greenhouse gases trap outgoing infrared."),
              ("ozone depletion", False, "That concerns ultraviolet."),
              ("photoelectric effect", False, "That is about electrons emitted by light."),
              ("total internal reflection", False, "That's a ray-optics effect."),
          ]),
          ("Infrared is absorbed readily by water molecules. When they absorb it, they", [
              ("gain thermal energy and warm up", True, "Their thermal motion increases."),
              ("emit X-rays", False, "Absorbing infrared only warms them."),
              ("become radioactive", False, "Infrared can't change nuclei."),
              ("reflect it back unchanged", False, "They absorb it."),
          ]),
          ("Satellites can watch crops grow using", [
              ("infrared detectors", True, "Earth-observation satellites use infrared detectors."),
              ("gamma-ray cameras", False, "Crops don't emit gamma rays."),
              ("radar only", False, "The passage's point is infrared; satellites use infrared detectors for crops."),
              ("ultraviolet lamps", False, "Lamps emit; the satellite needs detectors."),
          ])]),
    CASE(VG, "case-purifier", "average",
         "A household water purifier has a UV lamp that shines on the water as it flows past. The lamp is enclosed in a quartz sleeve, because ordinary glass would absorb most of its ultraviolet. The manufacturer warns never to look at the lit lamp.",
         [("The UV lamp is there to", [
              ("kill germs in the water", True, "UV kills microorganisms."),
              ("heat the water", False, "The lamp's job isn't heating."),
              ("remove dissolved salts", False, "UV doesn't remove salts."),
              ("make the water glow", False, "Its purpose is to kill germs."),
          ]),
          ("Ordinary glass would not be suitable for the sleeve because glass", [
              ("absorbs ultraviolet", True, "That's why you can't tan through a window."),
              ("is transparent to ultraviolet", False, "It's the opposite: glass absorbs UV."),
              ("melts under UV", False, "The issue is absorption."),
              ("reflects all UV", False, "Glass absorbs UV."),
          ]),
          ("Looking at the lamp is dangerous because UV in large amounts", [
              ("harms the eyes", True, "That's also why welders protect their eyes."),
              ("is radioactive", False, "UV comes from atoms, not nuclei, and is not radioactivity."),
              ("is too bright to see", False, "The danger is the invisible UV itself."),
              ("is a sound wave", False, "UV is electromagnetic."),
          ]),
          ("The wavelength of UV is roughly in the range", [
              ("400 nm to 1 nm", True, "Just shorter than violet light."),
              ("700 nm to 1 mm", False, "That's infrared."),
              ("1 mm to 0.1 m", False, "That's microwaves."),
              ("below $10^{-12}$ m", False, "That's gamma rays."),
          ])]),
    # --- 5 marks ---
    Q(DC, "full-numeric", 5, "average",
      "(a) Derive the expression for the displacement current between the plates of a parallel-plate capacitor and show that it equals the conduction current. (b) A 2.0 µF capacitor's voltage rises at $3.0 \\times 10^5$ V s⁻¹. Find the displacement current. (c) What is the displacement current once the voltage stops changing?",
      "(a) With charge $Q$ on plates of area $A$, the field between them is $E = Q/(\\varepsilon_0 A)$, so the electric flux is $\\Phi_E = EA = Q/\\varepsilon_0$.\n"
      "Differentiating, $i_d = \\varepsilon_0\\, d\\Phi_E/dt = dQ/dt$.\n"
      "The conduction current in the wires is also $dQ/dt$, so $i_d = i_c$.\n"
      "(b) Using $i_d = C\\, dV/dt$, the displacement current is $2.0 \\times 10^{-6} \\times 3.0 \\times 10^5 = 0.60$ A.\n"
      "(c) Zero, because the electric field (and its flux) no longer changes."),
    Q(NAT, "full-equation", 5, "average",
      "The magnetic field of a plane electromagnetic wave in vacuum is $B_z = (2.0 \\times 10^{-8}\\ \\text{T}) \\sin(1.0 \\times 10^3 x - 3.0 \\times 10^{11} t)$, in SI units. (a) In which direction does it travel? (b) Find its wavelength and frequency. (c) Find the amplitude of its electric field and the axis along which the field oscillates. (d) Write an equation for the electric field.",
      "(a) The wave travels along the $+x$ direction (the phase is $kx - \\omega t$).\n"
      "(b) The wavelength is $\\lambda = 2\\pi/k = 2\\pi/1.0 \\times 10^3 \\approx 6.3 \\times 10^{-3}$ m.\n"
      "The frequency is $\\nu = \\omega/2\\pi = 3.0 \\times 10^{11}/2\\pi \\approx 4.8 \\times 10^{10}$ Hz.\n"
      "(c) The electric amplitude is $E_0 = cB_0 = 3.0 \\times 10^8 \\times 2.0 \\times 10^{-8} = 6.0$ V m⁻¹.\n"
      "$\\vec E$ must be perpendicular to $\\vec B$ ($z$) and to the direction of travel ($x$), so it oscillates along the $y$-axis ($\\hat j \\times \\hat k = \\hat i$).\n"
      "(d) The electric field is $E_y = (6.0\\ \\text{V m}^{-1}) \\sin(1.0 \\times 10^3 x - 3.0 \\times 10^{11} t)$, in phase with $B_z$."),
    Q(RI, "full-micro-ir", 5, "average",
      "Compare microwaves and infrared waves: give the wavelength range, how each is produced, and one use of each. Explain how infrared radiation helps maintain the Earth's temperature.",
      "Microwaves have wavelengths of about 0.1 m to 1 mm (frequencies in the gigahertz range); infrared, about 1 mm to 700 nm.\n"
      "Microwaves are produced by klystrons, magnetrons and Gunn diodes; infrared by hot bodies and vibrating atoms and molecules.\n"
      "Microwaves are used in radar and microwave ovens; infrared in remote controls, physiotherapy lamps and Earth-observation satellites.\n"
      "The ground absorbs incoming sunlight (mostly visible) and re-radiates the energy as infrared.\n"
      "Greenhouse gases such as carbon dioxide and water vapour absorb and trap this infrared, keeping the Earth warm (the greenhouse effect)."),
    Q(VG, "full-uv", 5, "average",
      "Write a note on ultraviolet radiation: its wavelength range, its sources, why most of the Sun's UV doesn't reach us, its effects on people, and two uses.",
      "Ultraviolet covers wavelengths from about 400 nm down to about 1 nm, just shorter than violet light.\n"
      "It is produced by special lamps and very hot bodies; the Sun is an important source.\n"
      "Most of the Sun's UV is absorbed by the ozone layer about 40–50 km up, which CFCs can deplete.\n"
      "Large amounts are harmful; smaller exposure makes the skin produce more melanin (tanning); glass absorbs UV, so welders protect their eyes with glass.\n"
      "Uses: germ-killing lamps in water purifiers, and narrow focused UV beams in LASIK eye surgery."),

    # ===================== DIFFICULT =====================
    # --- MCQ ---
    M(DC, "sine", 1, "difficult", "An alternating voltage $V = V_0 \\sin \\omega t$ is applied across a parallel-plate capacitor with plate area $A$ and separation $d$ in vacuum. The amplitude of the displacement current is", [
        ("$\\varepsilon_0 A V_0 \\omega / d$", True, "$i_d = C\\, dV/dt$ with $C = \\varepsilon_0 A/d$, so the amplitude is $CV_0\\omega$."),
        ("$\\varepsilon_0 A V_0 / d$", False, "That's the amplitude of the charge, $CV_0$. Differentiating brings in $\\omega$."),
        ("$\\varepsilon_0 A V_0 \\omega d$", False, "Capacitance is $\\varepsilon_0 A/d$: divide by $d$."),
        ("zero, because the dielectric is vacuum", False, "A changing field in vacuum still gives a displacement current."),
    ]),
    M(NAT, "medium", 1, "difficult", "An electromagnetic wave enters a non-magnetic medium of relative permittivity 4. Which quantity is unchanged?", [
        ("Its frequency", True, "Frequency is set by the source; speed and wavelength both halve."),
        ("Its speed", False, "$v = 1/\\sqrt{\\mu_0 \\cdot 4\\varepsilon_0} = c/2$."),
        ("Its wavelength", False, "$\\lambda = v/\\nu$ halves along with the speed."),
        ("Both its speed and wavelength", False, "Both change; only frequency stays the same."),
    ]),
    M(RI, "5mm", 1, "difficult", "Waves of frequency 60 GHz in vacuum belong to which region?", [
        ("Microwaves", True, "$\\lambda = 3 \\times 10^8/6 \\times 10^{10} = 5$ mm, inside 0.1 m to 1 mm."),
        ("Infrared", False, "Infrared starts below 1 mm (above 300 GHz)."),
        ("Radio waves", False, "Radio waves are longer than about 0.1 m."),
        ("Visible light", False, "Visible light is around $10^{14}$ Hz."),
    ]),
    M(VG, "decreasing", 1, "difficult", "Which order is one of decreasing frequency?", [
        ("X-rays, ultraviolet, infrared, microwaves", True, "Frequency falls as wavelength grows across the spectrum."),
        ("Microwaves, infrared, ultraviolet, X-rays", False, "That's increasing frequency."),
        ("Ultraviolet, X-rays, infrared, microwaves", False, "X-rays have a higher frequency than ultraviolet."),
        ("X-rays, infrared, ultraviolet, microwaves", False, "Ultraviolet has a higher frequency than infrared."),
    ]),
    # --- AR ---
    AR(DC, "ar-flow", "difficult",
       "Displacement current is due to the flow of charges across the gap between capacitor plates.",
       "The air between the plates of a capacitor conducts the charging current.", 3, [
        "A is false: no charge crosses the gap.",
        "A is false.",
        "A is false: displacement current comes from the changing field, not moving charge.",
        "Correct. Both are false: air is an insulator, and displacement current is due to the changing electric field, not flowing charge.",
    ]),
    AR(NAT, "ar-energy", "difficult",
       "Electromagnetic waves carry energy from one place to another.",
       "In an electromagnetic wave the electric and magnetic fields oscillate in phase.", 1, [
        "Both are true, but being in phase doesn't explain why the waves carry energy (energy comes from the source, e.g. the accelerated charge).",
        "Correct. Both are true, but R does not explain A.",
        "R is true: $\\vec E$ and $\\vec B$ peak together.",
        "Both are true: sunlight carries energy to the Earth.",
    ]),
    AR(RI, "ar-am-fm", "difficult",
       "AM radio waves have a higher frequency than FM radio waves.",
       "AM radio waves have shorter wavelengths than FM radio waves.", 3, [
        "A is false: AM (530–1710 kHz) is far lower in frequency than FM (88–108 MHz).",
        "A is false.",
        "A is false.",
        "Correct. Both are false: AM waves have lower frequencies and so longer wavelengths (hundreds of metres against about 3 m).",
    ]),
    AR(VG, "ar-glass-uv", "difficult",
       "One does not get sunburnt sitting behind a closed glass window.",
       "Ordinary glass is transparent to ultraviolet radiation.", 2, [
        "R is false: glass absorbs UV, which is why A is true.",
        "R is false.",
        "Correct. A is true, but R is false: ordinary glass absorbs ultraviolet.",
        "A is true.",
    ]),
    # --- 2 marks ---
    Q(DC, "no-charge", 2, "difficult", "Can there be a displacement current in a region of space where there are no charges or conductors? Explain.",
      "Yes: displacement current needs only an electric field that changes with time, not moving charges.\n"
      "For example, in an electromagnetic wave travelling through vacuum the changing electric field is a displacement current that produces the magnetic field."),
    Q(NAT, "zero-e", 2, "difficult", "At a certain point and instant in a plane electromagnetic wave, the electric field is zero. What is the magnetic field at that point and instant? Explain.",
      "The magnetic field is also zero.\n"
      "In a plane electromagnetic wave $\\vec E$ and $\\vec B$ oscillate in phase ($B = E/c$ at every point and instant), so they are zero together."),
    Q(RI, "ratio", 2, "difficult", "A speed gun uses 24 GHz microwaves and an FM station broadcasts at 100 MHz. Find the ratio of their wavelengths and say why microwaves suit radar.",
      "$\\lambda \\propto 1/\\nu$, so $\\lambda_{FM}/\\lambda_{gun} = 24 \\times 10^9/100 \\times 10^6 = 240$ (about 3 m against 1.25 cm).\n"
      "Microwaves have short wavelengths, so they can be sent out as narrow beams and reflected from small objects, which suits radar and speed guns."),
    Q(VG, "names", 2, "difficult", "X-rays and gamma rays can have the same wavelength. Why are they given different names?",
      "Their wavelength ranges overlap, so wavelength alone can't tell them apart.\n"
      "They are named by their source: X-rays come from electrons (X-ray tubes, inner-shell electrons) and gamma rays from nuclei (radioactive decay, nuclear reactions)."),
    # --- 3 marks ---
    Q(DC, "flux-rate", 3, "difficult", "The displacement current between the plates of a parallel-plate capacitor is 2.0 mA. The plate area is 0.010 m². Find (a) the rate of change of electric flux, (b) the rate of change of the field between the plates, (c) the current in the connecting wires. ($\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻²)",
      "(a) Since $i_d = \\varepsilon_0\\, d\\Phi_E/dt$, the flux changes at $d\\Phi_E/dt = i_d/\\varepsilon_0 = 2.0 \\times 10^{-3}/8.85 \\times 10^{-12} \\approx 2.3 \\times 10^8$ V m s⁻¹.\n"
      "(b) The flux is $\\Phi_E = EA$, so the field changes at $dE/dt = (d\\Phi_E/dt)/A \\approx 2.3 \\times 10^{10}$ V m⁻¹ s⁻¹.\n"
      "(c) The conduction current in the wires equals the displacement current: 2.0 mA."),
    Q(NAT, "show-c", 3, "difficult", "Using $\\mu_0 = 4\\pi \\times 10^{-7}$ T m A⁻¹ and $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻², show that $1/\\sqrt{\\mu_0\\varepsilon_0}$ is about $3 \\times 10^8$ m s⁻¹. What did Maxwell conclude from this?",
      "The product is $\\mu_0\\varepsilon_0 = 4\\pi \\times 10^{-7} \\times 8.85 \\times 10^{-12} \\approx 1.11 \\times 10^{-17}$ s² m⁻².\n"
      "Its square root is $\\sqrt{1.11 \\times 10^{-17}} \\approx 3.34 \\times 10^{-9}$ s m⁻¹, so $1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3.0 \\times 10^8$ m s⁻¹.\n"
      "This matches the measured speed of light, so Maxwell concluded that light is an electromagnetic wave."),
    Q(RI, "greenhouse", 3, "difficult", "Explain the greenhouse effect in terms of the electromagnetic spectrum.",
      "Incoming sunlight, mostly visible light, passes easily through the atmosphere and is absorbed by the Earth's surface.\n"
      "The warm surface re-radiates this energy at longer wavelengths, as infrared.\n"
      "Greenhouse gases such as carbon dioxide and water vapour absorb this infrared and trap it, keeping the Earth's average temperature higher."),
    Q(VG, "xray-ratio", 3, "difficult", "An X-ray has a wavelength of 0.10 nm and green light a wavelength of 500 nm. Find the frequency of each and the ratio of the X-ray frequency to the light's frequency.",
      "For the X-ray, $\\nu = c/\\lambda = 3.0 \\times 10^8/1.0 \\times 10^{-10} = 3.0 \\times 10^{18}$ Hz.\n"
      "For the green light, $\\nu = 3.0 \\times 10^8/5.0 \\times 10^{-7} = 6.0 \\times 10^{14}$ Hz.\n"
      "The ratio is $3.0 \\times 10^{18}/6.0 \\times 10^{14} = 5.0 \\times 10^3$, so the X-ray's frequency is 5000 times higher."),
    # --- Case studies ---
    CASE(DC, "case-ac", "difficult",
         "A capacitor with plates of area 0.050 m² in vacuum is connected to an AC source. At one instant the field between the plates is increasing at $1.5 \\times 10^{11}$ V m⁻¹ s⁻¹. Half a cycle later it is decreasing at the same rate. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻².",
         [("At the first instant, the displacement current is about", [
              ("66 mA", True, "$i_d = \\varepsilon_0 A\\, dE/dt = 8.85 \\times 10^{-12} \\times 0.050 \\times 1.5 \\times 10^{11} \\approx 0.066$ A."),
              ("1.3 A", False, "You've left out the area."),
              ("6.6 mA", False, "Check the powers of ten."),
              ("zero", False, "The field is changing, so $i_d \\ne 0$."),
          ]),
          ("Half a cycle later, the displacement current", [
              ("has the same size but the opposite direction", True, "$dE/dt$ has reversed its sign."),
              ("is zero", False, "The field is still changing, just the other way."),
              ("is twice as large", False, "The rate has the same size."),
              ("is the same in size and direction", False, "The rate of change has reversed."),
          ]),
          ("When the field is at its maximum value, the displacement current is", [
              ("zero", True, "At a maximum, $E$ is momentarily not changing."),
              ("at its maximum", False, "That's when $E$ changes fastest, as it passes through zero."),
              ("equal to the peak current", False, "The peak current occurs when $dE/dt$ is largest."),
              ("undefined", False, "It is simply zero at that instant."),
          ]),
          ("The magnetic field around the gap exists because", [
              ("the displacement current acts as a source of magnetic field", True, "Ampere–Maxwell law."),
              ("charges leak across the vacuum", False, "No charges cross the vacuum."),
              ("the plates are magnetised", False, "The plates aren't magnets."),
              ("of the Earth's magnetic field", False, "That doesn't circle the gap or vary with the AC."),
          ])]),
    CASE(NAT, "case-wave", "difficult",
         "A plane electromagnetic wave in vacuum has the electric field $\\vec E = (24\\ \\text{V m}^{-1})\\, \\hat i \\sin(kz - \\omega t)$, with frequency $3.0 \\times 10^{9}$ Hz.",
         [("The wave travels along", [
              ("the $+z$ direction", True, "The phase $kz - \\omega t$ moves towards $+z$."),
              ("the $+x$ direction", False, "$\\hat i$ is the direction of $\\vec E$, not of travel."),
              ("the $-z$ direction", False, "$kz - \\omega t$ means travel towards $+z$."),
              ("the $+y$ direction", False, "The phase contains $z$."),
          ]),
          ("Its wavelength is", [
              ("0.10 m", True, "$\\lambda = c/\\nu = 3 \\times 10^8/3 \\times 10^9$."),
              ("10 m", False, "That would be 30 MHz."),
              ("1.0 m", False, "That would be 300 MHz."),
              ("0.01 m", False, "That would be 30 GHz."),
          ]),
          ("The magnetic field oscillates along", [
              ("the $y$-axis, with amplitude $8.0 \\times 10^{-8}$ T", True, "$B_0 = 24/(3 \\times 10^8)$, and $\\hat i \\times \\hat j = \\hat k$, the direction of travel."),
              ("the $x$-axis, with amplitude $8.0 \\times 10^{-8}$ T", False, "$\\vec B$ must be perpendicular to $\\vec E$, which is along $x$."),
              ("the $z$-axis, with amplitude $8.0 \\times 10^{-8}$ T", False, "$\\vec B$ must be perpendicular to the direction of travel."),
              ("the $y$-axis, with amplitude $7.2 \\times 10^{9}$ T", False, "That multiplies by $c$. Divide."),
          ]),
          ("The value of $k$ is about", [
              ("63 rad m⁻¹", True, "$k = 2\\pi/\\lambda = 2\\pi/0.10$."),
              ("0.10 rad m⁻¹", False, "That's the wavelength, not $k$."),
              ("10 rad m⁻¹", False, "$k = 2\\pi/\\lambda$, not $1/\\lambda$."),
              ("$1.9 \\times 10^{10}$ rad m⁻¹", False, "That's $\\omega$ in rad s⁻¹."),
          ])]),
    CASE(RI, "case-bands", "difficult",
         "A ham radio operator talks on the 20 m band (about 15 MHz). A nearby AM station broadcasts at 600 kHz, and a microwave link on a tower runs at 6 GHz. All signals travel at $3 \\times 10^8$ m s⁻¹.",
         [("The wavelength of the AM station is", [
              ("500 m", True, "$3 \\times 10^8/6 \\times 10^5$."),
              ("50 m", False, "Check the powers of ten."),
              ("5 km", False, "That would be 60 kHz."),
              ("180 m", False, "That multiplies instead of dividing."),
          ]),
          ("The '20 m band' at 15 MHz lies in the", [
              ("short-wave radio band", True, "Short-wave bands go up to 54 MHz."),
              ("AM band", False, "AM is 530–1710 kHz."),
              ("FM band", False, "FM is 88–108 MHz."),
              ("microwave region", False, "Microwaves are in the GHz range."),
          ]),
          ("The microwave link's wavelength is", [
              ("5 cm", True, "$3 \\times 10^8/6 \\times 10^9 = 0.05$ m."),
              ("50 cm", False, "That would be 600 MHz."),
              ("5 mm", False, "That would be 60 GHz."),
              ("0.5 m", False, "Check the powers of ten."),
          ]),
          ("The ratio of the AM wavelength to the microwave wavelength is", [
              ("$10^4$", True, "500 m / 0.05 m."),
              ("$10^3$", False, "500/0.05 = 10 000."),
              ("$10^{-4}$", False, "AM has the longer wavelength."),
              ("1", False, "Same speed, different frequencies."),
          ])]),
    CASE(VG, "case-xray-tube", "difficult",
         "In an X-ray tube, electrons are accelerated through a high voltage and strike a metal target, giving out X-rays with wavelengths around 0.01–1 nm. A hospital also stores a radioactive source that gives out gamma rays of wavelength about 0.001 nm. Both are detected with Geiger tubes and ionisation chambers.",
         [("The X-rays are produced by", [
              ("fast electrons being stopped by the target", True, "Rapidly decelerated electrons (and inner-shell electrons) give out X-rays."),
              ("nuclei of the target decaying", False, "That would give gamma rays."),
              ("the target being heated", False, "Heating gives infrared."),
              ("an aerial in the tube", False, "Aerials give radio waves."),
          ]),
          ("The frequency of a 0.01 nm X-ray is", [
              ("$3 \\times 10^{19}$ Hz", True, "$3 \\times 10^8/10^{-11}$."),
              ("$3 \\times 10^{17}$ Hz", False, "0.01 nm is $10^{-11}$ m, not $10^{-9}$ m."),
              ("$3 \\times 10^{-3}$ Hz", False, "Divide $c$ by the wavelength."),
              ("$3 \\times 10^{10}$ Hz", False, "That's a microwave frequency."),
          ]),
          ("A ray of wavelength 0.01 nm from the radioactive source would be called", [
              ("a gamma ray, because it comes from a nucleus", True, "The name depends on the source."),
              ("an X-ray, because of its wavelength", False, "The ranges overlap; the source decides the name."),
              ("ultraviolet", False, "UV is far longer."),
              ("an X-ray, because Geiger tubes detect it", False, "Geiger tubes detect both."),
          ]),
          ("Care is needed with both radiations because they", [
              ("damage living tissue", True, "So exposure is kept as low as possible."),
              ("heat the body strongly", False, "The danger is tissue damage, not heating."),
              ("are absorbed by glass", False, "That's a property of UV."),
              ("travel slower than light", False, "Both travel at $c$."),
          ])]),
    # --- 5 marks ---
    Q(DC, "full-tiffin", 5, "difficult",
      "(a) A loop surrounds the wire leading to a capacitor being charged. Explain, using two different surfaces with this loop as their edge, why Ampere's circuital law needed correcting. (b) Write the corrected law. (c) An AC voltage across a capacitor of plate area 0.050 m² makes the field between the plates change at a maximum rate of $1.5 \\times 10^{11}$ V m⁻¹ s⁻¹. Find the maximum displacement current. (d) Can a magnetic field exist in a region with no conduction current? Explain.",
      "(a) A flat surface on the loop is pierced by the wire and carries current $i$, so Ampere's law gives $B = \\mu_0 i/2\\pi r$ on the loop.\n"
      "A tiffin-box-shaped surface on the same loop passing between the plates carries no conduction current, which would give $B = 0$, a contradiction.\n"
      "(b) $\\oint \\vec B\\cdot d\\vec l = \\mu_0\\left(i_c + \\varepsilon_0\\, d\\Phi_E/dt\\right)$: the changing flux between the plates supplies the missing current.\n"
      "(c) $i_d = \\varepsilon_0 A\\, dE/dt = 8.85 \\times 10^{-12} \\times 0.050 \\times 1.5 \\times 10^{11} \\approx 6.6 \\times 10^{-2}$ A (about 66 mA).\n"
      "(d) Yes: a changing electric field (displacement current) alone produces a magnetic field, as between capacitor plates or in an electromagnetic wave in vacuum."),
    Q(NAT, "full-production", 5, "difficult",
      "(a) Explain how an oscillating charge produces an electromagnetic wave and why a steady current does not. (b) Why could Hertz demonstrate electromagnetic waves with radio waves but not with visible light? (c) A non-magnetic medium has relative permittivity 4. Find the speed of electromagnetic waves in it.",
      "(a) An oscillating charge is accelerating, so its electric field changes with time and produces a changing magnetic field (displacement current), which in turn produces a changing electric field (Faraday's law).\n"
      "The two fields regenerate each other and travel outwards as a wave whose frequency equals that of the charge; a steady current produces only fields that don't change with time, so nothing propagates.\n"
      "(b) Visible light has a frequency of about $10^{14}$–$10^{15}$ Hz, while electrical circuits can oscillate only up to about $10^{11}$ Hz.\n"
      "So Hertz could produce and detect only lower-frequency (radio) waves with his circuits.\n"
      "(c) In the medium the speed is $v = 1/\\sqrt{\\mu_0 \\cdot 4\\varepsilon_0} = c/2 = 1.5 \\times 10^8$ m s⁻¹."),
    Q(RI, "full-classify", 5, "difficult",
      "(a) On what basis is the electromagnetic spectrum divided into regions, and why are the boundaries not sharp? (b) Find the wavelength of (i) a 2.45 GHz microwave and (ii) a 60 GHz microwave link, and say which lies inside the microwave range of 0.1 m to 1 mm. (c) Why do microwave ovens heat food that contains water?",
      "(a) The regions are classified by frequency (or wavelength), roughly according to how each kind of wave is produced and detected.\n"
      "Neighbouring regions overlap because the same wavelength can be produced in more than one way, so the boundaries are not sharp.\n"
      "(b)(i) $\\lambda = 3 \\times 10^8/2.45 \\times 10^9 \\approx 0.12$ m, just beyond 0.1 m, at the boundary between radio waves and microwaves.\n"
      "(ii) $\\lambda = 3 \\times 10^8/6.0 \\times 10^{10} = 5.0 \\times 10^{-3}$ m, well inside the microwave range.\n"
      "(c) The oven's frequency matches a resonant frequency of water molecules, so energy transfers efficiently to their kinetic energy and the food warms."),
    Q(VG, "full-table", 5, "difficult",
      "For visible light, ultraviolet, X-rays and gamma rays, state the approximate wavelength range, how each is produced and how each is detected.",
      "Visible light: about 700–400 nm; electrons in atoms moving from a higher to a lower energy level; detected by the eye, photocells and photographic film.\n"
      "Ultraviolet: about 400 nm to 1 nm; inner-shell electrons in atoms moving to lower levels (special lamps, very hot bodies, the Sun); detected by photocells and photographic film.\n"
      "X-rays: about 1 nm to $10^{-3}$ nm; X-ray tubes (fast electrons striking a target) or inner-shell electrons; detected by photographic film, Geiger tubes and ionisation chambers.\n"
      "Gamma rays: below about $10^{-3}$ nm; radioactive decay of nuclei; detected in the same ways as X-rays.\n"
      "The ranges, especially of X-rays and gamma rays, overlap; the name depends on the source."),
]

from figs12p import apply
apply("electromagnetic-waves", QS)
build("physics-12", "electromagnetic-waves", QS)
