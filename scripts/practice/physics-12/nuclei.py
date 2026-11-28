"""Class 12 Physics, Chapter 13 Nuclei: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/nuclei.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

NC, NS, ME, BE = "nucleus-composition", "nuclear-size", "mass-energy", "binding-energy"
NF, RA, FI, FU = "nuclear-force", "radioactivity", "fission", "fusion"
mH, mn, U = 1.007825, 1.008665, 931.5


def near(a, b, tol=0.01): return abs(a - b) <= tol * abs(b)


def check():
    assert near((2 * mH + 2 * mn - 4.002603) * U, 28.3) and near((3 * mH + 4 * mn - 7.016004) * U, 39.24)
    assert near((8 * mH + 8 * mn - 15.994915) * U, 127.6) and near(127.6 / 16, 7.98)
    assert near((mH + mn - 2.014102) * U, 2.22)
    assert near(1.2 * 64 ** (1 / 3), 4.8) and near(1.2 * 125 ** (1 / 3), 6.0) and near((216 / 27) ** (1 / 3), 2)
    assert near(3 * 1.67e-27 / (4 * math.pi * (1.2e-15) ** 3), 2.3e17, 0.02)
    assert near(1e-3 * 9e16, 9e13) and near(0.5e-3 * 9e16 / 3.6e6, 1.25e7)
    assert near(0.9 * 240, 216) and near(200 / U, 0.215, 0.02)
    assert near(1e9 / (200e6 * 1.6e-19), 3.1e19, 0.01)
    assert near(1000 / 235 * 6.02e23 * 3.2e-11, 8.2e13, 0.01)
    assert near(26.7 / 4, 6.7, 0.01) and near(200 / 236, 0.85, 0.01)
    assert near(492 / 56, 8.79) and near(1784 / 238, 7.5)
    assert near(0.0304 * U, 28.3)


check()

QS = [
    # ===================== EASY =====================
    M(NC, "neutrons", 1, "easy", "The number of neutrons in $^{56}_{26}$Fe is", [
        ("30", True, "56 − 26."),
        ("26", False, "That's Z."),
        ("56", False, "That's A."),
        ("82", False, "Subtract Z from A."),
    ]),
    M(NS, "radius", 1, "easy", "The radius of a nucleus is proportional to", [
        ("A^(1/3)", True, "R = R₀A^(1/3)."),
        ("A", False, "Volume ∝ A, so radius ∝ A^(1/3)."),
        ("A²", False, "Radius grows slowly with A."),
        ("1/A", False, "Bigger nuclei are bigger."),
    ]),
    M(RA, "alpha-is", 1, "easy", "An alpha particle is", [
        ("a helium nucleus", True, "Two protons and two neutrons."),
        ("an electron", False, "That's a β⁻ particle."),
        ("a photon", False, "That's γ radiation."),
        ("a neutron", False, "It is ⁴₂He."),
    ]),
    AR(BE, "ar-fe", "easy",
       "Iron-56 is one of the most stable nuclei.",
       "Its binding energy per nucleon is close to the maximum value on the binding energy curve.", 0, [
        "Correct. About 8.8 MeV per nucleon, near the peak.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(NF, "ar-range", "easy",
       "The nuclear force is attractive for all separations of nucleons.",
       "The nuclear force has an infinite range.", 3, [
        "A is false: it becomes repulsive below about 0.8 fm.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: it's repulsive at very short range and dies out beyond a few fm.",
    ]),
    AR(FU, "ar-sun", "easy",
       "The Sun's energy comes from nuclear fusion.",
       "The Sun is made mostly of uranium.", 2, [
        "R is false: the Sun is mostly hydrogen and helium.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    Q(NC, "isotopes-isobars", 2, "easy", "Define isotopes and isobars, giving one example of each.",
      "Isotopes are nuclides with the same atomic number but different mass numbers, for example ³⁵Cl and ³⁷Cl.\n"
      "Isobars are nuclides with the same mass number but different atomic numbers, for example ³H and ³He."),
    Q(ME, "defect", 2, "easy", "What is mass defect? How is it related to binding energy?",
      "The mass defect is the difference between the total mass of the separate nucleons and the mass of the nucleus.\n"
      "Its energy equivalent is the binding energy: E_b = ΔMc², or ΔM (in u) × 931.5 MeV."),
    Q(FI, "define", 2, "easy", "What is nuclear fission? Give one example.",
      "Nuclear fission is the splitting of a heavy nucleus into two middle-mass nuclei, usually triggered by a neutron, with the release of energy and neutrons.\n"
      "For example, ¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + 3 ¹n, releasing about 200 MeV."),
    Q(NS, "density", 3, "easy", "Show that the density of nuclear matter is independent of the mass number, and find its value (R₀ = 1.2 fm, nucleon mass 1.67 × 10⁻²⁷ kg).",
      "The radius is R = R₀A^(1/3), so the volume (4/3)πR₀³A is proportional to A, and the mass is about A × m.\n"
      "The density = Am/((4/3)πR₀³A) = 3m/(4πR₀³), which does not depend on A.\n"
      "Its value is 3 × 1.67 × 10⁻²⁷/(4π × (1.2 × 10⁻¹⁵)³) ≈ 2.3 × 10¹⁷ kg/m³."),
    Q(ME, "he4", 3, "easy", "Find the binding energy of ⁴He and its binding energy per nucleon. (atomic mass 4.002603 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV)",
      "The mass defect is ΔM = 2 × 1.007825 + 2 × 1.008665 − 4.002603 = 0.030377 u.\n"
      "The binding energy is E_b = 0.030377 × 931.5 ≈ 28.3 MeV.\n"
      "The binding energy per nucleon is 28.3/4 ≈ 7.07 MeV."),
    Q(NF, "properties", 3, "easy", "State three properties of the nuclear force.",
      "The nuclear force is much stronger than the Coulomb force between protons.\n"
      "It is short-ranged, acting only over a few femtometres.\n"
      "It is attractive above about 0.8 fm and repulsive below it, and is nearly the same between any two nucleons (charge independent)."),
    CASE(BE, "case-curve", "easy",
         "The graph of binding energy per nucleon against mass number rises steeply for light nuclei, reaches about 8.75 MeV near A = 56, stays near 8 MeV for 30 < A < 170, and falls to about 7.6 MeV for uranium.",
         [("The most tightly bound nuclei are near", [
              ("A = 56", True, "The peak."),
              ("A = 4", False, "Light nuclei are less tightly bound."),
              ("A = 238", False, "Uranium is lower."),
              ("A = 1", False, "A single nucleon has no binding energy."),
          ]),
          ("Energy is released when a heavy nucleus", [
              ("splits into middle-mass nuclei", True, "Fission moves towards the peak."),
              ("absorbs more nucleons", False, "That moves away from the peak."),
              ("stays as it is", False, "No change, no energy."),
              ("fuses with another heavy nucleus", False, "That moves further from the peak."),
          ]),
          ("The flat middle region shows that the nuclear force", [
              ("is short-ranged and saturates", True, "Each nucleon binds only to neighbours."),
              ("is long-ranged", False, "Then E_bn would keep rising."),
              ("is repulsive", False, "It binds the nucleus."),
              ("depends on charge", False, "It's charge independent."),
          ]),
          ("Light nuclei release energy by", [
              ("fusing", True, "They climb towards the peak."),
              ("splitting", False, "That moves away from the peak."),
              ("emitting electrons", False, "That's beta decay."),
              ("absorbing photons", False, "Fusion releases energy."),
          ])]),
    CASE(RA, "case-becquerel", "easy",
         "In 1896 Becquerel found that a uranium compound wrapped in black paper fogged a photographic plate. Later work showed three kinds of radiation from radioactive nuclei: alpha, beta and gamma.",
         [("The radiation came from", [
              ("unstable nuclei decaying", True, "Radioactivity is nuclear."),
              ("sunlight", False, "The paper blocked light."),
              ("electrons in the atoms", False, "It's from the nuclei."),
              ("the photographic plate", False, "The plate detected it."),
          ]),
          ("In alpha decay, the mass number", [
              ("falls by 4", True, "A ⁴He nucleus leaves."),
              ("falls by 2", False, "That's the change in Z."),
              ("is unchanged", False, "That's beta or gamma decay."),
              ("rises by 4", False, "Nucleons leave."),
          ]),
          ("In β⁻ decay, the atomic number", [
              ("rises by 1", True, "A neutron becomes a proton."),
              ("falls by 1", False, "That's β⁺."),
              ("falls by 2", False, "That's alpha."),
              ("is unchanged", False, "That's gamma."),
          ]),
          ("Gamma rays are", [
              ("high-energy photons", True, "From excited nuclei."),
              ("helium nuclei", False, "That's alpha."),
              ("electrons", False, "That's beta."),
              ("neutrons", False, "They're photons."),
          ])]),
    CASE(FI, "case-reactor", "easy",
         "In a nuclear power station, U-235 nuclei absorb slow neutrons and split. Each fission releases about 200 MeV and 2 or 3 neutrons. The rate of fission is kept steady.",
         [("The energy first appears as", [
              ("kinetic energy of the fragments and neutrons", True, "It becomes heat."),
              ("light", False, "Mostly kinetic energy."),
              ("electrical energy", False, "That's produced later by generators."),
              ("chemical energy", False, "It's nuclear."),
          ]),
          ("The released neutrons can", [
              ("cause further fissions", True, "A chain reaction."),
              ("stop all fission", False, "They sustain it."),
              ("turn into protons immediately", False, "They cause more fissions."),
              ("only escape", False, "Some cause further fissions."),
          ]),
          ("Keeping the rate steady distinguishes a reactor from", [
              ("an atom bomb", True, "There the chain reaction is uncontrolled."),
              ("the Sun", False, "The Sun uses fusion."),
              ("a battery", False, "Batteries are chemical."),
              ("an X-ray tube", False, "Not related."),
          ]),
          ("The energy comes from", [
              ("an increase in binding energy per nucleon", True, "Products are more tightly bound."),
              ("destruction of nucleons", False, "Nucleons are conserved."),
              ("burning uranium", False, "It's nuclear, not chemical."),
              ("the neutron's kinetic energy", False, "Slow neutrons carry little energy."),
          ])]),
    Q(ME, "full-mass", 5, "easy",
      "Explain mass–energy equivalence, mass defect and binding energy. Find the binding energy of ¹⁶O (atomic mass 15.994915 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV) and its binding energy per nucleon.",
      "Mass is a form of energy: a mass m is equivalent to energy E = mc², with 1 u ≡ 931.5 MeV.\n"
      "A nucleus is lighter than its separate nucleons; this difference is the mass defect ΔM.\n"
      "The energy equivalent of the mass defect is the binding energy, E_b = ΔMc², the energy needed to separate the nucleus into its nucleons.\n"
      "For ¹⁶O, ΔM = 8 × 1.007825 + 8 × 1.008665 − 15.994915 = 0.137005 u, so E_b = 0.137005 × 931.5 ≈ 127.6 MeV.\n"
      "Its binding energy per nucleon is 127.6/16 ≈ 7.98 MeV."),
    Q(BE, "full-curve", 5, "easy",
      "Describe the binding energy per nucleon curve and explain how it accounts for the energy released in fission and fusion.",
      "The binding energy per nucleon rises steeply for light nuclei, reaches a maximum of about 8.75 MeV near A = 56 and stays near 8 MeV for 30 < A < 170.\n"
      "It falls slowly for heavy nuclei, to about 7.6 MeV for uranium.\n"
      "The flat middle region shows that the nuclear force is short-ranged and saturates.\n"
      "When a heavy nucleus splits into two middle-mass nuclei (fission), the products are more tightly bound, so energy is released (about 200 MeV for uranium).\n"
      "When light nuclei fuse into a heavier one (fusion), the product is more tightly bound, so energy is released too."),
    Q(FU, "full-fusion", 5, "easy",
      "What is nuclear fusion? Why does it need very high temperatures? Explain how fusion powers the Sun and why controlled fusion is hard to achieve.",
      "Nuclear fusion is the joining of light nuclei into a heavier, more tightly bound nucleus, with the release of energy.\n"
      "The nuclei are positively charged and repel each other, so they need very high kinetic energies to overcome this Coulomb barrier and come within range of the nuclear force.\n"
      "Such energies are reached only at extremely high temperatures (thermonuclear fusion).\n"
      "In the Sun's core (about 1.5 × 10⁷ K) the fastest protons fuse, converting hydrogen into helium and releasing energy.\n"
      "On Earth the fuel must be heated to about 10⁸ K, forming a plasma that no material container can hold, so it must be confined in other ways."),

    # ===================== AVERAGE =====================
    M(ME, "u-mev", 1, "average", "The energy equivalent of 1 atomic mass unit is about", [
        ("931.5 MeV", True, "uc²."),
        ("1.6 × 10⁻¹⁹ J", False, "That's 1 eV."),
        ("9 × 10¹⁶ J", False, "That's 1 kg."),
        ("13.6 eV", False, "That's hydrogen's ionisation energy."),
    ]),
    M(NS, "ratio", 1, "average", "The ratio of the radii of ²¹⁶Po and ²⁷Al nuclei is", [
        ("2", True, "(216/27)^(1/3) = 8^(1/3)."),
        ("8", False, "That's the ratio of A; take the cube root."),
        ("4", False, "(8)^(1/3) = 2."),
        ("1", False, "Bigger nuclei are bigger."),
    ]),
    M(FI, "neutrons-x", 1, "average", "In ¹₀n + ²³⁵₉₂U → ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + x ¹₀n, x is", [
        ("2", True, "236 − 234."),
        ("3", False, "Balance the mass numbers."),
        ("1", False, "236 = 140 + 94 + x."),
        ("4", False, "x = 2."),
    ]),
    AR(NC, "ar-chem", "average",
       "Isotopes of an element have the same chemical properties.",
       "Isotopes have different numbers of neutrons.", 1, [
        "Both are true, but neutron number doesn't explain identical chemistry (that's due to the same electrons).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(RA, "ar-beta-a", "average",
       "The mass number of a nucleus does not change in beta decay.",
       "In beta decay, the total number of nucleons stays the same as a neutron turns into a proton (or vice versa).", 0, [
        "Correct. A counts nucleons, which don't change.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(FU, "ar-temp", "average",
       "Fusion needs extremely high temperatures.",
       "Light nuclei attract each other electrically.", 2, [
        "R is false: both are positive and repel.",
        "R is false.",
        "Correct. A is true; R is false: the nuclei repel, which is why high energies are needed.",
        "A is true.",
    ]),
    Q(NS, "r-64", 2, "average", "Find the radius of the nucleus of ⁶⁴Cu and ¹²⁵Te (R₀ = 1.2 fm).",
      "For ⁶⁴Cu, R = 1.2 × 64^(1/3) = 1.2 × 4 = 4.8 fm.\n"
      "For ¹²⁵Te, R = 1.2 × 125^(1/3) = 1.2 × 5 = 6.0 fm."),
    Q(ME, "deuteron", 2, "average", "Find the binding energy of the deuteron (atomic mass 2.014102 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV).",
      "ΔM = 1.007825 + 1.008665 − 2.014102 = 0.002388 u.\n"
      "So E_b = 0.002388 × 931.5 ≈ 2.22 MeV."),
    Q(RA, "decays", 2, "average", "Write the products of (a) alpha decay of ²²⁶₈₈Ra and (b) β⁻ decay of ¹⁴₆C.",
      "(a) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He: A falls by 4 and Z by 2.\n"
      "(b) ¹⁴₆C → ¹⁴₇N + e⁻ (+ antineutrino): A unchanged and Z rises by 1."),
    Q(FI, "estimate", 3, "average", "Estimate the energy released when a nucleus of mass number 240 (E_bn ≈ 7.6 MeV) splits into two nuclei of mass number 120 (E_bn ≈ 8.5 MeV). How much mass is converted?",
      "The binding energy per nucleon increases by 8.5 − 7.6 = 0.9 MeV.\n"
      "For 240 nucleons, the energy released is 240 × 0.9 ≈ 216 MeV (about 200 MeV).\n"
      "The mass converted is about 216/931.5 ≈ 0.23 u."),
    Q(NF, "pe-curve", 3, "average", "Describe the potential energy curve for two nucleons and what it tells us about the nuclear force.",
      "The potential energy has a minimum at a separation of about 0.8 fm.\n"
      "For separations greater than this the force is attractive, falling to zero beyond a few femtometres, so the force is short-ranged.\n"
      "For separations less than 0.8 fm the force is strongly repulsive, which keeps nucleons from collapsing together and gives nuclei a nearly constant density."),
    Q(FU, "compare", 3, "average", "Give three differences between nuclear fission and nuclear fusion.",
      "Fission splits a heavy nucleus into lighter ones, while fusion joins light nuclei into a heavier one.\n"
      "Fission can be started by slow neutrons at ordinary temperatures, while fusion needs extremely high temperatures.\n"
      "Fusion releases more energy per nucleon (hydrogen to helium ≈ 6.7 MeV per nucleon, against ≈ 0.85 MeV for fission), and it leaves far less long-lived radioactive waste."),
    CASE(ME, "case-gram", "average",
         "Imagine converting 1 g of matter entirely into energy (c = 3 × 10⁸ m/s). Compare: a household uses about 3.6 × 10⁶ J (1 kWh) of electricity in an hour of running a heater.",
         [("The energy released is", [
              ("9 × 10¹³ J", True, "10⁻³ × 9 × 10¹⁶."),
              ("9 × 10¹⁶ J", False, "That's 1 kg."),
              ("3 × 10⁵ J", False, "Use c²."),
              ("9 × 10¹⁰ J", False, "Check the powers of ten."),
          ]),
          ("Half a gram would run the heater for about", [
              ("1.25 × 10⁷ hours", True, "4.5 × 10¹³/3.6 × 10⁶."),
              ("1.25 × 10⁴ hours", False, "Check the powers of ten."),
              ("2.5 × 10⁷ hours", False, "That's for 1 g."),
              ("1 hour", False, "Far, far longer."),
          ]),
          ("In practice, fission converts only about", [
              ("0.1% of the mass into energy", True, "About 0.2 u out of 236 u."),
              ("all of the mass", False, "Only the mass defect difference."),
              ("half of the mass", False, "Far less."),
              ("none of the mass", False, "A small fraction is converted."),
          ]),
          ("Mass–energy equivalence also applies to chemical reactions, but there the mass change is", [
              ("far too small to measure", True, "Chemical energies are only eV per atom."),
              ("larger than in nuclear reactions", False, "It's about a million times smaller."),
              ("exactly zero", False, "It's tiny, not zero."),
              ("negative", False, "Mass falls when energy is released, just very slightly."),
          ])]),
    CASE(NS, "case-electrons", "average",
         "Scattering fast electrons from nuclei shows that their radii follow R = R₀A^(1/3) with R₀ ≈ 1.2 fm. A nucleon has a mass of about 1.67 × 10⁻²⁷ kg.",
         [("The radius of ²⁷Al is", [
              ("3.6 fm", True, "1.2 × 3."),
              ("32.4 fm", False, "Take the cube root of 27."),
              ("1.2 fm", False, "Multiply by 27^(1/3)."),
              ("10.8 fm", False, "27^(1/3) = 3."),
          ]),
          ("The density of nuclear matter is about", [
              ("2.3 × 10¹⁷ kg m⁻³", True, "3m/(4πR₀³)."),
              ("2.3 × 10³ kg m⁻³", False, "That's like rock."),
              ("2.3 × 10⁻¹⁷ kg m⁻³", False, "Nuclear matter is extremely dense."),
              ("depends on A", False, "It's the same for all nuclei."),
          ]),
          ("A nucleus with twice the radius of ²⁷Al has A =", [
              ("216", True, "A ∝ R³: 27 × 8."),
              ("54", False, "A ∝ R³."),
              ("108", False, "Cube the factor 2."),
              ("81", False, "27 × 2³ = 216."),
          ]),
          ("Electrons are used rather than alpha particles because", [
              ("they don't feel the nuclear force, so the scattering is purely electric", True, "Cleaner probe."),
              ("they are heavier", False, "They're much lighter."),
              ("they are uncharged", False, "They are charged."),
              ("they are absorbed by nuclei", False, "They scatter."),
          ])]),
    CASE(FU, "case-sun", "average",
         "In the Sun, protons fuse in steps; overall, four protons become one helium-4 nucleus, releasing about 26.7 MeV. The core temperature is about 1.5 × 10⁷ K. One step is ¹H + ¹H → ²H + e⁺ + ν + 0.42 MeV.",
         [("The energy released per nucleon in hydrogen-to-helium fusion is about", [
              ("6.7 MeV", True, "26.7/4."),
              ("0.85 MeV", False, "That's fission."),
              ("26.7 MeV", False, "Divide by 4 nucleons."),
              ("0.42 MeV", False, "That's one step."),
          ]),
          ("e⁺ in the first step is", [
              ("a positron", True, "Charge +e, mass of an electron."),
              ("an electron", False, "It's positive."),
              ("a proton", False, "It's a positron."),
              ("a photon", False, "It's charged."),
          ]),
          ("Fusion occurs at 1.5 × 10⁷ K, below the ~3 × 10⁹ K average estimate, because", [
              ("a small fraction of protons have energies far above the average", True, "The fastest ones fuse."),
              ("the Sun is hotter than measured", False, "The core is about 1.5 × 10⁷ K."),
              ("protons attract each other", False, "They repel."),
              ("gravity overcomes the repulsion", False, "Gravity confines the gas, but fusing protons still need high energies."),
          ]),
          ("This process makes the Sun", [
              ("lose mass as it shines", True, "Energy radiated carries away mass (E = mc²)."),
              ("gain mass", False, "Energy leaves."),
              ("cool down quickly", False, "It shines for billions of years."),
              ("grow its uranium supply", False, "It makes helium."),
          ])]),
    Q(NS, "full-size", 5, "average",
      "How is the size of a nucleus found? Write the relation between radius and mass number, derive the nuclear density, and calculate the radius of ²¹⁶Po (R₀ = 1.2 fm). What does the constancy of density suggest?",
      "Alpha-scattering gave an upper limit (the distance of closest approach); accurate sizes come from scattering fast electrons from nuclei.\n"
      "The radius is R = R₀A^(1/3), with R₀ ≈ 1.2 fm.\n"
      "The volume (4/3)πR₀³A and the mass Am are both proportional to A, so the density 3m/(4πR₀³) ≈ 2.3 × 10¹⁷ kg/m³ is the same for all nuclei.\n"
      "For ²¹⁶Po, R = 1.2 × 216^(1/3) = 1.2 × 6 = 7.2 fm.\n"
      "Constant density suggests nucleons are packed closely like drops of liquid, held by a short-range force that saturates."),
    Q(RA, "full-ra", 5, "average",
      "What is radioactivity? Describe α, β and γ decay with an example of each, stating how Z and A change.",
      "Radioactivity is the spontaneous decay of unstable nuclei with the emission of radiation, discovered by Becquerel in 1896.\n"
      "In alpha decay a ⁴₂He nucleus is emitted, so Z falls by 2 and A by 4; for example ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\n"
      "In β⁻ decay an electron is emitted, so Z rises by 1 and A is unchanged; for example ⁶⁰₂₇Co → ⁶⁰₂₈Ni + e⁻.\n"
      "In β⁺ decay a positron is emitted, so Z falls by 1 and A is unchanged.\n"
      "In gamma decay an excited nucleus emits a high-energy photon, so neither Z nor A changes."),
    Q(FI, "full-fission", 5, "average",
      "Explain nuclear fission with an equation. Show why it releases about 200 MeV per fission. Explain what a chain reaction is and how fission is used in reactors and bombs.",
      "In fission a heavy nucleus such as ²³⁵U absorbs a neutron and splits into two middle-mass fragments: ¹n + ²³⁵U → ¹⁴⁴Ba + ⁸⁹Kr + 3 ¹n.\n"
      "The binding energy per nucleon rises from about 7.6 MeV to about 8.5 MeV, a gain of about 0.9 MeV for each of 240 nucleons, so about 200 MeV is released.\n"
      "Each fission releases 2 or 3 neutrons, which can cause further fissions: a chain reaction.\n"
      "In a nuclear reactor the chain reaction is controlled so that it proceeds steadily, giving heat to generate electricity.\n"
      "In an atom bomb the chain reaction is uncontrolled and releases enormous energy almost instantly."),

    # ===================== DIFFICULT =====================
    M(BE, "u238", 1, "difficult", "²³⁸U has a binding energy of about 1784 MeV. Its binding energy per nucleon is about", [
        ("7.5 MeV", True, "1784/238."),
        ("19.4 MeV", False, "Divide by A = 238, not Z = 92."),
        ("1784 MeV", False, "That's the total."),
        ("8.8 MeV", False, "That's iron."),
    ]),
    M(RA, "chain", 1, "difficult", "A nucleus emits one α particle and two β⁻ particles. Its atomic number", [
        ("is unchanged", True, "−2 then +2."),
        ("falls by 2", False, "The two β⁻ add 2 back."),
        ("rises by 2", False, "The α takes 2 away first."),
        ("falls by 4", False, "Z changes by −2 + 2."),
    ]),
    M(FI, "power", 1, "difficult", "A 1000 MW reactor runs on fissions of 200 MeV each. The number of fissions per second is about", [
        ("3 × 10¹⁹", True, "10⁹/(3.2 × 10⁻¹¹)."),
        ("3 × 10¹⁶", False, "Check the powers of ten: 1000 MW = 10⁹ W."),
        ("5 × 10⁶", False, "Convert MeV to joules first."),
        ("3.2 × 10⁻¹¹", False, "That's the energy per fission in J."),
    ]),
    AR(ME, "ar-reaction", "difficult",
       "In a nuclear reaction, the total number of nucleons is conserved.",
       "Mass is converted to energy in nuclear reactions because nucleons are destroyed.", 2, [
        "R is false: nucleons are conserved; the binding energy changes.",
        "R is false.",
        "Correct. A is true; R is false: mass changes because binding energies differ, not because nucleons vanish.",
        "A is true.",
    ]),
    AR(NF, "ar-neutron", "difficult",
       "A free neutron is unstable but a neutron inside a stable nucleus is not.",
       "The nuclear force is nearly independent of charge.", 1, [
        "Both are true, but charge independence doesn't explain the neutron's stability.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(BE, "ar-light", "difficult",
       "Fusion of two light nuclei releases energy.",
       "Light nuclei have a lower binding energy per nucleon than the slightly heavier nucleus they form.", 0, [
        "Correct. The product is more tightly bound.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(NC, "lithium", 2, "difficult", "Natural lithium is 7.5% ⁶Li (6.015 u) and 92.5% ⁷Li (7.016 u). Find its average atomic mass.",
      "Average mass = 0.075 × 6.015 + 0.925 × 7.016.\n"
      "= 0.451 + 6.490 ≈ 6.941 u."),
    Q(FU, "temperature", 2, "difficult", "Estimate the temperature at which protons would on average have enough kinetic energy, 400 keV, to overcome their Coulomb barrier (k = 8.62 × 10⁻⁵ eV/K).",
      "Setting (3/2)kT = 4 × 10⁵ eV gives T = 2 × 4 × 10⁵/(3 × 8.62 × 10⁻⁵).\n"
      "Working this out gives a temperature of about 3 × 10⁹ K, far hotter than the Sun's core."),
    Q(NF, "why-stable", 2, "difficult", "Why can't nuclei with very large numbers of protons be stable, even though the nuclear force is stronger than the Coulomb force?",
      "The nuclear force is short-ranged, so each nucleon attracts only its nearest neighbours, while the Coulomb repulsion acts between every pair of protons across the whole nucleus.\n"
      "As Z grows, the total repulsion grows faster than the total attraction, so very heavy nuclei become unstable."),
    Q(ME, "li7", 3, "difficult", "Find the binding energy per nucleon of ⁷Li (atomic mass 7.016004 u; m_H = 1.007825 u; m_n = 1.008665 u; 1 u = 931.5 MeV), and compare it with ⁴He (7.07 MeV).",
      "The mass defect is ΔM = 3 × 1.007825 + 4 × 1.008665 − 7.016004 = 0.042131 u.\n"
      "So E_b = 0.042131 × 931.5 ≈ 39.2 MeV, and per nucleon 39.2/7 ≈ 5.6 MeV.\n"
      "This is less than helium's 7.07 MeV, so ⁷Li is less tightly bound than ⁴He."),
    Q(FI, "kg", 3, "difficult", "Find the energy released by complete fission of 1 kg of ²³⁵U, if each fission releases 200 MeV (N_A = 6.02 × 10²³ mol⁻¹). How many kilograms of coal (3 × 10⁷ J/kg) would give the same energy?",
      "The number of nuclei is (1000/235) × 6.02 × 10²³ ≈ 2.56 × 10²⁴.\n"
      "The energy is 2.56 × 10²⁴ × 200 × 1.6 × 10⁻¹³ J ≈ 8.2 × 10¹³ J.\n"
      "That equals the energy from about 8.2 × 10¹³/(3 × 10⁷) ≈ 2.7 × 10⁶ kg of coal."),
    Q(RA, "sequence", 3, "difficult", "²³⁸₉₂U decays by emitting one α particle, then two β⁻ particles. Find the final nucleus and its relation to the original.",
      "After α decay: ²³⁴₉₀Th (A − 4, Z − 2).\n"
      "After two β⁻ decays, Z rises by 2 and A is unchanged: ²³⁴₉₂U.\n"
      "The final nucleus is ²³⁴U, an isotope of the original uranium (same Z, A smaller by 4)."),
    CASE(ME, "case-o16", "difficult",
         "Oxygen-16 has an atomic mass of 15.994915 u. Take m_H = 1.007825 u, m_n = 1.008665 u and 1 u = 931.5 MeV.",
         [("The total mass of its separate parts (8 H atoms + 8 neutrons) is", [
              ("16.131920 u", True, "8 × 1.007825 + 8 × 1.008665."),
              ("15.994915 u", False, "That's the atom itself."),
              ("16.000000 u", False, "Add the masses."),
              ("8.06 u", False, "There are 16 nucleons."),
          ]),
          ("The mass defect is", [
              ("0.137005 u", True, "16.131920 − 15.994915."),
              ("0.0304 u", False, "That's helium."),
              ("16.13 u", False, "That's the total of the parts."),
              ("1.37 u", False, "Check the subtraction."),
          ]),
          ("The binding energy is about", [
              ("127.6 MeV", True, "0.137005 × 931.5."),
              ("28.3 MeV", False, "That's helium."),
              ("931.5 MeV", False, "Multiply by ΔM."),
              ("12.8 MeV", False, "Check the decimal point."),
          ]),
          ("Its binding energy per nucleon is about", [
              ("7.98 MeV", True, "127.6/16."),
              ("15.9 MeV", False, "Divide by 16, not 8."),
              ("127.6 MeV", False, "That's the total."),
              ("8.75 MeV", False, "That's iron."),
          ])]),
    CASE(FI, "case-fragments", "difficult",
         "Three possible fission reactions of ²³⁶U (formed when ²³⁵U absorbs a neutron): (1) → ¹⁴⁴₅₆Ba + ⁸⁹₃₆Kr + 3n; (2) → ¹³³₅₁Sb + ⁹⁹₄₁Nb + xn; (3) → ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + 2n.",
         [("In reaction (2), x is", [
              ("4", True, "236 − 133 − 99."),
              ("3", False, "Balance A: 236 = 232 + x."),
              ("2", False, "x = 4."),
              ("1", False, "x = 4."),
          ]),
          ("In every reaction, the atomic numbers of the fragments add up to", [
              ("92", True, "Charge is conserved."),
              ("236", False, "That's A."),
              ("90", False, "Z must stay 92."),
              ("it varies", False, "It's always 92."),
          ]),
          ("The fragments are typically", [
              ("radioactive, emitting β particles in turn", True, "They have too many neutrons."),
              ("completely stable", False, "They are neutron-rich and β-active."),
              ("alpha emitters only", False, "They emit β particles."),
              ("uranium isotopes", False, "They are middle-mass elements."),
          ]),
          ("Each reaction releases about", [
              ("200 MeV", True, "All move to E_bn ≈ 8.5 MeV."),
              ("2 MeV", False, "Far more: about 200 MeV."),
              ("2000 MeV", False, "About 200 MeV."),
              ("13.6 eV", False, "That's an atomic energy."),
          ])]),
    CASE(NC, "case-chadwick", "difficult",
         "In 1932 Chadwick bombarded beryllium with alpha particles. It gave off neutral radiation that knocked protons out of paraffin wax. He showed it consisted of particles of mass about equal to a proton's, with no charge: neutrons.",
         [("The radiation couldn't be gamma rays because", [
              ("photons would need far more energy to knock out such fast protons", True, "Chadwick's argument used energy and momentum."),
              ("gamma rays are charged", False, "Gamma rays are uncharged too."),
              ("gamma rays don't exist", False, "They do."),
              ("gamma rays are heavier than protons", False, "Photons have no rest mass."),
          ]),
          ("The neutron's mass is about", [
              ("1.0087 u", True, "Slightly more than a proton (1.0073 u)."),
              ("0.00055 u", False, "That's an electron."),
              ("4.0 u", False, "That's helium."),
              ("zero", False, "It has mass."),
          ]),
          ("A free neutron", [
              ("decays, with a mean life of about 1000 s", True, "Into a proton, electron and antineutrino."),
              ("is perfectly stable", False, "It decays outside a nucleus."),
              ("decays in 10⁻²⁰ s", False, "About 1000 s."),
              ("turns into a photon", False, "It becomes a proton, electron and antineutrino."),
          ]),
          ("The discovery explained why", [
              ("nuclear masses are larger than Z times the proton mass", True, "Neutrons add mass without charge."),
              ("atoms are neutral", False, "That's from electrons balancing protons."),
              ("electrons orbit", False, "Unrelated."),
              ("light is a wave", False, "Unrelated."),
          ])]),
    Q(BE, "full-be-d", 5, "difficult",
      "Define binding energy per nucleon. Using E_bn ≈ 7.6 MeV (A = 238), 8.5 MeV (A ≈ 120), 7.07 MeV (⁴He) and 1.11 MeV (²H), explain why both fission of uranium and fusion of deuterium release energy. Estimate the energy released when two deuterons form helium-4.",
      "The binding energy per nucleon is the total binding energy of a nucleus divided by its mass number, a measure of how tightly each nucleon is bound.\n"
      "Energy is released when nuclei change into ones with higher binding energy per nucleon, since the extra binding energy is given out.\n"
      "In fission, uranium (7.6 MeV) splits into fragments of about 8.5 MeV per nucleon, releasing about 0.9 MeV × 238 ≈ 200 MeV.\n"
      "In fusion, deuterons (1.11 MeV per nucleon) become helium-4 (7.07 MeV per nucleon).\n"
      "Two deuterons have 4 × 1.11 = 4.44 MeV of binding energy and helium-4 has 28.3 MeV, so about 28.3 − 4.4 ≈ 23.8 MeV is released."),
    Q(NF, "full-nf-d", 5, "difficult",
      "State the properties of the nuclear force and use them to explain (a) the nearly constant binding energy per nucleon, (b) the constant nuclear density, (c) why there is a limit to the size of stable nuclei.",
      "The nuclear force is the strongest force, much stronger than the Coulomb force; it is short-ranged (a few fm), attractive above about 0.8 fm and repulsive below, and nearly charge independent.\n"
      "(a) Because it is short-ranged, each nucleon is bound only to its nearest neighbours (saturation), so adding nucleons doesn't increase the binding of each, and E_bn stays near 8 MeV.\n"
      "(b) The repulsion at very short range stops nucleons crowding closer, so they pack at a fixed spacing and the density is the same for all nuclei.\n"
      "(c) The Coulomb repulsion acts between all pairs of protons across the whole nucleus, while the nuclear attraction acts only between neighbours.\n"
      "So as nuclei grow, repulsion eventually wins, and very large nuclei are unstable."),
    Q(FU, "full-fu-d", 5, "difficult",
      "Compare the energy released per nucleon in fission of uranium and in fusion of hydrogen into helium. Explain why fusion needs about 10⁷–10⁹ K, and why controlled fusion would be valuable but is difficult.",
      "Fission of uranium releases about 200 MeV for 236 nucleons, about 0.85 MeV per nucleon.\n"
      "Fusion of four protons into helium-4 releases about 26.7 MeV, about 6.7 MeV per nucleon, nearly eight times more.\n"
      "Fusing nuclei must overcome their Coulomb repulsion (about 400 keV for two protons), which needs extremely high temperatures (the fastest particles fuse at 10⁷ K; the average reaches the barrier near 3 × 10⁹ K).\n"
      "Controlled fusion would give almost unlimited power from abundant fuel, with little long-lived radioactive waste.\n"
      "It is difficult because the fuel must be kept as a plasma at about 10⁸ K, which no material container can hold, so it must be confined by other means such as magnetic fields."),
]

from figs12p import apply
apply("nuclei", QS)
build("physics-12", "nuclei", QS)
