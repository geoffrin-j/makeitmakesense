import type { Topic } from "../../schema";
import { ar } from "../shared";

export const waveTheoryFails: Topic = {
  id: "wave-theory-fails",
  title: "Why the wave theory fails",
  summary: "Waves explain interference beautifully. But for the photoelectric effect, the wave picture gets three things wrong.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Think of light as a wave pouring energy continuously onto the metal surface, spread evenly over it."],
      question: {
        kind: "mcq",
        id: "wave-theory-fails.dim",
        question: "With very dim light, what would the wave picture predict for the time before the first electron escapes?",
        options: [
          {
            text: "A long delay, while each electron slowly soaks up enough energy",
            correct: true,
            feedback: "Yes: estimates give hours. But experiments show emission within about 10⁻⁹ s, however dim the light.",
          },
          { text: "No delay at all", feedback: "That's what's observed, but the wave picture can't explain it." },
          { text: "Electrons never escape in dim light", feedback: "The wave picture says they'd escape eventually, after a long delay." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In the wave picture, the energy carried by light depends on its **intensity** (amplitude squared), not its frequency. Three predictions follow, and all three fail:",
        "**1.** Brighter light should give electrons more energy, so a larger maximum kinetic energy. Observed: $K_{max}$ doesn't depend on intensity.",
        "**2.** Any frequency should work if the light is bright enough or shines long enough. Observed: below a threshold frequency, nothing happens.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wave-theory-fails.third",
        question: "What is the third failure?",
        options: [
          {
            text: "Dim light should give a delay before emission; observed emission is instantaneous",
            correct: true,
            feedback: "Yes. Spread over the whole surface, dim light gives each electron energy only slowly, but emission starts at once.",
          },
          { text: "Waves can't travel through a vacuum", feedback: "Light waves do travel through vacuum. The problem is the energy delivery." },
          { text: "Waves can't be reflected", feedback: "The failure is about energy, threshold and timing." },
        ],
      },
    },
    {
      type: "name-it",
      term: "The way out: quanta",
      statement:
        "The observations fit if light delivers energy in **discrete packets (quanta)** of energy $h\\nu$, and each packet is absorbed by a single electron. Then the energy one electron gets depends on frequency, not intensity; a packet below the work function can't free anyone; and absorption is instant.",
      formula: "E = h\\nu",
    },
    {
      type: "trap",
      messages: ["A student says: 'Intensity doesn't matter at all in the photoelectric effect.'"],
      question: {
        kind: "mcq",
        id: "wave-theory-fails.intensity",
        question: "Is that right?",
        options: [
          { text: "No: intensity decides how many electrons are emitted (the current), just not their maximum energy", correct: true, feedback: "Yes. More quanta per second means more electrons per second." },
          { text: "Yes: only frequency matters", feedback: "Frequency sets K_max and the threshold; intensity sets the current." },
          { text: "No: intensity decides the threshold frequency", feedback: "The threshold depends only on the metal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Light of wavelength 500 nm falls on potassium (work function 2.3 eV). Find the energy of each photon in J and eV, and the maximum kinetic energy of the emitted electrons. (h = 6.63 × 10⁻³⁴ J s)",
      steps: [
        "$\\nu = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^8}{500 \\times 10^{-9}}$ $= 6.0 \\times 10^{14}$ Hz.",
        "$E = h\\nu = 6.63 \\times 10^{-34} \\times 6.0 \\times 10^{14}$ $= 3.98 \\times 10^{-19}$ J.",
        "In eV: $\\frac{3.98 \\times 10^{-19}}{1.6 \\times 10^{-19}}$ $\\approx 2.49$ eV.",
        "$K_{max} = 2.49 - 2.3$ $\\approx 0.19$ eV. Making the light brighter adds photons, not energy per photon, so $K_{max}$ stays 0.19 eV.",
      ],
      answer: "Each photon carries 3.98 × 10⁻¹⁹ J ≈ 2.49 eV; K_max ≈ 0.19 eV, whatever the intensity.",
    },
    {
      type: "explain-it",
      id: "wave-theory-fails.explain",
      prompt: "Give three features of the photoelectric effect that the wave theory of light cannot explain.",
      modelAnswer:
        "First, the maximum kinetic energy of the photoelectrons is independent of the intensity of light, whereas the wave theory predicts that more intense light should give the electrons more energy. Second, there is a threshold frequency below which no emission occurs however intense the light, whereas the wave theory predicts that light of any frequency would eventually supply enough energy. Third, the emission is instantaneous even with very dim light, whereas the wave theory predicts a time lag while electrons absorb enough energy.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "wave-theory-fails.exam-depends",
          question: "In the wave picture, on what does the energy carried by light depend?",
          modelAnswer: "On its intensity (the square of its amplitude), not on its frequency.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "wave-theory-fails.exam-ar-delay",
          question:
            "**Assertion (A):** There is no observable time lag between light falling on a metal and the emission of photoelectrons.\n**Reason (R):** In the wave picture, energy spread over the surface is absorbed continuously by all electrons.",
          options: ar(1, [
            "Both are true, but R describes the wave picture, which predicts a lag: it can't explain A.",
            "Correct. Both statements are true, but R doesn't explain A; the photon picture does.",
            "R is true as a description of the wave picture.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "wave-theory-fails.exam-threshold",
          question: "How does the quantum picture explain the existence of a threshold frequency?",
          modelAnswer: "Each electron absorbs the energy of one quantum, hν.\nIf hν is less than the work function φ₀, the electron can't escape however many quanta arrive, so there is a minimum frequency ν₀ = φ₀/h.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "wave-theory-fails.exam-correct",
          question: "Which observation IS consistent with the wave picture of light?",
          options: [
            { text: "The photocurrent increases with intensity", correct: true, feedback: "Right: more energy arriving can free more electrons. The other three contradict the wave picture." },
            { text: "No emission below a threshold frequency", feedback: "The wave picture can't explain a threshold." },
            { text: "K_max is independent of intensity", feedback: "The wave picture predicts K_max rising with intensity." },
            { text: "Emission is instantaneous in dim light", feedback: "The wave picture predicts a delay." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Wave picture: energy depends on intensity, delivered continuously over the surface.",
        "Failures: K_max independent of intensity; threshold frequency exists; emission instantaneous.",
        "Fix: light comes in quanta of energy hν, each absorbed by one electron.",
      ],
      mistakes: ["Don't say intensity has no effect: it sets the current."],
      examTips: ["List the three failures clearly, each with what the wave picture predicts."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wave-theory-fails.p-three",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three observations of the photoelectric effect that cannot be explained by the wave theory of light.",
      "modelAnswer": "The maximum kinetic energy of the photoelectrons is independent of the intensity of the incident light.\nThere is a threshold frequency below which no emission occurs, however intense the light.\nEmission is instantaneous, even when the light is very dim."
    },
    {
      "id": "wave-theory-fails.p-ar-wave",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The wave theory cannot explain the existence of a threshold frequency.\n**Reason (R):** According to the wave theory, the energy carried by light depends on its frequency.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: in the wave theory, energy depends on intensity."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the wave theory links energy to intensity, so any frequency should eventually work."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "wave-theory-fails.p-case-dim",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Very dim light, giving just 10⁻¹⁰ W per square metre, falls on a potassium surface (work function 2.3 eV) with photons of 3.0 eV each. If the energy were spread evenly, a single electron would take hours to gather 2.3 eV. Yet photoelectrons appear within 10⁻⁹ s.",
      "parts": [
        {
          "kind": "mcq",
          "id": "wave-theory-fails.p-case-dim-1",
          "question": "The quick emission supports the idea that",
          "options": [
            {
              "text": "electrons store energy for hours",
              "feedback": "Emission is immediate."
            },
            {
              "text": "energy spreads evenly over the surface",
              "feedback": "That predicts a long delay."
            },
            {
              "text": "light is a sound wave",
              "feedback": "It's about photons."
            },
            {
              "text": "each electron absorbs a whole photon at once",
              "correct": true,
              "feedback": "Energy arrives in packets."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-theory-fails.p-case-dim-2",
          "question": "The maximum kinetic energy of the electrons is",
          "options": [
            {
              "text": "depends on the dimness",
              "feedback": "Intensity doesn't affect K_max."
            },
            {
              "text": "0.7 eV",
              "correct": true,
              "feedback": "3.0 − 2.3."
            },
            {
              "text": "3.0 eV",
              "feedback": "Subtract the work function."
            },
            {
              "text": "5.3 eV",
              "feedback": "Subtract, don't add."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-theory-fails.p-case-dim-3",
          "question": "Making the light 100 times brighter would",
          "options": [
            {
              "text": "raise K_max 100 times",
              "feedback": "K_max is independent of intensity."
            },
            {
              "text": "stop the emission",
              "feedback": "More light, more electrons."
            },
            {
              "text": "lower K_max",
              "feedback": "It's unchanged."
            },
            {
              "text": "emit 100 times as many electrons, with the same K_max",
              "correct": true,
              "feedback": "More photons, same energy each."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wave-theory-fails.p-case-dim-4",
          "question": "If the photons had 2.0 eV each, emission would",
          "options": [
            {
              "text": "be faster",
              "feedback": "There's no emission."
            },
            {
              "text": "occur after a delay",
              "feedback": "No electron can collect two photons in this way."
            },
            {
              "text": "not occur at any intensity",
              "correct": true,
              "feedback": "Below the 2.3 eV work function."
            },
            {
              "text": "occur only in bright light",
              "feedback": "Brightness doesn't help."
            }
          ]
        }
      ]
    },
    {
      "id": "wave-theory-fails.p-instant",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is photoelectric emission instantaneous according to the photon picture, but not according to the wave picture?",
      "modelAnswer": "In the photon picture, a single photon gives all its energy hν to one electron in one event, so an electron escapes as soon as a photon arrives.\nIn the wave picture the energy is spread over the surface, so each electron would need time to absorb enough energy, giving a delay in dim light."
    },
    {
      "id": "wave-theory-fails.p-wf-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain why the wave theory fails to account for the photoelectric effect and how Einstein's photon picture explains each of the observations.",
      "modelAnswer": "The wave theory predicts that the energy absorbed depends on intensity, so K_max should increase with intensity; Einstein's picture gives K_max = hν − φ₀, which depends only on frequency, as observed.\nThe wave theory predicts emission at any frequency if the light is intense enough; in the photon picture a photon with hν < φ₀ can never free an electron, so there is a threshold ν₀ = φ₀/h.\nThe wave theory predicts a delay in dim light while electrons gather energy; in the photon picture one photon gives all its energy to one electron at once, so emission is instantaneous.\nIn the photon picture intensity sets the number of photons per second, so it sets the photocurrent but not K_max.\nSo the photoelectric effect shows that light, in its interaction with matter, behaves as particles (photons) of energy hν."
    },
  ],
  // practice-bank:end
};
