/**
 * The full catalogue: every chapter (syllabus section), in syllabus order, with its topics.
 * Follows the Cambridge IGCSE Physics 0625 syllabus (2026–2028; the 2029 syllabus has no changes that affect teaching).
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself imports
 * src/content/index.ts, which downloads each topic on demand. To add a topic, import it here
 * and add it to its chapter's `topics` list.
 */
import type { Chapter } from "./schema";
import { measuringInstruments } from "./chapters/measurement/measuring-instruments";
import { scalarsVectors } from "./chapters/measurement/scalars-vectors";
import { speedVelocity } from "./chapters/motion/speed-velocity";
import { distanceTimeGraphs } from "./chapters/motion/distance-time-graphs";
import { acceleration } from "./chapters/motion/acceleration";
import { speedTimeGraphs } from "./chapters/motion/speed-time-graphs";
import { fallingObjects } from "./chapters/motion/falling-objects";
import { massAndWeight } from "./chapters/mass-weight/mass-and-weight";
import { gravitationalField } from "./chapters/mass-weight/gravitational-field";
import { density } from "./chapters/density/density";
import { measuringDensity } from "./chapters/density/measuring-density";
import { loadExtension } from "./chapters/forces/load-extension";
import { resultantForce } from "./chapters/forces/resultant-force";
import { forceMassAcceleration } from "./chapters/forces/force-mass-acceleration";
import { frictionDrag } from "./chapters/forces/friction-drag";
import { circularMotion } from "./chapters/forces/circular-motion";
import { moments } from "./chapters/forces/moments";
import { centreOfGravity } from "./chapters/forces/centre-of-gravity";
import { momentumImpulse } from "./chapters/momentum/momentum-impulse";
import { conservationOfMomentum } from "./chapters/momentum/conservation-of-momentum";
import { energyStores } from "./chapters/energy/energy-stores";
import { kineticPotentialEnergy } from "./chapters/energy/kinetic-potential-energy";
import { workDone } from "./chapters/energy/work-done";
import { energyResources } from "./chapters/energy/energy-resources";
import { renewableResources } from "./chapters/energy/renewable-resources";
import { efficiency } from "./chapters/energy/efficiency";
import { power } from "./chapters/energy/power";
import { pressure } from "./chapters/pressure/pressure";
import { liquidPressure } from "./chapters/pressure/liquid-pressure";
import { matterStates } from "./chapters/kinetic-particle-model/matter-states";
import { particleMotion } from "./chapters/kinetic-particle-model/particle-motion";
import { gasPressureTemperature } from "./chapters/kinetic-particle-model/gas-pressure-temperature";
import { thermalExpansion } from "./chapters/thermal-properties/thermal-expansion";
import { specificHeatCapacity } from "./chapters/thermal-properties/specific-heat-capacity";
import { meltingBoilingEvaporation } from "./chapters/thermal-properties/melting-boiling-evaporation";
import { conduction } from "./chapters/thermal-transfer/conduction";
import { convection } from "./chapters/thermal-transfer/convection";
import { thermalRadiation } from "./chapters/thermal-transfer/thermal-radiation";
import { thermalTransferApplications } from "./chapters/thermal-transfer/thermal-transfer-applications";
import { waveFeatures } from "./chapters/waves-general/wave-features";
import { transverseLongitudinal } from "./chapters/waves-general/transverse-longitudinal";
import { waveBehaviour } from "./chapters/waves-general/wave-behaviour";
import { reflection } from "./chapters/light/reflection";
import { refraction } from "./chapters/light/refraction";
import { totalInternalReflection } from "./chapters/light/total-internal-reflection";
import { convergingLens } from "./chapters/light/converging-lens";
import { lensUses } from "./chapters/light/lens-uses";
import { dispersion } from "./chapters/light/dispersion";
import { emSpectrum } from "./chapters/em-spectrum/em-spectrum";
import { communication } from "./chapters/em-spectrum/communication";
import { soundWaves } from "./chapters/sound/sound-waves";
import { soundProperties } from "./chapters/sound/sound-properties";
import { magnets } from "./chapters/magnetism/magnets";
import { magneticFields } from "./chapters/magnetism/magnetic-fields";
import { electricCharge } from "./chapters/electrical-quantities/electric-charge";
import { electricCurrent } from "./chapters/electrical-quantities/electric-current";
import { emfPd } from "./chapters/electrical-quantities/emf-pd";
import { resistance } from "./chapters/electrical-quantities/resistance";
import { electricalEnergy } from "./chapters/electrical-quantities/electrical-energy";
import { circuitComponents } from "./chapters/electric-circuits/circuit-components";
import { seriesCircuits } from "./chapters/electric-circuits/series-circuits";
import { parallelCircuits } from "./chapters/electric-circuits/parallel-circuits";
import { potentialDividers } from "./chapters/electric-circuits/potential-dividers";
import { mainsHazards } from "./chapters/electrical-safety/mains-hazards";
import { fusesEarthing } from "./chapters/electrical-safety/fuses-earthing";
import { induction } from "./chapters/electromagnetic-effects/induction";
import { acGenerator } from "./chapters/electromagnetic-effects/ac-generator";
import { currentMagneticEffect } from "./chapters/electromagnetic-effects/current-magnetic-effect";
import { motorEffect } from "./chapters/electromagnetic-effects/motor-effect";
import { dcMotor } from "./chapters/electromagnetic-effects/dc-motor";
import { transformers } from "./chapters/electromagnetic-effects/transformers";
import { atom } from "./chapters/nuclear-model/atom";
import { nucleus } from "./chapters/nuclear-model/nucleus";
import { fissionFusion } from "./chapters/nuclear-model/fission-fusion";
import { backgroundRadiation } from "./chapters/radioactivity/background-radiation";
import { nuclearEmissions } from "./chapters/radioactivity/nuclear-emissions";
import { radioactiveDecay } from "./chapters/radioactivity/radioactive-decay";
import { halfLife } from "./chapters/radioactivity/half-life";
import { radiationUses } from "./chapters/radioactivity/radiation-uses";
import { radiationSafety } from "./chapters/radioactivity/radiation-safety";
import { earthMoon } from "./chapters/earth-solar-system/earth-moon";
import { solarSystem } from "./chapters/earth-solar-system/solar-system";
import { gravityOrbits } from "./chapters/earth-solar-system/gravity-orbits";
import { sunStars } from "./chapters/stars-universe/sun-stars";
import { starLifeCycle } from "./chapters/stars-universe/star-life-cycle";
import { universe } from "./chapters/stars-universe/universe";

const UNIT1 = "Unit 1 · Motion, forces and energy";

export const chapters: Chapter[] = [
  {
    id: "measurement",
    number: "1.1",
    unit: UNIT1,
    title: "Physical quantities and measurement techniques",
    topics: [measuringInstruments, scalarsVectors],
  },
  {
    id: "motion",
    number: "1.2",
    unit: UNIT1,
    title: "Motion",
    topics: [speedVelocity, distanceTimeGraphs, acceleration, speedTimeGraphs, fallingObjects],
  },
  {
    id: "mass-weight",
    number: "1.3",
    unit: UNIT1,
    title: "Mass and weight",
    topics: [massAndWeight, gravitationalField],
  },
  {
    id: "density",
    number: "1.4",
    unit: UNIT1,
    title: "Density",
    topics: [density, measuringDensity],
  },
  {
    id: "forces",
    number: "1.5",
    unit: UNIT1,
    title: "Forces",
    topics: [loadExtension, resultantForce, forceMassAcceleration, frictionDrag, circularMotion, moments, centreOfGravity],
  },
  {
    id: "momentum",
    number: "1.6",
    unit: UNIT1,
    title: "Momentum",
    topics: [momentumImpulse, conservationOfMomentum],
  },
  {
    id: "energy",
    number: "1.7",
    unit: UNIT1,
    title: "Energy, work and power",
    topics: [energyStores, kineticPotentialEnergy, workDone, energyResources, renewableResources, efficiency, power],
  },
  {
    id: "pressure",
    number: "1.8",
    unit: UNIT1,
    title: "Pressure",
    topics: [pressure, liquidPressure],
  },
];

// Units 2–6, in syllabus order. (A section not yet written would list its lesson titles in `upcoming`, shown as
// "Coming soon"; every section is now written.)
const UNIT2 = "Unit 2 · Thermal physics";
const UNIT3 = "Unit 3 · Waves";
const UNIT4 = "Unit 4 · Electricity and magnetism";
const UNIT5 = "Unit 5 · Nuclear physics";
const UNIT6 = "Unit 6 · Space physics";

const later: Chapter[] = [
  { id: "kinetic-particle-model", number: "2.1", unit: UNIT2, title: "Kinetic particle model of matter", topics: [matterStates, particleMotion, gasPressureTemperature] },
  { id: "thermal-properties", number: "2.2", unit: UNIT2, title: "Thermal properties and temperature", topics: [thermalExpansion, specificHeatCapacity, meltingBoilingEvaporation] },
  { id: "thermal-transfer", number: "2.3", unit: UNIT2, title: "Transfer of thermal energy", topics: [conduction, convection, thermalRadiation, thermalTransferApplications] },
  { id: "waves-general", number: "3.1", unit: UNIT3, title: "General properties of waves", topics: [waveFeatures, transverseLongitudinal, waveBehaviour] },
  { id: "light", number: "3.2", unit: UNIT3, title: "Light", topics: [reflection, refraction, totalInternalReflection, convergingLens, lensUses, dispersion] },
  { id: "em-spectrum", number: "3.3", unit: UNIT3, title: "Electromagnetic spectrum", topics: [emSpectrum, communication] },
  { id: "sound", number: "3.4", unit: UNIT3, title: "Sound", topics: [soundWaves, soundProperties] },
  { id: "magnetism", number: "4.1", unit: UNIT4, title: "Simple phenomena of magnetism", topics: [magnets, magneticFields] },
  { id: "electrical-quantities", number: "4.2", unit: UNIT4, title: "Electrical quantities", topics: [electricCharge, electricCurrent, emfPd, resistance, electricalEnergy] },
  { id: "electric-circuits", number: "4.3", unit: UNIT4, title: "Electric circuits", topics: [circuitComponents, seriesCircuits, parallelCircuits, potentialDividers] },
  { id: "electrical-safety", number: "4.4", unit: UNIT4, title: "Electrical safety", topics: [mainsHazards, fusesEarthing] },
  { id: "electromagnetic-effects", number: "4.5", unit: UNIT4, title: "Electromagnetic effects", topics: [induction, acGenerator, currentMagneticEffect, motorEffect, dcMotor, transformers] },
  { id: "nuclear-model", number: "5.1", unit: UNIT5, title: "The nuclear model of the atom", topics: [atom, nucleus, fissionFusion] },
  { id: "radioactivity", number: "5.2", unit: UNIT5, title: "Radioactivity", topics: [backgroundRadiation, nuclearEmissions, radioactiveDecay, halfLife, radiationUses, radiationSafety] },
  { id: "earth-solar-system", number: "6.1", unit: UNIT6, title: "The Earth and the Solar System", topics: [earthMoon, solarSystem, gravityOrbits] },
  { id: "stars-universe", number: "6.2", unit: UNIT6, title: "Stars and the Universe", topics: [sunStars, starLifeCycle, universe] },
];
chapters.push(...later);
