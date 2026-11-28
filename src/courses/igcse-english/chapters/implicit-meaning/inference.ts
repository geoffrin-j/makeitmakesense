import type { Topic } from "../../schema";
import { KEEPERS, annotate, textOf } from "../../texts";

// 0500 Paper 1, Question 1 (R2): implicit meanings ("What does this suggest…?", "Explain why…").
// Notes, then a workshop (docs/english.md).

export const inference: Topic = {
  id: "inference",
  title: "Inference",
  summary: "Reading between the lines in Text A: using clues in the writer's words to work out what is suggested but not stated, keeping inferences supported by the text, and answering *What does this suggest…?* and *Explain why…* items.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What inference items ask",
          text: "Explicit items ask what the text **says**. Implicit items ask what it **suggests**: *What does this suggest about…? What impression does the writer give of…? Explain why…*\nAn **inference** is a conclusion you reach from clues: **clue in the text + what you know about people and the world = inference**.",
        },
        {
          heading: "Where the clues are",
          text: "- **Actions and behaviour:** *he locked the door and did not look back*.\n- **Details chosen**, and what is left out.\n- **Word choices:** *crept*, *glared*, *harsher*.\n- **How other people react**, or what they don't know.",
        },
        {
          heading: "The method",
          text: "1. Find the clues in the named section.\n2. Ask what each clue **implies** about the person or situation.\n3. Choose the **most reasonable** reading the evidence supports, not the most dramatic.\n4. Answer the exact question: if it asks about feelings, name a **feeling** (*resentful*, *relieved*), don't retell what happened.\n5. One separate point per mark.",
        },
        {
          heading: "Clapping, then clenched",
          tone: "example",
          text: "Text: *When the results were read out, Lena smiled and clapped for the winner, but her hands were clenched by the time she reached the car.* Item: *What does this suggest about Lena's feelings?* [2]\n- Clue 1: she smiled and clapped in public → she hid her feelings politely.\n- Clue 2: *hands were clenched* in private → tension, anger or deep disappointment.\nAnswer: **She was bitterly disappointed not to win, but hid it in public to appear a good loser.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- If you can't point to the clue, don't make the claim.\n- Use precise feeling and character words: *modest*, *resigned*, *defiant*.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Retelling what the text says instead of what it suggests.\n- Over-reaching: claiming something no clue supports.\n- Answering from your own experience.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Implicit meaning", meaning: "What the text suggests without saying it directly." },
        { term: "Inference", meaning: "A reasonable conclusion from clues in the text plus general knowledge." },
      ],
      points: [
        "Clue + knowledge = inference.",
        "Clues: actions, details, word choices, what's left out, others' reactions.",
        "Choose the most reasonable reading, not the most dramatic.",
        "Answer the exact question: a feeling, an impression, a reason.",
      ],
      mistakes: ["Retelling what the text says instead of what it suggests.", "Claiming something no clue supports."],
      examTips: ["Command words for implicit questions: *suggest*, *impression*, *why do you think*, *what can you tell*."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text A about lighthouse keepers. Climb from words to meaning, find the clues, judge three answers, then infer for yourself.",
    },
    {
      type: "visual",
      visual: "inference-ladder",
      caption: "Warm up: pick a quotation and climb from what the words say, to what they suggest, to an exam answer.",
    },
    {
      type: "read",
      label: "Text A",
      title: "Keepers of the light",
      intro: "Read Text A once for the gist: about three minutes. It stays one tap away at the top of the screen.",
      text: textOf(KEEPERS),
    },
    {
      type: "highlight",
      id: "inference.highlight",
      prompt: "Reread paragraph 2 ('It is tempting … \"No boat again.\"'). Tap every detail that **suggests the keepers' lives were hard or lonely**. There are 3.",
      segments: annotate(
        KEEPERS,
        {
          3: { kind: "other", note: "The writer's framing, not a detail of the keepers' lives." },
          4: { kind: "other", note: "States it directly: the question asks for details that suggest it." },
          5: { idea: 1, kind: "idea", note: "Clue 1: three men shut in together, repeating the same tiring tasks: confined and monotonous." },
          6: { idea: 2, kind: "idea", note: "Clue 2: danger, and cut off from supplies for weeks." },
          7: { idea: 3, kind: "idea", note: "Clue 3: the bare note \"No boat again\" hints at frustration and loneliness, without saying so." },
        },
        "Outside paragraph 2, where the question points.",
      ),
      ideas: ["Confined together, repeating the same tasks", "Danger, and cut off from supplies", "The note \"No boat again\": frustration and loneliness"],
    },
    {
      type: "samples",
      id: "inference.samples",
      prompt: "Item: *Reread paragraph 3. What does the detail that the keeper \"never mentioned it to his family\" suggest about him?* [2] Rate each answer.",
      scale: ["0 marks", "1 mark", "2 marks"],
      samples: [
        { name: "Answer A", text: "He didn't tell his family about the rescue.", level: 0, verdict: "Retells what the text says. Nothing is inferred." },
        { name: "Answer B", text: "He was modest: he didn't see himself as a hero and thought the rescue was simply part of his job.", level: 2, verdict: "Two linked inferences (modest; saw it as duty), both supported by the detail." },
        { name: "Answer C", text: "He was modest.", level: 1, verdict: "A correct inference, but only one point for two marks." },
      ],
    },
    {
      type: "try",
      label: "Infer it",
      messages: ["Your turn. Find the clues, then say what they suggest, one point per mark."],
      question: {
        kind: "written",
        id: "inference.w-last-keeper",
        question: "Reread paragraph 1. What does the way the last keeper left suggest about his feelings? [2]",
        modelAnswer: "He may have been too sad to look back, so leaving was painful for him.\nHe hid his feelings and left quietly and with dignity, simply walking to the boat.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "inference.teach",
      prompt: "Teach it: how do you answer *What does this suggest…?* questions?",
      modelAnswer:
        "Find the clues in the named section: actions, details, word choices and how others react. Ask what each clue implies about the person or situation, using what you know about people, and choose the most reasonable conclusion the evidence supports, not the most dramatic one. Then answer the exact question, for example naming a feeling, rather than retelling what happened, with one separate point for each mark.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "inference.exam-tap",
          question: "Tap the detail that suggests the house had been empty for a long time.",
          text: "The key turned stiffly, and inside, [a thick layer of dust lay over everything] like grey snow.",
          explanation: "Thick dust builds up over a long time.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "inference.exam-mcq",
          question: "Text: *The new teacher didn't look up when Sam came in late; she simply moved his name to the bottom of the list.* What does this suggest?",
          options: [
            { text: "She disapproves, but shows it quietly instead of by shouting", correct: true, feedback: "Yes. A calm but pointed reaction." },
            { text: "She didn't notice Sam", feedback: "She moved his name, so she did." },
            { text: "She is pleased to see him", feedback: "Moving him down suggests the opposite." },
            { text: "She has bad eyesight", feedback: "Not supported." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "inference.exam-short",
          question: "Text: *The visitors' car was new and spotless; they stepped around the puddles in the farmyard and refused the tea they were offered.* What impression does the writer give of the visitors? [2]",
          modelAnswer: "They seem wealthy or used to comfort, shown by the new, spotless car and avoiding the mud.\nThey seem unfriendly or superior, since they refuse the tea they are offered.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "inference.p-nervous",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Text: *Tomas kept wiping his palms on his trousers as he waited to be called in.* What does this suggest?",
      "options": [
        {
          "text": "He was bored",
          "feedback": "Wiping sweaty palms points to nerves."
        },
        {
          "text": "His trousers were dirty",
          "feedback": "Not suggested."
        },
        {
          "text": "He was hot because of the weather",
          "feedback": "The waiting suggests nerves, not heat."
        },
        {
          "text": "He was nervous",
          "correct": true,
          "feedback": "Yes. Sweaty palms and restless actions suggest nerves."
        }
      ]
    },
    {
      "id": "inference.p-best-supported",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *The fridge held half a lemon and a bottle of water.* Which inference is best supported?",
      "options": [
        {
          "text": "The person is starving",
          "feedback": "Too extreme for the clue."
        },
        {
          "text": "The person dislikes vegetables",
          "feedback": "Not supported."
        },
        {
          "text": "The person hasn't shopped recently",
          "correct": true,
          "feedback": "Yes. Reasonable and supported."
        },
        {
          "text": "The person is a famous chef",
          "feedback": "No support."
        }
      ]
    },
    {
      "id": "inference.p-silence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *When her brother asked about the exam, Priya suddenly became very interested in the washing-up.* What does this suggest?",
      "options": [
        {
          "text": "She enjoys washing up",
          "feedback": "*Suddenly* suggests it's an excuse."
        },
        {
          "text": "The exam was easy",
          "feedback": "Then she'd probably talk about it."
        },
        {
          "text": "The exam went badly and she wants to avoid talking about it",
          "correct": true,
          "feedback": "Yes. A sudden change of focus suggests avoidance."
        },
        {
          "text": "She didn't hear him",
          "feedback": "She reacts straight away."
        }
      ]
    },
    {
      "id": "inference.p-tap-empty",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the detail that suggests nobody had lived in the house for years.",
      "text": "The gate creaked open, and [weeds had pushed up through every crack in the path].",
      "explanation": "Weeds growing everywhere take years.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-poor",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two details that suggest the family had little money.",
      "text": "The children shared [one pair of school shoes], taking turns, and dinner was often [just rice].",
      "explanation": "Shared shoes and plain meals suggest poverty.",
      "form": "tap"
    },
    {
      "id": "inference.p-sort-say-suggest",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Text: *She slammed the door and didn't come down for dinner.* Says or suggests?",
      "columns": [
        "The text says",
        "The text suggests"
      ],
      "rows": [
        {
          "label": "She slammed the door",
          "answer": [
            0
          ]
        },
        {
          "label": "She is angry or upset",
          "answer": [
            1
          ]
        },
        {
          "label": "She missed dinner",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Explicit vs implicit.",
      "form": "table"
    },
    {
      "id": "inference.p-fix-suggest",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Text: *Grandad's hands, scarred and calloused, told the story of fifty years on the farm.* Type the three-word phrase that suggests years of hard physical work.",
      "fields": [
        {
          "answers": [
            "scarred and calloused"
          ],
          "format": "text"
        }
      ],
      "explanation": "Scars and calluses come from hard manual work.",
      "form": "fix"
    },
    {
      "id": "inference.p-short-impression",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *Mrs Okafor greeted every child by name and always had a spare pencil for anyone who'd forgotten one.* What impression does the writer give of Mrs Okafor? [2]",
      "modelAnswer": "She is caring and friendly, knowing every child's name.\nShe is kind and well prepared, helping anyone who forgets a pencil.",
      "form": "short"
    },
    {
      "id": "inference.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *Even after the bus arrived, Leon stayed on the bench, watching the road his father would come down.* Why do you think Leon stayed on the bench? [2]",
      "modelAnswer": "He was waiting, hoping his father would arrive.\nSeeing his father mattered more to him than catching the bus.",
      "form": "short"
    },
    {
      "id": "inference.p-short-relationship",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *The brothers sat at opposite ends of the sofa. When Sam laughed at the film, Kwame turned the volume up. Neither spoke during the adverts.* What does this suggest about the brothers' relationship? [3]",
      "modelAnswer": "They have fallen out or are not getting on, sitting as far apart as possible.\nKwame seems irritated by Sam, turning the volume up when he laughs.\nThere is tension or awkwardness between them, shown by their silence.",
      "form": "short"
    },
    {
      "id": "inference.p-st-station",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract.\nThe station was nearly empty. A cleaner pushed a mop slowly across the floor, and the café's shutters were down. Ana checked the board again: her train was now forty minutes late. She pulled her coat tighter and moved closer to the heater.",
      "parts": [
        {
          "kind": "mcq",
          "id": "inference.p-st-station-1",
          "question": "What does *the café's shutters were down* suggest?",
          "options": [
            {
              "text": "The café was new",
              "feedback": "No."
            },
            {
              "text": "The café was very busy",
              "feedback": "Shutters down means closed."
            },
            {
              "text": "It was lunchtime",
              "feedback": "Not suggested."
            },
            {
              "text": "It was late at night or the café had closed",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "inference.p-st-station-2",
          "question": "Tap the detail that suggests Ana was cold.",
          "text": "She [pulled her coat tighter] and moved closer to the heater.",
          "explanation": "Pulling a coat tighter suggests cold.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "inference.p-st-station-3",
          "question": "What impression does the writer give of the station? Give two details. [2]",
          "modelAnswer": "It seems quiet and almost deserted, \"nearly empty\".\nIt seems late and closed down, with the café shutters down and only a cleaner.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "inference.p-st-neighbour",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the extract.\nOur neighbour, Mr Haddad, rarely spoke. Yet every winter, our path was mysteriously cleared of snow before we woke, and once, when Mum was in hospital, a pot of soup appeared on our step with no note.",
      "parts": [
        {
          "kind": "mcq",
          "id": "inference.p-st-neighbour-1",
          "question": "What do the cleared path and the soup suggest about Mr Haddad?",
          "options": [
            {
              "text": "He wants payment",
              "feedback": "No note: no request."
            },
            {
              "text": "He is lonely and bored",
              "feedback": "Not supported."
            },
            {
              "text": "He is kind but private, helping without wanting thanks",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "He is unfriendly",
              "feedback": "His actions are kind."
            }
          ]
        },
        {
          "kind": "written",
          "id": "inference.p-st-neighbour-2",
          "question": "Why do you think the writer uses the word *mysteriously*? [2]",
          "modelAnswer": "Nobody saw who cleared the path, so it seemed a mystery.\nIt hints that Mr Haddad secretly did it, without telling them.",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "inference.p-st-neighbour-3",
          "question": "Says or suggests?",
          "columns": [
            "The text says",
            "The text suggests"
          ],
          "rows": [
            {
              "label": "Mr Haddad rarely spoke",
              "answer": [
                0
              ]
            },
            {
              "label": "Mr Haddad cares about the family",
              "answer": [
                1
              ]
            },
            {
              "label": "Soup was left on the step",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Explicit vs implicit.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
