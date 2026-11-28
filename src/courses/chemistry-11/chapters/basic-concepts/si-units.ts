import type { Topic } from "../../schema";
import { ar } from "../shared";

export const siUnits: Topic = {
  id: "si-units",
  title: "SI units and unit conversion",
  summary: "A $125 million spacecraft was lost because two teams used different units. Here's how scientists avoid that.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "In 1999, NASA's Mars Climate Orbiter flew too close to Mars and was destroyed.",
        "One engineering team had given thruster data in pound-force seconds; the navigation software expected newton seconds.",
      ],
      question: {
        kind: "mcq",
        id: "si-units.mars",
        question: "What was the real problem?",
        options: [
          { text: "The two teams used different units for the same quantity", correct: true, feedback: "Yes. A number without an agreed unit is meaningless." },
          { text: "The spacecraft was too heavy", feedback: "Its mass was fine. The numbers describing its thrust were in mismatched units." },
          { text: "Mars has no gravity", feedback: "Mars has gravity. The navigation was wrong because of a unit mix-up." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Since 1960, scientists everywhere use one system.",
      term: "SI base units",
      statement:
        "The International System of Units has seven base quantities: length (**metre**, m), mass (**kilogram**, kg), time (**second**, s), electric current (**ampere**, A), thermodynamic temperature (**kelvin**, K), amount of substance (**mole**, mol), and luminous intensity (**candela**, cd). All other units are derived from these.",
    },
    {
      type: "predict",
      messages: ["Prefixes scale units: kilo (k) = 10³, centi (c) = 10⁻², milli (m) = 10⁻³, micro (μ) = 10⁻⁶, nano (n) = 10⁻⁹, pico (p) = 10⁻¹²."],
      question: {
        kind: "mcq",
        id: "si-units.nano",
        question: "How many metres is 1 nm?",
        options: [
          { text: "10⁻⁹ m", correct: true, feedback: "Yes. Nano = 10⁻⁹." },
          { text: "10⁻⁶ m", feedback: "That's a micrometre (μm)." },
          { text: "10⁹ m", feedback: "Nano makes things smaller: 10⁻⁹." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Mass** is the amount of matter and doesn't change. **Weight** is the force of gravity on it: you weigh less on the Moon, but your mass is the same.",
        "**Volume:** 1 L = 1 dm³ = 1000 cm³, and 1 mL = 1 cm³. **Density** = mass ÷ volume, SI unit kg m⁻³ (often written g cm⁻³).",
        "**Temperature:** K = °C + 273.15, and °F = (9/5)°C + 32. The kelvin scale has no negative values.",
      ],
    },
    {
      type: "trap",
      messages: ["Normal body temperature is 37 °C."],
      question: {
        kind: "mcq",
        id: "si-units.body",
        question: "What is it in kelvin?",
        options: [
          { text: "37 K", feedback: "37 K is about −236 °C. Add 273.15 to convert from °C." },
          { text: "310.15 K", correct: true, feedback: "Yes. 37 + 273.15 = 310.15 K." },
          { text: "98.6 K", feedback: "98.6 is the value in °F, not K." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To convert units reliably, use **dimensional analysis** (the factor label method). Multiply by a **unit factor**: a fraction equal to 1, such as (2.54 cm / 1 in).",
        "3 in × (2.54 cm / 1 in) = 7.62 cm. The inches cancel, leaving cm. If the units cancel correctly, the answer is right.",
      ],
    },
    {
      type: "worked",
      problem: "Glycerine has a density of 1.26 g mL⁻¹. Express this in the SI unit, kg m⁻³, using unit factors.",
      steps: [
        "Write the quantity, then multiply by unit factors that cancel the units you don't want: 1 kg = 1000 g, 1 mL = 1 cm³, 1 m³ = 10⁶ cm³.",
        "1.26 g mL⁻¹ × (1 kg ÷ 1000 g) = 1.26 × 10⁻³ kg mL⁻¹. The grams cancel.",
        "1 mL = 1 cm³, and there are 10⁶ cm³ in 1 m³, so multiply by (10⁶ cm³ ÷ 1 m³): 1.26 × 10⁻³ × 10⁶ = 1.26 × 10³ kg m⁻³.",
        "Check: water is 1 g mL⁻¹ = 1000 kg m⁻³, and glycerine is a little denser. The answer makes sense.",
      ],
      answer: "1.26 g mL⁻¹ = 1260 kg m⁻³ (1.26 × 10³ kg m⁻³).",
    },
    {
      type: "explain-it",
      id: "si-units.explain-mass-weight",
      prompt: "Explain the difference between mass and weight. Which one would change on the Moon?",
      modelAnswer:
        "Mass is the amount of matter in an object; it is constant everywhere and measured in kg. Weight is the force exerted by gravity on the object; it depends on the gravitational pull. On the Moon, gravity is weaker, so the weight decreases but the mass stays the same.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "si-units.exam-units",
          question: "Write the SI units of amount of substance and thermodynamic temperature.",
          modelAnswer: "Mole (mol) and kelvin (K).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "si-units.exam-ar-moon",
          question:
            "**Assertion (A):** The mass of an object is the same on the Earth and the Moon, but its weight differs.\n**Reason (R):** Weight depends on the acceleration due to gravity, while mass does not.",
          options: ar(0, [
            "Correct. Weight = mass × g, and g differs.",
            "R is the explanation of A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "si-units.exam-convert",
          question: "Convert into SI base units: (a) 45 pm (b) 2.5 mg (c) 3.0 L.",
          modelAnswer:
            "(a) 45 pm × (10⁻¹² m / 1 pm) = 4.5 × 10⁻¹¹ m.\n(b) 2.5 mg × (10⁻³ g / 1 mg) × (1 kg / 1000 g) = 2.5 × 10⁻⁶ kg.\n(c) 3.0 L × (10⁻³ m³ / 1 L) = 3.0 × 10⁻³ m³.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "si-units.exam-days",
          question: "Using unit factors, 2 days equals:",
          options: [
            { text: "172 800 s", correct: true, feedback: "Yes. 2 × 24 × 60 × 60 = 172 800 s." },
            { text: "2880 s", feedback: "That's 2 days in minutes. Multiply by 60 again." },
            { text: "48 s", feedback: "48 is hours. Convert hours → minutes → seconds." },
            { text: "86 400 s", feedback: "That's one day." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass", meaning: "The amount of matter in a substance; constant everywhere (kg)." },
        { term: "Weight", meaning: "The force exerted by gravity on an object; varies with gravity." },
        { term: "Density", meaning: "Mass per unit volume (kg m⁻³; commonly g cm⁻³)." },
        { term: "Unit factor", meaning: "A ratio of equivalent quantities equal to 1, used to convert units (1 in = 2.54 cm)." },
      ],
      formulas: [
        { tex: "\\text{K} = {}^\\circ\\text{C} + 273.15", note: "Celsius to kelvin.", units: "K" },
        { tex: "{}^\\circ\\text{F} = \\tfrac{9}{5}\\,({}^\\circ\\text{C}) + 32", note: "Celsius to Fahrenheit." },
        { tex: "\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}", note: "SI unit kg m⁻³.", units: "g mL⁻¹ or kg m⁻³" },
      ],
      points: [
        "Seven SI base units: m, kg, s, A, K, mol, cd.",
        "1 L = 1 dm³ = 1000 cm³ = 10⁻³ m³; 1 mL = 1 cm³.",
        "Prefixes: k 10³, c 10⁻², m 10⁻³, μ 10⁻⁶, n 10⁻⁹, p 10⁻¹².",
        "The kelvin scale has no negative values.",
      ],
      mistakes: [
        "Don't write °K.",
        "Don't forget 1 mL = 1 cm³ and 1 L = 1 dm³.",
        "Don't cancel units that don't match.",
      ],
      examTips: [
        "Show unit factors in conversions; the cancelling units prove your method.",
        "Never write °K. It's just K.",
      ],
    },
  ],
};
