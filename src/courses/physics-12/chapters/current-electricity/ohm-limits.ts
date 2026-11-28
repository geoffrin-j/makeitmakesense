import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ohmLimits: Topic = {
  id: "ohm-limits",
  title: "Limitations of Ohm's law",
  summary: "Ohm's law isn't a law of nature like conservation of charge. Plenty of devices, from diodes to bulb filaments, refuse to follow a straight line.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["You reverse the battery connected to a diode. The current, which was a few milliamperes, drops almost to zero."],
      question: {
        kind: "mcq",
        id: "ohm-limits.diode",
        question: "Is the diode ohmic?",
        options: [
          { text: "No: its current depends on the direction of V, not just its size", correct: true, feedback: "Yes. An ohmic conductor gives the same size of current either way." },
          { text: "Yes, every conductor obeys Ohm's law", feedback: "Many materials and devices don't." },
          { text: "Yes, as long as the current is small", feedback: "The direction dependence breaks Ohm's law." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ohm's law says V ∝ I: a straight-line V–I graph through the origin. That works for metals at a steady temperature, but it fails in three ways:",
        "**1.** V stops being proportional to I: the graph curves. A filament bulb does this, because it heats up and its resistance rises.",
        "**2.** The relation depends on the sign of V: reversing V gives a different size of current. A diode does this.",
        "**3.** The relation is not unique: the same current can occur at more than one voltage. Gallium arsenide shows this.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ohm-limits.bulb",
        question: "For a filament bulb, how does the V–I graph look as V increases?",
        options: [
          {
            text: "It curves: each extra volt gives less extra current, as the filament heats up",
            correct: true,
            feedback: "Yes. The resistance rises with temperature.",
          },
          { text: "A straight line through the origin", feedback: "That's an ohmic conductor at constant temperature." },
          { text: "It curves the other way: current rises faster and faster", feedback: "Heating raises R, so I grows more slowly." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ohmic and non-ohmic conductors",
      statement:
        "Conductors that obey V = IR with constant R (a straight-line V–I graph through the origin) are **ohmic**. Others are **non-ohmic**: diodes, transistors, thermistors, electrolytes and gallium arsenide. For them we can still define R = V/I at a point, but it isn't constant.",
    },
    {
      type: "trap",
      messages: ["A student says: “Ohm's law is a basic law of nature, so all conductors must obey it.”"],
      question: {
        kind: "mcq",
        id: "ohm-limits.law",
        question: "What's wrong with this?",
        options: [
          {
            text: "Ohm's law is an empirical rule that holds only for some materials under some conditions",
            correct: true,
            feedback: "Yes. It's a useful description of metals at steady temperature.",
          },
          { text: "Nothing: it's always true", feedback: "Diodes and gallium arsenide break it." },
          { text: "Ohm's law is only for AC circuits", feedback: "It's not about AC or DC." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ohm-limits.explain",
      prompt: "Describe the ways in which Ohm's law can fail, with an example of each.",
      modelAnswer:
        "First, V may stop being proportional to I, so that the V–I graph is a curve; for example, the filament of a bulb heats up as the current rises and its resistance increases. Second, the relation between V and I may depend on the sign of V; a diode passes a large current in one direction and almost none when the voltage is reversed. Third, the relation may not be unique, so that the same current occurs at more than one value of V; gallium arsenide shows this.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ohm-limits.exam-example",
          question: "Name one device that does not obey Ohm's law.",
          modelAnswer: "A semiconductor diode (or a filament bulb, thermistor or transistor).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ohm-limits.exam-ar-diode",
          question:
            "**Assertion (A):** A semiconductor diode is a non-ohmic device.\n**Reason (R):** The current through a diode depends on the direction of the applied voltage.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ohm-limits.exam-graph",
          question: "Sketch and compare the V–I graphs of a metal wire at constant temperature and a filament bulb.",
          modelAnswer: "For the metal wire at constant temperature, the V–I graph is a straight line through the origin, so R is constant.\nFor the filament bulb, the graph curves so that the current grows more slowly as V rises, since its resistance increases as it heats.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ohm-limits.exam-slope",
          question: "On a V–I graph (V on the y-axis) of an ohmic conductor, the slope gives:",
          options: [
            { text: "its resistance", correct: true, feedback: "Yes. V = IR." },
            { text: "its conductance", feedback: "That's the slope of I against V." },
            { text: "its resistivity", feedback: "You'd also need its dimensions." },
            { text: "the power", feedback: "Power is VI, not V/I." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Ohm's law fails if (1) V–I is non-linear, (2) it depends on the sign of V, (3) it isn't unique.",
        "Examples: filament bulb (1), diode (2), GaAs (3).",
        "Ohmic: straight-line V–I through the origin.",
      ],
      mistakes: ["Ohm's law is empirical, not universal."],
      examTips: ["Give one example per type of failure."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ohm-limits.p-fail-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways in which a device can fail to obey Ohm's law, with an example of each.",
      "modelAnswer": "The V–I relation may be non-linear, as in a filament bulb whose resistance rises as it heats up.\nThe current may depend on the direction of V, as in a diode, which conducts well only one way."
    },
  ],
  // practice-bank:end
};
