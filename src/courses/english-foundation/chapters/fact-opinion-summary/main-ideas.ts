import type { Topic } from "../../schema";

export const mainIdeas: Topic = {
  id: "main-ideas",
  title: "Main ideas",
  summary: "Finding what a paragraph or text is mainly about, separating key points from examples and details, and spotting the topic sentence that often gives it away.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"Bees are vital to farming. They pollinate about a third of the crops we eat, from apples to almonds. Without them, many fruits and nuts would become rare and expensive.\""],
      question: {
        kind: "mcq",
        id: "main-ideas.hook",
        question: "What is the main idea?",
        options: [
          { text: "Bees are essential for growing much of our food", correct: true, feedback: "Yes. Everything else (apples, almonds, prices) supports that idea." },
          { text: "Bees pollinate apples", feedback: "That's one example, not the main idea." },
          { text: "Almonds are expensive", feedback: "That's a detail about a consequence." },
          { text: "Farming is difficult", feedback: "The paragraph is specifically about bees' role." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Main idea",
      statement: "The main idea is the central point of a paragraph or text. Supporting details (examples, facts, descriptions) explain or prove it.",
    },
    {
      type: "chat",
      messages: [
        "The main idea is often in the **topic sentence**, usually first (Lesson 4.1). Check it by asking: do the other sentences support this?",
        "**Key points vs details:** \"Bees pollinate a third of our crops\" is a key point. \"From apples to almonds\" is an example: useful, but not a separate point.",
        "To find a whole text's main idea, find each paragraph's main idea, then ask what links them.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "main-ideas.detail",
        question: "\"Many teenagers don't get enough sleep. Phones keep them up late, and early school starts cut their mornings short. As a result, they struggle to concentrate.\" Which is a supporting detail, not the main idea?",
        options: [
          { text: "Phones keep them up late.", correct: true, feedback: "Yes. It's one reason that supports the main idea about lack of sleep." },
          { text: "Many teenagers don't get enough sleep.", feedback: "That's the main idea." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student is asked for the main idea of an article about a city's new cycle lanes and writes: \"The lanes are painted green.\""],
      question: {
        kind: "mcq",
        id: "main-ideas.too-small",
        question: "What's the problem?",
        options: [
          { text: "It's a small detail, not the central point", correct: true, feedback: "Yes. The main idea might be \"The new cycle lanes have made the city safer for cyclists\": the point the details support." },
          { text: "It's an opinion", feedback: "It's a fact, but just a detail." },
          { text: "Nothing: it's from the article", feedback: "Being in the article isn't enough: it must be the central point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the main idea: \"Our school garden has transformed lunchtimes. Students grow tomatoes and beans, which the canteen now cooks. Quiet students have made new friends while weeding, and litter has almost disappeared from the playground.\"",
      steps: [
        "Topic sentence: \"Our school garden has transformed lunchtimes.\"",
        "Check the others support it: food for the canteen, new friendships, less litter: all improvements.",
        "Sum up in your own words: the garden has improved school life in several ways.",
      ],
      answer: "The school garden has improved lunchtimes in several ways.",
    },
    {
      type: "explain-it",
      id: "main-ideas.teach",
      prompt: "Teach it: how do you tell a main idea from a supporting detail?",
      modelAnswer:
        "The main idea is the central point the paragraph is about, often in the first sentence, and the other sentences all support it. A supporting detail is a fact, example or description that explains or proves the main idea, such as one reason or one example. Test it by asking whether the other sentences are about it: if they are, it's the main idea.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "main-ideas.exam-tap",
          question: "Tap the first word of the sentence that states the main idea.",
          text: "Mangroves line tropical coasts. [They] protect shorelines in many ways. Their roots hold sand in place. They also soften the force of storm waves.",
          explanation: "\"They protect shorelines in many ways\" is the point the next two sentences support.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "main-ideas.exam-sort",
          question: "Main idea or supporting detail?",
          columns: ["Main idea", "Supporting detail"],
          rows: [
            { label: "Volunteering helps young people grow.", answer: [0] },
            { label: "For example, helping at an animal shelter teaches responsibility.", answer: [1] },
            { label: "It also builds confidence in talking to strangers.", answer: [1] },
          ],
          explanation: "The first sentence is the point; the others support it.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "main-ideas.exam-write",
          question: "\"Cities are getting hotter. Concrete and roads soak up heat during the day and release it at night. Fewer trees mean less shade.\" State the main idea and one supporting detail. [2]",
          modelAnswer: "Main idea: cities are getting hotter.\nOne supporting detail, e.g. concrete and roads store and release heat, or fewer trees mean less shade.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Main idea", meaning: "The central point of a paragraph or text." },
        { term: "Supporting detail", meaning: "A fact, example or description that explains or proves the main idea." },
      ],
      points: [
        "Look for the topic sentence; check the others support it.",
        "Examples (\"such as\", \"for example\") are details, not separate main points.",
        "Whole text: find each paragraph's main idea, then what links them.",
      ],
      mistakes: ["Don't give a small detail as the main idea."],
      examTips: ["Finding main ideas quickly is the key skill for summary questions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "main-ideas.p-main",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the main idea of a paragraph often found?",
      "options": [
        {
          "text": "In the title of the book",
          "feedback": "Each paragraph has its own."
        },
        {
          "text": "In an example",
          "feedback": "Examples support it."
        },
        {
          "text": "In the last word",
          "feedback": "Not usually."
        },
        {
          "text": "In the topic sentence, often the first",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "main-ideas.p-detail",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Many cities are planting rooftop gardens. They cool buildings, provide food and give bees a home.\" Which is the main idea?",
      "options": [
        {
          "text": "Bees need homes",
          "feedback": "A supporting detail."
        },
        {
          "text": "Gardens provide food",
          "feedback": "A detail."
        },
        {
          "text": "Cities are planting rooftop gardens, which bring several benefits",
          "correct": true,
          "feedback": "Yes. The other details support it."
        },
        {
          "text": "Buildings get hot",
          "feedback": "Background."
        }
      ]
    },
    {
      "id": "main-ideas.p-tap-topic",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the first word of the sentence that states the main idea.",
      "text": "[Plastic] pollution is harming the oceans. Turtles swallow bags. Fish eat tiny fragments.",
      "explanation": "The first sentence is the main idea; the others are examples.",
      "form": "tap"
    },
    {
      "id": "main-ideas.p-sort-main",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Main idea or supporting detail?",
      "columns": [
        "Main idea",
        "Detail"
      ],
      "rows": [
        {
          "label": "Reading for pleasure has many benefits.",
          "answer": [
            0
          ]
        },
        {
          "label": "It widens vocabulary.",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, readers meet new words in context.",
          "answer": [
            1
          ]
        },
        {
          "label": "It also reduces stress.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "One main idea, several supports.",
      "form": "table"
    },
    {
      "id": "main-ideas.p-fix-topic",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"Exercise improves mood. It releases chemicals that make us happier.\" Type the one word naming what exercise improves.",
      "fields": [
        {
          "answers": [
            "mood"
          ],
          "format": "text"
        }
      ],
      "explanation": "The main idea: exercise improves mood.",
      "form": "fix"
    },
    {
      "id": "main-ideas.p-short-main",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Many teenagers now volunteer. Some help at animal shelters; others tutor younger children. Volunteering builds skills and confidence.\" State the main idea, one detail, and how you can tell which is which. [3]",
      "modelAnswer": "Main idea: many teenagers volunteer, and it benefits them.\nOne detail, e.g. some help at animal shelters (or tutor children).\nThe details are specific examples that support the general main idea.",
      "form": "short"
    },
    {
      "id": "main-ideas.p-st-forest",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the paragraph.\n\"Forests are vital to life on Earth. They produce oxygen, store carbon and provide homes for countless species. Many medicines also come from forest plants.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "main-ideas.p-st-forest-1",
          "question": "Tap the first word of the main idea sentence.",
          "text": "[Forests] are vital to life on Earth. They produce oxygen, store carbon and provide homes for countless species.",
          "explanation": "The first sentence is the main idea.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "main-ideas.p-st-forest-2",
          "question": "Which is a supporting detail?",
          "options": [
            {
              "text": "Many medicines come from forest plants.",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Earth is a planet.",
              "feedback": "Not in the text."
            },
            {
              "text": "Forests are vital.",
              "feedback": "Main idea."
            },
            {
              "text": "Forests are vital to life on Earth.",
              "feedback": "That's the main idea."
            }
          ]
        },
        {
          "kind": "written",
          "id": "main-ideas.p-st-forest-3",
          "question": "Summarise the paragraph in one sentence of your own words.",
          "modelAnswer": "States that forests are essential to life on Earth.\nMentions some reasons (oxygen, carbon, habitats, medicines) in own words.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
