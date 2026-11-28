import type { Topic } from "../../schema";
import { ar } from "../shared";

export const earthSatellites: Topic = {
  id: "earth-satellites",
  title: "Earth satellites",
  summary: "A satellite is falling all the time. It just keeps missing the Earth.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "The International Space Station orbits about 400 km up.",
        "At that height, $g$ is still about 89% of its value on the ground.",
      ],
      question: {
        kind: "mcq",
        id: "earth-satellites.why-not-fall",
        question: "So why doesn't the space station fall down?",
        options: [
          {
            text: "There's no gravity in space",
            feedback:
              "Gravity at 400 km is almost as strong as on the ground. Without it, the station would fly off in a straight line.",
          },
          {
            text: "Its engines hold it up",
            feedback: "Its engines only fire now and then, to correct small drifts. Most of the time they're off.",
          },
          {
            text: "It is falling, but it moves sideways so fast that it keeps missing the Earth",
            correct: true,
            feedback: "Yes. Strange but true. Let's see how that works.",
          },
        ],
      },
    },
    {
      type: "predict",
      messages: [
        "Newton imagined a cannon on a very tall mountain, firing horizontally.",
        "A slow shot curves down and lands nearby. A faster shot lands farther away. But the Earth is round, so the ground curves away under the ball too.",
      ],
      question: {
        kind: "mcq",
        id: "earth-satellites.cannon",
        question: "Fire it fast enough and the ball...",
        options: [
          {
            text: "Lands on the far side of the Earth",
            feedback: "Faster still, and the ground curves away as fast as the ball falls. It never lands.",
          },
          {
            text: "Goes all the way round and never lands",
            correct: true,
            feedback: "Yes. That's an orbit. Try it below.",
          },
          {
            text: "Flies off in a straight line",
            feedback: "Gravity bends the path at every speed. Even an escaping ball curves; it just never comes back.",
          },
        ],
      },
    },
    {
      type: "visual",
      visual: "newton-cannon",
      caption:
        "Drag the speed. Too slow and the ball lands. At about 7.9 km/s it circles the Earth. At about 11.2 km/s it escapes. The mountain is drawn far too tall so you can see the paths, and air is ignored.",
    },
    {
      type: "chat",
      messages: [
        "For a circular orbit, gravity supplies exactly the centripetal force needed to bend the path into a circle.",
        "At radius $r = R_E + h$: $\\frac{mv^2}{r} = \\frac{GM_Em}{r^2}$. The satellite's mass cancels.",
        "So $v = \\sqrt{GM_E/r}$. Just above the surface, this is $\\sqrt{gR_E} \\approx$ **7.9 km/s**.",
      ],
    },
    {
      type: "name-it",
      intro: "Two results to remember for any satellite in a circular orbit.",
      term: "Orbital speed and period",
      statement:
        "A satellite at height $h$ moves with orbital speed $v_o = \\sqrt{GM_E/(R_E + h)}$, whatever its mass.\nIts period is $T = 2\\pi\\sqrt{(R_E + h)^3/GM_E}$, so $T^2 \\propto (R_E + h)^3$: Kepler's third law, for satellites.",
      formula: "v_o = \\sqrt{\\dfrac{GM_E}{R_E + h}}",
    },
    {
      type: "derivation",
      title: "Orbital speed, period and Kepler's third law",
      steps: [
        "A satellite at height $h$ circles at radius $r = R_E + h$. Gravity provides the centripetal force: $\\frac{mv_o^2}{r} = \\frac{GM_Em}{r^2}$, so $v_o = \\sqrt{\\frac{GM_E}{r}}$.",
        "Period = circumference ÷ speed: $T = \\frac{2\\pi r}{\\sqrt{GM_E/r}} = 2\\pi\\sqrt{\\frac{r^3}{GM_E}}$.",
        "Square it: $T^2 = \\frac{4\\pi^2}{GM_E}\\,r^3$, so $T^2 \\propto r^3$. That's Kepler's third law.",
        "Close to the surface ($r \\approx R_E$, $GM_E = gR_E^2$): $v_o = \\sqrt{gR_E}$, while $v_e = \\sqrt{2gR_E} = \\sqrt 2\\,v_o$.",
      ],
      result: "\\begin{gathered}v_o = \\sqrt{\\frac{GM_E}{R_E + h}} \\\\ T = 2\\pi\\sqrt{\\frac{(R_E + h)^3}{GM_E}}\\end{gathered}",
    },
    {
      type: "trap",
      messages: ["Two satellites, one at 500 km and one at 20,000 km."],
      question: {
        kind: "mcq",
        id: "earth-satellites.higher-faster",
        question: "Which one moves faster?",
        options: [
          {
            text: "The higher one, because it has a bigger circle to cover",
            feedback:
              "It does have a bigger circle, but that's why its period is longer, not why it's faster. Look at $v = \\sqrt{GM/r}$: bigger $r$, smaller $v$.",
          },
          {
            text: "The lower one",
            correct: true,
            feedback: "Yes. Gravity is stronger close in, so a lower satellite must move faster to keep missing the Earth.",
          },
          {
            text: "Same speed, since it's the same Earth pulling",
            feedback: "The pull gets weaker with distance, so the speed needed to stay in orbit changes too.",
          },
        ],
      },
      after: [
        "Higher orbits are slower **and** longer, so their periods grow fast.",
        "A satellite just above the surface would take $T = 2\\pi\\sqrt{R_E/g} \\approx 85$ minutes. The space station, at 400 km, takes about 92.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Now the floating astronauts. Gravity up there is nearly full strength, so that's not why. The astronaut and the station are **both falling** with the same acceleration. Nothing presses the astronaut against the floor, so they feel weightless.",
        "It's the same feeling as the drop of a giant wheel at a mela, except it never stops.",
      ],
    },
    {
      type: "worked",
      problem: "The space station orbits 400 km above the Earth. Find its speed and period. ($R_E = 6.37 \\times 10^6$ m, $GM_E = 4.0 \\times 10^{14}$ N m² kg⁻¹)",
      steps: [
        "Orbit radius: $r = 6.37 \\times 10^6 + 0.40 \\times 10^6 = 6.77 \\times 10^6$ m.",
        "$v_o = \\sqrt{\\frac{GM_E}{r}} = \\sqrt{\\frac{4.0 \\times 10^{14}}{6.77 \\times 10^6}}$ $\\approx 7.7 \\times 10^3$ m s⁻¹.",
        "$T = \\frac{2\\pi r}{v_o} = \\frac{2\\pi \\times 6.77 \\times 10^6}{7.7 \\times 10^3}$ $\\approx 5500$ s.",
      ],
      answer: "About 7.7 km/s; one orbit every 92 minutes.",
    },
    {
      type: "explain-it",
      id: "earth-satellites.explain-float",
      prompt:
        "Gravity at the space station is about 89% as strong as on the ground. Explain why astronauts there still float.",
      modelAnswer:
        "The astronaut and the station are both in free fall around the Earth with the same acceleration. Because they fall together, the floor doesn't push up on the astronaut, so there is no normal force and they feel weightless. Gravity is still acting; it's what keeps them in orbit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "earth-satellites.exam-mass",
          question: "Does the orbital speed of a satellite depend on its mass?",
          modelAnswer: "No. $v_o = \\sqrt{GM_E/(R_E + h)}$ depends only on the Earth's mass and the orbit's radius.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "earth-satellites.exam-ar-period",
          question:
            "**Assertion (A):** A satellite in a higher orbit has a longer time period.\n**Reason (R):** For a satellite, $T^2$ is proportional to $(R_E + h)^3$.",
          options: ar(0, [
            "Correct. Bigger $R_E + h$ gives a bigger $T$, directly from Kepler's third law.",
            "R does explain A: $T \\propto (R_E + h)^{3/2}$ grows with height.",
            "R is true. It's Kepler's third law, applied to satellites.",
            "A is true. Higher satellites are slower and travel farther per orbit.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "earth-satellites.exam-near-surface",
          question:
            "Find the orbital speed and period of a satellite orbiting just above the Earth's surface. ($g = 9.8$ m s⁻², $R_E = 6.4 \\times 10^6$ m)",
          modelAnswer:
            "$v = \\sqrt{gR_E} = \\sqrt{9.8 \\times 6.4 \\times 10^6} \\approx 7.9 \\times 10^3$ m s⁻¹ (7.9 km/s).\n$T = 2\\pi R_E / v = 2\\pi\\sqrt{R_E/g} \\approx 5.1 \\times 10^3$ s, about 85 minutes.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "earth-satellites.exam-4r",
          question:
            "Satellite A orbits at radius $r$ with period $T$. Satellite B orbits the same planet at radius $4r$. B's period is:",
          options: [
            { text: "$2T$", feedback: "That's $4^{1/2}$. Kepler's law gives $T \\propto r^{3/2}$." },
            { text: "$4T$", feedback: "Period isn't proportional to radius. Use $T^2 \\propto r^3$." },
            { text: "$8T$", correct: true, feedback: "Yes. $T \\propto r^{3/2}$, and $4^{3/2} = 8$." },
            { text: "$16T$", feedback: "That's $4^2$. Square the period, cube the radius: $T \\propto r^{3/2}$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Satellite", meaning: "A body that revolves around a planet in an orbit; the Moon is Earth's natural satellite." },
        { term: "Orbital speed", meaning: "The speed a satellite needs to move in a circular orbit at a given height, for which gravity provides exactly the centripetal force." },
        { term: "Geostationary satellite", meaning: "A satellite in an equatorial orbit with a period of 24 h, moving in the same sense as Earth's rotation, so it stays above the same point on the equator." },
        { term: "Polar satellite", meaning: "A low satellite in a north–south orbit over the poles; as Earth turns beneath it, it scans the whole surface." },
      ],
      formulas: [
        { tex: "v_o = \\sqrt{\\frac{GM}{R + h}}", note: "Orbital speed.", units: "m s⁻¹" },
        { tex: "T = 2\\pi\\sqrt{\\frac{(R + h)^3}{GM}}", note: "Period.", units: "s" },
      ],
      points: [
        "Close to the surface: $v_o \\approx 7.9$ km s⁻¹, $T \\approx 85$ min.",
        "Geostationary: equatorial, $T$ = 24 h, about 36 000 km up.",
        "Polar satellites pass over the poles; used for mapping and weather.",
        "Astronauts feel weightless because they're in free fall.",
      ],
      mistakes: [
        "Don't use $h$ in place of $R + h$.",
        "Don't think orbital speed depends on the satellite's mass.",
        "Don't say astronauts are weightless because there's no gravity.",
      ],
      examTips: [
        "Gravity provides the centripetal force: equate them.",
        "Use $r = R + h$, not $h$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "earth-satellites.p-geo-period",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The period of a geostationary satellite is",
      "options": [
        {
          "text": "about 85 minutes",
          "feedback": "That is the period of a satellite just above the surface."
        },
        {
          "text": "24 hours",
          "correct": true,
          "feedback": "It turns with the Earth, so it stays above the same point."
        },
        {
          "text": "27 days",
          "feedback": "That is roughly the Moon's period."
        },
        {
          "text": "12 hours",
          "feedback": "It must match the Earth's rotation period of one day."
        }
      ]
    },
    {
      "id": "earth-satellites.p-speed-ratio",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Two satellites orbit the Earth with radii $r$ and $4r$. Find the ratio of their orbital speeds.",
      "modelAnswer": "The orbital speed is $v = \\sqrt{GM/r}$, so $v \\propto 1/\\sqrt r$.\nSo the ratio of speeds is $v_1 : v_2 = \\sqrt{4} : 1 = 2 : 1$; the lower satellite moves twice as fast."
    },
    {
      "id": "earth-satellites.p-geo-polar",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between geostationary and polar satellites, giving one use of each.",
      "modelAnswer": "A geostationary satellite orbits above the equator, from west to east, with a period of 24 h, so it stays above the same point at about 36 000 km height.\nA polar satellite orbits low (about 500–800 km) over the poles, and the Earth turns under it, so it views the whole surface over time.\nGeostationary satellites are used for communication and TV broadcasting; polar satellites are used for weather, mapping and remote sensing."
    },
    {
      "id": "earth-satellites.p-orbit-v-t",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Derive the orbital speed and period of a satellite at height $h$ above the Earth. Find their values just above the surface. Take $g = 9.8$ m s⁻² and $R = 6.4 \\times 10^6$ m.",
      "modelAnswer": "Gravity provides the centripetal force: $\\dfrac{GMm}{(R + h)^2} = \\dfrac{mv^2}{R + h}$, so the orbital speed is $v = \\sqrt{\\dfrac{GM}{R + h}}$.\nThe period is the circumference divided by the speed: $T = 2\\pi(R + h)/v = 2\\pi\\sqrt{(R + h)^3/GM}$.\nJust above the surface, $v = \\sqrt{gR} \\approx 7.9$ km s⁻¹ and $T = 2\\pi R/v \\approx 5080$ s, about 85 minutes."
    },
    {
      "id": "earth-satellites.p-satellite-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) What is a satellite? (b) Derive the orbital speed of a satellite at radius $r$. (c) Derive its period. (d) What conditions must a geostationary satellite meet? (e) Give two uses of artificial satellites.",
      "modelAnswer": "(a) A satellite is a body that revolves round a planet in an orbit; the Moon is the Earth's natural satellite.\n(b) Gravity supplies the centripetal force, $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so the orbital speed is $v = \\sqrt{GM/r}$.\n(c) The period is $T = \\dfrac{2\\pi r}{v} = 2\\pi\\sqrt{\\dfrac{r^3}{GM}}$.\n(d) A geostationary satellite must orbit above the equator, from west to east, with a period of exactly 24 h, which puts it about 36 000 km up.\n(e) Satellites are used for communication and TV, and for weather forecasting and navigation (GPS)."
    },
    {
      "id": "earth-satellites.p-geo-height",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Find the height and orbital speed of a geostationary satellite. Take $GM_E = 4.0 \\times 10^{14}$ N m² kg⁻¹, $R_E = 6.4 \\times 10^6$ m and $T = 86\\,400$ s.",
      "modelAnswer": "For a circular orbit $T^2 = \\dfrac{4\\pi^2r^3}{GM}$, so $r^3 = \\dfrac{GMT^2}{4\\pi^2}$.\nSubstituting gives $r^3 = \\dfrac{4.0 \\times 10^{14} \\times (86\\,400)^2}{39.5} \\approx 7.6 \\times 10^{22}$ m³.\nTaking the cube root, the orbital radius is $r \\approx 4.2 \\times 10^7$ m.\nSo the height above the surface is $r - R_E \\approx 3.6 \\times 10^7$ m, about 36 000 km.\nIts orbital speed is $v = 2\\pi r/T \\approx 2\\pi \\times 4.2 \\times 10^7/86\\,400 \\approx 3.1$ km s⁻¹."
    },
    {
      "id": "earth-satellites.p-ar-geo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A geostationary satellite stays above the same point on the equator.\n**Reason (R):** Geostationary satellites are used for communication.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. It stays above one point because its period equals the Earth's rotation period."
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
      "id": "earth-satellites.p-case-sats",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Satellites are kept in orbit by gravity, which provides the centripetal force. A geostationary satellite orbits above the equator, from west to east, once every 24 hours, about 36 000 km up. Polar satellites orbit much lower, over the poles, and scan the whole Earth.",
      "parts": [
        {
          "kind": "mcq",
          "id": "earth-satellites.p-case-sats-1",
          "question": "The force that keeps a satellite in orbit is",
          "options": [
            {
              "text": "air resistance",
              "feedback": "There's almost no air up there."
            },
            {
              "text": "its rocket engine",
              "feedback": "No engine is needed once in orbit."
            },
            {
              "text": "a centrifugal force",
              "feedback": "Gravity provides the centripetal force."
            },
            {
              "text": "the Earth's gravity",
              "correct": true,
              "feedback": "It provides the centripetal force."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "earth-satellites.p-case-sats-2",
          "question": "The period of a geostationary satellite is",
          "options": [
            {
              "text": "1 year",
              "feedback": "That's the Earth's orbit."
            },
            {
              "text": "12 hours",
              "feedback": "It must match one Earth day."
            },
            {
              "text": "90 minutes",
              "feedback": "That's for low orbits."
            },
            {
              "text": "24 hours",
              "correct": true,
              "feedback": "It matches the Earth's rotation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "earth-satellites.p-case-sats-3",
          "question": "Geostationary satellites are mainly used for",
          "options": [
            {
              "text": "studying the Moon",
              "feedback": "They look at the Earth."
            },
            {
              "text": "communication and TV",
              "correct": true,
              "feedback": "They stay fixed in the sky."
            },
            {
              "text": "measuring $g$",
              "feedback": "They're used for communication."
            },
            {
              "text": "mapping the whole Earth",
              "feedback": "That's polar satellites."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "earth-satellites.p-case-sats-4",
          "question": "Compared with a geostationary satellite, a low polar satellite moves",
          "options": [
            {
              "text": "at the same speed",
              "feedback": "Speed depends on orbit radius."
            },
            {
              "text": "slower",
              "feedback": "Lower orbits are faster."
            },
            {
              "text": "faster",
              "correct": true,
              "feedback": "$v = \\sqrt{GM/r}$: lower orbit, higher speed."
            },
            {
              "text": "backwards",
              "feedback": "It moves north–south over the poles."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
