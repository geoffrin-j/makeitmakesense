import type { Topic } from "../../schema";

export const waveBehaviour: Topic = {
  id: "wave-behaviour",
  title: "Reflection, refraction and diffraction",
  summary: "You can hear someone talking round a corner, but you can't see them. What waves do at barriers, at changes of depth and at gaps, shown in a ripple tank.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Someone is talking in the corridor, just round the corner from an open classroom door. You can hear them clearly, but you can't see them."],
      question: {
        kind: "mcq",
        id: "wave-behaviour.corner",
        question: "Why does sound get round the corner but light doesn't?",
        options: [
          { text: "Sound waves have wavelengths about the size of the doorway, so they spread out a lot through it", correct: true, feedback: "Yes. That spreading is diffraction. Light's wavelength is far smaller than a doorway, so it hardly spreads." },
          { text: "Sound travels faster than light", feedback: "Light is far faster. The difference is how much each wave spreads out through the gap." },
          { text: "Sound goes through walls but light doesn't", feedback: "Some sound does, but it mainly spreads through the doorway." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **ripple tank** is a shallow glass-bottomed tank of water with a light above it. A vibrating bar (the dipper) makes straight ripples, and the bright and dark lines on the screen below show the wavefronts.",
        "Waves can do three things you need to describe:\n**Reflection** at a plane (flat) surface: the waves bounce off.\n**Refraction**: they change direction because their **speed changes**.\n**Diffraction**: they spread out after passing through a narrow gap or past an edge.",
      ],
    },
    {
      type: "visual",
      visual: "ripple-tank",
      caption: "Try each setting. For the gap, change the gap width and the wavelength.",
    },
    {
      type: "chat",
      messages: [
        "**Reflection in the ripple tank:** put a straight barrier in the water. The waves reflect at the same angle as they arrive. Wavelength, frequency and speed don't change.",
        "**Refraction in the ripple tank:** put a glass plate on the bottom to make a shallow region. Waves travel more **slowly in shallow water**, so the wavefronts get closer together (shorter wavelength) and, if they arrive at an angle, they change direction. The **frequency stays the same**, because it is set by the dipper.",
        "**Diffraction in the ripple tank:** use two barriers with a gap between them, or one barrier with an edge. The waves spread out into the region behind.",
      ],
    },
    {
      type: "name-it",
      term: "How much do waves diffract?",
      statement: "Extended: through a gap, diffraction is greatest when the gap is about the same size as the wavelength: the waves spread out almost in semicircles. A gap much wider than the wavelength gives only a little spreading at the edges. At an edge, longer wavelengths diffract (bend round) more.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wave-behaviour.gap-predict",
        question: "**Extended:** water waves of wavelength 2 cm pass through a gap. Which gap makes them spread out the most?",
        options: [
          { text: "2 cm", correct: true, feedback: "Yes. Most diffraction happens when the gap is about the same as the wavelength." },
          { text: "10 cm", feedback: "A gap much wider than λ gives only a little spreading." },
          { text: "20 cm", feedback: "This is ten times λ: only slight spreading at the edges." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student draws waves passing from deep water into shallow water. In the shallow water, they draw the wavefronts further apart."],
      question: {
        kind: "mcq",
        id: "wave-behaviour.shallow",
        question: "What should the drawing show?",
        options: [
          { text: "Wavefronts closer together, because the waves slow down and the frequency stays the same", correct: true, feedback: "Yes. λ = v ÷ f: lower v and the same f give a shorter λ." },
          { text: "Wavefronts further apart, because shallow water is faster", feedback: "Waves are slower in shallow water." },
          { text: "No wavefronts: waves stop in shallow water", feedback: "They carry on, more slowly." },
          { text: "The same spacing, because only the direction changes", feedback: "The spacing (wavelength) changes as the speed changes." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "wave-behaviour.teach",
      prompt: "Teach it: describe how a ripple tank can be used to show refraction. Explain what happens to the speed, wavelength and frequency of the waves.",
      modelAnswer:
        "Place a glass or plastic plate on the bottom of part of the tank so the water above it is shallower. Make straight waves with the dipper so they travel from the deep water to the shallow water. In the shallow water the waves slow down, so the wavefronts become closer together: the wavelength decreases. The frequency stays the same because it is set by the dipper. If the waves cross the boundary at an angle, they change direction: they refract.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "wave-behaviour.exam-refraction",
          question: "Water waves pass from deep water into shallow water. Which quantity stays the same?",
          options: [
            { text: "Frequency", correct: true, feedback: "Yes. The frequency is set by the source." },
            { text: "Speed", feedback: "The waves slow down." },
            { text: "Wavelength", feedback: "The wavelength gets shorter." },
            { text: "Direction, always", feedback: "The direction changes if they cross at an angle." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "wave-behaviour.exam-diffraction",
          question: "**Extended:** describe how the width of a gap affects the diffraction of water waves passing through it. [2]",
          modelAnswer: "When the gap is about the same size as the wavelength, the waves spread out a lot (almost semicircular wavefronts).\nWhen the gap is much wider than the wavelength, there is little spreading (only at the edges).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Reflection", meaning: "Waves bouncing off a surface; angle in = angle out." },
        { term: "Refraction", meaning: "A change in direction of waves caused by a change in their speed." },
        { term: "Diffraction", meaning: "The spreading of waves as they pass through a gap or past an edge." },
      ],
      points: [
        "Ripple tank: a dipper makes waves; a lamp shows wavefronts on a screen.",
        "Reflection: plane barrier. Refraction: shallow region (glass plate); waves slower, λ shorter, f the same. Diffraction: gap or edge.",
        "Extended: most diffraction when gap ≈ wavelength; longer wavelength diffracts more at an edge.",
      ],
      mistakes: [
        "Diffraction doesn't change the wavelength: draw the spacing the same after the gap.",
        "In refraction the frequency never changes.",
      ],
      examTips: ["In diagrams keep the wavefront spacing equal before and after reflection or diffraction."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-behaviour.p-reflect-lambda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Water waves reflect from a straight barrier. What happens to their wavelength?",
      "options": [
        {
          "text": "It gets longer",
          "feedback": "It stays the same."
        },
        {
          "text": "It becomes zero",
          "feedback": "The waves carry on with the same wavelength."
        },
        {
          "text": "It gets shorter",
          "feedback": "Only refraction into slower water shortens it."
        },
        {
          "text": "It stays the same",
          "correct": true,
          "feedback": "Yes. Reflection doesn't change the wavelength, frequency or speed."
        }
      ]
    },
    {
      "id": "wave-behaviour.p-diffraction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the spreading of waves as they pass through a gap called?",
      "options": [
        {
          "text": "Diffraction",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Dispersion",
          "feedback": "Dispersion is the splitting of white light into colours."
        },
        {
          "text": "Refraction",
          "feedback": "Refraction is a change of direction caused by a change in speed."
        },
        {
          "text": "Reflection",
          "feedback": "Reflection is bouncing off a surface."
        }
      ]
    },
    {
      "id": "wave-behaviour.p-def-refraction",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by refraction of a wave.",
      "modelAnswer": "The change in direction of a wave caused by a change in its speed.",
      "form": "definition"
    },
    {
      "id": "wave-behaviour.p-short-shallow",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Water waves pass from deep water into shallow water. State what happens to (a) their speed and (b) their wavelength.",
      "modelAnswer": "(a) Their speed decreases.\n(b) Their wavelength decreases.",
      "form": "short"
    },
    {
      "id": "wave-behaviour.p-desc-tank",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a ripple tank is set up to show water waves.",
      "modelAnswer": "A shallow tank of water with a glass (transparent) bottom.\nA vibrating dipper (bar driven by a motor) makes straight ripples on the surface.\nA lamp above the tank shines through the water, showing the wavefronts as bright and dark lines on a screen below.",
      "form": "descriptive"
    },
    {
      "id": "wave-behaviour.p-d-gap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows water waves passing through a gap in a barrier. Which effect does it show?",
      "options": [
        {
          "text": "Dispersion",
          "feedback": "That's for light splitting into colours."
        },
        {
          "text": "Reflection",
          "feedback": "The waves pass through the gap rather than bounce back."
        },
        {
          "text": "Diffraction",
          "correct": true,
          "feedback": "Yes. The waves spread out after the gap."
        },
        {
          "text": "Refraction",
          "feedback": "Nothing changes speed here."
        }
      ],
      "figure": {
        "alt": "Straight water waves meet a barrier with a gap about the same width as their wavelength. After the gap the wavefronts spread out as semicircles.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "line": [
                  110,
                  0,
                  110,
                  68.0
                ]
              },
              {
                "line": [
                  110,
                  82.0,
                  110,
                  150
                ]
              },
              {
                "line": [
                  15,
                  10,
                  15,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  29,
                  10,
                  29,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  43,
                  10,
                  43,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  57,
                  10,
                  57,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  71,
                  10,
                  71,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  85,
                  10,
                  85,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  99,
                  10,
                  99,
                  140
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    112.4,
                    54.2
                  ],
                  [
                    114.0,
                    54.6
                  ],
                  [
                    115.5,
                    55.1
                  ],
                  [
                    117.0,
                    55.9
                  ],
                  [
                    118.4,
                    56.8
                  ],
                  [
                    119.6,
                    57.8
                  ],
                  [
                    120.7,
                    59.0
                  ],
                  [
                    121.7,
                    60.3
                  ],
                  [
                    122.5,
                    61.7
                  ],
                  [
                    123.2,
                    63.2
                  ],
                  [
                    123.6,
                    64.8
                  ],
                  [
                    123.9,
                    66.4
                  ],
                  [
                    124.0,
                    75.0
                  ],
                  [
                    123.9,
                    83.6
                  ],
                  [
                    123.6,
                    85.2
                  ],
                  [
                    123.2,
                    86.8
                  ],
                  [
                    122.5,
                    88.3
                  ],
                  [
                    121.7,
                    89.7
                  ],
                  [
                    120.7,
                    91.0
                  ],
                  [
                    119.6,
                    92.2
                  ],
                  [
                    118.4,
                    93.2
                  ],
                  [
                    117.0,
                    94.1
                  ],
                  [
                    115.5,
                    94.9
                  ],
                  [
                    114.0,
                    95.4
                  ],
                  [
                    112.4,
                    95.8
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    114.9,
                    40.4
                  ],
                  [
                    118.0,
                    41.2
                  ],
                  [
                    121.1,
                    42.3
                  ],
                  [
                    124.0,
                    43.8
                  ],
                  [
                    126.7,
                    45.5
                  ],
                  [
                    129.2,
                    47.6
                  ],
                  [
                    131.4,
                    50.0
                  ],
                  [
                    133.4,
                    52.6
                  ],
                  [
                    135.0,
                    55.4
                  ],
                  [
                    136.3,
                    58.4
                  ],
                  [
                    137.2,
                    61.5
                  ],
                  [
                    137.8,
                    64.7
                  ],
                  [
                    138.0,
                    75.0
                  ],
                  [
                    137.8,
                    85.3
                  ],
                  [
                    137.2,
                    88.5
                  ],
                  [
                    136.3,
                    91.6
                  ],
                  [
                    135.0,
                    94.6
                  ],
                  [
                    133.4,
                    97.4
                  ],
                  [
                    131.4,
                    100.0
                  ],
                  [
                    129.2,
                    102.4
                  ],
                  [
                    126.7,
                    104.5
                  ],
                  [
                    124.0,
                    106.2
                  ],
                  [
                    121.1,
                    107.7
                  ],
                  [
                    118.0,
                    108.8
                  ],
                  [
                    114.9,
                    109.6
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    117.3,
                    26.6
                  ],
                  [
                    122.0,
                    27.8
                  ],
                  [
                    126.6,
                    29.4
                  ],
                  [
                    131.0,
                    31.6
                  ],
                  [
                    135.1,
                    34.3
                  ],
                  [
                    138.8,
                    37.5
                  ],
                  [
                    142.2,
                    41.0
                  ],
                  [
                    145.1,
                    44.9
                  ],
                  [
                    147.5,
                    49.2
                  ],
                  [
                    149.5,
                    53.6
                  ],
                  [
                    150.9,
                    58.3
                  ],
                  [
                    151.7,
                    63.1
                  ],
                  [
                    152.0,
                    75.0
                  ],
                  [
                    151.7,
                    86.9
                  ],
                  [
                    150.9,
                    91.7
                  ],
                  [
                    149.5,
                    96.4
                  ],
                  [
                    147.5,
                    100.8
                  ],
                  [
                    145.1,
                    105.1
                  ],
                  [
                    142.2,
                    109.0
                  ],
                  [
                    138.8,
                    112.5
                  ],
                  [
                    135.1,
                    115.7
                  ],
                  [
                    131.0,
                    118.4
                  ],
                  [
                    126.6,
                    120.6
                  ],
                  [
                    122.0,
                    122.2
                  ],
                  [
                    117.3,
                    123.4
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    119.7,
                    12.9
                  ],
                  [
                    126.1,
                    14.4
                  ],
                  [
                    132.2,
                    16.6
                  ],
                  [
                    138.0,
                    19.5
                  ],
                  [
                    143.4,
                    23.1
                  ],
                  [
                    148.4,
                    27.3
                  ],
                  [
                    152.9,
                    32.0
                  ],
                  [
                    156.8,
                    37.2
                  ],
                  [
                    160.0,
                    42.9
                  ],
                  [
                    162.6,
                    48.8
                  ],
                  [
                    164.5,
                    55.1
                  ],
                  [
                    165.6,
                    61.5
                  ],
                  [
                    166.0,
                    75.0
                  ],
                  [
                    165.6,
                    88.5
                  ],
                  [
                    164.5,
                    94.9
                  ],
                  [
                    162.6,
                    101.2
                  ],
                  [
                    160.0,
                    107.1
                  ],
                  [
                    156.8,
                    112.8
                  ],
                  [
                    152.9,
                    118.0
                  ],
                  [
                    148.4,
                    122.7
                  ],
                  [
                    143.4,
                    126.9
                  ],
                  [
                    138.0,
                    130.5
                  ],
                  [
                    132.2,
                    133.4
                  ],
                  [
                    126.1,
                    135.6
                  ],
                  [
                    119.7,
                    137.1
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    122.2,
                    -0.9
                  ],
                  [
                    130.1,
                    0.9
                  ],
                  [
                    137.7,
                    3.7
                  ],
                  [
                    145.0,
                    7.4
                  ],
                  [
                    151.8,
                    11.9
                  ],
                  [
                    158.0,
                    17.1
                  ],
                  [
                    163.6,
                    23.0
                  ],
                  [
                    168.5,
                    29.5
                  ],
                  [
                    172.6,
                    36.6
                  ],
                  [
                    175.8,
                    44.1
                  ],
                  [
                    178.1,
                    51.9
                  ],
                  [
                    179.5,
                    59.9
                  ],
                  [
                    180.0,
                    75.0
                  ],
                  [
                    179.5,
                    90.1
                  ],
                  [
                    178.1,
                    98.1
                  ],
                  [
                    175.8,
                    105.9
                  ],
                  [
                    172.6,
                    113.4
                  ],
                  [
                    168.5,
                    120.5
                  ],
                  [
                    163.6,
                    127.0
                  ],
                  [
                    158.0,
                    132.9
                  ],
                  [
                    151.8,
                    138.1
                  ],
                  [
                    145.0,
                    142.6
                  ],
                  [
                    137.7,
                    146.3
                  ],
                  [
                    130.1,
                    149.1
                  ],
                  [
                    122.2,
                    150.9
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    124.6,
                    -14.7
                  ],
                  [
                    134.1,
                    -12.5
                  ],
                  [
                    143.3,
                    -9.1
                  ],
                  [
                    152.0,
                    -4.7
                  ],
                  [
                    160.2,
                    0.6
                  ],
                  [
                    167.6,
                    6.9
                  ],
                  [
                    174.3,
                    14.0
                  ],
                  [
                    180.2,
                    21.8
                  ],
                  [
                    185.1,
                    30.3
                  ],
                  [
                    188.9,
                    39.3
                  ],
                  [
                    191.7,
                    48.6
                  ],
                  [
                    193.4,
                    58.2
                  ],
                  [
                    194.0,
                    75.0
                  ],
                  [
                    193.4,
                    91.8
                  ],
                  [
                    191.7,
                    101.4
                  ],
                  [
                    188.9,
                    110.7
                  ],
                  [
                    185.1,
                    119.7
                  ],
                  [
                    180.2,
                    128.2
                  ],
                  [
                    174.3,
                    136.0
                  ],
                  [
                    167.6,
                    143.1
                  ],
                  [
                    160.2,
                    149.4
                  ],
                  [
                    152.0,
                    154.7
                  ],
                  [
                    143.3,
                    159.1
                  ],
                  [
                    134.1,
                    162.5
                  ],
                  [
                    124.6,
                    164.7
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    127.0,
                    -28.5
                  ],
                  [
                    138.1,
                    -25.9
                  ],
                  [
                    148.8,
                    -22.0
                  ],
                  [
                    159.0,
                    -16.9
                  ],
                  [
                    168.5,
                    -10.6
                  ],
                  [
                    177.3,
                    -3.3
                  ],
                  [
                    185.1,
                    5.0
                  ],
                  [
                    191.9,
                    14.1
                  ],
                  [
                    197.6,
                    24.0
                  ],
                  [
                    202.1,
                    34.5
                  ],
                  [
                    205.4,
                    45.4
                  ],
                  [
                    207.3,
                    56.6
                  ],
                  [
                    208.0,
                    75.0
                  ],
                  [
                    207.3,
                    93.4
                  ],
                  [
                    205.4,
                    104.6
                  ],
                  [
                    202.1,
                    115.5
                  ],
                  [
                    197.6,
                    126.0
                  ],
                  [
                    191.9,
                    135.9
                  ],
                  [
                    185.1,
                    145.0
                  ],
                  [
                    177.3,
                    153.3
                  ],
                  [
                    168.5,
                    160.6
                  ],
                  [
                    159.0,
                    166.9
                  ],
                  [
                    148.8,
                    172.0
                  ],
                  [
                    138.1,
                    175.9
                  ],
                  [
                    127.0,
                    178.5
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    129.4,
                    -42.3
                  ],
                  [
                    142.1,
                    -39.3
                  ],
                  [
                    154.4,
                    -34.8
                  ],
                  [
                    166.0,
                    -29.0
                  ],
                  [
                    176.9,
                    -21.8
                  ],
                  [
                    186.9,
                    -13.5
                  ],
                  [
                    195.8,
                    -4.0
                  ],
                  [
                    203.6,
                    6.5
                  ],
                  [
                    210.1,
                    17.7
                  ],
                  [
                    215.2,
                    29.7
                  ],
                  [
                    219.0,
                    42.2
                  ],
                  [
                    221.2,
                    55.0
                  ],
                  [
                    222.0,
                    75.0
                  ],
                  [
                    221.2,
                    95.0
                  ],
                  [
                    219.0,
                    107.8
                  ],
                  [
                    215.2,
                    120.3
                  ],
                  [
                    210.1,
                    132.3
                  ],
                  [
                    203.6,
                    143.5
                  ],
                  [
                    195.8,
                    154.0
                  ],
                  [
                    186.9,
                    163.5
                  ],
                  [
                    176.9,
                    171.8
                  ],
                  [
                    166.0,
                    179.0
                  ],
                  [
                    154.4,
                    184.8
                  ],
                  [
                    142.1,
                    189.3
                  ],
                  [
                    129.4,
                    192.3
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    131.9,
                    -56.1
                  ],
                  [
                    146.1,
                    -52.7
                  ],
                  [
                    159.9,
                    -47.7
                  ],
                  [
                    173.0,
                    -41.1
                  ],
                  [
                    185.2,
                    -33.1
                  ],
                  [
                    196.5,
                    -23.6
                  ],
                  [
                    206.5,
                    -13.0
                  ],
                  [
                    215.3,
                    -1.2
                  ],
                  [
                    222.6,
                    11.5
                  ],
                  [
                    228.4,
                    24.9
                  ],
                  [
                    232.6,
                    38.9
                  ],
                  [
                    235.1,
                    53.4
                  ],
                  [
                    236.0,
                    75.0
                  ],
                  [
                    235.1,
                    96.6
                  ],
                  [
                    232.6,
                    111.1
                  ],
                  [
                    228.4,
                    125.1
                  ],
                  [
                    222.6,
                    138.5
                  ],
                  [
                    215.3,
                    151.2
                  ],
                  [
                    206.5,
                    163.0
                  ],
                  [
                    196.5,
                    173.6
                  ],
                  [
                    185.2,
                    183.1
                  ],
                  [
                    173.0,
                    191.1
                  ],
                  [
                    159.9,
                    197.7
                  ],
                  [
                    146.1,
                    202.7
                  ],
                  [
                    131.9,
                    206.1
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    134.3,
                    -69.9
                  ],
                  [
                    150.2,
                    -66.1
                  ],
                  [
                    165.5,
                    -60.6
                  ],
                  [
                    180.0,
                    -53.2
                  ],
                  [
                    193.6,
                    -44.3
                  ],
                  [
                    206.1,
                    -33.8
                  ],
                  [
                    217.2,
                    -22.0
                  ],
                  [
                    227.0,
                    -8.9
                  ],
                  [
                    235.1,
                    5.2
                  ],
                  [
                    241.6,
                    20.1
                  ],
                  [
                    246.2,
                    35.7
                  ],
                  [
                    249.1,
                    51.7
                  ],
                  [
                    250.0,
                    75.0
                  ],
                  [
                    249.1,
                    98.3
                  ],
                  [
                    246.2,
                    114.3
                  ],
                  [
                    241.6,
                    129.9
                  ],
                  [
                    235.1,
                    144.8
                  ],
                  [
                    227.0,
                    158.9
                  ],
                  [
                    217.2,
                    172.0
                  ],
                  [
                    206.1,
                    183.8
                  ],
                  [
                    193.6,
                    194.3
                  ],
                  [
                    180.0,
                    203.2
                  ],
                  [
                    165.5,
                    210.6
                  ],
                  [
                    150.2,
                    216.1
                  ],
                  [
                    134.3,
                    219.9
                  ]
                ],
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-behaviour.p-st-tank",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A ripple tank is used to study water waves.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-1",
          "question": "Describe how to show reflection in the ripple tank.",
          "modelAnswer": "Place a straight (plane) barrier in the water in the path of the waves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-2",
          "question": "Describe how to make part of the tank shallower to show refraction.",
          "modelAnswer": "Place a sheet of glass (or plastic) on the bottom of part of the tank.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-3",
          "question": "State what happens to the frequency of the waves when they pass into the shallow water.",
          "modelAnswer": "It stays the same.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "wave-behaviour.p-st-tank-4",
          "question": "Which arrangement shows diffraction?",
          "options": [
            {
              "text": "Two barriers with a narrow gap between them",
              "correct": true,
              "feedback": "Yes. The waves spread out through the gap."
            },
            {
              "text": "A glass plate on the bottom",
              "feedback": "That shows refraction."
            },
            {
              "text": "A straight barrier across the tank",
              "feedback": "That shows reflection."
            },
            {
              "text": "A brighter lamp",
              "feedback": "That only makes the pattern easier to see."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "wave-behaviour.p-refr-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What causes water waves to refract as they pass from deep to shallow water?",
      "options": [
        {
          "text": "Reflection from the bottom",
          "feedback": "It's the change in speed."
        },
        {
          "text": "A change in their frequency",
          "feedback": "Frequency stays the same."
        },
        {
          "text": "A change in their amplitude",
          "feedback": "Refraction is caused by the change in speed."
        },
        {
          "text": "A change in their speed",
          "correct": true,
          "feedback": "Yes. They slow down in shallow water."
        }
      ]
    },
    {
      "id": "wave-behaviour.p-gap-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** water waves of wavelength 3 cm pass through a gap. Which gap width gives the most diffraction?",
      "options": [
        {
          "text": "3 cm",
          "correct": true,
          "feedback": "Yes. Diffraction is greatest when the gap is about the same as the wavelength."
        },
        {
          "text": "All gaps give the same diffraction",
          "feedback": "The gap width matters."
        },
        {
          "text": "30 cm",
          "feedback": "Ten times λ: very little spreading."
        },
        {
          "text": "15 cm",
          "feedback": "Much wider than λ: little spreading."
        }
      ],
      "extended": true
    },
    {
      "id": "wave-behaviour.p-edge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** waves pass the end of a barrier. Which waves bend round the edge the most?",
      "options": [
        {
          "text": "Waves with the largest amplitude",
          "feedback": "Amplitude doesn't affect diffraction."
        },
        {
          "text": "Waves with the longest wavelength",
          "correct": true,
          "feedback": "Yes. Longer wavelengths diffract more at an edge."
        },
        {
          "text": "All waves bend the same amount",
          "feedback": "Wavelength matters."
        },
        {
          "text": "Waves with the shortest wavelength",
          "feedback": "Short wavelengths diffract least."
        }
      ],
      "extended": true
    },
    {
      "id": "wave-behaviour.p-def-diffraction",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by diffraction.",
      "modelAnswer": "The spreading out of waves as they pass through a gap or past an edge.",
      "form": "definition"
    },
    {
      "id": "wave-behaviour.p-short-gap",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** state two changes that would make water waves spread out more after passing through a gap.",
      "modelAnswer": "Make the gap narrower (closer to the wavelength).\nIncrease the wavelength (lower frequency).",
      "form": "short",
      "extended": true
    },
    {
      "id": "wave-behaviour.p-desc-refraction",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a ripple tank can be used to show refraction, and what is seen.",
      "modelAnswer": "Put a glass plate in part of the tank so that the water over it is shallower.\nSend straight waves from the deep part into the shallow part (at an angle to the boundary).\nIn the shallow water the wavefronts are closer together (shorter wavelength) and the waves change direction.",
      "form": "descriptive"
    },
    {
      "id": "wave-behaviour.p-x-strobe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The ripples in a tank move too fast to measure. Which method lets a student see them as a still pattern?",
      "options": [
        {
          "text": "Viewing them with a stroboscope flashing at the same frequency as the dipper",
          "correct": true,
          "feedback": "Yes. Each flash catches the waves in the same position."
        },
        {
          "text": "Using a brighter lamp",
          "feedback": "That only makes them clearer."
        },
        {
          "text": "Using a thermometer",
          "feedback": "Temperature isn't relevant."
        },
        {
          "text": "Making the water deeper",
          "feedback": "That changes the speed but they still move."
        }
      ],
      "form": "practical"
    },
    {
      "id": "wave-behaviour.p-prac-reflect",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe how to check, using a ripple tank, that the angle at which waves hit a straight barrier equals the angle at which they leave it.",
      "modelAnswer": "Place a straight barrier at an angle to the incoming straight waves; mark (or photograph) the wavefronts on the screen.\nDraw the normal to the barrier and the directions of the incident and reflected waves (at 90° to the wavefronts); measure both angles with a protractor and compare.",
      "form": "practical"
    },
    {
      "id": "wave-behaviour.p-d-wide",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows waves passing through a gap. How would the pattern change if the gap were made as narrow as one wavelength?",
      "options": [
        {
          "text": "The wavelength would get shorter",
          "feedback": "Diffraction doesn't change the wavelength."
        },
        {
          "text": "The waves would spread out less",
          "feedback": "A narrower gap gives more spreading."
        },
        {
          "text": "The waves would spread out much more, almost in semicircles",
          "correct": true,
          "feedback": "Yes. Most diffraction when the gap ≈ λ."
        },
        {
          "text": "Nothing would change",
          "feedback": "Gap width affects diffraction."
        }
      ],
      "figure": {
        "alt": "Straight water waves meet a barrier with a gap much wider than their wavelength. After the gap the wavefronts stay mostly straight, curving only at the edges.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "line": [
                  110,
                  0,
                  110,
                  40.0
                ]
              },
              {
                "line": [
                  110,
                  110.0,
                  110,
                  150
                ]
              },
              {
                "line": [
                  15,
                  10,
                  15,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  29,
                  10,
                  29,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  43,
                  10,
                  43,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  57,
                  10,
                  57,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  71,
                  10,
                  71,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  85,
                  10,
                  85,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  99,
                  10,
                  99,
                  140
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    123.3,
                    35.7
                  ],
                  [
                    123.4,
                    36.0
                  ],
                  [
                    123.5,
                    36.4
                  ],
                  [
                    123.6,
                    36.7
                  ],
                  [
                    123.7,
                    37.1
                  ],
                  [
                    123.8,
                    37.4
                  ],
                  [
                    123.8,
                    37.8
                  ],
                  [
                    123.9,
                    38.2
                  ],
                  [
                    123.9,
                    38.5
                  ],
                  [
                    124.0,
                    38.9
                  ],
                  [
                    124.0,
                    39.3
                  ],
                  [
                    124.0,
                    39.6
                  ],
                  [
                    124.0,
                    75.0
                  ],
                  [
                    124.0,
                    110.4
                  ],
                  [
                    124.0,
                    110.7
                  ],
                  [
                    124.0,
                    111.1
                  ],
                  [
                    123.9,
                    111.5
                  ],
                  [
                    123.9,
                    111.8
                  ],
                  [
                    123.8,
                    112.2
                  ],
                  [
                    123.8,
                    112.6
                  ],
                  [
                    123.7,
                    112.9
                  ],
                  [
                    123.6,
                    113.3
                  ],
                  [
                    123.5,
                    113.6
                  ],
                  [
                    123.4,
                    114.0
                  ],
                  [
                    123.3,
                    114.3
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    136.6,
                    31.3
                  ],
                  [
                    136.8,
                    32.0
                  ],
                  [
                    137.0,
                    32.8
                  ],
                  [
                    137.2,
                    33.5
                  ],
                  [
                    137.4,
                    34.2
                  ],
                  [
                    137.5,
                    34.9
                  ],
                  [
                    137.7,
                    35.6
                  ],
                  [
                    137.8,
                    36.3
                  ],
                  [
                    137.8,
                    37.1
                  ],
                  [
                    137.9,
                    37.8
                  ],
                  [
                    138.0,
                    38.5
                  ],
                  [
                    138.0,
                    39.3
                  ],
                  [
                    138.0,
                    75.0
                  ],
                  [
                    138.0,
                    110.7
                  ],
                  [
                    138.0,
                    111.5
                  ],
                  [
                    137.9,
                    112.2
                  ],
                  [
                    137.8,
                    112.9
                  ],
                  [
                    137.8,
                    113.7
                  ],
                  [
                    137.7,
                    114.4
                  ],
                  [
                    137.5,
                    115.1
                  ],
                  [
                    137.4,
                    115.8
                  ],
                  [
                    137.2,
                    116.5
                  ],
                  [
                    137.0,
                    117.2
                  ],
                  [
                    136.8,
                    118.0
                  ],
                  [
                    136.6,
                    118.7
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    149.9,
                    27.0
                  ],
                  [
                    150.3,
                    28.1
                  ],
                  [
                    150.6,
                    29.1
                  ],
                  [
                    150.8,
                    30.2
                  ],
                  [
                    151.1,
                    31.3
                  ],
                  [
                    151.3,
                    32.3
                  ],
                  [
                    151.5,
                    33.4
                  ],
                  [
                    151.6,
                    34.5
                  ],
                  [
                    151.8,
                    35.6
                  ],
                  [
                    151.9,
                    36.7
                  ],
                  [
                    151.9,
                    37.8
                  ],
                  [
                    152.0,
                    38.9
                  ],
                  [
                    152.0,
                    75.0
                  ],
                  [
                    152.0,
                    111.1
                  ],
                  [
                    151.9,
                    112.2
                  ],
                  [
                    151.9,
                    113.3
                  ],
                  [
                    151.8,
                    114.4
                  ],
                  [
                    151.6,
                    115.5
                  ],
                  [
                    151.5,
                    116.6
                  ],
                  [
                    151.3,
                    117.7
                  ],
                  [
                    151.1,
                    118.7
                  ],
                  [
                    150.8,
                    119.8
                  ],
                  [
                    150.6,
                    120.9
                  ],
                  [
                    150.3,
                    121.9
                  ],
                  [
                    149.9,
                    123.0
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    163.3,
                    22.7
                  ],
                  [
                    163.7,
                    24.1
                  ],
                  [
                    164.1,
                    25.5
                  ],
                  [
                    164.5,
                    26.9
                  ],
                  [
                    164.8,
                    28.4
                  ],
                  [
                    165.1,
                    29.8
                  ],
                  [
                    165.3,
                    31.2
                  ],
                  [
                    165.5,
                    32.7
                  ],
                  [
                    165.7,
                    34.1
                  ],
                  [
                    165.8,
                    35.6
                  ],
                  [
                    165.9,
                    37.1
                  ],
                  [
                    166.0,
                    38.5
                  ],
                  [
                    166.0,
                    75.0
                  ],
                  [
                    166.0,
                    111.5
                  ],
                  [
                    165.9,
                    112.9
                  ],
                  [
                    165.8,
                    114.4
                  ],
                  [
                    165.7,
                    115.9
                  ],
                  [
                    165.5,
                    117.3
                  ],
                  [
                    165.3,
                    118.8
                  ],
                  [
                    165.1,
                    120.2
                  ],
                  [
                    164.8,
                    121.6
                  ],
                  [
                    164.5,
                    123.1
                  ],
                  [
                    164.1,
                    124.5
                  ],
                  [
                    163.7,
                    125.9
                  ],
                  [
                    163.3,
                    127.3
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    176.6,
                    18.4
                  ],
                  [
                    177.1,
                    20.1
                  ],
                  [
                    177.6,
                    21.9
                  ],
                  [
                    178.1,
                    23.7
                  ],
                  [
                    178.5,
                    25.4
                  ],
                  [
                    178.8,
                    27.2
                  ],
                  [
                    179.1,
                    29.0
                  ],
                  [
                    179.4,
                    30.9
                  ],
                  [
                    179.6,
                    32.7
                  ],
                  [
                    179.8,
                    34.5
                  ],
                  [
                    179.9,
                    36.3
                  ],
                  [
                    180.0,
                    38.2
                  ],
                  [
                    180.0,
                    75.0
                  ],
                  [
                    180.0,
                    111.8
                  ],
                  [
                    179.9,
                    113.7
                  ],
                  [
                    179.8,
                    115.5
                  ],
                  [
                    179.6,
                    117.3
                  ],
                  [
                    179.4,
                    119.1
                  ],
                  [
                    179.1,
                    121.0
                  ],
                  [
                    178.8,
                    122.8
                  ],
                  [
                    178.5,
                    124.6
                  ],
                  [
                    178.1,
                    126.3
                  ],
                  [
                    177.6,
                    128.1
                  ],
                  [
                    177.1,
                    129.9
                  ],
                  [
                    176.6,
                    131.6
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    189.9,
                    14.0
                  ],
                  [
                    190.5,
                    16.1
                  ],
                  [
                    191.1,
                    18.3
                  ],
                  [
                    191.7,
                    20.4
                  ],
                  [
                    192.2,
                    22.5
                  ],
                  [
                    192.6,
                    24.7
                  ],
                  [
                    193.0,
                    26.9
                  ],
                  [
                    193.3,
                    29.0
                  ],
                  [
                    193.5,
                    31.2
                  ],
                  [
                    193.7,
                    33.4
                  ],
                  [
                    193.9,
                    35.6
                  ],
                  [
                    194.0,
                    37.8
                  ],
                  [
                    194.0,
                    75.0
                  ],
                  [
                    194.0,
                    112.2
                  ],
                  [
                    193.9,
                    114.4
                  ],
                  [
                    193.7,
                    116.6
                  ],
                  [
                    193.5,
                    118.8
                  ],
                  [
                    193.3,
                    121.0
                  ],
                  [
                    193.0,
                    123.1
                  ],
                  [
                    192.6,
                    125.3
                  ],
                  [
                    192.2,
                    127.5
                  ],
                  [
                    191.7,
                    129.6
                  ],
                  [
                    191.1,
                    131.7
                  ],
                  [
                    190.5,
                    133.9
                  ],
                  [
                    189.9,
                    136.0
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    203.2,
                    9.7
                  ],
                  [
                    204.0,
                    12.2
                  ],
                  [
                    204.7,
                    14.6
                  ],
                  [
                    205.3,
                    17.1
                  ],
                  [
                    205.9,
                    19.6
                  ],
                  [
                    206.4,
                    22.1
                  ],
                  [
                    206.8,
                    24.7
                  ],
                  [
                    207.2,
                    27.2
                  ],
                  [
                    207.5,
                    29.8
                  ],
                  [
                    207.7,
                    32.3
                  ],
                  [
                    207.9,
                    34.9
                  ],
                  [
                    208.0,
                    37.4
                  ],
                  [
                    208.0,
                    75.0
                  ],
                  [
                    208.0,
                    112.6
                  ],
                  [
                    207.9,
                    115.1
                  ],
                  [
                    207.7,
                    117.7
                  ],
                  [
                    207.5,
                    120.2
                  ],
                  [
                    207.2,
                    122.8
                  ],
                  [
                    206.8,
                    125.3
                  ],
                  [
                    206.4,
                    127.9
                  ],
                  [
                    205.9,
                    130.4
                  ],
                  [
                    205.3,
                    132.9
                  ],
                  [
                    204.7,
                    135.4
                  ],
                  [
                    204.0,
                    137.8
                  ],
                  [
                    203.2,
                    140.3
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    216.5,
                    5.4
                  ],
                  [
                    217.4,
                    8.2
                  ],
                  [
                    218.2,
                    11.0
                  ],
                  [
                    218.9,
                    13.9
                  ],
                  [
                    219.6,
                    16.7
                  ],
                  [
                    220.1,
                    19.6
                  ],
                  [
                    220.6,
                    22.5
                  ],
                  [
                    221.0,
                    25.4
                  ],
                  [
                    221.4,
                    28.3
                  ],
                  [
                    221.7,
                    31.2
                  ],
                  [
                    221.8,
                    34.1
                  ],
                  [
                    222.0,
                    37.1
                  ],
                  [
                    222.0,
                    75.0
                  ],
                  [
                    222.0,
                    112.9
                  ],
                  [
                    221.8,
                    115.9
                  ],
                  [
                    221.7,
                    118.8
                  ],
                  [
                    221.4,
                    121.7
                  ],
                  [
                    221.0,
                    124.6
                  ],
                  [
                    220.6,
                    127.5
                  ],
                  [
                    220.1,
                    130.4
                  ],
                  [
                    219.6,
                    133.3
                  ],
                  [
                    218.9,
                    136.1
                  ],
                  [
                    218.2,
                    139.0
                  ],
                  [
                    217.4,
                    141.8
                  ],
                  [
                    216.5,
                    144.6
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    229.8,
                    1.1
                  ],
                  [
                    230.8,
                    4.2
                  ],
                  [
                    231.7,
                    7.4
                  ],
                  [
                    232.5,
                    10.6
                  ],
                  [
                    233.2,
                    13.8
                  ],
                  [
                    233.9,
                    17.0
                  ],
                  [
                    234.4,
                    20.3
                  ],
                  [
                    234.9,
                    23.6
                  ],
                  [
                    235.3,
                    26.8
                  ],
                  [
                    235.6,
                    30.1
                  ],
                  [
                    235.8,
                    33.4
                  ],
                  [
                    236.0,
                    36.7
                  ],
                  [
                    236.0,
                    75.0
                  ],
                  [
                    236.0,
                    113.3
                  ],
                  [
                    235.8,
                    116.6
                  ],
                  [
                    235.6,
                    119.9
                  ],
                  [
                    235.3,
                    123.2
                  ],
                  [
                    234.9,
                    126.4
                  ],
                  [
                    234.4,
                    129.7
                  ],
                  [
                    233.9,
                    133.0
                  ],
                  [
                    233.2,
                    136.2
                  ],
                  [
                    232.5,
                    139.4
                  ],
                  [
                    231.7,
                    142.6
                  ],
                  [
                    230.8,
                    145.8
                  ],
                  [
                    229.8,
                    148.9
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    243.1,
                    -3.3
                  ],
                  [
                    244.2,
                    0.2
                  ],
                  [
                    245.2,
                    3.8
                  ],
                  [
                    246.1,
                    7.3
                  ],
                  [
                    246.9,
                    10.9
                  ],
                  [
                    247.7,
                    14.5
                  ],
                  [
                    248.3,
                    18.1
                  ],
                  [
                    248.8,
                    21.7
                  ],
                  [
                    249.2,
                    25.4
                  ],
                  [
                    249.6,
                    29.0
                  ],
                  [
                    249.8,
                    32.7
                  ],
                  [
                    250.0,
                    36.3
                  ],
                  [
                    250.0,
                    75.0
                  ],
                  [
                    250.0,
                    113.7
                  ],
                  [
                    249.8,
                    117.3
                  ],
                  [
                    249.6,
                    121.0
                  ],
                  [
                    249.2,
                    124.6
                  ],
                  [
                    248.8,
                    128.3
                  ],
                  [
                    248.3,
                    131.9
                  ],
                  [
                    247.7,
                    135.5
                  ],
                  [
                    246.9,
                    139.1
                  ],
                  [
                    246.1,
                    142.7
                  ],
                  [
                    245.2,
                    146.2
                  ],
                  [
                    244.2,
                    149.8
                  ],
                  [
                    243.1,
                    153.3
                  ]
                ],
                "accent": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "wave-behaviour.p-st-diffract",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a harbour wall has a gap 10 m wide. Sea waves of wavelength 8 m pass through the gap.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-diffract-1",
          "question": "Name the effect that makes the waves spread out behind the wall.",
          "modelAnswer": "Diffraction.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-diffract-2",
          "question": "Explain why the waves spread out a lot in this case.",
          "modelAnswer": "The gap is about the same size as the wavelength.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-diffract-3",
          "question": "State what happens to the wavelength of the waves as they pass through the gap.",
          "modelAnswer": "It stays the same.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-diffract-4",
          "question": "Engineers want less wave motion inside the harbour. Suggest how the gap could be changed, and explain your answer.",
          "modelAnswer": "Make the gap wider (much wider than the wavelength).\nThen the waves spread out less, so less wave energy reaches the sides of the harbour.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "wave-behaviour.p-shallow-f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Waves travel from deep water at 0.30 m/s into shallow water at 0.20 m/s. In the deep water the wavelength is 1.5 cm. What is it in the shallow water?",
      "options": [
        {
          "text": "2.25 cm",
          "feedback": "Slower waves have shorter wavelengths."
        },
        {
          "text": "0.67 cm",
          "feedback": "λ is proportional to v: 1.5 × (0.20 ÷ 0.30)."
        },
        {
          "text": "1.0 cm",
          "correct": true,
          "feedback": "Yes. f = 0.30 ÷ 0.015 = 20 Hz stays the same; λ = 0.20 ÷ 20 = 0.010 m."
        },
        {
          "text": "1.5 cm",
          "feedback": "The speed changes, so λ changes."
        }
      ]
    },
    {
      "id": "wave-behaviour.p-shallow-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Straight waves cross a boundary into shallower water at an angle. Which way do they bend?",
      "options": [
        {
          "text": "They don't bend",
          "feedback": "They change direction when crossing at an angle."
        },
        {
          "text": "Away from the normal, because they slow down",
          "feedback": "Slowing down bends waves towards the normal."
        },
        {
          "text": "Back the way they came",
          "feedback": "That's reflection."
        },
        {
          "text": "Towards the normal, because they slow down",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wave-behaviour.p-sound-door",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** you can hear people talking through an open doorway but can't see them. Why does sound diffract through the doorway much more than light?",
      "options": [
        {
          "text": "Sound wavelengths are similar to the width of the doorway; light wavelengths are far smaller",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Light is a longitudinal wave",
          "feedback": "Light is transverse; diffraction depends on wavelength."
        },
        {
          "text": "Sound travels faster than light",
          "feedback": "Light is far faster; it's about wavelength."
        },
        {
          "text": "Sound has a larger amplitude",
          "feedback": "Amplitude doesn't affect diffraction."
        }
      ],
      "extended": true
    },
    {
      "id": "wave-behaviour.p-radio-hills",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** long-wave radio signals can be received behind hills, but short-wavelength signals often can't. Why?",
      "options": [
        {
          "text": "Short wavelengths are absorbed by the air",
          "feedback": "The point is diffraction round the hill."
        },
        {
          "text": "Long waves reflect off the hills",
          "feedback": "They bend round them by diffraction."
        },
        {
          "text": "Longer wavelengths travel faster",
          "feedback": "All radio waves travel at the same speed."
        },
        {
          "text": "Longer wavelengths diffract more round the edges of the hills",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "wave-behaviour.p-def-reflection",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what happens to the speed, wavelength and frequency of waves when they are reflected.",
      "modelAnswer": "None of them changes (speed, wavelength and frequency all stay the same).",
      "form": "definition"
    },
    {
      "id": "wave-behaviour.p-short-edge",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** describe how the wavelength of waves affects how much they diffract at the edge of a barrier.",
      "modelAnswer": "Waves with a longer wavelength bend (diffract) further round the edge into the region behind it.\nShort-wavelength waves bend very little, leaving a sharp shadow region.",
      "form": "short",
      "extended": true
    },
    {
      "id": "wave-behaviour.p-desc-diffraction",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe how to use a ripple tank to investigate how the width of a gap affects diffraction, and the results you would expect.",
      "modelAnswer": "Place two barriers in the tank to form a gap; send straight waves of fixed wavelength (fixed dipper frequency) at it.\nObserve (or photograph) the wavefronts beyond the gap.\nRepeat with different gap widths, keeping the wavelength the same.\nNarrow gaps (about one wavelength) give strong spreading in semicircles; wide gaps give little spreading, only at the edges.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "wave-behaviour.p-prac-gap-vars",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a student investigates how the wavelength of ripples affects how much they diffract through a gap. State the independent variable, the variable to keep constant, and how the wavelength is changed.",
      "modelAnswer": "Independent variable: the wavelength of the ripples.\nKeep the gap width constant (and the water depth).\nChange the wavelength by changing the frequency of the dipper (motor speed).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "wave-behaviour.p-x-depth",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a ripple tank experiment on reflection, the waves near the edges look blurred and reflect back from the tank walls. What improves the results?",
      "options": [
        {
          "text": "Turning off the lamp",
          "feedback": "Then nothing could be seen."
        },
        {
          "text": "A higher frequency",
          "feedback": "The walls would still reflect."
        },
        {
          "text": "Sloping sponge or foam beaches at the tank edges to absorb the waves",
          "correct": true,
          "feedback": "Yes. They stop unwanted reflections."
        },
        {
          "text": "A deeper tank",
          "feedback": "Reflections from the walls are the problem."
        }
      ],
      "form": "practical"
    },
    {
      "id": "wave-behaviour.p-d-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows waves after passing through a narrow gap. The frequency of the waves is now increased. What happens?",
      "options": [
        {
          "text": "They diffract more, because the frequency is higher",
          "feedback": "Higher f means shorter λ: less diffraction."
        },
        {
          "text": "The wavefronts after the gap get further apart",
          "feedback": "Shorter wavelength: closer wavefronts."
        },
        {
          "text": "The waves diffract less, because their wavelength is shorter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing changes",
          "feedback": "The wavelength changes, so the diffraction changes."
        }
      ],
      "figure": {
        "alt": "Straight water waves meet a barrier with a gap about the same width as their wavelength. After the gap the wavefronts spread out as semicircles.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "line": [
                  110,
                  0,
                  110,
                  68.0
                ]
              },
              {
                "line": [
                  110,
                  82.0,
                  110,
                  150
                ]
              },
              {
                "line": [
                  15,
                  10,
                  15,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  29,
                  10,
                  29,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  43,
                  10,
                  43,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  57,
                  10,
                  57,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  71,
                  10,
                  71,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  85,
                  10,
                  85,
                  140
                ],
                "accent": true
              },
              {
                "line": [
                  99,
                  10,
                  99,
                  140
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    112.4,
                    54.2
                  ],
                  [
                    114.0,
                    54.6
                  ],
                  [
                    115.5,
                    55.1
                  ],
                  [
                    117.0,
                    55.9
                  ],
                  [
                    118.4,
                    56.8
                  ],
                  [
                    119.6,
                    57.8
                  ],
                  [
                    120.7,
                    59.0
                  ],
                  [
                    121.7,
                    60.3
                  ],
                  [
                    122.5,
                    61.7
                  ],
                  [
                    123.2,
                    63.2
                  ],
                  [
                    123.6,
                    64.8
                  ],
                  [
                    123.9,
                    66.4
                  ],
                  [
                    124.0,
                    75.0
                  ],
                  [
                    123.9,
                    83.6
                  ],
                  [
                    123.6,
                    85.2
                  ],
                  [
                    123.2,
                    86.8
                  ],
                  [
                    122.5,
                    88.3
                  ],
                  [
                    121.7,
                    89.7
                  ],
                  [
                    120.7,
                    91.0
                  ],
                  [
                    119.6,
                    92.2
                  ],
                  [
                    118.4,
                    93.2
                  ],
                  [
                    117.0,
                    94.1
                  ],
                  [
                    115.5,
                    94.9
                  ],
                  [
                    114.0,
                    95.4
                  ],
                  [
                    112.4,
                    95.8
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    114.9,
                    40.4
                  ],
                  [
                    118.0,
                    41.2
                  ],
                  [
                    121.1,
                    42.3
                  ],
                  [
                    124.0,
                    43.8
                  ],
                  [
                    126.7,
                    45.5
                  ],
                  [
                    129.2,
                    47.6
                  ],
                  [
                    131.4,
                    50.0
                  ],
                  [
                    133.4,
                    52.6
                  ],
                  [
                    135.0,
                    55.4
                  ],
                  [
                    136.3,
                    58.4
                  ],
                  [
                    137.2,
                    61.5
                  ],
                  [
                    137.8,
                    64.7
                  ],
                  [
                    138.0,
                    75.0
                  ],
                  [
                    137.8,
                    85.3
                  ],
                  [
                    137.2,
                    88.5
                  ],
                  [
                    136.3,
                    91.6
                  ],
                  [
                    135.0,
                    94.6
                  ],
                  [
                    133.4,
                    97.4
                  ],
                  [
                    131.4,
                    100.0
                  ],
                  [
                    129.2,
                    102.4
                  ],
                  [
                    126.7,
                    104.5
                  ],
                  [
                    124.0,
                    106.2
                  ],
                  [
                    121.1,
                    107.7
                  ],
                  [
                    118.0,
                    108.8
                  ],
                  [
                    114.9,
                    109.6
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    117.3,
                    26.6
                  ],
                  [
                    122.0,
                    27.8
                  ],
                  [
                    126.6,
                    29.4
                  ],
                  [
                    131.0,
                    31.6
                  ],
                  [
                    135.1,
                    34.3
                  ],
                  [
                    138.8,
                    37.5
                  ],
                  [
                    142.2,
                    41.0
                  ],
                  [
                    145.1,
                    44.9
                  ],
                  [
                    147.5,
                    49.2
                  ],
                  [
                    149.5,
                    53.6
                  ],
                  [
                    150.9,
                    58.3
                  ],
                  [
                    151.7,
                    63.1
                  ],
                  [
                    152.0,
                    75.0
                  ],
                  [
                    151.7,
                    86.9
                  ],
                  [
                    150.9,
                    91.7
                  ],
                  [
                    149.5,
                    96.4
                  ],
                  [
                    147.5,
                    100.8
                  ],
                  [
                    145.1,
                    105.1
                  ],
                  [
                    142.2,
                    109.0
                  ],
                  [
                    138.8,
                    112.5
                  ],
                  [
                    135.1,
                    115.7
                  ],
                  [
                    131.0,
                    118.4
                  ],
                  [
                    126.6,
                    120.6
                  ],
                  [
                    122.0,
                    122.2
                  ],
                  [
                    117.3,
                    123.4
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    119.7,
                    12.9
                  ],
                  [
                    126.1,
                    14.4
                  ],
                  [
                    132.2,
                    16.6
                  ],
                  [
                    138.0,
                    19.5
                  ],
                  [
                    143.4,
                    23.1
                  ],
                  [
                    148.4,
                    27.3
                  ],
                  [
                    152.9,
                    32.0
                  ],
                  [
                    156.8,
                    37.2
                  ],
                  [
                    160.0,
                    42.9
                  ],
                  [
                    162.6,
                    48.8
                  ],
                  [
                    164.5,
                    55.1
                  ],
                  [
                    165.6,
                    61.5
                  ],
                  [
                    166.0,
                    75.0
                  ],
                  [
                    165.6,
                    88.5
                  ],
                  [
                    164.5,
                    94.9
                  ],
                  [
                    162.6,
                    101.2
                  ],
                  [
                    160.0,
                    107.1
                  ],
                  [
                    156.8,
                    112.8
                  ],
                  [
                    152.9,
                    118.0
                  ],
                  [
                    148.4,
                    122.7
                  ],
                  [
                    143.4,
                    126.9
                  ],
                  [
                    138.0,
                    130.5
                  ],
                  [
                    132.2,
                    133.4
                  ],
                  [
                    126.1,
                    135.6
                  ],
                  [
                    119.7,
                    137.1
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    122.2,
                    -0.9
                  ],
                  [
                    130.1,
                    0.9
                  ],
                  [
                    137.7,
                    3.7
                  ],
                  [
                    145.0,
                    7.4
                  ],
                  [
                    151.8,
                    11.9
                  ],
                  [
                    158.0,
                    17.1
                  ],
                  [
                    163.6,
                    23.0
                  ],
                  [
                    168.5,
                    29.5
                  ],
                  [
                    172.6,
                    36.6
                  ],
                  [
                    175.8,
                    44.1
                  ],
                  [
                    178.1,
                    51.9
                  ],
                  [
                    179.5,
                    59.9
                  ],
                  [
                    180.0,
                    75.0
                  ],
                  [
                    179.5,
                    90.1
                  ],
                  [
                    178.1,
                    98.1
                  ],
                  [
                    175.8,
                    105.9
                  ],
                  [
                    172.6,
                    113.4
                  ],
                  [
                    168.5,
                    120.5
                  ],
                  [
                    163.6,
                    127.0
                  ],
                  [
                    158.0,
                    132.9
                  ],
                  [
                    151.8,
                    138.1
                  ],
                  [
                    145.0,
                    142.6
                  ],
                  [
                    137.7,
                    146.3
                  ],
                  [
                    130.1,
                    149.1
                  ],
                  [
                    122.2,
                    150.9
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    124.6,
                    -14.7
                  ],
                  [
                    134.1,
                    -12.5
                  ],
                  [
                    143.3,
                    -9.1
                  ],
                  [
                    152.0,
                    -4.7
                  ],
                  [
                    160.2,
                    0.6
                  ],
                  [
                    167.6,
                    6.9
                  ],
                  [
                    174.3,
                    14.0
                  ],
                  [
                    180.2,
                    21.8
                  ],
                  [
                    185.1,
                    30.3
                  ],
                  [
                    188.9,
                    39.3
                  ],
                  [
                    191.7,
                    48.6
                  ],
                  [
                    193.4,
                    58.2
                  ],
                  [
                    194.0,
                    75.0
                  ],
                  [
                    193.4,
                    91.8
                  ],
                  [
                    191.7,
                    101.4
                  ],
                  [
                    188.9,
                    110.7
                  ],
                  [
                    185.1,
                    119.7
                  ],
                  [
                    180.2,
                    128.2
                  ],
                  [
                    174.3,
                    136.0
                  ],
                  [
                    167.6,
                    143.1
                  ],
                  [
                    160.2,
                    149.4
                  ],
                  [
                    152.0,
                    154.7
                  ],
                  [
                    143.3,
                    159.1
                  ],
                  [
                    134.1,
                    162.5
                  ],
                  [
                    124.6,
                    164.7
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    127.0,
                    -28.5
                  ],
                  [
                    138.1,
                    -25.9
                  ],
                  [
                    148.8,
                    -22.0
                  ],
                  [
                    159.0,
                    -16.9
                  ],
                  [
                    168.5,
                    -10.6
                  ],
                  [
                    177.3,
                    -3.3
                  ],
                  [
                    185.1,
                    5.0
                  ],
                  [
                    191.9,
                    14.1
                  ],
                  [
                    197.6,
                    24.0
                  ],
                  [
                    202.1,
                    34.5
                  ],
                  [
                    205.4,
                    45.4
                  ],
                  [
                    207.3,
                    56.6
                  ],
                  [
                    208.0,
                    75.0
                  ],
                  [
                    207.3,
                    93.4
                  ],
                  [
                    205.4,
                    104.6
                  ],
                  [
                    202.1,
                    115.5
                  ],
                  [
                    197.6,
                    126.0
                  ],
                  [
                    191.9,
                    135.9
                  ],
                  [
                    185.1,
                    145.0
                  ],
                  [
                    177.3,
                    153.3
                  ],
                  [
                    168.5,
                    160.6
                  ],
                  [
                    159.0,
                    166.9
                  ],
                  [
                    148.8,
                    172.0
                  ],
                  [
                    138.1,
                    175.9
                  ],
                  [
                    127.0,
                    178.5
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    129.4,
                    -42.3
                  ],
                  [
                    142.1,
                    -39.3
                  ],
                  [
                    154.4,
                    -34.8
                  ],
                  [
                    166.0,
                    -29.0
                  ],
                  [
                    176.9,
                    -21.8
                  ],
                  [
                    186.9,
                    -13.5
                  ],
                  [
                    195.8,
                    -4.0
                  ],
                  [
                    203.6,
                    6.5
                  ],
                  [
                    210.1,
                    17.7
                  ],
                  [
                    215.2,
                    29.7
                  ],
                  [
                    219.0,
                    42.2
                  ],
                  [
                    221.2,
                    55.0
                  ],
                  [
                    222.0,
                    75.0
                  ],
                  [
                    221.2,
                    95.0
                  ],
                  [
                    219.0,
                    107.8
                  ],
                  [
                    215.2,
                    120.3
                  ],
                  [
                    210.1,
                    132.3
                  ],
                  [
                    203.6,
                    143.5
                  ],
                  [
                    195.8,
                    154.0
                  ],
                  [
                    186.9,
                    163.5
                  ],
                  [
                    176.9,
                    171.8
                  ],
                  [
                    166.0,
                    179.0
                  ],
                  [
                    154.4,
                    184.8
                  ],
                  [
                    142.1,
                    189.3
                  ],
                  [
                    129.4,
                    192.3
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    131.9,
                    -56.1
                  ],
                  [
                    146.1,
                    -52.7
                  ],
                  [
                    159.9,
                    -47.7
                  ],
                  [
                    173.0,
                    -41.1
                  ],
                  [
                    185.2,
                    -33.1
                  ],
                  [
                    196.5,
                    -23.6
                  ],
                  [
                    206.5,
                    -13.0
                  ],
                  [
                    215.3,
                    -1.2
                  ],
                  [
                    222.6,
                    11.5
                  ],
                  [
                    228.4,
                    24.9
                  ],
                  [
                    232.6,
                    38.9
                  ],
                  [
                    235.1,
                    53.4
                  ],
                  [
                    236.0,
                    75.0
                  ],
                  [
                    235.1,
                    96.6
                  ],
                  [
                    232.6,
                    111.1
                  ],
                  [
                    228.4,
                    125.1
                  ],
                  [
                    222.6,
                    138.5
                  ],
                  [
                    215.3,
                    151.2
                  ],
                  [
                    206.5,
                    163.0
                  ],
                  [
                    196.5,
                    173.6
                  ],
                  [
                    185.2,
                    183.1
                  ],
                  [
                    173.0,
                    191.1
                  ],
                  [
                    159.9,
                    197.7
                  ],
                  [
                    146.1,
                    202.7
                  ],
                  [
                    131.9,
                    206.1
                  ]
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    134.3,
                    -69.9
                  ],
                  [
                    150.2,
                    -66.1
                  ],
                  [
                    165.5,
                    -60.6
                  ],
                  [
                    180.0,
                    -53.2
                  ],
                  [
                    193.6,
                    -44.3
                  ],
                  [
                    206.1,
                    -33.8
                  ],
                  [
                    217.2,
                    -22.0
                  ],
                  [
                    227.0,
                    -8.9
                  ],
                  [
                    235.1,
                    5.2
                  ],
                  [
                    241.6,
                    20.1
                  ],
                  [
                    246.2,
                    35.7
                  ],
                  [
                    249.1,
                    51.7
                  ],
                  [
                    250.0,
                    75.0
                  ],
                  [
                    249.1,
                    98.3
                  ],
                  [
                    246.2,
                    114.3
                  ],
                  [
                    241.6,
                    129.9
                  ],
                  [
                    235.1,
                    144.8
                  ],
                  [
                    227.0,
                    158.9
                  ],
                  [
                    217.2,
                    172.0
                  ],
                  [
                    206.1,
                    183.8
                  ],
                  [
                    193.6,
                    194.3
                  ],
                  [
                    180.0,
                    203.2
                  ],
                  [
                    165.5,
                    210.6
                  ],
                  [
                    150.2,
                    216.1
                  ],
                  [
                    134.3,
                    219.9
                  ]
                ],
                "accent": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "wave-behaviour.p-st-tank-all",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** a student uses a ripple tank with a dipper vibrating at 10 Hz. In the deep part the wavelength is 2.0 cm.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-all-1",
          "question": "Calculate the speed of the ripples in the deep part.",
          "modelAnswer": "v = fλ = 10 × 0.020.\nv = 0.20 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed in the deep part",
                "value": 0.2,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses v = fλ: 10 × 0.020",
                "eq": "wave",
                "sub": [
                  "10*0.02",
                  "10*2"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-all-2",
          "question": "The ripples pass into a shallow region where they travel at 0.12 m/s. Calculate their wavelength there.",
          "modelAnswer": "f stays 10 Hz.\nλ = 0.12 ÷ 10 = 0.012 m (1.2 cm).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wavelength in the shallow part",
                "value": 0.012,
                "unit": "m",
                "ecf": "0.12 / 10"
              }
            ],
            "method": [
              {
                "text": "Keeps f = 10 Hz: 0.12 ÷ 10",
                "sub": "0.12/10"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-all-3",
          "question": "The ripples then pass through a gap 1.2 cm wide. Describe the pattern beyond the gap.",
          "modelAnswer": "The waves spread out a lot, in almost semicircular wavefronts (strong diffraction), with the same wavelength.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-behaviour.p-st-tank-all-4",
          "question": "Suggest why the student turns the dipper frequency down to see more diffraction at a wide gap.",
          "modelAnswer": "A lower frequency gives a longer wavelength, closer to the gap width, so more diffraction.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
