import type { Topic } from "../../schema";
import { ar } from "../shared";

export const galvanometer: Topic = {
  id: "galvanometer",
  title: "The moving coil galvanometer",
  summary: "A coil that turns in a magnetic field until a spring stops it: the deflection measures the current. Add one resistor and it becomes an ammeter or a voltmeter.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A galvanometer gives full-scale deflection for just 5 mA. You want to measure currents up to 5 A with it."],
      question: {
        kind: "mcq",
        id: "galvanometer.shunt",
        question: "What do you add?",
        options: [
          {
            text: "A very small resistance in parallel, so most of the current bypasses the coil",
            correct: true,
            feedback: "Yes. This shunt turns it into an ammeter.",
          },
          { text: "A large resistance in series", feedback: "That makes a voltmeter." },
          { text: "A stronger spring", feedback: "The usual way is a shunt resistor." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A moving coil galvanometer has a coil of N turns, free to rotate, between the curved poles of a permanent magnet, with a soft iron cylinder inside the coil.",
        "The curved poles and the iron core make the field **radial**: whichever way the coil turns, its plane stays parallel to the field. So the torque is always the maximum value, NIAB.",
        "A spring provides a restoring torque kφ, proportional to the angle of twist φ. The coil stops when the two balance.",
      ],
    },
    {
      type: "derivation",
      title: "Deflection and sensitivity",
      steps: [
        "At equilibrium: $NIAB = k\\phi$, so $\\phi = \\left(\\frac{NAB}{k}\\right)I$. The deflection is proportional to the current, giving a linear scale.",
        "**Current sensitivity** is the deflection per unit current: $\\frac{\\phi}{I} = \\frac{NAB}{k}$.",
        "**Voltage sensitivity** is the deflection per unit voltage across it. With coil resistance R, $I = V/R$, so $\\frac{\\phi}{V} = \\frac{NAB}{kR}$.",
        "Doubling N doubles the current sensitivity, but also doubles R, so the voltage sensitivity is unchanged.",
      ],
      result: "\\phi = \\frac{NAB}{k}I",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "galvanometer.radial",
        question: "Why is the field made radial?",
        options: [
          {
            text: "So the torque is NIAB at every angle, making the deflection proportional to the current",
            correct: true,
            feedback: "Yes. In a uniform field, the torque would depend on sin θ and the scale would be uneven.",
          },
          { text: "To make the field stronger", feedback: "The iron core helps, but the key point is the constant angle." },
          { text: "To stop the coil from turning", feedback: "The spring does that." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Conversion to an ammeter and a voltmeter",
      steps: [
        "Let the galvanometer have resistance G and give full-scale deflection at $I_g$.",
        "**Ammeter** (range I): connect a small shunt $r_s$ in parallel. The voltage across both is equal: $I_gG = (I - I_g)r_s$, so $r_s = \\frac{I_gG}{I - I_g}$. Its total resistance is very small, as an ammeter's should be.",
        "**Voltmeter** (range V): connect a large resistance R in series. At full scale, $V = I_g(G + R)$, so $R = \\frac{V}{I_g} - G$. Its total resistance is very large, so it draws little current.",
      ],
      result: "r_s = \\frac{I_gG}{I - I_g},\\quad R = \\frac{V}{I_g} - G",
    },
    {
      type: "trap",
      messages: ["A student uses a galvanometer directly as an ammeter in a circuit."],
      question: {
        kind: "mcq",
        id: "galvanometer.direct",
        question: "What's the problem?",
        options: [
          {
            text: "It's very sensitive and would be damaged by ordinary currents; its resistance also changes the current being measured",
            correct: true,
            feedback: "Yes. A shunt protects it and keeps the total resistance low.",
          },
          { text: "None: a galvanometer is an ammeter", feedback: "It's too sensitive for most currents." },
          { text: "It only works in AC circuits", feedback: "It's for DC; the issue is its sensitivity." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A galvanometer of resistance 50 Ω gives full-scale deflection at 5 mA. Convert it into (a) an ammeter of range 0–5 A, (b) a voltmeter of range 0–10 V.",
      steps: [
        "(a) $r_s = \\frac{I_gG}{I - I_g} = \\frac{5 \\times 10^{-3} \\times 50}{5 - 0.005}$ $\\approx 0.05$ Ω in parallel.",
        "(b) $R = \\frac{V}{I_g} - G = \\frac{10}{5 \\times 10^{-3}} - 50$ $= 1950$ Ω in series.",
      ],
      answer: "A 0.05 Ω shunt in parallel; a 1950 Ω resistor in series.",
    },
    {
      type: "explain-it",
      id: "galvanometer.explain",
      prompt: "Explain the working of a moving coil galvanometer, and why it is given a radial magnetic field.",
      modelAnswer:
        "A coil of N turns and area A, free to rotate, carries the current I in the field B between the curved poles of a permanent magnet. The current produces a torque NIAB on the coil, which turns it against a spring that produces a restoring torque kφ. The coil comes to rest when NIAB = kφ, so the deflection φ = (NAB/k)I is proportional to the current. The curved pole pieces and soft iron core make the field radial, so the plane of the coil is always parallel to the field and the torque is NIAB at every angle. This makes the deflection proportional to I, giving a linear scale.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "galvanometer.exam-sens",
          question: "Define the current sensitivity of a galvanometer.",
          modelAnswer: "The deflection per unit current, φ/I = NAB/k.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "galvanometer.exam-ar-turns",
          question:
            "**Assertion (A):** Doubling the number of turns of a galvanometer coil doubles its current sensitivity.\n**Reason (R):** Doubling the number of turns doubles the voltage sensitivity of the galvanometer.",
          options: ar(2, [
            "R is false: the resistance doubles too, so the voltage sensitivity is unchanged.",
            "R is false.",
            "Correct. A is true; R is false (voltage sensitivity NAB/kR is unchanged).",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "galvanometer.exam-voltmeter",
          question: "A galvanometer of resistance 20 Ω gives full-scale deflection at 2 mA. What resistance must be connected, and how, to make a voltmeter of range 0–5 V?",
          modelAnswer: "R = V/I_g − G = 5/(2 × 10⁻³) − 20 = 2480 Ω.\nIt must be connected in series with the galvanometer.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "galvanometer.exam-ideal",
          question: "An ideal ammeter and an ideal voltmeter would have resistances of:",
          options: [
            { text: "zero and infinity", correct: true, feedback: "Yes. The ammeter shouldn't reduce the current; the voltmeter shouldn't draw any." },
            { text: "infinity and zero", feedback: "It's the other way round." },
            { text: "both zero", feedback: "A zero-resistance voltmeter would short the component." },
            { text: "both infinity", feedback: "An infinite-resistance ammeter would stop the current." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\phi = \\frac{NAB}{k}I", note: "Deflection." },
        { tex: "\\frac{\\phi}{I} = \\frac{NAB}{k},\\ \\frac{\\phi}{V} = \\frac{NAB}{kR}", note: "Current and voltage sensitivity." },
        { tex: "r_s = \\frac{I_gG}{I - I_g}", note: "Shunt for an ammeter (parallel)." },
        { tex: "R = \\frac{V}{I_g} - G", note: "Series resistance for a voltmeter." },
      ],
      points: [
        "Radial field: torque NIAB at all angles, linear scale.",
        "More turns: more current sensitivity, same voltage sensitivity.",
        "Ammeter: low resistance, in series. Voltmeter: high resistance, in parallel.",
      ],
      mistakes: ["The shunt goes in parallel; the voltmeter resistor goes in series."],
      examTips: ["Ideal ammeter: R = 0; ideal voltmeter: R = ∞."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "galvanometer.p-ar-shunt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A galvanometer is converted into an ammeter by connecting a low resistance in parallel with it.\n**Reason (R):** Most of the current then flows through the low resistance, so only a small current passes through the coil.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "galvanometer.p-voltmeter-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A galvanometer of resistance 100 Ω gives full-scale deflection at 1 mA. How can it be made into a voltmeter of range 0–3 V?",
      "modelAnswer": "The series resistance needed is R = V/I_g − G = 3/(1 × 10⁻³) − 100 = 2900 Ω.\nA 2900 Ω resistor must be connected in series with the galvanometer."
    },
    {
      "id": "galvanometer.p-meter-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A moving coil galvanometer has a coil resistance of 40 Ω and gives full-scale deflection for a current of 2 mA. Its coil turns in a radial magnetic field.",
      "parts": [
        {
          "kind": "mcq",
          "id": "galvanometer.p-meter-e-1",
          "question": "The radial field ensures that",
          "options": [
            {
              "text": "the deflection is proportional to I²",
              "feedback": "It's proportional to I."
            },
            {
              "text": "no current flows through the coil",
              "feedback": "The current produces the torque."
            },
            {
              "text": "the coil doesn't need a spring",
              "feedback": "The spring gives the restoring torque."
            },
            {
              "text": "the torque on the coil is NIAB at every angle, so the scale is linear",
              "correct": true,
              "feedback": "The plane of the coil stays parallel to B."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-meter-e-2",
          "question": "To make an ammeter of range 0–2 A, connect",
          "options": [
            {
              "text": "about 40 Ω in parallel",
              "feedback": "The shunt must be much smaller."
            },
            {
              "text": "about 0.04 Ω in parallel",
              "correct": true,
              "feedback": "r = I_gG/(I − I_g) = 0.08/1.998."
            },
            {
              "text": "about 960 Ω in series",
              "feedback": "That's for a voltmeter."
            },
            {
              "text": "about 0.04 Ω in series",
              "feedback": "A shunt goes in parallel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-meter-e-3",
          "question": "To make a voltmeter of range 0–10 V, connect",
          "options": [
            {
              "text": "4960 Ω in parallel",
              "feedback": "It must be in series."
            },
            {
              "text": "40 Ω in series",
              "feedback": "That's G itself."
            },
            {
              "text": "4960 Ω in series",
              "correct": true,
              "feedback": "V/I_g − G = 5000 − 40."
            },
            {
              "text": "5000 Ω in parallel",
              "feedback": "The resistor goes in series."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-meter-e-4",
          "question": "The ammeter made this way is connected in a circuit",
          "options": [
            {
              "text": "in parallel with the component",
              "feedback": "That's how a voltmeter is connected."
            },
            {
              "text": "across the cell",
              "feedback": "A low-resistance meter across a cell would short it."
            },
            {
              "text": "in series with the component",
              "correct": true,
              "feedback": "It must carry the same current."
            },
            {
              "text": "in either way",
              "feedback": "An ammeter goes in series."
            }
          ]
        }
      ]
    },
    {
      "id": "galvanometer.p-sens-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A galvanometer coil has 100 turns of area 4 cm² in a radial field of 0.25 T. The spring constant is 2 × 10⁻⁶ N m rad⁻¹ and the coil resistance is 50 Ω. Find its current sensitivity, the deflection for 0.1 mA, and its voltage sensitivity.",
      "modelAnswer": "The current sensitivity is NAB/k = 100 × 4 × 10⁻⁴ × 0.25/(2 × 10⁻⁶) = 5000 rad A⁻¹.\nFor 0.1 mA, the deflection is 5000 × 10⁻⁴ = 0.5 rad (about 29°).\nThe voltage sensitivity is (NAB/k)/R = 5000/50 = 100 rad V⁻¹."
    },
    {
      "id": "galvanometer.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the principle and working of a moving coil galvanometer. Why is the field radial? A galvanometer of resistance 30 Ω gives full-scale deflection at 1 mA: how can it be converted into an ammeter of range 0–1 A?",
      "modelAnswer": "Principle: a current-carrying coil in a magnetic field experiences a torque, which here is balanced by the restoring torque of a spring.\nThe coil of N turns and area A carries current I in field B, so the torque NIAB turns it until the spring torque kφ balances it, giving φ = (NAB/k)I.\nThe field is made radial by curved pole pieces and a soft iron core, so the plane of the coil is always along B and the torque is NIAB at every angle, giving a linear scale.\nTo convert it into an ammeter, a small shunt is connected in parallel: r_s = I_gG/(I − I_g) = 10⁻³ × 30/(1 − 0.001).\nSo r_s ≈ 0.03 Ω, connected in parallel with the galvanometer."
    },
    {
      "id": "galvanometer.p-range-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A galvanometer of resistance 100 Ω gives full-scale deflection at 1 mA. A 0.1 Ω shunt is connected across it. What is the range of the ammeter formed?",
      "modelAnswer": "The voltage across both is the same at full scale: I_gG = (I − I_g)S, so I = I_g(1 + G/S).\nI = 10⁻³ × (1 + 100/0.1) = 10⁻³ × 1001 ≈ 1.0 A."
    },
    {
      "id": "galvanometer.p-multimeter-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A multimeter uses one galvanometer of resistance 25 Ω, which gives full-scale deflection at 4 mA. A switch connects either a shunt (for current ranges) or a series resistor (for voltage ranges).",
      "parts": [
        {
          "kind": "mcq",
          "id": "galvanometer.p-multimeter-d-1",
          "question": "For the 0–1 A current range, the shunt is about",
          "options": [
            {
              "text": "1 Ω",
              "feedback": "Check the arithmetic: 0.1/0.996."
            },
            {
              "text": "0.1 Ω",
              "correct": true,
              "feedback": "4 × 10⁻³ × 25/0.996."
            },
            {
              "text": "250 Ω",
              "feedback": "A shunt is small."
            },
            {
              "text": "0.01 Ω",
              "feedback": "I_gG/(I − I_g) ≈ 0.1 Ω."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-multimeter-d-2",
          "question": "For the 0–20 V range, the series resistor is",
          "options": [
            {
              "text": "5000 Ω",
              "feedback": "Subtract G."
            },
            {
              "text": "4975 Ω",
              "correct": true,
              "feedback": "20/0.004 − 25."
            },
            {
              "text": "80 Ω",
              "feedback": "V/I_g = 5000 Ω."
            },
            {
              "text": "5025 Ω",
              "feedback": "Subtract G, don't add it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-multimeter-d-3",
          "question": "The resistance of the meter on the 0–20 V range is",
          "options": [
            {
              "text": "0.1 Ω",
              "feedback": "That's the ammeter range."
            },
            {
              "text": "4975 Ω",
              "feedback": "Include G."
            },
            {
              "text": "5000 Ω",
              "correct": true,
              "feedback": "G + R."
            },
            {
              "text": "25 Ω",
              "feedback": "Add the series resistor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanometer.p-multimeter-d-4",
          "question": "A student accidentally connects the meter on its 0–1 A range across a 6 V battery. The likely result is",
          "options": [
            {
              "text": "a reading of 1 A exactly",
              "feedback": "The current would be far above 1 A."
            },
            {
              "text": "no current",
              "feedback": "Its resistance is tiny, so a huge current flows."
            },
            {
              "text": "a very large current that could damage the meter or the battery",
              "correct": true,
              "feedback": "The ammeter's resistance is only about 0.1 Ω."
            },
            {
              "text": "a reading of 6 V",
              "feedback": "It's set as an ammeter."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
