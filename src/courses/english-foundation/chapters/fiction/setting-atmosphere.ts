import type { Topic } from "../../schema";

export const settingAtmosphere: Topic = {
  id: "setting-atmosphere",
  title: "Setting and atmosphere",
  summary: "Where and when a story happens, and the mood that creates: how writers use the senses, weather, light and word choice to build atmosphere.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"Sunlight poured through the window, and somewhere a radio played.\"\n(b) \"A single bulb flickered, and somewhere water dripped.\""],
      question: {
        kind: "mcq",
        id: "setting-atmosphere.hook",
        question: "Which room feels unsettling?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. Flickering light and dripping water in an unseen place create tension." },
          { text: "(a)", feedback: "Sunlight and music feel warm and safe." },
          { text: "Neither", feedback: "The details clearly shape the mood." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Setting and atmosphere",
      statement: "The setting is where and when a story takes place. The atmosphere (mood) is the feeling the setting creates, built through details of light, weather, sound and the senses, and through word choice.",
    },
    {
      type: "chat",
      messages: [
        "Writers build atmosphere with:\n**Senses:** what can be seen, heard, smelt, felt, tasted.\n**Light and weather:** fog, storms and darkness for tension; sunshine for calm.\n**Word choice:** creaking, looming, shadowy vs glowing, gentle, sparkling.\n**Pathetic fallacy:** weather that matches the characters' feelings (rain at a funeral).",
        "Setting can also reveal character: a spotless, silent house suggests someone very controlled; a cluttered, colourful one suggests warmth or chaos.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "setting-atmosphere.mood",
        question: "\"Mist clung to the gravestones, and an owl screeched somewhere in the dark.\" What atmosphere is created?",
        options: [
          { text: "Eerie and frightening", correct: true, feedback: "Yes. Mist, graves, darkness and a screech build fear." },
          { text: "Joyful and lively", feedback: "Nothing here is cheerful." },
          { text: "Calm and relaxing", feedback: "The screech and graveyard prevent calm." },
          { text: "Busy and noisy", feedback: "It's quiet except for one eerie sound." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["As the hero hears terrible news, \"rain hammered on the window and the sky turned black\"."],
      question: {
        kind: "mcq",
        id: "setting-atmosphere.pathetic",
        question: "What is the weather doing?",
        options: [
          { text: "Reflecting the character's feelings: this is pathetic fallacy", correct: true, feedback: "Yes. The storm mirrors his shock and grief." },
          { text: "Just telling us the weather report", feedback: "In fiction, weather often does more: it echoes emotions." },
          { text: "Showing the time of day", feedback: "The darkness here is emotional, not just time." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How does the writer create a peaceful atmosphere? \"Waves lapped softly at the shore. Gulls drifted overhead, and the warm sand glowed gold in the evening light.\"",
      steps: [
        "Sound: \"lapped softly\" is gentle and quiet.",
        "Movement: \"drifted\" is slow and relaxed.",
        "Light and colour: \"glowed gold\" and \"warm\" give warmth and beauty.",
      ],
      answer: "The gentle sound of waves that \"lapped softly\", the slow movement of gulls that \"drifted\" and the warm light that \"glowed gold\" combine to create a calm, peaceful atmosphere.",
    },
    {
      type: "explain-it",
      id: "setting-atmosphere.teach",
      prompt: "Teach it: what is pathetic fallacy, and why do writers use it?",
      modelAnswer:
        "Pathetic fallacy is when the weather or surroundings reflect a character's feelings, such as a storm breaking as a character becomes furious, or sunshine on a happy day. Writers use it to strengthen the mood and make the reader feel the character's emotions more intensely, without having to state them directly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "setting-atmosphere.exam-tap",
          question: "Tap the word that most creates a threatening atmosphere.",
          text: "The abandoned factory [loomed] over the empty street.",
          explanation: "Loomed suggests something huge and menacing appearing over you.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "setting-atmosphere.exam-sort",
          question: "Which atmosphere does each detail create?",
          columns: ["Tense", "Peaceful", "Joyful"],
          rows: [
            { label: "Footsteps echoed in the empty corridor.", answer: [0] },
            { label: "A breeze stirred the long grass.", answer: [1] },
            { label: "Music, laughter and fireworks filled the square.", answer: [2] },
          ],
          explanation: "Echoing footsteps unsettle; a gentle breeze calms; music and fireworks celebrate.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "setting-atmosphere.exam-short",
          question: "\"The kitchen smelt of fresh bread, and the old stove glowed in the corner.\" What atmosphere is created and how? [2]",
          modelAnswer: "A warm, cosy and welcoming atmosphere.\nThe smell of \"fresh bread\" and the stove that \"glowed\" appeal to the senses and suggest warmth, comfort and home.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Setting", meaning: "Where and when a story takes place." },
        { term: "Atmosphere (mood)", meaning: "The feeling a setting creates." },
        { term: "Pathetic fallacy", meaning: "Weather or surroundings reflecting a character's feelings." },
      ],
      points: [
        "Built through the senses, light, weather, sound and word choice.",
        "Settings can reveal character.",
        "Name the atmosphere precisely: eerie, tense, oppressive, peaceful, festive.",
      ],
      mistakes: ["Don't just describe the setting: say what mood it creates and how."],
      examTips: ["In descriptive writing, choose your atmosphere first, then pick every detail to build it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "setting-atmosphere.p-pathetic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "As the hero wins, \"the clouds parted and sunlight flooded the stadium.\" This is:",
      "options": [
        {
          "text": "A cliffhanger",
          "feedback": "Not a tense ending."
        },
        {
          "text": "Pathetic fallacy",
          "correct": true,
          "feedback": "Yes. Weather mirrors the triumph."
        },
        {
          "text": "A simile",
          "feedback": "No like or as."
        },
        {
          "text": "A flashback",
          "feedback": "No time jump."
        }
      ]
    },
    {
      "id": "setting-atmosphere.p-tap-mood",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that most creates a gloomy atmosphere.",
      "text": "Grey rain [dripped] from the bare trees onto the empty playground.",
      "explanation": "Dripping rain (with grey, bare and empty) creates gloom; dripped carries the dreary sound.",
      "form": "tap"
    },
    {
      "id": "setting-atmosphere.p-fix-mood",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"Lanterns glowed, music drifted from the square, and children laughed.\" Type one word for the atmosphere.",
      "fields": [
        {
          "answers": [
            "joyful",
            "festive",
            "happy",
            "cheerful",
            "lively",
            "celebratory"
          ],
          "format": "text"
        }
      ],
      "explanation": "A festive, joyful mood.",
      "form": "fix"
    },
    {
      "id": "setting-atmosphere.p-short-setting",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Mist hung over the marsh, and somewhere a bird cried out.\" Explain how the writer creates atmosphere. [3]",
      "modelAnswer": "The mist hides things, creating mystery and uncertainty.\nThe marsh is a lonely, wild setting.\nThe bird's sudden cry breaks the silence, adding an eerie, unsettling feeling.",
      "form": "short"
    },
    {
      "id": "setting-atmosphere.p-write-setting",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a paragraph (4–5 sentences) describing a setting that creates a tense atmosphere. [4]",
      "modelAnswer": "Creates a clear tense atmosphere.\nUses at least two senses.\nUses precise, mood-building vocabulary (e.g. looming, echoing).\nIncludes light or weather to add tension.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
