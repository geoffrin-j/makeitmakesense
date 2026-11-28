import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bindingEnergy: Topic = {
  id: "binding-energy",
  title: "Binding energy per nucleon",
  summary: "One graph explains why stars shine by fusing hydrogen and why reactors run by splitting uranium: both climb towards iron.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Uranium-238 has a total binding energy of about 1800 MeV; iron-56, only about 490 MeV."],
      question: {
        kind: "mcq",
        id: "binding-energy.which",
        question: "Which nucleus is more tightly bound?",
        options: [
          {
            text: "Iron-56: its binding energy per nucleon (about 8.8 MeV) is higher than uranium's (about 7.6 MeV)",
            correct: true,
            feedback: "Yes. Total binding energy grows with size; stability is measured per nucleon.",
          },
          { text: "Uranium-238, since its total is bigger", feedback: "Uranium has many more nucleons. Divide by A to compare." },
          { text: "They're equally stable", feedback: "Per nucleon, iron is more tightly bound." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Binding energy per nucleon",
      statement: "The average energy needed to remove a nucleon from the nucleus: total binding energy divided by the mass number. It measures how tightly bound a nucleus is.",
      formula: "E_{bn} = \\frac{E_b}{A}",
    },
    {
      type: "visual",
      visual: "binding-energy",
      caption: "Move along the curve. Where is it highest? Which nuclei can release energy by fusing, and which by splitting?",
    },
    {
      type: "chat",
      messages: [
        "Features of the curve: (i) for middle mass numbers, 30 < A < 170, $E_{bn}$ is nearly **constant at about 8 MeV**; (ii) it peaks at about 8.75 MeV near **A = 56** (iron); (iii) it is **lower for light nuclei** (A < 30) and **falls slowly for heavy nuclei** (A > 170), to about 7.6 MeV for uranium.",
        "The flat middle shows the nuclear force is short-ranged: a nucleon only attracts its near neighbours, so adding more nucleons doesn't make each one more tightly bound (**saturation**).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "binding-energy.release",
        question: "A heavy nucleus (A = 240, about 7.6 MeV per nucleon) splits into two of A = 120 (about 8.5 MeV per nucleon). What happens?",
        options: [
          {
            text: "Energy is released, about 0.9 MeV × 240 ≈ 216 MeV",
            correct: true,
            feedback: "Yes. The products are more tightly bound; the gain in binding energy is released. That's fission.",
          },
          { text: "Energy must be supplied", feedback: "The fragments are more tightly bound, so energy is given out." },
          { text: "No energy change", feedback: "E_bn rises from 7.6 to 8.5 MeV: energy is released." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Energy from nuclei",
      statement:
        "Energy is released whenever nuclei change into more tightly bound ones (higher $E_{bn}$). **Fission:** a very heavy nucleus splits into two middle-mass nuclei. **Fusion:** light nuclei join to form a heavier one. Both move towards the peak near iron.",
    },
    {
      type: "trap",
      messages: ["Someone suggests getting energy by fusing two iron-56 nuclei."],
      question: {
        kind: "mcq",
        id: "binding-energy.iron",
        question: "Would it work?",
        options: [
          { text: "No: iron is at the peak, so fusing it would need energy, not release it", correct: true, feedback: "Yes. Beyond A ≈ 56, heavier nuclei are less tightly bound per nucleon." },
          { text: "Yes: all fusion releases energy", feedback: "Only fusion of light nuclei, up to about iron." },
          { text: "Yes, but less than hydrogen", feedback: "It would absorb energy." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The binding energy of $^{56}_{26}$Fe is 492 MeV. Find its binding energy per nucleon, and compare with $^{4}_{2}$He (28.3 MeV).",
      steps: [
        "Fe: $E_{bn} = \\frac{492}{56}$ $\\approx 8.79$ MeV per nucleon.",
        "He: $\\frac{28.3}{4}$ $\\approx 7.07$ MeV per nucleon.",
      ],
      answer: "Fe 8.79 MeV, He 7.07 MeV per nucleon: iron is more tightly bound.",
    },
    {
      type: "explain-it",
      id: "binding-energy.explain-curve",
      prompt: "Describe the main features of the binding energy per nucleon curve and explain how it shows that both fission and fusion can release energy.",
      modelAnswer:
        "The binding energy per nucleon is small for light nuclei, rises steeply to a maximum of about 8.75 MeV near A = 56 (iron), stays nearly constant at about 8 MeV for 30 < A < 170, and falls slowly to about 7.6 MeV for the heaviest nuclei like uranium. Energy is released whenever nuclei change into ones with higher binding energy per nucleon. So when a heavy nucleus splits into two middle-mass nuclei (fission), or when light nuclei join to form a heavier one (fusion), the products are more tightly bound and energy is released.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "binding-energy.exam-peak",
          question: "Near which mass number is the binding energy per nucleon greatest?",
          modelAnswer: "Near A = 56 (iron), about 8.75 MeV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "binding-energy.exam-ar-constant",
          question:
            "**Assertion (A):** The binding energy per nucleon is nearly constant for 30 < A < 170.\n**Reason (R):** The nuclear force is short-ranged, so each nucleon interacts only with its nearest neighbours.",
          options: ar(0, [
            "Correct. Saturation of the short-range force.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "binding-energy.exam-fission",
          question: "Using E_bn ≈ 7.6 MeV for A = 240 and 8.5 MeV for A = 120, estimate the energy released when an A = 240 nucleus splits into two A = 120 nuclei.",
          modelAnswer: "The gain in binding energy per nucleon is 8.5 − 7.6 = 0.9 MeV.\nFor 240 nucleons the energy released is 240 × 0.9 ≈ 216 MeV.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "binding-energy.exam-stable",
          question: "Of these, which is most stable?",
          options: [
            { text: "⁵⁶Fe (8.79 MeV/nucleon)", correct: true, feedback: "Highest binding energy per nucleon." },
            { text: "²³⁸U (7.57 MeV/nucleon)", feedback: "Lower per nucleon." },
            { text: "⁴He (7.07 MeV/nucleon)", feedback: "Lower per nucleon." },
            { text: "²H (1.11 MeV/nucleon)", feedback: "Very loosely bound." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Binding energy per nucleon", meaning: "The total binding energy of a nucleus divided by its mass number; a measure of its stability." }],
      formulas: [{ tex: "E_{bn} = \\frac{E_b}{A}", note: "MeV per nucleon." }],
      points: [
        "Peak ≈ 8.75 MeV near A = 56; ≈ 8 MeV for 30 < A < 170; ≈ 7.6 MeV for U.",
        "Flat region: nuclear force is short-ranged and saturates.",
        "Fission (heavy → middle) and fusion (light → heavier) both release energy.",
        "A = 240 → 2 × 120: about 200 MeV released.",
      ],
      mistakes: ["Don't judge stability by total binding energy: use per nucleon."],
      examTips: ["Sketch the curve with the peak, the flat region and the two ends labelled."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "binding-energy.p-ar-fe",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Iron-56 is one of the most stable nuclei.\n**Reason (R):** Its binding energy per nucleon is close to the maximum value on the binding energy curve.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. About 8.8 MeV per nucleon, near the peak."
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
      "id": "binding-energy.p-case-curve",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The graph of binding energy per nucleon against mass number rises steeply for light nuclei, reaches about 8.75 MeV near A = 56, stays near 8 MeV for 30 < A < 170, and falls to about 7.6 MeV for uranium. The figure shows the graph.",
      "parts": [
        {
          "kind": "mcq",
          "id": "binding-energy.p-case-curve-1",
          "question": "The most tightly bound nuclei are near",
          "options": [
            {
              "text": "A = 1",
              "feedback": "A single nucleon has no binding energy."
            },
            {
              "text": "A = 238",
              "feedback": "Uranium is lower."
            },
            {
              "text": "A = 4",
              "feedback": "Light nuclei are less tightly bound."
            },
            {
              "text": "A = 56",
              "correct": true,
              "feedback": "The peak."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "binding-energy.p-case-curve-2",
          "question": "Energy is released when a heavy nucleus",
          "options": [
            {
              "text": "stays as it is",
              "feedback": "No change, no energy."
            },
            {
              "text": "absorbs more nucleons",
              "feedback": "That moves away from the peak."
            },
            {
              "text": "fuses with another heavy nucleus",
              "feedback": "That moves further from the peak."
            },
            {
              "text": "splits into middle-mass nuclei",
              "correct": true,
              "feedback": "Fission moves towards the peak."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "binding-energy.p-case-curve-3",
          "question": "The flat middle region shows that the nuclear force",
          "options": [
            {
              "text": "depends on charge",
              "feedback": "It's charge independent."
            },
            {
              "text": "is repulsive",
              "feedback": "It binds the nucleus."
            },
            {
              "text": "is long-ranged",
              "feedback": "Then E_bn would keep rising."
            },
            {
              "text": "is short-ranged and saturates",
              "correct": true,
              "feedback": "Each nucleon binds only to neighbours."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "binding-energy.p-case-curve-4",
          "question": "Light nuclei release energy by",
          "options": [
            {
              "text": "absorbing photons",
              "feedback": "Fusion releases energy."
            },
            {
              "text": "fusing",
              "correct": true,
              "feedback": "They climb towards the peak."
            },
            {
              "text": "splitting",
              "feedback": "That moves away from the peak."
            },
            {
              "text": "emitting electrons",
              "feedback": "That's beta decay."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of binding energy per nucleon (MeV) against mass number A from 0 to 240: rising steeply from about 1 MeV for A = 2 to about 8 MeV by A = 20, peaking at about 8.8 MeV near A = 56, then falling slowly to about 7.6 MeV at A = 238.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "A",
              "max": 240,
              "ticks": [
                0,
                56,
                120,
                180,
                240
              ]
            },
            "y": {
              "label": "B.E./A (MeV)",
              "max": 9.5,
              "ticks": [
                2,
                4,
                6,
                8
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    2,
                    1.1
                  ],
                  [
                    4,
                    7.07
                  ],
                  [
                    12,
                    7.68
                  ],
                  [
                    20,
                    8.03
                  ],
                  [
                    40,
                    8.55
                  ],
                  [
                    56,
                    8.79
                  ],
                  [
                    90,
                    8.71
                  ],
                  [
                    120,
                    8.5
                  ],
                  [
                    160,
                    8.2
                  ],
                  [
                    200,
                    7.9
                  ],
                  [
                    238,
                    7.57
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  62,
                  7.6
                ],
                "text": "Fe-56"
              },
              {
                "at": [
                  190,
                  6.3
                ],
                "text": "U-238"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "binding-energy.p-full-curve",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the binding energy per nucleon curve and explain how it accounts for the energy released in fission and fusion.",
      "modelAnswer": "The binding energy per nucleon rises steeply for light nuclei, reaches a maximum of about 8.75 MeV near A = 56 and stays near 8 MeV for 30 < A < 170.\nIt falls slowly for heavy nuclei, to about 7.6 MeV for uranium.\nThe flat middle region shows that the nuclear force is short-ranged and saturates.\nWhen a heavy nucleus splits into two middle-mass nuclei (fission), the products are more tightly bound, so energy is released (about 200 MeV for uranium).\nWhen light nuclei fuse into a heavier one (fusion), the product is more tightly bound, so energy is released too."
    },
    {
      "id": "binding-energy.p-u238",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "²³⁸U has a binding energy of about 1784 MeV. Its binding energy per nucleon is about",
      "options": [
        {
          "text": "19.4 MeV",
          "feedback": "Divide by A = 238, not Z = 92."
        },
        {
          "text": "8.8 MeV",
          "feedback": "That's iron."
        },
        {
          "text": "7.5 MeV",
          "correct": true,
          "feedback": "1784/238."
        },
        {
          "text": "1784 MeV",
          "feedback": "That's the total."
        }
      ]
    },
    {
      "id": "binding-energy.p-ar-light",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Fusion of two light nuclei releases energy.\n**Reason (R):** Light nuclei have a lower binding energy per nucleon than the slightly heavier nucleus they form.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The product is more tightly bound."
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
      "id": "binding-energy.p-full-be-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Define binding energy per nucleon. Using E_bn ≈ 7.6 MeV (A = 238), 8.5 MeV (A ≈ 120), 7.07 MeV (⁴He) and 1.11 MeV (²H), explain why both fission of uranium and fusion of deuterium release energy. Estimate the energy released when two deuterons form helium-4.",
      "modelAnswer": "The binding energy per nucleon is the total binding energy of a nucleus divided by its mass number, a measure of how tightly each nucleon is bound.\nEnergy is released when nuclei change into ones with higher binding energy per nucleon, since the extra binding energy is given out.\nIn fission, uranium (7.6 MeV) splits into fragments of about 8.5 MeV per nucleon, releasing about 0.9 MeV × 238 ≈ 200 MeV.\nIn fusion, deuterons (1.11 MeV per nucleon) become helium-4 (7.07 MeV per nucleon).\nTwo deuterons have 4 × 1.11 = 4.44 MeV of binding energy and helium-4 has 28.3 MeV, so about 28.3 − 4.4 ≈ 23.8 MeV is released."
    },
  ],
  // practice-bank:end
};
