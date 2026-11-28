import type { Topic } from "../../schema";

export const scalarsVectors: Topic = {
  id: "scalars-vectors",
  title: "Scalars and vectors",
  summary: "Extended. A plane flies north at 120 m/s through a 50 m/s east wind. Which way does it actually go, and how fast?",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two friends pull a heavy box. One pulls with 30 N, the other with 40 N."],
      question: {
        kind: "mcq",
        id: "scalars-vectors.box",
        question: "What's the total (resultant) force on the box?",
        options: [
          { text: "It depends on the directions they pull in", correct: true, feedback: "Yes. Same direction: 70 N. Opposite: 10 N. At right angles: 50 N. Direction changes everything." },
          { text: "Always 70 N", feedback: "Only if they pull in exactly the same direction. Forces have direction, so you can't just add the numbers." },
          { text: "Always 10 N", feedback: "That's only when they pull in opposite directions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **scalar** has size (magnitude) only. Your mass is 55 kg; the time is 3 s; the temperature is 20 °C. No direction needed.",
        "A **vector** has magnitude **and** direction. \"A 40 N force\" is incomplete. \"40 N to the left\" is a vector.",
        "Speed is a scalar: 20 m/s. Velocity is the vector version: 20 m/s due north. Distance is a scalar; force, weight, acceleration and momentum are vectors.",
      ],
    },
    {
      type: "name-it",
      term: "Scalars and vectors",
      statement:
        "A scalar has magnitude only: distance, speed, time, mass, energy, temperature. A vector has magnitude and direction: force, weight, velocity, acceleration, momentum, electric field strength, gravitational field strength.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "scalars-vectors.swimmer",
        question: "A swimmer heads straight across a river at 0.8 m/s while the current carries her downstream at 0.6 m/s. What is her resultant speed?",
        options: [
          { text: "1.0 m/s", correct: true, feedback: "Yes. The two velocities are at right angles, so use Pythagoras: √(0.8² + 0.6²) = √1.00 = 1.0 m/s." },
          { text: "1.4 m/s", feedback: "That adds them as if they were in the same direction. They're at 90°." },
          { text: "0.2 m/s", feedback: "That subtracts them as if they were opposite. They're at 90°." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two vectors at right angles form two sides of a right-angled triangle. Draw them **tip to tail**: the resultant runs from the start of the first to the tip of the second.",
        "Its size comes from **Pythagoras**: $R = \\sqrt{A^2 + B^2}$. Its direction comes from trigonometry: $\\tan\\theta = \\dfrac{B}{A}$, where $\\theta$ is the angle from vector A.",
        "You can also do it by **scale drawing**: pick a scale (say 1 cm = 10 N), draw both arrows accurately, measure the resultant's length and angle with a ruler and protractor.",
      ],
    },
    {
      type: "visual",
      visual: "vector-add",
      caption: "Set the angle to 90°: the resultant of 4 and 3 is exactly 5. Try other angles to see why direction matters.",
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "scalars-vectors.lap",
        question: "A runner does one lap of a 400 m track in 80 s and finishes where she started. Which is true?",
        options: [
          { text: "Her average speed is 5 m/s, but her overall change in position is zero", correct: true, feedback: "Yes. Distance (a scalar) is 400 m, giving 5 m/s. Her displacement, a vector, is zero after a full lap." },
          { text: "Her average speed is zero", feedback: "Speed uses total distance travelled: 400 m in 80 s is 5 m/s." },
          { text: "Speed and velocity are the same here", feedback: "Not over the whole lap: she ends where she began, so her overall displacement (and average velocity) is zero." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A plane flies due north at 120 m/s. A wind blows due east at 50 m/s. Find the plane's resultant velocity.",
      steps: [
        "The velocities are at right angles, so draw them tip to tail: 120 m/s north, then 50 m/s east.",
        "Magnitude: $v = \\sqrt{120^2 + 50^2} = \\sqrt{16\\,900}$ $= 130$ m/s.",
        "Direction: $\\tan\\theta = \\dfrac{50}{120} = 0.417$, so $\\theta = 22.6°$ east of north.",
      ],
      answer: "130 m/s at about 23° east of north. A velocity needs both the size and the direction.",
    },
    {
      type: "explain-it",
      id: "scalars-vectors.teach",
      prompt: "Teach it: explain to a friend the difference between a scalar and a vector, using speed and velocity, and say how to find the resultant of two forces at right angles.",
      modelAnswer:
        "A scalar has magnitude only, such as speed (for example 20 m/s). A vector has magnitude and direction, such as velocity (20 m/s due north); force, weight and acceleration are also vectors. To add two forces at right angles, draw them tip to tail to make a right-angled triangle. The resultant is the hypotenuse: its size is √(F₁² + F₂²) and its direction is found from tan θ = F₂/F₁, or both can be measured from an accurate scale drawing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "scalars-vectors.exam-list",
          question: "Which list contains only vector quantities?",
          options: [
            { text: "acceleration, momentum, weight", correct: true, feedback: "Yes. All three have direction." },
            { text: "force, mass, velocity", feedback: "Mass is a scalar." },
            { text: "energy, speed, time", feedback: "These are all scalars." },
            { text: "distance, gravitational field strength, temperature", feedback: "Distance and temperature are scalars." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "scalars-vectors.exam-forces",
          question:
            "A tug pulls a boat east with a force of 900 N. The wind pushes the boat north with a force of 400 N. Calculate the magnitude of the resultant force on the boat and its direction. [3]",
          modelAnswer:
            "The forces are at right angles, so the resultant is $\\sqrt{900^2 + 400^2}$ $= \\sqrt{970\\,000}$.\nResultant force = 985 N (about 980 N).\nDirection: $\\tan\\theta = 400/900$, so $\\theta = 24°$ north of east.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "scalars-vectors.exam-define",
          question: "State the difference between a scalar quantity and a vector quantity, giving one example of each. [2]",
          modelAnswer:
            "A scalar has magnitude (size) only, for example mass (or speed, time, energy).\nA vector has both magnitude and direction, for example force (or velocity, weight, acceleration).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Scalar", meaning: "A quantity that has magnitude (size) only." },
        { term: "Vector", meaning: "A quantity that has both magnitude and direction." },
        { term: "Resultant", meaning: "The single vector that has the same effect as two or more vectors acting together." },
      ],
      formulas: [
        { tex: "R = \\sqrt{A^2 + B^2}", note: "Resultant of two vectors at right angles (Pythagoras)." },
        { tex: "\\tan\\theta = \\frac{B}{A}", note: "Angle of the resultant, measured from vector A." },
      ],
      points: [
        "Scalars: distance, speed, time, mass, energy, temperature.",
        "Vectors: force, weight, velocity, acceleration, momentum, electric field strength, gravitational field strength.",
        "Same direction: add. Opposite directions: subtract. At 90°: Pythagoras or a scale drawing.",
        "Scale drawing: choose a scale, draw tip to tail with a ruler and protractor, measure the resultant.",
      ],
      mistakes: [
        "Don't add the sizes of two vectors at right angles: 3 N + 4 N at 90° is 5 N, not 7 N.",
        "Don't give a vector answer without its direction.",
        "Don't call mass a vector: weight is the vector.",
      ],
      examTips: [
        "In a scale drawing, state your scale and draw arrows long enough (at least 8 cm) for accuracy.",
        "Give the direction as an angle from a stated reference, e.g. \"24° north of east\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "scalars-vectors.p-scalar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which quantity is a scalar?",
      "options": [
        {
          "text": "Velocity",
          "feedback": "Velocity is speed in a given direction: a vector."
        },
        {
          "text": "Weight",
          "feedback": "Weight is a force, so it has a direction (downwards): a vector."
        },
        {
          "text": "Energy",
          "correct": true,
          "feedback": "Yes. Energy has size only, no direction."
        },
        {
          "text": "Acceleration",
          "feedback": "Acceleration has a direction: a vector."
        }
      ]
    },
    {
      "id": "scalars-vectors.p-def-vector",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a vector quantity.",
      "modelAnswer": "A vector quantity has both magnitude (size) and direction.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-short-list",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A sports coach writes down: mass of a runner, speed of a runner, force on a hurdle, velocity of a sprinter. State which two of these are vectors.",
      "modelAnswer": "The force on the hurdle is a vector.\nThe velocity of the sprinter is a vector (the mass and the speed are scalars).",
      "form": "short",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-st-river",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A boat crosses a river. The boat's engine gives it a velocity of 4.0 m/s straight across the river. The river current flows at 3.0 m/s, at right angles to the boat's heading.",
      "parts": [
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-st-river-1",
          "question": "Which statement about velocity is correct?",
          "options": [
            {
              "text": "Velocity is a scalar because it is measured in m/s",
              "feedback": "Speed is the scalar; velocity includes direction."
            },
            {
              "text": "Velocity is a vector because it has size and direction",
              "correct": true,
              "feedback": "Yes. That's why the directions must be taken into account."
            },
            {
              "text": "Velocity is the same as distance",
              "feedback": "Velocity is speed in a given direction."
            },
            {
              "text": "Velocity has direction but no size",
              "feedback": "It has both size and direction."
            }
          ]
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-river-2",
          "question": "Calculate the resultant velocity of the boat.",
          "modelAnswer": "The velocities are at right angles, so resultant = √(4.0² + 3.0²) = √25.\nResultant velocity = 5.0 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resultant velocity",
                "value": 5.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses Pythagoras: √(4.0² + 3.0²)",
                "eq": "pythagoras",
                "value": 25.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-river-3",
          "question": "Calculate the angle between the boat's resultant direction and the straight-across direction.",
          "modelAnswer": "tan θ = 3.0 ÷ 4.0 = 0.75.\nθ = 37° (downstream from straight across).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Angle from straight across",
                "value": 36.8699,
                "unit": "°",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses tan θ = 3.0 ÷ 4.0",
                "eq": "tan",
                "value": 0.75
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-resultant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A drone is pushed by a 12 N force north and a 5.0 N wind force east. What is the size of the resultant force?",
      "options": [
        {
          "text": "17 N",
          "feedback": "That adds the forces as if they were in the same direction."
        },
        {
          "text": "7.0 N",
          "feedback": "That subtracts them as if they were opposite. They are at right angles."
        },
        {
          "text": "169 N",
          "feedback": "That's R²: take the square root."
        },
        {
          "text": "13 N",
          "correct": true,
          "feedback": "Yes. √(12² + 5.0²) = √169 = 13 N."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-def-scal-vec",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A weather report says: \"Wind 25 km/h from the west.\" Explain, using the terms scalar and vector, why this describes a velocity and not just a speed.",
      "modelAnswer": "A scalar has magnitude only, while a vector has both magnitude and direction.\nThe report gives a size (25 km/h) and a direction (from the west), so it describes a vector, the wind's velocity, not just its speed.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-short-scale",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student finds the resultant of two forces at right angles using a scale drawing. Suggest two things she should do to make her answer as accurate as possible.",
      "modelAnswer": "Choose a scale that makes the arrows as long as possible on the paper (for example 1 cm = 2 N), and state it.\nDraw the arrows accurately with a sharp pencil, a ruler and a protractor (exact right angle), and measure the resultant's length and angle carefully.",
      "form": "short",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-calc-plane",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A light aircraft heads due east at 60 m/s. A wind blows due south at 25 m/s. Calculate the size of the aircraft's resultant velocity and its direction.",
      "modelAnswer": "Resultant = √(60² + 25²) = √4225.\nResultant velocity = 65 m/s.\ntan θ = 25 ÷ 60, so θ = 23° south of east.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Resultant velocity",
            "value": 65.0,
            "unit": "m/s"
          },
          {
            "label": "Angle south of east",
            "value": 22.6199,
            "unit": "°",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses Pythagoras: √(60² + 25²)",
            "eq": "pythagoras",
            "value": 4225.0
          }
        ]
      }
    },
    {
      "id": "scalars-vectors.p-desc-scale-draw",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Two tugs pull a ship. One pulls with 3000 N due north; the other with 4000 N due east. Describe how a scale drawing can be used to find the resultant force, and state the result you would expect.",
      "modelAnswer": "Choose a scale, for example 1 cm = 500 N, and draw a 6.0 cm arrow due north.\nFrom the tip of this arrow draw an 8.0 cm arrow due east (tip to tail), using a protractor to make a right angle.\nDraw the resultant from the start of the first arrow to the tip of the second; measure its length and its angle from north.\nIt should be 10.0 cm long, so the resultant is 5000 N, at about 53° east of north.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-st-tow",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A car is stuck in mud. Two people pull ropes attached to the front of the car. One pulls with 300 N towards the north; the other pulls with 400 N towards the east. A scale drawing uses 1 cm = 50 N.",
      "parts": [
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-tow-1",
          "question": "State the lengths of the two arrows on the scale drawing.",
          "modelAnswer": "The 300 N arrow is 6.0 cm long and the 400 N arrow is 8.0 cm long.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-tow-2",
          "question": "Calculate the resultant force on the car.",
          "modelAnswer": "Resultant = √(300² + 400²) = √250 000.\nResultant = 500 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resultant force",
                "value": 500.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses Pythagoras: √(300² + 400²)",
                "eq": "pythagoras",
                "value": 250000.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-tow-3",
          "question": "Calculate the angle between the resultant and the north direction.",
          "modelAnswer": "tan θ = 400 ÷ 300 = 1.33.\nθ = 53° east of north.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Angle east of north",
                "value": 53.1301,
                "unit": "°",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses tan θ = 400 ÷ 300",
                "eq": "tan",
                "value": 1.33333
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-tow-4",
          "question": "Explain why the resultant is less than 700 N.",
          "modelAnswer": "Force is a vector, so its direction must be taken into account.\nThe two forces act at right angles, not in the same direction, so they don't simply add to 700 N.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-vector-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which pair contains one scalar and one vector, with the vector listed second?",
      "options": [
        {
          "text": "force, acceleration",
          "feedback": "Both are vectors."
        },
        {
          "text": "temperature, energy",
          "feedback": "Both are scalars."
        },
        {
          "text": "weight, mass",
          "feedback": "Weight is the vector and it's listed first."
        },
        {
          "text": "speed, momentum",
          "correct": true,
          "feedback": "Yes. Speed is a scalar; momentum is a vector."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-def-resultant",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define the resultant of two vectors, and state how the resultant of two forces at right angles is related to the sizes of the forces.",
      "modelAnswer": "The resultant is the single vector that has the same effect as the two vectors acting together.\nFor two forces at right angles its size is given by Pythagoras: R = √(F₁² + F₂²).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-short-swim",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A swimmer aims straight across a river at 1.2 m/s, but the current carries her downstream at 0.50 m/s. Explain why she lands downstream of the point directly opposite, and state her actual speed relative to the bank.",
      "modelAnswer": "Her velocity relative to the bank is the resultant of her own velocity across the river and the current's velocity downstream.\nThe resultant points partly downstream, so she drifts downstream while crossing and lands below the point opposite.\nHer actual speed is √(1.2² + 0.50²) = 1.3 m/s.",
      "form": "short",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-calc-kite",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A kite is held by a string. The wind exerts a horizontal force of 6.0 N on the kite, and the lift from the air is 8.0 N vertically upwards. The kite's weight is negligible. Calculate the size and direction of the resultant of these two forces, and state the tension the string must provide to keep the kite still.",
      "modelAnswer": "The two forces are at right angles, so R = √(6.0² + 8.0²) = √100.\nSo the resultant force is 10 N.\ntan θ = 8.0 ÷ 6.0, so θ = 53° above the horizontal (in the direction of the wind).\nTo keep the kite still, the string must pull with 10 N in exactly the opposite direction.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Resultant force",
            "value": 10.0,
            "unit": "N"
          },
          {
            "label": "Angle above the horizontal",
            "value": 53.1301,
            "unit": "°",
            "unitGiven": true
          },
          {
            "label": "Tension in the string",
            "value": 10.0,
            "unit": "N",
            "ecf": "a1"
          }
        ],
        "method": [
          {
            "text": "Uses Pythagoras: √(6.0² + 8.0²)",
            "eq": "pythagoras",
            "value": 100.0
          }
        ]
      }
    },
    {
      "id": "scalars-vectors.p-desc-boat-aim",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A ferry captain wants to cross a river to the point directly opposite, but the river flows downstream. Explain, using ideas about vectors, why the ferry must be pointed partly upstream, and how the captain could work out the angle.",
      "modelAnswer": "The ferry's velocity relative to the bank is the vector sum of its velocity through the water and the velocity of the current.\nTo travel straight across, the resultant must point straight across, so part of the ferry's own velocity must cancel the downstream current.\nPointing partly upstream gives the ferry's velocity an upstream component equal in size to the current's speed.\nThe angle can be found from a scale drawing of the velocity triangle, or by trigonometry using the ferry's speed and the current's speed.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-st-aircraft",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "An aircraft's airspeed is 200 m/s on a heading due north. A crosswind blows from west to east at 50 m/s. The pilot wants to know the aircraft's actual velocity over the ground.",
      "parts": [
        {
          "kind": "mcq",
          "id": "scalars-vectors.p-st-aircraft-1",
          "question": "Which quantity is a vector?",
          "options": [
            {
              "text": "The time of the flight",
              "feedback": "Time is a scalar."
            },
            {
              "text": "The mass of the aircraft",
              "feedback": "Mass is a scalar."
            },
            {
              "text": "The aircraft's velocity over the ground",
              "correct": true,
              "feedback": "Yes. It has a size and a direction."
            },
            {
              "text": "The aircraft's kinetic energy",
              "feedback": "Energy is a scalar."
            }
          ]
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-aircraft-2",
          "question": "Calculate the aircraft's speed over the ground.",
          "modelAnswer": "v = √(200² + 50²) = √42 500.\nv = 206 m/s (about 210 m/s).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed over the ground",
                "value": 206.155,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses Pythagoras: √(200² + 50²)",
                "eq": "pythagoras",
                "value": 42500.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-aircraft-3",
          "question": "Calculate the angle between the aircraft's track and due north.",
          "modelAnswer": "tan θ = 50 ÷ 200 = 0.25.\nθ = 14° east of north.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Angle east of north",
                "value": 14.0362,
                "unit": "°",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Uses tan θ = 50 ÷ 200",
                "eq": "tan",
                "value": 0.25
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "scalars-vectors.p-st-aircraft-4",
          "question": "The flight is 600 km due north. Explain why the pilot must head slightly west of north, and state whether the flight then takes more or less time than with no wind.",
          "modelAnswer": "Heading slightly west gives the aircraft a westward velocity component that cancels the eastward wind, so its track is due north.\nPart of the airspeed is then used to cancel the wind, so the northward component of velocity is less than 200 m/s.\nThe flight therefore takes slightly more time than with no wind.",
          "marks": 3
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-vector",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which quantity is a vector?",
      "options": [
        {
          "text": "Temperature",
          "feedback": "Temperature has size only."
        },
        {
          "text": "Time",
          "feedback": "Time has size only."
        },
        {
          "text": "Weight",
          "correct": true,
          "feedback": "Yes. Weight is a force acting downwards: it has direction."
        },
        {
          "text": "Mass",
          "feedback": "Mass has size only."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-scalar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which quantity is a scalar?",
      "options": [
        {
          "text": "Momentum",
          "feedback": "Momentum has direction."
        },
        {
          "text": "Velocity",
          "feedback": "Velocity includes direction."
        },
        {
          "text": "Speed",
          "correct": true,
          "feedback": "Yes. Speed has size but no direction."
        },
        {
          "text": "Force",
          "feedback": "Force has direction."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-6-8",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A boat is pushed by a 6.0 N force east and an 8.0 N force north. What is the resultant force?",
      "options": [
        {
          "text": "2.0 N",
          "feedback": "That subtracts them as if they were opposite."
        },
        {
          "text": "10 N",
          "correct": true,
          "feedback": "Yes. √(6.0² + 8.0²) = √100 = 10 N."
        },
        {
          "text": "14 N",
          "feedback": "That adds them as if they acted in the same direction."
        },
        {
          "text": "100 N",
          "feedback": "That's R²; take the square root."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-5-12",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Two forces of 5.0 N and 12 N act at right angles. What is the size of their resultant?",
      "options": [
        {
          "text": "8.5 N",
          "feedback": "That averages them."
        },
        {
          "text": "7.0 N",
          "feedback": "That's for opposite directions."
        },
        {
          "text": "17 N",
          "feedback": "They're at right angles: use Pythagoras."
        },
        {
          "text": "13 N",
          "correct": true,
          "feedback": "Yes. √(25 + 144) = √169 = 13 N."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-direction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A swimmer's velocity is 3.0 m/s east relative to the water, and the current flows 4.0 m/s north. What is the direction of her resultant velocity?",
      "options": [
        {
          "text": "53° north of east",
          "correct": true,
          "feedback": "Yes. tan θ = 4.0 ÷ 3.0 from the east direction gives 53°."
        },
        {
          "text": "Due north",
          "feedback": "She also moves east, so the resultant is between north and east."
        },
        {
          "text": "45° north of east",
          "feedback": "That would need equal components."
        },
        {
          "text": "37° north of east",
          "feedback": "That's the angle from north. From east, tan θ = 4.0 ÷ 3.0."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-find-other",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two forces at right angles have a resultant of 25 N. One force is 7.0 N. What is the other force?",
      "options": [
        {
          "text": "24 N",
          "correct": true,
          "feedback": "Yes. √(25² − 7.0²) = √576 = 24 N."
        },
        {
          "text": "18 N",
          "feedback": "That subtracts the sizes; use Pythagoras backwards."
        },
        {
          "text": "32 N",
          "feedback": "That adds them."
        },
        {
          "text": "26 N",
          "feedback": "That adds the squares: √(625 + 49)."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-m-impossible",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Forces of 3.0 N and 4.0 N act on an object, either along the same line or at right angles. Which resultant is NOT possible?",
      "options": [
        {
          "text": "1.0 N",
          "feedback": "Opposite directions: 4.0 − 3.0 = 1.0 N."
        },
        {
          "text": "2.0 N",
          "correct": true,
          "feedback": "Yes. The possible values are 7.0 N (same way), 1.0 N (opposite) and 5.0 N (right angles)."
        },
        {
          "text": "5.0 N",
          "feedback": "At right angles: √(9 + 16) = 5.0 N."
        },
        {
          "text": "7.0 N",
          "feedback": "Same direction: 3.0 + 4.0 = 7.0 N."
        }
      ],
      "extended": true
    },
    {
      "id": "scalars-vectors.p-d-scale-drawing",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "The scale drawing shows two forces, A and B, at right angles, and their resultant R. Each square represents 10 N. What is the size of R?",
      "answer": 50,
      "tolerance": 1,
      "explanation": "R is the hypotenuse of a 4-by-3 triangle of squares, so it is 5 squares long: 5 × 10 N = 50 N. You can check: √(40² + 30²) = 50 N.",
      "form": "diagram",
      "unit": "N",
      "figure": {
        "alt": "A scale drawing on a square grid. Force A is an arrow 4 squares long pointing right; force B starts at its tip and points 3 squares up. The resultant R is drawn from the start of A to the tip of B. Each square represents 10 N.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 160,
            "items": [
              {
                "line": [
                  20,
                  20,
                  20,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  40,
                  20,
                  40,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  60,
                  20,
                  60,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  80,
                  20,
                  80,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  100,
                  20,
                  100,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  120,
                  20,
                  120,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  140,
                  20,
                  140,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  160,
                  20,
                  160,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  180,
                  20,
                  180,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  20,
                  180,
                  20
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  40,
                  180,
                  40
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  60,
                  180,
                  60
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  80,
                  180,
                  80
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  100,
                  180,
                  100
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  120,
                  180,
                  120
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  20,
                  140,
                  180,
                  140
                ],
                "thin": true,
                "dashed": true
              },
              {
                "line": [
                  40,
                  120,
                  120,
                  120
                ],
                "arrow": true
              },
              {
                "line": [
                  120,
                  120,
                  120,
                  60
                ],
                "arrow": true
              },
              {
                "line": [
                  40,
                  120,
                  120,
                  60
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  80,
                  136
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  130,
                  94
                ]
              },
              {
                "text": "R",
                "at": [
                  70,
                  84
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "scalars-vectors.p-d-vector-panels",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Vectors A and B are drawn tip to tail. Which diagram shows their resultant R correctly?",
      "options": [
        {
          "text": "(b)",
          "feedback": "That arrow points the wrong way: R starts where A starts."
        },
        {
          "text": "(d)",
          "feedback": "That's just B again; R must start at the start of A."
        },
        {
          "text": "(a)",
          "correct": true,
          "feedback": "Yes. R runs from the start of the first vector to the tip of the last."
        },
        {
          "text": "(c)",
          "feedback": "That's just A again; R must reach the tip of B."
        }
      ],
      "figure": {
        "alt": "Four vector diagrams, (a) to (d). Each shows A (right) followed tip to tail by B (up). (a) R drawn from the start of A to the tip of B. (b) R drawn from the tip of B back to the start of A. (c) R drawn from the start of A to the tip of A. (d) R drawn from the tip of A to the tip of B.",
        "panels": [
          {
            "type": "scene",
            "w": 140,
            "h": 140,
            "items": [
              {
                "line": [
                  30,
                  110,
                  110,
                  110
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  50
                ],
                "arrow": true
              },
              {
                "line": [
                  30,
                  110,
                  110,
                  50
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  70,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  118,
                  84
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 140,
            "h": 140,
            "items": [
              {
                "line": [
                  30,
                  110,
                  110,
                  110
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  50
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  50,
                  30,
                  110
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  70,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  118,
                  84
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 140,
            "h": 140,
            "items": [
              {
                "line": [
                  30,
                  110,
                  110,
                  110
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  50
                ],
                "arrow": true
              },
              {
                "line": [
                  30,
                  110,
                  106,
                  110
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  70,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  118,
                  84
                ]
              }
            ]
          },
          {
            "type": "scene",
            "w": 140,
            "h": 140,
            "items": [
              {
                "line": [
                  30,
                  110,
                  110,
                  110
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  50
                ],
                "arrow": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  54
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  70,
                  126
                ],
                "anchor": "middle"
              },
              {
                "text": "B",
                "at": [
                  118,
                  84
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
