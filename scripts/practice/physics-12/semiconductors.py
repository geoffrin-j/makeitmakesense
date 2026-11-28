"""Class 12 Physics, Chapter 14 Semiconductor Electronics: practice bank (90 items, 5 per form × level).
Run: python3 scripts/practice/physics-12/semiconductors.py   (numericals are checked in check() first)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

EB, IS, ES = "energy-bands", "intrinsic-semiconductors", "extrinsic-semiconductors"
PN, JD, RC = "pn-junction", "junction-diode", "rectifier"


def near(a, b, tol=0.01): return abs(a - b) <= tol * abs(b)


def check():
    ni = 1.5e16
    assert near(ni ** 2 / 5e22, 4.5e9) and near(ni ** 2 / 4e22, 5.6e9, 0.01) and near(ni ** 2 / 1e21, 2.25e11)
    assert near(1240 / 1.1, 1127) and near(1240 / 1.43, 867) and near(1240 / 5.4, 230) and near(1240 / 0.7, 1771)
    assert near(0.1 / 0.02, 5) and near(0.05 / 0.01, 5) and near(0.2 / 0.04, 5)
    assert near((5 - 0.7) / 100, 0.043) and near((12 - 0.7) / 1000, 0.0113) and near((6 - 0.3) / 200, 0.0285)
    assert near((3 - 0.7) / 0.02, 115)
    assert near(5e28 * 1e-6, 5e22)
    assert near(2.4e19 ** 2 / 1e23, 5.76e15)


check()

QS = [
    # ===================== EASY =====================
    M(EB, "gap-insulator", 1, "easy", "The energy gap of an insulator is typically", [
        ("more than 3 eV", True, "Diamond's is about 5.4 eV."),
        ("zero", False, "That's a metal."),
        ("about 1 eV", False, "That's a semiconductor like silicon."),
        ("negative", False, "A gap can't be negative."),
    ]),
    M(IS, "equal", 1, "easy", "In an intrinsic semiconductor,", [
        ("the number of free electrons equals the number of holes", True, "They are created in pairs."),
        ("there are no holes", False, "Every freed electron leaves a hole."),
        ("holes far outnumber electrons", False, "That's p-type."),
        ("electrons far outnumber holes", False, "That's n-type."),
    ]),
    M(ES, "donor", 1, "easy", "To make n-type silicon, it is doped with", [
        ("a pentavalent element such as arsenic", True, "It donates its fifth electron."),
        ("a trivalent element such as boron", False, "That makes p-type."),
        ("more silicon", False, "That keeps it intrinsic."),
        ("a metal such as copper", False, "Dopants must be pentavalent or trivalent."),
    ]),
    M(JD, "forward", 1, "easy", "In forward bias, the depletion layer of a p-n junction", [
        ("becomes narrower", True, "The applied voltage opposes the barrier."),
        ("becomes wider", False, "That's reverse bias."),
        ("is unchanged", False, "Bias changes its width."),
        ("disappears permanently", False, "It narrows while the bias is on."),
    ]),
    M(RC, "half-freq", 1, "easy", "A half-wave rectifier is fed with 50 Hz AC. The frequency of the output pulses is", [
        ("50 Hz", True, "One pulse per cycle."),
        ("100 Hz", False, "That's full-wave."),
        ("25 Hz", False, "One pulse per input cycle."),
        ("0 Hz", False, "The output pulsates."),
    ]),
    AR(EB, "ar-heat", "easy",
       "The resistance of a semiconductor falls as its temperature rises.",
       "Heating excites more electrons across the energy gap.", 0, [
        "Correct. More carriers, lower resistance.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(IS, "ar-zero", "easy",
       "Pure silicon behaves as an insulator at 0 K.",
       "At 0 K the conduction band of silicon is completely full.", 2, [
        "R is false: at 0 K the conduction band is empty.",
        "R is false.",
        "Correct. A is true; R is false: the valence band is full and the conduction band empty, so there are no carriers.",
        "A is true.",
    ]),
    AR(ES, "ar-negative", "easy",
       "An n-type semiconductor carries a net negative charge.",
       "In an n-type semiconductor, holes are the majority carriers.", 3, [
        "A is false: it's neutral.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: n-type is neutral, and electrons are its majority carriers.",
    ]),
    AR(PN, "ar-depletion", "easy",
       "The depletion region of a p-n junction has very few free charge carriers.",
       "Silicon has four valence electrons.", 1, [
        "Both are true, but the valence count doesn't explain the depletion region.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(RC, "ar-rectify", "easy",
       "A p-n junction diode can be used as a rectifier.",
       "A diode conducts much more easily in one direction than the other.", 0, [
        "Correct. One-way conduction turns AC into one-directional current.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    Q(EB, "bands", 2, "easy", "What are the valence band and conduction band in a solid?",
      "The valence band is the band of energy levels occupied by the valence electrons of the atoms.\n"
      "The conduction band is the higher band of energy levels in which electrons are free to move and conduct electricity."),
    Q(IS, "hole", 2, "easy", "What is a hole in a semiconductor? How does it move?",
      "A hole is the vacancy left in a covalent bond when an electron breaks free; it behaves like a positive charge +e.\n"
      "A bound electron from a neighbouring bond jumps into it, so the hole moves in the opposite direction to the electrons."),
    Q(ES, "two-types", 2, "easy", "Name the majority carriers and one dopant for (a) n-type, (b) p-type silicon.",
      "(a) In n-type silicon the majority carriers are electrons; a dopant is arsenic (or phosphorus, antimony).\n"
      "(b) In p-type silicon the majority carriers are holes; a dopant is boron (or aluminium, indium)."),
    Q(JD, "bias-define", 2, "easy", "What are forward bias and reverse bias of a p-n junction diode?",
      "In forward bias the p side is connected to the positive terminal and the n side to the negative terminal of the supply.\n"
      "In reverse bias the p side is connected to the negative terminal and the n side to the positive terminal."),
    Q(RC, "define", 2, "easy", "What is a rectifier? Why is a diode suitable for it?",
      "A rectifier is a circuit that converts alternating current (voltage) into direct, one-directional current.\n"
      "A diode is suitable because it conducts when forward biased and blocks current when reverse biased."),
    Q(EB, "classify", 3, "easy", "Distinguish between conductors, semiconductors and insulators on the basis of energy bands.",
      "In conductors (metals), the conduction band is partly filled or overlaps the valence band, so there is no energy gap and many electrons are free.\n"
      "In insulators the energy gap is large (more than about 3 eV), so electrons cannot be excited into the conduction band.\n"
      "In semiconductors the gap is small (less than about 3 eV), so some electrons are thermally excited into the conduction band at room temperature."),
    Q(ES, "n-formation", 3, "easy", "Explain how arsenic doping produces an n-type semiconductor.",
      "Arsenic is pentavalent: it has five valence electrons, while silicon has four.\n"
      "When an arsenic atom replaces a silicon atom, four of its electrons form covalent bonds with the neighbouring silicon atoms.\n"
      "The fifth electron is very weakly bound and is easily freed at room temperature, so free electrons become the majority carriers."),
    Q(PN, "formation", 3, "easy", "Explain the formation of the depletion region at a p-n junction.",
      "When p- and n-type regions are joined, electrons diffuse from the n side to the p side and holes from the p side to the n side.\n"
      "This leaves fixed positive donor ions on the n side and fixed negative acceptor ions on the p side near the junction.\n"
      "This layer, emptied of free carriers, is the depletion region; its charges set up a barrier potential that opposes further diffusion."),
    Q(JD, "current", 3, "easy", "A silicon diode (threshold 0.7 V) is forward biased in series with a 100 Ω resistor and a 5.0 V battery. Find the current. What would it be if the diode were reversed?",
      "In forward bias the voltage across the resistor is 5.0 − 0.7 = 4.3 V.\n"
      "So the current is 4.3/100 = 0.043 A, or 43 mA.\n"
      "With the diode reversed, only a tiny reverse current of a few microamperes would flow."),
    Q(RC, "half-wave", 3, "easy", "Describe the working of a half-wave rectifier.",
      "The AC voltage is applied across a diode in series with a load resistor.\n"
      "In each positive half cycle the diode is forward biased and current flows through the load.\n"
      "In each negative half cycle the diode is reverse biased and no current flows, so the output is a series of positive pulses."),
    CASE(EB, "case-materials", "easy",
         "A technician measures three samples at room temperature: copper (resistivity 1.7 × 10⁻⁸ Ω m), silicon (about 10³ Ω m) and glass (about 10¹² Ω m). The energy gap of silicon is 1.1 eV.",
         [("Silicon is classed as", [
              ("a semiconductor", True, "Intermediate resistivity and a small gap."),
              ("a metal", False, "Its resistivity is far higher."),
              ("an insulator", False, "Its gap is small."),
              ("a superconductor", False, "It has resistance."),
          ]),
          ("Glass has a high resistivity because", [
              ("its energy gap is large", True, "Electrons can't reach the conduction band."),
              ("it has many free electrons", False, "It has almost none."),
              ("its bands overlap", False, "That's a metal."),
              ("it is a semiconductor", False, "It's an insulator."),
          ]),
          ("If the silicon is heated, its resistivity", [
              ("decreases", True, "More electron–hole pairs."),
              ("increases", False, "That's a metal."),
              ("stays the same", False, "It changes with temperature."),
              ("becomes zero", False, "It falls, but not to zero."),
          ]),
          ("In copper, the conduction band is", [
              ("partly filled (or overlaps the valence band)", True, "No gap."),
              ("empty", False, "That's an insulator."),
              ("separated by a large gap", False, "Metals have no gap."),
              ("separated by 1.1 eV", False, "That's silicon."),
          ])]),
    CASE(ES, "case-doping", "easy",
         "A chip maker dopes pure silicon (5 × 10²⁸ atoms m⁻³, n_i = 1.5 × 10¹⁶ m⁻³) with phosphorus at 1 part per million.",
         [("Phosphorus is", [
              ("pentavalent, a donor", True, "Five valence electrons."),
              ("trivalent, an acceptor", False, "Phosphorus has five."),
              ("tetravalent like silicon", False, "It has one more."),
              ("a metal dopant", False, "It's a pentavalent donor."),
          ]),
          ("The density of donor atoms is", [
              ("5 × 10²² m⁻³", True, "5 × 10²⁸ × 10⁻⁶."),
              ("1.5 × 10¹⁶ m⁻³", False, "That's n_i."),
              ("5 × 10²⁸ m⁻³", False, "That's all silicon atoms."),
              ("5 × 10³⁴ m⁻³", False, "Multiply by 10⁻⁶."),
          ]),
          ("The doped silicon is", [
              ("n-type", True, "Majority electrons."),
              ("p-type", False, "Phosphorus is a donor."),
              ("intrinsic", False, "It's doped."),
              ("an insulator", False, "It conducts better."),
          ]),
          ("The minority carriers are", [
              ("holes", True, "Electrons are the majority."),
              ("electrons", False, "Electrons are the majority."),
              ("phosphorus ions", False, "Ions are fixed."),
              ("none", False, "Some holes remain."),
          ])]),
    CASE(JD, "case-bulb", "easy",
         "A student connects a silicon diode, a small bulb and a 3 V cell in series. The bulb glows. She then reverses the cell.",
         [("Initially the diode is", [
              ("forward biased", True, "Current flows, so the bulb glows."),
              ("reverse biased", False, "Then the bulb wouldn't glow."),
              ("broken down", False, "3 V is far below breakdown."),
              ("not conducting", False, "The bulb glows."),
          ]),
          ("After reversing the cell, the bulb", [
              ("goes out", True, "Reverse bias blocks current."),
              ("glows brighter", False, "Reverse bias blocks it."),
              ("glows the same", False, "The diode now blocks current."),
              ("flickers at 50 Hz", False, "The cell gives DC."),
          ]),
          ("The tiny current in reverse bias is due to", [
              ("minority carriers", True, "Drift across the junction."),
              ("majority carriers", False, "Their diffusion is blocked."),
              ("the bulb filament", False, "It comes from the diode."),
              ("the cell's internal resistance", False, "It's minority carriers."),
          ]),
          ("The forward voltage across a conducting silicon diode is about", [
              ("0.7 V", True, "The threshold."),
              ("3 V", False, "Most of the voltage is across the bulb."),
              ("0 V", False, "About 0.7 V."),
              ("0.2 V", False, "That's germanium."),
          ])]),
    CASE(RC, "case-charger", "easy",
         "A phone charger steps down 230 V, 50 Hz AC with a transformer, rectifies it with diodes and smooths it with a capacitor to give about 5 V DC.",
         [("The transformer's job is to", [
              ("reduce the AC voltage", True, "Step down 230 V."),
              ("rectify the current", False, "Diodes do that."),
              ("smooth the output", False, "The capacitor does that."),
              ("double the frequency", False, "Frequency is unchanged by a transformer."),
          ]),
          ("The diodes", [
              ("let current through in one direction only", True, "Rectification."),
              ("store charge", False, "That's the capacitor."),
              ("raise the voltage", False, "They rectify."),
              ("change AC frequency to 100 Hz input", False, "They rectify."),
          ]),
          ("If a full-wave rectifier is used, the ripple frequency is", [
              ("100 Hz", True, "Twice the mains frequency."),
              ("50 Hz", False, "That's half-wave."),
              ("230 Hz", False, "Not related to voltage."),
              ("0 Hz", False, "There's still some ripple."),
          ]),
          ("The capacitor", [
              ("smooths the pulsating DC", True, "Charges to the peak, discharges slowly."),
              ("converts AC to DC", False, "The diodes do that."),
              ("increases the frequency", False, "It filters."),
              ("blocks DC", False, "Here it stores charge to keep the voltage up."),
          ])]),
    CASE(IS, "case-pure", "easy",
         "A pure germanium crystal at room temperature has about 2.4 × 10¹⁹ free electrons per m³. Germanium has four valence electrons per atom and an energy gap of about 0.7 eV.",
         [("The number of holes per m³ is", [
              ("2.4 × 10¹⁹", True, "n_h = n_e in an intrinsic semiconductor."),
              ("zero", False, "Each freed electron leaves a hole."),
              ("4.8 × 10¹⁹", False, "They're equal."),
              ("much more than 2.4 × 10¹⁹", False, "They're equal."),
          ]),
          ("Each germanium atom forms", [
              ("four covalent bonds", True, "With its four neighbours."),
              ("one ionic bond", False, "Covalent bonds."),
              ("eight bonds", False, "Four."),
              ("no bonds", False, "Four covalent bonds."),
          ]),
          ("Compared with silicon (1.1 eV) at the same temperature, germanium has", [
              ("more free carriers", True, "Its smaller gap is easier to cross."),
              ("fewer free carriers", False, "Smaller gap, more carriers."),
              ("the same number", False, "The gap differs."),
              ("no free carriers", False, "It has many."),
          ]),
          ("When cooled towards 0 K, germanium becomes", [
              ("an insulator", True, "No carriers."),
              ("a metal", False, "It loses its carriers."),
              ("a superconductor", False, "It becomes insulating."),
              ("n-type", False, "It stays intrinsic."),
          ])]),
    Q(EB, "bands-full", 5, "easy",
      "Explain how energy bands form in a solid. Use the band picture to explain the conduction of metals, insulators and semiconductors, and why a semiconductor's conductivity increases with temperature.",
      "In an isolated atom electrons have sharp energy levels; in a crystal the atoms are so close that each level spreads into a band of very many closely spaced levels.\n"
      "The valence band holds the valence electrons, and the conduction band above it holds free electrons; between them there may be a forbidden gap E_g.\n"
      "In metals the conduction band is partly filled or overlaps the valence band, so many free electrons exist; in insulators E_g is large (> 3 eV), so almost none can cross.\n"
      "In semiconductors E_g is small (Si 1.1 eV, Ge 0.7 eV), so some electrons cross at room temperature, leaving holes.\n"
      "Raising the temperature excites more electrons across the gap, increasing the number of carriers and so the conductivity."),
    Q(ES, "types-full", 5, "easy",
      "Explain how n-type and p-type semiconductors are made, naming the dopants and the majority and minority carriers in each, and state the relation between n_e, n_h and n_i.",
      "An n-type semiconductor is made by doping Si or Ge with a pentavalent impurity such as arsenic, antimony or phosphorus; the fifth electron of each dopant atom is easily freed, so the dopant is a donor.\n"
      "In n-type material electrons are the majority carriers and holes the minority carriers.\n"
      "A p-type semiconductor is made by doping with a trivalent impurity such as boron, aluminium or indium, which leaves a hole in one bond, so the dopant is an acceptor.\n"
      "In p-type material holes are the majority carriers and electrons the minority carriers.\n"
      "In thermal equilibrium n_e n_h = n_i², and both types remain electrically neutral."),
    Q(JD, "diode-full", 5, "easy",
      "Explain the working of a p-n junction diode in forward and reverse bias, and describe its V–I characteristic.",
      "In forward bias (p to +), the applied voltage opposes the barrier potential, so the depletion layer narrows and majority carriers diffuse across.\n"
      "Above the threshold voltage (about 0.7 V for Si) the forward current rises steeply, reaching milliamperes.\n"
      "In reverse bias (p to −), the applied voltage adds to the barrier, the depletion layer widens and diffusion stops.\n"
      "Only a tiny reverse current (microamperes) of minority carriers flows, nearly independent of voltage.\n"
      "At a large reverse voltage (breakdown) the reverse current suddenly increases."),
    Q(RC, "full-wave", 5, "easy",
      "Describe a centre-tap full-wave rectifier, explain how it works and draw (describe) its input and output waveforms. How does a capacitor filter improve the output?",
      "The AC input goes to a transformer with a centre-tapped secondary; each end of the secondary connects through a diode (D₁, D₂) to one end of the load, and the centre tap to the other end.\n"
      "In one half cycle D₁ is forward biased and conducts while D₂ is reverse biased; current flows through the load.\n"
      "In the next half cycle D₂ conducts and D₁ is off, and current flows through the load in the same direction.\n"
      "So the output is a series of positive pulses, one for every half cycle, at twice the input frequency.\n"
      "A capacitor across the load charges to the peak and discharges slowly between peaks, giving a nearly steady DC output with a small ripple."),
    Q(PN, "junction-full", 5, "easy",
      "Explain the processes of diffusion and drift at a p-n junction and how the depletion region and barrier potential are set up. What happens at equilibrium?",
      "When p- and n-type materials are joined, majority carriers diffuse across the junction: electrons from n to p and holes from p to n.\n"
      "They leave behind immobile positive donor ions on the n side and negative acceptor ions on the p side, forming a depletion region with no free carriers.\n"
      "These ions set up an electric field from n to p, giving a barrier potential (about 0.7 V for Si) that opposes further diffusion.\n"
      "The same field sweeps minority carriers across the junction: the drift current.\n"
      "At equilibrium the diffusion current equals the drift current, so there is no net current across the junction."),

    # ===================== AVERAGE =====================
    M(EB, "si-gap", 1, "average", "The longest wavelength of light that can create an electron–hole pair in silicon (Eg = 1.1 eV) is about", [
        ("1130 nm", True, "1240/1.1."),
        ("1.1 nm", False, "Use λ = 1240/E in nm."),
        ("560 nm", False, "Check the division."),
        ("11 300 nm", False, "1240/1.1 ≈ 1127."),
    ]),
    M(ES, "minority-n", 1, "average", "In an n-type semiconductor, the minority carriers are", [
        ("holes", True, "Electrons are the majority."),
        ("electrons", False, "Electrons are the majority in n-type."),
        ("donor ions", False, "They are fixed."),
        ("protons", False, "They don't move."),
    ]),
    M(PN, "field-dir", 1, "average", "The electric field in the depletion region of an unbiased p-n junction points", [
        ("from n to p", True, "From + donor ions to − acceptor ions."),
        ("from p to n", False, "The n side has the positive ions."),
        ("along the junction", False, "Across it."),
        ("nowhere: there is no field", False, "There is a strong field."),
    ]),
    M(JD, "rd", 1, "average", "When the forward voltage on a diode rises from 0.70 V to 0.75 V, the current rises from 10 mA to 20 mA. The dynamic resistance is", [
        ("5 Ω", True, "0.05 V/0.01 A."),
        ("37.5 Ω", False, "That's V/I at one point."),
        ("70 Ω", False, "Use the changes."),
        ("0.2 Ω", False, "ΔV/ΔI = 0.05/0.01."),
    ]),
    M(RC, "one-dead", 1, "average", "If one diode of a centre-tap full-wave rectifier stops conducting, the output becomes", [
        ("half-wave rectified", True, "Only alternate half cycles get through."),
        ("zero", False, "The other diode still works."),
        ("pure AC", False, "The working diode blocks one direction."),
        ("smoother", False, "There are gaps now."),
    ]),
    AR(JD, "ar-threshold", "average",
       "A silicon diode conducts appreciably in forward bias only above about 0.7 V.",
       "The threshold voltage of silicon is lower than that of germanium.", 2, [
        "R is false: silicon's threshold (0.7 V) is higher than germanium's (0.2–0.3 V).",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(ES, "ar-neutral", "average",
       "A p-type semiconductor is electrically neutral.",
       "Each hole is balanced by a fixed negatively charged acceptor ion.", 0, [
        "Correct. Doping adds no net charge.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(IS, "ar-current", "average",
       "The current in an intrinsic semiconductor is carried by both electrons and holes.",
       "Holes move in the opposite direction to electrons in an applied field.", 1, [
        "Both are true, but R describes their directions rather than explaining why both carry current.",
        "Correct. Both are true, but R doesn't explain A (both exist because pairs are created).",
        "R is true.",
        "A is true.",
    ]),
    AR(RC, "ar-ripple", "average",
       "A larger filter capacitor gives a smoother output from a rectifier.",
       "A larger capacitor discharges less between voltage peaks.", 0, [
        "Correct. Less discharge, less ripple.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(EB, "ar-metal-heat", "average",
       "The resistance of a metal increases with temperature.",
       "Heating a metal increases the number of free electrons greatly.", 2, [
        "R is false: the number of free electrons in a metal hardly changes; collisions increase.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    Q(EB, "gaas", 2, "average", "Gallium arsenide has an energy gap of 1.43 eV. Find the longest wavelength of light it can absorb to create an electron–hole pair. ($hc = 1240$ eV nm)",
      "The photon energy must be at least E_g, so λ_max = hc/E_g.\n"
      "λ_max = 1240/1.43 ≈ 867 nm, in the near infrared."),
    Q(IS, "temp-ni", 2, "average", "Why does the conductivity of an intrinsic semiconductor increase with temperature, while that of a metal decreases?",
      "In a semiconductor, heating breaks more covalent bonds, greatly increasing the number of electron–hole pairs, which outweighs the reduced mobility.\n"
      "In a metal, the number of free electrons is fixed; heating only increases collisions with vibrating ions, so the resistance rises."),
    Q(ES, "holes-calc", 2, "average", "Silicon (n_i = 1.5 × 10¹⁶ m⁻³) is doped with 5 × 10²² m⁻³ arsenic atoms. Find the electron and hole densities.",
      "Each arsenic atom gives one free electron, so n_e ≈ 5 × 10²² m⁻³.\n"
      "n_h = n_i²/n_e = (1.5 × 10¹⁶)²/(5 × 10²²) = 4.5 × 10⁹ m⁻³."),
    Q(PN, "barrier", 2, "average", "What is the barrier potential of a p-n junction? Give its approximate value for silicon and germanium.",
      "The barrier potential is the potential difference across the depletion region, set up by the fixed ions, which opposes diffusion of majority carriers.\n"
      "It is about 0.7 V for silicon and about 0.3 V for germanium."),
    Q(RC, "full-freq", 2, "average", "The input to a full-wave rectifier is 60 Hz AC. What is the frequency of the output pulses, and why?",
      "The output frequency is 120 Hz.\n"
      "Both half cycles of each input cycle give a pulse through the load in the same direction, so there are two pulses per cycle."),
    Q(JD, "rd-define", 3, "average", "What is the dynamic resistance of a diode? Why does it vary? Find it if the current rises from 20 mA to 60 mA when the voltage rises from 0.7 V to 0.9 V.",
      "The dynamic resistance is the ratio of a small change in voltage to the resulting small change in current: r_d = ΔV/ΔI.\n"
      "It varies because the forward V–I characteristic is curved, not a straight line.\n"
      "Here r_d = (0.9 − 0.7)/(0.060 − 0.020) = 0.2/0.04 = 5 Ω."),
    Q(ES, "p-formation", 3, "average", "Explain how boron doping makes p-type silicon, and why boron is called an acceptor.",
      "Boron is trivalent: it has only three valence electrons, while silicon needs four for bonding.\n"
      "When a boron atom replaces a silicon atom, it forms three covalent bonds, leaving one bond short of an electron: a hole.\n"
      "A neighbouring electron can move into this hole, which the boron atom accepts, becoming a negative ion; so boron is an acceptor and holes are the majority carriers."),
    Q(PN, "drift-diff", 3, "average", "Distinguish between diffusion current and drift current in a p-n junction. What is the net current at equilibrium?",
      "Diffusion current is due to majority carriers moving from regions of high concentration to low: electrons from n to p and holes from p to n.\n"
      "Drift current is due to minority carriers being swept across the junction by the electric field of the depletion region.\n"
      "At equilibrium the two currents are equal and opposite, so the net current is zero."),
    Q(RC, "filter", 3, "average", "Explain how a capacitor filter smooths the output of a rectifier, and what decides the amount of ripple.",
      "The capacitor is connected across the load; as the rectified voltage rises, the capacitor charges to the peak value.\n"
      "As the voltage falls, the diode becomes reverse biased and the capacitor discharges slowly through the load, keeping the output voltage high until the next peak.\n"
      "The ripple is smaller when the time constant RC (capacitance × load resistance) is large compared with the time between peaks."),
    Q(EB, "diamond", 3, "average", "Diamond has an energy gap of about 5.4 eV and silicon 1.1 eV. Explain why diamond is an insulator and silicon a semiconductor, and find the longest wavelength each can absorb. ($hc = 1240$ eV nm)",
      "Diamond's gap is so large that thermal energy at room temperature cannot excite electrons into the conduction band, so it has almost no free carriers: an insulator.\n"
      "Silicon's small gap lets some electrons cross at room temperature, so it conducts a little: a semiconductor.\n"
      "The longest wavelengths are 1240/5.4 ≈ 230 nm (ultraviolet) for diamond and 1240/1.1 ≈ 1130 nm (infrared) for silicon."),
    CASE(JD, "case-iv", "average",
         "A student measures a silicon diode's characteristic: forward 0.5 V → 0.1 mA; 0.7 V → 10 mA; 0.8 V → 30 mA. Reverse: −5 V → 1 μA; −20 V → 1 μA.",
         [("The threshold voltage is about", [
              ("0.7 V", True, "The current rises steeply from there."),
              ("0.5 V", False, "The current is still tiny at 0.5 V."),
              ("0.8 V", False, "It's already conducting well before this."),
              ("5 V", False, "That's a reverse value."),
          ]),
          ("The dynamic resistance between 0.7 V and 0.8 V is", [
              ("5 Ω", True, "0.1 V/20 mA."),
              ("27 Ω", False, "That's V/I at 0.8 V."),
              ("70 Ω", False, "Use ΔV/ΔI."),
              ("0.005 Ω", False, "Convert mA to A: 0.1/0.02."),
          ]),
          ("The reverse current stays near 1 μA from −5 V to −20 V because", [
              ("it depends on the few minority carriers, not on the voltage", True, "It saturates."),
              ("the diode has broken down", False, "Breakdown gives a sudden rise."),
              ("the diode is forward biased", False, "It's reverse biased."),
              ("the meter is faulty", False, "This is normal behaviour."),
          ]),
          ("At a very large reverse voltage the current would", [
              ("suddenly increase (breakdown)", True, "Breakdown voltage."),
              ("fall to zero", False, "It rises sharply."),
              ("stay 1 μA forever", False, "Breakdown eventually occurs."),
              ("reverse direction", False, "It increases in magnitude."),
          ])]),
    CASE(ES, "case-mass-action", "average",
         "Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³. Sample A is doped with 10²¹ m⁻³ boron atoms; sample B with 5 × 10²² m⁻³ arsenic atoms.",
         [("Sample A is", [
              ("p-type", True, "Boron is an acceptor."),
              ("n-type", False, "Boron makes p-type."),
              ("intrinsic", False, "It's doped."),
              ("a metal", False, "It's a doped semiconductor."),
          ]),
          ("In sample A, the electron density is about", [
              ("2.25 × 10¹¹ m⁻³", True, "n_i²/n_h = 2.25 × 10³²/10²¹."),
              ("10²¹ m⁻³", False, "That's the hole density."),
              ("1.5 × 10¹⁶ m⁻³", False, "Doping changes both."),
              ("zero", False, "Some electrons remain."),
          ]),
          ("In sample B, the hole density is about", [
              ("4.5 × 10⁹ m⁻³", True, "n_i²/n_e."),
              ("5 × 10²² m⁻³", False, "That's n_e."),
              ("1.5 × 10¹⁶ m⁻³", False, "Holes are suppressed by doping."),
              ("2.25 × 10³² m⁻³", False, "That's n_i²."),
          ]),
          ("The relation used is", [
              ("n_e n_h = n_i²", True, "Mass action law."),
              ("n_e = n_h", False, "Only for intrinsic."),
              ("n_e + n_h = n_i", False, "It's the product."),
              ("n_e/n_h = n_i", False, "It's n_e n_h = n_i²."),
          ])]),
    CASE(RC, "case-scope", "average",
         "An oscilloscope shows the output of a rectifier circuit fed with 50 Hz AC. With switch S open, the output is a series of positive humps with no gaps between them. Closing S connects a large capacitor across the load.",
         [("With S open, the circuit is a", [
              ("full-wave rectifier", True, "No gaps: every half cycle is used."),
              ("half-wave rectifier", False, "That would show gaps."),
              ("filter only", False, "There's no filter yet."),
              ("amplifier", False, "It's a rectifier."),
          ]),
          ("The humps appear at", [
              ("100 per second", True, "Twice 50 Hz."),
              ("50 per second", False, "Full-wave doubles it."),
              ("25 per second", False, "100 per second."),
              ("200 per second", False, "Twice the input frequency."),
          ]),
          ("After closing S, the display shows", [
              ("a nearly steady voltage with a small ripple", True, "The capacitor smooths it."),
              ("AC again", False, "It stays DC."),
              ("zero voltage", False, "The capacitor holds the voltage up."),
              ("larger humps with gaps", False, "It smooths the humps."),
          ]),
          ("To reduce the ripple further, use", [
              ("a larger capacitor", True, "Slower discharge."),
              ("a smaller capacitor", False, "More ripple."),
              ("a smaller load resistance", False, "Faster discharge, more ripple."),
              ("a lower input frequency", False, "Longer gaps, more ripple."),
          ])]),
    CASE(PN, "case-junction", "average",
         "A p-n junction is formed in silicon. Electrons diffuse from the n side to the p side and holes the other way, until a depletion region about 0.1 μm wide forms with a barrier potential of about 0.7 V.",
         [("The fixed charges on the n side of the depletion region are", [
              ("positive donor ions", True, "Electrons left; positive ions stay."),
              ("negative acceptor ions", False, "Those are on the p side."),
              ("free electrons", False, "They have diffused away."),
              ("holes", False, "The ions are fixed."),
          ]),
          ("The barrier potential", [
              ("opposes further diffusion of majority carriers", True, "It's a barrier."),
              ("helps majority carriers cross", False, "It opposes them."),
              ("is zero at equilibrium", False, "It's about 0.7 V."),
              ("can light a bulb", False, "It can't drive an external current."),
          ]),
          ("The electric field in the depletion region (0.7 V across 0.1 μm) is about", [
              ("7 × 10⁶ V/m", True, "0.7/10⁻⁷."),
              ("7 V/m", False, "0.1 μm = 10⁻⁷ m."),
              ("0.07 V/m", False, "Divide by 10⁻⁷ m."),
              ("7 × 10³ V/m", False, "Check the powers of ten."),
          ]),
          ("At equilibrium", [
              ("diffusion current equals drift current", True, "No net current."),
              ("only diffusion current flows", False, "Drift balances it."),
              ("only drift current flows", False, "They balance."),
              ("a steady current flows", False, "Net current is zero."),
          ])]),
    CASE(IS, "case-hole-motion", "average",
         "In a bar of pure silicon connected across a battery, a bond breaks at point X, releasing an electron and leaving a hole. The electron moves towards the positive terminal.",
         [("The hole moves", [
              ("towards the negative terminal", True, "It acts like a positive charge."),
              ("towards the positive terminal", False, "That's the electron."),
              ("not at all", False, "It moves as electrons fill it."),
              ("out of the bar", False, "It drifts through the bar."),
          ]),
          ("The hole moves because", [
              ("bound electrons from neighbouring bonds jump into it", True, "The vacancy shifts the other way."),
              ("a proton travels through the crystal", False, "Nuclei don't move."),
              ("the silicon atoms move", False, "The atoms stay put."),
              ("of gravity", False, "Electric field."),
          ]),
          ("The electron current and hole current", [
              ("add up, in the same conventional direction", True, "Opposite charges moving opposite ways."),
              ("cancel each other", False, "They add."),
              ("flow only at 0 K", False, "Carriers exist only above 0 K."),
              ("are always equal to zero", False, "They carry the current."),
          ]),
          ("In this pure bar, the number of holes compared with free electrons is", [
              ("equal", True, "Pairs."),
              ("much larger", False, "Equal in intrinsic material."),
              ("much smaller", False, "Equal."),
              ("zero", False, "Holes exist."),
          ])]),
    Q(IS, "intrinsic-full", 5, "average",
      "Describe the structure of an intrinsic semiconductor such as silicon. Explain the generation of electron–hole pairs, the motion of holes, recombination, and how the current is carried.",
      "Each silicon atom has four valence electrons and forms covalent bonds with four neighbours in the crystal; at 0 K all electrons are bound and the crystal is an insulator.\n"
      "At room temperature thermal energy breaks some bonds, freeing electrons into the conduction band and leaving holes (vacancies with effective charge +e) in the valence band, so n_e = n_h = n_i.\n"
      "A bound electron from a neighbouring bond can fill a hole, so the hole effectively moves in the opposite direction.\n"
      "Electrons and holes also recombine; at a steady temperature generation and recombination balance, keeping n_i constant.\n"
      "In an applied field, electrons drift towards the positive end and holes towards the negative end, and both contribute to the current: I = I_e + I_h."),
    Q(JD, "diode-calc-full", 5, "average",
      "Explain why a forward-biased diode conducts while a reverse-biased one does not. A silicon diode (threshold 0.7 V) is connected in series with a 1.0 kΩ resistor and a 12 V supply: find the current in forward bias, and estimate the current in reverse bias.",
      "In forward bias the applied voltage opposes the barrier potential, narrowing the depletion layer so majority carriers diffuse across in large numbers.\n"
      "In reverse bias the applied voltage adds to the barrier, widening the depletion layer, so diffusion stops and only a tiny minority-carrier current flows.\n"
      "In forward bias the voltage across the resistor is 12 − 0.7 = 11.3 V.\n"
      "So the current is 11.3/1000 ≈ 0.0113 A, about 11 mA.\n"
      "In reverse bias the current is only the small reverse current, of the order of microamperes."),
    Q(PN, "pn-full", 5, "average",
      "Explain, with the help of a diagram (description), the formation of a p-n junction, the depletion region and the barrier potential. Why can't the barrier potential be measured with a voltmeter?",
      "When p- and n-type silicon are joined, electrons diffuse from n to p and holes from p to n because of the difference in concentration.\n"
      "Positive donor ions are left uncovered on the n side and negative acceptor ions on the p side; this thin layer with no free carriers is the depletion region.\n"
      "The fixed charges create an electric field from n to p and a barrier potential (about 0.7 V for Si) that opposes further diffusion, while sweeping minority carriers across (drift).\n"
      "At equilibrium diffusion and drift currents are equal.\n"
      "A voltmeter reads zero because the contact potentials where the metal leads join the semiconductor cancel the barrier potential; otherwise the junction would be a source of free energy."),
    Q(RC, "compare-full", 5, "average",
      "Compare half-wave and full-wave rectifiers: circuits, how they work, the output waveform and frequency for 50 Hz input. Which is better and why?",
      "A half-wave rectifier uses one diode in series with the load; it conducts only in positive half cycles.\n"
      "Its output is a series of pulses with gaps, at 50 Hz for a 50 Hz input.\n"
      "A full-wave (centre-tap) rectifier uses a centre-tapped transformer and two diodes, each conducting in alternate half cycles, so current flows through the load in the same direction in both halves.\n"
      "Its output has no gaps and pulses at 100 Hz.\n"
      "The full-wave rectifier is better: it uses both halves of the input, gives a larger average output and is easier to smooth with a filter."),
    Q(EB, "eb-explain", 5, "average",
      "Using the band picture, explain what happens when (a) a semiconductor is heated, (b) light of photon energy greater than E_g falls on it, (c) light with photon energy less than E_g falls on it. For silicon (E_g = 1.1 eV), find the threshold wavelength.",
      "(a) Heating gives some valence electrons enough energy to cross the gap into the conduction band, creating electron–hole pairs and increasing the conductivity.\n"
      "(b) A photon with energy greater than E_g can lift an electron from the valence band to the conduction band, creating an electron–hole pair and increasing conduction.\n"
      "(c) A photon with energy less than E_g cannot lift an electron across the gap, so it isn't absorbed in this way and the conductivity is unchanged.\n"
      "The threshold wavelength for silicon is λ = hc/E_g = 1240/1.1 ≈ 1130 nm.\n"
      "So visible light (400–700 nm) can create electron–hole pairs in silicon, which is why silicon solar cells work."),

    # ===================== DIFFICULT =====================
    M(ES, "ge-holes", 1, "difficult", "Germanium (n_i ≈ 2.4 × 10¹⁹ m⁻³) is doped with 10²³ m⁻³ donor atoms. The hole density is about", [
        ("5.8 × 10¹⁵ m⁻³", True, "n_i²/n_e = 5.76 × 10³⁸/10²³."),
        ("2.4 × 10¹⁹ m⁻³", False, "Doping reduces the hole density."),
        ("10²³ m⁻³", False, "That's n_e."),
        ("5.8 × 10³⁸ m⁻³", False, "That's n_i²."),
    ]),
    M(JD, "ge-current", 1, "difficult", "A germanium diode (threshold 0.3 V) is forward biased in series with 200 Ω and a 6 V source. The current is about", [
        ("28.5 mA", True, "(6 − 0.3)/200."),
        ("30 mA", False, "Subtract the 0.3 V across the diode."),
        ("26.5 mA", False, "That uses 0.7 V (silicon)."),
        ("1.5 mA", False, "Check: 5.7/200."),
    ]),
    M(RC, "ripple-r", 1, "difficult", "In a filtered rectifier, the load resistance is halved. The ripple", [
        ("increases", True, "Smaller RC: faster discharge between peaks."),
        ("decreases", False, "Lower R means faster discharge."),
        ("is unchanged", False, "Ripple depends on RC."),
        ("vanishes", False, "It increases."),
    ]),
    M(PN, "reverse-width", 1, "difficult", "As the reverse bias on a diode is increased (below breakdown), the depletion layer", [
        ("widens", True, "The barrier grows: V₀ + V."),
        ("narrows", False, "That's forward bias."),
        ("is unchanged", False, "It widens."),
        ("vanishes", False, "It widens."),
    ]),
    M(EB, "conduction-0", 1, "difficult", "At 0 K, an intrinsic semiconductor behaves like", [
        ("an insulator", True, "Empty conduction band."),
        ("a conductor", False, "No free carriers at 0 K."),
        ("a superconductor", False, "It insulates."),
        ("an n-type semiconductor", False, "It's intrinsic."),
    ]),
    AR(ES, "ar-size", "difficult",
       "Dopant atoms should be about the same size as the host semiconductor atoms.",
       "Dopant atoms must not distort the crystal lattice of the host.", 0, [
        "Correct. Similar size lets them fit without distortion.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(JD, "ar-breakdown", "difficult",
       "Breakdown happens in a diode in forward bias.",
       "The forward current of a diode is due to minority carriers.", 3, [
        "A is false: breakdown is a reverse-bias effect.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: breakdown is in reverse bias, and forward current is due to majority carriers.",
    ]),
    AR(RC, "ar-centre-tap", "difficult",
       "Each diode of a centre-tap full-wave rectifier conducts for only half of each cycle.",
       "The two halves of the centre-tapped secondary have opposite polarities relative to the centre tap at any instant.", 0, [
        "Correct. So the diodes are forward biased alternately.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(IS, "ar-hole-charge", "difficult",
       "A hole behaves like a positive charge.",
       "A hole is a positron trapped in the crystal.", 2, [
        "R is false: a hole is a missing electron.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(PN, "ar-bias-width", "difficult",
       "Forward bias reduces the width of the depletion region.",
       "Silicon diodes have a higher threshold voltage than germanium diodes.", 1, [
        "Both are true, but R doesn't explain A (the applied voltage opposes the barrier).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(EB, "photo-ge", 2, "difficult", "Can light of wavelength 2000 nm create electron–hole pairs in germanium (E_g = 0.7 eV)? Show your working. ($hc = 1240$ eV nm)",
      "The photon energy is 1240/2000 = 0.62 eV.\n"
      "This is less than the 0.7 eV gap, so it cannot create electron–hole pairs in germanium."),
    Q(ES, "temp-extrinsic", 2, "difficult", "At very high temperatures an extrinsic semiconductor behaves like an intrinsic one. Why?",
      "At high temperatures very many electron–hole pairs are created thermally, so n_i becomes much larger than the dopant concentration.\n"
      "The carriers from doping are then negligible, and n_e ≈ n_h, as in an intrinsic semiconductor."),
    Q(JD, "ideal", 2, "difficult", "How does an ideal diode differ from a real silicon diode in forward and reverse bias?",
      "An ideal diode has zero resistance (no voltage drop) in forward bias and infinite resistance (no current) in reverse bias.\n"
      "A real silicon diode needs about 0.7 V before it conducts well, and passes a small reverse current of microamperes (and breaks down at large reverse voltage)."),
    Q(RC, "frequency-design", 2, "difficult", "Why is it easier to smooth the output of a full-wave rectifier than that of a half-wave rectifier?",
      "The full-wave output has pulses twice as often, so the time between peaks is half as long.\n"
      "The filter capacitor discharges for a shorter time between peaks, so the ripple is smaller for the same capacitor."),
    Q(PN, "field-calc", 2, "difficult", "A silicon p-n junction has a depletion region 0.5 μm wide and a barrier potential of 0.7 V. Estimate the electric field in the depletion region.",
      "E ≈ V/d = 0.7/(0.5 × 10⁻⁶).\n"
      "So E ≈ 1.4 × 10⁶ V/m, directed from the n side to the p side."),
    Q(ES, "conductivity", 3, "difficult", "Explain why a doped semiconductor conducts far better than a pure one, using silicon doped at 1 part per million (5 × 10²² m⁻³ donors) with n_i = 1.5 × 10¹⁶ m⁻³.",
      "Each donor atom provides a free electron, so n_e ≈ 5 × 10²² m⁻³, while pure silicon has only 1.5 × 10¹⁶ m⁻³.\n"
      "That is about 3 × 10⁶ times as many electrons, so the conductivity rises by a similar factor.\n"
      "The hole density falls to n_i²/n_e = 4.5 × 10⁹ m⁻³, so electrons carry almost all the current."),
    Q(JD, "series-cell", 3, "difficult", "A 3 V cell, a silicon diode (0.7 V threshold) and a resistor R are in series. What value of R limits the forward current to 20 mA? What would happen without R?",
      "The resistor must take the rest of the voltage: 3 − 0.7 = 2.3 V.\n"
      "So R = 2.3/0.020 = 115 Ω.\n"
      "Without R, the current would be limited only by the diode's small dynamic resistance and the cell, so it could become very large and damage the diode."),
    Q(RC, "waveforms", 3, "difficult", "Sketch (describe) the waveforms at (a) the input, (b) the output of a half-wave rectifier, (c) the output of a full-wave rectifier, and (d) a filtered full-wave output, for a 50 Hz input.",
      "(a) The input is a sine wave alternating between positive and negative, with period 20 ms.\n"
      "(b) The half-wave output has only the positive half cycles (10 ms each) separated by 10 ms gaps of zero.\n"
      "(c) The full-wave output has every half cycle positive, giving humps every 10 ms with no gaps; (d) with a filter, it is a nearly flat line at about the peak value with a small saw-tooth ripple every 10 ms."),
    Q(IS, "insulator-0k", 3, "difficult", "Explain why pure silicon is an insulator at 0 K and a poor conductor at room temperature, and how adding light can increase its conductivity.",
      "At 0 K all electrons are held in covalent bonds (valence band full, conduction band empty), so there are no free carriers and it insulates.\n"
      "At room temperature thermal energy breaks a few bonds, giving a small number of electron–hole pairs (about 10¹⁶ m⁻³), so it conducts weakly.\n"
      "Light with photon energy greater than 1.1 eV can break more bonds, creating extra electron–hole pairs and increasing the conductivity."),
    Q(PN, "voltmeter", 3, "difficult", "Why is the depletion region of a p-n junction free of mobile charges? Why can't its barrier potential drive a current through an external circuit?",
      "Majority carriers near the junction have diffused across and recombined, so only immobile ions remain in the depletion region.\n"
      "The barrier potential is an equilibrium property: it exactly stops further net diffusion.\n"
      "When leads are connected, contact potentials at the metal–semiconductor joins cancel it, so no external current flows; otherwise a diode would supply energy for nothing."),
    CASE(ES, "case-chip", "difficult",
         "A transistor maker needs a region of silicon with hole density 10²² m⁻³. Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³ and 5 × 10²⁸ atoms m⁻³.",
         [("The region should be doped with", [
              ("a trivalent element such as boron", True, "To create holes: p-type."),
              ("a pentavalent element such as arsenic", False, "That gives electrons."),
              ("more silicon", False, "That stays intrinsic."),
              ("carbon", False, "Carbon is tetravalent like silicon."),
          ]),
          ("The doping level needed is about", [
              ("1 dopant atom per 5 million silicon atoms", True, "10²²/5 × 10²⁸ = 2 × 10⁻⁷."),
              ("1 per 100", False, "Far too much."),
              ("1 per 10¹²", False, "Far too little."),
              ("1 per 1000", False, "Check: 10²²/(5 × 10²⁸)."),
          ]),
          ("The electron density in this region is about", [
              ("2.25 × 10¹⁰ m⁻³", True, "n_i²/n_h = 2.25 × 10³²/10²²."),
              ("10²² m⁻³", False, "That's n_h."),
              ("1.5 × 10¹⁶ m⁻³", False, "Doping lowers it."),
              ("0", False, "Some electrons remain."),
          ]),
          ("The doped region is electrically", [
              ("neutral", True, "Holes balance acceptor ions."),
              ("positive", False, "Each hole matches a negative acceptor ion."),
              ("negative", False, "It's neutral."),
              ("charged until annealed", False, "It's neutral throughout."),
          ])]),
    CASE(JD, "case-circuit", "difficult",
         "Two silicon diodes D₁ and D₂ (threshold 0.7 V each, ideal otherwise) are connected in parallel but facing opposite directions, in series with a 1 kΩ resistor and a 5 V battery.",
         [("How many diodes conduct at a time?", [
              ("One: whichever is forward biased", True, "The other is reverse biased."),
              ("Both", False, "They face opposite ways."),
              ("Neither", False, "One is forward biased."),
              ("Both, alternately at 50 Hz", False, "With a battery, the same one conducts all the time."),
          ]),
          ("The current in the resistor is about", [
              ("4.3 mA", True, "(5 − 0.7)/1000."),
              ("5 mA", False, "Subtract the diode drop."),
              ("8.6 mA", False, "Only one diode conducts; the 0.7 V is subtracted once."),
              ("0", False, "One diode conducts."),
          ]),
          ("If the battery is reversed, the current is", [
              ("still about 4.3 mA, through the other diode", True, "The circuit conducts both ways."),
              ("zero", False, "The other diode now conducts."),
              ("doubled", False, "Same magnitude."),
              ("a few microamperes", False, "One diode is always forward biased."),
          ]),
          ("This arrangement, used with AC, would", [
              ("let current through in both half cycles (not rectify)", True, "Each diode takes one half."),
              ("act as a half-wave rectifier", False, "Both halves pass."),
              ("block all current", False, "Both halves pass."),
              ("act as a full-wave rectifier", False, "The current alternates in the resistor."),
          ])]),
    CASE(EB, "case-solar", "difficult",
         "A silicon solar cell (E_g = 1.1 eV) and a cadmium sulphide sensor (E_g = 2.4 eV) are lit with red light (700 nm), green light (530 nm) and infrared (1500 nm). ($hc = 1240$ eV nm)",
         [("The photon energy of red light is about", [
              ("1.77 eV", True, "1240/700."),
              ("2.34 eV", False, "That's green."),
              ("0.83 eV", False, "That's the infrared."),
              ("700 eV", False, "Divide 1240 by 700."),
          ]),
          ("Which light can create carriers in silicon?", [
              ("red and green, but not the infrared", True, "1.77 and 2.34 eV exceed 1.1; 0.83 eV doesn't."),
              ("all three", False, "Infrared at 1500 nm has only 0.83 eV."),
              ("only green", False, "Red's 1.77 eV also exceeds 1.1 eV."),
              ("none", False, "Visible photons exceed 1.1 eV."),
          ]),
          ("Which light can create carriers in cadmium sulphide?", [
              ("none of these three", True, "All are below 2.4 eV (green is 2.34 eV)."),
              ("green only", False, "2.34 eV is just below 2.4 eV."),
              ("red and green", False, "Both are below 2.4 eV."),
              ("all three", False, "None reach 2.4 eV."),
          ]),
          ("The longest wavelength CdS can respond to is about", [
              ("517 nm", True, "1240/2.4."),
              ("1130 nm", False, "That's silicon."),
              ("700 nm", False, "1240/2.4 ≈ 517 nm."),
              ("2400 nm", False, "Divide 1240 by 2.4."),
          ])]),
    CASE(RC, "case-design", "difficult",
         "An engineer builds a 9 V DC supply from 50 Hz mains. She compares a half-wave and a full-wave (centre-tap) rectifier, each followed by the same capacitor filter and load.",
         [("The full-wave design needs", [
              ("two diodes and a centre-tapped transformer", True, "Each diode handles one half cycle."),
              ("one diode", False, "That's half-wave."),
              ("no transformer", False, "A centre-tapped transformer is used."),
              ("four capacitors", False, "Two diodes and a centre tap."),
          ]),
          ("The time between output peaks is", [
              ("10 ms for full-wave, 20 ms for half-wave", True, "100 Hz vs 50 Hz."),
              ("20 ms for both", False, "Full-wave peaks come twice as often."),
              ("10 ms for both", False, "Half-wave is 20 ms."),
              ("5 ms for full-wave", False, "Half of 20 ms is 10 ms."),
          ]),
          ("With the same capacitor and load, the ripple is", [
              ("smaller for full-wave", True, "Shorter discharge time."),
              ("smaller for half-wave", False, "Longer gaps, more ripple."),
              ("the same", False, "The discharge time differs."),
              ("zero for both", False, "There's always some ripple."),
          ]),
          ("If the capacitor is removed, the output becomes", [
              ("pulsating DC", True, "One-directional but varying."),
              ("AC", False, "The diodes still rectify."),
              ("steady DC", False, "Without the filter it pulsates."),
              ("zero", False, "Pulses remain."),
          ])]),
    CASE(IS, "case-temperature", "difficult",
         "The intrinsic carrier density of silicon rises from about 1.5 × 10¹⁶ m⁻³ at 300 K to about 10²⁰ m⁻³ at 500 K. A doped sample has 10²¹ m⁻³ donors.",
         [("At 300 K, the doped sample's carriers are mainly", [
              ("electrons from the donors", True, "10²¹ ≫ 1.5 × 10¹⁶."),
              ("thermally generated pairs", False, "Far fewer than the donor electrons."),
              ("holes", False, "It's n-type."),
              ("ions", False, "Ions don't move."),
          ]),
          ("At 500 K, the thermally generated carriers", [
              ("become comparable to the donor electrons", True, "10²⁰ vs 10²¹."),
              ("are negligible", False, "They've grown a million-fold."),
              ("vanish", False, "They increase with temperature."),
              ("are all holes", False, "Pairs: electrons and holes."),
          ]),
          ("At still higher temperatures the sample would behave", [
              ("more and more like an intrinsic semiconductor", True, "n_i dominates."),
              ("like an insulator", False, "It conducts better."),
              ("like a p-type semiconductor", False, "n_e ≈ n_h."),
              ("exactly as at 300 K", False, "Thermal carriers dominate."),
          ]),
          ("This is why semiconductor devices", [
              ("stop working properly if they overheat", True, "Doping no longer controls the carriers."),
              ("work better when hotter", False, "They lose their designed behaviour."),
              ("are cooled to 0 K in use", False, "They'd insulate."),
              ("contain no dopants", False, "Dopants are essential."),
          ])]),
    Q(ES, "full-d", 5, "difficult",
      "Explain doping and the mass action law. Silicon (n_i = 1.5 × 10¹⁶ m⁻³, 5 × 10²⁸ atoms m⁻³) is doped with arsenic at 1 ppm and, in another sample, boron at 1 ppm. Find n_e and n_h in each and name the type.",
      "Doping is adding a tiny, controlled amount of a suitable impurity to a pure semiconductor to increase the number of one kind of carrier.\n"
      "In thermal equilibrium the electron and hole densities satisfy n_e n_h = n_i² (the mass action law).\n"
      "1 ppm doping gives 5 × 10²⁸ × 10⁻⁶ = 5 × 10²² dopant atoms per m³.\n"
      "With arsenic (a donor), n_e ≈ 5 × 10²² m⁻³ and n_h = (1.5 × 10¹⁶)²/(5 × 10²²) = 4.5 × 10⁹ m⁻³: n-type.\n"
      "With boron (an acceptor), n_h ≈ 5 × 10²² m⁻³ and n_e ≈ 4.5 × 10⁹ m⁻³: p-type."),
    Q(JD, "full-d", 5, "difficult",
      "Draw (describe) the V–I characteristic of a silicon diode and explain each part in terms of the depletion layer and carriers. Define and calculate the dynamic resistance if the current changes from 10 mA to 30 mA as the voltage changes from 0.7 V to 0.8 V.",
      "In forward bias below about 0.7 V, the barrier is only partly reduced, so very little current flows.\n"
      "Above the threshold the depletion layer is narrow and majority carriers diffuse freely, so the current rises steeply.\n"
      "In reverse bias the depletion layer widens and only a tiny, nearly constant minority-carrier current (µA) flows, until breakdown, where the current suddenly increases.\n"
      "The dynamic resistance is r_d = ΔV/ΔI, the ratio of a small change in voltage to the change in current, since the curve is not linear.\n"
      "Here r_d = (0.8 − 0.7)/(0.030 − 0.010) = 0.1/0.02 = 5 Ω."),
    Q(RC, "full-d", 5, "difficult",
      "Explain how a centre-tap full-wave rectifier with a capacitor filter gives nearly steady DC. What happens to the output if (a) one diode fails open, (b) the capacitor is made larger, (c) the load draws more current?",
      "The centre-tapped transformer gives two equal voltages of opposite polarity; diodes D₁ and D₂ conduct in alternate half cycles, so current flows through the load in one direction in both halves, giving pulses at 100 Hz for 50 Hz input.\n"
      "The capacitor charges to the peak voltage and discharges slowly through the load between peaks, giving nearly steady DC with a small ripple.\n"
      "(a) If one diode fails open, only alternate half cycles are rectified: half-wave output with larger ripple.\n"
      "(b) A larger capacitor discharges less between peaks, so the ripple decreases.\n"
      "(c) If the load draws more current (lower R), the capacitor discharges faster, so the ripple increases and the average voltage falls slightly."),
    Q(EB, "full-d", 5, "difficult",
      "Classify solids by resistivity and energy gap. Explain why the resistance of a metal rises but that of a semiconductor falls when heated, and why diamond is a good insulator.",
      "Metals have resistivity about 10⁻² to 10⁻⁸ Ω m, semiconductors 10⁻⁵ to 10⁶ Ω m and insulators 10¹¹ to 10¹⁹ Ω m.\n"
      "In metals the bands overlap or the conduction band is partly filled (no gap); semiconductors have a small gap (< 3 eV); insulators a large gap (> 3 eV).\n"
      "In a metal the number of free electrons is fixed; heating makes the ions vibrate more, so electrons collide more often and the resistance rises.\n"
      "In a semiconductor heating excites many more electrons across the small gap, so the number of carriers rises sharply and the resistance falls.\n"
      "Diamond's gap is about 5.4 eV, far more than thermal energies at room temperature, so almost no electrons reach the conduction band: a good insulator."),
    Q(PN, "full-d", 5, "difficult",
      "Explain the effect of forward and reverse bias on the barrier potential, the width of the depletion region and the currents of majority and minority carriers in a p-n junction.",
      "In equilibrium the barrier potential V₀ balances diffusion of majority carriers against drift of minority carriers.\n"
      "In forward bias the applied voltage V opposes V₀, so the barrier falls to V₀ − V and the depletion region narrows.\n"
      "Majority carriers then diffuse across in large numbers, giving a large forward current that rises steeply above the threshold.\n"
      "In reverse bias the barrier rises to V₀ + V and the depletion region widens, so diffusion of majority carriers almost stops.\n"
      "Only the small drift current of minority carriers remains, nearly independent of the voltage until breakdown."),
]

from figs12p import apply
apply("semiconductor-electronics", QS)
build("physics-12", "semiconductor-electronics", QS)
