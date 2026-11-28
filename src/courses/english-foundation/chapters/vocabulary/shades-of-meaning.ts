import type { Topic } from "../../schema";

export const shadesOfMeaning: Topic = {
  id: "shades-of-meaning",
  title: "Shades of meaning",
  summary: "Slim or skinny? Determined or stubborn? How words carry feelings as well as meanings (connotation), how strong a word is, and how writers use both to steer the reader.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Four words for someone with not much body fat: thin, slim, skinny, scrawny."],
      question: {
        kind: "mcq",
        id: "shades-of-meaning.hook",
        question: "Which one would you use as a compliment?",
        options: [
          { text: "slim", correct: true, feedback: "Yes. Slim suggests attractive and healthy. Skinny and scrawny suggest too thin; thin is fairly neutral." },
          { text: "scrawny", feedback: "Scrawny suggests weak and underfed: an insult, not a compliment." },
          { text: "skinny", feedback: "Skinny usually suggests too thin, so it's risky as a compliment." },
          { text: "thin", feedback: "Thin is mostly neutral: it describes without praising." },
        ],
      },
      after: ["Same basic meaning, very different feelings. That feeling is part of what a word means."],
    },
    {
      type: "name-it",
      term: "Connotation",
      statement: "A word's denotation is its basic meaning; its connotation is the feeling or idea it suggests. Words with similar denotations can have positive, neutral or negative connotations (slim, thin, scrawny).",
    },
    {
      type: "chat",
      messages: [
        "More sets: **confident** (positive) / **arrogant** (negative). **Curious** / **nosy**. **Thrifty** / **stingy**. **Relaxed** / **lazy**. **Home** feels warmer than **house**.",
        "Words also differ in **strength**: annoyed → angry → furious; warm → hot → scorching; like → love → adore. Picking the right strength makes writing precise.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "shades-of-meaning.scale",
        question: "Which list goes from weakest to strongest?",
        options: [
          { text: "annoyed, angry, furious", correct: true, feedback: "Yes. Furious is anger at its strongest." },
          { text: "furious, angry, annoyed", feedback: "That's strongest to weakest." },
          { text: "angry, annoyed, furious", feedback: "Annoyed is milder than angry." },
          { text: "annoyed, furious, angry", feedback: "Furious is the strongest, so it goes last." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Writers choose connotations on purpose, to make you feel a certain way without saying so directly.",
        "A news report could say protesters **gathered** (neutral), **crowded** the square (a little negative) or **swarmed** it (very negative, like insects). Same event; the word choice steers your opinion.",
        "In reading tasks, you'll be asked about exactly this: what a word suggests, not just what it means.",
      ],
    },
    {
      type: "trap",
      messages: ["Two reviews of the same footballer: \"He's stubborn on the pitch.\" \"He's determined on the pitch.\""],
      question: {
        kind: "mcq",
        id: "shades-of-meaning.stubborn",
        question: "What's the difference?",
        options: [
          { text: "Both say he won't give up, but stubborn criticises him and determined praises him", correct: true, feedback: "Yes. Same behaviour, opposite judgements. The writer's attitude is in the word choice." },
          { text: "They mean exactly the same", feedback: "The basic meaning is similar, but the feelings are opposite." },
          { text: "Stubborn is more formal", feedback: "It's about attitude, not formality." },
          { text: "Determined means he plays badly", feedback: "Determined is praise: he keeps going." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect of the word choice: \"Tourists swarmed into the tiny village.\"",
      steps: [
        "Basic meaning: many tourists arrived.",
        "Connotation: swarm is used for insects like bees, so it suggests a huge, uncontrolled, unwelcome crowd.",
        "Effect: the reader sees the tourists as a nuisance overwhelming the village, so the writer seems critical of them.",
      ],
      answer: "\"Swarmed\" makes the tourists seem like a mass of insects: overwhelming and unwelcome.",
    },
    {
      type: "explain-it",
      id: "shades-of-meaning.teach",
      prompt: "Teach it: explain the difference between denotation and connotation, using *home* and *house*.",
      modelAnswer:
        "Denotation is a word's basic meaning; connotation is the feeling it suggests. House and home have the same denotation, a building where people live. But home has a warmer connotation: it suggests family, comfort and belonging, while house sounds neutral, just the building.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "shades-of-meaning.exam-sort",
          question: "Does each word have a positive or a negative connotation?",
          columns: ["Positive", "Negative"],
          rows: [
            { label: "confident", answer: [0] },
            { label: "arrogant", answer: [1] },
            { label: "curious", answer: [0] },
            { label: "nosy", answer: [1] },
          ],
          explanation: "Confident and curious praise; arrogant and nosy criticise similar qualities.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "shades-of-meaning.exam-tap",
          question: "Tap the two words that make the writer seem critical of the visitors.",
          text: "Visitors [invaded] the beach every weekend, [dumping] their litter on the sand.",
          explanation: "Invaded suggests an attack; dumping suggests careless, messy behaviour. Neutral versions would be visited and leaving.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shades-of-meaning.exam-crept",
          question: "\"The fog crept through the streets.\" Explain what *crept* suggests about the fog. [2]",
          modelAnswer: "Crept suggests moving slowly and quietly, as if sneaking.\nIt makes the fog seem alive and secretive or threatening, creating an eerie atmosphere.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Denotation", meaning: "A word's basic, dictionary meaning." },
        { term: "Connotation", meaning: "The feelings or ideas a word suggests (home suggests warmth and belonging)." },
      ],
      points: [
        "Similar words can be positive, neutral or negative: slim / thin / scrawny; confident / arrogant.",
        "Words vary in strength: annoyed, angry, furious; warm, hot, scorching.",
        "Writers use connotation to steer the reader's opinion (gathered vs swarmed).",
      ],
      mistakes: ["Don't explain only the dictionary meaning when asked about effect: say what the word suggests."],
      examTips: ["For a word's effect: basic meaning → what it suggests → how it makes the reader feel or see it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shades-of-meaning.p-strongest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word is the strongest?",
      "options": [
        {
          "text": "terrified",
          "correct": true,
          "feedback": "Yes. Uneasy, nervous, scared, terrified: terrified is fear at its most extreme."
        },
        {
          "text": "nervous",
          "feedback": "Nervous is mild fear."
        },
        {
          "text": "uneasy",
          "feedback": "Uneasy is the mildest."
        },
        {
          "text": "scared",
          "feedback": "Scared is stronger than nervous but weaker than terrified."
        }
      ]
    },
    {
      "id": "shades-of-meaning.p-connotation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A writer calls a politician's plan *ambitious*. Another calls the same plan *reckless*. What does this show?",
      "options": [
        {
          "text": "The words mean exactly the same",
          "feedback": "Their basic meanings overlap, but their connotations are opposite."
        },
        {
          "text": "Both writers dislike the plan",
          "feedback": "Ambitious has a positive connotation."
        },
        {
          "text": "The two writers judge the plan differently: one admires it, one criticises it",
          "correct": true,
          "feedback": "Yes. The same plan, but the connotations show each writer's attitude."
        },
        {
          "text": "The plans are different",
          "feedback": "It's the same plan; only the words differ."
        }
      ]
    },
    {
      "id": "shades-of-meaning.p-tap-negative",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with a negative connotation.",
      "text": "The [gang] of teenagers [loitered] outside the shop.",
      "explanation": "Gang suggests a threatening group (group would be neutral); loitered suggests hanging around for no good reason (waited would be neutral).",
      "form": "tap"
    },
    {
      "id": "shades-of-meaning.p-tap-positive",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words that show the writer admires the chef.",
      "text": "The [talented] chef [carefully] arranged each [exquisite] dish while the waiters rushed past.",
      "explanation": "Talented, carefully and exquisite all praise the chef's work. Rushed describes the waiters, not the chef.",
      "form": "tap"
    },
    {
      "id": "shades-of-meaning.p-sort-connotation",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Positive or negative connotation?",
      "columns": [
        "Positive",
        "Negative"
      ],
      "rows": [
        {
          "label": "thrifty",
          "answer": [
            0
          ]
        },
        {
          "label": "stingy",
          "answer": [
            1
          ]
        },
        {
          "label": "relaxed",
          "answer": [
            0
          ]
        },
        {
          "label": "lazy",
          "answer": [
            1
          ]
        },
        {
          "label": "confident",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Thrifty, relaxed and confident praise; stingy and lazy criticise similar behaviour.",
      "form": "table"
    },
    {
      "id": "shades-of-meaning.p-short-home",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a writer might choose *home* rather than *house*. [2]",
      "modelAnswer": "Both have the same basic meaning: a building where people live.\nHome has a warmer connotation, suggesting family, comfort and belonging, so it makes the reader feel more emotion.",
      "form": "short"
    },
    {
      "id": "shades-of-meaning.p-short-swarmed",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Shoppers swarmed into the store when the doors opened.\" Explain the effect of *swarmed*. [3]",
      "modelAnswer": "Swarmed means many people moved in quickly together.\nIt is usually used for insects such as bees, so it suggests a huge, uncontrolled crowd.\nThis makes the shoppers seem overwhelming or frantic (and the scene chaotic).",
      "form": "short"
    },
    {
      "id": "shades-of-meaning.p-write-two-views",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe the same busy street twice in two short paragraphs: first so the reader likes it, then so the reader dislikes it. Change mainly your word choices. [4]",
      "modelAnswer": "Writes two short descriptions of the same street.\nThe first uses words with positive connotations (e.g. lively, bustling, colourful).\nThe second uses words with negative connotations (e.g. chaotic, crammed, noisy).\nThe events stay the same: the difference comes from word choice.",
      "form": "writing"
    },
    {
      "id": "shades-of-meaning.p-st-review",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the passage.\n\"The new shopping centre is a monstrous concrete box that has swallowed the old market. Crowds of shoppers shuffle past its gloomy windows.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "shades-of-meaning.p-st-review-1",
          "question": "Tap the three words with a negative connotation.",
          "text": "The new shopping centre is a [monstrous] concrete box that has [swallowed] the old market. Crowds of shoppers shuffle past its [gloomy] windows.",
          "explanation": "Monstrous, swallowed and gloomy all make the building seem ugly and threatening.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "shades-of-meaning.p-st-review-2",
          "question": "What is the writer's attitude to the shopping centre?",
          "options": [
            {
              "text": "Excited",
              "feedback": "Nothing suggests excitement."
            },
            {
              "text": "Critical: the writer dislikes it",
              "correct": true,
              "feedback": "Yes. Almost every word choice is negative."
            },
            {
              "text": "Admiring",
              "feedback": "Monstrous and gloomy aren't praise."
            },
            {
              "text": "Neutral",
              "feedback": "Neutral writing would say large building, not monstrous concrete box."
            }
          ]
        },
        {
          "kind": "written",
          "id": "shades-of-meaning.p-st-review-3",
          "question": "Explain the effect of the word *swallowed*.",
          "modelAnswer": "Swallowed suggests the centre has eaten up or destroyed the old market, as if it were a monster.\nIt makes the reader see the centre as greedy and threatening, and feel sad about the market's loss.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
