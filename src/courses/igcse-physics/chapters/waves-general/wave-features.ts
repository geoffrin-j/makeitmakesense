import type { Topic } from "../../schema";

export const waveFeatures: Topic = {
  id: "wave-features",
  title: "Waves and their features",
  summary: "A stadium wave goes all the way round, but nobody leaves their seat. What a wave carries, the words used to describe it, and the wave equation v = fλ.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["In a football stadium, fans stand up and sit down one after another. A \"wave\" races round the whole stadium in a few seconds."],
      question: {
        kind: "mcq",
        id: "wave-features.stadium",
        question: "What travels round the stadium?",
        options: [
          { text: "The pattern of movement, not the people", correct: true, feedback: "Yes. Each fan only stands up and sits down in the same place. The disturbance travels." },
          { text: "The fans themselves", feedback: "Nobody leaves their seat. Only the pattern moves on." },
          { text: "Air pushed along by the fans", feedback: "The air isn't carried round. The pattern of movement travels." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **wave** transfers **energy** from one place to another **without transferring matter**. The material the wave passes through (a rope, a spring, water, air) only vibrates about where it was.",
        "You can see this with a rope tied at one end: flick the other end and a hump runs along it, but each bit of rope only moves up and down. Push and pull the end of a long spring (a slinky) and squashed-up regions run along it. Drop a stone in a pond and ripples spread out, while a floating leaf just bobs up and down.",
      ],
    },
    {
      type: "visual",
      visual: "wave-features",
      caption: "Change the frequency. Watch what happens to the wavelength while the speed stays the same.",
    },
    {
      type: "chat",
      messages: [
        "The words for describing a wave:",
        "**Crest** (peak): a highest point. **Trough**: a lowest point.\n**Amplitude**: the greatest distance a point moves from its rest position. On a wave diagram it is measured from the middle line to a crest, **not** from a trough to a crest.\n**Wavelength** λ: the distance between a point on one wave and the same point on the next, for example crest to crest.",
        "**Frequency** f: the number of waves passing a point each second, measured in hertz (Hz). 1 Hz = 1 wave per second.\n**Wave speed** v: how far a crest travels each second, in m/s.\n**Wavefront**: a line joining points on a wave that are at the same stage, such as a line along a crest. Water waves seen from above are usually drawn as wavefronts.",
      ],
    },
    {
      type: "trap",
      messages: ["A diagram shows a wave. The distance from the top of a crest to the bottom of a trough is 6 cm."],
      question: {
        kind: "mcq",
        id: "wave-features.amp-trap",
        question: "What is the amplitude?",
        options: [
          { text: "3 cm", correct: true, feedback: "Yes. Amplitude is from the middle line to a crest: half of 6 cm." },
          { text: "6 cm", feedback: "That's the trap. Crest to trough is twice the amplitude." },
          { text: "12 cm", feedback: "Amplitude is half the crest-to-trough height." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "In one second, f waves pass a point, and each one is λ long. So the waves travel f × λ metres every second.",
      term: "The wave equation",
      statement: "wave speed = frequency × wavelength: v = fλ. With v in m/s, f in Hz and λ in m.",
      formula: "v = f\\lambda",
    },
    {
      type: "worked",
      problem: "Water waves in a harbour have a wavelength of 4.0 m. Two waves pass the end of a jetty every second. Calculate the speed of the waves.",
      steps: ["Two waves per second means f = 2.0 Hz.", "v = fλ = 2.0 × 4.0."],
      answer: "v = 8.0 m/s",
    },
    {
      type: "worked",
      problem: "A radio station broadcasts at 100 MHz. Radio waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.",
      steps: ["Convert: 100 MHz = 100 × 10⁶ Hz = 1.0 × 10⁸ Hz.", "Rearrange v = fλ to λ = v ÷ f.", "λ = 3.0 × 10⁸ ÷ 1.0 × 10⁸."],
      answer: "λ = 3.0 m",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wave-features.double-f",
        question: "A student shakes a rope twice as often. The waves travel along the rope at the same speed. What happens to the wavelength?",
        options: [
          { text: "It halves", correct: true, feedback: "Yes. v = fλ, so with v fixed, doubling f halves λ." },
          { text: "It doubles", feedback: "If f doubles and v is fixed, λ must halve." },
          { text: "It stays the same", feedback: "v stays the same, so λ must change when f changes." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "wave-features.teach",
      prompt: "Teach it: a friend thinks the water in sea waves travels all the way to the beach. Explain what a wave transfers, and use a floating ball to show what the water actually does.",
      modelAnswer:
        "A wave transfers energy, not matter. A ball floating on the sea just bobs up and down (and a little back and forth) as the waves pass under it; it stays in roughly the same place. The water does the same: each bit of water vibrates about one position, while the energy moves on towards the beach.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "wave-features.exam-transfer",
          question: "What do all waves transfer?",
          options: [
            { text: "Energy", correct: true, feedback: "Yes. Waves transfer energy without transferring matter." },
            { text: "Matter", feedback: "Waves don't carry matter along." },
            { text: "Both energy and matter", feedback: "Only energy is transferred." },
            { text: "Neither energy nor matter", feedback: "Waves transfer energy." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "wave-features.exam-define",
          question: "State what is meant by (a) the wavelength and (b) the frequency of a wave. [2]",
          modelAnswer: "(a) The distance between a point on one wave and the same point on the next wave (e.g. crest to crest).\n(b) The number of waves passing a point per second.",
        },
        {
          format: "structured",
          kind: "written",
          id: "wave-features.exam-calc",
          question: "A wave on a string has a frequency of 25 Hz and a wavelength of 0.60 m. Calculate its speed. [2]",
          modelAnswer: "v = fλ = 25 × 0.60.\nv = 15 m/s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wavelength (λ)", meaning: "The distance between a point on one wave and the same point on the next (e.g. crest to crest)." },
        { term: "Frequency (f)", meaning: "The number of waves passing a point per second; unit hertz (Hz)." },
        { term: "Amplitude", meaning: "The greatest distance a point moves from its rest position: middle line to crest." },
        { term: "Wavefront", meaning: "A line joining points on a wave at the same stage, e.g. along a crest." },
      ],
      formulas: [{ tex: "v = f\\lambda", note: "Rearranged: f = v ÷ λ, λ = v ÷ f.", units: "m/s = Hz × m" }],
      points: [
        "Waves transfer energy without transferring matter.",
        "Shown by ropes, springs (slinky) and water waves in a ripple tank.",
        "For a fixed speed, a higher frequency means a shorter wavelength.",
      ],
      mistakes: [
        "Amplitude is not crest to trough; it is half of that.",
        "Convert kHz (× 10³) and MHz (× 10⁶) to Hz before using v = fλ.",
      ],
      examTips: [
        "\"Number of waves per second\" for frequency; \"distance between successive crests\" for wavelength.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-features.p-transfer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a wave transfer from one place to another?",
      "options": [
        {
          "text": "Matter, without transferring energy",
          "feedback": "Waves don't carry matter along."
        },
        {
          "text": "Air particles",
          "feedback": "The particles only vibrate about where they are."
        },
        {
          "text": "Both energy and matter",
          "feedback": "Only energy is transferred."
        },
        {
          "text": "Energy, without transferring matter",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wave-features.p-hz",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the unit of frequency?",
      "options": [
        {
          "text": "Second (s)",
          "feedback": "Frequency is waves per second, in Hz."
        },
        {
          "text": "Metre per second (m/s)",
          "feedback": "That's the unit of wave speed."
        },
        {
          "text": "Metre (m)",
          "feedback": "That's the unit of wavelength."
        },
        {
          "text": "Hertz (Hz)",
          "correct": true,
          "feedback": "Yes. 1 Hz = 1 wave per second."
        }
      ]
    },
    {
      "id": "wave-features.p-crest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the name for the highest point of a wave?",
      "options": [
        {
          "text": "The amplitude",
          "feedback": "Amplitude is a distance, not a point."
        },
        {
          "text": "A trough",
          "feedback": "That's the lowest point."
        },
        {
          "text": "A wavefront",
          "feedback": "A wavefront is a line joining points at the same stage, e.g. along a crest."
        },
        {
          "text": "A crest",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wave-features.p-amp-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the amplitude of a wave?",
      "options": [
        {
          "text": "The number of waves per second",
          "feedback": "That's the frequency."
        },
        {
          "text": "The greatest distance a point moves from its rest position",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The distance from a crest to a trough",
          "feedback": "That's twice the amplitude."
        },
        {
          "text": "The distance from a crest to the next crest",
          "feedback": "That's the wavelength."
        }
      ]
    },
    {
      "id": "wave-features.p-lambda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the distance between two neighbouring crests called?",
      "options": [
        {
          "text": "The amplitude",
          "feedback": "Amplitude is measured from the middle line to a crest."
        },
        {
          "text": "The wavelength",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The wave speed",
          "feedback": "Speed is distance per second."
        },
        {
          "text": "The frequency",
          "feedback": "Frequency is waves per second."
        }
      ]
    },
    {
      "id": "wave-features.p-calc-v",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed?",
      "options": [
        {
          "text": "7 m/s",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "0.4 m/s",
          "feedback": "v = fλ, not λ ÷ f."
        },
        {
          "text": "2.5 m/s",
          "feedback": "Multiply f and λ; don't divide."
        },
        {
          "text": "10 m/s",
          "correct": true,
          "feedback": "Yes. v = fλ = 5 × 2."
        }
      ]
    },
    {
      "id": "wave-features.p-def-frequency",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the frequency of a wave.",
      "modelAnswer": "The number of waves passing a point per second.",
      "form": "definition"
    },
    {
      "id": "wave-features.p-short-leaf",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A leaf floats on a pond. Ripples pass under it. Describe the motion of the leaf and state what this shows about waves.",
      "modelAnswer": "The leaf bobs up and down, staying in about the same place.\nThis shows that waves transfer energy without transferring matter.",
      "form": "short"
    },
    {
      "id": "wave-features.p-calc-speed",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Waves on a pond have a frequency of 4.0 Hz and a wavelength of 0.50 m. Calculate their speed.",
      "modelAnswer": "v = fλ = 4.0 × 0.50.\nv = 2.0 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wave speed",
            "value": 2.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Uses v = fλ: 4.0 × 0.50",
            "eq": "wave",
            "sub": "4*0.5"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-wavelength",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A sound wave has a frequency of 170 Hz. The speed of sound is 340 m/s. Calculate the wavelength.",
      "modelAnswer": "λ = v ÷ f = 340 ÷ 170.\nλ = 2.0 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 2.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 340 ÷ 170",
            "eq": "wave",
            "sub": "340/170"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-frequency",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A wave on a rope travels at 1.5 m/s and has a wavelength of 0.30 m. Calculate its frequency.",
      "modelAnswer": "f = v ÷ λ = 1.5 ÷ 0.30.\nf = 5.0 Hz.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Frequency",
            "value": 5.0,
            "unit": "Hz"
          }
        ],
        "method": [
          {
            "text": "Uses f = v ÷ λ: 1.5 ÷ 0.30",
            "eq": "wave",
            "sub": "1.5/0.3"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-desc-rope",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a long rope can be used to show a transverse wave, and what it shows about wave motion.",
      "modelAnswer": "Tie one end of the rope to a fixed point and move the other end up and down.\nA wave (humps) travels along the rope while each part of the rope moves only up and down.\nSo the wave transfers energy along the rope without the rope itself moving along.",
      "form": "descriptive"
    },
    {
      "id": "wave-features.p-x-count",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student counts 30 ripples passing a post in the time shown on the stopwatch. Calculate the frequency of the ripples.",
      "answer": 2.5,
      "tolerance": 0.05,
      "explanation": "The stopwatch shows 12.0 s. f = 30 ÷ 12.0 = 2.5 Hz.",
      "form": "practical",
      "unit": "Hz",
      "units": [
        "hz",
        "/s"
      ],
      "figure": {
        "alt": "A digital stopwatch display reading 00:12.00 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "00:12.00",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "wave-features.p-x-ruler",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A photograph of ripples is placed against a ruler. The shaded strip covers exactly five wavelengths. Calculate one wavelength.",
      "answer": 1.6,
      "tolerance": 0.05,
      "explanation": "The strip runs from 1.0 cm to 9.0 cm: 8.0 cm for five wavelengths, so λ = 8.0 ÷ 5 = 1.6 cm.",
      "form": "practical",
      "unit": "cm",
      "figure": {
        "alt": "A strip of five wavelengths lies along a ruler marked in centimetres and millimetres, from 0 cm to 10 cm. The left end of the strip of five wavelengths is at the 1 cm mark and the right end is at the 9 cm mark.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 104,
            "items": [
              {
                "poly": [
                  [
                    12,
                    46
                  ],
                  [
                    288,
                    46
                  ],
                  [
                    288,
                    84
                  ],
                  [
                    12,
                    84
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  20.0,
                  46,
                  20.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  20.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  22.6,
                  46,
                  22.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  25.2,
                  46,
                  25.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  27.8,
                  46,
                  27.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  30.4,
                  46,
                  30.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  33.0,
                  46,
                  33.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  35.6,
                  46,
                  35.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  38.2,
                  46,
                  38.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  40.8,
                  46,
                  40.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  43.400000000000006,
                  46,
                  43.400000000000006,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  46.0,
                  46,
                  46.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "1",
                "at": [
                  46.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  48.6,
                  46,
                  48.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  51.2,
                  46,
                  51.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  53.800000000000004,
                  46,
                  53.800000000000004,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  56.4,
                  46,
                  56.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  59.0,
                  46,
                  59.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  61.6,
                  46,
                  61.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  64.19999999999999,
                  46,
                  64.19999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  66.80000000000001,
                  46,
                  66.80000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  69.4,
                  46,
                  69.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  72.0,
                  46,
                  72.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "2",
                "at": [
                  72.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  74.6,
                  46,
                  74.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  77.2,
                  46,
                  77.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  79.8,
                  46,
                  79.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  82.4,
                  46,
                  82.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  85.0,
                  46,
                  85.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  87.60000000000001,
                  46,
                  87.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  90.2,
                  46,
                  90.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  92.8,
                  46,
                  92.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  95.39999999999999,
                  46,
                  95.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  98.0,
                  46,
                  98.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "3",
                "at": [
                  98.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  100.60000000000001,
                  46,
                  100.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  103.2,
                  46,
                  103.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  105.8,
                  46,
                  105.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  108.39999999999999,
                  46,
                  108.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  111.0,
                  46,
                  111.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  113.60000000000001,
                  46,
                  113.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  116.2,
                  46,
                  116.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  118.8,
                  46,
                  118.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  121.39999999999999,
                  46,
                  121.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  124.0,
                  46,
                  124.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "4",
                "at": [
                  124.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  126.6,
                  46,
                  126.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  129.2,
                  46,
                  129.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  131.8,
                  46,
                  131.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  134.4,
                  46,
                  134.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  137.0,
                  46,
                  137.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  139.6,
                  46,
                  139.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  142.2,
                  46,
                  142.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  144.8,
                  46,
                  144.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  147.4,
                  46,
                  147.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  150.0,
                  46,
                  150.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  150.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  152.6,
                  46,
                  152.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  155.20000000000002,
                  46,
                  155.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  157.79999999999998,
                  46,
                  157.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  160.4,
                  46,
                  160.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  163.0,
                  46,
                  163.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  165.6,
                  46,
                  165.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  168.20000000000002,
                  46,
                  168.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  170.79999999999998,
                  46,
                  170.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  173.4,
                  46,
                  173.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  176.0,
                  46,
                  176.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "6",
                "at": [
                  176.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  178.6,
                  46,
                  178.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  181.20000000000002,
                  46,
                  181.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  183.79999999999998,
                  46,
                  183.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  186.4,
                  46,
                  186.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  189.0,
                  46,
                  189.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  191.6,
                  46,
                  191.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  194.20000000000002,
                  46,
                  194.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  196.79999999999998,
                  46,
                  196.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  199.4,
                  46,
                  199.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  202.0,
                  46,
                  202.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "7",
                "at": [
                  202.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  204.6,
                  46,
                  204.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  207.20000000000002,
                  46,
                  207.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  209.79999999999998,
                  46,
                  209.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  212.4,
                  46,
                  212.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  215.0,
                  46,
                  215.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  217.6,
                  46,
                  217.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  220.20000000000002,
                  46,
                  220.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  222.79999999999998,
                  46,
                  222.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  225.4,
                  46,
                  225.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  228.0,
                  46,
                  228.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "8",
                "at": [
                  228.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  230.6,
                  46,
                  230.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  233.2,
                  46,
                  233.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  235.8,
                  46,
                  235.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  238.4,
                  46,
                  238.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  241.0,
                  46,
                  241.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  243.6,
                  46,
                  243.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  246.2,
                  46,
                  246.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  248.8,
                  46,
                  248.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  251.4,
                  46,
                  251.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  254.0,
                  46,
                  254.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "9",
                "at": [
                  254.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  256.6,
                  46,
                  256.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  259.2,
                  46,
                  259.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  261.8,
                  46,
                  261.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  264.4,
                  46,
                  264.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  267.0,
                  46,
                  267.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  269.6,
                  46,
                  269.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  272.2,
                  46,
                  272.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  274.8,
                  46,
                  274.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  277.40000000000003,
                  46,
                  277.40000000000003,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  280.0,
                  46,
                  280.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "10",
                "at": [
                  280.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    46.0,
                    26
                  ],
                  [
                    254.0,
                    26
                  ],
                  [
                    254.0,
                    44
                  ],
                  [
                    46.0,
                    44
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  46.0,
                  18,
                  46.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  254.0,
                  18,
                  254.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "cm",
                "at": [
                  284,
                  98
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "wave-features.p-x-several",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "To measure the wavelength of ripples accurately from a photograph, what should a student do?",
      "options": [
        {
          "text": "Measure the height of a crest",
          "feedback": "That's related to the amplitude."
        },
        {
          "text": "Measure from a crest to the next trough",
          "feedback": "That's half a wavelength."
        },
        {
          "text": "Measure the distance across several wavelengths and divide by the number of wavelengths",
          "correct": true,
          "feedback": "Yes. This reduces the effect of the uncertainty in each reading."
        },
        {
          "text": "Measure one wavelength only",
          "feedback": "One small distance has a large percentage uncertainty."
        }
      ],
      "form": "practical"
    },
    {
      "id": "wave-features.p-prac-freq",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how to measure the frequency of the water waves in a ripple tank.",
      "modelAnswer": "Count the number of waves passing a fixed point (e.g. a mark on the screen) in a measured time, e.g. 10 s, using a stopwatch.\nFrequency = number of waves ÷ time.",
      "form": "practical"
    },
    {
      "id": "wave-features.p-d-lambda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows a wave. What is its wavelength?",
      "options": [
        {
          "text": "6.0 m",
          "feedback": "That's the length of the graph: three wavelengths."
        },
        {
          "text": "3 cm",
          "feedback": "That's the amplitude."
        },
        {
          "text": "1.0 m",
          "feedback": "That's crest to trough: half a wavelength."
        },
        {
          "text": "2.0 m",
          "correct": true,
          "feedback": "Yes. Crest to crest: from 0.5 m to 2.5 m."
        }
      ],
      "figure": {
        "alt": "Displacement against distance for a wave: crests at 0.5 m, 2.5 m and 4.5 m, troughs at 1.5 m, 3.5 m and 5.5 m; the displacement goes from +3 cm to −3 cm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / m",
              "max": 6,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "displacement / cm",
              "max": 4.199999999999999,
              "ticks": [
                -3,
                0,
                3
              ],
              "min": -4.199999999999999
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.125,
                    1.148
                  ],
                  [
                    0.25,
                    2.121
                  ],
                  [
                    0.375,
                    2.772
                  ],
                  [
                    0.5,
                    3.0
                  ],
                  [
                    0.625,
                    2.772
                  ],
                  [
                    0.75,
                    2.121
                  ],
                  [
                    0.875,
                    1.148
                  ],
                  [
                    1.0,
                    0.0
                  ],
                  [
                    1.125,
                    -1.148
                  ],
                  [
                    1.25,
                    -2.121
                  ],
                  [
                    1.375,
                    -2.772
                  ],
                  [
                    1.5,
                    -3.0
                  ],
                  [
                    1.625,
                    -2.772
                  ],
                  [
                    1.75,
                    -2.121
                  ],
                  [
                    1.875,
                    -1.148
                  ],
                  [
                    2.0,
                    -0.0
                  ],
                  [
                    2.125,
                    1.148
                  ],
                  [
                    2.25,
                    2.121
                  ],
                  [
                    2.375,
                    2.772
                  ],
                  [
                    2.5,
                    3.0
                  ],
                  [
                    2.625,
                    2.772
                  ],
                  [
                    2.75,
                    2.121
                  ],
                  [
                    2.875,
                    1.148
                  ],
                  [
                    3.0,
                    0.0
                  ],
                  [
                    3.125,
                    -1.148
                  ],
                  [
                    3.25,
                    -2.121
                  ],
                  [
                    3.375,
                    -2.772
                  ],
                  [
                    3.5,
                    -3.0
                  ],
                  [
                    3.625,
                    -2.772
                  ],
                  [
                    3.75,
                    -2.121
                  ],
                  [
                    3.875,
                    -1.148
                  ],
                  [
                    4.0,
                    -0.0
                  ],
                  [
                    4.125,
                    1.148
                  ],
                  [
                    4.25,
                    2.121
                  ],
                  [
                    4.375,
                    2.772
                  ],
                  [
                    4.5,
                    3.0
                  ],
                  [
                    4.625,
                    2.772
                  ],
                  [
                    4.75,
                    2.121
                  ],
                  [
                    4.875,
                    1.148
                  ],
                  [
                    5.0,
                    0.0
                  ],
                  [
                    5.125,
                    -1.148
                  ],
                  [
                    5.25,
                    -2.121
                  ],
                  [
                    5.375,
                    -2.772
                  ],
                  [
                    5.5,
                    -3.0
                  ],
                  [
                    5.625,
                    -2.772
                  ],
                  [
                    5.75,
                    -2.121
                  ],
                  [
                    5.875,
                    -1.148
                  ],
                  [
                    6.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-d-amp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows a wave. What is its amplitude?",
      "options": [
        {
          "text": "2.0 m",
          "feedback": "That's the wavelength."
        },
        {
          "text": "3 cm",
          "correct": true,
          "feedback": "Yes. From the middle line to a crest."
        },
        {
          "text": "6 cm",
          "feedback": "That's crest to trough: twice the amplitude."
        },
        {
          "text": "1.5 cm",
          "feedback": "The crests reach 3 cm."
        }
      ],
      "figure": {
        "alt": "Displacement against distance for a wave: crests at 0.5 m, 2.5 m and 4.5 m, troughs at 1.5 m, 3.5 m and 5.5 m; the displacement goes from +3 cm to −3 cm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / m",
              "max": 6,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "displacement / cm",
              "max": 4.199999999999999,
              "ticks": [
                -3,
                0,
                3
              ],
              "min": -4.199999999999999
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.125,
                    1.148
                  ],
                  [
                    0.25,
                    2.121
                  ],
                  [
                    0.375,
                    2.772
                  ],
                  [
                    0.5,
                    3.0
                  ],
                  [
                    0.625,
                    2.772
                  ],
                  [
                    0.75,
                    2.121
                  ],
                  [
                    0.875,
                    1.148
                  ],
                  [
                    1.0,
                    0.0
                  ],
                  [
                    1.125,
                    -1.148
                  ],
                  [
                    1.25,
                    -2.121
                  ],
                  [
                    1.375,
                    -2.772
                  ],
                  [
                    1.5,
                    -3.0
                  ],
                  [
                    1.625,
                    -2.772
                  ],
                  [
                    1.75,
                    -2.121
                  ],
                  [
                    1.875,
                    -1.148
                  ],
                  [
                    2.0,
                    -0.0
                  ],
                  [
                    2.125,
                    1.148
                  ],
                  [
                    2.25,
                    2.121
                  ],
                  [
                    2.375,
                    2.772
                  ],
                  [
                    2.5,
                    3.0
                  ],
                  [
                    2.625,
                    2.772
                  ],
                  [
                    2.75,
                    2.121
                  ],
                  [
                    2.875,
                    1.148
                  ],
                  [
                    3.0,
                    0.0
                  ],
                  [
                    3.125,
                    -1.148
                  ],
                  [
                    3.25,
                    -2.121
                  ],
                  [
                    3.375,
                    -2.772
                  ],
                  [
                    3.5,
                    -3.0
                  ],
                  [
                    3.625,
                    -2.772
                  ],
                  [
                    3.75,
                    -2.121
                  ],
                  [
                    3.875,
                    -1.148
                  ],
                  [
                    4.0,
                    -0.0
                  ],
                  [
                    4.125,
                    1.148
                  ],
                  [
                    4.25,
                    2.121
                  ],
                  [
                    4.375,
                    2.772
                  ],
                  [
                    4.5,
                    3.0
                  ],
                  [
                    4.625,
                    2.772
                  ],
                  [
                    4.75,
                    2.121
                  ],
                  [
                    4.875,
                    1.148
                  ],
                  [
                    5.0,
                    0.0
                  ],
                  [
                    5.125,
                    -1.148
                  ],
                  [
                    5.25,
                    -2.121
                  ],
                  [
                    5.375,
                    -2.772
                  ],
                  [
                    5.5,
                    -3.0
                  ],
                  [
                    5.625,
                    -2.772
                  ],
                  [
                    5.75,
                    -2.121
                  ],
                  [
                    5.875,
                    -1.148
                  ],
                  [
                    6.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-st-harbour",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A fisherman watches waves passing the end of a jetty. Three crests pass the jetty every second. The distance between neighbouring crests is 2.0 m.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-features.p-st-harbour-1",
          "question": "State the frequency of the waves.",
          "modelAnswer": "3.0 Hz.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-harbour-2",
          "question": "State the wavelength of the waves.",
          "modelAnswer": "2.0 m.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-harbour-3",
          "question": "Calculate the speed of the waves.",
          "modelAnswer": "v = fλ = 3.0 × 2.0.\nv = 6.0 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wave speed",
                "value": 6.0,
                "unit": "m/s",
                "ecf": "p1 * p2"
              }
            ],
            "method": [
              {
                "text": "Uses v = fλ: 3.0 × 2.0",
                "eq": "wave",
                "sub": "3*2"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "wave-features.p-st-harbour-4",
          "question": "A buoy floats on the water. What happens to it as the waves pass?",
          "options": [
            {
              "text": "It stays completely still",
              "feedback": "It bobs up and down."
            },
            {
              "text": "It is carried to the shore",
              "feedback": "The water and buoy only vibrate about a position."
            },
            {
              "text": "It moves out to sea",
              "feedback": "It stays in about the same place."
            },
            {
              "text": "It moves up and down in about the same place",
              "correct": true,
              "feedback": "Yes. Waves transfer energy, not matter."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "wave-features.p-v-stays",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student shakes the end of a rope faster, doubling the frequency. The speed of the waves on the rope stays the same. What happens to the wavelength?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "λ must change if f changes and v doesn't."
        },
        {
          "text": "It becomes four times as long",
          "feedback": "λ halves."
        },
        {
          "text": "It halves",
          "correct": true,
          "feedback": "Yes. λ = v ÷ f."
        },
        {
          "text": "It doubles",
          "feedback": "With v fixed, a higher f means a shorter λ."
        }
      ]
    },
    {
      "id": "wave-features.p-radio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A radio wave has a frequency of 3.0 × 10⁶ Hz and travels at 3.0 × 10⁸ m/s. What is its wavelength?",
      "options": [
        {
          "text": "9.0 × 10¹⁴ m",
          "feedback": "That's v × f."
        },
        {
          "text": "0.01 m",
          "feedback": "That's f ÷ v; use v ÷ f."
        },
        {
          "text": "100 m",
          "correct": true,
          "feedback": "Yes. λ = v ÷ f = 3.0 × 10⁸ ÷ 3.0 × 10⁶."
        },
        {
          "text": "1.0 m",
          "feedback": "Check the powers of ten: 10⁸ ÷ 10⁶ = 100."
        }
      ]
    },
    {
      "id": "wave-features.p-khz",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A sound has a frequency of 2.0 kHz and a wavelength of 0.17 m. What is its speed?",
      "options": [
        {
          "text": "0.34 m/s",
          "feedback": "Convert 2.0 kHz to 2000 Hz."
        },
        {
          "text": "12 000 m/s",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "170 m/s",
          "feedback": "2000 × 0.17 = 340."
        },
        {
          "text": "340 m/s",
          "correct": true,
          "feedback": "Yes. 2000 × 0.17."
        }
      ]
    },
    {
      "id": "wave-features.p-wavefront",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a wavefront?",
      "options": [
        {
          "text": "The front edge of the water in a tank",
          "feedback": "A wavefront is drawn along a crest."
        },
        {
          "text": "A line joining points on a wave that are at the same stage, such as a crest",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The direction a wave travels",
          "feedback": "The direction of travel is at right angles to the wavefronts."
        },
        {
          "text": "The first wave made by a source",
          "feedback": "Every crest gives a wavefront."
        }
      ]
    },
    {
      "id": "wave-features.p-freq-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A wave has a frequency of 50 Hz. What does this mean?",
      "options": [
        {
          "text": "The wave travels 50 m every second",
          "feedback": "That would be a speed of 50 m/s."
        },
        {
          "text": "Each wave is 50 m long",
          "feedback": "That would be the wavelength."
        },
        {
          "text": "The wave lasts 50 seconds",
          "feedback": "Hz means waves per second."
        },
        {
          "text": "50 waves pass a point every second",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wave-features.p-def-wavelength",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Define the wavelength of a wave.",
      "modelAnswer": "The distance between a point on one wave and the same point on the next wave (e.g. crest to crest).",
      "form": "definition"
    },
    {
      "id": "wave-features.p-short-amp",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student says the amplitude of a wave is the distance from a crest to a trough. Explain why this is wrong and state the correct meaning.",
      "modelAnswer": "The crest-to-trough distance is twice the amplitude.\nThe amplitude is the greatest distance from the rest (middle) position to a crest (or trough).",
      "form": "short"
    },
    {
      "id": "wave-features.p-calc-ripple",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A dipper in a ripple tank vibrates 12 times per second. The ripples travel at 0.18 m/s. Calculate their wavelength.",
      "modelAnswer": "λ = v ÷ f = 0.18 ÷ 12.\nλ = 0.015 m (1.5 cm).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 0.015,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 0.18 ÷ 12",
            "eq": "wave",
            "sub": "0.18/12"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-radio",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A radio station transmits on 96 MHz. Radio waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.",
      "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ (96 × 10⁶).\nλ = 3.1 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 3.125,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f with f = 96 × 10⁶ Hz",
            "eq": "wave",
            "sub": [
              "3e8/96e6",
              "3e8/(96e6)",
              "3e8/9.6e7",
              "300000000/96000000"
            ]
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-time",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Waves on the sea have a wavelength of 15 m and a speed of 6.0 m/s. Calculate the frequency and the time between one crest and the next arriving at a pier.",
      "modelAnswer": "f = v ÷ λ = 6.0 ÷ 15 = 0.40 Hz.\nTime for one wave = 1 ÷ f = 2.5 s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Frequency",
            "value": 0.4,
            "unit": "Hz"
          },
          {
            "label": "Time between crests",
            "value": 2.5,
            "unit": "s",
            "ecf": "1 / a1"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-desc-features",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe what is meant by the amplitude, the wavelength and the frequency of a water wave.",
      "modelAnswer": "Amplitude: the greatest height of a crest above the undisturbed (rest) level.\nWavelength: the distance between neighbouring crests.\nFrequency: the number of waves passing a point each second.",
      "form": "descriptive"
    },
    {
      "id": "wave-features.p-x-plot-lambda",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "In a ripple tank, a student changes the frequency f of the dipper and measures the wavelength λ. Plot λ against 1/f, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.083,
          2.1
        ],
        [
          0.1,
          2.3
        ],
        [
          0.125,
          3.1
        ],
        [
          0.167,
          3.9
        ],
        [
          0.2,
          4.9
        ],
        [
          0.25,
          6.0
        ]
      ],
      "x": {
        "label": "1/f / s",
        "max": 0.25,
        "step": 0.05
      },
      "y": {
        "label": "wavelength / cm",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the speed of the waves (cm/s)",
      "explanation": "λ = v × (1/f), so the gradient is the wave speed: about 23.9 cm/s. The line goes through the origin, because λ is proportional to 1/f at a fixed speed.",
      "form": "practical",
      "table": [
        [
          "0.083",
          "2.1"
        ],
        [
          "0.100",
          "2.3"
        ],
        [
          "0.125",
          "3.1"
        ],
        [
          "0.167",
          "3.9"
        ],
        [
          "0.200",
          "4.9"
        ],
        [
          "0.250",
          "6.0"
        ]
      ],
      "gradientUnit": "cm/s"
    },
    {
      "id": "wave-features.p-x-time10",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A student times 10 complete waves passing a mark in a ripple tank, as shown on the stopwatch. Calculate the frequency to 2 significant figures.",
      "answer": 1.6,
      "tolerance": 0.05,
      "explanation": "Time for 10 waves = 6.2 s. f = 10 ÷ 6.2 = 1.6 Hz.",
      "form": "practical",
      "unit": "Hz",
      "units": [
        "hz",
        "/s"
      ],
      "sigFigs": [
        2,
        2
      ],
      "figure": {
        "alt": "A digital stopwatch display reading 00:06.20 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "00:06.20",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "wave-features.p-d-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The graph shows how the displacement of one point on a wave changes with time. What is the frequency of the wave?",
      "options": [
        {
          "text": "4.0 Hz",
          "correct": true,
          "feedback": "Yes. One vibration takes 0.25 s, so f = 1 ÷ 0.25."
        },
        {
          "text": "0.25 Hz",
          "feedback": "0.25 s is the time for one wave; f = 1 ÷ 0.25."
        },
        {
          "text": "2.0 Hz",
          "feedback": "Read one complete cycle: 0.25 s."
        },
        {
          "text": "2 cm",
          "feedback": "That's the amplitude."
        }
      ],
      "figure": {
        "alt": "Displacement against time for one point on a wave: one complete vibration every 0.25 s; the displacement goes from +2 cm to −2 cm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 1.0,
              "ticks": [
                0,
                0.25,
                0.5,
                0.75,
                1.0
              ]
            },
            "y": {
              "label": "displacement / cm",
              "max": 2.8,
              "ticks": [
                -2,
                0,
                2
              ],
              "min": -2.8
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.016,
                    0.765
                  ],
                  [
                    0.031,
                    1.414
                  ],
                  [
                    0.047,
                    1.848
                  ],
                  [
                    0.062,
                    2.0
                  ],
                  [
                    0.078,
                    1.848
                  ],
                  [
                    0.094,
                    1.414
                  ],
                  [
                    0.109,
                    0.765
                  ],
                  [
                    0.125,
                    0.0
                  ],
                  [
                    0.141,
                    -0.765
                  ],
                  [
                    0.156,
                    -1.414
                  ],
                  [
                    0.172,
                    -1.848
                  ],
                  [
                    0.188,
                    -2.0
                  ],
                  [
                    0.203,
                    -1.848
                  ],
                  [
                    0.21899999999999997,
                    -1.414
                  ],
                  [
                    0.23399999999999999,
                    -0.765
                  ],
                  [
                    0.25,
                    -0.0
                  ],
                  [
                    0.266,
                    0.765
                  ],
                  [
                    0.281,
                    1.414
                  ],
                  [
                    0.297,
                    1.848
                  ],
                  [
                    0.312,
                    2.0
                  ],
                  [
                    0.32799999999999996,
                    1.848
                  ],
                  [
                    0.344,
                    1.414
                  ],
                  [
                    0.359,
                    0.765
                  ],
                  [
                    0.375,
                    0.0
                  ],
                  [
                    0.391,
                    -0.765
                  ],
                  [
                    0.406,
                    -1.414
                  ],
                  [
                    0.42200000000000004,
                    -1.848
                  ],
                  [
                    0.43799999999999994,
                    -2.0
                  ],
                  [
                    0.45299999999999996,
                    -1.848
                  ],
                  [
                    0.469,
                    -1.414
                  ],
                  [
                    0.484,
                    -0.765
                  ],
                  [
                    0.5,
                    -0.0
                  ],
                  [
                    0.516,
                    0.765
                  ],
                  [
                    0.531,
                    1.414
                  ],
                  [
                    0.547,
                    1.848
                  ],
                  [
                    0.562,
                    2.0
                  ],
                  [
                    0.578,
                    1.848
                  ],
                  [
                    0.594,
                    1.414
                  ],
                  [
                    0.609,
                    0.765
                  ],
                  [
                    0.625,
                    0.0
                  ],
                  [
                    0.6409999999999999,
                    -0.765
                  ],
                  [
                    0.6559999999999999,
                    -1.414
                  ],
                  [
                    0.672,
                    -1.848
                  ],
                  [
                    0.688,
                    -2.0
                  ],
                  [
                    0.703,
                    -1.848
                  ],
                  [
                    0.7190000000000001,
                    -1.414
                  ],
                  [
                    0.7340000000000001,
                    -0.765
                  ],
                  [
                    0.75,
                    -0.0
                  ],
                  [
                    0.7659999999999999,
                    0.765
                  ],
                  [
                    0.7809999999999999,
                    1.414
                  ],
                  [
                    0.797,
                    1.848
                  ],
                  [
                    0.812,
                    2.0
                  ],
                  [
                    0.828,
                    1.848
                  ],
                  [
                    0.8440000000000001,
                    1.414
                  ],
                  [
                    0.8590000000000001,
                    0.765
                  ],
                  [
                    0.875,
                    0.0
                  ],
                  [
                    0.8909999999999999,
                    -0.765
                  ],
                  [
                    0.9059999999999999,
                    -1.414
                  ],
                  [
                    0.922,
                    -1.848
                  ],
                  [
                    0.938,
                    -2.0
                  ],
                  [
                    0.953,
                    -1.848
                  ],
                  [
                    0.9690000000000001,
                    -1.414
                  ],
                  [
                    0.9840000000000001,
                    -0.765
                  ],
                  [
                    1.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-d-lambda2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The graph shows a wave at one moment. What is its wavelength?",
      "options": [
        {
          "text": "40 cm",
          "correct": true,
          "feedback": "Yes. One complete wave repeats every 40 cm."
        },
        {
          "text": "120 cm",
          "feedback": "That's three wavelengths."
        },
        {
          "text": "5 mm",
          "feedback": "That's the amplitude."
        },
        {
          "text": "20 cm",
          "feedback": "That's half a wave."
        }
      ],
      "figure": {
        "alt": "Displacement against distance for a wave: one full wave every 40 cm; the displacement goes from +5 mm to −5 mm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / cm",
              "max": 120,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100,
                120
              ]
            },
            "y": {
              "label": "displacement / mm",
              "max": 7.0,
              "ticks": [
                -5,
                0,
                5
              ],
              "min": -7.0
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    2.5,
                    1.913
                  ],
                  [
                    5.0,
                    3.536
                  ],
                  [
                    7.5,
                    4.619
                  ],
                  [
                    10.0,
                    5.0
                  ],
                  [
                    12.5,
                    4.619
                  ],
                  [
                    15.0,
                    3.536
                  ],
                  [
                    17.5,
                    1.913
                  ],
                  [
                    20.0,
                    0.0
                  ],
                  [
                    22.5,
                    -1.913
                  ],
                  [
                    25.0,
                    -3.536
                  ],
                  [
                    27.5,
                    -4.619
                  ],
                  [
                    30.0,
                    -5.0
                  ],
                  [
                    32.5,
                    -4.619
                  ],
                  [
                    35.0,
                    -3.536
                  ],
                  [
                    37.5,
                    -1.913
                  ],
                  [
                    40.0,
                    -0.0
                  ],
                  [
                    42.5,
                    1.913
                  ],
                  [
                    45.0,
                    3.536
                  ],
                  [
                    47.5,
                    4.619
                  ],
                  [
                    50.0,
                    5.0
                  ],
                  [
                    52.5,
                    4.619
                  ],
                  [
                    55.0,
                    3.536
                  ],
                  [
                    57.5,
                    1.913
                  ],
                  [
                    60.0,
                    0.0
                  ],
                  [
                    62.5,
                    -1.913
                  ],
                  [
                    65.0,
                    -3.536
                  ],
                  [
                    67.5,
                    -4.619
                  ],
                  [
                    70.0,
                    -5.0
                  ],
                  [
                    72.5,
                    -4.619
                  ],
                  [
                    75.0,
                    -3.536
                  ],
                  [
                    77.5,
                    -1.913
                  ],
                  [
                    80.0,
                    -0.0
                  ],
                  [
                    82.5,
                    1.913
                  ],
                  [
                    85.0,
                    3.536
                  ],
                  [
                    87.5,
                    4.619
                  ],
                  [
                    90.0,
                    5.0
                  ],
                  [
                    92.5,
                    4.619
                  ],
                  [
                    95.0,
                    3.536
                  ],
                  [
                    97.5,
                    1.913
                  ],
                  [
                    100.0,
                    0.0
                  ],
                  [
                    102.5,
                    -1.913
                  ],
                  [
                    105.0,
                    -3.536
                  ],
                  [
                    107.5,
                    -4.619
                  ],
                  [
                    110.0,
                    -5.0
                  ],
                  [
                    112.5,
                    -4.619
                  ],
                  [
                    115.0,
                    -3.536
                  ],
                  [
                    117.5,
                    -1.913
                  ],
                  [
                    120.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-st-tank-calc",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A dipper in a ripple tank vibrates at 8.0 Hz. A student measures the distance across 6 wavelengths as 9.0 cm.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-features.p-st-tank-calc-1",
          "question": "Calculate the wavelength in metres.",
          "modelAnswer": "λ = 9.0 ÷ 6 = 1.5 cm.\nλ = 0.015 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wavelength",
                "value": 0.015,
                "unit": "m",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Divides 9.0 cm by 6 wavelengths: 1.5 cm",
                "sub": "9/6",
                "value": 1.5
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-tank-calc-2",
          "question": "Calculate the speed of the ripples.",
          "modelAnswer": "v = fλ = 8.0 × 0.015.\nv = 0.12 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wave speed",
                "value": 0.12,
                "unit": "m/s",
                "ecf": "8 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses v = fλ: 8.0 × 0.015",
                "eq": "wave",
                "sub": "8*0.015"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-tank-calc-3",
          "question": "Explain why the student measured 6 wavelengths rather than one.",
          "modelAnswer": "To reduce the (percentage) uncertainty: one wavelength is too small to measure precisely.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "wave-features.p-graph-two",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Wave X has twice the frequency of wave Y. Both travel through the same medium at the same speed. Which statement is correct?",
      "options": [
        {
          "text": "X has twice the amplitude",
          "feedback": "Amplitude is independent of frequency."
        },
        {
          "text": "X travels twice as fast",
          "feedback": "The speed is the same."
        },
        {
          "text": "X has twice the wavelength of Y",
          "feedback": "Higher frequency at the same speed means shorter wavelength."
        },
        {
          "text": "X has half the wavelength of Y",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "wave-features.p-light-f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** green light has a wavelength of 5.0 × 10⁻⁷ m and travels at 3.0 × 10⁸ m/s. What is its frequency?",
      "options": [
        {
          "text": "6.0 × 10¹⁴ Hz",
          "correct": true,
          "feedback": "Yes. f = v ÷ λ."
        },
        {
          "text": "1.7 × 10⁻¹⁵ Hz",
          "feedback": "That's λ ÷ v."
        },
        {
          "text": "6.0 × 10¹ Hz",
          "feedback": "Check the powers: 10⁸ ÷ 10⁻⁷ = 10¹⁵."
        },
        {
          "text": "1.5 × 10² Hz",
          "feedback": "That's v × λ."
        }
      ],
      "extended": true
    },
    {
      "id": "wave-features.p-period",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A wave has a wavelength of 0.40 m. One crest takes 0.20 s to travel from one point to another 1.2 m away. What is its frequency?",
      "options": [
        {
          "text": "15 Hz",
          "correct": true,
          "feedback": "Yes. v = 1.2 ÷ 0.20 = 6.0 m/s; f = 6.0 ÷ 0.40."
        },
        {
          "text": "6.0 Hz",
          "feedback": "That's the speed in m/s."
        },
        {
          "text": "5.0 Hz",
          "feedback": "1 ÷ 0.20 isn't the frequency here: the crest travels 1.2 m."
        },
        {
          "text": "2.4 Hz",
          "feedback": "Find v first: 1.2 ÷ 0.20."
        }
      ]
    },
    {
      "id": "wave-features.p-amp-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which change to a water wave makes it carry more energy without changing its wavelength or speed?",
      "options": [
        {
          "text": "Shallower water",
          "feedback": "That changes the speed."
        },
        {
          "text": "A larger amplitude",
          "correct": true,
          "feedback": "Yes. The energy depends on the amplitude."
        },
        {
          "text": "A higher frequency",
          "feedback": "At the same speed, that would change the wavelength."
        },
        {
          "text": "A longer wavelength",
          "feedback": "That's the quantity to keep the same."
        }
      ]
    },
    {
      "id": "wave-features.p-wavefront-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Straight wavefronts are drawn on a diagram. In which direction are the waves travelling?",
      "options": [
        {
          "text": "At right angles to the wavefronts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any direction",
          "feedback": "Always at right angles to the wavefronts."
        },
        {
          "text": "Along the wavefronts",
          "feedback": "Wavefronts are at 90° to the direction of travel."
        },
        {
          "text": "At 45° to the wavefronts",
          "feedback": "At 90°."
        }
      ]
    },
    {
      "id": "wave-features.p-def-amplitude",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Define the amplitude of a wave.",
      "modelAnswer": "The greatest (maximum) distance a point moves from its rest (equilibrium) position.",
      "form": "definition"
    },
    {
      "id": "wave-features.p-short-freq-speed",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why increasing the frequency of a dipper in a ripple tank makes the wavelength of the ripples shorter.",
      "modelAnswer": "The speed of the ripples depends only on the water (its depth), so it stays the same.\nFrom v = fλ, if f increases with v constant, λ must decrease.",
      "form": "short"
    },
    {
      "id": "wave-features.p-calc-light",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** red light has a frequency of 4.3 × 10¹⁴ Hz. Its speed in air is 3.0 × 10⁸ m/s. Calculate its wavelength.",
      "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ 4.3 × 10¹⁴.\nλ = 7.0 × 10⁻⁷ m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 6.97674e-07,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 4.3 × 10¹⁴",
            "eq": "wave",
            "sub": "3e8/4.3e14"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-deep-shallow",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Ripples of frequency 10 Hz travel at 0.25 m/s in deep water. In shallow water their wavelength is 1.6 cm. Calculate the wavelength in the deep water, and the speed in the shallow water.",
      "modelAnswer": "Deep: λ = v ÷ f = 0.25 ÷ 10 = 0.025 m (2.5 cm).\nThe frequency stays 10 Hz in the shallow water.\nShallow: v = fλ = 10 × 0.016 = 0.16 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength in deep water",
            "value": 0.025,
            "unit": "m"
          },
          {
            "label": "Speed in shallow water",
            "value": 0.16,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Keeps f = 10 Hz in the shallow water: 10 × 0.016",
            "sub": [
              "10*0.016",
              "10*1.6"
            ]
          }
        ]
      }
    },
    {
      "id": "wave-features.p-calc-crests",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A boat is anchored at sea. 24 crests pass it in 1.0 minute. The crests are 12 m apart. Calculate the speed of the waves.",
      "modelAnswer": "f = 24 ÷ 60 = 0.40 Hz.\nv = fλ = 0.40 × 12.\nv = 4.8 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wave speed",
            "value": 4.8,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Frequency = 24 ÷ 60 = 0.40 Hz",
            "sub": "24/60",
            "value": 0.4
          },
          {
            "text": "Uses v = fλ: 0.40 × 12",
            "eq": "wave",
            "sub": "0.4*12"
          }
        ]
      }
    },
    {
      "id": "wave-features.p-desc-energy",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, using an example, what is meant by the statement \\\"waves transfer energy without transferring matter\\\".",
      "modelAnswer": "As a wave passes, each part of the medium only vibrates about its own rest position.\nFor example a cork on a pond bobs up and down but doesn't travel with the ripples.\nYet energy travels outwards from the source, e.g. the ripples can rock a boat at the edge of the pond.",
      "form": "descriptive"
    },
    {
      "id": "wave-features.p-x-plot-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student measures the wavelength λ of ripples for different frequencies f. Choose suitable scales, plot λ against 1/f, draw the line of best fit and find the gradient.",
      "points": [
        [
          0.05,
          1.4
        ],
        [
          0.067,
          1.9
        ],
        [
          0.083,
          2.2
        ],
        [
          0.1,
          2.8
        ],
        [
          0.125,
          3.4
        ],
        [
          0.143,
          4.0
        ]
      ],
      "x": {
        "label": "1/f / s",
        "max": 0.15,
        "step": 0.025
      },
      "y": {
        "label": "wavelength / cm",
        "max": 4,
        "step": 0.5
      },
      "gradientMeaning": "the speed of the ripples (cm/s)",
      "explanation": "The gradient, about 27.6 cm/s, is the wave speed, since λ = v × (1/f). Suitable scales use more than half the grid in each direction.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          0.01,
          0.025,
          0.05
        ],
        "y": [
          0.5,
          1,
          2
        ],
        "squares": [
          6,
          8
        ]
      },
      "table": [
        [
          "0.050",
          "1.4"
        ],
        [
          "0.067",
          "1.9"
        ],
        [
          "0.083",
          "2.2"
        ],
        [
          "0.100",
          "2.8"
        ],
        [
          "0.125",
          "3.4"
        ],
        [
          "0.143",
          "4.0"
        ]
      ],
      "gradientUnit": "cm/s"
    },
    {
      "id": "wave-features.p-x-avg",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "Three timings for 20 waves passing a mark are 8.1 s, 7.9 s and 8.3 s. Calculate the frequency of the waves to 2 significant figures.",
      "answer": 2.5,
      "tolerance": 0.05,
      "explanation": "Mean time = (8.1 + 7.9 + 8.3) ÷ 3 = 8.1 s. f = 20 ÷ 8.1 = 2.5 Hz.",
      "form": "practical",
      "unit": "Hz",
      "units": [
        "hz",
        "/s"
      ],
      "sigFigs": [
        2,
        2
      ]
    },
    {
      "id": "wave-features.p-d-two-graphs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The graph shows a wave at one moment. The wave travels at 0.60 m/s. What is its frequency?",
      "options": [
        {
          "text": "0.24 Hz",
          "feedback": "That's v × λ."
        },
        {
          "text": "1.5 Hz",
          "correct": true,
          "feedback": "Yes. λ = 40 cm = 0.40 m; f = 0.60 ÷ 0.40."
        },
        {
          "text": "0.015 Hz",
          "feedback": "Convert 40 cm to 0.40 m."
        },
        {
          "text": "3.0 Hz",
          "feedback": "Use the full wavelength, 40 cm, not 20 cm."
        }
      ],
      "figure": {
        "alt": "Displacement against distance for a wave: one full wave every 40 cm; the displacement goes from +5 mm to −5 mm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / cm",
              "max": 120,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100,
                120
              ]
            },
            "y": {
              "label": "displacement / mm",
              "max": 7.0,
              "ticks": [
                -5,
                0,
                5
              ],
              "min": -7.0
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    2.5,
                    1.913
                  ],
                  [
                    5.0,
                    3.536
                  ],
                  [
                    7.5,
                    4.619
                  ],
                  [
                    10.0,
                    5.0
                  ],
                  [
                    12.5,
                    4.619
                  ],
                  [
                    15.0,
                    3.536
                  ],
                  [
                    17.5,
                    1.913
                  ],
                  [
                    20.0,
                    0.0
                  ],
                  [
                    22.5,
                    -1.913
                  ],
                  [
                    25.0,
                    -3.536
                  ],
                  [
                    27.5,
                    -4.619
                  ],
                  [
                    30.0,
                    -5.0
                  ],
                  [
                    32.5,
                    -4.619
                  ],
                  [
                    35.0,
                    -3.536
                  ],
                  [
                    37.5,
                    -1.913
                  ],
                  [
                    40.0,
                    -0.0
                  ],
                  [
                    42.5,
                    1.913
                  ],
                  [
                    45.0,
                    3.536
                  ],
                  [
                    47.5,
                    4.619
                  ],
                  [
                    50.0,
                    5.0
                  ],
                  [
                    52.5,
                    4.619
                  ],
                  [
                    55.0,
                    3.536
                  ],
                  [
                    57.5,
                    1.913
                  ],
                  [
                    60.0,
                    0.0
                  ],
                  [
                    62.5,
                    -1.913
                  ],
                  [
                    65.0,
                    -3.536
                  ],
                  [
                    67.5,
                    -4.619
                  ],
                  [
                    70.0,
                    -5.0
                  ],
                  [
                    72.5,
                    -4.619
                  ],
                  [
                    75.0,
                    -3.536
                  ],
                  [
                    77.5,
                    -1.913
                  ],
                  [
                    80.0,
                    -0.0
                  ],
                  [
                    82.5,
                    1.913
                  ],
                  [
                    85.0,
                    3.536
                  ],
                  [
                    87.5,
                    4.619
                  ],
                  [
                    90.0,
                    5.0
                  ],
                  [
                    92.5,
                    4.619
                  ],
                  [
                    95.0,
                    3.536
                  ],
                  [
                    97.5,
                    1.913
                  ],
                  [
                    100.0,
                    0.0
                  ],
                  [
                    102.5,
                    -1.913
                  ],
                  [
                    105.0,
                    -3.536
                  ],
                  [
                    107.5,
                    -4.619
                  ],
                  [
                    110.0,
                    -5.0
                  ],
                  [
                    112.5,
                    -4.619
                  ],
                  [
                    115.0,
                    -3.536
                  ],
                  [
                    117.5,
                    -1.913
                  ],
                  [
                    120.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-d-speed-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The graph shows how the displacement of one point on a wave varies with time. The wavelength is 0.50 m. What is the wave speed?",
      "options": [
        {
          "text": "1.0 m/s",
          "feedback": "f = 1 ÷ 0.25 = 4.0 Hz."
        },
        {
          "text": "8.0 m/s",
          "feedback": "f is 4.0 Hz, not 16 Hz."
        },
        {
          "text": "0.125 m/s",
          "feedback": "That's 0.50 × 0.25; use f = 1 ÷ 0.25 first."
        },
        {
          "text": "2.0 m/s",
          "correct": true,
          "feedback": "Yes. f = 1 ÷ 0.25 = 4.0 Hz; v = 4.0 × 0.50."
        }
      ],
      "figure": {
        "alt": "Displacement against time for one point on a wave: one complete vibration every 0.25 s; the displacement goes from +2 cm to −2 cm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 1.0,
              "ticks": [
                0,
                0.25,
                0.5,
                0.75,
                1.0
              ]
            },
            "y": {
              "label": "displacement / cm",
              "max": 2.8,
              "ticks": [
                -2,
                0,
                2
              ],
              "min": -2.8
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.016,
                    0.765
                  ],
                  [
                    0.031,
                    1.414
                  ],
                  [
                    0.047,
                    1.848
                  ],
                  [
                    0.062,
                    2.0
                  ],
                  [
                    0.078,
                    1.848
                  ],
                  [
                    0.094,
                    1.414
                  ],
                  [
                    0.109,
                    0.765
                  ],
                  [
                    0.125,
                    0.0
                  ],
                  [
                    0.141,
                    -0.765
                  ],
                  [
                    0.156,
                    -1.414
                  ],
                  [
                    0.172,
                    -1.848
                  ],
                  [
                    0.188,
                    -2.0
                  ],
                  [
                    0.203,
                    -1.848
                  ],
                  [
                    0.21899999999999997,
                    -1.414
                  ],
                  [
                    0.23399999999999999,
                    -0.765
                  ],
                  [
                    0.25,
                    -0.0
                  ],
                  [
                    0.266,
                    0.765
                  ],
                  [
                    0.281,
                    1.414
                  ],
                  [
                    0.297,
                    1.848
                  ],
                  [
                    0.312,
                    2.0
                  ],
                  [
                    0.32799999999999996,
                    1.848
                  ],
                  [
                    0.344,
                    1.414
                  ],
                  [
                    0.359,
                    0.765
                  ],
                  [
                    0.375,
                    0.0
                  ],
                  [
                    0.391,
                    -0.765
                  ],
                  [
                    0.406,
                    -1.414
                  ],
                  [
                    0.42200000000000004,
                    -1.848
                  ],
                  [
                    0.43799999999999994,
                    -2.0
                  ],
                  [
                    0.45299999999999996,
                    -1.848
                  ],
                  [
                    0.469,
                    -1.414
                  ],
                  [
                    0.484,
                    -0.765
                  ],
                  [
                    0.5,
                    -0.0
                  ],
                  [
                    0.516,
                    0.765
                  ],
                  [
                    0.531,
                    1.414
                  ],
                  [
                    0.547,
                    1.848
                  ],
                  [
                    0.562,
                    2.0
                  ],
                  [
                    0.578,
                    1.848
                  ],
                  [
                    0.594,
                    1.414
                  ],
                  [
                    0.609,
                    0.765
                  ],
                  [
                    0.625,
                    0.0
                  ],
                  [
                    0.6409999999999999,
                    -0.765
                  ],
                  [
                    0.6559999999999999,
                    -1.414
                  ],
                  [
                    0.672,
                    -1.848
                  ],
                  [
                    0.688,
                    -2.0
                  ],
                  [
                    0.703,
                    -1.848
                  ],
                  [
                    0.7190000000000001,
                    -1.414
                  ],
                  [
                    0.7340000000000001,
                    -0.765
                  ],
                  [
                    0.75,
                    -0.0
                  ],
                  [
                    0.7659999999999999,
                    0.765
                  ],
                  [
                    0.7809999999999999,
                    1.414
                  ],
                  [
                    0.797,
                    1.848
                  ],
                  [
                    0.812,
                    2.0
                  ],
                  [
                    0.828,
                    1.848
                  ],
                  [
                    0.8440000000000001,
                    1.414
                  ],
                  [
                    0.8590000000000001,
                    0.765
                  ],
                  [
                    0.875,
                    0.0
                  ],
                  [
                    0.8909999999999999,
                    -0.765
                  ],
                  [
                    0.9059999999999999,
                    -1.414
                  ],
                  [
                    0.922,
                    -1.848
                  ],
                  [
                    0.938,
                    -2.0
                  ],
                  [
                    0.953,
                    -1.848
                  ],
                  [
                    0.9690000000000001,
                    -1.414
                  ],
                  [
                    0.9840000000000001,
                    -0.765
                  ],
                  [
                    1.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "wave-features.p-st-wave-graph",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "The graph shows the displacement of a water wave against distance at one moment. The wave travels at 0.80 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "wave-features.p-st-wave-graph-1",
          "question": "State the amplitude of the wave.",
          "modelAnswer": "3 cm.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-wave-graph-2",
          "question": "State the wavelength of the wave.",
          "modelAnswer": "2.0 m.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-wave-graph-3",
          "question": "Calculate the frequency of the wave.",
          "modelAnswer": "f = v ÷ λ = 0.80 ÷ 2.0.\nf = 0.40 Hz.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Frequency",
                "value": 0.4,
                "unit": "Hz",
                "ecf": "0.8 / p2"
              }
            ],
            "method": [
              {
                "text": "Uses f = v ÷ λ: 0.80 ÷ 2.0",
                "eq": "wave",
                "sub": "0.8/2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "wave-features.p-st-wave-graph-4",
          "question": "The wave moves into water where its speed is 0.60 m/s. Calculate its new wavelength.",
          "modelAnswer": "The frequency stays 0.40 Hz.\nλ = v ÷ f = 0.60 ÷ 0.40 = 1.5 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "New wavelength",
                "value": 1.5,
                "unit": "m",
                "ecf": "0.6 / p3"
              }
            ],
            "method": [
              {
                "text": "Keeps the same frequency: 0.60 ÷ 0.40",
                "sub": "0.6/0.4"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Displacement against distance for a wave: crests at 0.5 m, 2.5 m and 4.5 m, troughs at 1.5 m, 3.5 m and 5.5 m; the displacement goes from +3 cm to −3 cm.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / m",
              "max": 6,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ]
            },
            "y": {
              "label": "displacement / cm",
              "max": 4.199999999999999,
              "ticks": [
                -3,
                0,
                3
              ],
              "min": -4.199999999999999
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.125,
                    1.148
                  ],
                  [
                    0.25,
                    2.121
                  ],
                  [
                    0.375,
                    2.772
                  ],
                  [
                    0.5,
                    3.0
                  ],
                  [
                    0.625,
                    2.772
                  ],
                  [
                    0.75,
                    2.121
                  ],
                  [
                    0.875,
                    1.148
                  ],
                  [
                    1.0,
                    0.0
                  ],
                  [
                    1.125,
                    -1.148
                  ],
                  [
                    1.25,
                    -2.121
                  ],
                  [
                    1.375,
                    -2.772
                  ],
                  [
                    1.5,
                    -3.0
                  ],
                  [
                    1.625,
                    -2.772
                  ],
                  [
                    1.75,
                    -2.121
                  ],
                  [
                    1.875,
                    -1.148
                  ],
                  [
                    2.0,
                    -0.0
                  ],
                  [
                    2.125,
                    1.148
                  ],
                  [
                    2.25,
                    2.121
                  ],
                  [
                    2.375,
                    2.772
                  ],
                  [
                    2.5,
                    3.0
                  ],
                  [
                    2.625,
                    2.772
                  ],
                  [
                    2.75,
                    2.121
                  ],
                  [
                    2.875,
                    1.148
                  ],
                  [
                    3.0,
                    0.0
                  ],
                  [
                    3.125,
                    -1.148
                  ],
                  [
                    3.25,
                    -2.121
                  ],
                  [
                    3.375,
                    -2.772
                  ],
                  [
                    3.5,
                    -3.0
                  ],
                  [
                    3.625,
                    -2.772
                  ],
                  [
                    3.75,
                    -2.121
                  ],
                  [
                    3.875,
                    -1.148
                  ],
                  [
                    4.0,
                    -0.0
                  ],
                  [
                    4.125,
                    1.148
                  ],
                  [
                    4.25,
                    2.121
                  ],
                  [
                    4.375,
                    2.772
                  ],
                  [
                    4.5,
                    3.0
                  ],
                  [
                    4.625,
                    2.772
                  ],
                  [
                    4.75,
                    2.121
                  ],
                  [
                    4.875,
                    1.148
                  ],
                  [
                    5.0,
                    0.0
                  ],
                  [
                    5.125,
                    -1.148
                  ],
                  [
                    5.25,
                    -2.121
                  ],
                  [
                    5.375,
                    -2.772
                  ],
                  [
                    5.5,
                    -3.0
                  ],
                  [
                    5.625,
                    -2.772
                  ],
                  [
                    5.75,
                    -2.121
                  ],
                  [
                    5.875,
                    -1.148
                  ],
                  [
                    6.0,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
