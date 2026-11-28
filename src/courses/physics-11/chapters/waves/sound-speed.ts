import type { Topic } from "../../schema";
import { ar } from "../shared";

export const soundSpeed: Topic = {
  id: "sound-speed",
  title: "Speed of sound: Newton and Laplace",
  summary: "Newton calculated the speed of sound and got 280 m/s. Experiments said 331. The missing piece was heat.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Put your ear to a long steel railing while a friend taps the far end. You hear the tap twice."],
      question: {
        kind: "mcq",
        id: "sound-speed.railing",
        question: "Why twice?",
        options: [
          {
            text: "Sound travels much faster through steel, so that sound arrives first, then the one through air",
            correct: true,
            feedback: "Yes. About 5900 m/s in steel against about 340 m/s in air.",
          },
          { text: "It's an echo from the other end", feedback: "It's two paths, steel and air, at very different speeds." },
          { text: "Your friend tapped twice", feedback: "One tap, two media. Sound is much faster in steel." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sound is a travelling squeeze. A stiff medium springs back quickly and passes the squeeze on fast; a dense one is sluggish to move. So the speed depends on stiffness compared with density.",
      ],
    },
    {
      type: "name-it",
      term: "Speed of longitudinal waves",
      statement:
        "Sound speed depends on how hard the medium is to compress (an elastic modulus) and its density $\\rho$. In a fluid use the bulk modulus $B$; in a solid rod, Young's modulus $Y$. Solids and liquids are far harder to compress than gases, so sound is faster in them despite their higher density.",
      formula: "v = \\sqrt{\\frac{B}{\\rho}} \;(\\text{fluid}), \\qquad v = \\sqrt{\\frac{Y}{\\rho}} \;(\\text{solid rod})",
    },
    {
      type: "chat",
      messages: [
        "Newton assumed the compressions in a sound wave are **isothermal**. For an ideal gas that makes $B = P$, so $v = \\sqrt{P/\\rho}$.",
        "For air at STP ($P = 1.01 \\times 10^5$ Pa, $\\rho = 1.29$ kg m⁻³) this gives about 280 m/s. The measured value is 331 m/s: Newton was about 15% low.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sound-speed.laplace",
        question: "Laplace fixed Newton's mistake. What was it?",
        options: [
          {
            text: "Compressions in sound are too quick for heat to flow, so they're adiabatic, not isothermal",
            correct: true,
            feedback: "Yes. Adiabatic compression heats the air, making it stiffer: $B = \\gamma P$. With $\\gamma = 1.4$, $v = \\sqrt{\\gamma P/\\rho} \\approx 331$ m/s.",
          },
          { text: "He used the wrong density of air", feedback: "The density was fine. The compressions happen too fast for heat to escape." },
          { text: "Sound is transverse in air", feedback: "Sound in air is longitudinal. The correction was about heat flow." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Laplace correction",
      statement: "For an ideal gas, the speed of sound uses the adiabatic bulk modulus $\\gamma P$.",
      formula: "v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M_0}}",
    },
    {
      type: "derivation",
      title: "Newton's formula and Laplace's correction",
      steps: [
        "The speed of a longitudinal wave in a fluid is $v = \\sqrt{B/\\rho}$, where $B$ is the bulk modulus.",
        "Newton assumed the compressions are isothermal: $PV$ = constant, so $P\\Delta V + V\\Delta P = 0$ and $B = -\\frac{\\Delta P}{\\Delta V/V} = P$.",
        "That gives $v = \\sqrt{P/\\rho} \\approx 280$ m/s in air at STP: about 15% too low.",
        "Laplace: compressions happen too fast for heat to flow, so they are adiabatic. $PV^\\gamma$ = constant gives $\\gamma P\\Delta V + V\\Delta P = 0$, so $B = \\gamma P$.",
        "$v = \\sqrt{\\gamma P/\\rho}$. With $\\gamma = 1.4$ for air: about 331 m/s, which matches experiment.",
      ],
      result: "v = \\sqrt{\\frac{\\gamma P}{\\rho}}",
    },
    {
      type: "trap",
      messages: ["On a cold winter morning and a hot afternoon, at the same air pressure."],
      question: {
        kind: "mcq",
        id: "sound-speed.temperature",
        question: "When is sound faster?",
        options: [
          { text: "In the hot afternoon", correct: true, feedback: "Yes. $v \\propto \\sqrt T$. Pressure alone doesn't matter: at fixed $T$, $P/\\rho$ is constant." },
          { text: "In the cold morning: denser air", feedback: "Denser air at the same pressure is colder, and colder means slower: $v = \\sqrt{\\gamma RT/M_0}$." },
          { text: "Same: pressure is the same", feedback: "Temperature changes the speed: $v \\propto \\sqrt T$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Sound travels at 331 m s⁻¹ in air at 0 °C. Find its speed at 27 °C.",
      steps: [
        "$v = \\sqrt{\\gamma RT/M_0}$, so $v \\propto \\sqrt T$ (in kelvin).",
        "$v_{27} = 331 \\times \\sqrt{\\frac{300}{273}}$ $= 331 \\times 1.048$.",
      ],
      answer: "About 347 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "sound-speed.explain-pressure",
      prompt: "Why does the speed of sound in air not change with pressure at constant temperature?",
      modelAnswer:
        "Speed is $\\sqrt{\\gamma P/\\rho}$. For an ideal gas at constant temperature, $P = \\rho RT/M_0$, so if pressure doubles, density doubles too. The ratio $P/\\rho = RT/M_0$ stays the same, so the speed is unchanged. Only temperature (and the kind of gas) changes it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "sound-speed.exam-newton",
          question: "Write Newton's formula for the speed of sound in a gas and the Laplace-corrected formula.",
          modelAnswer: "Newton: $v = \\sqrt{P/\\rho}$. Laplace: $v = \\sqrt{\\gamma P/\\rho}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "sound-speed.exam-ar-humid",
          question:
            "**Assertion (A):** Sound travels slightly faster in humid air than in dry air at the same temperature and pressure.\n**Reason (R):** Water vapour is lighter than air, so humid air has a lower density.",
          options: ar(0, [
            "Correct. Lower $\\rho$ at the same $P$ gives higher $\\sqrt{\\gamma P/\\rho}$.",
            "R is why, so it does explain A.",
            "R is true: $M(\\text{H}_2\\text{O}) = 18$ g/mol, air ≈ 29.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sound-speed.exam-27c",
          question: "The speed of sound in air at 0 °C is 331 m s⁻¹. Find it at 27 °C.",
          modelAnswer: "$v \\propto \\sqrt T$: $v = 331\\sqrt{300/273}$ $\\approx 347$ m s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "sound-speed.exam-water",
          question: "Water has bulk modulus $2.2 \\times 10^9$ Pa and density 1000 kg m⁻³. The speed of sound in water is about:",
          options: [
            { text: "1500 m/s", correct: true, feedback: "Yes. $\\sqrt{2.2 \\times 10^9/1000} \\approx 1480$ m/s, over four times faster than in air." },
            { text: "330 m/s", feedback: "That's air. Water is much stiffer." },
            { text: "47 m/s", feedback: "Check: $\\sqrt{2.2 \\times 10^6} \\approx 1480$." },
            { text: "$2.2 \\times 10^6$ m/s", feedback: "That's $v^2$. Take the square root." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Laplace's correction", meaning: "Sound compressions and rarefactions are too fast for heat to flow, so they are adiabatic, not isothermal; using $B = \\gamma P$ gives the correct speed of sound in air." },
        { term: "Bulk modulus ($B$)", meaning: "The ratio of pressure change to the fractional decrease in volume it produces: $B = -\\Delta P/(\\Delta V/V)$." },
      ],
      formulas: [
        { tex: "v = \\sqrt{\\frac{B}{\\rho}}\\ (\\text{fluid}),\\quad \\sqrt{\\frac{Y}{\\rho}}\\ (\\text{rod})", note: "Longitudinal waves.", units: "m s⁻¹" },
        { tex: "v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M_0}}", note: "Laplace's correction.", units: "m s⁻¹" },
      ],
      points: [
        "Newton (isothermal, $B = P$): 280 m s⁻¹ in air; Laplace (adiabatic, $B = \\gamma P$): 331 m s⁻¹.",
        "Sound is fastest in solids, then liquids, then gases.",
        "No effect of pressure at constant $T$; $v \\propto \\sqrt{T}$; humid air is slightly faster.",
      ],
      mistakes: [
        "Don't use Newton's isothermal formula; include $\\gamma$.",
        "Don't say pressure changes the speed of sound at constant temperature.",
      ],
      examTips: [
        "Explain why the compressions are adiabatic (too fast for heat flow).",
        "Temperature ratios use kelvin.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sound-speed.p-fastest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Sound travels fastest in",
      "options": [
        {
          "text": "vacuum",
          "feedback": "Sound can't travel through a vacuum at all."
        },
        {
          "text": "steel",
          "correct": true,
          "feedback": "Solids have very large elastic moduli compared with their density."
        },
        {
          "text": "water",
          "feedback": "Sound is faster in water than in air, but slower than in steel."
        },
        {
          "text": "air",
          "feedback": "Air is the slowest of these."
        }
      ]
    },
    {
      "id": "sound-speed.p-temperature",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The speed of sound in a gas is",
      "options": [
        {
          "text": "proportional to $1/T$",
          "feedback": "Hotter gas carries sound faster."
        },
        {
          "text": "proportional to $T$",
          "feedback": "It goes as the square root."
        },
        {
          "text": "independent of $T$",
          "feedback": "It rises with temperature."
        },
        {
          "text": "proportional to $\\sqrt T$",
          "correct": true,
          "feedback": "$v = \\sqrt{\\gamma RT/M}$."
        }
      ]
    },
    {
      "id": "sound-speed.p-newton-laplace",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Newton's formula for the speed of sound in air gave about 280 m s⁻¹, but the measured value is about 331 m s⁻¹. Explain Laplace's correction.",
      "modelAnswer": "Newton assumed the compressions and rarefactions are isothermal, so he used the isothermal bulk modulus $B = P$.\nLaplace pointed out that they happen too fast for heat to flow, so they are adiabatic and $B = \\gamma P$, giving $v = \\sqrt{\\gamma P/\\rho} \\approx 331$ m s⁻¹."
    },
    {
      "id": "sound-speed.p-sonar",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A ship's sonar pulse returns from the sea bed 2 s after it is sent. The speed of sound in sea water is 1500 m s⁻¹. Find the depth. Also find the least distance from a wall for an echo to be heard in air (speed 340 m s⁻¹), if the ear keeps a sound for 0.1 s.",
      "modelAnswer": "The pulse travels down and back in 2 s, so the depth is $1500 \\times 2/2 = 1500$ m.\nAn echo is heard separately only if it returns at least 0.1 s after the original sound.\nIn that time sound travels $340 \\times 0.1 = 34$ m, so the wall must be at least 17 m away."
    },
    {
      "id": "sound-speed.p-laplace-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Write Newton's formula for the speed of sound in a gas and explain why it gave a wrong value. (b) Explain Laplace's correction. (c) How do pressure, temperature and humidity affect the speed of sound in air?",
      "modelAnswer": "(a) Newton assumed sound waves are isothermal, so he used $B = P$ and got $v = \\sqrt{P/\\rho} \\approx 280$ m s⁻¹ in air, about 15% too low.\n(b) Laplace argued that the compressions and rarefactions are so fast that there is no time for heat to flow, so the process is adiabatic.\nThe adiabatic bulk modulus is $B = \\gamma P$, so $v = \\sqrt{\\gamma P/\\rho} \\approx 331$ m s⁻¹, which agrees with experiment.\n(c) Changing the pressure at constant temperature does not change the speed, since $P/\\rho$ stays constant; the speed rises with temperature, as $v \\propto \\sqrt T$.\nHumid air is less dense than dry air at the same pressure, so sound travels slightly faster in humid air."
    },
    {
      "id": "sound-speed.p-ar-pressure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** At constant temperature, the speed of sound in air doesn't change with pressure.\n**Reason (R):** The density of air does not change when its pressure changes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Density changes in proportion to pressure, so $P/\\rho$ stays constant at constant temperature."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Density changes in proportion to pressure, so $P/\\rho$ stays constant at constant temperature."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "sound-speed.p-ar-humid",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Sound travels slightly faster in humid air than in dry air.\n**Reason (R):** Humid air is denser than dry air at the same pressure.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: water vapour is lighter than air."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true because humid air is less dense."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "sound-speed.p-case-laplace",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Newton assumed sound waves in air are isothermal and got $v = \\sqrt{P/\\rho} \\approx 280$ m s⁻¹. Laplace argued they are adiabatic and used $v = \\sqrt{\\gamma P/\\rho}$, which gives about 331 m s⁻¹ at 0 °C, matching experiment.",
      "parts": [
        {
          "kind": "mcq",
          "id": "sound-speed.p-case-laplace-1",
          "question": "Laplace's correction is needed because sound waves are",
          "options": [
            {
              "text": "too slow",
              "feedback": "They're fast."
            },
            {
              "text": "electromagnetic",
              "feedback": "They're mechanical."
            },
            {
              "text": "too fast for heat to flow in and out",
              "correct": true,
              "feedback": "So they're adiabatic."
            },
            {
              "text": "transverse",
              "feedback": "They're longitudinal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sound-speed.p-case-laplace-2",
          "question": "For air, $\\gamma$ is about",
          "options": [
            {
              "text": "1.67",
              "feedback": "That's monatomic."
            },
            {
              "text": "1",
              "feedback": "That would be isothermal."
            },
            {
              "text": "1.4",
              "correct": true,
              "feedback": "A diatomic gas."
            },
            {
              "text": "2",
              "feedback": "It's 1.4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sound-speed.p-case-laplace-3",
          "question": "If the absolute temperature of air is made four times as large, the speed of sound",
          "options": [
            {
              "text": "stays the same",
              "feedback": "It depends on T."
            },
            {
              "text": "becomes four times",
              "feedback": "It's √T."
            },
            {
              "text": "halves",
              "feedback": "Hotter, faster."
            },
            {
              "text": "doubles",
              "correct": true,
              "feedback": "$v \\propto \\sqrt T$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sound-speed.p-case-laplace-4",
          "question": "Changing the air pressure at constant temperature",
          "options": [
            {
              "text": "stops the sound",
              "feedback": "It doesn't change it."
            },
            {
              "text": "increases the speed",
              "feedback": "ρ rises in proportion."
            },
            {
              "text": "decreases the speed",
              "feedback": "P/ρ is constant."
            },
            {
              "text": "doesn't change the speed of sound",
              "correct": true,
              "feedback": "P/ρ stays the same."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
