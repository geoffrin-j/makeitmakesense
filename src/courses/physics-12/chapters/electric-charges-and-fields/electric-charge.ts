import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricCharge: Topic = {
  id: "electric-charge",
  title: "Electric charge: conductors and insulators",
  summary: "Pull off a woollen sweater in winter and you hear crackles. Rubbing moves electrons from one material to another.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You comb dry hair with a plastic comb on a winter morning. The comb then picks up small bits of paper."],
      question: {
        kind: "mcq",
        id: "electric-charge.comb",
        question: "What has happened to the comb?",
        options: [
          {
            text: "It has gained extra electrons from your hair, so it is charged",
            correct: true,
            feedback: "Yes. Rubbing transfers electrons from hair to plastic. The comb becomes negative and your hair positive, by equal amounts.",
          },
          { text: "It has become magnetic", feedback: "A magnet wouldn't pick up paper. The comb carries electric charge." },
          { text: "It has created new charge by friction", feedback: "Rubbing only moves electrons; no charge is created." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "There are two kinds of charge, which Benjamin Franklin named **positive** and **negative**. Like charges repel, unlike charges attract. A glass rod rubbed with silk becomes positive; a plastic rod rubbed with fur becomes negative.",
        "Rubbing doesn't create charge. Electrons are transferred from one body to the other: the body that gains electrons becomes negative, the one that loses them positive.",
      ],
    },
    {
      type: "name-it",
      term: "Electric charge",
      statement:
        "Electric charge is the property of matter that makes it experience a force in an electric field. Its SI unit is the **coulomb** (C). Matter is normally neutral, with equal numbers of protons and electrons; a body is charged when it has an excess or a deficit of electrons.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-charge.metal-rod",
        question: "You hold a metal rod in your bare hand and rub it with wool. Why does it seem not to get charged?",
        options: [
          {
            text: "Charge spreads through the metal and your body to the earth",
            correct: true,
            feedback: "Yes. Metals are conductors. Hold the rod with a plastic handle and it will stay charged.",
          },
          { text: "Metals can never be charged", feedback: "They can, if insulated from the earth." },
          { text: "Wool can't charge anything", feedback: "Wool charges plastic easily. The metal lets the charge leak away." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Conductors and insulators",
      statement:
        "**Conductors** (metals, the human body, the earth) contain charges free to move, so charge given to them spreads over the whole body. **Insulators** (glass, plastic, nylon, porcelain) offer high resistance to the movement of charge, so charge stays where it is put. **Earthing (grounding)** connects a body to the earth, which shares away any excess charge: used in electrical wiring for safety.",
    },
    {
      type: "trap",
      messages: ["A glass rod rubbed with silk gains a charge of +3 nC."],
      question: {
        kind: "mcq",
        id: "electric-charge.silk",
        question: "What happens to the silk?",
        options: [
          { text: "It gains exactly −3 nC", correct: true, feedback: "Yes. The electrons the glass lost went to the silk. The total charge of the system stays zero." },
          { text: "It stays neutral", feedback: "The electrons lost by the glass had to go somewhere: to the silk." },
          { text: "It gains +3 nC too", feedback: "Both can't become positive: electrons moved from glass to silk." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "electric-charge.explain",
      prompt: "Explain why a plastic comb becomes charged when combed through dry hair, and why a metal comb held in the hand does not stay charged.",
      modelAnswer:
        "When the plastic comb is rubbed against hair, electrons are transferred from the hair to the comb. The comb gains electrons and becomes negatively charged, and the hair becomes positively charged by the same amount. Plastic is an insulator, so the charge stays on the comb. A metal comb is a conductor: any charge it gets flows through it and through the person's body to the earth, so it does not stay charged unless it is held by an insulating handle.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-charge.exam-unit",
          question: "What is the SI unit of electric charge?",
          modelAnswer: "The coulomb (C).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-charge.exam-ar-rub",
          question:
            "**Assertion (A):** When a glass rod is rubbed with silk, both acquire equal and opposite charges.\n**Reason (R):** Rubbing transfers electrons from one body to the other without creating charge.",
          options: ar(0, [
            "Correct. Electrons lost by one are gained by the other.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-charge.exam-conductors",
          question: "Distinguish between conductors and insulators, with two examples of each.",
          modelAnswer: "Conductors allow charge to move freely through them, so charge spreads over the whole body; examples are metals and the human body.\nInsulators offer high resistance to the movement of charge, so charge stays where it is placed; examples are glass and plastic.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-charge.exam-mass",
          question: "A plastic rod gains a negative charge by rubbing. Its mass:",
          options: [
            { text: "increases very slightly", correct: true, feedback: "Yes: it has gained electrons, each 9.1 × 10⁻³¹ kg." },
            { text: "decreases very slightly", feedback: "Negative charge means extra electrons: a tiny gain." },
            { text: "is exactly unchanged", feedback: "Electrons have mass." },
            { text: "doubles", feedback: "The change is minute." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electric charge", meaning: "The property of matter by which it experiences a force in an electric field; SI unit coulomb (C)." },
        { term: "Conductor / insulator", meaning: "A material through which charge moves freely / one that offers high resistance to the movement of charge." },
        { term: "Earthing", meaning: "Connecting a body to the earth so that excess charge flows away." },
      ],
      points: [
        "Two kinds of charge; like repel, unlike attract.",
        "Charging by rubbing transfers electrons; the two bodies get equal and opposite charges.",
        "Negative body: excess electrons; positive body: deficit of electrons.",
      ],
      mistakes: ["Don't say rubbing creates charge.", "Don't say positive charges (protons) move when solids are rubbed."],
      examTips: ["Explain charging in terms of electron transfer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-charge.p-rub",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When a glass rod is rubbed with silk, the glass becomes positively charged because",
      "options": [
        {
          "text": "the glass gains electrons",
          "feedback": "Gaining electrons would make it negative."
        },
        {
          "text": "charge is created by friction",
          "feedback": "Charge is transferred, not created."
        },
        {
          "text": "electrons move from the glass to the silk",
          "correct": true,
          "feedback": "Losing electrons leaves it positive."
        },
        {
          "text": "protons move from the silk to the glass",
          "feedback": "Protons don't move in rubbing."
        }
      ]
    },
    {
      "id": "electric-charge.p-conductors",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why can a plastic rod be charged by rubbing while held in the hand, but a metal rod cannot?",
      "modelAnswer": "Plastic is an insulator, so the charge produced by rubbing stays where it is on the rod.\nMetal is a conductor, so the charge flows through it and the person's body to the earth (unless the rod has an insulating handle)."
    },
    {
      "id": "electric-charge.p-case-sweater",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "On a dry winter day Meera pulls off a woollen sweater over her nylon shirt and hears crackling. Later, her plastic comb picks up small bits of paper after she combs her hair.",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-charge.p-case-sweater-1",
          "question": "The crackling is due to",
          "options": [
            {
              "text": "the wool tearing",
              "feedback": "It's electrical."
            },
            {
              "text": "air pressure changes",
              "feedback": "It's static discharge."
            },
            {
              "text": "small sparks as charges, separated by rubbing, jump across gaps",
              "correct": true,
              "feedback": "Rubbing transfers electrons; sparks follow."
            },
            {
              "text": "magnetism",
              "feedback": "It's static electricity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-case-sweater-2",
          "question": "When she combs her hair, the comb becomes charged because",
          "options": [
            {
              "text": "the comb creates new charge",
              "feedback": "Charge is conserved."
            },
            {
              "text": "protons move into the comb",
              "feedback": "Electrons move."
            },
            {
              "text": "the comb is a conductor",
              "feedback": "Plastic is an insulator."
            },
            {
              "text": "electrons are transferred between the hair and the comb",
              "correct": true,
              "feedback": "Charge is transferred, not created."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-case-sweater-3",
          "question": "If the comb becomes negative, her hair becomes",
          "options": [
            {
              "text": "magnetic",
              "feedback": "It's charged."
            },
            {
              "text": "neutral",
              "feedback": "It lost electrons."
            },
            {
              "text": "positive, by an equal amount",
              "correct": true,
              "feedback": "Conservation of charge."
            },
            {
              "text": "negative too",
              "feedback": "Electrons moved from hair to comb."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-charge.p-case-sweater-4",
          "question": "Such effects are weak on humid days because",
          "options": [
            {
              "text": "humidity destroys charge",
              "feedback": "Charge leaks away; it isn't destroyed."
            },
            {
              "text": "damp air conducts charge away",
              "correct": true,
              "feedback": "Moisture lets charge leak."
            },
            {
              "text": "electrons can't move when it's humid",
              "feedback": "The charge leaks away."
            },
            {
              "text": "wool doesn't rub in humid air",
              "feedback": "Rubbing still happens."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-charge.p-charge-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is electric charge? Explain charging by rubbing, state the basic properties of charge, and distinguish conductors from insulators.",
      "modelAnswer": "Electric charge is the property of matter by which it experiences a force in an electric field; there are two kinds, positive and negative, and like charges repel while unlike attract.\nWhen two materials are rubbed, electrons are transferred from one to the other, so one becomes negative and the other equally positive.\nCharge is additive (total = algebraic sum), conserved (the total in an isolated system is constant) and quantised (q = ne, e = 1.6 × 10⁻¹⁹ C).\nConductors, such as metals and the human body, allow charge to move freely, so charge spreads through them.\nInsulators, such as glass and plastic, resist the movement of charge, so it stays where it is placed."
    },
  ],
  // practice-bank:end
};
