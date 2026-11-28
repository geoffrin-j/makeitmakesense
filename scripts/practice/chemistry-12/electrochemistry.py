"""Class 12 Chemistry, Chapter 2 Electrochemistry: practice bank (108 items, 6 per form × level).
Run: python3 scripts/practice/chemistry-12/electrochemistry.py
Every numerical is recomputed in check() first."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build, fig
from figs12 import conductivity_panels, kcl_line, nernst_line, figp

GC, EP, NE, CG = "galvanic-cells", "electrode-potential", "nernst-equation", "cell-equilibrium-gibbs"
CO, MC, KL, FL = "conductance", "measuring-conductivity", "kohlrausch-law", "faradays-laws"
EL, BA, FC, CR = "electrolysis-products", "batteries", "fuel-cells", "corrosion"
F = 96500


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    lg = math.log10
    # E°cell
    assert near(0.80 + 0.76, 1.56) and near(0.80 + 2.36, 3.16) and near(0.80 + 0.25, 1.05)
    assert near(-0.44 + 0.74, 0.30) and near(0.77 - 0.54, 0.23)
    # Nernst
    assert near(-0.25 - 0.0295 * lg(100), -0.309)
    assert near(1.10 - 0.0295 * lg(0.1), 1.13)
    assert near(0.059 * lg(100), 0.118)
    assert near(3.16 - 0.0295 * lg(0.010 / 0.0010 ** 2), 3.042)
    assert near(-0.059 * 7, -0.413) and near(0.354 / 0.059, 6.0) and near(0.177 / 0.059, 3.0)
    x = 10 ** ((1.10 - 1.16) / 0.0295); assert near(x, 0.0092, 0.02)
    assert near(0.25 - 0.0295 * lg(0.01 / 0.1 ** 2), 0.25)
    assert near(1.10 - 0.0295 * lg(0.010 / 1.0), 1.159) and near(1.10 - 0.0295 * lg(1.0 / 0.010), 1.041)
    # Gibbs and K
    assert near(-2 * F * 0.50 / 1000, -96.5) and near(-2 * F * 1.05 / 1000, -202.65)
    assert near(2 * 0.30 / 0.059, 10.17) and near(10 ** (2 * 0.30 / 0.059), 1.5e10, 0.05) and near(-2 * F * 0.30 / 1000, -57.9)
    assert near(10 ** (2 * 0.059 / 0.059), 100)
    assert near(-6 * F * 0.30 / 1000, -173.7) and near(10 ** (6 * 0.30 / 0.059), 3.2e30, 0.05)
    assert near(-2 * F * 0.25 / 1000, -48.25) and near(10 ** (2 * 0.25 / 0.059), 3.0e8, 0.05)
    assert near(-1 * F * 0.23 / 1000, -22.2)
    assert near(10 ** (1 * 0.10 / 0.059), 49.3, 0.02)
    # conductivity
    assert near(50 * 0.0258, 1.29) and near(1.2 / 240, 0.005) and near(6.0e-3 * 1000 / 0.05, 120)
    assert near(1.0 / 100 * 1000 / 0.1, 100) and near(0.0025 * 520 / 260, 0.0050)
    assert near(0.0129 * 1000 / 0.1, 129)
    # Kohlrausch
    assert near(106.0 + 2 * 76.3, 258.6) and near(149.7 + 248.1 - 126.4, 271.4) and near(349.6 + 199.1, 548.7)
    a = 24.3 / 404.2; assert near(a, 0.0601) and near(0.05 * a * a / (1 - a), 1.92e-4)
    a = 11.3 / 271.4; assert near(a, 0.0416) and near(0.01 * a * a / (1 - a), 1.81e-5)
    assert near(25 / 400, 0.0625)
    a = 48.5 / 390.5; assert near(a, 0.124) and near(0.001 * a * a / (1 - a), 1.76e-5, 0.02)
    # Faraday
    assert near(1930 / F * 108, 2.16) and near(1.30 / 65 * 2 * F / 2.0, 1930)
    assert near(0.01 / 2 * 63.5, 0.3175) and near(0.01 / 2 * 65.4, 0.327)
    assert near(0.10 * 6 * F, 57900) and near(57900 / 5.0 / 3600, 3.2, 0.02)
    e = 0.5 * 3600 / F; assert near(e / 4, 0.00466) and near(e / 2, 0.00933)
    e = 2.0 * 3600 / F; assert near(e, 0.0746)
    assert near(5.0 * 3600 / F / 3 * 27, 1.68) and near(100 * 3600 * 24 / F / 3 * 27 / 1000, 0.806)
    assert near(1.0e5 * 3600 / F / 3 * 27 / 1e3, 33.6, 0.01)


check()

QS = [
    # ===================== EASY =====================
    M(GC, "bridge-fill", 1, "easy", "The salt bridge of a galvanic cell usually contains", [
        ("KCl or KNO₃ in agar gel", True, "An inert electrolyte set in a gel."),
        ("concentrated sulphuric acid", False, "That would react with the electrodes and solutions."),
        ("pure water", False, "Pure water hardly conducts."),
        ("copper wire", False, "The wire carries electrons outside; the bridge carries ions."),
    ]),
    M(EP, "she-zero", 1, "easy", "The standard electrode potential of the standard hydrogen electrode is taken as", [
        ("0.00 V at all temperatures", True, "It's the agreed reference."),
        ("0.00 V at 298 K only", False, "By convention it is zero at all temperatures."),
        ("1.00 V", False, "It's defined as zero."),
        ("−0.059 V", False, "That's −0.059 × pH for pH 1, not the SHE."),
    ]),
    M(FL, "faraday-is", 1, "easy", "One faraday is the", [
        ("charge on one mole of electrons", True, "About 96 500 C."),
        ("charge on one electron", False, "That's 1.602 × 10⁻¹⁹ C."),
        ("current needed to deposit 1 g of metal", False, "A faraday is a quantity of charge, not a current."),
        ("mass deposited by 1 C", False, "That's the electrochemical equivalent."),
    ]),
    M(BA, "lead-electrolyte", 1, "easy", "The electrolyte in a lead storage battery is", [
        ("about 38% sulphuric acid", True, "H₂SO₄ takes part in the reaction."),
        ("a paste of NH₄Cl and ZnCl₂", False, "That's the dry cell."),
        ("concentrated KOH", False, "That's used in the mercury cell and fuel cells."),
        ("molten NaCl", False, "Molten NaCl is electrolysed to make sodium."),
    ]),
    M(CO, "kappa-unit", 1, "easy", "The SI unit of conductivity is", [
        ("S m⁻¹", True, "Siemens per metre."),
        ("S m² mol⁻¹", False, "That's molar conductivity."),
        ("Ω m", False, "That's resistivity."),
        ("S", False, "That's conductance."),
    ]),
    M(CR, "rust-formula", 1, "easy", "Rust is", [
        ("$\\ce{Fe2O3.xH2O}$", True, "Hydrated iron(III) oxide."),
        ("$\\ce{FeO}$", False, "Rust contains iron(III), and water."),
        ("$\\ce{Fe3O4}$", False, "That's magnetite, not rust."),
        ("$\\ce{Fe(OH)2}$", False, "Fe²⁺ is oxidised further to iron(III) in rust."),
    ]),
    AR(GC, "ar-electrons", "easy",
       "In a galvanic cell, electrons flow from the anode to the cathode through the external circuit.",
       "Oxidation at the anode releases electrons.", 0, [
        "Correct. Electrons released at the anode travel through the wire to the cathode.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(FC, "ar-clean", "easy",
       "The hydrogen–oxygen fuel cell is pollution free.",
       "The only product of the hydrogen–oxygen fuel cell is water.", 0, [
        "Correct. Water is harmless.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CO, "ar-temp", "easy",
       "The conductivity of an electrolyte solution increases with temperature.",
       "The SI unit of conductivity is S m⁻¹.", 1, [
        "R doesn't explain A: ions move faster when warm.",
        "Correct. Both are true, but the unit is irrelevant to the temperature effect.",
        "R is true.",
        "A is true.",
    ]),
    AR(BA, "ar-dry", "easy",
       "The dry cell is a primary cell.",
       "The dry cell can be recharged by passing current through it in the opposite direction.", 2, [
        "R is false: a dry cell can't be recharged.",
        "R is false.",
        "Correct. A is true; R is false, which is exactly why it's primary.",
        "A is true.",
    ]),
    AR(EP, "ar-intensive", "easy",
       "The standard electrode potential of a half-cell doubles when its half-equation is multiplied by 2.",
       "Standard electrode potential is an intensive property.", 3, [
        "A is false: E° doesn't change.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false because E° is intensive (R).",
    ]),
    AR(CR, "ar-saline", "easy",
       "Iron corrodes faster in salty water than in pure water.",
       "Dissolved salts make the water a better electrolyte, speeding up the electrochemical process.", 0, [
        "Correct. Corrosion is electrochemical, so a better electrolyte speeds it up.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    Q(GC, "anode-cathode", 2, "easy", "Define the anode and cathode of a galvanic cell and give the sign of each.",
      "The anode is the electrode where oxidation occurs; in a galvanic cell it is negative.\n"
      "The cathode is the electrode where reduction occurs; in a galvanic cell it is positive."),
    Q(EP, "she", 2, "easy", "Describe the standard hydrogen electrode.",
      "It is a platinum electrode coated with platinum black, dipped in a solution of 1 M H⁺ ions, with pure hydrogen gas at 1 bar bubbled through it.\n"
      "Its electrode reaction is H⁺(aq) + e⁻ → ½H₂(g), and its standard potential is taken as zero at all temperatures."),
    Q(NE, "ni-electrode", 2, "easy", "Write the Nernst equation for the Ni²⁺/Ni electrode and find its potential at 298 K when [Ni²⁺] = 0.010 M ($E^\\circ$ = −0.25 V).",
      "E = E° − (0.059/2) log(1/[Ni²⁺]).\n"
      "E = −0.25 − 0.0295 × log 100 = −0.25 − 0.059 = −0.309 V."),
    Q(CO, "molar-define", 2, "easy", "Define molar conductivity. How is it related to conductivity?",
      "Molar conductivity is the conductivity of a solution divided by its molar concentration: the conducting power of all the ions produced by one mole of electrolyte.\n"
      "Λm = κ/c, or Λm (S cm² mol⁻¹) = 1000 κ (S cm⁻¹)/c (mol L⁻¹)."),
    Q(FL, "ag-mass", 2, "easy", "What mass of silver is deposited when 1930 C of charge is passed through silver nitrate solution? (Ag = 108 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "Moles of electrons = 1930 ÷ 96 500 = 0.020 mol, and Ag⁺ + e⁻ → Ag, so 0.020 mol of silver is deposited.\n"
      "Mass of silver = 0.020 × 108 = 2.16 g."),
    Q(FC, "fuel-define", 2, "easy", "What is a fuel cell? Give one advantage of fuel cells.",
      "A fuel cell is a galvanic cell that converts the energy of combustion of a fuel such as hydrogen directly into electrical energy, with the reactants supplied continuously.\n"
      "It is about 70% efficient and pollution free, since the hydrogen–oxygen cell produces only water."),
    Q(EP, "cell-calc", 3, "easy", "For the cell $\\ce{Zn(s) | Zn^2+(aq)}$ ‖ $\\ce{Ag+(aq) | Ag(s)}$, write the electrode reactions and calculate E°cell. ($E^\\circ_{\\ce{Zn^2+/Zn}}$ = −0.76 V, $E^\\circ_{\\ce{Ag+/Ag}}$ = +0.80 V)",
      "At the anode zinc is oxidised: Zn → Zn²⁺ + 2e⁻.\n"
      "At the cathode silver ions are reduced: 2Ag⁺ + 2e⁻ → 2Ag.\n"
      "E°cell = E°(cathode) − E°(anode) = 0.80 − (−0.76) = 1.56 V."),
    Q(BA, "dry-cell", 3, "easy", "Describe the dry cell (Leclanché cell) with its electrode reactions.",
      "The anode is the zinc container, and the cathode is a carbon rod surrounded by powdered MnO₂ and carbon, in a moist paste of NH₄Cl and ZnCl₂.\n"
      "Anode: Zn(s) → Zn²⁺ + 2e⁻; cathode: MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃.\n"
      "The ammonia forms the complex [Zn(NH₃)₄]²⁺ with zinc ions, and the cell gives about 1.5 V."),
    Q(KL, "state-kohl", 3, "easy", "State Kohlrausch's law of independent migration of ions. Give an example and one application.",
      "The limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion.\n"
      "For example, Λ°(NaCl) = λ°(Na⁺) + λ°(Cl⁻).\n"
      "It is used to find Λ°m of weak electrolytes, such as ethanoic acid, which can't be found by extrapolation."),
    Q(CR, "rust-steps", 3, "easy", "Write the reactions at the anode and the cathode during rusting of iron, and the overall reaction.",
      "At the anode iron is oxidised: 2Fe(s) → 2Fe²⁺(aq) + 4e⁻.\n"
      "At the cathode oxygen is reduced: O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l).\n"
      "Overall: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O; the Fe²⁺ is then oxidised to rust, Fe₂O₃·xH₂O."),
    Q(MC, "cell-const", 3, "easy", "Define the cell constant. A conductivity cell filled with a KCl solution of conductivity 0.0258 S cm⁻¹ has a resistance of 50 Ω. Find the cell constant.",
      "The cell constant G* of a conductivity cell is the ratio l/A of the distance between the electrodes to their area.\n"
      "G* = R × κ, since κ = G*/R.\n"
      "G* = 50 × 0.0258 = 1.29 cm⁻¹."),
    Q(EL, "nacl-aq", 3, "easy", "Write the reactions at the cathode and anode, and the overall reaction, when aqueous NaCl is electrolysed with inert electrodes.",
      "Cathode: water is reduced, H₂O(l) + e⁻ → ½H₂(g) + OH⁻(aq).\n"
      "Anode: chloride is oxidised, Cl⁻(aq) → ½Cl₂(g) + e⁻ (oxygen has a high overpotential).\n"
      "Overall: NaCl(aq) + H₂O(l) → Na⁺(aq) + OH⁻(aq) + ½H₂(g) + ½Cl₂(g)."),
    CASE(GC, "case-daniell", "easy",
         "A student sets up a Daniell cell: a zinc rod in 1 M ZnSO₄ and a copper rod in 1 M CuSO₄, connected by a wire through a voltmeter and by a salt bridge of KNO₃ in agar. The voltmeter reads 1.10 V.",
         [("Which electrode is the anode?", [
              ("Zinc", True, "Zinc is oxidised."),
              ("Copper", False, "Copper ions are reduced there: it's the cathode."),
              ("The salt bridge", False, "The bridge isn't an electrode."),
              ("Both", False, "One electrode is the anode, the other the cathode."),
          ]),
          ("The reaction at the cathode is", [
              ("$\\ce{Cu^2+ + 2e- -> Cu}$", True, "Reduction."),
              ("$\\ce{Zn -> Zn^2+ + 2e-}$", False, "That's the anode."),
              ("$\\ce{Cu -> Cu^2+ + 2e-}$", False, "Copper ions are being reduced, not copper oxidised."),
              ("$\\ce{Zn^2+ + 2e- -> Zn}$", False, "Zinc is oxidised in this cell."),
          ]),
          ("If the salt bridge is removed, the reading", [
              ("drops to zero", True, "The circuit is broken."),
              ("stays at 1.10 V", False, "Without the bridge no current can flow."),
              ("doubles", False, "The circuit is broken, not strengthened."),
              ("reverses sign", False, "The circuit is simply incomplete."),
          ]),
          ("The cell is written as", [
              ("$\\ce{Zn | Zn^2+}$ ‖ $\\ce{Cu^2+ | Cu}$", True, "Anode on the left."),
              ("$\\ce{Cu | Cu^2+}$ ‖ $\\ce{Zn^2+ | Zn}$", False, "The anode (zinc) goes on the left."),
              ("$\\ce{Zn^2+ | Zn}$ ‖ $\\ce{Cu | Cu^2+}$", False, "Electrode outside, ion next to the bridge."),
              ("$\\ce{Zn}$ ‖ $\\ce{Cu}$", False, "The ions must be shown."),
          ])]),
    CASE(BA, "case-lead", "easy",
         "Inverters in many Indian homes use lead storage batteries. The battery has lead anodes and lead grids packed with PbO₂ as cathodes, in about 38% sulphuric acid. During a power cut it supplies the house; when power returns, it is recharged.",
         [("During a power cut, the battery works as", [
              ("a galvanic cell", True, "It releases chemical energy as electricity."),
              ("an electrolytic cell", False, "That's during recharging."),
              ("a fuel cell", False, "Its reactants are stored inside."),
              ("a concentration cell", False, "Its electrodes are different metals."),
          ]),
          ("The substance formed at both electrodes during discharge is", [
              ("PbSO₄", True, "Lead sulphate forms at anode and cathode."),
              ("PbO₂", False, "PbO₂ is used up at the cathode."),
              ("H₂", False, "No hydrogen is formed normally."),
              ("Pb", False, "Lead is used up at the anode."),
          ]),
          ("As it discharges, the density of the acid", [
              ("decreases", True, "H₂SO₄ is used up and water forms."),
              ("increases", False, "The acid is being consumed."),
              ("stays the same", False, "The acid takes part in the reaction."),
              ("becomes zero", False, "It falls, but doesn't vanish."),
          ]),
          ("The lead storage battery is a", [
              ("secondary battery", True, "It can be recharged."),
              ("primary battery", False, "Primary batteries can't be recharged."),
              ("fuel cell", False, "Fuel cells are fed continuously with reactants."),
              ("dry cell", False, "It contains liquid acid."),
          ])]),
    CASE(FC, "case-apollo", "easy",
         "In the Apollo space programme, hydrogen–oxygen fuel cells supplied electricity to the spacecraft. Hydrogen and oxygen were bubbled through porous carbon electrodes into concentrated KOH solution. The water produced was used for drinking.",
         [("Hydrogen is fed to the", [
              ("anode, where it is oxidised", True, "H₂ gives up electrons."),
              ("cathode, where it is reduced", False, "Oxygen is reduced at the cathode."),
              ("electrolyte directly", False, "It's bubbled through an electrode."),
              ("salt bridge", False, "There's no salt bridge."),
          ]),
          ("The reaction at the cathode is", [
              ("$\\ce{O2 + 2H2O + 4e- -> 4OH-}$", True, "Oxygen is reduced in alkaline solution."),
              ("$\\ce{2H2 + 4OH- -> 4H2O + 4e-}$", False, "That's the anode."),
              ("$\\ce{2H2O -> O2 + 4H+ + 4e-}$", False, "That's oxidation of water."),
              ("$\\ce{O2 + 4H+ + 4e- -> 2H2O}$", False, "The electrolyte is alkaline (KOH), so OH⁻ appears."),
          ]),
          ("Its efficiency is about", [
              ("70%", True, "Much higher than thermal power stations."),
              ("10%", False, "Fuel cells are much more efficient."),
              ("40%", False, "That's typical of thermal power stations."),
              ("100%", False, "No real cell is 100% efficient."),
          ]),
          ("Platinum or palladium in the electrodes acts as", [
              ("a catalyst", True, "It speeds up the electrode reactions."),
              ("the fuel", False, "Hydrogen is the fuel."),
              ("the electrolyte", False, "KOH is the electrolyte."),
              ("an oxidising agent", False, "Oxygen is the oxidising agent."),
          ])]),
    CASE(CR, "case-bridge", "easy",
         "An old iron footbridge over a river rusts badly where its paint has peeled. The repair team removes the rust, coats the bridge with zinc (galvanising) and then paints it.",
         [("Rusting needs", [
              ("both oxygen and water", True, "Remove either and rusting stops."),
              ("only oxygen", False, "Iron doesn't rust in dry air."),
              ("only water", False, "Iron in air-free water hardly rusts."),
              ("only salt", False, "Salt speeds rusting but isn't needed."),
          ]),
          ("Painting protects iron by", [
              ("keeping air and water away from the surface", True, "Barrier protection."),
              ("reacting with oxygen first", False, "Paint is a barrier, not a sacrificial metal."),
              ("raising iron's E°", False, "Paint doesn't change E°."),
              ("conducting electrons away", False, "Paint is a barrier."),
          ]),
          ("Zinc protects even where it is scratched because zinc", [
              ("is oxidised in preference to iron", True, "It's more reactive (E° −0.76 V vs −0.44 V)."),
              ("is less reactive than iron", False, "Then iron would corrode first."),
              ("doesn't conduct electricity", False, "Zinc is a metal and conducts."),
              ("is heavier than iron", False, "Mass isn't relevant."),
          ]),
          ("The anode reaction in rusting is", [
              ("$\\ce{Fe -> Fe^2+ + 2e-}$", True, "Iron is oxidised."),
              ("$\\ce{O2 + 4H+ + 4e- -> 2H2O}$", False, "That's the cathode."),
              ("$\\ce{Fe^2+ + 2e- -> Fe}$", False, "That's reduction."),
              ("$\\ce{Zn^2+ + 2e- -> Zn}$", False, "Zinc isn't being reduced."),
          ])]),
    CASE(FL, "case-plating", "easy",
         "A workshop electroplates spoons with silver. Each spoon is made the cathode in silver nitrate solution, with a pure silver anode. A steady current of 0.50 A is used. (Ag = 108 g mol⁻¹, F = 96 500 C mol⁻¹)",
         [("The reaction at the spoon is", [
              ("$\\ce{Ag+ + e- -> Ag}$", True, "Silver ions are reduced onto it."),
              ("$\\ce{Ag -> Ag+ + e-}$", False, "That's at the silver anode."),
              ("$\\ce{2H2O -> O2 + 4H+ + 4e-}$", False, "A silver anode dissolves instead of releasing oxygen."),
              ("$\\ce{NO3- -> NO2}$", False, "Nitrate isn't involved."),
          ]),
          ("Charge passed in 1930 s:", [
              ("965 C", True, "Q = It = 0.50 × 1930."),
              ("3860 C", False, "Multiply, don't divide by 0.5."),
              ("1930 C", False, "Multiply by the current, 0.50 A."),
              ("96 500 C", False, "That's one faraday."),
          ]),
          ("Mass of silver deposited in that time:", [
              ("1.08 g", True, "965/96 500 = 0.010 mol × 108."),
              ("10.8 g", False, "0.010 mol, not 0.10 mol."),
              ("0.54 g", False, "Ag⁺ needs only one electron."),
              ("108 g", False, "That would need 1 F."),
          ]),
          ("The concentration of Ag⁺ in the bath during plating", [
              ("stays about the same", True, "The anode replaces what the cathode removes."),
              ("falls steadily", False, "The silver anode dissolves to replace it."),
              ("rises steadily", False, "Deposition balances dissolution."),
              ("becomes zero", False, "The anode keeps supplying Ag⁺."),
          ])]),
    CASE(CO, "case-water", "easy",
         "A student measures the conductivity of three samples at 298 K: distilled water 3.5 × 10⁻⁵ S m⁻¹, tap water 0.05 S m⁻¹, and sea water 5 S m⁻¹. She also warms the tap water and finds its conductivity rises.",
         [("Distilled water conducts slightly because", [
              ("a few water molecules ionise into H₃O⁺ and OH⁻", True, "Self-ionisation gives a few ions."),
              ("it contains electrons", False, "Water conducts through ions."),
              ("it contains dissolved salts", False, "Distilled water has almost none."),
              ("it is a metal", False, "It's a molecular liquid."),
          ]),
          ("Sea water conducts best because it has", [
              ("the most dissolved ions", True, "Conductivity depends on the ions present."),
              ("the lowest temperature", False, "Temperature was the same."),
              ("no ions at all", False, "It is rich in Na⁺ and Cl⁻."),
              ("the highest viscosity", False, "Higher viscosity would lower conductivity."),
          ]),
          ("Warming the tap water raises its conductivity because", [
              ("ions move faster in warmer water", True, "Lower viscosity, faster ions."),
              ("more electrons are released", False, "Ions carry the charge."),
              ("ions are destroyed", False, "Ions aren't destroyed by warming."),
              ("water becomes a metal", False, "No."),
          ]),
          ("In solutions, current is carried by", [
              ("ions", True, "Ionic (electrolytic) conductance."),
              ("electrons", False, "That's metals."),
              ("water molecules", False, "Neutral molecules don't carry charge."),
              ("protons only", False, "All ions present contribute."),
          ])]),
    Q(GC, "daniell-full", 5, "easy", "Describe the construction and working of the Daniell cell. Write the reactions at each electrode and the overall reaction, give its cell notation and standard emf, and explain what happens when an external voltage greater than 1.1 V opposes it.",
      "The Daniell cell has a zinc rod dipped in ZnSO₄ solution and a copper rod dipped in CuSO₄ solution, joined externally by a wire and internally by a salt bridge.\n"
      "At the zinc anode, Zn → Zn²⁺ + 2e⁻; at the copper cathode, Cu²⁺ + 2e⁻ → Cu.\n"
      "The overall reaction is Zn + Cu²⁺ → Zn²⁺ + Cu, and electrons flow from zinc to copper in the wire.\n"
      "It is written Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), and its standard emf is 1.10 V.\n"
      "If an opposing external voltage above 1.1 V is applied, the reaction reverses: zinc is deposited and copper dissolves, so it works as an electrolytic cell."),
    Q(BA, "primary-secondary", 5, "easy", "Distinguish between primary and secondary batteries with one example of each. Describe the mercury cell and explain why its potential stays constant.",
      "A primary battery's reaction occurs only once and it cannot be recharged, for example the dry cell.\n"
      "A secondary battery can be recharged by passing current through it in the opposite direction, for example the lead storage battery.\n"
      "In the mercury cell the anode is a zinc–mercury amalgam and the cathode a paste of HgO and carbon, with a paste of KOH and ZnO as electrolyte.\n"
      "Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻; overall Zn(Hg) + HgO → ZnO + Hg.\n"
      "Its potential stays at about 1.35 V because the overall reaction involves no ion in solution whose concentration changes."),
    Q(CR, "corrosion-full", 5, "easy", "What is corrosion? Explain rusting of iron as an electrochemical process, with the reactions at the anode and cathode, and describe three methods of preventing corrosion.",
      "Corrosion is the slow oxidation of a metal surface by its surroundings, forming oxides or other compounds, as in rusting of iron and tarnishing of silver.\n"
      "In rusting, a spot on the iron acts as the anode where iron is oxidised: 2Fe → 2Fe²⁺ + 4e⁻.\n"
      "At another spot, the cathode, oxygen is reduced in the presence of H⁺: O₂ + 4H⁺ + 4e⁻ → 2H₂O, and the Fe²⁺ is later oxidised to rust, Fe₂O₃·xH₂O.\n"
      "Barrier protection: covering the surface with paint, oil or grease keeps out air and moisture.\n"
      "Sacrificial protection: coating or connecting the iron with a more reactive metal such as zinc or magnesium, which corrodes instead; anti-rust chemicals can also be used."),
    Q(FL, "faraday-full", 5, "easy", "State Faraday's first and second laws of electrolysis. What is one faraday? Calculate the mass of copper deposited when a current of 3.0 A is passed through copper sulphate solution for 32 minutes 10 seconds. (Cu = 63.5 g mol⁻¹)",
      "First law: the amount of chemical reaction at an electrode is proportional to the quantity of electricity passed through the electrolyte.\n"
      "Second law: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights.\n"
      "One faraday is the charge on one mole of electrons, about 96 500 C mol⁻¹.\n"
      "Q = It = 3.0 × 1930 s = 5790 C, which is 5790 ÷ 96 500 = 0.060 mol of electrons.\n"
      "Cu²⁺ + 2e⁻ → Cu, so 0.030 mol of copper is deposited, a mass of 0.030 × 63.5 = 1.905 g."),
    Q(CO, "terms-full", 5, "easy", "Define resistivity, conductance, conductivity and molar conductivity, giving their SI units. How do conductivity and molar conductivity change with dilution?",
      "Resistivity ρ is the resistance of a conductor of unit length and unit cross-section; R = ρl/A, and its unit is Ω m.\n"
      "Conductance G is the reciprocal of resistance, G = 1/R; its unit is the siemens, S.\n"
      "Conductivity κ is the reciprocal of resistivity, the conductance of unit length and cross-section; its unit is S m⁻¹.\n"
      "Molar conductivity Λm = κ/c is the conductivity per unit molar concentration; its unit is S m² mol⁻¹.\n"
      "On dilution κ decreases, because there are fewer ions per unit volume, while Λm increases because each mole of electrolyte conducts better."),
    Q(EP, "series-full", 5, "easy", "What is the standard electrode potential? Explain how it is measured using the standard hydrogen electrode, taking the Cu²⁺/Cu electrode as an example. What is the electrochemical series, and how does it show the strongest oxidising and reducing agents?",
      "The standard electrode potential is the reduction potential of a half-cell when all species are at unit concentration (gases at 1 bar) at 298 K.\n"
      "It is measured by connecting the half-cell to a standard hydrogen electrode, whose potential is taken as zero, through a salt bridge.\n"
      "With Cu²⁺/Cu, copper ions are reduced and H₂ is oxidised; the cell gives 0.34 V with copper positive, so E°(Cu²⁺/Cu) = +0.34 V.\n"
      "The electrochemical series lists half-cells in order of their standard reduction potentials.\n"
      "The species with the most positive E° (F₂, +2.87 V) is the strongest oxidising agent, and the one with the most negative E° (Li, −3.05 V) is the strongest reducing agent."),

    # ===================== AVERAGE =====================
    M(NE, "daniell-dilute", 1, "average", "A Daniell cell has [Zn²⁺] = 0.10 M and [Cu²⁺] = 1.0 M. Its emf at 298 K is about (E°cell = 1.10 V)", [
        ("1.13 V", True, "1.10 − 0.0295 log 0.10 = 1.10 + 0.0295."),
        ("1.07 V", False, "Q = 0.10, log Q is negative, so E rises."),
        ("1.10 V", False, "Only when both are 1 M."),
        ("1.16 V", False, "n = 2: the change is 0.0295 V, not 0.059 V."),
    ]),
    M(CG, "dg-050", 1, "average", "A cell reaction with n = 2 has E°cell = 0.50 V. Its ΔrG° is about (F = 96 500 C mol⁻¹)", [
        ("−96.5 kJ mol⁻¹", True, "−2 × 96 500 × 0.50 J."),
        ("+96.5 kJ mol⁻¹", False, "A positive E° gives a negative ΔG°."),
        ("−48.3 kJ mol⁻¹", False, "Include n = 2."),
        ("−193 kJ mol⁻¹", False, "E° is 0.50, not 1.0 V."),
    ]),
    M(KL, "mgcl2", 1, "average", "With λ°(Mg²⁺) = 106.0 and λ°(Cl⁻) = 76.3 S cm² mol⁻¹, Λ°m of MgCl₂ is", [
        ("258.6 S cm² mol⁻¹", True, "106.0 + 2 × 76.3."),
        ("182.3 S cm² mol⁻¹", False, "Two chloride ions per MgCl₂."),
        ("288.6 S cm² mol⁻¹", False, "Only Cl⁻ is doubled."),
        ("29.7 S cm² mol⁻¹", False, "Add, don't subtract."),
    ]),
    M(FL, "dichromate-f", 1, "average", "The number of faradays needed to reduce 1 mol of $\\ce{Cr2O7^2-}$ to $\\ce{Cr^3+}$ is", [
        ("6", True, "Two Cr atoms each go from +6 to +3."),
        ("3", False, "There are two chromium atoms."),
        ("2", False, "Count the change in oxidation state: 2 × 3."),
        ("12", False, "Each Cr changes by 3, not 6."),
    ]),
    M(EL, "cuso4-pt", 1, "average", "When aqueous CuSO₄ is electrolysed with platinum electrodes, the product at the anode is", [
        ("oxygen", True, "Water is oxidised; sulphate isn't (dilute)."),
        ("copper", False, "Copper is deposited at the cathode."),
        ("sulphur dioxide", False, "Sulphate isn't reduced at the anode."),
        ("hydrogen", False, "Cu²⁺ is reduced at the cathode in preference to water, and nothing is reduced at the anode."),
    ]),
    M(MC, "kappa-from", 1, "average", "A cell of constant 1.2 cm⁻¹ filled with a solution shows a resistance of 240 Ω. The conductivity is", [
        ("5.0 × 10⁻³ S cm⁻¹", True, "κ = G*/R."),
        ("288 S cm⁻¹", False, "That's G* × R."),
        ("200 S cm⁻¹", False, "Divide G* by R."),
        ("5.0 × 10⁻² S cm⁻¹", False, "1.2 ÷ 240 = 0.005."),
    ]),
    AR(KL, "ar-weak-steep", "average",
       "The molar conductivity of a weak electrolyte rises steeply on dilution at low concentration.",
       "The degree of ionisation of a weak electrolyte increases on dilution.", 0, [
        "Correct. More ions per mole as it's diluted.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(NE, "ar-ph7", "average",
       "The potential of a hydrogen electrode (1 bar) in a solution of pH 7 at 298 K is about −0.41 V.",
       "The standard hydrogen electrode has a potential of zero at all temperatures.", 1, [
        "R doesn't explain A: A follows from E = −0.059 pH.",
        "Correct. Both are true, but A comes from the Nernst equation, not from the SHE convention.",
        "R is true.",
        "A is true: −0.059 × 7 = −0.41 V.",
    ]),
    AR(EL, "ar-na-e", "average",
       "Electrolysis of aqueous NaCl gives hydrogen gas at the cathode.",
       "The standard reduction potential of Na⁺/Na is higher than that of water.", 2, [
        "R is false: Na⁺/Na (−2.71 V) is much lower.",
        "R is false.",
        "Correct. A is true because water's reduction potential is higher than sodium's.",
        "A is true.",
    ]),
    AR(CG, "ar-k", "average",
       "If E°cell of a reaction is positive, its equilibrium constant is greater than 1.",
       "E°cell = (0.059/n) log K at 298 K.", 0, [
        "Correct. Positive E° makes log K positive.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(BA, "ar-charging", "average",
       "While being charged, a lead storage battery acts as a galvanic cell.",
       "Charging reverses the discharge reaction of the battery.", 3, [
        "A is false: it acts as an electrolytic cell.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false; R is true: charging is electrolysis.",
    ]),
    AR(MC, "ar-ac", "average",
       "Alternating current is used to measure the resistance of an electrolyte solution.",
       "Direct current passes through a solution without causing any chemical change.", 2, [
        "R is false: DC causes electrolysis.",
        "R is false.",
        "Correct. A is true precisely because DC would electrolyse the solution.",
        "A is true.",
    ]),
    Q(CG, "dg-ni-ag", 2, "average", "Calculate ΔrG° for $\\ce{Ni(s) + 2Ag+(aq) -> Ni^2+(aq) + 2Ag(s)}$, given E°cell = 1.05 V. (F = 96 500 C mol⁻¹)",
      "Two electrons are transferred, so ΔrG° = −nFE° = −2 × 96 500 × 1.05.\n"
      "ΔrG° = −2.03 × 10⁵ J mol⁻¹ = −202.7 kJ mol⁻¹."),
    Q(KL, "alpha", 2, "average", "The molar conductivity of a 0.050 M weak acid HA is 25 S cm² mol⁻¹, and its limiting molar conductivity is 400 S cm² mol⁻¹. Find its degree of dissociation.",
      "Degree of dissociation α = Λm/Λ°m = 25 ÷ 400.\n"
      "α = 0.0625, so the acid is about 6.3% dissociated."),
    Q(NE, "conc-cell", 2, "average", "Calculate the emf at 298 K of the concentration cell $\\ce{Ag | Ag+(0.0010 M)}$ ‖ $\\ce{Ag+(0.10 M) | Ag}$.",
      "E° = 0, and the reaction is Ag⁺(0.10 M) → Ag⁺(0.0010 M) with n = 1.\n"
      "E = −0.059 log(0.0010/0.10) = 0.059 × 2 = 0.118 V."),
    Q(FL, "zn-time", 2, "average", "How long will a current of 2.0 A take to deposit 1.30 g of zinc from ZnSO₄ solution? (Zn = 65 g mol⁻¹, F = 96 500 C mol⁻¹)",
      "Moles of Zn = 1.30 ÷ 65 = 0.020 mol, needing 0.040 mol of electrons = 0.040 × 96 500 = 3860 C.\n"
      "Time = Q/I = 3860 ÷ 2.0 = 1930 s, about 32 minutes."),
    Q(CR, "tin-zinc", 2, "average", "Why does galvanised iron resist rusting even when scratched, while tin-plated iron rusts quickly at a scratch?",
      "Zinc (E° −0.76 V) is more easily oxidised than iron (−0.44 V), so at a scratch zinc acts as the anode and corrodes instead of iron.\n"
      "Tin (E° −0.14 V) is less easily oxidised than iron, so at a scratch iron becomes the anode and rusts faster than it would alone."),
    Q(MC, "why-ac", 2, "average", "Why is the resistance of an electrolyte measured with alternating current, using electrodes coated with platinum black?",
      "Direct current would electrolyse the solution, changing its composition and depositing products on the electrodes.\n"
      "Platinum is inert, and the platinum black coating gives a large surface that reduces the build-up of products (polarisation) at the electrodes."),
    Q(NE, "mg-ag", 3, "average", "Calculate the emf at 298 K of $\\ce{Mg | Mg^2+(0.010 M)}$ ‖ $\\ce{Ag+(0.0010 M) | Ag}$. ($E^\\circ_{\\ce{Mg^2+/Mg}}$ = −2.36 V, $E^\\circ_{\\ce{Ag+/Ag}}$ = +0.80 V)",
      "Cell reaction: Mg + 2Ag⁺ → Mg²⁺ + 2Ag, n = 2, and E°cell = 0.80 − (−2.36) = 3.16 V.\n"
      "Q = [Mg²⁺]/[Ag⁺]² = 0.010 ÷ (0.0010)² = 1.0 × 10⁴.\n"
      "E = 3.16 − (0.059/2) log 10⁴ = 3.16 − 0.118 = 3.04 V."),
    Q(KL, "ka", 3, "average", "The molar conductivity of 0.050 M methanoic acid is 24.3 S cm² mol⁻¹. Given λ°(H⁺) = 349.6 and λ°(HCOO⁻) = 54.6 S cm² mol⁻¹, find its degree of dissociation and dissociation constant.",
      "Λ°m(HCOOH) = 349.6 + 54.6 = 404.2 S cm² mol⁻¹.\n"
      "α = Λm/Λ°m = 24.3 ÷ 404.2 = 0.0601.\n"
      "Ka = cα²/(1 − α) = 0.050 × (0.0601)² ÷ 0.940 = 1.92 × 10⁻⁴."),
    Q(CG, "k-calc", 3, "average", "A cell reaction with n = 2 has E°cell = 0.30 V at 298 K. Calculate ΔrG° and the equilibrium constant. (F = 96 500 C mol⁻¹)",
      "ΔrG° = −nFE° = −2 × 96 500 × 0.30 = −5.79 × 10⁴ J mol⁻¹ = −57.9 kJ mol⁻¹.\n"
      "log K = nE°/0.059 = (2 × 0.30) ÷ 0.059 = 10.17.\n"
      "K = 10¹⁰·¹⁷ ≈ 1.5 × 10¹⁰."),
    Q(CO, "lam-calc", 3, "average", "The conductivity of a 0.050 M solution of an electrolyte is 6.0 × 10⁻³ S cm⁻¹. Calculate its molar conductivity in S cm² mol⁻¹ and in S m² mol⁻¹, and say how it would change on dilution.",
      "Λm = 1000κ/c = 1000 × 6.0 × 10⁻³ ÷ 0.050 = 120 S cm² mol⁻¹.\n"
      "In SI units, 120 × 10⁻⁴ = 1.20 × 10⁻² S m² mol⁻¹.\n"
      "On dilution Λm would increase, because the ions are freer and (for a weak electrolyte) more ionised."),
    Q(FL, "series-cells", 3, "average", "Three cells containing AgNO₃, CuSO₄ and ZnSO₄ solutions are connected in series. A current deposits 1.08 g of silver. What masses of copper and zinc are deposited? (Ag = 108, Cu = 63.5, Zn = 65.4)",
      "Moles of Ag = 1.08 ÷ 108 = 0.010 mol, so 0.010 mol of electrons passed through every cell.\n"
      "Cu²⁺ + 2e⁻ → Cu: 0.0050 mol of copper, mass 0.0050 × 63.5 = 0.318 g.\n"
      "Zn²⁺ + 2e⁻ → Zn: 0.0050 mol of zinc, mass 0.0050 × 65.4 = 0.327 g."),
    Q(EL, "cuso4-electrodes", 3, "average", "Compare the products when aqueous CuSO₄ is electrolysed (a) with platinum electrodes and (b) with copper electrodes.",
      "(a) With platinum electrodes copper is deposited at the cathode, Cu²⁺ + 2e⁻ → Cu, and oxygen is released at the anode, 2H₂O → O₂ + 4H⁺ + 4e⁻, so the solution becomes acidic and loses its blue colour.\n"
      "(b) With copper electrodes copper is still deposited at the cathode, but the copper anode dissolves, Cu → Cu²⁺ + 2e⁻.\n"
      "So in (b) copper moves from anode to cathode and the concentration of CuSO₄ stays nearly constant; this is used to refine copper."),
    CASE(NE, "case-nernst-daniell", "average",
         "A Daniell cell is set up with different concentrations: cell P has [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M; cell Q has [Zn²⁺] = 1.0 M and [Cu²⁺] = 0.010 M. E°cell = 1.10 V at 298 K.",
         [("The Nernst equation for this cell is", [
              ("$E = 1.10 - 0.0295\\log\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}$", True, "n = 2, products over reactants."),
              ("$E = 1.10 - 0.059\\log\\dfrac{[\\ce{Cu^2+}]}{[\\ce{Zn^2+}]}$", False, "n = 2, and Q puts Zn²⁺ (product) on top."),
              ("$E = 1.10 + 0.0295\\log\\dfrac{[\\ce{Zn^2+}]}{[\\ce{Cu^2+}]}$", False, "The sign is minus."),
              ("$E = 1.10$ always", False, "E depends on concentrations."),
          ]),
          ("The emf of cell P is about", [
              ("1.16 V", True, "1.10 − 0.0295 log 0.010 = 1.10 + 0.059."),
              ("1.04 V", False, "That's cell Q."),
              ("1.10 V", False, "The concentrations aren't equal."),
              ("1.22 V", False, "n = 2 halves the change."),
          ]),
          ("The emf of cell Q is about", [
              ("1.04 V", True, "1.10 − 0.0295 log 100."),
              ("1.16 V", False, "That's cell P."),
              ("0.98 V", False, "The change is 0.059 V, not 0.12 V."),
              ("1.10 V", False, "Q ≠ 1."),
          ]),
          ("As any Daniell cell is used, its emf", [
              ("falls, until it reaches zero at equilibrium", True, "Cu²⁺ is used and Zn²⁺ forms."),
              ("rises", False, "The ratio [Zn²⁺]/[Cu²⁺] grows, lowering E."),
              ("stays at 1.10 V", False, "Only the mercury cell keeps a constant voltage."),
              ("reverses at once", False, "It falls gradually."),
          ])]),
    CASE(KL, "case-kohl-table", "average",
         "Limiting molar conductivities at 298 K (S cm² mol⁻¹): HCl 426.2, NaCl 126.4, NaOH 248.1, CH₃COONa 91.0, KCl 149.9, KNO₃ 145.0.",
         [("Λ°m of CH₃COOH is", [
              ("390.8 S cm² mol⁻¹", True, "CH₃COONa + HCl − NaCl."),
              ("643.6 S cm² mol⁻¹", False, "Subtract NaCl, don't add."),
              ("217.0 S cm² mol⁻¹", False, "Use HCl, not NaOH."),
              ("91.0 S cm² mol⁻¹", False, "That's sodium ethanoate."),
          ]),
          ("In the figure, the dashed line for KCl meets the Λm axis at about 150 S cm² mol⁻¹. That value is", [
              ("Λ°m of KCl, found by extrapolating to zero concentration", True, "A strong electrolyte's Λm–√c line is straight, so it can be extended to c = 0."),
              ("Λm of KCl at 1 M", False, "The intercept is at √c = 0, infinite dilution."),
              ("λ°(K⁺) alone", False, "The intercept is for the whole salt, K⁺ plus Cl⁻."),
              ("the conductivity κ of KCl", False, "The axis is molar conductivity, not κ."),
          ]),
          ("This calculation is possible because of", [
              ("Kohlrausch's law of independent migration of ions", True, "Each ion contributes independently."),
              ("Faraday's second law", False, "That's about electrolysis."),
              ("Raoult's law", False, "That's about vapour pressure."),
              ("the Nernst equation", False, "That's about electrode potentials."),
          ]),
          ("Λ°m of CH₃COOH must be found this way because", [
              ("its Λm can't be extrapolated to zero concentration", True, "It rises steeply at low c."),
              ("it doesn't conduct", False, "It conducts weakly."),
              ("it is a strong electrolyte", False, "It's weak."),
              ("it has no ions", False, "It ionises partly."),
          ])]),
    CASE(EL, "case-chloralkali", "average",
         "In the chlor-alkali industry, brine (concentrated aqueous NaCl) is electrolysed. Hydrogen comes off at the cathode and chlorine at the anode, and sodium hydroxide is left in solution. By E° values alone, oxygen would be expected at the anode.",
         [("Sodium is not formed at the cathode because", [
              ("water is reduced more easily than Na⁺", True, "E°(Na⁺/Na) = −2.71 V is far lower."),
              ("Na⁺ ions are oxidised", False, "Cations are reduced at the cathode."),
              ("sodium is too heavy", False, "Mass isn't relevant."),
              ("no current reaches the cathode", False, "Current flows; water takes the electrons."),
          ]),
          ("Chlorine forms instead of oxygen because", [
              ("oxygen evolution has a high overpotential", True, "It needs extra voltage to proceed at a useful rate."),
              ("chlorine's E° is lower", False, "Cl₂/Cl⁻ (1.36 V) is higher than O₂/H₂O (1.23 V)."),
              ("water can't be oxidised", False, "It can, just slowly."),
              ("the brine is cold", False, "Temperature isn't the reason."),
          ]),
          ("The solution around the cathode becomes", [
              ("alkaline, because OH⁻ forms", True, "H₂O + e⁻ → ½H₂ + OH⁻."),
              ("acidic", False, "OH⁻, not H⁺, is produced at the cathode."),
              ("neutral", False, "Hydroxide ions build up."),
              ("salty only", False, "NaOH forms."),
          ]),
          ("If molten NaCl were electrolysed instead, the cathode product would be", [
              ("sodium", True, "No water to compete."),
              ("hydrogen", False, "There's no water in molten NaCl."),
              ("chlorine", False, "That's the anode product."),
              ("oxygen", False, "There's no water to oxidise."),
          ])]),
    CASE(MC, "case-cell", "average",
         "A conductivity cell is calibrated with 0.10 M KCl, whose conductivity is 0.0129 S cm⁻¹ at 298 K; the resistance is 100 Ω. The same cell filled with 0.050 M NaCl shows a resistance of 222 Ω.",
         [("The cell constant is", [
              ("1.29 cm⁻¹", True, "G* = Rκ = 100 × 0.0129."),
              ("0.0129 cm⁻¹", False, "Multiply by R."),
              ("7750 cm⁻¹", False, "G* = Rκ, not R/κ."),
              ("129 cm⁻¹", False, "100 × 0.0129 = 1.29."),
          ]),
          ("The conductivity of the NaCl solution is about", [
              ("5.81 × 10⁻³ S cm⁻¹", True, "1.29 ÷ 222."),
              ("286 S cm⁻¹", False, "κ = G*/R."),
              ("0.0129 S cm⁻¹", False, "That's the KCl."),
              ("1.29 S cm⁻¹", False, "Divide by R."),
          ]),
          ("Its molar conductivity is about", [
              ("116 S cm² mol⁻¹", True, "1000 × 5.81 × 10⁻³ ÷ 0.050."),
              ("5.81 S cm² mol⁻¹", False, "Multiply by 1000 and divide by c."),
              ("0.116 S cm² mol⁻¹", False, "Check the factor 1000."),
              ("2.9 × 10⁻⁴ S cm² mol⁻¹", False, "Divide by c, don't multiply."),
          ]),
          ("The molar conductivity of the 0.10 M KCl standard is", [
              ("129 S cm² mol⁻¹", True, "1000 × 0.0129 ÷ 0.10."),
              ("12.9 S cm² mol⁻¹", False, "Check the factor 1000."),
              ("1.29 S cm² mol⁻¹", False, "That's the cell constant's number."),
              ("1290 S cm² mol⁻¹", False, "Divide by 0.10, giving 129."),
          ])]),
    CASE(CG, "case-gibbs", "average",
         "For the reaction $\\ce{2Fe^3+(aq) + 2I-(aq) -> 2Fe^2+(aq) + I2(s)}$, E°(Fe³⁺/Fe²⁺) = 0.77 V and E°(I₂/I⁻) = 0.54 V. Take F = 96 500 C mol⁻¹ and 2.303RT/F = 0.059 V.",
         [("E°cell is", [
              ("0.23 V", True, "0.77 − 0.54."),
              ("1.31 V", False, "Subtract the anode (I₂/I⁻) from the cathode."),
              ("−0.23 V", False, "Fe³⁺ is reduced: it's the cathode."),
              ("0.46 V", False, "E° isn't doubled."),
          ]),
          ("The number of electrons transferred, n, is", [
              ("2", True, "Two Fe³⁺ each gain one electron."),
              ("1", False, "The equation as written has 2."),
              ("4", False, "Count: 2 I⁻ → I₂ + 2e⁻."),
              ("3", False, "It's 2."),
          ]),
          ("ΔrG° is about", [
              ("−44.4 kJ mol⁻¹", True, "−2 × 96 500 × 0.23."),
              ("+44.4 kJ mol⁻¹", False, "Positive E° gives negative ΔG°."),
              ("−22.2 kJ mol⁻¹", False, "Use n = 2."),
              ("−126 kJ mol⁻¹", False, "E°cell is 0.23 V, not 0.77 V."),
          ]),
          ("log K for the reaction is about", [
              ("7.8", True, "2 × 0.23 ÷ 0.059."),
              ("3.9", False, "Include n = 2."),
              ("0.23", False, "That's E°."),
              ("−7.8", False, "E° is positive, so log K is positive."),
          ])]),
    CASE(BA, "case-mercury", "average",
         "Hearing aids and watches use mercury cells. The anode is a zinc–mercury amalgam and the cathode a paste of HgO and carbon; the electrolyte is a paste of KOH and ZnO. The cell gives about 1.35 V throughout its life.",
         [("The anode reaction is", [
              ("$\\ce{Zn(Hg) + 2OH- -> ZnO(s) + H2O + 2e-}$", True, "Zinc is oxidised."),
              ("$\\ce{HgO + H2O + 2e- -> Hg + 2OH-}$", False, "That's the cathode."),
              ("$\\ce{Zn^2+ + 2e- -> Zn}$", False, "Zinc is oxidised in the cell."),
              ("$\\ce{Hg -> Hg^2+ + 2e-}$", False, "Mercury is formed, not oxidised."),
          ]),
          ("The overall reaction is", [
              ("$\\ce{Zn(Hg) + HgO -> ZnO + Hg}$", True, "OH⁻ and H₂O cancel."),
              ("$\\ce{Zn + 2H+ -> Zn^2+ + H2}$", False, "There's no acid in the cell."),
              ("$\\ce{Pb + PbO2 -> 2PbO}$", False, "That's not this cell."),
              ("$\\ce{2H2 + O2 -> 2H2O}$", False, "That's a fuel cell."),
          ]),
          ("Its voltage stays constant because", [
              ("the overall reaction has no ion whose concentration changes", True, "Q stays constant."),
              ("mercury is a liquid", False, "That isn't the reason."),
              ("it's rechargeable", False, "It's a primary cell."),
              ("zinc never runs out", False, "Zinc is used up eventually."),
          ]),
          ("The mercury cell is", [
              ("a primary cell suited to low-current devices", True, "Used once, steady small current."),
              ("a secondary cell", False, "It isn't recharged."),
              ("a fuel cell", False, "Its reactants are sealed inside."),
              ("an electrolytic cell", False, "It produces electricity."),
          ])]),
    Q(NE, "nernst-derive", 5, "average", "Derive the Nernst equation for the Daniell cell from the Nernst equations of its two electrodes. Use it to calculate the emf at 298 K when [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M, and when the concentrations are swapped. (E°cell = 1.10 V)",
      "For the cathode, E(Cu) = E°(Cu) − (RT/2F) ln(1/[Cu²⁺]); for the anode written as a reduction, E(Zn) = E°(Zn) − (RT/2F) ln(1/[Zn²⁺]).\n"
      "E_cell = E(Cu) − E(Zn) = E°cell − (RT/2F) ln([Zn²⁺]/[Cu²⁺]), which at 298 K becomes E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺]).\n"
      "With [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M: E = 1.10 − 0.0295 log 0.010 = 1.10 + 0.059 = 1.159 V.\n"
      "With the concentrations swapped: E = 1.10 − 0.0295 log 100 = 1.10 − 0.059 = 1.041 V.\n"
      "So a higher concentration of reactant ions raises the emf, and a higher concentration of product ions lowers it."),
    Q(KL, "strong-weak", 5, "average", "Explain how molar conductivity varies with concentration for strong and for weak electrolytes, with reasons. State Kohlrausch's law and show how it gives Λ°m for ethanoic acid from the values for HCl (426.2), NaCl (126.4) and CH₃COONa (91.0 S cm² mol⁻¹).",
      "For strong electrolytes Λm rises slowly on dilution, because interionic attractions weaken as the ions move apart; Λm = Λ°m − A√c, a straight line against √c.\n"
      "For weak electrolytes Λm rises steeply at low concentration, because dilution greatly increases the degree of ionisation, so the curve can't be extrapolated.\n"
      "Kohlrausch's law: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cations and anions.\n"
      "Λ°(CH₃COOH) = λ°(H⁺) + λ°(CH₃COO⁻) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl), since Na⁺ and Cl⁻ cancel.\n"
      "Λ°(CH₃COOH) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹."),
    Q(CG, "e-k-g", 5, "average", "Derive the relation between E°cell and the equilibrium constant. Write the relation between ΔrG° and E°cell. For a reaction with n = 2 and E°cell = 0.30 V, calculate ΔrG° and K, and comment on the extent of reaction.",
      "The Nernst equation is E = E°cell − (2.303RT/nF) log Q.\n"
      "At equilibrium E = 0 and Q = Kc, so E°cell = (2.303RT/nF) log Kc = (0.059/n) log Kc at 298 K.\n"
      "The Gibbs energy change is ΔrG° = −nFE°cell.\n"
      "ΔrG° = −2 × 96 500 × 0.30 = −57.9 kJ mol⁻¹, and log K = 2 × 0.30 ÷ 0.059 = 10.17, so K ≈ 1.5 × 10¹⁰.\n"
      "The large K and negative ΔrG° show that the reaction goes almost to completion."),
    Q(FL, "al-industry", 5, "average", "Aluminium is made by electrolysing alumina dissolved in molten cryolite. (a) Write the cathode reaction. (b) State Faraday's first law. (c) A cell runs at 100 A for 24 hours; find the mass of aluminium produced (Al = 27, F = 96 500 C mol⁻¹). (d) How many faradays are needed per mole of Al?",
      "(a) At the cathode aluminium ions are reduced: Al³⁺ + 3e⁻ → Al.\n"
      "(b) The amount of chemical reaction at an electrode is proportional to the quantity of electricity passed.\n"
      "(c) Q = It = 100 × 24 × 3600 = 8.64 × 10⁶ C, which is 8.64 × 10⁶ ÷ 96 500 = 89.5 mol of electrons.\n"
      "So moles of Al = 89.5 ÷ 3 = 29.8 mol, a mass of 29.8 × 27 ≈ 806 g.\n"
      "(d) 3 F are needed per mole of aluminium, because each Al³⁺ needs three electrons."),
    Q(EL, "products-full", 5, "average", "What factors decide the products of electrolysis? Illustrate with (a) molten and aqueous NaCl, (b) dilute and concentrated H₂SO₄, and (c) CuSO₄ with inert and copper electrodes.",
      "The products depend on the nature of the electrolyte, the electrodes, the standard electrode potentials, the concentrations and the overpotentials of competing reactions.\n"
      "(a) Molten NaCl gives sodium at the cathode, but aqueous NaCl gives hydrogen, because water is reduced more easily than Na⁺; both give chlorine at the anode because oxygen has a high overpotential.\n"
      "(b) Dilute H₂SO₄ gives oxygen at the anode, but concentrated H₂SO₄ gives peroxodisulphate, 2SO₄²⁻ → S₂O₈²⁻ + 2e⁻.\n"
      "(c) CuSO₄ with platinum electrodes gives copper at the cathode and oxygen at the anode.\n"
      "With copper electrodes the copper anode dissolves instead, so copper moves from anode to cathode."),
    Q(FC, "fuel-vs-battery", 5, "average", "How does a fuel cell differ from an ordinary battery? Describe the hydrogen–oxygen fuel cell with its electrode reactions, and give two advantages and one challenge of fuel cells.",
      "A battery carries a fixed store of reactants and runs down, while a fuel cell is fed continuously with fuel and oxidant, and its products are removed continuously.\n"
      "In the hydrogen–oxygen fuel cell, H₂ and O₂ are bubbled through porous carbon electrodes containing a Pt or Pd catalyst into concentrated KOH or NaOH.\n"
      "Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻; anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; overall 2H₂ + O₂ → 2H₂O.\n"
      "It is about 70% efficient and pollution free, since its only product is water.\n"
      "A challenge is the cost of catalysts such as platinum, and producing and storing hydrogen."),

    # ===================== DIFFICULT =====================
    M(NE, "ph-from-e", 1, "difficult", "A hydrogen electrode (1 bar H₂) dipped in a solution has a potential of −0.354 V at 298 K. The pH of the solution is", [
        ("6", True, "E = −0.059 pH, so pH = 0.354 / 0.059."),
        ("3", False, "Divide by 0.059, not by 0.118."),
        ("0.354", False, "That's −E, not the pH."),
        ("8", False, "0.354 / 0.059 = 6."),
    ]),
    M(CG, "k-100", 1, "difficult", "For a reaction with n = 2, E°cell = 0.059 V at 298 K. Its equilibrium constant is", [
        ("100", True, "log K = 2 × 0.059 / 0.059 = 2."),
        ("10", False, "Include n = 2."),
        ("2", False, "2 is log K."),
        ("0.01", False, "E° is positive, so K > 1."),
    ]),
    M(KL, "nh4oh", 1, "difficult", "Λ°m (S cm² mol⁻¹): NH₄Cl 149.7, NaOH 248.1, NaCl 126.4. Λ°m for NH₄OH is", [
        ("271.4", True, "NH₄Cl + NaOH − NaCl."),
        ("524.2", False, "Subtract NaCl."),
        ("27.6", False, "Add NH₄Cl and NaOH first."),
        ("225.4", False, "Add NaOH; subtract NaCl."),
    ]),
    M(FL, "o2-2f", 1, "difficult", "When 2 F of charge pass through acidified water, the amount of oxygen released at the anode is", [
        ("0.5 mol", True, "2H₂O → O₂ + 4H⁺ + 4e⁻: 4 F per mole of O₂."),
        ("1 mol", False, "That would need 4 F."),
        ("2 mol", False, "Each O₂ needs four electrons."),
        ("0.25 mol", False, "2 F ÷ 4 = 0.5 mol."),
    ]),
    M(MC, "lam-100", 1, "difficult", "A cell with constant 1.0 cm⁻¹ filled with a 0.10 M solution has a resistance of 100 Ω. Λm of the solution is", [
        ("100 S cm² mol⁻¹", True, "κ = 0.010 S cm⁻¹; Λm = 1000 × 0.010 / 0.10."),
        ("10 S cm² mol⁻¹", False, "Check the factor 1000."),
        ("0.010 S cm² mol⁻¹", False, "That's κ, in S cm⁻¹."),
        ("1000 S cm² mol⁻¹", False, "κ = G*/R = 0.010, not 0.10."),
    ]),
    M(EP, "fe-reducer", 1, "difficult", "E° (V): Fe³⁺/Fe²⁺ +0.77, Fe²⁺/Fe −0.44, Zn²⁺/Zn −0.76, Cu²⁺/Cu +0.34, Ag⁺/Ag +0.80. Which metal can reduce Fe³⁺ to Fe²⁺ but cannot reduce Fe²⁺ to Fe?", [
        ("Cu", True, "+0.34 lies between −0.44 and +0.77."),
        ("Zn", False, "Zinc (−0.76) can reduce Fe²⁺ to Fe as well."),
        ("Ag", False, "Ag⁺/Ag (+0.80) is above Fe³⁺/Fe²⁺, so silver can't reduce Fe³⁺."),
        ("Fe", False, "Iron reduces Fe³⁺, but it is the Fe²⁺/Fe couple itself, so the question doesn't apply."),
    ]),
    AR(NE, "ar-conc-cell", "difficult",
       "The emf of a concentration cell is not zero, even though its E°cell is zero.",
       "The emf depends on the ratio of the concentrations at the two electrodes through the Nernst equation.", 0, [
        "Correct. Different concentrations give a non-zero log term.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(KL, "ar-h-plus", "difficult",
       "The limiting molar conductivity of H⁺ is much larger than that of Na⁺.",
       "By Kohlrausch's law, Λ°m of an electrolyte is the sum of the contributions of its ions.", 1, [
        "R doesn't explain A: H⁺ conducts unusually well because protons hop between water molecules.",
        "Correct. Both true; R doesn't explain why H⁺ is so high.",
        "R is true.",
        "A is true: 349.6 against 50.1.",
    ]),
    AR(CR, "ar-mg-block", "difficult",
       "Blocks of magnesium attached to an iron pipe protect it from rusting.",
       "Magnesium has a higher standard reduction potential than iron.", 2, [
        "R is false: Mg (−2.36 V) is lower than Fe (−0.44 V).",
        "R is false.",
        "Correct. A is true because Mg is more easily oxidised; R reverses the potentials.",
        "A is true.",
    ]),
    AR(CG, "ar-double", "difficult",
       "When a cell reaction is doubled, both ΔrG° and E°cell double.",
       "ΔrG° is an extensive property.", 3, [
        "A is false: only ΔrG° doubles.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false (E° is intensive); R is true.",
    ]),
    AR(EL, "ar-persulphate", "difficult",
       "Electrolysis of concentrated sulphuric acid gives peroxodisulphate ions at the anode.",
       "At high concentration, oxidation of sulphate ions is preferred to the oxidation of water.", 0, [
        "Correct. Concentration changes which oxidation wins.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(BA, "ar-density", "difficult",
       "The density of the acid in a lead storage battery falls as the battery discharges.",
       "The lead storage battery is a secondary battery.", 1, [
        "R doesn't explain A: the density falls because H₂SO₄ is used up and water forms.",
        "Correct. Both true; being rechargeable doesn't explain the density change.",
        "R is true.",
        "A is true.",
    ]),
    Q(CG, "fe-iodide", 2, "difficult", "Using E°(Fe³⁺/Fe²⁺) = 0.77 V and E°(I₂/I⁻) = 0.54 V, predict whether Fe³⁺ ions can oxidise iodide ions, and calculate ΔrG° for $\\ce{Fe^3+ + I- -> Fe^2+ + 1/2 I2}$.",
      "E°cell = 0.77 − 0.54 = +0.23 V, which is positive, so Fe³⁺ can oxidise I⁻ spontaneously.\n"
      "For one electron, ΔrG° = −nFE° = −1 × 96 500 × 0.23 = −22.2 kJ mol⁻¹."),
    Q(NE, "ph-calc", 2, "difficult", "A hydrogen electrode (1 bar H₂) in an acid solution, coupled with a standard hydrogen electrode, gives a cell emf of 0.177 V at 298 K. Find the pH of the acid.",
      "The test electrode has E = −0.059 pH, and it is the anode, so E_cell = 0 − (−0.059 pH) = 0.059 pH.\n"
      "pH = 0.177 ÷ 0.059 = 3.0."),
    Q(KL, "water", 2, "difficult", "Using λ°(H⁺) = 349.6 and λ°(OH⁻) = 199.1 S cm² mol⁻¹, find Λ°m of water. Why can't this value be found by extrapolation?",
      "By Kohlrausch's law, Λ°m(H₂O) = λ°(H⁺) + λ°(OH⁻) = 349.6 + 199.1 = 548.7 S cm² mol⁻¹.\n"
      "Water is an extremely weak electrolyte, so its Λm can't be measured at a series of concentrations and extrapolated to zero."),
    Q(FL, "water-gases", 2, "difficult", "A current of 0.50 A is passed through acidified water for 1.0 hour. How many moles of hydrogen and of oxygen are produced? (F = 96 500 C mol⁻¹)",
      "Q = 0.50 × 3600 = 1800 C, which is 1800 ÷ 96 500 = 0.0187 mol of electrons.\n"
      "Hydrogen needs 2 e⁻ per molecule: 0.00933 mol H₂; oxygen needs 4 e⁻ per molecule: 0.00466 mol O₂."),
    Q(MC, "same-cell", 2, "difficult", "The same conductivity cell has a resistance of 520 Ω with a KCl solution of κ = 0.0025 S cm⁻¹, and 260 Ω with a solution X. Find the conductivity of X.",
      "With the same cell, G* = R × κ is constant, so κ(X) × 260 = 0.0025 × 520.\n"
      "κ(X) = 0.0025 × 520 ÷ 260 = 0.0050 S cm⁻¹."),
    Q(CR, "co2-role", 2, "difficult", "Why does iron rust faster in water containing dissolved carbon dioxide or acid?",
      "Dissolved CO₂ forms carbonic acid, H₂CO₃, which supplies H⁺ ions for the cathode reaction O₂ + 4H⁺ + 4e⁻ → 2H₂O.\n"
      "More H⁺ makes this reduction more favourable (and the solution conducts better), so the overall corrosion reaction runs faster."),
    Q(NE, "find-conc", 3, "difficult", "The cell $\\ce{Zn | Zn^2+(x M)}$ ‖ $\\ce{Cu^2+(1.0 M) | Cu}$ has an emf of 1.16 V at 298 K. Find x. (E°cell = 1.10 V)",
      "E = E°cell − (0.059/2) log([Zn²⁺]/[Cu²⁺]), so 1.16 = 1.10 − 0.0295 log(x/1.0).\n"
      "log x = −0.06 ÷ 0.0295 = −2.03.\n"
      "x = 10⁻²·⁰³ ≈ 9.2 × 10⁻³ M."),
    Q(CG, "cr-fe", 3, "difficult", "For $\\ce{2Cr(s) + 3Fe^2+(aq) -> 2Cr^3+(aq) + 3Fe(s)}$, E°(Cr³⁺/Cr) = −0.74 V and E°(Fe²⁺/Fe) = −0.44 V. Calculate E°cell, ΔrG° and log K at 298 K.",
      "E°cell = E°(cathode) − E°(anode) = −0.44 − (−0.74) = 0.30 V.\n"
      "Six electrons are transferred, so ΔrG° = −6 × 96 500 × 0.30 = −1.74 × 10⁵ J mol⁻¹ = −173.7 kJ mol⁻¹.\n"
      "log K = nE°/0.059 = 6 × 0.30 ÷ 0.059 = 30.5, so K ≈ 3 × 10³⁰."),
    Q(KL, "nh4oh-kb", 3, "difficult", "The molar conductivity of 0.010 M NH₄OH is 11.3 S cm² mol⁻¹, and its Λ°m is 271.4 S cm² mol⁻¹. Find its degree of dissociation and Kb.",
      "α = Λm/Λ°m = 11.3 ÷ 271.4 = 0.0416.\n"
      "Kb = cα²/(1 − α) = 0.010 × (0.0416)² ÷ (1 − 0.0416).\n"
      "Kb = 1.73 × 10⁻⁵ ÷ 0.958 ≈ 1.8 × 10⁻⁵."),
    Q(FL, "dichromate-charge", 3, "difficult", "How much charge is needed to reduce 0.10 mol of $\\ce{Cr2O7^2-}$ to $\\ce{Cr^3+}$ in acid solution? How long would this take with a current of 5.0 A? (F = 96 500 C mol⁻¹)",
      "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, so each mole needs 6 F.\n"
      "For 0.10 mol, charge = 0.60 × 96 500 = 57 900 C.\n"
      "Time = Q/I = 57 900 ÷ 5.0 = 11 580 s, about 3.2 hours."),
    Q(EL, "agno3", 3, "difficult", "Predict the products at each electrode when aqueous AgNO₃ is electrolysed (a) with platinum electrodes and (b) with silver electrodes.",
      "(a) With platinum electrodes, silver is deposited at the cathode (Ag⁺ + e⁻ → Ag), because Ag⁺ is reduced more easily than water.\n"
      "At the platinum anode, water is oxidised to oxygen (2H₂O → O₂ + 4H⁺ + 4e⁻), since nitrate ions are not oxidised.\n"
      "(b) With silver electrodes, silver is again deposited at the cathode, but the silver anode dissolves (Ag → Ag⁺ + e⁻) instead of oxygen being released."),
    Q(BA, "lead-calc", 3, "difficult", "A lead storage battery delivers a current of 2.0 A for 1.0 hour. Find the moles of electrons supplied, the moles of PbSO₄ formed, and the moles of H₂SO₄ used. (F = 96 500 C mol⁻¹)",
      "Q = 2.0 × 3600 = 7200 C, which is 7200 ÷ 96 500 = 0.0746 mol of electrons.\n"
      "Overall Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O transfers 2 electrons, so 2 mol PbSO₄ form per 2 mol electrons: 0.0746 mol PbSO₄.\n"
      "H₂SO₄ is used in the same ratio, so 0.0746 mol of sulphuric acid is consumed."),
    CASE(KL, "case-ka-acid", "difficult",
         "Molar conductivities of ethanoic acid at 298 K: 0.10 M, 5.2; 0.010 M, 16.5; 0.0010 M, 48.5 S cm² mol⁻¹. For KCl the values change only from 129 to 147 over the same range. Λ°m(CH₃COOH) = 390.5 S cm² mol⁻¹.",
         [("The degree of dissociation of 0.0010 M ethanoic acid is about", [
              ("0.124", True, "48.5 ÷ 390.5."),
              ("0.0042", False, "That uses 1.65 instead of 48.5."),
              ("8.05", False, "Divide Λm by Λ°m."),
              ("0.485", False, "Λ°m is 390.5."),
          ]),
          ("Ka from the 0.0010 M data is about", [
              ("1.8 × 10⁻⁵", True, "cα²/(1 − α) = 0.0010 × 0.0154 / 0.876."),
              ("1.5 × 10⁻⁴", False, "Remember the factor c = 0.0010."),
              ("1.2 × 10⁻¹", False, "That's α."),
              ("1.8 × 10⁻³", False, "Square α."),
          ]),
          ("Which sketch in the figure has the shape of ethanoic acid's Λm–√c graph?", [
              ("(b)", True, "A weak electrolyte: Λm shoots up steeply as c approaches zero."),
              ("(a)", False, "A gently falling straight line is a strong electrolyte like KCl."),
              ("(c)", False, "Λm does change with concentration."),
              ("(d)", False, "Λm rises on dilution (as √c falls), not with concentration."),
          ]),
          ("For KCl, Λm changes little because KCl", [
              ("is fully ionised at all these concentrations", True, "Only ion–ion attraction changes."),
              ("doesn't conduct", False, "It conducts well."),
              ("is a weak electrolyte", False, "It's strong."),
              ("forms dimers", False, "It's an ionic salt."),
          ])]),
    CASE(NE, "case-ph-meter", "difficult",
         "A simple pH probe uses a hydrogen electrode (Pt, H₂ at 1 bar) in the test solution, connected to a standard hydrogen electrode. At 298 K the potential of the test electrode is E = −0.059 pH.",
         [("In a solution of pH 2, the test electrode's potential is", [
              ("−0.118 V", True, "−0.059 × 2."),
              ("+0.118 V", False, "The sign is negative for pH > 0."),
              ("−0.059 V", False, "Multiply by the pH, 2."),
              ("0 V", False, "Only at pH 0."),
          ]),
          ("This equation comes from the Nernst equation for", [
              ("$\\ce{2H+ + 2e- -> H2}$", True, "E = 0 − (0.059/2) log(1/[H⁺]²)."),
              ("$\\ce{Cu^2+ + 2e- -> Cu}$", False, "That's a copper electrode."),
              ("$\\ce{O2 + 4H+ + 4e- -> 2H2O}$", False, "This electrode uses hydrogen gas."),
              ("$\\ce{Zn -> Zn^2+ + 2e-}$", False, "No zinc is involved."),
          ]),
          ("In a solution where the potential is −0.472 V, the pH is", [
              ("8", True, "0.472 ÷ 0.059."),
              ("4", False, "0.472 ÷ 0.059 = 8."),
              ("0.472", False, "That's −E."),
              ("6", False, "Check the division."),
          ]),
          ("Raising the H₂ pressure above 1 bar would make the potential", [
              ("more negative", True, "H₂ is the product of the reduction; more product lowers E."),
              ("more positive", False, "H₂ appears on the product side, so higher pressure lowers E."),
              ("unchanged", False, "The pressure of H₂ enters the Nernst equation."),
              ("zero", False, "It changes, but not to zero."),
          ])]),
    CASE(CR, "case-pipes", "difficult",
         "Underground steel water pipes are protected by burying blocks of magnesium nearby and connecting them to the pipe with a wire. The blocks are replaced every few years. E° (V): Mg²⁺/Mg −2.36, Zn²⁺/Zn −0.76, Fe²⁺/Fe −0.44, Sn²⁺/Sn −0.14, Cu²⁺/Cu +0.34.",
         [("In this arrangement the magnesium block acts as", [
              ("the anode, and is oxidised", True, "It's more easily oxidised than iron."),
              ("the cathode", False, "The pipe is now the cathode."),
              ("a barrier coating", False, "It's connected by a wire, not a coat."),
              ("a catalyst", False, "It's consumed."),
          ]),
          ("The blocks must be replaced because", [
              ("magnesium is gradually used up by oxidation", True, "It's sacrificed."),
              ("they become too heavy", False, "They're consumed, not weighted."),
              ("iron deposits on them", False, "Mg is oxidised; nothing deposits."),
              ("they stop conducting", False, "They dissolve away."),
          ]),
          ("Which other metal could also be used?", [
              ("Zinc", True, "Also below iron in E°."),
              ("Tin", False, "Tin is above iron: the pipe would corrode faster."),
              ("Copper", False, "Copper would speed up the pipe's corrosion."),
              ("Silver", False, "Silver is much less reactive than iron."),
          ]),
          ("The E°cell between magnesium and iron is", [
              ("1.92 V", True, "−0.44 − (−2.36)."),
              ("2.80 V", False, "Subtract: cathode (Fe) minus anode (Mg)."),
              ("−1.92 V", False, "Iron is the cathode here."),
              ("0.44 V", False, "Use both potentials."),
          ])]),
    CASE(FL, "case-aluminium", "difficult",
         "A modern aluminium plant runs each cell at 1.0 × 10⁵ A. Alumina is dissolved in molten cryolite; aluminium forms at the carbon cathode, and oxygen at the carbon anodes reacts with them to form CO₂. (Al = 27 g mol⁻¹, F = 96 500 C mol⁻¹)",
         [("Charge passed by one cell in one hour:", [
              ("3.6 × 10⁸ C", True, "1.0 × 10⁵ × 3600."),
              ("1.0 × 10⁵ C", False, "Multiply by 3600 s."),
              ("6.0 × 10⁶ C", False, "One hour is 3600 s, not 60."),
              ("3.6 × 10⁵ C", False, "The current is 10⁵ A."),
          ]),
          ("Mass of aluminium made per hour is about", [
              ("34 kg", True, "3.6 × 10⁸/96 500 = 3731 mol e⁻; ÷ 3 × 27 g."),
              ("101 kg", False, "Divide by 3 for Al³⁺."),
              ("11 kg", False, "Multiply by 27 g mol⁻¹ after dividing by 3."),
              ("3.4 kg", False, "Check the powers of ten."),
          ]),
          ("The carbon anodes must be replaced because", [
              ("they are burnt away by the oxygen produced", True, "C + O₂ → CO₂."),
              ("aluminium deposits on them", False, "Al forms at the cathode."),
              ("cryolite dissolves them", False, "Oxygen attacks them."),
              ("they melt", False, "Carbon doesn't melt here."),
          ]),
          ("Cryolite is used because it", [
              ("lowers the melting point and improves conductivity", True, "Alumina alone melts above 2000 °C."),
              ("is the source of aluminium", False, "Alumina is the source."),
              ("acts as the cathode", False, "Carbon lining is the cathode."),
              ("absorbs the oxygen", False, "The anodes react with oxygen."),
          ])]),
    CASE(CG, "case-equil-k", "difficult",
         "Two possible reactions are considered at 298 K: (1) $\\ce{Cu(s) + 2Ag+(aq) -> Cu^2+(aq) + 2Ag(s)}$, using E°(Cu²⁺/Cu) = 0.34 V and E°(Ag⁺/Ag) = 0.80 V; (2) $\\ce{Cu^2+ + 2Fe^2+ -> Cu + 2Fe^3+}$, using E°(Fe³⁺/Fe²⁺) = 0.77 V.",
         [("E°cell for reaction (1) is", [
              ("0.46 V", True, "0.80 − 0.34."),
              ("1.14 V", False, "Subtract the anode."),
              ("1.26 V", False, "Don't double E° for silver."),
              ("−0.46 V", False, "Ag⁺ is reduced: cathode."),
          ]),
          ("E°cell for reaction (2) is", [
              ("−0.43 V", True, "0.34 − 0.77: Cu²⁺ would be the cathode."),
              ("+0.43 V", False, "Cu²⁺ is reduced in (2): 0.34 − 0.77."),
              ("1.11 V", False, "Subtract, don't add."),
              ("0 V", False, "The potentials differ."),
          ]),
          ("Which reaction has K > 1?", [
              ("Reaction (1) only", True, "Positive E° means K > 1."),
              ("Reaction (2) only", False, "Its E° is negative."),
              ("Both", False, "(2) has a negative E°."),
              ("Neither", False, "(1) has a positive E°."),
          ]),
          ("log K for reaction (1) is about", [
              ("15.6", True, "2 × 0.46 ÷ 0.059."),
              ("7.8", False, "Include n = 2."),
              ("0.46", False, "That's E°."),
              ("31.2", False, "n is 2, not 4."),
          ])]),
    CASE(EP, "case-reactivity", "difficult",
         "Standard reduction potentials (V): Li⁺/Li −3.05, Mg²⁺/Mg −2.36, Al³⁺/Al −1.66, Zn²⁺/Zn −0.76, Ni²⁺/Ni −0.25, Cu²⁺/Cu +0.34, Ag⁺/Ag +0.80, Br₂/Br⁻ +1.09, Cl₂/Cl⁻ +1.36, F₂/F⁻ +2.87.",
         [("The strongest reducing agent in the list is", [
              ("Li", True, "Most negative E°."),
              ("F⁻", False, "F⁻ is the weakest reducing agent."),
              ("Mg²⁺", False, "Ions here are oxidising agents."),
              ("Ag", False, "Ag is a weak reducing agent."),
          ]),
          ("Which can oxidise Br⁻ to Br₂ under standard conditions?", [
              ("Cl₂", True, "E°(Cl₂/Cl⁻) is higher than E°(Br₂/Br⁻)."),
              ("Ag⁺", False, "0.80 V is below 1.09 V."),
              ("Cu²⁺", False, "0.34 V is too low."),
              ("Zn²⁺", False, "Zn²⁺ is a very weak oxidising agent."),
          ]),
          ("Can nickel displace copper from CuSO₄ solution?", [
              ("Yes, E°cell = +0.59 V", True, "0.34 − (−0.25)."),
              ("No, E°cell = −0.59 V", False, "Ni is the anode: 0.34 − (−0.25) is positive."),
              ("Yes, E°cell = +0.09 V", False, "Subtract a negative: 0.34 + 0.25."),
              ("No, metals never displace each other", False, "More reactive metals displace less reactive ones."),
          ]),
          ("Which metal could NOT be used to make hydrogen from dilute acid?", [
              ("Copper", True, "E° is above zero, so Cu can't reduce H⁺."),
              ("Zinc", False, "Zinc reduces H⁺."),
              ("Magnesium", False, "Magnesium reduces H⁺."),
              ("Nickel", False, "Nickel's E° is below zero."),
          ])]),
    Q(NE, "full-calc", 5, "difficult", "For the cell $\\ce{Ni(s) | Ni^2+(0.010 M)}$ ‖ $\\ce{H+(0.10 M) | H2(1 bar) | Pt}$ at 298 K, E°(Ni²⁺/Ni) = −0.25 V. (a) Write the cell reaction. (b) Calculate E°cell and E_cell. (c) Calculate ΔrG and K. (d) Comment on your answer to (b).",
      "(a) Ni(s) + 2H⁺(aq) → Ni²⁺(aq) + H₂(g), with n = 2.\n"
      "(b) E°cell = 0 − (−0.25) = 0.25 V, and Q = [Ni²⁺]/[H⁺]² = 0.010 ÷ (0.10)² = 1, so E_cell = 0.25 − 0.0295 log 1 = 0.25 V.\n"
      "(c) ΔrG = −2 × 96 500 × 0.25 = −48.3 kJ mol⁻¹, and log K = 2 × 0.25 ÷ 0.059 = 8.47, so K ≈ 3.0 × 10⁸.\n"
      "(d) E_cell equals E°cell here, even though no concentration is 1 M, because Q works out to exactly 1.\n"
      "It is the reaction quotient, not each concentration separately, that decides the shift from E°."),
    Q(KL, "kohl-full", 5, "difficult", "State Kohlrausch's law. Using Λ°m values HCl 426.2, NaCl 126.4 and CH₃COONa 91.0 S cm² mol⁻¹, find Λ°m of ethanoic acid. If 0.0010 M ethanoic acid has Λm = 48.5 S cm² mol⁻¹, find α and Ka, and explain why α is much larger than in a 0.10 M solution.",
      "Kohlrausch's law: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion.\n"
      "Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹.\n"
      "α = Λm/Λ°m = 48.5 ÷ 390.8 = 0.124.\n"
      "Ka = cα²/(1 − α) = 0.0010 × (0.124)² ÷ 0.876 = 1.76 × 10⁻⁵.\n"
      "By Ostwald's dilution law α ≈ √(Ka/c), so diluting from 0.10 M to 0.0010 M increases α about tenfold."),
    Q(FL, "electrolysis-full", 5, "difficult", "Distinguish between a galvanic cell and an electrolytic cell. State Faraday's second law. When a current is passed through acidified water for some time, 0.020 mol of H₂ is produced; how much charge was passed, and how many moles of O₂ are formed?",
      "A galvanic cell converts the chemical energy of a spontaneous reaction into electrical energy, and its anode is negative.\n"
      "An electrolytic cell uses electrical energy to drive a non-spontaneous reaction, and its anode is positive.\n"
      "Second law: the amounts of different substances liberated by the same quantity of electricity are proportional to their chemical equivalent weights.\n"
      "2H⁺ + 2e⁻ → H₂, so 0.020 mol H₂ needs 0.040 mol of electrons = 0.040 × 96 500 = 3860 C.\n"
      "2H₂O → O₂ + 4H⁺ + 4e⁻, so the same 0.040 mol of electrons gives 0.010 mol of O₂."),
    Q(CR, "galv-vs-tin", 5, "difficult", "Explain, using electrode potentials, why (a) a zinc coating protects iron even when scratched, (b) a tin coating protects iron only while unbroken, and (c) iron rusts faster in contact with copper. E° (V): Zn²⁺/Zn −0.76, Fe²⁺/Fe −0.44, Sn²⁺/Sn −0.14, Cu²⁺/Cu +0.34.",
      "Rusting is electrochemical: the metal that is more easily oxidised (lower E°) becomes the anode and corrodes.\n"
      "(a) Zinc has a lower E° than iron, so at a scratch zinc is the anode and is oxidised, while iron is the cathode and is protected (sacrificial protection).\n"
      "(b) Tin has a higher E° than iron, so it protects only as a barrier; at a scratch iron becomes the anode and rusts.\n"
      "(c) Copper has a much higher E° than iron, so iron in contact with copper becomes the anode of a cell and is oxidised faster.\n"
      "So a protective metal must have a lower reduction potential than iron to protect it sacrificially."),
    Q(BA, "lead-charge-discharge", 5, "difficult", "Write the reactions at each electrode of a lead storage battery during discharge and during charging. Explain the change in the density of the electrolyte, and calculate the mass of H₂SO₄ used when the battery delivers 9650 C. (H₂SO₄ = 98 g mol⁻¹)",
      "Discharge, anode: Pb + SO₄²⁻ → PbSO₄ + 2e⁻; cathode: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O.\n"
      "Charging reverses these: at one electrode PbSO₄ + 2e⁻ → Pb + SO₄²⁻, and at the other PbSO₄ + 2H₂O → PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻.\n"
      "On discharge H₂SO₄ is used up and water formed, so the density falls; charging restores it.\n"
      "9650 C is 0.10 mol of electrons, and the overall reaction uses 2 mol H₂SO₄ per 2 mol of electrons.\n"
      "So 0.10 mol of H₂SO₄, a mass of 9.8 g, is used."),
    Q(CG, "thermo-full", 5, "difficult", "For a cell reaction, show how ΔrG°, E°cell and K are related. For the reaction $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ (E°cell = 1.10 V), calculate ΔrG° and log K. Explain why ΔrG° changes but E°cell does not if the equation is doubled.",
      "ΔrG° = −nFE°cell, and also ΔrG° = −RT ln K = −2.303RT log K.\n"
      "Combining them gives E°cell = (2.303RT/nF) log K = (0.059/n) log K at 298 K.\n"
      "With n = 2, ΔrG° = −2 × 96 500 × 1.10 = −2.12 × 10⁵ J mol⁻¹ = −212 kJ mol⁻¹.\n"
      "log K = 2 × 1.10 ÷ 0.059 = 37.3, so K ≈ 2 × 10³⁷.\n"
      "If the equation is doubled, n and the amount of reaction double, so ΔrG° (extensive) doubles, but the energy per unit charge, E°cell, is unchanged."),
]

figp(QS, "case-ka-acid", conductivity_panels(), "The figure shows four sketches of Λm against √c.")
figp(QS, "case-kohl-table", kcl_line(), "The figure shows measured Λm values for KCl plotted against √c.")
fig(QS, "daniell-dilute", nernst_line(), "The figure shows how the emf of a Daniell cell (E°cell = 1.10 V) at 298 K changes with log Q, where Q = [Zn²⁺]/[Cu²⁺]. For [Zn²⁺] = 0.10 M and [Cu²⁺] = 1.0 M, the emf is about")
build("chemistry-12", "electrochemistry", QS)
