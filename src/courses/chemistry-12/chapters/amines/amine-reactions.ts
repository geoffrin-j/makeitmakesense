import type { Topic } from "../../schema";
import { ar } from "../shared";

export const amineReactions: Topic = {
  id: "amine-reactions",
  title: "Reactions of amines",
  summary: "Acylation, alkylation, the foul-smelling carbylamine test, nitrous acid, Hinsberg's reagent, and the surprising ring chemistry of aniline, which is so reactive it needs protecting.",
  minutes: 22,
  screens: [
    {
      type: "hook",
      messages: ["Warming a primary amine with chloroform and alcoholic KOH produces an extremely foul smell. Secondary and tertiary amines produce nothing."],
      question: {
        kind: "mcq",
        id: "amine-reactions.carbylamine",
        question: "What is this test used for?",
        options: [
          {
            text: "Detecting primary amines (aliphatic or aromatic): the smell is an isocyanide",
            correct: true,
            feedback: "Yes. The carbylamine reaction: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O.",
          },
          { text: "Detecting tertiary amines", feedback: "Tertiary amines don't react." },
          { text: "Making chloroform", feedback: "Chloroform is a reagent here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Alkylation**: amines react with alkyl halides (nucleophilic substitution) to give secondary and tertiary amines and finally quaternary ammonium salts.",
        "**Acylation**: 1° and 2° amines react with acid chlorides, anhydrides or esters (nucleophilic substitution), replacing an N–H hydrogen by an acyl group to give **amides**: $\\ce{C2H5NH2 + CH3COCl}$ $\\ce{-> C2H5NHCOCH3 + HCl}$. A stronger base such as **pyridine** is added to remove the HCl. With benzoyl chloride the reaction is called **benzoylation**. Tertiary amines (no N–H) aren't acylated.",
        "**Carbylamine reaction**: only **primary** amines, aliphatic or aromatic: $\\ce{RNH2 + CHCl3 + 3KOH}$ $\\ce{-> RNC + 3KCl + 3H2O}$ (on heating).",
      ],
    },
    {
      type: "name-it",
      term: "Reaction with nitrous acid",
      statement:
        "Nitrous acid is made in situ from NaNO₂ and dilute HCl. **Primary aliphatic amines** form unstable diazonium salts that decompose, releasing **nitrogen gas quantitatively** and giving alcohols: $\\ce{RNH2 + HNO2 -> [RN2+Cl-]}$, which gives $\\ce{ROH + N2 + HCl}$ (used to estimate amino acids and proteins). **Primary aromatic amines** at **273–278 K** give stable **diazonium salts**: $\\ce{C6H5NH2 + NaNO2 + 2HCl}$ $\\ce{-> C6H5N2+Cl-}$ $\\ce{+ NaCl + 2H2O}$. Secondary and tertiary amines react differently.",
    },
    {
      type: "chat",
      messages: [
        "**Hinsberg's reagent** (benzenesulphonyl chloride, C₆H₅SO₂Cl) distinguishes the three classes:",
        "**Primary** amines give N-alkylbenzenesulphonamides, whose N–H is strongly acidic (next to SO₂), so the product **dissolves in alkali**. **Secondary** amines give N,N-dialkylbenzenesulphonamides, with no acidic H, **insoluble in alkali**. **Tertiary** amines **don't react**. (Today p-toluenesulphonyl chloride is often used instead.)",
      ],
    },
    {
      type: "predict",
      messages: ["Aniline is treated with bromine water at room temperature."],
      question: {
        kind: "mcq",
        id: "amine-reactions.br",
        question: "What forms?",
        options: [
          { text: "A white precipitate of 2,4,6-tribromoaniline", correct: true, feedback: "–NH₂ activates the ring so strongly that all o/p positions react." },
          { text: "p-Bromoaniline only", feedback: "That needs the –NH₂ protected by acetylation first." },
          { text: "Nothing", feedback: "It reacts instantly." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Controlling aniline's ring reactions",
      statement:
        "–NH₂ is strongly activating and **o,p-directing**. To get a **monosubstituted** product, the –NH₂ is **protected by acetylation** with acetic anhydride (→ acetanilide); the lone pair is then shared with the C=O, so activation is moderate. After substitution (e.g. bromination to p-bromoacetanilide), hydrolysis restores –NH₂. **Nitration**: direct nitration also oxidises aniline (tarry products) and, in strong acid, forms the **anilinium ion (meta-directing)**, giving about 47% meta product; protecting first gives mainly **p-nitroaniline**. **Sulphonation**: heating anilinium hydrogensulphate at 453–473 K gives **sulphanilic acid** (p-aminobenzenesulphonic acid), which exists as a **zwitterion**. **No Friedel–Crafts**: aniline forms a salt with AlCl₃, putting a positive charge on N and deactivating the ring.",
    },
    {
      type: "trap",
      messages: ["A student nitrates aniline directly with conc. HNO₃/H₂SO₄ and is surprised to find a lot of m-nitroaniline."],
      question: {
        kind: "mcq",
        id: "amine-reactions.meta",
        question: "Why does meta product form?",
        options: [
          {
            text: "In strong acid most aniline is protonated to anilinium ion, –NH₃⁺, which is meta-directing",
            correct: true,
            feedback: "Yes. Acetylation first avoids this.",
          },
          { text: "–NH₂ is meta-directing", feedback: "Free –NH₂ is o,p-directing; –NH₃⁺ is meta." },
          { text: "Nitric acid is a reducing agent", feedback: "It's an oxidising agent." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you convert aniline into p-bromoaniline?",
      steps: [
        "Protect: aniline + (CH₃CO)₂O → acetanilide (C₆H₅NHCOCH₃), moderating the activation.",
        "Brominate: acetanilide + Br₂ in CH₃COOH → p-bromoacetanilide (para major, ortho hindered by the bulky group).",
        "Deprotect: hydrolyse with aqueous acid or alkali → p-bromoaniline.",
      ],
      answer: "Acetylate, brominate, hydrolyse.",
    },
    {
      type: "explain-it",
      id: "amine-reactions.explain",
      prompt: "How does Hinsberg's reagent distinguish primary, secondary and tertiary amines? Explain the observations.",
      modelAnswer:
        "Hinsberg's reagent is benzenesulphonyl chloride, C₆H₅SO₂Cl. A primary amine reacts to give an N-alkylbenzenesulphonamide, C₆H₅SO₂NHR; the hydrogen on nitrogen is strongly acidic because of the strongly electron-withdrawing sulphonyl group, so the product dissolves in alkali. A secondary amine reacts to give an N,N-dialkylbenzenesulphonamide, C₆H₅SO₂NR₂, which has no hydrogen on nitrogen, so it is not acidic and is insoluble in alkali. A tertiary amine has no hydrogen on nitrogen and does not react with benzenesulphonyl chloride at all. So the three classes can be told apart.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-reactions.exam-pyridine",
          question: "Why is pyridine used in the acylation of amines?",
          modelAnswer: "It removes the HCl formed, shifting the equilibrium towards the amide.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-reactions.exam-ar",
          question:
            "**Assertion (A):** Aniline does not undergo Friedel–Crafts reactions.\n**Reason (R):** Aniline forms a salt with AlCl₃, the Lewis acid catalyst.",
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
          id: "amine-reactions.exam-hno2",
          question: "What happens when (a) ethanamine and (b) aniline are treated with nitrous acid at 273–278 K?",
          modelAnswer: "(a) Ethanamine forms an unstable diazonium salt that decomposes to ethanol and nitrogen gas.\n(b) Aniline forms benzenediazonium chloride, which is stable at this low temperature.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-reactions.exam-carbyl",
          question: "Which gives the carbylamine test?",
          options: [
            { text: "Aniline", correct: true, feedback: "A primary aromatic amine." },
            { text: "N-Methylaniline", feedback: "Secondary." },
            { text: "N,N-Dimethylaniline", feedback: "Tertiary." },
            { text: "Diethylamine", feedback: "Secondary." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Carbylamine reaction", meaning: "1° amine + CHCl₃ + alc. KOH (heat) → isocyanide (foul smell); test for 1° amines." },
        { term: "Hinsberg's reagent", meaning: "C₆H₅SO₂Cl: 1° → sulphonamide soluble in alkali; 2° → insoluble; 3° → no reaction." },
      ],
      points: [
        "Alkylation → 2°, 3° amines, R₄N⁺X⁻. Acylation (RCOCl, anhydrides; pyridine) → amides; benzoylation with C₆H₅COCl.",
        "HNO₂: 1° aliphatic → ROH + N₂ (quantitative); 1° aromatic at 273–278 K → ArN₂⁺Cl⁻.",
        "Aniline + Br₂(aq) → 2,4,6-tribromoaniline (white ppt); protect by acetylation for mono products.",
        "Direct nitration: oxidation + ~47% meta (anilinium ion); protected → p-nitroaniline.",
        "Sulphonation (453–473 K) → sulphanilic acid (zwitterion). No Friedel–Crafts (salt with AlCl₃).",
      ],
      mistakes: ["Tertiary amines aren't acylated and don't react with Hinsberg's reagent."],
      examTips: ["For aniline ring reactions, mention protection by acetylation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-reactions.p-carbylamine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The carbylamine test is given by",
      "options": [
        {
          "text": "all amines",
          "feedback": "Only primary."
        },
        {
          "text": "secondary amines",
          "feedback": "No."
        },
        {
          "text": "tertiary amines",
          "feedback": "No."
        },
        {
          "text": "primary amines only",
          "correct": true,
          "feedback": "Aliphatic and aromatic."
        }
      ]
    },
    {
      "id": "amine-reactions.p-hinsberg",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is Hinsberg's reagent? What is it used for?",
      "modelAnswer": "Hinsberg's reagent is benzenesulphonyl chloride, C₆H₅SO₂Cl.\nIt is used to distinguish primary, secondary and tertiary amines, and to separate a mixture of amines."
    },
    {
      "id": "amine-reactions.p-case-hinsberg",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Three amines, P, Q and R, are each shaken with benzenesulphonyl chloride. P gives a product that dissolves in NaOH; Q gives a product insoluble in NaOH; R does not react.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-hinsberg-1",
          "question": "P is a",
          "options": [
            {
              "text": "tertiary amine",
              "feedback": "That's R."
            },
            {
              "text": "primary amine",
              "correct": true,
              "feedback": "Its sulphonamide has an acidic N–H."
            },
            {
              "text": "quaternary salt",
              "feedback": "No."
            },
            {
              "text": "secondary amine",
              "feedback": "That's Q."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-hinsberg-2",
          "question": "Q is a",
          "options": [
            {
              "text": "amide",
              "feedback": "No."
            },
            {
              "text": "tertiary amine",
              "feedback": "R."
            },
            {
              "text": "primary amine",
              "feedback": "That's P."
            },
            {
              "text": "secondary amine",
              "correct": true,
              "feedback": "No acidic H on N in the product."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-hinsberg-3",
          "question": "R doesn't react because it",
          "options": [
            {
              "text": "is too strong a base",
              "feedback": "No."
            },
            {
              "text": "has no hydrogen on nitrogen",
              "correct": true,
              "feedback": "Tertiary amine."
            },
            {
              "text": "is an aromatic amine",
              "feedback": "Aromatic 1° and 2° amines react."
            },
            {
              "text": "is insoluble",
              "feedback": "Not the reason."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-hinsberg-4",
          "question": "The product from P dissolves in alkali because",
          "options": [
            {
              "text": "it contains –OH",
              "feedback": "No."
            },
            {
              "text": "it is very small",
              "feedback": "No."
            },
            {
              "text": "it is a salt already",
              "feedback": "No."
            },
            {
              "text": "the N–H next to the SO₂ group is acidic",
              "correct": true,
              "feedback": "Strong electron withdrawal."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-reactions.p-reactions-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the following reactions of amines, with equations: (a) acylation, (b) carbylamine reaction, (c) reaction of primary aliphatic amines with nitrous acid, (d) bromination of aniline, (e) diazotisation of aniline.",
      "modelAnswer": "(a) Acylation: C₂H₅NH₂ + CH₃COCl → C₂H₅NHCOCH₃ + HCl, in the presence of pyridine.\n(b) Carbylamine: RNH₂ + CHCl₃ + 3KOH → RNC + 3KCl + 3H₂O on heating; the isocyanide has a foul smell.\n(c) RNH₂ + HNO₂ → [RN₂⁺Cl⁻] → ROH + N₂ + HCl; nitrogen is released quantitatively.\n(d) Aniline with bromine water gives a white precipitate of 2,4,6-tribromoaniline.\n(e) C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O at 273–278 K."
    },
    {
      "id": "amine-reactions.p-nitration-meta",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Direct nitration of aniline gives a substantial amount of the meta product because",
      "options": [
        {
          "text": "–NH₂ is meta-directing",
          "feedback": "It is o,p-directing."
        },
        {
          "text": "the ring is deactivated by –NH₂",
          "feedback": "–NH₂ activates."
        },
        {
          "text": "aniline is protonated to the meta-directing anilinium ion",
          "correct": true,
          "feedback": "–NH₃⁺."
        },
        {
          "text": "nitric acid is a base",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "amine-reactions.p-ar-acetyl",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Acetylation of aniline reduces the activating effect of the –NH₂ group.\n**Reason (R):** In acetanilide the nitrogen lone pair is also delocalised onto the carbonyl oxygen.",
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
      "id": "amine-reactions.p-no-fc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does aniline not undergo Friedel–Crafts reactions?",
      "modelAnswer": "Aniline, a Lewis base, reacts with AlCl₃, the Lewis acid catalyst, to form a salt.\nThe nitrogen then carries a positive charge, which strongly deactivates the ring towards electrophilic substitution."
    },
    {
      "id": "amine-reactions.p-pbromo",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How is p-bromoaniline prepared from aniline? Why is the –NH₂ group protected?",
      "modelAnswer": "Aniline is acetylated with acetic anhydride to give acetanilide.\nAcetanilide is brominated (Br₂ in ethanoic acid) to p-bromoacetanilide, which is then hydrolysed to p-bromoaniline.\nProtection is needed because free –NH₂ activates the ring so strongly that bromine water gives 2,4,6-tribromoaniline."
    },
    {
      "id": "amine-reactions.p-case-aniline",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Aniline is treated with (1) bromine water, (2) conc. HNO₃/H₂SO₄, (3) acetic anhydride, then bromine in ethanoic acid, then hydrolysis.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-aniline-1",
          "question": "Reaction 1 gives",
          "options": [
            {
              "text": "p-bromoaniline",
              "feedback": "That's route 3."
            },
            {
              "text": "bromobenzene",
              "feedback": "No."
            },
            {
              "text": "m-bromoaniline",
              "feedback": "No."
            },
            {
              "text": "2,4,6-tribromoaniline",
              "correct": true,
              "feedback": "White precipitate."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-aniline-2",
          "question": "Reaction 2 gives",
          "options": [
            {
              "text": "no reaction",
              "feedback": "It reacts."
            },
            {
              "text": "pure p-nitroaniline",
              "feedback": "Needs protection."
            },
            {
              "text": "nitrobenzene",
              "feedback": "No."
            },
            {
              "text": "a mixture including ~47% m-nitroaniline, with oxidation products",
              "correct": true,
              "feedback": "Anilinium ion is meta-directing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-aniline-3",
          "question": "Route 3 gives",
          "options": [
            {
              "text": "p-bromoaniline",
              "correct": true,
              "feedback": "Protected, then deprotected."
            },
            {
              "text": "acetanilide",
              "feedback": "Hydrolysis removes the acetyl."
            },
            {
              "text": "2,4,6-tribromoaniline",
              "feedback": "Protection prevents this."
            },
            {
              "text": "o-bromoaniline only",
              "feedback": "Para is major."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-aniline-4",
          "question": "Acetylation works because it",
          "options": [
            {
              "text": "adds a second –NH₂",
              "feedback": "No."
            },
            {
              "text": "reduces the activating effect of nitrogen's lone pair",
              "correct": true,
              "feedback": "Delocalised onto C=O."
            },
            {
              "text": "removes the nitrogen",
              "feedback": "No."
            },
            {
              "text": "makes the ring deactivating",
              "feedback": "Still activating, but less."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-reactions.p-aniline-ring-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain why aniline is very reactive towards electrophilic substitution. Describe its bromination, nitration and sulphonation, and explain why it does not undergo Friedel–Crafts reactions.",
      "modelAnswer": "The –NH₂ group donates its lone pair into the ring by resonance, making the ortho and para positions very electron-rich.\nBromination with bromine water gives 2,4,6-tribromoaniline at once; protecting –NH₂ by acetylation gives p-bromoaniline instead.\nDirect nitration causes oxidation and, because aniline is protonated to the meta-directing anilinium ion, gives a lot of m-nitroaniline; acetylation first gives p-nitroaniline.\nSulphonation: anilinium hydrogensulphate heated at 453–473 K gives sulphanilic acid, which exists as a zwitterion.\nAniline forms a salt with AlCl₃, which deactivates the ring, so Friedel–Crafts reactions don't occur."
    },
    {
      "id": "amine-reactions.p-sulphanilic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Sulphanilic acid exists as a",
      "options": [
        {
          "text": "zwitterion",
          "correct": true,
          "feedback": "–SO₃⁻ and –NH₃⁺."
        },
        {
          "text": "anion",
          "feedback": "Overall neutral."
        },
        {
          "text": "neutral molecule only",
          "feedback": "Internal salt."
        },
        {
          "text": "cation",
          "feedback": "Overall neutral."
        }
      ]
    },
    {
      "id": "amine-reactions.p-ar-hno2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Primary aliphatic amines release nitrogen gas quantitatively with nitrous acid.\n**Reason (R):** Alkyldiazonium salts are unstable and decompose at once.",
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
      "id": "amine-reactions.p-test-1-2-3",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Give one chemical test to distinguish ethanamine from N-ethylethanamine.",
      "modelAnswer": "Carbylamine test: warm each with chloroform and alcoholic KOH.\nEthanamine (primary) gives a foul-smelling isocyanide; N-ethylethanamine (secondary) does not."
    },
    {
      "id": "amine-reactions.p-nitration-full",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why direct nitration of aniline gives a mixture containing much m-nitroaniline, and how p-nitroaniline is obtained.",
      "modelAnswer": "In strongly acidic nitrating mixture, aniline is protonated to the anilinium ion, C₆H₅NH₃⁺, which is deactivating and meta-directing, so m-nitroaniline forms (about 47%), along with tarry oxidation products.\nTo avoid this, –NH₂ is first acetylated to acetanilide, which is less basic and only moderately activating, and directs mainly para.\nNitration then gives p-nitroacetanilide, which is hydrolysed to p-nitroaniline."
    },
    {
      "id": "amine-reactions.p-case-unknown",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Compound Y, C₂H₇N, gives a foul smell with CHCl₃ and alcoholic KOH. With nitrous acid it releases nitrogen and gives Z, which gives a positive iodoform test.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-unknown-1",
          "question": "Y is",
          "options": [
            {
              "text": "methanamine",
              "feedback": "C₁."
            },
            {
              "text": "N-methylmethanamine",
              "feedback": "Secondary: no carbylamine test."
            },
            {
              "text": "ethanamine",
              "correct": true,
              "feedback": "Primary amine with two carbons."
            },
            {
              "text": "aniline",
              "feedback": "C₆H₇N."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-unknown-2",
          "question": "Z is",
          "options": [
            {
              "text": "ethanal",
              "feedback": "No oxidation."
            },
            {
              "text": "ethane",
              "feedback": "No."
            },
            {
              "text": "ethanol",
              "correct": true,
              "feedback": "RNH₂ + HNO₂ → ROH."
            },
            {
              "text": "ethyl nitrite",
              "feedback": "Not the main product."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-unknown-3",
          "question": "Z gives the iodoform test because it has",
          "options": [
            {
              "text": "an –NH₂ group",
              "feedback": "No."
            },
            {
              "text": "a CH₃CH(OH)– group",
              "correct": true,
              "feedback": "Oxidised to CH₃CHO."
            },
            {
              "text": "a CH₃CO– group",
              "feedback": "It's an alcohol."
            },
            {
              "text": "a ring",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-reactions.p-case-unknown-4",
          "question": "The foul smell is from",
          "options": [
            {
              "text": "chloroform",
              "feedback": "Reactant."
            },
            {
              "text": "ethyl isocyanide, C₂H₅NC",
              "correct": true,
              "feedback": "Carbylamine product."
            },
            {
              "text": "ammonia",
              "feedback": "No."
            },
            {
              "text": "ethanol",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-reactions.p-distinguish-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Give chemical tests to distinguish: (a) methylamine and dimethylamine; (b) aniline and benzylamine; (c) aniline and N-methylaniline; (d) ethanamine and aniline; (e) primary, secondary and tertiary amines (one reagent).",
      "modelAnswer": "(a) Carbylamine test: methylamine (primary) gives a foul-smelling isocyanide; dimethylamine doesn't.\n(b) Nitrous acid at 273–278 K, then alkaline phenol: aniline forms a diazonium salt that couples to an orange dye; benzylamine releases N₂ and gives no dye.\n(c) Carbylamine test: aniline (primary) gives a foul smell; N-methylaniline (secondary) doesn't.\n(d) Azo-dye test as in (b): aniline gives a coloured dye; ethanamine releases nitrogen gas and gives no dye.\n(e) Hinsberg's reagent: the primary amine's product dissolves in alkali, the secondary amine's product doesn't, and the tertiary amine doesn't react."
    },
  ],
  // practice-bank:end
};
