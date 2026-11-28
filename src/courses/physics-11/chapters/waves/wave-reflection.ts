import type { Topic } from "../../schema";
import { ar } from "../shared";

export const waveReflection: Topic = {
  id: "wave-reflection",
  title: "Reflection of waves",
  summary: "Send a bump along a rope tied to a wall and it comes back upside down. Tie it to a sliding ring and it doesn't.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["You send an upward pulse along a rope whose far end is tied firmly to a wall."],
      question: {
        kind: "mcq",
        id: "wave-reflection.fixed",
        question: "What comes back?",
        options: [
          {
            text: "A downward pulse: it's inverted",
            correct: true,
            feedback: "Yes. The pulse pulls the wall up; the wall pulls back down on the rope (Newton's third law), sending back an inverted pulse.",
          },
          { text: "An upward pulse, the same as before", feedback: "That happens at a free end. A fixed end inverts it." },
          { text: "Nothing: the wall absorbs it", feedback: "A rigid wall can't absorb much energy, so the pulse is reflected." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A tied end can't move. As the upward pulse arrives, it pulls up on the wall; the wall pulls back down on the rope (third law) and sends a downward pulse back.",
      ],
    },
    {
      type: "name-it",
      term: "Reflection at a boundary",
      statement:
        "At a **rigid** boundary the displacement must stay zero, so the reflected wave is inverted: a phase change of $\\pi$. At a **free** (open) boundary, like a ring sliding on a rod or the open end of a pipe, the wave reflects with no phase change.",
      formula: "\\text{rigid: } y_r = -a\\sin(kx + \\omega t), \\qquad \\text{free: } y_r = a\\sin(kx + \\omega t)",
    },
    {
      type: "predict",
      messages: ["Now the rope's end is tied to a light ring that slides freely up and down a smooth vertical rod."],
      question: {
        kind: "mcq",
        id: "wave-reflection.free",
        question: "What happens at the end as the pulse arrives?",
        options: [
          { text: "The ring flips up to twice the pulse height, and an upright pulse returns", correct: true, feedback: "Yes. Incident and reflected pulses add at a free end, so the displacement there doubles momentarily." },
          { text: "The end stays still and an inverted pulse returns", feedback: "That's the fixed end. A free end moves and reflects without inversion." },
          { text: "The ring slides off and no pulse returns", feedback: "The pulse is still reflected, upright this time." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You clap once, standing in front of a tall cliff. The echo returns 2.0 s later. Sound travels at 340 m/s."],
      question: {
        kind: "mcq",
        id: "wave-reflection.echo",
        question: "How far away is the cliff?",
        options: [
          { text: "340 m", correct: true, feedback: "Yes. The sound goes there and back: $2d = 340 \\times 2.0$, so $d = 340$ m." },
          { text: "680 m", feedback: "That's the total distance travelled, there and back." },
          { text: "170 m", feedback: "In 2.0 s sound travels 680 m, half of which is the distance to the cliff: 340 m." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A ship's sonar sends a pulse straight down. The echo from the sea bed returns 0.80 s later. Sound travels at 1500 m s⁻¹ in sea water. How deep is the sea?",
      steps: [
        "In 0.80 s the sound goes down **and** back up: distance $= 1500 \\times 0.80 = 1200$ m.",
        "The depth is half of that.",
      ],
      answer: "600 m.",
    },
    {
      type: "explain-it",
      id: "wave-reflection.explain-pi",
      prompt: "Use the principle of superposition to explain why a wave reflected at a rigid end is inverted.",
      modelAnswer:
        "At a rigid end the string can't move, so the total displacement there must be zero at every instant. The total is the sum of the incident and reflected waves at that point. For this sum to be zero always, the reflected wave must be equal and opposite to the incident wave there, which means it is inverted: a phase change of $\\pi$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "wave-reflection.exam-phase",
          question: "What is the phase change on reflection at (a) a rigid boundary, (b) an open boundary?",
          modelAnswer: "(a) $\\pi$ (180°). (b) Zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "wave-reflection.exam-ar-node",
          question:
            "**Assertion (A):** The fixed end of a string always has zero displacement.\n**Reason (R):** At a rigid boundary, the incident and reflected waves are always equal and opposite there.",
          options: ar(0, [
            "Correct. Inverted reflection makes them cancel at the end.",
            "R gives the reason, so it does explain A.",
            "R is true.",
            "A is true: a fixed end can't move.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "wave-reflection.exam-partial",
          question: "What happens when a wave on a light string reaches a joint with a much heavier string?",
          modelAnswer: "Part of the wave is transmitted into the heavier string and part is reflected. Because the heavier string acts almost like a rigid boundary, the reflected part is inverted.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "wave-reflection.exam-bat",
          question: "A bat emits a pulse and hears its echo from a wall 0.10 s later. Sound travels at 340 m/s. The wall is:",
          options: [
            { text: "17 m away", correct: true, feedback: "Yes. $2d = 340 \\times 0.10 = 34$ m." },
            { text: "34 m away", feedback: "That's the round trip." },
            { text: "3400 m away", feedback: "Multiply by the time, 0.10 s, not divide." },
            { text: "8.5 m away", feedback: "Only halve once, for the round trip." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principle of superposition", meaning: "When two or more waves overlap, the resultant displacement at any point is the algebraic sum of the displacements due to each wave." },
        { term: "Standing (stationary) wave", meaning: "The wave pattern formed when two identical waves travelling in opposite directions superpose; it has fixed nodes and antinodes." },
        { term: "Node and antinode", meaning: "A node is a point of zero amplitude in a standing wave; an antinode is a point of maximum amplitude." },
      ],
      points: [
        "Rigid boundary: reflected wave inverted (phase change $\\pi$); the end is a node.",
        "Free boundary: no phase change; the end is an antinode.",
        "Partial reflection and transmission at a boundary between media.",
        "Echo: distance $= vt/2$.",
      ],
      mistakes: [
        "Don't forget the phase change of $\\pi$ at a rigid end.",
      ],
      examTips: [
        "Write the reflected wave with the right sign.",
        "Halve the echo time for the one-way distance.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-reflection.p-rigid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When a wave on a string is reflected from a rigid support, it undergoes a phase change of",
      "options": [
        {
          "text": "$2\\pi$",
          "feedback": "A $2\\pi$ change would be the same as no change; the pulse is in fact inverted."
        },
        {
          "text": "$\\pi/2$",
          "feedback": "The phase change at a rigid boundary is a full $\\pi$."
        },
        {
          "text": "zero",
          "feedback": "No phase change happens at a free end, not a rigid one."
        },
        {
          "text": "$\\pi$ (the reflected pulse is inverted)",
          "correct": true,
          "feedback": "The fixed end must stay at rest, so the reflection comes back upside down."
        }
      ]
    },
    {
      "id": "wave-reflection.p-rules",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How is a wave pulse on a string reflected (a) at a rigid boundary, (b) at a free boundary? (c) What is an echo?",
      "modelAnswer": "(a) At a rigid boundary the reflected pulse is inverted, a phase change of $\\pi$, and the boundary is a node.\n(b) At a free boundary the reflected pulse is not inverted (no phase change), and the boundary is an antinode.\n(c) An echo is sound reflected from a large surface, such as a cliff or wall, and heard separately from the original sound."
    },
    {
      "id": "wave-reflection.p-ar-inverted",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A pulse reflected from the fixed end of a string comes back inverted.\n**Reason (R):** The fixed end cannot move, so it must be a node.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The reflected pulse must cancel the incoming one there."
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
