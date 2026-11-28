import type { Topic } from "../../schema";
import { ar } from "../shared";

export const sn1: Topic = {
  id: "sn1",
  title: "Nucleophilic substitution: SN1",
  summary: "Tertiary halides take a different route: the halide leaves first, a flat carbocation forms, and then the nucleophile arrives. The more stable the carbocation, the faster it goes.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["2-Bromo-2-methylpropane reacts with water quickly, while bromomethane hardly reacts with water at all."],
      question: {
        kind: "mcq",
        id: "sn1.water",
        question: "What's different about the tertiary halide?",
        options: [
          {
            text: "It can ionise to a stable tertiary carbocation, which then reacts with water",
            correct: true,
            feedback: "Yes. Three methyl groups stabilise the positive charge. A methyl carbocation is far too unstable to form.",
          },
          { text: "Water is a strong nucleophile", feedback: "Water is weak; that's why the tertiary halide ionises first instead." },
          { text: "Bromomethane is more crowded", feedback: "Bromomethane is the least crowded." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**SN1** (substitution, nucleophilic, unimolecular) happens in **two steps**, usually in polar protic solvents (water, alcohols, acetic acid).",
        "**Step 1 (slow)**: the C–X bond breaks on its own, giving a **carbocation** and a halide ion: $\\ce{(CH3)3C-Br -> (CH3)3C+ + Br-}$. The polar solvent helps by solvating the ions.",
        "**Step 2 (fast)**: the nucleophile attacks the carbocation: $\\ce{(CH3)3C+ + OH- -> (CH3)3C-OH}$.",
      ],
    },
    {
      type: "name-it",
      term: "SN1 mechanism",
      statement:
        "In SN1, the slow, rate-determining step is ionisation of R–X to a carbocation, involving only the alkyl halide. So **rate = k[RX]**: first order, independent of [Nu⁻]. Reactivity follows **carbocation stability: 3° > 2° > 1° > CH₃X**. **Allylic** and **benzylic** halides also react fast by SN1, because their carbocations are stabilised by resonance.",
    },
    {
      type: "visual",
      visual: "substitution-mechanism",
      caption: "Switch to SN1. The tertiary halide is now fastest, and the flat carbocation gives a mixture of both configurations.",
    },
    {
      type: "predict",
      messages: ["Compare SN1 rates: C₆H₅CH₂Cl (benzyl chloride) and CH₃CH₂CH₂Cl."],
      question: {
        kind: "mcq",
        id: "sn1.benzylic",
        question: "Which reacts faster by SN1?",
        options: [
          { text: "Benzyl chloride: its carbocation is stabilised by resonance with the ring", correct: true, feedback: "Yes. The positive charge spreads over the ring." },
          { text: "1-Chloropropane", feedback: "Its primary carbocation is very unstable." },
          { text: "Equal", feedback: "Resonance makes the benzylic cation much more stable." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For both SN1 and SN2, for the same alkyl group: **R–I > R–Br > R–Cl > R–F**, because the weaker C–X bond breaks more easily.",
        "Putting it together: **primary** halides react mainly by SN2; **tertiary** by SN1; **secondary** can go either way depending on the nucleophile and solvent. A strong nucleophile in a less polar solvent favours SN2; a weak nucleophile in a polar protic solvent favours SN1.",
      ],
    },
    {
      type: "trap",
      messages: ["A student doubles [OH⁻] in an SN1 reaction of (CH₃)₃CBr and expects the rate to double."],
      question: {
        kind: "mcq",
        id: "sn1.rate",
        question: "What happens to the rate?",
        options: [
          { text: "It stays the same: rate = k[RX] only", correct: true, feedback: "Yes. The nucleophile only joins in the fast second step." },
          { text: "It doubles", feedback: "That's SN2 behaviour." },
          { text: "It quadruples", feedback: "OH⁻ doesn't appear in the rate law at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in order of increasing SN1 reactivity, and explain: CH₃CH₂CH₂Br, (CH₃)₃CBr, CH₃CHBrCH₃, C₆H₅CH(CH₃)Br.",
      steps: [
        "SN1 rate depends on carbocation stability.",
        "Stability: 1° (CH₃CH₂CH₂⁺) < 2° (CH₃CH⁺CH₃) < 3° ((CH₃)₃C⁺).",
        "C₆H₅CH⁺CH₃ is secondary and benzylic: resonance with the ring makes it the most stable here.",
      ],
      answer: "CH₃CH₂CH₂Br < CH₃CHBrCH₃ < (CH₃)₃CBr < C₆H₅CH(CH₃)Br.",
    },
    {
      type: "explain-it",
      id: "sn1.explain",
      prompt: "Explain the SN1 mechanism with the hydrolysis of 2-bromo-2-methylpropane. Why is it first order, and why do tertiary halides react fastest?",
      modelAnswer:
        "In the SN1 mechanism the reaction happens in two steps. First, the C–Br bond of 2-bromo-2-methylpropane slowly ionises, helped by the polar protic solvent, to give the tertiary carbocation (CH₃)₃C⁺ and Br⁻. Second, the carbocation is quickly attacked by the nucleophile (OH⁻ or water) to give 2-methylpropan-2-ol. Since the slow, rate-determining step involves only the alkyl halide, rate = k[RX], first order. Tertiary halides react fastest because their carbocations are the most stable, stabilised by the electron-releasing inductive effect and hyperconjugation of three alkyl groups; the order is 3° > 2° > 1° > CH₃X.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "sn1.exam-solvent",
          question: "What type of solvent favours SN1 reactions?",
          modelAnswer: "Polar protic solvents (such as water, alcohols and acetic acid), which stabilise the carbocation and halide ion.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "sn1.exam-ar",
          question:
            "**Assertion (A):** Tertiary alkyl halides undergo SN1 reactions faster than primary alkyl halides.\n**Reason (R):** Tertiary carbocations are more stable than primary carbocations.",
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
          id: "sn1.exam-compare",
          question: "Give two differences between SN1 and SN2 reactions.",
          modelAnswer: "SN1 occurs in two steps through a carbocation and is first order (rate = k[RX]); SN2 occurs in one step and is second order (rate = k[RX][Nu⁻]).\nSN1 is fastest for tertiary halides and gives racemisation, while SN2 is fastest for methyl and primary halides and gives inversion.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "sn1.exam-allyl",
          question: "Which chloride reacts fastest by SN1?",
          options: [
            { text: "(C₆H₅)₂CHCl", correct: true, feedback: "Its carbocation is stabilised by resonance with two rings." },
            { text: "C₆H₅CH₂Cl", feedback: "Stabilised by one ring; two rings are better." },
            { text: "CH₃CH₂Cl", feedback: "Primary: very slow by SN1." },
            { text: "CH₃Cl", feedback: "Slowest of all by SN1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "SN1", meaning: "Unimolecular nucleophilic substitution: two steps via a carbocation; rate = k[RX]; racemisation (if chiral)." }],
      points: [
        "Step 1 (slow): R–X → R⁺ + X⁻; step 2 (fast): R⁺ + Nu⁻ → R–Nu.",
        "Reactivity 3° > 2° > 1° > CH₃X (carbocation stability); allylic and benzylic fast (resonance).",
        "Polar protic solvents favour SN1.",
        "Both mechanisms: R–I > R–Br > R–Cl > R–F.",
        "1° → SN2; 3° → SN1; 2° → either.",
      ],
      mistakes: ["[Nu⁻] doesn't affect the SN1 rate."],
      examTips: ["For SN1 order questions, rank the carbocations formed."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sn1.p-sn1-order",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Arrange 1°, 2° and 3° alkyl halides in order of reactivity towards SN1, and give the reason.",
      "modelAnswer": "The order of SN1 reactivity is 3° > 2° > 1°.\nSN1 goes through a carbocation, and tertiary carbocations are the most stable, stabilised by the +I effect and hyperconjugation of alkyl groups."
    },
    {
      "id": "sn1.p-case-tbutyl",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "2-Bromo-2-methylpropane is shaken with water containing a little acetone. It is converted into 2-methylpropan-2-ol. Doubling the concentration of OH⁻ added has no effect on the rate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "sn1.p-case-tbutyl-1",
          "question": "The mechanism is",
          "options": [
            {
              "text": "SN1",
              "correct": true,
              "feedback": "The rate doesn't depend on [OH⁻]."
            },
            {
              "text": "free radical",
              "feedback": "No radicals form here."
            },
            {
              "text": "SN2",
              "feedback": "SN2 rate depends on [Nu⁻]."
            },
            {
              "text": "elimination",
              "feedback": "An alcohol is formed by substitution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-tbutyl-2",
          "question": "The first, slow step forms",
          "options": [
            {
              "text": "a free radical",
              "feedback": "Heterolytic ionisation."
            },
            {
              "text": "a carbanion",
              "feedback": "Ionisation gives a cation."
            },
            {
              "text": "an alkene",
              "feedback": "That's elimination."
            },
            {
              "text": "a tertiary carbocation",
              "correct": true,
              "feedback": "(CH₃)₃C⁺."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-tbutyl-3",
          "question": "The rate law is",
          "options": [
            {
              "text": "rate = k",
              "feedback": "It depends on [RX]."
            },
            {
              "text": "rate = k[RX][OH⁻]",
              "feedback": "That's SN2."
            },
            {
              "text": "rate = k[RX]",
              "correct": true,
              "feedback": "First order."
            },
            {
              "text": "rate = k[OH⁻]",
              "feedback": "RX must be in the rate law."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-tbutyl-4",
          "question": "Water is a suitable solvent because it",
          "options": [
            {
              "text": "prevents ionisation",
              "feedback": "It helps ionisation."
            },
            {
              "text": "is non-polar",
              "feedback": "Water is very polar."
            },
            {
              "text": "is polar and protic, stabilising the ions formed",
              "correct": true,
              "feedback": "It helps ionisation."
            },
            {
              "text": "is a strong base",
              "feedback": "It's a weak base."
            }
          ]
        }
      ]
    },
    {
      "id": "sn1.p-benzylic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which reacts fastest by SN1?",
      "options": [
        {
          "text": "CH₃CH₂CH₂Cl",
          "feedback": "Primary cation: unstable."
        },
        {
          "text": "CH₃Cl",
          "feedback": "Methyl cation: least stable."
        },
        {
          "text": "C₆H₅CH₂Cl",
          "correct": true,
          "feedback": "Benzylic cation is resonance-stabilised."
        },
        {
          "text": "C₆H₅Cl",
          "feedback": "Aryl halides don't react by SN1."
        }
      ]
    },
    {
      "id": "sn1.p-sn1-vs-sn2",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Compare SN1 and SN2 reactions under these headings: number of steps, rate law, intermediate, order of reactivity of alkyl halides, and stereochemistry.",
      "modelAnswer": "Steps: SN1 takes place in two steps, while SN2 takes place in a single step.\nRate law: SN1 has rate = k[RX] (first order); SN2 has rate = k[RX][Nu⁻] (second order).\nIntermediate: SN1 goes through a carbocation, while SN2 has only a transition state, with no intermediate.\nReactivity: SN1 is 3° > 2° > 1° > CH₃X (carbocation stability), while SN2 is CH₃X > 1° > 2° > 3° (steric hindrance).\nStereochemistry: SN1 gives racemisation, while SN2 gives inversion of configuration."
    },
    {
      "id": "sn1.p-diphenyl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is most reactive towards SN1?",
      "options": [
        {
          "text": "C₆H₅CH₂Cl",
          "feedback": "One ring: less stable cation."
        },
        {
          "text": "C₆H₅Cl",
          "feedback": "Aryl halides don't do SN1."
        },
        {
          "text": "(C₆H₅)₂CHCl",
          "correct": true,
          "feedback": "The cation is stabilised by two rings."
        },
        {
          "text": "C₆H₅CH(CH₃)Cl",
          "feedback": "One ring and a methyl: still less than two rings."
        }
      ]
    },
    {
      "id": "sn1.p-secondary",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Secondary alkyl halides can react by either SN1 or SN2. Explain what conditions favour each, with reasons.",
      "modelAnswer": "SN2 is favoured by a strong nucleophile at high concentration, because the rate depends on [Nu⁻] and the nucleophile must attack directly.\nIt is also favoured by a less polar (aprotic) solvent, which does not stabilise ions or crowd the nucleophile.\nSN1 is favoured by a weak nucleophile and a polar protic solvent such as water, which stabilises the carbocation and halide ion formed in the slow ionisation step."
    },
    {
      "id": "sn1.p-case-rates",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Relative SN1 rates of hydrolysis in aqueous ethanol: CH₃Br 1, CH₃CH₂Br 1, (CH₃)₂CHBr 12, (CH₃)₃CBr 1 200 000. Relative SN2 rates with I⁻: CH₃Br 30, CH₃CH₂Br 1, (CH₃)₂CHBr 0.02, (CH₃)₃CBr ≈ 0.",
      "parts": [
        {
          "kind": "mcq",
          "id": "sn1.p-case-rates-1",
          "question": "The huge SN1 rate of (CH₃)₃CBr is due to",
          "options": [
            {
              "text": "steric hindrance",
              "feedback": "That slows SN2, not SN1."
            },
            {
              "text": "its small size",
              "feedback": "It's the bulkiest."
            },
            {
              "text": "the stability of the tertiary carbocation",
              "correct": true,
              "feedback": "Three alkyl groups stabilise the charge."
            },
            {
              "text": "its strong C–Br bond",
              "feedback": "Bond strength is similar."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-rates-2",
          "question": "(CH₃)₃CBr hardly reacts by SN2 because",
          "options": [
            {
              "text": "iodide is too weak",
              "feedback": "Iodide is a good nucleophile."
            },
            {
              "text": "three methyl groups block the backside attack",
              "correct": true,
              "feedback": "Steric hindrance."
            },
            {
              "text": "its carbocation is too stable",
              "feedback": "SN2 has no carbocation."
            },
            {
              "text": "it has no bromine",
              "feedback": "It does."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-rates-3",
          "question": "Which halide would most likely react by both mechanisms?",
          "options": [
            {
              "text": "CH₃Br",
              "feedback": "Strongly SN2."
            },
            {
              "text": "(CH₃)₂CHBr",
              "correct": true,
              "feedback": "Secondary: intermediate in both scales."
            },
            {
              "text": "CH₃CH₂Br",
              "feedback": "Mainly SN2."
            },
            {
              "text": "(CH₃)₃CBr",
              "feedback": "Strongly SN1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn1.p-case-rates-4",
          "question": "For SN1, changing from (CH₃)₃CBr to (CH₃)₃CI would",
          "options": [
            {
              "text": "decrease the rate",
              "feedback": "Iodide leaves more easily."
            },
            {
              "text": "change it to SN2",
              "feedback": "Still tertiary, still SN1."
            },
            {
              "text": "increase the rate",
              "correct": true,
              "feedback": "C–I is weaker; I⁻ is a better leaving group."
            },
            {
              "text": "stop the reaction",
              "feedback": "It speeds it up."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
