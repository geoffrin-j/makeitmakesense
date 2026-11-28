import type { Topic } from "../../schema";
import { ar } from "../shared";

export const etherPreparation: Topic = {
  id: "ether-preparation",
  title: "Preparing ethers",
  summary: "Heat ethanol with sulphuric acid at 413 K and you get ether; at 443 K, ethene. For unsymmetrical ethers, Williamson's method is the reliable route.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Ethanol and concentrated H₂SO₄ give ethoxyethane (diethyl ether) at 413 K but ethene at 443 K."],
      question: {
        kind: "mcq",
        id: "ether-preparation.temperature",
        question: "Why does temperature decide the product?",
        options: [
          {
            text: "At the lower temperature one alcohol molecule attacks another (substitution); at the higher temperature elimination wins",
            correct: true,
            feedback: "Yes. Dehydration can be between two molecules (ether) or within one molecule (alkene).",
          },
          { text: "Ether boils away at 443 K", feedback: "The product changes; it isn't just evaporation." },
          { text: "H₂SO₄ decomposes at 443 K", feedback: "The acid still works; the reaction path changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**1. Dehydration of alcohols.** With conc. H₂SO₄ at **413 K**, two ethanol molecules lose one water molecule: $\\ce{2C2H5OH ->[H2SO4][413 K] C2H5OC2H5 + H2O}$.",
        "Mechanism: (i) ethanol is protonated; (ii) a second ethanol molecule attacks the protonated one (an SN2 step), expelling water; (iii) loss of H⁺ gives the ether.",
        "This works for **primary** alcohols, making **symmetrical** ethers. Secondary and tertiary alcohols give alkenes instead, because their carbocations lose H⁺ readily.",
      ],
    },
    {
      type: "name-it",
      term: "Williamson synthesis",
      statement:
        "An **alkyl halide** reacts with a **sodium alkoxide** to give an ether: $\\ce{R-X + R'-O-Na+ -> R-O-R' + NaX}$. It makes both **symmetrical and unsymmetrical** ethers. It's an **SN2** reaction, so the alkyl halide should be **primary**: with secondary and especially tertiary halides, the strongly basic alkoxide causes **elimination**, giving alkenes. So the tertiary group, if any, must come from the alkoxide.",
    },
    {
      type: "predict",
      messages: ["You want 2-methoxy-2-methylpropane, $\\ce{(CH3)3C-O-CH3}$, by Williamson synthesis."],
      question: {
        kind: "mcq",
        id: "ether-preparation.choice",
        question: "Which combination works?",
        options: [
          { text: "CH₃Br + (CH₃)₃CO⁻Na⁺", correct: true, feedback: "Yes. Primary (methyl) halide + bulky alkoxide: clean SN2." },
          { text: "(CH₃)₃CBr + CH₃O⁻Na⁺", feedback: "The tertiary halide would mostly eliminate, giving 2-methylpropene." },
          { text: "Either works equally", feedback: "Only one avoids elimination." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Phenols can be converted to ethers too: phenol + NaOH gives sodium phenoxide, which reacts with an alkyl halide: $\\ce{C6H5O-Na+ + CH3Br -> C6H5OCH3 + NaBr}$ (anisole). The halide must be the alkyl part; aryl halides don't react by SN2.",
      ],
    },
    {
      type: "trap",
      messages: ["A student tries to make methoxybenzene from bromobenzene and sodium methoxide."],
      question: {
        kind: "mcq",
        id: "ether-preparation.aryl",
        question: "Why does this fail?",
        options: [
          {
            text: "Aryl halides don't undergo SN2; use sodium phenoxide with a methyl halide instead",
            correct: true,
            feedback: "Yes. The C–Br bond in bromobenzene is too strong and the ring blocks backside attack.",
          },
          { text: "Methoxide is too weak a nucleophile", feedback: "It's strong; the aryl halide is the problem." },
          { text: "Bromobenzene reacts to give phenol instead", feedback: "It hardly reacts at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Suggest the best reactants for Williamson synthesis of (a) ethoxyethane, (b) 1-ethoxypropane, (c) ethoxybenzene.",
      steps: [
        "(a) C₂H₅Br + C₂H₅O⁻Na⁺: both primary, fine.",
        "(b) Either CH₃CH₂CH₂Br + C₂H₅O⁻Na⁺ or C₂H₅Br + CH₃CH₂CH₂O⁻Na⁺: both halides are primary.",
        "(c) C₆H₅O⁻Na⁺ + C₂H₅Br: the halide must be the alkyl group, since aryl halides don't do SN2.",
      ],
      answer: "Always pair a primary (or methyl) halide with the alkoxide or phenoxide.",
    },
    {
      type: "explain-it",
      id: "ether-preparation.explain",
      prompt: "Describe the Williamson synthesis. Why are primary alkyl halides used, and what happens with tertiary alkyl halides?",
      modelAnswer:
        "In the Williamson synthesis an alkyl halide is treated with a sodium alkoxide, and the alkoxide ion displaces the halide by an SN2 reaction to give an ether: R–X + R′O⁻Na⁺ → R–O–R′ + NaX. Both symmetrical and unsymmetrical ethers can be made. Primary alkyl halides are used because SN2 needs an unhindered carbon. Alkoxides are strong bases as well as nucleophiles, so with secondary and especially tertiary alkyl halides elimination competes and the main product is an alkene; for example tert-butyl bromide with sodium methoxide gives 2-methylpropene rather than the ether.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ether-preparation.exam-413",
          question: "What is the main product when ethanol is heated with conc. H₂SO₄ at 413 K?",
          modelAnswer: "Ethoxyethane (diethyl ether).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ether-preparation.exam-ar",
          question:
            "**Assertion (A):** tert-Butyl methyl ether is not made from tert-butyl bromide and sodium methoxide.\n**Reason (R):** Sodium methoxide is a strong base, and tertiary halides undergo elimination.",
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
          id: "ether-preparation.exam-mech",
          question: "Write the steps of the mechanism for the formation of ethoxyethane from ethanol with acid at 413 K.",
          modelAnswer: "Ethanol is protonated by the acid to give the ethyloxonium ion, C₂H₅OH₂⁺.\nA second ethanol molecule attacks it by SN2, displacing water, and the protonated ether then loses H⁺ to give C₂H₅OC₂H₅.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ether-preparation.exam-not",
          question: "Acid-catalysed dehydration is NOT suitable for making ethers from",
          options: [
            { text: "tertiary alcohols", correct: true, feedback: "They give alkenes." },
            { text: "methanol", feedback: "Methanol gives methoxymethane." },
            { text: "ethanol", feedback: "Ethanol gives ethoxyethane at 413 K." },
            { text: "propan-1-ol", feedback: "A primary alcohol; it can give the ether." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Williamson synthesis", meaning: "R–X + R′O⁻Na⁺ → R–O–R′ + NaX (SN2); best with primary R–X." }],
      formulas: [{ tex: "\\ce{2C2H5OH ->[H2SO4][413 K] C2H5OC2H5 + H2O}", note: "At 443 K, ethene forms instead." }],
      points: [
        "Acid dehydration: primary alcohols → symmetrical ethers; 2° and 3° give alkenes.",
        "Williamson: symmetrical and unsymmetrical ethers; tertiary halides eliminate (alkoxide is a strong base).",
        "Aryl ethers: phenoxide + alkyl halide (C₆H₅ONa + CH₃Br → anisole); never aryl halide + alkoxide.",
      ],
      mistakes: ["413 K gives ether; 443 K gives alkene.", "Put the tertiary group in the alkoxide, not the halide."],
      examTips: ["When asked for Williamson reactants, check that the halide is primary (or methyl)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ether-preparation.p-ar-williamson",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In the Williamson synthesis, primary alkyl halides are preferred.\n**Reason (R):** Williamson synthesis is an SN1 reaction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it's SN2."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (SN2 needs an unhindered carbon); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ether-preparation.p-case-ether",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student heats ethanol with concentrated sulphuric acid. At 413 K a sweet-smelling volatile liquid forms; at 443 K a gas that decolourises bromine water forms.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ether-preparation.p-case-ether-1",
          "question": "The liquid at 413 K is",
          "options": [
            {
              "text": "ethyl hydrogen sulphate only",
              "feedback": "The ether is the product."
            },
            {
              "text": "ethoxyethane",
              "correct": true,
              "feedback": "Intermolecular dehydration."
            },
            {
              "text": "ethene",
              "feedback": "That's the gas at 443 K."
            },
            {
              "text": "ethanal",
              "feedback": "No oxidation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-preparation.p-case-ether-2",
          "question": "The gas at 443 K is",
          "options": [
            {
              "text": "ethane",
              "feedback": "Saturated: doesn't decolourise."
            },
            {
              "text": "methane",
              "feedback": "No."
            },
            {
              "text": "CO₂",
              "feedback": "No."
            },
            {
              "text": "ethene",
              "correct": true,
              "feedback": "It decolourises bromine water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-preparation.p-case-ether-3",
          "question": "This dehydration method is suitable for making",
          "options": [
            {
              "text": "ethers from tertiary alcohols",
              "feedback": "Those give alkenes."
            },
            {
              "text": "symmetrical ethers from primary alcohols",
              "correct": true,
              "feedback": "2° and 3° give alkenes."
            },
            {
              "text": "any unsymmetrical ether",
              "feedback": "Mixtures would form; use Williamson."
            },
            {
              "text": "aryl ethers",
              "feedback": "Phenols don't react this way."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-preparation.p-case-ether-4",
          "question": "For an unsymmetrical ether, the better method is",
          "options": [
            {
              "text": "Kolbe's reaction",
              "feedback": "That makes salicylic acid."
            },
            {
              "text": "Lucas test",
              "feedback": "That's a test."
            },
            {
              "text": "Reimer–Tiemann",
              "feedback": "That makes salicylaldehyde."
            },
            {
              "text": "Williamson synthesis",
              "correct": true,
              "feedback": "R–X + R′O⁻Na⁺."
            }
          ]
        }
      ]
    },
    {
      "id": "ether-preparation.p-williamson-choice",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Which reactants would you choose to make 2-methoxy-2-methylpropane by Williamson synthesis? Explain.",
      "modelAnswer": "Use sodium tert-butoxide, (CH₃)₃CO⁻Na⁺, with methyl bromide, CH₃Br.\nUsing tert-butyl bromide with sodium methoxide would give mainly 2-methylpropene by elimination, because tertiary halides eliminate with strong bases."
    },
    {
      "id": "ether-preparation.p-ether-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe two methods of preparing ethers. Explain why acid-catalysed dehydration is unsuitable for secondary and tertiary alcohols, and why the Williamson synthesis fails with tertiary alkyl halides.",
      "modelAnswer": "Dehydration: primary alcohols heated with conc. H₂SO₄ at 413 K give symmetrical ethers, e.g. 2C₂H₅OH → C₂H₅OC₂H₅ + H₂O.\nWilliamson synthesis: an alkyl halide reacts with a sodium alkoxide, R–X + R′O⁻Na⁺ → R–O–R′ + NaX, giving symmetrical or unsymmetrical ethers.\nSecondary and tertiary alcohols form relatively stable carbocations that lose H⁺ easily, so they give alkenes rather than ethers.\nThe Williamson synthesis is an SN2 reaction, which is hindered at a tertiary carbon.\nAlkoxides are also strong bases, so with tertiary halides elimination wins and an alkene is formed."
    },
    {
      "id": "ether-preparation.p-phenyl-ether",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why can't methoxybenzene be made from bromobenzene and sodium methoxide? Suggest a better method.",
      "modelAnswer": "Bromobenzene doesn't undergo SN2: its C–Br bond has partial double-bond character and the ring blocks backside attack.\nInstead, react sodium phenoxide with methyl bromide (or methyl iodide): C₆H₅O⁻Na⁺ + CH₃Br → C₆H₅OCH₃ + NaBr."
    },
    {
      "id": "ether-preparation.p-williamson-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the Williamson synthesis with its mechanism. Give suitable reactants for (a) 1-methoxybutane, (b) 2-methoxy-2-methylpropane and (c) ethoxybenzene, justifying each choice.",
      "modelAnswer": "In the Williamson synthesis an alkoxide or phenoxide ion attacks an alkyl halide in an SN2 reaction, displacing the halide ion to form an ether.\n(a) CH₃CH₂CH₂CH₂Br + CH₃O⁻Na⁺ (or CH₃Br + butoxide): both halides are unhindered, so either works.\n(b) (CH₃)₃CO⁻Na⁺ + CH₃Br: the halide must be methyl, since tert-butyl bromide would undergo elimination.\n(c) C₆H₅O⁻Na⁺ + C₂H₅Br: the aryl group must come from phenoxide, as aryl halides don't undergo SN2.\nIn each case the rule is: the halide carbon must be methyl or primary."
    },
  ],
  // practice-bank:end
};
