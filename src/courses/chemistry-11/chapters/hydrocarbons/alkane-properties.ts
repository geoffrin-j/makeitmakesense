import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkaneProperties: Topic = {
  id: "alkane-properties",
  title: "Properties of alkanes",
  summary: "Branching lowers boiling point, and sunlight lets chlorine attack methane one hydrogen at a time.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Three alkanes with the same formula, $\\ce{C5H12}$: n-pentane (straight chain), isopentane (one branch) and neopentane (compact, highly branched).",
      ],
      question: {
        kind: "mcq",
        id: "alkane-properties.bp",
        question: "Which has the lowest boiling point?",
        options: [
          { text: "Neopentane", correct: true, feedback: "Yes. 282.5 K, versus 301 K (isopentane) and 309 K (n-pentane)." },
          { text: "n-Pentane", feedback: "The straight chain has the largest surface contact and the highest boiling point." },
          { text: "All the same: same formula", feedback: "Shape matters: branching reduces surface area and weakens attractions." },
        ],
      },
      after: ["Branching makes the molecule more spherical: less surface contact, weaker van der Waals forces, lower boiling point. Alkanes are non-polar and insoluble in water."],
    },
    {
      type: "name-it",
      intro: "Alkanes react mainly by substitution, often through free radicals.",
      term: "Halogenation of alkanes",
      statement:
        "In diffused sunlight or heat, a halogen replaces hydrogen atoms one at a time: $\\ce{CH4 + Cl2 ->[h\\nu] CH3Cl + HCl}$, then $\\ce{CH2Cl2}$, $\\ce{CHCl3}$, $\\ce{CCl4}$. Reactivity: $\\ce{F2 > Cl2 > Br2 > I2}$. Hydrogens are replaced most easily from tertiary carbons: 3° > 2° > 1°.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "alkane-properties.most-reactive-halogen",
        question: "Which halogen reacts most vigorously with methane?",
        options: [
          { text: "Fluorine", correct: true, feedback: "Yes. Fluorination is so violent it's explosive, which is why it isn't done directly. Reactivity: F₂ > Cl₂ > Br₂ > I₂." },
          { text: "Chlorine", feedback: "Chlorine reacts well in light, but fluorine is far more violent. The order is F₂ > Cl₂ > Br₂ > I₂." },
          { text: "Iodine", feedback: "Iodination is the slowest, and reversible. Fluorine is the most reactive." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The mechanism is a **free radical chain**. **Initiation:** light splits $\\ce{Cl2}$ into two Cl· radicals. **Propagation:** Cl· takes H from $\\ce{CH4}$ to give ·CH₃, which grabs Cl from $\\ce{Cl2}$, regenerating Cl·.",
        "**Termination:** two radicals combine (Cl· + Cl·, ·CH₃ + Cl·, ·CH₃ + ·CH₃, which also gives some ethane).",
      ],
    },
    {
      type: "trap",
      messages: ["A mixture of methane and chlorine is kept in a dark cupboard at room temperature."],
      question: {
        kind: "mcq",
        id: "alkane-properties.dark",
        question: "What happens?",
        options: [
          { text: "Nothing significant", correct: true, feedback: "Yes. Without light (or heat), Cl₂ isn't split into radicals, so the chain never starts." },
          { text: "Rapid chlorination", feedback: "The initiation step needs light or heat to break Cl–Cl." },
          { text: "An explosion", feedback: "In the dark there's no initiation. (In bright sunlight, though, it can be violent.)" },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Combustion:** $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$, releasing 890 kJ mol⁻¹. That's why alkanes are fuels. **Controlled oxidation:** methane with $\\ce{O2}$ over Cu (523 K, 100 atm) gives methanol; with $\\ce{Mo2O3}$, methanal.",
        "**Isomerisation** (n-alkane → branched, with $\\ce{AlCl3}$/HCl), **aromatisation** (hexane → benzene over $\\ce{Cr2O3}$/$\\ce{V2O5}$/$\\ce{Mo2O3}$ at 773 K), **steam reforming** ($\\ce{CH4 + H2O ->[Ni] CO + 3H2}$) and **pyrolysis** (cracking into smaller molecules) complete the list.",
      ],
    },
    {
      type: "worked",
      problem: "(a) Balance the combustion of octane, $\\ce{C8H18}$. (b) How many monochloro products does propane give with $\\ce{Cl2}$ in light?",
      steps: [
        "(a) For $\\ce{C_nH_{2n+2}}$: $n$ $\\ce{CO2}$ and $(n + 1)$ $\\ce{H2O}$. Octane: 8 $\\ce{CO2}$ + 9 $\\ce{H2O}$, needing (16 + 9)/2 = 12.5 $\\ce{O2}$.",
        "Double to clear the half: $\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$.",
        "(b) Propane, $\\ce{CH3CH2CH3}$, has two kinds of H: six on the end carbons and two on the middle carbon.",
        "Replacing an end H gives 1-chloropropane; replacing a middle H gives 2-chloropropane.",
      ],
      answer: "(a) 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O; (b) two products: 1-chloropropane and 2-chloropropane.",
    },
    {
      type: "explain-it",
      id: "alkane-properties.explain-branch",
      prompt: "Explain why the boiling points of isomeric alkanes decrease with branching.",
      modelAnswer:
        "Alkanes are held together by weak van der Waals forces, which depend on the surface area of contact between molecules. Branching makes a molecule more compact and nearly spherical, reducing its surface area. So intermolecular attractions are weaker and less energy is needed to separate the molecules: n-pentane 309 K > isopentane 301 K > neopentane 282.5 K.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkane-properties.exam-steps",
          question: "Name the three steps of the free radical mechanism of chlorination of methane.",
          modelAnswer: "Initiation, propagation and termination.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkane-properties.exam-ar-branch",
          question:
            "**Assertion (A):** Neopentane has a lower boiling point than n-pentane.\n**Reason (R):** Branching reduces surface area and weakens van der Waals forces.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkane-properties.exam-initiation",
          question: "Write the initiation and two propagation steps for the chlorination of methane.",
          modelAnswer:
            "Initiation: Cl₂ → (hν) 2Cl·.\nPropagation: Cl· + CH₄ → ·CH₃ + HCl; ·CH₃ + Cl₂ → CH₃Cl + Cl·.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkane-properties.exam-aromatisation",
          question: "Heating n-hexane at 773 K and 10–20 atm over $\\ce{Cr2O3}$ / $\\ce{V2O5}$ / $\\ce{Mo2O3}$ gives:",
          options: [
            { text: "Benzene", correct: true, feedback: "Yes. Aromatisation: cyclisation and dehydrogenation." },
            { text: "Cyclohexane", feedback: "It goes further: hydrogen is removed to give the aromatic ring." },
            { text: "Hexene", feedback: "The chain closes into a ring and becomes aromatic." },
            { text: "Methane", feedback: "That would be cracking. These conditions cause aromatisation." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Halogenation", meaning: "Substitution of H in an alkane by halogen, via a free radical chain (needs light or heat)." },
        { term: "Pyrolysis (cracking)", meaning: "Decomposition of higher alkanes into smaller alkanes and alkenes by heating." },
        { term: "Aromatisation", meaning: "Conversion of n-alkanes (≥6 C) into aromatic hydrocarbons over metal oxide catalysts." },
      ],
      points: [
        "Boiling points: n-pentane 309 K > isopentane 301 K > neopentane 282.5 K.",
        "Halogen reactivity: F₂ > Cl₂ > Br₂ > I₂; H reactivity 3° > 2° > 1°.",
        "Mechanism: initiation (Cl₂ → 2Cl·), propagation, termination.",
        "Combustion of CH₄: ΔcH = −890 kJ mol⁻¹.",
        "CH₄ + O₂ (Cu, 523 K, 100 atm) → CH₃OH; with Mo₂O₃ → HCHO.",
        "Steam reforming: CH₄ + H₂O (Ni) → CO + 3H₂.",
      ],
      mistakes: [
        "Don't forget light or heat for free-radical halogenation.",
        "Don't say alkanes undergo addition reactions.",
      ],
      examTips: [
        "Show radicals with a dot (Cl·, ·CH₃) in mechanisms.",
        "Conditions (light, catalyst, temperature) are often asked; learn them with each reaction.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkane-properties.p-bp-pentane",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which isomer of $\\ce{C5H12}$ has the highest boiling point?",
      "options": [
        {
          "text": "2-Methylbutane",
          "feedback": "Branching lowers the boiling point."
        },
        {
          "text": "Pentane",
          "correct": true,
          "feedback": "Straight chain: largest surface contact."
        },
        {
          "text": "All are equal",
          "feedback": "Branching changes the bp."
        },
        {
          "text": "2,2-Dimethylpropane",
          "feedback": "It's the most branched: lowest bp."
        }
      ]
    },
    {
      "id": "alkane-properties.p-ar-inert",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Alkanes are fairly unreactive under ordinary conditions.\n**Reason (R):** C–C and C–H bonds are strong and almost non-polar.",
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
      "id": "alkane-properties.p-radical",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Outline the free-radical mechanism for the chlorination of methane in sunlight.",
      "modelAnswer": "Initiation: light splits chlorine molecules into chlorine atoms, $\\ce{Cl2 ->[h\\nu] 2Cl^.}$.\nPropagation: a chlorine atom takes a hydrogen from methane, $\\ce{CH4 + Cl^. -> CH3^. + HCl}$, and the methyl radical takes a chlorine, $\\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$.\nTermination: two radicals combine, for example $\\ce{CH3^. + Cl^. -> CH3Cl}$ or $\\ce{2CH3^. -> C2H6}$, which ends the chain."
    },
    {
      "id": "alkane-properties.p-case-bp",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The three isomers of $\\ce{C5H12}$ have boiling points: pentane 309 K, 2-methylbutane 301 K and 2,2-dimethylpropane 282.5 K. Alkanes are held together only by weak van der Waals forces.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-bp-1",
          "question": "The trend shows that branching",
          "options": [
            {
              "text": "raises the boiling point",
              "feedback": "More branching, lower bp."
            },
            {
              "text": "changes the molecular formula",
              "feedback": "All are C₅H₁₂."
            },
            {
              "text": "lowers the boiling point",
              "correct": true,
              "feedback": "309 → 301 → 282.5 K."
            },
            {
              "text": "has no effect",
              "feedback": "The bps differ by 26 K."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-bp-2",
          "question": "The reason is that branched molecules",
          "options": [
            {
              "text": "are polar",
              "feedback": "They're non-polar."
            },
            {
              "text": "are more compact and have less surface contact",
              "correct": true,
              "feedback": "So the van der Waals forces are weaker."
            },
            {
              "text": "are heavier",
              "feedback": "All have the same mass."
            },
            {
              "text": "form hydrogen bonds",
              "feedback": "Alkanes can't."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-bp-3",
          "question": "At room temperature (298 K), 2,2-dimethylpropane is a",
          "options": [
            {
              "text": "liquid",
              "feedback": "It boils below room temperature."
            },
            {
              "text": "plasma",
              "feedback": "It's a gas."
            },
            {
              "text": "solid",
              "feedback": "It's a gas."
            },
            {
              "text": "gas",
              "correct": true,
              "feedback": "Its bp is 282.5 K, below 298 K."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-bp-4",
          "question": "Among straight-chain alkanes, boiling point",
          "options": [
            {
              "text": "falls as the chain gets longer",
              "feedback": "It rises."
            },
            {
              "text": "stays constant",
              "feedback": "It rises."
            },
            {
              "text": "rises as the chain gets longer",
              "correct": true,
              "feedback": "Larger molecules, stronger forces."
            },
            {
              "text": "depends only on branching",
              "feedback": "Chain length matters."
            }
          ]
        }
      ]
    },
    {
      "id": "alkane-properties.p-props-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe five chemical reactions of alkanes, with an equation or conditions for each.",
      "modelAnswer": "Combustion: alkanes burn in excess air to give carbon dioxide and water, releasing heat, for example $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$.\nControlled oxidation: heating methane with oxygen under pressure over a copper catalyst gives methanol.\nHalogenation: in sunlight, chlorine replaces hydrogen atoms one by one, giving chloromethane, dichloromethane and so on.\nIsomerisation: straight-chain alkanes are converted into branched ones by heating with anhydrous AlCl₃ and HCl, as when hexane gives 2-methylpentane.\nAromatisation: hexane heated to 773 K over oxides of chromium, vanadium or molybdenum gives benzene and hydrogen."
    },
    {
      "id": "alkane-properties.p-isom-arom",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe isomerisation, aromatisation and pyrolysis of alkanes, giving the conditions for each.",
      "modelAnswer": "Isomerisation: heating a straight-chain alkane with anhydrous AlCl₃ and HCl gives branched isomers, for example hexane gives 2-methylpentane.\nAromatisation: hexane passed over oxides of chromium, vanadium or molybdenum at 773 K and 10–20 atm gives benzene and hydrogen.\nPyrolysis (cracking): heating large alkanes strongly without air breaks them into smaller alkanes and alkenes, as in making fuel gas."
    },
    {
      "id": "alkane-properties.p-case-chlorination",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Methane reacts with chlorine in diffused sunlight, and a mixture of products forms: $\\ce{CH3Cl}$, $\\ce{CH2Cl2}$, $\\ce{CHCl3}$ and $\\ce{CCl4}$. Small amounts of ethane are also found.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-chlorination-1",
          "question": "The reaction does not happen in the dark at room temperature because",
          "options": [
            {
              "text": "chlorine is too stable at all temperatures",
              "feedback": "Light splits it."
            },
            {
              "text": "methane is a gas",
              "feedback": "It's about initiation."
            },
            {
              "text": "the products are toxic",
              "feedback": "It needs light to start."
            },
            {
              "text": "light is needed to split Cl₂ into atoms",
              "correct": true,
              "feedback": "That's the initiation step."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-chlorination-2",
          "question": "A mixture of products forms because",
          "options": [
            {
              "text": "chlorine is impure",
              "feedback": "It's sequential substitution."
            },
            {
              "text": "methane has isomers",
              "feedback": "It doesn't."
            },
            {
              "text": "light breaks C–C bonds",
              "feedback": "Methane has no C–C bonds."
            },
            {
              "text": "further hydrogens on the product are also replaced",
              "correct": true,
              "feedback": "Substitution continues."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-chlorination-3",
          "question": "The ethane formed shows that",
          "options": [
            {
              "text": "ethane was an impurity",
              "feedback": "It's evidence for radicals."
            },
            {
              "text": "the reaction is ionic",
              "feedback": "It's free-radical."
            },
            {
              "text": "methyl radicals are present and can join together",
              "correct": true,
              "feedback": "A termination step."
            },
            {
              "text": "chlorine contains carbon",
              "feedback": "CH₃· + CH₃·."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-properties.p-case-chlorination-4",
          "question": "Using excess methane favours",
          "options": [
            {
              "text": "no reaction",
              "feedback": "It favours CH₃Cl."
            },
            {
              "text": "$\\ce{CHCl3}$",
              "feedback": "Excess methane favours monosubstitution."
            },
            {
              "text": "$\\ce{CCl4}$",
              "feedback": "That needs excess chlorine."
            },
            {
              "text": "$\\ce{CH3Cl}$",
              "correct": true,
              "feedback": "Cl atoms more often meet CH₄ than CH₃Cl."
            }
          ]
        }
      ]
    },
    {
      "id": "alkane-properties.p-monochloro",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many monochloro products (structural isomers) does 2-methylbutane give?",
      "options": [
        {
          "text": "5",
          "feedback": "The two methyls on C2 are equivalent."
        },
        {
          "text": "3",
          "feedback": "Count the CH₃ on C4 separately from the two on C2."
        },
        {
          "text": "2",
          "feedback": "There are four kinds of H."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Four different kinds of hydrogen."
        }
      ]
    },
    {
      "id": "alkane-properties.p-ar-neopentane",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** 2,2-Dimethylpropane has a lower boiling point than pentane.\n**Reason (R):** Branching makes molecules more compact, reducing the surface area for van der Waals forces.",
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
      "id": "alkane-properties.p-propane-cl",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Monochlorination of propane gives two products. Name them, and explain why the 2-chloro product forms in more than the expected share.",
      "modelAnswer": "The products are 1-chloropropane and 2-chloropropane; propane has six primary and two secondary hydrogens, so 1-chloropropane would be expected to dominate.\nIn fact a secondary hydrogen is removed more easily, because it gives a more stable secondary radical, so 2-chloropropane forms in a larger share than the 6 : 2 ratio suggests."
    },
    {
      "id": "alkane-properties.p-halogenation-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Write the steps of the free-radical chlorination of ethane. (b) Explain why a mixture of products forms. (c) Why is the order of reactivity of halogens F₂ > Cl₂ > Br₂ > I₂? (d) Why is iodination reversible?",
      "modelAnswer": "(a) Initiation: light splits chlorine, $\\ce{Cl2 -> 2Cl^.}$; propagation: $\\ce{C2H6 + Cl^. -> C2H5^. + HCl}$, then $\\ce{C2H5^. + Cl2 -> C2H5Cl + Cl^.}$.\nTermination: radicals combine, for example $\\ce{C2H5^. + Cl^. -> C2H5Cl}$ or two ethyl radicals forming butane.\n(b) Chlorine atoms can also attack chloroethane, so polychlorinated products such as dichloroethanes also form.\n(c) Fluorine reacts violently because it forms very strong C–F and H–F bonds; the reactivity falls down the group as these bonds get weaker.\n(d) The HI formed is a strong reducing agent and turns iodoalkanes back into alkanes, so iodination is reversible unless an oxidising agent such as $\\ce{HIO3}$ removes the HI."
    },
  ],
  // practice-bank:end
};
