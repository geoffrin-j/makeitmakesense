import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lanthanoids: Topic = {
  id: "lanthanoids",
  title: "The lanthanoids",
  summary: "Fourteen elements after lanthanum that are almost chemical twins, all happiest as +3 ions, shrinking steadily as their 4f orbitals fill.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["For decades, chemists struggled to separate the lanthanoids from one another. They occur together in the same minerals and behave almost identically."],
      question: {
        kind: "mcq",
        id: "lanthanoids.similar",
        question: "Why are they so alike?",
        options: [
          {
            text: "They differ mainly in the number of electrons in the inner 4f orbitals, which barely take part in bonding",
            correct: true,
            feedback: "Yes. Their outer electrons (5d, 6s) are much the same, and they nearly all form M³⁺.",
          },
          { text: "They have the same atomic number", feedback: "Each has a different atomic number (58–71)." },
          { text: "They are all radioactive", feedback: "Only promethium is radioactive among them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **lanthanoids** are the 14 elements from **cerium (Z = 58) to lutetium (Z = 71)**, following lanthanum. They fill the **4f** orbitals. Lanthanum is usually studied with them.",
        "Their atoms have the configuration roughly $4f^{1-14}\\,5d^{0-1}\\,6s^2$ (e.g. Ce [Xe] 4f¹ 5d¹ 6s², Eu [Xe] 4f⁷ 6s², Lu [Xe] 4f¹⁴ 5d¹ 6s²). Their **M³⁺ ions** are simply [Xe] 4fⁿ: from Ce³⁺ 4f¹ to Lu³⁺ 4f¹⁴.",
      ],
    },
    {
      type: "name-it",
      term: "Lanthanoid contraction",
      statement:
        "The **lanthanoid contraction** is the steady decrease in the atomic and M³⁺ ionic radii from La to Lu. Each added electron goes into the 4f subshell, and the **shielding of one 4f electron by another is poor** (the 4f orbitals are diffuse), so the effective nuclear charge rises with each step and pulls the electrons closer. Consequences: 5d elements are about the same size as the 4d ones above them (Zr 160 pm, Hf 159 pm), and the lanthanoids themselves are hard to separate.",
    },
    {
      type: "predict",
      messages: ["The M³⁺ ions get steadily smaller from La³⁺ to Lu³⁺."],
      question: {
        kind: "mcq",
        id: "lanthanoids.basic",
        question: "How does the basic strength of the hydroxides M(OH)₃ change from La to Lu?",
        options: [
          { text: "It decreases: smaller ions hold OH⁻ more covalently", correct: true, feedback: "Yes. La(OH)₃ is the most basic, Lu(OH)₃ the least." },
          { text: "It increases", feedback: "Smaller ions polarise more, so the M–OH bond is more covalent and less basic." },
          { text: "It stays the same", feedback: "The size change makes a difference." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Oxidation states.** The characteristic state of all lanthanoids is **+3**. Some show +2 or +4, mostly when that gives an empty, half-filled or full f subshell.",
        "**Ce⁴⁺** (4f⁰, noble gas configuration) is known in solution; it's a strong **oxidising** agent that returns to Ce³⁺ (E° = +1.74 V). **Eu²⁺** (4f⁷) and **Yb²⁺** (4f¹⁴) form, and are strong **reducing** agents. **Tb⁴⁺** (4f⁷) is also an oxidant. Sm²⁺ is reducing too.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Cerium can show +4 because cerium is a transition metal like manganese.\""],
      question: {
        kind: "mcq",
        id: "lanthanoids.ce4",
        question: "What's the real reason?",
        options: [
          {
            text: "Ce⁴⁺ has the stable noble gas configuration [Xe] 4f⁰",
            correct: true,
            feedback: "Yes. And because +3 is the usual state, Ce⁴⁺ is a good oxidising agent.",
          },
          { text: "Cerium has seven valence electrons", feedback: "It has four beyond xenon: 4f¹ 5d¹ 6s²." },
          { text: "Cerium is a d-block element", feedback: "Cerium is an f-block element (a lanthanoid)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**General characteristics.** The metals are silvery white, soft and tarnish in air; hardness rises with atomic number (samarium is steel-hard). Many trivalent ions are coloured, both as solids and in solution, because of f electrons (except 4f⁰ La³⁺ and Ce⁴⁺, and 4f¹⁴ Yb²⁺ and Lu³⁺). Many are paramagnetic.",
        "Chemically they behave much like calcium early in the series and like aluminium later. Their E° values (M³⁺/M) lie between −2.2 and −2.4 V (Eu −2.0 V). They combine with hydrogen on gentle heating, form carbides with carbon, liberate hydrogen from dilute acids, burn in halogens to give halides, and form basic oxides M₂O₃ and hydroxides M(OH)₃.",
        "Uses: alloy steels for plates and pipes; **mischmetall** (about 95% lanthanoid metal, 5% iron, traces of S, C, Ca, Al) in magnesium alloys for bullets, shells and lighter flints; mixed oxides as petroleum-cracking catalysts; some oxides as phosphors in TV screens.",
      ],
    },
    {
      type: "worked",
      problem: "Write the configurations of Ce³⁺, Ce⁴⁺, Eu²⁺ and Lu³⁺ (Ce 58, Eu 63, Lu 71; Xe = 54), and say which are colourless.",
      steps: [
        "Ce: [Xe] 4f¹ 5d¹ 6s². Ce³⁺: [Xe] 4f¹. Ce⁴⁺: [Xe] 4f⁰.",
        "Eu: [Xe] 4f⁷ 6s². Eu²⁺: [Xe] 4f⁷ (half-filled).",
        "Lu: [Xe] 4f¹⁴ 5d¹ 6s². Lu³⁺: [Xe] 4f¹⁴ (full).",
        "f⁰ and f¹⁴ ions have no f–f transitions, so Ce⁴⁺ and Lu³⁺ are colourless.",
      ],
      answer: "Ce³⁺ 4f¹, Ce⁴⁺ 4f⁰, Eu²⁺ 4f⁷, Lu³⁺ 4f¹⁴; Ce⁴⁺ and Lu³⁺ are colourless.",
    },
    {
      type: "explain-it",
      id: "lanthanoids.explain",
      prompt: "What is the lanthanoid contraction? Give its cause and two of its consequences.",
      modelAnswer:
        "The lanthanoid contraction is the steady decrease in the atomic and ionic (M³⁺) radii of the lanthanoids from lanthanum to lutetium. It is caused by the imperfect shielding of one 4f electron by another: as the nuclear charge increases by one at each step, the poorly shielded electrons are pulled in more strongly. One consequence is that the radii of the 5d transition elements are almost the same as those of the 4d elements of the same group (Zr 160 pm and Hf 159 pm), so their properties are very similar and they occur together. Another is that the lanthanoids themselves have very similar sizes and chemistry, making them hard to separate, while the basic strength of their hydroxides decreases from La(OH)₃ to Lu(OH)₃.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lanthanoids.exam-common",
          question: "What is the most common oxidation state of the lanthanoids?",
          modelAnswer: "+3.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lanthanoids.exam-ar-eu",
          question:
            "**Assertion (A):** Eu²⁺ is a strong reducing agent.\n**Reason (R):** Eu²⁺ has a 4f⁷ configuration but readily changes to the common +3 state.",
          options: ar(0, [
            "Correct. +3 is the characteristic state, so Eu²⁺ gives up an electron.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "lanthanoids.exam-mischmetall",
          question: "What is mischmetall? Give one use.",
          modelAnswer: "Mischmetall is an alloy of about 95% lanthanoid metal and 5% iron, with traces of S, C, Ca and Al.\nIt is used in magnesium-based alloys to make bullets, shells and lighter flints.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lanthanoids.exam-oxidant",
          question: "Which lanthanoid ion is a good oxidising agent?",
          options: [
            { text: "Ce⁴⁺", correct: true, feedback: "Yes. It's reduced to the common Ce³⁺ (E° = +1.74 V)." },
            { text: "Eu²⁺", feedback: "Eu²⁺ is a reducing agent." },
            { text: "Yb²⁺", feedback: "Yb²⁺ is a reducing agent." },
            { text: "La³⁺", feedback: "La³⁺ is stable; it isn't easily reduced." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Lanthanoids", meaning: "The 14 elements from Ce (58) to Lu (71) in which 4f orbitals are progressively filled." },
        { term: "Lanthanoid contraction", meaning: "The steady decrease in size from La to Lu due to the poor shielding of 4f electrons." },
      ],
      points: [
        "Configuration 4f¹⁻¹⁴ 5d⁰⁻¹ 6s²; Ln³⁺ = [Xe] 4fⁿ.",
        "Common state +3; Ce⁴⁺ (f⁰) and Tb⁴⁺ (f⁷) oxidising; Eu²⁺ (f⁷), Yb²⁺ (f¹⁴), Sm²⁺ reducing.",
        "Consequences of contraction: Zr ≈ Hf; lanthanoids hard to separate; basicity of Ln(OH)₃ decreases La → Lu.",
        "Silvery, soft, tarnish; many Ln³⁺ coloured (not f⁰ or f¹⁴); E°(M³⁺/M) −2.2 to −2.4 V.",
        "React with H₂, C (carbides), acids (liberate H₂), halogens; form basic M₂O₃ and M(OH)₃.",
        "Mischmetall (~95% Ln, ~5% Fe): flints, bullets, shells; oxides as cracking catalysts and phosphors.",
      ],
      mistakes: ["Lanthanoids are f-block, not d-block.", "Basicity decreases, not increases, across the series."],
      examTips: ["Explain unusual oxidation states by the f⁰, f⁷ or f¹⁴ configuration reached."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lanthanoids.p-common-state",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The characteristic oxidation state of the lanthanoids is",
      "options": [
        {
          "text": "+7",
          "feedback": "No lanthanoid reaches +7."
        },
        {
          "text": "+4",
          "feedback": "Only some (Ce, Tb) show +4."
        },
        {
          "text": "+2",
          "feedback": "Only some (Eu, Yb, Sm) show +2."
        },
        {
          "text": "+3",
          "correct": true,
          "feedback": "Shown by all of them."
        }
      ]
    },
    {
      "id": "lanthanoids.p-contraction-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the lanthanoid contraction? What causes it?",
      "modelAnswer": "The lanthanoid contraction is the steady decrease in the atomic and ionic radii of the lanthanoids from lanthanum to lutetium.\nIt is caused by the poor shielding of one 4f electron by another, so the increasing nuclear charge pulls the electrons in."
    },
    {
      "id": "lanthanoids.p-lanthanoid-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write a note on the lanthanoids covering their electronic configuration, oxidation states, the lanthanoid contraction and its consequences, and one use.",
      "modelAnswer": "The lanthanoids are the 14 elements from Ce to Lu, with configuration 4f¹⁻¹⁴ 5d⁰⁻¹ 6s², and their M³⁺ ions are [Xe] 4fⁿ.\nTheir characteristic oxidation state is +3; Ce⁴⁺ (f⁰) is an oxidising agent, while Eu²⁺ (f⁷) and Yb²⁺ (f¹⁴) are reducing agents.\nThe lanthanoid contraction is the steady decrease in size from La to Lu, caused by the poor shielding of 4f electrons.\nAs a result Zr and Hf have almost the same size and properties, and the basicity of Ln(OH)₃ decreases from La to Lu.\nMischmetall, about 95% lanthanoid metal and 5% iron, is used in lighter flints and in magnesium alloys for bullets and shells."
    },
    {
      "id": "lanthanoids.p-smallest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which ion is the smallest?",
      "options": [
        {
          "text": "Lu³⁺",
          "correct": true,
          "feedback": "Last lanthanoid: the lanthanoid contraction."
        },
        {
          "text": "La³⁺",
          "feedback": "The largest of the series."
        },
        {
          "text": "Eu³⁺",
          "feedback": "In the middle of the series."
        },
        {
          "text": "Ce³⁺",
          "feedback": "Early in the series, so larger."
        }
      ]
    },
    {
      "id": "lanthanoids.p-ar-ce4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Ce⁴⁺ is a good oxidising agent.\n**Reason (R):** The lanthanoids are f-block elements.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: Ce⁴⁺ oxidises because it tends to return to the common +3 state."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R isn't the reason."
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
      "id": "lanthanoids.p-basicity",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How does the basic strength of the lanthanoid hydroxides change from La(OH)₃ to Lu(OH)₃? Explain.",
      "modelAnswer": "Basic strength decreases from La(OH)₃ to Lu(OH)₃.\nBecause of the lanthanoid contraction, the size of the Ln³⁺ ion decreases across the series.\nA smaller ion polarises the OH⁻ more, making the Ln–OH bond more covalent and the hydroxide less basic."
    },
    {
      "id": "lanthanoids.p-case-lanthanoid-sep",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Monazite sand from the Kerala coast contains a mixture of lanthanoids. Ionic radii: La³⁺ 103 pm, Ce³⁺ 102 pm, Gd³⁺ 94 pm, Lu³⁺ 86 pm. Separating them takes many repeated steps.",
      "parts": [
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-lanthanoid-sep-1",
          "question": "They are hard to separate because",
          "options": [
            {
              "text": "their ions have very similar sizes and charges",
              "correct": true,
              "feedback": "So similar chemistry."
            },
            {
              "text": "they are all radioactive",
              "feedback": "Only Pm is."
            },
            {
              "text": "they don't form compounds",
              "feedback": "They form many."
            },
            {
              "text": "they are all gases",
              "feedback": "They're metals."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-lanthanoid-sep-2",
          "question": "The steady fall in radius is the",
          "options": [
            {
              "text": "Jahn–Teller effect",
              "feedback": "Not this."
            },
            {
              "text": "inert pair effect",
              "feedback": "That's a p-block idea."
            },
            {
              "text": "actinoid contraction",
              "feedback": "That's for actinoids."
            },
            {
              "text": "lanthanoid contraction",
              "correct": true,
              "feedback": "La³⁺ 103 → Lu³⁺ 86 pm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-lanthanoid-sep-3",
          "question": "Its cause is",
          "options": [
            {
              "text": "poor shielding by 4f electrons",
              "correct": true,
              "feedback": "Effective nuclear charge rises."
            },
            {
              "text": "strong shielding by 4f electrons",
              "feedback": "Shielding is poor."
            },
            {
              "text": "increasing mass",
              "feedback": "Mass doesn't shrink atoms."
            },
            {
              "text": "loss of 6s electrons",
              "feedback": "Not the cause."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-lanthanoid-sep-4",
          "question": "A consequence elsewhere in the periodic table is that",
          "options": [
            {
              "text": "Zr and Hf have almost the same radius",
              "correct": true,
              "feedback": "160 and 159 pm."
            },
            {
              "text": "Hf is much larger than Zr",
              "feedback": "The contraction cancels the increase."
            },
            {
              "text": "Cu is a lanthanoid",
              "feedback": "No."
            },
            {
              "text": "Fe is denser than Os",
              "feedback": "Os is denser."
            }
          ]
        }
      ]
    },
    {
      "id": "lanthanoids.p-colourless-ln",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which lanthanoid ion is colourless?",
      "options": [
        {
          "text": "Pr³⁺",
          "feedback": "4f²: green."
        },
        {
          "text": "Sm³⁺",
          "feedback": "4f⁵: coloured."
        },
        {
          "text": "Nd³⁺",
          "feedback": "4f³: coloured."
        },
        {
          "text": "Lu³⁺",
          "correct": true,
          "feedback": "4f¹⁴: no f–f transition."
        }
      ]
    },
    {
      "id": "lanthanoids.p-eu-yb-ce",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why Ce⁴⁺ is an oxidising agent, while Eu²⁺ and Yb²⁺ are reducing agents.",
      "modelAnswer": "The characteristic and most stable oxidation state of the lanthanoids is +3.\nCe⁴⁺ ([Xe] 4f⁰) exists because of its noble gas configuration, but it readily gains an electron to return to Ce³⁺, so it is an oxidising agent (E° = +1.74 V).\nEu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) form because of their half-filled and full f subshells, but they readily lose an electron to reach +3, so they are reducing agents."
    },
    {
      "id": "lanthanoids.p-case-contraction-data",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Radii (pm): Ti 147, Zr 160, Hf 159; Ln³⁺: La 103, Gd 94, Lu 86. Ce⁴⁺/Ce³⁺ E° = +1.74 V. The hydroxides La(OH)₃ to Lu(OH)₃ were compared for basic strength.",
      "parts": [
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-contraction-data-1",
          "question": "Zr and Hf have nearly the same radius because",
          "options": [
            {
              "text": "they're in different groups",
              "feedback": "Same group (4)."
            },
            {
              "text": "Hf has fewer electrons",
              "feedback": "It has more."
            },
            {
              "text": "of the inert pair effect",
              "feedback": "That's p-block."
            },
            {
              "text": "the lanthanoid contraction cancels the expected increase",
              "correct": true,
              "feedback": "14 lanthanoids come between them."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-contraction-data-2",
          "question": "From La³⁺ to Lu³⁺ the radius falls by about",
          "options": [
            {
              "text": "1 pm",
              "feedback": "That's Zr to Hf."
            },
            {
              "text": "0 pm",
              "feedback": "It falls steadily."
            },
            {
              "text": "50 pm",
              "feedback": "Too big."
            },
            {
              "text": "17 pm",
              "correct": true,
              "feedback": "103 − 86."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-contraction-data-3",
          "question": "The most basic hydroxide is",
          "options": [
            {
              "text": "Gd(OH)₃",
              "feedback": "In the middle."
            },
            {
              "text": "Lu(OH)₃",
              "feedback": "Least basic."
            },
            {
              "text": "La(OH)₃",
              "correct": true,
              "feedback": "Largest ion, most ionic bond."
            },
            {
              "text": "All equally basic",
              "feedback": "Basicity falls across the series."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lanthanoids.p-case-contraction-data-4",
          "question": "E°(Ce⁴⁺/Ce³⁺) = +1.74 V shows Ce⁴⁺ is",
          "options": [
            {
              "text": "unstable as a solid only",
              "feedback": "The E° refers to solution."
            },
            {
              "text": "a strong reducing agent",
              "feedback": "A high positive E° means oxidising."
            },
            {
              "text": "unreactive",
              "feedback": "It reacts readily."
            },
            {
              "text": "a strong oxidising agent",
              "correct": true,
              "feedback": "It's readily reduced to Ce³⁺."
            }
          ]
        }
      ]
    },
    {
      "id": "lanthanoids.p-la-ac-compare",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare the lanthanoids and actinoids under five headings: orbitals filled, oxidation states, contraction, radioactivity and reactivity of the metals.",
      "modelAnswer": "Orbitals: lanthanoids fill the 4f orbitals, while actinoids fill the 5f orbitals.\nOxidation states: lanthanoids show mainly +3 (with some +2 and +4), while actinoids show a wider range up to +7, since 5f, 6d and 7s are close in energy.\nContraction: both contract across the series, but the actinoid contraction is greater from element to element because 5f electrons shield more poorly.\nRadioactivity: only promethium among the lanthanoids is radioactive, whereas all actinoids are radioactive.\nReactivity: lanthanoids are reactive metals that liberate hydrogen from acids, and actinoids are highly reactive, especially when finely divided."
    },
  ],
  // practice-bank:end
};
