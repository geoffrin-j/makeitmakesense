import type { Topic } from "../../schema";
import { ar } from "../shared";

export const photoelectricEffect: Topic = {
  id: "photoelectric-effect",
  title: "The photoelectric effect",
  summary: "Ultraviolet light makes a charged zinc plate lose its negative charge, but not its positive charge. Light knocks electrons out of metals.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "A clean zinc plate sits on an electroscope. Charge it negatively and shine ultraviolet light on it: the leaves collapse. Charge it positively and repeat: the leaves stay apart.",
      ],
      question: {
        kind: "mcq",
        id: "photoelectric-effect.zinc",
        question: "What does this tell you?",
        options: [
          {
            text: "The light knocks negative particles (electrons) out of the zinc",
            correct: true,
            feedback: "Yes. Losing electrons discharges a negative plate. A positive plate pulls any freed electrons straight back, so it stays charged.",
          },
          { text: "The light carries positive charge to the plate", feedback: "Light carries no charge. It frees electrons from the metal." },
          { text: "UV light heats the plate until it loses charge", feedback: "If it were heating, the positive plate would discharge too. Only negative charge leaves." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In 1887 **Heinrich Hertz** noticed that sparks across a gap jumped more easily when the gap was lit with ultraviolet light from an arc lamp. Light seemed to help charged particles escape.",
        "**Wilhelm Hallwachs** and **Philipp Lenard** then studied it carefully (1886–1902). Lenard found that UV falling on the emitter plate in an evacuated tube made a current flow; when the light stopped, the current stopped.",
      ],
    },
    {
      type: "name-it",
      term: "Photoelectric effect",
      statement:
        "The emission of electrons from a metal surface when light of suitable frequency falls on it. The emitted electrons are **photoelectrons** and the current they carry is the **photoelectric current**.",
    },
    {
      type: "predict",
      messages: ["Hallwachs and Lenard found that for zinc, visible light, however bright, did nothing; ultraviolet worked."],
      question: {
        kind: "mcq",
        id: "photoelectric-effect.threshold",
        question: "What does this suggest?",
        options: [
          {
            text: "Each metal needs light above a certain minimum frequency (the threshold frequency)",
            correct: true,
            feedback: "Yes. For zinc, cadmium and magnesium, only UV works. Alkali metals like sodium, potassium and caesium respond even to visible light.",
          },
          { text: "Visible light is too dim", feedback: "Even very bright visible light didn't work: it's the frequency that matters." },
          { text: "Zinc can't emit electrons", feedback: "It does with UV." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A photocell for a door alarm must respond to ordinary visible light."],
      question: {
        kind: "mcq",
        id: "photoelectric-effect.photocell",
        question: "Which metal surface is the best choice?",
        options: [
          { text: "Caesium", correct: true, feedback: "Yes. Its low work function (about 2.1 eV) means visible light can free electrons." },
          { text: "Zinc", feedback: "Zinc needs ultraviolet light." },
          { text: "Platinum", feedback: "Platinum's work function is very high: it needs far ultraviolet." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "photoelectric-effect.explain-zinc",
      prompt: "Explain why a negatively charged zinc plate loses its charge when ultraviolet light falls on it, but a positively charged plate does not.",
      modelAnswer:
        "Ultraviolet light has enough energy to free electrons from the zinc surface (photoelectric effect). A negatively charged plate repels the freed electrons, so they escape and the plate loses negative charge, and the electroscope leaves collapse. A positively charged plate attracts the freed electrons back, so no charge is lost and the leaves stay apart.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "photoelectric-effect.exam-define",
          question: "What is the photoelectric effect?",
          modelAnswer: "The emission of electrons from a metal surface when light of suitable (high enough) frequency falls on it.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "photoelectric-effect.exam-ar-alkali",
          question:
            "**Assertion (A):** Alkali metals such as caesium show the photoelectric effect with visible light.\n**Reason (R):** Alkali metals have low work functions.",
          options: ar(0, [
            "Correct. Visible light photons have enough energy to overcome their small work functions.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "photoelectric-effect.exam-history",
          question: "What did Hertz observe in 1887, and what did Lenard add?",
          modelAnswer: "Hertz observed that sparks jumped across a gap more easily when it was lit by ultraviolet light from an arc lamp.\nLenard showed that UV falling on a metal plate in an evacuated tube caused a current to flow (electrons emitted), which stopped when the light was cut off.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "photoelectric-effect.exam-which",
          question: "Which of these is NOT an observation of the photoelectric effect?",
          options: [
            { text: "Very bright red light frees electrons from zinc", correct: true, feedback: "Right: red light is below zinc's threshold, however bright." },
            { text: "UV light discharges a negatively charged zinc plate", feedback: "That is observed." },
            { text: "Caesium emits electrons in visible light", feedback: "That is observed." },
            { text: "The current stops when the light is switched off", feedback: "That is observed." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Photoelectric effect", meaning: "Emission of electrons from a metal surface by light of suitable frequency." },
        { term: "Photoelectrons", meaning: "Electrons emitted by the photoelectric effect." },
      ],
      points: [
        "Hertz (1887): UV helped sparks jump a gap.",
        "Hallwachs and Lenard: UV discharges negative zinc; current in an evacuated tube stops when light stops.",
        "Zn, Cd, Mg need UV; Na, K, Cs respond to visible light.",
      ],
      mistakes: ["Don't say bright light of any colour causes emission."],
      examTips: ["Mention that emission depends on frequency (threshold), not just intensity."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "photoelectric-effect.p-ar-zinc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Zinc emits photoelectrons when ultraviolet light falls on it.\n**Reason (R):** Zinc emits photoelectrons with visible light of any intensity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: visible light is below zinc's threshold, however bright."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "photoelectric-effect.p-case-history",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In 1887 Hertz noticed that sparks jumped across a gap more easily when ultraviolet light shone on it. Hallwachs showed that UV light discharged a negatively charged zinc plate but not a positively charged one. Lenard found that UV light on an emitter in an evacuated tube produced a current.",
      "parts": [
        {
          "kind": "mcq",
          "id": "photoelectric-effect.p-case-history-1",
          "question": "Hallwachs's observation shows that the light frees",
          "options": [
            {
              "text": "photons",
              "feedback": "Photons arrive; electrons leave."
            },
            {
              "text": "negative charges (electrons)",
              "correct": true,
              "feedback": "Only a negative plate loses charge."
            },
            {
              "text": "positive charges",
              "feedback": "A positive plate keeps its charge."
            },
            {
              "text": "neutral atoms",
              "feedback": "Charge is lost, so charged particles leave."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-effect.p-case-history-2",
          "question": "A positively charged zinc plate doesn't discharge because",
          "options": [
            {
              "text": "UV adds positive charge",
              "feedback": "Light carries no charge."
            },
            {
              "text": "UV doesn't reach it",
              "feedback": "It reaches it equally."
            },
            {
              "text": "it has no free electrons",
              "feedback": "Metals always have free electrons."
            },
            {
              "text": "it attracts the freed electrons back",
              "correct": true,
              "feedback": "They can't escape."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-effect.p-case-history-3",
          "question": "In Lenard's tube, the current stops when",
          "options": [
            {
              "text": "the light is made dimmer",
              "feedback": "Dimmer light gives less current, not none."
            },
            {
              "text": "the light is switched off",
              "correct": true,
              "feedback": "No light, no photoelectrons."
            },
            {
              "text": "the collector is positive",
              "feedback": "That collects more electrons."
            },
            {
              "text": "the tube is evacuated",
              "feedback": "The tube is evacuated during the experiment."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photoelectric-effect.p-case-history-4",
          "question": "Zinc needs UV because",
          "options": [
            {
              "text": "UV is faster than visible light",
              "feedback": "All travel at c."
            },
            {
              "text": "visible light is too dim",
              "feedback": "Brightness doesn't help below threshold."
            },
            {
              "text": "visible photons have less energy than zinc's work function",
              "correct": true,
              "feedback": "Below threshold."
            },
            {
              "text": "zinc is not a metal",
              "feedback": "It is."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
