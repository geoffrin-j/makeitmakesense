import type { Topic } from "../../schema";

export const differentAudiences: Topic = {
  id: "different-audiences",
  title: "Writing for different audiences",
  summary: "Writing the same content for different readers: what each audience already knows and cares about, how to adjust content, examples, vocabulary, tone and form, and directed writing that turns source material into a new text for a new reader.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A town is closing its swimming pool for repairs. Three texts are needed: a notice for regular swimmers, a letter to the council, and a post for a children's club."],
      question: {
        kind: "mcq",
        id: "different-audiences.hook",
        question: "What should differ most between them?",
        options: [
          { text: "What each audience needs to know and cares about, and the tone used", correct: true, feedback: "Yes. Swimmers want dates and alternatives; the council wants costs and reasons; children want it simple and positive." },
          { text: "Only the font", feedback: "Content and tone matter far more." },
          { text: "Nothing: the facts are the same", feedback: "The facts are shaped for each reader." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Audience questions:** What do they already know? What do they care about? What do I want them to do or feel? How formal is our relationship?",
        "**Adjust:** **content** (which facts to include or leave out), **examples** (relevant to their lives), **vocabulary** (technical or plain), **tone** (reassuring, urgent, friendly), **form** (notice, letter, post).",
      ],
    },
    {
      type: "name-it",
      term: "Audience awareness",
      statement: "Audience awareness means shaping content, examples, vocabulary, tone and form to suit a specific reader: what they know, what they care about and what you want them to do. In directed writing, you transform source material into a new text for a new audience and purpose.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "different-audiences.council",
        question: "Writing to the council about the pool, which point is most relevant?",
        options: [
          { text: "The pool is used by 2,000 residents a week, including school groups.", correct: true, feedback: "Yes. The council cares about how many people are affected." },
          { text: "The water slide is really fun.", feedback: "Not a strong point for this audience." },
          { text: "My friend can do a backflip.", feedback: "Irrelevant to the council." },
          { text: "Swimming is in the Olympics.", feedback: "Not relevant to the decision." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Directed writing:** you're given a source and asked to write something new from it (a letter, a speech, a report). Select only what suits the new audience, rewrite in your own words, add your own development, and adopt the right voice.",
        "**Don't copy the source:** reshape it. A list of facts in an article might become a persuasive argument in a speech.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to write a speech for parents using a factsheet, a student copies the factsheet's bullet points and adds \"Thank you for listening\"."],
      question: {
        kind: "mcq",
        id: "different-audiences.copy",
        question: "What's missing?",
        options: [
          { text: "Transformation: selecting, reordering and rewriting the facts into a speech that speaks to parents", correct: true, feedback: "Yes. Directed writing rewards adapting content, not copying it." },
          { text: "More bullet points", feedback: "Speeches don't use bullet points." },
          { text: "Nothing", feedback: "It hasn't been adapted at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Adapt this fact for two audiences: \"The new bus route reduces journey time to the hospital by 20 minutes.\" (a) Elderly residents. (b) The local newspaper.",
      steps: [
        "(a) Elderly residents care about ease and comfort: friendly, direct, practical.",
        "(b) The newspaper wants news: neutral, factual, third person.",
      ],
      answer: "(a) \"Good news: getting to your hospital appointments is now twenty minutes quicker, with less time standing at the bus stop.\"\n(b) \"A new bus route has cut journey times to the town hospital by twenty minutes.\"",
    },
    {
      type: "explain-it",
      id: "different-audiences.teach",
      prompt: "Teach it: how do you adapt a piece of writing for a particular audience?",
      modelAnswer:
        "Think about what the audience already knows, what they care about and what you want them to do. Then choose the content and examples that matter to them, the right vocabulary and level of formality, a suitable tone and the conventions of the form. In directed writing, select and reshape the source material in your own words rather than copying it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "different-audiences.exam-sort",
          question: "Which audience is each sentence written for?",
          columns: ["Young children", "Teenagers", "Officials"],
          rows: [
            { label: "Please could the committee consider extending opening hours?", answer: [2] },
            { label: "Let's all wash our hands before snack time!", answer: [0] },
            { label: "Exams are stressful, but a few small habits can really help.", answer: [1] },
          ],
          explanation: "Vocabulary and tone signal the audience.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "different-audiences.exam-tap",
          question: "Tap the word that's too technical for a leaflet for eight-year-olds.",
          text: "Brush your teeth twice a day to stop [plaque accumulation].",
          explanation: "Plaque accumulation → germs building up.",
        },
        {
          format: "writing",
          kind: "written",
          id: "different-audiences.exam-write",
          question: "A park is closing for a month for new play equipment. Write two short versions (2–3 sentences each): a notice for parents and a message for children. [5]",
          modelAnswer: "The parents' notice gives practical details (dates, reason, alternatives).\nThe parents' notice uses a polite, clear, informative tone.\nThe children's message uses simple vocabulary and a friendly, positive tone.\nThe children's message focuses on what they care about (the new equipment).\nThe two versions are clearly different in content and register.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Audience awareness", meaning: "Shaping writing to suit a specific reader." },
        { term: "Directed writing", meaning: "Writing a new text from source material for a given audience and purpose." },
      ],
      points: [
        "Ask: what do they know, care about, need to do?",
        "Adjust content, examples, vocabulary, tone, form.",
        "Directed writing: select, reshape, develop; don't copy.",
      ],
      mistakes: ["Don't copy source material.", "Don't write the same way for every reader."],
      examTips: ["IGCSE Paper 2 directed writing marks audience awareness and use of the source."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "different-audiences.p-council",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Writing to a council about a broken playground, which point matters most to them?",
      "options": [
        {
          "text": "How many children use it and the safety risk",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Your favourite swing colour",
          "feedback": "Not relevant."
        },
        {
          "text": "Your cousin's name",
          "feedback": "No."
        },
        {
          "text": "A joke about slides",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "different-audiences.p-directed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In directed writing, what should you do with the source material?",
      "options": [
        {
          "text": "Select and reshape it for the new audience and purpose, in your own words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Summarise all of it",
          "feedback": "Select what fits."
        },
        {
          "text": "Ignore it",
          "feedback": "You must use it."
        },
        {
          "text": "Copy it exactly",
          "feedback": "That's not adapting."
        }
      ]
    },
    {
      "id": "different-audiences.p-tap-jargon",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase too technical for a leaflet for seven-year-olds.",
      "text": "Wash your hands to stop [pathogen transmission].",
      "explanation": "Germs spreading would suit them.",
      "form": "tap"
    },
    {
      "id": "different-audiences.p-sort-audience",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which audience?",
      "columns": [
        "Young children",
        "Teenagers",
        "Officials"
      ],
      "rows": [
        {
          "label": "\"Let's all tidy up!\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Please could the committee review the policy?\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Exams are stressful, but these tips really help.\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Tone signals audience.",
      "form": "table"
    },
    {
      "id": "different-audiences.p-fix-children",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite for six-year-olds: \"Hydration is essential for optimal health.\"",
      "fields": [
        {
          "answers": [
            "Drinking water keeps you healthy.",
            "Drink water to stay healthy.",
            "Drinking water helps you stay healthy.",
            "Drink lots of water to stay healthy!",
            "Drinking water keeps you healthy!",
            "Water keeps you healthy.",
            "Drink water to stay healthy!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Simple words for young readers.",
      "form": "fix"
    },
    {
      "id": "different-audiences.p-short-adapt",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A museum is reopening. Give three ways a press release for journalists and a leaflet for families would differ. [3]",
      "modelAnswer": "Content: journalists want facts and news angles; families want activities and practical details.\nRegister and tone: the press release is formal and neutral; the leaflet is friendly and enthusiastic.\nForm and layout: the press release has a news structure; the leaflet uses headings, bullets and images.",
      "form": "short"
    },
    {
      "id": "different-audiences.p-st-directed",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the source.\n\"The town pool will close for six months for repairs costing £300,000. Swimmers can use the leisure centre 3 miles away. A free bus will run every hour.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "different-audiences.p-st-directed-1",
          "question": "Which detail matters most to each audience?",
          "columns": [
            "Regular swimmers",
            "The council"
          ],
          "rows": [
            {
              "label": "The free hourly bus",
              "answer": [
                0
              ]
            },
            {
              "label": "The £300,000 cost",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Different audiences, different priorities.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "different-audiences.p-st-directed-2",
          "question": "Which opening suits a notice for regular swimmers?",
          "options": [
            {
              "text": "\"Pools are wet.\"",
              "feedback": "No."
            },
            {
              "text": "\"Expenditure of £300,000 has been approved.\"",
              "feedback": "Suits officials."
            },
            {
              "text": "\"Your pool is getting a makeover, and here's how you can keep swimming.\"",
              "correct": true,
              "feedback": "Yes. Friendly and practical."
            },
            {
              "text": "\"Swimming was invented long ago.\"",
              "feedback": "Irrelevant."
            }
          ]
        },
        {
          "kind": "written",
          "id": "different-audiences.p-st-directed-3",
          "question": "Write the notice's next two sentences for swimmers. [2]",
          "modelAnswer": "Gives the practical alternative (the leisure centre) and the free bus.\nUses a friendly, reassuring tone suited to swimmers.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
