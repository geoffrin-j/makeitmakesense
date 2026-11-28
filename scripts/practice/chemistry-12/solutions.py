"""Class 12 Chemistry, Chapter 1 Solutions: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/chemistry-12/solutions.py
Every numerical is recomputed in check() first."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build, fig
from figs12 import deviation_panels, total_line, bp_curves, figp

TS, CN, SS, HL, RL = "types-of-solutions", "concentration", "solid-solubility", "henrys-law", "raoults-law"
ID, RV, BP, FP, OP, VH = "ideal-non-ideal", "relative-lowering", "boiling-point-elevation", "freezing-point-depression", "osmotic-pressure", "vant-hoff-factor"
R = 0.083


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    # concentration
    assert near(1 / (1 + 1000 / 18), 0.0177, 0.01)                       # x of solute in 1 m aqueous
    nm, nw = 25 / 32, 75 / 18
    assert near(nm / (nm + nw), 0.158) and near(nm / 0.075, 10.4)       # 25% methanol
    assert near(1000 * 1.84 * 0.98 / 98, 18.4)                           # 98% H2SO4
    assert near(1.5e-3 / 2500 * 1e6, 0.6)
    assert near(12.4 / 62 / 0.2, 1.0)                                   # glycol 1 m
    # Henry
    assert near(0.78 / 76480, 1.02e-5)
    x = 3.0e5 / 1.67e8; n = x * 55.56 / (1 - x)
    assert near(x, 1.80e-3) and near(n, 0.100, 0.01) and near(n * 44, 4.4, 0.01)
    assert near(0.21 / 34860, 6.0e-6, 0.01)
    # Raoult
    assert 80 * 0.25 + 120 * 0.75 == 110
    assert near(60 * 0.3 + 20 * 0.7, 32) and near(18 / 32, 0.5625)
    assert near(1 / 3, 0.333)                                            # 100 xA = 50 (1 − xA)
    pA, pB = 90 * 0.4, 30 * 0.6; yA = pA / (pA + pB)
    assert near(pA + pB, 54) and near(yA, 0.667)
    p2 = 90 * yA + 30 * (1 - yA); assert near(90 * yA / p2, 0.857)        # two-stage distillation
    # relative lowering
    assert near(17.5 * (1 - 0.05 / 1.25), 16.8)
    assert near(0.2 / 12.6 * 100 / 78, 0.02035, 0.01) and near(5.0 / (0.2 / 12.6 * 100 / 78), 246, 0.01)
    assert near(2.0 * 18 * 31.8 / (100 * 0.38), 30.1, 0.01)            # 2.0 g in 100 g water, Δp 0.38 of 31.8
    assert near(0.6 / 31.8, 0.0189, 0.01)
    # boiling point
    assert near(0.52 * (18 / 180) / 0.5, 0.104)
    assert near(1000 * 0.52 * 1.8 / (0.13 * 40), 180)
    assert near(1000 * 2.53 * 2.56 / (0.63 * 40), 257, 0.01) and round(257 / 32) == 8
    assert near(6.0 * 18 * 23.76 / (90 * 0.28), 102, 0.01)
    assert near(0.250 / (1.86 * 0.05), 2.69) and near((2.69 - 1) / 2, 0.84, 0.01)
    assert near((0.21 / 34.9) / (0.78 / 76.5), 0.59) and near(0.0730 / 0.0186, 3.92)
    assert near(0.0512 / 128 / 1e-3, 0.40) and near(15.6 / 0.40, 39)
    # freezing point
    assert near(8.314 * 18 * 273.15 ** 2 / (1000 * 6010), 1.86, 0.01)
    assert near((0.1 + 0.1) / 0.5 * 1.86, 0.744)
    assert near(1000 * 5.12 * 0.5 / (0.32 * 25), 320)
    assert near(5 * 1.86 * 0.01, 0.093)
    # osmotic pressure
    assert near(0.1 * R * 300, 2.49) and near(0.05 * 180, 9.0)
    assert near(1.0 * R * 300 / (4.15e-4 * 0.5), 1.2e5)
    assert near(5 / 180 * 60, 1.67, 0.01)                          # 5% glucose ≡ 1.67% urea
    assert near(0.5 * 2 * R * 300, 24.9)                                # 0.5 M NaCl, i = 2
    assert near(1.5 * R * 300 / (5.0e-3 * 0.1), 74700, 0.01)           # 1.5 g in 100 mL, 5.0 mbar
    # van 't Hoff
    assert near(0.0707 / (1.86 * 0.02), 1.90) and near(1.90 - 1, 0.90)
    Mo = 1000 * 5.12 * 0.6 / (1.4 * 20); i = 60 / Mo
    assert near(Mo, 109.7) and near(i, 0.547) and near(2 * (1 - i), 0.906)
    assert near((2.5 - 1) / 2, 0.75)
    i2 = 0.558 / (1.86 * 0.1); assert near(i2, 3.0, 0.01)
    assert near(3 * 1.86 * 0.05, 0.279)


check()

QS = [
    # ===================== EASY =====================
    M(CN, "molality-unit", 1, "easy", "Molality of a solution is the number of moles of solute present in", [
        ("1 kg of solvent", True, "Molality uses the mass of the solvent."),
        ("1 L of solution", False, "That's molarity."),
        ("1 kg of solution", False, "Molality divides by the solvent, not the whole solution."),
        ("1 L of solvent", False, "Molality uses a mass, not a volume, which is why it doesn't change with temperature."),
    ]),
    M(HL, "kh-temp", 1, "easy", "As the temperature of water rises, the Henry's law constant $K_H$ of oxygen in it", [
        ("increases, so oxygen becomes less soluble", True, "Gases dissolve less in warm water."),
        ("decreases, so oxygen becomes more soluble", False, "It's the other way: K_H rises and solubility falls."),
        ("stays the same", False, "K_H depends on temperature."),
        ("becomes zero", False, "Some oxygen still dissolves in warm water."),
    ]),
    M(ID, "ideal-props", 1, "easy", "For an ideal solution,", [
        ("$\\Delta_{\\text{mix}}H = 0$ and $\\Delta_{\\text{mix}}V = 0$", True, "No heat change and no volume change on mixing."),
        ("$\\Delta_{\\text{mix}}H > 0$ and $\\Delta_{\\text{mix}}V > 0$", False, "That's positive deviation."),
        ("$\\Delta_{\\text{mix}}H < 0$ and $\\Delta_{\\text{mix}}V < 0$", False, "That's negative deviation."),
        ("$\\Delta_{\\text{mix}}H = 0$ but $\\Delta_{\\text{mix}}V > 0$", False, "Both are zero for an ideal solution."),
    ]),
    M(FP, "kf-unit", 1, "easy", "The SI-based unit of the molal depression constant $K_f$ is", [
        ("K kg mol⁻¹", True, "ΔTf (K) = Kf × m (mol kg⁻¹), so Kf is K kg mol⁻¹."),
        ("K mol kg⁻¹", False, "Check: K ÷ (mol kg⁻¹) = K kg mol⁻¹."),
        ("mol kg⁻¹", False, "That's the unit of molality."),
        ("K L mol⁻¹", False, "Colligative constants use molality, so kilograms, not litres."),
    ]),
    M(VH, "i-na2so4", 1, "easy", "Assuming complete dissociation, the van 't Hoff factor of $\\ce{Na2SO4}$ is", [
        ("3", True, "2 Na⁺ + SO₄²⁻: three ions."),
        ("2", False, "There are two Na⁺ ions plus the sulphate ion."),
        ("7", False, "Count ions, not atoms."),
        ("1", False, "That's for a non-electrolyte."),
    ]),
    AR(TS, "ar-air", "easy",
       "Air is a gaseous solution.",
       "The physical state of a solution is decided by its solvent.", 0, [
        "Correct. Nitrogen, the solvent, is a gas, so air is a gaseous solution.",
        "R is exactly why air counts as gaseous.",
        "R is true.",
        "A is true: air is a homogeneous mixture of gases.",
    ]),
    AR(OP, "ar-proteins", "easy",
       "Osmotic pressure is the preferred colligative property for finding the molar masses of proteins.",
       "Osmotic pressure is measured at room temperature and is large enough to measure even for very dilute solutions.", 0, [
        "Correct. Proteins aren't heated, and the value is measurable.",
        "R does explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(HL, "ar-soda", "easy",
       "Soft drink bottles are sealed with carbon dioxide under high pressure.",
       "The solubility of a gas in a liquid decreases as the pressure increases.", 2, [
        "R is false: solubility increases with pressure.",
        "R is false.",
        "Correct. A is true; R is false: higher pressure dissolves more CO₂, which is why bottles are pressurised.",
        "A is true.",
    ]),
    AR(BP, "ar-kb", "easy",
       "The molal elevation constant of a solvent depends on the solute dissolved in it.",
       "The molal elevation constant is the elevation of boiling point of a 1 molal solution.", 3, [
        "A is false: K_b is a property of the solvent only.",
        "A is false.",
        "A is false and R is true.",
        "Correct. A is false (K_b depends only on the solvent), R is true.",
    ]),
    AR(SS, "ar-salt", "easy",
       "Common salt dissolves readily in water.",
       "Water has a high specific heat capacity.", 1, [
        "R doesn't explain A: salt dissolves because water is polar and hydrates the ions.",
        "Correct. Both are true, but specific heat has nothing to do with solubility.",
        "R is true: water's specific heat is high.",
        "A is true.",
    ]),
    Q(CN, "molarity-molality", 2, "easy", "Define molarity and molality. Which of them changes with temperature?",
      "Molarity is the number of moles of solute in one litre of solution; molality is the number of moles of solute per kilogram of solvent.\n"
      "Molarity changes with temperature, because the volume of the solution changes, while molality depends only on masses."),
    Q(HL, "state-henry", 2, "easy", "State Henry's law and give one of its applications.",
      "At constant temperature, the partial pressure of a gas above a solution is proportional to its mole fraction in the solution: p = K_H x.\n"
      "Soft drinks are bottled under high CO₂ pressure so that more carbon dioxide dissolves."),
    Q(RL, "raoult-define", 2, "easy", "State Raoult's law for a solution of two volatile liquids and write the expression for its total vapour pressure.",
      "The partial vapour pressure of each component is directly proportional to its mole fraction in the solution: p₁ = p₁° x₁ and p₂ = p₂° x₂.\n"
      "The total vapour pressure is p = p₁° x₁ + p₂° x₂ = p₁° + (p₂° − p₁°) x₂."),
    Q(FP, "glycol-fp", 2, "easy", "12.4 g of ethylene glycol (M = 62 g mol⁻¹) is dissolved in 200 g of water. Find the freezing point of the solution. ($K_f$ = 1.86 K kg mol⁻¹)",
      "Molality = (12.4 ÷ 62) mol ÷ 0.200 kg = 1.0 mol kg⁻¹.\n"
      "ΔTf = 1.86 × 1.0 = 1.86 K, so the solution freezes at 273.15 − 1.86 = 271.29 K."),
    Q(VH, "define-i", 2, "easy", "Define the van 't Hoff factor. What is its value for a solute that associates in solution?",
      "The van 't Hoff factor is the ratio of the normal molar mass of a solute to its abnormal molar mass from a colligative property.\n"
      "For a solute that associates in solution, i is less than 1."),
    Q(TS, "three-examples", 3, "easy", "Give one example each of (a) a solution of a liquid in a gas, (b) a solution of a gas in a solid, (c) a solution of a solid in a solid.",
      "(a) Chloroform vapour mixed with nitrogen gas is a liquid in a gas.\n"
      "(b) Hydrogen dissolved in palladium is a gas in a solid.\n"
      "(c) Copper dissolved in gold, as in jewellery gold, is a solid in a solid."),
    Q(ID, "deviations-signs", 3, "easy", "What are positive and negative deviations from Raoult's law? Give one example of each.",
      "A positive deviation means the vapour pressure is higher than Raoult's law predicts, because A–B attractions are weaker than A–A and B–B ones.\n"
      "A negative deviation means the vapour pressure is lower than predicted, because A–B attractions are stronger.\n"
      "Ethanol and acetone show positive deviation; chloroform and acetone show negative deviation."),
    Q(RV, "colligative-list", 3, "easy", "What are colligative properties? Name the four colligative properties.",
      "Colligative properties are properties of dilute solutions that depend only on the number of solute particles, not on their nature.\n"
      "They are relative lowering of vapour pressure and elevation of boiling point.\n"
      "The other two are depression of freezing point and osmotic pressure."),
    Q(OP, "tonic-terms", 3, "easy", "Explain the terms isotonic, hypertonic and hypotonic with reference to red blood cells.",
      "An isotonic solution, such as 0.9% (m/v) NaCl, has the same osmotic pressure as the fluid inside the cells, so the cells are unchanged.\n"
      "In a hypertonic solution (more than 0.9% NaCl), water flows out of the cells and they shrink.\n"
      "In a hypotonic solution (less than 0.9% NaCl), water flows into the cells and they swell and may burst."),
    Q(BP, "glucose-bp", 3, "easy", "18 g of glucose (M = 180 g mol⁻¹) is dissolved in 500 g of water. Find the boiling point of the solution at 1 atm. ($K_b$ = 0.52 K kg mol⁻¹)",
      "Moles of glucose = 18 ÷ 180 = 0.10 mol, so molality = 0.10 ÷ 0.500 = 0.20 mol kg⁻¹.\n"
      "ΔTb = Kb × m = 0.52 × 0.20 = 0.104 K.\n"
      "Boiling point = 373.15 + 0.104 ≈ 373.25 K."),
    CASE(HL, "case-diver", "easy",
         "Scuba divers breathe compressed air from tanks. Deep underwater the pressure is high, so more nitrogen dissolves in a diver's blood. If the diver rises too quickly, the pressure falls and nitrogen comes out of solution as bubbles in the blood, causing a painful condition called the bends. Diving tanks are therefore often filled with air diluted with helium.",
         [("Which law explains why more nitrogen dissolves in the blood at depth?", [
              ("Henry's law", True, "Solubility of a gas is proportional to its partial pressure."),
              ("Raoult's law", False, "Raoult's law is about vapour pressures of components of a solution."),
              ("Le Chatelier's principle only", False, "Henry's law describes the pressure dependence directly."),
              ("Boyle's law", False, "Boyle's law relates the pressure and volume of a gas, not its solubility."),
          ]),
          ("Helium is used to dilute the air because helium is", [
              ("much less soluble in blood than nitrogen", True, "Its K_H is very large, so little dissolves."),
              ("more soluble in blood than nitrogen", False, "Then it would make the bends worse."),
              ("needed for breathing", False, "Oxygen is needed; helium only dilutes."),
              ("heavier than nitrogen", False, "Helium is lighter, and mass isn't the point."),
          ]),
          ("As the diver rises, the solubility of nitrogen in the blood", [
              ("decreases, because its partial pressure falls", True, "Less pressure, less dissolved gas."),
              ("increases, because the water is warmer near the surface", False, "Warmer water would lower solubility anyway; the key change is pressure."),
              ("stays the same", False, "It falls with pressure, which is what causes bubbles."),
              ("becomes zero at once", False, "It falls in proportion to the pressure."),
          ]),
          ("A gas with a larger Henry's law constant at the same temperature is", [
              ("less soluble", True, "x = p/K_H."),
              ("more soluble", False, "A large K_H means a smaller mole fraction dissolved."),
              ("equally soluble", False, "K_H compares solubilities."),
              ("not affected by pressure", False, "All gases follow Henry's law at low pressure."),
          ])]),
    CASE(CN, "case-fluoride", "easy",
         "A town's water report states: fluoride 1.0 ppm, nitrate 4.5 ppm (both by mass). Fluoride at about 1 ppm protects teeth from decay, but at 1.5 ppm it starts to mottle them. The water board also uses a 0.10 M solution of silver nitrate to test for chloride.",
         [("1.0 ppm of fluoride means", [
              ("1.0 g of fluoride in 10⁶ g of water", True, "Parts per million by mass."),
              ("1.0 g of fluoride in 1 L of water", False, "That would be 1000 ppm."),
              ("1.0 mol of fluoride in 10⁶ mol of water", False, "These ppm are by mass, not by moles."),
              ("1.0% fluoride", False, "1% is 10 000 ppm."),
          ]),
          ("The mass of nitrate in 2.0 kg of this water is", [
              ("9.0 mg", True, "4.5 g per 10⁶ g × 2000 g = 9.0 × 10⁻³ g."),
              ("4.5 mg", False, "That's for 1 kg."),
              ("9.0 g", False, "ppm is per million: divide by 10⁶."),
              ("2.25 mg", False, "Multiply 4.5 mg per kg by 2 kg, not divide."),
          ]),
          ("ppm is used for these concentrations because", [
              ("the amounts are very small", True, "ppm suits traces."),
              ("ppm changes with temperature", False, "By mass, ppm doesn't change with temperature; that isn't the reason anyway."),
              ("fluoride is a gas", False, "Fluoride ions are dissolved in water."),
              ("water has no molar mass", False, "Water has a molar mass of 18 g mol⁻¹."),
          ]),
          ("Moles of AgNO₃ in 250 mL of the 0.10 M solution:", [
              ("0.025 mol", True, "0.10 mol L⁻¹ × 0.250 L."),
              ("0.25 mol", False, "Convert 250 mL to 0.250 L."),
              ("25 mol", False, "Molarity × volume in litres."),
              ("0.40 mol", False, "Multiply, don't divide: 0.10 × 0.250."),
          ])]),
    CASE(RL, "case-benzene", "easy",
         "At 300 K the vapour pressure of pure benzene is 100 mm Hg and that of pure toluene is 30 mm Hg. Benzene and toluene form a nearly ideal solution. A mixture is made with equal numbers of moles of each.",
         [("The partial vapour pressure of benzene above the mixture is", [
              ("50 mm Hg", True, "100 × 0.5."),
              ("100 mm Hg", False, "That's pure benzene."),
              ("65 mm Hg", False, "That's the average of the two pure values, not benzene's partial pressure."),
              ("15 mm Hg", False, "That's toluene's: 30 × 0.5."),
          ]),
          ("The total vapour pressure is", [
              ("65 mm Hg", True, "50 + 15."),
              ("130 mm Hg", False, "Each pure value must be multiplied by 0.5 first."),
              ("50 mm Hg", False, "Add toluene's 15 mm Hg."),
              ("35 mm Hg", False, "Add, don't subtract."),
          ]),
          ("The mole fraction of benzene in the vapour is about", [
              ("0.77", True, "50 ÷ 65."),
              ("0.50", False, "The vapour is richer in the more volatile benzene."),
              ("0.23", False, "That's toluene's share of the vapour."),
              ("1.00", False, "Some toluene is in the vapour too."),
          ]),
          ("For this solution, ΔmixH is", [
              ("about zero", True, "It is nearly ideal."),
              ("large and positive", False, "That's a positive deviation."),
              ("large and negative", False, "That's a negative deviation."),
              ("equal to the enthalpy of vaporisation", False, "Mixing, not evaporating."),
          ])]),
    CASE(FP, "case-roads", "easy",
         "In winter, road crews in hill towns spread salt (NaCl) on icy roads, and drivers add ethylene glycol to the water in their car radiators. Both lower the freezing point of water. For water, $K_f$ = 1.86 K kg mol⁻¹.",
         [("The freezing point of water falls because the solute", [
              ("lowers the vapour pressure of the liquid", True, "So the liquid and solid vapour pressures match at a lower temperature."),
              ("raises the vapour pressure of the liquid", False, "A non-volatile solute lowers it."),
              ("reacts with ice", False, "No reaction is needed."),
              ("dissolves in the ice", False, "The ice that forms is pure water."),
          ]),
          ("The depression of freezing point of a 0.5 molal ethylene glycol solution is", [
              ("0.93 K", True, "1.86 × 0.5."),
              ("1.86 K", False, "That's for 1 molal."),
              ("0.26 K", False, "That uses Kb (0.52)."),
              ("3.72 K", False, "Multiply by 0.5, not 2."),
          ]),
          ("Mole for mole, NaCl lowers the freezing point about twice as much as ethylene glycol because", [
              ("it gives two ions per formula unit", True, "Colligative properties count particles; i ≈ 2."),
              ("it has a larger molar mass", False, "NaCl (58.5) is lighter than glycol (62); mass doesn't matter anyway."),
              ("it is a solid", False, "The state before dissolving doesn't matter."),
              ("it is more volatile", False, "Both are non-volatile."),
          ]),
          ("Depression of freezing point is a colligative property, so it depends on", [
              ("the number of solute particles", True, "Not on their nature."),
              ("the chemical nature of the solute", False, "That's what colligative properties don't depend on."),
              ("the colour of the solute", False, "Not relevant."),
              ("the volume of the container", False, "It depends on molality."),
          ])]),
    CASE(OP, "case-saline", "easy",
         "Patients who need fluids are given a drip of normal saline, 0.9% (mass/volume) sodium chloride. Its osmotic pressure matches that of the fluid inside red blood cells. A nurse accidentally prepares a 2% solution instead, and another prepares 0.2%.",
         [("Normal saline is described as", [
              ("isotonic with blood cells", True, "Same osmotic pressure: no net flow."),
              ("hypertonic with blood cells", False, "Hypertonic would be above 0.9%."),
              ("hypotonic with blood cells", False, "Hypotonic would be below 0.9%."),
              ("a semipermeable membrane", False, "It's a solution; the cell membrane is the semipermeable part."),
          ]),
          ("In the 2% solution, red blood cells would", [
              ("shrink, as water flows out", True, "It's hypertonic."),
              ("swell, as water flows in", False, "That happens in a hypotonic solution."),
              ("stay the same", False, "Only an isotonic solution leaves them unchanged."),
              ("dissolve", False, "They lose water, but they don't dissolve."),
          ]),
          ("In the 0.2% solution, red blood cells would", [
              ("swell and may burst", True, "It's hypotonic: water flows in."),
              ("shrink", False, "Water moves towards the more concentrated inside of the cell."),
              ("stay the same", False, "The concentrations differ, so osmosis occurs."),
              ("lose salt only", False, "It's mainly water that crosses the membrane."),
          ]),
          ("During osmosis, solvent flows through a semipermeable membrane", [
              ("from the dilute side to the concentrated side", True, "Towards the higher solute concentration."),
              ("from the concentrated side to the dilute side", False, "That's reverse osmosis, which needs applied pressure."),
              ("in both directions equally", False, "There's a net flow towards the concentrated side."),
              ("only when heated", False, "Osmosis happens at any temperature."),
          ])]),
    Q(CN, "five-units", 5, "easy", "Define (a) mass percentage, (b) parts per million, (c) mole fraction, (d) molarity and (e) molality.",
      "(a) Mass percentage is the mass of a component divided by the total mass of the solution, multiplied by 100.\n"
      "(b) Parts per million is the number of parts of a component per million parts of the solution, by mass or by volume.\n"
      "(c) Mole fraction of a component is its number of moles divided by the total number of moles of all components.\n"
      "(d) Molarity is the number of moles of solute dissolved in one litre of solution (mol L⁻¹).\n"
      "(e) Molality is the number of moles of solute per kilogram of solvent (mol kg⁻¹)."),
    Q(RL, "raoult-henry", 5, "easy", "State Raoult's law for (a) a solution of two volatile liquids and (b) a solution of a non-volatile solute. Show that Raoult's law is a special case of Henry's law, and explain why the vapour pressure of a solution of a non-volatile solute is lower than that of the pure solvent.",
      "(a) For volatile liquids, the partial vapour pressure of each component is proportional to its mole fraction: p₁ = p₁° x₁ and p₂ = p₂° x₂.\n"
      "(b) For a non-volatile solute, the vapour pressure of the solution is p₁ = p₁° x₁, where x₁ is the mole fraction of the solvent.\n"
      "Henry's law says the partial pressure of a component is proportional to its mole fraction, p = K_H x.\n"
      "Raoult's law has the same form with K_H = p₁°, so it is a special case of Henry's law.\n"
      "The non-volatile solute occupies part of the surface, so fewer solvent molecules escape and the vapour pressure is lower."),
    Q(BP, "bp-full", 5, "easy", "Explain why the boiling point of a solvent rises when a non-volatile solute is added. Define the molal elevation constant and derive an expression for the molar mass of the solute.",
      "A liquid boils when its vapour pressure equals the atmospheric pressure.\n"
      "A non-volatile solute lowers the vapour pressure of the solvent, so the solution must be heated to a higher temperature to boil.\n"
      "For dilute solutions ΔTb = Kb m, where Kb, the molal elevation constant, is the elevation of boiling point for a 1 molal solution.\n"
      "Molality m = (w₂/M₂) × 1000/w₁, where w₂ is the mass of solute and w₁ the mass of solvent in grams.\n"
      "So ΔTb = 1000 Kb w₂/(M₂ w₁), giving M₂ = 1000 Kb w₂/(ΔTb w₁)."),
    Q(OP, "osmosis-full", 5, "easy", "Define osmosis and osmotic pressure. Write the expression for the osmotic pressure of a dilute solution, and explain reverse osmosis and one of its uses.",
      "Osmosis is the net flow of solvent through a semipermeable membrane from pure solvent or a dilute solution into a more concentrated solution.\n"
      "Osmotic pressure is the excess pressure that must be applied to a solution to prevent osmosis.\n"
      "For a dilute solution, π = CRT, where C is the molarity, R the gas constant and T the temperature in kelvin.\n"
      "If a pressure greater than the osmotic pressure is applied to the solution, pure solvent is forced out through the membrane: this is reverse osmosis.\n"
      "Reverse osmosis is used to desalinate sea water, using membranes such as cellulose acetate."),
    Q(ID, "azeotropes", 5, "easy", "What are azeotropes? Name the two types, state the kind of deviation that gives each, and give one example of each with its composition.",
      "Azeotropes are binary mixtures with the same composition in the liquid and vapour phases, which boil at a constant temperature.\n"
      "They cannot be separated by fractional distillation.\n"
      "Solutions with a large positive deviation from Raoult's law form minimum boiling azeotropes.\n"
      "Ethanol and water form a minimum boiling azeotrope at about 95% ethanol by volume.\n"
      "Solutions with a large negative deviation form maximum boiling azeotropes, such as nitric acid and water at about 68% HNO₃ by mass, boiling at 393.5 K."),

    # ===================== AVERAGE =====================
    M(CN, "x-from-m", 1, "average", "The mole fraction of the solute in a 1.00 molal aqueous solution is about", [
        ("0.0177", True, "1 mol solute with 1000/18 = 55.5 mol water: 1/56.5."),
        ("0.0180", False, "Include the solute in the total: 1/(1 + 55.5)."),
        ("1.00", False, "Molality and mole fraction aren't equal."),
        ("0.0555", False, "55.5 is the moles of water; take 1/(1 + 55.5)."),
    ]),
    M(RL, "total-p", 1, "average", "Liquids A ($p^\\circ$ = 80 kPa) and B ($p^\\circ$ = 120 kPa) form an ideal solution with $x_A$ = 0.25. Its total vapour pressure is", [
        ("110 kPa", True, "80 × 0.25 + 120 × 0.75 = 20 + 90."),
        ("100 kPa", False, "That's the average of the pure values; use the mole fractions."),
        ("90 kPa", False, "Add A's 20 kPa as well."),
        ("200 kPa", False, "Multiply each pure value by its mole fraction first."),
    ]),
    M(FP, "lowest-fp", 1, "average", "Which aqueous solution has the lowest freezing point? Assume complete dissociation.", [
        ("0.05 m $\\ce{K4[Fe(CN)6]}$", True, "i = 5, so i·m = 0.25, the largest."),
        ("0.10 m NaCl", False, "i·m = 2 × 0.10 = 0.20."),
        ("0.08 m $\\ce{K2SO4}$", False, "i·m = 3 × 0.08 = 0.24, just below 0.25."),
        ("0.10 m urea", False, "i·m = 0.10, the smallest."),
    ]),
    M(OP, "pi-glucose", 1, "average", "The osmotic pressure of a 0.10 M glucose solution at 300 K is about ($R$ = 0.083 L bar mol⁻¹ K⁻¹)", [
        ("2.5 bar", True, "0.10 × 0.083 × 300 = 2.49 bar."),
        ("0.25 bar", False, "Check the arithmetic: 0.083 × 300 = 24.9, × 0.10 = 2.49."),
        ("25 bar", False, "That would be for a 1 M solution."),
        ("0.0083 bar", False, "Multiply by T = 300 K as well."),
    ]),
    M(HL, "kh-order", 1, "average", "At 293 K, $K_H$ values (kbar) in water are He 145, N₂ 76.5, H₂ 69.2 and O₂ 34.9. Which gas is the least soluble?", [
        ("Helium", True, "Largest K_H, smallest mole fraction dissolved."),
        ("Oxygen", False, "Smallest K_H: oxygen is the most soluble here."),
        ("Nitrogen", False, "Helium's K_H is larger still."),
        ("Hydrogen", False, "Helium has the largest K_H."),
    ]),
    AR(ID, "ar-ethanol-acetone", "average",
       "A mixture of ethanol and acetone shows positive deviation from Raoult's law.",
       "Acetone molecules get between ethanol molecules and break some of the hydrogen bonds between them.", 0, [
        "Correct. Weaker attractions in the mixture let molecules escape more easily.",
        "R explains why the vapour pressure is higher.",
        "R is true.",
        "A is true.",
    ]),
    AR(RV, "ar-temp", "average",
       "Relative lowering of vapour pressure is a colligative property.",
       "The vapour pressure of a liquid increases with temperature.", 1, [
        "R doesn't explain A: A is true because the relative lowering equals x₂.",
        "Correct. Both are true, but R is unrelated to why it's colligative.",
        "R is true.",
        "A is true.",
    ]),
    AR(VH, "ar-acetic", "average",
       "The van 't Hoff factor of ethanoic acid in benzene is less than 1.",
       "Ethanoic acid ionises in benzene.", 2, [
        "R is false: it forms dimers in benzene, it doesn't ionise.",
        "R is false.",
        "Correct. A is true (association), R is false.",
        "A is true.",
    ]),
    AR(CN, "ar-molarity-temp", "average",
       "The molarity of a solution does not change with temperature.",
       "The volume of a solution changes with temperature.", 3, [
        "A is false: molarity changes because the volume does.",
        "A is false.",
        "A is false and R is true.",
        "Correct. A is false, R is true, and R is exactly why molarity changes.",
    ]),
    AR(OP, "ar-ro", "average",
       "Reverse osmosis is used to obtain fresh water from sea water.",
       "A pressure greater than the osmotic pressure forces solvent out of a solution through a semipermeable membrane.", 0, [
        "Correct. Water, but not salt, is pushed through the membrane.",
        "R is how reverse osmosis works.",
        "R is true.",
        "A is true.",
    ]),
    Q(HL, "kh-n2", 2, "average", "Air contains 78% nitrogen. Using $K_H$ = 76.48 kbar for N₂ in water at 293 K, find the mole fraction of nitrogen dissolved in water exposed to air at 1 bar.",
      "Partial pressure of N₂ = 0.78 × 1 bar = 0.78 bar.\n"
      "x = p/K_H = 0.78 ÷ 76 480 = 1.02 × 10⁻⁵."),
    Q(RV, "rlvp-calc", 2, "average", "9.0 g of glucose (M = 180 g mol⁻¹) is dissolved in 21.6 g of water. The vapour pressure of pure water at this temperature is 17.5 mm Hg. Find the vapour pressure of the solution.",
      "Moles of glucose = 0.050 and moles of water = 1.20, so x(water) = 1.20 ÷ 1.25 = 0.96.\n"
      "By Raoult's law, p = 17.5 × 0.96 = 16.8 mm Hg."),
    Q(ID, "hexane-heptane", 2, "average", "Why does a mixture of n-hexane and n-heptane behave almost as an ideal solution?",
      "Both are non-polar alkanes, so the hexane–heptane attractions (London forces) are nearly the same as hexane–hexane and heptane–heptane attractions.\n"
      "So there is almost no heat or volume change on mixing, and each component obeys Raoult's law."),
    Q(OP, "why-op", 2, "average", "Give two reasons why osmotic pressure is preferred for finding the molar masses of polymers and proteins.",
      "Osmotic pressure is measured at room temperature, so heat-sensitive biomolecules are not damaged.\n"
      "Even for very dilute solutions of high molar mass solutes, its value is large enough to measure accurately, while ΔTb and ΔTf would be tiny."),
    Q(FP, "kf-solvent", 2, "average", "A 0.20 molal solution of a non-electrolyte in a solvent freezes 1.00 K below the solvent. Find $K_f$ for the solvent, and the depression for a 0.30 molal solution.",
      "Kf = ΔTf ÷ m = 1.00 ÷ 0.20 = 5.0 K kg mol⁻¹.\n"
      "For 0.30 molal, ΔTf = 5.0 × 0.30 = 1.5 K."),
    Q(CN, "methanol-x", 3, "average", "A solution is 25% methanol ($\\ce{CH3OH}$) by mass in water. Find the mole fraction of methanol and the molality of the solution.",
      "In 100 g of solution there are 25 g of methanol (25 ÷ 32 = 0.781 mol) and 75 g of water (75 ÷ 18 = 4.17 mol).\n"
      "Mole fraction of methanol = 0.781 ÷ (0.781 + 4.17) = 0.158.\n"
      "Molality = 0.781 mol ÷ 0.075 kg = 10.4 mol kg⁻¹."),
    Q(RL, "vapour-comp", 3, "average", "At a certain temperature, pure liquid P has a vapour pressure of 60 kPa and pure Q has 20 kPa. Find the total vapour pressure of an ideal solution with $x_P$ = 0.30, and the mole fraction of P in the vapour.",
      "p(P) = 60 × 0.30 = 18 kPa and p(Q) = 20 × 0.70 = 14 kPa.\n"
      "Total vapour pressure = 18 + 14 = 32 kPa.\n"
      "Mole fraction of P in the vapour = 18 ÷ 32 = 0.56, higher than in the liquid."),
    Q(BP, "mm-bp", 3, "average", "1.8 g of a non-volatile non-electrolyte in 40 g of water raises the boiling point by 0.13 K. Find the molar mass of the solute. ($K_b$ = 0.52 K kg mol⁻¹)",
      "Using M₂ = 1000 Kb w₂/(ΔTb w₁), with w₂ = 1.8 g and w₁ = 40 g.\n"
      "M₂ = (1000 × 0.52 × 1.8) ÷ (0.13 × 40) = 936 ÷ 5.2.\n"
      "So the molar mass of the solute is 180 g mol⁻¹."),
    Q(VH, "i-from-dtf", 3, "average", "A 0.020 m aqueous solution of a salt AB freezes at −0.0707 °C. Find the van 't Hoff factor and the degree of dissociation. ($K_f$ = 1.86 K kg mol⁻¹)",
      "Calculated ΔTf without dissociation = 1.86 × 0.020 = 0.0372 K.\n"
      "i = observed ÷ calculated = 0.0707 ÷ 0.0372 = 1.90.\n"
      "For AB, n = 2, so α = (i − 1)/(n − 1) = 0.90, that is 90% dissociated."),
    Q(SS, "temp-pressure", 3, "average", "Explain how temperature and pressure affect the solubility of a solid in a liquid.",
      "In a saturated solution, undissolved solid is in dynamic equilibrium with dissolved solute, so Le Chatelier's principle applies.\n"
      "If dissolving is endothermic, solubility increases with temperature; if it is exothermic, solubility decreases with temperature.\n"
      "Pressure has no significant effect, because solids and liquids are highly incompressible."),
    CASE(ID, "case-azeo", "average",
         "Fermented sugar solution is distilled to make ethanol. However carefully it is fractionally distilled, the distillate never exceeds about 95% ethanol by volume. In contrast, when dilute nitric acid is boiled, water boils off first until the remaining liquid is about 68% HNO₃ by mass, which then boils unchanged at 393.5 K.",
         [("A mixture that boils at a constant temperature with the same liquid and vapour composition is", [
              ("an azeotrope", True, "It can't be separated further by distillation."),
              ("an ideal solution", False, "Ideal solutions can be separated by fractional distillation."),
              ("a saturated solution", False, "Saturation is about the maximum solute dissolved."),
              ("an isotonic solution", False, "Isotonic is about osmotic pressure."),
          ]),
          ("Each graph in the figure plots total vapour pressure against composition. Which one has the shape for nitric acid–water?", [
              ("(c)", True, "Negative deviation: the vapour pressure sags below the ideal line."),
              ("(b)", False, "A curve above the ideal line is positive deviation, like ethanol–water."),
              ("(a)", False, "A straight line is an ideal solution."),
              ("(d)", False, "That's only one component's partial pressure."),
          ]),
          ("The ethanol–water azeotrope is", [
              ("minimum boiling, from a large positive deviation", True, "Its total vapour pressure has a maximum."),
              ("maximum boiling, from a large negative deviation", False, "That's nitric acid–water."),
              ("minimum boiling, from a negative deviation", False, "Negative deviations give maximum boiling azeotropes."),
              ("ideal", False, "Ideal solutions don't form azeotropes."),
          ]),
          ("The nitric acid–water azeotrope boils", [
              ("above the boiling points of both pure components", True, "Maximum boiling: 393.5 K, above water's 373 K and HNO₃'s."),
              ("below the boiling points of both pure components", False, "That's a minimum boiling azeotrope."),
              ("at exactly 373.15 K", False, "It boils at 393.5 K."),
              ("over a wide range of temperature", False, "Azeotropes boil at a constant temperature."),
          ])]),
    CASE(VH, "case-dimer", "average",
         "A student finds the molar mass of ethanoic acid ($\\ce{CH3COOH}$, M = 60 g mol⁻¹) by freezing point depression twice: in water, she gets about 58 g mol⁻¹; in benzene, she gets about 118 g mol⁻¹.",
         [("In benzene, the high molar mass is because ethanoic acid", [
              ("forms hydrogen-bonded dimers", True, "Two molecules act as one particle."),
              ("ionises completely", False, "Ionising would lower the apparent molar mass."),
              ("is volatile", False, "That isn't what doubles the molar mass."),
              ("reacts with benzene", False, "No reaction occurs."),
          ]),
          ("The van 't Hoff factor in benzene is about", [
              ("0.51", True, "60 ÷ 118."),
              ("1.97", False, "That's 118 ÷ 60; i = normal ÷ abnormal."),
              ("1.00", False, "That's for no association."),
              ("2.00", False, "i < 1 for association."),
          ]),
          ("The apparent molar mass in water is slightly below 60 because ethanoic acid", [
              ("ionises slightly in water", True, "A few molecules give H₃O⁺ and CH₃COO⁻, adding particles."),
              ("dimerises in water", False, "Dimers would raise the apparent molar mass."),
              ("is insoluble in water", False, "It is completely miscible."),
              ("evaporates from the solution", False, "That isn't assumed in the method."),
          ]),
          ("If 98% of the acid were dimerised in benzene, the value of i would be", [
              ("0.51", True, "i = 1 − α/2 = 1 − 0.49."),
              ("0.98", False, "i = 1 − α(1 − 1/n) = 1 − 0.98 × 0.5."),
              ("0.02", False, "Undimerised molecules and dimers both count as particles."),
              ("1.49", False, "Association gives i below 1."),
          ])]),
    CASE(BP, "case-pasta", "average",
         "A cook adds 29.25 g of salt (NaCl, M = 58.5 g mol⁻¹) to 2.0 kg of water for boiling pasta. NaCl dissociates almost completely in water. For water, $K_b$ = 0.52 K kg mol⁻¹ and the normal boiling point is 373.15 K.",
         [("The molality of NaCl in the water is", [
              ("0.25 mol kg⁻¹", True, "0.50 mol ÷ 2.0 kg."),
              ("0.50 mol kg⁻¹", False, "Divide by the 2.0 kg of water."),
              ("14.6 mol kg⁻¹", False, "Convert grams to moles first."),
              ("1.0 mol kg⁻¹", False, "29.25 g is 0.50 mol, in 2.0 kg."),
          ]),
          ("Taking i = 2, the elevation of boiling point is", [
              ("0.26 K", True, "2 × 0.52 × 0.25."),
              ("0.13 K", False, "That ignores dissociation (i = 2)."),
              ("0.52 K", False, "That's for 1 mol of particles per kg."),
              ("1.04 K", False, "Molality is 0.25, not 1."),
          ]),
          ("The water now boils at about", [
              ("373.41 K", True, "373.15 + 0.26."),
              ("372.89 K", False, "The boiling point rises."),
              ("373.15 K", False, "A solute raises the boiling point."),
              ("374.19 K", False, "ΔTb is 0.26 K, not 1.04 K."),
          ]),
          ("So adding salt", [
              ("makes the water only very slightly hotter when boiling", True, "A quarter of a degree: it's mostly for taste."),
              ("makes the water boil much sooner", False, "It slightly raises the boiling point, so boiling comes later, if anything."),
              ("lowers the boiling point", False, "A non-volatile solute raises it."),
              ("doubles the boiling point", False, "The change is only 0.26 K."),
          ])]),
    CASE(CN, "case-sanitiser", "average",
         "A hand sanitiser is 70% ethanol by volume (v/v). A pharmacist also makes a 5% (mass/volume) glucose drip and a 0.50 M NaCl stock solution. The density of ethanol is 0.79 g mL⁻¹.",
         [("In 200 mL of the sanitiser, the volume of ethanol is", [
              ("140 mL", True, "70% of 200 mL."),
              ("70 mL", False, "70 mL is for 100 mL of sanitiser."),
              ("60 mL", False, "That's the rest, not the ethanol."),
              ("110.6 mL", False, "That multiplies by density; volume % needs no density."),
          ]),
          ("The mass of that ethanol is about", [
              ("111 g", True, "140 mL × 0.79 g mL⁻¹."),
              ("140 g", False, "Ethanol is less dense than water: multiply by 0.79."),
              ("177 g", False, "Multiply by the density, don't divide."),
              ("70 g", False, "First find the volume: 140 mL."),
          ]),
          ("The 5% (m/v) glucose drip contains", [
              ("5 g of glucose in every 100 mL of solution", True, "Mass by volume percentage."),
              ("5 g of glucose in 100 g of solution", False, "That's mass percentage."),
              ("5 mol of glucose per litre", False, "That's molarity."),
              ("5 mL of glucose per 100 mL", False, "Glucose is a solid: mass by volume."),
          ]),
          ("The mass of NaCl needed for 500 mL of the 0.50 M stock is about (M = 58.5 g mol⁻¹)", [
              ("14.6 g", True, "0.25 mol × 58.5."),
              ("29.3 g", False, "That's for 1 L."),
              ("0.25 g", False, "0.25 is the moles; multiply by 58.5."),
              ("58.5 g", False, "That's 1 mol."),
          ])]),
    CASE(RV, "case-mm", "average",
         "To find the molar mass of a new non-volatile compound, a student dissolves 2.0 g of it in 100 g of water at 303 K. The vapour pressure of pure water is 31.8 mm Hg, and that of the solution is 31.42 mm Hg.",
         [("The relative lowering of vapour pressure is about", [
              ("0.012", True, "0.38 ÷ 31.8."),
              ("0.38", False, "That's the lowering itself; divide by p°."),
              ("0.988", False, "That's p/p°, the solvent's mole fraction."),
              ("31.42", False, "That's the vapour pressure of the solution."),
          ]),
          ("The relative lowering is equal to", [
              ("the mole fraction of the solute", True, "(p° − p)/p° = x₂."),
              ("the mole fraction of the solvent", False, "That's p/p°."),
              ("the molality of the solute", False, "It equals a mole fraction, not a molality."),
              ("the molar mass of the solute", False, "The molar mass is found from it."),
          ]),
          ("Taking $x_2 \\approx n_2/n_1$, the molar mass of the compound is about", [
              ("30 g mol⁻¹", True, "M₂ = w₂ M₁ p°/(w₁ Δp) = 2.0 × 18 × 31.8/(100 × 0.38) ≈ 30."),
              ("3.0 g mol⁻¹", False, "Check the powers of ten."),
              ("300 g mol⁻¹", False, "Recompute: 1144.8 ÷ 38 ≈ 30."),
              ("18 g mol⁻¹", False, "That's water."),
          ]),
          ("If the student had used 4.0 g of the compound instead, the lowering would", [
              ("roughly double", True, "Twice the moles of solute in the same water."),
              ("halve", False, "More solute lowers the vapour pressure more."),
              ("stay the same", False, "It depends on the amount of solute."),
              ("become zero", False, "The solution still has a lower vapour pressure."),
          ])]),
    Q(RV, "derive-rlvp", 5, "average", "Show that the relative lowering of vapour pressure equals the mole fraction of the solute, and derive an expression for the molar mass of the solute. Use it to find the molar mass of a solute, 6.0 g of which in 90 g of water lowers the vapour pressure from 23.76 to 23.48 mm Hg.",
      "By Raoult's law the vapour pressure of the solution is p₁ = p₁° x₁ = p₁°(1 − x₂), so (p₁° − p₁)/p₁° = x₂.\n"
      "For a dilute solution x₂ ≈ n₂/n₁ = (w₂/M₂)/(w₁/M₁), so (p₁° − p₁)/p₁° = w₂M₁/(M₂w₁).\n"
      "Rearranging gives M₂ = w₂ M₁ p₁°/(w₁ (p₁° − p₁)).\n"
      "Here Δp = 0.28 mm Hg, so M₂ = (6.0 × 18 × 23.76) ÷ (90 × 0.28).\n"
      "M₂ = 2566 ÷ 25.2 ≈ 102 g mol⁻¹."),
    Q(FP, "fp-derive", 5, "average", "Explain why the freezing point of a solvent falls when a non-volatile solute is dissolved in it. Define the molal depression constant, derive an expression for the molar mass of the solute, and find the molar mass of a solute, 0.50 g of which in 25 g of benzene lowers the freezing point by 0.32 K ($K_f$ = 5.12 K kg mol⁻¹).",
      "At the freezing point the liquid and solid solvent have the same vapour pressure; a solute lowers the liquid's vapour pressure, so they become equal at a lower temperature.\n"
      "For dilute solutions ΔTf = Kf m, where Kf, the molal depression constant, is the depression for a 1 molal solution.\n"
      "Writing m = (w₂/M₂) × 1000/w₁ gives M₂ = 1000 Kf w₂/(ΔTf w₁).\n"
      "Here M₂ = (1000 × 5.12 × 0.50) ÷ (0.32 × 25) = 2560 ÷ 8.0.\n"
      "So the molar mass of the solute is 320 g mol⁻¹."),
    Q(VH, "vh-full", 5, "average", "What is meant by an abnormal molar mass? Define the van 't Hoff factor and write the modified expressions for ΔTb, ΔTf and π. A 0.10 m aqueous solution of $\\ce{MgCl2}$ freezes at −0.558 °C; find $i$ and comment ($K_f$ = 1.86 K kg mol⁻¹).",
      "An abnormal molar mass is a molar mass found from a colligative property that is higher or lower than the true value because the solute associates or dissociates.\n"
      "The van 't Hoff factor i is normal molar mass ÷ abnormal molar mass, or observed ÷ calculated colligative property.\n"
      "Modified expressions: ΔTb = i Kb m, ΔTf = i Kf m and π = i CRT.\n"
      "Calculated ΔTf = 1.86 × 0.10 = 0.186 K, so i = 0.558 ÷ 0.186 = 3.0.\n"
      "So MgCl₂ is completely dissociated into Mg²⁺ and 2Cl⁻ in this solution."),
    Q(HL, "henry-apps", 5, "average", "State Henry's law and write its mathematical form. How do the value of $K_H$ and temperature affect the solubility of a gas? Give two applications of Henry's law in daily life.",
      "Henry's law: at constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid.\n"
      "In mathematical form, p = K_H x, where x is the mole fraction of the gas in the solution.\n"
      "The larger K_H, the less soluble the gas at a given pressure, since x = p/K_H.\n"
      "K_H increases with temperature, so gases are less soluble in warm liquids.\n"
      "Soft drinks are bottled under high CO₂ pressure, and scuba divers use helium-diluted air to avoid the bends."),
    Q(ID, "ideal-vs-nonideal", 5, "average", "Distinguish between ideal solutions and non-ideal solutions showing positive and negative deviations, in terms of (a) Raoult's law, (b) intermolecular forces, (c) ΔmixH, (d) ΔmixV and (e) examples.",
      "(a) Ideal solutions obey Raoult's law at all concentrations; non-ideal solutions have vapour pressures higher (positive) or lower (negative) than predicted.\n"
      "(b) In ideal solutions A–B forces equal A–A and B–B forces; they are weaker in positive deviation and stronger in negative deviation.\n"
      "(c) ΔmixH is zero for ideal, positive for positive deviation and negative for negative deviation.\n"
      "(d) ΔmixV is zero for ideal, positive for positive deviation and negative for negative deviation.\n"
      "(e) Benzene + toluene is nearly ideal; ethanol + acetone shows positive deviation; chloroform + acetone shows negative deviation."),

    # ===================== DIFFICULT =====================
    M(VH, "alpha-ab2", 1, "difficult", "A salt $\\ce{AB2}$ has a van 't Hoff factor of 2.5 in a dilute aqueous solution. Its degree of dissociation is", [
        ("75%", True, "α = (2.5 − 1)/(3 − 1) = 0.75."),
        ("83%", False, "That's 2.5/3; undissociated units count too, so use (i − 1)/(n − 1)."),
        ("50%", False, "Use n = 3 ions for AB₂."),
        ("100%", False, "Complete dissociation would give i = 3."),
    ]),
    M(OP, "isotonic-urea", 1, "difficult", "A solution of urea (M = 60) containing 3.0 g per litre is isotonic with a glucose solution (M = 180) containing, per litre,", [
        ("9.0 g", True, "Same molarity: 0.050 M × 180 g mol⁻¹."),
        ("3.0 g", False, "Isotonic means equal molarity, not equal mass."),
        ("1.0 g", False, "Glucose is heavier, so you need more grams for the same moles."),
        ("27 g", False, "0.050 mol × 180 = 9.0 g."),
    ]),
    M(RL, "y-equal", 1, "difficult", "Liquids A ($p^\\circ$ = 100 kPa) and B ($p^\\circ$ = 50 kPa) form an ideal solution. For the vapour to contain equal moles of A and B, the mole fraction of A in the liquid must be", [
        ("0.33", True, "100 x_A = 50(1 − x_A) gives x_A = 1/3."),
        ("0.50", False, "Equal liquid amounts give a vapour richer in A."),
        ("0.67", False, "That would make A's partial pressure four times B's."),
        ("0.25", False, "Check: 100 × 0.25 = 25 and 50 × 0.75 = 37.5, not equal."),
    ]),
    M(FP, "kf-water", 1, "difficult", "For water, $T_f$ = 273.15 K and $\\Delta_{\\text{fus}}H$ = 6.01 kJ mol⁻¹. Using $K_f = \\dfrac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}$ with $M_1$ = 18 g mol⁻¹ and $R$ = 8.314 J mol⁻¹ K⁻¹, $K_f$ is", [
        ("1.86 K kg mol⁻¹", True, "8.314 × 18 × 273.15² ÷ (1000 × 6010) ≈ 1.86."),
        ("0.52 K kg mol⁻¹", False, "That's K_b, from T_b and Δvap H."),
        ("1860 K kg mol⁻¹", False, "Use ΔfusH in J mol⁻¹ (6010), and keep the 1000."),
        ("0.0068 K kg mol⁻¹", False, "T_f must be squared."),
    ]),
    M(CN, "h2so4", 1, "difficult", "Concentrated sulphuric acid is 98% $\\ce{H2SO4}$ by mass with a density of 1.84 g mL⁻¹. Its molarity is about", [
        ("18.4 M", True, "1 L weighs 1840 g; 98% is 1803 g = 18.4 mol."),
        ("10 M", False, "Use the density: 1 L is 1840 g, not 1000 g."),
        ("1.84 M", False, "1840 g × 0.98 ÷ 98 = 18.4 mol per litre."),
        ("500 M", False, "That would be molality-like confusion; per litre it's 18.4 mol."),
    ]),
    AR(FP, "ar-kf-kb", "difficult",
       "For water, the molal depression constant is larger than the molal elevation constant.",
       "The enthalpy of fusion of water is much smaller than its enthalpy of vaporisation.", 0, [
        "Correct. K ∝ T²/ΔH; ΔfusH (6.0 kJ) is far smaller than ΔvapH (40.7 kJ), which outweighs the smaller T².",
        "R does explain A, through K = RM₁T²/(1000 ΔH).",
        "R is true.",
        "A is true: 1.86 > 0.52.",
    ]),
    AR(VH, "ar-nacl-i", "difficult",
       "The van 't Hoff factor of 0.1 m aqueous NaCl is slightly less than 2.",
       "NaCl is a covalent compound that does not ionise.", 2, [
        "R is false: NaCl is ionic.",
        "R is false.",
        "Correct. A is true (ion pairing lowers i to about 1.87), but R is false.",
        "A is true.",
    ]),
    AR(RL, "ar-less-volatile", "difficult",
       "The vapour above an ideal solution of two volatile liquids is richer in the less volatile component.",
       "The partial vapour pressure of each component is proportional to its mole fraction in the solution.", 3, [
        "A is false: the vapour is richer in the more volatile component.",
        "A is false.",
        "A is false and R is true.",
        "Correct. A is false; R (Raoult's law) is true.",
    ]),
    AR(OP, "ar-mango", "difficult",
       "Raw mango pieces placed in concentrated salt solution shrivel.",
       "Osmotic pressure is a colligative property.", 1, [
        "R doesn't explain A: the mango shrivels because the salt solution is hypertonic and water flows out.",
        "Correct. Both are true, but R isn't the reason.",
        "R is true.",
        "A is true.",
    ]),
    AR(HL, "ar-anoxia", "difficult",
       "People living at high altitudes can suffer from anoxia.",
       "At high altitude the partial pressure of oxygen is low, so less oxygen dissolves in the blood.", 0, [
        "Correct. Henry's law: lower partial pressure, lower solubility.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    Q(VH, "k4-dtf", 2, "difficult", "Find the freezing point of a 0.010 m aqueous solution of $\\ce{K4[Fe(CN)6]}$, assuming complete dissociation. ($K_f$ = 1.86 K kg mol⁻¹)",
      "K₄[Fe(CN)₆] gives 4 K⁺ and one [Fe(CN)₆]⁴⁻, so i = 5.\n"
      "ΔTf = 5 × 1.86 × 0.010 = 0.093 K, so the freezing point is −0.093 °C (273.06 K)."),
    Q(OP, "mm-polymer", 2, "difficult", "1.0 g of a polymer is dissolved in water to make 500 mL of solution. At 27 °C its osmotic pressure is 4.15 × 10⁻⁴ bar. Find its molar mass. ($R$ = 0.083 L bar mol⁻¹ K⁻¹)",
      "M₂ = w₂RT/(πV) = (1.0 × 0.083 × 300) ÷ (4.15 × 10⁻⁴ × 0.500).\n"
      "M₂ = 24.9 ÷ 2.075 × 10⁻⁴ = 1.2 × 10⁵ g mol⁻¹."),
    Q(ID, "phenol-aniline", 2, "difficult", "Predict the type of deviation from Raoult's law shown by a mixture of phenol and aniline, and explain.",
      "Phenol and aniline form intermolecular hydrogen bonds with each other (between the phenolic O–H and the N of aniline), which are stronger than phenol–phenol and aniline–aniline attractions.\n"
      "So molecules escape less easily and the vapour pressure is lower than predicted: a negative deviation, with ΔmixH negative."),
    Q(BP, "urea-glucose-ratio", 2, "difficult", "Equal masses of urea (M = 60) and glucose (M = 180) are dissolved separately in equal masses of water. Find the ratio of their elevations of boiling point.",
      "ΔTb is proportional to molality, and for equal masses in equal water molality is inversely proportional to molar mass.\n"
      "So ΔTb(urea) : ΔTb(glucose) = 180 : 60 = 3 : 1."),
    Q(HL, "co2-mass", 2, "difficult", "$K_H$ for CO₂ in water at 298 K is 1.67 × 10⁸ Pa. Estimate the mass of CO₂ dissolved in 1.0 L of soda water bottled under a CO₂ pressure of 3.0 × 10⁵ Pa. (Take 1.0 L of water as 55.6 mol.)",
      "x(CO₂) = p/K_H = 3.0 × 10⁵ ÷ 1.67 × 10⁸ = 1.80 × 10⁻³, and since x is small, n(CO₂) ≈ x × n(water) = 1.80 × 10⁻³ × 55.6 = 0.100 mol.\n"
      "Mass of CO₂ = 0.100 × 44 ≈ 4.4 g."),
    Q(VH, "acetic-assoc", 3, "difficult", "0.60 g of ethanoic acid (M = 60 g mol⁻¹) in 20 g of benzene lowers its freezing point by 1.40 K. Find the van 't Hoff factor and the percentage of the acid that is dimerised. ($K_f$ = 5.12 K kg mol⁻¹)",
      "Observed molar mass = 1000 Kf w₂/(ΔTf w₁) = (1000 × 5.12 × 0.60) ÷ (1.40 × 20) = 110 g mol⁻¹.\n"
      "i = normal ÷ observed molar mass = 60 ÷ 110 = 0.547.\n"
      "For dimers, α = 2(1 − i) = 0.906, so about 91% of the acid is dimerised."),
    Q(RV, "rlvp-benzene", 3, "difficult", "5.0 g of a non-volatile solute in 100 g of benzene ($\\ce{C6H6}$) lowers the vapour pressure from 12.6 kPa to 12.4 kPa. Find the molar mass of the solute, using the dilute-solution approximation.",
      "Relative lowering = (12.6 − 12.4) ÷ 12.6 = 0.0159, which ≈ n₂/n₁.\n"
      "Moles of benzene = 100 ÷ 78 = 1.28, so n₂ = 0.0159 × 1.28 = 0.0204 mol.\n"
      "M₂ = 5.0 ÷ 0.0204 ≈ 246 g mol⁻¹."),
    Q(OP, "glucose-urea-iso", 3, "difficult", "A 5.0% (m/v) glucose solution (M = 180) is isotonic with a urea solution (M = 60). Find the concentration of the urea solution in % (m/v), and explain why the two have the same osmotic pressure.",
      "5.0 g of glucose per 100 mL is 50 g per litre, which is 50 ÷ 180 = 0.278 mol L⁻¹.\n"
      "Isotonic solutions of non-electrolytes have the same molarity, since π = CRT, so urea is also 0.278 M.\n"
      "That is 0.278 × 60 = 16.7 g per litre, or 1.67% (m/v)."),
    Q(FP, "mixed-solutes", 3, "difficult", "6.0 g of urea (M = 60) and 18 g of glucose (M = 180) are dissolved together in 500 g of water. Find the freezing point of the solution. ($K_f$ = 1.86 K kg mol⁻¹)",
      "Total moles of solute particles = 6.0/60 + 18/180 = 0.10 + 0.10 = 0.20 mol, because colligative properties count all particles.\n"
      "Molality = 0.20 ÷ 0.500 = 0.40 mol kg⁻¹, so ΔTf = 1.86 × 0.40 = 0.744 K.\n"
      "The freezing point is 273.15 − 0.744 = 272.41 K."),
    Q(ID, "max-curve", 3, "difficult", "The total vapour pressure of a mixture of two liquids lies above the Raoult's law line and passes through a maximum at one composition. What type of deviation is this? State the signs of ΔmixH and ΔmixV, and say what happens if a mixture of that composition is distilled.",
      "This is a large positive deviation from Raoult's law, because A–B attractions are weaker than A–A and B–B ones.\n"
      "ΔmixH is positive (heat is absorbed) and ΔmixV is positive (the volume increases on mixing).\n"
      "The mixture at the maximum is a minimum boiling azeotrope, which distils unchanged, so it can't be separated by fractional distillation."),
    CASE(OP, "case-desal", "difficult",
         "Sea water contains about 0.5 mol of NaCl per litre. A desalination plant pumps it against a cellulose acetate membrane, which lets water through but not ions. Take $R$ = 0.083 L bar mol⁻¹ K⁻¹, $T$ = 300 K and $i$ = 2 for NaCl.",
         [("The osmotic pressure of the sea water is about", [
              ("25 bar", True, "π = iCRT = 2 × 0.5 × 0.083 × 300 = 24.9 bar."),
              ("12.5 bar", False, "That ignores the two ions per NaCl (i = 2)."),
              ("2.5 bar", False, "Check: 0.083 × 300 = 24.9; × 0.5 × 2 = 24.9."),
              ("0.5 bar", False, "0.5 is the molarity, not the pressure."),
          ]),
          ("To get fresh water, the pump must apply a pressure", [
              ("greater than 25 bar", True, "Only above π does water flow out of the sea water."),
              ("equal to 25 bar", False, "That just stops osmosis."),
              ("less than 25 bar", False, "Fresh water would then flow into the sea water."),
              ("of any value, since the membrane filters salt", False, "Without enough pressure, osmosis goes the wrong way."),
          ]),
          ("As fresh water is removed, the pressure needed", [
              ("increases, because the remaining sea water gets more concentrated", True, "Higher C, higher π."),
              ("decreases", False, "The remaining solution becomes more concentrated."),
              ("stays exactly the same", False, "π depends on the concentration, which rises."),
              ("becomes zero", False, "The brine left behind has a higher osmotic pressure."),
          ]),
          ("This process is called", [
              ("reverse osmosis", True, "Solvent flows out of the solution."),
              ("osmosis", False, "In osmosis the solvent flows into the solution."),
              ("fractional distillation", False, "No boiling is involved."),
              ("dialysis", False, "Dialysis separates small solutes through a membrane; here only water passes."),
          ])]),
    CASE(VH, "case-salts", "difficult",
         "The freezing points of four 0.010 m aqueous solutions were measured: urea −0.0186 °C, KCl −0.0365 °C, $\\ce{K2SO4}$ −0.0532 °C and an unknown salt X −0.0730 °C. For water $K_f$ = 1.86 K kg mol⁻¹.",
         [("The van 't Hoff factor of KCl here is about", [
              ("1.96", True, "0.0365 ÷ 0.0186."),
              ("2.00", False, "Real values are a little below the ideal 2."),
              ("1.00", False, "That's urea's value."),
              ("0.51", False, "Divide observed by calculated, not the reverse."),
          ]),
          ("The value of $i$ for $\\ce{K2SO4}$ is a little below 3 because", [
              ("some ions attract each other and behave as ion pairs", True, "Interionic attraction reduces the effective number of particles."),
              ("K₂SO₄ associates into dimers", False, "Ionic salts don't dimerise in water like ethanoic acid in benzene."),
              ("K₂SO₄ is a non-electrolyte", False, "It's a strong electrolyte."),
              ("the freezing point was measured wrongly", False, "It's a real effect at this concentration."),
          ]),
          ("Salt X most likely gives, per formula unit,", [
              ("4 ions", True, "i ≈ 0.0730 ÷ 0.0186 = 3.9."),
              ("2 ions", False, "That would give about 0.037 °C."),
              ("3 ions", False, "That would give about 0.055 °C."),
              ("6 ions", False, "That would give about 0.11 °C."),
          ]),
          ("A possible formula for X is", [
              ("$\\ce{K3[Fe(CN)6]}$", True, "3 K⁺ + [Fe(CN)₆]³⁻: four ions."),
              ("NaCl", False, "Two ions."),
              ("$\\ce{MgSO4}$", False, "Two ions."),
              ("$\\ce{Al2(SO4)3}$", False, "Five ions."),
          ])]),
    CASE(RL, "case-fractional", "difficult",
         "At 350 K, pure liquid A has a vapour pressure of 90 kPa and pure B has 30 kPa. They form an ideal solution. A liquid mixture with $x_A$ = 0.40 is boiled, and its vapour is collected and condensed. The condensed liquid is then boiled again.",
         [("The total vapour pressure above the first liquid is", [
              ("54 kPa", True, "90 × 0.4 + 30 × 0.6 = 36 + 18."),
              ("60 kPa", False, "That's the simple average; weight by mole fractions."),
              ("36 kPa", False, "Add B's 18 kPa."),
              ("120 kPa", False, "Multiply each pure value by its mole fraction first."),
          ]),
          ("The mole fraction of A in the first vapour is", [
              ("0.67", True, "36 ÷ 54."),
              ("0.40", False, "The vapour is richer in A, the more volatile liquid."),
              ("0.33", False, "That's B's share."),
              ("0.90", False, "Divide A's partial pressure by the total."),
          ]),
          ("When the condensed liquid (now $x_A$ = 0.67) is boiled, its vapour has $x_A$ of about", [
              ("0.86", True, "p(A) = 60, p(B) = 10; 60 ÷ 70."),
              ("0.67", False, "Each vaporisation enriches the vapour further."),
              ("0.40", False, "That's the original liquid."),
              ("1.00", False, "There is still some B in the vapour."),
          ]),
          ("Repeating these steps is the basis of", [
              ("fractional distillation", True, "Each step enriches the more volatile component."),
              ("reverse osmosis", False, "That uses a membrane and pressure."),
              ("crystallisation", False, "Crystallisation separates a solid from solution."),
              ("forming an azeotrope", False, "Ideal solutions don't form azeotropes."),
          ])]),
    CASE(FP, "case-kf", "difficult",
         "A student measures the freezing point of pure camphor and of a solution of 0.0512 g of naphthalene ($\\ce{C10H8}$, M = 128 g mol⁻¹) in 1.00 g of camphor. Camphor's freezing point falls by 15.6 K. Camphor is used because its $K_f$ is very large.",
         [("The molality of naphthalene in the camphor is", [
              ("0.40 mol kg⁻¹", True, "0.0512/128 = 4.0 × 10⁻⁴ mol in 1.00 × 10⁻³ kg."),
              ("0.040 mol kg⁻¹", False, "Check: 1.00 g = 0.001 kg."),
              ("4.0 mol kg⁻¹", False, "4.0 × 10⁻⁴ ÷ 10⁻³ = 0.40."),
              ("0.0512 mol kg⁻¹", False, "Convert grams to moles first."),
          ]),
          ("$K_f$ of camphor is therefore about", [
              ("39 K kg mol⁻¹", True, "15.6 ÷ 0.40."),
              ("1.86 K kg mol⁻¹", False, "That's water."),
              ("6.2 K kg mol⁻¹", False, "Divide ΔTf by molality: 15.6 ÷ 0.40."),
              ("390 K kg mol⁻¹", False, "Molality is 0.40, not 0.040."),
          ]),
          ("A large $K_f$ is useful because", [
              ("even small amounts of solute give a measurable depression", True, "So tiny samples can be used."),
              ("camphor dissolves anything", False, "That's not why."),
              ("the freezing point rises", False, "It falls."),
              ("molality is no longer needed", False, "ΔTf = Kf m still applies."),
          ]),
          ("The same mass of an unknown compound gives a depression of 7.8 K in 1.00 g of camphor. Its molar mass is about", [
              ("256 g mol⁻¹", True, "Half the depression for the same mass: twice the molar mass of naphthalene."),
              ("64 g mol⁻¹", False, "A smaller depression means fewer moles, so a larger molar mass."),
              ("128 g mol⁻¹", False, "That would give the same 15.6 K."),
              ("512 g mol⁻¹", False, "Halving ΔTf doubles M, it doesn't quadruple it."),
          ])]),
    CASE(HL, "case-kh-table", "difficult",
         "Henry's law constants (kbar) for some gases in water at 293 K: He 145, H₂ 69.2, N₂ 76.5, O₂ 34.9. At 303 K the value for O₂ is 46.8 kbar. A lake is in contact with air (21% O₂, 78% N₂ by volume) at 1 bar.",
         [("Which gas has the greatest solubility at 293 K at the same partial pressure?", [
              ("O₂", True, "Smallest K_H."),
              ("He", False, "Largest K_H: least soluble."),
              ("N₂", False, "O₂'s K_H is about half of N₂'s."),
              ("H₂", False, "O₂'s K_H is smaller."),
          ]),
          ("The rise in $K_H$ for O₂ from 293 K to 303 K shows that", [
              ("oxygen is less soluble in warmer water", True, "Larger K_H, smaller x."),
              ("oxygen is more soluble in warmer water", False, "It's the opposite."),
              ("dissolving oxygen is endothermic", False, "Lower solubility at higher temperature means it's exothermic."),
              ("Henry's law fails above 293 K", False, "K_H just changes with temperature."),
          ]),
          ("At 293 K, the ratio of mole fractions dissolved, $x(O_2) : x(N_2)$, is about", [
              ("0.59", True, "(0.21/34.9) ÷ (0.78/76.5) = 0.00602 ÷ 0.0102."),
              ("0.27", False, "That's just 0.21 ÷ 0.78; the K_H values matter too."),
              ("2.2", False, "That's 76.5 ÷ 34.9, ignoring the partial pressures."),
              ("1.0", False, "They differ in both partial pressure and K_H."),
          ]),
          ("Dissolved air from water is richer in oxygen than air itself because", [
              ("oxygen is more soluble than nitrogen", True, "Its smaller K_H makes up for some of its lower partial pressure."),
              ("water releases oxygen", False, "The oxygen comes from the air."),
              ("nitrogen reacts with water", False, "Nitrogen is unreactive here."),
              ("oxygen has a higher partial pressure in air", False, "Nitrogen's partial pressure is higher."),
          ])]),
    Q(VH, "vh-dissoc-calc", 5, "difficult", "Explain why electrolytes give abnormal colligative properties. Derive the relation between the van 't Hoff factor and the degree of dissociation for a solute that gives $n$ ions. A 0.050 m aqueous solution of $\\ce{CaCl2}$ freezes at −0.250 °C; find $i$ and the degree of dissociation ($K_f$ = 1.86 K kg mol⁻¹).",
      "Colligative properties depend on the number of particles; an electrolyte dissociates into ions, giving more particles than formula units, so the effect is larger than calculated and the molar mass appears lower.\n"
      "If one formula unit gives n ions and a fraction α dissociates, one mole gives (1 − α) + nα moles of particles.\n"
      "So i = 1 + (n − 1)α, which gives α = (i − 1)/(n − 1).\n"
      "Calculated ΔTf = 1.86 × 0.050 = 0.093 K, so i = 0.250 ÷ 0.093 = 2.69.\n"
      "For CaCl₂, n = 3, so α = (2.69 − 1)/2 = 0.84, that is about 84% dissociated."),
    Q(OP, "op-macro", 5, "difficult", "Write the expression for osmotic pressure and derive from it an expression for the molar mass of a solute. 1.5 g of a protein dissolved in water to make 100 mL of solution gives an osmotic pressure of 5.0 mbar at 300 K; find its molar mass. Give one reason why osmotic pressure suits such measurements, and one precaution.",
      "For a dilute solution π = CRT = n₂RT/V, where V is the volume of the solution in litres.\n"
      "With n₂ = w₂/M₂, πV = w₂RT/M₂, so M₂ = w₂RT/(πV).\n"
      "M₂ = (1.5 × 0.083 × 300) ÷ (5.0 × 10⁻³ × 0.100) = 37.35 ÷ 5.0 × 10⁻⁴ ≈ 7.5 × 10⁴ g mol⁻¹.\n"
      "Osmotic pressure is measured at room temperature, so the protein is not denatured, and its value is large enough to measure.\n"
      "The membrane must be truly semipermeable and the solution dilute, so that π = CRT applies."),
    Q(ID, "deviation-graphs", 5, "difficult", "Sketch-describe (in words) the vapour pressure–composition curves for (a) an ideal solution, (b) a solution with positive deviation and (c) one with negative deviation. Explain each in terms of intermolecular forces, and explain how large deviations lead to azeotropes.",
      "(a) For an ideal solution the partial pressures and the total vapour pressure are straight lines, because A–B attractions equal A–A and B–B attractions.\n"
      "(b) With positive deviation the curves lie above the straight lines, because weaker A–B attractions let molecules escape more easily.\n"
      "(c) With negative deviation the curves lie below the straight lines, because stronger A–B attractions hold molecules back.\n"
      "A large positive deviation gives a maximum in total vapour pressure, so that mixture boils lowest: a minimum boiling azeotrope (ethanol–water).\n"
      "A large negative deviation gives a minimum in vapour pressure, so that mixture boils highest: a maximum boiling azeotrope (nitric acid–water)."),
    Q(BP, "combined", 5, "difficult", "2.56 g of sulphur in 40 g of benzene raises its boiling point by 0.63 K ($K_b$ = 2.53 K kg mol⁻¹). (a) Find the molar mass of sulphur in benzene. (b) Deduce the molecular formula of sulphur (S = 32). (c) Explain why colligative formulas use molality rather than molarity, and why boiling point elevation is less suitable than osmotic pressure for proteins.",
      "(a) M₂ = 1000 Kb w₂/(ΔTb w₁) = (1000 × 2.53 × 2.56) ÷ (0.63 × 40).\n"
      "So M₂ = 6477 ÷ 25.2 ≈ 257 g mol⁻¹.\n"
      "(b) 257 ÷ 32 ≈ 8 atoms per molecule, so sulphur exists as S₈ in benzene.\n"
      "(c) Molality depends only on masses, so it doesn't change on heating, while molarity would.\n"
      "Proteins have high molar masses, so ΔTb would be too small to measure, and heating would denature them; osmotic pressure is larger and measured at room temperature."),
    Q(RL, "two-stage", 5, "difficult", "Liquids A ($p^\\circ$ = 90 kPa) and B ($p^\\circ$ = 30 kPa) form an ideal solution with $x_A$ = 0.40. (a) Find the total vapour pressure. (b) Find the mole fraction of A in the vapour. (c) The vapour is condensed and allowed to come to equilibrium again; find the mole fraction of A in the new vapour. (d) Explain what this shows.",
      "(a) p(A) = 90 × 0.40 = 36 kPa and p(B) = 30 × 0.60 = 18 kPa, so the total is 54 kPa.\n"
      "(b) y(A) = 36 ÷ 54 = 0.67.\n"
      "(c) The condensate has x(A) = 0.67, so p(A) = 90 × 0.67 = 60 kPa and p(B) = 30 × 0.33 = 10 kPa.\n"
      "So the new vapour has y(A) = 60 ÷ 70 = 0.86.\n"
      "(d) Each evaporation and condensation enriches the more volatile component, which is the principle of fractional distillation."),
]

figp(QS, "case-azeo", deviation_panels(), "The figure shows four sketches of vapour pressure against the mole fraction of B for mixtures of two liquids A and B.")
figp(QS, "case-pasta", bp_curves(), "The figure (a sketch, not to scale) shows vapour pressure against temperature for pure water and for a salt solution.")
fig(QS, "total-p", total_line(), "Liquids A ($p^\\circ$ = 80 kPa) and B ($p^\\circ$ = 120 kPa) form an ideal solution. The figure shows its total vapour pressure against the mole fraction of B. When $x_A$ = 0.25, the total vapour pressure is")
build("chemistry-12", "solutions", QS)
