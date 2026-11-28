import type { Topic } from "../../schema";

export const languagePurpose: Topic = {
  id: "language-purpose",
  title: "How language serves a purpose",
  summary: "Linking language choices to what a text is trying to do: technical and precise language to inform, emotive and direct language to persuade, sensory and figurative language to describe, and how to explain that link in an answer.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The species is classified as critically endangered; approximately 300 individuals remain.\"\n(b) \"Only 300 left. Will you let them vanish forever?\""],
      question: {
        kind: "mcq",
        id: "language-purpose.hook",
        question: "Why is the language so different?",
        options: [
          { text: "(a) aims to inform, so it's precise and impersonal; (b) aims to persuade, so it's emotive and direct", correct: true, feedback: "Yes. Same fact, different purpose, different language." },
          { text: "(b) is wrong", feedback: "Both are accurate; they do different jobs." },
          { text: "No reason", feedback: "Language choices follow purpose." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**To inform or explain:** precise and technical vocabulary, facts and figures, a neutral tone, the third person, and often the passive voice.",
        "**To persuade or argue:** emotive language, direct address (*you*), rhetorical questions, imperatives, inclusive *we*, and evidence chosen to support one side.",
        "**To describe or entertain:** sensory detail, imagery, varied sentences and a distinctive voice.",
      ],
    },
    {
      type: "name-it",
      term: "Language and purpose",
      statement: "Writers choose language to achieve a purpose. In analysis, don't just identify a feature: explain how it helps the text inform, persuade, advise, describe or entertain its audience. Feature → effect on the reader → link to purpose.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "language-purpose.which",
        question: "\"Simply mix, pour and bake: dessert in twenty minutes!\" Which purpose do the imperatives mainly serve?",
        options: [
          { text: "To instruct and persuade: they make the recipe sound quick and easy", correct: true, feedback: "Yes. Short commands suggest simplicity and speed." },
          { text: "To describe a setting", feedback: "There's no setting." },
          { text: "To argue both sides", feedback: "It's one-sided." },
          { text: "To report news", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The full chain:** *The writer uses the emotive verb \"vanish\" (feature), which makes extinction feel sudden and permanent (effect), so readers feel urgency and are more likely to donate (purpose).*",
        "**Mixed purposes:** a travel article informs and persuades; a charity appeal informs and argues. Say which purpose each feature serves.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The leaflet uses facts to make it more interesting.\""],
      question: {
        kind: "mcq",
        id: "language-purpose.vague",
        question: "How could this comment be improved?",
        options: [
          { text: "Name the specific fact and explain how it serves the purpose, e.g. making the danger seem real and serious", correct: true, feedback: "Yes. \"Interesting\" doesn't explain how the language works." },
          { text: "Add more features", feedback: "Depth beats a list." },
          { text: "It's fine", feedback: "It's too general." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain how language serves purpose: \"Plastic in our oceans is choking seabirds. You can help stop this today.\"",
      steps: [
        "Feature 1: the emotive verb \"choking\".",
        "Effect: it makes the harm feel cruel and urgent, so the reader feels pity.",
        "Feature 2: direct address and \"today\": the reader feels personally responsible and able to act now, which serves the persuasive purpose.",
      ],
      answer: "The emotive verb \"choking\" makes the harm feel cruel and urgent, and the direct address \"You can help\" with the time word \"today\" makes readers feel responsible and able to act at once, serving the text's purpose of persuading them to change their behaviour.",
    },
    {
      type: "explain-it",
      id: "language-purpose.teach",
      prompt: "Teach it: how should you explain the link between a writer's language and the purpose of the text?",
      modelAnswer:
        "Identify a specific language feature with a short quotation, explain the effect it has on the reader, and then link that effect to the text's purpose, such as persuading readers to act or helping them understand a process. Different purposes need different language: precise, neutral words to inform; emotive, direct language to persuade.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "language-purpose.exam-sort",
          question: "Which purpose does each feature most often serve?",
          columns: ["Inform", "Persuade", "Describe"],
          rows: [
            { label: "Technical vocabulary and figures", answer: [0] },
            { label: "Rhetorical questions and direct address", answer: [1] },
            { label: "Sensory imagery", answer: [2] },
            { label: "Emotive verbs", answer: [1] },
          ],
          explanation: "Language follows purpose.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "language-purpose.exam-tap",
          question: "Tap the phrase that shows the text is trying to persuade.",
          text: "The museum opens at 10 a.m. [Don't miss] the dinosaur gallery!",
          explanation: "Don't miss is an imperative urging the reader to act.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "language-purpose.exam-short",
          question: "\"Our village is drowning in traffic.\" Explain how this language suits a letter of complaint. [3]",
          modelAnswer: "The metaphor \"drowning\" exaggerates the problem as overwhelming and dangerous.\nIt creates a sense of urgency and distress.\nThis suits the purpose of a complaint, which needs to persuade the reader that action is necessary.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Purpose", meaning: "What a text is trying to do to its reader." }],
      points: [
        "Inform: precise, technical, neutral, facts.",
        "Persuade: emotive words, you/we, questions, commands.",
        "Describe: senses, imagery, varied sentences.",
        "Chain: feature → effect → purpose.",
      ],
      mistakes: ["Don't say a feature makes a text \"interesting\" without explaining how."],
      examTips: ["End each analytical point by linking back to the writer's purpose."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "language-purpose.p-inform",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which language feature is most typical of a text that informs?",
      "options": [
        {
          "text": "Slang",
          "feedback": "Not usually."
        },
        {
          "text": "Precise, technical vocabulary",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Exclamation marks",
          "feedback": "Not typical of informing."
        },
        {
          "text": "Rhetorical questions",
          "feedback": "More typical of persuasion."
        }
      ]
    },
    {
      "id": "language-purpose.p-persuade",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Act now, before it's too late!\" Which purpose do the imperative and the warning serve?",
      "options": [
        {
          "text": "Describing a setting",
          "feedback": "No."
        },
        {
          "text": "Entertaining with humour",
          "feedback": "No."
        },
        {
          "text": "Informing neutrally",
          "feedback": "It isn't neutral."
        },
        {
          "text": "Persuading the reader to act urgently",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "language-purpose.p-tap-emotive",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the emotive verb that persuades the reader to help.",
      "text": "Every day, plastic is [strangling] our sea life.",
      "explanation": "Strangling makes the harm feel cruel and urgent.",
      "form": "tap"
    },
    {
      "id": "language-purpose.p-sort-purpose",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which purpose does each feature mainly serve?",
      "columns": [
        "Inform",
        "Persuade",
        "Describe"
      ],
      "rows": [
        {
          "label": "\"Average rainfall is 120 mm.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Don't wait: join today!\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Mist curled over the silver lake.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Language follows purpose.",
      "form": "table"
    },
    {
      "id": "language-purpose.p-short-chain",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"Only 300 tigers remain in the region.\" Explain how this fact could serve a persuasive purpose. [2]",
      "modelAnswer": "The small number shows the tigers are in serious danger.\nThis creates urgency and could persuade readers to support conservation.",
      "form": "short"
    },
    {
      "id": "language-purpose.p-write-two",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write about a new cycle path twice (2–3 sentences each): once to inform, once to persuade. [5]",
      "modelAnswer": "The informative version uses neutral, precise language and facts.\nThe informative version avoids opinion.\nThe persuasive version uses emotive language or direct address.\nThe persuasive version includes a call to action or rhetorical question.\nThe two versions clearly differ in purpose and language.",
      "form": "writing"
    },
    {
      "id": "language-purpose.p-st-leaflet",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the leaflet extract.\n\"Every year, thousands of hedgehogs are hurt by garden netting. You can help. Tidy away netting and leave a gap under your fence.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "language-purpose.p-st-leaflet-1",
          "question": "What is the main purpose?",
          "options": [
            {
              "text": "To sell fences",
              "feedback": "No."
            },
            {
              "text": "To entertain",
              "feedback": "No."
            },
            {
              "text": "To persuade and advise readers to protect hedgehogs",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To tell a story",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "language-purpose.p-st-leaflet-2",
          "question": "Tap the phrase that directly addresses the reader.",
          "text": "[You can help]. Tidy away netting",
          "explanation": "Direct address involves the reader.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-purpose.p-st-leaflet-3",
          "question": "How do the imperatives serve the purpose? [2]",
          "modelAnswer": "Tidy and leave give clear, simple instructions.\nThey make the action seem easy, so readers are more likely to help.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
