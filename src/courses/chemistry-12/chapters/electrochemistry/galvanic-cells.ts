import type { Topic } from "../../schema";
import { ar } from "../shared";

export const galvanicCells: Topic = {
  id: "galvanic-cells",
  title: "Galvanic cells",
  summary: "Drop zinc into copper sulphate and you get heat. Separate the two half-reactions and the same electron transfer runs a bulb.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Dip a zinc strip into blue copper sulphate solution. Within minutes it's coated with brown copper, the blue fades, and the beaker warms slightly."],
      question: {
        kind: "mcq",
        id: "galvanic-cells.zn-cu",
        question: "What's happening?",
        options: [
          {
            text: "Zinc gives electrons to Cu²⁺ ions directly: zinc is oxidised, copper ions are reduced",
            correct: true,
            feedback: "Yes. $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$. The energy released just warms the solution.",
          },
          { text: "Copper ions are oxidised by zinc", feedback: "Cu²⁺ gains electrons to become Cu: that's reduction." },
          { text: "Nothing chemical: copper simply sticks to zinc", feedback: "The blue colour fading shows Cu²⁺ ions are being used up in a reaction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "That reaction is a redox reaction, but the electrons jump straight from zinc atoms to copper ions, so you can't use them. Now split it into two halves.",
        "Put a zinc rod in zinc sulphate solution in one beaker, and a copper rod in copper sulphate in another. Join the rods with a wire, and join the solutions with a **salt bridge**: a U-tube of KCl or $\\ce{KNO3}$ in agar gel.",
        "Zinc atoms now give their electrons to the wire. They flow through the wire (and a bulb or voltmeter) to the copper rod, where Cu²⁺ ions take them. That's the **Daniell cell**, and at standard conditions it gives 1.1 V.",
      ],
    },
    {
      type: "name-it",
      term: "Galvanic (voltaic) cell",
      statement:
        "A **galvanic cell** converts the chemical energy of a spontaneous redox reaction into electrical energy. Each beaker is a **half-cell** (an electrode in its electrolyte). **Oxidation** happens at the **anode**, which is the **negative** electrode; **reduction** happens at the **cathode**, which is the **positive** electrode. Electrons flow in the external circuit from anode to cathode.",
    },
    {
      type: "predict",
      messages: ["In the Daniell cell, zinc is the anode and copper is the cathode."],
      question: {
        kind: "mcq",
        id: "galvanic-cells.flow",
        question: "Which way does conventional current flow in the wire?",
        options: [
          { text: "From copper to zinc", correct: true, feedback: "Yes. Electrons go zinc → copper, so current (positive charge) is shown copper → zinc." },
          { text: "From zinc to copper", feedback: "That's the direction of the electrons. Conventional current is opposite." },
          { text: "No current flows in the wire, only in the salt bridge", feedback: "Electrons flow through the wire; ions carry charge through the salt bridge." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why the salt bridge? As Zn²⁺ ions pour into the left beaker it becomes positively charged, and as Cu²⁺ ions leave the right one it becomes negative. Within moments that charge build-up would stop the flow.",
        "The salt bridge lets ions move: anions drift towards the anode side and cations towards the cathode side, keeping both solutions neutral and completing the circuit.",
        "A cell is written in shorthand, anode on the left: $\\ce{Zn(s) | Zn^2+(aq)}$ ‖ $\\ce{Cu^2+(aq) | Cu(s)}$. A single line marks a phase boundary; the double line is the salt bridge.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"In a galvanic cell the anode is positive, just like in electrolysis.\""],
      question: {
        kind: "mcq",
        id: "galvanic-cells.sign",
        question: "Is that right?",
        options: [
          {
            text: "No: in a galvanic cell the anode, where oxidation releases electrons, is negative",
            correct: true,
            feedback: "Yes. The anode is always where oxidation happens, but its sign differs: negative in a galvanic cell, positive in an electrolytic cell.",
          },
          { text: "Yes: the anode is always positive", feedback: "Only in electrolysis, where the battery makes it positive. In a galvanic cell electrons pile up on it." },
          { text: "Galvanic cells have no anode", feedback: "Every cell has an anode (oxidation) and a cathode (reduction)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "If you connect an external voltage source that **opposes** the Daniell cell: below 1.1 V the cell still pushes electrons Zn → Cu. At exactly 1.1 V no current flows and nothing reacts.",
        "Above 1.1 V the reaction runs **backwards**: zinc is deposited and copper dissolves. Now the cell is using electrical energy to drive a non-spontaneous reaction, so it has become an **electrolytic cell**.",
      ],
    },
    {
      type: "explain-it",
      id: "galvanic-cells.explain",
      prompt: "Describe the Daniell cell: write its half-reactions and cell notation, say which electrode is the anode, and explain the role of the salt bridge.",
      modelAnswer:
        "The Daniell cell has a zinc rod in zinc sulphate solution and a copper rod in copper sulphate solution, joined by a wire and a salt bridge. At the zinc anode (negative), zinc is oxidised: Zn → Zn²⁺ + 2e⁻. At the copper cathode (positive), copper ions are reduced: Cu²⁺ + 2e⁻ → Cu. It is written Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) and gives 1.1 V at standard conditions. The salt bridge, KCl or KNO₃ in agar, completes the circuit and keeps both solutions electrically neutral by letting ions migrate.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "galvanic-cells.exam-bridge",
          question: "State one function of a salt bridge.",
          modelAnswer: "It completes the circuit by letting ions move between the half-cells, keeping both solutions electrically neutral.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "galvanic-cells.exam-ar-anode",
          question:
            "**Assertion (A):** In the Daniell cell, the zinc electrode is the anode.\n**Reason (R):** Oxidation takes place at the zinc electrode.",
          options: ar(0, [
            "Correct. The anode is by definition where oxidation happens.",
            "R is exactly why zinc is the anode.",
            "R is true: Zn → Zn²⁺ + 2e⁻.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "galvanic-cells.exam-notation",
          question: "A cell is made from a magnesium electrode in Mg²⁺ solution and a silver electrode in Ag⁺ solution; magnesium is oxidised. Write the half-reactions and the cell notation.",
          modelAnswer: "Anode: Mg(s) → Mg²⁺(aq) + 2e⁻; cathode: Ag⁺(aq) + e⁻ → Ag(s) (twice).\nCell: Mg(s) | Mg²⁺(aq) || Ag⁺(aq) | Ag(s).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "galvanic-cells.exam-oppose",
          question: "An external potential of 1.5 V is applied to a Daniell cell (1.1 V), opposing it. What happens?",
          options: [
            { text: "Zinc is deposited and copper dissolves", correct: true, feedback: "Yes. Above 1.1 V the reaction reverses: it acts as an electrolytic cell." },
            { text: "Zinc dissolves faster", feedback: "The external voltage now pushes electrons the other way." },
            { text: "No current flows", feedback: "That happens only at exactly 1.1 V." },
            { text: "The salt bridge stops working", feedback: "The salt bridge still carries ions; the reaction direction changes." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Galvanic cell", meaning: "A cell that converts the chemical energy of a spontaneous redox reaction into electrical energy." },
        { term: "Anode", meaning: "The electrode where oxidation occurs (negative in a galvanic cell)." },
        { term: "Cathode", meaning: "The electrode where reduction occurs (positive in a galvanic cell)." },
        { term: "Salt bridge", meaning: "A U-tube of an inert electrolyte (KCl or KNO₃) in agar that completes the circuit and keeps the half-cells neutral." },
      ],
            points: [
        "Cell notation: Zn(s) | Zn²⁺(aq) ‖ Cu²⁺(aq) | Cu(s). Anode on the left; | is a phase boundary, ‖ the salt bridge.",
        "Daniell cell: Zn + Cu²⁺ → Zn²⁺ + Cu, 1.1 V at standard conditions.",
        "Electrons flow anode → cathode in the wire; current flows cathode → anode.",
        "Opposing voltage < 1.1 V: cell works; = 1.1 V: no current; > 1.1 V: reaction reverses (electrolytic cell).",
      ],
      mistakes: ["The anode is negative in a galvanic cell but positive in electrolysis.", "Don't say electrons flow through the salt bridge: ions do."],
      examTips: ["Write the anode on the left in cell notation, and label oxidation and reduction."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "galvanic-cells.p-bridge-fill",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The salt bridge of a galvanic cell usually contains",
      "options": [
        {
          "text": "copper wire",
          "feedback": "The wire carries electrons outside; the bridge carries ions."
        },
        {
          "text": "concentrated sulphuric acid",
          "feedback": "That would react with the electrodes and solutions."
        },
        {
          "text": "KCl or KNO₃ in agar gel",
          "correct": true,
          "feedback": "An inert electrolyte set in a gel."
        },
        {
          "text": "pure water",
          "feedback": "Pure water hardly conducts."
        }
      ]
    },
    {
      "id": "galvanic-cells.p-ar-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In a galvanic cell, electrons flow from the anode to the cathode through the external circuit.\n**Reason (R):** Oxidation at the anode releases electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Electrons released at the anode travel through the wire to the cathode."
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
      "id": "galvanic-cells.p-anode-cathode",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the anode and cathode of a galvanic cell and give the sign of each.",
      "modelAnswer": "The anode is the electrode where oxidation occurs; in a galvanic cell it is negative.\nThe cathode is the electrode where reduction occurs; in a galvanic cell it is positive."
    },
    {
      "id": "galvanic-cells.p-case-daniell",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student sets up a Daniell cell: a zinc rod in 1 M ZnSO₄ and a copper rod in 1 M CuSO₄, connected by a wire through a voltmeter and by a salt bridge of KNO₃ in agar. The voltmeter reads 1.10 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "galvanic-cells.p-case-daniell-1",
          "question": "Which electrode is the anode?",
          "options": [
            {
              "text": "Copper",
              "feedback": "Copper ions are reduced there: it's the cathode."
            },
            {
              "text": "Both",
              "feedback": "One electrode is the anode, the other the cathode."
            },
            {
              "text": "The salt bridge",
              "feedback": "The bridge isn't an electrode."
            },
            {
              "text": "Zinc",
              "correct": true,
              "feedback": "Zinc is oxidised."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanic-cells.p-case-daniell-2",
          "question": "The reaction at the cathode is",
          "options": [
            {
              "text": "$\\ce{Cu -> Cu^2+ + 2e-}$",
              "feedback": "Copper ions are being reduced, not copper oxidised."
            },
            {
              "text": "$\\ce{Cu^2+ + 2e- -> Cu}$",
              "correct": true,
              "feedback": "Reduction."
            },
            {
              "text": "$\\ce{Zn -> Zn^2+ + 2e-}$",
              "feedback": "That's the anode."
            },
            {
              "text": "$\\ce{Zn^2+ + 2e- -> Zn}$",
              "feedback": "Zinc is oxidised in this cell."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanic-cells.p-case-daniell-3",
          "question": "If the salt bridge is removed, the reading",
          "options": [
            {
              "text": "stays at 1.10 V",
              "feedback": "Without the bridge no current can flow."
            },
            {
              "text": "doubles",
              "feedback": "The circuit is broken, not strengthened."
            },
            {
              "text": "drops to zero",
              "correct": true,
              "feedback": "The circuit is broken."
            },
            {
              "text": "reverses sign",
              "feedback": "The circuit is simply incomplete."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "galvanic-cells.p-case-daniell-4",
          "question": "The cell is written as",
          "options": [
            {
              "text": "$\\ce{Cu | Cu^2+}$ ‖ $\\ce{Zn^2+ | Zn}$",
              "feedback": "The anode (zinc) goes on the left."
            },
            {
              "text": "$\\ce{Zn}$ ‖ $\\ce{Cu}$",
              "feedback": "The ions must be shown."
            },
            {
              "text": "$\\ce{Zn^2+ | Zn}$ ‖ $\\ce{Cu | Cu^2+}$",
              "feedback": "Electrode outside, ion next to the bridge."
            },
            {
              "text": "$\\ce{Zn | Zn^2+}$ ‖ $\\ce{Cu^2+ | Cu}$",
              "correct": true,
              "feedback": "Anode on the left."
            }
          ]
        }
      ]
    },
    {
      "id": "galvanic-cells.p-daniell-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the construction and working of the Daniell cell. Write the reactions at each electrode and the overall reaction, give its cell notation and standard emf, and explain what happens when an external voltage greater than 1.1 V opposes it.",
      "modelAnswer": "The Daniell cell has a zinc rod dipped in ZnSO₄ solution and a copper rod dipped in CuSO₄ solution, joined externally by a wire and internally by a salt bridge.\nAt the zinc anode, Zn → Zn²⁺ + 2e⁻; at the copper cathode, Cu²⁺ + 2e⁻ → Cu.\nThe overall reaction is Zn + Cu²⁺ → Zn²⁺ + Cu, and electrons flow from zinc to copper in the wire.\nIt is written Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), and its standard emf is 1.10 V.\nIf an opposing external voltage above 1.1 V is applied, the reaction reverses: zinc is deposited and copper dissolves, so it works as an electrolytic cell."
    },
  ],
  // practice-bank:end
};
