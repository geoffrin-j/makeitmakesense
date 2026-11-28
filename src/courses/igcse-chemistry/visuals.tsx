import { useEffect, useId, useRef, useState, type ComponentType, type JSX } from "react";

/**
 * IGCSE Chemistry visuals (Unit 1, States of matter). Class names start with "ic-" and are styled
 * under .subject-chemistry in styles.css; shared ones (v-axis, v-label…) are the Chemistry diagram styles.
 * Every animation stops when the reader prefers reduced motion.
 */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

/** Calls `step(dt)` every frame (dt in seconds) and re-renders, unless motion is reduced. */
function useFrames(step: (dt: number) => void, deps: unknown[] = []) {
  const reduce = useReducedMotion();
  const [, force] = useState(0);
  const ref = useRef(step);
  ref.current = step;
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ref.current(dt);
      force((n) => (n + 1) % 1e6);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, ...deps]);
  return reduce;
}

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="sf-samples" role="group" aria-label={label}>
      {options.map(([k, text]) => (
        <button key={k} type="button" className={`sf-sample ${k === value ? "is-on" : ""}`} aria-pressed={k === value} onClick={() => onChange(k)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/** A small seeded random generator, so starting positions are the same every visit. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ---------- Particles in a solid, a liquid and a gas ---------- */

type State = "solid" | "liquid" | "gas";
const PS = { x: 20, y: 20, w: 400, h: 240, r: 10 };

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  ph: number;
}

function lattice(): [number, number][] {
  const out: [number, number][] = [];
  const d = 2 * PS.r;
  for (let row = 0; row < 4; row++) for (let c = 0; c < 9; c++) out.push([PS.x + PS.w / 2 - 4 * d + c * d, PS.y + PS.h - PS.r - row * d]);
  return out;
}

function ParticleStates() {
  const [state, setState] = useState<State>("solid");
  const ps = useRef<P[]>([]);
  if (ps.current.length === 0) {
    const r = rng(7);
    ps.current = lattice().map(([x, y]) => ({ x, y, vx: r() - 0.5, vy: r() - 0.5, hx: x, hy: y, ph: r() * 6.28 }));
  }
  const time = useRef(0);
  const reduce = useFrames((dt) => {
    time.current += dt;
    const list = ps.current;
    const d = 2 * PS.r;
    if (state === "solid") {
      // Vibrate about fixed positions.
      for (const p of list) {
        p.x += (p.hx + Math.sin(time.current * 23 + p.ph) * 2.2 - p.x) * 0.5;
        p.y += (p.hy + Math.cos(time.current * 19 + p.ph * 1.7) * 2.2 - p.y) * 0.5;
      }
      return;
    }
    const speed = state === "gas" ? 170 : 38;
    for (const p of list) {
      // Random kicks keep the particles moving; gas particles keep a steady speed.
      p.vx += (Math.random() - 0.5) * (state === "gas" ? 0 : 160) * dt;
      p.vy += (Math.random() - 0.5) * (state === "gas" ? 0 : 160) * dt + (state === "liquid" ? 120 * dt : 0);
      const v = Math.hypot(p.vx, p.vy) || 1;
      const target = state === "gas" ? speed : Math.min(v, speed);
      p.vx = (p.vx / v) * target;
      p.vy = (p.vy / v) * target;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.x < PS.x + PS.r) { p.x = PS.x + PS.r; p.vx = Math.abs(p.vx); }
      if (p.x > PS.x + PS.w - PS.r) { p.x = PS.x + PS.w - PS.r; p.vx = -Math.abs(p.vx); }
      if (p.y < PS.y + PS.r) { p.y = PS.y + PS.r; p.vy = Math.abs(p.vy); }
      if (p.y > PS.y + PS.h - PS.r) { p.y = PS.y + PS.h - PS.r; p.vy = -Math.abs(p.vy); }
    }
    if (state === "liquid") {
      // Particles push apart when they overlap, so they stay touching but can slide past each other.
      for (let i = 0; i < list.length; i++)
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dd = Math.hypot(dx, dy);
          if (dd > 0 && dd < d) {
            const push = (d - dd) / 2;
            a.x -= (dx / dd) * push; a.y -= (dy / dd) * push;
            b.x += (dx / dd) * push; b.y += (dy / dd) * push;
          }
        }
    }
  }, [state]);

  const choose = (s: State) => {
    setState(s);
    if (s === "solid") for (const p of ps.current) { p.x = p.hx; p.y = p.hy; }
    if (reduce) {
      // A still picture of each state.
      const r = rng(s === "gas" ? 11 : 5);
      ps.current.forEach((p, i) => {
        if (s === "solid") { p.x = p.hx; p.y = p.hy; }
        else if (s === "gas") { p.x = PS.x + 20 + ((i * 97) % 360) + r() * 8; p.y = PS.y + 20 + ((i * 53) % 200) + r() * 8; }
        else { p.x = p.hx + (r() - 0.5) * 9 + ((Math.floor(i / 9) % 2) * 6); p.y = p.hy + (r() - 0.5) * 5; }
      });
    }
  };

  const text: Record<State, string> = {
    solid: "Solid: particles touching, in a regular arrangement, vibrating about fixed positions. Fixed shape and volume.",
    liquid: "Liquid: particles touching, in an irregular arrangement, moving around and sliding past each other. Fixed volume; takes the shape of its container.",
    gas: "Gas: particles far apart, in a random arrangement, moving quickly in all directions. No fixed shape or volume; fills its container.",
  };
  const shown = state === "gas" ? ps.current.slice(0, 14) : ps.current;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 280" role="img" aria-label={text[state]}>
        <rect x={PS.x} y={PS.y} width={PS.w} height={PS.h} className="ic-box" />
        {shown.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={PS.r - 0.5} className="ic-p" />
        ))}
      </svg>
      <Choice label="State" options={[["solid", "Solid"], ["liquid", "Liquid"], ["gas", "Gas"]]} value={state} onChange={choose} />
      <p className="v-readout" aria-live="polite">{text[state]}</p>
    </div>
  );
}

/* ---------- Heating curve: ice to steam, heated at a steady rate ---------- */

// Time (min) at the ends of each stretch, and the temperature there. Heated steadily from −20 °C.
const HC: { t: number; T: number; label: string; particles: string }[] = [
  { t: 0, T: -20, label: "", particles: "" },
  { t: 2, T: 0, label: "Solid (ice) warming up", particles: "Particles vibrate faster about fixed positions." },
  { t: 7, T: 0, label: "Melting at 0 °C: solid and liquid together", particles: "Energy is used to overcome the forces of attraction holding the particles in fixed positions, so the temperature stays the same." },
  { t: 12, T: 100, label: "Liquid (water) warming up", particles: "Particles move around faster: their kinetic energy increases." },
  { t: 26, T: 100, label: "Boiling at 100 °C: liquid and gas together", particles: "Energy is used to overcome the remaining forces of attraction, so particles escape as a gas; the temperature stays the same." },
  { t: 30, T: 130, label: "Gas (steam) warming up", particles: "Particles move faster, far apart." },
];
const tempAt = (t: number) => {
  for (let i = 1; i < HC.length; i++) {
    const a = HC[i - 1], b = HC[i];
    if (t <= b.t) return { T: a.T + ((b.T - a.T) * (t - a.t)) / (b.t - a.t), seg: b };
  }
  return { T: HC[HC.length - 1].T, seg: HC[HC.length - 1] };
};

function HeatingCurve() {
  const id = useId();
  const [t, setT] = useState(4);
  const sx = (v: number) => 70 + (v / 30) * 340;
  const sy = (T: number) => 250 - ((T + 30) / 170) * 220;
  const { T, seg } = tempAt(t);
  const done = HC.filter((p) => p.t <= t).map((p) => `${sx(p.t)},${sy(p.T)}`).concat(`${sx(t)},${sy(T)}`);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 290" role="img" aria-label={`Heating curve for water. After ${t} minutes the temperature is ${T.toFixed(0)} °C. ${seg.label}.`}>
        <line x1={sx(0)} y1={sy(-30)} x2={sx(30) + 6} y2={sy(-30)} className="v-axis" />
        <line x1={sx(0)} y1={sy(-30)} x2={sx(0)} y2={sy(140)} className="v-axis" />
        {[-20, 0, 100].map((v) => (
          <g key={v}>
            <line x1={sx(0)} y1={sy(v)} x2={sx(30)} y2={sy(v)} className="v-guide" />
            <text x={sx(0) - 8} y={sy(v) + 6} textAnchor="end" className="v-label v-small">{v < 0 ? `−${-v}` : v}</text>
          </g>
        ))}
        <polyline points={HC.map((p) => `${sx(p.t)},${sy(p.T)}`).join(" ")} className="ic-ghost" />
        <polyline points={done.join(" ")} className="v-curve" />
        <circle cx={sx(t)} cy={sy(T)} r={7} className="ic-marker" />
        <text x={sx(30)} y={282} textAnchor="end" className="v-label v-small">time (min) →</text>
        <text x={sx(0) + 8} y={sy(140) + 4} className="v-label v-small">temperature (°C)</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Heating time: {t} min</label>
        <input id={id} type="range" min={0} max={30} step={0.5} value={t} onChange={(e) => setT(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{T.toFixed(0)} °C. {seg.label || "Start: ice at −20 °C"}.</strong> {seg.particles}
      </p>
    </div>
  );
}

/* ---------- Gas in a syringe: temperature and pressure ---------- */

const GN = 16;
function GasSyringe() {
  const id = useId();
  const [temp, setTemp] = useState(20);
  const [press, setPress] = useState<"1" | "2">("1");
  // Volume at 20 °C and normal pressure: 60 cm³. V ∝ (T in kelvin) ÷ pressure.
  const V = (60 * (temp + 273)) / 293 / Number(press);
  const left = 40, top = 60, height = 90, cmPx = 4;
  const right = left + V * cmPx;
  const ps = useRef<P[]>([]);
  if (ps.current.length === 0) {
    const r = rng(3);
    ps.current = Array.from({ length: GN }, () => {
      const a = r() * 6.28;
      return { x: left + 10 + r() * 200, y: top + 10 + r() * (height - 20), vx: Math.cos(a), vy: Math.sin(a), hx: 0, hy: 0, ph: 0 };
    });
  }
  const speed = 70 * Math.sqrt((temp + 273) / 293);
  useFrames((dt) => {
    for (const p of ps.current) {
      p.x += p.vx * speed * dt;
      p.y += p.vy * speed * dt;
      if (p.x < left + 6) { p.x = left + 6; p.vx = Math.abs(p.vx); }
      if (p.x > right - 6) { p.x = right - 6; p.vx = -Math.abs(p.vx); }
      if (p.y < top + 6) { p.y = top + 6; p.vy = Math.abs(p.vy); }
      if (p.y > top + height - 6) { p.y = top + height - 6; p.vy = -Math.abs(p.vy); }
    }
  }, [right]);
  for (const p of ps.current) if (p.x > right - 6) p.x = right - 6;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 210" role="img" aria-label={`Gas in a syringe at ${temp} °C and ${press === "1" ? "normal" : "double"} pressure. Volume ${V.toFixed(0)} cubic centimetres.`}>
        <path d={`M${left + 360} ${top} H${left} V${top + height} H${left + 360}`} className="ic-box" fill="none" />
        <rect x={right} y={top + 2} width={8} height={height - 4} className="ic-plunger" />
        <line x1={right + 8} y1={top + height / 2} x2={430} y2={top + height / 2} className="ic-rod" />
        {ps.current.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} className="ic-p" />
        ))}
        {[0, 20, 40, 60, 80].map((v) => (
          <g key={v}>
            <line x1={left + v * cmPx} y1={top + height} x2={left + v * cmPx} y2={top + height + 10} className="v-axis" />
            <text x={left + v * cmPx} y={top + height + 32} textAnchor="middle" className="v-label v-small">{v}</text>
          </g>
        ))}
        <text x={432} y={top + height + 32} textAnchor="end" className="v-label v-small">cm³</text>
        {press === "2" && (
          <text x={430} y={top - 14} textAnchor="end" className="v-label v-small">← pushed in harder</text>
        )}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Temperature: {temp} °C</label>
        <input id={id} type="range" min={0} max={100} step={10} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
      </div>
      <Choice label="Pressure" options={[["1", "Normal pressure"], ["2", "Double the pressure"]]} value={press} onChange={setPress} />
      <p className="v-readout" aria-live="polite">
        Volume: <strong>{V.toFixed(0)} cm³</strong>.{" "}
        {press === "2"
          ? "Pushing harder forces the particles closer together, so the gas takes up less space."
          : temp > 20
            ? "Hotter particles move faster and hit the walls harder and more often, so at the same pressure the gas expands."
            : temp < 20
              ? "Cooler particles move more slowly and hit the walls less often and less hard, so the gas contracts."
              : "Particles moving in all directions keep hitting the walls and the plunger."}
      </p>
    </div>
  );
}

/* ---------- Diffusion: particles spreading out ---------- */

const DW = { x: 20, y: 20, w: 400, h: 200 };
function DiffusionSpread() {
  const id = useId();
  const [temp, setTemp] = useState(20);
  const [medium, setMedium] = useState<"gas" | "liquid">("gas");
  const [run, setRun] = useState(0);
  const ps = useRef<{ x: number; y: number; dye: boolean }[]>([]);
  const elapsed = useRef(0);
  useEffect(() => {
    const r = rng(17 + run);
    ps.current = Array.from({ length: 80 }, (_, i) => ({
      dye: i < 24,
      x: i < 24 ? DW.x + 8 + r() * 60 : DW.x + 8 + r() * (DW.w - 16),
      y: DW.y + 8 + r() * (DW.h - 16),
    }));
    elapsed.current = 0;
  }, [run]);
  // Each particle takes random steps; bigger steps when hotter and in a gas.
  const stepSize = (medium === "gas" ? 220 : 40) * Math.sqrt((temp + 273) / 293);
  const reduce = useFrames((dt) => {
    elapsed.current += dt;
    for (const p of ps.current) {
      const a = Math.random() * 6.28;
      p.x = Math.min(DW.x + DW.w - 6, Math.max(DW.x + 6, p.x + Math.cos(a) * stepSize * dt));
      p.y = Math.min(DW.y + DW.h - 6, Math.max(DW.y + 6, p.y + Math.sin(a) * stepSize * dt));
    }
  }, [stepSize]);
  const dye = ps.current.filter((p) => p.dye);
  const meanX = dye.length ? dye.reduce((s, p) => s + p.x, 0) / dye.length : 0;
  const spread = Math.round(Math.min(100, ((meanX - DW.x - 38) / (DW.w / 2 - 38)) * 100));
  return (
    <div className="visual">
      <svg viewBox="0 0 440 240" role="img" aria-label={`Coloured particles spreading out from the left of a container of ${medium === "gas" ? "air" : "water"} at ${temp} °C. About ${Math.max(0, spread)}% spread out.`}>
        <rect x={DW.x} y={DW.y} width={DW.w} height={DW.h} className="ic-box" />
        {ps.current.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.dye ? 5 : 4} className={p.dye ? "ic-q" : "ic-p ic-faint"} />
        ))}
      </svg>
      <Choice label="Through" options={[["gas", "Through air"], ["liquid", "Through water"]]} value={medium} onChange={(m) => (setMedium(m), setRun((n) => n + 1))} />
      <div className="v-control">
        <label htmlFor={id}>Temperature: {temp} °C</label>
        <input id={id} type="range" min={0} max={80} step={10} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
      </div>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setRun((n) => n + 1)}>
          Start again
        </button>
      </div>
      <p className="v-readout" aria-live="polite">
        {reduce
          ? "With motion turned off: the coloured particles start on the left and, by random movement, end up spread evenly through the whole container."
          : `Spread out: about ${Math.max(0, spread)}%. Particles move randomly in all directions; more of them move from where there are many to where there are few, so the colour spreads. ${medium === "gas" ? "Gas particles move fast with big gaps, so diffusion in a gas is quick." : "In a liquid the particles are touching and keep bumping into each other, so diffusion is much slower."}`}
      </p>
    </div>
  );
}

/* ---------- Diffusion tube: which gas travels faster? ---------- */

type Pair = "hcl" | "hbr" | "methylamine";
const PAIRS: Record<Pair, { base: string; baseMr: number; acid: string; acidMr: number; product: string }> = {
  hcl: { base: "ammonia, NH₃", baseMr: 17, acid: "hydrogen chloride, HCl", acidMr: 36.5, product: "ammonium chloride" },
  hbr: { base: "ammonia, NH₃", baseMr: 17, acid: "hydrogen bromide, HBr", acidMr: 81, product: "ammonium bromide" },
  methylamine: { base: "methylamine, CH₃NH₂", baseMr: 31, acid: "hydrogen chloride, HCl", acidMr: 36.5, product: "methylammonium chloride" },
};
function DiffusionTube() {
  const [pair, setPair] = useState<Pair>("hcl");
  const [t, setT] = useState(0);
  const g = PAIRS[pair];
  // Average speed goes down as Mr goes up (for the drawing: proportional to 1/√Mr).
  const vb = 1 / Math.sqrt(g.baseMr), va = 1 / Math.sqrt(g.acidMr);
  const meet = vb / (vb + va);
  const reduce = useFrames((dt) => setT((x) => Math.min(1, x + dt / 6)), [pair]);
  const progress = reduce ? 1 : t;
  const L = 360, x0 = 40, y0 = 70;
  // Both fronts start together and meet when progress reaches 0.85; each covers its share of the tube.
  const k = Math.min(1, progress / 0.85);
  const fb = k * meet;
  const fa = k * (1 - meet);
  const met = k >= 1;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 150" role="img" aria-label={`A long glass tube with cotton wool soaked in ${g.base} at the left end and ${g.acid} at the right end. The gases meet ${Math.round(meet * 100)}% of the way along from the left, where a white ring of ${g.product} forms.`}>
        <rect x={x0} y={y0 - 14} width={L} height={28} rx={6} className="ic-box" />
        <rect x={x0} y={y0 - 12} width={L * fb} height={24} className="ic-front-b" />
        <rect x={x0 + L * (1 - fa)} y={y0 - 12} width={L * fa} height={24} className="ic-front-a" />
        <rect x={x0 - 18} y={y0 - 16} width={20} height={32} rx={4} className="ic-cotton" />
        <rect x={x0 + L - 2} y={y0 - 16} width={20} height={32} rx={4} className="ic-cotton" />
        {met && <rect x={x0 + L * meet - 5} y={y0 - 14} width={10} height={28} className="ic-ring" />}
        <text x={x0} y={y0 + 44} className="v-label v-small">← {g.base.split(",")[0]} (Mr {g.baseMr})</text>
        <text x={x0 + L} y={y0 + 70} textAnchor="end" className="v-label v-small">{g.acid.split(",")[0]} (Mr {g.acidMr}) →</text>
        {met && (
          <text x={x0 + L * meet} y={y0 - 24} textAnchor="middle" className="v-label v-small">white ring</text>
        )}
      </svg>
      <Choice label="Gases" options={[["hcl", "NH₃ and HCl"], ["hbr", "NH₃ and HBr"], ["methylamine", "CH₃NH₂ and HCl"]]} value={pair} onChange={(p) => (setPair(p), setT(0))} />
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setT(0)}>
          Run again
        </button>
      </div>
      <p className="v-readout" aria-live="polite">
        {met
          ? `The white ring of ${g.product} forms nearer the ${g.acid.split(",")[0]} end. The gas with the lower Mr (${g.baseMr < g.acidMr ? g.base.split(",")[0] : g.acid.split(",")[0]}) has travelled further, so it diffuses faster.`
          : "Both gases diffuse along the tube towards each other…"}
      </p>
    </div>
  );
}

/* ---------- Unit 2: build an atom ---------- */

const ELEMENTS = ["", "H Hydrogen", "He Helium", "Li Lithium", "Be Beryllium", "B Boron", "C Carbon", "N Nitrogen", "O Oxygen", "F Fluorine", "Ne Neon", "Na Sodium", "Mg Magnesium", "Al Aluminium", "Si Silicon", "P Phosphorus", "S Sulfur", "Cl Chlorine", "Ar Argon", "K Potassium", "Ca Calcium"];
const configOf = (e: number) => {
  const out: number[] = [];
  for (const cap of [2, 8, 8, 2]) {
    if (e <= 0) break;
    out.push(Math.min(cap, e));
    e -= cap;
  }
  return out;
};

function Count({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="ic-count">
      <span>{label}</span>
      <button type="button" className="btn-text" aria-label={`Fewer ${label}`} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>−</button>
      <strong aria-live="polite">{value}</strong>
      <button type="button" className="btn-text" aria-label={`More ${label}`} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>+</button>
    </div>
  );
}

function shellDots(config: number[], cx: number, cy: number, r0: number, gap: number) {
  const dots: [number, number][] = [];
  config.forEach((n, k) => {
    const r = r0 + gap * k;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      dots.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  });
  return dots;
}

function AtomBuilder() {
  const [p, setP] = useState(11);
  const [n, setN] = useState(12);
  const [e, setE] = useState(11);
  const [sym, name] = ELEMENTS[p].split(" ");
  const charge = p - e;
  const config = configOf(e);
  const chargeText = charge === 0 ? "neutral atom" : `ion, charge ${charge > 0 ? "+" : "−"}${Math.abs(charge) === 1 ? "" : Math.abs(charge)}`;
  const shells = configOf(Math.max(e, 1)).length;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 240" role="img" aria-label={`${name}: ${p} protons, ${n} neutrons, ${e} electrons. Mass number ${p + n}. Configuration ${config.join(",") || "none"}. ${chargeText}.`}>
        {Array.from({ length: shells }, (_, k) => <circle key={k} cx={120} cy={120} r={40 + 22 * k} className="ic-shell" />)}
        <circle cx={120} cy={120} r={24} className="ic-nucleus" />
        <text x={120} y={116} textAnchor="middle" className="v-label v-small">{p}p</text>
        <text x={120} y={134} textAnchor="middle" className="v-label v-small">{n}n</text>
        {shellDots(config, 120, 120, 40, 22).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} className="ic-electron" />)}
        <text x={260} y={70} className="v-title">{`${p + n}`}</text>
        <text x={260} y={128} className="v-title">{`${p}`}</text>
        <text x={292} y={110} className="ic-symbol">{sym}{charge !== 0 ? (charge > 0 ? (charge === 1 ? "+" : `${charge}+`) : charge === -1 ? "−" : `${-charge}−`) : ""}</text>
        <text x={260} y={170} className="v-label">{name}</text>
        <text x={260} y={200} className="v-label v-small">{config.join(",") || "no electrons"}</text>
      </svg>
      <div className="ic-counts">
        <Count label="Protons" value={p} min={1} max={20} onChange={setP} />
        <Count label="Neutrons" value={n} min={0} max={24} onChange={setN} />
        <Count label="Electrons" value={e} min={0} max={22} onChange={setE} />
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{name}</strong> (proton number {p}, mass number {p + n}): a {chargeText}. Electronic configuration {config.join(",") || "–"}.
        {e === p && p <= 20 && ` Period ${config.length}${p === 2 || p === 10 || p === 18 ? ", Group VIII (full outer shell)" : `, Group ${["I", "II", "III", "IV", "V", "VI", "VII"][config[config.length - 1] - 1] ?? ""}`}.`}
        {" "}Change the neutrons to make an isotope: the element stays the same.
      </p>
    </div>
  );
}

/* ---------- Unit 2: ionic bonding by electron transfer ---------- */

type IonPair = "NaCl" | "MgO" | "LiF" | "CaCl2";
const PAIRS2: Record<IonPair, { m: string; nm: string; mOut: number; nmOut: number; count: number; mIon: string; nmIon: string; formula: string }> = {
  NaCl: { m: "Na", nm: "Cl", mOut: 1, nmOut: 7, count: 1, mIon: "+", nmIon: "−", formula: "NaCl" },
  MgO: { m: "Mg", nm: "O", mOut: 2, nmOut: 6, count: 1, mIon: "2+", nmIon: "2−", formula: "MgO" },
  LiF: { m: "Li", nm: "F", mOut: 1, nmOut: 7, count: 1, mIon: "+", nmIon: "−", formula: "LiF" },
  CaCl2: { m: "Ca", nm: "Cl", mOut: 2, nmOut: 7, count: 2, mIon: "2+", nmIon: "−", formula: "CaCl₂" },
};
function ringMarks(cx: number, cy: number, r: number, marks: string[]) {
  const slots: number[] = [];
  for (let k = 0; k < 4; k++) slots.push(-90 + 90 * k - 12, -90 + 90 * k + 12);
  const order = [0, 2, 4, 6, 1, 3, 5, 7];
  return marks.map((mk, i) => {
    const a = ((slots[order[i % 8]] ?? 0) * Math.PI) / 180;
    return <text key={i} x={cx + r * Math.cos(a)} y={cy + r * Math.sin(a) + 5} textAnchor="middle" className="ic-mark">{mk}</text>;
  });
}
function IonicTransfer() {
  const [pair, setPair] = useState<IonPair>("NaCl");
  const [done, setDone] = useState(false);
  const g = PAIRS2[pair];
  const nmXs = g.count === 2 ? [250, 370] : [300];
  const r = 30;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 180" role="img" aria-label={done ? `After transfer: ${g.m}${g.mIon} with a full outer shell and ${g.count} ${g.nm}${g.nmIon} ion${g.count > 1 ? "s" : ""}, each with a full outer shell.` : `Before: a ${g.m} atom with ${g.mOut} outer electron${g.mOut > 1 ? "s" : ""} and ${g.count} ${g.nm} atom${g.count > 1 ? "s" : ""} with ${g.nmOut} outer electrons.`}>
        {/* Metal: outer shell before; full (previous) shell after. */}
        <circle cx={100} cy={90} r={r} className="ic-shell" />
        <text x={100} y={96} textAnchor="middle" className="ic-symbol-sm">{g.m}</text>
        {done ? ringMarks(100, 90, r, Array(8).fill("•")) : ringMarks(100, 90, r, Array(g.mOut).fill("•"))}
        {done && <><text x={56} y={52} className="ic-bracket">[</text><text x={136} y={52} className="ic-bracket">]</text><text x={150} y={56} className="v-label">{g.mIon}</text></>}
        {nmXs.map((x, k) => {
          const gained = done ? (g.count === 2 ? 1 : g.mOut) : 0;
          return (
            <g key={k}>
              <circle cx={x} cy={90} r={r} className="ic-shell" />
              <text x={x} y={96} textAnchor="middle" className="ic-symbol-sm">{g.nm}</text>
              {ringMarks(x, 90, r, [...Array(g.nmOut).fill("×"), ...Array(gained).fill("•")])}
              {done && <><text x={x - 44} y={52} className="ic-bracket">[</text><text x={x + 36} y={52} className="ic-bracket">]</text><text x={x + 50} y={56} className="v-label">{g.nmIon}</text></>}
            </g>
          );
        })}
        {!done && nmXs.map((x, k) => <path key={k} d={`M130 ${80 - k * 6} Q${(130 + x - 30) / 2} ${40 - k * 10} ${x - 32} ${80 - k * 6}`} className="ic-ghost" />)}
      </svg>
      <div className="sf-samples" role="group" aria-label="Compound">
        {(Object.keys(PAIRS2) as IonPair[]).map((k) => (
          <button key={k} type="button" className={`sf-sample ${k === pair ? "is-on" : ""}`} aria-pressed={k === pair} onClick={() => (setPair(k), setDone(false))}>{PAIRS2[k].formula}</button>
        ))}
      </div>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setDone(!done)}>{done ? "Show the atoms" : "Transfer the electrons"}</button>
      </div>
      <p className="v-readout" aria-live="polite">
        {done
          ? `${g.m} has lost ${g.mOut} electron${g.mOut > 1 ? "s" : ""} to become ${g.m}${g.mIon}; ${g.count > 1 ? `each of the two ${g.nm} atoms gained one` : `${g.nm} gained ${g.mOut}`} to become ${g.nm}${g.nmIon}. All now have full outer shells. The oppositely charged ions attract: ionic bonding in ${g.formula}.`
          : `${g.m} has ${g.mOut} outer electron${g.mOut > 1 ? "s" : ""} (dots); ${g.nm} has ${g.nmOut} (crosses). Only outer shells are drawn.`}
      </p>
    </div>
  );
}

/* ---------- Unit 2: covalent molecules ---------- */

type Mol = { name: string; ext?: boolean; atoms: [string, number, number, number][]; bonds: [number, number, number][] };
const MOLS: Record<string, Mol> = {
  H2: { name: "H₂", atoms: [["H", 180, 90, 1], ["H", 240, 90, 1]], bonds: [[0, 1, 1]] },
  Cl2: { name: "Cl₂", atoms: [["Cl", 180, 90, 7], ["Cl", 240, 90, 7]], bonds: [[0, 1, 1]] },
  HCl: { name: "HCl", atoms: [["Cl", 180, 90, 7], ["H", 240, 90, 1]], bonds: [[0, 1, 1]] },
  H2O: { name: "H₂O", atoms: [["O", 210, 90, 6], ["H", 150, 90, 1], ["H", 270, 90, 1]], bonds: [[0, 1, 1], [0, 2, 1]] },
  NH3: { name: "NH₃", atoms: [["N", 210, 80, 5], ["H", 150, 80, 1], ["H", 270, 80, 1], ["H", 210, 140, 1]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
  CH4: { name: "CH₄", atoms: [["C", 210, 90, 4], ["H", 150, 90, 1], ["H", 270, 90, 1], ["H", 210, 30, 1], ["H", 210, 150, 1]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
  O2: { name: "O₂", ext: true, atoms: [["O", 180, 90, 6], ["O", 240, 90, 6]], bonds: [[0, 1, 2]] },
  N2: { name: "N₂", ext: true, atoms: [["N", 180, 90, 5], ["N", 240, 90, 5]], bonds: [[0, 1, 3]] },
  CO2: { name: "CO₂", ext: true, atoms: [["C", 210, 90, 4], ["O", 150, 90, 6], ["O", 270, 90, 6]], bonds: [[0, 1, 2], [0, 2, 2]] },
};
function MoleculeSvg({ mol }: { mol: Mol }) {
  const R = 38;
  const used: number[][] = mol.atoms.map(() => []);
  const shared = mol.atoms.map(() => 0);
  const marks: JSX.Element[] = [];
  mol.bonds.forEach(([i, j, order], b) => {
    const [, x1, y1] = mol.atoms[i], [, x2, y2] = mol.atoms[j];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), px = -dy / L, py = dx / L;
    for (let k = 0; k < 2 * order; k++) {
      const t = (k - (2 * order - 1) / 2) * 10;
      marks.push(<text key={`b${b}${k}`} x={mx + px * t} y={my + py * t + 5} textAnchor="middle" className="ic-mark">{k % 2 ? "•" : "×"}</text>);
    }
    used[i].push((Math.atan2(dy, dx) * 180) / Math.PI);
    used[j].push((Math.atan2(-dy, -dx) * 180) / Math.PI);
    shared[i] += order;
    shared[j] += order;
  });
  mol.atoms.forEach(([, x, y, outer], i) => {
    const lone = outer - shared[i];
    const dist = (a: number) => Math.min(...used[i].map((u) => Math.abs(((a - u + 540) % 360) - 180)), 999);
    const cands = [-90, 0, 90, 180, -45, 45, 135, -135].sort((a, b2) => dist(b2) - dist(a));
    const pairs = [...Array(Math.floor(lone / 2)).fill(2), ...(lone % 2 ? [1] : [])];
    pairs.forEach((cnt, k) => {
      (cnt === 2 ? [-12, 12] : [0]).forEach((sft, m) => {
        const a = ((cands[k] + sft) * Math.PI) / 180;
        marks.push(<text key={`l${i}${k}${m}`} x={x + R * Math.cos(a)} y={y + R * Math.sin(a) + 5} textAnchor="middle" className="ic-mark">{i === 0 ? "×" : "•"}</text>);
      });
    });
  });
  return (
    <>
      {mol.atoms.map(([sym, x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={R} className="ic-shell" />
          <text x={x} y={y + 6} textAnchor="middle" className="ic-symbol-sm">{sym}</text>
        </g>
      ))}
      {marks}
    </>
  );
}
function DotCrossMolecules() {
  const [k, setK] = useState("H2O");
  const mol = MOLS[k];
  const shared = mol.bonds.reduce((a, [, , o]) => a + o, 0);
  const lone = mol.atoms.reduce((a, [, , , outer]) => a + outer, 0) - 2 * shared;
  return (
    <div className="visual">
      <svg viewBox="0 0 420 190" role="img" aria-label={`Dot-and-cross diagram of ${mol.name}: ${shared} shared pair${shared > 1 ? "s" : ""} and ${lone / 2} lone pair${lone / 2 === 1 ? "" : "s"}.`}>
        <MoleculeSvg mol={mol} />
      </svg>
      <div className="sf-samples" role="group" aria-label="Molecule">
        {Object.entries(MOLS).map(([key, m]) => (
          <button key={key} type="button" className={`sf-sample ${key === k ? "is-on" : ""}`} aria-pressed={key === k} onClick={() => setK(key)}>{m.name}{m.ext ? "*" : ""}</button>
        ))}
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{mol.name}</strong>: {shared} shared pair{shared > 1 ? "s" : ""} ({mol.bonds.map(([, , o]) => (o === 1 ? "single" : o === 2 ? "double" : "triple")).join(", ")} bond{mol.bonds.length > 1 ? "s" : ""}) and {lone / 2} lone pair{lone / 2 === 1 ? "" : "s"}. Every H has 2 outer electrons; every other atom has 8.{mol.ext ? " (* Extended)" : ""}
      </p>
    </div>
  );
}

/* ---------- Unit 2: giant structures ---------- */

type Giant = "nacl" | "diamond" | "graphite" | "metal";
function GiantStructures() {
  const [g, setG] = useState<Giant>("nacl");
  const text: Record<Giant, string> = {
    nacl: "Sodium chloride: a giant ionic lattice. A regular arrangement of alternating Na⁺ and Cl⁻ ions, held by strong electrostatic attractions in all directions.",
    diamond: "Diamond: each carbon atom is covalently bonded to four others in a rigid 3D network (drawn here flattened). Very hard, very high melting point, no free electrons.",
    graphite: "Graphite: each carbon atom bonded to three others in flat hexagonal layers. Weak forces between layers let them slide; one delocalised electron per carbon conducts electricity.",
    metal: "Metal: positive ions in a giant metallic lattice, surrounded by a sea of delocalised electrons that move freely and hold the ions together.",
  };
  const items: JSX.Element[] = [];
  if (g === "nacl") {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const na = (r + c) % 2 === 0, x = 70 + c * 56, y = 30 + r * 46;
      if (c < 5) items.push(<line key={`h${r}${c}`} x1={x} y1={y} x2={x + 56} y2={y} className="ic-bond" />);
      if (r < 3) items.push(<line key={`v${r}${c}`} x1={x} y1={y} x2={x} y2={y + 46} className="ic-bond" />);
      items.push(<g key={`a${r}${c}`}><circle cx={x} cy={y} r={na ? 12 : 18} className={na ? "ic-q" : "ic-p"} /><text x={x} y={y + 5} textAnchor="middle" className="ic-mark">{na ? "+" : "−"}</text></g>);
    }
  } else if (g === "diamond") {
    const pts: [number, number][] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) pts.push([70 + c * 56 + (r % 2) * 28, 30 + r * 46]);
    pts.forEach(([x, y], i) => pts.forEach(([x2, y2], j) => { if (j > i && Math.hypot(x2 - x, y2 - y) < 60) items.push(<line key={`b${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} className="ic-bond" />); }));
    pts.forEach(([x, y], i) => items.push(<circle key={`c${i}`} cx={x} cy={y} r={9} className="ic-p" />));
  } else if (g === "graphite") {
    [40, 120].forEach((y0, layer) => {
      const hex: [number, number][] = [];
      for (let c = 0; c < 8; c++) hex.push([60 + c * 42, y0 + (c % 2) * 18]);
      hex.forEach(([x, y], i) => { if (i < hex.length - 1) items.push(<line key={`g${layer}${i}`} x1={x} y1={y} x2={hex[i + 1][0]} y2={hex[i + 1][1]} className="ic-bond" />); });
      hex.forEach(([x, y], i) => { items.push(<line key={`d${layer}${i}`} x1={x} y1={y} x2={x} y2={y + 30} className="ic-bond" />); items.push(<circle key={`a${layer}${i}`} cx={x} cy={y} r={8} className="ic-p" />); items.push(<circle key={`e${layer}${i}`} cx={x + 14} cy={y - 10} r={3} className="ic-electron" />); });
    });
    items.push(<line key="w" x1={40} y1={95} x2={400} y2={95} className="ic-ghost" />);
    items.push(<text key="wt" x={400} y={90} textAnchor="end" className="v-label v-small">weak forces between layers</text>);
  } else {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = 70 + c * 56, y = 30 + r * 46;
      items.push(<g key={`m${r}${c}`}><circle cx={x} cy={y} r={16} className="ic-p" /><text x={x} y={y + 5} textAnchor="middle" className="ic-mark">+</text></g>);
      items.push(<circle key={`e${r}${c}`} cx={x + 28} cy={y + 23} r={3.5} className="ic-electron" />);
    }
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 420 190" role="img" aria-label={text[g]}>{items}</svg>
      <Choice label="Structure" options={[["nacl", "Sodium chloride"], ["diamond", "Diamond"], ["graphite", "Graphite"], ["metal", "Metal"]]} value={g} onChange={setG} />
      <p className="v-readout" aria-live="polite">{text[g]}</p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "particle-states": ParticleStates,
  "heating-curve-water": HeatingCurve,
  "gas-syringe": GasSyringe,
  "diffusion-spread": DiffusionSpread,
  "diffusion-tube": DiffusionTube,
  "atom-builder": AtomBuilder,
  "ionic-transfer": IonicTransfer,
  "dot-cross-molecules": DotCrossMolecules,
  "giant-structures": GiantStructures,
};
