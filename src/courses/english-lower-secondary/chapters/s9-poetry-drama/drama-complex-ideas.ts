import type { Topic } from "../../schema";

export const dramaComplexIdeas: Topic = {
  id: "drama-complex-ideas",
  title: "Drama: complex ideas and roles",
  summary: "How plays explore big ideas (power, justice, loyalty, identity) through conflict, contrasting characters and symbolic staging; and how actors and directors interpret roles in different ways.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a play, two sisters inherit a shop. One wants to modernise it; the other wants to keep it exactly as their father left it."],
      question: {
        kind: "mcq",
        id: "drama-complex-ideas.hook",
        question: "What bigger idea might the play explore through their conflict?",
        options: [
          { text: "Tradition versus change, and how families handle loss and the past", correct: true, feedback: "Yes. Plays often embody ideas in characters who clash." },
          { text: "How to run a shop", feedback: "That's the surface." },
          { text: "Nothing beyond the plot", feedback: "The conflict carries bigger ideas." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Ideas through conflict:** playwrights often give opposing views to different characters, so the audience weighs them. Neither may be entirely right.",
        "**Contrasting characters (foils)** highlight each other's qualities: a reckless brother makes a cautious sister seem wiser, or more fearful.",
        "**Symbolic staging:** a set, prop or lighting choice can carry an idea: a clock that stops, a locked door, a single chair.",
      ],
    },
    {
      type: "name-it",
      term: "Ideas in drama",
      statement: "Plays explore complex ideas through conflict between characters, foils that contrast with each other, symbolic staging and the choices characters make. Roles can be interpreted differently by actors and directors, so analysis should consider how a line or scene might be performed and what each choice emphasises.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "drama-complex-ideas.foil",
        question: "What is a foil in drama?",
        options: [
          { text: "A character who contrasts with another, highlighting their qualities", correct: true, feedback: "Yes." },
          { text: "A type of sword", feedback: "Not in this sense." },
          { text: "The main villain", feedback: "Not necessarily." },
          { text: "The narrator", feedback: "Plays usually have no narrator." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Interpreting roles:** the line *\"I'm fine\"* could be played as bitter, brave or broken. Each choice changes what the scene says. Strong answers consider options: *An actor might deliver this line coldly, emphasising…, or with a tremor, suggesting…*",
        "**Staging choices** (where characters stand, lighting, silence) can reinforce power and relationships.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says one sister is simply \"right\" and the other \"wrong\"."],
      question: {
        kind: "mcq",
        id: "drama-complex-ideas.simple",
        question: "Why might this be too simple?",
        options: [
          { text: "Plays often present ideas with no easy answer; both sides may have truth", correct: true, feedback: "Yes. Explore the tension rather than picking a winner too quickly." },
          { text: "It's correct", feedback: "The play may be more complex." },
          { text: "Characters can't be judged", feedback: "They can, with nuance." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Interpret: at the end of the play, the sister who wanted change quietly puts her father's old sign back above the shop door.",
      steps: [
        "Literal action: she restores the sign.",
        "Idea: change and tradition can coexist; she honours the past while moving on.",
        "Performance: done silently, it could be played as reconciliation or as grief; staging could light the sign as a symbol.",
      ],
      answer: "By restoring the sign, the sister suggests that change need not erase the past: the play ends by reconciling tradition and progress. Played silently, the moment could suggest reconciliation with her sister or private grief for her father, and lighting the sign would make it a symbol of what the family keeps.",
    },
    {
      type: "explain-it",
      id: "drama-complex-ideas.teach",
      prompt: "Teach it: how do playwrights explore complex ideas, and how can a role be interpreted?",
      modelAnswer:
        "Playwrights explore ideas by giving opposing views to characters in conflict, using foils that contrast, and using symbolic staging such as props, sets and lighting. Often neither side is simply right. A role can be interpreted in different ways: the same line can be played as bitter, brave or broken, and each choice emphasises something different, so good analysis considers how a scene might be performed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "drama-complex-ideas.exam-sort",
          question: "Which dramatic method is described?",
          columns: ["Foil", "Symbolic staging", "Conflict of ideas"],
          rows: [
            { label: "A stopped clock stays on stage throughout.", answer: [1] },
            { label: "A timid twin is contrasted with a bold twin.", answer: [0] },
            { label: "A father and son argue about duty and freedom.", answer: [2] },
          ],
          explanation: "Ways plays carry ideas.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "drama-complex-ideas.exam-tap",
          question: "Tap the stage direction that could be symbolic.",
          text: "MAYA: I'll stay. [(She closes the window and the room darkens.)]",
          explanation: "Closing the window and darkening the room could symbolise her shutting out the world.",
        },
        {
          format: "writing",
          kind: "written",
          id: "drama-complex-ideas.exam-write",
          question: "Choose a line: \"I forgive you.\" Describe two different ways an actor could perform it and what each would suggest. [5]",
          modelAnswer: "Describes a first performance choice (voice, expression, movement).\nExplains what the first choice suggests about the character or relationship.\nDescribes a second, contrasting performance choice.\nExplains what the second choice suggests.\nShows awareness that interpretation changes the meaning of the scene."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Foil", meaning: "A character who contrasts with another to highlight their qualities." }],
      points: [
        "Ideas through conflict: opposing views in characters.",
        "Foils highlight qualities by contrast.",
        "Symbolic staging: props, sets, lighting, silence.",
        "Roles can be interpreted differently; consider performance.",
      ],
      mistakes: ["Don't reduce a play's conflict to a simple right and wrong."],
      examTips: ["Considering alternative performances shows sophisticated understanding of drama."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "drama-complex-ideas.p-foil",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a foil in drama?",
      "options": [
        {
          "text": "A character who contrasts with another to highlight their qualities",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A weapon",
          "feedback": "Not here."
        },
        {
          "text": "The narrator",
          "feedback": "No."
        },
        {
          "text": "A stage",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "drama-complex-ideas.p-interpret",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"I forgive you\" could be played as bitter or as warm. What does this show?",
      "options": [
        {
          "text": "Only one reading is correct",
          "feedback": "Several can be valid."
        },
        {
          "text": "Actors ignore scripts",
          "feedback": "No."
        },
        {
          "text": "The line is badly written",
          "feedback": "No."
        },
        {
          "text": "Roles can be interpreted differently, changing a scene's meaning",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "drama-complex-ideas.p-tap-symbol",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the stage direction that could be symbolic.",
      "text": "FATHER: Go, then. [(He switches off the porch light.)]",
      "explanation": "Switching off the light could symbolise shutting her out.",
      "form": "tap"
    },
    {
      "id": "drama-complex-ideas.p-sort-methods",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which dramatic method?",
      "columns": [
        "Foil",
        "Symbolic staging",
        "Conflict of ideas"
      ],
      "rows": [
        {
          "label": "A stopped clock on stage throughout",
          "answer": [
            1
          ]
        },
        {
          "label": "A reckless twin beside a careful twin",
          "answer": [
            0
          ]
        },
        {
          "label": "A mother and daughter argue about duty and freedom",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Ways plays carry ideas.",
      "form": "table"
    },
    {
      "id": "drama-complex-ideas.p-fix-direction",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite the stage direction in the present tense: \"(She closed the door slowly.)\"",
      "fields": [
        {
          "answers": [
            "(She closes the door slowly.)"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stage directions use the present tense.",
      "form": "fix"
    },
    {
      "id": "drama-complex-ideas.p-short-ideas",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can a play explore an idea through conflict between two characters? [2]",
      "modelAnswer": "Each character embodies an opposing view, so the audience weighs both.\nThe conflict and its outcome show what the play suggests about the idea.",
      "form": "short"
    },
    {
      "id": "drama-complex-ideas.p-write-perform",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Choose the line \"I'm fine.\" Describe two ways to perform it and what each suggests. [4]",
      "modelAnswer": "Describes a first performance choice.\nExplains what it suggests.\nDescribes a contrasting choice.\nExplains what it suggests.",
      "form": "writing"
    },
    {
      "id": "drama-complex-ideas.p-st-scene",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the scene.\nSISTER 1: We modernise or we close.\nSISTER 2: Father built this shop with his hands.\n(Later, alone, SISTER 1 rehangs her father's old sign.)",
      "parts": [
        {
          "kind": "mcq",
          "id": "drama-complex-ideas.p-st-scene-1",
          "question": "What idea does the conflict explore?",
          "options": [
            {
              "text": "Tradition versus change",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Travel",
              "feedback": "No."
            },
            {
              "text": "Sport",
              "feedback": "No."
            },
            {
              "text": "Cooking",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "drama-complex-ideas.p-st-scene-2",
          "question": "Tap the action that could be symbolic.",
          "text": "(Later, alone, SISTER 1 [rehangs her father's old sign].)",
          "explanation": "It may symbolise honouring the past.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "drama-complex-ideas.p-st-scene-3",
          "question": "What might the final action suggest about the play's view? [2]",
          "modelAnswer": "That change and tradition can coexist.\nSister 1 honours the past even while pushing for change.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
