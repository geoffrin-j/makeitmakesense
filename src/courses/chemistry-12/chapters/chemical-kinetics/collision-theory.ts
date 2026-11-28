import type { Topic } from "../../schema";
import { ar } from "../shared";

export const collisionTheory: Topic = {
  id: "collision-theory",
  title: "Collision theory",
  summary: "Billions of collisions happen every second in a gas, yet most reactions are slow. A collision only counts if the molecules hit hard enough and the right way round.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["In a gas at room temperature, each molecule collides with others about 10⁹ times a second. If every collision gave products, almost every gas reaction would be over in a fraction of a second."],
      question: {
        kind: "mcq",
        id: "collision-theory.most-fail",
        question: "So why are many gas reactions slow?",
        options: [
          {
            text: "Most collisions don't have enough energy or the right orientation to react",
            correct: true,
            feedback: "Yes. Only a tiny fraction of collisions are effective.",
          },
          { text: "Gas molecules rarely collide", feedback: "They collide extremely often. The problem is that most collisions are ineffective." },
          { text: "Collisions only happen at high pressure", feedback: "They happen all the time, at any pressure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Collision theory** (Max Trautz and William Lewis, 1916–18) treats molecules as hard spheres. A reaction happens only when molecules collide.",
        "The number of collisions per second per unit volume is the **collision frequency**, $Z$. But two conditions must also hold: enough energy (at least the **threshold energy**), and proper **orientation**.",
      ],
    },
    {
      type: "name-it",
      term: "Effective collisions",
      statement:
        "Collisions in which molecules collide with sufficient kinetic energy (the **threshold energy** = activation energy + energy of the reacting molecules) **and** proper orientation, so that old bonds break and new bonds form, are called **effective collisions**. Taking energy into account, Rate $= Z_{\\ce{AB}}\\,e^{-E_a/RT}$. Including orientation through a **probability (steric) factor** $P$: Rate $= P\\,Z_{\\ce{AB}}\\,e^{-E_a/RT}$.",
    },
    {
      type: "predict",
      messages: ["$\\ce{CH3Br + OH- -> CH3OH + Br-}$. An OH⁻ ion hits CH₃Br with plenty of energy, but strikes the bromine end."],
      question: {
        kind: "mcq",
        id: "collision-theory.orientation",
        question: "Does it react?",
        options: [
          {
            text: "No: OH⁻ must approach the carbon from the side opposite bromine",
            correct: true,
            feedback: "Yes. Energy alone isn't enough; the orientation has to let the new C–O bond form as C–Br breaks.",
          },
          { text: "Yes: enough energy always means reaction", feedback: "Orientation matters too. Hitting the wrong end just bounces off." },
          { text: "Yes, but it gives a different product", feedback: "With wrong orientation, no product forms." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compare with Arrhenius: $k = A\\,e^{-E_a/RT}$. Collision theory explains what $A$ means: it's related to the collision frequency $Z$ (and the steric factor $P$).",
        "Collision theory works well for simple molecules (atoms, small molecules), but it treats molecules as hard spheres and ignores their structure, so it fits complex molecules less well.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Raising the temperature speeds up a reaction mainly because molecules collide more often.\""],
      question: {
        kind: "mcq",
        id: "collision-theory.temp",
        question: "What's the main reason, according to collision theory?",
        options: [
          {
            text: "A much larger fraction of collisions have energy ≥ the threshold energy",
            correct: true,
            feedback: "Yes. Collision frequency rises only slightly; the e^(−Ea/RT) factor rises steeply.",
          },
          { text: "Collision frequency doubles every 10 K", feedback: "It rises only a few per cent per 10 K." },
          { text: "Molecules get better orientated when hot", feedback: "Orientation (P) doesn't change much with temperature." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For a reaction with Eₐ = 50 kJ mol⁻¹, what fraction of collisions have enough energy at 300 K, and at 310 K? (R = 8.314 J K⁻¹ mol⁻¹)",
      steps: [
        "At 300 K: $e^{-E_a/RT} = e^{-50\\,000/(8.314 \\times 300)}$ $= e^{-20.05}$ $\\approx 2.0 \\times 10^{-9}$.",
        "At 310 K: $e^{-50\\,000/(8.314 \\times 310)}$ $= e^{-19.40}$ $\\approx 3.8 \\times 10^{-9}$.",
        "The ratio is about 1.9: the fraction of energetic collisions nearly doubles.",
      ],
      answer: "About 2 in 10⁹ collisions at 300 K, almost twice as many at 310 K.",
    },
    {
      type: "explain-it",
      id: "collision-theory.explain",
      prompt: "State the main points of collision theory. Why is not every collision effective?",
      modelAnswer:
        "Collision theory treats reacting molecules as hard spheres and says that a reaction occurs only when they collide. The number of collisions per second per unit volume is the collision frequency Z. For a collision to be effective and give products, the colliding molecules must have kinetic energy at least equal to the threshold energy, so that the activation energy barrier can be crossed, and they must collide with the proper orientation, so that old bonds can break and new ones form. Most collisions fail one of these conditions, so only a small fraction are effective. The rate is given by rate = P Z e^(−Ea/RT), where P is the probability (steric) factor.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "collision-theory.exam-z",
          question: "What is collision frequency?",
          modelAnswer: "The number of collisions per second per unit volume of the reaction mixture.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "collision-theory.exam-ar",
          question:
            "**Assertion (A):** All collisions between reactant molecules lead to the formation of products.\n**Reason (R):** Only collisions with sufficient energy and proper orientation are effective.",
          options: ar(3, [
            "A is false: most collisions are ineffective.",
            "A is false.",
            "A is false, R is true.",
            "Correct. A is false, for exactly the reason R gives.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "collision-theory.exam-two",
          question: "State the two conditions for a collision to be effective.",
          modelAnswer: "The colliding molecules must have energy equal to or greater than the threshold energy.\nThey must collide with the proper orientation, so that bonds can break and form.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "collision-theory.exam-p",
          question: "In rate = P Z e^(−Ea/RT), the factor P accounts for",
          options: [
            { text: "the fraction of collisions with proper orientation", correct: true, feedback: "Yes. The probability or steric factor." },
            { text: "the pressure", feedback: "P here is the probability factor." },
            { text: "the fraction with enough energy", feedback: "That's e^(−Ea/RT)." },
            { text: "the number of collisions", feedback: "That's Z." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Collision frequency (Z)", meaning: "The number of collisions per second per unit volume of the reaction mixture." },
        { term: "Threshold energy", meaning: "The minimum energy colliding molecules must have to react: activation energy + energy of the reacting molecules." },
        { term: "Effective collisions", meaning: "Collisions with sufficient energy and proper orientation that lead to products." },
      ],
      formulas: [{ tex: "\\text{Rate} = P\\,Z_{\\ce{AB}}\\,e^{-E_a/RT}", note: "P = probability (steric) factor." }],
      points: [
        "Molecules treated as hard spheres (Trautz and Lewis).",
        "Most collisions are ineffective: too little energy or wrong orientation (e.g. OH⁻ must hit CH₃Br at carbon).",
        "Temperature raises the rate mainly through e^(−Ea/RT), not Z.",
        "Limitation: ignores molecular structure; works best for simple molecules.",
      ],
      mistakes: ["Don't say rate rises with temperature mainly because of more collisions."],
      examTips: ["Always give both conditions: energy and orientation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "collision-theory.p-few-effective",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why does only a small fraction of collisions between reactant molecules lead to a reaction?",
      "modelAnswer": "Most colliding molecules do not have energy equal to or greater than the threshold energy needed to react.\nOf those that do, many collide with the wrong orientation, so bonds cannot break and form properly."
    },
    {
      "id": "collision-theory.p-ct-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State the main points of collision theory. Define collision frequency and threshold energy, explain the role of orientation, write the rate expression including the probability factor, and give one limitation of the theory.",
      "modelAnswer": "Collision theory treats reacting molecules as hard spheres and says that reaction occurs only when they collide.\nCollision frequency Z is the number of collisions per second per unit volume of the reaction mixture.\nThreshold energy is the minimum energy colliding molecules need to react; only collisions with at least this energy can be effective.\nMolecules must also collide with proper orientation so that bonds can break and form; the rate is P Z e^(−Ea/RT), where P is the probability (steric) factor.\nA limitation is that it treats molecules as hard spheres and ignores their structure, so it works best for simple molecules."
    },
    {
      "id": "collision-theory.p-ar-effective",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Not all collisions between reactant molecules lead to products.\n**Reason (R):** A collision is effective only if the molecules have at least the threshold energy and proper orientation.",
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "collision-theory.p-case-orientation",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In $\\ce{CH3Br + OH- -> CH3OH + Br-}$, the OH⁻ ion must attack the carbon atom from the side opposite the bromine. A chemist calculates that only about 1 in 10⁹ collisions has enough energy at room temperature, and that of these, only some are correctly oriented.",
      "parts": [
        {
          "kind": "mcq",
          "id": "collision-theory.p-case-orientation-1",
          "question": "The fraction 1 in 10⁹ is given by",
          "options": [
            {
              "text": "$e^{-E_a/RT}$",
              "correct": true,
              "feedback": "Fraction with energy ≥ Ea."
            },
            {
              "text": "the probability factor P",
              "feedback": "P is about orientation."
            },
            {
              "text": "the rate constant",
              "feedback": "k includes Z and P too."
            },
            {
              "text": "the collision frequency Z",
              "feedback": "Z counts all collisions."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collision-theory.p-case-orientation-2",
          "question": "The need for proper orientation is included in rate expressions through",
          "options": [
            {
              "text": "the order",
              "feedback": "Order describes concentration dependence."
            },
            {
              "text": "the activation energy",
              "feedback": "Ea is about energy."
            },
            {
              "text": "the temperature",
              "feedback": "Temperature affects energy, not orientation."
            },
            {
              "text": "the probability (steric) factor P",
              "correct": true,
              "feedback": "Rate = P Z e^(−Ea/RT)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collision-theory.p-case-orientation-3",
          "question": "An OH⁻ hitting the Br end with enough energy",
          "options": [
            {
              "text": "gives Br₂",
              "feedback": "No reaction occurs."
            },
            {
              "text": "always gives products",
              "feedback": "Orientation matters."
            },
            {
              "text": "gives CH₃OH faster",
              "feedback": "It gives nothing."
            },
            {
              "text": "does not give products",
              "correct": true,
              "feedback": "Wrong orientation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "collision-theory.p-case-orientation-4",
          "question": "Collision theory treats molecules as",
          "options": [
            {
              "text": "waves",
              "feedback": "Not in this theory."
            },
            {
              "text": "point charges",
              "feedback": "That's crystal field theory."
            },
            {
              "text": "hard spheres",
              "correct": true,
              "feedback": "Its main simplification."
            },
            {
              "text": "springs",
              "feedback": "Not in this theory."
            }
          ]
        }
      ]
    },
    {
      "id": "collision-theory.p-temp-z",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 10 K rise roughly doubles the rate of a reaction, but increases the collision frequency by only about 2%. Explain.",
      "modelAnswer": "Collision frequency depends on molecular speed, which increases only as √T, so Z rises by just a few per cent.\nThe fraction of collisions with energy ≥ Ea, e^(−Ea/RT), rises sharply and nearly doubles, so the number of effective collisions, and the rate, nearly doubles."
    },
    {
      "id": "collision-theory.p-ct-arr",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Relate collision theory to the Arrhenius equation, explaining what A and e^(−Ea/RT) represent and why a probability factor is needed. Calculate the fraction of collisions with enough energy at 300 K and at 310 K for Ea = 50 kJ mol⁻¹, and comment.",
      "modelAnswer": "Collision theory gives rate = P Z e^(−Ea/RT); comparing with k = A e^(−Ea/RT), A is related to the collision frequency Z and the probability factor P.\nThe factor e^(−Ea/RT) is the fraction of collisions with energy at least equal to Ea.\nP is needed because even energetic collisions react only if the molecules are properly oriented.\nAt 300 K, e^(−50 000/(8.314 × 300)) = e^(−20.05) ≈ 2.0 × 10⁻⁹, and at 310 K, e^(−19.40) ≈ 3.8 × 10⁻⁹.\nThe energetic fraction nearly doubles for a 10 K rise, which explains why rates roughly double while Z rises only slightly."
    },
  ],
  // practice-bank:end
};
