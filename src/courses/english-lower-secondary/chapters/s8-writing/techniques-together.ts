import type { Topic } from "../../schema";

export const techniquesTogether: Topic = {
  id: "techniques-together",
  title: "Combining techniques for effect",
  summary: "Building a whole piece of writing where structure, language and sentence choices work together: planning a mood arc, placing techniques at key moments, using motifs that return, and redrafting so every choice serves the effect.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story mentions a ticking clock in the opening, again during the argument, and in the final line the clock stops."],
      question: {
        kind: "mcq",
        id: "techniques-together.hook",
        question: "What is the clock doing?",
        options: [
          { text: "It's a motif: a repeated image that builds tension and gives the ending its meaning", correct: true, feedback: "Yes. Repeated images tie structure and language together." },
          { text: "It's a random detail", feedback: "Its repetition is deliberate." },
          { text: "It shows the time only", feedback: "It does much more." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Plan a mood arc:** where does the piece start (calm?), where does it peak (tension?), where does it end (relief, shock, reflection?).",
        "**Place techniques at key moments:** long, flowing sentences and gentle imagery in calm sections; short sentences, harsh sounds and strong verbs at the climax; a reflective image at the end.",
        "**Motifs:** an image or object that returns, changing meaning each time (the clock, a song, the weather).",
      ],
    },
    {
      type: "name-it",
      term: "Integrated craft",
      statement: "Integrated craft means planning a piece so its structure, language and sentence choices work together towards an overall effect: a deliberate mood arc, techniques placed where they have most impact, and motifs that recur and develop. Every choice should serve the effect.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "techniques-together.climax",
        question: "Which techniques suit the climax of a tense story?",
        options: [
          { text: "Short sentences, powerful verbs and harsh sounds", correct: true, feedback: "Yes. They speed the pace and sharpen the impact." },
          { text: "Long descriptions of the weather", feedback: "That slows the climax down." },
          { text: "A list of the characters' hobbies", feedback: "Irrelevant at the climax." },
          { text: "Gentle, flowing sentences", feedback: "Better for calm moments." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Redraft for effect:** read your draft and ask of each paragraph: what's this doing to the reader? Cut what doesn't serve the effect; strengthen key moments.",
        "**Contrast** is one of the most powerful tools: calm before chaos, light before dark, noise before silence.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes a story with the same medium-length sentences and similar level of description from start to finish."],
      question: {
        kind: "mcq",
        id: "techniques-together.flat",
        question: "Why might it feel flat?",
        options: [
          { text: "Without changes in pace and intensity, there's no build-up or climax", correct: true, feedback: "Yes. Vary techniques to match the mood arc." },
          { text: "The sentences are too short", feedback: "They're all the same, which is the issue." },
          { text: "It isn't flat", feedback: "Uniform writing lacks shape." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan how to combine techniques in a short story about a storm at sea, using a motif.",
      steps: [
        "Mood arc: calm → rising danger → crisis → quiet aftermath.",
        "Techniques: gentle imagery and long sentences at first; plosives and short sentences in the crisis; a still, short ending.",
        "Motif: a lighthouse beam that is steady, then flickers, then (at the end) guides them home.",
      ],
      answer: "Calm opening with long sentences and the steady lighthouse beam; rising danger with stronger verbs and shorter sentences as the beam flickers; crisis with fragments and harsh sounds when it vanishes; a quiet ending where the returning beam guides them home.",
    },
    {
      type: "explain-it",
      id: "techniques-together.teach",
      prompt: "Teach it: how can you make language, structure and sentence choices work together in your writing?",
      modelAnswer:
        "Plan a mood arc first: where the piece starts, peaks and ends. Then place techniques where they have most effect: flowing sentences and gentle imagery in calm moments, short sentences and strong verbs at the climax. Use a motif that returns and changes meaning, use contrast, and redraft so that every paragraph serves the overall effect.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "techniques-together.exam-sort",
          question: "Where in a tense story does each choice fit best?",
          columns: ["Calm opening", "Climax", "Reflective ending"],
          rows: [
            { label: "Short, sharp sentences and violent verbs", answer: [1] },
            { label: "Long, flowing sentences and soft sounds", answer: [0] },
            { label: "A returning image seen in a new light", answer: [2] },
          ],
          explanation: "Techniques should match the mood at each stage.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "techniques-together.exam-tap",
          question: "Tap the motif in both the opening and the ending.",
          text: "Opening: \"The [red scarf] hung by the door.\" Ending: \"She wrapped the [red scarf] around her daughter's neck.\"",
          explanation: "The scarf returns with new meaning.",
        },
        {
          format: "writing",
          kind: "written",
          id: "techniques-together.exam-write",
          question: "Write the opening and closing paragraphs (3 sentences each) of a story, linked by a motif. Make the mood change between them. [5]",
          modelAnswer: "Introduces a clear motif in the opening.\nThe motif returns in the closing paragraph with changed meaning.\nThe mood clearly changes between the two paragraphs.\nLanguage and sentence choices match each mood.\nThe paragraphs are controlled and accurate.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Motif", meaning: "A repeated image or idea that develops meaning through a text." }],
      points: [
        "Plan a mood arc: start, peak, end.",
        "Calm: long sentences, gentle images. Climax: short sentences, strong verbs.",
        "Use motifs and contrast.",
        "Redraft so every choice serves the effect.",
      ],
      mistakes: ["Don't keep the same pace and intensity throughout."],
      examTips: ["A motif that returns at the end gives a story a satisfying, crafted shape."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "techniques-together.p-motif",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a motif?",
      "options": [
        {
          "text": "A repeated image or idea that develops meaning",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The title",
          "feedback": "Not necessarily."
        },
        {
          "text": "A spelling rule",
          "feedback": "No."
        },
        {
          "text": "A type of punctuation",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "techniques-together.p-climax",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which techniques best suit a story's climax?",
      "options": [
        {
          "text": "A recap of the opening",
          "feedback": "Not at the climax."
        },
        {
          "text": "A list of hobbies",
          "feedback": "Irrelevant."
        },
        {
          "text": "Long, gentle descriptions",
          "feedback": "Slows the climax."
        },
        {
          "text": "Short sentences, strong verbs, harsh sounds",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "techniques-together.p-sort-arc",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Where in a tense story does each fit best?",
      "columns": [
        "Calm opening",
        "Climax",
        "Ending"
      ],
      "rows": [
        {
          "label": "Long sentences, soft sounds",
          "answer": [
            0
          ]
        },
        {
          "label": "Fragments and violent verbs",
          "answer": [
            1
          ]
        },
        {
          "label": "The opening image returns, changed",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Match techniques to the mood arc.",
      "form": "table"
    },
    {
      "id": "techniques-together.p-short-motif",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can a motif make a story's ending more satisfying? [2]",
      "modelAnswer": "A repeated image from the opening returns at the end.\nIts changed meaning shows how things have developed, giving the story a crafted shape.",
      "form": "short"
    },
    {
      "id": "techniques-together.p-write-motif",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the opening and ending (3 sentences each) of a story linked by a motif, where the mood changes. [5]",
      "modelAnswer": "Introduces a clear motif in the opening.\nThe motif returns at the end with changed meaning.\nThe mood clearly changes between opening and ending.\nLanguage and sentence choices match each mood.\nThe writing is controlled and accurate.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
