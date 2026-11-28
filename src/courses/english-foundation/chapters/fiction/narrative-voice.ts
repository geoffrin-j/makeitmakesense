import type { Topic } from "../../schema";

export const narrativeVoice: Topic = {
  id: "narrative-voice",
  title: "Narrative voice",
  summary: "Who tells the story: first-person narrators who say \"I\", third-person narrators who see from outside or inside many heads, and how the choice changes what we know and feel.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"I opened the letter. My hands were shaking.\"\n(b) \"Ada opened the letter. Her hands were shaking.\""],
      question: {
        kind: "mcq",
        id: "narrative-voice.hook",
        question: "What's the difference?",
        options: [
          { text: "(a) is told by the character herself (first person); (b) by a narrator outside the story (third person)", correct: true, feedback: "Yes. Same event, different narrative voice." },
          { text: "(a) is past and (b) is present", feedback: "Both are in the past tense." },
          { text: "(b) is a different character", feedback: "Same character; a different storyteller." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Narrative voice",
      statement: "The narrative voice is who tells the story. A first-person narrator is a character (I, we). A third-person narrator tells it from outside (he, she, they), either following one character closely or knowing everyone's thoughts (omniscient).",
    },
    {
      type: "chat",
      messages: [
        "**First person:** close and personal; we share the narrator's thoughts and feelings, but only know what they know, and they may be biased or **unreliable**.",
        "**Third person limited:** follows one character's thoughts closely, but from outside: \"Ada wondered if she'd made a mistake.\"",
        "**Third person omniscient:** an all-knowing narrator who can see into many characters' minds, or tell us things no character knows: \"Neither of them knew the bridge would collapse that night.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "narrative-voice.omni",
        question: "\"Leo thought Ana was angry with him. Ana, meanwhile, was worried about her exam and hadn't even noticed Leo.\" Which voice is this?",
        options: [
          { text: "Third person omniscient", correct: true, feedback: "Yes. The narrator knows what both characters think." },
          { text: "First person", feedback: "There's no I." },
          { text: "Third person limited to Leo", feedback: "We also see inside Ana's head, so it isn't limited to one character." },
          { text: "Second person", feedback: "That would use you." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A first-person narrator says: \"I never lie. Everyone else in this town is a liar, but not me.\""],
      question: {
        kind: "mcq",
        id: "narrative-voice.unreliable",
        question: "Should the reader trust this narrator completely?",
        options: [
          { text: "Not necessarily: first-person narrators can be biased or unreliable", correct: true, feedback: "Yes. Insisting so hard on their honesty while condemning everyone else makes us suspicious." },
          { text: "Yes: narrators always tell the truth", feedback: "A first-person narrator is a character with their own view, which may be wrong or deliberately misleading." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Why might a writer tell a ghost story in the first person?",
      steps: [
        "First person puts the reader inside the narrator's experience: we feel their fear directly.",
        "We only know what the narrator knows, so we discover things at the same moment: more suspense.",
        "The narrator might be unreliable: is it really a ghost, or are they imagining it?",
      ],
      answer: "First person makes the fear immediate and personal, limits the reader to what the narrator knows (building suspense), and leaves room to doubt what is real.",
    },
    {
      type: "explain-it",
      id: "narrative-voice.teach",
      prompt: "Teach it: compare first-person and third-person omniscient narration, with one advantage of each.",
      modelAnswer:
        "A first-person narrator is a character who says I, so the reader shares their thoughts and feelings closely; an advantage is that it feels personal and immediate, and suspense builds because we only know what they know. A third-person omniscient narrator stands outside the story and can reveal any character's thoughts; an advantage is that the reader can see the whole picture, including things characters don't know, which can create dramatic irony.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "narrative-voice.exam-sort",
          question: "Which narrative voice is each extract?",
          columns: ["First person", "Third person limited", "Third person omniscient"],
          rows: [
            { label: "I knew something was wrong the moment I saw the door.", answer: [0] },
            { label: "Tom wondered why the door was open. He felt a chill.", answer: [1] },
            { label: "Tom felt a chill; upstairs, unaware, his sister slept soundly.", answer: [2] },
          ],
          explanation: "I = first person; one character's thoughts = limited; more than one mind (or knowledge no character has) = omniscient.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "narrative-voice.exam-tap",
          question: "Tap the word that shows this is first-person narration.",
          text: "The path twisted into the forest, and [I] followed it without a second thought.",
          explanation: "I shows the narrator is a character in the story.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "narrative-voice.exam-short",
          question: "Explain why a first-person narrator might be unreliable. [2]",
          modelAnswer: "A first-person narrator is a character who only knows their own side of events.\nThey might be biased, mistaken or deliberately misleading, so the reader can't be sure their account is true.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "First person", meaning: "Told by a character using I/we." },
        { term: "Third person limited", meaning: "Told from outside (he/she), following one character's thoughts." },
        { term: "Third person omniscient", meaning: "An all-knowing narrator who can enter any character's mind." },
        { term: "Unreliable narrator", meaning: "A narrator whose account can't be fully trusted." },
      ],
      points: [
        "First person: personal and immediate, but limited and possibly biased.",
        "Third person omniscient: the whole picture; can create dramatic irony.",
        "Ask: whose eyes do we see through, and what don't we know?",
      ],
      mistakes: ["Don't assume the narrator is the author."],
      examTips: ["In your own stories, pick one voice and keep it consistent."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "narrative-voice.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I ran as fast as I could.\" Which narrative voice?",
      "options": [
        {
          "text": "Omniscient",
          "feedback": "That's a kind of third person."
        },
        {
          "text": "Third person",
          "feedback": "That would use he/she."
        },
        {
          "text": "Second person",
          "feedback": "That uses you."
        },
        {
          "text": "First person",
          "correct": true,
          "feedback": "Yes: I."
        }
      ]
    },
    {
      "id": "narrative-voice.p-unreliable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why might a first-person narrator be unreliable?",
      "options": [
        {
          "text": "They speak in the past tense",
          "feedback": "Tense doesn't matter."
        },
        {
          "text": "They are always the villain",
          "feedback": "Not necessarily."
        },
        {
          "text": "They only know their own view and may be biased or lying",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They use I",
          "feedback": "Using I isn't the reason."
        }
      ]
    },
    {
      "id": "narrative-voice.p-tap-omni",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that shows the narrator knows something no character does.",
      "text": "They laughed by the fire, [unaware] that the river was rising.",
      "explanation": "Unaware shows an all-knowing narrator.",
      "form": "tap"
    },
    {
      "id": "narrative-voice.p-sort-voice",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which voice?",
      "columns": [
        "First person",
        "Third limited",
        "Third omniscient"
      ],
      "rows": [
        {
          "label": "I knew I shouldn't open it.",
          "answer": [
            0
          ]
        },
        {
          "label": "Mia wondered if she shouldn't open it.",
          "answer": [
            1
          ]
        },
        {
          "label": "Mia opened it; across town, her brother felt a chill.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "I / one mind / many minds.",
      "form": "table"
    },
    {
      "id": "narrative-voice.p-st-voice",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the extract.\n\"I didn't take the money. Everyone says I did, but they don't know me. Anyway, Sam had been near the drawer too — though I'd rather not mention that I'd borrowed the key that morning.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "narrative-voice.p-st-voice-1",
          "question": "Which narrative voice is this?",
          "options": [
            {
              "text": "First person",
              "correct": true,
              "feedback": "Yes: I."
            },
            {
              "text": "Third person limited",
              "feedback": "No."
            },
            {
              "text": "Second person",
              "feedback": "No."
            },
            {
              "text": "Third person omniscient",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "narrative-voice.p-st-voice-2",
          "question": "Tap the word that first makes the narrator seem suspicious.",
          "text": "though I'd rather not mention that I'd [borrowed] the key that morning",
          "explanation": "Borrowing the key undermines the denial.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "narrative-voice.p-st-voice-3",
          "question": "Explain why this narrator may be unreliable.",
          "modelAnswer": "They insist they didn't take the money but try to shift blame onto Sam.\nThey admit to having the key while saying they'd \"rather not mention\" it.\nAs a first-person narrator, we only have their biased version, so we can't fully trust it.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
