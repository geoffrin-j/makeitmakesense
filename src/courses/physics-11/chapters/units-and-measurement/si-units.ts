import type { Topic } from "../../schema";
import { ar } from "../shared";

export const siUnits: Topic = {
  id: "si-units",
  title: "Units and the SI system",
  summary: "\"Two hands of cloth\" works at the tailor's. It doesn't work for a factory in another city.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Your nani buys cloth for a kurta: \"two and a half hands\", measured with her own forearm.",
        "Now a shop in Delhi orders 500 such kurtas from a mill in Surat, over the phone.",
      ],
      question: {
        kind: "mcq",
        id: "si-units.hands",
        question: "What goes wrong if the order says \"2.5 hands of cloth per kurta\"?",
        options: [
          {
            text: "Nothing: a hand is a hand",
            feedback: "Whose hand? The mill worker's forearm and your nani's aren't the same length, so the cloth comes out different.",
          },
          {
            text: "Everyone's hand is a different length, so the amount is unclear",
            correct: true,
            feedback: "Yes. A measurement only means something if everyone compares against the same reference.",
          },
          {
            text: "2.5 is too small a number",
            feedback: "The number is fine. The problem is the reference it's multiplied by: \"a hand\" isn't the same for everyone.",
          },
        ],
      },
      after: [
        "Measuring means comparing with an agreed reference, called a **unit**. Every result is a number times a unit: 2.5 m, 9.8 m s⁻², 60 kg.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Physics has hundreds of quantities, but you don't need hundreds of units. Most quantities are built from a few others.",
        "Speed is length ÷ time. Force is mass × length ÷ time². So pick a few **base quantities**, give each a unit, and build the rest.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "si-units.newton",
        question: "Force = mass × acceleration. So 1 newton (N) is the same as:",
        options: [
          { text: "1 kg m s⁻²", correct: true, feedback: "Yes. kg × (m/s²). The newton is a derived unit with a special name." },
          { text: "1 kg m s⁻¹", feedback: "That's mass × velocity (momentum). Acceleration is m s⁻², so force is kg m s⁻²." },
          { text: "1 kg s⁻²", feedback: "You've lost the length. Acceleration is metres per second per second, m s⁻²." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The system the whole world now uses:",
      term: "SI base quantities and units",
      statement:
        "The SI (Système International) has **seven** base units: length, metre (m); mass, kilogram (kg); time, second (s); electric current, ampere (A); thermodynamic temperature, kelvin (K); amount of substance, mole (mol); luminous intensity, candela (cd). Units built from these, like the newton or joule, are **derived units**.",
    },
    {
      type: "trap",
      messages: ["Weight, force, temperature, current: they all sound basic."],
      question: {
        kind: "mcq",
        id: "si-units.not-base",
        question: "Which one is NOT an SI base quantity?",
        options: [
          { text: "Force", correct: true, feedback: "Yes. Force is derived: its unit, the newton, is kg m s⁻²." },
          { text: "Electric current", feedback: "Current is a base quantity. Its unit, the ampere, is one of the seven. Charge is the derived one (A s)." },
          { text: "Temperature", feedback: "Thermodynamic temperature is a base quantity, measured in kelvin." },
          { text: "Luminous intensity", feedback: "It's an odd one, but it is a base quantity, with unit candela." },
        ],
      },
      after: [
        "Before SI, three systems were common: **CGS** (centimetre, gram, second), **FPS** (foot, pound, second) and **MKS** (metre, kilogram, second). SI grew out of MKS.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Two more units are used for angles. A **plane angle** is arc length ÷ radius: $d\\theta = ds/r$, in radians (rad).",
        "A **solid angle** (a 3D cone of directions) is area on a sphere ÷ radius²: $d\\Omega = dA/r^2$, in steradians (sr).",
      ],
    },
    {
      type: "predict",
      messages: ["An arc of length 2 cm is drawn on a circle of radius 4 cm."],
      question: {
        kind: "mcq",
        id: "si-units.radian",
        question: "What angle does it make at the centre?",
        options: [
          { text: "0.5 rad", correct: true, feedback: "Yes. 2 cm ÷ 4 cm = 0.5. The cm cancel, so the radian is really just a ratio: it has no dimensions." },
          { text: "0.5 rad cm", feedback: "The units cancel: cm ÷ cm. An angle in radians is a pure number." },
          { text: "8 rad", feedback: "Angle = arc ÷ radius, not arc × radius." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Express (a) a speed of 72 km h⁻¹ in m s⁻¹ and (b) the density of water, 1.0 g cm⁻³, in kg m⁻³.",
      steps: [
        "(a) 1 km = 1000 m and 1 h = 3600 s. So 72 km h⁻¹ = 72 × 1000 m ÷ 3600 s.",
        "= 72 000 ÷ 3600 = 20 m s⁻¹. (Shortcut: divide km h⁻¹ by 3.6.)",
        "(b) 1 g = 10⁻³ kg and 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³.",
        "1.0 g cm⁻³ = 10⁻³ kg ÷ 10⁻⁶ m³ = 10³ kg m⁻³.",
      ],
      answer: "(a) 20 m s⁻¹; (b) 1000 kg m⁻³. Convert each unit separately and let the powers of ten do the work.",
    },
    {
      type: "explain-it",
      id: "si-units.explain-seven",
      prompt: "Why do we need only seven base units, even though there are hundreds of physical quantities?",
      modelAnswer:
        "Physical quantities are related to each other by equations. Speed is length divided by time, force is mass times acceleration, and so on. So once we choose units for a few independent base quantities (length, mass, time, current, temperature, amount of substance, luminous intensity), every other quantity's unit can be built by combining them. These are called derived units.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "si-units.exam-candela",
          question: "Name the SI unit of luminous intensity and of amount of substance.",
          modelAnswer: "Luminous intensity: candela (cd). Amount of substance: mole (mol).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "si-units.exam-ar-radian",
          question:
            "**Assertion (A):** The radian is a dimensionless unit.\n**Reason (R):** A plane angle is defined as the ratio of arc length to radius, both of which are lengths.",
          options: ar(0, [
            "Correct. Length ÷ length leaves no dimensions.",
            "R is exactly why A is true: the lengths cancel.",
            "R is true: $d\\theta = ds/r$.",
            "A is true: radians (and steradians) are dimensionless.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "si-units.exam-convert",
          question: "(a) A vehicle moves at 18 km h⁻¹. How far does it go in 1 s? (b) Express 1 kg m² s⁻² in g cm² s⁻².",
          modelAnswer:
            "(a) 18 km h⁻¹ = 18 × 1000 m ÷ 3600 s = 5 m s⁻¹, so 5 m in 1 s.\n(b) 1 kg = 10³ g and 1 m² = 10⁴ cm², so 1 kg m² s⁻² = 10³ × 10⁴ g cm² s⁻² = 10⁷ g cm² s⁻².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "si-units.exam-light-unit",
          question:
            "A new unit of length is chosen so that the speed of light in vacuum is 1 unit per second. Light takes 8 min 20 s to reach the Earth from the Sun. What is the Sun–Earth distance in the new unit?",
          options: [
            { text: "500 units", correct: true, feedback: "Yes. 8 min 20 s = 500 s, and light covers 1 unit each second." },
            { text: "8.2 units", feedback: "8 min 20 s isn't 8.2 of anything. Convert it to seconds: 480 + 20 = 500 s." },
            { text: "1.5 × 10¹¹ units", feedback: "That's the distance in metres. In the new unit, light covers 1 unit per second." },
            { text: "3 × 10⁸ units", feedback: "That's the speed of light in m/s, which is now 1 unit/s." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Physical quantity", meaning: "A property that can be measured and expressed as a number times a unit." },
        { term: "Base and derived units", meaning: "Seven SI base units (m, kg, s, A, K, mol, cd); all other units are derived from them." },
      ],
      formulas: [
        { tex: "1\\ \\text{rad} = \\frac{\\text{arc}}{\\text{radius}}", note: "Plane angle (supplementary unit); solid angle in steradian, $\\Omega = A/r^2$.", units: "rad and sr are dimensionless" },
      ],
      points: [
        "Base quantities: length (m), mass (kg), time (s), electric current (A), temperature (K), amount of substance (mol), luminous intensity (cd).",
        "Derived units combine base units, e.g. newton = kg m s⁻².",
        "Unit symbols: lower case unless named after a person (N, J, Pa); no plural 's', no full stop.",
        "Useful prefixes: kilo $10^3$, mega $10^6$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$.",
      ],
      mistakes: [
        "Don't write 'kgs' or 'Kg': it's kg, and s for seconds.",
        "Don't mix units in one calculation (cm with m, g with kg).",
        "Don't write units in plural or with a full stop ('10 kgs.').",
      ],
      examTips: [
        "Always convert to SI before substituting into a formula.",
        "Write units with every final numerical answer: a missing unit loses marks.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "si-units.p-not-base",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is **not** an SI base unit?",
      "options": [
        {
          "text": "mole",
          "feedback": "Mole is the base unit of amount of substance."
        },
        {
          "text": "newton",
          "correct": true,
          "feedback": "The newton is derived: 1 N = 1 kg m s⁻²."
        },
        {
          "text": "kelvin",
          "feedback": "Kelvin is the base unit of temperature."
        },
        {
          "text": "candela",
          "feedback": "Candela is the base unit of luminous intensity."
        }
      ]
    },
    {
      "id": "si-units.p-fund-derived",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between fundamental and derived units, with one example of each.",
      "modelAnswer": "Fundamental (base) units are independent units chosen for base quantities, e.g. the metre for length.\nDerived units are formed from base units, e.g. m s⁻¹ for speed or N = kg m s⁻² for force."
    },
    {
      "id": "si-units.p-base-list",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) List the seven SI base quantities with their units and symbols. (b) Define 1 radian and 1 steradian.",
      "modelAnswer": "Length: metre (m); mass: kilogram (kg); time: second (s).\nElectric current: ampere (A); thermodynamic temperature: kelvin (K).\nAmount of substance: mole (mol); luminous intensity: candela (cd).\nOne radian is the angle subtended at the centre of a circle by an arc equal in length to the radius.\nOne steradian is the solid angle subtended at the centre of a sphere by a part of its surface whose area equals the square of the radius."
    },
    {
      "id": "si-units.p-case-si",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Every measurement is a number times a unit. To avoid confusion, scientists worldwide use the SI system. It has seven base quantities, each with a base unit, such as the metre for length, the kilogram for mass and the second for time. All other units, like those of speed, force and energy, are derived by combining base units. For example, the newton is the force that gives a 1 kg mass an acceleration of 1 m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "si-units.p-case-si-1",
          "question": "How many base units does the SI system have?",
          "options": [
            {
              "text": "5",
              "feedback": "There are seven base units."
            },
            {
              "text": "3",
              "feedback": "Length, mass and time are only three of the seven."
            },
            {
              "text": "10",
              "feedback": "There are seven."
            },
            {
              "text": "7",
              "correct": true,
              "feedback": ""
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "si-units.p-case-si-2",
          "question": "The SI unit of luminous intensity is the",
          "options": [
            {
              "text": "lux",
              "feedback": "The lux is a derived unit of illuminance."
            },
            {
              "text": "watt",
              "feedback": "The watt is the unit of power."
            },
            {
              "text": "lumen",
              "feedback": "The lumen is a derived unit."
            },
            {
              "text": "candela",
              "correct": true,
              "feedback": ""
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "si-units.p-case-si-3",
          "question": "In base units, one newton is",
          "options": [
            {
              "text": "kg m² s⁻²",
              "feedback": "That is the joule."
            },
            {
              "text": "kg m s⁻¹",
              "feedback": "That is the unit of momentum."
            },
            {
              "text": "kg m s⁻²",
              "correct": true,
              "feedback": "Mass × acceleration."
            },
            {
              "text": "kg s⁻²",
              "feedback": "A length unit is missing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "si-units.p-case-si-4",
          "question": "Which base quantity is correctly matched with its unit?",
          "options": [
            {
              "text": "Mass – gram",
              "feedback": "The SI base unit is the kilogram."
            },
            {
              "text": "Amount of substance – mole",
              "correct": true,
              "feedback": ""
            },
            {
              "text": "Temperature – degree Celsius",
              "feedback": "The SI base unit is the kelvin."
            },
            {
              "text": "Electric current – volt",
              "feedback": "The base unit of current is the ampere."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
