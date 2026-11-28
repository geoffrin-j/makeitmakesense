import type { Topic } from "../../schema";

export const choosingRegister: Topic = {
  id: "choosing-register",
  title: "Choosing a register",
  summary: "Matching register precisely to audience, purpose and form, the spectrum from intimate to frozen formality, shifting register within a text for effect, and spotting register slips.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A head teacher's speech at a prize-giving begins formally, then says: \"And honestly? You lot were brilliant this year.\" The audience laughs and cheers."],
      question: {
        kind: "mcq",
        id: "choosing-register.hook",
        question: "Why does the shift work?",
        options: [
          { text: "A deliberate drop into informal language feels warm and personal after the formal opening", correct: true, feedback: "Yes. A controlled shift in register can create closeness or humour." },
          { text: "It's a mistake", feedback: "Here it's deliberate and effective." },
          { text: "Speeches must be informal throughout", feedback: "This one is mostly formal, with a planned shift." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Register** is the level of formality and the kind of language suited to a situation. It runs from **intimate** (close friends) and **casual** through **neutral** to **formal** and **frozen** (fixed wording such as legal oaths).",
        "**Choose by:** audience (how well do you know them? what status?), purpose (to inform, persuade, entertain?) and form (a report, a blog, a text message).",
      ],
    },
    {
      type: "name-it",
      term: "Register",
      statement: "Register is the variety of language chosen for a situation: its formality, vocabulary, grammar and tone. Skilled writers match register to audience, purpose and form, keep it consistent, and shift it only deliberately, for an effect such as humour or closeness.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "choosing-register.which",
        question: "Which register suits a blog post for teenagers about revision tips?",
        options: [
          { text: "Friendly and conversational, but clear and in Standard English", correct: true, feedback: "Yes. Approachable without being sloppy." },
          { text: "Frozen and legal", feedback: "Far too formal." },
          { text: "Full of slang and abbreviations", feedback: "Too casual: it would lose clarity and credibility." },
          { text: "Highly technical and impersonal", feedback: "Too distant for the audience." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Register markers:** contractions, slang, phrasal verbs and *you* lower formality; Latin-based vocabulary, the passive, impersonal *it* and longer sentences raise it.",
        "**Slips:** one wrong-register word can undermine a whole piece: *The committee reckons the proposal is dodgy.* → *The committee considers the proposal unwise.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes a speech for younger pupils that begins: \"It is incumbent upon all individuals to ensure the appropriate disposal of refuse.\""],
      question: {
        kind: "mcq",
        id: "choosing-register.too-formal",
        question: "What's the problem?",
        options: [
          { text: "The register is far too formal for young listeners: they'll switch off", correct: true, feedback: "Yes. \"Let's all put our rubbish in the bins\" suits them better." },
          { text: "It's too informal", feedback: "The opposite." },
          { text: "Nothing: formal is always better", feedback: "Register must fit the audience." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite the same message in two registers: \"The trip is cancelled because of the storm.\" (a) A text to a friend. (b) A formal notice to parents.",
      steps: [
        "(a) Casual: contractions, everyday words, maybe an exclamation.",
        "(b) Formal: full forms, polite phrasing, impersonal or passive structure.",
      ],
      answer: "(a) \"Trip's off: storm's too bad!\"\n(b) \"Please note that the trip has been cancelled owing to severe weather.\"",
    },
    {
      type: "explain-it",
      id: "choosing-register.teach",
      prompt: "Teach it: how do you choose the right register, and when can shifting register work?",
      modelAnswer:
        "Think about the audience, the purpose and the form: an unfamiliar or official audience needs a formal register with full forms, precise vocabulary and impersonal phrasing, while friends allow a casual register. Keep the register consistent. A deliberate shift, such as a brief informal aside in a formal speech, can work to create warmth or humour, but accidental slips weaken the writing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "choosing-register.exam-sort",
          question: "Which register suits each situation?",
          columns: ["Casual", "Neutral", "Formal"],
          rows: [
            { label: "A message to your best friend", answer: [0] },
            { label: "A letter applying for a scholarship", answer: [2] },
            { label: "An information sign in a park", answer: [1] },
          ],
          explanation: "Match register to the situation.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "choosing-register.exam-fix",
          question: "Replace the slang to suit a report: \"The committee thinks the plan is dodgy.\"",
          fields: [{ answers: ["The committee thinks the plan is unwise.", "The committee thinks the plan is risky.", "The committee thinks the plan is unreliable.", "The committee thinks the plan is questionable.", "The committee thinks the plan is unsound.", "The committee thinks the plan is doubtful."], format: "sentence" }],
          explanation: "Dodgy is slang; choose a precise formal word.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "choosing-register.exam-tap",
          question: "Tap the word that slips out of the formal register.",
          text: "We are writing to request that the council [sorts] the broken streetlights.",
          explanation: "Sorts is informal; repairs fits the register.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Register", meaning: "The formality and kind of language chosen for a situation." }],
      points: [
        "Spectrum: intimate, casual, neutral, formal, frozen.",
        "Choose by audience, purpose and form.",
        "Lower: contractions, slang, phrasal verbs. Raise: Latin vocabulary, passive, impersonal it.",
        "Keep it consistent; shift only on purpose.",
      ],
      mistakes: ["Don't slip into slang in formal writing.", "Don't be stiffly formal with young or familiar audiences."],
      examTips: ["Register is assessed in every IGCSE directed writing task."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "choosing-register.p-register",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which register suits a letter applying for a work placement?",
      "options": [
        {
          "text": "Frozen legal language",
          "feedback": "Too stiff."
        },
        {
          "text": "Formal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Slang",
          "feedback": "Inappropriate."
        },
        {
          "text": "Casual",
          "feedback": "Too relaxed."
        }
      ]
    },
    {
      "id": "choosing-register.p-tap-slip",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that slips out of the formal register.",
      "text": "We request that the council [fixes up] the damaged playground.",
      "explanation": "Fixes up is informal; repairs suits the register.",
      "form": "tap"
    },
    {
      "id": "choosing-register.p-sort-register",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which register is each sentence?",
      "columns": [
        "Casual",
        "Neutral",
        "Formal"
      ],
      "rows": [
        {
          "label": "Trip's off, gutted!",
          "answer": [
            0
          ]
        },
        {
          "label": "The trip has been cancelled.",
          "answer": [
            1
          ]
        },
        {
          "label": "We regret to inform you that the excursion has been cancelled.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Register spectrum.",
      "form": "table"
    },
    {
      "id": "choosing-register.p-short-shift",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When can a deliberate shift in register work well? Give an example. [2]",
      "modelAnswer": "When it creates warmth, humour or closeness, e.g. a brief informal aside in a formal speech.\nAn example, e.g. a head teacher saying \"You lot were brilliant\" at the end of a formal speech.",
      "form": "short"
    },
    {
      "id": "choosing-register.p-write-registers",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the same news (your football team won the final) in three registers: a text to a friend, a school newsletter line and a formal letter to the mayor. [4]",
      "modelAnswer": "The text is casual (contractions, informal words).\nThe newsletter line is neutral and clear.\nThe letter is formal (full forms, polite, precise vocabulary).\nThe same news is kept in all three.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
