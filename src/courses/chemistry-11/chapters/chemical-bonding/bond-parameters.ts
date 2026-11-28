import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bondParameters: Topic = {
  id: "bond-parameters",
  title: "Bond length, angle, enthalpy and order",
  summary: "Four numbers that describe any bond, and the simple rule that links three of them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Two carbon atoms can share one, two or three pairs of electrons: $\\ce{C-C}$, $\\ce{C=C}$, $\\ce{C#C}$.",
      ],
      question: {
        kind: "mcq",
        id: "bond-parameters.more-pairs",
        question: "As more electron pairs are shared, the bond gets:",
        options: [
          {
            text: "Shorter and stronger",
            correct: true,
            feedback: "Yes. More shared electrons pull the nuclei closer and hold them more tightly.",
          },
          { text: "Longer and stronger", feedback: "Stronger, yes. But more shared electrons pull the atoms **closer**." },
          { text: "Shorter and weaker", feedback: "Shorter, yes. But more shared pairs also hold the atoms together more strongly." },
        ],
      },
      after: ["Measured lengths: C–C 154 pm, C=C 134 pm, C≡C 120 pm."],
    },
    {
      type: "chat",
      messages: [
        "**Bond length** is the equilibrium distance between the nuclei of two bonded atoms. It's measured by spectroscopy or X-ray diffraction.",
        "In $\\ce{Cl2}$ the bond length is 198 pm, so the **covalent radius** of chlorine is half that: 99 pm.",
        "Between neighbouring $\\ce{Cl2}$ molecules (not bonded), the closest Cl···Cl distance is 360 pm. Half of that, 180 pm, is the **van der Waals radius**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "bond-parameters.h-radius",
        question: "The H–H bond in $\\ce{H2}$ is 74 pm long. What is the covalent radius of hydrogen?",
        options: [
          { text: "37 pm", correct: true, feedback: "Yes. The covalent radius is half the bond length between two identical bonded atoms." },
          { text: "74 pm", feedback: "That's the distance between the two nuclei. Each atom contributes half: 37 pm." },
          { text: "148 pm", feedback: "That would be twice the bond length. The covalent radius is half of it: 37 pm." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Four numbers describe a bond.",
      term: "Bond parameters",
      statement:
        "**Bond length:** distance between the nuclei of bonded atoms. **Bond angle:** angle between the orbitals holding bonding pairs around the central atom (e.g. 104.5° in $\\ce{H2O}$). **Bond enthalpy:** energy needed to break one mole of a bond in the gas phase. **Bond order:** number of bonds between two atoms.",
    },
    {
      type: "predict",
      messages: ["Bond enthalpies (kJ mol⁻¹): $\\ce{H-H}$ 435.8, $\\ce{O=O}$ 498, $\\ce{N#N}$ 946."],
      question: {
        kind: "mcq",
        id: "bond-parameters.n2",
        question: "Why is $\\ce{N2}$ so hard to break apart?",
        options: [
          {
            text: "Its bond order is 3",
            correct: true,
            feedback: "Yes. A triple bond is the strongest of the three, which is why $\\ce{N2}$ in air is so unreactive.",
          },
          { text: "Nitrogen atoms are very heavy", feedback: "Mass doesn't decide bond strength. The number of shared pairs does." },
          { text: "It has lone pairs", feedback: "$\\ce{O2}$ has lone pairs too. The difference is the bond order: 3 versus 2." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Carbon monoxide, CO, has 14 electrons, the same as $\\ce{N2}$. Species with the same number of electrons are **isoelectronic**."],
      question: {
        kind: "mcq",
        id: "bond-parameters.co-order",
        question: "What is the bond order in CO?",
        options: [
          {
            text: "2, since C and O usually form double bonds",
            feedback: "That's true in $\\ce{CO2}$. In CO, the atoms share three pairs, just like $\\ce{N2}$.",
          },
          { text: "3", correct: true, feedback: "Yes. Isoelectronic species have the same bond order: $\\ce{N2}$, CO and $\\ce{NO+}$ all have 3." },
          { text: "1", feedback: "A single bond would leave both atoms short of an octet with only 10 electrons. They share three pairs." },
        ],
      },
      after: ["Similarly, $\\ce{F2}$ and $\\ce{O2^2-}$ (both 18 electrons) have bond order 1."],
    },
    {
      type: "chat",
      messages: [
        "In a molecule with several identical bonds, they don't all break equally easily. Breaking water's first O–H bond takes 502 kJ mol⁻¹; the second, from the leftover OH, takes 427.",
      ],
    },
    {
      type: "worked",
      problem: "Find the average O–H bond enthalpy in water from the two values above.",
      steps: [
        "Total energy to break both O–H bonds = 502 + 427 = 929 kJ mol⁻¹.",
        "Average = 929 ÷ 2 = 464.5 kJ mol⁻¹.",
      ],
      answer: "Average O–H bond enthalpy ≈ 464.5 kJ mol⁻¹. Tables of bond enthalpies for polyatomic molecules list such averages.",
    },
    {
      type: "explain-it",
      id: "bond-parameters.explain-trend",
      prompt: "How are bond order, bond length and bond enthalpy related? Use carbon–carbon bonds as an example.",
      modelAnswer:
        "As bond order increases, bond enthalpy increases and bond length decreases. For carbon: C–C (order 1) is 154 pm, C=C (order 2) is 134 pm, and C≡C (order 3) is 120 pm, and the bonds get stronger in that order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bond-parameters.exam-length",
          question: "Define bond length.",
          modelAnswer: "The equilibrium distance between the nuclei of two bonded atoms in a molecule.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bond-parameters.exam-ar-n2-o2",
          question:
            "**Assertion (A):** The bond enthalpy of $\\ce{N2}$ is higher than that of $\\ce{O2}$.\n**Reason (R):** The bond order of $\\ce{N2}$ is 3, while that of $\\ce{O2}$ is 2.",
          options: ar(0, [
            "Correct. Higher bond order means a stronger bond.",
            "R explains A: bond enthalpy rises with bond order.",
            "R is true: $\\ce{N#N}$ and $\\ce{O=O}$.",
            "A is true: 946 versus 498 kJ mol⁻¹.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bond-parameters.exam-radii",
          question:
            "The bond length in $\\ce{Cl2}$ is 198 pm, and the shortest distance between Cl atoms of neighbouring molecules is 360 pm. Find the covalent radius and van der Waals radius of chlorine.",
          modelAnswer: "Covalent radius = 198 ÷ 2 = 99 pm. Van der Waals radius = 360 ÷ 2 = 180 pm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bond-parameters.exam-lengths",
          question: "Which order of bond lengths is correct?",
          options: [
            { text: "C≡C < C=C < C–C", correct: true, feedback: "Yes. 120 < 134 < 154 pm." },
            { text: "C–C < C=C < C≡C", feedback: "This is the order of bond **enthalpy** reversed. More shared pairs make bonds shorter." },
            { text: "C=C < C≡C < C–C", feedback: "The triple bond is the shortest of all." },
            { text: "All are equal", feedback: "They differ: 154, 134 and 120 pm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bond length", meaning: "Equilibrium distance between the nuclei of two bonded atoms in a molecule." },
        { term: "Covalent radius", meaning: "Half the distance between the nuclei of two identical atoms joined by a covalent bond." },
        { term: "van der Waals radius", meaning: "Half the distance between two similar atoms in separate molecules that are not bonded." },
        { term: "Bond angle", meaning: "The angle between the orbitals containing bonding electron pairs around the central atom." },
        { term: "Bond enthalpy", meaning: "Energy required to break one mole of bonds of a particular type between two atoms in the gaseous state." },
        { term: "Bond order", meaning: "The number of bonds (shared electron pairs) between two atoms." },
      ],
      points: [
        "Higher bond order → shorter bond, higher bond enthalpy.",
        "C–C 154 pm, C=C 134 pm, C≡C 120 pm; H–H 74 pm.",
        "Bond enthalpy: H–H 435.8, O=O 498, N≡N 946 kJ mol⁻¹.",
        "Isoelectronic species have the same bond order: $\\ce{N2}$, CO, $\\ce{NO+}$ = 3; $\\ce{F2}$, $\\ce{O2^2-}$ = 1.",
        "Bond angles: $\\ce{H2O}$ 104.5°, $\\ce{NH3}$ 107°, $\\ce{CH4}$ 109.5°.",
      ],
      mistakes: [
        "Don't think a longer bond is stronger.",
        "Don't confuse bond order with the number of bonded atoms.",
      ],
      examTips: [
        "Covalent radius is always smaller than van der Waals radius (99 vs 180 pm for Cl).",
        "Units: bond length in pm, bond enthalpy in kJ mol⁻¹.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bond-parameters.p-ar-triple",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A C≡C bond is shorter than a C=C bond.\n**Reason (R):** Bond length increases as bond order increases.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: a higher bond order pulls the atoms closer, so the bond gets shorter."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bond-parameters.p-n2-o2-f2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The bond enthalpies of $\\ce{N2}$, $\\ce{O2}$ and $\\ce{F2}$ are about 946, 498 and 159 kJ mol⁻¹. Relate these to bond order and bond length.",
      "modelAnswer": "The bond orders are 3 for $\\ce{N2}$ (triple bond), 2 for $\\ce{O2}$ (double bond) and 1 for $\\ce{F2}$ (single bond).\nThe higher the bond order, the more electron pairs hold the nuclei together, so the bond enthalpy rises from $\\ce{F2}$ to $\\ce{N2}$.\nFor the same reason the bond length decreases from $\\ce{F2}$ to $\\ce{N2}$: higher bond order, shorter and stronger bond."
    },
    {
      "id": "bond-parameters.p-longest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which carbon–carbon bond is the longest?",
      "options": [
        {
          "text": "The C=C bond in ethene",
          "feedback": "About 134 pm."
        },
        {
          "text": "The C–C bond in benzene",
          "feedback": "About 139 pm, between single and double."
        },
        {
          "text": "The C≡C bond in ethyne",
          "feedback": "About 120 pm, the shortest."
        },
        {
          "text": "The C–C bond in ethane",
          "correct": true,
          "feedback": "Single bond: about 154 pm."
        }
      ]
    },
  ],
  // practice-bank:end
};
