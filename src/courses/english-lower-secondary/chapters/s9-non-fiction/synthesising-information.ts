import type { Topic } from "../../schema";

export const synthesisingInformation: Topic = {
  id: "synthesising-information",
  title: "Synthesising information",
  summary: "IGCSE-style synthesis: combining information from several sources into a new, organised whole, noting agreement and disagreement, selecting for a precise task, and writing it in your own words within a limit.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Source 1 says a new airport will create jobs. Source 2 agrees but warns about noise. Source 3 says the jobs will mostly be temporary."],
      question: {
        kind: "mcq",
        id: "synthesising-information.hook",
        question: "What does a good synthesis do with these?",
        options: [
          { text: "Combines them: the sources agree jobs will be created but disagree about how lasting they'll be, and one raises noise", correct: true, feedback: "Yes. Synthesis shows how sources relate, not just what each says." },
          { text: "Lists what each source says", feedback: "That's summarising separately." },
          { text: "Picks one source", feedback: "Synthesis uses all relevant sources." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Synthesis** goes beyond summary: you combine, compare and organise information from several sources around the task's focus.",
        "**Show relationships:** *All sources agree…*, *Source 2 adds…*, *However, Source 3 questions…*, *While most sources…, one suggests…*.",
      ],
    },
    {
      type: "name-it",
      term: "Synthesis",
      statement: "Synthesis means combining information from several sources into one organised, original account that answers a specific task. It groups points by idea, merges overlaps, shows where sources agree or disagree, and is written concisely in your own words.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "synthesising-information.relate",
        question: "Which sentence best synthesises?",
        options: [
          { text: "While all three sources agree the airport will create jobs, they disagree about whether the jobs will last.", correct: true, feedback: "Yes. It combines and shows the relationship." },
          { text: "Source 1 says jobs.", feedback: "One source only." },
          { text: "Airports are big.", feedback: "Not from the sources." },
          { text: "Source 3 is the best.", feedback: "Evaluation, not synthesis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Task focus decides selection:** if the task is *the effects on local people*, noise matters; a source's paragraph about flight routes may not.",
        "**Process:** highlight relevant points in each source → group by idea → note agreement/disagreement → plan order → write concisely.",
      ],
    },
    {
      type: "trap",
      messages: ["A synthesis copies a full sentence from each source and links them with \"also\"."],
      question: {
        kind: "mcq",
        id: "synthesising-information.copy",
        question: "What's wrong?",
        options: [
          { text: "It's copied and stitched together, not combined in the student's own words", correct: true, feedback: "Yes. Synthesis must be rewritten and organised by idea." },
          { text: "It's too short", feedback: "The problem is copying." },
          { text: "Nothing", feedback: "Copying isn't synthesis." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Synthesise for the focus \"benefits of school uniform\": Source A: \"Uniform reduces bullying about clothes.\" Source B: \"Uniform saves time in the morning and reduces peer pressure.\" Source C: \"Some argue uniform reduces bullying, but evidence is mixed.\"",
      steps: [
        "Group: bullying/peer pressure (A, B, C); saving time (B).",
        "Note the disagreement: C questions the bullying evidence.",
        "Write concisely, in own words.",
      ],
      answer: "Sources suggest uniform may reduce clothing-related bullying and peer pressure, although one notes the evidence for this is mixed. Uniform is also said to save time each morning.",
    },
    {
      type: "explain-it",
      id: "synthesising-information.teach",
      prompt: "Teach it: how is synthesis different from summarising one text?",
      modelAnswer:
        "Summarising reduces one text to its main points. Synthesis combines information from several sources into a single organised account focused on a task: it groups points by idea rather than by source, merges overlaps, and shows where sources agree or disagree. It is written concisely in your own words, selecting only what's relevant to the task.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "synthesising-information.exam-sort",
          question: "Which phrase shows each relationship between sources?",
          columns: ["Agreement", "Addition", "Disagreement"],
          rows: [
            { label: "All sources agree that…", answer: [0] },
            { label: "However, Source 3 questions…", answer: [2] },
            { label: "Source 2 adds that…", answer: [1] },
          ],
          explanation: "Synthesis shows how sources relate.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "synthesising-information.exam-tap",
          question: "Tap the phrase that shows disagreement between sources.",
          text: "Most sources praise the scheme, [but one questions its cost].",
          explanation: "It signals a disagreement.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "synthesising-information.exam-short",
          question: "Source 1: \"Reading fiction builds empathy.\" Source 2: \"Readers of novels understand others' feelings better.\" Source 3: \"Reading improves vocabulary.\" Synthesise in one sentence. [3]",
          modelAnswer: "Merges the empathy points from Sources 1 and 2 into one.\nAdds the vocabulary point from Source 3.\nIs concise and in own words.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Synthesis", meaning: "Combining several sources into one organised account." }],
      points: [
        "Group by idea; merge overlaps.",
        "Show agreement, addition and disagreement.",
        "Select by the task's focus.",
        "Own words, concise.",
      ],
      mistakes: ["Don't stitch copied sentences together."],
      examTips: ["IGCSE tasks that use several sources reward clear synthesis."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "synthesising-information.p-synth",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does synthesis do with several sources?",
      "options": [
        {
          "text": "Combines them into one organised account",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Picks the longest",
          "feedback": "No."
        },
        {
          "text": "Copies each in turn",
          "feedback": "No."
        },
        {
          "text": "Ignores disagreements",
          "feedback": "It shows them."
        }
      ]
    },
    {
      "id": "synthesising-information.p-disagree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which phrase shows sources disagreeing?",
      "options": [
        {
          "text": "\"Source 2 adds…\"",
          "feedback": "Addition."
        },
        {
          "text": "\"However, Source 3 questions whether…\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Similarly…\"",
          "feedback": "Agreement."
        },
        {
          "text": "\"All sources agree…\"",
          "feedback": "Agreement."
        }
      ]
    },
    {
      "id": "synthesising-information.p-tap-synth",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that synthesises sources.",
      "text": "[While all three sources welcome the scheme], one doubts its cost.",
      "explanation": "It combines and relates the sources.",
      "form": "tap"
    },
    {
      "id": "synthesising-information.p-sort-relation",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "What relationship does each phrase show?",
      "columns": [
        "Agreement",
        "Addition",
        "Disagreement"
      ],
      "rows": [
        {
          "label": "Source 2 adds that…",
          "answer": [
            1
          ]
        },
        {
          "label": "All sources agree that…",
          "answer": [
            0
          ]
        },
        {
          "label": "Source 3 disputes…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Synthesis language.",
      "form": "table"
    },
    {
      "id": "synthesising-information.p-fix-merge",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Merge into one sentence: \"Source A says trees cool cities. Source B says trees lower city temperatures.\"",
      "fields": [
        {
          "answers": [
            "Both sources say trees cool cities.",
            "Both sources say that trees cool cities.",
            "Both sources agree that trees cool cities.",
            "Both sources suggest trees cool cities.",
            "Both sources say trees lower city temperatures."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One point from two sources.",
      "form": "fix"
    },
    {
      "id": "synthesising-information.p-short-synth",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Source 1: \"Reading builds empathy.\" Source 2: \"Novel readers understand others better.\" Source 3: \"Reading improves vocabulary.\" Synthesise in one sentence. [3]",
      "modelAnswer": "Merges the empathy points from Sources 1 and 2.\nAdds the vocabulary point from Source 3.\nIs concise and in own words.",
      "form": "short"
    },
    {
      "id": "synthesising-information.p-write-synth",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a two-sentence synthesis of three views on homework: two say it helps learning, one says it causes stress. [3]",
      "modelAnswer": "States the agreement that homework helps learning.\nNotes the disagreement about stress.\nIs concise and in own words.",
      "form": "writing"
    },
    {
      "id": "synthesising-information.p-st-sources",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the sources.\nA: \"The airport will create 2,000 jobs.\"\nB: \"Jobs will come, but noise will affect 10,000 homes.\"\nC: \"Most new jobs will be temporary.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "synthesising-information.p-st-sources-1",
          "question": "What does each source contribute?",
          "columns": [
            "Agrees jobs will come",
            "Adds a cost",
            "Questions the jobs"
          ],
          "rows": [
            {
              "label": "A",
              "answer": [
                0
              ]
            },
            {
              "label": "B",
              "answer": [
                1
              ]
            },
            {
              "label": "C",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Relationships between sources.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "synthesising-information.p-st-sources-2",
          "question": "Tap the detail that limits the job benefit.",
          "text": "C: \"Most new jobs will be [temporary].\"",
          "explanation": "Temporary qualifies the benefit.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "synthesising-information.p-st-sources-3",
          "question": "Write a two-sentence synthesis on the airport's effects on local people. [2]",
          "modelAnswer": "States that the sources agree jobs will be created, but one says most will be temporary.\nAdds the noise impact on homes, written concisely in own words.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
