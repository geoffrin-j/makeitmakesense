import type { Topic } from "../../schema";
import { SEED_VAULTS, textOf } from "../../texts";

// 0500 (2027–2029) Paper 1 Question 1: comprehension of Text A, 20 marks (R1–R5). Layout from the 2027 specimen paper
// and mark scheme: nine items, (a) [1], (b)(i) [2], (b)(ii) [2], (c) [2], (d) [2], (e)(i) [3], (e)(ii) [3], (f)(i) [2],
// (f)(ii) [3]. Text A in the specimen (and in June 2024) is an informative article. Notes, then a workshop.

export const q1Subquestions: Topic = {
  id: "q1-subquestions",
  title: "The Question 1 sub-questions",
  summary: "What Paper 1 Question 1 looks like: nine short items on Text A, an informative article, worth 20 marks: finding a detail, explaining phrases in your own words, giving or identifying two points, explaining in three points, and two questions on the writer's word choices. How to recognise and answer each.",
  minutes: 20,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The shape of Question 1",
          text: "Question 1 is on **Text A**, usually an informative article. It has **nine items**, lettered (a) to (f), some split into (i) and (ii). They follow the text from beginning to end, and **no item is worth more than 3 marks**.\nMost items point to a paragraph by quoting its first and last words: *Reread paragraph 3 ('Scientists found … nearby.')*.",
        },
        {
          heading: "The nine items",
          text: "1. **(a) [1]** Find one detail: *What is the other name for…, according to paragraph 1?*\n2. **(b)(i) and (b)(ii) [2 each]** Own words for a short phrase: one mark for each part.\n3. **(c) and (d) [2 each]** *Give two… / Identify two…* from a named paragraph.\n4. **(e)(i) and (e)(ii) [3 each]** *Explain why…*, often *using your own words as far as possible*: three points.\n5. **(f)(i) [2]** *Why does the writer use the word 'X' rather than 'Y'?*\n6. **(f)(ii) [3]** *Explain what the writer suggests in the phrase '…'*.",
        },
        {
          heading: "The (f) items: the writer's choices",
          text: "- **(f)(i):** say what the chosen word **adds**: how sudden, how big, what it makes you picture. Then say what the plainer word would **miss**. Two ideas for 2 marks.\n- **(f)(ii):** take the phrase apart word by word and give **three things it suggests**, one per mark.",
        },
        {
          heading: "Lighthouse supplies",
          tone: "example",
          text: "Text: *Lighthouse keepers once lived in total isolation. Supplies arrived by boat every few weeks, and in storms the boat might not come at all.*\n- (a) *How did supplies reach the keepers?* → **By boat.**\n- (b)(i) *Explain 'total isolation'.* → *total*: complete; *isolation*: being cut off from other people → **completely cut off and alone.**\n- (f)(i) *Why 'isolation' rather than 'quiet'?* → **Isolation shows they were cut off from all people and help, suggesting loneliness and danger; quiet would only describe a lack of noise.**",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Read all nine items before reading Text A closely: they tell you what to look for, in order.\n- The marks and the space show how many points to give.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Giving several answers \"just in case\": answers that try to cover all possibilities aren't credited.\n- Answering (e) entirely in the words of the text.\n- Writing a paragraph for a 1-mark item.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Text A", meaning: "The first text on the Paper 1 insert, usually an informative article; Question 1 is about it." },
        { term: "Command word", meaning: "The word in a question that says what to do: Give, Identify, Explain…" },
      ],
      points: [
        "Nine items, 20 marks: (a) 1; (b)(i), (b)(ii), (c), (d) 2 each; (e)(i), (e)(ii) 3 each; (f)(i) 2; (f)(ii) 3.",
        "(b): explain every part of the phrase in your own words, a mark for each.",
        "(e): three points, in your own words as far as possible.",
        "(f)(i): what the chosen word adds that the other word wouldn't. (f)(ii): three things the phrase suggests.",
      ],
      mistakes: ["Giving several answers \"just in case\": answers that cover all possibilities aren't credited.", "Answering (e) entirely in the words of the text."],
      examTips: ["Read all nine items before reading Text A closely: they tell you what to look for, in order."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text A with the kinds of items Question 1 asks. Recognise each type, then answer the trickiest ones.",
    },
    {
      type: "read",
      label: "Text A",
      title: "The seed vaults",
      intro: "Read Text A once for the gist: about three minutes. It stays one tap away at the top of the screen.",
      text: textOf(SEED_VAULTS),
    },
    {
      type: "try",
      label: "Recognise the items",
      question: {
        kind: "grid",
        id: "q1-subquestions.w-types",
        question: "Which kind of item is each?",
        columns: ["Find a detail", "Own words", "Give two", "Writer's choice"],
        rows: [
          { label: "(a) How many packets of seeds are stored, according to paragraph 1?", answer: [0] },
          { label: "(b)(i) Use your own words to explain 'high-yielding varieties' (paragraph 3).", answer: [1] },
          { label: "(c) Reread paragraph 3. Give two reasons why crop variety is at risk.", answer: [2] },
          { label: "(f)(i) Why does the writer use the word 'safe' rather than 'store' (paragraph 1)?", answer: [3] },
        ],
        explanation: "The wording of each item tells you its type, and so how to answer it.",
      },
    },
    {
      type: "try",
      label: "(a)",
      question: {
        kind: "typed",
        id: "q1-subquestions.w-a",
        question: "How many packets of seeds are stored, according to paragraph 1? [1]",
        fields: [{ answers: ["more than a million", "over a million", "more than one million", "over one million", "more than 1 million", "over 1 million", "a million", "more than 1,000,000"], format: "text" }],
        explanation: "*More than a million packets of seeds.*",
      },
    },
    {
      type: "try",
      label: "(b)(i)",
      question: {
        kind: "written",
        id: "q1-subquestions.w-b",
        question: "Use your own words to explain what the text means by 'high-yielding varieties' (paragraph 3). [2]",
        modelAnswer: "high-yielding: producing large harvests or crops\nvarieties: types or kinds of a plant",
        source: "text",
        redraft: true,
      },
    },
    {
      type: "samples",
      id: "q1-subquestions.samples",
      prompt: "Item (f)(i): *Why does the writer use the word 'safe' rather than the word 'store' to describe the vault (paragraph 1)?* [2] Rate each answer.",
      scale: ["0 marks", "1 mark", "2 marks"],
      samples: [
        { name: "Answer A", text: "Because the vault is a safe.", level: 0, verdict: "Repeats the word without explaining what it adds." },
        { name: "Answer B", text: "A safe is where you lock away valuable things, so it shows the seeds are precious. It also suggests they are protected from danger, which 'store' doesn't.", level: 2, verdict: "Two ideas (precious; protected), and a contrast with *store*." },
        { name: "Answer C", text: "It suggests the seeds are valuable.", level: 1, verdict: "One valid idea for two marks." },
      ],
    },
    {
      type: "try",
      label: "(f)(ii)",
      messages: ["The last item: take the phrase apart and give three things it suggests."],
      question: {
        kind: "written",
        id: "q1-subquestions.w-f",
        question: "Explain what the writer suggests in the phrase 'the quiet halls in the mountain, waiting for the day they are needed' (paragraph 6). [3]",
        modelAnswer: "The vault is calm, still and hidden away, almost forgotten.\nIts value lies in the future: it is a back-up for a crisis that may come.\n\"Waiting\" makes the halls seem patient and ready, like a guardian.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "q1-subquestions.teach",
      prompt: "Teach it: what are the nine items in Question 1, and how do you answer each kind?",
      modelAnswer:
        "Question 1 has nine items on Text A, in text order. (a) asks for one detail. (b)(i) and (ii) ask you to explain a short phrase in your own words, with a mark for each part of the phrase. (c) and (d) ask you to give or identify two points from a named paragraph. (e)(i) and (ii) ask you to explain something in three points, mostly in your own words. (f)(i) asks why the writer chose one word rather than another, and (f)(ii) what a phrase suggests, one idea per mark. Stay in the named paragraph and let the marks decide how many points to give.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "q1-subquestions.exam-sort",
          question: "Which item of Question 1 is each like?",
          columns: ["(a) find it", "(b) own words", "(c)/(d) two points", "(f) writer's choice"],
          rows: [
            { label: "What is the other name for the island, according to paragraph 1?", answer: [0] },
            { label: "Use your own words to explain what the text means by 'scarcely visible'.", answer: [1] },
            { label: "Identify two reasons why the bridge was closed.", answer: [2] },
            { label: "Why does the writer use the word 'swarmed' rather than the word 'arrived'?", answer: [3] },
          ],
          explanation: "The wording shows the item type.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "q1-subquestions.exam-mcq",
          question: "Which text is Question 1 on?",
          options: [
            { text: "Text A", correct: true, feedback: "Yes." },
            { text: "Text B", feedback: "Text B is for the summary (Question 2)." },
            { text: "Text C", feedback: "Text C is for Questions 3 and 4." },
            { text: "All three texts", feedback: "Each question has its own text." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "q1-subquestions.exam-short",
          question: "Text: *Prices did not rise; they soared.* Why does the writer use the word *soared* rather than the word *rose*? [2]",
          modelAnswer: "Soared suggests prices went up very quickly and a very long way.\nIt is dramatic, like a bird flying high, while rose shows only that they went up.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "q1-subquestions.p-full-night-market",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text A, *The night market*, a travel writer's account, and answer the questions.\n\n(1) The night market appears without warning. At six o'clock the car park behind the bus station is grey and empty; by seven it has become a town of lights. Traders arrive in battered vans and unfold their stalls with the speed of people who have done it ten thousand times: poles slot together, awnings snap open, strings of bulbs are hung and switched on.\n\n(2) The first thing that reaches you is the smoke. It drifts from a row of grills where skewers of chicken and corn hiss over the coals, and it carries the smell of chilli and charred sugar halfway across the town. The second is the noise: a cheerful roar of bargaining, sizzling oil and music from three different radios, none of them playing the same song.\n\n(3) I had come for the food, but I stayed for the people. A woman selling sweet pancakes remembered me from the night before and slipped an extra one into my bag, refusing to take any more money. Two boys, no older than ten, ran a stall selling phone covers and argued about prices with the seriousness of bankers. An old man sat quietly behind a table of hand-carved wooden birds; he did not call out to customers, and he did not need to. People stopped anyway.\n\n(4) By midnight the crowds have thinned. The traders count their takings, swap leftover food with each other and joke about the customers who haggled hardest. Then, as quickly as it arrived, the market folds itself away. By one o'clock the car park is empty again, and only the smell of smoke, caught in your clothes, tells you it was ever there.",
      "parts": [
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-1",
          "question": "What time has the car park become 'a town of lights', according to paragraph 1? [1]",
          "modelAnswer": "By seven o'clock.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-2",
          "question": "Use your own words to explain what the text means by 'battered vans' (paragraph 1). [2]",
          "modelAnswer": "battered: damaged and worn out by years of hard use\nvans: vehicles or small trucks used to carry goods",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-3",
          "question": "Use your own words to explain what the text means by 'charred sugar' (paragraph 2). [2]",
          "modelAnswer": "charred: burnt or blackened by the heat of the grill\nsugar: something sweet, a sweet coating or ingredient",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-4",
          "question": "Reread paragraph 2 ('The first thing … same song.'). Give two things that reach visitors as they arrive at the market. [2]",
          "modelAnswer": "The smoke from the grills, carrying the smell of the food.\nThe noise of bargaining, cooking and several radios.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-5",
          "question": "Reread paragraph 3 ('I had come … stopped anyway.'). Identify two ways in which the pancake seller is kind to the writer. [2]",
          "modelAnswer": "She remembers the writer from the night before.\nShe gives the writer an extra pancake free, refusing more money.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-6",
          "question": "Reread paragraph 3. Explain why the writer finds the people at the market more memorable than the food. [3]",
          "modelAnswer": "The pancake seller's generosity and friendliness make the writer feel welcome.\nThe young boys are entertaining, bargaining as seriously as adults.\nThe old man's quiet skill draws people to him without any effort to sell.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-7",
          "question": "Reread paragraph 4 ('By midnight … ever there.'). Explain, using your own words as far as possible, what happens at the market after midnight. [3]",
          "modelAnswer": "Fewer people are left as the customers go home.\nThe traders add up their money, share unsold food and laugh about the toughest bargainers.\nThe stalls are packed up quickly, so within an hour the car park is bare again.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-8",
          "question": "Why does the writer use the word 'roar' rather than the word 'sound' to describe the noise of the market (paragraph 2)? [2]",
          "modelAnswer": "Roar suggests the noise is very loud and powerful, even overwhelming.\nIt suggests many voices and noises blending into one lively, energetic din, which 'sound' does not show.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-night-market-9",
          "question": "Explain what the writer suggests about the market in the phrase 'the market folds itself away' (paragraph 4). [3]",
          "modelAnswer": "The packing up happens quickly and neatly, as if without effort.\nThe market seems almost alive or magical, as though it packs itself up.\nIt is only temporary, disappearing as suddenly as it appeared.",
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
      "id": "q1-subquestions.p-full-bamboo",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text A, *The grass that builds cities*, an article, and answer the questions.\n\n(1) Walk past a building site in Hong Kong and you may see something surprising: workers climbing scaffolding that rises thirty storeys or more, built not from steel tubes but from poles of bamboo tied together with plastic strips. To visitors it can look alarmingly fragile. For generations, builders there have trusted it.\n\n(2) Bamboo is not a tree but a giant grass, and it grows with astonishing speed. Some species can grow almost a metre in a single day, and a stem can reach its full height within a few months. Once cut, bamboo grows back from the same roots, so a bamboo forest can be harvested again and again without being replanted.\n\n(3) Its strength is just as remarkable. Bamboo stems are hollow, but they are divided at intervals by solid joints, which stop them from buckling. For its weight, bamboo is extremely strong when pulled, and it bends in high winds rather than snapping. Builders also value it because it is light, cheap and quick to put up and take down.\n\n(4) Architects have begun to notice. In parts of Asia, Africa and South America, bamboo is being used for schools, bridges and homes, and some designers praise it as a greener alternative to concrete and steel, whose production releases huge amounts of carbon dioxide.\n\n(5) Bamboo does have weaknesses. Untreated, it can be attacked by insects and fungi, and it rots if it stays wet. No two poles are exactly alike, which makes it harder for engineers to calculate how much weight a structure can safely hold. For these reasons, many building regulations still do not allow it to be used for large permanent buildings.\n\n(6) Its supporters are patient. A material that grows back by itself, they point out, has time on its side.",
      "parts": [
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-1",
          "question": "What are the bamboo poles in the scaffolding tied together with, according to paragraph 1? [1]",
          "modelAnswer": "Plastic strips.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-2",
          "question": "Use your own words to explain what the text means by 'alarmingly fragile' (paragraph 1). [2]",
          "modelAnswer": "alarmingly: worryingly, in a way that frightens people\nfragile: weak and easily broken",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-3",
          "question": "Use your own words to explain what the text means by 'astonishing speed' (paragraph 2). [2]",
          "modelAnswer": "astonishing: amazing, extremely surprising\nspeed: how fast it happens, its rate of growth",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-4",
          "question": "Reread paragraph 2 ('Bamboo is not … replanted.'). Give two facts that show bamboo grows quickly. [2]",
          "modelAnswer": "Some kinds grow nearly a metre in one day.\nA stem can reach its full height in a few months.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-5",
          "question": "Reread paragraph 3 ('Its strength … take down.'). Identify two reasons, apart from its strength, why builders like using bamboo. [2]",
          "modelAnswer": "It is light and cheap.\nIt is quick to put up and take down.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-6",
          "question": "Reread paragraphs 2 and 4. Explain why some people think bamboo is good for the environment. [3]",
          "modelAnswer": "It grows back from its roots after cutting, so it does not need replanting.\nIt grows so fast that the same forest can be harvested again and again.\nIt could replace concrete and steel, whose production releases a great deal of carbon dioxide.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-7",
          "question": "Reread paragraph 5 ('Bamboo does … buildings.'). Explain, using your own words as far as possible, why bamboo is not yet widely used for large permanent buildings. [3]",
          "modelAnswer": "Unless it is treated, insects and fungus can damage it, and it decays if it stays damp.\nEvery pole is different, so engineers find it hard to work out how much load is safe.\nThe rules for building often forbid it for big permanent structures.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-8",
          "question": "Why does the writer use the word 'buckling' rather than the word 'breaking' (paragraph 3)? [2]",
          "modelAnswer": "Buckling means bending or collapsing inwards under pressure, which is how a hollow tube would fail.\nIt is more precise: it explains how the solid joints help the stems keep their shape, which 'breaking' would not show.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-bamboo-9",
          "question": "Explain what the writer suggests in the phrase 'has time on its side' (paragraph 6). [3]",
          "modelAnswer": "Bamboo keeps growing back, so there will always be more of it.\nIts supporters believe it will be accepted in the end, even if the rules change slowly.\nThere is a play on words: bamboo literally grows over time, so waiting suits it.",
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
      "id": "q1-subquestions.p-full-beekeeper",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text A, *The beekeeper of the hillside*, a magazine article, and answer the questions.\n\n(1) Grace Mwangi did not choose bees; they chose her. Twelve years ago, a swarm settled in the mango tree outside her kitchen window, and instead of calling someone to remove it, she borrowed a book from the library. Today she keeps sixty hives on the hillside above her village, and her honey is sold in shops two hundred kilometres away.\n\n(2) Beekeeping, she insists, is mostly patience. \"People imagine it is exciting,\" she says, lifting the lid of a hive with slow, deliberate movements. \"It is not. You move quietly, you watch, and you wait. The bees will tell you what they need if you are calm enough to notice.\" Thousands of bees crawl over her bare hands. She does not flinch.\n\n(3) The work has changed the village as well as Grace. She has trained more than forty local farmers, many of them women, to keep their own hives, and the extra income has paid for school fees, new roofs and, in one case, a small truck. Farmers have also noticed that their crops do better: bees pollinate the coffee and beans on the slopes, and harvests have grown.\n\n(4) Not everything has been easy. Two dry seasons in a row left the hives short of flowers, and Grace lost almost a third of her colonies. Pesticides sprayed on a neighbouring estate killed bees in their thousands. She speaks about these losses quietly, without self-pity. \"You cannot control the weather,\" she says. \"You can only plant more trees and hope.\"\n\n(5) She has planted more than three thousand so far.",
      "parts": [
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-1",
          "question": "How many hives does Grace keep today, according to paragraph 1? [1]",
          "modelAnswer": "Sixty.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-2",
          "question": "Use your own words to explain what the text means by 'swarm settled' (paragraph 1). [2]",
          "modelAnswer": "swarm: a large group of bees flying together\nsettled: came to rest and stayed in one place",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-3",
          "question": "Use your own words to explain what the text means by 'deliberate movements' (paragraph 2). [2]",
          "modelAnswer": "deliberate: slow, careful and done on purpose\nmovements: the actions she makes, the way she moves her body",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-4",
          "question": "Reread paragraph 2 ('Beekeeping … flinch.'). Give two things Grace says a beekeeper must do. [2]",
          "modelAnswer": "Move quietly around the hives.\nWatch and wait calmly, noticing what the bees need.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-5",
          "question": "Reread paragraph 3 ('The work … grown.'). Identify two things the extra income from bees has paid for. [2]",
          "modelAnswer": "School fees for the farmers' children.\nNew roofs, or in one case a small truck.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-6",
          "question": "Reread paragraph 3. Explain how Grace's work has benefited her village. [3]",
          "modelAnswer": "She has taught over forty farmers, many of them women, to keep bees themselves.\nThe honey brings in extra money for school fees, roofs and even a truck.\nThe bees pollinate the coffee and beans, so the farmers' harvests are bigger.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-7",
          "question": "Reread paragraph 4 ('Not everything … and hope.'). Explain, using your own words as far as possible, the difficulties Grace has faced and how she responds to them. [3]",
          "modelAnswer": "Two years with little rain meant too few flowers, and nearly a third of her colonies died.\nChemicals sprayed on nearby farmland killed huge numbers of her bees.\nShe stays calm and does not feel sorry for herself, planting trees to help the bees in future.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-8",
          "question": "Why does the writer say the bees 'chose' Grace rather than that she 'found' them (paragraph 1)? [2]",
          "modelAnswer": "It suggests Grace did not plan to keep bees: it happened to her, as if by fate.\nIt makes the bees seem active, as though they picked her specially, which hints she was meant to do this work.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-full-beekeeper-9",
          "question": "Explain what the writer suggests about Grace in the final paragraph: 'She has planted more than three thousand so far.' [3]",
          "modelAnswer": "She acts on her words: she does not just hope, she plants trees.\nThe huge number shows how determined and hard-working she is.\n\"so far\" suggests she will keep going, and the short, separate sentence makes the reader admire her.",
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
      "id": "q1-subquestions.p-text-a",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Question 1 of Paper 1 is about which text?",
      "options": [
        {
          "text": "Text C",
          "feedback": "Text C is for Questions 3 and 4."
        },
        {
          "text": "Any text you choose",
          "feedback": "Each question has its own text."
        },
        {
          "text": "Text A",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Text B",
          "feedback": "Text B is the summary text (Question 2)."
        }
      ]
    },
    {
      "id": "q1-subquestions.p-command",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*What impression does the writer give of the village?* Which skill is this?",
      "options": [
        {
          "text": "Spelling",
          "feedback": "No."
        },
        {
          "text": "Finding explicit information",
          "feedback": "*Impression* asks for implied meaning."
        },
        {
          "text": "Inference: what the details suggest",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Writing a summary",
          "feedback": "It's one short answer."
        }
      ]
    },
    {
      "id": "q1-subquestions.p-combined",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Explain, using your own words, what the writer suggests about the guide's attitude to tourists.* What must your answer do?",
      "options": [
        {
          "text": "Retell what the guide does",
          "feedback": "It asks what is suggested."
        },
        {
          "text": "Quote the key phrase",
          "feedback": "*Own words* rules out quoting."
        },
        {
          "text": "Give one word only",
          "feedback": "*Explain* needs more."
        },
        {
          "text": "Infer the attitude and explain it without lifting the text's words",
          "correct": true,
          "feedback": "Yes. Two skills in one question."
        }
      ]
    },
    {
      "id": "q1-subquestions.p-tap-command",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the command word that tells you to find information stated in the text.",
      "text": "[Identify] the phrase in paragraph 2 that shows the room was cold.",
      "explanation": "*Identify* asks you to find it.",
      "form": "tap"
    },
    {
      "id": "q1-subquestions.p-tap-instruction",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the instruction that means you must not lift words from the text.",
      "text": "Explain, [using your own words], why the writer felt uneasy. [2]",
      "explanation": "*Using your own words* rules out lifting.",
      "form": "tap"
    },
    {
      "id": "q1-subquestions.p-sort-skill",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which skill does each sub-question test?",
      "columns": [
        "Find it",
        "Own words",
        "Infer"
      ],
      "rows": [
        {
          "label": "Give two things the narrator saw.",
          "answer": [
            0
          ]
        },
        {
          "label": "Using your own words, explain *bewildered*.",
          "answer": [
            1
          ]
        },
        {
          "label": "What does her silence suggest?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Command words show the skill.",
      "form": "table"
    },
    {
      "id": "q1-subquestions.p-sort-type",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which type is each sub-question?",
      "columns": [
        "Word in context",
        "Attitude",
        "Writer's effect"
      ],
      "rows": [
        {
          "label": "Give the meaning of *brittle* as it is used in line 4.",
          "answer": [
            0
          ]
        },
        {
          "label": "What does the writer think of the new museum?",
          "answer": [
            1
          ]
        },
        {
          "label": "Explain how the phrase *a wall of noise* helps you imagine the crowd.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Each tests a different skill.",
      "form": "table"
    },
    {
      "id": "q1-subquestions.p-fix-command",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the one command word that would begin a question asking you to find a phrase stated in the text (it begins with *I*).",
      "fields": [
        {
          "answers": [
            "Identify",
            "identify"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Identify* asks you to find it.",
      "form": "fix"
    },
    {
      "id": "q1-subquestions.p-short-word-choice",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Text: *A stampede of shoppers poured through the doors as the sale began.* Why does the writer use the word *stampede* rather than the word *crowd*? [2]",
      "modelAnswer": "Stampede suggests the shoppers rushed in wildly, like a herd of frightened animals.\nIt shows speed, force and a lack of control, which the neutral word crowd does not.",
      "form": "short"
    },
    {
      "id": "q1-subquestions.p-short-recognise",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "For each sub-question, say what it asks you to do: (i) *Give the meaning of \"brittle\" as used in the text.* (ii) *Using your own words, explain why she left.* (iii) *What does his laugh suggest?* [3]",
      "modelAnswer": "(i) Give the meaning that fits this context, not just the usual meaning.\n(ii) Explain the reason without copying the text's key words.\n(iii) Infer what the laugh implies, such as a feeling, from the clues.",
      "form": "short"
    },
    {
      "id": "q1-subquestions.p-short-identify-explain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between a sub-question that says *Identify the phrase…* and one that says *Explain how the writer suggests…*. How should your answers differ? [3]",
      "modelAnswer": "Identify asks you only to find and quote the right words from the text.\nExplain how asks you to show what the words suggest and how they create that effect.\nSo an Identify answer is a short quotation, while an Explain answer needs quotation plus explanation.",
      "form": "short"
    },
    {
      "id": "q1-subquestions.p-st-bakery",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract.\n(1) The bakery opened at five, but the queue began at half past four. People stood in the dark, stamping their feet against the cold, talking quietly. When the door finally opened, a wave of warm air rolled out, smelling of butter and cinnamon.",
      "parts": [
        {
          "kind": "mcq",
          "id": "q1-subquestions.p-st-bakery-1",
          "question": "Re-read the extract. When did the queue begin?",
          "options": [
            {
              "text": "At five",
              "feedback": "That's when it opened."
            },
            {
              "text": "At midnight",
              "feedback": "Not stated."
            },
            {
              "text": "At half past four",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "At six",
              "feedback": "Not stated."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "q1-subquestions.p-st-bakery-2",
          "question": "Tap the detail that suggests it was cold.",
          "text": "People stood in the dark, [stamping their feet] against the cold.",
          "explanation": "Stamping feet to keep warm.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-st-bakery-3",
          "question": "Using your own words, explain what *a wave of warm air rolled out* means. [2]",
          "modelAnswer": "A large rush of heat came out all at once.\nIt spread outwards over the people waiting.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "q1-subquestions.p-st-island",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\n(1) The island had one road, one shop and, according to the sign at the harbour, \"a warm welcome for all\". The shop shut at noon. The road ended in a field of sheep. As for the welcome, I was still waiting for it on my third day.",
      "parts": [
        {
          "kind": "written",
          "id": "q1-subquestions.p-st-island-1",
          "question": "Give two details that show how small the island is. [2]",
          "modelAnswer": "It has only one road and one shop.\nThe road ends in a field of sheep.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "q1-subquestions.p-st-island-2",
          "question": "What is the writer's attitude to the sign's promise of *a warm welcome for all*? Support your answer. [2]",
          "modelAnswer": "The writer is sarcastic or doubtful about the promise.\nThey say they were \"still waiting for it\" on their third day.",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "q1-subquestions.p-st-island-3",
          "question": "Which skill does each question about this extract test?",
          "columns": [
            "Find it",
            "Attitude"
          ],
          "rows": [
            {
              "label": "Give two details that show how small the island is.",
              "answer": [
                0
              ]
            },
            {
              "label": "What is the writer's attitude to the sign?",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Explicit vs attitude.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
