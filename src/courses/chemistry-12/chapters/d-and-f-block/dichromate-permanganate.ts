import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dichromatePermanganate: Topic = {
  id: "dichromate-permanganate",
  title: "Oxides and oxoanions: dichromate and permanganate",
  summary: "Orange dichromate and purple permanganate are the two great oxidising agents of the lab. How they're made, how they interconvert, and what they oxidise.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Add dilute acid to a yellow solution of potassium chromate and it turns orange. Add alkali and it turns yellow again."],
      question: {
        kind: "mcq",
        id: "dichromate-permanganate.ph",
        question: "What's happening?",
        options: [
          {
            text: "Chromate (yellow) and dichromate (orange) interconvert depending on pH; chromium stays +6",
            correct: true,
            feedback: "Yes. $\\ce{2CrO4^2- + 2H+ <=> Cr2O7^2- + H2O}$. No redox: Cr is +6 in both.",
          },
          { text: "Chromium is being oxidised and reduced", feedback: "Cr is +6 in both ions. Only the structure changes." },
          { text: "The acid is decomposing", feedback: "The acid shifts the chromate–dichromate equilibrium." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "First, oxides. Transition metal oxides become more **acidic** as the oxidation state rises. Mn₂O₇ (Mn +7) is a covalent green oil; CrO₃ is acidic; V₂O₅ is amphoteric; lower oxides like MnO and CrO are basic.",
        "**Potassium dichromate** is made from chromite ore, FeCr₂O₄. (1) Fuse with sodium carbonate in air: $\\ce{4FeCr2O4 + 8Na2CO3 + 7O2 -> 8Na2CrO4 + 2Fe2O3 + 8CO2}$. (2) Acidify the yellow sodium chromate: $\\ce{2Na2CrO4 + 2H+ -> Na2Cr2O7 + 2Na+ + H2O}$. (3) Add KCl; the less soluble $\\ce{K2Cr2O7}$ crystallises: $\\ce{Na2Cr2O7 + 2KCl -> K2Cr2O7 + 2NaCl}$.",
        "Structures: chromate is tetrahedral; dichromate is two tetrahedra sharing one corner (Cr–O–Cr).",
      ],
    },
    {
      type: "name-it",
      term: "Dichromate as an oxidising agent",
      statement:
        "In acid, dichromate is a strong oxidising agent ($E^\\circ$ = 1.33 V): $\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$. The orange solution turns green (Cr³⁺). It oxidises iodide to iodine, iron(II) to iron(III), tin(II) to tin(IV) and H₂S to sulphur. K₂Cr₂O₇ is used as a primary standard in volumetric analysis and in the leather industry.",
    },
    {
      type: "predict",
      messages: ["Dichromate oxidises Fe²⁺ to Fe³⁺. Each Cr₂O₇²⁻ accepts 6 electrons; each Fe²⁺ gives 1."],
      question: {
        kind: "mcq",
        id: "dichromate-permanganate.ratio",
        question: "How many Fe²⁺ ions does one Cr₂O₇²⁻ oxidise?",
        options: [
          { text: "6", correct: true, feedback: "Yes. $\\ce{Cr2O7^2- + 14H+ + 6Fe^2+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$." },
          { text: "2", feedback: "Two Cr atoms each gain 3 electrons: 6 electrons in all." },
          { text: "3", feedback: "That's per Cr atom; there are two Cr atoms." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Potassium permanganate** is made by fusing MnO₂ with KOH and an oxidising agent (KNO₃ or air) to give dark green manganate: $\\ce{2MnO2 + 4KOH + O2 -> 2K2MnO4 + 2H2O}$. In neutral or acid solution, manganate **disproportionates**: $\\ce{3MnO4^2- + 4H+ -> 2MnO4- + MnO2 + 2H2O}$.",
        "Commercially, the manganate made by alkaline oxidative fusion is oxidised **electrolytically** to permanganate. In the lab, Mn²⁺ can be oxidised to permanganate by peroxodisulphate.",
        "KMnO₄ forms dark purple (almost black) crystals. Both manganate (green, paramagnetic, one unpaired electron) and permanganate (purple, diamagnetic) are tetrahedral.",
      ],
    },
    {
      type: "name-it",
      term: "Permanganate as an oxidising agent",
      statement:
        "**Acid solution**: $\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$ ($E^\\circ$ = 1.52 V); oxidises I⁻ → I₂, Fe²⁺ → Fe³⁺, oxalate → CO₂, H₂S → S, SO₃²⁻ → SO₄²⁻, NO₂⁻ → NO₃⁻. **Neutral or faintly alkaline**: $\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}$; oxidises I⁻ → IO₃⁻, thiosulphate → sulphate, Mn²⁺ → MnO₂. Titrations are done in H₂SO₄, not HCl, because HCl would itself be oxidised to Cl₂.",
    },
    {
      type: "trap",
      messages: ["A student acidifies a permanganate titration with hydrochloric acid."],
      question: {
        kind: "mcq",
        id: "dichromate-permanganate.hcl",
        question: "Why is that wrong?",
        options: [
          {
            text: "Permanganate oxidises chloride to chlorine, so extra KMnO₄ is used up and the result is too high",
            correct: true,
            feedback: "Yes. Dilute H₂SO₄ is used because sulphate isn't oxidised.",
          },
          { text: "HCl is too weak an acid", feedback: "HCl is a strong acid; the problem is that Cl⁻ is oxidised." },
          { text: "HCl reacts with Fe²⁺", feedback: "The issue is HCl reacting with permanganate." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What volume of 0.020 M KMnO₄ is needed to oxidise 25.0 mL of 0.10 M FeSO₄ in acid solution?",
      steps: [
        "$\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O}$: 1 mol MnO₄⁻ reacts with 5 mol Fe²⁺.",
        "Moles of Fe²⁺ = 0.10 × 0.0250 = 2.50 × 10⁻³ mol, so moles of MnO₄⁻ = 5.00 × 10⁻⁴ mol.",
        "Volume = $\\dfrac{5.00 \\times 10^{-4}}{0.020}$ $= 0.0250$ L.",
      ],
      answer: "25.0 mL of 0.020 M KMnO₄.",
    },
    {
      type: "explain-it",
      id: "dichromate-permanganate.explain",
      prompt: "Describe the preparation of potassium dichromate from chromite ore. What happens when the pH of a dichromate solution is raised?",
      modelAnswer:
        "Chromite ore, FeCr₂O₄, is fused with sodium carbonate in free access of air: 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂. The yellow sodium chromate solution is filtered and acidified with sulphuric acid, giving orange sodium dichromate: 2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O. Since potassium dichromate is less soluble, KCl is added and K₂Cr₂O₇ crystallises: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl. If the pH of a dichromate solution is raised by adding alkali, the orange dichromate changes to yellow chromate: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O; chromium stays in the +6 state.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dichromate-permanganate.exam-color",
          question: "What is the colour change when acidified potassium dichromate acts as an oxidising agent?",
          modelAnswer: "Orange (Cr₂O₇²⁻) to green (Cr³⁺).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dichromate-permanganate.exam-ar",
          question:
            "**Assertion (A):** Permanganate titrations are not carried out in the presence of hydrochloric acid.\n**Reason (R):** Permanganate oxidises hydrochloric acid to chlorine.",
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
          id: "dichromate-permanganate.exam-io",
          question: "Write ionic equations for the oxidation of iodide by permanganate (a) in acid solution and (b) in neutral or faintly alkaline solution.",
          modelAnswer: "(a) 10I⁻ + 2MnO₄⁻ + 16H⁺ → 2Mn²⁺ + 8H₂O + 5I₂.\n(b) 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dichromate-permanganate.exam-mag",
          question: "Manganate (MnO₄²⁻) is paramagnetic but permanganate (MnO₄⁻) is diamagnetic because",
          options: [
            { text: "Mn(+6) is d¹ but Mn(+7) is d⁰", correct: true, feedback: "Yes. One unpaired electron against none." },
            { text: "manganate is tetrahedral and permanganate octahedral", feedback: "Both are tetrahedral." },
            { text: "manganate contains iron", feedback: "No iron is involved." },
            { text: "permanganate has five unpaired electrons", feedback: "Mn(+7) has none." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Oxides: acidity rises with oxidation state (Mn₂O₇, CrO₃ acidic; V₂O₅ amphoteric; MnO basic).",
        "K₂Cr₂O₇ from chromite: fuse with Na₂CO₃ in air → Na₂CrO₄ → acidify → Na₂Cr₂O₇ → + KCl → K₂Cr₂O₇.",
        "2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O; Cr is +6 in both. Chromate tetrahedral; dichromate two tetrahedra sharing a corner.",
        "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (1.33 V): oxidises I⁻, Fe²⁺, Sn²⁺, H₂S.",
        "KMnO₄: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O; 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O; commercially electrolytic oxidation of manganate.",
        "Acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (1.52 V). Neutral/alkaline: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻.",
        "MnO₄²⁻ green, paramagnetic; MnO₄⁻ purple, diamagnetic; both tetrahedral.",
      ],
      mistakes: ["Chromate ⇌ dichromate is not a redox change.", "Use dilute H₂SO₄, never HCl, in permanganate titrations."],
      examTips: ["Balance redox equations with half-reactions: 6 e⁻ per Cr₂O₇²⁻, 5 e⁻ per MnO₄⁻ (acid)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dichromate-permanganate.p-kmno4-colour",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A dilute solution of potassium permanganate is",
      "options": [
        {
          "text": "orange",
          "feedback": "That's dichromate."
        },
        {
          "text": "colourless",
          "feedback": "It's strongly coloured by charge transfer."
        },
        {
          "text": "purple",
          "correct": true,
          "feedback": "Permanganate is intensely purple."
        },
        {
          "text": "green",
          "feedback": "That's manganate (MnO₄²⁻)."
        }
      ]
    },
    {
      "id": "dichromate-permanganate.p-chromate-dichromate",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write equations to show how chromate and dichromate interconvert. What is the oxidation state of chromium in each?",
      "modelAnswer": "In acid, chromate changes to dichromate: 2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O; in alkali, Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.\nChromium is in the +6 oxidation state in both ions."
    },
    {
      "id": "dichromate-permanganate.p-kmno4-prep",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe, with equations, how potassium permanganate is prepared from pyrolusite (MnO₂).",
      "modelAnswer": "MnO₂ is fused with KOH in the presence of air or KNO₃ to give green potassium manganate: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.\nIn neutral or acid solution, manganate disproportionates to permanganate: 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O.\nCommercially, the manganate is oxidised to permanganate electrolytically."
    },
    {
      "id": "dichromate-permanganate.p-case-titration",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a lab, 25.0 mL of 0.10 M FeSO₄ (acidified with dilute H₂SO₄) is titrated with 0.020 M KMnO₄. The permanganate is its own indicator.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-titration-1",
          "question": "The reaction is",
          "options": [
            {
              "text": "$\\ce{Cr2O7^2- + 6Fe^2+ -> 2Cr^3+ + 6Fe^3+}$",
              "feedback": "That's dichromate."
            },
            {
              "text": "$\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O}$",
              "correct": true,
              "feedback": "5 Fe²⁺ per MnO₄⁻."
            },
            {
              "text": "$\\ce{MnO4- + 5Fe^3+ -> Mn^2+ + 5Fe^2+}$",
              "feedback": "Fe²⁺ is oxidised, not formed."
            },
            {
              "text": "$\\ce{MnO4- + Fe^2+ -> MnO2 + Fe^3+}$",
              "feedback": "In acid, MnO₄⁻ goes to Mn²⁺, accepting 5 electrons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-titration-2",
          "question": "The volume of KMnO₄ needed is",
          "options": [
            {
              "text": "125 mL",
              "feedback": "Divide the moles of Fe²⁺ by 5."
            },
            {
              "text": "12.5 mL",
              "feedback": "Recalculate: 25.0 mL."
            },
            {
              "text": "5.0 mL",
              "feedback": "Check: 5.0 × 10⁻⁴ ÷ 0.020 = 0.025 L."
            },
            {
              "text": "25.0 mL",
              "correct": true,
              "feedback": "2.5 × 10⁻³ mol Fe²⁺ needs 5.0 × 10⁻⁴ mol MnO₄⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-titration-3",
          "question": "The end point is seen when",
          "options": [
            {
              "text": "a permanent pale pink colour appears",
              "correct": true,
              "feedback": "The first excess of MnO₄⁻."
            },
            {
              "text": "the solution turns green",
              "feedback": "That's what happens with dichromate."
            },
            {
              "text": "a precipitate forms",
              "feedback": "No precipitate is expected in acid."
            },
            {
              "text": "the solution turns colourless",
              "feedback": "Permanganate is decolourised before the end point."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-titration-4",
          "question": "Dilute H₂SO₄ is used rather than HCl because",
          "options": [
            {
              "text": "H₂SO₄ is a reducing agent",
              "feedback": "Dilute sulphate isn't oxidised."
            },
            {
              "text": "HCl is a weak acid",
              "feedback": "It's strong; the problem is oxidation of Cl⁻."
            },
            {
              "text": "HCl reacts with Fe²⁺",
              "feedback": "The problem is HCl with MnO₄⁻."
            },
            {
              "text": "permanganate would oxidise HCl to chlorine",
              "correct": true,
              "feedback": "That would use up extra KMnO₄."
            }
          ]
        }
      ]
    },
    {
      "id": "dichromate-permanganate.p-dichromate-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the preparation of potassium dichromate from chromite ore with equations. Write the half-equation for dichromate acting as an oxidising agent in acid, and give two substances it oxidises.",
      "modelAnswer": "Chromite ore is fused with sodium carbonate in air: 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂.\nThe yellow sodium chromate is acidified: 2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O.\nKCl is added and the less soluble potassium dichromate crystallises: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl.\nIn acid, dichromate is reduced to Cr³⁺: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.\nIt oxidises iodide to iodine and iron(II) to iron(III) (also tin(II) to tin(IV) and H₂S to sulphur)."
    },
    {
      "id": "dichromate-permanganate.p-oxalate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In acid solution, the number of moles of MnO₄⁻ needed to oxidise 1 mol of oxalate ions is",
      "options": [
        {
          "text": "5",
          "feedback": "Compare electrons: 2 against 5."
        },
        {
          "text": "0.4",
          "correct": true,
          "feedback": "Oxalate gives 2 e⁻, MnO₄⁻ takes 5: 2/5."
        },
        {
          "text": "1",
          "feedback": "The electron counts differ."
        },
        {
          "text": "2.5",
          "feedback": "That's moles of oxalate per mole of MnO₄⁻."
        }
      ]
    },
    {
      "id": "dichromate-permanganate.p-thiosulphate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the balanced ionic equation for the oxidation of thiosulphate by permanganate in neutral or faintly alkaline solution.",
      "modelAnswer": "In neutral solution permanganate is reduced to MnO₂ and thiosulphate is oxidised to sulphate.\n8MnO₄⁻ + 3S₂O₃²⁻ + H₂O → 8MnO₂ + 6SO₄²⁻ + 2OH⁻."
    },
    {
      "id": "dichromate-permanganate.p-oxalate-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What volume of 0.020 M KMnO₄ is needed to oxidise 20.0 mL of 0.050 M sodium oxalate in acid solution?",
      "modelAnswer": "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O, so 2 mol MnO₄⁻ react with 5 mol oxalate.\nMoles of oxalate = 0.050 × 0.0200 = 1.00 × 10⁻³ mol, so moles of MnO₄⁻ = 4.0 × 10⁻⁴ mol.\nVolume = 4.0 × 10⁻⁴ ÷ 0.020 = 0.020 L = 20.0 mL."
    },
    {
      "id": "dichromate-permanganate.p-kmno4-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the preparation of KMnO₄ from MnO₂. Write half-equations for permanganate acting as an oxidising agent in acid and in neutral solution, and give one reaction in each medium.",
      "modelAnswer": "MnO₂ is fused with KOH and an oxidising agent to give K₂MnO₄: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.\nManganate disproportionates in acid to permanganate (3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O), or is oxidised electrolytically.\nIn acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; in neutral solution: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻.\nIn acid it oxidises iron(II): 5Fe²⁺ + MnO₄⁻ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.\nIn neutral or faintly alkaline solution it oxidises iodide to iodate: 2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻."
    },
    {
      "id": "dichromate-permanganate.p-h2s",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In acid, one mole of $\\ce{K2Cr2O7}$ oxidises how many moles of H₂S to sulphur?",
      "options": [
        {
          "text": "1",
          "feedback": "Count electrons: 6 against 2."
        },
        {
          "text": "6",
          "feedback": "Each H₂S gives two electrons."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "6 e⁻ accepted ÷ 2 e⁻ per H₂S."
        },
        {
          "text": "2",
          "feedback": "Six electrons, two per H₂S: three."
        }
      ]
    },
    {
      "id": "dichromate-permanganate.p-h2s-eq",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Write a balanced ionic equation for the oxidation of hydrogen sulphide by acidified dichromate.",
      "modelAnswer": "Cr₂O₇²⁻ takes six electrons (to 2Cr³⁺) and each H₂S gives two (to S), so three H₂S react per dichromate.\nCr₂O₇²⁻ + 3H₂S + 8H⁺ → 2Cr³⁺ + 3S + 7H₂O."
    },
    {
      "id": "dichromate-permanganate.p-ferrous-oxalate",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What volume of 0.10 M KMnO₄ is needed to oxidise completely 50.0 mL of 0.10 M ferrous oxalate (FeC₂O₄) in acid solution?",
      "modelAnswer": "Both Fe²⁺ (→ Fe³⁺, 1 e⁻) and C₂O₄²⁻ (→ 2CO₂, 2 e⁻) are oxidised, so each FeC₂O₄ gives 3 electrons.\nMoles of FeC₂O₄ = 0.10 × 0.0500 = 5.0 × 10⁻³ mol, giving 1.5 × 10⁻² mol of electrons; each MnO₄⁻ accepts 5, so 3.0 × 10⁻³ mol MnO₄⁻.\nVolume = 3.0 × 10⁻³ ÷ 0.10 = 0.030 L = 30 mL."
    },
    {
      "id": "dichromate-permanganate.p-case-redox-mn",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Permanganate behaves differently depending on the acidity. E° values: MnO₄⁻ + e⁻ → MnO₄²⁻, +0.56 V; MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O, +1.69 V; MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O, +1.52 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-redox-mn-1",
          "question": "In strongly acid solution, permanganate is usually reduced to",
          "options": [
            {
              "text": "Mn metal",
              "feedback": "Not reduced that far."
            },
            {
              "text": "MnO₄²⁻",
              "feedback": "That's in strongly alkaline solution."
            },
            {
              "text": "Mn²⁺",
              "correct": true,
              "feedback": "Five electrons per MnO₄⁻."
            },
            {
              "text": "MnO₂",
              "feedback": "That's in neutral or faintly alkaline solution."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-redox-mn-2",
          "question": "In neutral solution, iodide is oxidised by permanganate to",
          "options": [
            {
              "text": "iodine, I₂",
              "feedback": "That happens in acid."
            },
            {
              "text": "periodate",
              "feedback": "It goes to iodate."
            },
            {
              "text": "nothing",
              "feedback": "It is oxidised."
            },
            {
              "text": "iodate, IO₃⁻",
              "correct": true,
              "feedback": "2MnO₄⁻ + H₂O + I⁻ → 2MnO₂ + 2OH⁻ + IO₃⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-redox-mn-3",
          "question": "These data show that the oxidising power of permanganate depends on",
          "options": [
            {
              "text": "the colour of the solution",
              "feedback": "Colour is a result, not a cause."
            },
            {
              "text": "nothing",
              "feedback": "It depends on pH."
            },
            {
              "text": "the amount of potassium",
              "feedback": "K⁺ is a spectator."
            },
            {
              "text": "the hydrogen ion concentration",
              "correct": true,
              "feedback": "H⁺ appears in the half-equations."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dichromate-permanganate.p-case-redox-mn-4",
          "question": "Permanganate at [H⁺] = 1 should oxidise water but doesn't noticeably, because",
          "options": [
            {
              "text": "permanganate is unstable",
              "feedback": "It's kinetics."
            },
            {
              "text": "water is a stronger oxidant",
              "feedback": "That's not it."
            },
            {
              "text": "the reaction is extremely slow unless Mn²⁺ is present or it's heated",
              "correct": true,
              "feedback": "Kinetics matter as well as E°."
            },
            {
              "text": "E° is negative",
              "feedback": "E° values are positive."
            }
          ]
        }
      ]
    },
    {
      "id": "dichromate-permanganate.p-chromium-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Give the equations for converting chromite to potassium dichromate. (b) Explain the effect of pH on a dichromate solution. (c) What volume of 0.020 M K₂Cr₂O₇ is needed to oxidise 30.0 mL of 0.10 M FeSO₄ in acid?",
      "modelAnswer": "(a) 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂; then 2Na₂CrO₄ + 2H⁺ → Na₂Cr₂O₇ + 2Na⁺ + H₂O; then Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl.\n(b) In alkali orange dichromate changes to yellow chromate (Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O), and acid reverses this; chromium stays +6.\n(c) Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O, so 1 mol dichromate oxidises 6 mol Fe²⁺.\nMoles of Fe²⁺ = 0.10 × 0.0300 = 3.0 × 10⁻³ mol, so moles of dichromate = 5.0 × 10⁻⁴ mol.\nVolume = 5.0 × 10⁻⁴ ÷ 0.020 = 0.025 L = 25 mL."
    },
  ],
  // practice-bank:end
};
