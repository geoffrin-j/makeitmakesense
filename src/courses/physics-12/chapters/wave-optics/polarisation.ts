import type { Topic } from "../../schema";
import { ar } from "../shared";

export const polarisation: Topic = {
  id: "polarisation",
  title: "Polarisation",
  summary: "Look at an LCD calculator through polarised sunglasses and tilt your head: the digits vanish. Light has a direction of vibration.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Wearing polaroid sunglasses, you look at a laptop screen and tilt your head sideways. The screen goes almost dark."],
      question: {
        kind: "mcq",
        id: "polarisation.laptop",
        question: "What does this show about light?",
        options: [
          {
            text: "Light is a transverse wave: its electric field vibrates in a particular direction, which a polaroid can block",
            correct: true,
            feedback: "Yes. The screen gives out light vibrating in one direction. Turned at right angles, your glasses block it. Only transverse waves can be polarised.",
          },
          { text: "The screen switches off when you tilt your head", feedback: "Take the glasses off and tilt: it stays bright. The glasses are blocking a vibration direction." },
          { text: "Light is a longitudinal wave", feedback: "Longitudinal waves vibrate along their direction of travel and can't be polarised." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Shake one end of a stretched string up and down: the wave's displacement is always along y. It's **linearly** (plane) **polarised**. If the direction of shaking changes randomly every instant, the wave is **unpolarised**: still transverse, but with no fixed direction.",
        "Light from ordinary sources is unpolarised: its electric field points in random directions perpendicular to the beam, changing rapidly.",
      ],
    },
    {
      type: "name-it",
      term: "Polaroid",
      statement:
        "A sheet containing long-chain molecules lined up in one direction. It absorbs the electric field component along the molecules and lets through the component perpendicular to them, along its **pass axis**. Unpolarised light passing through a polaroid emerges linearly polarised, with **half** its intensity, whatever the polaroid's orientation.",
    },
    {
      type: "predict",
      messages: ["Now place a second polaroid P₂ after the first P₁, and rotate it."],
      question: {
        kind: "mcq",
        id: "polarisation.crossed",
        question: "When are P₁ and P₂ 'crossed', letting no light through?",
        options: [
          { text: "When their pass axes are at 90°", correct: true, feedback: "Yes. The light from P₁ vibrates along P₁'s axis, which has no component along P₂'s axis." },
          { text: "When their pass axes are parallel", feedback: "Then all the light from P₁ passes through P₂." },
          { text: "At 45°", feedback: "At 45° half of the light from P₁ gets through." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Malus's law",
      statement:
        "Linearly polarised light of intensity $I_0$ falls on a polaroid whose pass axis is at angle θ to the light's direction of polarisation. Only the component $E_0\\cos\\theta$ gets through, so the intensity is:",
      formula: "I = I_0\\cos^2\\theta",
    },
    {
      type: "visual",
      visual: "malus",
      caption: "Rotate the second polaroid. The intensity follows cos²θ and falls to zero at 90°.",
    },
    {
      type: "trap",
      messages: ["Unpolarised light of intensity I passes through two polaroids whose pass axes are at 60°."],
      question: {
        kind: "mcq",
        id: "polarisation.sixty",
        question: "What intensity emerges?",
        options: [
          { text: "I/8", correct: true, feedback: "Yes. The first halves it: I/2. Then cos²60° = ¼: I/8." },
          { text: "I/4", feedback: "Don't forget the first polaroid halves unpolarised light." },
          { text: "I/2", feedback: "The second polaroid also cuts it by cos²60°." },
          { text: "3I/8", feedback: "cos²60° = 0.25, not 0.75." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Polaroids are used in sunglasses (to cut glare), in camera filters, in LCD screens, and in 3D cinema glasses, where each eye receives light polarised differently.",
      ],
    },
    {
      type: "worked",
      problem: "Unpolarised light of intensity 32 W m⁻² falls on polaroid P₁. A second polaroid P₂ is placed after it with its axis at 30° to P₁'s. Find the intensity after each polaroid.",
      steps: [
        "After P₁: unpolarised light loses half, whatever the angle: $I_1 = \\frac{32}{2}$ $= 16$ W m⁻².",
        "This light is now polarised along P₁'s axis, so Malus's law applies at P₂.",
        "$I_2 = I_1\\cos^2 30°$ $= 16 \\times \\frac34$ $= 12$ W m⁻².",
      ],
      answer: "16 W m⁻² after P₁ and 12 W m⁻² after P₂.",
    },
    {
      type: "explain-it",
      id: "polarisation.explain-transverse",
      prompt: "How does the polarisation of light show that light waves are transverse?",
      modelAnswer:
        "When unpolarised light passes through a polaroid, it becomes linearly polarised, with its electric field vibrating in one direction perpendicular to the beam. A second polaroid placed after it lets through a varying amount of light as it is rotated, and none at all when the pass axes are perpendicular. This can only happen if the vibrations are perpendicular to the direction of travel: a longitudinal wave vibrates along its direction of travel and would pass through equally at every orientation. So light is a transverse wave.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "polarisation.exam-malus",
          question: "State Malus's law.",
          modelAnswer: "When linearly polarised light of intensity I₀ falls on a polariser whose pass axis makes angle θ with the direction of polarisation, the transmitted intensity is I = I₀cos²θ.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "polarisation.exam-ar-sound",
          question:
            "**Assertion (A):** Sound waves in air cannot be polarised.\n**Reason (R):** Sound waves in air are longitudinal.",
          options: ar(0, [
            "Correct. Only transverse waves have a direction of vibration across the beam to select.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "polarisation.exam-three",
          question: "Unpolarised light of intensity I₀ passes through three polaroids. The first and third are crossed (axes at 90°); the middle one is at 45° to both. Find the emerging intensity.",
          modelAnswer:
            "After the first polaroid: I₀/2.\nAfter the second (45°): (I₀/2)cos²45° = I₀/4.\nAfter the third (another 45°): (I₀/4)cos²45° = I₀/8. (Without the middle polaroid, no light would pass.)",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "polarisation.exam-rotate",
          question: "Polarised light passes through a polaroid that is rotated through a full 360°. The number of times the transmitted intensity becomes zero is:",
          options: [
            { text: "2", correct: true, feedback: "Yes: at θ = 90° and 270°." },
            { text: "1", feedback: "cos²θ = 0 at both 90° and 270°." },
            { text: "4", feedback: "Maxima at 0° and 180°, zeros at 90° and 270°." },
            { text: "0", feedback: "It's zero when the axes are perpendicular." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Linearly (plane) polarised light", meaning: "Light whose electric field vibrates in one fixed direction perpendicular to the direction of travel." },
        { term: "Unpolarised light", meaning: "Light whose electric field direction changes randomly and rapidly, though always perpendicular to the direction of travel." },
        { term: "Pass axis", meaning: "The direction of the electric field that a polaroid transmits (perpendicular to its aligned molecules)." },
      ],
      formulas: [
        { tex: "I = I_0\\cos^2\\theta", note: "Malus's law (polarised light)." },
        { tex: "I = \\frac{I_0}{2}", note: "Unpolarised light through one polaroid." },
      ],
      points: [
        "Only transverse waves can be polarised: polarisation proves light is transverse.",
        "Crossed polaroids (90°) block all light; a third polaroid between them at 45° lets I₀/8 through.",
        "Uses: sunglasses, camera filters, LCDs, 3D glasses.",
      ],
      mistakes: ["Don't apply cos²θ to unpolarised light: the first polaroid gives I₀/2."],
      examTips: ["Work polaroid by polaroid, halving first for unpolarised light."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "polarisation.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Unpolarised light of intensity I₀ passes through a polaroid. The transmitted intensity is",
      "options": [
        {
          "text": "I₀",
          "feedback": "A polaroid removes the perpendicular component."
        },
        {
          "text": "I₀cos²θ",
          "feedback": "Malus's law is for polarised light."
        },
        {
          "text": "zero",
          "feedback": "Half the light gets through."
        },
        {
          "text": "I₀/2",
          "correct": true,
          "feedback": "Half, whatever the orientation."
        }
      ]
    },
    {
      "id": "polarisation.p-ar-sound-pol",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Sound waves in air can be polarised.\n**Reason (R):** Sound waves in air are transverse.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: sound in air is longitudinal and can't be polarised."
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
          "feedback": "Correct. Both are false: sound in air is longitudinal, so it can't be polarised."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "polarisation.p-polaroid",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a polaroid? What happens when unpolarised light passes through it?",
      "modelAnswer": "A polaroid is a sheet with long-chain molecules aligned in one direction; it transmits only the electric field component along its pass axis.\nUnpolarised light passing through it becomes linearly polarised, and its intensity is halved."
    },
    {
      "id": "polarisation.p-case-sunglasses",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Light reflected from a wet road is partly polarised, mostly vibrating horizontally. Polarised sunglasses have vertical pass axes. A student checks a pair by looking at a laptop screen (which emits polarised light) and rotating the glasses.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polarisation.p-case-sunglasses-1",
          "question": "The sunglasses reduce glare because they",
          "options": [
            {
              "text": "reflect the glare",
              "feedback": "They absorb the blocked component."
            },
            {
              "text": "block all light",
              "feedback": "They let vertically vibrating light through."
            },
            {
              "text": "block horizontally vibrating light",
              "correct": true,
              "feedback": "Their pass axis is vertical."
            },
            {
              "text": "change the colour of light",
              "feedback": "They select a vibration direction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-sunglasses-2",
          "question": "As she rotates the glasses through 90° in front of the laptop, the screen",
          "options": [
            {
              "text": "changes colour",
              "feedback": "Only the brightness changes."
            },
            {
              "text": "stays equally bright",
              "feedback": "The screen's light is polarised."
            },
            {
              "text": "goes from bright to dark (or dark to bright)",
              "correct": true,
              "feedback": "I = I₀cos²θ changes from maximum to zero."
            },
            {
              "text": "flickers",
              "feedback": "It changes smoothly."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-sunglasses-3",
          "question": "At 60° between the screen's polarisation and the pass axis, the fraction transmitted is",
          "options": [
            {
              "text": "0",
              "feedback": "Zero needs 90°."
            },
            {
              "text": "3/4",
              "feedback": "That's cos²30°."
            },
            {
              "text": "1/2",
              "feedback": "That's cos 60°: square it."
            },
            {
              "text": "1/4",
              "correct": true,
              "feedback": "cos²60° = 0.25."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-sunglasses-4",
          "question": "This shows that light is",
          "options": [
            {
              "text": "a longitudinal wave",
              "feedback": "Longitudinal waves can't be polarised."
            },
            {
              "text": "unpolarised always",
              "feedback": "The screen's light is polarised."
            },
            {
              "text": "a stream of particles only",
              "feedback": "Polarisation is a wave property."
            },
            {
              "text": "a transverse wave",
              "correct": true,
              "feedback": "Only transverse waves can be polarised."
            }
          ]
        }
      ]
    },
    {
      "id": "polarisation.p-pol-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is polarisation of light? Explain how a polaroid produces polarised light, state Malus's law and give two uses of polaroids.",
      "modelAnswer": "Polarisation is the restriction of the vibrations of the electric field of light to one direction perpendicular to the direction of travel.\nA polaroid contains long-chain molecules aligned in one direction; it absorbs the field component along the molecules and transmits the component along its pass axis.\nUnpolarised light passing through it becomes linearly polarised with half the intensity.\nMalus's law states that polarised light of intensity I₀ passing through a polaroid at angle θ to its polarisation emerges with intensity I = I₀cos²θ.\nPolaroids are used in sunglasses to cut glare and in LCD screens (also camera filters and 3D glasses)."
    },
    {
      "id": "polarisation.p-ar-crossed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** No light passes through two crossed polaroids.\n**Reason (R):** The light from the first polaroid vibrates perpendicular to the pass axis of the second.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. cos 90° = 0."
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
      "id": "polarisation.p-sixty",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Plane-polarised light of intensity I₀ falls on a polaroid whose pass axis is at 60° to the plane of polarisation. Find the transmitted intensity.",
      "modelAnswer": "By Malus's law, I = I₀cos²θ = I₀cos²60°.\nSo I = I₀ × (1/2)² = I₀/4."
    },
    {
      "id": "polarisation.p-case-three",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Unpolarised light of intensity 64 units falls on polaroid P₁. Behind it is P₂ with its pass axis at 30° to P₁'s, and behind that P₃ at 90° to P₁'s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polarisation.p-case-three-1",
          "question": "The intensity after P₁ is",
          "options": [
            {
              "text": "64 units",
              "feedback": "A polaroid halves unpolarised light."
            },
            {
              "text": "16 units",
              "feedback": "Just halve it."
            },
            {
              "text": "48 units",
              "feedback": "cos² applies only to polarised light."
            },
            {
              "text": "32 units",
              "correct": true,
              "feedback": "Half of unpolarised light."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-three-2",
          "question": "After P₂ it is",
          "options": [
            {
              "text": "32 units",
              "feedback": "P₂ is at 30° to P₁."
            },
            {
              "text": "24 units",
              "correct": true,
              "feedback": "32 × cos²30° = 32 × 3/4."
            },
            {
              "text": "8 units",
              "feedback": "That uses cos²60°."
            },
            {
              "text": "16 units",
              "feedback": "cos²30° = 3/4, not 1/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-three-3",
          "question": "P₃ is at 60° to P₂, so after P₃ the intensity is",
          "options": [
            {
              "text": "0",
              "feedback": "P₃ is crossed with P₁, but P₂ between them changes the polarisation."
            },
            {
              "text": "6 units",
              "correct": true,
              "feedback": "24 × cos²60° = 24 × 1/4."
            },
            {
              "text": "12 units",
              "feedback": "cos²60° = 1/4."
            },
            {
              "text": "18 units",
              "feedback": "That's cos²30°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-three-4",
          "question": "If P₂ were removed, the intensity after P₃ would be",
          "options": [
            {
              "text": "32 units",
              "feedback": "cos²90° = 0."
            },
            {
              "text": "16 units",
              "feedback": "Crossed polaroids pass nothing."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "P₁ and P₃ are crossed."
            },
            {
              "text": "6 units",
              "feedback": "Without P₂, P₃ is crossed with P₁."
            }
          ]
        }
      ]
    },
    {
      "id": "polarisation.p-malus-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive Malus's law. Unpolarised light of intensity I₀ passes through two polaroids with pass axes at 30°; find the emerging intensity. What happens if a third polaroid crossed with the first is added after them?",
      "modelAnswer": "Let polarised light of amplitude E₀ fall on a polaroid whose pass axis makes angle θ with the field.\nOnly the component E₀cos θ along the pass axis is transmitted, and intensity ∝ amplitude², so I = I₀cos²θ.\nAfter the first polaroid the unpolarised light is halved to I₀/2; after the second, I = (I₀/2)cos²30° = (I₀/2)(3/4) = 3I₀/8.\nThe third polaroid is crossed with the first, so it is at 60° to the second.\nSo the final intensity is (3I₀/8)cos²60° = 3I₀/32."
    },
    {
      "id": "polarisation.p-maxima",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Polarised light falls on a polaroid that is rotated through 360°. The number of times the transmitted intensity is maximum is",
      "options": [
        {
          "text": "0",
          "feedback": "It peaks when the axes are parallel."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "At 0° and 180°."
        },
        {
          "text": "4",
          "feedback": "Two maxima and two zeros."
        },
        {
          "text": "1",
          "feedback": "cos²θ = 1 at 0° and 180°."
        }
      ]
    },
    {
      "id": "polarisation.p-thirty-sixty",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Unpolarised light of intensity I₀ passes through three polaroids; the second is at 30° to the first and the third at 60° to the second. Find the final intensity.",
      "modelAnswer": "After the first polaroid I₀/2, and after the second (I₀/2)cos²30° = 3I₀/8.\nAfter the third, (3I₀/8)cos²60° = 3I₀/32."
    },
    {
      "id": "polarisation.p-case-lcd",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "An LCD screen sends out light polarised vertically. In 3D cinemas, the left and right images are projected with polarisations at right angles, and each lens of the viewers' glasses has its pass axis matched to one image.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polarisation.p-case-lcd-1",
          "question": "Looking at the LCD through a polaroid with its pass axis horizontal, you see",
          "options": [
            {
              "text": "half brightness",
              "feedback": "That's for unpolarised light."
            },
            {
              "text": "almost no light",
              "correct": true,
              "feedback": "Crossed: cos²90° = 0."
            },
            {
              "text": "full brightness",
              "feedback": "Horizontal pass axis blocks vertical light."
            },
            {
              "text": "a coloured image",
              "feedback": "The light is blocked."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-lcd-2",
          "question": "With the pass axis at 45°, the fraction transmitted is",
          "options": [
            {
              "text": "1",
              "feedback": "Only parallel axes transmit everything."
            },
            {
              "text": "1/2",
              "correct": true,
              "feedback": "cos²45°."
            },
            {
              "text": "0.71",
              "feedback": "That's cos 45°: square it."
            },
            {
              "text": "1/4",
              "feedback": "cos 45° squared is 1/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-lcd-3",
          "question": "Each eye in the 3D cinema sees only its own image because",
          "options": [
            {
              "text": "each image is projected at a different time",
              "feedback": "These use polarisation."
            },
            {
              "text": "the other image's polarisation is perpendicular to that lens's pass axis",
              "correct": true,
              "feedback": "It's blocked: cos²90° = 0."
            },
            {
              "text": "the lenses are coloured",
              "feedback": "These glasses use polarisation."
            },
            {
              "text": "the lenses magnify differently",
              "feedback": "It's about polarisation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polarisation.p-case-lcd-4",
          "question": "This technology works because light is",
          "options": [
            {
              "text": "longitudinal",
              "feedback": "Longitudinal waves can't be polarised."
            },
            {
              "text": "monochromatic",
              "feedback": "White light can be polarised."
            },
            {
              "text": "transverse",
              "correct": true,
              "feedback": "Only transverse waves can be polarised."
            },
            {
              "text": "coherent",
              "feedback": "Coherence isn't needed for polarisation."
            }
          ]
        }
      ]
    },
    {
      "id": "polarisation.p-pol-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain how polarisation shows that light is transverse. Unpolarised light of intensity 80 units passes through polaroid A and then polaroid B at 30° to A. Find the intensity after each. Through what further angle must B be turned for the light to be cut off?",
      "modelAnswer": "Unpolarised light through one polaroid becomes polarised, and a second polaroid transmits a varying amount as it is rotated, none when crossed; this is only possible if the vibrations are perpendicular to the direction of travel, so light is transverse.\nAfter A the intensity is half, 80/2 = 40 units.\nAfter B, I = 40 cos²30° = 40 × 3/4 = 30 units.\nThe light is cut off when the angle between A and B is 90°.\nSo B must be turned through a further 60°."
    },
  ],
  // practice-bank:end
};
