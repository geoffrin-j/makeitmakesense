import type { Topic } from "../../schema";
import { ar } from "../shared";

export const totalInternalReflection: Topic = {
  id: "total-internal-reflection",
  title: "Total internal reflection",
  summary: "Internet data crosses oceans as light trapped inside glass fibres thinner than a hair. It never leaks out of the sides.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Light carrying your video call travels thousands of kilometres inside a thin glass fibre that bends round corners under the sea."],
      question: {
        kind: "mcq",
        id: "total-internal-reflection.fibre",
        question: "What keeps the light inside the fibre?",
        options: [
          {
            text: "It hits the fibre's wall at a large angle and is totally reflected back in",
            correct: true,
            feedback: "Yes: total internal reflection. Above a certain angle, light inside a denser medium can't get out at all.",
          },
          { text: "A mirror coating on the outside of the fibre", feedback: "Fibres have no mirror coating; reflection at the boundary itself is total." },
          { text: "The light travels in a straight line, so it doesn't reach the walls", feedback: "The fibre bends, so the light does hit the walls; it reflects back every time." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Send light from glass into air. It bends away from the normal: the refracted angle $r$ is bigger than the incident angle $i$. Some light is also reflected.",
        "Increase $i$ and $r$ grows faster. At one particular angle of incidence, $r$ reaches 90°: the refracted ray skims along the surface.",
      ],
    },
    {
      type: "name-it",
      term: "Critical angle",
      statement:
        "The angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°. For a denser medium of refractive index $n$ (with respect to the rarer one):",
      formula: "\\sin i_c = \\frac{1}{n}",
    },
    {
      type: "visual",
      visual: "critical-angle",
      caption: "Increase the angle of incidence until no light escapes. Compare water, glass and diamond.",
    },
    {
      type: "name-it",
      term: "Total internal reflection",
      statement:
        "When light travels from a denser to a rarer medium and the angle of incidence is **greater than the critical angle**, no light is refracted: all of it is reflected back into the denser medium. Both conditions are needed: denser → rarer, and $i > i_c$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "total-internal-reflection.diamond",
        question: "Diamond has n = 2.42, glass about 1.5. Why does a cut diamond sparkle much more than a glass copy?",
        options: [
          {
            text: "Its critical angle is very small (about 24°), so light entering is trapped and reflected many times before escaping",
            correct: true,
            feedback: "Yes. $\\sin i_c = 1/2.42$ gives 24.4°. Facets are cut so light totally reflects again and again inside.",
          },
          { text: "Diamond reflects light from its outer surface better", feedback: "The sparkle comes from light reflected inside, many times over." },
          { text: "Diamond is a light source", feedback: "It only redirects light that enters it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Optical fibres** are fine strands with a glass or quartz core surrounded by cladding of lower refractive index. Light entering at a suitable angle meets the core–cladding boundary at more than the critical angle, so it reflects along the whole length, even round bends, with little loss. They carry telephone and internet signals and, in bundles, let doctors see inside the body (endoscopes).",
        "**Prisms** with angles of 45°, 90°, 45° turn light through 90° or 180° by total internal reflection (glass's critical angle is about 42°), as in binoculars. On hot days a **mirage** appears: air near the hot road is less dense, so light from the sky bends upwards and is finally totally reflected, looking like a pool of water on the road.",
      ],
    },
    {
      type: "trap",
      messages: ["A ray in air hits the surface of a glass block at an angle of incidence of 80°."],
      question: {
        kind: "mcq",
        id: "total-internal-reflection.air-to-glass",
        question: "Glass's critical angle is about 42°. Is this ray totally internally reflected?",
        options: [
          { text: "No: it is going from rarer to denser, so it refracts into the glass", correct: true, feedback: "Yes. Total internal reflection needs light going from denser to rarer. From air into glass, it always enters." },
          { text: "Yes: 80° is more than 42°", feedback: "The angle condition applies only when light goes from the denser medium to the rarer one." },
          { text: "Only partly", feedback: "Some light reflects at any surface, but most enters the glass. TIR can't happen going into a denser medium." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the critical angle for light passing from water (n = 1.33) into air.",
      steps: [
        "$\\sin i_c = \\frac{1}{n} = \\frac{1}{1.33}$ $\\approx 0.752$.",
        "$i_c = \\sin^{-1}(0.752) \\approx 48.8°$.",
      ],
      answer: "About 49°.",
    },
    {
      type: "explain-it",
      id: "total-internal-reflection.explain-fibre",
      prompt: "Explain how an optical fibre transmits light, and why its cladding must have a lower refractive index than its core.",
      modelAnswer:
        "An optical fibre has a core of glass or quartz surrounded by cladding. Light entering one end strikes the core–cladding boundary at an angle of incidence greater than the critical angle, so it is totally internally reflected, again and again, along the fibre, even round bends. Total internal reflection can only happen when light goes from a denser to a rarer medium, so the cladding must have a lower refractive index than the core.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "total-internal-reflection.exam-conditions",
          question: "State the two conditions for total internal reflection.",
          modelAnswer: "Light must travel from an optically denser medium to a rarer one, and the angle of incidence must exceed the critical angle.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "total-internal-reflection.exam-ar-mirage",
          question:
            "**Assertion (A):** A mirage is seen on a hot road.\n**Reason (R):** Air close to the hot road is denser than the air above it.",
          options: ar(2, [
            "R is false: hot air near the road is less dense.",
            "R is false.",
            "Correct. A is true; R is false: the air near the road is hotter and less dense, so its refractive index is lower.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "total-internal-reflection.exam-prism",
          question: "How can a right-angled isosceles glass prism be used to turn a ray through 90° and through 180°? Why must the glass have a critical angle less than 45°?",
          modelAnswer:
            "A ray entering normally through one short face meets the hypotenuse at 45°, is totally reflected and leaves through the other short face, turned through 90°.\nA ray entering normally through the hypotenuse is totally reflected at both short faces and comes back out of the hypotenuse, turned through 180°.\nTotal reflection at a 45° angle of incidence needs the critical angle to be less than 45° (for glass it is about 42°).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "total-internal-reflection.exam-n",
          question: "The critical angle for a medium is 30°. Its refractive index is:",
          options: [
            { text: "2", correct: true, feedback: "Yes. $n = 1/\\sin 30° = 2$." },
            { text: "0.5", feedback: "That's sin 30°. n is its reciprocal." },
            { text: "1.15", feedback: "That's 1/cos 30°. Use $n = 1/\\sin i_c$." },
            { text: "1.73", feedback: "That's tan 60°. Use $n = 1/\\sin i_c$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Critical angle", meaning: "The angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°." },
        { term: "Total internal reflection", meaning: "Complete reflection of light back into a denser medium when it meets the boundary with a rarer medium at an angle of incidence greater than the critical angle." },
      ],
      formulas: [{ tex: "\\sin i_c = \\frac{1}{n}", note: "n of the denser medium with respect to the rarer one." }],
      points: [
        "Critical angles: water ≈ 49°, glass ≈ 42°, diamond ≈ 24°.",
        "Uses: optical fibres (core denser than cladding), endoscopes, totally reflecting prisms (binoculars), sparkle of diamonds.",
        "Mirage: hot, less dense air near the ground bends light upwards until it is totally reflected.",
      ],
      mistakes: ["Don't apply TIR to light going from rarer to denser.", "Don't say cladding is denser than the core."],
      examTips: ["Always state both conditions for TIR."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "total-internal-reflection.p-ar-diamond",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A cut diamond sparkles brilliantly.\n**Reason (R):** Diamond has a small critical angle (about 24°), so light entering it is totally internally reflected many times.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The light is trapped and reflected repeatedly before it escapes."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason for the sparkle."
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
      "id": "total-internal-reflection.p-critical",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define critical angle. How is it related to refractive index? Find the critical angle for glass of refractive index 1.5.",
      "modelAnswer": "The critical angle is the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°.\nIt is related to the refractive index by sin i_c = 1/n.\nFor glass, sin i_c = 1/1.5 = 0.667, so i_c ≈ 41.8°."
    },
    {
      "id": "total-internal-reflection.p-case-fibre",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An optical fibre has a glass core of refractive index 1.50 surrounded by cladding of refractive index 1.45. Light travelling along the core hits the core–cladding boundary at large angles and is reflected back each time, so signals travel many kilometres with little loss. The figure shows a ray in the fibre.",
      "parts": [
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-fibre-1",
          "question": "The light stays in the core because of",
          "options": [
            {
              "text": "dispersion",
              "feedback": "Dispersion separates colours; it doesn't trap light."
            },
            {
              "text": "diffraction",
              "feedback": "The trapping is by total internal reflection."
            },
            {
              "text": "total internal reflection",
              "correct": true,
              "feedback": "It hits the boundary above the critical angle."
            },
            {
              "text": "refraction into the cladding",
              "feedback": "If it refracted out, it would be lost."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-fibre-2",
          "question": "For this to happen, the cladding must have",
          "options": [
            {
              "text": "a mirror coating",
              "feedback": "No coating is needed."
            },
            {
              "text": "a lower refractive index than the core",
              "correct": true,
              "feedback": "TIR needs denser → rarer."
            },
            {
              "text": "the same refractive index as the core",
              "feedback": "Then there'd be no boundary to reflect from."
            },
            {
              "text": "a higher refractive index than the core",
              "feedback": "Then light couldn't be totally reflected."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-fibre-3",
          "question": "The critical angle at the core–cladding boundary is about",
          "options": [
            {
              "text": "90°",
              "feedback": "That would need equal indices."
            },
            {
              "text": "42°",
              "feedback": "That's glass against air."
            },
            {
              "text": "75°",
              "correct": true,
              "feedback": "sin i_c = 1.45/1.50 = 0.967."
            },
            {
              "text": "15°",
              "feedback": "sin i_c = 1.45/1.50 is close to 1, so i_c is large."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-fibre-4",
          "question": "Which is NOT a use of optical fibres?",
          "options": [
            {
              "text": "Decorative lamps",
              "feedback": "Fibres are used there too."
            },
            {
              "text": "Telephone and internet signals",
              "feedback": "That's a main use."
            },
            {
              "text": "Correcting short sight",
              "correct": true,
              "feedback": "Spectacle lenses do that."
            },
            {
              "text": "Endoscopes to see inside the body",
              "feedback": "That's a use."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Side view of an optical fibre: a core between two layers of cladding. A ray zig-zags along the core, reflecting each time it meets the core–cladding boundary.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 160,
            "items": [
              {
                "poly": [
                  [
                    5,
                    20
                  ],
                  [
                    275,
                    20
                  ],
                  [
                    275,
                    140
                  ],
                  [
                    5,
                    140
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  5,
                  44,
                  275,
                  44
                ]
              },
              {
                "line": [
                  5,
                  116,
                  275,
                  116
                ]
              },
              {
                "line": [
                  10,
                  80,
                  60,
                  44
                ],
                "accent": true,
                "arrow": true
              },
              {
                "line": [
                  60,
                  44,
                  110,
                  116
                ],
                "accent": true,
                "arrow": false
              },
              {
                "line": [
                  110,
                  116,
                  160,
                  44
                ],
                "accent": true,
                "arrow": false
              },
              {
                "line": [
                  160,
                  44,
                  210,
                  116
                ],
                "accent": true,
                "arrow": false
              },
              {
                "line": [
                  210,
                  116,
                  260,
                  44
                ],
                "accent": true,
                "arrow": false
              },
              {
                "text": "cladding 1.45",
                "at": [
                  140,
                  36
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "core 1.50",
                "at": [
                  140,
                  84
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "cladding 1.45",
                "at": [
                  140,
                  134
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "total-internal-reflection.p-tir-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is total internal reflection? State its two conditions, give the relation between critical angle and refractive index, and describe two applications.",
      "modelAnswer": "Total internal reflection is the complete reflection of light back into a denser medium at its boundary with a rarer medium.\nIt happens only when light travels from a denser to a rarer medium, and when the angle of incidence exceeds the critical angle.\nThe critical angle is related to the refractive index by sin i_c = 1/n.\nIn optical fibres, light is totally reflected at the core–cladding boundary again and again, so it travels long distances.\nIn totally reflecting prisms (45°–90°–45°), light is turned through 90° or 180°, as in binoculars; diamonds sparkle for the same reason."
    },
    {
      "id": "total-internal-reflection.p-n-45",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The critical angle of a medium is 45°. Find its refractive index and the speed of light in it (c = 3 × 10⁸ m/s).",
      "modelAnswer": "n = 1/sin 45° = √2 ≈ 1.41.\nThe speed of light in it is v = c/n = 3 × 10⁸ / 1.41 ≈ 2.1 × 10⁸ m/s."
    },
    {
      "id": "total-internal-reflection.p-case-binoculars",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Binoculars use right-angled isosceles glass prisms (angles 45°, 90°, 45°) to fold the light path. The glass has refractive index 1.5. Light enters normally through one face.",
      "parts": [
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-binoculars-1",
          "question": "Light meets the hypotenuse at an angle of incidence of",
          "options": [
            {
              "text": "0°",
              "feedback": "That's at the entry face."
            },
            {
              "text": "90°",
              "feedback": "It enters along the normal of the first face, then meets the hypotenuse at 45°."
            },
            {
              "text": "45°",
              "correct": true,
              "feedback": "Entering normally through a short face."
            },
            {
              "text": "30°",
              "feedback": "The prism's angles are 45°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-binoculars-2",
          "question": "The critical angle of the glass is about",
          "options": [
            {
              "text": "48°",
              "feedback": "That's water."
            },
            {
              "text": "56°",
              "feedback": "sin i_c = 0.667: 41.8°."
            },
            {
              "text": "42°",
              "correct": true,
              "feedback": "sin i_c = 1/1.5."
            },
            {
              "text": "24°",
              "feedback": "That's diamond."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-binoculars-3",
          "question": "At the hypotenuse the light is",
          "options": [
            {
              "text": "refracted out of the prism",
              "feedback": "45° exceeds the critical angle."
            },
            {
              "text": "partly reflected and partly refracted",
              "feedback": "Above the critical angle, all is reflected."
            },
            {
              "text": "absorbed",
              "feedback": "It's reflected."
            },
            {
              "text": "totally internally reflected, since 45° > 42°",
              "correct": true,
              "feedback": "It is turned through 90°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "total-internal-reflection.p-case-binoculars-4",
          "question": "If the prism were made of a material with n = 1.3, the light would",
          "options": [
            {
              "text": "still be totally reflected",
              "feedback": "sin i_c = 1/1.3 = 0.77: i_c ≈ 50°, more than 45°."
            },
            {
              "text": "refract out at the hypotenuse",
              "correct": true,
              "feedback": "Its critical angle (~50°) exceeds 45°."
            },
            {
              "text": "be turned through 180°",
              "feedback": "It wouldn't be totally reflected at all."
            },
            {
              "text": "not enter the prism",
              "feedback": "It enters normally."
            }
          ]
        }
      ]
    },
    {
      "id": "total-internal-reflection.p-ar-cladding",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The cladding of an optical fibre has a lower refractive index than the core.\n**Reason (R):** Total internal reflection occurs when light travels from a rarer to a denser medium.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: TIR needs denser → rarer."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: it's from denser to rarer, which is why the cladding is rarer."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "total-internal-reflection.p-tir-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Find the critical angles for diamond (n = 2.42) and glass (n = 1.5). Use them to explain why diamond sparkles, how a 45°–90°–45° glass prism turns light through 90°, and how a mirage forms.",
      "modelAnswer": "For diamond, sin i_c = 1/2.42, so i_c ≈ 24.4°; for glass, sin i_c = 1/1.5, so i_c ≈ 41.8°.\nBecause diamond's critical angle is small, light entering a cut diamond strikes the inner faces at more than 24° and is totally reflected many times before it escapes, so it sparkles.\nIn a 45°–90°–45° glass prism, light entering normally meets the hypotenuse at 45°, which is more than 41.8°, so it is totally reflected and turned through 90°.\nOn a hot day, air near the road is hotter and less dense, with a lower refractive index than the air above.\nLight from the sky bends more and more away from the normal as it comes down, until it is totally reflected upwards, so the observer sees an image of the sky that looks like water on the road."
    },
  ],
  // practice-bank:end
};
