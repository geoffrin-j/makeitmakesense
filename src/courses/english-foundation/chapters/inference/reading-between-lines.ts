import type { Topic } from "../../schema";

export const readingBetweenLines: Topic = {
  id: "reading-between-lines",
  title: "Reading between the lines",
  summary: "Inference: working out what a writer suggests but doesn't say, from actions, words, details and tone, and backing it up with evidence.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"Leo looked at his phone for the tenth time, tapped his foot and stared at the door.\""],
      question: {
        kind: "mcq",
        id: "reading-between-lines.hook",
        question: "How is Leo feeling?",
        options: [
          { text: "Impatient or anxious: he's waiting for someone", correct: true, feedback: "Yes. The text never says \"impatient\", but checking his phone again and again, foot-tapping and staring at the door all suggest it." },
          { text: "Bored with his phone", feedback: "He keeps checking it: he's waiting for something, not bored." },
          { text: "Relaxed", feedback: "Foot-tapping and repeated checking suggest the opposite." },
          { text: "We can't tell", feedback: "We can: the details are clues." },
        ],
      },
      after: ["You've just made an inference: a sensible conclusion from clues in the text."],
    },
    {
      type: "name-it",
      term: "Inference",
      statement: "An inference is a conclusion you draw from clues in a text about something the writer suggests (implies) but doesn't state directly. A good inference is backed by evidence.",
    },
    {
      type: "chat",
      messages: [
        "Clues come from: **actions** (slammed the door), **speech and how it's said** (she muttered), **details** (dust on the piano no one plays), **word choice** (\"the crumbling house\"), and what characters **don't** say.",
        "Ask: what does this detail suggest about the character, place or situation? Then: what in the text makes me think so?",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reading-between-lines.house",
        question: "\"Weeds pushed through the cracked path. The windows were boarded up, and a faded sign said FOR SALE.\" What can you infer?",
        options: [
          { text: "Nobody has lived in the house for a long time", correct: true, feedback: "Yes. Weeds, cracks, boarded windows and a faded sign all suggest it's been empty for ages." },
          { text: "The house is brand new", feedback: "Cracks and fading suggest the opposite." },
          { text: "A family is moving in today", feedback: "Nothing suggests that." },
          { text: "The house is beautiful", feedback: "The details suggest neglect." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Grandma smiled when she opened the present, then quietly put it in a drawer.\" A student writes: \"Grandma hated the present and was angry.\""],
      question: {
        kind: "mcq",
        id: "reading-between-lines.overreach",
        question: "What's the problem with that inference?",
        options: [
          { text: "It goes further than the evidence: \"angry\" isn't supported", correct: true, feedback: "Yes. The clues suggest she may not have liked it much, or was being polite, but nothing shows anger. Keep inferences close to the evidence." },
          { text: "Inferences can't be about feelings", feedback: "They often are; this one just overreaches." },
          { text: "Nothing: it's a fair guess", feedback: "Inference isn't guessing: it must be supported by the clues." },
        ],
      },
    },
    {
      type: "visual",
      visual: "pee-builder",
      caption: "Build an answer to an inference question step by step, and see how each part makes it stronger.",
    },
    {
      type: "worked",
      problem: "Text: \"Tomas left his trainers by the door, still caked in mud, and collapsed onto the sofa without a word.\" What can you infer about Tomas, and how?",
      steps: [
        "Clue 1: trainers \"caked in mud\": he's been outdoors, probably doing something active (sport, a run).",
        "Clue 2: \"collapsed\" and \"without a word\": he's exhausted (and perhaps fed up).",
        "Inference with evidence: Tomas is exhausted after something physical outdoors, because his trainers are \"caked in mud\" and he \"collapsed onto the sofa\".",
      ],
      answer: "Tomas is worn out after an energetic time outdoors (\"caked in mud\", \"collapsed\").",
    },
    {
      type: "explain-it",
      id: "reading-between-lines.teach",
      prompt: "Teach it: what is the difference between retrieving information and making an inference?",
      modelAnswer:
        "Retrieving means finding information the text states directly, like \"she was ten\". Inferring means working out something the text only suggests, using clues such as actions, speech, details and word choice, like deciding a character is nervous because her hands are shaking. An inference must be supported by evidence from the text, not guessed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "reading-between-lines.exam-tap",
          question: "Which word best suggests Mia was disappointed? Tap it.",
          text: "When Mia saw the results board, her shoulders [slumped] and she walked away slowly.",
          explanation: "Slumped suggests her body sagging with disappointment (walking away slowly supports it).",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "reading-between-lines.exam-infer",
          question: "\"The fridge was empty except for half a lemon, and a pile of unopened letters sat on the mat.\" What does this suggest?",
          options: [
            { text: "The person hasn't been home, or hasn't been coping, for a while", correct: true, feedback: "Yes. Empty fridge + unopened post suggest absence or neglect." },
            { text: "The person loves lemons", feedback: "That over-reads one detail." },
            { text: "The person just went shopping", feedback: "The empty fridge suggests the opposite." },
            { text: "Nothing at all", feedback: "The details are clues." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reading-between-lines.exam-write",
          question: "\"Without looking up, the receptionist pointed at a chair and kept typing.\" What impression do you get of the receptionist? Use evidence. [2]",
          modelAnswer: "The receptionist seems unfriendly or uninterested (rude, busy).\nEvidence: she points \"without looking up\" and \"kept typing\", ignoring the visitor.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Inference", meaning: "A conclusion drawn from clues about what is suggested, not stated." },
        { term: "Implicit", meaning: "Suggested, not said directly (the opposite of explicit)." },
      ],
      points: [
        "Clues: actions, speech, details, word choice, what isn't said.",
        "Ask what a detail suggests, then find the words that make you think so.",
        "Keep inferences close to the evidence.",
      ],
      mistakes: ["Don't make claims the text can't support.", "Don't give an inference without evidence."],
      examTips: ["Implicit-meaning questions reward \"it suggests…\" plus a short quotation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reading-between-lines.p-infer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Sam yawned for the third time and rubbed his eyes.\" What can you infer?",
      "options": [
        {
          "text": "Sam is angry",
          "feedback": "Nothing suggests anger."
        },
        {
          "text": "Sam is excited",
          "feedback": "Yawning suggests the opposite."
        },
        {
          "text": "Sam is tired",
          "correct": true,
          "feedback": "Yes. Yawning and rubbing his eyes suggest tiredness."
        },
        {
          "text": "Sam is hungry",
          "feedback": "No clue points to hunger."
        }
      ]
    },
    {
      "id": "reading-between-lines.p-house",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Dust covered every surface, and the calendar on the wall showed a date from five years ago.\" What does this suggest?",
      "options": [
        {
          "text": "It's a museum",
          "feedback": "Nothing suggests that."
        },
        {
          "text": "The owner loves calendars",
          "feedback": "Over-reads one detail."
        },
        {
          "text": "A family just moved in",
          "feedback": "The clues suggest the opposite."
        },
        {
          "text": "Nobody has lived there for years",
          "correct": true,
          "feedback": "Yes. Dust and an old calendar suggest abandonment."
        }
      ]
    },
    {
      "id": "reading-between-lines.p-overreach",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Ben didn't laugh at the joke and checked his watch.\" Which inference is best supported?",
      "options": [
        {
          "text": "Ben is late for a flight",
          "feedback": "Too specific."
        },
        {
          "text": "Ben may be bored or distracted",
          "correct": true,
          "feedback": "Yes: cautious and supported."
        },
        {
          "text": "Ben hates the person telling the joke",
          "feedback": "Too strong: no evidence of hatred."
        },
        {
          "text": "Ben is very happy",
          "feedback": "Not supported."
        }
      ]
    },
    {
      "id": "reading-between-lines.p-tap-clue",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Which word best suggests Lila was excited? Tap it.",
      "text": "Lila [bounced] on her toes as the plane landed.",
      "explanation": "Bounced suggests eager energy.",
      "form": "tap"
    },
    {
      "id": "reading-between-lines.p-tap-hidden",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Which detail suggests the family is poor? Tap it.",
      "text": "They ate by candlelight, sharing one [patched] blanket against the cold.",
      "explanation": "A patched blanket suggests they can't afford new things (candlelight supports it).",
      "form": "tap"
    },
    {
      "id": "reading-between-lines.p-sort-ex-im",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Stated directly (explicit) or suggested (implicit)?",
      "columns": [
        "Explicit",
        "Implicit"
      ],
      "rows": [
        {
          "label": "\"Tom was ten years old.\" → Tom is ten.",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Tom's hands shook.\" → Tom is scared.",
          "answer": [
            1
          ]
        },
        {
          "label": "\"The shop closed at six.\" → It closed at six.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Explicit = stated; implicit = worked out.",
      "form": "table"
    },
    {
      "id": "reading-between-lines.p-sort-support",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Is the inference supported by: \"She left her dinner untouched and stared out of the window\"?",
      "columns": [
        "Supported",
        "Not supported"
      ],
      "rows": [
        {
          "label": "She is worried or upset.",
          "answer": [
            0
          ]
        },
        {
          "label": "She is planning a holiday.",
          "answer": [
            1
          ]
        },
        {
          "label": "She has lost her appetite.",
          "answer": [
            0
          ]
        },
        {
          "label": "She dislikes the food's colour.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Keep inferences close to the evidence.",
      "form": "table"
    },
    {
      "id": "reading-between-lines.p-fix-feeling",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "\"Ana slammed the door and stormed upstairs.\" Type one word for how Ana feels.",
      "fields": [
        {
          "answers": [
            "angry",
            "furious",
            "cross",
            "annoyed",
            "upset",
            "mad"
          ],
          "format": "text"
        }
      ],
      "explanation": "Slammed and stormed suggest anger.",
      "form": "fix"
    },
    {
      "id": "reading-between-lines.p-fix-weather",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "\"Everyone wore heavy coats, and their breath hung in clouds.\" Type one word for the weather.",
      "fields": [
        {
          "answers": [
            "cold",
            "freezing",
            "icy",
            "chilly",
            "wintry"
          ],
          "format": "text"
        }
      ],
      "explanation": "Heavy coats and visible breath suggest cold.",
      "form": "fix"
    },
    {
      "id": "reading-between-lines.p-short-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what an inference is, with an example. [2]",
      "modelAnswer": "An inference is a conclusion drawn from clues in a text about something suggested but not stated.\nA suitable example, e.g. a character with shaking hands is probably nervous.",
      "form": "short"
    },
    {
      "id": "reading-between-lines.p-short-impression",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Mrs Kaur gave the boy her umbrella and walked home through the rain.\" What impression do you get of Mrs Kaur? Use evidence. [3]",
      "modelAnswer": "She seems kind and generous (selfless).\nEvidence: she \"gave the boy her umbrella\".\nShe puts his comfort before her own, walking \"home through the rain\".",
      "form": "short"
    },
    {
      "id": "reading-between-lines.p-write-infer",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Text: \"Kwame checked the letterbox every morning. Each day it was empty, and each day he walked back more slowly.\" Write a paragraph inferring what Kwame feels, with evidence. [4]",
      "modelAnswer": "Infers he is waiting for important news (hopeful at first).\nInfers growing disappointment or sadness.\nUses evidence (e.g. \"every morning\", \"walked back more slowly\").\nExplains how the details support the inferences.",
      "form": "writing"
    },
    {
      "id": "reading-between-lines.p-st-gift",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the passage.\n\"Ama tore open the parcel, then went very quiet. She thanked her aunt politely and put the jumper back in its box.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "reading-between-lines.p-st-gift-1",
          "question": "How does Ama probably feel about the jumper?",
          "options": [
            {
              "text": "Confused",
              "feedback": "Nothing suggests confusion."
            },
            {
              "text": "Thrilled",
              "feedback": "She goes quiet and puts it away."
            },
            {
              "text": "Disappointed, but polite",
              "correct": true,
              "feedback": "Yes. Going quiet and putting it away suggest disappointment; thanking politely shows good manners."
            },
            {
              "text": "Angry",
              "feedback": "She's polite, not angry."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "reading-between-lines.p-st-gift-2",
          "question": "Tap the word that shows her mood changed.",
          "text": "Ama tore open the parcel, then went very [quiet].",
          "explanation": "Going quiet after eagerly tearing it open shows a change.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reading-between-lines.p-st-gift-3",
          "question": "Give one piece of evidence that Ama is polite.",
          "modelAnswer": "She \"thanked her aunt politely\".",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "reading-between-lines.p-st-door",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the passage.\n\"The front door was ajar. Inside, a chair lay on its side, and a half-eaten meal had gone cold on the table. The dog was nowhere to be seen.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "reading-between-lines.p-st-door-1",
          "question": "What can you infer?",
          "options": [
            {
              "text": "The dog made dinner",
              "feedback": "No."
            },
            {
              "text": "Nothing has happened",
              "feedback": "The clues suggest something has."
            },
            {
              "text": "The family is on holiday",
              "feedback": "A cold, half-eaten meal suggests a sudden exit, not a planned trip."
            },
            {
              "text": "Someone left in a hurry, or something has gone wrong",
              "correct": true,
              "feedback": "Yes. The open door, overturned chair and abandoned meal suggest a sudden departure or trouble."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "reading-between-lines.p-st-door-2",
          "question": "Tap the detail that suggests a struggle or a rush.",
          "text": "Inside, a chair lay on its [side]",
          "explanation": "A chair on its side suggests it was knocked over.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reading-between-lines.p-st-door-3",
          "question": "Write a PEE answer: how does the writer create a sense of mystery?",
          "modelAnswer": "Point: the writer creates mystery through details that something has happened, without saying what.\nEvidence: e.g. \"the front door was ajar\", \"a half-eaten meal had gone cold\", \"nowhere to be seen\".\nExplain: the reader is left with unanswered questions (where are the people and the dog?), so they want to read on.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
