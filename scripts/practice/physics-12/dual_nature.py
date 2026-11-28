"""Class 12 Physics, Chapter 11 Dual Nature of Radiation and Matter: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/dual_nature.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

EE, PE, PX, WF = "electron-emission", "photoelectric-effect", "photoelectric-experiment", "wave-theory-fails"
EI, PH, DB = "einstein-equation", "photon", "de-broglie"
h, c, e, me, mp = 6.63e-34, 3e8, 1.6e-19, 9.1e-31, 1.67e-27


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    E = lambda nm: 1240 / nm
    assert near(E(600), 2.07) and near(h / 600e-9, 1.105e-27)
    assert near(E(300), 4.13) and near(E(300) - 2.5, 1.63)
    assert near(1.227 / math.sqrt(100), 0.1227) and near(h / 0.1227e-9, 5.4e-24)
    assert near(1240 / 2.14, 579) and near(4.2 * e / h, 1.01e15) and near(h / (mp * 1e5), 3.97e-12)
    assert near(60 / (h * c / 550e-9), 1.66e20)
    assert near(E(400) - 1.5, 1.6) and near(1240 / 1.6, 775)
    assert near(1.6e-19 / 3e8, 5.33e-28)
    assert near((1.227 / 0.1) ** 2, 150.6)
    assert near(E(500) - 2.0, 0.48) and near(E(300) - 2.0, 2.13) and near(math.sqrt(2.13 / 0.48), 2.1)
    assert near(E(0.5), 2480) and near((1.227 / 0.5) ** 2, 6.02)
    hev = 4.136e-15
    assert [round(hev * n * 1e14 - 2.0, 2) for n in (6, 7, 8, 9)] == [0.48, 0.9, 1.31, 1.72]
    assert near(2.0 / hev, 4.84e14)
    assert near(1.227 / math.sqrt(54), 0.167)
    assert near(2e-3 / (h * c / 400e-9), 4.0e15) and near(E(400) - 2.75, 0.35) and near(4.0e15 * e, 6.4e-4)
    assert near(math.sqrt(mp / me), 42.8)


check()

QS = [
    # ===================== EASY =====================
    M(EE, "field", 1, "easy", "Field emission of electrons needs an electric field of about", [
        ("10⁸ V/m", True, "As in a spark plug."),
        ("10² V/m", False, "Far too weak to pull electrons out."),
        ("10⁻⁸ V/m", False, "That's tiny."),
        ("1 V/m", False, "Electrons need a very strong field."),
    ]),
    M(PX, "current", 1, "easy", "For light of a fixed frequency above threshold, the photoelectric current is", [
        ("directly proportional to the intensity", True, "More photons per second, more electrons."),
        ("independent of intensity", False, "The current grows with intensity."),
        ("inversely proportional to intensity", False, "Brighter light, more current."),
        ("proportional to the frequency", False, "Frequency affects K_max, not the current."),
    ]),
    M(PH, "energy", 1, "easy", "The energy of a photon depends on", [
        ("its frequency only", True, "E = hν."),
        ("the intensity of the light", False, "Intensity sets the number of photons."),
        ("the speed of the photon", False, "All photons travel at c."),
        ("the metal it falls on", False, "Photon energy is a property of the light."),
    ]),
    AR(EI, "ar-freq", "easy",
       "The maximum kinetic energy of photoelectrons increases with the frequency of incident light.",
       "Einstein's equation gives K_max = hν − φ₀.", 0, [
        "Correct. K_max rises linearly with ν.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(PE, "ar-zinc", "easy",
       "Zinc emits photoelectrons when ultraviolet light falls on it.",
       "Zinc emits photoelectrons with visible light of any intensity.", 2, [
        "R is false: visible light is below zinc's threshold, however bright.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(DB, "ar-ball", "easy",
       "The de Broglie wavelength of a moving cricket ball is easily observed.",
       "The de Broglie wavelength is directly proportional to mass.", 3, [
        "A is false: it's about 10⁻³⁴ m.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: λ = h/mv is inversely proportional to mass, and far too small to observe for a ball.",
    ]),
    Q(EE, "wf-ev", 2, "easy", "Define work function and electron volt.",
      "The work function of a metal is the minimum energy an electron needs to escape from its surface.\n"
      "One electron volt is the energy gained by an electron accelerated through a potential difference of 1 V, equal to 1.6 × 10⁻¹⁹ J."),
    Q(PX, "threshold-stopping", 2, "easy", "Define threshold frequency and stopping potential.",
      "The threshold frequency is the minimum frequency of incident light below which no photoelectrons are emitted from a given metal.\n"
      "The stopping potential is the minimum negative potential of the collector, relative to the emitter, at which the photoelectric current becomes zero."),
    Q(PH, "600nm", 2, "easy", "Find the energy (in eV) and the momentum of a photon of wavelength 600 nm. ($h = 6.63 \\times 10^{-34}$ J s, $hc = 1240$ eV nm)",
      "The energy is E = hc/λ = 1240/600 ≈ 2.07 eV.\n"
      "The momentum is p = h/λ = 6.63 × 10⁻³⁴/(600 × 10⁻⁹) ≈ 1.1 × 10⁻²⁷ kg m/s."),
    Q(EI, "kmax-3", 3, "easy", "Light of wavelength 300 nm falls on a metal of work function 2.5 eV. Find the photon energy, the maximum kinetic energy of the photoelectrons and the stopping potential. ($hc = 1240$ eV nm)",
      "The photon energy is E = 1240/300 ≈ 4.13 eV.\n"
      "The maximum kinetic energy is K_max = E − φ₀ = 4.13 − 2.5 = 1.63 eV.\n"
      "The stopping potential is V₀ = K_max/e = 1.63 V."),
    Q(WF, "three", 3, "easy", "State three observations of the photoelectric effect that cannot be explained by the wave theory of light.",
      "The maximum kinetic energy of the photoelectrons is independent of the intensity of the incident light.\n"
      "There is a threshold frequency below which no emission occurs, however intense the light.\n"
      "Emission is instantaneous, even when the light is very dim."),
    Q(DB, "electron-100", 3, "easy", "Find the de Broglie wavelength of an electron accelerated through 100 V, and its momentum. ($h = 6.63 \\times 10^{-34}$ J s)",
      "For an electron, λ = 1.227/√V nm.\n"
      "So λ = 1.227/√100 = 0.123 nm = 1.23 × 10⁻¹⁰ m.\n"
      "Its momentum is p = h/λ = 6.63 × 10⁻³⁴/(1.23 × 10⁻¹⁰) ≈ 5.4 × 10⁻²⁴ kg m/s."),
    CASE(PX, "case-photocell", "easy",
         "A photocell has a caesium emitter. In an experiment, light of one frequency (above threshold) falls on it. The collector potential is varied and the current recorded. Then the experiment is repeated with brighter light of the same frequency.",
         [("As the collector is made more and more positive, the current", [
              ("rises and then levels off at a saturation value", True, "All emitted electrons are collected."),
              ("keeps rising without limit", False, "It saturates."),
              ("falls to zero", False, "That happens with negative potentials."),
              ("stays zero", False, "Light above threshold gives a current."),
          ]),
          ("With brighter light, the saturation current is", [
              ("larger", True, "More photons, more electrons."),
              ("smaller", False, "Brighter means more electrons."),
              ("unchanged", False, "It depends on intensity."),
              ("zero", False, "There's still emission."),
          ]),
          ("With brighter light, the stopping potential is", [
              ("unchanged", True, "K_max depends only on frequency."),
              ("larger", False, "Intensity doesn't change K_max."),
              ("smaller", False, "It stays the same."),
              ("zero", False, "Electrons still need stopping."),
          ]),
          ("Caesium is used because it", [
              ("has a low work function, so visible light works", True, "About 2.1 eV."),
              ("has a high work function", False, "It's low."),
              ("doesn't emit electrons", False, "It emits easily."),
              ("is a good insulator", False, "It's a metal."),
          ])]),
    CASE(EI, "case-millikan", "easy",
         "Millikan measured the stopping potential V₀ for several frequencies ν of light on a metal and plotted V₀ against ν. He got a straight line that cut the ν axis at 5.0 × 10¹⁴ Hz.",
         [("The slope of the line equals", [
              ("h/e", True, "From V₀ = (h/e)ν − φ₀/e."),
              ("e/h", False, "V₀ = (h/e)ν − φ₀/e."),
              ("h", False, "Divide by e."),
              ("φ₀", False, "That's related to the intercept."),
          ]),
          ("The threshold frequency of the metal is", [
              ("5.0 × 10¹⁴ Hz", True, "Where V₀ = 0."),
              ("zero", False, "It's where the line meets the ν axis."),
              ("the slope", False, "It's the intercept."),
              ("1.0 × 10¹⁵ Hz", False, "Read the intercept: 5.0 × 10¹⁴ Hz."),
          ]),
          ("The work function is about", [
              ("2.07 eV", True, "hν₀ = 6.63 × 10⁻³⁴ × 5 × 10¹⁴ J."),
              ("5.0 eV", False, "Multiply by h and convert to eV."),
              ("0.5 eV", False, "hν₀ = 3.3 × 10⁻¹⁹ J ≈ 2.07 eV."),
              ("4.14 eV", False, "That's for 1.0 × 10¹⁵ Hz."),
          ]),
          ("For a different metal, the line would", [
              ("be parallel, with a different intercept", True, "Same slope h/e."),
              ("have a different slope", False, "The slope h/e is universal."),
              ("pass through the origin", False, "It cuts at that metal's ν₀."),
              ("be the same line", False, "Different φ₀, different intercept."),
          ])]),
    CASE(DB, "case-microscope", "easy",
         "An electron microscope accelerates electrons through 10 kV. Their short de Broglie wavelength lets it show details far smaller than an ordinary light microscope can.",
         [("The de Broglie wavelength is about", [
              ("0.0123 nm", True, "1.227/√10000 nm."),
              ("1.23 nm", False, "√10 000 = 100."),
              ("0.123 nm", False, "That's for 100 V."),
              ("12.3 nm", False, "Divide 1.227 by 100."),
          ]),
          ("Compared with visible light (about 500 nm), this wavelength is", [
              ("about 40 000 times shorter", True, "500/0.0123 ≈ 40 000."),
              ("about the same", False, "It's far shorter."),
              ("longer", False, "It's much shorter."),
              ("10 times shorter", False, "Far more than 10."),
          ]),
          ("A shorter wavelength lets the microscope", [
              ("resolve finer detail", True, "Diffraction limits resolution to about the wavelength."),
              ("magnify less", False, "It's about resolving detail."),
              ("work without lenses", False, "It uses magnetic lenses."),
              ("see colours", False, "Electrons don't show colour."),
          ]),
          ("If the voltage is increased, the wavelength", [
              ("decreases", True, "λ ∝ 1/√V."),
              ("increases", False, "Faster electrons have shorter λ."),
              ("stays the same", False, "It depends on V."),
              ("becomes zero", False, "It shrinks but never vanishes."),
          ])]),
    Q(EI, "laws-full", 5, "easy",
      "Write Einstein's photoelectric equation and use it to explain the laws of the photoelectric effect.",
      "Einstein's equation is K_max = hν − φ₀: a photon of energy hν is absorbed by one electron, which uses at least φ₀ to escape and keeps the rest as kinetic energy.\n"
      "If hν < φ₀ no electron can escape, so there is a threshold frequency ν₀ = φ₀/h.\n"
      "K_max depends only on ν, and increases linearly with it, so it is independent of intensity.\n"
      "A more intense beam has more photons per second, so more electrons are emitted and the photocurrent is proportional to intensity.\n"
      "Each photon is absorbed in a single, instantaneous event, so there is no time lag even in dim light."),
    Q(PX, "experiment-full", 5, "easy",
      "Describe the experimental study of the photoelectric effect: the effect of intensity, of collector potential and of frequency on the photocurrent.",
      "Light falls on an emitter plate in an evacuated tube, with a variable potential on the collector and a meter to read the current.\n"
      "At a fixed frequency above threshold, the photocurrent is directly proportional to the intensity of the light.\n"
      "As the collector is made more positive, the current rises to a saturation value; made negative, it falls to zero at the stopping potential V₀, which is the same for all intensities.\n"
      "At higher frequencies the stopping potential is larger, and V₀ varies linearly with frequency.\n"
      "Below the threshold frequency, which depends on the metal, there is no emission at all."),
    Q(PH, "photon-full", 5, "easy",
      "Summarise the photon picture of light. Find the number of photons emitted per second by a 1.0 mW laser of wavelength 663 nm. ($h = 6.63 \\times 10^{-34}$ J s)",
      "In its interaction with matter, light behaves as if made of photons, each with energy E = hν and momentum p = h/λ, travelling at c.\n"
      "All photons of one frequency have the same energy and momentum; a more intense beam has more photons per second.\n"
      "Photons are electrically neutral and are not deflected by electric or magnetic fields.\n"
      "Each photon of 663 nm light has energy hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(663 × 10⁻⁹) = 3.0 × 10⁻¹⁹ J.\n"
      "So the number per second is 1.0 × 10⁻³/(3.0 × 10⁻¹⁹) ≈ 3.3 × 10¹⁵."),

    # ===================== AVERAGE =====================
    M(EI, "v0-2", 1, "average", "Photons of energy 4 eV fall on a metal of work function 2 eV. The stopping potential is", [
        ("2 V", True, "eV₀ = 4 − 2 eV."),
        ("4 V", False, "Subtract the work function."),
        ("6 V", False, "Subtract, don't add."),
        ("0.5 V", False, "eV₀ = hν − φ₀."),
    ]),
    M(DB, "four-v", 1, "average", "If the accelerating voltage for an electron is made four times as large, its de Broglie wavelength becomes", [
        ("half", True, "λ ∝ 1/√V."),
        ("a quarter", False, "λ ∝ 1/√V, not 1/V."),
        ("double", False, "Faster electrons have shorter λ."),
        ("four times", False, "It decreases."),
    ]),
    M(PX, "slope", 1, "average", "The slope of the graph of stopping potential against frequency is", [
        ("h/e, the same for all metals", True, "V₀ = (h/e)ν − φ₀/e."),
        ("different for each metal", False, "Only the intercept differs."),
        ("e/h", False, "It's h/e."),
        ("φ₀", False, "That relates to the intercept."),
    ]),
    AR(PX, "ar-sat", "average",
       "The saturation current increases with the intensity of light.",
       "Photons travel at the speed of light.", 1, [
        "Both are true, but photon speed doesn't explain why the current grows (more photons per second do).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(PH, "ar-same-energy", "average",
       "Increasing the intensity of light of a given frequency does not change the energy of each photon.",
       "The energy of a photon depends only on its frequency.", 0, [
        "Correct. E = hν.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(WF, "ar-wave", "average",
       "The wave theory cannot explain the existence of a threshold frequency.",
       "According to the wave theory, the energy carried by light depends on its frequency.", 2, [
        "R is false: in the wave theory, energy depends on intensity.",
        "R is false.",
        "Correct. A is true; R is false: the wave theory links energy to intensity, so any frequency should eventually work.",
        "A is true.",
    ]),
    Q(EE, "cs-threshold", 2, "average", "The work function of caesium is 2.14 eV. Find its threshold wavelength. ($hc = 1240$ eV nm)",
      "At threshold the photon energy equals the work function: hc/λ₀ = φ₀.\n"
      "λ₀ = 1240/2.14 ≈ 579 nm, in the visible (yellow) region."),
    Q(EI, "nu0", 2, "average", "A metal has a work function of 4.2 eV. Find its threshold frequency. ($h = 6.63 \\times 10^{-34}$ J s)",
      "ν₀ = φ₀/h = 4.2 × 1.6 × 10⁻¹⁹/(6.63 × 10⁻³⁴).\n"
      "So ν₀ ≈ 1.0 × 10¹⁵ Hz (in the ultraviolet)."),
    Q(DB, "proton", 2, "average", "Find the de Broglie wavelength of a proton moving at 1.0 × 10⁵ m/s. ($h = 6.63 \\times 10^{-34}$ J s, $m_p = 1.67 \\times 10^{-27}$ kg)",
      "λ = h/(m_p v) = 6.63 × 10⁻³⁴/(1.67 × 10⁻²⁷ × 1.0 × 10⁵).\n"
      "So λ ≈ 4.0 × 10⁻¹² m."),
    Q(PX, "potential", 3, "average", "Describe how the photoelectric current varies with the potential of the collector, and explain the saturation current and the stopping potential.",
      "As the collector potential is made positive, more of the emitted electrons are attracted to it, so the current rises.\n"
      "At a high enough positive potential all emitted electrons are collected, and the current reaches a constant saturation value.\n"
      "With a negative potential the electrons are repelled; the current falls and becomes zero at the stopping potential, when even the fastest electrons (K_max = eV₀) are stopped."),
    Q(PH, "bulb", 3, "average", "A 60 W lamp emits light of wavelength 550 nm (assume all its power is light of this wavelength). Find the energy of each photon and the number of photons emitted per second. ($h = 6.63 \\times 10^{-34}$ J s)",
      "Each photon has energy E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(550 × 10⁻⁹).\n"
      "So E ≈ 3.6 × 10⁻¹⁹ J.\n"
      "The number per second is 60/(3.6 × 10⁻¹⁹) ≈ 1.7 × 10²⁰."),
    Q(EI, "find-phi", 3, "average", "Light of wavelength 400 nm gives a stopping potential of 1.5 V for a metal. Find the work function and the threshold wavelength. ($hc = 1240$ eV nm)",
      "The photon energy is 1240/400 = 3.1 eV.\n"
      "The work function is φ₀ = hν − eV₀ = 3.1 − 1.5 = 1.6 eV.\n"
      "The threshold wavelength is λ₀ = 1240/1.6 = 775 nm."),
    CASE(PE, "case-history", "average",
         "In 1887 Hertz noticed that sparks jumped across a gap more easily when ultraviolet light shone on it. Hallwachs showed that UV light discharged a negatively charged zinc plate but not a positively charged one. Lenard found that UV light on an emitter in an evacuated tube produced a current.",
         [("Hallwachs's observation shows that the light frees", [
              ("negative charges (electrons)", True, "Only a negative plate loses charge."),
              ("positive charges", False, "A positive plate keeps its charge."),
              ("neutral atoms", False, "Charge is lost, so charged particles leave."),
              ("photons", False, "Photons arrive; electrons leave."),
          ]),
          ("A positively charged zinc plate doesn't discharge because", [
              ("it attracts the freed electrons back", True, "They can't escape."),
              ("UV doesn't reach it", False, "It reaches it equally."),
              ("it has no free electrons", False, "Metals always have free electrons."),
              ("UV adds positive charge", False, "Light carries no charge."),
          ]),
          ("In Lenard's tube, the current stops when", [
              ("the light is switched off", True, "No light, no photoelectrons."),
              ("the light is made dimmer", False, "Dimmer light gives less current, not none."),
              ("the tube is evacuated", False, "The tube is evacuated during the experiment."),
              ("the collector is positive", False, "That collects more electrons."),
          ]),
          ("Zinc needs UV because", [
              ("visible photons have less energy than zinc's work function", True, "Below threshold."),
              ("visible light is too dim", False, "Brightness doesn't help below threshold."),
              ("zinc is not a metal", False, "It is."),
              ("UV is faster than visible light", False, "All travel at c."),
          ])]),
    CASE(PH, "case-laser", "average",
         "A laser pointer of power 5.0 mW emits light of wavelength 663 nm. ($h = 6.63 \\times 10^{-34}$ J s)",
         [("The energy of each photon is", [
              ("3.0 × 10⁻¹⁹ J", True, "hc/λ."),
              ("3.0 × 10⁻²⁸ J", False, "Check the powers of ten."),
              ("1.0 × 10⁻²⁷ J", False, "That's h/λ, the momentum in kg m/s."),
              ("6.6 × 10⁻³⁴ J", False, "That's h. Multiply by c/λ."),
          ]),
          ("The number of photons emitted per second is about", [
              ("1.7 × 10¹⁶", True, "5.0 × 10⁻³/3.0 × 10⁻¹⁹."),
              ("1.7 × 10¹³", False, "Check the powers of ten."),
              ("1.5 × 10⁻²¹", False, "Divide power by photon energy."),
              ("6.0 × 10¹⁵", False, "5 mW = 5 × 10⁻³ W."),
          ]),
          ("The momentum of each photon is", [
              ("1.0 × 10⁻²⁷ kg m/s", True, "h/λ."),
              ("3.0 × 10⁻¹⁹ kg m/s", False, "That's the energy in J."),
              ("zero", False, "Photons carry momentum."),
              ("9.0 × 10⁻¹¹ kg m/s", False, "p = h/λ."),
          ]),
          ("Doubling the power at the same wavelength doubles", [
              ("the number of photons per second", True, "Each photon's energy is unchanged."),
              ("the energy of each photon", False, "That depends on wavelength."),
              ("the wavelength", False, "Unchanged."),
              ("the photon speed", False, "Always c."),
          ])]),
    CASE(WF, "case-dim", "average",
         "Very dim light, giving just 10⁻¹⁰ W per square metre, falls on a potassium surface (work function 2.3 eV) with photons of 3.0 eV each. If the energy were spread evenly, a single electron would take hours to gather 2.3 eV. Yet photoelectrons appear within 10⁻⁹ s.",
         [("The quick emission supports the idea that", [
              ("each electron absorbs a whole photon at once", True, "Energy arrives in packets."),
              ("energy spreads evenly over the surface", False, "That predicts a long delay."),
              ("electrons store energy for hours", False, "Emission is immediate."),
              ("light is a sound wave", False, "It's about photons."),
          ]),
          ("The maximum kinetic energy of the electrons is", [
              ("0.7 eV", True, "3.0 − 2.3."),
              ("3.0 eV", False, "Subtract the work function."),
              ("5.3 eV", False, "Subtract, don't add."),
              ("depends on the dimness", False, "Intensity doesn't affect K_max."),
          ]),
          ("Making the light 100 times brighter would", [
              ("emit 100 times as many electrons, with the same K_max", True, "More photons, same energy each."),
              ("raise K_max 100 times", False, "K_max is independent of intensity."),
              ("lower K_max", False, "It's unchanged."),
              ("stop the emission", False, "More light, more electrons."),
          ]),
          ("If the photons had 2.0 eV each, emission would", [
              ("not occur at any intensity", True, "Below the 2.3 eV work function."),
              ("occur after a delay", False, "No electron can collect two photons in this way."),
              ("occur only in bright light", False, "Brightness doesn't help."),
              ("be faster", False, "There's no emission."),
          ])]),
    Q(DB, "derive-full", 5, "average",
      "Derive the de Broglie wavelength of an electron accelerated from rest through a potential difference V. An electron and a proton are each accelerated through 100 V: find the ratio of their wavelengths.",
      "The electron gains kinetic energy K = eV from rest.\n"
      "Since K = p²/2m, its momentum is p = √(2mK) = √(2meV).\n"
      "So its de Broglie wavelength is λ = h/p = h/√(2meV) ≈ 1.227/√V nm.\n"
      "The proton has the same charge, so it gains the same kinetic energy eV; then λ ∝ 1/√m.\n"
      "So λ_e/λ_p = √(m_p/m_e) = √1836 ≈ 43."),
    Q(EE, "emission-full", 5, "average",
      "What is the work function? Describe three ways of giving electrons enough energy to escape from a metal. Why do alkali metals show photoelectric emission with visible light while zinc needs ultraviolet?",
      "The work function is the minimum energy an electron needs to escape from a metal surface, overcoming the attraction of the positive ions.\n"
      "In thermionic emission, heating the metal gives electrons enough thermal energy to escape.\n"
      "In field emission, a very strong electric field (about 10⁸ V/m) pulls electrons out; in photoelectric emission, light of suitable frequency supplies the energy.\n"
      "Alkali metals such as caesium have low work functions (about 2 eV), so visible-light photons (about 1.8–3.1 eV) can free electrons.\n"
      "Zinc has a higher work function, so only the more energetic ultraviolet photons can free electrons from it."),
    Q(EI, "graph-full", 5, "average",
      "Starting from Einstein's equation, show that a graph of stopping potential against frequency is a straight line, and explain how h and φ₀ are found from it. What did Millikan's experiment establish?",
      "Einstein's equation is eV₀ = hν − φ₀.\n"
      "Dividing by e gives V₀ = (h/e)ν − φ₀/e, a straight line in V₀ against ν.\n"
      "The slope is h/e, so h = e × slope, and it is the same for every metal.\n"
      "The line cuts the ν axis at the threshold frequency ν₀, giving φ₀ = hν₀ (and the V₀ intercept is −φ₀/e).\n"
      "Millikan's careful measurements gave straight lines whose slope matched Planck's constant, confirming Einstein's equation."),

    # ===================== DIFFICULT =====================
    M(EI, "four-nu0", 1, "difficult", "Light of frequency 2ν₀ (ν₀ = threshold) gives photoelectrons of maximum kinetic energy K. Light of frequency 4ν₀ gives", [
        ("3K", True, "K = hν₀; new K_max = 4hν₀ − hν₀ = 3hν₀."),
        ("2K", False, "Subtract the work function hν₀."),
        ("4K", False, "K_max isn't proportional to ν."),
        ("K", False, "Higher frequency, more energy."),
    ]),
    M(DB, "photon-electron", 1, "difficult", "A photon and an electron both have a wavelength of 1 nm. Which has more energy?", [
        ("The photon (about 1240 eV against about 1.5 eV)", True, "Photon E = hc/λ; electron K = (1.227/1)² eV ≈ 1.5 eV."),
        ("The electron", False, "Compare: 1240 eV vs 1.5 eV."),
        ("They are equal", False, "Same λ means same momentum, but E = pc for photons and p²/2m for electrons."),
        ("Neither has energy", False, "Both carry energy."),
    ]),
    M(PH, "p-1ev", 1, "difficult", "The momentum of a photon of energy 1 eV is about", [
        ("5.3 × 10⁻²⁸ kg m/s", True, "p = E/c = 1.6 × 10⁻¹⁹/3 × 10⁸."),
        ("1.6 × 10⁻¹⁹ kg m/s", False, "Divide the energy in joules by c."),
        ("4.8 × 10⁻¹¹ kg m/s", False, "Divide, don't multiply, by c."),
        ("zero", False, "Photons have momentum."),
    ]),
    AR(DB, "ar-crystal", "difficult",
       "Electrons can be diffracted by crystals.",
       "De Broglie put forward his hypothesis in 1924.", 1, [
        "Both are true, but the date doesn't explain diffraction (it's because λ is comparable to atomic spacing).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(EE, "ar-same-wf", "difficult",
       "The work function is usually expressed in electron volts.",
       "The work function is the same for all metals.", 2, [
        "R is false: it depends on the metal and its surface.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(EI, "ar-range", "difficult",
       "Photoelectrons from a metal have a range of kinetic energies, up to a maximum K_max.",
       "Electrons from below the surface lose some energy before escaping, so only surface electrons leave with K_max = hν − φ₀.", 0, [
        "Correct. The fastest electrons come from the surface.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(PX, "why-sat", 2, "difficult", "Why does the photocurrent reach a saturation value, and why does this value depend on the intensity of light?",
      "At a high enough collector potential every emitted electron reaches the collector, so increasing the potential further can't increase the current.\n"
      "The saturation current equals the rate of emission of electrons, which is proportional to the number of photons per second, so it is proportional to intensity."),
    Q(WF, "instant", 2, "difficult", "Why is photoelectric emission instantaneous according to the photon picture, but not according to the wave picture?",
      "In the photon picture, a single photon gives all its energy hν to one electron in one event, so an electron escapes as soon as a photon arrives.\n"
      "In the wave picture the energy is spread over the surface, so each electron would need time to absorb enough energy, giving a delay in dim light."),
    Q(DB, "find-v", 2, "difficult", "Through what potential difference must an electron be accelerated from rest to have a de Broglie wavelength of 0.10 nm?",
      "For an electron, λ = 1.227/√V nm, so √V = 1.227/0.10 = 12.27.\n"
      "Squaring gives the accelerating potential difference: V = 12.27² ≈ 151 V."),
    Q(EI, "two-lambdas", 3, "difficult", "A metal of work function 2.0 eV is lit first with 500 nm light and then with 300 nm light. Find K_max in each case and the ratio of the maximum speeds. ($hc = 1240$ eV nm)",
      "For 500 nm, E = 2.48 eV, so K_max = 2.48 − 2.0 = 0.48 eV.\n"
      "For 300 nm, E = 4.13 eV, so K_max = 4.13 − 2.0 = 2.13 eV.\n"
      "Since v ∝ √K, the ratio of maximum speeds is √(2.13/0.48) ≈ 2.1."),
    Q(PH, "same-lambda", 3, "difficult", "A photon and an electron each have a wavelength of 0.50 nm. Find the energy of the photon and the kinetic energy of the electron. Why are they so different? ($hc = 1240$ eV nm)",
      "The photon's energy is E = hc/λ = 1240/0.50 = 2480 eV.\n"
      "For the electron, λ = 1.227/√V nm gives √V = 2.45, so V ≈ 6.0 and K ≈ 6.0 eV.\n"
      "Both have the same momentum h/λ, but a photon's energy is pc while an electron's is p²/2m, which is much smaller for this momentum."),
    Q(PX, "two-freq", 3, "difficult", "Describe the photocurrent–collector potential graphs for two frequencies ν₂ > ν₁ (both above threshold) at the same intensity.",
      "Both curves saturate at the same current, because the intensity (number of photons per second) is the same.\n"
      "The curve for ν₂ reaches zero at a more negative potential: its stopping potential is larger.\n"
      "This is because K_max = hν − φ₀ is larger for the higher frequency."),
    CASE(EI, "case-data", "difficult",
         "A student measures stopping potentials for a metal: ν = 6.0 × 10¹⁴ Hz, V₀ = 0.48 V; 7.0 × 10¹⁴ Hz, 0.90 V; 8.0 × 10¹⁴ Hz, 1.31 V; 9.0 × 10¹⁴ Hz, 1.72 V. (e = 1.6 × 10⁻¹⁹ C)",
         [("The slope of the V₀–ν graph is about", [
              ("4.1 × 10⁻¹⁵ V s", True, "≈ 0.41 V per 10¹⁴ Hz."),
              ("0.41 V s", False, "Per 10¹⁴ Hz: divide by 10¹⁴."),
              ("4.1 × 10¹⁵ V s", False, "Check the sign of the power."),
              ("2.4 × 10¹⁴ V s", False, "That's the inverse."),
          ]),
          ("From the slope, Planck's constant is about", [
              ("6.6 × 10⁻³⁴ J s", True, "h = e × slope."),
              ("4.1 × 10⁻¹⁵ J s", False, "Multiply the slope by e."),
              ("2.6 × 10⁻³⁴ J s", False, "4.1 × 10⁻¹⁵ × 1.6 × 10⁻¹⁹."),
              ("6.6 × 10⁻³⁴ eV s", False, "In J s: multiply by e."),
          ]),
          ("The threshold frequency is about", [
              ("4.8 × 10¹⁴ Hz", True, "Extrapolate to V₀ = 0: 6.0 − 0.48/0.41."),
              ("6.0 × 10¹⁴ Hz", False, "V₀ is still positive there."),
              ("zero", False, "The line meets the axis above zero."),
              ("9.0 × 10¹⁴ Hz", False, "That's the highest data point."),
          ]),
          ("The work function is about", [
              ("2.0 eV", True, "hν₀ ≈ 4.14 × 10⁻¹⁵ × 4.8 × 10¹⁴ eV."),
              ("0.48 eV", False, "That's V₀ at 6 × 10¹⁴ Hz."),
              ("4.8 eV", False, "Multiply ν₀ by h in eV s."),
              ("1.0 eV", False, "hν₀ ≈ 2.0 eV."),
          ])]),
    CASE(DB, "case-diffraction", "difficult",
         "Electrons accelerated through 54 V are fired at a nickel crystal, whose atomic planes are about 0.2 nm apart. A strong reflected beam appears at a particular angle, just as X-rays of similar wavelength would give.",
         [("The de Broglie wavelength of the electrons is about", [
              ("0.167 nm", True, "1.227/√54."),
              ("1.67 nm", False, "Check: √54 ≈ 7.35."),
              ("0.0167 nm", False, "1.227/7.35 ≈ 0.167."),
              ("22.7 nm", False, "Divide 1.227 by √54."),
          ]),
          ("This wavelength is", [
              ("comparable to the spacing of atoms in the crystal", True, "So the crystal acts like a grating."),
              ("much larger than the spacing", False, "It's about the same size."),
              ("the same as visible light", False, "Visible light is about 400–700 nm."),
              ("zero", False, "Moving electrons have a wavelength."),
          ]),
          ("The observation shows that electrons", [
              ("have wave properties", True, "Diffraction is a wave effect."),
              ("are photons", False, "They're particles with wave behaviour."),
              ("have no mass", False, "They have mass."),
              ("are positively charged", False, "They're negative."),
          ]),
          ("If the voltage were raised to 216 V (4 × 54), the wavelength would be about", [
              ("0.083 nm", True, "Halved: λ ∝ 1/√V."),
              ("0.042 nm", False, "λ ∝ 1/√V, not 1/V."),
              ("0.334 nm", False, "It decreases."),
              ("0.167 nm", False, "It depends on V."),
          ])]),
    CASE(EE, "case-choose", "difficult",
         "An engineer must choose a photocathode for a sensor that should respond to red light of 650 nm. Available metals: caesium (2.14 eV), potassium (2.30 eV), sodium (2.75 eV) and copper (4.65 eV). ($hc = 1240$ eV nm)",
         [("The photon energy of 650 nm light is about", [
              ("1.91 eV", True, "1240/650."),
              ("2.14 eV", False, "That's caesium's work function."),
              ("0.52 eV", False, "Divide 1240 by 650."),
              ("3.1 eV", False, "That's 400 nm."),
          ]),
          ("Which of the metals responds to this light?", [
              ("None of them", True, "1.91 eV is less than every work function listed."),
              ("Caesium only", False, "Caesium needs 2.14 eV."),
              ("All except copper", False, "1.91 eV is below all four."),
              ("Copper only", False, "Copper needs the most energy."),
          ]),
          ("The longest wavelength caesium can detect is about", [
              ("580 nm", True, "1240/2.14."),
              ("650 nm", False, "That needs φ₀ ≤ 1.91 eV."),
              ("267 nm", False, "That's copper."),
              ("450 nm", False, "1240/2.14 ≈ 580 nm."),
          ]),
          ("To detect 650 nm light, the engineer needs a surface with a work function", [
              ("below 1.91 eV", True, "So that hν > φ₀."),
              ("above 1.91 eV", False, "Then the photons would be too weak."),
              ("equal to 4.65 eV", False, "Far too high."),
              ("of any value, with brighter light", False, "Intensity can't overcome the threshold."),
          ])]),
    Q(WF, "wf-full-d", 5, "difficult",
      "Explain why the wave theory fails to account for the photoelectric effect and how Einstein's photon picture explains each of the observations.",
      "The wave theory predicts that the energy absorbed depends on intensity, so K_max should increase with intensity; Einstein's picture gives K_max = hν − φ₀, which depends only on frequency, as observed.\n"
      "The wave theory predicts emission at any frequency if the light is intense enough; in the photon picture a photon with hν < φ₀ can never free an electron, so there is a threshold ν₀ = φ₀/h.\n"
      "The wave theory predicts a delay in dim light while electrons gather energy; in the photon picture one photon gives all its energy to one electron at once, so emission is instantaneous.\n"
      "In the photon picture intensity sets the number of photons per second, so it sets the photocurrent but not K_max.\n"
      "So the photoelectric effect shows that light, in its interaction with matter, behaves as particles (photons) of energy hν."),
    Q(DB, "dual-full-d", 5, "difficult",
      "What is meant by the dual nature of matter? State de Broglie's hypothesis. Compare the de Broglie wavelengths of a 0.15 kg ball at 30 m/s and an electron accelerated through 150 V, and explain why only one shows wave effects. ($h = 6.63 \\times 10^{-34}$ J s)",
      "Radiation shows both wave properties (interference, diffraction) and particle properties (photoelectric effect); de Broglie proposed that matter, too, has both.\n"
      "De Broglie's hypothesis: a moving particle of momentum p has an associated wave of wavelength λ = h/p = h/mv.\n"
      "For the ball, λ = 6.63 × 10⁻³⁴/(0.15 × 30) ≈ 1.5 × 10⁻³⁴ m.\n"
      "For the electron, λ = 1.227/√150 nm ≈ 0.10 nm = 1.0 × 10⁻¹⁰ m.\n"
      "The ball's wavelength is far smaller than anything it could pass through, so no wave effects appear, whereas the electron's is comparable to atomic spacings, so crystals diffract electrons."),
    Q(PH, "laser-full-d", 5, "difficult",
      "A 2.0 mW laser of wavelength 400 nm shines on sodium (work function 2.75 eV). Find the number of photons per second, the maximum kinetic energy of the photoelectrons, the stopping potential, and the maximum possible photocurrent if every photon released an electron. ($h = 6.63 \\times 10^{-34}$ J s)",
      "Each photon has energy hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(400 × 10⁻⁹) ≈ 4.97 × 10⁻¹⁹ J ≈ 3.10 eV.\n"
      "The number of photons per second is 2.0 × 10⁻³/(4.97 × 10⁻¹⁹) ≈ 4.0 × 10¹⁵.\n"
      "The maximum kinetic energy is K_max = 3.10 − 2.75 = 0.35 eV.\n"
      "So the stopping potential is 0.35 V.\n"
      "If every photon released an electron, the current would be 4.0 × 10¹⁵ × 1.6 × 10⁻¹⁹ ≈ 6.4 × 10⁻⁴ A (in practice it is much smaller)."),
]

from figs12p import apply
apply("dual-nature", QS)
build("physics-12", "dual-nature", QS)
