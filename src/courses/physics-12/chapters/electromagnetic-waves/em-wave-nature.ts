import type { Topic } from "../../schema";
import { ar } from "../shared";

export const emWaveNature: Topic = {
  id: "em-wave-nature",
  title: "Sources and nature of electromagnetic waves",
  summary: "Shake a charge and its fields ripple outwards at 3 × 10⁸ m/s. That ripple is light, radio and X-rays.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: [
        "Three charges: one sits still on a rubbed plastic comb, one drifts at a steady speed along a wire carrying a direct current, and one surges to and fro thousands of times a second in a radio station's tower.",
      ],
      question: {
        kind: "mcq",
        id: "em-wave-nature.which-radiates",
        question: "Which one sends out electromagnetic waves?",
        options: [
          {
            text: "Only the one surging to and fro in the tower",
            correct: true,
            feedback: "Yes. Only an **accelerated** charge radiates. A charge oscillating to and fro is always accelerating.",
          },
          { text: "All three: any charge gives out waves", feedback: "A still charge has only a steady electric field. Nothing changes, so nothing travels outwards." },
          { text: "The two moving ones", feedback: "A steady current makes a magnetic field, but one that never changes. Only a charge whose velocity changes radiates." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A charge at rest has a steady electric field. A charge moving at constant velocity (a steady current) adds a steady magnetic field. Neither changes with time, so neither sends anything out.",
        "Now make the charge oscillate. Its electric field near it changes with time. From the last lesson, a changing $E$ makes a magnetic field, and that magnetic field is changing too, so by Faraday's law it makes an electric field, and so on.",
        "The two fields keep regenerating each other and travel outwards. The wave has the same frequency as the oscillating charge, and its energy comes from whatever keeps the charge moving.",
      ],
    },
    {
      type: "name-it",
      term: "Nature of electromagnetic waves",
      statement:
        "In an electromagnetic wave the electric and magnetic fields oscillate **at right angles to each other and to the direction of travel**, so the wave is transverse. They oscillate in phase. For a wave travelling along $z$ with $\\vec E$ along $x$ and $\\vec B$ along $y$:",
      formula: "E_x = E_0 \\sin(kz - \\omega t), \\quad B_y = B_0 \\sin(kz - \\omega t)",
    },
    {
      type: "visual",
      visual: "em-wave",
      caption: "Pause the wave and step it along. E and B peak together, at right angles to each other and to the direction of travel.",
    },
    {
      type: "chat",
      messages: [
        "Here $k = \\frac{2\\pi}{\\lambda}$ and $\\omega = 2\\pi\\nu$, and the wave's speed is $\\omega/k$. Maxwell's equations give that speed in terms of two constants you already know from electrostatics and magnetism: $\\varepsilon_0$ and $\\mu_0$.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "em-wave-nature.compute-c",
        question:
          "The speed is $\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$, with $\\mu_0 = 4\\pi \\times 10^{-7}$ T m A⁻¹ and $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻². Roughly what does it come to?",
        options: [
          {
            text: "$3 \\times 10^8$ m/s",
            correct: true,
            feedback: "Yes: the measured speed of light. $\\mu_0\\varepsilon_0 \\approx 1.11 \\times 10^{-17}$, so the speed is about $3.0 \\times 10^8$ m/s. That's how Maxwell concluded light is an electromagnetic wave.",
          },
          { text: "$340$ m/s", feedback: "That's sound in air, a mechanical wave. Work it out: $\\mu_0\\varepsilon_0 \\approx 1.1 \\times 10^{-17}$ s² m⁻²." },
          { text: "$9 \\times 10^{16}$ m/s", feedback: "That's $1/(\\mu_0\\varepsilon_0)$, which is $c^2$. Take the square root." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Speed of electromagnetic waves",
      statement:
        "In vacuum all electromagnetic waves travel at $c$, whatever their wavelength. The field amplitudes are linked by $B_0 = E_0/c$. In a medium of permittivity $\\varepsilon$ and permeability $\\mu$ the speed is $1/\\sqrt{\\mu\\varepsilon}$, which is less than $c$.",
      formula: "c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\quad c = \\nu\\lambda, \\quad \\frac{E_0}{B_0} = c",
    },
    {
      type: "trap",
      messages: ["A space probe near Jupiter sends a radio signal, and at the same moment a flash of light and a burst of X-rays leave the same spot."],
      question: {
        kind: "mcq",
        id: "em-wave-nature.same-speed",
        question: "Which reaches the Earth first, crossing the vacuum of space?",
        options: [
          {
            text: "All three arrive together",
            correct: true,
            feedback: "Yes. In a vacuum every electromagnetic wave travels at $c$; only frequency and wavelength differ. The speed is so well known that it is used to define the metre.",
          },
          { text: "The X-rays, because they have the most energy", feedback: "Higher frequency doesn't mean faster. In vacuum, all of them move at $3 \\times 10^8$ m/s." },
          { text: "The radio signal, because its wavelength is longest", feedback: "A longer wavelength comes with a lower frequency; $\\nu\\lambda$ is the same $c$ for all of them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Maxwell predicted these waves on paper. Why not simply build a circuit oscillating as fast as yellow light, about $6 \\times 10^{14}$ Hz? Even modern electronics reaches only about $10^{11}$ Hz.",
        "So the first proof came at radio frequencies: **Hertz** in Germany (1887). A few years later **Jagadish Chandra Bose** in Kolkata made much shorter waves, 25 mm down to 5 mm, and **Marconi** in Italy sent waves over many kilometres, the start of radio communication.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Two more things set these waves apart from waves on strings or sound. They need **no medium**: the fields themselves oscillate, so they cross empty space from the Sun to us. And they carry **energy**: sunlight warms the Earth, and radio and TV signals carry energy to every receiver.",
        "To find the direction of $\\vec B$ from $\\vec E$: $\\vec E \\times \\vec B$ points along the direction of travel.",
      ],
    },
    {
      type: "worked",
      problem:
        "A radio wave of frequency 50 MHz travels in vacuum along the $+z$ direction. At one point and instant, $\\vec E = 9.0\\,\\hat i$ V m⁻¹. Find the wavelength and the magnetic field $\\vec B$ there.",
      steps: [
        "Wavelength: $\\lambda = \\frac{c}{\\nu} = \\frac{3.0 \\times 10^8}{50 \\times 10^6}$ $= 6.0$ m.",
        "Size of $B$: $B = \\frac{E}{c} = \\frac{9.0}{3.0 \\times 10^8}$ $= 3.0 \\times 10^{-8}$ T.",
        "Direction: $\\vec E \\times \\vec B$ must point along $+\\hat k$. Since $\\hat i \\times \\hat j = \\hat k$, $\\vec B$ is along $+\\hat j$.",
      ],
      answer: "$\\lambda = 6.0$ m and $\\vec B = 3.0 \\times 10^{-8}\\,\\hat j$ T.",
    },
    {
      type: "explain-it",
      id: "em-wave-nature.explain-source",
      prompt: "Explain how an oscillating charge produces an electromagnetic wave, and why a charge moving at constant velocity does not.",
      modelAnswer:
        "An oscillating charge is always accelerating, so its electric field changes with time. A changing electric field produces a magnetic field (displacement current), which also changes with time and so produces an electric field (Faraday's law). The two fields keep regenerating each other and travel outwards as a wave with the same frequency as the charge. A charge with constant velocity gives a steady current, whose electric and magnetic fields do not change with time, so nothing propagates.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "em-wave-nature.exam-source",
          question: "What is the source of electromagnetic waves?",
          modelAnswer: "Accelerated (for example, oscillating) charges.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "em-wave-nature.exam-ar-transverse",
          question:
            "**Assertion (A):** Electromagnetic waves are transverse.\n**Reason (R):** In an electromagnetic wave, the electric and magnetic fields are perpendicular to each other and to the direction of propagation.",
          options: ar(0, [
            "Correct. Transverse means the oscillation is at right angles to the direction of travel, and R says exactly that.",
            "R is the very reason the wave is called transverse, so it explains A.",
            "R is true: that is how the fields are arranged.",
            "Both are true.",
          ]),
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "em-wave-nature.exam-ar-medium",
          question:
            "**Assertion (A):** Electromagnetic waves need a material medium to travel.\n**Reason (R):** Electromagnetic waves are mechanical waves.",
          options: ar(3, [
            "A is false: light reaches us from the Sun through empty space.",
            "A is false: no medium is needed.",
            "A is false: electromagnetic waves cross a vacuum.",
            "Correct. Both are false: the oscillating quantities are electric and magnetic fields, not a material medium, so the waves travel through vacuum.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "em-wave-nature.exam-equation",
          question:
            "The magnetic field of a plane electromagnetic wave in vacuum is $B_y = (4.0 \\times 10^{-8}\\ \\text{T}) \\sin(2.0 \\times 10^3 x - 6.0 \\times 10^{11} t)$, in SI units. Find (a) its wavelength, (b) its frequency, (c) the amplitude of its electric field and the axis along which it oscillates.",
          modelAnswer:
            "(a) $k = 2.0 \\times 10^3$ m⁻¹, so $\\lambda = 2\\pi/k$ $\\approx 3.1 \\times 10^{-3}$ m (3.1 mm).\n(b) $\\omega = 6.0 \\times 10^{11}$ rad s⁻¹, so $\\nu = \\omega/2\\pi$ $\\approx 9.5 \\times 10^{10}$ Hz.\n(c) $E_0 = cB_0 = 3.0 \\times 10^8 \\times 4.0 \\times 10^{-8}$ $= 12$ V m⁻¹, oscillating along the $z$-axis, perpendicular to both $B$ ($y$) and the direction of travel ($x$).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "em-wave-nature.exam-medium",
          question: "Light travels through a non-magnetic material ($\\mu = \\mu_0$) whose permittivity is $\\varepsilon = 4\\varepsilon_0$. Its speed there is:",
          options: [
            { text: "$1.5 \\times 10^8$ m/s", correct: true, feedback: "Yes. $v = 1/\\sqrt{\\mu_0 \\cdot 4\\varepsilon_0} = c/2$." },
            { text: "$0.75 \\times 10^8$ m/s", feedback: "That divides $c$ by 4. The speed depends on the square root: $c/\\sqrt 4 = c/2$." },
            { text: "$3 \\times 10^8$ m/s", feedback: "That's the speed in vacuum. In a medium, $\\varepsilon$ and $\\mu$ replace $\\varepsilon_0$ and $\\mu_0$." },
            { text: "$6 \\times 10^8$ m/s", feedback: "A larger permittivity slows light down: $v = 1/\\sqrt{\\mu\\varepsilon}$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electromagnetic wave", meaning: "Electric and magnetic fields oscillating together, in phase, perpendicular to each other and to the direction of propagation, and regenerating each other as they travel." },
        { term: "Source of electromagnetic waves", meaning: "An accelerated charge; an oscillating charge radiates waves of its own frequency." },
      ],
      formulas: [
        { tex: "c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8", note: "Speed in vacuum, the same for every wavelength.", units: "m s⁻¹" },
        { tex: "v = \\frac{1}{\\sqrt{\\mu\\varepsilon}}", note: "Speed in a medium.", units: "m s⁻¹" },
        { tex: "E_0 = cB_0", note: "Field amplitudes." },
        { tex: "c = \\nu\\lambda = \\frac{\\omega}{k}", note: "$k = 2\\pi/\\lambda$, $\\omega = 2\\pi\\nu$." },
      ],
      points: [
        "Charges at rest or in uniform motion don't radiate; accelerated charges do.",
        "$\\vec E$ and $\\vec B$ are in phase; $\\vec E \\times \\vec B$ points along the direction of travel.",
        "Transverse; no medium needed; they carry energy.",
        "Hertz (1887) first produced and detected them; J. C. Bose made 25–5 mm waves; Marconi sent them over kilometres.",
      ],
      mistakes: [
        "Don't say higher-frequency waves travel faster in vacuum.",
        "Don't draw $\\vec E$ and $\\vec B$ out of phase or parallel.",
      ],
      examTips: [
        "From an equation like $B_0\\sin(kx - \\omega t)$, read off $k$ and $\\omega$: $\\lambda = 2\\pi/k$, $\\nu = \\omega/2\\pi$.",
        "Find the direction of $\\vec B$ (or $\\vec E$) with $\\vec E \\times \\vec B$ along the direction of travel.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "em-wave-nature.p-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In an electromagnetic wave, the angle between the electric field and the magnetic field is",
      "options": [
        {
          "text": "45°",
          "feedback": "The fields are exactly perpendicular."
        },
        {
          "text": "90°",
          "correct": true,
          "feedback": "They are perpendicular to each other and to the direction of travel."
        },
        {
          "text": "180°",
          "feedback": "That is still along the same line. They are at right angles."
        },
        {
          "text": "0°",
          "feedback": "Parallel fields would not make a transverse electromagnetic wave."
        }
      ]
    },
    {
      "id": "em-wave-nature.p-ar-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Light from the Sun reaches the Earth through empty space.\n**Reason (R):** Electromagnetic waves do not need a material medium to travel.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Light is an electromagnetic wave, so it crosses vacuum."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why light can cross empty space."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: the oscillating quantities are fields, not matter."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "em-wave-nature.p-source",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the source of electromagnetic waves? How is the frequency of the wave related to the source?",
      "modelAnswer": "Electromagnetic waves are produced by accelerated charges, for example a charge oscillating to and fro.\nThe frequency of the wave equals the frequency at which the charge oscillates."
    },
    {
      "id": "em-wave-nature.p-three-props",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three characteristics of electromagnetic waves.",
      "modelAnswer": "The electric and magnetic fields oscillate perpendicular to each other and to the direction of propagation, so the waves are transverse.\nThey need no material medium and travel in vacuum at $c = 3 \\times 10^8$ m s⁻¹, whatever their wavelength.\nThe electric and magnetic fields oscillate in phase with $E_0/B_0 = c$, and the waves carry energy."
    },
    {
      "id": "em-wave-nature.p-case-history",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Maxwell's equations predicted waves of electric and magnetic fields travelling at $1/\\sqrt{\\mu_0\\varepsilon_0}$. Hertz first produced and detected such waves at radio frequencies in 1887. A few years later, Jagadish Chandra Bose in Kolkata produced waves 25 mm to 5 mm long, and Marconi sent waves over many kilometres.",
      "parts": [
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-history-1",
          "question": "The speed $1/\\sqrt{\\mu_0\\varepsilon_0}$ is about",
          "options": [
            {
              "text": "$9 \\times 10^{16}$ m s⁻¹",
              "feedback": "That is $c^2$."
            },
            {
              "text": "$340$ m s⁻¹",
              "feedback": "That is sound in air."
            },
            {
              "text": "$3 \\times 10^8$ m s⁻¹",
              "correct": true,
              "feedback": "The speed of light."
            },
            {
              "text": "$3 \\times 10^6$ m s⁻¹",
              "feedback": "Too small by 100. $\\mu_0\\varepsilon_0 \\approx 1.1 \\times 10^{-17}$ s² m⁻²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-history-2",
          "question": "Why were the first experiments done with radio waves rather than light?",
          "options": [
            {
              "text": "Radio waves travel faster",
              "feedback": "All travel at $c$ in vacuum."
            },
            {
              "text": "Circuits cannot oscillate fast enough to make light",
              "correct": true,
              "feedback": "Light is about $10^{14}$ Hz; circuits reach about $10^{11}$ Hz."
            },
            {
              "text": "Light is not an electromagnetic wave",
              "feedback": "Light is an electromagnetic wave; it just has too high a frequency for circuits."
            },
            {
              "text": "Radio waves need no medium but light does",
              "feedback": "Neither needs a medium."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-history-3",
          "question": "Bose's waves (25 mm to 5 mm) belong to the region of",
          "options": [
            {
              "text": "X-rays",
              "feedback": "X-rays are around a nanometre or shorter."
            },
            {
              "text": "visible light",
              "feedback": "Visible light is 400–700 nm."
            },
            {
              "text": "long radio waves",
              "feedback": "Long radio waves are metres to kilometres long."
            },
            {
              "text": "microwaves",
              "correct": true,
              "feedback": "0.1 m to 1 mm is the microwave region."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-history-4",
          "question": "In these waves the electric and magnetic fields are",
          "options": [
            {
              "text": "perpendicular to each other and to the direction of travel",
              "correct": true,
              "feedback": "So the waves are transverse."
            },
            {
              "text": "along the direction of travel",
              "feedback": "That would make a longitudinal wave."
            },
            {
              "text": "out of phase by 90°",
              "feedback": "They oscillate in phase."
            },
            {
              "text": "parallel to each other",
              "feedback": "They are perpendicular."
            }
          ]
        }
      ]
    },
    {
      "id": "em-wave-nature.p-full-nature",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Describe an electromagnetic wave travelling along the $z$-axis with its electric field along the $x$-axis: along which axis is its magnetic field? (b) Write the equations for the two fields. (c) Write the expression for its speed in vacuum and its value. (d) How are the amplitudes of the fields related? (e) Why is the wave called transverse?",
      "modelAnswer": "(a) The magnetic field oscillates along the $y$-axis, perpendicular to both $\\vec E$ and the direction of travel.\n(b) $E_x = E_0 \\sin(kz - \\omega t)$ and $B_y = B_0 \\sin(kz - \\omega t)$, oscillating in phase.\n(c) Its speed in vacuum is $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, which is about $3 \\times 10^8$ m s⁻¹.\n(d) The amplitudes are related by $E_0 = cB_0$, so the magnetic amplitude is $B_0 = E_0/c$.\n(e) Both fields oscillate at right angles to the direction of propagation, so the wave is transverse."
    },
    {
      "id": "em-wave-nature.p-b0",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The electric field amplitude of an electromagnetic wave in vacuum is 30 V m⁻¹. The magnetic field amplitude is",
      "options": [
        {
          "text": "$9.0 \\times 10^9$ T",
          "feedback": "That multiplies by $c$. Divide: $B_0 = E_0/c$."
        },
        {
          "text": "30 T",
          "feedback": "$E$ and $B$ have different units; $B_0 = E_0/c$."
        },
        {
          "text": "$1.0 \\times 10^{-7}$ T",
          "correct": true,
          "feedback": "$B_0 = E_0/c = 30/(3 \\times 10^8)$."
        },
        {
          "text": "$1.0 \\times 10^{-8}$ T",
          "feedback": "Check the powers of ten: $30/3 \\times 10^{-8} = 10 \\times 10^{-8}$."
        }
      ]
    },
    {
      "id": "em-wave-nature.p-ar-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** X-rays and radio waves travel at the same speed in vacuum.\n**Reason (R):** The speed of electromagnetic waves in vacuum depends only on $\\mu_0$ and $\\varepsilon_0$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ contains no wavelength, so all electromagnetic waves share it."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A: the speed has no dependence on frequency."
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
      "id": "em-wave-nature.p-direction",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A plane electromagnetic wave travels in vacuum along the $+y$ direction. Its electric field is along the $z$-axis with amplitude 60 V m⁻¹. Find the amplitude of its magnetic field and the axis along which it oscillates.",
      "modelAnswer": "The magnetic amplitude is $B_0 = E_0/c = 60/(3 \\times 10^8) = 2.0 \\times 10^{-7}$ T.\n$\\vec B$ is perpendicular to both $\\vec E$ ($z$) and the direction of travel ($y$), so it oscillates along the $x$-axis (with $\\vec E \\times \\vec B$ along $+y$)."
    },
    {
      "id": "em-wave-nature.p-equation",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The electric field of an electromagnetic wave in vacuum is $E_y = E_0 \\sin(kz - \\omega t)$, with $E_0 = 36$ V m⁻¹, $k = 4.0 \\times 10^2$ m⁻¹ and $\\omega = 1.2 \\times 10^{11}$ rad s⁻¹. Find (a) the wavelength, (b) the frequency, (c) the amplitude of the magnetic field.",
      "modelAnswer": "(a) With $k = 4.0 \\times 10^2$ m⁻¹, so the wavelength is $\\lambda = 2\\pi/k \\approx 1.57 \\times 10^{-2}$ m (1.57 cm).\n(b) The angular frequency is $\\omega = 1.2 \\times 10^{11}$ rad s⁻¹, so the frequency is $\\nu = \\omega/2\\pi \\approx 1.91 \\times 10^{10}$ Hz.\n(c) The magnetic amplitude is $B_0 = E_0/c = 36/(3 \\times 10^8) = 1.2 \\times 10^{-7}$ T."
    },
    {
      "id": "em-wave-nature.p-case-glass",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Light of frequency $5.0 \\times 10^{14}$ Hz passes from vacuum into a glass that is non-magnetic ($\\mu = \\mu_0$) and has permittivity $\\varepsilon = 2.25\\varepsilon_0$. In any medium, the speed of an electromagnetic wave is $1/\\sqrt{\\mu\\varepsilon}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-glass-1",
          "question": "The speed of light in the glass is",
          "options": [
            {
              "text": "$1.33 \\times 10^8$ m s⁻¹",
              "feedback": "That divides by 2.25; the speed depends on the square root."
            },
            {
              "text": "$3.0 \\times 10^8$ m s⁻¹",
              "feedback": "That's the speed in vacuum."
            },
            {
              "text": "$4.5 \\times 10^8$ m s⁻¹",
              "feedback": "A larger permittivity slows light down."
            },
            {
              "text": "$2.0 \\times 10^8$ m s⁻¹",
              "correct": true,
              "feedback": "$v = c/\\sqrt{2.25} = c/1.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-glass-2",
          "question": "The frequency of the light in the glass is",
          "options": [
            {
              "text": "$3.3 \\times 10^{14}$ Hz",
              "feedback": "Frequency doesn't change on entering a medium; wavelength does."
            },
            {
              "text": "$7.5 \\times 10^{14}$ Hz",
              "feedback": "Frequency stays the same."
            },
            {
              "text": "$2.2 \\times 10^{14}$ Hz",
              "feedback": "Frequency stays the same."
            },
            {
              "text": "$5.0 \\times 10^{14}$ Hz",
              "correct": true,
              "feedback": "Frequency is set by the source and doesn't change between media."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-glass-3",
          "question": "Its wavelength in the glass is",
          "options": [
            {
              "text": "600 nm",
              "feedback": "That's the wavelength in vacuum."
            },
            {
              "text": "900 nm",
              "feedback": "Wavelength gets shorter in glass, not longer."
            },
            {
              "text": "267 nm",
              "feedback": "Divide by 1.5, not 2.25."
            },
            {
              "text": "400 nm",
              "correct": true,
              "feedback": "$\\lambda = v/\\nu = 2.0 \\times 10^8 / 5.0 \\times 10^{14}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-glass-4",
          "question": "The ratio of the speed in vacuum to the speed in the glass, 1.5, is the glass's",
          "options": [
            {
              "text": "dielectric strength",
              "feedback": "That's about breakdown, not speed."
            },
            {
              "text": "permeability",
              "feedback": "The glass is non-magnetic; $\\mu = \\mu_0$."
            },
            {
              "text": "permittivity",
              "feedback": "The relative permittivity is 2.25; the speed ratio is its square root."
            },
            {
              "text": "refractive index",
              "correct": true,
              "feedback": "Refractive index is the ratio of speeds."
            }
          ]
        }
      ]
    },
    {
      "id": "em-wave-nature.p-full-equation",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "The magnetic field of a plane electromagnetic wave in vacuum is $B_z = (2.0 \\times 10^{-8}\\ \\text{T}) \\sin(1.0 \\times 10^3 x - 3.0 \\times 10^{11} t)$, in SI units. (a) In which direction does it travel? (b) Find its wavelength and frequency. (c) Find the amplitude of its electric field and the axis along which the field oscillates. (d) Write an equation for the electric field.",
      "modelAnswer": "(a) The wave travels along the $+x$ direction (the phase is $kx - \\omega t$).\n(b) The wavelength is $\\lambda = 2\\pi/k = 2\\pi/1.0 \\times 10^3 \\approx 6.3 \\times 10^{-3}$ m.\nThe frequency is $\\nu = \\omega/2\\pi = 3.0 \\times 10^{11}/2\\pi \\approx 4.8 \\times 10^{10}$ Hz.\n(c) The electric amplitude is $E_0 = cB_0 = 3.0 \\times 10^8 \\times 2.0 \\times 10^{-8} = 6.0$ V m⁻¹.\n$\\vec E$ must be perpendicular to $\\vec B$ ($z$) and to the direction of travel ($x$), so it oscillates along the $y$-axis ($\\hat j \\times \\hat k = \\hat i$).\n(d) The electric field is $E_y = (6.0\\ \\text{V m}^{-1}) \\sin(1.0 \\times 10^3 x - 3.0 \\times 10^{11} t)$, in phase with $B_z$."
    },
    {
      "id": "em-wave-nature.p-medium",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An electromagnetic wave enters a non-magnetic medium of relative permittivity 4. Which quantity is unchanged?",
      "options": [
        {
          "text": "Both its speed and wavelength",
          "feedback": "Both change; only frequency stays the same."
        },
        {
          "text": "Its frequency",
          "correct": true,
          "feedback": "Frequency is set by the source; speed and wavelength both halve."
        },
        {
          "text": "Its speed",
          "feedback": "$v = 1/\\sqrt{\\mu_0 \\cdot 4\\varepsilon_0} = c/2$."
        },
        {
          "text": "Its wavelength",
          "feedback": "$\\lambda = v/\\nu$ halves along with the speed."
        }
      ]
    },
    {
      "id": "em-wave-nature.p-ar-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Electromagnetic waves carry energy from one place to another.\n**Reason (R):** In an electromagnetic wave the electric and magnetic fields oscillate in phase.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but being in phase doesn't explain why the waves carry energy (energy comes from the source, e.g. the accelerated charge)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R does not explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: $\\vec E$ and $\\vec B$ peak together."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true: sunlight carries energy to the Earth."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "em-wave-nature.p-zero-e",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "At a certain point and instant in a plane electromagnetic wave, the electric field is zero. What is the magnetic field at that point and instant? Explain.",
      "modelAnswer": "The magnetic field is also zero.\nIn a plane electromagnetic wave $\\vec E$ and $\\vec B$ oscillate in phase ($B = E/c$ at every point and instant), so they are zero together."
    },
    {
      "id": "em-wave-nature.p-show-c",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Using $\\mu_0 = 4\\pi \\times 10^{-7}$ T m A⁻¹ and $\\varepsilon_0 = 8.85 \\times 10^{-12}$ C² N⁻¹ m⁻², show that $1/\\sqrt{\\mu_0\\varepsilon_0}$ is about $3 \\times 10^8$ m s⁻¹. What did Maxwell conclude from this?",
      "modelAnswer": "The product is $\\mu_0\\varepsilon_0 = 4\\pi \\times 10^{-7} \\times 8.85 \\times 10^{-12} \\approx 1.11 \\times 10^{-17}$ s² m⁻².\nIts square root is $\\sqrt{1.11 \\times 10^{-17}} \\approx 3.34 \\times 10^{-9}$ s m⁻¹, so $1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3.0 \\times 10^8$ m s⁻¹.\nThis matches the measured speed of light, so Maxwell concluded that light is an electromagnetic wave."
    },
    {
      "id": "em-wave-nature.p-case-wave",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A plane electromagnetic wave in vacuum has the electric field $\\vec E = (24\\ \\text{V m}^{-1})\\, \\hat i \\sin(kz - \\omega t)$, with frequency $3.0 \\times 10^{9}$ Hz. The figure shows E along the z axis at t = 0.",
      "parts": [
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-wave-1",
          "question": "The wave travels along",
          "options": [
            {
              "text": "the $-z$ direction",
              "feedback": "$kz - \\omega t$ means travel towards $+z$."
            },
            {
              "text": "the $+x$ direction",
              "feedback": "$\\hat i$ is the direction of $\\vec E$, not of travel."
            },
            {
              "text": "the $+z$ direction",
              "correct": true,
              "feedback": "The phase $kz - \\omega t$ moves towards $+z$."
            },
            {
              "text": "the $+y$ direction",
              "feedback": "The phase contains $z$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-wave-2",
          "question": "Its wavelength is",
          "options": [
            {
              "text": "0.01 m",
              "feedback": "That would be 30 GHz."
            },
            {
              "text": "1.0 m",
              "feedback": "That would be 300 MHz."
            },
            {
              "text": "10 m",
              "feedback": "That would be 30 MHz."
            },
            {
              "text": "0.10 m",
              "correct": true,
              "feedback": "$\\lambda = c/\\nu = 3 \\times 10^8/3 \\times 10^9$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-wave-3",
          "question": "The magnetic field oscillates along",
          "options": [
            {
              "text": "the $x$-axis, with amplitude $8.0 \\times 10^{-8}$ T",
              "feedback": "$\\vec B$ must be perpendicular to $\\vec E$, which is along $x$."
            },
            {
              "text": "the $y$-axis, with amplitude $7.2 \\times 10^{9}$ T",
              "feedback": "That multiplies by $c$. Divide."
            },
            {
              "text": "the $y$-axis, with amplitude $8.0 \\times 10^{-8}$ T",
              "correct": true,
              "feedback": "$B_0 = 24/(3 \\times 10^8)$, and $\\hat i \\times \\hat j = \\hat k$, the direction of travel."
            },
            {
              "text": "the $z$-axis, with amplitude $8.0 \\times 10^{-8}$ T",
              "feedback": "$\\vec B$ must be perpendicular to the direction of travel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-wave-nature.p-case-wave-4",
          "question": "The value of $k$ is about",
          "options": [
            {
              "text": "$1.9 \\times 10^{10}$ rad m⁻¹",
              "feedback": "That's $\\omega$ in rad s⁻¹."
            },
            {
              "text": "0.10 rad m⁻¹",
              "feedback": "That's the wavelength, not $k$."
            },
            {
              "text": "63 rad m⁻¹",
              "correct": true,
              "feedback": "$k = 2\\pi/\\lambda = 2\\pi/0.10$."
            },
            {
              "text": "10 rad m⁻¹",
              "feedback": "$k = 2\\pi/\\lambda$, not $1/\\lambda$."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of the electric field E (V m⁻¹) against z (m) at t = 0: a sine wave of amplitude 24 V m⁻¹ that repeats every 0.10 m, drawn from 0 to 0.20 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "z (m)",
              "max": 0.2,
              "ticks": [
                0,
                0.05,
                0.1,
                0.15,
                0.2
              ]
            },
            "y": {
              "label": "E (V m⁻¹)",
              "max": 30,
              "ticks": [
                -24,
                0,
                24
              ],
              "min": -30
            },
            "lines": [
              {
                "points": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.003,
                    3.754
                  ],
                  [
                    0.005,
                    7.416
                  ],
                  [
                    0.008,
                    10.896
                  ],
                  [
                    0.01,
                    14.107
                  ],
                  [
                    0.013,
                    16.971
                  ],
                  [
                    0.015,
                    19.416
                  ],
                  [
                    0.018,
                    21.384
                  ],
                  [
                    0.02,
                    22.825
                  ],
                  [
                    0.022,
                    23.705
                  ],
                  [
                    0.025,
                    24.0
                  ],
                  [
                    0.028,
                    23.705
                  ],
                  [
                    0.03,
                    22.825
                  ],
                  [
                    0.033,
                    21.384
                  ],
                  [
                    0.035,
                    19.416
                  ],
                  [
                    0.037,
                    16.971
                  ],
                  [
                    0.04,
                    14.107
                  ],
                  [
                    0.043,
                    10.896
                  ],
                  [
                    0.045,
                    7.416
                  ],
                  [
                    0.048,
                    3.754
                  ],
                  [
                    0.05,
                    0.0
                  ],
                  [
                    0.053,
                    -3.754
                  ],
                  [
                    0.055,
                    -7.416
                  ],
                  [
                    0.058,
                    -10.896
                  ],
                  [
                    0.06,
                    -14.107
                  ],
                  [
                    0.062,
                    -16.971
                  ],
                  [
                    0.065,
                    -19.416
                  ],
                  [
                    0.068,
                    -21.384
                  ],
                  [
                    0.07,
                    -22.825
                  ],
                  [
                    0.073,
                    -23.705
                  ],
                  [
                    0.075,
                    -24.0
                  ],
                  [
                    0.077,
                    -23.705
                  ],
                  [
                    0.08,
                    -22.825
                  ],
                  [
                    0.083,
                    -21.384
                  ],
                  [
                    0.085,
                    -19.416
                  ],
                  [
                    0.087,
                    -16.971
                  ],
                  [
                    0.09,
                    -14.107
                  ],
                  [
                    0.092,
                    -10.896
                  ],
                  [
                    0.095,
                    -7.416
                  ],
                  [
                    0.098,
                    -3.754
                  ],
                  [
                    0.1,
                    -0.0
                  ],
                  [
                    0.103,
                    3.754
                  ],
                  [
                    0.105,
                    7.416
                  ],
                  [
                    0.107,
                    10.896
                  ],
                  [
                    0.11,
                    14.107
                  ],
                  [
                    0.113,
                    16.971
                  ],
                  [
                    0.115,
                    19.416
                  ],
                  [
                    0.118,
                    21.384
                  ],
                  [
                    0.12,
                    22.825
                  ],
                  [
                    0.123,
                    23.705
                  ],
                  [
                    0.125,
                    24.0
                  ],
                  [
                    0.128,
                    23.705
                  ],
                  [
                    0.13,
                    22.825
                  ],
                  [
                    0.133,
                    21.384
                  ],
                  [
                    0.135,
                    19.416
                  ],
                  [
                    0.138,
                    16.971
                  ],
                  [
                    0.14,
                    14.107
                  ],
                  [
                    0.143,
                    10.896
                  ],
                  [
                    0.145,
                    7.416
                  ],
                  [
                    0.148,
                    3.754
                  ],
                  [
                    0.15,
                    0.0
                  ],
                  [
                    0.153,
                    -3.754
                  ],
                  [
                    0.155,
                    -7.416
                  ],
                  [
                    0.158,
                    -10.896
                  ],
                  [
                    0.16,
                    -14.107
                  ],
                  [
                    0.163,
                    -16.971
                  ],
                  [
                    0.165,
                    -19.416
                  ],
                  [
                    0.168,
                    -21.384
                  ],
                  [
                    0.17,
                    -22.825
                  ],
                  [
                    0.173,
                    -23.705
                  ],
                  [
                    0.175,
                    -24.0
                  ],
                  [
                    0.178,
                    -23.705
                  ],
                  [
                    0.18,
                    -22.825
                  ],
                  [
                    0.183,
                    -21.384
                  ],
                  [
                    0.185,
                    -19.416
                  ],
                  [
                    0.188,
                    -16.971
                  ],
                  [
                    0.19,
                    -14.107
                  ],
                  [
                    0.193,
                    -10.896
                  ],
                  [
                    0.195,
                    -7.416
                  ],
                  [
                    0.198,
                    -3.754
                  ],
                  [
                    0.2,
                    -0.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "em-wave-nature.p-full-production",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Explain how an oscillating charge produces an electromagnetic wave and why a steady current does not. (b) Why could Hertz demonstrate electromagnetic waves with radio waves but not with visible light? (c) A non-magnetic medium has relative permittivity 4. Find the speed of electromagnetic waves in it.",
      "modelAnswer": "(a) An oscillating charge is accelerating, so its electric field changes with time and produces a changing magnetic field (displacement current), which in turn produces a changing electric field (Faraday's law).\nThe two fields regenerate each other and travel outwards as a wave whose frequency equals that of the charge; a steady current produces only fields that don't change with time, so nothing propagates.\n(b) Visible light has a frequency of about $10^{14}$–$10^{15}$ Hz, while electrical circuits can oscillate only up to about $10^{11}$ Hz.\nSo Hertz could produce and detect only lower-frequency (radio) waves with his circuits.\n(c) In the medium the speed is $v = 1/\\sqrt{\\mu_0 \\cdot 4\\varepsilon_0} = c/2 = 1.5 \\times 10^8$ m s⁻¹."
    },
  ],
  // practice-bank:end
};
