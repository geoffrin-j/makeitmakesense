import type { Topic } from "../../schema";

export const contextInterpretation: Topic = {
  id: "context-interpretation",
  title: "Context and interpretation",
  summary: "How the context of writing and the context of reading shape interpretation: historical and social context, the reader's own culture and experience, and how different readers in different times can reasonably read a text differently.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story from the early 1900s ends with a young woman giving up her dream of becoming a doctor to marry. A reader then might have seen a happy ending; a reader today might see a tragedy."],
      question: {
        kind: "mcq",
        id: "context-interpretation.hook",
        question: "Why do the readings differ?",
        options: [
          { text: "Readers' expectations and values differ between times, so the same ending can mean different things", correct: true, feedback: "Yes. Context of reading shapes interpretation." },
          { text: "One reader is wrong", feedback: "Both readings make sense in their context." },
          { text: "The story changed", feedback: "The words are the same." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Context of writing:** when, where and by whom the text was written; the events, beliefs and limits of that society.",
        "**Context of reading:** who is reading, when and where; their culture, values and experience.",
        "**Both matter:** a strong interpretation can say what a text might have meant to its first readers and what it means now.",
      ],
    },
    {
      type: "name-it",
      term: "Contextual interpretation",
      statement: "Contextual interpretation considers how the context in which a text was written and the context in which it is read shape its meaning. Different readers can reasonably interpret a text differently; strong answers acknowledge this and support each reading with evidence from the text.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "context-interpretation.reader",
        question: "A story about a family forced to leave their home may affect a reader who has been a refugee differently. Why?",
        options: [
          { text: "Their own experience gives them a deeper or different emotional response", correct: true, feedback: "Yes. Readers bring their experience to texts." },
          { text: "They're reading it wrongly", feedback: "Experience shapes, not spoils, a reading." },
          { text: "Experience never affects reading", feedback: "It always does." },
          { text: "The story has different words for them", feedback: "The words are the same." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Using context well:** tie it to specific details: *Written when girls rarely went to university, Ama's ambition would have seemed bold, even shocking, to its first readers.*",
        "**Avoid:** judging past characters only by today's standards, or ignoring what the text actually says in favour of background facts.",
      ],
    },
    {
      type: "trap",
      messages: ["A student calls a character in a 1920s story \"stupid\" for not using a mobile phone to call for help."],
      question: {
        kind: "mcq",
        id: "context-interpretation.anachronism",
        question: "What's the problem?",
        options: [
          { text: "It ignores the context of writing: mobile phones didn't exist", correct: true, feedback: "Yes. Read within the world of the text first." },
          { text: "The character is stupid", feedback: "They're acting reasonably for their time." },
          { text: "Nothing", feedback: "It's a misreading." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Interpret with both contexts: a 1950s story describes a boy proudly leaving school at 14 to work in a factory.",
      steps: [
        "Context of writing: leaving school early to earn was common and could be a source of pride.",
        "Context of reading now: modern readers may see a lost education.",
        "Balanced interpretation: both readings, with evidence (\"proudly\").",
      ],
      answer: "For readers in the 1950s, the boy's \"proud\" start at the factory might signal maturity and responsibility. Today's readers, who expect young people to stay in education much longer, may instead feel the loss of opportunity, so the word \"proudly\" can read as both pride and, for us, quiet sadness.",
    },
    {
      type: "explain-it",
      id: "context-interpretation.teach",
      prompt: "Teach it: how do the context of writing and the context of reading affect interpretation?",
      modelAnswer:
        "The context of writing, meaning the time, place and beliefs of the society the text came from, shapes what the writer and first readers took for granted. The context of reading, meaning the reader's own time, culture and experience, shapes how we respond now. A strong interpretation ties context to specific details, acknowledges that readings can differ, and avoids judging the past only by today's standards.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "context-interpretation.exam-sort",
          question: "Context of writing or context of reading?",
          columns: ["Context of writing", "Context of reading"],
          rows: [
            { label: "The novel was written during a famine.", answer: [0] },
            { label: "Modern readers may find the narrator's views on women shocking.", answer: [1] },
            { label: "The author had recently emigrated.", answer: [0] },
            { label: "A reader who has lost a parent may find the ending especially moving.", answer: [1] },
          ],
          explanation: "Two kinds of context.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "context-interpretation.exam-tap",
          question: "Tap the phrase that refers to the context of writing.",
          text: "[Written when few girls attended school], Ama's ambition would have seemed bold.",
          explanation: "It places the text in its time.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "context-interpretation.exam-short",
          question: "Why might two readers in different centuries interpret the same story differently? [3]",
          modelAnswer: "Their societies have different values and expectations.\nThey bring different experiences and knowledge to the text.\nSo the same details, such as a character's choice, can seem natural to one reader and troubling to another.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Context of writing", meaning: "The time, place and circumstances in which a text was written." },
        { term: "Context of reading", meaning: "The reader's own time, culture and experience." },
      ],
      points: [
        "Both contexts shape meaning.",
        "Tie context to specific details.",
        "Different readings can be valid if supported.",
        "Don't judge the past only by today's standards.",
      ],
      mistakes: ["Don't let background facts replace close reading."],
      examTips: ["Briefly linking context to a detail shows mature interpretation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "context-interpretation.p-reading",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the context of reading?",
      "options": [
        {
          "text": "When the text was written",
          "feedback": "That's the context of writing."
        },
        {
          "text": "The reader's own time, culture and experience",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The book's cover",
          "feedback": "No."
        },
        {
          "text": "The page number",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "context-interpretation.p-anachronism",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Criticising a 1920s character for not using the internet ignores:",
      "options": [
        {
          "text": "the theme",
          "feedback": "No."
        },
        {
          "text": "the narrator",
          "feedback": "No."
        },
        {
          "text": "the context of writing",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the title",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "context-interpretation.p-tap-context",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase referring to the context of writing.",
      "text": "[Written when few women could vote], the heroine's speech would have shocked readers.",
      "explanation": "It places the text in its time.",
      "form": "tap"
    },
    {
      "id": "context-interpretation.p-sort-context",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Context of writing or reading?",
      "columns": [
        "Writing",
        "Reading"
      ],
      "rows": [
        {
          "label": "The author wrote during a famine.",
          "answer": [
            0
          ]
        },
        {
          "label": "Today's readers may find the ending troubling.",
          "answer": [
            1
          ]
        },
        {
          "label": "The novel was published in 1925.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Two kinds of context.",
      "form": "table"
    },
    {
      "id": "context-interpretation.p-short-readers",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a reader today and a reader in 1900 react differently to the same story? [2]",
      "modelAnswer": "Their societies have different values and expectations.\nThey bring different experiences and knowledge to the text.",
      "form": "short"
    },
    {
      "id": "context-interpretation.p-write-interpret",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 1950s story describes a girl leaving school at 14 to work in a mill, \"proud to bring home a wage\". Write a paragraph (5 sentences) interpreting it with both contexts. [5]",
      "modelAnswer": "Explains the context of writing (common to leave school early; earning was valued).\nExplains how first readers might have seen her pride.\nExplains the context of reading today (longer education expected).\nOffers a modern reader's possible response.\nLinks both readings to the word \"proud\".",
      "form": "writing"
    },
    {
      "id": "context-interpretation.p-st-story",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the summary.\n\"In a story from 1910, a young woman gives up her dream of medicine to marry, and the narrator calls it 'a happy ending'.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "context-interpretation.p-st-story-1",
          "question": "Why might a 1910 reader accept \"a happy ending\"?",
          "options": [
            {
              "text": "Marriage was widely seen as a woman's main goal then",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Readers didn't care",
              "feedback": "No."
            },
            {
              "text": "Medicine didn't exist",
              "feedback": "It did."
            },
            {
              "text": "The narrator is lying",
              "feedback": "Not necessarily."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "context-interpretation.p-st-story-2",
          "question": "Tap the phrase that a modern reader might question.",
          "text": "the narrator calls it ['a happy ending']",
          "explanation": "Modern readers may see loss.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "context-interpretation.p-st-story-3",
          "question": "How might a modern reader interpret the ending? [2]",
          "modelAnswer": "As a tragedy: she sacrifices her ambition because of social expectations.\nThe narrator's \"happy ending\" may seem ironic or troubling today.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
