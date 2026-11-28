import type { Topic } from "../../schema";
import { ar } from "../shared";

export const faradayExperiments: Topic = {
  id: "faraday-experiments",
  title: "The experiments of Faraday and Henry",
  summary: "Currents make magnetic fields. Can magnetic fields make currents? Yes, but only while something is changing.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A coil is connected to a sensitive galvanometer. A bar magnet sits motionless inside the coil."],
      question: {
        kind: "mcq",
        id: "faraday-experiments.still",
        question: "Does the galvanometer show a current?",
        options: [
          { text: "No: a current appears only while the magnet is moving", correct: true, feedback: "Yes. It's the change that matters, not the field itself." },
          { text: "Yes, a steady current, because the magnet's field passes through the coil", feedback: "A steady field through the coil induces nothing." },
          { text: "Yes, but only with a very strong magnet", feedback: "Even a strong stationary magnet induces nothing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Experiment 1.** Push the north pole of a magnet towards a coil: the galvanometer deflects. Pull it away: it deflects the other way. Hold it still: nothing. Move it faster: a bigger deflection.",
        "Moving the coil towards a stationary magnet works just as well. Only the **relative motion** matters.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "faraday-experiments.south",
        question: "Now you push the south pole towards the coil instead of the north pole. The galvanometer:",
        options: [
          { text: "deflects the opposite way to the north-pole case", correct: true, feedback: "Yes. Reversing the field reverses the induced current." },
          { text: "deflects the same way", feedback: "The direction depends on which pole approaches." },
          { text: "doesn't deflect", feedback: "Any approaching pole induces a current." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Experiment 2.** Replace the magnet with a second coil carrying a steady current. Moving either coil relative to the other induces a current, just like the magnet did.",
        "**Experiment 3.** Keep both coils still. Switch the current in the second coil on: a brief deflection. Off: a brief deflection the other way. Steady current: nothing. Putting an iron rod through both coils makes the effect much bigger.",
      ],
    },
    {
      type: "name-it",
      term: "Electromagnetic induction",
      statement:
        "An emf, and hence a current in a closed circuit, is induced in a coil whenever the magnetic field linked with it **changes**, whether by moving a magnet, moving the coil, or changing a current nearby. This is electromagnetic induction, discovered by Faraday and, independently, by Henry around 1830.",
    },
    {
      type: "trap",
      messages: ["A student says: “The current in the coil is caused by the magnet's field passing through it.”"],
      question: {
        kind: "mcq",
        id: "faraday-experiments.change",
        question: "What's missing from this?",
        options: [
          {
            text: "The field must be changing: a steady field through a still coil induces nothing",
            correct: true,
            feedback: "Yes. Induction needs a change in the field linked with the coil.",
          },
          { text: "Nothing: any field causes a current", feedback: "The stationary-magnet experiment shows otherwise." },
          { text: "The coil must be made of iron", feedback: "A copper coil works fine." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "faraday-experiments.explain",
      prompt: "Describe Faraday's experiments on electromagnetic induction and state what they show.",
      modelAnswer:
        "When a magnet is moved towards or away from a coil connected to a galvanometer, the galvanometer deflects, in opposite directions for approach and withdrawal; there is no deflection when the magnet is at rest, and faster motion gives a larger deflection. Moving a current-carrying coil relative to the first coil has the same effect. With both coils at rest, switching the current in one coil on or off gives a brief deflection in the other, but a steady current gives none; an iron rod through the coils increases the effect. These experiments show that an emf is induced in a coil whenever the magnetic field linked with it changes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "faraday-experiments.exam-steady",
          question: "Does a steady current in one coil induce a current in a nearby coil at rest? Why?",
          modelAnswer: "No: the field linked with the second coil doesn't change, so no emf is induced.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "faraday-experiments.exam-ar-iron",
          question:
            "**Assertion (A):** Inserting an iron rod through two coils increases the current induced in one when the current in the other is switched on.\n**Reason (R):** The iron greatly increases the magnetic field linked with the coils, so its change is larger.",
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
          id: "faraday-experiments.exam-ways",
          question: "Give two different ways of inducing a current in a coil connected to a galvanometer.",
          modelAnswer: "Move a magnet (or the coil) so that their relative position changes.\nChange the current in a nearby coil, for example by switching it on or off.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "faraday-experiments.exam-both",
          question: "A magnet and a coil move in the same direction with the same velocity. The induced current is:",
          options: [
            { text: "zero", correct: true, feedback: "Yes. There's no relative motion, so the linked field doesn't change." },
            { text: "maximum", feedback: "Only relative motion counts." },
            { text: "steady and non-zero", feedback: "Nothing changes for the coil." },
            { text: "alternating", feedback: "There's no change at all." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "A current is induced only while the linked magnetic field changes.",
        "Relative motion of magnet and coil, or a changing current nearby, both work.",
        "Faster change: larger induced current; reversed change: reversed current.",
        "An iron core increases the effect.",
      ],
      mistakes: ["A steady field through a still coil induces nothing."],
      examTips: ["Describe each experiment: what's done, what's seen, what it shows."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "faraday-experiments.p-magnet-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student connects a coil to a sensitive galvanometer with its zero in the middle of the scale. The student pushes the north pole of a bar magnet into the coil, holds it still inside, and then pulls it out.",
      "parts": [
        {
          "kind": "mcq",
          "id": "faraday-experiments.p-magnet-e-1",
          "question": "While the magnet is pushed in, the needle",
          "options": [
            {
              "text": "deflects to one side",
              "correct": true,
              "feedback": "The flux through the coil is increasing."
            },
            {
              "text": "deflects both ways alternately",
              "feedback": "It deflects one way while the flux increases."
            },
            {
              "text": "deflects only if the magnet touches the coil",
              "feedback": "Contact isn't needed."
            },
            {
              "text": "stays at zero",
              "feedback": "The flux is changing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-experiments.p-magnet-e-2",
          "question": "While the magnet is held still inside the coil, the needle",
          "options": [
            {
              "text": "stays deflected",
              "feedback": "A steady flux induces nothing."
            },
            {
              "text": "deflects further",
              "feedback": "Nothing is changing."
            },
            {
              "text": "returns to zero",
              "correct": true,
              "feedback": "No change in flux, no emf."
            },
            {
              "text": "oscillates",
              "feedback": "Nothing is changing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-experiments.p-magnet-e-3",
          "question": "As the magnet is pulled out, the needle",
          "options": [
            {
              "text": "stays at zero",
              "feedback": "The flux is changing."
            },
            {
              "text": "deflects only if pulled out slowly",
              "feedback": "Any change works; faster gives more."
            },
            {
              "text": "deflects the opposite way",
              "correct": true,
              "feedback": "The flux now decreases."
            },
            {
              "text": "deflects the same way",
              "feedback": "Decreasing flux reverses the current."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "faraday-experiments.p-magnet-e-4",
          "question": "Moving the magnet faster",
          "options": [
            {
              "text": "gives a smaller deflection",
              "feedback": "Faster change, larger emf."
            },
            {
              "text": "makes no difference",
              "feedback": "Rate matters."
            },
            {
              "text": "reverses the deflection",
              "feedback": "Direction depends on in or out, not speed."
            },
            {
              "text": "gives a larger deflection",
              "correct": true,
              "feedback": "The emf depends on the rate of change of flux."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
