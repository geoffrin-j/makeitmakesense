import type { Topic } from "../../schema";
import { ar } from "../shared";

export const structuralFormulas: Topic = {
  id: "structural-formulas",
  title: "Drawing organic molecules",
  summary: "C₂H₆O could be the alcohol in sanitisers or a gaseous ether. The molecular formula alone isn't enough.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "The formula $\\ce{C2H6O}$ fits two very different compounds: **ethanol**, a liquid in hand sanitisers, and **dimethyl ether**, a gas.",
      ],
      question: {
        kind: "mcq",
        id: "structural-formulas.c2h6o",
        question: "What distinguishes them?",
        options: [
          {
            text: "How the atoms are connected",
            correct: true,
            feedback: "Yes. Ethanol is $\\ce{CH3-CH2-OH}$; dimethyl ether is $\\ce{CH3-O-CH3}$. So we need structural formulas.",
          },
          { text: "The number of atoms", feedback: "They have exactly the same atoms: C₂H₆O. The arrangement differs." },
          { text: "Nothing: they're the same compound", feedback: "One's a liquid, the other a gas. They're different compounds." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Drawing every C–H bond in a big molecule gets slow and cluttered. So chemists use shortcuts, each hiding a little more detail.",
        "The trick is knowing what's hidden. In every shortcut, carbon still makes four bonds.",
      ],
    },
    {
      type: "name-it",
      term: "Ways of writing structures",
      statement:
        "**Complete (dash) formula:** every bond shown as a line. **Condensed formula:** bonds mostly omitted, identical groups combined, e.g. $\\ce{CH3CH2OH}$, $\\ce{(CH3)2CHCH3}$. **Bond-line formula:** a zig-zag where each line end and each corner is a carbon, hydrogens on carbon are not drawn, and other atoms (O, N, Cl…) are written in.",
    },
    {
      type: "predict",
      messages: ["A bond-line drawing shows a plain zig-zag with three line segments and no letters."],
      question: {
        kind: "mcq",
        id: "structural-formulas.zigzag",
        question: "Which compound is it?",
        options: [
          { text: "Butane, $\\ce{CH3CH2CH2CH3}$", correct: true, feedback: "Yes. Three segments have four ends and corners: four carbons." },
          { text: "Propane", feedback: "Count the ends and corners, not the lines: 3 segments → 4 carbons." },
          { text: "Pentane", feedback: "Pentane would need 4 segments (5 carbons)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To show 3D shape on paper, use **wedge-and-dash** formulas: a solid wedge is a bond pointing towards you, a dashed wedge points away, and a plain line lies in the plane of the paper.",
        "Physical models help too: ball-and-stick, framework and space-filling models.",
      ],
    },
    {
      type: "trap",
      messages: ["Cyclohexane is drawn in bond-line form as a plain hexagon."],
      question: {
        kind: "mcq",
        id: "structural-formulas.hexagon",
        question: "What is its molecular formula?",
        options: [
          { text: "$\\ce{C6H6}$", feedback: "That's benzene (hexagon with alternating double bonds). In cyclohexane each C has two H." },
          { text: "$\\ce{C6H12}$", correct: true, feedback: "Yes. Each corner carbon has 2 bonds in the ring, so it needs 2 H." },
          { text: "$\\ce{C6H14}$", feedback: "That's hexane, an open chain. A ring has two fewer H." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For 2-methylpropan-1-ol, written in condensed form as $\\ce{(CH3)2CHCH2OH}$, find the molecular formula and describe its bond-line formula.",
      steps: [
        "Expand the condensed formula: two $\\ce{CH3}$ groups on a CH, joined to $\\ce{CH2}$, then OH.",
        "Count: C = 2 + 1 + 1 = 4; H = 6 + 1 + 2 + 1 = 10; O = 1. Molecular formula $\\ce{C4H10O}$.",
        "Bond-line: a three-carbon zig-zag with a branch line at the second corner (the $\\ce{CH}$), and 'OH' written at the end of the chain.",
      ],
      answer: "$\\ce{C4H10O}$. In bond-line form only the O and its H are written; every carbon and C–H is implied.",
    },
    {
      type: "explain-it",
      id: "structural-formulas.explain-bondline",
      prompt: "How do you work out the number of hydrogens on each carbon in a bond-line formula?",
      modelAnswer:
        "Each line end or corner is a carbon atom, and carbon always forms four bonds. Count the bonds drawn to that carbon (a double bond counts as two); the remaining bonds, up to four, are bonds to hydrogen atoms that are not drawn.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "structural-formulas.exam-condensed",
          question: "Write the condensed formula of propan-1-ol.",
          modelAnswer: "$\\ce{CH3CH2CH2OH}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "structural-formulas.exam-ar-bondline",
          question:
            "**Assertion (A):** In bond-line formulas, carbon and hydrogen atoms are not written explicitly.\n**Reason (R):** Each line end and corner represents a carbon, and hydrogens are implied by carbon's tetravalence.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "structural-formulas.exam-expand",
          question: "Expand $\\ce{(CH3)2CHCH2OH}$ into a full structural description and give its molecular formula.",
          modelAnswer:
            "A CH carbon carries two CH₃ groups and is joined to a CH₂ group bearing –OH: CH₃–CH(CH₃)–CH₂–OH. Molecular formula C₄H₁₀O.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "structural-formulas.exam-wedge",
          question: "In a wedge-and-dash formula, a solid wedge represents a bond that:",
          options: [
            { text: "Points towards the viewer", correct: true, feedback: "Yes. A dashed wedge points away." },
            { text: "Points away from the viewer", feedback: "That's the dashed wedge." },
            { text: "Lies in the plane of the paper", feedback: "That's a plain line." },
            { text: "Is a double bond", feedback: "Wedges show direction in space, not bond order." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Complete structural formula", meaning: "Shows every bond as a dash." },
        { term: "Condensed formula", meaning: "Omits some or all bonds; repeated groups combined with subscripts, e.g. (CH₃)₂CH–." },
        { term: "Bond-line formula", meaning: "Zig-zag lines; each end/corner = C; H on C not drawn; heteroatoms shown." },
        { term: "Wedge-and-dash", meaning: "3D representation: wedge towards viewer, dash away, plain line in plane." },
      ],
      points: [
        "Ethanol CH₃CH₂OH vs dimethyl ether CH₃OCH₃: same formula C₂H₆O.",
        "Hexagon = cyclohexane C₆H₁₂; hexagon with alternate double bonds = benzene C₆H₆.",
        "Molecular models: ball-and-stick, framework, space-filling.",
      ],
      mistakes: [
        "Don't forget the hydrogens at each corner of a bond-line structure.",
        "Don't draw H atoms on heteroatoms carelessly; show –OH, –NH₂.",
      ],
      examTips: [
        "When converting bond-line to molecular formula, count C at every corner and end.",
        "Always show heteroatoms (O, N, halogens) and the H on them (–OH, –NH₂).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "structural-formulas.p-bond-line",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A bond-line formula shows a zig-zag of four carbons with an OH group on the second carbon. Write its condensed formula and its molecular formula.",
      "modelAnswer": "Each corner and end of the zig-zag is a carbon, so the condensed formula is $\\ce{CH3CH(OH)CH2CH3}$ (butan-2-ol).\nCounting the atoms gives the molecular formula $\\ce{C4H10O}$."
    },
    {
      "id": "structural-formulas.p-sigma-pi",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The numbers of σ and π bonds in acrylonitrile, $\\ce{CH2=CH-C#N}$, are",
      "options": [
        {
          "text": "6 σ and 3 π",
          "correct": true,
          "feedback": "3 C–H, C=C, C–C, C≡N σ; 1 + 2 π."
        },
        {
          "text": "6 σ and 2 π",
          "feedback": "The triple bond has two π."
        },
        {
          "text": "9 σ and 0 π",
          "feedback": "Multiple bonds contain π bonds."
        },
        {
          "text": "5 σ and 3 π",
          "feedback": "Count the C–C single bond."
        }
      ]
    },
  ],
  // practice-bank:end
};
