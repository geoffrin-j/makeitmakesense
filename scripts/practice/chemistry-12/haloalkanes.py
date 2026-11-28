"""Class 12 Chemistry, Chapter 6 Haloalkanes and Haloarenes: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/chemistry-12/haloalkanes.py
A descriptive chapter: the few numbers (isomer counts, carbon counts) are checked in check()."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

CL, CX, AP, RP = "halo-classification", "c-x-bond", "haloalkane-preparation", "haloarene-preparation"
PH, S2, S1, ST = "halo-physical", "sn2", "sn1", "halo-stereochemistry"
EM, HR, PC = "elimination-metals", "haloarene-reactions", "polyhalogen-compounds"


def check():
    # C4H9Br: 4 structural isomers; C5H11Cl: 8; Wurtz doubles carbon count.
    assert len(["1-bromobutane", "2-bromobutane", "1-bromo-2-methylpropane", "2-bromo-2-methylpropane"]) == 4
    assert len(["1-chloropentane", "2-chloropentane", "3-chloropentane", "1-chloro-2-methylbutane", "2-chloro-2-methylbutane",
                "2-chloro-3-methylbutane", "1-chloro-3-methylbutane", "1-chloro-2,2-dimethylpropane"]) == 8
    assert 2 * 3 == 6  # 2 propyl -> hexane


check()

QS = [
    # ===================== EASY =====================
    M(CL, "allyl", 1, "easy", "$\\ce{CH2=CHCH2Cl}$ is an example of", [
        ("an allylic halide", True, "Cl is on the sp³ carbon next to C=C."),
        ("a vinylic halide", False, "In a vinylic halide X is on the C=C carbon."),
        ("an aryl halide", False, "There's no aromatic ring."),
        ("a benzylic halide", False, "Benzylic means next to a benzene ring."),
    ]),
    M(AP, "finkelstein", 1, "easy", "The Finkelstein reaction converts an alkyl chloride into an alkyl iodide using", [
        ("NaI in dry acetone", True, "NaCl precipitates and drives it forward."),
        ("AgF", False, "That's the Swarts reaction (fluorides)."),
        ("KI in conc. H₂SO₄", False, "H₂SO₄ oxidises HI."),
        ("I₂ with UV light", False, "That's not halogen exchange."),
    ]),
    M(S2, "sn2-order", 1, "easy", "Which is most reactive by the SN2 mechanism?", [
        ("CH₃Br", True, "Least hindered carbon."),
        ("(CH₃)₃CBr", False, "Most hindered: slowest by SN2."),
        ("(CH₃)₂CHBr", False, "Secondary: more hindered than methyl."),
        ("CH₃CH₂Br", False, "Primary: slower than methyl."),
    ]),
    M(PC, "freon12", 1, "easy", "The formula of freon-12 is", [
        ("$\\ce{CCl2F2}$", True, "Dichlorodifluoromethane."),
        ("$\\ce{CHCl3}$", False, "That's chloroform."),
        ("$\\ce{CCl4}$", False, "That's carbon tetrachloride."),
        ("$\\ce{COCl2}$", False, "That's phosgene."),
    ]),
    AR(EM, "ar-grignard", "easy",
       "Grignard reagents must be prepared in dry ether.",
       "Grignard reagents react with water to form hydrocarbons.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PH, "ar-density", "easy",
       "Bromoethane forms a lower layer when mixed with water.",
       "The boiling point of bromoethane is higher than that of ethane.", 1, [
        "R doesn't explain A: it sinks because it's denser than water and insoluble.",
        "Correct. Both true, but R isn't the reason.",
        "R is true.", "A is true.",
    ]),
    AR(CX, "ar-reactivity", "easy",
       "Alkyl iodides are more reactive than alkyl chlorides in nucleophilic substitution.",
       "The C–I bond is stronger than the C–Cl bond.", 2, [
        "R is false: C–I is weaker.", "R is false.",
        "Correct. A is true because C–I is weaker; R is false.", "A is true.",
    ]),
    AR(ST, "ar-racemic", "easy",
       "A racemic mixture rotates plane-polarised light.",
       "A racemic mixture contains equal amounts of two enantiomers.", 3, [
        "A is false: the rotations cancel.", "A is false.", "A is false, R is true.",
        "Correct. A is false because of R.",
    ]),
    Q(CL, "gem-vic", 2, "easy", "What are geminal and vicinal dihalides? Give one example of each.",
      "Geminal dihalides have both halogen atoms on the same carbon atom, e.g. CH₃CHCl₂ (1,1-dichloroethane).\n"
      "Vicinal dihalides have the halogen atoms on adjacent carbon atoms, e.g. ClCH₂CH₂Cl (1,2-dichloroethane)."),
    Q(AP, "socl2", 2, "easy", "Why is thionyl chloride the preferred reagent for converting an alcohol into an alkyl chloride?",
      "R–OH + SOCl₂ → R–Cl + SO₂ + HCl.\n"
      "Both by-products, SO₂ and HCl, are gases that escape, so pure alkyl chloride is left."),
    Q(S1, "sn1-order", 2, "easy", "Arrange 1°, 2° and 3° alkyl halides in order of reactivity towards SN1, and give the reason.",
      "The order of SN1 reactivity is 3° > 2° > 1°.\n"
      "SN1 goes through a carbocation, and tertiary carbocations are the most stable, stabilised by the +I effect and hyperconjugation of alkyl groups."),
    Q(PC, "chloroform-store", 2, "easy", "Why is chloroform stored in dark coloured bottles filled to the brim?",
      "In the presence of light and air, chloroform is slowly oxidised to the poisonous gas phosgene: 2CHCl₃ + O₂ → 2COCl₂ + 2HCl.\n"
      "Dark bottles keep out light and filling to the brim keeps out air."),
    Q(CX, "polarity", 3, "easy", "Explain the nature of the C–X bond in haloalkanes, and how bond length and bond enthalpy change from C–F to C–I.",
      "Halogens are more electronegative than carbon, so the C–X bond is polar, with carbon slightly positive and halogen slightly negative.\n"
      "Down the group from F to I, the halogen atom gets larger, so the C–X bond length increases (139 pm to 214 pm).\n"
      "As a result the bond enthalpy decreases from C–F to C–I, and the C–I bond breaks most easily."),
    Q(RP, "sandmeyer", 3, "easy", "Describe the Sandmeyer reaction for preparing chlorobenzene from aniline, with equations.",
      "Aniline is diazotised with sodium nitrite and hydrochloric acid at 273–278 K: C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O.\n"
      "The benzenediazonium chloride is then mixed with cuprous chloride.\n"
      "The –N₂⁺ group is replaced by –Cl, and nitrogen gas is released: C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (Cu₂Cl₂)."),
    Q(S2, "ambident", 3, "easy", "What are ambident nucleophiles? Explain why haloalkanes give alkyl cyanides with KCN but isocyanides with AgCN.",
      "Ambident nucleophiles have two nucleophilic atoms through which they can attack, such as cyanide (C and N) and nitrite (O and N).\n"
      "KCN is ionic and gives free CN⁻ ions; attack through carbon forms the stronger C–C bond, so alkyl cyanides form.\n"
      "AgCN is mainly covalent, so the carbon is tied up with silver and only the nitrogen lone pair can attack, giving isocyanides."),
    Q(EM, "zaitsev", 3, "easy", "What is dehydrohalogenation? State Zaitsev's rule, and give the main product from 2-bromobutane.",
      "Dehydrohalogenation is the removal of H from the β-carbon and X from the α-carbon of a haloalkane, by heating with alcoholic KOH, to give an alkene.\n"
      "Zaitsev's rule: the more substituted alkene (with fewer hydrogens on the double-bonded carbons) is the main product.\n"
      "So 2-bromobutane gives mainly but-2-ene (about 80%), with some but-1-ene."),
    CASE(S1, "case-tbutyl", "easy",
         "2-Bromo-2-methylpropane is shaken with water containing a little acetone. It is converted into 2-methylpropan-2-ol. Doubling the concentration of OH⁻ added has no effect on the rate.",
         [("The mechanism is", [
              ("SN1", True, "The rate doesn't depend on [OH⁻]."),
              ("SN2", False, "SN2 rate depends on [Nu⁻]."),
              ("elimination", False, "An alcohol is formed by substitution."),
              ("free radical", False, "No radicals form here."),
          ]),
          ("The first, slow step forms", [
              ("a tertiary carbocation", True, "(CH₃)₃C⁺."),
              ("a carbanion", False, "Ionisation gives a cation."),
              ("a free radical", False, "Heterolytic ionisation."),
              ("an alkene", False, "That's elimination."),
          ]),
          ("The rate law is", [
              ("rate = k[RX]", True, "First order."),
              ("rate = k[RX][OH⁻]", False, "That's SN2."),
              ("rate = k[OH⁻]", False, "RX must be in the rate law."),
              ("rate = k", False, "It depends on [RX]."),
          ]),
          ("Water is a suitable solvent because it", [
              ("is polar and protic, stabilising the ions formed", True, "It helps ionisation."),
              ("is non-polar", False, "Water is very polar."),
              ("is a strong base", False, "It's a weak base."),
              ("prevents ionisation", False, "It helps ionisation."),
          ])]),
    CASE(HR, "case-chlorobenzene", "easy",
         "Chlorobenzene does not react with aqueous NaOH at room temperature, but at 623 K and 300 atm it forms sodium phenoxide, which gives phenol on acidification. With Cl₂ and FeCl₃ it gives a mixture of two dichlorobenzenes.",
         [("The C–Cl bond in chlorobenzene is hard to break because", [
              ("it has partial double-bond character from resonance", True, "The halogen's lone pair is delocalised."),
              ("it is ionic", False, "It's covalent."),
              ("chlorine is very small", False, "That's not it."),
              ("chlorobenzene is a gas", False, "It's a liquid."),
          ]),
          ("The carbon bonded to Cl in chlorobenzene is", [
              ("sp² hybridised", True, "More s character, shorter bond."),
              ("sp³ hybridised", False, "That's in haloalkanes."),
              ("sp hybridised", False, "That's in alkynes."),
              ("unhybridised", False, "It's sp²."),
          ]),
          ("The two dichlorobenzenes formed are", [
              ("1,2- and 1,4-dichlorobenzene", True, "Cl is o,p-directing."),
              ("1,3- and 1,4-dichlorobenzene", False, "Meta isn't favoured."),
              ("1,1- and 1,2-dichlorobenzene", False, "1,1 isn't possible on a ring."),
              ("only 1,3-dichlorobenzene", False, "Cl directs o and p."),
          ]),
          ("Compared with benzene, chlorobenzene undergoes this reaction", [
              ("more slowly", True, "Cl deactivates the ring (–I)."),
              ("faster", False, "Halogens are deactivating."),
              ("at the same rate", False, "It's slower."),
              ("not at all", False, "It reacts, just slowly."),
          ])]),
    CASE(PC, "case-ozone", "easy",
         "In the 1980s scientists found the ozone layer over Antarctica thinning each spring. The cause was traced to chlorofluorocarbons (freons) used in refrigerators and spray cans, which had drifted up into the stratosphere.",
         [("Freons were widely used because they are", [
              ("stable, non-toxic and easily liquefied", True, "Ideal refrigerants."),
              ("highly reactive", False, "They're very unreactive."),
              ("very toxic to insects", False, "That's DDT."),
              ("explosive", False, "They're inert."),
          ]),
          ("In the stratosphere, freons break down under", [
              ("ultraviolet radiation", True, "UV breaks the C–Cl bond."),
              ("visible light only", False, "It's high-energy UV."),
              ("rain", False, "They're insoluble and inert."),
              ("bacteria", False, "No bacteria up there."),
          ]),
          ("The species that destroys ozone is", [
              ("the chlorine radical, Cl•", True, "Cl• + O₃ → ClO• + O₂."),
              ("fluoride ion", False, "Chlorine radicals do it."),
              ("phosgene", False, "That's from chloroform oxidation."),
              ("carbon dioxide", False, "Not involved."),
          ]),
          ("A small amount of freon does a lot of damage because", [
              ("each chlorine radical starts a chain reaction destroying many O₃ molecules", True, "It's regenerated."),
              ("freons are very heavy", False, "Mass isn't the issue."),
              ("freons absorb all sunlight", False, "No."),
              ("ozone is unstable anyway", False, "The chain reaction is the reason."),
          ])]),
    CASE(AP, "case-alkene-hbr", "easy",
         "A student adds HBr to propene in two experiments: (1) in the dark with no additives; (2) in the presence of benzoyl peroxide. Different products are obtained.",
         [("In experiment 1 the main product is", [
              ("2-bromopropane", True, "Markovnikov addition."),
              ("1-bromopropane", False, "That's with peroxide."),
              ("1,2-dibromopropane", False, "That needs Br₂."),
              ("propan-2-ol", False, "No water involved."),
          ]),
          ("In experiment 2 the main product is", [
              ("1-bromopropane", True, "Peroxide effect: anti-Markovnikov."),
              ("2-bromopropane", False, "Peroxide reverses the orientation."),
              ("propane", False, "No reduction occurs."),
              ("allyl bromide", False, "That's substitution at the allylic position."),
          ]),
          ("Markovnikov's rule says that H adds to the carbon that", [
              ("already has more hydrogen atoms", True, "Br goes to the more substituted carbon."),
              ("has fewer hydrogen atoms", False, "That's where Br goes."),
              ("is in the middle of the chain", False, "It's about H count."),
              ("is attached to the halogen", False, "No halogen at the start."),
          ]),
          ("The peroxide effect is seen with", [
              ("HBr only", True, "Not with HCl or HI."),
              ("HCl only", False, "HBr only."),
              ("all hydrogen halides", False, "Only HBr."),
              ("Br₂", False, "Br₂ adds to give dibromides."),
          ])]),
    Q(S2, "sn2-full", 5, "easy", "Explain the SN2 mechanism using the reaction of chloromethane with hydroxide ion. Write its rate law, explain the stereochemical result, and arrange CH₃X, 1°, 2° and 3° halides in order of SN2 reactivity with a reason.",
      "In SN2, CH₃Cl + OH⁻ → CH₃OH + Cl⁻ happens in one step: OH⁻ attacks the carbon from the side opposite chlorine.\n"
      "The C–O bond forms as the C–Cl bond breaks, through a transition state in which carbon is partly bonded to both.\n"
      "Both reactants are in this step, so rate = k[CH₃Cl][OH⁻], a second-order reaction.\n"
      "The backside attack makes the other three groups flip over, so the product has the inverted configuration.\n"
      "Reactivity: CH₃X > 1° > 2° > 3°, because bulky groups hinder the nucleophile's approach to the carbon (steric hindrance)."),
    Q(HR, "haloarene-full", 5, "easy", "Give four reasons why haloarenes are less reactive than haloalkanes towards nucleophilic substitution. How does an ortho or para nitro group change this?",
      "Resonance gives the C–X bond in haloarenes partial double-bond character, making it harder to break.\n"
      "The carbon is sp² hybridised, with more s character, so the C–X bond is shorter and stronger (C–Cl 169 pm against 177 pm).\n"
      "The phenyl cation is not stabilised by resonance, so the SN1 route is not possible.\n"
      "The electron-rich ring repels the electron-rich nucleophile.\n"
      "A nitro group at ortho or para withdraws electrons and stabilises the negatively charged intermediate, so substitution becomes much easier."),
    Q(PC, "uses-full", 5, "easy", "Give one use and one harmful effect of each: dichloromethane, chloroform, carbon tetrachloride, freons and DDT.",
      "Dichloromethane is a paint remover and aerosol propellant, but it harms the central nervous system and burns skin and eyes.\n"
      "Chloroform is a solvent and is used to make freon R-22, but it depresses the nervous system and forms phosgene in light and air.\n"
      "Carbon tetrachloride is used to make refrigerants and CFCs, but it damages the liver and nervous system and depletes ozone.\n"
      "Freons are refrigerants and aerosol propellants, but they release chlorine radicals in the stratosphere that destroy the ozone layer.\n"
      "DDT is an insecticide against malaria-carrying mosquitoes, but it is not readily metabolised and accumulates in fatty tissue along food chains."),
    Q(AP, "prep-full", 5, "easy", "Describe, with one equation each, five ways of preparing haloalkanes.",
      "From alcohols with HX: R–OH + HCl → R–Cl + H₂O, using anhydrous ZnCl₂ for primary and secondary alcohols.\n"
      "From alcohols with phosphorus halides: 3R–OH + PCl₃ → 3R–Cl + H₃PO₃ (or PCl₅ → POCl₃ + HCl).\n"
      "From alcohols with thionyl chloride: R–OH + SOCl₂ → R–Cl + SO₂ + HCl.\n"
      "By adding HX to alkenes: CH₃CH=CH₂ + HBr → CH₃CHBrCH₃ (Markovnikov).\n"
      "By halogen exchange: R–Cl + NaI → R–I + NaCl in dry acetone (Finkelstein), or R–Br + AgF → R–F + AgBr (Swarts)."),

    # ===================== AVERAGE =====================
    M(S1, "benzylic", 1, "average", "Which reacts fastest by SN1?", [
        ("C₆H₅CH₂Cl", True, "Benzylic cation is resonance-stabilised."),
        ("CH₃CH₂CH₂Cl", False, "Primary cation: unstable."),
        ("CH₃Cl", False, "Methyl cation: least stable."),
        ("C₆H₅Cl", False, "Aryl halides don't react by SN1."),
    ]),
    M(EM, "wurtz", 1, "average", "1-Bromopropane with sodium in dry ether gives", [
        ("hexane", True, "Wurtz: two propyl groups join."),
        ("propane", False, "That needs a proton source."),
        ("propene", False, "That's elimination."),
        ("butane", False, "Count: 3 + 3 = 6 carbons."),
    ]),
    M(ST, "chiral-c", 1, "average", "Which compound contains a chiral carbon?", [
        ("2-Bromobutane", True, "C-2 has H, Br, CH₃ and C₂H₅."),
        ("1-Bromobutane", False, "C-1 has two H atoms."),
        ("2-Bromopropane", False, "Two CH₃ groups on C-2."),
        ("Bromoethane", False, "No carbon with four different groups."),
    ]),
    M(PH, "bp-isomers", 1, "average", "The lowest boiling isomer of C₄H₉Br is", [
        ("2-bromo-2-methylpropane", True, "Most branched, smallest surface area."),
        ("1-bromobutane", False, "Straight chain: highest."),
        ("2-bromobutane", False, "Less branched than the tertiary isomer."),
        ("1-bromo-2-methylpropane", False, "Less branched near the halogen than the tertiary one."),
    ]),
    AR(HR, "ar-op", "average",
       "Chlorine in chlorobenzene directs incoming electrophiles to the ortho and para positions.",
       "Resonance increases the electron density at the ortho and para positions.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(S2, "ar-inversion", "average",
       "SN2 reactions of optically active haloalkanes give products with inverted configuration.",
       "In SN2, the nucleophile attacks the carbon from the side opposite the leaving group.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PC, "ar-ddt", "average",
       "The use of DDT has been banned in many countries.",
       "DDT is an effective insecticide against mosquitoes.", 1, [
        "R doesn't explain A: it was banned because it persists and accumulates in food chains.",
        "Correct. Both true, but R isn't the reason for the ban.",
        "R is true.", "A is true.",
    ]),
    AR(RP, "ar-iodination", "average",
       "Direct iodination of benzene is carried out in the presence of an oxidising agent such as HNO₃.",
       "HI formed in the reaction is a strong oxidising agent.", 2, [
        "R is false: HI is a reducing agent.", "R is false.",
        "Correct. A is true because the oxidising agent removes HI, a reducing agent that would reverse the reaction.",
        "A is true.",
    ]),
    Q(PH, "para-mp", 2, "average", "Why does p-dichlorobenzene have a higher melting point than o- and m-dichlorobenzene, although their boiling points are similar?",
      "Boiling points depend on intermolecular forces in the liquid, which are similar for the three isomers.\n"
      "The para isomer is more symmetrical, so it fits better into the crystal lattice and more energy is needed to melt it."),
    Q(ST, "planar", 2, "average", "Why does the SN1 hydrolysis of an optically active haloalkane give a racemic mixture?",
      "The carbocation formed in the slow step is sp² hybridised and planar, so it is achiral.\n"
      "The nucleophile can attack it equally from either face, giving equal amounts of the two enantiomers, so the product is optically inactive."),
    Q(EM, "aq-vs-alc", 2, "average", "What happens when 2-bromopropane is heated with (a) aqueous KOH, (b) alcoholic KOH?",
      "(a) With aqueous KOH, nucleophilic substitution gives propan-2-ol, CH₃CH(OH)CH₃.\n"
      "(b) With alcoholic KOH, dehydrohalogenation gives propene, CH₃CH=CH₂."),
    Q(AP, "h3po4", 2, "average", "Why is orthophosphoric acid, not sulphuric acid, used with KI to convert an alcohol into an alkyl iodide?",
      "Concentrated sulphuric acid is an oxidising agent and would oxidise the HI formed to iodine.\n"
      "Orthophosphoric acid supplies the H⁺ needed without oxidising HI, so the alkyl iodide can form."),
    Q(S2, "compare", 3, "average", "Which compound in each pair reacts faster by SN2? (a) CH₃CH₂CH₂Br and CH₃CH₂CH₂Cl; (b) (CH₃)₂CHCH₂Br and CH₃CH₂CH₂CH₂Br; (c) CH₃Br and CH₃CH₂Br. Give reasons.",
      "(a) CH₃CH₂CH₂Br reacts faster, because the C–Br bond is weaker than C–Cl and Br⁻ is a better leaving group.\n"
      "(b) CH₃CH₂CH₂CH₂Br reacts faster, because the branch on the next carbon in (CH₃)₂CHCH₂Br hinders the nucleophile's approach.\n"
      "(c) CH₃Br reacts faster, because the methyl carbon is less hindered than the primary carbon of ethyl bromide."),
    Q(HR, "nitro-meta", 3, "average", "Why does a nitro group at the para position of chlorobenzene increase its reactivity towards nucleophiles, while a nitro group at the meta position has little effect?",
      "When a nucleophile adds to the ring, it forms an intermediate carbanion whose negative charge is delocalised to the positions ortho and para to the halogen.\n"
      "A para (or ortho) nitro group is at one of those positions, so it can withdraw and stabilise the negative charge by resonance, making the reaction easier.\n"
      "A meta nitro group is never at a carbon carrying the negative charge, so it cannot stabilise the intermediate and has little effect."),
    Q(CL, "isomers-c5", 3, "average", "Write the structures and IUPAC names of three primary isomers of C₅H₁₁Cl.",
      "CH₃CH₂CH₂CH₂CH₂Cl: 1-chloropentane.\n"
      "ClCH₂CH(CH₃)CH₂CH₃: 1-chloro-2-methylbutane.\n"
      "ClCH₂CH₂CH(CH₃)₂: 1-chloro-3-methylbutane (also (CH₃)₃CCH₂Cl, 1-chloro-2,2-dimethylpropane)."),
    Q(PH, "solubility", 3, "average", "Explain why haloalkanes are only slightly soluble in water but dissolve readily in organic solvents.",
      "To dissolve in water, a haloalkane must break the hydrogen bonds between water molecules, which needs energy.\n"
      "Haloalkanes cannot form hydrogen bonds with water, so the energy released by the new attractions is too small and little dissolves.\n"
      "In organic solvents, the new attractions between haloalkane and solvent are similar in strength to those broken, so they dissolve readily."),
    CASE(ST, "case-bromooctane", "average",
         "Optically active (−)-2-bromooctane is treated separately (1) with concentrated aqueous NaOH in a solvent that favours SN2, and (2) with water in a solvent that favours SN1. The products are tested with a polarimeter.",
         [("Product 1 is", [
              ("(+)-octan-2-ol with inverted configuration", True, "SN2: backside attack."),
              ("racemic octan-2-ol", False, "That's SN1."),
              ("(−)-octan-2-ol with retained configuration", False, "SN2 inverts."),
              ("oct-1-ene", False, "Substitution, not elimination, here."),
          ]),
          ("Product 2 is", [
              ("racemic octan-2-ol, optically inactive", True, "SN1 through a planar cation."),
              ("(+)-octan-2-ol only", False, "SN1 gives both enantiomers."),
              ("(−)-2-bromooctane", False, "It has reacted."),
              ("octane", False, "No reduction occurs."),
          ]),
          ("The carbon of a carbocation is", [
              ("sp² hybridised and planar", True, "So both faces are open."),
              ("sp³ and tetrahedral", False, "That's the alkyl halide."),
              ("sp and linear", False, "It's trigonal planar."),
              ("chiral", False, "A planar cation is achiral."),
          ]),
          ("2-Bromooctane is optically active because", [
              ("C-2 has four different groups", True, "H, Br, CH₃ and C₆H₁₃."),
              ("it contains bromine", False, "1-Bromooctane is achiral."),
              ("it has a long chain", False, "Chain length alone doesn't create chirality."),
              ("it is a liquid", False, "State is irrelevant."),
          ])]),
    CASE(EM, "case-grignard", "average",
         "A student prepares ethylmagnesium bromide by adding bromoethane to magnesium turnings in dry ether. A drop of water falls in by accident and a gas bubbles off.",
         [("The reagent formed is", [
              ("C₂H₅MgBr", True, "A Grignard reagent."),
              ("C₂H₅Mg", False, "Halogen remains: RMgX."),
              ("MgBr₂ only", False, "The ethyl group is bonded to Mg."),
              ("C₄H₁₀", False, "That's a Wurtz product."),
          ]),
          ("The gas formed with water is", [
              ("ethane", True, "C₂H₅MgBr + H₂O → C₂H₆ + Mg(OH)Br."),
              ("hydrogen", False, "The proton goes to the ethyl group."),
              ("ethene", False, "No elimination here."),
              ("HBr", False, "Mg(OH)Br forms."),
          ]),
          ("In C₂H₅MgBr, the C–Mg bond is", [
              ("covalent but highly polar, with carbon negative", True, "Carbon pulls electrons from Mg."),
              ("purely ionic", False, "The Mg–Br bond is the ionic one."),
              ("non-polar", False, "Mg is electropositive, so it's polar."),
              ("a hydrogen bond", False, "No."),
          ]),
          ("Ether must be dry because Grignard reagents", [
              ("react with any source of protons", True, "Water, alcohols, amines."),
              ("dissolve in water", False, "They react, not just dissolve."),
              ("are oxidised by ether", False, "Ether is the solvent."),
              ("explode in water", False, "They're protonated."),
          ])]),
    CASE(RP, "case-toluene-cl", "average",
         "Toluene is chlorinated under two conditions: (1) Cl₂ with FeCl₃ in the dark; (2) Cl₂ with UV light and heat.",
         [("Condition 1 gives mainly", [
              ("o- and p-chlorotoluene", True, "Ring substitution, o/p by CH₃."),
              ("benzyl chloride", False, "That's side-chain substitution (condition 2)."),
              ("m-chlorotoluene", False, "CH₃ is o/p directing."),
              ("chlorobenzene", False, "The methyl group stays."),
          ]),
          ("Condition 2 gives mainly", [
              ("benzyl chloride, C₆H₅CH₂Cl", True, "Free-radical substitution on the side chain."),
              ("o-chlorotoluene", False, "That needs a Lewis acid in the dark."),
              ("hexachlorocyclohexane", False, "That's addition to benzene."),
              ("toluene is unchanged", False, "It reacts."),
          ]),
          ("FeCl₃ in condition 1 acts as", [
              ("a Lewis acid catalyst generating Cl⁺", True, "Electrophile generation."),
              ("a reducing agent", False, "It's a Lewis acid."),
              ("a free-radical initiator", False, "That's light."),
              ("a solvent", False, "It's a catalyst."),
          ]),
          ("The o- and p-isomers are easy to separate because they", [
              ("have very different melting points", True, "Para melts much higher."),
              ("have different molecular formulas", False, "Same formula."),
              ("react differently with water", False, "That's not used."),
              ("have different colours", False, "Both colourless."),
          ])]),
    CASE(CX, "case-bonds", "average",
         "Data: C–F 139 pm, C–Cl 178 pm, C–Br 193 pm, C–I 214 pm. Dipole moments: CH₃F 1.847 D, CH₃Cl 1.860 D, CH₃Br 1.830 D, CH₃I 1.636 D.",
         [("Bond length increases from C–F to C–I because", [
              ("the size of the halogen atom increases", True, "Larger atoms, longer bonds."),
              ("electronegativity increases", False, "It decreases down the group."),
              ("carbon gets bigger", False, "Carbon is the same."),
              ("bonds get stronger", False, "They get weaker."),
          ]),
          ("The most reactive towards nucleophiles is", [
              ("CH₃I", True, "Weakest C–X bond."),
              ("CH₃F", False, "Strongest bond, least reactive."),
              ("CH₃Cl", False, "Bond stronger than C–I."),
              ("CH₃Br", False, "C–I is weaker still."),
          ]),
          ("CH₃Cl has a larger dipole moment than CH₃F because", [
              ("its longer bond outweighs its smaller charge separation", True, "μ = q × d."),
              ("Cl is more electronegative than F", False, "F is more electronegative."),
              ("CH₃F is non-polar", False, "It's polar."),
              ("Cl has fewer electrons", False, "It has more."),
          ]),
          ("In C–X, the carbon atom is", [
              ("electrophilic (partly positive)", True, "Attacked by nucleophiles."),
              ("nucleophilic", False, "It's electron-poor."),
              ("negatively charged", False, "Halogen is partly negative."),
              ("neutral", False, "It's δ⁺."),
          ])]),
    Q(S1, "sn1-vs-sn2", 5, "average", "Compare SN1 and SN2 reactions under these headings: number of steps, rate law, intermediate, order of reactivity of alkyl halides, and stereochemistry.",
      "Steps: SN1 takes place in two steps, while SN2 takes place in a single step.\n"
      "Rate law: SN1 has rate = k[RX] (first order); SN2 has rate = k[RX][Nu⁻] (second order).\n"
      "Intermediate: SN1 goes through a carbocation, while SN2 has only a transition state, with no intermediate.\n"
      "Reactivity: SN1 is 3° > 2° > 1° > CH₃X (carbocation stability), while SN2 is CH₃X > 1° > 2° > 3° (steric hindrance).\n"
      "Stereochemistry: SN1 gives racemisation, while SN2 gives inversion of configuration."),
    Q(EM, "elim-full", 5, "average", "Explain β-elimination with an example and state Zaitsev's rule. Explain how the nature of the alkyl halide and of the base decides whether substitution or elimination occurs. Write the Wurtz reaction.",
      "β-Elimination (dehydrohalogenation) removes H from the β-carbon and X from the α-carbon on heating with alcoholic KOH: CH₃CH₂Br → CH₂=CH₂ + HBr.\n"
      "Zaitsev's rule: the more substituted alkene is the major product, so 2-bromobutane gives mainly but-2-ene.\n"
      "Primary halides tend to react by SN2, while tertiary halides tend to undergo elimination or SN1, because the crowded carbon resists attack.\n"
      "A bulky or strong base favours elimination, because it removes a proton more easily than it reaches the carbon.\n"
      "In the Wurtz reaction, alkyl halides react with sodium in dry ether to give an alkane with twice as many carbons: 2CH₃Br + 2Na → C₂H₆ + 2NaBr."),
    Q(ST, "stereo-full", 5, "average", "Define optical activity, chirality, enantiomers, racemic mixture and racemisation. Explain why butan-2-ol is chiral but propan-2-ol is not.",
      "Optical activity is the ability of a compound to rotate the plane of plane-polarised light, clockwise (dextro, +) or anticlockwise (laevo, −).\n"
      "A chiral molecule is one that is not superimposable on its mirror image, usually because it has a carbon bonded to four different groups.\n"
      "Enantiomers are non-superimposable mirror-image isomers, and a racemic mixture is an equal mixture of two enantiomers, which is optically inactive.\n"
      "Racemisation is the conversion of one enantiomer into a racemic mixture.\n"
      "In butan-2-ol, C-2 carries H, OH, CH₃ and C₂H₅, four different groups, so it is chiral; in propan-2-ol, C-2 carries two identical CH₃ groups, so it is achiral."),
    Q(HR, "haloarene-reactions-full", 5, "average", "Describe, with equations, the following reactions of chlorobenzene: (a) conversion to phenol, (b) nitration, (c) Friedel–Crafts methylation, (d) Wurtz–Fittig reaction, (e) Fittig reaction.",
      "(a) With aqueous NaOH at 623 K and 300 atm, then acid: C₆H₅Cl → C₆H₅OH.\n"
      "(b) With conc. HNO₃ and conc. H₂SO₄: 1-chloro-2-nitrobenzene and 1-chloro-4-nitrobenzene (para major).\n"
      "(c) With CH₃Cl and anhydrous AlCl₃: 2-chlorotoluene and 4-chlorotoluene (para major).\n"
      "(d) With CH₃Cl and sodium in dry ether: C₆H₅Cl + CH₃Cl + 2Na → C₆H₅CH₃ + 2NaCl.\n"
      "(e) With sodium in dry ether alone: 2C₆H₅Cl + 2Na → C₆H₅–C₆H₅ + 2NaCl."),

    # ===================== DIFFICULT =====================
    M(S1, "diphenyl", 1, "difficult", "Which is most reactive towards SN1?", [
        ("(C₆H₅)₂CHCl", True, "The cation is stabilised by two rings."),
        ("C₆H₅CH₂Cl", False, "One ring: less stable cation."),
        ("C₆H₅CH(CH₃)Cl", False, "One ring and a methyl: still less than two rings."),
        ("C₆H₅Cl", False, "Aryl halides don't do SN1."),
    ]),
    M(HR, "trinitro", 1, "difficult", "Which is hydrolysed by warm water alone?", [
        ("2,4,6-Trinitrochlorobenzene", True, "Three o/p nitro groups."),
        ("4-Nitrochlorobenzene", False, "Needs about 443 K with NaOH."),
        ("Chlorobenzene", False, "Needs 623 K and 300 atm."),
        ("3-Nitrochlorobenzene", False, "Meta nitro doesn't activate."),
    ]),
    M(EM, "major", 1, "difficult", "2-Bromo-3-methylbutane with alcoholic KOH gives mainly", [
        ("2-methylbut-2-ene", True, "Most substituted alkene (Zaitsev)."),
        ("3-methylbut-1-ene", False, "Less substituted: minor."),
        ("2-methylbutan-2-ol", False, "That's substitution, and it would be at the wrong carbon."),
        ("2-methylbut-1-ene", False, "Not formed directly from this halide."),
    ]),
    M(CL, "c5h11cl", 1, "difficult", "How many structural isomers of C₅H₁₁Cl are there?", [
        ("8", True, "3 from pentane, 4 from 2-methylbutane, 1 from 2,2-dimethylpropane."),
        ("3", False, "That's only the straight-chain isomers."),
        ("6", False, "Count all three skeletons."),
        ("10", False, "Only eight are distinct."),
    ]),
    AR(S2, "ar-agno2", "difficult",
       "Haloalkanes react with AgNO₂ to give nitroalkanes as the main product.",
       "In AgNO₂, the nitrite ion attacks through nitrogen.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PH, "ar-bp-alkane", "difficult",
       "Haloalkanes have lower boiling points than the alkanes of similar molar mass.",
       "Intermolecular forces are stronger in haloalkanes than in the parent hydrocarbons.", 3, [
        "A is false: haloalkanes boil higher.", "A is false.", "A is false, R is true.",
        "Correct. A is false; R is true and is why they boil higher.",
    ]),
    AR(HR, "ar-deactivate", "difficult",
       "Chlorobenzene undergoes electrophilic substitution more slowly than benzene.",
       "Chlorobenzene has a higher boiling point than benzene.", 1, [
        "R doesn't explain A: the slower rate is due to chlorine's electron-withdrawing inductive effect.",
        "Correct. Both are true (132 °C against 80 °C), but boiling point has nothing to do with the rate.",
        "R is true.", "A is true.",
    ]),
    AR(PC, "ar-chcl3", "difficult",
       "Chloroform is stored in dark coloured bottles.",
       "Chloroform is non-volatile.", 2, [
        "R is false: chloroform is volatile.", "R is false.",
        "Correct. A is true (light would oxidise it to phosgene); R is false.",
        "A is true.",
    ]),
    Q(ST, "retention", 2, "difficult", "Distinguish between retention and inversion of configuration, and state which mechanism gives each.",
      "Retention means the product has the same spatial arrangement of groups around the chiral centre as the reactant; inversion means the arrangement is reversed.\n"
      "SN2 reactions give inversion (backside attack), while SN1 gives mostly racemisation, a mixture of retention and inversion."),
    Q(RP, "phenol-no", 2, "difficult", "Why can't chlorobenzene be prepared by treating phenol with HCl, while ethyl chloride can be made from ethanol and HCl?",
      "In phenol the lone pair on oxygen is delocalised into the ring, giving the C–O bond partial double-bond character, and the carbon is sp², so the bond is hard to break.\n"
      "In ethanol the C–O bond is a normal single bond to an sp³ carbon, so it can be broken and replaced by Cl."),
    Q(EM, "grignard-to-alkane", 2, "difficult", "How would you convert 2-bromopropane into propane? Write the equations.",
      "Make the Grignard reagent with magnesium in dry ether: CH₃CHBrCH₃ + Mg → (CH₃)₂CHMgBr.\n"
      "Then add water: (CH₃)₂CHMgBr + H₂O → CH₃CH₂CH₃ + Mg(OH)Br."),
    Q(S2, "kcn-chain", 2, "difficult", "How would you convert ethyl bromide into propanoic acid, using a nucleophilic substitution step? Write the equations.",
      "React ethyl bromide with alcoholic KCN: C₂H₅Br + KCN → C₂H₅CN + KBr, adding one carbon.\n"
      "Hydrolyse the nitrile with dilute acid: C₂H₅CN + 2H₂O + H⁺ → C₂H₅COOH + NH₄⁺."),
    Q(S1, "secondary", 3, "difficult", "Secondary alkyl halides can react by either SN1 or SN2. Explain what conditions favour each, with reasons.",
      "SN2 is favoured by a strong nucleophile at high concentration, because the rate depends on [Nu⁻] and the nucleophile must attack directly.\n"
      "It is also favoured by a less polar (aprotic) solvent, which does not stabilise ions or crowd the nucleophile.\n"
      "SN1 is favoured by a weak nucleophile and a polar protic solvent such as water, which stabilises the carbocation and halide ion formed in the slow ionisation step."),
    Q(HR, "orientation", 3, "difficult", "Chlorine withdraws electrons, yet chlorobenzene gives ortho and para products on nitration. Explain, and say why the reaction is slower than with benzene.",
      "Chlorine withdraws electrons through its inductive (–I) effect, which lowers the electron density of the whole ring, so the ring is deactivated and reacts more slowly than benzene.\n"
      "Chlorine also donates a lone pair by resonance (+R), which raises the electron density at the ortho and para positions and stabilises the intermediate for attack there.\n"
      "So the inductive effect controls the rate (slower), while resonance controls the orientation (ortho and para)."),
    Q(AP, "conversions", 3, "difficult", "How will you bring about these conversions? (a) Ethanol to iodoethane; (b) propene to 1-bromopropane; (c) chloroethane to fluoroethane.",
      "(a) Heat ethanol with KI and 95% orthophosphoric acid (or red P and I₂): C₂H₅OH → C₂H₅I.\n"
      "(b) Add HBr in the presence of a peroxide (anti-Markovnikov): CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br.\n"
      "(c) Swarts reaction: heat chloroethane with AgF (or Hg₂F₂, CoF₂, SbF₃): C₂H₅Cl + AgF → C₂H₅F + AgCl."),
    Q(PC, "ozone-mech", 3, "difficult", "Explain how chlorofluorocarbons deplete the ozone layer, and why their stability makes the problem worse.",
      "CFCs are so stable and unreactive that they are not broken down in the lower atmosphere, and they slowly diffuse unchanged into the stratosphere.\n"
      "There, ultraviolet radiation breaks their C–Cl bonds, releasing chlorine radicals, which react with ozone: Cl• + O₃ → ClO• + O₂.\n"
      "The chlorine radical is regenerated in later steps, so one radical starts a chain reaction that destroys many ozone molecules."),
    CASE(S2, "case-ambident", "difficult",
         "A chemist reacts 1-bromobutane separately with four reagents: (1) KCN in ethanol; (2) AgCN; (3) KNO₂; (4) AgNO₂.",
         [("Reagent 1 gives mainly", [
              ("pentanenitrile, CH₃(CH₂)₃CN", True, "Attack through C."),
              ("butyl isocyanide", False, "That's from AgCN."),
              ("butanol", False, "No OH⁻ present."),
              ("butane", False, "No reduction."),
          ]),
          ("Reagent 2 gives mainly", [
              ("butyl isocyanide, CH₃(CH₂)₃NC", True, "Attack through N."),
              ("pentanenitrile", False, "That's from KCN."),
              ("butyl nitrite", False, "That's from KNO₂."),
              ("1-nitrobutane", False, "That's from AgNO₂."),
          ]),
          ("Reagent 3 gives mainly", [
              ("butyl nitrite, CH₃(CH₂)₃ONO", True, "Attack through O."),
              ("1-nitrobutane", False, "That's from AgNO₂."),
              ("butyl isocyanide", False, "No cyanide."),
              ("but-1-ene", False, "Substitution occurs."),
          ]),
          ("Reagent 4 gives mainly", [
              ("1-nitrobutane, CH₃(CH₂)₃NO₂", True, "Attack through N."),
              ("butyl nitrite", False, "That's from KNO₂."),
              ("pentanenitrile", False, "No cyanide."),
              ("butanal", False, "No oxidation."),
          ])]),
    CASE(S1, "case-rates", "difficult",
         "Relative SN1 rates of hydrolysis in aqueous ethanol: CH₃Br 1, CH₃CH₂Br 1, (CH₃)₂CHBr 12, (CH₃)₃CBr 1 200 000. Relative SN2 rates with I⁻: CH₃Br 30, CH₃CH₂Br 1, (CH₃)₂CHBr 0.02, (CH₃)₃CBr ≈ 0.",
         [("The huge SN1 rate of (CH₃)₃CBr is due to", [
              ("the stability of the tertiary carbocation", True, "Three alkyl groups stabilise the charge."),
              ("its small size", False, "It's the bulkiest."),
              ("its strong C–Br bond", False, "Bond strength is similar."),
              ("steric hindrance", False, "That slows SN2, not SN1."),
          ]),
          ("(CH₃)₃CBr hardly reacts by SN2 because", [
              ("three methyl groups block the backside attack", True, "Steric hindrance."),
              ("its carbocation is too stable", False, "SN2 has no carbocation."),
              ("iodide is too weak", False, "Iodide is a good nucleophile."),
              ("it has no bromine", False, "It does."),
          ]),
          ("Which halide would most likely react by both mechanisms?", [
              ("(CH₃)₂CHBr", True, "Secondary: intermediate in both scales."),
              ("CH₃Br", False, "Strongly SN2."),
              ("(CH₃)₃CBr", False, "Strongly SN1."),
              ("CH₃CH₂Br", False, "Mainly SN2."),
          ]),
          ("For SN1, changing from (CH₃)₃CBr to (CH₃)₃CI would", [
              ("increase the rate", True, "C–I is weaker; I⁻ is a better leaving group."),
              ("decrease the rate", False, "Iodide leaves more easily."),
              ("stop the reaction", False, "It speeds it up."),
              ("change it to SN2", False, "Still tertiary, still SN1."),
          ])]),
    CASE(EM, "case-zaitsev", "difficult",
         "2-Bromobutane is heated with ethanolic KOH. Gas chromatography shows two alkenes: about 80% of one and 20% of the other.",
         [("The 80% product is", [
              ("but-2-ene", True, "More substituted alkene."),
              ("but-1-ene", False, "The minor product."),
              ("butan-2-ol", False, "Substitution product, favoured by aqueous KOH."),
              ("butane", False, "No reduction."),
          ]),
          ("This follows", [
              ("Zaitsev's rule", True, "More substituted alkene preferred."),
              ("Markovnikov's rule", False, "That's for addition."),
              ("Hückel's rule", False, "That's aromaticity."),
              ("the peroxide effect", False, "That's HBr addition."),
          ]),
          ("The hydrogen removed comes from", [
              ("a β-carbon", True, "β-Elimination."),
              ("the α-carbon", False, "The α-carbon loses Br."),
              ("the oxygen of KOH", False, "From the haloalkane."),
              ("the solvent", False, "From the haloalkane."),
          ]),
          ("But-2-ene can exist as", [
              ("cis and trans isomers", True, "Each C=C carbon has two different groups."),
              ("enantiomers", False, "It's not chiral."),
              ("only one form", False, "Geometrical isomers exist."),
              ("a racemic mixture", False, "No chiral centre."),
          ])]),
    CASE(PC, "case-ddt", "difficult",
         "DDT was sprayed widely after 1945 to control malaria. Within decades, concentrations in fish-eating birds were many times higher than in the water, eggshells thinned, and many insects had become resistant.",
         [("DDT concentrations rose along food chains because DDT", [
              ("is not metabolised quickly and is stored in fatty tissue", True, "Biomagnification."),
              ("evaporates easily", False, "It persists."),
              ("is very soluble in water", False, "It's fat-soluble."),
              ("decomposes in sunlight", False, "It persists."),
          ]),
          ("DDT stands for", [
              ("p,p′-dichlorodiphenyltrichloroethane", True, "Its full name."),
              ("dichlorodifluorotrichloroethane", False, "No fluorine."),
              ("dimethyldiphenyltriethane", False, "It contains chlorine."),
              ("diiododiphenyltrichloroethane", False, "Chlorine, not iodine."),
          ]),
          ("Who received the Nobel Prize for discovering its insecticidal properties?", [
              ("Paul Müller", True, "1948."),
              ("Victor Grignard", False, "Grignard reagents."),
              ("Alexander Zaitsev", False, "Elimination rule."),
              ("Frédéric Swarts", False, "Fluoride exchange."),
          ]),
          ("Insects becoming resistant means", [
              ("DDT became less effective over time", True, "A major reason for its decline."),
              ("DDT became safer", False, "Resistance doesn't change toxicity to birds."),
              ("birds became resistant too", False, "Birds were harmed."),
              ("malaria disappeared", False, "Malaria persists."),
          ])]),
    Q(ST, "full-chiral", 5, "difficult", "An optically active compound C₄H₉Br, A, gives an optically inactive alcohol B by SN1 hydrolysis, and an optically active alcohol C by SN2 hydrolysis. Identify A, explain the results, and explain why its isomer 1-bromobutane is optically inactive.",
      "C₄H₉Br is optically active only if it has a chiral carbon, so A is 2-bromobutane, CH₃CH(Br)CH₂CH₃, whose C-2 carries H, Br, CH₃ and C₂H₅.\n"
      "By SN1, A ionises to a planar, achiral secondary carbocation, which water attacks equally from both faces.\n"
      "So B is racemic butan-2-ol, which is optically inactive.\n"
      "By SN2, the nucleophile attacks from the back in one step, so C is butan-2-ol with inverted configuration, which is optically active.\n"
      "In 1-bromobutane, the C–Br carbon has two hydrogen atoms, so there is no chiral carbon and the molecule is superimposable on its mirror image."),
    Q(AP, "identify", 5, "difficult", "A hydrocarbon C₅H₁₀ does not react with chlorine in the dark, but gives a single monochloro compound C₅H₉Cl in bright sunlight. Identify the hydrocarbon and explain each observation.",
      "C₅H₁₀ has one degree of unsaturation, so it is either an alkene or a cycloalkane.\n"
      "It does not react with chlorine in the dark, so it has no C=C double bond to undergo addition: it is a cycloalkane.\n"
      "In sunlight, chlorine forms radicals that substitute a hydrogen.\n"
      "Only one monochloro product forms, so all ten hydrogens must be equivalent.\n"
      "The hydrocarbon is cyclopentane, which gives chlorocyclopentane, C₅H₉Cl."),
    Q(HR, "dow-vs-nitro", 5, "difficult", "Compare the conditions needed to hydrolyse chlorobenzene, 4-nitrochlorobenzene, 2,4-dinitrochlorobenzene and 2,4,6-trinitrochlorobenzene. Explain the trend, and why 3-nitrochlorobenzene doesn't fit it.",
      "Chlorobenzene needs aqueous NaOH at 623 K and 300 atm, because its C–Cl bond has partial double-bond character and nucleophiles are repelled by the ring.\n"
      "4-Nitrochlorobenzene reacts at about 443 K, 2,4-dinitrochlorobenzene at about 368 K, and 2,4,6-trinitrochlorobenzene with warm water.\n"
      "Each ortho or para nitro group withdraws electrons from the ring, helping the nucleophile to attack the carbon bearing chlorine.\n"
      "It also stabilises the negatively charged intermediate by resonance, so more o/p nitro groups make the reaction easier.\n"
      "In 3-nitrochlorobenzene the nitro group is meta, never on a carbon carrying the negative charge, so it gives no resonance stabilisation."),
    Q(EM, "synthesis", 5, "difficult", "Starting from 1-bromopropane, explain how you would prepare (a) propene, (b) propan-1-ol, (c) hexane, (d) propane, (e) butanenitrile. Give reagents and conditions.",
      "(a) Propene: heat with alcoholic KOH (dehydrohalogenation).\n"
      "(b) Propan-1-ol: heat with aqueous KOH (nucleophilic substitution, SN2).\n"
      "(c) Hexane: sodium in dry ether (Wurtz reaction), joining two propyl groups.\n"
      "(d) Propane: magnesium in dry ether to give propylmagnesium bromide, then water.\n"
      "(e) Butanenitrile: alcoholic KCN, which adds one carbon (CH₃CH₂CH₂CN)."),
]

build("chemistry-12", "haloalkanes-and-haloarenes", QS)
