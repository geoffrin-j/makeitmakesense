import type { Topic } from "../../schema";

export const sensors: Topic = {
  id: "sensors",
  title: "Sensors",
  summary: "Your phone knows when you rotate it, and street lights switch on at dusk. What sensors are, what each one measures, and how to choose the right one.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You turn your phone sideways and the video rotates to fill the screen."],
      question: {
        kind: "mcq",
        id: "sensors.phone",
        question: "Which sensor detected the movement?",
        options: [
          { text: "An accelerometer", correct: true, feedback: "Yes. It measures acceleration and the direction of movement or tilt." },
          { text: "A light sensor", feedback: "A light sensor measures brightness, not movement." },
          { text: "A proximity sensor", feedback: "That detects how close something is, e.g. your ear during a call." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **sensor** is an input device that measures a physical property of its surroundings and sends the data to a computer or microprocessor. Sensors are used to **monitor** (record readings) and to **control** (readings trigger an action).",
        "Most sensors produce an analogue signal, which is converted to digital (by an analogue-to-digital converter, ADC) so the computer can process it.",
      ],
    },
    {
      type: "name-it",
      term: "Sensors on the syllabus",
      statement: "Acoustic (sound), accelerometer (acceleration, movement, tilt), flow (rate of flow of a liquid or gas), gas (level of a gas, e.g. CO₂), humidity (water vapour in the air), infra-red (infra-red radiation, e.g. body heat, a broken beam), level (how full a tank is), light (brightness), magnetic field, moisture (water in soil), pH (acidity), pressure, proximity (how close an object is), temperature.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sensors.soil",
        question: "A smart irrigation system waters plants only when the soil is dry. Which sensor does it use?",
        options: [
          { text: "A moisture sensor", correct: true, feedback: "Yes. It measures how much water is in the soil." },
          { text: "A humidity sensor", feedback: "Humidity is water vapour in the air, not water in the soil." },
          { text: "A level sensor", feedback: "A level sensor measures how full a container is." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A burglar alarm must detect a person walking into a dark room."],
      question: {
        kind: "mcq",
        id: "sensors.burglar",
        question: "Which sensor is the most suitable?",
        options: [
          { text: "Infra-red: it detects the body heat (infra-red radiation) of a person, even in the dark", correct: true, feedback: "Yes. Infra-red (motion) sensors are standard in alarm systems." },
          { text: "Light, because people switch lights on", feedback: "A burglar may not switch a light on; infra-red works in the dark." },
          { text: "Temperature", feedback: "One person barely changes the room temperature; infra-red detects their body heat directly." },
          { text: "Humidity", feedback: "Humidity doesn't change noticeably when someone enters." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Matching sensors to uses: street lights (light), a car's parking aid (proximity), a smart thermostat (temperature), a fish tank (pH, temperature), a fuel tank gauge (level), a car-park barrier (magnetic field or pressure), a fire alarm (gas or temperature), a fitness tracker (accelerometer), a water meter (flow), a security camera triggering on noise (acoustic).",
      ],
    },
    {
      type: "explain-it",
      id: "sensors.teach",
      prompt: "Teach it: explain what a sensor is, and choose a sensor for a greenhouse that must open its windows when it gets too humid. Say why.",
      modelAnswer:
        "A sensor is an input device that measures a physical property (such as temperature or light) and sends the readings to a microprocessor or computer. For the greenhouse, a humidity sensor is most suitable, because it measures the amount of water vapour in the air; when the reading is above a set level, the microprocessor can send a signal to an actuator to open the windows.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "sensors.exam-fuel",
          question: "Which sensor would measure how much fuel is in a car's tank?",
          options: [
            { text: "Level", correct: true, feedback: "Yes. A level sensor measures how full a container is." },
            { text: "Flow", feedback: "Flow measures how fast fuel is moving through a pipe." },
            { text: "Pressure", feedback: "Pressure could be used indirectly, but a level sensor measures the fuel level." },
            { text: "pH", feedback: "pH measures acidity." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "sensors.exam-define",
          question: "State what is meant by a sensor and the purpose of sensors. [2]",
          modelAnswer: "A sensor is an input device that measures a physical property of its environment.\nIts purpose is to capture data (readings) to send to a computer, to monitor or control a process.",
        },
        {
          format: "structured",
          kind: "written",
          id: "sensors.exam-choose",
          question: "A factory uses a robot arm that must stop if a worker comes too close. Identify the most suitable sensor and give a reason. [2]",
          modelAnswer: "A proximity sensor (or infra-red sensor).\nIt detects how close an object or person is, so the robot can stop when someone is too near.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Sensor", meaning: "An input device that measures a physical property and sends the data to a computer or microprocessor." },
      ],
      points: [
        "Acoustic: sound. Accelerometer: acceleration/tilt. Flow: rate of flow. Gas: gas levels. Humidity: water vapour in air.",
        "Infra-red: IR radiation (body heat, broken beam). Level: how full. Light: brightness. Magnetic field: metal objects, e.g. cars.",
        "Moisture: water in soil/materials. pH: acidity. Pressure: force, e.g. weight on a pad. Proximity: closeness. Temperature.",
        "Analogue readings are converted to digital (ADC) before processing.",
      ],
      mistakes: [
        "Don't confuse humidity (air) with moisture (soil).",
        "Don't say a sensor makes decisions: the microprocessor does.",
      ],
      examTips: [
        "Name the sensor and say what it measures in that context.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sensors.p-street",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Street lights switch on automatically when it gets dark. Which sensor is used?",
      "options": [
        {
          "text": "Acoustic",
          "feedback": "Acoustic detects sound."
        },
        {
          "text": "Light",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Temperature",
          "feedback": "Temperature doesn't show whether it is dark."
        },
        {
          "text": "Proximity",
          "feedback": "Proximity detects how close objects are."
        }
      ]
    },
    {
      "id": "sensors.p-def-sensor",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a sensor.",
      "modelAnswer": "An input device that measures a physical property of its surroundings and sends the data to a computer.",
      "form": "definition"
    },
    {
      "id": "sensors.p-g-sensors",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show the most suitable sensor.",
      "columns": [
        "Temperature",
        "Moisture",
        "Light"
      ],
      "rows": [
        {
          "label": "Switching on a heater when a room is cold",
          "answer": [
            0
          ]
        },
        {
          "label": "Watering plants when the soil is dry",
          "answer": [
            1
          ]
        },
        {
          "label": "Opening blinds when it gets bright",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Heating needs temperature; dry soil needs moisture; brightness needs light.",
      "form": "table"
    },
    {
      "id": "sensors.p-st-greenhouse",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A greenhouse uses sensors and a microprocessor to keep conditions right for the plants.",
      "parts": [
        {
          "kind": "grid",
          "id": "sensors.p-st-greenhouse-1",
          "question": "Tick (✓) one box in each row to show the sensor used to measure each condition.",
          "columns": [
            "Humidity",
            "Light",
            "Temperature"
          ],
          "rows": [
            {
              "label": "How warm the air is",
              "answer": [
                2
              ]
            },
            {
              "label": "How much water vapour is in the air",
              "answer": [
                0
              ]
            },
            {
              "label": "How bright it is",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Warmth: temperature. Water vapour in the air: humidity. Brightness: light.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "sensors.p-st-greenhouse-2",
          "question": "State the type of device that opens the windows when the microprocessor sends a signal.",
          "modelAnswer": "An actuator.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sensors.p-st-greenhouse-3",
          "question": "Give one reason why the sensor readings must be converted from analogue to digital.",
          "modelAnswer": "The microprocessor can only process digital (binary) data.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "sensors.p-g-sensors2",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show the most suitable sensor.",
      "columns": [
        "Proximity",
        "Accelerometer",
        "pH",
        "Flow"
      ],
      "rows": [
        {
          "label": "Checking the acidity of water in a swimming pool",
          "answer": [
            2
          ]
        },
        {
          "label": "Counting steps in a fitness tracker",
          "answer": [
            1
          ]
        },
        {
          "label": "A car's parking aid",
          "answer": [
            0
          ]
        },
        {
          "label": "Measuring how fast water moves through a pipe",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Acidity: pH. Steps (movement): accelerometer. Parking aid: proximity. Water through a pipe: flow.",
      "form": "table"
    },
    {
      "id": "sensors.p-short-analogue",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A temperature sensor produces an analogue signal. Explain why this must be converted before the microprocessor can use it.",
      "modelAnswer": "The microprocessor can only process digital (binary) data.\nAn analogue-to-digital converter (ADC) turns the continuous reading into a digital value.",
      "form": "short"
    },
    {
      "id": "sensors.p-desc-alarm",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how sensors and a microprocessor could be used in a burglar alarm.",
      "modelAnswer": "An infra-red (or pressure / acoustic) sensor sends readings to the microprocessor.\nThe microprocessor compares each reading with a stored value (e.g. whether movement or a sound is detected).\nIf the reading is outside the set value, the microprocessor sends a signal to an actuator to sound the alarm (and the process repeats continuously).",
      "form": "descriptive"
    },
    {
      "id": "sensors.p-st-smart-home",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A smart home system controls heating and lighting automatically.",
      "parts": [
        {
          "kind": "grid",
          "id": "sensors.p-st-smart-home-1",
          "question": "Tick (✓) one box in each row to show the most suitable sensor.",
          "columns": [
            "Temperature",
            "Light",
            "Infra-red"
          ],
          "rows": [
            {
              "label": "Switch the hall light on when someone walks in",
              "answer": [
                2
              ]
            },
            {
              "label": "Turn the heating off when it is warm enough",
              "answer": [
                0
              ]
            },
            {
              "label": "Close the curtains when it gets dark",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "A person walking in: infra-red (motion). Warm enough: temperature. Dark: light.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "sensors.p-st-smart-home-2",
          "question": "Describe how the heating is controlled using the temperature sensor and a microprocessor.",
          "modelAnswer": "The sensor sends temperature readings to the microprocessor (after analogue-to-digital conversion).\nThe microprocessor compares each reading with the preset temperature.\nIf it is below the preset value, it sends a signal to turn the heater on; if above, to turn it off (and this repeats continuously).",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "sensors.p-st-smart-home-3",
          "question": "State the type of output device that opens and closes the curtains.",
          "modelAnswer": "An actuator (a motor).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
