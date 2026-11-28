import type { Topic } from "../../schema";

export const quoting: Topic = {
  id: "quoting",
  title: "Quoting from a text",
  summary: "Choosing short, precise quotations, copying them exactly inside quotation marks, and weaving them into your own sentences.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Question: \"Find a phrase that shows the storm was frightening.\"\nText: \"At first the rain was gentle. Then the sky split open and thunder roared like an angry giant.\""],
      question: {
        kind: "mcq",
        id: "quoting.hook",
        question: "Which quotation is best?",
        options: [
          { text: "\"thunder roared like an angry giant\"", correct: true, feedback: "Yes. Short, exact, and it's the part that shows fear." },
          { text: "\"At first the rain was gentle. Then the sky split open and thunder roared like an angry giant.\"", feedback: "Too long: it includes the gentle rain, which isn't frightening. Choose only the words you need." },
          { text: "\"the rain was gentle\"", feedback: "That shows calm, not fear." },
          { text: "the thunder was really loud and scary", feedback: "That's not a quotation: it's your own words." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Quotation",
      statement: "A quotation is words copied exactly from a text, inside quotation marks, used as evidence. The best quotations are short, precise and directly support your point.",
    },
    {
      type: "chat",
      messages: [
        "**Keep it short.** A few words is usually best: the exact word or phrase that proves your point. Long quotations hide what you're focusing on.",
        "**Copy exactly**, including spelling, and put it in quotation marks. If you leave words out of the middle, show it with an ellipsis: \"the sky … roared\".",
        "**Embed it** in your own sentence so it reads smoothly: The writer says the thunder \"roared like an angry giant\", which makes it sound violent.",
        "**Annotate first.** Before answering, mark the text: underline the strongest words, and note in the margin what each suggests or which technique it is (\"simile: violent\"). Your quotations and explanations are then ready when you write.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "quoting.embed",
        question: "Which quotation is embedded best?",
        options: [
          { text: "The old man is shown as lonely because he \"ate every meal in silence\".", correct: true, feedback: "Yes. The quotation flows inside the sentence and supports the point." },
          { text: "Quote: \"ate every meal in silence\". The man is lonely.", feedback: "Dropped in with a label: it doesn't flow." },
          { text: "The old man is lonely. \"He lived alone. He ate every meal in silence. Nobody visited.\"", feedback: "Too long and not linked to the point." },
          { text: "The man ate in silence.", feedback: "No quotation marks: it's a paraphrase, not a quotation." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student quotes: The writer says the forest was \"dark and scary\". The text actually says \"dark and silent\"."],
      question: {
        kind: "mcq",
        id: "quoting.exact",
        question: "What's wrong?",
        options: [
          { text: "The quotation isn't copied exactly", correct: true, feedback: "Yes. Quotation marks promise the exact words. Misquoting loses credit." },
          { text: "It's too short", feedback: "Short is good; it must be accurate." },
          { text: "Forests can't be quoted", feedback: "Any words in the text can be quoted." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Text: \"Mrs Dube marched into the classroom, slammed her bag on the desk and glared at us without a word.\" Show that Mrs Dube was angry, using a quotation.",
      steps: [
        "Find the strongest words: slammed and glared.",
        "Keep it short: \"slammed her bag\" or \"glared at us\" (or both).",
        "Embed and explain: Mrs Dube seems angry because she \"slammed her bag on the desk\" and \"glared at us\", showing her temper through her actions.",
      ],
      answer: "Mrs Dube seems angry: she \"slammed her bag on the desk\" and \"glared at us\".",
    },
    {
      type: "explain-it",
      id: "quoting.teach",
      prompt: "Teach it: what makes a good quotation, and how should you use it in your answer?",
      modelAnswer:
        "A good quotation is short and precise: just the words that prove your point, copied exactly inside quotation marks. You should embed it in your own sentence so it reads smoothly, then explain what it shows, rather than just dropping a long quotation in on its own.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "quoting.exam-tap",
          question: "Question: \"Find one word that shows the girl was nervous.\" Tap it.",
          text: "Zara waited outside the office, [trembling], as the minutes crawled by.",
          explanation: "Trembling shows her nerves physically.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "quoting.exam-best",
          question: "Text: \"The puppy bounded across the garden, its tail wagging wildly.\" Which quotation best shows the puppy was excited?",
          options: [
            { text: "\"tail wagging wildly\"", correct: true, feedback: "Yes. Short and precise evidence of excitement." },
            { text: "\"The puppy\"", feedback: "That doesn't show excitement." },
            { text: "\"across the garden\"", feedback: "That shows where, not how it felt." },
            { text: "\"The puppy bounded across the garden, its tail wagging wildly.\"", feedback: "The whole sentence: too long when a few words do the job." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "quoting.exam-fix",
          question: "Add the quotation marks around the quoted words: The writer describes the sea as cold and endless.",
          fields: [{ answers: ["The writer describes the sea as \"cold and endless\".", "The writer describes the sea as 'cold and endless'."], format: "sentence" }],
          explanation: "Quotation marks go round the exact words from the text.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Quotation", meaning: "Exact words from a text, inside quotation marks, used as evidence." }],
      points: [
        "Short and precise: only the words that prove your point.",
        "Copy exactly; use … for words left out.",
        "Embed the quotation in your own sentence, then explain it.",
        "Annotate the text first: underline key words and note their effect in the margin.",
      ],
      mistakes: ["Don't misquote.", "Don't quote whole sentences when a phrase will do.", "Don't drop quotations in without linking them to your point."],
      examTips: ["Pick the single most powerful word or phrase: examiners reward precise selection."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "quoting.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What makes a good quotation?",
      "options": [
        {
          "text": "The longest sentence you can find",
          "feedback": "Long quotations hide your focus."
        },
        {
          "text": "Your own summary in quotation marks",
          "feedback": "Quotations must be exact."
        },
        {
          "text": "Short, exact words that prove your point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A whole paragraph",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "quoting.p-embed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which quotation is embedded best?",
      "options": [
        {
          "text": "\"at the end of a road to nowhere\" This shows it's isolated.",
          "feedback": "Dropped in without linking."
        },
        {
          "text": "The village is at the end of a road.",
          "feedback": "A paraphrase, not a quotation."
        },
        {
          "text": "Quote: road to nowhere.",
          "feedback": "No quotation marks and clumsy."
        },
        {
          "text": "The village seems isolated: it lies \"at the end of a road to nowhere\".",
          "correct": true,
          "feedback": "Yes. It flows within the sentence and supports the point."
        }
      ]
    },
    {
      "id": "quoting.p-tap-best",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Which single word best shows the lighthouse is old and neglected? Tap it.",
      "text": "The [crumbling] lighthouse stood alone at the end of the pier.",
      "explanation": "Crumbling shows decay and neglect.",
      "form": "tap"
    },
    {
      "id": "quoting.p-sort-quotes",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which quotation proves the point \"the market is noisy\"?",
      "columns": [
        "Proves it",
        "Doesn't prove it"
      ],
      "rows": [
        {
          "label": "\"traders shouted over each other\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"stalls of bright fabric\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"the clatter of carts\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"a smell of spices\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only sound-based evidence proves noise.",
      "form": "table"
    },
    {
      "id": "quoting.p-fix-word",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "\"The cave was pitch-black and utterly silent.\" Type the word that shows there was no sound at all.",
      "fields": [
        {
          "answers": [
            "silent"
          ],
          "format": "text"
        }
      ],
      "explanation": "Silent, strengthened by utterly.",
      "form": "fix"
    },
    {
      "id": "quoting.p-short-quote-tips",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three rules for using quotations well in an answer. [3]",
      "modelAnswer": "Keep quotations short: only the words that prove the point.\nCopy them exactly inside quotation marks (use … for words left out).\nEmbed them in your own sentence and explain what they show.",
      "form": "short"
    },
    {
      "id": "quoting.p-write-analysis",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Text: \"The old man shuffled to the window and stared at the empty street for hours.\" Write a short paragraph (3–4 sentences) about how the man is presented, using two embedded quotations. [5]",
      "modelAnswer": "Makes a clear point about the man (e.g. lonely, old, sad).\nUses a first short quotation, embedded (e.g. \"shuffled\").\nUses a second short quotation, embedded (e.g. \"stared at the empty street\").\nExplains what each quotation suggests.\nQuotations are exact and correctly punctuated.",
      "form": "writing"
    },
    {
      "id": "quoting.p-st-storm",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the passage.\n\"The storm arrived without warning. Thunder cracked like gunfire, rain lashed the windows, and the old oak in the garden groaned as if in pain.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "quoting.p-st-storm-1",
          "question": "Tap the single word that best shows the rain was violent.",
          "text": "rain [lashed] the windows",
          "explanation": "Lashed suggests whipping, violent force.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "quoting.p-st-storm-2",
          "question": "Which quotation best shows the storm was sudden?",
          "options": [
            {
              "text": "\"the old oak\"",
              "feedback": "That's the tree."
            },
            {
              "text": "\"groaned as if in pain\"",
              "feedback": "That shows the tree's suffering."
            },
            {
              "text": "\"without warning\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"in the garden\"",
              "feedback": "That's a place."
            }
          ]
        },
        {
          "kind": "written",
          "id": "quoting.p-st-storm-3",
          "question": "Using a short quotation, explain how the writer makes the storm frightening.",
          "modelAnswer": "A short, exact quotation, e.g. \"cracked like gunfire\".\nAn explanation: the simile compares thunder to gunfire, suggesting violence and danger, so the reader feels afraid.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
