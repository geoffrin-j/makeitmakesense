import type { Topic } from "../../schema";

export const writingPlayscripts: Topic = {
  id: "writing-playscripts",
  title: "Writing a playscript",
  summary: "Setting out a playscript: a cast list, scene headings, character names in the margin, no speech marks, and stage directions in brackets and the present tense. Turning a story into a script.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a story: \"Where have you been?\" asked Mum crossly, folding her arms.\nIn a script, the speech marks and \"asked Mum\" disappear."],
      question: {
        kind: "mcq",
        id: "writing-playscripts.hook",
        question: "How does a script show who is speaking?",
        options: [
          { text: "The character's name comes first, at the left, then their words", correct: true, feedback: "Yes. MUM: Where have you been? The actor reads their name and speaks." },
          { text: "With speech marks", feedback: "Scripts don't use speech marks." },
          { text: "It doesn't: actors guess", feedback: "Every line is labelled with the speaker." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Playscript layout",
      statement: "A playscript lists the characters, then gives each scene a heading with the setting. Each line starts with the speaker's name, with no speech marks. Stage directions (actions, movements, how lines are said) go in brackets, in the present tense.",
    },
    {
      type: "chat",
      messages: [
        "**Example:**\nScene 1: A kitchen, late evening.\nMUM: (folding her arms) Where have you been?\nJAY: (not looking up) Out.",
        "**Stage directions** tell actors what to do and how: (whispering), (She slams the door.). Keep them short; let the dialogue do the work.",
        "**No narrator** describing feelings: everything the audience learns comes from what characters say and do.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "writing-playscripts.direction",
        question: "Which stage direction is set out correctly?",
        options: [
          { text: "(She picks up the letter and frowns.)", correct: true, feedback: "Yes. Brackets, present tense, an action the actor can do." },
          { text: "(She picked up the letter and frowned.)", feedback: "Stage directions use the present tense." },
          { text: "\"She picks up the letter.\"", feedback: "Speech marks aren't used; use brackets." },
          { text: "(She feels a deep sadness about her past.)", feedback: "Actors can't perform a long backstory; give an action." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: AMIR: \"I'm not scared,\" said Amir bravely."],
      question: {
        kind: "mcq",
        id: "writing-playscripts.mixed",
        question: "What's wrong?",
        options: [
          { text: "It mixes story and script: drop the speech marks and \"said Amir bravely\"", correct: true, feedback: "Yes. AMIR: (bravely) I'm not scared." },
          { text: "Nothing", feedback: "The name label already shows who's speaking." },
          { text: "The name should be lower case", feedback: "Capital names are usual; the speech marks are the problem." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Turn into a script: The bell rang. \"Finally!\" cried Zara, grabbing her bag. Her teacher sighed. \"Homework is on the board, Zara.\"",
      steps: [
        "Set the scene in a heading.",
        "Turn the narration (the bell, grabbing the bag, sighing) into stage directions.",
        "Label each speaker; remove speech marks and reporting verbs.",
      ],
      answer: "Scene 1: A classroom, end of the day.\n(The bell rings.)\nZARA: (grabbing her bag) Finally!\nTEACHER: (sighing) Homework is on the board, Zara.",
    },
    {
      type: "explain-it",
      id: "writing-playscripts.teach",
      prompt: "Teach it: how do you turn a story into a playscript?",
      modelAnswer:
        "Add a cast list and a scene heading with the setting. Put each speaker's name at the start of the line and write their words without speech marks or reporting verbs. Turn narration about actions and feelings into short stage directions in brackets, in the present tense, and let the dialogue show the characters' feelings.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "writing-playscripts.exam-tap",
          question: "Tap the two things that don't belong in a playscript line.",
          text: "LILA: [\"]Is anyone there?[\"] (She opens the door.)",
          explanation: "Scripts don't use speech marks: LILA: Is anyone there? (She opens the door.)",
        },
        {
          format: "fix",
          kind: "typed",
          id: "writing-playscripts.exam-fix",
          question: "Rewrite the stage direction in the present tense: (He walked to the window.)",
          fields: [{ answers: ["(He walks to the window.)"], format: "sentence" }],
          explanation: "Stage directions use the present tense.",
        },
        {
          format: "writing",
          kind: "written",
          id: "writing-playscripts.exam-write",
          question: "Write a short script (4–5 lines) in which two friends find a lost dog. Include a scene heading and two stage directions. [4]",
          modelAnswer: "Includes a scene heading with the setting.\nLabels each line with the speaker's name and uses no speech marks.\nIncludes at least two stage directions in brackets, in the present tense.\nThe dialogue shows the characters' reactions and moves the scene on.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Playscript", meaning: "A text written to be performed, set out by speaker." },
        { term: "Stage direction", meaning: "An instruction to actors in brackets, in the present tense." },
      ],
      points: [
        "Cast list; scene heading with setting.",
        "NAME: words. No speech marks or \"said\".",
        "Directions: (brackets), present tense, short and performable.",
        "Dialogue carries the feelings; there's no narrator.",
      ],
      mistakes: ["Don't use speech marks.", "Don't write directions in the past tense."],
      examTips: ["Read your script aloud: if an actor couldn't perform it, rewrite it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writing-playscripts.p-ps-layout",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How is speech set out in a playscript?",
      "options": [
        {
          "text": "In brackets",
          "feedback": "Brackets are for stage directions."
        },
        {
          "text": "In capital letters",
          "feedback": "Only the name is usually in capitals."
        },
        {
          "text": "In speech marks with \"said\"",
          "feedback": "That's how stories set out speech."
        },
        {
          "text": "The speaker's name, then their words, with no speech marks",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "writing-playscripts.p-short-script",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two differences between setting out dialogue in a story and in a playscript. [2]",
      "modelAnswer": "A script puts the speaker's name before the words; a story uses speech marks and a reporting verb.\nA script shows actions in stage directions in brackets; a story describes them in narration.",
      "form": "short"
    },
    {
      "id": "writing-playscripts.p-write-script",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short script (4 lines) between a customer and a waiter who has brought the wrong meal. Include two stage directions. [4]",
      "modelAnswer": "Labels each line with the speaker's name and uses no speech marks.\nIncludes two stage directions in brackets, in the present tense.\nThe dialogue makes the problem clear.\nThe characters' feelings come through what they say and do.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
