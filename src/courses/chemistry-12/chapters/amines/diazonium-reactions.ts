import type { Topic } from "../../schema";
import { ar } from "../shared";

export const diazoniumReactions: Topic = {
  id: "diazonium-reactions",
  title: "Reactions of diazonium salts",
  summary: "Swap –N₂⁺ for Cl, Br, CN, I, F, H, OH or NO₂, and nitrogen gas bubbles away. Or keep the N=N and couple with phenol or aniline to make coloured azo dyes.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Iodobenzene, fluorobenzene and benzonitrile are hard to make by direct substitution on benzene, but easy from benzenediazonium chloride."],
      question: {
        kind: "mcq",
        id: "diazonium-reactions.why",
        question: "What makes diazonium salts so useful?",
        options: [
          {
            text: "N₂ is an excellent leaving group, so –N₂⁺ can be replaced by many different groups",
            correct: true,
            feedback: "Yes. Releasing stable nitrogen gas drives the reactions.",
          },
          { text: "They are very stable", feedback: "They're reactive; that's the point." },
          { text: "They're cheap acids", feedback: "Their value is in substitution." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A. Reactions with loss of nitrogen.** (1) **Sandmeyer reaction**: with **Cu(I)** salts: CuCl/HCl → chlorobenzene; CuBr/HBr → bromobenzene; **CuCN/KCN → benzonitrile**. (2) **Gattermann reaction**: with **copper powder** and HCl or HBr; the yield is better in Sandmeyer's method.",
        "(3) **–I**: with **KI** (iodine isn't easily introduced directly): $\\ce{C6H5N2+Cl- + KI}$ $\\ce{-> C6H5I + KCl + N2}$. (4) **–F**: with **fluoroboric acid**, HBF₄, the fluoroborate precipitates; heating it gives **fluorobenzene** (Balz–Schiemann method).",
      ],
    },
    {
      type: "name-it",
      term: "Replacement by H, OH and NO₂",
      statement:
        "**By H**: mild reducing agents, **hypophosphorous acid (H₃PO₂, phosphinic acid)** or **ethanol**, reduce ArN₂⁺ to the arene: $\\ce{ArN2+Cl- + H3PO2 + H2O}$ $\\ce{-> ArH + N2}$ $\\ce{+ H3PO3 + HCl}$. **By OH**: warming the solution to about 283 K hydrolyses it to **phenol**. **By NO₂**: heating the diazonium **fluoroborate** with aqueous **NaNO₂** in the presence of **copper** gives **nitrobenzene**.",
    },
    {
      type: "predict",
      messages: ["You want 1,3,5-tribromobenzene, which can't be made by brominating benzene directly (Br is o,p-directing)."],
      question: {
        kind: "mcq",
        id: "diazonium-reactions.trick",
        question: "Which route works?",
        options: [
          {
            text: "Brominate aniline to 2,4,6-tribromoaniline, diazotise, then remove –N₂⁺ with H₃PO₂",
            correct: true,
            feedback: "Yes. –NH₂ places the bromines, then is removed.",
          },
          { text: "Brominate benzene three times with FeBr₃", feedback: "That gives o/p substitution patterns." },
          { text: "Sandmeyer on aniline three times", feedback: "There's only one –NH₂." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Coupling reactions (retaining N=N)",
      statement:
        "The diazonium ion is a weak electrophile that attacks very electron-rich rings at the **para** position, keeping the –N=N– link and forming **azo compounds**, which are brightly coloured (extended conjugation). With **phenol** (in alkaline solution): **p-hydroxyazobenzene**, an **orange** dye. With **aniline** (in mildly acidic solution): **p-aminoazobenzene**, a **yellow** dye. This is **electrophilic substitution**.",
    },
    {
      type: "chat",
      messages: [
        "Diazonium salts are vital in **synthesis**: they let you put F, Cl, Br, I, CN, OH and NO₂ onto a ring in positions direct substitution can't reach, and they make azo dyes. Aryl fluorides and iodides especially can't be made easily by direct halogenation, and the cyano group can't be introduced by nucleophilic substitution of chlorobenzene.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Sandmeyer and Gattermann reactions are the same thing.\""],
      question: {
        kind: "mcq",
        id: "diazonium-reactions.gatt",
        question: "What's the difference?",
        options: [
          {
            text: "Sandmeyer uses Cu(I) salts (CuCl, CuBr, CuCN); Gattermann uses copper powder with HX, and gives lower yields",
            correct: true,
            feedback: "Yes. Both replace –N₂⁺ by halogen.",
          },
          { text: "None", feedback: "The copper reagent differs." },
          { text: "Gattermann gives phenol", feedback: "It gives haloarenes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "From benzenediazonium chloride, how would you make: (a) benzonitrile; (b) iodobenzene; (c) benzene; (d) p-hydroxyazobenzene; (e) fluorobenzene?",
      steps: [
        "(a) CuCN/KCN (Sandmeyer) → C₆H₅CN.",
        "(b) KI → C₆H₅I.",
        "(c) H₃PO₂ (or ethanol) → C₆H₆.",
        "(d) Couple with phenol in alkaline solution → orange p-hydroxyazobenzene. (e) HBF₄ to the fluoroborate, then heat → C₆H₅F.",
      ],
      answer: "CuCN; KI; H₃PO₂; phenol (alkaline); HBF₄ then heat.",
    },
    {
      type: "explain-it",
      id: "diazonium-reactions.explain",
      prompt: "Explain the importance of diazonium salts in synthesis, giving four replacement reactions and one coupling reaction.",
      modelAnswer:
        "Diazonium salts are useful because the diazonium group is an excellent leaving group (nitrogen gas), so it can be replaced by many groups, including ones that are hard to introduce directly. With cuprous chloride or bromide (Sandmeyer reaction) it is replaced by Cl or Br; with CuCN/KCN by CN, giving benzonitrile; with potassium iodide by I, giving iodobenzene; with fluoroboric acid followed by heating by F; with hypophosphorous acid or ethanol by H; and on warming with water by OH, giving phenol. In coupling reactions the N=N group is retained: benzenediazonium chloride reacts with phenol in alkaline solution at the para position to give p-hydroxyazobenzene, an orange azo dye, and with aniline to give yellow p-aminoazobenzene.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "diazonium-reactions.exam-h3po2",
          question: "Which reagent replaces –N₂⁺ by –H?",
          modelAnswer: "Hypophosphorous acid (H₃PO₂) or ethanol.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "diazonium-reactions.exam-ar",
          question:
            "**Assertion (A):** Azo compounds formed by coupling are coloured.\n**Reason (R):** They have an extended conjugated system through the –N=N– linkage.",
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
          id: "diazonium-reactions.exam-coupling",
          question: "Write the coupling reaction of benzenediazonium chloride with phenol and name the product.",
          modelAnswer: "In alkaline solution, the diazonium ion attacks phenol at the para position: C₆H₅N₂⁺Cl⁻ + C₆H₅OH → C₆H₅–N=N–C₆H₄–OH + HCl.\nThe product is p-hydroxyazobenzene, an orange dye.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "diazonium-reactions.exam-nitro",
          question: "Nitrobenzene can be made from a diazonium salt by heating",
          options: [
            { text: "the fluoroborate with aqueous NaNO₂ and copper", correct: true, feedback: "Replacement by –NO₂." },
            { text: "the chloride with CuCl", feedback: "That gives chlorobenzene." },
            { text: "the chloride with KI", feedback: "That gives iodobenzene." },
            { text: "the chloride with water", feedback: "That gives phenol." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Sandmeyer reaction", meaning: "ArN₂⁺ + CuCl/HCl, CuBr/HBr or CuCN/KCN → ArCl, ArBr, ArCN + N₂." },
        { term: "Gattermann reaction", meaning: "ArN₂⁺ + Cu powder/HX → ArX (lower yield than Sandmeyer)." },
        { term: "Coupling reaction", meaning: "ArN₂⁺ + phenol (alkaline) or aniline (mild acid) → azo dye at the para position; N=N retained." },
      ],
      points: [
        "KI → ArI; HBF₄ then heat → ArF; H₃PO₂ or ethanol → ArH; warm water (283 K) → ArOH; ArN₂⁺BF₄⁻ + NaNO₂/Cu → ArNO₂.",
        "Phenol coupling → p-hydroxyazobenzene (orange); aniline coupling → p-aminoazobenzene (yellow).",
        "Diazonium salts introduce F, I, CN, OH and unusual substitution patterns (e.g. 1,3,5-tribromobenzene).",
      ],
      mistakes: ["Coupling keeps the nitrogen; replacements lose it as N₂."],
      examTips: ["Learn each reagent → product pair for ArN₂⁺."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "diazonium-reactions.p-ar-sandmeyer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Benzenediazonium chloride with CuCN gives benzonitrile.\n**Reason (R):** This reaction is the Gattermann reaction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it is the Sandmeyer reaction."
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
    {
      "id": "diazonium-reactions.p-coupling",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a coupling reaction? Give an example.",
      "modelAnswer": "A coupling reaction is an electrophilic substitution in which a diazonium ion attacks an electron-rich ring (phenol or aniline), keeping the –N=N– group, to form an azo compound.\nBenzenediazonium chloride with phenol in alkali gives p-hydroxyazobenzene, an orange dye."
    },
    {
      "id": "diazonium-reactions.p-case-dyes",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Benzenediazonium chloride is divided into two portions. One is added to an alkaline solution of phenol and an orange dye forms; the other is added to aniline and a yellow dye forms.",
      "parts": [
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-dyes-1",
          "question": "The orange dye is",
          "options": [
            {
              "text": "benzonitrile",
              "feedback": "No."
            },
            {
              "text": "phenol",
              "feedback": "No."
            },
            {
              "text": "p-aminoazobenzene",
              "feedback": "That's the yellow one."
            },
            {
              "text": "p-hydroxyazobenzene",
              "correct": true,
              "feedback": "Coupling at para."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-dyes-2",
          "question": "The yellow dye is",
          "options": [
            {
              "text": "p-hydroxyazobenzene",
              "feedback": "Orange."
            },
            {
              "text": "aniline",
              "feedback": "No."
            },
            {
              "text": "p-aminoazobenzene",
              "correct": true,
              "feedback": "Coupling with aniline."
            },
            {
              "text": "chlorobenzene",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-dyes-3",
          "question": "These are examples of",
          "options": [
            {
              "text": "reduction",
              "feedback": "No."
            },
            {
              "text": "elimination",
              "feedback": "No."
            },
            {
              "text": "electrophilic substitution (coupling)",
              "correct": true,
              "feedback": "N=N retained."
            },
            {
              "text": "nucleophilic substitution",
              "feedback": "The diazonium ion is the electrophile."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-dyes-4",
          "question": "The colour arises because azo compounds",
          "options": [
            {
              "text": "have extended conjugation through N=N",
              "correct": true,
              "feedback": "Absorb visible light."
            },
            {
              "text": "are gases",
              "feedback": "Solids."
            },
            {
              "text": "contain metal ions",
              "feedback": "No metal."
            },
            {
              "text": "are radioactive",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "diazonium-reactions.p-diazo-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give the products when benzenediazonium chloride reacts with (a) CuCl/HCl, (b) KI, (c) H₃PO₂, (d) warm water, (e) phenol in alkali.",
      "modelAnswer": "(a) Chlorobenzene, C₆H₅Cl, with nitrogen gas (Sandmeyer reaction).\n(b) Iodobenzene, C₆H₅I.\n(c) Benzene, C₆H₆ (reduction of the diazonium group).\n(d) Phenol, C₆H₅OH.\n(e) p-Hydroxyazobenzene, an orange azo dye, by coupling (N=N retained)."
    },
    {
      "id": "diazonium-reactions.p-fluoro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Fluorobenzene is prepared from benzenediazonium chloride by",
      "options": [
        {
          "text": "F₂ gas",
          "feedback": "Too violent."
        },
        {
          "text": "KF in water",
          "feedback": "No."
        },
        {
          "text": "treating with HBF₄ and heating the fluoroborate",
          "correct": true,
          "feedback": "Balz–Schiemann."
        },
        {
          "text": "CuF",
          "feedback": "Not used."
        }
      ]
    },
    {
      "id": "diazonium-reactions.p-tribromo",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How would you prepare 1,3,5-tribromobenzene from aniline?",
      "modelAnswer": "Treat aniline with bromine water to get 2,4,6-tribromoaniline, then diazotise it with NaNO₂/HCl at 273–278 K.\nTreat the diazonium salt with H₃PO₂ (or ethanol) to replace –N₂⁺ by –H, giving 1,3,5-tribromobenzene."
    },
    {
      "id": "diazonium-reactions.p-case-synthesis",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "From benzenediazonium chloride, a student prepares several products by changing the reagent.",
      "parts": [
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-synthesis-1",
          "question": "With CuBr/HBr the product is",
          "options": [
            {
              "text": "phenol",
              "feedback": "That's with water."
            },
            {
              "text": "benzonitrile",
              "feedback": "That's CuCN."
            },
            {
              "text": "benzene",
              "feedback": "That's H₃PO₂."
            },
            {
              "text": "bromobenzene",
              "correct": true,
              "feedback": "Sandmeyer."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-synthesis-2",
          "question": "With ethanol the product is",
          "options": [
            {
              "text": "phenol",
              "feedback": "No."
            },
            {
              "text": "ethoxybenzene",
              "feedback": "Not the main reaction."
            },
            {
              "text": "iodobenzene",
              "feedback": "No."
            },
            {
              "text": "benzene",
              "correct": true,
              "feedback": "Mild reduction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-synthesis-3",
          "question": "With copper powder and HCl (Gattermann), the product is",
          "options": [
            {
              "text": "benzonitrile",
              "feedback": "No."
            },
            {
              "text": "aniline",
              "feedback": "No."
            },
            {
              "text": "chlorobenzene",
              "correct": true,
              "feedback": "Lower yield than Sandmeyer."
            },
            {
              "text": "azobenzene",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-synthesis-4",
          "question": "Nitrobenzene is obtained from",
          "options": [
            {
              "text": "CuCl",
              "feedback": "No."
            },
            {
              "text": "KI",
              "feedback": "No."
            },
            {
              "text": "H₃PO₂",
              "feedback": "No."
            },
            {
              "text": "the fluoroborate with NaNO₂ and copper",
              "correct": true,
              "feedback": "Replacement by NO₂."
            }
          ]
        }
      ]
    },
    {
      "id": "diazonium-reactions.p-cn",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Benzonitrile cannot be made from chlorobenzene with KCN because",
      "options": [
        {
          "text": "KCN is too weak",
          "feedback": "The aryl halide is the problem."
        },
        {
          "text": "benzonitrile decomposes",
          "feedback": "No."
        },
        {
          "text": "aryl halides don't undergo nucleophilic substitution easily",
          "correct": true,
          "feedback": "Use a diazonium salt with CuCN instead."
        },
        {
          "text": "CN⁻ attacks the ring hydrogens",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "diazonium-reactions.p-cn-route",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How would you convert aniline into benzoic acid?",
      "modelAnswer": "Diazotise aniline (NaNO₂/HCl, 273–278 K), then treat with CuCN/KCN to get benzonitrile.\nHydrolyse benzonitrile with dilute acid to benzoic acid."
    },
    {
      "id": "diazonium-reactions.p-why-useful",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why are diazonium salts especially useful for making aryl fluorides, iodides and nitriles?",
      "modelAnswer": "Direct fluorination of benzene is too violent, and direct iodination is reversible, so ArF and ArI are hard to make directly.\nThe cyano group can't be introduced by nucleophilic substitution of chlorobenzene, because aryl halides resist nucleophiles.\nFrom a diazonium salt, –N₂⁺ is easily replaced by F (via the fluoroborate), I (with KI) and CN (with CuCN), with N₂ as the leaving group."
    },
    {
      "id": "diazonium-reactions.p-case-multi",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Starting from aniline, a chemist makes compound X: aniline → (Br₂ water) → A → (NaNO₂/HCl, 273 K) → B → (H₃PO₂) → X.",
      "parts": [
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-multi-1",
          "question": "A is",
          "options": [
            {
              "text": "bromobenzene",
              "feedback": "No."
            },
            {
              "text": "2,4,6-tribromoaniline",
              "correct": true,
              "feedback": "Bromine water, all o/p positions."
            },
            {
              "text": "aniline hydrobromide only",
              "feedback": "Substitution occurs."
            },
            {
              "text": "p-bromoaniline",
              "feedback": "Bromine water gives tribromo."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-multi-2",
          "question": "B is",
          "options": [
            {
              "text": "phenol",
              "feedback": "No."
            },
            {
              "text": "2,4,6-tribromobenzenediazonium chloride",
              "correct": true,
              "feedback": "Diazotisation."
            },
            {
              "text": "benzonitrile",
              "feedback": "No."
            },
            {
              "text": "1,3,5-tribromobenzene",
              "feedback": "That's X."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-multi-3",
          "question": "X is",
          "options": [
            {
              "text": "1,3,5-tribromobenzene",
              "correct": true,
              "feedback": "–N₂⁺ replaced by H."
            },
            {
              "text": "bromobenzene",
              "feedback": "Three Br remain."
            },
            {
              "text": "benzene",
              "feedback": "Br atoms remain."
            },
            {
              "text": "2,4,6-tribromophenol",
              "feedback": "That would need water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "diazonium-reactions.p-case-multi-4",
          "question": "This route is useful because X",
          "options": [
            {
              "text": "is unstable",
              "feedback": "No."
            },
            {
              "text": "is a dye",
              "feedback": "No."
            },
            {
              "text": "is a base",
              "feedback": "No."
            },
            {
              "text": "can't be made by direct bromination of benzene",
              "correct": true,
              "feedback": "Br is o,p-directing."
            }
          ]
        }
      ]
    },
    {
      "id": "diazonium-reactions.p-synthesis-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using diazonium salts, show how to make the following from aniline: (a) fluorobenzene, (b) benzonitrile, (c) phenol, (d) iodobenzene, (e) p-aminoazobenzene.",
      "modelAnswer": "In each case aniline is first diazotised with NaNO₂ and HCl at 273–278 K to give benzenediazonium chloride.\n(a) Add HBF₄ to precipitate the fluoroborate, then heat to give fluorobenzene; (b) treat with CuCN/KCN (Sandmeyer) to give benzonitrile.\n(c) Warm the solution with water to give phenol.\n(d) Shake with KI to give iodobenzene.\n(e) Couple with aniline in mildly acidic solution to give p-aminoazobenzene, a yellow dye."
    },
  ],
  // practice-bank:end
};
