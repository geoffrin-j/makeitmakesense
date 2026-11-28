import { useMemo, useState, type ComponentType } from "react";
import { Choice, Slider, useClock } from "./visuals-waves";

/**
 * IGCSE Physics Units 5 (Nuclear physics) and 6 (Space physics) visuals: alpha scattering, building nuclides,
 * penetration and deflection of radiation, random decay and half-life, the seasons, the Moon's phases,
 * the life cycle of stars and redshift with Hubble's law.
 */

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- 5.1 Alpha-particle scattering (Extended) ---------- */

function AlphaScattering() {
  const t = useClock();
  const [b, setB] = useState(30);
  // Path of an alpha particle aimed at impact parameter b (px) past a nucleus at (300, 125), Coulomb-like deflection.
  const path = useMemo(() => {
    const pts: [number, number][] = [];
    let x = 20, y = 125 - b, vx = 3, vy = 0;
    for (let k = 0; k < 400; k++) {
      const dx = x - 300, dy = y - 125, r2 = dx * dx + dy * dy, r = Math.sqrt(r2) || 1;
      const f = 260 / r2;
      vx += (f * dx) / r; vy += (f * dy) / r;
      const sp = Math.hypot(vx, vy); vx = (vx / sp) * 3; vy = (vy / sp) * 3;
      x += vx; y += vy;
      pts.push([x, y]);
      if (x < 0 || x > 440 || y < 0 || y > 250) break;
    }
    return pts;
  }, [b]);
  const k = Math.floor((t * 60) % path.length);
  const [ax, ay] = path[k] ?? path[0];
  const end = path[path.length - 1], prev = path[path.length - 2] ?? end;
  const angle = Math.round((Math.atan2(-(end[1] - prev[1]), end[0] - prev[0]) * 180) / Math.PI);
  const defl = Math.abs(angle);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`An alpha particle aimed ${b} units from the line through the nucleus is deflected by about ${defl} degrees.`}>
        <rect x={290} y={10} width={20} height={230} className="wv-glass" />
        <text x={300} y={248} textAnchor="middle" className="v-label wv-small">thin gold foil</text>
        <circle cx={300} cy={125} r={4} className="v-ball-a" />
        <polyline points={path.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} className="v-path-ghost" fill="none" />
        <circle cx={ax} cy={ay} r={6} className="v-ball-b" />
        <text x={20} y={30} className="v-label wv-small">α-particles →</text>
      </svg>
      <Slider label={`Aim: ${b === 0 ? "straight at the nucleus" : `${b} units from the nucleus line`}`} min={0} max={80} step={5} value={b} onChange={setB} />
      <p className="v-readout" aria-live="polite">
        Deflected by about {defl}°. Extended: most α-particles pass straight through, because the atom is mostly empty space. A few are deflected by large angles, and a very few bounce back: they came close to a tiny, positively charged nucleus (it repels the positive α-particles) that holds most of the atom's mass.
      </p>
    </div>
  );
}

/* ---------- 5.1 Building a nuclide ---------- */

const ELEMENTS = ["n", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne"];
const NAMES = ["", "hydrogen", "helium", "lithium", "beryllium", "boron", "carbon", "nitrogen", "oxygen", "fluorine", "neon"];
const STABLE: Record<number, number[]> = { 1: [0, 1], 2: [1, 2], 3: [3, 4], 4: [5], 5: [5, 6], 6: [6, 7], 7: [7, 8], 8: [8, 9, 10], 9: [10], 10: [10, 11, 12] };
function NuclideBuilder() {
  const [Z, setZ] = useState(6);
  const [N, setN] = useState(6);
  const A = Z + N;
  const stable = STABLE[Z]?.includes(N);
  const dots = Array.from({ length: A }, (_, i) => i);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 200" role="img" aria-label={`A nucleus with ${Z} protons and ${N} neutrons: ${NAMES[Z]}-${A}.`}>
        {dots.map((i) => {
          const a = i * 2.4, r = 7 * Math.sqrt(i);
          const proton = Math.floor(((i + 1) * Z) / A) > Math.floor((i * Z) / A);
          return <circle key={i} cx={110 + r * Math.cos(a)} cy={100 + r * Math.sin(a)} r={7} className={proton ? "v-ball-a" : "v-ball-b"} />;
        })}
        <text x={280} y={70} textAnchor="end" className="v-label">{A}</text>
        <text x={280} y={130} textAnchor="end" className="v-label">{Z}</text>
        <text x={286} y={110} className="v-label v-label-strong" style={{ fontSize: 48 }}>{ELEMENTS[Z]}</text>
        <text x={240} y={175} className="v-label wv-small">{NAMES[Z]}-{A}: {stable ? "stable" : "unstable (radioactive)"}</text>
      </svg>
      <Slider label={`Protons (proton number Z): ${Z}`} min={1} max={10} step={1} value={Z} onChange={setZ} />
      <Slider label={`Neutrons: ${N}`} min={0} max={14} step={1} value={N} onChange={setN} />
      <p className="v-readout" aria-live="polite">
        Nucleon number A = protons + neutrons = {Z} + {N} = <strong>{A}</strong>. The proton number decides the element ({NAMES[Z]}). Change only the neutrons and you get another isotope of {NAMES[Z]}. Extended: the nucleus's relative charge is +{Z}; its relative mass is about {A}.
      </p>
    </div>
  );
}

/* ---------- 5.2 Penetration of alpha, beta and gamma ---------- */

type Rad = "alpha" | "beta" | "gamma";
const STOP: Record<Rad, number> = { alpha: 0, beta: 1, gamma: 3 };
function Penetration() {
  const t = useClock();
  const [r, setR] = useState<Rad>("alpha");
  const xs = [140, 240, 340];
  const stopAt = STOP[r] < 3 ? xs[STOP[r]] : 430;
  const phase = (t * 120) % 400;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 200" role="img" aria-label={`${r} radiation: ${r === "alpha" ? "stopped by paper" : r === "beta" ? "passes through paper, stopped by a few millimetres of aluminium" : "passes through paper and aluminium, reduced (but not stopped) by thick lead"}.`}>
        <rect x={20} y={80} width={40} height={40} className="wv-glass" />
        <text x={40} y={140} textAnchor="middle" className="v-label wv-small">source</text>
        {["paper", "aluminium", "lead"].map((m, i) => (
          <g key={m}>
            <rect x={xs[i]} y={40} width={i === 0 ? 4 : i === 1 ? 10 : 30} height={120} className={i === 2 ? "ec-res" : "wv-glass"} />
            <text x={xs[i] + 8} y={180} textAnchor="middle" className="v-label wv-small">{m}</text>
          </g>
        ))}
        {Array.from({ length: 5 }, (_, k) => {
          const x = 60 + ((phase + k * 80) % 400);
          if (x > stopAt) return null;
          return <circle key={k} cx={x} cy={100} r={r === "alpha" ? 8 : r === "beta" ? 4 : 3} className={r === "gamma" ? "v-ball-b" : "v-ball-a"} />;
        })}
        {r === "gamma" && <text x={400} y={70} textAnchor="middle" className="v-label wv-small">reduced</text>}
      </svg>
      <Choice label="Radiation" options={[["alpha", "Alpha (α)"], ["beta", "Beta (β)"], ["gamma", "Gamma (γ)"]]} value={r} onChange={setR} />
      <p className="v-readout" aria-live="polite">
        {r === "alpha"
          ? "α-particle: a helium nucleus (2 protons, 2 neutrons). Most strongly ionising; least penetrating: stopped by a sheet of paper or a few cm of air."
          : r === "beta"
            ? "β-particle: a fast electron from the nucleus. Moderately ionising and penetrating: passes through paper, stopped by a few mm of aluminium."
            : "γ-radiation: a high-energy electromagnetic wave. Least ionising; most penetrating: only reduced by thick lead or concrete."}
      </p>
    </div>
  );
}

/* ---------- 5.2 Deflection in electric and magnetic fields (Extended) ---------- */

function Deflection() {
  const [field, setField] = useState<"electric" | "magnetic">("electric");
  // Electric: + plate at top, − at bottom: α bends down (towards −), β up (towards +), more for β; γ straight.
  // Magnetic (into the page): α curves up, β down (opposite), β more; γ straight.
  const sgn = field === "electric" ? 1 : -1;
  const curve = (k: number) => `M30 125 Q 230 125 420 ${125 + k * sgn}`;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Alpha, beta and gamma in a ${field} field: gamma goes straight; alpha and beta bend in opposite directions, beta more.`}>
        {field === "electric" ? (
          <g>
            <rect x={120} y={20} width={260} height={10} className="wv-glass" />
            <rect x={120} y={220} width={260} height={10} className="wv-glass" />
            <text x={110} y={30} textAnchor="end" className="v-label v-label-strong">+</text>
            <text x={110} y={232} textAnchor="end" className="v-label v-label-strong">−</text>
          </g>
        ) : (
          <g>
            {[60, 110, 160, 210].flatMap((y) => [150, 220, 290, 360].map((x) => <text key={`${x}-${y}`} x={x} y={y} textAnchor="middle" className="v-label wv-small">×</text>))}
            <text x={430} y={244} textAnchor="end" className="v-label wv-small">field into the page</text>
          </g>
        )}
        <path d={curve(40)} className="wv-ray" fill="none" />
        <path d={curve(-95)} className="wv-ray wv-virtual" fill="none" />
        <line x1={30} y1={125} x2={420} y2={125} className="v-guide" />
        <text x={424} y={125 + 40 * sgn + 6} className="v-label wv-small">α</text>
        <text x={424} y={125 - 95 * sgn + 6} className="v-label wv-small">β</text>
        <text x={424} y={121} className="v-label wv-small">γ</text>
      </svg>
      <Choice label="Field" options={[["electric", "Electric field"], ["magnetic", "Magnetic field"]]} value={field} onChange={setField} />
      <p className="v-readout" aria-live="polite">
        Extended: γ is uncharged, so it isn't deflected. α (positive) and β (negative) are deflected in opposite directions. β is deflected much more, because it has a much smaller mass (and α particles also move more slowly).{" "}
        {field === "electric" ? "In an electric field, α is pulled towards the negative plate and β towards the positive plate." : "In a magnetic field they move along curved paths, in opposite directions (use the left-hand rule, with β's current opposite to its motion)."}
      </p>
    </div>
  );
}

/* ---------- 5.2 Random decay and half-life ---------- */

function rand(i: number, j: number) {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function HalfLife() {
  const [step, setStep] = useState(0); // number of half-life periods elapsed (in tenths)
  const N0 = 100;
  // Each nucleus i decays at a random time: −ln(u) / ln 2 half-lives.
  const decayAt = useMemo(() => Array.from({ length: N0 }, (_, i) => -Math.log(rand(i, 3) || 1e-6) / Math.LN2), []);
  const tHalf = step / 10;
  const left = decayAt.filter((d) => d > tHalf).length;
  const sx = (h: number) => 240 + h * 45, sy = (n: number) => 210 - n * 1.8;
  const curve = Array.from({ length: 41 }, (_, k) => k / 10).map((h) => `${sx(h).toFixed(1)},${sy(N0 * Math.pow(0.5, h)).toFixed(1)}`).join(" ");
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`${left} of 100 unstable nuclei are left after ${tHalf.toFixed(1)} half-lives.`}>
        {decayAt.map((d, i) => (
          <circle key={i} cx={20 + (i % 10) * 20} cy={30 + Math.floor(i / 10) * 20} r={7} className={d > tHalf ? "v-ball-a" : "v-ball-b"} />
        ))}
        <line x1={240} y1={210} x2={430} y2={210} className="v-axis" />
        <line x1={240} y1={210} x2={240} y2={20} className="v-axis" />
        <polyline points={curve} className="v-curve wv-thin" />
        {[1, 2, 3].map((h) => <line key={h} x1={sx(h)} y1={210} x2={sx(h)} y2={sy(N0 / 2 ** h)} className="v-guide" />)}
        <circle cx={sx(tHalf)} cy={sy(left)} r={6} className="v-ball-a" />
        <text x={430} y={235} textAnchor="end" className="v-label wv-small">time (half-lives)</text>
        <text x={246} y={32} className="v-label wv-small">nuclei left</text>
      </svg>
      <Slider label={`Time: ${tHalf.toFixed(1)} half-lives`} min={0} max={40} step={5} value={step} onChange={setStep} />
      <p className="v-readout" aria-live="polite">
        <strong>{left}</strong> of 100 nuclei are still undecayed. Each nucleus decays at random, so you can't say which one will go next, but in each half-life about half of those left decay: 100 → 50 → 25 → 12.5… The curve never reaches zero.
      </p>
    </div>
  );
}

/* ---------- 6.1 Seasons ---------- */

function Seasons() {
  const [m, setM] = useState(5); // month index 0 = January
  const a = rad(((m - 5.7) / 12) * 360 + 180); // June solstice on the left, where the N pole tilts towards the Sun
  const ex = 220 + 160 * Math.cos(a), ey = 125 + 70 * Math.sin(a);
  const north = [5, 6, 7].includes(m) ? "summer" : [11, 0, 1].includes(m) ? "winter" : [2, 3, 4].includes(m) ? "spring" : "autumn";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`The Earth in ${MONTHS[m]}. Its axis is tilted at the same angle all year. The northern hemisphere has ${north}.`}>
        <ellipse cx={220} cy={125} rx={160} ry={70} className="v-orbit" />
        <circle cx={220} cy={125} r={22} className="v-sun" />
        <circle cx={ex} cy={ey} r={16} className="v-earth" />
        <line x1={ex - 9} y1={ey + 20} x2={ex + 9} y2={ey - 20} className="wv-ray" />
        <text x={ex + 12} y={ey - 22} className="v-label wv-small">N</text>
        <text x={220} y={240} textAnchor="middle" className="v-label wv-small">axis tilted towards the right all year</text>
      </svg>
      <Slider label={`Month: ${MONTHS[m]}`} min={0} max={11} step={1} value={m} onChange={setM} />
      <p className="v-readout" aria-live="polite">
        The Earth orbits the Sun once in about 365 days, with its axis always tilted the same way. In {MONTHS[m]} the northern hemisphere has <strong>{north}</strong>
        {north === "summer" ? ": it is tilted towards the Sun, so the Sun is higher in the sky and days are longer." : north === "winter" ? ": it is tilted away from the Sun, so the Sun is lower and days are shorter." : "."} The southern hemisphere has the opposite season.
      </p>
    </div>
  );
}

/* ---------- 6.1 Phases of the Moon ---------- */

function MoonPhases() {
  const [d, setD] = useState(7);
  const ang = (d / 29.5) * 2 * Math.PI; // 0 = new moon (between Earth and Sun)
  const lit = (1 - Math.cos(ang)) / 2; // fraction lit as seen from Earth
  const phase = d < 1.5 || d > 28 ? "new moon" : d < 6.5 ? "waxing crescent" : d < 8.5 ? "first quarter" : d < 13.5 ? "waxing gibbous" : d < 16 ? "full moon" : d < 21 ? "waning gibbous" : d < 23 ? "last quarter" : "waning crescent";
  const mx = 150 - 90 * Math.cos(ang), my = 125 - 90 * Math.sin(ang);
  // The Moon as seen from the Earth: a disc with the lit part on the right while waxing.
  const R = 40, cx = 360, cy = 110;
  const k = Math.cos(ang); // terminator ellipse half-width factor
  const waxing = ang < Math.PI;
  const litPath = `M${cx} ${cy - R} A${R} ${R} 0 0 ${waxing ? 1 : 0} ${cx} ${cy + R} A${Math.abs(k) * R} ${R} 0 0 ${(k > 0) === waxing ? 0 : 1} ${cx} ${cy - R} Z`;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Day ${d} of the Moon's 29.5-day cycle: ${phase}, about ${Math.round(lit * 100)}% lit as seen from Earth.`}>
        <text x={10} y={20} className="v-label wv-small">sunlight →</text>
        <circle cx={150} cy={125} r={90} className="v-orbit" />
        <circle cx={150} cy={125} r={18} className="v-earth" />
        <text x={150} y={130} textAnchor="middle" className="v-label wv-small">Earth</text>
        <circle cx={mx} cy={my} r={10} className="v-ball-b" />
        <circle cx={cx} cy={cy} r={R} className="mp-dark" />
        {lit > 0.02 && <path d={litPath} className="mp-lit" />}
        <text x={cx} y={175} textAnchor="middle" className="v-label wv-small">seen from Earth</text>
      </svg>
      <Slider label={`Day of the cycle: ${d}`} min={0} max={29} step={1} value={d} onChange={setD} />
      <p className="v-readout" aria-live="polite">
        <strong>{phase}</strong>. The Moon orbits the Earth in about a month. Half of it is always lit by the Sun; the phase is how much of that lit half we can see from Earth.
      </p>
    </div>
  );
}

/* ---------- 6.2 Life cycle of a star (Extended) ---------- */

const STAGES_LOW = ["Nebula (cloud of gas and dust)", "Protostar", "Stable star (main sequence)", "Red giant", "Planetary nebula + white dwarf"];
const STAGES_HIGH = ["Nebula (cloud of gas and dust)", "Protostar", "Stable star (main sequence)", "Red supergiant", "Supernova", "Neutron star or black hole (and a nebula)"];
const STAGE_NOTES: Record<string, string> = {
  "Nebula (cloud of gas and dust)": "An interstellar cloud of gas and dust, containing hydrogen, begins to collapse under its own gravity.",
  Protostar: "The collapsing cloud gets hotter as it is pulled inwards by gravity.",
  "Stable star (main sequence)": "Hydrogen fuses into helium in the core. The inward pull of gravity is balanced by the outward force due to the high temperature. This lasts billions of years.",
  "Red giant": "When most of the hydrogen in the core has become helium, the star expands and cools to a red giant.",
  "Planetary nebula + white dwarf": "The outer layers drift away as a planetary nebula, leaving a small, hot white dwarf at the centre.",
  "Red supergiant": "A more massive star expands into a huge red supergiant.",
  Supernova: "The red supergiant explodes as a supernova, making a nebula containing hydrogen and new, heavier elements.",
  "Neutron star or black hole (and a nebula)": "A very dense neutron star or a black hole is left at the centre. The nebula may form new stars with orbiting planets.",
};
function StarLife() {
  const [mass, setMass] = useState<"low" | "high">("low");
  const stages = mass === "low" ? STAGES_LOW : STAGES_HIGH;
  const [k, setK] = useState(0);
  const i = Math.min(k, stages.length - 1);
  const s = stages[i];
  const size = [60, 34, 24, mass === "low" ? 52 : 70, 80, 12][i] ?? 24;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 220" role="img" aria-label={`Life cycle of a ${mass === "low" ? "Sun-like" : "much more massive"} star, stage ${i + 1}: ${s}.`}>
        {s.startsWith("Nebula") || s === "Supernova" ? (
          Array.from({ length: 40 }, (_, j) => <circle key={j} cx={220 + 80 * (rand(j, 1) - 0.5) * 2} cy={100 + 60 * (rand(j, 2) - 0.5) * 2} r={3 + 5 * rand(j, 4)} className="v-ball-b" style={{ opacity: 0.6 }} />)
        ) : (
          <circle cx={220} cy={100} r={size} className={s.includes("Red") ? "sl-red" : "v-ball-a"} />
        )}
        {s.startsWith("Planetary") && <circle cx={220} cy={100} r={75} className="v-orbit" />}
        <text x={220} y={205} textAnchor="middle" className="v-label wv-small">{i + 1}. {s}</text>
      </svg>
      <Choice label="Star" options={[["low", "Sun-like star"], ["high", "Much more massive star"]]} value={mass} onChange={(m) => { setMass(m); setK(0); }} />
      <Slider label={`Stage ${i + 1} of ${stages.length}`} min={0} max={stages.length - 1} step={1} value={i} onChange={setK} />
      <p className="v-readout" aria-live="polite">Extended: {STAGE_NOTES[s]}</p>
    </div>
  );
}

/* ---------- 6.2 Redshift and Hubble's law ---------- */

const H0 = 2.2e-18;
function Redshift() {
  const [d, setD] = useState(3); // distance in 10²⁴ m
  const v = H0 * d * 1e24; // m/s
  const z = (2 * v) / 3e8; // the shift is drawn twice its real size so that it can be seen
  const lines = [410, 486, 656];
  const sx = (nm: number) => 20 + ((nm - 380) / 340) * 400;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 200" role="img" aria-label={`A galaxy ${d} × 10^24 m away recedes at ${(v / 1000).toFixed(0)} km/s; its spectral lines are shifted towards the red end.`}>
        <defs>
          <linearGradient id="rs-spec" x1="0" x2="1">
            <stop offset="0" stopColor="#8e24aa" />
            <stop offset="0.25" stopColor="#1e88e5" />
            <stop offset="0.45" stopColor="#43a047" />
            <stop offset="0.65" stopColor="#fdd835" />
            <stop offset="0.8" stopColor="#fb8c00" />
            <stop offset="1" stopColor="#e53935" />
          </linearGradient>
        </defs>
        <text x={20} y={22} className="v-label wv-small">light from the lab (Earth)</text>
        <rect x={20} y={30} width={400} height={36} fill="url(#rs-spec)" />
        {lines.map((nm) => <line key={nm} x1={sx(nm)} y1={30} x2={sx(nm)} y2={66} className="rs-line" />)}
        <text x={20} y={100} className="v-label wv-small">light from the galaxy</text>
        <rect x={20} y={108} width={400} height={36} fill="url(#rs-spec)" />
        {lines.map((nm) => <line key={nm} x1={sx(Math.min(718, nm * (1 + z)))} y1={108} x2={sx(Math.min(718, nm * (1 + z)))} y2={144} className="rs-line" />)}
        <text x={20} y={175} className="v-label wv-small">v = H₀d = 2.2 × 10⁻¹⁸ × {d} × 10²⁴ = {(v / 1000).toFixed(0)} km/s</text>
        <text x={420} y={195} textAnchor="end" className="v-label wv-small">(shift drawn ×2)</text>
      </svg>
      <Slider label={`Distance to the galaxy: ${d} × 10²⁴ m`} min={1} max={10} step={1} value={d} onChange={setD} />
      <p className="v-readout" aria-live="polite">
        The dark lines are shifted towards longer wavelengths (the red end): redshift. Further galaxies are moving away faster, so their light is redshifted more: evidence that the Universe is expanding, which supports the Big Bang Theory. Extended: H₀ = v ÷ d; d ÷ v = 1 ÷ H₀ estimates the age of the Universe.
      </p>
    </div>
  );
}

export const spaceVisuals: Record<string, ComponentType> = {
  "alpha-scattering": AlphaScattering,
  "nuclide-builder": NuclideBuilder,
  penetration: Penetration,
  deflection: Deflection,
  "half-life": HalfLife,
  seasons: Seasons,
  "moon-phases": MoonPhases,
  "star-life": StarLife,
  redshift: Redshift,
};
