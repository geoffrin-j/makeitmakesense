import type { Topic } from "../../schema";
import { ar } from "../shared";

export const resistivity: Topic = {
  id: "resistivity",
  title: "Resistivity of materials",
  summary: "Silver and glass differ in resistivity by a factor of more than 10²². That huge range is why we can sort materials into conductors, semiconductors and insulators.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["The wires in your house are copper. The heating coil of an electric iron is nichrome."],
      question: {
        kind: "mcq",
        id: "resistivity.why",
        question: "Why not make the heating coil from copper too?",
        options: [
          {
            text: "Copper's resistivity is too low: a practical coil would barely heat up; nichrome has about 60 times higher resistivity",
            correct: true,
            feedback: "Yes. Nichrome also resists oxidation when red hot.",
          },
          { text: "Copper doesn't conduct at high temperatures", feedback: "It conducts; its low resistivity is the problem." },
          { text: "Nichrome is cheaper", feedback: "The point is its high resistivity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Materials fall into three groups by resistivity:",
        "**Conductors** (metals): ρ about 10⁻⁸ to 10⁻⁶ Ω m. Silver and copper are lowest.",
        "**Semiconductors** (silicon, germanium): in between, and their resistivity falls as temperature rises or when impurities are added.",
        "**Insulators** (glass, rubber, mica): ρ from about 10¹¹ to 10¹⁹ Ω m, a factor of 10¹⁸ or more above metals.",
      ],
    },
    {
      type: "name-it",
      term: "Alloys for resistors and heaters",
      statement:
        "Alloys such as **nichrome**, **manganin** and **constantan** have much higher resistivity than pure metals and change very little with temperature. That makes them good for heating elements and for standard resistors whose values must stay fixed.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "resistivity.connecting",
        question: "Connecting wires in a circuit are made of copper because:",
        options: [
          { text: "copper has very low resistivity, so little energy is wasted in the wires", correct: true, feedback: "Yes. You want the energy delivered to the devices." },
          { text: "copper's resistivity rises a lot with temperature", feedback: "That's not the reason." },
          { text: "copper is an insulator", feedback: "It's an excellent conductor." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Carbon resistors are used in electronic circuits."],
      question: {
        kind: "mcq",
        id: "resistivity.carbon",
        question: "Why carbon rather than copper for a 10 kΩ resistor?",
        options: [
          {
            text: "Carbon's resistivity is much higher, so a small component gives a large resistance",
            correct: true,
            feedback: "Yes. Copper would need an absurdly long, thin wire.",
          },
          { text: "Carbon is an insulator", feedback: "It conducts, but much less well than copper." },
          { text: "Copper can't be made into small parts", feedback: "The issue is resistivity." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A nichrome wire (ρ = 1.0 × 10⁻⁶ Ω m) of cross-section 0.5 mm² is used to make a 44 Ω heating coil. What length is needed? What length of copper (ρ = 1.7 × 10⁻⁸ Ω m) would give the same resistance?",
      steps: [
        "$l = \\frac{RA}{\\rho} = \\frac{44 \\times 0.5 \\times 10^{-6}}{1.0 \\times 10^{-6}}$ $= 22$ m.",
        "Copper: $l = \\frac{44 \\times 0.5 \\times 10^{-6}}{1.7 \\times 10^{-8}}$ $\\approx 1300$ m.",
      ],
      answer: "22 m of nichrome, but about 1.3 km of copper.",
    },
    {
      type: "explain-it",
      id: "resistivity.explain",
      prompt: "Classify materials by resistivity, and explain why alloys are used for heating elements and standard resistors.",
      modelAnswer:
        "Metals are conductors, with low resistivities of about 10⁻⁸ to 10⁻⁶ Ω m. Insulators such as glass and rubber have resistivities 10¹⁸ or more times larger. Semiconductors such as silicon lie between them, and their resistivity falls with rising temperature and with added impurities. Alloys such as nichrome, manganin and constantan have high resistivity, so a short wire gives a large resistance, and their resistivity changes very little with temperature, so the resistance stays steady as they warm up.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "resistivity.exam-alloy",
          question: "Name an alloy used to make standard resistors and state why.",
          modelAnswer: "Manganin (or constantan): high resistivity and a very small temperature coefficient, so R hardly changes.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "resistivity.exam-ar-nichrome",
          question:
            "**Assertion (A):** Nichrome is used for the heating elements of electric heaters.\n**Reason (R):** Nichrome has a high resistivity and does not oxidise easily when hot.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "resistivity.exam-classify",
          question: "Arrange copper, silicon, glass and nichrome in order of increasing resistivity.",
          modelAnswer: "Copper, then nichrome (both conductors, nichrome higher), then silicon (a semiconductor).\nGlass, an insulator, has by far the largest resistivity.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "resistivity.exam-ratio",
          question: "Wires A and B have the same length and resistance. A's resistivity is 4 times B's. The ratio of their diameters dA : dB is:",
          options: [
            { text: "2 : 1", correct: true, feedback: "Yes. ρ/A must match: A must have 4 times the area, so twice the diameter." },
            { text: "4 : 1", feedback: "Area ∝ d², so d ratio is √4." },
            { text: "1 : 2", feedback: "Higher ρ needs more area." },
            { text: "16 : 1", feedback: "Area ratio 4 : 1 means diameter ratio 2 : 1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Conductors ~10⁻⁸–10⁻⁶ Ω m; insulators ~10¹¹–10¹⁹ Ω m; semiconductors between.",
        "Semiconductor resistivity falls with temperature and doping.",
        "Alloys (nichrome, manganin, constantan): high ρ, low temperature dependence.",
        "Copper for wires; nichrome for heaters; carbon for compact resistors.",
      ],
      mistakes: ["Don't call semiconductors insulators: their ρ can be changed hugely."],
      examTips: ["Give the property that suits each use."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resistivity.p-ar-heater",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Copper is used for heating elements because of its high resistivity.\n**Reason (R):** Copper has a higher resistivity than nichrome.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: heating elements are nichrome."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Copper's resistivity is low, much lower than nichrome's."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "resistivity.p-heater-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A room heater rated 2000 W runs on the 230 V mains. Its element is a coil of nichrome wire, while the cables supplying it are made of copper.",
      "parts": [
        {
          "kind": "mcq",
          "id": "resistivity.p-heater-e-1",
          "question": "The current drawn by the heater is about",
          "options": [
            {
              "text": "26 A",
              "feedback": "That's close to the resistance in ohms."
            },
            {
              "text": "0.115 A",
              "feedback": "I = P/V, not V/P."
            },
            {
              "text": "460 A",
              "feedback": "Divide P by V."
            },
            {
              "text": "8.7 A",
              "correct": true,
              "feedback": "I = P/V = 2000/230."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resistivity.p-heater-e-2",
          "question": "The resistance of the hot element is about",
          "options": [
            {
              "text": "0.04 Ω",
              "feedback": "R = V²/P."
            },
            {
              "text": "8.7 Ω",
              "feedback": "That's roughly the current in amperes."
            },
            {
              "text": "460 Ω",
              "feedback": "Square V, then divide by P."
            },
            {
              "text": "26 Ω",
              "correct": true,
              "feedback": "R = V²/P = 230²/2000."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resistivity.p-heater-e-3",
          "question": "The cables are copper because",
          "options": [
            {
              "text": "copper doesn't oxidise",
              "feedback": "It does slowly; its low resistivity is the point."
            },
            {
              "text": "copper's low resistivity means little power is wasted in them",
              "correct": true,
              "feedback": "Heat should be produced in the element, not the cable."
            },
            {
              "text": "copper has high resistivity",
              "feedback": "It has very low resistivity."
            },
            {
              "text": "copper's resistivity rises sharply when hot",
              "feedback": "That isn't the reason."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "resistivity.p-heater-e-4",
          "question": "If the heater runs for 1.5 hours, it uses",
          "options": [
            {
              "text": "2 kWh",
              "feedback": "It ran for 1.5 h."
            },
            {
              "text": "3000 kWh",
              "feedback": "Use kW, not W."
            },
            {
              "text": "3 kWh",
              "correct": true,
              "feedback": "2 kW × 1.5 h."
            },
            {
              "text": "1.33 kWh",
              "feedback": "Multiply power by time."
            }
          ]
        }
      ]
    },
    {
      "id": "resistivity.p-mass-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Two wires of the same material have equal mass, and their lengths are in the ratio 1 : 2. Find the ratio of their resistances.",
      "modelAnswer": "With equal mass and density, the volumes are equal, so A ∝ 1/l and R = ρl/A ∝ l².\nSo R₁ : R₂ = 1² : 2² = 1 : 4."
    },
  ],
  // practice-bank:end
};
