import type { Topic } from "../../schema";

export const linkingParagraphs: Topic = {
  id: "linking-paragraphs",
  title: "Organising and linking paragraphs",
  summary: "Building coherent paragraphs (a clear topic sentence, development, a link) and connecting them so a text flows: echoing ideas, linking phrases, and a logical order.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Paragraph 1 is about the benefits of exercise. Paragraph 2 begins: \"My cousin has a dog.\""],
      question: {
        kind: "mcq",
        id: "linking-paragraphs.hook",
        question: "What's the problem?",
        options: [
          { text: "There's no link: the reader can't see how the new paragraph connects", correct: true, feedback: "Yes. \"Exercise doesn't have to mean the gym: my cousin gets hers walking her dog\" would connect them." },
          { text: "The paragraph is too short", feedback: "Length isn't the issue; connection is." },
          { text: "Dogs aren't allowed in essays", feedback: "Any example is fine if it's linked." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Inside a paragraph:** a **topic sentence** states the main idea; the next sentences **develop** it (explain, give evidence, examples); a final sentence may **link** forward or back.",
        "**Between paragraphs:** use a linking phrase (*However*, *As a result*, *Another reason*), or **echo** an idea from the last paragraph (*This sense of freedom…*), so the reader follows your thinking.",
      ],
    },
    {
      type: "name-it",
      term: "Cohesion",
      statement: "Cohesion is how well a text holds together. A cohesive text has paragraphs with clear topic sentences, ideas developed in a logical order, and links between paragraphs through connectives, echoed ideas and pronouns that refer back clearly.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "linking-paragraphs.topic-sentence",
        question: "Which is the best topic sentence for a paragraph about the dangers of social media?",
        options: [
          { text: "Social media can also harm young people's sleep and self-esteem.", correct: true, feedback: "Yes. It states the main idea clearly and links (also) to what came before." },
          { text: "I have a phone.", feedback: "That doesn't introduce the main idea." },
          { text: "There are many things.", feedback: "Too vague." },
          { text: "In conclusion, social media is bad.", feedback: "That's a conclusion, not a topic sentence." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Order paragraphs logically:** most important point first or last; time order; or for and against. Each paragraph should do one job.",
        "**Echoing:** end one paragraph on an idea and pick it up in the next. *…the river was rising.* / *That rising water would soon reach the village.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student starts every paragraph with \"Also,\"."],
      question: {
        kind: "mcq",
        id: "linking-paragraphs.also",
        question: "Why is that weak?",
        options: [
          { text: "It only ever adds: it can't show contrast, cause or sequence, and it gets repetitive", correct: true, feedback: "Yes. Choose a link that shows the real relationship: however, as a result, in contrast." },
          { text: "Also is banned", feedback: "It's fine sometimes, just not every time." },
          { text: "Paragraphs shouldn't be linked", feedback: "They should." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a linking first sentence for paragraph 2. Paragraph 1 ended: \"…so school uniforms save families money.\" Paragraph 2 is about uniforms limiting self-expression.",
      steps: [
        "The relationship is a contrast: one benefit, then a drawback.",
        "Echo paragraph 1's idea (saving money) and turn it.",
        "State the new main idea.",
      ],
      answer: "However, saving money comes at a cost: uniforms can stop students from expressing who they are.",
    },
    {
      type: "explain-it",
      id: "linking-paragraphs.teach",
      prompt: "Teach it: how do you make paragraphs link together smoothly?",
      modelAnswer:
        "Start each paragraph with a topic sentence that states its main idea, and order the paragraphs logically. Link them with connectives that show the real relationship, such as however for contrast or as a result for cause. You can also echo an idea or word from the end of the previous paragraph at the start of the next, so the reader can follow the thread.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "linking-paragraphs.exam-sort",
          question: "Which relationship does each paragraph opening show?",
          columns: ["Contrast", "Cause/effect", "Addition", "Time"],
          rows: [
            { label: "As a result, the factory closed.", answer: [1] },
            { label: "On the other hand, some people disagree.", answer: [0] },
            { label: "A few hours later, the rescue team arrived.", answer: [3] },
            { label: "Furthermore, the scheme is cheap.", answer: [2] },
          ],
          explanation: "Choose links that show how the ideas relate.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "linking-paragraphs.exam-tap",
          question: "Tap the phrase that echoes the previous paragraph's idea.",
          text: "[This sense of freedom] was exactly what the town had lost.",
          explanation: "This sense of freedom refers back to an idea just described.",
        },
        {
          format: "writing",
          kind: "written",
          id: "linking-paragraphs.exam-write",
          question: "Write a paragraph (4–5 sentences) about one benefit of learning a language. Begin with a topic sentence and end with a sentence that links to a next paragraph about a second benefit. [4]",
          modelAnswer: "Opens with a clear topic sentence stating the benefit.\nDevelops the idea with explanation or an example.\nStays focused on one main idea.\nEnds with a sentence that links forward to another benefit.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Topic sentence", meaning: "The sentence that states a paragraph's main idea." },
        { term: "Cohesion", meaning: "How well a text's sentences and paragraphs hold together." },
      ],
      points: [
        "Paragraph: topic sentence → development → link.",
        "Link paragraphs with connectives that show the relationship, or by echoing an idea.",
        "One job per paragraph, in a logical order.",
      ],
      mistakes: ["Don't start every paragraph with Also or Firstly/Secondly/Thirdly."],
      examTips: ["Cohesion is part of how writing is marked at IGCSE: links matter."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "linking-paragraphs.p-topic-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a topic sentence do?",
      "options": [
        {
          "text": "Lists the sources",
          "feedback": "No."
        },
        {
          "text": "Gives a quotation",
          "feedback": "No."
        },
        {
          "text": "Ends the whole text",
          "feedback": "That's a conclusion."
        },
        {
          "text": "States the main idea of a paragraph",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-echo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Paragraph 1 ends: \"…and the forest fell silent.\" Which opening for paragraph 2 echoes it best?",
      "options": [
        {
          "text": "Secondly, birds are interesting.",
          "feedback": "No link."
        },
        {
          "text": "In conclusion, it was quiet.",
          "feedback": "It's not a conclusion."
        },
        {
          "text": "That silence did not last long.",
          "correct": true,
          "feedback": "Yes. It picks up the last idea and moves on."
        },
        {
          "text": "Forests are found worldwide.",
          "feedback": "No link to the silence."
        }
      ]
    },
    {
      "id": "linking-paragraphs.p-tap-link",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that links back to the previous paragraph.",
      "text": "[This problem] could be solved with better buses.",
      "explanation": "This problem refers back to an idea already described.",
      "form": "tap"
    },
    {
      "id": "linking-paragraphs.p-sort-cohesion",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Does each feature help cohesion?",
      "columns": [
        "Helps",
        "Doesn't help"
      ],
      "rows": [
        {
          "label": "A topic sentence at the start of each paragraph",
          "answer": [
            0
          ]
        },
        {
          "label": "Starting every paragraph with \"Also\"",
          "answer": [
            1
          ]
        },
        {
          "label": "Echoing an idea from the previous paragraph",
          "answer": [
            0
          ]
        },
        {
          "label": "Changing topic mid-paragraph",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Cohesion comes from clear, linked paragraphs.",
      "form": "table"
    },
    {
      "id": "linking-paragraphs.p-short-cohesion",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to link paragraphs so a text flows. [2]",
      "modelAnswer": "Use a connective that shows the relationship, e.g. however or as a result.\nEcho an idea or word from the end of the previous paragraph.",
      "form": "short"
    },
    {
      "id": "linking-paragraphs.p-write-paragraph",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a paragraph (3–4 sentences) with a clear topic sentence about why sleep matters. [3]",
      "modelAnswer": "Opens with a clear topic sentence.\nDevelops it with an explanation or example.\nStays focused on one main idea.",
      "form": "writing"
    },
    {
      "id": "linking-paragraphs.p-write-link",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the last sentence of one paragraph and the first two sentences of the next for an article on whether pets are good for young people. Show a clear link and a change of direction. [5]",
      "modelAnswer": "The closing sentence rounds off the first paragraph's point.\nThe new paragraph opens with a clear link (connective or echoed idea).\nThe link shows a change of direction (e.g. from benefits to drawbacks).\nThe second sentence develops the new point.\nThe writing is fluent and accurately punctuated.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
