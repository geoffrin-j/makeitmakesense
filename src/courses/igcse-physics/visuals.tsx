import { useEffect, useId, useRef, useState, type ComponentType } from "react";
import { visuals as physics11 } from "../physics-11/visuals";
import { visuals as igcseChemistry } from "../igcse-chemistry/visuals";
import { wavesVisuals } from "./visuals-waves";
import { electricVisuals } from "./visuals-electric";
import { spaceVisuals } from "./visuals-space";

/**
 * IGCSE Physics visuals: shared Physics 11 ones (free fall, energy bars, liquid pressure,
 * collisions, vectors, circular motion, see-saw) plus the IGCSE-only ones below.
 * Units follow Cambridge style: m/s, kg/m³, N/m.
 */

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

/* ---------- Load–extension of a spring, with a limit of proportionality ---------- */

/** Spring constant 25 N/m; proportional up to 5 N, then it stretches more for each newton. */
const K_SPRING = 25;
const LOP = 5;
function springExtension(load: number): number {
  if (load <= LOP) return (load / K_SPRING) * 100; // cm
  const extra = load - LOP;
  return (LOP / K_SPRING) * 100 + (extra / K_SPRING) * 100 * (1 + extra * 0.5);
}

function SpringLoad() {
  const id = useId();
  const [load, setLoad] = useState(2);
  const x = springExtension(load);
  const top = 20;
  const natural = 90; // px of unstretched spring
  const pxPerCm = 4;
  const end = top + natural + x * pxPerCm;
  const coils = 12;
  const pts: string[] = [];
  for (let i = 0; i <= coils; i++) {
    const y = top + ((end - top) * i) / coils;
    const xx = i === 0 || i === coils ? 90 : i % 2 ? 76 : 104;
    pts.push(`${xx},${y}`);
  }
  // Graph: load 0–7 N across, extension 0–40 cm up.
  const gx = (f: number) => 180 + (f / 7) * 180;
  const gy = (e: number) => 250 - (e / 40) * 210;
  const curve = Array.from({ length: 71 }, (_, i) => i / 10).map((f) => `${gx(f)},${gy(springExtension(f))}`);
  const past = load > LOP;
  return (
    <div className="visual">
      <svg
        viewBox="0 0 440 305"
        role="img"
        aria-label={`A spring with a ${load} newton load stretches ${x.toFixed(1)} centimetres. The load–extension graph is a straight line up to 5 newtons, then curves upwards.`}
      >
        <line x1={40} y1={top} x2={140} y2={top} className="v-ground" />
        <polyline points={pts.join(" ")} className="v-curve" fill="none" />
        <rect x={72} y={end} width={36} height={22 + load * 3} rx={4} className="v-body" />
        <text x={90} y={end + 16 + load * 1.5} textAnchor="middle" className="v-label-strong">
          {load} N
        </text>
        <line x1={gx(0)} y1={gy(0)} x2={gx(7.2)} y2={gy(0)} className="v-axis" />
        <line x1={gx(0)} y1={gy(0)} x2={gx(0)} y2={gy(42)} className="v-axis" />
        <text x={gx(7)} y={gy(0) + 18} textAnchor="end" className="v-label">load / N</text>
        <text x={gx(0) + 6} y={gy(40)} className="v-label">extension / cm</text>
        <polyline points={curve.join(" ")} className="v-path-ghost" fill="none" />
        <polyline points={curve.slice(0, Math.round(load * 10) + 1).join(" ")} className="v-path" fill="none" />
        <circle cx={gx(LOP)} cy={gy(springExtension(LOP))} r={4} className="v-point" />
        <circle cx={gx(0) + 6} cy={290} r={4} className="v-point" />
        <text x={gx(0) + 16} y={295} className="v-label">
          limit of proportionality
        </text>
        <circle cx={gx(load)} cy={gy(x)} r={6} className="v-ball-a" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Load: {load} N</label>
        <input id={id} type="range" min={0} max={7} step={0.5} value={load} onChange={(e) => setLoad(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Extension <strong>{x.toFixed(1)} cm</strong>.{" "}
        {past
          ? "Past the limit of proportionality: each extra newton now stretches the spring more than before, so the graph curves."
          : `Extension ∝ load here: k = F / x = ${K_SPRING} N/m, so every newton adds 4.0 cm.`}
      </p>
    </div>
  );
}

/* ---------- Will it float? Density compared with the liquid ---------- */

type Liquid = "water" | "oil" | "saltwater";
const LIQ_DENSITY: Record<Liquid, number> = { water: 1.0, oil: 0.9, saltwater: 1.03 };
const LIQ_NAME: Record<Liquid, string> = { water: "Water", oil: "Cooking oil", saltwater: "Sea water" };

function DensityFloat() {
  const id = useId();
  const [liq, setLiq] = useState<Liquid>("water");
  const [rho, setRho] = useState(0.7);
  const rl = LIQ_DENSITY[liq];
  const floats = rho < rl;
  const fraction = floats ? rho / rl : 1; // share of the block under the surface
  const tank = { x: 70, y: 70, w: 300, h: 190 };
  const surface = tank.y + 40;
  const side = 70;
  const blockTop = floats ? surface - side * (1 - fraction) : tank.y + tank.h - side;
  return (
    <div className="visual">
      <svg
        viewBox="0 0 440 290"
        role="img"
        aria-label={`A block of density ${rho.toFixed(2)} grams per cubic centimetre in ${LIQ_NAME[liq].toLowerCase()} of density ${rl} grams per cubic centimetre. It ${floats ? `floats with ${Math.round(fraction * 100)} percent under the surface` : "sinks to the bottom"}.`}
      >
        <rect x={tank.x} y={surface} width={tank.w} height={tank.y + tank.h - surface} className="v-water" />
        <polyline points={`${tank.x},${tank.y} ${tank.x},${tank.y + tank.h} ${tank.x + tank.w},${tank.y + tank.h} ${tank.x + tank.w},${tank.y}`} className="v-axis" fill="none" />
        <line x1={tank.x} y1={surface} x2={tank.x + tank.w} y2={surface} className="v-level" />
        <rect x={tank.x + tank.w / 2 - side / 2} y={blockTop} width={side} height={side} rx={4} className="v-body" />
        <text x={tank.x + tank.w / 2} y={blockTop + side / 2 + 5} textAnchor="middle" className="v-label-strong">
          {rho.toFixed(2)}
        </text>
        <text x={tank.x} y={tank.y - 12} className="v-label">
          {LIQ_NAME[liq]}: {rl.toFixed(2)} g/cm³
        </text>
      </svg>
      <Choice label="Liquid" options={[["water", "Water"], ["oil", "Cooking oil"], ["saltwater", "Sea water"]]} value={liq} onChange={setLiq} />
      <div className="v-control">
        <label htmlFor={id}>Density of the block: {rho.toFixed(2)} g/cm³</label>
        <input id={id} type="range" min={0.2} max={2} step={0.05} value={rho} onChange={(e) => setRho(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {floats ? (
          <>
            Block less dense than the liquid: it <strong>floats</strong>, with {Math.round(fraction * 100)}% of it under the surface.
          </>
        ) : (
          <>
            Block {rho === rl ? "as dense as" : "denser than"} the liquid: it <strong>{rho === rl ? "hangs where it is put" : "sinks"}</strong>.
          </>
        )}
      </p>
    </div>
  );
}

/* ---------- The same mass weighs different amounts on different worlds ---------- */

type World = "earth" | "moon" | "mars" | "jupiter";
const G_FIELD: Record<World, number> = { earth: 9.8, moon: 1.6, mars: 3.7, jupiter: 25 };
const WORLD_NAME: Record<World, string> = { earth: "Earth", moon: "Moon", mars: "Mars", jupiter: "Jupiter" };

function PlanetWeight() {
  const [world, setWorld] = useState<World>("earth");
  const [mass, setMass] = useState(60);
  const id = useId();
  const g = G_FIELD[world];
  const W = mass * g;
  const maxW = 120 * 25;
  const barH = (W / maxW) * 190;
  return (
    <div className="visual">
      <svg
        viewBox="0 0 440 270"
        role="img"
        aria-label={`A ${mass} kilogram astronaut on ${WORLD_NAME[world]}, where g is ${g} newtons per kilogram, weighs ${Math.round(W)} newtons. The mass is the same everywhere.`}
      >
        <line x1={40} y1={240} x2={400} y2={240} className="v-ground" />
        <circle cx={110} cy={150} r={16} className="v-person-head" />
        <rect x={92} y={168} width={36} height={56} rx={10} className="v-person" />
        <text x={110} y={120} textAnchor="middle" className="v-label">mass {mass} kg</text>
        <rect x={250} y={240 - barH} width={60} height={barH} className="v-bar-k" />
        <text x={280} y={232 - barH} textAnchor="middle" className="v-label-strong">
          {Math.round(W)} N
        </text>
        <text x={280} y={260} textAnchor="middle" className="v-label">weight</text>
        <text x={110} y={262} textAnchor="middle" className="v-label">
          g = {g} N/kg
        </text>
      </svg>
      <Choice
        label="World"
        options={[["earth", "Earth"], ["moon", "Moon"], ["mars", "Mars"], ["jupiter", "Jupiter"]]}
        value={world}
        onChange={setWorld}
      />
      <div className="v-control">
        <label htmlFor={id}>Mass: {mass} kg</label>
        <input id={id} type="range" min={10} max={120} step={5} value={mass} onChange={(e) => setMass(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        W = mg = {mass} × {g} = <strong>{Math.round(W)} N</strong>. The mass, {mass} kg, is the same on every world.
      </p>
    </div>
  );
}

/* ---------- Distance = area under a speed–time graph ---------- */

function SpeedTimeArea() {
  const id = useId();
  const [t, setT] = useState(12);
  // A bus: speeds up 0 → 10 m/s in 5 s, steady to 15 s, slows to rest at 20 s.
  const v = (s: number) => (s <= 5 ? 2 * s : s <= 15 ? 10 : Math.max(0, 10 - 2 * (s - 15)));
  const dist = (s: number) => {
    if (s <= 5) return s * s; // ½ × s × 2s
    if (s <= 15) return 25 + 10 * (s - 5);
    const u = s - 15;
    return 125 + 10 * u - u * u;
  };
  const gx = (s: number) => 50 + s * 18;
  const gy = (sp: number) => 230 - sp * 18;
  const steps = Array.from({ length: Math.round(t * 4) + 1 }, (_, i) => i / 4);
  const area = [`${gx(0)},${gy(0)}`, ...steps.map((s) => `${gx(s)},${gy(v(s))}`), `${gx(t)},${gy(0)}`].join(" ");
  const line = Array.from({ length: 81 }, (_, i) => i / 4).map((s) => `${gx(s)},${gy(v(s))}`).join(" ");
  const phase = t <= 5 ? "speeding up: the area is a triangle" : t <= 15 ? "steady speed: each second adds a 10 m rectangle" : "slowing down: the area still grows, more slowly";
  return (
    <div className="visual">
      <svg
        viewBox="0 0 440 270"
        role="img"
        aria-label={`Speed–time graph of a bus: speeds up to 10 metres per second in 5 seconds, steady until 15 seconds, stops at 20 seconds. The shaded area up to ${t} seconds is ${dist(t).toFixed(0)} metres.`}
      >
        <polygon points={area} className="v-water" />
        <polyline points={line} className="v-path" fill="none" />
        <line x1={gx(0)} y1={gy(0)} x2={gx(21)} y2={gy(0)} className="v-axis" />
        <line x1={gx(0)} y1={gy(0)} x2={gx(0)} y2={gy(11.5)} className="v-axis" />
        {[0, 5, 10, 15, 20].map((s) => (
          <text key={s} x={gx(s)} y={gy(0) + 16} textAnchor="middle" className="v-label">
            {s}
          </text>
        ))}
        {[5, 10].map((sp) => (
          <text key={sp} x={gx(0) - 8} y={gy(sp) + 4} textAnchor="end" className="v-label">
            {sp}
          </text>
        ))}
        <text x={gx(20)} y={gy(0) + 34} textAnchor="end" className="v-label">time / s</text>
        <text x={gx(0) + 6} y={gy(11.5)} className="v-label">speed / (m/s)</text>
        <line x1={gx(t)} y1={gy(0)} x2={gx(t)} y2={gy(v(t))} className="v-guide" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Time: {t} s</label>
        <input id={id} type="range" min={0} max={20} step={0.5} value={t} onChange={(e) => setT(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Distance so far = shaded area = <strong>{dist(t).toFixed(1)} m</strong> ({phase}).
      </p>
    </div>
  );
}

/* ---------- Unit 2: Brownian motion ---------- */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

/** Calls step(dt) every animation frame and re-renders, unless motion is reduced. */
function useFrames(step: (dt: number) => void) {
  const reduce = useReducedMotion();
  const ref = useRef(step);
  ref.current = step;
  const [, force] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      ref.current(Math.min(0.05, (now - last) / 1000));
      last = now;
      force((n) => (n + 1) % 1e6);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return reduce;
}

const BW = { x: 20, y: 20, w: 400, h: 220 };
function BrownianMotion() {
  const id = useId();
  const [temp, setTemp] = useState(20);
  const speck = useRef({ x: 220, y: 130, vx: 0, vy: 0, trail: [] as [number, number][] });
  const mols = useRef(Array.from({ length: 70 }, (_, i) => {
    const a = (i * 2.399) % (2 * Math.PI);
    return { x: BW.x + ((i * 53) % BW.w), y: BW.y + ((i * 97) % BW.h), vx: Math.cos(a), vy: Math.sin(a) };
  }));
  const speed = 160 * Math.sqrt((temp + 273) / 293);
  const reduce = useFrames((dt) => {
    const s = speck.current;
    for (const m of mols.current) {
      m.x += m.vx * speed * dt;
      m.y += m.vy * speed * dt;
      if (m.x < BW.x || m.x > BW.x + BW.w) m.vx *= -1;
      if (m.y < BW.y || m.y > BW.y + BW.h) m.vy *= -1;
      // A molecule hitting the speck gives it a small kick and bounces off.
      const dx = m.x - s.x, dy = m.y - s.y, d = Math.hypot(dx, dy);
      if (d < 16) {
        s.vx -= (dx / d) * speed * 0.06;
        s.vy -= (dy / d) * speed * 0.06;
        m.vx = dx / d; m.vy = dy / d;
      }
    }
    s.vx *= 0.9; s.vy *= 0.9;
    s.x = Math.min(BW.x + BW.w - 20, Math.max(BW.x + 20, s.x + s.vx * dt));
    s.y = Math.min(BW.y + BW.h - 20, Math.max(BW.y + 20, s.y + s.vy * dt));
    s.trail = [...s.trail.slice(-160), [s.x, s.y]];
  });
  const s = speck.current;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 260" role="img" aria-label={`A large smoke particle jiggles randomly as small, fast air molecules hit it from all sides, at ${temp} °C.`}>
        <rect x={BW.x} y={BW.y} width={BW.w} height={BW.h} className="v-tube" />
        {mols.current.map((m, i) => <circle key={i} cx={m.x} cy={m.y} r={2.5} className="v-ball-b" />)}
        {s.trail.length > 1 && <polyline points={s.trail.map(([x, y]) => `${x},${y}`).join(" ")} className="v-path-ghost" />}
        <circle cx={s.x} cy={s.y} r={12} className="v-ball-a" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Temperature: {temp} °C</label>
        <input id={id} type="range" min={-50} max={150} step={10} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {reduce
          ? "With motion turned off: the smoke particle's path is a random zig-zag, because air molecules hit it unevenly from all sides."
          : `The faint line is the smoke particle's path: a random zig-zag. Hotter air molecules move faster, so the kicks are harder and the jiggling is livelier.`}
      </p>
    </div>
  );
}

/* ---------- Unit 2: Boyle's law ---------- */

function BoyleLaw() {
  const id = useId();
  const [V, setV] = useState(60);
  const pV = 6000; // kPa × cm³: 100 kPa at 60 cm³
  const p = pV / V;
  const sx = (v: number) => 250 + ((v - 15) / 75) * 170;
  const sy = (pp: number) => 220 - (pp / 420) * 190;
  const curve = Array.from({ length: 61 }, (_, i) => 15 + i * 1.25).map((v) => `${sx(v)},${sy(pV / v)}`).join(" ");
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A sealed syringe of gas at ${V} cubic centimetres has a pressure of ${p.toFixed(0)} kilopascals. The pressure–volume graph is a curve: pressure × volume stays 6000.`}>
        <rect x={20} y={90} width={200} height={50} className="v-tube" />
        <rect x={20 + (V / 90) * 200} y={92} width={8} height={46} className="v-ball-a" />
        <line x1={28 + (V / 90) * 200} y1={115} x2={232} y2={115} className="v-axis" />
        <text x={20} y={170} className="v-label">V = {V} cm³</text>
        <text x={20} y={195} className="v-label">p = {p.toFixed(0)} kPa</text>
        <text x={20} y={220} className="v-label">p × V = {Math.round(p * V)}</text>
        <line x1={250} y1={220} x2={425} y2={220} className="v-axis" />
        <line x1={250} y1={220} x2={250} y2={25} className="v-axis" />
        <polyline points={curve} className="v-curve" fill="none" />
        <circle cx={sx(V)} cy={sy(p)} r={6} className="v-ball-a" />
        <text x={425} y={240} textAnchor="end" className="v-label">V</text>
        <text x={240} y={35} textAnchor="end" className="v-label">p</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Volume: {V} cm³</label>
        <input id={id} type="range" min={15} max={90} step={5} value={V} onChange={(e) => setV(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        At constant temperature, halving the volume doubles the pressure: the particles hit the walls twice as often. p × V stays at <strong>6000 kPa cm³</strong>.
      </p>
    </div>
  );
}

/* ---------- Unit 2: Convection currents ---------- */

const LOOP: [number, number][] = [[110, 200], [110, 70], [330, 70], [330, 200]];
function along(f: number): [number, number] {
  const segs = [[0, 1], [1, 2], [2, 3], [3, 0]] as const;
  const lens = segs.map(([a, b]) => Math.hypot(LOOP[b][0] - LOOP[a][0], LOOP[b][1] - LOOP[a][1]));
  let d = (((f % 1) + 1) % 1) * lens.reduce((x, y) => x + y, 0);
  for (let i = 0; i < 4; i++) {
    if (d <= lens[i]) {
      const [a, b] = segs[i];
      const t = d / lens[i];
      return [LOOP[a][0] + (LOOP[b][0] - LOOP[a][0]) * t, LOOP[a][1] + (LOOP[b][1] - LOOP[a][1]) * t];
    }
    d -= lens[i];
  }
  return LOOP[0];
}
function ConvectionCurrents() {
  const [on, setOn] = useState(true);
  const phase = useRef(0);
  const reduce = useFrames((dt) => {
    if (on) phase.current += dt * 0.12;
  });
  const dots = Array.from({ length: 14 }, (_, i) => along(phase.current + i / 14));
  return (
    <div className="visual">
      <svg viewBox="0 0 440 270" role="img" aria-label="A beaker of water heated at the bottom left. Water rises above the flame, crosses the top, sinks on the right and returns along the bottom: a convection current.">
        <path d="M70 40 V230 H370 V40" className="v-tube" fill="none" />
        {on && <path d="M95 255 Q110 228 125 255 Z" className="v-ball-a" />}
        {(on || reduce) && <polyline points={[...LOOP, LOOP[0]].map(([x, y]) => `${x},${y}`).join(" ")} className="v-path-ghost" />}
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} className="v-ball-a" />)}
        <text x={110} y={26} textAnchor="middle" className="v-label">warm water rises</text>
        <text x={330} y={26} textAnchor="middle" className="v-label">cool water sinks</text>
      </svg>
      <div className="row">
        <button type="button" className="btn btn-quiet" onClick={() => setOn(!on)}>{on ? "Turn the heat off" : "Turn the heat on"}</button>
      </div>
      <p className="v-readout" aria-live="polite">
        {on
          ? "Water above the flame is heated, expands and becomes less dense, so it rises. It cools at the top, becomes denser and sinks on the far side, then flows back to the heat: a convection current."
          : "With no heating there are no density differences, so the current slows and stops."}
      </p>
    </div>
  );
}

/* ---------- Unit 2: Emitting and absorbing infrared ---------- */

type Surface = "dull-black" | "shiny-black" | "dull-white" | "shiny-silver";
const SURF: Record<Surface, { label: string; e: number }> = {
  "dull-black": { label: "Dull black", e: 0.95 },
  "shiny-black": { label: "Shiny black", e: 0.75 },
  "dull-white": { label: "Dull white", e: 0.4 },
  "shiny-silver": { label: "Shiny silver", e: 0.1 },
};
function RadiationSurfaces() {
  const [mode, setMode] = useState<"emit" | "absorb">("emit");
  const [s, setS] = useState<Surface>("dull-black");
  const e = SURF[s].e;
  // Temperatures after 10 minutes: hot can cooling from 80 °C, cold can warming from 20 °C under a lamp.
  const after = mode === "emit" ? 80 - 30 * e : 20 + 25 * e;
  const rays = Math.round(e * 8);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 220" role="img" aria-label={`A ${SURF[s].label.toLowerCase()} can ${mode === "emit" ? "cooling from 80 °C" : "warming under a lamp from 20 °C"}. After 10 minutes it is at ${after.toFixed(0)} °C.`}>
        <rect x={170} y={60} width={100} height={130} rx={8} className={`ir-can is-${s}`} />
        {mode === "absorb" && <circle cx={60} cy={60} r={22} className="ir-lamp" />}
        {Array.from({ length: mode === "emit" ? rays : 8 }, (_, i) => {
          const y = 75 + i * 14;
          return mode === "emit" ? (
            <line key={i} x1={270} y1={y} x2={330} y2={y} className="ir-ray" markerEnd="url(#ir-ah)" />
          ) : (
            <line key={i} x1={85} y1={60 + i * 3} x2={165} y2={y} className={i < rays ? "ir-ray" : "ir-ray is-reflected"} markerEnd="url(#ir-ah)" />
          );
        })}
        <defs>
          <marker id="ir-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" className="ir-ah" /></marker>
        </defs>
        <text x={220} y={212} textAnchor="middle" className="v-label">{SURF[s].label}: {after.toFixed(0)} °C after 10 min</text>
      </svg>
      <div className="sf-samples" role="group" aria-label="Experiment">
        {(["emit", "absorb"] as const).map((m) => (
          <button key={m} type="button" className={`sf-sample ${m === mode ? "is-on" : ""}`} aria-pressed={m === mode} onClick={() => setMode(m)}>
            {m === "emit" ? "Emitting (hot can)" : "Absorbing (lamp)"}
          </button>
        ))}
      </div>
      <div className="sf-samples" role="group" aria-label="Surface">
        {(Object.keys(SURF) as Surface[]).map((k) => (
          <button key={k} type="button" className={`sf-sample ${k === s ? "is-on" : ""}`} aria-pressed={k === s} onClick={() => setS(k)}>
            {SURF[k].label}
          </button>
        ))}
      </div>
      <p className="v-readout" aria-live="polite">
        {mode === "emit"
          ? `A can of water at 80 °C cools to ${after.toFixed(0)} °C in 10 minutes. Dull black is the best emitter, so it cools fastest; shiny silver is the worst.`
          : `A can at 20 °C under a lamp warms to ${after.toFixed(0)} °C in 10 minutes. Dull black absorbs best; shiny silver reflects most of the radiation.`}{" "}
        (Illustrative values.)
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  ...physics11,
  "particle-states": igcseChemistry["particle-states"],
  "heating-curve-water": igcseChemistry["heating-curve-water"],
  "brownian-motion": BrownianMotion,
  "boyle-law": BoyleLaw,
  "convection-currents": ConvectionCurrents,
  "radiation-surfaces": RadiationSurfaces,
  "spring-load": SpringLoad,
  "density-float": DensityFloat,
  "planet-weight": PlanetWeight,
  "speed-time-area": SpeedTimeArea,
  ...wavesVisuals,
  ...electricVisuals,
  ...spaceVisuals,
};
