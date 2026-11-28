import type { Topic } from "../../schema";
import { ar } from "../shared";

export const huygensLaws: Topic = {
  id: "huygens-laws",
  title: "Reflection and refraction with wavefronts",
  summary: "Line up marching soldiers walking from road onto sand: the first ones to slow down make the whole line swing. That's refraction.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A row of students marches side by side across a road, at an angle, onto a sandy field where everyone walks more slowly."],
      question: {
        kind: "mcq",
        id: "huygens-laws.march",
        question: "What happens to the direction of the row?",
        options: [
          {
            text: "It swings round, because the students who reach the sand first slow down first",
            correct: true,
            feedback: "Yes. One end slows while the other still moves fast, so the line turns. That's exactly how a wavefront bends on entering a slower medium.",
          },
          { text: "It carries on in the same direction, just slower", feedback: "Only if they all reached the sand together (head-on). At an angle, one end slows first and the line turns." },
          { text: "It reverses", feedback: "They keep going forward, but the line changes direction." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Let a plane wavefront AB hit a flat boundary at an angle $i$. Point A touches the boundary first. In medium 1 the speed is $v_1$, in medium 2 it's $v_2$.",
        "While point B travels the extra distance BC = $v_1\\tau$ to reach the boundary at C, the wavelet from A spreads into medium 2 with radius AE = $v_2\\tau$. The tangent from C to that wavelet is the refracted wavefront CE.",
      ],
    },
    {
      type: "derivation",
      title: "Snell's law from Huygens principle",
      steps: [
        "Incident wavefront AB meets the surface at A at angle $i$; B reaches C after time τ, so $BC = v_1\\tau$.",
        "In the same time the secondary wavelet from A travels $AE = v_2\\tau$ into medium 2. The refracted wavefront is the tangent CE from C to this wavelet, at angle $r$ to the surface.",
        "In right-angled triangle ABC: $\\sin i = \\frac{BC}{AC} = \\frac{v_1\\tau}{AC}$. In right-angled triangle AEC: $\\sin r = \\frac{AE}{AC} = \\frac{v_2\\tau}{AC}$.",
        "Dividing: $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}$.",
        "With $n_1 = c/v_1$ and $n_2 = c/v_2$: $n_1\\sin i = n_2\\sin r$, which is Snell's law.",
      ],
      result: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "huygens-laws.frequency",
        question: "Light passes from air into glass. Which quantity stays the same?",
        options: [
          {
            text: "Frequency",
            correct: true,
            feedback: "Yes. The frequency is set by the source; atoms at the boundary oscillate at the incoming frequency. Speed and wavelength both drop by the factor n.",
          },
          { text: "Wavelength", feedback: "Wavelength shrinks: λ₂ = λ₁v₂/v₁." },
          { text: "Speed", feedback: "Light is slower in glass: v = c/n." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Speed and wavelength in a medium",
      statement: "Frequency stays the same across a boundary, so wavelength scales with speed:",
      formula: "\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2}, \\qquad \\lambda_{medium} = \\frac{\\lambda_{vacuum}}{n}",
    },
    {
      type: "derivation",
      title: "Law of reflection from Huygens principle",
      steps: [
        "Wavefront AB strikes a reflecting surface at angle $i$. While B travels to C, $BC = v\\tau$, the reflected wavelet from A grows to radius $AE = v\\tau$ (same medium, same speed).",
        "The reflected wavefront is the tangent CE from C to this wavelet, making angle $r$ with the surface.",
        "Right-angled triangles ABC and AEC share the hypotenuse AC and have $BC = AE$, so they are congruent.",
        "Hence $\\angle i = \\angle r$: the angle of reflection equals the angle of incidence.",
      ],
      result: "i = r",
    },
    {
      type: "chat",
      messages: [
        "Huygens' construction also works for **refraction into a rarer medium** ($v_2 > v_1$): the wavelet in medium 2 grows faster, so the wavefront bends away from the normal. If $i$ is large enough that $\\sin r$ would exceed 1, no refracted wavefront can form: total internal reflection, with $\\sin i_c = n_2/n_1$.",
      ],
    },
    {
      type: "trap",
      messages: ["Light of wavelength 600 nm in air enters water (n = 4/3)."],
      question: {
        kind: "mcq",
        id: "huygens-laws.colour",
        question: "Its wavelength in water is 450 nm. Does it look a different colour to a diver under water?",
        options: [
          { text: "No: colour depends on frequency, which hasn't changed", correct: true, feedback: "Yes. The eye responds to frequency (photon energy), and frequency is unchanged in water." },
          { text: "Yes: 450 nm is blue, so it looks blue", feedback: "450 nm in water isn't the same as 450 nm in air. The frequency, which sets the colour, is unchanged." },
          { text: "Yes: it looks redder", feedback: "Frequency is unchanged, so the colour is unchanged." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Yellow light of wavelength 600 nm in vacuum enters glass of refractive index 1.5. Find its speed, wavelength and frequency in the glass.",
      steps: [
        "$v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{1.5}$ $= 2.0 \\times 10^8$ m s⁻¹.",
        "$\\lambda_{glass} = \\frac{\\lambda_{vacuum}}{n} = \\frac{600}{1.5}$ $= 400$ nm.",
        "Frequency is set by the source and doesn't change: $\\nu = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^8}{600 \\times 10^{-9}}$ $= 5.0 \\times 10^{14}$ Hz.",
        "Check: $v = \\nu\\lambda = 5.0 \\times 10^{14} \\times 400 \\times 10^{-9}$ $= 2.0 \\times 10^8$ m s⁻¹.",
      ],
      answer: "2.0 × 10⁸ m s⁻¹, 400 nm, 5.0 × 10¹⁴ Hz (the light still looks yellow).",
    },
    {
      type: "explain-it",
      id: "huygens-laws.explain-frequency",
      prompt: "When light passes from one medium to another, why does its frequency stay the same while its wavelength changes?",
      modelAnswer:
        "Reflection and refraction happen because light makes the charged particles (atoms) at the boundary oscillate. These forced oscillations have the same frequency as the incoming light, and the light they emit has that frequency too. So the frequency is unchanged. Since v = νλ and the speed changes (v = c/n), the wavelength must change in proportion to the speed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "huygens-laws.exam-speed",
          question: "The refractive index of glass is 1.5. Find the speed of light in glass.",
          modelAnswer: "$v = c/n = 3 \\times 10^8/1.5 = 2 \\times 10^8$ m/s.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "huygens-laws.exam-ar-energy",
          question:
            "**Assertion (A):** When light enters glass from air, its speed decreases.\n**Reason (R):** The energy carried by a light wave depends on its speed.",
          options: ar(2, [
            "R is false: energy depends on amplitude (or, for photons, frequency), not speed.",
            "R is false.",
            "Correct. A is true; R is false: slower light doesn't mean less energy.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "huygens-laws.exam-derive",
          question: "Using Huygens principle, derive Snell's law of refraction for a plane wave going from a faster to a slower medium.",
          modelAnswer:
            "A plane wavefront AB meets the boundary at A at angle i; while B travels BC = v₁τ to the boundary, the wavelet from A travels AE = v₂τ into the second medium.\nThe refracted wavefront is the tangent CE; from triangles ABC and AEC, sin i = v₁τ/AC and sin r = v₂τ/AC.\nDividing, sin i/sin r = v₁/v₂ = n₂/n₁, which is Snell's law.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "huygens-laws.exam-lambda",
          question: "Yellow light of wavelength 589 nm in air enters glass (n = 1.5). Its wavelength and frequency in glass are:",
          options: [
            { text: "393 nm and 5.09 × 10¹⁴ Hz", correct: true, feedback: "Yes. λ = 589/1.5 ≈ 393 nm; ν = c/λ_air ≈ 5.09 × 10¹⁴ Hz, unchanged." },
            { text: "589 nm and 3.40 × 10¹⁴ Hz", feedback: "Wavelength changes; frequency doesn't." },
            { text: "884 nm and 5.09 × 10¹⁴ Hz", feedback: "Wavelength shrinks in glass: divide by n." },
            { text: "393 nm and 7.63 × 10¹⁴ Hz", feedback: "The frequency is unchanged: 5.09 × 10¹⁴ Hz." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}", note: "Snell's law from Huygens' construction." },
        { tex: "\\lambda_{medium} = \\frac{\\lambda_{vacuum}}{n}, \\quad v = \\frac{c}{n}", note: "Frequency unchanged." },
      ],
      points: [
        "Reflection: congruent triangles give i = r.",
        "Refraction: sin i = v₁τ/AC, sin r = v₂τ/AC.",
        "Into a rarer medium the wavefront bends away from the normal; beyond i_c no refracted wavefront: TIR.",
        "Frequency (and colour) unchanged; speed and wavelength reduced by n in a denser medium.",
      ],
      mistakes: ["Don't say frequency changes on refraction.", "Don't say light loses energy because it slows down."],
      examTips: ["Draw the incident wavefront, the wavelet from A and the tangent from C; label v₁τ and v₂τ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "huygens-laws.p-unchanged",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When light passes from air into glass, the quantity that does not change is its",
      "options": [
        {
          "text": "direction (for oblique incidence)",
          "feedback": "Oblique rays bend."
        },
        {
          "text": "speed",
          "feedback": "Light is slower in glass."
        },
        {
          "text": "frequency",
          "correct": true,
          "feedback": "It's set by the source."
        },
        {
          "text": "wavelength",
          "feedback": "Wavelength shrinks by the factor n."
        }
      ]
    },
    {
      "id": "huygens-laws.p-glass",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Light of wavelength 600 nm in air enters glass of refractive index 1.5. Find its speed, wavelength and frequency in the glass.",
      "modelAnswer": "The speed in glass is v = c/n = 3 × 10⁸/1.5 = 2 × 10⁸ m/s.\nThe wavelength in glass is λ = 600/1.5 = 400 nm.\nThe frequency is unchanged: ν = c/λ_air = 3 × 10⁸/(600 × 10⁻⁹) = 5 × 10¹⁴ Hz."
    },
    {
      "id": "huygens-laws.p-case-water",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Light of wavelength 600 nm in air enters a swimming pool (water has n = 4/3) at an angle of incidence of 53°. (sin 53° ≈ 0.80)",
      "parts": [
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-water-1",
          "question": "Its speed in water is",
          "options": [
            {
              "text": "4 × 10⁸ m/s",
              "feedback": "Light is slower in water: divide by n."
            },
            {
              "text": "2.25 × 10⁸ m/s",
              "correct": true,
              "feedback": "c/n = 3 × 10⁸ × 3/4."
            },
            {
              "text": "3 × 10⁸ m/s",
              "feedback": "That's in air."
            },
            {
              "text": "1.33 × 10⁸ m/s",
              "feedback": "c/n = 2.25 × 10⁸ m/s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-water-2",
          "question": "Its wavelength in water is",
          "options": [
            {
              "text": "400 nm",
              "feedback": "Divide by 4/3, not 3/2."
            },
            {
              "text": "450 nm",
              "correct": true,
              "feedback": "600 × 3/4."
            },
            {
              "text": "800 nm",
              "feedback": "Wavelength shrinks in water."
            },
            {
              "text": "600 nm",
              "feedback": "Wavelength changes with speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-water-3",
          "question": "The angle of refraction is about",
          "options": [
            {
              "text": "53°",
              "feedback": "It bends towards the normal."
            },
            {
              "text": "45°",
              "feedback": "sin r = 0.60 gives about 37°."
            },
            {
              "text": "37°",
              "correct": true,
              "feedback": "sin r = 0.80 × 3/4 = 0.60."
            },
            {
              "text": "90°",
              "feedback": "That's grazing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-water-4",
          "question": "A diver under water sees the light as",
          "options": [
            {
              "text": "redder",
              "feedback": "Frequency is unchanged."
            },
            {
              "text": "bluer",
              "feedback": "Frequency is unchanged."
            },
            {
              "text": "white",
              "feedback": "Monochromatic light stays the same colour."
            },
            {
              "text": "the same colour as in air",
              "correct": true,
              "feedback": "Colour is set by frequency, which doesn't change."
            }
          ]
        }
      ]
    },
    {
      "id": "huygens-laws.p-derive-snell",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Using Huygens principle, derive Snell's law of refraction for a plane wave passing from a medium where its speed is v₁ into one where it is v₂ (v₂ < v₁). What happens to the frequency and wavelength?",
      "modelAnswer": "A plane wavefront AB meets the boundary first at A, at angle of incidence i; point B takes time τ to reach the boundary at C, so BC = v₁τ.\nIn this time the secondary wavelet from A travels AE = v₂τ into the second medium, and the refracted wavefront is the tangent CE from C to this wavelet.\nFrom right-angled triangles ABC and AEC, sin i = BC/AC = v₁τ/AC and sin r = AE/AC = v₂τ/AC.\nDividing gives sin i/sin r = v₁/v₂ = n₂/n₁, which is Snell's law.\nThe frequency is unchanged, and the wavelength changes in proportion to the speed: λ₂ = λ₁v₂/v₁."
    },
    {
      "id": "huygens-laws.p-lambda-glass",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Light of wavelength 600 nm in air has, in glass of refractive index 1.5, a wavelength of",
      "options": [
        {
          "text": "300 nm",
          "feedback": "Divide by 1.5, not 2."
        },
        {
          "text": "600 nm",
          "feedback": "It changes with speed."
        },
        {
          "text": "400 nm",
          "correct": true,
          "feedback": "600/1.5."
        },
        {
          "text": "900 nm",
          "feedback": "Wavelength shrinks in glass."
        }
      ]
    },
    {
      "id": "huygens-laws.p-ar-freq",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The frequency of light does not change when it enters water from air.\n**Reason (R):** The speed of light in water is less than in air.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the speed change doesn't explain why frequency is constant (the source sets the frequency)."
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
      "id": "huygens-laws.p-reflection",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Use Huygens principle to prove the law of reflection.",
      "modelAnswer": "A plane wavefront AB meets a reflecting surface at A; while B travels BC = vτ to the surface, the secondary wavelet from A grows to radius AE = vτ.\nThe reflected wavefront is the tangent CE from C to this wavelet.\nRight-angled triangles ABC and AEC share the hypotenuse AC and have BC = AE, so they are congruent, giving angle of incidence = angle of reflection."
    },
    {
      "id": "huygens-laws.p-ar-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The frequency of light changes when it passes from air into glass.\n**Reason (R):** The wavelength of light is the same in all media.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: frequency is unchanged."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: frequency stays the same, and the wavelength changes."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "huygens-laws.p-water-glass",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the ratio of the speed of light in water (n = 4/3) to that in glass (n = 3/2).",
      "modelAnswer": "v = c/n, so v_water/v_glass = n_glass/n_water.\nv_water/v_glass = (3/2)/(4/3) = 9/8."
    },
    {
      "id": "huygens-laws.p-tir-huygens",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Using Huygens' construction, explain total internal reflection when light goes from glass into air.",
      "modelAnswer": "In air the wavelet from the first point of contact grows faster (v₂ > v₁) than the incident wavefront sweeps along the surface.\nAs the angle of incidence increases, the wavelet's radius v₂τ approaches the distance AC along the surface, so the refracted wavefront tilts towards the surface (sin r = v₂ sin i/v₁).\nWhen sin i > v₁/v₂ the wavelet is larger than AC, no tangent from C can touch it, so no refracted wavefront exists and all the light is reflected."
    },
    {
      "id": "huygens-laws.p-case-construction",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In Huygens' construction for refraction, a plane wavefront AB meets a boundary at A. In time τ, point B moves to C on the boundary (BC = v₁τ), while the wavelet from A grows to radius AE = v₂τ in the second medium. Here BC = 6.0 cm and AE = 4.5 cm, with AC = 10 cm.",
      "parts": [
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-construction-1",
          "question": "sin i equals",
          "options": [
            {
              "text": "1.33",
              "feedback": "That's BC/AE."
            },
            {
              "text": "0.75",
              "feedback": "That's AE/BC."
            },
            {
              "text": "0.45",
              "feedback": "That's AE/AC = sin r."
            },
            {
              "text": "0.60",
              "correct": true,
              "feedback": "BC/AC."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-construction-2",
          "question": "sin r equals",
          "options": [
            {
              "text": "0.75",
              "feedback": "That's the ratio of speeds."
            },
            {
              "text": "0.60",
              "feedback": "That's sin i."
            },
            {
              "text": "4.5",
              "feedback": "Divide by AC."
            },
            {
              "text": "0.45",
              "correct": true,
              "feedback": "AE/AC."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-construction-3",
          "question": "The refractive index of the second medium relative to the first is",
          "options": [
            {
              "text": "1",
              "feedback": "The speeds differ."
            },
            {
              "text": "3/4",
              "feedback": "Invert: 0.60/0.45."
            },
            {
              "text": "1.5",
              "feedback": "Check: 6.0/4.5."
            },
            {
              "text": "4/3",
              "correct": true,
              "feedback": "sin i/sin r = 0.60/0.45 = v₁/v₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "huygens-laws.p-case-construction-4",
          "question": "The second medium is",
          "options": [
            {
              "text": "optically rarer",
              "feedback": "AE < BC, so v₂ < v₁."
            },
            {
              "text": "identical to the first",
              "feedback": "The speeds differ."
            },
            {
              "text": "optically denser: the wave slows down",
              "correct": true,
              "feedback": "v₂ < v₁."
            },
            {
              "text": "a vacuum",
              "feedback": "The wave is slower there."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
