import { useEffect, useId, useState, type ComponentType } from "react";

/**
 * IGCSE Physics Unit 3 (Waves) visuals: wave features, transverse and longitudinal waves, the ripple tank,
 * plane mirrors, refraction and total internal reflection, lens ray diagrams, dispersion, the
 * electromagnetic spectrum, analogue and digital signals, and sound.
 */

function useReducedMotion() {
  const [reduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  return reduce;
}

/** Seconds since mount, updated every frame (stays 0 when motion is reduced). */
export function useClock(): number {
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

export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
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

export function Slider({ label, min, max, step, value, onChange }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="v-control">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

/** A ray (line with an arrowhead part-way along, as in textbook ray diagrams). */
export function Ray({ x1, y1, x2, y2, cls = "", head = true, at = 0.55 }: { x1: number; y1: number; x2: number; y2: number; cls?: string; head?: boolean; at?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const hx = x1 + (x2 - x1) * at, hy = y1 + (y2 - y1) * at;
  const s = 9;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className={`wv-ray ${cls}`} />
      {head && <polygon points={`${hx + ux * s},${hy + uy * s} ${hx - uy * s * 0.6},${hy + ux * s * 0.6} ${hx + uy * s * 0.6},${hy - ux * s * 0.6}`} className={`wv-head ${cls}`} />}
    </g>
  );
}

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/* ---------- 3.1 Features of a wave: v = fλ ---------- */

function WaveFeatures() {
  const t = useClock();
  const [f, setF] = useState(1);
  const v = 2; // m/s
  const lam = v / f; // m
  const ppm = 100, x0 = 20, len = 400, cy = 120, A = 45;
  const k = (2 * Math.PI) / (lam * ppm), w = 2 * Math.PI * f * 0.4; // slowed down 2.5 times to be watchable
  const y = (x: number) => A * Math.sin(k * (x - x0) - w * t);
  const pts = Array.from({ length: 201 }, (_, i) => x0 + (i / 200) * len).map((x) => `${x.toFixed(1)},${(cy - y(x)).toFixed(1)}`).join(" ");
  // First crest: k(x − x0) − wt = π/2 + 2πn.
  const lamPx = lam * ppm;
  let crest = x0 + ((Math.PI / 2 + w * t) / k) % lamPx;
  if (crest < x0) crest += lamPx;
  const trough = crest + lamPx / 2 <= x0 + len ? crest + lamPx / 2 : crest - lamPx / 2;
  const showLam = crest + lamPx <= x0 + len;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A wave of frequency ${f} hertz travelling at 2.0 metres per second. Its wavelength is ${lam.toFixed(2)} metres and its amplitude stays the same.`}>
        <line x1={x0} y1={cy} x2={x0 + len} y2={cy} className="v-guide" />
        <polyline points={pts} className="v-curve" />
        <circle cx={crest} cy={cy - A} r={6} className="v-ball-a" />
        <text x={crest} y={cy - A - 14} textAnchor="middle" className="v-label">crest</text>
        <text x={trough} y={cy + A + 26} textAnchor="middle" className="v-label">trough</text>
        {showLam && (
          <g>
            <line x1={crest} y1={cy - A - 4} x2={crest} y2={cy - A - 50} className="v-guide" />
            <line x1={crest + lamPx} y1={cy - A - 4} x2={crest + lamPx} y2={cy - A - 50} className="v-guide" />
            <line x1={crest} y1={cy - A - 40} x2={crest + lamPx} y2={cy - A - 40} className="v-axis" />
            <text x={crest + lamPx / 2} y={cy - A - 46} textAnchor="middle" className="v-label v-label-strong">λ</text>
          </g>
        )}
        <line x1={trough} y1={cy} x2={trough} y2={cy + A} className="v-axis" />
        <text x={trough + 8} y={cy + A / 2 + 8} className="v-label v-label-strong">A</text>
        <text x={x0} y={240} className="v-label">travels at 2.0 m/s →</text>
      </svg>
      <Slider label={`Frequency: ${f} Hz`} min={0.5} max={2.5} step={0.5} value={f} onChange={setF} />
      <p className="v-readout" aria-live="polite">
        v = fλ, so λ = v ÷ f = 2.0 ÷ {f} = <strong>{lam.toFixed(2)} m</strong>. Doubling the frequency halves the wavelength; the speed is set by the medium. The amplitude A is measured from the middle to a crest.
      </p>
    </div>
  );
}

/* ---------- 3.1 Transverse and longitudinal waves ---------- */

function WaveTypes() {
  const t = useClock();
  const [type, setType] = useState<"transverse" | "longitudinal">("transverse");
  const n = 24, x0 = 30, dx = 16, lamPx = 160, A = type === "transverse" ? 32 : 11;
  const k = (2 * Math.PI) / lamPx, w = 2 * Math.PI * 0.5;
  const rows = type === "transverse" ? [110] : [70, 95, 120, 145];
  const mark = 8;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={type === "transverse" ? "A transverse wave: each particle moves up and down, at right angles to the direction the wave travels." : "A longitudinal wave: each particle moves back and forth along the direction the wave travels, making compressions and rarefactions."}>
        {rows.map((ry, r) =>
          Array.from({ length: n }, (_, i) => {
            const xr = x0 + i * dx;
            const d = A * Math.sin(k * xr - w * t);
            const cx = type === "transverse" ? xr : xr + d;
            const cy = type === "transverse" ? ry - d : ry;
            return <circle key={`${r}-${i}`} cx={cx} cy={cy} r={type === "transverse" ? 5 : 4} className={i === mark && r === (type === "transverse" ? 0 : 1) ? "v-ball-a" : "wv-dot"} />;
          }),
        )}
        {type === "transverse" ? (
          <g>
            <line x1={x0 + mark * dx + 16} y1={70} x2={x0 + mark * dx + 16} y2={150} className="v-axis" />
            <text x={x0 + mark * dx + 24} y={80} className="v-label">vibration ↕</text>
          </g>
        ) : (
          <g>
            <text x={x0 + mark * dx} y={185} textAnchor="middle" className="v-label">↔ vibration</text>
          </g>
        )}
        <text x={30} y={232} className="v-label">wave travels →</text>
      </svg>
      <Choice label="Wave type" options={[["transverse", "Transverse"], ["longitudinal", "Longitudinal"]]} value={type} onChange={setType} />
      <p className="v-readout" aria-live="polite">
        {type === "transverse"
          ? "Transverse: the vibration is at right angles to the direction the wave travels. Examples: light and all electromagnetic waves, water waves, seismic S-waves."
          : "Longitudinal: the vibration is parallel to the direction of travel. Particles bunch up (compressions) and spread out (rarefactions). Examples: sound, seismic P-waves."}{" "}
        The marked particle stays in the same place on average: the wave carries energy, not matter.
      </p>
    </div>
  );
}

/* ---------- 3.1 Ripple tank: reflection, refraction, diffraction ---------- */

type Tank = "reflection" | "refraction" | "gap" | "edge";

/** Wavefront segments of length L perpendicular to a ray from (ax, ay) to (bx, by), spaced lam, moving with phase. */
function fronts(ax: number, ay: number, bx: number, by: number, lam: number, phase: number, L: number) {
  const len = Math.hypot(bx - ax, by - ay);
  const ux = (bx - ax) / len, uy = (by - ay) / len;
  const out: [number, number, number, number][] = [];
  for (let s = (phase % 1) * lam; s < len; s += lam) {
    const cx = ax + ux * s, cy = ay + uy * s;
    out.push([cx - uy * L / 2, cy + ux * L / 2, cx + uy * L / 2, cy - ux * L / 2]);
  }
  return out;
}

function RippleTank() {
  const t = useClock();
  const [mode, setMode] = useState<Tank>("gap");
  const [lam, setLam] = useState(18);
  const [gap, setGap] = useState(120);
  const ph = t * 0.5;
  const segs: [number, number, number, number][] = [];
  const paths: string[] = [];
  let text = "";
  if (mode === "reflection") {
    segs.push(...fronts(40, 230, 330, 125, 30, ph, 70), ...fronts(330, 125, 40, 20, 30, ph, 70).filter((s) => s[0] < 330 && s[2] < 330));
    text = "Reflection at a straight barrier: the wavelength and speed don't change, and the waves leave at the same angle as they arrive.";
  } else if (mode === "refraction") {
    // Waves travel down and to the right at 40° to the normal; in the shallow water (y > 120) they slow to 0.6×.
    const i = rad(50), r = Math.asin(0.6 * Math.sin(i)), Yb = 120, L = 600, lr = 36;
    for (let k = -20; k < 30; k++) {
      // Deep fronts: x sin i + y cos i = (k + phase) λ. Where each meets the boundary, the shallow front continues.
      const c = (k + (ph % 1)) * lr;
      const xb = (c - Yb * Math.cos(i)) / Math.sin(i);
      segs.push([xb, Yb, xb + L * Math.cos(i), Yb - L * Math.sin(i)], [xb, Yb, xb - L * Math.cos(r), Yb + L * Math.sin(r)]);
    }
    text = "Refraction: in the shallow water the waves slow down, so the wavelength gets shorter (the frequency stays the same) and the waves change direction, bending towards the normal.";
  } else {
    const bx = 170, cy = 125, h = mode === "gap" ? gap / 2 : 0;
    for (let x = 20 + ((ph % 1) * lam); x < bx; x += lam) segs.push([x, 20, x, 230]);
    const spread = mode === "gap" ? Math.asin(Math.min(1, lam / Math.max(gap, 1))) : rad(10 + lam * 1.8);
    for (let d = ((ph % 1) * lam); d < 250; d += lam) {
      const x = bx + d;
      if (mode === "gap") {
        const top = `M${x} ${cy - h} A${d} ${d} 0 0 0 ${bx + d * Math.cos(spread)} ${cy - h - d * Math.sin(spread)}`;
        const bot = `M${x} ${cy + h} A${d} ${d} 0 0 1 ${bx + d * Math.cos(spread)} ${cy + h + d * Math.sin(spread)}`;
        paths.push(`M${x} ${cy - h} L${x} ${cy + h}`, top, bot);
      } else {
        // Edge at (bx, cy); barrier above it. Straight fronts below, bending round into the shadow above.
        paths.push(`M${x} ${cy} L${x} 230`, `M${x} ${cy} A${d} ${d} 0 0 0 ${bx + d * Math.cos(spread)} ${cy - d * Math.sin(spread)}`);
      }
    }
    text =
      mode === "gap"
        ? `Gap ${gap} wide, wavelength ${lam}: ${gap <= lam * 1.5 ? "the gap is about the same size as the wavelength, so the waves spread out a lot, almost in semicircles." : gap >= lam * 4 ? "the gap is much wider than the wavelength, so the waves spread only a little at the edges." : "the gap is a few wavelengths wide, so the waves spread out noticeably."} Extended: a narrower gap or a longer wavelength gives more spreading.`
        : `Diffraction at an edge: the waves bend round into the region behind the barrier. Extended: longer wavelengths bend round more. Wavelength now ${lam}.`;
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`Ripple tank, ${mode}. ${text}`}>
        {mode === "refraction" && <rect x={0} y={120} width={440} height={130} className="wv-glass" />}
        {mode === "refraction" && <text x={430} y={240} textAnchor="end" className="v-label">shallow</text>}
        {mode === "refraction" && <line x1={300} y1={0} x2={300} y2={250} className="wv-normal" />}
        {mode === "refraction" && <text x={430} y={30} textAnchor="end" className="v-label">deep</text>}
        {mode === "reflection" && <line x1={330} y1={10} x2={330} y2={240} className="wv-barrier" />}
        {mode === "gap" && (
          <g>
            <line x1={170} y1={0} x2={170} y2={125 - gap / 2} className="wv-barrier" />
            <line x1={170} y1={125 + gap / 2} x2={170} y2={250} className="wv-barrier" />
          </g>
        )}
        {mode === "edge" && <line x1={170} y1={0} x2={170} y2={125} className="wv-barrier" />}
        {segs.map(([a, b, c, d], i) => (
          <line key={i} x1={a} y1={b} x2={c} y2={d} className="wv-front" />
        ))}
        {paths.map((d, i) => (
          <path key={`p${i}`} d={d} className="wv-front" />
        ))}
        {mode === "refraction" && (
          <g>
            <Ray x1={300 - 120 * Math.tan(rad(50))} y1={0} x2={300} y2={120} cls="wv-dir" />
            <Ray x1={300} y1={120} x2={300 + 130 * Math.tan(Math.asin(0.6 * Math.sin(rad(50))))} y2={250} cls="wv-dir" />
          </g>
        )}
      </svg>
      <Choice label="What to show" options={[["reflection", "Reflection"], ["refraction", "Refraction"], ["gap", "Gap"], ["edge", "Edge"]]} value={mode} onChange={setMode} />
      {(mode === "gap" || mode === "edge") && <Slider label={`Wavelength: ${lam}`} min={10} max={34} step={4} value={lam} onChange={setLam} />}
      {mode === "gap" && <Slider label={`Gap width: ${gap}`} min={20} max={200} step={20} value={gap} onChange={setGap} />}
      <p className="v-readout" aria-live="polite">{text}</p>
    </div>
  );
}

/* ---------- 3.2.1 Plane mirror ---------- */

function MirrorReflection() {
  const [mode, setMode] = useState<"angles" | "image">("angles");
  const [i, setI] = useState(40);
  const [d, setD] = useState(80);
  if (mode === "angles") {
    const P = [220, 200], L = 170;
    const A = [P[0] - L * Math.sin(rad(i)), P[1] - L * Math.cos(rad(i))];
    const B = [P[0] + L * Math.sin(rad(i)), P[1] - L * Math.cos(rad(i))];
    return (
      <div className="visual">
        <svg viewBox="0 0 440 250" role="img" aria-label={`A ray hits a plane mirror at an angle of incidence of ${i} degrees and reflects at ${i} degrees on the other side of the normal.`}>
          <rect x={60} y={200} width={320} height={10} className="wv-glass" />
          <line x1={60} y1={200} x2={380} y2={200} className="v-axis" />
          <line x1={220} y1={200} x2={220} y2={20} className="wv-normal" />
          <text x={226} y={36} className="v-label">normal</text>
          <Ray x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} />
          <Ray x1={P[0]} y1={P[1]} x2={B[0]} y2={B[1]} />
          <path d={`M220 150 A50 50 0 0 0 ${220 - 50 * Math.sin(rad(i))} ${200 - 50 * Math.cos(rad(i))}`} className="v-axis" />
          <path d={`M220 150 A50 50 0 0 1 ${220 + 50 * Math.sin(rad(i))} ${200 - 50 * Math.cos(rad(i))}`} className="v-axis" />
          <text x={200} y={140} textAnchor="end" className="v-label">i</text>
          <text x={240} y={140} className="v-label">r</text>
          <text x={60} y={238} className="v-label">mirror</text>
        </svg>
        <Choice label="View" options={[["angles", "Angles"], ["image", "Image"]]} value={mode} onChange={setMode} />
        <Slider label={`Angle of incidence: ${i}°`} min={10} max={80} step={5} value={i} onChange={setI} />
        <p className="v-readout" aria-live="polite">
          Angle of incidence i = {i}°, angle of reflection r = <strong>{i}°</strong>. Both are measured from the normal, the line at 90° to the mirror.
        </p>
      </div>
    );
  }
  // Image: mirror vertical at x = 220; object at 220 − d; image at 220 + d. Rays to an eye at (60, 40).
  const O = [220 - d, 170], I = [220 + d, 170], E = [40, 50];
  const hits = [0, 1].map((j) => {
    const Ex = E[0], Ey = E[1] + j * 40;
    const yHit = I[1] + ((Ey - I[1]) * (220 - I[0])) / (Ex - I[0]);
    return { Ex, Ey, yHit };
  });
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`An object ${d} units in front of a plane mirror. Its image is ${d} units behind the mirror, the same size, upright and virtual.`}>
        <rect x={220} y={10} width={10} height={230} className="wv-glass" />
        <line x1={220} y1={10} x2={220} y2={240} className="v-axis" />
        <line x1={O[0]} y1={O[1]} x2={O[0]} y2={O[1] - 40} className="v-curve" />
        <polygon points={`${O[0]},${O[1] - 46} ${O[0] - 6},${O[1] - 34} ${O[0] + 6},${O[1] - 34}`} className="wv-head" />
        <line x1={I[0]} y1={I[1]} x2={I[0]} y2={I[1] - 40} className="v-curve is-virtual wv-virtual" />
        <text x={O[0]} y={O[1] + 24} textAnchor="middle" className="v-label">object</text>
        <text x={I[0]} y={I[1] + 24} textAnchor="middle" className="v-label">image</text>
        {hits.map((h, j) => (
          <g key={j}>
            <Ray x1={O[0]} y1={O[1] - 40} x2={220} y2={h.yHit} />
            <Ray x1={220} y1={h.yHit} x2={h.Ex} y2={h.Ey} />
            <line x1={220} y1={h.yHit} x2={I[0]} y2={I[1] - 40} className="wv-ray wv-virtual" />
          </g>
        ))}
        <circle cx={E[0]} cy={E[1] + 20} r={10} className="v-ball-b" />
        <text x={E[0] - 22} y={E[1] + 76} className="v-label">eye</text>
        <line x1={O[0]} y1={200} x2={I[0]} y2={200} className="v-guide" />
      </svg>
      <Choice label="View" options={[["angles", "Angles"], ["image", "Image"]]} value={mode} onChange={setMode} />
      <Slider label={`Object distance: ${d}`} min={40} max={180} step={10} value={d} onChange={setD} />
      <p className="v-readout" aria-live="polite">
        The image is <strong>{d}</strong> behind the mirror (same distance as the object), the same size, upright and <strong>virtual</strong>: the reflected rays only seem to come from it (dashed lines), so it can't be put on a screen.
      </p>
    </div>
  );
}

/* ---------- 3.2.2 Refraction and total internal reflection ---------- */

const N_GLASS = 1.5;
function Refraction({ start }: { start: "into" | "out" }) {
  const [dir, setDir] = useState<"into" | "out">(start);
  const [i, setI] = useState(start === "into" ? 40 : 35);
  const P = [220, 125], L = 120;
  const c = deg(Math.asin(1 / N_GLASS));
  const sinR = dir === "into" ? Math.sin(rad(i)) / N_GLASS : Math.sin(rad(i)) * N_GLASS;
  const tir = sinR > 1;
  const r = tir ? 90 : deg(Math.asin(sinR));
  // "into": air above (ray comes from top-left), glass below. "out": glass below, ray comes from bottom-left.
  const sgn = dir === "into" ? -1 : 1;
  const A = [P[0] - L * Math.sin(rad(i)), P[1] + sgn * L * Math.cos(rad(i))];
  const R = [P[0] + L * Math.sin(rad(r)), P[1] - sgn * L * Math.cos(rad(r))];
  const Rf = [P[0] + L * Math.sin(rad(i)), P[1] + sgn * L * Math.cos(rad(i))];
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={tir ? `Light in glass hits the surface at ${i} degrees, more than the critical angle of 42 degrees, so it is totally internally reflected.` : `Light ${dir === "into" ? "enters glass from air" : "leaves glass into air"} at ${i} degrees to the normal and refracts at ${r.toFixed(0)} degrees.`}>
        <rect x={0} y={125} width={440} height={125} className="wv-glass" />
        <text x={430} y={30} textAnchor="end" className="v-label">air</text>
        <text x={430} y={240} textAnchor="end" className="v-label">glass</text>
        <line x1={220} y1={5} x2={220} y2={245} className="wv-normal" />
        <Ray x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} />
        {!tir && <Ray x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]} />}
        <Ray x1={P[0]} y1={P[1]} x2={Rf[0]} y2={Rf[1]} cls={tir ? "" : "is-faint"} />
        <text x={P[0] - 88 * Math.sin(rad((i + 90) / 2))} y={P[1] + sgn * 88 * Math.cos(rad((i + 90) / 2)) + 8} textAnchor="middle" className="v-label">i = {i}°</text>
        {!tir && <text x={P[0] + 88 * Math.sin(rad((r + 90) / 2))} y={P[1] - sgn * 88 * Math.cos(rad((r + 90) / 2)) + 8} textAnchor="middle" className="v-label">r = {r.toFixed(0)}°</text>}
      </svg>
      <Choice label="Direction" options={[["into", "Air into glass"], ["out", "Glass into air"]]} value={dir} onChange={(d) => setDir(d)} />
      <Slider label={`Angle of incidence: ${i}°`} min={0} max={85} step={1} value={i} onChange={setI} />
      <p className="v-readout" aria-live="polite">
        {dir === "into"
          ? `Into glass the light slows down and bends towards the normal: r = ${r.toFixed(0)}°, smaller than i. Extended: n = sin i ÷ sin r = 1.5.`
          : tir
            ? `i = ${i}° is bigger than the critical angle (${c.toFixed(0)}° for this glass): no light leaves. Total internal reflection.`
            : `Out of glass the light speeds up and bends away from the normal: r = ${r.toFixed(0)}°. At i = ${c.toFixed(0)}° (the critical angle) r reaches 90°. Extended: n = 1 ÷ sin c.`}{" "}
        A weak reflected ray is always there too (faint).
      </p>
    </div>
  );
}
const RefractionInto = () => <Refraction start="into" />;
const CriticalAngle = () => <Refraction start="out" />;

/* ---------- 3.2.3 Converging lens ray diagrams ---------- */

const U_STEPS = [0.5, 0.75, 1.5, 2, 2.5, 3];
function LensRays() {
  const [k, setK] = useState(3);
  const u = U_STEPS[k];
  const f = 55, X = 230, Y = 140, h = 44;
  const uPx = u * f;
  const vPx = (uPx * f) / (uPx - f); // + real (right), − virtual (left)
  const m = -vPx / uPx;
  const Ox = X - uPx, Oy = Y - h;
  const Ix = X + vPx, Iy = Y - m * h;
  const real = vPx > 0;
  const big = Math.abs(m) > 1.05 ? "enlarged" : Math.abs(m) < 0.95 ? "diminished" : "same size";
  const W = 460;
  // Ray 1: parallel to axis, then through F (right). Ray 2: through centre. Ray 3 (real only): through F (left), then parallel.
  const extend = (x1: number, y1: number, x2: number, y2: number, toX: number) => [toX, y1 + ((y2 - y1) * (toX - x1)) / (x2 - x1)];
  const r1 = extend(X, Oy, X + f, Y, W);
  const r2 = extend(Ox, Oy, X, Y, W);
  return (
    <div className="visual">
      <svg viewBox={`0 0 ${W} 250`} role="img" aria-label={`Object at ${u} focal lengths from a converging lens. The image is ${real ? "real, inverted" : "virtual, upright"} and ${big}.`}>
        <line x1={0} y1={Y} x2={W} y2={Y} className="v-axis" />
        <ellipse cx={X} cy={Y} rx={8} ry={90} className="wv-glass" />
        {[-2, -1, 1, 2].map((j) => (
          <g key={j}>
            <circle cx={X + j * f} cy={Y} r={4} className="v-ball-a" />
            <text x={X + j * f} y={Y + 22} textAnchor="middle" className="v-label wv-small">{Math.abs(j) === 1 ? "F" : "2F"}</text>
          </g>
        ))}
        <line x1={Ox} y1={Y} x2={Ox} y2={Oy} className="v-curve" />
        <polygon points={`${Ox},${Oy - 6} ${Ox - 6},${Oy + 6} ${Ox + 6},${Oy + 6}`} className="wv-head" />
        <Ray x1={Ox} y1={Oy} x2={X} y2={Oy} />
        <Ray x1={X} y1={Oy} x2={r1[0]} y2={r1[1]} at={0.35} />
        <Ray x1={Ox} y1={Oy} x2={r2[0]} y2={r2[1]} at={0.3} />
        {real ? (
          <g>
            <line x1={Ix} y1={Y} x2={Ix} y2={Iy} className="v-curve" />
            <polygon points={`${Ix},${Iy + 6} ${Ix - 6},${Iy - 6} ${Ix + 6},${Iy - 6}`} className="wv-head" />
            <text x={Ix} y={Iy + 24} textAnchor="middle" className="v-label wv-small">image</text>
          </g>
        ) : (
          <g>
            <line x1={X} y1={Oy} x2={Ix} y2={Iy} className="wv-ray wv-virtual" />
            <line x1={Ox} y1={Oy} x2={Ix} y2={Iy} className="wv-ray wv-virtual" />
            <line x1={Ix} y1={Y} x2={Ix} y2={Iy} className="v-curve wv-virtual" />
            <text x={Ix} y={Iy - 10} textAnchor="middle" className="v-label wv-small">virtual image</text>
          </g>
        )}
      </svg>
      <Slider label={`Object distance: ${u} × focal length`} min={0} max={U_STEPS.length - 1} step={1} value={k} onChange={setK} />
      <p className="v-readout" aria-live="polite">
        {real
          ? `Beyond F: the rays really meet, so the image is real (it can be put on a screen), inverted and ${big}${u === 2 ? ", at 2F" : u > 2 ? ", between F and 2F" : ", beyond 2F"}.`
          : `Extended: closer than F, the rays spread out after the lens. Traced back (dashed) they seem to come from a virtual image: upright, enlarged, on the same side as the object. This is a magnifying glass.`}
      </p>
    </div>
  );
}

/* ---------- 3.2.4 Dispersion by a prism ---------- */

const COLOURS = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#3949ab", "#8e24aa"];
const NAMES = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
function PrismDispersion() {
  const [light, setLight] = useState<"white" | "red">("white");
  const A = [220, 30], B = [110, 220], C = [330, 220];
  const P = [160, 130]; // entry point on face AB
  const exits = COLOURS.map((_, j) => [274 + j * 2, 118 + j * 4]);
  const ends = COLOURS.map((_, j) => [430, 150 + j * 13]);
  const shown = light === "white" ? [0, 1, 2, 3, 4, 5, 6] : [0];
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={light === "white" ? "White light enters a glass prism and splits into the seven colours: red bends least, violet bends most." : "Light of a single colour (monochromatic red) bends through the prism but does not split."}>
        <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} className="wv-glass" />
        <Ray x1={10} y1={150} x2={P[0]} y2={P[1]} cls={light === "white" ? "" : "wv-red"} />
        {shown.map((j) => (
          <g key={j}>
            <line x1={P[0]} y1={P[1]} x2={exits[j][0]} y2={exits[j][1]} style={{ stroke: COLOURS[j] }} className="wv-colour" />
            <line x1={exits[j][0]} y1={exits[j][1]} x2={ends[j][0]} y2={light === "white" ? ends[j][1] : 160} style={{ stroke: COLOURS[j] }} className="wv-colour" />
          </g>
        ))}
        {light === "white" && (
          <g>
            <text x={436} y={146} textAnchor="end" className="v-label">red</text>
            <text x={436} y={248} textAnchor="end" className="v-label">violet</text>
          </g>
        )}
        <text x={10} y={128} className="v-label wv-small">{light === "white" ? "white light" : "red light"}</text>
      </svg>
      <Choice label="Light" options={[["white", "White light"], ["red", "One colour"]]} value={light} onChange={setLight} />
      <p className="v-readout" aria-live="polite">
        {light === "white"
          ? `Dispersion: each colour refracts by a different amount, so white light splits into ${NAMES.join(", ")}. Red has the longest wavelength (lowest frequency) and bends least; violet has the shortest wavelength (highest frequency) and bends most.`
          : "Extended: light of a single frequency is monochromatic. It refracts, but there is nothing to split into a spectrum."}
      </p>
    </div>
  );
}

/* ---------- 3.3 The electromagnetic spectrum ---------- */

const EM = [
  { k: "radio", name: "Radio waves", lam: "longer than about 0.3 m", uses: "radio and television broadcasts, astronomy (radio telescopes), RFID tags, Bluetooth", harm: "no serious harm at normal levels" },
  { k: "micro", name: "Microwaves", lam: "about 1 mm to 30 cm", uses: "satellite television, mobile phones, wireless internet, microwave ovens", harm: "internal heating of body cells" },
  { k: "ir", name: "Infrared", lam: "about 700 nm to 1 mm", uses: "electric grills, TV remote controls, intruder alarms, thermal imaging, optical fibres", harm: "skin burns" },
  { k: "vis", name: "Visible light", lam: "about 400 nm (violet) to 700 nm (red)", uses: "vision, photography, illumination, optical fibres", harm: "very bright light can damage the eyes" },
  { k: "uv", name: "Ultraviolet", lam: "about 10 nm to 400 nm", uses: "security marking, detecting fake bank notes, sterilising water", harm: "damage to surface cells and eyes: skin cancer and eye conditions" },
  { k: "x", name: "X-rays", lam: "about 0.01 nm to 10 nm", uses: "medical scanning, airport security scanners", harm: "mutation or damage to cells in the body" },
  { k: "gamma", name: "Gamma rays", lam: "shorter than about 0.01 nm", uses: "sterilising food and medical equipment, detecting and treating cancer", harm: "mutation or damage to cells in the body" },
] as const;
function EmSpectrum() {
  const [k, setK] = useState(3);
  const e = EM[k];
  const x0 = 20, w = 400;
  // A wave whose wavelength shrinks from left (radio) to right (gamma).
  const pts: string[] = [];
  let ph = 0;
  for (let i = 0; i <= 400; i++) {
    const x = x0 + (i / 400) * w;
    const lamPx = 80 * Math.pow(0.03, i / 400) + 3;
    ph += (2 * Math.PI) / lamPx;
    pts.push(`${x.toFixed(1)},${(70 - 22 * Math.sin(ph)).toFixed(1)}`);
  }
  return (
    <div className="visual">
      <svg viewBox="0 0 440 210" role="img" aria-label={`The electromagnetic spectrum from radio waves to gamma rays. Selected: ${e.name}.`}>
        <polyline points={pts.join(" ")} className="v-curve" />
        {EM.map((r, j) => (
          <g key={r.k}>
            <rect x={x0 + (j * w) / 7} y={110} width={w / 7 - 3} height={40} className={j === k ? "wv-band is-on" : "wv-band"} onClick={() => setK(j)} />
            <text x={x0 + (j + 0.5) * (w / 7)} y={136} textAnchor="middle" className="v-label wv-small">{["radio", "micro", "IR", "light", "UV", "X", "γ"][j]}</text>
          </g>
        ))}
        <text x={x0} y={180} className="v-label wv-small">← longer wavelength, lower frequency</text>
        <text x={x0 + w} y={204} textAnchor="end" className="v-label wv-small">shorter wavelength, higher frequency →</text>
      </svg>
      <Slider label={`Region: ${e.name}`} min={0} max={6} step={1} value={k} onChange={setK} />
      <p className="v-readout" aria-live="polite">
        <strong>{e.name}</strong> (wavelength {e.lam}). Uses: {e.uses}. Harm from too much exposure: {e.harm}. All travel at the same speed in a vacuum (Extended: 3.0 × 10⁸ m/s).
      </p>
    </div>
  );
}

/* ---------- 3.3 Analogue and digital signals ---------- */

function noise(i: number, seed: number) {
  const s = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}
function DigitalAnalogue() {
  const [type, setType] = useState<"analogue" | "digital">("digital");
  const [dist, setDist] = useState(2);
  const N = 160, x0 = 20, w = 400;
  const bits = [1, 0, 1, 1, 0, 0, 1, 0];
  const sig = (i: number) => (type === "analogue" ? Math.sin((i / N) * 4 * Math.PI) * 0.8 : bits[Math.floor((i / N) * bits.length)] ? 0.8 : -0.8);
  const amp = 0.12 * dist;
  const rec = (i: number) => sig(i) * (1 - 0.05 * dist) + amp * noise(i, 1);
  const out = (i: number) => (type === "digital" ? (rec(i) > 0 ? 0.8 : -0.8) : rec(i) / (1 - 0.05 * dist));
  const row = (fn: (i: number) => number, cy: number) =>
    Array.from({ length: N + 1 }, (_, i) => `${(x0 + (i / N) * w).toFixed(1)},${(cy - 22 * fn(Math.min(i, N - 1))).toFixed(1)}`).join(" ");
  const wrong = type === "digital" ? Array.from({ length: N }, (_, i) => i).filter((i) => out(i) !== sig(i)).length : 0;
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`An ${type} signal sent, received with noise after a long distance, and after the repeater.`}>
        {[["sent", 45, sig], ["received (with noise)", 125, rec], ["after the repeater", 205, out]].map(([label, cy, fn]) => (
          <g key={label as string}>
            <text x={x0} y={(cy as number) - 28} className="v-label wv-small">{label as string}</text>
            <polyline points={row(fn as (i: number) => number, cy as number)} className="v-curve wv-thin" />
          </g>
        ))}
      </svg>
      <Choice label="Signal" options={[["analogue", "Analogue"], ["digital", "Digital"]]} value={type} onChange={setType} />
      <Slider label={`Distance travelled (noise): ${dist}`} min={0} max={5} step={1} value={dist} onChange={setDist} />
      <p className="v-readout" aria-live="polite">
        {type === "analogue"
          ? "An analogue signal varies continuously. When it is amplified, the noise is amplified too, so the quality gets worse over long distances."
          : `A digital signal has only two values (1 and 0). The repeater only has to decide "high or low", so it regenerates the signal exactly${wrong ? "; with this much noise a few bits start to flip, so repeaters must be close enough together" : ""}. Extended: digital signals give a greater range and higher rates of data transmission.`}
      </p>
    </div>
  );
}

/* ---------- 3.4 Sound: compressions, rarefactions, loudness and pitch ---------- */

function SoundWave() {
  const t = useClock();
  const [loud, setLoud] = useState(2);
  const [pitch, setPitch] = useState(2);
  const lamPx = 160 / pitch, A = 4 * loud;
  const k = (2 * Math.PI) / lamPx, w = 2 * Math.PI * 0.4 * pitch;
  const cols = 34, rows = 5, x0 = 60, dx = 11;
  const trace = Array.from({ length: 201 }, (_, i) => {
    const x = 40 + (i / 200) * 380;
    return `${x.toFixed(1)},${(200 - 7 * loud * Math.sin(k * (x - 40) * 0.6 - w * t)).toFixed(1)}`;
  }).join(" ");
  return (
    <div className="visual">
      <svg viewBox="0 0 440 250" role="img" aria-label={`A loudspeaker makes compressions and rarefactions in the air. Amplitude ${loud}, frequency ${pitch}.`}>
        <rect x={16} y={40} width={16} height={90} className="v-ball-b" transform={`translate(${2 * Math.sin(-w * t)} 0)`} />
        {Array.from({ length: rows * cols }, (_, n) => {
          const i = n % cols, r = Math.floor(n / cols);
          const xr = x0 + i * dx;
          const xx = xr + A * Math.sin(k * (xr - x0) - w * t);
          return <circle key={n} cx={xx} cy={50 + r * 18} r={3} className="wv-dot" />;
        })}
        <text x={40} y={160} className="v-label wv-small">microphone → oscilloscope trace:</text>
        <line x1={40} y1={200} x2={420} y2={200} className="v-guide" />
        <polyline points={trace} className="v-curve wv-thin" />
      </svg>
      <Slider label={`Amplitude (loudness): ${loud}`} min={1} max={3} step={1} value={loud} onChange={setLoud} />
      <Slider label={`Frequency (pitch): ${pitch}`} min={1} max={4} step={1} value={pitch} onChange={setPitch} />
      <p className="v-readout" aria-live="polite">
        Bigger amplitude → <strong>louder</strong> sound (taller trace). Higher frequency → <strong>higher pitch</strong> (more waves on the screen, compressions closer together). Extended: compressions are where the air particles are closest together; rarefactions are where they are furthest apart.
      </p>
    </div>
  );
}

export const wavesVisuals: Record<string, ComponentType> = {
  "wave-features": WaveFeatures,
  "wave-types": WaveTypes,
  "ripple-tank": RippleTank,
  "mirror-reflection": MirrorReflection,
  refraction: RefractionInto,
  "critical-angle": CriticalAngle,
  "lens-rays": LensRays,
  "prism-dispersion": PrismDispersion,
  "em-spectrum": EmSpectrum,
  "digital-analogue": DigitalAnalogue,
  "sound-wave": SoundWave,
};

