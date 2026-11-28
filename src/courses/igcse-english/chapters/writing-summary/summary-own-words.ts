import type { Topic } from "../../schema";

// 0500 Paper 1 Question 2(a): "use your own words as far as possible" (writing W3, 5 marks; Table B rewards
// concision and a range of vocabulary, and penalises lifted sections). Notes, then a workshop (docs/english.md).

const TEXT_B = `On the first Saturday of every month, a community hall in the town centre fills with broken things: toasters that won't toast, lamps that flicker, jeans with split seams, a child's bicycle with a buckled wheel. Their owners have come to a repair café, where volunteers with a talent for fixing things mend them for free.

The idea is simple, but its benefits are considerable. Items that would otherwise have been thrown away are given a second life, which reduces the mountain of waste sent to landfill. Owners save the expense of buying replacements, a significant consideration for families on tight budgets.

Perhaps more importantly, visitors are encouraged to watch and help, so they leave with new skills as well as a working kettle. Many return later as volunteers themselves.

The cafés also bring together people who would rarely otherwise meet: retired engineers, students, parents with young children. Conversations that begin over a broken radio often continue long after the repair is finished.

Manufacturers are not always pleased. Some products are deliberately designed to be difficult to open, and spare parts can be hard to obtain. Campaigners argue that people should have a legal right to repair what they own.`;

export const summaryOwnWords: Topic = {
  id: "summary-own-words",
  title: "Own words and concision",
  summary: "Writing summary points in your own words as far as possible, without changing the meaning: recasting whole ideas rather than swapping single words, keeping technical terms that have no simple alternative, and saying each idea in as few words as it needs.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "What \"own words\" means",
          text: "The instruction is: **use your own words as far as possible**. Five marks are for writing, and the top band asks for **concise use of a range of appropriate vocabulary**; the bottom band describes answers that **include lifted sections**.\n*As far as possible* matters: technical or key terms with no simple equivalent (*photosynthesis*, *carbon dioxide*, *vaccine*) can stay.",
        },
        {
          heading: "Recast, don't swap",
          text: "Swapping one word in the writer's sentence (*Visitor numbers have dwindled* → *Visitor numbers have shrunk*) is still lifting. **Recast** the whole idea in your own words and your own sentence structure: *Fewer people have come*.\n1. Ask: what is this sentence saying?\n2. Cover the text.\n3. Write the idea your way.\n4. Check it means exactly the same, just as strongly.",
        },
        {
          heading: "Keep the meaning exact",
          text: "- *Vehemently opposed* is stronger than *didn't like*: keep the strength.\n- Vague words (*good*, *things*, *stuff*) blur the idea and lose reading marks.\n- Don't add your own views or explanations.",
        },
        {
          heading: "Cut empty words",
          text: "- *due to the fact that* → *because*\n- *in the event that* → *if*\n- *a large number of* → *many*\n- *at this moment in time* → *now*\n- *it is important to note that* → (nothing)",
        },
        {
          heading: "One sentence, recast",
          tone: "example",
          text: "Text: *Many of the first houses built using this method suffered from serious damp problems and fell into disrepair at a relatively early stage.* (23 words)\n1. What is it saying? Early houses built this way were often damp and soon fell apart.\n2. Own words for the key ideas: *serious damp problems* → *often damp*; *fell into disrepair at a relatively early stage* → *soon fell apart*.\n3. Cut empty words: *many of the first houses built using this method* → *early ones*.\nResult: **Early ones were often damp and soon fell apart.** (9 words)",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Cover the text before you write each point: it stops you lifting.\n- Own words and concision go together: a recast idea is usually shorter.\n- Read your summary back as someone who hasn't seen Text B: does every point make sense?",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Lifting phrases, or changing only one word in them.\n- Avoiding lifting by becoming wordy or vague.\n- Weakening or changing the meaning.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Recasting", meaning: "Re-expressing a whole idea in your own words and structure." },
        { term: "Concision", meaning: "Saying an idea in as few words as it needs, without losing meaning." },
      ],
      points: [
        "Own words *as far as possible*: technical terms can stay.",
        "Recast whole ideas; don't swap single words.",
        "Keep the exact meaning and its strength.",
        "Cut empty phrases: *due to the fact that* → *because*.",
      ],
      mistakes: ["Lifting sections of the text.", "Own words that are vague, wordy or change the meaning."],
      examTips: ["Cover the text before you write each point: it stops you lifting."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text B. Judge three rewrites of one of its sentences, then recast two sentences yourself.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Fix it, don't bin it",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(a):** According to Text B, what are the benefits of repair cafés?",
    },
    {
      type: "samples",
      id: "summary-own-words.samples",
      prompt: "Three students rewrote this sentence from paragraph 2 for their summary: *Items that would otherwise have been thrown away are given a second life, which reduces the mountain of waste sent to landfill.* Rate each.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Version A",
          text: "Things that would have been thrown away get a second life, which reduces the mountain of waste.",
          level: 0,
          verdict: "Lifted: *thrown away*, *second life* and *the mountain of waste* are all the writer's words, with one word changed.",
        },
        {
          name: "Version B",
          text: "Mended objects can be used again instead of being dumped, so less rubbish is buried.",
          level: 2,
          verdict: "Both ideas, recast in own words and structure, in 15 words.",
        },
        {
          name: "Version C",
          text: "The repair café is a really good thing for the environment and helps with lots of things to do with rubbish and the planet.",
          level: 1,
          verdict: "Own words, but vague and wordy: it never says that items are reused or that less goes to landfill.",
        },
      ],
    },
    {
      type: "try",
      label: "Step 2 · Recast it",
      messages: ["Your turn. Cover the text in your head, then write the idea your way."],
      question: {
        kind: "written",
        id: "summary-own-words.recast-cost",
        question: "Recast in your own words, concisely: *Owners save the expense of buying replacements, a significant consideration for families on tight budgets.*",
        modelAnswer: "People avoid paying for new items.\nThis matters a lot to families with little money.",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "try",
      label: "Step 3 · Recast it",
      question: {
        kind: "written",
        id: "summary-own-words.recast-skills",
        question: "Recast in your own words, concisely: *visitors are encouraged to watch and help, so they leave with new skills as well as a working kettle.*",
        modelAnswer: "Visitors learn how to mend things themselves by joining in.",
        source: "text",
      },
    },
    {
      type: "try",
      label: "Step 4 · Cut the padding",
      question: {
        kind: "typed",
        id: "summary-own-words.cut",
        question: "Replace the wordy phrase with one word and type the sentence: *Volunteers mend items* **due to the fact that** *they enjoy it.*",
        fields: [{ answers: ["Volunteers mend items because they enjoy it.", "Volunteers mend items as they enjoy it.", "Volunteers mend items since they enjoy it."], format: "sentence" }],
        explanation: "*Because* says it in one word.",
      },
    },
    {
      type: "explain-it",
      id: "summary-own-words.teach",
      prompt: "Teach it: how do you write summary points in your own words and concisely?",
      modelAnswer:
        "Work out what each idea is saying, cover the text, and write the idea in your own words and your own sentence structure, rather than swapping single words in the writer's sentence. Keep the meaning exact, including how strong it is, and keep technical terms that have no simple alternative. Cut empty phrases like 'due to the fact that', so each idea takes only as many words as it needs.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "summary-own-words.exam-sort",
          question: "Text: *The species is on the brink of extinction.* How good is each summary version?",
          columns: ["Lifted", "Own words, concise", "Meaning changed"],
          rows: [
            { label: "The species is on the brink of extinction.", answer: [0] },
            { label: "The species could soon die out.", answer: [1] },
            { label: "The species is quite rare.", answer: [2] },
          ],
          explanation: "*Quite rare* is much weaker than near extinction.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "summary-own-words.exam-fix",
          question: "Replace the wordy phrase with one word: *We left early* **due to the fact that** *it was raining.* Type the sentence.",
          fields: [{ answers: ["We left early because it was raining.", "We left early as it was raining.", "We left early since it was raining."], format: "sentence" }],
          explanation: "*Because* says it in one word.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "summary-own-words.exam-short",
          question: "Recast in your own words, concisely: *The council has been heavily criticised for its failure to maintain the city's crumbling roads.* [2]",
          modelAnswer: "The council has been strongly blamed.\nFor not repairing the city's roads, which are falling apart.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "summary-own-words.p-full-q2-rooftops",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text B, *Farming above the traffic*, an article, and answer Question 2.\n\n(1) Look up in many crowded cities today and you may spot something unexpected: lettuces, tomatoes and beans growing on the flat roofs of offices, car parks and schools. Rooftop farming is still small, but its supporters believe it could change the way cities feed themselves, and, having visited several, I think they may be right.\n\n(2) The most obvious benefit is freshness. Vegetables grown on a roof can be picked in the morning and sold in a shop below by lunchtime, rather than spending days in lorries. Because they travel only a few metres, they also need no long-distance transport, which cuts fuel use and pollution.\n\n(3) The gardens help the buildings too. A layer of soil and plants keeps the rooms beneath cooler in summer and warmer in winter, so owners spend less on air conditioning and heating. Plants also soak up heavy rain that would otherwise rush into overflowing drains. On one office roof I visited, staff told me the building had felt noticeably cooler since the first crops went in.\n\n(4) There are social gains as well. Many rooftop farms are run with local volunteers, who learn how food is grown and meet neighbours they would never otherwise have spoken to. Schools use them as outdoor classrooms. Bees and butterflies, rare in city centres, have begun to return.\n\n(5) Of course, not every roof is suitable. Soil is heavy when wet, so older buildings may need costly strengthening first, and safety rails and water supplies must be installed. Rooftop farms will never grow enough to feed a whole city. Critics also point out that yields are small compared with those of ordinary farms.\n\n(6) Yet these objections miss the point. Nobody is suggesting that rooftops replace the countryside. What they offer is something cities badly need: fresher food, cooler buildings and a reason for neighbours to meet. That is surely worth a few bags of soil.",
      "parts": [
        {
          "kind": "written",
          "id": "summary-own-words.p-full-q2-rooftops-1",
          "question": "According to Text B, what are the benefits of rooftop farming?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 food is very fresh: picked and sold the same day\n2 little or no transport needed, so less fuel use and pollution\n3 keeps the rooms below cooler in summer\n4 keeps the building warmer in winter\n5 owners spend less on air conditioning and heating\n6 plants absorb heavy rain, easing pressure on drains\n7 volunteers learn how food is grown\n8 brings neighbours together / builds community\n9 schools can use them as outdoor classrooms\n10 wildlife such as bees and butterflies returns\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Farming above the traffic*, an article, and answer Question 2.\n\n(1) Look up in many crowded cities today and you may spot something unexpected: lettuces, tomatoes and beans growing on the flat roofs of offices, car parks and schools. Rooftop farming is still small, but its supporters believe it could change the way cities feed themselves, and, having visited several, I think they may be right.\n\n(2) The most obvious benefit is freshness. Vegetables grown on a roof can be picked in the morning and sold in a shop below by lunchtime, rather than spending days in lorries. Because they travel only a few metres, they also need no long-distance transport, which cuts fuel use and pollution.\n\n(3) The gardens help the buildings too. A layer of soil and plants keeps the rooms beneath cooler in summer and warmer in winter, so owners spend less on air conditioning and heating. Plants also soak up heavy rain that would otherwise rush into overflowing drains. On one office roof I visited, staff told me the building had felt noticeably cooler since the first crops went in.\n\n(4) There are social gains as well. Many rooftop farms are run with local volunteers, who learn how food is grown and meet neighbours they would never otherwise have spoken to. Schools use them as outdoor classrooms. Bees and butterflies, rare in city centres, have begun to return.\n\n(5) Of course, not every roof is suitable. Soil is heavy when wet, so older buildings may need costly strengthening first, and safety rails and water supplies must be installed. Rooftop farms will never grow enough to feed a whole city. Critics also point out that yields are small compared with those of ordinary farms.\n\n(6) Yet these objections miss the point. Nobody is suggesting that rooftops replace the countryside. What they offer is something cities badly need: fresher food, cooler buildings and a reason for neighbours to meet. That is surely worth a few bags of soil."
        },
        {
          "kind": "written",
          "id": "summary-own-words.p-full-q2-rooftops-2",
          "question": "Assess the writer's attitude towards rooftop farming. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer is enthusiastic about rooftop farming and believes in its potential.\nThey say supporters \"may be right\" after visiting several farms, showing a view based on experience.\nThey are realistic, admitting \"Of course, not every roof is suitable\" and that rooftops will never feed a whole city.\nThey dismiss critics firmly: \"these objections miss the point\".\nThe light, confident ending \"surely worth a few bags of soil\" shows warm support.",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "summary-own-words.p-lifted",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Text: *The bridge was in a state of dangerous disrepair.* Which is in own words?",
      "options": [
        {
          "text": "The bridge was old.",
          "feedback": "Loses the danger and the damage."
        },
        {
          "text": "The bridge was in a state of dangerous disrepair.",
          "feedback": "Lifted."
        },
        {
          "text": "The bridge was in dangerous disrepair.",
          "feedback": "Still lifted."
        },
        {
          "text": "The bridge was falling apart and unsafe.",
          "correct": true,
          "feedback": "Yes. Own words, same meaning."
        }
      ]
    },
    {
      "id": "summary-own-words.p-strength",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Text: *Residents were vehemently opposed to the plan.* Which own-words version keeps the meaning?",
      "options": [
        {
          "text": "Residents were vehemently against it.",
          "feedback": "Lifted."
        },
        {
          "text": "Residents liked the plan.",
          "feedback": "The opposite."
        },
        {
          "text": "Residents had some doubts.",
          "feedback": "Far too weak."
        },
        {
          "text": "Residents strongly objected to the plan.",
          "correct": true,
          "feedback": "Yes. Strong opposition kept."
        }
      ]
    },
    {
      "id": "summary-own-words.p-tap-padding",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wordy phrase that could be replaced with one word.",
      "text": "The trial ended [due to the fact that] the money ran out.",
      "explanation": "*Because*.",
      "form": "tap"
    },
    {
      "id": "summary-own-words.p-sort-version",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Text: *The museum's collection has been ravaged by damp.* How good is each version?",
      "columns": [
        "Lifted",
        "Own words, accurate",
        "Meaning changed"
      ],
      "rows": [
        {
          "label": "The collection has been ravaged by damp.",
          "answer": [
            0
          ]
        },
        {
          "label": "Damp has badly damaged the exhibits.",
          "answer": [
            1
          ]
        },
        {
          "label": "The museum is a bit wet.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Recast, keeping the strength.",
      "form": "table"
    },
    {
      "id": "summary-own-words.p-fix-because",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace the wordy phrase with one word and type the sentence: *We stayed in* **due to the fact that** *it was snowing.*",
      "fields": [
        {
          "answers": [
            "We stayed in because it was snowing.",
            "We stayed in as it was snowing.",
            "We stayed in since it was snowing."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Because*.",
      "form": "fix"
    },
    {
      "id": "summary-own-words.p-fix-many",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace the wordy phrase with one word and type the sentence: **A large number of** *shops have closed.*",
      "fields": [
        {
          "answers": [
            "Many shops have closed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Many*.",
      "form": "fix"
    },
    {
      "id": "summary-own-words.p-short-recast-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Recast in your own words, concisely: *The bus service is infrequent and frequently unreliable.* [2]",
      "modelAnswer": "Buses don't come very often.\nThey often run late or don't turn up at all.",
      "form": "short"
    },
    {
      "id": "summary-own-words.p-short-recast-a",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Recast in your own words, concisely: *The scheme was abandoned after costs spiralled and local residents mounted a determined campaign against it.* [3]",
      "modelAnswer": "The plan was dropped.\nIts costs rose rapidly.\nLocal people fought hard against it.",
      "form": "short"
    },
    {
      "id": "summary-own-words.p-write-gardens",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Read the extract and summarise the benefits of community gardens in no more than 50 words, in your own words.\nCommunity gardens are springing up on empty plots in many cities. They give residents without gardens a place to grow their own fruit and vegetables, which is cheaper and often healthier than buying them. Working outdoors relieves stress, and gardeners say the hours they spend weeding are the calmest of their week. The gardens also turn neglected land, once full of rubbish, into green spaces that attract birds and insects. [5]",
      "modelAnswer": "Home-grown food is cheaper and healthier.\nGardening outdoors reduces stress.\nNeglected land becomes green space.\nThe gardens attract birds and insects.\nContinuous writing in own words, within 50 words.",
      "form": "writing",
      "wordLimit": 50,
      "source": "Community gardens are springing up on empty plots in many cities. They give residents without gardens a place to grow their own fruit and vegetables, which is cheaper and often healthier than buying them. Working outdoors relieves stress, and gardeners say the hours they spend weeding are the calmest of their week. The gardens also turn neglected land, once full of rubbish, into green spaces that attract birds and insects."
    },
    {
      "id": "summary-own-words.p-write-sleep",
      "kind": "written",
      "marks": 6,
      "level": "average",
      "question": "Read the extract and summarise the effects of too little sleep on teenagers, in your own words, in no more than 60 words.\nTeenagers need more sleep than most of them get. Lack of sleep makes it harder to concentrate, so lessons are less productive, and tired students remember less of what they learn. It affects mood too: sleep-deprived teenagers are more irritable and more likely to feel low. Over time, poor sleep weakens the immune system, so illnesses are caught more easily. Tired teenagers are also more likely to have accidents, whether on a bicycle or, later, behind the wheel. [6]",
      "modelAnswer": "Harder to concentrate in lessons.\nThey remember less.\nMore irritable and more likely to feel low.\nWeaker immune system, so they fall ill more easily.\nMore likely to have accidents.\nOwn words, continuous writing, within 60 words.",
      "form": "writing",
      "wordLimit": 60,
      "source": "Teenagers need more sleep than most of them get. Lack of sleep makes it harder to concentrate, so lessons are less productive, and tired students remember less of what they learn. It affects mood too: sleep-deprived teenagers are more irritable and more likely to feel low. Over time, poor sleep weakens the immune system, so illnesses are caught more easily. Tired teenagers are also more likely to have accidents, whether on a bicycle or, later, behind the wheel."
    },
    {
      "id": "summary-own-words.p-st-library",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the sentence from Text B.\nThe library's opening hours have been drastically reduced, and its once-busy reading room now lies empty for much of the week.",
      "parts": [
        {
          "kind": "mcq",
          "id": "summary-own-words.p-st-library-1",
          "question": "Which word shows how much the hours were cut?",
          "options": [
            {
              "text": "opening",
              "feedback": "Not about amount."
            },
            {
              "text": "busy",
              "feedback": "Describes the past."
            },
            {
              "text": "week",
              "feedback": "No."
            },
            {
              "text": "drastically",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "summary-own-words.p-st-library-2",
          "question": "Tap the phrase you would need to recast because it's the writer's image.",
          "text": "its once-busy reading room now [lies empty] for much of the week.",
          "explanation": "*Lies empty*: say *is hardly used*.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "summary-own-words.p-st-library-3",
          "question": "Recast the whole sentence in your own words, concisely. [2]",
          "modelAnswer": "The library now opens for far fewer hours.\nIts reading room, once full, is often unused.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
