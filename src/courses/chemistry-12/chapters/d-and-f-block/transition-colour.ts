import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionColour: Topic = {
  id: "transition-colour",
  title: "Coloured ions",
  summary: "Blue copper sulphate, green nickel salts, pink cobalt chloride: transition metal ions are coloured because their d electrons jump between split d levels.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Solutions of CuSO₄ are blue and NiCl₂ green, but solutions of ZnSO₄ and of ScCl₃ are colourless."],
      question: {
        kind: "mcq",
        id: "transition-colour.zn-sc",
        question: "What do the colourless ones have in common?",
        options: [
          {
            text: "Their ions have no partly filled d subshell: Zn²⁺ is d¹⁰ and Sc³⁺ is d⁰",
            correct: true,
            feedback: "Yes. Colour needs an electron that can jump between d orbitals, which requires a partly filled d subshell.",
          },
          { text: "They are not transition metals", feedback: "Scandium is a transition metal. The point is the ion's d configuration." },
          { text: "Sulphates and chlorides are always colourless", feedback: "CuSO₄ (blue) and NiCl₂ (green) aren't." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When white light falls on a solution, some wavelengths are absorbed. What reaches your eye is the **complementary colour** of the light absorbed.",
        "In a transition metal ion surrounded by ligands (water molecules in solution), the five d orbitals no longer have equal energy: they split into groups. An electron in a lower d orbital can absorb visible light and jump to a higher one. This is a **d–d transition**.",
        "The energy gap, and so the colour, depends on the ligands: the same ion can have different colours with different ligands.",
      ],
    },
    {
      type: "name-it",
      term: "Why transition metal ions are coloured",
      statement:
        "Transition metal ions with **partly filled d orbitals** are generally coloured. In the presence of ligands the d orbitals split in energy, and an electron can be excited from a lower to a higher d level by absorbing light in the visible region (a **d–d transition**). The colour seen is the complementary colour of the light absorbed. Ions with d⁰ (Sc³⁺, Ti⁴⁺) or d¹⁰ (Zn²⁺, Cu⁺) configurations are colourless.",
    },
    {
      type: "visual",
      visual: "ion-magnetism",
      caption: "Pick ions and compare their colours in water. Which ones are colourless, and what do their d configurations have in common?",
    },
    {
      type: "predict",
      messages: ["Ti³⁺ is 3d¹ and Ti⁴⁺ is 3d⁰."],
      question: {
        kind: "mcq",
        id: "transition-colour.ti",
        question: "Which is coloured in water?",
        options: [
          { text: "Ti³⁺ (it's purple)", correct: true, feedback: "Yes. One d electron can undergo a d–d transition." },
          { text: "Ti⁴⁺", feedback: "d⁰: no d electron to excite, so colourless." },
          { text: "Both", feedback: "Ti⁴⁺ has no d electrons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Colours of some aquated ions: Sc³⁺ colourless, Ti³⁺ purple, Ti⁴⁺ colourless, V³⁺ green, Cr³⁺ violet, Mn²⁺ pink, Mn³⁺ violet, Fe²⁺ green, Fe³⁺ yellow, Co²⁺ pink, Ni²⁺ green, Cu²⁺ blue, Zn²⁺ colourless.",
        "Colour can also come from other processes. Permanganate (MnO₄⁻, Mn +7, d⁰) and dichromate (Cr +6, d⁰) are intensely coloured, but not from d–d transitions: here an electron jumps from oxygen to the metal (**charge transfer**).",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues: \"KMnO₄ is purple, so Mn in permanganate must have unpaired d electrons.\""],
      question: {
        kind: "mcq",
        id: "transition-colour.mno4",
        question: "What's the flaw?",
        options: [
          {
            text: "Mn(+7) is d⁰; its colour comes from charge transfer, not a d–d transition, and it is diamagnetic",
            correct: true,
            feedback: "Yes. Colour doesn't always mean unpaired d electrons.",
          },
          { text: "No flaw: Mn(+7) is d⁵", feedback: "Mn has 7 valence electrons; at +7 it has none left: d⁰." },
          { text: "The colour comes from potassium", feedback: "K⁺ salts are usually colourless." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Predict which of these ions are coloured in aqueous solution: Ti⁴⁺, V³⁺, Cu⁺, Mn²⁺, Sc³⁺ (Ti 22, V 23, Cu 29, Mn 25, Sc 21).",
      steps: [
        "Ti⁴⁺: [Ar] 3d⁰. V³⁺: [Ar] 3d². Cu⁺: [Ar] 3d¹⁰. Mn²⁺: [Ar] 3d⁵. Sc³⁺: [Ar] 3d⁰.",
        "Coloured ions need a partly filled d subshell: V³⁺ (d²) and Mn²⁺ (d⁵).",
        "d⁰ (Ti⁴⁺, Sc³⁺) and d¹⁰ (Cu⁺) are colourless.",
      ],
      answer: "V³⁺ (green) and Mn²⁺ (pale pink) are coloured; Ti⁴⁺, Cu⁺ and Sc³⁺ are colourless.",
    },
    {
      type: "explain-it",
      id: "transition-colour.explain",
      prompt: "Why are most transition metal ions coloured? Explain why Zn²⁺ salts are white while Cu²⁺ salts are blue.",
      modelAnswer:
        "In a transition metal ion surrounded by ligands, the d orbitals split into levels of different energy. If the d subshell is partly filled, an electron can absorb light from the visible region and jump from a lower to a higher d level, a d–d transition. The ion then shows the complementary colour of the light absorbed. Zn²⁺ is 3d¹⁰: its d orbitals are full, so no d–d transition is possible and its salts are white. Cu²⁺ is 3d⁹: an electron can be promoted to the half-empty upper level by absorbing red-orange light, so its salts appear blue.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-colour.exam-sc",
          question: "Why is Sc³⁺ colourless in aqueous solution?",
          modelAnswer: "It has a 3d⁰ configuration, so no d–d transition is possible.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-colour.exam-ar",
          question:
            "**Assertion (A):** Cu⁺ salts are colourless.\n**Reason (R):** Cu⁺ has a completely filled 3d¹⁰ configuration.",
          options: ar(0, [
            "Correct. No d–d transition is possible.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-colour.exam-ligand",
          question: "Why can the same metal ion show different colours in different compounds?",
          modelAnswer: "The colour depends on the size of the splitting of the d orbitals, which depends on the ligands around the ion.\nDifferent ligands give different splittings, so different wavelengths are absorbed and different colours are seen.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-colour.exam-which",
          question: "Which ion is coloured in water?",
          options: [
            { text: "Fe³⁺", correct: true, feedback: "Yes. d⁵: yellow." },
            { text: "Zn²⁺", feedback: "d¹⁰: colourless." },
            { text: "Ti⁴⁺", feedback: "d⁰: colourless." },
            { text: "Sc³⁺", feedback: "d⁰: colourless." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "d–d transition", meaning: "Excitation of an electron from a lower to a higher split d level by absorbing visible light." }],
      points: [
        "Coloured if the ion has partly filled d orbitals; colour seen is complementary to light absorbed.",
        "Colourless: Sc³⁺, Ti⁴⁺ (d⁰); Zn²⁺, Cu⁺ (d¹⁰).",
        "Ti³⁺ purple, V³⁺ green, Cr³⁺ violet, Mn²⁺ pink, Mn³⁺ violet, Fe²⁺ green, Fe³⁺ yellow, Co²⁺ pink, Ni²⁺ green, Cu²⁺ blue.",
        "MnO₄⁻ and Cr₂O₇²⁻ are d⁰ but coloured by charge transfer.",
        "Colour depends on the ligands (size of splitting).",
      ],
      mistakes: ["Don't give the absorbed colour as the colour seen.", "Colour doesn't always mean unpaired d electrons (MnO₄⁻)."],
      examTips: ["Quote the ion's d configuration: d⁰ or d¹⁰ → colourless."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-colour.p-colourless",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which ion is colourless in aqueous solution?",
      "options": [
        {
          "text": "Fe³⁺",
          "feedback": "3d⁵: yellow."
        },
        {
          "text": "Cu²⁺",
          "feedback": "3d⁹: blue."
        },
        {
          "text": "Ni²⁺",
          "feedback": "3d⁸: green."
        },
        {
          "text": "Zn²⁺",
          "correct": true,
          "feedback": "3d¹⁰: no d–d transition."
        }
      ]
    },
    {
      "id": "transition-colour.p-ar-sc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Sc³⁺ salts are colourless.\n**Reason (R):** Sc³⁺ has no d electrons, so no d–d transition is possible.",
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
      "id": "transition-colour.p-colour-why",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Why are most transition metal ions coloured? Name two colourless ions and explain why they are colourless.",
      "modelAnswer": "In the presence of ligands the d orbitals split in energy, and an electron in a partly filled d subshell can absorb visible light and jump to a higher d level (a d–d transition).\nThe ion shows the complementary colour of the light absorbed.\nSc³⁺ (3d⁰) and Zn²⁺ (3d¹⁰) are colourless, because with no d electrons or a full d subshell no d–d transition is possible."
    },
    {
      "id": "transition-colour.p-pick",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Which of these ions are coloured in water: Fe³⁺, Zn²⁺, Cr³⁺, Sc³⁺, Ni²⁺? Explain.",
      "modelAnswer": "Fe³⁺ (3d⁵), Cr³⁺ (3d³) and Ni²⁺ (3d⁸) have partly filled d subshells, so they are coloured (yellow, violet and green).\nZn²⁺ (3d¹⁰) has a full d subshell and Sc³⁺ (3d⁰) has none.\nNo d–d transition is possible for Zn²⁺ and Sc³⁺, so they are colourless."
    },
    {
      "id": "transition-colour.p-case-solutions",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A teacher shows aqueous solutions of five salts: CuSO₄ (blue), NiSO₄ (green), FeCl₃ (yellow), ZnSO₄ (colourless) and TiCl₄ (colourless, fuming).",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-colour.p-case-solutions-1",
          "question": "ZnSO₄ is colourless because Zn²⁺ is",
          "options": [
            {
              "text": "3d⁵",
              "feedback": "That's Mn²⁺ or Fe³⁺."
            },
            {
              "text": "3d⁹",
              "feedback": "That's Cu²⁺, which is blue."
            },
            {
              "text": "3d⁰",
              "feedback": "That's Ti⁴⁺ or Sc³⁺."
            },
            {
              "text": "3d¹⁰",
              "correct": true,
              "feedback": "No d–d transition."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-colour.p-case-solutions-2",
          "question": "CuSO₄ solution looks blue because Cu²⁺",
          "options": [
            {
              "text": "has no d electrons",
              "feedback": "It's 3d⁹."
            },
            {
              "text": "absorbs blue light",
              "feedback": "You see what's not absorbed."
            },
            {
              "text": "emits blue light",
              "feedback": "It absorbs, not emits."
            },
            {
              "text": "absorbs orange-red light",
              "correct": true,
              "feedback": "Blue is the complementary colour."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-colour.p-case-solutions-3",
          "question": "Ti⁴⁺ compounds are colourless because Ti⁴⁺ is",
          "options": [
            {
              "text": "3d²",
              "feedback": "That's Ti²⁺."
            },
            {
              "text": "3d¹",
              "feedback": "That's Ti³⁺ (purple)."
            },
            {
              "text": "3d¹⁰",
              "feedback": "Ti⁴⁺ has lost all four valence electrons."
            },
            {
              "text": "3d⁰",
              "correct": true,
              "feedback": "No d electrons to excite."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-colour.p-case-solutions-4",
          "question": "The colour of a transition metal ion depends on",
          "options": [
            {
              "text": "only the metal's mass",
              "feedback": "Splitting depends on ligands."
            },
            {
              "text": "the container",
              "feedback": "No."
            },
            {
              "text": "nothing: each ion has one fixed colour",
              "feedback": "Ligands change it."
            },
            {
              "text": "the ligands around it, which set the d-orbital splitting",
              "correct": true,
              "feedback": "Different ligands, different colours."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-colour.p-ar-kmno4",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** KMnO₄ is intensely coloured.\n**Reason (R):** Mn in KMnO₄ has unpaired d electrons that undergo d–d transitions.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: Mn(+7) is d⁰; the colour is charge transfer."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
