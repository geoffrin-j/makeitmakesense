import type { Topic } from "../../schema";

export const evaluatingEvidence: Topic = {
  id: "evaluating-evidence",
  title: "Evaluating evidence and bias",
  summary: "Judging how convincing a writer's evidence is: data, research, expert opinion, anecdote and assertion; spotting gaps, cherry-picking and misleading statistics; and writing a balanced evaluation of an argument, as in IGCSE Paper 2.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["An article claims video games improve reaction times. Its only evidence: \"My nephew plays every day and he's really quick.\""],
      question: {
        kind: "mcq",
        id: "evaluating-evidence.hook",
        question: "How convincing is this?",
        options: [
          { text: "Weak: one anecdote can't prove a general claim", correct: true, feedback: "Yes. The claim might be true, but this evidence doesn't show it." },
          { text: "Strong: the nephew is real", feedback: "One case isn't enough." },
          { text: "It doesn't matter", feedback: "Evidence decides how much to trust a claim." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A rough hierarchy:** strongest are large, independent, repeated studies; then credible data and named expert opinion; weaker are surveys by interested parties, single studies, and anecdotes; weakest are bare assertions (*everyone knows*).",
        "**Watch for tricks:** **cherry-picking** (only helpful data), **misleading statistics** (*sales up 100%*: from 1 to 2?), **correlation as cause** (ice-cream sales and sunburn both rise in summer), and **unnamed experts**.",
      ],
    },
    {
      type: "name-it",
      term: "Evaluating evidence",
      statement: "Evaluating evidence means judging how far it supports a claim: its type (data, research, expert opinion, anecdote, assertion), its source and independence, its scale, and whether it is selective or misleading. A balanced evaluation notes strengths and weaknesses and reaches a reasoned judgement.",
    },
    {
      type: "visual",
      visual: "evidence-weigher",
      caption: "Choose a claim and compare pieces of evidence for it: see why some are far more convincing than others.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "evaluating-evidence.stats",
        question: "\"Bike thefts rose by 50% this year!\" What should you ask first?",
        options: [
          { text: "From how many to how many?", correct: true, feedback: "Yes. A rise from 2 to 3 is 50% but tiny; percentages can mislead without numbers." },
          { text: "Is 50 a round number?", feedback: "Not the key question." },
          { text: "Who owns the bikes?", feedback: "Not the key question." },
          { text: "Nothing: it's a statistic", feedback: "Statistics need context." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Correlation isn't causation:** two things rising together doesn't mean one causes the other.",
        "**Write a balanced evaluation:** *The writer's claim is partly convincing: the survey of 5,000 students is substantial, but it was commissioned by a phone company, and the personal story, though moving, proves little.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student dismisses a well-researched report entirely because it contains one anecdote."],
      question: {
        kind: "mcq",
        id: "evaluating-evidence.balance",
        question: "What's the problem?",
        options: [
          { text: "Evaluation should weigh all the evidence: one weak element doesn't cancel strong research", correct: true, feedback: "Yes. Be balanced." },
          { text: "Nothing: anecdotes ruin reports", feedback: "Anecdotes add colour; they're weak evidence, not poison." },
          { text: "Reports never use anecdotes", feedback: "Many do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Evaluate: \"Our energy drink boosts concentration! In our survey, 9 out of 10 customers said they felt more focused. Experts agree.\"",
      steps: [
        "Survey: run by the seller, of its own customers: biased sample and interested source.",
        "\"Felt\" more focused: self-reported, not measured.",
        "\"Experts agree\": unnamed; unverifiable.",
      ],
      answer: "The evidence is weak. The survey was run by the company among its own customers, so it is neither independent nor representative; \"felt more focused\" is self-reported rather than measured; and \"experts agree\" names no experts. The claim may be true, but this evidence doesn't show it.",
    },
    {
      type: "explain-it",
      id: "evaluating-evidence.teach",
      prompt: "Teach it: how do you evaluate the evidence in an argument?",
      modelAnswer:
        "Identify each type of evidence, such as data, research, expert opinion, anecdote or assertion, and judge it: is the source independent and named, is the sample large and fair, are statistics given with context, and is correlation being presented as cause? Look for cherry-picking. Then write a balanced judgement, noting strengths and weaknesses and how far the evidence supports the claim.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "evaluating-evidence.exam-sort",
          question: "How strong is each piece of evidence for \"Breakfast improves concentration\"?",
          columns: ["Strong", "Moderate", "Weak"],
          rows: [
            { label: "A large independent study of 3,000 pupils across several schools", answer: [0] },
            { label: "A named nutritionist's opinion", answer: [1] },
            { label: "\"I always focus better after breakfast.\"", answer: [2] },
            { label: "A cereal company's survey of its customers", answer: [2] },
          ],
          explanation: "Independence, scale and type matter.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "evaluating-evidence.exam-tap",
          question: "Tap the unverifiable claim.",
          text: "Sales rose by 20% last year, and [leading experts say] the product is the best on the market.",
          explanation: "Unnamed experts can't be checked.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "evaluating-evidence.exam-short",
          question: "\"Towns with more libraries have higher exam results, so libraries cause better results.\" Evaluate this reasoning. [3]",
          modelAnswer: "It confuses correlation with causation.\nOther factors (such as wealth or school funding) might explain both more libraries and better results.\nThe claim may be partly true, but this evidence alone doesn't prove it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cherry-picking", meaning: "Choosing only the evidence that supports your claim." },
        { term: "Correlation", meaning: "Two things occurring together, which doesn't prove one causes the other." },
      ],
      points: [
        "Strongest: large, independent, repeated studies. Weakest: assertion.",
        "Check source, independence, scale, context of statistics.",
        "Watch for cherry-picking, misleading percentages, unnamed experts.",
        "Write a balanced, reasoned judgement.",
      ],
      mistakes: ["Don't accept percentages without numbers.", "Don't dismiss a whole text for one weak point."],
      examTips: ["IGCSE Paper 2 asks you to evaluate the ideas and evidence in a text."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "evaluating-evidence.p-anecdote",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the weakest evidence for a general claim?",
      "options": [
        {
          "text": "Official national data",
          "feedback": "Generally strong."
        },
        {
          "text": "Repeated studies in several countries",
          "feedback": "Strong."
        },
        {
          "text": "A single personal anecdote",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A large independent study",
          "feedback": "Strong."
        }
      ]
    },
    {
      "id": "evaluating-evidence.p-percent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Crime rose 200%!\" What is the most important missing information?",
      "options": [
        {
          "text": "The writer's name",
          "feedback": "Useful, but not the key gap."
        },
        {
          "text": "The date of birth of the police chief",
          "feedback": "No."
        },
        {
          "text": "The actual numbers before and after",
          "correct": true,
          "feedback": "Yes. 1 to 3 is 200%."
        },
        {
          "text": "The font size",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "evaluating-evidence.p-tap-unnamed",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unverifiable source.",
      "text": "The drink is popular, and [top scientists say] it boosts memory.",
      "explanation": "Unnamed scientists can't be checked.",
      "form": "tap"
    },
    {
      "id": "evaluating-evidence.p-sort-strength",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "How strong is each piece of evidence?",
      "columns": [
        "Strong",
        "Weak"
      ],
      "rows": [
        {
          "label": "A study of 5,000 pupils in 50 schools",
          "answer": [
            0
          ]
        },
        {
          "label": "\"My friend says so.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Everyone knows.\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Scale and source matter.",
      "form": "table"
    },
    {
      "id": "evaluating-evidence.p-fix-qualify",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite so the claim is supported by the evidence: \"Breakfast proves pupils get better grades.\" (Evidence: a link was found.)",
      "fields": [
        {
          "answers": [
            "Breakfast is linked to better grades.",
            "Breakfast may be linked to better grades.",
            "Breakfast is associated with better grades.",
            "Eating breakfast is linked to better grades."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A link isn't proof of cause.",
      "form": "fix"
    },
    {
      "id": "evaluating-evidence.p-short-correlation",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why \"ice-cream sales and sunburn rise together\" doesn't mean ice cream causes sunburn. [2]",
      "modelAnswer": "Two things happening together is correlation, not proof of cause.\nA third factor (hot, sunny weather) causes both.",
      "form": "short"
    },
    {
      "id": "evaluating-evidence.p-write-evaluate",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Evaluate this argument (5 sentences): \"Our app makes students smarter! 9 out of 10 users said they felt cleverer, and experts agree.\" [5]",
      "modelAnswer": "Notes that the survey is by the company (not independent).\nNotes that \"felt cleverer\" is self-reported, not measured.\nNotes that the experts are unnamed and unverifiable.\nAcknowledges what, if anything, is credible.\nReaches a balanced, reasoned judgement.",
      "form": "writing"
    },
    {
      "id": "evaluating-evidence.p-st-ad",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the advert.\n\"Shine toothpaste helps fight cavities. Loved by families everywhere!\"",
      "parts": [
        {
          "kind": "tap",
          "id": "evaluating-evidence.p-st-ad-1",
          "question": "Tap the weasel word.",
          "text": "Shine toothpaste [helps] fight cavities.",
          "explanation": "Helps avoids a firm promise.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "evaluating-evidence.p-st-ad-2",
          "question": "Why is \"loved by families everywhere\" weak evidence?",
          "options": [
            {
              "text": "It's an unprovable generalisation",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's from a study",
              "feedback": "No."
            },
            {
              "text": "It's too precise",
              "feedback": "No."
            },
            {
              "text": "It's a statistic",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "evaluating-evidence.p-st-ad-3",
          "question": "What evidence would make the claim stronger? [1]",
          "modelAnswer": "An independent study showing fewer cavities among users.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
