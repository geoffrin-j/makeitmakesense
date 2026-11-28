import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vsepr: Topic = {
  id: "vsepr",
  title: "VSEPR theory: shapes of molecules",
  summary: "Electron pairs push each other as far apart as they can. That one idea predicts molecular shapes.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Methane, $\\ce{CH4}$: one carbon with four hydrogens. Draw it flat on paper as a cross, and the H–C–H angle is 90°.",
      ],
      question: {
        kind: "mcq",
        id: "vsepr.methane",
        question: "What is the real H–C–H angle?",
        options: [
          { text: "90°", feedback: "That's the flat drawing. In 3D, the hydrogens can get further apart than that." },
          { text: "109.5°", correct: true, feedback: "Yes. The four bonds point to the corners of a tetrahedron." },
          { text: "120°", feedback: "120° is for three groups in a flat triangle. Four groups spread out in 3D: 109.5°." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Here's the idea behind it. Electron pairs around the central atom all carry negative charge, so they **repel** each other.",
        "They arrange themselves to be as far apart as possible. Two pairs: a line. Three: a triangle. Four: a tetrahedron. Five: a trigonal bipyramid. Six: an octahedron.",
        "Lone pairs count too, and a double or triple bond counts as one group.",
      ],
    },
    {
      type: "name-it",
      intro: "Proposed by Sidgwick and Powell, and developed by Nyholm and Gillespie.",
      term: "VSEPR theory",
      statement:
        "The shape of a molecule depends on the number of valence shell electron pairs (bonded and lone) around the central atom. They repel each other and stay as far apart as possible. Lone pairs repel more strongly than bond pairs:",
      formula: "\\text{lp–lp} > \\text{lp–bp} > \\text{bp–bp}",
    },
    {
      type: "visual",
      visual: "vsepr-shapes",
      caption:
        "Pick a molecule and turn it. Dashed lobes are lone pairs: they take up space, but the shape is named from the atoms only.",
    },
    {
      type: "predict",
      messages: ["Water: oxygen has 2 bond pairs and 2 lone pairs, 4 pairs in total, so they point roughly to a tetrahedron."],
      question: {
        kind: "mcq",
        id: "vsepr.water-shape",
        question: "What shape is the water molecule?",
        options: [
          { text: "Tetrahedral", feedback: "The **electron pairs** are tetrahedral, but two are lone pairs. Name the shape from the atoms only." },
          { text: "Bent", correct: true, feedback: "Yes. Looking at just O and the two H's, it's bent (V-shaped)." },
          { text: "Linear", feedback: "Linear needs only two electron pairs. The lone pairs push the O–H bonds down." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$\\ce{CH4}$: 109.5°. $\\ce{NH3}$: 107°. $\\ce{H2O}$: 104.5°. All three have four electron pairs."],
      question: {
        kind: "mcq",
        id: "vsepr.angles",
        question: "Why do the angles shrink from $\\ce{CH4}$ to $\\ce{H2O}$?",
        options: [
          {
            text: "Lone pairs repel more strongly than bond pairs, squeezing the bonds together",
            correct: true,
            feedback: "Yes. $\\ce{NH3}$ has one lone pair, $\\ce{H2O}$ two, so the squeeze increases.",
          },
          { text: "N and O atoms are smaller than C", feedback: "Size isn't the main effect. Count lone pairs: 0, 1, 2." },
          { text: "Hydrogen atoms attract each other", feedback: "The H atoms don't pull together; the lone pairs push the bonds closer." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Predict the shapes of $\\ce{ClF3}$ and $\\ce{SF4}$.",
      steps: [
        "$\\ce{ClF3}$: Cl has 7 valence electrons; 3 go into Cl–F bonds, leaving 4 = 2 lone pairs. Total 5 electron pairs → trigonal bipyramidal arrangement.",
        "Lone pairs take the roomier **equatorial** positions (less lp–bp repulsion at 90°). Two lone pairs equatorial leave a **T shape**.",
        "$\\ce{SF4}$: S has 6 valence electrons; 4 in bonds, 2 left = 1 lone pair. Total 5 pairs → trigonal bipyramidal arrangement.",
        "The one lone pair goes equatorial, leaving the four F atoms in a **see-saw** shape.",
      ],
      answer: "ClF₃: T-shaped; SF₄: see-saw. Both start from a trigonal bipyramid with lone pairs in equatorial positions.",
    },
    {
      type: "explain-it",
      id: "vsepr.explain-nh3",
      prompt: "Use VSEPR theory to explain the shape of NH₃ and why its bond angle is 107° rather than 109.5°.",
      modelAnswer:
        "Nitrogen in NH₃ has four electron pairs: three bond pairs and one lone pair. They arrange tetrahedrally, so the molecule (looking only at atoms) is trigonal pyramidal. The lone pair repels the bond pairs more strongly than bond pairs repel each other (lp–bp > bp–bp), so the N–H bonds are pushed slightly closer, reducing the angle from 109.5° to 107°.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vsepr.exam-shapes",
          question: "State the shapes of $\\ce{BF3}$ and $\\ce{SF6}$.",
          modelAnswer: "$\\ce{BF3}$: trigonal planar. $\\ce{SF6}$: octahedral.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vsepr.exam-ar-angles",
          question:
            "**Assertion (A):** The bond angle in $\\ce{H2O}$ (104.5°) is smaller than in $\\ce{NH3}$ (107°).\n**Reason (R):** $\\ce{H2O}$ has two lone pairs while $\\ce{NH3}$ has one, and lone pair–lone pair repulsion is the strongest.",
          options: ar(0, [
            "Correct. More lone pairs, more squeezing.",
            "R explains A directly.",
            "R is true: O has 2 lone pairs, N has 1.",
            "A is true: 104.5° < 107°.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vsepr.exam-predict",
          question: "Using VSEPR theory, give the number of bond pairs and lone pairs and the shape of: $\\ce{BeCl2}$, $\\ce{NH3}$, $\\ce{SF4}$.",
          modelAnswer:
            "$\\ce{BeCl2}$: 2 bp, 0 lp, linear.\n$\\ce{NH3}$: 3 bp, 1 lp, trigonal pyramidal.\n$\\ce{SF4}$: 4 bp, 1 lp, see-saw.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vsepr.exam-xef4",
          question: "Xenon in $\\ce{XeF4}$ has 4 bond pairs and 2 lone pairs. The shape of $\\ce{XeF4}$ is:",
          options: [
            { text: "Tetrahedral", feedback: "Six electron pairs, not four: they point to an octahedron." },
            { text: "Square planar", correct: true, feedback: "Yes. The two lone pairs sit opposite each other, leaving the four F atoms in a square." },
            { text: "See-saw", feedback: "See-saw is 4 bp + 1 lp (like $\\ce{SF4}$)." },
            { text: "Square pyramidal", feedback: "That's 5 bp + 1 lp (like $\\ce{BrF5}$)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "VSEPR theory",
          meaning: "Valence shell electron pairs around the central atom repel one another and arrange themselves as far apart as possible; this decides the molecule's shape.",
        },
        { term: "Lone pair", meaning: "A pair of valence electrons on the central atom not used in bonding; it repels more strongly than a bond pair." },
      ],
      formulas: [
        { tex: "\\text{lp–lp} > \\text{lp–bp} > \\text{bp–bp}", note: "Order of repulsion." },
      ],
      points: [
        "No lone pairs: $\\ce{BeCl2}$ linear 180°; $\\ce{BF3}$ trigonal planar 120°; $\\ce{CH4}$ tetrahedral 109.5°; $\\ce{PCl5}$ trigonal bipyramidal 120°/90°; $\\ce{SF6}$ octahedral 90°.",
        "With lone pairs: $\\ce{SO2}$ bent; $\\ce{NH3}$ trigonal pyramidal 107°; $\\ce{H2O}$ bent 104.5°; $\\ce{SF4}$ see-saw; $\\ce{ClF3}$ T-shaped; $\\ce{BrF5}$ square pyramidal; $\\ce{XeF4}$ square planar.",
        "A multiple bond counts as one electron group.",
        "Name the shape from the positions of atoms, not lone pairs.",
      ],
      mistakes: [
        "Don't confuse electron-pair geometry with molecular shape.",
      ],
      examTips: [
        "Always state bp and lp counts first, then the shape. Examiners give marks for both.",
        "In trigonal bipyramidal arrangements, lone pairs go to equatorial positions.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vsepr.p-becl2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The shape of a $\\ce{BeCl2}$ molecule is",
      "options": [
        {
          "text": "bent",
          "feedback": "No lone pairs on Be."
        },
        {
          "text": "linear",
          "correct": true,
          "feedback": "Two bond pairs, no lone pairs: 180°."
        },
        {
          "text": "trigonal planar",
          "feedback": "That needs three electron pairs."
        },
        {
          "text": "tetrahedral",
          "feedback": "That needs four electron pairs."
        }
      ]
    },
    {
      "id": "vsepr.p-postulates",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three postulates of VSEPR theory.",
      "modelAnswer": "The shape of a molecule depends on the number of electron pairs (bonding and lone) around the central atom.\nElectron pairs repel each other and arrange themselves as far apart as possible to minimise repulsion.\nRepulsion decreases in the order lone pair–lone pair > lone pair–bond pair > bond pair–bond pair, so lone pairs distort the ideal bond angles."
    },
    {
      "id": "vsepr.p-case-shapes",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "VSEPR theory predicts shapes from the number of electron pairs around the central atom. With no lone pairs, 2 pairs give a linear shape, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal and 6 octahedral.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vsepr.p-case-shapes-1",
          "question": "The shape of $\\ce{SO3}$ (three double bonds, no lone pair on S) is",
          "options": [
            {
              "text": "pyramidal",
              "feedback": "No lone pair on S."
            },
            {
              "text": "trigonal planar",
              "correct": true,
              "feedback": "Three electron groups."
            },
            {
              "text": "tetrahedral",
              "feedback": "Three groups, not four."
            },
            {
              "text": "T-shaped",
              "feedback": "No lone pairs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-shapes-2",
          "question": "The shape of $\\ce{SiCl4}$ is",
          "options": [
            {
              "text": "square planar",
              "feedback": "Four pairs with no lone pairs are tetrahedral."
            },
            {
              "text": "tetrahedral",
              "correct": true,
              "feedback": "Four bond pairs."
            },
            {
              "text": "linear",
              "feedback": "Four bond pairs."
            },
            {
              "text": "trigonal planar",
              "feedback": "There are four pairs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-shapes-3",
          "question": "The shape of $\\ce{SF6}$ is",
          "options": [
            {
              "text": "tetrahedral",
              "feedback": "Six pairs."
            },
            {
              "text": "hexagonal planar",
              "feedback": "Six pairs point to the corners of an octahedron."
            },
            {
              "text": "octahedral",
              "correct": true,
              "feedback": "Six bond pairs."
            },
            {
              "text": "trigonal bipyramidal",
              "feedback": "That's five pairs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-shapes-4",
          "question": "The bond angle in a regular tetrahedral molecule is",
          "options": [
            {
              "text": "90°",
              "feedback": "That's octahedral."
            },
            {
              "text": "180°",
              "feedback": "That's linear."
            },
            {
              "text": "120°",
              "feedback": "That's trigonal planar."
            },
            {
              "text": "109.5°",
              "correct": true,
              "feedback": "That's the tetrahedral angle."
            }
          ]
        }
      ]
    },
    {
      "id": "vsepr.p-ar-water-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The H–O–H bond angle in water is less than 109.5°.\n**Reason (R):** Lone pair–lone pair repulsion is greater than bond pair–bond pair repulsion.",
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "vsepr.p-clf3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Predict the shape of $\\ce{ClF3}$ using VSEPR theory, and explain why its F–Cl–F angles are less than 90°.",
      "modelAnswer": "Chlorine has seven valence electrons; three are used in bonds with fluorine, leaving two lone pairs, so there are five electron pairs (sp³d), arranged as a trigonal bipyramid.\nThe two lone pairs take equatorial positions to minimise repulsion, so the three fluorines form a T shape.\nThe lone pairs repel the bond pairs more strongly than bond pairs repel each other, so the F–Cl–F angles close to slightly less than 90°."
    },
    {
      "id": "vsepr.p-vsepr-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using VSEPR theory, predict the shapes of $\\ce{NH4+}$, $\\ce{H2S}$, $\\ce{PH3}$, $\\ce{SF4}$ and $\\ce{BrF5}$, giving the numbers of bond pairs and lone pairs.",
      "modelAnswer": "$\\ce{NH4+}$: four bond pairs, no lone pair, so it is tetrahedral with angles of 109.5°.\n$\\ce{H2S}$: two bond pairs and two lone pairs, so it is bent (angle about 92°).\n$\\ce{PH3}$: three bond pairs and one lone pair, so it is trigonal pyramidal.\n$\\ce{SF4}$: four bond pairs and one lone pair, with the lone pair equatorial, giving a see-saw shape.\n$\\ce{BrF5}$: five bond pairs and one lone pair, arranged octahedrally, giving a square pyramidal shape."
    },
    {
      "id": "vsepr.p-h2s-angle",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The bond angle in $\\ce{H2S}$ (about 92°) is much smaller than in $\\ce{H2O}$ (104.5°). Explain.",
      "modelAnswer": "Sulphur is larger and less electronegative than oxygen, so the bonding pairs in $\\ce{H2S}$ are farther from the central atom and further apart.\nThis reduces bond pair–bond pair repulsion, so the lone pairs push the bonds closer together and the angle falls to about 92°."
    },
    {
      "id": "vsepr.p-case-lone-pairs",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "With five electron pairs around the central atom, the pairs form a trigonal bipyramid. Lone pairs always take the equatorial positions, where they have more room.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vsepr.p-case-lone-pairs-1",
          "question": "$\\ce{SF4}$ (4 bond pairs, 1 lone pair) has a",
          "options": [
            {
              "text": "trigonal bipyramidal shape",
              "feedback": "One pair is a lone pair."
            },
            {
              "text": "tetrahedral shape",
              "feedback": "There are five electron pairs."
            },
            {
              "text": "square planar shape",
              "feedback": "That needs six pairs."
            },
            {
              "text": "see-saw shape",
              "correct": true,
              "feedback": "One equatorial lone pair."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-lone-pairs-2",
          "question": "$\\ce{ClF3}$ (3 bond pairs, 2 lone pairs) has a",
          "options": [
            {
              "text": "pyramidal shape",
              "feedback": "There are five pairs."
            },
            {
              "text": "T shape",
              "correct": true,
              "feedback": "Two equatorial lone pairs."
            },
            {
              "text": "linear shape",
              "feedback": "That's three lone pairs."
            },
            {
              "text": "trigonal planar shape",
              "feedback": "The lone pairs distort it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-lone-pairs-3",
          "question": "$\\ce{XeF2}$ (2 bond pairs, 3 lone pairs) is",
          "options": [
            {
              "text": "tetrahedral",
              "feedback": "There are five pairs."
            },
            {
              "text": "linear",
              "correct": true,
              "feedback": "All three lone pairs are equatorial."
            },
            {
              "text": "bent",
              "feedback": "The lone pairs fill the equator."
            },
            {
              "text": "T-shaped",
              "feedback": "That's two lone pairs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vsepr.p-case-lone-pairs-4",
          "question": "Lone pairs occupy equatorial positions because there",
          "options": [
            {
              "text": "they form stronger bonds",
              "feedback": "Lone pairs don't form bonds."
            },
            {
              "text": "they are closer to the nucleus",
              "feedback": "It's about repulsion."
            },
            {
              "text": "bond pairs can't go",
              "feedback": "Bond pairs can be equatorial."
            },
            {
              "text": "they are at 90° to only two other pairs",
              "correct": true,
              "feedback": "Less repulsion than axial positions."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
