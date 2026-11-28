import type { Topic } from "../../schema";

export const soundDevices: Topic = {
  id: "sound-devices",
  title: "Sound: alliteration, onomatopoeia and rhyme",
  summary: "How sounds add meaning: repeated first sounds, words that imitate sounds, sibilance and rhyme, and how to explain their effect in prose and poetry.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Read aloud: \"The snake slid silently through the sand.\""],
      question: {
        kind: "mcq",
        id: "sound-devices.hook",
        question: "What do you notice about the sounds?",
        options: [
          { text: "Lots of repeated s sounds, like a snake's hiss", correct: true, feedback: "Yes. The repeated s sounds echo the snake's hiss and its smooth, quiet movement." },
          { text: "Nothing special", feedback: "Say it aloud: the s sounds stand out." },
          { text: "It rhymes", feedback: "There's no rhyme; the repetition is in the s sounds." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Sound devices",
      statement: "Alliteration repeats the same first sound in nearby words (silent, slippery snake). Onomatopoeia uses words that sound like what they describe (buzz, crash). Rhyme repeats end sounds (night, light).",
    },
    {
      type: "chat",
      messages: [
        "**Alliteration** draws attention and can match the mood: hard sounds (b, d, k, p, t) feel harsh or forceful: \"the **b**rutal **b**attle\"; soft sounds (l, m, s) feel gentle: \"**l**ullaby, **l**ovely **l**ake\". Repeated s sounds have their own name: **sibilance**.",
        "**Onomatopoeia** lets the reader hear the scene: \"The rain **pattered**. Thunder **boomed**. A door **creaked**.\"",
        "**Rhyme** links words and gives rhythm and memorability, as in poems, songs and slogans.",
        "**Assonance** repeats a vowel sound inside nearby words: \"the s**o**ft, sl**ow** gl**ow** of the r**oa**d\". Long vowel sounds (oh, oo, ay) can slow a line down and make it feel calm or sad; short ones (i, e) can feel quick and sharp.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sound-devices.which",
        question: "Which line uses onomatopoeia?",
        options: [
          { text: "The bees buzzed in the lavender.", correct: true, feedback: "Yes. Buzzed sounds like the noise bees make." },
          { text: "The beautiful bees were busy.", feedback: "That's alliteration (b)." },
          { text: "The bees were like tiny planes.", feedback: "That's a simile." },
          { text: "The bees flew to the trees.", feedback: "That's a rhyme (bees/trees)." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses alliteration, 'cold, cruel city'. This makes it flow.\""],
      question: {
        kind: "mcq",
        id: "sound-devices.flow",
        question: "How could the explanation be better?",
        options: [
          { text: "Say what the sound adds: the hard c sounds feel harsh, matching how unkind and unwelcoming the city is", correct: true, feedback: "Yes. Link the sound to the meaning and mood. \"Makes it flow\" is too vague." },
          { text: "Call it onomatopoeia instead", feedback: "It's alliteration; the explanation needs to be specific." },
          { text: "Nothing: flow is enough", feedback: "Examiners want the effect linked to meaning." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect: \"Crash! The waves smashed against the rocks.\"",
      steps: [
        "Identify: onomatopoeia (Crash!, smashed).",
        "Sound: loud, sudden, harsh sounds.",
        "Effect: the reader can almost hear the violent impact, which makes the sea feel powerful and dangerous, and the exclamation adds shock.",
      ],
      answer: "The onomatopoeia \"Crash!\" and \"smashed\" lets the reader hear the waves' violent impact, making the sea seem powerful and dangerous.",
    },
    {
      type: "explain-it",
      id: "sound-devices.teach",
      prompt: "Teach it: how can alliteration create different moods? Give two examples.",
      modelAnswer:
        "The sounds that are repeated affect the mood. Hard sounds like b, d and k can feel harsh or aggressive, as in \"the dark, deadly dungeon\", which makes the place feel threatening. Soft sounds like l, m and s can feel gentle and calm, as in \"the lazy, lapping lake\", which creates a peaceful mood.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sound-devices.exam-sort",
          question: "Which sound device is it?",
          columns: ["Alliteration", "Onomatopoeia", "Rhyme"],
          rows: [
            { label: "The fire crackled and hissed.", answer: [1] },
            { label: "Big black bears bounded by.", answer: [0] },
            { label: "The cat sat on the mat.", answer: [2] },
          ],
          explanation: "Crackled and hissed imitate sounds; repeated b sounds; cat/sat/mat rhyme.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sound-devices.exam-tap",
          question: "Tap the two words that imitate sounds.",
          text: "The old gate [creaked], and somewhere a dog [yelped] in the dark.",
          explanation: "Creaked and yelped are onomatopoeia.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sound-devices.exam-write",
          question: "\"The soft, silent snow settled on the sleeping street.\" Explain the effect of the sound in this sentence. [2]",
          modelAnswer: "The repeated soft s sounds (sibilance/alliteration) are quiet and gentle.\nThey match the hush of falling snow and the sleeping street, creating a calm, peaceful mood.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Alliteration", meaning: "Repeating the first sound in nearby words." },
        { term: "Sibilance", meaning: "Repeated s and sh sounds." },
        { term: "Assonance", meaning: "Repeated vowel sounds in nearby words (the cold, slow road)." },
        { term: "Onomatopoeia", meaning: "Words that sound like what they mean (buzz, crash)." },
        { term: "Rhyme", meaning: "Words with matching end sounds." },
      ],
      points: [
        "Hard sounds (b, d, k, p, t): harsh, forceful. Soft sounds (l, m, s): gentle, calm.",
        "Onomatopoeia lets the reader hear the scene.",
        "Link the sound to the meaning and mood.",
      ],
      mistakes: ["Don't write \"it makes it flow\" or \"it sounds good\"."],
      examTips: ["Read quotations aloud in your head: ask what the sound adds to the meaning."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sound-devices.p-onomatopoeia",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is onomatopoeia?",
      "options": [
        {
          "text": "bright",
          "feedback": "Not a sound word."
        },
        {
          "text": "table",
          "feedback": "Not a sound word."
        },
        {
          "text": "sizzle",
          "correct": true,
          "feedback": "Yes. It sounds like frying."
        },
        {
          "text": "happy",
          "feedback": "Not a sound word."
        }
      ]
    },
    {
      "id": "sound-devices.p-harsh",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The bitter, biting wind battered the beach.\" What do the repeated b sounds add?",
      "options": [
        {
          "text": "A soft, gentle mood",
          "feedback": "B sounds are hard."
        },
        {
          "text": "A rhyme scheme",
          "feedback": "It's alliteration."
        },
        {
          "text": "Hard, harsh sounds that match the violent, cold wind",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A list of facts",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sound-devices.p-sort-sound",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which sound device?",
      "columns": [
        "Alliteration",
        "Onomatopoeia",
        "Sibilance"
      ],
      "rows": [
        {
          "label": "Crack! The branch broke.",
          "answer": [
            1
          ]
        },
        {
          "label": "Peter's pet parrot",
          "answer": [
            0
          ]
        },
        {
          "label": "The sea sighed softly",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Sound words, repeated first sounds, repeated s sounds.",
      "form": "table"
    },
    {
      "id": "sound-devices.p-fix-sound",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"The bees ___ in the flowers.\" Type an onomatopoeic verb for the gap.",
      "fields": [
        {
          "answers": [
            "buzzed",
            "buzz",
            "hummed",
            "hum",
            "droned",
            "drone"
          ],
          "format": "text"
        }
      ],
      "explanation": "Buzzed or hummed imitates the sound.",
      "form": "fix"
    },
    {
      "id": "sound-devices.p-write-sound",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short description (3–4 sentences) of a busy kitchen using onomatopoeia and alliteration. [4]",
      "modelAnswer": "Describes a busy kitchen.\nUses at least two examples of onomatopoeia (e.g. sizzle, clatter).\nUses alliteration effectively.\nThe sounds help the reader imagine the scene.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
