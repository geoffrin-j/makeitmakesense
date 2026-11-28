import type { Topic } from "../../schema";

export const analysingViewpoints: Topic = {
  id: "analysing-viewpoints",
  title: "Analysing viewpoints and purposes",
  summary: "Analysing how writers express and develop viewpoints in non-fiction: implicit and explicit attitudes, mixed or shifting purposes, the persona a writer adopts, and how tone and structure position the reader.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A travel article praises a beach resort in glowing terms, then in its final paragraph mentions, almost in passing, that local fishermen can no longer use the beach."],
      question: {
        kind: "mcq",
        id: "analysing-viewpoints.hook",
        question: "What might the writer's real viewpoint be?",
        options: [
          { text: "More complicated than it seems: the closing detail quietly questions the resort's cost to locals", correct: true, feedback: "Yes. Viewpoints can be implicit, revealed by placement and selection." },
          { text: "Purely positive", feedback: "The final detail adds doubt." },
          { text: "No viewpoint", feedback: "Every choice reveals something." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Explicit viewpoint:** stated directly (*I believe…*). **Implicit viewpoint:** revealed through selection, emphasis, tone, placement and what's left unsaid.",
        "**Persona:** writers adopt a voice: the expert, the outraged parent, the amused observer. The persona shapes how readers trust and respond to them.",
        "**Positioning the reader:** tone, direct address and inclusive *we* invite the reader to share the writer's view.",
      ],
    },
    {
      type: "name-it",
      term: "Analysing viewpoint",
      statement: "Analysing viewpoint means identifying the writer's attitude (explicit or implicit), the persona they adopt, their purposes (which may be mixed or shift), and the methods (selection, emphasis, tone, structure, address) they use to position the reader to share that view.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "analysing-viewpoints.persona",
        question: "An article on screen time begins: \"As a mother of three and a paediatric nurse…\" What does this persona do?",
        options: [
          { text: "Builds trust by combining personal and professional authority", correct: true, feedback: "Yes. The persona makes readers more likely to accept the view." },
          { text: "It's irrelevant", feedback: "It's chosen to persuade." },
          { text: "It shows the writer is biased against children", feedback: "No." },
          { text: "It makes the article fiction", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Mixed purposes:** a charity's newsletter may inform about a project while persuading readers to donate; a review may entertain while advising.",
        "**Tracing tone shifts:** humour that turns serious can make a point land harder; a calm opening that turns angry shows growing frustration.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says a travel article has \"no viewpoint because it doesn't say I think\"."],
      question: {
        kind: "mcq",
        id: "analysing-viewpoints.implicit",
        question: "What have they missed?",
        options: [
          { text: "Viewpoints can be implicit, shown through word choice, selection and emphasis", correct: true, feedback: "Yes. \"Glorious\", \"unspoilt\" and \"must-see\" reveal a view." },
          { text: "Nothing", feedback: "Implicit views are still views." },
          { text: "Travel writing is always neutral", feedback: "It rarely is." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: a blog about a new shopping centre starts with jokes about getting lost in it, then describes the closed market stalls nearby, and ends: \"Progress, they call it.\"",
      steps: [
        "Tone shifts from humorous to serious.",
        "Selection: the closed stalls show the cost of the new centre.",
        "The ironic final line reveals an implicit critical viewpoint.",
      ],
      answer: "The blogger's light-hearted opening draws readers in, but the shift to the closed market stalls reveals the centre's cost to small traders. The ironic final line, \"Progress, they call it\", exposes a critical viewpoint: the writer questions whether this change is really progress.",
    },
    {
      type: "explain-it",
      id: "analysing-viewpoints.teach",
      prompt: "Teach it: how do writers reveal and develop a viewpoint without stating it directly?",
      modelAnswer:
        "Writers reveal implicit viewpoints through what they select and emphasise, the connotations of their words, their tone and how it shifts, and where they place information, such as a revealing detail at the end. The persona they adopt, like an expert or a parent, shapes trust, and direct address or inclusive language positions readers to share the view. Purposes can be mixed, such as informing while persuading.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "analysing-viewpoints.exam-sort",
          question: "Explicit or implicit viewpoint?",
          columns: ["Explicit", "Implicit"],
          rows: [
            { label: "\"I strongly believe the plan is a mistake.\"", answer: [0] },
            { label: "Ending an article with a picture of the bulldozed park", answer: [1] },
            { label: "Calling the plan \"so-called improvements\"", answer: [1] },
          ],
          explanation: "Stated vs revealed views.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "analysing-viewpoints.exam-tap",
          question: "Tap the word that reveals an ironic, critical view.",
          text: "The council's [so-called] improvements closed three playgrounds.",
          explanation: "So-called suggests the writer doesn't believe they are improvements.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "analysing-viewpoints.exam-short",
          question: "Why might a writer place a critical detail at the very end of an otherwise positive article? [2]",
          modelAnswer: "The end is where readers' final impression forms, so the detail lingers.\nIt can quietly undermine the positive tone, revealing the writer's real, more critical view.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Implicit viewpoint", meaning: "An attitude revealed through choices rather than stated." },
        { term: "Persona", meaning: "The voice or identity a writer adopts." },
      ],
      points: [
        "Explicit vs implicit viewpoints.",
        "Methods: selection, emphasis, connotation, tone shifts, placement.",
        "Persona shapes trust.",
        "Purposes can be mixed or shift.",
      ],
      mistakes: ["Don't assume no \"I think\" means no viewpoint."],
      examTips: ["IGCSE reading questions often ask how a writer conveys their attitude."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "analysing-viewpoints.p-implicit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A travel article never says \"I think\" but calls a beach \"unspoilt paradise\". Its viewpoint is:",
      "options": [
        {
          "text": "implicit but clearly positive",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "neutral",
          "feedback": "The language shows a view."
        },
        {
          "text": "negative",
          "feedback": "No."
        },
        {
          "text": "absent",
          "feedback": "Implicit views are still views."
        }
      ]
    },
    {
      "id": "analysing-viewpoints.p-persona",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"As a firefighter for twenty years…\" What does this persona mainly do?",
      "options": [
        {
          "text": "Builds credibility and trust",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Entertains",
          "feedback": "Not mainly."
        },
        {
          "text": "Shows bias against fire",
          "feedback": "No."
        },
        {
          "text": "Proves the claim on its own",
          "feedback": "It supports, not proves."
        }
      ]
    },
    {
      "id": "analysing-viewpoints.p-tap-irony",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that reveals an ironic, critical view.",
      "text": "The [so-called] upgrade closed two libraries.",
      "explanation": "So-called signals scepticism.",
      "form": "tap"
    },
    {
      "id": "analysing-viewpoints.p-sort-view",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Explicit or implicit viewpoint?",
      "columns": [
        "Explicit",
        "Implicit"
      ],
      "rows": [
        {
          "label": "\"I believe the plan is wrong.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "Ending with a photo of the closed library",
          "answer": [
            1
          ]
        },
        {
          "label": "Calling the plan \"reckless\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Stated vs revealed.",
      "form": "table"
    },
    {
      "id": "analysing-viewpoints.p-fix-neutral",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite neutrally: \"The so-called improvements wrecked our park.\"",
      "fields": [
        {
          "answers": [
            "The changes affected our park.",
            "The improvements changed our park.",
            "The changes altered our park.",
            "The work changed our park."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Remove irony and loaded words.",
      "form": "fix"
    },
    {
      "id": "analysing-viewpoints.p-short-ending",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a writer place a critical detail at the very end of a positive article? [2]",
      "modelAnswer": "The ending shapes the reader's final impression.\nIt quietly undermines the positive tone, revealing a more critical view.",
      "form": "short"
    },
    {
      "id": "analysing-viewpoints.p-write-blog",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short blog extract (4 sentences) whose viewpoint is implicit, never stated. [4]",
      "modelAnswer": "Never states the viewpoint directly.\nUses loaded or connotative word choices.\nUses selection or placement to reveal the view.\nThe implicit viewpoint is clear to a reader.",
      "form": "writing"
    },
    {
      "id": "analysing-viewpoints.p-st-article",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the article extract.\n\"The new shopping centre glitters. Families flock to its cafés. Across the road, three market stalls stand empty. Progress, they call it.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "analysing-viewpoints.p-st-article-1",
          "question": "Which part reveals the viewpoint?",
          "columns": [
            "Reveals view",
            "Mainly description"
          ],
          "rows": [
            {
              "label": "The new shopping centre glitters.",
              "answer": [
                1
              ]
            },
            {
              "label": "three market stalls stand empty",
              "answer": [
                0
              ]
            },
            {
              "label": "Progress, they call it.",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Implicit viewpoint.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "analysing-viewpoints.p-st-article-2",
          "question": "What is the writer's viewpoint?",
          "options": [
            {
              "text": "Purely positive",
              "feedback": "The ending undermines that."
            },
            {
              "text": "Unclear",
              "feedback": "The irony makes it clear."
            },
            {
              "text": "Critical: the centre has cost local traders",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Neutral",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "analysing-viewpoints.p-st-article-3",
          "question": "Explain the effect of the final sentence. [1]",
          "modelAnswer": "Its irony suggests the writer doubts this is real progress.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
