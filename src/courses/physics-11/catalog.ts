/**
 * The full catalogue: every chapter, in order, with its topics.
 *
 * Only build tools import this file (scripts/manifest.mjs). The app itself
 * imports ./index.ts, which downloads each topic on demand. To add a topic,
 * import it here and add it to its chapter's `topics` list.
 */
import type { Chapter } from "./schema";
import { siUnits } from "./chapters/units-and-measurement/si-units";
import { significantFigures } from "./chapters/units-and-measurement/significant-figures";
import { sigFigArithmetic } from "./chapters/units-and-measurement/sig-fig-arithmetic";
import { dimensions } from "./chapters/units-and-measurement/dimensions";
import { dimensionalConsistency } from "./chapters/units-and-measurement/dimensional-consistency";
import { dimensionalAnalysis } from "./chapters/units-and-measurement/dimensional-analysis";
import { displacementSpeed } from "./chapters/straight-line/displacement-speed";
import { instantaneousVelocity } from "./chapters/straight-line/instantaneous-velocity";
import { acceleration } from "./chapters/straight-line/acceleration";
import { vtGraphs } from "./chapters/straight-line/vt-graphs";
import { kinematicEquations } from "./chapters/straight-line/kinematic-equations";
import { freeFall } from "./chapters/straight-line/free-fall";
import { relativeVelocity } from "./chapters/straight-line/relative-velocity";
import { scalarsVectors } from "./chapters/motion-in-a-plane/scalars-vectors";
import { vectorAddition } from "./chapters/motion-in-a-plane/vector-addition";
import { resolvingVectors } from "./chapters/motion-in-a-plane/resolving-vectors";
import { planeMotion } from "./chapters/motion-in-a-plane/plane-motion";
import { projectileMotion } from "./chapters/motion-in-a-plane/projectile-motion";
import { projectileRange } from "./chapters/motion-in-a-plane/projectile-range";
import { circularMotion } from "./chapters/motion-in-a-plane/circular-motion";
import { secondLaw } from "./chapters/laws-of-motion/second-law";
import { impulse } from "./chapters/laws-of-motion/impulse";
import { thirdLaw } from "./chapters/laws-of-motion/third-law";
import { momentumConservation } from "./chapters/laws-of-motion/momentum-conservation";
import { equilibrium } from "./chapters/laws-of-motion/equilibrium";
import { friction } from "./chapters/laws-of-motion/friction";
import { circularDynamics } from "./chapters/laws-of-motion/circular-dynamics";
import { scalarProduct } from "./chapters/work-energy-power/scalar-product";
import { work } from "./chapters/work-energy-power/work";
import { workEnergyTheorem } from "./chapters/work-energy-power/work-energy-theorem";
import { variableForce } from "./chapters/work-energy-power/variable-force";
import { mechanicalEnergy } from "./chapters/work-energy-power/mechanical-energy";
import { springEnergy } from "./chapters/work-energy-power/spring-energy";
import { power } from "./chapters/work-energy-power/power";
import { collisions } from "./chapters/work-energy-power/collisions";
import { centreOfMass } from "./chapters/rotational-motion/centre-of-mass";
import { cmMotion } from "./chapters/rotational-motion/cm-motion";
import { vectorProduct } from "./chapters/rotational-motion/vector-product";
import { angularVelocity } from "./chapters/rotational-motion/angular-velocity";
import { torqueAngularMomentum } from "./chapters/rotational-motion/torque-angular-momentum";
import { rigidEquilibrium } from "./chapters/rotational-motion/rigid-equilibrium";
import { momentOfInertia } from "./chapters/rotational-motion/moment-of-inertia";
import { rotationalDynamics } from "./chapters/rotational-motion/rotational-dynamics";
import { angularMomentumConservation } from "./chapters/rotational-motion/angular-momentum-conservation";
import { inertia } from "./chapters/laws-of-motion/inertia";
import { keplersLaws } from "./chapters/gravitation/keplers-laws";
import { universalGravitation } from "./chapters/gravitation/universal-gravitation";
import { gAtSurface } from "./chapters/gravitation/g-at-surface";
import { gHeightDepth } from "./chapters/gravitation/g-height-depth";
import { gravitationalPe } from "./chapters/gravitation/gravitational-pe";
import { escapeSpeed } from "./chapters/gravitation/escape-speed";
import { earthSatellites } from "./chapters/gravitation/earth-satellites";
import { satelliteEnergy } from "./chapters/gravitation/satellite-energy";

/**
 * NCERT Class 11 Physics, rationalised syllabus order.
 * To add a topic: create a file in chapters/<chapter>/, import it here,
 * add it to `topics`, and remove its title from `upcoming`.
 */
import { stressStrain } from "./chapters/solids/stress-strain";
import { stressStrainCurve } from "./chapters/solids/stress-strain-curve";
import { youngsModulus } from "./chapters/solids/youngs-modulus";
import { shearBulkModulus } from "./chapters/solids/shear-bulk-modulus";
import { elasticEnergy } from "./chapters/solids/elastic-energy";
import { elasticApplications } from "./chapters/solids/elastic-applications";

import { pressure } from "./chapters/fluids/pressure";
import { pressureDepth } from "./chapters/fluids/pressure-depth";
import { hydraulicMachines } from "./chapters/fluids/hydraulic-machines";
import { continuity } from "./chapters/fluids/continuity";
import { bernoulli } from "./chapters/fluids/bernoulli";
import { bernoulliApplications } from "./chapters/fluids/bernoulli-applications";
import { viscosity } from "./chapters/fluids/viscosity";
import { surfaceTension } from "./chapters/fluids/surface-tension";
import { capillarity } from "./chapters/fluids/capillarity";
import { temperatureScales } from "./chapters/thermal/temperature-scales";
import { idealGasLaw } from "./chapters/thermal/ideal-gas-law";
import { thermalExpansion } from "./chapters/thermal/thermal-expansion";
import { specificHeat } from "./chapters/thermal/specific-heat";
import { calorimetry } from "./chapters/thermal/calorimetry";
import { latentHeat } from "./chapters/thermal/latent-heat";
import { conduction } from "./chapters/thermal/conduction";
import { convectionRadiation } from "./chapters/thermal/convection-radiation";
import { newtonsCooling } from "./chapters/thermal/newtons-cooling";
import { zerothLaw } from "./chapters/thermodynamics/zeroth-law";
import { heatWork } from "./chapters/thermodynamics/heat-work";
import { firstLaw } from "./chapters/thermodynamics/first-law";
import { gasSpecificHeats } from "./chapters/thermodynamics/gas-specific-heats";
import { stateVariables } from "./chapters/thermodynamics/state-variables";
import { thermoProcesses } from "./chapters/thermodynamics/thermo-processes";
import { heatEngines } from "./chapters/thermodynamics/heat-engines";
import { carnotEngine } from "./chapters/thermodynamics/carnot-engine";
import { gasMolecules } from "./chapters/kinetic-theory/gas-molecules";
import { kineticPressure } from "./chapters/kinetic-theory/kinetic-pressure";
import { kineticTemperature } from "./chapters/kinetic-theory/kinetic-temperature";
import { equipartition } from "./chapters/kinetic-theory/equipartition";
import { specificHeatTheory } from "./chapters/kinetic-theory/specific-heat-theory";
import { meanFreePath } from "./chapters/kinetic-theory/mean-free-path";
import { periodicMotion } from "./chapters/oscillations/periodic-motion";
import { shmEquation } from "./chapters/oscillations/shm-equation";
import { shmCircle } from "./chapters/oscillations/shm-circle";
import { shmVelocity } from "./chapters/oscillations/shm-velocity";
import { shmForceLaw } from "./chapters/oscillations/shm-force-law";
import { shmEnergy } from "./chapters/oscillations/shm-energy";
import { simplePendulum } from "./chapters/oscillations/simple-pendulum";
import { waveTypes } from "./chapters/waves/wave-types";
import { waveEquation } from "./chapters/waves/wave-equation";
import { stringWaveSpeed } from "./chapters/waves/string-wave-speed";
import { soundSpeed } from "./chapters/waves/sound-speed";
import { superposition } from "./chapters/waves/superposition";
import { waveReflection } from "./chapters/waves/wave-reflection";
import { standingWaves } from "./chapters/waves/standing-waves";
import { pipeResonance } from "./chapters/waves/pipe-resonance";
import { beats } from "./chapters/waves/beats";
export const chapters: Chapter[] = [
  {
    id: "units-and-measurement",
    number: 1,
    title: "Units and Measurement",
    topics: [siUnits, significantFigures, sigFigArithmetic, dimensions, dimensionalConsistency, dimensionalAnalysis],
  },
  {
    id: "motion-in-a-straight-line",
    number: 2,
    title: "Motion in a Straight Line",
    topics: [
      displacementSpeed,
      instantaneousVelocity,
      acceleration,
      vtGraphs,
      kinematicEquations,
      freeFall,
      relativeVelocity,
    ],
  },
  {
    id: "motion-in-a-plane",
    number: 3,
    title: "Motion in a Plane",
    topics: [
      scalarsVectors,
      vectorAddition,
      resolvingVectors,
      planeMotion,
      projectileMotion,
      projectileRange,
      circularMotion,
    ],
  },
  {
    id: "laws-of-motion",
    number: 4,
    title: "Laws of Motion",
    topics: [
      inertia,
      secondLaw,
      impulse,
      thirdLaw,
      momentumConservation,
      equilibrium,
      friction,
      circularDynamics,
    ],
  },
  {
    id: "work-energy-power",
    number: 5,
    title: "Work, Energy and Power",
    topics: [
      scalarProduct,
      work,
      workEnergyTheorem,
      variableForce,
      mechanicalEnergy,
      springEnergy,
      power,
      collisions,
    ],
  },
  {
    id: "rotational-motion",
    number: 6,
    title: "System of Particles and Rotational Motion",
    topics: [
      centreOfMass,
      cmMotion,
      vectorProduct,
      angularVelocity,
      torqueAngularMomentum,
      rigidEquilibrium,
      momentOfInertia,
      rotationalDynamics,
      angularMomentumConservation,
    ],
  },
  {
    id: "gravitation",
    number: 7,
    title: "Gravitation",
    topics: [
      keplersLaws,
      universalGravitation,
      gAtSurface,
      gHeightDepth,
      gravitationalPe,
      escapeSpeed,
      earthSatellites,
      satelliteEnergy,
    ],
  },
  {
    id: "solids",
    number: 8,
    title: "Mechanical Properties of Solids",
    topics: [stressStrain, stressStrainCurve, youngsModulus, shearBulkModulus, elasticEnergy, elasticApplications],
  },
  {
    id: "fluids",
    number: 9,
    title: "Mechanical Properties of Fluids",
    topics: [
      pressure,
      pressureDepth,
      hydraulicMachines,
      continuity,
      bernoulli,
      bernoulliApplications,
      viscosity,
      surfaceTension,
      capillarity,
    ],
  },
  {
    id: "thermal-properties",
    number: 10,
    title: "Thermal Properties of Matter",
    topics: [
      temperatureScales,
      idealGasLaw,
      thermalExpansion,
      specificHeat,
      calorimetry,
      latentHeat,
      conduction,
      convectionRadiation,
      newtonsCooling,
    ],
  },
  {
    id: "thermodynamics",
    number: 11,
    title: "Thermodynamics",
    topics: [
      zerothLaw,
      heatWork,
      firstLaw,
      gasSpecificHeats,
      stateVariables,
      thermoProcesses,
      heatEngines,
      carnotEngine,
    ],
  },
  {
    id: "kinetic-theory",
    number: 12,
    title: "Kinetic Theory",
    topics: [
      gasMolecules,
      kineticPressure,
      kineticTemperature,
      equipartition,
      specificHeatTheory,
      meanFreePath,
    ],
  },
  {
    id: "oscillations",
    number: 13,
    title: "Oscillations",
    topics: [
      periodicMotion,
      shmEquation,
      shmCircle,
      shmVelocity,
      shmForceLaw,
      shmEnergy,
      simplePendulum,
    ],
  },
  {
    id: "waves",
    number: 14,
    title: "Waves",
    topics: [
      waveTypes,
      waveEquation,
      stringWaveSpeed,
      soundSpeed,
      superposition,
      waveReflection,
      standingWaves,
      pipeResonance,
      beats,
    ],
  },
];
