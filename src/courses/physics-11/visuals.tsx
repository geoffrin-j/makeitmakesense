import { useEffect, useId, useMemo, useRef, useState, type ComponentType } from "react";
import { MathTex } from "../../components/RichText";

/**
 * Visuals referenced by name from content files ({ type: "visual", visual: "bus-braking" }).
 * To add one: build a component here and register it in `visuals`.
 */

function BusBraking() {
  const [run, setRun] = useState(0);

  return (
    <div className="visual">
      <svg
        viewBox="0 0 640 200"
        role="img"
        aria-label="A bus drives to the right and brakes suddenly. The standing passenger inside tips forward."
        className={run ? "bus-scene is-playing" : "bus-scene"}
        key={run}
      >
        <line x1="0" y1="170" x2="640" y2="170" className="v-ground" />
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={i * 42} y1="184" x2={i * 42 + 20} y2="184" className="v-lane" />
        ))}
        <g className="bus">
          <rect x="10" y="62" width="230" height="92" rx="14" className="v-body" />
          <rect x="24" y="76" width="44" height="34" rx="5" className="v-window" />
          <rect x="78" y="76" width="44" height="34" rx="5" className="v-window" />
          <rect x="132" y="76" width="44" height="34" rx="5" className="v-window" />
          <rect x="186" y="76" width="40" height="34" rx="5" className="v-window" />
          <circle cx="60" cy="156" r="16" className="v-wheel" />
          <circle cx="190" cy="156" r="16" className="v-wheel" />
          <g className="passenger">
            <circle cx="148" cy="88" r="7" className="v-person-head" />
            <line x1="148" y1="95" x2="148" y2="124" className="v-person" />
            <line x1="148" y1="124" x2="141" y2="146" className="v-person" />
            <line x1="148" y1="124" x2="155" y2="146" className="v-person" />
            <line x1="148" y1="104" x2="138" y2="118" className="v-person" />
            <line x1="148" y1="104" x2="158" y2="118" className="v-person" />
          </g>
        </g>
      </svg>
      <button className="btn btn-quiet" onClick={() => setRun((r) => r + 1)}>
        {run ? "Play again" : "Play the animation"}
      </button>
    </div>
  );
}

/* ---------- Kepler's law of areas ---------- */

// Exaggerated ellipse (e = 0.6) so the change in speed is easy to see.
const KEP = { a: 200, b: 160, e: 0.6, cx: 300, cy: 180 };
const SUN = { x: KEP.cx + KEP.a * KEP.e, y: KEP.cy };
const MONTH = (2 * Math.PI) / 12;

/** Position on the orbit at mean anomaly M (time, as an angle), via Kepler's equation. */
function orbitPoint(M: number) {
  let E = M;
  for (let i = 0; i < 12; i++) E -= (E - KEP.e * Math.sin(E) - M) / (1 - KEP.e * Math.cos(E));
  return { x: KEP.cx + KEP.a * Math.cos(E), y: KEP.cy - KEP.b * Math.sin(E) };
}

function KeplerAreas() {
  const id = useId();
  const [t, setT] = useState(0);
  const M = (t / 360) * 2 * Math.PI;

  const { wedge, planet, areaPct, speed } = useMemo(() => {
    const arc = Array.from({ length: 41 }, (_, i) => orbitPoint(M - MONTH + (MONTH * i) / 40));
    const pts = [SUN, ...arc];
    let twice = 0;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      twice += p.x * q.y - q.x * p.y;
    });
    const planet = arc[arc.length - 1];
    const r = Math.hypot(planet.x - SUN.x, planet.y - SUN.y);
    // Vis-viva: v ∝ sqrt(2/r − 1/a). Compare with the slowest point, r = a(1 + e).
    const v = (rr: number) => Math.sqrt(2 / rr - 1 / KEP.a);
    return {
      wedge: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),
      planet,
      areaPct: (Math.abs(twice) / 2 / (Math.PI * KEP.a * KEP.b)) * 100,
      speed: v(r) / v(KEP.a * (1 + KEP.e)),
    };
  }, [M]);

  return (
    <div className="visual">
      <svg viewBox="0 0 600 360" role="img" aria-label="A planet on a stretched elliptical orbit around the Sun, with the area it sweeps in one month shaded.">
        <ellipse cx={KEP.cx} cy={KEP.cy} rx={KEP.a} ry={KEP.b} className="v-orbit" />
        <polygon points={wedge} className="v-sweep" />
        <circle cx={SUN.x} cy={SUN.y} r="14" className="v-sun" />
        <circle cx={planet.x} cy={planet.y} r="8" className="v-planet" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Move the planet along its orbit</label>
        <input id={id} type="range" min={0} max={359} value={t} onChange={(e) => setT(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Area swept in the last month: {areaPct.toFixed(1)}% of the ellipse. Speed: {speed.toFixed(1)} × its slowest.
      </p>
    </div>
  );
}

/* ---------- g against distance from the Earth's centre ---------- */

function GGraph() {
  const x0 = 60, y0 = 240, R = 125, H = 180;
  const sx = (r: number) => x0 + r * R;
  const sy = (g: number) => y0 - g * H;
  const outside = Array.from({ length: 61 }, (_, i) => 1 + (i * 3) / 60)
    .map((r) => `${sx(r).toFixed(1)},${sy(1 / (r * r)).toFixed(1)}`)
    .join(" ");
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label="Graph of g against distance from the Earth's centre. g rises in a straight line from zero at the centre to its largest value at the surface, then falls off as one over r squared.">
        <line x1={x0} y1={y0} x2={sx(3.9)} y2={y0} className="v-axis" />
        <line x1={x0} y1={y0} x2={x0} y2={sy(1.15)} className="v-axis" />
        <line x1={sx(1)} y1={y0} x2={sx(1)} y2={sy(1)} className="v-guide" />
        <polyline points={`${sx(0)},${sy(0)} ${sx(1)},${sy(1)}`} className="v-curve" />
        <polyline points={outside} className="v-curve" />
        <circle cx={sx(1)} cy={sy(1)} r="5" className="v-planet" />
        <text x={x0} y={y0 + 30} textAnchor="middle" className="v-label">centre</text>
        <text x={sx(1)} y={y0 + 30} textAnchor="middle" className="v-label">surface</text>
        <text x={sx(2)} y={y0 + 30} textAnchor="middle" className="v-label">2R</text>
        <text x={sx(3)} y={y0 + 30} textAnchor="middle" className="v-label">3R</text>
        <text x={x0 - 12} y={sy(1) + 7} textAnchor="end" className="v-label">g</text>
        <text x={x0 - 12} y={y0 + 7} textAnchor="end" className="v-label">0</text>
        <text x={sx(0.62)} y={sy(0.42)} className="v-label">inside</text>
        <text x={sx(1.75)} y={sy(1 / 3.06) - 16} className="v-label">outside</text>
        <text x={sx(2)} y={y0 + 70} textAnchor="middle" className="v-label">distance from the Earth's centre, r</text>
      </svg>
    </div>
  );
}

/* ---------- Newton's cannon ---------- */

// Units: Earth radius = 1, GM = 1. The launch point is drawn absurdly high (1.25 R)
// so the paths are visible. Speeds are shown scaled so that a circular orbit reads
// 7.9 km/s, matching the textbook; escape is then exactly √2 times that.
const LAUNCH_R = 1.25;
const V_CIRC = Math.sqrt(1 / LAUNCH_R);
const ESCAPE_KMS = 7.9 * Math.SQRT2;

type CannonResult = { points: string; outcome: string };

function fireCannon(kms: number): CannonResult {
  const ox = 300, oy = 250, scale = 100;
  let x = 0, y = LAUNCH_R, vx = (kms / 7.9) * V_CIRC, vy = 0;
  const dt = 0.003;
  const pts: string[] = [];
  let swept = 0;
  let prevAngle = Math.atan2(y, x);
  let outcome = "";
  for (let i = 0; i < 60000; i++) {
    if (i % 8 === 0) pts.push(`${(ox + x * scale).toFixed(1)},${(oy - y * scale).toFixed(1)}`);
    // Velocity Verlet with a = −r̂ / r².
    let r3 = Math.pow(x * x + y * y, 1.5);
    vx -= (x / r3) * dt * 0.5;
    vy -= (y / r3) * dt * 0.5;
    x += vx * dt;
    y += vy * dt;
    r3 = Math.pow(x * x + y * y, 1.5);
    vx -= (x / r3) * dt * 0.5;
    vy -= (y / r3) * dt * 0.5;

    const r = Math.hypot(x, y);
    const angle = Math.atan2(y, x);
    let d = angle - prevAngle;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    swept += d;
    prevAngle = angle;

    if (r < 1) {
      outcome = "Falls back to the ground.";
      break;
    }
    if (r > 3.2) {
      outcome = kms >= ESCAPE_KMS ? "Escapes, and never comes back." : "Leaves the picture, but will come back.";
      break;
    }
    if (Math.abs(swept) >= 2 * Math.PI) {
      outcome = Math.abs(kms - 7.9) < 0.15 ? "Circles the Earth." : "Goes round in an ellipse.";
      break;
    }
  }
  pts.push(`${(ox + x * scale).toFixed(1)},${(oy - y * scale).toFixed(1)}`);
  return { points: pts.join(" "), outcome };
}

function NewtonCannon() {
  const id = useId();
  const [kms, setKms] = useState(6);
  const { points, outcome } = useMemo(() => fireCannon(kms), [kms]);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 420" role="img" aria-label={`A cannon on a very tall mountain fires a ball sideways at ${kms.toFixed(1)} km/s. ${outcome}`}>
        <circle cx="300" cy="250" r="100" className="v-earth" />
        <polygon points="276,152 324,152 300,125" className="v-mountain" />
        <polyline points={points} className="v-path" />
        <circle cx="300" cy="125" r="5" className="v-planet" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Launch speed: {kms.toFixed(1)} km/s</label>
        <input id={id} type="range" min={4} max={12} step={0.1} value={kms} onChange={(e) => setKms(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">{outcome}</p>
    </div>
  );
}


/* ---------- Significant figure counter ---------- */

type DigitInfo = { ch: string; sig: boolean; why: string };

/** Classifies each digit of a plain decimal number (no exponent) by the NCERT rules. */
function classifyDigits(mantissa: string): DigitInfo[] {
  const hasDot = mantissa.includes(".");
  const chars = mantissa.split("");
  const digitIdx = chars.map((c, i) => (c === "." ? -1 : i)).filter((i) => i >= 0);
  const nonZero = digitIdx.filter((i) => chars[i] !== "0");
  const first = nonZero[0] ?? Infinity;
  const last = nonZero[nonZero.length - 1] ?? -Infinity;
  return chars.map((ch, i) => {
    if (ch === ".") return { ch, sig: false, why: "" };
    if (ch !== "0") return { ch, sig: true, why: "Non-zero digits are always significant." };
    if (i < first) return { ch, sig: false, why: "A leading zero only places the decimal point. Not significant." };
    if (i < last) return { ch, sig: true, why: "A zero between non-zero digits is significant." };
    return hasDot
      ? { ch, sig: true, why: "A trailing zero in a number with a decimal point is significant: it was measured." }
      : { ch, sig: false, why: "A trailing zero with no decimal point isn't counted. Use scientific notation to show it was measured." };
  });
}

const SIG_SAMPLES = ["2.308", "0.002308", "3.500", "12300", "4.700e3", "0.06900"];

function SigFigCounter() {
  const id = useId();
  const [value, setValue] = useState("0.002308");
  const [picked, setPicked] = useState<number | null>(null);
  const clean = value.trim();
  const [mantissa, exponent] = clean.split("e");
  const valid = /^(\d+\.?\d*|\.\d+)$/.test(mantissa ?? "") && (exponent === undefined || /^-?\d+$/.test(exponent));
  const digits = valid ? classifyDigits(mantissa) : [];
  const count = digits.filter((d) => d.sig).length;
  const show = (s: string) => {
    const [m, e] = s.split("e");
    return e ? `${m} × 10^${e}` : m;
  };

  return (
    <div className="visual">
      <div className="sf-samples" role="group" aria-label="Example numbers">
        {SIG_SAMPLES.map((s) => (
          <button
            key={s}
            className={`sf-sample ${s === value ? "is-on" : ""}`}
            aria-pressed={s === value}
            onClick={() => {
              setValue(s);
              setPicked(null);
            }}
          >
            {s.includes("e") ? <MathTex tex={`${s.split("e")[0]}\\times10^{${s.split("e")[1]}}`} /> : s}
          </button>
        ))}
      </div>
      <div className="v-control">
        <label htmlFor={id}>Or type a number (use e for powers of 10, like 4.700e3)</label>
        <input
          id={id}
          className="sf-input"
          inputMode="decimal"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setPicked(null);
          }}
        />
      </div>
      {valid ? (
        <>
          <div className="sf-digits" aria-label={`${show(clean)} has ${count} significant figures`}>
            {digits.map((d, i) =>
              d.ch === "." ? (
                <span key={i} className="sf-dot">.</span>
              ) : (
                <button
                  key={i}
                  className={`sf-digit ${d.sig ? "is-sig" : ""} ${picked === i ? "is-picked" : ""}`}
                  onClick={() => setPicked(i)}
                  aria-label={`${d.ch}: ${d.sig ? "significant" : "not significant"}`}
                >
                  {d.ch}
                </button>
              ),
            )}
            {exponent !== undefined && (
              <span className="sf-exp">
                <MathTex tex={`\\times 10^{${exponent}}`} />
              </span>
            )}
          </div>
          <p className="v-readout" aria-live="polite">
            <strong>
              {count} significant figure{count === 1 ? "" : "s"}.
            </strong>{" "}
            {picked !== null ? digits[picked].why : "Tap a digit to see why."}
          </p>
        </>
      ) : (
        <p className="v-readout" aria-live="polite">Type a number like 0.0450 or 6.02e23.</p>
      )}
    </div>
  );
}

/* ---------- Pendulum: find the powers by dimensions ---------- */

const POWERS = [-1, -0.5, 0, 0.5, 1];
const fmtPow = (p: number) => (p === 0.5 ? "\\tfrac{1}{2}" : p === -0.5 ? "-\\tfrac{1}{2}" : String(p));

function PowerPicker({ name, value, onChange }: { name: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="ds-row" role="group" aria-label={`Power of ${name}`}>
      <span className="ds-name">
        <MathTex tex={`${name}^{\\,?}`} />
      </span>
      {POWERS.map((p) => (
        <button key={p} className={`sf-sample ${p === value ? "is-on" : ""}`} aria-pressed={p === value} onClick={() => onChange(p)}>
          <MathTex tex={fmtPow(p)} />
        </button>
      ))}
    </div>
  );
}

function DimensionSolver() {
  const [x, setX] = useState(1);
  const [y, setY] = useState(0);
  const [z, setZ] = useState(1);
  const got = { M: z, L: x + y, T: -2 * y };
  const want = { M: 0, L: 0, T: 1 };
  const solved = got.M === want.M && got.L === want.L && got.T === want.T;
  const term = (b: string, p: number) => (p === 0 ? "" : p === 1 ? b : `${b}^{${fmtPow(p)}}`);
  const rhs = [term("l", x), term("g", y), term("m", z)].filter(Boolean).join("\\,") || "1";
  return (
    <div className="visual">
      <div className="ds-formula">
        <MathTex tex={`T = k\\,${rhs}`} block />
      </div>
      <PowerPicker name="l" value={x} onChange={setX} />
      <PowerPicker name="g" value={y} onChange={setY} />
      <PowerPicker name="m" value={z} onChange={setZ} />
      <table className="ds-table">
        <thead>
          <tr>
            <th scope="col">Power of</th>
            <th scope="col">Right side</th>
            <th scope="col">Needed for time</th>
          </tr>
        </thead>
        <tbody>
          {(["M", "L", "T"] as const).map((b) => (
            <tr key={b} className={got[b] === want[b] ? "is-match" : ""}>
              <th scope="row">{b}</th>
              <td>
                <MathTex tex={fmtPow(got[b])} />
              </td>
              <td>
                <MathTex tex={String(want[b])} />
                {got[b] === want[b] ? " ✓" : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="v-readout" aria-live="polite">
        {solved
          ? "All three match: T = k √(l/g). The mass has dropped out."
          : "Hint: m is the only thing with mass in it, and g is the only thing with time."}
      </p>
    </div>
  );
}

/* ---------- Shared: an arrow drawn in SVG ---------- */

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

/* ---------- Instantaneous velocity: chord to tangent ---------- */

const TS_STEPS = [2, 1, 0.5, 0.1, 0.01];

function TangentSlope() {
  const id = useId();
  const [i, setI] = useState(0);
  const dt = TS_STEPS[i];
  const pos = (t: number) => 0.08 * t ** 3;
  const sx = (t: number) => 60 + t * 85;
  const sy = (x: number) => 300 - x * 15;
  const curve = Array.from({ length: 61 }, (_, k) => k / 10)
    .map((t) => `${sx(t).toFixed(1)},${sy(pos(t)).toFixed(1)}`)
    .join(" ");
  const t1 = 4 - dt / 2, t2 = 4 + dt / 2;
  const slope = (pos(t2) - pos(t1)) / dt;
  const chordAt = (t: number) => pos(t1) + slope * (t - t1);
  const tanAt = (t: number) => pos(4) + 3.84 * (t - 4);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 360" role="img" aria-label={`Position–time graph of x = 0.08 t cubed. A chord between t = ${t1.toFixed(3)} s and ${t2.toFixed(3)} s has slope ${slope.toFixed(3)} metres per second, close to the tangent slope of 3.84 at t = 4 s.`}>
        <line x1={sx(0)} y1={sy(0)} x2={sx(6.1)} y2={sy(0)} className="v-axis" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(18)} className="v-axis" />
        <polyline points={curve} className="v-curve" />
        <line x1={sx(2.6)} y1={sy(tanAt(2.6))} x2={sx(5.6)} y2={sy(tanAt(5.6))} className="v-guide" />
        <line x1={sx(2.2)} y1={sy(chordAt(2.2))} x2={sx(5.8)} y2={sy(chordAt(5.8))} className="v-chord" />
        <circle cx={sx(t1)} cy={sy(pos(t1))} r="6" className="v-point" />
        <circle cx={sx(t2)} cy={sy(pos(t2))} r="6" className="v-point" />
        <circle cx={sx(4)} cy={sy(pos(4))} r="5" className="v-planet" />
        {[0, 2, 4, 6].map((t) => (
          <text key={t} x={sx(t)} y={sy(0) + 30} textAnchor="middle" className="v-label">{t}</text>
        ))}
        <text x={sx(6)} y={sy(0) - 12} textAnchor="end" className="v-label">t (s)</text>
        <text x={sx(0) + 12} y={sy(17)} className="v-label">x (m)</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Time interval Δt = {dt} s, centred on t = 4 s</label>
        <input id={id} type="range" min={0} max={TS_STEPS.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Average velocity (chord slope): <strong>{slope.toFixed(3)} m/s</strong>. Velocity at 4 s (tangent, dashed): 3.840 m/s.
      </p>
    </div>
  );
}

/* ---------- Adding two vectors ---------- */

function VectorAdd() {
  const id = useId();
  const [deg, setDeg] = useState(60);
  const A = 4, B = 3, k = 50;
  const th = (deg * Math.PI) / 180;
  const O = { x: 150, y: 250 };
  const Ah = { x: O.x + A * k, y: O.y };
  const Bv = { x: B * k * Math.cos(th), y: -B * k * Math.sin(th) };
  const Rh = { x: Ah.x + Bv.x, y: Ah.y + Bv.y };
  const R = Math.sqrt(A * A + B * B + 2 * A * B * Math.cos(th));
  const alpha = (Math.atan2(B * Math.sin(th), A + B * Math.cos(th)) * 180) / Math.PI;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 300" role="img" aria-label={`Vector A of 4 units and vector B of 3 units at ${deg} degrees. Their resultant is ${R.toFixed(2)} units.`}>
        <line x1={O.x + Bv.x} y1={O.y + Bv.y} x2={Rh.x} y2={Rh.y} className="v-guide" />
        <Arrow x1={O.x} y1={O.y} x2={O.x + Bv.x} y2={O.y + Bv.y} className="v-vec-ghost" />
        <Arrow x1={O.x} y1={O.y} x2={Ah.x} y2={Ah.y} className="v-vec-a" />
        <Arrow x1={Ah.x} y1={Ah.y} x2={Rh.x} y2={Rh.y} className="v-vec-b" />
        <Arrow x1={O.x} y1={O.y} x2={Rh.x} y2={Rh.y} className="v-vec-r" />
        <text x={(O.x + Ah.x) / 2} y={O.y + 32} textAnchor="middle" className="v-label">A = 4</text>
        <text x={Ah.x + Bv.x / 2 + 14} y={Ah.y + Bv.y / 2 + 6} className="v-label">B = 3</text>
        <text x={O.x + (Rh.x - O.x) / 2 - 18} y={O.y + (Rh.y - O.y) / 2 - 10} textAnchor="end" className="v-label v-label-strong">R</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Angle between A and B: {deg}°</label>
        <input id={id} type="range" min={0} max={180} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        R = √(A² + B² + 2AB cos θ) = <strong>{R.toFixed(2)}</strong>, at {alpha.toFixed(0)}° to A.
        {deg === 0 ? " Same direction: the largest sum, 7." : deg === 90 ? " Right angle: 5, as in a 3-4-5 triangle." : deg === 180 ? " Opposite: the smallest sum, 1." : ""}
      </p>
    </div>
  );
}

/* ---------- Projectile: launch angle explorer ---------- */

const PJ = { v0: 20, g: 9.8, ox: 40, oy: 280, k: 13 };

function projectilePath(deg: number) {
  const th = (deg * Math.PI) / 180;
  const T = (2 * PJ.v0 * Math.sin(th)) / PJ.g;
  const pts = Array.from({ length: 61 }, (_, i) => {
    const t = (T * i) / 60;
    const x = PJ.v0 * Math.cos(th) * t;
    const y = PJ.v0 * Math.sin(th) * t - 0.5 * PJ.g * t * t;
    return `${(PJ.ox + x * PJ.k).toFixed(1)},${(PJ.oy - y * PJ.k).toFixed(1)}`;
  });
  return {
    points: pts.join(" "),
    T,
    H: (PJ.v0 * Math.sin(th)) ** 2 / (2 * PJ.g),
    R: (PJ.v0 ** 2 * Math.sin(2 * th)) / PJ.g,
  };
}

function Projectile() {
  const id = useId();
  const [deg, setDeg] = useState(30);
  const main = useMemo(() => projectilePath(deg), [deg]);
  const twin = useMemo(() => projectilePath(90 - deg), [deg]);
  const apexX = PJ.ox + (main.R / 2) * PJ.k;
  const apexY = PJ.oy - main.H * PJ.k;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 320" role="img" aria-label={`Projectile launched at 20 metres per second at ${deg} degrees. Range ${main.R.toFixed(1)} m, maximum height ${main.H.toFixed(1)} m, flight time ${main.T.toFixed(2)} s.`}>
        <line x1={PJ.ox - 20} y1={PJ.oy} x2={580} y2={PJ.oy} className="v-ground" />
        {deg !== 45 && <polyline points={twin.points} className="v-path-ghost" />}
        <polyline points={main.points} className="v-path" />
        <line x1={apexX} y1={apexY} x2={apexX} y2={PJ.oy} className="v-guide" />
        <circle cx={PJ.ox} cy={PJ.oy} r="6" className="v-planet" />
        <circle cx={PJ.ox + main.R * PJ.k} cy={PJ.oy} r="6" className="v-planet" />
        <text x={PJ.ox + main.R * PJ.k} y={PJ.oy + 30} textAnchor="middle" className="v-label">{main.R.toFixed(1)} m</text>
        <text x={apexX + 10} y={Math.max(apexY - 10, 24)} className="v-label">{main.H.toFixed(1)} m high</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Launch angle: {deg}°</label>
        <input id={id} type="range" min={10} max={80} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Range <strong>{main.R.toFixed(1)} m</strong>, height {main.H.toFixed(1)} m, time {main.T.toFixed(2)} s.{" "}
        {deg === 45 ? "This is the maximum range, v₀²/g ≈ 40.8 m." : `Dashed: ${90 - deg}° lands at the same spot.`}
      </p>
    </div>
  );
}

/* ---------- Uniform circular motion: v and a around the circle ---------- */

function CircularMotion() {
  const id = useId();
  const [deg, setDeg] = useState(30);
  const C = { x: 300, y: 170 }, r = 140;
  const th = (deg * Math.PI) / 180;
  const P = { x: C.x + r * Math.cos(th), y: C.y - r * Math.sin(th) };
  // Anticlockwise motion: tangent direction is (−sin θ, −cos θ) in screen coordinates.
  const V = { x: P.x - 85 * Math.sin(th), y: P.y - 85 * Math.cos(th) };
  const Acc = { x: P.x + (C.x - P.x) * 0.62, y: P.y + (C.y - P.y) * 0.62 };
  return (
    <div className="visual">
      <svg viewBox="60 -30 480 400" role="img" aria-label="An object moving anticlockwise round a circle. Its velocity arrow is along the tangent and its acceleration arrow points to the centre.">
        <circle cx={C.x} cy={C.y} r={r} className="v-orbit" />
        <circle cx={C.x} cy={C.y} r="4" className="v-sun" />
        <Arrow x1={P.x} y1={P.y} x2={V.x} y2={V.y} className="v-vec-a" />
        <Arrow x1={P.x} y1={P.y} x2={Acc.x} y2={Acc.y} className="v-vec-r" />
        <circle cx={P.x} cy={P.y} r="9" className="v-planet" />
        <text x={V.x - 22 * Math.sin(th) + 4} y={V.y - 22 * Math.cos(th) + 8} textAnchor="middle" className="v-label v-label-strong">v</text>
        <text x={(P.x + Acc.x) / 2 + 18 * Math.sin(th)} y={(P.y + Acc.y) / 2 + 18 * Math.cos(th) + 8} textAnchor="middle" className="v-label v-label-strong">a</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Move the object round the circle</label>
        <input id={id} type="range" min={0} max={355} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Speed is the same everywhere. The velocity turns with the object, so it keeps changing; the acceleration (v²/R) always points to the centre.
      </p>
    </div>
  );
}

/* ---------- Friction: static rises to its limit, then kinetic ---------- */

const FR = { m: 5, g: 10, mus: 0.4, muk: 0.3 };

function FrictionGraph() {
  const id = useId();
  const [F, setF] = useState(10);
  const N = FR.m * FR.g;
  const lim = FR.mus * N, kin = FR.muk * N;
  const sliding = F > lim;
  const f = sliding ? kin : F;
  const sx = (v: number) => 70 + v * 16;
  const sy = (v: number) => 260 - v * 9;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`Friction against applied force. Applied ${F} newtons, friction ${f} newtons. ${sliding ? "The block slides." : "The block stays at rest."}`}>
        <line x1={sx(0)} y1={sy(0)} x2={sx(32)} y2={sy(0)} className="v-axis" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(25)} className="v-axis" />
        <polyline points={`${sx(0)},${sy(0)} ${sx(lim)},${sy(lim)}`} className="v-curve" />
        <line x1={sx(lim)} y1={sy(lim)} x2={sx(lim)} y2={sy(kin)} className="v-guide" />
        <polyline points={`${sx(lim)},${sy(kin)} ${sx(31)},${sy(kin)}`} className="v-curve" />
        <line x1={sx(F)} y1={sy(0)} x2={sx(F)} y2={sy(f)} className="v-guide" />
        <circle cx={sx(F)} cy={sy(f)} r="8" className="v-planet" />
        <text x={sx(lim)} y={sy(lim) - 14} textAnchor="middle" className="v-label">μₛN = {lim} N</text>
        <text x={sx(31)} y={sy(kin) - 14} textAnchor="end" className="v-label">μₖN = {kin} N</text>
        <text x={sx(16)} y={sy(0) + 36} textAnchor="middle" className="v-label">applied force (N)</text>
        <text x={sx(0) + 10} y={sy(24)} className="v-label">friction (N)</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Push on a 5 kg block (μₛ = 0.4, μₖ = 0.3): {F} N</label>
        <input id={id} type="range" min={0} max={30} step={1} value={F} onChange={(e) => setF(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {sliding
          ? `Sliding. Kinetic friction ${kin} N; net force ${F - kin} N gives a = ${((F - kin) / FR.m).toFixed(1)} m s⁻².`
          : F === lim
            ? `On the point of sliding: static friction is at its limit, ${lim} N.`
            : `At rest. Static friction matches your push: ${f} N.`}
      </p>
    </div>
  );
}

/* ---------- 1D elastic collision with a body at rest ---------- */

const CM_STEPS = [0.1, 0.25, 0.5, 1, 2, 4, 10, 100];

function Collision1D() {
  const id = useId();
  const [i, setI] = useState(3);
  const m1 = 1, m2 = CM_STEPS[i], u = 4;
  const v1 = ((m1 - m2) / (m1 + m2)) * u;
  const v2 = ((2 * m1) / (m1 + m2)) * u;
  const keShare = (0.5 * m2 * v2 * v2) / (0.5 * m1 * u * u);
  const k = 28; // px per m/s
  const r1 = 22, r2 = Math.min(22 + Math.cbrt(m2) * 14, 70);
  const row = (y: number, label: string, x1: number, vA: number, x2: number, vB: number) => (
    <g>
      <text x={20} y={y - r2 - 14} className="v-label">{label}</text>
      <line x1={20} y1={y + r2 + 6} x2={580} y2={y + r2 + 6} className="v-ground" />
      <circle cx={x1} cy={y + r2 - r1} r={r1} className="v-ball-a" />
      <circle cx={x2} cy={y} r={r2} className="v-ball-b" />
      {Math.abs(vA) > 0.05 && <Arrow x1={x1} y1={y + r2 - r1} x2={x1 + vA * k} y2={y + r2 - r1} className="v-vec-a" />}
      {Math.abs(vB) > 0.05 && <Arrow x1={x2} y1={y} x2={x2 + vB * k} y2={y} className="v-vec-r" />}
    </g>
  );
  return (
    <div className="visual">
      <svg viewBox="0 0 600 380" role="img" aria-label={`A 1 kilogram ball at 4 metres per second hits a ${m2} kilogram ball at rest. Afterwards: ${v1.toFixed(2)} and ${v2.toFixed(2)} metres per second.`}>
        {row(110, "Before", 150, u, 330, 0)}
        {row(290, "After", 200, v1, 330, v2)}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Target mass m₂ = {m2} kg (moving ball: 1 kg at 4 m/s)</label>
        <input id={id} type="range" min={0} max={CM_STEPS.length - 1} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        After: <strong>v₁ = {v1.toFixed(2)} m/s</strong>, <strong>v₂ = {v2.toFixed(2)} m/s</strong>. The target gets {(keShare * 100).toFixed(0)}% of the kinetic energy.
        {m2 === 1 ? " Equal masses swap velocities." : m2 > 1 ? " The lighter ball bounces back." : " The heavier ball keeps going forward."}
      </p>
    </div>
  );
}

/* ---------- See-saw: principle of moments ---------- */

function LeverBalance() {
  const id = useId();
  const [d, setD] = useState(1.5);
  const heavy = { m: 40, d: 1 }, light = 20;
  const left = heavy.m * heavy.d, right = light * d;
  const diff = right - left;
  const tilt = Math.max(-12, Math.min(12, diff / 2)); // degrees, for show only
  const P = { x: 300, y: 200 }, k = 100;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 300" role="img" aria-label={`See-saw. 40 kilogram child 1 metre left of the pivot; 20 kilogram child ${d} metres right. ${diff === 0 ? "Balanced." : diff > 0 ? "Tips right." : "Tips left."}`}>
        <polygon points={`${P.x - 30},${P.y + 70} ${P.x + 30},${P.y + 70} ${P.x},${P.y + 4}`} className="v-mountain" />
        <g transform={`rotate(${tilt} ${P.x} ${P.y})`}>
          <rect x={P.x - 260} y={P.y - 6} width={520} height={12} rx={6} className="v-beam" />
          <circle cx={P.x - heavy.d * k} cy={P.y - 34} r={28} className="v-ball-b" />
          <text x={P.x - heavy.d * k} y={P.y - 26} textAnchor="middle" className="v-label v-label-strong">40</text>
          <circle cx={P.x + d * k} cy={P.y - 26} r={20} className="v-ball-a" />
          <text x={P.x + d * k} y={P.y - 60} textAnchor="middle" className="v-label v-label-strong">20</text>
        </g>
        <text x={P.x - 150} y={40} textAnchor="middle" className="v-label">40 × 1 = {left} kg m</text>
        <text x={P.x + 150} y={40} textAnchor="middle" className="v-label">20 × {d} = {right} kg m</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>20 kg child's distance from the pivot: {d} m</label>
        <input id={id} type="range" min={0.5} max={2.5} step={0.25} value={d} onChange={(e) => setD(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {diff === 0
          ? "Balanced: the moments are equal, so the net torque is zero."
          : diff > 0
            ? "The lighter child's moment is bigger: the see-saw tips their way."
            : "The heavier child's moment is bigger: the see-saw tips their way."}
      </p>
    </div>
  );
}

/* ---------- Spinning skater: L = Iω stays fixed ---------- */

function SkaterSpin() {
  const id = useId();
  const [reach, setReach] = useState(100); // arm length, % of full stretch
  const I = 1 + 2 * (reach / 100) ** 2; // body + arms (arbitrary units), I = 3 arms out
  const L = 3 * 2; // fixed: 2 rev/s with arms fully out
  const omega = L / I;
  const C = { x: 300, y: 150 };
  const arm = 30 + 110 * (reach / 100);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 300" role="img" aria-label={`A spinning dancer seen from above with arms ${reach}% stretched, turning at ${omega.toFixed(1)} revolutions per second.`}>
        <circle cx={C.x} cy={C.y} r={arm + 16} className="v-orbit" />
        <line x1={C.x - arm} y1={C.y} x2={C.x + arm} y2={C.y} className="v-arm" />
        <circle cx={C.x - arm} cy={C.y} r={10} className="v-planet" />
        <circle cx={C.x + arm} cy={C.y} r={10} className="v-planet" />
        <circle cx={C.x} cy={C.y} r={30} className="v-ball-b" />
        <path d={`M ${C.x + arm + 16} ${C.y - 30} A ${arm + 16} ${arm + 16} 0 0 0 ${C.x + 30} ${C.y - arm - 12}`} className="v-spin-arrow" />
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Arms: {reach === 100 ? "fully out" : reach === 0 ? "pulled in" : `${reach}% out`}</label>
        <input id={id} type="range" min={0} max={100} step={10} value={reach} onChange={(e) => setReach(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Moment of inertia: <strong>{I.toFixed(2)}</strong> units. Spin: <strong>{omega.toFixed(1)} rev/s</strong>. Angular momentum Iω stays at {L.toFixed(1)}.
      </p>
    </div>
  );
}


/* ---------- Stress–strain curve of a metal wire ---------- */

const SS = { A: 0.12, B: 0.18, D: 0.75, E: 0.95, sA: 0.55 };
function ssStress(e: number): number {
  if (e <= SS.A) return (SS.sA * e) / SS.A;
  if (e <= SS.B) return SS.sA + 0.07 * Math.sin((((e - SS.A) / (SS.B - SS.A)) * Math.PI) / 2);
  if (e <= SS.D) return 0.62 + 0.33 * Math.sin((((e - SS.B) / (SS.D - SS.B)) * Math.PI) / 2);
  return 0.95 - 0.15 * ((e - SS.D) / (SS.E - SS.D)) ** 2;
}

function StressStrainCurve() {
  const id = useId();
  const [e, setE] = useState(0.08);
  const sx = (v: number) => 70 + v * 500;
  const sy = (v: number) => 290 - v * 250;
  const pts = (from: number, to: number) => {
    const out: string[] = [];
    for (let x = from; x <= to + 1e-9; x += 0.005) out.push(`${sx(x).toFixed(1)},${sy(ssStress(x)).toFixed(1)}`);
    return out.join(" ");
  };
  const s = ssStress(e);
  const slope = SS.sA / SS.A;
  const set = Math.max(0, e - s / slope);
  const plastic = e > SS.B;
  const mark = (v: number, label: string, dx = 0, dy = -16) => (
    <g>
      <circle cx={sx(v)} cy={sy(ssStress(v))} r="5" className="v-sun" />
      <text x={sx(v) + dx} y={sy(ssStress(v)) + dy} textAnchor="middle" className="v-label-strong">{label}</text>
    </g>
  );
  const region =
    e <= SS.A
      ? "O to A: proportional region. Hooke's law holds, and the wire returns to its original length when unloaded."
      : e <= SS.B
        ? "A to B: stress is no longer proportional to strain, but the wire is still elastic. B is the yield point (elastic limit)."
        : e < SS.D
          ? "B to D: plastic region. Unload now and the wire comes back along the dashed line, parallel to OA. It ends with strain left over: a permanent set."
          : e < SS.E
            ? "Past D, the ultimate tensile strength: the wire thins (necks), and stretches further even under a smaller force."
            : "E: fracture. The wire breaks.";
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`Stress–strain curve of a metal. ${region}`}>
        <line x1={sx(0)} y1={sy(0)} x2={sx(1.02)} y2={sy(0)} className="v-axis" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(1.08)} className="v-axis" />
        <polyline points={pts(0, SS.E)} className="v-path-ghost" />
        <polyline points={pts(0, Math.min(e, SS.E))} className="v-curve" />
        {plastic && <line x1={sx(e)} y1={sy(s)} x2={sx(set)} y2={sy(0)} className="v-unload" />}
        {mark(SS.A, "A", -14, -10)}
        {mark(SS.B, "B", -6, -16)}
        {mark(SS.D, "D")}
        {mark(SS.E, "E", 14, -10)}
        <text x={sx(0) - 14} y={sy(0) + 8} textAnchor="end" className="v-label">O</text>
        {e < SS.E && <circle cx={sx(e)} cy={sy(s)} r="9" className="v-planet" />}
        <text x={sx(1.0)} y={sy(0) + 34} textAnchor="end" className="v-label">strain →</text>
        <text x={sx(0) + 12} y={sy(1.04)} className="v-label">stress ↑</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Stretch the wire (strain)</label>
        <input id={id} type="range" min={0} max={SS.E} step={0.01} value={e} onChange={(ev) => setE(Number(ev.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">{region}</p>
    </div>
  );
}


/* ---------- Venturi tube: Bernoulli in a horizontal pipe ---------- */

function Venturi() {
  const id = useId();
  const [ratio, setRatio] = useState(0.6); // narrow area / wide area
  const v1 = 1.5;
  const v2 = v1 / ratio;
  const drop = (v2 * v2 - v1 * v1) / (2 * 9.8); // metres of water
  const base = 0.62; // height of water in the wide-section tube, metres
  const pxPerM = 230;
  const pipeY = 250, wideH = 64, narrowH = wideH * ratio;
  const x0 = 30, x1 = 210, x2 = 260, x3 = 340, x4 = 390, x5 = 570;
  const top = (h: number) => pipeY - h / 2;
  const bot = (h: number) => pipeY + h / 2;
  const tube = (x: number, h: number, hNarrow: number) => {
    const yTop = top(hNarrow);
    const level = yTop - h * pxPerM;
    return (
      <g>
        <rect x={x - 9} y={yTop - base * pxPerM - 30} width={18} height={base * pxPerM + 30} className="v-tube" />
        <rect x={x - 7} y={level} width={14} height={yTop - level} className="v-water-col" />
        <line x1={x - 16} y1={level} x2={x + 16} y2={level} className="v-level" />
      </g>
    );
  };
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`Water flows through a horizontal pipe that narrows to ${Math.round(ratio * 100)} percent of its area. Speed rises from ${v1} to ${v2.toFixed(1)} metres per second and the pressure tube over the narrow part reads ${(drop * 100).toFixed(0)} centimetres lower.`}>
        <path
          d={`M${x0},${top(wideH)} L${x1},${top(wideH)} L${x2},${top(narrowH)} L${x3},${top(narrowH)} L${x4},${top(wideH)} L${x5},${top(wideH)} L${x5},${bot(wideH)} L${x4},${bot(wideH)} L${x3},${bot(narrowH)} L${x2},${bot(narrowH)} L${x1},${bot(wideH)} L${x0},${bot(wideH)} Z`}
          className="v-water"
        />
        <path d={`M${x0},${top(wideH)} L${x1},${top(wideH)} L${x2},${top(narrowH)} L${x3},${top(narrowH)} L${x4},${top(wideH)} L${x5},${top(wideH)}`} className="v-axis" />
        <path d={`M${x0},${bot(wideH)} L${x1},${bot(wideH)} L${x2},${bot(narrowH)} L${x3},${bot(narrowH)} L${x4},${bot(wideH)} L${x5},${bot(wideH)}`} className="v-axis" />
        {tube(120, base, wideH)}
        {tube(300, Math.max(0, base - drop), narrowH)}
        <Arrow x1={70} y1={pipeY} x2={70 + v1 * 30} y2={pipeY} className="v-vec-a" />
        <Arrow x1={300 - v2 * 15} y1={pipeY} x2={300 + v2 * 15} y2={pipeY} className="v-vec-a" />
        <text x={150} y={pipeY + 4} className="v-label-strong">{v1.toFixed(1)} m/s</text>
        <text x={300} y={bot(narrowH) + 34} textAnchor="middle" className="v-label-strong">{v2.toFixed(1)} m/s</text>
        {drop > 0.005 && (
          <text x={330} y={top(narrowH) - (base - drop / 2) * pxPerM} className="v-label">↓ {(drop * 100).toFixed(0)} cm</text>
        )}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Narrow part: {Math.round(ratio * 100)}% of the wide area</label>
        <input id={id} type="range" min={0.45} max={1} step={0.05} value={ratio} onChange={(e) => setRatio(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {ratio === 1
          ? "Same width all along: same speed, same pressure, so both tubes read the same."
          : `Continuity: the water speeds up from ${v1.toFixed(1)} to ${v2.toFixed(1)} m/s. Bernoulli: the pressure drops by ½ρ(v₂² − v₁²) = ${Math.round(500 * (v2 * v2 - v1 * v1))} Pa, so its tube reads ${(drop * 100).toFixed(0)} cm lower.`}
      </p>
    </div>
  );
}


/* ---------- Heating curve: 100 g of ice at −20 °C to steam ---------- */

// Heat (J) needed for each stage, for m = 0.10 kg.
const HC = [
  { q: 0.1 * 2100 * 20, from: -20, to: 0, label: "Ice warms up" },
  { q: 0.1 * 3.33e5, from: 0, to: 0, label: "Ice melts at 0 °C (latent heat of fusion)" },
  { q: 0.1 * 4186 * 100, from: 0, to: 100, label: "Water warms up" },
  { q: 0.1 * 22.6e5, from: 100, to: 100, label: "Water boils at 100 °C (latent heat of vaporisation)" },
  { q: 0.1 * 2010 * 20, from: 100, to: 120, label: "Steam warms up" },
];
const HC_TOTAL = HC.reduce((a, s) => a + s.q, 0);

function heatingState(Q: number) {
  let left = Q;
  for (const s of HC) {
    if (left <= s.q) return { T: s.from + ((s.to - s.from) * left) / s.q, stage: s };
    left -= s.q;
  }
  const last = HC[HC.length - 1];
  return { T: last.to, stage: last };
}

function HeatingCurve() {
  const id = useId();
  const [kJ, setKJ] = useState(20);
  const Q = kJ * 1000;
  const sx = (q: number) => 70 + (q / HC_TOTAL) * 500;
  const sy = (t: number) => 280 - ((t + 20) / 140) * 240;
  const corners: string[] = [];
  let acc = 0;
  corners.push(`${sx(0)},${sy(-20)}`);
  for (const s of HC) {
    acc += s.q;
    corners.push(`${sx(acc)},${sy(s.to)}`);
  }
  const done: string[] = [`${sx(0)},${sy(-20)}`];
  acc = 0;
  for (const s of HC) {
    if (acc + s.q >= Q) break;
    acc += s.q;
    done.push(`${sx(acc)},${sy(s.to)}`);
  }
  const { T, stage } = heatingState(Q);
  done.push(`${sx(Q)},${sy(T)}`);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 330" role="img" aria-label={`Heating curve. After ${kJ} kilojoules the temperature is ${T.toFixed(0)} degrees Celsius. ${stage.label}.`}>
        <line x1={sx(0)} y1={sy(-20)} x2={sx(HC_TOTAL) + 10} y2={sy(-20)} className="v-axis" />
        <line x1={sx(0)} y1={sy(-20)} x2={sx(0)} y2={sy(122)} className="v-axis" />
        {[0, 100].map((t) => (
          <g key={t}>
            <line x1={sx(0)} y1={sy(t)} x2={sx(HC_TOTAL)} y2={sy(t)} className="v-guide" />
            <text x={sx(0) - 10} y={sy(t) + 7} textAnchor="end" className="v-label">{t}°</text>
          </g>
        ))}
        <polyline points={corners.join(" ")} className="v-path-ghost" />
        <polyline points={done.join(" ")} className="v-curve" />
        <circle cx={sx(Q)} cy={sy(T)} r="9" className="v-planet" />
        <text x={sx(HC_TOTAL)} y={sy(-20) + 34} textAnchor="end" className="v-label">heat added →</text>
        <text x={sx(0) + 12} y={sy(118)} className="v-label">temperature (°C)</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Heat added to 100 g of ice at −20 °C: {kJ} kJ</label>
        <input id={id} type="range" min={0} max={Math.floor(HC_TOTAL / 1000)} step={1} value={kJ} onChange={(e) => setKJ(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        <strong>{T.toFixed(0)} °C.</strong> {stage.label}.
      </p>
    </div>
  );
}


/* ---------- PV diagram: four processes from one starting state ---------- */

type PVKind = "isothermal" | "adiabatic" | "isobaric" | "isochoric";
const PV_KINDS: PVKind[] = ["isothermal", "adiabatic", "isobaric", "isochoric"];
// Air (γ = 1.4) starting at 200 kPa, 10 L, 300 K. Work in J = kPa × L.
const PV0 = { P: 200, V: 10, T: 300, g: 1.4 };
const pvPath = (k: PVKind): [number, number][] => {
  const pts: [number, number][] = [];
  if (k === "isochoric") return [[10, 200], [10, 300]];
  for (let V = 10; V <= 20.001; V += 0.25) {
    const P = k === "isothermal" ? (PV0.P * PV0.V) / V : k === "adiabatic" ? PV0.P * (PV0.V / V) ** PV0.g : PV0.P;
    pts.push([V, P]);
  }
  return pts;
};
const PV_RESULT: Record<PVKind, { W: number; dU: number; Q: number; T: number; note: string }> = {
  isothermal: { W: 2000 * Math.log(2), dU: 0, Q: 2000 * Math.log(2), T: 300, note: "Temperature fixed, so ΔU = 0: all the heat absorbed becomes work." },
  adiabatic: { W: (2000 - 200 * 0.5 ** 1.4 * 20) / 0.4, dU: -(2000 - 200 * 0.5 ** 1.4 * 20) / 0.4, Q: 0, T: 300 * 0.5 ** 0.4, note: "No heat flows, so the work comes out of internal energy and the gas cools." },
  isobaric: { W: 2000, dU: 5000, Q: 7000, T: 600, note: "Pressure fixed: heat goes partly into work (PΔV) and partly into internal energy." },
  isochoric: { W: 0, dU: 2500, Q: 2500, T: 450, note: "Volume fixed, so no work: all the heat raises the internal energy." },
};

function PVProcesses() {
  const [k, setK] = useState<PVKind>("isothermal");
  const sx = (V: number) => 70 + V * 20;
  const sy = (P: number) => 290 - P * 0.75;
  const path = pvPath(k);
  const line = path.map(([V, P]) => `${sx(V)},${sy(P)}`).join(" ");
  const area = k === "isochoric" ? "" : `${sx(10)},${sy(0)} ${line} ${sx(20)},${sy(0)}`;
  const iso = pvPath("isothermal").map(([V, P]) => `${sx(V)},${sy(P)}`).join(" ");
  const r = PV_RESULT[k];
  const [Vend, Pend] = path[path.length - 1];
  const fmt = (x: number) => `${x > 0.5 ? "+" : ""}${Math.round(x)} J`;
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`PV diagram, ${k} process. Work ${Math.round(r.W)} joules, change in internal energy ${Math.round(r.dU)} joules, heat ${Math.round(r.Q)} joules.`}>
        <line x1={sx(0)} y1={sy(0)} x2={sx(25)} y2={sy(0)} className="v-axis" />
        <line x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(320)} className="v-axis" />
        {area && <polygon points={area} className="v-sweep" />}
        {k !== "isothermal" && <polyline points={iso} className="v-path-ghost" />}
        <polyline points={line} className="v-curve" />
        <circle cx={sx(10)} cy={sy(200)} r="7" className="v-sun" />
        <circle cx={sx(Vend)} cy={sy(Pend)} r="8" className="v-planet" />
        {[10, 20].map((V) => (
          <text key={V} x={sx(V)} y={sy(0) + 28} textAnchor="middle" className="v-label">{V} L</text>
        ))}
        {[100, 200, 300].map((P) => (
          <text key={P} x={sx(0) - 10} y={sy(P) + 7} textAnchor="end" className="v-label">{P}</text>
        ))}
        <text x={sx(25)} y={sy(0) - 12} textAnchor="end" className="v-label">V</text>
        <text x={sx(0) + 12} y={sy(318)} className="v-label">P (kPa)</text>
      </svg>
      <div className="sf-samples" role="group" aria-label="Process">
        {PV_KINDS.map((x) => (
          <button key={x} type="button" className={`sf-sample ${x === k ? "is-on" : ""}`} aria-pressed={x === k} onClick={() => setK(x)}>
            {x[0].toUpperCase() + x.slice(1)}
          </button>
        ))}
      </div>
      <p className="v-readout" aria-live="polite">
        Work by gas <strong>{fmt(r.W)}</strong>, ΔU <strong>{fmt(r.dU)}</strong>, heat in <strong>{fmt(r.Q)}</strong>; final T ≈ {Math.round(r.T)} K. {r.note}
      </p>
    </div>
  );
}


/* ---------- SHM as the projection of uniform circular motion ---------- */

function ShmCircle() {
  const id = useId();
  const [deg, setDeg] = useState(60);
  const th = (deg * Math.PI) / 180;
  const C = { x: 140, y: 170 }, R = 110;
  const P = { x: C.x + R * Math.cos(th), y: C.y - R * Math.sin(th) };
  const g0 = 290, gw = 280; // graph x-range for one full cycle
  const gx = (a: number) => g0 + (a / (2 * Math.PI)) * gw;
  const wave: string[] = [];
  for (let a = 0; a <= 2 * Math.PI + 1e-6; a += Math.PI / 60) wave.push(`${gx(a).toFixed(1)},${(C.y - R * Math.sin(a)).toFixed(1)}`);
  const done: string[] = [];
  for (let a = 0; a <= th + 1e-6; a += Math.PI / 60) done.push(`${gx(a).toFixed(1)},${(C.y - R * Math.sin(a)).toFixed(1)}`);
  done.push(`${gx(th)},${P.y}`);
  const x = Math.sin(th), v = Math.cos(th), acc = -Math.sin(th);
  const f = (n: number) => (Math.abs(n) < 0.005 ? "0" : `${n > 0 ? "+" : "−"}${Math.abs(n).toFixed(2)}`);
  return (
    <div className="visual">
      <svg viewBox="0 0 600 340" role="img" aria-label={`Reference particle at ${deg} degrees. Its shadow is at ${x.toFixed(2)} times the amplitude.`}>
        <circle cx={C.x} cy={C.y} r={R} className="v-orbit" />
        <line x1={C.x} y1={C.y - R - 8} x2={C.x} y2={C.y + R + 8} className="v-axis" />
        <line x1={C.x} y1={C.y} x2={P.x} y2={P.y} className="v-guide" />
        <line x1={P.x} y1={P.y} x2={gx(th)} y2={P.y} className="v-guide" />
        <line x1={g0} y1={C.y} x2={g0 + gw + 10} y2={C.y} className="v-axis" />
        <polyline points={wave.join(" ")} className="v-path-ghost" />
        <polyline points={done.join(" ")} className="v-curve" />
        <circle cx={P.x} cy={P.y} r="9" className="v-sun" />
        <circle cx={C.x} cy={P.y} r="10" className="v-planet" />
        <circle cx={gx(th)} cy={P.y} r="6" className="v-planet" />
        <text x={C.x + 10} y={C.y - R - 14} className="v-label">+A</text>
        <text x={C.x + 10} y={C.y + R + 32} className="v-label">−A</text>
        <text x={g0 + gw + 6} y={C.y + 30} textAnchor="end" className="v-label">time →</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Phase ωt = {deg}°</label>
        <input id={id} type="range" min={0} max={360} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Shadow: displacement <strong>{f(x)}A</strong>, velocity <strong>{f(v)}ωA</strong>, acceleration <strong>{f(acc)}ω²A</strong>.
        {Math.abs(x) > 0.995 ? " At an extreme: momentarily at rest, largest acceleration." : Math.abs(x) < 0.005 ? " At the centre: fastest, zero acceleration." : ""}
      </p>
    </div>
  );
}


/* ---------- Standing waves: strings and pipes ---------- */

type SWKind = "string" | "open" | "closed";
const SW_LABEL: Record<SWKind, string> = { string: "String, both ends fixed", open: "Pipe, both ends open", closed: "Pipe, one end closed" };

function StandingWave() {
  const id = useId();
  const [kind, setKind] = useState<SWKind>("string");
  const [n, setN] = useState(2);
  const x0 = 60, L = 480, cy = 160, amp = 70;
  // Displacement amplitude along the length (0 at left, 1 at right).
  const harmonic = kind === "closed" ? 2 * n - 1 : n;
  const shape = (u: number) =>
    kind === "string" ? Math.sin(n * Math.PI * u) : kind === "open" ? Math.cos(n * Math.PI * u) : Math.sin(((2 * n - 1) * Math.PI * u) / 2);
  const env = (sign: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      pts.push(`${(x0 + u * L).toFixed(1)},${(cy - sign * amp * shape(u)).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  // Nodes and antinodes, found from the shape.
  const marks: { u: number; t: "N" | "A" }[] = [];
  for (let i = 0; i <= 480; i++) {
    const u = i / 480, v = Math.abs(shape(u));
    if (v < 0.0066) marks.push({ u, t: "N" });
    if (v > 0.99995) marks.push({ u, t: "A" });
  }
  const dedup = marks.filter((m, i) => i === 0 || Math.abs(m.u - marks[i - 1].u) > 0.02 || m.t !== marks[i - 1].t);
  const freq = kind === "closed" ? `${harmonic}v/4L` : `${harmonic}v/2L`;
  const lam = kind === "closed" ? `4L/${harmonic}` : `2L/${harmonic}`;
  const isPipe = kind !== "string";
  return (
    <div className="visual">
      <svg viewBox="0 0 600 300" role="img" aria-label={`${SW_LABEL[kind]}, harmonic ${harmonic}. Frequency ${freq}.`}>
        {isPipe ? (
          <g>
            <line x1={x0} y1={cy - amp - 16} x2={x0 + L} y2={cy - amp - 16} className="v-axis" />
            <line x1={x0} y1={cy + amp + 16} x2={x0 + L} y2={cy + amp + 16} className="v-axis" />
            {kind === "closed" && <line x1={x0} y1={cy - amp - 16} x2={x0} y2={cy + amp + 16} className="v-wall" />}
          </g>
        ) : (
          <g>
            <line x1={x0} y1={cy - 40} x2={x0} y2={cy + 40} className="v-wall" />
            <line x1={x0 + L} y1={cy - 40} x2={x0 + L} y2={cy + 40} className="v-wall" />
          </g>
        )}
        <line x1={x0} y1={cy} x2={x0 + L} y2={cy} className="v-guide" />
        <polyline points={env(1)} className="v-curve" />
        <polyline points={env(-1)} className="v-path-ghost" />
        {dedup.map((m, i) => (
          <text key={i} x={x0 + m.u * L} y={cy + amp + 52} textAnchor="middle" className={m.t === "N" ? "v-label-strong" : "v-label"}>
            {m.t}
          </text>
        ))}
      </svg>
      <div className="sf-samples" role="group" aria-label="System">
        {(Object.keys(SW_LABEL) as SWKind[]).map((k) => (
          <button key={k} type="button" className={`sf-sample ${k === kind ? "is-on" : ""}`} aria-pressed={k === kind} onClick={() => setKind(k)}>
            {SW_LABEL[k]}
          </button>
        ))}
      </div>
      <div className="v-control">
        <label htmlFor={id}>Mode number: {n}</label>
        <input id={id} type="range" min={1} max={4} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        {kind === "closed" ? `Harmonic ${harmonic} (odd harmonics only).` : `Harmonic ${harmonic}.`} λ = {lam}, frequency ν = <strong>{freq}</strong>.
        {isPipe ? " For air, N and A refer to displacement: closed end N, open end A." : " Both fixed ends are nodes."}
      </p>
    </div>
  );
}


/* ---------- Shared: animation clock that respects reduced motion ---------- */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

/** Seconds since mount, updated every frame. Frozen at 0 when reduced motion is on. */
function useClock(): number {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return t;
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

/* ---------- Kinetic theory: gas molecules in a box ---------- */

const GAS_N = 24;
function GasBox() {
  const id = useId();
  const reduce = useReducedMotion();
  const [T, setT] = useState(300);
  const box = { x: 40, y: 30, w: 360, h: 240 };
  const mol = useRef(
    Array.from({ length: GAS_N }, () => {
      const a = Math.random() * 2 * Math.PI;
      const s = 0.6 + Math.random() * 0.8;
      return { x: box.x + 10 + Math.random() * (box.w - 20), y: box.y + 10 + Math.random() * (box.h - 20), vx: Math.cos(a) * s, vy: Math.sin(a) * s };
    }),
  );
  const hits = useRef<number[]>([]);
  const [, force] = useState(0);
  const speed = useRef(1);
  speed.current = Math.sqrt(T / 300);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 260 * speed.current * dt;
      for (const m of mol.current) {
        m.x += m.vx * k;
        m.y += m.vy * k;
        if (m.x < box.x + 6) { m.x = box.x + 6; m.vx = Math.abs(m.vx); }
        if (m.x > box.x + box.w - 6) { m.x = box.x + box.w - 6; m.vx = -Math.abs(m.vx); hits.current.push(now); }
        if (m.y < box.y + 6) { m.y = box.y + 6; m.vy = Math.abs(m.vy); }
        if (m.y > box.y + box.h - 6) { m.y = box.y + box.h - 6; m.vy = -Math.abs(m.vy); }
      }
      hits.current = hits.current.filter((h) => now - h < 2000);
      force((n) => n + 1);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  const vrms = Math.sqrt((3 * 8.31 * T) / 0.028);
  const pRatio = T / 300;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 300" role="img" aria-label={`Nitrogen molecules bouncing in a box at ${T} kelvin. Root mean square speed about ${Math.round(vrms)} metres per second.`}>
        <rect x={box.x} y={box.y} width={box.w} height={box.h} className="v-tube" />
        <line x1={box.x + box.w} y1={box.y} x2={box.x + box.w} y2={box.y + box.h} className="v-wall" />
        {mol.current.map((m, i) => (
          <circle key={i} cx={m.x} cy={m.y} r={6} className={i === 0 ? "v-ball-a" : "v-ball-b"} />
        ))}
        <text x={box.x + box.w + 8} y={box.y + box.h / 2} className="v-label" transform={`rotate(90 ${box.x + box.w + 8} ${box.y + box.h / 2})`} textAnchor="middle">
          wall
        </text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Temperature: {T} K</label>
        <input id={id} type="range" min={100} max={900} step={50} value={T} onChange={(e) => setT(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        v<sub>rms</sub> for nitrogen ≈ <strong>{Math.round(vrms)} m/s</strong>. Same molecules, same box: pressure is{" "}
        <strong>{pRatio.toFixed(1)}×</strong> its 300 K value, because each hit is harder <em>and</em> hits are more frequent.
        {!reduce && ` Hits on the right wall in the last 2 s: ${hits.current.length}.`}
      </p>
    </div>
  );
}

/* ---------- Waves: a travelling wave on a string ---------- */

function TravellingWave() {
  const id = useId();
  const t = useClock();
  const [nu, setNu] = useState(1);
  const v = 2.4; // m/s
  const pxPerM = 200, x0 = 60, len = 480, cy = 120, amp = 50;
  const lam = v / nu;
  const k = (2 * Math.PI) / lam, w = 2 * Math.PI * nu;
  const y = (xm: number) => amp * Math.sin(k * xm - w * t * 0.5);
  const pts: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const xm = (i / 160) * (len / pxPerM);
    pts.push(`${(x0 + xm * pxPerM).toFixed(1)},${(cy - y(xm)).toFixed(1)}`);
  }
  const markX = 1.2; // metres
  return (
    <div className="visual">
      <svg viewBox="0 0 600 240" role="img" aria-label={`A wave of frequency ${nu} hertz travels along a string at 2.4 metres per second. Wavelength ${lam.toFixed(2)} metres.`}>
        <line x1={x0} y1={cy} x2={x0 + len} y2={cy} className="v-guide" />
        <polyline points={pts.join(" ")} className="v-curve" />
        <circle cx={x0 + markX * pxPerM} cy={cy - y(markX)} r={8} className="v-ball-a" />
        <Arrow x1={x0 + 10} y1={cy + amp + 40} x2={x0 + 110} y2={cy + amp + 40} className="v-vec-b" />
        <text x={x0 + 120} y={cy + amp + 45} className="v-label">direction of travel</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Frequency: {nu} Hz</label>
        <input id={id} type="range" min={1} max={4} step={0.5} value={nu} onChange={(e) => setNu(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Speed stays 2.4 m/s, set by the string. λ = v/ν = <strong>{lam.toFixed(2)} m</strong>. The marked bit of string only moves up and down; the wave moves along.
      </p>
    </div>
  );
}

/* ---------- Straight line: free fall at equal time intervals ---------- */

function FreeFallLadder() {
  const id = useId();
  const [n, setN] = useState(4);
  const top = 22, scale = 4.6, cx = 120;
  const ys = Array.from({ length: n + 1 }, (_, i) => 5 * i * i);
  return (
    <div className="visual">
      <svg viewBox="0 0 300 410" role="img" aria-label={`A ball dropped from rest, shown every second for ${n} seconds. Distances in each second: ${ys.slice(1).map((y, i) => y - ys[i]).join(", ")} metres.`}>
        <line x1={cx} y1={top} x2={cx} y2={top + 80 * scale} className="v-guide" />
        {ys.map((y, i) => (
          <g key={i}>
            <circle cx={cx} cy={top + y * scale} r={7} className={i === n ? "v-ball-a" : "v-ball-b"} />
            <text x={cx - 20} y={top + y * scale + (i === 0 ? -2 : i === 1 ? 12 : 5)} textAnchor="end" className="v-label">
              t = {i} s
            </text>
            {i > 0 && (
              <text x={cx + 22} y={top + ((ys[i - 1] + y) / 2) * scale + 5} className="v-label-strong">
                {y - ys[i - 1]} m
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Seconds shown: {n}</label>
        <input id={id} type="range" min={1} max={4} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        (g = 10 m s⁻²) Fallen in total: {ys[n]} m. Distances in successive seconds go{" "}
        <strong>{ys.slice(1).map((y, i) => (y - ys[i]) / 5).join(" : ")}</strong>, the odd numbers.
      </p>
    </div>
  );
}

/* ---------- Work and energy: a block on a smooth slope ---------- */

function EnergyBars() {
  const id = useId();
  const [u, setU] = useState(0);
  const H = 5, m = 2, g = 10;
  const h = H * (1 - u) * (1 - u); // height along a curved slope
  const U = m * g * h, K = m * g * (H - h), E = m * g * H;
  const sx = (q: number) => 40 + q * 280, sy = (hh: number) => 260 - hh * 44;
  const track: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const q = i / 50;
    track.push(`${sx(q).toFixed(1)},${sy(H * (1 - q) * (1 - q)).toFixed(1)}`);
  }
  const barW = 36, base = 260, scale = 2;
  return (
    <div className="visual">
      <svg viewBox="0 0 520 300" role="img" aria-label={`A 2 kilogram block at height ${h.toFixed(1)} metres on a smooth slope. Potential energy ${Math.round(U)} joules, kinetic energy ${Math.round(K)} joules, total ${E} joules.`}>
        <polyline points={track.join(" ")} className="v-curve" />
        <line x1={30} y1={base} x2={340} y2={base} className="v-ground" />
        <circle cx={sx(u)} cy={sy(h) - 10} r={10} className="v-ball-a" />
        <rect x={380} y={base - U * scale} width={barW} height={U * scale} className="v-bar-u" />
        <rect x={440} y={base - K * scale} width={barW} height={K * scale} className="v-bar-k" />
        <text x={398} y={base + 20} textAnchor="middle" className="v-label">PE</text>
        <text x={458} y={base + 20} textAnchor="middle" className="v-label">KE</text>
        <line x1={370} y1={base - E * scale} x2={486} y2={base - E * scale} className="v-guide" />
        <text x={428} y={base - E * scale - 6} textAnchor="middle" className="v-label">total {E} J</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Slide the block down</label>
        <input id={id} type="range" min={0} max={1} step={0.02} value={u} onChange={(e) => setU(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Height {h.toFixed(1)} m: PE = mgh = <strong>{Math.round(U)} J</strong>, KE = <strong>{Math.round(K)} J</strong>, speed{" "}
        {Math.sqrt(2 * g * (H - h)).toFixed(1)} m/s. The two always add up to {E} J.
      </p>
    </div>
  );
}

/* ---------- Solids: stretching a wire ---------- */

const WIRE_Y = { steel: 2.0e11, copper: 1.1e11, aluminium: 0.7e11 } as const;
type WireMat = keyof typeof WIRE_Y;
function WireStretch() {
  const id = useId();
  const [mat, setMat] = useState<WireMat>("steel");
  const [F, setF] = useState(314);
  const L = 2, A = Math.PI * 1e-6;
  const dL = (F * L) / (A * WIRE_Y[mat]); // metres
  const mm = dL * 1000;
  const top = 30, wireLen = 170, stretch = mm * 25;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 320" role="img" aria-label={`A ${mat} wire 2 metres long and 1 millimetre in radius carries ${F} newtons and stretches by ${mm.toFixed(2)} millimetres.`}>
        <line x1={150} y1={top} x2={290} y2={top} className="v-wall" />
        <line x1={220} y1={top} x2={220} y2={top + wireLen + stretch} className="v-axis" />
        <rect x={185} y={top + wireLen + stretch} width={70} height={40} className="v-ball-b" />
        <line x1={300} y1={top + wireLen} x2={330} y2={top + wireLen} className="v-guide" />
        <line x1={300} y1={top + wireLen + stretch} x2={330} y2={top + wireLen + stretch} className="v-guide" />
        <text x={338} y={top + wireLen + stretch / 2 + 5} className="v-label-strong">{mm.toFixed(2)} mm</text>
        <text x={220} y={top + wireLen + stretch + 26} textAnchor="middle" className="v-label">{F} N</text>
      </svg>
      <Choice label="Material" options={[["steel", "Steel"], ["copper", "Copper"], ["aluminium", "Aluminium"]]} value={mat} onChange={setMat} />
      <div className="v-control">
        <label htmlFor={id}>Load: {F} N</label>
        <input id={id} type="range" min={0} max={400} step={2} value={F} onChange={(e) => setF(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Wire 2.0 m long, radius 1.0 mm. ΔL = FL/(AY) = <strong>{mm.toFixed(2)} mm</strong> (stretch drawn 25× larger). Bigger Y, smaller stretch.
      </p>
    </div>
  );
}

/* ---------- Fluids: pressure at a depth ---------- */

const LIQ = { water: 1000, kerosene: 800, mercury: 13600 } as const;
type Liquid = keyof typeof LIQ;
function PressureDepth() {
  const id = useId();
  const [liq, setLiq] = useState<Liquid>("water");
  const [h, setH] = useState(5);
  const gauge = LIQ[liq] * 9.8 * h;
  const abs = 1.013e5 + gauge;
  const top = 40, scale = 22, tankH = 10 * scale;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 300" role="img" aria-label={`${h} metres down in ${liq}: gauge pressure ${(gauge / 1000).toFixed(0)} kilopascals, absolute ${(abs / 1.013e5).toFixed(2)} atmospheres.`}>
        <rect x={60} y={top} width={240} height={tankH} className="v-water" />
        <line x1={60} y1={top} x2={300} y2={top} className="v-level" />
        <line x1={60} y1={top + h * scale} x2={300} y2={top + h * scale} className="v-guide" />
        <circle cx={180} cy={top + h * scale} r={9} className="v-ball-a" />
        <line x1={320} y1={top} x2={320} y2={top + h * scale} className="v-axis" />
        <text x={330} y={top + (h * scale) / 2 + 5} className="v-label-strong">h = {h} m</text>
        <text x={60} y={top - 10} className="v-label">surface: Pₐ = 1 atm</text>
      </svg>
      <Choice label="Liquid" options={[["water", "Water"], ["kerosene", "Kerosene"], ["mercury", "Mercury"]]} value={liq} onChange={setLiq} />
      <div className="v-control">
        <label htmlFor={id}>Depth: {h} m</label>
        <input id={id} type="range" min={0} max={10} step={0.5} value={h} onChange={(e) => setH(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Gauge pressure ρgh = <strong>{(gauge / 1000).toFixed(0)} kPa</strong>; absolute P = Pₐ + ρgh = <strong>{(abs / 1.013e5).toFixed(2)} atm</strong>.
      </p>
    </div>
  );
}

/* ---------- Thermal: Newton's law of cooling ---------- */

function CoolingCurve() {
  const id = useId();
  const [Ts, setTs] = useState(30);
  const T0 = 90, K = 0.05, tMax = 60;
  const sx = (t: number) => 50 + (t / tMax) * 360, sy = (T: number) => 250 - (T / 100) * 220;
  const T = (t: number) => Ts + (T0 - Ts) * Math.exp(-K * t);
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) pts.push(`${sx(i).toFixed(1)},${sy(T(i)).toFixed(1)}`);
  const r0 = K * (T0 - Ts), r30 = K * (T(30) - Ts);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 290" role="img" aria-label={`Chai at 90 degrees cooling in a room at ${Ts} degrees. After 30 minutes it is at ${T(30).toFixed(0)} degrees.`}>
        <line x1={50} y1={250} x2={420} y2={250} className="v-axis" />
        <line x1={50} y1={30} x2={50} y2={250} className="v-axis" />
        <line x1={50} y1={sy(Ts)} x2={420} y2={sy(Ts)} className="v-guide" />
        <polyline points={pts.join(" ")} className="v-curve" />
        <circle cx={sx(30)} cy={sy(T(30))} r={6} className="v-ball-a" />
        <text x={56} y={sy(Ts) - 6} className="v-label">room {Ts} °C</text>
        <text x={235} y={275} textAnchor="middle" className="v-label">time (min)</text>
        <text x={40} y={sy(T0) + 5} textAnchor="end" className="v-label">90</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id}>Room temperature: {Ts} °C</label>
        <input id={id} type="range" min={10} max={40} step={5} value={Ts} onChange={(e) => setTs(Number(e.target.value))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Cooling rate at the start: <strong>{r0.toFixed(1)} °C/min</strong>; at 30 min ({T(30).toFixed(0)} °C): <strong>{r30.toFixed(1)} °C/min</strong>. The rate is proportional to the gap above room temperature.
      </p>
    </div>
  );
}

/* ---------- Thermodynamics: the best possible heat engine ---------- */

function HeatEngine() {
  const id1 = useId(), id2 = useId();
  const [T1, setT1] = useState(500);
  const [T2, setT2] = useState(300);
  const Q1 = 1000;
  const eta = 1 - T2 / T1, W = Q1 * eta, Q2 = Q1 - W;
  const wid = (q: number) => Math.max(3, q / 40);
  return (
    <div className="visual">
      <svg viewBox="0 0 440 320" role="img" aria-label={`A Carnot engine between ${T1} and ${T2} kelvin takes 1000 joules, does ${Math.round(W)} joules of work and rejects ${Math.round(Q2)} joules.`}>
        <rect x={110} y={14} width={220} height={44} rx={10} className="v-bar-u" />
        <text x={220} y={42} textAnchor="middle" className="v-label-strong">Hot source, {T1} K</text>
        <rect x={110} y={262} width={220} height={44} rx={10} className="v-tube" />
        <text x={220} y={290} textAnchor="middle" className="v-label-strong">Cold sink, {T2} K</text>
        <circle cx={220} cy={160} r={38} className="v-ball-b" />
        <text x={220} y={165} textAnchor="middle" className="v-label-strong">engine</text>
        <line x1={220} y1={58} x2={220} y2={122} className="v-flow" strokeWidth={wid(Q1)} />
        <line x1={220} y1={198} x2={220} y2={262} className="v-flow" strokeWidth={wid(Q2)} />
        <line x1={258} y1={160} x2={380} y2={160} className="v-flow-w" strokeWidth={wid(W)} />
        <text x={230} y={95} className="v-label">Q₁ = 1000 J</text>
        <text x={230} y={235} className="v-label">Q₂ = {Math.round(Q2)} J</text>
        <text x={320} y={146} textAnchor="middle" className="v-label">W = {Math.round(W)} J</text>
      </svg>
      <div className="v-control">
        <label htmlFor={id1}>Source temperature T₁: {T1} K</label>
        <input id={id1} type="range" min={350} max={1000} step={50} value={T1} onChange={(e) => setT1(Math.max(Number(e.target.value), T2 + 50))} />
      </div>
      <div className="v-control">
        <label htmlFor={id2}>Sink temperature T₂: {T2} K</label>
        <input id={id2} type="range" min={250} max={400} step={10} value={T2} onChange={(e) => setT2(Math.min(Number(e.target.value), T1 - 50))} />
      </div>
      <p className="v-readout" aria-live="polite">
        Best possible efficiency η = 1 − T₂/T₁ = <strong>{Math.round(eta * 100)}%</strong>. Even this ideal engine must reject {Math.round(Q2)} J to the sink.
      </p>
    </div>
  );
}

export const visuals: Record<string, ComponentType> = {
  "gas-box": GasBox,
  "travelling-wave": TravellingWave,
  "free-fall-ladder": FreeFallLadder,
  "energy-bars": EnergyBars,
  "wire-stretch": WireStretch,
  "pressure-depth": PressureDepth,
  "cooling-curve": CoolingCurve,
  "heat-engine": HeatEngine,
  "standing-wave": StandingWave,
  "shm-circle": ShmCircle,
  "pv-processes": PVProcesses,
  "heating-curve": HeatingCurve,
  venturi: Venturi,
  "stress-strain-curve": StressStrainCurve,
  "lever-balance": LeverBalance,
  "skater-spin": SkaterSpin,
  "collision-1d": Collision1D,
  "friction-graph": FrictionGraph,
  "tangent-slope": TangentSlope,
  "vector-add": VectorAdd,
  projectile: Projectile,
  "circular-motion": CircularMotion,
  "sig-fig-counter": SigFigCounter,
  "dimension-solver": DimensionSolver,
  "bus-braking": BusBraking,
  "kepler-areas": KeplerAreas,
  "g-graph": GGraph,
  "newton-cannon": NewtonCannon,
};
