import type { Topic } from "../../schema";

export const speedVelocity: Topic = {
  id: "speed-velocity",
  title: "Speed, velocity and average speed",
  summary: "A train's top speed is 300 km/h, yet the trip of 450 km takes 2 hours. Both numbers are right.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A cyclist rides 30 km to the next town in 1.5 hours. Part of the way is uphill and slow, part is downhill and fast."],
      question: {
        kind: "mcq",
        id: "speed-velocity.cyclist",
        question: "What does 30 km ÷ 1.5 h = 20 km/h tell you?",
        options: [
          { text: "Her average speed over the whole trip", correct: true, feedback: "Yes. She went faster and slower than 20 km/h, but on average she covered 20 km each hour." },
          { text: "Her speed at every moment of the trip", feedback: "Her speed changed on the hills. One division gives the average, not the speed at each moment." },
          { text: "Her top speed", feedback: "Downhill she went faster than 20 km/h. The calculation averages over the whole trip." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Speed** is how far something travels each second (or hour). If you go 100 m in 20 s at a steady pace, you cover 5 m every second: 5 m/s.",
        "So speed = distance ÷ time. In symbols, $v = \\dfrac{s}{t}$, with distance $s$ in metres, time $t$ in seconds, and speed $v$ in m/s.",
        "When the speed changes during a journey, the same division gives the **average** speed: total distance travelled ÷ total time taken.",
      ],
    },
    {
      type: "name-it",
      term: "Speed and average speed",
      statement:
        "Speed is the distance travelled per unit time. Average speed = total distance travelled ÷ total time taken.",
      formula: "v = \\frac{s}{t} \\qquad \\text{average speed} = \\frac{\\text{total distance travelled}}{\\text{total time taken}}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "speed-velocity.bus",
        question: "A bus travels 6 km in 10 minutes, then waits at a stop for 5 minutes, then travels 3 km in 5 minutes. What is the average speed for the whole trip?",
        options: [
          { text: "27 km/h", correct: true, feedback: "Yes. 9 km in 20 minutes (including the stop) = 9 km ÷ (1/3 h) = 27 km/h." },
          { text: "36 km/h", feedback: "That leaves out the 5-minute stop. Total time includes stops: 20 minutes, not 15." },
          { text: "0.45 km/h", feedback: "9 ÷ 20 = 0.45 is in km per **minute**. Multiply by 60 to get km/h." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Velocity** is speed in a given direction. 15 m/s is a speed; 15 m/s due east is a velocity.",
        "A car going round a roundabout at a steady 10 m/s has a constant speed but a **changing** velocity, because its direction keeps changing.",
        "Units matter. To turn km/h into m/s, divide by 3.6 (1 km/h = 1000 m ÷ 3600 s). So 72 km/h = 20 m/s.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "speed-velocity.ab",
        question: "Two cars drive at a steady 50 km/h. Car A goes north; car B goes south. Do they have the same velocity?",
        options: [
          { text: "No: same speed, different directions, so different velocities", correct: true, feedback: "Yes. Velocity includes direction, so two objects at the same speed can have different velocities." },
          { text: "Yes: both are 50 km/h", feedback: "That's the same speed. Velocity is speed in a given direction, so north and south differ." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A sprinter runs 200 m in 21.6 s. A marathon runner covers 42.2 km in 2 h 10 min. Who has the greater average speed?",
      steps: [
        "Sprinter: $v = \\dfrac{200}{21.6}$ $= 9.26$ m/s.",
        "Marathon: distance = 42 200 m; time = 2 h 10 min = 7800 s.",
        "$v = \\dfrac{42\\,200}{7800}$ $= 5.41$ m/s.",
      ],
      answer: "The sprinter: 9.26 m/s against 5.41 m/s. Convert to the same units before comparing.",
    },
    {
      type: "explain-it",
      id: "speed-velocity.teach",
      prompt: "Teach it: explain to a younger student how speed differs from velocity, and how to work out an average speed for a trip that includes a stop.",
      modelAnswer:
        "Speed is the distance travelled per unit time, for example 10 m/s. Velocity is speed in a given direction, for example 10 m/s due north, so two objects with the same speed but moving in different directions have different velocities. For a trip with a stop, average speed = total distance travelled ÷ total time taken, and the total time must include the time spent stopped.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "speed-velocity.exam-convert",
          question: "A car travels at 90 km/h. What is this speed in m/s?",
          options: [
            { text: "25 m/s", correct: true, feedback: "Yes. 90 000 m ÷ 3600 s = 25 m/s." },
            { text: "324 m/s", feedback: "That multiplies by 3.6. Going from km/h to m/s, divide by 3.6." },
            { text: "1.5 m/s", feedback: "That divides by 60 only. 1 hour is 3600 s and 1 km is 1000 m." },
            { text: "90 m/s", feedback: "The units change the number: divide by 3.6." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "speed-velocity.exam-define",
          question: "Define velocity. [1]",
          modelAnswer: "Velocity is speed in a given direction.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "speed-velocity.exam-walk",
          question:
            "A student walks 1.2 km to school in 15 minutes, then 0.6 km to a shop in 10 minutes. Calculate her average speed in m/s for the whole journey. [3]",
          modelAnswer:
            "Total distance = 1200 + 600 = 1800 m.\nTotal time = 25 min = 1500 s.\nAverage speed = 1800 ÷ 1500 = 1.2 m/s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Speed", meaning: "The distance travelled per unit time." },
        { term: "Velocity", meaning: "Speed in a given direction." },
        { term: "Average speed", meaning: "Total distance travelled divided by total time taken." },
      ],
      formulas: [
        { tex: "v = \\frac{s}{t}", note: "Speed from distance and time.", units: "m/s" },
        { tex: "\\text{average speed} = \\frac{\\text{total distance}}{\\text{total time}}", note: "Include any stops in the total time.", units: "m/s" },
      ],
      points: [
        "Speed is a scalar; velocity is a vector.",
        "Constant speed round a bend means a changing velocity.",
        "km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h.",
      ],
      mistakes: [
        "Don't leave out stopped time when finding an average speed.",
        "Don't mix units: convert km to m and minutes to s before dividing.",
        "Don't average two speeds directly unless the times are equal: use total distance ÷ total time.",
      ],
      examTips: [
        "Write the equation, substitute with units, then give the answer with its unit.",
        "\"Define velocity\" earns its mark only with \"in a given direction\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "speed-velocity.p-runner",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An athlete runs 400 m in 50 s. What is her average speed?",
      "options": [
        {
          "text": "0.125 m/s",
          "feedback": "That's time ÷ distance. Speed = distance ÷ time."
        },
        {
          "text": "20 000 m/s",
          "feedback": "That multiplies distance by time."
        },
        {
          "text": "450 m/s",
          "feedback": "Divide, don't add."
        },
        {
          "text": "8.0 m/s",
          "correct": true,
          "feedback": "Yes. 400 ÷ 50 = 8.0 m/s."
        }
      ]
    },
    {
      "id": "speed-velocity.p-def-speed",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A car's speedometer shows its speed. Define speed.",
      "modelAnswer": "Speed is the distance travelled per unit time.",
      "form": "definition"
    },
    {
      "id": "speed-velocity.p-short-roundabout",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A bus goes round a roundabout at a steady 8 m/s. Is its velocity constant? Explain your answer.",
      "modelAnswer": "No, its velocity is not constant (even though its speed is).\nVelocity is speed in a given direction, and the bus's direction keeps changing as it goes round.",
      "form": "short"
    },
    {
      "id": "speed-velocity.p-calc-cyclist",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A cyclist rides 24 km in 1.2 hours. Calculate her average speed in km/h.",
      "modelAnswer": "Average speed = total distance ÷ total time = 24 ÷ 1.2.\nSo her average speed is 20 km/h.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average speed",
            "value": 20.0,
            "unit": "km/h",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses average speed = total distance ÷ total time: 24 ÷ 1.2",
            "eq": "speed",
            "sub": "24/1.2"
          }
        ]
      }
    },
    {
      "id": "speed-velocity.p-prac-toy-car",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a student can find the average speed of a toy car rolling along a 2.0 m track, using a metre rule and a stopwatch.",
      "modelAnswer": "Use the metre rule to mark a start line and a finish line 2.0 m apart on the track.\nStart the stopwatch as the car crosses the start line and stop it as it crosses the finish line; repeat several times and find the average time.\nCalculate the average speed = 2.0 m ÷ average time.",
      "form": "practical"
    },
    {
      "id": "speed-velocity.p-prac-walk",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student wants to measure her walking speed in the school playground. State the measuring instruments she needs and how she calculates her speed.",
      "modelAnswer": "She needs a tape measure (or trundle wheel) to mark out a distance, such as 20 m, and a stopwatch to time the walk.\nHer speed is the distance walked divided by the time taken.",
      "form": "practical"
    },
    {
      "id": "speed-velocity.p-def-velocity",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define velocity. Use your definition to explain why a racing car going round a curve at a steady 50 m/s does not have a constant velocity.",
      "modelAnswer": "Velocity is speed in a given direction.\nOn the curve the car's direction keeps changing, so its velocity changes even though its speed stays at 50 m/s.",
      "form": "definition"
    },
    {
      "id": "speed-velocity.p-def-average",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define average speed. Explain why a car's average speed on a 2-hour trip through a city is usually much lower than its speedometer readings while moving.",
      "modelAnswer": "Average speed is the total distance travelled divided by the total time taken.\nThe total time includes stops and slow sections (traffic lights, junctions), so the average is lower than the speeds shown while moving.",
      "form": "definition"
    },
    {
      "id": "speed-velocity.p-calc-train",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A high-speed train travels at a steady 300 km/h for 45 minutes. Calculate (a) the distance travelled in km, (b) the train's speed in m/s.",
      "modelAnswer": "(a) Time = 45 minutes = 0.75 h, so distance = speed × time = 300 × 0.75.\nSo the distance travelled is 225 km.\n(b) Speed in m/s = 300 ÷ 3.6, which is about 83 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "(a) Distance",
            "value": 225.0,
            "unit": "km",
            "unitGiven": true
          },
          {
            "label": "(b) Speed",
            "value": 83.3333,
            "unit": "m/s",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Converts 45 minutes to 0.75 h and uses distance = speed × time",
            "sub": "300*0.75",
            "value": 0.75
          }
        ]
      }
    },
    {
      "id": "speed-velocity.p-prac-ramp",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A student investigates how the height of a ramp affects the average speed of a toy car rolling down it. Describe a suitable method, naming the variables.",
      "modelAnswer": "The independent variable is the height of the top of the ramp, and the dependent variable is the car's average speed down the ramp.\nKeep the same car, the same ramp length and surface, and always release the car from rest at the same point.\nFor each height (measured with a metre rule), time the car down the full length of the ramp three times and find the average time.\nCalculate average speed = ramp length ÷ average time, and repeat for at least five different heights.",
      "form": "practical"
    },
    {
      "id": "speed-velocity.p-st-car-trip",
      "kind": "case",
      "marks": 8,
      "level": "average",
      "passage": "A car travels 12 km along a motorway at a constant speed in 8.0 minutes. It then travels 3.0 km through a town in 6.0 minutes.",
      "parts": [
        {
          "kind": "written",
          "id": "speed-velocity.p-st-car-trip-1",
          "question": "Calculate the car's speed on the motorway in m/s.",
          "modelAnswer": "Speed = 12 000 m ÷ 480 s.\nSo the car's speed on the motorway is 25 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed on the motorway",
                "value": 25.0,
                "unit": "m/s",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses metres and seconds: 12 000 m ÷ 480 s",
                "sub": "12000/480",
                "value": 480.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-velocity.p-st-car-trip-2",
          "question": "Calculate the car's average speed through the town in m/s.",
          "modelAnswer": "Speed = 3000 m ÷ 360 s.\nSo its average speed in town is 8.3 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average speed in town",
                "value": 8.33333,
                "unit": "m/s",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses metres and seconds: 3000 m ÷ 360 s",
                "sub": "3000/360",
                "value": 360.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-velocity.p-st-car-trip-3",
          "question": "Calculate the average speed for the whole journey.",
          "modelAnswer": "Total distance = 15 000 m and total time = 840 s.\nSo the average speed for the whole journey is 15 000 ÷ 840 = 17.9 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average speed for the whole journey",
                "value": 17.8571,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Total distance ÷ total time: 15 000 m ÷ 840 s",
                "sub": "15000/840",
                "value": 840.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "speed-velocity.p-st-car-trip-4",
          "question": "Describe the shape of the distance–time graph for the motorway section and explain it.",
          "modelAnswer": "It would be a straight line sloping upwards.\nThis is because the car covers equal distances in equal times (constant speed).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "speed-velocity.p-two-halves",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car travels 30 km at 60 km/h and then another 30 km at 30 km/h. What is its average speed for the whole 60 km?",
      "options": [
        {
          "text": "40 km/h",
          "correct": true,
          "feedback": "Yes. Times: 0.5 h + 1.0 h = 1.5 h; 60 km ÷ 1.5 h = 40 km/h."
        },
        {
          "text": "50 km/h",
          "feedback": "Work out each time first: 0.5 h and 1.0 h."
        },
        {
          "text": "90 km/h",
          "feedback": "That adds the speeds."
        },
        {
          "text": "45 km/h",
          "feedback": "That averages the two speeds, but the car spends longer at the slower speed. Use total distance ÷ total time."
        }
      ]
    },
    {
      "id": "speed-velocity.p-def-satellite",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define speed and velocity. A satellite moves in a circular orbit at a constant 7.7 km/s. State, with a reason, whether its speed and its velocity are constant.",
      "modelAnswer": "Speed is the distance travelled per unit time, and velocity is speed in a given direction.\nThe satellite's speed is constant, because it covers 7.7 km every second.\nIts velocity is not constant, because its direction of motion keeps changing around the orbit.",
      "form": "definition"
    },
    {
      "id": "speed-velocity.p-calc-two-part",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A cyclist rides 6.0 km on the flat at 20 km/h, then 6.0 km uphill at 12 km/h. Calculate her average speed for the whole 12 km, in km/h and in m/s.",
      "modelAnswer": "Time on the flat = 6.0 ÷ 20 = 0.30 h, and time uphill = 6.0 ÷ 12 = 0.50 h.\nTotal time = 0.80 h for a total distance of 12 km.\nAverage speed = 12 ÷ 0.80 = 15 km/h.\nIn m/s, the average speed is 15 ÷ 3.6, which is about 4.2 m/s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average speed in km/h",
            "value": 15.0,
            "unit": "km/h",
            "unitGiven": true
          },
          {
            "label": "Average speed in m/s",
            "value": 4.16667,
            "unit": "m/s",
            "unitGiven": true,
            "ecf": "a1 / 3.6"
          }
        ],
        "method": [
          {
            "text": "Finds the time for each part: 6.0 ÷ 20 = 0.30 h (and 6.0 ÷ 12 = 0.50 h)",
            "sub": [
              "6/20",
              "6/12"
            ],
            "value": 0.3
          },
          {
            "text": "Total distance ÷ total time: 12 ÷ 0.80",
            "sub": "12/0.8",
            "value": 0.8
          }
        ]
      }
    },
    {
      "id": "speed-velocity.p-prac-evaluate",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student measures the average speed of a toy car by timing it over 1.0 m with a hand-held stopwatch. The car takes about 0.8 s. Evaluate the method and suggest improvements.",
      "modelAnswer": "The time measured is short, about 0.8 s, so the student's reaction time (about 0.2 s) causes a large percentage error.\nOne measurement over a short distance also gives no check on random errors.\nTime the car over a longer distance (for example 3.0 m) so the time is larger, and repeat several times to find an average.\nBetter still, use light gates connected to an electronic timer to remove reaction-time errors.",
      "form": "practical"
    },
    {
      "id": "speed-velocity.p-m-150",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A cyclist travels 150 m in 30 s. What is her average speed?",
      "options": [
        {
          "text": "4500 m/s",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "0.20 m/s",
          "feedback": "That's time ÷ distance."
        },
        {
          "text": "5.0 m/s",
          "correct": true,
          "feedback": "Yes. 150 ÷ 30."
        },
        {
          "text": "120 m/s",
          "feedback": "Divide, don't subtract."
        }
      ]
    },
    {
      "id": "speed-velocity.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a unit of speed?",
      "options": [
        {
          "text": "m/s",
          "correct": true,
          "feedback": "Yes: distance per unit time."
        },
        {
          "text": "N",
          "feedback": "That's force."
        },
        {
          "text": "m s",
          "feedback": "Speed is distance divided by time."
        },
        {
          "text": "m/s²",
          "feedback": "That's acceleration."
        }
      ]
    },
    {
      "id": "speed-velocity.p-m-36",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A car travels at 36 km/h. What is this in m/s?",
      "options": [
        {
          "text": "0.6 m/s",
          "feedback": "That divides by 60 only."
        },
        {
          "text": "10 m/s",
          "correct": true,
          "feedback": "Yes. 36 ÷ 3.6 = 10 m/s."
        },
        {
          "text": "130 m/s",
          "feedback": "That multiplies by 3.6."
        },
        {
          "text": "36 m/s",
          "feedback": "Changing units changes the number."
        }
      ]
    },
    {
      "id": "speed-velocity.p-m-stop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A bus travels 3.0 km in 10 min, stops for 5 min, then travels 3.0 km in 5 min. What is its average speed?",
      "options": [
        {
          "text": "24 km/h",
          "feedback": "That leaves out the 5-minute stop."
        },
        {
          "text": "0.3 km/h",
          "feedback": "6.0 ÷ 20 is km per minute; convert to km per hour."
        },
        {
          "text": "18 km/h",
          "correct": true,
          "feedback": "Yes. 6.0 km in 20 min = 6.0 ÷ (1/3 h) = 18 km/h."
        },
        {
          "text": "27 km/h",
          "feedback": "That averages the two moving speeds (18 and 36 km/h); use total distance ÷ total time."
        }
      ]
    },
    {
      "id": "speed-velocity.p-m-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How long does a runner moving at 5.0 m/s take to cover 1.5 km?",
      "options": [
        {
          "text": "300 s",
          "correct": true,
          "feedback": "Yes. t = d ÷ v = 1500 ÷ 5.0."
        },
        {
          "text": "7500 s",
          "feedback": "t = d ÷ v, not d × v."
        },
        {
          "text": "0.3 s",
          "feedback": "Convert 1.5 km to 1500 m first."
        },
        {
          "text": "3.3 s",
          "feedback": "That's v ÷ d."
        }
      ]
    },
    {
      "id": "speed-velocity.p-m-two-legs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A coach travels 120 km at 80 km/h and then 60 km at 40 km/h. What is its average speed for the whole journey?",
      "options": [
        {
          "text": "50 km/h",
          "feedback": "Work out each time first: 1.5 h and 1.5 h."
        },
        {
          "text": "67 km/h",
          "feedback": "That weights the speeds by distance; use total distance ÷ total time."
        },
        {
          "text": "60 km/h",
          "correct": true,
          "feedback": "Yes. Times 1.5 h + 1.5 h = 3.0 h; 180 km ÷ 3.0 h."
        },
        {
          "text": "120 km/h",
          "feedback": "That adds the speeds."
        }
      ]
    },
    {
      "id": "speed-velocity.p-x-light-gate",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A card 5.0 cm long on a trolley passes through a light gate. The timer shows that the card blocked the beam for 0.040 s. Calculate the speed of the trolley.",
      "answer": 1.25,
      "tolerance": 0.03,
      "explanation": "Speed = length of card ÷ time = 0.050 m ÷ 0.040 s = 1.25 m/s (1.3 m/s to 2 significant figures). Convert 5.0 cm to 0.050 m first.",
      "form": "practical",
      "unit": "m/s",
      "units": [
        "m s⁻¹",
        "ms-1"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "speed-velocity.p-x-variable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student investigates how the height of a ramp affects the time a toy car takes to roll down it. Which is the independent variable?",
      "options": [
        {
          "text": "The time taken",
          "feedback": "That's what she measures: the dependent variable."
        },
        {
          "text": "The mass of the car",
          "feedback": "That should be kept the same: a control variable."
        },
        {
          "text": "The length of the ramp",
          "feedback": "That should be kept the same: a control variable."
        },
        {
          "text": "The height of the ramp",
          "correct": true,
          "feedback": "Yes. It's the quantity she chooses to change."
        }
      ],
      "form": "practical"
    },
    {
      "id": "speed-velocity.p-x-average-speed",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A toy car rolls 2.00 m along a track. Three timings are 4.27 s, 4.31 s and 4.20 s. Calculate the average speed of the car.",
      "answer": 0.469,
      "tolerance": 0.005,
      "explanation": "Average time = (4.27 + 4.31 + 4.20) ÷ 3 = 4.26 s. Average speed = 2.00 ÷ 4.26 = 0.469 m/s (0.47 m/s to 2 significant figures).",
      "form": "practical",
      "unit": "m/s",
      "units": [
        "m s⁻¹",
        "ms-1"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "speed-velocity.p-x-anomaly",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A student times a ball rolling down a ramp four times: 2.31 s, 2.28 s, 2.95 s and 2.30 s. Ignoring any anomalous result, calculate the average time.",
      "answer": 2.3,
      "tolerance": 0.005,
      "explanation": "2.95 s is anomalous: it is far from the other three. Average of the rest = (2.31 + 2.28 + 2.30) ÷ 3 = 2.30 s, given to 2 decimal places like the readings.",
      "form": "practical",
      "unit": "s",
      "decimals": 2
    },
  ],
  // practice-bank:end
};
