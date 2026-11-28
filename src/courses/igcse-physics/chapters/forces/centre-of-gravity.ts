import type { Topic } from "../../schema";

export const centreOfGravity: Topic = {
  id: "centre-of-gravity",
  title: "Centre of gravity and stability",
  summary: "Racing cars sit low and wide; double-decker buses are tilt-tested before they carry anyone. It's all about one point.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You balance a ruler on one finger. There's exactly one place where it doesn't tip."],
      question: {
        kind: "mcq",
        id: "centre-of-gravity.ruler",
        question: "Why does it balance there?",
        options: [
          { text: "The whole weight of the ruler acts as if it were at that point", correct: true, feedback: "Yes. With the weight acting through your finger, there's no moment to turn it either way." },
          { text: "That's where most of the ruler's mass is", feedback: "A uniform ruler has its mass spread evenly. The balance point is where its weight effectively acts." },
          { text: "Friction from your finger holds it", feedback: "Move your finger a little and it tips, despite the friction. It's about where the weight acts." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every part of an object has weight, but we can treat the total weight as acting through one point: the **centre of gravity**.",
        "For a uniform, symmetrical object (a ruler, a ball, a rectangular sheet) the centre of gravity is at its geometric centre. For a ring or a bowl it can even be in empty space.",
      ],
    },
    {
      type: "name-it",
      term: "Centre of gravity",
      statement: "The centre of gravity of an object is the point through which its weight appears to act.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "centre-of-gravity.rule",
        question: "Where is the centre of gravity of a uniform metre rule?",
        options: [
          { text: "At the 50 cm mark", correct: true, feedback: "Yes. A uniform, symmetrical object has its centre of gravity at its geometric centre." },
          { text: "At the 0 cm end", feedback: "The rule's weight is spread evenly, so it balances in the middle, not at an end." },
          { text: "It has no centre of gravity", feedback: "Every object has one: here it's at the middle, 50 cm." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Finding it for an irregular flat shape (a lamina):** make a small hole near the edge and hang it from a pin held in a clamp, so it swings freely. Hang a plumb line (a weighted string) from the same pin.",
        "When everything is still, the centre of gravity is directly below the pin, somewhere on the plumb line. Draw along the line.",
        "Hang the shape from a second hole, far from the first, and draw another line. The centre of gravity is where the lines cross. A third hole checks it.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "centre-of-gravity.tilt",
        question: "A tall, narrow vase and a short, wide bowl are both tilted slightly, then let go. Which is more likely to topple over?",
        options: [
          { text: "The tall, narrow vase", correct: true, feedback: "Yes. Its high centre of gravity soon moves outside its narrow base when tilted, so its weight turns it over." },
          { text: "The short, wide bowl", feedback: "Its centre of gravity is low and its base wide, so it has to tilt a long way before toppling." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An object topples when its centre of gravity moves **outside its base**. Then its weight has a moment that turns it over, instead of back.",
        "So objects are more **stable** with a **low** centre of gravity and a **wide** base. Racing cars, table lamps with heavy bases, traffic cones and wide-legged ladders all use this.",
        "Loading the top deck of a bus raises its centre of gravity, so it tips more easily on a bend.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "centre-of-gravity.one-line",
        question: "A student hangs a cardboard lamina from one hole, draws the plumb line, then marks the centre of gravity at the middle of that line. What's wrong?",
        options: [
          { text: "One line only shows it is somewhere on that line: a second hole is needed", correct: true, feedback: "Yes. The centre of gravity is where two (or more) plumb lines cross." },
          { text: "Nothing: the middle of the line is the centre of gravity", feedback: "It could be anywhere on the line. A second suspension point is needed to locate it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A box 0.40 m wide has its centre of gravity 0.60 m above the floor, in the middle. A child pushes the top so it tilts on one bottom edge. Explain when it falls over.",
      steps: [
        "While tilting, the box pivots on its bottom edge.",
        "While the centre of gravity is still above the base (inside the edge), the weight's moment turns the box back down.",
        "Once the centre of gravity passes directly above the edge and moves outside the base, the weight's moment turns the box over: it topples.",
      ],
      answer: "It topples once its centre of gravity moves beyond the pivoting edge, outside its base. A lower or wider box would need tilting further.",
    },
    {
      type: "explain-it",
      id: "centre-of-gravity.teach",
      prompt: "Teach it: explain what centre of gravity means, how to find it for an irregular piece of card, and how it affects stability.",
      modelAnswer:
        "The centre of gravity is the point through which an object's weight appears to act. To find it for an irregular lamina, hang the card from a pin through a hole near its edge so it swings freely, hang a plumb line from the same pin, and draw the line on the card when still. Repeat from a second hole: the centre of gravity is where the lines cross (a third hole checks it). An object topples when its centre of gravity moves outside its base, so objects with a low centre of gravity and a wide base are more stable.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "centre-of-gravity.exam-stable",
          question: "Which change makes a lamp less likely to topple?",
          options: [
            { text: "Making its base heavier and wider", correct: true, feedback: "Yes: a lower centre of gravity and a wider base." },
            { text: "Making the stem taller", feedback: "That raises the centre of gravity: less stable." },
            { text: "Making the shade heavier", feedback: "That raises the centre of gravity: less stable." },
            { text: "Making the base narrower", feedback: "A narrower base lets the centre of gravity move outside it sooner." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "centre-of-gravity.exam-state",
          question: "State what is meant by the centre of gravity of an object. [1]",
          modelAnswer: "The point through which the weight of the object appears to act.",
        },
        {
          format: "practical",
          kind: "written",
          id: "centre-of-gravity.exam-lamina",
          question: "Describe an experiment to find the centre of gravity of an irregularly shaped plane lamina. [4]",
          modelAnswer:
            "Make a hole near the edge of the lamina and hang it from a pin (held in a clamp) so that it can swing freely.\nHang a plumb line from the same pin and, when it is still, mark the line of the plumb line on the lamina.\nRepeat using a second hole far from the first and draw the second line.\nThe centre of gravity is where the two lines cross; check with a third hole.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Centre of gravity", meaning: "The point through which the weight of an object appears to act." },
      ],
      points: [
        "Uniform symmetrical objects: centre of gravity at the geometric centre.",
        "Lamina experiment: pin, plumb line, two (or three) suspension points; lines cross at the centre of gravity.",
        "Topples when the centre of gravity moves outside the base.",
        "More stable: low centre of gravity, wide base.",
      ],
      mistakes: [
        "Don't use only one suspension point.",
        "Don't say heavy objects are always stable: height of the centre of gravity and base width matter.",
      ],
      examTips: [
        "Stability answers: mention both \"low centre of gravity\" and \"wide base\".",
        "In the experiment, say the lamina must hang freely and the plumb line must be still.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "centre-of-gravity.p-stable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which design of desk lamp is the most stable?",
      "options": [
        {
          "text": "Heavy shade on a tall stem",
          "feedback": "That raises the centre of gravity."
        },
        {
          "text": "Heavy, wide base with a light shade",
          "correct": true,
          "feedback": "Yes. Low centre of gravity and wide base."
        },
        {
          "text": "Narrow base with a long stem",
          "feedback": "A narrow base lets the centre of gravity move outside it easily."
        },
        {
          "text": "Light, narrow base with a heavy shade",
          "feedback": "That gives a high centre of gravity and a narrow base: very easy to tip."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-def-cog",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by the centre of gravity of an object.",
      "modelAnswer": "The centre of gravity is the point through which the weight of the object appears to act.",
      "form": "definition"
    },
    {
      "id": "centre-of-gravity.p-short-bus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Double-decker buses are tested on a tilting platform before use. Suggest why passengers are not allowed to stand on the upper deck.",
      "modelAnswer": "Standing passengers on the upper deck would raise the bus's centre of gravity.\nA higher centre of gravity makes the bus less stable, so it could topple more easily on a bend.",
      "form": "short"
    },
    {
      "id": "centre-of-gravity.p-desc-lamina",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to find the centre of gravity of a flat piece of card with an irregular shape.",
      "modelAnswer": "Hang the card from a pin through a hole near its edge so it swings freely, and hang a plumb line from the same pin.\nWhen still, draw a line on the card along the plumb line.\nRepeat from a different hole; the centre of gravity is where the lines cross.",
      "form": "descriptive"
    },
    {
      "id": "centre-of-gravity.p-prac-plumb",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "In the plumb-line experiment to find the centre of gravity of a card, suggest two precautions that improve accuracy.",
      "modelAnswer": "Make sure the card and the plumb line can swing freely and are completely still before drawing the line.\nUse holes as far apart as possible, and use a third hole to check that all the lines meet at the same point.",
      "form": "practical"
    },
    {
      "id": "centre-of-gravity.p-st-lamp",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A designer is testing two vases, A and B, of the same mass. A is tall and narrow with a small base; B is short with a wide base.",
      "parts": [
        {
          "kind": "mcq",
          "id": "centre-of-gravity.p-st-lamp-1",
          "question": "Which vase is more stable?",
          "options": [
            {
              "text": "A",
              "feedback": "A tall, narrow vase has a high centre of gravity and a small base."
            },
            {
              "text": "Neither will ever topple",
              "feedback": "Any object topples if tilted far enough."
            },
            {
              "text": "Both the same, because they have the same mass",
              "feedback": "Stability depends on the height of the centre of gravity and the base width, not just mass."
            },
            {
              "text": "B",
              "correct": true,
              "feedback": "Yes. Lower centre of gravity and a wider base."
            }
          ]
        },
        {
          "kind": "written",
          "id": "centre-of-gravity.p-st-lamp-2",
          "question": "Explain, in terms of the centre of gravity, when a vase topples over.",
          "modelAnswer": "A vase topples when it is tilted so far that its centre of gravity moves outside its base.\nIts weight then has a moment that turns it further over instead of back.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "centre-of-gravity.p-st-lamp-3",
          "question": "Suggest two changes to vase A that would make it more stable.",
          "modelAnswer": "Make its base wider.\nMake its bottom heavier (or the vase shorter) to lower its centre of gravity.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "centre-of-gravity.p-desc-tipping",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Explain, using the idea of centre of gravity, why a racing car is built low and wide, while a tall lorry can topple on a sharp bend.",
      "modelAnswer": "An object topples when its centre of gravity moves outside its base, because its weight then has a moment that turns it over.\nA racing car has a low centre of gravity and a wide base, so it must tilt a long way before this happens.\nA tall lorry has a high centre of gravity, so a small tilt moves its centre of gravity outside its wheelbase.\nSo the lorry is much less stable and can topple on a sharp bend.",
      "form": "descriptive"
    },
    {
      "id": "centre-of-gravity.p-prac-errors",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "In the plumb-line experiment, two students' lines for the same card do not cross at a single point but form a small triangle. Suggest two reasons and how to improve the experiment.",
      "modelAnswer": "The card or plumb line may not have been completely still, or the card could not swing freely on the pin.\nThe lines may have been drawn inaccurately, for example with a thick pencil or from an angle.\nLet everything come to rest, use a thin pin and a sharp pencil, and draw along the thread with the eye directly in front.",
      "form": "practical"
    },
    {
      "id": "centre-of-gravity.p-which-tips",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Four boxes of equal mass rest on a slope that is slowly tilted. Each has its centre of gravity at its centre. Which topples first?",
      "options": [
        {
          "text": "Height 60 cm, base width 20 cm",
          "correct": true,
          "feedback": "Yes. Tallest and narrowest: its centre of gravity moves outside its base at the smallest tilt."
        },
        {
          "text": "Height 40 cm, base width 40 cm",
          "feedback": "Wide relative to its height: very stable."
        },
        {
          "text": "Height 30 cm, base width 20 cm",
          "feedback": "Lower than the 60 cm box with the same base."
        },
        {
          "text": "Height 20 cm, base width 30 cm",
          "feedback": "Low and wide: the most stable."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-short-crane",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A tower crane has a heavy concrete counterweight on the short arm opposite the load. Explain why the counterweight is needed and why it must be moved when heavier loads are lifted.",
      "modelAnswer": "The load has a moment about the crane's tower that tends to make it topple.\nThe counterweight provides an opposite moment, so the moments balance and the centre of gravity stays over the base.\nA heavier load has a larger moment, so the counterweight must be moved further out to give a larger balancing moment.",
      "form": "short"
    },
    {
      "id": "centre-of-gravity.p-desc-stability",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A double-decker bus and a sports car both take a sharp bend. Explain, in terms of the centre of gravity, why the bus is more likely to topple, and suggest two design features that improve the bus's stability.",
      "modelAnswer": "On a bend the vehicle tilts slightly outwards; it topples if its centre of gravity moves outside its wheelbase (base).\nThe bus is tall, so its centre of gravity is high, and a small tilt moves it outside the base; the low sports car would need a much bigger tilt.\nPlacing heavy parts such as the engine and fuel tanks low down lowers the bus's centre of gravity.\nA wider wheelbase increases the size of the base, so the bus must tilt further before toppling.",
      "form": "descriptive"
    },
    {
      "id": "centre-of-gravity.p-m-ruler",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is the centre of gravity of a uniform metre rule?",
      "options": [
        {
          "text": "At the 0 cm mark",
          "feedback": "That's one end."
        },
        {
          "text": "At the 100 cm mark",
          "feedback": "That's the other end."
        },
        {
          "text": "At the 50 cm mark",
          "correct": true,
          "feedback": "Yes. A uniform object has its centre of gravity at its middle."
        },
        {
          "text": "Outside the rule",
          "feedback": "For a uniform rule it's at the middle."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-m-stable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which object is the most stable?",
      "options": [
        {
          "text": "A tall, thin vase",
          "feedback": "High centre of gravity, narrow base."
        },
        {
          "text": "A pencil standing on its end",
          "feedback": "A tiny base and high centre of gravity."
        },
        {
          "text": "A short, wide box with a heavy base",
          "correct": true,
          "feedback": "Yes: low centre of gravity and wide base."
        },
        {
          "text": "A tall stool with a narrow seat",
          "feedback": "High centre of gravity."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-m-plumb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the plumb-line experiment, how is the centre of gravity of a card found?",
      "options": [
        {
          "text": "Where two plumb lines, drawn from different holes, cross",
          "correct": true,
          "feedback": "Yes. Each line passes through the centre of gravity."
        },
        {
          "text": "At the hole the card hangs from",
          "feedback": "The centre of gravity is directly below the hole, on the plumb line."
        },
        {
          "text": "At the corner of the card",
          "feedback": "It's where the lines cross."
        },
        {
          "text": "At the middle of one plumb line",
          "feedback": "One line only shows it's somewhere on that line."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-m-topple",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When does a tilted object topple over?",
      "options": [
        {
          "text": "When its centre of gravity moves outside its base",
          "correct": true,
          "feedback": "Yes. Its weight then turns it over."
        },
        {
          "text": "When its centre of gravity is low",
          "feedback": "A low centre of gravity makes it more stable."
        },
        {
          "text": "As soon as it is tilted at all",
          "feedback": "Stable objects return when tilted a little."
        },
        {
          "text": "When its mass increases",
          "feedback": "It's the position of the centre of gravity that matters."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-m-bus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is a double-decker bus less stable when many passengers stand on the upper deck?",
      "options": [
        {
          "text": "Its base becomes narrower",
          "feedback": "The base doesn't change."
        },
        {
          "text": "Its centre of gravity is raised",
          "correct": true,
          "feedback": "Yes. A higher centre of gravity moves outside the base at a smaller tilt."
        },
        {
          "text": "Its mass becomes smaller",
          "feedback": "Its mass increases."
        },
        {
          "text": "Its centre of gravity is lowered",
          "feedback": "Passengers upstairs raise it."
        }
      ]
    },
    {
      "id": "centre-of-gravity.p-m-which-tips",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Four boxes are tilted slowly. Each has its centre of gravity at its centre. Which topples at the smallest tilt?",
      "options": [
        {
          "text": "Height 60 cm, base 40 cm",
          "feedback": "Its base is wider relative to its height than the 80 cm box."
        },
        {
          "text": "Height 80 cm, base 20 cm",
          "correct": true,
          "feedback": "Yes. The tallest, narrowest box has its centre of gravity highest above its narrowest base."
        },
        {
          "text": "Height 40 cm, base 40 cm",
          "feedback": "As wide as it is tall: much more stable."
        },
        {
          "text": "Height 30 cm, base 30 cm",
          "feedback": "Low and wide."
        }
      ]
    },
  ],
  // practice-bank:end
};
