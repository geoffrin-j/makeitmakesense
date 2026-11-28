import type { Topic } from "../../schema";

export const communication: Topic = {
  id: "communication",
  title: "Communication with electromagnetic waves",
  summary: "Satellite TV, phone calls, Bluetooth earbuds and broadband all travel as electromagnetic waves. Satellites, which waves each system uses and why, and (Extended) analogue and digital signals.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A satellite TV dish on a roof points at one fixed spot in the sky, and it never has to move."],
      question: {
        kind: "mcq",
        id: "communication.dish",
        question: "How can the dish stay pointed at the same spot?",
        options: [
          { text: "The satellite orbits once a day, so it stays above the same place on Earth", correct: true, feedback: "Yes. It's a geostationary satellite." },
          { text: "The satellite doesn't move at all", feedback: "It moves fast, but at the same rate as the Earth spins." },
          { text: "The signal bends to follow the dish", feedback: "The satellite stays over the same point, so the dish needn't move." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Communication with **artificial satellites** is mainly by **microwaves**, because they pass through the atmosphere easily.",
        "**Geostationary satellites** orbit high above the equator once every 24 hours, so each one stays above the same point on the Earth. They are used for **direct broadcast satellite television** and **some satellite phones**.",
        "**Low orbit satellites** are much closer to the Earth and move across the sky, so many are needed to cover the whole planet. **Some satellite phones** use them. Being closer, they need less powerful transmitters and give a shorter delay.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Extended: why each system uses its wave.**\n- **Mobile phones and wireless internet** use **microwaves**: microwaves can **penetrate some walls** and only need a **short aerial** to send and receive.\n- **Bluetooth** uses **radio waves**: radio waves pass through walls, but the signal is **weakened** on doing so, which is fine for short ranges.\n- **Optical fibres** carry **visible light or infrared** for cable television and high-speed broadband: glass is transparent to visible light and some infrared, and these short wavelengths can carry **high rates of data**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "communication.bluetooth",
        question: "**Extended:** your Bluetooth earbuds cut out when your phone is in another room. Why?",
        options: [
          { text: "Bluetooth uses radio waves, which pass through walls but are weakened on doing so", correct: true, feedback: "Yes." },
          { text: "Bluetooth uses visible light, which walls block", feedback: "Bluetooth uses radio waves." },
          { text: "Bluetooth uses gamma rays", feedback: "Gamma rays would be dangerous; it's radio waves." },
        ],
      },
    },
    {
      type: "visual",
      visual: "digital-analogue",
      caption: "Extended: compare analogue and digital signals as the distance (and noise) increases.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: analogue and digital.** An **analogue** signal varies **continuously**, taking any value, like the sound wave from your voice. A **digital** signal has only **two values**, on and off (1 and 0), sent as a series of pulses.",
        "A sound can be sent either way: as an analogue signal that copies the sound wave, or converted into a stream of 1s and 0s and sent digitally.",
        "All signals weaken and pick up **noise** as they travel, so they are boosted by amplifiers or repeaters along the way. Amplifying an analogue signal amplifies the noise too. A digital signal can be **regenerated** exactly, because the repeater only has to decide whether each pulse is a 1 or a 0. Benefits of digital signalling: **accurate signal regeneration**, so a **greater range**, and an **increased rate of transmission of data**.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says that digital signals are better because they never pick up noise."],
      question: {
        kind: "mcq",
        id: "communication.trap-noise",
        question: "What is the real advantage?",
        options: [
          { text: "They do pick up noise, but they can be regenerated accurately, removing it", correct: true, feedback: "Yes. A repeater restores clean 1s and 0s." },
          { text: "They travel faster than analogue signals", feedback: "Both travel at the speed of the wave carrying them." },
          { text: "They need no repeaters", feedback: "They still need repeaters over long distances." },
          { text: "They use gamma rays", feedback: "Digital signals can be sent by radio, microwaves or light." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "communication.teach",
      prompt: "Teach it: explain why satellite TV uses a geostationary satellite, and (Extended) why a digital signal keeps its quality better than an analogue one over a long distance.",
      modelAnswer:
        "A geostationary satellite orbits once every 24 hours above the equator, so it stays above the same point on the Earth and a fixed dish can always point at it. Microwaves are used because they pass through the atmosphere. Extended: over a long distance every signal weakens and picks up noise. When an analogue signal is amplified, the noise is amplified too. A digital signal has only two values, so a repeater can regenerate the original pulses exactly, removing the noise, which gives better quality and a longer range.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "communication.exam-satellite",
          question: "Which type of EM wave is mainly used to communicate with artificial satellites?",
          options: [
            { text: "Microwaves", correct: true, feedback: "Yes." },
            { text: "Ultraviolet", feedback: "UV is absorbed by the atmosphere." },
            { text: "Gamma rays", feedback: "Gamma rays aren't used for communication." },
            { text: "Visible light", feedback: "Satellite links use microwaves." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "communication.exam-digital",
          question: "**Extended:** state the difference between an analogue signal and a digital signal. [2]",
          modelAnswer: "An analogue signal varies continuously (can take any value).\nA digital signal has only two values (on/off, 1 and 0).",
        },
        {
          format: "structured",
          kind: "written",
          id: "communication.exam-benefits",
          question: "**Extended:** give two benefits of digital signalling. [2]",
          modelAnswer: "Increased rate of transmission of data.\nIncreased range, because the signal can be regenerated accurately.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Geostationary satellite", meaning: "Orbits above the equator once every 24 hours, so it stays above the same point on Earth." },
        { term: "Analogue signal", meaning: "Extended: varies continuously." },
        { term: "Digital signal", meaning: "Extended: has only two values (1 and 0)." },
      ],
      points: [
        "Satellites: mainly microwaves. Geostationary: direct broadcast TV, some satellite phones. Low orbit: some satellite phones.",
        "Extended: mobile phones and Wi-Fi: microwaves (penetrate some walls, short aerial). Bluetooth: radio waves (pass through walls, weakened). Optical fibres: visible light or infrared (glass is transparent; high data rates).",
        "Extended: sound can be sent as an analogue or a digital signal.",
        "Extended: digital benefits: accurate regeneration → greater range; higher data rates.",
      ],
      mistakes: ["Digital signals still pick up noise; the point is they can be cleaned up.", "Geostationary satellites do move: once round per day."],
      examTips: ["For \"explain why microwaves are used for phones\", give both reasons: through some walls, short aerial."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "communication.p-satellite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which type of EM wave is mainly used to communicate with artificial satellites?",
      "options": [
        {
          "text": "Infrared",
          "feedback": "Satellites mainly use microwaves."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays aren't used for communication."
        },
        {
          "text": "Ultraviolet",
          "feedback": "UV is absorbed by the atmosphere."
        },
        {
          "text": "Microwaves",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "communication.p-geo-tv",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Direct broadcast satellite television uses…",
      "options": [
        {
          "text": "radio telescopes",
          "feedback": "Those receive signals from space objects."
        },
        {
          "text": "low orbit satellites only",
          "feedback": "Those move across the sky."
        },
        {
          "text": "optical fibres in space",
          "feedback": "It uses geostationary satellites."
        },
        {
          "text": "geostationary satellites",
          "correct": true,
          "feedback": "Yes. A fixed dish can point at them."
        }
      ]
    },
    {
      "id": "communication.p-def-geo",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a geostationary satellite.",
      "modelAnswer": "A satellite that stays above the same point on the Earth's surface (orbits once every 24 hours above the equator).",
      "form": "definition"
    },
    {
      "id": "communication.p-short-dish",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a satellite TV dish doesn't need to move to follow the satellite.",
      "modelAnswer": "The satellite is geostationary: it orbits once every 24 hours above the equator.\nSo it always stays above the same point on the Earth, in the same place in the sky.",
      "form": "short"
    },
    {
      "id": "communication.p-desc-satellites",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the two kinds of artificial satellite used for satellite phones.",
      "modelAnswer": "Some satellite phones use low orbit satellites, which are close to the Earth and move across the sky.\nSome use geostationary satellites, which are high above the equator and stay over one point.\nBoth communicate with the phones mainly by microwaves.",
      "form": "descriptive"
    },
    {
      "id": "communication.p-d-signals",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the diagram shows two signals. Which is digital?",
      "options": [
        {
          "text": "Both",
          "feedback": "Only (b) has just two levels."
        },
        {
          "text": "Neither",
          "feedback": "(b) is digital."
        },
        {
          "text": "(b), because it has only two values",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "(a), because it varies smoothly",
          "feedback": "That describes an analogue signal."
        }
      ],
      "figure": {
        "alt": "Two signals plotted against time. Panel (a) varies smoothly and continuously, taking many different values. Panel (b) jumps between just two levels, high and low.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    2.0
                  ],
                  [
                    0.1,
                    2.239
                  ],
                  [
                    0.2,
                    2.471
                  ],
                  [
                    0.3,
                    2.691
                  ],
                  [
                    0.4,
                    2.891
                  ],
                  [
                    0.5,
                    3.068
                  ],
                  [
                    0.6,
                    3.215
                  ],
                  [
                    0.7,
                    3.33
                  ],
                  [
                    0.8,
                    3.408
                  ],
                  [
                    0.9,
                    3.45
                  ],
                  [
                    1.0,
                    3.453
                  ],
                  [
                    1.1,
                    3.418
                  ],
                  [
                    1.2,
                    3.347
                  ],
                  [
                    1.3,
                    3.241
                  ],
                  [
                    1.4,
                    3.105
                  ],
                  [
                    1.5,
                    2.943
                  ],
                  [
                    1.6,
                    2.759
                  ],
                  [
                    1.7,
                    2.559
                  ],
                  [
                    1.8,
                    2.349
                  ],
                  [
                    1.9,
                    2.135
                  ],
                  [
                    2.0,
                    1.923
                  ],
                  [
                    2.1,
                    1.719
                  ],
                  [
                    2.2,
                    1.528
                  ],
                  [
                    2.3,
                    1.355
                  ],
                  [
                    2.4,
                    1.204
                  ],
                  [
                    2.5,
                    1.079
                  ],
                  [
                    2.6,
                    0.983
                  ],
                  [
                    2.7,
                    0.918
                  ],
                  [
                    2.8,
                    0.884
                  ],
                  [
                    2.9,
                    0.88
                  ],
                  [
                    3.0,
                    0.907
                  ],
                  [
                    3.1,
                    0.961
                  ],
                  [
                    3.2,
                    1.041
                  ],
                  [
                    3.3,
                    1.142
                  ],
                  [
                    3.4,
                    1.261
                  ],
                  [
                    3.5,
                    1.393
                  ],
                  [
                    3.6,
                    1.534
                  ],
                  [
                    3.7,
                    1.679
                  ],
                  [
                    3.8,
                    1.824
                  ],
                  [
                    3.9,
                    1.964
                  ],
                  [
                    4.0,
                    2.094
                  ],
                  [
                    4.1,
                    2.213
                  ],
                  [
                    4.2,
                    2.316
                  ],
                  [
                    4.3,
                    2.401
                  ],
                  [
                    4.4,
                    2.467
                  ],
                  [
                    4.5,
                    2.513
                  ],
                  [
                    4.6,
                    2.539
                  ],
                  [
                    4.7,
                    2.546
                  ],
                  [
                    4.8,
                    2.535
                  ],
                  [
                    4.9,
                    2.508
                  ],
                  [
                    5.0,
                    2.468
                  ],
                  [
                    5.1,
                    2.417
                  ],
                  [
                    5.2,
                    2.358
                  ],
                  [
                    5.3,
                    2.296
                  ],
                  [
                    5.4,
                    2.232
                  ],
                  [
                    5.5,
                    2.171
                  ],
                  [
                    5.6,
                    2.114
                  ],
                  [
                    5.7,
                    2.065
                  ],
                  [
                    5.8,
                    2.026
                  ],
                  [
                    5.9,
                    1.998
                  ],
                  [
                    6.0,
                    1.982
                  ],
                  [
                    6.1,
                    1.977
                  ],
                  [
                    6.2,
                    1.985
                  ],
                  [
                    6.3,
                    2.004
                  ],
                  [
                    6.4,
                    2.032
                  ],
                  [
                    6.5,
                    2.067
                  ],
                  [
                    6.6,
                    2.108
                  ],
                  [
                    6.7,
                    2.15
                  ],
                  [
                    6.8,
                    2.192
                  ],
                  [
                    6.9,
                    2.23
                  ],
                  [
                    7.0,
                    2.262
                  ],
                  [
                    7.1,
                    2.284
                  ],
                  [
                    7.2,
                    2.295
                  ],
                  [
                    7.3,
                    2.292
                  ],
                  [
                    7.4,
                    2.275
                  ],
                  [
                    7.5,
                    2.241
                  ],
                  [
                    7.6,
                    2.192
                  ],
                  [
                    7.7,
                    2.127
                  ],
                  [
                    7.8,
                    2.048
                  ],
                  [
                    7.9,
                    1.957
                  ],
                  [
                    8.0,
                    1.855
                  ],
                  [
                    8.1,
                    1.748
                  ],
                  [
                    8.2,
                    1.636
                  ],
                  [
                    8.3,
                    1.526
                  ],
                  [
                    8.4,
                    1.419
                  ],
                  [
                    8.5,
                    1.322
                  ],
                  [
                    8.6,
                    1.237
                  ],
                  [
                    8.7,
                    1.168
                  ],
                  [
                    8.8,
                    1.119
                  ],
                  [
                    8.9,
                    1.092
                  ],
                  [
                    9.0,
                    1.09
                  ],
                  [
                    9.1,
                    1.114
                  ],
                  [
                    9.2,
                    1.166
                  ],
                  [
                    9.3,
                    1.244
                  ],
                  [
                    9.4,
                    1.347
                  ],
                  [
                    9.5,
                    1.474
                  ],
                  [
                    9.6,
                    1.623
                  ],
                  [
                    9.7,
                    1.789
                  ],
                  [
                    9.8,
                    1.968
                  ],
                  [
                    9.9,
                    2.155
                  ],
                  [
                    10.0,
                    2.346
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    3
                  ],
                  [
                    1,
                    3
                  ],
                  [
                    1,
                    1
                  ],
                  [
                    2,
                    1
                  ],
                  [
                    2,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    4,
                    3
                  ],
                  [
                    4,
                    1
                  ],
                  [
                    5,
                    1
                  ],
                  [
                    5,
                    3
                  ],
                  [
                    6,
                    3
                  ],
                  [
                    6,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    8,
                    1
                  ],
                  [
                    8,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    10,
                    3
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "communication.p-st-sat",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A family watches satellite television and uses mobile phones.",
      "parts": [
        {
          "kind": "written",
          "id": "communication.p-st-sat-1",
          "question": "Name the type of EM wave used to send signals to and from the satellite.",
          "modelAnswer": "Microwaves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "communication.p-st-sat-2",
          "question": "State the type of satellite used for direct broadcast satellite television.",
          "modelAnswer": "Geostationary.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "communication.p-st-sat-3",
          "question": "State one other use of microwaves in the home.",
          "modelAnswer": "Cooking in a microwave oven (or mobile phones, Wi-Fi).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "communication.p-phones-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why do mobile phones use microwaves?",
      "options": [
        {
          "text": "Microwaves can pass through any material",
          "feedback": "They pass through some walls, not everything."
        },
        {
          "text": "Microwaves need very long aerials",
          "feedback": "They need short aerials."
        },
        {
          "text": "Microwaves can pass through some walls and need only a short aerial",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Microwaves travel faster than other EM waves",
          "feedback": "All EM waves have the same speed."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-bluetooth",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which radiation does Bluetooth use?",
      "options": [
        {
          "text": "Microwaves",
          "feedback": "Mobile phones and Wi-Fi use microwaves; Bluetooth uses radio waves."
        },
        {
          "text": "Radio waves",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Visible light",
          "feedback": "Bluetooth uses radio waves."
        },
        {
          "text": "Infrared",
          "feedback": "Remote controls use infrared."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-analogue",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is an analogue signal?",
      "options": [
        {
          "text": "A signal with no noise",
          "feedback": "All signals pick up noise."
        },
        {
          "text": "A signal that varies continuously",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A signal with only two values",
          "feedback": "That's digital."
        },
        {
          "text": "A signal carried by light only",
          "feedback": "Analogue describes how it varies, not what carries it."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-low-orbit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Some satellite phones use low orbit satellites. Why are many such satellites needed?",
      "options": [
        {
          "text": "Each one moves across the sky and only covers part of the Earth at a time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are too far away",
          "feedback": "They are close to the Earth."
        },
        {
          "text": "Each one stays above one point",
          "feedback": "That's geostationary."
        },
        {
          "text": "They use gamma rays",
          "feedback": "They use microwaves."
        }
      ]
    },
    {
      "id": "communication.p-def-analogue",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by an analogue signal.",
      "modelAnswer": "A signal that varies continuously (can take any value within a range).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "communication.p-def-digital",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by a digital signal.",
      "modelAnswer": "A signal that has only two values (on and off, 1 and 0).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "communication.p-short-phones",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** give two reasons why microwaves are used for mobile phones and wireless internet.",
      "modelAnswer": "Microwaves can penetrate (pass through) some walls.\nThey only need a short aerial for sending and receiving.",
      "form": "short",
      "extended": true
    },
    {
      "id": "communication.p-short-bt",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why Bluetooth headphones may lose their signal when the phone is in another room.",
      "modelAnswer": "Bluetooth uses radio waves, which pass through walls.\nBut the signal is weakened on passing through, so at longer range it may be too weak.",
      "form": "short",
      "extended": true
    },
    {
      "id": "communication.p-desc-systems",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** name the type of EM radiation used by (a) Wi-Fi, (b) Bluetooth and (c) high-speed broadband in optical fibres.",
      "modelAnswer": "(a) Microwaves.\n(b) Radio waves.\n(c) Visible light or infrared.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "communication.p-desc-fibre",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain why optical fibres use visible light or infrared to carry cable television and broadband.",
      "modelAnswer": "Glass is transparent to visible light and some infrared, so the signal isn't absorbed.\nThe light is kept in the fibre by total internal reflection.\nVisible light and short-wavelength infrared can carry high rates of data.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "communication.p-d-noise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** both signals in the diagram pick up noise on a long cable. Which can be regenerated exactly at a repeater?",
      "options": [
        {
          "text": "Neither",
          "feedback": "The digital one can be."
        },
        {
          "text": "Both equally",
          "feedback": "Only the digital signal can be regenerated exactly."
        },
        {
          "text": "(a), because it varies smoothly",
          "feedback": "Amplifying (a) amplifies the noise too."
        },
        {
          "text": "(b), because the repeater only has to decide between two levels",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "Two signals plotted against time. Panel (a) varies smoothly and continuously, taking many different values. Panel (b) jumps between just two levels, high and low.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    2.0
                  ],
                  [
                    0.1,
                    2.239
                  ],
                  [
                    0.2,
                    2.471
                  ],
                  [
                    0.3,
                    2.691
                  ],
                  [
                    0.4,
                    2.891
                  ],
                  [
                    0.5,
                    3.068
                  ],
                  [
                    0.6,
                    3.215
                  ],
                  [
                    0.7,
                    3.33
                  ],
                  [
                    0.8,
                    3.408
                  ],
                  [
                    0.9,
                    3.45
                  ],
                  [
                    1.0,
                    3.453
                  ],
                  [
                    1.1,
                    3.418
                  ],
                  [
                    1.2,
                    3.347
                  ],
                  [
                    1.3,
                    3.241
                  ],
                  [
                    1.4,
                    3.105
                  ],
                  [
                    1.5,
                    2.943
                  ],
                  [
                    1.6,
                    2.759
                  ],
                  [
                    1.7,
                    2.559
                  ],
                  [
                    1.8,
                    2.349
                  ],
                  [
                    1.9,
                    2.135
                  ],
                  [
                    2.0,
                    1.923
                  ],
                  [
                    2.1,
                    1.719
                  ],
                  [
                    2.2,
                    1.528
                  ],
                  [
                    2.3,
                    1.355
                  ],
                  [
                    2.4,
                    1.204
                  ],
                  [
                    2.5,
                    1.079
                  ],
                  [
                    2.6,
                    0.983
                  ],
                  [
                    2.7,
                    0.918
                  ],
                  [
                    2.8,
                    0.884
                  ],
                  [
                    2.9,
                    0.88
                  ],
                  [
                    3.0,
                    0.907
                  ],
                  [
                    3.1,
                    0.961
                  ],
                  [
                    3.2,
                    1.041
                  ],
                  [
                    3.3,
                    1.142
                  ],
                  [
                    3.4,
                    1.261
                  ],
                  [
                    3.5,
                    1.393
                  ],
                  [
                    3.6,
                    1.534
                  ],
                  [
                    3.7,
                    1.679
                  ],
                  [
                    3.8,
                    1.824
                  ],
                  [
                    3.9,
                    1.964
                  ],
                  [
                    4.0,
                    2.094
                  ],
                  [
                    4.1,
                    2.213
                  ],
                  [
                    4.2,
                    2.316
                  ],
                  [
                    4.3,
                    2.401
                  ],
                  [
                    4.4,
                    2.467
                  ],
                  [
                    4.5,
                    2.513
                  ],
                  [
                    4.6,
                    2.539
                  ],
                  [
                    4.7,
                    2.546
                  ],
                  [
                    4.8,
                    2.535
                  ],
                  [
                    4.9,
                    2.508
                  ],
                  [
                    5.0,
                    2.468
                  ],
                  [
                    5.1,
                    2.417
                  ],
                  [
                    5.2,
                    2.358
                  ],
                  [
                    5.3,
                    2.296
                  ],
                  [
                    5.4,
                    2.232
                  ],
                  [
                    5.5,
                    2.171
                  ],
                  [
                    5.6,
                    2.114
                  ],
                  [
                    5.7,
                    2.065
                  ],
                  [
                    5.8,
                    2.026
                  ],
                  [
                    5.9,
                    1.998
                  ],
                  [
                    6.0,
                    1.982
                  ],
                  [
                    6.1,
                    1.977
                  ],
                  [
                    6.2,
                    1.985
                  ],
                  [
                    6.3,
                    2.004
                  ],
                  [
                    6.4,
                    2.032
                  ],
                  [
                    6.5,
                    2.067
                  ],
                  [
                    6.6,
                    2.108
                  ],
                  [
                    6.7,
                    2.15
                  ],
                  [
                    6.8,
                    2.192
                  ],
                  [
                    6.9,
                    2.23
                  ],
                  [
                    7.0,
                    2.262
                  ],
                  [
                    7.1,
                    2.284
                  ],
                  [
                    7.2,
                    2.295
                  ],
                  [
                    7.3,
                    2.292
                  ],
                  [
                    7.4,
                    2.275
                  ],
                  [
                    7.5,
                    2.241
                  ],
                  [
                    7.6,
                    2.192
                  ],
                  [
                    7.7,
                    2.127
                  ],
                  [
                    7.8,
                    2.048
                  ],
                  [
                    7.9,
                    1.957
                  ],
                  [
                    8.0,
                    1.855
                  ],
                  [
                    8.1,
                    1.748
                  ],
                  [
                    8.2,
                    1.636
                  ],
                  [
                    8.3,
                    1.526
                  ],
                  [
                    8.4,
                    1.419
                  ],
                  [
                    8.5,
                    1.322
                  ],
                  [
                    8.6,
                    1.237
                  ],
                  [
                    8.7,
                    1.168
                  ],
                  [
                    8.8,
                    1.119
                  ],
                  [
                    8.9,
                    1.092
                  ],
                  [
                    9.0,
                    1.09
                  ],
                  [
                    9.1,
                    1.114
                  ],
                  [
                    9.2,
                    1.166
                  ],
                  [
                    9.3,
                    1.244
                  ],
                  [
                    9.4,
                    1.347
                  ],
                  [
                    9.5,
                    1.474
                  ],
                  [
                    9.6,
                    1.623
                  ],
                  [
                    9.7,
                    1.789
                  ],
                  [
                    9.8,
                    1.968
                  ],
                  [
                    9.9,
                    2.155
                  ],
                  [
                    10.0,
                    2.346
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    3
                  ],
                  [
                    1,
                    3
                  ],
                  [
                    1,
                    1
                  ],
                  [
                    2,
                    1
                  ],
                  [
                    2,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    4,
                    3
                  ],
                  [
                    4,
                    1
                  ],
                  [
                    5,
                    1
                  ],
                  [
                    5,
                    3
                  ],
                  [
                    6,
                    3
                  ],
                  [
                    6,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    8,
                    1
                  ],
                  [
                    8,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    10,
                    3
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "communication.p-st-digital",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a radio station changes from analogue to digital broadcasting.",
      "parts": [
        {
          "kind": "written",
          "id": "communication.p-st-digital-1",
          "question": "State the difference between an analogue and a digital signal.",
          "modelAnswer": "An analogue signal varies continuously.\nA digital signal has only two values (1 and 0).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "communication.p-st-digital-2",
          "question": "Explain why a digital signal keeps its quality over long distances.",
          "modelAnswer": "All signals pick up noise as they travel.\nA digital signal can be regenerated accurately at repeaters, removing the noise.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "communication.p-st-digital-3",
          "question": "Which is another benefit of digital signalling?",
          "options": [
            {
              "text": "It needs no aerial",
              "feedback": "It still needs an aerial."
            },
            {
              "text": "A higher rate of transmission of data",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It travels faster than light",
              "feedback": "Signals travel at the speed of the wave carrying them."
            },
            {
              "text": "It can't pick up noise",
              "feedback": "It can; it can also be cleaned up."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "communication.p-geo-delay",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** satellite phone calls via geostationary satellites have a noticeable delay. Why?",
      "options": [
        {
          "text": "The signal is digital",
          "feedback": "The delay is due to the distance."
        },
        {
          "text": "Microwaves are slow",
          "feedback": "They travel at 3.0 × 10⁸ m/s; the distance is huge."
        },
        {
          "text": "The satellite is very far away, so the signal takes time to travel up and back",
          "correct": true,
          "feedback": "Yes. About 36 000 km up."
        },
        {
          "text": "The satellite moves across the sky",
          "feedback": "Geostationary satellites stay over one point."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-low-vs-geo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do low orbit satellite phones need less powerful transmitters than ones using geostationary satellites?",
      "options": [
        {
          "text": "Low orbit satellites are much closer to the Earth",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Low orbit satellites stay still",
          "feedback": "They move across the sky."
        },
        {
          "text": "Low orbit satellites use gamma rays",
          "feedback": "They use microwaves."
        },
        {
          "text": "Geostationary satellites are closer",
          "feedback": "They are much further away."
        }
      ]
    },
    {
      "id": "communication.p-fibre-data",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why can optical fibres carry far more data than radio signals?",
      "options": [
        {
          "text": "Light is faster than radio",
          "feedback": "Same speed in a vacuum."
        },
        {
          "text": "Radio waves can't carry data",
          "feedback": "They can, but at lower rates."
        },
        {
          "text": "Visible light and infrared have much higher frequencies, so they can carry higher rates of data",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Fibres use sound",
          "feedback": "They use light or infrared."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-sound-signal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which statement about sending sound is correct?",
      "options": [
        {
          "text": "Sound can only be sent as digital",
          "feedback": "Analogue radio sends sound as analogue."
        },
        {
          "text": "Sound can only be sent as analogue",
          "feedback": "It can be digitised."
        },
        {
          "text": "Sound can't be sent by EM waves",
          "feedback": "It is turned into an electrical signal carried by EM waves."
        },
        {
          "text": "Sound can be sent as an analogue signal or converted into a digital signal",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-amp-noise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an analogue signal is amplified after travelling a long way. What happens to the noise it has picked up?",
      "options": [
        {
          "text": "It disappears by itself",
          "feedback": "It stays and is amplified."
        },
        {
          "text": "It is amplified as well",
          "correct": true,
          "feedback": "Yes. That's why quality falls."
        },
        {
          "text": "It becomes digital",
          "feedback": "It stays analogue."
        },
        {
          "text": "It is removed",
          "feedback": "That's what regeneration does for digital."
        }
      ],
      "extended": true
    },
    {
      "id": "communication.p-def-regen",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by regeneration of a digital signal.",
      "modelAnswer": "Restoring the signal at a repeater to its original clean form of 1s and 0s (removing the noise).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "communication.p-short-wifi",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** wireless internet and Bluetooth both pass through walls. Name the radiation each uses and state what happens to a Bluetooth signal as it passes through a wall.",
      "modelAnswer": "Wireless internet: microwaves; Bluetooth: radio waves.\nThe Bluetooth signal is weakened as it passes through the wall.",
      "form": "short",
      "extended": true
    },
    {
      "id": "communication.p-short-benefits",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** give two benefits of digital signalling compared with analogue signalling.",
      "modelAnswer": "An increased rate of transmission of data.\nAn increased range, because the signal can be accurately regenerated (removing noise).",
      "form": "short",
      "extended": true
    },
    {
      "id": "communication.p-calc-delay",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a geostationary satellite is 36 000 km above the Earth. A signal goes from the ground up to the satellite and back down. Calculate the time taken.",
      "modelAnswer": "Distance = 2 × 36 000 km = 72 000 000 m (7.2 × 10⁷ m).\ntime = distance ÷ speed = 7.2 × 10⁷ ÷ 3.0 × 10⁸.\ntime = 0.24 s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Time taken",
            "value": 0.24,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Total distance up and down: 72 000 km = 7.2 × 10⁷ m",
            "value": 72000000.0
          },
          {
            "text": "Uses time = distance ÷ speed with 3.0 × 10⁸ m/s",
            "eq": "speed",
            "sub": [
              "7.2e7/3e8",
              "72000000/300000000"
            ]
          }
        ]
      }
    },
    {
      "id": "communication.p-desc-digital",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain why digital signals give better quality than analogue signals over long distances.",
      "modelAnswer": "As any signal travels, it weakens and picks up noise.\nSo it is boosted at intervals by amplifiers or repeaters.\nAmplifying an analogue signal amplifies the noise too, so the quality gets worse.\nA digital signal has only two levels, so the repeater can regenerate it exactly, removing the noise.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "communication.p-desc-satellite-types",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Compare low orbit and geostationary satellites used for communication.",
      "modelAnswer": "Geostationary satellites orbit high above the equator once every 24 hours, so they stay above one point: used for direct broadcast TV and some satellite phones.\nLow orbit satellites are much closer to the Earth and move across the sky, so many are needed: used for some satellite phones.\nBoth communicate mainly using microwaves.",
      "form": "descriptive"
    },
    {
      "id": "communication.p-d-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows two ways of sending the same sound. Which way is used by modern broadband and digital radio, and why?",
      "options": [
        {
          "text": "(a), because it has no noise",
          "feedback": "Both pick up noise."
        },
        {
          "text": "(b), because it travels faster",
          "feedback": "Both travel at the same speed."
        },
        {
          "text": "(b), because it can be regenerated accurately and carries more data",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "(a), because it uses only two levels",
          "feedback": "(a) varies continuously."
        }
      ],
      "figure": {
        "alt": "Two signals plotted against time. Panel (a) varies smoothly and continuously, taking many different values. Panel (b) jumps between just two levels, high and low.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    2.0
                  ],
                  [
                    0.1,
                    2.239
                  ],
                  [
                    0.2,
                    2.471
                  ],
                  [
                    0.3,
                    2.691
                  ],
                  [
                    0.4,
                    2.891
                  ],
                  [
                    0.5,
                    3.068
                  ],
                  [
                    0.6,
                    3.215
                  ],
                  [
                    0.7,
                    3.33
                  ],
                  [
                    0.8,
                    3.408
                  ],
                  [
                    0.9,
                    3.45
                  ],
                  [
                    1.0,
                    3.453
                  ],
                  [
                    1.1,
                    3.418
                  ],
                  [
                    1.2,
                    3.347
                  ],
                  [
                    1.3,
                    3.241
                  ],
                  [
                    1.4,
                    3.105
                  ],
                  [
                    1.5,
                    2.943
                  ],
                  [
                    1.6,
                    2.759
                  ],
                  [
                    1.7,
                    2.559
                  ],
                  [
                    1.8,
                    2.349
                  ],
                  [
                    1.9,
                    2.135
                  ],
                  [
                    2.0,
                    1.923
                  ],
                  [
                    2.1,
                    1.719
                  ],
                  [
                    2.2,
                    1.528
                  ],
                  [
                    2.3,
                    1.355
                  ],
                  [
                    2.4,
                    1.204
                  ],
                  [
                    2.5,
                    1.079
                  ],
                  [
                    2.6,
                    0.983
                  ],
                  [
                    2.7,
                    0.918
                  ],
                  [
                    2.8,
                    0.884
                  ],
                  [
                    2.9,
                    0.88
                  ],
                  [
                    3.0,
                    0.907
                  ],
                  [
                    3.1,
                    0.961
                  ],
                  [
                    3.2,
                    1.041
                  ],
                  [
                    3.3,
                    1.142
                  ],
                  [
                    3.4,
                    1.261
                  ],
                  [
                    3.5,
                    1.393
                  ],
                  [
                    3.6,
                    1.534
                  ],
                  [
                    3.7,
                    1.679
                  ],
                  [
                    3.8,
                    1.824
                  ],
                  [
                    3.9,
                    1.964
                  ],
                  [
                    4.0,
                    2.094
                  ],
                  [
                    4.1,
                    2.213
                  ],
                  [
                    4.2,
                    2.316
                  ],
                  [
                    4.3,
                    2.401
                  ],
                  [
                    4.4,
                    2.467
                  ],
                  [
                    4.5,
                    2.513
                  ],
                  [
                    4.6,
                    2.539
                  ],
                  [
                    4.7,
                    2.546
                  ],
                  [
                    4.8,
                    2.535
                  ],
                  [
                    4.9,
                    2.508
                  ],
                  [
                    5.0,
                    2.468
                  ],
                  [
                    5.1,
                    2.417
                  ],
                  [
                    5.2,
                    2.358
                  ],
                  [
                    5.3,
                    2.296
                  ],
                  [
                    5.4,
                    2.232
                  ],
                  [
                    5.5,
                    2.171
                  ],
                  [
                    5.6,
                    2.114
                  ],
                  [
                    5.7,
                    2.065
                  ],
                  [
                    5.8,
                    2.026
                  ],
                  [
                    5.9,
                    1.998
                  ],
                  [
                    6.0,
                    1.982
                  ],
                  [
                    6.1,
                    1.977
                  ],
                  [
                    6.2,
                    1.985
                  ],
                  [
                    6.3,
                    2.004
                  ],
                  [
                    6.4,
                    2.032
                  ],
                  [
                    6.5,
                    2.067
                  ],
                  [
                    6.6,
                    2.108
                  ],
                  [
                    6.7,
                    2.15
                  ],
                  [
                    6.8,
                    2.192
                  ],
                  [
                    6.9,
                    2.23
                  ],
                  [
                    7.0,
                    2.262
                  ],
                  [
                    7.1,
                    2.284
                  ],
                  [
                    7.2,
                    2.295
                  ],
                  [
                    7.3,
                    2.292
                  ],
                  [
                    7.4,
                    2.275
                  ],
                  [
                    7.5,
                    2.241
                  ],
                  [
                    7.6,
                    2.192
                  ],
                  [
                    7.7,
                    2.127
                  ],
                  [
                    7.8,
                    2.048
                  ],
                  [
                    7.9,
                    1.957
                  ],
                  [
                    8.0,
                    1.855
                  ],
                  [
                    8.1,
                    1.748
                  ],
                  [
                    8.2,
                    1.636
                  ],
                  [
                    8.3,
                    1.526
                  ],
                  [
                    8.4,
                    1.419
                  ],
                  [
                    8.5,
                    1.322
                  ],
                  [
                    8.6,
                    1.237
                  ],
                  [
                    8.7,
                    1.168
                  ],
                  [
                    8.8,
                    1.119
                  ],
                  [
                    8.9,
                    1.092
                  ],
                  [
                    9.0,
                    1.09
                  ],
                  [
                    9.1,
                    1.114
                  ],
                  [
                    9.2,
                    1.166
                  ],
                  [
                    9.3,
                    1.244
                  ],
                  [
                    9.4,
                    1.347
                  ],
                  [
                    9.5,
                    1.474
                  ],
                  [
                    9.6,
                    1.623
                  ],
                  [
                    9.7,
                    1.789
                  ],
                  [
                    9.8,
                    1.968
                  ],
                  [
                    9.9,
                    2.155
                  ],
                  [
                    10.0,
                    2.346
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "time",
              "max": 10
            },
            "y": {
              "label": "signal",
              "max": 4
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    3
                  ],
                  [
                    1,
                    3
                  ],
                  [
                    1,
                    1
                  ],
                  [
                    2,
                    1
                  ],
                  [
                    2,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    3,
                    3
                  ],
                  [
                    4,
                    3
                  ],
                  [
                    4,
                    1
                  ],
                  [
                    5,
                    1
                  ],
                  [
                    5,
                    3
                  ],
                  [
                    6,
                    3
                  ],
                  [
                    6,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    7,
                    1
                  ],
                  [
                    8,
                    1
                  ],
                  [
                    8,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    9,
                    3
                  ],
                  [
                    10,
                    3
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "communication.p-st-comms",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a house has Wi-Fi, a Bluetooth speaker, a satellite TV dish and fibre broadband.",
      "parts": [
        {
          "kind": "written",
          "id": "communication.p-st-comms-1",
          "question": "Name the radiation used by the satellite dish and state the type of satellite it points at.",
          "modelAnswer": "Microwaves.\nA geostationary satellite.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "communication.p-st-comms-2",
          "question": "Explain why the Wi-Fi works in most rooms of the house.",
          "modelAnswer": "Microwaves can pass through some walls (and need only a short aerial).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "communication.p-st-comms-3",
          "question": "Explain why the fibre broadband can carry a very high rate of data.",
          "modelAnswer": "It uses visible light or infrared (short wavelength), which can carry high rates of data.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "communication.p-st-comms-4",
          "question": "Which statement about the Bluetooth speaker is correct?",
          "options": [
            {
              "text": "It uses gamma rays",
              "feedback": "Radio waves."
            },
            {
              "text": "It uses radio waves, which are weakened as they pass through walls",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It uses infrared, so it needs a clear line of sight",
              "feedback": "Bluetooth uses radio waves."
            },
            {
              "text": "Its signal is never weakened",
              "feedback": "Walls weaken it."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
