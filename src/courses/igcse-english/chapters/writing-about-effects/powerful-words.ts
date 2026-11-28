import type { HighlightSegment, Topic } from "../../schema";
import { REGAL, textOf } from "../../texts";

// 0500 Paper 1 Question 3(d) (R4) selection: "Choose three powerful words or phrases". The 2027 specimen mark scheme
// rewards "precisely selected words/phrases" that "carry connotations additional to general meaning", a range of
// choices including images; level 2 "chooses words and phrases that communicate less effectively". Notes, then a
// workshop on Text C, "The Regal".

// Paragraphs 2 and 4 of "The Regal", split into phrases: the powerful choices are the ideas.
const PHRASES: HighlightSegment[] = [
  { para: true, kind: "other", text: "(2) He found a switch.", note: "Plain and literal: nothing beyond its meaning." },
  { kind: "other", text: "One by one, a few", note: "Sets up the order; the power is in the next words." },
  { idea: 1, kind: "idea", text: "surviving bulbs flickered into life", note: "Powerful: *surviving* suggests the other bulbs have died, and *flickered into life* makes the cinema seem to wake, weakly, like a patient." },
  { kind: "other", text: "along the walls, and", note: "Just says where." },
  { idea: 2, kind: "idea", text: "the auditorium unfolded around us.", note: "Powerful: *unfolded* suggests the huge room opening up gradually, like a flower or a map, revealing itself to them." },
  { kind: "other", text: "Rows of red velvet seats,", note: "Description, but it only names what is there. The next phrase carries the feeling." },
  { idea: 3, kind: "idea", text: "faded now to the colour of dried roses,", note: "Powerful: an image of something once vivid and romantic now lifeless, kept only as a memory, like a pressed flower." },
  { kind: "other", text: "sloped down towards a stage.", note: "Literal layout." },
  { kind: "other", text: "Above it hung the curtain, heavy and gold,", note: "Accurate description, but less rich than what follows." },
  { idea: 4, kind: "idea", text: "slumped on its rail like a tired old performer who had forgotten to take a bow.", note: "Powerful: personification and simile. The curtain is exhausted and forgotten, like an old actor whose audience has gone." },
  { idea: 5, kind: "support", text: "Plaster cherubs gazed down from the ceiling,", note: "Part of a powerful choice: the cherubs seem to watch over the empty room. The decay that follows is the stronger part." },
  { idea: 5, kind: "idea", text: "several of them missing noses, one missing its whole head.", note: "Powerful: the broken angels show years of neglect, with a hint of grim humour in *its whole head*." },
  { para: true, kind: "other", text: "(4) I wandered up to the projection room,", note: "Movement, not description." },
  { kind: "other", text: "a cramped box at the back reached by a ladder.", note: "Clear, but it mostly gives facts. Choose richer phrases." },
  { kind: "other", text: "The projector was still there,", note: "Literal." },
  { idea: 6, kind: "idea", text: "a hulking iron machine furred with dust,", note: "Powerful: *hulking* suggests something huge and clumsy, almost a monster; *furred* gives it an animal's coat, a sign of long neglect." },
  { idea: 7, kind: "idea", text: "its single glass eye staring blindly at the empty screen.", note: "Powerful: personification. Like a blind, one-eyed creature still waiting for a film that will never come: loss of purpose." },
  { kind: "other", text: "Reels of film lay coiled in tins on a shelf,", note: "Literal: film really is coiled on reels." },
  { idea: 8, kind: "idea", text: "their labels curling and brown:", note: "Powerful: like dead autumn leaves, a sign of age and decay." },
  { kind: "other", text: "a western, a musical, a comedy", note: "A list of the films: variety, but plain words." },
  { idea: 9, kind: "idea", text: "whose title had faded away entirely.", note: "Powerful: even the name is lost, suggesting the cinema's past is being forgotten." },
];

export const powerfulWords: Topic = {
  id: "powerful-words",
  title: "Choosing the most powerful words",
  summary: "The first step of a Question 3(d) answer: choosing words and phrases worth analysing. What makes a choice powerful, how much to quote, and why a range matters. Practised on Text C, 'The Regal', a story about an old cinema.",
  minutes: 17,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Why selection matters",
          text: "In Question 3(d) you choose **three powerful words or phrases** from an extract and analyse them. The mark scheme rewards **precisely selected** choices; at the lower levels, students choose words that *communicate less effectively*. A good choice gives you plenty to say. A plain choice leaves you nothing to explain, however well you write.",
        },
        {
          heading: "What makes a word or phrase powerful",
          text: "- **Connotations beyond its meaning:** *hulking* is not just *big*; it's clumsy, heavy, almost monstrous.\n- **An image:** a simile, metaphor or personification: *its single glass eye staring blindly*.\n- **Surprise:** an unexpected word for the thing described: *furred with dust*.\n- **Relevance:** it fits the **focus** of the question, e.g. *how the writer describes the auditorium*.\nPlain words that only name or place things (*rows of seats*, *at the back*) give you little to analyse.",
        },
        {
          heading: "How to select",
          text: "1. **Read the focus** of the question and the whole extract.\n2. **Mark** every word or phrase with meaning beyond the literal.\n3. **Choose** three or more that are precise (just the powerful words, not the whole sentence) and varied (from across the extract, including at least one image).\n4. **Check** you can say at least two things about each one.",
        },
        {
          heading: "Choosing from paragraph 2",
          tone: "example",
          text: "Focus: *how the writer describes the auditorium*.\n- *Rows of red velvet seats*: weak. It only names the seats.\n- *faded now to the colour of dried roses*: strong. An image of something once vivid, now lifeless and kept as a memory.\n- *slumped on its rail like a tired old performer*: strong. Personification and simile: the curtain is exhausted, forgotten.\n- *He found a switch. One by one, a few surviving bulbs flickered into life along the walls*: too long. Cut it to *surviving bulbs flickered into life*.",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Quote just the powerful words: shorter quotations make your analysis precise.\n- Choose from the beginning, middle and end of the extract, so your answer covers it.\n- Include at least one image: the top level asks you to explain images.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Choosing words because they are long or unusual, when they say nothing beyond their meaning.\n- Copying whole sentences.\n- Choosing words from outside the extract given.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Precise selection", meaning: "Quoting just the words that carry the effect, not the whole sentence." }],
      points: [
        "Powerful = connotations beyond meaning, an image, a surprising choice, and relevant to the focus.",
        "Select: focus → mark every rich phrase → choose a precise, varied three (including an image) → check you can say two things about each.",
        "Plain words that only name or place things give you nothing to analyse.",
      ],
      mistakes: ["Copying whole sentences.", "Choosing from outside the extract."],
      examTips: ["Choose from across the extract and include at least one image."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A new Text C. Find the powerful choices in two paragraphs, judge three students' selections, then make your own.",
    },
    {
      type: "read",
      label: "Text C",
      title: "The Regal",
      intro: "Read Text C once for the story: about three minutes. It stays one tap away at the top of the screen afterwards.",
      text: textOf(REGAL),
    },
    {
      type: "highlight",
      id: "powerful-words.highlight",
      prompt: "Paragraphs 2 and 4. Tap every phrase you could analyse in a 3(d) answer: the ones that suggest more than their literal meaning. There are 9. Plain description doesn't count.",
      segments: PHRASES,
      ideas: [
        "surviving bulbs flickered into life",
        "the auditorium unfolded",
        "faded… to the colour of dried roses",
        "slumped… like a tired old performer",
        "cherubs… missing noses",
        "a hulking iron machine furred with dust",
        "its single glass eye staring blindly",
        "labels curling and brown",
        "title had faded away entirely",
      ],
    },
    {
      type: "try",
      label: "Precise",
      question: {
        kind: "mcq",
        id: "powerful-words.precise",
        question: "Which quotation is the most precisely selected?",
        options: [
          { text: "*furred with dust*", correct: true, feedback: "Yes. Three words, all doing work." },
          { text: "*The projector was still there, a hulking iron machine furred with dust*", feedback: "Too long: the first half adds nothing." },
          { text: "*with*", feedback: "Too short: a single function word has no effect." },
          { text: "*The projector*", feedback: "Names the object: nothing to analyse." },
        ],
      },
    },
    {
      type: "try",
      label: "Powerful or plain?",
      question: {
        kind: "grid",
        id: "powerful-words.sort",
        question: "Paragraphs 1 and 3. Which choices are worth analysing?",
        columns: ["Powerful", "Plain"],
        rows: [
          { label: "*like the ghost of old popcorn*", answer: [0] },
          { label: "*with a key*", answer: [1] },
          { label: "*as if he were greeting old friends*", answer: [0] },
          { label: "*walked slowly down the aisle*", answer: [1] },
          { label: "*the springs complaining beneath him*", answer: [0] },
        ],
        explanation: "The ghost, the old friends and the complaining springs are images with meaning beyond the literal. The key and the walk are plain.",
      },
    },
    {
      type: "samples",
      id: "powerful-words.samples",
      prompt: "Question: *Choose three powerful words or phrases from paragraph 4 to analyse how the writer describes the projection room.* Three students' choices. Rate each selection.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Selection A",
          text: "1. *a cramped box at the back*\n2. *The projector was still there*\n3. *a western, a musical, a comedy*",
          level: 0,
          verdict: "All literal: they give facts, not effects. There is very little to analyse.",
        },
        {
          name: "Selection B",
          text: "1. *hulking*\n2. *its single glass eye staring blindly at the empty screen*\n3. *curling and brown*",
          level: 2,
          verdict: "Precise and varied: a single rich word, an extended personification, and an image of decay, from across the paragraph.",
        },
        {
          name: "Selection C",
          text: "1. *The projector was still there, a hulking iron machine furred with dust, its single glass eye staring blindly at the empty screen.*\n2. *faded away entirely*\n3. *Reels of film lay coiled in tins*",
          level: 1,
          verdict: "The powerful phrases are there, but choice 1 is a whole sentence (imprecise), and choice 3 is literal.",
        },
      ],
    },
    {
      type: "try",
      label: "Your turn",
      messages: ["Your own selection, from a different paragraph. Then compare with the model answer."],
      question: {
        kind: "written",
        id: "powerful-words.choose",
        question: "Paragraphs 1 and 3: choose three powerful words or phrases to analyse how the writer describes the grandfather's return to the cinema. For each, quote it briefly and say in a few words what makes it powerful. [3]",
        modelAnswer:
          "like the ghost of old popcorn: an image linking the smell to the past, as if the cinema is haunted by its memories.\nas if he were greeting old friends: the seats seem like people to him, showing his affection for the place.\nthe springs complaining beneath him: personification, as if the old seat, like him, feels its age.",
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "powerful-words.teach",
      prompt: "Teach it: how do you choose the words and phrases for Question 3(d)?",
      modelAnswer:
        "Read the focus of the question and the whole extract, then mark every word or phrase that suggests more than its literal meaning: words with strong connotations, images and surprising choices. Choose three or more that fit the focus, quoting just the powerful words rather than whole sentences, and spread them across the extract, including at least one image. Check you can say at least two things about each before you start writing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "powerful-words.exam-mcq",
          question: "Extract: *The market was a riot of colour. Stallholders bellowed their prices and the air was thick with spices.* Which is the least powerful choice?",
          options: [
            { text: "*their prices*", correct: true, feedback: "Yes. It only names what was shouted." },
            { text: "*a riot of colour*", feedback: "A strong metaphor: wild, uncontrolled colour." },
            { text: "*bellowed*", feedback: "Strong: loud, like an animal." },
            { text: "*thick with spices*", feedback: "Strong: the smell is so dense it seems solid." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "powerful-words.exam-tap",
          question: "Tap the most powerful word in the sentence.",
          text: "The old dog [hauled] itself to its feet.",
          explanation: "*Hauled* suggests great effort, as if pulling a heavy load: the dog is old and weak.",
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "powerful-words.p-full-q3-boatyard",
      "kind": "case",
      "marks": 20,
      "level": "easy",
      "passage": "Read Text C, *The boatyard*, from a novel, and answer Question 3.\n\n(1) On his first morning at the boatyard, Samir arrived twenty minutes early and waited outside the locked gate, holding his new gloves as if they might be taken away from him. The yard smelt of tar and wet wood. Somewhere inside, a radio was playing, and a dog barked once and then lost interest.\n\n(2) Mr Costa, the owner, opened the gate at seven exactly. He was a short, wide man with a grey beard and forearms like ships' ropes. He looked at Samir's gloves, then at Samir, and said nothing at all. He simply handed him a broom.\n\n(3) For the whole of that first week, Samir swept. He swept sawdust from the workshop floor, shavings from under the benches and leaves from the slipway. He watched the older men coax curved planks from straight timber with tools he could not name, and he learnt to keep out of their way. Nobody asked his opinion about anything, and by Thursday he had stopped expecting them to.\n\n(4) On Friday afternoon, as Samir was putting the broom away, Mr Costa called him over to a half-built fishing boat. He ran a hand along its side and nodded at a small gap between two planks. \"What would you do about that?\" he asked.\n\n(5) Samir's mouth went dry. He had watched the men all week. \"Fill it with a thin strip,\" he said slowly, \"cut from the same wood, so it moves the same way when it's wet.\"\n\n(6) Mr Costa looked at him for a long moment. Then he took a small plane from the bench and put it, handle first, into Samir's hands. \"Monday,\" he said. \"Bring your gloves.\"",
      "parts": [
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nSamir **treated his gloves as very precious**. [1]",
          "modelAnswer": "as if they might be taken away from him (paragraph 1)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nSamir **was nervous** when Mr Costa asked him a question. [1]",
          "modelAnswer": "Samir's mouth went dry (paragraph 5)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'He watched the older men **coax** curved planks from straight timber' [1]",
          "modelAnswer": "coax: gently and patiently work or persuade (the wood into shape)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'He watched the older men coax curved planks from straight **timber**' [1]",
          "modelAnswer": "timber: wood used for building",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'by Thursday he had stopped **expecting** them to' [1]",
          "modelAnswer": "expecting: thinking it would happen, hoping for it",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest Mr Costa's character.\nUse your own words in your explanation.\n'He was a short, wide man with a grey beard and forearms like ships' ropes. He looked at Samir's gloves, then at Samir, and said nothing at all. He simply handed him a broom.' [5]",
          "modelAnswer": "Example: forearms like ships' ropes.\nThe simile compares his arms to thick, twisted ropes on a ship.\nIt suggests great strength built up by years of hard physical work.\nRopes are tough and practical, suggesting he is a no-nonsense working man, part of the boatyard itself.\nIt makes him seem impressive and a little intimidating to Samir, which fits his silence and the plain broom.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-boatyard-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe how Mr Costa tests Samir and what he decides.\n'On Friday afternoon, as Samir was putting the broom away, Mr Costa called him over to a half-built fishing boat. He ran a hand along its side and nodded at a small gap between two planks. \"What would you do about that?\" he asked. Samir's mouth went dry. … Mr Costa looked at him for a long moment. Then he took a small plane from the bench and put it, handle first, into Samir's hands. \"Monday,\" he said. \"Bring your gloves.\"'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: a quiet, almost ceremonial test, after which Samir is accepted.\nran a hand along its side: a slow, affectionate gesture, as if the boat were an animal he cares for.\nIt shows Mr Costa's love of the craft, so Samir's answer about it really matters.\nnodded at a small gap: he doesn't explain; the silent nod makes the question a test Samir must read for himself.\nSamir's mouth went dry: a physical sign of sudden fear, showing how much he wants to pass.\nlooked at him for a long moment: the pause builds tension; Mr Costa is weighing him up.\nhandle first: the polite, careful way of passing a tool, showing new respect and trust.\nIt feels like a ceremony, as if Samir is being handed his place in the boatyard.\nBring your gloves: the gloves he clutched in paragraph 1 now have a purpose; he is accepted as a real worker.\nConclusion: the short sentences and few words match Mr Costa's quiet character, making the acceptance more powerful.",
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
      "id": "powerful-words.p-full-q3-flood",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text C, *The water*, from a novel, and answer Question 3.\n\n(1) The rain had not stopped for four days, and on the fifth morning the river came into the village like a thief, quietly, through the back way. Nobody saw it arrive. Old Anand, who rose before anyone, opened his door to find the lane gone and in its place a sheet of brown water, smooth as oil, sliding past his step.\n\n(2) By noon it was everywhere. It nosed under doors and climbed the stairs one patient step at a time. It lifted the benches outside the tea shop and set them gently afloat, like toy boats launched by a child. Chickens stood in a miserable row along the ridge of a roof, and a single red sandal turned slow circles in the current where the market had been.\n\n(3) Priya's family carried what they could upstairs: the rice, the photographs, her grandmother's sewing machine, wrapped in a sari as carefully as a sleeping baby. Then there was nothing to do but wait. From the upstairs window she watched the water rise against the school wall, swallowing the painted alphabet one letter at a time, until only the first few letters remained above the surface, like a word someone had begun and abandoned.\n\n(4) Towards evening the boats came: two orange rescue dinghies, their engines snarling, and behind them a fleet of fishing boats rowed by men from the coast who had heard the news on the radio and simply set out. Nobody had asked them. One of them, a broad man with a voice like a foghorn, lifted Priya's grandmother into his boat as if she weighed nothing, and she, who had complained about every visitor for thirty years, thanked him in a whisper.\n\n(5) That night they slept on the floor of a school on the hill, two hundred people in one hall, wrapped in borrowed blankets. Somebody's radio murmured. Somebody's baby cried and was soothed. Priya lay awake listening to the rain, which had softened at last to a whisper, and found, to her surprise, that she was not afraid.",
      "parts": [
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-1",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe water rose up the stairs **slowly but steadily**. [1]",
          "modelAnswer": "one patient step at a time (paragraph 2)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-2",
          "question": "Identify a word or phrase from the text which suggests the same idea as the words in bold:\nThe fishermen **came to help without being asked**. [1]",
          "modelAnswer": "simply set out (paragraph 4)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-3",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'behind them a **fleet** of fishing boats' [1]",
          "modelAnswer": "fleet: a large group of boats travelling together",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-4",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'a **broad** man with a voice like a foghorn' [1]",
          "modelAnswer": "broad: wide and strongly built",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-5",
          "question": "Use your own words to explain what the writer means by the word in bold:\n'who had **complained** about every visitor for thirty years' [1]",
          "modelAnswer": "complained: grumbled, found fault, said she was unhappy",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-6",
          "question": "Use one example from the text below to explain how the writer uses language to suggest how the family feel about what the flood is destroying.\nUse your own words in your explanation.\n'Priya's family carried what they could upstairs: the rice, the photographs, her grandmother's sewing machine, wrapped in a sari as carefully as a sleeping baby. Then there was nothing to do but wait. From the upstairs window she watched the water rise against the school wall, swallowing the painted alphabet one letter at a time, until only the first few letters remained above the surface, like a word someone had begun and abandoned.' [5]",
          "modelAnswer": "Example: swallowing the painted alphabet one letter at a time.\nIt means the water slowly covers the letters painted on the school wall.\nSwallowing personifies the flood as a creature eating the village, greedy and unstoppable.\nThe alphabet stands for school and children's futures, so the family watch their ordinary life and hopes being consumed.\nOne letter at a time makes the loss slow and painful to watch, conveying helplessness: there is nothing to do but wait.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "powerful-words.p-full-q3-flood-7",
          "question": "Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe the arrival of the flood.\n'The rain had not stopped for four days, and on the fifth morning the river came into the village like a thief, quietly, through the back way. Nobody saw it arrive. … By noon it was everywhere. It nosed under doors and climbed the stairs one patient step at a time. It lifted the benches outside the tea shop and set them gently afloat, like toy boats launched by a child. Chickens stood in a miserable row along the ridge of a roof, and a single red sandal turned slow circles in the current where the market had been.'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]",
          "modelAnswer": "Overview: the flood is presented not as violent but as quiet, calm and patient, which makes it more unsettling.\nlike a thief, quietly, through the back way: the simile makes the river a criminal who sneaks in unseen.\nIt suggests something has been stolen from the village, and the danger is sly rather than dramatic.\nnosed under doors: like an animal sniffing its way in, curious and searching; nothing can keep it out.\nclimbed the stairs one patient step at a time: personification of a calm, determined intruder; patient makes it slow but certain.\nset them gently afloat, like toy boats launched by a child: the gentleness is eerie, and the image shrinks the village to a child's toy.\nIt suggests the people are powerless, and the destruction looks almost playful.\nmiserable row: the chickens seem to share human misery, a slightly comic but sad image of everything displaced.\na single red sandal turned slow circles: one small, bright object stands for lost people and lives; slow circles suggests aimless drifting where busy life used to be.\nConclusion: the soft, slow verbs contrast with the scale of the disaster, so the reader feels a quiet, creeping dread.",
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
      "id": "powerful-words.p-most-powerful",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Extract: *The wind howled around the house and the old door groaned on its hinges.* Which is the least powerful choice to analyse?",
      "options": [
        {
          "text": "*groaned*",
          "feedback": "Strong: the door seems to suffer."
        },
        {
          "text": "*the house*",
          "correct": true,
          "feedback": "Yes. It only names the place."
        },
        {
          "text": "*old door groaned on its hinges*",
          "feedback": "Strong: personification."
        },
        {
          "text": "*howled*",
          "feedback": "Strong: like a wild animal or someone in pain."
        }
      ]
    },
    {
      "id": "powerful-words.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which quotation is most precisely selected for analysis?",
      "options": [
        {
          "text": "*clawed at the window*",
          "correct": true,
          "feedback": "Yes. Short, and every word does work."
        },
        {
          "text": "*the*",
          "feedback": "A single function word has no effect."
        },
        {
          "text": "*The branches of the tree outside, moved by the wind, clawed at the window of my room*",
          "feedback": "Too long: the powerful part is lost."
        },
        {
          "text": "*my room*",
          "feedback": "Plain: nothing to analyse."
        }
      ]
    },
    {
      "id": "powerful-words.p-most-to-say",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Extract: *The city at night was a jewellery box spilled across the valley.* Which choice gives the most to analyse?",
      "options": [
        {
          "text": "*was*",
          "feedback": "A linking verb: no effect on its own."
        },
        {
          "text": "*a jewellery box spilled across the valley*",
          "correct": true,
          "feedback": "Yes. A metaphor with layers: precious, glittering, scattered carelessly."
        },
        {
          "text": "*across the valley*",
          "feedback": "Location only."
        },
        {
          "text": "*The city at night*",
          "feedback": "Sets the scene; nothing beyond its meaning."
        }
      ]
    },
    {
      "id": "powerful-words.p-tap-powerful",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the most powerful word in the sentence.",
      "text": "The hungry children [wolfed] down the bread.",
      "explanation": "*Wolfed* suggests eating fast and desperately, like a wild animal.",
      "form": "tap"
    },
    {
      "id": "powerful-words.p-tap-image",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the image you would choose to analyse.",
      "text": "The old man sat by the window all afternoon, [his face a map of a hundred winters].",
      "explanation": "A metaphor: the lines on his face record years of hardship.",
      "form": "tap"
    },
    {
      "id": "powerful-words.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two most powerful words or phrases to analyse how the writer describes the abandoned house.",
      "text": "The abandoned house stood at the end of the lane. Ivy had [strangled] its walls, and its windows [stared blankly] at the road.",
      "explanation": "*Strangled* makes the ivy a killer; *stared blankly* gives the house empty, lifeless eyes. The first sentence is literal.",
      "form": "tap"
    },
    {
      "id": "powerful-words.p-sort-powerful",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Extract: *The giant oak towered over the cottage, its branches cradling the roof, its roots gripping the earth like an old man's fingers.* Worth analysing or plain?",
      "columns": [
        "Powerful",
        "Plain"
      ],
      "rows": [
        {
          "label": "towered",
          "answer": [
            0
          ]
        },
        {
          "label": "the cottage",
          "answer": [
            1
          ]
        },
        {
          "label": "cradling the roof",
          "answer": [
            0
          ]
        },
        {
          "label": "like an old man's fingers",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*Towered*, *cradling* and the simile carry meaning beyond the literal; *the cottage* only names.",
      "form": "table"
    },
    {
      "id": "powerful-words.p-fix-word",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the single most powerful word in: *The thief crept along the dark corridor.*",
      "fields": [
        {
          "answers": [
            "crept"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Crept* suggests slow, silent, secret movement.",
      "form": "fix"
    },
    {
      "id": "powerful-words.p-fix-phrase",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the two-word phrase that contains the metaphor: *Her laugh was a bright bell in the quiet room.*",
      "fields": [
        {
          "answers": [
            "bright bell",
            "a bright bell"
          ],
          "format": "text"
        }
      ],
      "explanation": "Her laugh **is** a bell: clear, ringing and cheerful.",
      "form": "fix"
    },
    {
      "id": "powerful-words.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Extract: *The kitten tumbled across the rug.* Why is *tumbled* a better choice to analyse than *rug*? [2]",
      "modelAnswer": "Tumbled has connotations beyond its meaning: clumsy, playful rolling, suggesting the kitten is young and lively.\nRug only names an object, so there is nothing to explain about its effect.",
      "form": "short"
    },
    {
      "id": "powerful-words.p-short-improve",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Extract: *Tired commuters were packed into the train like sardines, their faces grey, their eyes fixed on nothing.* A student chose *Tired commuters*, *the train* and *their eyes*. Suggest two better choices and say why. [2]",
      "modelAnswer": "like sardines: a simile suggesting they are crammed together, uncomfortable and treated like objects.\ntheir eyes fixed on nothing or their faces grey: suggests exhaustion and emptiness, so there is more to analyse.",
      "form": "short"
    },
    {
      "id": "powerful-words.p-short-justify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Extract: *The motorway roared all night, a river of red and white lights that never ran dry.* Choose the most powerful phrase and explain why you chose it. [3]",
      "modelAnswer": "a river of red and white lights that never ran dry is the most powerful choice.\nThe metaphor turns the stream of cars into an endless flowing river, suggesting constant, unstoppable movement.\nNever ran dry stresses that the traffic never stops, making the motorway seem tireless and overwhelming.",
      "form": "short"
    },
    {
      "id": "powerful-words.p-st-beach",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract from a story.\nThe beach was deserted. A lone gull screamed overhead, and grey waves dragged themselves up the sand, then slid back, exhausted.",
      "parts": [
        {
          "kind": "tap",
          "id": "powerful-words.p-st-beach-1",
          "question": "Tap the most powerful word describing the gull.",
          "text": "A lone gull [screamed] overhead.",
          "explanation": "*Screamed* suggests distress or alarm, not just noise.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "powerful-words.p-st-beach-2",
          "question": "Which phrase is the best choice to analyse the waves?",
          "options": [
            {
              "text": "then",
              "feedback": "A connective: no effect."
            },
            {
              "text": "dragged themselves up the sand",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "the sand",
              "feedback": "Names a place."
            },
            {
              "text": "grey waves",
              "feedback": "Less rich: colour only."
            }
          ]
        },
        {
          "kind": "written",
          "id": "powerful-words.p-st-beach-3",
          "question": "Explain what *dragged themselves* and *exhausted* suggest about the waves. [2]",
          "modelAnswer": "They personify the waves as tired people struggling to move.\nIt suggests a weary, lifeless mood, matching the deserted, lonely beach.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "powerful-words.p-st-city",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the extract from a story.\nBy midnight the city had swallowed its own noise. Traffic lights blinked at empty crossings, a lone taxi prowled the avenue, and high above the towers the moon hung like a forgotten lantern.",
      "parts": [
        {
          "kind": "tap",
          "id": "powerful-words.p-st-city-1",
          "question": "Tap the two words or phrases that personify the city or its traffic.",
          "text": "By midnight the city had [swallowed] its own noise. … a lone taxi [prowled] the avenue.",
          "explanation": "The city *swallows*; the taxi *prowls* like a hunting animal.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "powerful-words.p-st-city-2",
          "question": "Choose one powerful phrase from the extract and explain what it suggests about the city at night. [3]",
          "modelAnswer": "the moon hung like a forgotten lantern.\nThe simile suggests the moon is a light someone has left behind, faint and neglected.\nIt makes the city seem abandoned and lonely at night, as if people have gone and forgotten it.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "powerful-words.p-st-city-3",
          "question": "Explain why *Traffic lights blinked at empty crossings* is a good choice for a 3(d) answer. [2]",
          "modelAnswer": "Blinked personifies the lights as tired or puzzled eyes, carrying on with no one to see them.\nEmpty crossings emphasises the city's emptiness, so there are several ideas to analyse.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
