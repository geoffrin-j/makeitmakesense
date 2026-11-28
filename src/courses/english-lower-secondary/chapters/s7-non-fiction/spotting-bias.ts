import type { Topic } from "../../schema";

export const spottingBias: Topic = {
  id: "spotting-bias",
  title: "Spotting bias",
  summary: "Recognising when a text is one-sided: loaded language, selective facts, unsupported claims and generalisations, opinion presented as fact, and checking sources.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Headline A: \"Teens Spend Hours on Phones\"\nHeadline B: \"Phone-Addicted Teens Waste Hours Every Day\""],
      question: {
        kind: "mcq",
        id: "spotting-bias.hook",
        question: "Which is biased, and how can you tell?",
        options: [
          { text: "B: \"addicted\" and \"waste\" judge teenagers instead of reporting", correct: true, feedback: "Yes. Loaded words push the reader towards a view." },
          { text: "A: it's shorter", feedback: "Length isn't bias; A is neutral." },
          { text: "Neither", feedback: "B clearly takes a side." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Bias** means presenting only one side, or presenting it unfairly. It isn't always deliberate, but it always shapes what readers believe.",
        "**Signs of bias:** **loaded language** (emotive words with strong connotations); **selective facts** (only those that help one side); **generalisations** (*all teenagers*, *everyone knows*); **opinion as fact** (*Clearly, this is the worst idea ever*); **unnamed sources** (*experts say*).",
      ],
    },
    {
      type: "name-it",
      term: "Bias",
      statement: "Bias is a one-sided or unfair presentation of a subject. Look for loaded language, selective or missing facts, generalisations, opinions stated as facts, and vague or unnamed sources. A balanced text gives more than one side and lets evidence speak.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spotting-bias.generalisation",
        question: "Which sentence contains a generalisation?",
        options: [
          { text: "Everyone knows that video games make children violent.", correct: true, feedback: "Yes. Everyone knows presents an opinion as universal fact, with no evidence." },
          { text: "A 2023 survey of 500 parents found mixed views on video games.", feedback: "That's specific and measured." },
          { text: "Some researchers disagree about the effects of games.", feedback: "That's balanced." },
          { text: "The game was released in March.", feedback: "A fact." },
        ],
      },
    },
    {
      type: "visual",
      visual: "bias-lens",
      caption: "Choose a story and a slant: watch the loaded words change while the event stays the same.",
    },
    {
      type: "chat",
      messages: [
        "**Check the source:** who wrote it, and might they gain? A report on sugar written by a sweet company may be biased. Is it recent? Can you find the same facts elsewhere?",
        "**Bias doesn't mean useless.** A biased source can still contain true facts; just read it knowing its slant, and compare it with others.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Experts say the new phone is the best ever made.\""],
      question: {
        kind: "mcq",
        id: "spotting-bias.experts",
        question: "What should make you suspicious?",
        options: [
          { text: "The experts aren't named, and \"best ever\" is an opinion presented as fact", correct: true, feedback: "Yes. Ask: which experts? Who paid them? Best by what measure?" },
          { text: "Nothing: experts are always right", feedback: "Unnamed experts can't be checked." },
          { text: "Phones can't be reviewed", feedback: "They can, with evidence." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find three signs of bias: \"The selfish drivers who oppose the new cycle lanes clearly don't care about children's safety. Everybody wants safer roads.\"",
      steps: [
        "Loaded language: \"selfish\" judges the drivers.",
        "Opinion as fact: \"clearly don't care\" claims to know their motives.",
        "Generalisation: \"Everybody wants\" ignores other views; no evidence is given.",
      ],
      answer: "Loaded language (\"selfish\"), opinion presented as fact (\"clearly don't care about children's safety\"), and a generalisation (\"Everybody wants safer roads\"). It never gives the drivers' reasons or any evidence.",
    },
    {
      type: "explain-it",
      id: "spotting-bias.teach",
      prompt: "Teach it: what is bias, and how can you spot it?",
      modelAnswer:
        "Bias is a one-sided or unfair presentation of a subject. You can spot it through loaded language with strong connotations, facts chosen to support only one side, generalisations like 'everyone knows', opinions stated as if they were facts, and vague sources like 'experts say'. Checking who wrote a text and whether they might gain also helps.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "spotting-bias.exam-sort",
          question: "Which sign of bias is each?",
          columns: ["Loaded language", "Generalisation", "Vague source"],
          rows: [
            { label: "Studies show our juice is healthiest.", answer: [2] },
            { label: "the disgraceful decision", answer: [0] },
            { label: "All young people are lazy.", answer: [1] },
          ],
          explanation: "Unnamed studies = vague source; disgraceful = loaded; all = generalisation.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "spotting-bias.exam-tap",
          question: "Tap the two loaded words.",
          text: "The [greedy] owners have [crushed] the dreams of local fans by selling the club.",
          explanation: "Greedy and crushed are emotive judgements.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "spotting-bias.exam-fix",
          question: "Rewrite neutrally, removing the loaded words: \"The greedy owners sold the club.\"",
          fields: [{ answers: ["The owners sold the club."], format: "sentence" }],
          explanation: "A neutral version reports the event without judging.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bias", meaning: "A one-sided or unfair presentation of a subject." },
        { term: "Loaded language", meaning: "Words chosen for their strong emotional connotations." },
        { term: "Generalisation", meaning: "A claim that something is true of all cases (all, everyone, never)." },
      ],
      points: [
        "Signs: loaded words, selective facts, generalisations, opinion as fact, vague sources.",
        "Check the source: who, why, when, can it be confirmed?",
        "A biased text can still contain true facts.",
      ],
      mistakes: ["Don't accept \"experts say\" without asking which experts."],
      examTips: ["Comparing two accounts of the same event is a quick way to see bias."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spotting-bias.p-loaded",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is loaded?",
      "options": [
        {
          "text": "disastrous",
          "correct": true,
          "feedback": "Yes. It carries a strong negative judgement."
        },
        {
          "text": "building",
          "feedback": "Neutral."
        },
        {
          "text": "announced",
          "feedback": "Neutral."
        },
        {
          "text": "Tuesday",
          "feedback": "Neutral."
        }
      ]
    },
    {
      "id": "spotting-bias.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A report praising a fizzy drink was written by the drink's manufacturer. What should a reader consider?",
      "options": [
        {
          "text": "The source may be biased because it benefits from the praise",
          "correct": true,
          "feedback": "Yes. Check who gains."
        },
        {
          "text": "It's fiction",
          "feedback": "It's a report, but possibly one-sided."
        },
        {
          "text": "Nothing",
          "feedback": "The source matters."
        },
        {
          "text": "It must be true because it's a report",
          "feedback": "Reports can be biased."
        }
      ]
    },
    {
      "id": "spotting-bias.p-tap-general",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the generalisation.",
      "text": "[Everyone knows] that city life is stressful.",
      "explanation": "Everyone knows presents an opinion as a universal fact.",
      "form": "tap"
    },
    {
      "id": "spotting-bias.p-sort-bias",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Biased or neutral?",
      "columns": [
        "Biased",
        "Neutral"
      ],
      "rows": [
        {
          "label": "The selfish protesters blocked the road.",
          "answer": [
            0
          ]
        },
        {
          "label": "About 200 people gathered in the square.",
          "answer": [
            1
          ]
        },
        {
          "label": "The council's ridiculous plan was approved.",
          "answer": [
            0
          ]
        },
        {
          "label": "The meeting lasted two hours.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Loaded words signal bias.",
      "form": "table"
    },
    {
      "id": "spotting-bias.p-fix-neutral",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite neutrally: \"The awful new rule starts on Monday.\"",
      "fields": [
        {
          "answers": [
            "The new rule starts on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Remove the loaded word.",
      "form": "fix"
    },
    {
      "id": "spotting-bias.p-short-signs",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two signs that a newspaper article might be biased. [2]",
      "modelAnswer": "Loaded or emotive language that judges people or events.\nOnly one side is given, or facts are selected to support one view.",
      "form": "short"
    },
    {
      "id": "spotting-bias.p-write-biased",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write two short reports (2 sentences each) on the same event (a new skate park): one neutral, one biased against it. [4]",
      "modelAnswer": "The neutral version gives facts without judging.\nThe biased version uses loaded language.\nThe biased version selects only negative points.\nBoth describe the same event.",
      "form": "writing"
    },
    {
      "id": "spotting-bias.p-st-headlines",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the two headlines about the same event.\nA: \"Council Approves New Car Park\"\nB: \"Council Bulldozes Beloved Garden for Ugly Car Park\"",
      "parts": [
        {
          "kind": "grid",
          "id": "spotting-bias.p-st-headlines-1",
          "question": "Which headline?",
          "columns": [
            "A",
            "B"
          ],
          "rows": [
            {
              "label": "Neutral",
              "answer": [
                0
              ]
            },
            {
              "label": "Biased against the decision",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "B uses loaded language.",
          "marks": 2
        },
        {
          "kind": "tap",
          "id": "spotting-bias.p-st-headlines-2",
          "question": "Tap the two loaded words in headline B.",
          "text": "Council Bulldozes [Beloved] Garden for [Ugly] Car Park",
          "explanation": "Beloved and ugly are emotive judgements.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "spotting-bias.p-st-headlines-3",
          "question": "What does the verb *bulldozes* suggest? [1]",
          "modelAnswer": "It suggests destruction carried out forcefully, without care for what is lost.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
