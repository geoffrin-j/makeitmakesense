/**
 * The full catalogue: every chapter, in order, with its topics.
 *
 * NCERT Class 12 Physics, rationalised syllabus order: Part I (Chapters 1–8) and Part II
 * (Chapters 9–14), following the 2026-27 reprint. All 14 chapters are written. A chapter planned but not yet
 * written would have `topics: []` and its lesson titles in `upcoming` (shown as "Coming soon").
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic: create a file
 * in chapters/<chapter>/, import it here and add it to `topics`. Plan and weightage: docs/class-12.md.
 */
import type { Chapter } from "./schema";
import { acResistor } from "./chapters/alternating-current/ac-resistor";
import { phasors } from "./chapters/alternating-current/phasors";
import { acInductor } from "./chapters/alternating-current/ac-inductor";
import { acCapacitor } from "./chapters/alternating-current/ac-capacitor";
import { lcrImpedance } from "./chapters/alternating-current/lcr-impedance";
import { resonance } from "./chapters/alternating-current/resonance";
import { acPower } from "./chapters/alternating-current/ac-power";
import { transformers } from "./chapters/alternating-current/transformers";
import { faradayExperiments } from "./chapters/electromagnetic-induction/faraday-experiments";
import { magneticFlux } from "./chapters/electromagnetic-induction/magnetic-flux";
import { faradayLaw } from "./chapters/electromagnetic-induction/faraday-law";
import { lenzLaw } from "./chapters/electromagnetic-induction/lenz-law";
import { motionalEmf } from "./chapters/electromagnetic-induction/motional-emf";
import { mutualInductance } from "./chapters/electromagnetic-induction/mutual-inductance";
import { selfInductance } from "./chapters/electromagnetic-induction/self-inductance";
import { acGenerator } from "./chapters/electromagnetic-induction/ac-generator";
import { barMagnet } from "./chapters/magnetism-and-matter/bar-magnet";
import { magnetSolenoid } from "./chapters/magnetism-and-matter/magnet-solenoid";
import { magnetInField } from "./chapters/magnetism-and-matter/magnet-in-field";
import { electrostaticAnalogue } from "./chapters/magnetism-and-matter/electrostatic-analogue";
import { gaussMagnetism } from "./chapters/magnetism-and-matter/gauss-magnetism";
import { magnetisation } from "./chapters/magnetism-and-matter/magnetisation";
import { diaPara } from "./chapters/magnetism-and-matter/dia-para";
import { ferromagnetism } from "./chapters/magnetism-and-matter/ferromagnetism";
import { lorentzForce } from "./chapters/moving-charges-and-magnetism/lorentz-force";
import { forceOnConductor } from "./chapters/moving-charges-and-magnetism/force-on-conductor";
import { chargeMotion } from "./chapters/moving-charges-and-magnetism/charge-motion";
import { biotSavart } from "./chapters/moving-charges-and-magnetism/biot-savart";
import { loopAxis } from "./chapters/moving-charges-and-magnetism/loop-axis";
import { ampereLaw } from "./chapters/moving-charges-and-magnetism/ampere-law";
import { solenoid } from "./chapters/moving-charges-and-magnetism/solenoid";
import { parallelCurrents } from "./chapters/moving-charges-and-magnetism/parallel-currents";
import { loopTorque } from "./chapters/moving-charges-and-magnetism/loop-torque";
import { loopDipole } from "./chapters/moving-charges-and-magnetism/loop-dipole";
import { galvanometer } from "./chapters/moving-charges-and-magnetism/galvanometer";
import { electricCurrent } from "./chapters/current-electricity/electric-current";
import { ohmsLaw } from "./chapters/current-electricity/ohms-law";
import { driftVelocity } from "./chapters/current-electricity/drift-velocity";
import { ohmLimits } from "./chapters/current-electricity/ohm-limits";
import { resistivity } from "./chapters/current-electricity/resistivity";
import { temperatureResistivity } from "./chapters/current-electricity/temperature-resistivity";
import { electricPower } from "./chapters/current-electricity/electric-power";
import { emfInternal } from "./chapters/current-electricity/emf-internal";
import { cellCombinations } from "./chapters/current-electricity/cell-combinations";
import { kirchhoff } from "./chapters/current-electricity/kirchhoff";
import { wheatstone } from "./chapters/current-electricity/wheatstone";
import { electricPotential } from "./chapters/potential-and-capacitance/electric-potential";
import { pointPotential } from "./chapters/potential-and-capacitance/point-potential";
import { dipolePotential } from "./chapters/potential-and-capacitance/dipole-potential";
import { systemPotential } from "./chapters/potential-and-capacitance/system-potential";
import { equipotentials } from "./chapters/potential-and-capacitance/equipotentials";
import { peSystem } from "./chapters/potential-and-capacitance/pe-system";
import { peExternal } from "./chapters/potential-and-capacitance/pe-external";
import { conductors } from "./chapters/potential-and-capacitance/conductors";
import { dielectrics } from "./chapters/potential-and-capacitance/dielectrics";
import { capacitance } from "./chapters/potential-and-capacitance/capacitance";
import { parallelPlate } from "./chapters/potential-and-capacitance/parallel-plate";
import { dielectricCapacitance } from "./chapters/potential-and-capacitance/dielectric-capacitance";
import { capacitorCombination } from "./chapters/potential-and-capacitance/capacitor-combination";
import { capacitorEnergy } from "./chapters/potential-and-capacitance/capacitor-energy";
import { electricCharge } from "./chapters/electric-charges-and-fields/electric-charge";
import { chargeProperties } from "./chapters/electric-charges-and-fields/charge-properties";
import { coulombsLaw } from "./chapters/electric-charges-and-fields/coulombs-law";
import { multipleCharges } from "./chapters/electric-charges-and-fields/multiple-charges";
import { electricField } from "./chapters/electric-charges-and-fields/electric-field";
import { fieldLines } from "./chapters/electric-charges-and-fields/field-lines";
import { electricFlux } from "./chapters/electric-charges-and-fields/electric-flux";
import { electricDipole } from "./chapters/electric-charges-and-fields/electric-dipole";
import { dipoleInField } from "./chapters/electric-charges-and-fields/dipole-in-field";
import { continuousCharge } from "./chapters/electric-charges-and-fields/continuous-charge";
import { gaussLaw } from "./chapters/electric-charges-and-fields/gauss-law";
import { gaussWireSheet } from "./chapters/electric-charges-and-fields/gauss-wire-sheet";
import { gaussShell } from "./chapters/electric-charges-and-fields/gauss-shell";
import { energyBands } from "./chapters/semiconductor-electronics/energy-bands";
import { intrinsicSemiconductors } from "./chapters/semiconductor-electronics/intrinsic-semiconductors";
import { extrinsicSemiconductors } from "./chapters/semiconductor-electronics/extrinsic-semiconductors";
import { pnJunction } from "./chapters/semiconductor-electronics/pn-junction";
import { junctionDiode } from "./chapters/semiconductor-electronics/junction-diode";
import { rectifier } from "./chapters/semiconductor-electronics/rectifier";
import { nucleusComposition } from "./chapters/nuclei/nucleus-composition";
import { nuclearSize } from "./chapters/nuclei/nuclear-size";
import { massEnergy } from "./chapters/nuclei/mass-energy";
import { bindingEnergy } from "./chapters/nuclei/binding-energy";
import { nuclearForce } from "./chapters/nuclei/nuclear-force";
import { radioactivity } from "./chapters/nuclei/radioactivity";
import { fission } from "./chapters/nuclei/fission";
import { fusion } from "./chapters/nuclei/fusion";
import { alphaScattering } from "./chapters/atoms/alpha-scattering";
import { nuclearModel } from "./chapters/atoms/nuclear-model";
import { atomicSpectra } from "./chapters/atoms/atomic-spectra";
import { bohrModel } from "./chapters/atoms/bohr-model";
import { energyLevels } from "./chapters/atoms/energy-levels";
import { lineSpectra } from "./chapters/atoms/line-spectra";
import { bohrDeBroglie } from "./chapters/atoms/bohr-de-broglie";
import { electronEmission } from "./chapters/dual-nature/electron-emission";
import { photoelectricEffect } from "./chapters/dual-nature/photoelectric-effect";
import { photoelectricExperiment } from "./chapters/dual-nature/photoelectric-experiment";
import { waveTheoryFails } from "./chapters/dual-nature/wave-theory-fails";
import { einsteinEquation } from "./chapters/dual-nature/einstein-equation";
import { photon } from "./chapters/dual-nature/photon";
import { deBroglie } from "./chapters/dual-nature/de-broglie";
import { huygensPrinciple } from "./chapters/wave-optics/huygens-principle";
import { huygensLaws } from "./chapters/wave-optics/huygens-laws";
import { coherentSources } from "./chapters/wave-optics/coherent-sources";
import { youngsExperiment } from "./chapters/wave-optics/youngs-experiment";
import { fringeWidth } from "./chapters/wave-optics/fringe-width";
import { singleSlit } from "./chapters/wave-optics/single-slit";
import { polarisation } from "./chapters/wave-optics/polarisation";
import { sphericalMirrors } from "./chapters/ray-optics/spherical-mirrors";
import { mirrorEquation } from "./chapters/ray-optics/mirror-equation";
import { refractionIndex } from "./chapters/ray-optics/refraction-index";
import { totalInternalReflection } from "./chapters/ray-optics/total-internal-reflection";
import { sphericalSurface } from "./chapters/ray-optics/spherical-surface";
import { thinLenses } from "./chapters/ray-optics/thin-lenses";
import { lensPower } from "./chapters/ray-optics/lens-power";
import { prism } from "./chapters/ray-optics/prism";
import { microscope } from "./chapters/ray-optics/microscope";
import { telescopes } from "./chapters/ray-optics/telescopes";
import { displacementCurrent } from "./chapters/electromagnetic-waves/displacement-current";
import { emWaveNature } from "./chapters/electromagnetic-waves/em-wave-nature";
import { spectrumRadioInfrared } from "./chapters/electromagnetic-waves/spectrum-radio-infrared";
import { spectrumVisibleGamma } from "./chapters/electromagnetic-waves/spectrum-visible-gamma";

export const chapters: Chapter[] = [
  // Part I
  {
    id: "electric-charges-and-fields",
    number: 1,
    title: "Electric Charges and Fields",
    topics: [electricCharge, chargeProperties, coulombsLaw, multipleCharges, electricField, fieldLines, electricFlux, electricDipole, dipoleInField, continuousCharge, gaussLaw, gaussWireSheet, gaussShell],
  },
  {
    id: "potential-and-capacitance",
    number: 2,
    title: "Electrostatic Potential and Capacitance",
    topics: [electricPotential, pointPotential, dipolePotential, systemPotential, equipotentials, peSystem, peExternal, conductors, dielectrics, capacitance, parallelPlate, dielectricCapacitance, capacitorCombination, capacitorEnergy],
  },
  {
    id: "current-electricity",
    number: 3,
    title: "Current Electricity",
    topics: [electricCurrent, ohmsLaw, driftVelocity, ohmLimits, resistivity, temperatureResistivity, electricPower, emfInternal, cellCombinations, kirchhoff, wheatstone],
  },
  {
    id: "moving-charges-and-magnetism",
    number: 4,
    title: "Moving Charges and Magnetism",
    topics: [lorentzForce, forceOnConductor, chargeMotion, biotSavart, loopAxis, ampereLaw, solenoid, parallelCurrents, loopTorque, loopDipole, galvanometer],
  },
  {
    id: "magnetism-and-matter",
    number: 5,
    title: "Magnetism and Matter",
    topics: [barMagnet, magnetSolenoid, magnetInField, electrostaticAnalogue, gaussMagnetism, magnetisation, diaPara, ferromagnetism],
  },
  {
    id: "electromagnetic-induction",
    number: 6,
    title: "Electromagnetic Induction",
    topics: [faradayExperiments, magneticFlux, faradayLaw, lenzLaw, motionalEmf, mutualInductance, selfInductance, acGenerator],
  },
  {
    id: "alternating-current",
    number: 7,
    title: "Alternating Current",
    topics: [acResistor, phasors, acInductor, acCapacitor, lcrImpedance, resonance, acPower, transformers],
  },
  {
    id: "electromagnetic-waves",
    number: 8,
    title: "Electromagnetic Waves",
    topics: [displacementCurrent, emWaveNature, spectrumRadioInfrared, spectrumVisibleGamma],
  },
  // Part II (checked against the 2026-27 reprint, ../PhysicsResource/leph2dd)
  {
    id: "ray-optics",
    number: 9,
    title: "Ray Optics and Optical Instruments",
    topics: [sphericalMirrors, mirrorEquation, refractionIndex, totalInternalReflection, sphericalSurface, thinLenses, lensPower, prism, microscope, telescopes],
  },
  {
    id: "wave-optics",
    number: 10,
    title: "Wave Optics",
    topics: [huygensPrinciple, huygensLaws, coherentSources, youngsExperiment, fringeWidth, singleSlit, polarisation],
  },
  {
    id: "dual-nature",
    number: 11,
    title: "Dual Nature of Radiation and Matter",
    topics: [electronEmission, photoelectricEffect, photoelectricExperiment, waveTheoryFails, einsteinEquation, photon, deBroglie],
  },
  {
    id: "atoms",
    number: 12,
    title: "Atoms",
    topics: [alphaScattering, nuclearModel, atomicSpectra, bohrModel, energyLevels, lineSpectra, bohrDeBroglie],
  },
  {
    id: "nuclei",
    number: 13,
    title: "Nuclei",
    topics: [nucleusComposition, nuclearSize, massEnergy, bindingEnergy, nuclearForce, radioactivity, fission, fusion],
  },
  {
    id: "semiconductor-electronics",
    number: 14,
    title: "Semiconductor Electronics",
    topics: [energyBands, intrinsicSemiconductors, extrinsicSemiconductors, pnJunction, junctionDiode, rectifier],
  },
];
