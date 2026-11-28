import { useId, useState } from "react";
import { Choice } from "./visuals-electric";

/** More Class 12 Physics visuals (mirrors, prism, single slit, phasors, generator, diode, Bohr waves,
 * equipotentials, internal resistance). Registered in visuals.tsx. Classes: px-*. */

const fmt = (v: number, d = 1) => v.toFixed(d).replace("-", "−");
const rad = (deg: number) => (deg * Math.PI) / 180;

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </>
  );
}

/** A small graph panel: x and y ranges map into a box; returns a point mapper. */
function frame(x0: number, y0: number, w: number, h: number, xr: [number, number], yr: [number, number]) {
  return (x: number, y: number): [number, number] => [x0 + ((x - xr[0]) / (xr[1] - xr[0])) * w, y0 + h - ((y - yr[0]) / (yr[1] - yr[0])) * h];
}
const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

/* ---------- Spherical mirror: object distance → image ---------- */

export function MirrorRays() {
  const [kind, setKind] = useState<"concave" | "convex">("concave");
  const [d, setD] = useState(45); // object distance (cm), u = −d
  const f = kind === "concave" ? -15 : 15;
  const u = -d;
  const atF = kind === "concave" && Math.abs(d - 15) < 0.5;
  const v = atF ? Infinity : 1 / (1 / f - 1 / u);
  const m = atF ? Infinity : -v / u;
  const S = 6, X0 = 560, Y0 = 160, H = 6;
  const ox = X0 + u * S, oy = Y0 - H * S;
  const Fx = X0 + f * S;
  const real = isFinite(v) && v < 0;
  const ix = X0 + v * S, iy = Y0 - m * H * S;
  // Ray 1: parallel, then through F (concave) or as if from F (convex).
  const s1 = (Y0 - oy) / (Fx - X0); // slope of the line through (X0, oy) and (Fx, Y0)
  const r1 = { x: 0, y: oy + s1 * (0 - X0) };
  // Ray 2: to the pole, reflected symmetrically about the axis.
  const s2 = (Y0 - oy) / (X0 - ox);
  const r2 = { x: 0, y: Y0 + s2 * (X0 - 0) };
  const arc = kind === "concave" ? `M ${X0 - 14} ${Y0 - 120} Q ${X0 + 14} ${Y0} ${X0 - 14} ${Y0 + 120}` : `M ${X0 + 14} ${Y0 - 120} Q ${X0 - 14} ${Y0} ${X0 + 14} ${Y0 + 120}`;
  let nature: string;
  if (atF) nature = "The object is at F: the reflected rays are parallel, so the image is at infinity.";
  else if (real) nature = `Real and inverted, ${Math.abs(m) > 1.02 ? "magnified" : Math.abs(m) < 0.98 ? "diminished" : "the same size"}, in front of the mirror.`;
  else nature = `Virtual and erect, ${Math.abs(m) > 1.02 ? "magnified" : "diminished"}, behind the mirror.`;
  const show = isFinite(v) && ix > 0 && ix < 640 && Math.abs(iy - Y0) < 155;
  return (
    <div className="visual">
      <Choice label="Mirror" options={[["concave", "Concave (f = −15 cm)"], ["convex", "Convex (f = +15 cm)"]]} value={kind} onChange={setKind} />
      <svg viewBox="0 0 640 320" role="img" aria-label={`A ${kind} mirror of focal length ${fmt(f, 0)} cm, object ${d} cm in front. ${nature}`}>
        <line x1={0} y1={Y0} x2={640} y2={Y0} className="v-axis" />
        <path d={arc} className="px-mirror" />
        <circle cx={Fx} cy={Y0} r={5} className="op-focus" />
        <text x={Fx} y={Y0 + 34} className="v-label px-label" textAnchor="middle">F</text>
        {kind === "concave" && (
          <>
            <circle cx={X0 + 2 * f * S} cy={Y0} r={5} className="op-focus" />
            <text x={X0 + 2 * f * S} y={Y0 + 34} className="v-label px-label" textAnchor="middle">C</text>
          </>
        )}
        <line x1={ox} y1={Y0} x2={ox} y2={oy} className="op-object" />
        <polygon points={`${ox},${oy - 4} ${ox - 7},${oy + 10} ${ox + 7},${oy + 10}`} className="op-object-head" />
        <line x1={ox} y1={oy} x2={X0} y2={oy} className="op-ray" />
        <line x1={X0} y1={oy} x2={r1.x} y2={r1.y} className="op-ray" />
        <line x1={ox} y1={oy} x2={X0} y2={Y0} className="op-ray" />
        <line x1={X0} y1={Y0} x2={r2.x} y2={r2.y} className="op-ray" />
        {!real && isFinite(v) && (
          <>
            <line x1={X0} y1={oy} x2={ix} y2={iy} className="op-ray-back" />
            <line x1={X0} y1={Y0} x2={ix} y2={iy} className="op-ray-back" />
          </>
        )}
        {show && (
          <>
            <line x1={ix} y1={Y0} x2={ix} y2={iy} className={real ? "op-image" : "op-image op-virtual"} />
            <polygon points={`${ix},${iy + (iy < Y0 ? -4 : 4)} ${ix - 7},${iy + (iy < Y0 ? 10 : -10)} ${ix + 7},${iy + (iy < Y0 ? 10 : -10)}`} className="op-image-head" />
          </>
        )}
      </svg>
      <div className="v-control">
        <Slider label={`Object distance: ${d} cm (u = −${d} cm)`} value={d} min={5} max={85} step={1} onChange={setD} />
      </div>
      <div className="v-readout" aria-live="polite">
        <p>
          {atF ? "v → ∞" : <>1/v = 1/f − 1/u gives v = <strong>{fmt(v)} cm</strong>, m = −v/u = <strong>{fmt(m, 2)}</strong>.</>}
        </p>
        <p>{nature}</p>
      </div>
    </div>
  );
}

/* ---------- Prism: deviation against angle of incidence ---------- */

export function PrismDeviation() {
  const [i, setI] = useState(48);
  const A = 60, n = 1.5;
  const dev = (ii: number) => {
    const r1 = Math.asin(Math.sin(rad(ii)) / n);
    const r2 = rad(A) - r1;
    const s = n * Math.sin(r2);
    if (s >= 1) return null;
    return { r1: (r1 * 180) / Math.PI, r2: (r2 * 180) / Math.PI, e: (Math.asin(s) * 180) / Math.PI, d: ii + (Math.asin(s) * 180) / Math.PI - A };
  };
  const cur = dev(i);
  const map = frame(370, 30, 240, 190, [25, 90], [35, 55]);
  const curve: [number, number][] = [];
  for (let k = 28; k <= 90; k += 1) {
    const q = dev(k);
    if (q && q.d <= 55) curve.push(map(k, q.d));
  }
  const dMin = Math.min(...Array.from({ length: 600 }, (_, k) => dev(28 + k * 0.1)?.d ?? 99));
  // Prism drawing: apex at top.
  const P = { a: [170, 40], b: [60, 230], c: [280, 230] } as const;
  const hit1: [number, number] = [115, 135]; // midpoint of the left face AB
  const dir = (deg: number): [number, number] => [Math.cos(rad(deg)), Math.sin(rad(deg))]; // screen coords, y down
  const di = dir(30 - i); // the inward normal of AB points 30° below the horizontal
  const start: [number, number] = [hit1[0] - 120 * di[0], hit1[1] - 120 * di[1]];
  let hit2: [number, number] = hit1;
  let end: [number, number] = hit1;
  if (cur) {
    const u = dir(30 - cur.r1);
    const [ax, ay] = P.a, [cx2, cy2] = P.c;
    const ex = cx2 - ax, ey = cy2 - ay;
    // hit1 + t·u = A + s·(C − A)
    const det = u[0] * -ey - u[1] * -ex;
    const t = ((ax - hit1[0]) * -ey - (ay - hit1[1]) * -ex) / det;
    hit2 = [hit1[0] + t * u[0], hit1[1] + t * u[1]];
    const de = dir(cur.e - 30); // the outward normal of AC points 30° above the horizontal
    end = [hit2[0] + 130 * de[0], hit2[1] + 130 * de[1]];
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 640 290" role="img" aria-label={`A 60 degree glass prism (n = 1.5) with light at ${i} degrees incidence. ${cur ? `The deviation is ${cur.d.toFixed(1)} degrees; the minimum deviation is ${dMin.toFixed(1)} degrees.` : "The light is totally internally reflected at the second face."}`}>
        <polygon points={`${P.a.join(",")} ${P.b.join(",")} ${P.c.join(",")}`} className="op-medium" />
        <line x1={start[0]} y1={start[1]} x2={hit1[0]} y2={hit1[1]} className="op-ray" />
        {cur && (
          <>
            <line x1={hit1[0]} y1={hit1[1]} x2={hit2[0]} y2={hit2[1]} className="op-ray" />
            <line x1={hit2[0]} y1={hit2[1]} x2={end[0]} y2={end[1]} className="op-ray" />
          </>
        )}
        <line x1={map(25, 35)[0]} y1={map(25, 35)[1]} x2={map(90, 35)[0]} y2={map(90, 35)[1]} className="v-axis" />
        <line x1={map(25, 35)[0]} y1={map(25, 35)[1]} x2={map(25, 55)[0]} y2={map(25, 55)[1]} className="v-axis" />
        <path d={path(curve)} className="px-curve" />
        {cur && <circle cx={map(i, cur.d)[0]} cy={map(i, cur.d)[1]} r={7} className="px-dot" />}
        <text x={610} y={258} className="v-label px-label" textAnchor="end">i</text>
        <text x={378} y={26} className="v-label px-label">δ</text>
      </svg>
      <div className="v-control">
        <Slider label={`Angle of incidence i: ${i}°`} value={i} min={28} max={89} step={1} onChange={setI} />
      </div>
      <div className="v-readout" aria-live="polite">
        {cur ? (
          <p>
            r₁ = {fmt(cur.r1)}°, r₂ = {fmt(cur.r2)}°, e = {fmt(cur.e)}°. Deviation δ = i + e − A = <strong>{fmt(cur.d)}°</strong>. Minimum: {fmt(dMin)}°, when i = e and the ray inside runs parallel to the base.
          </p>
        ) : (
          <p>At this small angle of incidence the ray meets the second face beyond the critical angle: it is totally internally reflected.</p>
        )}
      </div>
    </div>
  );
}

/* ---------- Single-slit diffraction ---------- */

const COL: Record<string, [string, number]> = { red: ["Red", 650], green: ["Green", 530], violet: ["Violet", 420] };

export function SingleSlit() {
  const [col, setCol] = useState<"red" | "green" | "violet">("red");
  const [a, setA] = useState(0.2); // mm
  const D = 1.5; // m
  const lam = COL[col][1] * 1e-9;
  const y1 = ((lam * D) / (a * 1e-3)) * 1000; // first minimum, mm
  const map = frame(20, 20, 600, 170, [-20, 20], [0, 1]);
  const pts: [number, number][] = [];
  for (let k = -400; k <= 400; k++) {
    const y = k / 20;
    const b = (Math.PI * y) / y1;
    pts.push(map(y, b === 0 ? 1 : (Math.sin(b) / b) ** 2));
  }
  return (
    <div className="visual">
      <Choice label="Colour of light" options={[["red", "Red 650 nm"], ["green", "Green 530 nm"], ["violet", "Violet 420 nm"]]} value={col} onChange={setCol} />
      <svg viewBox="0 0 640 240" role="img" aria-label={`Single-slit diffraction pattern for ${COL[col][0].toLowerCase()} light and a ${a} mm slit, screen 1.5 m away: the central maximum is ${(2 * y1).toFixed(1)} mm wide.`}>
        <line x1={20} y1={190} x2={620} y2={190} className="v-axis" />
        <path d={path(pts)} className="px-curve" />
        {[-1, 1].map((s) =>
          Math.abs(y1) < 20 ? <line key={s} x1={map(s * y1, 0)[0]} y1={190} x2={map(s * y1, 0)[0]} y2={200} className="v-axis" /> : null,
        )}
        <text x={320} y={228} className="v-label px-label" textAnchor="middle">position on screen (±20 mm)</text>
      </svg>
      <div className="v-control">
        <Slider label={`Slit width a: ${a.toFixed(2)} mm`} value={a} min={0.05} max={0.5} step={0.01} onChange={setA} />
      </div>
      <p className="v-readout" aria-live="polite">
        First minima at y = ±λD/a = <strong>±{fmt(y1, 2)} mm</strong>; central maximum <strong>{fmt(2 * y1, 2)} mm</strong> wide, twice every other maximum. A narrower slit spreads the light more.
      </p>
    </div>
  );
}

/* ---------- AC phasors ---------- */

export function AcPhasors() {
  const [el, setEl] = useState<"R" | "L" | "C">("L");
  const [wt, setWt] = useState(60);
  const phi = el === "R" ? 0 : el === "L" ? -90 : 90; // phase of i relative to v
  const C = [150, 140] as const, Rv = 100, Ri = 70;
  const vTip = [C[0] + Rv * Math.cos(rad(wt)), C[1] - Rv * Math.sin(rad(wt))];
  const iTip = [C[0] + Ri * Math.cos(rad(wt + phi)), C[1] - Ri * Math.sin(rad(wt + phi))];
  const map = frame(300, 40, 320, 200, [0, 360], [-1.15, 1.15]);
  const curve = (amp: number, ph: number) => path(Array.from({ length: 73 }, (_, k) => map(k * 5, amp * Math.sin(rad(k * 5 + ph)))));
  const words = el === "R" ? "in phase with" : el === "L" ? "lags behind" : "leads";
  return (
    <div className="visual">
      <Choice label="Circuit element" options={[["R", "Resistor"], ["L", "Inductor"], ["C", "Capacitor"]]} value={el} onChange={setEl} />
      <svg viewBox="0 0 640 280" role="img" aria-label={`Phasors for a ${el === "R" ? "resistor" : el === "L" ? "inductor" : "capacitor"} at ωt = ${wt} degrees: the current ${words} the voltage${el === "R" ? "" : " by 90 degrees"}.`}>
        <circle cx={C[0]} cy={C[1]} r={Rv} className="px-faint" />
        <line x1={C[0] - 120} y1={C[1]} x2={C[0] + 120} y2={C[1]} className="v-axis" />
        <line x1={C[0]} y1={vTip[1]} x2={vTip[0]} y2={vTip[1]} className="px-proj" />
        <line x1={C[0]} y1={C[1]} x2={vTip[0]} y2={vTip[1]} className="px-v" />
        <line x1={C[0]} y1={C[1]} x2={iTip[0]} y2={iTip[1]} className="px-i" />
        <text x={vTip[0] + 8} y={vTip[1] - 6} className="v-label px-label px-vtext">V</text>
        <text x={iTip[0] + 8} y={iTip[1] + 22} className="v-label px-label px-itext">I</text>
        <line x1={300} y1={map(0, 0)[1]} x2={620} y2={map(0, 0)[1]} className="v-axis" />
        <path d={curve(1, 0)} className="px-v px-thin" />
        <path d={curve(0.7, phi)} className="px-i px-thin" />
        <line x1={map(wt, 0)[0]} y1={40} x2={map(wt, 0)[0]} y2={240} className="px-proj" />
        <text x={620} y={270} className="v-label px-label" textAnchor="end">ωt</text>
      </svg>
      <div className="v-control">
        <Slider label={`ωt = ${wt}°`} value={wt} min={0} max={360} step={5} onChange={setWt} />
      </div>
      <p className="v-readout" aria-live="polite">
        Both phasors turn anticlockwise at ω; the instantaneous values are their projections on the vertical axis. Here the current <strong>{words}</strong> the voltage
        {el === "R" ? "." : " by π/2."}
      </p>
    </div>
  );
}

/* ---------- AC generator ---------- */

export function AcGenerator() {
  const [th, setTh] = useState(30); // angle of the coil's normal to B (ωt)
  const flux = Math.cos(rad(th)), emf = Math.sin(rad(th));
  const map = frame(300, 40, 320, 200, [0, 360], [-1.15, 1.15]);
  const curve = (f: (x: number) => number) => path(Array.from({ length: 73 }, (_, k) => map(k * 5, f(rad(k * 5)))));
  // Coil seen edge-on: a line through the centre, perpendicular to its normal.
  const cx = 150, cy = 140, L = 80;
  const nx = Math.cos(rad(th)), ny = -Math.sin(rad(th));
  return (
    <div className="visual">
      <svg viewBox="0 0 640 280" role="img" aria-label={`Generator coil seen edge-on, its normal at ${th} degrees to the field. Flux ${fmt(flux, 2)} of its maximum, emf ${fmt(emf, 2)} of its peak.`}>
        {[60, 100, 140, 180, 220].map((y) => (
          <line key={y} x1={20} y1={y} x2={280} y2={y} className="px-field" />
        ))}
        <text x={278} y={36} className="v-label px-label" textAnchor="end">B →</text>
        <line x1={cx + L * ny} y1={cy - L * nx} x2={cx - L * ny} y2={cy + L * nx} className="px-coil" />
        <line x1={cx} y1={cy} x2={cx + 70 * nx} y2={cy + 70 * ny} className="px-i" />
        <text x={cx + 78 * nx} y={cy + 78 * ny} className="v-label px-label px-itext">n</text>
        <line x1={300} y1={map(0, 0)[1]} x2={620} y2={map(0, 0)[1]} className="v-axis" />
        <path d={curve(Math.cos)} className="px-curve px-dash" />
        <path d={curve(Math.sin)} className="px-v px-thin" />
        <circle cx={map(th, flux)[0]} cy={map(th, flux)[1]} r={6} className="px-dot" />
        <circle cx={map(th, emf)[0]} cy={map(th, emf)[1]} r={6} className="px-dot-v" />
        <text x={306} y={34} className="v-label px-label">Φ (dashed), ε (solid)</text>
        <text x={620} y={270} className="v-label px-label" textAnchor="end">ωt</text>
      </svg>
      <div className="v-control">
        <Slider label={`ωt = ${th}°`} value={th} min={0} max={360} step={5} onChange={setTh} />
      </div>
      <p className="v-readout" aria-live="polite">
        Φ = NBA cos ωt = <strong>{fmt(flux, 2)}</strong> × maximum; ε = NBAω sin ωt = <strong>{fmt(emf, 2)}</strong> × peak. The emf is largest when the flux is zero but changing fastest (coil plane along B).
      </p>
    </div>
  );
}

/* ---------- Diode: bias, depletion layer and I–V ---------- */

export function DiodeIV() {
  const [V, setV] = useState(0.4);
  const I = (v: number) => (v >= 0 ? Math.min(40, 1e-6 * (Math.exp(v / 0.035) - 1)) : -0.002); // mA, silicon-like
  const map = frame(330, 30, 280, 200, [-4, 1], [-5, 40]);
  const pts: [number, number][] = [];
  for (let k = -400; k <= 100; k++) pts.push(map(k / 100, Math.max(-5, I(k / 100))));
  const w = Math.max(4, Math.min(90, 34 * Math.sqrt(Math.max(0.02, 0.7 - V)))); // depletion width (px), shrinking with forward bias
  const on = V >= 0.65;
  return (
    <div className="visual">
      <svg viewBox="0 0 640 270" role="img" aria-label={`A p-n junction diode with ${fmt(V, 2)} V across it. ${V < 0 ? "Reverse bias: wide depletion layer and almost no current." : on ? "Forward bias above about 0.7 V: thin depletion layer and a large current." : "Forward bias below the threshold: little current."}`}>
        <rect x={20} y={90} width={140} height={90} className="px-p" />
        <rect x={160} y={90} width={140} height={90} className="px-n" />
        <rect x={160 - w / 2} y={90} width={w} height={90} className="px-depl" />
        <text x={70} y={142} className="v-label px-label" textAnchor="middle">p</text>
        <text x={250} y={142} className="v-label px-label" textAnchor="middle">n</text>
        <text x={160} y={214} className="v-label px-label" textAnchor="middle">depletion layer</text>
        <line x1={330} y1={map(0, 0)[1]} x2={610} y2={map(0, 0)[1]} className="v-axis" />
        <line x1={map(0, 0)[0]} y1={30} x2={map(0, 0)[0]} y2={230} className="v-axis" />
        <path d={path(pts)} className="px-curve" />
        <circle cx={map(V, Math.max(-5, I(V)))[0]} cy={map(V, Math.max(-5, I(V)))[1]} r={7} className="px-dot" />
        <text x={612} y={map(0, 0)[1] + 30} className="v-label px-label" textAnchor="end">V</text>
        <text x={map(0, 0)[0] + 8} y={46} className="v-label px-label">I</text>
      </svg>
      <div className="v-control">
        <Slider label={`Voltage across the diode: ${fmt(V, 2)} V`} value={V} min={-4} max={0.8} step={0.05} onChange={setV} />
      </div>
      <p className="v-readout" aria-live="polite">
        {V < 0
          ? "Reverse bias: the depletion layer widens and the barrier rises. Only a tiny current of minority carriers (microamperes) flows."
          : on
            ? "Forward bias past the threshold (about 0.7 V for silicon): the barrier is overcome and the current rises steeply."
            : "Forward bias below the threshold: the depletion layer narrows, but the current is still very small."}
      </p>
    </div>
  );
}

/* ---------- Bohr orbit and de Broglie waves ---------- */

export function BohrWaves() {
  const [n, setN] = useState(3);
  const cx = 320, cy = 150, R = 90 + 12 * n;
  const pts: [number, number][] = [];
  for (let k = 0; k <= 720; k++) {
    const t = (k / 720) * 2 * Math.PI;
    const rr = R + 14 * Math.sin(n * t);
    pts.push([cx + rr * Math.cos(t), cy - rr * Math.sin(t)]);
  }
  const whole = Math.abs(n - Math.round(n)) < 1e-6;
  return (
    <div className="visual">
      <svg viewBox="0 0 640 300" role="img" aria-label={`An electron wave of ${n} wavelengths around a Bohr orbit. ${whole ? "It joins smoothly: a standing wave, an allowed orbit." : "It does not join up with itself, so this orbit is not allowed."}`}>
        <circle cx={cx} cy={cy} r={R} className="px-faint" />
        <circle cx={cx} cy={cy} r={10} className="px-nucleus" />
        <path d={path(pts)} className={whole ? "px-curve" : "px-curve px-bad"} />
      </svg>
      <div className="v-control">
        <Slider label={`Wavelengths round the orbit: ${n}`} value={n} min={1} max={6} step={0.25} onChange={setN} />
      </div>
      <p className="v-readout" aria-live="polite">
        {whole ? (
          <>
            2πr = <strong>{n}λ</strong>: the wave meets itself in step, a standing wave. With λ = h/mv this gives mvr = nh/2π, Bohr's rule.
          </>
        ) : (
          <>Not a whole number of wavelengths: the wave doesn't join smoothly and would cancel itself out. No such orbit exists.</>
        )}
      </p>
    </div>
  );
}

/* ---------- Equipotentials ---------- */

type Src = "point" | "dipole" | "uniform";

function contours(V: (x: number, y: number) => number, levels: number[], W: number, H: number, step = 8) {
  // Marching squares on a grid; returns line segments for each level.
  const segs: string[] = [];
  const nx = Math.floor(W / step), ny = Math.floor(H / step);
  const g: number[][] = [];
  for (let j = 0; j <= ny; j++) {
    g.push([]);
    for (let i = 0; i <= nx; i++) g[j].push(V(i * step + step / 2, j * step + step / 2)); // offset so no grid point sits exactly on a level
  }
  for (const L of levels) {
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const c = [g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]];
        if (c.some((v) => !isFinite(v) || Math.abs(v) > 50)) continue;
        const P = [
          [i * step + step / 2, j * step + step / 2],
          [(i + 1) * step + step / 2, j * step + step / 2],
          [(i + 1) * step + step / 2, (j + 1) * step + step / 2],
          [i * step + step / 2, (j + 1) * step + step / 2],
        ];
        const cross: [number, number][] = [];
        for (let e = 0; e < 4; e++) {
          const a = c[e] - L, b = c[(e + 1) % 4] - L;
          if (a * b < 0) {
            const t = a / (a - b);
            cross.push([P[e][0] + t * (P[(e + 1) % 4][0] - P[e][0]), P[e][1] + t * (P[(e + 1) % 4][1] - P[e][1])]);
          }
        }
        if (cross.length >= 2) segs.push(`M${cross[0][0].toFixed(1)} ${cross[0][1].toFixed(1)}L${cross[1][0].toFixed(1)} ${cross[1][1].toFixed(1)}`);
        if (cross.length === 4) segs.push(`M${cross[2][0].toFixed(1)} ${cross[2][1].toFixed(1)}L${cross[3][0].toFixed(1)} ${cross[3][1].toFixed(1)}`);
      }
  }
  return segs.join("");
}

export function Equipotentials() {
  const [src, setSrc] = useState<Src>("dipole");
  const W = 640, H = 300;
  const V = (x: number, y: number) => {
    if (src === "uniform") return (x - W / 2) / 60;
    const r1 = Math.hypot(x - (src === "point" ? W / 2 : 220), y - H / 2) / 60;
    if (src === "point") return 1 / Math.max(r1, 0.05);
    const r2 = Math.hypot(x - 420, y - H / 2) / 60;
    return 1 / Math.max(r1, 0.05) - 1 / Math.max(r2, 0.05);
  };
  const levels = src === "uniform" ? [-4, -3, -2, -1, 0, 1, 2, 3, 4] : src === "point" ? [0.5, 0.75, 1, 1.5, 2.5] : [-2, -1, -0.5, -0.25, -0.1, 0, 0.1, 0.25, 0.5, 1, 2];
  const d = contours(V, levels, W, H);
  const words =
    src === "point"
      ? "Concentric spheres (circles here), closer together near the charge where the field is stronger."
      : src === "dipole"
        ? "Closed surfaces round each charge; the plane midway between them is at zero potential."
        : "Parallel planes perpendicular to the field, equally spaced because the field is uniform.";
  return (
    <div className="visual">
      <Choice label="Source" options={[["point", "Point charge"], ["dipole", "Dipole"], ["uniform", "Uniform field"]]} value={src} onChange={setSrc} />
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Equipotential lines for a ${src === "uniform" ? "uniform field" : src === "point" ? "point charge" : "dipole"}. ${words}`}>
        <path d={d} className="px-equi" />
        {src === "point" && <circle cx={W / 2} cy={H / 2} r={12} className="el-pos" />}
        {src === "dipole" && (
          <>
            <circle cx={220} cy={H / 2} r={12} className="el-pos" />
            <circle cx={420} cy={H / 2} r={12} className="el-neg" />
          </>
        )}
        {src === "uniform" && <text x={W - 20} y={30} className="v-label px-label" textAnchor="end">E →</text>}
      </svg>
      <p className="v-readout" aria-live="polite">
        {words} The field is always perpendicular to the equipotentials, pointing from high to low potential, so no work is done moving a charge along one.
      </p>
    </div>
  );
}

/* ---------- Internal resistance: terminal voltage and power ---------- */

export function InternalResistance() {
  const [R, setR] = useState(2);
  const E = 6, r = 1;
  const I = E / (R + r), Vt = E - I * r, P = I * I * R;
  const map = frame(320, 30, 290, 200, [0, 10], [0, 10]);
  const pts: [number, number][] = [];
  for (let k = 1; k <= 200; k++) {
    const x = k / 20;
    pts.push(map(x, (E / (x + r)) ** 2 * x));
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 640 280" role="img" aria-label={`A 6 V cell with 1 ohm internal resistance driving a ${R} ohm load: current ${I.toFixed(2)} A, terminal voltage ${Vt.toFixed(2)} V, power to the load ${P.toFixed(2)} W. The power is greatest when the load equals the internal resistance.`}>
        <rect x={40} y={80} width={220} height={120} className="px-faint-box" />
        <text x={150} y={70} className="v-label px-label" textAnchor="middle">ε = 6 V, r = 1 Ω</text>
        <text x={150} y={230} className="v-label px-label" textAnchor="middle">load R = {fmt(R)} Ω</text>
        <rect x={60} y={100} width={180 * (Vt / E)} height={34} className="px-bar-v" />
        <rect x={60 + 180 * (Vt / E)} y={100} width={180 * ((I * r) / E)} height={34} className="px-bar-lost" />
        <text x={64} y={160} className="v-label px-label">V = {fmt(Vt, 2)} V</text>
        <text x={64} y={190} className="v-label px-label">lost: Ir = {fmt(I * r, 2)} V</text>
        <line x1={320} y1={230} x2={610} y2={230} className="v-axis" />
        <line x1={320} y1={30} x2={320} y2={230} className="v-axis" />
        <path d={path(pts)} className="px-curve" />
        <circle cx={map(R, P)[0]} cy={map(R, P)[1]} r={7} className="px-dot" />
        <line x1={map(1, 0)[0]} y1={230} x2={map(1, 0)[0]} y2={map(1, 9)[1]} className="px-proj" />
        <text x={608} y={262} className="v-label px-label" textAnchor="end">R (Ω)</text>
        <text x={328} y={48} className="v-label px-label">P (W)</text>
      </svg>
      <div className="v-control">
        <Slider label={`Load resistance R: ${fmt(R)} Ω`} value={R} min={0.1} max={10} step={0.1} onChange={setR} />
      </div>
      <p className="v-readout" aria-live="polite">
        I = ε/(R + r) = <strong>{fmt(I, 2)} A</strong>; terminal voltage V = ε − Ir = <strong>{fmt(Vt, 2)} V</strong>; power to the load <strong>{fmt(P, 2)} W</strong>, greatest (9 W) when R = r = 1 Ω.
      </p>
    </div>
  );
}
