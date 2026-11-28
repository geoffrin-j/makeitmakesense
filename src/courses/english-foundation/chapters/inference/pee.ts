import type { Topic } from "../../schema";

export const pee: Topic = {
  id: "pee",
  title: "Point, evidence, explain",
  summary: "Structuring answers to reading questions: make a point, support it with a short quotation, then explain what the evidence shows and how it affects the reader.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Question: \"How does the writer show the city is busy?\"\nAnswer A: \"The city is busy.\"\nAnswer B: \"The city is busy: the streets are \"jammed with honking cars\". Jammed suggests vehicles packed so tightly they can't move, so the reader feels the noise and pressure of the crowded city.\""],
      question: {
        kind: "mcq",
        id: "pee.hook",
        question: "Why is B so much stronger?",
        options: [
          { text: "It makes a point, proves it with a quotation, and explains the effect", correct: true, feedback: "Yes. That's Point, Evidence, Explain: the shape of a strong reading answer." },
          { text: "It's longer", feedback: "Length alone isn't the reason; what it does is." },
          { text: "It uses more adjectives", feedback: "It's the structure that matters." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Point, Evidence, Explain (PEE)",
      statement: "A strong answer makes a Point that answers the question, gives short Evidence from the text (a quotation), and Explains what the evidence shows and its effect on the reader.",
    },
    {
      type: "chat",
      messages: [
        "**Point:** answer the question directly. \"The writer shows that Jo is nervous.\"",
        "**Evidence:** a short, embedded quotation. \"…as her hands \"shook\" when she opened the letter.\"",
        "**Explain:** what the evidence suggests and why it's effective. Zoom in on a key word: \"Shook suggests she can't control her fear, which makes the reader anxious about what the letter says.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "pee.explain",
        question: "Which is the best Explain part for: Point: The forest is threatening. Evidence: branches \"clawed at\" her coat.",
        options: [
          { text: "\"Clawed\" makes the branches sound like an animal attacking her, so the forest feels dangerous and alive.", correct: true, feedback: "Yes. It zooms in on a word and explains its effect." },
          { text: "This shows the forest is threatening.", feedback: "That just repeats the point." },
          { text: "Branches are part of trees.", feedback: "That doesn't explain anything about the effect." },
          { text: "This is a good quotation.", feedback: "Say what the quotation shows, not that it's good." },
        ],
      },
    },
    {
      type: "visual",
      visual: "pee-builder",
      caption: "Add Point, then Evidence, then Explain, and watch the answer grow stronger.",
    },
    {
      type: "trap",
      messages: ["A student's answer: \"The writer uses a simile. This makes it more interesting for the reader.\""],
      question: {
        kind: "mcq",
        id: "pee.vague",
        question: "What's wrong?",
        options: [
          { text: "No quotation, and the explanation is too vague (\"more interesting\")", correct: true, feedback: "Yes. Name the simile with a quotation, then say exactly what it suggests: \"like a frightened rabbit\" suggests she is small, scared and ready to run." },
          { text: "It shouldn't mention the technique", feedback: "Naming it is fine; the problem is no evidence and a vague effect." },
          { text: "Nothing", feedback: "\"More interesting\" could be said about anything." },
        ],
      },
      after: ["Ban the phrase \"makes it more interesting\". Always say what the words make the reader picture, feel or think."],
    },
    {
      type: "worked",
      problem: "Text: \"The classroom fell silent. Every eye turned to the door as the new girl stepped in, clutching her bag to her chest.\" Question: How does the writer show the new girl is anxious?",
      steps: [
        "Point: The writer shows the new girl is anxious through her body language.",
        "Evidence: She is \"clutching her bag to her chest\".",
        "Explain: Clutching suggests holding on tightly for protection, as if the bag is a shield, showing she feels exposed with \"every eye\" on her.",
      ],
      answer: "The writer shows the new girl is anxious through her body language: she is \"clutching her bag to her chest\". \"Clutching\" suggests she is holding on tightly for protection, as if the bag were a shield, which shows how exposed she feels with \"every eye\" on her.",
    },
    {
      type: "explain-it",
      id: "pee.teach",
      prompt: "Teach it: explain each part of Point, Evidence, Explain, and why the Explain part matters most.",
      modelAnswer:
        "The Point answers the question directly, the Evidence is a short quotation that proves it, and the Explain says what the evidence suggests and how it affects the reader, often by zooming in on one key word. The Explain matters most because it shows your own understanding of how the language works; without it, you've only found a quotation.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "pee.exam-sort",
          question: "Which part of PEE is each sentence?",
          columns: ["Point", "Evidence", "Explain"],
          rows: [
            { label: "The writer presents the storm as violent.", answer: [0] },
            { label: "The wind \"tore\" the roof from the shed.", answer: [1] },
            { label: "\"Tore\" suggests a savage, deliberate force, making the storm seem almost alive.", answer: [2] },
          ],
          explanation: "Point answers the question; Evidence quotes; Explain zooms in on the effect.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "pee.exam-best",
          question: "Which answer is the strongest?",
          options: [
            { text: "The old man seems lonely: he \"talked to the empty chair\", which suggests he has nobody else to speak to.", correct: true, feedback: "Yes. Point, embedded evidence, and an explanation." },
            { text: "The old man seems lonely.", feedback: "Point only." },
            { text: "\"talked to the empty chair\"", feedback: "Evidence only." },
            { text: "The old man seems lonely because it is sad.", feedback: "Point with a vague explanation and no evidence." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "pee.exam-write",
          question: "Text: \"The sun blazed down, and the tarmac shimmered like a pool of melting glass.\" How does the writer show the heat? Use PEE. [3]",
          modelAnswer: "Point: the writer shows the heat is intense.\nEvidence: the tarmac \"shimmered like a pool of melting glass\" (or the sun \"blazed\").\nExplain: the simile suggests the ground is so hot it seems to be melting (blazed suggests fire), so the reader feels the scorching heat.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "PEE", meaning: "Point (answer the question), Evidence (short quotation), Explain (what it suggests and its effect)." }],
      points: [
        "Point: answer the question directly.",
        "Evidence: a short, embedded quotation.",
        "Explain: zoom in on a key word; say what it suggests and how it affects the reader.",
      ],
      mistakes: ["Don't stop at the quotation.", "Don't write \"this makes it more interesting\": be specific."],
      examTips: ["For a longer answer, repeat PEE with different points and evidence, rather than one long explanation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "pee.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does PEE stand for?",
      "options": [
        {
          "text": "Point, Example, Exclaim",
          "feedback": "Not quite."
        },
        {
          "text": "Plan, Edit, Explain",
          "feedback": "Not quite."
        },
        {
          "text": "Paragraph, Example, End",
          "feedback": "Not quite."
        },
        {
          "text": "Point, Evidence, Explain",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "pee.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best Explain sentence for: Point: Mia is nervous. Evidence: her voice \"wobbled\".",
      "options": [
        {
          "text": "This shows she is nervous.",
          "feedback": "Just repeats the point."
        },
        {
          "text": "Mia is a girl.",
          "feedback": "Irrelevant."
        },
        {
          "text": "\"Wobbled\" suggests her voice is unsteady because she's struggling to stay calm.",
          "correct": true,
          "feedback": "Yes. It zooms in on the word."
        },
        {
          "text": "This is a good word.",
          "feedback": "Too vague."
        }
      ]
    },
    {
      "id": "pee.p-vague",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What's the weakness: \"The writer uses a metaphor, which makes it more interesting\"?",
      "options": [
        {
          "text": "It uses the word writer",
          "feedback": "That's fine."
        },
        {
          "text": "It's too long",
          "feedback": "Too short, if anything."
        },
        {
          "text": "Metaphors can't be analysed",
          "feedback": "They can."
        },
        {
          "text": "No quotation, and the explanation is vague",
          "correct": true,
          "feedback": "Yes. Quote it and say exactly what it suggests."
        }
      ]
    },
    {
      "id": "pee.p-tap-evidence",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word you'd quote as evidence that the man is cruel.",
      "text": "The farmer [kicked] the thin dog away from the door.",
      "explanation": "Kicked shows deliberate cruelty.",
      "form": "tap"
    },
    {
      "id": "pee.p-sort-pee",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of PEE is each sentence?",
      "columns": [
        "Point",
        "Evidence",
        "Explain"
      ],
      "rows": [
        {
          "label": "The town is presented as unwelcoming.",
          "answer": [
            0
          ]
        },
        {
          "label": "Locals \"turned their backs\" on visitors.",
          "answer": [
            1
          ]
        },
        {
          "label": "This suggests coldness, making outsiders feel rejected.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Point, then quotation, then effect.",
      "form": "table"
    },
    {
      "id": "pee.p-fix-zoom",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"The beggar huddled in the doorway.\" Type the single word you'd zoom in on to show he is cold or afraid.",
      "fields": [
        {
          "answers": [
            "huddled"
          ],
          "format": "text"
        }
      ],
      "explanation": "Huddled suggests curling up for warmth or protection.",
      "form": "fix"
    },
    {
      "id": "pee.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the Explain part of PEE important? [2]",
      "modelAnswer": "It shows your own understanding of what the evidence suggests and how it affects the reader.\nWithout it you have only found a quotation, which earns few marks.",
      "form": "short"
    },
    {
      "id": "pee.p-write-pee",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Text: \"The puppy wagged its whole body and licked everyone in sight.\" Write one PEE paragraph about how the puppy feels. [3]",
      "modelAnswer": "Point: the puppy is happy or excited.\nEvidence: a short quotation (e.g. \"wagged its whole body\").\nExplain: what the evidence suggests about its feelings.",
      "form": "writing"
    },
    {
      "id": "pee.p-write-two-pee",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Text: \"The classroom fell silent. Mr Adu placed the exam papers face down, one by one, his face unreadable.\" Write two PEE paragraphs about how tension is created. [5]",
      "modelAnswer": "First point about tension (e.g. the sudden silence).\nEvidence for it (e.g. \"fell silent\").\nSecond point (e.g. Mr Adu's slow, deliberate actions or unreadable face).\nEvidence for it (e.g. \"one by one\", \"unreadable\").\nExplains how each detail makes the reader (and students) anxious.",
      "form": "writing"
    },
    {
      "id": "pee.p-st-pee",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the passage.\n\"The new boy sat alone at lunch, picking at his food. When others laughed nearby, he flinched.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "pee.p-st-pee-1",
          "question": "Label each part of this answer.",
          "columns": [
            "Point",
            "Evidence",
            "Explain"
          ],
          "rows": [
            {
              "label": "The new boy seems lonely and anxious.",
              "answer": [
                0
              ]
            },
            {
              "label": "He sat \"alone\" and \"flinched\" at laughter.",
              "answer": [
                1
              ]
            },
            {
              "label": "\"Flinched\" suggests he expects the laughter is about him.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "PEE structure.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "pee.p-st-pee-2",
          "question": "Tap the word that best shows he has no appetite.",
          "text": "The new boy sat alone at lunch, [picking] at his food.",
          "explanation": "Picking at food (eating only tiny bits) suggests he's upset or anxious.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "pee.p-st-pee-3",
          "question": "Write an Explain sentence for the evidence \"sat alone\".",
          "modelAnswer": "Sitting alone suggests he has no friends yet and feels isolated in his new school.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
