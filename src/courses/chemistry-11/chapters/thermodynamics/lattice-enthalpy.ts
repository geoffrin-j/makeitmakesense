import type { Topic } from "../../schema";
import { ar } from "../shared";

export const latticeEnthalpy: Topic = {
  id: "lattice-enthalpy",
  title: "Lattice enthalpy and Born–Haber cycle",
  summary: "Salt melts at 801 °C, sugar at about 186 °C. The difference is the energy locked in an ionic lattice.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Heat sugar in a pan and it melts quickly. Common salt won't melt until about 801 °C, far hotter than your stove.",
      ],
      question: {
        kind: "mcq",
        id: "lattice-enthalpy.salt",
        question: "What holds the particles in solid NaCl together so strongly?",
        options: [
          {
            text: "Covalent bonds between Na and Cl atoms",
            feedback: "NaCl is ionic. It's made of $\\ce{Na+}$ and $\\ce{Cl-}$ ions, not shared electron pairs.",
          },
          {
            text: "Attraction between oppositely charged ions packed in a lattice",
            correct: true,
            feedback: "Yes. Every ion is surrounded by ions of the opposite charge, all attracting each other.",
          },
          { text: "Hydrogen bonds", feedback: "There's no hydrogen in NaCl. The strong forces are between ions." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The energy needed to pull an ionic lattice completely apart has a name.",
      term: "Lattice enthalpy",
      statement:
        "The lattice enthalpy of an ionic compound is the enthalpy change when one mole of the solid compound dissociates into its ions in the gaseous state.",
      formula: "\\ce{NaCl(s) -> Na+(g) + Cl-(g)};\\quad \\Delta_{lattice}H^\\ominus = +788\\ \\text{kJ mol}^{-1}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lattice-enthalpy.mgo",
        question: "Which has the larger lattice enthalpy, NaCl or MgO?",
        options: [
          { text: "MgO", correct: true, feedback: "Yes. Its ions carry charges of 2+ and 2− and are smaller, so they attract far more strongly (about 3850 kJ mol⁻¹ vs 788)." },
          { text: "NaCl", feedback: "NaCl's ions are only 1+ and 1−. MgO's 2+ and 2− ions, also smaller, attract much more strongly." },
          { text: "About the same", feedback: "Doubling both charges roughly quadruples the attraction. MgO's lattice enthalpy is about five times NaCl's." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Nobody can measure this directly: you can't simply pull a crystal apart into gaseous ions in a calorimeter.",
        "So we use Hess's law. Build the solid from its elements by two different routes. Both routes must have the same total $\\Delta H$.",
        "This energy diagram is called a **Born–Haber cycle**.",
      ],
    },
    {
      type: "predict",
      messages: [
        "The long route: turn sodium metal into gaseous atoms, split $\\ce{Cl2}$ into atoms, remove an electron from Na, give it to Cl, then let the ions form the lattice.",
      ],
      question: {
        kind: "mcq",
        id: "lattice-enthalpy.exo-step",
        question: "Before the lattice forms, which step releases energy?",
        options: [
          { text: "Sublimation of sodium", feedback: "Turning a solid into a gas always needs energy." },
          { text: "Ionisation of sodium", feedback: "Pulling an electron off an atom always needs energy." },
          {
            text: "Chlorine gaining an electron",
            correct: true,
            feedback: "Yes. Chlorine's electron gain enthalpy is −348.6 kJ mol⁻¹.",
          },
          { text: "Breaking the Cl–Cl bond", feedback: "Bond breaking is always endothermic." },
        ],
      },
    },
    {
      type: "visual",
      visual: "born-haber",
      caption:
        "Going up the left: sublimation (+108.4), half a Cl–Cl bond (+121), ionisation (+496). Then electron gain (−348.6) and forming the lattice (−788). The direct route is ΔfH = −411.2 kJ mol⁻¹.",
    },
    {
      type: "trap",
      messages: [
        "Both routes give the same total, so:\n$\\Delta_f H = \\Delta_{sub}H + \\Delta_i H + \\tfrac{1}{2}\\Delta_{bond}H + \\Delta_{eg}H - \\Delta_{lattice}H$",
        "Rearrange and put in the numbers: $\\Delta_{lattice}H = 108.4 + 496 + 121 + (-348.6) - (-411.2)$.",
      ],
      question: {
        kind: "mcq",
        id: "lattice-enthalpy.calc",
        question: "What is the lattice enthalpy of NaCl?",
        options: [
          {
            text: "+788 kJ mol⁻¹",
            correct: true,
            feedback: "Yes. Subtracting a negative $\\Delta_f H$ adds 411.2.",
          },
          {
            text: "−34.4 kJ mol⁻¹",
            feedback: "That's what you get by adding −411.2 instead of subtracting it. Watch the double negative.",
          },
          {
            text: "−788 kJ mol⁻¹",
            feedback: "−788 is the energy **released** when the lattice forms. Lattice enthalpy, as NCERT defines it, is for breaking the lattice, so it's positive.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Dissolving a salt is a tug-of-war. Breaking the lattice costs energy; water molecules surrounding each ion (hydration) releases energy.",
        "$\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H$. For most salts the lattice wins slightly, so dissolving is endothermic.",
        "That's how instant cold packs work: ammonium nitrate dissolving in water absorbs heat and the pack turns icy.",
      ],
    },
    {
      type: "worked",
      problem: "The lattice enthalpy of NaCl is +788 kJ mol⁻¹ and the hydration enthalpy of its ions is −784 kJ mol⁻¹. Find the enthalpy of solution and explain what you'd feel.",
      steps: [
        "$\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H$.",
        "= 788 + (−784) = +4 kJ mol⁻¹.",
        "Small and positive: dissolving salt absorbs a little heat.",
      ],
      answer: "$\\Delta_{sol}H$ = +4 kJ mol⁻¹. The water cools very slightly, too little to notice. Salt still dissolves because entropy increases.",
    },
    {
      type: "explain-it",
      id: "lattice-enthalpy.explain-coldpack",
      prompt: "Explain why an instant cold pack (ammonium nitrate and water) feels cold when activated.",
      modelAnswer:
        "When ammonium nitrate dissolves, energy is needed to break its ionic lattice, and energy is released when the ions are hydrated. For ammonium nitrate, more energy is needed than released, so ΔsolH is positive (endothermic). The pack absorbs that heat from its surroundings, including your hand, so it feels cold.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lattice-enthalpy.exam-define",
          question: "Define lattice enthalpy.",
          modelAnswer:
            "The enthalpy change when one mole of an ionic compound dissociates into its ions in the gaseous state.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lattice-enthalpy.exam-ar-indirect",
          question:
            "**Assertion (A):** Lattice enthalpy of an ionic compound cannot be measured directly.\n**Reason (R):** It is calculated using a Born–Haber cycle based on Hess's law.",
          options: ar(1, [
            "Both are true, but R describes **how** it's found, not **why** it can't be measured directly (gaseous ions can't be produced and measured in a calorimeter).",
            "Correct. Both statements are true, but R is the workaround, not the reason.",
            "R is true. The Born–Haber cycle is the standard method.",
            "A is true. That's exactly why the indirect method is needed.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "lattice-enthalpy.exam-solution",
          question:
            "For NaCl, $\\Delta_{lattice}H = +788$ kJ mol⁻¹ and $\\Delta_{hyd}H = -784$ kJ mol⁻¹. Find $\\Delta_{sol}H$ and say whether dissolving is endothermic or exothermic.",
          // REVIEW: hydration enthalpy of NaCl rounded to −784 kJ/mol to give the commonly quoted ΔsolH ≈ +4 kJ/mol.
          modelAnswer:
            "$\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H = 788 + (-784) = +4$ kJ mol⁻¹.\nPositive, so dissolving NaCl is slightly endothermic.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lattice-enthalpy.exam-kcl",
          // REVIEW: K and KCl data rounded from standard tables (ΔsubH K 89, ΔiH K 419, ΔfH KCl −436.7 kJ/mol).
          question:
            "For KCl (kJ mol⁻¹): $\\Delta_{sub}H$(K) = 89, $\\Delta_i H$(K) = 419, $\\tfrac{1}{2}\\Delta_{bond}H(\\ce{Cl2})$ = 121, $\\Delta_{eg}H$(Cl) = −348.6, $\\Delta_f H$(KCl) = −436.7. The lattice enthalpy of KCl is:",
          options: [
            { text: "+717.1 kJ mol⁻¹", correct: true, feedback: "Yes. $89 + 419 + 121 - 348.6 + 436.7 = 717.1$." },
            { text: "+280.4 kJ mol⁻¹", feedback: "You've left out $\\Delta_f H$. Subtract it: $-(-436.7) = +436.7$." },
            { text: "−156.3 kJ mol⁻¹", feedback: "That adds $\\Delta_f H$ instead of subtracting it." },
            { text: "−717.1 kJ mol⁻¹", feedback: "Right size, but lattice enthalpy (breaking the lattice) is positive." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Lattice enthalpy",
          meaning: "Enthalpy change when one mole of an ionic compound dissociates into its gaseous ions. Always positive.",
        },
        {
          term: "Born–Haber cycle",
          meaning: "An enthalpy cycle, based on Hess's law, used to calculate lattice enthalpy from measurable steps.",
        },
        {
          term: "Enthalpy of solution",
          meaning: "Enthalpy change when one mole of a substance dissolves in a specified amount of solvent.",
        },
      ],
      formulas: [
        {
          tex: "\\Delta_f H = \\Delta_{sub}H + \\Delta_i H + \\tfrac{1}{2}\\Delta_{bond}H + \\Delta_{eg}H - \\Delta_{lattice}H",
          note: "Born–Haber cycle for an alkali metal halide such as NaCl.",
          units: "kJ mol⁻¹",
        },
        { tex: "\\Delta_{sol}H = \\Delta_{lattice}H + \\Delta_{hyd}H", note: "Dissolving = breaking the lattice + hydrating the ions.", units: "kJ mol⁻¹" },
      ],
      points: [
        "NaCl: sublimation +108.4, ionisation +496, ½ bond +121, electron gain −348.6, $\\Delta_f H$ −411.2 → lattice +788 kJ mol⁻¹.",
        "Only electron gain (for Cl) and lattice formation release energy in the cycle.",
        "Most salts dissolve endothermically, so their solubility rises with temperature.",
        "A very high lattice enthalpy can make a salt nearly insoluble.",
      ],
      mistakes: [
        "Don't forget to halve the dissociation enthalpy for ½Cl₂.",
        "Don't lose the sign in a double negative.",
      ],
      examTips: [
        "Draw the cycle and label each arrow with its sign before writing the equation.",
        "Watch the double negative when subtracting $\\Delta_f H$.",
        "Use ½ of the Cl–Cl bond enthalpy: only one Cl atom is needed per NaCl.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lattice-enthalpy.p-born-haber",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Use a Born–Haber cycle to find the lattice enthalpy of NaCl from: enthalpy of sublimation of Na = 108, ionisation enthalpy of Na = 496, half the bond enthalpy of $\\ce{Cl2}$ = 121, electron gain enthalpy of Cl = −349, enthalpy of formation of NaCl = −411 (all kJ mol⁻¹). Explain why lattice enthalpy can't be measured directly.",
      "modelAnswer": "The cycle forms NaCl(s) from its elements two ways: directly ($\\Delta_fH$), or via gaseous ions that then come together.\nThe steps to the gaseous ions are sublimation (108), ionisation (496), atomisation of chlorine (121) and electron gain (−349), totalling +376 kJ.\nBy Hess's law, $\\Delta_fH = 376 - \\Delta_{lattice}H$, so $-411 = 376 - \\Delta_{lattice}H$.\nSo the lattice enthalpy of NaCl is $376 + 411 = 787$ kJ mol⁻¹.\nIt can't be measured directly because we can't carry out the separation of a solid into free gaseous ions in practice, so it is found indirectly by Hess's law."
    },
    {
      "id": "lattice-enthalpy.p-born-haber-mcq",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The lattice enthalpy of an ionic solid is usually found",
      "options": [
        {
          "text": "from its melting point",
          "feedback": "It's found by a Born–Haber cycle."
        },
        {
          "text": "by dissolving the solid",
          "feedback": "That gives enthalpy of solution."
        },
        {
          "text": "indirectly, using a Born–Haber cycle",
          "correct": true,
          "feedback": "Hess's law with measurable steps."
        },
        {
          "text": "directly, by heating the solid",
          "feedback": "Heating doesn't give free gaseous ions."
        }
      ]
    },
    {
      "id": "lattice-enthalpy.p-factors",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define lattice enthalpy. Why is the lattice enthalpy of MgO much larger than that of NaCl? Why can't it be measured directly?",
      "modelAnswer": "Lattice enthalpy is the energy needed to separate one mole of a solid ionic compound completely into its gaseous ions.\nMgO is made of $\\ce{Mg^2+}$ and $\\ce{O^2-}$ ions, which are small and doubly charged, so they attract each other far more strongly than $\\ce{Na+}$ and $\\ce{Cl-}$.\nWe can't actually turn a solid into separate gaseous ions in an experiment, so lattice enthalpy is found indirectly using a Born–Haber cycle."
    },
    {
      "id": "lattice-enthalpy.p-case-born-haber",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A Born–Haber cycle uses Hess's law to find the lattice enthalpy of an ionic solid from enthalpies that can be measured. For NaCl: sublimation of Na +108, ionisation of Na +496, ½ dissociation of $\\ce{Cl2}$ +121, electron gain of Cl −349, formation of NaCl −411 kJ mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "lattice-enthalpy.p-case-born-haber-1",
          "question": "The total enthalpy to form $\\ce{Na+(g)}$ and $\\ce{Cl-(g)}$ from the elements is",
          "options": [
            {
              "text": "−411 kJ mol⁻¹",
              "feedback": "That's formation of the solid."
            },
            {
              "text": "+725 kJ mol⁻¹",
              "feedback": "Electron gain is −349."
            },
            {
              "text": "+1074 kJ mol⁻¹",
              "feedback": "Electron gain releases energy."
            },
            {
              "text": "+376 kJ mol⁻¹",
              "correct": true,
              "feedback": "108 + 496 + 121 − 349."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lattice-enthalpy.p-case-born-haber-2",
          "question": "The lattice enthalpy of NaCl is",
          "options": [
            {
              "text": "+376 kJ mol⁻¹",
              "feedback": "Include the formation step."
            },
            {
              "text": "+787 kJ mol⁻¹",
              "correct": true,
              "feedback": "376 + 411."
            },
            {
              "text": "+411 kJ mol⁻¹",
              "feedback": "Add the 376 kJ."
            },
            {
              "text": "−35 kJ mol⁻¹",
              "feedback": "Lattice enthalpy = 376 − (−411)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lattice-enthalpy.p-case-born-haber-3",
          "question": "The step that is most strongly exothermic is",
          "options": [
            {
              "text": "ionisation of sodium",
              "feedback": "That's endothermic."
            },
            {
              "text": "ions coming together to form the lattice",
              "correct": true,
              "feedback": "It releases about 787 kJ."
            },
            {
              "text": "electron gain by chlorine",
              "feedback": "−349 kJ is smaller."
            },
            {
              "text": "sublimation of sodium",
              "feedback": "That's endothermic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "lattice-enthalpy.p-case-born-haber-4",
          "question": "NaCl forms even though ionising Na needs 496 kJ, because",
          "options": [
            {
              "text": "no energy is involved",
              "feedback": "Lattice formation releases a lot."
            },
            {
              "text": "chlorine is a metal",
              "feedback": "It's the lattice energy."
            },
            {
              "text": "the lattice energy released more than makes up for it",
              "correct": true,
              "feedback": "Overall ΔfH is −411 kJ."
            },
            {
              "text": "ionisation of Na releases energy",
              "feedback": "It absorbs energy."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
