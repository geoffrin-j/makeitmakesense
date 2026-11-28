import type { Topic } from "../../schema";
import { SEED_VAULTS, annotate, textOf } from "../../texts";

// 0500 (2027–2029) Paper 1: 2 hours, 80 marks, four questions on three texts (about 1400 words in all), about 15
// minutes' reading time. Question 1 is 20 marks. Examiner reports: work in order; use the marks and space as a guide to
// length; don't add extra guesses. Notes, then a workshop (docs/english.md).

export const marksTiming: Topic = {
  id: "marks-timing",
  title: "Marks, timing and answer length",
  summary: "Managing Question 1 in the exam: about 25 minutes for 20 marks, reading the items before the text, letting the marks decide how many points to make, writing to fit the space, and checking own-words and paragraph instructions before moving on.",
  minutes: 16,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Time",
          text: "Paper 1 lasts **2 hours** for **80 marks**: four questions of 20 marks on three texts. Spend about **15 minutes reading** the texts. That leaves about 105 minutes, so roughly **25 minutes for Question 1**: about a minute a mark, plus a few minutes to read the items and check.",
        },
        {
          heading: "Marks decide length",
          text: "- **One mark = one clear point.** A [1] item needs a word or phrase; a [2] needs two points; a [3] needs three.\n- **The answer space is a hint.** One line means a brief answer.\n- Extra explanation can't earn a missing point, and extra guesses can cost the mark.",
        },
        {
          heading: "A routine for Question 1",
          text: "1. **Read all nine items first** (2 minutes): you'll read Text A knowing what to look for.\n2. **Underline** each item's command word, paragraph reference and any *own words* instruction.\n3. **Answer in order**: the items follow the text.\n4. **Stuck?** Leave a gap, move on, come back.\n5. **Last 2 minutes:** check you haven't lifted words where own words were needed.",
        },
        {
          heading: "Planning 25 minutes",
          tone: "example",
          text: "Items: (a) [1], (b)(i) [2], (b)(ii) [2], (c) [2], (d) [2], (e)(i) [3], (e)(ii) [3], (f)(i) [2], (f)(ii) [3] = 20 marks.\n- 2 minutes reading the items.\n- About 20 minutes answering: 1 minute for (a), 2 for each 2-mark item, 3 for each 3-mark item.\n- 3 minutes checking.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Count the marks before you write: that's how many points you need.\n- Strong candidates work through in order and don't add unnecessary material.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- A page for a 2-mark item.\n- Two points for a 3-mark item.\n- Adding guesses \"just in case\".",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Paper 1", meaning: "Reading: 2 hours, 80 marks, four questions on three texts." },
      ],
      points: [
        "About 15 minutes reading, then about 25 minutes for Question 1.",
        "One mark = one clear point; about a minute a mark.",
        "Read all the sub-questions first, then answer in order.",
        "Skip and return; check own-words answers at the end.",
      ],
      mistakes: ["Writing a page for a 2-mark question.", "Giving two points for a 3-mark question."],
      examTips: ["Count the marks before you write: that's how many points you need."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "Back to *The seed vaults*. Match points to marks, judge three answers for length, then write a 3-mark answer.",
    },
    {
      type: "read",
      label: "Text A",
      title: "The seed vaults",
      intro: "Reread Text A if you need to. It stays one tap away at the top of the screen.",
      text: textOf(SEED_VAULTS),
    },
    {
      type: "highlight",
      id: "marks-timing.highlight",
      prompt: "Item (c): *Reread paragraph 3 ('Much of that variety … irreplaceable.'). Give two reasons why crop variety is at risk.* [2] Tap the sentences that give the two reasons: two marks, two points.",
      segments: annotate(
        SEED_VAULTS,
        {
          4: { kind: "other", note: "A signpost: it says variety is at risk, but not why." },
          5: { idea: 1, kind: "idea", note: "Reason 1: farms grow only a few high-yielding types, so older ones disappear." },
          6: { idea: 2, kind: "idea", note: "Reason 2: wars, floods and fires have destroyed seed collections." },
        },
        "Outside paragraph 3, where the item points.",
      ),
      ideas: ["Farms grow only a few types, so older ones vanish", "Wars, floods and fires destroy collections"],
    },
    {
      type: "samples",
      id: "marks-timing.samples",
      prompt: "Item (a): *Where is the vault, according to paragraph 1?* [1] Rate each answer.",
      scale: ["0 marks", "1 mark"],
      samples: [
        { name: "Answer A", text: "Inside a mountain on a frozen Arctic island.", level: 1, verdict: "Exactly what the item asks, briefly." },
        { name: "Answer B", text: "It could be in a mountain, or in a laboratory, or maybe in a bank in a city, as banks keep valuable things.", level: 0, verdict: "Guesses that try to cover every possibility aren't credited, and they waste time." },
        { name: "Answer C", text: "The vault is a very important place where seeds are kept safe so that if there is a disaster farmers can still grow crops in the future.", level: 0, verdict: "Long, but it never says where the vault is." },
      ],
    },
    {
      type: "try",
      label: "(e)(i) · Three points",
      messages: ["A 3-mark item: three separate points, in your own words as far as possible. About three minutes."],
      question: {
        kind: "written",
        id: "marks-timing.w-e",
        question: "Reread paragraph 4 ('This is why … they need.'). Explain, using your own words as far as possible, why scientists value seed banks. [3]",
        modelAnswer: "Kept dry and very cold, seeds can stay alive for decades or even centuries.\nIf a new disease attacks a crop, breeders can look for a resistant type.\nIf the climate changes, they can find a variety suited to the new conditions.",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "marks-timing.teach",
      prompt: "Teach it: how should you manage your time and answer length in Question 1?",
      modelAnswer:
        "Give Question 1 about 25 minutes, since Paper 1 has four 20-mark questions after about 15 minutes of reading. Read all the sub-questions first, then answer in order, letting the marks decide the length: one separate point for each mark, written briefly to fit the space. Spend about a minute a mark, skip anything you're stuck on and come back, and save a couple of minutes to check you haven't lifted where own words were needed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "marks-timing.exam-sort",
          question: "How long should each answer be?",
          columns: ["A word or phrase", "Two points", "Three points"],
          rows: [
            { label: "[1] Identify the word that shows…", answer: [0] },
            { label: "[2] Give two reasons why…", answer: [1] },
            { label: "[3] Explain three ways the writer suggests…", answer: [2] },
          ],
          explanation: "One mark, one point.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "marks-timing.exam-mcq",
          question: "You can't answer sub-question (c). What should you do?",
          options: [
            { text: "Leave a gap, move on, and come back at the end", correct: true, feedback: "Yes. Don't let one question eat your time." },
            { text: "Keep trying until you get it", feedback: "That can cost far more marks than (c) is worth." },
            { text: "Skip the rest of Question 1", feedback: "Later sub-questions may be easier." },
            { text: "Copy the whole paragraph", feedback: "Not selecting earns little." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "marks-timing.exam-short",
          question: "Give two reasons why you should read all the Question 1 sub-questions before reading Text A closely. [2]",
          modelAnswer: "You know what to look for while reading, so you can note answers as you go.\nYou can see how the marks are spread and plan your time.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "marks-timing.p-full-chocolate",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text A, *Chocolate's long journey*, an article, and answer the questions.\n\n(1) Today chocolate is sold in almost every corner shop in the world, wrapped in foil and eaten without a second thought. For most of its history, however, it was not a sweet at all. It was a bitter drink, and it was treated with something close to reverence.\n\n(2) Chocolate comes from the seeds of the cacao tree, which grows in hot, wet forests near the equator. The seeds, often called beans, grow inside large pods that sprout directly from the tree's trunk. Fresh from the pod, they taste nothing like chocolate: they must first be fermented, dried and roasted before their familiar flavour appears.\n\n(3) For many years, historians believed that people in Central America were the first to use cacao. The evidence seemed persuasive. Ancient pots from the region contained traces of the drink, carvings showed rulers being served it, and Spanish visitors in the sixteenth century reported that cacao beans were valuable enough to be used as money.\n\n(4) Then, in 2018, a team of researchers examined pottery from a site in the Amazon forest of Ecuador, in South America. Chemical traces inside the pots showed that cacao had been used there more than five thousand years ago, about fifteen hundred years earlier than the oldest evidence from Central America. The finding suggested that the plant had first been used in South America and had travelled north later, carried along trade routes.\n\n(5) When cacao reached Europe, it changed again. European drinkers found the bitter drink hard to enjoy, so they added sugar, and later milk. For two centuries it remained an expensive treat for the wealthy. Only in the nineteenth century did new machines make it possible to press cacao into solid bars cheaply enough for ordinary people to buy.\n\n(6) Today, the drink once reserved for rulers is everywhere. Yet most of the world's cacao is grown on small family farms, where the price paid for the beans is often low. The long story of chocolate, it seems, is not yet finished.",
      "parts": [
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-1",
          "question": "What was chocolate for most of its history, according to paragraph 1? [1]",
          "modelAnswer": "A bitter drink (not a sweet).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-2",
          "question": "Use your own words to explain what the text means by 'close to reverence' (paragraph 1). [2]",
          "modelAnswer": "close to: almost, very nearly\nreverence: deep respect or awe, as if it were sacred",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-3",
          "question": "Use your own words to explain what the text means by 'sprout directly' (paragraph 2). [2]",
          "modelAnswer": "sprout: grow out, start to grow\ndirectly: straight from the trunk, without branches or stalks in between",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-4",
          "question": "Reread paragraph 2 ('Chocolate comes … appears.'). Give two things that must be done to cacao beans before they taste like chocolate. [2]",
          "modelAnswer": "They must be fermented and dried.\nThey must be roasted.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-5",
          "question": "Reread paragraph 3 ('For many years … money.'). Identify two pieces of evidence that made historians think Central America was where cacao was first used. [2]",
          "modelAnswer": "Old pots from the region held traces of the drink.\nCarvings showed rulers being served it, and beans were reported to be used as money.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-6",
          "question": "Reread paragraph 4 ('Then, in 2018 … trade routes.'). Explain why the discovery in 2018 changed historians' ideas. [3]",
          "modelAnswer": "Traces of cacao were found in pottery from Ecuador, in South America.\nThis evidence was older, over five thousand years, about fifteen hundred years earlier than in Central America.\nSo cacao was probably first used in South America and spread north later through trade.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-7",
          "question": "Reread paragraph 5 ('When cacao … to buy.'). Explain, using your own words as far as possible, how chocolate changed after it arrived in Europe. [3]",
          "modelAnswer": "Europeans disliked the bitterness, so they sweetened it with sugar and later added milk.\nFor a long time it stayed costly, a luxury only rich people could afford.\nIn the 1800s machinery made solid bars cheap enough for everyone to buy.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-8",
          "question": "Why does the writer use the word 'reserved' rather than the word 'drunk' in 'the drink once reserved for rulers' (paragraph 6)? [2]",
          "modelAnswer": "Reserved suggests the drink was kept only for rulers, so other people could not have it.\nIt emphasises privilege and high status, which 'drunk' would not show: drunk only says who consumed it.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-chocolate-9",
          "question": "Explain what the writer suggests in the final sentence: 'The long story of chocolate, it seems, is not yet finished.' [3]",
          "modelAnswer": "Chocolate's history is still going on and changing, like the changes described earlier.\nIt hints at an unsolved problem: the low prices paid to small farmers.\n\"it seems\" is cautious, inviting the reader to think about what should happen next.",
          "marks": 3
        }
      ],
      "form": "full",
      "labels": [
        "(a)",
        "(b)(i)",
        "(b)(ii)",
        "(c)",
        "(d)",
        "(e)(i)",
        "(e)(ii)",
        "(f)(i)",
        "(f)(ii)"
      ]
    },
    {
      "id": "marks-timing.p-full-flood",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text A, *The night the river came*, a memoir of a town flood, and answer the questions.\n\n(1) The river had always been part of our town's furniture: brown, slow and polite, it stayed inside its banks and minded its own business. So when the warnings came that October, most people did what we had always done. We moved the rugs upstairs, lifted the sofa onto bricks and told each other it would never reach the high street.\n\n(2) It reached the high street at four in the morning. I woke to a sound I had never heard before, a low, steady rushing, as if the whole street were breathing out. From my bedroom window I watched brown water pour round the corner by the bakery, carrying a plastic chair, a shoe and, absurdly, a single orange that bobbed along like a small sun.\n\n(3) By the next afternoon the water had gone, and the town came out to look at what it had left. Mud lay thick on every floor. The smell, sour and rotten, got into everything. Mrs Bello from the corner shop stood in her doorway holding a ruined box of birthday cards, and for the first time in my life I saw an adult cry in public.\n\n(4) What I remember most, though, is what happened next. People who had never spoken to each other turned up with shovels and buckets. The bakery, its own ovens ruined, handed out bread from a neighbouring town. Teenagers who were usually accused of doing nothing carried furniture for strangers until it was dark. Within a week, Mrs Bello's shop had reopened, its shelves half-empty but its door wide open.\n\n(5) The river is polite again now. But nobody in our town quite trusts it, and nobody quite forgets what we did when it wasn't.",
      "parts": [
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-1",
          "question": "At what time did the water reach the high street, according to paragraph 2? [1]",
          "modelAnswer": "At four o'clock in the morning.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-2",
          "question": "Use your own words to explain what the text means by 'minded its own business' (paragraph 1). [2]",
          "modelAnswer": "minded: kept to, paid attention only to\nits own business: its own affairs, so it did not interfere with or trouble the town",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-3",
          "question": "Use your own words to explain what the text means by 'sour and rotten' (paragraph 3). [2]",
          "modelAnswer": "sour: sharp and unpleasant, like something gone off\nrotten: decaying or decomposing, like food that has gone bad",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-4",
          "question": "Reread paragraph 1 ('The river … high street.'). Give two things people did to prepare for the flood. [2]",
          "modelAnswer": "They carried their rugs upstairs.\nThey raised the sofa off the floor on bricks.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-5",
          "question": "Reread paragraph 3 ('By the next … in public.'). Identify two signs of the damage the flood left behind. [2]",
          "modelAnswer": "Thick mud covered every floor.\nA sour, rotten smell got into everything, and shop stock such as birthday cards was ruined.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-6",
          "question": "Reread paragraph 4 ('What I remember … wide open.'). Explain how the people of the town helped each other after the flood. [3]",
          "modelAnswer": "Strangers came to clear up with shovels and buckets.\nThe bakery gave out bread brought from another town, even though its own ovens were ruined.\nTeenagers carried furniture for people they did not know until it got dark.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-7",
          "question": "Reread paragraphs 1 and 2. Explain, using your own words as far as possible, why the flood took the town by surprise. [3]",
          "modelAnswer": "The river had always been calm and slow and had never left its banks.\nPeople were so sure it would not reach the town centre that they only made small preparations.\nThe water arrived in the early hours, while people were asleep.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-8",
          "question": "Why does the writer use the word 'polite' rather than the word 'calm' to describe the river (paragraph 1)? [2]",
          "modelAnswer": "Polite makes the river seem like a well-behaved person who respects others, not just still water.\nIt suggests the river could choose how to behave, so the flood feels like a betrayal, which 'calm' would not show.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-flood-9",
          "question": "Explain what the writer suggests in the phrase 'a single orange that bobbed along like a small sun' (paragraph 2). [3]",
          "modelAnswer": "The bright orange stands out against the brown flood water.\nIt is a strange, almost funny detail in the middle of a disaster, as \"absurdly\" shows.\nThe light, bobbing movement and the image of a sun add a small touch of cheerfulness or hope.",
          "marks": 3
        }
      ],
      "form": "full",
      "labels": [
        "(a)",
        "(b)(i)",
        "(b)(ii)",
        "(c)",
        "(d)",
        "(e)(i)",
        "(e)(ii)",
        "(f)(i)",
        "(f)(ii)"
      ]
    },
    {
      "id": "marks-timing.p-full-tram",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text A, *The last tram*, a newspaper column, and answer the questions.\n\n(1) Next month, after ninety-one years, the number 7 tram will make its final journey. The city council describes the decision as \"modernisation\". The trams are slow, it says, expensive to repair and in the way of traffic. A fleet of electric buses will replace them, quieter, cheaper and, we are assured, just as charming.\n\n(2) I have ridden the number 7 for most of my life, so I am not a neutral witness. I know the trams are slow; that is partly the point. On a number 7 you can read a whole chapter between the station and the university. The seats are wooden and polished by generations of passengers. When it rains, the windows steam up, and children draw faces on them, as I did, as my mother did.\n\n(3) Nor is the council entirely wrong. The trams break down more often than anyone admits. Last winter I spent forty minutes on a stranded number 7 outside the fish market, and I did not feel especially charmed. The buses will run more often and will reach the new housing estates the tram lines never served. For thousands of people, that will matter more than polished seats.\n\n(4) Still, something will be lost, and it is worth naming. A city is not only a machine for moving people from one place to another. It is also a collection of shared habits and small rituals that remind us we belong to the same place. The tram bell at the corner of Market Street is one of them. On the last day, I suspect, the crowds will be large, the speeches will be short and many of us will be standing at that corner, listening for it.\n\n(5) Then we will catch the bus.",
      "parts": [
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-1",
          "question": "How long has the number 7 tram been running, according to paragraph 1? [1]",
          "modelAnswer": "Ninety-one years.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-2",
          "question": "Use your own words to explain what the text means by 'neutral witness' (paragraph 2). [2]",
          "modelAnswer": "neutral: not taking sides, unbiased\nwitness: someone who has seen or experienced what they describe",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-3",
          "question": "Use your own words to explain what the text means by 'shared habits' (paragraph 4). [2]",
          "modelAnswer": "shared: common to many people, done together\nhabits: routines, things people do regularly",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-4",
          "question": "Reread paragraph 1 ('Next month … charming.'). Give two reasons the council gives for replacing the trams. [2]",
          "modelAnswer": "The trams are slow and get in the way of other traffic.\nThey cost a lot to repair.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-5",
          "question": "Reread paragraph 3 ('Nor is … seats.'). Identify two advantages of the buses that the writer accepts. [2]",
          "modelAnswer": "The buses will run more often than the trams.\nThey will reach new housing estates that the trams never served.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-6",
          "question": "Reread paragraph 2 ('I have ridden … my mother did.'). Explain why the writer values the slow tram journeys. [3]",
          "modelAnswer": "The slow ride gives passengers time to read a whole chapter.\nThe wooden seats polished by generations give a sense of history.\nDrawing on the steamed-up windows is a family tradition passed down from mother to child.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-7",
          "question": "Reread paragraph 4 ('Still, something … listening for it.'). Explain, using your own words as far as possible, what the writer thinks the city will lose when the tram stops. [3]",
          "modelAnswer": "A routine that many people share and take part in together.\nThe feeling that everyone belongs to the same community.\nA familiar sound, the bell at the corner, that marks the place as their own.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-8",
          "question": "Why does the writer put 'modernisation' in inverted commas rather than writing it without them (paragraph 1)? [2]",
          "modelAnswer": "The inverted commas show it is the council's word, quoted, not the writer's own.\nThey suggest doubt or sarcasm: the writer is not convinced the change is really an improvement.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "marks-timing.p-full-tram-9",
          "question": "Explain what the writer suggests in the final sentence: 'Then we will catch the bus.' [3]",
          "modelAnswer": "The writer accepts, with some resignation, that life will go on after the tram.\nThe short, flat sentence is an anticlimax after the emotional paragraph before it.\nIt hints that practical needs win over feelings, with a touch of dry humour.",
          "marks": 3
        }
      ],
      "form": "full",
      "labels": [
        "(a)",
        "(b)(i)",
        "(b)(ii)",
        "(c)",
        "(d)",
        "(e)(i)",
        "(e)(ii)",
        "(f)(i)",
        "(f)(ii)"
      ]
    },
    {
      "id": "marks-timing.p-marks-q1",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many marks is Question 1 worth?",
      "options": [
        {
          "text": "80",
          "feedback": "That's the whole paper."
        },
        {
          "text": "10",
          "feedback": "That's half of it."
        },
        {
          "text": "40",
          "feedback": "That's a Paper 2 section."
        },
        {
          "text": "20",
          "correct": true,
          "feedback": "Yes. Each of the four Paper 1 questions is worth 20."
        }
      ]
    },
    {
      "id": "marks-timing.p-minute-mark",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "About how long should you spend on a 3-mark sub-question in Question 1?",
      "options": [
        {
          "text": "About 10 minutes",
          "feedback": "Too long for 3 marks."
        },
        {
          "text": "As long as needed",
          "feedback": "Plan by the marks."
        },
        {
          "text": "About 3 minutes",
          "correct": true,
          "feedback": "Yes. Roughly a minute a mark."
        },
        {
          "text": "About 30 seconds",
          "feedback": "Too short to make three points."
        }
      ]
    },
    {
      "id": "marks-timing.p-stuck",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You have 6 minutes left for Question 1. Parts (f)(i) [2] and (f)(ii) [3] are unanswered, and you've rewritten (a) [1] three times. What's the best use of the time?",
      "options": [
        {
          "text": "Answer (f)(i) and (f)(ii) with one clear point per mark, then check own-words answers if time is left",
          "correct": true,
          "feedback": "Yes. Five marks are waiting in (f)."
        },
        {
          "text": "Perfect (a) further",
          "feedback": "It's only worth 1 mark."
        },
        {
          "text": "Re-read the whole of Text A",
          "feedback": "There isn't time; go straight to (f)."
        },
        {
          "text": "Start Question 2 straight away",
          "feedback": "Five marks are still available in (f)."
        }
      ]
    },
    {
      "id": "marks-timing.p-tap-marks",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two parts of the question that tell you where to look and how many points to make.",
      "text": "[Re-read lines 8–14]. Give three reasons why the plan failed. ([3 marks])",
      "explanation": "The line reference says where to look; the marks say how many points.",
      "form": "tap"
    },
    {
      "id": "marks-timing.p-sort-length",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "How long should each answer be?",
      "columns": [
        "A word or phrase",
        "Two points",
        "Four points"
      ],
      "rows": [
        {
          "label": "[1] Identify the word that shows…",
          "answer": [
            0
          ]
        },
        {
          "label": "[2] Give two reasons…",
          "answer": [
            1
          ]
        },
        {
          "label": "[4] How does the writer show…? Support your answer.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "One mark, one point.",
      "form": "table"
    },
    {
      "id": "marks-timing.p-fix-total",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Question 1's nine items are worth 1, 2, 2, 2, 2, 3, 3, 2 and 3 marks. Type the total.",
      "fields": [
        {
          "answers": [
            "20"
          ],
          "format": "text"
        }
      ],
      "explanation": "1 + 2 + 2 + 2 + 2 + 3 + 3 + 2 + 3 = 20.",
      "form": "fix"
    },
    {
      "id": "marks-timing.p-fix-minutes",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Paper 1 is 120 minutes. About 15 are for reading. The rest is shared equally between four questions. Type the number of minutes for each question, to the nearest whole minute.",
      "fields": [
        {
          "answers": [
            "26",
            "26 minutes"
          ],
          "format": "text"
        }
      ],
      "explanation": "(120 − 15) ÷ 4 = 26.25, so about 26 minutes.",
      "form": "fix"
    },
    {
      "id": "marks-timing.p-short-routine",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two things you should do before you start writing your answers to Question 1. [2]",
      "modelAnswer": "Read all the sub-questions first, so you know what to look for in Text A.\nUnderline the command words, line references and any own-words instructions.",
      "form": "short"
    },
    {
      "id": "marks-timing.p-short-marks",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain two ways the marks for a sub-question should affect your answer. [2]",
      "modelAnswer": "The number of marks shows how many separate points you need to make.\nThe marks show how long to spend, about a minute a mark, so time is shared fairly.",
      "form": "short"
    },
    {
      "id": "marks-timing.p-short-overrun",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student finishes Question 1 in 45 minutes. Explain why this is a problem and give two ways to avoid it. [3]",
      "modelAnswer": "It takes far longer than about 25 minutes, so Questions 2–4 will be rushed and lose marks.\nThey should write to the marks: one clear point per mark, without extra explanation.\nThey should skip any question they are stuck on and come back to it later.",
      "form": "short"
    },
    {
      "id": "marks-timing.p-st-plan",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Question 1 has nine items: (a) [1], (b)(i) [2], (b)(ii) [2], (c) [2], (d) [2], (e)(i) [3], (e)(ii) [3], (f)(i) [2], (f)(ii) [3].",
      "parts": [
        {
          "kind": "typed",
          "id": "marks-timing.p-st-plan-1",
          "question": "Type the total number of marks for (e)(i) and (e)(ii) together.",
          "fields": [
            {
              "answers": [
                "6"
              ],
              "format": "text"
            }
          ],
          "explanation": "3 + 3 = 6.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "marks-timing.p-st-plan-2",
          "question": "Which item deserves the least time?",
          "options": [
            {
              "text": "(c)",
              "feedback": "2 marks."
            },
            {
              "text": "(f)(ii)",
              "feedback": "3 marks."
            },
            {
              "text": "(e)(i)",
              "feedback": "3 marks."
            },
            {
              "text": "(a)",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "marks-timing.p-st-plan-3",
          "question": "(b)(i) asks you to explain a two-word phrase in your own words for 2 marks. How should you earn both marks? [2]",
          "modelAnswer": "Explain both words of the phrase, one mark for each word.\nUse precise words of your own for each, not the text's words or vague ones like good.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
