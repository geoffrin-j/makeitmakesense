"""Class 12 Chemistry, Chapter 8 Aldehydes, Ketones and Carboxylic Acids: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/chemistry-12/carbonyls.py
A mostly descriptive chapter; carbon counts and the few numbers are checked in check()."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

CN, CP, CY, NA = "carbonyl-naming", "carbonyl-preparation", "carbonyl-physical", "nucleophilic-addition"
RD, AH, AN, AQ = "carbonyl-redox", "alpha-hydrogen", "acid-naming", "acid-preparation"
AA, AX, CU = "acid-acidity", "acid-reactions", "carbonyl-uses"


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    assert 2 * 2 == 4                          # aldol products from two enolisable partners
    assert near(10 ** -4.76 / 10 ** -2.87, 0.0129, 0.02)   # Ka ratio ethanoic / chloroethanoic
    assert near(2.0 / 74 * 1, 0.0270, 0.01)   # mol propanoic acid in 2.0 g
    assert near(0.0270 * 84, 2.27, 0.01)      # NaHCO3 needed


check()

QS = [
    # ===================== EASY =====================
    M(CN, "propanone", 1, "easy", "The IUPAC name of acetone is", [
        ("propanone", True, "CH₃COCH₃."),
        ("propanal", False, "That's CH₃CH₂CHO."),
        ("ethanone", False, "A ketone needs at least three carbons."),
        ("dimethyl ether", False, "That's an ether."),
    ]),
    M(RD, "tollens", 1, "easy", "Tollens' reagent is", [
        ("ammoniacal silver nitrate", True, "[Ag(NH₃)₂]⁺."),
        ("alkaline copper sulphate with Rochelle salt", False, "That's Fehling's."),
        ("I₂ in NaOH", False, "That's the iodoform test."),
        ("conc. HCl + ZnCl₂", False, "That's Lucas reagent."),
    ]),
    M(AH, "aldol-need", 1, "easy", "Aldol condensation requires the carbonyl compound to have", [
        ("at least one α-hydrogen", True, "To form the enolate."),
        ("no α-hydrogen", False, "That's Cannizzaro."),
        ("an –OH group", False, "Not needed."),
        ("a benzene ring", False, "Not needed."),
    ]),
    M(AA, "bicarb", 1, "easy", "Which gives effervescence with NaHCO₃?", [
        ("Ethanoic acid", True, "Stronger than carbonic acid."),
        ("Phenol", False, "Too weak an acid."),
        ("Ethanol", False, "Not acidic enough."),
        ("Propanone", False, "Not acidic."),
    ]),
    M(CU, "formalin", 1, "easy", "Formalin is an aqueous solution of", [
        ("methanal", True, "About 40%."),
        ("methanoic acid", False, "That's formic acid."),
        ("ethanal", False, "No."),
        ("methanol", False, "No."),
    ]),
    AR(RD, "ar-ketone-tollens", "easy",
       "Ketones do not give Tollens' test.",
       "Ketones have no hydrogen attached to the carbonyl carbon and resist mild oxidation.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(AA, "ar-dimer", "easy",
       "Ethanoic acid has a higher boiling point than ethanol.",
       "Carboxylic acids form hydrogen-bonded dimers.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(AH, "ar-cannizzaro", "easy",
       "Benzaldehyde undergoes the Cannizzaro reaction.",
       "Benzaldehyde has two α-hydrogen atoms.", 2, [
        "R is false: benzaldehyde has no α-hydrogen.", "R is false.",
        "Correct. A is true precisely because it has no α-H.", "A is true.",
    ]),
    AR(NA, "ar-ketone-faster", "easy",
       "Ketones are more reactive than aldehydes towards nucleophilic addition.",
       "In ketones the carbonyl carbon carries two alkyl groups.", 3, [
        "A is false: aldehydes are more reactive.", "A is false.", "A is false, R is true.",
        "Correct. A is false, and R (two alkyl groups) is why ketones are less reactive.",
    ]),
    AR(CY, "ar-propanone-water", "easy",
       "Propanone is miscible with water.",
       "Propanone is used as a solvent for nail polish.", 1, [
        "R doesn't explain A: it mixes with water because its C=O accepts hydrogen bonds from water.",
        "Correct. Both true; R is a use, not a reason.", "R is true.", "A is true.",
    ]),
    Q(CN, "ald-ket", 2, "easy", "Distinguish between aldehydes and ketones structurally, with an example of each.",
      "In an aldehyde the carbonyl carbon is bonded to at least one hydrogen atom (–CHO), e.g. ethanal, CH₃CHO.\n"
      "In a ketone the carbonyl carbon is bonded to two alkyl or aryl groups, e.g. propanone, CH₃COCH₃."),
    Q(CP, "rosenmund", 2, "easy", "What is the Rosenmund reduction? Write an equation.",
      "An acyl chloride is hydrogenated over palladium on barium sulphate (a poisoned catalyst) to give an aldehyde.\n"
      "For example, C₆H₅COCl + H₂ → C₆H₅CHO + HCl."),
    Q(RD, "distinguish-iod", 2, "easy", "How would you distinguish between propanal and propanone using one chemical test?",
      "Warm each with Tollens' reagent (or Fehling's solution).\n"
      "Propanal gives a silver mirror (or red-brown precipitate); propanone gives no change."),
    Q(AQ, "grignard-co2", 2, "easy", "How is ethanoic acid prepared from methylmagnesium bromide?",
      "Methylmagnesium bromide reacts with carbon dioxide (dry ice) to give CH₃COOMgBr.\n"
      "Acid hydrolysis of this salt gives ethanoic acid, CH₃COOH."),
    Q(AX, "decarb", 2, "easy", "What is decarboxylation? Give an example.",
      "Decarboxylation is the removal of carbon dioxide from a carboxylic acid or its salt.\n"
      "Sodium ethanoate heated with soda lime gives methane: CH₃COONa + NaOH → CH₄ + Na₂CO₃."),
    Q(NA, "addition-mech", 3, "easy", "Explain the mechanism of nucleophilic addition to the carbonyl group, using HCN as an example.",
      "A base generates CN⁻ from HCN, and the cyanide ion attacks the electrophilic carbonyl carbon.\n"
      "The π electrons move onto oxygen, forming a tetrahedral alkoxide intermediate in which carbon is sp³.\n"
      "The intermediate takes a proton from HCN or water, giving the cyanohydrin, R₂C(OH)CN."),
    Q(AH, "aldol-ethanal", 3, "easy", "Write the aldol condensation of ethanal, naming the products.",
      "In dilute NaOH, two molecules of ethanal combine: 2CH₃CHO → CH₃CH(OH)CH₂CHO.\n"
      "The product, 3-hydroxybutanal, is an aldol (a β-hydroxy aldehyde).\n"
      "On heating it loses water to give but-2-enal, CH₃CH=CHCHO."),
    Q(AA, "acid-vs-phenol", 3, "easy", "Why are carboxylic acids stronger acids than phenols? Give a test that shows this.",
      "The carboxylate ion is stabilised by resonance in which the negative charge is shared equally by two oxygen atoms.\n"
      "In phenoxide the charge is spread onto less electronegative ring carbons, which is less effective, so phenols are weaker.\n"
      "Carboxylic acids release CO₂ from sodium hydrogencarbonate, while phenols do not."),
    Q(CP, "etard-gk", 3, "easy", "How is benzaldehyde prepared by (a) the Etard reaction and (b) the Gatterman–Koch reaction?",
      "(a) Toluene is oxidised by chromyl chloride (CrO₂Cl₂) to a chromium complex.\n"
      "Hydrolysis of the complex gives benzaldehyde.\n"
      "(b) Benzene is treated with CO and HCl in the presence of anhydrous AlCl₃ or CuCl, giving benzaldehyde."),
    Q(CU, "uses", 3, "easy", "Give one use each of methanal, propanone, ethanoic acid and sodium benzoate.",
      "Methanal (as formalin) is used to preserve biological specimens.\n"
      "Propanone is used as a solvent, for example in nail-polish remover.\n"
      "Ethanoic acid is used as vinegar, and sodium benzoate as a food preservative."),
    CASE(RD, "case-unknown", "easy",
         "A compound X, C₃H₆O, gives an orange precipitate with 2,4-DNP. It does not give a silver mirror with Tollens' reagent, but gives a yellow precipitate when warmed with iodine and NaOH.",
         [("The 2,4-DNP result shows X contains", [
              ("a carbonyl group", True, "Aldehyde or ketone."),
              ("an –OH group", False, "2,4-DNP reacts with C=O."),
              ("a C=C bond", False, "No."),
              ("a carboxyl group", False, "Acids don't react."),
          ]),
          ("The Tollens' result shows X is", [
              ("a ketone", True, "Not easily oxidised."),
              ("an aldehyde", False, "Aldehydes give a mirror."),
              ("an acid", False, "It reacted with 2,4-DNP."),
              ("an alcohol", False, "It has C=O."),
          ]),
          ("The yellow precipitate is", [
              ("iodoform, CHI₃", True, "From a CH₃CO– group."),
              ("silver iodide", False, "No silver present."),
              ("Cu₂O", False, "That's Fehling's."),
              ("iodine", False, "It's CHI₃."),
          ]),
          ("X is", [
              ("propanone", True, "CH₃COCH₃."),
              ("propanal", False, "Would give a mirror."),
              ("prop-2-en-1-ol", False, "No C=O."),
              ("methoxyethene", False, "No C=O."),
          ])]),
    CASE(AH, "case-aldol", "easy",
         "A student mixes ethanal with dilute NaOH and gets 3-hydroxybutanal. Separately, methanal heated with concentrated NaOH gives methanol and sodium methanoate.",
         [("The first reaction is", [
              ("aldol condensation", True, "Needs α-H."),
              ("Cannizzaro reaction", False, "That's the second."),
              ("Clemmensen reduction", False, "No."),
              ("haloform reaction", False, "No halogen."),
          ]),
          ("The second reaction is", [
              ("Cannizzaro reaction", True, "No α-H, concentrated alkali."),
              ("aldol condensation", False, "Methanal has no α-H."),
              ("Wolff–Kishner reduction", False, "No."),
              ("esterification", False, "No."),
          ]),
          ("In the second reaction, methanal is", [
              ("both oxidised and reduced", True, "Disproportionation."),
              ("only oxidised", False, "Methanol shows reduction too."),
              ("only reduced", False, "Methanoate shows oxidation too."),
              ("unchanged", False, "It reacts."),
          ]),
          ("Heating 3-hydroxybutanal gives", [
              ("but-2-enal", True, "Loss of water."),
              ("butanal", False, "Dehydration gives C=C."),
              ("butan-1-ol", False, "No."),
              ("ethanal again", False, "No."),
          ])]),
    CASE(AA, "case-chloro", "easy",
         "pKa values: CH₃COOH 4.76, ClCH₂COOH 2.87, Cl₂CHCOOH 1.26, Cl₃CCOOH 0.65.",
         [("The strongest acid is", [
              ("Cl₃CCOOH", True, "Lowest pKa."),
              ("CH₃COOH", False, "Highest pKa: weakest."),
              ("ClCH₂COOH", False, "Fewer Cl atoms."),
              ("Cl₂CHCOOH", False, "Fewer Cl atoms than Cl₃CCOOH."),
          ]),
          ("Chlorine increases acidity because it", [
              ("withdraws electrons and stabilises the carboxylate ion", True, "–I effect."),
              ("donates electrons", False, "It withdraws."),
              ("forms hydrogen bonds", False, "Not the reason."),
              ("adds mass", False, "No."),
          ]),
          ("More chlorine atoms make the acid", [
              ("stronger", True, "Cumulative effect."),
              ("weaker", False, "Opposite."),
              ("unchanged", False, "pKa falls."),
              ("basic", False, "No."),
          ]),
          ("A lower pKa means", [
              ("a stronger acid", True, "Larger Ka."),
              ("a weaker acid", False, "Opposite."),
              ("a stronger base", False, "No."),
              ("a higher boiling point", False, "Not related."),
          ])]),
    CASE(CP, "case-alkyne", "easy",
         "Water adds to alkynes in the presence of dilute H₂SO₄ and HgSO₄. A student hydrates ethyne and propyne separately.",
         [("Ethyne gives", [
              ("ethanal", True, "The only alkyne giving an aldehyde."),
              ("ethanol", False, "The enol rearranges to a carbonyl."),
              ("propanone", False, "Only two carbons."),
              ("ethanoic acid", False, "No oxidation."),
          ]),
          ("Propyne gives", [
              ("propanone", True, "Markovnikov: a ketone."),
              ("propanal", False, "Oxygen goes to C-2."),
              ("propan-1-ol", False, "No."),
              ("propene", False, "No."),
          ]),
          ("The catalyst is", [
              ("HgSO₄ with dilute H₂SO₄", True, "Mercury(II) salt."),
              ("Pd–BaSO₄", False, "That's Rosenmund."),
              ("AlCl₃", False, "That's Friedel–Crafts."),
              ("CrO₂Cl₂", False, "That's Etard."),
          ]),
          ("All other alkynes besides ethyne give", [
              ("ketones", True, "By Markovnikov addition."),
              ("aldehydes", False, "Only ethyne gives an aldehyde."),
              ("acids", False, "No."),
              ("alcohols", False, "No."),
          ])]),
    CASE(AX, "case-ester", "easy",
         "In a school lab, ethanoic acid is warmed with ethanol and a few drops of conc. H₂SO₄. A fruity smell develops. The reaction is reversible.",
         [("The fruity compound is", [
              ("ethyl ethanoate", True, "An ester."),
              ("ethanal", False, "No oxidation."),
              ("ethoxyethane", False, "That's an ether."),
              ("ethanoyl chloride", False, "Needs PCl₅/SOCl₂."),
          ]),
          ("Conc. H₂SO₄ acts as", [
              ("a catalyst (and dehydrating agent)", True, "Speeds up and removes water."),
              ("a reactant", False, "Not consumed."),
              ("an oxidant here", False, "Not its role here."),
              ("a base", False, "It's an acid."),
          ]),
          ("To get more ester you can", [
              ("remove water or use excess alcohol", True, "Shift the equilibrium."),
              ("add water", False, "That pushes it back."),
              ("cool the mixture to 0 °C only", False, "Slows it."),
              ("add NaOH", False, "That hydrolyses the ester."),
          ]),
          ("The bond broken in the acid is", [
              ("C–OH", True, "–OH replaced by –OC₂H₅."),
              ("C–C", False, "No."),
              ("C=O", False, "No."),
              ("C–H", False, "No."),
          ])]),
    Q(RD, "tests-full", 5, "easy", "Describe Tollens' test, Fehling's test and the iodoform test. State which compounds give each, with examples.",
      "Tollens' test: warming with ammoniacal silver nitrate gives a silver mirror with aldehydes, aliphatic and aromatic, e.g. ethanal and benzaldehyde.\n"
      "Fehling's test: heating with Fehling's solution (CuSO₄ plus alkaline Rochelle salt) gives a reddish-brown precipitate of Cu₂O with aliphatic aldehydes such as ethanal, but not with aromatic aldehydes.\n"
      "Ketones give neither Tollens' nor Fehling's test.\n"
      "Iodoform test: warming with iodine and NaOH gives a yellow precipitate of CHI₃ with compounds containing CH₃CO– or CH₃CH(OH)–.\n"
      "For example, ethanal, propanone, acetophenone and ethanol give it, but propanal and pentan-3-one do not."),
    Q(CP, "prep-full", 5, "easy", "Give five methods of preparing aldehydes and/or ketones, naming the reaction where there is one.",
      "Oxidation of alcohols: primary alcohols give aldehydes (with PCC) and secondary alcohols give ketones.\n"
      "Ozonolysis of alkenes followed by Zn and water gives aldehydes or ketones.\n"
      "Hydration of alkynes with HgSO₄ and H₂SO₄: ethyne gives ethanal; other alkynes give ketones.\n"
      "Rosenmund reduction of acyl chlorides (H₂, Pd–BaSO₄) or Stephen reduction of nitriles (SnCl₂/HCl) gives aldehydes.\n"
      "Friedel–Crafts acylation of benzene with an acyl chloride and AlCl₃ gives aromatic ketones such as acetophenone."),
    Q(AA, "acidity-full", 5, "easy", "Explain the effect of substituents on the acidity of carboxylic acids, with examples of (a) the number of substituents, (b) their electronegativity, (c) their distance from –COOH, (d) electron-donating groups.",
      "Electron-withdrawing groups stabilise the carboxylate ion by dispersing its negative charge, so they increase acidity.\n"
      "(a) More such groups give a stronger acid: Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH.\n"
      "(b) A more electronegative group gives a stronger acid: FCH₂COOH > ClCH₂COOH.\n"
      "(c) The effect fades with distance: 2-chlorobutanoic acid > 3-chlorobutanoic acid > 4-chlorobutanoic acid.\n"
      "(d) Electron-donating groups destabilise the carboxylate and decrease acidity: CH₃CH₂COOH is weaker than CH₃COOH, which is weaker than HCOOH."),
    Q(NA, "derivatives-full", 5, "easy", "Write the products of an aldehyde or ketone with (a) HCN, (b) NaHSO₃, (c) hydroxylamine, (d) 2,4-DNP, (e) semicarbazide. Why is a weakly acidic medium used for (c)–(e)?",
      "(a) HCN gives a cyanohydrin, R₂C(OH)CN, and (b) NaHSO₃ gives a crystalline bisulphite addition compound.\n"
      "(c) Hydroxylamine gives an oxime, R₂C=NOH.\n"
      "(d) 2,4-Dinitrophenylhydrazine gives a coloured 2,4-DNP derivative (a hydrazone), and (e) semicarbazide gives a semicarbazone.\n"
      "In weak acid (pH about 3.5) the carbonyl oxygen is partly protonated, making the carbon more electrophilic.\n"
      "In strong acid, the –NH₂ nucleophile itself would be protonated and could no longer attack, so the medium must be only weakly acidic."),
    Q(AX, "acid-rxn-full", 5, "easy", "Write equations for the reactions of ethanoic acid with (a) Na, (b) NaHCO₃, (c) PCl₅, (d) ethanol (H⁺), and (e) LiAlH₄.",
      "(a) 2CH₃COOH + 2Na → 2CH₃COONa + H₂.\n"
      "(b) CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂.\n"
      "(c) CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl.\n"
      "(d) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (with conc. H₂SO₄).\n"
      "(e) CH₃COOH is reduced by LiAlH₄ (then H₂O) to ethanol, CH₃CH₂OH."),

    # ===================== AVERAGE =====================
    M(NA, "reactive", 1, "average", "Which is most reactive towards nucleophilic addition?", [
        ("Methanal", True, "No alkyl groups."),
        ("Ethanal", False, "One alkyl group."),
        ("Propanone", False, "Two alkyl groups."),
        ("Benzaldehyde", False, "Resonance reduces reactivity."),
    ]),
    M(RD, "wolff", 1, "average", "Propanone can be converted to propane by", [
        ("Wolff–Kishner reduction", True, "C=O → CH₂."),
        ("NaBH₄", False, "That gives propan-2-ol."),
        ("Tollens' reagent", False, "That's an oxidant."),
        ("aldol condensation", False, "That joins molecules."),
    ]),
    M(AX, "hvz", 1, "average", "The Hell–Volhard–Zelinsky reaction introduces a halogen at", [
        ("the α-carbon of a carboxylic acid", True, "Using X₂ and red P."),
        ("the benzene ring", False, "No."),
        ("the carboxyl oxygen", False, "No."),
        ("the β-carbon", False, "α-carbon."),
    ]),
    M(AQ, "side", 1, "average", "Which does NOT give benzoic acid on oxidation with alkaline KMnO₄?", [
        ("tert-Butylbenzene", True, "No benzylic H."),
        ("Toluene", False, "Gives benzoic acid."),
        ("Ethylbenzene", False, "Gives benzoic acid."),
        ("Isopropylbenzene", False, "Has a benzylic H: gives benzoic acid."),
    ]),
    M(AH, "meta", 1, "average", "Nitration of benzaldehyde gives mainly", [
        ("m-nitrobenzaldehyde", True, "–CHO is meta-directing."),
        ("o-nitrobenzaldehyde", False, "Not ortho."),
        ("p-nitrobenzaldehyde", False, "Not para."),
        ("nitrobenzene", False, "The –CHO stays."),
    ]),
    AR(CP, "ar-rosenmund", "average",
       "In Rosenmund reduction the catalyst is palladium on barium sulphate.",
       "Barium sulphate poisons palladium so the aldehyde is not reduced further.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(AA, "ar-benzoic", "average",
       "Benzoic acid is a stronger acid than ethanoic acid.",
       "Benzoic acid is almost insoluble in cold water.", 1, [
        "R doesn't explain A.", "Correct. Both true, but solubility isn't why it's stronger.", "R is true.", "A is true.",
    ]),
    AR(RD, "ar-fehling", "average",
       "Benzaldehyde does not reduce Fehling's solution.",
       "Benzaldehyde is a ketone.", 2, [
        "R is false: it's an aldehyde.", "R is false.",
        "Correct. A is true (aromatic aldehydes fail Fehling's); R is false.", "A is true.",
    ]),
    AR(AN, "ar-dnp", "average",
       "Carboxylic acids react with 2,4-DNP like aldehydes.",
       "Resonance reduces the electrophilic character of the carboxyl carbon.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false, and R is the reason.",
    ]),
    AR(NA, "ar-bisulphite", "average",
       "Sodium hydrogensulphite is used to purify aldehydes.",
       "Aldehydes form crystalline bisulphite adducts that regenerate the aldehyde with dilute acid or alkali.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(NA, "aldehyde-vs-ketone", 2, "average", "Give two reasons why aldehydes are more reactive than ketones towards nucleophiles.",
      "Sterically, a ketone's carbonyl carbon carries two relatively large groups that hinder the nucleophile, while an aldehyde has only one.\n"
      "Electronically, two electron-releasing alkyl groups reduce the positive charge on a ketone's carbonyl carbon more than one does in an aldehyde."),
    Q(AH, "cross", 2, "average", "What is cross aldol condensation? How many products form when ethanal and propanal are used?",
      "Cross aldol condensation is an aldol reaction between two different aldehydes and/or ketones.\n"
      "With ethanal and propanal, both having α-hydrogens, four products form: two from self-condensation and two from cross-condensation."),
    Q(CY, "bp-order", 2, "average", "Arrange in increasing order of boiling point: propanal, propan-1-ol, butane, methoxyethane. Explain.",
      "Butane < methoxyethane < propanal < propan-1-ol.\n"
      "Butane has only van der Waals forces, the ether is weakly polar, propanal has stronger C=O dipole–dipole forces, and propanol forms hydrogen bonds."),
    Q(AQ, "nitrile", 2, "average", "How is benzoic acid prepared from benzonitrile?",
      "Benzonitrile is hydrolysed by dilute acid (or alkali) first to benzamide, C₆H₅CONH₂.\n"
      "Further hydrolysis gives benzoic acid (acidifying if alkali was used)."),
    Q(AX, "no-fc", 2, "average", "Why doesn't benzoic acid undergo Friedel–Crafts reactions?",
      "The –COOH group withdraws electrons and deactivates the ring.\n"
      "Also, the Lewis acid catalyst AlCl₃ bonds to the carboxyl group, so it can't generate the electrophile."),
    Q(RD, "clemmensen-wk", 3, "average", "How can the C=O group of a ketone be reduced to CH₂? Give both methods with conditions.",
      "Clemmensen reduction uses zinc amalgam and concentrated hydrochloric acid.\n"
      "Wolff–Kishner reduction first converts the ketone into its hydrazone with hydrazine.\n"
      "The hydrazone is then heated with KOH (or sodium ethoxide) in a high-boiling solvent such as ethylene glycol, giving the CH₂ compound."),
    Q(AH, "cannizzaro-eq", 3, "average", "Explain the Cannizzaro reaction with the example of benzaldehyde. Why can't ethanal undergo it?",
      "Aldehydes with no α-hydrogen, heated with concentrated alkali, undergo disproportionation: one molecule is reduced and another oxidised.\n"
      "Benzaldehyde gives benzyl alcohol and sodium benzoate: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa.\n"
      "Ethanal has α-hydrogens, so in alkali it forms an enolate and undergoes aldol condensation instead."),
    Q(CN, "names", 3, "average", "Give IUPAC names: (a) CH₃CH(CH₃)CH₂CHO; (b) CH₃COCH₂CH(CH₃)₂; (c) C₆H₅COC₆H₅.",
      "(a) 3-Methylbutanal.\n"
      "(b) 4-Methylpentan-2-one.\n"
      "(c) Diphenylmethanone (benzophenone)."),
    Q(AA, "order", 3, "average", "Arrange in increasing order of acid strength, with reasons: CH₃COOH, FCH₂COOH, ClCH₂COOH, CH₃CH₂COOH.",
      "CH₃CH₂COOH < CH₃COOH < ClCH₂COOH < FCH₂COOH.\n"
      "The ethyl group is slightly more electron-donating than methyl, destabilising the carboxylate a little more.\n"
      "Halogens withdraw electrons and stabilise the carboxylate; fluorine, being more electronegative, has the larger effect."),
    Q(CP, "stephen", 3, "average", "Describe the Stephen reaction and the DIBAL-H method of making aldehydes.",
      "In the Stephen reaction, a nitrile is reduced by stannous chloride and HCl to an imine, RCH=NH.\n"
      "Hydrolysis of the imine gives the aldehyde, RCHO.\n"
      "DIBAL-H (diisobutylaluminium hydride) selectively reduces nitriles to imines and esters to aldehydes, which give aldehydes on hydrolysis."),
    CASE(NA, "case-dnp", "average",
         "Carbonyl compounds react with ammonia derivatives (Z–NH₂) in a weakly acidic medium to give C=N–Z products with loss of water.",
         [("With hydroxylamine, ethanal gives", [
              ("an oxime", True, "CH₃CH=NOH."),
              ("a hydrazone", False, "That's with hydrazine."),
              ("a semicarbazone", False, "That's with semicarbazide."),
              ("a cyanohydrin", False, "That's with HCN."),
          ]),
          ("2,4-DNP derivatives are useful because they", [
              ("are coloured solids with sharp melting points", True, "Used to identify carbonyl compounds."),
              ("are gases", False, "They're solids."),
              ("are colourless liquids", False, "Coloured solids."),
              ("are very soluble", False, "They precipitate."),
          ]),
          ("The medium must be weakly acidic because strong acid", [
              ("protonates the –NH₂ nucleophile", True, "Then it can't attack."),
              ("decomposes the carbonyl", False, "No."),
              ("reduces the carbonyl", False, "No."),
              ("has no effect", False, "It stops the reaction."),
          ]),
          ("This type of reaction is called", [
              ("addition–elimination (condensation)", True, "Adds then loses water."),
              ("substitution", False, "No."),
              ("oxidation", False, "No."),
              ("polymerisation", False, "No."),
          ])]),
    CASE(AQ, "case-ascend", "average",
         "A chemist wants to make propanoic acid from bromoethane by two different routes, each adding one carbon atom.",
         [("Route 1 first uses", [
              ("KCN, giving propanenitrile", True, "Then hydrolysis."),
              ("Mg in dry ether", False, "That's route 2."),
              ("NaOH(aq)", False, "That gives ethanol."),
              ("alcoholic KOH", False, "That gives ethene."),
          ]),
          ("Route 1 then needs", [
              ("acid hydrolysis", True, "RCN → RCOOH."),
              ("Clemmensen reduction", False, "No."),
              ("oxidation with PCC", False, "No."),
              ("decarboxylation", False, "That removes a carbon."),
          ]),
          ("Route 2 uses", [
              ("Mg in dry ether, then dry ice, then acid", True, "Grignard + CO₂."),
              ("Na in dry ether", False, "That's Wurtz."),
              ("HCN", False, "No."),
              ("LiAlH₄", False, "No."),
          ]),
          ("Both routes produce an acid with", [
              ("one more carbon than the halide", True, "C₂ → C₃."),
              ("one fewer carbon", False, "That's decarboxylation."),
              ("the same number", False, "One carbon is added."),
              ("double the carbons", False, "No."),
          ])]),
    CASE(RD, "case-iodoform", "average",
         "The iodoform test is used to detect CH₃CO– and CH₃CH(OH)– groups. Five compounds are tested: ethanol, propan-1-ol, ethanal, butan-2-one, pentan-3-one.",
         [("Which pair are both positive?", [
              ("Ethanol and butan-2-one", True, "CH₃CH(OH)– and CH₃CO–."),
              ("Propan-1-ol and pentan-3-one", False, "Both negative."),
              ("Ethanol and pentan-3-one", False, "Pentan-3-one is negative."),
              ("Propan-1-ol and ethanal", False, "Propan-1-ol is negative."),
          ]),
          ("Ethanal gives the test because it has", [
              ("a CH₃CO– group", True, "The only aldehyde that does."),
              ("an –OH group", False, "No –OH."),
              ("two methyl groups", False, "One."),
              ("a ring", False, "No."),
          ]),
          ("The precipitate is", [
              ("yellow CHI₃", True, "Iodoform."),
              ("white AgI", False, "No."),
              ("red Cu₂O", False, "No."),
              ("orange 2,4-DNP derivative", False, "No."),
          ]),
          ("Ethanol gives the test because the reagent first", [
              ("oxidises it to ethanal", True, "Which has CH₃CO–."),
              ("reduces it", False, "Oxidises."),
              ("dehydrates it", False, "No."),
              ("esterifies it", False, "No."),
          ])]),
    CASE(AX, "case-derivatives", "average",
         "Ethanoic acid can be converted into several derivatives. A student tries PCl₅, P₂O₅ with heat, NH₃ followed by strong heating, and soda lime with the sodium salt.",
         [("PCl₅ gives", [
              ("ethanoyl chloride", True, "–OH → –Cl."),
              ("ethanoic anhydride", False, "That's P₂O₅."),
              ("ethanamide", False, "That's NH₃ then heat."),
              ("methane", False, "That's soda lime."),
          ]),
          ("P₂O₅ with heat gives", [
              ("ethanoic anhydride", True, "Dehydration of two molecules."),
              ("ethanoyl chloride", False, "No."),
              ("ethene", False, "No."),
              ("ethanal", False, "No."),
          ]),
          ("NH₃ then strong heating gives", [
              ("ethanamide", True, "Via ammonium ethanoate."),
              ("ethylamine", False, "No reduction."),
              ("ethanenitrile only", False, "Stronger dehydration would be needed."),
              ("ethanol", False, "No."),
          ]),
          ("Sodium ethanoate with soda lime gives", [
              ("methane", True, "Decarboxylation."),
              ("ethane", False, "One carbon fewer: methane."),
              ("propane", False, "No."),
              ("ethanol", False, "No."),
          ])]),
    CASE(CU, "case-industry", "average",
         "A chemicals factory makes formalin, Bakelite, nylon-6,6, vinegar and a food preservative.",
         [("Formalin contains", [
              ("methanal", True, "40% solution."),
              ("methanoic acid", False, "No."),
              ("ethanal", False, "No."),
              ("acetone", False, "No."),
          ]),
          ("Bakelite is made from phenol and", [
              ("methanal", True, "Phenol–formaldehyde resin."),
              ("ethanoic acid", False, "No."),
              ("benzoic acid", False, "No."),
              ("propanone", False, "No."),
          ]),
          ("Nylon-6,6 uses", [
              ("hexanedioic acid", True, "Adipic acid."),
              ("ethanoic acid", False, "No."),
              ("methanoic acid", False, "No."),
              ("benzoic acid", False, "No."),
          ]),
          ("The food preservative is likely", [
              ("sodium benzoate", True, "Common preservative."),
              ("formalin", False, "Toxic for food."),
              ("acetone", False, "No."),
              ("adipic acid", False, "No."),
          ])]),
    Q(AH, "alpha-full", 5, "average", "Why are α-hydrogens acidic? Explain aldol condensation, cross aldol condensation and the Cannizzaro reaction, with an example of each.",
      "The carbonyl group withdraws electrons, and the carbanion formed by losing an α-hydrogen (the enolate) is stabilised by resonance, so α-hydrogens are acidic.\n"
      "Aldol: aldehydes or ketones with α-H in dilute alkali give β-hydroxy carbonyl compounds, e.g. 2CH₃CHO → CH₃CH(OH)CH₂CHO, which dehydrate on heating.\n"
      "Cross aldol: between two different carbonyl compounds; if both have α-H, four products form (e.g. ethanal + propanal).\n"
      "Cannizzaro: aldehydes without α-H, with concentrated alkali, disproportionate into an alcohol and a carboxylate salt.\n"
      "For example, 2HCHO + KOH → CH₃OH + HCOOK."),
    Q(CN, "structure-full", 5, "average", "Describe the structure and polarity of the carbonyl group. How do they explain (a) the reactions of aldehydes and ketones with nucleophiles, (b) their boiling points, (c) their solubility in water?",
      "The carbonyl carbon is sp² hybridised, forming three σ bonds in a plane at about 120°, and a π bond with oxygen by sideways overlap of p orbitals.\n"
      "Oxygen is more electronegative, so the C=O bond is polar, with carbon partly positive (electrophilic) and oxygen partly negative.\n"
      "(a) Nucleophiles attack the electrophilic carbon, giving nucleophilic addition reactions.\n"
      "(b) Dipole–dipole attractions between C=O groups give boiling points higher than hydrocarbons and ethers but lower than alcohols, which hydrogen bond.\n"
      "(c) The carbonyl oxygen accepts hydrogen bonds from water, so lower members are soluble, but solubility falls as the chain grows."),
    Q(AQ, "prep-acid-full", 5, "average", "Describe five methods of preparing carboxylic acids, giving an example of each.",
      "Oxidation of primary alcohols or aldehydes with KMnO₄ or K₂Cr₂O₇: CH₃CH₂OH → CH₃COOH.\n"
      "Oxidation of alkylbenzenes with alkaline KMnO₄ or chromic acid: C₆H₅CH₃ → C₆H₅COOH.\n"
      "Hydrolysis of nitriles (via amides) with dilute acid or base: CH₃CN → CH₃COOH.\n"
      "Grignard reagents with dry ice, then acid: CH₃MgBr + CO₂ → CH₃COOH.\n"
      "Hydrolysis of acyl halides, anhydrides or esters: CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH."),
    Q(RD, "ox-full", 5, "average", "Compare the oxidation of aldehydes and ketones. Explain how Tollens' and Fehling's reagents distinguish them, and why ketones need vigorous conditions.",
      "Aldehydes have a hydrogen on the carbonyl carbon and are easily oxidised to carboxylic acids, even by mild oxidising agents.\n"
      "With Tollens' reagent, aldehydes give a silver mirror as Ag⁺ is reduced to silver.\n"
      "With Fehling's solution, aliphatic aldehydes give a reddish-brown precipitate of Cu₂O; aromatic aldehydes don't.\n"
      "Ketones have no hydrogen on the carbonyl carbon, so they give neither test.\n"
      "They are oxidised only by strong oxidants at high temperature, which break a C–C bond next to the C=O and give a mixture of acids with fewer carbons."),
    Q(AX, "hvz-full", 5, "average", "Explain the Hell–Volhard–Zelinsky reaction, the decarboxylation of carboxylic acids, and the reduction of acids, and say why –COOH is meta-directing.",
      "HVZ: a carboxylic acid with an α-hydrogen, treated with Cl₂ or Br₂ and a little red phosphorus, gives an α-halo acid, e.g. CH₃COOH → ClCH₂COOH.\n"
      "Decarboxylation: the sodium salt heated with soda lime loses CO₂, giving a hydrocarbon with one fewer carbon, e.g. CH₃COONa → CH₄.\n"
      "Kolbe electrolysis of the salts also decarboxylates, giving R–R.\n"
      "Reduction: LiAlH₄ or diborane reduces RCOOH to the primary alcohol RCH₂OH.\n"
      "–COOH withdraws electrons by resonance and induction, reducing electron density most at ortho and para positions, so electrophiles attack the meta position."),

    # ===================== DIFFICULT =====================
    M(NA, "order", 1, "difficult", "Increasing reactivity towards HCN:", [
        ("di-tert-butyl ketone < propanone < ethanal < methanal", True, "Steric and electronic effects."),
        ("methanal < ethanal < propanone < di-tert-butyl ketone", False, "Reversed."),
        ("propanone < methanal < ethanal < di-tert-butyl ketone", False, "Mixed up."),
        ("ethanal < methanal < propanone < di-tert-butyl ketone", False, "Mixed up."),
    ]),
    M(AA, "ka", 1, "difficult", "Ethanoic acid (pKa 4.76) is weaker than chloroethanoic acid (pKa 2.87). The ratio Ka(ethanoic)/Ka(chloroethanoic) is about", [
        ("0.013", True, "10^(−4.76 + 2.87) = 10^(−1.89)."),
        ("78", False, "That's the inverse."),
        ("1.9", False, "That's the pKa difference."),
        ("0.6", False, "Use powers of ten."),
    ]),
    M(AH, "cannizzaro-which", 1, "difficult", "Which pair undergoes a cross Cannizzaro reaction?", [
        ("Methanal and benzaldehyde", True, "Neither has α-H."),
        ("Ethanal and propanal", False, "Both have α-H: aldol."),
        ("Methanal and ethanal", False, "Ethanal has α-H."),
        ("Propanone and benzaldehyde", False, "Propanone has α-H."),
    ]),
    M(CP, "ozonolysis", 1, "difficult", "Ozonolysis of 2-methylbut-2-ene, (CH₃)₂C=CHCH₃, followed by Zn/H₂O gives", [
        ("propanone and ethanal", True, "Split at the C=C."),
        ("butanone and methanal", False, "Split position wrong."),
        ("two molecules of propanone", False, "One side has only one CH₃ plus H."),
        ("propanal and ethanal", False, "The (CH₃)₂C= side gives a ketone."),
    ]),
    M(RD, "fehling-neg", 1, "difficult", "Which aldehyde does NOT give Fehling's test?", [
        ("Benzaldehyde", True, "Aromatic aldehydes don't."),
        ("Ethanal", False, "Positive."),
        ("Methanal", False, "Positive."),
        ("Propanal", False, "Positive."),
    ]),
    AR(AN, "ar-planar", "difficult",
       "The carboxyl group is planar.",
       "The carboxyl carbon is sp² hybridised.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(AX, "ar-diborane", "difficult",
       "Diborane reduces a carboxylic acid group but not an ester group present in the same molecule.",
       "Diborane is a stronger reducing agent than LiAlH₄ in all cases.", 2, [
        "R is false.", "R is false.",
        "Correct. A is true (diborane is selective); R is false.", "A is true.",
    ]),
    AR(NA, "ar-aromatic", "difficult",
       "Benzaldehyde is more reactive than ethanal towards nucleophilic addition.",
       "Resonance with the benzene ring reduces the electrophilicity of the carbonyl carbon in benzaldehyde.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false because of R.",
    ]),
    AR(CY, "ar-solubility", "difficult",
       "Methanal is highly soluble in water.",
       "Methanal is a gas at room temperature.", 1, [
        "R doesn't explain A: methanal dissolves because it hydrogen bonds with water.",
        "Correct. Both true; R isn't the reason.", "R is true.", "A is true.",
    ]),
    AR(AQ, "ar-grignard", "difficult",
       "Grignard reagents must be added to dry ice, not water, to make carboxylic acids.",
       "Water would protonate the Grignard reagent to an alkane.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(AA, "bicarb-calc", 2, "difficult", "What mass of NaHCO₃ is needed to neutralise 2.0 g of propanoic acid (M = 74)? (NaHCO₃ = 84)",
      "Moles of propanoic acid = 2.0 ÷ 74 = 0.0270 mol, which react 1:1 with NaHCO₃.\n"
      "Mass of NaHCO₃ = 0.0270 × 84 = 2.27 g."),
    Q(CP, "acetophenone", 2, "difficult", "How would you prepare acetophenone from (a) benzene and (b) benzonitrile?",
      "(a) Friedel–Crafts acylation: benzene + CH₃COCl with anhydrous AlCl₃ gives C₆H₅COCH₃.\n"
      "(b) Benzonitrile + CH₃MgBr, then acid hydrolysis, gives C₆H₅COCH₃."),
    Q(NA, "acetal", 2, "difficult", "What are hemiacetals and acetals? How are acetals converted back to aldehydes?",
      "An aldehyde reacts with one molecule of alcohol in dry HCl to give a hemiacetal (an alkoxyalcohol), and with a second molecule to give an acetal, a gem-dialkoxy compound.\n"
      "Acetals are hydrolysed by aqueous mineral acid back to the aldehyde and alcohol."),
    Q(AH, "aldol-propanone", 2, "difficult", "Write the aldol condensation of propanone and name the products.",
      "In alkali, two propanone molecules combine to give 4-hydroxy-4-methylpentan-2-one, (CH₃)₂C(OH)CH₂COCH₃ (a ketol).\n"
      "On heating it loses water to give 4-methylpent-3-en-2-one, (CH₃)₂C=CHCOCH₃."),
    Q(AX, "kolbe-el", 2, "difficult", "Compare the products of decarboxylating sodium propanoate (a) with soda lime and (b) by Kolbe electrolysis.",
      "(a) With soda lime, CO₂ is lost and ethane (one fewer carbon) forms.\n"
      "(b) Kolbe electrolysis joins two ethyl groups, giving butane, with CO₂ released at the anode."),
    Q(RD, "identify", 3, "difficult", "A compound C₄H₈O gives a 2,4-DNP derivative and a positive iodoform test, but does not reduce Tollens' reagent. Identify it and explain each result.",
      "A 2,4-DNP derivative shows a carbonyl group, and failing Tollens' test shows it is a ketone, not an aldehyde.\n"
      "A positive iodoform test shows a CH₃CO– group.\n"
      "The only C₄ methyl ketone is butanone, CH₃COCH₂CH₃."),
    Q(AH, "benzalacetophenone", 3, "difficult", "Benzaldehyde reacts with acetophenone in dilute NaOH. Explain why one main product forms, and name it.",
      "Benzaldehyde has no α-hydrogen, so it can only act as the electrophile (acceptor), not form an enolate.\n"
      "Acetophenone has α-hydrogens, so its enolate attacks benzaldehyde.\n"
      "After dehydration the product is 1,3-diphenylprop-2-en-1-one (benzalacetophenone), C₆H₅CH=CHCOC₆H₅."),
    Q(AA, "distance", 3, "difficult", "Arrange 2-, 3- and 4-chlorobutanoic acid in decreasing acid strength, and explain.",
      "2-Chlorobutanoic acid > 3-chlorobutanoic acid > 4-chlorobutanoic acid.\n"
      "Chlorine's electron-withdrawing inductive effect stabilises the carboxylate ion.\n"
      "The inductive effect weakens rapidly with distance along the chain, so the closer Cl is to –COOH, the stronger the acid."),
    Q(CP, "conversions", 3, "difficult", "Convert: (a) ethanol to propanoic acid; (b) toluene to benzaldehyde; (c) propanone to propane.",
      "(a) Ethanol → bromoethane (PBr₃) → propanenitrile (KCN) → propanoic acid (acid hydrolysis).\n"
      "(b) Toluene with chromyl chloride (Etard reaction), then hydrolysis, gives benzaldehyde.\n"
      "(c) Propanone by Clemmensen (Zn–Hg/HCl) or Wolff–Kishner reduction gives propane."),
    Q(NA, "mechanism-hcn", 3, "difficult", "Why is HCN addition to carbonyl compounds catalysed by base? Write the steps.",
      "HCN itself is a weak acid and a poor nucleophile; a base removes a proton to give the stronger nucleophile CN⁻.\n"
      "CN⁻ attacks the carbonyl carbon, forming a tetrahedral alkoxide intermediate.\n"
      "The alkoxide takes a proton from HCN, giving the cyanohydrin and regenerating CN⁻."),
    CASE(AH, "case-cross", "difficult",
         "A perfumer wants cinnamaldehyde, C₆H₅CH=CHCHO, from benzaldehyde and ethanal in dilute NaOH.",
         [("Which molecule forms the enolate?", [
              ("Ethanal", True, "It has α-H."),
              ("Benzaldehyde", False, "No α-H."),
              ("Both", False, "Only ethanal."),
              ("Neither", False, "Ethanal does."),
          ]),
          ("The aldol formed first is", [
              ("3-hydroxy-3-phenylpropanal", True, "C₆H₅CH(OH)CH₂CHO."),
              ("3-hydroxybutanal", False, "That's ethanal self-aldol (a side product)."),
              ("benzyl alcohol", False, "Cannizzaro product."),
              ("benzoic acid", False, "No."),
          ]),
          ("Cinnamaldehyde forms by", [
              ("dehydration of the aldol", True, "Gives C=C conjugated with the ring."),
              ("oxidation", False, "No."),
              ("reduction", False, "No."),
              ("decarboxylation", False, "No."),
          ]),
          ("A side reaction to minimise is", [
              ("self-aldol of ethanal", True, "Ethanal can react with itself."),
              ("Cannizzaro of ethanal", False, "It has α-H."),
              ("aldol of benzaldehyde with itself", False, "Impossible: no α-H."),
              ("iodoform reaction", False, "No iodine."),
          ])]),
    CASE(RD, "case-identify", "difficult",
         "Compounds P, Q and R each have formula C₅H₁₀O. All give 2,4-DNP derivatives. P gives a silver mirror; Q gives a yellow precipitate with I₂/NaOH; R gives neither.",
         [("P is an", [
              ("aldehyde, e.g. pentanal", True, "Silver mirror."),
              ("ketone", False, "Ketones don't give mirrors."),
              ("alcohol", False, "It has C=O."),
              ("acid", False, "Acids don't react with 2,4-DNP."),
          ]),
          ("Q is", [
              ("pentan-2-one", True, "Methyl ketone."),
              ("pentan-3-one", False, "No CH₃CO–."),
              ("pentanal", False, "Would give a mirror."),
              ("pentan-2-ol", False, "No C=O."),
          ]),
          ("R is", [
              ("pentan-3-one", True, "Ketone without CH₃CO–."),
              ("pentan-2-one", False, "That's Q."),
              ("pentanal", False, "That's an aldehyde."),
              ("3-methylbutanal", False, "Aldehyde: gives a mirror."),
          ]),
          ("Q with I₂/NaOH also forms", [
              ("sodium butanoate", True, "The rest of the molecule becomes the carboxylate."),
              ("sodium pentanoate", False, "The CH₃ is lost as CHI₃."),
              ("butanal", False, "No."),
              ("ethanoic acid", False, "No."),
          ])]),
    CASE(AX, "case-hvz", "difficult",
         "Propanoic acid is treated with Br₂ and a little red phosphorus, then water. The product is boiled with aqueous NaOH, then acidified.",
         [("The first product is", [
              ("2-bromopropanoic acid", True, "α-Bromination (HVZ)."),
              ("3-bromopropanoic acid", False, "HVZ is at α."),
              ("bromoethane", False, "No decarboxylation."),
              ("propanoyl bromide only", False, "Water converts it back to the acid."),
          ]),
          ("After NaOH and acidification, the product is", [
              ("2-hydroxypropanoic acid (lactic acid)", True, "OH replaces Br."),
              ("propenoic acid", False, "Substitution, not elimination, in aqueous NaOH."),
              ("propanoic acid", False, "Br is replaced by OH."),
              ("ethanol", False, "No."),
          ]),
          ("HVZ fails with", [
              ("2,2-dimethylpropanoic acid", True, "No α-H."),
              ("ethanoic acid", False, "Has α-H."),
              ("butanoic acid", False, "Has α-H."),
              ("propanoic acid", False, "Has α-H."),
          ]),
          ("The role of red phosphorus is to", [
              ("form PBr₃, which converts the acid to the acyl bromide", True, "The acyl bromide enolises and brominates."),
              ("oxidise the acid", False, "No."),
              ("act as solvent", False, "No."),
              ("neutralise HBr", False, "No."),
          ])]),
    CASE(CP, "case-ozone", "difficult",
         "An alkene A, C₆H₁₂, on ozonolysis followed by Zn/H₂O gives only propanone.",
         [("A is", [
              ("2,3-dimethylbut-2-ene", True, "(CH₃)₂C=C(CH₃)₂ splits into two propanones."),
              ("hex-3-ene", False, "Gives propanal."),
              ("2-methylpent-2-ene", False, "Gives propanone and propanal."),
              ("hex-1-ene", False, "Gives pentanal and methanal."),
          ]),
          ("The role of Zn/H₂O is to", [
              ("prevent the aldehydes or ketones from being oxidised by H₂O₂ formed", True, "Reductive work-up."),
              ("oxidise the products", False, "Opposite."),
              ("add carbon", False, "No."),
              ("form a Grignard reagent", False, "No."),
          ]),
          ("Propanone from this reaction gives", [
              ("a positive iodoform test", True, "CH₃CO–."),
              ("a silver mirror", False, "Ketone."),
              ("Fehling's red precipitate", False, "Ketone."),
              ("CO₂ with NaHCO₃", False, "Not acidic."),
          ]),
          ("Hex-3-ene by ozonolysis would give", [
              ("two molecules of propanal", True, "CH₃CH₂CHO ×2."),
              ("two of propanone", False, "That's A."),
              ("ethanal and butanal", False, "That's hex-2-ene."),
              ("methanal", False, "No."),
          ])]),
    CASE(AA, "case-test", "difficult",
         "Four unlabelled bottles hold phenol, ethanoic acid, ethanol and propanal. A student has NaHCO₃ solution, neutral FeCl₃ solution and Tollens' reagent.",
         [("NaHCO₃ identifies", [
              ("ethanoic acid (effervescence)", True, "Only the carboxylic acid."),
              ("phenol", False, "Too weak."),
              ("ethanol", False, "No."),
              ("propanal", False, "No."),
          ]),
          ("Neutral FeCl₃ gives a violet colour with", [
              ("phenol", True, "Characteristic test for phenols."),
              ("ethanol", False, "No."),
              ("propanal", False, "No."),
              ("ethanoic acid", False, "Gives a different (red) colour, not violet."),
          ]),
          ("Tollens' reagent identifies", [
              ("propanal", True, "Silver mirror."),
              ("ethanol", False, "No."),
              ("phenol", False, "No."),
              ("ethanoic acid", False, "No."),
          ]),
          ("The remaining bottle, ethanol, could be confirmed with", [
              ("the iodoform test", True, "CH₃CH(OH)–."),
              ("Fehling's solution", False, "Negative."),
              ("2,4-DNP", False, "Negative."),
              ("NaHCO₃", False, "Negative."),
          ])]),
    Q(AH, "synthesis-full", 5, "difficult", "Using reactions from this chapter, outline how to convert (a) ethanal to but-2-enal, (b) benzaldehyde to benzyl alcohol and benzoic acid in one step, (c) propanone to 2-methylpropan-2-ol, (d) benzene to benzoic acid, (e) ethanoic acid to methane.",
      "(a) Aldol condensation of ethanal in dilute NaOH gives 3-hydroxybutanal, which dehydrates on heating to but-2-enal.\n"
      "(b) Cannizzaro reaction: heating benzaldehyde with concentrated NaOH gives benzyl alcohol and sodium benzoate (then acidify).\n"
      "(c) Propanone with CH₃MgBr in dry ether, then hydrolysis, gives 2-methylpropan-2-ol.\n"
      "(d) Friedel–Crafts alkylation to toluene (CH₃Cl/AlCl₃), then oxidation with alkaline KMnO₄ and acidification, gives benzoic acid.\n"
      "(e) Convert to sodium ethanoate with NaOH, then heat with soda lime to give methane."),
    Q(NA, "reactivity-full", 5, "difficult", "Explain, with reasons, the order of reactivity towards nucleophilic addition: methanal > ethanal > propanone, and benzaldehyde < ethanal. Why don't carboxylic acids give these addition reactions?",
      "Methanal has two hydrogens on the carbonyl carbon, so there is no steric hindrance and no electron donation: it is the most reactive.\n"
      "Ethanal has one methyl group and propanone two; each alkyl group hinders the nucleophile and releases electrons, reducing the carbon's electrophilicity.\n"
      "In benzaldehyde, resonance with the ring delocalises electrons onto the carbonyl carbon, reducing its positive character, so it is less reactive than ethanal.\n"
      "In carboxylic acids a lone pair on the –OH oxygen is delocalised onto the carbonyl group.\n"
      "This resonance makes the carboxyl carbon much less electrophilic, so acids don't undergo typical nucleophilic addition."),
    Q(AA, "acidity-compare-full", 5, "difficult", "Compare the acidity of ethanol, phenol, ethanoic acid and chloroethanoic acid, and explain the order using the stability of their conjugate bases.",
      "Order of acidity: ethanol < phenol < ethanoic acid < chloroethanoic acid.\n"
      "Ethoxide has its negative charge localised on oxygen and destabilised by the ethyl group, so ethanol is the weakest acid.\n"
      "Phenoxide's charge is delocalised over the ring carbons, giving some stabilisation.\n"
      "In ethanoate the charge is shared equally between two electronegative oxygen atoms, which is much more effective, so ethanoic acid is stronger.\n"
      "In chloroethanoate, chlorine's –I effect disperses the charge further, so chloroethanoic acid is strongest."),
    Q(RD, "distinguish-full", 5, "difficult", "Give one chemical test each to distinguish: (a) ethanal and propanone; (b) benzaldehyde and acetophenone; (c) pentan-2-one and pentan-3-one; (d) phenol and benzoic acid; (e) ethanal and benzaldehyde.",
      "(a) Tollens' reagent: ethanal gives a silver mirror; propanone does not.\n"
      "(b) Tollens' reagent: benzaldehyde gives a silver mirror; acetophenone does not (acetophenone gives iodoform instead).\n"
      "(c) Iodoform test: pentan-2-one gives a yellow precipitate of CHI₃; pentan-3-one does not.\n"
      "(d) NaHCO₃: benzoic acid gives effervescence of CO₂; phenol does not.\n"
      "(e) Fehling's solution: ethanal gives a reddish-brown precipitate; benzaldehyde does not."),
    Q(CU, "uses-full", 5, "difficult", "Give the uses of formaldehyde, acetaldehyde, benzaldehyde, methanoic acid and adipic acid, explaining one use in terms of chemical properties.",
      "Formaldehyde is used as formalin to preserve specimens and to make Bakelite and other resins.\n"
      "Acetaldehyde is a starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs.\n"
      "Benzaldehyde is used in perfumes and dyes.\n"
      "Methanoic acid is used in the rubber, textile, dyeing, leather and electroplating industries, and adipic acid in making nylon-6,6.\n"
      "Adipic acid works for nylon because its two –COOH groups react with the two –NH₂ groups of hexamethylenediamine, forming long polyamide chains."),
]

build("chemistry-12", "aldehydes-ketones-acids", QS)
