import type { Topic } from "../../schema";

// 0500 Paper 1 Question 2(a), writing W2: organise ideas. Examiner advice: plan a route; organise and sequence ideas
// for the reader; don't rely on the order of the original; explain ideas so someone who hasn't read the text
// understands. Notes, then a workshop (docs/english.md).

const TEXT_B = `Twenty years ago, few outsiders had heard of Valmora, a village of stone houses high in the mountains. Then a photograph of its flower-covered bridge spread across social media, and the visitors began to arrive.

Today, on a summer weekend, thousands of people crowd its single street. Traffic queues stretch down the valley, and coaches block the narrow road for hours, so that ambulances have struggled to get through.

Many residents welcome the income tourists bring: cafés and guesthouses have opened, and young people no longer have to leave to find work. But the costs are mounting.

Litter is left on the meadows, and walkers stray off the paths, trampling rare alpine flowers. The stream that runs through the village has been polluted by waste from overcrowded campsites.

Housing has become a serious problem. Many homes are now rented to holidaymakers, and rents have risen so sharply that teachers and nurses cannot afford to live in the village. The village school has lost a third of its pupils.

Residents also say they no longer recognise their home. The bakery now sells souvenirs instead of bread, the quiet evenings have gone, and some say they feel like exhibits in a theme park.`;

export const organisingSummary: Topic = {
  id: "organising-summary",
  title: "Organising a fluent summary",
  summary: "Planning and organising the summary: listing ideas in a quick plan, grouping related ideas rather than following the text's order, linking them with short connectives, and writing so that someone who hasn't read Text B could follow it.",
  minutes: 18,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "Why organisation earns marks",
          text: "The 5 writing marks reward expression that is **clear and fluent** and organisation that is **effective**. Examiners advise: *organise and sequence your ideas to make them clear to your reader; do not rely on repeating ideas in the order of the original text.*\nGrouping also saves words: related ideas can share one sentence. *It is costly and slow* covers two ideas in five words.",
        },
        {
          heading: "The method",
          text: "1. **Plan** (2–3 minutes): numbered short notes, one idea per line.\n2. **Group** related ideas: for example by cost, health, environment, or by who is affected.\n3. **Order** the groups sensibly: the most important or most general first.\n4. **Write** each group as one or two sentences, linked briefly.\n5. **Tick** each idea in the plan as you use it, then cross the plan through neatly.",
        },
        {
          heading: "Linking briefly",
          text: "- One-word links do the job: *also*, *moreover*, *however*, *as a result*, *because*, *while*.\n- Avoid long empty links: *Another thing the text says is that…* uses seven words and adds nothing.\n- Write for a stranger: *It also failed* means nothing to someone who hasn't read Text B. Say *the trial also failed*.",
        },
        {
          heading: "Four-day school week",
          tone: "example",
          text: "Plan for *the advantages of a four-day school week*: 1 fewer journeys save families money; 2 teachers have time to plan; 3 pupils are less tired; 4 schools save on heating and electricity; 5 pupils can pursue hobbies or jobs; 6 attendance improves.\nGroup: pupils (3, 5, 6); teachers (2); money (1, 4).\n**Pupils are less tired, attend more regularly and can use the extra day for hobbies or work. Teachers also gain time to plan. Moreover, fewer journeys save families money, while schools spend less on heating and electricity.** (37 words, six ideas)",
        },
        {
          heading: "Examiner tips",
          tone: "tip",
          text: "- Combine two related ideas in one sentence: it is concise and reads fluently.\n- Check the finished summary against the plan: every idea used once, none repeated.",
        },
        {
          heading: "Common mistakes",
          tone: "mistake",
          text: "- Following the text's order, so related ideas end up far apart.\n- Long, empty linking phrases.\n- Vague references such as *it* or *this* that a stranger couldn't follow.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Grouping", meaning: "Putting related ideas together, e.g. by cost, health or environment." }],
      points: [
        "Plan: one idea per line; tick as you write; cross through neatly.",
        "Group related ideas; don't just follow the text's order.",
        "Short links: *also*, *moreover*, *however*, *as a result*.",
        "Write so a stranger could follow it.",
      ],
      mistakes: ["Long empty links like *another thing the text says is…*", "Vague references such as *it also failed*."],
      examTips: ["Combining two related ideas in one sentence saves words and reads fluently."],
    },
    {
      type: "part",
      title: "Workshop",
      intro: "A full Text B. Group its problems, compare two summaries with the same ideas, then write an organised summary.",
    },
    {
      type: "read",
      label: "Text B",
      title: "Too popular?",
      intro: "Read Text B once for the gist. It stays one tap away at the top of the screen.",
      text: TEXT_B,
      task: "**Question 2(a):** According to Text B, what problems has tourism caused for Valmora?",
    },
    {
      type: "try",
      label: "Step 1 · Group the ideas",
      messages: ["Here are the problems from a plan, in the text's order. Sort them into groups."],
      question: {
        kind: "grid",
        id: "organising-summary.group",
        question: "Which group does each problem belong to?",
        columns: ["Crowds and traffic", "Environment", "Housing", "Way of life"],
        rows: [
          { label: "Huge crowds on the street", answer: [0] },
          { label: "Emergency vehicles blocked by traffic", answer: [0] },
          { label: "Litter on the meadows", answer: [1] },
          { label: "Rare flowers trampled", answer: [1] },
          { label: "Stream polluted by campsites", answer: [1] },
          { label: "Homes rented to holidaymakers", answer: [2] },
          { label: "Key workers priced out by rents", answer: [2] },
          { label: "Shops serve tourists, not locals", answer: [3] },
          { label: "Peaceful evenings lost", answer: [3] },
        ],
        explanation: "Four groups of related ideas: each can become one sentence.",
      },
    },
    {
      type: "samples",
      id: "organising-summary.samples",
      prompt: "These two summaries contain almost the same ideas. Rate each one for organisation and fluency.",
      scale: ["Weak", "Middle", "Strong"],
      samples: [
        {
          name: "Summary A",
          text: "Crowds fill the street. Another thing the text says is that litter is dropped. Another point is that rents are too high. Also there is traffic and it blocks ambulances. Also walkers damage flowers. Another thing is that the bakery sells souvenirs. Also homes are rented to tourists. Also the stream is polluted. It has also lost its quiet evenings.",
          level: 0,
          verdict: "The ideas jump between topics in no order, the links are long and repetitive, and the last sentence's *it* is unclear.",
        },
        {
          name: "Summary B",
          text: "Huge crowds and traffic jams fill the village, even delaying ambulances. Visitors damage the landscape, leaving litter and trampling rare flowers, while campsites pollute the stream. Moreover, homes are increasingly let to tourists, so rents are too high for key workers and the school is losing pupils. Residents also feel the village's character has gone: shops cater for visitors and the peaceful evenings have disappeared.",
          level: 2,
          verdict: "Grouped by crowds, environment, housing and way of life, with short links and clear references. Concise and fluent.",
        },
      ],
    },
    {
      type: "try",
      label: "Your summary",
      messages: ["Now write your own organised summary, group by group. No more than 120 words."],
      question: {
        kind: "written",
        id: "organising-summary.write",
        question: "According to Text B, what problems has tourism caused for Valmora? Write an organised summary in continuous writing, in your own words, in no more than 120 words.",
        modelAnswer:
          "Huge crowds fill the village at weekends.\nTraffic jams block the road, delaying emergency vehicles.\nVisitors leave litter on the meadows.\nWalkers trample rare flowers.\nOvercrowded campsites pollute the stream.\nMany homes are now rented to holidaymakers.\nRents are too high for key workers such as teachers and nurses.\nThe school is losing pupils.\nShops now serve tourists rather than residents.\nThe village has lost its peaceful character.",
        source: "text",
        wordLimit: 120,
        redraft: true,
      },
    },
    {
      type: "explain-it",
      id: "organising-summary.teach",
      prompt: "Teach it: how do you organise a summary so it reads fluently?",
      modelAnswer:
        "Make a quick plan with one idea per line. Group related ideas, for example by cost, people or environment, instead of following the text's order, and put the groups in a sensible sequence. Link them with short connectives like 'also' or 'moreover' rather than long phrases, combine related ideas in one sentence to save words, and make every point clear to a reader who hasn't seen Text B.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "organising-summary.exam-sort",
          question: "Group these advantages of a city bike scheme.",
          columns: ["Health", "Environment", "Cost"],
          rows: [
            { label: "Riders get regular exercise.", answer: [0] },
            { label: "Fewer car journeys cut air pollution.", answer: [1] },
            { label: "Hiring a bike is cheaper than a taxi.", answer: [2] },
            { label: "Cycling reduces stress.", answer: [0] },
          ],
          explanation: "Group related ideas.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "organising-summary.exam-tap",
          question: "Tap the wordy link that could be replaced with *also*.",
          text: "Space flights are expensive. [In addition to this, another point that is made is that] rocket launches cause pollution.",
          explanation: "Eleven words for *also*.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "organising-summary.exam-short",
          question: "Give two reasons why you should group ideas instead of following the order of Text B. [2]",
          modelAnswer: "Grouped ideas are clearer and easier for the reader to follow, which earns writing marks.\nRelated ideas can share a sentence, so the summary is more concise."
        },
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "organising-summary.p-full-q2-space",
      "kind": "case",
      "marks": 20,
      "level": "difficult",
      "passage": "Read Text B, *Tickets to nowhere*, an article, and answer Question 2.\n\n(1) For a few minutes, high above the Earth, a handful of very rich passengers float weightless, gaze at the curve of the planet, and then return to be photographed with champagne. Space tourism, its promoters tell us, is the beginning of humanity's future among the stars. I watched the latest launch with a mixture of wonder and unease.\n\n(2) The wonder is easy to explain. The engineering is breathtaking, and the sight of the Earth from above has moved almost everyone who has seen it. Supporters argue that tourist flights will eventually make spaceflight cheaper for scientists, too.\n\n(3) The unease is harder to shake. Each launch burns enormous quantities of fuel, and rockets release soot high into the atmosphere, where it lingers far longer than pollution at ground level. For a trip lasting minutes, the cost to the climate is hard to justify.\n\n(4) Then there is the price. A single seat costs more than most people earn in a lifetime. The experience is, for now, a playground for billionaires, and the publicity surrounding it can feel tasteless when millions struggle to afford food.\n\n(5) Safety is another concern. Spaceflight remains dangerous, and the rules governing private companies are far looser than those for government agencies. Passengers sign forms accepting the risks, but one serious accident could set back genuine space science for years.\n\n(6) Finally, the money. The fortunes poured into these joyrides could fund research into problems on our own planet, from clean energy to disease. Space will still be there when we have solved a few of those.\n\n(7) I do not doubt the courage of the crews or the brilliance of the engineers. But until spaceflight offers something to more than a privileged few, I will keep my feet, and my admiration, firmly on the ground.",
      "parts": [
        {
          "kind": "written",
          "id": "organising-summary.p-full-q2-space-1",
          "question": "According to Text B, what are the criticisms of space tourism?\nUse continuous writing (not note form) and use your own words as far as possible. Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing. [15]",
          "modelAnswer": "1 launches burn huge amounts of fuel\n2 rockets release soot high in the atmosphere, where it lasts much longer\n3 the climate cost is too great for such a short trip\n4 tickets are far too expensive for ordinary people\n5 it is a luxury only for the very wealthy\n6 the publicity seems insensitive while many cannot afford food\n7 spaceflight is still dangerous\n8 private companies face weaker safety rules than government agencies\n9 an accident could damage serious space science for years\n10 the money could fund research into problems on Earth, such as clean energy and disease\nWriting: continuous sentences, not notes, in your own words as far as possible.\nWriting: ideas grouped and organised clearly, not just in the text's order.\nWriting: concise, no more than 120 words, with no introduction, examples or comment.\nWriting: clear, accurate expression that someone who hasn't read Text B could follow.\nWriting: a range of precise, appropriate vocabulary.",
          "marks": 15,
          "wordLimit": 120,
          "source": "Read Text B, *Tickets to nowhere*, an article, and answer Question 2.\n\n(1) For a few minutes, high above the Earth, a handful of very rich passengers float weightless, gaze at the curve of the planet, and then return to be photographed with champagne. Space tourism, its promoters tell us, is the beginning of humanity's future among the stars. I watched the latest launch with a mixture of wonder and unease.\n\n(2) The wonder is easy to explain. The engineering is breathtaking, and the sight of the Earth from above has moved almost everyone who has seen it. Supporters argue that tourist flights will eventually make spaceflight cheaper for scientists, too.\n\n(3) The unease is harder to shake. Each launch burns enormous quantities of fuel, and rockets release soot high into the atmosphere, where it lingers far longer than pollution at ground level. For a trip lasting minutes, the cost to the climate is hard to justify.\n\n(4) Then there is the price. A single seat costs more than most people earn in a lifetime. The experience is, for now, a playground for billionaires, and the publicity surrounding it can feel tasteless when millions struggle to afford food.\n\n(5) Safety is another concern. Spaceflight remains dangerous, and the rules governing private companies are far looser than those for government agencies. Passengers sign forms accepting the risks, but one serious accident could set back genuine space science for years.\n\n(6) Finally, the money. The fortunes poured into these joyrides could fund research into problems on our own planet, from clean energy to disease. Space will still be there when we have solved a few of those.\n\n(7) I do not doubt the courage of the crews or the brilliance of the engineers. But until spaceflight offers something to more than a privileged few, I will keep my feet, and my admiration, firmly on the ground."
        },
        {
          "kind": "written",
          "id": "organising-summary.p-full-q2-space-2",
          "question": "Assess the writer's attitude towards space tourism. Use three details from Text B to support your answer. [5]",
          "modelAnswer": "The writer is critical of space tourism, though impressed by the technology behind it.\nThey admit to \"wonder\", calling the engineering \"breathtaking\".\nThey are scornful of the trips, calling them \"joyrides\" and \"a playground for billionaires\".\nThey find the publicity \"tasteless\" when millions struggle, showing moral disapproval.\nThey respect the crews' \"courage\" and the engineers' \"brilliance\", but end by keeping their \"admiration, firmly on the ground\".",
          "marks": 5
        }
      ],
      "form": "full"
    },
    {
      "id": "organising-summary.p-group",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best grouping for these advantages of electric buses: quiet; no fumes; cheap to run; fewer repairs; comfortable ride?",
      "options": [
        {
          "text": "Environment (quiet, no fumes); cost (cheap to run, fewer repairs); passengers (comfortable)",
          "correct": true,
          "feedback": "Yes. Related ideas together."
        },
        {
          "text": "In the order listed",
          "feedback": "That isn't organised by idea."
        },
        {
          "text": "Shortest first",
          "feedback": "Length isn't logical."
        },
        {
          "text": "All in one long sentence",
          "feedback": "Hard to follow."
        }
      ]
    },
    {
      "id": "organising-summary.p-reader",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why should a summary make sense to someone who hasn't read Text B?",
      "options": [
        {
          "text": "Because the examiner hasn't read Text B",
          "feedback": "The examiner has; the task is to be clear anyway."
        },
        {
          "text": "The writing marks reward clear communication; vague references like *it also failed* confuse that reader",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So you can add explanations of your own",
          "feedback": "No: only the text's ideas."
        },
        {
          "text": "It doesn't matter",
          "feedback": "Clarity is part of the writing mark."
        }
      ]
    },
    {
      "id": "organising-summary.p-tap-vague",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that a reader who hasn't seen Text B couldn't understand.",
      "text": "Farmers lost their crops. [It] also damaged the bridge.",
      "explanation": "*It* is unclear: say *the flood*.",
      "form": "tap"
    },
    {
      "id": "organising-summary.p-sort-groups",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Group these problems of a new airport.",
      "columns": [
        "Environment",
        "Local people",
        "Cost"
      ],
      "rows": [
        {
          "label": "Noise over nearby homes",
          "answer": [
            1
          ]
        },
        {
          "label": "Destruction of wetlands",
          "answer": [
            0
          ]
        },
        {
          "label": "Billions spent by the government",
          "answer": [
            2
          ]
        },
        {
          "label": "Villages must be moved",
          "answer": [
            1
          ]
        },
        {
          "label": "More carbon emissions",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Three groups, each a sentence.",
      "form": "table"
    },
    {
      "id": "organising-summary.p-fix-link",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace the wordy link with one word and type the sentence: *Prices are high.* **Another thing the text says is that** *wages are low.* (Use *Also,*)",
      "fields": [
        {
          "answers": [
            "Prices are high. Also, wages are low.",
            "Also, wages are low."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One-word links save words.",
      "form": "fix"
    },
    {
      "id": "organising-summary.p-short-why-group",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two reasons why grouping ideas improves a summary. [2]",
      "modelAnswer": "It makes the summary clearer and easier for the reader to follow.\nRelated ideas can share a sentence, so it is more concise.",
      "form": "short"
    },
    {
      "id": "organising-summary.p-short-reorder",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A plan for *the benefits of a city bike scheme* reads: 1 cheaper than taxis; 2 cleaner air; 3 exercise; 4 saves on bus fares; 5 less traffic noise; 6 reduces stress. Group the ideas and write one sentence for one of your groups. [3]",
      "modelAnswer": "Money: cheaper than taxis and saves on bus fares (1, 4).\nEnvironment: cleaner air and less traffic noise (2, 5); health: exercise and less stress (3, 6).\nA sentence such as: Riders get exercise and feel less stressed.",
      "form": "short"
    },
    {
      "id": "organising-summary.p-write-sleep-org",
      "kind": "written",
      "marks": 6,
      "level": "average",
      "question": "Summarise the effects of too little sleep on teenagers, grouping the ideas (learning, feelings, health and safety), in no more than 60 words.\nTeenagers need more sleep than most of them get. Lack of sleep makes it harder to concentrate, so lessons are less productive, and tired students remember less of what they learn. It affects mood too: sleep-deprived teenagers are more irritable and more likely to feel low. Over time, poor sleep weakens the immune system, so illnesses are caught more easily. Tired teenagers are also more likely to have accidents, whether on a bicycle or, later, behind the wheel. [6]",
      "modelAnswer": "Learning: poorer concentration and memory.\nFeelings: irritable and low.\nHealth: weaker immunity, more illness.\nSafety: more accidents.\nIdeas grouped with brief links.\nOwn words, within 60 words.",
      "form": "writing",
      "wordLimit": 60,
      "source": "Teenagers need more sleep than most of them get. Lack of sleep makes it harder to concentrate, so lessons are less productive, and tired students remember less of what they learn. It affects mood too: sleep-deprived teenagers are more irritable and more likely to feel low. Over time, poor sleep weakens the immune system, so illnesses are caught more easily. Tired teenagers are also more likely to have accidents, whether on a bicycle or, later, behind the wheel."
    },
    {
      "id": "organising-summary.p-write-market-org",
      "kind": "written",
      "marks": 8,
      "level": "difficult",
      "question": "Summarise the benefits of the restored market, organised into groups (shoppers, businesses, the town), in no more than 70 words.\nWhen the old covered market reopened after its restoration, few expected it to succeed. Yet within a year almost every stall was let. Shoppers come for produce that is fresher than supermarket food and often cheaper, and many enjoy chatting with traders who know them by name. Young businesses, unable to afford high-street rents, have found affordable space to start out. The market also hosts evening concerts and festivals, drawing people into a town centre that used to be empty after six. Nearby cafés and shops report that trade has risen, as market visitors stay on to spend elsewhere. [8]",
      "modelAnswer": "Shoppers: fresher food.\nShoppers: cheaper food and friendly traders.\nBusinesses: affordable space for new firms.\nBusinesses: nearby shops and cafés gain trade.\nThe town: evening events revive the centre.\nIdeas grouped, not in the text's order.\nShort links and clear references.\nOwn words, within 70 words.",
      "form": "writing",
      "wordLimit": 70,
      "source": "When the old covered market reopened after its restoration, few expected it to succeed. Yet within a year almost every stall was let. Shoppers come for produce that is fresher than supermarket food and often cheaper, and many enjoy chatting with traders who know them by name. Young businesses, unable to afford high-street rents, have found affordable space to start out. The market also hosts evening concerts and festivals, drawing people into a town centre that used to be empty after six. Nearby cafés and shops report that trade has risen, as market visitors stay on to spend elsewhere."
    },
    {
      "id": "organising-summary.p-st-order",
      "kind": "case",
      "marks": 10,
      "level": "difficult",
      "passage": "A plan for *the drawbacks of online shopping*: 1 parcels create packaging waste; 2 local shops close; 3 you can't try clothes on; 4 delivery vans add to traffic; 5 high-street jobs are lost; 6 returns are a nuisance.",
      "parts": [
        {
          "kind": "grid",
          "id": "organising-summary.p-st-order-1",
          "question": "Group the drawbacks.",
          "columns": [
            "Environment",
            "Local economy",
            "Shoppers"
          ],
          "rows": [
            {
              "label": "Packaging waste",
              "answer": [
                0
              ]
            },
            {
              "label": "Local shops close",
              "answer": [
                1
              ]
            },
            {
              "label": "Can't try clothes on",
              "answer": [
                2
              ]
            },
            {
              "label": "Delivery vans add traffic",
              "answer": [
                0
              ]
            },
            {
              "label": "High-street jobs lost",
              "answer": [
                1
              ]
            },
            {
              "label": "Returns are a nuisance",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three groups.",
          "marks": 6
        },
        {
          "kind": "mcq",
          "id": "organising-summary.p-st-order-2",
          "question": "Which link is most concise?",
          "options": [
            {
              "text": "Something else the text says is",
              "feedback": "Empty."
            },
            {
              "text": "As well as that, it is also the case that",
              "feedback": "Wordy."
            },
            {
              "text": "Moreover,",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Another thing that should be mentioned is that",
              "feedback": "Far too long."
            }
          ]
        },
        {
          "kind": "written",
          "id": "organising-summary.p-st-order-3",
          "question": "Write the drawbacks as three grouped sentences. [3]",
          "modelAnswer": "Packaging and delivery vans harm the environment.\nLocal shops close and high-street jobs disappear.\nShoppers can't try clothes on and find returns a nuisance.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
