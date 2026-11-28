import type { Topic } from "../../schema";

export const instantRecall: Topic = {
  id: "instant-recall",
  title: "Instant recall: tables, squares and cubes",
  summary: "Some facts should come back like 2 + 2 = 4: tables to 20 × 20, squares to 30², cubes to 15³.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "Every later skill assumes basic number facts take **no conscious thought**. If you have to stop and work out 17 × 6 in the middle of an algebra problem, the working pushes the plan out of your head.\nThere are two ways to get 17 × 17: **calculate** it (several steps, a few seconds) or **recall** it (a memory lookup, instant). Under time pressure, that difference decides whether you finish.\nTargets: **tables to 20 × 20**, **squares to 30²**, **cubes to 15³**, each in about **3 seconds**."
        },
        {
          heading: "How to build it",
          text: "1. **Learn the facts in small groups.** *For example:* this week, just the squares 11² to 15²: 121, 144, 169, 196, 225. Next week, 16² to 20².\n2. **While a fact isn't instant, use a bridge**: a route through a number you already know. *For example:* you don't know 19² yet, but you know 20² = 400, so 19² = 400 − 40 + 1 = 361 (the trick is explained below).\n3. **Say the answer each time you use the bridge.** *For example:* after working it out, say \"nineteen squared is three hundred and sixty-one\" out loud, the way you'd repeat a new friend's phone number.\n4. **Drill until the answer arrives before the bridge does.** *For example:* after a week of drills, you see 19² and \"361\" comes to mind before you've even thought of 20². The bridge has done its job."
        },
        {
          heading: "Trick: squares near a round number",
          text: "Use this when the number is close to a multiple of 10 (19, 21, 29, 31, 38, 41…).\n1. Find the nearest **round number** and **how far** your number is from it (the distance).\n2. **Square the round number.**\n3. **Round number × distance**, then **double** it.\n4. **Square the distance.**\n5. Combine: if your number is **below** the round number, **subtract** step 3; if it's **above**, **add** step 3. Always **add** step 4.\n**Example: 19².** Round number 20; 19 is 1 below.\n- Step 2: 20² = 400\n- Step 3: 20 × 1 = 20, doubled = 40\n- Step 4: 1² = 1\n- Step 5: below, so 400 − 40 + 1 = **361**\n**Example: 31².** Round number 30; 31 is 1 above.\n- Step 2: 30² = 900\n- Step 3: 30 × 1 = 30, doubled = 60\n- Step 4: 1² = 1\n- Step 5: above, so 900 + 60 + 1 = **961**\nWhy it works: (a + b)² = a² + 2ab + b² and (a − b)² = a² − 2ab + b². Steps 2, 3 and 4 are the three parts.",
          tone: "tip"
        },
        {
          heading: "Trick: squares near 50",
          text: "This is the same trick with 50 as the round number. It's extra quick because 50² = 2500 and doubling 50 gives 100.\n1. Start from **2500**.\n2. Find the distance from 50 and multiply it by **100**.\n3. **Add** that if your number is above 50, **subtract** it if below.\n4. **Add** the distance squared.\n**Example: 48².** 48 is 2 below 50.\n- 2 × 100 = 200, and 48 is below, so 2500 − 200 = 2300\n- Distance squared: 2² = 4, so 2300 + 4 = **2304**\n**Example: 53².** 53 is 3 above 50.\n- 3 × 100 = 300, and 53 is above, so 2500 + 300 = 2800\n- Distance squared: 3² = 9, so 2800 + 9 = **2809**",
          tone: "tip"
        },
        {
          heading: "Trick: two numbers either side of a round middle",
          text: "Use this when the two numbers are the **same distance** from a **round** number in the middle, such as 20, 50 or 100. (19 and 21 are both 1 away from 20.)\n1. Find the **middle number** (halfway between them).\n2. Find the **distance** from the middle to either number.\n3. Answer = **middle² − distance²**.\n**Example: 19 × 21.** Middle 20, distance 1.\n- Step 1: middle squared: 20² = 400\n- Step 2: distance squared: 1² = 1\n- Step 3: 400 − 1 = **399**\n**Example: 48 × 52.** Middle 50, distance 2.\n- Step 1: middle squared: 50² = 2500\n- Step 2: distance squared: 2² = 4\n- Step 3: 2500 − 4 = **2496**\nWhy it works: (m + k)(m − k) = m² − k². You'll prove it in Phase 2.",
          tone: "tip"
        },
        {
          heading: "Which route? Pick the easier one",
          text: "There's often more than one way, and the best route is the one that's easiest **for these numbers**.\n**16 × 14:** the middle, 15, isn't round, so splitting is just as quick:\n- Step 1: split 14 into 10 and 4\n- Step 2: 16 × 10 = 160\n- Step 3: 16 × 4 = 64\n- Step 4: 160 + 64 = **224**\n**37 × 43:** splitting gives 37 × 40 + 37 × 3 = 1480 + 111, two awkward steps. The middle, 40, is round, so: 40² − 3² = 1600 − 9 = **1591**.\nA quick test: **is the middle a round number?** If yes, use the middle trick. If not, split.",
          tone: "tip"
        },
        {
          heading: "Trick: teen times tables and cubes",
          text: "**Teen tables:** split the teen number into 10 and the rest, multiply each part, then add.\n- 17 × 8 = (10 × 8) + (7 × 8) = 80 + 56 = **136**\n- 13 × 7 = 70 + 21 = **91**\n**Cubes:** square the number first (a fact you should know), then multiply by the number once more.\n- 13³: 13² = 169, then 169 × 13 = (169 × 10) + (169 × 3) = 1690 + 507 = **2197**",
          tone: "tip"
        },
        {
          heading: "Learn these by heart",
          text: "Squares: 11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225, 16² = 256, 17² = 289, 18² = 324, 19² = 361, 21² = 441, 22² = 484, 23² = 529, 24² = 576, 25² = 625, 26² = 676, 27² = 729, 28² = 784, 29² = 841.\nCubes: 6³ = 216, 7³ = 343, 8³ = 512, 9³ = 729, 11³ = 1331, 12³ = 1728, 13³ = 2197, 14³ = 2744, 15³ = 3375."
        },
        {
          heading: "Traps",
          text: "- **Dropping the middle term:** 24² is not 400 + 16. It's 400 + 2 × 20 × 4 + 16 = 576.\n- **Squares versus doubles:** 15² = 225, not 30.\n- **Stopping at the bridge:** if you always need the bridge, the fact isn't learned yet. Keep drilling.",
          tone: "mistake"
        },
        {
          heading: "26²",
          text: "Via 25 (you know 625): 26² = (25 + 1)² = 625 + 50 + 1 = **676**.\nCheck via 30: (30 − 4)² = 900 − 240 + 16 = 676. Two routes agree, so it's right.",
          tone: "example"
        },
        {
          heading: "14³",
          text: "Square first: 14² = 196.\nThen 196 × 14 = 196 × 10 + 196 × 4 = 1960 + 784 = **2744**.\nSize check: 14³ is between 10³ = 1000 and 15³ = 3375. ✓",
          tone: "example"
        }
      ]
    },
    {
      type: "part",
      title: "Try it",
      intro: "3 questions on this method. Each one explains itself after you answer."
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "instant-recall.try-squares",
        question: "Recall or bridge to each value.",
        fields: [
          {
            label: "19²",
            answers: [
              "361"
            ],
            format: "number"
          },
          {
            label: "23²",
            answers: [
              "529"
            ],
            format: "number"
          },
          {
            label: "12³",
            answers: [
              "1728"
            ],
            format: "number"
          }
        ],
        explanation: "**19²** (round number 20; 19 is 1 below):\nStep 1: 20² = 400\nStep 2: 20 × 1 = 20, doubled = 40\nStep 3: 1² = 1\nStep 4: below, so 400 − 40 + 1 = **361**\n\n**23²** (round number 20; 23 is 3 above):\nStep 1: 20² = 400\nStep 2: 20 × 3 = 60, doubled = 120\nStep 3: 3² = 9\nStep 4: above, so 400 + 120 + 9 = **529**\n\n**12³** (square first, then multiply once more):\nStep 1: 12² = 144\nStep 2: 144 × 12 = 1440 + 288 = **1728**"
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "instant-recall.try-trap",
        question: "A student writes 24² = 416 (\"20² + 4²\"). What's the right value?",
        options: [
          {
            text: "576",
            correct: true,
            feedback: "Yes. The middle term 2 × 20 × 4 = 160 was missing: 400 + 160 + 16."
          },
          {
            text: "416",
            feedback: "That leaves out the middle term."
          },
          {
            text: "496",
            feedback: "Check the middle term: 2 × 20 × 4 = 160."
          },
          {
            text: "480",
            feedback: "That's 24 × 20."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "instant-recall.try-products",
        question: "Both pairs sit either side of a round middle. Use the trick: find the middle, square it, then take away the distance squared.",
        fields: [
          {
            label: "19 × 21",
            answers: [
              "399"
            ],
            format: "number"
          },
          {
            label: "23 × 17",
            answers: [
              "391"
            ],
            format: "number"
          }
        ],
        explanation: "**19 × 21:** 19 and 21 are both 1 away from 20.\nStep 1: the middle is 20, and the distance is 1\nStep 2: square the middle: 20² = 400\nStep 3: square the distance: 1² = 1\nStep 4: take it away: 400 − 1 = **399**\n\n**23 × 17:** 23 and 17 are both 3 away from 20.\nStep 1: the middle is 20, and the distance is 3\nStep 2: square the middle: 20² = 400\nStep 3: square the distance: 3² = 9\nStep 4: take it away: 400 − 9 = **391**"
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-recall",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-recall",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      formulas: [
        {
          tex: "(a \\pm b)^2 = a^2 \\pm 2ab + b^2",
          note: "Bridge through a round number."
        },
        {
          tex: "(m + k)(m - k) = m^2 - k^2",
          note: "19 × 21 = 20² − 1 = 399, when the middle is round."
        }
      ],
      points: [
        "Targets: tables to 20 × 20, squares to 30², cubes to 15³, about 3 s each.",
        "A bridge is a stepping stone; drill until you skip it.",
        "More than one route? Use the easier one: middle trick if the middle is round (19 × 21), splitting if not (16 × 14 = 160 + 64)."
      ],
      mistakes: [
        "Don't drop the 2ab term."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "instant-recall.p-recall-e",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Recall each value. Aim for 3 seconds each.",
      "fields": [
        {
          "answers": [
            "224"
          ],
          "format": "number",
          "label": "16 × 14"
        },
        {
          "answers": [
            "441"
          ],
          "format": "number",
          "label": "21²"
        },
        {
          "answers": [
            "1728"
          ],
          "format": "number",
          "label": "12³"
        }
      ],
      "explanation": "**16 × 14:** split 14 into 10 and 4. 16 × 10 = 160; 16 × 4 = 64; 160 + 64 = **224**.\n**21²:** round number 20, 1 above. 20² = 400; 20 × 1 doubled = 40; 1² = 1; 400 + 40 + 1 = **441**.\n**12³:** 12² = 144, then 144 × 12 = 1440 + 288 = **1728**.",
      "form": "calculation"
    },
    {
      "id": "instant-recall.p-recall-a",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "Recall or bridge to each value.",
      "fields": [
        {
          "answers": [
            "729"
          ],
          "format": "number",
          "label": "27²"
        },
        {
          "answers": [
            "342"
          ],
          "format": "number",
          "label": "19 × 18"
        },
        {
          "answers": [
            "2197"
          ],
          "format": "number",
          "label": "13³"
        }
      ],
      "explanation": "**27²:** round number 30, 3 below. 30² = 900; 30 × 3 doubled = 180; 3² = 9; 900 − 180 + 9 = **729**.\n**19 × 18:** 18 is 2 less than 20. 19 × 20 = 380; two lots of 19 too many (38): 380 − 38 = **342**.\n**13³:** 13² = 169, then 169 × 13 = 1690 + 507 = **2197**.",
      "form": "calculation"
    },
    {
      "id": "instant-recall.p-check-d",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student says 24 × 26 = 614. Which quick check shows it's wrong?",
      "options": [
        {
          "text": "It should end in 6, since 4 × 6 = 24",
          "feedback": "4 × 6 = 24 ends in 4, so the answer ends in 4: 614 passes this test."
        },
        {
          "text": "It should be under 600",
          "feedback": "24 × 26 is more than 24 × 25 = 600."
        },
        {
          "text": "24 × 26 = 25² − 1 = 624",
          "correct": true,
          "feedback": "Yes. (25 − 1)(25 + 1) = 625 − 1 = 624."
        },
        {
          "text": "614 is odd",
          "feedback": "614 is even; that isn't the problem."
        }
      ]
    },
  ],
  // practice-bank:end
};
