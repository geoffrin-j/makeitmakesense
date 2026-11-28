import type { Topic } from "../../schema";
import { ar } from "../shared";

export const balancingRedox: Topic = {
  id: "balancing-redox",
  title: "Balancing redox equations",
  summary: "Permanganate and iron(II): balancing atoms isn't enough. The electrons lost must equal the electrons gained.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "In acid, purple permanganate oxidises iron(II): $\\ce{MnO4- + Fe^2+ -> Mn^2+ + Fe^3+}$ (unbalanced).",
        "Mn goes from +7 to +2. Fe goes from +2 to +3.",
      ],
      question: {
        kind: "mcq",
        id: "balancing-redox.ratio",
        question: "How many Fe²⁺ ions does one MnO₄⁻ need?",
        options: [
          { text: "5", correct: true, feedback: "Yes. Mn gains 5 electrons; each Fe²⁺ gives 1. So 5 Fe²⁺ per MnO₄⁻." },
          { text: "1", feedback: "Electrons must balance: Mn gains 5, each Fe loses only 1." },
          { text: "7", feedback: "The change for Mn is 7 → 2, which is 5 electrons." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Half-reaction (ion–electron) method",
      statement:
        "(1) Split into oxidation and reduction half-reactions. (2) Balance atoms other than O and H. (3) In acid, add $\\ce{H2O}$ to balance O and $\\ce{H+}$ to balance H. (4) Add electrons to balance charge. (5) Multiply so electrons lost = electrons gained, and add. In **basic** solution, finally add $\\ce{OH-}$ to both sides to cancel $\\ce{H+}$ (forming water).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "balancing-redox.balance-o",
        question: "Balancing a half-reaction in **acid**, the left side is short of oxygen atoms. What do you add?",
        options: [
          { text: "$\\ce{H2O}$ to the side that needs O", correct: true, feedback: "Yes. Water supplies the O; then you add H⁺ to the other side to balance the hydrogen." },
          { text: "$\\ce{O2}$", feedback: "O₂ isn't usually involved in the reaction itself. Water is the source of oxygen atoms in solution." },
          { text: "$\\ce{OH-}$", feedback: "That's for basic solution. In acid, use H₂O for oxygen and H⁺ for hydrogen." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Reduction: $\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$. Oxidation: $\\ce{Fe^2+ -> Fe^3+ + e-}$ (× 5).",
        "Add: $\\ce{MnO4- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$. Check: charges are +17 on both sides.",
        "The **oxidation number method** reaches the same result by balancing the total increase and decrease in oxidation number.",
      ],
    },
    {
      type: "trap",
      messages: ["Balance the reduction half: $\\ce{Cr2O7^2- -> Cr^3+}$ in acid."],
      question: {
        kind: "mcq",
        id: "balancing-redox.cr",
        question: "How many electrons are gained per dichromate ion?",
        options: [
          { text: "3", feedback: "That's per chromium. There are two Cr atoms, each going +6 → +3." },
          { text: "6", correct: true, feedback: "Yes. $\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$." },
          { text: "14", feedback: "14 is the number of H⁺. The electrons: 2 Cr × 3 = 6." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In **basic** solution there's hardly any $\\ce{H+}$. So balance O with $\\ce{H2O}$ as usual, then balance H by adding $\\ce{H2O}$ to the side that needs H and the same number of $\\ce{OH-}$ to the other side.",
        "Or balance as if in acid, then add $\\ce{OH-}$ to both sides to turn every $\\ce{H+}$ into water. Both give the same answer.",
      ],
    },
    {
      type: "worked",
      problem: "Balance $\\ce{MnO4- + I- -> MnO2 + I2}$ in basic solution by the ion–electron method.",
      steps: [
        "Reduction: Mn +7 → +4, so 3 electrons: $\\ce{MnO4- + 3e- -> MnO2}$. Balance O and H for basic solution: $\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}$.",
        "Check that half: O 6 = 6, H 4 = 4, charge −4 = −4. ✓",
        "Oxidation: $\\ce{2I- -> I2 + 2e-}$.",
        "Make the electrons equal (6): reduction × 2, oxidation × 3. Add: $\\ce{2MnO4- + 6I- + 4H2O -> 2MnO2 + 3I2 + 8OH-}$.",
      ],
      answer: "$\\ce{2MnO4- + 6I- + 4H2O -> 2MnO2 + 3I2 + 8OH-}$. Charge −8 on both sides; O 12 = 12; H 8 = 8.",
    },
    {
      type: "worked",
      problem: "Balance $\\ce{Cu + HNO3 -> Cu(NO3)2 + NO2 + H2O}$ (concentrated nitric acid) by the oxidation number method.",
      steps: [
        "Cu 0 → +2: an increase of 2. N +5 → +4 (in $\\ce{NO2}$): a decrease of 1.",
        "Make increase = decrease: 1 Cu for every 2 $\\ce{NO2}$. So: $\\ce{Cu + 2HNO3 -> Cu(NO3)2 + 2NO2}$ (so far).",
        "$\\ce{Cu(NO3)2}$ needs 2 more nitrate ions that aren't reduced: add 2 more $\\ce{HNO3}$, total 4.",
        "4 H on the left → 2 $\\ce{H2O}$ on the right. Check O: 12 = 6 + 4 + 2. ✓",
      ],
      answer: "$\\ce{Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O}$.",
    },
    {
      type: "explain-it",
      id: "balancing-redox.explain-check",
      prompt: "After balancing a redox equation, what two things should you check?",
      modelAnswer:
        "Check that the number of atoms of each element is the same on both sides (mass balance), and that the total charge is the same on both sides (charge balance). This also confirms that electrons lost equal electrons gained.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "balancing-redox.exam-basic",
          question: "How is the half-reaction method adapted for reactions in basic solution?",
          modelAnswer: "Balance as in acid, then add as many OH⁻ ions as there are H⁺ to both sides; combine H⁺ + OH⁻ into H₂O and cancel water.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "balancing-redox.exam-ar-electrons",
          question:
            "**Assertion (A):** In a balanced redox equation, the number of electrons lost equals the number gained.\n**Reason (R):** Electrons cannot be created or destroyed in a chemical reaction.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "balancing-redox.exam-dichromate",
          question: "Balance in acidic solution: $\\ce{Cr2O7^2- + Fe^2+ -> Cr^3+ + Fe^3+}$.",
          modelAnswer:
            "Reduction: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.\nOxidation: Fe²⁺ → Fe³⁺ + e⁻ (× 6).\nOverall: Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "balancing-redox.exam-oxalate",
          question: "$\\ce{MnO4- + C2O4^2- -> Mn^2+ + CO2}$ (acidic). In the balanced equation, the coefficient of $\\ce{H+}$ is:",
          options: [
            { text: "16", correct: true, feedback: "Yes. 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O." },
            { text: "8", feedback: "That's for one MnO₄⁻. Balancing electrons needs 2 MnO₄⁻ (10 e⁻), so 16 H⁺." },
            { text: "5", feedback: "5 is the oxalate coefficient." },
            { text: "10", feedback: "10 is the CO₂ coefficient." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Half-reaction", meaning: "The oxidation or reduction part of a redox reaction, showing electrons explicitly." },
        { term: "Oxidation number method", meaning: "Balancing by making the total increase in oxidation number equal the total decrease." },
      ],
      points: [
        "Acidic: O with H₂O, H with H⁺, charge with e⁻.",
        "Basic: then add OH⁻ to both sides to neutralise H⁺.",
        "MnO₄⁻ → Mn²⁺: 5 e⁻; Cr₂O₇²⁻ → 2Cr³⁺: 6 e⁻; Fe²⁺ → Fe³⁺: 1 e⁻.",
        "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.",
        "Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O.",
      ],
      mistakes: [
        "Don't balance atoms without balancing charge.",
        "Don't add H⁺ in a basic medium; use OH⁻ and H₂O.",
      ],
      examTips: [
        "Always check both atoms and charges at the end.",
        "Write states/medium (acidic or basic) as given in the question.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "balancing-redox.p-fe-cl2",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Using half-reactions, balance $\\ce{Fe^2+ + Cl2 -> Fe^3+ + Cl-}$.",
      "modelAnswer": "Oxidation half-reaction: each iron(II) ion loses one electron, $\\ce{Fe^2+ -> Fe^3+ + e-}$.\nReduction half-reaction: each chlorine molecule gains two electrons, $\\ce{Cl2 + 2e- -> 2Cl-}$.\nDoubling the first and adding gives the balanced equation $\\ce{2Fe^2+ + Cl2 -> 2Fe^3+ + 2Cl-}$."
    },
    {
      "id": "balancing-redox.p-mno4-acid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In acidic solution, $\\ce{MnO4-}$ is reduced to $\\ce{Mn^2+}$. The number of electrons gained per $\\ce{MnO4-}$ is",
      "options": [
        {
          "text": "7",
          "feedback": "It ends at +2, not 0."
        },
        {
          "text": "5",
          "correct": true,
          "feedback": "+7 to +2."
        },
        {
          "text": "3",
          "feedback": "That's MnO₂ in neutral solution."
        },
        {
          "text": "1",
          "feedback": "That's MnO₄²⁻."
        }
      ]
    },
    {
      "id": "balancing-redox.p-dichromate-fe",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Balance $\\ce{Cr2O7^2- + Fe^2+ -> Cr^3+ + Fe^3+}$ in acidic solution.",
      "modelAnswer": "The dichromate half-reaction takes six electrons, $\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$, and each iron(II) gives one.\nSo six iron(II) ions are needed: $\\ce{Cr2O7^2- + 14H+ + 6Fe^2+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$."
    },
    {
      "id": "balancing-redox.p-cu-hno3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Balance $\\ce{Cu + HNO3 -> Cu(NO3)2 + NO + H2O}$ (dilute acid) by the oxidation number method.",
      "modelAnswer": "Copper goes from 0 to +2 (loses 2 electrons) and nitrogen from +5 in $\\ce{HNO3}$ to +2 in NO (gains 3 electrons).\nTo equalise, take 3 Cu for every 2 NO, so 6 electrons are transferred: $\\ce{3Cu + 2HNO3 -> 3Cu(NO3)2 + 2NO}$ so far.\nAdding 6 more $\\ce{HNO3}$ for the nitrates and balancing H and O gives $\\ce{3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O}$."
    },
    {
      "id": "balancing-redox.p-case-oxalate",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Acidified permanganate oxidises oxalate ions: $\\ce{MnO4- + C2O4^2- -> Mn^2+ + CO2}$. The half-reaction method balances each half separately, matches the electrons and then adds the two halves.",
      "parts": [
        {
          "kind": "mcq",
          "id": "balancing-redox.p-case-oxalate-1",
          "question": "In the oxidation half, the carbon oxidation number changes from",
          "options": [
            {
              "text": "0 to +4",
              "feedback": "Oxalate carbon is +3."
            },
            {
              "text": "+4 to +3",
              "feedback": "Carbon is oxidised."
            },
            {
              "text": "+2 to +4",
              "feedback": "In oxalate it's +3."
            },
            {
              "text": "+3 to +4",
              "correct": true,
              "feedback": "C₂O₄²⁻: 2x − 8 = −2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "balancing-redox.p-case-oxalate-2",
          "question": "Each oxalate ion gives up",
          "options": [
            {
              "text": "4 electrons",
              "feedback": "Each carbon changes by 1."
            },
            {
              "text": "1 electron",
              "feedback": "There are two carbons."
            },
            {
              "text": "5 electrons",
              "feedback": "That's what MnO₄⁻ takes."
            },
            {
              "text": "2 electrons",
              "correct": true,
              "feedback": "Two carbons, each +3 → +4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "balancing-redox.p-case-oxalate-3",
          "question": "To match electrons, the ratio $\\ce{MnO4-}$ : $\\ce{C2O4^2-}$ is",
          "options": [
            {
              "text": "5 : 2",
              "feedback": "Each MnO₄⁻ takes 5 electrons."
            },
            {
              "text": "1 : 5",
              "feedback": "2 MnO₄⁻ take 10 electrons, matching 5 oxalates."
            },
            {
              "text": "2 : 5",
              "correct": true,
              "feedback": "2 × 5 = 5 × 2 = 10 electrons."
            },
            {
              "text": "1 : 1",
              "feedback": "The electrons don't match."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "balancing-redox.p-case-oxalate-4",
          "question": "The balanced equation needs how many $\\ce{H+}$ on the left?",
          "options": [
            {
              "text": "10",
              "feedback": "Balance oxygen with 8 H₂O, then 16 H⁺."
            },
            {
              "text": "16",
              "correct": true,
              "feedback": "2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O."
            },
            {
              "text": "8",
              "feedback": "8 H₂O need 16 H."
            },
            {
              "text": "14",
              "feedback": "That's for dichromate."
            }
          ]
        }
      ]
    },
    {
      "id": "balancing-redox.p-dichromate-so2",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Balance $\\ce{Cr2O7^2- + SO2 -> Cr^3+ + SO4^2-}$ in acidic solution by the half-reaction method, showing each step.",
      "modelAnswer": "Oxidation half: sulfur goes from +4 to +6, so $\\ce{SO2 + 2H2O -> SO4^2- + 4H+ + 2e-}$.\nReduction half: each chromium goes from +6 to +3, so $\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$.\nTo match electrons, multiply the oxidation half by 3, giving $\\ce{3SO2 + 6H2O -> 3SO4^2- + 12H+ + 6e-}$.\nAdding the halves and cancelling water and $\\ce{H+}$ gives $\\ce{Cr2O7^2- + 3SO2 + 2H+ -> 2Cr^3+ + 3SO4^2- + H2O}$.\nCheck: each side has 13 oxygen atoms, 2 hydrogen atoms and a total charge of zero, so the equation is balanced."
    },
    {
      "id": "balancing-redox.p-cl2-hot",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Chlorine reacts with hot, concentrated NaOH to give chloride and chlorate ions. Write the balanced ionic equation and say what type of redox reaction it is.",
      "modelAnswer": "Chlorine goes from 0 to −1 (in $\\ce{Cl-}$) and to +5 (in $\\ce{ClO3-}$), so five chlorines are reduced for every one oxidised: $\\ce{3Cl2 + 6OH- -> 5Cl- + ClO3- + 3H2O}$.\nThe same element is both oxidised and reduced, so this is a disproportionation reaction."
    },
    {
      "id": "balancing-redox.p-mno4-h2o2",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Balance $\\ce{MnO4- + H2O2 -> Mn^2+ + O2}$ in acidic solution by the half-reaction method.",
      "modelAnswer": "Oxidation half: oxygen in hydrogen peroxide goes from −1 to 0, so $\\ce{H2O2 -> O2 + 2H+ + 2e-}$.\nReduction half: manganese goes from +7 to +2, so $\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$.\nMultiplying by 5 and 2 to match 10 electrons and adding gives $\\ce{2MnO4- + 5H2O2 + 6H+ -> 2Mn^2+ + 5O2 + 8H2O}$."
    },
    {
      "id": "balancing-redox.p-mno4-basic",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Balance $\\ce{MnO4- + SO3^2- -> MnO2 + SO4^2-}$ in basic solution by the half-reaction method.",
      "modelAnswer": "Oxidation half: sulfur goes from +4 to +6, so in base $\\ce{SO3^2- + 2OH- -> SO4^2- + H2O + 2e-}$.\nReduction half: manganese goes from +7 to +4, so $\\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}$.\nTo match six electrons, multiply the oxidation half by 3 and the reduction half by 2.\nAdding and cancelling water and hydroxide gives $\\ce{2MnO4- + 3SO3^2- + H2O -> 2MnO2 + 3SO4^2- + 2OH-}$.\nCheck: each side has 18 oxygens, 2 hydrogens and a charge of −8, so the equation is balanced."
    },
  ],
  // practice-bank:end
};
