import type { Topic } from "../../schema";
import { ar } from "../shared";

export const amineBasicity: Topic = {
  id: "amine-basicity",
  title: "Basicity of amines",
  summary: "Amines are bases because of nitrogen's lone pair. Alkyl groups push electrons in and make them stronger than ammonia; an aromatic ring pulls the lone pair away and makes aniline far weaker. In water, solvation and crowding complicate the order.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["pKb values: ethanamine 3.29, ammonia 4.75, aniline 9.38. (Smaller pKb, stronger base.)"],
      question: {
        kind: "mcq",
        id: "amine-basicity.order",
        question: "Why is aniline so much weaker a base than ethanamine?",
        options: [
          {
            text: "Aniline's lone pair is delocalised into the benzene ring, so it's less available to accept a proton",
            correct: true,
            feedback: "Yes. In ethanamine the ethyl group pushes electrons onto N instead.",
          },
          { text: "Aniline has no lone pair", feedback: "It does, but it is partly shared with the ring." },
          { text: "Aniline is heavier", feedback: "Mass doesn't decide basicity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Amines react with acids to form salts: $\\ce{RNH2 + HCl -> RNH3+Cl-}$. With water: $\\ce{RNH2 + H2O <=> RNH3+ + OH-}$, with $K_b = \\dfrac{[\\ce{RNH3+}][\\ce{OH-}]}{[\\ce{RNH2}]}$ and $\\text{p}K_b = -\\log K_b$. **Larger Kb (smaller pKb) means a stronger base.**",
        "Amine salts are soluble in water but not in organic solvents like ether; treating the salt with NaOH regenerates the free amine. This is used to separate amines from non-basic compounds.",
      ],
    },
    {
      type: "name-it",
      term: "Factors affecting basicity",
      statement:
        "**+I effect**: alkyl groups push electron density onto N and stabilise the RNH₃⁺ ion, so aliphatic amines (pKb 3–4.22) are **stronger** bases than NH₃ (4.75). **Solvation**: in water, the substituted ammonium ion is stabilised by hydrogen bonding with water; the more N–H it has, the better solvated: **1° > 2° > 3°**. **Steric hindrance**: bulky groups hinder solvation and proton attack. The result in water: **(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃** and **(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃**. In the gas phase, with no solvation, the order follows +I: **3° > 2° > 1° > NH₃**.",
    },
    {
      type: "visual",
      visual: "basicity-ladder",
      caption: "Compare the pKb of amines: aliphatic amines sit to the strong side of ammonia, aryl amines far to the weak side.",
    },
    {
      type: "predict",
      messages: ["Benzylamine, C₆H₅CH₂NH₂ (pKb 4.70), and aniline, C₆H₅NH₂ (pKb 9.38)."],
      question: {
        kind: "mcq",
        id: "amine-basicity.benzyl",
        question: "Why is benzylamine so much stronger than aniline?",
        options: [
          {
            text: "In benzylamine the CH₂ separates N from the ring, so its lone pair is not delocalised",
            correct: true,
            feedback: "Yes. It behaves like an aliphatic amine.",
          },
          { text: "Benzylamine has two rings", feedback: "It has one." },
          { text: "Benzylamine is a secondary amine", feedback: "It's primary." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Aryl amines.** In aniline, the nitrogen lone pair is in conjugation with the ring (five resonance structures), stabilising aniline. The anilinium ion C₆H₅NH₃⁺ has only two resonance structures. So accepting a proton costs aniline its extra stabilisation: it's a **weaker base than ammonia**.",
        "**Substituents on the ring**: electron-releasing groups (–OCH₃, –CH₃) **increase** basicity (p-toluidine is stronger than aniline); electron-withdrawing groups (–NO₂, –SO₃H, –COOH, –X) **decrease** it (p-nitroaniline is weaker).",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues: \"Trimethylamine has three electron-releasing methyl groups, so in water it must be the strongest methylamine base.\""],
      question: {
        kind: "mcq",
        id: "amine-basicity.trimethyl",
        question: "What's missing?",
        options: [
          {
            text: "Solvation and steric hindrance: (CH₃)₃NH⁺ has only one N–H to hydrogen bond with water, so it's poorly stabilised",
            correct: true,
            feedback: "Yes. In water, (CH₃)₂NH is strongest and (CH₃)₃N weaker than CH₃NH₂.",
          },
          { text: "Nothing: trimethylamine is strongest in water", feedback: "Its pKb (4.22) is the highest of the three." },
          { text: "Methyl groups withdraw electrons", feedback: "They release electrons." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in decreasing basic strength in aqueous solution: C₂H₅NH₂, (C₂H₅)₂NH, (C₂H₅)₃N, NH₃, C₆H₅NH₂.",
      steps: [
        "Aliphatic amines are stronger than NH₃; among ethylamines, inductive effect, solvation and sterics combine to give (C₂H₅)₂NH (3.00) > (C₂H₅)₃N (3.25) > C₂H₅NH₂ (3.29).",
        "NH₃ (4.75) is next.",
        "Aniline (9.38) is weakest: lone pair delocalised into the ring.",
      ],
      answer: "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃ > C₆H₅NH₂.",
    },
    {
      type: "explain-it",
      id: "amine-basicity.explain",
      prompt: "Explain why (a) aliphatic amines are stronger bases than ammonia, (b) aniline is a weaker base than ammonia, and (c) the basic strength of methylamines in water does not follow the order 3° > 2° > 1°.",
      modelAnswer:
        "(a) Alkyl groups have an electron-releasing (+I) effect, which increases the electron density on nitrogen, making the lone pair more available, and stabilises the substituted ammonium ion; so aliphatic amines are stronger bases than ammonia. (b) In aniline the lone pair on nitrogen is delocalised into the benzene ring by resonance, so it is less available for protonation; also aniline is stabilised by more resonance structures than the anilinium ion, so protonation is less favourable and aniline is a weaker base than ammonia. (c) In water, the substituted ammonium ions are also stabilised by hydrogen bonding with water: the more N–H bonds, the greater the solvation (1° > 2° > 3°), while bulky groups also cause steric hindrance. The combination of inductive effect, solvation and steric effects gives the order (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ in water.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-basicity.exam-pkb",
          question: "Which is the stronger base: an amine with pKb 3.3 or one with pKb 9.4?",
          modelAnswer: "The one with pKb 3.3: a smaller pKb means a stronger base.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-basicity.exam-ar",
          question:
            "**Assertion (A):** Aniline is a weaker base than methylamine.\n**Reason (R):** In aniline the lone pair on nitrogen is delocalised over the benzene ring.",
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
          id: "amine-basicity.exam-nitro",
          question: "Arrange aniline, p-nitroaniline and p-toluidine in increasing basic strength, and explain.",
          modelAnswer: "p-Nitroaniline < aniline < p-toluidine.\n–NO₂ withdraws electrons and makes the lone pair less available, while –CH₃ releases electrons and makes it more available.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-basicity.exam-gas",
          question: "In the gas phase, the order of basicity of methylamines is",
          options: [
            { text: "(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃", correct: true, feedback: "No solvation: only the +I effect counts." },
            { text: "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃", feedback: "That's the order in water." },
            { text: "NH₃ > CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N", feedback: "Reversed." },
            { text: "all equal", feedback: "They differ." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "K_b = \\dfrac{[\\ce{RNH3+}][\\ce{OH-}]}{[\\ce{RNH2}]}", note: "pKb = −log Kb; smaller pKb = stronger base." }],
      points: [
        "pKb: (C₂H₅)₂NH 3.00, (C₂H₅)₃N 3.25, C₂H₅NH₂ 3.29, (CH₃)₂NH 3.27, CH₃NH₂ 3.38, (CH₃)₃N 4.22, C₆H₅CH₂NH₂ 4.70, NH₃ 4.75, C₆H₅N(CH₃)₂ 8.92, C₆H₅NHCH₃ 9.30, C₆H₅NH₂ 9.38.",
        "Aliphatic > NH₃ (+I). In water: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃; (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (solvation, sterics).",
        "Gas phase: 3° > 2° > 1° > NH₃.",
        "Aryl amines < NH₃ (lone pair delocalised). EDG on ring increase, EWG decrease basicity.",
        "Amines + acids → water-soluble salts; NaOH regenerates the amine.",
      ],
      mistakes: ["Don't predict the aqueous order from the +I effect alone."],
      examTips: ["Mention inductive effect, solvation and steric hindrance together for aqueous orders."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-basicity.p-weakest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the weakest base?",
      "options": [
        {
          "text": "Aniline",
          "correct": true,
          "feedback": "pKb 9.38."
        },
        {
          "text": "Ammonia",
          "feedback": "pKb 4.75."
        },
        {
          "text": "Ethanamine",
          "feedback": "pKb 3.29."
        },
        {
          "text": "Methanamine",
          "feedback": "pKb 3.38."
        }
      ]
    },
    {
      "id": "amine-basicity.p-ar-aniline",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Aniline is a stronger base than ammonia.\n**Reason (R):** The lone pair on nitrogen in aniline is delocalised over the benzene ring.",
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
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "amine-basicity.p-aliphatic",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Why are aliphatic amines stronger bases than ammonia, while aromatic amines are weaker?",
      "modelAnswer": "In aliphatic amines, alkyl groups release electrons (+I effect), increasing electron density on nitrogen and stabilising the protonated amine.\nIn aromatic amines, the lone pair on nitrogen is delocalised into the benzene ring, so it is less available to accept a proton.\nSo aliphatic amines (pKb 3–4.2) are stronger and aromatic amines (aniline pKb 9.38) weaker than ammonia (4.75)."
    },
    {
      "id": "amine-basicity.p-case-pkb",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "pKb values: ammonia 4.75, methanamine 3.38, N-methylmethanamine 3.27, N,N-dimethylmethanamine 4.22, aniline 9.38.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-pkb-1",
          "question": "The strongest base listed is",
          "options": [
            {
              "text": "N-methylmethanamine",
              "correct": true,
              "feedback": "Lowest pKb."
            },
            {
              "text": "methanamine",
              "feedback": "3.38."
            },
            {
              "text": "N,N-dimethylmethanamine",
              "feedback": "4.22."
            },
            {
              "text": "ammonia",
              "feedback": "4.75."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-pkb-2",
          "question": "The weakest base listed is",
          "options": [
            {
              "text": "methanamine",
              "feedback": "3.38."
            },
            {
              "text": "aniline",
              "correct": true,
              "feedback": "9.38."
            },
            {
              "text": "ammonia",
              "feedback": "4.75."
            },
            {
              "text": "N,N-dimethylmethanamine",
              "feedback": "4.22."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-pkb-3",
          "question": "Trimethylamine is weaker than dimethylamine in water mainly because",
          "options": [
            {
              "text": "it has no lone pair",
              "feedback": "It has one."
            },
            {
              "text": "methyl groups withdraw electrons",
              "feedback": "They release electrons."
            },
            {
              "text": "its ion is poorly solvated and crowded",
              "correct": true,
              "feedback": "Fewer N–H for hydrogen bonding."
            },
            {
              "text": "it is aromatic",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-pkb-4",
          "question": "A smaller pKb means",
          "options": [
            {
              "text": "a weaker base",
              "feedback": "Opposite."
            },
            {
              "text": "higher boiling point",
              "feedback": "No."
            },
            {
              "text": "an acid",
              "feedback": "No."
            },
            {
              "text": "a stronger base",
              "correct": true,
              "feedback": "Larger Kb."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-basicity.p-basicity-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the factors affecting the basic strength of amines in water, and arrange the ethylamines and ammonia in order of basicity.",
      "modelAnswer": "The +I effect of alkyl groups increases electron density on nitrogen and stabilises the ammonium ion, increasing basicity.\nIn water, the ammonium ion is also stabilised by hydrogen bonding with water; the more N–H bonds, the better the solvation (1° > 2° > 3°).\nBulky alkyl groups cause steric hindrance to solvation and to the approach of a proton.\nThese effects combine to give (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.\nIn aromatic amines the lone pair is delocalised into the ring, so aniline is weaker than ammonia."
    },
    {
      "id": "amine-basicity.p-methyl-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In water, the order of basicity of methylamines is",
      "options": [
        {
          "text": "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N",
          "correct": true,
          "feedback": "Solvation and sterics with +I."
        },
        {
          "text": "CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N",
          "feedback": "Dimethylamine is strongest."
        },
        {
          "text": "all equal",
          "feedback": "They differ."
        },
        {
          "text": "(CH₃)₃N > (CH₃)₂NH > CH₃NH₂",
          "feedback": "That's the gas phase order."
        }
      ]
    },
    {
      "id": "amine-basicity.p-benzylamine",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is benzylamine (pKb 4.70) a much stronger base than aniline (pKb 9.38)?",
      "modelAnswer": "In benzylamine the –NH₂ is attached to a CH₂ group, not to the ring, so its lone pair is not delocalised.\nIn aniline the lone pair is delocalised into the ring and is less available for protonation."
    },
    {
      "id": "amine-basicity.p-order-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Arrange the following in decreasing order of basic strength in water, and justify: NH₃, CH₃NH₂, (CH₃)₂NH, (CH₃)₃N, C₆H₅NH₂.",
      "modelAnswer": "Order: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ > C₆H₅NH₂.\nMethyl groups release electrons (+I effect), so all methylamines are stronger bases than ammonia.\nIn water, solvation by hydrogen bonding stabilises ammonium ions with more N–H bonds, which lowers the basicity of trimethylamine.\nSteric hindrance from three methyl groups further reduces solvation of (CH₃)₃NH⁺.\nAniline is weakest because its lone pair is delocalised into the benzene ring."
    },
    {
      "id": "amine-basicity.p-gas",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the gas phase, which is the strongest base?",
      "options": [
        {
          "text": "(CH₃)₂NH",
          "feedback": "Strongest in water, not gas."
        },
        {
          "text": "NH₃",
          "feedback": "Weakest of these."
        },
        {
          "text": "CH₃NH₂",
          "feedback": "No."
        },
        {
          "text": "(CH₃)₃N",
          "correct": true,
          "feedback": "No solvation: +I effect decides."
        }
      ]
    },
    {
      "id": "amine-basicity.p-ar-aqueous",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In water, trimethylamine is a stronger base than dimethylamine.\n**Reason (R):** Three methyl groups exert a greater +I effect than two.",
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
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (solvation and sterics win in water), though R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "amine-basicity.p-pnitro",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Arrange p-toluidine, aniline, p-nitroaniline and N,N-dimethylaniline in increasing basicity.",
      "modelAnswer": "p-Nitroaniline < aniline < N,N-dimethylaniline (pKb 8.92) < p-toluidine.\n–NO₂ withdraws electrons and lowers basicity, while methyl groups on N or on the ring release electrons and raise it."
    },
    {
      "id": "amine-basicity.p-aniline-resonance",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, using resonance, why aniline is a weaker base than ammonia.",
      "modelAnswer": "In aniline the lone pair on nitrogen is delocalised into the benzene ring, so aniline is a resonance hybrid of five structures.\nWhen aniline accepts a proton, the anilinium ion has only two resonance structures, because the lone pair is used in bonding to H⁺.\nSince aniline is more stabilised than its conjugate acid, protonation is less favourable, so aniline is a weaker base than ammonia."
    },
    {
      "id": "amine-basicity.p-case-order",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "pKb values (water): N-ethylethanamine 3.00, N,N-diethylethanamine 3.25, ethanamine 3.29, ammonia 4.75, benzylamine 4.70, N-methylaniline 9.30, aniline 9.38.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-order-1",
          "question": "The order of the ethylamines in water is",
          "options": [
            {
              "text": "C₂H₅NH₂ > (C₂H₅)₂NH > (C₂H₅)₃N",
              "feedback": "No."
            },
            {
              "text": "(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂",
              "correct": true,
              "feedback": "From the pKb values."
            },
            {
              "text": "(C₂H₅)₃N > (C₂H₅)₂NH > C₂H₅NH₂",
              "feedback": "That's gas phase."
            },
            {
              "text": "all equal",
              "feedback": "They differ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-order-2",
          "question": "Unlike methylamines, triethylamine is stronger than the primary amine because",
          "options": [
            {
              "text": "ethyl groups withdraw electrons",
              "feedback": "They release."
            },
            {
              "text": "triethylamine has N–H bonds",
              "feedback": "It has none."
            },
            {
              "text": "it is aromatic",
              "feedback": "No."
            },
            {
              "text": "the +I effect of ethyl groups outweighs the loss of solvation",
              "correct": true,
              "feedback": "Balance of effects differs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-order-3",
          "question": "Benzylamine is about as basic as ammonia because",
          "options": [
            {
              "text": "it is secondary",
              "feedback": "Primary."
            },
            {
              "text": "it is a salt",
              "feedback": "No."
            },
            {
              "text": "its lone pair is not delocalised into the ring",
              "correct": true,
              "feedback": "CH₂ separates N from the ring."
            },
            {
              "text": "it has no ring",
              "feedback": "It has a ring."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-basicity.p-case-order-4",
          "question": "N-Methylaniline is slightly stronger than aniline because",
          "options": [
            {
              "text": "methyl withdraws electrons",
              "feedback": "Releases."
            },
            {
              "text": "the methyl group releases electrons to N",
              "correct": true,
              "feedback": "+I effect."
            },
            {
              "text": "it has no lone pair",
              "feedback": "It has one."
            },
            {
              "text": "it is not aromatic",
              "feedback": "It is."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-basicity.p-explain-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain: (a) pKb of aniline is more than that of methanamine; (b) ethanamine is soluble in water but aniline is not; (c) methylamine in water reacts with FeCl₃ to give hydrated ferric oxide; (d) aniline doesn't undergo Friedel–Crafts; (e) amines are less acidic than alcohols of comparable mass.",
      "modelAnswer": "(a) Aniline's lone pair is delocalised into the ring, making it less available for protonation, while methyl's +I effect increases availability in methanamine.\n(b) Ethanamine forms hydrogen bonds with water and has a small alkyl part, while aniline's large hydrophobic phenyl group outweighs its hydrogen bonding.\n(c) Methylamine is basic, so in water it gives OH⁻ ions, which precipitate Fe³⁺ as hydrated ferric oxide.\n(d) Aniline reacts with AlCl₃ to form a salt, which puts a positive charge on N and deactivates the ring.\n(e) N is less electronegative than O, so the N–H bond is less polar and the conjugate base RNH⁻ is less stable than RO⁻."
    },
  ],
  // practice-bank:end
};
