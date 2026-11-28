import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidAcidity: Topic = {
  id: "acid-acidity",
  title: "Physical properties and acidity of carboxylic acids",
  summary: "Carboxylic acids pair up into hydrogen-bonded dimers, boil higher than alcohols, and fizz with sodium bicarbonate, which phenol can't do. Electron-withdrawing groups make them stronger still.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Add sodium hydrogencarbonate solution to ethanoic acid and it fizzes, releasing CO₂. Add it to phenol and nothing happens."],
      question: {
        kind: "mcq",
        id: "acid-acidity.bicarb",
        question: "What does that show?",
        options: [
          {
            text: "Carboxylic acids are stronger acids than carbonic acid; phenol is weaker",
            correct: true,
            feedback: "Yes. Only an acid stronger than H₂CO₃ can release CO₂ from HCO₃⁻: a simple test to tell them apart.",
          },
          { text: "Phenol isn't acidic at all", feedback: "It's acidic (it dissolves in NaOH) but too weak for bicarbonate." },
          { text: "Ethanoic acid contains carbonate", feedback: "The CO₂ comes from the bicarbonate." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Physical properties.** Lower aliphatic acids (up to nine carbons) are liquids with unpleasant smells; higher ones are wax-like solids, nearly odourless because they're not volatile.",
        "Carboxylic acids boil **higher than alcohols** of similar mass because they form **hydrogen-bonded dimers**: two molecules held by two hydrogen bonds. Most acids exist as dimers even in the vapour phase and in aprotic solvents.",
        "Simple acids with up to four carbons mix with water (hydrogen bonding); solubility falls as the hydrocarbon part grows. Benzoic acid, the simplest aromatic acid, is nearly insoluble in cold water.",
      ],
    },
    {
      type: "name-it",
      term: "Acidity of carboxylic acids",
      statement:
        "$\\ce{RCOOH + H2O <=> RCOO- + H3O+}$. The **carboxylate ion** is stabilised by resonance: its negative charge is shared **equally between two oxygen atoms** (both C–O bonds are the same length). This makes carboxylic acids much stronger than alcohols and phenols (in phenoxide the charge spreads to less electronegative carbons). Typical pKa: ethanoic acid **4.76**, benzoic acid **4.19**, methanoic acid **3.75**. The smaller the pKa, the stronger the acid. Strong mineral acids have pKa below 1.",
    },
    {
      type: "predict",
      messages: ["ClCH₂COOH has pKa 2.87; CH₃COOH has pKa 4.76."],
      question: {
        kind: "mcq",
        id: "acid-acidity.chloro",
        question: "Why is chloroethanoic acid stronger?",
        options: [
          {
            text: "Chlorine's electron-withdrawing (–I) effect spreads the negative charge and stabilises the carboxylate ion",
            correct: true,
            feedback: "Yes. Electron-withdrawing groups strengthen acids; electron-donating groups weaken them.",
          },
          { text: "Chlorine is a hydrogen-bond donor", feedback: "The effect is inductive." },
          { text: "Chloroethanoic acid is heavier", feedback: "Mass isn't the reason." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Effect of substituents**: electron-withdrawing groups (EWG) **increase** acidity; electron-donating groups (EDG) **decrease** it. Approximate order of EWG: CF₃ > NO₂ > CN > F > Cl > Br > I > C₆H₅.",
        "The effect grows with the **number** of EWGs: Cl₃CCOOH (0.65) > Cl₂CHCOOH (1.26) > ClCH₂COOH (2.87). It's stronger the **more electronegative** the group: FCH₂COOH > ClCH₂COOH. And it **fades with distance**: 2-chlorobutanoic acid is stronger than 3- and 4-chlorobutanoic acid.",
        "Phenyl or vinyl groups directly on –COOH increase acidity a little (sp² carbon is more electronegative): benzoic acid (4.19) is stronger than ethanoic acid (4.76). CF₃COOH (pKa 0.23) is very strong.",
      ],
    },
    {
      type: "visual",
      visual: "acidity-ladder",
      caption: "Ethanoic acid sits far to the strong side of phenol and ethanol: two equal oxygens share the carboxylate's charge.",
    },
    {
      type: "trap",
      messages: ["A student says: \"4-Chlorobutanoic acid is the strongest chlorobutanoic acid because the chlorine is furthest from the crowded –COOH.\""],
      question: {
        kind: "mcq",
        id: "acid-acidity.distance",
        question: "What's wrong?",
        options: [
          {
            text: "The inductive effect weakens with distance, so 2-chlorobutanoic acid is the strongest",
            correct: true,
            feedback: "Yes. The closer the EWG to –COOH, the bigger the stabilisation.",
          },
          { text: "Nothing", feedback: "Distance weakens the effect." },
          { text: "Chlorine decreases acidity", feedback: "It increases it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of acid strength: CH₃COOH, ClCH₂COOH, FCH₂COOH, CH₃CH₂COOH, Cl₂CHCOOH.",
      steps: [
        "Ethyl is slightly more electron-donating than methyl: CH₃CH₂COOH (4.87) is weakest, then CH₃COOH (4.76).",
        "One halogen: Cl (2.87), then F, which is more electronegative (about 2.6).",
        "Two chlorines: Cl₂CHCOOH (1.26) is strongest.",
      ],
      answer: "CH₃CH₂COOH < CH₃COOH < ClCH₂COOH < FCH₂COOH < Cl₂CHCOOH.",
    },
    {
      type: "explain-it",
      id: "acid-acidity.explain",
      prompt: "Why are carboxylic acids stronger acids than phenols, and how do electron-withdrawing substituents affect their acidity? Give examples.",
      modelAnswer:
        "When a carboxylic acid ionises, the carboxylate ion formed is stabilised by resonance in which the negative charge is shared equally between two electronegative oxygen atoms. In the phenoxide ion the negative charge is delocalised onto less electronegative carbon atoms of the ring, which is less effective, so phenoxide is less stable and phenols are weaker acids; this is why carboxylic acids release CO₂ from sodium hydrogencarbonate but phenols do not. Electron-withdrawing groups such as halogens or nitro groups further stabilise the carboxylate ion by dispersing the negative charge, so they increase acidity: chloroethanoic acid (pKa 2.87) is stronger than ethanoic acid (4.76), and the effect increases with the number of such groups (trichloroethanoic acid is stronger still) and decreases with their distance from –COOH. Electron-donating groups decrease acidity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-acidity.exam-test",
          question: "Give a simple chemical test to distinguish phenol from benzoic acid.",
          modelAnswer: "Add NaHCO₃ solution: benzoic acid gives effervescence of CO₂; phenol does not.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-acidity.exam-ar",
          question:
            "**Assertion (A):** Carboxylic acids have higher boiling points than alcohols of comparable molar mass.\n**Reason (R):** Carboxylic acids exist as hydrogen-bonded dimers.",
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
          id: "acid-acidity.exam-benzoic",
          question: "Why is benzoic acid (pKa 4.19) a stronger acid than ethanoic acid (pKa 4.76)?",
          modelAnswer: "In benzoic acid the –COOH is attached to an sp² carbon of the ring, which is more electronegative than the sp³ carbon of a methyl group.\nIt withdraws electron density and stabilises the carboxylate ion, while the methyl group in ethanoic acid releases electrons and destabilises it.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-acidity.exam-strongest",
          question: "Which is the strongest acid?",
          options: [
            { text: "CF₃COOH", correct: true, feedback: "pKa about 0.23: three very electronegative F atoms." },
            { text: "CCl₃COOH", feedback: "Strong (0.65), but F is more electronegative." },
            { text: "CH₃COOH", feedback: "pKa 4.76." },
            { text: "C₆H₅OH", feedback: "pKa 10." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Hydrogen-bonded dimers → bp higher than alcohols; C₁–C₄ acids miscible with water; benzoic acid nearly insoluble in cold water.",
        "Carboxylate stabilised by resonance over two equal O atoms → stronger than phenols and alcohols; releases CO₂ from NaHCO₃.",
        "pKa: CF₃COOH 0.23, Cl₃CCOOH 0.65, Cl₂CHCOOH 1.26, ClCH₂COOH 2.87, HCOOH 3.75, C₆H₅COOH 4.19, CH₃COOH 4.76, CH₃CH₂COOH 4.87.",
        "EWG increase acidity (more groups, more electronegative, closer = stronger); EDG decrease it.",
      ],
      mistakes: ["Phenol doesn't react with NaHCO₃.", "Inductive effects fade with distance."],
      examTips: ["Compare acidities by the stability of the conjugate base."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-acidity.p-bicarb",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which gives effervescence with NaHCO₃?",
      "options": [
        {
          "text": "Phenol",
          "feedback": "Too weak an acid."
        },
        {
          "text": "Ethanoic acid",
          "correct": true,
          "feedback": "Stronger than carbonic acid."
        },
        {
          "text": "Propanone",
          "feedback": "Not acidic."
        },
        {
          "text": "Ethanol",
          "feedback": "Not acidic enough."
        }
      ]
    },
    {
      "id": "acid-acidity.p-ar-dimer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ethanoic acid has a higher boiling point than ethanol.\n**Reason (R):** Carboxylic acids form hydrogen-bonded dimers.",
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
      "id": "acid-acidity.p-acid-vs-phenol",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Why are carboxylic acids stronger acids than phenols? Give a test that shows this.",
      "modelAnswer": "The carboxylate ion is stabilised by resonance in which the negative charge is shared equally by two oxygen atoms.\nIn phenoxide the charge is spread onto less electronegative ring carbons, which is less effective, so phenols are weaker.\nCarboxylic acids release CO₂ from sodium hydrogencarbonate, while phenols do not."
    },
    {
      "id": "acid-acidity.p-case-chloro",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "pKa values: CH₃COOH 4.76, ClCH₂COOH 2.87, Cl₂CHCOOH 1.26, Cl₃CCOOH 0.65.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-chloro-1",
          "question": "The strongest acid is",
          "options": [
            {
              "text": "ClCH₂COOH",
              "feedback": "Fewer Cl atoms."
            },
            {
              "text": "Cl₃CCOOH",
              "correct": true,
              "feedback": "Lowest pKa."
            },
            {
              "text": "Cl₂CHCOOH",
              "feedback": "Fewer Cl atoms than Cl₃CCOOH."
            },
            {
              "text": "CH₃COOH",
              "feedback": "Highest pKa: weakest."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-chloro-2",
          "question": "Chlorine increases acidity because it",
          "options": [
            {
              "text": "donates electrons",
              "feedback": "It withdraws."
            },
            {
              "text": "adds mass",
              "feedback": "No."
            },
            {
              "text": "withdraws electrons and stabilises the carboxylate ion",
              "correct": true,
              "feedback": "–I effect."
            },
            {
              "text": "forms hydrogen bonds",
              "feedback": "Not the reason."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-chloro-3",
          "question": "More chlorine atoms make the acid",
          "options": [
            {
              "text": "unchanged",
              "feedback": "pKa falls."
            },
            {
              "text": "stronger",
              "correct": true,
              "feedback": "Cumulative effect."
            },
            {
              "text": "weaker",
              "feedback": "Opposite."
            },
            {
              "text": "basic",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-chloro-4",
          "question": "A lower pKa means",
          "options": [
            {
              "text": "a stronger acid",
              "correct": true,
              "feedback": "Larger Ka."
            },
            {
              "text": "a higher boiling point",
              "feedback": "Not related."
            },
            {
              "text": "a stronger base",
              "feedback": "No."
            },
            {
              "text": "a weaker acid",
              "feedback": "Opposite."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-acidity.p-acidity-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the effect of substituents on the acidity of carboxylic acids, with examples of (a) the number of substituents, (b) their electronegativity, (c) their distance from –COOH, (d) electron-donating groups.",
      "modelAnswer": "Electron-withdrawing groups stabilise the carboxylate ion by dispersing its negative charge, so they increase acidity.\n(a) More such groups give a stronger acid: Cl₃CCOOH > Cl₂CHCOOH > ClCH₂COOH.\n(b) A more electronegative group gives a stronger acid: FCH₂COOH > ClCH₂COOH.\n(c) The effect fades with distance: 2-chlorobutanoic acid > 3-chlorobutanoic acid > 4-chlorobutanoic acid.\n(d) Electron-donating groups destabilise the carboxylate and decrease acidity: CH₃CH₂COOH is weaker than CH₃COOH, which is weaker than HCOOH."
    },
    {
      "id": "acid-acidity.p-ar-benzoic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Benzoic acid is a stronger acid than ethanoic acid.\n**Reason (R):** Benzoic acid is almost insoluble in cold water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but solubility isn't why it's stronger."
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
      "id": "acid-acidity.p-order",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Arrange in increasing order of acid strength, with reasons: CH₃COOH, FCH₂COOH, ClCH₂COOH, CH₃CH₂COOH.",
      "modelAnswer": "CH₃CH₂COOH < CH₃COOH < ClCH₂COOH < FCH₂COOH.\nThe ethyl group is slightly more electron-donating than methyl, destabilising the carboxylate a little more.\nHalogens withdraw electrons and stabilise the carboxylate; fluorine, being more electronegative, has the larger effect."
    },
    {
      "id": "acid-acidity.p-ka",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Ethanoic acid (pKa 4.76) is weaker than chloroethanoic acid (pKa 2.87). The ratio Ka(ethanoic)/Ka(chloroethanoic) is about",
      "options": [
        {
          "text": "78",
          "feedback": "That's the inverse."
        },
        {
          "text": "0.013",
          "correct": true,
          "feedback": "10^(−4.76 + 2.87) = 10^(−1.89)."
        },
        {
          "text": "0.6",
          "feedback": "Use powers of ten."
        },
        {
          "text": "1.9",
          "feedback": "That's the pKa difference."
        }
      ]
    },
    {
      "id": "acid-acidity.p-bicarb-calc",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "What mass of NaHCO₃ is needed to neutralise 2.0 g of propanoic acid (M = 74)? (NaHCO₃ = 84)",
      "modelAnswer": "Moles of propanoic acid = 2.0 ÷ 74 = 0.0270 mol, which react 1:1 with NaHCO₃.\nMass of NaHCO₃ = 0.0270 × 84 = 2.27 g."
    },
    {
      "id": "acid-acidity.p-distance",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Arrange 2-, 3- and 4-chlorobutanoic acid in decreasing acid strength, and explain.",
      "modelAnswer": "2-Chlorobutanoic acid > 3-chlorobutanoic acid > 4-chlorobutanoic acid.\nChlorine's electron-withdrawing inductive effect stabilises the carboxylate ion.\nThe inductive effect weakens rapidly with distance along the chain, so the closer Cl is to –COOH, the stronger the acid."
    },
    {
      "id": "acid-acidity.p-case-test",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Four unlabelled bottles hold phenol, ethanoic acid, ethanol and propanal. A student has NaHCO₃ solution, neutral FeCl₃ solution and Tollens' reagent.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-test-1",
          "question": "NaHCO₃ identifies",
          "options": [
            {
              "text": "propanal",
              "feedback": "No."
            },
            {
              "text": "ethanoic acid (effervescence)",
              "correct": true,
              "feedback": "Only the carboxylic acid."
            },
            {
              "text": "phenol",
              "feedback": "Too weak."
            },
            {
              "text": "ethanol",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-test-2",
          "question": "Neutral FeCl₃ gives a violet colour with",
          "options": [
            {
              "text": "propanal",
              "feedback": "No."
            },
            {
              "text": "ethanoic acid",
              "feedback": "Gives a different (red) colour, not violet."
            },
            {
              "text": "phenol",
              "correct": true,
              "feedback": "Characteristic test for phenols."
            },
            {
              "text": "ethanol",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-test-3",
          "question": "Tollens' reagent identifies",
          "options": [
            {
              "text": "ethanoic acid",
              "feedback": "No."
            },
            {
              "text": "propanal",
              "correct": true,
              "feedback": "Silver mirror."
            },
            {
              "text": "ethanol",
              "feedback": "No."
            },
            {
              "text": "phenol",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-acidity.p-case-test-4",
          "question": "The remaining bottle, ethanol, could be confirmed with",
          "options": [
            {
              "text": "NaHCO₃",
              "feedback": "Negative."
            },
            {
              "text": "Fehling's solution",
              "feedback": "Negative."
            },
            {
              "text": "2,4-DNP",
              "feedback": "Negative."
            },
            {
              "text": "the iodoform test",
              "correct": true,
              "feedback": "CH₃CH(OH)–."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-acidity.p-acidity-compare-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare the acidity of ethanol, phenol, ethanoic acid and chloroethanoic acid, and explain the order using the stability of their conjugate bases.",
      "modelAnswer": "Order of acidity: ethanol < phenol < ethanoic acid < chloroethanoic acid.\nEthoxide has its negative charge localised on oxygen and destabilised by the ethyl group, so ethanol is the weakest acid.\nPhenoxide's charge is delocalised over the ring carbons, giving some stabilisation.\nIn ethanoate the charge is shared equally between two electronegative oxygen atoms, which is much more effective, so ethanoic acid is stronger.\nIn chloroethanoate, chlorine's –I effect disperses the charge further, so chloroethanoic acid is strongest."
    },
  ],
  // practice-bank:end
};
