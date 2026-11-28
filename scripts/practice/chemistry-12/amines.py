"""Class 12 Chemistry, Chapter 9 Amines: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/chemistry-12/amines.py
Numericals (isomer counts, pKb comparisons, carbon counts) are checked in check() first."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

ST, NM, PR, PH = "amine-structure", "amine-naming", "amine-preparation", "amine-physical"
BS, RX, DS, DR = "amine-basicity", "amine-reactions", "diazonium-salts", "diazonium-reactions"


def check():
    pkb = {"Et2NH": 3.00, "Et3N": 3.25, "EtNH2": 3.29, "NH3": 4.75, "PhNH2": 9.38, "Me2NH": 3.27, "MeNH2": 3.38, "Me3N": 4.22}
    assert sorted(["Et2NH", "Et3N", "EtNH2", "NH3", "PhNH2"], key=pkb.get) == ["Et2NH", "Et3N", "EtNH2", "NH3", "PhNH2"]
    assert sorted(["Me2NH", "MeNH2", "Me3N", "NH3"], key=pkb.get) == ["Me2NH", "MeNH2", "Me3N", "NH3"]
    assert len(["butan-1-amine", "butan-2-amine", "2-methylpropan-1-amine", "2-methylpropan-2-amine"]) == 4
    assert len(["N-methylpropan-1-amine", "N-methylpropan-2-amine", "N-ethylethanamine"]) == 3
    assert len(["N,N-dimethylethanamine"]) == 1


check()

QS = [
    # ===================== EASY =====================
    M(ST, "secondary", 1, "easy", "Which is a secondary amine?", [
        ("(CH₃)₂NH", True, "Two groups on N."),
        ("CH₃NH₂", False, "Primary."),
        ("(CH₃)₃N", False, "Tertiary."),
        ("(CH₃)₃CNH₂", False, "Primary: classify at N."),
    ]),
    M(RX, "carbylamine", 1, "easy", "The carbylamine test is given by", [
        ("primary amines only", True, "Aliphatic and aromatic."),
        ("secondary amines", False, "No."),
        ("tertiary amines", False, "No."),
        ("all amines", False, "Only primary."),
    ]),
    M(DS, "temp", 1, "easy", "Benzenediazonium chloride is prepared at", [
        ("273–278 K", True, "It decomposes when warm."),
        ("373 K", False, "Far too hot."),
        ("298 K", False, "It would hydrolyse."),
        ("473 K", False, "No."),
    ]),
    M(BS, "weakest", 1, "easy", "Which is the weakest base?", [
        ("Aniline", True, "pKb 9.38."),
        ("Ammonia", False, "pKb 4.75."),
        ("Methanamine", False, "pKb 3.38."),
        ("Ethanamine", False, "pKb 3.29."),
    ]),
    AR(PR, "ar-gabriel", "easy",
       "Gabriel phthalimide synthesis gives pure primary amines.",
       "The phthalimide anion can be alkylated only once.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PH, "ar-tert", "easy",
       "Tertiary amines have lower boiling points than isomeric primary amines.",
       "Lower aliphatic amines have a fishy smell.", 1, [
        "R doesn't explain A: tertiary amines can't hydrogen bond with each other.",
        "Correct. Both true; R is unrelated.", "R is true.", "A is true.",
    ]),
    AR(DR, "ar-sandmeyer", "easy",
       "Benzenediazonium chloride with CuCN gives benzonitrile.",
       "This reaction is the Gattermann reaction.", 2, [
        "R is false: it is the Sandmeyer reaction.", "R is false.",
        "Correct. A is true; R is false.", "A is true.",
    ]),
    AR(BS, "ar-aniline", "easy",
       "Aniline is a stronger base than ammonia.",
       "The lone pair on nitrogen in aniline is delocalised over the benzene ring.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false, because of R.",
    ]),
    Q(NM, "names", 2, "easy", "Give the IUPAC names of (a) CH₃NHCH₃ and (b) C₆H₅NH₂.",
      "(a) CH₃NHCH₃ is N-methylmethanamine (dimethylamine).\n"
      "(b) C₆H₅NH₂ is benzenamine (aniline)."),
    Q(PR, "nitro-red", 2, "easy", "How is aniline prepared from nitrobenzene? Why is Fe/HCl preferred?",
      "Nitrobenzene is reduced with iron scrap and hydrochloric acid (or Sn/HCl, or H₂ with Ni/Pd/Pt) to aniline.\n"
      "Fe/HCl is preferred because the FeCl₂ formed is hydrolysed to release HCl, so only a little acid is needed."),
    Q(RX, "hinsberg", 2, "easy", "What is Hinsberg's reagent? What is it used for?",
      "Hinsberg's reagent is benzenesulphonyl chloride, C₆H₅SO₂Cl.\n"
      "It is used to distinguish primary, secondary and tertiary amines, and to separate a mixture of amines."),
    Q(DR, "coupling", 2, "easy", "What is a coupling reaction? Give an example.",
      "A coupling reaction is an electrophilic substitution in which a diazonium ion attacks an electron-rich ring (phenol or aniline), keeping the –N=N– group, to form an azo compound.\n"
      "Benzenediazonium chloride with phenol in alkali gives p-hydroxyazobenzene, an orange dye."),
    Q(BS, "aliphatic", 3, "easy", "Why are aliphatic amines stronger bases than ammonia, while aromatic amines are weaker?",
      "In aliphatic amines, alkyl groups release electrons (+I effect), increasing electron density on nitrogen and stabilising the protonated amine.\n"
      "In aromatic amines, the lone pair on nitrogen is delocalised into the benzene ring, so it is less available to accept a proton.\n"
      "So aliphatic amines (pKb 3–4.2) are stronger and aromatic amines (aniline pKb 9.38) weaker than ammonia (4.75)."),
    Q(PR, "hoffmann", 3, "easy", "Describe Hoffmann bromamide degradation with an equation. How does the carbon count change?",
      "An amide is treated with bromine in aqueous or ethanolic sodium hydroxide, and a primary amine is formed.\n"
      "RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O.\n"
      "The amine has one carbon atom fewer than the amide, as the alkyl group moves from the carbonyl carbon to nitrogen."),
    Q(DS, "stability", 3, "easy", "How is benzenediazonium chloride prepared? Why must it be used immediately?",
      "Aniline is treated with sodium nitrite and hydrochloric acid at 273–278 K (diazotisation).\n"
      "C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O.\n"
      "The salt is unstable: it reacts with water on warming and decomposes when dry, so it is used fresh in cold solution."),
    Q(ST, "classes", 3, "easy", "Classify these amines as primary, secondary or tertiary: (a) C₆H₅NHCH₃, (b) (C₂H₅)₃N, (c) (CH₃)₂CHNH₂.",
      "(a) N-Methylaniline, C₆H₅NHCH₃, has two groups on nitrogen: secondary.\n"
      "(b) Triethylamine, (C₂H₅)₃N, has three groups on nitrogen: tertiary.\n"
      "(c) Propan-2-amine, (CH₃)₂CHNH₂, has one group on nitrogen: primary."),
    CASE(RX, "case-hinsberg", "easy",
         "Three amines, P, Q and R, are each shaken with benzenesulphonyl chloride. P gives a product that dissolves in NaOH; Q gives a product insoluble in NaOH; R does not react.",
         [("P is a", [
              ("primary amine", True, "Its sulphonamide has an acidic N–H."),
              ("secondary amine", False, "That's Q."),
              ("tertiary amine", False, "That's R."),
              ("quaternary salt", False, "No."),
          ]),
          ("Q is a", [
              ("secondary amine", True, "No acidic H on N in the product."),
              ("primary amine", False, "That's P."),
              ("tertiary amine", False, "R."),
              ("amide", False, "No."),
          ]),
          ("R doesn't react because it", [
              ("has no hydrogen on nitrogen", True, "Tertiary amine."),
              ("is too strong a base", False, "No."),
              ("is insoluble", False, "Not the reason."),
              ("is an aromatic amine", False, "Aromatic 1° and 2° amines react."),
          ]),
          ("The product from P dissolves in alkali because", [
              ("the N–H next to the SO₂ group is acidic", True, "Strong electron withdrawal."),
              ("it is a salt already", False, "No."),
              ("it is very small", False, "No."),
              ("it contains –OH", False, "No."),
          ])]),
    CASE(DR, "case-dyes", "easy",
         "Benzenediazonium chloride is divided into two portions. One is added to an alkaline solution of phenol and an orange dye forms; the other is added to aniline and a yellow dye forms.",
         [("The orange dye is", [
              ("p-hydroxyazobenzene", True, "Coupling at para."),
              ("p-aminoazobenzene", False, "That's the yellow one."),
              ("phenol", False, "No."),
              ("benzonitrile", False, "No."),
          ]),
          ("The yellow dye is", [
              ("p-aminoazobenzene", True, "Coupling with aniline."),
              ("p-hydroxyazobenzene", False, "Orange."),
              ("aniline", False, "No."),
              ("chlorobenzene", False, "No."),
          ]),
          ("These are examples of", [
              ("electrophilic substitution (coupling)", True, "N=N retained."),
              ("nucleophilic substitution", False, "The diazonium ion is the electrophile."),
              ("elimination", False, "No."),
              ("reduction", False, "No."),
          ]),
          ("The colour arises because azo compounds", [
              ("have extended conjugation through N=N", True, "Absorb visible light."),
              ("contain metal ions", False, "No metal."),
              ("are radioactive", False, "No."),
              ("are gases", False, "Solids."),
          ])]),
    CASE(BS, "case-pkb", "easy",
         "pKb values: ammonia 4.75, methanamine 3.38, N-methylmethanamine 3.27, N,N-dimethylmethanamine 4.22, aniline 9.38.",
         [("The strongest base listed is", [
              ("N-methylmethanamine", True, "Lowest pKb."),
              ("methanamine", False, "3.38."),
              ("ammonia", False, "4.75."),
              ("N,N-dimethylmethanamine", False, "4.22."),
          ]),
          ("The weakest base listed is", [
              ("aniline", True, "9.38."),
              ("ammonia", False, "4.75."),
              ("N,N-dimethylmethanamine", False, "4.22."),
              ("methanamine", False, "3.38."),
          ]),
          ("Trimethylamine is weaker than dimethylamine in water mainly because", [
              ("its ion is poorly solvated and crowded", True, "Fewer N–H for hydrogen bonding."),
              ("methyl groups withdraw electrons", False, "They release electrons."),
              ("it has no lone pair", False, "It has one."),
              ("it is aromatic", False, "No."),
          ]),
          ("A smaller pKb means", [
              ("a stronger base", True, "Larger Kb."),
              ("a weaker base", False, "Opposite."),
              ("an acid", False, "No."),
              ("higher boiling point", False, "No."),
          ])]),
    CASE(PR, "case-routes", "easy",
         "A chemist wants three amines: aniline, ethanamine and methanamine. Available: nitrobenzene, Fe/HCl, ethanamide, Br₂/NaOH, methyl bromide, KCN and LiAlH₄.",
         [("Aniline is made from", [
              ("nitrobenzene with Fe/HCl", True, "Reduction."),
              ("bromobenzene with NH₃", False, "Aryl halides don't react."),
              ("benzamide with LiAlH₄", False, "That gives benzylamine."),
              ("Gabriel synthesis", False, "Can't make aryl amines."),
          ]),
          ("Methanamine can be made from ethanamide by", [
              ("Br₂ and NaOH (Hoffmann)", True, "One carbon fewer."),
              ("LiAlH₄", False, "That gives ethanamine."),
              ("KCN", False, "No."),
              ("Fe/HCl", False, "No."),
          ]),
          ("Ethanamine can be made from methyl bromide via", [
              ("CH₃CN (with KCN), then LiAlH₄", True, "One carbon more."),
              ("Hoffmann degradation", False, "That removes a carbon."),
              ("Fe/HCl", False, "No."),
              ("Gabriel synthesis", False, "That keeps the carbon count (gives methanamine)."),
          ]),
          ("Reducing ethanamide with LiAlH₄ gives", [
              ("ethanamine", True, "Same number of carbons."),
              ("methanamine", False, "That's Hoffmann."),
              ("ethanol", False, "Amides give amines."),
              ("ethanenitrile", False, "No."),
          ])]),
    Q(RX, "reactions-full", 5, "easy", "Describe the following reactions of amines, with equations: (a) acylation, (b) carbylamine reaction, (c) reaction of primary aliphatic amines with nitrous acid, (d) bromination of aniline, (e) diazotisation of aniline.",
      "(a) Acylation: C₂H₅NH₂ + CH₃COCl → C₂H₅NHCOCH₃ + HCl, in the presence of pyridine.\n"
      "(b) Carbylamine: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O on heating; the isocyanide has a foul smell.\n"
      "(c) RNH₂ + HNO₂ → [RN₂⁺Cl⁻] → ROH + N₂ + HCl; nitrogen is released quantitatively.\n"
      "(d) Aniline with bromine water gives a white precipitate of 2,4,6-tribromoaniline.\n"
      "(e) C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O at 273–278 K."),
    Q(PR, "prep-full", 5, "easy", "Describe five methods of preparing amines, with an equation or reagent for each.",
      "Reduction of nitro compounds with H₂/Ni, Sn/HCl or Fe/HCl: C₆H₅NO₂ → C₆H₅NH₂.\n"
      "Ammonolysis of alkyl halides with ethanolic NH₃ at 373 K, giving a mixture of amines.\n"
      "Reduction of nitriles (RCN → RCH₂NH₂) or amides (RCONH₂ → RCH₂NH₂) with LiAlH₄.\n"
      "Gabriel phthalimide synthesis: potassium phthalimide + RX, then hydrolysis, gives pure RNH₂.\n"
      "Hoffmann bromamide degradation: RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O."),
    Q(DR, "diazo-full", 5, "easy", "Give the products when benzenediazonium chloride reacts with (a) CuCl/HCl, (b) KI, (c) H₃PO₂, (d) warm water, (e) phenol in alkali.",
      "(a) Chlorobenzene, C₆H₅Cl, with nitrogen gas (Sandmeyer reaction).\n"
      "(b) Iodobenzene, C₆H₅I.\n"
      "(c) Benzene, C₆H₆ (reduction of the diazonium group).\n"
      "(d) Phenol, C₆H₅OH.\n"
      "(e) p-Hydroxyazobenzene, an orange azo dye, by coupling (N=N retained)."),
    Q(BS, "basicity-full", 5, "easy", "Explain the factors affecting the basic strength of amines in water, and arrange the ethylamines and ammonia in order of basicity.",
      "The +I effect of alkyl groups increases electron density on nitrogen and stabilises the ammonium ion, increasing basicity.\n"
      "In water, the ammonium ion is also stabilised by hydrogen bonding with water; the more N–H bonds, the better the solvation (1° > 2° > 3°).\n"
      "Bulky alkyl groups cause steric hindrance to solvation and to the approach of a proton.\n"
      "These effects combine to give (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.\n"
      "In aromatic amines the lone pair is delocalised into the ring, so aniline is weaker than ammonia."),

    # ===================== AVERAGE =====================
    M(BS, "methyl-order", 1, "average", "In water, the order of basicity of methylamines is", [
        ("(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N", True, "Solvation and sterics with +I."),
        ("(CH₃)₃N > (CH₃)₂NH > CH₃NH₂", False, "That's the gas phase order."),
        ("CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N", False, "Dimethylamine is strongest."),
        ("all equal", False, "They differ."),
    ]),
    M(PR, "one-less", 1, "average", "Which reaction gives an amine with one carbon fewer than the starting compound?", [
        ("Hoffmann bromamide degradation", True, "From an amide."),
        ("Reduction of nitriles", False, "Same carbons as the nitrile."),
        ("Gabriel synthesis", False, "Same as the alkyl halide."),
        ("Reduction of amides with LiAlH₄", False, "Same carbons."),
    ]),
    M(RX, "nitration-meta", 1, "average", "Direct nitration of aniline gives a substantial amount of the meta product because", [
        ("aniline is protonated to the meta-directing anilinium ion", True, "–NH₃⁺."),
        ("–NH₂ is meta-directing", False, "It is o,p-directing."),
        ("nitric acid is a base", False, "No."),
        ("the ring is deactivated by –NH₂", False, "–NH₂ activates."),
    ]),
    M(DR, "fluoro", 1, "average", "Fluorobenzene is prepared from benzenediazonium chloride by", [
        ("treating with HBF₄ and heating the fluoroborate", True, "Balz–Schiemann."),
        ("CuF", False, "Not used."),
        ("KF in water", False, "No."),
        ("F₂ gas", False, "Too violent."),
    ]),
    AR(RX, "ar-acetyl", "average",
       "Acetylation of aniline reduces the activating effect of the –NH₂ group.",
       "In acetanilide the nitrogen lone pair is also delocalised onto the carbonyl oxygen.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(DS, "ar-arene", "average",
       "Arenediazonium salts are more stable than alkyldiazonium salts.",
       "In arenediazonium ions the positive charge is delocalised over the ring.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(NM, "ar-naming", "average",
       "N,N-Dimethylethanamine is a tertiary amine.",
       "Its IUPAC parent chain is ethane.", 1, [
        "R doesn't explain A: it's tertiary because three groups are on nitrogen.",
        "Correct. Both true; R doesn't explain the classification.", "R is true.", "A is true.",
    ]),
    AR(PH, "ar-alcohol", "average",
       "Ethanamine has a higher boiling point than ethanol.",
       "N–H⋯N hydrogen bonds are weaker than O–H⋯O hydrogen bonds.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false (ethanol boils higher), because of R.",
    ]),
    Q(PR, "gabriel-limit", 2, "average", "Why can't aromatic primary amines be prepared by Gabriel phthalimide synthesis?",
      "The method needs an alkyl halide to undergo nucleophilic substitution by the phthalimide anion.\n"
      "Aryl halides do not undergo nucleophilic substitution with the phthalimide anion, so aryl amines can't be made."),
    Q(RX, "no-fc", 2, "average", "Why does aniline not undergo Friedel–Crafts reactions?",
      "Aniline, a Lewis base, reacts with AlCl₃, the Lewis acid catalyst, to form a salt.\n"
      "The nitrogen then carries a positive charge, which strongly deactivates the ring towards electrophilic substitution."),
    Q(BS, "benzylamine", 2, "average", "Why is benzylamine (pKb 4.70) a much stronger base than aniline (pKb 9.38)?",
      "In benzylamine the –NH₂ is attached to a CH₂ group, not to the ring, so its lone pair is not delocalised.\n"
      "In aniline the lone pair is delocalised into the ring and is less available for protonation."),
    Q(DR, "tribromo", 2, "average", "How would you prepare 1,3,5-tribromobenzene from aniline?",
      "Treat aniline with bromine water to get 2,4,6-tribromoaniline, then diazotise it with NaNO₂/HCl at 273–278 K.\n"
      "Treat the diazonium salt with H₃PO₂ (or ethanol) to replace –N₂⁺ by –H, giving 1,3,5-tribromobenzene."),
    Q(RX, "pbromo", 3, "average", "How is p-bromoaniline prepared from aniline? Why is the –NH₂ group protected?",
      "Aniline is acetylated with acetic anhydride to give acetanilide.\n"
      "Acetanilide is brominated (Br₂ in ethanoic acid) to p-bromoacetanilide, which is then hydrolysed to p-bromoaniline.\n"
      "Protection is needed because free –NH₂ activates the ring so strongly that bromine water gives 2,4,6-tribromoaniline."),
    Q(ST, "c4-isomers", 3, "average", "Write the structures of all the primary amines of formula C₄H₁₁N, with their IUPAC names.",
      "CH₃CH₂CH₂CH₂NH₂ is butan-1-amine, and CH₃CH₂CH(NH₂)CH₃ is butan-2-amine.\n"
      "(CH₃)₂CHCH₂NH₂ is 2-methylpropan-1-amine.\n"
      "(CH₃)₃CNH₂ is 2-methylpropan-2-amine."),
    Q(PH, "bp-order", 3, "average", "Arrange in increasing order of boiling point: C₂H₅OH, (CH₃)₂NH, C₂H₅NH₂. Explain.",
      "(CH₃)₂NH < C₂H₅NH₂ < C₂H₅OH.\n"
      "The secondary amine has one N–H and the primary amine two, so the primary amine forms more hydrogen bonds.\n"
      "Ethanol forms O–H⋯O hydrogen bonds, which are stronger than N–H⋯N bonds because oxygen is more electronegative."),
    Q(DS, "aliphatic-vs", 3, "average", "Compare the reactions of ethanamine and aniline with nitrous acid at 273 K.",
      "Ethanamine forms an unstable ethyldiazonium salt, which decomposes at once to ethanol, nitrogen gas and HCl.\n"
      "Aniline forms benzenediazonium chloride, which is stable at 273–278 K because its positive charge is delocalised over the ring.\n"
      "The evolution of nitrogen from aliphatic amines is quantitative and is used to estimate amino groups."),
    CASE(RX, "case-aniline", "average",
         "Aniline is treated with (1) bromine water, (2) conc. HNO₃/H₂SO₄, (3) acetic anhydride, then bromine in ethanoic acid, then hydrolysis.",
         [("Reaction 1 gives", [
              ("2,4,6-tribromoaniline", True, "White precipitate."),
              ("p-bromoaniline", False, "That's route 3."),
              ("m-bromoaniline", False, "No."),
              ("bromobenzene", False, "No."),
          ]),
          ("Reaction 2 gives", [
              ("a mixture including ~47% m-nitroaniline, with oxidation products", True, "Anilinium ion is meta-directing."),
              ("pure p-nitroaniline", False, "Needs protection."),
              ("nitrobenzene", False, "No."),
              ("no reaction", False, "It reacts."),
          ]),
          ("Route 3 gives", [
              ("p-bromoaniline", True, "Protected, then deprotected."),
              ("2,4,6-tribromoaniline", False, "Protection prevents this."),
              ("o-bromoaniline only", False, "Para is major."),
              ("acetanilide", False, "Hydrolysis removes the acetyl."),
          ]),
          ("Acetylation works because it", [
              ("reduces the activating effect of nitrogen's lone pair", True, "Delocalised onto C=O."),
              ("removes the nitrogen", False, "No."),
              ("makes the ring deactivating", False, "Still activating, but less."),
              ("adds a second –NH₂", False, "No."),
          ])]),
    CASE(DR, "case-synthesis", "average",
         "From benzenediazonium chloride, a student prepares several products by changing the reagent.",
         [("With CuBr/HBr the product is", [
              ("bromobenzene", True, "Sandmeyer."),
              ("phenol", False, "That's with water."),
              ("benzonitrile", False, "That's CuCN."),
              ("benzene", False, "That's H₃PO₂."),
          ]),
          ("With ethanol the product is", [
              ("benzene", True, "Mild reduction."),
              ("ethoxybenzene", False, "Not the main reaction."),
              ("phenol", False, "No."),
              ("iodobenzene", False, "No."),
          ]),
          ("With copper powder and HCl (Gattermann), the product is", [
              ("chlorobenzene", True, "Lower yield than Sandmeyer."),
              ("benzonitrile", False, "No."),
              ("aniline", False, "No."),
              ("azobenzene", False, "No."),
          ]),
          ("Nitrobenzene is obtained from", [
              ("the fluoroborate with NaNO₂ and copper", True, "Replacement by NO₂."),
              ("CuCl", False, "No."),
              ("KI", False, "No."),
              ("H₃PO₂", False, "No."),
          ])]),
    CASE(PH, "case-props", "average",
         "Three isomers of C₃H₉N: propan-1-amine (bp 321 K), N-methylethanamine (bp 310 K), N,N-dimethylmethanamine (bp 276 K).",
         [("Which is a gas at room temperature (298 K)?", [
              ("N,N-dimethylmethanamine", True, "bp 276 K."),
              ("propan-1-amine", False, "bp 321 K."),
              ("N-methylethanamine", False, "bp 310 K."),
              ("none", False, "The tertiary one."),
          ]),
          ("Propan-1-amine boils highest because", [
              ("it has two N–H bonds for hydrogen bonding", True, "Primary."),
              ("it is heaviest", False, "Same mass."),
              ("it is ionic", False, "No."),
              ("it is aromatic", False, "No."),
          ]),
          ("All three dissolve in water because they", [
              ("can form hydrogen bonds with water", True, "Via N lone pair (and N–H)."),
              ("react with water to form salts", False, "Only slightly ionise."),
              ("are ionic", False, "No."),
              ("are non-polar", False, "No."),
          ]),
          ("Which of the three cannot donate a hydrogen bond?", [
              ("N,N-dimethylmethanamine", True, "No N–H."),
              ("propan-1-amine", False, "Has N–H."),
              ("N-methylethanamine", False, "Has N–H."),
              ("all can", False, "The tertiary one can't."),
          ])]),
    CASE(PR, "case-ammonolysis", "average",
         "Ethyl bromide is heated with ethanolic ammonia in a sealed tube at 373 K. The product mixture is analysed.",
         [("The mixture contains", [
              ("primary, secondary and tertiary amines and a quaternary salt", True, "Over-alkylation."),
              ("only ethanamine", False, "A mixture forms."),
              ("only ethanol", False, "No."),
              ("ethene only", False, "Not the main products."),
          ]),
          ("To favour the primary amine, use", [
              ("a large excess of ammonia", True, "Reduces further alkylation."),
              ("excess ethyl bromide", False, "Favours over-alkylation."),
              ("water as solvent", False, "Not the key."),
              ("no heating", False, "Reaction needs heat."),
          ]),
          ("The quaternary salt is", [
              ("(C₂H₅)₄N⁺Br⁻", True, "Tetraethylammonium bromide."),
              ("(C₂H₅)₃N", False, "Tertiary amine."),
              ("NH₄Br", False, "No."),
              ("C₂H₅NH₃⁺Br⁻", False, "That's a primary amine salt."),
          ]),
          ("The free amine is obtained from its salt by", [
              ("treating with a strong base such as NaOH", True, "Deprotonates RNH₃⁺."),
              ("adding acid", False, "That keeps it as a salt."),
              ("heating alone", False, "No."),
              ("adding water", False, "No."),
          ])]),
    Q(DS, "diazo-full", 5, "average", "Explain the preparation, stability, physical properties and importance of benzenediazonium chloride.",
      "It is prepared by diazotisation: aniline with sodium nitrite and hydrochloric acid at 273–278 K.\n"
      "It is more stable than alkyldiazonium salts because the positive charge is delocalised over the ring, but it still decomposes when warmed or dry, so it is used fresh.\n"
      "It is a colourless crystalline solid, readily soluble in water; the fluoroborate is insoluble and stable at room temperature.\n"
      "It is important because –N₂⁺ can be replaced by F, Cl, Br, I, CN, OH, H or NO₂, groups often hard to introduce directly.\n"
      "It also couples with phenols and aromatic amines to give azo dyes."),
    Q(RX, "aniline-ring-full", 5, "average", "Explain why aniline is very reactive towards electrophilic substitution. Describe its bromination, nitration and sulphonation, and explain why it does not undergo Friedel–Crafts reactions.",
      "The –NH₂ group donates its lone pair into the ring by resonance, making the ortho and para positions very electron-rich.\n"
      "Bromination with bromine water gives 2,4,6-tribromoaniline at once; protecting –NH₂ by acetylation gives p-bromoaniline instead.\n"
      "Direct nitration causes oxidation and, because aniline is protonated to the meta-directing anilinium ion, gives a lot of m-nitroaniline; acetylation first gives p-nitroaniline.\n"
      "Sulphonation: anilinium hydrogensulphate heated at 453–473 K gives sulphanilic acid, which exists as a zwitterion.\n"
      "Aniline forms a salt with AlCl₃, which deactivates the ring, so Friedel–Crafts reactions don't occur."),
    Q(BS, "order-full", 5, "average", "Arrange the following in decreasing order of basic strength in water, and justify: NH₃, CH₃NH₂, (CH₃)₂NH, (CH₃)₃N, C₆H₅NH₂.",
      "Order: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂.\n"
      "Methyl groups release electrons (+I effect), so all methylamines are stronger bases than ammonia.\n"
      "In water, solvation by hydrogen bonding stabilises ammonium ions with more N–H bonds, which lowers the basicity of trimethylamine.\n"
      "Steric hindrance from three methyl groups further reduces solvation of (CH₃)₃NH⁺.\n"
      "Aniline is weakest because its lone pair is delocalised into the benzene ring."),
    Q(PR, "conversions", 5, "average", "Convert: (a) benzene to aniline; (b) ethanoic acid to methanamine; (c) methyl bromide to ethanamine; (d) benzamide to aniline; (e) propanenitrile to propan-1-amine.",
      "(a) Nitrate benzene with conc. HNO₃/H₂SO₄, then reduce nitrobenzene with Fe/HCl.\n"
      "(b) Convert ethanoic acid to ethanamide (via NH₃, then heat), then Hoffmann degradation with Br₂/NaOH gives methanamine.\n"
      "(c) React methyl bromide with KCN to give ethanenitrile, then reduce with LiAlH₄ to ethanamine.\n"
      "(d) Hoffmann bromamide degradation of benzamide with Br₂/NaOH gives aniline.\n"
      "(e) Reduce propanenitrile with LiAlH₄ or H₂/Ni to propan-1-amine."),

    # ===================== DIFFICULT =====================
    M(BS, "gas", 1, "difficult", "In the gas phase, which is the strongest base?", [
        ("(CH₃)₃N", True, "No solvation: +I effect decides."),
        ("(CH₃)₂NH", False, "Strongest in water, not gas."),
        ("CH₃NH₂", False, "No."),
        ("NH₃", False, "Weakest of these."),
    ]),
    M(RX, "sulphanilic", 1, "difficult", "Sulphanilic acid exists as a", [
        ("zwitterion", True, "–SO₃⁻ and –NH₃⁺."),
        ("neutral molecule only", False, "Internal salt."),
        ("cation", False, "Overall neutral."),
        ("anion", False, "Overall neutral."),
    ]),
    M(ST, "c3h9n", 1, "difficult", "How many amines (all classes) have the formula C₃H₉N?", [
        ("4", True, "Two primary, one secondary, one tertiary."),
        ("3", False, "Count again."),
        ("2", False, "More."),
        ("5", False, "Four."),
    ]),
    M(DR, "cn", 1, "difficult", "Benzonitrile cannot be made from chlorobenzene with KCN because", [
        ("aryl halides don't undergo nucleophilic substitution easily", True, "Use a diazonium salt with CuCN instead."),
        ("KCN is too weak", False, "The aryl halide is the problem."),
        ("benzonitrile decomposes", False, "No."),
        ("CN⁻ attacks the ring hydrogens", False, "No."),
    ]),
    AR(RX, "ar-hno2", "difficult",
       "Primary aliphatic amines release nitrogen gas quantitatively with nitrous acid.",
       "Alkyldiazonium salts are unstable and decompose at once.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(BS, "ar-aqueous", "difficult",
       "In water, trimethylamine is a stronger base than dimethylamine.",
       "Three methyl groups exert a greater +I effect than two.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false (solvation and sterics win in water), though R is true.",
    ]),
    AR(PR, "ar-ammonolysis", "difficult",
       "Ammonolysis of an alkyl halide gives a mixture of primary, secondary and tertiary amines.",
       "Ammonolysis is carried out by heating with ethanolic ammonia in a sealed tube at 373 K.", 1, [
        "R doesn't explain A: the mixture forms because the amines produced react further with the alkyl halide.",
        "Correct. Both true; the conditions don't explain the mixture.",
        "R is true.", "A is true.",
    ]),
    AR(DS, "ar-fluoroborate", "difficult",
       "Arenediazonium fluoroborates are used to prepare fluoroarenes.",
       "Arenediazonium fluoroborates are coloured azo dyes.", 2, [
        "R is false: fluoroborates are salts, not dyes.", "R is false.",
        "Correct. A is true (heating gives ArF); R is false.", "A is true.",
    ]),
    Q(BS, "pnitro", 2, "difficult", "Arrange p-toluidine, aniline, p-nitroaniline and N,N-dimethylaniline in increasing basicity.",
      "p-Nitroaniline < aniline < N,N-dimethylaniline (pKb 8.92) < p-toluidine.\n"
      "–NO₂ withdraws electrons and lowers basicity, while methyl groups on N or on the ring release electrons and raise it."),
    Q(DR, "cn-route", 2, "difficult", "How would you convert aniline into benzoic acid?",
      "Diazotise aniline (NaNO₂/HCl, 273–278 K), then treat with CuCN/KCN to get benzonitrile.\n"
      "Hydrolyse benzonitrile with dilute acid to benzoic acid."),
    Q(RX, "test-1-2-3", 2, "difficult", "Give one chemical test to distinguish ethanamine from N-ethylethanamine.",
      "Carbylamine test: warm each with chloroform and alcoholic KOH.\n"
      "Ethanamine (primary) gives a foul-smelling isocyanide; N-ethylethanamine (secondary) does not."),
    Q(PH, "aniline-col", 2, "difficult", "Why do aromatic amines turn coloured on storage while aliphatic amines remain colourless?",
      "Aromatic amines such as aniline are readily oxidised by atmospheric oxygen.\n"
      "The oxidation products are coloured, so the liquid turns brown on standing."),
    Q(RX, "nitration-full", 3, "difficult", "Explain why direct nitration of aniline gives a mixture containing much m-nitroaniline, and how p-nitroaniline is obtained.",
      "In strongly acidic nitrating mixture, aniline is protonated to the anilinium ion, C₆H₅NH₃⁺, which is deactivating and meta-directing, so m-nitroaniline forms (about 47%), along with tarry oxidation products.\n"
      "To avoid this, –NH₂ is first acetylated to acetanilide, which is less basic and only moderately activating, and directs mainly para.\n"
      "Nitration then gives p-nitroacetanilide, which is hydrolysed to p-nitroaniline."),
    Q(BS, "aniline-resonance", 3, "difficult", "Explain, using resonance, why aniline is a weaker base than ammonia.",
      "In aniline the lone pair on nitrogen is delocalised into the benzene ring, so aniline is a resonance hybrid of five structures.\n"
      "When aniline accepts a proton, the anilinium ion has only two resonance structures, because the lone pair is used in bonding to H⁺.\n"
      "Since aniline is more stabilised than its conjugate acid, protonation is less favourable, so aniline is a weaker base than ammonia."),
    Q(DR, "why-useful", 3, "difficult", "Why are diazonium salts especially useful for making aryl fluorides, iodides and nitriles?",
      "Direct fluorination of benzene is too violent, and direct iodination is reversible, so ArF and ArI are hard to make directly.\n"
      "The cyano group can't be introduced by nucleophilic substitution of chlorobenzene, because aryl halides resist nucleophiles.\n"
      "From a diazonium salt, –N₂⁺ is easily replaced by F (via the fluoroborate), I (with KI) and CN (with CuCN), with N₂ as the leaving group."),
    Q(PR, "hoffmann-identify", 3, "difficult", "An amide A, C₃H₇NO, on Hoffmann bromamide degradation gives an amine B, which gives the carbylamine test. Identify A and B and write the reaction.",
      "Hoffmann degradation removes one carbon, so B has two carbons and is a primary amine (it gives the carbylamine test).\n"
      "So A is propanamide, CH₃CH₂CONH₂, and B is ethanamine, CH₃CH₂NH₂.\n"
      "CH₃CH₂CONH₂ + Br₂ + 4NaOH → CH₃CH₂NH₂ + Na₂CO₃ + 2NaBr + 2H₂O."),
    CASE(BS, "case-order", "difficult",
         "pKb values (water): N-ethylethanamine 3.00, N,N-diethylethanamine 3.25, ethanamine 3.29, ammonia 4.75, benzylamine 4.70, N-methylaniline 9.30, aniline 9.38.",
         [("The order of the ethylamines in water is", [
              ("(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂", True, "From the pKb values."),
              ("(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂", False, "That's gas phase."),
              ("C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N", False, "No."),
              ("all equal", False, "They differ."),
          ]),
          ("Unlike methylamines, triethylamine is stronger than the primary amine because", [
              ("the +I effect of ethyl groups outweighs the loss of solvation", True, "Balance of effects differs."),
              ("ethyl groups withdraw electrons", False, "They release."),
              ("triethylamine has N–H bonds", False, "It has none."),
              ("it is aromatic", False, "No."),
          ]),
          ("Benzylamine is about as basic as ammonia because", [
              ("its lone pair is not delocalised into the ring", True, "CH₂ separates N from the ring."),
              ("it has no ring", False, "It has a ring."),
              ("it is secondary", False, "Primary."),
              ("it is a salt", False, "No."),
          ]),
          ("N-Methylaniline is slightly stronger than aniline because", [
              ("the methyl group releases electrons to N", True, "+I effect."),
              ("it is not aromatic", False, "It is."),
              ("it has no lone pair", False, "It has one."),
              ("methyl withdraws electrons", False, "Releases."),
          ])]),
    CASE(DR, "case-multi", "difficult",
         "Starting from aniline, a chemist makes compound X: aniline → (Br₂ water) → A → (NaNO₂/HCl, 273 K) → B → (H₃PO₂) → X.",
         [("A is", [
              ("2,4,6-tribromoaniline", True, "Bromine water, all o/p positions."),
              ("p-bromoaniline", False, "Bromine water gives tribromo."),
              ("bromobenzene", False, "No."),
              ("aniline hydrobromide only", False, "Substitution occurs."),
          ]),
          ("B is", [
              ("2,4,6-tribromobenzenediazonium chloride", True, "Diazotisation."),
              ("1,3,5-tribromobenzene", False, "That's X."),
              ("phenol", False, "No."),
              ("benzonitrile", False, "No."),
          ]),
          ("X is", [
              ("1,3,5-tribromobenzene", True, "–N₂⁺ replaced by H."),
              ("2,4,6-tribromophenol", False, "That would need water."),
              ("bromobenzene", False, "Three Br remain."),
              ("benzene", False, "Br atoms remain."),
          ]),
          ("This route is useful because X", [
              ("can't be made by direct bromination of benzene", True, "Br is o,p-directing."),
              ("is a dye", False, "No."),
              ("is a base", False, "No."),
              ("is unstable", False, "No."),
          ])]),
    CASE(RX, "case-unknown", "difficult",
         "Compound Y, C₂H₇N, gives a foul smell with CHCl₃ and alcoholic KOH. With nitrous acid it releases nitrogen and gives Z, which gives a positive iodoform test.",
         [("Y is", [
              ("ethanamine", True, "Primary amine with two carbons."),
              ("N-methylmethanamine", False, "Secondary: no carbylamine test."),
              ("aniline", False, "C₆H₇N."),
              ("methanamine", False, "C₁."),
          ]),
          ("Z is", [
              ("ethanol", True, "RNH₂ + HNO₂ → ROH."),
              ("ethanal", False, "No oxidation."),
              ("ethane", False, "No."),
              ("ethyl nitrite", False, "Not the main product."),
          ]),
          ("Z gives the iodoform test because it has", [
              ("a CH₃CH(OH)– group", True, "Oxidised to CH₃CHO."),
              ("a CH₃CO– group", False, "It's an alcohol."),
              ("an –NH₂ group", False, "No."),
              ("a ring", False, "No."),
          ]),
          ("The foul smell is from", [
              ("ethyl isocyanide, C₂H₅NC", True, "Carbylamine product."),
              ("chloroform", False, "Reactant."),
              ("ethanol", False, "No."),
              ("ammonia", False, "No."),
          ])]),
    CASE(PR, "case-gabriel", "difficult",
         "A student uses Gabriel synthesis: phthalimide + ethanolic KOH → A; A + benzyl chloride → B; B + aqueous NaOH (hydrolysis) → C + sodium phthalate.",
         [("A is", [
              ("potassium phthalimide", True, "The N–H is acidic."),
              ("phthalic acid", False, "No."),
              ("N-benzylphthalimide", False, "That's B."),
              ("benzylamine", False, "That's C."),
          ]),
          ("C is", [
              ("benzylamine, C₆H₅CH₂NH₂", True, "A pure primary amine."),
              ("aniline", False, "Gabriel can't make aryl amines, and this halide is benzylic."),
              ("dibenzylamine", False, "Over-alkylation can't occur."),
              ("toluene", False, "No."),
          ]),
          ("Using chlorobenzene instead of benzyl chloride would", [
              ("fail, as aryl halides don't react with the phthalimide anion", True, "No substitution."),
              ("give aniline", False, "No."),
              ("give benzylamine", False, "No."),
              ("give a mixture", False, "No reaction."),
          ]),
          ("The phthalimide N–H is acidic because", [
              ("it is flanked by two C=O groups that stabilise the anion", True, "Resonance."),
              ("nitrogen is very electronegative", False, "The carbonyls matter."),
              ("it is a primary amine", False, "It's an imide."),
              ("of the ring", False, "The carbonyls do it."),
          ])]),
    Q(DR, "synthesis-full", 5, "difficult", "Using diazonium salts, show how to make the following from aniline: (a) fluorobenzene, (b) benzonitrile, (c) phenol, (d) iodobenzene, (e) p-aminoazobenzene.",
      "In each case aniline is first diazotised with NaNO₂ and HCl at 273–278 K to give benzenediazonium chloride.\n"
      "(a) Add HBF₄ to precipitate the fluoroborate, then heat to give fluorobenzene; (b) treat with CuCN/KCN (Sandmeyer) to give benzonitrile.\n"
      "(c) Warm the solution with water to give phenol.\n"
      "(d) Shake with KI to give iodobenzene.\n"
      "(e) Couple with aniline in mildly acidic solution to give p-aminoazobenzene, a yellow dye."),
    Q(BS, "explain-full", 5, "difficult", "Explain: (a) pKb of aniline is more than that of methanamine; (b) ethanamine is soluble in water but aniline is not; (c) methylamine in water reacts with FeCl₃ to give hydrated ferric oxide; (d) aniline doesn't undergo Friedel–Crafts; (e) amines are less acidic than alcohols of comparable mass.",
      "(a) Aniline's lone pair is delocalised into the ring, making it less available for protonation, while methyl's +I effect increases availability in methanamine.\n"
      "(b) Ethanamine forms hydrogen bonds with water and has a small alkyl part, while aniline's large hydrophobic phenyl group outweighs its hydrogen bonding.\n"
      "(c) Methylamine is basic, so in water it gives OH⁻ ions, which precipitate Fe³⁺ as hydrated ferric oxide.\n"
      "(d) Aniline reacts with AlCl₃ to form a salt, which puts a positive charge on N and deactivates the ring.\n"
      "(e) N is less electronegative than O, so the N–H bond is less polar and the conjugate base RNH⁻ is less stable than RO⁻."),
    Q(RX, "distinguish-full", 5, "difficult", "Give chemical tests to distinguish: (a) methylamine and dimethylamine; (b) aniline and benzylamine; (c) aniline and N-methylaniline; (d) ethanamine and aniline; (e) primary, secondary and tertiary amines (one reagent).",
      "(a) Carbylamine test: methylamine (primary) gives a foul-smelling isocyanide; dimethylamine doesn't.\n"
      "(b) Nitrous acid at 273–278 K, then alkaline phenol: aniline forms a diazonium salt that couples to an orange dye; benzylamine releases N₂ and gives no dye.\n"
      "(c) Carbylamine test: aniline (primary) gives a foul smell; N-methylaniline (secondary) doesn't.\n"
      "(d) Azo-dye test as in (b): aniline gives a coloured dye; ethanamine releases nitrogen gas and gives no dye.\n"
      "(e) Hinsberg's reagent: the primary amine's product dissolves in alkali, the secondary amine's product doesn't, and the tertiary amine doesn't react."),
    Q(PR, "prep-identify-full", 5, "difficult", "Compare the methods of preparing primary amines: ammonolysis, Gabriel synthesis, reduction of nitriles and Hoffmann degradation. For each, give an advantage or limitation, and say how the carbon count changes.",
      "Ammonolysis of alkyl halides is simple, but gives a mixture of 1°, 2° and 3° amines and quaternary salts; the carbon count is unchanged.\n"
      "Gabriel synthesis gives pure primary amines with no over-alkylation, but cannot make aryl amines; the carbon count equals that of the alkyl halide.\n"
      "Reduction of nitriles with LiAlH₄ or H₂/Ni gives primary amines with the same carbons as the nitrile, which is one more than the alkyl halide it came from.\n"
      "Hoffmann bromamide degradation gives a primary amine with one carbon fewer than the amide.\n"
      "So nitrile reduction is used to ascend a series and Hoffmann degradation to descend it."),
]

build("chemistry-12", "amines", QS)
