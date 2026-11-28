import type { Topic } from "../../schema";

export const playscripts: Topic = {
  id: "playscripts",
  title: "Reading a playscript",
  summary: "How plays are set out (character names, dialogue, stage directions), how meaning comes through speech and action, and what dramatic irony is.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["An original scene:\n\nA kitchen. Late at night. MAYA sits at the table, a letter in her hand.\nDAD (*entering, cheerfully*): Still up? Any post today?\nMAYA (*quickly hiding the letter*): No. Nothing.\nDAD: Right. (*He pauses, then picks up an empty envelope from the floor.*)"],
      question: {
        kind: "mcq",
        id: "playscripts.hook",
        question: "What do we know that Dad might not, at first?",
        options: [
          { text: "Maya has a letter and is hiding it", correct: true, feedback: "Yes. The stage directions show us her secret, which builds tension when Dad finds the envelope." },
          { text: "Dad wrote the letter", feedback: "Nothing suggests that." },
          { text: "There's no letter", feedback: "We see her holding and hiding one." },
          { text: "Maya is cooking", feedback: "She's sitting with a letter." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Playscript",
      statement: "A playscript is written to be performed. It sets out each character's name before their lines (with no speech marks) and uses stage directions, usually in italics or brackets, to show actions, setting and how lines are spoken.",
    },
    {
      type: "chat",
      messages: [
        "**Layout:** the character's name, then their words. No speech marks, no \"she said\".",
        "**Stage directions** tell actors and readers about the setting, movements, tone and pauses: (*quickly hiding the letter*). They often show what characters really feel, even when their words say otherwise.",
        "**Dramatic irony:** when the audience knows something a character doesn't. We know Maya's hiding a letter; Dad seems not to, at first. It creates tension.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "playscripts.contrast",
        question: "Maya says \"No. Nothing.\" while hiding the letter. What does the contrast suggest?",
        options: [
          { text: "She's lying, and the letter matters a lot to her", correct: true, feedback: "Yes. Her words and actions don't match, so we know she's hiding something important." },
          { text: "She's telling the truth", feedback: "Her action contradicts her words." },
          { text: "She can't read", feedback: "Nothing suggests that." },
          { text: "She's angry with Dad", feedback: "She's secretive, not obviously angry." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes Maya's line as: \"No. Nothing,\" said Maya, hiding the letter."],
      question: {
        kind: "mcq",
        id: "playscripts.layout",
        question: "Why is this wrong for a playscript?",
        options: [
          { text: "Playscripts use the character's name before the line and stage directions, not speech marks and \"said\"", correct: true, feedback: "Yes. MAYA (*hiding the letter*): No. Nothing." },
          { text: "It needs more adjectives", feedback: "The issue is the layout." },
          { text: "Nothing: both layouts are fine", feedback: "That's story layout, not script layout." },
        ],
      },
    },
    {
      type: "worked",
      problem: "What does the final stage direction (*He pauses, then picks up an empty envelope from the floor.*) add?",
      steps: [
        "The pause suggests Dad has noticed something.",
        "The empty envelope is evidence that a letter did arrive, contradicting Maya.",
        "Effect: tension rises; the audience wonders if Dad knows she lied, and what he'll do next.",
      ],
      answer: "The pause and the envelope suggest Dad suspects Maya is lying, raising tension and making the audience anxious about what happens next.",
    },
    {
      type: "explain-it",
      id: "playscripts.teach",
      prompt: "Teach it: what are stage directions, and how can they reveal a character's feelings?",
      modelAnswer:
        "Stage directions are the instructions in a playscript, usually in italics or brackets, that describe the setting, actions, movements and how lines are spoken. They can reveal feelings that a character's words hide; for example, a character saying \"I'm fine\" (*turning away, wiping her eyes*) shows the audience she is actually upset.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "playscripts.exam-tap",
          question: "In this stage direction, tap the word that shows how Leo speaks.",
          text: "LEO (*[nervously], twisting his cap*): I didn't take it.",
          explanation: "Nervously tells the actor how to say the line, and hints he may be guilty.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "playscripts.exam-irony",
          question: "The audience knows the cake is poisoned, but the character happily takes a bite. This is:",
          options: [
            { text: "Dramatic irony", correct: true, feedback: "Yes. The audience knows something the character doesn't, creating tension." },
            { text: "A stage direction", feedback: "It's a situation, not an instruction." },
            { text: "A soliloquy", feedback: "That's a speech alone on stage." },
            { text: "A flashback", feedback: "It isn't a jump in time." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "playscripts.exam-short",
          question: "Give two ways a playscript is set out differently from a story. [2]",
          modelAnswer: "The character's name comes before their words, with no speech marks or \"said\".\nStage directions (in italics or brackets) describe actions, setting and how lines are spoken, instead of narration.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stage directions", meaning: "Instructions in a script about setting, action and how lines are spoken." },
        { term: "Dramatic irony", meaning: "When the audience knows something a character doesn't." },
      ],
      points: [
        "Layout: NAME (*direction*): words. No speech marks.",
        "Look for gaps between what characters say and what stage directions show.",
        "Pauses, silences and actions create tension.",
      ],
      mistakes: ["Don't set out a script like a story."],
      examTips: ["When writing about a script, quote both dialogue and stage directions as evidence."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "playscripts.p-stage",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What are stage directions?",
      "options": [
        {
          "text": "Instructions about setting, actions and how lines are spoken",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The characters' speeches",
          "feedback": "That's dialogue."
        },
        {
          "text": "The title",
          "feedback": "No."
        },
        {
          "text": "The audience's reactions",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "playscripts.p-irony",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The audience knows a letter contains bad news; the character opens it, smiling. This creates:",
      "options": [
        {
          "text": "A rhyme",
          "feedback": "No."
        },
        {
          "text": "A soliloquy",
          "feedback": "No."
        },
        {
          "text": "Dramatic irony and tension",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A flashback",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "playscripts.p-tap-direction",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word in the stage direction that shows how the line is spoken.",
      "text": "MAYA (*[angrily]*): Get out!",
      "explanation": "Angrily tells the actor how to speak.",
      "form": "tap"
    },
    {
      "id": "playscripts.p-sort-script",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Script feature or story feature?",
      "columns": [
        "Script",
        "Story"
      ],
      "rows": [
        {
          "label": "LEO: I'm going.",
          "answer": [
            0
          ]
        },
        {
          "label": "\"I'm going,\" said Leo.",
          "answer": [
            1
          ]
        },
        {
          "label": "(*He slams the door.*)",
          "answer": [
            0
          ]
        },
        {
          "label": "He slammed the door behind him.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Scripts use names and stage directions.",
      "form": "table"
    },
    {
      "id": "playscripts.p-fix-term-2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the name for when the audience knows something a character doesn't (two words: dramatic ___).",
      "fields": [
        {
          "answers": [
            "irony"
          ],
          "format": "text"
        }
      ],
      "explanation": "Dramatic irony.",
      "form": "fix"
    },
    {
      "id": "playscripts.p-short-layout",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two differences between a playscript and a story. [2]",
      "modelAnswer": "In a script, the character's name comes before their words, with no speech marks.\nStage directions replace narration, showing actions and how lines are spoken.",
      "form": "short"
    },
    {
      "id": "playscripts.p-write-scene",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short playscript (4–6 lines) where one character hides a secret, using stage directions to show it. [4]",
      "modelAnswer": "Uses correct script layout (names before lines, no speech marks).\nIncludes stage directions in brackets or italics.\nThe stage directions reveal the secret or the character's real feelings.\nCreates some tension.",
      "form": "writing"
    },
    {
      "id": "playscripts.p-st-script",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the scene (written for this question).\nRAJ (*hiding a broken vase behind his back*): Hi, Mum!\nMUM (*suspiciously*): Why are you smiling like that?\nRAJ: No reason. (*He backs towards the door.*)",
      "parts": [
        {
          "kind": "tap",
          "id": "playscripts.p-st-script-1",
          "question": "Tap the word showing how Mum speaks.",
          "text": "MUM (*[suspiciously]*): Why are you smiling like that?",
          "explanation": "Suspiciously shows her doubt.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "playscripts.p-st-script-2",
          "question": "What does the audience know that Mum doesn't?",
          "options": [
            {
              "text": "Raj is hiding a broken vase",
              "correct": true,
              "feedback": "Yes: dramatic irony."
            },
            {
              "text": "Raj is hungry",
              "feedback": "No."
            },
            {
              "text": "Raj is leaving home",
              "feedback": "No."
            },
            {
              "text": "Mum broke the vase",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "playscripts.p-st-script-3",
          "question": "Explain how the stage directions create humour.",
          "modelAnswer": "They show Raj hiding the vase while cheerfully greeting Mum, contradicting his words.\nBacking towards the door as he says \"No reason\" shows his guilt, so the audience enjoys watching him try to escape.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
