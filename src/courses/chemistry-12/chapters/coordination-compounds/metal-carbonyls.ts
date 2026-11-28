import type { Topic } from "../../schema";
import { ar } from "../shared";

export const metalCarbonyls: Topic = {
  id: "metal-carbonyls",
  title: "Bonding in metal carbonyls",
  summary: "Carbon monoxide hands the metal an electron pair, and the metal hands some back. Each gift strengthens the other.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Carbon monoxide is poisonous because it binds very strongly to the iron in haemoglobin. It also binds strongly to many metals in their zero oxidation state, as in $\\ce{[Ni(CO)4]}$."],
      question: {
        kind: "mcq",
        id: "metal-carbonyls.strong",
        question: "A neutral metal atom has no positive charge to attract a lone pair. Why can CO still bind so strongly?",
        options: [
          {
            text: "The metal also donates electrons back into CO, so the bond works both ways",
            correct: true,
            feedback: "Yes. CO donates a lone pair to the metal (σ bond), and the metal donates d electrons into an empty orbital of CO (π bond). The two strengthen each other.",
          },
          { text: "CO carries a large negative charge", feedback: "CO is a neutral molecule." },
          { text: "CO forms ionic bonds with metals", feedback: "The bonding is covalent, with electron donation in both directions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compounds with only carbonyl ligands, **homoleptic carbonyls**, are formed by most transition metals, and their structures are simple.",
        "$\\ce{[Ni(CO)4]}$ is **tetrahedral**, $\\ce{[Fe(CO)5]}$ **trigonal bipyramidal** and $\\ce{[Cr(CO)6]}$ **octahedral**. $\\ce{[Mn2(CO)10]}$ is two square pyramidal $\\ce{Mn(CO)5}$ units joined by an Mn–Mn bond; $\\ce{[Co2(CO)8]}$ has a Co–Co bond bridged by two CO groups.",
      ],
    },
    {
      type: "name-it",
      term: "Synergic bonding",
      statement:
        "The metal–carbon bond has both σ and π character. **σ bond:** the lone pair on carbon is donated into a vacant metal orbital. **π bond:** a filled metal d orbital donates electrons into the vacant antibonding π* orbital of CO (**back bonding**). Each donation strengthens the other, so the M–CO bond is strengthened: a **synergic** effect.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "metal-carbonyls.co-bond",
        question: "Back bonding puts electrons into CO's antibonding π* orbital. What happens to the C≡O bond itself?",
        options: [
          {
            text: "It is weakened slightly, as its bond order falls",
            correct: true,
            feedback: "Yes. Electrons in an antibonding orbital weaken the C–O bond, while the metal–carbon bond gets stronger.",
          },
          { text: "It gets stronger", feedback: "Adding electrons to an antibonding orbital lowers the bond order. It's the M–C bond that strengthens." },
          { text: "It is unchanged", feedback: "Filling π* does affect the C–O bond: it lowers the bond order." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$\\ce{[Fe(CO)5]}$."],
      question: {
        kind: "mcq",
        id: "metal-carbonyls.fe-shape",
        question: "What are the oxidation state of Fe and the shape?",
        options: [
          { text: "0, trigonal bipyramidal", correct: true, feedback: "Yes. CO is neutral, so Fe is 0. Five ligands: trigonal bipyramidal." },
          { text: "+5, octahedral", feedback: "CO carries no charge, so Fe is 0. And five ligands can't be octahedral." },
          { text: "0, square planar", feedback: "Square planar has four ligands. Five gives trigonal bipyramidal." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "metal-carbonyls.explain-synergic",
      prompt: "Explain the synergic bonding in metal carbonyls.",
      modelAnswer:
        "The metal–carbon bond in a metal carbonyl has both σ and π character. The σ bond forms when the lone pair on the carbon atom of CO is donated into a vacant orbital of the metal. The π bond forms when a filled d orbital of the metal donates a pair of electrons into the vacant antibonding π* orbital of CO (back bonding). The σ donation makes the metal more able to back-donate, and back donation makes CO a better σ donor, so the two effects reinforce each other and strengthen the metal–ligand bond: this is the synergic effect.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "metal-carbonyls.exam-shape",
          question: "What is the shape of $\\ce{[Cr(CO)6]}$?",
          modelAnswer: "Octahedral.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "metal-carbonyls.exam-ar-pi",
          question:
            "**Assertion (A):** The metal–carbon bond in metal carbonyls is strengthened by synergic bonding.\n**Reason (R):** Carbon monoxide is a neutral ligand.",
          options: ar(1, [
            "Both are true, but CO being neutral doesn't explain the synergic effect (σ donation plus π back donation).",
            "Correct. Both statements are true, but R does not explain A.",
            "R is true: CO carries no charge.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "metal-carbonyls.exam-structures",
          question: "Describe the structures of $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$.",
          modelAnswer: "[Mn₂(CO)₁₀] is made of two square pyramidal Mn(CO)₅ units joined by an Mn–Mn bond.\n[Co₂(CO)₈] has a Co–Co bond bridged by two CO groups, with three terminal CO groups on each cobalt.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "metal-carbonyls.exam-donor",
          question: "In the M–CO σ bond, the electron pair comes from:",
          options: [
            { text: "the lone pair on the carbon atom", correct: true, feedback: "Yes: CO bonds through carbon." },
            { text: "the lone pair on the oxygen atom", feedback: "CO bonds to metals through carbon." },
            { text: "a filled metal d orbital", feedback: "That forms the π (back) bond, not the σ bond." },
            { text: "the C≡O π bond", feedback: "The σ bond uses carbon's lone pair." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Homoleptic carbonyls", meaning: "Compounds of a metal with only carbonyl (CO) ligands, e.g. [Ni(CO)₄]." },
        { term: "Synergic bonding", meaning: "σ donation from CO's carbon lone pair to the metal, plus π back donation from a filled metal d orbital to CO's π* orbital; each strengthens the other and the M–C bond." },
      ],
      points: [
        "[Ni(CO)₄] tetrahedral; [Fe(CO)₅] trigonal bipyramidal; [Cr(CO)₆] octahedral.",
        "[Mn₂(CO)₁₀]: two square pyramidal Mn(CO)₅ units, Mn–Mn bond. [Co₂(CO)₈]: Co–Co bond bridged by two CO.",
        "Metals in carbonyls are usually in the zero oxidation state.",
        "Back bonding strengthens M–C but weakens C–O.",
      ],
      mistakes: ["Don't say CO bonds through oxygen.", "Don't describe only the σ bond: mention back bonding."],
      examTips: ["Name both components (σ donation, π back donation) and the word 'synergic'."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "metal-carbonyls.p-ar-ni0",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Nickel is in the zero oxidation state in $\\ce{[Ni(CO)4]}$.\n**Reason (R):** CO is a neutral ligand and the complex carries no charge.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. x + 4(0) = 0, so x = 0."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R gives exactly the calculation for A."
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
      "id": "metal-carbonyls.p-fe-co5",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The shape of $\\ce{[Fe(CO)5]}$ is",
      "options": [
        {
          "text": "octahedral",
          "feedback": "That's [Cr(CO)₆]."
        },
        {
          "text": "trigonal bipyramidal",
          "correct": true,
          "feedback": "Five ligands."
        },
        {
          "text": "square pyramidal",
          "feedback": "That's each Mn(CO)₅ unit in [Mn₂(CO)₁₀]."
        },
        {
          "text": "tetrahedral",
          "feedback": "That's [Ni(CO)₄]."
        }
      ]
    },
    {
      "id": "metal-carbonyls.p-synergic",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain the bonding between a metal and CO in a metal carbonyl.",
      "modelAnswer": "A σ bond forms when the lone pair on the carbon atom of CO is donated into a vacant orbital of the metal.\nA π bond forms when a filled d orbital of the metal donates electrons into the vacant antibonding π* orbital of CO (back bonding).\nThe two donations reinforce each other (a synergic effect), strengthening the metal–carbon bond."
    },
    {
      "id": "metal-carbonyls.p-co-weaken",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Back bonding strengthens the metal–carbon bond in a metal carbonyl. What does it do to the C–O bond, and why?",
      "modelAnswer": "It weakens the C–O bond slightly (lowers its bond order).\nThe metal donates electrons into the antibonding π* orbital of CO, and electrons in an antibonding orbital weaken the bond."
    },
    {
      "id": "metal-carbonyls.p-case-carbonyls",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Most transition metals form homoleptic carbonyls. $\\ce{[Ni(CO)4]}$ is tetrahedral and $\\ce{[Cr(CO)6]}$ octahedral. $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$ each contain a metal–metal bond.",
      "parts": [
        {
          "kind": "mcq",
          "id": "metal-carbonyls.p-case-carbonyls-1",
          "question": "In $\\ce{[Mn2(CO)10]}$, each Mn(CO)₅ unit is",
          "options": [
            {
              "text": "octahedral",
              "feedback": "Each Mn has five CO plus the Mn–Mn bond."
            },
            {
              "text": "trigonal bipyramidal",
              "feedback": "That's [Fe(CO)₅]."
            },
            {
              "text": "square pyramidal",
              "correct": true,
              "feedback": "Two square pyramids joined by an Mn–Mn bond."
            },
            {
              "text": "tetrahedral",
              "feedback": "Five CO per Mn."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "metal-carbonyls.p-case-carbonyls-2",
          "question": "In $\\ce{[Co2(CO)8]}$, the number of bridging CO groups is",
          "options": [
            {
              "text": "4",
              "feedback": "Only two bridge."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "The Co–Co bond is bridged by two CO."
            },
            {
              "text": "8",
              "feedback": "Six are terminal; two bridge."
            },
            {
              "text": "0",
              "feedback": "Two CO groups bridge the cobalt atoms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "metal-carbonyls.p-case-carbonyls-3",
          "question": "The oxidation state of the metal in these carbonyls is",
          "options": [
            {
              "text": "it varies from +1 to +3",
              "feedback": "All are zero."
            },
            {
              "text": "+1",
              "feedback": "Neutral ligands, neutral compounds."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "CO is neutral and the compounds are neutral."
            },
            {
              "text": "+2",
              "feedback": "No charged ligands."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "metal-carbonyls.p-case-carbonyls-4",
          "question": "The M–CO π bond forms by donation of electrons",
          "options": [
            {
              "text": "from a filled metal d orbital into CO's π* orbital",
              "correct": true,
              "feedback": "Back bonding."
            },
            {
              "text": "from oxygen's lone pair into the metal",
              "feedback": "CO bonds through carbon."
            },
            {
              "text": "from carbon's lone pair into a metal orbital",
              "feedback": "That's the σ bond."
            },
            {
              "text": "from CO's π orbital into the metal",
              "feedback": "The π bond is metal-to-ligand (back donation)."
            }
          ]
        }
      ]
    },
    {
      "id": "metal-carbonyls.p-full-carbonyls",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe the structures of $\\ce{[Ni(CO)4]}$, $\\ce{[Fe(CO)5]}$, $\\ce{[Cr(CO)6]}$, $\\ce{[Mn2(CO)10]}$ and $\\ce{[Co2(CO)8]}$, and explain the synergic bonding in metal carbonyls.",
      "modelAnswer": "[Ni(CO)₄] is tetrahedral, [Fe(CO)₅] is trigonal bipyramidal and [Cr(CO)₆] is octahedral.\n[Mn₂(CO)₁₀] consists of two square pyramidal Mn(CO)₅ units joined by an Mn–Mn bond.\n[Co₂(CO)₈] has a Co–Co bond bridged by two CO groups.\nThe M–C σ bond forms by donation of the lone pair on carbon into a vacant metal orbital; the M–C π bond forms by donation from a filled metal d orbital into the vacant π* orbital of CO.\nThese two donations reinforce each other (the synergic effect), strengthening the metal–carbon bond."
    },
  ],
  // practice-bank:end
};
