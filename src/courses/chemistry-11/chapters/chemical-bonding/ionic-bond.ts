import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ionicBond: Topic = {
  id: "ionic-bond",
  title: "Ionic bond and lattice enthalpy",
  summary: "Making Na⁺ and Cl⁻ actually costs energy. So why does salt form so readily?",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Removing sodium's outer electron costs 495.8 kJ mol⁻¹. Chlorine gaining an electron releases 348.7 kJ mol⁻¹.",
        "So making $\\ce{Na+(g)}$ and $\\ce{Cl-(g)}$ from the atoms costs $495.8 - 348.7 = 147.1$ kJ mol⁻¹ overall.",
      ],
      question: {
        kind: "mcq",
        id: "ionic-bond.why-form",
        question: "So why does sodium chloride form at all?",
        options: [
          {
            text: "Packing the ions into a crystal releases a lot of energy",
            correct: true,
            feedback: "Yes. When the ions arrange into a crystal lattice, far more energy is released than the 147 kJ spent.",
          },
          { text: "Because sodium needs an octet", feedback: "The octet explains which ions form, but not why the energy works out. Making the ions alone costs energy." },
          { text: "Endothermic reactions happen easily", feedback: "Something has to pay back the 147 kJ. That's the energy released when the ions pack together." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **ionic (electrovalent) bond** forms when a metal atom transfers electrons to a non-metal atom, and the oppositely charged ions attract.",
        "In a solid like NaCl there are no separate \"molecules\". Each ion is surrounded by ions of the opposite charge in a regular 3D arrangement: a **crystal lattice**.",
      ],
    },
    {
      type: "name-it",
      intro: "Three things make ionic bonding easy.",
      term: "Ionic bond formation",
      statement:
        "Ionic bonds form most easily when the metal has a **low ionisation enthalpy**, the non-metal has a **highly negative electron gain enthalpy**, and the compound has a **high lattice enthalpy**.",
    },
    {
      type: "predict",
      messages: ["Use those factors."],
      question: {
        kind: "mcq",
        id: "ionic-bond.which-pair",
        question: "Which pair of elements is most likely to form an ionic compound?",
        options: [
          { text: "K and F", correct: true, feedback: "Yes. Potassium loses an electron easily and fluorine gains one eagerly." },
          { text: "C and H", feedback: "Both are non-metals with similar electronegativity. They share electrons." },
          { text: "N and O", feedback: "Two non-metals: they form covalent bonds." },
          { text: "Cl and Cl", feedback: "Identical atoms can't transfer electrons to each other. They share." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A grain of salt contains about $10^{18}$ sodium ions and the same number of chloride ions."],
      question: {
        kind: "mcq",
        id: "ionic-bond.molecules",
        question: "How many NaCl molecules does it contain?",
        options: [
          {
            text: "About $10^{18}$",
            feedback: "That treats each Na–Cl pair as a separate molecule. In the lattice, each ion is attracted equally by all its neighbours.",
          },
          {
            text: "None: it's a lattice of ions, and NaCl just gives the 1 : 1 ratio",
            correct: true,
            feedback: "Yes. NaCl is a formula unit, not a molecule.",
          },
          { text: "Just one giant molecule", feedback: "Close in spirit, but ionic solids are described as lattices of ions, not molecules." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The energy that holds the lattice together is measured by the **lattice enthalpy**: the energy needed to separate one mole of the solid into gaseous ions. For NaCl it's +788 kJ mol⁻¹.",
        "Smaller ions and higher charges pull harder, so lattice enthalpy rises. MgO ($\\ce{Mg^2+}$, $\\ce{O^2-}$) has a far higher lattice enthalpy than NaCl.",
        "You calculated it with the Born–Haber cycle in Thermodynamics.",
      ],
    },
    {
      type: "worked",
      problem: "Using the values in this topic, find the overall energy change for $\\ce{Na(g) + Cl(g) -> NaCl(s)}$.",
      steps: [
        "Make the ions: ionise Na, +495.8 kJ mol⁻¹; add an electron to Cl, −348.7 kJ mol⁻¹. Net so far: +147.1 kJ mol⁻¹.",
        "Pack the gaseous ions into the solid: this releases the lattice enthalpy, −788 kJ mol⁻¹.",
        "Total = +147.1 − 788 = −640.9 kJ mol⁻¹.",
      ],
      answer: "About −641 kJ mol⁻¹: strongly exothermic. The lattice energy, not the electron transfer, is what makes NaCl stable.",
    },
    {
      type: "explain-it",
      id: "ionic-bond.explain-energy",
      prompt: "Forming Na⁺ and Cl⁻ ions from atoms is endothermic. Explain why NaCl is still stable.",
      modelAnswer:
        "Converting Na and Cl atoms into gaseous ions needs about 147 kJ mol⁻¹ overall (ionisation enthalpy of Na minus the energy released by Cl gaining an electron). But when the ions pack into a crystal lattice, a much larger amount of energy is released (the lattice enthalpy is 788 kJ mol⁻¹). This more than makes up for the energy spent, so solid NaCl is much lower in energy and stable.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ionic-bond.exam-factors",
          question: "List the three factors that favour the formation of an ionic bond.",
          modelAnswer:
            "Low ionisation enthalpy of the metal, highly negative electron gain enthalpy of the non-metal, and high lattice enthalpy of the compound.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ionic-bond.exam-ar-lattice",
          question:
            "**Assertion (A):** Formation of $\\ce{Na+(g)}$ and $\\ce{Cl-(g)}$ from gaseous atoms is endothermic, yet NaCl(s) is stable.\n**Reason (R):** The large amount of energy released on forming the crystal lattice outweighs the energy needed to form the ions.",
          options: ar(0, [
            "Correct. Lattice enthalpy is what makes ionic solids stable.",
            "R is exactly the explanation of A.",
            "R is true: 788 kJ mol⁻¹ released versus 147 kJ mol⁻¹ spent.",
            "A is true: $495.8 - 348.7 = +147.1$ kJ mol⁻¹.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ionic-bond.exam-ions",
          question: "Write the electron configurations of $\\ce{Na+}$ and $\\ce{Cl-}$, and name the noble gas each matches.",
          modelAnswer: "$\\ce{Na+}$: 1s² 2s² 2p⁶, same as neon. $\\ce{Cl-}$: 1s² 2s² 2p⁶ 3s² 3p⁶, same as argon.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ionic-bond.exam-highest",
          question: "Which compound has the highest lattice enthalpy?",
          options: [
            { text: "NaCl", feedback: "Both ions have charge 1. Look for higher charges." },
            { text: "KCl", feedback: "$\\ce{K+}$ is bigger than $\\ce{Na+}$, so KCl is even lower than NaCl." },
            { text: "MgO", correct: true, feedback: "Yes. 2+ and 2− charges on small ions give a very strong lattice." },
            { text: "NaF", feedback: "Small ions, but only single charges. MgO's doubled charges win." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ionic (electrovalent) bond", meaning: "The electrostatic attraction between oppositely charged ions formed by transfer of electrons." },
        { term: "Lattice enthalpy", meaning: "The energy required to completely separate one mole of a solid ionic compound into gaseous ions." },
        { term: "Electrovalency", meaning: "The number of unit charges on an ion (Na⁺: 1, Mg²⁺: 2, O²⁻: 2)." },
      ],
      points: [
        "Favoured by: low ionisation enthalpy (metal), negative electron gain enthalpy (non-metal), high lattice enthalpy.",
        "Na → Na⁺ costs 495.8; Cl → Cl⁻ releases 348.7; net +147.1 kJ mol⁻¹, repaid by lattice enthalpy (788 kJ mol⁻¹).",
        "Ionic solids are lattices; the formula (NaCl) shows the ratio of ions, not a molecule.",
        "Higher charge and smaller ions → higher lattice enthalpy (MgO ≫ NaCl).",
      ],
      mistakes: [
        "Don't say ionic bonds form because atoms 'want' noble-gas configuration; lattice enthalpy makes it favourable.",
        "Don't call NaCl a molecule.",
      ],
      examTips: [
        "In 'why is NaCl stable' answers, mention lattice enthalpy explicitly.",
        "Write ion configurations and name the noble gas they match.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ionic-bond.p-ar-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Sodium chloride has a high melting point.\n**Reason (R):** Sodium chloride dissolves readily in water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A: the high melting point comes from the strong forces between ions."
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
      "id": "ionic-bond.p-factors",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the factors that favour the formation of an ionic bond.",
      "modelAnswer": "The metal should have a low ionisation enthalpy, so it loses electrons easily, and the non-metal should have a strongly negative electron gain enthalpy.\nThe lattice enthalpy released when the ions come together should be large, which happens for small, highly charged ions."
    },
    {
      "id": "ionic-bond.p-case-lattice",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "When gaseous ions come together to form an ionic solid, energy is released. The lattice enthalpy is the energy needed to separate one mole of a solid ionic compound into gaseous ions. It is larger for small ions with high charges.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ionic-bond.p-case-lattice-1",
          "question": "Lattice enthalpy is the energy needed to",
          "options": [
            {
              "text": "dissolve the solid in water",
              "feedback": "That's enthalpy of solution."
            },
            {
              "text": "melt the solid",
              "feedback": "Melting doesn't separate ions fully."
            },
            {
              "text": "form the solid from its elements",
              "feedback": "That's enthalpy of formation."
            },
            {
              "text": "separate one mole of the solid into gaseous ions",
              "correct": true,
              "feedback": "That's the definition."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionic-bond.p-case-lattice-2",
          "question": "MgO has a much higher lattice enthalpy than NaCl because",
          "options": [
            {
              "text": "NaCl has higher charges",
              "feedback": "NaCl has 1+ and 1−."
            },
            {
              "text": "Mg is larger than Na",
              "feedback": "Mg²⁺ is smaller."
            },
            {
              "text": "its ions have charges of 2+ and 2−",
              "correct": true,
              "feedback": "Higher charges attract more strongly."
            },
            {
              "text": "MgO is covalent",
              "feedback": "It's ionic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionic-bond.p-case-lattice-3",
          "question": "Ionic compounds conduct electricity",
          "options": [
            {
              "text": "as solids",
              "feedback": "In a solid the ions are fixed."
            },
            {
              "text": "only as gases",
              "feedback": "When molten or in solution."
            },
            {
              "text": "when molten or dissolved in water",
              "correct": true,
              "feedback": "The ions are then free to move."
            },
            {
              "text": "never",
              "feedback": "They do when molten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ionic-bond.p-case-lattice-4",
          "question": "A large lattice enthalpy makes an ionic compound",
          "options": [
            {
              "text": "covalent",
              "feedback": "It's still ionic."
            },
            {
              "text": "a liquid",
              "feedback": "Lattice enthalpy doesn't make it a liquid."
            },
            {
              "text": "less stable",
              "feedback": "It's more stable."
            },
            {
              "text": "more stable",
              "correct": true,
              "feedback": "More energy is released forming it."
            }
          ]
        }
      ]
    },
    {
      "id": "ionic-bond.p-ionic-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Explain the formation of magnesium oxide from its elements in terms of electron transfer. (b) Which energy changes are involved, and which makes the process favourable? (c) State three properties of ionic compounds.",
      "modelAnswer": "(a) Magnesium ([Ne] $3s^2$) loses its two valence electrons to form $\\ce{Mg^2+}$, and oxygen ($1s^2\\,2s^2\\,2p^4$) gains them to form $\\ce{O^2-}$; both now have the neon configuration.\n(b) Energy is needed to remove the electrons from magnesium (ionisation enthalpy) and to add the second electron to oxygen.\nA very large amount of energy, the lattice enthalpy, is released when the ions come together in the crystal, and this makes the overall process favourable.\n(c) Ionic compounds are hard crystalline solids with high melting and boiling points.\nThey are often soluble in water, and they conduct electricity when molten or dissolved, but not as solids."
    },
    {
      "id": "ionic-bond.p-lattice-order",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Arrange NaF, NaCl and NaBr in order of decreasing lattice enthalpy, and explain. Why is the lattice enthalpy of MgO far larger than that of NaF?",
      "modelAnswer": "The order is NaF > NaCl > NaBr.\nThe cation is the same, but the anion gets larger from $\\ce{F-}$ to $\\ce{Br-}$, so the ions are farther apart and attract less strongly.\nMgO has ions with charges of 2+ and 2−, and the attraction depends on the product of the charges, so its lattice enthalpy is roughly four times larger."
    },
  ],
  // practice-bank:end
};
