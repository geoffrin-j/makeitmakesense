import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloPhysical: Topic = {
  id: "halo-physical",
  title: "Physical properties",
  summary: "Alkyl halides boil higher than the alkanes they come from, are denser than water, and don't dissolve in it. Size, branching and symmetry explain the details.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Methane boils at −162 °C; chloromethane at −24 °C; bromomethane at 4 °C; iodomethane at 42 °C."],
      question: {
        kind: "mcq",
        id: "halo-physical.bp",
        question: "Why do the boiling points rise from CH₃Cl to CH₃I?",
        options: [
          {
            text: "Bigger halogen atoms have more electrons, so van der Waals forces get stronger",
            correct: true,
            feedback: "Yes. Larger, more polarisable molecules attract each other more strongly.",
          },
          { text: "Hydrogen bonding increases down the group", feedback: "Alkyl halides don't hydrogen bond with each other." },
          { text: "The C–X bond gets stronger", feedback: "It gets weaker; boiling depends on forces between molecules." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Methyl chloride, methyl bromide, ethyl chloride and some chlorofluoromethanes are **gases** at room temperature; higher members are liquids or solids. Many volatile halogen compounds smell sweet.",
        "Because the C–X bond is polar and halogens are large, **dipole–dipole** and **van der Waals** forces between molecules are stronger than in the parent hydrocarbon. So haloalkanes boil higher than alkanes of similar mass.",
        "For a given alkyl group: **RI > RBr > RCl > RF**. For a given halogen, boiling point rises with the size of the alkyl group.",
      ],
    },
    {
      type: "name-it",
      term: "Branching and symmetry",
      statement:
        "**Isomeric haloalkanes**: boiling point **decreases with branching**, because a more branched molecule is more nearly spherical, with less surface area for van der Waals contact. So 1-bromobutane > 2-bromobutane > 2-bromo-2-methylpropane. **Isomeric dihalobenzenes** have nearly the same boiling points, but the **para isomer has the highest melting point**, because its symmetrical shape packs better in the crystal lattice.",
    },
    {
      type: "predict",
      messages: ["Water dissolves ethanol in all proportions. A drop of bromoethane added to water forms a separate layer at the bottom."],
      question: {
        kind: "mcq",
        id: "halo-physical.solubility",
        question: "Why doesn't bromoethane dissolve, even though it is polar?",
        options: [
          {
            text: "Energy is needed to break water's hydrogen bonds, and the new halide–water attractions are too weak to pay it back",
            correct: true,
            feedback: "Yes. Haloalkanes can't form hydrogen bonds with water, so they dissolve only slightly.",
          },
          { text: "It is non-polar", feedback: "C–Br is polar, but that's not enough to dissolve in water." },
          { text: "It reacts with water at once", feedback: "It's very slowly hydrolysed; insolubility is about intermolecular forces." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Haloalkanes are only very slightly soluble in water but dissolve well in **organic solvents**, where the new attractions are similar in strength to those broken.",
        "Bromo, iodo and polychloro derivatives are **denser than water**, and density increases with the number of carbon and halogen atoms and with the atomic mass of the halogen: $\\ce{CH2Cl2}$ 1.336, $\\ce{CHCl3}$ 1.489, $\\ce{CCl4}$ 1.595 g mL⁻¹.",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues: \"p-Dichlorobenzene melts highest because it has the strongest dipole.\""],
      question: {
        kind: "mcq",
        id: "halo-physical.para",
        question: "What's the real reason?",
        options: [
          {
            text: "It is symmetrical and fits into the crystal lattice better; its dipole is actually zero",
            correct: true,
            feedback: "Yes. The two C–Cl dipoles point in opposite directions and cancel.",
          },
          { text: "It has the strongest hydrogen bonds", feedback: "No O–H or N–H, so no hydrogen bonding." },
          { text: "It has the largest molar mass", feedback: "All three isomers have the same molar mass." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in order of increasing boiling point: (a) bromomethane, bromoform (CHBr₃), chloromethane, dibromomethane; (b) 1-chloropropane, isopropyl chloride, 1-chlorobutane.",
      steps: [
        "(a) More and heavier halogen atoms mean stronger van der Waals forces: chloromethane < bromomethane < dibromomethane < bromoform.",
        "(b) Bigger alkyl groups boil higher, and branching lowers boiling point.",
        "So isopropyl chloride (branched C₃) < 1-chloropropane < 1-chlorobutane.",
      ],
      answer: "(a) CH₃Cl < CH₃Br < CH₂Br₂ < CHBr₃; (b) (CH₃)₂CHCl < CH₃CH₂CH₂Cl < CH₃(CH₂)₃Cl.",
    },
    {
      type: "explain-it",
      id: "halo-physical.explain",
      prompt: "Explain why haloalkanes have higher boiling points than the corresponding alkanes, yet are only slightly soluble in water.",
      modelAnswer:
        "Haloalkanes have a polar C–X bond and a larger, more polarisable halogen atom, so the dipole–dipole and van der Waals attractions between their molecules are stronger than in the parent alkanes; more energy is needed to separate the molecules, so they boil at higher temperatures. They are only slightly soluble in water because, to dissolve, they must break the strong hydrogen bonds between water molecules. Haloalkanes cannot form hydrogen bonds with water, so the energy released by the new attractions between haloalkane and water molecules is much less than the energy needed, and little dissolves.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "halo-physical.exam-branch",
          question: "Which has the lowest boiling point: 1-bromobutane, 2-bromobutane or 2-bromo-2-methylpropane?",
          modelAnswer: "2-Bromo-2-methylpropane, the most branched isomer.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "halo-physical.exam-ar",
          question:
            "**Assertion (A):** p-Dichlorobenzene has a higher melting point than its o- and m-isomers.\n**Reason (R):** p-Dichlorobenzene is more symmetrical and fits more closely in the crystal lattice.",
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
          id: "halo-physical.exam-density",
          question: "How does the density of chloromethanes change from CH₂Cl₂ to CCl₄? Explain.",
          modelAnswer: "Density increases from CH₂Cl₂ (1.336) to CHCl₃ (1.489) to CCl₄ (1.595 g mL⁻¹).\nEach replacement of H by the much heavier Cl raises the mass more than the volume.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "halo-physical.exam-order",
          question: "Which order of boiling points is correct?",
          options: [
            { text: "CH₃I > CH₃Br > CH₃Cl > CH₃F", correct: true, feedback: "Yes. Van der Waals forces increase with halogen size." },
            { text: "CH₃F > CH₃Cl > CH₃Br > CH₃I", feedback: "Reversed." },
            { text: "CH₃Cl > CH₃I > CH₃Br > CH₃F", feedback: "Iodides boil highest." },
            { text: "All equal", feedback: "They differ a lot." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Boiling points higher than parent alkanes (dipole–dipole and van der Waals forces).",
        "RI > RBr > RCl > RF; rises with alkyl size; falls with branching.",
        "Dihalobenzenes: similar boiling points; para isomer highest melting point (symmetry, packing).",
        "Slightly soluble in water (can't H-bond with water); soluble in organic solvents.",
        "Bromo, iodo and polychloro compounds are denser than water: CH₂Cl₂ 1.336 < CHCl₃ 1.489 < CCl₄ 1.595 g mL⁻¹.",
      ],
      mistakes: ["Haloalkanes don't hydrogen bond.", "Para isomer's high melting point is about packing, not dipole."],
      examTips: ["For boiling-point order: first molecular size, then branching."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "halo-physical.p-ar-density",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Bromoethane forms a lower layer when mixed with water.\n**Reason (R):** The boiling point of bromoethane is higher than that of ethane.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it sinks because it's denser than water and insoluble."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, but R isn't the reason."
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
      "id": "halo-physical.p-bp-isomers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The lowest boiling isomer of C₄H₉Br is",
      "options": [
        {
          "text": "2-bromobutane",
          "feedback": "Less branched than the tertiary isomer."
        },
        {
          "text": "1-bromo-2-methylpropane",
          "feedback": "Less branched near the halogen than the tertiary one."
        },
        {
          "text": "1-bromobutane",
          "feedback": "Straight chain: highest."
        },
        {
          "text": "2-bromo-2-methylpropane",
          "correct": true,
          "feedback": "Most branched, smallest surface area."
        }
      ]
    },
    {
      "id": "halo-physical.p-para-mp",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does p-dichlorobenzene have a higher melting point than o- and m-dichlorobenzene, although their boiling points are similar?",
      "modelAnswer": "Boiling points depend on intermolecular forces in the liquid, which are similar for the three isomers.\nThe para isomer is more symmetrical, so it fits better into the crystal lattice and more energy is needed to melt it."
    },
    {
      "id": "halo-physical.p-solubility",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why haloalkanes are only slightly soluble in water but dissolve readily in organic solvents.",
      "modelAnswer": "To dissolve in water, a haloalkane must break the hydrogen bonds between water molecules, which needs energy.\nHaloalkanes cannot form hydrogen bonds with water, so the energy released by the new attractions is too small and little dissolves.\nIn organic solvents, the new attractions between haloalkane and solvent are similar in strength to those broken, so they dissolve readily."
    },
    {
      "id": "halo-physical.p-ar-bp-alkane",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Haloalkanes have lower boiling points than the alkanes of similar molar mass.\n**Reason (R):** Intermolecular forces are stronger in haloalkanes than in the parent hydrocarbons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: haloalkanes boil higher."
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
          "feedback": "Correct. A is false; R is true and is why they boil higher."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
