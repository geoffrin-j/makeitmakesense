import type { Topic } from "../../schema";
import { POWER_CUT, paraOf, textOf } from "../../texts";

// 0500 Paper 1 Question 3(d) (R1, R2, R4), as in the 2027 specimen: "Choose three powerful words or phrases from the
// extract below to analyse how the writer uses language to describe… Write about 200 to 250 words." [10], marked
// holistically by Table E (level 5, 9–10: analysis adds meaning and associations, explains images with precision and
// imagination; level 3, 5–6: mostly explains meanings, effects basic or general). Notes, then a workshop on "The power cut".

const EXTRACT = `${paraOf(POWER_CUT, 1)}\n${paraOf(POWER_CUT, 2)}`;

export const languageResponse: Topic = {
  id: "language-response",
  title: "The 200–250 word response",
  summary: "Question 3(d), the ten-mark heart of Question 3: planning three choices, building a paragraph for each from meaning to connotation to effect, adding structure and sound where they help, and what lifts an answer from level 3 to level 5. Practised on 'The power cut'.",
  minutes: 22,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Question 3(d)",
          text: "*Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe [the focus]. Write about 200 to 250 words.* [10]\nThe extract is a paragraph or two of Text C, printed in the question. Choose only from it. The answer is marked **as a whole**, for the quality of the analysis, not the number of quotations. Spend about **20 minutes**: 5 to choose and plan, 15 to write.",
        },
        {
          heading: "What the levels look for",
          text: "- **Level 5 (9–10):** analysis that **adds meaning and associations** to precisely chosen words, shows **why the writer** used them, and explains images **with precision and imagination**.\n- **Level 4 (7–8):** secure explanations of carefully chosen words in context; begins to explain images.\n- **Level 3 (5–6):** good choices, but mostly **explains meanings**; effects basic or general.\n- **Level 2 (3–4):** weaker choices; explanations **repeat the writer's words**, or name devices without explaining them.\nThe jump from level 3 to level 5 is the jump from *what it means* to *what it suggests and why*.",
        },
        {
          heading: "A shape that works",
          text: "1. **Opening sentence:** the overall impression the extract creates.\n2. **One paragraph per choice** (about 60–70 words): quote → meaning → connotations or the image → effect on the focus. Add a comment on sound or structure only where it adds something.\n3. **Closing sentence:** how the choices work together, and why the writer wanted that effect here.\nAbout 220 words in total. Analysis, not storytelling: don't retell the extract.",
        },
        {
          heading: "One paragraph, from level 3 to level 5",
          tone: "example",
          text: "Choice: *a groan of despair*.\n- Level 3: The people in the building groaned because they were upset that the power went off. (The meaning, nearly in the writer's words.)\n- Level 5: The **groan** rising **from every window** makes the whole building sound like one suffering creature. **Despair** is far stronger than disappointment: it suggests people have lost all hope, which shows how desperately they relied on the fans in the heat. The exaggeration is slightly comic, preparing for the cheerful change later in the story.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- **Three choices, explored well**, beat six choices skimmed. You may mention more briefly if they build the same idea.\n- Include an **image**: level 5 asks you to explain images.\n- Wrong or odd comments aren't penalised, simply ignored, so offer a thoughtful reading when it fits the context.\n- Keep returning to the focus words of the question.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Retelling what happens instead of analysing words.\n- Listing techniques (*metaphor*, *alliteration*) with no explanation.\n- Running far over 250 words, or choosing from outside the extract.\n- Using the writer's word to explain itself.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "3(d): three powerful words or phrases from the extract only, about 200–250 words, 10 marks, marked as a whole. About 20 minutes.",
        "Shape: overall impression → one paragraph per choice (quote → meaning → connotations/image → effect) → how they work together.",
        "Level 3 explains meanings; level 5 adds associations, explains images precisely and says why the writer chose the words.",
        "Sound and structure comments count only on top of comments on words.",
      ],
      mistakes: ["Retelling the extract.", "Naming devices without explaining them.", "Choosing from outside the extract."],
      examTips: ["Include at least one image, and keep returning to the focus of the question."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full 3(d) on *The power cut*: plan, judge three paragraphs, then write and redraft your own answer.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The power cut",
      intro: "Reread Text C if you need to. It stays one tap away at the top of the screen.",
      text: textOf(POWER_CUT),
      task: `**Question 3(d):** Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the heatwave and the power cut.\n'${EXTRACT}'`,
    },
    {
      type: "try",
      label: "Step 1 · Choose",
      messages: ["Step 1: choose. Which plan gives the most to analyse?"],
      question: {
        kind: "mcq",
        id: "language-response.plan",
        question: "Three students' choices for this 3(d). Which is the best selection?",
        options: [
          {
            text: "*stopped pretending to function* · *a crust of cracked grey mud that stank* · *sighed and slowed and stopped*",
            correct: true,
            feedback: "Yes. Precise, from across the extract, with personification, vivid decay and sound and structure to discuss.",
          },
          { text: "*nine days* · *at noon* · *a quarter past four*", feedback: "Times and facts: nothing to analyse." },
          { text: "*The heat had been building for nine days. By the tenth, the city had stopped pretending to function.* · *Shops* · *the fridge*", feedback: "One whole two-sentence quotation, then two plain nouns." },
          { text: "*crawled* · *crawled along melting roads* · *buses crawled*", feedback: "One idea chosen three times: no range." },
        ],
      },
    },
    {
      type: "try",
      label: "Step 2 · Which level?",
      question: {
        kind: "grid",
        id: "language-response.levels",
        question: "Comments on *the river shrank back from its banks*. Mostly explaining the meaning (level 3) or adding associations (level 5)?",
        columns: ["Meaning (level 3)", "Associations (level 5)"],
        rows: [
          { label: "The river got lower because of the heat.", answer: [0] },
          { label: "*Shrank back* personifies the river as if it is cowering from the sun, afraid, as everything in the city seems defeated.", answer: [1] },
          { label: "There was less water in the river.", answer: [0] },
          { label: "Even something as powerful as a river retreats, suggesting that the heat is overwhelming everything.", answer: [1] },
        ],
        explanation: "Level 3 comments restate what happened. Level 5 comments explore what the words suggest and why.",
      },
    },
    {
      type: "samples",
      id: "language-response.samples",
      prompt: "Three students' paragraphs on *the fans in our flat sighed and slowed and stopped*. Rate each as an examiner would.",
      scale: ["Level 2", "Level 3", "Level 5"],
      samples: [
        {
          name: "Paragraph A",
          text: "The writer uses alliteration in 'sighed and slowed and stopped'. This is effective and makes the reader imagine the fans.",
          level: 0,
          verdict: "Names a device and claims it is *effective* without saying how. Level 2.",
        },
        {
          name: "Paragraph B",
          text: "'Sighed and slowed and stopped' shows that the fans stopped working when the power went off. They slowed down and then stopped.",
          level: 1,
          verdict: "A sensible choice, but it only explains the meaning, partly in the writer's words. Level 3.",
        },
        {
          name: "Paragraph C",
          text: "The fans 'sighed', as if they were tired people giving up, which makes even the machines seem exhausted by the heat. The three verbs, joined by 'and', slow the sentence down exactly as the blades slow, and the soft, repeated 's' sounds fade like the dying breeze. Ending on 'stopped' gives a final, flat silence: the one thing keeping the family cool has gone.",
          level: 2,
          verdict: "Personification explained, structure and sound linked to meaning, and the effect on the family. Level 5.",
        },
      ],
    },
    {
      type: "try",
      label: "Step 3 · Your answer",
      messages: ["Now the full answer: an opening sentence, a paragraph per choice, and a closing sentence. Aim for about 220 words. Then compare with the model points and redraft."],
      question: {
        kind: "written",
        id: "language-response.q3d",
        question: `Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the heatwave and the power cut.\n'${EXTRACT}'\nWrite about 200 to 250 words. [10]`,
        modelAnswer:
          "Overview: the extract presents the heat as an enemy that defeats the whole city, and the power cut as a final blow.\nstopped pretending to function: personifies the city as a person who has been struggling to keep up appearances.\nIt suggests life was already barely working and has now given up entirely, conveying exhaustion.\ncrawled along melting roads: buses move painfully slowly, like injured creatures, and melting exaggerates the heat until even solid roads seem to dissolve.\na crust of cracked grey mud that stank: harsh, ugly details of decay; crust and cracked suggest something dried out and broken.\nThe hard c and k sounds make the image harsh, and stank adds a disgusting smell, so the heat feels oppressive to every sense.\nsighed and slowed and stopped: the fans are personified as tired, giving up; the three verbs joined by and slow down like the blades.\nThe soft s sounds fade like the dying breeze, ending on the flat finality of stopped.\na groan of despair: the whole building seems to groan together; despair is an exaggeration, suggesting people relied completely on the fans.\nConclusion: together the choices show the city suffering and then losing its last comfort, building to the moment the community comes outside.",
        wordLimit: 250,
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "language-response.teach",
      prompt: "Teach it: how do you write a level 5 answer to Question 3(d)?",
      modelAnswer:
        "Choose three precise, varied words or phrases from the extract that fit the focus, including an image. Open with one sentence on the overall impression, then write a paragraph on each choice: what it means, what it suggests beyond that, and its effect on the focus, explaining images precisely and adding sound or structure only when it adds something. Show why the writer chose the words, and finish with how the choices work together, in about 200 to 250 words.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "language-response.exam-mcq",
          question: "How is Question 3(d) marked?",
          options: [
            { text: "As a whole, for the quality of the analysis", correct: true, feedback: "Yes: holistically, up to 10 marks." },
            { text: "One mark per quotation", feedback: "The number of quotations isn't counted." },
            { text: "One mark per device named", feedback: "Naming devices earns little." },
            { text: "Mostly for spelling and grammar", feedback: "It's a reading mark." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "language-response.exam-short",
          question: "Text: *The city was a furnace, its streets breathing out heat long after sunset.* Write a level 5 comment on *breathing out heat*. [2]",
          modelAnswer: "Breathing personifies the streets as a living creature, panting with the heat it has absorbed.\nIt suggests the heat is so intense that it lingers and is released for hours, so there is no relief even at night.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "language-response.p-full-q3-audition",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text C, *The audition*, from a short story, and answer Question 3.\n\n(1) The waiting room was painted the colour of weak tea. Twelve chairs stood against the walls, and on eleven of them sat young musicians who all seemed to know each other. They talked in easy, loud voices about conductors and summer schools. Mei sat on the twelfth chair, her violin case across her knees like a barrier.\n\n(2) She had practised the piece every day for four months, in the cramped bedroom she shared with her sister, with a towel pushed under the door so the neighbours wouldn't complain. She knew every note. She had stopped being sure she knew anything else.\n\n(3) \"Is that a student instrument?\" asked the girl beside her, glancing at the case. The question was friendly enough. The smile that came with it was not. Mei said that it was, and the girl said, \"Oh, how brave,\" and turned back to her friends.\n\n(4) When her name was called, Mei's legs carried her into the hall before her mind had agreed to go. Three judges sat behind a long table. One was writing; one was drinking coffee; the third, an elderly woman with silver rings, was looking straight at her.\n\n(5) Mei lifted the violin, and the room went away. There was only the piece, and the bedroom, and the towel under the door, and four months of evenings. She did not hear the last note end. She heard, instead, the silence after it, which was longer than she expected.\n\n(6) The elderly woman put down her pen. \"Where did you learn to play like that?\" she asked. Mei thought of the towel, and the sister asleep in the next bed, and said: \"At home.\"",
      "parts": [
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe other musicians **seemed relaxed and confident**. [1]",
          "modelAnswer": "talked in easy, loud voices (paragraph 1)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nMei **walked into the hall before she felt ready**. [1]",
          "modelAnswer": "before her mind had agreed to go (paragraph 4)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'in the **cramped** bedroom she shared with her sister' [1]",
          "modelAnswer": "cramped: small and crowded, without enough space",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'so the neighbours wouldn't **complain**' [1]",
          "modelAnswer": "complain: object, protest about the noise",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'asked the girl beside her, **glancing** at the case' [1]",
          "modelAnswer": "glancing: looking quickly or briefly",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest Mei's feelings in the waiting room.\nUse your own words in your explanation.\n'The waiting room was painted the colour of weak tea. Twelve chairs stood against the walls, and on eleven of them sat young musicians who all seemed to know each other. They talked in easy, loud voices about conductors and summer schools. Mei sat on the twelfth chair, her violin case across her knees like a barrier.' [5]",
          "modelAnswer": "Example: her violin case across her knees like a barrier.\nIt means she holds the case across her lap.\nThe simile suggests she is using it to protect herself, as if from an attack.\nA barrier also separates, so it shows she feels shut out from the group who all know each other.\nIt conveys her nervousness and sense of being an outsider, which the twelfth chair, set apart from the eleven, reinforces.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "language-response.p-full-q3-audition-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe Mei's performance and its effect.\n'Mei lifted the violin, and the room went away. There was only the piece, and the bedroom, and the towel under the door, and four months of evenings. She did not hear the last note end. She heard, instead, the silence after it, which was longer than she expected. The elderly woman put down her pen. \"Where did you learn to play like that?\" she asked.'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: the performance is shown as total absorption, and its effect through silence rather than applause.\nthe room went away: the room doesn't really vanish; the phrase shows how completely she stops noticing her surroundings.\nIt suggests her nerves disappear as soon as she plays.\nand the bedroom, and the towel under the door, and four months of evenings: the repeated and builds a flowing list, like the music.\nThe list brings back her hard work in poor conditions, as if all those evenings are being poured into the piece.\nShe did not hear the last note end: she is so lost in the music that its end passes without her noticing.\nthe silence after it, which was longer than she expected: the silence replaces applause; its length suggests the judges are stunned.\nThe short sentences slow the moment down and build suspense about the reaction.\nput down her pen: the judge stops judging and simply listens, a sign of deep respect.\nConclusion: the quiet language makes Mei's triumph feel more moving, contrasting with the loud, confident musicians in the waiting room.",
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
      "id": "language-response.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "About how long should a Question 3(d) answer be?",
      "options": [
        {
          "text": "50 words",
          "feedback": "Far too short for 10 marks."
        },
        {
          "text": "120 words",
          "feedback": "That's the Question 2 summary limit."
        },
        {
          "text": "200 to 250 words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "500 words",
          "feedback": "Far too long."
        }
      ]
    },
    {
      "id": "language-response.p-opening",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best opening sentence for a 3(d) answer on an extract describing a storm?",
      "options": [
        {
          "text": "In this answer I am going to write about three words.",
          "feedback": "Wastes words: say something about the extract."
        },
        {
          "text": "The storm happened at night.",
          "feedback": "Retells the story."
        },
        {
          "text": "The writer presents the storm as a living, furious creature that attacks the village.",
          "correct": true,
          "feedback": "Yes. An overall impression, ready to be developed."
        },
        {
          "text": "There are lots of techniques in this extract.",
          "feedback": "Vague: which, and doing what?"
        }
      ]
    },
    {
      "id": "language-response.p-level-5",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What most often lifts a 3(d) answer from level 3 to level 5?",
      "options": [
        {
          "text": "Naming as many techniques as possible",
          "feedback": "Device-spotting is level 2."
        },
        {
          "text": "Choosing more than ten quotations",
          "feedback": "Quality, not quantity, is rewarded."
        },
        {
          "text": "Moving from what the words mean to what they suggest, with images explained precisely and the writer's purpose shown",
          "correct": true,
          "feedback": "Yes. Level 3 mostly explains meanings."
        },
        {
          "text": "Writing over 400 words",
          "feedback": "Length doesn't raise the level."
        }
      ]
    },
    {
      "id": "language-response.p-tap-retell",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the sentence in this 3(d) paragraph that retells the story instead of analysing language.",
      "text": "'The sky bruised purple' personifies the sky as an injured body, suggesting violence is coming. [Then the storm arrived and everyone ran inside.] The colour also hints at pain.",
      "explanation": "Retelling what happens earns nothing: stick to the words.",
      "form": "tap"
    },
    {
      "id": "language-response.p-sort-levels",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Comments on *the city choked on its own smoke*. Level 3 (meaning) or level 5 (associations)?",
      "columns": [
        "Level 3",
        "Level 5"
      ],
      "rows": [
        {
          "label": "There was a lot of smoke in the city.",
          "answer": [
            0
          ]
        },
        {
          "label": "Choked personifies the city as a person struggling to breathe, suggesting its pollution is suffocating it.",
          "answer": [
            1
          ]
        },
        {
          "label": "Its own smoke implies the city is poisoning itself, so the damage is self-inflicted.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Level 3 restates; level 5 explores associations and the writer's purpose.",
      "form": "table"
    },
    {
      "id": "language-response.p-short-image",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should a 3(d) answer include at least one image? [2]",
      "modelAnswer": "The top level asks you to explain images with precision and imagination.\nImages have layers of meaning, so they give the most to analyse.",
      "form": "short"
    },
    {
      "id": "language-response.p-short-level5",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Text: *The silence in the room was thick enough to cut.* Write a level 5 comment on *thick enough to cut*. [2]",
      "modelAnswer": "It turns silence into something solid, like a heavy block that could be sliced.\nIt suggests the tension is so intense it can almost be felt physically, making the room uncomfortable.",
      "form": "short"
    },
    {
      "id": "language-response.p-short-conclusion",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 3(d) answer has analysed *the market roared*, *a kaleidoscope of stalls* and *spices that slapped the nose*. Write a concluding sentence or two that shows how the choices work together and why the writer used them. [3]",
      "modelAnswer": "Together the choices make the market overwhelming to every sense: sound, sight and smell.\nThe violent, energetic verbs and the shifting kaleidoscope image suggest constant movement and noise.\nThe writer wants the reader to feel the narrator's excitement and sensory overload on arriving.",
      "form": "short"
    },
    {
      "id": "language-response.p-write-fair",
      "kind": "written",
      "marks": 6,
      "level": "easy",
      "question": "Choose three powerful words or phrases from the extract to analyse how the writer uses language to describe the fairground at night.\n'The fairground blazed with light. The big wheel turned slowly against the stars like a giant's necklace, music thumped from every ride, and the smell of candyfloss hung sweetly in the air.'\nWrite about 120 to 150 words. [6]",
      "modelAnswer": "blazed with light: suggests bright, fierce light, like fire, making the fair dazzling and exciting.\nIt contrasts with the dark night, so the fair seems magical.\nlike a giant's necklace: the simile makes the wheel a huge, sparkling jewel, suggesting beauty and wonder.\nThumped: onomatopoeic, a loud, heavy beat that seems to pulse through the body.\nhung sweetly in the air: the smell seems to float and linger, adding a sense of pleasure.\nTogether, the choices appeal to sight, sound and smell to create an exciting, festive atmosphere.",
      "form": "writing",
      "wordLimit": 150
    },
    {
      "id": "language-response.p-write-classroom",
      "kind": "written",
      "marks": 8,
      "level": "average",
      "question": "Choose three powerful words or phrases from the extract to analyse how the writer uses language to describe the classroom before the exam.\n'The classroom held its breath. Thirty pens lay waiting like soldiers before a battle, the clock's tick grew louder with every second, and the radiator hissed a warning nobody understood.'\nWrite about 150 to 200 words. [8]",
      "modelAnswer": "Overview: the classroom is presented as tense and threatening before the exam.\nheld its breath: personification of the whole room waiting anxiously, as people do before something frightening.\nIt suggests the silence is tense, not peaceful.\nlike soldiers before a battle: the simile makes the pens an army, suggesting the exam is a fight.\nIt conveys dread and the sense that the students face an ordeal.\ngrew louder with every second: time seems to press on the students; the clock becomes impossible to ignore.\nhissed a warning nobody understood: the radiator is like a snake or a nervous whisper, adding menace.\nConclusion: everyday objects are made to seem alive and alarming, showing the students' nerves.",
      "form": "writing",
      "wordLimit": 200
    },
    {
      "id": "language-response.p-write-harbour",
      "kind": "written",
      "marks": 10,
      "level": "difficult",
      "question": "Choose three powerful words or phrases from the extract to analyse how the writer uses language to describe the harbour at dawn.\n'Dawn crept into the harbour on grey feet. The fishing boats rocked and muttered at their moorings, gulls bickered over yesterday's scraps, and out beyond the wall the sea lay flat and silver, a sheet of beaten metal waiting for the sun to strike it.'\nWrite about 200 to 250 words. [10]",
      "modelAnswer": "Overview: the harbour wakes slowly, presented as a living place, from grey stillness to the promise of light.\nDawn crept… on grey feet: personification of dawn as a quiet, careful person or cat, suggesting a slow, almost secret arrival.\nGrey feet adds dullness and cold: the morning has not yet brought colour.\nrocked and muttered: the boats are personified as people grumbling in their sleep, restless and uneasy.\nMuttered also suggests the creak of ropes and wood, so sound and meaning work together.\nbickered over yesterday's scraps: the gulls quarrel like petty, squabbling people, a lively, slightly comic note.\nYesterday's scraps hints at the harbour's working life and the leftovers of the day before.\na sheet of beaten metal: the metaphor makes the sea flat, hard and shining, as if made by a craftsman.\nwaiting for the sun to strike it: the sun becomes a hammer, so the sea is ready to blaze into light, building anticipation.\nConclusion: the images move from sleepy grey to bright expectation, so the reader feels the day about to begin.",
      "form": "writing"
    },
    {
      "id": "language-response.p-st-storm",
      "kind": "case",
      "marks": 9,
      "level": "average",
      "passage": "Read the extract from Text C.\nThe storm hit the island at midnight. Palm trees bowed and thrashed like panicking dancers, the sea flung itself at the harbour wall, and rain drilled into the tin roofs until the whole village drummed.",
      "parts": [
        {
          "kind": "grid",
          "id": "language-response.p-st-storm-1",
          "question": "Which choices would you analyse in 3(d)?",
          "columns": [
            "Choose",
            "Don't choose"
          ],
          "rows": [
            {
              "label": "like panicking dancers",
              "answer": [
                0
              ]
            },
            {
              "label": "at midnight",
              "answer": [
                1
              ]
            },
            {
              "label": "flung itself",
              "answer": [
                0
              ]
            },
            {
              "label": "drilled into the tin roofs",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Images and powerful verbs; a time gives nothing to analyse.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "language-response.p-st-storm-2",
          "question": "Write a 3(d) paragraph on *like panicking dancers*. [3]",
          "modelAnswer": "The simile compares the trees bending in the wind to dancers moving wildly.\nPanicking turns the graceful image of dance into one of terror, so the trees seem frightened and out of control.\nIt conveys the violence of the storm, which forces even the landscape to move in fear.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "language-response.p-st-storm-3",
          "question": "Explain how sound and meaning work together in *rain drilled into the tin roofs until the whole village drummed*. [2]",
          "modelAnswer": "Drilled suggests rain hitting hard and repeatedly, like a machine boring holes.\nDrummed is onomatopoeic, so the reader hears the relentless noise filling the whole village.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
