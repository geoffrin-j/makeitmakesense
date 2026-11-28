import type { Topic } from "../../schema";
import { ar } from "../shared";

export const etherReactions: Topic = {
  id: "ether-reactions",
  title: "Properties and reactions of ethers",
  summary: "Ethers are among the least reactive organic compounds, which is why they make good solvents. Hot HI can split them, and the methoxy group of anisole steers ring substitution.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Ethoxyethane is used as a solvent for Grignard reagents, which are destroyed by water, alcohols, and acids."],
      question: {
        kind: "mcq",
        id: "ether-reactions.solvent",
        question: "Why is ether a safe solvent for them?",
        options: [
          {
            text: "Ethers have no acidic hydrogen and are generally unreactive",
            correct: true,
            feedback: "Yes. No O–H, so nothing to protonate the Grignard reagent.",
          },
          { text: "Ethers are very acidic", feedback: "They're not acidic at all." },
          { text: "Ethers react with Grignard reagents to stabilise them", feedback: "They dissolve and coordinate weakly but don't destroy them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Physical properties.** Ethers are polar (bent C–O–C), but their boiling points are close to those of alkanes of similar mass and **much lower than alcohols**, because they can't hydrogen bond with each other. Pentane boils at 309 K, ethoxyethane at 308 K, butan-1-ol at 390 K.",
        "Their solubility in water is similar to that of alcohols of similar mass (ethoxyethane and butan-1-ol dissolve to about the same extent), because the ether oxygen can accept hydrogen bonds from water.",
      ],
    },
    {
      type: "name-it",
      term: "Cleavage of the C–O bond",
      statement:
        "Ethers are cleaved by **concentrated HI or HBr at high temperature** (reactivity HI > HBr > HCl): $\\ce{R-O-R + HX -> R-X + R-OH}$; excess HX converts the alcohol into R–X too. Mechanism: the ether is **protonated**, then the halide ion attacks. With two primary or secondary groups, I⁻ attacks the **less substituted (smaller)** group by **SN2**, so the **smaller** group becomes the alkyl iodide. With a **tertiary** group, the reaction goes by **SN1** and the **tertiary** group becomes the halide.",
    },
    {
      type: "predict",
      messages: ["Methoxyethane, $\\ce{CH3OC2H5}$, is heated with one equivalent of concentrated HI."],
      question: {
        kind: "mcq",
        id: "ether-reactions.hi",
        question: "The products are",
        options: [
          { text: "CH₃I and C₂H₅OH", correct: true, feedback: "Yes. I⁻ attacks the less hindered methyl carbon by SN2." },
          { text: "C₂H₅I and CH₃OH", feedback: "The smaller group (methyl) becomes the iodide." },
          { text: "CH₄ and C₂H₅OI", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Anisole + HI** gives **phenol and methyl iodide**, never iodobenzene and methanol. The O–CH₃ bond is weaker than the O–C₆H₅ bond (which has partial double-bond character), and the sp² ring carbon can't undergo SN1 or SN2.",
        "**Electrophilic substitution in aromatic ethers.** The –OR group, like –OH, is **activating and o,p-directing**. Anisole undergoes bromination (Br₂ in ethanoic acid, even **without** FeBr₃; mainly p-bromoanisole), Friedel–Crafts alkylation and acylation (with AlCl₃: o- and p- products), and nitration (conc. HNO₃/H₂SO₄: o- and p-nitroanisole).",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: C₆H₅OCH₃ + HI → C₆H₅I + CH₃OH."],
      question: {
        kind: "mcq",
        id: "ether-reactions.anisole",
        question: "What's wrong?",
        options: [
          {
            text: "The products are C₆H₅OH + CH₃I: iodide attacks the methyl carbon, not the ring carbon",
            correct: true,
            feedback: "Yes. Aryl–O bonds are strong, and nucleophilic attack at an sp² ring carbon doesn't happen.",
          },
          { text: "Nothing", feedback: "Iodobenzene isn't formed." },
          { text: "Anisole doesn't react with HI", feedback: "It does, at high temperature." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the products: (a) (CH₃)₃C–O–CH₃ + HI; (b) C₂H₅OC₂H₅ + excess HI, heat; (c) anisole + Br₂ in ethanoic acid; (d) anisole + CH₃COCl, AlCl₃.",
      steps: [
        "(a) Tertiary group: SN1, so (CH₃)₃CI + CH₃OH.",
        "(b) First C₂H₅I + C₂H₅OH; excess HI converts the ethanol too: 2C₂H₅I + H₂O.",
        "(c) p-Bromoanisole (major) and o-bromoanisole.",
        "(d) Friedel–Crafts acylation: 4-methoxyacetophenone (major) and 2-methoxyacetophenone.",
      ],
      answer: "(CH₃)₃CI + CH₃OH; 2C₂H₅I + H₂O; p-bromoanisole; p-methoxyacetophenone.",
    },
    {
      type: "explain-it",
      id: "ether-reactions.explain",
      prompt: "Explain the action of HI on (a) methoxyethane, (b) 2-methoxy-2-methylpropane, and (c) anisole, giving the products and reasons.",
      modelAnswer:
        "In each case the ether oxygen is first protonated by HI, and then iodide ion attacks a carbon bonded to oxygen. (a) With methoxyethane, iodide attacks the less hindered methyl carbon by SN2, giving methyl iodide and ethanol. (b) With 2-methoxy-2-methylpropane, the protonated ether loses methanol to form the stable tertiary carbocation, so the reaction follows SN1 and gives 2-iodo-2-methylpropane and methanol. (c) With anisole, the O–CH₃ bond is weaker than the O–C₆H₅ bond, which has partial double-bond character, and iodide cannot attack the sp² ring carbon, so the products are phenol and methyl iodide.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ether-reactions.exam-bp",
          question: "Why do ethers have much lower boiling points than isomeric alcohols?",
          modelAnswer: "Ethers have no O–H group, so their molecules cannot form intermolecular hydrogen bonds.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ether-reactions.exam-ar",
          question:
            "**Assertion (A):** Anisole reacts with HI to give phenol and methyl iodide.\n**Reason (R):** The O–C₆H₅ bond is stronger than the O–CH₃ bond.",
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
          id: "ether-reactions.exam-op",
          question: "Why is the methoxy group in anisole ortho, para-directing? Give one example of electrophilic substitution of anisole.",
          modelAnswer: "The oxygen of –OCH₃ donates a lone pair into the ring by resonance, increasing electron density at the ortho and para positions.\nFor example, nitration with conc. HNO₃ and H₂SO₄ gives o- and p-nitroanisole.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ether-reactions.exam-tert",
          question: "2-Methoxy-2-methylpropane + HI gives",
          options: [
            { text: "2-iodo-2-methylpropane + methanol", correct: true, feedback: "SN1 via the tertiary carbocation." },
            { text: "methyl iodide + 2-methylpropan-2-ol", feedback: "That's the SN2 pattern, which doesn't apply with a tertiary group." },
            { text: "methane + an iodoalcohol", feedback: "No." },
            { text: "no reaction", feedback: "It reacts readily." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Ethers: bp ≈ alkanes of similar mass, much lower than alcohols (no H-bonding between molecules); solubility similar to alcohols (accept H-bonds from water).",
        "Cleavage with conc. HI/HBr (HI > HBr > HCl) at high T: protonation, then X⁻ attack.",
        "1°/2° groups: SN2, smaller group → R–I. 3° group: SN1, tertiary group → R–I.",
        "Anisole + HI → phenol + CH₃I.",
        "–OCH₃ activating, o,p-directing: bromination (no FeBr₃), Friedel–Crafts, nitration of anisole give o- and p- products.",
      ],
      mistakes: ["Anisole never gives iodobenzene with HI."],
      examTips: ["Decide SN1 or SN2 from the groups on oxygen before writing HI cleavage products."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ether-reactions.p-hi-cleavage",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What happens when methoxyethane is heated with concentrated HI? Explain which products form.",
      "modelAnswer": "The ether oxygen is first protonated by HI.\nIodide ion then attacks the less hindered carbon, the methyl group, by SN2.\nSo the products are methyl iodide, CH₃I, and ethanol, C₂H₅OH."
    },
    {
      "id": "ether-reactions.p-ether-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain why ethers (a) have low boiling points compared with alcohols, (b) are fairly soluble in water, and (c) are unreactive. Describe their reaction with HI.",
      "modelAnswer": "(a) Ethers have no O–H group, so their molecules cannot hydrogen bond with each other, and their boiling points are close to those of alkanes of similar mass.\n(b) The ether oxygen can accept hydrogen bonds from water molecules, so lower ethers are about as soluble as alcohols of similar mass.\n(c) The C–O–C linkage has no acidic hydrogen and is not easily attacked, so ethers are among the least reactive functional groups.\nWith concentrated HI at high temperature, the ether is protonated and iodide attacks a carbon, splitting it into an alkyl iodide and an alcohol.\nFor example, CH₃OC₂H₅ + HI → CH₃I + C₂H₅OH (the smaller group becomes the iodide by SN2)."
    },
    {
      "id": "ether-reactions.p-anisole-hi",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Anisole on heating with HI gives",
      "options": [
        {
          "text": "benzene and methanol",
          "feedback": "No."
        },
        {
          "text": "iodobenzene and methyl iodide",
          "feedback": "Phenol, not iodobenzene."
        },
        {
          "text": "phenol and methyl iodide",
          "correct": true,
          "feedback": "The O–CH₃ bond breaks."
        },
        {
          "text": "iodobenzene and methanol",
          "feedback": "The O–aryl bond is too strong."
        }
      ]
    },
    {
      "id": "ether-reactions.p-tert-ether",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why (CH₃)₃C–O–CH₃ gives (CH₃)₃CI and CH₃OH with HI, while CH₃–O–C₂H₅ gives CH₃I and C₂H₅OH.",
      "modelAnswer": "In both cases the ether is first protonated by HI.\nWith the tertiary ether, methanol leaves to form the stable tertiary carbocation, which iodide then attacks (SN1), giving (CH₃)₃CI and CH₃OH.\nWith methoxyethane, no stable carbocation forms, so iodide attacks the less hindered methyl carbon by SN2, giving CH₃I and C₂H₅OH."
    },
    {
      "id": "ether-reactions.p-case-anisole",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Anisole (methoxybenzene) is used in perfumes. A chemist studies its reactions: with Br₂ in ethanoic acid, with conc. HNO₃/H₂SO₄, and with hot concentrated HI.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-anisole-1",
          "question": "With Br₂ in ethanoic acid, the main product is",
          "options": [
            {
              "text": "bromobenzene",
              "feedback": "The methoxy group stays."
            },
            {
              "text": "2,4,6-tribromophenol",
              "feedback": "No –OH here."
            },
            {
              "text": "m-bromoanisole",
              "feedback": "Not meta."
            },
            {
              "text": "p-bromoanisole",
              "correct": true,
              "feedback": "–OCH₃ is o,p-directing; para is major."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-anisole-2",
          "question": "A Lewis acid is not needed for this bromination because",
          "options": [
            {
              "text": "anisole is an acid",
              "feedback": "Not the reason."
            },
            {
              "text": "ethanoic acid is a Lewis acid",
              "feedback": "It's a solvent."
            },
            {
              "text": "–OCH₃ strongly activates the ring",
              "correct": true,
              "feedback": "Electron-rich ring polarises Br₂."
            },
            {
              "text": "bromine is a Lewis acid",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-anisole-3",
          "question": "Nitration gives mainly",
          "options": [
            {
              "text": "nitrobenzene",
              "feedback": "No."
            },
            {
              "text": "picric acid",
              "feedback": "No –OH."
            },
            {
              "text": "o- and p-nitroanisole",
              "correct": true,
              "feedback": "o,p-directing."
            },
            {
              "text": "m-nitroanisole",
              "feedback": "Not meta."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-anisole-4",
          "question": "With hot HI, anisole gives",
          "options": [
            {
              "text": "benzene and methanol",
              "feedback": "No."
            },
            {
              "text": "iodobenzene and methanol",
              "feedback": "No."
            },
            {
              "text": "phenol and CH₃I",
              "correct": true,
              "feedback": "The weaker O–CH₃ bond breaks."
            },
            {
              "text": "no reaction",
              "feedback": "It reacts."
            }
          ]
        }
      ]
    },
    {
      "id": "ether-reactions.p-tert-hi",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "(CH₃)₃C–O–C₂H₅ with HI gives",
      "options": [
        {
          "text": "(CH₃)₂C=CH₂ + C₂H₅I",
          "feedback": "Substitution, not elimination, with HI."
        },
        {
          "text": "C₂H₅I + (CH₃)₃COH",
          "feedback": "That's the SN2 pattern, not followed here."
        },
        {
          "text": "no reaction",
          "feedback": "It reacts."
        },
        {
          "text": "(CH₃)₃CI + C₂H₅OH",
          "correct": true,
          "feedback": "SN1 via the tertiary carbocation."
        }
      ]
    },
    {
      "id": "ether-reactions.p-ortho-para-ether",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why the methoxy group in anisole activates the ring and directs electrophiles to the ortho and para positions, even though oxygen is more electronegative than carbon.",
      "modelAnswer": "Oxygen withdraws electrons from the ring by its inductive (–I) effect.\nBut it donates a lone pair to the ring by resonance (+R), which is the stronger effect here, so the ring becomes more electron-rich overall and is activated.\nResonance places the extra electron density at the ortho and para positions, so electrophiles attack there."
    },
    {
      "id": "ether-reactions.p-case-cleavage",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Three ethers are heated separately with one equivalent of concentrated HI: (1) methoxyethane, (2) 2-ethoxy-2-methylpropane, (3) methoxybenzene.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-cleavage-1",
          "question": "Ether 1 gives",
          "options": [
            {
              "text": "C₂H₅I + CH₃OH",
              "feedback": "The smaller group becomes the iodide."
            },
            {
              "text": "CH₃I + C₂H₅OH",
              "correct": true,
              "feedback": "SN2 at the less hindered methyl."
            },
            {
              "text": "ethene + CH₃I",
              "feedback": "No elimination."
            },
            {
              "text": "CH₄ + C₂H₅OI",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-cleavage-2",
          "question": "Ether 2 gives",
          "options": [
            {
              "text": "CH₃I + 2-methylpropan-2-ol",
              "feedback": "No methyl group on O here."
            },
            {
              "text": "C₂H₅I + (CH₃)₃COH",
              "feedback": "That's the SN2 pattern."
            },
            {
              "text": "no reaction",
              "feedback": "It reacts."
            },
            {
              "text": "(CH₃)₃CI + C₂H₅OH",
              "correct": true,
              "feedback": "SN1 via tertiary carbocation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-cleavage-3",
          "question": "Ether 3 gives",
          "options": [
            {
              "text": "C₆H₅I + CH₃OH",
              "feedback": "Aryl C–O is too strong."
            },
            {
              "text": "no reaction",
              "feedback": "It reacts."
            },
            {
              "text": "C₆H₆ + CH₃OI",
              "feedback": "No."
            },
            {
              "text": "C₆H₅OH + CH₃I",
              "correct": true,
              "feedback": "Weaker O–CH₃ bond breaks."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ether-reactions.p-case-cleavage-4",
          "question": "The reactivity of HX in ether cleavage is",
          "options": [
            {
              "text": "HCl > HBr > HI",
              "feedback": "Reversed."
            },
            {
              "text": "all equal",
              "feedback": "HI is best."
            },
            {
              "text": "HBr > HI > HCl",
              "feedback": "HI is best."
            },
            {
              "text": "HI > HBr > HCl",
              "correct": true,
              "feedback": "Strongest acid, best nucleophile."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
