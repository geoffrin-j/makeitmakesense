import type { Topic } from "../../schema";
import { ar } from "../shared";

export const driftVelocity: Topic = {
  id: "drift-velocity",
  title: "Drift of electrons and mobility",
  summary: "Electrons in a wire crawl along at a fraction of a millimetre per second. So why does a bulb light the instant you flip the switch?",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["In a typical household wire carrying a few amperes, the electrons drift at about 0.1 mm per second."],
      question: {
        kind: "mcq",
        id: "drift-velocity.instant",
        question: "Then why does the bulb light almost instantly?",
        options: [
          {
            text: "The field is set up along the whole wire at nearly the speed of light, so electrons everywhere start drifting at once",
            correct: true,
            feedback: "Yes. The electrons near the bulb don't have to come from the switch.",
          },
          { text: "The electrons speed up to the speed of light when you switch on", feedback: "Their drift stays tiny." },
          { text: "It doesn't: there's a delay of several hours", feedback: "The field travels fast; electrons all along the wire move at once." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Without a field, free electrons move randomly and keep colliding with the ions of the metal. Averaged over many electrons, their velocity is zero.",
        "Apply a field E. Between collisions, each electron accelerates at a = −eE/m. After each collision it starts off in a random direction again, so the extra velocity it picks up only lasts until its next collision.",
        "The average time between collisions is the **relaxation time** τ, about 10⁻¹⁴ s in metals.",
      ],
    },
    {
      type: "derivation",
      title: "Drift velocity",
      steps: [
        "Just after a collision, an electron's velocity is $\\vec v_i$ (random). After a time $t_i$: $\\vec V_i = \\vec v_i - \\frac{e\\vec E}{m}t_i$.",
        "Averaging over all the electrons, the random $\\vec v_i$ average to zero, and the average of $t_i$ is τ.",
        "So the average velocity, the drift velocity, is $\\vec v_d = -\\frac{e\\vec E}{m}\\tau$.",
      ],
      result: "\\vec v_d = -\\frac{e\\tau}{m}\\vec E",
    },
    {
      type: "derivation",
      title: "Current and resistivity from drift",
      steps: [
        "In time Δt, electrons within a length $v_d\\Delta t$ cross a section of area A: that's $nAv_d\\Delta t$ electrons, where n is the number per unit volume.",
        "So $I = neAv_d$, and the current density is $j = nev_d$.",
        "Putting in $v_d = \\frac{e\\tau E}{m}$: $j = \\frac{ne^2\\tau}{m}E$.",
        "Comparing with $j = \\sigma E$: $\\sigma = \\frac{ne^2\\tau}{m}$, and $\\rho = \\frac{m}{ne^2\\tau}$. This is Ohm's law, explained by drift.",
      ],
      result: "I = neAv_d,\\quad \\rho = \\frac{m}{ne^2\\tau}",
    },
    {
      type: "name-it",
      term: "Mobility",
      statement:
        "Mobility μ is the drift speed per unit electric field. Its SI unit is m² V⁻¹ s⁻¹. For electrons, μ = eτ/m.",
      formula: "\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "drift-velocity.thin",
        question: "Two copper wires of different thickness are joined in series. In which is the drift speed larger?",
        options: [
          { text: "The thin one", correct: true, feedback: "Yes. Same I and n: v_d = I/(neA) is larger where A is smaller." },
          { text: "The thick one", feedback: "Larger area means smaller drift for the same current." },
          { text: "They are the same", feedback: "The current is the same, but the area differs." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The potential difference across a wire is doubled, keeping its temperature fixed."],
      question: {
        kind: "mcq",
        id: "drift-velocity.double",
        question: "What happens to the drift speed and to the relaxation time?",
        options: [
          { text: "The drift speed doubles; the relaxation time stays the same", correct: true, feedback: "Yes. v_d ∝ E, and τ depends on the material and temperature." },
          { text: "Both double", feedback: "τ is set by collisions, not by E." },
          { text: "The drift speed stays the same; τ halves", feedback: "v_d = eEτ/m: doubling E doubles v_d." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A copper wire of cross-section 1.0 × 10⁻⁶ m² carries 1.5 A. Copper has 8.5 × 10²⁸ free electrons per m³. Find the drift speed.",
      steps: [
        "$v_d = \\frac{I}{neA}$.",
        "$neA = 8.5 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 10^{-6}$ $= 1.36 \\times 10^4$ C m⁻¹.",
        "$v_d = \\frac{1.5}{1.36 \\times 10^4}$ $\\approx 1.1 \\times 10^{-4}$ m s⁻¹.",
      ],
      answer: "About 0.11 mm s⁻¹.",
    },
    {
      type: "explain-it",
      id: "drift-velocity.explain",
      prompt: "Derive the relation between current and drift velocity, and use it to obtain an expression for resistivity.",
      modelAnswer:
        "Let n be the number of free electrons per unit volume and v_d their drift speed. In time Δt, all the electrons within a length v_dΔt of a section of area A cross it, so the charge crossing is neAv_dΔt and the current is I = neAv_d. The drift velocity is v_d = eEτ/m, where τ is the relaxation time. So the current density j = I/A = nev_d = (ne²τ/m)E. Comparing with j = σE gives the conductivity σ = ne²τ/m, and the resistivity ρ = m/(ne²τ).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "drift-velocity.exam-mobility",
          question: "Define mobility of a charge carrier and give its SI unit.",
          modelAnswer: "Mobility is the drift speed per unit electric field, μ = v_d/E; unit m² V⁻¹ s⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "drift-velocity.exam-ar-temp",
          question:
            "**Assertion (A):** The resistivity of a metal increases with temperature.\n**Reason (R):** At higher temperature, electrons collide more often with the vibrating ions, so the relaxation time decreases.",
          options: ar(0, [
            "Correct. ρ = m/(ne²τ), and τ falls.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "drift-velocity.exam-tau",
          question: "Electrons in a metal have a relaxation time of 2.5 × 10⁻¹⁴ s. Find their mobility. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)",
          modelAnswer: "μ = eτ/m = 1.6 × 10⁻¹⁹ × 2.5 × 10⁻¹⁴/9.1 × 10⁻³¹.\nμ ≈ 4.4 × 10⁻³ m² V⁻¹ s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "drift-velocity.exam-length",
          question: "The length of a wire is doubled while the same potential difference is kept across it. The drift speed of its electrons:",
          options: [
            { text: "halves", correct: true, feedback: "Yes. E = V/l halves, so v_d = eEτ/m halves." },
            { text: "doubles", feedback: "The field falls when l rises at fixed V." },
            { text: "stays the same", feedback: "E changes." },
            { text: "becomes one quarter", feedback: "v_d ∝ E ∝ 1/l." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Drift velocity", meaning: "Average velocity of free electrons in a field; opposite to E." },
        { term: "Relaxation time", meaning: "Average time between collisions, τ (~10⁻¹⁴ s)." },
        { term: "Mobility", meaning: "μ = v_d/E = eτ/m; unit m² V⁻¹ s⁻¹." },
      ],
      formulas: [
        { tex: "\\vec v_d = -\\frac{e\\tau}{m}\\vec E", note: "Drift velocity." },
        { tex: "I = neAv_d", note: "Current from drift." },
        { tex: "\\rho = \\frac{m}{ne^2\\tau}", note: "Resistivity from drift." },
      ],
      points: ["Drift speed ~10⁻⁴ m s⁻¹; random speeds ~10⁵ m s⁻¹.", "Bulbs light instantly because the field spreads quickly."],
      mistakes: ["Don't say electrons travel from switch to bulb."],
      examTips: ["v_d = I/(neA): thinner wire, faster drift."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "drift-velocity.p-ar-opp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Free electrons in a metal drift opposite to the direction of the applied electric field.\n**Reason (R):** The drift speed of electrons is much smaller than their random thermal speed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. A follows from the negative charge of electrons."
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
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "drift-velocity.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is meant by drift velocity? Derive an expression for it in terms of the relaxation time, and hence show that I = neAv_d.",
      "modelAnswer": "Drift velocity is the average velocity that the free electrons of a conductor acquire in the direction opposite to an applied electric field.\nBetween collisions, each electron has an acceleration −eE/m, so after a time t its velocity is v = u − eEt/m, where u is its random velocity after the last collision.\nAveraging over all electrons, the random velocities average to zero and t averages to the relaxation time τ, so v_d = −eEτ/m.\nIn time Δt, all electrons within a length v_dΔt of a section of area A cross it: that is nAv_dΔt electrons, carrying charge neAv_dΔt.\nSo the current is I = neAv_d, where n is the number of free electrons per unit volume."
    },
    {
      "id": "drift-velocity.p-narrow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A steady current flows through a wire whose cross-section varies along its length. The drift speed is greatest where the wire is",
      "options": [
        {
          "text": "longest",
          "feedback": "It's about area at each section."
        },
        {
          "text": "thickest",
          "feedback": "More area means slower drift."
        },
        {
          "text": "thinnest",
          "correct": true,
          "feedback": "v_d = I/(neA): smallest A, largest v_d."
        },
        {
          "text": "the same everywhere",
          "feedback": "Same I, but A varies."
        }
      ]
    },
    {
      "id": "drift-velocity.p-mobility-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Electrons in a wire drift at 2 × 10⁻⁴ m s⁻¹ in a field of 0.05 V m⁻¹. Find their mobility and the relaxation time. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)",
      "modelAnswer": "The mobility is μ = v_d/E = 2 × 10⁻⁴/0.05 = 4 × 10⁻³ m² V⁻¹ s⁻¹.\nThe relaxation time is τ = μm/e = 4 × 10⁻³ × 9.1 × 10⁻³¹/1.6 × 10⁻¹⁹ ≈ 2.3 × 10⁻¹⁴ s."
    },
    {
      "id": "drift-velocity.p-copper-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A copper wire of cross-sectional area 2 mm² carries a current of 3.4 A. Copper has about 8.5 × 10²⁸ free electrons per cubic metre.",
      "parts": [
        {
          "kind": "mcq",
          "id": "drift-velocity.p-copper-m-1",
          "question": "The drift speed of the electrons is about",
          "options": [
            {
              "text": "2.5 × 10⁻⁴ m s⁻¹",
              "feedback": "Check: neA = 2.72 × 10⁴."
            },
            {
              "text": "1.25 × 10⁻⁴ m s⁻¹",
              "correct": true,
              "feedback": "I/(neA) = 3.4/(2.72 × 10⁴)."
            },
            {
              "text": "3 × 10⁸ m s⁻¹",
              "feedback": "That's the speed of light, not the drift."
            },
            {
              "text": "1.25 × 10⁻¹ m s⁻¹",
              "feedback": "Convert 2 mm² to 2 × 10⁻⁶ m²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-copper-m-2",
          "question": "At this speed, an electron would take about how long to drift 1 m?",
          "options": [
            {
              "text": "8 s",
              "feedback": "1/(1.25 × 10⁻⁴) s."
            },
            {
              "text": "1 s",
              "feedback": "Drift is very slow."
            },
            {
              "text": "8 × 10⁷ s",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "8000 s, over 2 hours",
              "correct": true,
              "feedback": "1/(1.25 × 10⁻⁴)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-copper-m-3",
          "question": "A lamp lights almost instantly when switched on because",
          "options": [
            {
              "text": "current doesn't need electrons",
              "feedback": "In metals, electrons carry it."
            },
            {
              "text": "the field is set up throughout the wire almost at once, so electrons everywhere start drifting",
              "correct": true,
              "feedback": "Electrons near the lamp start moving at once."
            },
            {
              "text": "the electrons travel at the speed of light",
              "feedback": "They drift slowly."
            },
            {
              "text": "the lamp stores charge",
              "feedback": "It doesn't."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-copper-m-4",
          "question": "If the current is doubled in the same wire, the drift speed",
          "options": [
            {
              "text": "quadruples",
              "feedback": "It's proportional to I."
            },
            {
              "text": "doubles",
              "correct": true,
              "feedback": "v_d ∝ I."
            },
            {
              "text": "stays the same",
              "feedback": "v_d ∝ I."
            },
            {
              "text": "halves",
              "feedback": "v_d = I/(neA)."
            }
          ]
        }
      ]
    },
    {
      "id": "drift-velocity.p-rho-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using the idea of drift velocity, derive an expression for the resistivity of a metal in terms of the relaxation time. Use it to explain how the resistivity of metals and of semiconductors changes with temperature.",
      "modelAnswer": "The drift speed of electrons in a field E is v_d = eEτ/m, and the current density is j = nev_d.\nSo j = (ne²τ/m)E; comparing with j = σE gives the conductivity σ = ne²τ/m and the resistivity ρ = m/(ne²τ).\nIn a metal, n is practically independent of temperature, but τ falls because the ions vibrate more and collisions are more frequent.\nSo the resistivity of a metal increases with temperature.\nIn a semiconductor, n increases sharply with temperature, which outweighs the fall in τ, so its resistivity decreases."
    },
    {
      "id": "drift-velocity.p-both-double",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Both the potential difference across a wire and its length are doubled. The drift speed of its electrons",
      "options": [
        {
          "text": "halves",
          "feedback": "Both V and l double."
        },
        {
          "text": "quadruples",
          "feedback": "E is unchanged."
        },
        {
          "text": "stays the same",
          "correct": true,
          "feedback": "E = V/l is unchanged."
        },
        {
          "text": "doubles",
          "feedback": "The field V/l doesn't change."
        }
      ]
    },
    {
      "id": "drift-velocity.p-ar-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** If the length of a wire is doubled at a fixed potential difference, the drift speed of its electrons halves.\n**Reason (R):** The drift speed is proportional to the electric field in the wire, which equals V/l.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
      "id": "drift-velocity.p-ratio-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Two wires of the same material, with diameters in the ratio 1 : 2, are joined in series and carry a current. Find the ratio of the drift speeds in them.",
      "modelAnswer": "The same current flows through both, and v_d = I/(neA), so v_d ∝ 1/A ∝ 1/d².\nSo the ratio of drift speeds is 2² : 1² = 4 : 1, faster in the thinner wire."
    },
    {
      "id": "drift-velocity.p-tau-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Copper has about 8.5 × 10²⁸ free electrons per m³ and a resistivity of 1.7 × 10⁻⁸ Ω m at room temperature. (e = 1.6 × 10⁻¹⁹ C, m = 9.1 × 10⁻³¹ kg)",
      "parts": [
        {
          "kind": "mcq",
          "id": "drift-velocity.p-tau-d-1",
          "question": "The relaxation time of electrons in copper is about",
          "options": [
            {
              "text": "4 × 10¹³ s",
              "feedback": "That's 1/τ."
            },
            {
              "text": "2.5 × 10⁻⁸ s",
              "feedback": "Square e in the denominator."
            },
            {
              "text": "1.7 × 10⁻⁸ s",
              "feedback": "That's ρ in Ω m."
            },
            {
              "text": "2.5 × 10⁻¹⁴ s",
              "correct": true,
              "feedback": "τ = m/(ne²ρ)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-tau-d-2",
          "question": "Their mobility is about",
          "options": [
            {
              "text": "2.5 × 10⁻¹⁴ m² V⁻¹ s⁻¹",
              "feedback": "That's τ."
            },
            {
              "text": "4.3 × 10⁻³ m² V⁻¹ s⁻¹",
              "correct": true,
              "feedback": "μ = eτ/m."
            },
            {
              "text": "1.6 × 10⁻¹⁹ m² V⁻¹ s⁻¹",
              "feedback": "That's e."
            },
            {
              "text": "4.3 × 10³ m² V⁻¹ s⁻¹",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-tau-d-3",
          "question": "When copper is heated, its resistivity rises mainly because",
          "options": [
            {
              "text": "n decreases",
              "feedback": "n is nearly constant in a metal."
            },
            {
              "text": "τ decreases as the ions vibrate more",
              "correct": true,
              "feedback": "More frequent collisions."
            },
            {
              "text": "the electrons' mass increases",
              "feedback": "m is constant."
            },
            {
              "text": "e decreases",
              "feedback": "Charge is constant."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "drift-velocity.p-tau-d-4",
          "question": "In the formula ρ = m/(ne²τ), the quantity that changes most with temperature in a semiconductor is",
          "options": [
            {
              "text": "e",
              "feedback": "Constant."
            },
            {
              "text": "τ",
              "feedback": "τ changes, but n changes far more."
            },
            {
              "text": "m",
              "feedback": "Constant."
            },
            {
              "text": "n",
              "correct": true,
              "feedback": "Many more carriers are freed when hot."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
