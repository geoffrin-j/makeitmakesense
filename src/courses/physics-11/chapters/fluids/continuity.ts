import type { Topic } from "../../schema";
import { ar } from "../shared";

export const continuity: Topic = {
  id: "continuity",
  title: "Streamline flow and the equation of continuity",
  summary: "Put your thumb over a hose and the water shoots further. Where does the extra speed come from?",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You're watering plants with a garden hose. You press your thumb over most of the opening."],
      question: {
        kind: "mcq",
        id: "continuity.thumb",
        question: "What happens to the water coming out?",
        options: [
          {
            text: "It comes out much faster",
            correct: true,
            feedback: "Yes. The same amount of water per second must get through a smaller gap, so it has to move faster.",
          },
          { text: "Less water comes out, at the same speed", feedback: "Nearly the same volume per second still has to get out. Through a smaller opening, that needs a higher speed." },
          { text: "It slows down because you're blocking it", feedback: "The jet clearly goes further. The water speeds up to get through the narrower opening." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Flow is **steady** when every fluid particle passing a given point has the same velocity there. Each particle's path is then a **streamline**: at every point, its tangent gives the velocity.",
        "Streamlines never cross. If they did, a particle arriving at the crossing could go either way, and the flow wouldn't be steady."
      ],
    },
    {
      type: "name-it",
      term: "Equation of continuity",
      statement:
        "For steady flow of an incompressible fluid, the volume passing any cross-section per second (the flow rate, $Av$) is the same everywhere along the pipe. It is conservation of mass. Where streamlines crowd together, the fluid moves faster.",
      formula: "A_1 v_1 = A_2 v_2 = \\text{constant}",
    },
    {
      type: "derivation",
      title: "Equation of continuity",
      steps: [
        "A liquid flows steadily through a tube. At P the area is $A_P$ and the speed $v_P$; at Q, $A_Q$ and $v_Q$.",
        "In time $\\Delta t$ the mass passing P is $\\rho_PA_Pv_P\\,\\Delta t$, and the mass passing Q is $\\rho_QA_Qv_Q\\,\\Delta t$.",
        "No liquid is created or lost in between, so the two masses are equal.",
        "For an incompressible liquid $\\rho_P = \\rho_Q$, so $A_Pv_P = A_Qv_Q$. Narrow part, fast flow.",
      ],
      result: "Av = \\text{constant}",
    },
    {
      type: "predict",
      messages: ["Water flows at 1.5 m/s in a pipe of diameter 4.0 cm. It leaves through a nozzle of diameter 1.0 cm."],
      question: {
        kind: "mcq",
        id: "continuity.nozzle",
        question: "How fast is it at the nozzle?",
        options: [
          { text: "24 m/s", correct: true, feedback: "Yes. Area ratio $= (4.0/1.0)^2 = 16$, so $v = 1.5 \\times 16 = 24$ m/s." },
          { text: "6.0 m/s", feedback: "That uses the diameter ratio. Flow rate depends on area, which goes as $d^2$." },
          { text: "0.094 m/s", feedback: "The narrow nozzle makes the water faster, not slower." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A smooth stream of water falling from a tap gets thinner as it falls."],
      question: {
        kind: "mcq",
        id: "continuity.falling-stream",
        question: "Why?",
        options: [
          {
            text: "The water speeds up as it falls, so the same flow rate needs a smaller cross-section",
            correct: true,
            feedback: "Yes. Gravity increases $v$, and $Av$ stays constant, so $A$ shrinks.",
          },
          { text: "Some water evaporates on the way down", feedback: "Hardly any evaporates in a few centimetres. The narrowing is from speeding up." },
          { text: "Air pressure squeezes it", feedback: "Air pressure acts all round equally. The stream narrows because it accelerates." },
        ],
      },
      after: ["Further down, the stream breaks into drops and wobbles. Above a **critical speed**, steady flow turns **turbulent**, like white-water rapids around rocks."],
    },
    {
      type: "worked",
      problem: "A tap fills a 10 litre bucket in 50 s. The tap's opening has an area of 1.0 cm². How fast does the water leave the tap?",
      steps: [
        "Flow rate: $10$ L ÷ 50 s $= 0.20$ L s⁻¹ $= 2.0 \\times 10^{-4}$ m³ s⁻¹ (1 L $= 10^{-3}$ m³).",
        "Flow rate $= Av$, with $A = 1.0 \\times 10^{-4}$ m².",
        "$v = \\frac{2.0 \\times 10^{-4}}{1.0 \\times 10^{-4}}$.",
      ],
      answer: "2.0 m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "continuity.explain-cross",
      prompt: "Why can't two streamlines cross in steady flow?",
      modelAnswer:
        "At any point in steady flow, the fluid velocity has one fixed value and direction, and a streamline's tangent gives that direction. If two streamlines crossed, the fluid at the crossing point would have two different directions of motion, so a particle arriving there could go either way. That contradicts steady flow, so streamlines can't cross.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "continuity.exam-streamline",
          question: "Define a streamline.",
          modelAnswer: "The path of a fluid particle in steady flow: a curve whose tangent at any point gives the direction of the fluid velocity there.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "continuity.exam-ar-river",
          question:
            "**Assertion (A):** A river flows faster where it is narrow and shallow.\n**Reason (R):** For an incompressible fluid in steady flow, $Av$ is constant.",
          options: ar(0, [
            "Correct. Smaller cross-section, larger speed.",
            "R is the reason the speed changes, so it does explain A.",
            "R is true: the equation of continuity.",
            "A is true: rapids form in narrow gorges.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "continuity.exam-bucket",
          question: "A tap fills a 10 L bucket in 20 s through a pipe of cross-section 2.0 cm². Find the flow rate and the speed of water in the pipe.",
          modelAnswer:
            "Flow rate $= 10 \\times 10^{-3}/20$ $= 5.0 \\times 10^{-4}$ m³ s⁻¹.\n$v = $ flow rate$/A$ $= 5.0 \\times 10^{-4}/(2.0 \\times 10^{-4})$ $= 2.5$ m s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "continuity.exam-taper",
          question: "Water enters a tapered pipe at 2.0 m/s where the diameter is 6.0 cm and leaves where the diameter is 2.0 cm. Its exit speed is:",
          options: [
            { text: "18 m/s", correct: true, feedback: "Yes. $(6/2)^2 = 9$, so $v = 2.0 \\times 9$." },
            { text: "6.0 m/s", feedback: "Square the diameter ratio: area $\\propto d^2$." },
            { text: "0.22 m/s", feedback: "A narrower exit means faster flow." },
            { text: "54 m/s", feedback: "That cubes the ratio. Area goes as $d^2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Streamline", meaning: "Path of a fluid particle in steady flow; its tangent gives the velocity. Streamlines never cross." },
      ],
      formulas: [
        { tex: "A_1v_1 = A_2v_2", note: "Equation of continuity (incompressible).", units: "m³ s⁻¹ (flow rate)" },
      ],
      points: [
        "Steady flow: velocity at each point doesn't change with time.",
        "Narrower section → faster flow; streamlines closer together.",
        "Above a critical speed, flow becomes turbulent.",
      ],
      mistakes: [
        "Don't use diameters directly; areas go as $d^2$.",
        "Don't apply continuity to compressible gases at high speed.",
      ],
      examTips: [
        "$Av$ is the volume flow rate (m³ s⁻¹).",
        "Continuity is conservation of mass.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "continuity.p-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Water flows faster where a pipe narrows. This follows from",
      "options": [
        {
          "text": "Pascal's law",
          "feedback": "Pascal's law is about pressure in an enclosed fluid at rest."
        },
        {
          "text": "Archimedes' principle",
          "feedback": "That is about buoyancy."
        },
        {
          "text": "the equation of continuity",
          "correct": true,
          "feedback": "$Av$ = constant, so smaller $A$ means larger $v$."
        },
        {
          "text": "Hooke's law",
          "feedback": "Hooke's law is about elastic solids."
        }
      ]
    },
    {
      "id": "continuity.p-pipe",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Water flows at 2 m s⁻¹ through a pipe of diameter 4 cm, which then narrows to 2 cm. Find the speed in the narrow part.",
      "modelAnswer": "By the equation of continuity, $A_1v_1 = A_2v_2$, and the area is proportional to the square of the diameter.\nHalving the diameter makes the area a quarter, so the speed becomes four times larger: $v_2 = 4 \\times 2 = 8$ m s⁻¹."
    },
    {
      "id": "continuity.p-ar-nozzle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Water comes out faster when you partly close the end of a hose with your thumb.\n**Reason (R):** For a steady flow, $Av$ stays constant along the pipe.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Smaller area, larger speed."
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
  ],
  // practice-bank:end
};
