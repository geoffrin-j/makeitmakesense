import type { Topic } from "../../schema";

export const voice: Topic = {
  id: "voice",
  title: "Voice",
  summary: "The personality you hear in a text: first, second and third person narrators, reliable and unreliable narrators, and how vocabulary, sentence style and tone create a distinctive voice.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"I'm not saying it was my fault, exactly. The window was practically asking to be broken.\"\n(b) \"The boy broke the window.\""],
      question: {
        kind: "mcq",
        id: "voice.hook",
        question: "What does (a) have that (b) lacks?",
        options: [
          { text: "A distinctive voice: a cheeky narrator making excuses, so we learn about his personality", correct: true, feedback: "Yes. Voice is the personality behind the words." },
          { text: "More facts", feedback: "(b) has the same fact; (a) has character." },
          { text: "Nothing", feedback: "(a) is full of personality." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**First person** (I): we hear a character's own thoughts, but only what they know. **Third person** (he/she/they): limited (one character's view) or omniscient (all-knowing). **Second person** (you) is rare and pulls the reader into the story.",
        "**Voice** is created by vocabulary (formal, slangy, childlike), sentence style (long and flowing, short and blunt), tone (sarcastic, nervous, warm) and what the narrator notices.",
      ],
    },
    {
      type: "name-it",
      term: "Narrative voice",
      statement: "Narrative voice is the personality and perspective of the narrator, created through point of view (first, second or third person), vocabulary, sentence style and tone. An unreliable narrator is one whose account we can't fully trust.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "voice.unreliable",
        question: "A narrator says: \"I'm the calmest person you'll ever meet,\" then screams at a waiter for bringing cold soup. What does this suggest?",
        options: [
          { text: "The narrator is unreliable: what they say about themselves doesn't match what they do", correct: true, feedback: "Yes. The gap between words and actions makes us doubt them." },
          { text: "The narrator is calm", feedback: "Their actions show otherwise." },
          { text: "The writer made a mistake", feedback: "It's deliberate." },
          { text: "The waiter is the narrator", feedback: "The narrator is the I who screams." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Why unreliable narrators?** They're young and misunderstand things, they're biased, or they're hiding something. The reader works out the truth, which is part of the fun.",
        "**Commenting on voice:** name the point of view, describe the tone with a precise adjective (defensive, dreamy, bitter), and quote the words that create it.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says a third-person narrator \"has no voice\"."],
      question: {
        kind: "mcq",
        id: "voice.third",
        question: "Is that true?",
        options: [
          { text: "No: third-person narrators also have a voice through tone and word choice (wry, gentle, cold)", correct: true, feedback: "Yes. \"The Duke, who had never worked a day in his life, complained of exhaustion\" has a mocking voice." },
          { text: "Yes: only I narrators have a voice", feedback: "Any narrator has a voice." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Describe the voice: \"Mum says I'm too young to understand. But I understand fine. I understand that Dad's suitcase has been in the hall for three days.\"",
      steps: [
        "Point of view: first person, a child.",
        "Style: short, plain sentences; repetition of understand.",
        "Tone and effect: defiant but sad; the child notices more than adults think, which makes the reader realise something is wrong at home.",
      ],
      answer: "A first-person child narrator with a defiant voice: the repeated \"I understand\" and short sentences show the child insisting they know more than adults think, while the detail of the suitcase hints at a family breaking apart.",
    },
    {
      type: "explain-it",
      id: "voice.teach",
      prompt: "Teach it: what creates a narrative voice, and what is an unreliable narrator?",
      modelAnswer:
        "Narrative voice is created by the point of view, such as first or third person, and by the narrator's vocabulary, sentence style and tone. An unreliable narrator is one we can't fully trust because they are biased, young, or hiding something, often shown when what they say doesn't match what they do. The reader then has to work out the truth.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "voice.exam-sort",
          question: "Which point of view?",
          columns: ["First person", "Second person", "Third person"],
          rows: [
            { label: "You open the door and step into the dark.", answer: [1] },
            { label: "She had always hated Mondays.", answer: [2] },
            { label: "I knew it was a mistake the moment I said it.", answer: [0] },
          ],
          explanation: "I = first; you = second; she = third.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "voice.exam-tap",
          question: "Tap the word that gives the narrator a sarcastic tone.",
          text: "Oh, [wonderful]. Another three-hour maths test.",
          explanation: "Wonderful is said sarcastically: the narrator means the opposite.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "voice.exam-short",
          question: "Why might a writer choose a first-person narrator? Give two reasons. [2]",
          modelAnswer: "It lets the reader share the character's thoughts and feelings directly, creating closeness.\nIt limits what the reader knows to what the narrator knows, which can create mystery or suspense.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Narrative voice", meaning: "The personality and perspective of the narrator." },
        { term: "Omniscient narrator", meaning: "A third-person narrator who knows everything, including all characters' thoughts." },
        { term: "Unreliable narrator", meaning: "A narrator whose account can't be fully trusted." },
      ],
      points: [
        "Points of view: first (I), second (you), third limited or omniscient.",
        "Voice comes from vocabulary, sentence style, tone and what's noticed.",
        "Describe tone with a precise adjective and quote the evidence.",
      ],
      mistakes: ["Don't say third-person narrators have no voice."],
      examTips: ["Tone words: defensive, sarcastic, nostalgic, bitter, dreamy, matter-of-fact."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "voice.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I never meant to break it,\" I said. Which point of view?",
      "options": [
        {
          "text": "First person",
          "correct": true,
          "feedback": "Yes. I."
        },
        {
          "text": "No point of view",
          "feedback": "Every narrative has one."
        },
        {
          "text": "Third person",
          "feedback": "That uses he/she/they."
        },
        {
          "text": "Second person",
          "feedback": "That uses you."
        }
      ]
    },
    {
      "id": "voice.p-unreliable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which narrator is most likely to be unreliable?",
      "options": [
        {
          "text": "One who admits a mistake honestly",
          "feedback": "That builds trust."
        },
        {
          "text": "One who says \"I never lie\" and is then caught lying",
          "correct": true,
          "feedback": "Yes. Words and actions don't match."
        },
        {
          "text": "An omniscient narrator",
          "feedback": "Usually trusted."
        },
        {
          "text": "One who describes a sunset",
          "feedback": "No reason to doubt them."
        }
      ]
    },
    {
      "id": "voice.p-tap-sarcasm",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that shows the narrator's sarcastic tone.",
      "text": "Oh, [fantastic]. The bus has broken down again.",
      "explanation": "Fantastic is said sarcastically.",
      "form": "tap"
    },
    {
      "id": "voice.p-sort-pov",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which point of view?",
      "columns": [
        "First person",
        "Second person",
        "Third limited",
        "Third omniscient"
      ],
      "rows": [
        {
          "label": "You step into the cave.",
          "answer": [
            1
          ]
        },
        {
          "label": "I knew I'd made a mistake.",
          "answer": [
            0
          ]
        },
        {
          "label": "She wondered if anyone had noticed.",
          "answer": [
            2
          ]
        },
        {
          "label": "He hoped she'd call; she had already forgotten him.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Omniscient narrators know everyone's thoughts.",
      "form": "table"
    },
    {
      "id": "voice.p-short-first",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a writer choose a first-person narrator? Give two reasons. [2]",
      "modelAnswer": "We share the narrator's thoughts and feelings directly, which builds closeness.\nWe only know what the narrator knows, which can create mystery or an unreliable view.",
      "form": "short"
    },
    {
      "id": "voice.p-short-unreliable",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain what an unreliable narrator is and why a writer might use one. [3]",
      "modelAnswer": "An unreliable narrator is one whose account can't be fully trusted.\nThey may be biased, young, mistaken or hiding the truth.\nIt makes the reader work out what really happened, creating mystery or a twist.",
      "form": "short"
    },
    {
      "id": "voice.p-write-voice",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write 4–5 sentences of a story narrated by someone who is clearly lying about what happened, so the reader can tell. [5]",
      "modelAnswer": "Uses a first-person narrator.\nThe narrator claims something about themselves or the events.\nDetails or actions contradict the claim.\nThe reader can work out the truth from the clues.\nThe voice is distinctive and consistent.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
