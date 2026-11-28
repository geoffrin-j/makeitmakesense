import type { Topic } from "../../schema";

export const loadedLanguage: Topic = {
  id: "loaded-language",
  title: "Euphemism, bias and loaded language",
  summary: "How word choice manipulates readers: euphemism and dysphemism, loaded and emotive words, weasel words and vague sources, and how to explain the effect of manipulative language in news, adverts and speeches.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A company's report says it is \"rightsizing the workforce\". A union leaflet says the company is \"throwing families onto the scrapheap\"."],
      question: {
        kind: "mcq",
        id: "loaded-language.hook",
        question: "What's happening here?",
        options: [
          { text: "The same job cuts are softened by one side and made harsher by the other", correct: true, feedback: "Yes. Euphemism softens; dysphemism harshens. Both manipulate." },
          { text: "They describe different events", feedback: "It's the same event." },
          { text: "Both are neutral", feedback: "Neither is." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Euphemism** makes something unpleasant sound acceptable (*collateral damage* for civilian deaths). **Dysphemism** makes something sound worse than it is (*scrapheap*, *thugs*).",
        "**Weasel words** sound meaningful but promise little: *up to 50% off*, *helps fight germs*, *many experts believe*. They protect the writer from making a checkable claim.",
      ],
    },
    {
      type: "name-it",
      term: "Manipulative language",
      statement: "Manipulative language steers readers through word choice: euphemism softens, dysphemism harshens, loaded and emotive words carry judgement, and weasel words and vague sources make claims sound stronger than they are. Analyse who benefits from the choice and how it shapes the reader's view.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "loaded-language.weasel",
        question: "\"This cream helps reduce the appearance of wrinkles.\" Why are *helps* and *appearance* weasel words?",
        options: [
          { text: "They avoid promising that wrinkles will actually go", correct: true, feedback: "Yes. The claim sounds strong but commits to very little." },
          { text: "They make a precise scientific claim", feedback: "The opposite." },
          { text: "They're spelling errors", feedback: "No." },
          { text: "They're neutral", feedback: "They're chosen to mislead gently." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Ask who benefits:** a government calls a tax rise a *revenue measure*; a company says *pre-owned* rather than *second-hand*. The softer term protects the speaker.",
        "**Writing about it:** *By calling the job cuts \"rightsizing\", the company presents a painful decision as sensible and neutral, hiding the human cost.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Euphemisms are always used to be polite.\""],
      question: {
        kind: "mcq",
        id: "loaded-language.polite",
        question: "Is that right?",
        options: [
          { text: "Not always: euphemisms can be kind (passed away), but they can also hide the truth", correct: true, feedback: "Yes. Judge the purpose in context." },
          { text: "Yes, always", feedback: "Some hide uncomfortable truths." },
          { text: "No, they're always dishonest", feedback: "Some are simply kind." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: an advert says its juice is \"bursting with natural goodness\" and \"loved by families everywhere\".",
      steps: [
        "Loaded, vague positives: bursting, natural, goodness: no measurable claim.",
        "Weasel phrase: loved by families everywhere: unproven and unmeasurable.",
        "Effect: the juice sounds healthy and popular without any checkable evidence.",
      ],
      answer: "\"Bursting with natural goodness\" uses positive, vague words that suggest health without any specific claim, and \"loved by families everywhere\" is an unprovable generalisation. Together they create an impression of a healthy, popular product while committing to nothing that could be checked.",
    },
    {
      type: "explain-it",
      id: "loaded-language.teach",
      prompt: "Teach it: explain euphemism, dysphemism and weasel words, and how they manipulate readers.",
      modelAnswer:
        "A euphemism softens something unpleasant, such as 'rightsizing' for job cuts, and can hide the truth. A dysphemism makes something sound worse, such as calling protesters 'thugs'. Weasel words, such as 'helps' or 'up to', make claims sound strong while promising little. All three steer the reader's view without clear evidence, so ask who benefits from the wording.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "loaded-language.exam-sort",
          question: "Euphemism, dysphemism or weasel words?",
          columns: ["Euphemism", "Dysphemism", "Weasel words"],
          rows: [
            { label: "\"pre-owned car\"", answer: [0] },
            { label: "\"up to 70% off\"", answer: [2] },
            { label: "\"a mob of yobs\"", answer: [1] },
            { label: "\"let go\" (for sacked)", answer: [0] },
          ],
          explanation: "Soften, harshen or promise little.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "loaded-language.exam-tap",
          question: "Tap the weasel word that avoids a firm promise.",
          text: "Our toothpaste [helps] protect against cavities.",
          explanation: "Helps avoids promising that it actually prevents cavities.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "loaded-language.exam-short",
          question: "A report calls a bombing that killed civilians \"collateral damage\". Explain the effect of this phrase. [2]",
          modelAnswer: "It is a euphemism that hides the fact that innocent people were killed.\nIt makes the event sound technical and acceptable, reducing the reader's shock or sympathy.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dysphemism", meaning: "A harsh or offensive term used instead of a neutral one." },
        { term: "Weasel words", meaning: "Words that make a claim sound strong while promising little (helps, up to)." },
      ],
      points: [
        "Euphemism softens; dysphemism harshens.",
        "Weasel words and vague sources avoid checkable claims.",
        "Ask who benefits from the wording.",
        "Explain how the choice shapes the reader's view.",
      ],
      mistakes: ["Don't assume euphemisms are always just polite."],
      examTips: ["Spotting manipulation in a source text strengthens IGCSE directed writing responses."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "loaded-language.p-euph",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a euphemism?",
      "options": [
        {
          "text": "\"pre-owned\" for second-hand",
          "correct": true,
          "feedback": "Yes. It softens."
        },
        {
          "text": "\"broken\"",
          "feedback": "Plain."
        },
        {
          "text": "\"cheap\"",
          "feedback": "Not softened."
        },
        {
          "text": "\"old\"",
          "feedback": "Plain."
        }
      ]
    },
    {
      "id": "loaded-language.p-weasel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Up to 50% off selected items.\" Why is *up to* a weasel phrase?",
      "options": [
        {
          "text": "It's neutral",
          "feedback": "It's chosen to mislead gently."
        },
        {
          "text": "It's a typing error",
          "feedback": "No."
        },
        {
          "text": "Most items could be discounted much less than 50%",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It guarantees 50%",
          "feedback": "It doesn't."
        }
      ]
    },
    {
      "id": "loaded-language.p-tap-dysphemism",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the dysphemism.",
      "text": "The council called the protesters a [rabble].",
      "explanation": "Rabble makes them sound disorderly and worthless.",
      "form": "tap"
    },
    {
      "id": "loaded-language.p-sort-ll",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which kind of language?",
      "columns": [
        "Euphemism",
        "Dysphemism",
        "Weasel words"
      ],
      "rows": [
        {
          "label": "\"helps reduce\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"passed away\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"a gang of thugs\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Soften, harshen, promise little.",
      "form": "table"
    },
    {
      "id": "loaded-language.p-fix-plain",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite plainly: \"The company is rightsizing its workforce.\"",
      "fields": [
        {
          "answers": [
            "The company is cutting jobs.",
            "The company is sacking workers.",
            "The company is cutting its workforce.",
            "The company is making workers redundant.",
            "The company is firing workers.",
            "The company is reducing its workforce."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain words reveal what's happening.",
      "form": "fix"
    },
    {
      "id": "loaded-language.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a company use euphemisms when announcing bad news? [2]",
      "modelAnswer": "To make the news sound less harsh and protect its reputation.\nTo reduce criticism or anger by hiding how serious the event is.",
      "form": "short"
    },
    {
      "id": "loaded-language.p-write-advert",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a two-sentence advert using weasel words, then one sentence explaining how they mislead. [4]",
      "modelAnswer": "Writes a convincing two-sentence advert.\nUses at least two weasel words or phrases.\nExplains how the words avoid a firm claim.\nThe explanation is clear and accurate.",
      "form": "writing"
    },
    {
      "id": "loaded-language.p-st-news",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the two descriptions of the same event.\nA: \"Police dispersed a peaceful gathering.\"\nB: \"Police broke up an unruly mob.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "loaded-language.p-st-news-1",
          "question": "How is the crowd presented?",
          "columns": [
            "Positively",
            "Negatively"
          ],
          "rows": [
            {
              "label": "A: peaceful gathering",
              "answer": [
                0
              ]
            },
            {
              "label": "B: unruly mob",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Loaded labels.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "loaded-language.p-st-news-2",
          "question": "Which word in A softens what the police did?",
          "options": [
            {
              "text": "peaceful",
              "feedback": "That describes the crowd."
            },
            {
              "text": "dispersed",
              "correct": true,
              "feedback": "Yes. It sounds calmer than broke up."
            },
            {
              "text": "police",
              "feedback": "Neutral."
            },
            {
              "text": "gathering",
              "feedback": "That describes the crowd."
            }
          ]
        },
        {
          "kind": "written",
          "id": "loaded-language.p-st-news-3",
          "question": "Explain how word choice in B might affect readers. [2]",
          "modelAnswer": "\"Unruly mob\" presents the crowd as disorderly and threatening.\nReaders are likely to side with the police and see their action as justified.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
