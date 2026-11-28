import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloarenePreparation: Topic = {
  id: "haloarene-preparation",
  title: "Preparing haloarenes",
  summary: "You can't make chlorobenzene from phenol. Instead, halogenate the ring directly with a Lewis acid, or go through a diazonium salt.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Benzene doesn't react with chlorine in the dark at room temperature. Add a little anhydrous FeCl₃ and chlorobenzene forms."],
      question: {
        kind: "mcq",
        id: "haloarene-preparation.fecl3",
        question: "What does FeCl₃ do?",
        options: [
          {
            text: "It acts as a Lewis acid, polarising Cl₂ to generate the electrophile Cl⁺",
            correct: true,
            feedback: "Yes. $\\ce{Cl2 + FeCl3 -> Cl+ + FeCl4-}$. The electrophile then attacks the ring.",
          },
          { text: "It supplies chlorine atoms by itself", feedback: "It's a catalyst; Cl₂ supplies the chlorine." },
          { text: "It reduces benzene", feedback: "It helps generate an electrophile." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electrophilic substitution",
      statement:
        "Aryl chlorides and bromides are made by electrophilic substitution of arenes with chlorine or bromine in the presence of a **Lewis acid catalyst** such as iron or iron(III) chloride, in the dark: $\\ce{C6H6 + Cl2 ->[Fe, dark] C6H5Cl + HCl}$. With methylbenzene (toluene), a mixture of o- and p-chlorotoluene forms; they are easily separated because their melting points differ a lot. Iodination is reversible and needs an oxidising agent (HNO₃, HIO₄) to remove HI; fluorination is too violent.",
    },
    {
      type: "predict",
      messages: ["Toluene, C₆H₅CH₃, is chlorinated with Cl₂/FeCl₃ in the dark."],
      question: {
        kind: "mcq",
        id: "haloarene-preparation.toluene",
        question: "The main products are",
        options: [
          { text: "o- and p-chlorotoluene", correct: true, feedback: "Yes. –CH₃ directs substitution to ortho and para positions." },
          { text: "m-chlorotoluene only", feedback: "CH₃ is o/p directing." },
          { text: "benzyl chloride", feedback: "That's side-chain chlorination, with light and heat, not FeCl₃ in the dark." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**From amines: the Sandmeyer reaction.** Dissolve a primary aromatic amine in cold aqueous mineral acid and add sodium nitrite at 273–278 K: this gives a **diazonium salt**, $\\ce{C6H5N2+Cl-}$ (diazotisation).",
        "Mix the fresh diazonium salt with **cuprous chloride** or **cuprous bromide**: the –N₂⁺ group is replaced by –Cl or –Br, and nitrogen gas bubbles off. For iodobenzene, simply shake the diazonium salt with **potassium iodide**.",
      ],
    },
    {
      type: "name-it",
      term: "Sandmeyer reaction",
      statement:
        "$\\ce{C6H5N2+X- ->[Cu2X2] C6H5X + N2}$ (X = Cl, Br). Iodoarenes: $\\ce{C6H5N2+Cl- + KI -> C6H5I + KCl + N2}$. The diazonium salt is prepared by treating a primary aromatic amine with $\\ce{NaNO2}$ and mineral acid at 273–278 K.",
    },
    {
      type: "trap",
      messages: ["A student tries to make chlorobenzene by heating phenol with PCl₅, as you would for an alcohol."],
      question: {
        kind: "mcq",
        id: "haloarene-preparation.phenol",
        question: "Why is this not a practical route?",
        options: [
          {
            text: "The C–O bond in phenol has partial double-bond character from resonance and is hard to break",
            correct: true,
            feedback: "Yes. Aryl halides are made by ring halogenation or via diazonium salts instead.",
          },
          { text: "Phenol is not an alcohol at all, so it has no –OH", feedback: "It has an –OH, but it's bonded to an sp² ring carbon." },
          { text: "PCl₅ doesn't contain chlorine", feedback: "It does; the issue is the strong C–O bond." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Starting from aniline, outline how to make (a) bromobenzene and (b) iodobenzene.",
      steps: [
        "Diazotisation: $\\ce{C6H5NH2 + NaNO2 + 2HCl ->[273–278 K] C6H5N2+Cl- + NaCl + 2H2O}$.",
        "(a) Sandmeyer: warm the diazonium salt with Cu₂Br₂ (in HBr): $\\ce{C6H5N2+ -> C6H5Br + N2}$.",
        "(b) Shake the diazonium salt solution with KI: $\\ce{C6H5N2+Cl- + KI -> C6H5I + KCl + N2}$.",
      ],
      answer: "Diazotise aniline at 0–5 °C, then Cu₂Br₂ for bromobenzene or KI for iodobenzene.",
    },
    {
      type: "explain-it",
      id: "haloarene-preparation.explain",
      prompt: "Describe two methods of preparing haloarenes, with equations.",
      modelAnswer:
        "Electrophilic substitution: an arene is treated with chlorine or bromine in the presence of a Lewis acid catalyst such as iron or FeCl₃, in the dark, e.g. C₆H₆ + Cl₂ → C₆H₅Cl + HCl; the catalyst generates the electrophile Cl⁺. Sandmeyer reaction: a primary aromatic amine is diazotised with sodium nitrite and cold mineral acid at 273–278 K to give a diazonium salt, which is then treated with cuprous chloride or cuprous bromide to replace –N₂⁺ by –Cl or –Br, releasing nitrogen: C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (with Cu₂Cl₂). Iodobenzene is made by shaking the diazonium salt with potassium iodide.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "haloarene-preparation.exam-sandmeyer",
          question: "What reagent converts benzenediazonium chloride into chlorobenzene?",
          modelAnswer: "Cuprous chloride, Cu₂Cl₂ (Sandmeyer reaction).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "haloarene-preparation.exam-ar",
          question:
            "**Assertion (A):** Chlorobenzene cannot easily be made from phenol and HCl.\n**Reason (R):** The C–O bond in phenol has partial double-bond character.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "haloarene-preparation.exam-iodine",
          question: "Why does direct iodination of benzene need an oxidising agent such as HNO₃?",
          modelAnswer: "Iodination is reversible: the HI formed reduces the iodobenzene back to benzene.\nThe oxidising agent removes HI by oxidising it to iodine, so the reaction goes forward.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "haloarene-preparation.exam-temp",
          question: "Diazotisation is carried out at 273–278 K because",
          options: [
            { text: "diazonium salts decompose at higher temperatures", correct: true, feedback: "Yes. They're unstable and are used immediately." },
            { text: "NaNO₂ boils above 278 K", feedback: "That's not the reason." },
            { text: "amines freeze above 278 K", feedback: "No." },
            { text: "the reaction is endothermic", feedback: "Stability of the product is the reason." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Sandmeyer reaction", meaning: "Replacement of –N₂⁺ in a diazonium salt by –Cl or –Br using Cu₂Cl₂ or Cu₂Br₂." }],
      formulas: [
        { tex: "\\ce{C6H6 + Cl2 ->[Fe, dark] C6H5Cl + HCl}", note: "Lewis acid catalyst." },
        { tex: "\\ce{C6H5N2+Cl- + KI -> C6H5I + KCl + N2}", note: "Iodobenzene." },
      ],
      points: [
        "Electrophilic substitution with Fe/FeCl₃ in the dark; toluene → o- and p-chlorotoluene (separable by melting point).",
        "Iodination needs HNO₃ or HIO₄ to remove HI; fluorination too violent.",
        "Diazotisation: ArNH₂ + NaNO₂ + HCl at 273–278 K.",
        "Aryl halides can't be made from phenols with HX/PCl₅.",
      ],
      mistakes: ["Light + heat chlorinates the side chain of toluene; Fe in the dark chlorinates the ring."],
      examTips: ["Always state the temperature (273–278 K) for diazotisation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "haloarene-preparation.p-sandmeyer",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the Sandmeyer reaction for preparing chlorobenzene from aniline, with equations.",
      "modelAnswer": "Aniline is diazotised with sodium nitrite and hydrochloric acid at 273–278 K: C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O.\nThe benzenediazonium chloride is then mixed with cuprous chloride.\nThe –N₂⁺ group is replaced by –Cl, and nitrogen gas is released: C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂ (Cu₂Cl₂)."
    },
    {
      "id": "haloarene-preparation.p-ar-iodination",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Direct iodination of benzene is carried out in the presence of an oxidising agent such as HNO₃.\n**Reason (R):** HI formed in the reaction is a strong oxidising agent.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: HI is a reducing agent."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because the oxidising agent removes HI, a reducing agent that would reverse the reaction."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "haloarene-preparation.p-case-toluene-cl",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Toluene is chlorinated under two conditions: (1) Cl₂ with FeCl₃ in the dark; (2) Cl₂ with UV light and heat.",
      "parts": [
        {
          "kind": "mcq",
          "id": "haloarene-preparation.p-case-toluene-cl-1",
          "question": "Condition 1 gives mainly",
          "options": [
            {
              "text": "m-chlorotoluene",
              "feedback": "CH₃ is o/p directing."
            },
            {
              "text": "chlorobenzene",
              "feedback": "The methyl group stays."
            },
            {
              "text": "benzyl chloride",
              "feedback": "That's side-chain substitution (condition 2)."
            },
            {
              "text": "o- and p-chlorotoluene",
              "correct": true,
              "feedback": "Ring substitution, o/p by CH₃."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-preparation.p-case-toluene-cl-2",
          "question": "Condition 2 gives mainly",
          "options": [
            {
              "text": "o-chlorotoluene",
              "feedback": "That needs a Lewis acid in the dark."
            },
            {
              "text": "benzyl chloride, C₆H₅CH₂Cl",
              "correct": true,
              "feedback": "Free-radical substitution on the side chain."
            },
            {
              "text": "hexachlorocyclohexane",
              "feedback": "That's addition to benzene."
            },
            {
              "text": "toluene is unchanged",
              "feedback": "It reacts."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-preparation.p-case-toluene-cl-3",
          "question": "FeCl₃ in condition 1 acts as",
          "options": [
            {
              "text": "a free-radical initiator",
              "feedback": "That's light."
            },
            {
              "text": "a reducing agent",
              "feedback": "It's a Lewis acid."
            },
            {
              "text": "a solvent",
              "feedback": "It's a catalyst."
            },
            {
              "text": "a Lewis acid catalyst generating Cl⁺",
              "correct": true,
              "feedback": "Electrophile generation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloarene-preparation.p-case-toluene-cl-4",
          "question": "The o- and p-isomers are easy to separate because they",
          "options": [
            {
              "text": "have different colours",
              "feedback": "Both colourless."
            },
            {
              "text": "have different molecular formulas",
              "feedback": "Same formula."
            },
            {
              "text": "have very different melting points",
              "correct": true,
              "feedback": "Para melts much higher."
            },
            {
              "text": "react differently with water",
              "feedback": "That's not used."
            }
          ]
        }
      ]
    },
    {
      "id": "haloarene-preparation.p-phenol-no",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why can't chlorobenzene be prepared by treating phenol with HCl, while ethyl chloride can be made from ethanol and HCl?",
      "modelAnswer": "In phenol the lone pair on oxygen is delocalised into the ring, giving the C–O bond partial double-bond character, and the carbon is sp², so the bond is hard to break.\nIn ethanol the C–O bond is a normal single bond to an sp³ carbon, so it can be broken and replaced by Cl."
    },
  ],
  // practice-bank:end
};
