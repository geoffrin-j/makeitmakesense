import type { Topic } from "../../schema";
import { ar } from "../shared";

export const valenceBond: Topic = {
  id: "valence-bond",
  title: "Valence bond theory: σ and π bonds",
  summary: "Why sharing electrons lowers the energy, and the two ways orbitals can overlap.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Lewis said a bond is a shared pair, but never explained **why** sharing makes atoms more stable.",
        "Bring two hydrogen atoms slowly towards each other and track the energy of the pair.",
      ],
      question: {
        kind: "mcq",
        id: "valence-bond.approach",
        question: "What happens to the energy as they come closer?",
        options: [
          { text: "It keeps rising", feedback: "At first, attraction wins and the energy falls. It rises only when they get too close." },
          {
            text: "It falls to a minimum, then rises sharply if they get too close",
            correct: true,
            feedback: "Yes. The bottom of that dip is the bond.",
          },
          { text: "It falls forever", feedback: "If it did, the nuclei would merge. Very close up, the two nuclei repel strongly." },
        ],
      },
    },
    {
      type: "visual",
      visual: "h2-curve",
      caption:
        "As the atoms approach, each nucleus attracts the other atom's electron and the energy drops. At 74 pm it reaches a minimum, 435.8 kJ mol⁻¹ below the separate atoms. Closer still, the nuclei repel.",
    },
    {
      type: "chat",
      messages: [
        "This picture is **valence bond theory**, from Heitler and London (1927), developed by Pauling.",
        "At the minimum, the two 1s orbitals overlap and the shared electron pair (opposite spins) sits between the nuclei, attracting both.",
      ],
    },
    {
      type: "name-it",
      term: "Orbital overlap concept",
      statement:
        "A covalent bond forms when half-filled valence orbitals of two atoms partially overlap, and the two electrons pair up with opposite spins. The greater the overlap, the stronger the bond.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "valence-bond.hcl-overlap",
        question: "In HCl, which orbitals overlap to form the bond? (H: 1s¹; Cl: … 3s² 3p⁵)",
        options: [
          { text: "H 1s with a half-filled Cl 3p, head-on: an s–p σ bond", correct: true, feedback: "Yes. Chlorine's one half-filled 3p orbital overlaps end-on with hydrogen's 1s." },
          { text: "H 1s with Cl 3s", feedback: "Chlorine's 3s orbital is full (3s²). Only a half-filled orbital can pair up: one of the 3p orbitals." },
          { text: "Two p orbitals sideways: a π bond", feedback: "Hydrogen has no p electrons. Its 1s overlaps head-on with Cl's 3p, giving a σ bond." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Orbitals can overlap in two ways. **Head-on** (end to end) along the line joining the nuclei gives a **sigma (σ) bond**: s–s, s–p or p–p.",
        "**Sideways**, between two parallel p orbitals, gives a **pi (π) bond**, with electron density above and below the line joining the nuclei.",
        "A single bond is one σ. A double bond is one σ + one π. A triple bond is one σ + two π.",
      ],
    },
    {
      type: "predict",
      messages: ["Head-on overlap is more extensive than sideways overlap."],
      question: {
        kind: "mcq",
        id: "valence-bond.stronger",
        question: "Which is stronger?",
        options: [
          { text: "σ bond", correct: true, feedback: "Yes. Greater overlap, stronger bond." },
          { text: "π bond", feedback: "Sideways overlap is smaller, so π bonds are weaker." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Ethyne (acetylene, used in welding torches): $\\ce{H-C#C-H}$."],
      question: {
        kind: "mcq",
        id: "valence-bond.ethyne",
        question: "How many σ and π bonds does it have?",
        options: [
          { text: "3 σ and 2 π", correct: true, feedback: "Yes. Two C–H σ bonds, plus the triple bond's one σ and two π." },
          { text: "2 σ and 3 π", feedback: "A triple bond has only **one** σ. And the C–H bonds are σ too." },
          { text: "5 σ and 0 π", feedback: "Every multiple bond contains π bonds. The triple bond has two." },
          { text: "1 σ and 2 π", feedback: "Don't forget the two C–H bonds. They're σ bonds." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Count the σ and π bonds in acrylonitrile, $\\ce{CH2=CH-C#N}$.",
      steps: [
        "Every bond between two atoms contains exactly one σ bond. List them: 3 C–H, 1 C=C, 1 C–C, 1 C≡N. That's **6 σ**.",
        "Extra bonds are π: the C=C double bond adds 1 π; the C≡N triple bond adds 2 π. That's **3 π**.",
      ],
      answer: "6 σ bonds and 3 π bonds.",
    },
    {
      type: "explain-it",
      id: "valence-bond.explain-sigma-pi",
      prompt: "Explain the difference between a σ bond and a π bond, and why σ is stronger.",
      modelAnswer:
        "A σ bond forms by head-on (axial) overlap of orbitals along the internuclear axis, so the electron density lies between the nuclei. A π bond forms by sideways overlap of parallel p orbitals, with electron density above and below the axis. Head-on overlap is greater than sideways overlap, so σ bonds are stronger. A π bond only forms in addition to a σ bond.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "valence-bond.exam-ethene",
          question: "How many σ and π bonds are present in ethene, $\\ce{CH2=CH2}$?",
          modelAnswer: "5 σ bonds (four C–H and one C–C) and 1 π bond.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "valence-bond.exam-ar-sigma",
          question:
            "**Assertion (A):** A σ bond is stronger than a π bond.\n**Reason (R):** The extent of orbital overlap is greater in axial (head-on) overlap than in sideways overlap.",
          options: ar(0, [
            "Correct. More overlap gives a stronger bond.",
            "R is the reason for A.",
            "R is true: head-on overlap is more effective.",
            "A is true: σ bonds are stronger.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "valence-bond.exam-overlap",
          question: "What are positive, negative and zero overlap? Which leads to a bond?",
          modelAnswer:
            "Positive overlap: orbital lobes of the same phase (sign) overlap; this forms a bond. Negative overlap: lobes of opposite phase overlap; no bond (antibonding). Zero overlap: orbitals are oriented so they don't effectively overlap (e.g. perpendicular); no bond.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "valence-bond.exam-co2",
          question: "The number of σ and π bonds in $\\ce{CO2}$ ($\\ce{O=C=O}$) is:",
          options: [
            { text: "2 σ, 2 π", correct: true, feedback: "Yes. Each C=O double bond has one σ and one π." },
            { text: "2 σ, 0 π", feedback: "Each double bond includes a π bond." },
            { text: "4 σ, 0 π", feedback: "A double bond is one σ + one π, not two σ." },
            { text: "1 σ, 3 π", feedback: "There are two C=O bonds, each with one σ." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Orbital overlap",
          meaning: "Partial merging of half-filled valence orbitals of two atoms; the electrons pair with opposite spins to form a covalent bond.",
        },
        { term: "Sigma (σ) bond", meaning: "Bond formed by head-on (axial) overlap of orbitals along the internuclear axis." },
        { term: "Pi (π) bond", meaning: "Bond formed by sideways overlap of parallel p orbitals, perpendicular to the internuclear axis." },
      ],
      points: [
        "$\\ce{H2}$: energy minimum at 74 pm; 435.8 kJ mol⁻¹ released on bond formation.",
        "Greater overlap → stronger bond. σ is stronger than π.",
        "Single: 1σ. Double: 1σ + 1π. Triple: 1σ + 2π.",
        "σ overlaps: s–s, s–p, p–p (axial). π: p–p (sideways) only.",
        "Positive overlap (same phase) forms a bond; negative and zero overlap don't.",
        "VB theory: Heitler and London (1927), extended by Pauling.",
      ],
      mistakes: [
        "Don't say π bonds can form without a σ bond.",
        "Don't forget s–s overlap gives only σ bonds.",
      ],
      examTips: [
        "Counting σ and π bonds: every bond has one σ; extra bonds in a multiple bond are π.",
        "Don't forget C–H bonds when counting σ bonds.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "valence-bond.p-overlaps",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the overlaps that form σ and π bonds, and give one example of a σ bond formed by s–s, s–p and p–p overlap.",
      "modelAnswer": "A σ bond is formed by head-on (axial) overlap of orbitals along the line joining the nuclei; a π bond is formed by sideways overlap of parallel p orbitals.\nExamples of σ bonds: s–s overlap in $\\ce{H2}$, s–p overlap in $\\ce{HCl}$, and p–p (head-on) overlap in $\\ce{Cl2}$.\nA π bond is formed only after a σ bond already joins the atoms, as in the double bond of $\\ce{O2}$."
    },
    {
      "id": "valence-bond.p-ar-rotation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Free rotation is possible about a C–C single bond but not about a C=C double bond.\n**Reason (R):** Rotation about C=C would destroy the sideways overlap that forms the π bond.",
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
