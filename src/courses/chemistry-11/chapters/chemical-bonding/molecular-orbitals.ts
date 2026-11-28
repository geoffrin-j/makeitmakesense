import type { Topic } from "../../schema";
import { ar } from "../shared";

export const molecularOrbitals: Topic = {
  id: "molecular-orbitals",
  title: "Molecular orbital theory",
  summary: "Liquid oxygen sticks to a magnet. Lewis structures can't explain it; molecular orbitals can.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "The Lewis structure of oxygen is $\\ce{O=O}$, with every electron neatly paired.",
        "Paired electrons don't respond to a magnet. Now pour liquid oxygen between the poles of a strong magnet.",
      ],
      question: {
        kind: "mcq",
        id: "molecular-orbitals.magnet",
        question: "What happens?",
        options: [
          { text: "It falls straight through", feedback: "That's what the Lewis structure predicts. The experiment disagrees." },
          {
            text: "It sticks between the poles",
            correct: true,
            feedback: "Yes. Oxygen is **paramagnetic**: it must have unpaired electrons. We need a better theory.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Molecular orbital theory** (Hund and Mulliken, 1932) treats the molecule as a whole. Electrons don't belong to one atom; they occupy **molecular orbitals** spread over the whole molecule.",
        "Molecular orbitals form by combining atomic orbitals, the **linear combination of atomic orbitals (LCAO)**.",
      ],
    },
    {
      type: "predict",
      messages: ["Combine one 1s orbital from each of two hydrogen atoms."],
      question: {
        kind: "mcq",
        id: "molecular-orbitals.count",
        question: "How many molecular orbitals do you get?",
        options: [
          { text: "1", feedback: "Orbitals are conserved in number: two atomic orbitals give two molecular orbitals." },
          { text: "2", correct: true, feedback: "Yes. One bonding and one antibonding molecular orbital." },
          { text: "4", feedback: "The number of molecular orbitals equals the number of atomic orbitals combined: 2." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Bonding and antibonding orbitals",
      statement:
        "Adding the wave functions ($\\psi_A + \\psi_B$) gives a **bonding MO**: electron density builds up between the nuclei, and its energy is lower than the atomic orbitals. Subtracting them ($\\psi_A - \\psi_B$) gives an **antibonding MO** (marked *): a node between the nuclei, and higher energy.",
      formula: "\\sigma = \\psi_A + \\psi_B, \\qquad \\sigma^* = \\psi_A - \\psi_B",
    },
    {
      type: "trap",
      messages: ["Electrons fill molecular orbitals just like atomic ones: lowest energy first, two per orbital, Hund's rule for equal-energy orbitals."],
      question: {
        kind: "mcq",
        id: "molecular-orbitals.antibonding",
        question: "Electrons in an antibonding orbital:",
        options: [
          { text: "Help hold the atoms together, but less strongly", feedback: "They actually work **against** bonding, cancelling the effect of bonding electrons." },
          { text: "Destabilise the molecule", correct: true, feedback: "Yes. Antibonding electrons raise the energy and weaken the bond." },
          { text: "Have no effect", feedback: "They do matter: each one cancels part of a bonding electron's effect." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Atomic orbitals combine well only if they have (1) **comparable energies**, (2) the **same symmetry** about the molecular axis, and (3) **maximum overlap**. So 1s pairs with 1s, never with 2s.",
        "**σ orbitals** are symmetrical around the axis joining the nuclei. **π orbitals** come from sideways p overlap: lobes above and below the axis.",
        "Energy order for $\\ce{O2}$, $\\ce{F2}$: σ1s < σ*1s < σ2s < σ*2s < σ2pz < (π2px = π2py) < (π*2px = π*2py) < σ*2pz. Up to $\\ce{N2}$, the π2p pair drops below σ2pz.",
      ],
    },
    {
      type: "explain-it",
      id: "molecular-orbitals.explain-bonding",
      prompt: "Explain the difference between a bonding and an antibonding molecular orbital.",
      modelAnswer:
        "A bonding MO forms by adding atomic wave functions (constructive interference). Electron density increases between the nuclei, so it is lower in energy than the original atomic orbitals and stabilises the molecule. An antibonding MO forms by subtracting them (destructive interference). It has a node between the nuclei, is higher in energy, and electrons in it destabilise the molecule.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "molecular-orbitals.exam-conditions",
          question: "State the conditions for the combination of atomic orbitals to form molecular orbitals.",
          modelAnswer:
            "The atomic orbitals must have comparable energies, the same symmetry about the molecular axis, and must overlap to the maximum extent.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "molecular-orbitals.exam-ar-energy",
          question:
            "**Assertion (A):** The 1s orbital of one atom does not combine with the 2s orbital of another atom.\n**Reason (R):** Only atomic orbitals of comparable energies combine to form molecular orbitals.",
          options: ar(0, [
            "Correct. 1s and 2s differ too much in energy.",
            "R is the reason for A.",
            "R is true: it's one of the three conditions.",
            "A is true: 1s combines with 1s, 2s with 2s.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "molecular-orbitals.exam-differences",
          question: "Give two differences between σ and π molecular orbitals.",
          modelAnswer:
            "(1) σ MOs are symmetrical around the internuclear axis; π MOs are not (they have lobes above and below it, with a nodal plane along the axis).\n(2) σ MOs come from head-on overlap (s–s, s–p, or pz–pz); π MOs come from sideways overlap of px or py orbitals.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "molecular-orbitals.exam-symmetry",
          question: "Taking $z$ as the internuclear axis, which pair of atomic orbitals **cannot** combine to form a molecular orbital?",
          options: [
            { text: "2pz and 2pz", feedback: "These combine head-on to form σ2pz and σ*2pz." },
            { text: "2px and 2px", feedback: "These combine sideways to form π2px and π*2px." },
            { text: "2pz and 2px", correct: true, feedback: "Yes. They have different symmetry about the z-axis, so their overlap is zero." },
            { text: "2py and 2py", feedback: "These combine sideways to form π2py and π*2py." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Molecular orbital", meaning: "An orbital spread over the whole molecule, formed by combining atomic orbitals (LCAO)." },
        { term: "Bonding MO", meaning: "Formed by addition of atomic wave functions; lower energy than the atomic orbitals; stabilises the molecule." },
        { term: "Antibonding MO", meaning: "Formed by subtraction of atomic wave functions; has a node between nuclei; higher energy; destabilises the molecule." },
      ],
      formulas: [
        { tex: "\\sigma = \\psi_A + \\psi_B, \\qquad \\sigma^* = \\psi_A - \\psi_B", note: "Linear combination of atomic orbitals (LCAO)." },
      ],
      points: [
        "Number of MOs formed = number of atomic orbitals combined.",
        "Conditions: comparable energy, same symmetry, maximum overlap.",
        "MOs fill by the Aufbau principle, Pauli exclusion principle and Hund's rule.",
        "Order for $\\ce{O2}$, $\\ce{F2}$: σ1s < σ*1s < σ2s < σ*2s < σ2pz < π2px = π2py < π*2px = π*2py < σ*2pz.",
        "For $\\ce{B2}$, $\\ce{C2}$, $\\ce{N2}$: π2px = π2py come **before** σ2pz.",
        "MO theory: Hund and Mulliken (1932).",
      ],
      mistakes: [
        "Don't forget antibonding orbitals raise energy.",
        "Don't count AO and MO numbers differently: n AOs give n MOs.",
      ],
      examTips: [
        "Learn both energy orders; questions often ask which molecules use which.",
        "Antibonding orbitals are written with a star (σ*, π*).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "molecular-orbitals.p-lcao",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is the LCAO principle? (b) Distinguish between bonding and antibonding molecular orbitals. (c) State the conditions for atomic orbitals to combine. (d) Write the formula for bond order and say what it shows.",
      "modelAnswer": "(a) Molecular orbitals are formed by the linear combination (adding and subtracting) of atomic orbitals of the bonded atoms.\n(b) A bonding molecular orbital comes from addition; it has lower energy and electron density between the nuclei, which holds them together.\nAn antibonding orbital comes from subtraction; it has higher energy and a node between the nuclei, which pushes them apart.\n(c) The atomic orbitals must have similar energy, the same symmetry about the bond axis, and must overlap well.\n(d) Bond order is $\\tfrac12(N_b - N_a)$; a positive bond order means the molecule exists, and a higher bond order means a stronger, shorter bond."
    },
    {
      "id": "molecular-orbitals.p-ar-he2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The $\\ce{He2}$ molecule does not exist.\n**Reason (R):** The bond order of $\\ce{He2}$ is zero.",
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
      "id": "molecular-orbitals.p-li2-b2-c2",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the bond orders and magnetic behaviour of $\\ce{Li2}$, $\\ce{B2}$ and $\\ce{C2}$ using molecular orbital theory.",
      "modelAnswer": "$\\ce{Li2}$ (6 electrons): σ1s² σ*1s² σ2s², so the bond order is $\\tfrac12(4 - 2) = 1$, with all electrons paired: diamagnetic.\n$\\ce{B2}$ (10 electrons): the last two go singly into π2pₓ and π2p_y, giving a bond order of 1 and two unpaired electrons: paramagnetic.\n$\\ce{C2}$ (12 electrons): the π2p orbitals are fully paired, giving a bond order of 2 and no unpaired electrons: diamagnetic."
    },
    {
      "id": "molecular-orbitals.p-case-h2-he2",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For the first-period species, electrons fill σ1s (bonding) and then σ*1s (antibonding). Bond order = ½(bonding − antibonding electrons); a species with bond order above zero can exist.",
      "parts": [
        {
          "kind": "mcq",
          "id": "molecular-orbitals.p-case-h2-he2-1",
          "question": "The bond order of $\\ce{H2+}$ is",
          "options": [
            {
              "text": "1",
              "feedback": "That's H₂."
            },
            {
              "text": "1.5",
              "feedback": "Only one electron."
            },
            {
              "text": "0",
              "feedback": "It has one bonding electron."
            },
            {
              "text": "0.5",
              "correct": true,
              "feedback": "One bonding electron."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "molecular-orbitals.p-case-h2-he2-2",
          "question": "The bond order of $\\ce{He2+}$ is",
          "options": [
            {
              "text": "1.5",
              "feedback": "(2 − 1)/2."
            },
            {
              "text": "0",
              "feedback": "That's He₂."
            },
            {
              "text": "1",
              "feedback": "One antibonding electron cancels half."
            },
            {
              "text": "0.5",
              "correct": true,
              "feedback": "Two bonding, one antibonding."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "molecular-orbitals.p-case-h2-he2-3",
          "question": "Which of these cannot exist?",
          "options": [
            {
              "text": "$\\ce{He2+}$",
              "feedback": "Bond order 0.5."
            },
            {
              "text": "$\\ce{H2+}$",
              "feedback": "Bond order 0.5."
            },
            {
              "text": "$\\ce{H2}$",
              "feedback": "Bond order 1."
            },
            {
              "text": "$\\ce{He2}$",
              "correct": true,
              "feedback": "Bond order 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "molecular-orbitals.p-case-h2-he2-4",
          "question": "Of $\\ce{H2}$, $\\ce{H2+}$ and $\\ce{He2+}$, the most stable is",
          "options": [
            {
              "text": "$\\ce{He2+}$",
              "feedback": "Bond order only 0.5."
            },
            {
              "text": "all equal",
              "feedback": "H₂ has the highest bond order."
            },
            {
              "text": "$\\ce{H2+}$",
              "feedback": "Bond order only 0.5."
            },
            {
              "text": "$\\ce{H2}$",
              "correct": true,
              "feedback": "It has the highest bond order, 1."
            }
          ]
        }
      ]
    },
    {
      "id": "molecular-orbitals.p-f2-mo",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Write the molecular orbital configuration of $\\ce{F2}$ (for $\\ce{O2}$ and $\\ce{F2}$, σ2p_z lies below the π2p orbitals). (b) Find its bond order and magnetic behaviour. (c) Find the bond order of $\\ce{F2+}$ and say whether its bond is stronger or weaker than in $\\ce{F2}$. (d) Why does $\\ce{F2}$ have a low bond enthalpy?",
      "modelAnswer": "(a) $\\ce{F2}$ (18 electrons): σ1s² σ*1s² σ2s² σ*2s² σ2p_z² (π2pₓ² = π2p_y²) (π*2pₓ² = π*2p_y²).\n(b) There are 10 bonding and 8 antibonding electrons, so the bond order is $\\tfrac12(10 - 8) = 1$.\nAll the electrons are paired, so $\\ce{F2}$ is diamagnetic.\n(c) $\\ce{F2+}$ loses an antibonding π* electron, so its bond order rises to 1.5 and its bond is stronger than in $\\ce{F2}$.\n(d) The F–F bond is only a single bond, and the lone pairs on the two small fluorine atoms repel each other strongly, weakening it."
    },
  ],
  // practice-bank:end
};
