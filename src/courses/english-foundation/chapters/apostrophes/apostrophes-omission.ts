import type { Topic } from "../../schema";

export const apostrophesOmission: Topic = {
  id: "apostrophes-omission",
  title: "Apostrophes for missing letters",
  summary: "Don't, I'm, won't, could've: where the apostrophe goes when letters are left out, the tricky ones, and when contractions don't belong in your writing.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Which spelling is right: \"do'nt\" or \"don't\"?"],
      question: {
        kind: "mcq",
        id: "apostrophes-omission.hook",
        question: "Choose one.",
        options: [
          { text: "don't", correct: true, feedback: "Yes. Do not loses the o in not, so the apostrophe goes exactly where the o was: don't." },
          { text: "do'nt", feedback: "The apostrophe doesn't go between the two words; it goes where the missing letter was: the o of not." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Apostrophe of omission",
      statement: "An apostrophe shows where letters have been left out when two words are joined into a contraction: do not → don't, I am → I'm, it is → it's.",
    },
    {
      type: "chat",
      messages: [
        "Put the apostrophe where the letters were removed:\nI am → I'**m** · you are → you'**re** · he is → he'**s** · they have → they'**ve** · we will → we'**ll** · she would → she'**d** · is not → isn'**t** · could have → could'**ve**",
        "Two irregular ones: **will not → won't** and **cannot → can't** (cannot is one word, so there's only one apostrophe).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "apostrophes-omission.they-are",
        question: "What is the contraction of *they are*?",
        options: [
          { text: "they're", correct: true, feedback: "Yes. The a of are is missing." },
          { text: "their", feedback: "Their means belonging to them; it isn't a contraction." },
          { text: "there", feedback: "There is a place." },
          { text: "the'yre", feedback: "The apostrophe goes where the a was: they're." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**'s** can stand for *is* or *has*: \"She's late\" (is), \"She's left\" (has). **'d** can stand for *had* or *would*: \"I'd gone\" (had), \"I'd go\" (would).",
        "**When to use them:** contractions suit informal writing, dialogue and friendly letters. In formal writing (essays, reports, formal letters) write the words in full: *do not*, *it is*.",
      ],
    },
    {
      type: "trap",
      messages: ["\"I could've been a contender.\""],
      question: {
        kind: "mcq",
        id: "apostrophes-omission.could-ve",
        question: "What does *could've* stand for?",
        options: [
          { text: "could have", correct: true, feedback: "Yes. 've is have. That's why \"could of\" is wrong: it comes from mishearing could've." },
          { text: "could of", feedback: "\"Could of\" isn't standard English. 've always stands for have." },
          { text: "could even", feedback: "The 've replaces the ha of have." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite formally, without contractions: \"We can't come because it's late and we've got school tomorrow, so we'll call you.\"",
      steps: [
        "can't → cannot; it's → it is (here 's = is).",
        "we've → we have; we'll → we will.",
      ],
      answer: "We cannot come because it is late and we have got school tomorrow, so we will call you.",
    },
    {
      type: "explain-it",
      id: "apostrophes-omission.teach",
      prompt: "Teach it: how do you know where to put the apostrophe in a contraction?",
      modelAnswer:
        "Write the two full words, cross out the letters that are dropped, and put the apostrophe exactly where those letters were. For example, should not drops the o of not, so it becomes shouldn't, with the apostrophe between n and t, not between the two words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "apostrophes-omission.exam-fix",
          question: "Correct the apostrophes: \"I did'nt know they we're coming.\"",
          fields: [{ answers: ["I didn't know they were coming."], format: "sentence" }],
          explanation: "Did not → didn't (apostrophe where the o was). Were is a past verb, not a contraction: no apostrophe.",
          marks: 2,
        },
        {
          format: "sort",
          kind: "grid",
          id: "apostrophes-omission.exam-sort",
          question: "What does each contraction stand for?",
          columns: ["is", "has", "had", "would"],
          rows: [
            { label: "She's finished her homework.", answer: [1] },
            { label: "He's very tall.", answer: [0] },
            { label: "I'd love to come.", answer: [3] },
            { label: "We'd already eaten.", answer: [2] },
          ],
          explanation: "She has finished; he is tall; I would love; we had eaten (had + participle).",
        },
        {
          format: "tap",
          kind: "tap",
          id: "apostrophes-omission.exam-tap",
          question: "Tap the two contractions that are spelt wrongly.",
          text: "You [wo'nt] believe it, but she [has'nt] replied yet and it's nearly midnight.",
          explanation: "Will not → won't; has not → hasn't. It's (it is) is correct.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Contraction", meaning: "Two words joined, with an apostrophe where letters are missing (do not → don't)." }],
      points: [
        "The apostrophe goes where the letters were: didn't, shouldn't, they're, we've.",
        "Irregular: won't (will not), can't (cannot).",
        "'s = is or has; 'd = had or would; 've = have (could've, never could of).",
        "Use contractions in informal writing and dialogue; write words in full in formal writing.",
      ],
      mistakes: ["Don't put the apostrophe between the words (do'nt).", "Don't add apostrophes to ordinary words (we're for were)."],
      examTips: ["In a formal letter or report task, avoid contractions: it's part of matching your register."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "apostrophes-omission.p-cant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the contraction of *cannot*?",
      "options": [
        {
          "text": "cann't",
          "feedback": "Only one n: can't."
        },
        {
          "text": "can't",
          "correct": true,
          "feedback": "Yes. Cannot is one word, so one apostrophe where the no was."
        },
        {
          "text": "ca'nt",
          "feedback": "The apostrophe goes where the missing letters were: can't."
        },
        {
          "text": "cant",
          "feedback": "It needs an apostrophe."
        }
      ]
    },
    {
      "id": "apostrophes-omission.p-s-has",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In \"She's lived here for years\", what does *'s* stand for?",
      "options": [
        {
          "text": "has",
          "correct": true,
          "feedback": "Yes. She has lived (has + past participle)."
        },
        {
          "text": "is",
          "feedback": "She is lived doesn't work: it's she has lived."
        },
        {
          "text": "possession",
          "feedback": "It's a contraction, not ownership."
        },
        {
          "text": "was",
          "feedback": "'s never stands for was."
        }
      ]
    },
    {
      "id": "apostrophes-omission.p-tap-contractions",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two contractions spelt wrongly.",
      "text": "I [have'nt] seen it, and I [do'nt] want to.",
      "explanation": "Have not → haven't; do not → don't.",
      "form": "tap"
    },
    {
      "id": "apostrophes-omission.p-tap-were",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words that have apostrophes but shouldn't.",
      "text": "They [we're] late because the [bus'] broke down, but they're here now.",
      "explanation": "Were is a past verb, and bus is the subject here (no possession). They're (they are) is correct.",
      "form": "tap"
    },
    {
      "id": "apostrophes-omission.p-sort-full",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What does each contraction stand for?",
      "columns": [
        "will not",
        "I am",
        "they are",
        "could have"
      ],
      "rows": [
        {
          "label": "won't",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm",
          "answer": [
            1
          ]
        },
        {
          "label": "they're",
          "answer": [
            2
          ]
        },
        {
          "label": "could've",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "won't = will not (irregular); I'm = I am; they're = they are; could've = could have.",
      "form": "table"
    },
    {
      "id": "apostrophes-omission.p-fix-isnt",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the apostrophe: \"It is'nt fair.\"",
      "fields": [
        {
          "answers": [
            "It isn't fair."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Is not → isn't: the apostrophe replaces the o.",
      "form": "fix"
    },
    {
      "id": "apostrophes-omission.p-fix-formal",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Rewrite formally, without contractions: \"We're sure it's the best plan.\"",
      "fields": [
        {
          "answers": [
            "We are sure it is the best plan."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "We're → we are; it's → it is.",
      "form": "fix"
    },
    {
      "id": "apostrophes-omission.p-short-where",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain where the apostrophe goes in *shouldn't* and why. [2]",
      "modelAnswer": "It goes between the n and the t (shouldn't).\nIt replaces the missing letter o from not (should not).",
      "form": "short"
    },
    {
      "id": "apostrophes-omission.p-write-chat",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a short, informal message (3 sentences) to a friend using at least three contractions correctly. [3]",
      "modelAnswer": "Writes three sentences in an informal, friendly tone.\nUses at least three contractions.\nPlaces every apostrophe where the missing letters were.",
      "form": "writing"
    },
    {
      "id": "apostrophes-omission.p-st-note",
      "kind": "case",
      "marks": 7,
      "level": "easy",
      "passage": "Read the note.\n\"Mum, I'm at Leah's house. We've finished our homework and we'll be home by six. Don't worry!\"",
      "parts": [
        {
          "kind": "grid",
          "id": "apostrophes-omission.p-st-note-1",
          "question": "What does each contraction stand for?",
          "columns": [
            "I am",
            "we have",
            "we will",
            "do not"
          ],
          "rows": [
            {
              "label": "I'm",
              "answer": [
                0
              ]
            },
            {
              "label": "We've",
              "answer": [
                1
              ]
            },
            {
              "label": "we'll",
              "answer": [
                2
              ]
            },
            {
              "label": "Don't",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "Each apostrophe replaces missing letters.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "apostrophes-omission.p-st-note-2",
          "question": "Why does *Leah's* have an apostrophe?",
          "options": [
            {
              "text": "To show the house belongs to Leah",
              "correct": true,
              "feedback": "Yes. Possession: one owner + 's."
            },
            {
              "text": "Because it's short for Leah is",
              "feedback": "Here it shows ownership: Leah's house."
            },
            {
              "text": "It's a mistake",
              "feedback": "It's correct."
            },
            {
              "text": "Because it's plural",
              "feedback": "Plurals don't take apostrophes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "apostrophes-omission.p-st-note-3",
          "question": "Rewrite \"we'll be home by six\" formally, and say why.",
          "modelAnswer": "We will be home by six.\nFormal writing usually spells out contractions in full.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
