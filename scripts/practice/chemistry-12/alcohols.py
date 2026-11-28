"""Class 12 Chemistry, Chapter 7 Alcohols, Phenols and Ethers: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/chemistry-12/alcohols.py
Numericals (fermentation masses, isomer counts) are checked in check() first."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

CLS, STR, APR, PPR = "alcohol-classification", "oh-structures", "alcohol-preparation", "phenol-preparation"
PHY, ACI, ARX, PRX = "alc-phenol-physical", "alc-phenol-acidity", "alcohol-reactions", "phenol-reactions"
COM, EPR, ERX = "commercial-alcohols", "ether-preparation", "ether-reactions"


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    assert near(90 / 180 * 2 * 46, 46)          # 90 g glucose -> 46 g ethanol
    assert near(90 / 180 * 2 * 22.7, 22.7)      # CO2 at STP (22.7 L/mol)
    assert near(4.6 / 46 / 2 * 180, 9.0)        # glucose needed for 4.6 g ethanol
    assert len(["butan-1-ol", "butan-2-ol", "2-methylpropan-1-ol", "2-methylpropan-2-ol"]) == 4
    assert len(["methoxypropane", "2-methoxypropane", "ethoxyethane"]) == 3


check()

QS = [
    # ===================== EASY =====================
    M(CLS, "phenol-def", 1, "easy", "Which compound is a phenol?", [
        ("C₆H₅OH", True, "–OH directly on the ring."),
        ("C₆H₅CH₂OH", False, "–OH on CH₂: an alcohol."),
        ("C₆H₅OCH₃", False, "That's an ether (anisole)."),
        ("CH₃OH", False, "An alcohol."),
    ]),
    M(ARX, "lucas", 1, "easy", "Lucas reagent is", [
        ("conc. HCl + anhydrous ZnCl₂", True, "Distinguishes 1°, 2°, 3° alcohols."),
        ("conc. H₂SO₄ + K₂Cr₂O₇", False, "That's an oxidising mixture."),
        ("NaOH + CHCl₃", False, "That's Reimer–Tiemann."),
        ("Br₂ in CS₂", False, "That brominates phenol."),
    ]),
    M(PRX, "tribromo", 1, "easy", "Phenol with bromine water gives", [
        ("2,4,6-tribromophenol", True, "A white precipitate at once."),
        ("p-bromophenol only", False, "That's with Br₂ in CS₂ at low temperature."),
        ("bromobenzene", False, "The –OH stays."),
        ("no reaction", False, "It reacts immediately."),
    ]),
    M(COM, "wood-spirit", 1, "easy", "Wood spirit is", [
        ("methanol", True, "Once made by destructive distillation of wood."),
        ("ethanol", False, "Ethanol is from fermentation."),
        ("propanol", False, "No."),
        ("phenol", False, "Phenol is carbolic acid."),
    ]),
    AR(ACI, "ar-phenol", "easy",
       "Phenol is more acidic than ethanol.",
       "The phenoxide ion is stabilised by resonance.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PHY, "ar-bp", "easy",
       "Ethanol has a much higher boiling point than methoxymethane.",
       "Ethanol and methoxymethane have the same molar mass.", 1, [
        "R doesn't explain A: ethanol boils higher because of hydrogen bonding.",
        "Correct. Both are true (both 46 g mol⁻¹), but equal masses can't explain a difference.",
        "R is true.", "A is true.",
    ]),
    AR(EPR, "ar-williamson", "easy",
       "In the Williamson synthesis, primary alkyl halides are preferred.",
       "Williamson synthesis is an SN1 reaction.", 2, [
        "R is false: it's SN2.", "R is false.",
        "Correct. A is true (SN2 needs an unhindered carbon); R is false.", "A is true.",
    ]),
    AR(ARX, "ar-tertiary-ox", "easy",
       "Tertiary alcohols are readily oxidised to ketones by acidified K₂Cr₂O₇.",
       "Tertiary alcohols have no hydrogen atom on the carbinol carbon.", 3, [
        "A is false: they resist oxidation.", "A is false.", "A is false, R is true.",
        "Correct. A is false because of R.",
    ]),
    Q(CLS, "classify", 2, "easy", "Classify as primary, secondary or tertiary: (a) CH₃CH(OH)CH₃, (b) (CH₃)₃COH, (c) CH₃CH₂CH₂OH, (d) C₆H₅CH(OH)CH₃.",
      "(a) Propan-2-ol is secondary and (b) 2-methylpropan-2-ol is tertiary.\n"
      "(c) Propan-1-ol is primary and (d) 1-phenylethanol is a secondary (benzylic) alcohol."),
    Q(APR, "hydroboration", 2, "easy", "What is hydroboration–oxidation? Give the product from propene.",
      "Diborane adds to an alkene to give a trialkylborane, which is oxidised by hydrogen peroxide in aqueous NaOH to an alcohol.\n"
      "The net addition of water is anti-Markovnikov, so propene gives propan-1-ol."),
    Q(PRX, "kolbe", 2, "easy", "Write Kolbe's reaction and name its product.",
      "Phenol is converted to sodium phenoxide with NaOH, and the phenoxide reacts with carbon dioxide under pressure.\n"
      "On acidification, ortho-hydroxybenzoic acid (salicylic acid) is the main product."),
    Q(COM, "denature", 2, "easy", "What is denatured alcohol? Why is it made?",
      "Denatured alcohol is commercial ethanol made unfit for drinking by adding copper sulphate (to colour it) and pyridine (a foul-smelling liquid).\n"
      "It allows ethanol to be sold cheaply for industrial use without being drunk."),
    Q(PPR, "cumene", 3, "easy", "Describe the preparation of phenol from cumene. What is the by-product?",
      "Cumene (isopropylbenzene) is oxidised by air to cumene hydroperoxide.\n"
      "The hydroperoxide is treated with dilute acid, which converts it into phenol.\n"
      "Acetone (propanone) is formed as a by-product in large amounts."),
    Q(ARX, "oxidation", 3, "easy", "What are the products of oxidising (a) a primary alcohol with PCC, (b) a primary alcohol with acidified KMnO₄, (c) a secondary alcohol with CrO₃?",
      "(a) PCC stops at the aldehyde, so a primary alcohol gives an aldehyde.\n"
      "(b) Strong oxidants such as acidified KMnO₄ oxidise the aldehyde further, giving a carboxylic acid.\n"
      "(c) A secondary alcohol is oxidised by CrO₃ to a ketone."),
    Q(ERX, "hi-cleavage", 3, "easy", "What happens when methoxyethane is heated with concentrated HI? Explain which products form.",
      "The ether oxygen is first protonated by HI.\n"
      "Iodide ion then attacks the less hindered carbon, the methyl group, by SN2.\n"
      "So the products are methyl iodide, CH₃I, and ethanol, C₂H₅OH."),
    Q(PHY, "solubility", 3, "easy", "Why are lower alcohols soluble in water? How does solubility change with molecular size?",
      "The –OH group of an alcohol forms hydrogen bonds with water molecules, so lower alcohols dissolve readily.\n"
      "As the alkyl group gets larger, the hydrophobic hydrocarbon part grows.\n"
      "So solubility in water decreases with increasing molecular size."),
    CASE(ARX, "case-lucas", "easy",
         "Three alcohols, P, Q and R, each C₄H₁₀O, are tested with Lucas reagent at room temperature. P turns cloudy immediately, Q turns cloudy after about five minutes, and R stays clear.",
         [("P is", [
              ("2-methylpropan-2-ol", True, "Tertiary: instant turbidity."),
              ("butan-1-ol", False, "Primary: no turbidity."),
              ("butan-2-ol", False, "Secondary: about 5 minutes."),
              ("ethoxyethane", False, "Not an alcohol."),
          ]),
          ("Q is", [
              ("butan-2-ol", True, "Secondary."),
              ("2-methylpropan-2-ol", False, "That's P."),
              ("butan-1-ol", False, "That would stay clear."),
              ("2-methylpropan-1-ol", False, "Primary: stays clear."),
          ]),
          ("The cloudiness is caused by", [
              ("the insoluble alkyl chloride formed", True, "Alcohols dissolve in the reagent; chlorides don't."),
              ("precipitated ZnCl₂", False, "ZnCl₂ stays dissolved."),
              ("an alkene", False, "Chloride forms."),
              ("water", False, "No."),
          ]),
          ("The order of reactivity is", [
              ("3° > 2° > 1°", True, "Follows carbocation stability."),
              ("1° > 2° > 3°", False, "Reversed."),
              ("2° > 3° > 1°", False, "Tertiary is fastest."),
              ("all equal", False, "They differ clearly."),
          ])]),
    CASE(PRX, "case-nitration", "easy",
         "Phenol is treated with dilute nitric acid at 298 K. Two isomers form and are separated by steam distillation: one distils over with the steam, the other remains behind.",
         [("The two isomers are", [
              ("o- and p-nitrophenol", True, "–OH is o,p-directing."),
              ("m- and p-nitrophenol", False, "No meta."),
              ("picric acid and phenol", False, "Picric acid needs conc. HNO₃."),
              ("nitrobenzene and water", False, "The –OH stays."),
          ]),
          ("The isomer that distils with steam is", [
              ("o-nitrophenol", True, "Intramolecular H-bond."),
              ("p-nitrophenol", False, "Intermolecular H-bonds hold it back."),
              ("both", False, "Only one is steam volatile."),
              ("neither", False, "One distils."),
          ]),
          ("With concentrated nitric acid, phenol gives", [
              ("2,4,6-trinitrophenol (picric acid)", True, "Three nitro groups."),
              ("only o-nitrophenol", False, "More nitro groups add."),
              ("benzoquinone only", False, "Nitration is the main reaction."),
              ("no reaction", False, "It reacts vigorously."),
          ]),
          ("Phenol nitrates more easily than benzene because –OH is", [
              ("activating", True, "It donates electrons to the ring."),
              ("deactivating", False, "–OH activates."),
              ("meta-directing", False, "It's o,p-directing."),
              ("a leaving group", False, "It stays on the ring."),
          ])]),
    CASE(COM, "case-fermentation", "easy",
         "In a sugar mill, molasses is diluted and yeast is added. The tank is sealed from air. After several days, the liquid contains about 12% ethanol and CO₂ has bubbled off.",
         [("The enzyme converting sucrose to glucose and fructose is", [
              ("invertase", True, "First step."),
              ("zymase", False, "Zymase does the fermentation."),
              ("amylase", False, "That acts on starch."),
              ("pepsin", False, "A protein-digesting enzyme."),
          ]),
          ("The enzyme converting glucose to ethanol is", [
              ("zymase", True, "From yeast."),
              ("invertase", False, "That's the first step."),
              ("lipase", False, "Acts on fats."),
              ("maltase", False, "Acts on maltose."),
          ]),
          ("The tank is sealed from air because", [
              ("oxygen would oxidise ethanol to ethanoic acid", True, "Anaerobic conditions are needed."),
              ("CO₂ must be kept in", False, "CO₂ is released."),
              ("yeast dies in the dark", False, "Not the reason."),
              ("air makes methanol", False, "No."),
          ]),
          ("Fermentation stops naturally at about", [
              ("14% ethanol", True, "Zymase is inhibited."),
              ("50% ethanol", False, "Much lower."),
              ("95% ethanol", False, "That's the azeotrope from distillation."),
              ("1% ethanol", False, "Higher than that."),
          ])]),
    CASE(EPR, "case-ether", "easy",
         "A student heats ethanol with concentrated sulphuric acid. At 413 K a sweet-smelling volatile liquid forms; at 443 K a gas that decolourises bromine water forms.",
         [("The liquid at 413 K is", [
              ("ethoxyethane", True, "Intermolecular dehydration."),
              ("ethene", False, "That's the gas at 443 K."),
              ("ethanal", False, "No oxidation."),
              ("ethyl hydrogen sulphate only", False, "The ether is the product."),
          ]),
          ("The gas at 443 K is", [
              ("ethene", True, "It decolourises bromine water."),
              ("ethane", False, "Saturated: doesn't decolourise."),
              ("CO₂", False, "No."),
              ("methane", False, "No."),
          ]),
          ("This dehydration method is suitable for making", [
              ("symmetrical ethers from primary alcohols", True, "2° and 3° give alkenes."),
              ("ethers from tertiary alcohols", False, "Those give alkenes."),
              ("any unsymmetrical ether", False, "Mixtures would form; use Williamson."),
              ("aryl ethers", False, "Phenols don't react this way."),
          ]),
          ("For an unsymmetrical ether, the better method is", [
              ("Williamson synthesis", True, "R–X + R′O⁻Na⁺."),
              ("Kolbe's reaction", False, "That makes salicylic acid."),
              ("Reimer–Tiemann", False, "That makes salicylaldehyde."),
              ("Lucas test", False, "That's a test."),
          ])]),
    Q(ACI, "acidity-full", 5, "easy", "Explain why (a) alcohols are weaker acids than water, (b) phenol is more acidic than ethanol, and (c) p-nitrophenol is more acidic than phenol, while p-cresol is less acidic.",
      "(a) Alkyl groups release electrons (+I effect), increasing electron density on oxygen and destabilising the alkoxide ion, so alcohols lose H⁺ less readily than water.\n"
      "(b) In phenol the –OH is on an sp² carbon, and the phenoxide ion is stabilised by delocalisation of its negative charge over the ring.\n"
      "The ethoxide ion has no such stabilisation, so phenol is the stronger acid.\n"
      "(c) The –NO₂ group at para withdraws electrons and further delocalises the negative charge, stabilising the phenoxide, so p-nitrophenol is more acidic.\n"
      "The –CH₃ group in p-cresol releases electrons, destabilising the phenoxide, so p-cresol is less acidic than phenol."),
    Q(APR, "prep-full", 5, "easy", "Describe, with one equation each, how alcohols are prepared by (a) acid-catalysed hydration of alkenes, (b) reduction of aldehydes and ketones, and (c) Grignard reagents. Say which class of alcohol each Grignard route gives.",
      "(a) Alkenes react with water in the presence of acid by Markovnikov addition: CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃.\n"
      "(b) Aldehydes are reduced to primary alcohols and ketones to secondary alcohols by H₂/Pd, NaBH₄ or LiAlH₄: CH₃CHO + H₂ → CH₃CH₂OH.\n"
      "(c) A Grignard reagent adds to a carbonyl compound and the adduct is hydrolysed: CH₃MgBr + HCHO → CH₃CH₂OMgBr → CH₃CH₂OH.\n"
      "Methanal gives a primary alcohol, and any other aldehyde gives a secondary alcohol.\n"
      "Ketones give tertiary alcohols, for example CH₃MgBr with propanone gives 2-methylpropan-2-ol."),
    Q(PRX, "phenol-rxns-full", 5, "easy", "Describe, with equations or products, these reactions of phenol: (a) bromination in CS₂ and with bromine water, (b) Kolbe's reaction, (c) Reimer–Tiemann reaction, (d) heating with zinc dust.",
      "(a) With Br₂ in CS₂ at low temperature, phenol gives mainly p-bromophenol (with some o-bromophenol).\n"
      "With bromine water it gives a white precipitate of 2,4,6-tribromophenol.\n"
      "(b) Kolbe: sodium phenoxide reacts with CO₂ and, after acidification, gives salicylic acid (o-hydroxybenzoic acid).\n"
      "(c) Reimer–Tiemann: phenol with chloroform and aqueous NaOH, then acid, gives salicylaldehyde (o-hydroxybenzaldehyde).\n"
      "(d) On heating with zinc dust, phenol is reduced to benzene."),
    Q(ERX, "ether-full", 5, "easy", "Explain why ethers (a) have low boiling points compared with alcohols, (b) are fairly soluble in water, and (c) are unreactive. Describe their reaction with HI.",
      "(a) Ethers have no O–H group, so their molecules cannot hydrogen bond with each other, and their boiling points are close to those of alkanes of similar mass.\n"
      "(b) The ether oxygen can accept hydrogen bonds from water molecules, so lower ethers are about as soluble as alcohols of similar mass.\n"
      "(c) The C–O–C linkage has no acidic hydrogen and is not easily attacked, so ethers are among the least reactive functional groups.\n"
      "With concentrated HI at high temperature, the ether is protonated and iodide attacks a carbon, splitting it into an alkyl iodide and an alcohol.\n"
      "For example, CH₃OC₂H₅ + HI → CH₃I + C₂H₅OH (the smaller group becomes the iodide by SN2)."),

    # ===================== AVERAGE =====================
    M(APR, "grignard-tert", 1, "average", "Which pair gives a tertiary alcohol after hydrolysis?", [
        ("CH₃MgBr + CH₃COCH₃", True, "Ketone → tertiary alcohol."),
        ("CH₃MgBr + HCHO", False, "Methanal → primary alcohol."),
        ("CH₃MgBr + CH₃CHO", False, "Other aldehydes → secondary alcohols."),
        ("CH₃MgBr + H₂O", False, "That gives methane."),
    ]),
    M(ACI, "strongest", 1, "average", "Which is the strongest acid?", [
        ("p-Nitrophenol", True, "pKa 7.1."),
        ("Phenol", False, "pKa 10.0."),
        ("p-Cresol", False, "pKa 10.2."),
        ("Ethanol", False, "pKa about 15.9."),
    ]),
    M(ERX, "anisole-hi", 1, "average", "Anisole on heating with HI gives", [
        ("phenol and methyl iodide", True, "The O–CH₃ bond breaks."),
        ("iodobenzene and methanol", False, "The O–aryl bond is too strong."),
        ("benzene and methanol", False, "No."),
        ("iodobenzene and methyl iodide", False, "Phenol, not iodobenzene."),
    ]),
    M(STR, "angle", 1, "average", "The C–O–C bond angle in methoxymethane is", [
        ("111.7°", True, "Bulky methyl groups repel."),
        ("104.5°", False, "That's water's H–O–H."),
        ("108.9°", False, "That's methanol's C–O–H."),
        ("120°", False, "Oxygen is sp³."),
    ]),
    AR(PRX, "ar-steam", "average",
       "o-Nitrophenol can be separated from p-nitrophenol by steam distillation.",
       "o-Nitrophenol has intramolecular hydrogen bonding, so it is more volatile.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(ARX, "ar-dehyd", "average",
       "Tertiary alcohols are dehydrated more readily than primary alcohols.",
       "Tertiary carbocations are more stable than primary carbocations.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(COM, "ar-methanol", "average",
       "Methanol poisoning is treated by giving dilute ethanol intravenously.",
       "Methanol boils at 337 K.", 1, [
        "R doesn't explain A: ethanol competes for the enzymes that oxidise methanol.",
        "Correct. Both true, but R is unrelated.",
        "R is true.", "A is true.",
    ]),
    AR(PPR, "ar-phenol-hcl", "average",
       "Phenol can be made by heating chlorobenzene with aqueous NaOH at room temperature.",
       "The C–Cl bond in chlorobenzene has partial double-bond character.", 3, [
        "A is false: it needs 623 K and high pressure.", "A is false.", "A is false, R is true.",
        "Correct. A is false, because of R.",
    ]),
    Q(STR, "phenol-co", 2, "average", "Why is the C–O bond length in phenol (136 pm) shorter than in methanol (142 pm)?",
      "In phenol the carbon bonded to oxygen is sp² hybridised, which holds the bonding electrons more closely.\n"
      "Also, a lone pair on oxygen is partly delocalised into the ring, giving the C–O bond partial double-bond character."),
    Q(ARX, "copper", 2, "average", "What happens when vapours of (a) propan-1-ol, (b) propan-2-ol and (c) 2-methylpropan-2-ol are passed over hot copper at 573 K?",
      "(a) Propan-1-ol is dehydrogenated to propanal, and (b) propan-2-ol to propanone.\n"
      "(c) 2-Methylpropan-2-ol, a tertiary alcohol, is dehydrated to 2-methylpropene."),
    Q(EPR, "williamson-choice", 2, "average", "Which reactants would you choose to make 2-methoxy-2-methylpropane by Williamson synthesis? Explain.",
      "Use sodium tert-butoxide, (CH₃)₃CO⁻Na⁺, with methyl bromide, CH₃Br.\n"
      "Using tert-butyl bromide with sodium methoxide would give mainly 2-methylpropene by elimination, because tertiary halides eliminate with strong bases."),
    Q(PHY, "bp-order", 2, "average", "Arrange in increasing order of boiling point: ethanol, propane, methoxymethane. Explain.",
      "Propane < methoxymethane < ethanol.\n"
      "Propane has only weak van der Waals forces, methoxymethane adds dipole–dipole attractions, and ethanol forms intermolecular hydrogen bonds."),
    Q(ACI, "nitro-order", 3, "average", "Arrange o-, m- and p-nitrophenol and phenol in order of increasing acid strength, and explain the position of m-nitrophenol.",
      "Phenol (10.0) < m-nitrophenol (8.3) < o-nitrophenol (7.2) ≈ p-nitrophenol (7.1).\n"
      "All nitro groups withdraw electrons and stabilise the phenoxide ion, so each nitrophenol is stronger than phenol.\n"
      "At the meta position the nitro group withdraws only by induction, as it cannot share the delocalised negative charge, so m-nitrophenol is the weakest of the three."),
    Q(APR, "grignard-design", 3, "average", "Show how you would prepare (a) propan-2-ol and (b) 2-methylbutan-2-ol using Grignard reagents.",
      "(a) CH₃MgBr reacts with ethanal, CH₃CHO, and the adduct is hydrolysed to propan-2-ol, CH₃CH(OH)CH₃.\n"
      "(b) C₂H₅MgBr reacts with propanone, CH₃COCH₃ (or CH₃MgBr with butanone).\n"
      "Hydrolysis of the adduct with dilute acid gives 2-methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃."),
    Q(ERX, "tert-ether", 3, "average", "Explain why (CH₃)₃C–O–CH₃ gives (CH₃)₃CI and CH₃OH with HI, while CH₃–O–C₂H₅ gives CH₃I and C₂H₅OH.",
      "In both cases the ether is first protonated by HI.\n"
      "With the tertiary ether, methanol leaves to form the stable tertiary carbocation, which iodide then attacks (SN1), giving (CH₃)₃CI and CH₃OH.\n"
      "With methoxyethane, no stable carbocation forms, so iodide attacks the less hindered methyl carbon by SN2, giving CH₃I and C₂H₅OH."),
    Q(PPR, "three-ways", 3, "average", "Give three laboratory or industrial methods of preparing phenol, naming the starting material and key reagent for each.",
      "From chlorobenzene: fusion with NaOH at 623 K and high pressure, then acidification.\n"
      "From benzenesulphonic acid: fusion with molten NaOH, then acidification.\n"
      "From benzenediazonium chloride: warming with water (or from cumene: air oxidation, then dilute acid)."),
    CASE(ACI, "case-pka", "average",
         "pKa values: ethanol 15.9, water 15.7, phenol 10.0, p-cresol 10.2, m-nitrophenol 8.3, o-nitrophenol 7.2, p-nitrophenol 7.1.",
         [("Which reacts with aqueous NaOH?", [
              ("Phenol", True, "Acidic enough (pKa 10)."),
              ("Ethanol", False, "Weaker than water."),
              ("Water", False, "No reaction to speak of."),
              ("None", False, "Phenol does."),
          ]),
          ("Ethanol is weaker than water because", [
              ("the ethyl group releases electrons, destabilising ethoxide", True, "+I effect."),
              ("ethanol has more hydrogen atoms", False, "Not the reason."),
              ("ethoxide is resonance-stabilised", False, "It isn't."),
              ("ethanol is a gas", False, "It's a liquid."),
          ]),
          ("p-Cresol is slightly weaker than phenol because", [
              ("–CH₃ releases electrons", True, "Destabilises phenoxide."),
              ("–CH₃ withdraws electrons", False, "It releases."),
              ("p-cresol has no –OH", False, "It has –OH."),
              ("of hydrogen bonding", False, "Not the main factor."),
          ]),
          ("The strongest acid listed is", [
              ("p-nitrophenol", True, "Lowest pKa (7.1)."),
              ("o-nitrophenol", False, "7.2: very close, but slightly weaker."),
              ("phenol", False, "10.0."),
              ("m-nitrophenol", False, "8.3."),
          ])]),
    CASE(ARX, "case-oxidation", "average",
         "Three alcohols are oxidised: X (C₃H₈O) gives an aldehyde with PCC and an acid with KMnO₄; Y (C₃H₈O) gives a ketone with CrO₃; Z (C₄H₁₀O) resists oxidation but is dehydrated over hot copper.",
         [("X is", [
              ("propan-1-ol", True, "Primary."),
              ("propan-2-ol", False, "That's Y."),
              ("methoxyethane", False, "An ether can't be oxidised like this."),
              ("2-methylpropan-2-ol", False, "That's C₄."),
          ]),
          ("Y gives", [
              ("propanone", True, "Secondary alcohol → ketone."),
              ("propanal", False, "That's from X."),
              ("propanoic acid", False, "Secondary alcohols give ketones."),
              ("propene", False, "Oxidation, not dehydration."),
          ]),
          ("Z is", [
              ("2-methylpropan-2-ol", True, "Tertiary: resists oxidation."),
              ("butan-1-ol", False, "Primary: easily oxidised."),
              ("butan-2-ol", False, "Secondary: gives a ketone."),
              ("ethoxyethane", False, "An ether."),
          ]),
          ("Z over hot copper at 573 K gives", [
              ("2-methylpropene", True, "Tertiary alcohols are dehydrated."),
              ("butanone", False, "Tertiary alcohols can't form ketones."),
              ("butanal", False, "No."),
              ("no reaction", False, "It is dehydrated."),
          ])]),
    CASE(ERX, "case-anisole", "average",
         "Anisole (methoxybenzene) is used in perfumes. A chemist studies its reactions: with Br₂ in ethanoic acid, with conc. HNO₃/H₂SO₄, and with hot concentrated HI.",
         [("With Br₂ in ethanoic acid, the main product is", [
              ("p-bromoanisole", True, "–OCH₃ is o,p-directing; para is major."),
              ("m-bromoanisole", False, "Not meta."),
              ("bromobenzene", False, "The methoxy group stays."),
              ("2,4,6-tribromophenol", False, "No –OH here."),
          ]),
          ("A Lewis acid is not needed for this bromination because", [
              ("–OCH₃ strongly activates the ring", True, "Electron-rich ring polarises Br₂."),
              ("anisole is an acid", False, "Not the reason."),
              ("bromine is a Lewis acid", False, "No."),
              ("ethanoic acid is a Lewis acid", False, "It's a solvent."),
          ]),
          ("Nitration gives mainly", [
              ("o- and p-nitroanisole", True, "o,p-directing."),
              ("m-nitroanisole", False, "Not meta."),
              ("nitrobenzene", False, "No."),
              ("picric acid", False, "No –OH."),
          ]),
          ("With hot HI, anisole gives", [
              ("phenol and CH₃I", True, "The weaker O–CH₃ bond breaks."),
              ("iodobenzene and methanol", False, "No."),
              ("benzene and methanol", False, "No."),
              ("no reaction", False, "It reacts."),
          ])]),
    CASE(APR, "case-hydration", "average",
         "Two routes convert but-1-ene into alcohols: (1) dilute H₂SO₄ and water; (2) diborane, then H₂O₂ in aqueous NaOH.",
         [("Route 1 gives mainly", [
              ("butan-2-ol", True, "Markovnikov."),
              ("butan-1-ol", False, "That's route 2."),
              ("2-methylpropan-2-ol", False, "Different skeleton."),
              ("butanal", False, "Not an alcohol."),
          ]),
          ("Route 2 gives mainly", [
              ("butan-1-ol", True, "Anti-Markovnikov."),
              ("butan-2-ol", False, "That's route 1."),
              ("but-2-ene", False, "No."),
              ("butane", False, "No."),
          ]),
          ("In route 1, the first step is", [
              ("protonation of the alkene to a carbocation", True, "Electrophilic attack by H⁺."),
              ("attack by water on the alkene", False, "Water attacks the carbocation, second."),
              ("addition of boron", False, "That's route 2."),
              ("loss of water", False, "That's dehydration."),
          ]),
          ("In route 2, boron attaches to", [
              ("the carbon with more hydrogen atoms", True, "So –OH ends up there."),
              ("the carbon with fewer hydrogen atoms", False, "Opposite."),
              ("oxygen", False, "It adds across C=C."),
              ("both carbons", False, "One B per alkene carbon pair."),
          ])]),
    Q(ARX, "dehydration-full", 5, "average", "Explain the acid-catalysed dehydration of ethanol with its mechanism. Why does the ease of dehydration follow 3° > 2° > 1°, and what product does butan-2-ol give?",
      "Ethanol is heated with concentrated H₂SO₄ at 443 K to give ethene and water.\n"
      "Step 1: ethanol is protonated to form an ethyl oxonium ion, C₂H₅OH₂⁺.\n"
      "Step 2: the oxonium ion loses water to form a carbocation (slow, rate-determining); step 3: the carbocation loses H⁺ to give ethene.\n"
      "Since the slow step forms a carbocation, alcohols that form more stable carbocations dehydrate more easily: 3° > 2° > 1°.\n"
      "Butan-2-ol gives mainly but-2-ene, the more substituted alkene (Zaitsev's rule)."),
    Q(PRX, "activation-full", 5, "average", "Explain why –OH makes phenol more reactive than benzene towards electrophiles and directs them to the ortho and para positions. Describe nitration of phenol under two different conditions and how the mononitro products are separated.",
      "The oxygen of –OH donates a lone pair into the ring by resonance, so the ring is more electron-rich than benzene and reacts faster with electrophiles.\n"
      "Resonance places extra electron density at the ortho and para positions, so electrophiles attack there.\n"
      "With dilute HNO₃ at 298 K, phenol gives a mixture of o-nitrophenol and p-nitrophenol.\n"
      "With concentrated HNO₃ it gives 2,4,6-trinitrophenol (picric acid), better made by sulphonating first and then nitrating.\n"
      "The o- and p-isomers are separated by steam distillation: o-nitrophenol (intramolecular H-bond) is steam volatile, while p-nitrophenol (intermolecular H-bonds) is not."),
    Q(COM, "commercial-full", 5, "average", "Describe the manufacture, properties and uses of methanol and ethanol, and explain the dangers of drinking methanol.",
      "Methanol is made by catalytic hydrogenation of carbon monoxide at high temperature and pressure over ZnO–Cr₂O₃; it was once made by destructive distillation of wood.\n"
      "It is a colourless liquid (bp 337 K) used as a solvent for paints and varnishes and to make formaldehyde.\n"
      "Ethanol is made by fermenting sugars with invertase and zymase from yeast, under anaerobic conditions, and by hydration of ethene.\n"
      "It is a colourless liquid (bp 351 K) used as a solvent and to make many organic compounds; industrial ethanol is denatured with CuSO₄ and pyridine.\n"
      "Methanol is highly poisonous: in the body it is oxidised to methanal and then methanoic acid, which can cause blindness and death."),
    Q(EPR, "ether-prep-full", 5, "average", "Describe two methods of preparing ethers. Explain why acid-catalysed dehydration is unsuitable for secondary and tertiary alcohols, and why the Williamson synthesis fails with tertiary alkyl halides.",
      "Dehydration: primary alcohols heated with conc. H₂SO₄ at 413 K give symmetrical ethers, e.g. 2C₂H₅OH → C₂H₅OC₂H₅ + H₂O.\n"
      "Williamson synthesis: an alkyl halide reacts with a sodium alkoxide, R–X + R′O⁻Na⁺ → R–O–R′ + NaX, giving symmetrical or unsymmetrical ethers.\n"
      "Secondary and tertiary alcohols form relatively stable carbocations that lose H⁺ easily, so they give alkenes rather than ethers.\n"
      "The Williamson synthesis is an SN2 reaction, which is hindered at a tertiary carbon.\n"
      "Alkoxides are also strong bases, so with tertiary halides elimination wins and an alkene is formed."),

    # ===================== DIFFICULT =====================
    M(ACI, "picric", 1, "difficult", "Which is the strongest acid?", [
        ("2,4,6-Trinitrophenol", True, "Three o/p nitro groups."),
        ("2,4-Dinitrophenol", False, "Two nitro groups."),
        ("p-Nitrophenol", False, "One nitro group."),
        ("Ethanoic acid", False, "pKa 4.76; picric acid is about 0.4."),
    ]),
    M(ERX, "tert-hi", 1, "difficult", "(CH₃)₃C–O–C₂H₅ with HI gives", [
        ("(CH₃)₃CI + C₂H₅OH", True, "SN1 via the tertiary carbocation."),
        ("C₂H₅I + (CH₃)₃COH", False, "That's the SN2 pattern, not followed here."),
        ("(CH₃)₂C=CH₂ + C₂H₅I", False, "Substitution, not elimination, with HI."),
        ("no reaction", False, "It reacts."),
    ]),
    M(APR, "ester-reduce", 1, "difficult", "Commercially, carboxylic acids are reduced to alcohols by", [
        ("converting to esters, then hydrogenating with a catalyst", True, "LiAlH₄ is too expensive."),
        ("NaBH₄", False, "Too weak."),
        ("Zn/HCl", False, "Not used."),
        ("hot copper", False, "That dehydrogenates alcohols."),
    ]),
    M(CLS, "c4-alcohols", 1, "difficult", "How many structurally isomeric alcohols have the formula C₄H₁₀O?", [
        ("4", True, "Butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol."),
        ("3", False, "Count both skeletons."),
        ("7", False, "7 includes the three ethers."),
        ("2", False, "There are more."),
    ]),
    AR(PRX, "ar-kolbe", "difficult",
       "Phenoxide ion reacts with CO₂ in Kolbe's reaction, while phenol itself reacts only poorly.",
       "The phenoxide ion is more strongly activated towards electrophiles than phenol.", 0, [
        "Correct. CO₂ is a weak electrophile and needs the very electron-rich phenoxide.",
        "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PHY, "ar-ether-sol", "difficult",
       "Ethers are completely insoluble in water.",
       "Ether molecules cannot form hydrogen bonds with each other.", 3, [
        "A is false: lower ethers dissolve partly.", "A is false.", "A is false, R is true.",
        "Correct. A is false (the oxygen accepts H-bonds from water), though R is true.",
    ]),
    AR(STR, "ar-angle", "difficult",
       "The C–O–C bond angle in ethers is larger than the tetrahedral angle.",
       "The oxygen in ethers is sp² hybridised.", 2, [
        "R is false: oxygen is sp³; the angle opens because of bulky groups.", "R is false.",
        "Correct. A is true (111.7°); R is false.", "A is true.",
    ]),
    AR(ARX, "ar-pcc", "difficult",
       "PCC oxidises primary alcohols to aldehydes in good yield.",
       "PCC is a complex of chromium trioxide with pyridine and HCl.", 1, [
        "R doesn't explain A: it's a description, not the reason it stops at the aldehyde.",
        "Correct. Both true; R doesn't explain why oxidation stops.",
        "R is true.", "A is true.",
    ]),
    Q(ACI, "phenoxide-vs", 2, "difficult", "Phenol is itself resonance-stabilised, yet it ionises more readily than ethanol. Explain.",
      "The resonance structures of phenol involve separation of positive and negative charge, so they contribute less and stabilise phenol only a little.\n"
      "The resonance structures of the phenoxide ion carry only a negative charge spread over the ring, so they stabilise it much more, favouring ionisation."),
    Q(PRX, "reimer-mech", 2, "difficult", "In the Reimer–Tiemann reaction, what intermediate forms and how is it converted into salicylaldehyde?",
      "Phenol with CHCl₃ and aqueous NaOH introduces a –CHCl₂ group at the ortho position of the phenoxide, giving a substituted benzal chloride.\n"
      "In the alkaline medium this is hydrolysed, and acidification gives salicylaldehyde (2-hydroxybenzaldehyde)."),
    Q(COM, "mass", 2, "difficult", "What mass of glucose is needed to produce 4.6 g of ethanol by fermentation? (C = 12, H = 1, O = 16)",
      "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, and 4.6 g of ethanol is 4.6 ÷ 46 = 0.10 mol, needing 0.050 mol of glucose.\n"
      "Mass of glucose = 0.050 × 180 = 9.0 g."),
    Q(EPR, "phenyl-ether", 2, "difficult", "Why can't methoxybenzene be made from bromobenzene and sodium methoxide? Suggest a better method.",
      "Bromobenzene doesn't undergo SN2: its C–Br bond has partial double-bond character and the ring blocks backside attack.\n"
      "Instead, react sodium phenoxide with methyl bromide (or methyl iodide): C₆H₅O⁻Na⁺ + CH₃Br → C₆H₅OCH₃ + NaBr."),
    Q(ARX, "identify", 3, "difficult", "An alcohol A (C₄H₁₀O) gives turbidity with Lucas reagent in about five minutes, and on oxidation gives a ketone B. Identify A and B, and the alkene formed when A is dehydrated.",
      "Turbidity in about five minutes shows A is a secondary alcohol, so A is butan-2-ol, CH₃CH(OH)CH₂CH₃.\n"
      "Oxidation of a secondary alcohol gives a ketone, so B is butanone, CH₃COCH₂CH₃.\n"
      "Dehydration of butan-2-ol gives mainly but-2-ene (the more substituted alkene)."),
    Q(APR, "mechanism-hydration", 3, "difficult", "Write the mechanism of the acid-catalysed hydration of ethene to ethanol.",
      "Step 1: ethene is protonated by H₃O⁺ to form the ethyl carbocation, CH₃CH₂⁺ (electrophilic attack).\n"
      "Step 2: a water molecule attacks the carbocation (nucleophilic attack), giving a protonated alcohol, CH₃CH₂OH₂⁺.\n"
      "Step 3: the protonated alcohol loses H⁺ (deprotonation) to give ethanol, CH₃CH₂OH."),
    Q(PHY, "isomers", 3, "difficult", "Butan-1-ol (bp 390 K) and ethoxyethane (bp 308 K) are isomers with similar solubility in water. Explain both the large difference in boiling point and the similar solubility.",
      "Butan-1-ol molecules are held together by intermolecular hydrogen bonds, which ethoxyethane molecules cannot form with each other, so butan-1-ol boils much higher.\n"
      "In water, however, both can form hydrogen bonds with water molecules: the alcohol through its –OH and the ether through its oxygen lone pairs.\n"
      "So their solubilities in water are similar, about 7–8 g per 100 g."),
    Q(ERX, "ortho-para-ether", 3, "difficult", "Explain why the methoxy group in anisole activates the ring and directs electrophiles to the ortho and para positions, even though oxygen is more electronegative than carbon.",
      "Oxygen withdraws electrons from the ring by its inductive (–I) effect.\n"
      "But it donates a lone pair to the ring by resonance (+R), which is the stronger effect here, so the ring becomes more electron-rich overall and is activated.\n"
      "Resonance places the extra electron density at the ortho and para positions, so electrophiles attack there."),
    CASE(APR, "case-synthesis", "difficult",
         "A chemist needs three alcohols: propan-1-ol, propan-2-ol and 2-methylpropan-2-ol. Available: propene, propanone, methylmagnesium bromide, diborane, H₂O₂/NaOH, dilute acid, NaBH₄.",
         [("Propan-1-ol is best made from", [
              ("propene by hydroboration–oxidation", True, "Anti-Markovnikov."),
              ("propene with dilute acid", False, "That gives propan-2-ol."),
              ("propanone with NaBH₄", False, "That gives propan-2-ol."),
              ("CH₃MgBr with propanone", False, "That gives a tertiary alcohol."),
          ]),
          ("Propan-2-ol can be made from", [
              ("propanone with NaBH₄", True, "Ketone → secondary alcohol."),
              ("propene by hydroboration–oxidation", False, "That gives propan-1-ol."),
              ("CH₃MgBr with propanone", False, "That gives 2-methylpropan-2-ol."),
              ("diborane alone", False, "Oxidation step is needed and propene is the substrate."),
          ]),
          ("2-Methylpropan-2-ol is made from", [
              ("CH₃MgBr with propanone, then hydrolysis", True, "Ketone + Grignard → 3° alcohol."),
              ("propene with dilute acid", False, "That gives propan-2-ol."),
              ("propanone with NaBH₄", False, "That gives propan-2-ol."),
              ("propene by hydroboration–oxidation", False, "That gives propan-1-ol."),
          ]),
          ("The Grignard step must be carried out", [
              ("in dry ether, with acid added only afterwards", True, "Water would destroy the reagent."),
              ("in water", False, "Water destroys Grignard reagents."),
              ("in ethanol", False, "Alcohols destroy Grignard reagents."),
              ("in dilute acid", False, "Acid comes only in the hydrolysis step."),
          ])]),
    CASE(PRX, "case-salicylic", "difficult",
         "Aspirin is made from salicylic acid, which is made from phenol. A chemist also needs salicylaldehyde for a perfume. Both start from phenol.",
         [("Salicylic acid is made by", [
              ("Kolbe's reaction: sodium phenoxide + CO₂, then acid", True, "Adds –COOH at ortho."),
              ("Reimer–Tiemann reaction", False, "That gives salicylaldehyde."),
              ("bromination", False, "No."),
              ("nitration", False, "No."),
          ]),
          ("Salicylaldehyde is made by", [
              ("phenol + CHCl₃ + aqueous NaOH, then acid", True, "Reimer–Tiemann."),
              ("phenoxide + CO₂", False, "That's Kolbe."),
              ("phenol + Zn dust", False, "That gives benzene."),
              ("phenol + chromic acid", False, "That gives benzoquinone."),
          ]),
          ("In both reactions the new group goes mainly to", [
              ("the ortho position", True, "Next to –OH."),
              ("the meta position", False, "Not meta."),
              ("the para position only", False, "Mainly ortho in both."),
              ("the oxygen atom", False, "Ring substitution."),
          ]),
          ("Aspirin is made from salicylic acid by", [
              ("acetylation of its –OH group", True, "With ethanoic anhydride."),
              ("reduction", False, "No."),
              ("nitration", False, "No."),
              ("bromination", False, "No."),
          ])]),
    CASE(ERX, "case-cleavage", "difficult",
         "Three ethers are heated separately with one equivalent of concentrated HI: (1) methoxyethane, (2) 2-ethoxy-2-methylpropane, (3) methoxybenzene.",
         [("Ether 1 gives", [
              ("CH₃I + C₂H₅OH", True, "SN2 at the less hindered methyl."),
              ("C₂H₅I + CH₃OH", False, "The smaller group becomes the iodide."),
              ("CH₄ + C₂H₅OI", False, "No."),
              ("ethene + CH₃I", False, "No elimination."),
          ]),
          ("Ether 2 gives", [
              ("(CH₃)₃CI + C₂H₅OH", True, "SN1 via tertiary carbocation."),
              ("C₂H₅I + (CH₃)₃COH", False, "That's the SN2 pattern."),
              ("CH₃I + 2-methylpropan-2-ol", False, "No methyl group on O here."),
              ("no reaction", False, "It reacts."),
          ]),
          ("Ether 3 gives", [
              ("C₆H₅OH + CH₃I", True, "Weaker O–CH₃ bond breaks."),
              ("C₆H₅I + CH₃OH", False, "Aryl C–O is too strong."),
              ("C₆H₆ + CH₃OI", False, "No."),
              ("no reaction", False, "It reacts."),
          ]),
          ("The reactivity of HX in ether cleavage is", [
              ("HI > HBr > HCl", True, "Strongest acid, best nucleophile."),
              ("HCl > HBr > HI", False, "Reversed."),
              ("all equal", False, "HI is best."),
              ("HBr > HI > HCl", False, "HI is best."),
          ])]),
    CASE(COM, "case-poison", "difficult",
         "After a batch of illicit liquor contaminated with methanol is drunk, several people lose their sight. Hospitals give the patients intravenous infusions of dilute ethanol while their kidneys clear the methanol.",
         [("In the body, methanol is oxidised first to", [
              ("methanal (formaldehyde)", True, "Then to methanoic acid."),
              ("ethanol", False, "No carbon is added."),
              ("methane", False, "That's reduction."),
              ("carbon monoxide", False, "No."),
          ]),
          ("The second oxidation product is", [
              ("methanoic acid", True, "Toxic: causes blindness."),
              ("ethanoic acid", False, "That's from ethanol."),
              ("methanol again", False, "No."),
              ("CO₂ only", False, "Methanoic acid builds up."),
          ]),
          ("Ethanol helps because it", [
              ("swamps the enzyme that oxidises methanal to acid, slowing toxic product formation", True, "Competition for enzymes."),
              ("reacts with methanol", False, "They don't react."),
              ("neutralises methanoic acid", False, "It isn't a base."),
              ("cures blindness", False, "It prevents damage, not cures it."),
          ]),
          ("Commercial alcohol may contain methanol because", [
              ("methanol is sometimes added to denature it", True, "Making it unfit to drink."),
              ("fermentation produces lots of methanol", False, "Mainly ethanol."),
              ("ethanol turns into methanol on storage", False, "No."),
              ("methanol is cheaper to taste", False, "No."),
          ])]),
    Q(ACI, "acidity-explain-full", 5, "difficult", "Arrange ethanol, water, phenol, p-cresol, p-nitrophenol and 2,4,6-trinitrophenol in increasing acid strength, and explain each step of the order.",
      "Order: ethanol < water < p-cresol < phenol < p-nitrophenol < 2,4,6-trinitrophenol.\n"
      "Ethanol is weaker than water because the ethyl group's +I effect destabilises the ethoxide ion.\n"
      "Phenols are much stronger than water because the phenoxide ion's negative charge is delocalised over the ring; p-cresol is slightly weaker than phenol because –CH₃ releases electrons.\n"
      "p-Nitrophenol is stronger because the para –NO₂ withdraws electrons and further delocalises the negative charge.\n"
      "2,4,6-Trinitrophenol is strongest, as three ortho/para nitro groups stabilise the phenoxide so much that it is a strong acid."),
    Q(ARX, "conversions", 5, "difficult", "How will you convert: (a) propan-1-ol to propan-2-ol; (b) ethanol to ethoxyethane; (c) propan-2-ol to 2-bromopropane; (d) ethanol to ethanoic acid; (e) butan-1-ol to butanal? Give reagents and conditions.",
      "(a) Dehydrate with conc. H₂SO₄ to propene, then add water with dilute acid (Markovnikov) to give propan-2-ol.\n"
      "(b) Heat with conc. H₂SO₄ at 413 K (intermolecular dehydration).\n"
      "(c) Treat with HBr (or PBr₃): CH₃CH(OH)CH₃ → CH₃CHBrCH₃.\n"
      "(d) Oxidise with acidified K₂Cr₂O₇ or KMnO₄.\n"
      "(e) Oxidise with PCC (or pass over Cu at 573 K), which stops at the aldehyde."),
    Q(PPR, "phenol-prep-full", 5, "difficult", "Describe four methods of preparing phenol, with equations or conditions, and explain why the cumene process is preferred industrially.",
      "From chlorobenzene: fuse with NaOH at 623 K and high pressure to give sodium phenoxide, then acidify.\n"
      "From benzenesulphonic acid (made with oleum): fuse with molten NaOH, then acidify.\n"
      "From diazonium salts: warm benzenediazonium chloride with water, C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl.\n"
      "From cumene: oxidise with air to cumene hydroperoxide, then treat with dilute acid to give phenol and acetone.\n"
      "The cumene process uses cheap raw materials (cumene from benzene and propene, and air) under mild conditions, and gives valuable acetone as a by-product."),
    Q(EPR, "williamson-full", 5, "difficult", "Explain the Williamson synthesis with its mechanism. Give suitable reactants for (a) 1-methoxybutane, (b) 2-methoxy-2-methylpropane and (c) ethoxybenzene, justifying each choice.",
      "In the Williamson synthesis an alkoxide or phenoxide ion attacks an alkyl halide in an SN2 reaction, displacing the halide ion to form an ether.\n"
      "(a) CH₃CH₂CH₂CH₂Br + CH₃O⁻Na⁺ (or CH₃Br + butoxide): both halides are unhindered, so either works.\n"
      "(b) (CH₃)₃CO⁻Na⁺ + CH₃Br: the halide must be methyl, since tert-butyl bromide would undergo elimination.\n"
      "(c) C₆H₅O⁻Na⁺ + C₂H₅Br: the aryl group must come from phenoxide, as aryl halides don't undergo SN2.\n"
      "In each case the rule is: the halide carbon must be methyl or primary."),
]

build("chemistry-12", "alcohols-phenols-ethers", QS)
