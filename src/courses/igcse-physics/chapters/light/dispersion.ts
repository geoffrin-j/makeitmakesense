import type { Topic } from "../../schema";

export const dispersion: Topic = {
  id: "dispersion",
  title: "Dispersion of light",
  summary: "A glass prism on a sunny windowsill throws a rainbow onto the wall. How a prism splits white light, and the seven colours in order of frequency and wavelength.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["A glass prism on a sunny windowsill throws a strip of rainbow colours onto the opposite wall."],
      question: {
        kind: "mcq",
        id: "dispersion.prism",
        question: "Where do the colours come from?",
        options: [
          { text: "They were in the white sunlight; the prism separates them", correct: true, feedback: "Yes. White light is a mixture of colours, and each refracts by a different amount." },
          { text: "The glass adds colour to the light", feedback: "Clear glass doesn't add colour; it separates the colours already there." },
          { text: "The wall reflects the colours", feedback: "The colours are separated by the prism before they reach the wall." },
        ],
      },
    },
    {
      type: "visual",
      visual: "prism-dispersion",
      caption: "Compare white light with light of a single colour.",
    },
    {
      type: "name-it",
      term: "Dispersion",
      statement: "The splitting of white light into its colours, because each colour is refracted by a different amount. In a glass prism, violet is refracted most and red least.",
    },
    {
      type: "chat",
      messages: [
        "The traditional seven colours of the visible spectrum, from **lowest frequency** (longest wavelength) to **highest frequency** (shortest wavelength):\n**red, orange, yellow, green, blue, indigo, violet**.",
        "A way to remember: Richard Of York Gave Battle In Vain (ROYGBIV). So red light has the longest wavelength and the lowest frequency; violet has the shortest wavelength and the highest frequency.",
        "**Extended:** light of a **single frequency** is called **monochromatic**. A laser gives (almost) monochromatic light: it refracts in a prism but doesn't spread out into a spectrum.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"red is refracted most by a prism, because it has the longest wavelength.\""],
      question: {
        kind: "mcq",
        id: "dispersion.trap-red",
        question: "What's wrong?",
        options: [
          { text: "Red is refracted least; violet (shortest wavelength) is refracted most", correct: true, feedback: "Yes. Red ends up nearest the original direction." },
          { text: "Nothing is wrong", feedback: "Red bends least." },
          { text: "Red has the shortest wavelength", feedback: "Red has the longest wavelength of visible light." },
          { text: "All colours refract equally", feedback: "Then there would be no spectrum." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "dispersion.teach",
      prompt: "Teach it: describe what happens when a ray of white light passes through a triangular glass prism, and explain why a spectrum appears.",
      modelAnswer:
        "White light is a mixture of colours. When it enters the prism it slows down and refracts, and it refracts again as it leaves. Each colour is refracted by a different amount: violet the most and red the least. So the colours spread out (disperse) into a spectrum: red, orange, yellow, green, blue, indigo, violet.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "dispersion.exam-order",
          question: "Which list puts visible colours in order of increasing frequency?",
          options: [
            { text: "Red, yellow, green, blue", correct: true, feedback: "Yes. Frequency increases from red to violet." },
            { text: "Blue, green, yellow, red", feedback: "That's decreasing frequency." },
            { text: "Green, red, blue, yellow", feedback: "Use ROYGBIV." },
            { text: "Violet, blue, green, orange", feedback: "That's decreasing frequency." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "dispersion.exam-mono",
          question: "**Extended:** state what is meant by monochromatic light. [1]",
          modelAnswer: "Light of a single frequency (a single colour).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dispersion", meaning: "The splitting of white light into colours by refraction (e.g. by a prism)." },
        { term: "Monochromatic", meaning: "Extended: light of a single frequency." },
      ],
      points: [
        "ROYGBIV: red, orange, yellow, green, blue, indigo, violet.",
        "Red: longest wavelength, lowest frequency, refracted least.",
        "Violet: shortest wavelength, highest frequency, refracted most.",
      ],
      mistakes: ["Don't say the prism adds colours.", "Increasing frequency = decreasing wavelength."],
      examTips: ["Learn the order both ways: by frequency and by wavelength."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dispersion.p-most",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "White light passes through a glass prism. Which colour is refracted the most?",
      "options": [
        {
          "text": "Green",
          "feedback": "Green is in the middle."
        },
        {
          "text": "Red",
          "feedback": "Red is refracted least."
        },
        {
          "text": "All colours equally",
          "feedback": "Then there'd be no spectrum."
        },
        {
          "text": "Violet",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "dispersion.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the splitting of white light into colours by a prism called?",
      "options": [
        {
          "text": "Dispersion",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Total internal reflection",
          "feedback": "The colours separate because each refracts differently."
        },
        {
          "text": "Reflection",
          "feedback": "The prism refracts the light."
        },
        {
          "text": "Diffraction",
          "feedback": "Diffraction is spreading through a gap."
        }
      ]
    },
    {
      "id": "dispersion.p-def-dispersion",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by dispersion of light.",
      "modelAnswer": "The splitting of white light into its colours (by refraction), e.g. by a prism.",
      "form": "definition"
    },
    {
      "id": "dispersion.p-desc-prism",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what happens when a narrow beam of white light passes through a triangular glass prism.",
      "modelAnswer": "The light refracts (bends) as it enters and as it leaves the prism.\nEach colour is refracted by a different amount, violet most and red least.\nSo the white light splits into a spectrum: red, orange, yellow, green, blue, indigo, violet.",
      "form": "descriptive"
    },
    {
      "id": "dispersion.p-d-prism",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows white light dispersed by a prism. Which colours are X and Y?",
      "options": [
        {
          "text": "X is violet and Y is red",
          "feedback": "Violet is refracted most, so it's nearest the base."
        },
        {
          "text": "X is green and Y is yellow",
          "feedback": "The ends of the spectrum are red and violet."
        },
        {
          "text": "X is red and Y is violet",
          "correct": true,
          "feedback": "Yes. Violet bends most, towards the base."
        },
        {
          "text": "X and Y are both white",
          "feedback": "The colours have separated."
        }
      ],
      "figure": {
        "alt": "White light enters a triangular glass prism and leaves as a spread of colours. The colour at the top of the spread is labelled X and the colour at the bottom, nearest the base of the prism, is labelled Y.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    130,
                    15
                  ],
                  [
                    55,
                    150
                  ],
                  [
                    205,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  5,
                  105,
                  50,
                  95
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  50,
                  95,
                  92,
                  85
                ],
                "accent": true
              },
              {
                "line": [
                  92,
                  85,
                  165,
                  82
                ],
                "thin": true
              },
              {
                "line": [
                  165,
                  82,
                  250,
                  100
                ],
                "thin": true
              },
              {
                "line": [
                  92,
                  85,
                  167,
                  86
                ],
                "thin": true
              },
              {
                "line": [
                  167,
                  86,
                  250,
                  116
                ],
                "thin": true
              },
              {
                "line": [
                  92,
                  85,
                  169,
                  90
                ],
                "thin": true
              },
              {
                "line": [
                  169,
                  90,
                  250,
                  132
                ],
                "thin": true
              },
              {
                "line": [
                  92,
                  85,
                  171,
                  94
                ],
                "thin": true
              },
              {
                "line": [
                  171,
                  94,
                  250,
                  148
                ],
                "thin": true
              },
              {
                "text": "X",
                "at": [
                  252,
                  96
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "Y",
                "at": [
                  252,
                  160
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "dispersion.p-st-spectrum",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student shines white light through a glass prism onto a screen and sees a band of colours.",
      "parts": [
        {
          "kind": "written",
          "id": "dispersion.p-st-spectrum-1",
          "question": "Name this effect.",
          "modelAnswer": "Dispersion.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "dispersion.p-st-spectrum-2",
          "question": "Name the colour at each end of the band.",
          "modelAnswer": "Red (least refracted).\nViolet (most refracted).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "dispersion.p-st-spectrum-3",
          "question": "Which colour has the longest wavelength?",
          "options": [
            {
              "text": "Red",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Violet",
              "feedback": "Violet has the shortest."
            },
            {
              "text": "Green",
              "feedback": "Green is in the middle."
            },
            {
              "text": "Blue",
              "feedback": "Blue is shorter than red."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "dispersion.p-red-least",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which colour of visible light has the lowest frequency?",
      "options": [
        {
          "text": "Green",
          "feedback": "Green is in the middle."
        },
        {
          "text": "Violet",
          "feedback": "Violet has the highest frequency."
        },
        {
          "text": "Red",
          "correct": true,
          "feedback": "Yes. Red has the longest wavelength and lowest frequency."
        },
        {
          "text": "Blue",
          "feedback": "Blue's frequency is higher than red's."
        }
      ]
    },
    {
      "id": "dispersion.p-mono",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is monochromatic light?",
      "options": [
        {
          "text": "White light",
          "feedback": "White light is a mixture of frequencies."
        },
        {
          "text": "Light of a single frequency",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Very bright light",
          "feedback": "It's about having one frequency."
        },
        {
          "text": "Light that can't be refracted",
          "feedback": "It refracts, but doesn't disperse."
        }
      ],
      "extended": true
    },
    {
      "id": "dispersion.p-def-mono",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by monochromatic light.",
      "modelAnswer": "Light of a single frequency (one colour).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "dispersion.p-order-wl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which list puts visible colours in order of decreasing wavelength?",
      "options": [
        {
          "text": "Yellow, red, violet, blue",
          "feedback": "Use ROYGBIV."
        },
        {
          "text": "Red, blue, yellow, violet",
          "feedback": "Yellow comes before blue."
        },
        {
          "text": "Red, yellow, blue, violet",
          "correct": true,
          "feedback": "Yes. Wavelength decreases from red to violet."
        },
        {
          "text": "Violet, blue, yellow, red",
          "feedback": "That's increasing wavelength."
        }
      ]
    },
    {
      "id": "dispersion.p-laser",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** light from a laser passes through a prism and stays as one narrow beam of a single colour. Why?",
      "options": [
        {
          "text": "Lasers don't refract",
          "feedback": "It refracts, but doesn't disperse."
        },
        {
          "text": "It is monochromatic: it has only one frequency, so there is nothing to separate",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The prism is too small",
          "feedback": "One frequency can't spread into a spectrum."
        },
        {
          "text": "It is white light",
          "feedback": "White light would disperse."
        }
      ],
      "extended": true
    },
    {
      "id": "dispersion.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a prism separates white light into colours.",
      "modelAnswer": "White light is a mixture of colours (frequencies).\nEach colour is refracted by a different amount (violet most, red least), so they spread out.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
