import type { Topic } from "../../schema";

export const sentenceTypes: Topic = {
  id: "sentence-types",
  title: "Four sentence types and why writers use them",
  summary: "Statements, questions, commands and exclamations, what each does to a reader, and how writers also vary sentence structure (simple, compound, complex, minor) for effect.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A charity leaflet begins: \"Imagine walking five kilometres for water. Every day. Would you do it? Give today.\""],
      question: {
        kind: "mcq",
        id: "sentence-types.hook",
        question: "Why does it mix different kinds of sentence?",
        options: [
          { text: "Each does a job: the command involves you, the question makes you think, the final command tells you what to do", correct: true, feedback: "Yes. Sentence type is a choice that shapes how the reader responds." },
          { text: "It's a mistake: leaflets should only use statements", feedback: "Mixing types is deliberate and persuasive." },
          { text: "To make it longer", feedback: "It's actually very short." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Statement** (declarative): gives information. *The river flooded.* **Question** (interrogative): asks. *Why did it flood?* A **rhetorical question** expects no answer; it makes the reader think.",
        "**Command** (imperative): tells someone to do something, starting with a verb. *Stay indoors.* **Exclamation** (exclamatory): shows strong feeling. *What a disaster that was!*",
      ],
    },
    {
      type: "name-it",
      term: "Sentence types",
      statement: "The four sentence types are statement, question, command and exclamation. Writers choose them for effect: questions engage, commands direct, exclamations show emotion. Writers also vary structure: simple, compound, complex and minor sentences.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sentence-types.imperative",
        question: "Which text type uses imperatives the most?",
        options: [
          { text: "Instructions, such as a recipe", correct: true, feedback: "Yes. Chop the onions. Stir gently. Commands tell the reader what to do." },
          { text: "A diary", feedback: "Diaries mostly use statements and sometimes questions." },
          { text: "A news report", feedback: "Reports mainly use statements." },
          { text: "A biography", feedback: "Mostly statements." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Structure matters too.** A short simple sentence after long ones creates shock or tension. A complex sentence shows how ideas connect. A minor sentence (no main verb: *Silence.*) gives sudden impact.",
        "Try the shaper below: one moment, written five ways.",
      ],
    },
    {
      type: "visual",
      visual: "sentence-shaper",
      caption: "Pick a scene and a sentence type: see how the structure changes the effect.",
    },
    {
      type: "trap",
      messages: ["\"Close the door, please.\" A student calls it a question because it's polite."],
      question: {
        kind: "mcq",
        id: "sentence-types.polite",
        question: "What type is it?",
        options: [
          { text: "A command: it starts with the verb close and tells someone what to do", correct: true, feedback: "Yes. Please makes it polite, but it's still an imperative." },
          { text: "A question", feedback: "It doesn't ask anything and has no question mark." },
          { text: "An exclamation", feedback: "It doesn't express strong feeling." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect of the sentence types: \"We sat in silence. Then the phone rang. Who would call at midnight?\"",
      steps: [
        "Two short statements: simple sentences create a tense, quiet mood.",
        "The rhetorical question pulls the reader into the narrator's thoughts.",
        "Together they build suspense: we want to know who is calling.",
      ],
      answer: "The short statements slow the moment and create tension, and the question at the end makes the reader share the narrator's unease, building suspense.",
    },
    {
      type: "explain-it",
      id: "sentence-types.teach",
      prompt: "Teach it: name the four sentence types and explain how a writer might use each one for effect.",
      modelAnswer:
        "Statements give information and are the most common. Questions engage the reader; rhetorical questions make them think or agree. Commands, which start with a verb, tell the reader what to do, so they suit instructions and persuasive calls to action. Exclamations show strong feeling, such as shock or excitement. Writers also vary structure, using short simple sentences for tension and complex ones for linked detail.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sentence-types.exam-sort",
          question: "Which type is each sentence?",
          columns: ["Statement", "Question", "Command", "Exclamation"],
          rows: [
            { label: "Switch off your phones.", answer: [2] },
            { label: "What an amazing goal!", answer: [3] },
            { label: "The match starts at six.", answer: [0] },
            { label: "Are you ready?", answer: [1] },
          ],
          explanation: "Look at what each sentence does.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sentence-types.exam-tap",
          question: "Tap the verb that shows the second sentence is a command.",
          text: "Plastic is choking our seas. [Act] now before it is too late.",
          explanation: "Act starts the imperative.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sentence-types.exam-short",
          question: "A speech about bullying asks: \"How would you feel if it were you?\" Explain why the speaker uses a rhetorical question. [2]",
          modelAnswer: "It makes the audience imagine themselves as the victim.\nThis creates empathy and makes them more likely to agree that bullying must stop.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Imperative", meaning: "A command, usually starting with a verb." },
        { term: "Rhetorical question", meaning: "A question asked for effect, not for an answer." },
        { term: "Minor sentence", meaning: "A sentence without a main verb, used for impact (Silence.)." },
      ],
      points: [
        "Statement (inform), question (engage), command (direct), exclamation (feeling).",
        "Structure: simple (impact), compound (balance), complex (links), minor (sudden effect).",
        "A short sentence after long ones creates tension.",
      ],
      mistakes: ["Don't call a polite command a question."],
      examTips: ["When analysing, say what the sentence type does to the reader."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sentence-types.p-command",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Turn off the lights when you leave.\" What type of sentence is this?",
      "options": [
        {
          "text": "Command",
          "correct": true,
          "feedback": "Yes. It starts with a verb and gives an instruction."
        },
        {
          "text": "Statement",
          "feedback": "It tells someone to do something."
        },
        {
          "text": "Exclamation",
          "feedback": "It doesn't express strong feeling."
        },
        {
          "text": "Question",
          "feedback": "It doesn't ask anything."
        }
      ]
    },
    {
      "id": "sentence-types.p-rhetorical",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why might a speech include \"Do we really want to live like this?\"",
      "options": [
        {
          "text": "Because the speaker doesn't know the answer",
          "feedback": "It's asked for effect."
        },
        {
          "text": "To end the speech",
          "feedback": "It can come anywhere."
        },
        {
          "text": "To make the audience think and agree, without expecting an answer",
          "correct": true,
          "feedback": "Yes. It's a rhetorical question."
        },
        {
          "text": "To give information",
          "feedback": "It doesn't inform."
        }
      ]
    },
    {
      "id": "sentence-types.p-tap-exclaim",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the exclamation.",
      "text": "The film starts at six. [What a long queue there is!] Have you got the tickets?",
      "explanation": "It shows strong feeling and ends with !",
      "form": "tap"
    },
    {
      "id": "sentence-types.p-sort-types",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Which type is each sentence?",
      "columns": [
        "Statement",
        "Question",
        "Command",
        "Exclamation"
      ],
      "rows": [
        {
          "label": "Close the gate.",
          "answer": [
            2
          ]
        },
        {
          "label": "How brilliant that was!",
          "answer": [
            3
          ]
        },
        {
          "label": "The shop opens at nine.",
          "answer": [
            0
          ]
        },
        {
          "label": "Where is the station?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Look at what each sentence does.",
      "form": "table"
    },
    {
      "id": "sentence-types.p-short-types",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name two sentence types used in persuasive writing and explain why. [2]",
      "modelAnswer": "Rhetorical questions, which make the reader think and agree.\nCommands (imperatives), which tell the reader what to do, e.g. in a call to action.",
      "form": "short"
    },
    {
      "id": "sentence-types.p-short-effect",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The house was silent. Too silent. Then the phone rang.\" Explain how the sentence choices create tension. [3]",
      "modelAnswer": "Short simple sentences slow the moment and build suspense.\nThe minor sentence \"Too silent.\" emphasises that something is wrong.\nThe final short sentence delivers a sudden event, which shocks the reader.",
      "form": "short"
    },
    {
      "id": "sentence-types.p-st-advert",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the advert.\n\"Tired of slow internet? Switch today. What a difference you'll see!\"",
      "parts": [
        {
          "kind": "grid",
          "id": "sentence-types.p-st-advert-1",
          "question": "Which type is each sentence?",
          "columns": [
            "Question",
            "Command",
            "Exclamation"
          ],
          "rows": [
            {
              "label": "Tired of slow internet?",
              "answer": [
                0
              ]
            },
            {
              "label": "Switch today.",
              "answer": [
                1
              ]
            },
            {
              "label": "What a difference you'll see!",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "The advert uses three types.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "sentence-types.p-st-advert-2",
          "question": "Why does it begin with a question?",
          "options": [
            {
              "text": "To give a fact",
              "feedback": "No."
            },
            {
              "text": "To end the advert",
              "feedback": "It's the opening."
            },
            {
              "text": "Because the writer doesn't know",
              "feedback": "It's rhetorical."
            },
            {
              "text": "To make readers recognise their own problem",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "sentence-types.p-st-advert-3",
          "question": "Explain the effect of the command \"Switch today.\" [1]",
          "modelAnswer": "It's a direct call to action that tells the reader exactly what to do, now.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
