import type { Topic } from "../../schema";

export const readingPlayscripts: Topic = {
  id: "reading-playscripts",
  title: "Reading playscripts",
  summary: "Reading drama as a performance: what stage directions reveal, monologues, soliloquies and asides, dramatic irony, and how dialogue shows character and builds tension.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a play, the audience has just watched Ravi hide the missing money in his coat. His sister enters.\nPRIYA: Have you seen Dad's money, Ravi?\nRAVI: (smiling) What money?"],
      question: {
        kind: "mcq",
        id: "reading-playscripts.hook",
        question: "Why is this moment tense?",
        options: [
          { text: "We know Ravi has the money but Priya doesn't: that gap creates tension", correct: true, feedback: "Yes. That's dramatic irony: the audience knows more than a character." },
          { text: "Priya is shouting", feedback: "Nothing shows she shouts." },
          { text: "Ravi is innocent", feedback: "We saw him hide it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In drama there's no narrator, so everything comes through **dialogue**, **stage directions** and the audience's knowledge.",
        "**Stage directions** reveal a lot: *(smiling)* suggests Ravi is calm and sly, or enjoying the lie. Read them as carefully as the lines.",
      ],
    },
    {
      type: "name-it",
      term: "Dramatic irony",
      statement: "Dramatic irony is when the audience knows something a character doesn't, which creates tension, humour or sympathy. Other drama features are the monologue (one character speaking at length to others), the soliloquy (speaking their thoughts alone) and the aside (a remark only the audience hears).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reading-playscripts.aside",
        question: "MAYA: (to the audience) If they find out it was me, I'm finished. (To Ben) Lovely to see you! What is \"(to the audience)\" signalling?",
        options: [
          { text: "An aside: a private thought the other characters can't hear", correct: true, feedback: "Yes. It shares Maya's secret with us, creating dramatic irony." },
          { text: "A soliloquy", feedback: "A soliloquy is a longer speech when the character is alone." },
          { text: "A monologue to Ben", feedback: "The aside isn't spoken to Ben." },
          { text: "A mistake in the script", feedback: "It's a deliberate device." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Dialogue shows character:** short, sharp replies can show anger; interruptions show conflict or excitement; pauses (…) show hesitation; what a character avoids saying can matter most.",
        "**Imagine it performed:** how would the actor say this line? Where would they stand? Picturing the stage helps you analyse.",
      ],
    },
    {
      type: "trap",
      messages: ["A student skips all the stage directions because \"they aren't part of the story\"."],
      question: {
        kind: "mcq",
        id: "reading-playscripts.skip",
        question: "Why is that a mistake?",
        options: [
          { text: "Stage directions show actions, tone and feelings that change how lines are understood", correct: true, feedback: "Yes. \"I'm fine\" (cheerfully) and \"I'm fine\" (turning away, voice breaking) mean very different things." },
          { text: "It isn't a mistake", feedback: "Directions are part of the meaning." },
          { text: "Directions are only for the lighting team", feedback: "They guide the actors' performance too." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What does this show about the characters? MOTHER: Did you finish your homework? SON: (not looking up from his phone) Yeah. MOTHER: (quietly) Your teacher called today.",
      steps: [
        "The son's one-word reply and not looking up suggest he's avoiding her, or lying.",
        "The mother speaking quietly suggests she already knows the truth.",
        "Effect: dramatic tension: the audience senses a confrontation coming.",
      ],
      answer: "The son seems dismissive and possibly dishonest: he answers in one word without looking up. The mother's quiet line suggests she knows he's lying, which builds tension before a confrontation.",
    },
    {
      type: "explain-it",
      id: "reading-playscripts.teach",
      prompt: "Teach it: how do you analyse a scene from a play?",
      modelAnswer:
        "Read the stage directions closely, because they show actions, tone and feelings. Look at how the dialogue reveals character, for example through short replies, interruptions, pauses or what is left unsaid. Notice devices like dramatic irony, asides and soliloquies, and imagine the scene performed, thinking about how the audience would react.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "reading-playscripts.exam-sort",
          question: "Which drama device is described?",
          columns: ["Soliloquy", "Aside", "Dramatic irony", "Monologue"],
          rows: [
            { label: "Alone on stage, a character speaks her fears aloud.", answer: [0] },
            { label: "The audience knows the letter is fake; the king doesn't.", answer: [2] },
            { label: "A character makes a quick remark only the audience hears.", answer: [1] },
            { label: "A character gives a long speech to the jury.", answer: [3] },
          ],
          explanation: "Alone = soliloquy; audience-only remark = aside; audience knows more = dramatic irony; long speech to others = monologue.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "reading-playscripts.exam-tap",
          question: "Tap the stage direction that suggests the character is lying.",
          text: "TOM: I was at home all night. [(avoiding her eyes)] Ask anyone.",
          explanation: "Avoiding eye contact suggests guilt or dishonesty.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reading-playscripts.exam-short",
          question: "Explain how dramatic irony can create tension for an audience. [2]",
          modelAnswer: "The audience knows something a character doesn't, such as a danger or a secret.\nThey wait anxiously to see if or when the character will find out, which builds tension.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dramatic irony", meaning: "The audience knows something a character doesn't." },
        { term: "Soliloquy", meaning: "A character alone, speaking their thoughts aloud." },
        { term: "Aside", meaning: "A brief remark to the audience that other characters don't hear." },
        { term: "Monologue", meaning: "A long speech by one character to others." },
      ],
      points: [
        "No narrator: meaning comes from dialogue, directions and audience knowledge.",
        "Stage directions show action, tone and feeling.",
        "Dialogue: short replies, interruptions, pauses, what's unsaid.",
        "Imagine the scene performed.",
      ],
      mistakes: ["Don't skip the stage directions."],
      examTips: ["Refer to \"the audience\", not \"the reader\", when writing about drama."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reading-playscripts.p-aside",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an aside in a play?",
      "options": [
        {
          "text": "A remark to the audience that other characters don't hear",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A change of scene",
          "feedback": "No."
        },
        {
          "text": "A long speech to other characters",
          "feedback": "That's a monologue."
        },
        {
          "text": "A stage direction",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "reading-playscripts.p-irony",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a play, the audience knows the cake is poisoned, but the hero is about to eat it. This creates:",
      "options": [
        {
          "text": "pathetic fallacy",
          "feedback": "No weather here."
        },
        {
          "text": "a refrain",
          "feedback": "That's in poetry."
        },
        {
          "text": "a soliloquy",
          "feedback": "No one is speaking alone."
        },
        {
          "text": "dramatic irony and tension",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "reading-playscripts.p-tap-direction",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the stage direction that shows the character is upset.",
      "text": "MAYA: [(turning away, her voice shaking)] I'm fine.",
      "explanation": "Turning away and a shaking voice contradict \"I'm fine\".",
      "form": "tap"
    },
    {
      "id": "reading-playscripts.p-sort-drama",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which drama device?",
      "columns": [
        "Soliloquy",
        "Monologue",
        "Dramatic irony"
      ],
      "rows": [
        {
          "label": "A king speaks his fears alone on stage.",
          "answer": [
            0
          ]
        },
        {
          "label": "The audience knows the letter is forged.",
          "answer": [
            2
          ]
        },
        {
          "label": "A lawyer gives a long speech to the court.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Recognise drama devices.",
      "form": "table"
    },
    {
      "id": "reading-playscripts.p-fix-direction",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite the stage direction in the present tense: \"(She walked to the window.)\"",
      "fields": [
        {
          "answers": [
            "(She walks to the window.)"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stage directions use the present tense.",
      "form": "fix"
    },
    {
      "id": "reading-playscripts.p-fix-script",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a playscript line: \"I'm not going,\" Leo whispered, looking at the floor.",
      "fields": [
        {
          "answers": [
            "LEO: (whispering, looking at the floor) I'm not going.",
            "LEO: (looking at the floor, whispering) I'm not going.",
            "Leo: (whispering, looking at the floor) I'm not going.",
            "LEO: (whispers, looking at the floor) I'm not going.",
            "LEO: (looking at the floor) I'm not going."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name, stage direction in brackets, words without speech marks.",
      "form": "fix"
    },
    {
      "id": "reading-playscripts.p-short-irony",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how dramatic irony can make an audience feel tense or uncomfortable. Give an example. [3]",
      "modelAnswer": "The audience knows something important that a character doesn't.\nThey watch the character walk into danger or make a mistake without being able to warn them.\nA suitable example, e.g. the audience knows a friend is a traitor while the hero trusts him.",
      "form": "short"
    },
    {
      "id": "reading-playscripts.p-write-scene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short scene (5–6 lines) that creates dramatic irony: the audience must know something one character doesn't. [5]",
      "modelAnswer": "Sets out the scene as a playscript (names, no speech marks).\nUses stage directions in brackets, in the present tense.\nGives the audience information a character lacks (e.g. through an aside).\nThe dialogue builds tension from that gap.\nThe scene is clear and well paced.",
      "form": "writing"
    },
    {
      "id": "reading-playscripts.p-st-scene",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the scene.\nANNA: (brightly) Of course I forgive you.\n(She turns away and tears the photograph in half.)\nTOM: (relieved) Thanks. I knew you would.",
      "parts": [
        {
          "kind": "mcq",
          "id": "reading-playscripts.p-st-scene-1",
          "question": "What does the stage direction reveal?",
          "options": [
            {
              "text": "Anna hasn't really forgiven Tom",
              "correct": true,
              "feedback": "Yes. Her action contradicts her words."
            },
            {
              "text": "Tom is angry",
              "feedback": "He's relieved."
            },
            {
              "text": "Nothing",
              "feedback": "It reveals a lot."
            },
            {
              "text": "Anna is happy",
              "feedback": "Tearing the photo shows otherwise."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "reading-playscripts.p-st-scene-2",
          "question": "Tap the word that shows Tom hasn't noticed.",
          "text": "TOM: ([relieved]) Thanks. I knew you would.",
          "explanation": "Relieved shows he believes her.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reading-playscripts.p-st-scene-3",
          "question": "Explain how dramatic irony works in this scene. [2]",
          "modelAnswer": "The audience sees Anna tear the photograph, so we know she is still angry.\nTom doesn't see it and believes her, which creates tension about what she will do next.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
