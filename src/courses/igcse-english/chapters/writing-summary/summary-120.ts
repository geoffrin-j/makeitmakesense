import type { Topic } from "../../schema";

// 0500 Paper 1 Question 2(a): "Use continuous writing (not note form)… Your summary should not be more than
// 120 words. Up to 10 marks are available for reading and up to 5 marks for writing." Specimen mark scheme
// Tables A and B. Notes, then a workshop (docs/english.md).

const TEXT_B = `Most households own an electric drill, yet the average drill is used for only a few minutes in its whole life. That thought inspired a group of volunteers to open a "library of things" in an empty shop on the high street. Instead of books, its shelves hold drills, ladders, tents, sewing machines, carpet cleaners and even a chocolate fountain. Members borrow them for a small fee.

The most obvious attraction is cost. Borrowing a pressure washer for a weekend costs a fraction of buying one, and members no longer need to find space at home for bulky equipment they rarely use.

There are environmental gains too. Every shared item means fewer new ones need to be made, saving the materials and energy that go into manufacturing them, and fewer end up thrown away.

The library also offers advice. Volunteers show members how to use unfamiliar tools safely, and regular workshops teach skills such as basic plumbing and bike repair.

Organisers say the library has created a sense of community as well. Neighbours meet at the counter, swap tips and sometimes help with each other's projects. Several members, once strangers, now run a monthly gardening club together.

The scheme is not without problems. Items are sometimes returned damaged or late, and the library depends on volunteers whose time is limited. Still, with membership doubling in its first year, the idea seems to have found an audience.`;

export const summary120: Topic = {
  id: "summary-120",
  title: "The 120-word summary",
  summary: "Writing the Question 2(a) summary to the rules: continuous writing, not notes; no more than 120 words; no introduction, conclusion or comment of your own; and how the 10 reading and 5 writing marks are awarded, so you aim for a wide range of ideas, stated concisely.",
  minutes: 20,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The rules of Question 2(a)",
          text: "- **Continuous writing**: full, linked sentences, never bullet points or notes.\n- **Your own words** as far as possible.\n- **No more than 120 words.**\n- Only ideas from Text B that answer the question: **no introduction, no conclusion, no opinion, no examples**.",
        },
        {
          heading: "How it's marked",
          text: "**Reading, 10 marks:** the top level needs understanding of *a wide range of relevant ideas*, skilfully selected, focused on the text and task. Excess material and lifting pull it down.\n**Writing, 5 marks:** the top level needs expression that is *clear and fluent*, organisation that is *effective*, and *concise* use of a range of vocabulary. Lifted sections limit it to the bottom level.\nSo every word should carry an idea.",
        },
        {
          heading: "How many ideas fit?",
          text: "A strong answer covers roughly **8–12 relevant ideas**, at about 10–12 words each. That only works if you start with your first point and state each idea briefly. You don't need to count every word in the exam, but know roughly how many of your handwritten words fit on a line. Here, the answer box counts for you.",
        },
        {
          heading: "From plan to summary",
          tone: "example",
          text: "Plan for *the problems of fast fashion*: waste; poor-quality clothes; low pay for workers; pollution from dyes; pressure to keep buying.\nWrite it as linked sentences, starting straight with a point and stopping at the last one:\n**Cheaply made clothes wear out quickly, so huge amounts are thrown away. Their production relies on badly paid workers, and dyes pollute rivers near factories. The constant arrival of new styles also pushes shoppers to keep buying.** (37 words, five ideas)",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Start with your first point. *In this summary I will…* wastes words and earns nothing.\n- Stop when your ideas run out: a closing sum-up repeats ideas.\n- If you're over 120 words, cut padding and examples before you cut ideas.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Note form.\n- An introduction, conclusion or your own opinion.\n- Going well over 120 words, or stopping early with ideas missing.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Continuous writing", meaning: "Full, linked sentences, not bullet points or notes." },
      ],
      points: [
        "No more than 120 words; continuous writing; own words as far as possible.",
        "10 reading marks (range of relevant ideas) + 5 writing marks (clear, organised, concise).",
        "Start with your first point: no introduction or conclusion.",
        "Aim for about 8–12 ideas, each stated briefly.",
      ],
      mistakes: ["Note form.", "An introduction, conclusion or opinion.", "Going well over 120 words."],
      examTips: ["Know roughly how many of your handwritten words fit on a line."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text B. Judge three complete summaries, then write your own in no more than 120 words.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Borrow, don't buy",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(a):** According to Text B, what are the benefits of the library of things for its members and the community?",
    },
    {
      type: "samples",
      id: "summary-120.samples",
      prompt: "Three students' summaries for this question. Rate each as an examiner would.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Summary A",
          text: "In this text the writer describes a library of things, and I am going to explain its benefits. Most households own an electric drill, yet the average drill is used for only a few minutes in its whole life. The most obvious attraction is cost. Borrowing a pressure washer costs a fraction of buying one. There are environmental gains too. Overall, I think it is a brilliant idea that every town should copy.",
          level: 0,
          verdict: "An introduction, a fact that isn't a benefit, lifted sentences and a personal opinion at the end. Only two ideas (cost, environment), and one is barely explained.",
        },
        {
          name: "Summary B",
          text: "Members save money, as borrowing costs far less than buying, and they need not store bulky equipment. Sharing means fewer new items are manufactured, saving materials and energy, and less is thrown away. Volunteers teach members to use tools safely and run classes in practical skills. The library also brings neighbours together: they chat, help with each other's projects and have even formed clubs.",
          level: 2,
          verdict: "A wide range of ideas (eight), grouped by money, environment, skills and community, in own words, with no introduction or comment. 64 words.",
        },
        {
          name: "Summary C",
          text: "Members save money. They borrow things like drills, ladders, tents, sewing machines and carpet cleaners for a small fee instead of buying them, which costs much more, and even a chocolate fountain. Also it is good for the environment. Also neighbours meet at the counter.",
          level: 1,
          verdict: "Three ideas in own words, but a long list of examples wastes words, *good for the environment* is vague, and skills, storage and community projects are missing.",
        },
      ],
    },
    {
      type: "try",
      label: "Your summary",
      messages: ["Now write the summary: continuous writing, own words, no more than 120 words. Plan first if it helps: there are 8 ideas."],
      question: {
        kind: "written",
        id: "summary-120.write",
        question: "According to Text B, what are the benefits of the library of things for its members and the community? Write a summary in continuous writing, in your own words, in no more than 120 words.",
        modelAnswer:
          "Borrowing costs much less than buying.\nMembers don't need to store bulky equipment they seldom use.\nFewer new items have to be manufactured, saving materials and energy.\nLess is thrown away.\nVolunteers show members how to use tools safely.\nWorkshops teach practical skills such as plumbing and bike repair.\nNeighbours meet and share advice.\nMembers help each other and have formed new groups such as a gardening club.",
        source: "text",
        wordLimit: 120,
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "summary-120.teach",
      prompt: "Teach it: what are the rules of the Question 2(a) summary, and how is it marked?",
      modelAnswer:
        "Write continuous sentences, not notes, in your own words as far as possible, and no more than 120 words. Ten marks are for reading, for covering a wide range of relevant ideas well selected, and five for writing, for clear, well-organised and concise expression. So start straight with your first point, leave out introductions, conclusions, examples and opinions, and keep each idea short so you can fit in eight to twelve of them.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "summary-120.exam-sort",
          question: "Keep or cut in a 2(a) summary?",
          columns: ["Keep", "Cut"],
          rows: [
            { label: "Space flights are very expensive.", answer: [0] },
            { label: "In this summary I will explain the arguments.", answer: [1] },
            { label: "Personally, I think these arguments are convincing.", answer: [1] },
            { label: "Rocket launches add to pollution.", answer: [0] },
          ],
          explanation: "Only relevant ideas: no introduction or opinion.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "summary-120.exam-mcq",
          question: "How are the 15 marks for Question 2(a) split?",
          options: [
            { text: "10 for reading, 5 for writing", correct: true, feedback: "Yes." },
            { text: "15 for reading", feedback: "Five are for writing." },
            { text: "5 for reading, 10 for writing", feedback: "The other way round." },
            { text: "One per idea, up to 15", feedback: "Reading uses levels, out of 10." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "summary-120.exam-short",
          question: "Give two things you should not include in a 120-word summary, and say why. [2]",
          modelAnswer: "An introduction or conclusion, because it uses words without adding relevant ideas.\nYour own opinions or examples from the text, because the task asks only for the writer's relevant ideas."
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "summary-120.p-full-q2-lab-meat",
      "kind": "case",
      "marks": 20,
      "level": "average",
      "passage": "Read Text B, *Meat without the animal?*, an article, and answer Question 2.\n\n(1) In a laboratory somewhere, a few cells taken from a cow are multiplying in a steel tank. Fed on a nutrient broth, they will grow into something that looks, cooks and, its makers promise, tastes like beef. Cultivated meat, as it is called, has been hailed as the answer to the environmental cost of farming. I am not yet convinced.\n\n(2) Its supporters make a strong case. Raising livestock uses vast areas of land and huge amounts of water, and cattle release gases that warm the planet. Growing meat from cells, they argue, could need far less land and spare billions of animals from slaughter.\n\n(3) But serious questions remain. The first is cost. Producing even a small amount of cultivated meat has been extraordinarily expensive, and although prices have fallen, it is far from clear that it can ever compete with ordinary meat in a supermarket.\n\n(4) The second is energy. The tanks must be kept warm and sterile around the clock, and if that power comes from burning fossil fuels, some of the environmental benefit could disappear. Several studies suggest the true footprint depends heavily on where the energy comes from.\n\n(5) Then there is the question of what goes into the broth. Early versions relied on ingredients taken from animals, which rather undermined the claim that no animals are harmed, though companies say they are replacing them.\n\n(6) Consumers may simply not want it. Surveys suggest many people are uneasy about eating food grown in a factory, and farmers, understandably, fear for their livelihoods. Some countries have already moved to ban its sale.\n\n(7) None of this means the idea should be abandoned. The science is genuinely fascinating, and it may one day earn a place on our plates. But for now, it is a promise, not a solution.",
      "parts": [
        {
          "kind": "written",
          "id": "summary-120.p-full-q2-lab-meat-1",
          "question": "According to Text B, what are the concerns about cultivated meat?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 it is still very expensive to produce\n2 it may never be cheap enough to compete with ordinary meat\n3 the tanks need constant energy to stay warm and sterile\n4 if that energy comes from fossil fuels, the environmental benefit shrinks\n5 its real environmental impact is uncertain and depends on the energy source\n6 early growth liquids used animal ingredients\n7 so the claim that no animals are harmed is weakened\n8 many consumers are uneasy about food grown in factories\n9 farmers fear losing their jobs or income\n10 some countries have already banned its sale\n11 for now it is unproven: a promise rather than a working answer\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Meat without the animal?*, an article, and answer Question 2.\n\n(1) In a laboratory somewhere, a few cells taken from a cow are multiplying in a steel tank. Fed on a nutrient broth, they will grow into something that looks, cooks and, its makers promise, tastes like beef. Cultivated meat, as it is called, has been hailed as the answer to the environmental cost of farming. I am not yet convinced.\n\n(2) Its supporters make a strong case. Raising livestock uses vast areas of land and huge amounts of water, and cattle release gases that warm the planet. Growing meat from cells, they argue, could need far less land and spare billions of animals from slaughter.\n\n(3) But serious questions remain. The first is cost. Producing even a small amount of cultivated meat has been extraordinarily expensive, and although prices have fallen, it is far from clear that it can ever compete with ordinary meat in a supermarket.\n\n(4) The second is energy. The tanks must be kept warm and sterile around the clock, and if that power comes from burning fossil fuels, some of the environmental benefit could disappear. Several studies suggest the true footprint depends heavily on where the energy comes from.\n\n(5) Then there is the question of what goes into the broth. Early versions relied on ingredients taken from animals, which rather undermined the claim that no animals are harmed, though companies say they are replacing them.\n\n(6) Consumers may simply not want it. Surveys suggest many people are uneasy about eating food grown in a factory, and farmers, understandably, fear for their livelihoods. Some countries have already moved to ban its sale.\n\n(7) None of this means the idea should be abandoned. The science is genuinely fascinating, and it may one day earn a place on our plates. But for now, it is a promise, not a solution."
        },
        {
          "kind": "written",
          "id": "summary-120.p-full-q2-lab-meat-2",
          "question": "Assess the writer's attitude towards cultivated meat. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer is cautious and sceptical about cultivated meat, saying \"I am not yet convinced\".\nThey are fair to supporters, admitting they \"make a strong case\".\nThey raise doubts firmly: \"serious questions remain\", and prices are \"extraordinarily expensive\".\nThey show sympathy for farmers, who \"understandably\" fear for their jobs.\nThey are still curious and open, calling the science \"genuinely fascinating\", but conclude it is \"a promise, not a solution\".",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "summary-120.p-rules",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a rule of the Question 2(a) summary?",
      "options": [
        {
          "text": "Use bullet points to save words",
          "feedback": "Note form isn't allowed."
        },
        {
          "text": "Write in continuous sentences, not notes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "End with your own opinion",
          "feedback": "No opinions."
        },
        {
          "text": "Start with an introduction",
          "feedback": "That wastes words."
        }
      ]
    },
    {
      "id": "summary-120.p-wide-range",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two summaries are both 110 words. Summary X gives 4 ideas with examples; Summary Y gives 10 ideas briefly. Which is likely to score higher for reading, and why?",
      "options": [
        {
          "text": "Y: the reading mark rewards a wide range of relevant ideas, well selected",
          "correct": true,
          "feedback": "Yes. Examples cost words without earning marks."
        },
        {
          "text": "X: fewer ideas is more focused",
          "feedback": "Focus means relevance, not fewer ideas."
        },
        {
          "text": "X: examples show understanding",
          "feedback": "Examples are support, not extra ideas."
        },
        {
          "text": "Both the same: same length",
          "feedback": "Reading marks depend on the range of ideas."
        }
      ]
    },
    {
      "id": "summary-120.p-tap-intro",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part of this summary that earns nothing and should be cut.",
      "text": "[In this summary I am going to explain the benefits.] Cycling saves money and keeps people fit.",
      "explanation": "An introduction gives no ideas.",
      "form": "tap"
    },
    {
      "id": "summary-120.p-sort-keep",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep or cut in a 2(a) summary?",
      "columns": [
        "Keep",
        "Cut"
      ],
      "rows": [
        {
          "label": "Many residents feel unsafe at night.",
          "answer": [
            0
          ]
        },
        {
          "label": "I think this is a very important issue.",
          "answer": [
            1
          ]
        },
        {
          "label": "Crime has risen by 4% since 2019, according to police.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Ideas stay; opinions and statistics go.",
      "form": "table"
    },
    {
      "id": "summary-120.p-short-marks",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How are the 15 marks for Question 2(a) split, and what does each part reward? [2]",
      "modelAnswer": "10 marks are for reading: a wide range of relevant ideas, well selected.\n5 marks are for writing: clear, organised and concise expression in own words.",
      "form": "short"
    },
    {
      "id": "summary-120.p-short-fix-summary",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student's summary begins *This text is about plastic and I will summarise it*, uses bullet points, and ends *I think plastic should be banned.* Explain three things they should change. [3]",
      "modelAnswer": "Cut the introduction, which gives no ideas and wastes words.\nWrite in continuous sentences instead of bullet points.\nRemove the final opinion, as the task asks only for ideas from the text.",
      "form": "short"
    },
    {
      "id": "summary-120.p-write-gardens-120",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Summarise the benefits of community gardens from the extract as continuous writing with no introduction or conclusion, in no more than 40 words.\nCommunity gardens are springing up on empty plots in many cities. They give residents without gardens a place to grow their own fruit and vegetables, which is cheaper and often healthier than buying them. Working outdoors relieves stress, and gardeners say the hours they spend weeding are the calmest of their week. The gardens also turn neglected land, once full of rubbish, into green spaces that attract birds and insects. [5]",
      "modelAnswer": "Starts straight with a point: no introduction.\nCovers cheaper and healthier food.\nCovers stress relief.\nCovers improved land and wildlife.\nNo conclusion or opinion; within 40 words.",
      "form": "writing",
      "wordLimit": 40,
      "source": "Community gardens are springing up on empty plots in many cities. They give residents without gardens a place to grow their own fruit and vegetables, which is cheaper and often healthier than buying them. Working outdoors relieves stress, and gardeners say the hours they spend weeding are the calmest of their week. The gardens also turn neglected land, once full of rubbish, into green spaces that attract birds and insects."
    },
    {
      "id": "summary-120.p-write-market",
      "kind": "written",
      "marks": 8,
      "level": "difficult",
      "question": "Read the extract and summarise the benefits of the restored market, in continuous writing, in your own words, in no more than 70 words.\nWhen the old covered market reopened after its restoration, few expected it to succeed. Yet within a year almost every stall was let. Shoppers come for produce that is fresher than supermarket food and often cheaper, and many enjoy chatting with traders who know them by name. Young businesses, unable to afford high-street rents, have found affordable space to start out. The market also hosts evening concerts and festivals, drawing people into a town centre that used to be empty after six. Nearby cafés and shops report that trade has risen, as market visitors stay on to spend elsewhere. [8]",
      "modelAnswer": "Food is fresher than in supermarkets.\nFood is often cheaper.\nShoppers enjoy friendly contact with traders.\nNew businesses get affordable space.\nEvening events bring life to the town centre.\nNearby shops and cafés do more business.\nContinuous writing in own words, no examples or opinion.\nConcise: within 70 words.",
      "form": "writing",
      "wordLimit": 70,
      "source": "When the old covered market reopened after its restoration, few expected it to succeed. Yet within a year almost every stall was let. Shoppers come for produce that is fresher than supermarket food and often cheaper, and many enjoy chatting with traders who know them by name. Young businesses, unable to afford high-street rents, have found affordable space to start out. The market also hosts evening concerts and festivals, drawing people into a town centre that used to be empty after six. Nearby cafés and shops report that trade has risen, as market visitors stay on to spend elsewhere."
    },
    {
      "id": "summary-120.p-st-check",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A student's summary: *This article is about volunteering. Volunteering gives people new skills, such as cooking, first aid and coaching. It helps people make friends. In my opinion everyone should volunteer.*",
      "parts": [
        {
          "kind": "grid",
          "id": "summary-120.p-st-check-1",
          "question": "Keep or cut?",
          "columns": [
            "Keep",
            "Cut"
          ],
          "rows": [
            {
              "label": "This article is about volunteering.",
              "answer": [
                1
              ]
            },
            {
              "label": "Volunteering gives people new skills",
              "answer": [
                0
              ]
            },
            {
              "label": "such as cooking, first aid and coaching",
              "answer": [
                1
              ]
            },
            {
              "label": "In my opinion everyone should volunteer.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Keep only ideas.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "summary-120.p-st-check-2",
          "question": "What is wrong with *In my opinion everyone should volunteer*?",
          "options": [
            {
              "text": "A summary gives the text's ideas, not your opinion",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It needs a quotation",
              "feedback": "No."
            },
            {
              "text": "It should come first",
              "feedback": "It shouldn't be there at all."
            },
            {
              "text": "It is too short",
              "feedback": "Length isn't the problem."
            }
          ]
        },
        {
          "kind": "written",
          "id": "summary-120.p-st-check-3",
          "question": "Rewrite the summary so it follows the 2(a) rules. [2]",
          "modelAnswer": "Volunteering gives people new skills.\nIt also helps them make friends.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
