import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricCurrent: Topic = {
  id: "electric-current",
  title: "Electric current",
  summary: "Charge on the move. Current tells you how much charge crosses a section of wire every second, and it needs a steady push to keep going.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You switch on a phone charger. The phone shows 2 A flowing in."],
      question: {
        kind: "mcq",
        id: "electric-current.meaning",
        question: "What does 2 A actually tell you?",
        options: [
          { text: "2 coulombs of charge cross any section of the cable every second", correct: true, feedback: "Yes. One ampere is one coulomb per second." },
          { text: "The electrons move at 2 m/s", feedback: "Current is about charge per second, not speed." },
          { text: "2 joules of energy reach the phone every second", feedback: "That would be power (watts), not current." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Imagine standing at one spot on a wire and counting the charge that goes past you. If a net charge ΔQ crosses in a time Δt, the current is ΔQ/Δt.",
        "If the flow changes with time, shrink Δt to zero: the current at an instant is the rate of flow of charge.",
        "By convention, the direction of current is the direction positive charges would move. In metals, it's electrons that move, so they drift **opposite** to the current.",
      ],
    },
    {
      type: "name-it",
      term: "Electric current",
      statement:
        "The current through a section of a conductor is the net charge crossing it per unit time. Its SI unit is the **ampere** (A): 1 A = 1 C s⁻¹. Current is a scalar: it has a direction along the wire but doesn't add like a vector.",
      formula: "I = \\lim_{\\Delta t \\to 0}\\frac{\\Delta Q}{\\Delta t} = \\frac{dQ}{dt}",
    },
    {
      type: "chat",
      messages: [
        "Why doesn't a current flow in a copper wire lying on the table? Its free electrons do move, very fast, but in random directions. As many cross a section one way as the other, so the net flow is zero.",
        "Connect a cell and you set up an electric field inside the wire. Now there's a small net drift in one direction, on top of the random motion: that's a current. A steady current needs a steady field, which a cell keeps up.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-current.electrons",
        question: "A current of 1 A flows for 1 s. Roughly how many electrons pass a section of the wire?",
        options: [
          { text: "About 6 × 10¹⁸", correct: true, feedback: "Yes. n = Q/e = 1/(1.6 × 10⁻¹⁹) ≈ 6.25 × 10¹⁸." },
          { text: "About 1", feedback: "One electron carries only 1.6 × 10⁻¹⁹ C." },
          { text: "About 1.6 × 10⁻¹⁹", feedback: "That's the charge of one electron, not a number of electrons." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two wires, one thick and one thin, are joined end to end and carry a steady current."],
      question: {
        kind: "mcq",
        id: "electric-current.same",
        question: "How does the current in the thin wire compare with that in the thick wire?",
        options: [
          {
            text: "It is the same: charge can't pile up at the joint, so the same charge per second passes through both",
            correct: true,
            feedback: "Yes. In a steady state, current is the same at every section of a single path.",
          },
          { text: "It's smaller, because the wire is narrower", feedback: "The current density is larger in the thin wire, but the current is the same." },
          { text: "It's larger, because the electrons squeeze through", feedback: "The current is the same; the electrons drift faster there." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A steady current of 3.2 A flows through a wire for 5 s. How much charge passes a section, and how many electrons is that?",
      steps: [
        "$Q = It = 3.2 \\times 5$ $= 16$ C.",
        "$n = \\frac{Q}{e} = \\frac{16}{1.6 \\times 10^{-19}}$ $= 1 \\times 10^{20}$ electrons.",
      ],
      answer: "16 C, carried by 10²⁰ electrons.",
    },
    {
      type: "explain-it",
      id: "electric-current.explain",
      prompt: "Explain why a metal wire carries no current when no field is applied, even though its free electrons are moving.",
      modelAnswer:
        "The free electrons in a metal move randomly at high speeds, colliding with the ions. Their velocities point in all directions, so at any section, the number crossing in one direction equals the number crossing in the opposite direction in the same time. The net charge crossing per second is zero, so there is no current. When a field is applied, the electrons acquire a small average drift opposite to the field, so a net charge crosses each section and a current flows.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-current.exam-define",
          question: "Define electric current and state its SI unit.",
          modelAnswer: "Electric current is the rate of flow of net charge through a section: I = dQ/dt. Unit: ampere (1 A = 1 C s⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-current.exam-ar-scalar",
          question:
            "**Assertion (A):** Electric current is a scalar quantity.\n**Reason (R):** Currents meeting at a junction add algebraically, not by the laws of vector addition.",
          options: ar(0, [
            "Correct. Current has a sense along the wire, but combines like a scalar.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-current.exam-num",
          question: "How long must a current of 0.8 A flow to carry 5 × 10²⁰ electrons past a point?",
          modelAnswer: "Q = ne = 5 × 10²⁰ × 1.6 × 10⁻¹⁹ = 80 C.\nt = Q/I = 80/0.8 = 100 s.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-current.exam-varying",
          question: "The charge through a wire varies as Q = 4t² + 2t coulombs (t in seconds). The current at t = 2 s is:",
          options: [
            { text: "18 A", correct: true, feedback: "Yes. I = dQ/dt = 8t + 2 = 18 A." },
            { text: "20 A", feedback: "That's Q at t = 2 s, not dQ/dt." },
            { text: "10 A", feedback: "Differentiate: 8t + 2." },
            { text: "16 A", feedback: "Don't drop the 2 from the 2t term." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electric current", meaning: "Net charge crossing a section per unit time; unit ampere (C s⁻¹)." }],
      formulas: [
        { tex: "I = \\frac{dQ}{dt}", note: "Steady current: I = Q/t." },
        { tex: "n = \\frac{Q}{e}", note: "Number of electrons." },
      ],
      points: [
        "Current direction = direction of positive charge flow; electrons move the other way.",
        "Random motion gives no net current; a field gives a drift.",
        "In one path, steady current is the same at every section.",
        "Current is a scalar.",
      ],
      mistakes: ["Don't think a thin section carries less current."],
      examTips: ["For varying charge, differentiate Q(t)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-current.p-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A steady current of 2 A flows for 3 s. The charge that passes is",
      "options": [
        {
          "text": "5 C",
          "feedback": "Multiply I by t."
        },
        {
          "text": "1.5 C",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "6 C",
          "correct": true,
          "feedback": "Q = It."
        },
        {
          "text": "0.67 C",
          "feedback": "Q = It."
        }
      ]
    },
    {
      "id": "electric-current.p-electrons-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "5 × 10¹⁸ electrons pass a section of a wire every second. Find the current and the charge that passes in one minute.",
      "modelAnswer": "The current is I = ne/t = 5 × 10¹⁸ × 1.6 × 10⁻¹⁹ = 0.8 A.\nThe charge in one minute is Q = It = 0.8 × 60 = 48 C."
    },
  ],
  // practice-bank:end
};
