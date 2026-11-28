import type { Topic } from "../../schema";

export const directSpeech: Topic = {
  id: "direct-speech",
  title: "Punctuating direct speech",
  summary: "Speech marks, the comma inside them, the capital letter, question and exclamation marks, speech split by \"she said\", and a new line for each new speaker.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Ama said the teacher is late."],
      question: {
        kind: "mcq",
        id: "direct-speech.hook",
        question: "Punctuate it so the teacher is the one speaking.",
        options: [
          { text: "\"Ama,\" said the teacher, \"is late.\"", correct: true, feedback: "Yes. The speech marks show the teacher said \"Ama is late\", split around said the teacher." },
          { text: "Ama said, \"The teacher is late.\"", feedback: "Here Ama is the speaker." },
          { text: "\"Ama said the teacher is late.\"", feedback: "Now someone else is saying the whole sentence." },
        ],
      },
      after: ["Speech marks don't just decorate dialogue. They tell the reader who said what."],
    },
    {
      type: "name-it",
      term: "Direct speech",
      statement: "Direct speech gives a speaker's exact words inside speech marks (inverted commas). The spoken words start with a capital letter, and the punctuation that ends them goes inside the closing speech mark.",
    },
    {
      type: "chat",
      messages: [
        "**Speech first:** \"I'm going home**,\"** said Tom. The comma goes inside the speech marks, and *said* stays lower case because the sentence hasn't ended.",
        "**Speaker first:** Tom said**, \"I**'m going home.\" A comma after said, and a capital letter to start the spoken words.",
        "**Questions and exclamations** replace the comma: \"Are you coming**?\"** she asked. \"Watch out**!\"** he shouted. Still lower case for she and he.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "direct-speech.which",
        question: "Which is punctuated correctly?",
        options: [
          { text: "\"We've lost the map,\" Priya whispered.", correct: true, feedback: "Yes. Comma inside the closing speech marks; whispered lower case." },
          { text: "\"We've lost the map\", Priya whispered.", feedback: "The comma belongs inside the speech marks." },
          { text: "\"We've lost the map.\" Priya whispered.", feedback: "A full stop ends the sentence, but Priya whispered is part of it: use a comma." },
          { text: "\"We've lost the map,\" Priya Whispered.", feedback: "Whispered doesn't need a capital: the sentence continues." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Split speech** (one sentence broken by the speaker): \"If you hurry**,\"** said Mum**, \"y**ou'll catch the bus.\" Comma before the break, comma after said, and lower case to continue, because it's still the same sentence.",
        "**Two sentences:** \"I'm late**,\"** said Mum**. \"L**et's go.\" A full stop after said, and a capital for the new sentence.",
        "**New speaker, new line.** Start a new paragraph each time the speaker changes, so readers can follow a conversation without being told who's talking every time.",
      ],
    },
    {
      type: "visual",
      visual: "punctuation-switch",
      caption: "Try the speech-marks set: the same words, but a different speaker.",
    },
    {
      type: "trap",
      messages: ["\"Where are you going?\" She asked."],
      question: {
        kind: "mcq",
        id: "direct-speech.she",
        question: "What's wrong?",
        options: [
          { text: "She should be lower case: the sentence continues after the question mark", correct: true, feedback: "Yes. \"Where are you going?\" she asked. The ? ends the spoken words, not the whole sentence." },
          { text: "The question mark should be outside", feedback: "It belongs inside: it's part of what was said." },
          { text: "Nothing", feedback: "She asked is part of the same sentence, so lower case." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate: can I borrow your bike asked Sam yes said Leo but bring it back by six",
      steps: [
        "Sam's question: \"Can I borrow your bike?\" asked Sam. (Capital C, ? inside, lower-case asked.)",
        "New speaker, new line. Leo's speech is split: \"Yes,\" said Leo, \"but bring it back by six.\"",
        "Check: but stays lower case because Leo's sentence continues.",
      ],
      answer: "\"Can I borrow your bike?\" asked Sam.\n\"Yes,\" said Leo, \"but bring it back by six.\"",
    },
    {
      type: "explain-it",
      id: "direct-speech.teach",
      prompt: "Teach it: explain the punctuation in \"If it rains,\" said Ali, \"we'll stay in.\"",
      modelAnswer:
        "The spoken words are inside speech marks. The speech is one sentence split by said Ali, so there's a comma inside the speech marks before the break, a comma after Ali, and the second part starts with a lower-case we'll because the sentence continues. The full stop goes inside the final speech mark.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "direct-speech.exam-fix",
          question: "Add the punctuation: I'm starving said Jo",
          fields: [{ answers: ["\"I'm starving,\" said Jo.", "'I'm starving,' said Jo."], format: "sentence" }],
          explanation: "Speech marks round the words, a comma inside them, and a full stop at the end: \"I'm starving,\" said Jo.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "direct-speech.exam-tap",
          question: "Tap the word that should not have a capital letter.",
          text: "\"Is anyone there?\" [He] called into the dark.",
          explanation: "The question mark ends the spoken words, not the sentence: he called stays lower case.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "direct-speech.exam-split",
          question: "Which split sentence is correct?",
          options: [
            { text: "\"When we get there,\" said Dad, \"we'll find a hotel.\"", correct: true, feedback: "Yes. Commas either side of said Dad, and lower-case we'll." },
            { text: "\"When we get there,\" said Dad. \"We'll find a hotel.\"", feedback: "It's one sentence split in two, so a comma after Dad and lower case." },
            { text: "\"When we get there\" said Dad, \"we'll find a hotel.\"", feedback: "A comma is needed inside the first speech marks." },
            { text: "\"When we get there,\" said Dad, \"We'll find a hotel.\"", feedback: "The sentence continues, so we'll is lower case." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Direct speech", meaning: "A speaker's exact words, inside speech marks (\"…\" or '…')." }],
      points: [
        "\"Words,\" said Tom. / Tom said, \"Words.\" / \"Words?\" she asked. / \"Words!\" he shouted.",
        "Punctuation ending the speech goes inside the closing speech mark.",
        "Spoken words start with a capital; said/asked after the speech stays lower case.",
        "Split sentence: \"If you hurry,\" said Mum, \"you'll make it.\" Two sentences: \"I'm late,\" said Mum. \"Let's go.\"",
        "New speaker, new line.",
        "Single or double speech marks are both fine: be consistent.",
      ],
      mistakes: ["Don't put the comma outside the speech marks.", "Don't capitalise said or she after the speech."],
      examTips: ["In narrative writing, a little well-punctuated dialogue shows control and brings characters to life."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "direct-speech.p-comma-inside",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "\"It's cold.\" said Ravi.",
          "feedback": "Use a comma, not a full stop: the sentence continues."
        },
        {
          "text": "\"It's cold,\" Said Ravi.",
          "feedback": "Said stays lower case."
        },
        {
          "text": "\"It's cold,\" said Ravi.",
          "correct": true,
          "feedback": "Yes. The comma goes inside the speech marks."
        },
        {
          "text": "\"It's cold\", said Ravi.",
          "feedback": "The comma belongs inside."
        }
      ]
    },
    {
      "id": "direct-speech.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "\"Can you help me,\" asked the old man?",
          "feedback": "The question mark belongs with the spoken words."
        },
        {
          "text": "\"Can you help me\"? asked the old man.",
          "feedback": "The question mark goes inside the speech marks."
        },
        {
          "text": "\"Can you help me?\" asked the old man.",
          "correct": true,
          "feedback": "Yes. The question mark goes inside, and asked stays lower case."
        },
        {
          "text": "\"Can you help me?\" Asked the old man.",
          "feedback": "Asked is lower case: the sentence continues."
        }
      ]
    },
    {
      "id": "direct-speech.p-two-sentences",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct when the speaker says two separate sentences?",
      "options": [
        {
          "text": "\"I'm late\" said Mum. \"Let's go.\"",
          "feedback": "A comma is needed inside the first speech marks."
        },
        {
          "text": "\"I'm late,\" said Mum. \"Let's go.\"",
          "correct": true,
          "feedback": "Yes. A full stop after Mum, and a capital for the new sentence."
        },
        {
          "text": "\"I'm late,\" said Mum. \"let's go.\"",
          "feedback": "A new sentence needs a capital."
        },
        {
          "text": "\"I'm late,\" said Mum, \"let's go.\"",
          "feedback": "That treats it as one sentence. These are two."
        }
      ]
    },
    {
      "id": "direct-speech.p-tap-capital",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should be lower case.",
      "text": "\"Watch out!\" [Shouted] the driver.",
      "explanation": "The exclamation mark ends the spoken words, not the sentence: shouted is lower case.",
      "form": "tap"
    },
    {
      "id": "direct-speech.p-tap-split",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the punctuation mark that is wrong.",
      "text": "\"If we leave now,\" said Kofi[.] \"we'll beat the traffic.\"",
      "explanation": "It's one sentence split by said Kofi, so a comma, not a full stop: \"If we leave now,\" said Kofi, \"we'll beat the traffic.\"",
      "form": "tap"
    },
    {
      "id": "direct-speech.p-sort-direct",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Direct or reported speech?",
      "columns": [
        "Direct",
        "Reported"
      ],
      "rows": [
        {
          "label": "\"I'll be there,\" he promised.",
          "answer": [
            0
          ]
        },
        {
          "label": "He promised that he would be there.",
          "answer": [
            1
          ]
        },
        {
          "label": "She asked whether I was free.",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Are you free?\" she asked.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Speech marks and the exact words = direct; no speech marks, shifted pronouns and tenses = reported.",
      "form": "table"
    },
    {
      "id": "direct-speech.p-sort-correct",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or incorrect?",
      "columns": [
        "Correct",
        "Incorrect"
      ],
      "rows": [
        {
          "label": "\"Stop!\" she cried.",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Stop!\" She cried.",
          "answer": [
            1
          ]
        },
        {
          "label": "She cried, \"Stop!\"",
          "answer": [
            0
          ]
        },
        {
          "label": "She cried \"stop!\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Lower-case she after the speech; a comma before speech and a capital to start it.",
      "form": "table"
    },
    {
      "id": "direct-speech.p-fix-basic",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Add the punctuation: where are my keys asked Dad",
      "fields": [
        {
          "answers": [
            "\"Where are my keys?\" asked Dad.",
            "'Where are my keys?' asked Dad."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Speech marks, capital W, a question mark inside, full stop at the end.",
      "form": "fix"
    },
    {
      "id": "direct-speech.p-fix-before",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Add the punctuation: Leila said we should go now",
      "fields": [
        {
          "answers": [
            "Leila said, \"We should go now.\"",
            "Leila said, 'We should go now.'"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Comma after said, speech marks, capital We, full stop inside.",
      "form": "fix"
    },
    {
      "id": "direct-speech.p-fix-split",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Add the punctuation: if you finish early said the teacher you can read",
      "fields": [
        {
          "answers": [
            "\"If you finish early,\" said the teacher, \"you can read.\"",
            "'If you finish early,' said the teacher, 'you can read.'"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Split speech: commas either side of said the teacher, lower-case you.",
      "form": "fix"
    },
    {
      "id": "direct-speech.p-fix-two",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add the punctuation (two sentences): it's late said Ben we should go",
      "fields": [
        {
          "answers": [
            "\"It's late,\" said Ben. \"We should go.\"",
            "'It's late,' said Ben. 'We should go.'"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Two sentences: full stop after Ben, capital We.",
      "form": "fix"
    },
    {
      "id": "direct-speech.p-short-comma",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain where the comma goes in \"I'm hungry,\" said Zara, and why. [2]",
      "modelAnswer": "The comma goes inside the closing speech marks, after hungry.\nIt separates the spoken words from said Zara, because the sentence continues.",
      "form": "short"
    },
    {
      "id": "direct-speech.p-short-new-line",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why writers start a new line for each new speaker, and give one other rule for setting out dialogue. [3]",
      "modelAnswer": "Starting a new line for each speaker shows the reader that the speaker has changed.\nIt means the writer doesn't have to say who is speaking every time, so dialogue flows.\nAnother correct rule, e.g. punctuation that ends the speech goes inside the speech marks, or spoken words start with a capital.",
      "form": "short"
    },
    {
      "id": "direct-speech.p-write-dialogue",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a short conversation (3–4 lines) between two friends planning a trip, punctuated correctly. [3]",
      "modelAnswer": "Writes 3–4 lines of dialogue between two speakers.\nUses speech marks with the correct punctuation inside them.\nStarts a new line for each new speaker.",
      "form": "writing"
    },
    {
      "id": "direct-speech.p-write-scene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a tense scene (5–6 lines) in which two characters argue. Include a question, an exclamation, and one sentence split by a reporting clause. Use varied reporting verbs. [5]",
      "modelAnswer": "Writes a tense argument between two characters.\nIncludes a correctly punctuated question and exclamation in speech.\nIncludes one correctly punctuated split sentence (\"…,\" said X, \"…\").\nUses varied reporting verbs (e.g. snapped, demanded) instead of said each time.\nStarts a new line for each speaker.",
      "form": "writing"
    },
    {
      "id": "direct-speech.p-st-market",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the extract.\n\"How much are the mangoes\" asked Leo.\n\"Two for a dollar,\" said the seller. \"they're the best in town.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "direct-speech.p-st-market-1",
          "question": "What is missing after *mangoes*?",
          "options": [
            {
              "text": "Nothing",
              "feedback": "Something must end the spoken words."
            },
            {
              "text": "A question mark",
              "correct": true,
              "feedback": "Yes. Leo asks a question: \"How much are the mangoes?\""
            },
            {
              "text": "A full stop",
              "feedback": "It's a question."
            },
            {
              "text": "A comma",
              "feedback": "Questions take ?."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "direct-speech.p-st-market-2",
          "question": "Tap the word that needs a capital letter.",
          "text": "\"Two for a dollar,\" said the seller. \"[they're] the best in town.\"",
          "explanation": "It starts a new sentence after said the seller., so They're.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "direct-speech.p-st-market-3",
          "question": "Explain why *said* in the second line stays lower case.",
          "modelAnswer": "The sentence continues after the spoken words (the comma inside the speech marks shows it hasn't ended), so said is lower case.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "direct-speech.p-st-story",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the story extract.\n\"Is anybody there\" whispered Kai. nobody answered. \"I knew it,\" Kai muttered \"it's just the wind.\" then the door slammed.",
      "parts": [
        {
          "kind": "tap",
          "id": "direct-speech.p-st-story-1",
          "question": "Tap the two words that need capitals.",
          "text": "\"Is anybody there\" whispered Kai. [nobody] answered. \"I knew it,\" Kai muttered \"it's just the wind.\" [then] the door slammed.",
          "explanation": "Nobody and Then each start a new sentence.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "direct-speech.p-st-story-2",
          "question": "Rewrite \"I knew it,\" Kai muttered \"it's just the wind.\" correctly as one split sentence.",
          "fields": [
            {
              "answers": [
                "\"I knew it,\" Kai muttered, \"it's just the wind.\"",
                "'I knew it,' Kai muttered, 'it's just the wind.'"
              ],
              "format": "sentence"
            }
          ],
          "explanation": "A comma after muttered, before the speech continues.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "direct-speech.p-st-story-3",
          "question": "Explain what punctuation is missing after *there* and why.",
          "modelAnswer": "A question mark is missing after there (inside the speech marks).\nKai is asking a question, so the spoken words end with ?, and whispered stays lower case.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
