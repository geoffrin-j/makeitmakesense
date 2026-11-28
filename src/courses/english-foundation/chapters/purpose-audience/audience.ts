import type { Topic } from "../../schema";

export const audience: Topic = {
  id: "audience",
  title: "Writing for an audience",
  summary: "Who you're writing for changes everything: vocabulary, sentence length, tone and examples. Adapting the same message for children, teenagers, parents or officials.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Two explanations of why we need sleep:\n(a) \"Sleep helps your brain sort out everything you learnt today, like tidying a messy room.\"\n(b) \"During sleep, the brain consolidates memories formed during waking hours.\""],
      question: {
        kind: "mcq",
        id: "audience.hook",
        question: "Which suits an audience of eight-year-olds?",
        options: [
          { text: "(a)", correct: true, feedback: "Yes. Simple words, \"you\", and a familiar comparison. (b) suits older or expert readers." },
          { text: "(b)", feedback: "Consolidates and waking hours would lose young readers." },
          { text: "Either", feedback: "Same idea, but very different readers in mind." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Audience",
      statement: "The audience is the people a text is written for. Writers adapt vocabulary, sentence length, tone, formality and examples to suit their readers' age, knowledge and relationship to the writer.",
    },
    {
      type: "chat",
      messages: [
        "Ask four questions about your audience:\n**Age:** young children need simple words and short sentences.\n**Knowledge:** experts can take technical terms; beginners need them explained.\n**Relationship:** a friend gets a chatty tone; a head teacher or official gets a formal one.\n**Attitude:** are they on your side, or do you need to win them over?",
        "Examples matter too: a speech to students might mention exams and phones; one to parents might mention costs and safety.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "audience.council",
        question: "You're writing to the town council asking for a new skate park. Which opening fits best?",
        options: [
          { text: "I am writing to request that the council consider building a skate park in Riverside.", correct: true, feedback: "Yes. Formal, clear and polite: right for officials." },
          { text: "Yo! We need a skate park, like, now.", feedback: "Far too casual for a council." },
          { text: "Skate parks are cool, aren't they?", feedback: "Too chatty and vague for an official audience." },
          { text: "Once upon a time, there was no skate park.", feedback: "A story opening doesn't suit a formal request." },
        ],
      },
    },
    {
      type: "visual",
      visual: "register-dial",
      caption: "Choose an audience and see the same message rewritten to suit them.",
    },
    {
      type: "trap",
      messages: ["A student writes a leaflet for primary school children about road safety, using words like \"pedestrian infrastructure\" and \"vehicular hazards\"."],
      question: {
        kind: "mcq",
        id: "audience.too-hard",
        question: "What's the problem?",
        options: [
          { text: "The vocabulary is far too difficult for the audience", correct: true, feedback: "Yes. For children: \"Always cross at the zebra crossing. Look both ways!\" Matching the audience matters more than sounding clever." },
          { text: "Leaflets shouldn't use long words", feedback: "For adult experts they might; for children they're wrong." },
          { text: "Nothing: it shows good vocabulary", feedback: "Good vocabulary is vocabulary that suits the reader." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite \"The library will be closed for refurbishment from 1 to 14 March\" for a school newsletter aimed at students.",
      steps: [
        "Audience: students, so a friendly but clear tone, and \"you\".",
        "Simplify: refurbishment → being updated (and maybe say why it's good news).",
        "Keep the key facts: the dates.",
      ],
      answer: "Heads up! The library is getting a makeover, so it'll be closed from 1 to 14 March. When it reopens, you'll find new books and comfier chairs.",
    },
    {
      type: "explain-it",
      id: "audience.teach",
      prompt: "Teach it: how would a speech about saving water change if the audience were seven-year-olds rather than adults?",
      modelAnswer:
        "For seven-year-olds, I'd use simple words, short sentences and examples from their lives, like turning off the tap while brushing teeth, with a friendly, lively tone and maybe a question to involve them. For adults, I could use more complex vocabulary and facts, such as how much water a household wastes and the cost on bills, with a more formal tone.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "audience.exam-sort",
          question: "Which audience suits each sentence best?",
          columns: ["Young children", "A friend", "A company manager"],
          rows: [
            { label: "Dinosaurs were huge animals that lived long ago!", answer: [0] },
            { label: "Can't wait to see you Saturday, it'll be epic!", answer: [1] },
            { label: "I would be grateful if you could reply by Friday.", answer: [2] },
          ],
          explanation: "Simple and exciting for children; chatty for a friend; formal and polite for a manager.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "audience.exam-tap",
          question: "This sentence is for young children. Tap the word that is too difficult.",
          text: "Wash your hands so you don't spread [microorganisms] to your friends.",
          explanation: "Microorganisms is too technical: germs would suit young readers.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "audience.exam-fix",
          question: "Rewrite for a formal letter to a head teacher, replacing the informal words: \"Loads of kids reckon the canteen is rubbish.\"",
          fields: [{ answers: ["Many students think the canteen is poor.", "Many students believe the canteen is poor.", "Many students think that the canteen is poor.", "Many students believe that the canteen is poor."], format: "sentence" }],
          explanation: "Loads of kids → Many students; reckon → think/believe; rubbish → poor.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Audience", meaning: "The readers a text is written for." }],
      points: [
        "Think about the audience's age, knowledge, relationship to you and attitude.",
        "Adapt vocabulary, sentence length, tone, formality and examples.",
        "Children: simple, lively. Friends: chatty. Officials and strangers: formal and polite. Experts: technical terms are fine.",
      ],
      mistakes: ["Don't use technical words for a young audience.", "Don't be chatty with an official audience."],
      examTips: ["Underline the audience in the task before you plan: it decides your whole tone."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "audience.p-children",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence suits a leaflet for young children?",
      "options": [
        {
          "text": "Helmets are statistically effective.",
          "feedback": "Too abstract."
        },
        {
          "text": "Cranial protection is mandatory for cyclists.",
          "feedback": "Too technical."
        },
        {
          "text": "One should consider wearing a helmet.",
          "feedback": "Too formal and distant."
        },
        {
          "text": "Always wear your helmet when you ride your bike!",
          "correct": true,
          "feedback": "Yes. Simple words, direct, lively."
        }
      ]
    },
    {
      "id": "audience.p-council",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which opening suits a letter to the local council?",
      "options": [
        {
          "text": "I am writing to raise a concern about the lack of street lighting on Hill Road.",
          "correct": true,
          "feedback": "Yes. Formal and specific."
        },
        {
          "text": "Hey, the street lights are rubbish.",
          "feedback": "Too informal."
        },
        {
          "text": "Once there was a dark road.",
          "feedback": "A story opening."
        },
        {
          "text": "Street lights, eh?",
          "feedback": "Too casual."
        }
      ]
    },
    {
      "id": "audience.p-tap-hard",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "This sign is for young children. Tap the word that is too difficult.",
      "text": "Please do not [consume] food in the library.",
      "explanation": "Consume → eat: \"Please don't eat in the library.\"",
      "form": "tap"
    },
    {
      "id": "audience.p-sort-audience",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which audience does each sentence suit?",
      "columns": [
        "Young children",
        "Teenagers",
        "A head teacher",
        "Scientists"
      ],
      "rows": [
        {
          "label": "Let's count the stars together!",
          "answer": [
            0
          ]
        },
        {
          "label": "Your phone is basically a supercomputer.",
          "answer": [
            1
          ]
        },
        {
          "label": "I would be grateful if you could consider my request.",
          "answer": [
            2
          ]
        },
        {
          "label": "The sample was centrifuged for ten minutes.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Language matched to age, knowledge and relationship.",
      "form": "table"
    },
    {
      "id": "audience.p-fix-child",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for young children, replacing the difficult word: \"Do not ingest the berries.\"",
      "fields": [
        {
          "answers": [
            "Do not eat the berries.",
            "Don't eat the berries."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ingest → eat.",
      "form": "fix"
    },
    {
      "id": "audience.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite for a formal letter: \"Loads of people reckon the park is a dump.\"",
      "fields": [
        {
          "answers": [
            "Many people believe the park is neglected.",
            "Many people think the park is neglected.",
            "Many people believe the park is in poor condition.",
            "Many people think the park is in poor condition."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Loads of → many; reckon → believe/think; a dump → neglected / in poor condition.",
      "form": "fix"
    },
    {
      "id": "audience.p-short-adapt",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain three ways you would change a speech about recycling if the audience changed from adults to seven-year-olds. [3]",
      "modelAnswer": "Use simpler vocabulary and shorter sentences.\nUse examples from children's lives (e.g. sorting their own rubbish at school).\nUse a lively, friendly tone (e.g. questions, exclamations) rather than formal facts and statistics.",
      "form": "short"
    },
    {
      "id": "audience.p-write-two-audiences",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write two versions (3 sentences each) of a message announcing that the school library will close for two weeks: one for parents, one for Year 7 students. [5]",
      "modelAnswer": "Writes a version for parents in a polite, formal tone.\nWrites a version for students in a friendly, informal tone.\nBoth include the key facts (closure, two weeks, reason or dates).\nVocabulary and sentence style change to suit each audience.\nEach version is accurate and complete.",
      "form": "writing"
    },
    {
      "id": "audience.p-st-rewrite",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the notice for young children.\n\"Patrons are reminded that excessive noise is prohibited within the library premises.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "audience.p-st-rewrite-1",
          "question": "Why is this unsuitable for young children?",
          "options": [
            {
              "text": "It's too short",
              "feedback": "Length isn't the problem."
            },
            {
              "text": "It has no capital letters",
              "feedback": "It does."
            },
            {
              "text": "The vocabulary and tone are far too formal and difficult",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It mentions noise",
              "feedback": "The topic is fine."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "audience.p-st-rewrite-2",
          "question": "Tap two words a young child might not understand.",
          "text": "Patrons are reminded that excessive noise is [prohibited] within the library [premises].",
          "explanation": "Prohibited (not allowed) and premises (building) are hard for young readers.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "audience.p-st-rewrite-3",
          "question": "Rewrite the notice for young children.",
          "modelAnswer": "A simple, friendly version, e.g. \"Please be quiet in the library!\"\nUses easy words and a direct, warm tone suited to children.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
