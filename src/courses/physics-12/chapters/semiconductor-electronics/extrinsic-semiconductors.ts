import type { Topic } from "../../schema";
import { ar } from "../shared";

export const extrinsicSemiconductors: Topic = {
  id: "extrinsic-semiconductors",
  title: "Extrinsic semiconductors: n-type and p-type",
  summary: "Add one arsenic atom per million silicon atoms and the conductivity can rise by a factor of millions. That's doping.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Pure silicon at room temperature has only about 1.5 × 10¹⁶ free electrons per m³, compared with about 10²⁹ per m³ in copper."],
      question: {
        kind: "mcq",
        id: "extrinsic-semiconductors.why-dope",
        question: "How can chip makers make silicon conduct much better without heating it?",
        options: [
          {
            text: "Add a tiny amount of a suitable impurity (doping)",
            correct: true,
            feedback: "Yes. A few impurity atoms per million can supply far more carriers than thermal generation does.",
          },
          { text: "Make the crystal larger", feedback: "Size doesn't change the carrier density. Impurities do." },
          { text: "Apply a much larger voltage", feedback: "That doesn't change the number of carriers. Doping does." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A semiconductor with a deliberately added impurity (a **dopant**) is **extrinsic**. The dopant atoms must be about the same size as the host atoms, so they fit in the crystal without distorting it.",
      ],
    },
    {
      type: "name-it",
      term: "n-type semiconductor",
      statement:
        "Dope Si or Ge with a **pentavalent** element (five valence electrons): arsenic (As), antimony (Sb) or phosphorus (P). Four electrons form bonds; the fifth is very weakly bound (about 0.01–0.05 eV) and easily freed. The dopant is a **donor**. Free electrons become the **majority carriers**, holes the **minority carriers**: $n_e \\gg n_h$.",
    },
    {
      type: "name-it",
      term: "p-type semiconductor",
      statement:
        "Dope with a **trivalent** element (three valence electrons): boron (B), aluminium (Al) or indium (In). One bond is left one electron short: a hole, which a neighbouring electron can fill. The dopant is an **acceptor**. Holes are the **majority carriers**: $n_h \\gg n_e$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "extrinsic-semiconductors.neutral",
        question: "An n-type semiconductor has many more free electrons than holes. Is it negatively charged?",
        options: [
          {
            text: "No: it is electrically neutral; each extra electron came from a neutral donor atom, which becomes a positive ion",
            correct: true,
            feedback: "Yes. Total charge is unchanged by doping: free electrons are balanced by fixed positive donor ions.",
          },
          { text: "Yes, slightly negative", feedback: "Every free electron has a matching positive donor ion." },
          { text: "Yes, strongly negative", feedback: "The crystal stays neutral overall." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mass action law",
      statement: "In thermal equilibrium, in both intrinsic and extrinsic semiconductors, the product of the electron and hole densities equals $n_i^2$. Adding donors raises $n_e$ and lowers $n_h$ (more recombination).",
      formula: "n_e n_h = n_i^2",
    },
    {
      type: "trap",
      messages: ["Silicon has n_i = 1.5 × 10¹⁶ m⁻³. It's doped with 5 × 10²² m⁻³ arsenic atoms (about 1 per million silicon atoms)."],
      question: {
        kind: "mcq",
        id: "extrinsic-semiconductors.holes",
        question: "Roughly how many holes per m³ are there now?",
        options: [
          { text: "4.5 × 10⁹", correct: true, feedback: "Yes. n_e ≈ 5 × 10²²; n_h = n_i²/n_e = 2.25 × 10³²/5 × 10²² = 4.5 × 10⁹ m⁻³: far fewer than before doping." },
          { text: "1.5 × 10¹⁶, unchanged", feedback: "Doping changes both densities: n_e n_h = n_i²." },
          { text: "5 × 10²²", feedback: "That's n_e. Holes become minority carriers." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Pure silicon at 300 K has $n_i$ = 1.5 × 10¹⁶ m⁻³. It is doped with 3 × 10²¹ m⁻³ phosphorus atoms. Find the electron and hole concentrations, and say what type the semiconductor is.",
      steps: [
        "Each phosphorus atom (group 15) donates one electron, and $3 \\times 10^{21} \\gg n_i$, so $n_e \\approx 3 \\times 10^{21}$ m⁻³.",
        "$n_h = \\frac{n_i^2}{n_e}$ $= \\frac{(1.5 \\times 10^{16})^2}{3 \\times 10^{21}}$ $= 7.5 \\times 10^{10}$ m⁻³.",
        "$n_e \\gg n_h$: an n-type semiconductor. Doping raised the electrons and pushed the holes far below $n_i$.",
      ],
      answer: "n_e ≈ 3 × 10²¹ m⁻³, n_h = 7.5 × 10¹⁰ m⁻³; n-type.",
    },
    {
      type: "explain-it",
      id: "extrinsic-semiconductors.explain",
      prompt: "Explain how n-type and p-type semiconductors are formed, naming the majority carriers in each.",
      modelAnswer:
        "An n-type semiconductor is made by doping pure Si or Ge with a pentavalent impurity such as arsenic, antimony or phosphorus. Four of the impurity's five valence electrons form covalent bonds; the fifth is very loosely bound and becomes free easily, so electrons are the majority carriers and the impurity is called a donor. A p-type semiconductor is made by doping with a trivalent impurity such as boron, aluminium or indium. It forms only three bonds, leaving a hole in the fourth, so holes are the majority carriers and the impurity is called an acceptor. Both remain electrically neutral overall.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "extrinsic-semiconductors.exam-dopant",
          question: "Name a dopant that makes silicon a p-type semiconductor.",
          modelAnswer: "A trivalent element such as boron, aluminium or indium.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "extrinsic-semiconductors.exam-ar-neutral",
          question:
            "**Assertion (A):** An n-type semiconductor is electrically neutral.\n**Reason (R):** The extra free electrons are balanced by the positive charges of the ionised donor atoms.",
          options: ar(0, [
            "Correct. Doping adds no net charge.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "extrinsic-semiconductors.exam-compute",
          question: "A pure Si crystal (n_i = 1.5 × 10¹⁶ m⁻³) is doped with 4 × 10²² m⁻³ boron atoms. Find the hole and electron densities. Is it n-type or p-type?",
          modelAnswer: "Each boron atom provides a hole, so n_h ≈ 4 × 10²² m⁻³.\nn_e = n_i²/n_h = (1.5 × 10¹⁶)²/(4 × 10²²) ≈ 5.6 × 10⁹ m⁻³; holes dominate, so it is p-type.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "extrinsic-semiconductors.exam-majority",
          question: "In a p-type semiconductor, the minority carriers are:",
          options: [
            { text: "electrons", correct: true, feedback: "Yes. Holes are the majority." },
            { text: "holes", feedback: "Holes are the majority in p-type." },
            { text: "acceptor ions", feedback: "Ions are fixed: they don't carry current." },
            { text: "protons", feedback: "Protons don't move through the crystal." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Doping", meaning: "Adding a small, controlled amount of a suitable impurity to a pure semiconductor to increase its conductivity." },
        { term: "Donor / acceptor", meaning: "A pentavalent impurity that gives free electrons / a trivalent impurity that creates holes." },
        { term: "Majority / minority carriers", meaning: "The more / less numerous charge carriers in an extrinsic semiconductor." },
      ],
      formulas: [{ tex: "n_e n_h = n_i^2", note: "Thermal equilibrium (mass action law)." }],
      points: [
        "n-type: pentavalent (As, Sb, P); majority electrons; n_e ≫ n_h.",
        "p-type: trivalent (B, Al, In); majority holes; n_h ≫ n_e.",
        "Both are electrically neutral.",
        "Dopant atoms must be similar in size to the host atoms.",
      ],
      mistakes: ["Don't say n-type is negatively charged.", "Don't mix up donors (pentavalent) and acceptors (trivalent)."],
      examTips: ["Find the majority density from the dopant, then the minority from n_i²."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "extrinsic-semiconductors.p-donor",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To make n-type silicon, it is doped with",
      "options": [
        {
          "text": "more silicon",
          "feedback": "That keeps it intrinsic."
        },
        {
          "text": "a pentavalent element such as arsenic",
          "correct": true,
          "feedback": "It donates its fifth electron."
        },
        {
          "text": "a metal such as copper",
          "feedback": "Dopants must be pentavalent or trivalent."
        },
        {
          "text": "a trivalent element such as boron",
          "feedback": "That makes p-type."
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-ar-negative",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** An n-type semiconductor carries a net negative charge.\n**Reason (R):** In an n-type semiconductor, holes are the majority carriers.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: it's neutral."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: n-type is neutral, and electrons are its majority carriers."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "extrinsic-semiconductors.p-two-types",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the majority carriers and one dopant for (a) n-type, (b) p-type silicon.",
      "modelAnswer": "(a) In n-type silicon the majority carriers are electrons; a dopant is arsenic (or phosphorus, antimony).\n(b) In p-type silicon the majority carriers are holes; a dopant is boron (or aluminium, indium)."
    },
    {
      "id": "extrinsic-semiconductors.p-n-formation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain how arsenic doping produces an n-type semiconductor.",
      "modelAnswer": "Arsenic is pentavalent: it has five valence electrons, while silicon has four.\nWhen an arsenic atom replaces a silicon atom, four of its electrons form covalent bonds with the neighbouring silicon atoms.\nThe fifth electron is very weakly bound and is easily freed at room temperature, so free electrons become the majority carriers."
    },
    {
      "id": "extrinsic-semiconductors.p-case-doping",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A chip maker dopes pure silicon (5 × 10²⁸ atoms m⁻³, n_i = 1.5 × 10¹⁶ m⁻³) with phosphorus at 1 part per million.",
      "parts": [
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-doping-1",
          "question": "Phosphorus is",
          "options": [
            {
              "text": "trivalent, an acceptor",
              "feedback": "Phosphorus has five."
            },
            {
              "text": "pentavalent, a donor",
              "correct": true,
              "feedback": "Five valence electrons."
            },
            {
              "text": "a metal dopant",
              "feedback": "It's a pentavalent donor."
            },
            {
              "text": "tetravalent like silicon",
              "feedback": "It has one more."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-doping-2",
          "question": "The density of donor atoms is",
          "options": [
            {
              "text": "1.5 × 10¹⁶ m⁻³",
              "feedback": "That's n_i."
            },
            {
              "text": "5 × 10³⁴ m⁻³",
              "feedback": "Multiply by 10⁻⁶."
            },
            {
              "text": "5 × 10²² m⁻³",
              "correct": true,
              "feedback": "5 × 10²⁸ × 10⁻⁶."
            },
            {
              "text": "5 × 10²⁸ m⁻³",
              "feedback": "That's all silicon atoms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-doping-3",
          "question": "The doped silicon is",
          "options": [
            {
              "text": "intrinsic",
              "feedback": "It's doped."
            },
            {
              "text": "an insulator",
              "feedback": "It conducts better."
            },
            {
              "text": "n-type",
              "correct": true,
              "feedback": "Majority electrons."
            },
            {
              "text": "p-type",
              "feedback": "Phosphorus is a donor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-doping-4",
          "question": "The minority carriers are",
          "options": [
            {
              "text": "holes",
              "correct": true,
              "feedback": "Electrons are the majority."
            },
            {
              "text": "electrons",
              "feedback": "Electrons are the majority."
            },
            {
              "text": "none",
              "feedback": "Some holes remain."
            },
            {
              "text": "phosphorus ions",
              "feedback": "Ions are fixed."
            }
          ]
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-types-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain how n-type and p-type semiconductors are made, naming the dopants and the majority and minority carriers in each, and state the relation between n_e, n_h and n_i.",
      "modelAnswer": "An n-type semiconductor is made by doping Si or Ge with a pentavalent impurity such as arsenic, antimony or phosphorus; the fifth electron of each dopant atom is easily freed, so the dopant is a donor.\nIn n-type material electrons are the majority carriers and holes the minority carriers.\nA p-type semiconductor is made by doping with a trivalent impurity such as boron, aluminium or indium, which leaves a hole in one bond, so the dopant is an acceptor.\nIn p-type material holes are the majority carriers and electrons the minority carriers.\nIn thermal equilibrium n_e n_h = n_i², and both types remain electrically neutral."
    },
    {
      "id": "extrinsic-semiconductors.p-minority-n",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In an n-type semiconductor, the minority carriers are",
      "options": [
        {
          "text": "electrons",
          "feedback": "Electrons are the majority in n-type."
        },
        {
          "text": "donor ions",
          "feedback": "They are fixed."
        },
        {
          "text": "holes",
          "correct": true,
          "feedback": "Electrons are the majority."
        },
        {
          "text": "protons",
          "feedback": "They don't move."
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-ar-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A p-type semiconductor is electrically neutral.\n**Reason (R):** Each hole is balanced by a fixed negatively charged acceptor ion.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Doping adds no net charge."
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
      "id": "extrinsic-semiconductors.p-holes-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Silicon (n_i = 1.5 × 10¹⁶ m⁻³) is doped with 5 × 10²² m⁻³ arsenic atoms. Find the electron and hole densities.",
      "modelAnswer": "Each arsenic atom gives one free electron, so n_e ≈ 5 × 10²² m⁻³.\nn_h = n_i²/n_e = (1.5 × 10¹⁶)²/(5 × 10²²) = 4.5 × 10⁹ m⁻³."
    },
    {
      "id": "extrinsic-semiconductors.p-p-formation",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how boron doping makes p-type silicon, and why boron is called an acceptor.",
      "modelAnswer": "Boron is trivalent: it has only three valence electrons, while silicon needs four for bonding.\nWhen a boron atom replaces a silicon atom, it forms three covalent bonds, leaving one bond short of an electron: a hole.\nA neighbouring electron can move into this hole, which the boron atom accepts, becoming a negative ion; so boron is an acceptor and holes are the majority carriers."
    },
    {
      "id": "extrinsic-semiconductors.p-case-mass-action",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³. Sample A is doped with 10²¹ m⁻³ boron atoms; sample B with 5 × 10²² m⁻³ arsenic atoms.",
      "parts": [
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-mass-action-1",
          "question": "Sample A is",
          "options": [
            {
              "text": "a metal",
              "feedback": "It's a doped semiconductor."
            },
            {
              "text": "intrinsic",
              "feedback": "It's doped."
            },
            {
              "text": "n-type",
              "feedback": "Boron makes p-type."
            },
            {
              "text": "p-type",
              "correct": true,
              "feedback": "Boron is an acceptor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-mass-action-2",
          "question": "In sample A, the electron density is about",
          "options": [
            {
              "text": "zero",
              "feedback": "Some electrons remain."
            },
            {
              "text": "2.25 × 10¹¹ m⁻³",
              "correct": true,
              "feedback": "n_i²/n_h = 2.25 × 10³²/10²¹."
            },
            {
              "text": "10²¹ m⁻³",
              "feedback": "That's the hole density."
            },
            {
              "text": "1.5 × 10¹⁶ m⁻³",
              "feedback": "Doping changes both."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-mass-action-3",
          "question": "In sample B, the hole density is about",
          "options": [
            {
              "text": "5 × 10²² m⁻³",
              "feedback": "That's n_e."
            },
            {
              "text": "2.25 × 10³² m⁻³",
              "feedback": "That's n_i²."
            },
            {
              "text": "4.5 × 10⁹ m⁻³",
              "correct": true,
              "feedback": "n_i²/n_e."
            },
            {
              "text": "1.5 × 10¹⁶ m⁻³",
              "feedback": "Holes are suppressed by doping."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-mass-action-4",
          "question": "The relation used is",
          "options": [
            {
              "text": "n_e + n_h = n_i",
              "feedback": "It's the product."
            },
            {
              "text": "n_e/n_h = n_i",
              "feedback": "It's n_e n_h = n_i²."
            },
            {
              "text": "n_e = n_h",
              "feedback": "Only for intrinsic."
            },
            {
              "text": "n_e n_h = n_i²",
              "correct": true,
              "feedback": "Mass action law."
            }
          ]
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-ge-holes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Germanium (n_i ≈ 2.4 × 10¹⁹ m⁻³) is doped with 10²³ m⁻³ donor atoms. The hole density is about",
      "options": [
        {
          "text": "2.4 × 10¹⁹ m⁻³",
          "feedback": "Doping reduces the hole density."
        },
        {
          "text": "10²³ m⁻³",
          "feedback": "That's n_e."
        },
        {
          "text": "5.8 × 10³⁸ m⁻³",
          "feedback": "That's n_i²."
        },
        {
          "text": "5.8 × 10¹⁵ m⁻³",
          "correct": true,
          "feedback": "n_i²/n_e = 5.76 × 10³⁸/10²³."
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-ar-size",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Dopant atoms should be about the same size as the host semiconductor atoms.\n**Reason (R):** Dopant atoms must not distort the crystal lattice of the host.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Similar size lets them fit without distortion."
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
      "id": "extrinsic-semiconductors.p-temp-extrinsic",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "At very high temperatures an extrinsic semiconductor behaves like an intrinsic one. Why?",
      "modelAnswer": "At high temperatures very many electron–hole pairs are created thermally, so n_i becomes much larger than the dopant concentration.\nThe carriers from doping are then negligible, and n_e ≈ n_h, as in an intrinsic semiconductor."
    },
    {
      "id": "extrinsic-semiconductors.p-conductivity",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a doped semiconductor conducts far better than a pure one, using silicon doped at 1 part per million (5 × 10²² m⁻³ donors) with n_i = 1.5 × 10¹⁶ m⁻³.",
      "modelAnswer": "Each donor atom provides a free electron, so n_e ≈ 5 × 10²² m⁻³, while pure silicon has only 1.5 × 10¹⁶ m⁻³.\nThat is about 3 × 10⁶ times as many electrons, so the conductivity rises by a similar factor.\nThe hole density falls to n_i²/n_e = 4.5 × 10⁹ m⁻³, so electrons carry almost all the current."
    },
    {
      "id": "extrinsic-semiconductors.p-case-chip",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A transistor maker needs a region of silicon with hole density 10²² m⁻³. Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³ and 5 × 10²⁸ atoms m⁻³.",
      "parts": [
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-chip-1",
          "question": "The region should be doped with",
          "options": [
            {
              "text": "more silicon",
              "feedback": "That stays intrinsic."
            },
            {
              "text": "carbon",
              "feedback": "Carbon is tetravalent like silicon."
            },
            {
              "text": "a pentavalent element such as arsenic",
              "feedback": "That gives electrons."
            },
            {
              "text": "a trivalent element such as boron",
              "correct": true,
              "feedback": "To create holes: p-type."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-chip-2",
          "question": "The doping level needed is about",
          "options": [
            {
              "text": "1 per 1000",
              "feedback": "Check: 10²²/(5 × 10²⁸)."
            },
            {
              "text": "1 dopant atom per 5 million silicon atoms",
              "correct": true,
              "feedback": "10²²/5 × 10²⁸ = 2 × 10⁻⁷."
            },
            {
              "text": "1 per 100",
              "feedback": "Far too much."
            },
            {
              "text": "1 per 10¹²",
              "feedback": "Far too little."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-chip-3",
          "question": "The electron density in this region is about",
          "options": [
            {
              "text": "10²² m⁻³",
              "feedback": "That's n_h."
            },
            {
              "text": "1.5 × 10¹⁶ m⁻³",
              "feedback": "Doping lowers it."
            },
            {
              "text": "2.25 × 10¹⁰ m⁻³",
              "correct": true,
              "feedback": "n_i²/n_h = 2.25 × 10³²/10²²."
            },
            {
              "text": "0",
              "feedback": "Some electrons remain."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "extrinsic-semiconductors.p-case-chip-4",
          "question": "The doped region is electrically",
          "options": [
            {
              "text": "charged until annealed",
              "feedback": "It's neutral throughout."
            },
            {
              "text": "negative",
              "feedback": "It's neutral."
            },
            {
              "text": "positive",
              "feedback": "Each hole matches a negative acceptor ion."
            },
            {
              "text": "neutral",
              "correct": true,
              "feedback": "Holes balance acceptor ions."
            }
          ]
        }
      ]
    },
    {
      "id": "extrinsic-semiconductors.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain doping and the mass action law. Silicon (n_i = 1.5 × 10¹⁶ m⁻³, 5 × 10²⁸ atoms m⁻³) is doped with arsenic at 1 ppm and, in another sample, boron at 1 ppm. Find n_e and n_h in each and name the type.",
      "modelAnswer": "Doping is adding a tiny, controlled amount of a suitable impurity to a pure semiconductor to increase the number of one kind of carrier.\nIn thermal equilibrium the electron and hole densities satisfy n_e n_h = n_i² (the mass action law).\n1 ppm doping gives 5 × 10²⁸ × 10⁻⁶ = 5 × 10²² dopant atoms per m³.\nWith arsenic (a donor), n_e ≈ 5 × 10²² m⁻³ and n_h = (1.5 × 10¹⁶)²/(5 × 10²²) = 4.5 × 10⁹ m⁻³: n-type.\nWith boron (an acceptor), n_h ≈ 5 × 10²² m⁻³ and n_e ≈ 4.5 × 10⁹ m⁻³: p-type."
    },
  ],
  // practice-bank:end
};
