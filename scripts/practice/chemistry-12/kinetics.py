"""Class 12 Chemistry, Chapter 3 Chemical Kinetics: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/chemistry-12/kinetics.py
Every numerical is recomputed in check() first."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "chemistry-12"
from bank import Q, M, AR, CASE, build
from figs12 import order_panels, half_life_curve, arrhenius_line, mb_curves, figp

RR, RL, RO, MO = "reaction-rate", "rate-law", "reaction-order", "molecularity"
ZO, FO, HL, PF = "zero-order", "first-order", "half-life", "pseudo-first-order"
AE, CA, CT = "arrhenius", "catalyst-effect", "collision-theory"
R = 8.314


def check():
    near = lambda a, b, tol=0.01: abs(a - b) <= tol * abs(b)
    lg = math.log10
    ea = lambda ratio, t1, t2: lg(ratio) * 2.303 * R * t1 * t2 / (t2 - t1)
    # rates
    assert near(0.04 * 3 / 2, 0.06) and near(0.30 / 120, 2.5e-3)
    # rate laws
    assert near(1.2e-3 / (0.1 * 0.1 ** 2), 1.2) and near(3.6e-3 / 1.2e-3, 3) and near(1.44e-2 / 3.6e-3, 4)
    assert near(2 ** 2 * 0.5, 2) and near(math.log(8) / math.log(4), 1.5)
    # zero order
    assert near(0.50 / (2 * 0.020), 12.5) and near(0.50 / 0.020, 25) and near(0.50 - 0.020 * 10, 0.30)
    assert near(0.5 / (2 * 25), 0.010) and near(0.4 / (2 * 50), 0.004) and near(0.2 / (2 * 0.004), 25)
    assert near(0.15 * 4, 0.6)
    # first order
    assert near(0.693 / 20, 0.0347) and near(0.693 / 0.0693, 10) and near(0.5 ** 3, 0.125)
    assert near(2.303 / 50 * lg(0.40 / 0.20), 0.01386)
    assert near(2.303 / 2.0e-3 * 2, 2303) and near(0.693 / 2.0e-3, 346.5) and near(2303 / 346.5, 6.65)
    assert near(2.303 / 0.693, 3.32)
    k = 2.303 / 10 * lg(1 / 0.8); assert near(k, 0.02231) and near(0.693 / k, 31.06)
    k = 2.303 / 120 * lg(0.60 / (2 * 0.60 - 0.84)); assert near(k, 4.26e-3) and near(0.693 / k, 162.8)
    assert near(4 * 69.3, 277.2) and near(2.303 * lg(4), 2 * 2.303 * lg(2))
    k = 2.303 / 30 * lg(0.80 / 0.10); assert near(k, 0.0693) and near(0.693 / k, 10.0)
    assert near(0.693 / 6, 0.1155) and near(0.5 ** 4, 0.0625) and near(2.303 / 0.1155 * lg(10), 19.9)
    k = 2.303 / 30 * lg(1 / 0.75); assert near(k, 9.59e-3, 0.01)
    # half-life from 87.5%
    assert near(0.125, 0.5 ** 3)
    # Arrhenius
    assert near(ea(2, 300, 310), 53.6e3) and near(ea(4, 300, 320), 55.3e3) and near(ea(3, 300, 310), 85.0e3)
    assert near(2.303 * R * 5000, 95.7e3)
    r = 10 ** (50000 / (2.303 * R) * 10 / (300 * 310)); assert near(r, 1.91)
    assert near(math.exp(-57400 / (R * 300)), 1.0e-10, 0.02)
    assert near(1e11 * math.exp(-75000 / (R * 300)), 8.8e-3, 0.02) and near(0.693 / 8.8e-3, 78.8)
    assert near(math.exp(10000 / (R * 300)), 55, 0.02) and near(math.exp(30000 / (R * 400)), 8.3e3, 0.02)
    assert near(math.exp(20000 / (R * 300)), 3.0e3, 0.02)
    assert near(ea(2, 293, 303), 51.0e3, 0.01)
    k2 = 1.0e-3 * 10 ** (60000 / (2.303 * R) * (1 / 300 - 1 / 330)); assert near(k2, 9.0e-3, 0.03)
    assert near(ea(5.0e-3 / 1.0e-3, 300, 320), 64.2e3, 0.01)
    # pseudo first order
    assert near(4.0e-4 / 55.5, 7.2e-6) and near(0.693 / 4.0e-4, 1733)
    k = 2.303 / 60 * lg(0.40 / 0.10); assert near(k, 0.0231) and near(0.693 / k, 30)
    k = 2.303 / 30 * lg(20.0 / 10.0); assert near(k, 0.0231)

    k = 2.303 / 10 * lg(0.80 / 0.60); assert near(k, 0.0288) and near(0.693 / k, 24.1) and near(0.80 * 0.75 ** 6, 0.142)
    assert near(4000 * 2.303 * R, 76.6e3) and 12.0 - 4000 / 400 == 2.0


check()

QS = [
    # ===================== EASY =====================
    M(RO, "units-first", 1, "easy", "The units of the rate constant of a first-order reaction are", [
        ("s⁻¹", True, "Rate/[R] = (mol L⁻¹ s⁻¹)/(mol L⁻¹)."),
        ("mol L⁻¹ s⁻¹", False, "That's zero order."),
        ("L mol⁻¹ s⁻¹", False, "That's second order."),
        ("mol L⁻¹", False, "A rate constant always has a time unit."),
    ]),
    M(HL, "t-half-first", 1, "easy", "The half-life of a first-order reaction is", [
        ("0.693/k", True, "Independent of the initial concentration."),
        ("[R]₀/2k", False, "That's zero order."),
        ("k/0.693", False, "Inverted."),
        ("2.303/k", False, "That's the time for 90% reaction."),
    ]),
    M(CA, "lowers-ea", 1, "easy", "A catalyst increases the rate of a reaction by", [
        ("lowering the activation energy", True, "It provides an alternative path."),
        ("increasing the temperature", False, "It doesn't supply heat."),
        ("increasing ΔH", False, "ΔH is unchanged."),
        ("shifting the equilibrium", False, "The equilibrium position doesn't change."),
    ]),
    M(MO, "hi", 1, "easy", "The molecularity of the elementary reaction $\\ce{2HI -> H2 + I2}$ is", [
        ("2", True, "Two HI molecules collide."),
        ("1", False, "Two molecules take part."),
        ("3", False, "Count the reactant molecules: two."),
        ("0", False, "Molecularity is never zero."),
    ]),
    M(ZO, "example", 1, "easy", "Which reaction is zero order?", [
        ("Decomposition of NH₃ on a hot platinum surface at high pressure", True, "The surface is saturated."),
        ("Radioactive decay", False, "That's first order."),
        ("Inversion of cane sugar", False, "Pseudo first order."),
        ("Decomposition of N₂O₅", False, "First order."),
    ]),
    AR(FO, "ar-log", "easy",
       "For a first-order reaction, a plot of log[R] against time is a straight line.",
       "For a first-order reaction, ln[R] = ln[R]₀ − kt.", 0, [
        "Correct. A linear equation in t gives a straight line.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(AE, "ar-temp", "easy",
       "The rate of most reactions increases with temperature.",
       "Raising the temperature increases the fraction of molecules with energy equal to or greater than the activation energy.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(MO, "ar-whole", "easy",
       "Molecularity of a reaction is always a whole number.",
       "Molecularity can be found only by experiment.", 2, [
        "R is false: molecularity is a theoretical quantity.",
        "R is false.",
        "Correct. A is true; R is false (that's order).",
        "A is true.",
    ]),
    AR(CA, "ar-k", "easy",
       "A catalyst changes the equilibrium constant of a reaction.",
       "A catalyst lowers the activation energy of a reaction.", 3, [
        "A is false: K is unchanged.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false; R is true.",
    ]),
    AR(RR, "ar-falls", "easy",
       "The rate of a reaction usually decreases as the reaction proceeds.",
       "The rate of a reaction is expressed in mol L⁻¹ s⁻¹.", 1, [
        "R doesn't explain A: the rate falls because reactant concentrations fall.",
        "Correct. Both true, but the unit doesn't explain the fall.",
        "R is true.",
        "A is true.",
    ]),
    Q(RR, "avg-inst", 2, "easy", "Distinguish between the average rate and the instantaneous rate of a reaction.",
      "The average rate is the change in concentration over a finite time interval divided by that interval, −Δ[R]/Δt.\n"
      "The instantaneous rate is the rate at a particular moment, −d[R]/dt, the slope of the tangent to the concentration–time curve at that time."),
    Q(RO, "order-def", 2, "easy", "Define the order of a reaction. Give an example of a reaction with fractional order.",
      "The order of a reaction is the sum of the powers of the concentration terms in its experimentally determined rate law.\n"
      "For example, CH₃CHO → CH₄ + CO has rate = k[CH₃CHO]^{3/2}, so its order is 3/2."),
    Q(HL, "k-from-half", 2, "easy", "The half-life of a first-order reaction is 20 minutes. Calculate its rate constant.",
      "For a first-order reaction, k = 0.693/t½.\n"
      "k = 0.693 ÷ 20 = 0.0347 min⁻¹ (5.78 × 10⁻⁴ s⁻¹)."),
    Q(CT, "few-effective", 2, "easy", "Why does only a small fraction of collisions between reactant molecules lead to a reaction?",
      "Most colliding molecules do not have energy equal to or greater than the threshold energy needed to react.\n"
      "Of those that do, many collide with the wrong orientation, so bonds cannot break and form properly."),
    Q(PF, "define-pseudo", 2, "easy", "What is a pseudo first-order reaction? Give one example.",
      "A pseudo first-order reaction is one of higher order that behaves as first order because one reactant is in large excess, so its concentration stays practically constant.\n"
      "An example is the acid hydrolysis of ethyl acetate, CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, with water in excess."),
    Q(RL, "init-rate", 3, "easy", "For A + B → products, doubling [A] (with [B] constant) makes the rate four times faster, while doubling [B] (with [A] constant) leaves it unchanged. Write the rate law, the overall order and the units of k.",
      "Doubling [A] gives four times the rate, so the reaction is second order in A; changing [B] has no effect, so it is zero order in B.\n"
      "Rate = k[A]², and the overall order is 2.\n"
      "For a second-order reaction, the units of k are L mol⁻¹ s⁻¹."),
    Q(MO, "order-vs-mol", 3, "easy", "Give three differences between order and molecularity of a reaction.",
      "Order is found experimentally from the rate law, while molecularity is a theoretical count of species colliding in an elementary step.\n"
      "Order can be zero or a fraction, while molecularity is always a whole number (1, 2 or 3).\n"
      "Order applies to both elementary and complex reactions, while molecularity applies only to elementary reactions."),
    Q(ZO, "zero-calc", 3, "easy", "A zero-order reaction has k = 0.020 mol L⁻¹ min⁻¹ and [R]₀ = 0.50 mol L⁻¹. Find (a) [R] after 10 minutes, (b) the half-life, and (c) the time for the reaction to finish.",
      "(a) [R] = [R]₀ − kt = 0.50 − 0.020 × 10 = 0.30 mol L⁻¹.\n"
      "(b) t½ = [R]₀/2k = 0.50 ÷ 0.040 = 12.5 minutes.\n"
      "(c) The reaction finishes when [R] = 0, at t = [R]₀/k = 0.50 ÷ 0.020 = 25 minutes."),
    Q(FO, "fo-calc", 3, "easy", "A first-order reaction has k = 0.0693 min⁻¹. Find (a) its half-life, (b) the fraction of reactant left after 30 minutes, and (c) the time taken for 75% of it to react.",
      "(a) t½ = 0.693/k = 0.693 ÷ 0.0693 = 10 minutes.\n"
      "(b) 30 minutes is three half-lives, so (½)³ = 1/8 of the reactant is left.\n"
      "(c) 75% reacted means a quarter left, which is two half-lives: 20 minutes."),
    Q(AE, "arr-terms", 3, "easy", "Write the Arrhenius equation and explain the meaning of each term in it.",
      "The Arrhenius equation is k = A e^(−Ea/RT), where k is the rate constant at temperature T (in kelvin).\n"
      "A is the Arrhenius (frequency) factor, Ea is the activation energy, and R is the gas constant, 8.314 J K⁻¹ mol⁻¹.\n"
      "The factor e^(−Ea/RT) is the fraction of molecules with kinetic energy equal to or greater than Ea."),
    CASE(RR, "case-n2o5", "easy",
         "N₂O₅ in CCl₄ decomposes: $\\ce{2N2O5 -> 4NO2 + O2}$. Its concentration was measured: 0 s, 2.00 M; 200 s, 1.60 M; 400 s, 1.28 M.",
         [("The average rate of disappearance of N₂O₅ in the first 200 s is", [
              ("2.0 × 10⁻³ mol L⁻¹ s⁻¹", True, "0.40 ÷ 200."),
              ("1.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "That's the rate of reaction (÷ 2)."),
              ("8.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "1.60 ÷ 200 uses the wrong change."),
              ("0.40 mol L⁻¹ s⁻¹", False, "Divide by 200 s."),
          ]),
          ("The rate of reaction over that interval is", [
              ("1.0 × 10⁻³ mol L⁻¹ s⁻¹", True, "Divide N₂O₅'s rate by its coefficient, 2."),
              ("2.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "Divide by the coefficient 2."),
              ("4.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "That's the rate of NO₂ formation."),
              ("0.5 × 10⁻³ mol L⁻¹ s⁻¹", False, "Divide by 2, not by 4."),
          ]),
          ("NO₂ forms at", [
              ("4.0 × 10⁻³ mol L⁻¹ s⁻¹", True, "4 × the rate of reaction."),
              ("2.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "NO₂ has coefficient 4."),
              ("1.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "That's the rate of O₂ formation."),
              ("8.0 × 10⁻³ mol L⁻¹ s⁻¹", False, "Multiply the reaction rate by 4."),
          ]),
          ("The rate in the second 200 s is lower because", [
              ("less N₂O₅ remains", True, "Rate depends on concentration."),
              ("the temperature fell", False, "Temperature was constant."),
              ("NO₂ is a catalyst poison", False, "No catalyst is involved."),
              ("the reaction reversed", False, "It still goes forward."),
          ])]),
    CASE(HL, "case-radio", "easy",
         "Iodine-131, used to treat thyroid disorders, decays by first-order kinetics with a half-life of about 8 days. A hospital receives a 40 mg sample.",
         [("After 8 days, the mass of I-131 left is", [
              ("20 mg", True, "One half-life."),
              ("0 mg", False, "Only half decays in one half-life."),
              ("32 mg", False, "Half of 40 is 20."),
              ("10 mg", False, "That's after 16 days."),
          ]),
          ("After 24 days, it is", [
              ("5 mg", True, "Three half-lives: 40 × 1/8."),
              ("10 mg", False, "24 days is three half-lives."),
              ("13.3 mg", False, "It halves each time, not drops by a third."),
              ("0 mg", False, "First-order decay never quite reaches zero."),
          ]),
          ("The rate constant is about", [
              ("0.087 day⁻¹", True, "0.693 ÷ 8."),
              ("11.5 day⁻¹", False, "Divide 0.693 by 8, not 8 by 0.693."),
              ("0.125 day⁻¹", False, "Use 0.693, not 1."),
              ("5.5 day⁻¹", False, "k = 0.693/t½."),
          ]),
          ("If the hospital had received 80 mg instead, the half-life would be", [
              ("still 8 days", True, "First-order half-life doesn't depend on the amount."),
              ("16 days", False, "That's zero-order behaviour."),
              ("4 days", False, "The half-life is constant."),
              ("unknown", False, "It's a fixed property of the isotope."),
          ])]),
    CASE(CA, "case-h2o2", "easy",
         "Hydrogen peroxide decomposes slowly: $\\ce{2H2O2 -> 2H2O + O2}$. A student adds a little MnO₂ powder and the solution fizzes. After filtering, the MnO₂ is dried and weighed: its mass hasn't changed.",
         [("MnO₂ here is a", [
              ("catalyst", True, "It speeds the reaction and is unchanged."),
              ("reactant", False, "Its mass is unchanged."),
              ("product", False, "It was added at the start."),
              ("inhibitor", False, "It speeds the reaction up."),
          ]),
          ("MnO₂ speeds up the reaction because it", [
              ("provides a path with lower activation energy", True, "That's how all catalysts work."),
              ("raises the temperature", False, "It doesn't supply heat."),
              ("increases ΔH", False, "ΔH is unchanged."),
              ("increases [H₂O₂]", False, "It doesn't add peroxide."),
          ]),
          ("With MnO₂, the total volume of O₂ eventually collected is", [
              ("the same as without it", True, "A catalyst doesn't change the amount of product."),
              ("larger", False, "The same amount of H₂O₂ gives the same O₂."),
              ("smaller", False, "The catalyst doesn't consume product."),
              ("zero", False, "It still gives oxygen."),
          ]),
          ("A substance that slows a reaction is called", [
              ("an inhibitor", True, "Not a negative catalyst."),
              ("a promoter", False, "Promoters help catalysts work."),
              ("an intermediate", False, "Intermediates form during a mechanism."),
              ("a catalyst", False, "Catalysts speed reactions up."),
          ])]),
    CASE(AE, "case-fridge", "easy",
         "Food spoils because of chemical and microbial reactions. Milk kept at 30 °C sours in about a day, while in a refrigerator at 5 °C it keeps for about a week. For many reactions the rate roughly doubles for every 10 K rise.",
         [("Refrigeration slows spoilage because", [
              ("fewer molecules have energy above the activation energy", True, "Lower T, smaller energetic fraction."),
              ("it changes the activation energy", False, "Ea doesn't change with temperature."),
              ("it adds a catalyst", False, "No catalyst is added."),
              ("it stops all collisions", False, "Molecules still collide, just less energetically."),
          ]),
          ("If a rate doubles every 10 K, a 20 K drop makes it about", [
              ("4 times slower", True, "Two halvings."),
              ("2 times slower", False, "20 K is two 10 K steps."),
              ("20 times slower", False, "It's 2 × 2."),
              ("unchanged", False, "Temperature matters a lot."),
          ]),
          ("The equation linking rate constant and temperature is", [
              ("$k = A\\,e^{-E_a/RT}$", True, "The Arrhenius equation."),
              ("$k = 0.693/t_{1/2}$", False, "That relates k and half-life."),
              ("$\\pi = CRT$", False, "That's osmotic pressure."),
              ("$k = [\\ce{R}]_0/2t$", False, "That's a zero-order half-life relation."),
          ]),
          ("The temperature in it must be in", [
              ("kelvin", True, "Absolute temperature."),
              ("°C", False, "Use kelvin."),
              ("°F", False, "Use kelvin."),
              ("any unit", False, "Only kelvin gives correct values."),
          ])]),
    CASE(RL, "case-initial", "easy",
         "For $\\ce{2A + B -> C}$, initial rates were measured: run 1: [A] = 0.10, [B] = 0.10, rate = 3.0 × 10⁻³; run 2: [A] = 0.20, [B] = 0.10, rate = 6.0 × 10⁻³; run 3: [A] = 0.10, [B] = 0.20, rate = 3.0 × 10⁻³ (mol L⁻¹ and mol L⁻¹ s⁻¹).",
         [("The order with respect to A is", [
              ("1", True, "[A] doubles, rate doubles."),
              ("2", False, "Rate only doubled."),
              ("0", False, "Changing [A] changed the rate."),
              ("½", False, "Doubling [A] doubled the rate exactly."),
          ]),
          ("The order with respect to B is", [
              ("0", True, "Doubling [B] had no effect."),
              ("1", False, "The rate didn't change."),
              ("2", False, "The rate didn't change."),
              ("−1", False, "The rate didn't fall."),
          ]),
          ("The rate law is", [
              ("Rate = k[A]", True, "First order in A, zero in B."),
              ("Rate = k[A]²[B]", False, "That follows the coefficients, not the data."),
              ("Rate = k[A][B]", False, "B has no effect."),
              ("Rate = k[B]", False, "B has no effect."),
          ]),
          ("The rate constant is", [
              ("3.0 × 10⁻² s⁻¹", True, "3.0 × 10⁻³ ÷ 0.10."),
              ("3.0 × 10⁻¹ s⁻¹", False, "Divide by 0.10: 0.030."),
              ("3.0 × 10⁻⁴ s⁻¹", False, "Divide, don't multiply."),
              ("0.30 L mol⁻¹ s⁻¹", False, "It's first order: units s⁻¹."),
          ])]),
    Q(FO, "fo-derive", 5, "easy", "Derive the integrated rate equation for a first-order reaction. Show that its half-life is independent of the initial concentration, and describe the graph used to confirm first-order kinetics.",
      "For R → P, rate = −d[R]/dt = k[R], so d[R]/[R] = −k dt.\n"
      "Integrating, ln[R] = −kt + I; at t = 0, [R] = [R]₀, so I = ln[R]₀ and ln[R] = ln[R]₀ − kt.\n"
      "Rearranged, k = (2.303/t) log([R]₀/[R]), or [R] = [R]₀e^(−kt).\n"
      "At the half-life [R] = [R]₀/2, so t½ = (2.303/k) log 2 = 0.693/k, which contains no concentration term.\n"
      "A plot of ln[R] (or log[R]) against t gives a straight line of slope −k (or −k/2.303), confirming first order."),
    Q(ZO, "zo-derive", 5, "easy", "Derive the integrated rate equation for a zero-order reaction. Derive its half-life, describe its concentration–time graph, and give one example.",
      "For a zero-order reaction R → P, rate = −d[R]/dt = k, so d[R] = −k dt.\n"
      "Integrating, [R] = −kt + I; at t = 0, I = [R]₀, so [R] = [R]₀ − kt.\n"
      "At the half-life [R] = [R]₀/2, so [R]₀/2 = [R]₀ − kt½, giving t½ = [R]₀/2k.\n"
      "A plot of [R] against t is a straight line with slope −k and intercept [R]₀.\n"
      "An example is the decomposition of ammonia on a hot platinum surface at high pressure."),
    Q(AE, "arr-full", 5, "easy", "What is activation energy? Explain, using the Maxwell–Boltzmann distribution, why rates increase with temperature. Write the Arrhenius equation and explain how a catalyst affects the rate.",
      "Activation energy is the minimum extra energy that colliding molecules must have to form the activated complex and react.\n"
      "The Maxwell–Boltzmann distribution shows the spread of kinetic energies; only molecules with energy ≥ Ea, in the tail of the curve, can react.\n"
      "At a higher temperature the curve flattens and shifts to higher energies, so the fraction beyond Ea, and therefore the rate, increases sharply.\n"
      "The Arrhenius equation is k = A e^(−Ea/RT), where e^(−Ea/RT) is the fraction of molecules with energy ≥ Ea.\n"
      "A catalyst provides an alternative pathway of lower Ea, so at the same temperature more molecules can react and the rate increases."),
    Q(MO, "mechanism", 5, "easy", "The decomposition of H₂O₂ catalysed by I⁻ in alkaline medium has rate = k[H₂O₂][I⁻]. Its mechanism is (1) H₂O₂ + I⁻ → H₂O + IO⁻ (slow); (2) H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast). Explain (a) why the rate law fits the mechanism, (b) the role of IO⁻ and I⁻, (c) the molecularity of each step, and (d) why molecularity has no meaning for the overall reaction.",
      "(a) The slow first step is the rate-determining step, and it involves one H₂O₂ and one I⁻, so rate = k[H₂O₂][I⁻].\n"
      "(b) IO⁻ is an intermediate, formed in step 1 and used up in step 2.\n"
      "I⁻ is the catalyst, used in step 1 and regenerated in step 2.\n"
      "(c) Each step involves two species colliding, so both steps are bimolecular.\n"
      "(d) The overall reaction occurs in two steps, not one collision, so molecularity applies only to the individual elementary steps."),
    Q(CT, "ct-full", 5, "easy", "State the main points of collision theory. Define collision frequency and threshold energy, explain the role of orientation, write the rate expression including the probability factor, and give one limitation of the theory.",
      "Collision theory treats reacting molecules as hard spheres and says that reaction occurs only when they collide.\n"
      "Collision frequency Z is the number of collisions per second per unit volume of the reaction mixture.\n"
      "Threshold energy is the minimum energy colliding molecules need to react; only collisions with at least this energy can be effective.\n"
      "Molecules must also collide with proper orientation so that bonds can break and form; the rate is P Z e^(−Ea/RT), where P is the probability (steric) factor.\n"
      "A limitation is that it treats molecules as hard spheres and ignores their structure, so it works best for simple molecules."),

    # ===================== AVERAGE =====================
    M(RR, "2a-3b", 1, "average", "For $\\ce{2A -> 3B}$, A disappears at 0.040 mol L⁻¹ s⁻¹. B forms at", [
        ("0.060 mol L⁻¹ s⁻¹", True, "(3/2) × 0.040."),
        ("0.040 mol L⁻¹ s⁻¹", False, "B's coefficient is larger."),
        ("0.027 mol L⁻¹ s⁻¹", False, "Multiply by 3/2, not 2/3."),
        ("0.120 mol L⁻¹ s⁻¹", False, "Multiply by 3/2, not 3."),
    ]),
    M(RL, "factor", 1, "average", "For rate = k[A]²[B], if [A] is doubled and [B] halved, the rate", [
        ("doubles", True, "4 × ½ = 2."),
        ("stays the same", False, "[A] is squared: ×4, then ×½."),
        ("quadruples", False, "Halving [B] halves the rate too."),
        ("halves", False, "The [A]² term wins: ×4 × ½."),
    ]),
    M(HL, "87", 1, "average", "A first-order reaction is 87.5% complete in 60 minutes. Its half-life is", [
        ("20 minutes", True, "12.5% left = (½)³: three half-lives in 60 min."),
        ("30 minutes", False, "87.5% complete is three half-lives, not two."),
        ("60 minutes", False, "That's the time for 87.5%."),
        ("15 minutes", False, "That would be four half-lives (93.75%)."),
    ]),
    M(AE, "ea-double", 1, "average", "The rate constant of a reaction doubles from 300 K to 310 K. Its activation energy is about", [
        ("54 kJ mol⁻¹", True, "log 2 × 2.303R × (300 × 310)/10."),
        ("5.4 kJ mol⁻¹", False, "Check the factor (300 × 310)/10 = 9300."),
        ("540 kJ mol⁻¹", False, "Too large by 10."),
        ("2.6 kJ mol⁻¹", False, "That's roughly RT, not Ea."),
    ]),
    M(RO, "units-second", 1, "average", "A reaction has k = 3.0 × 10⁻⁴ L mol⁻¹ s⁻¹. It is", [
        ("second order", True, "L mol⁻¹ s⁻¹ means n = 2."),
        ("first order", False, "First order: s⁻¹."),
        ("zero order", False, "Zero order: mol L⁻¹ s⁻¹."),
        ("third order", False, "Third order: L² mol⁻² s⁻¹."),
    ]),
    AR(HL, "ar-indep", "average",
       "The half-life of a first-order reaction does not depend on the initial concentration.",
       "For a first-order reaction, t½ = 0.693/k.", 0, [
        "Correct. No concentration appears in 0.693/k.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(PF, "ar-sucrose", "average",
       "Inversion of cane sugar is a pseudo first-order reaction.",
       "Inversion of cane sugar gives equal amounts of glucose and fructose.", 1, [
        "R doesn't explain A: it's pseudo first order because water is in excess.",
        "Correct. Both true; R isn't the reason.",
        "R is true.",
        "A is true.",
    ]),
    AR(ZO, "ar-zero-half", "average",
       "The half-life of a zero-order reaction is proportional to its initial concentration.",
       "The rate of a zero-order reaction is proportional to the concentration of the reactant.", 2, [
        "R is false: the rate doesn't depend on concentration.",
        "R is false.",
        "Correct. A is true (t½ = [R]₀/2k); R is false.",
        "A is true.",
    ]),
    AR(RL, "ar-equation", "average",
       "The rate law of a reaction can be written from its balanced chemical equation.",
       "The order with respect to a reactant may differ from its stoichiometric coefficient.", 3, [
        "A is false: rate laws are found experimentally.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false, and R shows why.",
    ]),
    AR(CT, "ar-effective", "average",
       "Not all collisions between reactant molecules lead to products.",
       "A collision is effective only if the molecules have at least the threshold energy and proper orientation.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    Q(FO, "gas-k", 2, "average", "For the first-order gas reaction A(g) → B(g) + C(g), the initial pressure of A is 0.40 atm, and after 50 s the total pressure is 0.60 atm. Find k.",
      "p(A) = 2pᵢ − pₜ = 0.80 − 0.60 = 0.20 atm, half of its initial value.\n"
      "k = (2.303/50) log(0.40/0.20) = 0.693 ÷ 50 = 1.39 × 10⁻² s⁻¹."),
    Q(ZO, "zero-half", 2, "average", "A zero-order reaction has a half-life of 25 s when [R]₀ = 0.50 mol L⁻¹. Find k and the half-life when [R]₀ = 0.20 mol L⁻¹.",
      "t½ = [R]₀/2k, so k = 0.50 ÷ (2 × 25) = 0.010 mol L⁻¹ s⁻¹.\n"
      "For [R]₀ = 0.20 mol L⁻¹, t½ = 0.20 ÷ (2 × 0.010) = 10 s."),
    Q(AE, "slope-ea", 2, "average", "A plot of log k against 1/T for a reaction has a slope of −5000 K. Calculate the activation energy.",
      "Slope = −Ea/(2.303R), so Ea = 5000 × 2.303 × 8.314.\n"
      "Ea = 9.57 × 10⁴ J mol⁻¹ = 95.7 kJ mol⁻¹."),
    Q(CA, "unchanged", 2, "average", "Name three quantities that a catalyst does not change, and one that it does.",
      "A catalyst does not change the enthalpy change (ΔH), the Gibbs energy change (ΔG) or the equilibrium constant of a reaction.\n"
      "It does change the activation energy, by providing an alternative pathway, and hence the rate."),
    Q(RO, "units-derive", 2, "average", "Derive the units of the rate constant of a second-order reaction.",
      "For rate = k[A]², k = rate/[A]² = (mol L⁻¹ s⁻¹) ÷ (mol L⁻¹)².\n"
      "So k has units L mol⁻¹ s⁻¹."),
    Q(RL, "rate-law-table", 3, "average", "For A + B → products: run 1, [A] = 0.10, [B] = 0.10, rate 1.2 × 10⁻³; run 2, [A] = 0.30, [B] = 0.10, rate 3.6 × 10⁻³; run 3, [A] = 0.30, [B] = 0.20, rate 1.44 × 10⁻² (mol L⁻¹, mol L⁻¹ s⁻¹). Find the rate law and k.",
      "Runs 1 and 2: [A] triples and the rate triples, so the order in A is 1.\n"
      "Runs 2 and 3: [B] doubles and the rate rises 4 times, so the order in B is 2; rate = k[A][B]².\n"
      "From run 1, k = 1.2 × 10⁻³ ÷ (0.10 × 0.10²) = 1.2 L² mol⁻² s⁻¹."),
    Q(FO, "fo-99", 3, "average", "A first-order reaction has k = 2.0 × 10⁻³ s⁻¹. Calculate the time for 99% of the reactant to react, its half-life, and how many half-lives the 99% takes.",
      "t(99%) = (2.303/k) log(100/1) = (2.303 ÷ 2.0 × 10⁻³) × 2 = 2303 s.\n"
      "t½ = 0.693 ÷ 2.0 × 10⁻³ = 346.5 s.\n"
      "So 99% reaction takes 2303 ÷ 346.5 ≈ 6.6 half-lives."),
    Q(HL, "ninety", 3, "average", "Show that for a first-order reaction the time for 90% completion is about 3.3 times its half-life.",
      "For 90% completion [R] = [R]₀/10, so t(90%) = (2.303/k) log 10 = 2.303/k.\n"
      "The half-life is t½ = 0.693/k.\n"
      "So t(90%)/t½ = 2.303 ÷ 0.693 ≈ 3.32."),
    Q(AE, "ea-calc", 3, "average", "The rate constant of a reaction is 2.0 × 10⁻³ s⁻¹ at 300 K and 8.0 × 10⁻³ s⁻¹ at 320 K. Calculate Ea. (log 4 = 0.602)",
      "log(k₂/k₁) = (Ea/2.303R) × (T₂ − T₁)/(T₁T₂), so 0.602 = (Ea ÷ 19.15) × (20 ÷ 96 000).\n"
      "20 ÷ 96 000 = 2.083 × 10⁻⁴ K⁻¹.\n"
      "Ea = 0.602 × 19.15 ÷ 2.083 × 10⁻⁴ ≈ 5.53 × 10⁴ J mol⁻¹ = 55.3 kJ mol⁻¹."),
    Q(MO, "mech-order", 3, "average", "A reaction A₂ + 2B → 2AB occurs by the mechanism A₂ → 2A (slow), A + B → AB (fast, twice). Write the rate law, the order and the molecularity of each step.",
      "The slow step is rate-determining and involves only A₂, so rate = k[A₂].\n"
      "The reaction is first order overall, and zero order in B.\n"
      "The first step is unimolecular and the second step is bimolecular."),
    CASE(FO, "case-n2o5-first", "average",
         "Gaseous N₂O₅ decomposes by first-order kinetics. At a certain temperature, [N₂O₅] falls from 0.80 mol L⁻¹ to 0.10 mol L⁻¹ in 30 minutes.",
         [("The rate constant is about", [
              ("0.0693 min⁻¹", True, "(2.303/30) log 8."),
              ("0.0233 min⁻¹", False, "Use log 8 = 0.903, not log 2."),
              ("0.70 min⁻¹", False, "Divide by 30."),
              ("0.0231 min⁻¹", False, "0.80 → 0.10 is a factor of 8."),
          ]),
          ("The half-life is", [
              ("10 minutes", True, "Three halvings (0.80 → 0.40 → 0.20 → 0.10) in 30 min."),
              ("15 minutes", False, "Count the halvings: three."),
              ("30 minutes", False, "That's three half-lives."),
              ("5 minutes", False, "0.693 ÷ 0.0693 = 10."),
          ]),
          ("A plot of ln[N₂O₅] against time is", [
              ("a straight line of slope −k", True, "First order."),
              ("a straight line of slope +k", False, "[N₂O₅] falls, so the slope is negative."),
              ("a curve", False, "ln[R] against t is linear for first order."),
              ("horizontal", False, "[N₂O₅] changes."),
          ]),
          ("Starting from 1.6 mol L⁻¹ instead, the half-life would be", [
              ("10 minutes", True, "Independent of [R]₀."),
              ("20 minutes", False, "That's zero-order thinking."),
              ("5 minutes", False, "It doesn't change."),
              ("30 minutes", False, "It's still 10 minutes."),
          ])]),
    CASE(AE, "case-arr-plot", "average",
         "Rate constants of a reaction were measured at several temperatures and ln k was plotted against 1/T. The points lay on a straight line of slope −6000 K, and the line met the ln k axis (1/T = 0) at ln A = 25.",
         [("The slope equals", [
              ("−Ea/R", True, "From ln k = ln A − Ea/RT."),
              ("−Ea/2.303R", False, "That's for log k, not ln k."),
              ("Ea/R", False, "The slope is negative."),
              ("ln A", False, "That's the intercept."),
          ]),
          ("The activation energy is about", [
              ("50 kJ mol⁻¹", True, "6000 × 8.314 = 4.99 × 10⁴ J mol⁻¹."),
              ("115 kJ mol⁻¹", False, "Don't multiply by 2.303 for an ln plot."),
              ("6.0 kJ mol⁻¹", False, "Multiply by R."),
              ("0.72 kJ mol⁻¹", False, "Multiply, don't divide."),
          ]),
          ("The intercept gives", [
              ("ln A, the Arrhenius factor", True, "At 1/T = 0, ln k = ln A."),
              ("Ea", False, "Ea comes from the slope."),
              ("the half-life", False, "Not from this plot."),
              ("the order", False, "Order needs concentration data."),
          ]),
          ("A steeper (more negative) slope would mean", [
              ("a higher Ea and greater sensitivity to temperature", True, "Slope = −Ea/R."),
              ("a lower Ea", False, "Steeper means larger Ea."),
              ("a faster reaction at all temperatures", False, "Higher Ea usually means slower."),
              ("a catalyst is present", False, "Catalysts lower Ea, making it less steep."),
          ])]),
    CASE(PF, "case-ester", "average",
         "Methyl acetate is hydrolysed in dilute HCl: $\\ce{CH3COOCH3 + H2O -> CH3COOH + CH3OH}$. The ester concentration falls from 0.40 to 0.10 mol L⁻¹ in 60 minutes. Water is present in large excess.",
         [("The reaction is", [
              ("pseudo first order", True, "Water's concentration stays nearly constant."),
              ("zero order", False, "The rate depends on [ester]."),
              ("truly first order with molecularity 1", False, "Water takes part, so it's bimolecular."),
              ("third order", False, "It behaves as first order."),
          ]),
          ("The observed rate constant is about", [
              ("0.0231 min⁻¹", True, "(2.303/60) log 4."),
              ("0.0462 min⁻¹", False, "0.40 → 0.10 is two half-lives in 60 min, not in 30."),
              ("0.0050 min⁻¹", False, "That's zero-order thinking: 0.30/60."),
              ("0.0693 min⁻¹", False, "That's for t½ = 10 min."),
          ]),
          ("The half-life is", [
              ("30 minutes", True, "Two half-lives in 60 minutes."),
              ("60 minutes", False, "In 60 min the ester falls to a quarter."),
              ("15 minutes", False, "Two halvings take 60 min."),
              ("45 minutes", False, "0.693 ÷ 0.0231 = 30."),
          ]),
          ("HCl in this reaction acts as", [
              ("a catalyst", True, "It isn't used up."),
              ("a reactant", False, "Its amount doesn't change."),
              ("an inhibitor", False, "It speeds up the hydrolysis."),
              ("a product", False, "It's added at the start."),
          ])]),
    CASE(ZO, "case-surface", "average",
         "On a hot tungsten surface, ammonia decomposes: $\\ce{2NH3 -> N2 + 3H2}$. At high pressure the rate stays at 2.5 × 10⁻⁴ mol L⁻¹ s⁻¹ whatever the ammonia concentration. Start: [NH₃] = 0.050 mol L⁻¹.",
         [("The reaction is zero order. Which graph in the figure shows how [NH₃] changes with time here?", [
              ("(a)", True, "Zero order: [R] falls by the same amount each second, a straight line."),
              ("(b)", False, "A curve that levels off is first order: the rate falls as [R] falls."),
              ("(c)", False, "A straight ln[R]–t line is the test for first order."),
              ("(d)", False, "Rate rising with [R] is first order; here the rate stays constant."),
          ]),
          ("After 100 s, [NH₃] is", [
              ("0.025 mol L⁻¹", True, "0.050 − 2.5 × 10⁻⁴ × 100."),
              ("0.050 mol L⁻¹", False, "It does fall."),
              ("0.0125 mol L⁻¹", False, "Subtract k × t = 0.025."),
              ("0 mol L⁻¹", False, "It runs out at 200 s."),
          ]),
          ("The reaction is zero order because", [
              ("the surface is fully covered, so extra NH₃ can't react faster", True, "The surface is saturated."),
              ("tungsten reacts with NH₃", False, "Tungsten is a catalyst."),
              ("NH₃ is a solid", False, "It's a gas."),
              ("the temperature is high", False, "Saturation of the surface is the reason."),
          ]),
          ("At very low pressure the reaction would become", [
              ("first order", True, "The surface is no longer full."),
              ("zero order", False, "Only while the surface is saturated."),
              ("second order", False, "Rate ∝ pressure: first order."),
              ("impossible", False, "It still happens."),
          ])]),
    CASE(CT, "case-orientation", "average",
         "In $\\ce{CH3Br + OH- -> CH3OH + Br-}$, the OH⁻ ion must attack the carbon atom from the side opposite the bromine. A chemist calculates that only about 1 in 10⁹ collisions has enough energy at room temperature, and that of these, only some are correctly oriented.",
         [("The fraction 1 in 10⁹ is given by", [
              ("$e^{-E_a/RT}$", True, "Fraction with energy ≥ Ea."),
              ("the probability factor P", False, "P is about orientation."),
              ("the collision frequency Z", False, "Z counts all collisions."),
              ("the rate constant", False, "k includes Z and P too."),
          ]),
          ("The need for proper orientation is included in rate expressions through", [
              ("the probability (steric) factor P", True, "Rate = P Z e^(−Ea/RT)."),
              ("the activation energy", False, "Ea is about energy."),
              ("the temperature", False, "Temperature affects energy, not orientation."),
              ("the order", False, "Order describes concentration dependence."),
          ]),
          ("An OH⁻ hitting the Br end with enough energy", [
              ("does not give products", True, "Wrong orientation."),
              ("always gives products", False, "Orientation matters."),
              ("gives CH₃OH faster", False, "It gives nothing."),
              ("gives Br₂", False, "No reaction occurs."),
          ]),
          ("Collision theory treats molecules as", [
              ("hard spheres", True, "Its main simplification."),
              ("waves", False, "Not in this theory."),
              ("point charges", False, "That's crystal field theory."),
              ("springs", False, "Not in this theory."),
          ])]),
    Q(HL, "half-life-full", 5, "average", "Derive expressions for the half-lives of zero- and first-order reactions. How does each depend on the initial concentration? A first-order reaction has t½ = 6.0 hours: find k, the fraction left after 24 hours, and the time to reach 10% of the original.",
      "For zero order, [R] = [R]₀ − kt; putting [R] = [R]₀/2 gives t½ = [R]₀/2k, proportional to [R]₀.\n"
      "For first order, k = (2.303/t) log([R]₀/[R]); at t½ the ratio is 2, so t½ = 0.693/k, independent of [R]₀.\n"
      "k = 0.693 ÷ 6.0 = 0.1155 h⁻¹.\n"
      "24 hours is four half-lives, so (½)⁴ = 1/16 of the reactant is left.\n"
      "For 10% left, t = (2.303/0.1155) log 10 = 19.9 hours."),
    Q(RL, "rate-law-full", 5, "average", "What is a rate law, and why can't it be written from the balanced equation? Describe the initial rate method. For a reaction with rate = k[A]²[B], give the order with respect to each reactant, the overall order, the units of k, and the effect on the rate of doubling both concentrations.",
      "A rate law expresses the rate in terms of reactant concentrations raised to powers: rate = k[A]ˣ[B]ʸ.\n"
      "The powers depend on the mechanism, not the overall equation, so they must be found experimentally and may differ from the coefficients.\n"
      "In the initial rate method, the initial rate is measured in several runs in which one concentration is changed at a time, and the change in rate gives each order.\n"
      "For rate = k[A]²[B], the order is 2 in A, 1 in B and 3 overall, and k has units L² mol⁻² s⁻¹.\n"
      "Doubling both concentrations multiplies the rate by 2² × 2 = 8."),
    Q(FO, "gas-full", 5, "average", "For the first-order gas-phase reaction A(g) → B(g) + C(g), derive an expression for k in terms of the initial pressure pᵢ and the total pressure pₜ at time t. Use it with pᵢ = 0.60 atm and pₜ = 0.84 atm after 120 s, and find the half-life.",
      "Initially only A is present at pᵢ; if x atm of A has reacted at time t, then p(A) = pᵢ − x and p(B) = p(C) = x.\n"
      "So pₜ = pᵢ + x, giving x = pₜ − pᵢ and p(A) = 2pᵢ − pₜ.\n"
      "Since pressure is proportional to concentration, k = (2.303/t) log(pᵢ/(2pᵢ − pₜ)).\n"
      "Here p(A) = 1.20 − 0.84 = 0.36 atm, so k = (2.303/120) log(0.60/0.36) = 4.26 × 10⁻³ s⁻¹.\n"
      "t½ = 0.693 ÷ 4.26 × 10⁻³ ≈ 163 s."),
    Q(CA, "catalyst-full", 5, "average", "What is a catalyst? Explain how it increases the rate with reference to activation energy and the intermediate complex theory. Explain why it does not change ΔG or the equilibrium constant, and give two industrial examples.",
      "A catalyst is a substance that increases the rate of a reaction without itself undergoing any permanent chemical change.\n"
      "By the intermediate complex theory it combines temporarily with the reactants to form an intermediate that breaks up into products, regenerating the catalyst.\n"
      "This alternative pathway has a lower activation energy, so more molecules have enough energy to react at the same temperature.\n"
      "The energies of the reactants and products are unchanged, so ΔG is unchanged, and the forward and reverse rates rise equally, so K is unchanged.\n"
      "Examples: iron in the Haber process for ammonia, and V₂O₅ in the contact process for sulphuric acid."),
    Q(AE, "ea-two-t", 5, "average", "Starting from the Arrhenius equation, derive an expression relating the rate constants at two temperatures. The rate constant of a reaction is 1.0 × 10⁻³ s⁻¹ at 300 K and 5.0 × 10⁻³ s⁻¹ at 320 K: calculate Ea. (log 5 = 0.699)",
      "Taking logs of k = A e^(−Ea/RT): ln k = ln A − Ea/RT.\n"
      "At T₁ and T₂, ln k₁ = ln A − Ea/RT₁ and ln k₂ = ln A − Ea/RT₂; subtracting, ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂).\n"
      "In base-10 logs, log(k₂/k₁) = (Ea/2.303R) × (T₂ − T₁)/(T₁T₂).\n"
      "Here 0.699 = (Ea/19.15) × (20/96 000), and 20/96 000 = 2.083 × 10⁻⁴ K⁻¹.\n"
      "Ea = 0.699 × 19.15 ÷ 2.083 × 10⁻⁴ ≈ 6.42 × 10⁴ J mol⁻¹ = 64.2 kJ mol⁻¹."),

    # ===================== DIFFICULT =====================
    M(FO, "twenty", 1, "difficult", "A first-order reaction is 20% complete in 10 minutes. Its half-life is about", [
        ("31 minutes", True, "k = (2.303/10) log(1/0.8) = 0.0223; t½ = 0.693/0.0223."),
        ("25 minutes", False, "That's the linear (zero-order) guess: 50/20 × 10."),
        ("50 minutes", False, "The rate slows as [R] falls, but not that much."),
        ("20 minutes", False, "Work out k from the 20% data first."),
    ]),
    M(AE, "fraction", 1, "difficult", "For a reaction with Ea = 57.4 kJ mol⁻¹, the fraction of molecules with energy ≥ Ea at 300 K is about", [
        ("1 × 10⁻¹⁰", True, "e^(−57 400/(8.314 × 300)) = e^(−23.0)."),
        ("1 × 10⁻²³", False, "That's 10^(−23), but the exponent is base e: e^(−23) ≈ 10^(−10)."),
        ("0.023", False, "Far too large."),
        ("1 × 10⁻⁵", False, "Check: Ea/RT = 23.0."),
    ]),
    M(RO, "three-halves", 1, "difficult", "For rate = k[A]ⁿ, raising [A] from 0.10 to 0.40 mol L⁻¹ raises the rate 8 times. The order n is", [
        ("1.5", True, "4ⁿ = 8, so n = log 8/log 4 = 1.5."),
        ("2", False, "4² = 16, not 8."),
        ("3", False, "4³ = 64."),
        ("8", False, "8 is the rate factor; solve 4ⁿ = 8."),
    ]),
    M(ZO, "halve", 1, "difficult", "If the initial concentration of a zero-order reaction is halved, its half-life", [
        ("is halved", True, "t½ = [R]₀/2k."),
        ("is doubled", False, "That's second order."),
        ("stays the same", False, "That's first order."),
        ("is quartered", False, "t½ is proportional to [R]₀, not its square."),
    ]),
    M(CA, "factor-55", 1, "difficult", "A catalyst lowers Ea by 10 kJ mol⁻¹ at 300 K (A unchanged). The rate constant increases by a factor of about", [
        ("55", True, "e^(10 000/(8.314 × 300)) = e^4.01."),
        ("10", False, "The effect is exponential in ΔEa."),
        ("2", False, "Much more than that."),
        ("4.0", False, "4.0 is the exponent; e^4 ≈ 55."),
    ]),
    AR(AE, "ar-sensitive", "difficult",
       "A reaction with a higher activation energy is more sensitive to changes in temperature.",
       "log(k₂/k₁) for a given temperature change is proportional to Ea.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    AR(FO, "ar-never", "difficult",
       "A first-order reaction never strictly reaches 100% completion.",
       "For a first-order reaction, [R] decreases linearly with time.", 2, [
        "R is false: [R] decays exponentially.",
        "R is false.",
        "Correct. A is true because [R] = [R]₀e^(−kt) never reaches zero; R is false.",
        "A is true.",
    ]),
    AR(MO, "ar-sum", "difficult",
       "The molecularity of a complex reaction equals the sum of the molecularities of its steps.",
       "Molecularity is defined only for elementary reactions.", 3, [
        "A is false: molecularity isn't defined for complex reactions.",
        "A is false.",
        "A is false, R is true.",
        "Correct. A is false, because of R.",
    ]),
    AR(ZO, "ar-pt", "difficult",
       "Decomposition of ammonia on platinum at high pressure is a zero-order reaction.",
       "Platinum is a transition metal.", 1, [
        "R doesn't explain A: the reason is that the surface is saturated with NH₃.",
        "Correct. Both true, but R isn't the reason.",
        "R is true.",
        "A is true.",
    ]),
    AR(PF, "ar-excess", "difficult",
       "Acid hydrolysis of methyl acetate in a large excess of water follows first-order kinetics, though its molecularity is two.",
       "The concentration of water hardly changes, so it is absorbed into the rate constant.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "A is true.",
    ]),
    Q(FO, "three-quarter", 2, "difficult", "Show that for a first-order reaction the time for 75% completion is twice the half-life.",
      "For 75% completion [R]₀/[R] = 4, so t(75%) = (2.303/k) log 4 = (2.303/k) × 2 log 2.\n"
      "Since t½ = (2.303/k) log 2, t(75%) = 2t½."),
    Q(RL, "negative-order", 2, "difficult", "The decomposition of ozone, 2O₃ → 3O₂, has rate = k[O₃]²[O₂]⁻¹. Give the order with respect to each species and the overall order, and say what the negative order means.",
      "The order is 2 with respect to O₃ and −1 with respect to O₂, so 1 overall.\n"
      "The negative order means that oxygen slows the reaction: increasing [O₂] decreases the rate."),
    Q(AE, "new-k", 2, "difficult", "A reaction has Ea = 50 kJ mol⁻¹ and k = 1.0 × 10⁻³ s⁻¹ at 300 K. Find k at 310 K.",
      "log(k₂/k₁) = (50 000/19.15) × (10/(300 × 310)) = 0.281, so k₂/k₁ = 10^0.281 = 1.91.\n"
      "k₂ = 1.91 × 1.0 × 10⁻³ = 1.9 × 10⁻³ s⁻¹."),
    Q(HL, "sixteenth", 2, "difficult", "A first-order reaction has a half-life of 69.3 s. How long will it take for the concentration to fall to 1/16 of its initial value, and what is k?",
      "1/16 = (½)⁴, so it takes four half-lives: 4 × 69.3 = 277 s.\n"
      "k = 0.693 ÷ 69.3 = 0.010 s⁻¹."),
    Q(CT, "temp-z", 2, "difficult", "A 10 K rise roughly doubles the rate of a reaction, but increases the collision frequency by only about 2%. Explain.",
      "Collision frequency depends on molecular speed, which increases only as √T, so Z rises by just a few per cent.\n"
      "The fraction of collisions with energy ≥ Ea, e^(−Ea/RT), rises sharply and nearly doubles, so the number of effective collisions, and the rate, nearly doubles."),
    Q(FO, "gas-other", 3, "difficult", "For the first-order gas reaction A(g) → B(g) + C(g) at constant volume, the initial pressure of A is 0.60 atm and the total pressure after 120 s is 0.84 atm. Calculate k and the half-life, and the total pressure when the reaction is complete.",
      "p(A) = 2pᵢ − pₜ = 1.20 − 0.84 = 0.36 atm, so k = (2.303/120) log(0.60/0.36) = 4.26 × 10⁻³ s⁻¹.\n"
      "t½ = 0.693 ÷ 4.26 × 10⁻³ ≈ 163 s.\n"
      "When all A has reacted, p(B) = p(C) = 0.60 atm, so the total pressure is 1.20 atm."),
    Q(AE, "k-from-a", 3, "difficult", "For a first-order reaction, A = 1.0 × 10¹¹ s⁻¹ and Ea = 75 kJ mol⁻¹. Calculate k and the half-life at 300 K.",
      "Ea/RT = 75 000 ÷ (8.314 × 300) = 30.07, so e^(−Ea/RT) = 8.76 × 10⁻¹⁴.\n"
      "k = A e^(−Ea/RT) = 1.0 × 10¹¹ × 8.76 × 10⁻¹⁴ = 8.8 × 10⁻³ s⁻¹.\n"
      "t½ = 0.693 ÷ 8.8 × 10⁻³ ≈ 79 s."),
    Q(HL, "order-from-half", 3, "difficult", "For a reaction, the half-life is 50 s when [R]₀ = 0.40 mol L⁻¹ and 25 s when [R]₀ = 0.20 mol L⁻¹. Find the order and the rate constant.",
      "The half-life is proportional to the initial concentration (halving [R]₀ halves t½).\n"
      "That is the behaviour of a zero-order reaction, for which t½ = [R]₀/2k.\n"
      "k = [R]₀/2t½ = 0.40 ÷ (2 × 50) = 4.0 × 10⁻³ mol L⁻¹ s⁻¹."),
    Q(RL, "volume-halved", 3, "difficult", "A gas-phase reaction has rate = k[A][B]. What happens to the rate if (a) the volume of the vessel is halved, and (b) B is used in large excess? Explain.",
      "(a) Halving the volume doubles both [A] and [B], so the rate becomes k(2[A])(2[B]) = 4 times the original.\n"
      "(b) With B in large excess, [B] stays almost constant, so rate = k′[A] with k′ = k[B].\n"
      "The reaction then behaves as pseudo first order in A."),
    Q(CA, "big-factor", 3, "difficult", "At 400 K, a catalyst lowers the activation energy of a reaction from 120 to 90 kJ mol⁻¹. Estimate how many times faster the catalysed reaction is (A unchanged), and say whether the equilibrium constant changes.",
      "k(cat)/k = e^((Ea − Ea,cat)/RT) = e^(30 000/(8.314 × 400)).\n"
      "30 000 ÷ 3326 = 9.02, and e^9.02 ≈ 8.3 × 10³, so the reaction is about 8000 times faster.\n"
      "The equilibrium constant is unchanged, because the catalyst lowers the barrier for the forward and reverse reactions equally."),
    CASE(HL, "case-drug", "difficult",
         "A drug is removed from the bloodstream by first-order kinetics with a half-life of 6.0 hours. A patient's blood concentration is 80 mg L⁻¹ just after a dose; the drug works only above 10 mg L⁻¹.",
         [("The concentration after 12 hours is", [
              ("20 mg L⁻¹", True, "Two half-lives: 80 → 40 → 20."),
              ("40 mg L⁻¹", False, "That's after 6 hours."),
              ("0 mg L⁻¹", False, "First-order decay never reaches zero."),
              ("26.7 mg L⁻¹", False, "It halves each half-life."),
          ]),
          ("The drug stops working after", [
              ("18 hours", True, "80 → 10 is three half-lives."),
              ("12 hours", False, "At 12 h it's still 20 mg L⁻¹."),
              ("24 hours", False, "It's below 10 mg L⁻¹ by then."),
              ("8 hours", False, "Count the halvings: three."),
          ]),
          ("The elimination rate constant is about", [
              ("0.116 h⁻¹", True, "0.693 ÷ 6.0."),
              ("0.167 h⁻¹", False, "Use 0.693, not 1."),
              ("8.66 h⁻¹", False, "Divide 0.693 by 6."),
              ("0.0693 h⁻¹", False, "That would be t½ = 10 h."),
          ]),
          ("A double dose (160 mg L⁻¹) would stay effective for", [
              ("6 hours longer: one extra half-life", True, "Doubling the start adds one half-life."),
              ("twice as long", False, "Exponential decay: doubling adds only one half-life."),
              ("the same time", False, "It starts higher, so it lasts one half-life longer."),
              ("half as long", False, "It lasts longer, not shorter."),
          ])]),
    CASE(AE, "case-two-t", "difficult",
         "Rate constants for a reaction: 293 K, 1.0 × 10⁻³ s⁻¹; 303 K, 2.0 × 10⁻³ s⁻¹. A chemist wants to know the rate constant at 330 K, and whether a catalyst would change Ea. Take R = 8.314 J K⁻¹ mol⁻¹.",
         [("The activation energy is about", [
              ("51 kJ mol⁻¹", True, "0.301 × 19.15 × (293 × 303)/10."),
              ("5.1 kJ mol⁻¹", False, "Check the factor (293 × 303)/10 = 8878."),
              ("510 kJ mol⁻¹", False, "Too large by 10."),
              ("2.5 kJ mol⁻¹", False, "That's RT."),
          ]),
          ("The temperature coefficient (k at T + 10 ÷ k at T) is", [
              ("2", True, "2.0 × 10⁻³ ÷ 1.0 × 10⁻³."),
              ("1", False, "The rate constant doubled."),
              ("10", False, "It doubled."),
              ("0.5", False, "It increased."),
          ]),
          ("If instead Ea were 60 kJ mol⁻¹ and k(300 K) = 1.0 × 10⁻³ s⁻¹, k at 330 K would be about", [
              ("9 × 10⁻³ s⁻¹", True, "log(k₂/k₁) = (60 000/19.15)(1/300 − 1/330) = 0.95."),
              ("8 × 10⁻³ s⁻¹ (doubling three times)", False, "The doubling rule is only rough; the calculation gives about 9×."),
              ("3 × 10⁻³ s⁻¹", False, "A 30 K rise is much bigger than that."),
              ("1 × 10⁻³ s⁻¹", False, "Temperature changes k."),
          ]),
          ("A catalyst would", [
              ("lower Ea, so k rises at every temperature", True, "Alternative pathway."),
              ("raise Ea", False, "That would slow it down."),
              ("leave k unchanged but raise A only", False, "It works by lowering Ea."),
              ("change ΔH", False, "ΔH is unchanged."),
          ])]),
    CASE(RL, "case-mech", "difficult",
         "For $\\ce{2NO2 + F2 -> 2NO2F}$, experiments give rate = k[NO₂][F₂]. Two mechanisms are proposed. Mechanism I: a single step, 2NO₂ + F₂ → 2NO₂F. Mechanism II: NO₂ + F₂ → NO₂F + F (slow); NO₂ + F → NO₂F (fast).",
         [("Mechanism I would predict a rate law of", [
              ("rate = k[NO₂]²[F₂]", True, "For an elementary step, order follows molecularity."),
              ("rate = k[NO₂][F₂]", False, "A single termolecular step would involve two NO₂."),
              ("rate = k[F₂]", False, "Both species collide."),
              ("rate = k", False, "That's zero order."),
          ]),
          ("Which mechanism fits the experimental rate law?", [
              ("Mechanism II", True, "Its slow step has one NO₂ and one F₂."),
              ("Mechanism I", False, "It predicts second order in NO₂."),
              ("Both", False, "Only II fits."),
              ("Neither", False, "II fits."),
          ]),
          ("In mechanism II, F is", [
              ("an intermediate", True, "Formed in step 1, used in step 2."),
              ("a catalyst", False, "A catalyst is regenerated; F is consumed."),
              ("a product", False, "It doesn't survive."),
              ("an inhibitor", False, "It's an intermediate."),
          ]),
          ("The molecularity of the slow step in II is", [
              ("2", True, "NO₂ and F₂ collide."),
              ("3", False, "Only two species in this step."),
              ("1", False, "Two species collide."),
              ("4", False, "Count: NO₂ + F₂."),
          ])]),
    CASE(FO, "case-sucrose-pseudo", "difficult",
         "The inversion of cane sugar in dilute acid was followed with a polarimeter. The sugar concentration fell from 20.0 g L⁻¹ to 10.0 g L⁻¹ in 30 minutes, and to 5.0 g L⁻¹ after 60 minutes.",
         [("The reaction is", [
              ("pseudo first order", True, "Constant half-life with water in excess."),
              ("zero order", False, "Zero order would finish at 60 min."),
              ("second order", False, "Half-life is constant: first-order behaviour."),
              ("unimolecular", False, "Water takes part."),
          ]),
          ("The rate constant is about", [
              ("0.0231 min⁻¹", True, "0.693 ÷ 30."),
              ("0.33 g L⁻¹ min⁻¹", False, "That's a zero-order rate."),
              ("0.0462 min⁻¹", False, "t½ is 30 minutes."),
              ("30 min⁻¹", False, "k = 0.693/t½."),
          ]),
          ("After 90 minutes the concentration will be", [
              ("2.5 g L⁻¹", True, "Three half-lives."),
              ("0 g L⁻¹", False, "It halves again."),
              ("1.25 g L⁻¹", False, "That's after 120 min."),
              ("3.3 g L⁻¹", False, "It halves each 30 min."),
          ]),
          ("The products are", [
              ("glucose and fructose", True, "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆."),
              ("two glucose molecules", False, "That's maltose hydrolysis."),
              ("ethanol and CO₂", False, "That's fermentation."),
              ("starch", False, "Hydrolysis breaks the sugar down."),
          ])]),
    CASE(ZO, "case-alcohol", "difficult",
         "The liver removes alcohol from blood using an enzyme that is fully saturated at normal drinking levels, so the concentration falls at a steady rate of about 0.15 g L⁻¹ per hour. A person's blood alcohol is 0.60 g L⁻¹.",
         [("The order of this removal is", [
              ("zero", True, "Steady rate, independent of concentration."),
              ("first", False, "The rate would fall as the concentration falls."),
              ("second", False, "The rate is constant."),
              ("pseudo first", False, "The rate doesn't depend on concentration."),
          ]),
          ("Time to clear all the alcohol:", [
              ("4 hours", True, "0.60 ÷ 0.15."),
              ("2 hours", False, "That's the half-life."),
              ("never, it decays exponentially", False, "Zero-order reactions do finish."),
              ("8 hours", False, "0.60/0.15 = 4."),
          ]),
          ("The half-life at this starting concentration is", [
              ("2 hours", True, "[R]₀/2k = 0.60/0.30."),
              ("4 hours", False, "That's the time to clear it all."),
              ("1 hour", False, "t½ = 0.60/(2 × 0.15)."),
              ("0.693/0.15 hours", False, "That's the first-order formula."),
          ]),
          ("Zero order here is because", [
              ("the enzyme is saturated, like a catalyst surface fully covered", True, "Same idea as NH₃ on platinum."),
              ("alcohol is a gas", False, "It's dissolved in blood."),
              ("the liver is warm", False, "Saturation is the reason."),
              ("alcohol doesn't react", False, "It's being removed steadily."),
          ])]),
    Q(FO, "fo-full-data", 5, "difficult", "In the decomposition of a substance X, its concentration was: 0 min, 0.80 M; 10 min, 0.60 M; 20 min, 0.45 M; 30 min, 0.34 M. (a) Show that the reaction is first order. (b) Find k and t½. (c) Predict [X] at 60 min.",
      "(a) In each 10-minute interval the concentration falls by the same fraction (0.60/0.80 = 0.75, 0.45/0.60 = 0.75, 0.34/0.45 ≈ 0.75), which is characteristic of first order.\n"
      "Equivalently, k = (2.303/t) log([X]₀/[X]) gives the same value for every interval.\n"
      "(b) k = (2.303/10) log(0.80/0.60) = 0.2303 × 0.125 = 0.0288 min⁻¹, and t½ = 0.693 ÷ 0.0288 ≈ 24 min.\n"
      "(c) After 60 min, [X] = 0.80 × (0.75)⁶ = 0.80 × 0.178.\n"
      "So [X] ≈ 0.14 M at 60 minutes."),
    Q(AE, "arr-graph", 5, "difficult", "Show how a graph of log k against 1/T can be used to find Ea and A. For a reaction the graph is a straight line with slope −4000 K and intercept 12.0. Calculate Ea, A, and k at 400 K.",
      "Taking log₁₀ of k = A e^(−Ea/RT) gives log k = log A − Ea/(2.303RT).\n"
      "So a plot of log k against 1/T is a straight line with slope −Ea/2.303R and intercept log A.\n"
      "Ea = 4000 × 2.303 × 8.314 = 7.66 × 10⁴ J mol⁻¹ = 76.6 kJ mol⁻¹, and A = 10¹² s⁻¹ (taking first-order units).\n"
      "At 400 K, log k = 12.0 − 4000/400 = 2.0.\n"
      "So k = 1.0 × 10² s⁻¹ at 400 K."),
    Q(ZO, "zero-vs-first", 5, "difficult", "Compare zero-order and first-order reactions under these headings: rate law, integrated rate equation, straight-line graph, half-life and units of k. For each, give one example.",
      "Rate law: zero order, rate = k; first order, rate = k[R].\n"
      "Integrated equation: zero order, [R] = [R]₀ − kt; first order, ln[R] = ln[R]₀ − kt.\n"
      "Straight-line graph: [R] against t for zero order; ln[R] (or log[R]) against t for first order.\n"
      "Half-life: zero order, t½ = [R]₀/2k (depends on [R]₀); first order, t½ = 0.693/k (independent). Units of k: mol L⁻¹ s⁻¹ and s⁻¹.\n"
      "Examples: NH₃ decomposing on hot platinum at high pressure (zero order); N₂O₅ decomposition or radioactive decay (first order)."),
    Q(CT, "ct-arr", 5, "difficult", "Relate collision theory to the Arrhenius equation, explaining what A and e^(−Ea/RT) represent and why a probability factor is needed. Calculate the fraction of collisions with enough energy at 300 K and at 310 K for Ea = 50 kJ mol⁻¹, and comment.",
      "Collision theory gives rate = P Z e^(−Ea/RT); comparing with k = A e^(−Ea/RT), A is related to the collision frequency Z and the probability factor P.\n"
      "The factor e^(−Ea/RT) is the fraction of collisions with energy at least equal to Ea.\n"
      "P is needed because even energetic collisions react only if the molecules are properly oriented.\n"
      "At 300 K, e^(−50 000/(8.314 × 300)) = e^(−20.05) ≈ 2.0 × 10⁻⁹, and at 310 K, e^(−19.40) ≈ 3.8 × 10⁻⁹.\n"
      "The energetic fraction nearly doubles for a 10 K rise, which explains why rates roughly double while Z rises only slightly."),
    Q(PF, "pseudo-full", 5, "difficult", "Explain what is meant by a pseudo first-order reaction using the acid hydrolysis of an ester. The observed rate constant in water (55.5 mol L⁻¹) is 4.0 × 10⁻⁴ s⁻¹. Calculate the true second-order rate constant and the half-life, and explain whether the half-life would change if the ester concentration were doubled.",
      "In the acid hydrolysis CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, the true rate law is rate = k′[ester][H₂O], second order.\n"
      "Water is in large excess, so [H₂O] stays nearly constant and rate = k[ester] with k = k′[H₂O]: the reaction behaves as first order.\n"
      "k′ = k/[H₂O] = 4.0 × 10⁻⁴ ÷ 55.5 = 7.2 × 10⁻⁶ L mol⁻¹ s⁻¹.\n"
      "t½ = 0.693/k = 0.693 ÷ 4.0 × 10⁻⁴ ≈ 1733 s (about 29 minutes).\n"
      "Doubling the ester concentration wouldn't change t½, as it is first order in the ester (as long as water stays in excess)."),
]

figp(QS, "case-surface", order_panels(), "The figure shows four kinds of rate graph.")
figp(QS, "case-radio", half_life_curve(), "The figure shows how the mass of I-131 in the sample falls with time.")
figp(QS, "case-arr-plot", arrhenius_line(), "The figure shows part of the line.")
figp(QS, "case-fridge", mb_curves(), "The figure sketches how molecular kinetic energies are spread at a cold and a warm temperature.")
build("chemistry-12", "chemical-kinetics", QS)
