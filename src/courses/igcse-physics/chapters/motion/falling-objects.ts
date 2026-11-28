import type { Topic } from "../../schema";

export const fallingObjects: Topic = {
  id: "falling-objects",
  title: "Free fall and terminal velocity",
  summary: "A skydiver stops speeding up at about 55 m/s, even though gravity never switches off. Air resistance explains it.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["On the Moon, an astronaut dropped a hammer and a feather at the same moment. There's no air on the Moon."],
      question: {
        kind: "mcq",
        id: "falling-objects.moon",
        question: "What happened?",
        options: [
          { text: "They hit the ground together", correct: true, feedback: "Yes. With no air resistance, all objects fall with the same acceleration, whatever their mass." },
          { text: "The hammer landed first", feedback: "On Earth it would, because air slows the feather far more. With no air, they fall together." },
          { text: "The feather floated away", feedback: "The Moon's gravity pulls the feather down too. Without air, nothing holds it up." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Near the Earth's surface, an object falling freely (with no air resistance) speeds up by about 9.8 m/s every second. That's the **acceleration of free fall**, $g$.",
        "It's approximately **constant**: 9.8 m/s² for a pebble, a bowling ball or an elephant. Heavier objects are pulled harder, but they're also harder to speed up, so the two effects cancel.",
      ],
    },
    {
      type: "visual",
      visual: "free-fall-ladder",
      caption: "A ball dropped from rest, shown every second. Each second it falls further than the second before, because it keeps getting faster.",
    },
    {
      type: "name-it",
      term: "Acceleration of free fall",
      statement:
        "For an object near the Earth's surface, the acceleration of free fall $g$ is approximately constant and is approximately 9.8 m/s².",
      formula: "g \\approx 9.8\\ \\text{m/s}^2",
    },
    {
      type: "chat",
      messages: [
        "**Extended:** in real air, a falling object pushes air out of the way. **Air resistance** (drag) acts upwards, against the motion, and it grows as the speed grows.",
        "At first, the object is slow, drag is small, and weight wins: it accelerates at nearly 9.8 m/s².",
        "As it speeds up, drag increases, the **resultant** (overall) force gets smaller, so the acceleration gets smaller. The speed still rises, but more slowly.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "falling-objects.balance",
        question: "Eventually, the upward air resistance becomes as big as the falling object's weight. What happens then?",
        options: [
          { text: "It keeps falling at a constant speed", correct: true, feedback: "Yes. Zero resultant force means zero acceleration, so the speed stays the same: the terminal velocity." },
          { text: "It stops in mid-air", feedback: "Balanced forces don't stop a moving object; they keep its velocity constant." },
          { text: "It starts to slow down", feedback: "It would slow down only if drag became bigger than weight. Equal forces mean constant speed." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Terminal velocity",
      intro: "Extended",
      statement:
        "The constant velocity reached by a falling object when the air (or liquid) resistance acting on it is equal and opposite to its weight, so the resultant force and the acceleration are zero.",
    },
    {
      type: "chat",
      messages: [
        "A skydiver's story: jump, accelerate, reach a terminal velocity of about 55 m/s. Open the parachute: the large area makes drag far bigger than weight, so she **decelerates**.",
        "As she slows down, drag falls until it equals her weight again: a new, much lower terminal velocity of about 5 m/s, safe for landing.",
        "The same happens in liquids: a ball bearing dropped in oil soon falls at a constant, slow speed.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "falling-objects.parachute",
        question: "A skydiver opens her parachute while falling at her terminal velocity. In the moment just after the parachute opens, which way does she move?",
        options: [
          { text: "Still downwards, but slowing down", correct: true, feedback: "Yes. The resultant force is upwards, so she decelerates; she keeps moving down, just more slowly." },
          { text: "Upwards, because the resultant force is upwards", feedback: "An upward resultant force means an upward acceleration (slowing her fall), not upward motion. She still falls." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A stone falls from rest with no air resistance. Find its speed after 3.0 s and the distance it falls in that time. ($g$ = 9.8 m/s²)",
      steps: [
        "The speed rises by 9.8 m/s each second: $v = 9.8 \\times 3.0$ $= 29.4$ m/s.",
        "On a speed–time graph this is a straight line from (0, 0) to (3.0 s, 29.4 m/s).",
        "Distance = area of the triangle = ½ × 3.0 × 29.4 = 44 m.",
      ],
      answer: "About 29 m/s after 3.0 s, having fallen about 44 m.",
    },
    {
      type: "explain-it",
      id: "falling-objects.teach",
      prompt: "Teach it: describe the motion of a skydiver from the moment she jumps until she lands with her parachute open, explaining each change using forces.",
      modelAnswer:
        "At first her speed is low, so air resistance is small and her weight is much bigger: the resultant force is downwards and she accelerates at about 9.8 m/s². As her speed increases, air resistance increases, so the resultant force and her acceleration decrease. When air resistance equals her weight, the resultant force is zero and she falls at a constant terminal velocity. When the parachute opens, its large area makes air resistance much greater than her weight, so the resultant force is upwards and she decelerates. As she slows, air resistance decreases until it equals her weight again, and she falls at a new, lower terminal velocity until she lands.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "falling-objects.exam-g",
          question: "A ball and a heavier ball are dropped together from the same height in a vacuum. Which is correct?",
          options: [
            { text: "They have the same acceleration and land together", correct: true, feedback: "Yes. In a vacuum all objects fall with acceleration g." },
            { text: "The heavier ball has a greater acceleration", feedback: "Its weight is bigger, but so is its mass: the acceleration is the same, g." },
            { text: "Both fall at a constant speed", feedback: "With no air resistance they keep accelerating: there's no terminal velocity in a vacuum." },
            { text: "The lighter ball reaches terminal velocity first", feedback: "There's no air, so no air resistance and no terminal velocity." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "falling-objects.exam-terminal",
          question:
            "A ball bearing is dropped into a tall tube of oil. Explain why it reaches a constant speed. [3]",
          modelAnswer:
            "As the ball bearing speeds up, the drag (resistance) of the oil on it increases.\nEventually the upward drag (plus upthrust) equals its weight, so the resultant force on it is zero.\nWith no resultant force there is no acceleration, so it falls at a constant (terminal) velocity.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "falling-objects.exam-state",
          question: "State the approximate value of the acceleration of free fall near the Earth's surface. [1]",
          modelAnswer: "About 9.8 m/s² (approximately constant).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Acceleration of free fall (g)", meaning: "The acceleration of an object falling with no air resistance; near the Earth's surface it is approximately constant, about 9.8 m/s²." },
        { term: "Terminal velocity", meaning: "The constant velocity reached when the resistive force (drag) on a falling object equals its weight, so the resultant force is zero." },
        { term: "Air resistance (drag)", meaning: "A frictional force on an object moving through air (or a liquid), opposing its motion and increasing with speed." },
      ],
      formulas: [{ tex: "g \\approx 9.8\\ \\text{m/s}^2", note: "Near the Earth's surface; same for all masses with no air resistance." }],
      points: [
        "No air resistance: all objects accelerate at g, whatever their mass.",
        "With air resistance: acceleration decreases as speed increases, until terminal velocity (Extended).",
        "Speed–time graph of a skydiver: a curve that flattens out at terminal velocity.",
        "Opening a parachute: drag > weight, so she decelerates to a lower terminal velocity.",
      ],
      mistakes: [
        "Don't say heavier objects fall faster in a vacuum.",
        "Don't say the parachute makes her go upwards: she decelerates while still falling.",
        "Don't say forces are zero at terminal velocity: they're balanced (resultant force zero).",
      ],
      examTips: [
        "Explaining terminal velocity: speed ↑ → drag ↑ → resultant force ↓ → acceleration ↓ → drag = weight → resultant zero → constant speed.",
        "Use the words \"resultant force\" and \"weight\" in the explanation.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "falling-objects.p-g-value",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A stone falls from a cliff with no air resistance. What is its acceleration?",
      "options": [
        {
          "text": "It depends on the stone's mass",
          "feedback": "With no air resistance, all objects fall with the same acceleration."
        },
        {
          "text": "About 9.8 m/s",
          "feedback": "That's a unit of speed. Acceleration is in m/s²."
        },
        {
          "text": "Zero",
          "feedback": "It speeds up as it falls, so it accelerates."
        },
        {
          "text": "About 9.8 m/s²",
          "correct": true,
          "feedback": "Yes. Near the Earth's surface, the acceleration of free fall is about 9.8 m/s²."
        }
      ]
    },
    {
      "id": "falling-objects.p-def-terminal",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A hailstone falling through the air soon reaches its terminal velocity. State what is meant by terminal velocity.",
      "modelAnswer": "Terminal velocity is the constant (maximum) velocity reached when the air resistance on the falling object equals its weight.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "falling-objects.p-desc-stone",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A stone is dropped from the top of a tall tower. Ignore air resistance. Describe how the stone's speed changes as it falls, and state its acceleration.",
      "modelAnswer": "The stone starts from rest and its speed increases steadily as it falls.\nIts speed increases by about 9.8 m/s every second.\nIts acceleration is constant, about 9.8 m/s², and would be the same for a heavier stone.",
      "form": "descriptive"
    },
    {
      "id": "falling-objects.p-prac-oil",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A ball bearing is dropped into a tall tube of oil. Describe how a student could show that it falls at a constant speed near the bottom of the tube.",
      "modelAnswer": "Put rubber bands round the tube at equal distances apart, for example every 10 cm, near the bottom.\nUse a stopwatch to time how long the ball bearing takes to travel between each pair of bands.\nIf the times between bands are equal, the ball bearing is travelling at a constant speed.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "falling-objects.p-st-drop",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A student drops a tennis ball from a high balcony. For the first 2.0 s, air resistance is very small and can be ignored.",
      "parts": [
        {
          "kind": "written",
          "id": "falling-objects.p-st-drop-1",
          "question": "State the acceleration of the ball during this time.",
          "modelAnswer": "About 9.8 m/s², downwards.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "falling-objects.p-st-drop-2",
          "question": "Calculate the speed of the ball after 2.0 s.",
          "modelAnswer": "The speed increases by 9.8 m/s each second, so v = 9.8 × 2.0.\nSo the speed after 2.0 s is 19.6 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed after 2.0 s",
                "value": 19.6,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Speed gained = acceleration × time: 9.8 × 2.0",
                "eq": "acceleration",
                "sub": "9.8*2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "falling-objects.p-st-drop-3",
          "question": "Calculate the distance the ball falls in the first 2.0 s, using the area under a speed–time graph.",
          "modelAnswer": "The speed–time graph is a straight line from 0 to 19.6 m/s over 2.0 s, a triangle.\nDistance = ½ × 2.0 × 19.6, so the ball falls 19.6 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance fallen",
                "value": 19.6,
                "unit": "m",
                "ecf": "0.5 * 2 * p2"
              }
            ],
            "method": [
              {
                "text": "Area of the triangle: ½ × 2.0 × 19.6",
                "sub": [
                  "0.5*2*19.6",
                  "0.5*19.6*2"
                ]
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "falling-objects.p-st-drop-4",
          "question": "A heavier ball is dropped at the same time from the same height. Ignoring air resistance, which is correct?",
          "options": [
            {
              "text": "Both balls land at the same time",
              "correct": true,
              "feedback": "Yes. Without air resistance both accelerate at 9.8 m/s²."
            },
            {
              "text": "The heavier ball falls at constant speed",
              "feedback": "Both keep accelerating."
            },
            {
              "text": "The heavier ball lands first",
              "feedback": "Its greater weight is matched by its greater mass: same acceleration."
            },
            {
              "text": "The lighter ball lands first",
              "feedback": "With no air resistance they fall together."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "falling-objects.p-short-skydiver-acc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A skydiver jumps from a plane. Explain why her acceleration decreases during the first few seconds of her fall.",
      "modelAnswer": "As her speed increases, the air resistance on her increases.\nSo the resultant force (weight − air resistance) decreases, and her acceleration decreases.",
      "form": "short",
      "extended": true
    },
    {
      "id": "falling-objects.p-desc-skydiver",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A skydiver jumps from a hovering helicopter and falls without opening her parachute. Describe and explain how her speed changes until it becomes constant.",
      "modelAnswer": "At the start her speed is zero, so there is no air resistance and she accelerates at about 9.8 m/s².\nAs her speed increases, the air resistance on her increases, so the resultant force decreases.\nHer acceleration therefore decreases, although her speed is still increasing.\nWhen the air resistance equals her weight, the resultant force is zero and she falls at a constant terminal velocity.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "falling-objects.p-prac-glycerol",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to find the terminal velocity of a small steel ball falling through glycerol in a tall measuring cylinder.",
      "modelAnswer": "Place rubber bands around the cylinder at measured, equal intervals (for example every 10.0 cm) in the lower half.\nRelease the ball from rest just below the surface of the glycerol, so it falls down the middle of the cylinder.\nTime how long the ball takes to pass between successive bands; when these times stop changing, it has reached terminal velocity.\nCalculate terminal velocity = distance between bands ÷ time between bands, repeating with several balls and averaging.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "falling-objects.p-oil-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ball bearing is released from rest in a tall tube of thick oil. Which description fits its speed–time graph?",
      "options": [
        {
          "text": "A curve rising with decreasing gradient that becomes horizontal",
          "correct": true,
          "feedback": "Yes. Drag grows with speed until it balances the weight; then speed is constant."
        },
        {
          "text": "A straight line rising steadily",
          "feedback": "That would mean constant acceleration, with no drag building up."
        },
        {
          "text": "A curve that gets steeper and steeper",
          "feedback": "That means increasing acceleration; drag makes the acceleration decrease."
        },
        {
          "text": "A horizontal line from the start",
          "feedback": "It starts from rest, so the speed must rise first."
        }
      ],
      "extended": true
    },
    {
      "id": "falling-objects.p-def-terminal-area",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define terminal velocity. Explain why a skydiver who spreads her arms and legs wide has a lower terminal velocity than when she dives head first.",
      "modelAnswer": "Terminal velocity is the constant velocity reached when the air resistance on a falling object equals its weight, so the resultant force is zero.\nSpreading out increases the area facing the air, so the air resistance is larger at any given speed.\nThe air resistance therefore equals her weight at a lower speed, giving a lower terminal velocity.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "falling-objects.p-short-moon",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An astronaut on the Moon drops a hammer and a feather together and they land at the same moment. On Earth the hammer lands first. Explain both observations.",
      "modelAnswer": "On the Moon there is no air, so there is no air resistance and both objects fall with the same acceleration.\nOn Earth the feather has a large area for its small weight, so air resistance quickly becomes nearly as big as its weight.\nThe feather's acceleration is much reduced, while the hammer's is hardly affected, so the hammer lands first.",
      "form": "short"
    },
    {
      "id": "falling-objects.p-short-oil-level",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A steel ball released in a tube of oil reaches terminal velocity within a few centimetres, but a similar ball dropped in air takes many metres. Suggest why.",
      "modelAnswer": "The drag force of a thick liquid like oil on a moving ball is much larger than the drag of air at the same speed.\nIn oil the drag rises to equal the ball's weight (minus upthrust) at a low speed, which is reached very quickly.\nIn air the drag is small, so the ball must reach a much higher speed, over a much greater distance, before drag balances its weight.",
      "form": "short",
      "extended": true
    },
    {
      "id": "falling-objects.p-calc-throw",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A ball is thrown vertically upwards at 14.7 m/s. Ignoring air resistance, it decelerates at 9.8 m/s². Calculate the time it takes to reach its highest point, and the maximum height reached.",
      "modelAnswer": "The ball's speed falls by 9.8 m/s each second until it reaches zero at the top.\nTime to the top = 14.7 ÷ 9.8 = 1.5 s.\nThe height is the area under the speed–time graph, a triangle: ½ × 1.5 × 14.7.\nSo the maximum height reached is 11 m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Time to the highest point",
            "value": 1.5,
            "unit": "s"
          },
          {
            "label": "Maximum height",
            "value": 11.025,
            "unit": "m",
            "ecf": "0.5 * a1 * 14.7"
          }
        ],
        "method": [
          {
            "text": "Time = change in speed ÷ deceleration: 14.7 ÷ 9.8",
            "eq": "acceleration",
            "sub": "14.7/9.8"
          },
          {
            "text": "Height = area of the triangle: ½ × 1.5 × 14.7",
            "sub": [
              "0.5*1.5*14.7",
              "0.5*14.7*1.5"
            ],
            "for": 1
          }
        ]
      }
    },
    {
      "id": "falling-objects.p-desc-top-speed",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A car's engine provides a constant maximum driving force. Explain why the car cannot keep accelerating, and describe its motion until it reaches its top speed.",
      "modelAnswer": "At low speed the air resistance (drag) is small, so the resultant forward force is large and the car accelerates quickly.\nAs the speed increases, the drag increases, so the resultant force and the acceleration decrease.\nEventually the drag (plus friction) equals the driving force, so the resultant force is zero.\nThe car then moves at a constant top speed: its acceleration is zero.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "falling-objects.p-desc-two-balls",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A steel ball and a table-tennis ball of the same size are dropped together from the top of a tall building. Describe and explain how their speed–time graphs differ.",
      "modelAnswer": "At first both balls accelerate at about 9.8 m/s², because their speeds and so their air resistance are small: both graphs start with the same gradient.\nThe table-tennis ball has a very small weight, so the air resistance soon becomes nearly equal to its weight.\nIts graph curves over quickly and becomes horizontal at a low terminal velocity.\nThe steel ball has a much larger weight, so air resistance must become much larger before it balances the weight.\nIts graph stays close to a straight line for longer and levels off at a much higher terminal velocity, if at all before it lands.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "falling-objects.p-prac-cone",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A paper cone is dropped and a video gives its distance fallen at 0.2 s intervals: 0, 0.15, 0.45, 0.80, 1.16, 1.52 m at 0, 0.2, 0.4, 0.6, 0.8, 1.0 s. Use the data to find when the cone reaches terminal velocity, and calculate its terminal velocity.",
      "modelAnswer": "The distances fallen in each 0.2 s interval are 0.15, 0.30, 0.35, 0.36 and 0.36 m.\nThe distance per interval increases at first (the cone accelerates), then becomes constant.\nFrom about 0.6 s onwards the cone falls equal distances in equal times, so it has reached terminal velocity.\nTerminal velocity = 0.36 m ÷ 0.2 s, which is 1.8 m/s.",
      "form": "practical",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "When does the cone reach terminal velocity?",
            "choices": [
              "At about 0.2 s",
              "At about 0.4 s",
              "At about 0.6 s",
              "At about 1.0 s"
            ],
            "correct": 2
          },
          {
            "label": "Terminal velocity",
            "value": 1.8,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Finds the distance fallen in each 0.2 s interval (0.15, 0.30, 0.35, 0.36, 0.36 m)",
            "value": 0.36
          },
          {
            "text": "Constant distance per interval ÷ time: 0.36 ÷ 0.2",
            "sub": [
              "0.36/0.2",
              "0.72/0.4",
              "1.08/0.6"
            ],
            "for": 1
          }
        ]
      }
    },
    {
      "id": "falling-objects.p-st-skydiver",
      "kind": "case",
      "marks": 9,
      "level": "difficult",
      "passage": "The speed–time graph shows a skydiver's fall. She opens her parachute at 30 s.",
      "parts": [
        {
          "kind": "written",
          "id": "falling-objects.p-st-skydiver-1",
          "question": "State the skydiver's acceleration at the moment she leaves the aircraft, and explain why.",
          "modelAnswer": "Her acceleration is about 9.8 m/s² (the acceleration of free fall).\nAt that moment her speed is zero, so there is no air resistance and her weight is the only force.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "falling-objects.p-st-skydiver-2",
          "question": "Explain why her speed is constant between 15 s and 30 s.",
          "modelAnswer": "Her air resistance has increased until it equals her weight.\nSo the resultant force on her is zero and she falls at a constant (terminal) velocity of 50 m/s.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "falling-objects.p-st-skydiver-3",
          "question": "Explain what happens to her motion at 30 s, in terms of forces.",
          "modelAnswer": "Opening the parachute greatly increases the area, so the air resistance becomes much larger than her weight.\nThe resultant force is upwards, so she decelerates while still falling downwards.\nAs her speed falls, the air resistance decreases until it equals her weight again.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "falling-objects.p-st-skydiver-4",
          "question": "State her new terminal velocity and explain why it is lower than before.",
          "modelAnswer": "Her new terminal velocity is about 6 m/s.\nWith the large parachute, air resistance equals her weight at a much lower speed.",
          "marks": 2
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Speed–time graph of a skydiver: speed rises from 0 along a curve that levels off at 50 m/s by about 15 s; constant at 50 m/s until 30 s; at 30 s the speed drops quickly along a curve to about 6 m/s by 37 s; then constant at 6 m/s until 60 s.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 64,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50,
                60
              ]
            },
            "y": {
              "label": "speed / (m/s)",
              "max": 56,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    2,
                    18
                  ],
                  [
                    4,
                    31
                  ],
                  [
                    6,
                    39
                  ],
                  [
                    8,
                    44
                  ],
                  [
                    11,
                    48
                  ],
                  [
                    15,
                    50
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    15,
                    50
                  ],
                  [
                    30,
                    50
                  ]
                ]
              },
              {
                "points": [
                  [
                    30,
                    50
                  ],
                  [
                    31,
                    30
                  ],
                  [
                    32,
                    18
                  ],
                  [
                    33,
                    11
                  ],
                  [
                    35,
                    7
                  ],
                  [
                    37,
                    6
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    37,
                    6
                  ],
                  [
                    60,
                    6
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "falling-objects.p-m-g",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ball falls freely near the Earth's surface with no air resistance. By how much does its speed increase each second?",
      "options": [
        {
          "text": "About 1 m/s",
          "feedback": "Free fall is much faster than that."
        },
        {
          "text": "About 9.8 m/s",
          "correct": true,
          "feedback": "Yes. Its acceleration is about 9.8 m/s²."
        },
        {
          "text": "About 98 m/s",
          "feedback": "That's ten times too large."
        },
        {
          "text": "It doesn't change",
          "feedback": "It accelerates as it falls."
        }
      ]
    },
    {
      "id": "falling-objects.p-m-1-5s",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A stone is dropped from rest. Ignoring air resistance, what is its speed after 1.5 s?",
      "options": [
        {
          "text": "9.8 m/s",
          "feedback": "That's after 1 s."
        },
        {
          "text": "14.7 m/s",
          "correct": true,
          "feedback": "Yes. 9.8 × 1.5."
        },
        {
          "text": "11.3 m/s",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "6.5 m/s",
          "feedback": "That's 9.8 ÷ 1.5."
        }
      ]
    },
    {
      "id": "falling-objects.p-m-terminal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A falling hailstone reaches terminal velocity. Which statement is correct?",
      "options": [
        {
          "text": "The air resistance on it equals its weight",
          "correct": true,
          "feedback": "Yes. The resultant force is zero, so its speed is constant."
        },
        {
          "text": "The air resistance on it is zero",
          "feedback": "Air resistance is large at terminal velocity: it balances the weight."
        },
        {
          "text": "It is still accelerating at 9.8 m/s²",
          "feedback": "At terminal velocity its acceleration is zero."
        },
        {
          "text": "Its weight has become zero",
          "feedback": "Its weight doesn't change."
        }
      ],
      "extended": true
    },
    {
      "id": "falling-objects.p-m-parachute",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A skydiver falling at terminal velocity opens her parachute. What happens to her motion straight afterwards?",
      "options": [
        {
          "text": "She moves upwards",
          "feedback": "An upward resultant force slows her fall; it doesn't reverse it."
        },
        {
          "text": "Her speed stays the same",
          "feedback": "The forces are no longer balanced."
        },
        {
          "text": "She keeps falling but decelerates",
          "correct": true,
          "feedback": "Yes. Air resistance now exceeds her weight, so the resultant force is upwards while she still moves down."
        },
        {
          "text": "She falls faster",
          "feedback": "Air resistance increases, so she slows."
        }
      ],
      "extended": true
    },
    {
      "id": "falling-objects.p-m-moon",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On the Moon, where the acceleration of free fall is 1.6 m/s², an astronaut drops a hammer from rest. What is its speed after 3.0 s?",
      "options": [
        {
          "text": "0.53 m/s",
          "feedback": "That's 1.6 ÷ 3.0."
        },
        {
          "text": "1.9 m/s",
          "feedback": "That's 3.0 ÷ 1.6."
        },
        {
          "text": "4.8 m/s",
          "correct": true,
          "feedback": "Yes. 1.6 × 3.0."
        },
        {
          "text": "29 m/s",
          "feedback": "That uses Earth's 9.8 m/s²."
        }
      ]
    },
    {
      "id": "falling-objects.p-m-throw-up",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A ball is thrown straight up at 19.6 m/s. Ignoring air resistance, how long does it take to reach its highest point?",
      "options": [
        {
          "text": "0.50 s",
          "feedback": "That's 9.8 ÷ 19.6."
        },
        {
          "text": "4.0 s",
          "feedback": "That's the time to go up and come back down."
        },
        {
          "text": "2.0 s",
          "correct": true,
          "feedback": "Yes. It loses 9.8 m/s each second: 19.6 ÷ 9.8."
        },
        {
          "text": "19.6 s",
          "feedback": "Divide by 9.8 m/s²."
        }
      ],
      "extended": true
    },
    {
      "id": "falling-objects.p-d-sketch-skydiver",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "A skydiver jumps, reaches terminal velocity, opens her parachute at 30 s, and reaches a new, lower terminal velocity. Sketch her speed–time graph for the first 60 s.",
      "x": {
        "label": "time / s",
        "max": 60,
        "ticks": [
          0,
          15,
          30,
          45,
          60
        ]
      },
      "y": {
        "label": "speed",
        "max": 60
      },
      "segments": [
        {
          "from": 0,
          "to": 15,
          "shape": "rise-flattening",
          "label": "Speed increases, more and more slowly (acceleration decreasing)"
        },
        {
          "from": 17,
          "to": 30,
          "shape": "flat",
          "label": "Constant terminal velocity"
        },
        {
          "from": 30,
          "to": 37,
          "shape": "fall-flattening",
          "label": "Parachute opens: speed falls, quickly at first"
        },
        {
          "from": 38,
          "to": 60,
          "shape": "flat",
          "label": "A new, lower terminal velocity"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          3,
          22
        ],
        [
          6,
          36
        ],
        [
          9,
          44
        ],
        [
          12,
          48
        ],
        [
          15,
          50
        ],
        [
          30,
          50
        ],
        [
          31,
          32
        ],
        [
          32,
          20
        ],
        [
          34,
          11
        ],
        [
          37,
          8
        ],
        [
          60,
          8
        ]
      ],
      "explanation": "Air resistance grows with speed, so the acceleration decreases until she reaches terminal velocity. The parachute makes air resistance larger than her weight, so she decelerates to a lower terminal velocity.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 2,
          "tolY": 5,
          "label": "Starts from rest"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "falling-objects.p-d-forces-skydiver",
      "kind": "forces",
      "marks": 3,
      "level": "difficult",
      "question": "Draw the forces on the skydiver while she falls at terminal velocity.",
      "scene": {
        "type": "scene",
        "w": 240,
        "h": 200,
        "items": [
          {
            "circle": [
              120,
              72,
              11
            ],
            "fill": "soft"
          },
          {
            "poly": [
              [
                104,
                86
              ],
              [
                136,
                86
              ],
              [
                132,
                128
              ],
              [
                108,
                128
              ]
            ],
            "closed": true,
            "fill": "soft"
          },
          {
            "line": [
              104,
              92,
              78,
              80
            ]
          },
          {
            "line": [
              136,
              92,
              162,
              80
            ]
          },
          {
            "line": [
              112,
              128,
              100,
              158
            ]
          },
          {
            "line": [
              128,
              128,
              140,
              158
            ]
          }
        ]
      },
      "alt": "A skydiver falling straight down, seen from the side, with arms and legs spread.",
      "origin": [
        120,
        106
      ],
      "names": [
        "weight",
        "air resistance",
        "thrust",
        "friction"
      ],
      "expected": [
        {
          "name": "weight",
          "angle": 270
        },
        {
          "name": "air resistance",
          "angle": 90
        }
      ],
      "explanation": "At terminal velocity the resultant force is zero: her weight (down) and the air resistance (up) are equal in size.",
      "form": "diagram",
      "sizes": [
        {
          "a": "weight",
          "b": "air resistance",
          "relation": "equal"
        }
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
