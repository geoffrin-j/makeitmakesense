import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ferromagnetism: Topic = {
  id: "ferromagnetism",
  title: "Ferromagnetism",
  summary: "Iron, cobalt and nickel are thousands of times more magnetic than anything else. The secret is domains: regions where billions of atomic magnets already point the same way.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An iron nail isn't a magnet, yet every one of its atoms is a tiny magnet, and neighbouring atoms line up with each other."],
      question: {
        kind: "mcq",
        id: "ferromagnetism.nail",
        question: "Why isn't the nail a magnet, then?",
        options: [
          {
            text: "It's divided into domains magnetised in different directions, which cancel overall",
            correct: true,
            feedback: "Yes. Each domain is strongly magnetised, but they point every which way.",
          },
          { text: "Its atoms point randomly, like a paramagnet's", feedback: "Within a domain, they're all aligned." },
          { text: "Iron isn't magnetic until it's heated", feedback: "Heating actually destroys ferromagnetism." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ferromagnetism",
      statement:
        "Ferromagnetic materials are strongly magnetised along an applied field. Their susceptibility is very large and positive (μᵣ in the hundreds or thousands), and they are strongly attracted towards stronger fields. Examples: iron, cobalt, nickel, gadolinium and many alloys.",
    },
    {
      type: "chat",
      messages: [
        "In a ferromagnet, neighbouring atomic moments line up with each other spontaneously. They do this in regions called **domains**, typically about 1 mm across and containing around 10¹¹ atoms.",
        "In an unmagnetised sample, domains point in random directions. In an applied field, domains aligned with the field grow at the expense of the others, and some turn to line up. The material becomes strongly magnetised.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ferromagnetism.hot",
        question: "What happens to a ferromagnet heated to a high enough temperature?",
        options: [
          {
            text: "Its domain structure breaks up and it becomes paramagnetic",
            correct: true,
            feedback: "Yes. Thermal agitation overcomes the alignment within domains.",
          },
          { text: "It becomes even more strongly magnetic", feedback: "Heat disrupts the alignment." },
          { text: "It becomes diamagnetic", feedback: "It becomes paramagnetic." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Hard and soft ferromagnets",
      statement:
        "**Hard** ferromagnets (such as alnico, an alloy of aluminium, nickel, cobalt and iron) keep their magnetisation after the field is removed: they make **permanent magnets**. **Soft** ferromagnets (such as soft iron) lose their magnetisation when the field is removed: they suit **electromagnets** and transformer cores.",
    },
    {
      type: "trap",
      messages: ["An engineer is building an electromagnet for a scrapyard crane that must drop its load when switched off."],
      question: {
        kind: "mcq",
        id: "ferromagnetism.crane",
        question: "Which core should it have?",
        options: [
          { text: "Soft iron, which loses its magnetisation when the current stops", correct: true, feedback: "Yes. The load drops as soon as the current is switched off." },
          { text: "Alnico, as it's strongly magnetic", feedback: "It would stay magnetised and hold the scrap." },
          { text: "Copper", feedback: "Copper isn't ferromagnetic." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ferromagnetism.explain",
      prompt: "Explain ferromagnetism using the domain theory, and distinguish between hard and soft ferromagnetic materials.",
      modelAnswer:
        "In a ferromagnetic material, neighbouring atomic magnetic moments interact so strongly that they align spontaneously in small regions called domains, each containing about 10¹¹ atoms. In an unmagnetised sample, the domains are oriented randomly and their moments cancel. In an applied field, domains aligned with the field grow and others rotate towards it, so the sample becomes strongly magnetised, with a very large susceptibility. Hard ferromagnets such as alnico retain their magnetisation after the field is removed and are used for permanent magnets. Soft ferromagnets such as soft iron lose it when the field is removed and are used for electromagnets and transformer cores. Above a certain temperature, a ferromagnet becomes paramagnetic.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ferromagnetism.exam-perm",
          question: "Name a material suitable for a permanent magnet.",
          modelAnswer: "Alnico (or steel): a hard ferromagnet that keeps its magnetisation.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ferromagnetism.exam-ar-core",
          question:
            "**Assertion (A):** Soft iron is used for the cores of electromagnets.\n**Reason (R):** Soft iron is a diamagnetic material.",
          options: ar(2, [
            "R is false: soft iron is ferromagnetic.",
            "R is false.",
            "Correct. A is true; R is false. Soft iron is a soft ferromagnet.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ferromagnetism.exam-domain",
          question: "What is a magnetic domain? What happens to the domains when a ferromagnetic material is placed in a magnetic field?",
          modelAnswer: "A domain is a small region of a ferromagnet in which the atomic magnetic moments are all aligned in the same direction.\nIn a field, domains aligned with the field grow at the expense of others, and some domains rotate to line up, so the material is strongly magnetised.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ferromagnetism.exam-order",
          question: "Arrange by susceptibility, smallest first: copper, aluminium, iron.",
          options: [
            { text: "copper, aluminium, iron", correct: true, feedback: "Yes. Diamagnetic (χ < 0), paramagnetic (small χ > 0), ferromagnetic (χ ≫ 1)." },
            { text: "aluminium, copper, iron", feedback: "Copper's χ is negative." },
            { text: "iron, aluminium, copper", feedback: "Iron's is the largest." },
            { text: "copper, iron, aluminium", feedback: "Iron is ferromagnetic." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Ferromagnetic: χ very large and positive; μᵣ ~ 10³; strongly attracted; Fe, Co, Ni, Gd.",
        "Domains (~1 mm, ~10¹¹ atoms) aligned within, random overall.",
        "Field: aligned domains grow, others rotate.",
        "Hard (alnico): permanent magnets. Soft (soft iron): electromagnets, transformer cores.",
        "High enough temperature: becomes paramagnetic.",
      ],
      mistakes: ["Soft iron is ferromagnetic, not diamagnetic."],
      examTips: ["Match the material to the use: does it need to keep its magnetism?"],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ferromagnetism.p-ar-iron",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Iron is strongly attracted by a magnet.\n**Reason (R):** Iron is a diamagnetic material.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: iron is ferromagnetic."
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
      "id": "ferromagnetism.p-magnets-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A workshop uses two kinds of magnet. A scrapyard crane uses an electromagnet with a soft iron core. A loudspeaker uses a permanent magnet made of alnico.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ferromagnetism.p-magnets-e-1",
          "question": "Iron, cobalt and nickel are",
          "options": [
            {
              "text": "diamagnetic",
              "feedback": "They're strongly attracted."
            },
            {
              "text": "ferromagnetic",
              "correct": true,
              "feedback": "Very large positive χ."
            },
            {
              "text": "non-magnetic",
              "feedback": "They're strongly magnetic."
            },
            {
              "text": "paramagnetic",
              "feedback": "Their χ is far larger."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ferromagnetism.p-magnets-e-2",
          "question": "Soft iron is chosen for the crane because it",
          "options": [
            {
              "text": "conducts electricity well",
              "feedback": "The point is its magnetic behaviour."
            },
            {
              "text": "is diamagnetic",
              "feedback": "It's ferromagnetic."
            },
            {
              "text": "loses its magnetisation when the current is switched off",
              "correct": true,
              "feedback": "So the scrap drops."
            },
            {
              "text": "keeps its magnetisation permanently",
              "feedback": "That's a hard ferromagnet."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ferromagnetism.p-magnets-e-3",
          "question": "Alnico suits a permanent magnet because it",
          "options": [
            {
              "text": "loses its magnetisation easily",
              "feedback": "That's soft iron."
            },
            {
              "text": "is paramagnetic",
              "feedback": "It's ferromagnetic."
            },
            {
              "text": "has χ = −1",
              "feedback": "That's a superconductor."
            },
            {
              "text": "keeps its magnetisation after the field is removed",
              "correct": true,
              "feedback": "It's a hard ferromagnet."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ferromagnetism.p-magnets-e-4",
          "question": "If the alnico magnet is heated strongly, it",
          "options": [
            {
              "text": "is unaffected",
              "feedback": "Ferromagnetism depends on temperature."
            },
            {
              "text": "becomes a stronger magnet",
              "feedback": "Heat disturbs the alignment."
            },
            {
              "text": "loses its magnetisation as its domains break up",
              "correct": true,
              "feedback": "It becomes paramagnetic."
            },
            {
              "text": "becomes diamagnetic",
              "feedback": "It becomes paramagnetic."
            }
          ]
        }
      ]
    },
    {
      "id": "ferromagnetism.p-transformer-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is soft iron used for transformer cores and electromagnets rather than steel?",
      "modelAnswer": "Soft iron has a very high permeability, so it concentrates the magnetic field strongly.\nIt is a soft ferromagnet, so it loses its magnetisation easily when the current changes or stops."
    },
    {
      "id": "ferromagnetism.p-domains-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain ferromagnetism using the domain picture. Distinguish between hard and soft ferromagnets, giving one use of each. What happens to a ferromagnet at high temperature?",
      "modelAnswer": "In a ferromagnet, neighbouring atomic magnetic moments align spontaneously in small regions called domains, each with about 10¹¹ atoms.\nIn an unmagnetised sample, the domains point randomly and cancel; in an applied field, aligned domains grow and others rotate, so the material becomes strongly magnetised.\nHard ferromagnets, such as alnico, keep their magnetisation when the field is removed and are used for permanent magnets.\nSoft ferromagnets, such as soft iron, lose their magnetisation when the field is removed and are used in electromagnets and transformer cores.\nAt a high enough temperature, the domain structure breaks up and the material becomes paramagnetic."
    },
    {
      "id": "ferromagnetism.p-ar-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A ferromagnet loses its ferromagnetism when heated strongly.\n**Reason (R):** Thermal agitation breaks up the alignment of atomic moments within domains.",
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
  ],
  // practice-bank:end
};
