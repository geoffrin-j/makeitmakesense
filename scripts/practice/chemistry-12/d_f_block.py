"""Class 12 Chemistry, Chapter 4 The d- and f-Block Elements: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/chemistry-12/d_f_block.py
Numericals (magnetic moments, oxidation states, titrations) are checked in check() first."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

DC, TP, TI, TO = "d-block-configuration", "transition-physical", "transition-ionisation", "transition-oxidation-states"
TE, TM, TC, TK = "transition-electrode-potentials", "transition-magnetism", "transition-colour", "transition-catalysts"
DP, LA, AC, AP = "dichromate-permanganate", "lanthanoids", "actinoids", "df-applications"


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    mu = lambda n: math.sqrt(n * (n + 2))
    assert [round(mu(n), 2) for n in range(1, 6)] == [1.73, 2.83, 3.87, 4.9, 5.92]
    # oxidation states
    assert 2 * 1 + 2 * 6 - 14 == 0 and 1 + 7 - 8 == 0 and 2 + 6 - 8 == 0  # K2Cr2O7, KMnO4, K2MnO4
    assert 3 - 6 == -3 and 5 - 4 == 1                                      # K3[Cr(C2O4)3], VO2+
    # titrations
    assert near(0.10 * 0.025 / 5 / 0.020, 0.025)                           # Fe2+ with MnO4-
    assert near(0.05 * 0.020 * 2 / 5 / 0.020, 0.020)                       # oxalate: 2 MnO4- per 5 C2O4
    assert near(0.10 * 0.050 * 3 / 5 / 0.10, 0.030)                        # FeC2O4: 3 e- each
    assert near(0.10 * 0.0300 / 6 / 0.020, 0.025)                          # dichromate: 6 Fe2+ per Cr2O7
    assert near(math.sqrt(8), 2.83, 0.002) and near(103 - 86, 17)
    assert near(2 / 5, 0.4) and 6 // 2 == 3
    # E° differences
    assert near(0.52 - 0.16, 0.36) and near(1.97 - 1.23, 0.74)
    assert near(0.34 + 0.44, 0.78)


check()

QS = [
    # ===================== EASY =====================
    M(DC, "cu-config", 1, "easy", "The ground-state electronic configuration of copper (Z = 29) is", [
        ("[Ar] 3d¹⁰ 4s¹", True, "A full 3d subshell is extra stable."),
        ("[Ar] 3d⁹ 4s²", False, "That's the expected one; one 4s electron moves to 3d."),
        ("[Ar] 3d¹⁰ 4s²", False, "That's zinc."),
        ("[Ar] 3d⁸ 4s³", False, "An s orbital holds at most two electrons."),
    ]),
    M(TM, "ti3", 1, "easy", "The spin-only magnetic moment of Ti³⁺ (3d¹) is", [
        ("1.73 BM", True, "√(1 × 3)."),
        ("1.00 BM", False, "Use √(n(n + 2)), not n."),
        ("2.83 BM", False, "That's for two unpaired electrons."),
        ("0 BM", False, "Ti³⁺ has one unpaired electron."),
    ]),
    M(TC, "colourless", 1, "easy", "Which ion is colourless in aqueous solution?", [
        ("Zn²⁺", True, "3d¹⁰: no d–d transition."),
        ("Cu²⁺", False, "3d⁹: blue."),
        ("Ni²⁺", False, "3d⁸: green."),
        ("Fe³⁺", False, "3d⁵: yellow."),
    ]),
    M(DP, "kmno4-colour", 1, "easy", "A dilute solution of potassium permanganate is", [
        ("purple", True, "Permanganate is intensely purple."),
        ("orange", False, "That's dichromate."),
        ("green", False, "That's manganate (MnO₄²⁻)."),
        ("colourless", False, "It's strongly coloured by charge transfer."),
    ]),
    M(LA, "common-state", 1, "easy", "The characteristic oxidation state of the lanthanoids is", [
        ("+3", True, "Shown by all of them."),
        ("+2", False, "Only some (Eu, Yb, Sm) show +2."),
        ("+4", False, "Only some (Ce, Tb) show +4."),
        ("+7", False, "No lanthanoid reaches +7."),
    ]),
    AR(TC, "ar-sc", "easy",
       "Sc³⁺ salts are colourless.",
       "Sc³⁺ has no d electrons, so no d–d transition is possible.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(TK, "ar-alloys", "easy",
       "Transition metals readily form alloys with one another.",
       "Transition metals have similar atomic radii.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(TP, "ar-zn-mp", "easy",
       "Zinc has a low melting point compared with other 3d metals.",
       "Zinc has many unpaired d electrons for metallic bonding.", 2, [
        "R is false: Zn is 3d¹⁰, with no unpaired d electrons.",
        "R is false.",
        "Correct. A is true precisely because its d electrons are all paired.",
        "A is true.",
    ]),
    AR(AC, "ar-only3", "easy",
       "Actinoids show only the +3 oxidation state.",
       "In actinoids the 5f, 6d and 7s levels have comparable energies.", 3, [
        "A is false: they show many states.", "A is false.", "A is false, R is true.",
        "Correct. A is false; R is true and is why they show many states.",
    ]),
    AR(AP, "ar-v2o5", "easy",
       "V₂O₅ is used as a catalyst in the contact process.",
       "Vanadium is an element of the 3d series.", 1, [
        "R doesn't explain A: V₂O₅ works because vanadium changes oxidation state easily.",
        "Correct. Both true, but R isn't the reason.",
        "R is true.", "A is true.",
    ]),
    Q(DC, "why-cu", 2, "easy", "Copper has a completely filled 3d subshell in its ground state. Why is it still regarded as a transition element?",
      "A transition element has an incompletely filled d subshell in its ground state or in any of its common oxidation states.\n"
      "Copper's common ion Cu²⁺ has the configuration 3d⁹, an incomplete d subshell, so copper is a transition element."),
    Q(TM, "co2", 2, "easy", "Calculate the spin-only magnetic moment of Co²⁺ (Z for Co = 27).",
      "Co²⁺ is [Ar] 3d⁷, with three unpaired electrons.\n"
      "μ = √(3 × 5) = √15 = 3.87 BM."),
    Q(TO, "mn-most", 2, "easy", "Why does manganese show the largest number of oxidation states in the 3d series?",
      "Manganese has the configuration 3d⁵ 4s², so it has the maximum number of unpaired electrons and seven valence electrons of similar energy.\n"
      "It can use any number of them in bonding, so it shows all states from +2 to +7."),
    Q(DP, "chromate-dichromate", 2, "easy", "Write equations to show how chromate and dichromate interconvert. What is the oxidation state of chromium in each?",
      "In acid, chromate changes to dichromate: 2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O; in alkali, Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.\n"
      "Chromium is in the +6 oxidation state in both ions."),
    Q(LA, "contraction-def", 2, "easy", "What is the lanthanoid contraction? What causes it?",
      "The lanthanoid contraction is the steady decrease in the atomic and ionic radii of the lanthanoids from lanthanum to lutetium.\n"
      "It is caused by the poor shielding of one 4f electron by another, so the increasing nuclear charge pulls the electrons in."),
    Q(TC, "colour-why", 3, "easy", "Why are most transition metal ions coloured? Name two colourless ions and explain why they are colourless.",
      "In the presence of ligands the d orbitals split in energy, and an electron in a partly filled d subshell can absorb visible light and jump to a higher d level (a d–d transition).\n"
      "The ion shows the complementary colour of the light absorbed.\n"
      "Sc³⁺ (3d⁰) and Zn²⁺ (3d¹⁰) are colourless, because with no d electrons or a full d subshell no d–d transition is possible."),
    Q(TK, "catalyst-why", 3, "easy", "Give two reasons why transition metals and their compounds are good catalysts, with one industrial example.",
      "They can show variable oxidation states, so they can take part in redox steps and be regenerated.\n"
      "They can form complexes and bond temporarily with reactants on their surfaces, weakening reactant bonds and lowering the activation energy.\n"
      "For example, finely divided iron catalyses the Haber process for ammonia."),
    Q(DP, "kmno4-prep", 3, "easy", "Describe, with equations, how potassium permanganate is prepared from pyrolusite (MnO₂).",
      "MnO₂ is fused with KOH in the presence of air or KNO₃ to give green potassium manganate: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.\n"
      "In neutral or acid solution, manganate disproportionates to permanganate: 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.\n"
      "Commercially, the manganate is oxidised to permanganate electrolytically."),
    Q(TE, "cu-acid", 3, "easy", "Why can't copper liberate hydrogen from dilute acids? How can copper be dissolved?",
      "E°(Cu²⁺/Cu) is +0.34 V, positive, the only such value in the 3d series.\n"
      "Its high enthalpy of atomisation and ionisation enthalpies are not balanced by its hydration enthalpy, so copper cannot reduce H⁺ to hydrogen.\n"
      "Copper dissolves only in oxidising acids, such as nitric acid or hot concentrated sulphuric acid."),
    Q(AC, "la-vs-ac", 3, "easy", "Give three differences between the lanthanoids and the actinoids.",
      "Lanthanoids fill 4f orbitals, while actinoids fill 5f orbitals.\n"
      "Lanthanoids show mainly the +3 state, while actinoids show a wider range of oxidation states (up to +7).\n"
      "Only promethium among the lanthanoids is radioactive, whereas all the actinoids are radioactive."),
    CASE(TM, "case-magnet", "easy",
         "A student measures the magnetic moments of some salts: compound P 0 BM, compound Q 1.73 BM, compound R 5.92 BM. The salts contain Zn²⁺, Mn²⁺ and Cu²⁺ (one each).",
         [("Compound P contains", [
              ("Zn²⁺", True, "3d¹⁰: no unpaired electrons."),
              ("Mn²⁺", False, "Mn²⁺ has five unpaired electrons."),
              ("Cu²⁺", False, "Cu²⁺ has one unpaired electron."),
              ("none of these", False, "Zn²⁺ fits 0 BM."),
          ]),
          ("Compound R contains", [
              ("Mn²⁺", True, "3d⁵: √35 = 5.92 BM."),
              ("Cu²⁺", False, "That gives 1.73 BM."),
              ("Zn²⁺", False, "That gives 0 BM."),
              ("Fe²⁺", False, "Not among the salts, and it gives 4.90 BM."),
          ]),
          ("Compound Q is", [
              ("paramagnetic, with one unpaired electron", True, "Cu²⁺, 3d⁹."),
              ("diamagnetic", False, "It has a moment of 1.73 BM."),
              ("ferromagnetic", False, "A single unpaired electron gives ordinary paramagnetism."),
              ("paramagnetic, with two unpaired electrons", False, "Two would give 2.83 BM."),
          ]),
          ("Which compound is likely to be white?", [
              ("P", True, "Zn²⁺ (d¹⁰) has no d–d transition."),
              ("Q", False, "Cu²⁺ salts are blue."),
              ("R", False, "Mn²⁺ salts are pale pink."),
              ("All of them", False, "Only the d¹⁰ salt is white."),
          ])]),
    CASE(DP, "case-titration", "easy",
         "In a lab, 25.0 mL of 0.10 M FeSO₄ (acidified with dilute H₂SO₄) is titrated with 0.020 M KMnO₄. The permanganate is its own indicator.",
         [("The reaction is", [
              ("$\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O}$", True, "5 Fe²⁺ per MnO₄⁻."),
              ("$\\ce{MnO4- + Fe^2+ -> MnO2 + Fe^3+}$", False, "In acid, MnO₄⁻ goes to Mn²⁺, accepting 5 electrons."),
              ("$\\ce{Cr2O7^2- + 6Fe^2+ -> 2Cr^3+ + 6Fe^3+}$", False, "That's dichromate."),
              ("$\\ce{MnO4- + 5Fe^3+ -> Mn^2+ + 5Fe^2+}$", False, "Fe²⁺ is oxidised, not formed."),
          ]),
          ("The volume of KMnO₄ needed is", [
              ("25.0 mL", True, "2.5 × 10⁻³ mol Fe²⁺ needs 5.0 × 10⁻⁴ mol MnO₄⁻."),
              ("125 mL", False, "Divide the moles of Fe²⁺ by 5."),
              ("5.0 mL", False, "Check: 5.0 × 10⁻⁴ ÷ 0.020 = 0.025 L."),
              ("12.5 mL", False, "Recalculate: 25.0 mL."),
          ]),
          ("The end point is seen when", [
              ("a permanent pale pink colour appears", True, "The first excess of MnO₄⁻."),
              ("the solution turns green", False, "That's what happens with dichromate."),
              ("the solution turns colourless", False, "Permanganate is decolourised before the end point."),
              ("a precipitate forms", False, "No precipitate is expected in acid."),
          ]),
          ("Dilute H₂SO₄ is used rather than HCl because", [
              ("permanganate would oxidise HCl to chlorine", True, "That would use up extra KMnO₄."),
              ("HCl is a weak acid", False, "It's strong; the problem is oxidation of Cl⁻."),
              ("H₂SO₄ is a reducing agent", False, "Dilute sulphate isn't oxidised."),
              ("HCl reacts with Fe²⁺", False, "The problem is HCl with MnO₄⁻."),
          ])]),
    CASE(DC, "case-config", "easy",
         "A student lists configurations: Sc [Ar] 3d¹ 4s², Cr [Ar] 3d⁵ 4s¹, Fe [Ar] 3d⁶ 4s², Cu [Ar] 3d¹⁰ 4s¹, Zn [Ar] 3d¹⁰ 4s².",
         [("Which is NOT regarded as a transition element?", [
              ("Zn", True, "d¹⁰ in the atom and in Zn²⁺."),
              ("Sc", False, "Its atom has an incomplete 3d."),
              ("Cu", False, "Cu²⁺ is 3d⁹."),
              ("Cr", False, "Its 3d is incomplete."),
          ]),
          ("Fe³⁺ has the configuration", [
              ("[Ar] 3d⁵", True, "Lose 4s² and one 3d electron."),
              ("[Ar] 3d³ 4s²", False, "4s electrons are lost first."),
              ("[Ar] 3d⁶", False, "That's Fe²⁺."),
              ("[Ar] 3d⁴ 4s¹", False, "Both 4s electrons go before any 3d."),
          ]),
          ("Chromium's configuration is unusual because", [
              ("a half-filled 3d⁵ subshell is extra stable", True, "One 4s electron moves to 3d."),
              ("chromium has too many electrons", False, "It's about stability of d⁵."),
              ("4s is higher than 4p", False, "That's not the reason."),
              ("chromium is radioactive", False, "It isn't."),
          ]),
          ("The general outer configuration of the d-block is", [
              ("(n−1)d¹⁻¹⁰ ns¹⁻²", True, "Inner d and outer s."),
              ("ns² np¹⁻⁶", False, "That's the p-block."),
              ("(n−2)f¹⁻¹⁴ ns²", False, "That's roughly the f-block."),
              ("nd¹⁻¹⁰ ns²", False, "The d subshell is in the penultimate shell."),
          ])]),
    CASE(TK, "case-steel", "easy",
         "Steel is iron with a little carbon trapped between its atoms; stainless steel also contains chromium and nickel. Titanium carbide, TiC, is used to tip cutting tools because it is extremely hard.",
         [("Carbon in steel is an example of", [
              ("an interstitial compound", True, "Small atoms in the gaps of the lattice."),
              ("an ionic compound", False, "It keeps metallic character."),
              ("a coordination complex", False, "No ligands bonded to a metal ion."),
              ("a pure element", False, "It's iron with carbon."),
          ]),
          ("TiC is very hard because", [
              ("carbon atoms in the interstices stop the metal layers slipping", True, "Locked lattice."),
              ("titanium is very soft", False, "Hardness comes from the trapped atoms."),
              ("it is a gas", False, "It's a solid."),
              ("it is ionic", False, "Interstitial compounds aren't typically ionic."),
          ]),
          ("Chromium and nickel can form alloys with iron because", [
              ("their atomic radii are similar to iron's", True, "Within about 15%."),
              ("they are much larger than iron", False, "Similar size is the key."),
              ("they are non-metals", False, "They're metals."),
              ("they don't conduct electricity", False, "They do."),
          ]),
          ("Compared with the pure metal, interstitial compounds are", [
              ("harder and higher melting, but still conduct", True, "Typical properties."),
              ("softer and lower melting", False, "The opposite."),
              ("non-conducting", False, "They keep metallic conductivity."),
              ("very reactive", False, "They are chemically inert."),
          ])]),
    CASE(AP, "case-industry", "easy",
         "A chemistry teacher shows a chart of industrial processes: ammonia (Haber process), sulphuric acid (contact process), vanaspati ghee (hydrogenation of oils) and polythene.",
         [("The catalyst for the Haber process is", [
              ("iron", True, "Finely divided iron."),
              ("V₂O₅", False, "That's the contact process."),
              ("nickel", False, "That's hydrogenation."),
              ("PdCl₂", False, "That's the Wacker process."),
          ]),
          ("The catalyst for the contact process is", [
              ("V₂O₅", True, "Oxidation of SO₂ to SO₃."),
              ("iron", False, "That's ammonia."),
              ("TiCl₄ + Al(CH₃)₃", False, "That's polythene."),
              ("AgBr", False, "That's photography."),
          ]),
          ("Vanaspati ghee is made using", [
              ("nickel", True, "Hydrogenation catalyst."),
              ("copper", False, "Nickel is used."),
              ("V₂O₅", False, "That's for sulphuric acid."),
              ("zinc", False, "Nickel is used."),
          ]),
          ("The Ziegler catalyst for polythene contains", [
              ("TiCl₄ and Al(CH₃)₃", True, "A titanium compound with an aluminium alkyl."),
              ("Fe and Mo", False, "That's a Haber promoter mix."),
              ("Pt and Rh", False, "Those are car exhaust catalysts."),
              ("MnO₂", False, "That's for dry cells."),
          ])]),
    Q(DC, "general", 5, "easy", "Give five general characteristics of transition elements, with a reason or example for each.",
      "They are typical metals, hard with high melting and boiling points, because (n−1)d electrons take part in metallic bonding.\n"
      "They show variable oxidation states, because their (n−1)d and ns electrons are close in energy (Mn shows +2 to +7).\n"
      "Many of their ions are coloured, because of d–d transitions in partly filled d subshells (Cu²⁺ is blue).\n"
      "Many of their compounds are paramagnetic, because of unpaired d electrons (Mn²⁺, 5.92 BM).\n"
      "They form complexes and act as catalysts, because their ions are small, highly charged and have vacant d orbitals (Fe in the Haber process)."),
    Q(DP, "dichromate-full", 5, "easy", "Describe the preparation of potassium dichromate from chromite ore with equations. Write the half-equation for dichromate acting as an oxidising agent in acid, and give two substances it oxidises.",
      "Chromite ore is fused with sodium carbonate in air: 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂.\n"
      "The yellow sodium chromate is acidified: 2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O.\n"
      "KCl is added and the less soluble potassium dichromate crystallises: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl.\n"
      "In acid, dichromate is reduced to Cr³⁺: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.\n"
      "It oxidises iodide to iodine and iron(II) to iron(III) (also tin(II) to tin(IV) and H₂S to sulphur)."),
    Q(LA, "lanthanoid-full", 5, "easy", "Write a note on the lanthanoids covering their electronic configuration, oxidation states, the lanthanoid contraction and its consequences, and one use.",
      "The lanthanoids are the 14 elements from Ce to Lu, with configuration 4f¹⁻¹⁴ 5d⁰⁻¹ 6s², and their M³⁺ ions are [Xe] 4fⁿ.\n"
      "Their characteristic oxidation state is +3; Ce⁴⁺ (f⁰) is an oxidising agent, while Eu²⁺ (f⁷) and Yb²⁺ (f¹⁴) are reducing agents.\n"
      "The lanthanoid contraction is the steady decrease in size from La to Lu, caused by the poor shielding of 4f electrons.\n"
      "As a result Zr and Hf have almost the same size and properties, and the basicity of Ln(OH)₃ decreases from La to Lu.\n"
      "Mischmetall, about 95% lanthanoid metal and 5% iron, is used in lighter flints and in magnesium alloys for bullets and shells."),
    Q(TM, "mag-colour", 5, "easy", "For the ions Ti³⁺, Mn²⁺, Cu⁺ and Ni²⁺ (Ti 22, Mn 25, Cu 29, Ni 28): write the d configuration, the number of unpaired electrons and the spin-only moment of each, and state which are coloured.",
      "Ti³⁺ is 3d¹, with one unpaired electron: μ = 1.73 BM.\n"
      "Mn²⁺ is 3d⁵, with five unpaired electrons: μ = 5.92 BM.\n"
      "Cu⁺ is 3d¹⁰, with no unpaired electrons: μ = 0, so it is diamagnetic.\n"
      "Ni²⁺ is 3d⁸, with two unpaired electrons: μ = 2.83 BM.\n"
      "Ti³⁺, Mn²⁺ and Ni²⁺ are coloured (partly filled d subshells), while Cu⁺ is colourless."),
    Q(TK, "four-props", 5, "easy", "Explain why transition metals (a) form complexes, (b) act as catalysts, (c) form interstitial compounds and (d) form alloys. Give an example of each.",
      "(a) Their ions are small and highly charged and have vacant d orbitals to accept lone pairs, for example [Cu(NH₃)₄]²⁺.\n"
      "(b) They show variable oxidation states and can bond reactants on their surfaces, lowering activation energy; V₂O₅ catalyses the contact process.\n"
      "(c) Small atoms such as H, C and N fit into the spaces in their lattices, as in TiC or Fe₃H.\n"
      "(d) Their atomic radii are similar, so one metal's atoms can replace another's in the lattice, as in brass (Cu–Zn).\n"
      "These properties all come from their partly filled d orbitals and similar atomic sizes."),

    # ===================== AVERAGE =====================
    M(TO, "k2mno4", 1, "average", "The oxidation state of manganese in K₂MnO₄ is", [
        ("+6", True, "2(+1) + x + 4(−2) = 0."),
        ("+7", False, "That's KMnO₄."),
        ("+4", False, "That's MnO₂."),
        ("+2", False, "Recalculate: x = +6."),
    ]),
    M(TE, "reducer", 1, "average", "Which is the strongest reducing agent? E°(M³⁺/M²⁺): Cr −0.41, Mn +1.57, Fe +0.77, Co +1.97 V.", [
        ("Cr²⁺", True, "The most negative E°(M³⁺/M²⁺)."),
        ("Mn²⁺", False, "Mn²⁺ (d⁵) is hard to oxidise."),
        ("Fe²⁺", False, "Cr²⁺ is far stronger."),
        ("Co²⁺", False, "It has the highest E°, so it's the weakest reducer."),
    ]),
    M(TM, "two-unpaired", 1, "average", "Which ion has a spin-only magnetic moment of 2.83 BM?", [
        ("Ni²⁺", True, "3d⁸: two unpaired electrons."),
        ("Cu²⁺", False, "One unpaired: 1.73 BM."),
        ("Mn²⁺", False, "Five unpaired: 5.92 BM."),
        ("Zn²⁺", False, "None unpaired."),
    ]),
    M(DP, "oxalate", 1, "average", "In acid solution, the number of moles of MnO₄⁻ needed to oxidise 1 mol of oxalate ions is", [
        ("0.4", True, "Oxalate gives 2 e⁻, MnO₄⁻ takes 5: 2/5."),
        ("2.5", False, "That's moles of oxalate per mole of MnO₄⁻."),
        ("5", False, "Compare electrons: 2 against 5."),
        ("1", False, "The electron counts differ."),
    ]),
    M(LA, "smallest", 1, "average", "Which ion is the smallest?", [
        ("Lu³⁺", True, "Last lanthanoid: the lanthanoid contraction."),
        ("La³⁺", False, "The largest of the series."),
        ("Ce³⁺", False, "Early in the series, so larger."),
        ("Eu³⁺", False, "In the middle of the series."),
    ]),
    AR(TI, "ar-mn3", "average",
       "The third ionisation enthalpy of manganese is unusually high.",
       "Mn²⁺ has a stable half-filled 3d⁵ configuration.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(LA, "ar-ce4", "average",
       "Ce⁴⁺ is a good oxidising agent.",
       "The lanthanoids are f-block elements.", 1, [
        "R doesn't explain A: Ce⁴⁺ oxidises because it tends to return to the common +3 state.",
        "Correct. Both true, but R isn't the reason.",
        "R is true.", "A is true.",
    ]),
    AR(TE, "ar-mn3-e", "average",
       "E°(Mn³⁺/Mn²⁺) has a large positive value.",
       "Mn³⁺ has a stable half-filled 3d⁵ configuration.", 2, [
        "R is false: Mn³⁺ is 3d⁴; it's Mn²⁺ that is 3d⁵.",
        "R is false.",
        "Correct. A is true because Mn²⁺ is d⁵, but R misstates the configuration.",
        "A is true.",
    ]),
    AR(TO, "ar-zn", "average",
       "Zinc shows variable oxidation states.",
       "Zinc has a completely filled 3d¹⁰ configuration.", 3, [
        "A is false: zinc shows only +2.", "A is false.", "A is false, R is true.",
        "Correct. A is false; R is true and explains why zinc shows only +2.",
    ]),
    AR(TK, "ar-hard", "average",
       "Interstitial compounds are very hard.",
       "Small atoms in the interstices of the lattice stop the metal layers slipping.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(TO, "highest", 2, "average", "Why are the highest oxidation states of transition metals found in their oxides and fluorides?",
      "Oxygen and fluorine are small and highly electronegative, so they can oxidise the metal to high states.\n"
      "Oxygen can also form multiple bonds with the metal, so it gives even higher states than fluorine (Mn₂O₇ against MnF₄)."),
    Q(TE, "ni", 2, "average", "Why is E°(Ni²⁺/Ni) more negative than expected from the trend across the 3d series?",
      "E°(M²⁺/M) depends on the balance between the energy needed to form M²⁺(g) and the hydration enthalpy released.\n"
      "Ni²⁺ has the most negative hydration enthalpy of the series, which makes its formation in water more favourable, so E° is more negative."),
    Q(DP, "thiosulphate", 2, "average", "Write the balanced ionic equation for the oxidation of thiosulphate by permanganate in neutral or faintly alkaline solution.",
      "In neutral solution permanganate is reduced to MnO₂ and thiosulphate is oxidised to sulphate.\n"
      "8MnO₄⁻ + 3S₂O₃²⁻ + H₂O → 8MnO₂ + 6SO₄²⁻ + 2OH⁻."),
    Q(TM, "find-n", 2, "average", "A 3d M²⁺ ion has a spin-only moment of 4.90 BM. How many unpaired electrons does it have, and which ions could it be?",
      "√(n(n + 2)) = 4.90 gives n = 4 unpaired electrons.\n"
      "A d⁴ or d⁶ ion (high spin) fits: Cr²⁺ (3d⁴) or Fe²⁺ (3d⁶)."),
    Q(AC, "contraction", 2, "average", "Why is the actinoid contraction greater from element to element than the lanthanoid contraction?",
      "In the actinoids the added electrons enter the 5f orbitals.\n"
      "5f electrons shield one another from the nuclear charge even more poorly than 4f electrons, so each step causes a larger contraction."),
    Q(TI, "cr-cu-ie2", 3, "average", "Explain why the second ionisation enthalpies of chromium and copper are unusually high.",
      "The second ionisation enthalpy is the energy to remove an electron from the M⁺ ion.\n"
      "Cr⁺ is [Ar] 3d⁵, a stable half-filled subshell, and Cu⁺ is [Ar] 3d¹⁰, a stable full subshell.\n"
      "Removing an electron breaks these stable configurations, which needs extra energy, so both values are unusually high."),
    Q(TE, "co3", 3, "average", "E°(Co³⁺/Co²⁺) = +1.97 V and E°(O₂, H⁺/H₂O) = +1.23 V. Is Co³⁺ stable in water? Explain, and say how Co³⁺ can be stabilised.",
      "For Co³⁺ oxidising water, E°cell = 1.97 − 1.23 = +0.74 V, which is positive.\n"
      "So the reaction is spontaneous: Co³⁺ oxidises water to oxygen and is reduced to Co²⁺, so it is not stable in water.\n"
      "Co³⁺ is stabilised in complexes with strong-field ligands, such as [Co(NH₃)₆]³⁺."),
    Q(DP, "oxalate-calc", 3, "average", "What volume of 0.020 M KMnO₄ is needed to oxidise 20.0 mL of 0.050 M sodium oxalate in acid solution?",
      "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O, so 2 mol MnO₄⁻ react with 5 mol oxalate.\n"
      "Moles of oxalate = 0.050 × 0.0200 = 1.00 × 10⁻³ mol, so moles of MnO₄⁻ = 4.0 × 10⁻⁴ mol.\n"
      "Volume = 4.0 × 10⁻⁴ ÷ 0.020 = 0.020 L = 20.0 mL."),
    Q(TC, "pick", 3, "average", "Which of these ions are coloured in water: Fe³⁺, Zn²⁺, Cr³⁺, Sc³⁺, Ni²⁺? Explain.",
      "Fe³⁺ (3d⁵), Cr³⁺ (3d³) and Ni²⁺ (3d⁸) have partly filled d subshells, so they are coloured (yellow, violet and green).\n"
      "Zn²⁺ (3d¹⁰) has a full d subshell and Sc³⁺ (3d⁰) has none.\n"
      "No d–d transition is possible for Zn²⁺ and Sc³⁺, so they are colourless."),
    Q(LA, "basicity", 3, "average", "How does the basic strength of the lanthanoid hydroxides change from La(OH)₃ to Lu(OH)₃? Explain.",
      "Basic strength decreases from La(OH)₃ to Lu(OH)₃.\n"
      "Because of the lanthanoid contraction, the size of the Ln³⁺ ion decreases across the series.\n"
      "A smaller ion polarises the OH⁻ more, making the Ln–OH bond more covalent and the hydroxide less basic."),
    CASE(TE, "case-e-values", "average",
         "E°(M²⁺/M) values (V): Ti −1.63, V −1.18, Cr −0.90, Mn −1.18, Fe −0.44, Co −0.28, Ni −0.25, Cu +0.34, Zn −0.76.",
         [("The general trend across the series is that E°(M²⁺/M)", [
              ("becomes less negative", True, "The sum of the first two ionisation enthalpies rises."),
              ("becomes more negative", False, "It rises from −1.63 to +0.34 overall."),
              ("stays constant", False, "It changes a lot."),
              ("is always positive", False, "Only copper's is positive."),
          ]),
          ("Mn breaks the trend with a more negative value because", [
              ("Mn²⁺ has a stable half-filled 3d⁵ configuration", True, "Its formation is favoured."),
              ("Mn is the smallest atom", False, "Size isn't the reason."),
              ("Mn²⁺ has a full 3d", False, "Mn²⁺ is d⁵."),
              ("Mn is radioactive", False, "It isn't."),
          ]),
          ("Which metal cannot liberate hydrogen from dilute HCl?", [
              ("Cu", True, "Positive E°."),
              ("Zn", False, "Its E° is −0.76 V."),
              ("Fe", False, "Its E° is −0.44 V."),
              ("Ni", False, "Its E° is −0.25 V."),
          ]),
          ("E°(Zn²⁺/Zn) is more negative than expected because", [
              ("Zn²⁺ has a stable full 3d¹⁰ configuration", True, "Its formation is favoured."),
              ("zinc has unpaired d electrons", False, "It has none."),
              ("zinc is very dense", False, "Density is irrelevant."),
              ("Zn²⁺ has a small hydration enthalpy", False, "That's not the reason given."),
          ])]),
    CASE(TI, "case-ie-table", "average",
         "Third ionisation enthalpies (kJ mol⁻¹): V 2833, Cr 2990, Mn 3260, Fe 2962, Co 3243. Second ionisation enthalpies: V 1414, Cr 1592, Mn 1509, Fe 1561.",
         [("The highest third ionisation enthalpy among V–Fe is that of", [
              ("Mn", True, "Mn²⁺ is 3d⁵."),
              ("Fe", False, "Fe dips (2962)."),
              ("Cr", False, "Mn's is higher."),
              ("V", False, "The lowest here."),
          ]),
          ("Fe's third value is lower than Mn's because", [
              ("removing an electron from Fe²⁺ (3d⁶) gives the stable 3d⁵", True, "So it's easier."),
              ("iron has fewer protons", False, "It has one more proton than Mn."),
              ("Fe²⁺ is 3d⁵", False, "Fe²⁺ is 3d⁶."),
              ("iron is a non-metal", False, "It's a metal."),
          ]),
          ("Cr has a high second ionisation enthalpy because Cr⁺ is", [
              ("3d⁵", True, "Breaking a half-filled subshell."),
              ("3d⁴ 4s¹", False, "Cr⁺ is [Ar] 3d⁵."),
              ("3d¹⁰", False, "That's Cu⁺."),
              ("3d³", False, "Recount: Cr is 3d⁵ 4s¹, Cr⁺ is 3d⁵."),
          ]),
          ("This data helps explain why", [
              ("Fe²⁺ salts are slowly oxidised to Fe³⁺ in air", True, "Fe³⁺ (d⁵) is stable."),
              ("Mn²⁺ is easily oxidised to Mn³⁺", False, "Mn²⁺ resists oxidation."),
              ("Cr is the densest element", False, "Unrelated."),
              ("Zn is coloured", False, "Zn compounds are white."),
          ])]),
    CASE(TO, "case-mn-states", "average",
         "Manganese compounds in a lab: MnSO₄ (pale pink), MnO₂ (black), K₂MnO₄ (green), KMnO₄ (purple), Mn₂O₇ (green oil).",
         [("The oxidation state of Mn in MnO₂ is", [
              ("+4", True, "x − 4 = 0."),
              ("+2", False, "That's MnSO₄."),
              ("+6", False, "That's K₂MnO₄."),
              ("+7", False, "That's KMnO₄."),
          ]),
          ("Which compound shows Mn's highest oxidation state, as an oxide?", [
              ("Mn₂O₇", True, "+7."),
              ("MnO₂", False, "+4."),
              ("K₂MnO₄", False, "+6, and it's not an oxide."),
              ("MnSO₄", False, "+2."),
          ]),
          ("Mn₂O₇ is", [
              ("an acidic, covalent oxide", True, "High oxidation state oxides are acidic."),
              ("a basic, ionic oxide", False, "Low-state oxides like MnO are basic."),
              ("amphoteric", False, "Mn₂O₇ is acidic."),
              ("neutral", False, "It's acidic."),
          ]),
          ("In acid, K₂MnO₄ changes to KMnO₄ and MnO₂. This is", [
              ("disproportionation", True, "Mn(+6) goes to +7 and +4."),
              ("hydrolysis only", False, "Oxidation states change."),
              ("simple reduction", False, "Some Mn is oxidised too."),
              ("neutralisation", False, "Redox occurs."),
          ])]),
    CASE(LA, "case-lanthanoid-sep", "average",
         "Monazite sand from the Kerala coast contains a mixture of lanthanoids. Ionic radii: La³⁺ 103 pm, Ce³⁺ 102 pm, Gd³⁺ 94 pm, Lu³⁺ 86 pm. Separating them takes many repeated steps.",
         [("They are hard to separate because", [
              ("their ions have very similar sizes and charges", True, "So similar chemistry."),
              ("they are all gases", False, "They're metals."),
              ("they are all radioactive", False, "Only Pm is."),
              ("they don't form compounds", False, "They form many."),
          ]),
          ("The steady fall in radius is the", [
              ("lanthanoid contraction", True, "La³⁺ 103 → Lu³⁺ 86 pm."),
              ("inert pair effect", False, "That's a p-block idea."),
              ("actinoid contraction", False, "That's for actinoids."),
              ("Jahn–Teller effect", False, "Not this."),
          ]),
          ("Its cause is", [
              ("poor shielding by 4f electrons", True, "Effective nuclear charge rises."),
              ("strong shielding by 4f electrons", False, "Shielding is poor."),
              ("loss of 6s electrons", False, "Not the cause."),
              ("increasing mass", False, "Mass doesn't shrink atoms."),
          ]),
          ("A consequence elsewhere in the periodic table is that", [
              ("Zr and Hf have almost the same radius", True, "160 and 159 pm."),
              ("Hf is much larger than Zr", False, "The contraction cancels the increase."),
              ("Fe is denser than Os", False, "Os is denser."),
              ("Cu is a lanthanoid", False, "No."),
          ])]),
    CASE(TC, "case-solutions", "average",
         "A teacher shows aqueous solutions of five salts: CuSO₄ (blue), NiSO₄ (green), FeCl₃ (yellow), ZnSO₄ (colourless) and TiCl₄ (colourless, fuming).",
         [("ZnSO₄ is colourless because Zn²⁺ is", [
              ("3d¹⁰", True, "No d–d transition."),
              ("3d⁵", False, "That's Mn²⁺ or Fe³⁺."),
              ("3d⁹", False, "That's Cu²⁺, which is blue."),
              ("3d⁰", False, "That's Ti⁴⁺ or Sc³⁺."),
          ]),
          ("CuSO₄ solution looks blue because Cu²⁺", [
              ("absorbs orange-red light", True, "Blue is the complementary colour."),
              ("absorbs blue light", False, "You see what's not absorbed."),
              ("has no d electrons", False, "It's 3d⁹."),
              ("emits blue light", False, "It absorbs, not emits."),
          ]),
          ("Ti⁴⁺ compounds are colourless because Ti⁴⁺ is", [
              ("3d⁰", True, "No d electrons to excite."),
              ("3d¹", False, "That's Ti³⁺ (purple)."),
              ("3d¹⁰", False, "Ti⁴⁺ has lost all four valence electrons."),
              ("3d²", False, "That's Ti²⁺."),
          ]),
          ("The colour of a transition metal ion depends on", [
              ("the ligands around it, which set the d-orbital splitting", True, "Different ligands, different colours."),
              ("only the metal's mass", False, "Splitting depends on ligands."),
              ("the container", False, "No."),
              ("nothing: each ion has one fixed colour", False, "Ligands change it."),
          ])]),
    Q(TE, "e-full", 5, "average", "Discuss the trend in E°(M²⁺/M) across the 3d series and explain the irregular values for Mn, Ni, Zn and Cu. What do E°(Mn³⁺/Mn²⁺) = +1.57 V and E°(Cr³⁺/Cr²⁺) = −0.41 V tell you about Mn³⁺ and Cr²⁺?",
      "E°(M²⁺/M) generally becomes less negative across the series, because the sum of the first and second ionisation enthalpies increases.\n"
      "Mn and Zn have more negative values than expected, because Mn²⁺ (3d⁵) and Zn²⁺ (3d¹⁰) have specially stable configurations.\n"
      "Ni has a more negative value because Ni²⁺ has the most negative hydration enthalpy; Cu has a positive value (+0.34 V), because its high atomisation and ionisation enthalpies aren't balanced by hydration.\n"
      "The large positive E°(Mn³⁺/Mn²⁺) shows Mn³⁺ is a strong oxidising agent, readily gaining an electron to become the stable d⁵ Mn²⁺.\n"
      "The negative E°(Cr³⁺/Cr²⁺) shows Cr²⁺ is a strong reducing agent, readily losing an electron to form Cr³⁺ with its stable half-filled t₂g³ level."),
    Q(TO, "ox-full", 5, "average", "Why do transition elements show variable oxidation states? Explain why Sc shows only +3 and Zn only +2, why Mn shows the most states, and what disproportionation is, with an example.",
      "Transition elements show variable oxidation states because their (n−1)d and ns electrons are close in energy, so different numbers of them can be used in bonding.\n"
      "Scandium shows only +3 because losing all three valence electrons gives the stable [Ar] core; zinc shows only +2 because its 3d¹⁰ electrons are not used.\n"
      "Manganese (3d⁵ 4s²) has the largest number of electrons available in the middle of the series, so it shows all states from +2 to +7.\n"
      "Disproportionation is a reaction in which an element in one oxidation state is simultaneously oxidised and reduced.\n"
      "For example, 2Cu⁺ → Cu²⁺ + Cu in aqueous solution, or 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O."),
    Q(DP, "kmno4-full", 5, "average", "Describe the preparation of KMnO₄ from MnO₂. Write half-equations for permanganate acting as an oxidising agent in acid and in neutral solution, and give one reaction in each medium.",
      "MnO₂ is fused with KOH and an oxidising agent to give K₂MnO₄: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.\n"
      "Manganate disproportionates in acid to permanganate (3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O), or is oxidised electrolytically.\n"
      "In acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; in neutral solution: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻.\n"
      "In acid it oxidises iron(II): 5Fe²⁺ + MnO₄⁻ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.\n"
      "In neutral or faintly alkaline solution it oxidises iodide to iodate: 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻."),
    Q(TP, "physical-full", 5, "average", "Discuss the trends in (a) melting point and enthalpy of atomisation, (b) atomic radius, and (c) density across the 3d series, and (d) explain why 4d and 5d elements of a group have similar radii.",
      "(a) Melting points and enthalpies of atomisation are high and peak in the middle of the series, because the number of unpaired d electrons available for metallic bonding is greatest there.\n"
      "Mn dips because of its stable 3d⁵, and Zn is very low because its 3d¹⁰ electrons are paired.\n"
      "(b) Atomic radius decreases slowly across the series, because the added 3d electron shields poorly while the nuclear charge rises.\n"
      "(c) Density increases across the series (Ti about 4.5 to Cu 8.9 g cm⁻³), because mass rises while size falls.\n"
      "(d) The lanthanoid contraction, caused by poor 4f shielding, cancels the expected increase in size, so 5d and 4d elements (Hf and Zr) have nearly equal radii."),
    Q(AC, "actinoid-full", 5, "average", "Write a note on the actinoids: their range, electronic configuration, oxidation states, radioactivity and the actinoid contraction.",
      "The actinoids are the 14 elements from thorium (Z = 90) to lawrencium (Z = 103), in which 5f orbitals are progressively filled.\n"
      "Their configurations are irregular, because the 5f and 6d levels are close in energy, for example U [Rn] 5f³ 6d¹ 7s².\n"
      "They show a wide range of oxidation states (up to +7 for Np); +3 is common, but higher states are more stable early in the series (Th +4, U +6).\n"
      "All actinoids are radioactive, and the later ones have very short half-lives and are available only in tiny amounts.\n"
      "The actinoid contraction, the steady decrease in size across the series, is greater from element to element than the lanthanoid contraction because 5f electrons shield poorly."),

    # ===================== DIFFICULT =====================
    M(TM, "manganate", 1, "difficult", "The spin-only magnetic moment of manganese in K₂MnO₄ is", [
        ("1.73 BM", True, "Mn(+6) is 3d¹: one unpaired electron."),
        ("0 BM", False, "That's permanganate (Mn +7, d⁰)."),
        ("5.92 BM", False, "That's Mn²⁺ (d⁵)."),
        ("3.87 BM", False, "That's d³."),
    ]),
    M(DP, "h2s", 1, "difficult", "In acid, one mole of $\\ce{K2Cr2O7}$ oxidises how many moles of H₂S to sulphur?", [
        ("3", True, "6 e⁻ accepted ÷ 2 e⁻ per H₂S."),
        ("6", False, "Each H₂S gives two electrons."),
        ("2", False, "Six electrons, two per H₂S: three."),
        ("1", False, "Count electrons: 6 against 2."),
    ]),
    M(TO, "cr3", 1, "difficult", "In which compound is chromium in the +3 state?", [
        ("$\\ce{K3[Cr(C2O4)3]}$", True, "x + 3(−2) = −3."),
        ("$\\ce{CrO3}$", False, "+6."),
        ("$\\ce{K2CrO4}$", False, "+6."),
        ("$\\ce{CrO2Cl2}$", False, "+6."),
    ]),
    M(TE, "disprop", 1, "difficult", "E°(Cu⁺/Cu) = +0.52 V and E°(Cu²⁺/Cu⁺) = +0.16 V. In water, Cu⁺", [
        ("disproportionates to Cu²⁺ and Cu", True, "E°cell = 0.52 − 0.16 = +0.36 V."),
        ("is stable indefinitely", False, "The positive E°cell shows it disproportionates."),
        ("is oxidised to Cu³⁺", False, "Copper(III) isn't formed."),
        ("is reduced to Cu²⁺", False, "Cu⁺ → Cu²⁺ is oxidation."),
    ]),
    M(LA, "colourless-ln", 1, "difficult", "Which lanthanoid ion is colourless?", [
        ("Lu³⁺", True, "4f¹⁴: no f–f transition."),
        ("Nd³⁺", False, "4f³: coloured."),
        ("Pr³⁺", False, "4f²: green."),
        ("Sm³⁺", False, "4f⁵: coloured."),
    ]),
    AR(TO, "ar-mnf4", "difficult",
       "Manganese's highest fluoride is MnF₄, but its highest oxide is Mn₂O₇.",
       "Oxygen can form multiple bonds with the metal.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(TC, "ar-kmno4", "difficult",
       "KMnO₄ is intensely coloured.",
       "Mn in KMnO₄ has unpaired d electrons that undergo d–d transitions.", 2, [
        "R is false: Mn(+7) is d⁰; the colour is charge transfer.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(TP, "ar-5d", "difficult",
       "Atoms of the 5d series are much larger than those of the 4d series.",
       "The lanthanoid contraction occurs between the 4d and 5d series.", 3, [
        "A is false: they're about the same size.", "A is false.", "A is false, R is true.",
        "Correct. A is false because of R.",
    ]),
    AR(TK, "ar-fe-haber", "difficult",
       "Iron is used as a catalyst in the Haber process.",
       "Iron is ferromagnetic.", 1, [
        "R doesn't explain A: iron catalyses by adsorbing N₂ and H₂ on its surface.",
        "Correct. Both true; R is irrelevant.",
        "R is true.", "A is true.",
    ]),
    AR(AC, "ar-contraction", "difficult",
       "The actinoid contraction is greater from element to element than the lanthanoid contraction.",
       "5f electrons shield one another more poorly than 4f electrons.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(TM, "identify", 2, "difficult", "A divalent ion of the 3d series has a spin-only moment of 5.92 BM. Identify it and write its configuration.",
      "√(n(n + 2)) = 5.92 gives n = 5 unpaired electrons, so the ion is d⁵.\n"
      "The 3d M²⁺ ion with five d electrons is Mn²⁺, [Ar] 3d⁵."),
    Q(DP, "h2s-eq", 2, "difficult", "Write a balanced ionic equation for the oxidation of hydrogen sulphide by acidified dichromate.",
      "Cr₂O₇²⁻ takes six electrons (to 2Cr³⁺) and each H₂S gives two (to S), so three H₂S react per dichromate.\n"
      "Cr₂O₇²⁻ + 3H₂S + 8H⁺ → 2Cr³⁺ + 3S + 7H₂O."),
    Q(TE, "cu-plus", 2, "difficult", "Why is Cu⁺ unstable in aqueous solution, although Cu⁺ has a stable 3d¹⁰ configuration?",
      "Cu²⁺ is smaller and more highly charged than Cu⁺, so its hydration enthalpy is much more negative.\n"
      "This large hydration enthalpy more than compensates for copper's second ionisation enthalpy, so 2Cu⁺ → Cu²⁺ + Cu is favourable in water."),
    Q(DC, "silver", 2, "difficult", "Silver has the configuration [Kr] 4d¹⁰ 5s¹. Why is it regarded as a transition element?",
      "Silver can form Ag²⁺, with the configuration [Kr] 4d⁹, which has an incompletely filled d subshell.\n"
      "Since it has an incomplete d subshell in one of its oxidation states, it is a transition element."),
    Q(TO, "four-states", 2, "difficult", "Find the oxidation state of the metal in (a) VO₂⁺, (b) CrO₄²⁻, (c) MnO₄²⁻ and (d) [Fe(CO)₅].",
      "(a) V: x − 4 = +1, so +5; (b) Cr: x − 8 = −2, so +6.\n"
      "(c) Mn: x − 8 = −2, so +6; (d) Fe: CO is neutral, so 0."),
    Q(TI, "fe-mn-ox", 3, "difficult", "Fe²⁺ salts are slowly oxidised to Fe³⁺ in air, but Mn²⁺ salts are not easily oxidised to Mn³⁺. Explain using electronic configurations and ionisation enthalpies.",
      "Fe²⁺ is [Ar] 3d⁶; losing one electron gives Fe³⁺, [Ar] 3d⁵, a stable half-filled subshell, so the third ionisation enthalpy of iron is comparatively low.\n"
      "Mn²⁺ is already [Ar] 3d⁵; removing an electron destroys this stable arrangement, so manganese's third ionisation enthalpy is very high.\n"
      "Hence Fe²⁺ is readily oxidised to Fe³⁺, while Mn²⁺ resists oxidation (E°(Mn³⁺/Mn²⁺) is +1.57 V)."),
    Q(DP, "ferrous-oxalate", 3, "difficult", "What volume of 0.10 M KMnO₄ is needed to oxidise completely 50.0 mL of 0.10 M ferrous oxalate (FeC₂O₄) in acid solution?",
      "Both Fe²⁺ (→ Fe³⁺, 1 e⁻) and C₂O₄²⁻ (→ 2CO₂, 2 e⁻) are oxidised, so each FeC₂O₄ gives 3 electrons.\n"
      "Moles of FeC₂O₄ = 0.10 × 0.0500 = 5.0 × 10⁻³ mol, giving 1.5 × 10⁻² mol of electrons; each MnO₄⁻ accepts 5, so 3.0 × 10⁻³ mol MnO₄⁻.\n"
      "Volume = 3.0 × 10⁻³ ÷ 0.10 = 0.030 L = 30 mL."),
    Q(TM, "m3", 3, "difficult", "A tripositive ion M³⁺ of the 3d series has a spin-only moment of 3.87 BM and gives a violet solution. Identify the ion, write its configuration and say whether M²⁺ of the same metal would be a reducing or oxidising agent.",
      "√(n(n + 2)) = 3.87 gives n = 3, so the ion is 3d³.\n"
      "M³⁺ with 3d³ is Cr³⁺ ([Ar] 3d³), which gives violet solutions.\n"
      "Cr²⁺ (3d⁴) readily loses an electron to form Cr³⁺ with its stable t₂g³ arrangement, so Cr²⁺ is a strong reducing agent."),
    Q(LA, "eu-yb-ce", 3, "difficult", "Explain why Ce⁴⁺ is an oxidising agent, while Eu²⁺ and Yb²⁺ are reducing agents.",
      "The characteristic and most stable oxidation state of the lanthanoids is +3.\n"
      "Ce⁴⁺ ([Xe] 4f⁰) exists because of its noble gas configuration, but it readily gains an electron to return to Ce³⁺, so it is an oxidising agent (E° = +1.74 V).\n"
      "Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) form because of their half-filled and full f subshells, but they readily lose an electron to reach +3, so they are reducing agents."),
    Q(TK, "fe-cycle", 3, "difficult", "Fe³⁺ catalyses the reaction between iodide and peroxodisulphate ions. Write the two steps and explain why iron is a suitable catalyst.",
      "Step 1: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂.\n"
      "Step 2: 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻, which regenerates the catalyst.\n"
      "Iron is suitable because it switches easily between the +2 and +3 oxidation states, providing a pathway of lower activation energy than the direct reaction between two negative ions."),
    CASE(DP, "case-redox-mn", "difficult",
         "Permanganate behaves differently depending on the acidity. E° values: MnO₄⁻ + e⁻ → MnO₄²⁻, +0.56 V; MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O, +1.69 V; MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O, +1.52 V.",
         [("In strongly acid solution, permanganate is usually reduced to", [
              ("Mn²⁺", True, "Five electrons per MnO₄⁻."),
              ("MnO₂", False, "That's in neutral or faintly alkaline solution."),
              ("MnO₄²⁻", False, "That's in strongly alkaline solution."),
              ("Mn metal", False, "Not reduced that far."),
          ]),
          ("In neutral solution, iodide is oxidised by permanganate to", [
              ("iodate, IO₃⁻", True, "2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻."),
              ("iodine, I₂", False, "That happens in acid."),
              ("periodate", False, "It goes to iodate."),
              ("nothing", False, "It is oxidised."),
          ]),
          ("These data show that the oxidising power of permanganate depends on", [
              ("the hydrogen ion concentration", True, "H⁺ appears in the half-equations."),
              ("the colour of the solution", False, "Colour is a result, not a cause."),
              ("the amount of potassium", False, "K⁺ is a spectator."),
              ("nothing", False, "It depends on pH."),
          ]),
          ("Permanganate at [H⁺] = 1 should oxidise water but doesn't noticeably, because", [
              ("the reaction is extremely slow unless Mn²⁺ is present or it's heated", True, "Kinetics matter as well as E°."),
              ("water is a stronger oxidant", False, "That's not it."),
              ("E° is negative", False, "E° values are positive."),
              ("permanganate is unstable", False, "It's kinetics."),
          ])]),
    CASE(TM, "case-unknown", "difficult",
         "Three aqueous 3d ions were tested. X: 5.92 BM, pale pink. Y: 3.87 BM, pink. Z: 2.83 BM, green. Each is a divalent ion.",
         [("X is", [
              ("Mn²⁺", True, "d⁵, pale pink."),
              ("Fe³⁺", False, "Not divalent."),
              ("Co²⁺", False, "Co²⁺ is d⁷: 3.87 BM."),
              ("Cu²⁺", False, "1.73 BM."),
          ]),
          ("Y is", [
              ("Co²⁺", True, "d⁷: three unpaired, pink."),
              ("Cr²⁺", False, "d⁴: 4.90 BM."),
              ("V²⁺", False, "V²⁺ is d³ (3.87 BM) but violet, not pink."),
              ("Ni²⁺", False, "2.83 BM."),
          ]),
          ("Z is", [
              ("Ni²⁺", True, "d⁸: two unpaired, green."),
              ("Fe²⁺", False, "4.90 BM."),
              ("Cu²⁺", False, "1.73 BM, blue."),
              ("Zn²⁺", False, "0 BM, colourless."),
          ]),
          ("A d¹⁰ ion tested the same way would give", [
              ("0 BM and a colourless solution", True, "No unpaired electrons, no d–d transition."),
              ("5.92 BM", False, "That's d⁵."),
              ("1.73 BM and blue", False, "That's d⁹."),
              ("ferromagnetism", False, "Isolated ions aren't ferromagnetic."),
          ])]),
    CASE(TE, "case-m3-m2", "difficult",
         "E°(M³⁺/M²⁺) values (V): Ti −0.37, V −0.26, Cr −0.41, Mn +1.57, Fe +0.77, Co +1.97. E°(O₂, H⁺/H₂O) = +1.23 V.",
         [("Which M³⁺ ion can oxidise water to oxygen?", [
              ("Co³⁺", True, "1.97 > 1.23."),
              ("Fe³⁺", False, "0.77 < 1.23."),
              ("Cr³⁺", False, "Negative E°."),
              ("Ti³⁺", False, "Negative E°."),
          ]),
          ("The most stable +3 ion towards reduction is", [
              ("Cr³⁺", True, "Most negative E°(M³⁺/M²⁺)."),
              ("Co³⁺", False, "Most easily reduced."),
              ("Mn³⁺", False, "Easily reduced."),
              ("Fe³⁺", False, "Positive E°."),
          ]),
          ("The low value for Fe compared with Mn is because", [
              ("Fe³⁺ is 3d⁵, while Mn³⁺ is 3d⁴", True, "Fe³⁺ is stable; Mn³⁺ wants to become d⁵."),
              ("Fe is larger", False, "It's about configurations."),
              ("Fe³⁺ is 3d⁶", False, "Fe³⁺ is 3d⁵."),
              ("Mn³⁺ is 3d⁵", False, "Mn³⁺ is 3d⁴."),
          ]),
          ("Would Fe³⁺ oxidise iodide (E°(I₂/I⁻) = +0.54 V)?", [
              ("Yes: E°cell = +0.23 V", True, "0.77 − 0.54."),
              ("No: E°cell = −0.23 V", False, "Fe³⁺ is the oxidant: 0.77 − 0.54 is positive."),
              ("Yes: E°cell = +1.31 V", False, "Subtract, don't add."),
              ("No reaction is possible", False, "It is spontaneous."),
          ])]),
    CASE(LA, "case-contraction-data", "difficult",
         "Radii (pm): Ti 147, Zr 160, Hf 159; Ln³⁺: La 103, Gd 94, Lu 86. Ce⁴⁺/Ce³⁺ E° = +1.74 V. The hydroxides La(OH)₃ to Lu(OH)₃ were compared for basic strength.",
         [("Zr and Hf have nearly the same radius because", [
              ("the lanthanoid contraction cancels the expected increase", True, "14 lanthanoids come between them."),
              ("they're in different groups", False, "Same group (4)."),
              ("Hf has fewer electrons", False, "It has more."),
              ("of the inert pair effect", False, "That's p-block."),
          ]),
          ("From La³⁺ to Lu³⁺ the radius falls by about", [
              ("17 pm", True, "103 − 86."),
              ("1 pm", False, "That's Zr to Hf."),
              ("50 pm", False, "Too big."),
              ("0 pm", False, "It falls steadily."),
          ]),
          ("The most basic hydroxide is", [
              ("La(OH)₃", True, "Largest ion, most ionic bond."),
              ("Lu(OH)₃", False, "Least basic."),
              ("Gd(OH)₃", False, "In the middle."),
              ("All equally basic", False, "Basicity falls across the series."),
          ]),
          ("E°(Ce⁴⁺/Ce³⁺) = +1.74 V shows Ce⁴⁺ is", [
              ("a strong oxidising agent", True, "It's readily reduced to Ce³⁺."),
              ("a strong reducing agent", False, "A high positive E° means oxidising."),
              ("unreactive", False, "It reacts readily."),
              ("unstable as a solid only", False, "The E° refers to solution."),
          ])]),
    CASE(TO, "case-disprop", "difficult",
         "Two reactions: (1) green K₂MnO₄ solution turns purple with a brown precipitate when acidified; (2) Cu₂SO₄ dissolved in water gives a blue solution and a red-brown solid.",
         [("In (1), the products are", [
              ("MnO₄⁻ and MnO₂", True, "3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O."),
              ("Mn²⁺ and O₂", False, "Mn goes to +7 and +4."),
              ("MnO₄²⁻ and H₂", False, "Manganate is consumed."),
              ("Mn₂O₇ only", False, "MnO₂ precipitates."),
          ]),
          ("In (1), the oxidation states of Mn change from +6 to", [
              ("+7 and +4", True, "Simultaneous oxidation and reduction."),
              ("+2 only", False, "Not here."),
              ("+7 only", False, "Some goes to +4."),
              ("+3 and +5", False, "Products are MnO₄⁻ and MnO₂."),
          ]),
          ("In (2), the reaction is", [
              ("2Cu⁺ → Cu²⁺ + Cu", True, "Blue Cu²⁺ and copper metal."),
              ("Cu²⁺ + e⁻ → Cu⁺", False, "Cu⁺ is being destroyed."),
              ("Cu → Cu²⁺ + 2e⁻", False, "No metal was added."),
              ("no reaction", False, "Disproportionation occurs."),
          ]),
          ("Both reactions are examples of", [
              ("disproportionation", True, "One species oxidised and reduced."),
              ("hydrolysis only", False, "Oxidation states change."),
              ("complex formation", False, "Redox happens."),
              ("precipitation only", False, "Redox happens."),
          ])]),
    Q(TI, "ie-full", 5, "difficult", "Discuss the trends in the first, second and third ionisation enthalpies across the 3d series. Explain the high ΔiH₂ of Cr and Cu, the high ΔiH₃ of Mn, the low ΔiH₃ of Fe and the high ΔiH₁ of Zn, and say how these relate to the stability of oxidation states.",
      "Ionisation enthalpies rise only gradually across the series, because each added 3d electron partly shields the outer electrons from the increasing nuclear charge.\n"
      "ΔiH₂ is high for Cr and Cu because Cr⁺ (3d⁵) and Cu⁺ (3d¹⁰) have stable configurations that the second ionisation must break.\n"
      "ΔiH₃ is high for Mn because Mn²⁺ is 3d⁵, but low for Fe because Fe²⁺ (3d⁶) reaches the stable 3d⁵ on losing one electron.\n"
      "ΔiH₁ of Zn is high because the electron comes from a full 4s² over a full 3d¹⁰.\n"
      "So Mn²⁺ is stable and hard to oxidise, while Fe²⁺ is easily oxidised to Fe³⁺; ion stability also depends on lattice and hydration enthalpies."),
    Q(TM, "mag-full", 5, "difficult", "Distinguish between paramagnetic, diamagnetic and ferromagnetic substances. Write the spin-only formula and calculate the moments of V³⁺, Fe²⁺ and Cu²⁺ (V 23, Fe 26, Cu 29). Why is KMnO₄ diamagnetic but K₂MnO₄ paramagnetic?",
      "Paramagnetic substances are attracted into a magnetic field because they have unpaired electrons; diamagnetic substances, with all electrons paired, are weakly repelled; ferromagnetic substances such as Fe, Co and Ni are very strongly attracted because their moments align in domains.\n"
      "The spin-only magnetic moment is μ = √(n(n + 2)) BM, where n is the number of unpaired electrons.\n"
      "V³⁺ is 3d², so μ = √8 = 2.83 BM; Fe²⁺ is 3d⁶ (4 unpaired), so μ = √24 = 4.90 BM; Cu²⁺ is 3d⁹, so μ = √3 = 1.73 BM.\n"
      "In KMnO₄, Mn is +7 (3d⁰), with no unpaired electrons, so it is diamagnetic.\n"
      "In K₂MnO₄, Mn is +6 (3d¹), with one unpaired electron, so it is paramagnetic."),
    Q(DP, "chromium-full", 5, "difficult", "(a) Give the equations for converting chromite to potassium dichromate. (b) Explain the effect of pH on a dichromate solution. (c) What volume of 0.020 M K₂Cr₂O₇ is needed to oxidise 30.0 mL of 0.10 M FeSO₄ in acid?",
      "(a) 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂; then 2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O; then Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl.\n"
      "(b) In alkali orange dichromate changes to yellow chromate (Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O), and acid reverses this; chromium stays +6.\n"
      "(c) Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O, so 1 mol dichromate oxidises 6 mol Fe²⁺.\n"
      "Moles of Fe²⁺ = 0.10 × 0.0300 = 3.0 × 10⁻³ mol, so moles of dichromate = 5.0 × 10⁻⁴ mol.\n"
      "Volume = 5.0 × 10⁻⁴ ÷ 0.020 = 0.025 L = 25 mL."),
    Q(LA, "la-ac-compare", 5, "difficult", "Compare the lanthanoids and actinoids under five headings: orbitals filled, oxidation states, contraction, radioactivity and reactivity of the metals.",
      "Orbitals: lanthanoids fill the 4f orbitals, while actinoids fill the 5f orbitals.\n"
      "Oxidation states: lanthanoids show mainly +3 (with some +2 and +4), while actinoids show a wider range up to +7, since 5f, 6d and 7s are close in energy.\n"
      "Contraction: both contract across the series, but the actinoid contraction is greater from element to element because 5f electrons shield more poorly.\n"
      "Radioactivity: only promethium among the lanthanoids is radioactive, whereas all actinoids are radioactive.\n"
      "Reactivity: lanthanoids are reactive metals that liberate hydrogen from acids, and actinoids are highly reactive, especially when finely divided."),
    Q(TK, "catalyst-full", 5, "difficult", "Explain the catalytic activity of transition metals and their compounds in terms of (a) variable oxidation states and (b) surface bonding. Illustrate each with an example, and give three industrial catalysts with the processes they are used in.",
      "(a) Transition metals can change their oxidation state and return to it, so they can carry electrons between reactants.\n"
      "For example, Fe³⁺ catalyses I⁻ + S₂O₈²⁻: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻.\n"
      "(b) Their surfaces form temporary bonds with reactant molecules using 3d and 4s electrons, increasing reactant concentration at the surface and weakening bonds, which lowers the activation energy.\n"
      "For example, finely divided iron adsorbs N₂ and H₂ in the Haber process.\n"
      "Industrial catalysts: V₂O₅ in the contact process, nickel in the hydrogenation of oils, and TiCl₄ with Al(CH₃)₃ (Ziegler) for polythene."),
]

build("chemistry-12", "d-and-f-block", QS)
