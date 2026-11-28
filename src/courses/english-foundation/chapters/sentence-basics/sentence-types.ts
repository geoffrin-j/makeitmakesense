import type { Topic } from "../../schema";

export const sentenceTypes: Topic = {
  id: "sentence-types",
  title: "Statements, questions, commands and exclamations",
  summary: "The four jobs a sentence can do, how each one is built and punctuated, and how writers use questions and commands to pull readers in.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Four sentences about the same thing:\n\"The shop is closed.\"\n\"Is the shop closed?\"\n\"Close the shop.\"\n\"What a shame the shop is closed!\""],
      question: {
        kind: "mcq",
        id: "sentence-types.hook",
        question: "What changes from one to the next?",
        options: [
          { text: "What the sentence is doing: telling, asking, ordering, exclaiming", correct: true, feedback: "Yes. The topic is the same; the job of each sentence is different." },
          { text: "Only the punctuation", feedback: "The punctuation changes, but so do the word order and the job of each sentence." },
          { text: "The tense", feedback: "They're all in the present. The job of each sentence changes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Four sentence types",
      statement: "A statement tells (ends with a full stop). A question asks (question mark). A command tells someone to do something (full stop, or ! if urgent). An exclamation expresses strong feeling, often starting with What or How (exclamation mark).",
    },
    {
      type: "chat",
      messages: [
        "**Statements** give information: \"The match starts at six.\"",
        "**Questions** ask. They often swap the subject and helping verb (\"Does the match start at six?\") or start with a question word: who, what, where, when, why, how.",
        "**Commands** start with a verb in its base form and have a hidden subject, you: \"**Bring** your boots.\" They're used in instructions, recipes and warnings.",
        "**Exclamations**, in the strict grammar sense, start with *What* or *How* and contain a verb: \"**What** a goal that was!\" \"**How** fast she runs!\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sentence-types.command",
        question: "\"Preheat the oven to 180 °C.\" What type of sentence is it?",
        options: [
          { text: "A command", correct: true, feedback: "Yes. It starts with a verb (preheat) and tells the reader what to do, like every step in a recipe." },
          { text: "A statement", feedback: "It doesn't give information about something; it tells you to act." },
          { text: "A question", feedback: "There's no question mark and nothing is asked." },
          { text: "An exclamation", feedback: "No strong feeling and no What or How opening." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Get out of the road!\""],
      question: {
        kind: "mcq",
        id: "sentence-types.urgent",
        question: "It ends with an exclamation mark. Is it an exclamation?",
        options: [
          { text: "No, it's a command: it starts with a verb and tells someone to act", correct: true, feedback: "Yes. An urgent command can take an exclamation mark, but its type is decided by its job and structure." },
          { text: "Yes, because of the exclamation mark", feedback: "Punctuation alone doesn't decide the type. It starts with a verb and gives an order: a command." },
          { text: "It's a statement", feedback: "It doesn't inform; it orders." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Writers choose sentence types for effect. A **rhetorical question** isn't meant to be answered; it makes the reader think: \"Who wouldn't want cleaner air?\"",
        "**Commands** speak directly to the reader and feel urgent: \"Imagine waking up to silence.\" Both appear a lot in persuasive writing.",
      ],
    },
    {
      type: "worked",
      problem: "Turn \"You recycle your plastic bottles\" into each type.",
      steps: [
        "Question: swap the order and add do: \"Do you recycle your plastic bottles?\"",
        "Command: drop the subject and start with the verb: \"Recycle your plastic bottles.\"",
        "Exclamation: start with What or How: \"How easy it is to recycle your plastic bottles!\"",
      ],
      answer: "Do you recycle…? · Recycle… · How easy it is to recycle…!",
    },
    {
      type: "explain-it",
      id: "sentence-types.teach",
      prompt: "Teach it: what is a rhetorical question, and why might a writer use one in a persuasive speech?",
      modelAnswer:
        "A rhetorical question is a question asked for effect, not because the writer wants an answer, such as \"Do we really want our parks to disappear?\" In a persuasive speech it makes the audience think about the issue and feel they're being spoken to directly, and it nudges them towards the answer the speaker wants.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sentence-types.exam-sort",
          question: "What type is each sentence?",
          columns: ["Statement", "Question", "Command", "Exclamation"],
          rows: [
            { label: "Turn left at the bank.", answer: [2] },
            { label: "What a beautiful view this is!", answer: [3] },
            { label: "The museum opens at nine.", answer: [0] },
            { label: "Where did you park?", answer: [1] },
          ],
          explanation: "Turn (verb first) is a command; What a … is! is an exclamation; the museum sentence informs; where … ? asks.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "sentence-types.exam-fix",
          question: "Add the missing punctuation: \"how did you get here so quickly\"",
          fields: [{ answers: ["How did you get here so quickly?"], format: "sentence" }],
          explanation: "A question needs a capital at the start and a question mark at the end.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "sentence-types.exam-rhetorical",
          question: "\"Isn't it time we protected our oceans?\" Why does the writer use a question here?",
          options: [
            { text: "To make the reader think and agree, without expecting a reply", correct: true, feedback: "Yes. It's a rhetorical question, a classic persuasive technique." },
            { text: "Because the writer doesn't know the answer", feedback: "The writer clearly thinks the answer is yes; the question is for effect." },
            { text: "To give an instruction", feedback: "That would be a command (Protect our oceans)." },
            { text: "To state a fact", feedback: "It's an opinion phrased as a question." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Statement", meaning: "Gives information; ends with a full stop." },
        { term: "Question", meaning: "Asks something; ends with a question mark." },
        { term: "Command", meaning: "Tells someone to do something; starts with a verb; subject you is understood." },
        { term: "Exclamation", meaning: "Shows strong feeling; strictly, starts with What or How and has a verb; ends with !" },
        { term: "Rhetorical question", meaning: "A question asked for effect, not for an answer." },
      ],
      points: [
        "Questions swap the subject and helping verb (Is it…?) or use who, what, where, when, why, how.",
        "An urgent command can end with ! but is still a command.",
        "Persuasive writing uses rhetorical questions and commands to involve the reader.",
      ],
      mistakes: ["Don't decide the type by punctuation alone.", "Don't forget the question mark on a question."],
      examTips: ["Vary sentence types in your own writing: a well-placed question or command keeps readers engaged."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sentence-types.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is a question?",
      "options": [
        {
          "text": "Look for my keys.",
          "feedback": "That's a command."
        },
        {
          "text": "What a mess my keys are in!",
          "feedback": "That's an exclamation."
        },
        {
          "text": "Have you seen my keys?",
          "correct": true,
          "feedback": "Yes. It asks something and ends with a question mark."
        },
        {
          "text": "I have seen your keys.",
          "feedback": "That's a statement."
        }
      ]
    },
    {
      "id": "sentence-types.p-exclamation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is an exclamation in the strict grammar sense?",
      "options": [
        {
          "text": "Are the stars bright tonight?",
          "feedback": "That's a question."
        },
        {
          "text": "How brightly the stars shine tonight!",
          "correct": true,
          "feedback": "Yes. It starts with How, has a verb (shine) and shows strong feeling."
        },
        {
          "text": "The stars are bright tonight!",
          "feedback": "That's a statement said with feeling; it doesn't start with What or How."
        },
        {
          "text": "Look at the stars!",
          "feedback": "It ends with !, but it starts with a verb and tells you to act: a command."
        }
      ]
    },
    {
      "id": "sentence-types.p-sort-types",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What type is each sentence?",
      "columns": [
        "Statement",
        "Question",
        "Command",
        "Exclamation"
      ],
      "rows": [
        {
          "label": "Stir the soup slowly.",
          "answer": [
            2
          ]
        },
        {
          "label": "Why is the sky blue?",
          "answer": [
            1
          ]
        },
        {
          "label": "What a long day it has been!",
          "answer": [
            3
          ]
        },
        {
          "label": "The library is closed today.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Stir (verb first) is a command; why … ? is a question; What a … ! is an exclamation; the library sentence informs.",
      "form": "table"
    },
    {
      "id": "sentence-types.p-fix-question",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add the missing punctuation: \"what time does the film start\"",
      "fields": [
        {
          "answers": [
            "What time does the film start?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A question: capital letter and question mark.",
      "form": "fix"
    },
    {
      "id": "sentence-types.p-fix-exclamation",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add the missing punctuation: \"what a brilliant goal that was\"",
      "fields": [
        {
          "answers": [
            "What a brilliant goal that was!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "An exclamation (What … was): capital letter and exclamation mark.",
      "form": "fix"
    },
    {
      "id": "sentence-types.p-fix-command",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Rewrite as a command: \"You should switch off your phone.\"",
      "fields": [
        {
          "answers": [
            "Switch off your phone."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "Switch your phone off."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A command starts with the verb, and the subject you is understood: Switch off your phone.",
      "form": "fix"
    },
    {
      "id": "sentence-types.p-short-rhetorical",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain what a rhetorical question is, with an example. [2]",
      "modelAnswer": "A rhetorical question is asked for effect, not to get an answer (it makes the listener think or agree).\nA correct example, e.g. \"Who wants to breathe dirty air?\"",
      "form": "short"
    },
    {
      "id": "sentence-types.p-write-four",
      "kind": "written",
      "marks": 4,
      "level": "easy",
      "question": "Write four sentences about your favourite food: one statement, one question, one command and one exclamation. [4]",
      "modelAnswer": "Writes a correct statement ending with a full stop.\nWrites a correct question ending with a question mark.\nWrites a correct command starting with a verb.\nWrites a correct exclamation (starting with What or How) ending with an exclamation mark.",
      "form": "writing"
    },
    {
      "id": "sentence-types.p-write-persuade",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short persuasive paragraph (5–6 sentences) asking students to walk or cycle to school. Use at least one rhetorical question and one command. [5]",
      "modelAnswer": "Argues clearly for walking or cycling to school.\nUses at least one rhetorical question effectively.\nUses at least one command that speaks directly to the reader.\nGives at least two reasons.\nSentences are complete and correctly punctuated.",
      "form": "writing"
    },
    {
      "id": "sentence-types.p-st-speech",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the opening of a speech.\n\"Look around you. What do you see? Plastic on every beach, in every river, in every sea. How much longer can we ignore it? Act now, before it is too late.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "sentence-types.p-st-speech-1",
          "question": "What type is each sentence?",
          "columns": [
            "Statement",
            "Question",
            "Command"
          ],
          "rows": [
            {
              "label": "Look around you.",
              "answer": [
                2
              ]
            },
            {
              "label": "What do you see?",
              "answer": [
                1
              ]
            },
            {
              "label": "How much longer can we ignore it?",
              "answer": [
                1
              ]
            },
            {
              "label": "Act now, before it is too late.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Look and Act start with verbs: commands. The other two ask.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "sentence-types.p-st-speech-2",
          "question": "\"How much longer can we ignore it?\" is a rhetorical question. Why does the speaker use it?",
          "options": [
            {
              "text": "To give an instruction",
              "feedback": "That's what the commands do."
            },
            {
              "text": "Because the speaker wants a number",
              "feedback": "No answer is expected."
            },
            {
              "text": "To make the audience think and feel the problem is urgent",
              "correct": true,
              "feedback": "Yes. No answer is expected; it pushes the audience to agree."
            },
            {
              "text": "To state a fact",
              "feedback": "It's a question used for effect."
            }
          ]
        },
        {
          "kind": "written",
          "id": "sentence-types.p-st-speech-3",
          "question": "Explain why the speaker uses commands at the start and end.",
          "modelAnswer": "Commands speak directly to the audience and make them feel personally involved.\nEnding with a command (Act now) urges the audience to take action, giving the speech urgency.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
