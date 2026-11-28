import type { Topic } from "../../schema";

export const radiationSafety: Topic = {
  id: "radiation-safety",
  title: "Radiation safety",
  summary: "School radioactive sources are kept in lead-lined boxes and handled with long tongs. The effects of ionising radiation on living things, and how sources are moved, used and stored safely.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A teacher takes a radioactive source out of its lead-lined box using tongs about 30 cm long, keeps it pointed away from the class, and puts it back as soon as the experiment is over."],
      question: {
        kind: "mcq",
        id: "radiation-safety.tongs",
        question: "Why the long tongs?",
        options: [
          { text: "To keep the source further from the hands, so less radiation reaches them", correct: true, feedback: "Yes. More distance means less exposure." },
          { text: "To stop the source getting dirty", feedback: "The main reason is distance from the body." },
          { text: "Because the source is hot", feedback: "School sources aren't hot." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ionising radiation knocks electrons out of atoms in living cells. This can cause:\n- **cell death**\n- **mutations** (changes to the DNA)\n- **cancer** (cells dividing out of control).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Moving, using and storing radioactive materials safely:**\n- store sources in **lead-lined containers**, in a locked cupboard, with warning signs\n- handle them with **tongs** (never with bare hands), and point them away from people\n- use them for as **short a time** as possible, then return them\n- wear protective clothing and a **film badge** or dosimeter if working with radiation regularly\n- transport them in shielded, labelled containers.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** every precaution does one of three things.",
      term: "Time, distance, shielding",
      statement: "Extended: reduce the exposure time (less radiation received); increase the distance between the source and living tissue (the radiation spreads out and α and β are absorbed by air); and use shielding (lead, concrete, thick walls) to absorb the radiation.",
    },
    {
      type: "trap",
      messages: ["A student says an α-source is completely safe to hold in your hand, because α is stopped by your skin."],
      question: {
        kind: "mcq",
        id: "radiation-safety.alpha",
        question: "Why should it still be handled with tongs?",
        options: [
          { text: "If any α-emitting material got on your skin or were swallowed or breathed in, it would be very damaging inside the body", correct: true, feedback: "Yes. And many sources emit more than one type of radiation." },
          { text: "α passes straight through skin", feedback: "Skin stops α from outside, but inside the body it is very dangerous." },
          { text: "α makes your hand radioactive permanently", feedback: "The danger is getting material into the body." },
          { text: "It is safe: tongs aren't needed", feedback: "Always handle sources with tongs." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "radiation-safety.teach",
      prompt: "Teach it: describe how radioactive sources are stored and handled safely in a school, and (Extended) explain each precaution in terms of time, distance or shielding.",
      modelAnswer:
        "Sources are kept in lead-lined boxes in a locked cupboard with a warning sign: the lead is shielding that absorbs the radiation. They are handled with long tongs and pointed away from people, which increases the distance between the source and the body. They are out of their boxes for as short a time as possible, which reduces the exposure time. Students keep their distance and never touch or eat near the sources.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "radiation-safety.exam-effect",
          question: "Which is an effect of ionising radiation on living cells?",
          options: [
            { text: "Mutation of DNA", correct: true, feedback: "Yes." },
            { text: "Making cells magnetic", feedback: "Not an effect of ionising radiation." },
            { text: "Turning cells into metal", feedback: "No." },
            { text: "Making cells transparent", feedback: "No." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "radiation-safety.exam-precautions",
          question: "**Extended:** a worker handles radioactive sources. State three ways of reducing their exposure. [3]",
          modelAnswer: "Spend as little time as possible near the sources.\nKeep as far away from the sources as possible (use tongs or remote handling).\nUse shielding, e.g. lead screens or lead-lined containers.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Effects: cell death, mutations, cancer.",
        "Safe use: lead-lined storage, locked and labelled; tongs; point away; short use; film badges.",
        "Extended: reduce time, increase distance, use shielding.",
      ],
      mistakes: ["α sources still need care: they are very dangerous inside the body."],
      examTips: ["Link each precaution to time, distance or shielding."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "radiation-safety.p-effect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an effect of ionising radiation on living things?",
      "options": [
        {
          "text": "It makes cells grow larger safely",
          "feedback": "It damages cells."
        },
        {
          "text": "It can cause cancer",
          "correct": true,
          "feedback": "Yes. Also cell death and mutations."
        },
        {
          "text": "It has no effect",
          "feedback": "It damages cells."
        },
        {
          "text": "It makes them magnetic",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "radiation-safety.p-store",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How should radioactive sources be stored in a school?",
      "options": [
        {
          "text": "On an open shelf",
          "feedback": "They must be shielded and secure."
        },
        {
          "text": "In the fridge",
          "feedback": "Lead-lined and locked."
        },
        {
          "text": "In a cardboard box",
          "feedback": "Lead shielding is needed."
        },
        {
          "text": "In a lead-lined box in a locked cupboard",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "radiation-safety.p-tongs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why are radioactive sources handled with tongs?",
      "options": [
        {
          "text": "Because they are hot",
          "feedback": "It's to increase distance."
        },
        {
          "text": "Because they are heavy",
          "feedback": "It's to increase distance."
        },
        {
          "text": "To keep them clean",
          "feedback": "It's for safety."
        },
        {
          "text": "To keep the source further away from the body",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "radiation-safety.p-short-effects",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two effects of ionising radiation on living cells.",
      "modelAnswer": "Cell death.\nMutations (or cancer).",
      "form": "short"
    },
    {
      "id": "radiation-safety.p-short-store",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two ways in which radioactive sources are stored safely in a school.",
      "modelAnswer": "In lead-lined containers.\nLocked away in a labelled cupboard (with a warning sign).",
      "form": "short"
    },
    {
      "id": "radiation-safety.p-desc-handle",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a teacher should use a radioactive source safely in a lesson.",
      "modelAnswer": "Handle it with tongs, never with bare hands, pointed away from people.\nUse it for as short a time as possible.\nReturn it to its lead-lined box and locked cupboard straight after use.",
      "form": "descriptive"
    },
    {
      "id": "radiation-safety.p-x-safety",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is NOT a safe practice when using a radioactive source?",
      "options": [
        {
          "text": "Holding it in your hand to look at it closely",
          "correct": true,
          "feedback": "Yes. Use tongs and keep your distance."
        },
        {
          "text": "Using long tongs",
          "feedback": "That's safe."
        },
        {
          "text": "Pointing it away from people",
          "feedback": "That's safe."
        },
        {
          "text": "Returning it to its box straight after use",
          "feedback": "That's safe."
        }
      ],
      "form": "practical"
    },
    {
      "id": "radiation-safety.p-st-school",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A school keeps a small radioactive source for experiments.",
      "parts": [
        {
          "kind": "written",
          "id": "radiation-safety.p-st-school-1",
          "question": "State how the source should be stored.",
          "modelAnswer": "In a lead-lined container in a locked cupboard (with a warning label).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "radiation-safety.p-st-school-2",
          "question": "State how the source should be handled.",
          "modelAnswer": "With tongs, held away from the body and pointed away from people.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "radiation-safety.p-st-school-3",
          "question": "State one harmful effect of ionising radiation on the body.",
          "modelAnswer": "Cell death, mutation or cancer.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "radiation-safety.p-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how does increasing the distance from a source reduce exposure?",
      "options": [
        {
          "text": "Less radiation reaches the body (it spreads out and some is absorbed by air)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The radiation changes type",
          "feedback": "It doesn't."
        },
        {
          "text": "It doesn't reduce exposure",
          "feedback": "Distance reduces exposure."
        },
        {
          "text": "The source decays faster",
          "feedback": "Distance doesn't change decay."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-safety.p-def-shield",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by shielding in radiation safety.",
      "modelAnswer": "Placing a material such as lead or concrete between the source and people to absorb the radiation.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "radiation-safety.p-short-alpha",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why an α-source is particularly dangerous if swallowed, although it is safe at a distance.",
      "modelAnswer": "α can't penetrate the skin or travel far in air, so it is safe outside the body at a distance.\nInside the body it is the most strongly ionising radiation and all of it is absorbed by cells, causing serious damage.",
      "form": "short"
    },
    {
      "id": "radiation-safety.p-desc-tds",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain three ways of reducing a worker's exposure to ionising radiation.",
      "modelAnswer": "Reduce the time spent near the source (less radiation received).\nIncrease the distance from the source (e.g. tongs, remote handling): less radiation reaches the body.\nUse shielding (lead, concrete) to absorb the radiation.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "radiation-safety.p-x-badge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do people who work with radiation wear film badges or dosimeters?",
      "options": [
        {
          "text": "To block the radiation",
          "feedback": "They measure exposure, not block it."
        },
        {
          "text": "To monitor how much radiation they have been exposed to",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To keep warm",
          "feedback": "They measure dose."
        },
        {
          "text": "To identify themselves",
          "feedback": "They measure dose."
        }
      ],
      "form": "practical"
    },
    {
      "id": "radiation-safety.p-lead-apron",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A dental nurse leaves the room while an X-ray is taken, and the patient wears a lead apron. Which two safety ideas are used?",
      "options": [
        {
          "text": "Increasing distance and using shielding",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only reducing time",
          "feedback": "Distance and shielding."
        },
        {
          "text": "Shielding and making the source weaker",
          "feedback": "Distance and shielding."
        },
        {
          "text": "Reducing time and increasing temperature",
          "feedback": "Temperature isn't relevant."
        }
      ]
    },
    {
      "id": "radiation-safety.p-contamination",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why should food and drink never be taken into a room where radioactive sources are used?",
      "options": [
        {
          "text": "Radioactive material could be swallowed and irradiate the body from inside",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Food makes sources decay faster",
          "feedback": "No."
        },
        {
          "text": "Radiation makes food go bad",
          "feedback": "The danger is swallowing radioactive material."
        },
        {
          "text": "Food blocks the radiation",
          "feedback": "It's about swallowing contamination."
        }
      ]
    },
    {
      "id": "radiation-safety.p-desc-hospital",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a hospital stores radioactive isotopes for treatment. Describe and explain the safety precautions for staff.",
      "modelAnswer": "Store sources in lead-lined, labelled containers behind thick walls: shielding absorbs the radiation.\nHandle sources remotely or with long tongs: increased distance reduces exposure.\nLimit the time spent near sources and monitor doses with badges: less time, less exposure.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "radiation-safety.p-st-worker",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a worker in a nuclear power station handles radioactive materials.",
      "parts": [
        {
          "kind": "written",
          "id": "radiation-safety.p-st-worker-1",
          "question": "State three effects of ionising radiation on living cells.",
          "modelAnswer": "Cell death.\nMutation (damage to DNA).\nCancer.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "radiation-safety.p-st-worker-2",
          "question": "Explain how a thick concrete wall protects people outside the reactor building.",
          "modelAnswer": "It is shielding: it absorbs the radiation (including γ).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "radiation-safety.p-st-worker-3",
          "question": "Which change would NOT reduce the worker's dose?",
          "options": [
            {
              "text": "Working behind a lead screen",
              "feedback": "That's shielding."
            },
            {
              "text": "Using remote handling tools",
              "feedback": "That increases distance."
            },
            {
              "text": "Spending less time near the source",
              "feedback": "That reduces the dose."
            },
            {
              "text": "Working closer to the source to finish faster at the same time",
              "correct": true,
              "feedback": "Yes. Less distance increases the dose."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
