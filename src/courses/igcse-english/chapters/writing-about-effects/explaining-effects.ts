import type { Topic } from "../../schema";
import { REGAL, paraOf, textOf } from "../../texts";

// 0500 Paper 1 Question 3(c) (R1, R2, R4): "Use one example from the text below to explain how the writer uses
// language to suggest… Use your own words in your explanation." [5], marked by Table D (4–5 clear understanding,
// 2–3 some, 1 limited). The same explanation skill carries into 3(d). Notes, then a workshop on "The Regal".

export const explainingEffects: Topic = {
  id: "explaining-effects",
  title: "Explaining effects precisely",
  summary: "Turning a good quotation into marks: the steps from meaning to connotation to effect, precise words for writing about language, explaining in your own words, and the five-mark Question 3(c) on one example. Practised on 'The Regal'.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Question 3(c)",
          text: "*Use* **one example** *from the text below to explain how the writer uses language to suggest [the focus]. Use your own words in your explanation.* [5]\nYou get a short extract and choose **one** word or phrase from it. The marks are for the **quality** of the explanation: *clear understanding of the writer's use of language* gets 4–5; *some* gets 2–3; *limited* gets 1. About 6–8 minutes.",
        },
        {
          heading: "The explanation, step by step",
          text: "1. **Quote** briefly.\n2. **Meaning:** what it means here, in your own words.\n3. **Connotations:** what it suggests beyond that; for an image, what is compared and what they share.\n4. **Effect:** what it shows about the focus of the question (the character, the place, the feeling).\n5. **Bigger picture** (for top marks): how it fits the passage, or why the writer chose it here.\nEach step should add something new.",
        },
        {
          heading: "Precise words for effects",
          text: "- Instead of *shows*, try **suggests**, **implies**, **conveys**, **emphasises**, **hints that**, **evokes**.\n- Instead of *makes the reader want to read on*, say what the reader **feels** (*pity*, *unease*, *amusement*) or **understands**.\n- Instead of *a vivid image*, say **what** the image is: *an image of something once vivid, now lifeless*.\n- **Own words:** explain the writer's word with different words. *The springs complaining* → *the old seat creaks, as if protesting at his weight*.",
        },
        {
          heading: "Greeting old friends",
          tone: "example",
          text: "Focus: *how the writer suggests the grandfather's feelings about the cinema*. Example: *trailing his fingers along the backs of the seats as if he were greeting old friends*.\n- Meaning: he touches the seats gently as he walks past.\n- Connotations: the simile turns the seats into people he has missed; *trailing* is slow and tender, not hurried.\n- Effect: it suggests deep affection and nostalgia; the cinema holds his memories, like a person he has known all his life.\n- Bigger picture: it prepares us for Row F, seat twelve, where he sat with his wife.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- One example means one: a second example earns nothing extra in 3(c), so go deeper instead.\n- Use the focus words of the question in your final sentence, so your answer is clearly relevant.\n- Explanations must fit the word's meaning **in this context**.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Repeating the writer's words: *complaining shows the springs complained*.\n- Stopping at the meaning.\n- Writing a list of techniques instead of explaining one example well.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Effect", meaning: "What a word or phrase makes the reader see, feel or understand about the character, place or mood." }],
      points: [
        "3(c): one example from the extract, own words, 5 marks for the quality of explanation.",
        "Quote → meaning → connotations (or what the image shares) → effect on the focus → bigger picture.",
        "Use precise verbs: suggests, implies, conveys, emphasises, evokes.",
        "Explain the writer's word in different words of your own.",
      ],
      mistakes: ["Repeating the quoted word in the explanation.", "*It makes the reader want to read on.*"],
      examTips: ["End with the focus words of the question, so the answer is clearly relevant."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *The Regal*: sharpen the language of explanation, judge three 3(c) answers, then write one.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The Regal",
      intro: "Reread Text C if you need to. It stays one tap away at the top of the screen.",
      text: textOf(REGAL),
    },
    {
      type: "try",
      label: "Vague or precise?",
      question: {
        kind: "grid",
        id: "explaining-effects.sort",
        question: "Comments on *the springs complaining beneath him* (paragraph 3). Vague or precise?",
        columns: ["Precise", "Vague"],
        rows: [
          { label: "It creates a vivid image.", answer: [1] },
          { label: "The creaking seat seems to protest, as if it too is old and tired.", answer: [0] },
          { label: "It makes the reader want to read on.", answer: [1] },
          { label: "The personification suggests the seat and the grandfather have aged together.", answer: [0] },
        ],
        explanation: "Precise comments say what is suggested, in new words. Vague ones could be said of any phrase.",
      },
    },
    {
      type: "try",
      label: "Own words",
      question: {
        kind: "mcq",
        id: "explaining-effects.own-words",
        question: "Which explains *unfolded* (*the auditorium unfolded around us*, paragraph 2) in the student's own words?",
        options: [
          { text: "The huge room seems to open out gradually around them, as if revealing itself", correct: true, feedback: "Yes. New words for the idea, plus what it suggests." },
          { text: "The auditorium unfolded around them", feedback: "That repeats the writer's word." },
          { text: "It is a verb that unfolds", feedback: "Repeats the word and names a word class." },
          { text: "The room was folded up", feedback: "Too literal: rooms don't fold." },
        ],
      },
    },
    {
      type: "samples",
      id: "explaining-effects.samples",
      prompt: `Question 3(c): *Use one example from the text below to explain how the writer uses language to suggest what the cinema meant to the town. Use your own words.*\n'${paraOf(REGAL, 5)}' [5] Rate each answer.`,
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Answer A",
          text: "The writer uses the words 'laughed, gasped and wept' which is a list of three. This makes the reader want to read on and creates a vivid image.",
          level: 0,
          verdict: "Names a list and uses stock phrases. Nothing about what it shows the cinema meant. Limited: 1 mark.",
        },
        {
          name: "Answer B",
          text: "'eight hundred strangers in the dark, sharing the same story' suggests the whole town came together. Strangers who don't know each other felt the same things together, which shows the cinema was important to the town.",
          level: 1,
          verdict: "Understands the meaning and makes a relevant point, but the explanation is general and doesn't explore the words *strangers* or *in the dark*. Some understanding: 2–3 marks.",
        },
        {
          name: "Answer C",
          text: "In 'eight hundred strangers in the dark, sharing the same story', the word 'strangers' stresses that these people had no connection outside, yet for a few hours they experienced the same emotions as one audience. 'In the dark' suggests a private, almost magical space where everyday differences disappeared. The cinema was more than entertainment: it was where the community became close, which is why its loss feels so sad.",
          level: 2,
          verdict: "One example, explored word by word, in own words, linked to the focus and the bigger picture. Clear understanding: 4–5 marks.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn: Question 3(c)",
      messages: ["Now a full 3(c). One example, explained in steps, in your own words. Then compare and redraft."],
      question: {
        kind: "written",
        id: "explaining-effects.q3c",
        question: `Use one example from the text below to explain how the writer uses language to suggest what it was like inside the closed cinema. Use your own words in your explanation.\n'${paraOf(REGAL, 1)}' [5]`,
        modelAnswer:
          "Example: a darkness that smelt of dust, damp carpet and something sweet and stale, like the ghost of old popcorn.\nThe smells of dust and damp suggest the building has been shut up and neglected for years.\nSweet and stale suggests something once pleasant that has gone off, as the cinema's happy past has faded.\nThe simile of a ghost suggests the old popcorn smell lingers like a spirit, as if the cinema is haunted by memories of its audiences.\nTogether it conveys an atmosphere that is gloomy and sad, but also full of the past, preparing for the grandfather's memories.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "explaining-effects.teach",
      prompt: "Teach it: how do you write a five-mark answer to Question 3(c)?",
      modelAnswer:
        "Choose one strong example from the extract and quote it briefly. Explain what it means in this context in your own words, then what it suggests beyond that, including what an image compares and what the two things share. Then explain the effect on the focus of the question, using precise verbs like suggests or conveys, and for top marks link it to the bigger picture of the passage. Go deeper into one example rather than adding others.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "explaining-effects.exam-mcq",
          question: "Which is the most precise comment on *The house was holding its breath*?",
          options: [
            { text: "The personification suggests the silent house is tense, waiting for something to happen", correct: true, feedback: "Yes. It explains what the image suggests." },
            { text: "It is personification, which makes it interesting", feedback: "Names it, explains nothing." },
            { text: "The house was holding its breath", feedback: "Repeats the quotation." },
            { text: "Houses can't breathe", feedback: "True, but it misses the point of the image." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "explaining-effects.exam-short",
          question: "Text: *The teacher's voice cut through the noise.* Explain, in your own words, what *cut through* suggests. [2]",
          modelAnswer: "It suggests her voice was sharp and clear enough to be heard over everyone, like a blade.\nIt conveys her authority, as the noise is instantly divided and silenced.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "explaining-effects.p-full-q3-stuck",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text C, *Stuck*, from a short story, and answer Question 3.\n\n(1) The lift shuddered, gave a small metallic cough, and stopped between the fourteenth and fifteenth floors. For a moment nobody moved. Then the lights dimmed to a sulky orange, and the man in the grey suit began jabbing at the buttons as though they had personally insulted him.\n\n(2) \"This is unacceptable,\" he said, to no one in particular. \"I have a meeting at nine.\" He pressed the alarm. A bell rang somewhere far below, faint and unconcerned, and then stopped.\n\n(3) The other passenger was a woman in a cleaner's blue overall, with a bucket at her feet. She had stepped back into the corner when he began pressing buttons, and now she watched him with the patience of someone who had seen many men in grey suits. \"They'll come,\" she said. \"They always do. Twenty minutes, usually.\"\n\n(4) He looked at her properly for the first time. \"You've been stuck before?\"\n\n(5) \"Four times. This lift has moods.\" She lowered herself onto the upturned bucket and unscrewed a flask. Steam curled out of it, smelling of cardamom. After a moment's hesitation, she held out the cup.\n\n(6) He meant to refuse. Instead, he found himself sitting on the floor of the lift, his expensive jacket crumpled beside him, sipping sweet tea while she told him about her daughter, who was studying engineering and would, she said, build lifts that behaved themselves. He told her about the meeting, and then, for reasons he could not afterwards explain, about his father, whom he had not phoned in a year.\n\n(7) When the doors finally slid open, twenty-two minutes later, an engineer peered in at them, astonished. The man stood, brushed down his trousers and picked up his jacket. At the fifteenth floor he stepped out, then turned back, as if he had forgotten something. \"Thank you,\" he said, and meant it.\n\n(8) That evening, for the first time in a year, he phoned his father.",
      "parts": [
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe man pressed the buttons **angrily, as if they had offended him**. [1]",
          "modelAnswer": "as though they had personally insulted him (paragraph 1)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe alarm bell **did not seem to care** about the people in the lift. [1]",
          "modelAnswer": "unconcerned (paragraph 2)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'When the doors **finally** slid open, twenty-two minutes later' [1]",
          "modelAnswer": "finally: at last, after a long wait",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'an engineer **peered** in at them' [1]",
          "modelAnswer": "peered: looked closely, as if trying to see clearly",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'an engineer peered in at them, **astonished**' [1]",
          "modelAnswer": "astonished: very surprised, amazed",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest the cleaner's attitude to being stuck.\nUse your own words in your explanation.\n'The other passenger was a woman in a cleaner's blue overall, with a bucket at her feet. She had stepped back into the corner when he began pressing buttons, and now she watched him with the patience of someone who had seen many men in grey suits. \"They'll come,\" she said. \"They always do. Twenty minutes, usually.\"' [5]",
          "modelAnswer": "Example: she watched him with the patience of someone who had seen many men in grey suits.\nIt means she calmly observes him without joining in his panic.\nPatience suggests she is used to waiting, and perhaps used to being ignored by important people.\nMany men in grey suits makes him one of a type, gently mocking his self-importance: she has seen it all before.\nIt conveys a calm, experienced, slightly amused attitude, in contrast to his anger, and hints she understands more than he does.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-full-q3-stuck-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the lift breaking down and the man's reaction.\n'The lift shuddered, gave a small metallic cough, and stopped between the fourteenth and fifteenth floors. For a moment nobody moved. Then the lights dimmed to a sulky orange, and the man in the grey suit began jabbing at the buttons as though they had personally insulted him. \"This is unacceptable,\" he said, to no one in particular. \"I have a meeting at nine.\" He pressed the alarm. A bell rang somewhere far below, faint and unconcerned, and then stopped.'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: the lift is made to seem alive and moody, while the man's reaction is shown as childish and self-important.\nshuddered: a violent shiver, as if the lift is a frightened or ill body, which makes the stop sudden and alarming.\na small metallic cough: personification of a sick person, almost comic; small makes the breakdown undramatic, like a minor illness.\nsulky orange: the lights are personified as a sulking child, suggesting the lift is in a bad mood, and the dim colour makes the space gloomy.\nThis links to the cleaner's later comment that the lift has moods.\njabbing: short, sharp, repeated pokes, suggesting impatience and aggression.\nas though they had personally insulted him: the comparison mocks him; he treats a machine's failure as a personal attack, showing his self-importance.\nto no one in particular: he complains without expecting an answer, showing he is used to people listening to him.\nfaint and unconcerned: the bell is personified as not caring; far below emphasises how cut off they are, making his anger pointless.\nConclusion: the writer uses gentle humour, so the reader expects the proud man to be changed by the experience.",
          "marks": 10,
          "wordLimit": 250
        }
      ],
      "form": "full",
      "labels": [
        "(a)(i)",
        "(a)(ii)",
        "(b)(i)",
        "(b)(ii)",
        "(b)(iii)",
        "(c)",
        "(d)"
      ]
    },
    {
      "id": "explaining-effects.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which verb is the most precise way to begin a comment on an effect?",
      "options": [
        {
          "text": "is",
          "feedback": "Doesn't explain anything."
        },
        {
          "text": "says",
          "feedback": "Too plain: it only reports."
        },
        {
          "text": "suggests",
          "correct": true,
          "feedback": "Yes. It shows you are explaining a meaning beyond the literal."
        },
        {
          "text": "uses",
          "feedback": "Names a technique, not an effect."
        }
      ]
    },
    {
      "id": "explaining-effects.p-own-words",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *The crowd erupted when the goal went in.* Which explains *erupted* in the student's own words?",
      "options": [
        {
          "text": "The crowd was a volcano",
          "feedback": "Restates the image without explaining it."
        },
        {
          "text": "It is a verb about the crowd",
          "feedback": "Names a word class; explains nothing."
        },
        {
          "text": "The crowd suddenly burst into a huge, explosive roar, like a volcano",
          "correct": true,
          "feedback": "Yes. New words, plus what the image suggests."
        },
        {
          "text": "The crowd erupted",
          "feedback": "Repeats the writer's word."
        }
      ]
    },
    {
      "id": "explaining-effects.p-associations",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Comments on *the moon was a thin, cold coin*. Which adds the most meaning and associations?",
      "options": [
        {
          "text": "It creates a vivid image for the reader",
          "feedback": "A stock phrase: which image, and what does it do?"
        },
        {
          "text": "A coin is small, hard and metallic, so the moon seems distant, unfeeling and almost worthless, adding to the loneliness of the scene",
          "correct": true,
          "feedback": "Yes: what is shared, the associations, and the effect."
        },
        {
          "text": "The moon was thin and cold",
          "feedback": "Repeats the writer's words."
        },
        {
          "text": "This is a metaphor comparing the moon to a coin",
          "feedback": "Identifies and restates, nothing more."
        }
      ]
    },
    {
      "id": "explaining-effects.p-tap-vague",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "A student wrote this comment. Tap the vague phrase that earns no marks.",
      "text": "The writer uses the word 'crept', which [creates a vivid image].",
      "explanation": "Which image? Say what *crept* suggests: slow, secret, cautious movement.",
      "form": "tap"
    },
    {
      "id": "explaining-effects.p-tap-repeat",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part of the student's comment that only repeats the writer's word.",
      "text": "'The waves battered the cliffs' suggests the sea was violent, because [the waves battered the cliffs].",
      "explanation": "Explain *battered* in new words: repeated, heavy blows.",
      "form": "tap"
    },
    {
      "id": "explaining-effects.p-tap-focus",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Question: *how does the writer suggest the girl's fear?* Tap the part of the student's comment that links back to the focus.",
      "text": "'Her heart hammered' compares her heartbeat to blows of a hammer, loud and violent, [which shows how terrified she is of being caught].",
      "explanation": "The final clause ties the effect back to her fear.",
      "form": "tap"
    },
    {
      "id": "explaining-effects.p-sort-precise",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Comments on *the soldiers trudged through the mud*. Precise or vague?",
      "columns": [
        "Precise",
        "Vague"
      ],
      "rows": [
        {
          "label": "Trudged suggests slow, heavy steps, as if every movement drains their strength.",
          "answer": [
            0
          ]
        },
        {
          "label": "It is a really good word.",
          "answer": [
            1
          ]
        },
        {
          "label": "It makes the reader want to know what happens.",
          "answer": [
            1
          ]
        },
        {
          "label": "Trudged conveys exhaustion and low spirits after a long march.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Precise comments explain what the word suggests; vague ones could be said of any word.",
      "form": "table"
    },
    {
      "id": "explaining-effects.p-sort-steps",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Comment on *the city's heart stopped*. Which step of the explanation is each sentence?",
      "columns": [
        "Meaning",
        "Connotation",
        "Effect"
      ],
      "rows": [
        {
          "label": "All movement and noise in the city ceased.",
          "answer": [
            0
          ]
        },
        {
          "label": "A heart stopping suggests death, as if the city itself had died.",
          "answer": [
            1
          ]
        },
        {
          "label": "This makes the blackout feel shocking and final.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Meaning (what happened), connotation (what it suggests), effect (what that does).",
      "form": "table"
    },
    {
      "id": "explaining-effects.p-fix-verb",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a more precise verb to replace *shows* in: *'Howled' shows the wind was wild.*",
      "fields": [
        {
          "answers": [
            "suggests",
            "implies",
            "conveys",
            "emphasises",
            "hints",
            "evokes",
            "indicates",
            "highlights",
            "reveals"
          ],
          "format": "text"
        }
      ],
      "explanation": "e.g. *suggests* or *conveys*.",
      "form": "fix"
    },
    {
      "id": "explaining-effects.p-short-snapped",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *\"Leave it,\" she snapped.* Explain what *snapped* suggests about her. [2]",
      "modelAnswer": "Snapped means she spoke suddenly and sharply.\nLike a dog snapping or a twig breaking, it suggests she is irritated or losing patience.",
      "form": "short"
    },
    {
      "id": "explaining-effects.p-short-rewrite",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student wrote: *'The sun was a furnace' is a metaphor. It creates a vivid image and makes the reader want to read on.* Rewrite the comment so that it explains the effect precisely. [3]",
      "modelAnswer": "The metaphor compares the sun to a furnace, an enclosed fire used to melt metal.\nIt suggests the heat was intense, relentless and almost industrial, impossible to escape.\nThe reader feels how oppressive and exhausting the day was for the characters.",
      "form": "short"
    },
    {
      "id": "explaining-effects.p-short-image",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Text: *Grief sat in the house like an uninvited guest who would not leave.* Explain the image with precision. [3]",
      "modelAnswer": "The simile personifies grief as a guest who arrived without being asked.\nAn unwelcome guest makes everyone uncomfortable and changes how the household behaves, as grief does.\nWould not leave suggests the sadness is stubborn and long-lasting, and the family cannot get rid of it.",
      "form": "short"
    },
    {
      "id": "explaining-effects.p-write-garden",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Use one example from the extract to explain how the writer uses language to suggest how the narrator feels about her grandmother's garden. Use your own words in your explanation.\n'My grandmother's garden was a riot of colour. Sunflowers stood guard by the gate, and the roses, heavy with scent, nodded at me as I passed, as if they had been expecting me.' [5]",
      "modelAnswer": "Example: the roses nodded at me as I passed, as if they had been expecting me.\nThe roses bend in the breeze as she walks by.\nThe personification makes them seem like friendly people greeting her.\nAs if they had been expecting me suggests she belongs there and is welcome.\nIt conveys her warm, affectionate feelings for the garden, as if it were part of the family.",
      "form": "writing"
    },
    {
      "id": "explaining-effects.p-write-office",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Use one example from the extract to explain how the writer uses language to suggest the atmosphere in the office on the narrator's first day. Use your own words in your explanation.\n'The office was a hive of grey desks. Nobody looked up. Keyboards clattered like rain on a tin roof, and the manager's door stayed firmly shut, as though guarding a secret.' [5]",
      "modelAnswer": "Example: The office was a hive of grey desks.\nThe desks are arranged in rows, with everyone busy.\nA hive suggests worker bees, all identical and endlessly busy with no time for anyone.\nGrey adds dullness and a lack of personality, making the place feel colourless and cold.\nIt conveys an unwelcoming, impersonal atmosphere, so the new worker feels unnoticed and alone.",
      "form": "writing"
    },
    {
      "id": "explaining-effects.p-write-rescue",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Use one example from the extract to explain how the writer uses language to suggest the danger the climbers faced. Use your own words in your explanation.\n'The mountain had turned against them. Ice spat from the ridge, the wind tore at their ropes, and below them the glacier waited, its blue cracks opening like mouths.' [5]",
      "modelAnswer": "Example: the glacier waited, its blue cracks opening like mouths.\nThe glacier lies below them, with deep cracks in the ice.\nWaited personifies it as a patient predator, expecting them to fall.\nThe simile turns the crevasses into hungry mouths ready to swallow them, suggesting death if they slip.\nTogether with the mountain having turned against them, it suggests nature itself is hostile, making the danger feel deliberate and terrifying.",
      "form": "writing"
    },
    {
      "id": "explaining-effects.p-st-train",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the extract from a story.\nThe night train hurtled through the dark. Inside, passengers dozed in the dim light, their heads nodding like flowers on broken stems.",
      "parts": [
        {
          "kind": "grid",
          "id": "explaining-effects.p-st-train-1",
          "question": "Which step of an explanation is each comment on *hurtled*?",
          "columns": [
            "Meaning",
            "Connotation",
            "Effect"
          ],
          "rows": [
            {
              "label": "The train moved very fast.",
              "answer": [
                0
              ]
            },
            {
              "label": "It suggests speed that is almost out of control.",
              "answer": [
                1
              ]
            },
            {
              "label": "It creates a sense of danger outside, in contrast with the sleepy carriage.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Meaning, then connotation, then effect.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "explaining-effects.p-st-train-2",
          "question": "Explain the simile *their heads nodding like flowers on broken stems*. [3]",
          "modelAnswer": "The passengers' heads droop and sway as they fall asleep, like flowers whose stems have snapped.\nBroken stems suggests weakness and helplessness, as if they cannot hold their heads up.\nIt conveys deep exhaustion and makes the passengers seem fragile and vulnerable.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "explaining-effects.p-st-train-3",
          "question": "Which word would be weakest to choose from this extract?",
          "options": [
            {
              "text": "dozed",
              "feedback": "Suggests light, uneasy sleep."
            },
            {
              "text": "hurtled",
              "feedback": "Powerful."
            },
            {
              "text": "broken stems",
              "feedback": "Part of a powerful image."
            },
            {
              "text": "Inside",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
