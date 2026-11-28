import type { Topic } from "../../schema";

export const commasListsOpeners: Topic = {
  id: "commas-lists-openers",
  title: "Commas in lists and after openers",
  summary: "\"Let's eat, Grandma\" versus \"Let's eat Grandma\": commas in lists and between adjectives, after opening words and phrases, and before the name of the person spoken to.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two family messages: \"Let's eat, Grandma!\" and \"Let's eat Grandma!\""],
      question: {
        kind: "mcq",
        id: "commas-lists-openers.hook",
        question: "What does the comma change?",
        options: [
          { text: "With it, Grandma is being spoken to; without it, she's on the menu", correct: true, feedback: "Yes. The comma separates the name of the person addressed. One small mark, a very different meaning." },
          { text: "Nothing: commas are just pauses", feedback: "Commas change meaning, not just rhythm. Read the second one literally." },
          { text: "The comma makes it a question", feedback: "Questions need a question mark. The comma shows who's being spoken to." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Comma",
      statement: "Commas separate items in a list, mark off opening words and phrases, and set off the name of the person being addressed, so the reader can see how a sentence's parts fit together.",
    },
    {
      type: "chat",
      messages: [
        "**Lists:** put commas between items, with *and* or *or* before the last: \"We need flour, eggs, milk and sugar.\" In British English the comma before *and* is usually left out, but add it if the list would be unclear without it.",
        "**Adjectives:** use a comma between two adjectives that each describe the noun separately: \"a long, hot day\". Test: if you could put *and* between them (long and hot), use a comma. Not in \"a bright red car\": bright describes red.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "commas-lists-openers.list",
        question: "Which list is punctuated correctly?",
        options: [
          { text: "I packed a torch, a map, a compass and some snacks.", correct: true, feedback: "Yes. Commas between items, and before the last one." },
          { text: "I packed a torch a map a compass and some snacks.", feedback: "List items need commas between them." },
          { text: "I packed, a torch, a map, a compass, and, some snacks.", feedback: "No comma after packed or after and." },
          { text: "I packed a torch, a map, a compass, some snacks.", feedback: "The last item needs and (or or) before it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**After openers:** a comma follows an opening word, phrase or subordinate clause (Lesson 2.3): \"However, …\", \"In the morning, …\", \"When the bell rang, …\". Very short openers can skip it (\"Today we went…\").",
        "**Direct address:** commas set off the name of the person spoken to: \"Thanks, Sam.\" \"Sam, can you help?\" \"I think, Sam, that you're right.\"",
        "**Yes, no and interjections:** \"Yes, I'm coming.\" \"Oh, I forgot.\"",
      ],
    },
    {
      type: "visual",
      visual: "punctuation-switch",
      caption: "Switch the punctuation on and off and watch the meaning change. Start with the comma set.",
    },
    {
      type: "trap",
      messages: ["\"I'd like to thank my parents, Malala Yousafzai and the Prime Minister.\""],
      question: {
        kind: "mcq",
        id: "commas-lists-openers.ambiguous",
        question: "What's the problem?",
        options: [
          { text: "It can read as if the parents are Malala Yousafzai and the Prime Minister", correct: true, feedback: "Yes. A comma before and (\"…, Malala Yousafzai, and the Prime Minister\") makes it a clear list of three. Use it when it prevents confusion." },
          { text: "There are too many commas", feedback: "The problem is one comma too few." },
          { text: "Names shouldn't be in lists", feedback: "They can be; the punctuation just needs to make the meaning clear." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Add the commas: \"Yes Mia we visited Lima Cusco and Arequipa and after that we flew home.\"",
      steps: [
        "Yes at the start: \"Yes,\".",
        "Mia is being spoken to: commas round it: \"Yes, Mia,\".",
        "The list: \"Lima, Cusco and Arequipa\". The opener of the second part: \"and after that, we flew home\" (optional for a short opener).",
      ],
      answer: "Yes, Mia, we visited Lima, Cusco and Arequipa, and after that we flew home.",
    },
    {
      type: "explain-it",
      id: "commas-lists-openers.teach",
      prompt: "Teach it: when do you put a comma between two adjectives, and when don't you? Use examples.",
      modelAnswer:
        "Put a comma between two adjectives when each one describes the noun on its own, so you could put and between them: \"a cold, wet morning\" (cold and wet). Don't use a comma when the first adjective describes the second, or the words work as a unit: \"a dark blue coat\" (dark describes blue) or \"a big black dog\", where and would sound odd.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "commas-lists-openers.exam-fix",
          question: "Add the missing commas: \"Ade can you bring cups plates and napkins?\"",
          fields: [{ answers: ["Ade, can you bring cups, plates and napkins?", "Ade, can you bring cups, plates, and napkins?"], format: "sentence" }],
          explanation: "A comma after the name of the person addressed, and between list items.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "commas-lists-openers.exam-tap",
          question: "Tap the comma that shouldn't be there.",
          text: "Before the race, we stretched, drank water and[,] waited nervously.",
          explanation: "The comma after and splits it from the last item in the list. The comma after race (after an opener) and the one after stretched (between list items) are correct.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "commas-lists-openers.exam-adjectives",
          question: "Which needs a comma between the adjectives?",
          options: [
            { text: "a crowded noisy market", correct: true, feedback: "Yes. Crowded and noisy both describe the market separately: a crowded, noisy market." },
            { text: "a pale green shirt", feedback: "Pale describes green, so no comma." },
            { text: "a little old man", feedback: "Little old works as a unit; and would sound odd, so no comma." },
            { text: "three red apples", feedback: "Three is a number, not a separate describing word: no comma." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Direct address", meaning: "Naming the person you're speaking to; the name is set off by commas (Thanks, Sam)." }],
      points: [
        "Lists: commas between items, and/or before the last (comma before and only if it helps clarity).",
        "Adjectives: comma if you could put and between them (a long, hot day).",
        "After openers: However, … / In the morning, … / When it rained, …",
        "Direct address: Sam, come here. / Thanks, Sam.",
        "Yes, no, oh: Yes, I'm coming.",
      ],
      mistakes: ["Don't put a comma after and in a list.", "Don't forget the comma before a name you're addressing."],
      examTips: ["Read a sentence aloud: if a comma changes or clarifies the meaning, it's probably needed."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "commas-lists-openers.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "We saw lions, zebras and giraffes.",
          "correct": true,
          "feedback": "Yes. Commas between items, and before the last."
        },
        {
          "text": "We saw, lions, zebras and giraffes.",
          "feedback": "No comma after saw."
        },
        {
          "text": "We saw lions zebras and giraffes.",
          "feedback": "The list needs commas."
        },
        {
          "text": "We saw lions, zebras, and, giraffes.",
          "feedback": "No comma after and."
        }
      ]
    },
    {
      "id": "commas-lists-openers.p-address",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence shows that Maria is being spoken to?",
      "options": [
        {
          "text": "Don't worry Maria, I'll help.",
          "feedback": "The name needs a comma on both sides here."
        },
        {
          "text": "Don't worry Maria I'll help.",
          "feedback": "Without commas, Maria runs into the sentence."
        },
        {
          "text": "Don't worry, Maria I'll help.",
          "feedback": "A second comma is needed after Maria."
        },
        {
          "text": "Don't worry, Maria, I'll help.",
          "correct": true,
          "feedback": "Yes. Commas set off the name of the person addressed."
        }
      ]
    },
    {
      "id": "commas-lists-openers.p-tap-list-comma",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that is wrong.",
      "text": "For the trip we need tents, sleeping bags, torches and[,] food.",
      "explanation": "No comma after and in a list. The other commas separate the list items.",
      "form": "tap"
    },
    {
      "id": "commas-lists-openers.p-tap-adjective-comma",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comma that shouldn't be there.",
      "text": "It was a cold, wet morning, and she wore her dark[,] blue coat.",
      "explanation": "Dark describes blue, so no comma. Cold, wet is right (cold and wet), and the comma before and joins two main clauses.",
      "form": "tap"
    },
    {
      "id": "commas-lists-openers.p-sort-adjectives",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Should there be a comma between the adjectives?",
      "columns": [
        "Comma",
        "No comma"
      ],
      "rows": [
        {
          "label": "a long ___ tiring journey",
          "answer": [
            0
          ]
        },
        {
          "label": "a pale ___ green wall",
          "answer": [
            1
          ]
        },
        {
          "label": "a bright ___ cheerful room",
          "answer": [
            0
          ]
        },
        {
          "label": "a big ___ old house",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Long and tiring, bright and cheerful each describe the noun (comma). Pale describes green, and big old works as a unit (no comma).",
      "form": "table"
    },
    {
      "id": "commas-lists-openers.p-fix-list",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Add the missing commas: \"I need eggs butter flour and sugar.\"",
      "fields": [
        {
          "answers": [
            "I need eggs, butter, flour and sugar."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "I need eggs, butter, flour, and sugar."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Commas between the list items.",
      "form": "fix"
    },
    {
      "id": "commas-lists-openers.p-fix-yes",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Add the missing commas: \"Yes Dad I've finished.\"",
      "fields": [
        {
          "answers": [
            "Yes, Dad, I've finished."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A comma after Yes, and commas round Dad (the person addressed).",
      "form": "fix"
    },
    {
      "id": "commas-lists-openers.p-fix-opener-list",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Add all the missing commas: \"However we still need plates cups and a long thin knife.\"",
      "fields": [
        {
          "answers": [
            "However, we still need plates, cups and a long, thin knife."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "However, we still need plates, cups, and a long, thin knife."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However, (opener); plates, cups (list); long, thin (both describe the knife).",
      "form": "fix"
    },
    {
      "id": "commas-lists-openers.p-short-grandma",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how the comma changes the meaning of \"Let's eat, Grandma!\" compared with \"Let's eat Grandma!\" [2]",
      "modelAnswer": "With the comma, Grandma is the person being spoken to, so she is being invited to eat.\nWithout it, Grandma becomes the object of eat, so it sounds as if she is the food.",
      "form": "short"
    },
    {
      "id": "commas-lists-openers.p-write-market",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe a market in 3–4 sentences. Include a list, a pair of adjectives with a comma, an opening phrase followed by a comma, and someone being spoken to. [4]",
      "modelAnswer": "Includes a correctly punctuated list.\nIncludes two adjectives correctly separated by a comma.\nIncludes an opening word or phrase followed by a comma.\nIncludes direct address with the name set off by commas.",
      "form": "writing"
    },
    {
      "id": "commas-lists-openers.p-st-recipe",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the recipe introduction.\n\"First you will need rice onions tomatoes and a large heavy pan. Chef Kemi says Yes it takes time but it's worth it.\"",
      "parts": [
        {
          "kind": "typed",
          "id": "commas-lists-openers.p-st-recipe-1",
          "question": "Rewrite the first sentence with all the commas it needs.",
          "fields": [
            {
              "answers": [
                "First, you will need rice, onions, tomatoes and a large, heavy pan.",
                "First, you will need rice, onions, tomatoes, and a large, heavy pan."
              ],
              "format": "sentence"
            }
          ],
          "explanation": "First, (opener); rice, onions, tomatoes (list); large, heavy (two adjectives).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "commas-lists-openers.p-st-recipe-2",
          "question": "Why is there no comma in \"a large heavy pan\" in a correct version?",
          "options": [
            {
              "text": "There should be one: large and heavy each describe the pan",
              "correct": true,
              "feedback": "Yes. You could say large and heavy, so a comma goes between them."
            },
            {
              "text": "Because pan is short",
              "feedback": "Length doesn't matter."
            },
            {
              "text": "Because adjectives never take commas",
              "feedback": "They do when each describes the noun separately."
            },
            {
              "text": "Because it's at the end of the list",
              "feedback": "The position in the list doesn't change the adjective rule."
            }
          ]
        },
        {
          "kind": "written",
          "id": "commas-lists-openers.p-st-recipe-3",
          "question": "Explain where a comma is needed in \"Yes it takes time\" and why.",
          "modelAnswer": "A comma is needed after Yes: \"Yes, it takes time\".\nYes is an introductory word, so a comma separates it from the rest of the sentence.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
