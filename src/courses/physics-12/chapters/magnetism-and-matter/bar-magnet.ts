import type { Topic } from "../../schema";
import { ar } from "../shared";

export const barMagnet: Topic = {
  id: "bar-magnet",
  title: "The bar magnet and its field lines",
  summary: "Sprinkle iron filings around a bar magnet and they trace its field. Unlike electric field lines, these never start or stop: they form closed loops.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You break a bar magnet in half, hoping to get a north pole on its own."],
      question: {
        kind: "mcq",
        id: "bar-magnet.break",
        question: "What do you get?",
        options: [
          { text: "Two smaller magnets, each with its own north and south pole", correct: true, feedback: "Yes. However often you cut it, every piece has both poles." },
          { text: "A north pole and a south pole, separated", feedback: "Isolated magnetic poles have never been found." },
          { text: "Two unmagnetised pieces", feedback: "Each piece is still a magnet." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A few basic facts: a freely suspended magnet points roughly north–south; like poles repel and unlike poles attract; and you can't isolate a single pole.",
        "Iron filings around a bar magnet line up along its **magnetic field lines**. They come out of the north pole, curve round, and go into the south pole.",
        "Inside the magnet they continue from south to north. So every line is a **closed loop**.",
      ],
    },
    {
      type: "name-it",
      term: "Properties of magnetic field lines",
      statement:
        "(1) They form continuous closed loops: they don't start or end anywhere. (2) The tangent to a line at a point gives the direction of B there. (3) The more lines crossing a unit area perpendicular to them, the stronger B is. (4) They never intersect, since B has only one direction at each point.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "bar-magnet.inside",
        question: "Inside a bar magnet, the field lines run:",
        options: [
          { text: "from the south pole to the north pole", correct: true, feedback: "Yes. That completes each closed loop." },
          { text: "from the north pole to the south pole", feedback: "That's outside the magnet." },
          { text: "nowhere: there's no field inside", feedback: "The lines continue through the magnet." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student draws magnetic field lines starting at the north pole and ending at the south pole, like electric field lines from + to −."],
      question: {
        kind: "mcq",
        id: "bar-magnet.loops",
        question: "What's wrong?",
        options: [
          {
            text: "Magnetic field lines don't end: they continue inside the magnet from S to N, forming closed loops",
            correct: true,
            feedback: "Yes. Electric field lines start and end on charges; magnetic lines have no ends.",
          },
          { text: "Nothing: that's correct", feedback: "Magnetic lines continue through the magnet." },
          { text: "They should go from S to N outside", feedback: "Outside, they go from N to S." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compare a bar magnet with a current-carrying solenoid of the same size: their field patterns outside are almost identical. A compass placed around either deflects in the same way.",
        "Cutting a magnet is like cutting a solenoid: you get two shorter solenoids, each with its own two ends. That's why you can never isolate a pole.",
      ],
    },
    {
      type: "explain-it",
      id: "bar-magnet.explain",
      prompt: "State the properties of magnetic field lines and explain how they differ from electric field lines.",
      modelAnswer:
        "Magnetic field lines form continuous closed loops: outside a magnet they go from the north pole to the south pole, and inside from south to north. The tangent to a line at any point gives the direction of the field there, and the number of lines crossing a unit area perpendicular to them shows the strength of the field. Two field lines never intersect, because the field has a single direction at each point. Electric field lines, by contrast, start on positive charges and end on negative charges, so they are not closed loops; this reflects the fact that there are no magnetic charges.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bar-magnet.exam-cross",
          question: "Why can't two magnetic field lines intersect?",
          modelAnswer: "At the point of intersection, the field would have two directions, which is impossible.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bar-magnet.exam-ar-closed",
          question:
            "**Assertion (A):** Magnetic field lines form closed loops.\n**Reason (R):** Isolated magnetic poles do not exist.",
          options: ar(0, [
            "Correct. With no magnetic charges, the lines have nowhere to start or end.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bar-magnet.exam-cut",
          question: "A bar magnet is cut into two equal pieces (a) across its length, (b) along its length. What do you get in each case?",
          modelAnswer: "(a) Two shorter magnets, each with a north and a south pole at its ends.\n(b) Two thinner magnets of the same length, each with its own north and south pole.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bar-magnet.exam-density",
          question: "In a sketch of the field of a bar magnet, the field is strongest where:",
          options: [
            { text: "the field lines are closest together, near the poles", correct: true, feedback: "Yes. Line density shows field strength." },
            { text: "the field lines are furthest apart", feedback: "Widely spaced lines mean a weak field." },
            { text: "the field lines are straightest", feedback: "Strength comes from density, not shape." },
            { text: "halfway between the poles, outside the magnet", feedback: "The lines spread out there." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Field lines: closed loops; N → S outside, S → N inside.",
        "Tangent gives direction; density gives strength; no crossings.",
        "No isolated poles: cutting a magnet gives smaller magnets.",
        "A bar magnet's field looks like a finite solenoid's.",
      ],
      mistakes: ["Don't draw magnetic field lines ending at a pole."],
      examTips: ["Contrast with electric lines: those start and end on charges."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bar-magnet.p-inside",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The figure shows a bar magnet's field lines outside it. Inside a bar magnet, the magnetic field lines run",
      "options": [
        {
          "text": "in circles round the magnet's axis",
          "feedback": "They run along the axis, S to N."
        },
        {
          "text": "from the north pole to the south pole",
          "feedback": "That's outside."
        },
        {
          "text": "from the south pole to the north pole",
          "correct": true,
          "feedback": "That completes each closed loop."
        },
        {
          "text": "nowhere: B = 0 inside",
          "feedback": "The lines continue through it."
        }
      ],
      "figure": {
        "alt": "A bar magnet, N on the right, with field lines drawn only outside it, running from the N pole round to the S pole.",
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
      "id": "bar-magnet.p-lines-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three properties of magnetic field lines.",
      "modelAnswer": "Magnetic field lines form continuous closed loops, going from N to S outside a magnet and from S to N inside it.\nThe tangent to a field line at a point gives the direction of the field there, and the closeness of the lines shows its strength.\nTwo field lines never intersect, since the field can have only one direction at a point."
    },
  ],
  // practice-bank:end
};
