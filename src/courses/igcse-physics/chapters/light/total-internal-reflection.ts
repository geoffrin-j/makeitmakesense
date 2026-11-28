import type { Topic } from "../../schema";

export const totalInternalReflection: Topic = {
  id: "total-internal-reflection",
  title: "Total internal reflection and optical fibres",
  summary: "Internet data crosses oceans as flashes of light inside glass fibres thinner than a hair. The critical angle, total internal reflection, and (Extended) n = 1 ÷ sin c and optical fibres.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Undersea cables carry most of the world's internet traffic as pulses of light inside thin glass fibres. The fibres bend along the sea bed, yet the light stays inside for thousands of kilometres."],
      question: {
        kind: "mcq",
        id: "total-internal-reflection.fibre",
        question: "What keeps the light inside the fibre?",
        options: [
          { text: "It keeps hitting the inside surface at a large angle, so it is all reflected back in", correct: true, feedback: "Yes. That's total internal reflection." },
          { text: "A mirror coating on the outside", feedback: "No coating is needed; the glass itself reflects the light." },
          { text: "Light can only travel in straight lines, so it can't escape", feedback: "Light travels in straight lines between reflections, bouncing along the fibre." },
        ],
      },
    },
    {
      type: "visual",
      visual: "critical-angle",
      caption: "Light inside the glass. Slowly increase the angle of incidence past about 42°.",
    },
    {
      type: "chat",
      messages: [
        "When light goes from glass (or water) into air, it bends away from the normal. As the angle of incidence increases, the refracted ray gets closer and closer to the surface.",
        "At one angle, the **critical angle** c, the refracted ray travels along the boundary (angle of refraction 90°). For a bigger angle of incidence, no light leaves at all: it is all reflected back inside. That is **total internal reflection**.",
      ],
    },
    {
      type: "name-it",
      term: "Critical angle",
      statement: "The angle of incidence (in the denser medium) at which the angle of refraction is 90°. If the angle of incidence is greater than the critical angle, total internal reflection happens. It only happens when light is travelling into a less dense medium, e.g. from glass into air.",
    },
    {
      type: "chat",
      messages: [
        "**Experiment:** shine a ray from a ray box into the curved side of a semicircular glass block, aimed at the centre of the flat side (so it doesn't bend going in). Increase the angle of incidence at the flat side. Below the critical angle you see a refracted ray and a weak reflected ray. At the critical angle the refracted ray grazes the surface. Above it, all the light reflects: **internal reflection** becomes **total internal reflection**.",
        "**Everyday examples:** the bright silvery look of the water surface seen from underneath in a swimming pool; prisms in periscopes and binoculars, which turn light through 90° or 180°; the sparkle of cut diamonds; bicycle reflectors; optical fibres.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "total-internal-reflection.which-way",
        question: "Can total internal reflection happen for light going from air into glass?",
        options: [
          { text: "No: it only happens going into a less dense medium, such as glass into air", correct: true, feedback: "Yes. From air into glass, light bends towards the normal and always gets in." },
          { text: "Yes, at large angles", feedback: "Air into glass always refracts; some light always enters." },
          { text: "Yes, at the critical angle", feedback: "The critical angle is for light inside the denser medium." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "**Extended:** the critical angle depends on the refractive index.",
      term: "n = 1 ÷ sin c",
      statement: "For a material of refractive index n, the critical angle c (for light going from it into air) is given by n = 1 ÷ sin c. A larger n means a smaller critical angle. For glass, n = 1.5 gives c = 42°.",
      formula: "n = \\frac{1}{\\sin c}",
    },
    {
      type: "worked",
      problem: "**Extended:** the refractive index of water is 1.33. Calculate the critical angle for light going from water into air.",
      steps: ["sin c = 1 ÷ n = 1 ÷ 1.33 = 0.752.", "c = sin⁻¹ 0.752."],
      answer: "c = 49°",
    },
    {
      type: "chat",
      messages: [
        "**Extended: optical fibres.** An optical fibre is a very thin, flexible strand of very pure glass. Light that enters one end hits the inside surface at angles bigger than the critical angle, so it is totally internally reflected again and again, and comes out of the other end with very little loss, even round bends.",
        "**In telecommunications**, optical fibres carry telephone calls, cable television and high-speed broadband as pulses of visible light or infrared. A fibre can carry far more data than a copper wire, the signal weakens less, and the signals don't interfere with each other. Bundles of fibres are also used in **endoscopes**, which let doctors see inside the body.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says that optical fibres work because light reflects off the outside of the fibre like a mirror."],
      question: {
        kind: "mcq",
        id: "total-internal-reflection.trap-mirror",
        question: "What should they say instead?",
        options: [
          { text: "The light hits the inside of the glass surface at more than the critical angle, so it is totally internally reflected", correct: true, feedback: "Yes. It's total internal reflection, inside the glass." },
          { text: "The fibre is coated with silver", feedback: "No mirror coating is used." },
          { text: "The light refracts out and back in", feedback: "None leaves: it is totally internally reflected." },
          { text: "The light diffracts round the bends", feedback: "It's total internal reflection." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "total-internal-reflection.teach",
      prompt: "Teach it: explain what the critical angle is, and what happens to a ray inside a glass block when its angle of incidence is smaller than, equal to and greater than the critical angle.",
      modelAnswer:
        "The critical angle is the angle of incidence inside the glass at which the refracted ray leaves at 90° to the normal, along the surface. Below the critical angle, most of the light refracts out into the air, bending away from the normal, and a little is reflected. At the critical angle, the refracted ray grazes along the surface. Above the critical angle, no light leaves: all of it is reflected back into the glass. This is total internal reflection.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "total-internal-reflection.exam-condition",
          question: "Which two conditions are needed for total internal reflection?",
          options: [
            { text: "Light travelling into a less dense medium, at an angle of incidence greater than the critical angle", correct: true, feedback: "Yes." },
            { text: "Light travelling into a denser medium, at an angle greater than the critical angle", feedback: "It must be going into a less dense medium." },
            { text: "Light travelling into a less dense medium, at an angle less than the critical angle", feedback: "Less than c, it refracts out." },
            { text: "Light hitting a mirror at 90°", feedback: "That's ordinary reflection." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "total-internal-reflection.exam-c",
          question: "**Extended:** a type of glass has a refractive index of 1.6. Calculate its critical angle. [2]",
          modelAnswer: "sin c = 1 ÷ n = 1 ÷ 1.6 = 0.625.\nc = 39°.",
        },
        {
          format: "structured",
          kind: "written",
          id: "total-internal-reflection.exam-fibre",
          question: "**Extended:** state one use of optical fibres in telecommunications and give one reason they are used. [2]",
          modelAnswer: "Carrying high-speed broadband (or cable television / telephone calls).\nThey carry a very large amount of data, with little loss of signal.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Critical angle", meaning: "The angle of incidence in the denser medium for which the angle of refraction is 90°." },
        { term: "Total internal reflection", meaning: "All the light is reflected back into the denser medium, when the angle of incidence is greater than the critical angle." },
      ],
      formulas: [{ tex: "n = \\frac{1}{\\sin c}", note: "Extended. Glass (n = 1.5): c ≈ 42°." }],
      points: [
        "TIR needs: denser → less dense medium (glass → air), and i > c.",
        "Shown with a semicircular block and a ray box.",
        "Examples: periscope and binocular prisms, diamonds, reflectors, pool surface seen from below, optical fibres, endoscopes.",
        "Extended: optical fibres carry data as pulses of light or infrared by repeated TIR.",
      ],
      mistakes: ["TIR can't happen going from air into glass.", "At exactly c the ray grazes the surface; TIR starts above c."],
      examTips: ["Say \"greater than the critical angle\", not just \"a large angle\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "total-internal-reflection.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Total internal reflection can happen when light travels from…",
      "options": [
        {
          "text": "air into water",
          "feedback": "Going into water, light always gets in."
        },
        {
          "text": "air into glass",
          "feedback": "Going into glass, light always gets in."
        },
        {
          "text": "glass into air",
          "correct": true,
          "feedback": "Yes. Into a less dense medium."
        },
        {
          "text": "a vacuum into air",
          "feedback": "TIR needs light inside the denser medium."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-c-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the critical angle?",
      "options": [
        {
          "text": "The angle of reflection in a mirror",
          "feedback": "It's for light leaving a denser medium."
        },
        {
          "text": "The angle at which light is absorbed",
          "feedback": "It's about refraction at 90°."
        },
        {
          "text": "The angle of incidence at which the angle of refraction is 90°",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any angle bigger than 45°",
          "feedback": "It depends on the material."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-use",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these uses total internal reflection?",
      "options": [
        {
          "text": "An optical fibre",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A rainbow",
          "feedback": "That's mainly refraction and dispersion."
        },
        {
          "text": "A plane mirror",
          "feedback": "That's ordinary reflection from a silvered surface."
        },
        {
          "text": "A magnifying glass",
          "feedback": "That uses refraction by a lens."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-short-conditions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the two conditions needed for total internal reflection.",
      "modelAnswer": "The light is travelling from a denser medium into a less dense one (e.g. glass to air).\nThe angle of incidence is greater than the critical angle.",
      "form": "short"
    },
    {
      "id": "total-internal-reflection.p-calc-c-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** glass has a refractive index of 1.5. Calculate its critical angle.",
      "modelAnswer": "sin c = 1 ÷ n = 1 ÷ 1.5 = 0.667.\nc = 42°.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Critical angle",
            "value": 41.8103,
            "unit": "°"
          }
        ],
        "method": [
          {
            "text": "Uses sin c = 1 ÷ n = 1 ÷ 1.5 = 0.667",
            "eq": "critical",
            "value": 0.666667
          }
        ]
      }
    },
    {
      "id": "total-internal-reflection.p-beyond",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A ray inside a glass block meets the surface at 50°. The critical angle of the glass is 42°. What happens?",
      "options": [
        {
          "text": "It passes straight through",
          "feedback": "50° > c, so it is reflected."
        },
        {
          "text": "It refracts out along the surface",
          "feedback": "That happens at exactly 42°."
        },
        {
          "text": "It is totally internally reflected",
          "correct": true,
          "feedback": "Yes. 50° is bigger than the critical angle."
        },
        {
          "text": "It refracts out, bending away from the normal",
          "feedback": "Above c no light refracts out."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-at-c",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A ray inside water meets the surface at exactly the critical angle. What happens to the refracted ray?",
      "options": [
        {
          "text": "It is totally internally reflected",
          "feedback": "TIR happens above c."
        },
        {
          "text": "It goes straight up into the air",
          "feedback": "That's for 0°."
        },
        {
          "text": "It disappears",
          "feedback": "It grazes along the surface."
        },
        {
          "text": "It travels along the surface of the water",
          "correct": true,
          "feedback": "Yes. The angle of refraction is 90°."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-diamond",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** diamond has a very high refractive index (2.4). What does this mean for its critical angle?",
      "options": [
        {
          "text": "It is 90°",
          "feedback": "c = sin⁻¹(1 ÷ 2.4) ≈ 25°."
        },
        {
          "text": "It is large, so light escapes easily",
          "feedback": "Large n gives a small c."
        },
        {
          "text": "Diamond has no critical angle",
          "feedback": "Every transparent material denser than air has one."
        },
        {
          "text": "It is small (about 25°), so light is easily totally internally reflected, making diamonds sparkle",
          "correct": true,
          "feedback": "Yes. Larger n, smaller c."
        }
      ],
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-fibre-data",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why are optical fibres used for high-speed broadband?",
      "options": [
        {
          "text": "They use sound waves",
          "feedback": "They carry light or infrared."
        },
        {
          "text": "Light travels faster than electricity in all cases",
          "feedback": "The point is the large data rate and low loss."
        },
        {
          "text": "They don't need total internal reflection",
          "feedback": "TIR keeps the light inside."
        },
        {
          "text": "They carry large amounts of data as pulses of light with little loss",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-def-tir",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by total internal reflection.",
      "modelAnswer": "When all the light is reflected back into a denser medium at its boundary, because the angle of incidence is greater than the critical angle.",
      "form": "definition"
    },
    {
      "id": "total-internal-reflection.p-short-fibre",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why light stays inside an optical fibre even when the fibre bends.",
      "modelAnswer": "The light hits the inside surface of the fibre at angles greater than the critical angle.\nSo it is totally internally reflected each time, and none escapes.",
      "form": "short"
    },
    {
      "id": "total-internal-reflection.p-calc-c-water",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** the refractive index of water is 1.33. Calculate the critical angle for light passing from water into air.",
      "modelAnswer": "sin c = 1 ÷ n = 1 ÷ 1.33 = 0.752.\nc = 49°.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Critical angle",
            "value": 48.7535,
            "unit": "°"
          }
        ],
        "method": [
          {
            "text": "Uses sin c = 1 ÷ n = 1 ÷ 1.33 = 0.752",
            "eq": "critical",
            "value": 0.75188
          }
        ]
      }
    },
    {
      "id": "total-internal-reflection.p-desc-semi",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe an experiment using a semicircular glass block to show total internal reflection.",
      "modelAnswer": "Shine a narrow ray from a ray box at the curved side, aimed at the centre of the flat side (so it doesn't bend on entering).\nGradually increase the angle of incidence at the flat side, watching the refracted ray move closer to the surface.\nAbove the critical angle no ray leaves the flat side: all the light is reflected back into the block (total internal reflection).",
      "form": "descriptive"
    },
    {
      "id": "total-internal-reflection.p-prac-c",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how to measure the critical angle of a glass using a semicircular block.",
      "modelAnswer": "Aim a narrow ray at the centre of the flat face through the curved side.\nIncrease the angle of incidence until the refracted ray just travels along the flat face.\nMark the ray, draw the normal and measure this angle of incidence with a protractor: it is the critical angle (repeat and average).",
      "form": "practical"
    },
    {
      "id": "total-internal-reflection.p-d-tir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows a ray inside a semicircular glass block meeting the flat face. What is shown?",
      "options": [
        {
          "text": "Total internal reflection: the angle of incidence is greater than the critical angle",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Dispersion",
          "feedback": "Only one ray is shown."
        },
        {
          "text": "Light at exactly the critical angle",
          "feedback": "At c a ray grazes along the surface."
        },
        {
          "text": "Refraction away from the normal",
          "feedback": "No ray leaves the block."
        }
      ],
      "figure": {
        "alt": "A ray inside a semicircular glass block meets the flat face at 55° to the normal. All of the light is reflected back into the glass; none leaves.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    220.0,
                    60.0
                  ],
                  [
                    219.2,
                    71.7
                  ],
                  [
                    216.9,
                    83.3
                  ],
                  [
                    213.1,
                    94.4
                  ],
                  [
                    207.9,
                    105.0
                  ],
                  [
                    201.4,
                    114.8
                  ],
                  [
                    193.6,
                    123.6
                  ],
                  [
                    184.8,
                    131.4
                  ],
                  [
                    175.0,
                    137.9
                  ],
                  [
                    164.4,
                    143.1
                  ],
                  [
                    153.3,
                    146.9
                  ],
                  [
                    141.7,
                    149.2
                  ],
                  [
                    130.0,
                    150.0
                  ],
                  [
                    118.3,
                    149.2
                  ],
                  [
                    106.7,
                    146.9
                  ],
                  [
                    95.6,
                    143.1
                  ],
                  [
                    85.0,
                    137.9
                  ],
                  [
                    75.2,
                    131.4
                  ],
                  [
                    66.4,
                    123.6
                  ],
                  [
                    58.6,
                    114.8
                  ],
                  [
                    52.1,
                    105.0
                  ],
                  [
                    46.9,
                    94.4
                  ],
                  [
                    43.1,
                    83.3
                  ],
                  [
                    40.8,
                    71.7
                  ],
                  [
                    40.0,
                    60.0
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  130,
                  10,
                  130,
                  160
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  35.8,
                  126.0,
                  93.1,
                  85.8
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  93.1,
                  85.8,
                  130,
                  60
                ],
                "accent": true
              },
              {
                "line": [
                  130,
                  60,
                  195.5,
                  105.9
                ],
                "arrow": true,
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "total-internal-reflection.p-st-fibre",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** an optical fibre is made of glass with a refractive index of 1.5.",
      "parts": [
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-fibre-1",
          "question": "Calculate the critical angle of the glass.",
          "modelAnswer": "sin c = 1 ÷ 1.5 = 0.667.\nc = 42°.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Critical angle",
                "value": 41.8103,
                "unit": "°"
              }
            ],
            "method": [
              {
                "text": "Uses sin c = 1 ÷ n = 1 ÷ 1.5 = 0.667",
                "eq": "critical",
                "value": 0.666667
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-fibre-2",
          "question": "Light inside the fibre hits the wall at 60° to the normal. State and explain what happens.",
          "modelAnswer": "It is totally internally reflected.\nBecause 60° is greater than the critical angle (42°).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-fibre-3",
          "question": "State one use of optical fibres in telecommunications.",
          "modelAnswer": "High-speed broadband (or cable television / telephone links).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-c-n",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a material has a critical angle of 30°. What is its refractive index?",
      "options": [
        {
          "text": "30",
          "feedback": "n has no unit and isn't the angle."
        },
        {
          "text": "2.0",
          "correct": true,
          "feedback": "Yes. n = 1 ÷ sin 30° = 1 ÷ 0.5."
        },
        {
          "text": "1.5",
          "feedback": "n = 1 ÷ sin 30°."
        },
        {
          "text": "0.5",
          "feedback": "That's sin c; n = 1 ÷ sin c."
        }
      ],
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-prism-90",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In binoculars, a 45°–90°–45° glass prism turns light through 90°. Light enters one short face along the normal. Why does it reflect totally at the long face?",
      "options": [
        {
          "text": "Light always reflects inside glass",
          "feedback": "Only above the critical angle."
        },
        {
          "text": "The long face is silvered",
          "feedback": "No silvering is needed: it's TIR."
        },
        {
          "text": "It meets the long face at 45°, which is more than the critical angle of glass (42°)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "45° is less than the critical angle",
          "feedback": "45° is greater than 42°."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-water-air",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A diver underwater looks up at the surface. Beyond a certain angle, the surface looks like a silvery mirror. Why?",
      "options": [
        {
          "text": "Water is a mirror from both sides",
          "feedback": "From above, most light passes in."
        },
        {
          "text": "The surface absorbs all light",
          "feedback": "It reflects it."
        },
        {
          "text": "Light from below hits the surface at more than the critical angle and is totally internally reflected",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The light refracts into the air",
          "feedback": "Above c, none leaves."
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-c-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which material has the smallest critical angle?",
      "options": [
        {
          "text": "Water, n = 1.33",
          "feedback": "Water has a large critical angle (49°)."
        },
        {
          "text": "Ice, n = 1.31",
          "feedback": "Ice has the largest c here."
        },
        {
          "text": "Diamond, n = 2.4",
          "correct": true,
          "feedback": "Yes. The larger n, the smaller c."
        },
        {
          "text": "Glass, n = 1.5",
          "feedback": "Larger n than glass gives smaller c."
        }
      ],
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-def-c",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Define the critical angle.",
      "modelAnswer": "The angle of incidence (in the denser medium) for which the angle of refraction is 90°.",
      "form": "definition"
    },
    {
      "id": "total-internal-reflection.p-short-why-less",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why total internal reflection can't happen when light passes from air into glass.",
      "modelAnswer": "Going from air into glass, light slows down and bends towards the normal.\nSo the angle of refraction is always less than the angle of incidence and never reaches 90°: some light always enters.",
      "form": "short"
    },
    {
      "id": "total-internal-reflection.p-calc-n-from-c",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the critical angle of a plastic is 40°. Calculate its refractive index.",
      "modelAnswer": "n = 1 ÷ sin c = 1 ÷ sin 40° = 1 ÷ 0.643.\nn = 1.6.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Refractive index",
            "value": 1.55572
          }
        ],
        "method": [
          {
            "text": "Uses n = 1 ÷ sin c: 1 ÷ sin 40° = 1 ÷ 0.643",
            "eq": "critical",
            "value": 0.642788
          }
        ]
      }
    },
    {
      "id": "total-internal-reflection.p-desc-fibre",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe how an optical fibre carries a signal over long distances, and explain why it is used for telecommunications.",
      "modelAnswer": "The signal is sent as pulses of visible light or infrared into one end of a thin, very pure glass fibre.\nThe light hits the inside surface at angles greater than the critical angle, so it is totally internally reflected again and again along the fibre, even round bends.\nVery little light is lost, so the signal travels a long way with little weakening.\nThe short wavelengths can carry very high rates of data, e.g. for broadband and cable television.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-x-c-avg",
      "kind": "numeric",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a student measures the critical angle of a glass block three times: 41°, 43° and 42°. Use the mean to calculate the refractive index, to 2 significant figures.",
      "answer": 1.5,
      "tolerance": 0.05,
      "explanation": "Mean c = 42°. n = 1 ÷ sin 42° = 1 ÷ 0.669 = 1.5.",
      "form": "practical",
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "total-internal-reflection.p-d-crit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The diagram shows a ray inside a semicircular block. Which statement about the angle of incidence at the flat face is correct?",
      "options": [
        {
          "text": "It is greater than the critical angle",
          "feedback": "Then no ray would leave at all."
        },
        {
          "text": "It is less than the critical angle",
          "feedback": "Then the ray would leave clearly into the air."
        },
        {
          "text": "It equals the critical angle",
          "correct": true,
          "feedback": "Yes. The refracted ray travels along the surface."
        },
        {
          "text": "It is 0°",
          "feedback": "The ray meets the face at an angle."
        }
      ],
      "figure": {
        "alt": "A ray inside a semicircular glass block meets the flat face at the critical angle. The refracted ray travels along the flat face, and a weak ray is reflected.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    220.0,
                    60.0
                  ],
                  [
                    219.2,
                    71.7
                  ],
                  [
                    216.9,
                    83.3
                  ],
                  [
                    213.1,
                    94.4
                  ],
                  [
                    207.9,
                    105.0
                  ],
                  [
                    201.4,
                    114.8
                  ],
                  [
                    193.6,
                    123.6
                  ],
                  [
                    184.8,
                    131.4
                  ],
                  [
                    175.0,
                    137.9
                  ],
                  [
                    164.4,
                    143.1
                  ],
                  [
                    153.3,
                    146.9
                  ],
                  [
                    141.7,
                    149.2
                  ],
                  [
                    130.0,
                    150.0
                  ],
                  [
                    118.3,
                    149.2
                  ],
                  [
                    106.7,
                    146.9
                  ],
                  [
                    95.6,
                    143.1
                  ],
                  [
                    85.0,
                    137.9
                  ],
                  [
                    75.2,
                    131.4
                  ],
                  [
                    66.4,
                    123.6
                  ],
                  [
                    58.6,
                    114.8
                  ],
                  [
                    52.1,
                    105.0
                  ],
                  [
                    46.9,
                    94.4
                  ],
                  [
                    43.1,
                    83.3
                  ],
                  [
                    40.8,
                    71.7
                  ],
                  [
                    40.0,
                    60.0
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  130,
                  10,
                  130,
                  160
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  53.0,
                  145.5,
                  99.9,
                  93.4
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  99.9,
                  93.4,
                  130,
                  60
                ],
                "accent": true
              },
              {
                "line": [
                  130,
                  60,
                  183.5,
                  119.5
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  130,
                  60,
                  250,
                  60
                ],
                "arrow": true,
                "accent": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "total-internal-reflection.p-st-periscope-prism",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A periscope uses two right-angled glass prisms (angles 45°, 90°, 45°). The critical angle of the glass is 42°.",
      "parts": [
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-periscope-prism-1",
          "question": "Light enters a short face of the first prism along the normal. State the angle of incidence when it meets the long face.",
          "modelAnswer": "45°.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-periscope-prism-2",
          "question": "Explain why the light is totally internally reflected at the long face.",
          "modelAnswer": "It is travelling from glass into air (a less dense medium).\nThe angle of incidence (45°) is greater than the critical angle (42°).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "total-internal-reflection.p-st-periscope-prism-3",
          "question": "Suggest one advantage of prisms over plane mirrors in a periscope.",
          "modelAnswer": "Total internal reflection reflects all the light, so the image is brighter (and there is no silvering to tarnish, and no double image).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-st-periscope-prism-4",
          "question": "**Extended:** what is the refractive index of the glass?",
          "options": [
            {
              "text": "2.4",
              "feedback": "That's diamond."
            },
            {
              "text": "1.5",
              "correct": true,
              "feedback": "Yes. n = 1 ÷ sin 42°."
            },
            {
              "text": "0.67",
              "feedback": "That's sin c."
            },
            {
              "text": "42",
              "feedback": "That's the critical angle in degrees."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
