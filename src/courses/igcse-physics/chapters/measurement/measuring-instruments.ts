import type { Topic } from "../../schema";

export const measuringInstruments: Topic = {
  id: "measuring-instruments",
  title: "Measuring length, volume and time",
  summary: "Your reaction time is about 0.2 s. So how do scientists time a pendulum swing that lasts 1.4 s, to 0.01 s?",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "You want the thickness of one sheet of paper. Your ruler's smallest marks are 1 mm apart, and one sheet is far thinner than that.",
      ],
      question: {
        kind: "mcq",
        id: "measuring-instruments.paper",
        question: "What's the best way to get a reliable value with that ruler?",
        options: [
          { text: "Measure a stack of 200 sheets, then divide by 200", correct: true, feedback: "Yes. 200 sheets might be 20 mm thick, which the ruler reads easily. Dividing spreads the reading error over 200 sheets." },
          { text: "Measure one sheet very carefully, squinting at the ruler", feedback: "A sheet is about 0.1 mm thick: smaller than the ruler's smallest division. No amount of care fixes that." },
          { text: "Fold one sheet in half once and measure it", feedback: "Two layers are still only about 0.2 mm, well below 1 mm. You need many layers." },
        ],
      },
      after: ["That trick has a name: **measuring multiples**. You'll use it for small lengths and for short times."],
    },
    {
      type: "chat",
      messages: [
        "Every measurement is a number **and** a unit: 25 cm, 3.2 s, 40 cm³. A number with no unit is worth no marks.",
        "A **ruler** (or metre rule) measures lengths. Line the object up with the zero mark, not the worn end of the ruler, and look straight down at the scale. Looking at an angle shifts the reading: that's **parallax error**.",
        "Read to the nearest half of the smallest division. On a millimetre scale, that's 0.5 mm.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "measuring-instruments.meniscus",
        question: "Water in a measuring cylinder curves down at the edges and dips in the middle. That curved surface is the **meniscus**. Where should you read the volume?",
        options: [
          { text: "At the bottom of the meniscus, with your eye level with it", correct: true, feedback: "Yes. For water, read the bottom of the curve, eye level with the surface to avoid parallax." },
          { text: "At the top edge, where the water touches the glass", feedback: "That gives a reading slightly too high. Read the bottom of the curve." },
          { text: "From above, looking down into the cylinder", feedback: "Looking down at an angle causes parallax error. Bring your eye level with the surface." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **measuring cylinder** measures the volume of a liquid, in cm³ (1 cm³ = 1 ml). Stand it on a flat bench before reading.",
        "It also measures the volume of an irregular solid that sinks: read the water level, lower the object in, read again. The rise is the object's volume. That's **displacement**.",
      ],
    },
    {
      type: "name-it",
      term: "Measuring multiples",
      statement:
        "To measure something too small or too short to read accurately, measure many of them together and divide. For a pendulum, time 20 oscillations and divide by 20 to get the period.",
      formula: "\\text{period } T = \\frac{\\text{time for } n \\text{ oscillations}}{n}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "measuring-instruments.period",
        question: "A student times 20 complete oscillations of a pendulum: 28.4 s. What is the period?",
        options: [
          { text: "1.42 s", correct: true, feedback: "Yes. 28.4 ÷ 20 = 1.42 s for one oscillation." },
          { text: "28.4 s", feedback: "That's the time for all 20 oscillations. Divide by 20." },
          { text: "0.70 s", feedback: "That's 20 ÷ 28.4, upside down. Period = total time ÷ number of oscillations." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Short times are measured with a **stopwatch** or **digital timer**. Very short ones (a trolley passing a point) use **light gates** connected to an electronic timer, which avoid human reaction time.",
        "Your reaction time is about 0.2–0.3 s, at the start and again at the stop. Timing one swing of 1.4 s could be wrong by 15% or more. Timing 20 swings (28 s) makes that same error less than 1%.",
        "Count the oscillations carefully: one oscillation is a full swing **there and back**. Start timing as the bob passes the centre, where it moves fastest, so the moment is easy to judge. A fiducial mark (a pin or line at the centre) helps.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "measuring-instruments.average",
        question: "A student times 10 swings three times: 14.2 s, 14.6 s and 14.3 s. What period should they record?",
        options: [
          { text: "1.44 s", correct: true, feedback: "Yes. Average time = (14.2 + 14.6 + 14.3) ÷ 3 = 14.37 s for 10 swings, so T = 1.44 s." },
          { text: "14.37 s", feedback: "That's the average time for 10 swings. Divide by 10 to get the time for one oscillation." },
          { text: "1.42 s", feedback: "That uses only the first reading. Average all three repeats first: repeating reduces the effect of random errors." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A student wraps a thin wire 30 times tightly round a pencil. The coils cover 1.8 cm on a ruler. Find the diameter of the wire in mm.",
      steps: [
        "Thirty touching turns of wire lie side by side, so 30 wire diameters = 1.8 cm.",
        "Convert to millimetres: 1.8 cm = 18 mm.",
        "Divide by the number of turns: 18 mm ÷ 30 = 0.60 mm.",
      ],
      answer: "Diameter of the wire = 0.60 mm. Measuring 30 turns makes the ruler's ±0.5 mm reading error only ±0.017 mm per wire.",
    },
    {
      type: "explain-it",
      id: "measuring-instruments.teach",
      prompt: "Teach it: a friend has a stopwatch and a pendulum. Tell them exactly how to find the period as accurately as possible, and why each step helps.",
      modelAnswer:
        "Time a large number of complete oscillations, for example 20, instead of one, because your reaction-time error at start and stop is then spread over 20 swings. Divide the total time by 20 to get the period. Start and stop the stopwatch as the bob passes the centre (use a fiducial mark), where it moves fastest and the moment is easiest to judge. Count carefully: one oscillation is there and back. Repeat the measurement two or three times and take the average to reduce random errors.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "measuring-instruments.exam-reading",
          question: "A ruler has millimetre divisions. Which length is recorded to a suitable precision?",
          options: [
            { text: "12.35 cm", correct: true, feedback: "Yes. 12.35 cm is 123.5 mm: read to the nearest half of a 1 mm division." },
            { text: "12 cm", feedback: "Too coarse: the ruler can be read to about 0.5 mm." },
            { text: "12.351 cm", feedback: "That claims 0.01 mm, far beyond what a millimetre scale can show." },
            { text: "12.3 m", feedback: "Wrong unit: that's over 12 metres." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "measuring-instruments.exam-stone",
          question:
            "Describe how to find the volume of a small, irregularly shaped stone using a measuring cylinder and water. [3]",
          modelAnswer:
            "Pour enough water into the measuring cylinder to cover the stone and read the volume $V_1$ at the bottom of the meniscus, with the eye level with the surface.\nLower the stone gently into the water (tied to a thread) so it is fully under the surface and no water splashes out; read the new volume $V_2$.\nThe volume of the stone is $V_2 - V_1$.",
        },
        {
          format: "practical",
          kind: "written",
          id: "measuring-instruments.exam-trolley",
          question:
            "A trolley takes about 0.4 s to roll past a point. Suggest why a stopwatch operated by hand is not suitable for timing this, and suggest a better method. [2]",
          modelAnswer:
            "The human reaction time (about 0.2–0.3 s) is similar in size to the time being measured, so the percentage error would be very large.\nUse a light gate (or two) connected to an electronic timer or data logger, which starts and stops automatically.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Parallax error", meaning: "An error in a reading caused by viewing a scale at an angle instead of straight on (eye level with the mark)." },
        { term: "Meniscus", meaning: "The curved surface of a liquid in a tube; for water, read the bottom of the curve." },
        { term: "Period (of a pendulum)", meaning: "The time taken for one complete oscillation (there and back)." },
        { term: "Measuring multiples", meaning: "Measuring many identical lengths or intervals together and dividing, to find an average value for a small distance or short time more accurately." },
      ],
      formulas: [
        { tex: "T = \\frac{t_n}{n}", note: "Period from the time $t_n$ for $n$ oscillations.", units: "s" },
        { tex: "V_{\\text{object}} = V_2 - V_1", note: "Volume of a sinking solid by displacement.", units: "cm³" },
      ],
      points: [
        "Ruler / metre rule: length. Measuring cylinder: liquid volume (cm³ = ml). Stopwatch, clock, digital timer, light gates: time.",
        "Read to the nearest half of the smallest scale division.",
        "Time 10–20 oscillations, divide, and repeat; average the repeats.",
        "Start timing as the pendulum passes the centre of its swing (fiducial mark).",
      ],
      mistakes: [
        "Don't measure from the worn end of a ruler: use the zero mark, or subtract the starting reading.",
        "Don't forget to divide by the number of oscillations (or sheets, or coils).",
        "Don't call a half-swing one oscillation: it's there **and** back.",
      ],
      examTips: [
        "\"Describe how\" a measurement is made: name the apparatus, what you read, and how you calculate the answer.",
        "When asked how to improve accuracy, say: measure multiples, repeat and average, avoid parallax.",
        "Always give the unit with every reading.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "measuring-instruments.p-cyl-read",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student pours some water into a measuring cylinder. How should she read the volume?",
      "options": [
        {
          "text": "Anywhere, as long as she reads quickly",
          "feedback": "The reading position matters: bottom of the meniscus, at eye level."
        },
        {
          "text": "At the bottom of the meniscus, with her eye level with the water surface",
          "correct": true,
          "feedback": "Yes. That avoids parallax error and reads the true level."
        },
        {
          "text": "At the highest point the water touches the glass",
          "feedback": "That's the edge of the meniscus; read the bottom of the curve."
        },
        {
          "text": "At the top of the meniscus, looking down from above",
          "feedback": "Looking from above causes parallax error, and water should be read at the bottom of the curve."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-def-period",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A child on a playground swing moves forwards and backwards. State what is meant by the period of the swing.",
      "modelAnswer": "The period is the time taken for one complete oscillation (one full swing forwards and back to the start).",
      "form": "definition"
    },
    {
      "id": "measuring-instruments.p-short-zero",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A carpenter measures a plank with a metre rule whose end is worn and chipped. Suggest how he should measure the plank accurately with this rule, and why.",
      "modelAnswer": "He should line the plank up with a clear mark (such as the 10.0 cm mark) instead of the worn end, and subtract that starting reading from the final reading.\nThe worn end is not at exactly zero, so measuring from it would give a length that is wrong (a zero error).",
      "form": "short"
    },
    {
      "id": "measuring-instruments.p-calc-coins",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A stack of 25 identical coins is 47.5 mm tall. Calculate the thickness of one coin.",
      "modelAnswer": "Thickness of one coin = total height ÷ number of coins = 47.5 ÷ 25.\nThickness = 1.9 mm.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Thickness of one coin",
            "value": 1.9,
            "unit": "mm"
          }
        ],
        "method": [
          {
            "text": "Divides the total height by the number of coins: 47.5 ÷ 25",
            "sub": "47.5/25"
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-calc-pendulum",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student times 10 complete swings of a pendulum clock's pendulum. The stopwatch reads 19.6 s. Calculate the period of the pendulum.",
      "modelAnswer": "Period = time for 10 oscillations ÷ 10 = 19.6 ÷ 10.\nSo the period of the pendulum is 1.96 s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Period",
            "value": 1.96,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Divides the time by the number of swings: 19.6 ÷ 10",
            "sub": "19.6/10"
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-desc-stone",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A geologist wants the volume of a small, irregularly shaped rock sample. Describe how she can find it using a measuring cylinder and water.",
      "modelAnswer": "Pour enough water into the measuring cylinder to cover the rock and record the volume, reading the bottom of the meniscus at eye level.\nTie the rock to a thread and lower it gently until it is completely under the water, without splashing, and record the new volume.\nThe volume of the rock is the new reading minus the first reading.",
      "form": "descriptive"
    },
    {
      "id": "measuring-instruments.p-desc-timer",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A PE teacher times a 100 m sprint with a hand-held stopwatch. Describe two sources of error in this timing and how the timing could be made more accurate.",
      "modelAnswer": "The teacher's reaction time (about 0.2 s) delays both starting and stopping the stopwatch.\nThe teacher may misjudge the exact moment the runner crosses the line, especially from an angle (parallax).\nUsing automatic electronic timing, such as a light gate at the finish triggered by the starting signal, removes reaction time and gives a more accurate time.",
      "form": "descriptive"
    },
    {
      "id": "measuring-instruments.p-prac-paper",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student has a ruler marked in millimetres and a new packet of 500 sheets of paper. Describe how she can find the thickness of one sheet as accurately as possible.",
      "modelAnswer": "She measures the thickness of the whole stack of 500 sheets with the ruler, pressing them flat and reading at eye level.\nShe divides the thickness of the stack by 500 to get the thickness of one sheet.",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-prac-cylinder",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student must measure about 35 cm³ of water. She can choose a 250 cm³ measuring cylinder marked every 5 cm³ or a 50 cm³ measuring cylinder marked every 1 cm³. State which she should use and explain why.",
      "modelAnswer": "She should use the 50 cm³ measuring cylinder.\nIt has smaller divisions (1 cm³), so the volume can be read more precisely (to the nearest 0.5 cm³).",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-st-pendulum",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A student investigates a pendulum made from a small metal ball on a 60 cm string. She times 20 complete oscillations three times and gets 31.2 s, 31.0 s and 31.4 s.",
      "parts": [
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-pendulum-1",
          "question": "Explain why she times 20 oscillations instead of one.",
          "modelAnswer": "One oscillation takes only about 1.6 s, so her reaction time would be a large fraction of it.\nTiming 20 oscillations makes the reaction-time error a much smaller fraction of the total time.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-pendulum-2",
          "question": "Calculate the average time for 20 oscillations.",
          "modelAnswer": "Average = (31.2 + 31.0 + 31.4) ÷ 3 = 31.2 s.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Average time for 20 oscillations",
                "value": 31.2,
                "unit": "s"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-pendulum-3",
          "question": "Calculate the period of the pendulum.",
          "modelAnswer": "Period = average time ÷ 20 = 31.2 ÷ 20.\nSo the period of the pendulum is 1.56 s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Period",
                "value": 1.56,
                "unit": "s",
                "ecf": "p2 / 20"
              }
            ],
            "method": [
              {
                "text": "Divides the average time by 20 oscillations",
                "sub": "31.2/20"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "measuring-instruments.p-st-pendulum-4",
          "question": "Where in the swing should she start and stop the stopwatch?",
          "options": [
            {
              "text": "At any random point",
              "feedback": "Use a fixed point, the centre, every time."
            },
            {
              "text": "When the ball is at one end of its swing",
              "feedback": "The ball moves slowly at the ends, so it's hard to judge exactly when it turns."
            },
            {
              "text": "Only when the swing has stopped",
              "feedback": "Timing must be done while it swings."
            },
            {
              "text": "As the ball passes the centre (lowest point) of its swing",
              "correct": true,
              "feedback": "Yes. The ball moves fastest there, so the moment is easiest to judge; a fiducial mark helps."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "measuring-instruments.p-half-div",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A thermometer-style scale is marked every 1 mm. A reading lies between the 34 mm and 35 mm marks, close to halfway. How should it be recorded?",
      "options": [
        {
          "text": "34 mm",
          "feedback": "That ignores the half division you can see."
        },
        {
          "text": "34.53 mm",
          "feedback": "That claims more precision than the scale allows."
        },
        {
          "text": "35 mm",
          "feedback": "It's halfway, not at the 35 mm mark."
        },
        {
          "text": "34.5 mm",
          "correct": true,
          "feedback": "Yes. Readings are interpolated to the nearest half of the smallest division."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-def-multiples",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A textbook says: \"To find the thickness of a sheet of aluminium foil, use the method of measuring multiples.\" State what this method involves and why it is used.",
      "modelAnswer": "Many identical items (for example 50 layers of foil) are measured together and the total is divided by the number of items.\nIt is used when one item is too small (or one time interval too short) to measure accurately, so the reading error becomes a small fraction of the total.",
      "form": "definition"
    },
    {
      "id": "measuring-instruments.p-short-repeat",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student measures the period of a pendulum three times and gets three slightly different values. Explain why repeating measurements and averaging improves the result.",
      "modelAnswer": "Each reading is affected by random errors (such as reaction time), which make some readings too large and some too small.\nAveraging several readings lets these errors partly cancel, so the average is closer to the true value.",
      "form": "short"
    },
    {
      "id": "measuring-instruments.p-calc-wire",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An electrician needs the diameter of a thin copper wire. She winds 40 turns tightly side by side on a pencil; the coil is 2.4 cm long. Calculate the diameter of the wire in millimetres.",
      "modelAnswer": "Length of 40 turns = 2.4 cm = 24 mm.\nDiameter of one turn of wire = 24 ÷ 40.\nDiameter = 0.60 mm.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Diameter of the wire",
            "value": 0.6,
            "unit": "mm",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Converts the length of the coil to 24 mm",
            "value": 24.0
          },
          {
            "text": "Divides the length of the coil by 40 turns",
            "sub": [
              "24/40",
              "2.4/40"
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-desc-light-gate",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A student wants to measure the time for a toy car to roll past a point on a ramp. The car takes about 0.3 s. Describe a suitable method and explain why a hand-operated stopwatch would not be suitable.",
      "modelAnswer": "A stopwatch is unsuitable because human reaction time (about 0.2–0.3 s) is similar to the time being measured, giving a very large percentage error.\nInstead, set up a light gate at the point on the ramp, connected to an electronic timer or data logger.\nA card of known length fixed on the car breaks the light beam, and the timer records automatically how long the beam is broken.\nRepeat several times and take the average time.",
      "form": "descriptive"
    },
    {
      "id": "measuring-instruments.p-prac-small-time",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student wants to find the time for one beat of a hummingbird-style toy's wings, which flap about 8 times a second. Suggest a method using a stopwatch, and explain how it improves accuracy.",
      "modelAnswer": "Count a large number of beats, for example 50, and time them all with the stopwatch.\nDivide the total time by 50 to find the time for one beat.\nThe reaction-time error at the start and stop is spread over 50 beats, so the error in the time for one beat is much smaller.",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-prac-cylinder-volume",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student must find the volume of a cork, which floats. She has a measuring cylinder, water, a thin pin and a small heavy sinker. Suggest how she could find the cork's volume.",
      "modelAnswer": "Put water in the measuring cylinder, lower the sinker in and record the volume reading.\nFix the cork to the sinker (or push the cork under with the pin) so that both are fully under the water, and record the new reading.\nThe volume of the cork is the difference between the two readings (the sinker's volume cancels out).",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-st-coins",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A coin collector wants the thickness and diameter of a rare coin, but has only a 30 cm ruler marked in millimetres. She has 20 identical coins.",
      "parts": [
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-coins-1",
          "question": "Explain why measuring the thickness of one coin with this ruler is not accurate.",
          "modelAnswer": "A coin is only about 2 mm thick, which is close to the smallest division (1 mm) of the ruler.\nThe reading error (about 0.5 mm) is then a large fraction of the measurement.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-coins-2",
          "question": "The stack of 20 coins measures 38.0 mm. Calculate the thickness of one coin.",
          "modelAnswer": "Thickness = 38.0 ÷ 20.\nThickness = 1.90 mm.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Thickness of one coin",
                "value": 1.9,
                "unit": "mm"
              }
            ],
            "method": [
              {
                "text": "Divides the height of the stack by 20 coins: 38.0 ÷ 20",
                "sub": "38/20"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-coins-3",
          "question": "Twenty coins laid edge to edge in a straight line measure 45.4 cm. Calculate the diameter of one coin in mm.",
          "modelAnswer": "45.4 cm = 454 mm, so diameter = 454 ÷ 20.\nDiameter = 22.7 mm.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Diameter of one coin",
                "value": 22.7,
                "unit": "mm",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Converts 45.4 cm to 454 mm and divides by 20",
                "sub": [
                  "454/20",
                  "45.4/20"
                ],
                "value": 454.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-coins-4",
          "question": "Suggest one precaution when measuring the stack.",
          "modelAnswer": "Keep the stack straight and vertical against the ruler (or use two set squares at the ends) and read at eye level to avoid parallax.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "measuring-instruments.p-best-method",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student needs the period of a pendulum to the nearest 0.01 s. Each swing takes about 1.5 s and her reaction time is about 0.2 s. Which method is best?",
      "options": [
        {
          "text": "Time one oscillation 30 times and use the fastest",
          "feedback": "Picking the fastest biases the result; and each single swing still carries a large reaction error."
        },
        {
          "text": "Time 30 oscillations once and divide by 15",
          "feedback": "Divide by the number of oscillations timed: 30, not 15."
        },
        {
          "text": "Time 30 oscillations three times, average, and divide by 30",
          "correct": true,
          "feedback": "Yes. Measuring multiples shrinks the reaction-time error per swing; repeating and averaging reduces random errors."
        },
        {
          "text": "Time one oscillation very carefully",
          "feedback": "A 0.2 s reaction error on a 1.5 s swing is about 13%."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-def-parallax",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define parallax error and describe how it can affect the reading of the volume in a measuring cylinder.",
      "modelAnswer": "Parallax error is an error in reading a scale caused by viewing the mark from an angle instead of directly in line with it.\nIf the eye is above the water surface the reading appears too high (below, too low), so the eye must be level with the bottom of the meniscus.",
      "form": "definition"
    },
    {
      "id": "measuring-instruments.p-short-zero-error",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A student uses a ruler to measure a matchstick. The left end of the match is at 1.2 cm and the right end at 5.8 cm. He records the length as 5.8 cm. Identify his mistake, give the correct length, and suggest how to avoid the error.",
      "modelAnswer": "He has read only the position of the right end and ignored that the match did not start at zero.\nThe correct length is 5.8 − 1.2 = 4.6 cm.\nHe should subtract the starting reading from the final reading (or line the end of the match up with the zero mark).",
      "form": "short"
    },
    {
      "id": "measuring-instruments.p-calc-paper-ream",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A ream of 500 sheets of printer paper is 5.0 cm thick. A printer can hold a stack up to 2.2 cm high. Calculate the thickness of one sheet in mm, and the maximum number of sheets the printer can hold.",
      "modelAnswer": "Thickness of one sheet = 5.0 cm ÷ 500 = 0.010 cm = 0.10 mm.\nMaximum number = 22 mm ÷ 0.10 mm.\nThe printer can hold 220 sheets.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Thickness of one sheet",
            "value": 0.1,
            "unit": "mm",
            "unitGiven": true
          },
          {
            "label": "Maximum number of sheets",
            "value": 220.0,
            "ecf": "22 / a1"
          }
        ],
        "method": [
          {
            "text": "Divides the thickness of the ream by 500 sheets",
            "sub": [
              "5/500",
              "50/500"
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-desc-plan-period",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to find the period of a pendulum as accurately as possible with a stopwatch, a stand and clamp, a metre rule and a fiducial marker. Include how you would reduce errors and process your readings.",
      "modelAnswer": "Clamp the pendulum firmly and place the fiducial marker (a pin or line) at the lowest point of the swing.\nDisplace the bob through a small angle and release it without pushing.\nStart the stopwatch as the bob passes the marker and time 20 complete oscillations, counting carefully (there and back is one oscillation).\nRepeat the timing at least twice more and calculate the average time for 20 oscillations.\nDivide the average time by 20 to get the period; timing many oscillations and averaging reduces the effect of reaction time and random errors.",
      "form": "descriptive"
    },
    {
      "id": "measuring-instruments.p-prac-vary-length",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student investigates how the length of a pendulum affects its period. Identify the independent and dependent variables, two variables to control, and a suitable range of lengths.",
      "modelAnswer": "The independent variable is the length of the pendulum, and the dependent variable is the period (or time for 20 oscillations).\nControl the mass of the bob and the size of the starting angle (keep it small).\nUse the same string type and the same stopwatch method throughout.\nUse at least five lengths over a wide range, for example 20 cm to 100 cm in 20 cm steps.",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-prac-evaluate",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Three students measure the diameter of a ball bearing. A uses a 30 cm ruler on one bearing; B lines up 10 bearings in a groove against a ruler; C uses one bearing between two set squares on a ruler. Evaluate their methods and say which is most accurate.",
      "modelAnswer": "A's method is least accurate: the bearing is small, so the 1 mm divisions give a large percentage error and the curved edges are hard to line up.\nC's set squares mark the edges of the bearing clearly, reducing errors in judging where it starts and ends, but one bearing still gives a small reading.\nB measures multiples: the total length of 10 bearings is read and divided by 10, so the reading error per bearing is ten times smaller.\nB's method is the most accurate (it could be improved further by using set squares at the ends of the row).",
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-st-light-gate",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A student measures how long a falling card takes to pass through a light gate. The card is 5.0 cm long. The electronic timer records the time for which the light beam is blocked.",
      "parts": [
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-light-gate-1",
          "question": "Suggest why a light gate is used instead of a stopwatch.",
          "modelAnswer": "The time to be measured is very short (a fraction of a second).\nA stopwatch would have a large reaction-time error compared with it, while the light gate starts and stops automatically.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-light-gate-2",
          "question": "The timer reads 0.025 s. Calculate the average speed of the card through the gate.",
          "modelAnswer": "Speed = distance ÷ time = 0.050 m ÷ 0.025 s.\nSo the average speed of the card is 2.0 m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Average speed",
                "value": 2.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses speed = distance ÷ time, with the length in metres: 0.050 ÷ 0.025",
                "eq": "speed",
                "sub": [
                  "0.05/0.025",
                  "5/0.025"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-light-gate-3",
          "question": "The student repeats the drop five times and gets 0.025, 0.026, 0.024, 0.031 and 0.025 s. Identify the anomalous result and suggest a cause.",
          "modelAnswer": "The anomalous result is 0.031 s, which is much larger than the others.\nThe card may have been dropped from a lower height (or tilted, or snagged) so it was moving more slowly through the gate.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "measuring-instruments.p-st-light-gate-4",
          "question": "Calculate the average time, ignoring the anomaly.",
          "modelAnswer": "Average = (0.025 + 0.026 + 0.024 + 0.025) ÷ 4 = 0.025 s.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Average time",
                "value": 0.025,
                "unit": "s"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "measuring-instruments.p-m-cylinder",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which instrument is used to measure the volume of a liquid?",
      "options": [
        {
          "text": "Measuring cylinder",
          "correct": true,
          "feedback": "Yes. Read the bottom of the meniscus at eye level."
        },
        {
          "text": "Newton meter",
          "feedback": "That measures force."
        },
        {
          "text": "Stopwatch",
          "feedback": "That measures time."
        },
        {
          "text": "Metre rule",
          "feedback": "That measures length."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-twenty",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A pendulum takes 32.0 s for 20 complete oscillations. What is its period?",
      "options": [
        {
          "text": "0.63 s",
          "feedback": "That's 20 ÷ 32.0, upside down."
        },
        {
          "text": "32.0 s",
          "feedback": "That's for 20 oscillations. Divide by 20."
        },
        {
          "text": "1.6 s",
          "correct": true,
          "feedback": "Yes. 32.0 ÷ 20 = 1.6 s."
        },
        {
          "text": "640 s",
          "feedback": "Divide, don't multiply."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-ruler",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A pencil lies along a ruler. Its tip is at the 2.0 cm mark and its other end is at the 9.5 cm mark. How long is the pencil?",
      "options": [
        {
          "text": "7.5 cm",
          "correct": true,
          "feedback": "Yes. 9.5 − 2.0 = 7.5 cm."
        },
        {
          "text": "11.5 cm",
          "feedback": "Subtract the readings, don't add them."
        },
        {
          "text": "2.0 cm",
          "feedback": "That's only where it starts."
        },
        {
          "text": "9.5 cm",
          "feedback": "The pencil starts at 2.0 cm, not zero: subtract."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-why-many",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why does a student time 20 swings of a pendulum instead of one?",
      "options": [
        {
          "text": "To make the swings bigger",
          "feedback": "Timing more swings doesn't change their size."
        },
        {
          "text": "To reduce the effect of her reaction time on the result",
          "correct": true,
          "feedback": "Yes. The same reaction error is spread over 20 swings."
        },
        {
          "text": "To make the pendulum swing faster",
          "feedback": "Timing doesn't change the pendulum."
        },
        {
          "text": "Because one swing cannot be timed at all",
          "feedback": "It can, but not accurately."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-marbles",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The water in a measuring cylinder rises from 30 cm³ to 42 cm³ when 6 identical marbles are added. What is the volume of one marble?",
      "options": [
        {
          "text": "12 cm³",
          "feedback": "That's all six marbles."
        },
        {
          "text": "7.0 cm³",
          "feedback": "That's 42 ÷ 6; first subtract the starting level."
        },
        {
          "text": "2.0 cm³",
          "correct": true,
          "feedback": "Yes. 12 cm³ ÷ 6 = 2.0 cm³."
        },
        {
          "text": "5.0 cm³",
          "feedback": "That's 30 ÷ 6."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-sheets",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A stack of 50 identical sheets of card is 4.0 mm thick. What is the thickness of one sheet?",
      "options": [
        {
          "text": "0.080 mm",
          "correct": true,
          "feedback": "Yes. 4.0 ÷ 50 = 0.080 mm."
        },
        {
          "text": "12.5 mm",
          "feedback": "That's 50 ÷ 4.0."
        },
        {
          "text": "0.80 mm",
          "feedback": "Check the decimal point: 4.0 ÷ 50."
        },
        {
          "text": "200 mm",
          "feedback": "Divide, don't multiply."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-parallax",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should a student's eye be placed to avoid parallax error when reading a measuring cylinder?",
      "options": [
        {
          "text": "Level with the bottom of the meniscus",
          "correct": true,
          "feedback": "Yes. Looking straight across at the meniscus avoids parallax."
        },
        {
          "text": "Above the cylinder, looking down",
          "feedback": "Viewing at an angle causes parallax error."
        },
        {
          "text": "Below the water level, looking up",
          "feedback": "Viewing at an angle causes parallax error."
        },
        {
          "text": "It doesn't matter where the eye is",
          "feedback": "The viewing angle changes the reading."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-record",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A stopwatch reads to 0.1 s. A student times 20 oscillations as 29.6 s. Which period is recorded most sensibly?",
      "options": [
        {
          "text": "1.48 s",
          "correct": true,
          "feedback": "Yes. 29.6 ÷ 20 = 1.48 s; timing 20 swings justifies the extra figure."
        },
        {
          "text": "29.6 s",
          "feedback": "That's the time for 20 oscillations."
        },
        {
          "text": "1.5 s",
          "feedback": "Rounding this much throws away precision the method achieved."
        },
        {
          "text": "1.480000 s",
          "feedback": "Far too many figures for a stopwatch reading to 0.1 s."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-three-times",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student times 10 oscillations three times: 15.2 s, 15.6 s and 15.4 s. What is the period?",
      "options": [
        {
          "text": "0.51 s",
          "feedback": "Divide by 10 (oscillations), not by 30."
        },
        {
          "text": "5.13 s",
          "feedback": "That divides 15.4 by 3; you've already averaged."
        },
        {
          "text": "15.4 s",
          "feedback": "That's for 10 oscillations."
        },
        {
          "text": "1.54 s",
          "correct": true,
          "feedback": "Yes. Average 15.4 s for 10 oscillations, so 1.54 s each."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-wire",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the most accurate way to find the diameter of a thin wire with a 30 cm ruler?",
      "options": [
        {
          "text": "Wind 5 loose turns and measure them",
          "feedback": "Loose turns leave gaps; and 5 turns still give a large error per turn."
        },
        {
          "text": "Wind 50 tight turns on a pencil, measure the coil length and divide by 50",
          "correct": true,
          "feedback": "Yes. Measuring multiples makes the reading error per turn tiny."
        },
        {
          "text": "Measure the wire's length and divide by 50",
          "feedback": "The length tells you nothing about its thickness."
        },
        {
          "text": "Measure one width of the wire carefully at eye level",
          "feedback": "The wire is far thinner than the ruler's divisions."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-m-light-gate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A trolley passes a point in about 0.25 s. Which is the best way to time this?",
      "options": [
        {
          "text": "A light gate connected to an electronic timer",
          "correct": true,
          "feedback": "Yes. It starts and stops automatically, with no reaction time."
        },
        {
          "text": "A stopwatch timing 20 different trolleys",
          "feedback": "Measuring multiples needs repeated identical events in one timing, not separate trolleys."
        },
        {
          "text": "A stopwatch, with the result repeated three times",
          "feedback": "Reaction time (about 0.2 s) is almost as long as the event itself."
        },
        {
          "text": "A wall clock with a second hand",
          "feedback": "Far too coarse for 0.25 s."
        }
      ]
    },
    {
      "id": "measuring-instruments.p-x-ruler",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "The diagram shows a pencil lying along a ruler. Record the length of the pencil.",
      "answer": 6.4,
      "tolerance": 0.05,
      "explanation": "The pencil runs from the 1.0 cm mark to the 7.4 cm mark, so its length is 7.4 − 1.0 = 6.4 cm. The ruler is marked in millimetres, so record the length to one decimal place in centimetres.",
      "form": "practical",
      "unit": "cm",
      "decimals": 1,
      "figure": {
        "alt": "A pencil lies along a ruler marked in centimetres and millimetres, from 0 cm to 9 cm. The left end of the pencil is at the 1 cm mark and the right end is at the 7.4 cm mark.",
        "panels": [
          {
            "type": "scene",
            "w": 274,
            "h": 104,
            "items": [
              {
                "poly": [
                  [
                    12,
                    46
                  ],
                  [
                    262,
                    46
                  ],
                  [
                    262,
                    84
                  ],
                  [
                    12,
                    84
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  20.0,
                  46,
                  20.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  20.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  22.6,
                  46,
                  22.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  25.2,
                  46,
                  25.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  27.8,
                  46,
                  27.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  30.4,
                  46,
                  30.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  33.0,
                  46,
                  33.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  35.6,
                  46,
                  35.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  38.2,
                  46,
                  38.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  40.8,
                  46,
                  40.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  43.400000000000006,
                  46,
                  43.400000000000006,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  46.0,
                  46,
                  46.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "1",
                "at": [
                  46.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  48.6,
                  46,
                  48.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  51.2,
                  46,
                  51.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  53.800000000000004,
                  46,
                  53.800000000000004,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  56.4,
                  46,
                  56.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  59.0,
                  46,
                  59.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  61.6,
                  46,
                  61.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  64.19999999999999,
                  46,
                  64.19999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  66.80000000000001,
                  46,
                  66.80000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  69.4,
                  46,
                  69.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  72.0,
                  46,
                  72.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "2",
                "at": [
                  72.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  74.6,
                  46,
                  74.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  77.2,
                  46,
                  77.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  79.8,
                  46,
                  79.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  82.4,
                  46,
                  82.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  85.0,
                  46,
                  85.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  87.60000000000001,
                  46,
                  87.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  90.2,
                  46,
                  90.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  92.8,
                  46,
                  92.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  95.39999999999999,
                  46,
                  95.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  98.0,
                  46,
                  98.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "3",
                "at": [
                  98.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  100.60000000000001,
                  46,
                  100.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  103.2,
                  46,
                  103.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  105.8,
                  46,
                  105.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  108.39999999999999,
                  46,
                  108.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  111.0,
                  46,
                  111.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  113.60000000000001,
                  46,
                  113.60000000000001,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  116.2,
                  46,
                  116.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  118.8,
                  46,
                  118.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  121.39999999999999,
                  46,
                  121.39999999999999,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  124.0,
                  46,
                  124.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "4",
                "at": [
                  124.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  126.6,
                  46,
                  126.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  129.2,
                  46,
                  129.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  131.8,
                  46,
                  131.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  134.4,
                  46,
                  134.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  137.0,
                  46,
                  137.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  139.6,
                  46,
                  139.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  142.2,
                  46,
                  142.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  144.8,
                  46,
                  144.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  147.4,
                  46,
                  147.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  150.0,
                  46,
                  150.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  150.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  152.6,
                  46,
                  152.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  155.20000000000002,
                  46,
                  155.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  157.79999999999998,
                  46,
                  157.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  160.4,
                  46,
                  160.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  163.0,
                  46,
                  163.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  165.6,
                  46,
                  165.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  168.20000000000002,
                  46,
                  168.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  170.79999999999998,
                  46,
                  170.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  173.4,
                  46,
                  173.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  176.0,
                  46,
                  176.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "6",
                "at": [
                  176.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  178.6,
                  46,
                  178.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  181.20000000000002,
                  46,
                  181.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  183.79999999999998,
                  46,
                  183.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  186.4,
                  46,
                  186.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  189.0,
                  46,
                  189.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  191.6,
                  46,
                  191.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  194.20000000000002,
                  46,
                  194.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  196.79999999999998,
                  46,
                  196.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  199.4,
                  46,
                  199.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  202.0,
                  46,
                  202.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "7",
                "at": [
                  202.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  204.6,
                  46,
                  204.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  207.20000000000002,
                  46,
                  207.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  209.79999999999998,
                  46,
                  209.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  212.4,
                  46,
                  212.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  215.0,
                  46,
                  215.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  217.6,
                  46,
                  217.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  220.20000000000002,
                  46,
                  220.20000000000002,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  222.79999999999998,
                  46,
                  222.79999999999998,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  225.4,
                  46,
                  225.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  228.0,
                  46,
                  228.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "8",
                "at": [
                  228.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  230.6,
                  46,
                  230.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  233.2,
                  46,
                  233.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  235.8,
                  46,
                  235.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  238.4,
                  46,
                  238.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  241.0,
                  46,
                  241.0,
                  55
                ],
                "thin": true
              },
              {
                "line": [
                  243.6,
                  46,
                  243.6,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  246.2,
                  46,
                  246.2,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  248.8,
                  46,
                  248.8,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  251.4,
                  46,
                  251.4,
                  51
                ],
                "thin": true
              },
              {
                "line": [
                  254.0,
                  46,
                  254.0,
                  60
                ],
                "thin": true
              },
              {
                "text": "9",
                "at": [
                  254.0,
                  78
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    46.0,
                    26
                  ],
                  [
                    212.4,
                    26
                  ],
                  [
                    212.4,
                    44
                  ],
                  [
                    46.0,
                    44
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  46.0,
                  18,
                  46.0,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  212.4,
                  18,
                  212.4,
                  46
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "cm",
                "at": [
                  258,
                  98
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-x-cylinder",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the volume of water in the measuring cylinder.",
      "answer": 36,
      "tolerance": 0.5,
      "explanation": "The bottom of the meniscus is level with the 36 cm³ mark (the diagram shows part of the scale; each small mark is 1 cm³). Read with your eye level with the bottom of the meniscus, and always give the unit.",
      "form": "practical",
      "unit": "cm³",
      "units": [
        "ml",
        "cm3"
      ],
      "figure": {
        "alt": "A measuring cylinder scaled from 20 to 50 cm³, with a mark every 1 cm³ and numbers every 5 cm³. The bottom of the water's meniscus is at 36 cm³.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 220,
            "items": [
              {
                "poly": [
                  [
                    70,
                    8
                  ],
                  [
                    70,
                    212
                  ],
                  [
                    130,
                    212
                  ],
                  [
                    130,
                    8
                  ]
                ]
              },
              {
                "poly": [
                  [
                    70,
                    212
                  ],
                  [
                    70,
                    99.6
                  ],
                  [
                    85,
                    102.6
                  ],
                  [
                    100,
                    103.6
                  ],
                  [
                    115,
                    102.6
                  ],
                  [
                    130,
                    99.6
                  ],
                  [
                    130,
                    212
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  70,
                  206.0,
                  86,
                  206.0
                ],
                "thin": true
              },
              {
                "text": "20",
                "at": [
                  64,
                  210.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  199.6,
                  78,
                  199.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  193.2,
                  78,
                  193.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  186.8,
                  78,
                  186.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  180.4,
                  78,
                  180.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  174.0,
                  86,
                  174.0
                ],
                "thin": true
              },
              {
                "text": "25",
                "at": [
                  64,
                  178.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  167.6,
                  78,
                  167.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  161.2,
                  78,
                  161.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  154.8,
                  78,
                  154.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  148.4,
                  78,
                  148.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  142.0,
                  86,
                  142.0
                ],
                "thin": true
              },
              {
                "text": "30",
                "at": [
                  64,
                  146.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  135.60000000000002,
                  78,
                  135.60000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  129.2,
                  78,
                  129.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  122.8,
                  78,
                  122.8
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  116.4,
                  78,
                  116.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  110.0,
                  86,
                  110.0
                ],
                "thin": true
              },
              {
                "text": "35",
                "at": [
                  64,
                  114.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  103.6,
                  78,
                  103.6
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  97.2,
                  78,
                  97.2
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  90.80000000000001,
                  78,
                  90.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  84.4,
                  78,
                  84.4
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  78.0,
                  86,
                  78.0
                ],
                "thin": true
              },
              {
                "text": "40",
                "at": [
                  64,
                  82.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  71.60000000000002,
                  78,
                  71.60000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  65.20000000000002,
                  78,
                  65.20000000000002
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  58.79999999999998,
                  78,
                  58.79999999999998
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  52.39999999999998,
                  78,
                  52.39999999999998
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  46.0,
                  86,
                  46.0
                ],
                "thin": true
              },
              {
                "text": "45",
                "at": [
                  64,
                  50.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  70,
                  39.599999999999994,
                  78,
                  39.599999999999994
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  33.19999999999999,
                  78,
                  33.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  26.80000000000001,
                  78,
                  26.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  20.400000000000006,
                  78,
                  20.400000000000006
                ],
                "thin": true
              },
              {
                "line": [
                  70,
                  14.0,
                  86,
                  14.0
                ],
                "thin": true
              },
              {
                "text": "50",
                "at": [
                  64,
                  18.0
                ],
                "anchor": "end"
              },
              {
                "text": "cm³",
                "at": [
                  138,
                  18
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-x-stopwatch",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A student times 10 complete oscillations of a pendulum. The stopwatch shows the reading in the diagram. Calculate the period of the pendulum.",
      "answer": 1.584,
      "tolerance": 0.006,
      "explanation": "The time for 10 oscillations is 15.84 s, so the period is 15.84 ÷ 10 = 1.584 s, which can be given as 1.58 s. Give 3 or 4 significant figures, matching the stopwatch reading.",
      "form": "practical",
      "unit": "s",
      "sigFigs": [
        3,
        4
      ],
      "figure": {
        "alt": "A digital stopwatch display reading 00:15.84 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "00:15.84",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-x-heading",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student records the time for 10 oscillations of a pendulum in a table. Which is the best heading for that column?",
      "options": [
        {
          "text": "s",
          "feedback": "A heading needs the quantity as well as the unit."
        },
        {
          "text": "10 oscillations / time",
          "feedback": "That puts the quantity and unit the wrong way round, and gives no unit."
        },
        {
          "text": "time for 10 oscillations",
          "feedback": "The unit is missing: it belongs in the heading, not with every number."
        },
        {
          "text": "time for 10 oscillations / s",
          "correct": true,
          "feedback": "Yes. The syllabus convention is the quantity, a solidus (/), then the unit."
        }
      ],
      "form": "practical"
    },
    {
      "id": "measuring-instruments.p-x-sheets",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student measures the thickness of different numbers of sheets of paper from the same packet. Plot thickness against number of sheets, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          1.9
        ],
        [
          40,
          4.0
        ],
        [
          60,
          6.1
        ],
        [
          80,
          7.9
        ],
        [
          100,
          10.0
        ]
      ],
      "x": {
        "label": "number of sheets",
        "max": 100,
        "step": 20
      },
      "y": {
        "label": "thickness / mm",
        "max": 12,
        "step": 2
      },
      "gradientMeaning": "the thickness of one sheet of paper",
      "explanation": "The points lie close to a straight line through the origin, so thickness is proportional to the number of sheets. The best-fit gradient is about 0.101 mm per sheet: each extra sheet adds this thickness. Using many sheets (measuring multiples) gives a far more accurate value than measuring one sheet.",
      "form": "practical",
      "table": [
        [
          "20",
          "1.9"
        ],
        [
          "40",
          "4.0"
        ],
        [
          "60",
          "6.1"
        ],
        [
          "80",
          "7.9"
        ],
        [
          "100",
          "10.0"
        ]
      ],
      "gradientUnit": "mm"
    },
    {
      "id": "measuring-instruments.p-x-average-period",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A student times 10 oscillations three times: 15.2 s, 15.6 s and 15.4 s. Calculate the period of the pendulum to a suitable number of significant figures.",
      "answer": 1.54,
      "tolerance": 0.005,
      "explanation": "The average time for 10 oscillations is (15.2 + 15.6 + 15.4) ÷ 3 = 15.4 s, so the period is 15.4 ÷ 10 = 1.54 s. The readings have 3 significant figures, so give 3 significant figures.",
      "form": "practical",
      "unit": "s",
      "sigFigs": [
        3,
        3
      ]
    },
    {
      "id": "measuring-instruments.p-d-eyes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows three positions, A, B and C, for a student's eye when reading a measuring cylinder. Which position gives the correct reading?",
      "options": [
        {
          "text": "A",
          "feedback": "Looking down from above gives a parallax error."
        },
        {
          "text": "C",
          "feedback": "Looking up from below gives a parallax error."
        },
        {
          "text": "B",
          "correct": true,
          "feedback": "Yes. The eye level with the bottom of the meniscus avoids parallax error."
        },
        {
          "text": "Any of them, as long as the cylinder is upright",
          "feedback": "The eye must be level with the meniscus."
        }
      ],
      "figure": {
        "alt": "A measuring cylinder of water with three eye positions: A above the water surface, B level with the bottom of the meniscus, C below it. Dashed lines show each line of sight to the meniscus.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 180,
            "items": [
              {
                "poly": [
                  [
                    120,
                    20
                  ],
                  [
                    120,
                    170
                  ],
                  [
                    170,
                    170
                  ],
                  [
                    170,
                    20
                  ]
                ]
              },
              {
                "poly": [
                  [
                    120,
                    170
                  ],
                  [
                    120,
                    86
                  ],
                  [
                    135,
                    90
                  ],
                  [
                    155,
                    90
                  ],
                  [
                    170,
                    86
                  ],
                  [
                    170,
                    170
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "circle": [
                  40,
                  40,
                  7
                ]
              },
              {
                "circle": [
                  40,
                  90,
                  7
                ]
              },
              {
                "circle": [
                  40,
                  140,
                  7
                ]
              },
              {
                "line": [
                  48,
                  42,
                  140,
                  90
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  48,
                  90,
                  140,
                  90
                ],
                "dashed": true,
                "thin": true
              },
              {
                "line": [
                  48,
                  138,
                  140,
                  90
                ],
                "dashed": true,
                "thin": true
              },
              {
                "text": "A",
                "at": [
                  24,
                  44
                ],
                "anchor": "end"
              },
              {
                "text": "B",
                "at": [
                  24,
                  94
                ],
                "anchor": "end"
              },
              {
                "text": "C",
                "at": [
                  24,
                  144
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "measuring-instruments.p-d-coins-scale",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the height of stacks of identical coins. Choose suitable scales, plot height against number of coins, draw the line of best fit and find its gradient.",
      "points": [
        [
          5,
          9.5
        ],
        [
          10,
          19.0
        ],
        [
          15,
          28.6
        ],
        [
          20,
          38.0
        ],
        [
          25,
          47.4
        ]
      ],
      "x": {
        "label": "number of coins",
        "max": 30,
        "step": 5
      },
      "y": {
        "label": "height / mm",
        "max": 50,
        "step": 10
      },
      "gradientMeaning": "the thickness of one coin",
      "explanation": "Suitable scales are 5 coins and 10 mm per large square, so the points use more than half the grid each way. The gradient, about 1.9 mm per coin, is the thickness of one coin.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          2,
          5,
          10
        ],
        "y": [
          5,
          10,
          20
        ],
        "squares": [
          6,
          5
        ]
      },
      "table": [
        [
          "5",
          "9.5"
        ],
        [
          "10",
          "19.0"
        ],
        [
          "15",
          "28.6"
        ],
        [
          "20",
          "38.0"
        ],
        [
          "25",
          "47.4"
        ]
      ],
      "gradientUnit": "mm"
    },
    {
      "id": "measuring-instruments.p-d-read-stack",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Use the graph to find the thickness of 65 sheets of paper.",
      "answer": 6.5,
      "tolerance": 0.2,
      "explanation": "Go up from 65 sheets to the line and across to the thickness axis: 6.5 mm.",
      "form": "diagram",
      "unit": "mm",
      "figure": {
        "alt": "Graph of thickness against number of sheets: a straight line from (0, 0 mm) to (100 sheets, 10 mm).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "number of sheets",
              "max": 110,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100
              ]
            },
            "y": {
              "label": "thickness / mm",
              "max": 11,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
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
                    100,
                    10
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "measuring-instruments.p-d-oscillations-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student times different numbers of oscillations of a pendulum. Choose suitable scales, plot time against number of oscillations, draw the line of best fit and find its gradient.",
      "points": [
        [
          5,
          7.1
        ],
        [
          10,
          14.3
        ],
        [
          15,
          21.2
        ],
        [
          20,
          28.5
        ],
        [
          25,
          35.4
        ]
      ],
      "x": {
        "label": "number of oscillations",
        "max": 30,
        "step": 5
      },
      "y": {
        "label": "time / s",
        "max": 50,
        "step": 10
      },
      "gradientMeaning": "the period of the pendulum",
      "explanation": "Suitable scales are 5 oscillations and 10 s per large square. The gradient, about 1.42 s per oscillation, is the period. Using the gradient of many readings gives a more reliable period than one timing.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          2,
          5,
          10
        ],
        "y": [
          5,
          10,
          20
        ],
        "squares": [
          6,
          5
        ]
      },
      "table": [
        [
          "5",
          "7.1"
        ],
        [
          "10",
          "14.3"
        ],
        [
          "15",
          "21.2"
        ],
        [
          "20",
          "28.5"
        ],
        [
          "25",
          "35.4"
        ]
      ],
      "gradientUnit": "s"
    },
  ],
  // practice-bank:end
};
