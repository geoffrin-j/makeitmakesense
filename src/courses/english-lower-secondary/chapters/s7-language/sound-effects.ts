import type { Topic } from "../../schema";

export const soundEffects: Topic = {
  id: "sound-effects",
  title: "Sound effects: assonance, sibilance and more",
  summary: "How the sounds of words create effects: alliteration, assonance, sibilance, plosives, onomatopoeia and rhythm, and how to explain the effect rather than just naming the device.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Read aloud: \"The snake slid silently through the long, soft grass.\""],
      question: {
        kind: "mcq",
        id: "sound-effects.hook",
        question: "What do the repeated s sounds do?",
        options: [
          { text: "They make a hissing, smooth sound that echoes the snake's movement", correct: true, feedback: "Yes. The sound matches the sense: that's the point of sound devices." },
          { text: "Nothing: it's a coincidence", feedback: "Writers choose sounds deliberately." },
          { text: "They make it rhyme", feedback: "There's no rhyme here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Alliteration:** repeated first consonant sounds (*bitter, biting breeze*). **Sibilance:** repeated s, sh or soft c sounds; it can be soothing (whispers) or sinister (hissing). **Assonance:** repeated vowel sounds inside words (*the low moan of the old road*); long vowels slow the pace.",
        "**Plosives** are hard sounds made with a burst: b, p, d, t, k, g. They can sound harsh, angry or violent (*the guns pounded, battered, tore*). **Onomatopoeia:** words that imitate sounds (*crackle, thud*).",
      ],
    },
    {
      type: "name-it",
      term: "Sound devices",
      statement: "Sound devices are patterns of sound chosen for effect: alliteration (first consonants), sibilance (s sounds), assonance (vowel sounds), plosives (hard b, p, d, t, k, g), onomatopoeia and rhythm. The sound usually reinforces the meaning or mood.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sound-effects.plosive",
        question: "\"Bombs burst, buildings buckled and the ground split apart.\" What is the main effect of the b and t sounds?",
        options: [
          { text: "Harsh plosives echo the violent explosions", correct: true, feedback: "Yes. The hard bursts of sound mirror the bursts of the bombs." },
          { text: "They create a calm, gentle mood", feedback: "Plosives are harsh, not gentle." },
          { text: "They make it rhyme", feedback: "There's no rhyme." },
          { text: "They slow the pace down", feedback: "Short hard sounds speed it up." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Explain, don't just spot.** \"There is alliteration\" earns little. Say what the sound is like and how it links to the meaning: \"the harsh plosives in 'bombs burst' imitate the explosions, making the attack feel loud and violent.\"",
        "The same device can create different effects: sibilance can be a lullaby or a threat. Always read the context.",
      ],
    },
    {
      type: "trap",
      messages: ["\"The sea sighed softly against the shore.\" A student says the sibilance is sinister."],
      question: {
        kind: "mcq",
        id: "sound-effects.context",
        question: "Is that the best reading?",
        options: [
          { text: "No: with sighed and softly the sibilance sounds gentle and soothing, like the sea", correct: true, feedback: "Yes. The same device changes effect with context." },
          { text: "Yes: sibilance is always sinister", feedback: "It depends on the words around it." },
          { text: "There's no sibilance", feedback: "Sea, sighed, softly, shore: lots of s sounds." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Identify and explain the sound device: \"The cold, slow, lonely road rolled on and on.\"",
      steps: [
        "Repeated long o sounds: cold, slow, lonely, road, rolled, on.",
        "That's assonance. Long vowels take longer to say.",
        "Effect: the line feels slow and drawn out, like the endless road and the loneliness.",
      ],
      answer: "The assonance of the long o sounds (cold, slow, road, rolled) slows the line down, making the journey feel endless and lonely.",
    },
    {
      type: "explain-it",
      id: "sound-effects.teach",
      prompt: "Teach it: how should you write about a sound device so that it earns marks?",
      modelAnswer:
        "Name the device and quote the words, then describe what the sound is like (harsh, soft, slow, hissing) and link it to the meaning or mood. For example, harsh plosives in a battle scene imitate the violence. Remember that the same device, like sibilance, can be soothing in one context and sinister in another.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sound-effects.exam-sort",
          question: "Which device is it?",
          columns: ["Sibilance", "Assonance", "Plosives", "Onomatopoeia"],
          rows: [
            { label: "the soft swish of silk", answer: [0] },
            { label: "the deep green sea", answer: [1] },
            { label: "the door banged and the pots clattered", answer: [3] },
            { label: "beat back the brutal tide", answer: [2] },
          ],
          explanation: "s sounds = sibilance; repeated ee = assonance; banged/clattered imitate sounds; b and t bursts = plosives.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sound-effects.exam-tap",
          question: "Tap the two onomatopoeic words.",
          text: "The fire [crackled] in the grate as the kettle began to [hiss].",
          explanation: "Crackled and hiss imitate the sounds.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sound-effects.exam-short",
          question: "\"Whispers slithered through the silent classroom.\" Explain the effect of the sibilance. [2]",
          modelAnswer: "The repeated s sounds imitate whispering and the hiss of something slithering.\nTogether with slithered, they make the whispers sound secretive and sinister.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Sibilance", meaning: "Repeated s, sh or soft c sounds." },
        { term: "Assonance", meaning: "Repeated vowel sounds in nearby words." },
        { term: "Plosives", meaning: "Hard sounds made with a burst: b, p, d, t, k, g." },
      ],
      points: [
        "Also: alliteration (first consonants), onomatopoeia, rhythm.",
        "Explain: what the sound is like + how it links to meaning or mood.",
        "Context decides the effect (soothing vs sinister sibilance).",
      ],
      mistakes: ["Don't just name a device: explain its effect."],
      examTips: ["Read the line aloud in your head: describe what you hear."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sound-effects.p-sibilance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The snake slipped silently into the stream.\" Which sound device is most obvious?",
      "options": [
        {
          "text": "Sibilance",
          "correct": true,
          "feedback": "Yes. Repeated s sounds."
        },
        {
          "text": "Onomatopoeia",
          "feedback": "No word imitates a sound."
        },
        {
          "text": "Plosives",
          "feedback": "There are few hard sounds."
        },
        {
          "text": "Rhyme",
          "feedback": "No rhyme."
        }
      ]
    },
    {
      "id": "sound-effects.p-plosive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Bang! Bombs burst and buildings buckled.\" What is the effect of the plosives?",
      "options": [
        {
          "text": "Harsh, explosive sounds that mirror the violence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A calm, soothing mood",
          "feedback": "Plosives are harsh."
        },
        {
          "text": "They make it rhyme",
          "feedback": "No rhyme."
        },
        {
          "text": "A slow, sleepy pace",
          "feedback": "They're quick and sharp."
        }
      ]
    },
    {
      "id": "sound-effects.p-tap-ono",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two onomatopoeic words.",
      "text": "The rain [drummed] on the roof while the gutter [gurgled].",
      "explanation": "Drummed and gurgled imitate the sounds.",
      "form": "tap"
    },
    {
      "id": "sound-effects.p-sort-devices",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which device?",
      "columns": [
        "Alliteration",
        "Assonance",
        "Onomatopoeia"
      ],
      "rows": [
        {
          "label": "the cool blue moon",
          "answer": [
            1
          ]
        },
        {
          "label": "crunch",
          "answer": [
            2
          ]
        },
        {
          "label": "big bold banners",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Repeated first consonants, vowel sounds, sound words.",
      "form": "table"
    },
    {
      "id": "sound-effects.p-short-assonance",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"The slow, low moan of the foghorn rolled over the bay.\" Explain the effect of the assonance. [2]",
      "modelAnswer": "The repeated long o sounds slow the line down and sound like a drawn-out moan.\nThis creates a mournful, lonely atmosphere.",
      "form": "short"
    },
    {
      "id": "sound-effects.p-write-sound",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write 3–4 sentences describing a thunderstorm using at least two sound devices. [4]",
      "modelAnswer": "Describes a thunderstorm vividly.\nUses one sound device (e.g. onomatopoeia).\nUses a second, different sound device (e.g. plosives or sibilance).\nThe sounds match the mood of the scene.",
      "form": "writing"
    },
    {
      "id": "sound-effects.p-st-poem",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the lines.\n\"Hiss and whisper, the sea at night,\nslides its silver over sand.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "sound-effects.p-st-poem-1",
          "question": "Which device?",
          "columns": [
            "Sibilance",
            "Onomatopoeia",
            "Personification"
          ],
          "rows": [
            {
              "label": "Hiss",
              "answer": [
                1
              ]
            },
            {
              "label": "slides its silver over sand",
              "answer": [
                0
              ]
            },
            {
              "label": "the sea… whisper",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three devices together.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "sound-effects.p-st-poem-2",
          "question": "What mood do the s sounds create here?",
          "options": [
            {
              "text": "Frightening",
              "feedback": "Not here."
            },
            {
              "text": "Excited",
              "feedback": "No."
            },
            {
              "text": "Angry",
              "feedback": "No."
            },
            {
              "text": "Gentle and calm",
              "correct": true,
              "feedback": "Yes. With whisper and slides, they're soothing."
            }
          ]
        },
        {
          "kind": "written",
          "id": "sound-effects.p-st-poem-3",
          "question": "Explain how the sounds link to the meaning. [2]",
          "modelAnswer": "The soft s sounds imitate the hiss of waves sliding over sand.\nThis makes the sea seem gentle and quiet at night.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
