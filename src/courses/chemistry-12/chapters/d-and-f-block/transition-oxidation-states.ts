import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionOxidationStates: Topic = {
  id: "transition-oxidation-states",
  title: "Oxidation states",
  summary: "Manganese can be +2, +3, +4, +6 or +7. Transition metals have so many oxidation states because their 3d and 4s electrons are so close in energy.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Sodium is always +1, magnesium always +2. Manganese appears as Mn²⁺ in pink solutions, as MnO₂ in dry cells, and as purple MnO₄⁻ in permanganate."],
      question: {
        kind: "mcq",
        id: "transition-oxidation-states.why",
        question: "Why can manganese show so many oxidation states?",
        options: [
          {
            text: "Its 3d and 4s electrons are similar in energy, so different numbers of them can be used in bonding",
            correct: true,
            feedback: "Yes. There's no big energy gap stopping it after two electrons, unlike magnesium.",
          },
          { text: "Manganese has many isotopes", feedback: "Isotopes don't affect oxidation state." },
          { text: "Manganese is radioactive", feedback: "It isn't, and that wouldn't matter anyway." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Transition elements show **variable oxidation states**, usually differing by **one** (Fe²⁺/Fe³⁺, Cu⁺/Cu²⁺). In p-block elements the states usually differ by two.",
        "The number of states is greatest in the **middle** of each series. Manganese shows all states from +2 to +7. At the ends there are fewer: scandium shows only +3 (it would have to give up its d¹ anyway), and zinc only +2 (it has no d electrons to spare).",
        "The highest oxidation state often equals the total number of 4s and 3d electrons, up to Mn (+7): Sc +3, Ti +4, V +5, Cr +6, Mn +7.",
      ],
    },
    {
      type: "name-it",
      term: "Variable oxidation states",
      statement:
        "Transition elements show **variable oxidation states** because the (n−1)d and ns electrons have similar energies and can both take part in bonding. The highest states are found in **oxides and fluorides** (e.g. Mn₂O₇, CrO₃, VF₅): oxygen and fluorine are small and very electronegative, and oxygen can also form **multiple bonds** to the metal. Low oxidation states (0, +1) are found in complexes with π-acceptor ligands such as CO, e.g. [Ni(CO)₄] and [Fe(CO)₅].",
    },
    {
      type: "predict",
      messages: ["Mn forms MnF₄ as its highest fluoride, but Mn₂O₇ as its highest oxide."],
      question: {
        kind: "mcq",
        id: "transition-oxidation-states.oxide",
        question: "Why does oxygen bring out a higher oxidation state (+7) than fluorine (+4)?",
        options: [
          { text: "Oxygen can form multiple bonds (Mn=O) to the metal", correct: true, feedback: "Yes. In Mn₂O₇ each Mn has double bonds to O, so fewer O atoms are needed for a high state." },
          { text: "Oxygen is more electronegative than fluorine", feedback: "Fluorine is more electronegative. The difference is oxygen's ability to multiple bond." },
          { text: "Fluorine is too big", feedback: "Fluorine is small; crowding many F atoms round Mn is the problem." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Going **down** a group, higher oxidation states become **more stable**: Mo(VI) and W(VI) are stable, while Cr(VI) in dichromate is a strong oxidising agent. This is the opposite of the p-block trend (inert pair effect).",
        "An ion in an intermediate state may **disproportionate**: one part is oxidised while another part is reduced. In acidic solution, $\\ce{2Cu+ -> Cu^2+ + Cu}$, and $\\ce{3MnO4^2- + 4H+ -> 2MnO4- + MnO2 + 2H2O}$.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Scandium is a transition metal, so it must show several oxidation states.\""],
      question: {
        kind: "mcq",
        id: "transition-oxidation-states.sc",
        question: "What does scandium actually show?",
        options: [
          { text: "Only +3", correct: true, feedback: "Yes. Losing all three valence electrons gives the stable noble gas core; Sc(II) is virtually unknown." },
          { text: "+2 and +3 equally", feedback: "Sc(II) is virtually unknown." },
          { text: "+1 to +7", feedback: "That's manganese's range, roughly." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the oxidation state of the metal in (a) $\\ce{K2Cr2O7}$, (b) $\\ce{KMnO4}$, (c) $\\ce{[Ni(CO)4]}$, (d) $\\ce{VO2+}$.",
      steps: [
        "(a) 2(+1) + 2x + 7(−2) = 0, so 2x = 12 and x = +6.",
        "(b) +1 + x + 4(−2) = 0, so x = +7.",
        "(c) CO is neutral, so Ni is 0.",
        "(d) x + 2(−2) = +1, so x = +5.",
      ],
      answer: "Cr +6, Mn +7, Ni 0, V +5.",
    },
    {
      type: "explain-it",
      id: "transition-oxidation-states.explain",
      prompt: "Why do transition elements show variable oxidation states? Why is the number of oxidation states greatest in the middle of the 3d series, and why are the highest states found in oxides and fluorides?",
      modelAnswer:
        "Transition elements show variable oxidation states because their (n−1)d and ns electrons are close in energy, so different numbers of them can be lost or shared in bonding. In the middle of the series, around manganese, there are the most d and s electrons available to lose or share, so the most states are possible (Mn shows +2 to +7). At the start there are too few electrons, and at the end the d electrons are paired and held more tightly. The highest states occur in oxides and fluorides because oxygen and fluorine are highly electronegative and small, and oxygen can also form multiple bonds to the metal, as in Mn₂O₇.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-oxidation-states.exam-most",
          question: "Which element of the 3d series shows the largest number of oxidation states?",
          modelAnswer: "Manganese (from +2 to +7).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-oxidation-states.exam-ar",
          question:
            "**Assertion (A):** Cu⁺ disproportionates in aqueous solution.\n**Reason (R):** Cu⁺ ions are oxidised to Cu²⁺ and reduced to Cu at the same time.",
          options: ar(0, [
            "Correct. That's what disproportionation means: 2Cu⁺ → Cu²⁺ + Cu.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-oxidation-states.exam-disp",
          question: "What is meant by disproportionation? Give an example from the chemistry of manganese.",
          modelAnswer: "Disproportionation is a reaction in which an element in one oxidation state is simultaneously oxidised and reduced to two other states.\nIn acid, manganate(VI) disproportionates: 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-oxidation-states.exam-low",
          question: "In which compound does the metal have oxidation state 0?",
          options: [
            { text: "$\\ce{[Fe(CO)5]}$", correct: true, feedback: "Yes. CO is a neutral ligand." },
            { text: "$\\ce{FeCl3}$", feedback: "Fe is +3." },
            { text: "$\\ce{K4[Fe(CN)6]}$", feedback: "Fe is +2." },
            { text: "$\\ce{Fe2O3}$", feedback: "Fe is +3." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Disproportionation", meaning: "A reaction in which an element in one oxidation state is simultaneously oxidised and reduced." }],
      points: [
        "Variable states because (n−1)d and ns electrons are close in energy; states usually differ by one.",
        "Most states in the middle of a series (Mn: +2 to +7); Sc only +3, Zn only +2.",
        "Highest states in oxides and fluorides (O can multiple-bond): Mn₂O₇ (+7), CrO₃ (+6); highest Mn fluoride is MnF₄.",
        "Low states (0) with CO: [Ni(CO)₄], [Fe(CO)₅].",
        "Down a group, higher states become more stable (Mo(VI), W(VI) > Cr(VI)).",
        "Disproportionation: 2Cu⁺ → Cu²⁺ + Cu; 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.",
      ],
      mistakes: ["Don't say F₂ gives higher states than O₂ for Mn: Mn₂O₇ (+7) beats MnF₄ (+4)."],
      examTips: ["To find an oxidation state, set the sum of all charges equal to the overall charge."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-oxidation-states.p-mn-most",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why does manganese show the largest number of oxidation states in the 3d series?",
      "modelAnswer": "Manganese has the configuration 3d⁵ 4s², so it has the maximum number of unpaired electrons and seven valence electrons of similar energy.\nIt can use any number of them in bonding, so it shows all states from +2 to +7."
    },
    {
      "id": "transition-oxidation-states.p-k2mno4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The oxidation state of manganese in K₂MnO₄ is",
      "options": [
        {
          "text": "+7",
          "feedback": "That's KMnO₄."
        },
        {
          "text": "+4",
          "feedback": "That's MnO₂."
        },
        {
          "text": "+2",
          "feedback": "Recalculate: x = +6."
        },
        {
          "text": "+6",
          "correct": true,
          "feedback": "2(+1) + x + 4(−2) = 0."
        }
      ]
    },
    {
      "id": "transition-oxidation-states.p-ar-zn",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Zinc shows variable oxidation states.\n**Reason (R):** Zinc has a completely filled 3d¹⁰ configuration.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: zinc shows only +2."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false; R is true and explains why zinc shows only +2."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "transition-oxidation-states.p-highest",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why are the highest oxidation states of transition metals found in their oxides and fluorides?",
      "modelAnswer": "Oxygen and fluorine are small and highly electronegative, so they can oxidise the metal to high states.\nOxygen can also form multiple bonds with the metal, so it gives even higher states than fluorine (Mn₂O₇ against MnF₄)."
    },
    {
      "id": "transition-oxidation-states.p-case-mn-states",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Manganese compounds in a lab: MnSO₄ (pale pink), MnO₂ (black), K₂MnO₄ (green), KMnO₄ (purple), Mn₂O₇ (green oil).",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-mn-states-1",
          "question": "The oxidation state of Mn in MnO₂ is",
          "options": [
            {
              "text": "+7",
              "feedback": "That's KMnO₄."
            },
            {
              "text": "+2",
              "feedback": "That's MnSO₄."
            },
            {
              "text": "+4",
              "correct": true,
              "feedback": "x − 4 = 0."
            },
            {
              "text": "+6",
              "feedback": "That's K₂MnO₄."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-mn-states-2",
          "question": "Which compound shows Mn's highest oxidation state, as an oxide?",
          "options": [
            {
              "text": "MnO₂",
              "feedback": "+4."
            },
            {
              "text": "MnSO₄",
              "feedback": "+2."
            },
            {
              "text": "K₂MnO₄",
              "feedback": "+6, and it's not an oxide."
            },
            {
              "text": "Mn₂O₇",
              "correct": true,
              "feedback": "+7."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-mn-states-3",
          "question": "Mn₂O₇ is",
          "options": [
            {
              "text": "amphoteric",
              "feedback": "Mn₂O₇ is acidic."
            },
            {
              "text": "an acidic, covalent oxide",
              "correct": true,
              "feedback": "High oxidation state oxides are acidic."
            },
            {
              "text": "neutral",
              "feedback": "It's acidic."
            },
            {
              "text": "a basic, ionic oxide",
              "feedback": "Low-state oxides like MnO are basic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-mn-states-4",
          "question": "In acid, K₂MnO₄ changes to KMnO₄ and MnO₂. This is",
          "options": [
            {
              "text": "disproportionation",
              "correct": true,
              "feedback": "Mn(+6) goes to +7 and +4."
            },
            {
              "text": "hydrolysis only",
              "feedback": "Oxidation states change."
            },
            {
              "text": "simple reduction",
              "feedback": "Some Mn is oxidised too."
            },
            {
              "text": "neutralisation",
              "feedback": "Redox occurs."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-oxidation-states.p-ox-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Why do transition elements show variable oxidation states? Explain why Sc shows only +3 and Zn only +2, why Mn shows the most states, and what disproportionation is, with an example.",
      "modelAnswer": "Transition elements show variable oxidation states because their (n−1)d and ns electrons are close in energy, so different numbers of them can be used in bonding.\nScandium shows only +3 because losing all three valence electrons gives the stable [Ar] core; zinc shows only +2 because its 3d¹⁰ electrons are not used.\nManganese (3d⁵ 4s²) has the largest number of electrons available in the middle of the series, so it shows all states from +2 to +7.\nDisproportionation is a reaction in which an element in one oxidation state is simultaneously oxidised and reduced.\nFor example, 2Cu⁺ → Cu²⁺ + Cu in aqueous solution, or 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O."
    },
    {
      "id": "transition-oxidation-states.p-cr3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In which compound is chromium in the +3 state?",
      "options": [
        {
          "text": "$\\ce{CrO2Cl2}$",
          "feedback": "+6."
        },
        {
          "text": "$\\ce{K2CrO4}$",
          "feedback": "+6."
        },
        {
          "text": "$\\ce{CrO3}$",
          "feedback": "+6."
        },
        {
          "text": "$\\ce{K3[Cr(C2O4)3]}$",
          "correct": true,
          "feedback": "x + 3(−2) = −3."
        }
      ]
    },
    {
      "id": "transition-oxidation-states.p-ar-mnf4",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Manganese's highest fluoride is MnF₄, but its highest oxide is Mn₂O₇.\n**Reason (R):** Oxygen can form multiple bonds with the metal.",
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
      "id": "transition-oxidation-states.p-four-states",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the oxidation state of the metal in (a) VO₂⁺, (b) CrO₄²⁻, (c) MnO₄²⁻ and (d) [Fe(CO)₅].",
      "modelAnswer": "(a) V: x − 4 = +1, so +5; (b) Cr: x − 8 = −2, so +6.\n(c) Mn: x − 8 = −2, so +6; (d) Fe: CO is neutral, so 0."
    },
    {
      "id": "transition-oxidation-states.p-case-disprop",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Two reactions: (1) green K₂MnO₄ solution turns purple with a brown precipitate when acidified; (2) Cu₂SO₄ dissolved in water gives a blue solution and a red-brown solid.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-disprop-1",
          "question": "In (1), the products are",
          "options": [
            {
              "text": "Mn₂O₇ only",
              "feedback": "MnO₂ precipitates."
            },
            {
              "text": "Mn²⁺ and O₂",
              "feedback": "Mn goes to +7 and +4."
            },
            {
              "text": "MnO₄²⁻ and H₂",
              "feedback": "Manganate is consumed."
            },
            {
              "text": "MnO₄⁻ and MnO₂",
              "correct": true,
              "feedback": "3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-disprop-2",
          "question": "In (1), the oxidation states of Mn change from +6 to",
          "options": [
            {
              "text": "+2 only",
              "feedback": "Not here."
            },
            {
              "text": "+7 and +4",
              "correct": true,
              "feedback": "Simultaneous oxidation and reduction."
            },
            {
              "text": "+3 and +5",
              "feedback": "Products are MnO₄⁻ and MnO₂."
            },
            {
              "text": "+7 only",
              "feedback": "Some goes to +4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-disprop-3",
          "question": "In (2), the reaction is",
          "options": [
            {
              "text": "Cu → Cu²⁺ + 2e⁻",
              "feedback": "No metal was added."
            },
            {
              "text": "2Cu⁺ → Cu²⁺ + Cu",
              "correct": true,
              "feedback": "Blue Cu²⁺ and copper metal."
            },
            {
              "text": "no reaction",
              "feedback": "Disproportionation occurs."
            },
            {
              "text": "Cu²⁺ + e⁻ → Cu⁺",
              "feedback": "Cu⁺ is being destroyed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-oxidation-states.p-case-disprop-4",
          "question": "Both reactions are examples of",
          "options": [
            {
              "text": "precipitation only",
              "feedback": "Redox happens."
            },
            {
              "text": "disproportionation",
              "correct": true,
              "feedback": "One species oxidised and reduced."
            },
            {
              "text": "hydrolysis only",
              "feedback": "Oxidation states change."
            },
            {
              "text": "complex formation",
              "feedback": "Redox happens."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
