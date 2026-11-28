import type { Topic } from "../../schema";
import { ar } from "../shared";

export const diaPara: Topic = {
  id: "dia-para",
  title: "Diamagnetism and paramagnetism",
  summary: "Every material responds to a magnetic field, usually very weakly. Some are gently pushed out of a strong field; others are gently pulled in.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A frog has been levitated in a very strong magnetic field (about 16 T). Frogs are mostly water."],
      question: {
        kind: "mcq",
        id: "dia-para.frog",
        question: "What does this tell you about water?",
        options: [
          {
            text: "It is weakly repelled by a magnetic field: it's diamagnetic",
            correct: true,
            feedback: "Yes. The repulsion is tiny, but a huge field can balance gravity.",
          },
          { text: "It's strongly attracted, like iron", feedback: "Attraction would pull the frog into the magnet." },
          { text: "It's not affected by magnetic fields at all", feedback: "It's affected weakly: enough to float in a very strong field." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Diamagnetism",
      statement:
        "Diamagnetic materials are weakly magnetised **opposite** to the applied field. Their susceptibility is small and negative (χ about −10⁻⁵), so μᵣ is slightly less than 1. They move from stronger to weaker regions of a field. Examples: bismuth, copper, lead, silicon, water, nitrogen, sodium chloride.",
    },
    {
      type: "chat",
      messages: [
        "Why? In these atoms, the electrons' orbital moments cancel, so the atom has no net moment. An applied field speeds up electrons orbiting one way and slows those orbiting the other way, leaving a small net moment **opposing** the field.",
        "Every material has this effect, but it's usually hidden by stronger effects. A **superconductor** is a perfect diamagnet: χ = −1, and it expels the field completely (the Meissner effect).",
      ],
    },
    {
      type: "name-it",
      term: "Paramagnetism",
      statement:
        "Paramagnetic materials are weakly magnetised **along** the applied field. Their susceptibility is small and positive (about 10⁻⁵ to 10⁻³), so μᵣ is slightly more than 1. They move from weaker to stronger regions of a field. Examples: aluminium, sodium, calcium, oxygen, copper chloride.",
    },
    {
      type: "chat",
      messages: [
        "Here each atom has a permanent magnetic moment. Without a field, thermal motion keeps them pointing randomly, so M = 0.",
        "A field tends to line them up, but thermal agitation fights it, so only a small fraction align. Lowering the temperature or strengthening the field increases the alignment.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dia-para.lines",
        question: "When a paramagnetic rod is placed in a uniform field, the field lines:",
        options: [
          { text: "crowd slightly into the rod", correct: true, feedback: "Yes. μᵣ > 1 concentrates the field a little." },
          { text: "are pushed slightly out of the rod", feedback: "That's a diamagnet." },
          { text: "are completely expelled", feedback: "That's a superconductor." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says diamagnetic materials have no magnetic properties at all."],
      question: {
        kind: "mcq",
        id: "dia-para.none",
        question: "What's wrong with this?",
        options: [
          {
            text: "They are magnetised, but weakly and opposite to the field, so they're repelled",
            correct: true,
            feedback: "Yes. χ is small but negative, not zero.",
          },
          { text: "Nothing: χ = 0 for them", feedback: "χ is about −10⁻⁵, not zero." },
          { text: "They're actually strongly attracted", feedback: "They're weakly repelled." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "dia-para.explain",
      prompt: "Distinguish between diamagnetic and paramagnetic materials, giving the origin of each behaviour.",
      modelAnswer:
        "In diamagnetic materials, the atoms have no net magnetic moment. An applied field alters the orbital motion of the electrons, inducing a small moment opposite to the field, so the susceptibility is small and negative and μᵣ is slightly less than 1. They are weakly repelled and move from stronger to weaker parts of a field; examples are bismuth, copper and water. In paramagnetic materials, each atom has a permanent magnetic moment; an applied field partly aligns these moments against thermal agitation, giving a small positive susceptibility and μᵣ slightly greater than 1. They are weakly attracted and move towards stronger fields; examples are aluminium, sodium and oxygen.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dia-para.exam-super",
          question: "What is the susceptibility of a superconductor?",
          modelAnswer: "χ = −1: it is a perfect diamagnet.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dia-para.exam-ar-temp",
          question:
            "**Assertion (A):** The magnetisation of a paramagnetic sample increases when it is cooled, in the same field.\n**Reason (R):** At lower temperatures there is less thermal agitation to disturb the alignment of atomic dipoles.",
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
          id: "dia-para.exam-move",
          question: "A diamagnetic and a paramagnetic rod are each hung between the poles of a strong magnet. How does each settle? Explain.",
          modelAnswer: "The paramagnetic rod lines up along the field, since it is pulled towards the stronger field near the poles.\nThe diamagnetic rod settles across the field, since it is pushed away from the stronger field near the poles.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dia-para.exam-mur",
          question: "A material has μᵣ = 0.99998. It is:",
          options: [
            { text: "diamagnetic", correct: true, feedback: "Yes. μᵣ < 1 means χ < 0." },
            { text: "paramagnetic", feedback: "Paramagnets have μᵣ slightly above 1." },
            { text: "ferromagnetic", feedback: "Ferromagnets have μᵣ ≫ 1." },
            { text: "a superconductor", feedback: "That would be μᵣ = 0." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Diamagnetic: χ small, negative; μᵣ < 1; repelled; Bi, Cu, H₂O, N₂.",
        "Paramagnetic: χ small, positive; μᵣ > 1; attracted; Al, Na, O₂.",
        "Superconductor: χ = −1, expels the field (Meissner effect).",
        "Paramagnetic alignment increases at low temperature and in strong fields.",
      ],
      mistakes: ["Diamagnetism isn't 'no magnetism': χ is negative."],
      examTips: ["Explain each with atomic moments: none (dia) or permanent but random (para)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dia-para.p-bismuth",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is diamagnetic?",
      "options": [
        {
          "text": "Oxygen",
          "feedback": "Paramagnetic."
        },
        {
          "text": "Aluminium",
          "feedback": "Paramagnetic."
        },
        {
          "text": "Iron",
          "feedback": "Ferromagnetic."
        },
        {
          "text": "Bismuth",
          "correct": true,
          "feedback": "χ is small and negative."
        }
      ]
    },
    {
      "id": "dia-para.p-classify-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How do diamagnetic, paramagnetic and ferromagnetic materials differ in susceptibility and in their behaviour in a non-uniform field?",
      "modelAnswer": "Diamagnetic materials have a small negative susceptibility and move from stronger to weaker regions of a field.\nParamagnetic materials have a small positive susceptibility and are weakly drawn towards stronger regions.\nFerromagnetic materials have a very large positive susceptibility and are strongly attracted towards stronger regions."
    },
    {
      "id": "dia-para.p-levitate-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A small magnet placed above a cooled superconducting disc floats in mid-air. The superconductor pushes the magnetic field out of itself completely, behaving as a perfect diamagnet.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dia-para.p-levitate-e-1",
          "question": "The susceptibility of a superconductor is",
          "options": [
            {
              "text": "very large and positive",
              "feedback": "That's a ferromagnet."
            },
            {
              "text": "+1",
              "feedback": "It's negative."
            },
            {
              "text": "−1",
              "correct": true,
              "feedback": "Perfect diamagnet."
            },
            {
              "text": "0",
              "feedback": "That's vacuum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-levitate-e-2",
          "question": "Its relative permeability is",
          "options": [
            {
              "text": "−1",
              "feedback": "μᵣ = 1 + χ."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "μᵣ = 1 + χ = 0."
            },
            {
              "text": "2",
              "feedback": "χ is −1."
            },
            {
              "text": "1",
              "feedback": "μᵣ = 1 + (−1)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-levitate-e-3",
          "question": "The expulsion of the field from a superconductor is called",
          "options": [
            {
              "text": "the Meissner effect",
              "correct": true,
              "feedback": "Perfect diamagnetism."
            },
            {
              "text": "magnetisation",
              "feedback": "The name is the Meissner effect."
            },
            {
              "text": "Lenz's law",
              "feedback": "That's about induced currents."
            },
            {
              "text": "ferromagnetism",
              "feedback": "That's strong attraction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-levitate-e-4",
          "question": "An ordinary diamagnetic material in a non-uniform field",
          "options": [
            {
              "text": "moves strongly towards the stronger region",
              "feedback": "That's a ferromagnet."
            },
            {
              "text": "floats in any field",
              "feedback": "Only very strong fields can levitate it."
            },
            {
              "text": "moves weakly from the stronger to the weaker region",
              "correct": true,
              "feedback": "χ is small and negative."
            },
            {
              "text": "doesn't respond at all",
              "feedback": "It's weakly repelled."
            }
          ]
        }
      ]
    },
    {
      "id": "dia-para.p-origin-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the origin of diamagnetism, paramagnetism and ferromagnetism in terms of atomic magnetic moments. Give one example of each.",
      "modelAnswer": "In diamagnetic materials the atoms have no net magnetic moment; an applied field alters the electrons' orbital motion and induces a small moment opposite to the field.\nSo diamagnets have a small negative susceptibility and are weakly repelled; bismuth is an example.\nIn paramagnetic materials each atom has a permanent moment; a field partly aligns these against thermal agitation, giving a small positive susceptibility; aluminium is an example.\nIn ferromagnetic materials, neighbouring atomic moments align spontaneously in domains.\nA field makes aligned domains grow and others rotate, giving a very large susceptibility; iron is an example."
    },
    {
      "id": "dia-para.p-ar-weak",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A diamagnetic rod in a non-uniform field moves towards the weaker part of the field.\n**Reason (R):** A diamagnetic material is magnetised opposite to the applied field.",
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
      "id": "dia-para.p-super",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For a superconductor, the susceptibility and relative permeability are",
      "options": [
        {
          "text": "0 and 1",
          "feedback": "That's vacuum."
        },
        {
          "text": "1 and 2",
          "feedback": "Superconductors repel fields."
        },
        {
          "text": "−1 and 1",
          "feedback": "μᵣ = 1 + χ."
        },
        {
          "text": "−1 and 0",
          "correct": true,
          "feedback": "Perfect diamagnet."
        }
      ]
    },
    {
      "id": "dia-para.p-saturate-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why the magnetisation of a paramagnetic sample increases when the applied field is increased or the temperature is lowered. What is the largest magnetisation it can reach?",
      "modelAnswer": "Each atom of a paramagnet has a permanent magnetic moment; the applied field tends to align these, while thermal agitation tends to randomise them.\nA stronger field increases the aligning effect, and a lower temperature reduces the disordering effect, so in either case more moments line up and M increases.\nWhen all the atomic moments are aligned, the magnetisation reaches its largest (saturation) value, equal to the number of atoms per unit volume times each atom's moment."
    },
    {
      "id": "dia-para.p-sorting-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Three samples have susceptibilities: A, −2 × 10⁻⁵; B, 5 × 10⁻⁴; C, 3000. Each is hung as a small rod between the poles of a strong magnet.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dia-para.p-sorting-d-1",
          "question": "Sample A is",
          "options": [
            {
              "text": "diamagnetic",
              "correct": true,
              "feedback": "Small negative χ."
            },
            {
              "text": "ferromagnetic",
              "feedback": "χ is tiny."
            },
            {
              "text": "paramagnetic",
              "feedback": "χ is negative."
            },
            {
              "text": "a superconductor",
              "feedback": "That would be χ = −1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-sorting-d-2",
          "question": "Sample B is",
          "options": [
            {
              "text": "paramagnetic",
              "correct": true,
              "feedback": "Small positive χ."
            },
            {
              "text": "non-magnetic",
              "feedback": "It responds weakly."
            },
            {
              "text": "diamagnetic",
              "feedback": "χ is positive."
            },
            {
              "text": "ferromagnetic",
              "feedback": "χ is small."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-sorting-d-3",
          "question": "The rod that settles across the field (perpendicular to it) is",
          "options": [
            {
              "text": "B",
              "feedback": "B lines up along the field."
            },
            {
              "text": "A",
              "correct": true,
              "feedback": "Diamagnets avoid the strong field near the poles."
            },
            {
              "text": "none of them",
              "feedback": "The diamagnet settles across."
            },
            {
              "text": "C",
              "feedback": "C lines up strongly along the field."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dia-para.p-sorting-d-4",
          "question": "For sample C, μᵣ is about",
          "options": [
            {
              "text": "2999",
              "feedback": "Add 1."
            },
            {
              "text": "3000²",
              "feedback": "μᵣ = 1 + χ."
            },
            {
              "text": "1.003",
              "feedback": "χ is 3000, not 0.003."
            },
            {
              "text": "3001",
              "correct": true,
              "feedback": "1 + χ."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
