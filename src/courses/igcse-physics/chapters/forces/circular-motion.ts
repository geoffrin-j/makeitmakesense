import type { Topic } from "../../schema";

export const circularMotion: Topic = {
  id: "circular-motion",
  title: "Motion in a circle",
  summary: "Extended. Swing a ball on a string and let go: it flies off in a straight line. Circles need a force pointing inwards.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You whirl a ball on a string in a horizontal circle above your head. Suddenly the string snaps."],
      question: {
        kind: "mcq",
        id: "circular-motion.snap",
        question: "Which way does the ball go?",
        options: [
          { text: "In a straight line, along the direction it was moving at that instant", correct: true, feedback: "Yes. With the inward pull gone, nothing changes its direction: Newton's first law." },
          { text: "Straight outwards, away from the centre", feedback: "There's no outward force. It simply carries on in the direction it was already moving: along the tangent." },
          { text: "It keeps going round in a circle", feedback: "Moving in a circle needs a force towards the centre. With the string broken, the circle ends." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a circle, the direction of motion keeps changing, so the velocity keeps changing, even at a steady speed. A changing velocity needs a resultant force.",
        "That force acts **perpendicular to the motion, towards the centre** of the circle. The string's tension provides it for the ball; friction for a car on a bend; gravity for the Moon going round the Earth.",
      ],
    },
    {
      type: "visual",
      visual: "circular-motion",
      caption: "The velocity is always along the circle (the tangent); the force and acceleration always point to the centre.",
    },
    {
      type: "name-it",
      term: "Circular motion",
      intro: "Extended",
      statement:
        "An object moves in a circle when a force acts on it perpendicular to its motion, towards the centre. With mass and radius constant, a bigger force means a higher speed. With mass and speed constant, a bigger force means a smaller radius. A bigger mass needs a bigger force to keep the same speed and radius.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "circular-motion.faster",
        question: "A car takes a roundabout at a steady speed. On a second lap the driver goes faster round the same circle. What must happen to the sideways friction force from the road?",
        options: [
          { text: "It must be larger", correct: true, feedback: "Yes. Higher speed on the same radius needs a larger force towards the centre. If friction can't provide it, the car skids outwards." },
          { text: "It can be smaller", feedback: "A faster car is harder to turn: it needs more inward force, not less." },
          { text: "It stays the same", feedback: "The force needed depends on speed. Faster, same circle: more force." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Three rules to learn (you don't need an equation):",
        "Same mass and radius: **more force → higher speed**. Same mass and speed: **more force → smaller radius** (a tighter turn). Same speed and radius: **more mass → more force needed**.",
        "That's why a heavy lorry needs more grip on a bend, and why skidding is more likely when you take a tight bend fast.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "circular-motion.satellite",
        question: "A satellite orbits the Earth at a constant speed. Is there a resultant force on it?",
        options: [
          { text: "Yes, the Earth's gravitational pull towards the centre of the orbit", correct: true, feedback: "Yes. Its speed is constant but its direction changes, so it is accelerating towards the centre." },
          { text: "No, because its speed is constant", feedback: "Constant speed, but not constant velocity: the direction is always changing, so a resultant force must act." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A hammer thrower swings a hammer in a circle. Using the three rules, say what happens to the tension needed if (a) she spins faster, (b) she uses a heavier hammer, (c) she lets the wire get longer at the same speed.",
      steps: [
        "(a) Same mass and radius, higher speed: more force towards the centre, so more tension.",
        "(b) More mass at the same speed and radius: more force needed, so more tension.",
        "(c) Same mass and speed, larger radius: less force needed (more force would give a smaller radius), so less tension.",
      ],
      answer: "(a) More tension; (b) more tension; (c) less tension.",
    },
    {
      type: "explain-it",
      id: "circular-motion.teach",
      prompt: "Teach it: explain why an object moving in a circle at constant speed needs a force, which way it acts, and how the force needed depends on speed, radius and mass.",
      modelAnswer:
        "In a circle the direction of motion is always changing, so the velocity changes even at constant speed, and a changing velocity needs a resultant force. The force acts perpendicular to the motion, towards the centre of the circle (for example tension in a string or friction on a car's tyres). With mass and radius constant, a larger force gives a larger speed; with mass and speed constant, a larger force gives a smaller radius; and a larger mass needs a larger force to keep the same speed and radius.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "circular-motion.exam-direction",
          question: "A runner runs round a circular track at constant speed. What is the direction of the resultant force on her?",
          options: [
            { text: "Towards the centre of the circle", correct: true, feedback: "Yes. Perpendicular to her motion, towards the centre." },
            { text: "Forwards, along her path", feedback: "Her speed is constant, so there's no resultant force along her path." },
            { text: "Away from the centre", feedback: "There's no outward resultant force: the force is inwards." },
            { text: "There is no resultant force", feedback: "Her direction changes, so her velocity changes: there must be a resultant force." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "circular-motion.exam-bend",
          question:
            "Explain why a car is more likely to skid on a tight bend than on a gentle bend, at the same speed. [2]",
          modelAnswer:
            "A smaller radius (tighter bend) at the same speed needs a larger force towards the centre.\nIf the friction between the tyres and road cannot provide this larger force, the car cannot follow the bend and skids.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "circular-motion.exam-mass",
          question: "A lorry and a car go round the same bend at the same speed. State and explain which needs the larger force towards the centre. [2]",
          modelAnswer: "The lorry needs the larger force.\nIt has a larger mass, and a larger mass needs a larger force to keep the same speed and radius.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Circular motion (Extended)", meaning: "Motion in a circular path caused by a force perpendicular to the motion, directed towards the centre." },
      ],
      points: [
        "Constant speed in a circle is still accelerated motion: the direction changes.",
        "Force towards the centre: tension, friction, gravity, etc.",
        "Same m and r: F ↑ → speed ↑. Same m and v: F ↑ → radius ↓. Same v and r: m ↑ → F ↑.",
        "If the force stops, the object moves off in a straight line along the tangent.",
      ],
      mistakes: [
        "Don't draw an outward force on the object: the resultant points inwards.",
        "Don't say there's no force because the speed is constant.",
        "F = mv²/r is not needed for IGCSE; describe the relationships in words.",
      ],
      examTips: [
        "Use \"perpendicular to the motion\" and \"towards the centre\" in definitions.",
        "State which quantity is kept constant before giving the relationship.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "circular-motion.p-dir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A stone on a string is whirled in a horizontal circle at constant speed. What is the direction of the resultant force on the stone?",
      "options": [
        {
          "text": "There is no resultant force",
          "feedback": "Its direction changes, so its velocity changes: a resultant force must act."
        },
        {
          "text": "Towards the centre of the circle",
          "correct": true,
          "feedback": "Yes. It's perpendicular to the motion, towards the centre."
        },
        {
          "text": "Along the direction of motion",
          "feedback": "Its speed is constant, so there's no force along its path."
        },
        {
          "text": "Away from the centre",
          "feedback": "The string pulls inwards, not outwards."
        }
      ],
      "extended": true
    },
    {
      "id": "circular-motion.p-short-faster",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A car goes round a roundabout. On the second lap it goes faster, on the same circular path. State and explain what must happen to the sideways friction force on the tyres.",
      "modelAnswer": "The friction force must increase.\nTo keep the same radius at a higher speed, a larger force towards the centre is needed.",
      "form": "short",
      "extended": true
    },
    {
      "id": "circular-motion.p-desc-skid",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Explain why a car is more likely to skid on a tight bend than on a gentle one, and why a heavily loaded van is more likely to skid than an empty one, at the same speed.",
      "modelAnswer": "Moving in a circle needs a force towards the centre, provided here by friction between the tyres and the road.\nAt the same speed, a smaller radius (tighter bend) needs a larger force.\nA larger mass also needs a larger force to keep the same speed and radius.\nIf the friction available is less than the force needed, the vehicle cannot follow the bend and skids outwards.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "circular-motion.p-st-bend",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A 1200 kg car drives round a circular bend at a constant speed of 15 m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "circular-motion.p-st-bend-1",
          "question": "Explain why the car is accelerating although its speed is constant.",
          "modelAnswer": "The car's direction of motion is changing all the time, so its velocity is changing.\nA changing velocity means the car is accelerating.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "circular-motion.p-st-bend-2",
          "question": "State the direction of the resultant force on the car and what provides it.",
          "modelAnswer": "The resultant force acts towards the centre of the circle (perpendicular to the motion).\nIt is provided by friction between the tyres and the road.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "circular-motion.p-st-bend-3",
          "question": "The driver enters a tighter bend at the same speed. State how the force needed changes.",
          "modelAnswer": "A larger force is needed, because the radius is smaller.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "circular-motion.p-st-bend-4",
          "question": "Suggest why the speed limit on a bend may be lower in wet weather.",
          "modelAnswer": "Wet roads reduce the friction that the tyres can provide.\nAt a lower speed, a smaller force is needed to go round the bend, so the car is less likely to skid.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "circular-motion.p-def-circular",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the condition for an object to move in a circle at constant speed, and state how the force needed depends on the object's speed and on the radius of the circle.",
      "modelAnswer": "A resultant force must act on the object perpendicular to its motion, directed towards the centre of the circle.\nWith mass and radius constant, a larger force is needed for a larger speed.\nWith mass and speed constant, a larger force is needed for a smaller radius.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "circular-motion.p-short-hammer",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "An athlete spins a hammer (a heavy ball on a wire) in a circle and releases it. Explain the direction the hammer moves just after release.",
      "modelAnswer": "When the wire is released, there is no longer any force towards the centre on the hammer.\nSo it moves off in a straight line in the direction it was moving at that instant (along the tangent to the circle).",
      "form": "short",
      "extended": true
    },
    {
      "id": "circular-motion.p-desc-three",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student swings a rubber bung on a string in a horizontal circle. Describe how the force needed in the string changes when (a) the speed increases, (b) the radius decreases, (c) a heavier bung is used, each with the other quantities constant, and explain why a force is needed at all.",
      "modelAnswer": "A force towards the centre is needed because the bung's direction, and so its velocity, is always changing.\n(a) With mass and radius constant, a higher speed needs a larger force.\n(b) With mass and speed constant, a smaller radius needs a larger force.\n(c) With speed and radius constant, a larger mass needs a larger force.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "circular-motion.p-m-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A ball on a string moves in a circle at a steady speed. Which way does the resultant force on it act?",
      "options": [
        {
          "text": "There is no resultant force",
          "feedback": "Its direction keeps changing, so there must be one."
        },
        {
          "text": "Forwards, along its path",
          "feedback": "Its speed is steady, so there's no force along its path."
        },
        {
          "text": "Towards the centre of the circle",
          "correct": true,
          "feedback": "Yes: perpendicular to its motion, towards the centre."
        },
        {
          "text": "Outwards, away from the centre",
          "feedback": "The string pulls inwards."
        }
      ],
      "extended": true
    },
    {
      "id": "circular-motion.p-m-tighter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A car goes round a tighter bend at the same speed. What happens to the force needed towards the centre?",
      "options": [
        {
          "text": "It becomes zero",
          "feedback": "A bend always needs a force."
        },
        {
          "text": "It stays the same",
          "feedback": "It depends on the radius."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. A smaller radius at the same speed needs a larger force."
        },
        {
          "text": "It decreases",
          "feedback": "A tighter bend needs more force."
        }
      ],
      "extended": true
    },
    {
      "id": "circular-motion.p-m-snap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A stone whirled in a horizontal circle on a string is released when the string snaps. How does it move just afterwards?",
      "options": [
        {
          "text": "In a straight line along its direction of motion at that moment",
          "correct": true,
          "feedback": "Yes. There's no longer a force towards the centre."
        },
        {
          "text": "It keeps going round in a circle",
          "feedback": "A circle needs the inward force."
        },
        {
          "text": "Straight outwards from the centre",
          "feedback": "There's no outward force."
        },
        {
          "text": "It stops immediately",
          "feedback": "Nothing stops it."
        }
      ],
      "extended": true
    },
    {
      "id": "circular-motion.p-m-heavier",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car and a heavier lorry take the same bend at the same speed. Which needs the larger force towards the centre?",
      "options": [
        {
          "text": "The car",
          "feedback": "The lighter vehicle needs less force."
        },
        {
          "text": "Both need the same force",
          "feedback": "The force needed depends on mass."
        },
        {
          "text": "The lorry",
          "correct": true,
          "feedback": "Yes. A larger mass needs a larger force for the same speed and radius."
        },
        {
          "text": "Neither needs a force at constant speed",
          "feedback": "Changing direction needs a force."
        }
      ],
      "extended": true
    },
    {
      "id": "circular-motion.p-m-satellite",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A satellite orbits the Earth at a constant speed. Which statement is correct?",
      "options": [
        {
          "text": "There is no force on it",
          "feedback": "Gravity pulls it towards the Earth."
        },
        {
          "text": "Its acceleration is along its path",
          "feedback": "It's towards the centre of the orbit."
        },
        {
          "text": "It is not accelerating, because its speed is constant",
          "feedback": "Velocity includes direction, which keeps changing."
        },
        {
          "text": "It is accelerating, because its direction is changing",
          "correct": true,
          "feedback": "Yes. Its velocity changes, so it accelerates towards the Earth."
        }
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
