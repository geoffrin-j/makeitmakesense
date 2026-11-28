import type { Topic } from "../../schema";

export const magneticFields: Topic = {
  id: "magnetic-fields",
  title: "Magnetic fields",
  summary: "Sprinkle iron filings round a magnet and they line up in curved lines from pole to pole. What a magnetic field is, how to draw and plot it, and which way it points.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Iron filings are sprinkled on a sheet of paper over a bar magnet. Tap the paper and the filings form curved lines from one end of the magnet to the other."],
      question: {
        kind: "mcq",
        id: "magnetic-fields.filings",
        question: "Where are the filings packed most closely?",
        options: [
          { text: "Near the poles", correct: true, feedback: "Yes. The field is strongest at the poles." },
          { text: "In the middle of the magnet", feedback: "The middle has the weakest effect; the filings crowd at the ends." },
          { text: "Evenly everywhere", feedback: "They crowd where the field is strongest: near the poles." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Magnetic field",
      statement: "A region in which a magnetic pole experiences a force. The direction of the field at a point is the direction of the force on a N pole placed at that point.",
    },
    {
      type: "visual",
      visual: "magnet-field",
      caption: "Move the compass round the magnet. Then try two magnets.",
    },
    {
      type: "chat",
      messages: [
        "**Drawing the field of a bar magnet:** field lines come out of the **N pole**, curve round, and go into the **S pole**. Lines never cross. Put arrows on them, pointing from N to S.",
        "**Extended:** the relative **strength** of the field is shown by the **spacing** of the lines: close together = strong (near the poles), far apart = weak.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Plotting with a compass:** put the magnet on paper. Place a small plotting compass near the N pole and mark a dot where its needle points. Move the compass so its tail is on the dot, mark the next dot, and so on until you reach the S pole. Join the dots: that's one field line. Repeat from other starting points. The compass also shows the **direction** of the field.",
        "**Iron filings** show the **pattern** of the field quickly, but not its direction.",
        "**Extended:** magnetic forces happen because the **magnetic fields of the two magnets interact**. Between N and S, the field lines join up and pull the magnets together. Between two N poles they push apart, leaving a **neutral point** where the fields cancel.",
      ],
    },
    {
      type: "trap",
      messages: ["A student draws the field lines of a bar magnet with arrows pointing from S to N outside the magnet."],
      question: {
        kind: "mcq",
        id: "magnetic-fields.arrows",
        question: "What's wrong?",
        options: [
          { text: "Outside the magnet the arrows should point from N to S", correct: true, feedback: "Yes. The field direction is the way a N pole would be pushed: away from N, towards S." },
          { text: "Nothing", feedback: "The arrows go from N to S outside the magnet." },
          { text: "Field lines have no direction", feedback: "They do: the direction of the force on a N pole." },
          { text: "The lines should be straight", feedback: "They curve round from pole to pole; the direction is the problem." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "magnetic-fields.teach",
      prompt: "Teach it: describe how to use a plotting compass to draw the magnetic field lines around a bar magnet.",
      modelAnswer:
        "Place the bar magnet on a sheet of paper and draw round it. Put a small plotting compass next to the N pole and mark a dot at the end its needle points to. Move the compass so the other end of the needle is over that dot, and mark the new position of the needle's end. Keep going until you reach the S pole, then join the dots with a smooth line and add arrows from N to S. Repeat from different starting points round the N pole.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "magnetic-fields.exam-direction",
          question: "The direction of a magnetic field at a point is…",
          options: [
            { text: "the direction of the force on a N pole at that point", correct: true, feedback: "Yes." },
            { text: "the direction of the force on a S pole at that point", feedback: "It's defined using a N pole." },
            { text: "always towards the N pole", feedback: "Outside a magnet it points away from N." },
            { text: "at right angles to the field lines", feedback: "It's along the field lines." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "magnetic-fields.exam-define",
          question: "State what is meant by a magnetic field. [1]",
          modelAnswer: "A region in which a magnetic pole experiences a force.",
        },
        {
          format: "structured",
          kind: "written",
          id: "magnetic-fields.exam-spacing",
          question: "**Extended:** state how a diagram of field lines shows where a magnetic field is strongest. [1]",
          modelAnswer: "The field lines are closest together where the field is strongest.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Magnetic field", meaning: "A region in which a magnetic pole experiences a force." }],
      points: [
        "Field direction = direction of the force on a N pole. Lines go from N to S outside a magnet.",
        "Plotting compass: shows pattern and direction. Iron filings: pattern only.",
        "Extended: closer lines = stronger field. Magnetic forces come from interacting fields.",
      ],
      mistakes: ["Field lines never cross.", "Always draw arrows on field lines."],
      examTips: ["Draw at least four lines, symmetrical, starting and ending on the poles."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnetic-fields.p-field-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a magnetic field?",
      "options": [
        {
          "text": "A region where electric charges flow",
          "feedback": "That's a current."
        },
        {
          "text": "The middle of a magnet",
          "feedback": "The field is around the magnet."
        },
        {
          "text": "A region in which a magnetic pole experiences a force",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A metal that is magnetic",
          "feedback": "That's a magnetic material."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-lines-direction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Outside a bar magnet, the field lines go…",
      "options": [
        {
          "text": "from the N pole to the S pole",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "straight out sideways",
          "feedback": "They curve round from N to S."
        },
        {
          "text": "round in circles",
          "feedback": "They loop from pole to pole."
        },
        {
          "text": "from the S pole to the N pole",
          "feedback": "The other way round."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-filings",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What do iron filings sprinkled round a magnet show?",
      "options": [
        {
          "text": "The strength of the magnet in newtons",
          "feedback": "They show the pattern."
        },
        {
          "text": "Which pole is N",
          "feedback": "Filings can't tell N from S."
        },
        {
          "text": "The pattern of the magnetic field",
          "correct": true,
          "feedback": "Yes. Not the direction."
        },
        {
          "text": "The direction of the field",
          "feedback": "Filings show the pattern; a compass shows direction."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-compass-shows",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a plotting compass show that iron filings don't?",
      "options": [
        {
          "text": "The mass of the magnet",
          "feedback": "It shows direction."
        },
        {
          "text": "The direction of the field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The temperature",
          "feedback": "It shows direction."
        },
        {
          "text": "The pattern of the field",
          "feedback": "Both show that."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-def-field",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define a magnetic field.",
      "modelAnswer": "A region in which a magnetic pole experiences a force.",
      "form": "definition"
    },
    {
      "id": "magnetic-fields.p-short-direction",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the direction of a magnetic field at a point, and how a compass shows it.",
      "modelAnswer": "The direction of the force on a N pole at that point.\nThe N end of the compass needle points along the field direction.",
      "form": "short"
    },
    {
      "id": "magnetic-fields.p-desc-draw",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the pattern of the magnetic field around a bar magnet.",
      "modelAnswer": "Field lines leave the N pole and curve round to enter the S pole.\nThe lines are closest together near the poles.\nThe pattern is symmetrical above and below the magnet, and lines never cross.",
      "form": "descriptive"
    },
    {
      "id": "magnetic-fields.p-x-compass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To plot a field line with a small compass, after marking where the needle points, where should the compass be moved?",
      "options": [
        {
          "text": "So that the tail of the needle is over the dot just marked",
          "correct": true,
          "feedback": "Yes. Then mark the next dot."
        },
        {
          "text": "On top of the magnet",
          "feedback": "Plot round the magnet."
        },
        {
          "text": "Anywhere on the paper",
          "feedback": "It must follow on from the last dot."
        },
        {
          "text": "Back to the N pole each time",
          "feedback": "Move along the line, dot to dot."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnetic-fields.p-x-tap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Iron filings are sprinkled on card over a magnet. Why is the card tapped gently?",
      "options": [
        {
          "text": "To help the filings move and line up with the field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To demagnetise the magnet",
          "feedback": "Tapping the card doesn't do that."
        },
        {
          "text": "To magnetise the card",
          "feedback": "Card isn't magnetic."
        },
        {
          "text": "To make the filings stick",
          "feedback": "It lets them move into line."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnetic-fields.p-d-point-a",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the field of a bar magnet. At which point is the field strongest?",
      "options": [
        {
          "text": "B",
          "feedback": "B is far from the poles: a weak field."
        },
        {
          "text": "A",
          "correct": true,
          "feedback": "Yes. Near a pole, where the lines are close together."
        },
        {
          "text": "All are the same",
          "feedback": "The field is strongest near the poles."
        },
        {
          "text": "C",
          "feedback": "C is beyond the S pole, but not as close as A."
        }
      ],
      "figure": {
        "alt": "A bar magnet with its N pole on the right and S pole on the left. Curved field lines loop from the N pole round to the S pole above and below the magnet. Point A is very close to the N pole, point B is far above the middle of the magnet, and point C is well beyond the S pole, far from the magnet.",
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
              },
              {
                "circle": [
                  194,
                  74,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "A",
                "at": [
                  200,
                  70
                ]
              },
              {
                "circle": [
                  130,
                  10,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "B",
                "at": [
                  136,
                  6
                ]
              },
              {
                "circle": [
                  24,
                  72,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "C",
                "at": [
                  30,
                  68
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-d-compass",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A plotting compass is placed to the right of the N pole as shown. Which way does its N end point?",
      "options": [
        {
          "text": "Down",
          "feedback": "The field there points straight out from the N pole."
        },
        {
          "text": "Up",
          "feedback": "The field there points straight out from the N pole."
        },
        {
          "text": "To the right, away from the magnet",
          "correct": true,
          "feedback": "Yes. The field points away from the N pole."
        },
        {
          "text": "To the left, towards the magnet",
          "feedback": "A N pole is pushed away from the magnet's N pole."
        }
      ],
      "figure": {
        "alt": "A plotting compass placed to the right of the N pole of a bar magnet. The magnet lies horizontally with N on the right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    30,
                    35
                  ],
                  [
                    150,
                    35
                  ],
                  [
                    150,
                    55
                  ],
                  [
                    30,
                    55
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "S",
                "at": [
                  45,
                  50
                ]
              },
              {
                "text": "N",
                "at": [
                  130,
                  50
                ]
              },
              {
                "circle": [
                  200,
                  45,
                  16
                ]
              },
              {
                "text": "?",
                "at": [
                  200,
                  50
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-d-draw",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how you would draw the field lines on a diagram of a bar magnet, including their direction.",
      "modelAnswer": "Draw curved lines from the N pole round to the S pole, symmetrical above and below, closer together near the poles.\nAdd arrows on each line pointing from N to S.",
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-st-plot",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student plots the magnetic field around a bar magnet using a small compass.",
      "parts": [
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-plot-1",
          "question": "State what the needle of the compass shows at each point.",
          "modelAnswer": "The direction of the magnetic field.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-plot-2",
          "question": "Describe how the student plots one complete field line.",
          "modelAnswer": "Mark a dot where the needle's N end points; move the compass so its tail is on the dot and mark again.\nRepeat until reaching the S pole, then join the dots.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "magnetic-fields.p-st-plot-3",
          "question": "Which way do the arrows on the field lines point?",
          "options": [
            {
              "text": "From N to S",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Clockwise",
              "feedback": "From N to S."
            },
            {
              "text": "From S to N",
              "feedback": "Outside the magnet they go N to S."
            },
            {
              "text": "They have no direction",
              "feedback": "They point N to S."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "magnetic-fields.p-spacing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** on a field-line diagram, how is a stronger magnetic field shown?",
      "options": [
        {
          "text": "By longer lines",
          "feedback": "Spacing shows strength."
        },
        {
          "text": "By thicker arrows",
          "feedback": "Spacing shows strength."
        },
        {
          "text": "By lines closer together",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By lines further apart",
          "feedback": "Further apart means weaker."
        }
      ],
      "extended": true
    },
    {
      "id": "magnetic-fields.p-interaction",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what causes the force between two magnets?",
      "options": [
        {
          "text": "Air pressure",
          "feedback": "It works in a vacuum too."
        },
        {
          "text": "Gravity between them",
          "feedback": "Gravity is far too weak."
        },
        {
          "text": "The interaction of their magnetic fields",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Electric charges on the magnets",
          "feedback": "It's magnetic, not electric."
        }
      ],
      "extended": true
    },
    {
      "id": "magnetic-fields.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two N poles face each other. What is found at the point midway between them?",
      "options": [
        {
          "text": "The strongest field",
          "feedback": "The fields oppose and cancel there."
        },
        {
          "text": "A neutral point, where the fields cancel",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A S pole",
          "feedback": "There's no pole there."
        },
        {
          "text": "Field lines crossing",
          "feedback": "Field lines never cross."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-cross",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can magnetic field lines never cross?",
      "options": [
        {
          "text": "The field has only one direction at each point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are too thin",
          "feedback": "It's because the field has one direction at each point."
        },
        {
          "text": "They would repel",
          "feedback": "Lines aren't objects."
        },
        {
          "text": "They can cross near the poles",
          "feedback": "They never cross."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-earth",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A compass needle points north. What does this tell you about the Earth's magnetic field?",
      "options": [
        {
          "text": "It acts like a magnet with a S pole near the geographic North Pole",
          "correct": true,
          "feedback": "Yes. The needle's N pole is attracted there."
        },
        {
          "text": "It points towards the Sun",
          "feedback": "It points along the Earth's field."
        },
        {
          "text": "It has a N pole near the geographic North Pole",
          "feedback": "A N pole would repel the needle's N end."
        },
        {
          "text": "It has no field",
          "feedback": "The compass is responding to it."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-def-direction",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the meaning of the direction of a magnetic field at a point.",
      "modelAnswer": "The direction of the force on a N pole placed at that point.",
      "form": "definition"
    },
    {
      "id": "magnetic-fields.p-def-strength",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state how the relative strength of a magnetic field is shown on a field-line diagram.",
      "modelAnswer": "By the spacing of the field lines: the closer together, the stronger the field.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-short-interaction",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain, in terms of fields, why a N pole and a S pole attract.",
      "modelAnswer": "The field lines from the N pole join up with those going into the S pole.\nThe interaction of the two fields pulls the magnets together.",
      "form": "short",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-desc-filings",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how iron filings are used to show the magnetic field pattern of a bar magnet.",
      "modelAnswer": "Place a sheet of paper or card over the magnet.\nSprinkle iron filings thinly over the card and tap it gently.\nThe filings line up along the field lines, showing the pattern (crowded near the poles).",
      "form": "descriptive"
    },
    {
      "id": "magnetic-fields.p-desc-two",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the field pattern between a N pole and a S pole facing each other across a gap.",
      "modelAnswer": "Field lines run straight across the gap from the N pole to the S pole.\nThey are nearly parallel and evenly spaced in the middle of the gap.\nThe field there is strong and nearly uniform.",
      "form": "descriptive"
    },
    {
      "id": "magnetic-fields.p-x-far",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why should a magnet be placed in the middle of a large sheet of paper and well away from other magnets when plotting its field?",
      "options": [
        {
          "text": "Because the field is weak at the edges",
          "feedback": "The point is to avoid other magnetic fields."
        },
        {
          "text": "So the compass doesn't break",
          "feedback": "Other magnetic objects distort the field."
        },
        {
          "text": "To save paper",
          "feedback": "It's about avoiding other fields."
        },
        {
          "text": "Other magnets or steel objects would change the field pattern",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnetic-fields.p-d-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows the field between two N poles facing each other. What is at point P?",
      "options": [
        {
          "text": "A neutral point: no resultant field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Lines crossing",
          "feedback": "Lines never cross."
        },
        {
          "text": "The strongest field",
          "feedback": "The fields cancel at P."
        },
        {
          "text": "A S pole",
          "feedback": "There's no pole at P."
        }
      ],
      "figure": {
        "alt": "Two bar magnets end to end with their N poles facing each other across a gap. Field lines from each N pole curve away from the gap, and the point midway between the poles is marked P.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 110,
            "items": [
              {
                "poly": [
                  [
                    10,
                    45
                  ],
                  [
                    100,
                    45
                  ],
                  [
                    100,
                    65
                  ],
                  [
                    10,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "S",
                "at": [
                  25,
                  60
                ]
              },
              {
                "text": "N",
                "at": [
                  86,
                  60
                ]
              },
              {
                "poly": [
                  [
                    160,
                    45
                  ],
                  [
                    250,
                    45
                  ],
                  [
                    250,
                    65
                  ],
                  [
                    160,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "N",
                "at": [
                  166,
                  60
                ]
              },
              {
                "text": "S",
                "at": [
                  236,
                  60
                ]
              },
              {
                "poly": [
                  [
                    100,
                    50
                  ],
                  [
                    115,
                    40
                  ],
                  [
                    125,
                    15
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    100,
                    60
                  ],
                  [
                    115,
                    70
                  ],
                  [
                    125,
                    95
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    160,
                    50
                  ],
                  [
                    145,
                    40
                  ],
                  [
                    135,
                    15
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    160,
                    60
                  ],
                  [
                    145,
                    70
                  ],
                  [
                    135,
                    95
                  ]
                ],
                "accent": true
              },
              {
                "circle": [
                  130,
                  55,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "P",
                "at": [
                  130,
                  50
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-d-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows a bar magnet's field. Compare the field at X and at Y.",
      "options": [
        {
          "text": "Stronger at X, because the lines are closer together there",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Stronger at Y, because the lines are spread out",
          "feedback": "Spread-out lines mean a weaker field."
        },
        {
          "text": "Zero at X",
          "feedback": "X is near a pole: strong field."
        },
        {
          "text": "The same at both",
          "feedback": "Line spacing differs."
        }
      ],
      "figure": {
        "alt": "A bar magnet with its N pole on the right. Point X is close to the N pole, where the field lines are close together; point Y is far out to the side, where the lines are spread out.",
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
              },
              {
                "circle": [
                  186,
                  76,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "X",
                "at": [
                  192,
                  72
                ]
              },
              {
                "circle": [
                  130,
                  10,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "Y",
                "at": [
                  136,
                  6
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
      "id": "magnetic-fields.p-d-two-ns",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe how to draw the field lines between two magnets with a N pole facing a S pole.",
      "modelAnswer": "Draw straight, parallel, evenly spaced lines across the gap from N to S, curving out at the edges.\nAdd arrows pointing from N towards S.",
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-st-field-lines",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** a student draws the field around a bar magnet.",
      "parts": [
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-field-lines-1",
          "question": "State the direction of the field lines outside the magnet.",
          "modelAnswer": "From the N pole to the S pole.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-field-lines-2",
          "question": "State where the field is strongest and how the diagram shows this.",
          "modelAnswer": "Near the poles.\nThe field lines are closest together there.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-field-lines-3",
          "question": "Explain why field lines never cross.",
          "modelAnswer": "The field can only have one direction at any point.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-st-earth-compass",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A compass is used to find directions on a hike.",
      "parts": [
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-earth-compass-1",
          "question": "State what makes the compass needle point north.",
          "modelAnswer": "The Earth's magnetic field.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-earth-compass-2",
          "question": "The hiker puts the compass next to a steel water bottle. Explain why the reading becomes wrong.",
          "modelAnswer": "The steel becomes magnetised by induction (or has its own field).\nIts field adds to the Earth's field and turns the needle.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "magnetic-fields.p-st-earth-compass-3",
          "question": "What does the needle of a compass line up with?",
          "options": [
            {
              "text": "Gravity",
              "feedback": "It's the magnetic field."
            },
            {
              "text": "The magnetic field at that point",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The Sun",
              "feedback": "It's the magnetic field."
            },
            {
              "text": "The nearest piece of copper",
              "feedback": "Copper isn't magnetic."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "magnetic-fields.p-uniform",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Between the flat, parallel poles of a large horseshoe magnet, the field lines are straight, parallel and equally spaced. What does this mean?",
      "options": [
        {
          "text": "The field is uniform: the same strength and direction everywhere in that region",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There is no field",
          "feedback": "There is a strong field."
        },
        {
          "text": "The field is strongest at the edges",
          "feedback": "Equal spacing means equal strength."
        },
        {
          "text": "The field is changing direction",
          "feedback": "Parallel lines: same direction."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-compass-near",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A plotting compass is placed directly above the middle of a bar magnet (N pole on the right). Which way does its N end point?",
      "options": [
        {
          "text": "Straight down",
          "feedback": "Above the middle the field is parallel to the magnet."
        },
        {
          "text": "To the left, towards the S end",
          "correct": true,
          "feedback": "Yes. Above the middle, the field runs from the N end back towards the S end."
        },
        {
          "text": "Straight up",
          "feedback": "It's parallel to the magnet."
        },
        {
          "text": "To the right",
          "feedback": "Above the magnet, the field goes from N round towards S: to the left."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-strong-loc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a student says the field is strongest in the middle of a bar magnet because that's where most of the metal is. What is correct?",
      "options": [
        {
          "text": "The student is right",
          "feedback": "The poles have the strongest field."
        },
        {
          "text": "The field is strongest far from the magnet",
          "feedback": "It weakens with distance."
        },
        {
          "text": "The field is the same everywhere",
          "feedback": "Line spacing shows it varies."
        },
        {
          "text": "The field is strongest at the poles, where the lines are closest together",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "magnetic-fields.p-deflect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** two magnets are placed with N facing S. One magnet is replaced by a stronger one. How does the field diagram between them change?",
      "options": [
        {
          "text": "The lines reverse direction",
          "feedback": "The direction stays N to S."
        },
        {
          "text": "More lines, closer together, showing a stronger field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The lines cross",
          "feedback": "Lines never cross."
        },
        {
          "text": "The lines get further apart",
          "feedback": "Stronger means closer."
        }
      ],
      "extended": true
    },
    {
      "id": "magnetic-fields.p-earth-n",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The N pole of a compass needle points towards the Earth's geographic North Pole. Which magnetic pole is near the geographic North Pole?",
      "options": [
        {
          "text": "A magnetic N pole",
          "feedback": "That would repel the needle's N end."
        },
        {
          "text": "It changes every day",
          "feedback": "It changes very slowly."
        },
        {
          "text": "A magnetic S pole",
          "correct": true,
          "feedback": "Yes. It attracts the needle's N pole."
        },
        {
          "text": "No pole",
          "feedback": "There is a magnetic pole there."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-field-at",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is a small plotting compass better than a large one for plotting field lines?",
      "options": [
        {
          "text": "A large compass is too heavy",
          "feedback": "Its size averages over a large region."
        },
        {
          "text": "Small compasses are stronger magnets",
          "feedback": "It's about the precision of position."
        },
        {
          "text": "It shows the field direction at one point, so the line can be plotted accurately",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Large compasses point south",
          "feedback": "Size doesn't change direction."
        }
      ]
    },
    {
      "id": "magnetic-fields.p-def-neutral",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a neutral point in a magnetic field.",
      "modelAnswer": "A point where the fields of two magnets cancel, so the resultant field is zero.",
      "form": "definition"
    },
    {
      "id": "magnetic-fields.p-short-uniform",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain how a field-line diagram shows that the field between two flat, facing N and S poles is uniform.",
      "modelAnswer": "The lines are straight and parallel (same direction).\nThey are equally spaced (same strength).",
      "form": "short",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-short-compass-earth",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why the N pole of a compass needle points north.",
      "modelAnswer": "The Earth has a magnetic field like that of a bar magnet, with a magnetic S pole near the geographic North Pole.\nThe needle's N pole is attracted to it (and lines up with the Earth's field).",
      "form": "short"
    },
    {
      "id": "magnetic-fields.p-desc-plot",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Describe in detail how to plot the field lines of a bar magnet using a plotting compass, and how to show the direction of the field.",
      "modelAnswer": "Place the magnet on paper, draw round it and put the compass near the N pole.\nMark a dot at the N end of the needle; move the compass so the S end of the needle is at the dot, and mark again.\nContinue until the S pole is reached; join the dots with a smooth curve.\nAdd arrows in the direction the needle's N end pointed; repeat from other starting points.",
      "form": "descriptive"
    },
    {
      "id": "magnetic-fields.p-desc-interaction",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** use the idea of interacting fields to explain the forces between (a) a N pole and a S pole and (b) two N poles.",
      "modelAnswer": "Each magnet has its own field; the force comes from the interaction of the two fields.\n(a) The fields link up from N to S, pulling the magnets together (attraction).\n(b) The fields push against each other, leaving a neutral point between them, so the magnets repel.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-x-earth",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When plotting a weak magnet's field, the compass far from the magnet always points north. Why?",
      "options": [
        {
          "text": "Far away, the Earth's field is stronger than the magnet's",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The magnet's field points north everywhere",
          "feedback": "It's the Earth's field."
        },
        {
          "text": "The compass is broken",
          "feedback": "It's responding to the Earth's field."
        },
        {
          "text": "There is a neutral point",
          "feedback": "Far away, the Earth's field dominates."
        }
      ],
      "form": "practical"
    },
    {
      "id": "magnetic-fields.p-prac-filings-compass",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Give one advantage of iron filings and one advantage of a plotting compass for investigating a magnetic field.",
      "modelAnswer": "Iron filings show the whole field pattern quickly.\nA plotting compass shows the direction of the field (and gives accurate lines).",
      "form": "practical"
    },
    {
      "id": "magnetic-fields.p-d-a-b-c",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram, at which point is the field weakest?",
      "options": [
        {
          "text": "All equal",
          "feedback": "The field weakens away from the poles."
        },
        {
          "text": "B",
          "correct": true,
          "feedback": "Yes. Furthest from both poles, where the lines are spread out."
        },
        {
          "text": "A",
          "feedback": "A is near the N pole: strong."
        },
        {
          "text": "C",
          "feedback": "C is near the S pole: strong."
        }
      ],
      "figure": {
        "alt": "A bar magnet with its N pole on the right and S pole on the left. Curved field lines loop from the N pole round to the S pole above and below the magnet. Point A is very close to the N pole, point B is far above the middle of the magnet, and point C is well beyond the S pole, far from the magnet.",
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
              },
              {
                "circle": [
                  194,
                  74,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "A",
                "at": [
                  200,
                  70
                ]
              },
              {
                "circle": [
                  130,
                  10,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "B",
                "at": [
                  136,
                  6
                ]
              },
              {
                "circle": [
                  24,
                  72,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "C",
                "at": [
                  30,
                  68
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-d-two-n-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the diagram of two N poles facing, which way would a small compass at a point just above P point?",
      "options": [
        {
          "text": "Towards the left magnet",
          "feedback": "Both N poles push a N pole away."
        },
        {
          "text": "Straight up, away from the magnets",
          "correct": true,
          "feedback": "Yes. The fields from both N poles push outwards, away from the gap."
        },
        {
          "text": "Down, towards P",
          "feedback": "The fields point away from the poles, out of the gap."
        },
        {
          "text": "Towards the right magnet",
          "feedback": "Both push away."
        }
      ],
      "figure": {
        "alt": "Two bar magnets end to end with their N poles facing each other across a gap. Field lines from each N pole curve away from the gap, and the point midway between the poles is marked P.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 110,
            "items": [
              {
                "poly": [
                  [
                    10,
                    45
                  ],
                  [
                    100,
                    45
                  ],
                  [
                    100,
                    65
                  ],
                  [
                    10,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "S",
                "at": [
                  25,
                  60
                ]
              },
              {
                "text": "N",
                "at": [
                  86,
                  60
                ]
              },
              {
                "poly": [
                  [
                    160,
                    45
                  ],
                  [
                    250,
                    45
                  ],
                  [
                    250,
                    65
                  ],
                  [
                    160,
                    65
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "N",
                "at": [
                  166,
                  60
                ]
              },
              {
                "text": "S",
                "at": [
                  236,
                  60
                ]
              },
              {
                "poly": [
                  [
                    100,
                    50
                  ],
                  [
                    115,
                    40
                  ],
                  [
                    125,
                    15
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    100,
                    60
                  ],
                  [
                    115,
                    70
                  ],
                  [
                    125,
                    95
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    160,
                    50
                  ],
                  [
                    145,
                    40
                  ],
                  [
                    135,
                    15
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    160,
                    60
                  ],
                  [
                    145,
                    70
                  ],
                  [
                    135,
                    95
                  ]
                ],
                "accent": true
              },
              {
                "circle": [
                  130,
                  55,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "P",
                "at": [
                  130,
                  50
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-d-earth",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Describe the shape of the Earth's magnetic field and how it is similar to that of a bar magnet.",
      "modelAnswer": "The field lines loop out of one end of the Earth and back in at the other, like those of a bar magnet.\nInside the Earth they run from its south (geographic) end to its north end; a magnetic S pole is near the geographic North Pole.",
      "form": "diagram"
    },
    {
      "id": "magnetic-fields.p-st-two-magnets",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** two bar magnets are placed in line with their N poles 6 cm apart.",
      "parts": [
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-two-magnets-1",
          "question": "Describe the field pattern between the magnets.",
          "modelAnswer": "The lines from each N pole curve away from the gap.\nThere is a neutral point midway, where there is no resultant field.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-two-magnets-2",
          "question": "State whether the magnets attract or repel, and explain using the idea of fields.",
          "modelAnswer": "They repel.\nThe two fields interact and push against each other.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "magnetic-fields.p-st-two-magnets-3",
          "question": "One magnet is turned round so a N pole faces a S pole. How does the field between them change?",
          "options": [
            {
              "text": "There are two neutral points",
              "feedback": "N facing S gives lines straight across."
            },
            {
              "text": "Lines run straight across from N to S",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It is unchanged",
              "feedback": "The pattern changes completely."
            },
            {
              "text": "The field disappears",
              "feedback": "It becomes strong and straight across."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "magnetic-fields.p-st-bar-field",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The diagram shows the field around a bar magnet with three points A, B and C.",
      "parts": [
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-bar-field-1",
          "question": "State the direction of the field at A.",
          "modelAnswer": "To the right, away from the N pole.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-bar-field-2",
          "question": "State the direction a compass needle's N end points at C.",
          "modelAnswer": "To the right, towards the S pole (into the magnet's S end).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "magnetic-fields.p-st-bar-field-3",
          "question": "**Extended:** explain how the diagram shows that the field at A is stronger than at B.",
          "modelAnswer": "The field lines near A are closer together.\nThe lines near B are further apart, so the field there is weaker.",
          "marks": 2
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "A bar magnet with its N pole on the right and S pole on the left. Curved field lines loop from the N pole round to the S pole above and below the magnet. Point A is very close to the N pole, point B is far above the middle of the magnet, and point C is well beyond the S pole, far from the magnet.",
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
              },
              {
                "circle": [
                  194,
                  74,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "A",
                "at": [
                  200,
                  70
                ]
              },
              {
                "circle": [
                  130,
                  10,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "B",
                "at": [
                  136,
                  6
                ]
              },
              {
                "circle": [
                  24,
                  72,
                  3
                ],
                "fill": "solid"
              },
              {
                "text": "C",
                "at": [
                  30,
                  68
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
