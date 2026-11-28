import type { Topic } from "../../schema";
import { ar } from "../shared";

export const waveTypes: Topic = {
  id: "wave-types",
  title: "Transverse and longitudinal waves",
  summary: "A Mexican wave travels round a stadium while every fan stays in their seat. Waves carry energy, not stuff.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["At a cricket match, the crowd does a Mexican wave. It races all the way round the stadium."],
      question: {
        kind: "mcq",
        id: "wave-types.stadium",
        question: "How far does each spectator travel?",
        options: [
          {
            text: "Nowhere: they just stand up and sit down in their seats",
            correct: true,
            feedback: "Yes. The pattern travels; the people don't. A mechanical wave is a disturbance that moves through a medium while each part only oscillates about its place.",
          },
          { text: "Round the stadium with the wave", feedback: "Nobody leaves their seat. Only the pattern moves on." },
          { text: "A little way forward each time", feedback: "Each person ends up exactly where they started. The disturbance travels." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **mechanical wave** needs a medium, with elasticity (to pull displaced parts back) and inertia (so they overshoot). Each part oscillates and passes the motion on to its neighbour.",
        "Light and radio waves are different: electromagnetic waves need no medium and travel even through vacuum.",
      ],
    },
    {
      type: "name-it",
      term: "Transverse and longitudinal waves",
      statement:
        "**Transverse:** the medium's particles oscillate perpendicular to the direction of travel (waves on a string). Needs a medium that resists shear, so solids or strings. **Longitudinal:** particles oscillate along the direction of travel, forming compressions and rarefactions (sound). Possible in solids, liquids and gases.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wave-types.sound",
        question: "Sound travels through air. Which kind of wave is it?",
        options: [
          { text: "Longitudinal: air layers are pushed together and pulled apart along the direction of travel", correct: true, feedback: "Yes. A speaker cone pushes air forward and back, making compressions and rarefactions." },
          { text: "Transverse: the air moves up and down", feedback: "Air can't resist a shearing push, so it can't carry transverse waves. Sound is longitudinal." },
          { text: "Neither: sound is electromagnetic", feedback: "Sound is a mechanical wave and needs a medium; it can't cross a vacuum." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An earthquake sends two kinds of waves through the Earth: P-waves (longitudinal) and S-waves (transverse)."],
      question: {
        kind: "mcq",
        id: "wave-types.core",
        question: "S-waves never pass through the Earth's liquid outer core. Why?",
        options: [
          {
            text: "Liquids can't sustain shear, so they can't carry transverse waves",
            correct: true,
            feedback: "Yes. That's how seismologists first learned the outer core is liquid. P-waves (compressions) pass through.",
          },
          { text: "The core is too hot for any wave", feedback: "P-waves get through, so heat isn't the problem. Liquids just can't carry transverse waves." },
          { text: "S-waves are too slow to reach it", feedback: "They reach it but can't propagate through a liquid." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "wave-types.explain-medium",
      prompt: "Why can transverse waves travel along a stretched string but not through air?",
      modelAnswer:
        "In a transverse wave, each part of the medium is displaced sideways and must be pulled back by its neighbours. A stretched string (or a solid) resists sideways, shearing displacements, so the restoring force exists. Air, being a fluid, has no shear modulus: sideways displacements of one layer don't drag the next layer back. So air can carry only longitudinal waves (compressions and rarefactions).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "wave-types.exam-define",
          question: "Distinguish between transverse and longitudinal waves.",
          modelAnswer: "Transverse: particles oscillate perpendicular to the direction of propagation. Longitudinal: particles oscillate along the direction of propagation.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "wave-types.exam-ar-gas",
          question:
            "**Assertion (A):** Transverse waves cannot travel through gases.\n**Reason (R):** Gases have no shear modulus.",
          options: ar(0, [
            "Correct. No resistance to shear means no restoring force for sideways displacements.",
            "R is the reason, so it does explain A.",
            "R is true: fluids flow under shear.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "wave-types.exam-classify",
          question: "Classify as transverse or longitudinal: (a) a wave on a sitar string, (b) sound in water, (c) a pulse sent along a slinky by pushing one end forward.",
          modelAnswer: "(a) Transverse. (b) Longitudinal. (c) Longitudinal: the coils compress and spread along the slinky.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "wave-types.exam-transfer",
          question: "What is transferred from place to place by a mechanical wave?",
          options: [
            { text: "Energy (and the pattern of the disturbance), but not the medium", correct: true, feedback: "Yes. Each particle oscillates locally; energy moves on." },
            { text: "The medium itself", feedback: "The medium stays put on average. Think of the stadium wave." },
            { text: "Both energy and the medium", feedback: "Only energy and the disturbance travel." },
            { text: "Nothing: waves only exist where they start", feedback: "Waves carry energy: that's how sound reaches your ear." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Transverse wave", meaning: "Particles oscillate perpendicular to the direction of travel." },
        { term: "Longitudinal wave", meaning: "Particles oscillate along the direction of travel (compressions and rarefactions)." },
      ],
      points: [
        "Mechanical waves need a medium; they carry energy, not matter.",
        "Fluids carry only longitudinal waves (no shear modulus).",
        "Sound in air is longitudinal; waves on strings are transverse.",
        "S-waves don't cross Earth's liquid outer core.",
      ],
      mistakes: [
        "Don't say the medium travels with the wave.",
        "Don't say sound in air is transverse.",
      ],
      examTips: [
        "Give one example of each type.",
        "Explain with elasticity and inertia of the medium.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-types.p-sound-type",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Sound waves in air are",
      "options": [
        {
          "text": "both transverse and longitudinal",
          "feedback": "In air sound is purely longitudinal."
        },
        {
          "text": "transverse",
          "feedback": "Gases can't support the sideways (shear) vibration that transverse waves need."
        },
        {
          "text": "electromagnetic",
          "feedback": "Sound is a mechanical wave and needs a medium."
        },
        {
          "text": "longitudinal",
          "correct": true,
          "feedback": "The air particles vibrate along the direction the sound travels."
        }
      ]
    },
    {
      "id": "wave-types.p-transverse",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a transverse wave, the particles of the medium vibrate",
      "options": [
        {
          "text": "not at all",
          "feedback": "The particles vibrate about their mean positions."
        },
        {
          "text": "perpendicular to the direction the wave travels",
          "correct": true,
          "feedback": "Like a wave on a string."
        },
        {
          "text": "along the direction the wave travels",
          "feedback": "That's longitudinal."
        },
        {
          "text": "in circles",
          "feedback": "That's a water-surface wave, a mixture."
        }
      ]
    },
    {
      "id": "wave-types.p-l-vs-t",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two differences between transverse and longitudinal waves.",
      "modelAnswer": "In a transverse wave the particles vibrate perpendicular to the direction of travel, forming crests and troughs; in a longitudinal wave they vibrate along the direction of travel, forming compressions and rarefactions.\nTransverse mechanical waves travel only in solids (or on surfaces and strings), while longitudinal waves travel in solids, liquids and gases."
    },
    {
      "id": "wave-types.p-waves-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is a wave? (b) Distinguish between mechanical and electromagnetic waves. (c) Distinguish between transverse and longitudinal waves, with examples. (d) Which kinds can travel through solids, liquids and gases?",
      "modelAnswer": "(a) A wave is a disturbance that travels through a medium (or space), carrying energy from one place to another without carrying the medium along.\n(b) Mechanical waves, like sound and waves on strings, need a material medium; electromagnetic waves, like light, can travel through a vacuum.\n(c) In a transverse wave the particles vibrate perpendicular to the direction of travel, as on a stretched string.\nIn a longitudinal wave they vibrate along the direction of travel, as in sound waves in air.\n(d) Longitudinal waves can travel through solids, liquids and gases, but transverse mechanical waves need a medium that resists shear, so they travel through solids and along strings, but not through the body of a liquid or gas."
    },
    {
      "id": "wave-types.p-ar-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Sound cannot travel through a vacuum.\n**Reason (R):** Sound is a mechanical wave and needs a medium.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
    {
      "id": "wave-types.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In a transverse wave, particles vibrate perpendicular to the direction of travel, forming crests and troughs. In a longitudinal wave, they vibrate along the direction of travel, forming compressions and rarefactions. Mechanical waves need a medium; electromagnetic waves don't.",
      "parts": [
        {
          "kind": "mcq",
          "id": "wave-types.p-case-types-1",
          "question": "Sound in air is",
          "options": [
            {
              "text": "electromagnetic",
              "feedback": "Sound needs a medium."
            },
            {
              "text": "both",
              "feedback": "In air it's longitudinal."
            },
            {
              "text": "longitudinal",
              "correct": true,
              "feedback": "Air vibrates along the direction of travel."
            },
            {
              "text": "transverse",
              "feedback": "Gases can't carry transverse waves."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-types.p-case-types-2",
          "question": "A wave on a stretched guitar string is",
          "options": [
            {
              "text": "longitudinal",
              "feedback": "The string moves perpendicular to the wave."
            },
            {
              "text": "neither",
              "feedback": "It's transverse."
            },
            {
              "text": "electromagnetic",
              "feedback": "It's mechanical."
            },
            {
              "text": "transverse",
              "correct": true,
              "feedback": "The string moves sideways."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-types.p-case-types-3",
          "question": "Compressions and rarefactions occur in",
          "options": [
            {
              "text": "transverse waves",
              "feedback": "Those have crests and troughs."
            },
            {
              "text": "all waves",
              "feedback": "Only longitudinal waves."
            },
            {
              "text": "light waves",
              "feedback": "Light is transverse."
            },
            {
              "text": "longitudinal waves",
              "correct": true,
              "feedback": "Regions of high and low pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-types.p-case-types-4",
          "question": "Which can travel through a vacuum?",
          "options": [
            {
              "text": "Sound",
              "feedback": "Sound needs a medium."
            },
            {
              "text": "A wave on a string",
              "feedback": "It needs the string."
            },
            {
              "text": "Light",
              "correct": true,
              "feedback": "Electromagnetic waves need no medium."
            },
            {
              "text": "A water wave",
              "feedback": "It needs water."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
