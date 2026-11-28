import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gaussMagnetism: Topic = {
  id: "gauss-magnetism",
  title: "Magnetism and Gauss's law",
  summary: "Draw any closed surface you like, anywhere near any magnet. As many magnetic field lines leave it as enter it, every time.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["You draw a closed box around the north pole of a bar magnet only, leaving the south pole outside."],
      question: {
        kind: "mcq",
        id: "gauss-magnetism.box",
        question: "What's the net magnetic flux out of the box?",
        options: [
          {
            text: "Zero: the field lines leaving through the outside come back in through the magnet itself",
            correct: true,
            feedback: "Yes. Closed loops leave and re-enter any closed surface.",
          },
          { text: "Positive, because the north pole is inside", feedback: "There's no magnetic charge to enclose: lines continue through the magnet." },
          { text: "Negative", feedback: "Every line that leaves also enters." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Gauss's law for magnetism",
      statement:
        "The net magnetic flux through any closed surface is zero. Compare Gauss's law in electrostatics, where the net flux equals q/ε₀: here the 'enclosed magnetic charge' is always zero, because isolated magnetic poles don't exist.",
      formula: "\\oint \\vec B \\cdot d\\vec S = 0",
    },
    {
      type: "chat",
      messages: [
        "Since magnetic field lines form closed loops, any line that goes out through a closed surface must come back in somewhere. Outward and inward flux always balance.",
        "This gives a quick test of field-line sketches: if lines start or end at a point in empty space, or all spread out from a point, it can't be a magnetic field.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gauss-magnetism.sketch",
        question: "A sketch shows field lines all spreading outward from a single point, like the field of a point charge. Could it be a magnetic field?",
        options: [
          {
            text: "No: a small closed surface round that point would have net outward flux",
            correct: true,
            feedback: "Yes. That would need a magnetic monopole.",
          },
          { text: "Yes, near the north pole of a magnet", feedback: "Near a pole, lines continue through the magnet, so the net flux is still zero." },
          { text: "Yes, if the field is strong enough", feedback: "Strength doesn't change the law." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: “Net flux zero through a closed surface means B is zero everywhere on it.”"],
      question: {
        kind: "mcq",
        id: "gauss-magnetism.zero",
        question: "Is this right?",
        options: [
          {
            text: "No: B can be large on the surface; the outward and inward flux just cancel",
            correct: true,
            feedback: "Yes. Zero net flux doesn't mean zero field.",
          },
          { text: "Yes, always", feedback: "A surface round a bar magnet has a strong field on it." },
          { text: "Yes, but only for a sphere", feedback: "The shape doesn't matter." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "gauss-magnetism.explain",
      prompt: "State Gauss's law for magnetism and compare it with Gauss's law in electrostatics.",
      modelAnswer:
        "Gauss's law for magnetism states that the net magnetic flux through any closed surface is zero: ∮B·dS = 0. In electrostatics, the net electric flux through a closed surface equals the enclosed charge divided by ε₀, which can be non-zero because isolated charges exist. The magnetic law says that there are no isolated magnetic poles: magnetic field lines form closed loops, so every line leaving a closed surface must re-enter it, and the outward and inward fluxes cancel.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gauss-magnetism.exam-state",
          question: "State Gauss's law for magnetism.",
          modelAnswer: "The net magnetic flux through any closed surface is zero: ∮B·dS = 0.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gauss-magnetism.exam-ar-mono",
          question:
            "**Assertion (A):** The net magnetic flux through any closed surface is zero.\n**Reason (R):** Magnetic monopoles do not exist.",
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
          id: "gauss-magnetism.exam-diff",
          question: "Give two differences between the electric field lines of a charge distribution and magnetic field lines.",
          modelAnswer: "Electric field lines start on positive charges and end on negative charges, while magnetic field lines form closed loops.\nThe net electric flux through a closed surface can be non-zero (q/ε₀), but the net magnetic flux is always zero.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gauss-magnetism.exam-hemisphere",
          question: "A uniform field B passes through a hemisphere of radius R with its flat face perpendicular to B. The flux through the curved surface is:",
          options: [
            { text: "πR²B in size, equal to that through the flat face", correct: true, feedback: "Yes. Net flux through the closed surface is zero, so they're equal and opposite." },
            { text: "2πR²B", feedback: "Zero net flux: it must match the flat face." },
            { text: "zero", feedback: "Lines do cross the curved surface." },
            { text: "4πR²B", feedback: "Use Gauss's law for the closed hemisphere." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\oint \\vec B \\cdot d\\vec S = 0", note: "Gauss's law for magnetism." }],
      points: [
        "No magnetic monopoles: no 'enclosed magnetic charge'.",
        "Every field line leaving a closed surface re-enters it.",
        "Zero net flux doesn't mean zero field.",
      ],
      mistakes: ["Lines can't start or stop in empty space."],
      examTips: ["Use it to reject impossible field-line sketches."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gauss-magnetism.p-ar-flux",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The net magnetic flux through any closed surface is zero.\n**Reason (R):** Magnetic field lines form closed loops.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Every line leaving re-enters."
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
      "id": "gauss-magnetism.p-ar-north",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Magnetic field lines form closed loops.\n**Reason (R):** The net magnetic flux through a closed surface drawn round only the north pole of a magnet is positive.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the lines continue through the magnet, so the net flux is zero."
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
      "id": "gauss-magnetism.p-sketch-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Using Gauss's law for magnetism, explain which of these could represent a magnetic field: (a) lines spreading out from a point, (b) closed circles round a wire, (c) two lines crossing.",
      "modelAnswer": "(a) cannot be a magnetic field: a small surface round the point would have net outward flux, which would need a magnetic monopole.\n(b) can be a magnetic field: closed loops leave and enter any closed surface equally, giving zero net flux (this is a straight current's field).\n(c) cannot be any field: at the crossing point the field would have two directions."
    },
    {
      "id": "gauss-magnetism.p-filings-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Iron filings sprinkled on a card over a bar magnet show the field lines outside it. A student imagines a closed spherical surface enclosing only the north pole. The figure shows the field lines outside the magnet.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gauss-magnetism.p-filings-m-1",
          "question": "Outside the magnet, the field lines run",
          "options": [
            {
              "text": "straight outwards to infinity",
              "feedback": "They curve back to S."
            },
            {
              "text": "from the south pole to the north pole",
              "feedback": "That's inside."
            },
            {
              "text": "from the north pole to the south pole",
              "correct": true,
              "feedback": "N to S outside."
            },
            {
              "text": "in circles round the magnet",
              "feedback": "They loop from N to S."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-magnetism.p-filings-m-2",
          "question": "The net magnetic flux through the student's sphere is",
          "options": [
            {
              "text": "negative",
              "feedback": "Outward and inward flux balance."
            },
            {
              "text": "positive",
              "feedback": "Lines return inside the magnet."
            },
            {
              "text": "infinite",
              "feedback": "It's zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Gauss's law for magnetism."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-magnetism.p-filings-m-3",
          "question": "This is because",
          "options": [
            {
              "text": "the north pole is a magnetic charge",
              "feedback": "There are no magnetic charges."
            },
            {
              "text": "there's no field near the north pole",
              "feedback": "The field is strong there."
            },
            {
              "text": "the sphere has no area",
              "feedback": "It has area; the fluxes cancel."
            },
            {
              "text": "lines leaving the sphere re-enter through the part of the magnet inside it",
              "correct": true,
              "feedback": "Closed loops."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gauss-magnetism.p-filings-m-4",
          "question": "The filings never show two lines crossing because",
          "options": [
            {
              "text": "the magnet is too weak",
              "feedback": "Strength isn't the reason."
            },
            {
              "text": "B has only one direction at each point",
              "correct": true,
              "feedback": "Lines can't intersect."
            },
            {
              "text": "filings repel each other",
              "feedback": "It's about field direction."
            },
            {
              "text": "the field is zero at crossings",
              "feedback": "There are no crossings."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A bar magnet, N on the right, with curved field lines running from the N pole round to the S pole outside the magnet.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    171.4,
                    78.0
                  ],
                  [
                    170.8,
                    72.1
                  ],
                  [
                    170.0,
                    66.1
                  ],
                  [
                    169.0,
                    60.2
                  ],
                  [
                    167.6,
                    54.4
                  ],
                  [
                    165.9,
                    48.6
                  ],
                  [
                    163.6,
                    43.1
                  ],
                  [
                    160.9,
                    37.7
                  ],
                  [
                    157.5,
                    32.7
                  ],
                  [
                    153.6,
                    28.2
                  ],
                  [
                    149.1,
                    24.3
                  ],
                  [
                    144.0,
                    21.1
                  ],
                  [
                    138.5,
                    18.8
                  ],
                  [
                    132.6,
                    17.5
                  ],
                  [
                    126.7,
                    17.4
                  ],
                  [
                    120.8,
                    18.4
                  ],
                  [
                    115.1,
                    20.5
                  ],
                  [
                    110.0,
                    23.5
                  ],
                  [
                    105.4,
                    27.4
                  ],
                  [
                    101.4,
                    31.8
                  ],
                  [
                    98.0,
                    36.8
                  ],
                  [
                    95.2,
                    42.1
                  ],
                  [
                    93.0,
                    47.7
                  ],
                  [
                    91.3,
                    53.4
                  ],
                  [
                    90.0,
                    59.3
                  ],
                  [
                    89.1,
                    65.2
                  ],
                  [
                    88.6,
                    71.2
                  ],
                  [
                    88.2,
                    77.2
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  126.7,
                  17.4,
                  109.0,
                  20.4
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    171.4,
                    92.0
                  ],
                  [
                    170.8,
                    97.9
                  ],
                  [
                    170.0,
                    103.9
                  ],
                  [
                    169.0,
                    109.8
                  ],
                  [
                    167.6,
                    115.6
                  ],
                  [
                    165.9,
                    121.4
                  ],
                  [
                    163.6,
                    126.9
                  ],
                  [
                    160.9,
                    132.3
                  ],
                  [
                    157.5,
                    137.3
                  ],
                  [
                    153.6,
                    141.8
                  ],
                  [
                    149.1,
                    145.7
                  ],
                  [
                    144.0,
                    148.9
                  ],
                  [
                    138.5,
                    151.2
                  ],
                  [
                    132.6,
                    152.5
                  ],
                  [
                    126.7,
                    152.6
                  ],
                  [
                    120.8,
                    151.6
                  ],
                  [
                    115.1,
                    149.5
                  ],
                  [
                    110.0,
                    146.5
                  ],
                  [
                    105.4,
                    142.6
                  ],
                  [
                    101.4,
                    138.2
                  ],
                  [
                    98.0,
                    133.2
                  ],
                  [
                    95.2,
                    127.9
                  ],
                  [
                    93.0,
                    122.3
                  ],
                  [
                    91.3,
                    116.6
                  ],
                  [
                    90.0,
                    110.7
                  ],
                  [
                    89.1,
                    104.8
                  ],
                  [
                    88.6,
                    98.8
                  ],
                  [
                    88.2,
                    92.8
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  126.7,
                  152.6,
                  109.0,
                  149.6
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    169.8,
                    78.3
                  ],
                  [
                    167.9,
                    72.7
                  ],
                  [
                    165.8,
                    67.0
                  ],
                  [
                    163.4,
                    61.5
                  ],
                  [
                    160.7,
                    56.2
                  ],
                  [
                    157.5,
                    51.1
                  ],
                  [
                    153.8,
                    46.4
                  ],
                  [
                    149.5,
                    42.2
                  ],
                  [
                    144.6,
                    38.8
                  ],
                  [
                    139.2,
                    36.2
                  ],
                  [
                    133.4,
                    34.7
                  ],
                  [
                    127.4,
                    34.4
                  ],
                  [
                    121.5,
                    35.3
                  ],
                  [
                    115.9,
                    37.5
                  ],
                  [
                    110.8,
                    40.6
                  ],
                  [
                    106.3,
                    44.5
                  ],
                  [
                    102.4,
                    49.1
                  ],
                  [
                    99.0,
                    54.1
                  ],
                  [
                    96.3,
                    59.4
                  ],
                  [
                    93.9,
                    64.9
                  ],
                  [
                    91.9,
                    70.6
                  ],
                  [
                    90.2,
                    76.3
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  127.4,
                  34.4,
                  109.7,
                  37.1
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    169.8,
                    91.7
                  ],
                  [
                    167.9,
                    97.3
                  ],
                  [
                    165.8,
                    103.0
                  ],
                  [
                    163.4,
                    108.5
                  ],
                  [
                    160.7,
                    113.8
                  ],
                  [
                    157.5,
                    118.9
                  ],
                  [
                    153.8,
                    123.6
                  ],
                  [
                    149.5,
                    127.8
                  ],
                  [
                    144.6,
                    131.2
                  ],
                  [
                    139.2,
                    133.8
                  ],
                  [
                    133.4,
                    135.3
                  ],
                  [
                    127.4,
                    135.6
                  ],
                  [
                    121.5,
                    134.7
                  ],
                  [
                    115.9,
                    132.5
                  ],
                  [
                    110.8,
                    129.4
                  ],
                  [
                    106.3,
                    125.5
                  ],
                  [
                    102.4,
                    120.9
                  ],
                  [
                    99.0,
                    115.9
                  ],
                  [
                    96.3,
                    110.6
                  ],
                  [
                    93.9,
                    105.1
                  ],
                  [
                    91.9,
                    99.4
                  ],
                  [
                    90.2,
                    93.7
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  127.4,
                  135.6,
                  109.7,
                  132.9
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    168.3,
                    79.1
                  ],
                  [
                    165.0,
                    74.0
                  ],
                  [
                    161.6,
                    69.1
                  ],
                  [
                    158.0,
                    64.3
                  ],
                  [
                    154.0,
                    59.9
                  ],
                  [
                    149.5,
                    55.8
                  ],
                  [
                    144.6,
                    52.4
                  ],
                  [
                    139.2,
                    49.9
                  ],
                  [
                    133.4,
                    48.4
                  ],
                  [
                    127.4,
                    48.1
                  ],
                  [
                    121.5,
                    49.1
                  ],
                  [
                    115.9,
                    51.2
                  ],
                  [
                    110.7,
                    54.3
                  ],
                  [
                    106.1,
                    58.1
                  ],
                  [
                    102.1,
                    62.5
                  ],
                  [
                    98.4,
                    67.3
                  ],
                  [
                    95.1,
                    72.3
                  ],
                  [
                    92.1,
                    77.5
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  127.4,
                  48.1,
                  109.7,
                  51.1
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    168.3,
                    90.9
                  ],
                  [
                    165.0,
                    96.0
                  ],
                  [
                    161.6,
                    100.9
                  ],
                  [
                    158.0,
                    105.7
                  ],
                  [
                    154.0,
                    110.1
                  ],
                  [
                    149.5,
                    114.2
                  ],
                  [
                    144.6,
                    117.6
                  ],
                  [
                    139.2,
                    120.1
                  ],
                  [
                    133.4,
                    121.6
                  ],
                  [
                    127.4,
                    121.9
                  ],
                  [
                    121.5,
                    120.9
                  ],
                  [
                    115.9,
                    118.8
                  ],
                  [
                    110.7,
                    115.7
                  ],
                  [
                    106.1,
                    111.9
                  ],
                  [
                    102.1,
                    107.5
                  ],
                  [
                    98.4,
                    102.7
                  ],
                  [
                    95.1,
                    97.7
                  ],
                  [
                    92.1,
                    92.5
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  127.4,
                  121.9,
                  109.7,
                  118.9
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    166.6,
                    80.5
                  ],
                  [
                    162.0,
                    76.7
                  ],
                  [
                    157.3,
                    73.0
                  ],
                  [
                    152.3,
                    69.6
                  ],
                  [
                    147.2,
                    66.5
                  ],
                  [
                    141.7,
                    64.1
                  ],
                  [
                    136.0,
                    62.4
                  ],
                  [
                    130.0,
                    61.7
                  ],
                  [
                    124.0,
                    62.0
                  ],
                  [
                    118.2,
                    63.4
                  ],
                  [
                    112.7,
                    65.7
                  ],
                  [
                    107.5,
                    68.7
                  ],
                  [
                    102.6,
                    72.2
                  ],
                  [
                    97.9,
                    76.0
                  ],
                  [
                    93.4,
                    80.0
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  130.0,
                  61.7,
                  112.0,
                  62.6
                ],
                "arrow": true
              },
              {
                "poly": [
                  [
                    166.6,
                    89.5
                  ],
                  [
                    162.0,
                    93.3
                  ],
                  [
                    157.3,
                    97.0
                  ],
                  [
                    152.3,
                    100.4
                  ],
                  [
                    147.2,
                    103.5
                  ],
                  [
                    141.7,
                    105.9
                  ],
                  [
                    136.0,
                    107.6
                  ],
                  [
                    130.0,
                    108.3
                  ],
                  [
                    124.0,
                    108.0
                  ],
                  [
                    118.2,
                    106.6
                  ],
                  [
                    112.7,
                    104.3
                  ],
                  [
                    107.5,
                    101.3
                  ],
                  [
                    102.6,
                    97.8
                  ],
                  [
                    97.9,
                    94.0
                  ],
                  [
                    93.4,
                    90.0
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  130.0,
                  108.3,
                  112.0,
                  107.4
                ],
                "arrow": true
              },
              {
                "line": [
                  180.0,
                  85.0,
                  254.0,
                  85.0
                ],
                "accent": true
              },
              {
                "line": [
                  6.0,
                  85.0,
                  80.0,
                  85.0
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    80.0,
                    73.0
                  ],
                  [
                    180.0,
                    73.0
                  ],
                  [
                    180.0,
                    97.0
                  ],
                  [
                    80.0,
                    97.0
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  130.0,
                  73.0,
                  130.0,
                  97.0
                ],
                "thin": true
              },
              {
                "text": "S",
                "at": [
                  105.0,
                  91.0
                ],
                "anchor": "middle"
              },
              {
                "text": "N",
                "at": [
                  155.0,
                  91.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gauss-magnetism.p-surface-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A closed surface is placed in a magnetic field. The flux entering it through one part is 3 × 10⁻⁵ T m². What is the flux leaving through the rest? Would your answer change if a magnet were inside the surface? Explain.",
      "modelAnswer": "By Gauss's law for magnetism, the net flux through any closed surface is zero.\nSo the flux leaving through the rest of the surface is also 3 × 10⁻⁵ T m².\nThe answer is the same with a magnet inside, because a magnet has no net magnetic charge: every line that leaves the surface re-enters it."
    },
    {
      "id": "gauss-magnetism.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State Gauss's law for magnetism and compare it with Gauss's law in electrostatics. Explain what it tells us about magnetic field lines and how it can be used to reject impossible field patterns.",
      "modelAnswer": "Gauss's law for magnetism states that the net magnetic flux through any closed surface is zero: ∮B·dS = 0.\nIn electrostatics, the net flux through a closed surface is q/ε₀, which can be non-zero because isolated charges exist.\nThe magnetic law means that there are no isolated magnetic poles (monopoles): the 'magnetic charge' enclosed is always zero.\nSo magnetic field lines can't start or end anywhere: they form closed loops, and every line leaving a closed surface must re-enter it.\nAny sketch in which field lines spread out from, or converge into, a point in space would give non-zero flux through a small surface around that point, so it cannot be a magnetic field."
    },
  ],
  // practice-bank:end
};
