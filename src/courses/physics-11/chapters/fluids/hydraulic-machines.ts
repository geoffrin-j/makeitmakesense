import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hydraulicMachines: Topic = {
  id: "hydraulic-machines",
  title: "Hydraulic lifts and brakes",
  summary: "A mechanic lifts a whole car with one hand on a lever. Pascal's law does the heavy lifting.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["At a service station, a car rises on a platform while the mechanic presses a small pedal or a small air valve."],
      question: {
        kind: "mcq",
        id: "hydraulic-machines.lift",
        question: "How can a small push lift a car?",
        options: [
          {
            text: "Pressure in the enclosed oil is the same everywhere, and it acts on a much larger piston under the car",
            correct: true,
            feedback: "Yes. The small force makes a pressure $F_1/A_1$. That same pressure pushes on the big piston's area $A_2$, giving a big force.",
          },
          { text: "Oil is lighter than air", feedback: "The oil's weight isn't the trick. Pressure spreading through it is." },
          { text: "A motor inside the platform does all the work", feedback: "Even with a pump, the force multiplication comes from the two piston areas." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A liquid barely compresses, so a push on one part of it can't be soaked up. It shows up everywhere as the same rise in pressure. Over a bigger area, the same pressure gives a bigger force.",
      ],
    },
    {
      type: "name-it",
      term: "Pascal's law (transmission of pressure)",
      statement:
        "Pressure applied to any part of an enclosed fluid is transmitted undiminished, and equally in all directions, to every part of the fluid and the walls. In a hydraulic lift, the force is multiplied by $A_2/A_1$, its **mechanical advantage**.",
      formula: "\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \;\\Rightarrow\; F_2 = F_1\\frac{A_2}{A_1}",
    },
    {
      type: "derivation",
      title: "Force multiplication in a hydraulic lift",
      steps: [
        "Push the small piston (area $A_1$) with force $F_1$. This adds pressure $F_1/A_1$ to the liquid.",
        "Pascal's law: the extra pressure reaches every part of the liquid undiminished, including the large piston (area $A_2$).",
        "Force on the large piston: $F_2 = \\frac{F_1}{A_1}\\,A_2$.",
        "The force is multiplied by $A_2/A_1$. The price: the small piston moves $A_2/A_1$ times as far, because the volume pushed in equals the volume pushed out.",
      ],
      result: "F_2 = F_1\\,\\frac{A_2}{A_1}",
    },
    {
      type: "predict",
      messages: ["Two water-filled syringes are joined by a tube. The small piston has diameter 1.0 cm, the large one 4.0 cm. You push the small one with 10 N."],
      question: {
        kind: "mcq",
        id: "hydraulic-machines.syringes",
        question: "What force does the large piston exert?",
        options: [
          { text: "160 N", correct: true, feedback: "Yes. Area goes as diameter squared: $(4.0/1.0)^2 = 16$, so $10 \\times 16 = 160$ N." },
          { text: "40 N", feedback: "That uses the ratio of diameters. Force scales with area, which is $d^2$." },
          { text: "10 N", feedback: "Pressure is the same, but the large piston has 16 times the area, so 16 times the force." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You push the small piston in by 8.0 cm."],
      question: {
        kind: "mcq",
        id: "hydraulic-machines.distance",
        question: "How far does the large piston move out?",
        options: [
          {
            text: "0.5 cm",
            correct: true,
            feedback: "Yes. Water is incompressible, so the volume pushed in comes out: $A_1 L_1 = A_2 L_2$, giving $8.0/16 = 0.5$ cm. Force × 16, distance ÷ 16: the work is the same.",
          },
          { text: "8.0 cm, the same", feedback: "The same volume spreads over 16 times the area, so the piston moves 16 times less." },
          { text: "128 cm", feedback: "That would create energy from nothing. The big piston moves less, not more." },
        ],
      },
      after: ["**Hydraulic brakes** use the same idea. A small push on the pedal makes a pressure in the brake oil that reaches all four wheels equally, pressing large pistons against the brake drums."],
    },
    {
      type: "worked",
      problem: "In a car lift, the small piston has area 10 cm² and the large one 0.10 m². What force on the small piston lifts a 1000 kg car? ($g = 10$ m s⁻²)",
      steps: [
        "The car's weight: $F_2 = 1000 \\times 10 = 10\\,000$ N.",
        "Areas in the same units: $A_1 = 10$ cm² $= 1.0 \\times 10^{-3}$ m², $A_2 = 0.10$ m². Ratio $A_2/A_1 = 100$.",
        "$F_1 = F_2\\frac{A_1}{A_2} = \\frac{10\\,000}{100}$.",
      ],
      answer: "100 N, about the weight of 10 kg.",
    },
    {
      type: "explain-it",
      id: "hydraulic-machines.explain-energy",
      prompt: "A hydraulic lift turns a small force into a large one. Why doesn't it give you free energy?",
      modelAnswer:
        "The liquid is incompressible, so the volume pushed in at the small piston equals the volume pushed out at the large one: $A_1 L_1 = A_2 L_2$. The large piston therefore moves a much smaller distance. Work in $= F_1 L_1$ and work out $= F_2 L_2 = F_1(A_2/A_1)(L_1 A_1/A_2) = F_1 L_1$. The force is multiplied but the distance is divided by the same factor, so the work is the same (less any friction).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hydraulic-machines.exam-ma",
          question: "What is the mechanical advantage of a hydraulic lift with piston areas $A_1$ (small) and $A_2$ (large)?",
          modelAnswer: "$A_2/A_1$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hydraulic-machines.exam-ar-brakes",
          question:
            "**Assertion (A):** In hydraulic brakes, the braking force is equal on all four wheels.\n**Reason (R):** Pressure applied to an enclosed fluid is transmitted undiminished to every part of it.",
          options: ar(0, [
            "Correct. The same pressure reaches each wheel cylinder.",
            "R is the very reason the braking is equal, so it does explain A.",
            "R is true: Pascal's law.",
            "A is true when the wheel pistons are equal in size.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hydraulic-machines.exam-car",
          question:
            "In a car lift, air pushes on a piston of radius 4.0 cm; the car sits on a piston of radius 20 cm. The car's mass is 1200 kg. Find the force needed on the small piston and the pressure in the fluid. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "$F_2 = 1200 \\times 9.8 = 11\\,760$ N.\n$F_1 = F_2(r_1/r_2)^2$ $= 11\\,760 \\times (4/20)^2$ $\\approx 470$ N.\nPressure $= F_2/A_2$ $= 11\\,760/(\\pi \\times 0.20^2)$ $\\approx 9.4 \\times 10^4$ Pa, close to 1 atm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hydraulic-machines.exam-ratio",
          question: "You want to lift a 2000 kg load with a force of only 200 N. What is the minimum ratio of the large piston's diameter to the small one's? ($g = 9.8$ m s⁻²)",
          options: [
            { text: "About 10", correct: true, feedback: "Yes. Area ratio $= 19\\,600/200 = 98$; diameter ratio $= \\sqrt{98} \\approx 9.9$." },
            { text: "98", feedback: "98 is the area ratio. Diameter ratio is its square root." },
            { text: "About 3.1", feedback: "Find the area ratio first ($F_2/F_1 = 98$), then take the square root." },
            { text: "10 000", feedback: "That's way off. $F_2/F_1 = A_2/A_1 = (d_2/d_1)^2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Pascal's law", meaning: "Pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and to the walls of the container." },
        { term: "Mechanical advantage (hydraulic lift)", meaning: "The ratio of output force to input force, $F_2/F_1 = A_2/A_1$." },
      ],
      formulas: [
        { tex: "F_2 = F_1\\frac{A_2}{A_1}", note: "Hydraulic lift; mechanical advantage $A_2/A_1$.", units: "N" },
        { tex: "A_1L_1 = A_2L_2", note: "Incompressible: volume pushed in = volume pushed out.", units: "m³" },
      ],
      points: [
        "Pressure applied to an enclosed fluid is transmitted undiminished everywhere.",
        "Force is multiplied, distance divided: work in = work out.",
        "Hydraulic brakes apply equal pressure at all wheels.",
      ],
      mistakes: [
        "Don't use the diameter ratio as the force ratio; square it.",
        "Don't think a hydraulic lift creates energy.",
      ],
      examTips: [
        "Area ratio = (diameter ratio)².",
        "Atmospheric pressure acts on both pistons and cancels.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hydraulic-machines.p-pascal",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Pascal's law and give one application of it.",
      "modelAnswer": "Pascal's law: pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and to the walls of its container.\nIt is used in the hydraulic lift (and hydraulic brakes), where a small force on a small piston produces a large force on a large piston."
    },
    {
      "id": "hydraulic-machines.p-lift-calc",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In a hydraulic lift, the small piston has an area of 5 cm² and the large piston 500 cm². What force on the small piston lifts a 1000 kg car? How far must the small piston move to raise the car by 1 cm? Take $g = 10$ m s⁻².",
      "modelAnswer": "The pressure is the same on both pistons, so $F_1 = F_2 \\times A_1/A_2 = 10\\,000 \\times 5/500 = 100$ N.\nThe volume of liquid pushed in equals the volume pushed out, so the small piston moves 100 times as far: 100 cm to raise the car 1 cm."
    },
    {
      "id": "hydraulic-machines.p-lift-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Explain the working of a hydraulic lift using Pascal's law, and derive the force multiplication. (b) Show that energy is still conserved. (c) How do hydraulic brakes work?",
      "modelAnswer": "(a) A small force $F_1$ on a small piston of area $A_1$ creates a pressure $F_1/A_1$ in the enclosed liquid.\nBy Pascal's law this pressure acts undiminished on the large piston of area $A_2$, so it pushes with $F_2 = F_1A_2/A_1$, a much larger force.\n(b) The liquid is incompressible, so $A_1d_1 = A_2d_2$: the small piston moves much farther than the large one.\nSo the work done, $F_1d_1 = F_2d_2$, is the same at both ends; force is multiplied but energy is not.\n(c) In hydraulic brakes, pressing the pedal pushes a small piston in the master cylinder, and the pressure is passed through the brake fluid to larger pistons at all the wheels, pressing the brake pads with large, equal forces."
    },
    {
      "id": "hydraulic-machines.p-case-lift",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A car lift uses Pascal's law: pressure applied to an enclosed liquid is passed on undiminished. A small piston of area 10 cm² pushes on oil, which pushes a large piston of area 1000 cm².",
      "parts": [
        {
          "kind": "mcq",
          "id": "hydraulic-machines.p-case-lift-1",
          "question": "A force of 100 N on the small piston produces a pressure of",
          "options": [
            {
              "text": "$10$ Pa",
              "feedback": "100 ÷ 0.001."
            },
            {
              "text": "$10^4$ Pa",
              "feedback": "10 cm² = 10⁻³ m²."
            },
            {
              "text": "$10^5$ Pa",
              "correct": true,
              "feedback": "100 ÷ 10⁻³ m²."
            },
            {
              "text": "$10^2$ Pa",
              "feedback": "Convert cm² to m²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydraulic-machines.p-case-lift-2",
          "question": "The force on the large piston is",
          "options": [
            {
              "text": "100 N",
              "feedback": "The force is multiplied."
            },
            {
              "text": "1000 N",
              "feedback": "Area ratio is 100."
            },
            {
              "text": "1 N",
              "feedback": "It's larger, not smaller."
            },
            {
              "text": "10 000 N",
              "correct": true,
              "feedback": "100 × (1000/10)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydraulic-machines.p-case-lift-3",
          "question": "To raise the car 1 cm, the small piston must move",
          "options": [
            {
              "text": "10 cm",
              "feedback": "Area ratio is 100."
            },
            {
              "text": "100 cm",
              "correct": true,
              "feedback": "Volume pushed in = volume pushed out."
            },
            {
              "text": "1 cm",
              "feedback": "It moves 100 times farther."
            },
            {
              "text": "0.01 cm",
              "feedback": "The small piston moves more."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydraulic-machines.p-case-lift-4",
          "question": "This shows that a hydraulic lift",
          "options": [
            {
              "text": "doesn't need a liquid",
              "feedback": "The liquid passes on the pressure."
            },
            {
              "text": "multiplies both force and distance",
              "feedback": "Distance is divided."
            },
            {
              "text": "creates energy",
              "feedback": "Energy is conserved."
            },
            {
              "text": "multiplies force, not energy",
              "correct": true,
              "feedback": "Work in = work out."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
