import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidBaseConcepts: Topic = {
  id: "acid-base-concepts",
  title: "Acids and bases: three definitions",
  summary: "Ammonia is a base without any OH⁻ in its formula. Defining acids and bases needed an upgrade, twice.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Ammonia solution turns red litmus blue: it's clearly a base. But its formula, $\\ce{NH3}$, contains no hydroxide."],
      question: {
        kind: "mcq",
        id: "acid-base-concepts.nh3",
        question: "How does ammonia make a solution basic?",
        options: [
          {
            text: "It takes a proton (H⁺) from water, leaving OH⁻ behind",
            correct: true,
            feedback: "Yes. $\\ce{NH3 + H2O <=> NH4+ + OH-}$. Accepting a proton is what makes it a base.",
          },
          { text: "It releases OH⁻ that's hidden in the molecule", feedback: "There's no OH in NH₃. It produces OH⁻ by taking H⁺ from water." },
          { text: "It isn't really a base", feedback: "It is, so the definition of a base had to be widened." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "First, some background. **Strong electrolytes** (like NaCl, HCl) ionise completely in water; **weak electrolytes** (like acetic acid) ionise only partly, setting up an **ionic equilibrium** between ions and un-ionised molecules.",
        "**Arrhenius:** an acid gives $\\ce{H+}$ (as $\\ce{H3O+}$) in water; a base gives $\\ce{OH-}$. Simple, but limited to water and to compounds containing H or OH.",
      ],
    },
    {
      type: "name-it",
      term: "Brønsted–Lowry and Lewis acids",
      statement:
        "**Brønsted–Lowry:** an acid is a proton ($\\ce{H+}$) donor; a base is a proton acceptor. An acid and the base formed from it differ by one proton: a **conjugate acid–base pair**. **Lewis:** an acid accepts an electron pair ($\\ce{BF3}$, $\\ce{AlCl3}$, $\\ce{H+}$, metal ions); a base donates an electron pair ($\\ce{NH3}$, $\\ce{H2O}$, $\\ce{OH-}$, $\\ce{F-}$).",
    },
    {
      type: "predict",
      messages: ["In $\\ce{NH3 + H2O <=> NH4+ + OH-}$, water gives a proton to ammonia."],
      question: {
        kind: "mcq",
        id: "acid-base-concepts.water",
        question: "Here, water acts as:",
        options: [
          { text: "An acid", correct: true, feedback: "Yes. It donates H⁺. With HCl, water accepts H⁺ and acts as a base: water is amphoteric." },
          { text: "A base", feedback: "Water is giving the proton here, so it's the acid. (With HCl it would be the base.)" },
          { text: "Neither", feedback: "Water donates a proton, so it's acting as a Brønsted acid." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Conjugate pairs differ by exactly one H⁺."],
      question: {
        kind: "mcq",
        id: "acid-base-concepts.conjugate",
        question: "What is the conjugate base of $\\ce{HSO4-}$?",
        options: [
          { text: "$\\ce{H2SO4}$", feedback: "That's its conjugate **acid** (one more H⁺). The conjugate base has one H⁺ fewer." },
          { text: "$\\ce{SO4^2-}$", correct: true, feedback: "Yes. Remove one proton from HSO₄⁻." },
          { text: "$\\ce{OH-}$", feedback: "Conjugate pairs differ by just one H⁺ from the same species." },
        ],
      },
      after: ["The stronger an acid, the weaker its conjugate base. HCl is a very strong acid; $\\ce{Cl-}$ is a very weak base."],
    },
    {
      type: "worked",
      problem: "(a) In $\\ce{HCO3- + H2O <=> CO3^2- + H3O+}$, identify the two conjugate acid–base pairs. (b) Classify as Lewis acid or Lewis base: $\\ce{OH-}$, $\\ce{BCl3}$, $\\ce{H+}$, $\\ce{NH3}$.",
      steps: [
        "(a) $\\ce{HCO3-}$ gives a proton and becomes $\\ce{CO3^2-}$: pair 1 is $\\ce{HCO3-}$ (acid) / $\\ce{CO3^2-}$ (base).",
        "$\\ce{H2O}$ takes the proton and becomes $\\ce{H3O+}$: pair 2 is $\\ce{H3O+}$ (acid) / $\\ce{H2O}$ (base).",
        "(b) Lewis bases have a lone pair to donate: $\\ce{OH-}$ and $\\ce{NH3}$.",
        "Lewis acids can accept a pair: $\\ce{BCl3}$ (incomplete octet) and $\\ce{H+}$ (an empty 1s orbital).",
      ],
      answer: "(a) HCO₃⁻/CO₃²⁻ and H₃O⁺/H₂O. (b) Lewis acids: BCl₃, H⁺; Lewis bases: OH⁻, NH₃.",
    },
    {
      type: "explain-it",
      id: "acid-base-concepts.explain-bf3",
      prompt: "BF₃ has no hydrogen to donate, yet it's called an acid. Explain.",
      modelAnswer:
        "Under the Lewis definition, an acid is an electron-pair acceptor. Boron in BF₃ has only six electrons around it (an incomplete octet), so it can accept a lone pair, for example from NH₃ to form F₃B←NH₃. So BF₃ is a Lewis acid, even though it isn't an Arrhenius or Brønsted acid.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-base-concepts.exam-conjugate",
          question: "Write the conjugate acid of $\\ce{NH3}$ and the conjugate base of $\\ce{H2O}$.",
          modelAnswer: "Conjugate acid of NH₃: $\\ce{NH4+}$. Conjugate base of H₂O: $\\ce{OH-}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-base-concepts.exam-ar-bf3",
          question:
            "**Assertion (A):** $\\ce{BF3}$ is a Lewis acid.\n**Reason (R):** Boron in $\\ce{BF3}$ has an incomplete octet and can accept an electron pair.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acid-base-concepts.exam-classify",
          question: "Classify as Lewis acids or Lewis bases: $\\ce{OH-}$, $\\ce{F-}$, $\\ce{H+}$, $\\ce{BCl3}$.",
          modelAnswer: "Lewis bases (electron-pair donors): OH⁻, F⁻. Lewis acids (electron-pair acceptors): H⁺, BCl₃.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-base-concepts.exam-strength",
          question: "A very strong acid always has a:",
          options: [
            { text: "Very weak conjugate base", correct: true, feedback: "Yes. It gives up H⁺ so readily that its conjugate base hardly takes it back." },
            { text: "Very strong conjugate base", feedback: "A strong conjugate base would grab the proton back, making the acid weak." },
            { text: "Conjugate base of equal strength", feedback: "Strengths of conjugate partners are inversely related." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Strong / weak electrolyte", meaning: "Ionises completely / only partially in solution." },
        { term: "Arrhenius acid / base", meaning: "Gives H⁺ (H₃O⁺) / OH⁻ in water." },
        { term: "Brønsted–Lowry acid / base", meaning: "Proton donor / proton acceptor." },
        { term: "Conjugate acid–base pair", meaning: "Two species differing by one proton (HCl/Cl⁻, NH₄⁺/NH₃)." },
        { term: "Lewis acid / base", meaning: "Electron-pair acceptor / electron-pair donor." },
      ],
      points: [
        "Water is amphoteric: acid with NH₃, base with HCl.",
        "Strong acid ↔ weak conjugate base, and vice versa.",
        "Lewis acids: BF₃, AlCl₃, H⁺, Co³⁺, Mg²⁺. Lewis bases: NH₃, H₂O, OH⁻, F⁻.",
        "H⁺ in water exists as H₃O⁺ (hydronium ion).",
      ],
      mistakes: [
        "Don't forget to adjust the charge when writing a conjugate.",
        "Don't call BF₃ a Brønsted acid; it's a Lewis acid (no H⁺).",
      ],
      examTips: [
        "Conjugate acid: add H⁺. Conjugate base: remove H⁺. Adjust the charge each time.",
        "Know one limitation of each concept (Arrhenius: water only; Brønsted: needs H⁺ transfer).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-base-concepts.p-bronsted",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "According to Brønsted and Lowry, an acid is a substance that",
      "options": [
        {
          "text": "accepts a proton",
          "feedback": "That's a base."
        },
        {
          "text": "donates a proton",
          "correct": true,
          "feedback": "A base accepts the proton."
        },
        {
          "text": "accepts an electron pair",
          "feedback": "That's a Lewis acid."
        },
        {
          "text": "gives OH⁻ in water",
          "feedback": "That's an Arrhenius base."
        }
      ]
    },
    {
      "id": "acid-base-concepts.p-pairs",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define a Brønsted acid and a Brønsted base. Identify the conjugate acid–base pairs in $\\ce{NH3 + H2O <=> NH4+ + OH-}$.",
      "modelAnswer": "A Brønsted acid is a proton donor and a Brønsted base is a proton acceptor.\nIn this reaction the conjugate pairs are $\\ce{NH4+}$ / $\\ce{NH3}$ (acid / base) and $\\ce{H2O}$ / $\\ce{OH-}$ (acid / base): water gives a proton to ammonia."
    },
    {
      "id": "acid-base-concepts.p-three-concepts",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the Arrhenius, Brønsted–Lowry and Lewis definitions of an acid, with one example of each.",
      "modelAnswer": "Arrhenius: an acid gives hydrogen ions ($\\ce{H+}$) in water, for example HCl.\nBrønsted–Lowry: an acid donates a proton to another species, for example $\\ce{HCl}$ giving a proton to water.\nLewis: an acid accepts a pair of electrons, for example $\\ce{AlCl3}$, which has an incomplete octet."
    },
    {
      "id": "acid-base-concepts.p-case-conjugate",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In the Brønsted–Lowry theory, an acid gives a proton and becomes its conjugate base; a base takes a proton and becomes its conjugate acid. For example, $\\ce{HCl + H2O -> H3O+ + Cl-}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-base-concepts.p-case-conjugate-1",
          "question": "In this reaction, water acts as",
          "options": [
            {
              "text": "an acid",
              "feedback": "It gains a proton here."
            },
            {
              "text": "a salt",
              "feedback": "It's a base here."
            },
            {
              "text": "neither",
              "feedback": "It accepts a proton."
            },
            {
              "text": "a base",
              "correct": true,
              "feedback": "It accepts the proton."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-base-concepts.p-case-conjugate-2",
          "question": "The conjugate base of HCl is",
          "options": [
            {
              "text": "$\\ce{H2O}$",
              "feedback": "Water is the base here."
            },
            {
              "text": "$\\ce{H3O+}$",
              "feedback": "That's water's conjugate acid."
            },
            {
              "text": "$\\ce{Cl-}$",
              "correct": true,
              "feedback": "HCl minus a proton."
            },
            {
              "text": "$\\ce{H2Cl+}$",
              "feedback": "Remove a proton, don't add one."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-base-concepts.p-case-conjugate-3",
          "question": "The conjugate acid of $\\ce{NH3}$ is",
          "options": [
            {
              "text": "$\\ce{N2}$",
              "feedback": "Add a proton."
            },
            {
              "text": "$\\ce{NH3+}$",
              "feedback": "Add H⁺ to get NH₄⁺."
            },
            {
              "text": "$\\ce{NH2-}$",
              "feedback": "That's its conjugate base."
            },
            {
              "text": "$\\ce{NH4+}$",
              "correct": true,
              "feedback": "Add a proton."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-base-concepts.p-case-conjugate-4",
          "question": "A species that can act as both an acid and a base, like water, is called",
          "options": [
            {
              "text": "a buffer",
              "feedback": "A buffer resists pH change."
            },
            {
              "text": "amphoteric (amphiprotic)",
              "correct": true,
              "feedback": "It can give or take a proton."
            },
            {
              "text": "a salt",
              "feedback": "It's amphiprotic."
            },
            {
              "text": "neutral",
              "feedback": "That's about pH."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-base-concepts.p-concepts-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Give the Arrhenius definitions of an acid and a base, and one limitation of the theory. (b) How do Brønsted–Lowry and Lewis theories widen these ideas? (c) Write the conjugate base of $\\ce{H2SO4}$ and of $\\ce{HCO3-}$.",
      "modelAnswer": "(a) An Arrhenius acid gives $\\ce{H+}$ ions in water and an Arrhenius base gives $\\ce{OH-}$ ions in water.\nIts limitation is that it applies only to water and can't explain why ammonia, which contains no OH, is a base.\n(b) Brønsted–Lowry theory defines acids as proton donors and bases as proton acceptors, so it works without water and explains ammonia as a base.\nLewis theory goes further, calling any electron-pair acceptor an acid and any electron-pair donor a base, so $\\ce{AlCl3}$ is an acid even with no proton.\n(c) The conjugate base of $\\ce{H2SO4}$ is $\\ce{HSO4-}$, and the conjugate base of $\\ce{HCO3-}$ is $\\ce{CO3^2-}$."
    },
    {
      "id": "acid-base-concepts.p-lewis",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these is a Lewis acid?",
      "options": [
        {
          "text": "$\\ce{H2O}$",
          "feedback": "Its lone pairs make it a Lewis base."
        },
        {
          "text": "$\\ce{Cl-}$",
          "feedback": "It has lone pairs to donate."
        },
        {
          "text": "$\\ce{NH3}$",
          "feedback": "It donates its lone pair: a Lewis base."
        },
        {
          "text": "$\\ce{AlCl3}$",
          "correct": true,
          "feedback": "Aluminium has an empty orbital and accepts an electron pair."
        }
      ]
    },
  ],
  // practice-bank:end
};
