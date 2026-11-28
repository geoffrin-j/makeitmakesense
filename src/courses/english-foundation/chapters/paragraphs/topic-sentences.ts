import type { Topic } from "../../schema";

export const topicSentences: Topic = {
  id: "topic-sentences",
  title: "Topic sentences",
  summary: "The first sentence that tells the reader what a paragraph is about, the supporting sentences that develop it, and a simple shape for a strong paragraph.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Read only the first sentence of a paragraph: \"Cycling to school has three big benefits.\""],
      question: {
        kind: "mcq",
        id: "topic-sentences.hook",
        question: "What do you expect the rest of the paragraph to do?",
        options: [
          { text: "Explain the three benefits of cycling to school", correct: true, feedback: "Yes. One sentence told you exactly what the paragraph is about. That's a topic sentence." },
          { text: "Tell a story about a bike race", feedback: "The first sentence promised benefits of cycling to school." },
          { text: "Argue that cycling is dangerous", feedback: "It set up benefits, not dangers." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Topic sentence",
      statement: "A topic sentence, usually the first in a paragraph, states the paragraph's main idea. The supporting sentences then develop it with explanation, examples, evidence or detail.",
    },
    {
      type: "chat",
      messages: [
        "A strong non-fiction paragraph often follows this shape:\n1 **Topic sentence**: the main point.\n2 **Explanation**: what it means or why it's true.\n3 **Example or evidence**: a fact, figure, quotation or case.\n4 **Link**: back to the question or on to the next paragraph.",
        "Everything in the paragraph should support the topic sentence. If a sentence wanders off, it belongs somewhere else, or nowhere.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "topic-sentences.best",
        question: "Which is the strongest topic sentence for a paragraph about why school uniforms save money?",
        options: [
          { text: "School uniforms can save families money.", correct: true, feedback: "Yes. Clear, specific and focused on one point." },
          { text: "In this paragraph I will talk about uniforms.", feedback: "Announcing what you'll do isn't a point. State the point itself." },
          { text: "Uniforms are clothes.", feedback: "Too vague: it doesn't make a point." },
          { text: "Uniforms are good, bad, cheap, expensive and many other things.", feedback: "Unfocused: a topic sentence makes one point." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Paragraph: \"Reading improves vocabulary. Readers meet thousands of new words in context. My favourite book is about dragons. Over time, these words enter their own writing.\""],
      question: {
        kind: "mcq",
        id: "topic-sentences.offtopic",
        question: "Which sentence doesn't belong?",
        options: [
          { text: "My favourite book is about dragons.", correct: true, feedback: "Yes. It doesn't support the point about vocabulary." },
          { text: "Reading improves vocabulary.", feedback: "That's the topic sentence: the main point." },
          { text: "Readers meet thousands of new words in context.", feedback: "That explains the point." },
          { text: "Over time, these words enter their own writing.", feedback: "That develops the point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Build a paragraph on the point: \"Trees make cities healthier.\"",
      steps: [
        "Topic sentence: Trees make cities healthier places to live.",
        "Explanation: They absorb pollution and give shade, lowering temperatures on hot days.",
        "Example: Streets lined with trees can be several degrees cooler in summer than bare ones.",
        "Link: This is why more cities should plant trees along every street.",
      ],
      answer: "Trees make cities healthier places to live. They absorb pollution and give shade, lowering temperatures on hot days. Streets lined with trees can be several degrees cooler in summer than bare ones. This is why more cities should plant trees along every street.",
    },
    {
      type: "explain-it",
      id: "topic-sentences.teach",
      prompt: "Teach it: what makes a good topic sentence, and what should the rest of the paragraph do?",
      modelAnswer:
        "A good topic sentence states one clear, specific point that the paragraph will be about, without announcing it (\"In this paragraph…\"). The rest of the paragraph should support it: explaining the point, giving examples or evidence, and linking back to the question or forward to the next idea. Sentences that don't support it should be cut.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "topic-sentences.exam-tap",
          question: "Tap the first word of the sentence that doesn't belong in this paragraph.",
          text: "Exercise improves mood. It releases chemicals that make us feel happier. [Football] was invented in England. Even a short walk can lift your spirits.",
          explanation: "The paragraph is about exercise and mood; the history of football doesn't support it.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "topic-sentences.exam-sort",
          question: "What job does each sentence do in the paragraph?",
          columns: ["Topic sentence", "Explanation", "Example", "Link"],
          rows: [
            { label: "Homework helps students remember what they learn.", answer: [0] },
            { label: "Going over material again strengthens memory.", answer: [1] },
            { label: "For instance, short weekly quizzes improve test scores.", answer: [2] },
            { label: "So a little homework each week is worthwhile.", answer: [3] },
          ],
          explanation: "Point, then why, then a specific case, then a sentence that ties it together.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "topic-sentences.exam-announce",
          question: "Why is \"In this paragraph I will talk about pollution\" a weak topic sentence?",
          options: [
            { text: "It announces a subject instead of making a point", correct: true, feedback: "Yes. Make the point: \"Pollution is the biggest threat to our city's health.\"" },
            { text: "It's too short", feedback: "Length isn't the problem." },
            { text: "It mentions pollution", feedback: "The subject is fine; it needs a point about it." },
            { text: "It uses I", feedback: "The main issue is that it makes no point." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Topic sentence", meaning: "Usually the first sentence of a paragraph: it states the main point." }],
      points: [
        "Shape: topic sentence → explanation → example/evidence → link.",
        "One clear, specific point per paragraph.",
        "Every sentence should support the topic sentence.",
      ],
      mistakes: ["Don't announce (\"In this paragraph I will…\"): state the point.", "Don't include sentences that wander off topic."],
      examTips: ["Read just your topic sentences in a row: they should outline your whole argument."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "topic-sentences.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where does a topic sentence usually go?",
      "options": [
        {
          "text": "At the end of the essay",
          "feedback": "It belongs to each paragraph, usually first."
        },
        {
          "text": "At the start of the paragraph",
          "correct": true,
          "feedback": "Yes. It tells the reader what the paragraph is about."
        },
        {
          "text": "In the title",
          "feedback": "It's a sentence inside the paragraph."
        },
        {
          "text": "In the middle of the paragraph",
          "feedback": "Usually first, so readers know the point straight away."
        }
      ]
    },
    {
      "id": "topic-sentences.p-announce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the strongest topic sentence for a paragraph arguing for more school trips?",
      "options": [
        {
          "text": "Trips happen.",
          "feedback": "Too vague."
        },
        {
          "text": "School trips bring classroom learning to life.",
          "correct": true,
          "feedback": "Yes. One clear, arguable point."
        },
        {
          "text": "In this paragraph I will write about trips.",
          "feedback": "Announcing isn't a point."
        },
        {
          "text": "Trips are good and bad and sometimes expensive and fun.",
          "feedback": "Unfocused: several ideas at once."
        }
      ]
    },
    {
      "id": "topic-sentences.p-tap-off",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the first word of the sentence that doesn't support the topic sentence.",
      "text": "Walking is great exercise. It strengthens the heart and legs. [My] neighbour has a red car. It costs nothing, too.",
      "explanation": "A neighbour's car has nothing to do with walking as exercise.",
      "form": "tap"
    },
    {
      "id": "topic-sentences.p-sort-jobs",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What job does each sentence do?",
      "columns": [
        "Topic sentence",
        "Explanation",
        "Example",
        "Link"
      ],
      "rows": [
        {
          "label": "Volunteering benefits young people.",
          "answer": [
            0
          ]
        },
        {
          "label": "It builds confidence and skills.",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, helping at a food bank teaches teamwork.",
          "answer": [
            2
          ]
        },
        {
          "label": "Schools should therefore encourage it.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Point → why → specific case → tie back.",
      "form": "table"
    },
    {
      "id": "topic-sentences.p-fix-announce",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite as a proper topic sentence (make the point): \"In this paragraph I will talk about why sleep is important.\"",
      "fields": [
        {
          "answers": [
            "Sleep is important.",
            "Sleep is essential for our health.",
            "Sleep is important for our health.",
            "Sleep is vital for good health.",
            "Sleep is important for learning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "State the point itself, e.g. \"Sleep is essential for our health.\"",
      "form": "fix"
    },
    {
      "id": "topic-sentences.p-short-shape",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe the shape of a strong paragraph in an argument. [2]",
      "modelAnswer": "It starts with a topic sentence stating one clear point.\nIt then explains the point, gives an example or evidence, and links back to the argument.",
      "form": "short"
    },
    {
      "id": "topic-sentences.p-write-para",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write one paragraph (4 sentences) arguing that students should learn to cook. Start with a clear topic sentence. [3]",
      "modelAnswer": "Begins with a clear topic sentence stating one point.\nExplains the point and gives an example.\nEvery sentence supports the topic sentence.",
      "form": "writing"
    },
    {
      "id": "topic-sentences.p-st-pets",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the paragraph.\n\"Pets can improve people's health. Stroking a dog can lower stress. My cousin's cat is called Tiger. Dog owners also walk more, which keeps them fit.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "topic-sentences.p-st-pets-1",
          "question": "Tap the first word of the sentence that doesn't belong.",
          "text": "Pets can improve people's health. Stroking a dog can lower stress. [My] cousin's cat is called Tiger. Dog owners also walk more, which keeps them fit.",
          "explanation": "The cat's name doesn't support the point about health.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "topic-sentences.p-st-pets-2",
          "question": "Which is the topic sentence?",
          "options": [
            {
              "text": "Pets can improve people's health.",
              "correct": true,
              "feedback": "Yes. It states the main point."
            },
            {
              "text": "My cousin's cat is called Tiger.",
              "feedback": "Off-topic."
            },
            {
              "text": "Dog owners also walk more…",
              "feedback": "Another support."
            },
            {
              "text": "Stroking a dog can lower stress.",
              "feedback": "That's supporting evidence."
            }
          ]
        },
        {
          "kind": "written",
          "id": "topic-sentences.p-st-pets-3",
          "question": "Write a linking sentence to end the paragraph.",
          "modelAnswer": "A sentence that ties the examples back to the point.\nFor example: \"So owning a pet can be good for both body and mind.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
