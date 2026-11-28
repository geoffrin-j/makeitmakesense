"""Class 12 Chemistry, Chapter 5 Coordination Compounds: practice bank (90 items, 5 per form × level).
Run: BANK_COURSE=chemistry-12 python3 scripts/practice/chemistry-12/coordination.py
Numericals (oxidation states, magnetic moments, Δo from wavelength) are checked in check() first."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

WT, LG, CT, FM, NM = "werner-theory", "ligands", "coordination-terms", "complex-formulas", "naming-complexes"
GI, OI, SI = "geometrical-isomerism", "optical-isomerism", "structural-isomerism"
VB, MG, CF, CL, MC, AP = "valence-bond-theory", "complex-magnetism", "crystal-field-theory", "complex-colour", "metal-carbonyls", "complex-applications"


def check():
    mu = lambda n: math.sqrt(n * (n + 2))
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    assert [round(mu(n), 2) for n in range(1, 6)] == [1.73, 2.83, 3.87, 4.9, 5.92]
    h, c, NA = 6.626e-34, 3.0e8, 6.022e23
    assert near(h * c / 600e-9, 3.31e-19) and near(h * c / 600e-9 * NA / 1000, 199.5)
    assert near(h * c / 498e-9 * NA / 1000, 240, 0.01)
    # oxidation states: complex charge = x + ligand charges
    assert 3 + 3 * -2 == -3          # K3[Fe(C2O4)3]
    assert 3 + 2 * 0 - 2 == 1        # [Co(en)2(C2O4)]+
    assert 3 - 1 - 1 == 1            # [Co(NH3)4Cl(NO2)]+
    assert 3 - 1 == 2                # [Co(NH3)4(H2O)Cl]2+, sulfate salt
    assert 4 - 6 == -2               # K2[PtCl6]
    assert 1 - 2 == -1               # Na[Ag(CN)2]
    assert 3 - 6 == -3               # K3[Cr(CN)6], Na3[Co(NO2)6]
    assert 2 - 4 == -2               # Na2[Zn(OH)4]


check()

QS = [
    # ===================== EASY =====================
    M(LG, "didentate", 1, "easy", "Which of these is a didentate ligand?", [
        ("Ethane-1,2-diamine (en)", True, "It binds through both of its nitrogen atoms."),
        ("Ammonia", False, "NH₃ has one donor atom: unidentate."),
        ("Chloride ion", False, "Cl⁻ is unidentate."),
        ("EDTA⁴⁻", False, "EDTA is hexadentate: six donor atoms."),
    ]),
    M(CT, "cn-six", 1, "easy", "The coordination number of cobalt in $\\ce{[Co(NH3)6]^3+}$ is", [
        ("6", True, "Six unidentate NH₃ ligands."),
        ("3", False, "That's cobalt's oxidation state."),
        ("9", False, "Don't add the charge to the number of ligands."),
        ("4", False, "Count the NH₃ molecules: six."),
    ]),
    M(NM, "ammine", 1, "easy", "In the name of a complex, the ligand NH₃ is called", [
        ("ammine", True, "With a double m."),
        ("amine", False, "Amines are organic compounds; the ligand is ammine."),
        ("ammonia", False, "The ligand has the special name ammine."),
        ("amido", False, "Amido is NH₂⁻, not NH₃."),
    ]),
    M(GI, "tetra-none", 1, "easy", "Complexes of which shape never show geometrical isomerism with unidentate ligands?", [
        ("Tetrahedral", True, "All four positions are adjacent to each other, so there's only one arrangement."),
        ("Square planar", False, "Square planar [MX₂L₂] has cis and trans forms."),
        ("Octahedral", False, "Octahedral complexes show cis/trans and fac/mer isomers."),
        ("All shapes show it", False, "Tetrahedral complexes don't."),
    ]),
    M(AP, "haemoglobin", 1, "easy", "Haemoglobin, the oxygen carrier in blood, is a coordination compound of", [
        ("iron", True, "The haem unit holds an iron ion."),
        ("magnesium", False, "Magnesium is in chlorophyll."),
        ("cobalt", False, "Cobalt is in vitamin B₁₂."),
        ("copper", False, "Haemoglobin contains iron."),
    ]),
    AR(WT, "ar-mohr", "easy",
       "An aqueous solution of Mohr's salt gives the test for Fe²⁺ ions.",
       "Double salts dissociate completely into simple ions in water.", 0, [
        "Correct. Mohr's salt is a double salt, so it releases free Fe²⁺.",
        "R is exactly why Fe²⁺ is present.",
        "R is true.",
        "A is true.",
    ]),
    AR(LG, "ar-edta", "easy",
       "EDTA⁴⁻ is a hexadentate ligand.",
       "EDTA⁴⁻ can bind to a metal ion through two nitrogen and four oxygen atoms.", 0, [
        "Correct. Six donor atoms make it hexadentate.",
        "R explains why it's called hexadentate.",
        "R is true.",
        "A is true.",
    ]),
    AR(FM, "ar-brackets", "easy",
       "In $\\ce{[Co(NH3)6]Cl3}$, the coordination entity is enclosed in square brackets.",
       "Counter ions are written inside the square brackets.", 2, [
        "R is false: counter ions are written outside the brackets.",
        "R is false.",
        "Correct. A is true; R is false: the Cl⁻ counter ions are outside the brackets.",
        "A is true.",
    ]),
    AR(MC, "ar-ni0", "easy",
       "Nickel is in the zero oxidation state in $\\ce{[Ni(CO)4]}$.",
       "CO is a neutral ligand and the complex carries no charge.", 0, [
        "Correct. x + 4(0) = 0, so x = 0.",
        "R gives exactly the calculation for A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CL, "ar-anhydrous", "easy",
       "Anhydrous copper sulphate is blue.",
       "In the absence of ligands, crystal field splitting does not occur.", 3, [
        "A is false: anhydrous CuSO₄ is white.",
        "A is false.",
        "A is false; R is true.",
        "Correct. A is false (it's white; the pentahydrate is blue), but R is true.",
    ]),
    Q(WT, "double-vs-complex", 2, "easy", "How does a double salt differ from a complex? Give one example of each.",
      "A double salt, such as Mohr's salt FeSO₄·(NH₄)₂SO₄·6H₂O, dissociates completely into simple ions when dissolved in water.\n"
      "A complex, such as K₄[Fe(CN)₆], contains a complex ion ([Fe(CN)₆]⁴⁻) that does not dissociate into its simple ions in water."),
    Q(CT, "cn-sphere", 2, "easy", "Define coordination number and coordination sphere, with an example.",
      "Coordination number is the number of ligand donor atoms bonded directly to the central metal atom or ion; it is 6 for Fe in [Fe(CN)₆]⁴⁻.\n"
      "The coordination sphere is the central atom with its ligands, enclosed in square brackets: [Fe(CN)₆]⁴⁻ in K₄[Fe(CN)₆], with K⁺ as counter ions."),
    Q(NM, "two-names", 2, "easy", "Write the IUPAC names of $\\ce{[Co(NH3)6]Cl3}$ and $\\ce{K2[PtCl6]}$.",
      "[Co(NH₃)₆]Cl₃ is hexaamminecobalt(III) chloride.\n"
      "K₂[PtCl₆] is potassium hexachloridoplatinate(IV), since x − 6 = −2 gives Pt(IV) and the complex is an anion."),
    Q(OI, "enantiomers", 2, "easy", "What are enantiomers? Name one complex that shows optical isomerism.",
      "Enantiomers are optical isomers: mirror images that cannot be superimposed on each other and rotate plane-polarised light in opposite directions.\n"
      "For example, [Co(en)₃]³⁺ exists as d and l forms (or cis-[CoCl₂(en)₂]⁺)."),
    Q(AP, "bio-metals", 2, "easy", "Name the metal present in (a) chlorophyll and (b) vitamin B₁₂, and state the role of each compound.",
      "(a) Chlorophyll is a complex of magnesium; it is the pigment responsible for photosynthesis.\n"
      "(b) Vitamin B₁₂ (cyanocobalamin) is a complex of cobalt; it prevents pernicious anaemia."),
    Q(LG, "denticity-types", 3, "easy", "Define unidentate, didentate and ambidentate ligands, with one example of each.",
      "A unidentate ligand binds to the metal through one donor atom, e.g. NH₃ or Cl⁻.\n"
      "A didentate ligand binds through two donor atoms at the same time, e.g. ethane-1,2-diamine (en) or oxalate.\n"
      "An ambidentate ligand has two different donor atoms, either of which can bind (one at a time), e.g. NO₂⁻ (through N or O) or SCN⁻."),
    Q(FM, "write-three", 3, "easy", "Write the formulas of (a) hexaamminechromium(III) chloride, (b) sodium hexanitrito-N-cobaltate(III), (c) diamminesilver(I) chloride.",
      "(a) Cr³⁺ with six neutral NH₃ gives a +3 entity, so the formula is [Cr(NH₃)₆]Cl₃.\n"
      "(b) Co³⁺ with six NO₂⁻ gives a −3 entity, so the formula is Na₃[Co(NO₂)₆].\n"
      "(c) Ag⁺ with two NH₃ gives a +1 entity, so the formula is [Ag(NH₃)₂]Cl."),
    Q(SI, "name-type", 3, "easy", "Name the type of isomerism shown by each pair: (a) $\\ce{[Co(NH3)5(NO2)]^2+}$ and $\\ce{[Co(NH3)5(ONO)]^2+}$, (b) $\\ce{[Co(NH3)6][Cr(CN)6]}$ and $\\ce{[Cr(NH3)6][Co(CN)6]}$, (c) $\\ce{[Cr(H2O)6]Cl3}$ and $\\ce{[Cr(H2O)5Cl]Cl2.H2O}$.",
      "(a) Linkage isomerism: the nitrite ligand bonds through N in one and through O in the other.\n"
      "(b) Coordination isomerism: the ligands are interchanged between the two metal ions.\n"
      "(c) Solvate (hydrate) isomerism: water is a ligand in one and water of crystallisation in the other."),
    Q(CF, "splitting", 3, "easy", "What is crystal field splitting? Which d orbitals are raised in energy in an octahedral complex, and why?",
      "Crystal field splitting is the splitting of the five degenerate d orbitals of a metal ion into sets of different energy when ligands surround it in a definite geometry.\n"
      "In an octahedral complex the e_g orbitals, d_{x²−y²} and d_{z²}, are raised in energy, while the t₂g orbitals are lowered.\n"
      "The e_g orbitals point along the axes towards the ligands, so their electrons are repelled more by the ligands' negative charges."),
    Q(MG, "spin-only", 3, "easy", "Write the spin-only formula for the magnetic moment of a complex. Calculate it for complexes with 1 and with 3 unpaired electrons.",
      "The spin-only magnetic moment is μ = √(n(n+2)) BM, where n is the number of unpaired electrons.\n"
      "For n = 1, μ = √3 ≈ 1.73 BM.\n"
      "For n = 3, μ = √15 ≈ 3.87 BM."),
    CASE(WT, "case-pt", "easy",
         "Werner also studied platinum(IV) chloride–ammonia compounds. With excess silver nitrate, one mole of PtCl₄·6NH₃ gave 4 mol of AgCl, PtCl₄·5NH₃ gave 3 mol, PtCl₄·4NH₃ gave 2 mol, and PtCl₄·2NH₃ gave none. Platinum holds six groups in each.",
         [("The formula of PtCl₄·5NH₃ is", [
              ("$\\ce{[PtCl(NH3)5]Cl3}$", True, "Three Cl⁻ are free; one Cl⁻ and five NH₃ are on Pt."),
              ("$\\ce{[Pt(NH3)5]Cl4}$", False, "That would give 4 mol AgCl and only 5 groups on Pt."),
              ("$\\ce{[PtCl3(NH3)5]Cl}$", False, "That puts 8 groups on Pt and gives 1 mol AgCl."),
              ("$\\ce{[PtCl2(NH3)4]Cl2}$", False, "That's PtCl₄·4NH₃."),
          ]),
          ("The secondary valence of platinum in these compounds is", [
              ("6", True, "Six groups bonded directly to Pt."),
              ("4", False, "That's the primary valence (oxidation state +4)."),
              ("2", False, "Count the groups bonded to Pt: six."),
              ("10", False, "Primary and secondary valences aren't added."),
          ]),
          ("How many ions does one formula unit of PtCl₄·4NH₃ give in water?", [
              ("3", True, "[PtCl₂(NH₃)₄]²⁺ and 2 Cl⁻."),
              ("2", False, "The complex ion plus two Cl⁻ makes three."),
              ("5", False, "Only the two free Cl⁻ separate from the complex ion."),
              ("1", False, "Two Cl⁻ are free, so it is an electrolyte."),
          ]),
          ("PtCl₄·2NH₃ gives no AgCl. It is", [
              ("a neutral complex, $\\ce{[PtCl4(NH3)2]}$, a non-electrolyte", True, "All four Cl are bonded to Pt."),
              ("a double salt", False, "A double salt would release free Cl⁻."),
              ("$\\ce{[Pt(NH3)2]Cl4}$", False, "That would give 4 mol AgCl."),
              ("insoluble in water", False, "It's not about solubility: no chloride ions are free."),
          ])]),
    CASE(NM, "case-names", "easy",
         "In IUPAC names of complexes, the cation is named first, ligands are named alphabetically before the metal, anionic ligands end in -o (-ido), and the oxidation state of the metal is shown in Roman numerals. In a complex anion, the metal's name ends in -ate.",
         [("The name of $\\ce{[Cr(H2O)6]Cl3}$ is", [
              ("hexaaquachromium(III) chloride", True, "Six aqua ligands, Cr(III), chloride counter ions."),
              ("hexaaquachromate(III) chloride", False, "The complex is a cation, so no -ate."),
              ("hexawaterchromium(III) chloride", False, "H₂O as a ligand is called aqua."),
              ("chromium(III) hexaaqua chloride", False, "Ligands come before the metal."),
          ]),
          ("In $\\ce{K3[Cr(CN)6]}$, chromium is named", [
              ("chromate(III)", True, "The complex is an anion; x − 6 = −3 gives +3."),
              ("chromium(III)", False, "The complex is an anion, so -ate is needed."),
              ("chromate(VI)", False, "x − 6 = −3, so x = +3."),
              ("chromium(VI)", False, "Check the charge: Cr is +3, and -ate is needed."),
          ]),
          ("The ligand Cl⁻ in a name is called", [
              ("chlorido", True, "Anionic ligands end in -o (2004: -ido)."),
              ("chloride", False, "Chloride is used for the counter ion, not the ligand."),
              ("chlorine", False, "That's the element."),
              ("chloro-ammine", False, "That's not a ligand name."),
          ]),
          ("The name of $\\ce{Na2[Zn(OH)4]}$ is", [
              ("sodium tetrahydroxidozincate(II)", True, "Anion, so zincate; x − 4 = −2 gives Zn(II)."),
              ("disodium tetrahydroxidozinc(II)", False, "Counter-ion numbers aren't named, and the anion needs -ate."),
              ("sodium tetrahydroxidozinc(II)", False, "The complex is an anion: zincate."),
              ("tetrahydroxidozincate(II) sodium", False, "The cation is named first."),
          ])]),
    CASE(GI, "case-cisplatin", "easy",
         "Cisplatin, cis-$\\ce{[PtCl2(NH3)2]}$, is an anticancer drug. Its isomer transplatin is much less effective. Both are square planar complexes of platinum(II).",
         [("In cisplatin, the angle between the two Cl ligands is", [
              ("90°", True, "cis: adjacent positions."),
              ("180°", False, "That's trans."),
              ("109.5°", False, "That's a tetrahedral angle."),
              ("120°", False, "That's trigonal planar."),
          ]),
          ("Cisplatin and transplatin are", [
              ("geometrical isomers", True, "Same bonds, different arrangement in space."),
              ("linkage isomers", False, "No ambidentate ligand is involved."),
              ("ionisation isomers", False, "Both are neutral; no counter ions swap."),
              ("optical isomers", False, "They're not mirror images."),
          ]),
          ("If $\\ce{[PtCl2(NH3)2]}$ were tetrahedral, the number of geometrical isomers would be", [
              ("none", True, "In a tetrahedron every position is next to every other."),
              ("two", False, "Tetrahedral complexes show no cis/trans isomers."),
              ("three", False, "Tetrahedral complexes show no geometrical isomers."),
              ("four", False, "There's only one tetrahedral arrangement."),
          ]),
          ("The oxidation state of platinum in cisplatin is", [
              ("+2", True, "x + 2(−1) + 0 = 0."),
              ("+4", False, "Two Cl⁻ and neutral NH₃: x = +2."),
              ("0", False, "The two Cl⁻ must be balanced: +2."),
              ("+6", False, "Only the Cl⁻ ligands carry charge."),
          ])]),
    CASE(CL, "case-gems", "easy",
         "Ruby is aluminium oxide containing a small amount of Cr³⁺ ions in octahedral sites; in emerald, Cr³⁺ ions sit in octahedral sites in the mineral beryl. Both colours come from electrons jumping between split d orbitals of Cr³⁺ when visible light is absorbed.",
         [("The electron jumps described are called", [
              ("d–d transitions", True, "Between split d levels."),
              ("nuclear transitions", False, "The nucleus isn't involved."),
              ("s–p transitions", False, "The colour comes from the d orbitals."),
              ("ionisations", False, "The electron stays on the ion."),
          ]),
          ("Cr³⁺ has the configuration", [
              ("3d³", True, "Cr is 3d⁵4s¹; removing three electrons leaves 3d³."),
              ("3d⁶", False, "That's Cr³⁺ plus three electrons too many."),
              ("3d⁵", False, "That's Cr⁺."),
              ("3d⁰", False, "That would be Cr⁶⁺."),
          ]),
          ("A gem looks green because it", [
              ("absorbs other colours and transmits green", True, "We see the light that isn't absorbed."),
              ("absorbs green light", False, "Then green would be missing from what we see."),
              ("emits green light in the dark", False, "The colour is from absorption of white light."),
              ("contains green ligands", False, "Ligands aren't coloured themselves."),
          ]),
          ("In the absence of ligands, the d orbitals of Cr³⁺ would be", [
              ("degenerate, so no d–d colour", True, "No splitting, no d–d transition."),
              ("split more", False, "Splitting is caused by ligands."),
              ("empty", False, "Cr³⁺ still has three d electrons."),
              ("filled", False, "Cr³⁺ has only three d electrons."),
          ])]),
    CASE(AP, "case-hardness", "easy",
         "A water-testing lab estimates the hardness of tap water by titrating it with a solution of Na₂EDTA. Calcium and magnesium ions in the water form stable complexes with EDTA. A similar chelating reagent, dimethylglyoxime (DMG), is used to detect nickel ions.",
         [("The ions responsible for hardness are", [
              ("Ca²⁺ and Mg²⁺", True, "They form stable EDTA complexes."),
              ("Na⁺ and K⁺", False, "These don't cause hardness."),
              ("Cl⁻ and SO₄²⁻", False, "Hardness is due to metal ions."),
              ("Fe²⁺ and Cu²⁺", False, "The main hardness ions are Ca²⁺ and Mg²⁺."),
          ]),
          ("EDTA is a", [
              ("hexadentate ligand", True, "Two N and four O donor atoms."),
              ("unidentate ligand", False, "It has six donor atoms."),
              ("ambidentate ligand", False, "It binds through all six donor atoms at once."),
              ("neutral ligand", False, "EDTA⁴⁻ carries a 4− charge."),
          ]),
          ("Calcium and magnesium can be estimated separately because their EDTA complexes", [
              ("have different stability constants", True, "That allows selective estimation."),
              ("have different colours in water", False, "The basis is their different stability."),
              ("contain different ligands", False, "Both are EDTA complexes."),
              ("have different coordination numbers", False, "The difference used is their stability."),
          ]),
          ("DMG is used to detect", [
              ("Ni²⁺ ions", True, "It forms a characteristic coloured complex with nickel."),
              ("Cl⁻ ions", False, "DMG reacts with nickel."),
              ("hardness", False, "Hardness is estimated with EDTA."),
              ("Ca²⁺ ions", False, "DMG is a nickel reagent."),
          ])]),
    Q(WT, "full-werner", 5, "easy",
      "State the main postulates of Werner's theory. Use them to explain why one mole each of CoCl₃·6NH₃, CoCl₃·5NH₃ and CoCl₃·4NH₃ gives 3, 2 and 1 mol of AgCl with excess silver nitrate.",
      "In coordination compounds metals show two types of valence: primary and secondary.\n"
      "Primary valences are ionisable and are satisfied by negative ions; secondary valences are non-ionisable, are satisfied by neutral molecules or negative ions, and equal the coordination number.\n"
      "The groups held by secondary valences have a characteristic arrangement in space (coordination polyhedron).\n"
      "Cobalt has a secondary valence of 6, so the compounds are [Co(NH₃)₆]Cl₃, [CoCl(NH₃)₅]Cl₂ and [CoCl₂(NH₃)₄]Cl.\n"
      "Only the chloride outside the brackets is ionisable, so they give 3, 2 and 1 mol of AgCl."),
    Q(NM, "full-names", 5, "easy",
      "Write the IUPAC names of (a) $\\ce{[Co(NH3)5Cl]Cl2}$, (b) $\\ce{K3[Cr(CN)6]}$, (c) $\\ce{[Ni(NH3)6]Cl2}$, (d) $\\ce{[Pt(NH3)4]Cl2}$, (e) $\\ce{Na2[Zn(OH)4]}$.",
      "(a) Pentaamminechloridocobalt(III) chloride.\n"
      "(b) Potassium hexacyanidochromate(III).\n"
      "(c) Hexaamminenickel(II) chloride.\n"
      "(d) Tetraammineplatinum(II) chloride.\n"
      "(e) Sodium tetrahydroxidozincate(II)."),
    Q(VB, "full-co", 5, "easy",
      "Using valence bond theory, explain the hybridisation, shape and magnetic behaviour of $\\ce{[Co(NH3)6]^3+}$ and $\\ce{[CoF6]^3-}$.",
      "In both complexes cobalt is Co³⁺, with the configuration 3d⁶.\n"
      "In [Co(NH₃)₆]³⁺ the six 3d electrons pair up in three 3d orbitals, leaving two 3d orbitals empty for d²sp³ hybridisation.\n"
      "So [Co(NH₃)₆]³⁺ is an octahedral inner orbital (low spin) complex with no unpaired electrons: diamagnetic.\n"
      "In [CoF₆]³⁻ the 3d electrons do not pair, so the outer 4d orbitals are used: sp³d² hybridisation.\n"
      "So [CoF₆]³⁻ is an octahedral outer orbital (high spin) complex with four unpaired electrons: paramagnetic."),
    Q(CF, "full-cft", 5, "easy",
      "Explain crystal field splitting in an octahedral complex. What is the spectrochemical series? Write the configuration of a d⁴ ion with a weak-field and with a strong-field ligand.",
      "In an octahedral complex the ligands approach along the axes, so the e_g orbitals (d_{x²−y²}, d_{z²}) that point at them are raised by 3/5 Δo.\n"
      "The t₂g orbitals (d_xy, d_yz, d_xz) point between the axes and are lowered by 2/5 Δo, giving a splitting Δo.\n"
      "The spectrochemical series arranges ligands in order of increasing field strength (splitting), e.g. I⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < CN⁻ < CO.\n"
      "With a weak-field ligand (Δo < P), a d⁴ ion is t₂g³ e_g¹ (high spin, 4 unpaired).\n"
      "With a strong-field ligand (Δo > P), a d⁴ ion is t₂g⁴ e_g⁰ (low spin, 2 unpaired)."),
    Q(AP, "full-uses", 5, "easy",
      "Describe five applications of coordination compounds.",
      "In biology, chlorophyll (Mg), haemoglobin (Fe) and vitamin B₁₂ (Co) are coordination compounds.\n"
      "In analysis, hardness of water is estimated by titration with Na₂EDTA, and DMG is used to detect nickel.\n"
      "In metallurgy, gold is extracted as [Au(CN)₂]⁻ and recovered with zinc, and nickel is purified through [Ni(CO)₄].\n"
      "In industry, Wilkinson's catalyst [(Ph₃P)₃RhCl] is used to hydrogenate alkenes, and silver and gold are electroplated from their cyanido complexes.\n"
      "In medicine, EDTA treats lead poisoning and cisplatin inhibits tumour growth."),

    # ===================== AVERAGE =====================
    M(CT, "ox-fe", 1, "average", "The oxidation number of iron in $\\ce{K3[Fe(C2O4)3]}$ is", [
        ("+3", True, "x + 3(−2) = −3."),
        ("+2", False, "Oxalate is 2−: x − 6 = −3 gives +3."),
        ("+6", False, "The three K⁺ make the complex −3."),
        ("−3", False, "That's the charge on the complex ion."),
    ]),
    M(FM, "ni-en", 1, "average", "The formula of tris(ethane-1,2-diamine)nickel(II) sulfate is", [
        ("$\\ce{[Ni(en)3]SO4}$", True, "en is neutral, so the entity is +2, balanced by one sulfate."),
        ("$\\ce{[Ni(en)3]2SO4}$", False, "Two +2 entities would need two sulfates."),
        ("$\\ce{[Ni(en)3](SO4)2}$", False, "The entity is +2; one SO₄²⁻ balances it."),
        ("$\\ce{Ni(en)3SO4}$", False, "The coordination entity needs square brackets."),
    ]),
    M(VB, "dsp2", 1, "average", "The hybridisation of nickel in square planar $\\ce{[Ni(CN)4]^2-}$ is", [
        ("dsp²", True, "One 3d, one 4s and two 4p orbitals."),
        ("sp³", False, "sp³ gives a tetrahedral shape."),
        ("sp³d²", False, "That's for six ligands."),
        ("d²sp³", False, "That's octahedral."),
    ]),
    M(MG, "mn-aqua", 1, "average", "The spin-only magnetic moment of $\\ce{[Mn(H2O)6]^2+}$ (high spin) is about", [
        ("5.92 BM", True, "Mn²⁺ is 3d⁵ with five unpaired electrons: √35."),
        ("1.73 BM", False, "That's one unpaired electron (the low-spin cyanide complex)."),
        ("4.90 BM", False, "That's four unpaired electrons."),
        ("0 BM", False, "High-spin d⁵ has five unpaired electrons."),
    ]),
    M(MC, "fe-co5", 1, "average", "The shape of $\\ce{[Fe(CO)5]}$ is", [
        ("trigonal bipyramidal", True, "Five ligands."),
        ("square pyramidal", False, "That's each Mn(CO)₅ unit in [Mn₂(CO)₁₀]."),
        ("octahedral", False, "That's [Cr(CO)₆]."),
        ("tetrahedral", False, "That's [Ni(CO)₄]."),
    ]),
    AR(CT, "ar-cn-en", "average",
       "The coordination number of cobalt in $\\ce{[Co(en)3]^3+}$ is 3.",
       "Ethane-1,2-diamine is a didentate ligand.", 3, [
        "A is false: three didentate ligands give CN 6.",
        "A is false.",
        "A is false; R is true.",
        "Correct. A is false (CN = 6), but R is true.",
    ]),
    AR(GI, "ar-facmer", "average",
       "$\\ce{[Co(NH3)3Cl3]}$ shows fac and mer isomers.",
       "It is an octahedral complex of the type $\\ce{[Ma3b3]}$.", 0, [
        "Correct. [Ma₃b₃] octahedral complexes have fac and mer forms.",
        "R is exactly why.",
        "R is true.",
        "A is true.",
    ]),
    AR(OI, "ar-trans", "average",
       "trans-$\\ce{[CoCl2(en)2]^+}$ is optically active.",
       "trans-$\\ce{[CoCl2(en)2]^+}$ has a plane of symmetry.", 3, [
        "A is false: a plane of symmetry means it is not chiral.",
        "A is false.",
        "A is false; R is true.",
        "Correct. A is false, and R is true: the plane of symmetry is why it isn't optically active.",
    ]),
    AR(VB, "ar-ni-outer", "average",
       "$\\ce{[Ni(NH3)6]^2+}$ is an outer orbital complex.",
       "Ni²⁺ (3d⁸) cannot make two 3d orbitals vacant for d²sp³ hybridisation.", 0, [
        "Correct. So it uses 4d orbitals: sp³d².",
        "R is exactly the reason.",
        "R is true.",
        "A is true.",
    ]),
    AR(CF, "ar-co-oct", "average",
       "$\\ce{[Co(NH3)6]^3+}$ is diamagnetic.",
       "$\\ce{[Co(NH3)6]^3+}$ is an octahedral complex.", 1, [
        "Both are true, but being octahedral doesn't make it diamagnetic ([CoF₆]³⁻ is octahedral and paramagnetic).",
        "Correct. Both are true, but R doesn't explain A; the strong-field NH₃ pairing up the d⁶ electrons does.",
        "R is true.",
        "A is true.",
    ]),
    Q(LG, "chelate-stable", 2, "average", "What is a chelate? Why are chelate complexes more stable than similar complexes with unidentate ligands?",
      "A chelate is a complex in which a di- or polydentate ligand binds the same metal ion through two or more donor atoms, forming a ring, e.g. [Ni(en)₃]²⁺.\n"
      "It is more stable because the ligand is held by several bonds: if one donor atom lets go, the ligand is still attached and quickly re-bonds."),
    Q(NM, "name-two-avg", 2, "average", "Write the IUPAC names of $\\ce{[Co(NH3)4(H2O)Cl]SO4}$ and $\\ce{Na[Ag(CN)2]}$.",
      "[Co(NH₃)₄(H₂O)Cl]SO₄ is tetraammineaquachloridocobalt(III) sulfate (x − 1 = +2 gives Co(III)).\n"
      "Na[Ag(CN)₂] is sodium dicyanidoargentate(I)."),
    Q(SI, "link-coord", 2, "average", "Give one example each of linkage isomers and coordination isomers.",
      "Linkage isomers: [Co(NH₃)₅(NO₂)]Cl₂ (nitrite bonded through N, yellow) and [Co(NH₃)₅(ONO)]Cl₂ (bonded through O, red).\n"
      "Coordination isomers: [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]."),
    Q(MG, "fe-two", 2, "average", "Predict the number of unpaired electrons in $\\ce{[Fe(CN)6]^4-}$ (strong field) and $\\ce{[Fe(H2O)6]^2+}$ (weak field).",
      "Both contain Fe²⁺ (3d⁶). With strong-field CN⁻ all six electrons pair in t₂g (t₂g⁶), so there are no unpaired electrons.\n"
      "With weak-field H₂O the configuration is t₂g⁴ e_g², which has four unpaired electrons."),
    Q(CL, "ti4", 2, "average", "Why is $\\ce{[Ti(H2O)6]^3+}$ coloured while $\\ce{TiCl4}$ (Ti⁴⁺) is colourless?",
      "Ti³⁺ is 3d¹, so its one d electron can absorb visible light and jump from t₂g to e_g (a d–d transition), making the complex violet.\n"
      "Ti⁴⁺ is 3d⁰: with no d electrons, no d–d transition is possible, so it is colourless."),
    Q(WT, "cr-4nh3", 3, "average", "One mole of CrCl₃·4NH₃ gives one mole of AgCl with excess silver nitrate. Write its formula, state its coordination number and the type of electrolyte, and name the kind of isomerism it can show.",
      "Only one Cl⁻ is free, so the formula is [CrCl₂(NH₃)₄]Cl.\n"
      "Chromium holds four NH₃ and two Cl⁻, so its coordination number is 6, and the compound is a 1:1 electrolyte.\n"
      "As an octahedral [MX₂L₄] complex, it shows geometrical (cis and trans) isomerism."),
    Q(GI, "mabxl", 3, "average", "How many geometrical isomers does square planar $\\ce{[Pt(NH3)BrCl(py)]}$ have? Explain how you count them.",
      "It is a square planar complex of the type [MABXL] with four different unidentate ligands.\n"
      "Fix NH₃ in one position; the ligand opposite it can be Br⁻, Cl⁻ or py.\n"
      "Each choice gives a different arrangement, so there are three geometrical isomers."),
    Q(VB, "mn-two", 3, "average", "$\\ce{[Mn(CN)6]^3-}$ has two unpaired electrons but $\\ce{[MnCl6]^3-}$ has four. Explain using valence bond theory.",
      "Both contain Mn³⁺, which is 3d⁴ with four unpaired electrons.\n"
      "In [Mn(CN)₆]³⁻ the electrons pair into three 3d orbitals, freeing two 3d orbitals: d²sp³ (inner orbital), leaving two unpaired electrons.\n"
      "In [MnCl₆]³⁻ no pairing occurs, so 4d orbitals are used: sp³d² (outer orbital), with four unpaired electrons."),
    Q(CF, "tetrahedral", 3, "average", "How does crystal field splitting in a tetrahedral complex differ from that in an octahedral complex? Why are low spin tetrahedral complexes rare?",
      "In a tetrahedral field the splitting is inverted: two orbitals (e) are lower and three (t₂) are higher.\n"
      "The splitting is smaller, Δt = (4/9) Δo for the same metal, ligands and distances.\n"
      "Δt is usually less than the pairing energy, so electrons occupy the upper level before pairing and low spin configurations are rarely observed."),
    Q(MC, "synergic", 3, "average", "Explain the bonding between a metal and CO in a metal carbonyl.",
      "A σ bond forms when the lone pair on the carbon atom of CO is donated into a vacant orbital of the metal.\n"
      "A π bond forms when a filled d orbital of the metal donates electrons into the vacant antibonding π* orbital of CO (back bonding).\n"
      "The two donations reinforce each other (a synergic effect), strengthening the metal–carbon bond."),
    CASE(LG, "case-edta", "average",
         "EDTA⁴⁻ wraps round a metal ion, binding through two nitrogen and four oxygen atoms. With Ca²⁺ it forms $\\ce{[Ca(EDTA)]^2-}$. Ethane-1,2-diamine (en) binds through two nitrogen atoms, as in $\\ce{[Co(en)3]^3+}$. Complexes like these, with ring-forming ligands, are called chelates.",
         [("The coordination number of Ca in $\\ce{[Ca(EDTA)]^2-}$ is", [
              ("6", True, "One hexadentate ligand."),
              ("1", False, "Count donor atoms, not ligands."),
              ("4", False, "EDTA uses six donor atoms."),
              ("2", False, "That's the charge on Ca²⁺."),
          ]),
          ("The coordination number of Co in $\\ce{[Co(en)3]^3+}$ is", [
              ("6", True, "Three didentate ligands."),
              ("3", False, "Count donor atoms: 3 × 2."),
              ("9", False, "en has two donor atoms, not three."),
              ("4", False, "Three en give six donor atoms."),
          ]),
          ("Compared with $\\ce{[Co(NH3)6]^3+}$, the en complex is", [
              ("more stable, because it is a chelate", True, "Chelate complexes are more stable."),
              ("less stable, because it has fewer ligands", False, "Fewer ligands, but each holds on at two points."),
              ("equally stable", False, "Chelation adds stability."),
              ("unstable in water", False, "Chelates are especially stable."),
          ]),
          ("The charge on $\\ce{[Ca(EDTA)]^2-}$ arises because", [
              ("+2 for Ca and −4 for EDTA give −2", True, "x + charges = +2 − 4."),
              ("EDTA is neutral", False, "EDTA⁴⁻ carries −4."),
              ("calcium is −2", False, "Calcium is +2."),
              ("two electrons are added", False, "It's just the sum of the charges."),
          ])]),
    CASE(SI, "case-nitrite", "average",
         "Jørgensen prepared two forms of $\\ce{[Co(NH3)5(NO2)]Cl2}$: a red one, in which nitrite is bonded to cobalt through oxygen, and a yellow one, bonded through nitrogen. A student also prepares $\\ce{[Co(NH3)5Cl](NO2)Cl}$, with the same composition as each form.",
         [("The red and yellow forms are", [
              ("linkage isomers", True, "Nitrite bonds through O in one, N in the other."),
              ("geometrical isomers", False, "Only one nitrite: no cis/trans."),
              ("optical isomers", False, "They aren't mirror images."),
              ("coordination isomers", False, "There's only one metal."),
          ]),
          ("Nitrite is able to do this because it is", [
              ("ambidentate", True, "Two possible donor atoms, used one at a time."),
              ("didentate", False, "It binds through only one atom at a time."),
              ("neutral", False, "Nitrite is NO₂⁻."),
              ("hexadentate", False, "Nitrite has two possible donor atoms."),
          ]),
          ("The student's compound and the yellow form are", [
              ("ionisation isomers", True, "Cl⁻ and NO₂⁻ swap between ligand and counter-ion positions."),
              ("linkage isomers", False, "Different ions are bonded, not the same ion through a different atom."),
              ("solvate isomers", False, "No solvent is involved."),
              ("identical", False, "Different ions would be free in solution."),
          ]),
          ("Name of the yellow form:", [
              ("pentaamminenitrito-N-cobalt(III) chloride", True, "Bonded through N; Co(III)."),
              ("pentaamminenitrito-O-cobalt(III) chloride", False, "That's the red form."),
              ("pentaamminenitrocobaltate(III) chloride", False, "The complex is a cation: no -ate."),
              ("pentaamminenitrito-N-cobalt(II) chloride", False, "x − 1 = +2 gives Co(III)."),
          ])]),
    CASE(MG, "case-iron", "average",
         "Magnetic measurements on four iron complexes gave: $\\ce{[FeF6]^3-}$ 5.9 BM, $\\ce{[Fe(CN)6]^3-}$ 1.7 BM, $\\ce{[Fe(H2O)6]^2+}$ 4.9 BM and $\\ce{[Fe(CN)6]^4-}$ 0 BM.",
         [("The number of unpaired electrons in $\\ce{[FeF6]^3-}$ is", [
              ("5", True, "√(5 × 7) ≈ 5.9."),
              ("3", False, "That would be 3.87 BM."),
              ("4", False, "That would be 4.90 BM."),
              ("1", False, "That would be 1.73 BM."),
          ]),
          ("$\\ce{[Fe(CN)6]^3-}$ has one unpaired electron because", [
              ("CN⁻ is a strong-field ligand that pairs the 3d⁵ electrons", True, "t₂g⁵: one unpaired."),
              ("Fe³⁺ has only one d electron", False, "Fe³⁺ is 3d⁵."),
              ("CN⁻ is a weak-field ligand", False, "CN⁻ is strong-field."),
              ("it is tetrahedral", False, "It is octahedral (six ligands)."),
          ]),
          ("$\\ce{[Fe(CN)6]^4-}$ is", [
              ("diamagnetic, with configuration t₂g⁶ e_g⁰", True, "Fe²⁺ d⁶, all paired."),
              ("paramagnetic with four unpaired electrons", False, "That's the aqua complex."),
              ("paramagnetic with one unpaired electron", False, "That's the iron(III) cyanide complex."),
              ("diamagnetic because iron has no d electrons", False, "Fe²⁺ has six d electrons, all paired."),
          ]),
          ("Which complex is an outer orbital complex according to VBT?", [
              ("$\\ce{[FeF6]^3-}$", True, "Five unpaired: no 3d orbitals freed, so sp³d²."),
              ("$\\ce{[Fe(CN)6]^3-}$", False, "Inner orbital, d²sp³."),
              ("$\\ce{[Fe(CN)6]^4-}$", False, "Inner orbital, d²sp³."),
              ("None of them", False, "The fluoride complex is outer orbital."),
          ])]),
    CASE(CF, "case-series", "average",
         "Part of the spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NH₃ < en < CN⁻ < CO. A chemist compares $\\ce{[CoF6]^3-}$, $\\ce{[Co(C2O4)3]^3-}$ and $\\ce{[Co(NH3)6]^3+}$, all octahedral complexes of Co³⁺ (d⁶).",
         [("Which ligand produces the largest splitting?", [
              ("CO", True, "It is at the strong end of the series."),
              ("I⁻", False, "I⁻ is the weakest."),
              ("H₂O", False, "It is in the middle."),
              ("F⁻", False, "F⁻ is weak-field."),
          ]),
          ("$\\ce{[CoF6]^3-}$ has the configuration", [
              ("t₂g⁴ e_g²", True, "Weak field: high spin, 4 unpaired."),
              ("t₂g⁶ e_g⁰", False, "That's the strong-field (low spin) arrangement."),
              ("t₂g³ e_g³", False, "e_g has only two orbitals; electrons pair in t₂g first."),
              ("t₂g⁵ e_g¹", False, "Weak field: four in t₂g, two in e_g."),
          ]),
          ("$\\ce{[Co(C2O4)3]^3-}$ is diamagnetic. This means for Co³⁺ with oxalate", [
              ("Δo > P", True, "Pairing is favoured."),
              ("Δo < P", False, "Then electrons would enter e_g unpaired."),
              ("Δo = 0", False, "There is splitting."),
              ("P = 0", False, "Pairing always costs energy."),
          ]),
          ("The spectrochemical series is based on", [
              ("absorption of light by complexes", True, "It's found experimentally from spectra."),
              ("the charges on ligands", False, "Anionic ligands are actually at the low end."),
              ("ligand size", False, "It's measured from how complexes absorb light."),
              ("electronegativity", False, "It's found from absorption spectra."),
          ])]),
    CASE(OI, "case-polarimeter", "average",
         "A solution of one form of $\\ce{[Co(en)3]Cl3}$ rotates plane-polarised light to the right in a polarimeter. Its mirror-image form rotates it to the left by the same angle.",
         [("The two forms are called", [
              ("enantiomers", True, "Non-superimposable mirror images."),
              ("geometrical isomers", False, "They're mirror images, not cis/trans."),
              ("linkage isomers", False, "Same donor atoms."),
              ("ionisation isomers", False, "Same ions in solution."),
          ]),
          ("The form that rotates light to the right is labelled", [
              ("d (dextro)", True, "Dextro = right."),
              ("l (laevo)", False, "Laevo = left."),
              ("cis", False, "That's a geometrical label."),
              ("fac", False, "That's a geometrical label."),
          ]),
          ("A 50:50 mixture of the two forms would rotate the light", [
              ("not at all", True, "The rotations cancel."),
              ("to the right", False, "Equal amounts of d and l cancel."),
              ("twice as much", False, "They rotate in opposite directions."),
              ("to the left", False, "The rotations cancel."),
          ]),
          ("$\\ce{[Co(en)3]^3+}$ is chiral because", [
              ("it can't be superimposed on its mirror image", True, "No plane of symmetry."),
              ("it contains three ligands", False, "It's the arrangement that matters."),
              ("cobalt is +3", False, "Oxidation state doesn't cause chirality."),
              ("en is ambidentate", False, "en is didentate."),
          ])]),
    Q(CT, "full-terms", 5, "average",
      "Define, with an example each: (a) coordination entity, (b) central atom/ion, (c) ligand, (d) coordination number, (e) coordination polyhedron.",
      "(a) A coordination entity is a central metal atom or ion bonded to a fixed number of ions or molecules, e.g. [Co(NH₃)₆]³⁺.\n"
      "(b) The central atom/ion is the one to which the ligands are bound in a definite arrangement, e.g. Ni²⁺ in [NiCl₂(H₂O)₄].\n"
      "(c) A ligand is an ion or molecule bound to the central atom through a donor atom's lone pair, e.g. Cl⁻, H₂O, NH₃.\n"
      "(d) The coordination number is the number of ligand donor atoms bonded directly to the metal, e.g. 6 in [Fe(C₂O₄)₃]³⁻.\n"
      "(e) The coordination polyhedron is the spatial arrangement of the donor atoms round the metal, e.g. octahedral in [Co(NH₃)₆]³⁺."),
    Q(OI, "full-coen", 5, "average",
      "Discuss the stereoisomerism of $\\ce{[CoCl2(en)2]^+}$: describe its geometrical isomers, say which is optically active and why, and give the total number of stereoisomers.",
      "[CoCl₂(en)₂]⁺ is an octahedral complex with two didentate en and two Cl⁻ ligands.\n"
      "In the cis isomer the two Cl are on adjacent corners; in the trans isomer they are opposite each other.\n"
      "The trans isomer has a plane of symmetry containing both en ligands, so it is not optically active.\n"
      "The cis isomer has no plane of symmetry, so its mirror image can't be superimposed and it exists as d and l forms.\n"
      "In total there are three stereoisomers: trans, d-cis and l-cis."),
    Q(SI, "full-structural", 5, "average",
      "Describe the four types of structural isomerism in coordination compounds, with an example of each. How would you tell ionisation isomers apart?",
      "Linkage isomerism: an ambidentate ligand bonds through different atoms, e.g. [Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂.\n"
      "Coordination isomerism: ligands interchange between two metal ions, e.g. [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆].\n"
      "Ionisation isomerism: a counter ion swaps with a ligand, e.g. [Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄.\n"
      "Solvate isomerism: water is bonded or free, e.g. [Cr(H₂O)₆]Cl₃ (violet) and [Cr(H₂O)₅Cl]Cl₂·H₂O (grey-green).\n"
      "Ionisation isomers give different ions in solution: [Co(NH₃)₅Br]SO₄ gives BaSO₄ with BaCl₂, while [Co(NH₃)₅(SO₄)]Br gives AgBr with AgNO₃."),
    Q(MG, "full-magnetic", 5, "average",
      "Write the spin-only formula. Calculate the magnetic moments of $\\ce{[FeF6]^3-}$ (5 unpaired), $\\ce{[Fe(CN)6]^3-}$ (1 unpaired) and $\\ce{[Ni(CN)4]^2-}$. A four-coordinate Ni²⁺ complex has a moment of 2.83 BM: predict its shape.",
      "The spin-only formula is μ = √(n(n+2)) BM, where n is the number of unpaired electrons.\n"
      "For [FeF₆]³⁻, μ = √35 ≈ 5.92 BM, and for [Fe(CN)₆]³⁻, μ = √3 ≈ 1.73 BM.\n"
      "[Ni(CN)₄]²⁻ is square planar with all electrons paired (dsp²), so μ = 0 and it is diamagnetic.\n"
      "A moment of 2.83 BM means two unpaired electrons, so Ni²⁺ (3d⁸) has not paired its electrons.\n"
      "No 3d orbital is free for dsp², so it uses sp³ hybridisation and is tetrahedral."),
    Q(CL, "full-colour", 5, "average",
      "Explain the colour of coordination compounds using crystal field theory, with $\\ce{[Ti(H2O)6]^3+}$ as an example. Why is anhydrous CuSO₄ white? How does the colour of a nickel(II) complex change as water ligands are replaced by en?",
      "A complex is coloured when an electron in a lower d level absorbs visible light of energy equal to the splitting and moves to a higher level (a d–d transition); we see the complementary colour.\n"
      "In [Ti(H₂O)₆]³⁺ (3d¹) the electron in t₂g absorbs blue-green light (about 498 nm) and is promoted to e_g, so the complex appears violet.\n"
      "In anhydrous CuSO₄ there are no water ligands, so the d orbitals are not split and no d–d transition occurs: it is white.\n"
      "Replacing water by en, which is higher in the spectrochemical series, increases Δo and shifts the light absorbed.\n"
      "So green [Ni(H₂O)₆]²⁺ becomes pale blue, then blue-purple, and finally violet [Ni(en)₃]²⁺."),

    # ===================== DIFFICULT =====================
    M(WT, "lowest-cond", 1, "difficult", "Which has the lowest molar conductivity in aqueous solution?", [
        ("$\\ce{[Co(NH3)3Cl3]}$", True, "A neutral complex: no ions in solution."),
        ("$\\ce{[Co(NH3)4Cl2]Cl}$", False, "1:1 electrolyte: two ions."),
        ("$\\ce{[Co(NH3)5Cl]Cl2}$", False, "1:2 electrolyte: three ions."),
        ("$\\ce{[Co(NH3)6]Cl3}$", False, "1:3 electrolyte: four ions, the highest."),
    ]),
    M(OI, "count-three", 1, "difficult", "The total number of stereoisomers of $\\ce{[Co(en)2Cl2]^+}$ is", [
        ("3", True, "trans, plus the d and l forms of cis."),
        ("2", False, "The cis form is chiral: it has two optical isomers."),
        ("4", False, "The trans form has a mirror plane: no optical pair."),
        ("1", False, "It has cis and trans forms."),
    ]),
    M(CF, "d6-strong", 1, "difficult", "A d⁶ ion in a strong octahedral field has the configuration", [
        ("t₂g⁶ e_g⁰", True, "All six pair in t₂g: low spin, diamagnetic."),
        ("t₂g⁴ e_g²", False, "That's the weak-field (high spin) arrangement."),
        ("t₂g³ e_g³", False, "e_g has only two orbitals, and the strong field pairs t₂g first."),
        ("e_g⁴ t₂g²", False, "t₂g is the lower set in an octahedral field."),
    ]),
    M(CL, "highest-energy", 1, "difficult", "These cobalt(III) complexes absorb at the wavelengths shown. Which has the largest crystal field splitting?", [
        ("$\\ce{[Co(CN)6]^3-}$, 310 nm", True, "Shortest wavelength, highest-energy light absorbed."),
        ("$\\ce{[Co(NH3)6]^3+}$, 475 nm", False, "Longer wavelength than 310 nm, so less energy."),
        ("$\\ce{[Co(NH3)5(H2O)]^3+}$, 500 nm", False, "Lower energy than 310 nm light."),
        ("$\\ce{[CoCl(NH3)5]^2+}$, 535 nm", False, "Longest wavelength here: the smallest splitting."),
    ]),
    M(NM, "nitrito-name", 1, "difficult", "The IUPAC name of $\\ce{[Co(NH3)4Cl(NO2)]Cl}$ is", [
        ("tetraamminechloridonitrito-N-cobalt(III) chloride", True, "Ligands alphabetically; x − 2 = +1 gives Co(III)."),
        ("tetraamminechloridonitrito-N-cobalt(II) chloride", False, "Two anionic ligands: x − 1 − 1 = +1, so x = +3."),
        ("chloridonitrito-N-tetraamminecobalt(III) chloride", False, "Ammine comes first alphabetically."),
        ("tetraamminechloridonitrito-N-cobaltate(III) chloride", False, "The complex is a cation: no -ate."),
    ]),
    AR(SI, "ar-ionisation", "difficult",
       "A solution of $\\ce{[Co(NH3)5(SO4)]Br}$ gives a pale yellow precipitate with silver nitrate.",
       "$\\ce{[Co(NH3)5(SO4)]Br}$ and $\\ce{[Co(NH3)5Br]SO4}$ are ionisation isomers.", 1, [
        "Both are true, but the precipitate is explained by Br⁻ being a free counter ion, not by the existence of the isomer.",
        "Correct. Both are true, but R does not explain A.",
        "R is true.",
        "A is true: free Br⁻ gives AgBr.",
    ]),
    AR(MG, "ar-fe-weak", "difficult",
       "$\\ce{[Fe(CN)6]^3-}$ is weakly paramagnetic.",
       "Fe³⁺ in $\\ce{[Fe(CN)6]^3-}$ has five unpaired electrons.", 2, [
        "R is false: strong-field CN⁻ leaves only one unpaired electron.",
        "R is false.",
        "Correct. A is true; R is false: it has one unpaired electron (t₂g⁵).",
        "A is true.",
    ]),
    AR(CF, "ar-eg-axes", "difficult",
       "In an octahedral complex, the e_g orbitals are higher in energy than the t₂g orbitals.",
       "The e_g orbitals point between the axes, away from the ligands.", 2, [
        "R is false: e_g orbitals point along the axes, towards the ligands.",
        "R is false.",
        "Correct. A is true; R is false: e_g are raised because they point at the ligands.",
        "A is true.",
    ]),
    AR(VB, "ar-ni-sp3", "difficult",
       "$\\ce{[Ni(CN)4]^2-}$ is square planar.",
       "Nickel in $\\ce{[Ni(CN)4]^2-}$ uses sp³ hybrid orbitals.", 2, [
        "R is false: sp³ gives a tetrahedral shape; this complex is dsp².",
        "R is false.",
        "Correct. A is true; R is false: it is dsp² hybridised.",
        "A is true.",
    ]),
    AR(AP, "ar-edta-uses", "difficult",
       "EDTA is used in the treatment of lead poisoning.",
       "EDTA is used to estimate the hardness of water.", 1, [
        "Both are true, but estimating hardness doesn't explain the medical use.",
        "Correct. Both are true but unrelated: both rely on EDTA forming stable chelates, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(CT, "co-en-ox", 2, "difficult", "Find the oxidation number and coordination number of cobalt in $\\ce{[Co(en)2(C2O4)]^+}$.",
      "Oxidation number: x + 2(0) + (−2) = +1, so x = +3.\n"
      "Coordination number: two didentate en (4 donor atoms) plus one didentate oxalate (2) gives 6."),
    Q(GI, "sq-vs-tet", 2, "difficult", "Why does square planar $\\ce{[Pt(NH3)2Cl2]}$ show geometrical isomerism while tetrahedral $\\ce{[Zn(NH3)2Cl2]}$ does not?",
      "In a square planar complex two identical ligands can be adjacent (cis, 90°) or opposite (trans, 180°), so two isomers exist.\n"
      "In a tetrahedral complex every position is adjacent to every other, so there is only one possible arrangement."),
    Q(CF, "co-two", 2, "difficult", "Using crystal field theory, explain why $\\ce{[Co(C2O4)3]^3-}$ is diamagnetic but $\\ce{[CoF6]^3-}$ is paramagnetic.",
      "Co³⁺ is d⁶. With oxalate, Δo > P, so all six electrons pair in t₂g (t₂g⁶ e_g⁰) and the complex is diamagnetic.\n"
      "With weak-field F⁻, Δo < P, so the configuration is t₂g⁴ e_g², with four unpaired electrons: paramagnetic."),
    Q(CL, "delta-600", 2, "difficult", "$\\ce{[Cu(H2O)4]^2+}$ absorbs light of wavelength 600 nm. Calculate the corresponding energy per mole. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3.0 \\times 10^8$ m s⁻¹, $N_A = 6.022 \\times 10^{23}$ mol⁻¹)",
      "Energy of one photon: E = hc/λ = (6.626 × 10⁻³⁴ × 3.0 × 10⁸)/(600 × 10⁻⁹) ≈ 3.31 × 10⁻¹⁹ J.\n"
      "Per mole: 3.31 × 10⁻¹⁹ × 6.022 × 10²³ ≈ 2.0 × 10⁵ J mol⁻¹, about 200 kJ mol⁻¹."),
    Q(MC, "co-weaken", 2, "difficult", "Back bonding strengthens the metal–carbon bond in a metal carbonyl. What does it do to the C–O bond, and why?",
      "It weakens the C–O bond slightly (lowers its bond order).\n"
      "The metal donates electrons into the antibonding π* orbital of CO, and electrons in an antibonding orbital weaken the bond."),
    Q(NM, "formulas-from-names", 3, "difficult", "Write the formulas of (a) pentaamminenitrito-O-cobalt(III) chloride, (b) potassium hexacyanidoferrate(III), (c) dichloridobis(ethane-1,2-diamine)platinum(IV) bromide.",
      "(a) Co³⁺ with five NH₃ and one ONO⁻ gives a +2 entity: [Co(NH₃)₅(ONO)]Cl₂.\n"
      "(b) Fe³⁺ with six CN⁻ gives a −3 entity: K₃[Fe(CN)₆].\n"
      "(c) Pt⁴⁺ with two Cl⁻ and two neutral en gives a +2 entity: [PtCl₂(en)₂]Br₂."),
    Q(OI, "which-chiral", 3, "difficult", "Which of these are optically active? Give a reason for each. (a) $\\ce{[Co(en)3]^3+}$, (b) cis-$\\ce{[Co(NH3)4Cl2]^+}$, (c) trans-$\\ce{[CoCl2(en)2]^+}$.",
      "(a) [Co(en)₃]³⁺ is optically active: the three didentate ligands form a propeller shape with no plane of symmetry.\n"
      "(b) cis-[Co(NH₃)₄Cl₂]⁺ is not optically active: it has a plane of symmetry through both Cl atoms and the metal.\n"
      "(c) trans-[CoCl₂(en)₂]⁺ is not optically active: the plane containing the two en ligands is a plane of symmetry."),
    Q(VB, "cr-nh3", 3, "difficult", "Predict the hybridisation, shape and magnetic moment of $\\ce{[Cr(NH3)6]^3+}$ using valence bond theory.",
      "Cr³⁺ is 3d³, with three unpaired electrons in three 3d orbitals, so two 3d orbitals are already empty.\n"
      "These two 3d orbitals, the 4s and the three 4p orbitals give d²sp³ hybrids, so the complex is octahedral (inner orbital).\n"
      "Three unpaired electrons remain, so μ = √15 ≈ 3.87 BM: paramagnetic."),
    Q(MG, "fe-cft", 3, "difficult", "$\\ce{[Fe(CN)6]^3-}$ has a magnetic moment of about 1.73 BM and $\\ce{[FeF6]^3-}$ about 5.92 BM. Explain using crystal field theory.",
      "Both contain Fe³⁺, which is 3d⁵.\n"
      "CN⁻ is a strong-field ligand (Δo > P), so all five electrons go into t₂g (t₂g⁵), leaving one unpaired electron: √3 ≈ 1.73 BM.\n"
      "F⁻ is a weak-field ligand (Δo < P), so the configuration is t₂g³ e_g² with five unpaired electrons: √35 ≈ 5.92 BM."),
    Q(AP, "metallurgy-photo", 3, "difficult", "Explain the role of complex formation in (a) the extraction of gold, (b) the purification of nickel, (c) fixing a black-and-white photograph.",
      "(a) Gold forms the soluble complex [Au(CN)₂]⁻ with cyanide in the presence of oxygen and water, and is recovered by adding zinc.\n"
      "(b) Impure nickel is converted into [Ni(CO)₄], which is decomposed to give pure nickel.\n"
      "(c) Hypo solution dissolves the unexposed AgBr as the complex ion [Ag(S₂O₃)₂]³⁻, which fixes the image."),
    CASE(WT, "case-conductivity", "difficult",
         "Molar conductivities of four cobalt(III) complexes, all CoCl₃·xNH₃ (x = 3 to 6), were measured at the same concentration. The values, roughly in the ratio 0 : 1 : 2 : 3 of their free ions beyond the complex ion, were used with silver nitrate tests to decide their formulas.",
         [("The complex with the highest conductivity is", [
              ("$\\ce{[Co(NH3)6]Cl3}$", True, "It gives the most ions (4)."),
              ("$\\ce{[CoCl3(NH3)3]}$", False, "Neutral: lowest conductivity."),
              ("$\\ce{[CoCl2(NH3)4]Cl}$", False, "Only 2 ions."),
              ("$\\ce{[CoCl(NH3)5]Cl2}$", False, "3 ions, fewer than 4."),
          ]),
          ("CoCl₃·3NH₃ gives no AgCl. Its formula is", [
              ("$\\ce{[CoCl3(NH3)3]}$", True, "All three Cl are ligands."),
              ("$\\ce{[Co(NH3)3]Cl3}$", False, "That would give 3 mol AgCl and CN 3."),
              ("$\\ce{[CoCl2(NH3)3]Cl}$", False, "That would give 1 mol AgCl and CN 5."),
              ("$\\ce{Co(NH3)3Cl3}$ as a double salt", False, "A double salt would release Cl⁻."),
          ]),
          ("$\\ce{[CoCl3(NH3)3]}$ can exist as", [
              ("fac and mer isomers", True, "Octahedral [Ma₃b₃]."),
              ("cis and trans isomers only", False, "With three of each ligand, the isomers are fac and mer."),
              ("optical isomers", False, "Neither fac nor mer is chiral."),
              ("no isomers", False, "It has fac and mer forms."),
          ]),
          ("$\\ce{[CoCl2(NH3)4]Cl}$ is described as a", [
              ("1:1 electrolyte", True, "One complex cation and one Cl⁻."),
              ("1:2 electrolyte", False, "Only one Cl⁻ is free."),
              ("1:3 electrolyte", False, "That's [Co(NH₃)₆]Cl₃."),
              ("non-electrolyte", False, "It gives two ions."),
          ])]),
    CASE(GI, "case-nitro", "difficult",
         "$\\ce{[Co(NH3)3(NO2)3]}$ is octahedral. Its three nitrite ligands can sit on one face of the octahedron or around a meridian. Nitrite can also bond to cobalt through nitrogen or through oxygen.",
         [("The isomer with the three NO₂ on one face is", [
              ("fac", True, "Facial."),
              ("mer", False, "Mer is round a meridian."),
              ("cis", False, "cis/trans is for two identical ligands."),
              ("trans", False, "cis/trans is for two identical ligands."),
          ]),
          ("In the mer isomer, how many pairs of NO₂ ligands are trans to each other?", [
              ("1", True, "Two of the three lie opposite each other."),
              ("0", False, "That describes fac."),
              ("2", False, "Only one pair can be opposite."),
              ("3", False, "Three ligands can't all be mutually opposite."),
          ]),
          ("Changing one nitrite to bond through O instead of N gives a", [
              ("linkage isomer", True, "Nitrite is ambidentate."),
              ("coordination isomer", False, "Only one metal is present."),
              ("ionisation isomer", False, "The complex is neutral; no counter ions."),
              ("solvate isomer", False, "No solvent is involved."),
          ]),
          ("The oxidation state of cobalt in $\\ce{[Co(NH3)3(NO2)3]}$ is", [
              ("+3", True, "x − 3 = 0."),
              ("0", False, "Three NO₂⁻ must be balanced."),
              ("+6", False, "NH₃ is neutral: x = +3."),
              ("−3", False, "The complex is neutral: x = +3."),
          ])]),
    CASE(CF, "case-delta-p", "difficult",
         "For Fe²⁺ (d⁶), the pairing energy P is about 17 600 cm⁻¹. In $\\ce{[Fe(H2O)6]^2+}$, Δo is about 10 400 cm⁻¹; in $\\ce{[Fe(CN)6]^4-}$ it is about 33 000 cm⁻¹.",
         [("In $\\ce{[Fe(H2O)6]^2+}$, since Δo < P, the configuration is", [
              ("t₂g⁴ e_g²", True, "High spin: electrons spread before pairing."),
              ("t₂g⁶ e_g⁰", False, "That needs Δo > P."),
              ("t₂g⁵ e_g¹", False, "Fill t₂g³ e_g², then the sixth pairs in t₂g: t₂g⁴ e_g²."),
              ("t₂g² e_g⁴", False, "e_g holds a maximum of 4, but t₂g fills first."),
          ]),
          ("The number of unpaired electrons in $\\ce{[Fe(H2O)6]^2+}$ is", [
              ("4", True, "t₂g⁴ e_g²: one pair, four singles."),
              ("0", False, "That's the cyanide complex."),
              ("2", False, "Count: t₂g has one pair and two singles, e_g two singles."),
              ("6", False, "One pair forms in t₂g."),
          ]),
          ("$\\ce{[Fe(CN)6]^4-}$ is", [
              ("low spin and diamagnetic", True, "Δo > P: t₂g⁶."),
              ("high spin and paramagnetic", False, "Δo (33 000) > P (17 600): low spin."),
              ("low spin with 4 unpaired electrons", False, "t₂g⁶ has none unpaired."),
              ("tetrahedral", False, "Six ligands: octahedral."),
          ]),
          ("The difference between the two complexes shows that", [
              ("CN⁻ is a much stronger-field ligand than H₂O", True, "It's higher in the spectrochemical series."),
              ("H₂O is a stronger-field ligand than CN⁻", False, "The opposite."),
              ("the pairing energy depends on the ligand", False, "P is a property of the ion; Δo changes with the ligand."),
              ("iron changes oxidation state", False, "Both contain Fe²⁺."),
          ])]),
    CASE(CL, "case-ti", "difficult",
         "$\\ce{[Ti(H2O)6]^3+}$ absorbs most strongly at 498 nm, in the blue-green region. When $\\ce{[Ti(H2O)6]Cl3}$ is heated to remove its water, it becomes colourless. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3.0 \\times 10^8$ m s⁻¹, $N_A = 6.022 \\times 10^{23}$ mol⁻¹)",
         [("The colour of $\\ce{[Ti(H2O)6]^3+}$ is", [
              ("violet", True, "Complementary to blue-green."),
              ("blue-green", False, "That's the colour absorbed."),
              ("colourless", False, "It absorbs visible light."),
              ("yellow", False, "The complementary colour of blue-green is violet."),
          ]),
          ("The transition responsible is", [
              ("t₂g¹ e_g⁰ → t₂g⁰ e_g¹", True, "The single d electron moves up."),
              ("e_g¹ → t₂g¹", False, "Absorption moves the electron up, from t₂g to e_g."),
              ("3d → 4s", False, "It's a d–d transition."),
              ("4s → 3d", False, "Ti³⁺ has no 4s electron."),
          ]),
          ("Δo for this complex is about", [
              ("240 kJ mol⁻¹", True, "hc/λ × N_A ≈ 2.40 × 10⁵ J mol⁻¹."),
              ("24 kJ mol⁻¹", False, "Check the powers of ten."),
              ("2400 kJ mol⁻¹", False, "Check the powers of ten."),
              ("4.0 × 10⁻¹⁹ kJ mol⁻¹", False, "That's per ion, in J; multiply by N_A."),
          ]),
          ("The dehydrated compound is colourless because", [
              ("without the ligands there is no splitting to absorb across", True, "No ligands, no d–d transition."),
              ("titanium loses its d electron", False, "Ti³⁺ keeps its one d electron."),
              ("chloride is colourless", False, "The colour came from the d–d transition, which needs ligands."),
              ("the water was blue", False, "Water is colourless."),
          ])]),
    CASE(MC, "case-carbonyls", "difficult",
         "Most transition metals form homoleptic carbonyls. $\\ce{[Ni(CO)4]}$ is tetrahedral and $\\ce{[Cr(CO)6]}$ octahedral. $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$ each contain a metal–metal bond.",
         [("In $\\ce{[Mn2(CO)10]}$, each Mn(CO)₅ unit is", [
              ("square pyramidal", True, "Two square pyramids joined by an Mn–Mn bond."),
              ("trigonal bipyramidal", False, "That's [Fe(CO)₅]."),
              ("octahedral", False, "Each Mn has five CO plus the Mn–Mn bond."),
              ("tetrahedral", False, "Five CO per Mn."),
          ]),
          ("In $\\ce{[Co2(CO)8]}$, the number of bridging CO groups is", [
              ("2", True, "The Co–Co bond is bridged by two CO."),
              ("0", False, "Two CO groups bridge the cobalt atoms."),
              ("4", False, "Only two bridge."),
              ("8", False, "Six are terminal; two bridge."),
          ]),
          ("The oxidation state of the metal in these carbonyls is", [
              ("0", True, "CO is neutral and the compounds are neutral."),
              ("+2", False, "No charged ligands."),
              ("+1", False, "Neutral ligands, neutral compounds."),
              ("it varies from +1 to +3", False, "All are zero."),
          ]),
          ("The M–CO π bond forms by donation of electrons", [
              ("from a filled metal d orbital into CO's π* orbital", True, "Back bonding."),
              ("from carbon's lone pair into a metal orbital", False, "That's the σ bond."),
              ("from oxygen's lone pair into the metal", False, "CO bonds through carbon."),
              ("from CO's π orbital into the metal", False, "The π bond is metal-to-ligand (back donation)."),
          ])]),
    Q(VB, "full-vbt-cft", 5, "difficult",
      "Explain the magnetic behaviour of $\\ce{[Fe(CN)6]^3-}$ and $\\ce{[FeF6]^3-}$ using (a) valence bond theory and (b) crystal field theory. (c) State two limitations of valence bond theory.",
      "Both complexes contain Fe³⁺, which is 3d⁵.\n"
      "(a) VBT: in [Fe(CN)₆]³⁻ the electrons pair into three 3d orbitals and d²sp³ hybrids form (inner orbital), leaving one unpaired electron; in [FeF₆]³⁻ no pairing occurs and sp³d² hybrids form (outer orbital), leaving five unpaired electrons.\n"
      "(b) CFT: CN⁻ is strong-field (Δo > P), giving t₂g⁵ with one unpaired electron, while F⁻ is weak-field (Δo < P), giving t₂g³ e_g² with five.\n"
      "So [Fe(CN)₆]³⁻ is weakly paramagnetic (about 1.73 BM) and [FeF₆]³⁻ strongly paramagnetic (about 5.92 BM).\n"
      "(c) VBT does not explain the colour of complexes, and it does not distinguish between weak and strong field ligands (nor give a quantitative account of magnetic data)."),
    Q(CF, "full-co-cft", 5, "difficult",
      "Compare $\\ce{[Co(NH3)6]^3+}$ and $\\ce{[CoF6]^3-}$ using crystal field theory: give the d-electron configuration in each, the number of unpaired electrons, the magnetic moment, and say which has the larger Δo and why.",
      "Both contain Co³⁺, which is 3d⁶.\n"
      "NH₃ is a strong-field ligand (Δo > P), so [Co(NH₃)₆]³⁺ is t₂g⁶ e_g⁰ with no unpaired electrons: μ = 0, diamagnetic.\n"
      "F⁻ is a weak-field ligand (Δo < P), so [CoF₆]³⁻ is t₂g⁴ e_g² with four unpaired electrons: μ = √24 ≈ 4.90 BM.\n"
      "[Co(NH₃)₆]³⁺ has the larger Δo because NH₃ is higher than F⁻ in the spectrochemical series.\n"
      "So [Co(NH₃)₆]³⁺ absorbs higher-energy (shorter-wavelength) light than [CoF₆]³⁻."),
    Q(NM, "full-name-formula", 5, "difficult",
      "Write (a) the formula of tetraamminediaquachromium(III) sulfate, (b) the formula of potassium tetracyanidozincate(II), (c) the name of $\\ce{[Pt(NH3)4][PtCl4]}$, (d) the name of $\\ce{[CrCl2(en)2]Cl}$, (e) the name of $\\ce{[Fe(H2O)6]2(SO4)3}$.",
      "(a) Cr³⁺ with four NH₃ and two H₂O gives a +3 entity, so two of them balance three sulfates: [Cr(H₂O)₂(NH₃)₄]₂(SO₄)₃.\n"
      "(b) Zn²⁺ with four CN⁻ gives a −2 entity, balanced by two K⁺: K₂[Zn(CN)₄].\n"
      "(c) [Pt(NH₃)₄][PtCl₄] is tetraammineplatinum(II) tetrachloridoplatinate(II).\n"
      "(d) [CrCl₂(en)₂]Cl is dichloridobis(ethane-1,2-diamine)chromium(III) chloride.\n"
      "(e) [Fe(H₂O)₆]₂(SO₄)₃ is hexaaquairon(III) sulfate."),
    Q(LG, "full-ligands", 5, "difficult",
      "Explain the terms denticity, chelate and ambidentate ligand with examples. Find the coordination number of the metal in $\\ce{K[Cr(H2O)2(C2O4)2]}$ and in $\\ce{[Ca(EDTA)]^2-}$.",
      "Denticity is the number of donor atoms through which a ligand binds: NH₃ is unidentate, en and oxalate are didentate, and EDTA⁴⁻ is hexadentate.\n"
      "A chelate is a complex in which a di- or polydentate ligand binds one metal ion through two or more donor atoms, forming a ring; chelates are more stable than similar complexes of unidentate ligands.\n"
      "An ambidentate ligand has two different donor atoms but binds through only one at a time, e.g. NO₂⁻ (N or O) and SCN⁻ (S or N).\n"
      "In K[Cr(H₂O)₂(C₂O₄)₂], two water (1 each) and two oxalate (2 each) give a coordination number of 6.\n"
      "In [Ca(EDTA)]²⁻, one hexadentate EDTA gives a coordination number of 6."),
    Q(MC, "full-carbonyls", 5, "difficult",
      "Describe the structures of $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CO)5]}$, $\\ce{[Cr(CO)6]}$, $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$, and explain the synergic bonding in metal carbonyls.",
      "[Ni(CO)₄] is tetrahedral, [Fe(CO)₅] is trigonal bipyramidal and [Cr(CO)₆] is octahedral.\n"
      "[Mn₂(CO)₁₀] consists of two square pyramidal Mn(CO)₅ units joined by an Mn–Mn bond.\n"
      "[Co₂(CO)₈] has a Co–Co bond bridged by two CO groups.\n"
      "The M–C σ bond forms by donation of the lone pair on carbon into a vacant metal orbital; the M–C π bond forms by donation from a filled metal d orbital into the vacant π* orbital of CO.\n"
      "These two donations reinforce each other (the synergic effect), strengthening the metal–carbon bond."),
]

build("chemistry-12", "coordination-compounds", QS)
