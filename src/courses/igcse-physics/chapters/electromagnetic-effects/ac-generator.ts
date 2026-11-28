import type { Topic } from "../../schema";

export const acGenerator: Topic = {
  id: "ac-generator",
  title: "The a.c. generator",
  summary: "Extended: almost all the world's electricity comes from coils and magnets spinning in power stations and wind turbines. How a simple a.c. generator works, and the shape of its output.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** a power station's generator spins 50 times every second, and the mains current reverses direction 100 times every second."],
      question: {
        kind: "mcq",
        id: "ac-generator.reverses",
        question: "Why does the current reverse twice in each turn?",
        options: [
          { text: "Each side of the coil moves up through the field for half a turn and down for the other half", correct: true, feedback: "Yes. The direction of cutting reverses every half turn." },
          { text: "The magnets are switched off and on", feedback: "The magnets stay the same; the coil's direction of motion reverses." },
          { text: "The brushes swap over", feedback: "In an a.c. generator slip rings keep each end connected to the same brush." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** a simple **a.c. generator** is a **coil** of wire rotating in a **magnetic field** between the poles of a magnet. As the coil turns, its sides cut through the field lines, so an e.m.f. is induced.",
        "Each end of the coil is joined to a **slip ring**. **Carbon brushes** press on the rings and connect the spinning coil to the outside circuit without the wires twisting.",
        "The alternative design keeps the coil still and spins a **magnet** inside it (like a bicycle dynamo or a power-station alternator): then no slip rings are needed.",
      ],
    },
    {
      type: "visual",
      visual: "ac-generator",
      caption: "Extended: turn the coil a step at a time and watch the e.m.f.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: the e.m.f.–time graph** is a smooth wave (a sine curve):\n- **Peaks and troughs** occur when the **plane of the coil is parallel to the field lines**: the sides move at right angles to the field, cutting it fastest.\n- **Zeros** occur when the **plane of the coil is at right angles to the field lines**: the sides move along the field lines and cut none.\n- Every half turn the e.m.f. changes direction.",
        "Turning the coil **faster** makes the peaks **higher** and **closer together** (more cycles per second: a higher frequency). More turns or a stronger magnet make the peaks higher only.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says the e.m.f. is biggest when the coil is vertical, at right angles to the horizontal field lines, \"because it's facing the magnets\"."],
      question: {
        kind: "mcq",
        id: "ac-generator.zero",
        question: "What is the e.m.f. at that position?",
        options: [
          { text: "Zero: the sides are moving along the field lines, not cutting them", correct: true, feedback: "Yes. The e.m.f. peaks when the coil is parallel to the field." },
          { text: "Maximum", feedback: "That's the trap: facing the magnets is where the cutting rate is zero." },
          { text: "Half the maximum", feedback: "At 90° to the field it's zero." },
          { text: "It depends on the slip rings", feedback: "The slip rings don't change the e.m.f." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ac-generator.teach",
      prompt: "Teach it (Extended): describe how a simple a.c. generator produces an alternating e.m.f., and explain what slip rings and brushes do.",
      modelAnswer:
        "A coil of wire is turned in the magnetic field between two magnetic poles. As its sides cut the field lines, an e.m.f. is induced in the coil. For half a turn each side moves one way through the field, and for the next half it moves the other way, so the e.m.f. reverses every half turn: it is alternating. It is largest when the coil is parallel to the field and zero when it is at right angles. The ends of the coil are connected to slip rings, which turn with it; carbon brushes press on the rings to connect the coil to the external circuit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "ac-generator.exam-faster",
          question: "**Extended:** a generator coil is turned twice as fast. How does its output change?",
          options: [
            { text: "Higher peaks and twice the frequency", correct: true, feedback: "Yes." },
            { text: "Same peaks, twice the frequency", feedback: "Faster cutting also makes the e.m.f. bigger." },
            { text: "Higher peaks, same frequency", feedback: "Twice as many turns per second means twice the frequency." },
            { text: "It becomes d.c.", feedback: "It is still a.c." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "ac-generator.exam-position",
          question: "**Extended:** state the position of the coil, relative to the magnetic field, when the e.m.f. is (a) maximum and (b) zero. [2]",
          modelAnswer: "(a) The plane of the coil is parallel to the field lines.\n(b) The plane of the coil is at right angles to the field lines.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Extended: rotating coil (with slip rings and brushes) or rotating magnet (no slip rings).",
        "Extended: e.m.f.–time graph is a sine-like wave; reverses every half turn.",
        "Extended: peak when the coil plane is parallel to the field; zero when it is at 90° to the field.",
        "Extended: faster rotation → higher peaks and higher frequency.",
      ],
      mistakes: ["A.c. generators use slip rings; d.c. motors use a split-ring commutator."],
      examTips: ["When sketching, keep peaks equal and spaced evenly; mark where the coil is horizontal or vertical."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ac-generator.p-slip",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** in an a.c. generator with a rotating coil, what connects the coil to the outside circuit?",
      "options": [
        {
          "text": "The magnets",
          "feedback": "Slip rings and brushes."
        },
        {
          "text": "A split-ring commutator",
          "feedback": "That's in a d.c. motor."
        },
        {
          "text": "Slip rings and brushes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A fuse",
          "feedback": "Slip rings and brushes."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-output",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what type of current does a simple generator with slip rings produce?",
      "options": [
        {
          "text": "Static charge",
          "feedback": "It produces a.c."
        },
        {
          "text": "No current",
          "feedback": "It induces an e.m.f."
        },
        {
          "text": "Direct current",
          "feedback": "With slip rings, it's a.c."
        },
        {
          "text": "Alternating current (a.c.)",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-d-emf",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the graph shows the output of an a.c. generator. At which point is the e.m.f. zero?",
      "options": [
        {
          "text": "None of them",
          "feedback": "Q is zero."
        },
        {
          "text": "R",
          "feedback": "R is a trough."
        },
        {
          "text": "P",
          "feedback": "P is a peak."
        },
        {
          "text": "Q",
          "correct": true,
          "feedback": "Yes. Q is on the time axis."
        }
      ],
      "figure": {
        "alt": "Graph of e.m.f. against time for an a.c. generator: a smooth wave with peaks of +1.0 V and troughs of −1.0 V; two complete cycles in 0.040 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.04
            },
            "y": {
              "label": "e.m.f. / V",
              "max": 1.3,
              "ticks": [
                -1.0,
                0,
                1.0
              ],
              "min": -1.3
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.00042,
                    0.1305
                  ],
                  [
                    0.00083,
                    0.2588
                  ],
                  [
                    0.00125,
                    0.3827
                  ],
                  [
                    0.00167,
                    0.5
                  ],
                  [
                    0.00208,
                    0.6088
                  ],
                  [
                    0.0025,
                    0.7071
                  ],
                  [
                    0.00292,
                    0.7934
                  ],
                  [
                    0.00333,
                    0.866
                  ],
                  [
                    0.00375,
                    0.9239
                  ],
                  [
                    0.00417,
                    0.9659
                  ],
                  [
                    0.00458,
                    0.9914
                  ],
                  [
                    0.005,
                    1.0
                  ],
                  [
                    0.00542,
                    0.9914
                  ],
                  [
                    0.00583,
                    0.9659
                  ],
                  [
                    0.00625,
                    0.9239
                  ],
                  [
                    0.00667,
                    0.866
                  ],
                  [
                    0.00708,
                    0.7934
                  ],
                  [
                    0.0075,
                    0.7071
                  ],
                  [
                    0.00792,
                    0.6088
                  ],
                  [
                    0.00833,
                    0.5
                  ],
                  [
                    0.00875,
                    0.3827
                  ],
                  [
                    0.00917,
                    0.2588
                  ],
                  [
                    0.00958,
                    0.1305
                  ],
                  [
                    0.01,
                    0.0
                  ],
                  [
                    0.01042,
                    -0.1305
                  ],
                  [
                    0.01083,
                    -0.2588
                  ],
                  [
                    0.01125,
                    -0.3827
                  ],
                  [
                    0.01167,
                    -0.5
                  ],
                  [
                    0.01208,
                    -0.6088
                  ],
                  [
                    0.0125,
                    -0.7071
                  ],
                  [
                    0.01292,
                    -0.7934
                  ],
                  [
                    0.01333,
                    -0.866
                  ],
                  [
                    0.01375,
                    -0.9239
                  ],
                  [
                    0.01417,
                    -0.9659
                  ],
                  [
                    0.01458,
                    -0.9914
                  ],
                  [
                    0.015,
                    -1.0
                  ],
                  [
                    0.01542,
                    -0.9914
                  ],
                  [
                    0.01583,
                    -0.9659
                  ],
                  [
                    0.01625,
                    -0.9239
                  ],
                  [
                    0.01667,
                    -0.866
                  ],
                  [
                    0.01708,
                    -0.7934
                  ],
                  [
                    0.0175,
                    -0.7071
                  ],
                  [
                    0.01792,
                    -0.6088
                  ],
                  [
                    0.01833,
                    -0.5
                  ],
                  [
                    0.01875,
                    -0.3827
                  ],
                  [
                    0.01917,
                    -0.2588
                  ],
                  [
                    0.01958,
                    -0.1305
                  ],
                  [
                    0.02,
                    -0.0
                  ],
                  [
                    0.02042,
                    0.1305
                  ],
                  [
                    0.02083,
                    0.2588
                  ],
                  [
                    0.02125,
                    0.3827
                  ],
                  [
                    0.02167,
                    0.5
                  ],
                  [
                    0.02208,
                    0.6088
                  ],
                  [
                    0.0225,
                    0.7071
                  ],
                  [
                    0.02292,
                    0.7934
                  ],
                  [
                    0.02333,
                    0.866
                  ],
                  [
                    0.02375,
                    0.9239
                  ],
                  [
                    0.02417,
                    0.9659
                  ],
                  [
                    0.02458,
                    0.9914
                  ],
                  [
                    0.025,
                    1.0
                  ],
                  [
                    0.02542,
                    0.9914
                  ],
                  [
                    0.02583,
                    0.9659
                  ],
                  [
                    0.02625,
                    0.9239
                  ],
                  [
                    0.02667,
                    0.866
                  ],
                  [
                    0.02708,
                    0.7934
                  ],
                  [
                    0.0275,
                    0.7071
                  ],
                  [
                    0.02792,
                    0.6088
                  ],
                  [
                    0.02833,
                    0.5
                  ],
                  [
                    0.02875,
                    0.3827
                  ],
                  [
                    0.02917,
                    0.2588
                  ],
                  [
                    0.02958,
                    0.1305
                  ],
                  [
                    0.03,
                    0.0
                  ],
                  [
                    0.03042,
                    -0.1305
                  ],
                  [
                    0.03083,
                    -0.2588
                  ],
                  [
                    0.03125,
                    -0.3827
                  ],
                  [
                    0.03167,
                    -0.5
                  ],
                  [
                    0.03208,
                    -0.6088
                  ],
                  [
                    0.0325,
                    -0.7071
                  ],
                  [
                    0.03292,
                    -0.7934
                  ],
                  [
                    0.03333,
                    -0.866
                  ],
                  [
                    0.03375,
                    -0.9239
                  ],
                  [
                    0.03417,
                    -0.9659
                  ],
                  [
                    0.03458,
                    -0.9914
                  ],
                  [
                    0.035,
                    -1.0
                  ],
                  [
                    0.03542,
                    -0.9914
                  ],
                  [
                    0.03583,
                    -0.9659
                  ],
                  [
                    0.03625,
                    -0.9239
                  ],
                  [
                    0.03667,
                    -0.866
                  ],
                  [
                    0.03708,
                    -0.7934
                  ],
                  [
                    0.0375,
                    -0.7071
                  ],
                  [
                    0.03792,
                    -0.6088
                  ],
                  [
                    0.03833,
                    -0.5
                  ],
                  [
                    0.03875,
                    -0.3827
                  ],
                  [
                    0.03917,
                    -0.2588
                  ],
                  [
                    0.03958,
                    -0.1305
                  ],
                  [
                    0.04,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.005,
                  1.1
                ],
                "text": "P"
              },
              {
                "at": [
                  0.01,
                  0.12
                ],
                "text": "Q"
              },
              {
                "at": [
                  0.015,
                  -1.15
                ],
                "text": "R"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "ac-generator.p-peak-pos",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** when is the e.m.f. of an a.c. generator at a maximum?",
      "options": [
        {
          "text": "When the coil is at right angles to the field",
          "feedback": "Then it's zero."
        },
        {
          "text": "When the plane of the coil is parallel to the magnetic field",
          "correct": true,
          "feedback": "Yes. The sides cut the field fastest."
        },
        {
          "text": "When the coil stops",
          "feedback": "It doesn't stop."
        },
        {
          "text": "When the brushes touch the gap",
          "feedback": "Slip rings have no gap."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a generator coil is turned faster. How does the output change?",
      "options": [
        {
          "text": "Only the frequency increases",
          "feedback": "The peaks also increase."
        },
        {
          "text": "The peak e.m.f. increases and the frequency increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only the peak increases",
          "feedback": "The frequency also increases."
        },
        {
          "text": "It becomes d.c.",
          "feedback": "It's still a.c."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-magnet-rotate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why does a generator with a rotating magnet and a fixed coil not need slip rings?",
      "options": [
        {
          "text": "The coil doesn't move, so its wires can be connected directly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It produces d.c.",
          "feedback": "It still produces a.c."
        },
        {
          "text": "Magnets conduct the current",
          "feedback": "The fixed coil connects directly."
        },
        {
          "text": "It has no coil",
          "feedback": "It has a fixed coil."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-def-slip",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state the purpose of slip rings in an a.c. generator.",
      "modelAnswer": "To connect the rotating coil to the external circuit (through brushes) without the wires twisting.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "ac-generator.p-short-zero",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why the e.m.f. of an a.c. generator is zero when the coil is at right angles to the magnetic field.",
      "modelAnswer": "At that position the sides of the coil move parallel to (along) the field lines.\nThey cut no field lines, so no e.m.f. is induced.",
      "form": "short",
      "extended": true
    },
    {
      "id": "ac-generator.p-desc-generator",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** describe the structure and action of a simple a.c. generator with a rotating coil.",
      "modelAnswer": "A coil of wire is rotated between the poles of a magnet.\nAs the sides of the coil cut the magnetic field, an e.m.f. is induced.\nEvery half turn the sides move the opposite way through the field, so the e.m.f. reverses (a.c.).\nSlip rings and brushes connect the coil to the external circuit.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ac-generator.p-d-period",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** from the graph, what is the frequency of the a.c. output?",
      "options": [
        {
          "text": "50 Hz",
          "correct": true,
          "feedback": "Yes. One cycle takes 0.020 s."
        },
        {
          "text": "0.020 Hz",
          "feedback": "That's the period in seconds."
        },
        {
          "text": "25 Hz",
          "feedback": "Two cycles take 0.040 s; one cycle 0.020 s."
        },
        {
          "text": "100 Hz",
          "feedback": "f = 1 ÷ 0.020."
        }
      ],
      "figure": {
        "alt": "Graph of e.m.f. against time for an a.c. generator: a smooth wave with peaks of +1.0 V and troughs of −1.0 V; two complete cycles in 0.040 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.04
            },
            "y": {
              "label": "e.m.f. / V",
              "max": 1.3,
              "ticks": [
                -1.0,
                0,
                1.0
              ],
              "min": -1.3
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.00042,
                    0.1305
                  ],
                  [
                    0.00083,
                    0.2588
                  ],
                  [
                    0.00125,
                    0.3827
                  ],
                  [
                    0.00167,
                    0.5
                  ],
                  [
                    0.00208,
                    0.6088
                  ],
                  [
                    0.0025,
                    0.7071
                  ],
                  [
                    0.00292,
                    0.7934
                  ],
                  [
                    0.00333,
                    0.866
                  ],
                  [
                    0.00375,
                    0.9239
                  ],
                  [
                    0.00417,
                    0.9659
                  ],
                  [
                    0.00458,
                    0.9914
                  ],
                  [
                    0.005,
                    1.0
                  ],
                  [
                    0.00542,
                    0.9914
                  ],
                  [
                    0.00583,
                    0.9659
                  ],
                  [
                    0.00625,
                    0.9239
                  ],
                  [
                    0.00667,
                    0.866
                  ],
                  [
                    0.00708,
                    0.7934
                  ],
                  [
                    0.0075,
                    0.7071
                  ],
                  [
                    0.00792,
                    0.6088
                  ],
                  [
                    0.00833,
                    0.5
                  ],
                  [
                    0.00875,
                    0.3827
                  ],
                  [
                    0.00917,
                    0.2588
                  ],
                  [
                    0.00958,
                    0.1305
                  ],
                  [
                    0.01,
                    0.0
                  ],
                  [
                    0.01042,
                    -0.1305
                  ],
                  [
                    0.01083,
                    -0.2588
                  ],
                  [
                    0.01125,
                    -0.3827
                  ],
                  [
                    0.01167,
                    -0.5
                  ],
                  [
                    0.01208,
                    -0.6088
                  ],
                  [
                    0.0125,
                    -0.7071
                  ],
                  [
                    0.01292,
                    -0.7934
                  ],
                  [
                    0.01333,
                    -0.866
                  ],
                  [
                    0.01375,
                    -0.9239
                  ],
                  [
                    0.01417,
                    -0.9659
                  ],
                  [
                    0.01458,
                    -0.9914
                  ],
                  [
                    0.015,
                    -1.0
                  ],
                  [
                    0.01542,
                    -0.9914
                  ],
                  [
                    0.01583,
                    -0.9659
                  ],
                  [
                    0.01625,
                    -0.9239
                  ],
                  [
                    0.01667,
                    -0.866
                  ],
                  [
                    0.01708,
                    -0.7934
                  ],
                  [
                    0.0175,
                    -0.7071
                  ],
                  [
                    0.01792,
                    -0.6088
                  ],
                  [
                    0.01833,
                    -0.5
                  ],
                  [
                    0.01875,
                    -0.3827
                  ],
                  [
                    0.01917,
                    -0.2588
                  ],
                  [
                    0.01958,
                    -0.1305
                  ],
                  [
                    0.02,
                    -0.0
                  ],
                  [
                    0.02042,
                    0.1305
                  ],
                  [
                    0.02083,
                    0.2588
                  ],
                  [
                    0.02125,
                    0.3827
                  ],
                  [
                    0.02167,
                    0.5
                  ],
                  [
                    0.02208,
                    0.6088
                  ],
                  [
                    0.0225,
                    0.7071
                  ],
                  [
                    0.02292,
                    0.7934
                  ],
                  [
                    0.02333,
                    0.866
                  ],
                  [
                    0.02375,
                    0.9239
                  ],
                  [
                    0.02417,
                    0.9659
                  ],
                  [
                    0.02458,
                    0.9914
                  ],
                  [
                    0.025,
                    1.0
                  ],
                  [
                    0.02542,
                    0.9914
                  ],
                  [
                    0.02583,
                    0.9659
                  ],
                  [
                    0.02625,
                    0.9239
                  ],
                  [
                    0.02667,
                    0.866
                  ],
                  [
                    0.02708,
                    0.7934
                  ],
                  [
                    0.0275,
                    0.7071
                  ],
                  [
                    0.02792,
                    0.6088
                  ],
                  [
                    0.02833,
                    0.5
                  ],
                  [
                    0.02875,
                    0.3827
                  ],
                  [
                    0.02917,
                    0.2588
                  ],
                  [
                    0.02958,
                    0.1305
                  ],
                  [
                    0.03,
                    0.0
                  ],
                  [
                    0.03042,
                    -0.1305
                  ],
                  [
                    0.03083,
                    -0.2588
                  ],
                  [
                    0.03125,
                    -0.3827
                  ],
                  [
                    0.03167,
                    -0.5
                  ],
                  [
                    0.03208,
                    -0.6088
                  ],
                  [
                    0.0325,
                    -0.7071
                  ],
                  [
                    0.03292,
                    -0.7934
                  ],
                  [
                    0.03333,
                    -0.866
                  ],
                  [
                    0.03375,
                    -0.9239
                  ],
                  [
                    0.03417,
                    -0.9659
                  ],
                  [
                    0.03458,
                    -0.9914
                  ],
                  [
                    0.035,
                    -1.0
                  ],
                  [
                    0.03542,
                    -0.9914
                  ],
                  [
                    0.03583,
                    -0.9659
                  ],
                  [
                    0.03625,
                    -0.9239
                  ],
                  [
                    0.03667,
                    -0.866
                  ],
                  [
                    0.03708,
                    -0.7934
                  ],
                  [
                    0.0375,
                    -0.7071
                  ],
                  [
                    0.03792,
                    -0.6088
                  ],
                  [
                    0.03833,
                    -0.5
                  ],
                  [
                    0.03875,
                    -0.3827
                  ],
                  [
                    0.03917,
                    -0.2588
                  ],
                  [
                    0.03958,
                    -0.1305
                  ],
                  [
                    0.04,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.005,
                  1.1
                ],
                "text": "P"
              },
              {
                "at": [
                  0.01,
                  0.12
                ],
                "text": "Q"
              },
              {
                "at": [
                  0.015,
                  -1.15
                ],
                "text": "R"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "ac-generator.p-d-sketch-emf",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** a generator coil starts with its plane parallel to the field (e.m.f. at a peak) and turns once in 0.020 s. Sketch the e.m.f. against time for one turn.",
      "x": {
        "label": "time / ms",
        "max": 20,
        "ticks": [
          0,
          5,
          10,
          15,
          20
        ]
      },
      "y": {
        "label": "e.m.f.",
        "max": 1.2,
        "ticks": [
          -1,
          0,
          1
        ],
        "min": -1.2
      },
      "segments": [
        {
          "from": 0.5,
          "to": 9.5,
          "shape": "fall",
          "label": "Falls from a peak to a trough"
        },
        {
          "from": 10.5,
          "to": 19.5,
          "shape": "rise",
          "label": "Rises back to a peak"
        }
      ],
      "model": [
        [
          0,
          1
        ],
        [
          5,
          0
        ],
        [
          10,
          -1
        ],
        [
          15,
          0
        ],
        [
          20,
          1
        ]
      ],
      "explanation": "Starting at a peak, the e.m.f. falls through zero (quarter turn) to a trough (half turn), then rises back through zero to a peak after one full turn.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 1,
          "tolX": 1.5,
          "tolY": 0.25,
          "label": "Starts at a peak"
        },
        {
          "x": 10,
          "y": -1,
          "tolX": 1.5,
          "tolY": 0.25,
          "label": "Trough after half a turn"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "ac-generator.p-st-gen",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a simple a.c. generator has a coil rotating between the poles of a magnet.",
      "parts": [
        {
          "kind": "written",
          "id": "ac-generator.p-st-gen-1",
          "question": "State why an e.m.f. is induced in the coil.",
          "modelAnswer": "The sides of the coil cut through the magnetic field lines as it rotates.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "ac-generator.p-st-gen-2",
          "question": "State the position of the coil when the e.m.f. is a maximum.",
          "modelAnswer": "When the plane of the coil is parallel to the magnetic field.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "ac-generator.p-st-gen-3",
          "question": "State two ways of increasing the peak e.m.f.",
          "modelAnswer": "Rotate the coil faster.\nUse more turns (or a stronger magnet).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "ac-generator.p-st-gen-4",
          "question": "What connects the coil to the external circuit?",
          "options": [
            {
              "text": "A fuse",
              "feedback": "Slip rings and brushes."
            },
            {
              "text": "A diode",
              "feedback": "Slip rings and brushes."
            },
            {
              "text": "Slip rings and brushes",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A split-ring commutator",
              "feedback": "That's a d.c. motor."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "ac-generator.p-freq",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a generator coil turns 3000 times per minute. What is the frequency of its output?",
      "options": [
        {
          "text": "3000 Hz",
          "feedback": "Convert per minute to per second."
        },
        {
          "text": "25 Hz",
          "feedback": "3000 ÷ 60 = 50."
        },
        {
          "text": "100 Hz",
          "feedback": "One cycle per turn: 50 Hz."
        },
        {
          "text": "50 Hz",
          "correct": true,
          "feedback": "Yes. 3000 ÷ 60 = 50 turns per second."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-graph-half",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** on an e.m.f.–time graph from a generator, how far has the coil turned between a peak and the next trough?",
      "options": [
        {
          "text": "Two turns",
          "feedback": "Half a turn."
        },
        {
          "text": "A full turn",
          "feedback": "Peak to peak is a full turn."
        },
        {
          "text": "Half a turn (180°)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A quarter turn",
          "feedback": "Peak to zero is a quarter turn."
        }
      ],
      "extended": true
    },
    {
      "id": "ac-generator.p-desc-cycle",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe and explain how the e.m.f. of a simple a.c. generator changes during one complete turn of the coil, starting with the coil at right angles to the field.",
      "modelAnswer": "At the start the coil's sides move along the field lines, cutting none, so the e.m.f. is zero.\nAfter a quarter turn the coil is parallel to the field; its sides cut the lines fastest, so the e.m.f. is a maximum.\nAfter half a turn it is zero again; then the sides move the opposite way through the field, so the e.m.f. reverses, reaching a maximum in the other direction at three-quarters of a turn.\nAfter one full turn it is back to zero: one complete cycle of a.c.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ac-generator.p-d-quarter",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** on the graph, how long does the coil take to make one complete turn?",
      "options": [
        {
          "text": "0.010 s",
          "feedback": "That's half a turn."
        },
        {
          "text": "0.020 s",
          "correct": true,
          "feedback": "Yes. One cycle takes 0.020 s."
        },
        {
          "text": "0.005 s",
          "feedback": "That's a quarter turn."
        },
        {
          "text": "0.040 s",
          "feedback": "That's two turns."
        }
      ],
      "figure": {
        "alt": "Graph of e.m.f. against time for an a.c. generator: a smooth wave with peaks of +1.0 V and troughs of −1.0 V; two complete cycles in 0.040 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 0.04
            },
            "y": {
              "label": "e.m.f. / V",
              "max": 1.3,
              "ticks": [
                -1.0,
                0,
                1.0
              ],
              "min": -1.3
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.00042,
                    0.1305
                  ],
                  [
                    0.00083,
                    0.2588
                  ],
                  [
                    0.00125,
                    0.3827
                  ],
                  [
                    0.00167,
                    0.5
                  ],
                  [
                    0.00208,
                    0.6088
                  ],
                  [
                    0.0025,
                    0.7071
                  ],
                  [
                    0.00292,
                    0.7934
                  ],
                  [
                    0.00333,
                    0.866
                  ],
                  [
                    0.00375,
                    0.9239
                  ],
                  [
                    0.00417,
                    0.9659
                  ],
                  [
                    0.00458,
                    0.9914
                  ],
                  [
                    0.005,
                    1.0
                  ],
                  [
                    0.00542,
                    0.9914
                  ],
                  [
                    0.00583,
                    0.9659
                  ],
                  [
                    0.00625,
                    0.9239
                  ],
                  [
                    0.00667,
                    0.866
                  ],
                  [
                    0.00708,
                    0.7934
                  ],
                  [
                    0.0075,
                    0.7071
                  ],
                  [
                    0.00792,
                    0.6088
                  ],
                  [
                    0.00833,
                    0.5
                  ],
                  [
                    0.00875,
                    0.3827
                  ],
                  [
                    0.00917,
                    0.2588
                  ],
                  [
                    0.00958,
                    0.1305
                  ],
                  [
                    0.01,
                    0.0
                  ],
                  [
                    0.01042,
                    -0.1305
                  ],
                  [
                    0.01083,
                    -0.2588
                  ],
                  [
                    0.01125,
                    -0.3827
                  ],
                  [
                    0.01167,
                    -0.5
                  ],
                  [
                    0.01208,
                    -0.6088
                  ],
                  [
                    0.0125,
                    -0.7071
                  ],
                  [
                    0.01292,
                    -0.7934
                  ],
                  [
                    0.01333,
                    -0.866
                  ],
                  [
                    0.01375,
                    -0.9239
                  ],
                  [
                    0.01417,
                    -0.9659
                  ],
                  [
                    0.01458,
                    -0.9914
                  ],
                  [
                    0.015,
                    -1.0
                  ],
                  [
                    0.01542,
                    -0.9914
                  ],
                  [
                    0.01583,
                    -0.9659
                  ],
                  [
                    0.01625,
                    -0.9239
                  ],
                  [
                    0.01667,
                    -0.866
                  ],
                  [
                    0.01708,
                    -0.7934
                  ],
                  [
                    0.0175,
                    -0.7071
                  ],
                  [
                    0.01792,
                    -0.6088
                  ],
                  [
                    0.01833,
                    -0.5
                  ],
                  [
                    0.01875,
                    -0.3827
                  ],
                  [
                    0.01917,
                    -0.2588
                  ],
                  [
                    0.01958,
                    -0.1305
                  ],
                  [
                    0.02,
                    -0.0
                  ],
                  [
                    0.02042,
                    0.1305
                  ],
                  [
                    0.02083,
                    0.2588
                  ],
                  [
                    0.02125,
                    0.3827
                  ],
                  [
                    0.02167,
                    0.5
                  ],
                  [
                    0.02208,
                    0.6088
                  ],
                  [
                    0.0225,
                    0.7071
                  ],
                  [
                    0.02292,
                    0.7934
                  ],
                  [
                    0.02333,
                    0.866
                  ],
                  [
                    0.02375,
                    0.9239
                  ],
                  [
                    0.02417,
                    0.9659
                  ],
                  [
                    0.02458,
                    0.9914
                  ],
                  [
                    0.025,
                    1.0
                  ],
                  [
                    0.02542,
                    0.9914
                  ],
                  [
                    0.02583,
                    0.9659
                  ],
                  [
                    0.02625,
                    0.9239
                  ],
                  [
                    0.02667,
                    0.866
                  ],
                  [
                    0.02708,
                    0.7934
                  ],
                  [
                    0.0275,
                    0.7071
                  ],
                  [
                    0.02792,
                    0.6088
                  ],
                  [
                    0.02833,
                    0.5
                  ],
                  [
                    0.02875,
                    0.3827
                  ],
                  [
                    0.02917,
                    0.2588
                  ],
                  [
                    0.02958,
                    0.1305
                  ],
                  [
                    0.03,
                    0.0
                  ],
                  [
                    0.03042,
                    -0.1305
                  ],
                  [
                    0.03083,
                    -0.2588
                  ],
                  [
                    0.03125,
                    -0.3827
                  ],
                  [
                    0.03167,
                    -0.5
                  ],
                  [
                    0.03208,
                    -0.6088
                  ],
                  [
                    0.0325,
                    -0.7071
                  ],
                  [
                    0.03292,
                    -0.7934
                  ],
                  [
                    0.03333,
                    -0.866
                  ],
                  [
                    0.03375,
                    -0.9239
                  ],
                  [
                    0.03417,
                    -0.9659
                  ],
                  [
                    0.03458,
                    -0.9914
                  ],
                  [
                    0.035,
                    -1.0
                  ],
                  [
                    0.03542,
                    -0.9914
                  ],
                  [
                    0.03583,
                    -0.9659
                  ],
                  [
                    0.03625,
                    -0.9239
                  ],
                  [
                    0.03667,
                    -0.866
                  ],
                  [
                    0.03708,
                    -0.7934
                  ],
                  [
                    0.0375,
                    -0.7071
                  ],
                  [
                    0.03792,
                    -0.6088
                  ],
                  [
                    0.03833,
                    -0.5
                  ],
                  [
                    0.03875,
                    -0.3827
                  ],
                  [
                    0.03917,
                    -0.2588
                  ],
                  [
                    0.03958,
                    -0.1305
                  ],
                  [
                    0.04,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.005,
                  1.1
                ],
                "text": "P"
              },
              {
                "at": [
                  0.01,
                  0.12
                ],
                "text": "Q"
              },
              {
                "at": [
                  0.015,
                  -1.15
                ],
                "text": "R"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "ac-generator.p-d-sketch-fast",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a generator coil starts at 90° to the field (e.m.f. zero) and makes one turn in 0.020 s. Sketch e.m.f. against time for two turns.",
      "x": {
        "label": "time / ms",
        "max": 40,
        "ticks": [
          0,
          10,
          20,
          30,
          40
        ]
      },
      "y": {
        "label": "e.m.f.",
        "max": 1.2,
        "ticks": [
          -1,
          0,
          1
        ],
        "min": -1.2
      },
      "segments": [
        {
          "from": 0.5,
          "to": 4.5,
          "shape": "rise",
          "label": "Rises from zero to a peak"
        },
        {
          "from": 5.5,
          "to": 14.5,
          "shape": "fall",
          "label": "Falls to a trough"
        },
        {
          "from": 15.5,
          "to": 24.5,
          "shape": "rise",
          "label": "Rises to the next peak"
        },
        {
          "from": 25.5,
          "to": 34.5,
          "shape": "fall",
          "label": "Falls to the next trough"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          5,
          1
        ],
        [
          10,
          0
        ],
        [
          15,
          -1
        ],
        [
          20,
          0
        ],
        [
          25,
          1
        ],
        [
          30,
          0
        ],
        [
          35,
          -1
        ],
        [
          40,
          0
        ]
      ],
      "explanation": "A wave starting at zero: peaks at 5 ms and 25 ms, troughs at 15 ms and 35 ms, zeros every 10 ms (each half turn).",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 1.5,
          "tolY": 0.25,
          "label": "Starts at zero"
        },
        {
          "x": 15,
          "y": -1,
          "tolX": 2,
          "tolY": 0.3,
          "label": "Trough after three-quarters of a turn"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
  ],
  // practice-bank:end
};
