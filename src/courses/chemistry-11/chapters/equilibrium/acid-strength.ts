import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidStrength: Topic = {
  id: "acid-strength",
  title: "Acid strength and the common ion effect",
  summary: "Fluorine is the most electronegative element, yet HF is the weakest of the hydrogen halide acids.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["HF, HCl, HBr and HI all dissolve in water to give acids. Fluorine is the most electronegative of the halogens."],
      question: {
        kind: "mcq",
        id: "acid-strength.hx",
        question: "Which is the strongest acid?",
        options: [
          { text: "HI", correct: true, feedback: "Yes. HF < HCl < HBr < HI. The H–I bond is the weakest, so it gives up H⁺ most easily." },
          { text: "HF", feedback: "HF is actually the weakest. The H–F bond is very strong, so it holds its proton tightly." },
          { text: "All are equally strong", feedback: "They differ: down the group, bond strength falls and acid strength rises." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two factors decide how easily H–A gives up $\\ce{H+}$. **Down a group**, the H–A bond gets longer and weaker (A gets bigger), so acid strength **increases**: HF < HCl < HBr < HI; $\\ce{H2O}$ < $\\ce{H2S}$ < $\\ce{H2Se}$.",
        "**Across a period**, A gets more electronegative, so the H–A bond gets more polar and acid strength **increases**: $\\ce{CH4}$ < $\\ce{NH3}$ < $\\ce{H2O}$ < HF.",
      ],
    },
    {
      type: "name-it",
      term: "Common ion effect",
      statement:
        "Adding a strong electrolyte that shares an ion with a weak electrolyte suppresses the ionisation of the weak electrolyte. This follows from Le Chatelier's principle: the extra common ion pushes the equilibrium back.",
    },
    {
      type: "predict",
      messages: ["You add sodium acetate ($\\ce{CH3COO-}$ ions) to acetic acid: $\\ce{CH3COOH <=> H+ + CH3COO-}$."],
      question: {
        kind: "mcq",
        id: "acid-strength.acetate",
        question: "What happens to the pH?",
        options: [
          { text: "It rises (less H⁺)", correct: true, feedback: "Yes. Extra acetate pushes the equilibrium left, removing H⁺." },
          { text: "It falls (more H⁺)", feedback: "Adding a product shifts the equilibrium back, using up H⁺." },
          { text: "No change", feedback: "The common ion shifts the equilibrium, so [H⁺] changes." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Water ($\\ce{H2O}$), hydrogen sulphide ($\\ce{H2S}$) and hydrogen selenide ($\\ce{H2Se}$) are all group 16 hydrides."],
      question: {
        kind: "mcq",
        id: "acid-strength.h2x",
        question: "Which is the strongest acid?",
        options: [
          { text: "$\\ce{H2O}$, because O is most electronegative", feedback: "Electronegativity matters across a period. Down a group, bond strength dominates." },
          { text: "$\\ce{H2Se}$", correct: true, feedback: "Yes. The H–Se bond is the weakest of the three." },
          { text: "$\\ce{H2S}$", feedback: "H₂S is stronger than H₂O, but H₂Se is stronger still." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare the pH of 0.10 M acetic acid alone with a solution that is 0.10 M in acetic acid **and** 0.10 M in sodium acetate. ($K_a$ = 1.74 × 10⁻⁵)",
      steps: [
        "Alone: $[\\ce{H3O+}] = \\sqrt{K_a c}$ = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ M, so pH = 2.88.",
        "With acetate: the common ion holds $[\\ce{CH3COO-}]$ at about 0.10 M, and the acid stays almost un-ionised at 0.10 M.",
        "$K_a = \\dfrac{[\\ce{H3O+}][\\ce{CH3COO-}]}{[\\ce{CH3COOH}]}$ gives $[\\ce{H3O+}]$ = 1.74 × 10⁻⁵ × 0.10 ÷ 0.10 = 1.74 × 10⁻⁵ M, so pH = 4.76.",
      ],
      answer: "pH rises from 2.88 to 4.76: the common ion cuts $[\\ce{H3O+}]$ about 76-fold.",
    },
    {
      type: "explain-it",
      id: "acid-strength.explain-nh4cl",
      prompt: "In qualitative analysis, NH₄Cl is added along with NH₄OH. Using the common ion effect, explain what this does.",
      modelAnswer:
        "NH₄OH is a weak base: NH₄OH ⇌ NH₄⁺ + OH⁻. NH₄Cl is a strong electrolyte that adds a lot of NH₄⁺ (the common ion). This pushes the equilibrium to the left, suppressing the ionisation of NH₄OH and lowering [OH⁻]. The low [OH⁻] is enough to precipitate only certain hydroxides (group III) and not others.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-strength.exam-define",
          question: "Define the common ion effect.",
          modelAnswer: "The suppression of the ionisation of a weak electrolyte by adding a strong electrolyte having an ion in common with it.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-strength.exam-ar-hi",
          question:
            "**Assertion (A):** HI is a stronger acid than HF.\n**Reason (R):** The H–I bond is weaker than the H–F bond.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "acid-strength.exam-period",
          question: "Explain why acid strength increases from $\\ce{CH4}$ to HF across period 2.",
          modelAnswer:
            "Across the period, the electronegativity of the atom bonded to H increases (C < N < O < F). The H–A bond becomes more polar, so the H atom carries a larger δ+ and is released as H⁺ more easily. So acidity increases: CH₄ < NH₃ < H₂O < HF.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-strength.exam-order",
          question: "Which is the correct order of increasing acid strength?",
          options: [
            { text: "$\\ce{CH4 < NH3 < H2O < HF}$", correct: true, feedback: "Yes. Electronegativity rises across the period." },
            { text: "$\\ce{HF < H2O < NH3 < CH4}$", feedback: "Reversed. More electronegative A makes a stronger acid across a period." },
            { text: "$\\ce{HI < HBr < HCl < HF}$", feedback: "Reversed. Down a group, weaker bonds make stronger acids." },
            { text: "$\\ce{H2Se < H2S < H2O}$", feedback: "Reversed. H₂Se is the strongest of these." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Common ion effect", meaning: "Suppression of a weak electrolyte's ionisation by adding a strong electrolyte with a common ion." },
      ],
      points: [
        "Down a group: H–A bond weaker → stronger acid (HF < HCl < HBr < HI).",
        "Across a period: A more electronegative → stronger acid (CH₄ < NH₃ < H₂O < HF).",
        "CH₃COONa added to CH₃COOH → less ionisation, higher pH.",
        "NH₄Cl added to NH₄OH → less OH⁻ (used in group III analysis).",
        "The common ion effect is an application of Le Chatelier's principle.",
      ],
      mistakes: [
        "Don't explain the HF < HI acidity trend with electronegativity; bond strength decides.",
        "Don't forget the common ion effect lowers ionisation.",
      ],
      examTips: [
        "Bond strength explains group trends; electronegativity explains period trends.",
        "Name the equilibrium and the direction of the shift in common ion answers.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-strength.p-ar-hf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** HF is a weaker acid than HCl in water.\n**Reason (R):** Fluorine is more electronegative than chlorine.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but on its own it would make HF more acidic; the reason is the much stronger H–F bond."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "acid-strength.p-oxoacids",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Arrange $\\ce{HOCl}$, $\\ce{HOClO}$, $\\ce{HOClO2}$ and $\\ce{HOClO3}$ in order of increasing acid strength and explain the trend.",
      "modelAnswer": "The order of increasing strength is $\\ce{HOCl < HOClO < HOClO2 < HOClO3}$.\nEach extra oxygen atom pulls electron density away from the O–H bond, making it easier to lose the proton.\nThe extra oxygens also spread the negative charge of the conjugate base over more atoms, so $\\ce{ClO4-}$ is the most stable anion and $\\ce{HClO4}$ the strongest acid."
    },
    {
      "id": "acid-strength.p-case-chloro",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The $pK_a$ values of four acids in water at 298 K are: $\\ce{CH3COOH}$ 4.76, $\\ce{ClCH2COOH}$ 2.86, $\\ce{Cl2CHCOOH}$ 1.29, $\\ce{Cl3CCOOH}$ 0.65. A smaller pKa means a stronger acid.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-strength.p-case-chloro-1",
          "question": "The strongest of these acids is",
          "options": [
            {
              "text": "$\\ce{Cl3CCOOH}$",
              "correct": true,
              "feedback": "It has the smallest pKa."
            },
            {
              "text": "$\\ce{CH3COOH}$",
              "feedback": "It has the largest pKa: weakest."
            },
            {
              "text": "$\\ce{ClCH2COOH}$",
              "feedback": "Two acids are stronger."
            },
            {
              "text": "$\\ce{Cl2CHCOOH}$",
              "feedback": "Trichloroacetic acid is stronger."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-strength.p-case-chloro-2",
          "question": "Each chlorine makes the acid stronger because",
          "options": [
            {
              "text": "it increases the molar mass",
              "feedback": "It's the inductive effect."
            },
            {
              "text": "its −I effect pulls electron density away and stabilises the anion",
              "correct": true,
              "feedback": "The negative charge is spread out."
            },
            {
              "text": "it donates electrons to the carboxyl group",
              "feedback": "Chlorine withdraws electrons."
            },
            {
              "text": "it forms hydrogen bonds",
              "feedback": "It's the −I effect."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-strength.p-case-chloro-3",
          "question": "$K_a$ of chloroacetic acid is about how many times that of acetic acid?",
          "options": [
            {
              "text": "2",
              "feedback": "pKa is a log scale."
            },
            {
              "text": "1.9",
              "feedback": "That's the difference in pKa: use 10^1.9."
            },
            {
              "text": "80",
              "correct": true,
              "feedback": "10^(4.76 − 2.86) = 10^1.9 ≈ 80."
            },
            {
              "text": "1000",
              "feedback": "10^1.9 ≈ 80."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-strength.p-case-chloro-4",
          "question": "The conjugate base that is the weakest base is",
          "options": [
            {
              "text": "They are all equal",
              "feedback": "They differ."
            },
            {
              "text": "$\\ce{ClCH2COO-}$",
              "feedback": "Trichloroacetate is weaker."
            },
            {
              "text": "$\\ce{Cl3CCOO-}$",
              "correct": true,
              "feedback": "The strongest acid has the weakest conjugate base."
            },
            {
              "text": "$\\ce{CH3COO-}$",
              "feedback": "It's the strongest base here."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
