import type { Topic } from "../../schema";
import { ar } from "../shared";

export const actinoids: Topic = {
  id: "actinoids",
  title: "The actinoids",
  summary: "Thorium to lawrencium: radioactive, mostly made in reactors, and far more varied in oxidation state than the lanthanoids because 5f, 6d and 7s are so close in energy.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Lanthanoids are almost always +3. Uranium can be +3, +4, +5 or +6, and neptunium and plutonium reach +7."],
      question: {
        kind: "mcq",
        id: "actinoids.states",
        question: "Why do actinoids show more oxidation states than lanthanoids?",
        options: [
          {
            text: "Their 5f, 6d and 7s energy levels are very close, so variable numbers of electrons can be used",
            correct: true,
            feedback: "Yes. The 5f orbitals also extend further from the nucleus than 4f, so they take part in bonding more readily.",
          },
          { text: "Actinoids are bigger, so they hold more electrons", feedback: "It's about closeness of energy levels, not size alone." },
          { text: "Radioactivity creates extra oxidation states", feedback: "Radioactivity isn't the cause." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **actinoids** are the 14 elements from **thorium (Z = 90) to lawrencium (Z = 103)**, after actinium. They fill the **5f** orbitals.",
        "All are **radioactive**. The earlier members have long half-lives, but the later ones have half-lives from a day down to about 3 minutes (lawrencium), and many are available only in nanogram amounts. That makes their chemistry hard to study.",
        "Their configurations are irregular, because 5f and 6d are so close in energy: e.g. Th [Rn] 6d² 7s², U [Rn] 5f³ 6d¹ 7s², Pu [Rn] 5f⁶ 7s².",
      ],
    },
    {
      type: "name-it",
      term: "Actinoid contraction",
      statement:
        "Across the actinoids, atomic and M³⁺/M⁴⁺ ionic radii decrease steadily: the **actinoid contraction**. It is **greater from element to element** than the lanthanoid contraction, because the **5f electrons shield each other even more poorly** than 4f electrons do.",
    },
    {
      type: "predict",
      messages: ["Lanthanoid hydroxides and oxides are fairly unreactive basic compounds. Finely divided actinoid metals are highly reactive: they react with boiling water to give an oxide and hydride."],
      question: {
        kind: "mcq",
        id: "actinoids.reactive",
        question: "How do actinoid metals react with acids, compared with lanthanoids?",
        options: [
          { text: "They react readily with most non-metals and with HCl; nitric acid has little effect (a protective oxide forms)", correct: true, feedback: "Yes. Concentrated HNO₃ makes a protective oxide layer on them." },
          { text: "They don't react with anything", feedback: "They're highly reactive, especially when finely divided." },
          { text: "They react only with nitric acid", feedback: "Nitric acid has little effect because of a protective oxide layer." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Oxidation states.** Actinoids show a wider range than lanthanoids. +3 is common, but the higher states are more stable in the first half: Th +4, Pa +5, U +6, Np +7. Later in the series, +3 becomes dominant again.",
        "The metals are silvery, with a range of structures. Magnetic properties are more complex than those of the lanthanoids. The ionisation enthalpies of the early actinoids are lower than those of the early lanthanoids: the outer electrons are held less tightly, so 5f electrons are easier to involve in bonding.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"The actinoid contraction is smaller than the lanthanoid contraction because actinoids are heavier.\""],
      question: {
        kind: "mcq",
        id: "actinoids.contraction",
        question: "Is that right?",
        options: [
          {
            text: "No: the actinoid contraction is greater, because 5f electrons shield each other even more poorly",
            correct: true,
            feedback: "Yes. Poorer shielding means a bigger pull and a larger step-by-step shrinkage.",
          },
          { text: "Yes, heavier atoms contract less", feedback: "Mass doesn't decide it; shielding by 5f electrons does." },
          { text: "They are exactly equal", feedback: "The actinoid contraction is greater." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare the lanthanoids and actinoids under four headings: orbitals filled, oxidation states, radioactivity, and contraction.",
      steps: [
        "Orbitals: lanthanoids fill 4f; actinoids fill 5f.",
        "Oxidation states: lanthanoids mostly +3 (some +2, +4); actinoids show a wider range, up to +7, because 5f, 6d and 7s are close in energy.",
        "Radioactivity: only promethium among lanthanoids; all actinoids are radioactive.",
        "Contraction: both contract across the series, but the actinoid contraction is greater per element (poorer 5f shielding).",
      ],
      answer: "Actinoids: 5f, more oxidation states, all radioactive, larger contraction per element.",
    },
    {
      type: "explain-it",
      id: "actinoids.explain",
      prompt: "Why do actinoids show a wider range of oxidation states than lanthanoids? Why is the actinoid contraction greater from element to element?",
      modelAnswer:
        "In the actinoids the 5f, 6d and 7s orbitals are very close in energy, so different numbers of electrons from these orbitals can be used in bonding. The 5f orbitals also extend further out from the nucleus than the 4f orbitals, so 5f electrons can take part in bonding more readily. As a result actinoids show a wider range of oxidation states (for example up to +6 for U and +7 for Np), while lanthanoids are mostly +3. The actinoid contraction is greater from element to element because the 5f electrons shield one another from the nuclear charge even more poorly than 4f electrons do, so each increase in nuclear charge pulls the electrons in more strongly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "actinoids.exam-range",
          question: "Name the first and last members of the actinoid series.",
          modelAnswer: "Thorium (Z = 90) and lawrencium (Z = 103).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "actinoids.exam-ar",
          question:
            "**Assertion (A):** The chemistry of the actinoids is harder to study than that of the lanthanoids.\n**Reason (R):** Actinoids are radioactive, and many are available only in tiny amounts with short half-lives.",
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
          id: "actinoids.exam-compare",
          question: "Give two differences between lanthanoids and actinoids.",
          modelAnswer: "Lanthanoids show mainly the +3 oxidation state, while actinoids show a wider range of oxidation states (up to +7).\nOnly promethium among the lanthanoids is radioactive, whereas all actinoids are radioactive.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "actinoids.exam-u",
          question: "The highest oxidation state shown by uranium is",
          options: [
            { text: "+6", correct: true, feedback: "Yes. As in UF₆, used in uranium enrichment." },
            { text: "+3", feedback: "U shows +3, but its highest is +6." },
            { text: "+4", feedback: "Higher states are known." },
            { text: "+8", feedback: "Too high for uranium." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Actinoids", meaning: "The 14 elements from Th (90) to Lr (103) in which 5f orbitals are progressively filled." },
        { term: "Actinoid contraction", meaning: "The steady decrease in size across the actinoids; greater per element than the lanthanoid contraction." },
      ],
      points: [
        "All radioactive; later members have very short half-lives and exist in tiny amounts.",
        "5f, 6d, 7s close in energy: irregular configurations and many oxidation states (Th +4, Pa +5, U +6, Np +7); +3 common, dominant later.",
        "Actinoid contraction > lanthanoid contraction (poorer 5f shielding).",
        "Highly reactive metals (especially finely divided); react with boiling water and HCl; HNO₃ has little effect (protective oxide).",
      ],
      mistakes: ["Don't say actinoids are mostly +3 like lanthanoids; their range is wider."],
      examTips: ["For 'why more oxidation states', mention the comparable energies of 5f, 6d and 7s."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "actinoids.p-ar-only3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Actinoids show only the +3 oxidation state.\n**Reason (R):** In actinoids the 5f, 6d and 7s levels have comparable energies.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: they show many states."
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
          "feedback": "Correct. A is false; R is true and is why they show many states."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "actinoids.p-la-vs-ac",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give three differences between the lanthanoids and the actinoids.",
      "modelAnswer": "Lanthanoids fill 4f orbitals, while actinoids fill 5f orbitals.\nLanthanoids show mainly the +3 state, while actinoids show a wider range of oxidation states (up to +7).\nOnly promethium among the lanthanoids is radioactive, whereas all the actinoids are radioactive."
    },
    {
      "id": "actinoids.p-contraction",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the actinoid contraction greater from element to element than the lanthanoid contraction?",
      "modelAnswer": "In the actinoids the added electrons enter the 5f orbitals.\n5f electrons shield one another from the nuclear charge even more poorly than 4f electrons, so each step causes a larger contraction."
    },
    {
      "id": "actinoids.p-actinoid-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Write a note on the actinoids: their range, electronic configuration, oxidation states, radioactivity and the actinoid contraction.",
      "modelAnswer": "The actinoids are the 14 elements from thorium (Z = 90) to lawrencium (Z = 103), in which 5f orbitals are progressively filled.\nTheir configurations are irregular, because the 5f and 6d levels are close in energy, for example U [Rn] 5f³ 6d¹ 7s².\nThey show a wide range of oxidation states (up to +7 for Np); +3 is common, but higher states are more stable early in the series (Th +4, U +6).\nAll actinoids are radioactive, and the later ones have very short half-lives and are available only in tiny amounts.\nThe actinoid contraction, the steady decrease in size across the series, is greater from element to element than the lanthanoid contraction because 5f electrons shield poorly."
    },
    {
      "id": "actinoids.p-ar-contraction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The actinoid contraction is greater from element to element than the lanthanoid contraction.\n**Reason (R):** 5f electrons shield one another more poorly than 4f electrons.",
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
  ],
  // practice-bank:end
};
