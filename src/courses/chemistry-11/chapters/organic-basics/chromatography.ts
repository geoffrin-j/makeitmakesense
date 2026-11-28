import type { Topic } from "../../schema";
import { ar } from "../shared";

export const chromatography: Topic = {
  id: "chromatography",
  title: "Chromatography",
  summary: "Black ink spreads into blue, purple and yellow on wet filter paper. Each dye travels at its own speed.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Put a dot of black sketch-pen ink near the bottom of a strip of filter paper and dip the edge in water.",
        "As the water creeps up, the dot separates into bands of blue, purple and yellow.",
      ],
      question: {
        kind: "mcq",
        id: "chromatography.ink",
        question: "Why do the colours separate?",
        options: [
          {
            text: "Each dye is carried by the water at a different rate, depending on how strongly it clings to the paper",
            correct: true,
            feedback: "Yes. That differential movement is the heart of chromatography.",
          },
          { text: "Water reacts with the ink to make new colours", feedback: "No reaction happens. The colours were all in the ink; they're just separated." },
          { text: "Heavier dyes sink to the bottom", feedback: "It's about attraction to the paper versus the solvent, not weight." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Chromatography",
      statement:
        "A technique for separating, purifying and identifying the components of a mixture, based on their different distribution between a **stationary phase** and a **mobile phase**. **Adsorption chromatography** (column, thin layer): components are adsorbed to different extents on silica gel or alumina. **Partition chromatography** (paper): components distribute differently between water held in the paper (stationary) and the moving solvent.",
    },
    {
      type: "chat",
      messages: [
        "In **column chromatography**, the mixture is added to the top of a column of adsorbent and solvent flows through. The least strongly adsorbed component comes out (elutes) first.",
        "In **thin layer chromatography (TLC)**, a thin coat of silica gel on a glass plate is the stationary phase. Each spot is described by its **retardation factor**: $R_f$ = distance moved by the substance ÷ distance moved by the solvent front.",
      ],
    },
    {
      type: "visual",
      visual: "tlc-plate",
      caption: "Let the solvent climb the plate. Each spot always covers the same fraction of the solvent's distance: that fraction is its Rf value.",
    },
    {
      type: "predict",
      messages: ["On a TLC plate, a spot moves 3.0 cm while the solvent front moves 6.0 cm."],
      question: {
        kind: "mcq",
        id: "chromatography.rf",
        question: "What is the $R_f$ value?",
        options: [
          { text: "0.5", correct: true, feedback: "Yes. 3.0 ÷ 6.0." },
          { text: "2.0", feedback: "Divide the spot's distance by the solvent's, not the other way round." },
          { text: "3.0", feedback: "Rf has no units: it's a ratio of two distances." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student reports $R_f$ = 1.3 for a spot."],
      question: {
        kind: "mcq",
        id: "chromatography.over1",
        question: "Is that possible?",
        options: [
          { text: "No: a substance can't travel further than the solvent front", correct: true, feedback: "Yes. Rf is always between 0 and 1." },
          { text: "Yes, for very fast-moving substances", feedback: "Substances are carried by the solvent, so they can never get ahead of it." },
        ],
      },
      after: ["Colourless spots are seen under UV light, in an iodine chamber (brown spots), or by spraying a reagent such as ninhydrin for amino acids."],
    },
    {
      type: "worked",
      problem: "On a TLC plate, the solvent front moves 6.0 cm. Spot A moves 2.4 cm and spot B moves 4.5 cm. Find the $R_f$ values and say which component is adsorbed more strongly.",
      steps: [
        "$R_f$ = distance moved by the substance ÷ distance moved by the solvent front.",
        "A: 2.4 ÷ 6.0 = 0.40. B: 4.5 ÷ 6.0 = 0.75.",
        "The lower $R_f$ means A spends more time stuck to the silica: it is adsorbed more strongly.",
      ],
      answer: "$R_f$(A) = 0.40, $R_f$(B) = 0.75; A is more strongly adsorbed. Comparing $R_f$ with a known sample (same solvent) helps identify a compound.",
    },
    {
      type: "explain-it",
      id: "chromatography.explain-column",
      prompt: "In column chromatography, why does one component come out of the column before another?",
      modelAnswer:
        "As the solvent (mobile phase) flows down, each component is repeatedly adsorbed on and released from the stationary adsorbent. A component that is weakly adsorbed spends more time in the moving solvent and travels faster, so it elutes first; a strongly adsorbed component is held back and elutes later.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "chromatography.exam-rf",
          question: "Define retardation factor ($R_f$).",
          modelAnswer: "Rf = distance moved by the substance from the baseline ÷ distance moved by the solvent front from the baseline.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "chromatography.exam-ar-column",
          question:
            "**Assertion (A):** In column chromatography, the least adsorbed component is eluted first.\n**Reason (R):** It is retained least by the stationary phase.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "chromatography.exam-paper",
          question: "Name the type of chromatography in paper chromatography and state the stationary and mobile phases.",
          modelAnswer: "Partition chromatography. Stationary phase: water trapped in the paper. Mobile phase: the solvent moving up the paper.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "chromatography.exam-tlc",
          question: "In thin layer chromatography, the stationary phase is usually:",
          options: [
            { text: "A thin layer of silica gel or alumina on a plate", correct: true, feedback: "Yes. The solvent is the mobile phase." },
            { text: "The solvent", feedback: "The solvent moves: it's the mobile phase." },
            { text: "Water trapped in paper", feedback: "That's paper chromatography." },
            { text: "Iodine vapour", feedback: "Iodine is used to make colourless spots visible." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Chromatography", meaning: "Separation based on differential distribution of components between a stationary and a mobile phase." },
        { term: "Adsorption chromatography", meaning: "Separation by different adsorption on a solid (silica gel, alumina): column, TLC." },
        { term: "Partition chromatography", meaning: "Separation by different distribution between two liquid phases: paper chromatography." },
        { term: "Retardation factor (Rf)", meaning: "Distance moved by substance ÷ distance moved by solvent front (0 ≤ Rf ≤ 1)." },
      ],
      formulas: [
        { tex: "R_f = \\dfrac{\\text{distance moved by substance}}{\\text{distance moved by solvent front}}", note: "No units.", units: "no unit; $0 < R_f < 1$" },
      ],
      points: [
        "Column: least adsorbed component elutes first.",
        "TLC: silica gel on glass plate.",
        "Paper: water in paper is stationary phase.",
        "Visualising spots: UV, iodine, ninhydrin (amino acids).",
      ],
      mistakes: [
        "Don't measure from the paper's edge; measure from the baseline.",
        "Don't give $R_f$ a unit or a value above 1.",
      ],
      examTips: [
        "Measure both distances from the baseline (where the spot was applied).",
        "Name the stationary and mobile phase for each type.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "chromatography.p-ar-rf",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** On a silica TLC plate, a less polar compound usually has a higher $R_f$ value.\n**Reason (R):** The $R_f$ value can be greater than 1.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: a spot can't move further than the solvent front, so Rf ≤ 1."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "chromatography.p-case-tlc",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A mixture of two dyes is spotted on a TLC plate and developed. The solvent front moves 6.0 cm from the starting line; dye A moves 2.0 cm and dye B moves 4.5 cm. The retardation factor $R_f$ = distance moved by the substance ÷ distance moved by the solvent.",
      "parts": [
        {
          "kind": "mcq",
          "id": "chromatography.p-case-tlc-1",
          "question": "The $R_f$ of dye A is",
          "options": [
            {
              "text": "2.0",
              "feedback": "Rf = 2.0/6.0."
            },
            {
              "text": "3.0",
              "feedback": "Divide by the solvent distance."
            },
            {
              "text": "0.75",
              "feedback": "That's dye B."
            },
            {
              "text": "0.33",
              "correct": true,
              "feedback": "2.0 ÷ 6.0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-tlc-2",
          "question": "The $R_f$ of dye B is",
          "options": [
            {
              "text": "0.33",
              "feedback": "That's A."
            },
            {
              "text": "1.33",
              "feedback": "Divide the dye distance by the solvent distance."
            },
            {
              "text": "4.5",
              "feedback": "Rf = 4.5/6.0."
            },
            {
              "text": "0.75",
              "correct": true,
              "feedback": "4.5 ÷ 6.0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-tlc-3",
          "question": "Which dye is held more strongly by the stationary phase?",
          "options": [
            {
              "text": "Neither",
              "feedback": "A is held more."
            },
            {
              "text": "Dye B",
              "feedback": "B moved further: it's held less."
            },
            {
              "text": "Both equally",
              "feedback": "They moved different distances."
            },
            {
              "text": "Dye A",
              "correct": true,
              "feedback": "It moved less."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-tlc-4",
          "question": "Colourless compounds on a TLC plate can be seen by",
          "options": [
            {
              "text": "heating the plate red-hot",
              "feedback": "That would destroy it."
            },
            {
              "text": "UV light or iodine vapour",
              "correct": true,
              "feedback": "Spots glow or turn brown."
            },
            {
              "text": "they can't be seen",
              "feedback": "UV or iodine shows them."
            },
            {
              "text": "adding water",
              "feedback": "Use UV or iodine."
            }
          ]
        }
      ]
    },
    {
      "id": "chromatography.p-rf-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The $R_f$ value of a compound is",
      "options": [
        {
          "text": "time taken to reach the top",
          "feedback": "It's a ratio of distances."
        },
        {
          "text": "the compound's boiling point",
          "feedback": "It's a ratio of distances."
        },
        {
          "text": "distance moved by the solvent ÷ distance moved by the compound",
          "feedback": "That's upside down."
        },
        {
          "text": "distance moved by the compound ÷ distance moved by the solvent",
          "correct": true,
          "feedback": "Always between 0 and 1."
        }
      ]
    },
    {
      "id": "chromatography.p-rf-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In a paper chromatogram the solvent moves 8.0 cm and a spot moves 3.6 cm. Find the $R_f$ value. Why can $R_f$ never exceed 1?",
      "modelAnswer": "The retardation factor is $3.6/8.0 = 0.45$.\nA compound is carried by the solvent and can't move further than the solvent front, so its distance is never more than the solvent's."
    },
    {
      "id": "chromatography.p-case-column",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Chromatography separates a mixture using a stationary phase and a mobile phase. In column chromatography, a glass column is packed with alumina or silica gel (stationary), the mixture is added at the top, and a solvent (mobile) flows down.",
      "parts": [
        {
          "kind": "mcq",
          "id": "chromatography.p-case-column-1",
          "question": "The component that comes out of the column first is",
          "options": [
            {
              "text": "the one adsorbed most strongly",
              "feedback": "That one stays longest."
            },
            {
              "text": "the one adsorbed least strongly",
              "correct": true,
              "feedback": "It's carried fastest by the solvent."
            },
            {
              "text": "always the coloured one",
              "feedback": "It depends on adsorption."
            },
            {
              "text": "always the heaviest",
              "feedback": "It depends on adsorption."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-column-2",
          "question": "Column and thin-layer chromatography are both based on",
          "options": [
            {
              "text": "partition only",
              "feedback": "Paper chromatography uses partition."
            },
            {
              "text": "sublimation",
              "feedback": "It's adsorption."
            },
            {
              "text": "distillation",
              "feedback": "It's adsorption."
            },
            {
              "text": "adsorption",
              "correct": true,
              "feedback": "Components are adsorbed to different extents."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-column-3",
          "question": "In paper chromatography, the stationary phase is",
          "options": [
            {
              "text": "air",
              "feedback": "It's water in the paper."
            },
            {
              "text": "the solvent",
              "feedback": "That's the mobile phase."
            },
            {
              "text": "water held in the paper",
              "correct": true,
              "feedback": "It's partition chromatography."
            },
            {
              "text": "the paper's cellulose surface acting as an adsorbent",
              "feedback": "It's water trapped in the paper."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "chromatography.p-case-column-4",
          "question": "Chromatography is especially useful when the components",
          "options": [
            {
              "text": "are all gases",
              "feedback": "It's for small amounts and similar properties."
            },
            {
              "text": "have very different boiling points",
              "feedback": "Distillation would do."
            },
            {
              "text": "are metals",
              "feedback": "It's for organic mixtures."
            },
            {
              "text": "are present in small amounts or have similar properties",
              "correct": true,
              "feedback": "Other methods fail then."
            }
          ]
        }
      ]
    },
    {
      "id": "chromatography.p-types",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is the principle of chromatography? (b) Describe adsorption and partition chromatography, giving one example of each. (c) How is the $R_f$ value used?",
      "modelAnswer": "(a) Chromatography separates components of a mixture because they distribute differently between a stationary phase and a moving phase.\n(b) In adsorption chromatography, components are adsorbed to different extents on a solid such as silica gel or alumina.\nColumn chromatography and thin-layer chromatography (TLC) are both examples of adsorption chromatography.\nIn partition chromatography, components divide between two liquids; paper chromatography is an example, with water held in the paper as the stationary phase.\n(c) The $R_f$ value, the distance moved by a spot over the distance moved by the solvent, is fixed for a compound in a given solvent, so it helps identify the compound."
    },
    {
      "id": "chromatography.p-ar-same-rf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Two compounds that have the same $R_f$ value in one solvent must be identical.\n**Reason (R):** The $R_f$ value of a compound depends on the solvent used.",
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
          "feedback": "A is false: different compounds can match in one solvent; checking in another solvent tells them apart."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
