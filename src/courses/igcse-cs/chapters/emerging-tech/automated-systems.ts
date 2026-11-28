import type { Topic } from "../../schema";

export const automatedSystems: Topic = {
  id: "automated-systems",
  title: "Automated systems",
  summary: "A greenhouse that waters itself, traffic lights that react to queues, a car that brakes on its own. How sensors, microprocessors and actuators work together, and the pros and cons.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A farmer's greenhouse opens its windows when it gets too hot, and closes them when it cools, even when no one is there."],
      question: {
        kind: "mcq",
        id: "automated-systems.greenhouse",
        question: "What three kinds of component make that happen?",
        options: [
          { text: "A sensor, a microprocessor and an actuator", correct: true, feedback: "Yes. The sensor measures, the microprocessor decides, the actuator acts." },
          { text: "A keyboard, a monitor and a printer", feedback: "No one is typing; the system senses and acts by itself." },
          { text: "A router, a NIC and a cable", feedback: "Those are network hardware; this is an automated control system." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Automated system",
      statement: "In an automated system, sensors take readings and send them to a microprocessor. The microprocessor compares each reading with a stored (preset) value. If action is needed, it sends a signal to an actuator, which carries out the action. This repeats continuously.",
    },
    {
      type: "visual",
      visual: "automated-greenhouse",
      caption: "Change the outside temperature and the preset value. Watch the microprocessor decide and the actuator act.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "automated-systems.compare",
        question: "The preset temperature is 28 °C. The sensor reads 31 °C. What does the microprocessor do?",
        options: [
          { text: "Sends a signal to the actuator (a motor) to open the windows", correct: true, feedback: "Yes. 31 is above 28, so it acts to cool the greenhouse." },
          { text: "Nothing, because the sensor is broken", feedback: "31 °C is a valid reading; it is above the preset value." },
          { text: "Turns the sensor off", feedback: "The sensor keeps measuring; the system loops continuously." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Scenarios on the syllabus: **industry** (production lines, chemical plants), **transport** (self-driving cars, automatic trains, traffic lights), **agriculture** (irrigation, greenhouses, livestock feeding), **weather** (automatic weather stations), **gaming** (motion sensors, haptic feedback), **lighting** (street lights, smart homes) and **science** (automated experiments, monitoring).",
        "Advantages: faster and more accurate than humans; work 24/7 without tiring; safer in dangerous conditions; can reduce running costs (e.g. energy, labour). Disadvantages: expensive to set up and maintain; can go wrong if a sensor fails or is badly calibrated; vulnerable to hacking if connected to a network; may cause unemployment; can't cope with situations they weren't programmed for.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"in an automated system, the sensor decides whether to turn the heater on.\""],
      question: {
        kind: "mcq",
        id: "automated-systems.decide",
        question: "What is wrong?",
        options: [
          { text: "The sensor only measures; the microprocessor compares the reading and decides", correct: true, feedback: "Yes. Sensors don't make decisions." },
          { text: "Nothing: sensors decide", feedback: "Sensors are input devices; decisions are made by the microprocessor." },
          { text: "The actuator decides", feedback: "The actuator acts on the microprocessor's signal." },
          { text: "A human must decide", feedback: "In an automated system no human is needed." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "automated-systems.teach",
      prompt: "Teach it: describe how an automatic irrigation system for a farm uses sensors, a microprocessor and actuators.",
      modelAnswer:
        "Moisture sensors in the soil take readings continuously and send them to the microprocessor (converted from analogue to digital). The microprocessor compares each reading with a preset value. If the soil is too dry (the reading is below the preset value), it sends a signal to an actuator that opens a valve or turns on a pump, so water is supplied. When the reading reaches the preset value, it sends a signal to close the valve. The process repeats continuously.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "automated-systems.exam-role",
          question: "In an automated system, what is the role of the microprocessor?",
          options: [
            { text: "To compare the sensor readings with stored values and decide what action to take", correct: true, feedback: "Yes." },
            { text: "To measure the temperature", feedback: "That's the sensor's job." },
            { text: "To move the windows", feedback: "That's the actuator's job." },
            { text: "To display the readings to a user", feedback: "Not needed for automation; it decides on actions." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "automated-systems.exam-advantages",
          question: "Give two advantages of using an automated system in a factory. [2]",
          modelAnswer: "It can work 24 hours a day without breaks, increasing output.\nIt is more accurate and consistent than people (and safer in dangerous conditions).",
        },
        {
          format: "structured",
          kind: "written",
          id: "automated-systems.exam-disadvantages",
          question: "Give two disadvantages of automated systems. [2]",
          modelAnswer: "They are expensive to set up and maintain.\nIf a sensor fails, wrong actions may be taken (or they can be hacked, may cause unemployment).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Automated system", meaning: "A system that uses sensors, a microprocessor and actuators to operate without human involvement." },
      ],
      points: [
        "Sensor → reading → (ADC) → microprocessor compares with preset value → signal to actuator → action; repeats continuously.",
        "Scenarios: industry, transport, agriculture, weather, gaming, lighting, science.",
        "Advantages: fast, accurate, 24/7, safer, can cut costs.",
        "Disadvantages: expensive, sensor faults, hacking risk, unemployment, can't handle unexpected situations.",
      ],
      mistakes: [
        "Don't say the sensor controls anything: it only measures.",
        "Don't forget \"repeats continuously\" in a description.",
      ],
      examTips: [
        "Name the actual sensor and actuator for the scenario (moisture sensor, valve).",
        "Advantages and disadvantages must suit the scenario given.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "automated-systems.p-actuator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In an automated system, which component carries out the physical action, such as opening a valve?",
      "options": [
        {
          "text": "A microprocessor",
          "feedback": "The microprocessor decides and sends the signal."
        },
        {
          "text": "An actuator",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A router",
          "feedback": "A router sends network data."
        },
        {
          "text": "A sensor",
          "feedback": "A sensor measures."
        }
      ]
    },
    {
      "id": "automated-systems.p-short-adv",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two advantages of automated traffic lights that respond to the number of cars waiting.",
      "modelAnswer": "They reduce waiting times and traffic jams, because the lights change according to the traffic.\nThey work 24 hours a day without a person controlling them (and reduce fuel use and pollution).",
      "form": "short"
    },
    {
      "id": "automated-systems.p-desc-lights",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how sensors, a microprocessor and actuators are used to switch street lights on automatically.",
      "modelAnswer": "A light sensor measures the light level and sends readings to the microprocessor.\nThe microprocessor compares each reading with a preset value.\nIf it is too dark, it sends a signal to the actuator (switch) to turn the lights on (and this repeats continuously).",
      "form": "descriptive"
    },
    {
      "id": "automated-systems.p-g-roles",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show which component does each job in an automated system.",
      "columns": [
        "Sensor",
        "Microprocessor",
        "Actuator"
      ],
      "rows": [
        {
          "label": "Measures the temperature",
          "answer": [
            0
          ]
        },
        {
          "label": "Compares a reading with a stored value",
          "answer": [
            1
          ]
        },
        {
          "label": "Opens a window",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Sensors measure, the microprocessor compares and decides, actuators act.",
      "form": "table"
    },
    {
      "id": "automated-systems.p-loop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does an automated system keep taking sensor readings after it has acted?",
      "options": [
        {
          "text": "To use up the sensor's battery",
          "feedback": "That isn't the reason."
        },
        {
          "text": "Because the actuator asks for readings",
          "feedback": "The microprocessor controls the loop."
        },
        {
          "text": "It doesn't: it stops after one action",
          "feedback": "Automated systems loop continuously."
        },
        {
          "text": "Conditions keep changing, so it must keep monitoring and adjusting",
          "correct": true,
          "feedback": "Yes. The process repeats continuously."
        }
      ]
    },
    {
      "id": "automated-systems.p-def-automated",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an automated system.",
      "modelAnswer": "A system that uses sensors, microprocessors and actuators to carry out a process without human involvement.",
      "form": "definition"
    },
    {
      "id": "automated-systems.p-desc-irrigation",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how an automated irrigation system on a farm works.",
      "modelAnswer": "Moisture sensors measure the amount of water in the soil and send readings to the microprocessor.\nThe readings are converted from analogue to digital.\nThe microprocessor compares each reading with a preset value; if the soil is too dry it sends a signal to an actuator to open a valve (or switch on a pump).\nWhen the moisture reaches the preset value, the valve is closed, and the process repeats continuously.",
      "form": "descriptive"
    },
    {
      "id": "automated-systems.p-g-scenarios",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show the most suitable sensor for each automated system.",
      "columns": [
        "Light",
        "Infra-red",
        "Moisture",
        "Level"
      ],
      "rows": [
        {
          "label": "Automatic doors in a supermarket",
          "answer": [
            1
          ]
        },
        {
          "label": "Watering a football pitch when the grass is dry",
          "answer": [
            2
          ]
        },
        {
          "label": "Stopping a water tank from overflowing",
          "answer": [
            3
          ]
        },
        {
          "label": "Switching on car headlights at dusk",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Doors: infra-red detects people. Dry grass: moisture. Tank: level. Headlights at dusk: light.",
      "form": "table"
    },
    {
      "id": "automated-systems.p-st-factory",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A chemical factory uses an automated system to keep a tank of liquid at 60 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "automated-systems.p-st-factory-1",
          "question": "Describe how the system keeps the liquid at 60 °C.",
          "modelAnswer": "A temperature sensor measures the liquid's temperature and sends readings to the microprocessor.\nThe microprocessor compares each reading with 60 °C.\nIf it is below 60 °C it sends a signal to switch the heater on; if above, it switches it off (repeating continuously).",
          "marks": 3
        },
        {
          "kind": "grid",
          "id": "automated-systems.p-st-factory-2",
          "question": "Tick (✓) one box in each row to show whether each is an advantage or disadvantage of the system.",
          "columns": [
            "Advantage",
            "Disadvantage"
          ],
          "rows": [
            {
              "label": "It responds faster than a human",
              "answer": [
                0
              ]
            },
            {
              "label": "A faulty sensor could cause the liquid to overheat",
              "answer": [
                1
              ]
            },
            {
              "label": "Workers don't need to be near hot, dangerous chemicals",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Speed and safety are advantages; dependence on sensors working correctly is a disadvantage.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "automated-systems.p-st-factory-3",
          "question": "State why the sensor's readings must be converted before the microprocessor can use them.",
          "modelAnswer": "The sensor produces analogue data, and the microprocessor can only process digital data.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "automated-systems.p-gaming",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A games console detects how a player moves and makes the controller vibrate when they are hit. Which pair is correct?",
      "options": [
        {
          "text": "pH sensor and heater",
          "feedback": "Unrelated to gaming."
        },
        {
          "text": "Vibration motor (sensor) and accelerometer (actuator)",
          "feedback": "That's the wrong way round."
        },
        {
          "text": "Accelerometer (sensor) and vibration motor (actuator)",
          "correct": true,
          "feedback": "Yes. The accelerometer detects movement; the motor gives haptic feedback."
        },
        {
          "text": "Light sensor and speaker",
          "feedback": "Neither detects movement or vibrates."
        }
      ]
    },
    {
      "id": "automated-systems.p-short-dis",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain two disadvantages of using automated systems for weather stations in remote places.",
      "modelAnswer": "If a sensor fails or is damaged, incorrect readings may be recorded, and it may not be noticed for some time.\nThey are expensive to set up and maintain in remote locations (and need a power supply and communication link).",
      "form": "short"
    },
    {
      "id": "automated-systems.p-g-areas",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show which area each automated system belongs to.",
      "columns": [
        "Transport",
        "Agriculture",
        "Science",
        "Lighting"
      ],
      "rows": [
        {
          "label": "A driverless train",
          "answer": [
            0
          ]
        },
        {
          "label": "Feeding livestock at set times",
          "answer": [
            1
          ]
        },
        {
          "label": "Recording results of a long experiment overnight",
          "answer": [
            2
          ]
        },
        {
          "label": "Turning street lights on at dusk",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Trains: transport. Livestock: agriculture. Experiments: science. Street lights: lighting.",
      "form": "table"
    },
    {
      "id": "automated-systems.p-st-greenhouse",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A greenhouse uses an automated system to control temperature and humidity.",
      "parts": [
        {
          "kind": "grid",
          "id": "automated-systems.p-st-greenhouse-1",
          "question": "Tick (✓) one box in each row to show whether each device is a sensor or an actuator in this system.",
          "columns": [
            "Sensor",
            "Actuator"
          ],
          "rows": [
            {
              "label": "Humidity sensor",
              "answer": [
                0
              ]
            },
            {
              "label": "Motor that opens the windows",
              "answer": [
                1
              ]
            },
            {
              "label": "Water sprinkler valve",
              "answer": [
                1
              ]
            },
            {
              "label": "Temperature sensor",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Humidity and temperature sensors measure; the motor and valve act.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "automated-systems.p-st-greenhouse-2",
          "question": "Describe how the system controls the humidity.",
          "modelAnswer": "The humidity sensor sends readings to the microprocessor, which compares them with a preset range.\nIf the humidity is too low, the microprocessor signals an actuator to open the sprinkler valve (or mister).\nIf it is too high, it signals the motor to open the windows; the readings are taken continuously.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "automated-systems.p-st-greenhouse-3",
          "question": "Give one disadvantage of the automated system for the grower.",
          "modelAnswer": "It is expensive to set up and maintain (or a sensor fault could damage the crop).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
