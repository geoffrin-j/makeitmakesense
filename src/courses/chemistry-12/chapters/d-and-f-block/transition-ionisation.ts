import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionIonisation: Topic = {
  id: "transition-ionisation",
  title: "Ionisation enthalpies",
  summary: "Across the 3d series, ionisation enthalpies rise only gently, with odd bumps at manganese and iron. Half-filled and full d subshells explain the bumps.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["The second ionisation enthalpy of chromium (1592 kJ mol⁻¹) is unusually high, higher than that of its neighbour manganese (1509)."],
      question: {
        kind: "mcq",
        id: "transition-ionisation.cr",
        question: "Why?",
        options: [
          {
            text: "Removing the second electron from Cr⁺ (3d⁵) breaks a stable half-filled subshell",
            correct: true,
            feedback: "Yes. For Mn⁺ (3d⁵ 4s¹) the second electron comes from 4s, leaving 3d⁵ intact.",
          },
          { text: "Chromium is a smaller atom than manganese", feedback: "Size alone doesn't explain a jump like this. The configuration does." },
          { text: "Chromium has more protons than manganese", feedback: "Manganese has one more proton." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Across each series the nuclear charge increases, so ionisation enthalpies generally rise, but slowly, because each added d electron shields the outer electrons partly.",
        "In the 3d series, the first ionisation enthalpies are fairly similar. The irregularities come from the special stability of d⁰, d⁵ and d¹⁰ configurations and from the changing energies of 4s and 3d.",
      ],
    },
    {
      type: "visual",
      visual: "transition-trends",
      caption: "Switch between the first, second and third ionisation enthalpies. Find the jumps at Cr (second) and Mn (third), and the dip at Fe (third).",
    },
    {
      type: "name-it",
      term: "Irregular ionisation enthalpies",
      statement:
        "Removing an electron that breaks a **d⁵** or **d¹⁰** configuration costs extra energy. So the **second** ionisation enthalpies of **Cr** (Cr⁺ is d⁵) and **Cu** (Cu⁺ is d¹⁰) are unusually high, and the **third** ionisation enthalpy of **Mn** (Mn²⁺ is d⁵) is high. The third ionisation enthalpy of **Fe** is comparatively low, because losing an electron from Fe²⁺ (d⁶) gives the stable d⁵ of Fe³⁺. Zn has a high first value because it loses an electron from a full 4s².",
    },
    {
      type: "predict",
      messages: ["Mn²⁺ is 3d⁵; Fe²⁺ is 3d⁶."],
      question: {
        kind: "mcq",
        id: "transition-ionisation.mn-fe",
        question: "Which has the higher third ionisation enthalpy, Mn or Fe?",
        options: [
          { text: "Mn: it would lose an electron from a stable d⁵", correct: true, feedback: "Yes. Mn 3260 kJ mol⁻¹ against Fe 2962." },
          { text: "Fe: it has more protons", feedback: "The extra proton matters less than the d⁵ stability of Mn²⁺." },
          { text: "They're equal", feedback: "They differ by about 300 kJ mol⁻¹." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "These numbers also explain which oxidation states are stable. Mn²⁺ (d⁵) resists losing another electron, so Mn²⁺ is common and Mn³⁺ is easily reduced. Fe²⁺ readily loses one more electron to become Fe³⁺ (d⁵), so iron(II) compounds are slowly oxidised in air.",
        "But ionisation enthalpy isn't the whole story: lattice enthalpy and hydration enthalpy also decide the stability of an ion in a compound or in water.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Since copper's second ionisation enthalpy is very high, Cu²⁺ can't be stable.\""],
      question: {
        kind: "mcq",
        id: "transition-ionisation.cu2",
        question: "What's the flaw?",
        options: [
          {
            text: "Cu²⁺ has a very large hydration enthalpy, which more than pays for the extra ionisation energy",
            correct: true,
            feedback: "Yes. In water Cu²⁺ is more stable than Cu⁺, because its small, highly charged ion is strongly hydrated.",
          },
          { text: "Cu²⁺ really is unstable", feedback: "Cu²⁺ is the common ion of copper in water." },
          { text: "Copper's second ionisation enthalpy is actually low", feedback: "It is high (1958 kJ mol⁻¹); stability comes from hydration." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Using the second ionisation enthalpies (kJ mol⁻¹) V 1414, Cr 1592, Mn 1509, Fe 1561, explain why Cr's value is the highest of these.",
      steps: [
        "Second ionisation removes an electron from M⁺.",
        "Cr⁺ is [Ar] 3d⁵: the electron must come out of a stable half-filled 3d subshell.",
        "V⁺ (3d³ 4s¹), Mn⁺ (3d⁵ 4s¹) and Fe⁺ (3d⁶ 4s¹) each lose a 4s electron, which is easier.",
      ],
      answer: "Cr's second ionisation enthalpy is highest because it breaks the stable 3d⁵ configuration of Cr⁺.",
    },
    {
      type: "explain-it",
      id: "transition-ionisation.explain",
      prompt: "Explain why the third ionisation enthalpy of manganese is unusually high, while that of iron is comparatively low.",
      modelAnswer:
        "The third ionisation enthalpy is the energy needed to remove an electron from the M²⁺ ion. Mn²⁺ has the configuration [Ar] 3d⁵, a half-filled d subshell, which is especially stable, so removing an electron from it needs a lot of energy: Mn has an unusually high third ionisation enthalpy. Fe²⁺ has the configuration [Ar] 3d⁶; removing one electron gives Fe³⁺, [Ar] 3d⁵, which is the stable half-filled arrangement, so this is comparatively easy and the third ionisation enthalpy of iron is low.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-ionisation.exam-zn",
          question: "Why is the first ionisation enthalpy of zinc high?",
          modelAnswer: "The electron is removed from a completely filled 4s² subshell (with a full 3d¹⁰ below it), which is stable.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-ionisation.exam-ar",
          question:
            "**Assertion (A):** The second ionisation enthalpy of copper is unusually high.\n**Reason (R):** Removing the second electron from copper destroys the stable 3d¹⁰ configuration of Cu⁺.",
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
          id: "transition-ionisation.exam-gentle",
          question: "Why do ionisation enthalpies increase only gradually across a transition series?",
          modelAnswer: "Each step adds a proton to the nucleus, which tends to increase the ionisation enthalpy.\nBut the added electron goes into the inner (n−1)d subshell and partly shields the outer electrons, so the effective nuclear charge rises only slowly.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-ionisation.exam-stable",
          question: "The high third ionisation enthalpy of Mn helps explain why",
          options: [
            { text: "Mn²⁺ is more stable than Mn³⁺", correct: true, feedback: "Yes. Mn²⁺ (d⁵) resists further oxidation." },
            { text: "Mn³⁺ is more stable than Mn²⁺", feedback: "The opposite: Mn³⁺ is a good oxidising agent." },
            { text: "Mn doesn't form ions", feedback: "It forms Mn²⁺ easily." },
            { text: "Mn is the densest 3d metal", feedback: "Unrelated to ionisation enthalpy." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Ionisation enthalpies rise gradually across a series (added d electrons shield partly).",
        "High ΔiH₂: Cr (Cr⁺ d⁵) and Cu (Cu⁺ d¹⁰). High ΔiH₃: Mn (Mn²⁺ d⁵). Low ΔiH₃: Fe (gives Fe³⁺ d⁵). High ΔiH₁: Zn (full 4s²).",
        "So Mn²⁺ is stable; Fe²⁺ is easily oxidised to Fe³⁺.",
        "Ion stability also depends on lattice and hydration enthalpies (Cu²⁺ is stable in water despite high ΔiH₂).",
      ],
      mistakes: ["Specify which ionisation (first, second, third) and from which ion the electron is removed."],
      examTips: ["Write the configuration of the ion losing the electron, then look for d⁰, d⁵ or d¹⁰."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-ionisation.p-ar-mn3",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The third ionisation enthalpy of manganese is unusually high.\n**Reason (R):** Mn²⁺ has a stable half-filled 3d⁵ configuration.",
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
      "id": "transition-ionisation.p-cr-cu-ie2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why the second ionisation enthalpies of chromium and copper are unusually high.",
      "modelAnswer": "The second ionisation enthalpy is the energy to remove an electron from the M⁺ ion.\nCr⁺ is [Ar] 3d⁵, a stable half-filled subshell, and Cu⁺ is [Ar] 3d¹⁰, a stable full subshell.\nRemoving an electron breaks these stable configurations, which needs extra energy, so both values are unusually high."
    },
    {
      "id": "transition-ionisation.p-case-ie-table",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Third ionisation enthalpies (kJ mol⁻¹): V 2833, Cr 2990, Mn 3260, Fe 2962, Co 3243. Second ionisation enthalpies: V 1414, Cr 1592, Mn 1509, Fe 1561.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transition-ionisation.p-case-ie-table-1",
          "question": "The highest third ionisation enthalpy among V–Fe is that of",
          "options": [
            {
              "text": "Cr",
              "feedback": "Mn's is higher."
            },
            {
              "text": "Fe",
              "feedback": "Fe dips (2962)."
            },
            {
              "text": "Mn",
              "correct": true,
              "feedback": "Mn²⁺ is 3d⁵."
            },
            {
              "text": "V",
              "feedback": "The lowest here."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-ionisation.p-case-ie-table-2",
          "question": "Fe's third value is lower than Mn's because",
          "options": [
            {
              "text": "Fe²⁺ is 3d⁵",
              "feedback": "Fe²⁺ is 3d⁶."
            },
            {
              "text": "removing an electron from Fe²⁺ (3d⁶) gives the stable 3d⁵",
              "correct": true,
              "feedback": "So it's easier."
            },
            {
              "text": "iron is a non-metal",
              "feedback": "It's a metal."
            },
            {
              "text": "iron has fewer protons",
              "feedback": "It has one more proton than Mn."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-ionisation.p-case-ie-table-3",
          "question": "Cr has a high second ionisation enthalpy because Cr⁺ is",
          "options": [
            {
              "text": "3d³",
              "feedback": "Recount: Cr is 3d⁵ 4s¹, Cr⁺ is 3d⁵."
            },
            {
              "text": "3d¹⁰",
              "feedback": "That's Cu⁺."
            },
            {
              "text": "3d⁵",
              "correct": true,
              "feedback": "Breaking a half-filled subshell."
            },
            {
              "text": "3d⁴ 4s¹",
              "feedback": "Cr⁺ is [Ar] 3d⁵."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transition-ionisation.p-case-ie-table-4",
          "question": "This data helps explain why",
          "options": [
            {
              "text": "Zn is coloured",
              "feedback": "Zn compounds are white."
            },
            {
              "text": "Fe²⁺ salts are slowly oxidised to Fe³⁺ in air",
              "correct": true,
              "feedback": "Fe³⁺ (d⁵) is stable."
            },
            {
              "text": "Mn²⁺ is easily oxidised to Mn³⁺",
              "feedback": "Mn²⁺ resists oxidation."
            },
            {
              "text": "Cr is the densest element",
              "feedback": "Unrelated."
            }
          ]
        }
      ]
    },
    {
      "id": "transition-ionisation.p-fe-mn-ox",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Fe²⁺ salts are slowly oxidised to Fe³⁺ in air, but Mn²⁺ salts are not easily oxidised to Mn³⁺. Explain using electronic configurations and ionisation enthalpies.",
      "modelAnswer": "Fe²⁺ is [Ar] 3d⁶; losing one electron gives Fe³⁺, [Ar] 3d⁵, a stable half-filled subshell, so the third ionisation enthalpy of iron is comparatively low.\nMn²⁺ is already [Ar] 3d⁵; removing an electron destroys this stable arrangement, so manganese's third ionisation enthalpy is very high.\nHence Fe²⁺ is readily oxidised to Fe³⁺, while Mn²⁺ resists oxidation (E°(Mn³⁺/Mn²⁺) is +1.57 V)."
    },
    {
      "id": "transition-ionisation.p-ie-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Discuss the trends in the first, second and third ionisation enthalpies across the 3d series. Explain the high ΔiH₂ of Cr and Cu, the high ΔiH₃ of Mn, the low ΔiH₃ of Fe and the high ΔiH₁ of Zn, and say how these relate to the stability of oxidation states.",
      "modelAnswer": "Ionisation enthalpies rise only gradually across the series, because each added 3d electron partly shields the outer electrons from the increasing nuclear charge.\nΔiH₂ is high for Cr and Cu because Cr⁺ (3d⁵) and Cu⁺ (3d¹⁰) have stable configurations that the second ionisation must break.\nΔiH₃ is high for Mn because Mn²⁺ is 3d⁵, but low for Fe because Fe²⁺ (3d⁶) reaches the stable 3d⁵ on losing one electron.\nΔiH₁ of Zn is high because the electron comes from a full 4s² over a full 3d¹⁰.\nSo Mn²⁺ is stable and hard to oxidise, while Fe²⁺ is easily oxidised to Fe³⁺; ion stability also depends on lattice and hydration enthalpies."
    },
  ],
  // practice-bank:end
};
