import type { Topic } from "../../schema";
import { ar } from "../shared";

export const friction: Topic = {
  id: "friction",
  title: "Friction",
  summary: "A heavy almirah won't budge, then suddenly slides, and then it's easier to keep it moving. Friction has two personalities.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You push a heavy almirah gently. It doesn't move. You push a bit harder. Still nothing."],
      question: {
        kind: "mcq",
        id: "friction.almirah",
        question: "While it isn't moving, how big is the friction force on it?",
        options: [
          {
            text: "Exactly equal to your push",
            correct: true,
            feedback: "Yes. It isn't accelerating, so the net force is zero. Static friction grows to match your push, up to a limit.",
          },
          { text: "Its maximum value all the time", feedback: "If friction were always at its maximum, a gentle push would make the almirah slide backwards towards you!" },
          { text: "Zero, since nothing moves", feedback: "Then your push would accelerate it. Something must balance your push: static friction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Static friction is a matching force: it pushes back exactly as hard as you push, no more, up to a limit.",
        "Beat that limit and the almirah starts to slide, and friction drops a little. That's why it's easier to keep it moving than to get it started.",
      ],
    },
    {
      type: "visual",
      visual: "friction-graph",
      caption: "Increase the applied force. Static friction matches it up to μₛN; then the block slides and friction drops to μₖN.",
    },
    {
      type: "name-it",
      term: "Laws of friction",
      statement:
        "**Static friction** opposes impending motion and adjusts itself: $f_s \\le \\mu_s N$. **Kinetic friction** opposes relative sliding: $f_k = \\mu_k N$, with $\\mu_k < \\mu_s$. Both depend on the surfaces and the normal force $N$, but (approximately) not on the area of contact.",
      formula: "f_s \\le \\mu_s N, \\qquad f_k = \\mu_k N",
    },
    {
      type: "derivation",
      title: "Angle of repose: $\\mu_s = \\tan\\theta$",
      steps: [
        "Put a block on a board and tilt it until the block is just about to slide. Call that angle $\\theta$.",
        "Forces: weight $mg$, normal force $N$, and static friction up the slope, now at its maximum $\\mu_s N$.",
        "Along the slope: $mg\\sin\\theta = \\mu_s N$. Perpendicular to it: $N = mg\\cos\\theta$.",
        "Divide the first by the second: $\\tan\\theta = \\mu_s$. This angle is the angle of repose.",
      ],
      result: "\\mu_s = \\tan\\theta",
    },
    {
      type: "trap",
      messages: ["A box sits on the floor of a train that is speeding up. The box doesn't slide."],
      question: {
        kind: "mcq",
        id: "friction.train-box",
        question: "Which way does friction act on the box?",
        options: [
          {
            text: "Forward, in the direction the train is accelerating",
            correct: true,
            feedback: "Yes. Friction opposes relative motion. Without it the floor would slide forward under the box; friction drags the box forward with the train.",
          },
          { text: "Backward, opposite to its motion", feedback: "Friction opposes **relative** motion between surfaces, not motion itself. Here it's the force that accelerates the box." },
        ],
      },
      after: ["With $\\mu_s = 0.15$, the box stays put only if $a \\le \\mu_s g = 1.5$ m s⁻²."],
    },
    {
      type: "predict",
      messages: ["A block on a plank starts to slide when the plank is tilted to 15°."],
      question: {
        kind: "mcq",
        id: "friction.angle",
        question: "What is the coefficient of static friction?",
        options: [
          { text: "$\\tan 15° \\approx 0.27$", correct: true, feedback: "Yes. Just before sliding, $mg\\sin\\theta = \\mu_s mg\\cos\\theta$, so $\\mu_s = \\tan\\theta$." },
          { text: "$\\sin 15° \\approx 0.26$", feedback: "Close in number, but the friction limit uses $N = mg\\cos\\theta$: $\\mu_s = \\tan\\theta$." },
          { text: "$\\cos 15° \\approx 0.97$", feedback: "Balance $mg\\sin\\theta$ against $\\mu_s mg\\cos\\theta$." },
        ],
      },
      after: [
        "**Rolling friction** is much smaller than sliding friction, which is why wheels and ball bearings matter so much. Lubricants also reduce friction.",
      ],
    },
    {
      type: "worked",
      problem: "A 20 kg box rests on a floor with $\\mu_s = 0.5$ and $\\mu_k = 0.4$. ($g = 10$ m s⁻²) Find the friction if you push with 60 N, the push needed to start it, and the push to keep it sliding steadily.",
      steps: [
        "Normal force on a level floor: $N = mg = 200$ N.",
        "Limit of static friction: $\\mu_s N = 0.5 \\times 200 = 100$ N. A 60 N push is below this, so the box stays put and friction is **60 N**, not 100 N.",
        "To start it you must push just over 100 N.",
        "Once it slides, friction is $\\mu_k N = 0.4 \\times 200 = 80$ N. A steady 80 N push keeps it moving at constant speed.",
      ],
      answer: "60 N; just over 100 N; 80 N.",
    },
    {
      type: "explain-it",
      id: "friction.explain-useful",
      prompt: "Friction is often called a nuisance. Give two ways it is essential and two ways we reduce it.",
      modelAnswer:
        "Essential: we can walk only because friction lets us push back on the ground; vehicles need friction between tyres and road to start, turn and brake; it also holds nails and knots in place. Reducing it: lubricants (oil, grease) between moving parts; ball bearings, which replace sliding friction with much smaller rolling friction; and streamlined shapes to cut air resistance.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "friction.exam-greater",
          question: "Which is greater, the limiting static friction or kinetic friction?",
          modelAnswer: "Limiting (maximum) static friction: $\\mu_s > \\mu_k$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "friction.exam-ar-adjust",
          question:
            "**Assertion (A):** Static friction is a self-adjusting force.\n**Reason (R):** Static friction is always equal to $\\mu_s N$.",
          options: ar(2, [
            "R is false: $\\mu_s N$ is only the maximum value.",
            "R is false.",
            "Correct. Static friction equals the applied force, up to the limit $\\mu_s N$.",
            "A is true: it matches the applied force until the limit.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "friction.exam-train",
          question: "A box lies on the floor of a train. $\\mu_s = 0.15$. What is the maximum acceleration of the train for which the box stays at rest relative to it? ($g = 10$ m s⁻²)",
          modelAnswer: "The box is accelerated only by static friction: $ma = f_s \\le \\mu_s mg$. So $a_{max} = \\mu_s g = 0.15 \\times 10 = 1.5$ m s⁻².",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "friction.exam-slide",
          question: "A 5 kg block on a floor ($\\mu_s = 0.4$, $\\mu_k = 0.3$, $g = 10$ m s⁻²) is pushed with 15 N. What is the friction force?",
          options: [
            { text: "15 N", correct: true, feedback: "Yes. The limit is $0.4 \\times 50 = 20$ N. 15 N is less, so the block stays at rest and static friction equals 15 N." },
            { text: "20 N", feedback: "That's the maximum. Static friction only rises as much as needed: 15 N here." },
            { text: "15 N, and the block slides", feedback: "15 N is below the 20 N limit, so it doesn't slide." },
            { text: "5 N", feedback: "There's no net force: friction balances the push exactly." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Static friction", meaning: "Opposes impending motion; adjusts up to a maximum $\\mu_s N$." },
        { term: "Kinetic friction", meaning: "Opposes relative sliding; $f_k = \\mu_k N$, roughly constant." },
      ],
      formulas: [
        { tex: "f_s \\le \\mu_s N,\\quad f_k = \\mu_k N", note: "Laws of friction.", units: "$\\mu$ has no unit" },
        { tex: "\\tan\\theta = \\mu_s", note: "Angle of repose: block just begins to slide.", units: "$\\theta$: angle of repose" },
      ],
      points: [
        "$\\mu_k < \\mu_s$: it's harder to start sliding than to keep sliding.",
        "Friction doesn't depend (approximately) on contact area.",
        "Rolling friction is much smaller than sliding friction (wheels, ball bearings).",
        "Friction can cause motion: it pushes a walking person or a car forward.",
      ],
      mistakes: [
        "Don't always set static friction to $\\mu_s N$; it's only the maximum.",
        "Don't use $N = mg$ on an incline or when a force is pulled at an angle.",
        "Don't say friction depends on contact area.",
      ],
      examTips: [
        "Static friction equals the applied force until it reaches $\\mu_s N$, not always $\\mu_s N$.",
        "On a slope, $N = mg\\cos\\theta$, not $mg$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "friction.p-direction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Kinetic friction on a block sliding across a floor acts",
      "options": [
        {
          "text": "perpendicular to the surface",
          "feedback": "That is the normal force."
        },
        {
          "text": "opposite to its motion relative to the surface",
          "correct": true,
          "feedback": "Friction opposes relative motion."
        },
        {
          "text": "in the direction of its motion",
          "feedback": "Kinetic friction always resists the sliding."
        },
        {
          "text": "vertically downwards",
          "feedback": "That is the weight."
        }
      ]
    },
    {
      "id": "friction.p-largest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For the same two surfaces, which is usually the largest?",
      "options": [
        {
          "text": "Rolling friction",
          "feedback": "Rolling friction is the smallest of the three."
        },
        {
          "text": "Limiting static friction",
          "correct": true,
          "feedback": "It takes more force to start sliding than to keep sliding."
        },
        {
          "text": "Kinetic friction",
          "feedback": "Kinetic friction is slightly less than limiting static friction."
        },
        {
          "text": "They are all equal",
          "feedback": "They differ: rolling < kinetic < limiting static."
        }
      ]
    },
    {
      "id": "friction.p-repose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The coefficient of static friction $\\mu_s$ and the angle of repose $\\theta$ are related by",
      "options": [
        {
          "text": "$\\mu_s = \\cos\\theta$",
          "feedback": "Check: $\\mu_s = \\sin\\theta/\\cos\\theta$."
        },
        {
          "text": "$\\mu_s = \\cot\\theta$",
          "feedback": "It is tan, not cot."
        },
        {
          "text": "$\\mu_s = \\tan\\theta$",
          "correct": true,
          "feedback": "At the angle of repose, $mg\\sin\\theta = \\mu_s mg\\cos\\theta$."
        },
        {
          "text": "$\\mu_s = \\sin\\theta$",
          "feedback": "Divide the two components: you get tan."
        }
      ]
    },
    {
      "id": "friction.p-reduce",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two methods of reducing friction, saying how each one works.",
      "modelAnswer": "Lubricants such as oil or grease fill the gaps between surfaces and stop them rubbing directly.\nBall bearings replace sliding friction with rolling friction, which is much smaller."
    },
    {
      "id": "friction.p-block-pull",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 5 kg block rests on a floor with $\\mu_k = 0.3$. What horizontal force keeps it sliding at constant speed? What is its acceleration if a 25 N force is applied instead? Take $g = 10$ m s⁻².",
      "modelAnswer": "Kinetic friction is $\\mu_k mg = 0.3 \\times 5 \\times 10 = 15$ N, so a 15 N force keeps it moving at constant speed.\nWith 25 N, the net force is $25 - 15 = 10$ N, so the acceleration is $10/5 = 2$ m s⁻²."
    },
    {
      "id": "friction.p-incline-slide",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A block slides down a rough incline of 30° with $\\mu_k = 0.2$. Find its acceleration. Take $g = 10$ m s⁻².",
      "modelAnswer": "Along the slope, the component of the weight pulling the block down is $mg\\sin 30^\\circ$, and kinetic friction $\\mu_k mg\\cos 30^\\circ$ acts up the slope.\nSo the acceleration down the incline is $a = g(\\sin 30^\\circ - \\mu_k\\cos 30^\\circ) = 10(0.5 - 0.173) \\approx 3.27$ m s⁻².",
      "figure": {
        "alt": "A block on a rough incline of 30°, sliding down the slope.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    20,
                    150
                  ],
                  [
                    200,
                    150
                  ],
                  [
                    200,
                    46.07695154586739
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    110.0,
                    98.0
                  ],
                  [
                    136.0,
                    83.0
                  ],
                  [
                    121.0,
                    57.1
                  ],
                  [
                    95.0,
                    72.1
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "m",
                "at": [
                  96.5,
                  49.6
                ],
                "anchor": "end"
              },
              {
                "text": "30°",
                "at": [
                  54,
                  144
                ]
              },
              {
                "line": [
                  115.5,
                  77.5,
                  79.1,
                  98.5
                ],
                "arrow": true
              },
              {
                "text": "motion",
                "at": [
                  73.1,
                  94.5
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "friction.p-three-kinds",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between static friction, limiting friction and kinetic friction.",
      "modelAnswer": "Static friction acts when there is no sliding; it adjusts itself to match the applied force.\nLimiting friction is the maximum value of static friction, just before sliding starts, equal to $\\mu_s N$.\nKinetic friction acts while sliding happens; it is nearly constant, equal to $\\mu_k N$, and a little less than limiting friction."
    },
    {
      "id": "friction.p-push-up-incline",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What force, parallel to the slope, is needed to push a 10 kg block up a 30° incline at constant speed if $\\mu_k = 0.25$? Take $g = 10$ m s⁻².",
      "modelAnswer": "Moving up, the block must overcome the component of its weight down the slope, $mg\\sin 30^\\circ = 50$ N.\nFriction also acts down the slope: $\\mu_k mg\\cos 30^\\circ = 0.25 \\times 100 \\times 0.866 \\approx 21.7$ N.\nAt constant speed the push must balance both, so $F \\approx 50 + 21.7 = 71.7$ N.",
      "figure": {
        "alt": "A 10 kg block on a rough 30° incline, pushed up the slope by a force F parallel to the slope.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    20,
                    150
                  ],
                  [
                    200,
                    150
                  ],
                  [
                    200,
                    46.07695154586739
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    110.0,
                    98.0
                  ],
                  [
                    136.0,
                    83.0
                  ],
                  [
                    121.0,
                    57.1
                  ],
                  [
                    95.0,
                    72.1
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "10 kg",
                "at": [
                  96.5,
                  49.6
                ],
                "anchor": "end"
              },
              {
                "text": "30°",
                "at": [
                  54,
                  144
                ]
              },
              {
                "line": [
                  115.5,
                  77.5,
                  151.9,
                  56.5
                ],
                "arrow": true
              },
              {
                "text": "F",
                "at": [
                  157.9,
                  52.5
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "friction.p-block-on-block",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 2 kg block rests on top of a 4 kg block on a smooth floor. The coefficient of static friction between the blocks is 0.5. What is the largest horizontal force on the lower block for which the two move together? Take $g = 10$ m s⁻².",
      "modelAnswer": "The top block is accelerated only by friction from the lower block, which is at most $\\mu_s mg = 0.5 \\times 2 \\times 10 = 10$ N.\nSo the largest common acceleration is $10/2 = 5$ m s⁻².\nFor both blocks together, $F = (2 + 4) \\times 5 = 30$ N is the largest force before the top block slips.",
      "figure": {
        "alt": "A 2 kg block sits on top of a 4 kg block resting on a smooth floor; a horizontal force F pulls the lower block to the right.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 120,
            "items": [
              {
                "line": [
                  5,
                  100,
                  215,
                  100
                ]
              },
              {
                "poly": [
                  [
                    60,
                    60
                  ],
                  [
                    160,
                    60
                  ],
                  [
                    160,
                    100
                  ],
                  [
                    60,
                    100
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "4 kg",
                "at": [
                  96,
                  86
                ]
              },
              {
                "poly": [
                  [
                    85,
                    30
                  ],
                  [
                    135,
                    30
                  ],
                  [
                    135,
                    60
                  ],
                  [
                    85,
                    60
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  97,
                  50
                ]
              },
              {
                "line": [
                  162,
                  80,
                  205,
                  80
                ],
                "arrow": true
              },
              {
                "text": "F",
                "at": [
                  196,
                  72
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "friction.p-laws-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is friction, and why does it arise? (b) State the laws of limiting friction. (c) Define the coefficient of static friction. (d) Why is rolling easier than sliding?",
      "modelAnswer": "(a) Friction is the force that opposes relative motion between surfaces in contact; it arises from interlocking and attraction between the surface irregularities.\n(b) Limiting friction acts along the surface, opposite to the motion that would start.\nIt is proportional to the normal reaction between the surfaces.\nIt depends on the nature of the surfaces but not on the area of contact.\n(c) The coefficient of static friction is the ratio of limiting friction to the normal reaction, $\\mu_s = f_{max}/N$.\n(d) In rolling, the surfaces do not slide over each other, so far less force is needed to overcome the small rolling friction."
    },
    {
      "id": "friction.p-measure-mu",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A block on a plank just begins to slide when the plank is tilted to 30°. (a) Find $\\mu_s$. (b) The plank is tilted to 37° ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$) and $\\mu_k = 0.5$. Find the block's acceleration. (c) How long does it take to slide 4 m from rest, and how fast is it moving then? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At the angle of repose, the weight's component down the slope just equals limiting friction, so $\\mu_s = \\tan 30^\\circ \\approx 0.577$.\n(b) At 37°, the acceleration is $a = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ)$.\nSubstituting the values gives $a = 10(0.6 - 0.4) = 2$ m s⁻² down the plank.\n(c) From $s = \\tfrac12 at^2$, the time to slide 4 m is $t = \\sqrt{2 \\times 4/2} = 2$ s.\nIts speed then is $v = at = 2 \\times 2 = 4$ m s⁻¹."
    },
    {
      "id": "friction.p-best-angle",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 10 kg block on a floor with $\\mu = 0.5$ is pulled by a force $F$ at angle $\\theta$ above the horizontal. (a) Find the force needed to just move it. (b) Show that $F$ is least when $\\tan\\theta = \\mu$, and find this least force. (c) Compare it with a horizontal pull. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The upward component of the pull lifts part of the weight, so the normal force is reduced to $N = mg - F\\sin\\theta$.\nThe block just moves when the forward component equals limiting friction: $F\\cos\\theta = \\mu(mg - F\\sin\\theta)$, so $F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$.\n(b) The force is least when the denominator $\\cos\\theta + \\mu\\sin\\theta$ is greatest, which happens when $\\tan\\theta = \\mu$, here at about $26.6^\\circ$.\nAt that angle the least force needed is $F_{min} = \\mu mg/\\sqrt{1 + \\mu^2} = 50/1.118 \\approx 44.7$ N.\n(c) A horizontal pull needs $\\mu mg = 50$ N, so pulling at the best angle saves about 5 N."
    },
    {
      "id": "friction.p-ar-oppose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Friction opposes relative motion between surfaces in contact.\n**Reason (R):** Friction arises from the interlocking and attraction of surface irregularities.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R explains where friction comes from, not its direction."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "friction.p-ar-rolling",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Rolling friction is much smaller than sliding friction.\n**Reason (R):** Rolling friction does not depend on the normal force.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: rolling friction also grows with the normal force."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "friction.p-ar-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Friction can act in the direction of a body's motion.\n**Reason (R):** Static friction on a car's driving wheels pushes the car forward.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The car is an example of exactly this."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "friction.p-case-friction-block",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 10 kg box rests on a level floor. The coefficient of static friction is 0.4 and of kinetic friction 0.3. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "friction.p-case-friction-block-1",
          "question": "The normal force on the box is",
          "options": [
            {
              "text": "40 N",
              "feedback": "That's the limiting friction."
            },
            {
              "text": "10 N",
              "feedback": "Multiply by $g$."
            },
            {
              "text": "1000 N",
              "feedback": "$10 \\times 10 = 100$."
            },
            {
              "text": "100 N",
              "correct": true,
              "feedback": "$mg$ on a level floor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-friction-block-2",
          "question": "The limiting (maximum static) friction is",
          "options": [
            {
              "text": "40 N",
              "correct": true,
              "feedback": "0.4 × 100."
            },
            {
              "text": "4 N",
              "feedback": "Use the normal force, 100 N."
            },
            {
              "text": "30 N",
              "feedback": "That's kinetic friction."
            },
            {
              "text": "100 N",
              "feedback": "Multiply by $\\mu_s$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-friction-block-3",
          "question": "A horizontal push of 30 N is applied. The friction force is",
          "options": [
            {
              "text": "zero",
              "feedback": "Friction opposes the push."
            },
            {
              "text": "30 N, and the box stays at rest",
              "correct": true,
              "feedback": "Static friction matches the push up to 40 N."
            },
            {
              "text": "40 N",
              "feedback": "Static friction only grows as much as needed."
            },
            {
              "text": "30 N, and the box slides",
              "feedback": "30 N is less than the 40 N limit."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-friction-block-4",
          "question": "Once the box is sliding, the friction is",
          "options": [
            {
              "text": "zero",
              "feedback": "Kinetic friction acts while sliding."
            },
            {
              "text": "40 N",
              "feedback": "That's the limiting static value."
            },
            {
              "text": "100 N",
              "feedback": "Use $\\mu_k$."
            },
            {
              "text": "30 N",
              "correct": true,
              "feedback": "$\\mu_k N = 0.3 \\times 100$."
            }
          ]
        }
      ]
    },
    {
      "id": "friction.p-case-incline-rest",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 2 kg block rests on a rough plane inclined at 30°, as shown. The coefficient of static friction is 0.7. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "friction.p-case-incline-rest-1",
          "question": "The component of its weight down the slope is",
          "options": [
            {
              "text": "20 N",
              "feedback": "Take the component along the slope."
            },
            {
              "text": "10 N",
              "correct": true,
              "feedback": "$mg\\sin 30^\\circ$."
            },
            {
              "text": "5 N",
              "feedback": "$20 \\times 0.5 = 10$."
            },
            {
              "text": "17.3 N",
              "feedback": "That's the component into the slope."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-incline-rest-2",
          "question": "The normal force on it is about",
          "options": [
            {
              "text": "14 N",
              "feedback": "$20 \\times 0.866$."
            },
            {
              "text": "17.3 N",
              "correct": true,
              "feedback": "$mg\\cos 30^\\circ$."
            },
            {
              "text": "10 N",
              "feedback": "That's the component along the slope."
            },
            {
              "text": "20 N",
              "feedback": "On a slope it's less than $mg$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-incline-rest-3",
          "question": "The largest friction the slope can provide is about",
          "options": [
            {
              "text": "12.1 N",
              "correct": true,
              "feedback": "$0.7 \\times 17.3$."
            },
            {
              "text": "10 N",
              "feedback": "That's the friction actually needed."
            },
            {
              "text": "7 N",
              "feedback": "Multiply $\\mu_s$ by 17.3 N."
            },
            {
              "text": "14 N",
              "feedback": "Use the normal force, not the weight."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-incline-rest-4",
          "question": "The friction actually acting on the block is",
          "options": [
            {
              "text": "10 N up the slope",
              "correct": true,
              "feedback": "Static friction only balances what's needed."
            },
            {
              "text": "12.1 N up the slope",
              "feedback": "That's the maximum, not what is needed."
            },
            {
              "text": "zero",
              "feedback": "Without friction it would slide."
            },
            {
              "text": "10 N down the slope",
              "feedback": "It opposes the tendency to slide down."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A 2 kg block at rest on a rough plane inclined at 30°.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    20,
                    150
                  ],
                  [
                    200,
                    150
                  ],
                  [
                    200,
                    46.07695154586739
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    110.0,
                    98.0
                  ],
                  [
                    136.0,
                    83.0
                  ],
                  [
                    121.0,
                    57.1
                  ],
                  [
                    95.0,
                    72.1
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  96.5,
                  49.6
                ],
                "anchor": "end"
              },
              {
                "text": "30°",
                "at": [
                  54,
                  144
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "friction.p-case-table",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 3 kg block on a rough table ($\\mu_k = 0.2$) is joined by a string over a pulley at the edge to a 2 kg block hanging freely, as shown. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "friction.p-case-table-1",
          "question": "The friction on the 3 kg block while it slides is",
          "options": [
            {
              "text": "10 N",
              "feedback": "0.2 × 30 = 6."
            },
            {
              "text": "20 N",
              "feedback": "That's the hanging weight."
            },
            {
              "text": "4 N",
              "feedback": "Use the 3 kg block's weight."
            },
            {
              "text": "6 N",
              "correct": true,
              "feedback": "0.2 × 30."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-table-2",
          "question": "The acceleration of the system is",
          "options": [
            {
              "text": "4 m s⁻²",
              "feedback": "That ignores friction."
            },
            {
              "text": "2 m s⁻²",
              "feedback": "(20 − 6) ÷ 5 = 2.8."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "The blocks are not in free fall."
            },
            {
              "text": "2.8 m s⁻²",
              "correct": true,
              "feedback": "(20 − 6) ÷ 5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-table-3",
          "question": "The tension in the string is",
          "options": [
            {
              "text": "8.4 N",
              "feedback": "$T = 3 \\times 2.8 + 6 = 14.4$."
            },
            {
              "text": "6 N",
              "feedback": "That's the friction."
            },
            {
              "text": "20 N",
              "feedback": "The hanging block is accelerating, so $T < mg$."
            },
            {
              "text": "14.4 N",
              "correct": true,
              "feedback": "$2(10 - 2.8)$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-table-4",
          "question": "If the table were smooth, the acceleration would be",
          "options": [
            {
              "text": "6.7 m s⁻²",
              "feedback": "20 ÷ 5 = 4."
            },
            {
              "text": "2.8 m s⁻²",
              "feedback": "That's with friction."
            },
            {
              "text": "4 m s⁻²",
              "correct": true,
              "feedback": "20 ÷ 5."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "Both blocks must be accelerated."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A 3 kg block on a rough table, joined by a string over a pulley at the edge to a hanging 2 kg block.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "line": [
                  10,
                  80,
                  150,
                  80
                ]
              },
              {
                "line": [
                  20,
                  80,
                  20,
                  160
                ],
                "thin": true
              },
              {
                "line": [
                  140,
                  80,
                  140,
                  160
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    50,
                    52
                  ],
                  [
                    92,
                    52
                  ],
                  [
                    92,
                    80
                  ],
                  [
                    50,
                    80
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "3 kg",
                "at": [
                  71,
                  71
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  160,
                  76,
                  10
                ]
              },
              {
                "line": [
                  150,
                  80,
                  152,
                  80
                ],
                "thin": true
              },
              {
                "line": [
                  92,
                  66,
                  160,
                  66
                ],
                "thin": true
              },
              {
                "line": [
                  170,
                  76,
                  170,
                  118
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    151,
                    118
                  ],
                  [
                    189,
                    118
                  ],
                  [
                    189,
                    148
                  ],
                  [
                    151,
                    148
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  170,
                  138
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "friction.p-case-wall",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 2 kg block is held against a vertical wall by a horizontal push $F$. The coefficient of static friction between the block and the wall is 0.5. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "friction.p-case-wall-1",
          "question": "The friction needed to stop the block sliding down is",
          "options": [
            {
              "text": "10 N",
              "feedback": "It must balance the whole 20 N weight."
            },
            {
              "text": "0",
              "feedback": "The block would fall."
            },
            {
              "text": "40 N",
              "feedback": "That's the push needed."
            },
            {
              "text": "20 N",
              "correct": true,
              "feedback": "It must balance the weight."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-wall-2",
          "question": "The normal force on the block equals",
          "options": [
            {
              "text": "its weight",
              "feedback": "The normal force here is horizontal."
            },
            {
              "text": "zero",
              "feedback": "The block is pressed against the wall."
            },
            {
              "text": "$F$",
              "correct": true,
              "feedback": "The wall pushes back with the same horizontal force."
            },
            {
              "text": "$F + mg$",
              "feedback": "Weight is vertical; the normal force is horizontal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-wall-3",
          "question": "The least push $F$ that holds the block is",
          "options": [
            {
              "text": "20 N",
              "feedback": "Only half of $F$ is available as friction."
            },
            {
              "text": "100 N",
              "feedback": "20 ÷ 0.5 = 40."
            },
            {
              "text": "40 N",
              "correct": true,
              "feedback": "$0.5F = 20$."
            },
            {
              "text": "10 N",
              "feedback": "$\\mu F \\ge mg$ gives $F \\ge 40$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-wall-4",
          "question": "If $F = 60$ N, the friction acting is",
          "options": [
            {
              "text": "20 N",
              "correct": true,
              "feedback": "Static friction is only as large as needed."
            },
            {
              "text": "60 N",
              "feedback": "That's the normal force."
            },
            {
              "text": "30 N",
              "feedback": "30 N is the maximum, not what is needed."
            },
            {
              "text": "40 N",
              "feedback": "It equals the weight, 20 N."
            }
          ]
        }
      ]
    },
    {
      "id": "friction.p-case-repose",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A 4 kg block is placed on a plank whose angle can be changed. $\\mu_s = 0.75$ and $\\mu_k = 0.5$. Take $g = 10$ m s⁻², $\\sin 45^\\circ = \\cos 45^\\circ = 0.707$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "friction.p-case-repose-1",
          "question": "The angle at which the block just starts to slide is about",
          "options": [
            {
              "text": "45°",
              "feedback": "$\\tan 45^\\circ = 1$, more than 0.75."
            },
            {
              "text": "37°",
              "correct": true,
              "feedback": "$\\tan^{-1}0.75$."
            },
            {
              "text": "53°",
              "feedback": "$\\tan 53^\\circ = 1.33$."
            },
            {
              "text": "30°",
              "feedback": "$\\tan 30^\\circ = 0.58$, less than 0.75."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-repose-2",
          "question": "At 30°, the friction acting on the resting block is",
          "options": [
            {
              "text": "34.6 N",
              "feedback": "That's the normal force."
            },
            {
              "text": "20 N",
              "correct": true,
              "feedback": "It balances $mg\\sin 30^\\circ = 20$ N."
            },
            {
              "text": "26 N",
              "feedback": "It equals the component down the slope, 20 N."
            },
            {
              "text": "30 N",
              "feedback": "That's more than needed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-repose-3",
          "question": "At 45°, the block",
          "options": [
            {
              "text": "moves up",
              "feedback": "Nothing pushes it up."
            },
            {
              "text": "slides down",
              "correct": true,
              "feedback": "45° is beyond the angle of repose."
            },
            {
              "text": "stays at rest",
              "feedback": "tan 45° = 1 > 0.75."
            },
            {
              "text": "stays at rest only if pushed",
              "feedback": "It slides by itself."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "friction.p-case-repose-4",
          "question": "Its acceleration at 45° is about",
          "options": [
            {
              "text": "7.1 m s⁻²",
              "feedback": "Subtract the kinetic friction."
            },
            {
              "text": "1.8 m s⁻²",
              "feedback": "Use $\\mu_k = 0.5$, not 0.75."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "Friction and the slope reduce it."
            },
            {
              "text": "3.5 m s⁻²",
              "correct": true,
              "feedback": "$10(0.707 - 0.5 \\times 0.707)$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
