import type { Topic } from "../../schema";

export const persuasiveTexts: Topic = {
  id: "persuasive-texts",
  title: "Persuasive texts",
  summary: "How adverts, speeches and campaigns try to change your mind: direct address, emotive language, rhetorical questions, facts and statistics, rule of three, and how to spot them.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Every day, thousands of animals are abandoned. Can you really turn your back on them? Give just $5 today, and change a life forever.\""],
      question: {
        kind: "mcq",
        id: "persuasive-texts.hook",
        question: "Which techniques is the writer using?",
        options: [
          { text: "A shocking statistic, a rhetorical question, direct address and an emotive appeal", correct: true, feedback: "Yes. Persuasive writers combine several techniques to move readers to act." },
          { text: "Only facts", feedback: "There's one figure, but also emotion and a question aimed at you." },
          { text: "A story with characters", feedback: "It's an appeal, not a story." },
          { text: "Instructions", feedback: "\"Give\" is a command, but the purpose is persuasion." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Persuasive techniques",
      statement: "Persuasive texts try to make readers think, feel or act in a certain way. Common techniques: direct address, rhetorical questions, emotive language, facts and statistics, expert opinion, rule of three, repetition, exaggeration (hyperbole) and a call to action.",
    },
    {
      type: "chat",
      messages: [
        "Remember **AFOREST**: **A**lliteration, **F**acts, **O**pinions, **R**hetorical questions, **E**motive language, **S**tatistics, **T**riples (rule of three). Add **direct address** (you), **repetition** and **hyperbole** (\"the best day of your life\").",
        "Persuasion works on feelings (emotive language, stories), on logic (facts, statistics, expert quotes) and on trust (\"as a doctor, I…\").",
        "When analysing, don't just list techniques: say **how each one works on the reader**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "persuasive-texts.three",
        question: "\"Our new park will be safer, greener and happier.\" Which technique?",
        options: [
          { text: "Rule of three", correct: true, feedback: "Yes. Three adjectives together sound complete and memorable." },
          { text: "Rhetorical question", feedback: "There's no question." },
          { text: "Statistic", feedback: "There are no numbers." },
          { text: "Onomatopoeia", feedback: "No sound words." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student's analysis: \"The writer uses a rhetorical question, emotive language and a statistic.\""],
      question: {
        kind: "mcq",
        id: "persuasive-texts.list",
        question: "What's missing?",
        options: [
          { text: "Quotations and an explanation of how each technique affects the reader", correct: true, feedback: "Yes. Feature-spotting earns little. E.g. \"The question 'Can you really turn your back on them?' makes readers feel guilty for ignoring the animals.\"" },
          { text: "More techniques", feedback: "Quality of explanation beats quantity." },
          { text: "Nothing", feedback: "Naming techniques isn't analysing them." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"Imagine a world without bees: no apples, no almonds, no honey. We must act now, before it is too late.\"",
      steps: [
        "\"Imagine\": a command with direct address, pulling the reader into the scene.",
        "\"no apples, no almonds, no honey\": rule of three and repetition of \"no\", which makes the loss feel big and concrete.",
        "\"We must act now, before it is too late\": inclusive \"we\" and urgency, a call to action that creates fear of missing the chance.",
      ],
      answer: "The writer pulls the reader in with \"Imagine\", uses a repetitive list of three (\"no apples, no almonds, no honey\") to make the loss feel real, and ends with an urgent, inclusive call to action (\"We must act now\").",
    },
    {
      type: "explain-it",
      id: "persuasive-texts.teach",
      prompt: "Teach it: choose two persuasive techniques and explain how each one works on the reader.",
      modelAnswer:
        "A rhetorical question such as \"Do we want our children breathing dirty air?\" makes the reader answer in their head, and the obvious answer pushes them to agree. A statistic such as \"nine out of ten doctors agree\" makes the argument seem factual and authoritative, so readers trust it more.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "persuasive-texts.exam-sort",
          question: "Which technique is each example?",
          columns: ["Rhetorical question", "Statistic", "Emotive language", "Hyperbole"],
          rows: [
            { label: "Isn't it time we acted?", answer: [0] },
            { label: "Four in five students agree.", answer: [1] },
            { label: "Helpless, starving kittens", answer: [2] },
            { label: "The greatest invention in history", answer: [3] },
          ],
          explanation: "Each technique works on the reader differently.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "persuasive-texts.exam-tap",
          question: "Tap the word that directly addresses the reader.",
          text: "Without [your] help, the library will close forever.",
          explanation: "Your speaks directly to the reader, making them feel personally responsible.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "persuasive-texts.exam-short",
          question: "\"Our town deserves better, our children deserve better, our future deserves better.\" Name the technique and explain its effect. [2]",
          modelAnswer: "Repetition (of \"deserves better\"), structured as a rule of three.\nIt builds rhythm and emphasis, making the message memorable and the demand sound powerful and urgent.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rhetorical question", meaning: "A question asked for effect, not an answer." },
        { term: "Emotive language", meaning: "Words chosen to stir strong feelings." },
        { term: "Hyperbole", meaning: "Deliberate exaggeration." },
        { term: "Rule of three", meaning: "Grouping ideas in threes for impact." },
      ],
      points: [
        "AFOREST + direct address, repetition, hyperbole, call to action.",
        "Persuasion works on feelings, logic and trust.",
        "Analyse: technique → quotation → effect on the reader.",
      ],
      mistakes: ["Don't just list techniques."],
      examTips: ["You'll use these techniques yourself in directed writing at IGCSE: learn them both ways."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "persuasive-texts.p-rq",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Isn't it time we cleaned up our parks?\" is an example of:",
      "options": [
        {
          "text": "A rhetorical question",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A fact",
          "feedback": "No."
        },
        {
          "text": "A statistic",
          "feedback": "No."
        },
        {
          "text": "A headline",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "persuasive-texts.p-three",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Cleaner, safer, happier streets\" uses:",
      "options": [
        {
          "text": "Onomatopoeia",
          "feedback": "No."
        },
        {
          "text": "A statistic",
          "feedback": "No."
        },
        {
          "text": "The rule of three",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A subheading",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "persuasive-texts.p-tap-emotive",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the emotive word.",
      "text": "Every year, [helpless] animals are abandoned on our streets.",
      "explanation": "Helpless stirs sympathy.",
      "form": "tap"
    },
    {
      "id": "persuasive-texts.p-sort-tech",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which technique?",
      "columns": [
        "Statistic",
        "Direct address",
        "Hyperbole"
      ],
      "rows": [
        {
          "label": "Nine out of ten dentists agree.",
          "answer": [
            0
          ]
        },
        {
          "label": "You can make a difference.",
          "answer": [
            1
          ]
        },
        {
          "label": "The best pizza in the universe!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Numbers, you, exaggeration.",
      "form": "table"
    },
    {
      "id": "persuasive-texts.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the name for deliberate exaggeration (e.g. \"I've told you a million times\").",
      "fields": [
        {
          "answers": [
            "hyperbole"
          ],
          "format": "text"
        }
      ],
      "explanation": "Hyperbole.",
      "form": "fix"
    },
    {
      "id": "persuasive-texts.p-short-analyse",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"Imagine waking up to silence: no birds, no bees, no life.\" Name one technique and explain its effect. [2]",
      "modelAnswer": "A technique, e.g. the command \"Imagine\" (direct address) or the rule of three (no birds, no bees, no life).\nIts effect, e.g. pulls the reader into a frightening future, making the loss feel real and urgent.",
      "form": "short"
    },
    {
      "id": "persuasive-texts.p-write-appeal",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short persuasive appeal (5–6 sentences) asking students to join a litter-picking club. Use at least four techniques. [5]",
      "modelAnswer": "Uses direct address and a call to action.\nUses a rhetorical question.\nUses emotive language or a rule of three.\nUses a fact or statistic.\nThe appeal is persuasive and well organised.",
      "form": "writing"
    },
    {
      "id": "persuasive-texts.p-st-speech",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the speech extract.\n\"Friends, our oceans are choking on plastic. Every minute, a truckload of rubbish enters the sea. Will we sit back and watch? No! Together, we can turn the tide.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "persuasive-texts.p-st-speech-1",
          "question": "Which technique?",
          "columns": [
            "Statistic",
            "Rhetorical question",
            "Inclusive language"
          ],
          "rows": [
            {
              "label": "Every minute, a truckload of rubbish enters the sea.",
              "answer": [
                0
              ]
            },
            {
              "label": "Will we sit back and watch?",
              "answer": [
                1
              ]
            },
            {
              "label": "Together, we can turn the tide.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Persuasive techniques.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "persuasive-texts.p-st-speech-2",
          "question": "Tap the metaphor about the oceans.",
          "text": "our oceans are [choking] on plastic",
          "explanation": "Choking personifies/metaphorically presents the oceans as suffocating.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "persuasive-texts.p-st-speech-3",
          "question": "Explain the effect of \"Together, we can turn the tide.\"",
          "modelAnswer": "Inclusive \"we\" unites the audience, and the hopeful pun on tide encourages them to act.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
