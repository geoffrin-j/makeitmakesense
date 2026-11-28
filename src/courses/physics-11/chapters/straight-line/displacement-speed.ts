import type { Topic } from "../../schema";
import { ar } from "../shared";

export const displacementSpeed: Topic = {
  id: "displacement-speed",
  title: "Distance, displacement and average speed",
  summary: "Walk to a closed market and back home. Your average velocity was zero, but your legs disagree.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "You walk 2.5 km down a straight road to the market. It's shut, so you walk straight back home.",
      ],
      question: {
        kind: "mcq",
        id: "displacement-speed.market",
        question: "How far are you from where you started?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. You're back where you began. You walked 5 km, but your change in position is zero." },
          { text: "5 km", feedback: "That's how far you walked (the path length). The question is how far you are from the start." },
          { text: "2.5 km", feedback: "That's how far you were at the market. You came back, so the gap is now zero." },
        ],
      },
      after: [
        "Physics keeps these two ideas apart. **Path length** is the total ground covered: 5 km. **Displacement** is the change in position, final minus initial, with a direction: zero here.",
      ],
    },
    {
      type: "chat",
      messages: [
        "On a straight line, pick an origin and a positive direction. Position $x$ is then positive on one side, negative on the other. Displacement is $\\Delta x = x_2 - x_1$. We also treat moving things as **point objects**. That's fine when the object is small compared with how far it moves, like a train between two cities.",
      ],
    },
    {
      type: "name-it",
      term: "Average velocity and average speed",
      statement:
        "**Average velocity** = displacement ÷ time interval (it has a sign, or direction). **Average speed** = total path length ÷ time interval (always positive). Average speed is always greater than or equal to the magnitude of average velocity.",
      formula: "\\bar v = \\dfrac{\\Delta x}{\\Delta t}, \\qquad \\text{average speed} = \\dfrac{\\text{path length}}{\\Delta t}",
    },
    {
      type: "predict",
      messages: ["Back to the market trip. You walk there at 5 km/h (30 min) and, annoyed, walk back faster at 7.5 km/h (20 min)."],
      question: {
        kind: "mcq",
        id: "displacement-speed.average-speed",
        question: "Over the whole 50 minutes, what is your average speed?",
        options: [
          { text: "6 km/h", correct: true, feedback: "Yes. 5 km in 50 min = 5 ÷ (5/6) = 6 km/h. Your average velocity is zero, since you ended where you started." },
          { text: "6.25 km/h", feedback: "That's the average of 5 and 7.5. You spent more time at the slower speed, so divide total distance by total time." },
          { text: "0 km/h", feedback: "That's the average velocity. Average speed uses the path length, 5 km." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Average speed was 6 km/h; the magnitude of average velocity was 0."],
      question: {
        kind: "mcq",
        id: "displacement-speed.equal",
        question: "When are they equal?",
        options: [
          {
            text: "When the object moves in one direction along a straight line without turning back",
            correct: true,
            feedback: "Yes. Then path length = magnitude of displacement, so the two averages match.",
          },
          { text: "Never", feedback: "They match whenever the path never turns back: path length then equals the size of the displacement." },
          { text: "When the speed is constant", feedback: "Constant speed doesn't help if you turn round. It's the turning back (or curving) that makes path length bigger." },
        ],
      },
    },
    {
      type: "worked",
      problem: "You cycle 6 km to school at 12 km/h and come back the same way at 18 km/h. What is your average speed for the round trip?",
      steps: [
        "It's tempting to average 12 and 18 and say 15 km/h. But you spend longer at the slower speed, so that's wrong.",
        "Time there: $6/12 = 0.5$ h. Time back: $6/18 = \\frac13$ h. Total time $= \\frac56$ h.",
        "Average speed $=$ total path length ÷ total time $= 12 \\div \\frac56$.",
      ],
      answer: "14.4 km/h, not 15 km/h. (Average velocity is zero: you ended where you started.)",
    },
    {
      type: "explain-it",
      id: "displacement-speed.explain-difference",
      prompt: "Explain the difference between path length and magnitude of displacement, with an example. When are they equal?",
      modelAnswer:
        "Path length is the total distance actually travelled along the path. Displacement is the straight-line change in position from start to finish, with a direction. If you walk 2.5 km to a market and back, the path length is 5 km but the displacement is zero. Path length is always greater than or equal to the magnitude of displacement; they are equal only when the object moves along a straight line in one direction without turning back.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "displacement-speed.exam-point",
          question: "Can a railway carriage moving between two stations be treated as a point object? Why?",
          modelAnswer: "Yes. Its length is very small compared with the distance between the stations.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "displacement-speed.exam-ar-round-trip",
          question:
            "**Assertion (A):** For a round trip back to the start, average velocity is zero but average speed is not.\n**Reason (R):** Average velocity uses displacement, while average speed uses the total path length.",
          options: ar(0, [
            "Correct. Zero displacement, non-zero path length.",
            "R is exactly why A is true.",
            "R is true: those are the definitions.",
            "A is true: you did move, so your average speed isn't zero.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "displacement-speed.exam-40-min",
          question:
            "In the market trip (out 2.5 km at 5 km/h, back at 7.5 km/h), find the magnitude of average velocity and the average speed over the first 40 minutes.",
          modelAnswer:
            "First 30 min: 2.5 km out. Next 10 min back at 7.5 km/h: 1.25 km.\nDisplacement = 2.5 − 1.25 = 1.25 km; path length = 3.75 km; time = 2/3 h.\nAverage velocity = 1.25 ÷ (2/3) = 1.875 km/h. Average speed = 3.75 ÷ (2/3) = 5.625 km/h.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "displacement-speed.exam-half-half",
          question: "A car covers the first half of a distance at 40 km/h and the second half at 60 km/h. Its average speed is:",
          options: [
            { text: "48 km/h", correct: true, feedback: "Yes. Take 120 km: 60 km takes 1.5 h, the next 60 km takes 1 h. 120 ÷ 2.5 = 48 km/h." },
            { text: "50 km/h", feedback: "That's the simple average, which only works for equal times, not equal distances." },
            { text: "52 km/h", feedback: "Try a real distance, like 120 km, and divide by the total time." },
            { text: "100 km/h", feedback: "Speeds don't add. Divide total distance by total time." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Displacement", meaning: "Change in position: final minus initial position; a vector, can be zero or negative." },
        { term: "Average speed", meaning: "Total path length divided by total time." },
        { term: "Average velocity", meaning: "Displacement divided by time interval." },
      ],
      formulas: [
        { tex: "\\bar v = \\frac{\\Delta x}{\\Delta t},\\quad \\text{avg speed} = \\frac{\\text{path length}}{\\Delta t}", note: "Average velocity and average speed.", units: "m s⁻¹, $[LT^{-1}]$" },
      ],
      points: [
        "Path length ≥ |displacement|; equal only for motion in one direction without turning back.",
        "Average speed ≥ |average velocity|.",
        "On an x–t graph, average velocity is the slope of the chord between two points.",
        "A round trip has zero displacement and zero average velocity, but non-zero average speed.",
      ],
      mistakes: [
        "Don't call distance and displacement the same: displacement can be zero or negative.",
        "Don't forget the direction when stating velocity.",
      ],
      examTips: [
        "For 'equal distances at two speeds', average speed is the harmonic mean $2v_1v_2/(v_1+v_2)$, not the simple average.",
        "State direction with any velocity.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "displacement-speed.p-lap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A runner completes exactly one lap of a 400 m circular track. What is the runner's displacement?",
      "options": [
        {
          "text": "400 m",
          "feedback": "400 m is the distance covered. Displacement depends only on the start and end points."
        },
        {
          "text": "127 m",
          "feedback": "That is roughly the diameter, the displacement after half a lap, not a full one."
        },
        {
          "text": "Zero",
          "correct": true,
          "feedback": "The runner ends where they started, so the displacement is zero."
        },
        {
          "text": "200 m",
          "feedback": "Half the lap would put the runner opposite the start; a full lap brings them back."
        }
      ]
    },
    {
      "id": "displacement-speed.p-half-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car covers the first half of a journey at 40 km h⁻¹ and the second half at 60 km h⁻¹. Its average speed is",
      "options": [
        {
          "text": "45 km h⁻¹",
          "feedback": "Work out the time for each half and divide the total distance by the total time."
        },
        {
          "text": "48 km h⁻¹",
          "correct": true,
          "feedback": "$2v_1v_2/(v_1 + v_2) = 4800/100$: more time is spent at the lower speed."
        },
        {
          "text": "52 km h⁻¹",
          "feedback": "The average must be nearer the slower speed, since more time is spent there."
        },
        {
          "text": "50 km h⁻¹",
          "feedback": "That is the simple average of the speeds, but the car spends longer at 40 km h⁻¹."
        }
      ]
    },
    {
      "id": "displacement-speed.p-dist-disp",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two differences between distance and displacement.",
      "modelAnswer": "Distance is the total length of the path travelled and is a scalar; displacement is the shortest straight-line change in position and is a vector.\nDistance is never negative and never less than the size of the displacement; displacement can be zero or negative."
    },
    {
      "id": "displacement-speed.p-ar-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The distance travelled is never less than the magnitude of the displacement.\n**Reason (R):** Displacement is the shortest path between the starting and finishing points.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. No path can be shorter than the straight line, so distance ≥ |displacement|."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason A holds."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "displacement-speed.p-ar-avg-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Average speed is always equal to the magnitude of average velocity.\n**Reason (R):** Distance travelled and displacement are always equal in magnitude.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: for a round trip, average velocity is zero but average speed isn't."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both fail whenever the path isn't a straight line in one direction."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "displacement-speed.p-case-walk",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Riya walks 300 m due east to a shop, then turns back and walks 100 m due west to her friend's house. The whole walk takes 10 minutes.",
      "parts": [
        {
          "kind": "mcq",
          "id": "displacement-speed.p-case-walk-1",
          "question": "The distance she travels is",
          "options": [
            {
              "text": "200 m",
              "feedback": "That is the displacement."
            },
            {
              "text": "100 m",
              "feedback": "Count both parts of the walk."
            },
            {
              "text": "300 m",
              "feedback": "Add the walk back too."
            },
            {
              "text": "400 m",
              "correct": true,
              "feedback": "300 + 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-speed.p-case-walk-2",
          "question": "Her displacement is",
          "options": [
            {
              "text": "400 m east",
              "feedback": "That is the distance."
            },
            {
              "text": "zero",
              "feedback": "She did not return to the start."
            },
            {
              "text": "200 m east",
              "correct": true,
              "feedback": "She ends 200 m east of the start."
            },
            {
              "text": "200 m west",
              "feedback": "She ends east of where she started."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-speed.p-case-walk-3",
          "question": "Her average speed is about",
          "options": [
            {
              "text": "40 m s⁻¹",
              "feedback": "Convert 10 minutes to 600 seconds."
            },
            {
              "text": "0.33 m s⁻¹",
              "feedback": "Use distance, not displacement, for speed."
            },
            {
              "text": "0.67 m s⁻¹",
              "correct": true,
              "feedback": "400 m ÷ 600 s."
            },
            {
              "text": "1.5 m s⁻¹",
              "feedback": "400 ÷ 600 is less than 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "displacement-speed.p-case-walk-4",
          "question": "Her average velocity is about",
          "options": [
            {
              "text": "zero",
              "feedback": "Her displacement isn't zero."
            },
            {
              "text": "0.67 m s⁻¹ east",
              "feedback": "Average velocity uses displacement."
            },
            {
              "text": "0.33 m s⁻¹ east",
              "correct": true,
              "feedback": "200 m ÷ 600 s, in the direction of the displacement."
            },
            {
              "text": "0.33 m s⁻¹ west",
              "feedback": "The displacement is eastwards."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
