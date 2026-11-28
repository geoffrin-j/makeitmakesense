import type { Topic } from "../../schema";

export const charactersViewpoint: Topic = {
  id: "characters-viewpoint",
  title: "Writing characters and viewpoints",
  summary: "Creating believable characters through action, speech, thoughts and appearance; retelling a story from a different character's viewpoint; and adding a new scene that fits an existing story.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"Maya was nervous.\"\n(b) \"Maya twisted the strap of her bag and read the first line of her speech for the tenth time.\""],
      question: {
        kind: "mcq",
        id: "characters-viewpoint.hook",
        question: "Which brings Maya to life?",
        options: [
          { text: "(b): her actions let the reader work out that she's nervous", correct: true, feedback: "Yes. Readers believe characters they can watch, not ones they're simply told about." },
          { text: "(a): it's clearer", feedback: "Clear, but flat. Show the feeling through what she does." },
          { text: "They're the same", feedback: "(b) makes the reader picture her." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Characterisation",
      statement: "Characterisation is how a writer builds a character: through what they do (actions), say (speech), think and feel, how they look, and how others react to them. A viewpoint is whose eyes the story is told through.",
    },
    {
      type: "chat",
      messages: [
        "**Give a character a want and a flaw:** Sam wants to win the race but is too proud to ask for help. Wants create plot; flaws make characters believable.",
        "**Use a few telling details,** not a list: \"a coat two sizes too big\" says more than height, hair and eye colour.",
        "**Speech shows personality:** a shy character speaks in short, hesitant bursts; a bossy one gives orders.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "characters-viewpoint.detail",
        question: "Which detail best suggests a character is careful with money?",
        options: [
          { text: "He smoothed out the old bus ticket and filed it in his wallet with the others.", correct: true, feedback: "Yes. One specific action reveals the trait." },
          { text: "He had brown hair.", feedback: "Appearance, but it says nothing about money." },
          { text: "He was careful with money.", feedback: "That tells; it doesn't show." },
          { text: "He walked to the shop.", feedback: "Too ordinary to reveal anything." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A different viewpoint:** retell a familiar story through another character. The wolf in a fairy tale might see himself as hungry, not wicked. Change what they know, what they notice and how they feel.",
        "**A new scene in an existing story:** keep the characters' personalities, the setting and the style the same, and make sure it fits what happens before and after.",
      ],
    },
    {
      type: "trap",
      messages: ["Retelling the hare-and-tortoise race as the hare, a student writes: \"The tortoise felt proud of his slow and steady effort.\""],
      question: {
        kind: "mcq",
        id: "characters-viewpoint.slip",
        question: "What's gone wrong?",
        options: [
          { text: "The hare can't know the tortoise's feelings: the viewpoint has slipped", correct: true, feedback: "Yes. Stay inside your narrator: the hare can only guess (\"He looked smug, plodding past me\")." },
          { text: "Nothing", feedback: "A first-person narrator can't see inside another character's head." },
          { text: "It should be in the present tense", feedback: "The tense isn't the problem." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in the first person from the viewpoint of a cat watching: \"The boy dropped his sandwich and ran for the bus.\"",
      steps: [
        "Use I and the cat's senses and wants (food!).",
        "The cat doesn't understand buses, so describe it as the cat would.",
        "Keep the same event.",
      ],
      answer: "The boy squealed, flung his lunch to the pavement and chased after the roaring red monster. I didn't wait to be asked twice: cheese and ham, all mine.",
    },
    {
      type: "explain-it",
      id: "characters-viewpoint.teach",
      prompt: "Teach it: how can you show what a character is like without stating it?",
      modelAnswer:
        "Show the character through their actions, what they say and how they say it, their thoughts, one or two telling details of appearance, and how other characters react to them. For example, instead of writing that someone is kind, show them giving their umbrella to a stranger. Giving them a want and a flaw makes them believable.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "characters-viewpoint.exam-sort",
          question: "How is the character shown in each line?",
          columns: ["Action", "Speech", "Thought", "Others' reaction"],
          rows: [
            { label: "\"Hurry up!\" snapped Gran.", answer: [1] },
            { label: "The younger children stepped back as Leo passed.", answer: [3] },
            { label: "Ella slammed the door behind her.", answer: [0] },
            { label: "Why does nobody believe me? Tom wondered.", answer: [2] },
          ],
          explanation: "Writers mix all four ways of showing character.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "characters-viewpoint.exam-tap",
          question: "Tap the word that tells the feeling instead of showing it.",
          text: "Ravi was [angry]. He sat at the table and waited.",
          explanation: "\"Angry\" states the feeling; show it instead (he stabbed his fork into the table).",
        },
        {
          format: "writing",
          kind: "written",
          id: "characters-viewpoint.exam-write",
          question: "Write 3–4 sentences introducing a character who is secretly worried, without using the word \"worried\". [4]",
          modelAnswer: "Introduces a character with a name or clear identity.\nShows the worry through an action or physical detail.\nUses speech or a thought that hints at the worry.\nNever states the feeling directly.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Characterisation", meaning: "How a writer builds a character: actions, speech, thoughts, appearance, others' reactions." },
        { term: "Viewpoint", meaning: "Whose eyes the story is told through." },
      ],
      points: [
        "Give characters a want and a flaw.",
        "One telling detail beats a list of features.",
        "New viewpoint: change what the narrator knows, notices and feels.",
        "New scene: keep characters, setting and style consistent.",
      ],
      mistakes: ["Don't let a first-person narrator know other characters' thoughts.", "Don't describe a character from head to toe."],
      examTips: ["IGCSE writing rewards characters revealed through detail, not labels."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "characters-viewpoint.p-cv-show",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence shows a character is impatient?",
      "options": [
        {
          "text": "Kofi tapped his foot and checked the clock again.",
          "correct": true,
          "feedback": "Yes. Actions reveal the feeling."
        },
        {
          "text": "Kofi had a blue jumper.",
          "feedback": "Appearance that says nothing about patience."
        },
        {
          "text": "Kofi was impatient.",
          "feedback": "That tells rather than shows."
        },
        {
          "text": "Kofi lived in a flat.",
          "feedback": "Setting, not character."
        }
      ]
    },
    {
      "id": "characters-viewpoint.p-cv-viewpoint",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Retelling a football match from the goalkeeper's viewpoint, which sentence keeps the viewpoint?",
      "options": [
        {
          "text": "The crowd went home happy.",
          "feedback": "That leaves the goalkeeper's experience."
        },
        {
          "text": "The striker secretly hoped the goalkeeper would dive left.",
          "feedback": "The goalkeeper can't know the striker's private hopes."
        },
        {
          "text": "Football is popular.",
          "feedback": "Not narrative."
        },
        {
          "text": "I saw the striker glance left, so I dived, but the ball curled right.",
          "correct": true,
          "feedback": "Yes. It stays with what the goalkeeper sees and does."
        }
      ]
    },
    {
      "id": "characters-viewpoint.p-short-ways",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways a writer can show what a character is like. [2]",
      "modelAnswer": "Through their actions or what they say.\nThrough their thoughts, appearance or how others react to them.",
      "form": "short"
    },
    {
      "id": "characters-viewpoint.p-short-flaw",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do writers give their main character a flaw? Give an example. [3]",
      "modelAnswer": "A flaw makes the character more believable and human.\nIt creates problems or conflict that drive the plot.\nA suitable example, e.g. a proud character who won't ask for help and fails as a result.",
      "form": "short"
    },
    {
      "id": "characters-viewpoint.p-write-viewpoint",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Retell a moment when a ball breaks a window, from the viewpoint of the window's owner (2–3 sentences). [3]",
      "modelAnswer": "Writes in the first person as the owner.\nShows the owner's reaction or feelings.\nStays within what the owner could see, hear and know.",
      "form": "writing"
    },
    {
      "id": "characters-viewpoint.p-write-new-scene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "In a story, two friends fall out over a lost library book. Write a new scene (5–6 sentences) in which they make up. Keep the characters consistent. [5]",
      "modelAnswer": "The scene follows on logically from the falling-out.\nThe characters behave consistently with how they were before.\nUses dialogue or action to show the reconciliation.\nShows feelings rather than stating them.\nEnds the scene clearly.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
