import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lenzLaw: Topic = {
  id: "lenz-law",
  title: "Lenz's law and conservation of energy",
  summary: "Induced currents always fight the change that made them. If they didn't, you could get energy for free.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You push the north pole of a magnet towards a coil, inducing a current."],
      question: {
        kind: "mcq",
        id: "lenz-law.face",
        question: "What does the face of the coil nearest the magnet become?",
        options: [
          {
            text: "A north pole, repelling the approaching magnet",
            correct: true,
            feedback: "Yes. The induced current opposes the increase in flux.",
          },
          { text: "A south pole, attracting the magnet in", feedback: "Then the magnet would speed up by itself: free energy." },
          { text: "Neither: induced currents don't make poles", feedback: "Any current loop has a north and a south face." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Lenz's law",
      statement:
        "The direction of an induced current is always such that it **opposes the change in magnetic flux** that produced it. This is the meaning of the minus sign in ε = −N dΦ/dt.",
    },
    {
      type: "chat",
      messages: [
        "Bring a north pole closer: flux into the coil increases, so the coil makes its near face a north pole to push back. The current flows anticlockwise as seen from the magnet.",
        "Pull the north pole away: flux decreases, so the coil makes its near face a south pole to pull the magnet back. The current reverses.",
        "Note: it opposes the **change**, not the field itself.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "lenz-law.away",
        question: "The north pole of a magnet is moved away from a coil. As seen from the magnet, the induced current in the near face flows:",
        options: [
          { text: "clockwise, making that face a south pole", correct: true, feedback: "Yes. It attracts the retreating magnet, opposing the decrease." },
          { text: "anticlockwise, making that face a north pole", feedback: "That's for an approaching north pole." },
          { text: "not at all", feedback: "A decreasing flux induces a current too." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why must it oppose? Suppose the coil's near face became a **south** pole as the north pole approached. It would attract the magnet, which would speed up, increasing the current, which would attract it even more, and so on. You'd get growing kinetic energy and electrical energy from a single push.",
        "That breaks conservation of energy. In reality you must **do work** pushing the magnet against the repulsion, and that work becomes the electrical energy (and then heat) in the coil.",
      ],
    },
    {
      type: "trap",
      messages: ["A magnet is dropped through a long vertical copper tube (not magnetic)."],
      question: {
        kind: "mcq",
        id: "lenz-law.tube",
        question: "How does it fall, compared with a dropped brass weight of the same mass?",
        options: [
          {
            text: "Much more slowly: induced currents in the copper oppose its motion",
            correct: true,
            feedback: "Yes. The tube's induced currents make poles that brake the magnet.",
          },
          { text: "The same, since copper isn't magnetic", feedback: "Copper conducts, so currents are induced in it." },
          { text: "Faster, pulled by the copper", feedback: "Lenz's law says the effect opposes the motion." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "lenz-law.explain",
      prompt: "State Lenz's law and show that it follows from conservation of energy.",
      modelAnswer:
        "Lenz's law states that the direction of an induced current is such that it opposes the change in magnetic flux that produces it. When the north pole of a magnet approaches a coil, the induced current makes the near face of the coil a north pole, which repels the magnet; when the magnet is withdrawn, the near face becomes a south pole, attracting it. If the induced current instead aided the change, the magnet would be attracted, speed up, and induce ever larger currents without any work being done, creating energy from nothing. Since energy is conserved, the induced current must oppose the change, and the mechanical work done against this opposition is converted into electrical energy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "lenz-law.exam-state",
          question: "State Lenz's law.",
          modelAnswer: "The induced current flows in a direction that opposes the change in flux that produces it.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "lenz-law.exam-ar-energy",
          question:
            "**Assertion (A):** Work must be done to push a magnet towards a closed coil.\n**Reason (R):** The current induced in the coil opposes the motion of the magnet.",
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
          id: "lenz-law.exam-open",
          question: "A magnet is pushed towards a coil whose ends are not connected. Is an emf induced? Is a current? Is work needed against magnetic forces?",
          modelAnswer: "An emf is induced, since the flux through the coil changes.\nNo current flows in an open circuit, so there is no opposing force and no extra work is needed.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "lenz-law.exam-ring",
          question: "A metal ring sits on top of a vertical coil with an iron core. When a current is switched on in the coil, the ring:",
          options: [
            { text: "jumps up, repelled by the coil", correct: true, feedback: "Yes. The induced current opposes the rising flux, so the ring's field opposes the coil's." },
            { text: "is pulled down onto the coil", feedback: "That would aid the change." },
            { text: "stays still", feedback: "A large current is induced in the ring." },
            { text: "starts spinning", feedback: "The force is vertical repulsion." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Induced current opposes the change in flux (the minus sign in Faraday's law).",
        "N pole approaching: near face N (anticlockwise seen from magnet). N pole receding: near face S.",
        "Follows from conservation of energy: work done against the opposition becomes electrical energy.",
        "Open circuit: emf but no current, so no opposing force.",
      ],
      mistakes: ["It opposes the change, not the field itself."],
      examTips: ["Say what changes (flux up or down), then what the coil does to oppose it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "lenz-law.p-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Lenz's law is a consequence of the conservation of",
      "options": [
        {
          "text": "charge",
          "feedback": "That's behind Kirchhoff's junction rule."
        },
        {
          "text": "energy",
          "correct": true,
          "feedback": "An induced current aiding the change would create energy from nothing."
        },
        {
          "text": "momentum",
          "feedback": "It's about energy."
        },
        {
          "text": "mass",
          "feedback": "It's about energy."
        }
      ]
    },
    {
      "id": "lenz-law.p-cases-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Using Lenz's law, state the polarity of the near face of a coil when (a) the north pole of a magnet approaches it, (b) the north pole moves away, (c) the south pole approaches.",
      "modelAnswer": "(a) The near face becomes a north pole, repelling the approaching north pole and opposing the increase in flux.\n(b) The near face becomes a south pole, attracting the retreating north pole and opposing the decrease in flux.\n(c) The near face becomes a south pole, repelling the approaching south pole."
    },
    {
      "id": "lenz-law.p-laws-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State Faraday's and Lenz's laws of electromagnetic induction. Write Faraday's law as an equation and explain the minus sign. Show that Lenz's law follows from conservation of energy.",
      "modelAnswer": "Faraday's law: the emf induced in a circuit equals the rate of change of magnetic flux linked with it.\nFor a coil of N turns, ε = −N dΦ/dt; the minus sign expresses Lenz's law.\nLenz's law: the induced current flows in a direction that opposes the change in flux producing it.\nIf the induced current aided the change, a magnet pushed towards a coil would be attracted further in, gaining speed and inducing larger currents without any work being done.\nThat would create energy from nothing; so the current must oppose the change, and the work done against this opposition becomes electrical energy."
    },
    {
      "id": "lenz-law.p-ar-aid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** An induced current always flows so as to aid the change in flux producing it.\n**Reason (R):** Lenz's law is a consequence of conservation of charge.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: it opposes the change."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. It opposes the change, and Lenz's law follows from conservation of energy."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "lenz-law.p-examples-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Lenz's law and explain it with the example of a magnet approaching and leaving a coil. Explain why a magnet dropped through a vertical copper tube falls slowly, and why an emf but no opposing force arises when the coil's circuit is open.",
      "modelAnswer": "Lenz's law: an induced current flows in the direction that opposes the change in flux that produces it.\nAs a north pole approaches a coil, the flux increases and the near face becomes a north pole, repelling the magnet; as it leaves, the near face becomes a south pole, attracting it back.\nIn a copper tube, the falling magnet changes the flux through the rings of the tube, inducing currents that oppose its motion, so it falls slowly, its energy becoming heat.\nWith an open circuit, the changing flux still induces an emf, but no current can flow.\nWith no current, there is no opposing magnetic force, and no extra work is needed to move the magnet."
    },
    {
      "id": "lenz-law.p-ring-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An aluminium ring rests on top of a vertical coil with an iron core. Explain why the ring jumps up when the current in the coil is switched on, and why a ring with a cut in it doesn't.",
      "modelAnswer": "Switching on the current makes the flux through the ring increase rapidly, inducing a current in the ring.\nBy Lenz's law, the ring's current opposes the increase, so its magnetic field is opposite to the coil's, and the ring is repelled and jumps up.\nIn a cut ring an emf is induced but no current can flow, so there is no repulsive force and the ring doesn't jump."
    },
  ],
  // practice-bank:end
};
