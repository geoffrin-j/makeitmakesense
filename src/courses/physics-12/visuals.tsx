import { useEffect, useId, useState, type ComponentType } from "react";
import { CriticalAngle, LensRays, Malus, Ydse } from "./visuals-optics";
import { Capacitor, FieldLines, Wheatstone } from "./visuals-electric";
import { ChargeInField, LcrResonance, MagneticDipole, SlidingRod } from "./visuals-magnetic";
import { BindingEnergy, HydrogenLevels, Photoelectric, Rectifier } from "./visuals-modern";
import { AcGenerator, AcPhasors, BohrWaves, DiodeIV, Equipotentials, InternalResistance, MirrorRays, PrismDeviation, SingleSlit } from "./visuals-extra";

/**
 * Visuals referenced by name from content files ({ type: "visual", visual: "em-wave" }).
 * To add one: build a component here and register it in `visuals`.
 */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

function Arrow({ x1, y1, x2, y2, className, head = 12 }: { x1: number; y1: number; x2: number; y2: number; className: string; head?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const bx = x2 - ux * head, by = y2 - uy * head;
  const w = head * 0.5;
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={bx} y2={by} className="v-vec-line" />
      <polygon points={`${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`} className="v-vec-head" />
    </g>
  );
}

/* ---------- Electromagnetic waves: E and B travelling together ---------- */

/**
 * A plane wave along the page (z to the right). E is drawn up and down; B is drawn along a slanted
 * "into the page" axis, so the two are seen at right angles to each other and to the direction of travel.
 */
function EmWave() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      setPhase((p) => (p + ((now - last) / 1000) * 2.2) % (2 * Math.PI));
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const x0 = 90, len = 370, cy = 140, ampE = 80, ampB = 64;
  const depth = { x: -0.55, y: 0.45 }; // screen direction of the B axis ("into the page")
  const k = (2 * Math.PI) / 185; // one wavelength = 185 px
  const s = (x: number) => Math.sin(k * x - phase);
  const ePts: string[] = [], bPts: string[] = [];
  for (let i = 0; i <= 130; i++) {
    const x = (i / 130) * len;
    ePts.push(`${(x0 + x).toFixed(1)},${(cy - ampE * s(x)).toFixed(1)}`);
    bPts.push(`${(x0 + x + depth.x * ampB * s(x)).toFixed(1)},${(cy + depth.y * ampB * s(x)).toFixed(1)}`);
  }
  const sticks = Array.from({ length: 17 }, (_, i) => (i / 16) * len);
  const probe = 92; // the point whose fields are drawn as arrows
  const eNow = s(probe);
  return (
    <div className="visual">
      <svg viewBox="0 0 480 300" role="img" aria-label="A plane electromagnetic wave travelling to the right. The electric field oscillates up and down, the magnetic field oscillates in and out of the page, at right angles to it. Both rise and fall together, in phase, and both are at right angles to the direction of travel.">
        <line x1={x0} y1={cy} x2={x0 + len} y2={cy} className="v-axis" />
        <line x1={x0} y1={cy - ampE - 20} x2={x0} y2={cy + ampE + 20} className="v-guide" />
        <line x1={x0 - depth.x * (ampB + 20)} y1={cy - depth.y * (ampB + 20)} x2={x0 + depth.x * (ampB + 20)} y2={cy + depth.y * (ampB + 20)} className="v-guide" />
        {sticks.map((x) => (
          <g key={x}>
            <line x1={x0 + x} y1={cy} x2={x0 + x} y2={cy - ampE * s(x)} className="emw-e-stick" />
            <line x1={x0 + x} y1={cy} x2={x0 + x + depth.x * ampB * s(x)} y2={cy + depth.y * ampB * s(x)} className="emw-b-stick" />
          </g>
        ))}
        <polyline points={bPts.join(" ")} className="emw-b" />
        <polyline points={ePts.join(" ")} className="emw-e" />
        <Arrow x1={x0 + probe} y1={cy} x2={x0 + probe} y2={cy - ampE * eNow} className="v-vec-a" />
        <Arrow x1={x0 + probe} y1={cy} x2={x0 + probe + depth.x * ampB * eNow} y2={cy + depth.y * ampB * eNow} className="v-vec-r" />
        <text x={x0 + 10} y={cy - ampE - 2} className="v-label v-label-strong big-label">E</text>
        <text x={x0 + depth.x * (ampB + 20) - 4} y={cy + depth.y * (ampB + 20) + 30} className="v-label v-label-strong big-label">B</text>
        <Arrow x1={x0 + len - 70} y1={cy + ampE + 50} x2={x0 + len} y2={cy + ampE + 50} className="v-vec-b" />
        <text x={x0 + len - 82} y={cy + ampE + 59} className="v-label big-label" textAnchor="end">travel</text>
      </svg>
      <div className="v-control">
        <button type="button" className="btn" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        {!playing && (
          <>
            <label htmlFor="emw-step">Step the wave along</label>
            <input id="emw-step" type="range" min={0} max={628} value={Math.round(phase * 100)} onChange={(e) => setPhase(Number(e.target.value) / 100)} />
          </>
        )}
      </div>
      <p className="v-readout" aria-live="off">
        Solid curve: <strong>E</strong>, up and down. Dashed curve: <strong>B</strong>, in and out of the page. They peak together (in phase),
        they are at right angles to each other, and both are at right angles to the direction of travel: the wave is <strong>transverse</strong>.
      </p>
    </div>
  );
}

/* ---------- The electromagnetic spectrum ---------- */

interface Band {
  name: string;
  /** log10 of the longest and shortest wavelength (m) on the scale; boundaries are rough. */
  from: number;
  to: number;
  made: string;
  detected: string;
  uses: string;
}

// Ranges follow the NCERT summary table (boundaries overlap in reality).
const BANDS: Band[] = [
  { name: "Radio waves", from: 3, to: -1, made: "charges accelerating to and fro in aerials", detected: "a receiver's aerial", uses: "AM and FM radio, TV, mobile phones" },
  { name: "Microwaves", from: -1, to: -3, made: "klystrons, magnetrons and Gunn diodes", detected: "point-contact diodes", uses: "radar, speed guns, microwave ovens" },
  { name: "Infrared", from: -3, to: Math.log10(700e-9), made: "hot bodies; vibrating atoms and molecules", detected: "thermopiles, bolometers, infrared film", uses: "TV remotes, physiotherapy lamps, satellites watching crops" },
  { name: "Visible light", from: Math.log10(700e-9), to: Math.log10(400e-9), made: "electrons in atoms dropping to lower energy levels", detected: "the eye, photocells, photographic film", uses: "seeing; all the information our eyes give us" },
  { name: "Ultraviolet", from: Math.log10(400e-9), to: -9, made: "special lamps, very hot bodies, the Sun", detected: "photocells, photographic film", uses: "germ-killing lamps in water purifiers, LASIK eye surgery" },
  { name: "X-rays", from: -9, to: -12, made: "X-ray tubes: fast electrons hitting a metal target", detected: "photographic film, Geiger tubes, ionisation chambers", uses: "medical images, treating some cancers" },
  { name: "Gamma rays", from: -12, to: -14, made: "nuclear reactions and radioactive nuclei", detected: "photographic film, Geiger tubes, ionisation chambers", uses: "destroying cancer cells" },
];

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
/** Two significant figures, without exponent notation: 120, 3.5, 0.62. */
const two = (v: number) => String(Number(v.toPrecision(2)));
/** E.g. "3 × 10⁸ Hz"; plain for 1 to 999. */
function sci(v: number, unit: string): string {
  let n = Math.floor(Math.log10(v));
  let m = Number((v / 10 ** n).toPrecision(2));
  if (m >= 10) { m /= 10; n += 1; }
  if (n >= 0 && n <= 2) return `${two(v)} ${unit}`;
  return `${m === 1 ? "" : `${m} × `}10${String(n).split("").map((c) => SUP[c]).join("")} ${unit}`;
}
/** A wavelength in the unit people use for it: m, mm or nm. */
function niceLength(l: number): string {
  if (l >= 1) return sci(l, "m");
  if (l >= 1e-3) return `${two(l * 1000)} mm`;
  if (l >= 1e-9 && l < 1e-6) return `${two(l * 1e9)} nm`;
  return sci(l, "m");
}

function EmSpectrum() {
  const id = useId();
  const [logL, setLogL] = useState(0); // log10 of the wavelength in metres
  const lambda = 10 ** logL;
  const nu = 3e8 / lambda;
  const band = BANDS.find((b) => logL <= b.from && logL > b.to) ?? (logL > 0 ? BANDS[0] : BANDS[BANDS.length - 1]);
  // Scale: log10 λ from 3 (left) to -14 (right).
  const x0 = 14, w = 452, top = 58, h = 56;
  const X = (lg: number) => x0 + ((3 - lg) / 17) * w;
  const mx = X(logL);
  const short: Record<string, string> = { "Radio waves": "Radio", Microwaves: "Microwave", Infrared: "Infrared", "Visible light": "Visible", Ultraviolet: "UV", "X-rays": "X-rays", "Gamma rays": "Gamma" };
  return (
    <div className="visual">
      <svg viewBox="0 0 480 190" role="img" aria-label={`The electromagnetic spectrum from long radio waves on the left to gamma rays on the right. Selected: ${band.name}, wavelength ${niceLength(lambda)}, frequency ${sci(nu, "Hz")}.`}>
        <defs>
          <linearGradient id="ems-rainbow" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#d32f2f" />
            <stop offset="0.25" stopColor="#f57c00" />
            <stop offset="0.45" stopColor="#fbc02d" />
            <stop offset="0.6" stopColor="#388e3c" />
            <stop offset="0.8" stopColor="#1976d2" />
            <stop offset="1" stopColor="#7b1fa2" />
          </linearGradient>
        </defs>
        <text x={Math.min(Math.max(mx, x0 + 60), x0 + w - 60)} y={top - 16} className="v-label v-label-strong big-label" textAnchor="middle">
          {short[band.name]}
        </text>
        {BANDS.map((b) => (
          <rect
            key={b.name}
            x={X(b.from)}
            y={top}
            width={X(b.to) - X(b.from)}
            height={h}
            className={b === band ? "ems-band is-on" : "ems-band"}
            style={b.name === "Visible light" ? { fill: "url(#ems-rainbow)" } : undefined}
          />
        ))}
        <line x1={mx} y1={top - 8} x2={mx} y2={top + h + 8} className="ems-marker" />
        <text x={x0} y={top + h + 40} className="v-label big-label">← longer λ</text>
        <text x={x0 + w} y={top + h + 40} className="v-label big-label" textAnchor="end">shorter λ →</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Drag to change the wavelength: {niceLength(lambda)}</label>
        <input id={id} type="range" min={-30} max={140} step={1} value={Math.round(-logL * 10)} onChange={(e) => setLogL(-Number(e.target.value) / 10)} />
      </div>
      <div className="v-readout" aria-live="polite">
        <p>
          <strong>{band.name}</strong> · wavelength {niceLength(lambda)} · frequency {sci(nu, "Hz")}
        </p>
        <p>Made by: {band.made}.</p>
        <p>Detected by: {band.detected}.</p>
        <p>Used for: {band.uses}.</p>
        <p className="muted">Speed in a vacuum: always 3 × 10⁸ m/s, so frequency × wavelength stays the same.</p>
      </div>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "em-wave": EmWave,
  "em-spectrum": EmSpectrum,
  "lens-rays": LensRays,
  "critical-angle": CriticalAngle,
  ydse: Ydse,
  malus: Malus,
  photoelectric: Photoelectric,
  "hydrogen-levels": HydrogenLevels,
  "binding-energy": BindingEnergy,
  rectifier: Rectifier,
  "field-lines": FieldLines,
  capacitor: Capacitor,
  wheatstone: Wheatstone,
  "charge-in-field": ChargeInField,
  "magnetic-dipole": MagneticDipole,
  "sliding-rod": SlidingRod,
  "lcr-resonance": LcrResonance,
  "mirror-rays": MirrorRays,
  "prism-deviation": PrismDeviation,
  "single-slit": SingleSlit,
  "ac-phasors": AcPhasors,
  "ac-generator": AcGenerator,
  "diode-iv": DiodeIV,
  "bohr-waves": BohrWaves,
  equipotentials: Equipotentials,
  "internal-resistance": InternalResistance,
};
