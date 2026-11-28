"""Class 12 Chemistry, Chapter 10 Biomolecules: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/chemistry-12/biomolecules.py
The few numbers (base percentages, rotations, peptide counts) are checked in check() first."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build

CC, GL, FR, DI, PO, AM = "carbohydrate-classification", "glucose", "fructose", "disaccharides", "polysaccharides", "amino-acids"
PS, PD, EN, VI, NU, HO = "protein-structure", "protein-denaturation", "enzymes", "vitamins", "nucleic-acids", "hormones"


def check():
    assert 100 - 2 * 20 == 60 and 60 / 2 == 30          # A 20% -> G = C = 30%
    assert (100 - 2 * 35) / 2 == 15                     # G 35% -> A 15%
    assert (100 - 2 * 28) / 2 == 22                     # T 28% -> G 22%
    assert 52.5 - 92.4 < 0                              # invert sugar laevorotatory
    import math
    assert math.factorial(3) == 6                       # tripeptides from 3 different amino acids used once
    assert math.factorial(2) == 2                       # Gly-Ala and Ala-Gly


check()

QS = [
    # ===================== EASY =====================
    M(CC, "mono", 1, "easy", "Which is a monosaccharide?", [
        ("Fructose", True, "Can't be hydrolysed further."),
        ("Sucrose", False, "Disaccharide."),
        ("Starch", False, "Polysaccharide."),
        ("Maltose", False, "Disaccharide."),
    ]),
    M(VI, "scurvy", 1, "easy", "Deficiency of vitamin C causes", [
        ("scurvy", True, "Bleeding gums."),
        ("rickets", False, "Vitamin D."),
        ("beriberi", False, "Vitamin B₁."),
        ("night blindness", False, "Vitamin A."),
    ]),
    M(NU, "uracil", 1, "easy", "Which base is found in RNA but not in DNA?", [
        ("Uracil", True, "Replaces thymine."),
        ("Thymine", False, "DNA only."),
        ("Adenine", False, "In both."),
        ("Guanine", False, "In both."),
    ]),
    M(PS, "peptide", 1, "easy", "A peptide bond is", [
        ("–CO–NH–", True, "An amide link."),
        ("–O–", False, "That's a glycosidic (or ether) link."),
        ("–S–S–", False, "That's a disulphide link."),
        ("–COO–", False, "That's an ester link."),
    ]),
    M(HO, "insulin", 1, "easy", "Insulin is chemically a", [
        ("polypeptide", True, "51 amino acids."),
        ("steroid", False, "Oestrogen is a steroid."),
        ("carbohydrate", False, "No."),
        ("vitamin", False, "No."),
    ]),
    AR(DI, "ar-sucrose", "easy",
       "Sucrose is a non-reducing sugar.",
       "The glycosidic bond in sucrose joins C-1 of glucose and C-2 of fructose.", 0, [
        "Correct: both reducing groups are tied up.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(AM, "ar-zwitter", "easy",
       "Amino acids have high melting points.",
       "Amino acids exist as zwitterions with strong ionic attractions.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PD, "ar-primary", "easy",
       "Boiling an egg denatures its protein.",
       "Denaturation destroys the primary structure of a protein.", 2, [
        "R is false: the primary structure survives.", "R is false.",
        "Correct. A is true; R is false.", "A is true.",
    ]),
    AR(VI, "ar-vitc", "easy",
       "Vitamin C can be stored in the body for months.",
       "Vitamin C is water-soluble and is excreted in urine.", 3, [
        "A is false.", "A is false.", "A is false, R is true.",
        "Correct. A is false, because of R.",
    ]),
    AR(EN, "ar-enzyme", "easy",
       "Enzymes are needed only in small quantities.",
       "Almost all enzymes are globular proteins.", 1, [
        "R doesn't explain A: small amounts suffice because enzymes are catalysts, regenerated each cycle.",
        "Correct. Both true, unrelated.", "R is true.", "A is true.",
    ]),
    Q(CC, "reducing", 2, "easy", "What are reducing sugars? Give one example of a reducing and one of a non-reducing sugar.",
      "Reducing sugars are carbohydrates that reduce Fehling's solution and Tollens' reagent; all monosaccharides and sugars with a free anomeric carbon are reducing.\n"
      "Maltose (or glucose) is a reducing sugar, while sucrose is non-reducing."),
    Q(GL, "pentaacetate", 2, "easy", "What does the formation of glucose pentaacetate show? What does the reaction of glucose with HI show?",
      "Acetylation of glucose with acetic anhydride gives a pentaacetate, showing five –OH groups on different carbons.\n"
      "Prolonged heating with HI gives n-hexane, showing the six carbons are in a straight chain."),
    Q(NU, "nucleotide", 2, "easy", "Distinguish between a nucleoside and a nucleotide.",
      "A nucleoside is a base attached to the 1′ position of a pentose sugar.\n"
      "A nucleotide is a nucleoside linked to phosphoric acid at the 5′ position of the sugar."),
    Q(AM, "essential", 2, "easy", "What are essential amino acids? Give two examples.",
      "Essential amino acids cannot be synthesised by the body and must be obtained from the diet.\n"
      "Examples are valine and lysine (also leucine, phenylalanine, tryptophan)."),
    Q(HO, "hormones-def", 2, "easy", "What are hormones? Give one example of a steroid hormone.",
      "Hormones are intercellular messengers produced by endocrine glands and released directly into the blood.\n"
      "Oestrogen (or testosterone) is a steroid hormone."),
    Q(PO, "starch", 3, "easy", "Name the two components of starch and give two differences between them.",
      "Starch contains amylose and amylopectin.\n"
      "Amylose is water-soluble and forms 15–20% of starch, while amylopectin is insoluble and forms 80–85%.\n"
      "Amylose is an unbranched chain with C1–C4 links; amylopectin is branched, with C1–C4 links and C1–C6 links at branches."),
    Q(VI, "classify", 3, "easy", "Classify vitamins on the basis of solubility, with examples, and explain why water-soluble vitamins must be taken regularly.",
      "Fat-soluble vitamins, A, D, E and K, dissolve in fats and oils and are stored in the liver and adipose tissue.\n"
      "Water-soluble vitamins are the B group and vitamin C.\n"
      "They are excreted in urine and cannot be stored (except B₁₂), so they must be supplied regularly in the diet."),
    Q(PS, "fib-glob", 3, "easy", "Distinguish between fibrous and globular proteins, with an example of each.",
      "In fibrous proteins the polypeptide chains run parallel, held by hydrogen and disulphide bonds, forming fibres.\n"
      "Fibrous proteins are generally insoluble in water, e.g. keratin in hair and wool.\n"
      "In globular proteins the chains coil into a spherical shape and are usually water-soluble, e.g. insulin or albumin."),
    Q(DI, "three", 3, "easy", "Name the monosaccharides obtained on hydrolysis of sucrose, maltose and lactose.",
      "Sucrose gives glucose and fructose.\n"
      "Maltose gives two molecules of glucose.\n"
      "Lactose gives galactose and glucose."),
    Q(EN, "enzymes", 3, "easy", "What are enzymes? Give two characteristics and one example.",
      "Enzymes are biological catalysts; almost all are globular proteins.\n"
      "They are highly specific to particular reactions or substrates, and are needed only in small amounts because they lower the activation energy and are regenerated.\n"
      "For example, maltase hydrolyses maltose into glucose."),
    CASE(VI, "case-diet", "easy",
         "A school health camp in a village finds several children with bowed legs, some adults with bleeding gums, and a few people who cannot see well in dim light.",
         [("Bowed legs in children suggest deficiency of", [
              ("vitamin D", True, "Rickets."),
              ("vitamin A", False, "Eyes."),
              ("vitamin C", False, "Scurvy."),
              ("vitamin K", False, "Clotting."),
          ]),
          ("Bleeding gums suggest deficiency of", [
              ("vitamin C", True, "Scurvy."),
              ("vitamin B₁", False, "Beriberi."),
              ("vitamin E", False, "No."),
              ("vitamin D", False, "No."),
          ]),
          ("Poor vision in dim light suggests deficiency of", [
              ("vitamin A", True, "Night blindness."),
              ("vitamin B₁₂", False, "Anaemia."),
              ("vitamin K", False, "No."),
              ("vitamin C", False, "No."),
          ]),
          ("A good source for the first deficiency, besides food, is", [
              ("exposure to sunlight", True, "Vitamin D forms in the skin."),
              ("citrus fruit", False, "That's vitamin C."),
              ("carrots", False, "Vitamin A."),
              ("green leafy vegetables", False, "Vitamin K."),
          ])]),
    CASE(NU, "case-dna", "easy",
         "Watson and Crick proposed that DNA is a double helix of two complementary strands held together by hydrogen bonds between bases.",
         [("Adenine pairs with", [
              ("thymine", True, "A–T."),
              ("guanine", False, "G pairs with C."),
              ("cytosine", False, "No."),
              ("uracil", False, "That's in RNA."),
          ]),
          ("The sugar in DNA is", [
              ("2-deoxyribose", True, "β-D-2-deoxyribose."),
              ("ribose", False, "RNA."),
              ("glucose", False, "No."),
              ("fructose", False, "No."),
          ]),
          ("Nucleotides are linked by", [
              ("phosphodiester bonds", True, "Between 5′ and 3′ carbons."),
              ("peptide bonds", False, "Proteins."),
              ("glycosidic bonds only", False, "No."),
              ("disulphide bonds", False, "No."),
          ]),
          ("If one strand is ATGC, the other is", [
              ("TACG", True, "Complementary."),
              ("ATGC", False, "Same strand."),
              ("UACG", False, "DNA has T."),
              ("GCAT", False, "Pair each base."),
          ])]),
    CASE(GL, "case-structure", "easy",
         "Glucose was studied by several reactions: with HI it gave n-hexane; with hydroxylamine an oxime; with bromine water gluconic acid; with acetic anhydride a pentaacetate.",
         [("n-Hexane shows", [
              ("a straight chain of six carbons", True, "No branching."),
              ("five –OH groups", False, "That's the pentaacetate."),
              ("an aldehyde", False, "That's bromine water."),
              ("a ring", False, "No."),
          ]),
          ("The oxime shows", [
              ("a carbonyl group", True, "C=O reacts with NH₂OH."),
              ("an amino group", False, "No."),
              ("a carboxyl group", False, "No."),
              ("a ring", False, "No."),
          ]),
          ("Gluconic acid shows the carbonyl is", [
              ("an aldehyde", True, "Mild oxidation of –CHO."),
              ("a ketone", False, "Ketones aren't oxidised by bromine water."),
              ("an ester", False, "No."),
              ("an acid", False, "It becomes one."),
          ]),
          ("The pentaacetate shows", [
              ("five –OH groups", True, "Each acetylated."),
              ("five carbons", False, "Six carbons."),
              ("five C=O groups", False, "No."),
              ("a five-membered ring", False, "No."),
          ])]),
    CASE(PD, "case-milk", "easy",
         "Milk left out on a warm day turns sour and forms solid curds. Boiled egg white turns opaque and solid.",
         [("Both changes are examples of", [
              ("denaturation of proteins", True, "Structure unfolds."),
              ("hydrolysis to amino acids", False, "Peptide bonds survive."),
              ("fermentation to ethanol", False, "No."),
              ("polymerisation", False, "No."),
          ]),
          ("Milk curdles because", [
              ("bacteria make lactic acid, changing the pH", True, "pH change denatures."),
              ("it is boiled", False, "No boiling."),
              ("sugar crystallises", False, "No."),
              ("vitamins break down", False, "No."),
          ]),
          ("During denaturation, which structure remains intact?", [
              ("primary", True, "The sequence."),
              ("secondary", False, "Destroyed."),
              ("tertiary", False, "Destroyed."),
              ("none", False, "Primary survives."),
          ]),
          ("The bonds mainly disturbed are", [
              ("hydrogen bonds", True, "They hold the folded shape."),
              ("peptide bonds", False, "Those survive."),
              ("covalent C–C bonds", False, "No."),
              ("ionic bonds in salts", False, "No."),
          ])]),
    CASE(HO, "case-glucose", "easy",
         "After lunch, a student's blood glucose rises, and within an hour it returns to normal. Before dinner it does not fall too low.",
         [("The hormone that lowers blood glucose is", [
              ("insulin", True, "Released when glucose rises."),
              ("glucagon", False, "Raises it."),
              ("thyroxine", False, "Metabolism."),
              ("adrenaline", False, "Stimuli response."),
          ]),
          ("The hormone that raises blood glucose is", [
              ("glucagon", True, "Opposes insulin."),
              ("insulin", False, "Lowers it."),
              ("oestrogen", False, "Sex hormone."),
              ("thyroxine", False, "No."),
          ]),
          ("Hormones reach their targets through", [
              ("the bloodstream", True, "Endocrine glands release them into blood."),
              ("nerves", False, "That's nervous signalling."),
              ("the gut", False, "No."),
              ("the lungs", False, "No."),
          ]),
          ("Insulin is a", [
              ("polypeptide", True, "51 amino acids."),
              ("steroid", False, "No."),
              ("amino acid derivative", False, "That's adrenaline."),
              ("vitamin", False, "No."),
          ])]),
    Q(GL, "glucose-full", 5, "easy", "Give evidence for the open-chain structure of glucose, and explain why a cyclic structure was proposed.",
      "Heating with HI gives n-hexane, so the six carbons form a straight chain; oxime and cyanohydrin formation show a carbonyl group.\n"
      "Bromine water oxidises glucose to gluconic acid, showing the carbonyl is an aldehyde.\n"
      "A pentaacetate shows five –OH groups, and nitric acid gives saccharic acid, showing a primary alcohol group.\n"
      "However, glucose gives no Schiff's test or bisulphite product, and its pentaacetate does not react with hydroxylamine, so there is no free –CHO.\n"
      "It also exists as α and β forms, explained by a six-membered pyranose ring formed by the C-5 –OH adding to the –CHO."),
    Q(PS, "levels-full", 5, "easy", "Describe the primary, secondary, tertiary and quaternary structures of proteins, naming the bonds or forces involved.",
      "Primary structure is the sequence of amino acids, joined by peptide bonds, in each polypeptide chain.\n"
      "Secondary structure is the shape of the backbone: the α-helix or β-pleated sheet, held by hydrogen bonds between C=O and N–H groups.\n"
      "Tertiary structure is the overall folding of the chain into a fibrous or globular shape.\n"
      "It is held by hydrogen bonds, disulphide links, van der Waals forces and electrostatic attractions.\n"
      "Quaternary structure is the arrangement of two or more polypeptide chains (subunits), as in haemoglobin."),
    Q(NU, "dna-rna-full", 5, "easy", "Describe the composition and structure of DNA, and give three differences between DNA and RNA.",
      "Nucleic acids hydrolyse to a pentose sugar, phosphoric acid and nitrogenous bases; nucleotides are joined by phosphodiester links between 5′ and 3′ carbons.\n"
      "DNA is a double helix: two strands held by hydrogen bonds between complementary bases, A with T and C with G.\n"
      "DNA contains 2-deoxyribose, while RNA contains ribose.\n"
      "DNA contains thymine, while RNA contains uracil instead.\n"
      "DNA is double-stranded and controls heredity, while RNA is single-stranded and is involved in protein synthesis (m-RNA, r-RNA, t-RNA)."),
    Q(VI, "vitamin-table", 5, "easy", "Give one source and one deficiency disease for vitamins A, B₁, C, D and K.",
      "Vitamin A: fish liver oil or carrots; night blindness or xerophthalmia.\n"
      "Vitamin B₁ (thiamine): yeast, milk, cereals; beriberi.\n"
      "Vitamin C: citrus fruits, amla; scurvy.\n"
      "Vitamin D: sunlight, fish, egg yolk; rickets in children, osteomalacia in adults.\n"
      "Vitamin K: green leafy vegetables; increased blood clotting time."),
    Q(CC, "classify-full", 5, "easy", "Define carbohydrates. Classify them on the basis of hydrolysis, with examples, and explain what aldoses, ketoses and reducing sugars are.",
      "Carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that give these on hydrolysis.\n"
      "Monosaccharides can't be hydrolysed further (glucose, fructose); oligosaccharides give 2–10 units (sucrose, maltose).\n"
      "Polysaccharides give many units (starch, cellulose, glycogen).\n"
      "An aldose contains an aldehyde group (glucose, an aldohexose) and a ketose a ketone group (fructose, a ketohexose).\n"
      "Reducing sugars reduce Fehling's and Tollens' reagents; all monosaccharides, maltose and lactose are reducing, but sucrose is not."),

    # ===================== AVERAGE =====================
    M(DI, "lactose", 1, "average", "Lactose on hydrolysis gives", [
        ("galactose and glucose", True, "Milk sugar."),
        ("glucose and fructose", False, "Sucrose."),
        ("two glucose", False, "Maltose."),
        ("fructose and galactose", False, "No."),
    ]),
    M(PO, "cellulose", 1, "average", "Cellulose is made of", [
        ("β-D-glucose units joined C1–C4", True, "Straight chain."),
        ("α-D-glucose units joined C1–C4", False, "Amylose."),
        ("fructose units", False, "No."),
        ("α-D-glucose with C1–C6 branches", False, "Amylopectin/glycogen."),
    ]),
    M(FR, "ring", 1, "average", "Fructose forms a", [
        ("five-membered furanose ring", True, "C-5 OH to C-2."),
        ("six-membered pyranose ring", False, "That's glucose."),
        ("four-membered ring", False, "No."),
        ("no ring", False, "It cyclises."),
    ]),
    M(NU, "percent", 1, "average", "A DNA sample has 20% adenine. Its guanine content is", [
        ("30%", True, "A = T = 20%; G = C = 30%."),
        ("20%", False, "That's thymine."),
        ("60%", False, "That's G + C."),
        ("40%", False, "That's A + T."),
    ]),
    M(GL, "anomers", 1, "average", "α- and β-D-glucose differ in configuration at", [
        ("C-1", True, "The anomeric carbon."),
        ("C-5", False, "That decides D/L."),
        ("C-2", False, "No."),
        ("C-6", False, "Not asymmetric."),
    ]),
    AR(PO, "ar-glycogen", "average",
       "Glycogen is called animal starch.",
       "Glycogen has a structure similar to amylopectin and is the storage carbohydrate of animals.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(GL, "ar-dl", "average",
       "Glucose is D-(+)-glucose.",
       "Glucose is an aldohexose.", 1, [
        "R doesn't explain A: D refers to configuration at C-5, + to rotation.",
        "Correct. Both true, unrelated.", "R is true.", "A is true.",
    ]),
    AR(NU, "ar-rna", "average",
       "RNA contains uracil in place of thymine.",
       "RNA is double-stranded like DNA.", 2, [
        "R is false: RNA is single-stranded.", "R is false.",
        "Correct. A is true; R is false.", "A is true.",
    ]),
    AR(AM, "ar-glycine", "average",
       "Glycine is optically active.",
       "Glycine is an α-amino acid.", 3, [
        "A is false: glycine has no chiral carbon.", "A is false.", "A is false, R is true.",
        "Correct. A is false (R = H), though R is true.",
    ]),
    AR(EN, "ar-specific", "average",
       "A denatured enzyme loses its activity.",
       "Enzyme action depends on the precise shape of its active site.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(DI, "invert", 2, "average", "Why is the hydrolysis of sucrose called inversion? Name the product.",
      "Sucrose is dextrorotatory, but its hydrolysis gives glucose (+52.5°) and fructose (–92.4°), whose mixture is laevorotatory.\n"
      "The sign of rotation is inverted, so the product is called invert sugar."),
    Q(GL, "schiff", 2, "average", "Give two facts that the open-chain structure of glucose cannot explain.",
      "Glucose does not give Schiff's test or form a bisulphite addition product, even though it has an aldehyde group.\n"
      "Glucose pentaacetate does not react with hydroxylamine, and glucose exists in two crystalline forms, α and β."),
    Q(AM, "amphoteric", 2, "average", "Why are amino acids amphoteric?",
      "In solution they exist as zwitterions, ⁺H₃N–CHR–COO⁻.\n"
      "The –NH₃⁺ group can donate a proton to a base and the –COO⁻ group can accept a proton from an acid."),
    Q(HO, "thyroxine", 2, "average", "What is thyroxine? What happens if the diet lacks iodine?",
      "Thyroxine is a hormone made in the thyroid gland; it is an iodinated derivative of the amino acid tyrosine.\n"
      "If the diet lacks iodine, too little thyroxine is made and the thyroid gland enlarges (goitre); iodised salt prevents this."),
    Q(PD, "egg-water", 2, "average", "Why does egg white become solid on boiling, and can it be reversed by cooling?",
      "Heat breaks the hydrogen bonds holding the albumin in its native shape, so the protein unfolds and coagulates (denaturation).\n"
      "The original folding is not restored on cooling, so the change is irreversible."),
    Q(PO, "compare", 3, "average", "Compare starch, cellulose and glycogen in terms of glucose units, linkage and function.",
      "Starch is a polymer of α-D-glucose (C1–C4 links, with C1–C6 branches in amylopectin) and is the storage carbohydrate of plants.\n"
      "Cellulose is a straight-chain polymer of β-D-glucose with C1–C4 links and is the structural material of plant cell walls.\n"
      "Glycogen is a highly branched polymer of α-D-glucose, like amylopectin, and is the storage carbohydrate of animals."),
    Q(NU, "functions", 3, "average", "State three functions of nucleic acids and three uses of DNA fingerprinting.",
      "DNA is the chemical basis of heredity and stores genetic information.\n"
      "DNA replicates itself during cell division, and nucleic acids direct protein synthesis (made by RNA using DNA's message).\n"
      "DNA fingerprinting is used to identify criminals, to settle paternity, and to identify bodies after accidents."),
    Q(PS, "helix-sheet", 3, "average", "Describe the α-helix and β-pleated sheet structures.",
      "Both are secondary structures arising from regular folding of the polypeptide backbone.\n"
      "In the α-helix, the chain twists into a right-handed coil held by hydrogen bonds between the –NH of one amino acid and the C=O of a nearby turn.\n"
      "In the β-pleated sheet, chains are stretched out side by side and held by intermolecular hydrogen bonds, like the pleats of a curtain."),
    Q(FR, "compare", 3, "average", "Compare glucose and fructose.",
      "Both have the formula C₆H₁₂O₆, but glucose is an aldohexose (–CHO at C-1) and fructose a ketohexose (C=O at C-2).\n"
      "Glucose forms a six-membered pyranose ring and fructose a five-membered furanose ring.\n"
      "Glucose is dextrorotatory, D-(+), while fructose is laevorotatory, D-(–)."),
    Q(EN, "mechanism", 3, "average", "How do enzymes speed up reactions, and why are they specific?",
      "Enzymes provide an alternative pathway with a lower activation energy, so reactions proceed rapidly at body temperature.\n"
      "They are not used up, so small amounts are enough.\n"
      "Each enzyme's substrate must fit its active site, which depends on the enzyme's precise folded shape, so enzymes act only on particular substrates."),
    CASE(PS, "case-peptide", "average",
         "Glycine (Gly) and alanine (Ala) react to form dipeptides. Insulin is a protein of 51 amino acids with two polypeptide chains.",
         [("The link formed between two amino acids is", [
              ("a peptide (amide) bond", True, "–CO–NH–."),
              ("a glycosidic bond", False, "Sugars."),
              ("an ester bond", False, "No."),
              ("a hydrogen bond", False, "That's weaker."),
          ]),
          ("The by-product of forming a peptide bond is", [
              ("water", True, "Condensation."),
              ("ammonia", False, "No."),
              ("CO₂", False, "No."),
              ("HCl", False, "No."),
          ]),
          ("How many different dipeptides can be made using one Gly and one Ala?", [
              ("2", True, "Gly–Ala and Ala–Gly."),
              ("1", False, "Order matters."),
              ("4", False, "That includes Gly–Gly and Ala–Ala."),
              ("3", False, "Two."),
          ]),
          ("Insulin's two chains together form its", [
              ("quaternary structure", True, "Arrangement of subunits."),
              ("primary structure", False, "That's sequence."),
              ("secondary structure", False, "That's helix/sheet."),
              ("denatured form", False, "No."),
          ])]),
    CASE(DI, "case-sugars", "average",
         "Three sugars, X, Y and Z, are tested. X reduces Fehling's solution and hydrolyses to two glucose units. Y does not reduce Fehling's solution but its hydrolysis products do. Z, from milk, reduces Fehling's solution.",
         [("X is", [
              ("maltose", True, "Two glucose; reducing."),
              ("sucrose", False, "Non-reducing."),
              ("lactose", False, "Galactose + glucose."),
              ("starch", False, "Many units."),
          ]),
          ("Y is", [
              ("sucrose", True, "Non-reducing; hydrolysis gives reducing glucose and fructose."),
              ("maltose", False, "Reducing."),
              ("glucose", False, "Reducing."),
              ("lactose", False, "Reducing."),
          ]),
          ("Z is", [
              ("lactose", True, "Milk sugar."),
              ("maltose", False, "Malt."),
              ("sucrose", False, "Cane sugar."),
              ("fructose", False, "Fruit sugar."),
          ]),
          ("Y is non-reducing because", [
              ("both anomeric carbons are in the glycosidic bond", True, "C-1 of glucose to C-2 of fructose."),
              ("it has no oxygen", False, "No."),
              ("it is a polysaccharide", False, "Disaccharide."),
              ("it is not sweet", False, "It's very sweet."),
          ])]),
    CASE(AM, "case-amino", "average",
         "An α-amino acid has the formula H₂N–CH(R)–COOH. In water it exists mainly as a dipolar ion.",
         [("The dipolar ion is called a", [
              ("zwitterion", True, "⁺H₃N–CHR–COO⁻."),
              ("carbocation", False, "No."),
              ("free radical", False, "No."),
              ("anion", False, "Neutral overall."),
          ]),
          ("Amino acids are", [
              ("amphoteric", True, "React with acids and bases."),
              ("only acidic", False, "No."),
              ("only basic", False, "No."),
              ("neutral and unreactive", False, "No."),
          ]),
          ("Amino acids with an extra –COOH in R are", [
              ("acidic", True, "e.g. aspartic acid."),
              ("basic", False, "That's extra –NH₂."),
              ("neutral", False, "No."),
              ("non-protein", False, "No."),
          ]),
          ("Essential amino acids are those which", [
              ("must be obtained from the diet", True, "The body can't make them."),
              ("the body makes in excess", False, "No."),
              ("are optically inactive", False, "No."),
              ("contain sulphur", False, "Not the definition."),
          ])]),
    CASE(EN, "case-maltase", "average",
         "Maltase hydrolyses maltose to glucose at 37 °C. If the enzyme solution is first boiled, no glucose forms. Maltase has no effect on sucrose.",
         [("Maltase acts as a", [
              ("catalyst", True, "Biocatalyst."),
              ("reactant", False, "Not used up."),
              ("product", False, "No."),
              ("inhibitor", False, "No."),
          ]),
          ("Boiling stops it because", [
              ("the enzyme is denatured", True, "Shape lost."),
              ("maltose evaporates", False, "No."),
              ("glucose is destroyed", False, "No."),
              ("the reaction becomes endothermic", False, "No."),
          ]),
          ("No action on sucrose shows enzymes are", [
              ("specific", True, "Shape of active site."),
              ("slow", False, "No."),
              ("non-specific", False, "Opposite."),
              ("carbohydrates", False, "Proteins."),
          ]),
          ("Enzymes speed up reactions by", [
              ("lowering the activation energy", True, "Alternative pathway."),
              ("raising temperature", False, "No."),
              ("shifting equilibrium", False, "No."),
              ("adding energy", False, "No."),
          ])]),
    CASE(HO, "case-types", "average",
         "Hormones fall into chemical classes. Consider: oestrogen, insulin, adrenaline (epinephrine), thyroxine, glucagon.",
         [("A steroid hormone among these is", [
              ("oestrogen", True, "Steroid."),
              ("insulin", False, "Polypeptide."),
              ("adrenaline", False, "Amino acid derivative."),
              ("thyroxine", False, "Amino acid derivative."),
          ]),
          ("Two polypeptide hormones are", [
              ("insulin and glucagon", True, "Both peptides."),
              ("oestrogen and thyroxine", False, "No."),
              ("adrenaline and thyroxine", False, "Amino acid derivatives."),
              ("oestrogen and insulin", False, "Oestrogen is a steroid."),
          ]),
          ("Adrenaline helps the body", [
              ("respond to external stimuli", True, "Fight-or-flight."),
              ("store glycogen", False, "No."),
              ("digest proteins", False, "No."),
              ("make vitamins", False, "No."),
          ]),
          ("Thyroxine contains", [
              ("iodine", True, "Iodinated tyrosine."),
              ("iron", False, "No."),
              ("sulphur only", False, "No."),
              ("no nitrogen", False, "It has nitrogen."),
          ])]),
    Q(DI, "disacch-full", 5, "average", "Describe the structures of sucrose, maltose and lactose, saying whether each is reducing. Explain invert sugar.",
      "Sucrose is α-D-glucose joined to β-D-fructose between C-1 of glucose and C-2 of fructose; both reducing groups are used, so it is non-reducing.\n"
      "Maltose is two α-D-glucose units joined C-1 to C-4; C-1 of the second unit is free, so it is reducing.\n"
      "Lactose is β-D-galactose joined C-1 to C-4 of β-D-glucose; it is reducing.\n"
      "Sucrose is dextrorotatory, but its hydrolysis gives glucose (+52.5°) and fructose (–92.4°).\n"
      "The mixture is laevorotatory, so the sign of rotation is inverted and it is called invert sugar."),
    Q(PD, "denature-full", 5, "average", "Explain native proteins and denaturation, which structures are affected, two examples, and why enzymes lose activity when denatured.",
      "A native protein is a protein in its biological system with its unique 3-D structure and biological activity.\n"
      "Physical or chemical changes such as heat or a change in pH disturb its hydrogen bonds, so globules unfold and helices uncoil: this is denaturation.\n"
      "Secondary and tertiary structures are destroyed, but the primary structure remains intact.\n"
      "Examples are coagulation of egg white on boiling and curdling of milk by lactic acid.\n"
      "Enzymes are globular proteins whose activity depends on the exact shape of the active site, which is lost on denaturation."),
    Q(AM, "amino-full", 5, "average", "Explain the structure and classification of amino acids, the zwitterion, essential amino acids and optical activity.",
      "α-Amino acids have an amino and a carboxyl group on the same carbon, H₂N–CH(R)–COOH.\n"
      "They are neutral, acidic or basic according to the numbers of amino and carboxyl groups.\n"
      "In water they exist as zwitterions, ⁺H₃N–CHR–COO⁻, so they are amphoteric, salt-like, high-melting and water-soluble.\n"
      "Essential amino acids cannot be made by the body and must be in the diet, e.g. valine and lysine.\n"
      "All naturally occurring α-amino acids except glycine are optically active, and most have the L-configuration."),
    Q(HO, "hormones-full", 5, "average", "Classify hormones by chemical nature with examples and explain the functions of insulin, glucagon, adrenaline and thyroxine.",
      "Some hormones are steroids (oestrogens, androgens), some polypeptides (insulin, endorphins) and some amino acid derivatives (epinephrine, thyroxine).\n"
      "Insulin is released when blood glucose rises and lowers it.\n"
      "Glucagon tends to increase blood glucose; together the two keep it within narrow limits.\n"
      "Adrenaline (epinephrine) and norepinephrine mediate responses to external stimuli.\n"
      "Thyroxine, an iodinated derivative of tyrosine, controls metabolism; too little causes hypothyroidism, and iodine shortage causes goitre."),
    Q(PO, "poly-full", 5, "average", "Describe the structure and functions of starch (both components), cellulose and glycogen.",
      "Amylose, 15–20% of starch, is a water-soluble unbranched chain of 200–1000 α-D-glucose units joined by C1–C4 links.\n"
      "Amylopectin, 80–85% of starch, is insoluble and branched, with C1–C4 links in chains and C1–C6 links at branches.\n"
      "Starch is the main storage carbohydrate of plants and our main dietary carbohydrate.\n"
      "Cellulose is a straight-chain polymer of β-D-glucose with C1–C4 links, forming plant cell walls.\n"
      "Glycogen, the storage carbohydrate of animals, is like amylopectin but more highly branched, and is found in liver, muscles and brain."),

    # ===================== DIFFICULT =====================
    M(NU, "thymine", 1, "difficult", "A DNA sample has 28% thymine. Its guanine content is", [
        ("22%", True, "A = T = 28%; G = C = (100 − 56)/2."),
        ("28%", False, "That's adenine."),
        ("44%", False, "That's G + C."),
        ("72%", False, "Too large."),
    ]),
    M(GL, "saccharic", 1, "difficult", "Oxidation of glucose with nitric acid gives saccharic acid. This shows glucose contains", [
        ("a primary alcohol group (–CH₂OH)", True, "Oxidised to the second –COOH."),
        ("a ketone group", False, "No."),
        ("a carboxyl group", False, "It's formed."),
        ("a ring", False, "No."),
    ]),
    M(PS, "tripeptides", 1, "difficult", "How many tripeptides (sequences) can be made from glycine, alanine and valine, each used exactly once?", [
        ("6", True, "3! orderings."),
        ("3", False, "Order matters."),
        ("27", False, "That allows repeats."),
        ("9", False, "No."),
    ]),
    M(CC, "rhamnose", 1, "difficult", "Rhamnose (C₆H₁₂O₅) is a carbohydrate though it does not fit Cx(H₂O)y. This shows that", [
        ("carbohydrates are defined by structure, not by the general formula", True, "Polyhydroxy carbonyl compounds."),
        ("rhamnose is not a carbohydrate", False, "It is."),
        ("all compounds with C, H, O are carbohydrates", False, "No."),
        ("the formula is exact for all sugars", False, "It isn't."),
    ]),
    M(VI, "b12", 1, "difficult", "Which water-soluble vitamin can be stored in the body?", [
        ("B₁₂", True, "The exception."),
        ("C", False, "Excreted."),
        ("B₁", False, "Excreted."),
        ("B₆", False, "Excreted."),
    ]),
    AR(GL, "ar-anomers", "difficult",
       "α-D-Glucose and β-D-glucose are anomers.",
       "They differ in configuration at the anomeric carbon, C-1.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    AR(PS, "ar-helix", "difficult",
       "The α-helix is stabilised by hydrogen bonds.",
       "Peptide bonds hold successive turns of the α-helix together.", 2, [
        "R is false: hydrogen bonds hold the turns.", "R is false.",
        "Correct. A is true; R is false.", "A is true.",
    ]),
    AR(FR, "ar-fructose", "difficult",
       "Fructose does not reduce Tollens' reagent because it is a ketose.",
       "Fructose has a keto group at C-2.", 3, [
        "A is false: fructose does reduce Tollens' reagent.", "A is false.", "A is false, R is true.",
        "Correct. A is false (all monosaccharides are reducing), though R is true.",
    ]),
    AR(NU, "ar-replication", "difficult",
       "DNA can replicate itself during cell division.",
       "DNA contains the sugar 2-deoxyribose.", 1, [
        "R doesn't explain A: replication depends on complementary base pairing.",
        "Correct. Both true; R isn't the reason.", "R is true.", "A is true.",
    ]),
    AR(PO, "ar-digest", "difficult",
       "Humans cannot digest cellulose.",
       "Human enzymes cannot hydrolyse the β-glycosidic links in cellulose.", 0, [
        "Correct.", "R explains A.", "R is true.", "A is true.",
    ]),
    Q(GL, "cyclic", 2, "difficult", "How does the cyclic structure of glucose explain the existence of α and β forms?",
      "The –OH at C-5 adds to the –CHO at C-1, forming a six-membered ring and making C-1 a new asymmetric (anomeric) carbon.\n"
      "The –OH on C-1 can point either way, giving two anomers, α (m.p. 419 K) and β (m.p. 423 K)."),
    Q(NU, "base-percent", 2, "difficult", "A double-stranded DNA contains 35% guanine. Calculate the percentage of each other base.",
      "Since G pairs with C, cytosine is also 35%, so G + C = 70%.\n"
      "A + T = 30%, and since A pairs with T, adenine and thymine are 15% each."),
    Q(EN, "naming", 2, "difficult", "An enzyme hydrolyses lactose. Suggest a name, and explain why it doesn't act on maltose.",
      "By the -ase convention it is called lactase.\n"
      "Enzymes are specific: lactose fits its active site, but maltose, with a different structure, does not."),
    Q(AM, "chiral", 2, "difficult", "Why are all common α-amino acids except glycine optically active?",
      "In an α-amino acid H₂N–CH(R)–COOH, the α-carbon carries H, NH₂, COOH and R, four different groups, so it is chiral.\n"
      "In glycine R is H, so the α-carbon has two H atoms and is not chiral."),
    Q(PD, "hydrolysis", 2, "difficult", "Distinguish between denaturation and hydrolysis of a protein.",
      "Denaturation disturbs hydrogen bonds, destroying secondary and tertiary structure but leaving the peptide bonds and primary structure intact.\n"
      "Hydrolysis breaks the peptide bonds themselves, giving free amino acids."),
    Q(CC, "fructose-reducing", 3, "difficult", "Fructose is a ketose, yet it reduces Fehling's and Tollens' reagents. Explain, and say why sucrose does not.",
      "All monosaccharides are reducing sugars; in the alkaline reagents fructose is converted into forms that can be oxidised, so it reduces them.\n"
      "In sucrose, C-1 of glucose and C-2 of fructose, the reducing centres of both units, are joined in the glycosidic bond.\n"
      "With no free reducing group, sucrose cannot reduce Fehling's or Tollens' reagent."),
    Q(PS, "sickle", 3, "difficult", "Why can a change in just one amino acid change a protein's function, as in sickle-cell anaemia?",
      "The primary structure, the amino acid sequence, decides how the chain coils and folds.\n"
      "A different side chain changes the hydrogen bonds, ionic attractions and other interactions that create the secondary and tertiary structure.\n"
      "So the protein's shape, and hence its function, can change, as when abnormal haemoglobin distorts red blood cells."),
    Q(NU, "dinucleotide", 3, "difficult", "Explain how nucleotides are joined to form a nucleic acid chain, and what the primary and secondary structures of DNA are.",
      "A nucleotide is a base attached at the 1′ carbon of a pentose with phosphate at the 5′ carbon.\n"
      "Nucleotides are joined by phosphodiester links between the 5′ carbon of one sugar and the 3′ carbon of the next, giving a sugar–phosphate backbone.\n"
      "The sequence of nucleotides is the primary structure; the double helix of two complementary strands held by base-pair hydrogen bonds is the secondary structure."),
    Q(VI, "excess", 3, "difficult", "Why should vitamin pills not be taken without medical advice? Which vitamins are most risky in excess, and why?",
      "Excess vitamins are also harmful, so supplements should be taken only when needed.\n"
      "The fat-soluble vitamins (A, D, E, K) are most risky.\n"
      "They are stored in the liver and fat tissue rather than excreted, so excess can build up to harmful levels."),
    Q(HO, "goitre", 3, "difficult", "Explain the link between iodine in the diet, thyroxine and goitre, and how this is prevented.",
      "Thyroxine is an iodinated derivative of tyrosine made in the thyroid gland, so iodine is needed to make it.\n"
      "With too little iodine, too little thyroxine is made (hypothyroidism) and the thyroid gland enlarges, a condition called goitre.\n"
      "It is prevented by adding sodium iodide to table salt (iodised salt)."),
    CASE(GL, "case-cyclic", "difficult",
         "Glucose has an aldehyde group according to its reactions with HCN and bromine water, but it does not give Schiff's test, its pentaacetate doesn't react with hydroxylamine, and it crystallises in two forms: α (m.p. 419 K) and β (m.p. 423 K).",
         [("These puzzles are explained by", [
              ("a cyclic hemiacetal structure", True, "Six-membered ring."),
              ("glucose being a ketone", False, "It's an aldose."),
              ("glucose being a polymer", False, "No."),
              ("impurities", False, "No."),
          ]),
          ("The ring forms by addition of the –OH at", [
              ("C-5 to the –CHO at C-1", True, "Pyranose."),
              ("C-4 to C-1", False, "That would be five-membered."),
              ("C-6 to C-1", False, "No."),
              ("C-2 to C-1", False, "No."),
          ]),
          ("The ring is called", [
              ("pyranose", True, "Like pyran, six-membered."),
              ("furanose", False, "Five-membered."),
              ("benzene", False, "No."),
              ("lactone", False, "No."),
          ]),
          ("The α and β forms are", [
              ("anomers differing at C-1", True, "Anomeric carbon."),
              ("enantiomers", False, "Not mirror images."),
              ("structural isomers", False, "Same connectivity."),
              ("identical", False, "Different m.p."),
          ])]),
    CASE(NU, "case-forensic", "difficult",
         "A crime-scene hair is analysed. Its DNA is found to have 22% cytosine. Its base sequence is compared with suspects' DNA.",
         [("The guanine content is", [
              ("22%", True, "G = C."),
              ("28%", False, "That's adenine."),
              ("44%", False, "G + C."),
              ("56%", False, "A + T."),
          ]),
          ("The adenine content is", [
              ("28%", True, "(100 − 44)/2."),
              ("22%", False, "That's C."),
              ("56%", False, "A + T."),
              ("44%", False, "No."),
          ]),
          ("DNA identifies a person because", [
              ("the base sequence is unique to each person and the same in all cells", True, "DNA fingerprinting."),
              ("everyone has the same DNA", False, "No."),
              ("DNA changes with age", False, "No."),
              ("hair has no DNA", False, "Hair roots have DNA."),
          ]),
          ("DNA fingerprinting can also be used to", [
              ("determine paternity", True, "Comparing parent and child."),
              ("cure scurvy", False, "No."),
              ("measure blood sugar", False, "No."),
              ("make insulin", False, "No."),
          ])]),
    CASE(PD, "case-cooking", "difficult",
         "A cook boils eggs, makes paneer by adding lemon juice to hot milk, and notices that raw egg white is soluble while cooked egg white is not.",
         [("Paneer forms because", [
              ("acid (citric) changes the pH and denatures milk proteins", True, "Plus heat."),
              ("lemon adds protein", False, "No."),
              ("milk sugar crystallises", False, "No."),
              ("fat hydrolyses", False, "No."),
          ]),
          ("Cooked egg white is insoluble because", [
              ("unfolded protein chains have coagulated", True, "Denaturation."),
              ("it lost all its amino acids", False, "Sequence intact."),
              ("it became a carbohydrate", False, "No."),
              ("it evaporated", False, "No."),
          ]),
          ("In denatured egg white, the peptide bonds are", [
              ("intact", True, "Primary structure survives."),
              ("all broken", False, "That's hydrolysis."),
              ("converted to ester bonds", False, "No."),
              ("doubled", False, "No."),
          ]),
          ("Albumin in egg white is a", [
              ("globular protein", True, "Soluble, spherical."),
              ("fibrous protein", False, "Keratin is fibrous."),
              ("polysaccharide", False, "No."),
              ("vitamin", False, "No."),
          ])]),
    CASE(PO, "case-ruminant", "difficult",
         "Cows can live on grass, which is mostly cellulose, while humans get energy from rice and wheat, which are mostly starch.",
         [("The key structural difference between starch and cellulose is", [
              ("α-glucose links in starch, β-glucose links in cellulose", True, "Different stereochemistry at C-1."),
              ("starch contains fructose", False, "Only glucose."),
              ("cellulose contains galactose", False, "Only glucose."),
              ("starch is a protein", False, "No."),
          ]),
          ("Cows can digest cellulose because", [
              ("microbes in their gut make enzymes that hydrolyse β-links", True, "Cellulases."),
              ("cows make insulin", False, "No."),
              ("grass contains starch only", False, "No."),
              ("cows chew more", False, "Chewing alone doesn't hydrolyse it."),
          ]),
          ("The insoluble component of starch that is branched is", [
              ("amylopectin", True, "C1–C6 branches."),
              ("amylose", False, "Unbranched, soluble."),
              ("cellulose", False, "Not part of starch."),
              ("glycogen", False, "Animal store."),
          ]),
          ("Humans store excess glucose as", [
              ("glycogen in liver and muscle", True, "Animal starch."),
              ("cellulose", False, "No."),
              ("amylose", False, "Plant."),
              ("sucrose", False, "No."),
          ])]),
    CASE(EN, "case-lactose", "difficult",
         "Some adults feel unwell after drinking milk because they make little lactase. Yoghurt, in which bacteria have broken down much of the lactose, causes fewer problems.",
         [("Lactase hydrolyses lactose into", [
              ("galactose and glucose", True, "Its two units."),
              ("glucose and fructose", False, "That's sucrose."),
              ("two glucose", False, "That's maltose."),
              ("amino acids", False, "No."),
          ]),
          ("Lactase is an example of enzyme", [
              ("specificity", True, "Acts on lactose."),
              ("denaturation", False, "No."),
              ("vitamin action", False, "No."),
              ("hormone action", False, "No."),
          ]),
          ("Lactase, like most enzymes, is a", [
              ("globular protein", True, "Almost all enzymes are."),
              ("carbohydrate", False, "No."),
              ("nucleic acid", False, "No."),
              ("steroid", False, "No."),
          ]),
          ("Enzymes catalyse reactions by", [
              ("lowering the activation energy", True, "Alternative pathway."),
              ("raising the temperature", False, "No."),
              ("being consumed", False, "Regenerated."),
              ("changing ΔG", False, "No."),
          ])]),
    Q(GL, "prep-structure-full", 5, "difficult", "Describe two methods of preparing glucose and explain the configuration D-(+)-glucose and its cyclic structure.",
      "Glucose is made by boiling sucrose with dilute HCl or H₂SO₄ in alcoholic solution, giving glucose and fructose.\n"
      "Commercially, starch is boiled with dilute H₂SO₄ at 393 K under 2–3 atm, giving glucose.\n"
      "'D' means the –OH on C-5 lies on the right in the Fischer projection, relating it to D-(+)-glyceraldehyde; '(+)' means it is dextrorotatory.\n"
      "In the cyclic form the C-5 –OH adds to the C-1 aldehyde, giving a six-membered pyranose ring.\n"
      "C-1 becomes the anomeric carbon, giving α- and β-D-glucopyranose, which differ only at C-1."),
    Q(NU, "full-compare", 5, "difficult", "Compare DNA and RNA under sugar, bases, strands, types and functions, and explain why DNA's strands are complementary.",
      "DNA contains β-D-2-deoxyribose, while RNA contains β-D-ribose.\n"
      "DNA has the bases A, G, C and T; RNA has A, G, C and U.\n"
      "DNA is a double helix, while RNA is single-stranded and occurs as m-RNA, r-RNA and t-RNA.\n"
      "DNA stores genetic information and replicates; RNA carries out protein synthesis using DNA's message.\n"
      "DNA's strands are complementary because hydrogen bonds form only between specific pairs, A with T and C with G."),
    Q(PS, "protein-full", 5, "difficult", "Explain how amino acids form proteins and how a protein's shape is built up and held, and what happens to it on denaturation.",
      "Amino acids join by peptide bonds (–CO–NH–), formed with loss of water, into polypeptide chains; the sequence is the primary structure.\n"
      "The backbone coils into an α-helix or forms a β-pleated sheet, held by hydrogen bonds (secondary structure).\n"
      "The chain folds further into a 3-D shape held by hydrogen bonds, disulphide links, van der Waals and electrostatic forces (tertiary structure).\n"
      "Several chains may pack together as subunits (quaternary structure).\n"
      "On denaturation by heat or pH change, hydrogen bonds break, secondary and tertiary structures are lost and activity disappears, but the primary structure remains."),
    Q(CC, "carb-tests-full", 5, "difficult", "Using tests and structure, explain how to show that (a) glucose is reducing, (b) sucrose is not, (c) maltose is, (d) starch is a polymer of glucose, and (e) cellulose differs from starch.",
      "(a) Glucose reduces Tollens' reagent (silver mirror) and Fehling's solution (red precipitate), since it has a free aldehyde group in equilibrium with its ring.\n"
      "(b) Sucrose gives neither test, because both anomeric carbons are in its C1–C2 glycosidic bond; after acid hydrolysis the products do give the tests.\n"
      "(c) Maltose gives both tests because C-1 of its second glucose unit is free.\n"
      "(d) Boiling starch with dilute acid gives only glucose, showing it is a glucose polymer.\n"
      "(e) Cellulose also gives only glucose on hydrolysis, but its units are β-linked in straight chains, while starch is α-linked (and branched in amylopectin)."),
    Q(HO, "messenger-full", 5, "difficult", "Explain how hormones act as chemical messengers and compare them with vitamins and enzymes.",
      "Hormones are produced by endocrine glands and released directly into the blood, which carries them to target cells where they act.\n"
      "They regulate body activities, e.g. insulin and glucagon keep blood glucose within narrow limits.\n"
      "Vitamins are organic compounds obtained mainly from the diet in small amounts; the body can't make most of them.\n"
      "Enzymes are catalysts, mostly globular proteins, that speed up specific reactions by lowering activation energy.\n"
      "Hormones are made in the body and act as signals, enzymes act as catalysts, and vitamins act as essential dietary factors."),
]

build("chemistry-12", "biomolecules", QS)
