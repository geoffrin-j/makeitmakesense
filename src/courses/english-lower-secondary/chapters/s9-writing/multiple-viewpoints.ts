import type { Topic } from "../../schema";

export const multipleViewpoints: Topic = {
  id: "multiple-viewpoints",
  title: "Writing multiple viewpoints",
  summary: "Writing the same events from several perspectives: distinct voices for each narrator, what each knows and misreads, creating dramatic irony, and organising multi-perspective writing so readers stay oriented.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story about a school prize-giving is told three times: by the winner, by the runner-up, and by the teacher who chose the winner."],
      question: {
        kind: "mcq",
        id: "multiple-viewpoints.hook",
        question: "What does telling it three ways add?",
        options: [
          { text: "Each sees the same event differently, revealing feelings and facts the others miss", correct: true, feedback: "Yes. Multiple viewpoints turn one event into a puzzle the reader assembles." },
          { text: "Nothing: it's repetitive", feedback: "Done well, each version adds something new." },
          { text: "It changes the event", feedback: "The event stays; the perspective changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Each narrator needs:** a distinct voice (vocabulary, rhythm, concerns), their own knowledge and blind spots, and their own reason to see events their way.",
        "**Dramatic irony:** when one narrator reveals what another doesn't know, readers understand more than any single character.",
        "**Orientation:** label sections with names or headings, and give each voice a quick, recognisable signature.",
      ],
    },
    {
      type: "name-it",
      term: "Multiple viewpoints",
      statement: "Multi-perspective writing tells events through more than one narrator. Each needs a distinct voice, limited knowledge and personal motives, so that together they reveal more than any one view, create dramatic irony, and let readers judge. Clear labels keep readers oriented.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "multiple-viewpoints.irony",
        question: "The winner thinks she won fairly; the teacher's section reveals she was chosen partly out of sympathy. What is created?",
        options: [
          { text: "Dramatic irony: readers know something the winner doesn't", correct: true, feedback: "Yes. It complicates how we feel about her victory." },
          { text: "A cliffhanger", feedback: "Not exactly." },
          { text: "A flashback", feedback: "Not necessarily." },
          { text: "Nothing", feedback: "The gap in knowledge creates irony." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Don't retell everything:** each section should add new information or a new angle. Start each narrator at the moment where their view matters most.",
        "**Distinct voices:** a nervous runner-up might speak in rushing, self-doubting sentences; a teacher in measured, reflective ones.",
      ],
    },
    {
      type: "trap",
      messages: ["In a three-narrator story, all three sections sound exactly the same and repeat the same events in the same order."],
      question: {
        kind: "mcq",
        id: "multiple-viewpoints.same",
        question: "What's the problem?",
        options: [
          { text: "Identical voices and repeated events waste the technique: each narrator should sound different and add something new", correct: true, feedback: "Yes. Differences are the whole point." },
          { text: "Three narrators is too many", feedback: "Three can work if each is distinct." },
          { text: "Nothing", feedback: "It's repetitive and flat." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a two-voice account of a broken vase: a child who broke it, and a grandmother who saw it happen.",
      steps: [
        "Child: panicked, short sentences; tries to hide it; thinks no one saw.",
        "Grandmother: calm, reflective; saw everything; remembers breaking a vase herself as a girl.",
        "Irony: readers know Grandma saw, so the child's hiding is tense and touching; her section reveals her kindness.",
      ],
      answer: "Section 1 (child): frantic, short sentences as he hides the pieces, sure no one saw. Section 2 (grandmother): calm and reflective; she watched it happen and remembers doing the same at his age, so she decides to wait for him to tell her. The irony makes the ending warm rather than tense.",
    },
    {
      type: "explain-it",
      id: "multiple-viewpoints.teach",
      prompt: "Teach it: what makes multi-perspective writing effective?",
      modelAnswer:
        "Each narrator needs a distinct voice, their own knowledge and blind spots, and their own motives, so they see events differently. Each section should add something new rather than retell the same events. The gaps between what narrators know create dramatic irony and let readers judge. Clear labels or headings and recognisable voices keep readers oriented.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "multiple-viewpoints.exam-sort",
          question: "Which narrator is each line most likely from? (A lost-dog story)",
          columns: ["The owner", "The dog", "The neighbour who found it"],
          rows: [
            { label: "\"That smell! Bacon! I'll just follow it for a minute…\"", answer: [1] },
            { label: "\"I've checked every street twice. Where is she?\"", answer: [0] },
            { label: "\"A muddy dog on my doorstep at midnight. Lovely.\"", answer: [2] },
          ],
          explanation: "Distinct voices and concerns.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "multiple-viewpoints.exam-tap",
          question: "Tap the line that creates dramatic irony (the reader knows the gift is from Kofi).",
          text: "AMA: [\"It's from someone who doesn't even know me,\"] she said, opening Kofi's card.",
          explanation: "Readers know the sender knows her well.",
        },
        {
          format: "writing",
          kind: "written",
          id: "multiple-viewpoints.exam-write",
          question: "Write two short sections (3 sentences each) describing the same football match from two different viewpoints. [5]",
          modelAnswer: "Each section is clearly labelled or identified.\nThe first narrator has a distinct voice and perspective.\nThe second narrator has a clearly different voice and perspective.\nEach section adds new information or feeling rather than repeating.\nTogether the sections reveal more than either alone."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Multi-perspective narrative", meaning: "A story told through more than one narrator." }],
      points: [
        "Distinct voice, knowledge and motives for each narrator.",
        "Each section adds something new.",
        "Gaps between narrators create dramatic irony.",
        "Label sections; make voices recognisable.",
      ],
      mistakes: ["Don't make every narrator sound the same.", "Don't retell identical events."],
      examTips: ["Two contrasting voices can make a short composition stand out."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "multiple-viewpoints.p-irony",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "One narrator thinks she won fairly; another narrator reveals she didn't. This creates:",
      "options": [
        {
          "text": "a flashback only",
          "feedback": "Not necessarily."
        },
        {
          "text": "dramatic irony",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a rhyme scheme",
          "feedback": "No."
        },
        {
          "text": "a fragment",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "multiple-viewpoints.p-orient",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How can a writer keep readers oriented in a three-narrator story?",
      "options": [
        {
          "text": "Switch narrators mid-sentence",
          "feedback": "Confusing."
        },
        {
          "text": "Make all voices identical",
          "feedback": "No."
        },
        {
          "text": "Label sections and give each narrator a distinct voice",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Use no labels",
          "feedback": "Confusing."
        }
      ]
    },
    {
      "id": "multiple-viewpoints.p-short-voices",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should each narrator in a multi-perspective story have a distinct voice? [2]",
      "modelAnswer": "So readers can tell who is speaking.\nDifferent voices reveal different personalities and views of events.",
      "form": "short"
    },
    {
      "id": "multiple-viewpoints.p-short-plan",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Plan a two-narrator account of a forgotten birthday: what each narrator knows and how dramatic irony arises. [3]",
      "modelAnswer": "Narrator 1 (the birthday person) feels hurt and believes everyone forgot.\nNarrator 2 (a friend) reveals a surprise party is being planned.\nThe gap creates dramatic irony: readers know what Narrator 1 doesn't.",
      "form": "short"
    },
    {
      "id": "multiple-viewpoints.p-write-two",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the same moment (a dropped tray in a canteen) from two viewpoints, 2 sentences each. [4]",
      "modelAnswer": "Labels or identifies each viewpoint.\nThe first narrator has a distinct voice and feeling.\nThe second has a clearly different voice and feeling.\nEach adds something new.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
