import type { Topic } from "../../schema";
import { ar } from "../shared";

export const standingWaves: Topic = {
  id: "standing-waves",
  title: "Standing waves on a string",
  summary: "Pluck a sitar string and it doesn't send a wave anywhere: it vibrates in place, in a pattern that fits exactly between its ends.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A guitarist lightly touches a string exactly at its middle and plucks it. The note jumps up an octave."],
      question: {
        kind: "mcq",
        id: "standing-waves.harmonic",
        question: "Why?",
        options: [
          {
            text: "Touching the middle forces a node there, so the string vibrates in two halves at twice the frequency",
            correct: true,
            feedback: "Yes. The fundamental is suppressed and the second harmonic sounds: double the frequency, one octave higher.",
          },
          { text: "Touching the string makes it tighter", feedback: "A light touch doesn't change the tension. It forces a still point in the middle." },
          { text: "It shortens the string by half for good", feedback: "A light touch doesn't clamp it; both halves still vibrate, but each half is one loop." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "On a string fixed at both ends, waves reflect back and forth. A wave $a\\sin(kx - \\omega t)$ and its reflection $a\\sin(kx + \\omega t)$ superpose.",
        "Their sum is $y = 2a\\sin kx\\cos\\omega t$. Notice $kx$ and $\\omega t$ are now separate: the pattern doesn't travel. Every point oscillates in step, with amplitude $2a\\sin kx$ depending on where it is.",
      ],
    },
    {
      type: "name-it",
      term: "Standing waves: nodes and antinodes",
      statement:
        "**Nodes** are points that never move ($\\sin kx = 0$); **antinodes** are points of largest amplitude. Neighbouring nodes (or antinodes) are $\\lambda/2$ apart. A string of length $L$ fixed at both ends must have nodes at both ends, so only certain wavelengths fit: these are its **normal modes** or **harmonics**.",
      formula: "L = n\\frac{\\lambda}{2} \;\\Rightarrow\; \\nu_n = \\frac{n v}{2L}, \\quad n = 1, 2, 3, \\ldots",
    },
    {
      type: "derivation",
      title: "Standing wave equation, nodes and antinodes",
      steps: [
        "Two identical waves travel in opposite directions: $y_1 = a\\sin(kx - \\omega t)$ and $y_2 = a\\sin(kx + \\omega t)$.",
        "Add them using $\\sin A + \\sin B = 2\\sin\\frac{A + B}{2}\\cos\\frac{A - B}{2}$: $y = 2a\\sin kx\\cos\\omega t$.",
        "Every point oscillates at $\\omega$, but with amplitude $2a\\sin kx$, which depends on position. The pattern doesn't travel.",
        "Nodes (amplitude zero): $\\sin kx = 0$, so $kx = n\\pi$ and $x = n\\frac{\\lambda}{2}$.",
        "Antinodes (amplitude $2a$): $\\sin kx = \\pm1$, so $kx = (n + \\tfrac12)\\pi$ and $x = (n + \\tfrac12)\\frac{\\lambda}{2}$. Neighbouring nodes are $\\lambda/2$ apart.",
      ],
      result: "y = 2a\\sin kx\\cos\\omega t",
    },
    {
      type: "derivation",
      title: "Harmonics of a string fixed at both ends",
      steps: [
        "Both fixed ends must be nodes. Nodes are $\\lambda/2$ apart, so the string holds a whole number of half-wavelengths: $L = n\\frac{\\lambda}{2}$.",
        "So $\\lambda_n = \\frac{2L}{n}$ and $\\nu_n = \\frac{v}{\\lambda_n} = \\frac{nv}{2L}$, with $n = 1, 2, 3, \\dots$",
        "$n = 1$ is the fundamental, $\\nu_1 = \\frac{v}{2L}$. The frequencies go 1 : 2 : 3: every harmonic is possible.",
      ],
      result: "\\nu_n = \\frac{nv}{2L}",
    },
    {
      type: "visual",
      visual: "standing-wave",
      caption: "Pick a system and a mode. N marks nodes, A antinodes. The frequency is shown in terms of the wave speed v and length L.",
    },
    {
      type: "predict",
      messages: ["A sitar string 0.80 m long carries waves at 320 m/s."],
      question: {
        kind: "mcq",
        id: "standing-waves.sitar",
        question: "What is its fundamental frequency?",
        options: [
          { text: "200 Hz", correct: true, feedback: "Yes. $\\nu_1 = v/2L = 320/1.6$. Its harmonics are 400, 600, 800 Hz…" },
          { text: "400 Hz", feedback: "That's $v/L$, the second harmonic. The fundamental has $\\lambda = 2L$." },
          { text: "100 Hz", feedback: "That would be $v/4L$, which is for a pipe closed at one end." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "standing-waves.energy",
        question: "Does a standing wave carry energy along the string, from one end to the other?",
        options: [
          {
            text: "No: energy sloshes back and forth within each loop but doesn't travel past the nodes",
            correct: true,
            feedback: "Yes. Nodes never move, so no work is done across them. The two component waves carry equal energy in opposite directions.",
          },
          { text: "Yes, from the plucked end to the other", feedback: "A standing wave is two equal travelling waves going opposite ways. Their energy flows cancel." },
          { text: "Yes, but only through the antinodes", feedback: "Energy can't cross the nodes, which never move." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A string 1.5 m long, fixed at both ends, vibrates in 3 loops at 120 Hz. Find the wavelength, the wave speed and the fundamental frequency.",
      steps: [
        "Each loop is half a wavelength: $3 \\times \\frac{\\lambda}{2} = 1.5$ m, so $\\lambda = 1.0$ m.",
        "$v = \\nu\\lambda = 120 \\times 1.0 = 120$ m s⁻¹.",
        "Three loops is the 3rd harmonic, so the fundamental is $120/3$.",
      ],
      answer: "1.0 m; 120 m s⁻¹; 40 Hz.",
    },
    {
      type: "explain-it",
      id: "standing-waves.explain-modes",
      prompt: "Why can a string fixed at both ends vibrate only at certain frequencies?",
      modelAnswer:
        "Both fixed ends must be nodes. Neighbouring nodes are half a wavelength apart, so the string's length must hold a whole number of half-wavelengths: $L = n\\lambda/2$. With the wave speed fixed by tension and mass per length, $\\nu = v/\\lambda = nv/2L$. Only these frequencies (the fundamental and its harmonics) satisfy the boundary conditions; others cancel themselves out after reflections.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "standing-waves.exam-distance",
          question: "What is the distance between two consecutive nodes in a standing wave?",
          modelAnswer: "$\\lambda/2$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "standing-waves.exam-ar-phase",
          question:
            "**Assertion (A):** In a standing wave, all particles between two adjacent nodes vibrate in phase.\n**Reason (R):** In $y = 2a\\sin kx\\cos\\omega t$, the time-varying part $\\cos\\omega t$ is the same for every point.",
          options: ar(0, [
            "Correct. Within a loop, $\\sin kx$ has one sign, so all points move together.",
            "R is why they're in phase, so it does explain A.",
            "R is true.",
            "A is true (adjacent loops are opposite in phase).",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "standing-waves.exam-third",
          question: "A string fixed at both ends vibrates in its third harmonic. How many nodes and antinodes are there, and what is the wavelength in terms of the length $L$?",
          modelAnswer: "4 nodes (including both ends) and 3 antinodes; $L = 3\\lambda/2$, so $\\lambda = 2L/3$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "standing-waves.exam-tension",
          question: "A string's fundamental is 200 Hz. Its tension is increased by 44%. The new fundamental is:",
          options: [
            { text: "240 Hz", correct: true, feedback: "Yes. $\\nu \\propto v \\propto \\sqrt T$: $\\sqrt{1.44} = 1.2$." },
            { text: "288 Hz", feedback: "Frequency goes as $\\sqrt T$, not $T$." },
            { text: "166 Hz", feedback: "More tension raises the pitch." },
            { text: "200 Hz", feedback: "Tension changes the wave speed, and so the frequency." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Node", meaning: "Point of zero amplitude in a standing wave." },
        { term: "Antinode", meaning: "Point of maximum amplitude." },
      ],
      formulas: [
        { tex: "y = 2a\\sin kx\\cos\\omega t", note: "Standing wave.", units: "m" },
        { tex: "\\nu_n = \\frac{nv}{2L},\\quad n = 1, 2, 3, \\ldots", note: "String fixed at both ends.", units: "Hz" },
      ],
      points: [
        "Adjacent nodes are $\\lambda/2$ apart; node to antinode $\\lambda/4$.",
        "All points in a loop vibrate in phase; neighbouring loops are opposite.",
        "No net energy transport.",
        "$n$th harmonic: $n + 1$ nodes, $n$ antinodes.",
      ],
      mistakes: [
        "Don't say a standing wave carries energy along the string.",
        "Don't put the node spacing at $\\lambda$; it's $\\lambda/2$.",
      ],
      examTips: [
        "Sketch the mode with N and A marked.",
        "Frequency ∝ $\\sqrt{T}$ for a string.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standing-waves.p-node-gap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a standing wave, the distance between two neighbouring nodes is",
      "options": [
        {
          "text": "$\\lambda/4$",
          "feedback": "That's node to antinode."
        },
        {
          "text": "$2\\lambda$",
          "feedback": "Nodes are much closer."
        },
        {
          "text": "$\\lambda/2$",
          "correct": true,
          "feedback": "Nodes are half a wavelength apart."
        },
        {
          "text": "$\\lambda$",
          "feedback": "That's between alternate nodes."
        }
      ]
    },
    {
      "id": "standing-waves.p-string-harmonics",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A string 0.5 m long is fixed at both ends, and waves travel on it at 200 m s⁻¹. Find its fundamental frequency and second harmonic.",
      "modelAnswer": "In the fundamental mode the string is half a wavelength long, so the frequency is $\\nu_1 = v/2L = 200/1 = 200$ Hz.\nThe second harmonic is twice this, $\\nu_2 = 2\\nu_1 = 400$ Hz."
    },
    {
      "id": "standing-waves.p-nodes-eq",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two identical waves travelling in opposite directions, $y_1 = a\\sin(kx - \\omega t)$ and $y_2 = a\\sin(kx + \\omega t)$, superpose. Find the resultant and the positions of nodes and antinodes.",
      "modelAnswer": "Adding the two waves gives $y = 2a\\sin kx\\cos\\omega t$: each point oscillates with amplitude $2a\\sin kx$, which depends on its position.\nNodes, where the amplitude is zero, occur where $\\sin kx = 0$, i.e. at $x = 0, \\lambda/2, \\lambda, \\ldots$\nAntinodes, where the amplitude is greatest ($2a$), occur where $|\\sin kx| = 1$, i.e. at $x = \\lambda/4, 3\\lambda/4, \\ldots$"
    },
    {
      "id": "standing-waves.p-string-modes",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) How are standing waves formed on a string fixed at both ends? (b) Derive the frequencies of its normal modes. (c) What are harmonics? (d) Find the first three harmonics for a 1 m string on which waves travel at 300 m s⁻¹.",
      "modelAnswer": "(a) Waves travel along the string, reflect from the fixed ends and superpose with the incoming waves, forming a standing wave with nodes and antinodes.\n(b) Both ends must be nodes, so the string must hold a whole number of half-wavelengths: $L = n\\lambda/2$.\nSo the normal-mode frequencies are $\\nu_n = v/\\lambda = nv/2L$, with $n = 1, 2, 3, \\ldots$\n(c) Harmonics are whole-number multiples of the fundamental frequency; the string can vibrate at all of them.\n(d) For this string $v/2L = 150$ Hz, so the first three harmonics are 150 Hz, 300 Hz and 450 Hz."
    },
    {
      "id": "standing-waves.p-sonometer",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A wire 1 m long and of mass 10 g is fixed at both ends and stretched with a tension of 400 N. Find (a) the wave speed, (b) the fundamental frequency, (c) the frequency of the third harmonic and the number of nodes in it, (d) the tension needed for a fundamental of 200 Hz.",
      "modelAnswer": "(a) The mass per unit length is $\\mu = 0.01$ kg m⁻¹, so the wave speed is $v = \\sqrt{T/\\mu} = \\sqrt{400/0.01} = 200$ m s⁻¹.\n(b) The fundamental frequency is $\\nu_1 = v/2L = 200/2 = 100$ Hz.\n(c) The third harmonic is $3\\nu_1 = 300$ Hz.\nIn it the wire vibrates in three loops, so there are 4 nodes (including the two ends) and 3 antinodes.\n(d) Doubling the frequency needs double the wave speed, i.e. four times the tension, 1600 N.",
      "figure": {
        "alt": "A 1 m wire fixed at both ends vibrating in three loops (third harmonic), with 4 nodes including the ends.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 1.1,
              "ticks": [
                0.5,
                1
              ]
            },
            "y": {
              "label": "y",
              "max": 1.4,
              "min": -1.4
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.0167,
                    0.1564
                  ],
                  [
                    0.0333,
                    0.309
                  ],
                  [
                    0.05,
                    0.454
                  ],
                  [
                    0.0667,
                    0.5878
                  ],
                  [
                    0.0833,
                    0.7071
                  ],
                  [
                    0.1,
                    0.809
                  ],
                  [
                    0.1167,
                    0.891
                  ],
                  [
                    0.1333,
                    0.9511
                  ],
                  [
                    0.15,
                    0.9877
                  ],
                  [
                    0.1667,
                    1.0
                  ],
                  [
                    0.1833,
                    0.9877
                  ],
                  [
                    0.2,
                    0.9511
                  ],
                  [
                    0.2167,
                    0.891
                  ],
                  [
                    0.2333,
                    0.809
                  ],
                  [
                    0.25,
                    0.7071
                  ],
                  [
                    0.2667,
                    0.5878
                  ],
                  [
                    0.2833,
                    0.454
                  ],
                  [
                    0.3,
                    0.309
                  ],
                  [
                    0.3167,
                    0.1564
                  ],
                  [
                    0.3333,
                    0.0
                  ],
                  [
                    0.35,
                    -0.1564
                  ],
                  [
                    0.3667,
                    -0.309
                  ],
                  [
                    0.3833,
                    -0.454
                  ],
                  [
                    0.4,
                    -0.5878
                  ],
                  [
                    0.4167,
                    -0.7071
                  ],
                  [
                    0.4333,
                    -0.809
                  ],
                  [
                    0.45,
                    -0.891
                  ],
                  [
                    0.4667,
                    -0.9511
                  ],
                  [
                    0.4833,
                    -0.9877
                  ],
                  [
                    0.5,
                    -1.0
                  ],
                  [
                    0.5167,
                    -0.9877
                  ],
                  [
                    0.5333,
                    -0.9511
                  ],
                  [
                    0.55,
                    -0.891
                  ],
                  [
                    0.5667,
                    -0.809
                  ],
                  [
                    0.5833,
                    -0.7071
                  ],
                  [
                    0.6,
                    -0.5878
                  ],
                  [
                    0.6167,
                    -0.454
                  ],
                  [
                    0.6333,
                    -0.309
                  ],
                  [
                    0.65,
                    -0.1564
                  ],
                  [
                    0.6667,
                    -0.0
                  ],
                  [
                    0.6833,
                    0.1564
                  ],
                  [
                    0.7,
                    0.309
                  ],
                  [
                    0.7167,
                    0.454
                  ],
                  [
                    0.7333,
                    0.5878
                  ],
                  [
                    0.75,
                    0.7071
                  ],
                  [
                    0.7667,
                    0.809
                  ],
                  [
                    0.7833,
                    0.891
                  ],
                  [
                    0.8,
                    0.9511
                  ],
                  [
                    0.8167,
                    0.9877
                  ],
                  [
                    0.8333,
                    1.0
                  ],
                  [
                    0.85,
                    0.9877
                  ],
                  [
                    0.8667,
                    0.9511
                  ],
                  [
                    0.8833,
                    0.891
                  ],
                  [
                    0.9,
                    0.809
                  ],
                  [
                    0.9167,
                    0.7071
                  ],
                  [
                    0.9333,
                    0.5878
                  ],
                  [
                    0.95,
                    0.454
                  ],
                  [
                    0.9667,
                    0.309
                  ],
                  [
                    0.9833,
                    0.1564
                  ],
                  [
                    1.0,
                    0.0
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0.0,
                    -0.0
                  ],
                  [
                    0.0167,
                    -0.1564
                  ],
                  [
                    0.0333,
                    -0.309
                  ],
                  [
                    0.05,
                    -0.454
                  ],
                  [
                    0.0667,
                    -0.5878
                  ],
                  [
                    0.0833,
                    -0.7071
                  ],
                  [
                    0.1,
                    -0.809
                  ],
                  [
                    0.1167,
                    -0.891
                  ],
                  [
                    0.1333,
                    -0.9511
                  ],
                  [
                    0.15,
                    -0.9877
                  ],
                  [
                    0.1667,
                    -1.0
                  ],
                  [
                    0.1833,
                    -0.9877
                  ],
                  [
                    0.2,
                    -0.9511
                  ],
                  [
                    0.2167,
                    -0.891
                  ],
                  [
                    0.2333,
                    -0.809
                  ],
                  [
                    0.25,
                    -0.7071
                  ],
                  [
                    0.2667,
                    -0.5878
                  ],
                  [
                    0.2833,
                    -0.454
                  ],
                  [
                    0.3,
                    -0.309
                  ],
                  [
                    0.3167,
                    -0.1564
                  ],
                  [
                    0.3333,
                    -0.0
                  ],
                  [
                    0.35,
                    0.1564
                  ],
                  [
                    0.3667,
                    0.309
                  ],
                  [
                    0.3833,
                    0.454
                  ],
                  [
                    0.4,
                    0.5878
                  ],
                  [
                    0.4167,
                    0.7071
                  ],
                  [
                    0.4333,
                    0.809
                  ],
                  [
                    0.45,
                    0.891
                  ],
                  [
                    0.4667,
                    0.9511
                  ],
                  [
                    0.4833,
                    0.9877
                  ],
                  [
                    0.5,
                    1.0
                  ],
                  [
                    0.5167,
                    0.9877
                  ],
                  [
                    0.5333,
                    0.9511
                  ],
                  [
                    0.55,
                    0.891
                  ],
                  [
                    0.5667,
                    0.809
                  ],
                  [
                    0.5833,
                    0.7071
                  ],
                  [
                    0.6,
                    0.5878
                  ],
                  [
                    0.6167,
                    0.454
                  ],
                  [
                    0.6333,
                    0.309
                  ],
                  [
                    0.65,
                    0.1564
                  ],
                  [
                    0.6667,
                    0.0
                  ],
                  [
                    0.6833,
                    -0.1564
                  ],
                  [
                    0.7,
                    -0.309
                  ],
                  [
                    0.7167,
                    -0.454
                  ],
                  [
                    0.7333,
                    -0.5878
                  ],
                  [
                    0.75,
                    -0.7071
                  ],
                  [
                    0.7667,
                    -0.809
                  ],
                  [
                    0.7833,
                    -0.891
                  ],
                  [
                    0.8,
                    -0.9511
                  ],
                  [
                    0.8167,
                    -0.9877
                  ],
                  [
                    0.8333,
                    -1.0
                  ],
                  [
                    0.85,
                    -0.9877
                  ],
                  [
                    0.8667,
                    -0.9511
                  ],
                  [
                    0.8833,
                    -0.891
                  ],
                  [
                    0.9,
                    -0.809
                  ],
                  [
                    0.9167,
                    -0.7071
                  ],
                  [
                    0.9333,
                    -0.5878
                  ],
                  [
                    0.95,
                    -0.454
                  ],
                  [
                    0.9667,
                    -0.309
                  ],
                  [
                    0.9833,
                    -0.1564
                  ],
                  [
                    1.0,
                    -0.0
                  ]
                ],
                "smooth": true,
                "dashed": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "standing-waves.p-ar-node-antinode",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The distance between a node and the nearest antinode is $\\lambda/4$.\n**Reason (R):** Neighbouring nodes are $\\lambda/2$ apart, with an antinode midway between them.",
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
      "id": "standing-waves.p-case-standing",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A string 1.2 m long, fixed at both ends, vibrates in the pattern shown at 150 Hz.",
      "parts": [
        {
          "kind": "mcq",
          "id": "standing-waves.p-case-standing-1",
          "question": "The wavelength is",
          "options": [
            {
              "text": "2.4 m",
              "feedback": "That's the fundamental."
            },
            {
              "text": "0.8 m",
              "correct": true,
              "feedback": "Three loops = 1.5 λ."
            },
            {
              "text": "0.4 m",
              "feedback": "That's one loop, λ/2."
            },
            {
              "text": "1.2 m",
              "feedback": "Each loop is λ/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standing-waves.p-case-standing-2",
          "question": "The wave speed on the string is",
          "options": [
            {
              "text": "120 m s⁻¹",
              "correct": true,
              "feedback": "150 × 0.8."
            },
            {
              "text": "180 m s⁻¹",
              "feedback": "Use λ = 0.8 m."
            },
            {
              "text": "60 m s⁻¹",
              "feedback": "150 × 0.8 = 120."
            },
            {
              "text": "360 m s⁻¹",
              "feedback": "That uses 2.4 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standing-waves.p-case-standing-3",
          "question": "The number of nodes, including the ends, is",
          "options": [
            {
              "text": "6",
              "feedback": "Three loops, four nodes."
            },
            {
              "text": "2",
              "feedback": "There are two inside as well."
            },
            {
              "text": "3",
              "feedback": "Count the ends too."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "Three loops need four nodes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "standing-waves.p-case-standing-4",
          "question": "The fundamental frequency of the string is",
          "options": [
            {
              "text": "150 Hz",
              "feedback": "This is the third harmonic."
            },
            {
              "text": "450 Hz",
              "feedback": "Divide by 3."
            },
            {
              "text": "50 Hz",
              "correct": true,
              "feedback": "150 ÷ 3."
            },
            {
              "text": "75 Hz",
              "feedback": "That would be the second harmonic's half."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A string fixed at both ends vibrating in three loops (the third harmonic), with nodes at both ends and two more equally spaced in between; the solid and dashed curves show the extreme positions.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 1.3,
              "ticks": [
                0.4,
                0.8,
                1.2
              ]
            },
            "y": {
              "label": "y",
              "max": 1.4,
              "min": -1.4
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.02,
                    0.1564
                  ],
                  [
                    0.04,
                    0.309
                  ],
                  [
                    0.06,
                    0.454
                  ],
                  [
                    0.08,
                    0.5878
                  ],
                  [
                    0.1,
                    0.7071
                  ],
                  [
                    0.12,
                    0.809
                  ],
                  [
                    0.14,
                    0.891
                  ],
                  [
                    0.16,
                    0.9511
                  ],
                  [
                    0.18,
                    0.9877
                  ],
                  [
                    0.2,
                    1.0
                  ],
                  [
                    0.22,
                    0.9877
                  ],
                  [
                    0.24,
                    0.9511
                  ],
                  [
                    0.26,
                    0.891
                  ],
                  [
                    0.28,
                    0.809
                  ],
                  [
                    0.3,
                    0.7071
                  ],
                  [
                    0.32,
                    0.5878
                  ],
                  [
                    0.34,
                    0.454
                  ],
                  [
                    0.36,
                    0.309
                  ],
                  [
                    0.38,
                    0.1564
                  ],
                  [
                    0.4,
                    0.0
                  ],
                  [
                    0.42,
                    -0.1564
                  ],
                  [
                    0.44,
                    -0.309
                  ],
                  [
                    0.46,
                    -0.454
                  ],
                  [
                    0.48,
                    -0.5878
                  ],
                  [
                    0.5,
                    -0.7071
                  ],
                  [
                    0.52,
                    -0.809
                  ],
                  [
                    0.54,
                    -0.891
                  ],
                  [
                    0.56,
                    -0.9511
                  ],
                  [
                    0.58,
                    -0.9877
                  ],
                  [
                    0.6,
                    -1.0
                  ],
                  [
                    0.62,
                    -0.9877
                  ],
                  [
                    0.64,
                    -0.9511
                  ],
                  [
                    0.66,
                    -0.891
                  ],
                  [
                    0.68,
                    -0.809
                  ],
                  [
                    0.7,
                    -0.7071
                  ],
                  [
                    0.72,
                    -0.5878
                  ],
                  [
                    0.74,
                    -0.454
                  ],
                  [
                    0.76,
                    -0.309
                  ],
                  [
                    0.78,
                    -0.1564
                  ],
                  [
                    0.8,
                    -0.0
                  ],
                  [
                    0.82,
                    0.1564
                  ],
                  [
                    0.84,
                    0.309
                  ],
                  [
                    0.86,
                    0.454
                  ],
                  [
                    0.88,
                    0.5878
                  ],
                  [
                    0.9,
                    0.7071
                  ],
                  [
                    0.92,
                    0.809
                  ],
                  [
                    0.94,
                    0.891
                  ],
                  [
                    0.96,
                    0.9511
                  ],
                  [
                    0.98,
                    0.9877
                  ],
                  [
                    1.0,
                    1.0
                  ],
                  [
                    1.02,
                    0.9877
                  ],
                  [
                    1.04,
                    0.9511
                  ],
                  [
                    1.06,
                    0.891
                  ],
                  [
                    1.08,
                    0.809
                  ],
                  [
                    1.1,
                    0.7071
                  ],
                  [
                    1.12,
                    0.5878
                  ],
                  [
                    1.14,
                    0.454
                  ],
                  [
                    1.16,
                    0.309
                  ],
                  [
                    1.18,
                    0.1564
                  ],
                  [
                    1.2,
                    0.0
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0.0,
                    -0.0
                  ],
                  [
                    0.02,
                    -0.1564
                  ],
                  [
                    0.04,
                    -0.309
                  ],
                  [
                    0.06,
                    -0.454
                  ],
                  [
                    0.08,
                    -0.5878
                  ],
                  [
                    0.1,
                    -0.7071
                  ],
                  [
                    0.12,
                    -0.809
                  ],
                  [
                    0.14,
                    -0.891
                  ],
                  [
                    0.16,
                    -0.9511
                  ],
                  [
                    0.18,
                    -0.9877
                  ],
                  [
                    0.2,
                    -1.0
                  ],
                  [
                    0.22,
                    -0.9877
                  ],
                  [
                    0.24,
                    -0.9511
                  ],
                  [
                    0.26,
                    -0.891
                  ],
                  [
                    0.28,
                    -0.809
                  ],
                  [
                    0.3,
                    -0.7071
                  ],
                  [
                    0.32,
                    -0.5878
                  ],
                  [
                    0.34,
                    -0.454
                  ],
                  [
                    0.36,
                    -0.309
                  ],
                  [
                    0.38,
                    -0.1564
                  ],
                  [
                    0.4,
                    -0.0
                  ],
                  [
                    0.42,
                    0.1564
                  ],
                  [
                    0.44,
                    0.309
                  ],
                  [
                    0.46,
                    0.454
                  ],
                  [
                    0.48,
                    0.5878
                  ],
                  [
                    0.5,
                    0.7071
                  ],
                  [
                    0.52,
                    0.809
                  ],
                  [
                    0.54,
                    0.891
                  ],
                  [
                    0.56,
                    0.9511
                  ],
                  [
                    0.58,
                    0.9877
                  ],
                  [
                    0.6,
                    1.0
                  ],
                  [
                    0.62,
                    0.9877
                  ],
                  [
                    0.64,
                    0.9511
                  ],
                  [
                    0.66,
                    0.891
                  ],
                  [
                    0.68,
                    0.809
                  ],
                  [
                    0.7,
                    0.7071
                  ],
                  [
                    0.72,
                    0.5878
                  ],
                  [
                    0.74,
                    0.454
                  ],
                  [
                    0.76,
                    0.309
                  ],
                  [
                    0.78,
                    0.1564
                  ],
                  [
                    0.8,
                    0.0
                  ],
                  [
                    0.82,
                    -0.1564
                  ],
                  [
                    0.84,
                    -0.309
                  ],
                  [
                    0.86,
                    -0.454
                  ],
                  [
                    0.88,
                    -0.5878
                  ],
                  [
                    0.9,
                    -0.7071
                  ],
                  [
                    0.92,
                    -0.809
                  ],
                  [
                    0.94,
                    -0.891
                  ],
                  [
                    0.96,
                    -0.9511
                  ],
                  [
                    0.98,
                    -0.9877
                  ],
                  [
                    1.0,
                    -1.0
                  ],
                  [
                    1.02,
                    -0.9877
                  ],
                  [
                    1.04,
                    -0.9511
                  ],
                  [
                    1.06,
                    -0.891
                  ],
                  [
                    1.08,
                    -0.809
                  ],
                  [
                    1.1,
                    -0.7071
                  ],
                  [
                    1.12,
                    -0.5878
                  ],
                  [
                    1.14,
                    -0.454
                  ],
                  [
                    1.16,
                    -0.309
                  ],
                  [
                    1.18,
                    -0.1564
                  ],
                  [
                    1.2,
                    -0.0
                  ]
                ],
                "smooth": true,
                "dashed": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
