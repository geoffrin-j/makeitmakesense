import type { Topic } from "../../schema";
import { ar } from "../shared";

export const conformations: Topic = {
  id: "conformations",
  title: "Conformations of ethane",
  summary: "Ethane's two carbons spin freely around their single bond, but some positions cost a little more energy than others.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: [
        "In ethane, $\\ce{CH3-CH3}$, the two $\\ce{CH3}$ groups can rotate around the C–C single bond, like two wheels on an axle.",
      ],
      question: {
        kind: "mcq",
        id: "conformations.rotation",
        question: "As one carbon rotates, does the molecule's energy change?",
        options: [
          {
            text: "Yes, slightly: hydrogens that line up repel each other",
            correct: true,
            feedback: "Yes. The different arrangements produced by rotation are called conformations.",
          },
          { text: "No: rotation never changes energy", feedback: "Electron clouds of the C–H bonds repel when they line up, raising the energy slightly." },
          { text: "The C–C bond breaks when rotated", feedback: "Rotation about a σ bond doesn't break it. It just changes the spatial arrangement." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Conformations",
      statement:
        "The different spatial arrangements of atoms obtained by rotation about a C–C single bond. In ethane, the **staggered** form (hydrogens as far apart as possible) is the most stable; the **eclipsed** form (hydrogens directly behind one another) is the least stable, by about **12.5 kJ mol⁻¹**. This extra energy is called **torsional strain**.",
    },
    {
      type: "visual",
      visual: "ethane-conformations",
      caption: "This is a Newman projection: you look straight along the C–C bond. Rotate the back carbon and watch the energy go up and down every 120°.",
    },
    {
      type: "chat",
      messages: [
        "Two common ways to draw conformations: the **Newman projection** (looking down the C–C bond; front carbon a point, back carbon a circle) and the **sawhorse projection** (the C–C bond drawn diagonally, as if seen from an angle).",
      ],
    },
    {
      type: "trap",
      messages: ["The staggered and eclipsed forms differ in energy."],
      question: {
        kind: "mcq",
        id: "conformations.separate",
        question: "Can they be separated and stored as different compounds at room temperature?",
        options: [
          { text: "Yes, they're different isomers", feedback: "The barrier of 12.5 kJ mol⁻¹ is tiny; molecules flip between forms millions of times per second at room temperature." },
          { text: "No: they interconvert too rapidly", correct: true, feedback: "Yes. The rotation barrier is easily crossed at room temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The energy difference between staggered and eclipsed ethane is only about 12.5 kJ mol⁻¹. At room temperature, molecules collide with enough energy to rotate past it millions of times a second.",
        "Between the two extremes there are infinitely many in-between **skew** conformations. The extra energy of the eclipsed form, caused by repulsion between bond electron clouds, is called **torsional strain**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conformations.rotate-60",
        question: "Starting from staggered ethane, you rotate the back carbon by 60°. What do you get?",
        options: [
          { text: "The eclipsed conformation", correct: true, feedback: "Yes. Staggered and eclipsed alternate every 60°, so a full turn passes through each three times." },
          { text: "Another staggered conformation", feedback: "That takes 120°. A 60° turn lines the hydrogens up: eclipsed." },
          { text: "A different compound", feedback: "Rotation about a single bond never makes a new compound: it's still ethane, in its eclipsed conformation." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "conformations.explain-stable",
      prompt: "Why is the staggered conformation of ethane more stable than the eclipsed one?",
      modelAnswer:
        "In the staggered form, the hydrogen atoms (and C–H bond electron clouds) on the two carbons are as far apart as possible, so repulsion between them is minimum. In the eclipsed form they line up directly behind each other, so repulsion (torsional strain) is maximum. The staggered form is about 12.5 kJ mol⁻¹ lower in energy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "conformations.exam-define",
          question: "What are conformations?",
          modelAnswer: "The different spatial arrangements of atoms in a molecule obtained by rotation about a carbon–carbon single bond.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "conformations.exam-ar-staggered",
          question:
            "**Assertion (A):** The staggered conformation of ethane is more stable than the eclipsed conformation.\n**Reason (R):** In the staggered form, repulsion between the hydrogen atoms (bond pairs) is minimum.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "conformations.exam-torsional",
          question: "What is torsional strain? What is its value for ethane?",
          modelAnswer:
            "The repulsive interaction between electron clouds of bonds on adjacent carbons as they rotate into an eclipsed position. For ethane, the eclipsed form is about 12.5 kJ mol⁻¹ higher in energy than the staggered form.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "conformations.exam-angle",
          question: "Starting from an eclipsed conformation, by what angle must the back carbon rotate to reach the nearest staggered conformation?",
          options: [
            { text: "60°", correct: true, feedback: "Yes. Staggered and eclipsed forms alternate every 60°." },
            { text: "120°", feedback: "120° takes you to the next eclipsed form." },
            { text: "180°", feedback: "That gives a staggered form too, but the nearest is only 60° away." },
            { text: "90°", feedback: "At 90° you're in a skew form, between the two." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Conformations (conformers / rotamers)", meaning: "Spatial arrangements produced by rotation about a C–C single bond." },
        { term: "Torsional strain", meaning: "Repulsion between bond pairs on adjacent carbons; maximum in the eclipsed form." },
        { term: "Newman projection", meaning: "View along the C–C bond: front C as a point, back C as a circle." },
        { term: "Sawhorse projection", meaning: "C–C bond drawn diagonally, with the bonds on each carbon shown." },
      ],
      points: [
        "Ethane: staggered most stable; eclipsed least stable; difference ~12.5 kJ mol⁻¹.",
        "Staggered and eclipsed forms alternate every 60°; same form repeats every 120°.",
        "Conformers interconvert rapidly at room temperature; can't be separated.",
        "In between: skew conformations.",
      ],
      mistakes: [
        "Don't call conformations isomers that can be separated at room temperature.",
        "Don't say eclipsed ethane is more stable.",
      ],
      examTips: [
        "Draw both Newman projections (staggered and eclipsed) when asked to compare.",
        "Remember the number: 12.5 kJ mol⁻¹.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conformations.p-ar-separate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The conformations of ethane can be separated at room temperature.\n**Reason (R):** The energy barrier to rotation about the C–C bond in ethane is only about 12.5 kJ mol⁻¹.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: such a small barrier lets them interconvert rapidly."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "conformations.p-stag-ecl",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are the staggered and eclipsed conformations of ethane? Which is more stable, and by how much?",
      "modelAnswer": "Conformations are the different arrangements of atoms produced by rotation about the C–C single bond.\nIn the eclipsed form, the hydrogens on the two carbons are directly behind one another; in the staggered form, they are as far apart as possible, at 60°.\nThe staggered form has less torsional strain, so it is more stable, by about 12.5 kJ mol⁻¹."
    },
    {
      "id": "conformations.p-ethane-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What are conformations? (b) Describe the staggered and eclipsed conformations of ethane. (c) What is torsional strain? (d) Why can't the conformers be separated?",
      "modelAnswer": "(a) Conformations are the different arrangements of atoms in space produced by rotation about a single bond.\n(b) In the staggered conformation, the hydrogens on the front carbon lie exactly between those on the back carbon, at a dihedral angle of 60°.\nIn the eclipsed conformation, each front hydrogen lies directly in front of a back hydrogen, at a dihedral angle of 0°.\n(c) Torsional strain is the repulsion between bonding electron pairs on neighbouring carbons; it is greatest in the eclipsed form, which is about 12.5 kJ mol⁻¹ higher in energy.\n(d) This barrier is so small that molecules turn from one conformation to another millions of times a second at room temperature."
    },
    {
      "id": "conformations.p-ar-free",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Rotation about the C–C bond in ethane is not completely free.\n**Reason (R):** Ethane is a gas at room temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the reason is the small torsional energy barrier."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "conformations.p-newman",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how the Sawhorse and Newman projections show the conformations of ethane. What is the dihedral angle in each conformation?",
      "modelAnswer": "The Sawhorse projection draws the C–C bond at an angle, showing the three bonds on each carbon from an oblique view.\nThe Newman projection looks straight down the C–C bond: the front carbon is a point and the back carbon a circle, with three bonds on each.\nThe dihedral angle between front and back C–H bonds is 0° in the eclipsed form and 60° in the staggered form."
    },
    {
      "id": "conformations.p-case-energy",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The graph shows how the energy of ethane changes as one carbon is rotated relative to the other about the C–C bond.",
      "parts": [
        {
          "kind": "mcq",
          "id": "conformations.p-case-energy-1",
          "question": "The energy minima at 60°, 180° and 300° belong to the",
          "options": [
            {
              "text": "planar form",
              "feedback": "They're staggered."
            },
            {
              "text": "staggered conformation",
              "correct": true,
              "feedback": "Hydrogens as far apart as possible."
            },
            {
              "text": "transition state of a reaction",
              "feedback": "No bonds break."
            },
            {
              "text": "eclipsed conformation",
              "feedback": "That's at the maxima."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conformations.p-case-energy-2",
          "question": "The energy barrier to rotation is about",
          "options": [
            {
              "text": "120 kJ mol⁻¹",
              "feedback": "120 is an angle."
            },
            {
              "text": "0",
              "feedback": "There's a small barrier."
            },
            {
              "text": "12.5 kJ mol⁻¹",
              "correct": true,
              "feedback": "The height of each peak."
            },
            {
              "text": "348 kJ mol⁻¹",
              "feedback": "That's the C–C bond enthalpy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conformations.p-case-energy-3",
          "question": "The energy goes up and down three times in a full turn because",
          "options": [
            {
              "text": "ethane has three carbons",
              "feedback": "It has two."
            },
            {
              "text": "of hydrogen bonding",
              "feedback": "It's the three H on each carbon."
            },
            {
              "text": "the C–C bond is triple",
              "feedback": "It's single."
            },
            {
              "text": "each carbon has three hydrogens",
              "correct": true,
              "feedback": "Every 120°, the pattern repeats."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "conformations.p-case-energy-4",
          "question": "At room temperature, ethane molecules",
          "options": [
            {
              "text": "are all staggered and can be bottled separately",
              "feedback": "The conformations interconvert."
            },
            {
              "text": "are fixed in the eclipsed form",
              "feedback": "That's the least stable."
            },
            {
              "text": "rotate rapidly between conformations",
              "correct": true,
              "feedback": "The barrier is small."
            },
            {
              "text": "can't rotate at all",
              "feedback": "They rotate freely enough."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Potential energy of ethane (kJ/mol) against the dihedral angle between front and back C–H bonds, from 0° to 360°. The curve is a smooth wave with maxima of 12.5 kJ/mol at 0°, 120°, 240° and 360° (eclipsed) and minima of 0 at 60°, 180° and 300° (staggered).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "angle (°)",
              "max": 380,
              "ticks": [
                0,
                60,
                120,
                180,
                240,
                300,
                360
              ]
            },
            "y": {
              "label": "E (kJ/mol)",
              "max": 15,
              "ticks": [
                0,
                4,
                8,
                12
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    12.5
                  ],
                  [
                    15,
                    10.67
                  ],
                  [
                    30,
                    6.25
                  ],
                  [
                    45,
                    1.83
                  ],
                  [
                    60,
                    0.0
                  ],
                  [
                    75,
                    1.83
                  ],
                  [
                    90,
                    6.25
                  ],
                  [
                    105,
                    10.67
                  ],
                  [
                    120,
                    12.5
                  ],
                  [
                    135,
                    10.67
                  ],
                  [
                    150,
                    6.25
                  ],
                  [
                    165,
                    1.83
                  ],
                  [
                    180,
                    0.0
                  ],
                  [
                    195,
                    1.83
                  ],
                  [
                    210,
                    6.25
                  ],
                  [
                    225,
                    10.67
                  ],
                  [
                    240,
                    12.5
                  ],
                  [
                    255,
                    10.67
                  ],
                  [
                    270,
                    6.25
                  ],
                  [
                    285,
                    1.83
                  ],
                  [
                    300,
                    0.0
                  ],
                  [
                    315,
                    1.83
                  ],
                  [
                    330,
                    6.25
                  ],
                  [
                    345,
                    10.67
                  ],
                  [
                    360,
                    12.5
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
