import type { Topic } from "../../schema";

export const retrievingInformation: Topic = {
  id: "retrieving-information",
  title: "Retrieving information",
  summary: "Answering \"find\" and \"give two\" questions precisely: reading the question, matching the marks, using your own words when asked, and not adding what the text doesn't say.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Text: \"Kemi had saved for months. Each Saturday she washed cars on her street, and by June she had enough for the guitar.\"\nQuestion: \"How did Kemi earn the money? [1]\""],
      question: {
        kind: "mcq",
        id: "retrieving-information.hook",
        question: "Which answer gets the mark?",
        options: [
          { text: "She washed cars on her street.", correct: true, feedback: "Yes. It answers exactly what was asked, from the text." },
          { text: "She saved for months.", feedback: "That's true, but it doesn't say how she earned it." },
          { text: "She worked very hard at a café.", feedback: "The text never mentions a café. Only use what's there." },
          { text: "By June.", feedback: "That's when, not how." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Retrieval",
      statement: "Retrieval means finding and giving information that is stated directly (explicitly) in a text. Answer exactly what is asked, using the text, and give as many points as the marks.",
    },
    {
      type: "chat",
      messages: [
        "**Read the question carefully.** Underline the key words: who, what, when, why, how, and how many things (\"Give **two** reasons\").",
        "**Check the marks.** [2] usually means two separate points. Give two clearly different ones.",
        "**Own words or quotation?** If the question says \"in your own words\", rephrase; don't copy. If it says \"quote\" or \"find a word\", copy exactly.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "retrieving-information.two",
        question: "Text: \"The village was cut off. The bridge had collapsed and snow blocked the only road.\" Question: \"Give two reasons the village was cut off. [2]\"",
        options: [
          { text: "The bridge had collapsed; snow blocked the road.", correct: true, feedback: "Yes. Two separate reasons for two marks." },
          { text: "The bridge had collapsed.", feedback: "One reason for two marks: you'd lose a mark." },
          { text: "It was cut off and the bridge collapsed.", feedback: "\"It was cut off\" repeats the question, so only one reason." },
          { text: "There was bad weather and a storm.", feedback: "That's one idea twice, and the text says snow, not a storm." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Text: \"Raj was the youngest player in the squad.\" Question: \"How old was Raj?\""],
      question: {
        kind: "mcq",
        id: "retrieving-information.not-stated",
        question: "What's the best response?",
        options: [
          { text: "The text doesn't give his age, only that he was the youngest in the squad", correct: true, feedback: "Yes. Don't invent information. (Exam questions will be answerable, so reread the question if this happens.)" },
          { text: "Fifteen", feedback: "Nothing says fifteen. Guessing a number loses the mark." },
          { text: "Very young", feedback: "That's an inference, not a stated age." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Text: \"The market opens at dawn. Farmers arrive with baskets of mangoes, yams and peppers, and by noon most stalls are empty.\" Question: \"In your own words, what happens to most stalls by noon? [1]\"",
      steps: [
        "Key words: in your own words; by noon; most stalls.",
        "Find it: \"by noon most stalls are empty\".",
        "Rephrase: empty → everything has been sold.",
      ],
      answer: "By midday nearly everything on the stalls has been sold.",
    },
    {
      type: "explain-it",
      id: "retrieving-information.teach",
      prompt: "Teach it: give three tips for answering retrieval questions well.",
      modelAnswer:
        "First, read the question carefully and underline the key words, including how many things it asks for. Second, check the marks: two marks usually need two separate points. Third, use only what the text says: copy exactly when asked to quote, rephrase when asked for your own words, and never add information that isn't there.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "retrieving-information.exam-tap",
          question: "Question: \"What did Ama forget?\" Tap the word that answers it.",
          text: "Ama locked the door, checked the windows and caught the bus, but she forgot her [umbrella].",
          explanation: "The text states it directly: she forgot her umbrella.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "retrieving-information.exam-two",
          question: "Text: \"Volunteers planted 500 trees and cleared rubbish from the river.\" Give two things the volunteers did. [2]",
          modelAnswer: "They planted (500) trees.\nThey cleared rubbish from the river.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "retrieving-information.exam-own",
          question: "Text: \"The hall was crammed.\" Question: \"In your own words, what was the hall like?\" Which answer is best?",
          options: [
            { text: "It was completely full of people.", correct: true, feedback: "Yes. Rephrased, same meaning." },
            { text: "It was crammed.", feedback: "That copies the text when the question asks for your own words." },
            { text: "It was empty.", feedback: "The opposite." },
            { text: "It was a big hall.", feedback: "Size isn't what crammed means." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Explicit information", meaning: "Information stated directly in the text." }],
      points: [
        "Underline the question's key words and how many things it wants.",
        "Match the marks: [2] usually = two separate points.",
        "\"In your own words\": rephrase. \"Quote\" / \"find a word\": copy exactly.",
        "Use only what the text says.",
      ],
      mistakes: ["Don't repeat the question as one of your points.", "Don't add details that aren't in the text."],
      examTips: ["Keep retrieval answers short and precise: one clear point per mark."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "retrieving-information.p-marks",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A question is worth [2]. What does that usually mean?",
      "options": [
        {
          "text": "Give two separate points",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Answer twice",
          "feedback": "Two different points, not the same one twice."
        },
        {
          "text": "Write two pages",
          "feedback": "Marks show points, not length."
        },
        {
          "text": "Use two quotations only",
          "feedback": "Two points, which may or may not need quotations."
        }
      ]
    },
    {
      "id": "retrieving-information.p-own-words",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The text says \"The streets were deserted.\" Question: \"In your own words, what were the streets like?\" Best answer:",
      "options": [
        {
          "text": "Busy and noisy.",
          "feedback": "The opposite."
        },
        {
          "text": "Like a desert.",
          "feedback": "That misreads the word."
        },
        {
          "text": "Deserted.",
          "feedback": "That copies the text."
        },
        {
          "text": "Empty: there was nobody about.",
          "correct": true,
          "feedback": "Yes. Own words, same meaning."
        }
      ]
    },
    {
      "id": "retrieving-information.p-tap-ask",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "What are visitors asked to do? Tap the key word.",
      "text": "Entry is free, but visitors are asked to arrive [early], as roads close at 7 p.m.",
      "explanation": "They're asked to arrive early.",
      "form": "tap"
    },
    {
      "id": "retrieving-information.p-sort-stated",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "From the festival text: stated or not stated?",
      "columns": [
        "Stated",
        "Not stated"
      ],
      "rows": [
        {
          "label": "Entry is free.",
          "answer": [
            0
          ]
        },
        {
          "label": "The festival is very crowded.",
          "answer": [
            1
          ]
        },
        {
          "label": "Roads close at 7 p.m.",
          "answer": [
            0
          ]
        },
        {
          "label": "Food stalls sell fish.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only use what the text says.",
      "form": "table"
    },
    {
      "id": "retrieving-information.p-fix-boats",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "From the festival text: how many boats (at least) will take part? Type the number.",
      "fields": [
        {
          "answers": [
            "60"
          ],
          "format": "text"
        }
      ],
      "explanation": "More than 60 boats.",
      "form": "fix"
    },
    {
      "id": "retrieving-information.p-short-two",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Using the festival text, give two things visitors should know before going. [2]",
      "modelAnswer": "Entry to the festival is free for everyone.\nRoads close at 7 p.m., so they should arrive early (or the boats sail at 9 p.m.).",
      "form": "short"
    },
    {
      "id": "retrieving-information.p-write-answer",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Text: \"The new library is open late, has free Wi-Fi and runs a homework club. It also lends laptops.\" Write a short paragraph explaining what the library offers students, in your own words. [4]",
      "modelAnswer": "Mentions the late opening hours.\nMentions the free internet access.\nMentions the homework support and the laptop loans.\nUses own words rather than copying, in clear sentences.",
      "form": "writing"
    },
    {
      "id": "retrieving-information.p-st-farm",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the passage.\n\"Every morning, Abena fed the goats, collected eggs and walked two kilometres to school. On Saturdays she sold vegetables at the market to pay for her books.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "retrieving-information.p-st-farm-1",
          "question": "Stated in the text or not?",
          "columns": [
            "Stated",
            "Not stated"
          ],
          "rows": [
            {
              "label": "Abena collected eggs.",
              "answer": [
                0
              ]
            },
            {
              "label": "Abena enjoyed school.",
              "answer": [
                1
              ]
            },
            {
              "label": "She sold vegetables on Saturdays.",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Only what the text says.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "retrieving-information.p-st-farm-2",
          "question": "Give two jobs Abena did every morning.",
          "modelAnswer": "She fed the goats.\nShe collected eggs.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "retrieving-information.p-st-farm-3",
          "question": "In your own words, why did she sell vegetables?",
          "modelAnswer": "To earn money to buy her school books.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
