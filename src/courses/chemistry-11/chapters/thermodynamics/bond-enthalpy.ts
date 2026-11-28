import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bondEnthalpy: Topic = {
  id: "bond-enthalpy",
  title: "Bond enthalpy and atomisation",
  summary: "Does breaking a bond release energy or cost energy? Most people get this backwards.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "You've probably heard that food \"releases energy when its bonds break\".",
        "Think about two atoms holding on to each other.",
      ],
      question: {
        kind: "mcq",
        id: "bond-enthalpy.break",
        question: "Breaking a chemical bond:",
        options: [
          {
            text: "Releases energy",
            feedback:
              "A very common mix-up. Breaking a bond means pulling apart atoms that attract each other, and that always costs energy. Energy is released when **new** bonds form.",
          },
          { text: "Needs energy", correct: true, feedback: "Yes. Bond breaking is always endothermic." },
          { text: "Depends on the bond", feedback: "The amount depends on the bond, but breaking any bond always needs energy." },
        ],
      },
      after: [
        "Reactions release energy when the bonds that **form** are stronger than the bonds that **break**.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Breaking one mole of H–H bonds in gaseous $\\ce{H2}$ into separate gaseous atoms needs 435.8 kJ. That's the **bond dissociation enthalpy** of H–H.",
        "Breaking **all** the bonds in one mole of a substance into gaseous atoms is the **enthalpy of atomisation**, $\\Delta_a H^\\ominus$. For methane, $\\ce{CH4(g) -> C(g) + 4H(g)}$ needs 1665 kJ mol⁻¹: four C–H bonds, so about 416 kJ mol⁻¹ each.",
      ],
    },
    {
      type: "chat",
      messages: [
        "The four C–H bonds don't need equal energy to break one after another, and C–H bonds differ slightly between molecules. So we use an average, the **mean bond enthalpy**: NCERT's table lists 414 kJ mol⁻¹ for C–H.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "bond-enthalpy.mean-ch",
        question: "Atomising methane, $\\ce{CH4(g) -> C(g) + 4H(g)}$, needs 1665 kJ mol⁻¹. What is the mean C–H bond enthalpy?",
        options: [
          { text: "About 416 kJ mol⁻¹", correct: true, feedback: "Yes. Four C–H bonds broken: 1665 ÷ 4 = 416 kJ mol⁻¹." },
          { text: "1665 kJ mol⁻¹", feedback: "That's for all four bonds together. Divide by 4: about 416 kJ mol⁻¹." },
          { text: "About 833 kJ mol⁻¹", feedback: "That divides by 2, but methane has four C–H bonds. 1665 ÷ 4 ≈ 416 kJ mol⁻¹." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Bond enthalpies give a quick estimate of reaction enthalpy for gases.",
      term: "Reaction enthalpy from bond enthalpies",
      statement:
        "For reactions in the gas phase, the reaction enthalpy is the energy needed to break the bonds in the reactants minus the energy released in forming the bonds of the products.",
      formula: "\\Delta_r H^\\ominus = \\sum \\text{B.E.(reactants)} - \\sum \\text{B.E.(products)}",
    },
    {
      type: "predict",
      messages: [
        "Try $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$. Bond enthalpies (kJ mol⁻¹): H–H 435.8, Cl–Cl 242, H–Cl 431.",
      ],
      question: {
        kind: "mcq",
        id: "bond-enthalpy.hcl",
        question: "What is $\\Delta_r H^\\ominus$?",
        options: [
          {
            text: "−184.2 kJ",
            correct: true,
            feedback: "Yes. Broken: $435.8 + 242 = 677.8$. Formed: $2 \\times 431 = 862$. $677.8 - 862 = -184.2$ kJ.",
          },
          { text: "+184.2 kJ", feedback: "Right size, wrong sign. It's bonds broken **minus** bonds formed." },
          { text: "−246.8 kJ", feedback: "Two H–Cl bonds form, not one: $2 \\times 431 = 862$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The formation-enthalpy formula was products minus reactants. So it's easy to mix this one up."],
      question: {
        kind: "mcq",
        id: "bond-enthalpy.order",
        question: "With bond enthalpies, $\\Delta_r H$ is:",
        options: [
          {
            text: "Sum for reactants − sum for products",
            correct: true,
            feedback: "Yes. Breaking reactant bonds costs energy (+); forming product bonds releases it (−).",
          },
          {
            text: "Sum for products − sum for reactants",
            feedback: "That's the pattern for formation enthalpies. Bond enthalpies are energies to **break** bonds, so the order flips.",
          },
        ],
      },
    },
    {
      type: "worked",
      problem: "Estimate $\\Delta_r H$ for $\\ce{CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)}$. Bond enthalpies (kJ mol⁻¹): C–H 414, Cl–Cl 242, C–Cl 330, H–Cl 431.",
      steps: [
        "Only some bonds change. Broken: one C–H and one Cl–Cl. The other three C–H bonds survive, so leave them out.",
        "Energy in (bonds broken) = 414 + 242 = 656 kJ.",
        "Energy out (bonds formed): one C–Cl and one H–Cl = 330 + 431 = 761 kJ.",
        "$\\Delta_r H$ = 656 − 761 = −105 kJ mol⁻¹.",
      ],
      answer: "About −105 kJ mol⁻¹: exothermic, because the bonds formed are stronger than those broken.",
    },
    {
      type: "explain-it",
      id: "bond-enthalpy.explain-estimate",
      prompt: "Why does a reaction enthalpy calculated from bond enthalpies only give an estimate?",
      modelAnswer:
        "Tabulated bond enthalpies are mean values: the same bond (like C–H) needs slightly different energy in different molecules, and even within one molecule. The method also only works for gases; for liquids or solids you'd need to include the enthalpies of vaporisation or sublimation too. So the answer is close, but not exact.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bond-enthalpy.exam-define",
          question: "Define bond dissociation enthalpy.",
          modelAnswer:
            "The enthalpy change when one mole of covalent bonds of a gaseous covalent compound is broken to form products in the gas phase.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bond-enthalpy.exam-ar-break",
          question:
            "**Assertion (A):** Breaking a chemical bond is always endothermic.\n**Reason (R):** Energy must be supplied to separate bonded atoms against the attraction holding them together.",
          options: ar(0, [
            "Correct. Overcoming the attraction always needs energy.",
            "R is exactly why A is true.",
            "R is true. Bonded atoms attract each other.",
            "A is true. Bond breaking always absorbs energy.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bond-enthalpy.exam-chlorination",
          question:
            "Estimate $\\Delta_r H$ for $\\ce{CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)}$. Bond enthalpies (kJ mol⁻¹): C–H 414, Cl–Cl 242, C–Cl 330, H–Cl 431.",
          modelAnswer:
            "Only one C–H bond breaks; three stay the same.\nBroken: C–H + Cl–Cl $= 414 + 242 = 656$.\nFormed: C–Cl + H–Cl $= 330 + 431 = 761$.\n$\\Delta_r H = 656 - 761 = -105$ kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bond-enthalpy.exam-mean",
          question: "$\\Delta_a H^\\ominus$ of $\\ce{CH4}$ is 1665 kJ mol⁻¹. The mean C–H bond enthalpy is:",
          options: [
            { text: "416 kJ mol⁻¹", correct: true, feedback: "Yes. $1665 \\div 4$ C–H bonds." },
            { text: "1665 kJ mol⁻¹", feedback: "That's for breaking all four bonds. Divide by the number of C–H bonds." },
            { text: "832.5 kJ mol⁻¹", feedback: "Methane has four C–H bonds, not two." },
            { text: "555 kJ mol⁻¹", feedback: "Methane has four C–H bonds, not three." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Bond dissociation enthalpy",
          meaning: "Enthalpy change when one mole of a particular covalent bond in a gaseous molecule is broken to give gaseous products.",
        },
        {
          term: "Enthalpy of atomisation ($\\Delta_a H^\\ominus$)",
          meaning: "Enthalpy change for breaking one mole of bonds completely to give atoms in the gas phase.",
        },
        {
          term: "Mean bond enthalpy",
          meaning: "The average enthalpy needed to break a particular type of bond, averaged over the bonds in a molecule or over many compounds.",
        },
      ],
      formulas: [
        {
          tex: "\\Delta_r H^\\ominus = \\sum \\text{B.E.(reactants)} - \\sum \\text{B.E.(products)}",
          note: "Gas-phase reactions only. Bonds broken minus bonds formed.",
          units: "kJ mol⁻¹",
        },
      ],
      points: [
        "Bond breaking: always endothermic. Bond forming: always exothermic.",
        "For diatomic molecules, $\\Delta_a H$ = bond dissociation enthalpy (e.g. H–H 435.8 kJ mol⁻¹).",
        "$\\Delta_a H^\\ominus(\\ce{CH4}) = 1665$ kJ mol⁻¹ → mean C–H ≈ 416 kJ mol⁻¹ (table value 414).",
        "Answers from bond enthalpies are estimates because the values are averages.",
      ],
      mistakes: [
        "Don't subtract reactants from products here; it's bonds broken minus bonds formed.",
        "Don't use bond enthalpies for reactions with liquids or solids without care.",
      ],
      examTips: [
        "Count bonds carefully: draw the structure and count only the bonds that actually break and form.",
        "Multiply each bond enthalpy by how many of that bond there are (2 × H–Cl, etc.).",
        "The order here (reactants − products) is the opposite of the formation-enthalpy formula.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bond-enthalpy.p-define",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define bond enthalpy and mean bond enthalpy. How can bond enthalpies be used to estimate the enthalpy of a gaseous reaction?",
      "modelAnswer": "Bond enthalpy is the energy needed to break one mole of a particular bond in gaseous molecules into gaseous atoms.\nFor bonds like C–H, which differ slightly from molecule to molecule, the mean bond enthalpy is the average value over many compounds.\nFor gaseous reactions, $\\Delta_rH \\approx \\sum$(bond enthalpies of bonds broken) $-\\ \\sum$(bond enthalpies of bonds formed)."
    },
    {
      "id": "bond-enthalpy.p-ar-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Bond enthalpies are always positive.\n**Reason (R):** Bond enthalpies are measured for molecules in the gas phase.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A: they are positive because breaking a bond always needs energy."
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
      "id": "bond-enthalpy.p-h2-cl2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using bond enthalpies H–H = 436, Cl–Cl = 242 and H–Cl = 431 kJ mol⁻¹, find ΔH for $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$. Is the reaction exothermic?",
      "modelAnswer": "Bonds broken: one H–H and one Cl–Cl, needing $436 + 242 = 678$ kJ.\nBonds formed: two H–Cl, releasing $2 \\times 431 = 862$ kJ.\nSo $\\Delta H = 678 - 862 = -184$ kJ: the reaction is exothermic."
    },
    {
      "id": "bond-enthalpy.p-case-water",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Breaking the two O–H bonds in a water molecule takes different energies: 502 kJ mol⁻¹ for the first and 425 kJ mol⁻¹ for the second. The total, 927 kJ mol⁻¹, is the enthalpy of atomisation of water.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bond-enthalpy.p-case-water-1",
          "question": "The mean O–H bond enthalpy in water is",
          "options": [
            {
              "text": "425 kJ mol⁻¹",
              "feedback": "That's only the second."
            },
            {
              "text": "927 kJ mol⁻¹",
              "feedback": "Divide by the two bonds."
            },
            {
              "text": "502 kJ mol⁻¹",
              "feedback": "That's only the first bond."
            },
            {
              "text": "463.5 kJ mol⁻¹",
              "correct": true,
              "feedback": "927 ÷ 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-enthalpy.p-case-water-2",
          "question": "The two values differ because",
          "options": [
            {
              "text": "one bond is ionic",
              "feedback": "Both are covalent O–H bonds."
            },
            {
              "text": "of measurement error",
              "feedback": "The environment differs."
            },
            {
              "text": "water has three bonds",
              "feedback": "It has two O–H bonds."
            },
            {
              "text": "the second bond is broken in OH, a different environment",
              "correct": true,
              "feedback": "Bond enthalpy depends on the surroundings."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-enthalpy.p-case-water-3",
          "question": "Breaking bonds is always",
          "options": [
            {
              "text": "neither",
              "feedback": "It's endothermic."
            },
            {
              "text": "endothermic",
              "correct": true,
              "feedback": "Energy must be supplied."
            },
            {
              "text": "spontaneous",
              "feedback": "It needs energy."
            },
            {
              "text": "exothermic",
              "feedback": "Energy is absorbed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-enthalpy.p-case-water-4",
          "question": "Using mean bond enthalpies gives reaction enthalpies that are",
          "options": [
            {
              "text": "always zero",
              "feedback": "They're estimates."
            },
            {
              "text": "approximate",
              "correct": true,
              "feedback": "Mean values differ from actual ones."
            },
            {
              "text": "exact",
              "feedback": "They're averages."
            },
            {
              "text": "always positive",
              "feedback": "They can be either sign."
            }
          ]
        }
      ]
    },
    {
      "id": "bond-enthalpy.p-hydrogenation",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Estimate ΔH for $\\ce{C2H4(g) + H2(g) -> C2H6(g)}$ using bond enthalpies C=C = 614, H–H = 436, C–C = 348 and C–H = 414 kJ mol⁻¹.",
      "modelAnswer": "Bonds broken: one C=C and one H–H, needing $614 + 436 = 1050$ kJ; the four C–H bonds of ethene are unchanged.\nBonds formed: one C–C and two new C–H, releasing $348 + 2 \\times 414 = 1176$ kJ, so $\\Delta H \\approx 1050 - 1176 = -126$ kJ."
    },
    {
      "id": "bond-enthalpy.p-methane-be",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Estimate ΔH for $\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}$ using bond enthalpies C–H 414, O=O 498, C=O (in $\\ce{CO2}$) 799 and O–H 463 kJ mol⁻¹. Why does the answer differ from the measured enthalpy of combustion (−890 kJ mol⁻¹, with liquid water)?",
      "modelAnswer": "Bonds broken: four C–H and two O=O, needing $4 \\times 414 + 2 \\times 498 = 2652$ kJ.\nBonds formed: two C=O and four O–H, releasing $2 \\times 799 + 4 \\times 463 = 3450$ kJ.\nSo the estimated enthalpy change is $\\Delta H \\approx 2652 - 3450 = -798$ kJ mol⁻¹.\nThe measured value refers to liquid water, so it also includes the heat released when the steam condenses.\nBond enthalpies are also average values, so estimates from them are only approximate."
    },
  ],
  // practice-bank:end
};
