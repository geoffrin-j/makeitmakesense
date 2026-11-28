"""Class 12 Physics, Chapter 12 Atoms: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/atoms.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

AS, NM, SP, BM = "alpha-scattering", "nuclear-model", "atomic-spectra", "bohr-model"
EL, LS, BD = "energy-levels", "line-spectra", "bohr-de-broglie"


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def E(n): return -13.6 / n ** 2


def check():
    k, e = 9e9, 1.6e-19
    d = lambda Z, MeV: k * 2 * Z * e * e / (MeV * 1e6 * e)
    assert near(d(79, 5.5), 4.14e-14) and near(d(79, 7.7), 2.95e-14) and near(d(79, 11), 2.07e-14)
    assert near(E(2), -3.4) and near(E(3), -1.511) and near(E(4), -0.85) and near(E(5), -0.544)
    lam = lambda a, b: 1240 / (E(a) - E(b))
    assert near(lam(3, 2), 656) and near(lam(4, 2), 486) and near(lam(2, 1), 122) and near(lam(3, 1), 102.6)
    assert near(1240 / 3.4, 365) and near(lam(5, 3), 1282) and near(1240 / 13.6, 91.2)
    assert near(9 * 0.53, 4.77) and near(4 * 0.53, 2.12) and near(2.2e6 / 3, 7.3e5)
    assert near((E(2) - E(1)) / (E(3) - E(2)), 5.4)
    assert near(2 * math.pi * 4 * 5.3e-11 / 2, 6.66e-10)          # n = 2: λ = 2πr₂/2
    assert near(12.75, E(4) - E(1), 0.002)
    assert 5 * 4 // 2 == 10


check()

QS = [
    # ===================== EASY =====================
    M(AS, "empty", 1, "easy", "In the alpha-scattering experiment, most alpha particles passed straight through the gold foil. This shows that", [
        ("most of the atom is empty space", True, "Nothing in their path deflected them."),
        ("the nucleus is very large", False, "It's tiny: most particles miss it."),
        ("atoms are solid spheres", False, "Then particles couldn't pass through."),
        ("alpha particles are uncharged", False, "They carry +2e."),
    ]),
    M(EL, "ground", 1, "easy", "The energy of the electron in the ground state of hydrogen is", [
        ("−13.6 eV", True, "E₁ = −13.6/1²."),
        ("+13.6 eV", False, "A bound electron has negative energy."),
        ("−3.4 eV", False, "That's n = 2."),
        ("0 eV", False, "That's a free electron."),
    ]),
    M(BM, "radius-n2", 1, "easy", "In Bohr's model, the radius of the nth orbit is proportional to", [
        ("n²", True, "r_n = n²a₀."),
        ("n", False, "It grows as n²."),
        ("1/n", False, "Higher orbits are larger."),
        ("1/n²", False, "That's how |E| varies."),
    ]),
    AR(AS, "ar-nucleus", "easy",
       "A few alpha particles are deflected through large angles by a gold foil.",
       "The positive charge and most of the mass of an atom are concentrated in a tiny nucleus.", 0, [
        "Correct. Only a concentrated charge can push hard enough.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(SP, "ar-continuous", "easy",
       "Hydrogen gas in a discharge tube emits a line spectrum.",
       "Hydrogen atoms emit light of all wavelengths.", 2, [
        "R is false: only certain wavelengths are emitted.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(BM, "ar-classical", "easy",
       "According to Bohr, an electron in a stationary orbit radiates energy continuously.",
       "According to Bohr, the angular momentum of the electron can have any value.", 3, [
        "A is false: stationary orbits don't radiate.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: stationary orbits don't radiate, and L = nh/2π is quantised.",
    ]),
    Q(AS, "conclusions", 2, "easy", "Give two observations of the alpha-scattering experiment and the conclusion drawn from each.",
      "Most alpha particles passed straight through the foil, which shows that most of the atom is empty space.\n"
      "A very few were deflected through more than 90°, which shows that the positive charge and mass are concentrated in a tiny nucleus."),
    Q(SP, "emission-absorption", 2, "easy", "Distinguish between an emission line spectrum and an absorption line spectrum.",
      "An emission line spectrum consists of bright lines of particular wavelengths on a dark background, given by an excited gas at low pressure.\n"
      "An absorption spectrum consists of dark lines on a continuous spectrum, at the same wavelengths, when white light passes through the gas."),
    Q(EL, "excite-12", 2, "easy", "How much energy is needed to excite a hydrogen atom from the ground state to n = 3?",
      "E₁ = −13.6 eV and E₃ = −13.6/9 = −1.51 eV.\n"
      "So the energy needed is E₃ − E₁ = −1.51 + 13.6 = 12.09 eV."),
    Q(BM, "postulates", 3, "easy", "State the three postulates of Bohr's model of the hydrogen atom.",
      "An electron revolves round the nucleus only in certain stable orbits (stationary states) without radiating energy.\n"
      "In these orbits its angular momentum is an integral multiple of h/2π: mvr = nh/2π.\n"
      "When it jumps from a higher orbit to a lower one, it emits a photon of energy hν = E_i − E_f."),
    Q(LS, "red-line", 3, "easy", "Find the energy and wavelength of the photon emitted when the electron in hydrogen jumps from n = 3 to n = 2. In which region does it lie? ($hc = 1240$ eV nm)",
      "E₃ = −1.51 eV and E₂ = −3.40 eV, so the photon energy is 3.40 − 1.51 = 1.89 eV.\n"
      "The wavelength is λ = 1240/1.89 ≈ 656 nm.\n"
      "This lies in the visible region (red)."),
    Q(NM, "closest", 3, "easy", "Derive the distance of closest approach of an alpha particle of kinetic energy K to a nucleus of charge Ze.",
      "In a head-on approach the alpha particle stops momentarily at the distance of closest approach d.\n"
      "All its kinetic energy is then electrostatic potential energy: K = (1/4πε₀)(2e)(Ze)/d.\n"
      "So d = 2Ze²/(4πε₀K)."),
    CASE(AS, "case-geiger", "easy",
         "Geiger and Marsden directed 5.5 MeV alpha particles at a gold foil 2.1 × 10⁻⁷ m thick. A detector counted the scattered particles at different angles. About 1 in 8000 was deflected by more than 90°.",
         [("The alpha particles carry a charge of", [
              ("+2e", True, "They are helium nuclei."),
              ("−e", False, "They are positive."),
              ("+e", False, "Two protons: +2e."),
              ("0", False, "They are charged."),
          ]),
          ("The large-angle scattering is caused by", [
              ("repulsion from the tiny positive nucleus", True, "Concentrated charge gives a strong force."),
              ("collisions with electrons", False, "Electrons are far too light."),
              ("attraction by the nucleus", False, "Both are positive: repulsion."),
              ("gravity", False, "Gravity is negligible here."),
          ]),
          ("A very thin foil was used so that", [
              ("each alpha particle is scattered by at most one nucleus", True, "Single scattering."),
              ("alpha particles are absorbed", False, "They must pass through."),
              ("the foil stays cool", False, "It's about single scattering."),
              ("electrons are removed", False, "The foil keeps its electrons."),
          ]),
          ("The experiment ruled out", [
              ("Thomson's 'plum pudding' model", True, "Spread-out charge can't turn particles back."),
              ("the existence of electrons", False, "Electrons exist."),
              ("the nuclear model", False, "It supported it."),
              ("Bohr's model", False, "Bohr's model came later and built on it."),
          ])]),
    CASE(EL, "case-levels", "easy",
         "The energy levels of hydrogen are E_n = −13.6/n² eV. At room temperature almost all hydrogen atoms are in the ground state.",
         [("E₂ is", [
              ("−3.40 eV", True, "−13.6/4."),
              ("−6.8 eV", False, "Divide by n² = 4."),
              ("−1.51 eV", False, "That's n = 3."),
              ("+3.40 eV", False, "Bound states are negative."),
          ]),
          ("The ionisation energy from the ground state is", [
              ("13.6 eV", True, "From −13.6 eV to 0."),
              ("10.2 eV", False, "That's excitation to n = 2."),
              ("3.4 eV", False, "That's ionisation from n = 2."),
              ("27.2 eV", False, "That's the size of the potential energy."),
          ]),
          ("To raise an atom from n = 1 to n = 2 needs", [
              ("10.2 eV", True, "−3.40 + 13.6."),
              ("3.4 eV", False, "Subtract the energies."),
              ("13.6 eV", False, "That frees the electron."),
              ("6.8 eV", False, "E₂ − E₁ = 10.2 eV."),
          ]),
          ("As n increases, the levels", [
              ("get closer together", True, "E ∝ −1/n²."),
              ("get further apart", False, "The gaps shrink."),
              ("are equally spaced", False, "They crowd together towards 0."),
              ("become positive", False, "All bound levels are negative."),
          ])]),
    CASE(SP, "case-stars", "easy",
         "Light from a star passes through the cooler gases of its outer layers before reaching Earth. A spectrometer shows a continuous spectrum crossed by dark lines. Some of these lines match the bright emission lines of hydrogen measured in the lab.",
         [("The dark lines form", [
              ("an absorption spectrum", True, "Gas absorbs particular wavelengths."),
              ("an emission spectrum", False, "Emission lines are bright."),
              ("a continuous spectrum", False, "They're gaps in it."),
              ("a diffraction pattern", False, "They're absorption lines."),
          ]),
          ("The matching lines show that the star contains", [
              ("hydrogen", True, "Each element has unique lines."),
              ("no hydrogen", False, "Matching lines prove it's there."),
              ("only hydrogen", False, "Other lines show other elements."),
              ("helium only", False, "These match hydrogen."),
          ]),
          ("Absorption lines appear at the same wavelengths as emission lines because", [
              ("the same energy level differences are involved", True, "hν = E_i − E_f either way."),
              ("the gas is hot", False, "It's about level differences."),
              ("the star is moving", False, "It's about level differences."),
              ("light slows down in gas", False, "It's about level differences."),
          ]),
          ("Line spectra are given by", [
              ("isolated atoms in a gas at low pressure", True, "Hot solids give continuous spectra."),
              ("hot solids", False, "They give continuous spectra."),
              ("liquids", False, "They give continuous spectra."),
              ("all sources equally", False, "Only isolated atoms give lines."),
          ])]),
    Q(BM, "derive-r", 5, "easy",
      "Using Bohr's postulates, derive expressions for the radius of the nth orbit and the speed of the electron in it for hydrogen. Show that r ∝ n² and v ∝ 1/n.",
      "The Coulomb force provides the centripetal force: mv²/r = e²/(4πε₀r²), so mv²r = e²/(4πε₀).\n"
      "Bohr's quantisation condition is mvr = nh/2π.\n"
      "Dividing the first by the second gives v = e²/(2ε₀nh), so v ∝ 1/n.\n"
      "Then r = nh/(2πmv) = n²h²ε₀/(πme²), so r ∝ n².\n"
      "For n = 1 the Bohr radius is a₀ ≈ 5.3 × 10⁻¹¹ m and v₁ ≈ 2.2 × 10⁶ m/s."),
    Q(EL, "derive-e", 5, "easy",
      "Derive the expression for the total energy of the electron in the nth orbit of hydrogen. Find E₁, E₂ and E₃ and explain the meaning of the negative sign.",
      "The Coulomb force provides the centripetal force, so mv² = e²/(4πε₀r) and K = ½mv² = e²/(8πε₀r).\n"
      "The potential energy is U = −e²/(4πε₀r), so E = K + U = −e²/(8πε₀r).\n"
      "Substituting r_n = n²h²ε₀/(πme²) gives E_n = −me⁴/(8ε₀²h²n²) = −13.6/n² eV.\n"
      "So E₁ = −13.6 eV, E₂ = −3.40 eV and E₃ = −1.51 eV.\n"
      "The negative sign means the electron is bound: energy must be supplied to free it (to reach 0 eV)."),
    Q(LS, "spectrum-full", 5, "easy",
      "Explain how Bohr's model accounts for the line spectrum of hydrogen. Find the wavelengths of the photons emitted in the transitions 2 → 1 and 4 → 2, and state their regions. ($hc = 1240$ eV nm)",
      "The electron can only have the energies E_n = −13.6/n² eV.\n"
      "When it jumps from n_i to a lower n_f it emits one photon of energy hν = E_ni − E_nf; only certain energy differences exist, so only certain wavelengths appear, giving lines.\n"
      "For 2 → 1, the photon energy is 13.6 − 3.40 = 10.2 eV, so λ = 1240/10.2 ≈ 122 nm, in the ultraviolet.\n"
      "For 4 → 2, the photon energy is 3.40 − 0.85 = 2.55 eV, so λ = 1240/2.55 ≈ 486 nm, in the visible (blue-green).\n"
      "Absorption lines appear at the same wavelengths when atoms absorb photons and jump up."),

    # ===================== AVERAGE =====================
    M(NM, "double-k", 1, "average", "If the kinetic energy of an alpha particle is doubled, its distance of closest approach to a nucleus", [
        ("halves", True, "d ∝ 1/K."),
        ("doubles", False, "More energy, closer approach."),
        ("is unchanged", False, "d depends on K."),
        ("becomes four times", False, "d ∝ 1/K."),
    ]),
    M(LS, "lines-4", 1, "average", "Hydrogen atoms are excited to n = 4. The number of different spectral lines they can emit is", [
        ("6", True, "4 × 3/2."),
        ("3", False, "That's one atom's route."),
        ("4", False, "Count all pairs of levels."),
        ("10", False, "That's for n = 5."),
    ]),
    M(BD, "fit", 1, "average", "In de Broglie's explanation, the circumference of the nth Bohr orbit contains", [
        ("n de Broglie wavelengths", True, "2πr = nλ."),
        ("n² wavelengths", False, "The radius grows as n², but the count is n."),
        ("half a wavelength", False, "A whole number must fit."),
        ("one wavelength always", False, "Only for n = 1."),
    ]),
    AR(EL, "ar-11ev", "average",
       "A ground-state hydrogen atom does not absorb a photon of energy 11 eV.",
       "A photon is absorbed only if its energy matches the difference between two energy levels (or exceeds the ionisation energy).", 0, [
        "Correct. 11 eV matches no gap from n = 1.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(NM, "ar-radiate", "average",
       "Rutherford's nuclear model cannot explain the stability of atoms.",
       "In Rutherford's model, the nucleus is positively charged.", 1, [
        "Both are true, but the nucleus's charge doesn't explain the instability (accelerating electrons should radiate).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(LS, "ar-visible", "average",
       "Transitions of hydrogen's electron that end on n = 2 produce its visible lines.",
       "Transitions that end on n = 2 involve energies of at least 10.2 eV.", 2, [
        "R is false: jumps to n = 2 involve at most 3.40 eV (10.2 eV is the smallest jump to n = 1).",
        "R is false.",
        "Correct. A is true; R is false: jumps to n = 2 release 1.89–3.40 eV, which is visible light.",
        "A is true.",
    ]),
    Q(BM, "r3", 2, "average", "Find the radius of the third Bohr orbit of hydrogen and the electron's speed in it. ($a_0 = 0.53$ Å, $v_1 = 2.2 \\times 10^6$ m/s)",
      "r₃ = 3² × 0.53 Å = 4.77 Å ≈ 4.8 × 10⁻¹⁰ m.\n"
      "v₃ = v₁/3 = 2.2 × 10⁶/3 ≈ 7.3 × 10⁵ m/s."),
    Q(NM, "flaws", 2, "average", "Give two limitations of Rutherford's nuclear model of the atom.",
      "An orbiting electron is accelerating, so by classical theory it should radiate energy and spiral into the nucleus: the atom would not be stable.\n"
      "As it spiralled in, it would emit a continuous spectrum, but atoms emit line spectra."),
    Q(LS, "series-limit", 2, "average", "Find the shortest wavelength emitted by hydrogen in transitions ending at n = 2. ($hc = 1240$ eV nm)",
      "The shortest wavelength comes from the largest jump, n = ∞ → 2, with energy 0 − (−3.40) = 3.40 eV.\n"
      "So λ = 1240/3.40 ≈ 365 nm, at the edge of the ultraviolet."),
    Q(AS, "impact", 3, "average", "What is the impact parameter? How does the scattering angle depend on it, and why do so few alpha particles rebound?",
      "The impact parameter is the perpendicular distance of an alpha particle's initial velocity from the centre of the nucleus.\n"
      "A smaller impact parameter means a closer approach, a stronger repulsion and a larger scattering angle; a head-on approach (zero impact parameter) sends it straight back.\n"
      "Because the nucleus is tiny, very few alpha particles happen to have very small impact parameters, so very few rebound."),
    Q(BD, "explain", 3, "average", "Use de Broglie's hypothesis to derive Bohr's quantisation condition.",
      "An electron of momentum mv has a de Broglie wavelength λ = h/mv.\n"
      "In a stable orbit its wave must form a standing wave, so a whole number of wavelengths fits round the circumference: 2πr = nλ.\n"
      "So 2πr = nh/mv, which gives mvr = nh/2π, Bohr's condition."),
    Q(EL, "ionise-n2", 3, "average", "Find the energy needed to ionise a hydrogen atom (a) from the ground state, (b) from n = 2, (c) from n = 3.",
      "The ionisation energy from level n is 0 − E_n = 13.6/n² eV.\n"
      "(a) From the ground state it is 13.6 eV, and (b) from n = 2 it is 3.40 eV.\n"
      "(c) From n = 3 it is 1.51 eV."),
    CASE(NM, "case-closest", "average",
         "An alpha particle (charge 2e) of kinetic energy 7.7 MeV moves head-on towards a gold nucleus (Z = 79). Take 1/4πε₀ = 9 × 10⁹ N m² C⁻², e = 1.6 × 10⁻¹⁹ C.",
         [("At closest approach, the alpha particle's kinetic energy is", [
              ("zero", True, "It stops momentarily."),
              ("7.7 MeV", False, "It has all become potential energy."),
              ("3.85 MeV", False, "Head-on, it stops completely."),
              ("negative", False, "Kinetic energy can't be negative."),
          ]),
          ("The distance of closest approach is about", [
              ("3.0 × 10⁻¹⁴ m", True, "9 × 10⁹ × 2 × 79 × e²/(7.7 MeV)."),
              ("3.0 × 10⁻¹⁰ m", False, "That's atomic size."),
              ("1.5 × 10⁻¹⁴ m", False, "Use charge 2e for the alpha."),
              ("4.1 × 10⁻¹⁴ m", False, "That's for 5.5 MeV."),
          ]),
          ("This gives", [
              ("an upper limit on the size of the gold nucleus", True, "The nucleus must be smaller."),
              ("the exact radius of the nucleus", False, "It's an upper limit."),
              ("the radius of the atom", False, "The atom is about 10⁴ times larger."),
              ("the size of the alpha particle", False, "It concerns the nucleus."),
          ]),
          ("With a 11 MeV alpha particle, the closest approach would be", [
              ("smaller (about 2.1 × 10⁻¹⁴ m)", True, "d ∝ 1/K."),
              ("larger", False, "More energy, closer."),
              ("the same", False, "d depends on K."),
              ("zero", False, "It still stops short of the centre."),
          ])]),
    CASE(LS, "case-transitions", "average",
         "Hydrogen atoms in a discharge tube are excited to the n = 3 level. They return to the ground state, either directly or through n = 2. ($hc = 1240$ eV nm)",
         [("The number of different lines emitted is", [
              ("3", True, "3→2, 3→1, 2→1."),
              ("2", False, "Count all pairs: three."),
              ("6", False, "That's for n = 4."),
              ("1", False, "There are several routes."),
          ]),
          ("The 3 → 1 photon has energy", [
              ("12.09 eV", True, "−1.51 + 13.6."),
              ("10.2 eV", False, "That's 2→1."),
              ("1.89 eV", False, "That's 3→2."),
              ("13.6 eV", False, "That's ionisation."),
          ]),
          ("Its wavelength is about", [
              ("103 nm (ultraviolet)", True, "1240/12.09."),
              ("656 nm", False, "That's 3→2."),
              ("122 nm", False, "That's 2→1."),
              ("1240 nm", False, "Divide by 12.09."),
          ]),
          ("The only visible line among them is", [
              ("3 → 2", True, "1.89 eV: 656 nm, red."),
              ("2 → 1", False, "Ultraviolet."),
              ("3 → 1", False, "Ultraviolet."),
              ("none", False, "3→2 is visible."),
          ])]),
    CASE(BM, "case-orbits", "average",
         "In Bohr's model of hydrogen, the radius of the first orbit is a₀ = 0.53 × 10⁻¹⁰ m and the speed of the electron in it is about 2.2 × 10⁶ m/s.",
         [("The radius of the second orbit is", [
              ("2.12 × 10⁻¹⁰ m", True, "4a₀."),
              ("1.06 × 10⁻¹⁰ m", False, "r ∝ n², not n."),
              ("0.13 × 10⁻¹⁰ m", False, "Higher orbits are larger."),
              ("0.53 × 10⁻¹⁰ m", False, "That's the first orbit."),
          ]),
          ("The speed in the second orbit is", [
              ("1.1 × 10⁶ m/s", True, "v ∝ 1/n."),
              ("4.4 × 10⁶ m/s", False, "Outer electrons move slower."),
              ("0.55 × 10⁶ m/s", False, "v ∝ 1/n, not 1/n²."),
              ("2.2 × 10⁶ m/s", False, "It changes with n."),
          ]),
          ("The angular momentum in the second orbit is", [
              ("h/π", True, "2h/2π."),
              ("h/2π", False, "That's n = 1."),
              ("2h", False, "L = nh/2π."),
              ("h/4π", False, "L increases with n."),
          ]),
          ("Compared with the first orbit, the period of revolution in the second is", [
              ("8 times longer", True, "T ∝ n³."),
              ("2 times longer", False, "T = 2πr/v ∝ n²/(1/n)."),
              ("4 times longer", False, "T ∝ n³."),
              ("the same", False, "It depends on n."),
          ])]),
    Q(NM, "orbit-energy", 5, "average",
      "In Rutherford's planetary model of hydrogen, show that the total energy of the electron in an orbit of radius r is −e²/(8πε₀r). What are its kinetic and potential energies? Why does this model fail?",
      "The Coulomb attraction provides the centripetal force: mv²/r = e²/(4πε₀r²), so mv² = e²/(4πε₀r).\n"
      "So the kinetic energy is K = ½mv² = e²/(8πε₀r).\n"
      "The potential energy is U = −e²/(4πε₀r), so the total energy is E = K + U = −e²/(8πε₀r) = −K (and U = 2E).\n"
      "But an orbiting electron is accelerating and, by classical theory, should radiate energy and spiral into the nucleus.\n"
      "So atoms would be unstable and would give continuous spectra, contrary to observation."),
    Q(BD, "standing", 5, "average",
      "Explain de Broglie's interpretation of Bohr's orbits as standing waves. Show that it gives Bohr's quantisation condition. Find the de Broglie wavelength of the electron in the second orbit (r₂ = 2.12 × 10⁻¹⁰ m).",
      "De Broglie proposed that the electron has a wave of wavelength λ = h/mv.\n"
      "In a stable orbit the wave must close on itself as a standing wave, so the circumference holds a whole number of wavelengths: 2πr_n = nλ.\n"
      "Substituting λ = h/mv gives 2πr_n = nh/mv, i.e. mvr_n = nh/2π, which is Bohr's condition.\n"
      "In the second orbit two wavelengths fit round the circumference: λ = 2πr₂/2 = πr₂.\n"
      "So λ = π × 2.12 × 10⁻¹⁰ ≈ 6.7 × 10⁻¹⁰ m."),
    Q(SP, "spectra-full", 5, "average",
      "What are emission and absorption line spectra? How are they produced, why are they called fingerprints of elements, and why could Rutherford's model not explain them?",
      "An emission line spectrum is a set of bright lines of particular wavelengths, produced when a gas at low pressure is excited, for example by an electric discharge.\n"
      "An absorption spectrum is a set of dark lines on a continuous spectrum, produced when white light passes through the gas.\n"
      "The dark lines occur at the same wavelengths as the bright emission lines of that gas.\n"
      "Each element has its own unique set of lines, so a spectrum identifies the element, like a fingerprint.\n"
      "Rutherford's model predicts electrons spiralling inwards with continuously changing frequency, which would give a continuous spectrum, not lines."),

    # ===================== DIFFICULT =====================
    M(EL, "k-to-u", 1, "difficult", "In any Bohr orbit, the ratio of potential energy to kinetic energy of the electron is", [
        ("−2", True, "U = −2K."),
        ("−1", False, "That's E/K."),
        ("2", False, "U is negative."),
        ("−1/2", False, "U = −2K."),
    ]),
    M(LS, "ratio", 1, "difficult", "The ratio of photon energies for the 2 → 1 and 3 → 2 transitions of hydrogen is about", [
        ("5.4", True, "10.2/1.89."),
        ("2", False, "Compute each energy."),
        ("1.5", False, "10.2/1.89 ≈ 5.4."),
        ("0.19", False, "That's inverted."),
    ]),
    M(BD, "lambda-n", 1, "difficult", "The de Broglie wavelength of the electron in the nth Bohr orbit is proportional to", [
        ("n", True, "λ = 2πr_n/n ∝ n."),
        ("n²", False, "Divide the circumference by n."),
        ("1/n", False, "Slower electrons have longer λ."),
        ("independent of n", False, "It grows with n."),
    ]),
    AR(BM, "ar-period", "difficult",
       "The period of revolution of the electron in a Bohr orbit is proportional to n³.",
       "In Bohr's model, r ∝ n² and v ∝ 1/n.", 0, [
        "Correct. T = 2πr/v ∝ n³.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(AS, "ar-electrons", "difficult",
       "Electrons in the gold foil do not cause large-angle scattering of alpha particles.",
       "Gold is a good conductor of electricity.", 1, [
        "Both are true, but conductivity is irrelevant: electrons are far too light to deflect alpha particles much.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(BD, "ar-path", "difficult",
       "In a Bohr orbit, an integral number of de Broglie wavelengths fits round the circumference.",
       "The electron moves along a wavy path round the nucleus.", 2, [
        "R is false: the wave is not a path.",
        "R is false.",
        "Correct. A is true; R is false: the standing wave describes the electron's wave nature, not a wiggly track.",
        "A is true.",
    ]),
    Q(EL, "12-75", 2, "difficult", "A ground-state hydrogen atom absorbs a photon of energy 12.75 eV. To which level is it raised?",
      "After absorption E = −13.6 + 12.75 = −0.85 eV.\n"
      "Since E_n = −13.6/n², n² = 13.6/0.85 = 16, so n = 4."),
    Q(LS, "ir", 2, "difficult", "Find the wavelength of the photon emitted in the 5 → 3 transition of hydrogen and state its region. ($hc = 1240$ eV nm)",
      "The photon energy is E₅ − E₃ = −0.544 + 1.51 ≈ 0.967 eV.\n"
      "So λ = 1240/0.967 ≈ 1280 nm, in the infrared."),
    Q(NM, "eleven", 2, "difficult", "Why does an alpha particle approaching a nucleus with a small impact parameter get deflected more than one with a large impact parameter?",
      "With a small impact parameter the alpha particle passes much closer to the nucleus, where the Coulomb repulsion (∝ 1/r²) is far stronger.\n"
      "The stronger force acting near the nucleus changes its direction more, giving a larger scattering angle."),
    Q(BM, "ten-lines", 3, "difficult", "Hydrogen atoms are excited to n = 5. How many spectral lines can be emitted? Which of these transitions gives the longest wavelength, and which the shortest?",
      "The number of lines is n(n − 1)/2 = 5 × 4/2 = 10.\n"
      "The longest wavelength comes from the smallest energy gap, the 5 → 4 transition.\n"
      "The shortest wavelength comes from the largest gap, the 5 → 1 transition."),
    Q(EL, "levels-explain", 3, "difficult", "Why does the energy needed to ionise a hydrogen atom decrease as the atom is more highly excited? Give the values from n = 1, 2 and 4.",
      "The ionisation energy from level n is 13.6/n² eV, since the electron must be raised from E_n to 0.\n"
      "Higher levels are less tightly bound (less negative energy, larger orbit, weaker attraction), so less energy is needed.\n"
      "From n = 1, 2 and 4 the values are 13.6 eV, 3.40 eV and 0.85 eV."),
    Q(AS, "thomson-rutherford", 3, "difficult", "Compare Thomson's model and Rutherford's nuclear model, and explain which result of the alpha-scattering experiment decided between them.",
      "In Thomson's model the positive charge is spread uniformly through the atom, with electrons embedded in it.\n"
      "In Rutherford's model the positive charge and nearly all the mass are concentrated in a tiny nucleus, with electrons outside it.\n"
      "The deflection of a few alpha particles through more than 90° needs a very strong force from concentrated charge, which only the nuclear model gives."),
    CASE(EL, "case-absorb", "difficult",
         "A beam of photons with energies 10.2 eV, 11.0 eV, 12.09 eV and 14.0 eV passes through hydrogen gas whose atoms are all in the ground state.",
         [("Which photons can raise atoms to n = 2?", [
              ("10.2 eV", True, "Exactly E₂ − E₁."),
              ("11.0 eV", False, "No level lies 11.0 eV above the ground state."),
              ("12.09 eV", False, "That reaches n = 3."),
              ("14.0 eV", False, "That ionises."),
          ]),
          ("The 11.0 eV photons are", [
              ("not absorbed", True, "They match no level difference."),
              ("absorbed, leaving 0.8 eV spare", False, "Photons are absorbed whole only at matching energies."),
              ("used to ionise", False, "Ionisation needs 13.6 eV."),
              ("absorbed to n = 3", False, "That needs 12.09 eV."),
          ]),
          ("The 14.0 eV photons", [
              ("ionise the atoms, giving electrons 0.4 eV of kinetic energy", True, "14.0 − 13.6."),
              ("are not absorbed", False, "Above 13.6 eV, any energy can be absorbed: the free electron takes the rest."),
              ("raise atoms to n = 5", False, "That needs 13.06 eV."),
              ("raise atoms to n = 4", False, "That needs 12.75 eV."),
          ]),
          ("Atoms raised to n = 3 can emit photons of", [
              ("12.09, 10.2 and 1.89 eV", True, "3→1, 2→1, 3→2."),
              ("only 12.09 eV", False, "They can also cascade via n = 2."),
              ("only 1.89 eV", False, "Several routes exist."),
              ("11.0 eV", False, "No such gap."),
          ])]),
    CASE(BM, "case-hydrogenlike", "difficult",
         "For a hydrogen-like ion with nuclear charge Ze and one electron (such as He⁺, Z = 2), Bohr's model gives r_n = n²a₀/Z and E_n = −13.6Z²/n² eV.",
         [("The ground-state energy of He⁺ is", [
              ("−54.4 eV", True, "−13.6 × 4."),
              ("−27.2 eV", False, "Z² = 4, not 2."),
              ("−13.6 eV", False, "That's hydrogen."),
              ("−6.8 eV", False, "Multiply by Z²."),
          ]),
          ("The radius of the first orbit of He⁺ is", [
              ("a₀/2", True, "r ∝ 1/Z."),
              ("2a₀", False, "A larger nuclear charge pulls the electron closer."),
              ("a₀/4", False, "r ∝ 1/Z, not 1/Z²."),
              ("a₀", False, "It depends on Z."),
          ]),
          ("The energy needed to ionise He⁺ from its ground state is", [
              ("54.4 eV", True, "From −54.4 eV to 0."),
              ("13.6 eV", False, "That's hydrogen."),
              ("27.2 eV", False, "−13.6 × Z²."),
              ("40.8 eV", False, "That's the n = 1 → 2 gap."),
          ]),
          ("Bohr's model works for He⁺ but not neutral helium because", [
              ("it applies only to atoms with a single electron", True, "Electron–electron repulsion isn't included."),
              ("helium has no nucleus", False, "It does."),
              ("helium's electrons don't orbit", False, "The model ignores electron interactions."),
              ("He⁺ has no electrons", False, "It has one."),
          ])]),
    CASE(LS, "case-visible", "difficult",
         "The four visible lines of hydrogen have wavelengths 656 nm, 486 nm, 434 nm and 410 nm. All come from transitions that end on the same level. ($hc = 1240$ eV nm)",
         [("The level they end on is", [
              ("n = 2", True, "Jumps to n = 2 give visible light."),
              ("n = 1", False, "Those give ultraviolet."),
              ("n = 3", False, "Those give infrared."),
              ("n = 4", False, "Those give infrared."),
          ]),
          ("The 656 nm line comes from", [
              ("3 → 2", True, "1.89 eV."),
              ("4 → 2", False, "That's 486 nm."),
              ("6 → 2", False, "That's 410 nm."),
              ("2 → 1", False, "That's ultraviolet."),
          ]),
          ("The 434 nm line comes from", [
              ("5 → 2", True, "E₅ − E₂ = 2.86 eV; 1240/2.86 ≈ 434 nm."),
              ("4 → 2", False, "That's 486 nm."),
              ("3 → 2", False, "That's 656 nm."),
              ("6 → 2", False, "That's 410 nm."),
          ]),
          ("As the upper level increases, these lines get", [
              ("closer together, approaching 365 nm", True, "The levels crowd towards 0 eV."),
              ("further apart", False, "They crowd together."),
              ("longer in wavelength", False, "Higher levels give shorter λ."),
              ("redder", False, "They shift towards violet."),
          ])]),
    Q(EL, "full-d", 5, "difficult",
      "Draw (describe) the energy level diagram of hydrogen for n = 1 to 4 with energies. Explain excitation and ionisation, and find the energy and wavelength of the photon needed to excite an atom from n = 2 to n = 4. ($hc = 1240$ eV nm)",
      "The levels are E₁ = −13.6 eV (ground state), E₂ = −3.40 eV, E₃ = −1.51 eV and E₄ = −0.85 eV, crowding towards 0 eV.\n"
      "Excitation raises the electron to a higher level by supplying exactly the energy difference, by absorbing a photon or by a collision.\n"
      "Ionisation removes the electron completely by raising it to 0 eV; from the ground state this needs 13.6 eV.\n"
      "From n = 2 to n = 4 the photon must supply E₄ − E₂ = −0.85 + 3.40 = 2.55 eV.\n"
      "Its wavelength is 1240/2.55 ≈ 486 nm, in the visible (blue-green)."),
    Q(NM, "closest-full", 5, "difficult",
      "Derive the distance of closest approach of an alpha particle to a nucleus. Calculate it for a 5.5 MeV alpha particle and a gold nucleus (Z = 79), and explain what it tells us about the size of the nucleus. (1/4πε₀ = 9 × 10⁹ N m² C⁻²)",
      "For a head-on approach the alpha particle (charge 2e) stops momentarily at distance d from the nucleus (charge Ze).\n"
      "All its kinetic energy then becomes electrostatic potential energy: K = (1/4πε₀)(2Ze²)/d, so d = 2Ze²/(4πε₀K).\n"
      "With K = 5.5 × 10⁶ × 1.6 × 10⁻¹⁹ J: d = 9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²/(5.5 × 10⁶ × 1.6 × 10⁻¹⁹).\n"
      "So d ≈ 4.1 × 10⁻¹⁴ m.\n"
      "The alpha particle never touches the nucleus, so the nucleus must be smaller than about 10⁻¹⁴ m, about 10⁴ times smaller than the atom."),
    Q(BM, "limits-full", 5, "difficult",
      "Show that Bohr's model gives T ∝ n³ for the period of revolution. State two successes and two limitations of Bohr's model.",
      "In Bohr's model r_n ∝ n² and v_n ∝ 1/n.\n"
      "So the period T = 2πr_n/v_n ∝ n²/(1/n) = n³.\n"
      "Successes: it explains the stability of the hydrogen atom and gives its ionisation energy (13.6 eV) correctly.\n"
      "It also explains hydrogen's line spectrum, with wavelengths that match experiment.\n"
      "Limitations: it applies only to one-electron atoms and ions, not to atoms with more electrons, and it cannot explain the relative intensities of spectral lines."),
]

from figs12p import apply
apply("atoms", QS)
build("physics-12", "atoms", QS)
