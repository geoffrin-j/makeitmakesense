import type { Topic } from "../../schema";
import { ar } from "../shared";

export const atomicRadius: Topic = {
  id: "atomic-radius",
  title: "Atomic and ionic radius",
  summary: "Chlorine has six more electrons than sodium, yet its atom is barely half the size.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Sodium and chlorine are both in period 3. Sodium has 11 electrons, chlorine 17.",
        "Sodium's atomic radius is 186 pm. Chlorine's is 99 pm.",
      ],
      question: {
        kind: "mcq",
        id: "atomic-radius.na-cl",
        question: "Why is chlorine smaller, despite having more electrons?",
        options: [
          {
            text: "Its larger nuclear charge pulls the same outer shell in closer",
            correct: true,
            feedback: "Yes. Both use the n = 3 shell, but chlorine's 17 protons pull much harder than sodium's 11.",
          },
          { text: "Its electrons are smaller", feedback: "All electrons are the same. It's about how strongly the nucleus pulls them." },
          { text: "Chlorine has fewer shells", feedback: "Both have three shells. The difference is the nuclear charge." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An atom has no sharp edge, so we measure distances between atoms instead. **Covalent radius:** half the bond length in a molecule: $\\ce{Cl2}$ is 198 pm, so Cl is 99 pm.",
        "**Metallic radius:** half the distance between neighbouring atoms in a metal: copper atoms are 256 pm apart, so Cu is 128 pm.",
      ],
    },
    {
      type: "visual",
      visual: "trends-radius",
      caption: "Switch between periods and groups. Radius shrinks across a period and grows down a group.",
    },
    {
      type: "chat",
      messages: [
        "**Across a period**, electrons go into the same shell while the nuclear charge rises. The **effective nuclear charge** grows, so the radius shrinks.",
        "**Down a group**, each element adds a new shell, and inner electrons **shield** the outer ones. The radius grows.",
      ],
    },
    {
      type: "name-it",
      intro: "Ions follow a simple rule.",
      term: "Ionic radius",
      statement:
        "A **cation** is smaller than its parent atom: it has fewer electrons but the same nuclear charge (Na 186 pm → $\\ce{Na+}$ 95 pm). An **anion** is larger: extra electrons repel each other and the effective nuclear charge per electron falls (F 64 pm → $\\ce{F-}$ 136 pm).",
    },
    {
      type: "predict",
      messages: ["$\\ce{O^2-}$, $\\ce{F-}$, $\\ce{Na+}$ and $\\ce{Mg^2+}$ all have 10 electrons: they're **isoelectronic**. Their nuclear charges are 8, 9, 11 and 12."],
      question: {
        kind: "mcq",
        id: "atomic-radius.isoelectronic",
        question: "Which is the largest?",
        options: [
          { text: "$\\ce{O^2-}$", correct: true, feedback: "Yes. Same 10 electrons, but the smallest nuclear charge (8) to hold them." },
          { text: "$\\ce{Mg^2+}$", feedback: "$\\ce{Mg^2+}$ has the most protons (12) pulling on the same 10 electrons. It's the smallest." },
          { text: "All the same, since they're isoelectronic", feedback: "Same electrons, different nuclear charges. More protons pull the cloud tighter." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Now mix atoms and ions: Na, $\\ce{Na+}$, Mg, $\\ce{Mg^2+}$."],
      question: {
        kind: "mcq",
        id: "atomic-radius.smallest",
        question: "Which is the smallest?",
        options: [
          { text: "$\\ce{Na+}$", feedback: "Isoelectronic with $\\ce{Mg^2+}$, but it has one fewer proton. $\\ce{Mg^2+}$ is smaller." },
          { text: "$\\ce{Mg^2+}$", correct: true, feedback: "Yes. A cation, with the higher nuclear charge. The largest is the Na atom." },
          { text: "Mg", feedback: "Neutral atoms are larger than their cations. Look at the ions." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange these isoelectronic ions in order of decreasing size: $\\ce{Na+}$, $\\ce{N^3-}$, $\\ce{Mg^2+}$, $\\ce{F-}$, $\\ce{Al^3+}$, $\\ce{O^2-}$.",
      steps: [
        "Count electrons: all have 10, so the electron clouds are the same. Only the nuclear charge differs.",
        "Nuclear charges (= Z): N 7, O 8, F 9, Na 11, Mg 12, Al 13.",
        "More protons pull the same 10 electrons in more tightly, so size falls as Z rises.",
      ],
      answer: "$\\ce{N^3-}$ > $\\ce{O^2-}$ > $\\ce{F-}$ > $\\ce{Na+}$ > $\\ce{Mg^2+}$ > $\\ce{Al^3+}$.",
    },
    {
      type: "explain-it",
      id: "atomic-radius.explain-anion",
      prompt: "Explain why a cation is smaller and an anion larger than its parent atom.",
      modelAnswer:
        "A cation has lost one or more electrons but keeps the same nuclear charge, so each remaining electron feels a stronger pull and the ion shrinks (often a whole outer shell is lost too). An anion has gained electrons with no extra protons, so electron–electron repulsion increases and the effective nuclear charge per electron decreases; the electron cloud expands, making the anion larger.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "atomic-radius.exam-isoelectronic",
          question: "What are isoelectronic species? Give two species isoelectronic with Ne.",
          modelAnswer: "Atoms or ions with the same number of electrons. Isoelectronic with Ne (10 electrons): $\\ce{Na+}$, $\\ce{F-}$ (also $\\ce{O^2-}$, $\\ce{Mg^2+}$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "atomic-radius.exam-ar-cation",
          question:
            "**Assertion (A):** A cation is smaller than its parent atom.\n**Reason (R):** A cation has fewer electrons, while its nuclear charge remains the same.",
          options: ar(0, [
            "Correct. The same nuclear charge holds fewer electrons more tightly.",
            "R is the reason for A.",
            "R is true.",
            "A is true: Na 186 pm, Na⁺ 95 pm.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "atomic-radius.exam-order",
          question: "Arrange $\\ce{N^3-}$, $\\ce{O^2-}$, $\\ce{F-}$ and $\\ce{Na+}$ in decreasing order of size, with a reason.",
          modelAnswer:
            "$\\ce{N^3-} > \\ce{O^2-} > \\ce{F-} > \\ce{Na+}$. All have 10 electrons; nuclear charge increases from 7 to 11, pulling the same electrons in more tightly.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "atomic-radius.exam-noble",
          question: "Noble gas radii aren't compared with other elements' atomic radii because they are:",
          options: [
            { text: "van der Waals (non-bonded) radii, which are much larger", correct: true, feedback: "Yes. Being monoatomic, they don't form bonds, so only non-bonded radii can be measured." },
            { text: "Too small to measure", feedback: "They're measurable; they're just a different kind of radius." },
            { text: "Radioactive", feedback: "Only radon is. The issue is that noble gases don't form bonds." },
            { text: "Ionic radii", feedback: "Noble gases don't normally form ions. Their radii are van der Waals radii." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Covalent radius", meaning: "Half the distance between the nuclei of two identical atoms joined by a single covalent bond (Cl: 99 pm)." },
        { term: "Metallic radius", meaning: "Half the internuclear distance between adjacent atoms in a metallic crystal (Cu: 128 pm)." },
        { term: "Ionic radius", meaning: "The radius of an ion, estimated from distances between cations and anions in ionic crystals." },
        { term: "Isoelectronic species", meaning: "Atoms or ions with the same number of electrons ($\\ce{O^2-}$, $\\ce{F-}$, Ne, $\\ce{Na+}$, $\\ce{Mg^2+}$)." },
      ],
      points: [
        "Atomic radius decreases across a period (effective nuclear charge increases).",
        "Atomic radius increases down a group (new shells, more shielding).",
        "Period 2: Li 152 → F 64 pm. Group 1: Li 152 → Cs 262 pm.",
        "Cation < parent atom (Na 186, $\\ce{Na+}$ 95 pm). Anion > parent atom (F 64, $\\ce{F-}$ 136 pm).",
        "Isoelectronic ions: more protons → smaller.",
        "Noble gas radii are van der Waals radii, so they look unusually large.",
      ],
      mistakes: [
        "Don't say anions are smaller than their atoms; they're larger.",
        "Don't compare isoelectronic species by electron count; compare nuclear charge.",
      ],
      examTips: [
        "For size-order questions, first group species by electron count, then compare nuclear charges.",
        "Always give a reason (nuclear charge, shielding, number of shells).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-radius.p-largest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these atoms is the largest?",
      "options": [
        {
          "text": "Al",
          "feedback": "Al is further right."
        },
        {
          "text": "Na",
          "correct": true,
          "feedback": "Radius decreases across Period 3."
        },
        {
          "text": "Mg",
          "feedback": "Mg is to the right of Na."
        },
        {
          "text": "Cl",
          "feedback": "Cl is the smallest of these."
        }
      ]
    },
    {
      "id": "atomic-radius.p-ar-across",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Atomic radius generally decreases across a period.\n**Reason (R):** Across a period, the number of electron shells increases.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: electrons enter the same shell across a period."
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
      "id": "atomic-radius.p-isoelectronic-cations",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Arrange $\\ce{Na+}$, $\\ce{Mg^2+}$ and $\\ce{Al^3+}$ in order of increasing size and explain the order.",
      "modelAnswer": "The order of size is $\\ce{Al^3+} < \\ce{Mg^2+} < \\ce{Na+}$.\nAll three are isoelectronic, with 10 electrons each.\nThe nuclear charge increases from 11 to 12 to 13, pulling the same number of electrons more strongly, so the ions get smaller."
    },
    {
      "id": "atomic-radius.p-ar-cation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A cation is smaller than its parent atom.\n**Reason (R):** A cation has more electrons than protons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: a cation has fewer electrons than protons."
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
      "id": "atomic-radius.p-anion",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the chloride ion larger than the chlorine atom?",
      "modelAnswer": "The chloride ion has one more electron than the chlorine atom but the same nuclear charge (17 protons).\nThe extra electron increases repulsion between electrons and lowers the effective pull on each, so the electron cloud spreads out and the ion is larger."
    },
    {
      "id": "atomic-radius.p-case-radii",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Atomic size is measured as covalent radius (half the distance between two bonded atoms of the same element), metallic radius, or van der Waals radius (for non-bonded atoms, used for noble gases). Ionic radii depend on the number of electrons relative to the nuclear charge.",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-radius.p-case-radii-1",
          "question": "Down a group, atomic radius",
          "options": [
            {
              "text": "decreases",
              "feedback": "Each period adds a shell."
            },
            {
              "text": "first decreases then increases",
              "feedback": "It keeps increasing."
            },
            {
              "text": "stays the same",
              "feedback": "It grows."
            },
            {
              "text": "increases",
              "correct": true,
              "feedback": "New shells are added."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-radius.p-case-radii-2",
          "question": "Among $\\ce{S^2-}$, $\\ce{Cl-}$, $\\ce{K+}$ and $\\ce{Ca^2+}$ (all with 18 electrons), the largest is",
          "options": [
            {
              "text": "$\\ce{K+}$",
              "feedback": "K⁺ has more protons than S²⁻."
            },
            {
              "text": "$\\ce{Ca^2+}$",
              "feedback": "Highest nuclear charge: smallest."
            },
            {
              "text": "$\\ce{S^2-}$",
              "correct": true,
              "feedback": "Lowest nuclear charge (16) for the same electrons."
            },
            {
              "text": "$\\ce{Cl-}$",
              "feedback": "S²⁻ has one proton fewer."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-radius.p-case-radii-3",
          "question": "The covalent radius of chlorine is",
          "options": [
            {
              "text": "the radius of the Cl⁻ ion",
              "feedback": "That's the ionic radius."
            },
            {
              "text": "the van der Waals radius",
              "feedback": "That's for non-bonded atoms."
            },
            {
              "text": "the full Cl–Cl bond length",
              "feedback": "Halve it."
            },
            {
              "text": "half the Cl–Cl bond length",
              "correct": true,
              "feedback": "That's the definition."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-radius.p-case-radii-4",
          "question": "Noble gas radii seem large because",
          "options": [
            {
              "text": "they are ions",
              "feedback": "They are atoms."
            },
            {
              "text": "their nuclear charge is small",
              "feedback": "It's the type of radius used."
            },
            {
              "text": "noble gases have extra shells",
              "feedback": "It's the type of radius."
            },
            {
              "text": "they are van der Waals radii, not covalent radii",
              "correct": true,
              "feedback": "They don't form bonds."
            }
          ]
        }
      ]
    },
    {
      "id": "atomic-radius.p-radius-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Distinguish between covalent, metallic and van der Waals radius. (b) Explain how atomic radius varies across a period and down a group. (c) Why is a cation smaller and an anion larger than the parent atom?",
      "modelAnswer": "(a) Covalent radius is half the distance between the nuclei of two atoms joined by a single covalent bond, and metallic radius is half the distance between neighbouring atoms in a metal.\nVan der Waals radius is half the distance between non-bonded atoms in neighbouring molecules, and is larger than the covalent radius.\n(b) Across a period, radius decreases because nuclear charge increases while electrons enter the same shell; down a group it increases as new shells are added.\n(c) A cation has fewer electrons for the same nuclear charge, so each electron is pulled in more strongly, and it may also lose its outer shell.\nAn anion has extra electrons for the same nuclear charge, so repulsion increases and the electron cloud spreads out."
    },
    {
      "id": "atomic-radius.p-ga-al",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The atomic radius of gallium (135 pm) is slightly less than that of aluminium (143 pm), although gallium is below aluminium in group 13. Explain.",
      "modelAnswer": "Gallium comes after the ten 3d elements, so it has ten extra protons but its extra 3d electrons shield the nucleus poorly.\nThe outer electrons of gallium therefore feel a larger effective nuclear charge, which pulls them in and makes the atom slightly smaller than aluminium."
    },
    {
      "id": "atomic-radius.p-trend-summary",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain, with reasons, how atomic radius, ionisation enthalpy, electron gain enthalpy and electronegativity change (a) across Period 2 from Li to F, and (b) down group 1 from Li to Cs.",
      "modelAnswer": "(a) Across Period 2, nuclear charge rises while electrons enter the same shell, so the atomic radius decreases.\nFor the same reason ionisation enthalpy generally increases, and electron gain enthalpy becomes more negative (with exceptions at Be, N and Ne).\nElectronegativity increases from Li (1.0) to F (4.0), the most electronegative element.\n(b) Down group 1, a new shell is added each time, so the atomic radius increases and the outer electron is better shielded.\nSo ionisation enthalpy and electronegativity decrease, and the metals become more reactive."
    },
  ],
  // practice-bank:end
};
