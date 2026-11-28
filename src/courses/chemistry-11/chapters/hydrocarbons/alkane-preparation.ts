import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkanePreparation: Topic = {
  id: "alkane-preparation",
  title: "Preparation of alkanes",
  summary: "Four routes to alkanes, and why two of them can never give you methane.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Vanaspati ghee is made by adding hydrogen to vegetable oils, which contain C=C bonds, using a nickel catalyst.",
        "The same idea works on simple alkenes: $\\ce{CH2=CH2 + H2 ->[Ni] CH3-CH3}$.",
      ],
      question: {
        kind: "mcq",
        id: "alkane-preparation.hydrogenation",
        question: "What does the catalyst do here?",
        options: [
          {
            text: "Helps H₂ add across the double bond, making the compound saturated",
            correct: true,
            feedback: "Yes. Pt and Pd work at room temperature; Ni needs higher temperature and pressure.",
          },
          { text: "Removes hydrogen from the molecule", feedback: "Hydrogen is added, not removed." },
          { text: "Breaks the molecule into smaller pieces", feedback: "The carbon chain stays intact; only H₂ is added." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Methods of preparing alkanes",
      statement:
        "**From unsaturated hydrocarbons:** add $\\ce{H2}$ with Pt, Pd or Ni. **From alkyl halides:** (i) reduce with zinc and dilute HCl; (ii) **Wurtz reaction**: $\\ce{2R-X + 2Na ->[dry ether] R-R + 2NaX}$ (doubles the carbon chain). **From carboxylic acids:** (i) **decarboxylation**: heat the sodium salt with soda lime (NaOH + CaO) to get an alkane with one carbon less; (ii) **Kolbe's electrolysis** of the sodium or potassium salt gives an alkane with an even number of carbons at the anode.",
    },
    {
      type: "chat",
      messages: [
        "**Kolbe's electrolysis** joins two alkyl groups using electricity. Electrolyse an aqueous solution of sodium acetate: at the anode, acetate ions lose an electron and then $\\ce{CO2}$, leaving methyl radicals.",
        "Two methyl radicals join: $\\ce{2CH3COONa + 2H2O -> CH3-CH3 + 2CO2 + H2 + 2NaOH}$. Ethane forms at the anode, hydrogen at the cathode.",
      ],
    },
    {
      type: "predict",
      messages: ["Decarboxylation: $\\ce{CH3COONa + NaOH ->[CaO][\\Delta] ? + Na2CO3}$."],
      question: {
        kind: "mcq",
        id: "alkane-preparation.decarb",
        question: "Which alkane forms from sodium acetate?",
        options: [
          { text: "Methane", correct: true, feedback: "Yes. One carbon fewer: CH₃COONa → CH₄." },
          { text: "Ethane", feedback: "Decarboxylation removes the carboxyl carbon, leaving one carbon fewer." },
          { text: "Propane", feedback: "Carbon is lost, not gained." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Wurtz joins two alkyl groups. Kolbe's electrolysis joins two alkyl groups."],
      question: {
        kind: "mcq",
        id: "alkane-preparation.methane",
        question: "Can either method make methane?",
        options: [
          { text: "No: both join two alkyl groups, so the product has at least 2 carbons", correct: true, feedback: "Yes. Methane needs decarboxylation of sodium acetate, or reduction of CH₃X." },
          { text: "Yes, Wurtz with CH₃Br", feedback: "CH₃Br + CH₃Br via Wurtz gives ethane, not methane." },
          { text: "Yes, Kolbe with sodium acetate", feedback: "Kolbe's electrolysis of sodium acetate gives ethane (two CH₃ joined)." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you make (a) butane by the Wurtz reaction, (b) ethane by decarboxylation, (c) ethane by Kolbe's electrolysis?",
      steps: [
        "(a) Wurtz joins two identical alkyl groups. Butane is two ethyl groups: $\\ce{2CH3CH2Br + 2Na ->[dry ether] CH3CH2CH2CH3 + 2NaBr}$.",
        "(b) Decarboxylation removes one carbon (as $\\ce{CO2}$, ending up in $\\ce{Na2CO3}$). For a 2-carbon alkane, start with a 3-carbon salt: sodium propanoate. $\\ce{CH3CH2COONa + NaOH ->[CaO][\\Delta] CH3CH3 + Na2CO3}$.",
        "(c) Kolbe joins two alkyl groups from the salt. Ethane = two methyls, so electrolyse sodium acetate (ethanoate).",
      ],
      answer: "(a) Bromoethane + Na (dry ether); (b) sodium propanoate + soda lime; (c) electrolysis of sodium acetate. Decarboxylation loses a carbon; Wurtz and Kolbe double the alkyl group.",
    },
    {
      type: "explain-it",
      id: "alkane-preparation.explain-wurtz",
      prompt: "Why is the Wurtz reaction not suitable for making alkanes with an odd number of carbon atoms?",
      modelAnswer:
        "To get an odd-carbon alkane, you'd need two different alkyl halides (e.g. CH₃Br and C₂H₅Br for propane). But sodium joins any two alkyl groups at random, so you'd also get CH₃–CH₃ and C₂H₅–C₂H₅. The result is a mixture of ethane, propane and butane that is hard to separate.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkane-preparation.exam-wurtz",
          question: "Write the equation for the Wurtz reaction of bromoethane.",
          modelAnswer: "$\\ce{2CH3CH2Br + 2Na ->[dry ether] CH3CH2CH2CH3 + 2NaBr}$ (butane).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkane-preparation.exam-ar-kolbe",
          question:
            "**Assertion (A):** Methane cannot be prepared by Kolbe's electrolysis.\n**Reason (R):** Kolbe's electrolysis joins two alkyl groups, giving alkanes with at least two carbons.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkane-preparation.exam-kolbe",
          question: "What is formed at the anode in the Kolbe electrolysis of aqueous sodium acetate? Write the overall equation.",
          modelAnswer: "Ethane (and CO₂) at the anode; H₂ (and NaOH) at the cathode.\n$\\ce{2CH3COONa + 2H2O -> CH3CH3 + 2CO2 + H2 + 2NaOH}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkane-preparation.exam-mixture",
          question: "Wurtz reaction of a mixture of $\\ce{CH3Br}$ and $\\ce{C2H5Br}$ gives:",
          options: [
            { text: "Ethane, propane and butane", correct: true, feedback: "Yes. CH₃–CH₃, CH₃–C₂H₅ and C₂H₅–C₂H₅ all form." },
            { text: "Only propane", feedback: "Sodium can't control which groups pair up." },
            { text: "Only ethane and butane", feedback: "The mixed coupling (propane) forms too." },
            { text: "Methane and ethane", feedback: "Wurtz couples groups; methane doesn't form." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wurtz reaction", meaning: "Alkyl halide + sodium in dry ether → higher alkane with double the carbons." },
        { term: "Decarboxylation", meaning: "Heating a sodium carboxylate with soda lime to remove CO₂, giving an alkane with one carbon less." },
        { term: "Kolbe's electrolysis", meaning: "Electrolysis of sodium/potassium carboxylate gives an even-carbon alkane at the anode." },
      ],
      points: [
        "Hydrogenation: Pt/Pd at room temperature; Ni at higher T and P.",
        "Reduction of R–X by Zn + dil. HCl gives R–H.",
        "Wurtz: even-carbon alkanes; mixtures if two different halides are used.",
        "CH₃COONa + NaOH (CaO) → CH₄ + Na₂CO₃.",
        "Methane can't be made by Wurtz or Kolbe.",
      ],
      mistakes: [
        "Don't forget decarboxylation loses one carbon.",
        "Don't use Wurtz to make odd-carbon alkanes from one halide.",
      ],
      examTips: [
        "Write catalysts and conditions over the arrow.",
        "Count carbons: decarboxylation −1; Wurtz and Kolbe ×2 (alkyl part).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkane-preparation.p-butane",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to prepare butane: one from an alkene and one by electrolysis.",
      "modelAnswer": "But-1-ene (or but-2-ene) adds hydrogen over a nickel catalyst to give butane: $\\ce{CH2=CHCH2CH3 + H2 ->[Ni] CH3CH2CH2CH3}$.\nKolbe's electrolysis of aqueous sodium propanoate gives butane at the anode, along with carbon dioxide."
    },
    {
      "id": "alkane-preparation.p-kolbe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In Kolbe's electrolysis of aqueous sodium acetate, the hydrocarbon formed at the anode is",
      "options": [
        {
          "text": "ethene",
          "feedback": "The product is saturated."
        },
        {
          "text": "ethane",
          "correct": true,
          "feedback": "Two methyl radicals join."
        },
        {
          "text": "methane",
          "feedback": "Two CH₃ groups combine."
        },
        {
          "text": "propane",
          "feedback": "Each acetate gives one CH₃."
        }
      ]
    },
    {
      "id": "alkane-preparation.p-ar-wurtz-odd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The Wurtz reaction is a good way to make alkanes with an odd number of carbon atoms.\n**Reason (R):** With two different alkyl halides, the Wurtz reaction gives a mixture of alkanes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: odd alkanes need two different halides, which give a hard-to-separate mixture."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "alkane-preparation.p-kolbe-eq",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the overall equation for Kolbe's electrolysis of aqueous sodium acetate, and name the products at each electrode.",
      "modelAnswer": "The overall reaction is $\\ce{2CH3COONa + 2H2O -> CH3CH3 + 2CO2 + H2 + 2NaOH}$.\nEthane and carbon dioxide are formed at the anode, while hydrogen is given off at the cathode, leaving sodium hydroxide in solution."
    },
    {
      "id": "alkane-preparation.p-methods-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe five ways to prepare ethane, with an equation for each.",
      "modelAnswer": "Hydrogenation: ethene adds hydrogen over a nickel catalyst: $\\ce{CH2=CH2 + H2 -> CH3CH3}$.\nReduction of an alkyl halide: bromoethane is reduced with zinc and dilute hydrochloric acid to give ethane.\nWurtz reaction: iodomethane heated with sodium in dry ether gives ethane: $\\ce{2CH3I + 2Na -> CH3CH3 + 2NaI}$.\nDecarboxylation: sodium propanoate heated with soda lime loses carbon dioxide to give ethane.\nKolbe's electrolysis: aqueous sodium acetate gives ethane and carbon dioxide at the anode."
    },
    {
      "id": "alkane-preparation.p-case-wurtz",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In the Wurtz reaction, alkyl halides are heated with sodium in dry ether: $\\ce{2RX + 2Na -> R-R + 2NaX}$. A student heats a mixture of iodomethane and iodoethane with sodium.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkane-preparation.p-case-wurtz-1",
          "question": "The alkanes formed are",
          "options": [
            {
              "text": "ethane, propane and butane",
              "correct": true,
              "feedback": "CH₃–CH₃, CH₃–C₂H₅ and C₂H₅–C₂H₅."
            },
            {
              "text": "only propane",
              "feedback": "The same groups can also join together."
            },
            {
              "text": "only butane",
              "feedback": "Three alkanes form."
            },
            {
              "text": "methane and ethane",
              "feedback": "The alkyl groups join."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-preparation.p-case-wurtz-2",
          "question": "Why must the ether be dry?",
          "options": [
            {
              "text": "Dry ether is cheaper",
              "feedback": "Water reacts with sodium."
            },
            {
              "text": "Sodium reacts with water",
              "correct": true,
              "feedback": "Water would destroy the sodium."
            },
            {
              "text": "Ether dissolves water",
              "feedback": "Sodium would react with water."
            },
            {
              "text": "Water is an alkyl halide",
              "feedback": "Sodium reacts with it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-preparation.p-case-wurtz-3",
          "question": "Methane can't be made by the Wurtz reaction because",
          "options": [
            {
              "text": "sodium doesn't react with iodomethane",
              "feedback": "It does: it gives ethane."
            },
            {
              "text": "methane is too reactive",
              "feedback": "R–R has at least two carbons."
            },
            {
              "text": "methane is a gas",
              "feedback": "It's about joining two groups."
            },
            {
              "text": "the product always has at least two carbons",
              "correct": true,
              "feedback": "Two alkyl groups join."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkane-preparation.p-case-wurtz-4",
          "question": "Kolbe's electrolysis of sodium propanoate would give",
          "options": [
            {
              "text": "hexane",
              "feedback": "Each propanoate gives C₂H₅."
            },
            {
              "text": "propane",
              "feedback": "Two C₂H₅ groups join."
            },
            {
              "text": "ethane",
              "feedback": "Each propanoate gives C₂H₅."
            },
            {
              "text": "butane",
              "correct": true,
              "feedback": "Two ethyl radicals join."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
