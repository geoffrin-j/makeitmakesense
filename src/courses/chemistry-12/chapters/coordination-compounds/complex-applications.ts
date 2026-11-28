import type { Topic } from "../../schema";
import { ar } from "../shared";

export const complexApplications: Topic = {
  id: "complex-applications",
  title: "Importance and applications of coordination compounds",
  summary: "Chlorophyll, haemoglobin, gold extraction, water testing and cancer drugs: complexes are everywhere.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Green leaves, red blood and vitamin B₁₂ have something in common."],
      question: {
        kind: "mcq",
        id: "complex-applications.bio",
        question: "What is it?",
        options: [
          {
            text: "Each is a coordination compound of a metal: magnesium, iron and cobalt",
            correct: true,
            feedback: "Yes. Chlorophyll contains Mg, haemoglobin Fe and vitamin B₁₂ (cyanocobalamin) Co, each held by ligands.",
          },
          { text: "They all contain copper", feedback: "Different metals: Mg in chlorophyll, Fe in haemoglobin, Co in B₁₂." },
          { text: "They are all enzymes", feedback: "Not all are enzymes, but all are metal complexes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Biology:** chlorophyll (Mg) drives photosynthesis; haemoglobin (Fe) carries oxygen; vitamin B₁₂ (Co) prevents pernicious anaemia. Enzymes such as carboxypeptidase A and carbonic anhydrase contain coordinated metal ions.",
        "**Analysis:** colour reactions of metal ions with chelating ligands are used to detect and estimate them: EDTA, DMG (dimethylglyoxime, for Ni²⁺), α-nitroso-β-naphthol, cupron.",
      ],
    },
    {
      type: "predict",
      messages: ["Hard water contains Ca²⁺ and Mg²⁺ ions. A lab estimates hardness by titrating the water with Na₂EDTA."],
      question: {
        kind: "mcq",
        id: "complex-applications.hardness",
        question: "Why does EDTA work for this?",
        options: [
          {
            text: "It forms stable complexes with Ca²⁺ and Mg²⁺, and their different stabilities let each be estimated",
            correct: true,
            feedback: "Yes. EDTA is hexadentate and binds these ions strongly; the difference between the calcium and magnesium complexes' stability constants allows selective estimation.",
          },
          { text: "It precipitates them as carbonates", feedback: "EDTA forms soluble complexes, not precipitates." },
          { text: "It oxidises them", feedback: "No redox happens; EDTA forms complexes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Metallurgy:** gold dissolves as $\\ce{[Au(CN)2]-}$ when treated with cyanide in the presence of oxygen and water; adding zinc then gives metallic gold. Silver is extracted the same way. Impure nickel is turned into $\\ce{[Ni(CO)4]}$, which decomposes to give pure nickel.",
        "**Industry:** Wilkinson's catalyst, $\\ce{[(Ph3P)3RhCl]}$, is used to hydrogenate alkenes. Silver and gold electroplate more smoothly and evenly from $\\ce{[Ag(CN)2]-}$ and $\\ce{[Au(CN)2]-}$ than from simple ions. In black-and-white photography, hypo dissolves unexposed AgBr as $\\ce{[Ag(S2O3)2]^3-}$.",
      ],
    },
    {
      type: "trap",
      messages: ["A patient has too much copper building up in the body."],
      question: {
        kind: "mcq",
        id: "complex-applications.chelate-therapy",
        question: "Which treatment uses coordination chemistry to remove it?",
        options: [
          {
            text: "A chelating ligand such as D-penicillamine, which binds the copper so it can be excreted",
            correct: true,
            feedback: "Yes: chelate therapy. D-penicillamine removes excess copper, desferrioxime B removes excess iron, and EDTA treats lead poisoning.",
          },
          { text: "Cisplatin", feedback: "Cisplatin is a platinum complex used against tumours, not for removing copper." },
          { text: "Wilkinson's catalyst", feedback: "That's an industrial hydrogenation catalyst." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Medicine",
      statement:
        "**Chelate therapy** removes toxic amounts of metals: D-penicillamine (excess copper), desferrioxime B (excess iron), EDTA (lead poisoning). Some platinum complexes, such as **cisplatin**, inhibit the growth of tumours.",
    },
    {
      type: "explain-it",
      id: "complex-applications.explain-gold",
      prompt: "How is complex formation used in the extraction of gold?",
      modelAnswer:
        "Gold is treated with a cyanide solution in the presence of oxygen and water, which converts it into the soluble coordination entity [Au(CN)₂]⁻. This separates gold from the ore. Zinc is then added to the solution, which displaces gold and gives metallic gold.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "complex-applications.exam-wilkinson",
          question: "Name the catalyst used for the hydrogenation of alkenes that is a coordination compound, and give its formula.",
          modelAnswer: "Wilkinson's catalyst, [(Ph₃P)₃RhCl].",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "complex-applications.exam-ar-photo",
          question:
            "**Assertion (A):** Hypo solution is used to fix photographic film.\n**Reason (R):** Hypo dissolves unexposed AgBr by forming the complex ion $\\ce{[Ag(S2O3)2]^3-}$.",
          options: ar(0, [
            "Correct. Removing the unexposed AgBr as a soluble complex fixes the image.",
            "R is exactly how hypo fixes the film.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "complex-applications.exam-uses",
          question: "Give one example each of the role of coordination compounds in (a) biological systems, (b) analytical chemistry, (c) medicine.",
          modelAnswer:
            "(a) Haemoglobin, an iron complex, carries oxygen in blood (or chlorophyll, a magnesium complex, in photosynthesis).\n(b) Hardness of water is estimated by titration with Na₂EDTA, which complexes Ca²⁺ and Mg²⁺ (or DMG to detect Ni²⁺).\n(c) Cisplatin is used to treat cancer (or EDTA in lead poisoning).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "complex-applications.exam-mond",
          question: "Pure nickel is obtained by forming and then decomposing:",
          options: [
            { text: "$\\ce{[Ni(CO)4]}$", correct: true, feedback: "Yes: impure Ni forms volatile tetracarbonylnickel(0), which decomposes to give pure Ni." },
            { text: "$\\ce{[Ni(CN)4]^2-}$", feedback: "Purification uses the carbonyl." },
            { text: "$\\ce{[Ni(NH3)6]^2+}$", feedback: "Purification uses the carbonyl, [Ni(CO)₄]." },
            { text: "nickel dimethylglyoximate", feedback: "That's used to detect Ni²⁺, not to purify nickel." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Biology: chlorophyll (Mg), haemoglobin (Fe), vitamin B₁₂ cyanocobalamin (Co); enzymes carboxypeptidase A, carbonic anhydrase.",
        "Analysis: EDTA, DMG, α-nitroso-β-naphthol, cupron; hardness of water by Na₂EDTA titration (Ca²⁺, Mg²⁺).",
        "Metallurgy: gold as [Au(CN)₂]⁻, then Zn; nickel purified via [Ni(CO)₄].",
        "Industry: Wilkinson's catalyst [(Ph₃P)₃RhCl] for hydrogenation of alkenes; electroplating from [Ag(CN)₂]⁻, [Au(CN)₂]⁻.",
        "Photography: hypo forms [Ag(S₂O₃)₂]³⁻ with unexposed AgBr.",
        "Medicine: D-penicillamine (Cu), desferrioxime B (Fe), EDTA (Pb poisoning); cisplatin against tumours.",
      ],
      mistakes: ["Don't mix up the metals: chlorophyll Mg, haemoglobin Fe, B₁₂ Co."],
      examTips: ["Give the named complex or reagent with each use."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-applications.p-haemoglobin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Haemoglobin, the oxygen carrier in blood, is a coordination compound of",
      "options": [
        {
          "text": "copper",
          "feedback": "Haemoglobin contains iron."
        },
        {
          "text": "iron",
          "correct": true,
          "feedback": "The haem unit holds an iron ion."
        },
        {
          "text": "magnesium",
          "feedback": "Magnesium is in chlorophyll."
        },
        {
          "text": "cobalt",
          "feedback": "Cobalt is in vitamin B₁₂."
        }
      ]
    },
    {
      "id": "complex-applications.p-bio-metals",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the metal present in (a) chlorophyll and (b) vitamin B₁₂, and state the role of each compound.",
      "modelAnswer": "(a) Chlorophyll is a complex of magnesium; it is the pigment responsible for photosynthesis.\n(b) Vitamin B₁₂ (cyanocobalamin) is a complex of cobalt; it prevents pernicious anaemia."
    },
    {
      "id": "complex-applications.p-case-hardness",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A water-testing lab estimates the hardness of tap water by titrating it with a solution of Na₂EDTA. Calcium and magnesium ions in the water form stable complexes with EDTA. A similar chelating reagent, dimethylglyoxime (DMG), is used to detect nickel ions.",
      "parts": [
        {
          "kind": "mcq",
          "id": "complex-applications.p-case-hardness-1",
          "question": "The ions responsible for hardness are",
          "options": [
            {
              "text": "Na⁺ and K⁺",
              "feedback": "These don't cause hardness."
            },
            {
              "text": "Ca²⁺ and Mg²⁺",
              "correct": true,
              "feedback": "They form stable EDTA complexes."
            },
            {
              "text": "Cl⁻ and SO₄²⁻",
              "feedback": "Hardness is due to metal ions."
            },
            {
              "text": "Fe²⁺ and Cu²⁺",
              "feedback": "The main hardness ions are Ca²⁺ and Mg²⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-applications.p-case-hardness-2",
          "question": "EDTA is a",
          "options": [
            {
              "text": "neutral ligand",
              "feedback": "EDTA⁴⁻ carries a 4− charge."
            },
            {
              "text": "unidentate ligand",
              "feedback": "It has six donor atoms."
            },
            {
              "text": "ambidentate ligand",
              "feedback": "It binds through all six donor atoms at once."
            },
            {
              "text": "hexadentate ligand",
              "correct": true,
              "feedback": "Two N and four O donor atoms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-applications.p-case-hardness-3",
          "question": "Calcium and magnesium can be estimated separately because their EDTA complexes",
          "options": [
            {
              "text": "have different stability constants",
              "correct": true,
              "feedback": "That allows selective estimation."
            },
            {
              "text": "contain different ligands",
              "feedback": "Both are EDTA complexes."
            },
            {
              "text": "have different coordination numbers",
              "feedback": "The difference used is their stability."
            },
            {
              "text": "have different colours in water",
              "feedback": "The basis is their different stability."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-applications.p-case-hardness-4",
          "question": "DMG is used to detect",
          "options": [
            {
              "text": "Ca²⁺ ions",
              "feedback": "DMG is a nickel reagent."
            },
            {
              "text": "hardness",
              "feedback": "Hardness is estimated with EDTA."
            },
            {
              "text": "Ni²⁺ ions",
              "correct": true,
              "feedback": "It forms a characteristic coloured complex with nickel."
            },
            {
              "text": "Cl⁻ ions",
              "feedback": "DMG reacts with nickel."
            }
          ]
        }
      ]
    },
    {
      "id": "complex-applications.p-full-uses",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe five applications of coordination compounds.",
      "modelAnswer": "In biology, chlorophyll (Mg), haemoglobin (Fe) and vitamin B₁₂ (Co) are coordination compounds.\nIn analysis, hardness of water is estimated by titration with Na₂EDTA, and DMG is used to detect nickel.\nIn metallurgy, gold is extracted as [Au(CN)₂]⁻ and recovered with zinc, and nickel is purified through [Ni(CO)₄].\nIn industry, Wilkinson's catalyst [(Ph₃P)₃RhCl] is used to hydrogenate alkenes, and silver and gold are electroplated from their cyanido complexes.\nIn medicine, EDTA treats lead poisoning and cisplatin inhibits tumour growth."
    },
    {
      "id": "complex-applications.p-ar-edta-uses",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** EDTA is used in the treatment of lead poisoning.\n**Reason (R):** EDTA is used to estimate the hardness of water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but estimating hardness doesn't explain the medical use."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true but unrelated: both rely on EDTA forming stable chelates, but R doesn't explain A."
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
      "id": "complex-applications.p-metallurgy-photo",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the role of complex formation in (a) the extraction of gold, (b) the purification of nickel, (c) fixing a black-and-white photograph.",
      "modelAnswer": "(a) Gold forms the soluble complex [Au(CN)₂]⁻ with cyanide in the presence of oxygen and water, and is recovered by adding zinc.\n(b) Impure nickel is converted into [Ni(CO)₄], which is decomposed to give pure nickel.\n(c) Hypo solution dissolves the unexposed AgBr as the complex ion [Ag(S₂O₃)₂]³⁻, which fixes the image."
    },
  ],
  // practice-bank:end
};
