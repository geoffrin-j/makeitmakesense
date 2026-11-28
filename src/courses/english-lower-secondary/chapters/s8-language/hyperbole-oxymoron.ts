import type { Topic } from "../../schema";

export const hyperboleOxymoron: Topic = {
  id: "hyperbole-oxymoron",
  title: "Interpreting techniques: hyperbole, oxymoron and more",
  summary: "Recognising and interpreting less obvious techniques: hyperbole, understatement, oxymoron, juxtaposition, irony, euphemism and symbolism, and explaining why a writer uses them.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["\"I've told you a million times!\"\n\"The silence was deafening.\""],
      question: {
        kind: "mcq",
        id: "hyperbole-oxymoron.hook",
        question: "What do these two lines have in common?",
        options: [
          { text: "Neither is literally true, but both express a feeling more powerfully", correct: true, feedback: "Yes. The first exaggerates (hyperbole); the second joins opposites (oxymoron)." },
          { text: "They are both similes", feedback: "There's no like or as." },
          { text: "They are mistakes", feedback: "They're deliberate techniques." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Hyperbole:** deliberate exaggeration (*a million times*, *the bag weighed a ton*) to show strong feeling or for humour. **Understatement:** the opposite: making something seem smaller than it is (*It's a bit damp* in a flood), often for humour or irony.",
        "**Oxymoron:** two contradictory words side by side (*deafening silence*, *bittersweet*, *cruel kindness*). It captures a complicated or mixed feeling. **Juxtaposition:** two contrasting things placed close together for effect (*a gold car parked outside a shack*).",
      ],
    },
    {
      type: "name-it",
      term: "Figurative techniques",
      statement: "Hyperbole exaggerates; understatement minimises; an oxymoron joins two opposite words; juxtaposition places contrasting ideas side by side; irony says the opposite of what is meant or shows a gap between expectation and reality; a euphemism is a softer way of saying something unpleasant.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "hyperbole-oxymoron.which",
        question: "\"It was a bittersweet farewell.\" What is the effect of the oxymoron?",
        options: [
          { text: "It shows mixed feelings: sadness at leaving, but happiness too", correct: true, feedback: "Yes. Oxymorons capture feelings that are more than one thing at once." },
          { text: "It shows the food tasted strange", feedback: "It's figurative." },
          { text: "It exaggerates", feedback: "That's hyperbole." },
          { text: "It has no effect", feedback: "It expresses a complex feeling." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Irony:** *verbal* irony says the opposite of what's meant (*Lovely weather!* in a storm); *situational* irony is when the outcome is the opposite of what's expected (a fire station burns down).",
        "**Euphemism:** softens something unpleasant: *passed away* (died), *let go* (sacked). Writers use it for politeness, or to hide the truth.",
        "**Interpret, don't just label:** ask *why* this technique here? What does it reveal about the speaker, the situation or the writer's attitude?",
      ],
    },
    {
      type: "trap",
      messages: ["A news report says a company \"let 400 workers go\". A student calls it a neutral phrase."],
      question: {
        kind: "mcq",
        id: "hyperbole-oxymoron.euphemism",
        question: "What have they missed?",
        options: [
          { text: "It's a euphemism that softens \"sacked 400 people\", which can make the company sound kinder", correct: true, feedback: "Yes. Euphemisms can hide how harsh something is." },
          { text: "Nothing: it's neutral", feedback: "The phrase makes a harsh event sound gentle." },
          { text: "It's hyperbole", feedback: "It does the opposite: it softens." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Interpret: \"The billionaire's yacht glittered in the harbour; on the shore, children searched the rubbish for food.\"",
      steps: [
        "Technique: juxtaposition of extreme wealth and poverty.",
        "Effect: placing them side by side makes the gap shocking.",
        "Writer's attitude: it suggests criticism of inequality.",
      ],
      answer: "The writer juxtaposes the glittering yacht with children searching rubbish for food, so the contrast between wealth and poverty is shocking. It suggests the writer is critical of inequality.",
    },
    {
      type: "explain-it",
      id: "hyperbole-oxymoron.teach",
      prompt: "Teach it: explain the difference between hyperbole, oxymoron and juxtaposition, with an example of each.",
      modelAnswer:
        "Hyperbole is deliberate exaggeration, such as 'I've told you a million times', used to show strong feeling. An oxymoron puts two opposite words together, such as 'deafening silence', to capture a complex or contradictory idea. Juxtaposition places two contrasting things close together, such as a palace beside a slum, so the contrast stands out.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "hyperbole-oxymoron.exam-sort",
          question: "Which technique?",
          columns: ["Hyperbole", "Oxymoron", "Euphemism", "Understatement"],
          rows: [
            { label: "\"My homework took forever.\"", answer: [0] },
            { label: "\"an open secret\"", answer: [1] },
            { label: "\"He passed away last spring.\"", answer: [2] },
            { label: "\"The hurricane caused a little inconvenience.\"", answer: [3] },
          ],
          explanation: "Exaggerate, contradict, soften, minimise.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "hyperbole-oxymoron.exam-tap",
          question: "Tap the oxymoron.",
          text: "After the argument there was an [awful calm] in the kitchen.",
          explanation: "Awful and calm pull in opposite directions.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hyperbole-oxymoron.exam-short",
          question: "\"Oh, brilliant,\" Sam said, looking at his flat tyre. Name the technique and explain what it shows. [2]",
          modelAnswer: "Verbal irony (sarcasm): he says the opposite of what he means.\nIt shows his frustration and annoyance at the flat tyre.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hyperbole", meaning: "Deliberate exaggeration." },
        { term: "Oxymoron", meaning: "Two contradictory words together (deafening silence)." },
        { term: "Juxtaposition", meaning: "Contrasting things placed side by side." },
        { term: "Euphemism", meaning: "A softer way of saying something unpleasant." },
        { term: "Irony", meaning: "Saying the opposite of what's meant, or an outcome opposite to what's expected." },
      ],
      points: [
        "Understatement minimises, often for humour or irony.",
        "Ask why the writer uses the technique here.",
        "Euphemisms can be polite, or can hide the truth.",
      ],
      mistakes: ["Don't confuse oxymoron (two words) with juxtaposition (two ideas or images)."],
      examTips: ["Interpreting irony and euphemism shows sophisticated reading."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hyperbole-oxymoron.p-hyperbole",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I've got a million things to do.\" Which technique is this?",
      "options": [
        {
          "text": "Euphemism",
          "feedback": "Nothing is softened."
        },
        {
          "text": "Simile",
          "feedback": "No comparison."
        },
        {
          "text": "Hyperbole",
          "correct": true,
          "feedback": "Yes. Deliberate exaggeration."
        },
        {
          "text": "Oxymoron",
          "feedback": "No contradiction."
        }
      ]
    },
    {
      "id": "hyperbole-oxymoron.p-oxymoron",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is an oxymoron?",
      "options": [
        {
          "text": "as quiet as a mouse",
          "feedback": "A simile."
        },
        {
          "text": "a deafening silence",
          "correct": true,
          "feedback": "Yes. Opposite ideas side by side."
        },
        {
          "text": "the silence fell",
          "feedback": "Personification."
        },
        {
          "text": "a very loud noise",
          "feedback": "No contradiction."
        }
      ]
    },
    {
      "id": "hyperbole-oxymoron.p-irony",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A fire station burns down. What kind of irony is this?",
      "options": [
        {
          "text": "Situational irony",
          "correct": true,
          "feedback": "Yes. The outcome is the opposite of what you'd expect."
        },
        {
          "text": "Verbal irony",
          "feedback": "Nobody is saying the opposite of what they mean."
        },
        {
          "text": "Hyperbole",
          "feedback": "No exaggeration."
        },
        {
          "text": "Dramatic irony",
          "feedback": "That's when the audience knows more than a character."
        }
      ]
    },
    {
      "id": "hyperbole-oxymoron.p-tap-euphemism",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the euphemism.",
      "text": "Sadly, our old cat [passed away] last winter.",
      "explanation": "Passed away softens died.",
      "form": "tap"
    },
    {
      "id": "hyperbole-oxymoron.p-sort-tech",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which technique?",
      "columns": [
        "Hyperbole",
        "Oxymoron",
        "Euphemism"
      ],
      "rows": [
        {
          "label": "bitter sweet",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm so hungry I could eat a horse.",
          "answer": [
            0
          ]
        },
        {
          "label": "He was let go from his job.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Exaggerate, contradict, soften.",
      "form": "table"
    },
    {
      "id": "hyperbole-oxymoron.p-fix-plain",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite the euphemism plainly: \"The company let 200 workers go.\"",
      "fields": [
        {
          "answers": [
            "The company sacked 200 workers.",
            "The company fired 200 workers.",
            "The company dismissed 200 workers.",
            "The company made 200 workers redundant.",
            "The company sacked two hundred workers.",
            "The company fired two hundred workers."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain words show how harsh the event was.",
      "form": "fix"
    },
    {
      "id": "hyperbole-oxymoron.p-short-oxy",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"It was a cruel kindness to tell her the truth.\" Explain the effect of the oxymoron. [2]",
      "modelAnswer": "Cruel and kindness are opposites placed together.\nIt shows that telling the truth hurt her but was done for her good: a complicated, mixed act.",
      "form": "short"
    },
    {
      "id": "hyperbole-oxymoron.p-write-irony",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write 3–4 sentences of a story that use verbal irony and one hyperbole. [4]",
      "modelAnswer": "Uses verbal irony (saying the opposite of what's meant).\nUses a hyperbole (deliberate exaggeration) for effect.\nThe techniques fit the context and character.\nThe sentences are accurate and engaging.",
      "form": "writing"
    },
    {
      "id": "hyperbole-oxymoron.p-st-extract",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the extract.\n\"The queue was a mile long. We waited forever. When the doors opened, there was organised chaos.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "hyperbole-oxymoron.p-st-extract-1",
          "question": "Which technique?",
          "columns": [
            "Hyperbole",
            "Oxymoron"
          ],
          "rows": [
            {
              "label": "a mile long",
              "answer": [
                0
              ]
            },
            {
              "label": "waited forever",
              "answer": [
                0
              ]
            },
            {
              "label": "organised chaos",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Exaggeration and contradiction.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "hyperbole-oxymoron.p-st-extract-2",
          "question": "What does the hyperbole show?",
          "options": [
            {
              "text": "Nothing",
              "feedback": "It shows feeling."
            },
            {
              "text": "The exact length of the queue",
              "feedback": "It's not literal."
            },
            {
              "text": "How frustrated and impatient the writer felt",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "That the writer enjoyed waiting",
              "feedback": "The opposite."
            }
          ]
        },
        {
          "kind": "written",
          "id": "hyperbole-oxymoron.p-st-extract-3",
          "question": "Explain the oxymoron \"organised chaos\". [1]",
          "modelAnswer": "It suggests a scene that looks chaotic but actually has some order or system.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
