"""Class 12 Physics, Chapter 10 Wave Optics: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/physics-12/wave_optics.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

HP, HL, CS, YE = "huygens-principle", "huygens-laws", "coherent-sources", "youngs-experiment"
FW, SL, PO = "fringe-width", "single-slit", "polarisation"


def near(a, b, tol=0.01): return abs(a - b) <= tol * abs(b)


def check():
    beta = lambda lam, D, d: lam * D / d
    assert near(beta(600e-9, 1, 0.2e-3), 3e-3) and near(beta(600e-9, 1, 0.4e-3), 1.5e-3)
    assert near(beta(500e-9, 1, 0.25e-3), 2e-3)
    assert near(beta(589e-9, 1.2, 0.5e-3), 1.414e-3)
    assert near(3e8 / 1.5, 2e8) and near(600 / 1.5, 400) and near(3e8 / 600e-9, 5e14)
    assert near(2 * 500e-9 * 1 / 0.1e-3, 1e-2)
    assert near(600e-9 / math.sin(math.radians(30)), 1.2e-6)
    assert near(math.degrees(math.asin(550e-9 / 1.1e-6)), 30)
    assert near((2 + 1) ** 2 / (2 - 1) ** 2, 9) and near((1 + 2) ** 2, 9)
    assert near(0.5 * math.cos(math.radians(30)) ** 2 * math.cos(math.radians(60)) ** 2, 3 / 32)
    assert near(0.5 * math.cos(math.radians(30)) ** 2, 3 / 8)
    assert near(4 * math.cos(math.pi / 3) ** 2, 1)               # φ = 2π/3
    assert near(4 * math.cos(math.pi / 4) ** 2, 2)               # x = β/4 → φ = π/2
    assert near(500e-9 / math.radians(0.1), 2.865e-4)
    assert near(3 * 600, 4 * 450) and near(4 * 650, 5 * 520)
    assert near((4 / 3) * 3 / 4 * 3, 3) and near(3 * 3 / 4, 2.25)
    assert near((3 / 2) / (4 / 3), 9 / 8)


check()

QS = [
    # ===================== EASY =====================
    M(HP, "point", 1, "easy", "The wavefronts from a point source of light close to it are", [
        ("spherical", True, "Points at equal distances from a point lie on a sphere."),
        ("plane", False, "That's far from the source."),
        ("cylindrical", False, "That's for a line source."),
        ("conical", False, "Equal distance from a point gives a sphere."),
    ]),
    M(HL, "unchanged", 1, "easy", "When light passes from air into glass, the quantity that does not change is its", [
        ("frequency", True, "It's set by the source."),
        ("speed", False, "Light is slower in glass."),
        ("wavelength", False, "Wavelength shrinks by the factor n."),
        ("direction (for oblique incidence)", False, "Oblique rays bend."),
    ]),
    M(FW, "double-d", 1, "easy", "In Young's experiment, if the distance between the slits is doubled, the fringe width", [
        ("is halved", True, "β = λD/d."),
        ("doubles", False, "d is in the denominator."),
        ("is unchanged", False, "β depends on d."),
        ("becomes four times", False, "β ∝ 1/d."),
    ]),
    M(PO, "half", 1, "easy", "Unpolarised light of intensity I₀ passes through a polaroid. The transmitted intensity is", [
        ("I₀/2", True, "Half, whatever the orientation."),
        ("I₀", False, "A polaroid removes the perpendicular component."),
        ("I₀cos²θ", False, "Malus's law is for polarised light."),
        ("zero", False, "Half the light gets through."),
    ]),
    AR(HP, "ar-rays", "easy",
       "Rays of light are perpendicular to the wavefronts.",
       "Energy travels in a direction perpendicular to the wavefront.", 0, [
        "Correct. Rays show the direction of energy flow, normal to the wavefront.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CS, "ar-bulbs", "easy",
       "Two independent bulbs do not produce a sustained interference pattern.",
       "Two independent bulbs are coherent sources.", 2, [
        "R is false: independent bulbs are incoherent.",
        "R is false.",
        "Correct. A is true; R is false: their phase difference changes randomly.",
        "A is true.",
    ]),
    AR(SL, "ar-sound", "easy",
       "The central maximum in single-slit diffraction is the brightest.",
       "Diffraction is also shown by sound waves.", 1, [
        "Both are true, but sound waves have nothing to do with the brightness of the central maximum.",
        "Correct. Both are true, but R does not explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(PO, "ar-sound-pol", "easy",
       "Sound waves in air can be polarised.",
       "Sound waves in air are transverse.", 3, [
        "A is false: sound in air is longitudinal and can't be polarised.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: sound in air is longitudinal, so it can't be polarised.",
    ]),
    Q(HP, "state", 2, "easy", "State Huygens principle.",
      "Every point on a wavefront acts as a source of secondary wavelets, which spread out in the forward direction with the speed of the wave.\n"
      "The new wavefront at a later time is the forward envelope (common tangent surface) of these secondary wavelets."),
    Q(YE, "conditions", 2, "easy", "State two conditions necessary for a sustained interference pattern.",
      "The two sources must be coherent, keeping a constant phase difference (usually derived from a single source).\n"
      "They must emit light of the same frequency, preferably with nearly equal amplitudes so the dark fringes are dark."),
    Q(FW, "beta", 2, "easy", "In Young's experiment λ = 600 nm, d = 0.20 mm and D = 1.0 m. Find the fringe width. What is it if d is changed to 0.40 mm?",
      "β = λD/d = 600 × 10⁻⁹ × 1.0/(0.20 × 10⁻³) = 3.0 × 10⁻³ m = 3.0 mm.\n"
      "With d = 0.40 mm the fringe width halves to 1.5 mm."),
    Q(PO, "polaroid", 2, "easy", "What is a polaroid? What happens when unpolarised light passes through it?",
      "A polaroid is a sheet with long-chain molecules aligned in one direction; it transmits only the electric field component along its pass axis.\n"
      "Unpolarised light passing through it becomes linearly polarised, and its intensity is halved."),
    Q(HL, "glass", 3, "easy", "Light of wavelength 600 nm in air enters glass of refractive index 1.5. Find its speed, wavelength and frequency in the glass.",
      "The speed in glass is v = c/n = 3 × 10⁸/1.5 = 2 × 10⁸ m/s.\n"
      "The wavelength in glass is λ = 600/1.5 = 400 nm.\n"
      "The frequency is unchanged: ν = c/λ_air = 3 × 10⁸/(600 × 10⁻⁹) = 5 × 10¹⁴ Hz."),
    Q(CS, "three-phases", 3, "easy", "Two coherent waves, each of intensity I₀, meet at a point. Find the resultant intensity if their phase difference there is (a) 0, (b) π/2, (c) π.",
      "The resultant intensity is I = 4I₀cos²(φ/2).\n"
      "(a) For φ = 0, I = 4I₀, and (b) for φ = π/2, I = 4I₀cos²45° = 2I₀.\n"
      "(c) For φ = π, I = 4I₀cos²90° = 0."),
    Q(SL, "central", 3, "easy", "Light of wavelength 500 nm falls normally on a slit 0.10 mm wide. A screen is 1.0 m away. Find the distance of the first minimum from the centre and the width of the central maximum.",
      "The first minimum is at θ = λ/a = 500 × 10⁻⁹/(0.10 × 10⁻³) = 5.0 × 10⁻³ rad.\n"
      "On the screen this is Dθ = 1.0 × 5.0 × 10⁻³ = 5.0 mm from the centre.\n"
      "The central maximum spans both first minima, so its width is 2 × 5.0 = 10 mm (1.0 cm)."),
    Q(YE, "positions", 3, "easy", "In Young's experiment, λ = 500 nm, d = 0.25 mm and D = 1.0 m. Find the distances from the centre of the second bright fringe and of the third dark fringe.",
      "λD/d = 500 × 10⁻⁹ × 1.0/(0.25 × 10⁻³) = 2.0 × 10⁻³ m = 2.0 mm.\n"
      "The second bright fringe is at x = 2 × 2.0 = 4.0 mm.\n"
      "The third dark fringe has n = 2 in (n + ½)λD/d, so x = 2.5 × 2.0 = 5.0 mm."),
    CASE(YE, "case-young", "easy",
         "In 1801 Thomas Young passed light through a pinhole and then through two closely spaced pinholes. On a screen he saw alternate bright and dark bands, proving that light behaves as a wave.",
         [("The two pinholes act as", [
              ("coherent sources", True, "Both are lit from one source."),
              ("incoherent sources", False, "They share one source, so their phases are locked."),
              ("sources of different frequency", False, "Same source, same frequency."),
              ("mirrors", False, "They are sources of waves."),
          ]),
          ("At the centre of the screen there is", [
              ("a bright fringe", True, "Zero path difference."),
              ("a dark fringe", False, "Path difference is zero: constructive."),
              ("no light", False, "It's the central maximum."),
              ("a coloured fringe", False, "With monochromatic light, it's bright."),
          ]),
          ("Dark bands are where the path difference is", [
              ("an odd number of half wavelengths", True, "(n + ½)λ."),
              ("a whole number of wavelengths", False, "That's bright."),
              ("zero", False, "That's the central bright fringe."),
              ("exactly one wavelength", False, "That's the first bright fringe."),
          ]),
          ("The experiment showed that light is", [
              ("a wave", True, "Only waves can interfere and cancel."),
              ("a stream of particles only", False, "Particles can't cancel to give darkness."),
              ("longitudinal", False, "Interference doesn't show that; polarisation shows it's transverse."),
              ("a sound wave", False, "Light is electromagnetic."),
          ])]),
    CASE(HL, "case-water", "easy",
         "Light of wavelength 600 nm in air enters a swimming pool (water has n = 4/3) at an angle of incidence of 53°. (sin 53° ≈ 0.80)",
         [("Its speed in water is", [
              ("2.25 × 10⁸ m/s", True, "c/n = 3 × 10⁸ × 3/4."),
              ("4 × 10⁸ m/s", False, "Light is slower in water: divide by n."),
              ("3 × 10⁸ m/s", False, "That's in air."),
              ("1.33 × 10⁸ m/s", False, "c/n = 2.25 × 10⁸ m/s."),
          ]),
          ("Its wavelength in water is", [
              ("450 nm", True, "600 × 3/4."),
              ("800 nm", False, "Wavelength shrinks in water."),
              ("600 nm", False, "Wavelength changes with speed."),
              ("400 nm", False, "Divide by 4/3, not 3/2."),
          ]),
          ("The angle of refraction is about", [
              ("37°", True, "sin r = 0.80 × 3/4 = 0.60."),
              ("53°", False, "It bends towards the normal."),
              ("45°", False, "sin r = 0.60 gives about 37°."),
              ("90°", False, "That's grazing."),
          ]),
          ("A diver under water sees the light as", [
              ("the same colour as in air", True, "Colour is set by frequency, which doesn't change."),
              ("bluer", False, "Frequency is unchanged."),
              ("redder", False, "Frequency is unchanged."),
              ("white", False, "Monochromatic light stays the same colour."),
          ])]),
    CASE(PO, "case-sunglasses", "easy",
         "Light reflected from a wet road is partly polarised, mostly vibrating horizontally. Polarised sunglasses have vertical pass axes. A student checks a pair by looking at a laptop screen (which emits polarised light) and rotating the glasses.",
         [("The sunglasses reduce glare because they", [
              ("block horizontally vibrating light", True, "Their pass axis is vertical."),
              ("block all light", False, "They let vertically vibrating light through."),
              ("reflect the glare", False, "They absorb the blocked component."),
              ("change the colour of light", False, "They select a vibration direction."),
          ]),
          ("As she rotates the glasses through 90° in front of the laptop, the screen", [
              ("goes from bright to dark (or dark to bright)", True, "I = I₀cos²θ changes from maximum to zero."),
              ("stays equally bright", False, "The screen's light is polarised."),
              ("changes colour", False, "Only the brightness changes."),
              ("flickers", False, "It changes smoothly."),
          ]),
          ("At 60° between the screen's polarisation and the pass axis, the fraction transmitted is", [
              ("1/4", True, "cos²60° = 0.25."),
              ("1/2", False, "That's cos 60°: square it."),
              ("3/4", False, "That's cos²30°."),
              ("0", False, "Zero needs 90°."),
          ]),
          ("This shows that light is", [
              ("a transverse wave", True, "Only transverse waves can be polarised."),
              ("a longitudinal wave", False, "Longitudinal waves can't be polarised."),
              ("a stream of particles only", False, "Polarisation is a wave property."),
              ("unpolarised always", False, "The screen's light is polarised."),
          ])]),
    CASE(SL, "case-blades", "easy",
         "A student holds two razor blades edge to edge with a very narrow gap and looks through it at a distant bulb with a red filter. She sees a bright central band with fainter bands on both sides. Then she narrows the gap.",
         [("The bands are due to", [
              ("diffraction at the single slit", True, "Wavelets from different parts of the slit interfere."),
              ("reflection from the blades", False, "It's diffraction through the gap."),
              ("double-slit interference", False, "There's only one slit."),
              ("dispersion", False, "With a red filter, it's diffraction."),
          ]),
          ("The central band compared with the others is", [
              ("about twice as wide and much brighter", True, "Central maximum between ±λ/a."),
              ("the same width", False, "It's twice as wide."),
              ("narrower and dimmer", False, "It's the widest and brightest."),
              ("dark", False, "The centre is bright."),
          ]),
          ("Narrowing the gap makes the pattern", [
              ("spread out more", True, "θ = λ/a increases."),
              ("shrink", False, "Smaller a, larger θ."),
              ("disappear", False, "It spreads out."),
              ("change colour", False, "Only the size changes."),
          ]),
          ("With a blue filter instead of red, the bands would be", [
              ("closer together", True, "Shorter λ, smaller θ."),
              ("further apart", False, "Blue has a shorter wavelength."),
              ("the same", False, "θ depends on λ."),
              ("gone", False, "They'd still be seen."),
          ])]),
    Q(HL, "derive-snell", 5, "easy",
      "Using Huygens principle, derive Snell's law of refraction for a plane wave passing from a medium where its speed is v₁ into one where it is v₂ (v₂ < v₁). What happens to the frequency and wavelength?",
      "A plane wavefront AB meets the boundary first at A, at angle of incidence i; point B takes time τ to reach the boundary at C, so BC = v₁τ.\n"
      "In this time the secondary wavelet from A travels AE = v₂τ into the second medium, and the refracted wavefront is the tangent CE from C to this wavelet.\n"
      "From right-angled triangles ABC and AEC, sin i = BC/AC = v₁τ/AC and sin r = AE/AC = v₂τ/AC.\n"
      "Dividing gives sin i/sin r = v₁/v₂ = n₂/n₁, which is Snell's law.\n"
      "The frequency is unchanged, and the wavelength changes in proportion to the speed: λ₂ = λ₁v₂/v₁."),
    Q(YE, "derive-beta", 5, "easy",
      "Describe Young's double-slit experiment. Derive the expression for the fringe width.",
      "Light from one source passes through a pinhole and falls on two close, narrow slits S₁ and S₂, which act as coherent sources; bright and dark fringes appear on a distant screen.\n"
      "For a point P at x from the centre, S₂P² − S₁P² = 2xd, where d is the slit separation.\n"
      "Since S₂P + S₁P ≈ 2D, the path difference is S₂P − S₁P = xd/D.\n"
      "For bright fringes xd/D = nλ, so x_n = nλD/d.\n"
      "The fringe width is β = x_{n+1} − x_n = λD/d (dark fringes have the same spacing)."),
    Q(PO, "pol-full", 5, "easy",
      "What is polarisation of light? Explain how a polaroid produces polarised light, state Malus's law and give two uses of polaroids.",
      "Polarisation is the restriction of the vibrations of the electric field of light to one direction perpendicular to the direction of travel.\n"
      "A polaroid contains long-chain molecules aligned in one direction; it absorbs the field component along the molecules and transmits the component along its pass axis.\n"
      "Unpolarised light passing through it becomes linearly polarised with half the intensity.\n"
      "Malus's law states that polarised light of intensity I₀ passing through a polaroid at angle θ to its polarisation emerges with intensity I = I₀cos²θ.\n"
      "Polaroids are used in sunglasses to cut glare and in LCD screens (also camera filters and 3D glasses)."),
    Q(CS, "coherent-full", 5, "easy",
      "Distinguish between coherent and incoherent sources. Derive the resultant intensity when two coherent waves of intensity I₀ meet with phase difference φ, and show that energy is conserved.",
      "Coherent sources keep a constant phase difference; incoherent sources have a phase difference that changes randomly and rapidly.\n"
      "With y₁ = a cos ωt and y₂ = a cos(ωt + φ), the resultant is y = 2a cos(φ/2) cos(ωt + φ/2), of amplitude 2a cos(φ/2).\n"
      "So the intensity is I = 4I₀cos²(φ/2), ranging from 4I₀ (φ = 0) to 0 (φ = π).\n"
      "For incoherent sources the average of cos²(φ/2) is ½, so I = 2I₀ everywhere: the intensities simply add.\n"
      "In interference the average intensity is also 2I₀; energy is only redistributed from dark to bright regions, so it is conserved."),

    # ===================== AVERAGE =====================
    M(CS, "two-half", 1, "average", "At a point, the path difference between two coherent in-phase waves is 2.5λ. The point is", [
        ("dark", True, "2.5λ = (2 + ½)λ."),
        ("bright", False, "A whole number of λ is needed for bright."),
        ("of intensity 2I₀", False, "Coherent waves give 0 here."),
        ("of intensity I₀", False, "Destructive: 0."),
    ]),
    M(FW, "water", 1, "average", "Fringes 3.0 mm wide are formed in air. If the whole apparatus is immersed in water (n = 4/3), the fringe width becomes", [
        ("2.25 mm", True, "β/n = 3.0 × 3/4."),
        ("4.0 mm", False, "λ decreases in water: β decreases."),
        ("3.0 mm", False, "β depends on λ in the medium."),
        ("1.33 mm", False, "Divide by n: 3.0/1.33."),
    ]),
    M(SL, "narrower", 1, "average", "When the width of the slit in single-slit diffraction is decreased, the central maximum", [
        ("becomes wider", True, "Width 2λD/a."),
        ("becomes narrower", False, "a is in the denominator."),
        ("is unchanged", False, "It depends on a."),
        ("becomes brighter", False, "Less light passes: it becomes dimmer and wider."),
    ]),
    M(HL, "lambda-glass", 1, "average", "Light of wavelength 600 nm in air has, in glass of refractive index 1.5, a wavelength of", [
        ("400 nm", True, "600/1.5."),
        ("900 nm", False, "Wavelength shrinks in glass."),
        ("600 nm", False, "It changes with speed."),
        ("300 nm", False, "Divide by 1.5, not 2."),
    ]),
    AR(FW, "ar-red", "average",
       "Fringes become wider when red light is used instead of violet in Young's experiment.",
       "Fringe width is directly proportional to the wavelength.", 0, [
        "Correct. Red has a longer wavelength.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(HL, "ar-freq", "average",
       "The frequency of light does not change when it enters water from air.",
       "The speed of light in water is less than in air.", 1, [
        "Both are true, but the speed change doesn't explain why frequency is constant (the source sets the frequency).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(YE, "ar-centre", "average",
       "The centre of the screen in Young's experiment is bright.",
       "The path difference at the centre of the screen is λ/2.", 2, [
        "R is false: the path difference at the centre is zero.",
        "R is false.",
        "Correct. A is true; R is false: λ/2 would make it dark.",
        "A is true.",
    ]),
    AR(PO, "ar-crossed", "average",
       "No light passes through two crossed polaroids.",
       "The light from the first polaroid vibrates perpendicular to the pass axis of the second.", 0, [
        "Correct. cos 90° = 0.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(CS, "ratio-4", 2, "average", "Two coherent sources have intensities in the ratio 4 : 1. Find the ratio of maximum to minimum intensity in the interference pattern.",
      "Amplitudes are in the ratio √4 : √1 = 2 : 1.\n"
      "I_max/I_min = (2 + 1)²/(2 − 1)² = 9 : 1."),
    Q(SL, "slit-width", 2, "average", "The first minimum of a single-slit diffraction pattern for light of 600 nm is at 30°. Find the width of the slit.",
      "For the first minimum, a sin θ = λ, so a = λ/sin θ.\n"
      "a = 600 × 10⁻⁹/0.5 = 1.2 × 10⁻⁶ m = 1.2 µm."),
    Q(PO, "sixty", 2, "average", "Plane-polarised light of intensity I₀ falls on a polaroid whose pass axis is at 60° to the plane of polarisation. Find the transmitted intensity.",
      "By Malus's law, I = I₀cos²θ = I₀cos²60°.\n"
      "So I = I₀ × (1/2)² = I₀/4."),
    Q(YE, "one-covered", 2, "average", "In Young's experiment, one slit is covered with an opaque sheet. What happens to the pattern?",
      "The interference fringes disappear, because there are no longer two coherent sources.\n"
      "Only the single-slit diffraction pattern of the open slit is seen: a broad bright central band with fainter bands on either side."),
    Q(FW, "white", 3, "average", "Describe and explain the pattern seen in Young's experiment when white light is used.",
      "Each colour forms its own fringes, with fringe width β = λD/d depending on its wavelength.\n"
      "At the centre the path difference is zero for all colours, so the central fringe is white.\n"
      "On either side a few coloured fringes appear, violet (shortest λ) nearest the centre and red farthest; beyond them the colours overlap and the screen looks uniformly white."),
    Q(HL, "reflection", 3, "average", "Use Huygens principle to prove the law of reflection.",
      "A plane wavefront AB meets a reflecting surface at A; while B travels BC = vτ to the surface, the secondary wavelet from A grows to radius AE = vτ.\n"
      "The reflected wavefront is the tangent CE from C to this wavelet.\n"
      "Right-angled triangles ABC and AEC share the hypotenuse AC and have BC = AE, so they are congruent, giving angle of incidence = angle of reflection."),
    Q(HP, "wavefronts", 3, "average", "What is a wavefront? Name the shape of the wavefront for (a) a point source, (b) a line source, (c) light from a distant star. How are rays related to wavefronts?",
      "A wavefront is a surface on which all points oscillate in the same phase.\n"
      "(a) A point source gives spherical wavefronts, (b) a line source gives cylindrical wavefronts and (c) light from a distant star has plane wavefronts.\n"
      "Rays are perpendicular to the wavefronts and show the direction in which energy travels."),
    Q(SL, "compare", 3, "average", "Give three differences between the interference pattern in Young's experiment and the diffraction pattern of a single slit.",
      "Interference results from waves from two coherent sources, while diffraction results from wavelets from different parts of the same wavefront.\n"
      "In interference all fringes have (nearly) equal width, while in single-slit diffraction the central maximum is twice as wide as the others.\n"
      "In interference the bright fringes have (nearly) equal intensity, while in diffraction the intensity of the secondary maxima falls off rapidly."),
    CASE(FW, "case-sodium", "average",
         "Sodium light (λ = 589 nm) illuminates two slits 0.50 mm apart. Fringes are observed on a screen 1.2 m away.",
         [("The fringe width is about", [
              ("1.4 mm", True, "589 × 10⁻⁹ × 1.2/0.5 × 10⁻³ = 1.41 × 10⁻³ m."),
              ("0.14 mm", False, "Check the powers of ten."),
              ("14 mm", False, "Check the powers of ten."),
              ("0.71 mm", False, "Multiply by D = 1.2, not divide."),
          ]),
          ("The angular fringe width is about", [
              ("1.2 × 10⁻³ rad", True, "λ/d = 589 × 10⁻⁹/0.5 × 10⁻³."),
              ("1.4 × 10⁻³ rad", False, "That's β in metres; divide by D."),
              ("0.12 rad", False, "Check the powers of ten."),
              ("5.9 × 10⁻⁷ rad", False, "That's λ."),
          ]),
          ("If the screen is moved to 2.4 m, the angular fringe width", [
              ("is unchanged", True, "λ/d doesn't depend on D."),
              ("doubles", False, "β doubles, but β/D doesn't change."),
              ("halves", False, "λ/d is independent of D."),
              ("becomes zero", False, "It's unchanged."),
          ]),
          ("The distance between the central bright fringe and the 5th dark fringe is about", [
              ("6.4 mm", True, "(4 + ½)β = 4.5 × 1.41 mm."),
              ("7.1 mm", False, "The 5th dark fringe is at 4.5β, not 5β."),
              ("5.7 mm", False, "That's 4β."),
              ("1.4 mm", False, "That's one fringe width."),
          ])]),
    CASE(CS, "case-intensity", "average",
         "Two coherent sources, each producing intensity I₀ at a point on their own, are used together. At point A the waves arrive in phase; at point B the path difference is λ/4; at point C it is λ/2.",
         [("The intensity at A is", [
              ("4I₀", True, "φ = 0: (2a)²."),
              ("2I₀", False, "Amplitudes add before squaring."),
              ("I₀", False, "Both waves contribute."),
              ("0", False, "In phase: maximum."),
          ]),
          ("The phase difference at B is", [
              ("π/2", True, "(2π/λ) × λ/4."),
              ("π/4", False, "φ = 2π × Δ/λ."),
              ("π", False, "That's for λ/2."),
              ("2π", False, "That's for λ."),
          ]),
          ("The intensity at B is", [
              ("2I₀", True, "4I₀cos²(π/4)."),
              ("4I₀", False, "That's for φ = 0."),
              ("I₀", False, "cos²45° = ½."),
              ("0", False, "That's for φ = π."),
          ]),
          ("The intensity at C is", [
              ("0", True, "φ = π: destructive."),
              ("2I₀", False, "Path difference λ/2 gives complete cancellation."),
              ("4I₀", False, "That's constructive."),
              ("I₀", False, "Equal amplitudes cancel fully."),
          ])]),
    CASE(PO, "case-three", "average",
         "Unpolarised light of intensity 64 units falls on polaroid P₁. Behind it is P₂ with its pass axis at 30° to P₁'s, and behind that P₃ at 90° to P₁'s.",
         [("The intensity after P₁ is", [
              ("32 units", True, "Half of unpolarised light."),
              ("64 units", False, "A polaroid halves unpolarised light."),
              ("48 units", False, "cos² applies only to polarised light."),
              ("16 units", False, "Just halve it."),
          ]),
          ("After P₂ it is", [
              ("24 units", True, "32 × cos²30° = 32 × 3/4."),
              ("16 units", False, "cos²30° = 3/4, not 1/2."),
              ("8 units", False, "That uses cos²60°."),
              ("32 units", False, "P₂ is at 30° to P₁."),
          ]),
          ("P₃ is at 60° to P₂, so after P₃ the intensity is", [
              ("6 units", True, "24 × cos²60° = 24 × 1/4."),
              ("0", False, "P₃ is crossed with P₁, but P₂ between them changes the polarisation."),
              ("12 units", False, "cos²60° = 1/4."),
              ("18 units", False, "That's cos²30°."),
          ]),
          ("If P₂ were removed, the intensity after P₃ would be", [
              ("0", True, "P₁ and P₃ are crossed."),
              ("6 units", False, "Without P₂, P₃ is crossed with P₁."),
              ("16 units", False, "Crossed polaroids pass nothing."),
              ("32 units", False, "cos²90° = 0."),
          ])]),
    CASE(YE, "case-two-colours", "average",
         "A double-slit apparatus (d = 0.40 mm, D = 1.0 m) is lit with a mixture of red light (650 nm) and green light (520 nm).",
         [("The fringe width for red light is about", [
              ("1.6 mm", True, "650 × 10⁻⁹ × 1.0/0.4 × 10⁻³ = 1.625 mm."),
              ("1.3 mm", False, "That's green."),
              ("0.16 mm", False, "Check the powers of ten."),
              ("16 mm", False, "Check the powers of ten."),
          ]),
          ("The fringe width for green light is", [
              ("1.3 mm", True, "520 × 10⁻⁹/0.4 × 10⁻³."),
              ("1.6 mm", False, "That's red."),
              ("2.6 mm", False, "Check: 520 × 1/0.4 µm."),
              ("0.52 mm", False, "Divide by d = 0.4 mm."),
          ]),
          ("The nearest point to the centre where bright fringes of both colours coincide is where", [
              ("the 4th red bright fringe meets the 5th green bright fringe", True, "4 × 650 = 5 × 520 = 2600 nm."),
              ("the 1st of each meet", False, "650 ≠ 520."),
              ("the 5th red meets the 4th green", False, "That's 3250 vs 2080."),
              ("they never coincide", False, "They do at n₁λ₁ = n₂λ₂."),
          ]),
          ("That point is at a distance of", [
              ("6.5 mm", True, "4 × 1.625 mm."),
              ("5.2 mm", False, "That's 4 green fringes."),
              ("8.1 mm", False, "That's 5 red fringes."),
              ("2.9 mm", False, "That's one red plus one green width."),
          ])]),
    Q(SL, "slit-full", 5, "average",
      "Explain, by dividing the slit into parts, why minima occur at θ = nλ/a in single-slit diffraction. Why are the secondary maxima much weaker than the central one? Find the angular width of the central maximum for λ = 600 nm and a = 0.30 mm.",
      "At θ = λ/a the path difference between the slit's edges is λ; pairing each point in one half with the point a/2 away in the other half gives path difference λ/2, so the pairs cancel and the intensity is zero.\n"
      "For aθ = nλ the slit can be divided into 2n strips that cancel in pairs, giving minima at θ = nλ/a.\n"
      "At a secondary maximum, such as aθ ≈ 3λ/2, the slit divides into three parts, two of which cancel, leaving only one third contributing; higher maxima leave smaller fractions, so they are much weaker.\n"
      "The central maximum lies between θ = ±λ/a, so its angular width is 2λ/a.\n"
      "Here 2λ/a = 2 × 600 × 10⁻⁹/(0.30 × 10⁻³) = 4.0 × 10⁻³ rad."),
    Q(FW, "fw-full", 5, "average",
      "Derive the fringe width in Young's experiment. How does it change if (a) the screen is moved away, (b) the apparatus is put in water, (c) the slits are moved closer? Calculate it for λ = 600 nm, d = 0.2 mm, D = 1 m.",
      "The path difference at x from the centre is xd/D, so bright fringes lie at x_n = nλD/d.\n"
      "The fringe width is β = x_{n+1} − x_n = λD/d.\n"
      "(a) Moving the screen away increases D, so β increases; (b) in water the wavelength becomes λ/n, so β becomes β/n.\n"
      "(c) Moving the slits closer reduces d, so β increases.\n"
      "Here β = 600 × 10⁻⁹ × 1/(0.2 × 10⁻³) = 3 × 10⁻³ m = 3 mm."),
    Q(HP, "hp-full", 5, "average",
      "State Huygens principle. Use it to show (a) how a plane wavefront travels in a uniform medium, (b) why a wavefront bends away from the normal when it enters a rarer medium, and (c) when no refracted wave is possible.",
      "Huygens principle: every point of a wavefront is a source of secondary wavelets travelling forward at the wave's speed, and the new wavefront is their forward envelope.\n"
      "(a) Wavelets of radius vτ from all points of a plane wavefront have a common tangent plane parallel to it, vτ ahead, so the plane wavefront moves forward unchanged.\n"
      "(b) Entering a rarer medium (v₂ > v₁), the wavelet in the second medium grows faster than the incident wavefront moves along the surface, so the refracted wavefront makes a larger angle: sin r = (v₂/v₁) sin i > sin i.\n"
      "So the ray bends away from the normal.\n"
      "(c) If sin i > v₁/v₂, sin r would exceed 1, so no tangent can be drawn and there is no refracted wave: total internal reflection, with sin i_c = v₁/v₂ = n₂/n₁."),
    Q(PO, "malus-full", 5, "average",
      "Derive Malus's law. Unpolarised light of intensity I₀ passes through two polaroids with pass axes at 30°; find the emerging intensity. What happens if a third polaroid crossed with the first is added after them?",
      "Let polarised light of amplitude E₀ fall on a polaroid whose pass axis makes angle θ with the field.\n"
      "Only the component E₀cos θ along the pass axis is transmitted, and intensity ∝ amplitude², so I = I₀cos²θ.\n"
      "After the first polaroid the unpolarised light is halved to I₀/2; after the second, I = (I₀/2)cos²30° = (I₀/2)(3/4) = 3I₀/8.\n"
      "The third polaroid is crossed with the first, so it is at 60° to the second.\n"
      "So the final intensity is (3I₀/8)cos²60° = 3I₀/32."),

    # ===================== DIFFICULT =====================
    M(CS, "unequal-max", 1, "difficult", "Two coherent waves of intensities I and 4I interfere. The maximum intensity is", [
        ("9I", True, "(√I + √4I)² = (1 + 2)²I."),
        ("5I", False, "That's for incoherent addition."),
        ("4I", False, "Add amplitudes, then square."),
        ("16I", False, "(1 + 2)² = 9."),
    ]),
    M(YE, "coincide", 1, "difficult", "In Young's experiment, the 3rd bright fringe for an unknown wavelength coincides with the 4th bright fringe for 450 nm. The unknown wavelength is", [
        ("600 nm", True, "3λ = 4 × 450."),
        ("338 nm", False, "Solve 3λ = 4 × 450."),
        ("450 nm", False, "Different orders: the wavelength differs."),
        ("525 nm", False, "3λ = 1800 nm."),
    ]),
    M(SL, "thirty", 1, "difficult", "Light of 550 nm falls on a slit 1.1 µm wide. The first minimum is at", [
        ("30°", True, "sin θ = 550/1100 = 0.5."),
        ("60°", False, "sin θ = 0.5 gives 30°."),
        ("0.5°", False, "That's sin θ, not θ."),
        ("90°", False, "That would need a = λ."),
    ]),
    M(PO, "maxima", 1, "difficult", "Polarised light falls on a polaroid that is rotated through 360°. The number of times the transmitted intensity is maximum is", [
        ("2", True, "At 0° and 180°."),
        ("1", False, "cos²θ = 1 at 0° and 180°."),
        ("4", False, "Two maxima and two zeros."),
        ("0", False, "It peaks when the axes are parallel."),
    ]),
    AR(SL, "ar-sound-diff", "difficult",
       "Diffraction of sound is noticed more often in daily life than diffraction of light.",
       "The wavelength of sound is comparable to the size of everyday openings and obstacles.", 0, [
        "Correct. Sound bends round doors; light's tiny wavelength makes its diffraction hard to notice.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(CS, "ar-transverse", "difficult",
       "Energy is conserved in the interference of light.",
       "Light is a transverse wave.", 1, [
        "Both are true, but transverse nature doesn't explain energy conservation (energy is redistributed between fringes).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(FW, "ar-equal", "difficult",
       "In Young's experiment, all the fringes are of equal width.",
       "The fringe width depends on the order n of the fringe.", 2, [
        "R is false: β = λD/d doesn't depend on n.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(HL, "ar-change", "difficult",
       "The frequency of light changes when it passes from air into glass.",
       "The wavelength of light is the same in all media.", 3, [
        "A is false: frequency is unchanged.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: frequency stays the same, and the wavelength changes.",
    ]),
    Q(HL, "water-glass", 2, "difficult", "Find the ratio of the speed of light in water (n = 4/3) to that in glass (n = 3/2).",
      "v = c/n, so v_water/v_glass = n_glass/n_water.\n"
      "v_water/v_glass = (3/2)/(4/3) = 9/8."),
    Q(YE, "narrow-close", 2, "difficult", "Why must the slits in Young's experiment be narrow and close together?",
      "Narrow slits make each act as a point-like source and spread (diffract) light widely, so the light from the two slits overlaps over a large region.\n"
      "Close slits (small d) give a fringe width β = λD/d large enough to see."),
    Q(SL, "ten-fringes", 2, "difficult", "In a double-slit experiment the slits are 1.0 mm apart. What should the width of each slit be so that 10 interference fringes fit within the central maximum of the single-slit pattern?",
      "The central maximum's width is 2λD/a and each fringe is λD/d wide, so 2λD/a = 10λD/d.\n"
      "So a = d/5 = 0.20 mm."),
    Q(PO, "thirty-sixty", 2, "difficult", "Unpolarised light of intensity I₀ passes through three polaroids; the second is at 30° to the first and the third at 60° to the second. Find the final intensity.",
      "After the first polaroid I₀/2, and after the second (I₀/2)cos²30° = 3I₀/8.\n"
      "After the third, (3I₀/8)cos²60° = 3I₀/32."),
    Q(CS, "lambda-third", 3, "difficult", "Two coherent waves, each of intensity I₀, reach a point with a path difference of λ/3. Find the phase difference and the resultant intensity.",
      "The phase difference is φ = (2π/λ) × (λ/3) = 2π/3.\n"
      "The intensity is I = 4I₀cos²(φ/2) = 4I₀cos²(π/3).\n"
      "Since cos(π/3) = 1/2, I = 4I₀ × 1/4 = I₀."),
    Q(FW, "angular", 3, "difficult", "In Young's experiment with light of 500 nm, the angular width of a fringe is 0.10°. Find the slit separation. What would the angular width be in water (n = 4/3)?",
      "The angular width is θ = λ/d, with θ = 0.10° = 1.745 × 10⁻³ rad.\n"
      "So d = λ/θ = 500 × 10⁻⁹/1.745 × 10⁻³ ≈ 2.9 × 10⁻⁴ m (0.29 mm).\n"
      "In water the wavelength is λ/n, so the angular width becomes 0.10° × 3/4 = 0.075°."),
    Q(HL, "tir-huygens", 3, "difficult", "Using Huygens' construction, explain total internal reflection when light goes from glass into air.",
      "In air the wavelet from the first point of contact grows faster (v₂ > v₁) than the incident wavefront sweeps along the surface.\n"
      "As the angle of incidence increases, the wavelet's radius v₂τ approaches the distance AC along the surface, so the refracted wavefront tilts towards the surface (sin r = v₂ sin i/v₁).\n"
      "When sin i > v₁/v₂ the wavelet is larger than AC, no tangent from C can touch it, so no refracted wavefront exists and all the light is reflected."),
    Q(YE, "changes", 3, "difficult", "What happens to the fringes in Young's experiment if (a) the source slit is made much wider, (b) monochromatic light is replaced by white light, (c) the separation of the two slits is increased?",
      "(a) With a much wider source slit, the two slits are no longer lit coherently, so the fringes become less sharp and eventually disappear.\n"
      "(b) With white light, the central fringe is white, a few coloured fringes appear on either side, and then the screen looks uniformly white.\n"
      "(c) Increasing the slit separation reduces the fringe width (β = λD/d), so the fringes come closer together."),
    CASE(YE, "case-intensity-x", "difficult",
         "In Young's experiment each slit alone gives intensity I₀ on the screen. The fringe width is β. Consider points at distances 0, β/4, β/2 and β from the central fringe.",
         [("At x = β/4, the phase difference is", [
              ("π/2", True, "x = β/4 gives a path difference of λ/4."),
              ("π/4", False, "Path difference λ/4 gives φ = π/2."),
              ("π", False, "That's at β/2."),
              ("2π", False, "That's at β."),
          ]),
          ("The intensity at x = β/4 is", [
              ("2I₀", True, "4I₀cos²(π/4)."),
              ("I₀", False, "cos²45° = ½: 4I₀ × ½."),
              ("4I₀", False, "That's at the bright fringes."),
              ("0", False, "That's at β/2."),
          ]),
          ("At x = β/2 the intensity is", [
              ("0", True, "Half a fringe width from the centre: the first dark fringe."),
              ("4I₀", False, "β/2 is a dark fringe."),
              ("2I₀", False, "Path difference λ/2: cancellation."),
              ("I₀", False, "It's completely dark."),
          ]),
          ("The average intensity over the screen is", [
              ("2I₀", True, "Energy is conserved: I₀ + I₀."),
              ("4I₀", False, "That's the maximum."),
              ("I₀", False, "Two sources each give I₀."),
              ("0", False, "Light isn't destroyed."),
          ])]),
    CASE(SL, "case-diffraction", "difficult",
         "A laser of wavelength 630 nm shines on a slit of width 0.21 mm. The diffraction pattern falls on a wall 3.0 m away.",
         [("The first minimum is at an angle of", [
              ("3.0 × 10⁻³ rad", True, "λ/a = 630 × 10⁻⁹/0.21 × 10⁻³."),
              ("3.0 × 10⁻⁶ rad", False, "Check the powers of ten."),
              ("0.30 rad", False, "Check the powers of ten."),
              ("1.5 × 10⁻³ rad", False, "That's half of λ/a."),
          ]),
          ("The width of the central maximum on the wall is", [
              ("18 mm", True, "2 × 3.0 × 10⁻³ × 3.0 m."),
              ("9 mm", False, "That's from the centre to one minimum."),
              ("6 mm", False, "Multiply by D = 3 m."),
              ("36 mm", False, "2λD/a = 18 mm."),
          ]),
          ("The second minimum is from the centre at", [
              ("18 mm", True, "2λD/a = 2 × 9 mm."),
              ("27 mm", False, "n = 2: 2 × 9 mm."),
              ("9 mm", False, "That's the first."),
              ("36 mm", False, "n = 2 gives 18 mm."),
          ]),
          ("If the slit were twice as wide, the central maximum would be", [
              ("9 mm wide", True, "Width ∝ 1/a."),
              ("36 mm wide", False, "Wider slit, narrower pattern."),
              ("18 mm wide", False, "It depends on a."),
              ("4.5 mm wide", False, "Halving, not quartering."),
          ])]),
    CASE(PO, "case-lcd", "difficult",
         "An LCD screen sends out light polarised vertically. In 3D cinemas, the left and right images are projected with polarisations at right angles, and each lens of the viewers' glasses has its pass axis matched to one image.",
         [("Looking at the LCD through a polaroid with its pass axis horizontal, you see", [
              ("almost no light", True, "Crossed: cos²90° = 0."),
              ("full brightness", False, "Horizontal pass axis blocks vertical light."),
              ("half brightness", False, "That's for unpolarised light."),
              ("a coloured image", False, "The light is blocked."),
          ]),
          ("With the pass axis at 45°, the fraction transmitted is", [
              ("1/2", True, "cos²45°."),
              ("1/4", False, "cos 45° squared is 1/2."),
              ("0.71", False, "That's cos 45°: square it."),
              ("1", False, "Only parallel axes transmit everything."),
          ]),
          ("Each eye in the 3D cinema sees only its own image because", [
              ("the other image's polarisation is perpendicular to that lens's pass axis", True, "It's blocked: cos²90° = 0."),
              ("the lenses are coloured", False, "These glasses use polarisation."),
              ("each image is projected at a different time", False, "These use polarisation."),
              ("the lenses magnify differently", False, "It's about polarisation."),
          ]),
          ("This technology works because light is", [
              ("transverse", True, "Only transverse waves can be polarised."),
              ("longitudinal", False, "Longitudinal waves can't be polarised."),
              ("coherent", False, "Coherence isn't needed for polarisation."),
              ("monochromatic", False, "White light can be polarised."),
          ])]),
    CASE(HL, "case-construction", "difficult",
         "In Huygens' construction for refraction, a plane wavefront AB meets a boundary at A. In time τ, point B moves to C on the boundary (BC = v₁τ), while the wavelet from A grows to radius AE = v₂τ in the second medium. Here BC = 6.0 cm and AE = 4.5 cm, with AC = 10 cm.",
         [("sin i equals", [
              ("0.60", True, "BC/AC."),
              ("0.45", False, "That's AE/AC = sin r."),
              ("0.75", False, "That's AE/BC."),
              ("1.33", False, "That's BC/AE."),
          ]),
          ("sin r equals", [
              ("0.45", True, "AE/AC."),
              ("0.60", False, "That's sin i."),
              ("0.75", False, "That's the ratio of speeds."),
              ("4.5", False, "Divide by AC."),
          ]),
          ("The refractive index of the second medium relative to the first is", [
              ("4/3", True, "sin i/sin r = 0.60/0.45 = v₁/v₂."),
              ("3/4", False, "Invert: 0.60/0.45."),
              ("1.5", False, "Check: 6.0/4.5."),
              ("1", False, "The speeds differ."),
          ]),
          ("The second medium is", [
              ("optically denser: the wave slows down", True, "v₂ < v₁."),
              ("optically rarer", False, "AE < BC, so v₂ < v₁."),
              ("identical to the first", False, "The speeds differ."),
              ("a vacuum", False, "The wave is slower there."),
          ])]),
    Q(YE, "young-full-d", 5, "difficult",
      "Derive the positions of bright and dark fringes in Young's experiment. Light containing 600 nm and 450 nm is used with d = 0.30 mm and D = 1.5 m: find the fringe widths and the least distance from the centre where bright fringes of both coincide.",
      "For a point at x from the centre, S₂P² − S₁P² = 2xd and S₂P + S₁P ≈ 2D, so the path difference is xd/D.\n"
      "Bright fringes are at x = nλD/d and dark fringes at x = (n + ½)λD/d.\n"
      "For 600 nm, β = 600 × 10⁻⁹ × 1.5/(0.30 × 10⁻³) = 3.0 mm; for 450 nm, β = 2.25 mm.\n"
      "Bright fringes coincide when n₁ × 600 = n₂ × 450, first at n₁ = 3 and n₂ = 4.\n"
      "That point is at 3 × 3.0 mm = 9.0 mm from the centre."),
    Q(SL, "slit-full-d", 5, "difficult",
      "Describe the single-slit diffraction pattern and explain its main features. For λ = 500 nm and a slit 0.25 mm wide with a screen 2.0 m away, find the width of the central maximum and the position of the second minimum.",
      "The pattern has a bright central maximum with weaker secondary maxima and minima on either side.\n"
      "Minima occur at aθ = nλ, where the slit can be divided into 2n strips that cancel in pairs; the central maximum lies between θ = ±λ/a, so it is twice as wide as the others.\n"
      "Secondary maxima, near θ = (n + ½)λ/a, are weak because only a fraction of the slit is left uncancelled.\n"
      "The width of the central maximum is 2λD/a = 2 × 500 × 10⁻⁹ × 2.0/(0.25 × 10⁻³) = 8.0 mm.\n"
      "The second minimum is at x = 2λD/a = 8.0 mm from the centre."),
    Q(CS, "cs-full-d", 5, "difficult",
      "Derive the maximum and minimum intensities when two coherent waves of amplitudes a₁ and a₂ interfere. Two sources give intensities in the ratio 25 : 9: find I_max/I_min. Why are equal amplitudes preferred?",
      "With y₁ = a₁cos ωt and y₂ = a₂cos(ωt + φ), the resultant amplitude A satisfies A² = a₁² + a₂² + 2a₁a₂cos φ.\n"
      "The maximum (φ = 0, 2π, …) is I_max ∝ (a₁ + a₂)², and the minimum (φ = π, 3π, …) is I_min ∝ (a₁ − a₂)².\n"
      "For intensities 25 : 9 the amplitudes are 5 : 3, so I_max/I_min = (5 + 3)²/(5 − 3)² = 64/4 = 16.\n"
      "If the amplitudes are equal, I_min = 0, so the dark fringes are completely dark.\n"
      "This gives the best contrast, which is why equal amplitudes are preferred."),
    Q(PO, "pol-full-d", 5, "difficult",
      "Explain how polarisation shows that light is transverse. Unpolarised light of intensity 80 units passes through polaroid A and then polaroid B at 30° to A. Find the intensity after each. Through what further angle must B be turned for the light to be cut off?",
      "Unpolarised light through one polaroid becomes polarised, and a second polaroid transmits a varying amount as it is rotated, none when crossed; this is only possible if the vibrations are perpendicular to the direction of travel, so light is transverse.\n"
      "After A the intensity is half, 80/2 = 40 units.\n"
      "After B, I = 40 cos²30° = 40 × 3/4 = 30 units.\n"
      "The light is cut off when the angle between A and B is 90°.\n"
      "So B must be turned through a further 60°."),
]

from figs12p import apply
apply("wave-optics", QS)
build("physics-12", "wave-optics", QS)
