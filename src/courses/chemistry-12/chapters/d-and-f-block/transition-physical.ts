import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transitionPhysical: Topic = {
  id: "transition-physical",
  title: "Physical properties and atomic sizes",
  summary: "Transition metals are hard, dense and hard to melt, because their d electrons join in the metallic bonding. And zirconium and hafnium are almost twins, thanks to the lanthanoid contraction.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Tungsten melts at about 3400 °C, which is why it was used for bulb filaments. Zinc, at the end of the same block, melts at about 420 °C, and mercury is a liquid."],
      question: {
        kind: "mcq",
        id: "transition-physical.melt",
        question: "Why do most transition metals have such high melting points?",
        options: [
          {
            text: "Their (n−1)d electrons as well as ns electrons take part in strong metallic bonding",
            correct: true,
            feedback: "Yes. More unpaired d electrons, stronger interatomic bonding. Zn, Cd and Hg (d¹⁰) have weak bonding and low melting points.",
          },
          { text: "They are very heavy atoms", feedback: "Mercury is heavy but liquid. Bonding, not mass, decides melting point." },
          { text: "They contain ionic bonds", feedback: "They're metals with metallic bonding, strengthened by d electrons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Nearly all transition elements are typical metals: high tensile strength, ductility, malleability, high thermal and electrical conductivity, metallic lustre. Except Zn, Cd, Hg and Mn, they have typical metallic structures at room temperature.",
        "Their melting points rise to a maximum around d⁵ in each series (except anomalous Mn and Tc), then fall as the d electrons pair up. The **enthalpy of atomisation** follows the same pattern: it's high where there are many unpaired electrons, which means strong interatomic bonding.",
        "Metals of the 4d and 5d series have higher enthalpies of atomisation than the 3d series, which is why heavy transition metals often form metal–metal bonds in their compounds.",
      ],
    },
    {
      type: "visual",
      visual: "transition-trends",
      caption: "Pick a property and compare the 3d metals from Sc to Zn. Look for the peak in the middle of the series and the dip at manganese.",
    },
    {
      type: "predict",
      messages: ["Across the 3d series, each step adds a proton to the nucleus and an electron to an inner (3d) subshell."],
      question: {
        kind: "mcq",
        id: "transition-physical.radius",
        question: "What happens to atomic radius from Sc to Ni?",
        options: [
          { text: "It decreases, but only slowly", correct: true, feedback: "Yes. The extra nuclear charge is partly cancelled by the poor shielding of the added d electron, so the shrinking is gradual." },
          { text: "It increases steadily", feedback: "More nuclear charge pulls electrons in, so it can't grow." },
          { text: "It falls as sharply as across period 2", feedback: "The added d electron shields the outer electrons partly, so the decrease is small." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Lanthanoid contraction",
      statement:
        "Going down a group, the 4d radius is larger than the 3d, but the **5d radius is almost the same as the 4d** (Zr 160 pm, Hf 159 pm). This is because the 4f orbitals fill before the 5d series begins. The poor shielding of one 4f electron by another makes the size of the lanthanoids decrease steadily: the **lanthanoid contraction**. It cancels the expected size increase, so 4d and 5d elements of a group have very similar radii and very similar chemistry.",
    },
    // REVIEW: the 2026-27 book's table gives Ti as 4.1 g cm⁻³; the measured value is about 4.5, used here.
    {
      type: "chat",
      messages: [
        "Small atoms of heavy elements are packed tightly, so **density rises** across a series: from Ti (about 4.5 g cm⁻³) to Cu (8.9 g cm⁻³). Down a group, the 5d metals are much denser than the 4d ones, because the mass rises a lot while the size barely changes: osmium and iridium are the densest elements known.",
        "Zirconium and hafnium have such similar radii and chemistry that they are found together in ores and are very hard to separate.",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues: \"Hf comes a whole period below Zr, so it must be much bigger.\""],
      question: {
        kind: "mcq",
        id: "transition-physical.hf",
        question: "What's missing from the argument?",
        options: [
          {
            text: "The lanthanoid contraction: the 14 lanthanoids before Hf shrink the atoms enough to cancel the expected increase",
            correct: true,
            feedback: "Yes. So Zr (160 pm) and Hf (159 pm) are nearly identical in size.",
          },
          { text: "Nothing: Hf is much bigger", feedback: "Hf is about the same size as Zr." },
          { text: "Hf is smaller because it has fewer electrons", feedback: "It has more electrons; the f-electron shielding effect is what matters." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use the enthalpies of atomisation (kJ mol⁻¹) Cr 397, Mn 281, Fe 416 and Zn 126 to explain which metal is likely to be the softest and lowest melting, and why Mn is out of line.",
      steps: [
        "Higher enthalpy of atomisation means stronger metallic bonding, so a harder, higher-melting metal.",
        "Zn (126) is the lowest: its 3d¹⁰ electrons are paired and don't contribute, so it is the softest and lowest melting.",
        "Mn (281) is lower than its neighbours because its stable half-filled 3d⁵ electrons hold on tightly and contribute less to metallic bonding.",
      ],
      answer: "Zinc is softest and lowest melting; manganese dips because of its stable 3d⁵ configuration.",
    },
    {
      type: "explain-it",
      id: "transition-physical.explain",
      prompt: "What is the lanthanoid contraction? Explain its consequence for the sizes of the 4d and 5d transition elements.",
      modelAnswer:
        "The lanthanoid contraction is the steady decrease in the atomic and ionic radii of the lanthanoids from La to Lu. It happens because electrons are added to the 4f subshell, and the shielding of one 4f electron by another is poor, so the effective nuclear charge increases and pulls the electrons in. Because the 4f series fills between the 4d and 5d series, this contraction cancels the size increase normally expected on going down a group. As a result the 5d elements have almost the same radii as the 4d elements of the same group, for example Zr 160 pm and Hf 159 pm, and so they have very similar properties.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transition-physical.exam-zn",
          question: "Why does zinc have a low enthalpy of atomisation?",
          modelAnswer: "Its 3d¹⁰ electrons are all paired and don't take part in metallic bonding, so the interatomic bonding is weak.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transition-physical.exam-ar",
          question:
            "**Assertion (A):** Zirconium and hafnium have almost identical atomic radii.\n**Reason (R):** The lanthanoid contraction cancels the increase in size expected from the 4d to the 5d series.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transition-physical.exam-mp",
          question: "Why do the melting points of transition metals rise to a maximum in the middle of each series and then fall?",
          modelAnswer: "Melting point depends on the strength of metallic bonding, which increases with the number of unpaired d electrons available for bonding.\nThe number of unpaired electrons rises to about d⁵ in the middle of the series, then falls as the electrons pair up, so the melting points rise and then fall.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transition-physical.exam-dense",
          question: "Which is the densest?",
          options: [
            { text: "Osmium", correct: true, feedback: "Yes. A 5d metal: heavy nucleus, small (lanthanoid-contracted) atom." },
            { text: "Iron", feedback: "A 3d metal, much less dense (7.9 g cm⁻³)." },
            { text: "Ruthenium", feedback: "Its 4d congener; osmium above it in mass but the same size." },
            { text: "Titanium", feedback: "Light (4.1 g cm⁻³)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Enthalpy of atomisation", meaning: "The enthalpy change when one mole of a metal is converted into gaseous atoms; a measure of the strength of metallic bonding." },
        { term: "Lanthanoid contraction", meaning: "The steady decrease in size of the lanthanoids from La to Lu, caused by the poor shielding of 4f electrons." },
      ],
      points: [
        "Transition metals: hard, high melting, high enthalpies of atomisation (d electrons in metallic bonding).",
        "Maximum near d⁵ in each series; Mn dips (stable d⁵); Zn, Cd, Hg low (d¹⁰). 4d and 5d higher than 3d.",
        "Radius decreases slowly across a series; 5d ≈ 4d (Zr 160, Hf 159 pm) due to lanthanoid contraction.",
        "Density increases across a series (Ti ≈ 4.5 → Cu 8.9 g cm⁻³); Os and Ir are the densest.",
      ],
      mistakes: ["Don't expect 5d atoms to be much larger than 4d atoms."],
      examTips: ["Link enthalpy of atomisation to the number of unpaired d electrons."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transition-physical.p-ar-zn-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Zinc has a low melting point compared with other 3d metals.\n**Reason (R):** Zinc has many unpaired d electrons for metallic bonding.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: Zn is 3d¹⁰, with no unpaired d electrons."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true precisely because its d electrons are all paired."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "transition-physical.p-physical-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Discuss the trends in (a) melting point and enthalpy of atomisation, (b) atomic radius, and (c) density across the 3d series, and (d) explain why 4d and 5d elements of a group have similar radii.",
      "modelAnswer": "(a) Melting points and enthalpies of atomisation are high and peak in the middle of the series, because the number of unpaired d electrons available for metallic bonding is greatest there.\nMn dips because of its stable 3d⁵, and Zn is very low because its 3d¹⁰ electrons are paired.\n(b) Atomic radius decreases slowly across the series, because the added 3d electron shields poorly while the nuclear charge rises.\n(c) Density increases across the series (Ti about 4.5 to Cu 8.9 g cm⁻³), because mass rises while size falls.\n(d) The lanthanoid contraction, caused by poor 4f shielding, cancels the expected increase in size, so 5d and 4d elements (Hf and Zr) have nearly equal radii."
    },
    {
      "id": "transition-physical.p-ar-5d",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Atoms of the 5d series are much larger than those of the 4d series.\n**Reason (R):** The lanthanoid contraction occurs between the 4d and 5d series.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: they're about the same size."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false because of R."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
