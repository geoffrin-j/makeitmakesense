import type { Topic } from "../../schema";

export const relatedTexts: Topic = {
  id: "related-texts",
  title: "Themes across related texts",
  summary: "Comparing how several related texts (stories on one theme, texts from one period, or a text and its adaptation) treat ideas: building a comparative argument rather than a list, and evaluating which treatment is more effective.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Three short stories about migration: one is hopeful, one is bitter, and one is told by a child who doesn't understand why the family is moving."],
      question: {
        kind: "mcq",
        id: "related-texts.hook",
        question: "What's the most interesting way to compare them?",
        options: [
          { text: "Build an argument about how different perspectives reveal different sides of migration", correct: true, feedback: "Yes. A comparative argument says something about all three together." },
          { text: "Summarise each story in turn", feedback: "That's three summaries, not a comparison." },
          { text: "Only compare their lengths", feedback: "Surface features miss the point." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**From list to argument:** a list says *Story A is hopeful. Story B is bitter.* An argument says *Together, the stories suggest migration is experienced differently depending on age and choice: hope for those who chose to leave, bitterness for those forced, and confusion for children.*",
        "**Compare methods too:** narrative perspective, structure, symbolism and tone each shape how the theme lands.",
      ],
    },
    {
      type: "name-it",
      term: "Comparative argument",
      statement: "A comparative argument makes a claim about how several related texts treat a theme, supported by similarities and differences in their ideas and methods, with integrated evidence. It can end with an evaluation: which treatment is more powerful, and why.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "related-texts.thesis",
        question: "Which is the best opening thesis for comparing two war poems?",
        options: [
          { text: "Both poems reject the idea that war is glorious, but one does so through anger and the other through quiet grief.", correct: true, feedback: "Yes. A clear claim about similarity and difference." },
          { text: "These are two poems about war.", feedback: "No argument." },
          { text: "I liked the first poem more.", feedback: "Preference without a claim." },
          { text: "Poem 1 has four stanzas.", feedback: "Surface feature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Adaptations:** comparing a novel with its film or a myth with a modern retelling reveals what each version emphasises, cuts or changes, and why.",
        "**Evaluate:** *The child's perspective is arguably the most powerful, because the reader understands the danger the narrator cannot see.*",
      ],
    },
    {
      type: "trap",
      messages: ["A comparison of three stories ends: \"In conclusion, all three stories are good.\""],
      question: {
        kind: "mcq",
        id: "related-texts.ending",
        question: "How could the conclusion be stronger?",
        options: [
          { text: "Draw the comparison together into a final insight or evaluation", correct: true, feedback: "Yes. End with what the comparison reveals." },
          { text: "Summarise each story again", feedback: "That repeats." },
          { text: "Add a new story", feedback: "No new material at the end." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a comparative argument sentence about two stories on loneliness: one set in a busy city, one on an isolated farm.",
      steps: [
        "Similarity: both explore loneliness.",
        "Difference and method: setting is used in opposite ways.",
        "Insight: loneliness depends on connection, not on how many people are around.",
      ],
      answer: "Both stories explore loneliness, but they use setting in opposite ways: the crowded city isolates its narrator among strangers, while the empty farm is where the second narrator finds connection with a neighbour, suggesting that loneliness depends on connection rather than on how many people surround us.",
    },
    {
      type: "explain-it",
      id: "related-texts.teach",
      prompt: "Teach it: how do you turn a comparison of several texts into an argument?",
      modelAnswer:
        "Start with a thesis that makes a claim about how the texts treat the theme together, including both similarities and differences. Organise paragraphs by points of comparison, using evidence from each text and comparing methods such as perspective, setting and structure as well as ideas. End by drawing the comparison into an insight or evaluation, rather than listing what each text says.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "related-texts.exam-sort",
          question: "List or argument?",
          columns: ["List", "Argument"],
          rows: [
            { label: "Text A is sad. Text B is happy.", answer: [0] },
            { label: "Both texts suggest courage grows from fear, though B shows it in a quieter way.", answer: [1] },
            { label: "Text C is set in Mumbai.", answer: [0] },
          ],
          explanation: "An argument makes a claim across texts.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "related-texts.exam-tap",
          question: "Tap the phrase that evaluates the texts.",
          text: "Of the three, [the child's perspective is arguably the most powerful].",
          explanation: "It judges which treatment is most effective.",
        },
        {
          format: "writing",
          kind: "written",
          id: "related-texts.exam-write",
          question: "Write a thesis and one comparative paragraph (5 sentences in total) about how two stories or films you know treat the theme of family. [5]",
          modelAnswer: "Opens with a clear thesis making a claim about both texts.\nIdentifies a similarity in how the theme is treated.\nIdentifies a difference, including a difference in method.\nRefers to specific details from both texts.\nThe paragraph builds an argument rather than a list."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Thesis", meaning: "A clear claim that an essay argues." }],
      points: [
        "Argument, not list: a claim about the texts together.",
        "Compare ideas and methods (perspective, setting, structure, tone).",
        "Adaptations: what's emphasised, cut or changed, and why.",
        "End with an insight or evaluation.",
      ],
      mistakes: ["Don't summarise texts in turn.", "Don't end with \"they are all good\"."],
      examTips: ["A clear thesis at the start makes a comparison essay feel controlled."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "related-texts.p-thesis",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a thesis in a comparison essay?",
      "options": [
        {
          "text": "A clear claim the essay argues",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The title",
          "feedback": "No."
        },
        {
          "text": "A list of quotations",
          "feedback": "No."
        },
        {
          "text": "A summary of one text",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "related-texts.p-argument",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the strongest comparative argument?",
      "options": [
        {
          "text": "\"Both stories are long.\"",
          "feedback": "Surface."
        },
        {
          "text": "\"Story A is about home.\"",
          "feedback": "One text."
        },
        {
          "text": "\"I liked Story B.\"",
          "feedback": "Preference."
        },
        {
          "text": "\"Both stories reject the idea that home is a place; one finds it in people, the other in memory.\"",
          "correct": true,
          "feedback": "Yes. A claim across both texts."
        }
      ]
    },
    {
      "id": "related-texts.p-sort-list",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "List or argument?",
      "columns": [
        "List",
        "Argument"
      ],
      "rows": [
        {
          "label": "Story A is sad. Story B is happy.",
          "answer": [
            0
          ]
        },
        {
          "label": "Both stories suggest courage grows from fear, though B shows it more quietly.",
          "answer": [
            1
          ]
        },
        {
          "label": "Story C is set in Lagos.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "An argument makes a claim.",
      "form": "table"
    },
    {
      "id": "related-texts.p-fix-whereas",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Combine with *whereas*: \"Poem A sees the city as exciting. Poem B sees it as lonely.\"",
      "fields": [
        {
          "answers": [
            "Poem A sees the city as exciting, whereas Poem B sees it as lonely."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whereas shows contrast.",
      "form": "fix"
    },
    {
      "id": "related-texts.p-short-compare",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a comparative argument sentence about two stories on loneliness: one in a crowded city, one on an empty farm. [3]",
      "modelAnswer": "Identifies the shared theme of loneliness.\nContrasts how each setting is used.\nMakes a claim about what the comparison reveals (e.g. loneliness depends on connection, not numbers).",
      "form": "short"
    },
    {
      "id": "related-texts.p-st-poems",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the summaries.\nPoem A: war as glorious; soldiers march with flags.\nPoem B: war as horror; a soldier writes to his mother from a trench.",
      "parts": [
        {
          "kind": "grid",
          "id": "related-texts.p-st-poems-1",
          "question": "Similarity or difference?",
          "columns": [
            "Similarity",
            "Difference"
          ],
          "rows": [
            {
              "label": "Both are about war",
              "answer": [
                0
              ]
            },
            {
              "label": "Glory vs horror",
              "answer": [
                1
              ]
            },
            {
              "label": "Public scene vs private letter",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Compare.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "related-texts.p-st-poems-2",
          "question": "Which is the best thesis?",
          "options": [
            {
              "text": "\"Both poems depict war, but A celebrates its public glory while B exposes its private suffering.\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"Poem A has flags.\"",
              "feedback": "Detail."
            },
            {
              "text": "\"Poem B is better.\"",
              "feedback": "Preference."
            },
            {
              "text": "\"Both are about war.\"",
              "feedback": "Too thin."
            }
          ]
        },
        {
          "kind": "written",
          "id": "related-texts.p-st-poems-3",
          "question": "Explain how the difference in form (public scene vs letter) shapes each poem's message. [1]",
          "modelAnswer": "The public parade presents war as a shared spectacle, while the private letter reveals personal fear, making the horror more intimate.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
