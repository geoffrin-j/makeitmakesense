import type { Topic } from "../../schema";

export const purposeAudience: Topic = {
  id: "purpose-audience",
  title: "Writing for a purpose and audience",
  summary: "Adapting form, content and language to the reader: the conventions of leaflets, articles, reports, speeches and letters, and how to adjust vocabulary, tone and detail for different audiences.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two texts about healthy eating: one for seven-year-olds, one for parents."],
      question: {
        kind: "mcq",
        id: "purpose-audience.hook",
        question: "What should change between them?",
        options: [
          { text: "Vocabulary, sentence length, tone and the kind of examples used", correct: true, feedback: "Yes. The same purpose (to advise) needs different language for different readers." },
          { text: "Nothing: the facts are the same", feedback: "The facts may be the same, but how you present them should change." },
          { text: "Only the title", feedback: "Much more should change." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Each form has conventions:** a **leaflet** has headings, subheadings and bullet points; an **article** has a headline, a strapline and an engaging opening; a **report** has a title, sections and a formal tone; a **speech** uses direct address and a memorable ending; a **formal letter** has a greeting, clear paragraphs and a formal sign-off.",
        "**Audience:** how old? What do they already know? What do they care about? Parents might care about cost and health; teenagers about taste and energy.",
      ],
    },
    {
      type: "name-it",
      term: "Purpose, audience and form",
      statement: "Every writing task has a purpose (why), an audience (who) and a form (what kind of text). Choose content, vocabulary, sentence style, tone and layout to suit all three, and follow the conventions of the form.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "purpose-audience.opening",
        question: "Which opening suits a speech persuading classmates to join a litter-pick?",
        options: [
          { text: "\"Raise your hand if you've ever walked past a crisp packet in the playground.\"", correct: true, feedback: "Yes. Direct address and involvement: right for a speech to peers." },
          { text: "\"Dear Sir or Madam, I am writing to inform you…\"", feedback: "That's a formal letter opening." },
          { text: "\"Litter: A Report. Section 1: Introduction.\"", feedback: "That's a report format." },
          { text: "\"Once upon a time there was a crisp packet.\"", feedback: "A story opening." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Adapting tone:** informative (clear, neutral), persuasive (passionate, direct), advisory (reassuring, friendly but authoritative).",
        "**Mix forms carefully:** an article can include a quotation, a leaflet can include a short case study; but keep the overall conventions of the form you've been asked for.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to write a leaflet for new students, a student writes four long paragraphs with no headings."],
      question: {
        kind: "mcq",
        id: "purpose-audience.leaflet",
        question: "What's wrong?",
        options: [
          { text: "It ignores the conventions of a leaflet: headings, subheadings and short sections help readers find information", correct: true, feedback: "Yes. Form matters as well as content." },
          { text: "It's too short", feedback: "Length isn't the issue." },
          { text: "Leaflets can't be for students", feedback: "They can be for anyone." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Adapt this for 8-year-olds: \"Regular hand-washing significantly reduces the transmission of harmful bacteria.\"",
      steps: [
        "Simplify vocabulary: transmission → spreading; bacteria → germs.",
        "Shorter sentences and a friendly, direct tone.",
        "Add a concrete instruction or example.",
      ],
      answer: "Washing your hands stops germs from spreading. Scrub with soap for as long as it takes to sing \"Happy Birthday\" twice!",
    },
    {
      type: "explain-it",
      id: "purpose-audience.teach",
      prompt: "Teach it: how should a piece of writing change when the audience changes?",
      modelAnswer:
        "The vocabulary should suit what the readers know, so simpler words for young children and more technical terms for experts. Sentence length, tone and examples should change too, choosing examples the audience cares about. The level of formality should match the relationship, and the form's conventions, such as headings in a leaflet, should always be followed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "purpose-audience.exam-sort",
          question: "Which form does each feature belong to?",
          columns: ["Leaflet", "Article", "Speech", "Formal letter"],
          rows: [
            { label: "Headline and strapline", answer: [1] },
            { label: "Yours faithfully", answer: [3] },
            { label: "Bullet points under subheadings", answer: [0] },
            { label: "\"Thank you for listening.\"", answer: [2] },
          ],
          explanation: "Each form has its own conventions.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "purpose-audience.exam-tap",
          question: "Tap the word in the task that tells you the audience.",
          text: "Write an article for [parents] explaining why sleep matters for teenagers.",
          explanation: "The article is written for parents (teenagers are the topic).",
        },
        {
          format: "writing",
          kind: "written",
          id: "purpose-audience.exam-write",
          question: "Write the opening of a leaflet (a title, a subheading and three bullet points) advising new students on their first week at secondary school. [4]",
          modelAnswer: "Includes a clear, engaging title.\nUses a subheading to organise the information.\nGives three useful, specific bullet-point tips.\nUses a friendly, reassuring tone suited to new students.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Conventions", meaning: "The usual features of a form (headings in a leaflet, a headline in an article)." }],
      points: [
        "Decode purpose, audience and form.",
        "Leaflet: headings, bullets. Article: headline, strapline. Report: sections, formal. Speech: direct address. Letter: greeting, sign-off.",
        "Adapt vocabulary, sentence length, tone and examples.",
      ],
      mistakes: ["Don't ignore the form's conventions."],
      examTips: ["Audience and purpose are part of what's marked in directed writing tasks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "purpose-audience.p-convention",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which feature belongs to a newspaper article?",
      "options": [
        {
          "text": "A rhyme scheme",
          "feedback": "That's a poem."
        },
        {
          "text": "Dear Sir or Madam",
          "feedback": "That's a letter."
        },
        {
          "text": "Stage directions",
          "feedback": "That's a script."
        },
        {
          "text": "A headline",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "purpose-audience.p-audience",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which change best adapts a text about recycling for six-year-olds?",
      "options": [
        {
          "text": "Adding technical terms",
          "feedback": "Too hard."
        },
        {
          "text": "Making it formal",
          "feedback": "Too distant."
        },
        {
          "text": "Using short sentences, simple words and a friendly, direct tone",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Removing all examples",
          "feedback": "Examples help children."
        }
      ]
    },
    {
      "id": "purpose-audience.p-sort-forms",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which form does each feature belong to?",
      "columns": [
        "Leaflet",
        "Formal letter",
        "Speech"
      ],
      "rows": [
        {
          "label": "Yours sincerely",
          "answer": [
            1
          ]
        },
        {
          "label": "Bullet points under subheadings",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Thank you for listening.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Forms have conventions.",
      "form": "table"
    },
    {
      "id": "purpose-audience.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite formally for a letter: \"Can you fix the swings ASAP?\"",
      "fields": [
        {
          "answers": [
            "Could you repair the swings as soon as possible?",
            "Please could you repair the swings as soon as possible?",
            "Could the swings be repaired as soon as possible?",
            "Could you fix the swings as soon as possible?",
            "Please could you fix the swings as soon as possible?",
            "I would be grateful if the swings could be repaired as soon as possible."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Avoid abbreviations like ASAP; use polite, formal phrasing.",
      "form": "fix"
    },
    {
      "id": "purpose-audience.p-short-adapt",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A school is writing about a new homework policy for two audiences: students and parents. Give three things that should change between the versions. [3]",
      "modelAnswer": "Vocabulary and formality (more informal for students).\nThe examples and points chosen (what each audience cares about).\nThe tone (encouraging for students, reassuring and informative for parents).",
      "form": "short"
    },
    {
      "id": "purpose-audience.p-st-task",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the task.\n\"Write a leaflet for Year 7 students giving advice on how to settle into secondary school.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "purpose-audience.p-st-task-1",
          "question": "Decode the task.",
          "columns": [
            "Form",
            "Audience",
            "Purpose"
          ],
          "rows": [
            {
              "label": "leaflet",
              "answer": [
                0
              ]
            },
            {
              "label": "Year 7 students",
              "answer": [
                1
              ]
            },
            {
              "label": "to advise",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Form, audience, purpose.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "purpose-audience.p-st-task-2",
          "question": "Which feature should the leaflet include?",
          "options": [
            {
              "text": "A rhyme scheme",
              "feedback": "That's a poem."
            },
            {
              "text": "Subheadings and bullet points",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Dear Sir or Madam",
              "feedback": "That's a letter."
            },
            {
              "text": "Stage directions",
              "feedback": "That's a script."
            }
          ]
        },
        {
          "kind": "written",
          "id": "purpose-audience.p-st-task-3",
          "question": "Write one suitable subheading for the leaflet. [1]",
          "modelAnswer": "A clear, friendly subheading, e.g. \"Finding Your Way Around\".",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
