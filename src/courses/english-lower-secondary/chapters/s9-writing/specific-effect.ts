import type { Topic } from "../../schema";

export const specificEffect: Topic = {
  id: "specific-effect",
  title: "Combining features for a specific effect",
  summary: "Bringing everything together for one deliberate effect (dread, nostalgia, outrage, wonder): choosing the effect, aligning vocabulary, imagery, sound, sentence structure, structure and voice to it, and reflecting on your choices.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Task: \"Write a description of a place you once loved that has now changed.\" The target effect: nostalgia mixed with loss."],
      question: {
        kind: "mcq",
        id: "specific-effect.hook",
        question: "What should guide every choice in the piece?",
        options: [
          { text: "The target effect: every word, image and sentence should create nostalgia and loss", correct: true, feedback: "Yes. When all features serve one effect, writing becomes powerful." },
          { text: "Using as many techniques as possible", feedback: "Quantity without purpose weakens the effect." },
          { text: "Making it as long as possible", feedback: "Length isn't the goal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Name the effect precisely:** not just *sad* but *nostalgic and quietly bitter*, or *dread that builds slowly*.",
        "**Align every layer:** **vocabulary** (soft, faded, once), **imagery** (light fading, empty swings), **sound** (long vowels, gentle sibilance), **sentences** (long, wistful; then a short, hard truth), **structure** (then and now, a returning image), **voice** (reflective first person).",
      ],
    },
    {
      type: "name-it",
      term: "Unified effect",
      statement: "A unified effect comes from aligning all the features of a piece (vocabulary, imagery, sound, sentence structure, overall structure and voice) to create one precisely named effect on the reader. Writers can then reflect on and explain how each choice contributes.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "specific-effect.align",
        question: "For a piece aiming at slowly building dread, which sentence choice fits best?",
        options: [
          { text: "Sentences that gradually shorten as the threat approaches", correct: true, feedback: "Yes. The rhythm tightens with the tension." },
          { text: "Jokes and exclamations", feedback: "They'd break the dread." },
          { text: "Long lists of colours", feedback: "Not aligned to dread." },
          { text: "Random sentence lengths", feedback: "Not controlled." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Check alignment while revising:** does any word, image or sentence pull against the effect? A cheerful adjective in a piece about loss might be deliberate contrast, or an accident.",
        "**Reflective commentary:** be ready to explain: *I used long, flowing sentences in the memory of summer, then a short sentence, \"It is a car park now.\", so the loss lands bluntly.*",
      ],
    },
    {
      type: "trap",
      messages: ["A description aiming for peaceful calm includes \"The waves smashed violently against the jagged, deadly rocks.\""],
      question: {
        kind: "mcq",
        id: "specific-effect.clash",
        question: "What's the problem?",
        options: [
          { text: "The violent language works against the intended calm effect", correct: true, feedback: "Yes. Unless it's a deliberate contrast, align every choice." },
          { text: "Rocks can't be described", feedback: "They can, to suit the mood." },
          { text: "Nothing", feedback: "It clashes with the intended effect." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a 200-word description of a childhood playground, now demolished, for the effect of nostalgia and loss.",
      steps: [
        "Structure: then (warm memory) → now (empty site) → a returning image (a single swing chain left on the fence).",
        "Language: warm, golden imagery and long sentences for the past; plain, cold words and short sentences for now.",
        "Voice: reflective first person; end on the image, not an explanation.",
      ],
      answer: "Then: long, golden sentences: the squeak of the swing, the smell of cut grass, Dad's hand on my back. Now: short, cold sentences: fences, gravel, a sign. Final image: one rusted swing chain still hooked on the fence, moving a little in the wind. No explanation: the image carries the loss.",
    },
    {
      type: "explain-it",
      id: "specific-effect.teach",
      prompt: "Teach it: how do you combine features to create a specific effect?",
      modelAnswer:
        "Name the exact effect you want, such as nostalgia mixed with loss, then align every layer of the writing to it: vocabulary, imagery, sound, sentence structure, overall structure and voice. Revise by checking whether any choice pulls against the effect, unless it's a deliberate contrast. You should be able to explain how each main choice contributes to the effect.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "specific-effect.exam-sort",
          question: "Which effect does each choice support?",
          columns: ["Dread", "Wonder", "Nostalgia"],
          rows: [
            { label: "Footsteps that stop when you stop", answer: [0] },
            { label: "A sky \"spilling with more stars than I had words for\"", answer: [1] },
            { label: "\"The kitchen still smells of her cardamom tea.\"", answer: [2] },
          ],
          explanation: "Choices align with an effect.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "specific-effect.exam-tap",
          question: "Tap the word that clashes with the peaceful effect.",
          text: "The lake lay still and silver, and the reeds [screamed] in the gentle breeze.",
          explanation: "Screamed breaks the calm.",
        },
        {
          format: "writing",
          kind: "written",
          id: "specific-effect.exam-write",
          question: "Write a short description (5–6 sentences) aiming for one named effect. Then write one sentence explaining two choices you made. [5]",
          modelAnswer: "Names a precise target effect.\nVocabulary and imagery consistently support the effect.\nSentence structure or sound is used deliberately for the effect.\nThe description is controlled and coherent.\nThe explanation identifies two specific choices and how they create the effect."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Unified effect", meaning: "One precise effect created by aligning all features of a piece." }],
      points: [
        "Name the effect precisely.",
        "Align vocabulary, imagery, sound, sentences, structure and voice.",
        "Revise for clashes (unless deliberate contrast).",
        "Be able to explain your choices.",
      ],
      mistakes: ["Don't let one careless word break the effect."],
      examTips: ["This is what top-band IGCSE descriptive and narrative writing looks like."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "specific-effect.p-align",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a piece aiming for slowly building dread, which choice fits?",
      "options": [
        {
          "text": "Random sentence lengths",
          "feedback": "Not controlled."
        },
        {
          "text": "Jokes",
          "feedback": "Break the mood."
        },
        {
          "text": "Bright colours and laughter",
          "feedback": "Wrong mood."
        },
        {
          "text": "Sentences that gradually shorten as the threat approaches",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "specific-effect.p-tap-clash",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that breaks the peaceful effect.",
      "text": "The meadow lay golden and still, and a [shrieking] wind crossed the grass.",
      "explanation": "Shrieking clashes with the calm.",
      "form": "tap"
    },
    {
      "id": "specific-effect.p-fix-calm",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace *smashed* to keep a peaceful effect: \"Waves smashed against the sand.\"",
      "fields": [
        {
          "answers": [
            "Waves lapped against the sand.",
            "Waves washed against the sand.",
            "Waves brushed against the sand.",
            "Waves rippled against the sand.",
            "Waves whispered against the sand.",
            "Waves slid against the sand.",
            "Waves stroked the sand.",
            "Waves lapped at the sand."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A gentle verb keeps the calm.",
      "form": "fix"
    },
    {
      "id": "specific-effect.p-short-explain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how sentence length, vocabulary and imagery could all support an effect of nostalgia. [3]",
      "modelAnswer": "Long, flowing sentences create a wistful, dreamy rhythm.\nSoft, warm vocabulary (golden, faded, once) evokes the past.\nImagery of fading light or old objects suggests time passing and loss.",
      "form": "short"
    },
    {
      "id": "specific-effect.p-write-effect",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe an empty railway platform at night (5 sentences) for an effect of loneliness, then explain one choice. [5]",
      "modelAnswer": "Creates a clear effect of loneliness.\nUses vocabulary that supports the effect.\nUses imagery or sound deliberately.\nUses sentence structure for effect.\nExplains one choice and how it creates loneliness.",
      "form": "writing"
    },
    {
      "id": "specific-effect.p-st-draft",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the draft (target effect: dread).\n\"The corridor was long. Bright posters smiled from the walls. Somewhere, a door clicked. The lights hummed. Then, silence.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "specific-effect.p-st-draft-1",
          "question": "Supports or weakens the dread?",
          "columns": [
            "Supports",
            "Weakens"
          ],
          "rows": [
            {
              "label": "a door clicked",
              "answer": [
                0
              ]
            },
            {
              "label": "Bright posters smiled",
              "answer": [
                1
              ]
            },
            {
              "label": "Then, silence.",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Align every choice.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "specific-effect.p-st-draft-2",
          "question": "How could the weakening detail be revised?",
          "options": [
            {
              "text": "Delete the corridor",
              "feedback": "No."
            },
            {
              "text": "\"Happy posters cheered.\"",
              "feedback": "Still cheerful."
            },
            {
              "text": "\"Torn posters curled from the walls.\"",
              "correct": true,
              "feedback": "Yes. It now supports the dread."
            },
            {
              "text": "Add a joke",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "specific-effect.p-st-draft-3",
          "question": "Explain how the final sentence supports the effect. [1]",
          "modelAnswer": "The short fragment after the sounds creates a sudden, uneasy silence that builds dread.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
