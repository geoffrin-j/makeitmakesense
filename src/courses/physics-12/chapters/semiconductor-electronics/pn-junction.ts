import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pnJunction: Topic = {
  id: "pn-junction",
  title: "The p-n junction",
  summary: "Join p-type and n-type silicon and, within a microsecond, a thin barrier forms at the boundary. That barrier is what makes a diode work.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["On one side of a junction, p-type silicon is full of holes; on the other, n-type silicon is full of free electrons."],
      question: {
        kind: "mcq",
        id: "pn-junction.diffuse",
        question: "What happens first when they're in contact?",
        options: [
          {
            text: "Electrons diffuse into the p side and holes into the n side, where there are fewer of them",
            correct: true,
            feedback: "Yes. Like ink spreading in water, carriers move from high concentration to low concentration: diffusion.",
          },
          { text: "Nothing: each side keeps its carriers", feedback: "The concentration difference drives diffusion across the junction." },
          { text: "Protons move across the junction", feedback: "Nuclei don't move. Electrons and holes do." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When an electron diffuses from n to p, it leaves behind a positively charged **donor ion** (fixed in the crystal) on the n side, and fills a hole on the p side. When a hole diffuses from p to n, it leaves a negative **acceptor ion** behind.",
        "So a thin layer of fixed positive charge builds up on the n side and of fixed negative charge on the p side. This layer has almost no free carriers: the **depletion region**.",
      ],
    },
    {
      type: "name-it",
      term: "Depletion region and barrier potential",
      statement:
        "The **depletion region** is the thin layer (about 0.1 μm thick) on both sides of the junction, emptied of free carriers and containing immobile ions. Its charges create an electric field from n to p, and a potential difference across it, the **barrier potential** (about 0.7 V for Si, 0.3 V for Ge), which opposes further diffusion of majority carriers.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pn-junction.drift",
        question: "The junction field points from n to p. Which carriers does it sweep across the junction?",
        options: [
          {
            text: "Minority carriers: electrons from p to n and holes from n to p (drift)",
            correct: true,
            feedback: "Yes. The field drives minority carriers across, opposite to the diffusion of majority carriers.",
          },
          { text: "Majority carriers, helping diffusion", feedback: "It opposes the majority carriers' diffusion." },
          { text: "No carriers", feedback: "It drives the minority carriers: the drift current." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Diffusion current flows from p to n; the **drift current** flows from n to p. As the depletion layer grows, diffusion falls and drift rises until they are **equal**. Then there's no net current: the junction is in equilibrium.",
      ],
    },
    {
      type: "trap",
      messages: ["A student connects a voltmeter across an unconnected p-n junction to measure its 0.7 V barrier potential."],
      question: {
        kind: "mcq",
        id: "pn-junction.voltmeter",
        question: "What does the voltmeter read?",
        options: [
          {
            text: "Zero: contact potentials at the metal leads cancel the barrier potential",
            correct: true,
            feedback: "Yes. The barrier can't drive a current round an external circuit; otherwise a diode would be a free battery.",
          },
          { text: "0.7 V", feedback: "If it did, the junction would deliver energy for nothing. The contacts cancel it." },
          { text: "It fluctuates wildly", feedback: "It reads zero." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "pn-junction.explain",
      prompt: "Explain how the depletion region and barrier potential are formed at a p-n junction.",
      modelAnswer:
        "When p- and n-type regions are joined, electrons diffuse from the n side (high concentration) to the p side, and holes diffuse from the p side to the n side. Each electron leaving the n side leaves behind a fixed positive donor ion, and each hole leaving the p side leaves a fixed negative acceptor ion. So a thin layer near the junction loses its free carriers and contains fixed charges: the depletion region. These charges set up an electric field from n to p and a potential difference, the barrier potential, which opposes further diffusion of majority carriers. Equilibrium is reached when the drift current of minority carriers due to this field equals the diffusion current.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "pn-junction.exam-barrier",
          question: "What is the approximate barrier potential of a silicon p-n junction?",
          modelAnswer: "About 0.7 V.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "pn-junction.exam-ar-carriers",
          question:
            "**Assertion (A):** The depletion region contains almost no free charge carriers.\n**Reason (R):** The depletion region contains immobile donor and acceptor ions.",
          options: ar(1, [
            "Both are true, but the ions being immobile isn't why the region lacks free carriers (carriers diffused away and recombined).",
            "Correct. Both are true, but R doesn't explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pn-junction.exam-currents",
          question: "Distinguish between diffusion current and drift current at a p-n junction.",
          modelAnswer: "Diffusion current is due to majority carriers moving from the region of higher to lower concentration (electrons n → p, holes p → n).\nDrift current is due to minority carriers swept across by the junction's electric field; in equilibrium the two are equal and opposite.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "pn-junction.exam-field",
          question: "The direction of the electric field in the depletion region is:",
          options: [
            { text: "from n to p", correct: true, feedback: "Yes: from the positive donor ions to the negative acceptor ions." },
            { text: "from p to n", feedback: "The n side holds positive ions; the field points from + to −." },
            { text: "along the junction", feedback: "It's across the junction, from n to p." },
            { text: "there is no field", feedback: "The fixed ions produce a strong field." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Depletion region", meaning: "The thin layer at a p-n junction emptied of free carriers, containing immobile ions." },
        { term: "Barrier potential", meaning: "The potential difference across the depletion region that opposes diffusion of majority carriers (Si ≈ 0.7 V, Ge ≈ 0.3 V)." },
      ],
      points: [
        "Diffusion: majority carriers cross; leave + donor ions on n side, − acceptor ions on p side.",
        "Junction field from n to p drives minority carriers: drift current.",
        "Equilibrium: diffusion current = drift current; no net current.",
        "Depletion width ≈ 0.1 μm.",
      ],
      mistakes: ["Don't say the barrier potential can be measured with a voltmeter."],
      examTips: ["Draw the junction with the ions, the depletion region and the field direction."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pn-junction.p-ar-depletion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The depletion region of a p-n junction has very few free charge carriers.\n**Reason (R):** Silicon has four valence electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the valence count doesn't explain the depletion region."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "pn-junction.p-formation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain the formation of the depletion region at a p-n junction.",
      "modelAnswer": "When p- and n-type regions are joined, electrons diffuse from the n side to the p side and holes from the p side to the n side.\nThis leaves fixed positive donor ions on the n side and fixed negative acceptor ions on the p side near the junction.\nThis layer, emptied of free carriers, is the depletion region; its charges set up a barrier potential that opposes further diffusion."
    },
    {
      "id": "pn-junction.p-junction-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the processes of diffusion and drift at a p-n junction and how the depletion region and barrier potential are set up. What happens at equilibrium?",
      "modelAnswer": "When p- and n-type materials are joined, majority carriers diffuse across the junction: electrons from n to p and holes from p to n.\nThey leave behind immobile positive donor ions on the n side and negative acceptor ions on the p side, forming a depletion region with no free carriers.\nThese ions set up an electric field from n to p, giving a barrier potential (about 0.7 V for Si) that opposes further diffusion.\nThe same field sweeps minority carriers across the junction: the drift current.\nAt equilibrium the diffusion current equals the drift current, so there is no net current across the junction."
    },
    {
      "id": "pn-junction.p-field-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The electric field in the depletion region of an unbiased p-n junction points",
      "options": [
        {
          "text": "from p to n",
          "feedback": "The n side has the positive ions."
        },
        {
          "text": "from n to p",
          "correct": true,
          "feedback": "From + donor ions to − acceptor ions."
        },
        {
          "text": "along the junction",
          "feedback": "Across it."
        },
        {
          "text": "nowhere: there is no field",
          "feedback": "There is a strong field."
        }
      ]
    },
    {
      "id": "pn-junction.p-barrier",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the barrier potential of a p-n junction? Give its approximate value for silicon and germanium.",
      "modelAnswer": "The barrier potential is the potential difference across the depletion region, set up by the fixed ions, which opposes diffusion of majority carriers.\nIt is about 0.7 V for silicon and about 0.3 V for germanium."
    },
    {
      "id": "pn-junction.p-drift-diff",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Distinguish between diffusion current and drift current in a p-n junction. What is the net current at equilibrium?",
      "modelAnswer": "Diffusion current is due to majority carriers moving from regions of high concentration to low: electrons from n to p and holes from p to n.\nDrift current is due to minority carriers being swept across the junction by the electric field of the depletion region.\nAt equilibrium the two currents are equal and opposite, so the net current is zero."
    },
    {
      "id": "pn-junction.p-case-junction",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A p-n junction is formed in silicon. Electrons diffuse from the n side to the p side and holes the other way, until a depletion region about 0.1 μm wide forms with a barrier potential of about 0.7 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "pn-junction.p-case-junction-1",
          "question": "The fixed charges on the n side of the depletion region are",
          "options": [
            {
              "text": "holes",
              "feedback": "The ions are fixed."
            },
            {
              "text": "negative acceptor ions",
              "feedback": "Those are on the p side."
            },
            {
              "text": "free electrons",
              "feedback": "They have diffused away."
            },
            {
              "text": "positive donor ions",
              "correct": true,
              "feedback": "Electrons left; positive ions stay."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pn-junction.p-case-junction-2",
          "question": "The barrier potential",
          "options": [
            {
              "text": "can light a bulb",
              "feedback": "It can't drive an external current."
            },
            {
              "text": "opposes further diffusion of majority carriers",
              "correct": true,
              "feedback": "It's a barrier."
            },
            {
              "text": "is zero at equilibrium",
              "feedback": "It's about 0.7 V."
            },
            {
              "text": "helps majority carriers cross",
              "feedback": "It opposes them."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pn-junction.p-case-junction-3",
          "question": "The electric field in the depletion region (0.7 V across 0.1 μm) is about",
          "options": [
            {
              "text": "0.07 V/m",
              "feedback": "Divide by 10⁻⁷ m."
            },
            {
              "text": "7 V/m",
              "feedback": "0.1 μm = 10⁻⁷ m."
            },
            {
              "text": "7 × 10⁶ V/m",
              "correct": true,
              "feedback": "0.7/10⁻⁷."
            },
            {
              "text": "7 × 10³ V/m",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "pn-junction.p-case-junction-4",
          "question": "At equilibrium",
          "options": [
            {
              "text": "a steady current flows",
              "feedback": "Net current is zero."
            },
            {
              "text": "only drift current flows",
              "feedback": "They balance."
            },
            {
              "text": "diffusion current equals drift current",
              "correct": true,
              "feedback": "No net current."
            },
            {
              "text": "only diffusion current flows",
              "feedback": "Drift balances it."
            }
          ]
        }
      ]
    },
    {
      "id": "pn-junction.p-pn-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain, with the help of a diagram (description), the formation of a p-n junction, the depletion region and the barrier potential. Why can't the barrier potential be measured with a voltmeter?",
      "modelAnswer": "When p- and n-type silicon are joined, electrons diffuse from n to p and holes from p to n because of the difference in concentration.\nPositive donor ions are left uncovered on the n side and negative acceptor ions on the p side; this thin layer with no free carriers is the depletion region.\nThe fixed charges create an electric field from n to p and a barrier potential (about 0.7 V for Si) that opposes further diffusion, while sweeping minority carriers across (drift).\nAt equilibrium diffusion and drift currents are equal.\nA voltmeter reads zero because the contact potentials where the metal leads join the semiconductor cancel the barrier potential; otherwise the junction would be a source of free energy."
    },
    {
      "id": "pn-junction.p-reverse-width",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "As the reverse bias on a diode is increased (below breakdown), the depletion layer",
      "options": [
        {
          "text": "is unchanged",
          "feedback": "It widens."
        },
        {
          "text": "vanishes",
          "feedback": "It widens."
        },
        {
          "text": "narrows",
          "feedback": "That's forward bias."
        },
        {
          "text": "widens",
          "correct": true,
          "feedback": "The barrier grows: V₀ + V."
        }
      ]
    },
    {
      "id": "pn-junction.p-ar-bias-width",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Forward bias reduces the width of the depletion region.\n**Reason (R):** Silicon diodes have a higher threshold voltage than germanium diodes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A (the applied voltage opposes the barrier)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "pn-junction.p-field-calc",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A silicon p-n junction has a depletion region 0.5 μm wide and a barrier potential of 0.7 V. Estimate the electric field in the depletion region.",
      "modelAnswer": "E ≈ V/d = 0.7/(0.5 × 10⁻⁶).\nSo E ≈ 1.4 × 10⁶ V/m, directed from the n side to the p side."
    },
    {
      "id": "pn-junction.p-voltmeter",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is the depletion region of a p-n junction free of mobile charges? Why can't its barrier potential drive a current through an external circuit?",
      "modelAnswer": "Majority carriers near the junction have diffused across and recombined, so only immobile ions remain in the depletion region.\nThe barrier potential is an equilibrium property: it exactly stops further net diffusion.\nWhen leads are connected, contact potentials at the metal–semiconductor joins cancel it, so no external current flows; otherwise a diode would supply energy for nothing."
    },
    {
      "id": "pn-junction.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain the effect of forward and reverse bias on the barrier potential, the width of the depletion region and the currents of majority and minority carriers in a p-n junction.",
      "modelAnswer": "In equilibrium the barrier potential V₀ balances diffusion of majority carriers against drift of minority carriers.\nIn forward bias the applied voltage V opposes V₀, so the barrier falls to V₀ − V and the depletion region narrows.\nMajority carriers then diffuse across in large numbers, giving a large forward current that rises steeply above the threshold.\nIn reverse bias the barrier rises to V₀ + V and the depletion region widens, so diffusion of majority carriers almost stops.\nOnly the small drift current of minority carriers remains, nearly independent of the voltage until breakdown."
    },
  ],
  // practice-bank:end
};
