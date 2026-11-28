import type { Topic } from "../../schema";

export const character: Topic = {
  id: "character",
  title: "Character",
  summary: "How writers build characters through what they say, do, think and look like, and how others react, plus how characters change, and how to write about it.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"Mr Osei was very mean.\"\n(b) \"Mr Osei counted the change twice, then pocketed the extra coin the shop assistant had given him by mistake.\""],
      question: {
        kind: "mcq",
        id: "character.hook",
        question: "Which is more convincing, and why?",
        options: [
          { text: "(b): it shows his meanness through his actions, so we work it out ourselves", correct: true, feedback: "Yes. \"Show, don't tell\": readers believe what they see a character do." },
          { text: "(a): it's clearer because it says it directly", feedback: "Clear, but flat. Showing is more vivid and convincing." },
          { text: "They're the same", feedback: "One tells us; the other shows us." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Characterisation",
      statement: "Characterisation is how a writer presents a character: through their appearance, speech, actions, thoughts and feelings, and how other characters react to them.",
    },
    {
      type: "chat",
      messages: [
        "Remember **SATIRE**-style clues: **Speech** (what and how they speak), **Actions**, **Thoughts**, **Interactions** (how others treat them), **Reactions** (theirs and others'), **Exterior** (appearance).",
        "Example: \"'Out of my way,' Kofi snapped, shoving past the younger boys.\" Speech (snapped) and action (shoving) show he's rude and aggressive.",
        "Characters can **change** over a story. Noticing how and why is a sign of deeper reading: a selfish character who learns to share, a nervous one who finds courage.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "character.speech",
        question: "\"'I-I'm sorry,' whispered Lily, staring at her shoes.\" What does this suggest about Lily?",
        options: [
          { text: "She's shy or ashamed", correct: true, feedback: "Yes. The stammer, the whisper and staring at her shoes all suggest shyness or shame." },
          { text: "She's confident", feedback: "Every clue points the other way." },
          { text: "She's angry", feedback: "Whispering and looking down don't suggest anger." },
          { text: "She likes her shoes", feedback: "She's avoiding eye contact, not admiring her shoes." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"Kofi is a bad person because he is bad.\""],
      question: {
        kind: "mcq",
        id: "character.circular",
        question: "What's wrong?",
        options: [
          { text: "It's circular, with no evidence or precise word: say what he's like (aggressive) and show where", correct: true, feedback: "Yes. \"Kofi seems aggressive: he 'snapped' and was 'shoving' past the younger boys.\"" },
          { text: "Characters can't be bad", feedback: "They can; the problem is how it's argued." },
          { text: "It's too short", feedback: "The issue is it has no evidence and no precise adjective." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What impression do you get of Grandma Lin? \"Grandma Lin was already up at five, sweeping the yard. She waved away my offer of help with a laugh: 'At eighty, I'm not dead yet!'\"",
      steps: [
        "Actions: up at five, sweeping: hardworking, energetic.",
        "Speech: \"At eighty, I'm not dead yet!\" with a laugh: independent, humorous, determined.",
        "Interaction: she refuses help: proud and self-reliant.",
      ],
      answer: "Grandma Lin seems energetic and fiercely independent: she is \"already up at five, sweeping\", and her joke \"I'm not dead yet!\" shows humour and a refusal to be treated as frail.",
    },
    {
      type: "explain-it",
      id: "character.teach",
      prompt: "Teach it: describe three ways a writer can reveal a character's personality, with an example of each.",
      modelAnswer:
        "Through speech, like a character who snaps \"Get out!\", showing rudeness; through actions, like someone secretly leaving food for a neighbour, showing kindness; and through how others react, like children going quiet when a teacher enters, showing she is strict or feared. Appearance and thoughts can reveal character too.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "character.exam-tap",
          question: "Tap the word that best shows Joe is generous.",
          text: "Although he had little money, Joe [shared] his lunch with the new boy every day.",
          explanation: "Sharing, despite having little, shows generosity.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "character.exam-sort",
          question: "Which method reveals the character?",
          columns: ["Speech", "Action", "Others' reactions", "Appearance"],
          rows: [
            { label: "\"Leave it to me,\" said Ada confidently.", answer: [0] },
            { label: "Ada pulled the child back from the road.", answer: [1] },
            { label: "Everyone stood a little straighter when Ada walked in.", answer: [2] },
            { label: "Ada's uniform was always perfectly ironed.", answer: [3] },
          ],
          explanation: "Characters are built from many kinds of clue.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "character.exam-short",
          question: "\"Mr Grant tapped his watch as the late students crept in, and said nothing.\" What impression do you get of Mr Grant? Use evidence. [2]",
          modelAnswer: "Mr Grant seems strict (stern, disapproving) about punctuality.\nHe \"tapped his watch\" to show disapproval and his silence is intimidating, which is why the students \"crept\" in.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Characterisation", meaning: "How a writer presents a character." }],
      points: [
        "Clues: speech, actions, thoughts, interactions, others' reactions, appearance.",
        "Show, don't tell: actions convince more than labels.",
        "Notice how and why characters change.",
        "Use a precise adjective (stubborn, generous, anxious) + evidence.",
      ],
      mistakes: ["Don't use vague words (nice, bad) or circular explanations."],
      examTips: ["Character answers: precise adjective → quotation → what it suggests."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "character.p-show",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which shows (rather than tells) that Leo is nervous?",
      "options": [
        {
          "text": "Leo felt very nervous indeed.",
          "feedback": "Still telling."
        },
        {
          "text": "Nervous Leo.",
          "feedback": "Labels, doesn't show."
        },
        {
          "text": "Leo was nervous.",
          "feedback": "That tells."
        },
        {
          "text": "Leo chewed his nails and kept glancing at the door.",
          "correct": true,
          "feedback": "Yes: actions show it."
        }
      ]
    },
    {
      "id": "character.p-tap-trait",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows Zara is kind.",
      "text": "Zara [shared] her umbrella with the stranger at the bus stop.",
      "explanation": "Sharing shows kindness.",
      "form": "tap"
    },
    {
      "id": "character.p-sort-method",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "How is character revealed?",
      "columns": [
        "Speech",
        "Action",
        "Others' reactions"
      ],
      "rows": [
        {
          "label": "\"I don't need help,\" snapped Raj.",
          "answer": [
            0
          ]
        },
        {
          "label": "Raj tidied up without being asked.",
          "answer": [
            1
          ]
        },
        {
          "label": "The younger children ran to hug Raj.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Different clue types.",
      "form": "table"
    },
    {
      "id": "character.p-fix-adj",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "\"Mr Lee counted every coin twice and never bought anyone a drink.\" Type one adjective for Mr Lee.",
      "fields": [
        {
          "answers": [
            "mean",
            "stingy",
            "miserly",
            "tight",
            "selfish"
          ],
          "format": "text"
        }
      ],
      "explanation": "Mean / stingy.",
      "form": "fix"
    },
    {
      "id": "character.p-short-impression",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"Granny Ruth laughed loudly, slapped the table and told another joke.\" What impression do you get of Granny Ruth? Use evidence. [2]",
      "modelAnswer": "She seems lively, fun-loving and confident (cheerful).\nEvidence: she \"laughed loudly\", \"slapped the table\" and told \"another joke\".",
      "form": "short"
    },
    {
      "id": "character.p-write-char",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write 3 sentences introducing a character, showing (not telling) that they are shy. [3]",
      "modelAnswer": "Shows shyness through actions (e.g. avoiding eye contact).\nShows it through speech or how they speak (e.g. whispering).\nDoesn't simply say \"she was shy\".",
      "form": "writing"
    },
    {
      "id": "character.p-st-coach",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the passage.\n\"Coach Banda never shouted. She simply waited until the team fell silent, then spoke quietly. Nobody ever missed her training sessions.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "character.p-st-coach-1",
          "question": "What impression do you get of Coach Banda?",
          "options": [
            {
              "text": "Angry",
              "feedback": "She never shouts."
            },
            {
              "text": "Calm, respected and in control",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Careless",
              "feedback": "Nobody misses training."
            },
            {
              "text": "Shy and weak",
              "feedback": "Her silence commands respect."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "character.p-st-coach-2",
          "question": "Tap the word that shows how others respond to her.",
          "text": "Nobody ever [missed] her training sessions.",
          "explanation": "The team's loyalty shows respect.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "character.p-st-coach-3",
          "question": "Explain how the writer shows her authority without her shouting.",
          "modelAnswer": "She waits until the team falls silent and speaks quietly, showing calm control.\nOthers' reactions (falling silent, never missing sessions) show the respect she commands.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
