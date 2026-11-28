import type { Topic } from "../../schema";

export const factOpinion: Topic = {
  id: "fact-opinion",
  title: "Fact and opinion",
  summary: "Telling what can be proved from what someone believes, spotting opinions dressed up as facts, and noticing bias in what a writer chooses to include.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"Mount Everest is 8,849 metres high. It is the most breathtaking place on Earth.\""],
      question: {
        kind: "mcq",
        id: "fact-opinion.hook",
        question: "Which part is an opinion?",
        options: [
          { text: "It is the most breathtaking place on Earth.", correct: true, feedback: "Yes. Breathtaking is a judgement: people could disagree. The height can be measured and checked." },
          { text: "Mount Everest is 8,849 metres high.", feedback: "That can be measured and checked: a fact." },
          { text: "Both", feedback: "The height can be proved; the judgement can't." },
          { text: "Neither", feedback: "One part is a personal judgement." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Fact and opinion",
      statement: "A fact can be checked and proved true or false. An opinion is a belief, feeling or judgement that people may disagree with.",
    },
    {
      type: "chat",
      messages: [
        "**Facts** often contain numbers, dates, names, places and measurable events: \"The match ended 2–1.\"",
        "**Opinions** often contain judging words (best, worst, beautiful, boring, should), feelings (I think, I believe), or predictions: \"It was the best match of the season.\"",
        "Writers mix them, and persuasive writers often present opinions as if they were facts: \"Everyone knows this is the best phone.\" Everyone knows doesn't make it true.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "fact-opinion.which",
        question: "Which is a fact?",
        options: [
          { text: "The library opens at 9 a.m. on weekdays.", correct: true, feedback: "Yes. You can check the opening times." },
          { text: "The library is the best place to study.", feedback: "Best is a judgement." },
          { text: "Libraries should open on Sundays.", feedback: "Should is an opinion about what ought to happen." },
          { text: "The library is boring.", feedback: "Boring is a personal feeling." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Studies prove that our juice is the tastiest on the market.\""],
      question: {
        kind: "mcq",
        id: "fact-opinion.disguise",
        question: "Is this a fact?",
        options: [
          { text: "No: tastiest is an opinion, dressed up with \"studies prove\"", correct: true, feedback: "Yes. Taste can't be proved. Phrases like \"studies prove\" or \"it is clear that\" can make opinions sound like facts." },
          { text: "Yes: studies prove it", feedback: "Which studies? And taste is a matter of opinion." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Bias** is a one-sided view. A writer can be biased through the opinions they give, but also through the facts they choose: an advert lists all the good facts and leaves out the bad ones.",
        "When you read, ask: who wrote this, why, and what might they have left out?",
      ],
    },
    {
      type: "worked",
      problem: "Sort: \"The new stadium cost $40 million. It opened in May. It is a waste of money, and the council should be ashamed.\"",
      steps: [
        "\"Cost $40 million\": a checkable figure → fact.",
        "\"Opened in May\": a checkable date → fact.",
        "\"A waste of money\" and \"should be ashamed\": judgements → opinions.",
      ],
      answer: "Facts: the cost and the opening date. Opinions: a waste of money; the council should be ashamed.",
    },
    {
      type: "explain-it",
      id: "fact-opinion.teach",
      prompt: "Teach it: how can you tell a fact from an opinion? Give an example of each.",
      modelAnswer:
        "A fact can be checked and proved, often with numbers, dates or events, such as \"The river is 300 kilometres long.\" An opinion is a belief or judgement that people could disagree with, often signalled by words like best, beautiful, should or I think, such as \"It is the most beautiful river in the country.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "fact-opinion.exam-sort",
          question: "Fact or opinion?",
          columns: ["Fact", "Opinion"],
          rows: [
            { label: "The concert lasted two hours.", answer: [0] },
            { label: "The singer has the best voice in the world.", answer: [1] },
            { label: "Tickets cost $25.", answer: [0] },
            { label: "Everyone should see this show.", answer: [1] },
          ],
          explanation: "Times and prices can be checked; best and should are judgements.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "fact-opinion.exam-tap",
          question: "Tap the word that turns this fact into an opinion.",
          text: "The museum, which opened in 1950, has a [fascinating] collection of masks.",
          explanation: "Fascinating is a judgement; the rest can be checked.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "fact-opinion.exam-bias",
          question: "A holiday advert lists sunny beaches and great food but doesn't mention the long, expensive flight. Explain how this shows bias. [2]",
          modelAnswer: "The advert only includes positive facts that make the holiday attractive.\nIt leaves out negative facts (the long, expensive flight), so it gives a one-sided picture to persuade readers to book.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Fact", meaning: "Something that can be checked and proved." },
        { term: "Opinion", meaning: "A belief, feeling or judgement people may disagree with." },
        { term: "Bias", meaning: "A one-sided view, shown through opinions or through which facts are included or left out." },
      ],
      points: [
        "Facts: numbers, dates, names, measurable events.",
        "Opinions: judging words (best, boring, should), feelings (I think), predictions.",
        "\"Studies prove\" or \"everyone knows\" can disguise opinions as facts.",
      ],
      mistakes: ["Don't treat a confident tone as proof."],
      examTips: ["When evaluating a text, ask who wrote it, why, and what they might have left out."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fact-opinion.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a fact?",
      "options": [
        {
          "text": "Winter is the best season.",
          "feedback": "Opinion."
        },
        {
          "text": "Water freezes at 0 °C.",
          "correct": true,
          "feedback": "Yes. It can be tested."
        },
        {
          "text": "Ice skating is fun.",
          "feedback": "Opinion."
        },
        {
          "text": "Snow is beautiful.",
          "feedback": "Opinion."
        }
      ]
    },
    {
      "id": "fact-opinion.p-disguise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Experts agree that our trainers are the most comfortable ever made.\" This is:",
      "options": [
        {
          "text": "A fact",
          "feedback": "It can't be proved."
        },
        {
          "text": "A quotation",
          "feedback": "No named expert is quoted."
        },
        {
          "text": "A statistic",
          "feedback": "No figures."
        },
        {
          "text": "An opinion disguised as fact",
          "correct": true,
          "feedback": "Yes. Comfort is subjective; \"experts agree\" just makes it sound factual."
        }
      ]
    },
    {
      "id": "fact-opinion.p-tap-opinion",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows an opinion.",
      "text": "The film lasts two hours and is [brilliant].",
      "explanation": "Brilliant is a judgement; the length is a fact.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-bias",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that reveals the writer's bias.",
      "text": "The [reckless] council has approved yet another shopping centre.",
      "explanation": "Reckless is a loaded judgement.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-sort-fo",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Fact or opinion?",
      "columns": [
        "Fact",
        "Opinion"
      ],
      "rows": [
        {
          "label": "The Amazon flows through Brazil.",
          "answer": [
            0
          ]
        },
        {
          "label": "The Amazon is the most beautiful river.",
          "answer": [
            1
          ]
        },
        {
          "label": "Paris is the capital of France.",
          "answer": [
            0
          ]
        },
        {
          "label": "Paris is too expensive.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Checkable vs judgement.",
      "form": "table"
    },
    {
      "id": "fact-opinion.p-fix-word",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "\"The museum, which opened in 1950, is fascinating.\" Type the word that is an opinion.",
      "fields": [
        {
          "answers": [
            "fascinating"
          ],
          "format": "text"
        }
      ],
      "explanation": "Fascinating is a judgement.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-short-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between a fact and an opinion, with an example of each. [2]",
      "modelAnswer": "A fact can be checked and proved, e.g. The bridge is 300 metres long.\nAn opinion is a belief or judgement people may disagree with, e.g. The bridge is ugly.",
      "form": "short"
    },
    {
      "id": "fact-opinion.p-write-two",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write two short versions (2 sentences each) of a review of a café: one with only facts, one mixing facts and opinions. [4]",
      "modelAnswer": "The first version uses only checkable facts (e.g. opening times, prices, menu).\nIt contains no opinion words.\nThe second version mixes facts with clear opinions (e.g. delicious, too expensive).\nBoth are about the same café.",
      "form": "writing"
    },
    {
      "id": "fact-opinion.p-st-advert",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the advert.\n\"Sunny Bay Hotel has 40 rooms and a pool. It is the most relaxing place on the coast. Breakfast is included.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "fact-opinion.p-st-advert-1",
          "question": "Fact or opinion?",
          "columns": [
            "Fact",
            "Opinion"
          ],
          "rows": [
            {
              "label": "Sunny Bay Hotel has 40 rooms.",
              "answer": [
                0
              ]
            },
            {
              "label": "It is the most relaxing place on the coast.",
              "answer": [
                1
              ]
            },
            {
              "label": "Breakfast is included.",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Facts can be checked.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "fact-opinion.p-st-advert-2",
          "question": "Why does the advert include an opinion?",
          "options": [
            {
              "text": "By mistake",
              "feedback": "Adverts include opinions deliberately."
            },
            {
              "text": "To give directions",
              "feedback": "No."
            },
            {
              "text": "To inform about prices",
              "feedback": "No prices."
            },
            {
              "text": "To persuade readers to book",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "fact-opinion.p-st-advert-3",
          "question": "What important fact might the advert leave out, and why?",
          "modelAnswer": "A drawback such as the price or a noisy road, because the advert wants to show only the positive side.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
