import type { Topic } from "../../schema";
import { ar } from "../shared";

export const periodicMotion: Topic = {
  id: "periodic-motion",
  title: "Periodic and oscillatory motion",
  summary: "Your heartbeat, a swing, the Earth's orbit: all repeat. Only some of them go back and forth.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["The Earth goes round the Sun once a year. A child on a swing goes back and forth every 3 seconds."],
      question: {
        kind: "mcq",
        id: "periodic-motion.earth-swing",
        question: "Which statement is right?",
        options: [
          {
            text: "Both are periodic, but only the swing is oscillatory",
            correct: true,
            feedback: "Yes. Both repeat at regular intervals. Only the swing moves to and fro about a mean (equilibrium) position.",
          },
          { text: "Both are oscillatory", feedback: "The Earth keeps going round in one direction; it doesn't move to and fro about a mean position." },
          { text: "Neither is periodic", feedback: "Both repeat at regular intervals, so both are periodic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Look around and you'll find motions that repeat: a clock's second hand, a ceiling fan, your heartbeat, the phases of the Moon. Any motion that repeats itself at regular intervals is **periodic**.",
        "Some of them go back and forth about a middle position: a swing, a guitar string, a boat bobbing on waves. Those are **oscillations**. The middle position is where the body would happily stay at rest.",
      ],
    },
    {
      type: "name-it",
      term: "Periodic motion, period and frequency",
      statement:
        "**Periodic motion** repeats itself at regular intervals. If the body moves to and fro about a mean position, it is **oscillatory**. The **period** $T$ is the smallest time after which the motion repeats; **frequency** $\\nu$ is the number of repetitions per second, in hertz (1 Hz = 1 s⁻¹).",
      formula: "\\nu = \\frac{1}{T}",
    },
    {
      type: "predict",
      messages: ["A resting heart beats 72 times a minute."],
      question: {
        kind: "mcq",
        id: "periodic-motion.heart",
        question: "What are its frequency and period?",
        options: [
          { text: "1.2 Hz; about 0.83 s", correct: true, feedback: "Yes. $\\nu = 72/60 = 1.2$ Hz, $T = 1/1.2 \\approx 0.83$ s." },
          { text: "72 Hz; 0.014 s", feedback: "Hertz means per second. 72 per minute is 1.2 per second." },
          { text: "0.83 Hz; 1.2 s", feedback: "That's swapped. Frequency is beats per second: 72/60." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A guitar string playing the note A vibrates 440 times a second. Find its period.",
      steps: [
        "Frequency is the number of oscillations each second: $\\nu = 440$ Hz.",
        "Period is the time for one oscillation, so $T = 1/\\nu = 1/440$ s.",
      ],
      answer: "$T \\approx 2.3 \\times 10^{-3}$ s, about 2.3 milliseconds.",
    },
    {
      type: "chat",
      messages: [
        "Every oscillation has an **equilibrium position** where the net force is zero. Pull the body away and a force pushes it back towards that position.",
        "The 'displacement' that oscillates needn't be a position. It can be the angle of a pendulum, the voltage in a circuit, or the pressure in a sound wave.",
        "Close to equilibrium, almost every restoring force is proportional to the displacement. That gives the simplest oscillation, **simple harmonic motion**, and it's why SHM turns up everywhere: springs, pendulums, atoms in a solid, the air in a flute.",
      ],
    },
    {
      type: "trap",
      messages: ["Consider $f(t) = \\sin\\omega t + \\cos\\omega t$."],
      question: {
        kind: "mcq",
        id: "periodic-motion.sum",
        question: "Is it periodic, and with what period?",
        options: [
          { text: "Yes, period $2\\pi/\\omega$", correct: true, feedback: "Yes. It equals $\\sqrt{2}\\sin(\\omega t + \\pi/4)$: a single sine wave, same period." },
          { text: "No: adding two functions destroys periodicity", feedback: "Both terms repeat every $2\\pi/\\omega$, so their sum does too." },
          { text: "Yes, period $\\pi/\\omega$", feedback: "Neither term repeats any sooner than $2\\pi/\\omega$." },
        ],
      },
      after: [
        "In fact any periodic function, however jagged, can be built from sines and cosines of periods $T$, $T/2$, $T/3$ and so on. That's why we study the sine-shaped case first: it's the building block of every oscillation.",
      ],
    },
    {
      type: "explain-it",
      id: "periodic-motion.explain-difference",
      prompt: "Every oscillatory motion is periodic, but not every periodic motion is oscillatory. Explain with examples.",
      modelAnswer:
        "Oscillatory motion is to-and-fro motion about a mean position that repeats at regular intervals, like a pendulum or a mass on a spring, so it is always periodic. But a motion can repeat without going back and forth: the Earth revolving round the Sun or the hands of a clock go round in one direction and return to the same position each period, so they are periodic but not oscillatory.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "periodic-motion.exam-period",
          question: "Define the period of a periodic motion.",
          modelAnswer: "The smallest time interval after which the motion repeats itself.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "periodic-motion.exam-ar-clock",
          question:
            "**Assertion (A):** The motion of a clock's hour hand is periodic but not oscillatory.\n**Reason (R):** It repeats every 12 hours but does not move to and fro about a mean position.",
          options: ar(0, [
            "Correct. Regular repetition makes it periodic; no to-and-fro means not oscillatory.",
            "R spells out exactly why A is true, so it does explain it.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "periodic-motion.exam-classify",
          question: "Classify as periodic or not, and if periodic, as oscillatory or not: (a) a swimmer doing laps back and forth at varying speed, (b) a freely suspended bar magnet displaced and released, (c) a rotating fan blade.",
          modelAnswer:
            "(a) Not periodic: the time for each lap varies.\n(b) Periodic and oscillatory: it swings about its N–S equilibrium direction.\n(c) Periodic (constant speed) but not oscillatory: it rotates in one direction.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "periodic-motion.exam-not-periodic",
          question: "Which of these is NOT periodic?",
          options: [
            { text: "$e^{-\\omega t}$", correct: true, feedback: "Yes. It decreases steadily and never repeats." },
            { text: "$\\sin^2\\omega t$", feedback: "It repeats every $\\pi/\\omega$." },
            { text: "$\\cos\\omega t + \\cos 2\\omega t$", feedback: "It repeats every $2\\pi/\\omega$." },
            { text: "$\\sin\\omega t - \\cos\\omega t$", feedback: "It's $\\sqrt 2\\sin(\\omega t - \\pi/4)$, periodic." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Periodic motion", meaning: "Motion that repeats at regular intervals." },
        { term: "Oscillatory motion", meaning: "Periodic to-and-fro motion about a mean position." },
      ],
      formulas: [
        { tex: "\\nu = \\frac{1}{T}", note: "Frequency in hertz (s⁻¹).", units: "Hz = s⁻¹" },
      ],
      points: [
        "Every oscillation is periodic; not every periodic motion is oscillatory (Earth's orbit, clock hands).",
        "A restoring force acts towards the equilibrium position.",
        "Sums of sines/cosines with the same period are periodic; $e^{-\\omega t}$ is not.",
      ],
      mistakes: [
        "Don't call every periodic motion oscillatory.",
        "Don't confuse frequency (Hz) with angular frequency (rad s⁻¹).",
      ],
      examTips: [
        "Period is the smallest repeat time.",
        "Classify examples with reasons.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "periodic-motion.p-not-oscillatory",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these motions is periodic but **not** oscillatory?",
      "options": [
        {
          "text": "A vibrating guitar string",
          "feedback": "Each point of the string oscillates about its rest position."
        },
        {
          "text": "A mass bouncing on a spring",
          "feedback": "This is oscillatory (in fact SHM)."
        },
        {
          "text": "A swinging pendulum",
          "feedback": "A pendulum goes to and fro about its mean position, so it oscillates."
        },
        {
          "text": "The motion of the hands of a clock",
          "correct": true,
          "feedback": "It repeats every hour or every 12 hours, but it doesn't go to and fro about a mean position."
        }
      ]
    },
    {
      "id": "periodic-motion.p-50hz",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The period of an oscillation of frequency 50 Hz is",
      "options": [
        {
          "text": "2 s",
          "feedback": "1/50 = 0.02."
        },
        {
          "text": "0.2 s",
          "feedback": "1/50 = 0.02."
        },
        {
          "text": "0.02 s",
          "correct": true,
          "feedback": "T = 1/ν = 1/50."
        },
        {
          "text": "50 s",
          "feedback": "Period is the reciprocal of frequency."
        }
      ]
    },
    {
      "id": "periodic-motion.p-periodic-vs-osc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between periodic motion and oscillatory motion, with an example of each.",
      "modelAnswer": "Periodic motion is any motion that repeats itself after equal intervals of time, such as the Earth going round the Sun.\nOscillatory motion is periodic motion to and fro about a mean position, such as a swinging pendulum; every oscillation is periodic, but not every periodic motion is an oscillation."
    },
    {
      "id": "periodic-motion.p-mean-restoring",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are the mean position and the restoring force of an oscillating body? Give one example each of oscillatory motion and of periodic motion that is not oscillatory.",
      "modelAnswer": "The mean position is the equilibrium position, where no net force acts on the body, and about which it oscillates.\nThe restoring force is the force that always acts towards the mean position, pulling the body back whenever it is displaced.\nA swinging pendulum is oscillatory; the Earth spinning on its axis is periodic but not oscillatory, since it does not go to and fro."
    },
    {
      "id": "periodic-motion.p-ar-periodic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Every oscillatory motion is periodic.\n**Reason (R):** Every periodic motion is oscillatory.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: the Earth's spin is periodic but not oscillatory."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "periodic-motion.p-case-periodic",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A periodic motion repeats itself after equal intervals of time. An oscillatory motion is a periodic to-and-fro motion about a mean position, where the net force is zero. A restoring force always pulls the body back towards the mean position.",
      "parts": [
        {
          "kind": "mcq",
          "id": "periodic-motion.p-case-periodic-1",
          "question": "Which motion is periodic but not oscillatory?",
          "options": [
            {
              "text": "The Earth spinning on its axis",
              "correct": true,
              "feedback": "It repeats but doesn't go to and fro."
            },
            {
              "text": "A vibrating guitar string",
              "feedback": "That oscillates."
            },
            {
              "text": "A mass bouncing on a spring",
              "feedback": "That oscillates."
            },
            {
              "text": "A swinging pendulum",
              "feedback": "That oscillates."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "periodic-motion.p-case-periodic-2",
          "question": "At the mean position, the net force on the body is",
          "options": [
            {
              "text": "equal to its weight",
              "feedback": "It's zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "That defines the mean position."
            },
            {
              "text": "largest",
              "feedback": "That's at the extremes."
            },
            {
              "text": "directed away from the centre",
              "feedback": "It's zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "periodic-motion.p-case-periodic-3",
          "question": "The restoring force always points",
          "options": [
            {
              "text": "upwards",
              "feedback": "It points towards the mean position."
            },
            {
              "text": "towards the mean position",
              "correct": true,
              "feedback": "It pulls the body back."
            },
            {
              "text": "along the velocity",
              "feedback": "It points to the mean position."
            },
            {
              "text": "away from the mean position",
              "feedback": "That would push it away."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "periodic-motion.p-case-periodic-4",
          "question": "A heartbeat of 72 beats per minute has a period of about",
          "options": [
            {
              "text": "72 s",
              "feedback": "Divide 60 by 72."
            },
            {
              "text": "0.83 s",
              "correct": true,
              "feedback": "60 ÷ 72."
            },
            {
              "text": "0.014 s",
              "feedback": "60/72 ≈ 0.83."
            },
            {
              "text": "1.2 s",
              "feedback": "That's 72/60."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
