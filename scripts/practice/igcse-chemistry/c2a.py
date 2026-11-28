"""IGCSE Chemistry Unit 2, sections 2.1–2.3: practice bank. Run: python3 scripts/practice/igcse-chemistry/c2a.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-chemistry"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, scene, panels, build
from dotcross import atom

ECM, AS, EC, IS = "elements-compounds-mixtures", "atomic-structure", "electron-configuration", "isotopes"
P, D = "practical", "diagram"
SYM = {1: "H", 2: "He", 3: "Li", 4: "Be", 5: "B", 6: "C", 7: "N", 8: "O", 9: "F", 10: "Ne", 11: "Na", 12: "Mg", 13: "Al", 14: "Si", 15: "P", 16: "S", 17: "Cl", 18: "Ar", 19: "K", 20: "Ca"}


def conf(e):
    out = []
    for cap in (2, 8, 8, 2):
        if e <= 0: break
        out.append(min(cap, e)); e -= cap
    return out


def cs(e): return ",".join(map(str, conf(e)))


def m(topic, name, level, q, right, wrongs, ext=False, form=None, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], ext=ext, form=form, figure=figure)


def box(alt, singles=(), pairs=(), r=7):
    """A particle box: singles = (x, y, fill); pairs = (x, y, fill1, fill2) drawn as two touching circles."""
    items = [{"poly": [(0, 0), (110, 0), (110, 90), (0, 90)], "closed": True}]
    for x, y, f in singles: items.append({"circle": [x, y, r], "fill": f})
    for x, y, f1, f2 in pairs:
        items.append({"circle": [x - r, y, r], "fill": f1}); items.append({"circle": [x + r, y, r], "fill": f2})
    return scene(alt, 110, 90, items)


PTS = [(20, 18), (60, 14), (92, 30), (30, 50), (75, 55), (20, 78), (58, 80), (92, 74)]
EL_ATOMS = box("a", singles=[(x, y, "solid") for x, y in PTS])
EL_MOLS = box("b", pairs=[(x, y, "soft", "soft") for x, y in PTS[:6]])
COMPOUND = box("c", pairs=[(x, y, "solid", "soft") for x, y in PTS[:6]])
MIXTURE = box("d", singles=[(x, y, "solid") for x, y in PTS[:4]], pairs=[(x, y, "soft", "soft") for x, y in PTS[4:7]])
BOXES = panels("Four boxes of particles. (a) single filled circles only. (b) pairs of identical open circles joined together. "
               "(c) pairs made of one filled and one open circle joined together. (d) some single filled circles and some pairs of open circles.",
               EL_ATOMS, EL_MOLS, COMPOUND, MIXTURE)

QS = [
# ============================== 2.1 ==============================
m(ECM, "element", "easy", r"Which of these is an element?", ("Iron", "Yes. Only one type of atom."), [("Water", "Water is a compound."), ("Air", "Air is a mixture."), ("Salt", "Salt is a compound.")]),
m(ECM, "compound", "easy", r"What is a compound?", ("Two or more different elements chemically bonded together", "Yes."), [("Two or more substances mixed but not bonded", "That's a mixture."), ("A substance made of one type of atom", "That's an element."), ("Any liquid", "State doesn't decide this.")]),
m(ECM, "separate", "easy", r"Which can be separated by a physical method such as filtration?", ("A mixture of sand and water", "Yes. Mixtures can be separated physically."), [("Water", "A compound needs a chemical reaction."), ("Carbon dioxide", "A compound needs a chemical reaction."), ("Copper", "An element can't be separated.")]),
m(ECM, "ratio", "easy", r"Which is always true of a compound?", ("Its elements are in a fixed ratio", "Yes."), [("Its parts keep their own properties", "That's a mixture."), ("It contains only one type of atom", "That's an element."), ("It can be separated with a magnet", "Compounds need a chemical reaction.")]),
W(ECM, "def-element", "definition", 1, "easy", r"State what is meant by an element.", "A substance made of only one type of atom."),
W(ECM, "short-air", "short", 2, "easy", r"Air contains nitrogen, oxygen and carbon dioxide. Explain why air is a mixture.", "It contains different substances that are not chemically bonded together.\nThe proportions of the gases can vary (and each gas keeps its own properties)."),
W(ECM, "desc-iron-sulfur", "descriptive", 3, "easy", r"Describe the differences between a mixture of iron and sulfur and the compound iron sulfide.", "In the mixture, iron and sulfur are not chemically bonded; in iron sulfide they are chemically bonded.\nThe mixture can be separated with a magnet; iron sulfide cannot (it needs a chemical reaction).\nThe mixture has the properties of iron and sulfur; iron sulfide has new properties (and a fixed ratio)."),
m(ECM, "x-magnet", "easy", r"A student wants to separate iron filings from a mixture of iron and sulfur. Which method is best?", ("Use a magnet", "Yes. Iron is magnetic; sulfur isn't."), [("Heat the mixture", "That would make iron sulfide."), ("Add water and boil", "That doesn't separate them."), ("Burn the mixture", "That causes a reaction.")], form=P),
m(ECM, "d-mixture", "easy", r"Which diagram shows a mixture?", ("(d)", "Yes. Two different substances, not bonded together."), [("(a)", "Only one type of atom: an element."), ("(b)", "Only one substance (molecules of an element)."), ("(c)", "Only one substance, a compound.")], figure=BOXES, form=D),
ST(ECM, "st-water", "easy", r"Hydrogen is a gas that burns. Oxygen is a gas that helps things burn. Water, H₂O, is a liquid that puts out fires.", [
  ("mcq", r"Which is water?", [("A compound", True, "Yes."), ("An element", False, "It has two elements."), ("A mixture", False, "The atoms are bonded in a fixed ratio."), ("An atom", False, "It's a substance made of molecules.")]),
  (r"State the ratio of hydrogen atoms to oxygen atoms in water.", 1, "The ratio is 2 hydrogen atoms : 1 oxygen atom."),
  (r"Explain why water's properties are different from those of hydrogen and oxygen.", 2, "The hydrogen and oxygen atoms are chemically bonded.\nA compound has different properties from the elements it is made from."),
]),
m(ECM, "o2", "average", r"Why is oxygen gas, O₂, an element and not a compound?", ("It contains only oxygen atoms", "Yes."), [("It is a gas", "State doesn't decide."), ("Its molecules have two atoms", "Both atoms are the same element."), ("It is in the air", "Air is a mixture, but O₂ is an element.")]),
m(ECM, "properties", "average", r"Salt water is a mixture. Which statement is true?", ("The salt and water keep their own properties", "Yes."), [("It has a fixed composition", "The amount of salt can vary."), ("It can't be separated", "Evaporation separates it."), ("Salt and water are chemically bonded", "They aren't.")]),
m(ECM, "sea", "average", r"How could pure water be obtained from sea water?", ("Distillation", "Yes. A physical method, because sea water is a mixture."), [("A chemical reaction", "It's a mixture, so physical methods work."), ("Using a magnet", "Nothing magnetic here."), ("Filtering", "Dissolved salt passes through filter paper.")]),
m(ECM, "co", "average", r"Carbon monoxide, CO, and carbon dioxide, CO₂, contain the same elements. Why are they different compounds?", ("The elements are in different fixed ratios", "Yes."), [("One is a mixture", "Both are compounds."), ("They contain different elements", "Both contain C and O."), ("They are the same compound", "Different ratios, different compounds.")]),
W(ECM, "def-mixture", "definition", 1, "average", r"State what is meant by a mixture.", "Two or more substances that are not chemically bonded together."),
W(ECM, "short-separate", "short", 2, "average", r"Explain why a compound cannot be separated into its elements by filtering or distillation.", "The elements in a compound are chemically bonded together.\nOnly a chemical reaction can break these bonds; physical methods only separate substances that are not bonded."),
W(ECM, "desc-classify", "descriptive", 3, "average", r"Classify each substance as an element, a compound or a mixture, and give a reason for each: copper; carbon dioxide; air.", "Copper is an element, because it contains only one type of atom.\nCarbon dioxide is a compound, because carbon and oxygen are chemically bonded in a fixed ratio.\nAir is a mixture, because it contains several substances that are not chemically bonded."),
W(ECM, "prac-show", "practical", 3, "average", r"Describe how a student could show that a grey powder is a mixture of iron and sulfur, not iron sulfide.", "Hold a magnet near (or over) the powder.\nIf iron filings are attracted and pulled out, leaving yellow sulfur, it is a mixture.\nIron sulfide would not be attracted in this way (the elements are bonded)."),
m(ECM, "d-compound", "average", r"Which diagram shows a compound?", ("(c)", "Yes. Each particle contains two different atoms bonded together."), [("(a)", "That's an element (single atoms)."), ("(b)", "That's an element (identical atoms bonded)."), ("(d)", "That's a mixture.")], figure=BOXES, form=D),
ST(ECM, "st-air", "average", r"Dry air is about 78% nitrogen, 21% oxygen and 1% other gases.", [
  (r"State whether air is an element, a compound or a mixture.", 1, "A mixture."),
  (r"Nitrogen exists as N₂ molecules. Explain why nitrogen is an element.", 1, "Each molecule contains only nitrogen atoms (one type of atom)."),
  (r"Give two reasons why air is not a compound.", 2, "The gases are not chemically bonded together.\nThe composition can vary (it doesn't have a fixed ratio)."),
]),
m(ECM, "brass", "difficult", r"Brass is made by melting copper and zinc together. Its composition can vary from about 55% to 95% copper. What is brass?", ("A mixture (an alloy)", "Yes. Variable composition, no chemical bonding."), [("A compound", "Compounds have a fixed composition."), ("An element", "It contains two elements."), ("A molecule", "It isn't one fixed substance.")]),
m(ECM, "fixed", "difficult", r"Which observation best shows that a substance is a compound rather than a mixture?", ("It always contains its elements in the same proportion by mass", "Yes. Fixed composition."), [("It is a solid", "Mixtures can be solid too."), ("It is colourless", "Colour doesn't decide."), ("It dissolves in water", "Mixtures can dissolve too.")]),
m(ECM, "heat", "difficult", r"When iron and sulfur are heated, they glow and form iron sulfide. What does this show?", ("A chemical reaction has happened, forming a compound", "Yes."), [("A mixture has been made", "The mixture existed before heating."), ("Iron has melted", "It's a reaction."), ("Sulfur has evaporated", "A new substance forms.")]),
m(ECM, "molecule-compound", "difficult", r"Which pair are both compounds?", ("CO₂ and NaCl", "Yes. Each contains two different elements bonded."), [("O₂ and N₂", "Both are elements."), ("H₂ and H₂O", "H₂ is an element."), ("Air and water", "Air is a mixture.")]),
W(ECM, "def-chemically", "definition", 1, "difficult", r"Explain what is meant by the phrase 'chemically bonded' when describing a compound.", "The atoms of the different elements are joined by chemical bonds, so they can only be separated by a chemical reaction."),
W(ECM, "short-props", "short", 2, "difficult", r"Sodium is a reactive metal and chlorine is a toxic gas, but sodium chloride is safe to eat. Explain this.", "In sodium chloride the sodium and chlorine are chemically bonded in a compound.\nA compound has completely different properties from its elements."),
W(ECM, "desc-tests", "descriptive", 3, "difficult", r"Explain three ways in which the properties of a mixture differ from those of a compound.", "A mixture's parts keep their own properties; a compound has new properties.\nA mixture has variable composition; a compound has a fixed ratio of elements.\nA mixture can be separated by physical methods; a compound needs a chemical reaction."),
W(ECM, "prac-pure", "practical", 2, "difficult", r"A student is given a white solid and told it may be a mixture of two substances. Suggest a practical way to test whether it is a single pure substance.", "Heat it and measure its melting point.\nA pure substance melts at a single, sharp temperature; a mixture melts over a range."),
m(ECM, "d-elements", "difficult", r"Which two diagrams show elements?", ("(a) and (b)", "Yes. Each contains only one type of atom."), [("(b) and (c)", "(c) has two different atoms: a compound."), ("(c) and (d)", "(c) is a compound and (d) is a mixture."), ("(a) and (d)", "(d) contains two substances.")], figure=BOXES, form=D),
ST(ECM, "st-classify", "difficult", r"A student has four samples: copper wire, distilled water, sea water and oxygen gas.", [
  ("grid", r"Tick (✓) one box in each row to classify each sample.", ["Element", "Compound", "Mixture"], [("Copper wire", 0), ("Distilled water", 1), ("Sea water", 2), ("Oxygen gas", 0)],
   "Copper and oxygen contain one type of atom (elements); distilled water is H₂O (a compound); sea water is water with dissolved salts (a mixture)."),
  (r"Explain how the student could obtain pure water from the sea water.", 2, "Distil the sea water: boil it so water evaporates.\nCondense the steam and collect the pure water; the salts are left behind."),
  (r"Explain why distilled water is a compound but sea water is a mixture.", 2, "Distilled water contains only H₂O, with hydrogen and oxygen chemically bonded in a fixed ratio.\nSea water contains water and dissolved salts that are not chemically bonded and can vary in amount."),
]),
# ============================== 2.2 atomic structure ==============================
m(AS, "charge-p", "easy", r"What is the relative charge of a proton?", ("+1", "Yes."), [("−1", "That's an electron."), ("0", "That's a neutron."), ("+2", "It's +1.")]),
m(AS, "where", "easy", r"Where are the protons and neutrons in an atom?", ("In the nucleus", "Yes."), [("In shells around the nucleus", "That's where electrons are."), ("Spread evenly through the atom", "They are in the tiny nucleus."), ("Outside the atom", "They're in the nucleus.")]),
m(AS, "mass-e", "easy", r"What is the relative mass of an electron?", ("About 1/1840", "Yes. Almost nothing."), [("1", "That's a proton or neutron."), ("0, exactly", "It has a tiny mass."), ("2", "It's about 1/1840.")]),
m(AS, "neutral", "easy", r"Why does an atom have no overall charge?", ("It has equal numbers of protons and electrons", "Yes."), [("It has equal numbers of protons and neutrons", "Neutrons have no charge."), ("Its neutrons cancel the protons", "Electrons cancel the protons."), ("Its electrons have no charge", "Electrons are −1.")]),
m(EC, "shell1", "easy", r"How many electrons can the first shell hold?", ("2", "Yes."), [("8", "That's the second (and third) shell for elements 1–20."), ("1", "It holds 2."), ("18", "It holds 2.")]),
m(EC, "config-na", "easy", r"What is the electronic configuration of sodium (proton number 11)?", ("2,8,1", "Yes."), [("2,9", "The second shell holds 8."), ("8,2,1", "Fill from the inside: 2 first."), ("2,8,2", "That's 12 electrons: magnesium.")]),
m(EC, "group-from", "easy", r"An element has 5 electrons in its outer shell. Which group is it in?", ("Group V", "Yes."), [("Group II", "Group = outer electrons."), ("Period 5", "Outer electrons give the group, not the period."), ("Group VIII", "Group VIII has full shells.")]),
m(EC, "noble", "easy", r"Which describes the noble gases in Group VIII?", ("They have a full outer shell of electrons", "Yes."), [("They have one outer electron", "That's Group I."), ("They have no electrons", "They have electrons, in full shells."), ("They have 7 outer electrons", "That's Group VII.")]),
W(AS, "def-proton-number", "definition", 1, "easy", r"Define proton number (atomic number).", "The number of protons in the nucleus of an atom."),
W(AS, "def-mass-number", "definition", 1, "easy", r"Define mass number (nucleon number).", "The total number of protons and neutrons in the nucleus of an atom."),
W(AS, "short-structure", "short", 2, "easy", r"Describe the structure of an atom.", "A central nucleus containing protons and neutrons.\nElectrons in shells around the nucleus."),
W(EC, "short-period", "short", 2, "easy", r"Magnesium has the configuration 2,8,2. State its group and its period, and explain how you know.", "Group II, because it has 2 electrons in its outer shell.\nPeriod 3, because it has 3 occupied shells."),
TY(AS, "c-count-f", "easy", r"An atom of fluorine is ¹⁹₉F. Give the numbers of protons, neutrons and electrons.", [("Protons", "9", "denary"), ("Neutrons", "10", "denary"), ("Electrons", "9", "denary")], "Protons = 9; neutrons = 19 − 9 = 10; electrons = 9 (neutral atom)."),
TY(EC, "c-config-al", "easy", r"Write the electronic configuration of aluminium (proton number 13).", [("Configuration", cs(13), "config")], f"13 electrons: 2 in the first shell, 8 in the second and 3 in the third: {cs(13)}."),
W(AS, "desc-particles", "descriptive", 3, "easy", r"Give the relative charge and relative mass of a proton, a neutron and an electron.", "Proton: charge +1, mass 1.\nNeutron: charge 0, mass 1.\nElectron: charge −1, mass 1/1840 (negligible)."),
W(EC, "desc-config", "descriptive", 3, "easy", r"Describe how the electronic configuration of an element is related to its position in the Periodic Table.", "The number of occupied shells equals the period number.\nIn Groups I to VII, the number of outer-shell electrons equals the group number.\nThe Group VIII noble gases have a full outer shell."),
m(EC, "d-shell", "easy", r"The diagram shows the electron shells of an atom. Which element is it?", ("Oxygen", "Yes. 2,6: 8 electrons, so 8 protons."), [("Carbon", "Carbon is 2,4."), ("Neon", "Neon is 2,8."), ("Sulfur", "Sulfur is 2,8,6.")], figure=atom("?", [2, 6], "A shell diagram of an atom: 2 electrons in the first shell and 6 in the second."), form=D),
TY(EC, "d-read", "easy", r"Write the electronic configuration shown in the diagram, and the proton number of this neutral atom.", [("Configuration", "2,8,7", "config"), ("Proton number", "17", "denary")], "The shells hold 2, 8 and 7 electrons: 2,8,7. A neutral atom has as many protons as electrons: 17 (chlorine).", form=D, figure=atom("?", [2, 8, 7], "A shell diagram of an atom with 2, 8 and 7 electrons in its three shells."), marks=2),
ST(AS, "st-sodium", "easy", r"A sodium atom is ²³₁₁Na.", [
  ("typed", r"Give the number of protons, neutrons and electrons.", [("Protons", "11", "denary"), ("Neutrons", "12", "denary"), ("Electrons", "11", "denary")], "11 protons, 23 − 11 = 12 neutrons, 11 electrons."),
  ("typed", r"Write its electronic configuration.", [("Configuration", "2,8,1", "config")], "2,8,1."),
  (r"State the group and period of sodium.", 2, "Group I (one outer electron).\nPeriod 3 (three occupied shells)."),
]),
ST(EC, "st-argon", "easy", r"Argon has proton number 18.", [
  ("typed", r"Write the electronic configuration of argon.", [("Configuration", "2,8,8", "config")], "2,8,8."),
  ("mcq", r"Which group is argon in?", [("Group VIII", True, "Yes. Full outer shell."), ("Group VI", False, "It has 8 outer electrons."), ("Group I", False, "That's 1 outer electron."), ("Group III", False, "It has 8 outer electrons.")]),
  (r"Explain why argon is very unreactive.", 1, "It has a full outer shell of electrons, so it does not need to gain, lose or share electrons."),
]),
m(AS, "protons-define", "average", r"What identifies an element?", ("Its number of protons", "Yes."), [("Its number of neutrons", "That varies between isotopes."), ("Its mass number", "Isotopes have different mass numbers."), ("Its number of shells", "Several elements share a period.")]),
m(AS, "neutrons-calc", "average", r"An atom has mass number 40 and proton number 20. How many neutrons does it have?", ("20", "Yes. 40 − 20."), [("40", "That's the mass number."), ("60", "Subtract."), ("2", "40 − 20 = 20.")]),
m(AS, "nucleus-mass", "average", r"Why is almost all of an atom's mass in its nucleus?", ("Protons and neutrons are much heavier than electrons", "Yes."), [("Electrons are in the nucleus", "They're outside it."), ("The nucleus is very large", "It's tiny."), ("Electrons have negative mass", "They have a tiny positive mass.")]),
m(EC, "ion-config", "average", r"What is the electronic configuration of a chloride ion, Cl⁻? (Cl: proton number 17)", ("2,8,8", "Yes. 18 electrons."), [("2,8,7", "That's the atom."), ("2,8,6", "The ion has gained an electron."), ("2,8", "That's 10 electrons.")]),
m(EC, "same-group", "average", r"Which pair of elements are in the same group?", ("2,8,1 and 2,8,8,1", "Yes. Both have 1 outer electron."), [("2,8,1 and 2,8,2", "Different outer electrons."), ("2,1 and 2,8", "Different outer electrons."), ("2,8,3 and 2,8,4", "Different outer electrons.")]),
m(EC, "period", "average", r"An element has 4 occupied electron shells. Which period is it in?", ("Period 4", "Yes."), [("Group IV", "Shells give the period."), ("Period 8", "The period is the number of shells."), ("Period 2", "It has 4 shells.")]),
m(EC, "mg-ion", "average", r"What is the electronic configuration of a magnesium ion, Mg²⁺? (Mg: proton number 12)", ("2,8", "Yes. It has lost 2 electrons."), [("2,8,2", "That's the atom."), ("2,8,4", "It loses electrons."), ("2,6", "That's 8 electrons.")]),
m(EC, "outer-ca", "average", r"How many electrons are in the outer shell of a calcium atom (proton number 20)?", ("2", "Yes. 2,8,8,2."), [("8", "That's the third shell."), ("10", "Shells hold 2, 8, 8, 2."), ("20", "That's the total.")]),
W(AS, "def-nucleus", "definition", 1, "average", r"State what is found in the nucleus of an atom.", "Protons and neutrons."),
W(EC, "def-config", "definition", 1, "average", r"State what is meant by the electronic configuration of an atom.", "The arrangement of its electrons in shells (the number of electrons in each shell), e.g. 2,8,3."),
W(AS, "short-mass", "short", 2, "average", r"Explain why the mass number of an atom does not include its electrons.", "Electrons have a very small mass (1/1840 of a proton).\nAlmost all the mass is in the protons and neutrons, which the mass number counts."),
W(EC, "short-ions", "short", 2, "average", r"A sodium atom (2,8,1) forms a sodium ion. Give the configuration of the ion and explain why it is stable.", "Na⁺ has the configuration 2,8.\nIt has a full outer shell, like the noble gas neon."),
TY(AS, "c-ion-count", "average", r"Give the numbers of protons, neutrons and electrons in the ion ²⁷₁₃Al³⁺.", [("Protons", "13", "denary"), ("Neutrons", "14", "denary"), ("Electrons", "10", "denary")], "13 protons; 27 − 13 = 14 neutrons; 13 − 3 = 10 electrons (it has lost 3)."),
TY(EC, "c-config-k", "average", r"Write the electronic configurations of a potassium atom (proton number 19) and of a sulfide ion, S²⁻ (proton number 16).", [("K", cs(19), "config"), ("S²⁻", cs(18), "config")], f"K: 19 electrons, {cs(19)}. S²⁻: 16 + 2 = 18 electrons, {cs(18)}."),
W(AS, "desc-isotope-count", "descriptive", 3, "average", r"Describe how to find the numbers of protons, neutrons and electrons in an atom from its symbol, using ³⁹₁₉K as an example.", "The bottom number is the proton number: 19 protons.\nA neutral atom has the same number of electrons as protons: 19 electrons.\nNeutrons = mass number − proton number = 39 − 19 = 20."),
W(EC, "desc-cl", "descriptive", 3, "average", r"Chlorine has proton number 17. Describe the arrangement of electrons in a chlorine atom and explain its position in the Periodic Table.", "It has 17 electrons arranged 2,8,7.\nIt has 3 occupied shells, so it is in Period 3.\nIt has 7 outer electrons, so it is in Group VII."),
m(EC, "d-which-ion", "average", r"The diagram shows the electron shells of a particle with 12 protons. What is it?", ("A magnesium ion, Mg²⁺", "Yes. 12 protons but only 10 electrons (2,8)."), [("A magnesium atom", "An atom would have 12 electrons."), ("A neon atom", "Neon has 10 protons."), ("An oxide ion", "Oxygen has 8 protons.")], figure=atom("12p", [2, 8], "A shell diagram of a particle whose nucleus is labelled 12p, with 2 and 8 electrons in its shells."), form=D),
TY(EC, "d-count", "average", r"The diagram shows an atom of an element. How many electrons are in its outer shell, and which group is it in (give the number)?", [("Outer electrons", "3", "denary"), ("Group", ["3", "III", "iii"], "text")], "The outer shell has 3 electrons, so it is in Group III (2,8,3: aluminium).", form=D, figure=atom("?", [2, 8, 3], "A shell diagram with 2, 8 and 3 electrons."), marks=2),
ST(AS, "st-particles", "average", r"The table shows some particles.\n\n| particle | protons | neutrons | electrons |\n|---|---|---|---|\n| A | 8 | 8 | 8 |\n| B | 8 | 8 | 10 |\n| C | 11 | 12 | 10 |\n| D | 6 | 8 | 6 |", [
  ("mcq", r"Which particle is a negative ion?", [("B", True, "Yes. More electrons than protons."), ("A", False, "A is a neutral atom."), ("C", False, "C has fewer electrons: a positive ion."), ("D", False, "D is a neutral atom.")]),
  ("typed", r"Give the mass number of particle C.", [("Mass number", "23", "denary")], "11 + 12 = 23."),
  (r"Identify particle C, including its charge.", 1, "A sodium ion, Na⁺ (11 protons, 10 electrons)."),
  (r"Particle D has 6 protons. Name the element.", 1, "Carbon."),
]),
ST(EC, "st-period3", "average", r"The elements in Period 3 run from sodium (proton number 11) to argon (proton number 18).", [
  ("typed", r"Write the electronic configuration of phosphorus (proton number 15).", [("Configuration", cs(15), "config")], f"{cs(15)}."),
  (r"Explain why all Period 3 elements have three occupied shells.", 1, "The period number equals the number of occupied electron shells."),
  (r"State how the number of outer-shell electrons changes across Period 3 from sodium to argon.", 2, "It increases by one for each element.\nFrom 1 (sodium) to 8 (argon, a full outer shell)."),
]),
m(AS, "same-number", "difficult", r"Which two particles have the same number of electrons? (Na: 11, Ne: 10, O: 8, Mg: 12)", ("Na⁺ and O²⁻", "Yes. Both have 10."), [("Na and Ne", "Na has 11, Ne 10."), ("Mg²⁺ and Na", "Mg²⁺ has 10, Na 11."), ("O and Ne", "O has 8.")]),
m(AS, "isoelectronic", "difficult", r"A particle has 16 protons, 16 neutrons and 18 electrons. What is it?", ("A sulfide ion, S²⁻", "Yes. Sulfur has 16 protons; 2 extra electrons."), [("An argon atom", "Argon has 18 protons."), ("A sulfur atom", "An atom would have 16 electrons."), ("A chloride ion", "Chlorine has 17 protons.")]),
m(AS, "mass-1840", "difficult", r"How many times heavier is a proton than an electron, roughly?", ("About 1840 times", "Yes."), [("About 2 times", "Much more."), ("About 18 times", "Much more."), ("The same", "A proton is much heavier.")]),
m(EC, "fourth-shell", "difficult", r"Why do potassium and calcium start a fourth shell, even though the third shell can hold more for larger atoms?", ("For elements 1–20, the third shell takes 8 electrons, then the fourth shell starts", "Yes. That's the pattern the syllabus uses."), [("The third shell is full at 2", "It takes 8 before the fourth starts."), ("Potassium has no third shell", "It has: 2,8,8,1."), ("The fourth shell fills first", "Inner shells fill first.")]),
m(EC, "most-reactive", "difficult", r"Which configuration belongs to a Group VII element in Period 2?", ("2,7", "Yes. 2 shells, 7 outer electrons: fluorine."), [("2,8,7", "That's Period 3 (chlorine)."), ("7,2", "Fill from the inside."), ("2,8", "That's neon.")]),
m(EC, "ion-group", "difficult", r"An ion X²⁺ has the configuration 2,8. Which group is X in?", ("Group II", "Yes. X atom is 2,8,2: magnesium."), [("Group VIII", "That's the ion's configuration, not the atom's."), ("Group VI", "Negative ions come from Group VI."), ("Group I", "It lost 2 electrons.")]),
m(EC, "h-he", "difficult", r"Hydrogen (1) and helium (2) are both in Period 1. Why?", ("Both have one occupied shell", "Yes."), [("Both have one proton", "Helium has two."), ("Both are gases", "State doesn't decide the period."), ("Both have full shells", "Hydrogen's shell isn't full.")]),
m(AS, "symbol-read", "difficult", r"In ⁴⁰₂₀Ca²⁺, which number gives the number of neutrons when you subtract the proton number?", ("40, the mass number", "Yes. 40 − 20 = 20 neutrons."), [("2, the charge", "The charge shows electrons lost."), ("20, the proton number", "That's protons."), ("None of them", "Mass number − proton number = neutrons.")]),
W(AS, "def-relative-mass", "definition", 1, "difficult", r"State the relative mass and relative charge of a neutron.", "Relative mass 1, relative charge 0."),
W(EC, "def-noble", "definition", 1, "difficult", r"State what the Group VIII noble gases have in common in their electronic configurations.", "They all have a full outer electron shell."),
W(AS, "short-element", "short", 2, "difficult", r"Explain why ³⁵₁₇Cl and ³⁷₁₇Cl are atoms of the same element but ⁴⁰₁₈Ar is not.", "Both chlorine atoms have 17 protons, and the number of protons decides the element.\nArgon has 18 protons, so it is a different element (even though its mass number is close)."),
W(EC, "short-similar", "short", 2, "difficult", r"Explain, using electronic configurations, why lithium and sodium have similar chemical properties.", "Lithium (2,1) and sodium (2,8,1) both have one electron in their outer shell.\nChemical properties depend on the outer electrons, so they react similarly (same group)."),
TY(AS, "c-ion-o", "difficult", r"Give the numbers of protons, neutrons and electrons in ¹⁸₈O²⁻.", [("Protons", "8", "denary"), ("Neutrons", "10", "denary"), ("Electrons", "10", "denary")], "8 protons; 18 − 8 = 10 neutrons; 8 + 2 = 10 electrons."),
TY(EC, "c-config-ca", "difficult", r"Write the electronic configurations of a calcium ion, Ca²⁺ (proton number 20), and a nitride ion, N³⁻ (proton number 7).", [("Ca²⁺", cs(18), "config"), ("N³⁻", cs(10), "config")], f"Ca²⁺: 20 − 2 = 18 electrons, {cs(18)}. N³⁻: 7 + 3 = 10 electrons, {cs(10)}."),
W(AS, "desc-history", "descriptive", 3, "difficult", r"Explain why an atom is described as having a tiny, dense nucleus surrounded by mostly empty space.", "Almost all the mass (protons and neutrons) is in the nucleus.\nThe nucleus is extremely small compared with the whole atom.\nThe electrons, which have almost no mass, occupy shells far from the nucleus, so most of the atom is empty space."),
W(EC, "desc-ions-noble", "descriptive", 3, "difficult", r"Explain, using electronic configurations, why sodium forms Na⁺ ions and fluorine forms F⁻ ions.", "Sodium (2,8,1) loses its one outer electron to form Na⁺ (2,8).\nFluorine (2,7) gains one electron to form F⁻ (2,8).\nBoth ions then have a full outer shell, the same configuration as the noble gas neon."),
m(EC, "d-period", "difficult", r"The diagram shows an atom of an element. Which period and group is it in?", ("Period 4, Group II", "Yes. 2,8,8,2: four shells, two outer electrons (calcium)."), [("Period 2, Group IV", "Shells give the period; outer electrons the group."), ("Period 4, Group VIII", "It has 2 outer electrons."), ("Period 3, Group II", "There are four shells.")], figure=atom("?", [2, 8, 8, 2], "A shell diagram with 2, 8, 8 and 2 electrons in four shells."), form=D),
TY(EC, "d-ion-read", "difficult", r"The diagram shows an ion of chlorine (proton number 17). Give the ion's charge as a number with its sign (e.g. +2), and its configuration.", [("Charge", ["-1", "−1", "1-"], "text"), ("Configuration", "2,8,8", "config")], "The diagram shows 18 electrons (2,8,8) but chlorine has 17 protons, so the charge is −1: Cl⁻.", form=D, figure=atom("Cl", [2, 8, 8], "A shell diagram of chlorine with 2, 8 and 8 electrons."), marks=2),
ST(AS, "st-unknown", "difficult", r"Element X has 3 occupied shells and 6 electrons in its outer shell.", [
  ("typed", r"Give the electronic configuration and proton number of X.", [("Configuration", "2,8,6", "config"), ("Proton number", "16", "denary")], "2,8,6, so 16 electrons and 16 protons (sulfur)."),
  (r"State the group and period of X.", 2, "X is in Group VI, because it has 6 outer electrons.\nX is in Period 3, because it has 3 occupied shells."),
  ("typed", r"X forms an ion X²⁻. How many electrons does the ion have?", [("Electrons", "18", "denary")], "16 + 2 = 18."),
  (r"Explain why X forms an ion with a 2− charge.", 1, "It gains two electrons to fill its outer shell (2,8,8), like the noble gas argon."),
]),
ST(EC, "st-trends", "difficult", r"Lithium (3), sodium (11) and potassium (19) are in Group I.", [
  ("typed", r"Write the electronic configurations of lithium and potassium.", [("Li", cs(3), "config"), ("K", cs(19), "config")], f"Li: {cs(3)}. K: {cs(19)}."),
  (r"State what their configurations have in common.", 1, "Each has one electron in its outer shell."),
  (r"Explain why they are in different periods.", 1, "They have different numbers of occupied shells (2, 3 and 4)."),
  ("mcq", r"Which ion do all three form?", [("A 1+ ion", True, "Yes. They lose one electron."), ("A 1− ion", False, "Metals lose electrons."), ("A 2+ ion", False, "They have one outer electron."), ("No ions", False, "They form 1+ ions.")]),
]),
# ============================== 2.3 isotopes ==============================
m(IS, "define", "easy", r"What are isotopes?", ("Atoms of the same element with different numbers of neutrons", "Yes."), [("Atoms of different elements with the same mass number", "Isotopes are the same element."), ("Atoms with different numbers of protons", "The number of protons is the same."), ("Ions of the same element", "Isotopes are atoms.")]),
m(IS, "c14", "easy", r"Carbon-12 and carbon-14 are isotopes. What is different about them?", ("The number of neutrons", "Yes. 6 and 8."), [("The number of protons", "Both have 6."), ("The number of electrons", "Both have 6."), ("The element", "Both are carbon.")]),
m(IS, "mass-num", "easy", r"What is the mass number of chlorine-37?", ("37", "Yes. The number in the name is the mass number."), [("17", "That's the proton number."), ("20", "That's the number of neutrons."), ("35.5", "That's the relative atomic mass.")]),
m(IS, "same-protons", "easy", r"Hydrogen has three isotopes: ¹H, ²H and ³H. How many protons does each have?", ("1", "Yes. All hydrogen atoms have 1 proton."), [("1, 2 and 3", "Those are the mass numbers."), ("0, 1 and 2", "Those are the neutrons."), ("2", "Hydrogen has 1 proton.")]),
m(IS, "ion-symbol", "easy", r"How many electrons are in the ion ³⁵₁₇Cl⁻?", ("18", "Yes. 17 + 1."), [("17", "The ion has gained one."), ("35", "That's the mass number."), ("16", "A negative ion gains electrons.")]),
m(IS, "neutrons-cl", "easy", r"How many neutrons are in ³⁷₁₇Cl?", ("20", "Yes. 37 − 17."), [("17", "That's protons."), ("37", "That's the mass number."), ("54", "Subtract.")]),
W(IS, "def-isotopes", "definition", 2, "easy", r"Define isotopes.", "Atoms of the same element with the same number of protons\nbut different numbers of neutrons."),
W(IS, "def-symbol", "definition", 1, "easy", r"In the symbol ¹²₆C, state what the numbers 12 and 6 represent.", "12 is the mass number (protons + neutrons) and 6 is the proton number."),
W(IS, "short-c", "short", 2, "easy", r"Explain why ¹²₆C and ¹³₆C are isotopes.", "Both have 6 protons, so they are the same element (carbon).\nThey have different numbers of neutrons (6 and 7)."),
W(IS, "short-ion", "short", 2, "easy", r"State the numbers of protons and electrons in ²⁴₁₂Mg²⁺.", "The ion has 12 protons (the proton number).\nIt has 10 electrons, because it has lost 2 (12 − 2)."),
TY(IS, "c-h", "easy", r"Give the number of neutrons in each hydrogen isotope: ¹₁H, ²₁H and ³₁H.", [("¹H", "0", "denary"), ("²H", "1", "denary"), ("³H", "2", "denary")], "Neutrons = mass number − 1: 0, 1 and 2."),
W(IS, "calc-ar-easy", "calculation", 2, "easy", r"**Extended:** an element has two isotopes: mass 6 (50%) and mass 8 (50%). Calculate its relative atomic mass.", "Aᵣ = (6 × 50 + 8 × 50) ÷ 100.\nAᵣ = 700 ÷ 100 = 7.0.", ext=True),
W(IS, "desc-compare", "descriptive", 3, "easy", r"Compare the atoms ³⁵₁₇Cl and ³⁷₁₇Cl in terms of protons, neutrons and electrons.", "Both have 17 protons.\nBoth have 17 electrons.\n³⁵Cl has 18 neutrons and ³⁷Cl has 20 neutrons."),
m(IS, "d-pair", "easy", r"Two nuclei are labelled: X has 6 protons and 6 neutrons; Y has 6 protons and 8 neutrons. What are X and Y?", ("Isotopes of the same element (carbon)", "Yes. Same protons, different neutrons."), [("Different elements", "Same number of protons, same element."), ("Ions", "Ions are about electrons."), ("The same atom", "They have different numbers of neutrons.")], form=D),
ST(IS, "st-neon", "easy", r"Neon has isotopes ²⁰₁₀Ne and ²²₁₀Ne.", [
  ("typed", r"Give the number of neutrons in each isotope.", [("²⁰Ne", "10", "denary"), ("²²Ne", "12", "denary")], "20 − 10 = 10 and 22 − 10 = 12."),
  (r"State one thing that is the same for both isotopes.", 1, "The number of protons (or electrons, or the electronic configuration 2,8)."),
  ("mcq", r"What does the number 10 in ²⁰₁₀Ne tell you?", [("The proton number", True, "Yes."), ("The number of neutrons", False, "It happens to be 10 here too, but the bottom number is the proton number."), ("The mass number", False, "That's 20."), ("The charge", False, "Atoms have no charge.")]),
]),
ST(IS, "st-magnesium", "easy", r"Magnesium has three isotopes: ²⁴Mg, ²⁵Mg and ²⁶Mg. Its proton number is 12.", [
  ("typed", r"How many neutrons are in ²⁶Mg?", [("Neutrons", "14", "denary")], "26 − 12 = 14."),
  (r"Explain why all three are atoms of magnesium.", 1, "They all have 12 protons."),
  (r"State the number of electrons in a magnesium atom.", 1, "12."),
]),
m(IS, "chem-same", "average", r"**Extended:** why do isotopes of an element have the same chemical properties?", ("They have the same electronic configuration", "Yes."), [("They have the same number of neutrons", "They don't."), ("They have the same mass", "Their masses differ."), ("They have no electrons", "They have the same electrons.")], ext=True),
m(IS, "ar-meaning", "average", r"**Extended:** chlorine's relative atomic mass is 35.5. What does this tell you?", ("It is the average mass of its atoms, taking account of the abundance of each isotope", "Yes."), [("Every chlorine atom has a mass of 35.5", "No atom has half a neutron."), ("Chlorine has 35.5 protons", "It has 17."), ("Chlorine has 18.5 neutrons", "Each atom has a whole number.")], ext=True),
m(IS, "abundant", "average", r"**Extended:** copper's Aᵣ is 63.5; its isotopes are ⁶³Cu and ⁶⁵Cu. Which is more abundant?", ("⁶³Cu", "Yes. The average is closer to 63."), [("⁶⁵Cu", "The average is nearer 63."), ("They are equally abundant", "Then Aᵣ would be 64."), ("You can't tell", "The average is closer to the more common isotope.")], ext=True),
m(IS, "ion-neutrons", "average", r"How many neutrons are in the ion ³²₁₆S²⁻?", ("16", "Yes. 32 − 16. The charge doesn't change neutrons."), [("18", "That's the electrons."), ("14", "Neutrons don't change in an ion."), ("32", "That's the mass number.")]),
m(IS, "uranium", "average", r"Uranium-235 and uranium-238 are isotopes. How many more neutrons does U-238 have?", ("3", "Yes. 238 − 235."), [("238", "That's its mass number."), ("0", "They differ by 3 neutrons."), ("92", "That's the proton number.")]),
m(IS, "same-mass", "average", r"⁴⁰₁₈Ar and ⁴⁰₂₀Ca have the same mass number. Are they isotopes?", ("No: they have different numbers of protons, so they are different elements", "Yes."), [("Yes: same mass number", "Isotopes need the same number of protons."), ("Yes: same neutrons", "Ar has 22, Ca has 20."), ("No: one is an ion", "Both are atoms.")]),
W(IS, "def-ar", "definition", 1, "average", r"**Extended:** state what is meant by the relative atomic mass of an element.", "The average mass of the atoms of the element, taking into account the masses and abundances of its isotopes.", ext=True),
W(IS, "def-ion-symbol", "definition", 1, "average", r"Explain what the superscript '2−' in ¹⁶₈O²⁻ shows.", "It shows the particle is an ion that has gained two electrons (a charge of 2−)."),
W(IS, "short-chem", "short", 2, "average", r"**Extended:** explain why ³⁵Cl and ³⁷Cl react in the same way.", "They have the same number of electrons (17) and so the same electronic configuration (2,8,7).\nChemical reactions depend on the electrons, not the neutrons.", ext=True),
W(IS, "short-heavy", "short", 2, "average", r"**Extended:** ²H (deuterium) forms 'heavy water', D₂O. Suggest how heavy water differs from ordinary water, and how it is similar.", "It has a greater mass (each molecule is heavier).\nIts chemical properties are the same, because deuterium has the same electronic configuration as ¹H.", ext=True),
W(IS, "calc-cl", "calculation", 2, "average", r"**Extended:** chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.", "Aᵣ = (35 × 75 + 37 × 25) ÷ 100.\nAᵣ = 3550 ÷ 100 = 35.5.", ext=True),
W(IS, "calc-b", "calculation", 2, "average", r"**Extended:** boron is 20% ¹⁰B and 80% ¹¹B. Calculate its relative atomic mass.", "Aᵣ = (10 × 20 + 11 × 80) ÷ 100.\nAᵣ = 1080 ÷ 100 = 10.8.", ext=True),
W(IS, "desc-isotopes", "descriptive", 3, "average", r"**Extended:** explain why isotopes of an element have the same chemical properties but different masses.", "Isotopes have the same number of protons and electrons, so the same electronic configuration.\nChemical properties depend on the electrons, so they react in the same way.\nThey have different numbers of neutrons, so their masses are different.", ext=True),
TY(IS, "d-table", "average", r"Complete the table for these isotopes of carbon (proton number 6).\n\n| isotope | protons | neutrons | electrons |\n|---|---|---|---|\n| ¹²C | 6 | 6 | 6 |\n| ¹³C | ? | ? | ? |", [("¹³C protons", "6", "denary"), ("¹³C neutrons", "7", "denary"), ("¹³C electrons", "6", "denary")], "Same element, so 6 protons and 6 electrons; 13 − 6 = 7 neutrons.", form=D),
ST(IS, "st-copper", "average", r"**Extended:** copper has two isotopes: ⁶³Cu (69%) and ⁶⁵Cu (31%). Its proton number is 29.", [
  ("typed", r"Give the number of neutrons in ⁶⁵Cu.", [("Neutrons", "36", "denary")], "65 − 29 = 36."),
  (r"Calculate the relative atomic mass of copper, to 1 decimal place.", 2, "Aᵣ = (63 × 69 + 65 × 31) ÷ 100 = (4347 + 2015) ÷ 100.\nAᵣ = 63.62, which is 63.6."),
  (r"Explain why both isotopes form the same compounds.", 1, "They have the same number of electrons / the same electronic configuration."),
], ext=True),
ST(IS, "st-hydrogen", "average", r"Hydrogen has three isotopes: protium (¹H), deuterium (²H) and tritium (³H).", [
  ("typed", r"How many neutrons are in tritium?", [("Neutrons", "2", "denary")], "3 − 1 = 2."),
  (r"Explain why these are all isotopes of hydrogen.", 2, "They all have one proton (proton number 1), so they are all hydrogen.\nThey have different numbers of neutrons (0, 1 and 2)."),
  ("mcq", r"How many electrons does a deuterium atom have?", [("1", True, "Yes."), ("2", False, "Electrons equal protons: 1."), ("0", False, "It has one electron."), ("3", False, "It has one.")]),
]),
m(IS, "ar-range", "difficult", r"**Extended:** an element has isotopes of mass 10 and 11. Which could be its relative atomic mass?", ("10.8", "Yes. It must lie between the isotope masses."), [("12.0", "It can't be above the heaviest isotope."), ("9.5", "It can't be below the lightest."), ("21.0", "That adds them; average them.")], ext=True),
m(IS, "three-iso", "difficult", r"**Extended:** magnesium is 79% ²⁴Mg, 10% ²⁵Mg and 11% ²⁶Mg. What is its Aᵣ to 1 decimal place?", ("24.3", "Yes. (24×79 + 25×10 + 26×11) ÷ 100 = 24.32."), [("25.0", "That's the simple average of 24, 25, 26."), ("24.0", "The heavier isotopes raise it a little."), ("75.0", "Divide by 100.")], ext=True),
m(IS, "radio", "difficult", r"Carbon-14 is radioactive, but carbon-12 is not. Do they react differently in chemical reactions?", ("No: they have the same electronic configuration", "Yes. Radioactivity is about the nucleus, not the electrons."), [("Yes: C-14 is more reactive", "Chemical properties are the same."), ("Yes: C-14 has more electrons", "Both have 6."), ("No: C-14 doesn't react", "It reacts just like C-12.")]),
m(IS, "not-isotope", "difficult", r"Which pair are NOT isotopes?", ("¹⁴₆C and ¹⁴₇N", "Yes. Different numbers of protons."), [("¹²₆C and ¹⁴₆C", "Same protons: isotopes."), ("³⁵₁₇Cl and ³⁷₁₇Cl", "Isotopes."), ("¹H and ²H", "Isotopes.")]),
m(IS, "ion-electrons", "difficult", r"Which particle has 10 electrons and 12 neutrons?", ("²³₁₁Na⁺", "Yes. 11 − 1 = 10 electrons; 23 − 11 = 12 neutrons."), [("²³₁₁Na", "The atom has 11 electrons."), ("¹⁹₉F⁻", "That has 10 neutrons."), ("²⁰₁₀Ne", "That has 10 neutrons.")]),
m(IS, "find-abundance", "difficult", r"**Extended:** an element's isotopes have masses 69 and 71, and its Aᵣ is 69.8. What percentage is the mass-69 isotope?", ("60%", "Yes. 69x + 71(100 − x) = 6980 gives x = 60."), [("40%", "That's the mass-71 isotope."), ("50%", "Then Aᵣ would be 70."), ("80%", "Check: 69×80 + 71×20 = 6940, Aᵣ 69.4.")], ext=True),
W(IS, "def-isotope-ext", "definition", 1, "difficult", r"**Extended:** state why isotopes of an element have the same chemical properties.", "They have the same number of electrons and so the same electronic configuration.", ext=True),
W(IS, "def-mass-diff", "definition", 1, "difficult", r"State one way in which isotopes of the same element differ, other than the number of neutrons.", "Their mass (mass number) is different."),
W(IS, "short-whole", "short", 2, "difficult", r"**Extended:** explain why most relative atomic masses are not whole numbers.", "Most elements have more than one isotope, with different masses.\nThe relative atomic mass is an average weighted by the abundance of each isotope.", ext=True),
W(IS, "short-symbol", "short", 2, "difficult", r"An ion has 20 protons, 20 neutrons and 18 electrons. Write its symbol, with mass number, proton number and charge, and name it.", "The symbol is ⁴⁰₂₀Ca²⁺ (mass number 20 + 20 = 40).\nIt is a calcium ion (20 protons; 2 fewer electrons gives 2+)."),
W(IS, "calc-mg", "calculation", 2, "difficult", r"**Extended:** magnesium is 79% ²⁴Mg, 10% ²⁵Mg and 11% ²⁶Mg. Calculate its relative atomic mass to 1 decimal place.", "Aᵣ = (24 × 79 + 25 × 10 + 26 × 11) ÷ 100 = (1896 + 250 + 286) ÷ 100.\nAᵣ = 24.32, which is 24.3.", ext=True),
W(IS, "calc-abundance", "calculation", 2, "difficult", r"**Extended:** gallium has two isotopes, ⁶⁹Ga and ⁷¹Ga, and a relative atomic mass of 69.8. Calculate the percentage abundance of ⁶⁹Ga.", "Let x% be ⁶⁹Ga: 69x + 71(100 − x) = 6980, so 7100 − 2x = 6980 and 2x = 120.\nx = 60, so ⁶⁹Ga is 60%.", ext=True),
W(IS, "desc-ar", "descriptive", 3, "difficult", r"**Extended:** explain how to calculate the relative atomic mass of an element from its isotopes, and why the answer is closer to the mass of the most abundant isotope.", "Multiply the mass of each isotope by its percentage abundance.\nAdd these together and divide by 100.\nThe answer is a weighted average, so the most abundant isotope contributes most and pulls the average towards its mass.", ext=True),
TY(IS, "d-nuclei", "difficult", r"Nucleus P contains 17 protons and 18 neutrons. Nucleus Q contains 17 protons and 20 neutrons. Give the mass numbers of P and Q.", [("P", "35", "denary"), ("Q", "37", "denary")], "P: 17 + 18 = 35; Q: 17 + 20 = 37. Both are chlorine: ³⁵Cl and ³⁷Cl are isotopes.", form=D),
ST(IS, "st-silicon", "difficult", r"**Extended:** silicon has three isotopes.\n\n| isotope | abundance / % |\n|---|---|\n| ²⁸Si | 92 |\n| ²⁹Si | 5 |\n| ³⁰Si | 3 |", [
  ("typed", r"Silicon's proton number is 14. How many neutrons are in ³⁰Si?", [("Neutrons", "16", "denary")], "30 − 14 = 16."),
  (r"Calculate the relative atomic mass of silicon to 1 decimal place.", 2, "Aᵣ = (28 × 92 + 29 × 5 + 30 × 3) ÷ 100 = (2576 + 145 + 90) ÷ 100.\nAᵣ = 28.11, which is 28.1."),
  (r"Explain why the three isotopes have the same chemical properties.", 2, "They all have 14 electrons with the configuration 2,8,4.\nChemical reactions involve the electrons, which are the same."),
], ext=True),
ST(IS, "st-symbols", "difficult", r"The symbols of some particles are ²⁷₁₃Al³⁺, ¹⁹₉F⁻ and ⁴⁰₁₈Ar.", [
  ("typed", r"How many electrons does each particle have? (Al³⁺, F⁻, Ar)", [("Al³⁺", "10", "denary"), ("F⁻", "10", "denary"), ("Ar", "18", "denary")], "Al³⁺: 13 − 3 = 10. F⁻: 9 + 1 = 10. Ar: 18."),
  (r"Two of the particles have the same electronic configuration. Identify them and give the configuration.", 2, "The aluminium ion Al³⁺ and the fluoride ion F⁻ have the same configuration.\nBoth have 10 electrons arranged 2,8."),
  ("mcq", r"Which particle has the most neutrons?", [("⁴⁰₁₈Ar", True, "Yes. 22 neutrons."), ("²⁷₁₃Al³⁺", False, "14 neutrons."), ("¹⁹₉F⁻", False, "10 neutrons."), ("They have the same", False, "Ar has 22.")]),
]),
]

if __name__ == "__main__":
    build("igcse-chemistry", "elements-compounds-mixtures", [q for q in QS if q["topic"] == ECM])
    build("igcse-chemistry", "atomic-structure", [q for q in QS if q["topic"] in (AS, EC)])
    build("igcse-chemistry", "isotopes", [q for q in QS if q["topic"] == IS])
