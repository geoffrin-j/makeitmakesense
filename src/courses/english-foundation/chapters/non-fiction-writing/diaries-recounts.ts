import type { Topic } from "../../schema";

export const diariesRecounts: Topic = {
  id: "diaries-recounts",
  title: "Diaries and recounts",
  summary: "Writing about real events in order: recounts (a trip, an event) with an orientation, events in time order and a closing comment, and diary entries with a personal voice, feelings and reflection.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two pieces about the same school trip:\n(a) \"We went to the museum. Then we went home.\"\n(b) \"Dear Diary, today was the best trip ever, until I lost my lunch to a seagull…\""],
      question: {
        kind: "mcq",
        id: "diaries-recounts.hook",
        question: "What does (b) have that (a) lacks?",
        options: [
          { text: "A personal voice, feelings and a detail that makes it come alive", correct: true, feedback: "Yes. A diary shares how the writer felt, not just what happened." },
          { text: "It's in the future tense", feedback: "Both are in the past tense." },
          { text: "Nothing", feedback: "(a) is a bare list; (b) has personality." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Recount and diary",
      statement: "A recount retells real events in time order: an orientation (who, where, when), the events, and a closing comment. A diary entry is a personal recount written for yourself: first person, informal, with feelings and reflection.",
    },
    {
      type: "chat",
      messages: [
        "**Recount features:** past tense, first or third person, time connectives (first, after that, by lunchtime, finally), specific details (names, places, times) and a closing comment (\"It was a day I'll never forget\").",
        "**Diary features:** a date or \"Dear Diary\", I, an informal and honest voice, feelings (\"I was furious\"), reflection on what it meant (\"Maybe I was wrong…\"), and sometimes questions to yourself.",
        "Don't include every moment: choose the events that matter and add detail to them.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "diaries-recounts.orientation",
        question: "Which is the best opening for a recount of a sports day?",
        options: [
          { text: "Last Friday, the whole of Year 7 gathered on the field at Hillside School for sports day.", correct: true, feedback: "Yes. It answers who, when and where: a clear orientation." },
          { text: "Then I ran.", feedback: "That's in the middle of the events." },
          { text: "Sport is good for you.", feedback: "That's an opinion, not a recount opening." },
          { text: "Tomorrow will be fun.", feedback: "Recounts are about the past." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A diary entry reads: \"The bus departed at 08:15. Subsequently, the participants arrived at the venue.\""],
      question: {
        kind: "mcq",
        id: "diaries-recounts.register",
        question: "What's wrong?",
        options: [
          { text: "It's far too formal and has no feelings for a diary", correct: true, feedback: "Yes. A diary is informal and personal: \"We finally got on the bus, and I grabbed the back seat.\"" },
          { text: "It's in the past tense", feedback: "Diaries are usually in the past tense." },
          { text: "It's too short", feedback: "The register is the issue." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Turn these notes into a diary entry: \"Saturday. Cooked dinner for family first time. Burnt rice. Everyone ate it anyway.\"",
      steps: [
        "Open with the date or Dear Diary.",
        "Tell the events in order, with feelings.",
        "End with a reflection.",
      ],
      answer: "Saturday\nDear Diary,\nToday I cooked dinner for everyone for the first time. I was so nervous that I forgot the rice until the smoke alarm went off. I wanted the floor to swallow me, but Dad just laughed, and everyone ate every grain. Maybe it's not about being perfect.",
    },
    {
      type: "explain-it",
      id: "diaries-recounts.teach",
      prompt: "Teach it: how is a diary entry different from a recount for a school newsletter?",
      modelAnswer:
        "Both retell real events in time order, in the past tense. A newsletter recount is for readers, so it is more formal, gives a clear orientation of who, where and when, and ends with a closing comment. A diary is written for yourself, so it is informal and in the first person, and it focuses on feelings and reflection about what happened.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "diaries-recounts.exam-sort",
          question: "Which part of a recount is each sentence?",
          columns: ["Orientation", "Event", "Closing comment"],
          rows: [
            { label: "On Monday, our class visited the city zoo.", answer: [0] },
            { label: "After lunch, a keeper let us feed the giraffes.", answer: [1] },
            { label: "It was the most exciting trip of the year.", answer: [2] },
          ],
          explanation: "Who/when/where → orientation; what happened → events; a final thought → closing comment.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "diaries-recounts.exam-tap",
          question: "Tap the two time connectives.",
          text: "[First], we checked in at the hotel. [Later], we explored the old town.",
          explanation: "First and later show the order of events.",
        },
        {
          format: "writing",
          kind: "written",
          id: "diaries-recounts.exam-write",
          question: "Write a diary entry (5–6 sentences) about a day when something went wrong but ended well. [4]",
          modelAnswer: "Uses diary features: a date or Dear Diary, the first person and an informal voice.\nTells the events in time order using time connectives.\nShows the writer's feelings at different points.\nEnds with a reflection on what the day meant.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Recount", meaning: "A retelling of real events in time order." },
        { term: "Orientation", meaning: "The opening that says who, where and when." },
      ],
      points: [
        "Recount: orientation → events in order → closing comment.",
        "Past tense, time connectives, specific details.",
        "Diary: date, I, informal, feelings, reflection.",
        "Choose the events that matter and develop them.",
      ],
      mistakes: ["Don't list every moment (\"then… then… then…\").", "Don't write a diary in formal language."],
      examTips: ["Journals and diary entries can be set as IGCSE writing tasks: keep the voice personal."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "diaries-recounts.p-dr-person",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which person is a diary usually written in?",
      "options": [
        {
          "text": "The first person (I)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The second person (you)",
          "feedback": "Diaries are about the writer."
        },
        {
          "text": "No person",
          "feedback": "Diaries are personal."
        },
        {
          "text": "The third person (she)",
          "feedback": "That's a biography or story."
        }
      ]
    },
    {
      "id": "diaries-recounts.p-dr-closing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a closing comment for a recount of a school trip?",
      "options": [
        {
          "text": "On Friday, we went to the castle.",
          "feedback": "That's the orientation."
        },
        {
          "text": "Then we had lunch.",
          "feedback": "That's an event."
        },
        {
          "text": "Everyone agreed it was the best trip of the year.",
          "correct": true,
          "feedback": "Yes. A final comment rounds off the recount."
        },
        {
          "text": "Castles are old.",
          "feedback": "Not part of the recount."
        }
      ]
    },
    {
      "id": "diaries-recounts.p-dr-reflect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence adds reflection to a diary entry?",
      "options": [
        {
          "text": "Looking back, I should have told the truth straight away.",
          "correct": true,
          "feedback": "Yes. Reflection thinks about what an event meant."
        },
        {
          "text": "I got up at seven.",
          "feedback": "An event, not reflection."
        },
        {
          "text": "The bus was late.",
          "feedback": "An event."
        },
        {
          "text": "It was Tuesday.",
          "feedback": "A date or setting detail."
        }
      ]
    },
    {
      "id": "diaries-recounts.p-write-recount",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the opening (orientation) of a recount of a birthday party (2 sentences). [3]",
      "modelAnswer": "Says who was involved.\nSays where it took place.\nSays when it happened.",
      "form": "writing"
    },
    {
      "id": "diaries-recounts.p-write-diary",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a diary entry (4–5 sentences) about your first day at a new school. [4]",
      "modelAnswer": "Uses diary features: a date or Dear Diary, first person, informal voice.\nTells events in time order.\nShows the writer's feelings at different points.\nEnds with a reflection on the day.",
      "form": "writing"
    },
    {
      "id": "diaries-recounts.p-write-two",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write two short versions of the same event (a power cut at home): a recount for a school newsletter (3 sentences) and a diary entry (3 sentences). [5]",
      "modelAnswer": "The recount has an orientation and events in time order.\nThe recount uses a more formal, factual tone.\nThe diary uses the first person and an informal voice.\nThe diary shows feelings or reflection.\nThe two versions are clearly different in register.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
