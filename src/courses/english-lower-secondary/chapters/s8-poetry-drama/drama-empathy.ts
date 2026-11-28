import type { Topic } from "../../schema";

export const dramaEmpathy: Topic = {
  id: "drama-empathy",
  title: "Drama: character and empathy",
  summary: "Understanding characters in plays from the inside: motivation and conflict, how a character changes, how a playwright guides the audience's sympathy, and writing an empathic response in a character's voice.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a play, a father refuses to let his daughter study abroad. In Act 2, we learn his own brother left home and never came back."],
      question: {
        kind: "mcq",
        id: "drama-empathy.hook",
        question: "How does this change our view of the father?",
        options: [
          { text: "His refusal now looks like fear of loss rather than cruelty: we understand his motive", correct: true, feedback: "Yes. Revealing a motive builds empathy for a difficult character." },
          { text: "It makes him seem crueller", feedback: "It explains rather than worsens." },
          { text: "No change", feedback: "Backstory changes how we judge characters." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Motivation** is why a character acts: what they want, fear or believe. **Conflict** comes when wants clash (father vs daughter) or within one character (love vs fear).",
        "**Change:** characters often develop: the father may learn to let go. Track key moments where they change.",
        "**The playwright guides sympathy** through backstory, soliloquies and asides (hearing private thoughts), how other characters treat them, and dramatic irony.",
      ],
    },
    {
      type: "name-it",
      term: "Empathy in drama",
      statement: "Empathy means understanding a character's thoughts and feelings from their point of view. In drama, analyse motivation, inner and outer conflict, and how the character changes, and how the playwright shapes the audience's sympathy. An empathic response writes in the character's voice, true to what the text shows.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "drama-empathy.soliloquy",
        question: "How does giving a villain a soliloquy about his loneliness affect the audience?",
        options: [
          { text: "It can make us understand or even pity him, complicating our judgement", correct: true, feedback: "Yes. Private thoughts humanise characters." },
          { text: "It makes him more frightening", feedback: "Revealing loneliness tends to humanise." },
          { text: "It has no effect", feedback: "Soliloquies strongly shape sympathy." },
          { text: "It makes him the hero", feedback: "It complicates, rather than reverses, our view." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Writing in role (empathic response):** stay true to what the character knows at that moment, use their way of speaking, show their feelings and motives, and refer to real events and details from the play.",
        "**Avoid** inventing events that contradict the text, or giving a character knowledge they don't have yet.",
      ],
    },
    {
      type: "trap",
      messages: ["Writing as the daughter after Act 1, a student writes: \"I understand now that Dad is scared because of his brother.\""],
      question: {
        kind: "mcq",
        id: "drama-empathy.knowledge",
        question: "What's the problem?",
        options: [
          { text: "The daughter doesn't learn about the brother until Act 2: she can't know it yet", correct: true, feedback: "Yes. Empathic writing must match what the character knows at that point." },
          { text: "Nothing", feedback: "Check the timeline." },
          { text: "It's too emotional", feedback: "The problem is knowledge, not emotion." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write two sentences in the father's voice at the end of Act 1, before anyone knows about his brother.",
      steps: [
        "What does he feel? Fear, but he hides it as firmness.",
        "What does he know? His own secret, which he hasn't shared.",
        "Voice: proud, protective, perhaps formal.",
      ],
      answer: "\"She thinks I am being unfair, and perhaps a better father would explain. But some doors, once opened, never close again, and I will not lose another person I love to the world beyond this village.\"",
    },
    {
      type: "explain-it",
      id: "drama-empathy.teach",
      prompt: "Teach it: how does a playwright make an audience feel empathy for a difficult character?",
      modelAnswer:
        "A playwright can reveal the character's motivation through backstory, so their actions make sense; give them soliloquies or asides that show private fears or regrets; show how other characters mistreat or misunderstand them; and use dramatic irony so the audience knows something sympathetic that others don't. Showing the character change can also build empathy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "drama-empathy.exam-sort",
          question: "Which builds sympathy for a character?",
          columns: ["Builds sympathy", "Reduces sympathy"],
          rows: [
            { label: "A soliloquy revealing guilt and regret", answer: [0] },
            { label: "Mocking a weaker character for fun", answer: [1] },
            { label: "Backstory showing they were once badly treated", answer: [0] },
            { label: "Lying to a friend with no reason", answer: [1] },
          ],
          explanation: "Playwrights steer our sympathies.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "drama-empathy.exam-tap",
          question: "Tap the stage direction that reveals hidden feelings.",
          text: "FATHER: The answer is no. [(Alone, he takes out an old photograph of his brother.)]",
          explanation: "Alone with the photograph, we glimpse the grief behind his firmness.",
        },
        {
          format: "writing",
          kind: "written",
          id: "drama-empathy.exam-write",
          question: "Write 4–5 sentences in the voice of a character from a play or story you know, at a key moment, showing their thoughts and feelings. [5]",
          modelAnswer: "Writes in the first person as the chosen character.\nStays true to what the character knows at that moment.\nShows the character's feelings and motivation.\nRefers to specific events or details from the text.\nUses a voice that suits the character's personality and way of speaking.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Motivation", meaning: "Why a character acts as they do." },
        { term: "Empathic response", meaning: "Writing in a character's voice, true to the text." },
      ],
      points: [
        "Analyse motivation, conflict (inner and outer) and change.",
        "Sympathy tools: backstory, soliloquy, aside, others' treatment, dramatic irony.",
        "In role: match knowledge, voice and real events.",
      ],
      mistakes: ["Don't give a character knowledge they don't have yet."],
      examTips: ["Empathic tasks reward accurate detail from the text in a convincing voice."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "drama-empathy.p-motive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a character's motivation?",
      "options": [
        {
          "text": "Their costume",
          "feedback": "No."
        },
        {
          "text": "Their name",
          "feedback": "No."
        },
        {
          "text": "The reason they act as they do",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Their lines",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "drama-empathy.p-empathic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Writing in role as a character at the end of Act 1, what must you avoid?",
      "options": [
        {
          "text": "Using knowledge the character only gains later",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Referring to events",
          "feedback": "Events from the text are needed."
        },
        {
          "text": "Using the first person",
          "feedback": "First person is expected."
        },
        {
          "text": "Showing feelings",
          "feedback": "Feelings are essential."
        }
      ]
    },
    {
      "id": "drama-empathy.p-tap-direction",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the stage direction that reveals hidden feelings.",
      "text": "MOTHER: Go, then. See if I care. [(When he has gone, she sits and weeps.)]",
      "explanation": "Her tears contradict her words.",
      "form": "tap"
    },
    {
      "id": "drama-empathy.p-sort-sympathy",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Builds or reduces sympathy?",
      "columns": [
        "Builds",
        "Reduces"
      ],
      "rows": [
        {
          "label": "A soliloquy revealing regret",
          "answer": [
            0
          ]
        },
        {
          "label": "Mocking a weaker character",
          "answer": [
            1
          ]
        },
        {
          "label": "Backstory showing past hardship",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Playwrights steer sympathy.",
      "form": "table"
    },
    {
      "id": "drama-empathy.p-fix-direction",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite the stage direction in the present tense: \"(She turned away and wept.)\"",
      "fields": [
        {
          "answers": [
            "(She turns away and weeps.)"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stage directions use the present tense.",
      "form": "fix"
    },
    {
      "id": "drama-empathy.p-short-sympathy",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways a playwright can make an audience feel sympathy for a difficult character. [3]",
      "modelAnswer": "Reveal a backstory that explains their behaviour.\nGive them a soliloquy or aside showing private feelings or regret.\nShow other characters treating them unfairly, or use dramatic irony.",
      "form": "short"
    },
    {
      "id": "drama-empathy.p-write-role",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write 3–4 sentences in role as a character from a play or story you know, at a moment of difficult choice. [4]",
      "modelAnswer": "Writes in the first person as the character.\nShows the character's feelings about the choice.\nStays true to what the character knows at that moment.\nUses a voice that suits the character.",
      "form": "writing"
    },
    {
      "id": "drama-empathy.p-st-scene",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the scene.\nFATHER: You will not go to the city. That is final.\nDAUGHTER: (quietly) You never let me do anything.\n(Alone, FATHER opens a letter from his brother, unread for twenty years.)",
      "parts": [
        {
          "kind": "mcq",
          "id": "drama-empathy.p-st-scene-1",
          "question": "What does the final stage direction suggest?",
          "options": [
            {
              "text": "The father has a painful history that may explain his refusal",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "He is just angry",
              "feedback": "There's more to it."
            },
            {
              "text": "Nothing",
              "feedback": "It reveals backstory."
            },
            {
              "text": "He doesn't care",
              "feedback": "The letter suggests deep feeling."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "drama-empathy.p-st-scene-2",
          "question": "Tap the stage direction showing how the daughter speaks.",
          "text": "DAUGHTER: [(quietly)] You never let me do anything.",
          "explanation": "Quietly suggests hurt or resignation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "drama-empathy.p-st-scene-3",
          "question": "How does the playwright build sympathy for the father? [2]",
          "modelAnswer": "Showing him alone with the letter reveals private feelings the daughter can't see.\nHinting at a lost brother suggests his strictness comes from fear of losing her too.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
