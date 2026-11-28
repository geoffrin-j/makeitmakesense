import type { Topic } from "../../schema";
import { ar } from "../shared";

export const stressStrainCurve: Topic = {
  id: "stress-strain-curve",
  title: "Hooke's law and the stress–strain curve",
  summary: "Stretch a steel wire a little and it springs back. Stretch it a bit more and it never quite does.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You bend a steel paper clip slightly and let go. Then you bend it a lot and let go."],
      question: {
        kind: "mcq",
        id: "stress-strain-curve.paper-clip",
        question: "What happens the second time?",
        options: [
          {
            text: "It stays bent: the deformation is now permanent",
            correct: true,
            feedback: "Yes. Small deformations are elastic and undo themselves. Beyond a limit, layers of atoms slip past each other for good.",
          },
          { text: "It springs back, because steel is elastic", feedback: "Steel is elastic only up to a point. Past its elastic limit the change is permanent." },
          { text: "It snaps straight away", feedback: "A paper clip bends a long way before it breaks. In between it deforms permanently." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Small deformations spring back; big ones don't. For the small ones there's a simple rule: double the stress and the strain doubles too.",
      ],
    },
    {
      type: "name-it",
      term: "Hooke's law",
      statement:
        "For small deformations, stress is proportional to strain. The constant of proportionality is the **modulus of elasticity** of the material.",
      formula: "\\text{stress} = k \\times \\text{strain}",
    },
    {
      type: "chat",
      messages: [
        "To test a metal, you stretch a wire in steps and record the stress and strain at each step. The graph is the **stress–strain curve**.",
        "It starts as a straight line, where Hooke's law holds. Then things get more interesting. Try it.",
      ],
    },
    {
      type: "visual",
      visual: "stress-strain-curve",
      caption: "Increase the strain on a metal wire. Past the yield point B, the dashed line shows where the wire ends up if you remove the load.",
    },
    {
      type: "predict",
      messages: ["A wire is stretched to a point between B and D on the curve, and then the load is removed."],
      question: {
        kind: "mcq",
        id: "stress-strain-curve.unload",
        question: "What is the wire's strain once the load is gone?",
        options: [
          { text: "Not zero: it has a permanent set", correct: true, feedback: "Yes. It comes back along a line parallel to OA and stops short of zero strain. That leftover stretch is the permanent set." },
          { text: "Zero, because the stress is zero", feedback: "In the plastic region, zero stress doesn't mean zero strain. The wire stays a little longer." },
          { text: "It keeps stretching", feedback: "With no load, nothing pulls it further. It just doesn't return all the way." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Points on the stress–strain curve",
      statement:
        "**O to A:** proportional (Hooke's law). **A to B:** still elastic, not proportional. **B:** yield point or elastic limit; its stress is the **yield strength** $\\sigma_y$. **B to D:** plastic deformation. **D:** ultimate tensile strength $\\sigma_u$. **E:** fracture.",
    },
    {
      type: "trap",
      messages: ["For material X, the ultimate strength D and the fracture point E are very close together. For material Y they are far apart."],
      question: {
        kind: "mcq",
        id: "stress-strain-curve.brittle",
        question: "Which is brittle?",
        options: [
          { text: "X", correct: true, feedback: "Yes. A brittle material breaks soon after its ultimate strength, with little plastic stretching. Glass and cast iron behave like this." },
          { text: "Y", feedback: "D and E far apart means a long plastic stretch before breaking: that's ductile, like copper or mild steel." },
          { text: "Neither: it depends on the force", feedback: "Brittle or ductile is read from the curve's shape: how far E is from D." },
        ],
      },
      after: ["Rubber and the tissue of the aorta are different again: huge elastic stretches but no straight-line region. Materials like this are called **elastomers**."],
    },
    {
      type: "worked",
      problem: "A steel wire of radius 1.0 mm has a yield strength of 250 MPa. What is the largest load it can carry without being permanently stretched?",
      steps: [
        "Area: $A = \\pi r^2 = 3.14 \\times (1.0 \\times 10^{-3})^2 = 3.14 \\times 10^{-6}$ m².",
        "At the yield point, stress $= \\sigma_y$, so $F = \\sigma_y A = 250 \\times 10^6 \\times 3.14 \\times 10^{-6}$.",
        "$F \\approx 785$ N: the weight of about 80 kg.",
      ],
      answer: "About 785 N. Any more and the wire stays longer after the load is removed.",
    },
    {
      type: "explain-it",
      id: "stress-strain-curve.explain-elastic-plastic",
      prompt: "Explain the difference between elastic and plastic deformation, using the stress–strain curve.",
      modelAnswer:
        "Up to the yield point B, deformation is elastic: when the load is removed, the material returns to its original size, so strain goes back to zero. Beyond B the deformation is plastic: strain rises quickly, and when the load is removed the material returns along a line parallel to OA but keeps some strain, a permanent set. So elastic deformation is fully recovered, plastic deformation is not.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "stress-strain-curve.exam-elastomer",
          question: "What are elastomers? Give one example.",
          modelAnswer: "Materials that can be stretched to large strains and still return to their original shape, without obeying Hooke's law; e.g. rubber, or the elastic tissue of the aorta.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "stress-strain-curve.exam-ar-yield",
          question:
            "**Assertion (A):** Between the proportional limit A and the yield point B, a wire returns to its original length when unloaded.\n**Reason (R):** Hooke's law holds between A and B.",
          options: ar(2, [
            "R is false: Hooke's law holds only from O to A. Between A and B stress and strain aren't proportional.",
            "R is false, so it can't be a correct statement at all.",
            "Correct. The wire is still elastic between A and B, but stress isn't proportional to strain there.",
            "A is true: up to the elastic limit B, the deformation is recovered.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "stress-strain-curve.exam-sketch",
          question: "Sketch a typical stress–strain curve for a metal and mark the proportional limit, yield point, ultimate tensile strength and fracture point. Say what happens in the region between the yield point and the ultimate strength.",
          modelAnswer:
            "A straight line O to A (proportional limit), a short curve to B (yield point/elastic limit), a rising curve to the maximum D (ultimate tensile strength), then a drop to E (fracture).\nBetween B and D the deformation is plastic: strain increases rapidly for small increases in stress, and on unloading the wire keeps a permanent set.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "stress-strain-curve.exam-cable",
          question: "Why are crane cables designed so the working stress stays well below the yield strength, not just below the ultimate strength?",
          options: [
            {
              text: "Above the yield strength the cable is permanently stretched, so it is weakened and its length changes",
              correct: true,
              feedback: "Yes. Every overload past B would leave a permanent set; designers keep stress in the elastic region with a safety margin.",
            },
            { text: "Above the yield strength the cable breaks immediately", feedback: "It doesn't break until E. The trouble starts earlier: permanent deformation." },
            { text: "The yield strength is higher than the ultimate strength", feedback: "On the curve, B comes before D, so $\\sigma_y < \\sigma_u$." },
            { text: "Hooke's law stops at the ultimate strength", feedback: "Hooke's law stops much earlier, at A." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hooke's law", meaning: "For small deformations, stress ∝ strain." },
        { term: "Elastic limit (yield point)", meaning: "Largest stress after which the body still regains its original size." },
      ],
      points: [
        "O–A: proportional (Hooke's law). A–B: elastic but not proportional.",
        "B–D: plastic; unloading leaves a permanent set. D: ultimate tensile strength. E: fracture.",
        "D close to E: brittle (glass). Far apart: ductile (copper).",
        "Elastomers (rubber, aorta tissue): large elastic strain, no Hooke's-law region.",
      ],
      mistakes: [
        "Don't say Hooke's law holds up to the yield point; it holds only to the proportional limit A.",
        "Don't call rubber 'more elastic' than steel in physics.",
        "Don't confuse ultimate strength (D) with fracture point (E).",
      ],
      examTips: [
        "Sketch and label O, A, B, D, E in a long answer.",
        "Distinguish proportional limit from elastic limit.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "stress-strain-curve.p-elastic-limit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The greatest stress up to which a wire returns fully to its original length when the load is removed is called the",
      "options": [
        {
          "text": "proportional stress",
          "feedback": "The proportional limit is where Hooke's law stops; the elastic limit is close to it but is defined by recovery."
        },
        {
          "text": "ultimate stress",
          "feedback": "That is the highest point of the curve, in the plastic region."
        },
        {
          "text": "elastic limit",
          "correct": true,
          "feedback": "Beyond it the wire is permanently stretched."
        },
        {
          "text": "breaking stress",
          "feedback": "Breaking stress is where the wire snaps, far beyond the elastic limit."
        }
      ]
    },
    {
      "id": "stress-strain-curve.p-regions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The stress–strain curve of a metal wire is shown. Describe the main regions and the points A, B, D and E.",
      "modelAnswer": "In the first part the graph is a straight line: stress is proportional to strain and Hooke's law holds, up to the proportional limit.\nUp to the elastic limit (yield point) the wire returns to its original length when the load is removed.\nBeyond the yield point it is in the plastic region, where it is permanently stretched; the stress reaches a maximum (ultimate tensile strength) and then the wire breaks at the fracture point.",
      "figure": {
        "alt": "Stress–strain curve of a metal wire: a straight line from O to A (proportional limit), curving slightly to B (elastic limit / yield point), then rising more slowly to a maximum at D (ultimate tensile strength) and dropping to E, where the wire breaks.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "strain",
              "max": 10
            },
            "y": {
              "label": "stress",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    2,
                    5
                  ]
                ]
              },
              {
                "points": [
                  [
                    2,
                    5
                  ],
                  [
                    2.6,
                    6
                  ],
                  [
                    4,
                    6.6
                  ],
                  [
                    6,
                    7.6
                  ],
                  [
                    7.4,
                    8
                  ],
                  [
                    8.6,
                    7.2
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0,
                  0
                ],
                "text": "O",
                "anchor": "end"
              },
              {
                "at": [
                  2,
                  5
                ],
                "text": "A",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  2.6,
                  6
                ],
                "text": "B",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  7.4,
                  8
                ],
                "text": "D",
                "dot": true
              },
              {
                "at": [
                  8.6,
                  7.2
                ],
                "text": "E",
                "dot": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "stress-strain-curve.p-curve-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Draw and explain the stress–strain curve of a ductile metal wire. Distinguish between ductile and brittle materials.",
      "modelAnswer": "From the origin up to the proportional limit, the curve is a straight line and Hooke's law holds.\nJust beyond this is the elastic limit or yield point; up to here the wire returns to its original length when unloaded.\nBeyond the yield point, a small increase in stress gives a large increase in strain; if unloaded now, the wire keeps a permanent set.\nThe stress reaches its greatest value, the ultimate tensile strength, after which the wire thins at one point and breaks at the fracture point.\nIn ductile materials, like copper, the fracture point is far beyond the elastic limit, so they can be drawn into wires; in brittle materials, like glass, fracture comes soon after the elastic limit."
    },
    {
      "id": "stress-strain-curve.p-ar-ductile",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A ductile metal can be drawn into a thin wire.\n**Reason (R):** Its fracture point is far beyond its elastic limit, so it has a large plastic region.",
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
      "id": "stress-strain-curve.p-case-curve",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The stress–strain curve of a metal wire is shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "stress-strain-curve.p-case-curve-1",
          "question": "Hooke's law is obeyed from O up to",
          "options": [
            {
              "text": "D",
              "feedback": "Far beyond the elastic region."
            },
            {
              "text": "A",
              "correct": true,
              "feedback": "The straight-line part."
            },
            {
              "text": "E",
              "feedback": "That's the breaking point."
            },
            {
              "text": "B",
              "feedback": "After A the line starts to curve."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain-curve.p-case-curve-2",
          "question": "The elastic limit (yield point) is",
          "options": [
            {
              "text": "A",
              "feedback": "A is where proportionality ends."
            },
            {
              "text": "E",
              "feedback": "E is the fracture point."
            },
            {
              "text": "B",
              "correct": true,
              "feedback": "Beyond it, the wire is permanently stretched."
            },
            {
              "text": "D",
              "feedback": "D is the ultimate strength."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain-curve.p-case-curve-3",
          "question": "The ultimate tensile strength corresponds to point",
          "options": [
            {
              "text": "E",
              "feedback": "That's where it breaks."
            },
            {
              "text": "D",
              "correct": true,
              "feedback": "The highest stress."
            },
            {
              "text": "A",
              "feedback": "That's the proportional limit."
            },
            {
              "text": "B",
              "feedback": "That's the yield point."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "stress-strain-curve.p-case-curve-4",
          "question": "If loaded beyond B and unloaded, the wire",
          "options": [
            {
              "text": "contracts below its original length",
              "feedback": "It stays stretched."
            },
            {
              "text": "keeps a permanent extension",
              "correct": true,
              "feedback": "It is in the plastic region."
            },
            {
              "text": "breaks",
              "feedback": "It breaks only at E."
            },
            {
              "text": "returns to its original length",
              "feedback": "Only within the elastic limit."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Stress–strain curve of a metal wire: a straight line from O to A (proportional limit), curving slightly to B (elastic limit / yield point), then rising more slowly to a maximum at D (ultimate tensile strength) and dropping to E, where the wire breaks.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "strain",
              "max": 10
            },
            "y": {
              "label": "stress",
              "max": 10
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    2,
                    5
                  ]
                ]
              },
              {
                "points": [
                  [
                    2,
                    5
                  ],
                  [
                    2.6,
                    6
                  ],
                  [
                    4,
                    6.6
                  ],
                  [
                    6,
                    7.6
                  ],
                  [
                    7.4,
                    8
                  ],
                  [
                    8.6,
                    7.2
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  0,
                  0
                ],
                "text": "O",
                "anchor": "end"
              },
              {
                "at": [
                  2,
                  5
                ],
                "text": "A",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  2.6,
                  6
                ],
                "text": "B",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  7.4,
                  8
                ],
                "text": "D",
                "dot": true
              },
              {
                "at": [
                  8.6,
                  7.2
                ],
                "text": "E",
                "dot": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
