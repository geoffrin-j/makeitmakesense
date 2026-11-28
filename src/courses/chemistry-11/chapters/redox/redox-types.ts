import type { Topic } from "../../schema";
import { ar } from "../shared";

export const redoxTypes: Topic = {
  id: "redox-types",
  title: "Types of redox reactions",
  summary: "Hydrogen peroxide breaks down into water and oxygen: the same element is oxidised and reduced at once.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "A bottle of hydrogen peroxide (used as an antiseptic) slowly decomposes: $\\ce{2H2O2 -> 2H2O + O2}$.",
        "Oxygen in $\\ce{H2O2}$ is −1. In $\\ce{H2O}$ it's −2, and in $\\ce{O2}$ it's 0.",
      ],
      question: {
        kind: "mcq",
        id: "redox-types.h2o2",
        question: "What is happening to oxygen?",
        options: [
          {
            text: "Some O is reduced (−1 → −2) and some is oxidised (−1 → 0)",
            correct: true,
            feedback: "Yes. One element undergoing both at once is called **disproportionation**.",
          },
          { text: "All the oxygen is reduced", feedback: "Some goes to 0 in O₂: that's an increase, so oxidation." },
          { text: "It's not a redox reaction", feedback: "Oxidation numbers change, so it is redox." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Four types of redox reaction",
      statement:
        "**Combination:** two substances combine ($\\ce{C + O2 -> CO2}$; $\\ce{3Mg + N2 -> Mg3N2}$). **Decomposition:** a compound breaks into elements or simpler substances ($\\ce{2KClO3 -> 2KCl + 3O2}$). **Displacement:** an atom or ion replaces another ($\\ce{Zn + CuSO4 -> ZnSO4 + Cu}$). **Disproportionation:** one element in one oxidation state is both oxidised and reduced ($\\ce{2H2O2 -> 2H2O + O2}$).",
    },
    {
      type: "chat",
      messages: [
        "**Metal displacement:** a more reactive metal displaces a less reactive one: Zn displaces Cu, Fe displaces Cu. Used to extract metals.",
        "**Non-metal displacement:** very reactive metals displace hydrogen from water: $\\ce{2Na + 2H2O -> 2NaOH + H2}$. Halogens displace each other: $\\ce{Cl2 + 2KBr -> 2KCl + Br2}$; oxidising power F₂ > Cl₂ > Br₂ > I₂.",
      ],
    },
    {
      type: "trap",
      messages: ["Heating limestone: $\\ce{CaCO3 -> CaO + CO2}$. It's a decomposition."],
      question: {
        kind: "mcq",
        id: "redox-types.caco3",
        question: "Is it a redox reaction?",
        options: [
          { text: "Yes, all decompositions are redox", feedback: "Check the oxidation numbers: Ca +2, C +4, O −2 on both sides. Nothing changes." },
          { text: "No", correct: true, feedback: "Yes. No element changes its oxidation number, so it's not redox." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["$\\ce{Cl2 + 2OH- -> ClO- + Cl- + H2O}$. Chlorine starts at 0."],
      question: {
        kind: "mcq",
        id: "redox-types.cl2",
        question: "What type of redox reaction is this?",
        options: [
          { text: "Disproportionation", correct: true, feedback: "Yes. Cl goes to +1 in ClO⁻ and to −1 in Cl⁻." },
          { text: "Combination", feedback: "Nothing combines into one product. Chlorine is split into two oxidation states." },
          { text: "Displacement", feedback: "Nothing is displaced. One element is both oxidised and reduced." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Disproportionation needs an element in an **intermediate** oxidation state, so it can go both up and down. Chlorine (0), $\\ce{H2O2}$ (oxygen −1) and phosphorus (0) all can.",
        "Fluorine can't: as the most electronegative element it is always −1 in compounds and has no higher state to move to.",
      ],
    },
    {
      type: "worked",
      problem: "Classify each reaction, and say whether it is redox: (a) $\\ce{2Pb(NO3)2 -> 2PbO + 4NO2 + O2}$, (b) $\\ce{Fe + 2HCl -> FeCl2 + H2}$, (c) $\\ce{P4 + 3NaOH + 3H2O -> PH3 + 3NaH2PO2}$, (d) $\\ce{NaOH + HCl -> NaCl + H2O}$.",
      steps: [
        "(a) N goes +5 → +4 (reduced) and some O goes −2 → 0 (oxidised): **decomposition**, redox.",
        "(b) Fe 0 → +2 (oxidised), H +1 → 0 (reduced): **displacement** of hydrogen, redox.",
        "(c) P goes 0 → −3 in $\\ce{PH3}$ and 0 → +1 in $\\ce{NaH2PO2}$: the same element both reduced and oxidised, **disproportionation**.",
        "(d) Na +1, O −2, H +1, Cl −1 on both sides: nothing changes. A neutralisation, **not redox**.",
      ],
      answer: "(a) Decomposition; (b) displacement; (c) disproportionation; (d) not a redox reaction.",
    },
    {
      type: "explain-it",
      id: "redox-types.explain-halogen",
      prompt: "Why can chlorine displace bromine from potassium bromide, but bromine cannot displace chlorine from potassium chloride?",
      modelAnswer:
        "Chlorine is a stronger oxidising agent than bromine: it accepts electrons more readily. So Cl₂ takes electrons from Br⁻ ions (Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂). Bromine is a weaker oxidising agent and can't take electrons from Cl⁻, so the reverse doesn't happen. Oxidising power: F₂ > Cl₂ > Br₂ > I₂.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "redox-types.exam-dispro",
          question: "What is a disproportionation reaction? Give one example.",
          modelAnswer: "A redox reaction in which an element in one oxidation state is simultaneously oxidised and reduced, e.g. 2H₂O₂ → 2H₂O + O₂.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "redox-types.exam-ar-f2",
          question:
            "**Assertion (A):** Fluorine can displace all other halogens from their halide ions.\n**Reason (R):** Fluorine is the strongest oxidising agent among the halogens.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "redox-types.exam-classify",
          question: "Classify: (a) $\\ce{2KClO3 -> 2KCl + 3O2}$ (b) $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$ (c) $\\ce{3Mg + N2 -> Mg3N2}$.",
          modelAnswer: "(a) Decomposition. (b) Metal displacement. (c) Combination.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "redox-types.exam-p4",
          question: "$\\ce{P4 + 3OH- + 3H2O -> PH3 + 3H2PO2-}$. In this reaction, phosphorus is:",
          options: [
            { text: "Both oxidised and reduced", correct: true, feedback: "Yes. P goes from 0 to −3 (PH₃) and to +1 (H₂PO₂⁻): disproportionation." },
            { text: "Only oxidised", feedback: "In PH₃, P is −3: that's reduction too." },
            { text: "Only reduced", feedback: "In H₂PO₂⁻, P is +1: that's oxidation too." },
            { text: "Neither", feedback: "P's oxidation number changes from 0 in both directions." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Combination reaction", meaning: "Two or more substances combine to form a single product." },
        { term: "Decomposition reaction", meaning: "A compound breaks down into two or more components." },
        { term: "Displacement reaction", meaning: "An ion or atom in a compound is replaced by an ion or atom of another element." },
        { term: "Disproportionation", meaning: "An element in one oxidation state is simultaneously oxidised and reduced." },
      ],
      points: [
        "Not all decompositions are redox (CaCO₃ → CaO + CO₂ is not).",
        "Reactive metals (Na, K, Ca) displace H₂ from cold water.",
        "Halogen oxidising power: F₂ > Cl₂ > Br₂ > I₂.",
        "Disproportionation examples: H₂O₂, Cl₂ in alkali, P₄ in alkali.",
      ],
      mistakes: [
        "Don't call every decomposition a redox reaction (CaCO₃ isn't).",
      ],
      examTips: [
        "Assign oxidation numbers first; then classify.",
        "For disproportionation, show the same element going both up and down.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "redox-types.p-h2o2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "$\\ce{2H2O2 -> 2H2O + O2}$ is an example of",
      "options": [
        {
          "text": "combination",
          "feedback": "One substance breaks up."
        },
        {
          "text": "neutralisation",
          "feedback": "It's a redox reaction."
        },
        {
          "text": "metal displacement",
          "feedback": "No metal is involved."
        },
        {
          "text": "disproportionation",
          "correct": true,
          "feedback": "Oxygen goes from −1 to both −2 and 0."
        }
      ]
    },
    {
      "id": "redox-types.p-classify",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Classify each as combination, decomposition or displacement: (i) $\\ce{2KClO3 -> 2KCl + 3O2}$, (ii) $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$.",
      "modelAnswer": "(i) One compound breaks into simpler substances, so the heating of potassium chlorate is a decomposition redox reaction.\n(ii) Iron takes the place of copper in the salt, so this is a metal displacement reaction."
    },
    {
      "id": "redox-types.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Redox reactions come in several types: combination (two substances join), decomposition (one breaks up), displacement (one element replaces another) and disproportionation (one element is both oxidised and reduced).",
      "parts": [
        {
          "kind": "mcq",
          "id": "redox-types.p-case-types-1",
          "question": "$\\ce{C + O2 -> CO2}$ is",
          "options": [
            {
              "text": "combination",
              "correct": true,
              "feedback": "Two elements join."
            },
            {
              "text": "decomposition",
              "feedback": "Nothing breaks up."
            },
            {
              "text": "disproportionation",
              "feedback": "Carbon is only oxidised."
            },
            {
              "text": "displacement",
              "feedback": "Nothing is replaced."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-types-2",
          "question": "$\\ce{2Na + 2H2O -> 2NaOH + H2}$ is",
          "options": [
            {
              "text": "disproportionation",
              "feedback": "Different elements are oxidised and reduced."
            },
            {
              "text": "decomposition",
              "feedback": "Two reactants react."
            },
            {
              "text": "combination",
              "feedback": "Two products form."
            },
            {
              "text": "displacement of hydrogen",
              "correct": true,
              "feedback": "Sodium displaces hydrogen from water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-types-3",
          "question": "$\\ce{Cl2 + 2KBr -> 2KCl + Br2}$ is",
          "options": [
            {
              "text": "non-metal displacement",
              "correct": true,
              "feedback": "Chlorine displaces bromine."
            },
            {
              "text": "metal displacement",
              "feedback": "Halogens are non-metals."
            },
            {
              "text": "combination",
              "feedback": "It's displacement."
            },
            {
              "text": "decomposition",
              "feedback": "It's displacement."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-types-4",
          "question": "$\\ce{2NaCl -> 2Na + Cl2}$ (by electrolysis) is",
          "options": [
            {
              "text": "combination",
              "feedback": "It's breaking up."
            },
            {
              "text": "disproportionation",
              "feedback": "Different elements change."
            },
            {
              "text": "decomposition",
              "correct": true,
              "feedback": "One compound breaks into elements."
            },
            {
              "text": "displacement",
              "feedback": "Nothing is replaced."
            }
          ]
        }
      ]
    },
    {
      "id": "redox-types.p-types-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe five types of redox reaction, giving one balanced example of each.",
      "modelAnswer": "Combination: two or more substances join to form one, as in $\\ce{2Mg + O2 -> 2MgO}$.\nDecomposition: a compound breaks into simpler substances, as in $\\ce{2HgO -> 2Hg + O2}$ on heating.\nMetal displacement: a more reactive metal displaces a less reactive one from its salt, as in $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$.\nNon-metal displacement: one non-metal displaces another, as in $\\ce{Cl2 + 2KI -> 2KCl + I2}$.\nDisproportionation: one element is both oxidised and reduced, as in $\\ce{2H2O2 -> 2H2O + O2}$."
    },
    {
      "id": "redox-types.p-ar-cu-plus",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\ce{2Cu+ -> Cu^2+ + Cu}$ is a disproportionation reaction.\n**Reason (R):** In disproportionation, the same element is both oxidised and reduced.",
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
      "id": "redox-types.p-no-disprop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these cannot undergo disproportionation?",
      "options": [
        {
          "text": "$\\ce{ClO3-}$",
          "feedback": "Cl at +5 can go to +7 and −1."
        },
        {
          "text": "$\\ce{ClO4-}$",
          "correct": true,
          "feedback": "Cl is at +7, its highest state, so it can't be oxidised."
        },
        {
          "text": "$\\ce{Cl2}$",
          "feedback": "Cl at 0 can go to −1 and +1."
        },
        {
          "text": "$\\ce{ClO-}$",
          "feedback": "Cl at +1 can go up and down."
        }
      ]
    },
    {
      "id": "redox-types.p-hno3-only",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why can nitric acid act only as an oxidising agent, while nitrous acid can act as both an oxidising and a reducing agent?",
      "modelAnswer": "In nitric acid nitrogen is +5, its highest oxidation state, so it can only be reduced; nitric acid can only act as an oxidising agent.\nIn nitrous acid nitrogen is +3, between its lowest (−3) and highest (+5) states, so it can be either reduced or oxidised."
    },
    {
      "id": "redox-types.p-case-chlorine",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Chlorine shows oxidation states from −1 to +7: $\\ce{Cl-}$ (−1), $\\ce{Cl2}$ (0), $\\ce{ClO-}$ (+1), $\\ce{ClO2-}$ (+3), $\\ce{ClO3-}$ (+5), $\\ce{ClO4-}$ (+7). Species in between can disproportionate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "redox-types.p-case-chlorine-1",
          "question": "Which can act only as a reducing agent?",
          "options": [
            {
              "text": "$\\ce{ClO4-}$",
              "feedback": "That's only an oxidising agent."
            },
            {
              "text": "$\\ce{Cl2}$",
              "feedback": "It can be both."
            },
            {
              "text": "$\\ce{Cl-}$",
              "correct": true,
              "feedback": "It's at the lowest state, −1."
            },
            {
              "text": "$\\ce{ClO3-}$",
              "feedback": "It can be both."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-chlorine-2",
          "question": "$\\ce{3ClO- -> 2Cl- + ClO3-}$ is",
          "options": [
            {
              "text": "displacement",
              "feedback": "Nothing is displaced."
            },
            {
              "text": "disproportionation",
              "correct": true,
              "feedback": "+1 goes to −1 and +5."
            },
            {
              "text": "combination",
              "feedback": "One species changes into two."
            },
            {
              "text": "not a redox reaction",
              "feedback": "Oxidation numbers change."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-chlorine-3",
          "question": "In that reaction, how many electrons are gained in total?",
          "options": [
            {
              "text": "6",
              "feedback": "Count the reduced chlorines only."
            },
            {
              "text": "1",
              "feedback": "It's 4."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "Two Cl each go from +1 to −1."
            },
            {
              "text": "2",
              "feedback": "Each of two Cl gains 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-types.p-case-chlorine-4",
          "question": "Fluorine, unlike chlorine, does not disproportionate because",
          "options": [
            {
              "text": "it is a gas",
              "feedback": "So is chlorine."
            },
            {
              "text": "it is very large",
              "feedback": "It's small."
            },
            {
              "text": "it can't show a positive oxidation state",
              "correct": true,
              "feedback": "It's the most electronegative element."
            },
            {
              "text": "it has no electrons",
              "feedback": "It can't go above 0."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
