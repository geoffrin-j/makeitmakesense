"""Class 12 Physics, Chapter 7 Alternating Current: practice bank (54 items, 3 per form × level).
Run: python3 scripts/practice/physics-12/alternating_current.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

RS, PH, IN, CA = "ac-resistor", "phasors", "ac-inductor", "ac-capacitor"
LZ, RE, PW, TF = "lcr-impedance", "resonance", "ac-power", "transformers"
w50 = 2 * math.pi * 50


def near(a, b, tol=0.015): return abs(a - b) <= tol * abs(b)


def check():
    # easy
    assert near(311 / math.sqrt(2), 220)
    assert near(5 / math.sqrt(2), 3.54) and near(0.5 * 25 * 10, 125)
    assert near(w50 * 0.5, 157) and near(220 / 157, 1.4)
    assert near(230 * 50 / 500, 23)
    xc = 1 / (w50 * 20e-6)
    assert near(xc, 159) and near(220 / xc, 1.38) and near(2 * 220 / xc, 2.77)
    assert near(math.hypot(6, 12 - 4), 10) and near(math.degrees(math.atan(8 / 6)), 53.1)
    assert near(1 / math.sqrt(0.1 * 10e-6), 1000) and near(1000 / (2 * math.pi), 159)
    assert near(230 * math.sqrt(2), 325) and near(1150 / 230, 5) and near(5 * math.sqrt(2), 7.07) and near(230 / 5, 46)
    assert near(10 / 5, 2) and near(10 / 230, 0.0435)
    assert near(1 / (4 * math.pi ** 2 * (100e6) ** 2 * 2e-6), 1.27e-12)
    # average
    assert near(220 * 5 * 0.8, 880)
    assert near(1 / math.sqrt(4 * 25e-6), 100)
    assert near(math.hypot(60, 120 - 40), 100)
    assert near(math.hypot(40, 30), 50) and near(200 / 50, 4) and near(4 ** 2 * 40, 640)
    w0 = 1 / math.sqrt(0.2 * 50e-6)
    assert near(w0, 316) and near(w0 / (2 * math.pi), 50.3) and near(w0 * 0.2, 63.2)
    assert near(1800 / 2000, 0.9) and near(2000 / 230, 8.7)
    XL, XC = w50 * 0.1, 1 / (w50 * 50e-6)
    Z = math.hypot(20, XC - XL)
    assert near(XL, 31.4) and near(XC, 63.7) and near(Z, 38) and near(220 / Z, 5.8) and near(1 / (2 * math.pi * math.sqrt(0.1 * 50e-6)), 71.2)
    assert near(50e3 / (400 * 0.5), 250) and near(50e3 / (400 * 0.9), 139) and near((250 / 139) ** 2, 3.24)
    assert near(220 / 2, 110) and near(110 / w50, 0.35) and near(2 ** 2 * 110, 440)
    # difficult
    assert near(math.sqrt(0.5 * 4), 1.414)
    assert near(4 / 20, 0.2)
    w0 = 1 / math.sqrt(0.5 * 8e-6)
    assert near(w0, 500) and near(2 * w0 * 0.5, 500)
    assert near(600 / 25, 24) and near(24 / 44, 0.545)
    assert near(200 / math.sqrt(2), 141) and near((math.pi / 3) / 314, 3.33e-3)
    assert near(math.sqrt(50 ** 2 - 40 ** 2), 30) and near(30 / w50, 0.0955)
    assert near((1e6 / 20e3) ** 2 * 10, 25e3) and near((1e6 / 200e3) ** 2 * 10, 250)
    assert near(1 / (w50 ** 2 * 0.1), 1.01e-4)
    w0 = 1 / math.sqrt(0.2 * 20e-6)
    assert near(w0, 500) and near(w0 / (2 * math.pi), 79.6) and near(1 * w0 * 0.2, 100)
    assert near(230 / 4.6, 50) and near(math.sqrt(50 ** 2 - 30 ** 2) / w50, 0.127) and near(4.6 ** 2 * 30, 634.8)
    w0 = 1 / math.sqrt(0.1 * 100e-6)
    assert near(w0, 316.2) and near(w0 / (2 * math.pi), 50.3) and near(10 * w0 * 0.1, 316)
    assert near(1350 / 1500, 0.9)


check()

QS = [
    # ===================== EASY =====================
    M(RS, "rms", 1, "easy", "An AC voltage has a peak value of 311 V. Its rms value is about", [
        ("220 V", True, "311/√2."),
        ("311 V", False, "That's the peak."),
        ("440 V", False, "Divide by √2, don't multiply."),
        ("155 V", False, "Divide by √2, not 2."),
    ]),
    M(IN, "lag", 1, "easy", "In a purely inductive AC circuit, the current", [
        ("lags the voltage by π/2", True, "The back emf delays the current."),
        ("leads the voltage by π/2", False, "That's a capacitor."),
        ("is in phase with the voltage", False, "That's a resistor."),
        ("lags the voltage by π", False, "It's a quarter-cycle, π/2."),
    ]),
    M(TF, "principle", 1, "easy", "A transformer works on the principle of", [
        ("mutual induction", True, "Changing flux from the primary induces an emf in the secondary."),
        ("self-induction", False, "It's the coupling between two coils."),
        ("electrostatic induction", False, "It's magnetic induction."),
        ("the photoelectric effect", False, "It's electromagnetic induction."),
    ]),
    AR(CA, "ar-dc", "easy",
       "A capacitor allows AC to flow in a circuit but blocks DC.",
       "Capacitive reactance is infinite for DC and finite for AC.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(PW, "ar-inductor", "easy",
       "The average power consumed by a pure inductor in an AC circuit is zero.",
       "A pure inductor has a large resistance.", 2, [
        "R is false: a pure inductor has no resistance; the power is zero because φ = π/2.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    AR(TF, "ar-stepdown", "easy",
       "A step-down transformer increases the current in the secondary circuit.",
       "A transformer works only with alternating current.", 1, [
        "Both are true, but R doesn't explain A. A follows from V_pI_p = V_sI_s.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(RS, "power-e", 2, "easy",
      "An alternating current of peak value 5 A flows through a 10 Ω resistor. Find the rms current and the average power.",
      "The rms current is I = i_m/√2 = 5/√2 ≈ 3.54 A.\n"
      "The average power is I²R = (5²/2) × 10 = 125 W."),
    Q(IN, "react-e", 2, "easy",
      "A 0.5 H inductor of negligible resistance is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current.",
      "The reactance is X_L = 2πνL = 2π × 50 × 0.5 ≈ 157 Ω.\n"
      "The rms current is I = V/X_L = 220/157 ≈ 1.4 A."),
    Q(TF, "turns-e", 2, "easy",
      "A transformer has 500 turns in its primary and 50 in its secondary. The primary is connected to 230 V AC. Find the secondary voltage and state the type of transformer.",
      "V_s = V_p × N_s/N_p = 230 × 50/500 = 23 V.\n"
      "Since N_s < N_p, it is a step-down transformer."),
    Q(CA, "react-e", 3, "easy",
      "A 20 μF capacitor is connected to a 220 V, 50 Hz supply. Find its reactance and the rms current. What would the current be at 100 Hz?",
      "The reactance is X_C = 1/(2πνC) = 1/(2π × 50 × 20 × 10⁻⁶) ≈ 159 Ω.\n"
      "The rms current is I = V/X_C = 220/159 ≈ 1.4 A.\n"
      "At 100 Hz, X_C halves, so the current doubles to about 2.8 A."),
    Q(LZ, "z-e", 3, "easy",
      "A series circuit has R = 6 Ω, X_L = 12 Ω and X_C = 4 Ω on a 100 V rms supply. Find the impedance, the rms current, and whether the current leads or lags.",
      "The impedance is Z = √(R² + (X_L − X_C)²) = √(36 + 64) = 10 Ω.\n"
      "The rms current is I = V/Z = 100/10 = 10 A.\n"
      "Since X_L > X_C, the circuit is inductive and the current lags the voltage, by tan⁻¹(8/6) ≈ 53°."),
    Q(RE, "f0-e", 3, "easy",
      "A series circuit has L = 0.1 H, C = 10 μF and R = 10 Ω, on a 20 V rms supply of variable frequency. Find the resonant angular frequency, the resonant frequency and the current at resonance.",
      "ω₀ = 1/√(LC) = 1/√(0.1 × 10 × 10⁻⁶) = 1000 rad s⁻¹.\n"
      "The resonant frequency is ν₀ = ω₀/2π ≈ 159 Hz.\n"
      "At resonance Z = R, so I = V/R = 20/10 = 2 A."),
    CASE(RS, "mains-e", "easy",
         "Indian household mains supply is 230 V rms at 50 Hz. A 1150 W heater is plugged in.",
         [("The peak voltage of the supply is about", [
             ("325 V", True, "√2 × 230."),
             ("230 V", False, "That's the rms value."),
             ("163 V", False, "Multiply by √2."),
             ("460 V", False, "Multiply by √2, not 2."),
         ]),
          ("The rms current in the heater is", [
              ("5 A", True, "P/V = 1150/230."),
              ("7.1 A", False, "That's the peak current."),
              ("0.2 A", False, "Divide P by V."),
              ("3.5 A", False, "I = P/V."),
          ]),
          ("The resistance of the heater is", [
              ("46 Ω", True, "V/I = 230/5."),
              ("230 Ω", False, "Divide V by I."),
              ("5 Ω", False, "R = V/I."),
              ("1150 Ω", False, "R = V²/P = 46 Ω."),
          ]),
          ("The time for one complete cycle of the supply is", [
              ("20 ms", True, "1/50 s."),
              ("50 ms", False, "T = 1/ν."),
              ("10 ms", False, "That's half a cycle."),
              ("2 ms", False, "1/50 s = 20 ms."),
          ])]),
    CASE(TF, "charger-e", "easy",
         "A phone charger contains a transformer that takes 230 V AC and gives 5 V AC (which is then converted to DC). Its secondary has 100 turns. It delivers 10 W. Assume it is ideal.",
         [("The number of primary turns is", [
             ("4600", True, "N_p = N_s × V_p/V_s = 100 × 46."),
             ("2", False, "The primary has more turns for a step-down."),
             ("460", False, "230/5 = 46, times 100."),
             ("115 000", False, "N_p/N_s = V_p/V_s = 46."),
         ]),
          ("The secondary current is", [
              ("2 A", True, "P/V_s = 10/5."),
              ("0.043 A", False, "That's the primary current."),
              ("50 A", False, "I = P/V."),
              ("0.5 A", False, "10/5 = 2."),
          ]),
          ("The primary current is about", [
              ("0.043 A", True, "10/230."),
              ("2 A", False, "That's the secondary."),
              ("46 A", False, "The primary current is smaller."),
              ("0.43 A", False, "10/230 ≈ 0.043."),
          ]),
          ("If the charger were connected to a 230 V DC supply, its output would be", [
              ("zero (after the first moment)", True, "Steady DC gives no changing flux."),
              ("5 V DC", False, "Transformers need AC."),
              ("230 V", False, "No emf is induced with steady DC."),
              ("5 V AC", False, "There's no changing flux."),
          ])]),
    CASE(RE, "radio-e", "easy",
         "An FM radio's tuning circuit has a 2 μH inductor and a variable capacitor. Signals from many stations reach the antenna, but only the one at the circuit's resonant frequency produces a large current.",
         [("The radio selects a station by using", [
             ("resonance in an LC circuit", True, "Only the resonant frequency gives a large current."),
             ("a transformer", False, "Tuning uses resonance."),
             ("rectification", False, "That's converting AC to DC."),
             ("self-induction alone", False, "It needs both L and C."),
         ]),
          ("To tune to 100 MHz, the capacitance needed is about", [
              ("1.3 pF", True, "C = 1/(4π²ν²L)."),
              ("1.3 μF", False, "Check the powers of ten."),
              ("13 pF", False, "1/(39.5 × 10¹⁶ × 2 × 10⁻⁶) ≈ 1.27 × 10⁻¹²."),
              ("0.13 pF", False, "Check the arithmetic."),
          ]),
          ("To tune to a lower-frequency station, the capacitance should be", [
              ("increased", True, "ν₀ ∝ 1/√C."),
              ("decreased", False, "That raises ν₀."),
              ("kept the same", False, "ν₀ depends on C."),
              ("removed", False, "Then there's no resonance."),
          ]),
          ("At resonance, the impedance of the tuning circuit (in series) is", [
              ("smallest, equal to its resistance", True, "X_L = X_C."),
              ("largest", False, "The series impedance is smallest."),
              ("zero, always", False, "R remains."),
              ("equal to X_L + X_C", False, "They cancel."),
          ])]),
    Q(RS, "derive-e", 5, "easy",
      "An AC voltage v = v_m sin ωt is applied to a resistor R. Find the current and show that it is in phase with the voltage. Derive the average power and hence define the rms current.",
      "By the loop rule, v_m sin ωt = iR, so i = (v_m/R) sin ωt = i_m sin ωt.\n"
      "The current and voltage both vary as sin ωt, so they are in phase, reaching their peaks together.\n"
      "The instantaneous power is p = i²R = i_m²R sin²ωt, and since sin²ωt = ½(1 − cos 2ωt), its average over a cycle is ½i_m²R.\n"
      "The rms current I is the steady current giving the same average power: I²R = ½i_m²R, so I = i_m/√2.\n"
      "Similarly V = v_m/√2, and the average power is VI = I²R = V²/R."),
    Q(LZ, "derive-e", 5, "easy",
      "Using a phasor diagram, derive the impedance of a series LCR circuit and the phase angle between the current and the supply voltage.",
      "The same current, of peak i_m, flows through R, L and C; take its phasor as the reference.\n"
      "The voltage across R, i_mR, is in phase with the current; across L, i_mX_L, it leads by π/2; across C, i_mX_C, it lags by π/2.\n"
      "The L and C phasors are opposite, giving a net voltage i_m(X_C − X_L) at right angles to the R phasor.\n"
      "Adding as vectors, v_m² = i_m²[R² + (X_C − X_L)²], so i_m = v_m/Z with Z = √(R² + (X_C − X_L)²).\n"
      "The phase angle is given by tan φ = (X_C − X_L)/R; the current lags if X_L > X_C and leads if X_C > X_L."),
    Q(TF, "derive-e", 5, "easy",
      "Explain the working of a transformer. Derive the relations between the primary and secondary voltages and currents for an ideal transformer. Give two causes of energy loss.",
      "An alternating current in the primary coil produces an alternating flux in the soft iron core, which links the secondary coil and induces an alternating emf in it (mutual induction).\n"
      "In an ideal transformer, the same flux Φ links every turn, so ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt, giving V_s/V_p = N_s/N_p.\n"
      "With no losses, the input power equals the output power: V_pI_p = V_sI_s, so I_s/I_p = N_p/N_s.\n"
      "Eddy currents in the core waste energy as heat; they are reduced by laminating the core.\n"
      "The resistance of the windings causes I²R losses; flux leakage and hysteresis also waste energy."),

    # ===================== AVERAGE =====================
    M(CA, "double", 1, "average", "The frequency of the supply to a capacitor is doubled, keeping the voltage the same. The current", [
        ("doubles", True, "X_C = 1/ωC halves."),
        ("halves", False, "That's an inductor."),
        ("stays the same", False, "X_C depends on frequency."),
        ("quadruples", False, "I ∝ ω."),
    ]),
    M(PW, "resonance", 1, "average", "The power factor of a series LCR circuit at resonance is", [
        ("1", True, "Z = R, so cos φ = R/Z = 1."),
        ("0", False, "That's a pure L or C."),
        ("0.5", False, "At resonance, φ = 0."),
        ("1/√2", False, "φ = 0 at resonance."),
    ]),
    M(PH, "add", 1, "average", "Two alternating voltages of the same frequency, with peaks of 5 V and 12 V, are 90° out of phase. The peak of their sum is", [
        ("13 V", True, "√(5² + 12²)."),
        ("17 V", False, "That's if they're in phase."),
        ("7 V", False, "That's if they're opposite."),
        ("8.5 V", False, "Add the phasors as vectors."),
    ]),
    AR(RE, "ar-max", "average",
       "At resonance, the current in a series LCR circuit is at its maximum.",
       "At resonance, the impedance of the circuit is at its minimum, equal to R.", 0, [
        "Correct.",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(IN, "ar-lead", "average",
       "The reactance of an inductor increases with the frequency of the supply.",
       "The current in an inductor leads the voltage by π/2.", 2, [
        "R is false: in an inductor the current lags.",
        "R is false.",
        "Correct. A is true (X_L = ωL); R is false.",
        "A is true.",
    ]),
    AR(TF, "ar-both", "average",
       "An ideal transformer can increase both the voltage and the current.",
       "A transformer works equally well with DC.", 3, [
        "Both are false.",
        "Both are false.",
        "A is false: if V rises, I falls.",
        "Correct. Energy conservation forbids A, and DC gives no changing flux.",
    ]),
    Q(PW, "p-m", 2, "average",
      "A device draws 5 A rms from a 220 V supply at a power factor of 0.8. Find the average power it consumes.",
      "The average power is P = VI cos φ = 220 × 5 × 0.8.\n"
      "So the device consumes P = 880 W on average."),
    Q(RE, "w0-m", 2, "average",
      "Find the resonant angular frequency of a series circuit with L = 4 H and C = 25 μF. Does it depend on R?",
      "ω₀ = 1/√(LC) = 1/√(4 × 25 × 10⁻⁶) = 1/√(10⁻⁴) = 100 rad s⁻¹.\n"
      "It doesn't depend on R; R only affects the height and sharpness of the resonance peak."),
    Q(LZ, "volts-m", 2, "average",
      "In a series LCR circuit, the rms voltages across R, L and C are 60 V, 120 V and 40 V. Find the supply voltage.",
      "The voltages across L and C are opposite in phase, giving a net 120 − 40 = 80 V at right angles to V_R.\n"
      "So V = √(60² + 80²) = 100 V."),
    Q(PW, "rl-m", 3, "average",
      "A 40 Ω resistor and an inductor of reactance 30 Ω are in series on a 200 V rms supply. Find the impedance, the current, the power factor and the power.",
      "Z = √(40² + 30²) = 50 Ω, so the rms current is I = 200/50 = 4 A.\n"
      "The power factor is cos φ = R/Z = 40/50 = 0.8.\n"
      "The average power is VI cos φ = 200 × 4 × 0.8 = 640 W, the same as I²R = 16 × 40."),
    Q(IN, "equal-m", 3, "average",
      "At what frequency are the reactances of a 0.2 H inductor and a 50 μF capacitor equal? What is that reactance?",
      "X_L = X_C when ωL = 1/ωC, so ω = 1/√(LC) = 1/√(0.2 × 50 × 10⁻⁶) ≈ 316 rad s⁻¹.\n"
      "The frequency is ω/2π ≈ 50 Hz.\n"
      "The reactance of each is ωL ≈ 316 × 0.2 ≈ 63 Ω."),
    Q(TF, "eff-m", 3, "average",
      "A transformer takes 2000 W from a 230 V supply and delivers 9 A at 200 V. Find the primary current, the output power and the efficiency.",
      "The primary current is I_p = P/V_p = 2000/230 ≈ 8.7 A.\n"
      "The output power is V_sI_s = 200 × 9 = 1800 W.\n"
      "The efficiency is 1800/2000 = 0.9, or 90 %."),
    CASE(LZ, "circuit-m", "average",
         "A 20 Ω resistor, a 0.1 H inductor and a 50 μF capacitor are connected in series to a 220 V rms, 50 Hz supply.",
         [("The inductive and capacitive reactances are about", [
             ("31 Ω and 64 Ω", True, "2π × 50 × 0.1 and 1/(2π × 50 × 50 × 10⁻⁶)."),
             ("64 Ω and 31 Ω", False, "Check which is which."),
             ("5 Ω and 0.0025 Ω", False, "Multiply by 2πν."),
             ("31 Ω and 31 Ω", False, "Work out X_C separately."),
         ]),
          ("The impedance is about", [
              ("38 Ω", True, "√(20² + 32²)."),
              ("115 Ω", False, "Don't add them arithmetically."),
              ("20 Ω", False, "That's only at resonance."),
              ("52 Ω", False, "Subtract X_L from X_C first."),
          ]),
          ("The current", [
              ("is about 5.8 A and leads the voltage", True, "X_C > X_L: capacitive."),
              ("is about 5.8 A and lags the voltage", False, "X_C > X_L, so the current leads."),
              ("is 11 A and in phase", False, "That's at resonance."),
              ("is zero", False, "Current flows."),
          ]),
          ("The resonant frequency of this circuit is about", [
              ("71 Hz", True, "1/(2π√(LC))."),
              ("50 Hz", False, "That's the supply frequency."),
              ("447 Hz", False, "That's ω₀ in rad s⁻¹."),
              ("159 Hz", False, "Use L = 0.1 H and C = 50 μF."),
          ])]),
    CASE(PW, "factory-m", "average",
         "A factory takes 50 kW from a 400 V supply. With its present machines, the power factor is 0.5. Adding capacitors could raise it to 0.9.",
         [("At a power factor of 0.5, the current drawn is", [
             ("250 A", True, "P/(V cos φ) = 50 000/200."),
             ("125 A", False, "Divide by V cos φ."),
             ("100 A", False, "I = P/(V cos φ)."),
             ("500 A", False, "Check: 400 × 0.5 = 200."),
         ]),
          ("At a power factor of 0.9, the current drawn is about", [
              ("139 A", True, "50 000/360."),
              ("250 A", False, "The current falls."),
              ("125 A", False, "P/(V cos φ) = 50 000/360."),
              ("225 A", False, "Divide by 0.9."),
          ]),
          ("The I²R losses in the supply cables fall by a factor of about", [
              ("3.2", True, "(250/139)²."),
              ("1.8", False, "Losses go as I²."),
              ("0.9", False, "They fall, by (250/139)²."),
              ("10", False, "(1.8)² ≈ 3.2."),
          ]),
          ("The extra current at a low power factor is", [
              ("largely wattless: it delivers no average power but still heats the cables", True, "It's out of phase with the voltage."),
              ("used by the machines to do more work", False, "The useful power is still 50 kW."),
              ("stored permanently in the machines", False, "Energy flows back and forth."),
              ("only present at start-up", False, "It flows all the time."),
          ])]),
    CASE(IN, "limit-m", "average",
         "An engineer wants to reduce the current from a 220 V, 50 Hz supply to 2 A rms. Option A: a resistor in series. Option B: a pure inductor in series. (Ignore the load's own resistance.)",
         [("The resistor needed is", [
             ("110 Ω", True, "220/2."),
             ("440 Ω", False, "R = V/I."),
             ("55 Ω", False, "220/2 = 110."),
             ("0.35 Ω", False, "That's close to L in henry."),
         ]),
          ("The inductance needed is about", [
              ("0.35 H", True, "X_L = 110 Ω, L = 110/314."),
              ("110 H", False, "That's X_L in ohms; divide by ω."),
              ("35 H", False, "L = X_L/ω."),
              ("0.035 H", False, "110/314 ≈ 0.35."),
          ]),
          ("The power wasted in the resistor is", [
              ("440 W", True, "I²R = 4 × 110."),
              ("220 W", False, "I²R = 4 × 110."),
              ("zero", False, "A resistor dissipates power."),
              ("110 W", False, "Square the current."),
          ]),
          ("The power wasted in the pure inductor is", [
              ("zero, which is why inductors are preferred for limiting AC", True, "cos φ = 0."),
              ("440 W", False, "A pure inductor dissipates no power."),
              ("220 W", False, "Average power is zero."),
              ("it depends on L", False, "It's zero for any pure inductor."),
          ])]),
    Q(IN, "compare-m", 5, "average",
      "Derive the phase relation between current and voltage for (a) a pure inductor, (b) a pure capacitor, connected to v = v_m sin ωt. Give the reactance of each and how it varies with frequency.",
      "(a) For an inductor, L di/dt = v_m sin ωt, so i = −(v_m/ωL) cos ωt = i_m sin(ωt − π/2): the current lags the voltage by π/2.\n"
      "Its reactance is X_L = ωL, which increases in proportion to the frequency and is zero for DC.\n"
      "(b) For a capacitor, q = Cv_m sin ωt, so i = dq/dt = ωCv_m cos ωt = i_m sin(ωt + π/2): the current leads the voltage by π/2.\n"
      "Its reactance is X_C = 1/ωC, which decreases as the frequency rises and is infinite for DC.\n"
      "In both cases the average power over a cycle is zero, since the phase difference is π/2."),
    Q(RE, "full-m", 5, "average",
      "What is resonance in a series LCR circuit? Derive the resonant frequency and explain how the resistance affects the resonance curve. Find the resonant frequency for L = 0.25 H and C = 10 μF.",
      "As the frequency rises, X_L = ωL increases and X_C = 1/ωC decreases; resonance occurs when they are equal, so the impedance Z = R is smallest and the current largest.\n"
      "From ω₀L = 1/ω₀C, ω₀ = 1/√(LC) and ν₀ = 1/(2π√(LC)).\n"
      "The resonant frequency doesn't depend on R, but a smaller R gives a larger peak current (V/R) and a sharper peak.\n"
      "For L = 0.25 H and C = 10 μF, ω₀ = 1/√(2.5 × 10⁻⁶) ≈ 632 rad s⁻¹.\n"
      "So ν₀ ≈ 632/2π ≈ 101 Hz."),
    Q(PW, "full-m", 5, "average",
      "Derive the expression for the average power in an AC circuit. Define the power factor and find its value for (a) a pure resistor, (b) a pure capacitor, (c) an LCR circuit at resonance. What is a wattless current?",
      "With v = v_m sin ωt and i = i_m sin(ωt + φ), the power is p = vi = ½v_mi_m[cos φ − cos(2ωt + φ)].\n"
      "The second term averages to zero, so the average power is ½v_mi_m cos φ = VI cos φ, where cos φ is the power factor (R/Z in a series LCR circuit).\n"
      "(a) For a pure resistor φ = 0, so cos φ = 1; (b) for a pure capacitor φ = π/2, so cos φ = 0.\n"
      "(c) At resonance Z = R, so cos φ = 1 and the power is maximum.\n"
      "A wattless current flows in a circuit whose power factor is zero: it consumes no average power."),

    # ===================== DIFFICULT =====================
    M(RS, "square", 1, "difficult", "A current is 2 A for the first half of each cycle and zero for the second half. Its rms value is", [
        ("√2 A ≈ 1.41 A", True, "Mean of i² = 2, so rms = √2."),
        ("1 A", False, "That's the average; rms uses i²."),
        ("2 A", False, "It's zero half the time."),
        ("0.71 A", False, "Mean of i² is 4/2 = 2."),
    ]),
    M(LZ, "vl", 1, "difficult", "A series LCR circuit is at resonance, with X_L = 3R. The rms voltage across the inductor, compared with the supply voltage V, is", [
        ("3V", True, "I = V/R, so V_L = IX_L = 3V."),
        ("V", False, "V_L can exceed V."),
        ("V/3", False, "V_L = (V/R) × 3R."),
        ("zero", False, "V_L and V_C cancel each other, but each is large."),
    ]),
    M(TF, "current", 1, "difficult", "An ideal transformer has turns ratio N_p : N_s = 1 : 20. If the primary current is 4 A, the secondary current is", [
        ("0.2 A", True, "I_s = I_p N_p/N_s."),
        ("80 A", False, "Step-up: current goes down."),
        ("4 A", False, "Currents are in the inverse turns ratio."),
        ("5 A", False, "4/20 = 0.2."),
    ]),
    AR(PW, "ar-losses", "difficult",
       "A low power factor increases the energy wasted in transmission lines.",
       "For the same power delivered, a lower power factor needs a larger current.", 0, [
        "Correct. Line losses go as I².",
        "R explains A.",
        "R is true.",
        "Both are true.",
    ]),
    AR(RE, "ar-tuning", "difficult",
       "Radio receivers select stations using resonance.",
       "The resonant frequency of an LCR circuit doesn't depend on its resistance.", 1, [
        "Both are true, but R doesn't explain A. Tuning works because only the resonant frequency gives a large current.",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(CA, "ar-through", "difficult",
       "The current through a capacitor connected to an AC source leads the voltage across it.",
       "Charge flows through the dielectric of the capacitor.", 2, [
        "R is false: no charge crosses the dielectric; the plates charge and discharge.",
        "R is false.",
        "Correct. A is true; R is false.",
        "A is true.",
    ]),
    Q(RE, "vl-d", 2, "difficult",
      "A series circuit with L = 0.5 H, C = 8 μF and R = 25 Ω is connected to a 50 V rms supply at its resonant frequency. Find the current and the voltage across the inductor.",
      "ω₀ = 1/√(LC) = 1/√(4 × 10⁻⁶) = 500 rad s⁻¹, and at resonance I = V/R = 50/25 = 2 A.\n"
      "V_L = Iω₀L = 2 × 500 × 0.5 = 500 V, ten times the supply voltage."),
    Q(PW, "find-pf-d", 2, "difficult",
      "A circuit draws 5 A rms from a 220 V supply and consumes 600 W. Find its resistance and its power factor.",
      "The power is dissipated only in R: I²R = 600, so R = 600/25 = 24 Ω.\n"
      "The impedance is Z = 220/5 = 44 Ω, so cos φ = R/Z = 24/44 ≈ 0.55."),
    Q(RS, "instant-d", 2, "difficult",
      "A voltage is v = 200 sin(314t + π/6) volts. Find its rms value, and the first time after t = 0 at which it reaches its peak.",
      "The rms value is 200/√2 ≈ 141 V.\n"
      "It peaks when 314t + π/6 = π/2, so t = (π/3)/314 ≈ 3.3 × 10⁻³ s."),
    Q(LZ, "unknown-d", 3, "difficult",
      "A 40 Ω resistor in series with an unknown pure reactance draws 2 A rms from a 100 V, 50 Hz supply. Find the reactance. If it is an inductor, find L.",
      "The impedance is Z = V/I = 100/2 = 50 Ω.\n"
      "So the reactance is X = √(Z² − R²) = √(2500 − 1600) = 30 Ω.\n"
      "If it is an inductor, L = X/ω = 30/(2π × 50) ≈ 0.095 H."),
    Q(TF, "grid-d", 3, "difficult",
      "A station sends 1 MW through lines of total resistance 10 Ω. Compare the power lost when it is sent at 20 kV and when a transformer first steps it up to 200 kV.",
      "At 20 kV, the current is 10⁶/(2 × 10⁴) = 50 A, so the loss is I²R = 2500 × 10 = 25 kW.\n"
      "At 200 kV, the current is 5 A, so the loss is 25 × 10 = 250 W.\n"
      "Stepping up the voltage 10 times cuts the current 10 times and the loss 100 times, which is why transformers are used in power transmission."),
    Q(RE, "find-c-d", 3, "difficult",
      "A 0.1 H inductor and a resistor are connected in series to a 50 Hz supply. What capacitance must be added in series to make the current a maximum? What is the power factor then?",
      "The current is maximum at resonance, when ω²LC = 1.\n"
      "So C = 1/(ω²L) = 1/((2π × 50)² × 0.1) ≈ 1.0 × 10⁻⁴ F, about 100 μF.\n"
      "At resonance Z = R, so the power factor is 1."),
    CASE(RE, "experiment-d", "difficult",
         "In an experiment, a 10 Ω resistor, a 0.2 H inductor and a 20 μF capacitor are connected in series to a 10 V rms supply whose frequency can be varied.",
         [("The resonant frequency is about", [
             ("80 Hz", True, "ω₀ = 500 rad s⁻¹; ν₀ = 500/2π."),
             ("500 Hz", False, "That's ω₀ in rad s⁻¹."),
             ("50 Hz", False, "1/(2π√(4 × 10⁻⁶))."),
             ("3140 Hz", False, "Divide ω₀ by 2π."),
         ]),
          ("The current at resonance is", [
              ("1 A", True, "V/R."),
              ("0.1 A", False, "Z = R = 10 Ω."),
              ("10 A", False, "10 V/10 Ω."),
              ("0.5 A", False, "At resonance Z = R."),
          ]),
          ("The voltage across the inductor at resonance is", [
              ("100 V", True, "Iω₀L = 1 × 500 × 0.2."),
              ("10 V", False, "V_L can be far larger than the supply."),
              ("0 V", False, "V_L and V_C cancel, but each is large."),
              ("50 V", False, "500 × 0.2 = 100 Ω."),
          ]),
          ("The power consumed at resonance is", [
              ("10 W", True, "I²R = 1 × 10, with cos φ = 1."),
              ("100 W", False, "P = I²R."),
              ("zero", False, "Power is dissipated in R."),
              ("1000 W", False, "Only R dissipates power."),
          ])]),
    CASE(TF, "losses-d", "difficult",
         "A transformer takes 1500 W from the mains and delivers 1350 W to its load. Its designer considers several improvements.",
         [("Its efficiency is", [
             ("90 %", True, "1350/1500."),
             ("111 %", False, "Output divided by input."),
             ("10 %", False, "That's the fraction lost."),
             ("150 %", False, "Efficiency can't exceed 100 %."),
         ]),
          ("Making the core from thin insulated sheets (laminations) reduces", [
              ("eddy-current losses", True, "The sheets break up the eddy-current paths."),
              ("flux leakage", False, "That's reduced by winding the coils together."),
              ("winding resistance", False, "That needs thicker wire."),
              ("the turns ratio", False, "It's about losses, not ratio."),
          ]),
          ("Using a core material that is easy to magnetise and demagnetise reduces", [
              ("hysteresis loss", True, "Less energy is lost each time the magnetisation reverses."),
              ("eddy currents", False, "That's lamination."),
              ("copper loss", False, "That's winding resistance."),
              ("the output voltage", False, "It's about losses."),
          ]),
          ("Using thicker copper wire for the windings reduces", [
              ("I²R losses in the windings", True, "Lower resistance."),
              ("hysteresis loss", False, "That's the core."),
              ("eddy currents in the core", False, "That's lamination."),
              ("the frequency", False, "Frequency is set by the supply."),
          ])]),
    CASE(PW, "coil-d", "difficult",
         "A coil with resistance 30 Ω and some inductance is connected to a 230 V, 50 Hz supply and draws 4.6 A rms.",
         [("The impedance of the coil is", [
             ("50 Ω", True, "V/I = 230/4.6."),
             ("30 Ω", False, "That's only the resistance."),
             ("40 Ω", False, "That's the reactance."),
             ("1058 Ω", False, "Divide V by I."),
         ]),
          ("Its inductance is about", [
              ("0.13 H", True, "X_L = √(50² − 30²) = 40 Ω; L = 40/314."),
              ("0.16 H", False, "Use X_L = 40 Ω, not Z."),
              ("40 H", False, "That's X_L in ohms; divide by ω."),
              ("0.096 H", False, "X_L = 40 Ω."),
          ]),
          ("Its power factor is", [
              ("0.6", True, "R/Z = 30/50."),
              ("0.8", False, "That's X_L/Z."),
              ("1", False, "It isn't purely resistive."),
              ("0.75", False, "R/Z = 0.6."),
          ]),
          ("The average power it consumes is about", [
              ("635 W", True, "VI cos φ = 230 × 4.6 × 0.6 = I²R."),
              ("1058 W", False, "Include the power factor."),
              ("846 W", False, "cos φ = 0.6."),
              ("zero", False, "The resistance dissipates power."),
          ])]),
    Q(LZ, "full-d", 5, "difficult",
      "A 10 Ω resistor, a 0.1 H inductor and a 100 μF capacitor are in series with a 100 V rms supply of variable frequency. Find the resonant frequency, the current and power at resonance, and the voltage across the inductor then. Explain why this voltage can exceed the supply voltage.",
      "The resonant angular frequency is ω₀ = 1/√(LC) = 1/√(0.1 × 10⁻⁴) ≈ 316 rad s⁻¹, so ν₀ ≈ 50 Hz.\n"
      "At resonance Z = R = 10 Ω, so the rms current is I = 100/10 = 10 A.\n"
      "The power is I²R = 100 × 10 = 1000 W, with a power factor of 1.\n"
      "The voltage across the inductor is Iω₀L = 10 × 316 × 0.1 ≈ 316 V, and the voltage across C is the same.\n"
      "These two voltages are exactly opposite in phase and cancel, so the supply only has to provide the 100 V across R."),
    Q(TF, "full-d", 5, "difficult",
      "Derive the voltage and current ratios of an ideal transformer. A transformer steps 230 V up to 4600 V and has 100 primary turns. Find the secondary turns, and the primary current if the secondary supplies 0.5 A, assuming an efficiency of 100 %. Why are real transformers less efficient?",
      "In an ideal transformer, the same changing flux Φ links every turn of both coils, so ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt, and V_s/V_p = N_s/N_p.\n"
      "With no losses, V_pI_p = V_sI_s, so I_s/I_p = N_p/N_s.\n"
      "Here N_s = 100 × 4600/230 = 2000 turns.\n"
      "The primary current is I_p = I_sV_s/V_p = 0.5 × 4600/230 = 10 A.\n"
      "Real transformers lose energy through flux leakage, resistance of the windings, eddy currents in the core and hysteresis."),
    Q(PW, "coil-full-d", 5, "difficult",
      "Show that the average power in an AC circuit is VI cos φ. A coil of resistance 30 Ω draws 4.6 A from a 230 V, 50 Hz supply: find its inductance, power factor and average power, and show that the power equals I²R.",
      "With v = v_m sin ωt and i = i_m sin(ωt + φ), p = ½v_mi_m[cos φ − cos(2ωt + φ)], and the second term averages to zero, so P = ½v_mi_m cos φ = VI cos φ.\n"
      "For the coil, Z = 230/4.6 = 50 Ω, so X_L = √(50² − 30²) = 40 Ω and L = 40/(2π × 50) ≈ 0.13 H.\n"
      "The power factor is cos φ = R/Z = 30/50 = 0.6.\n"
      "The average power is VI cos φ = 230 × 4.6 × 0.6 ≈ 635 W.\n"
      "This equals I²R = 4.6² × 30 ≈ 635 W, since the inductance itself consumes no average power."),
]

from figs12p import apply
apply("alternating-current", QS)
build("physics-12", "alternating-current", QS)
