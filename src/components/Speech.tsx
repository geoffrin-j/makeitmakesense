import { useEffect, useRef, useState } from "react";
import type { SpeakScreen } from "../content/schema";

/**
 * Listening and speaking practice with the browser's built-in speech (no paid service, nothing sent to us):
 * a Listen button reads text aloud (speechSynthesis), and the Say-it practice listens to the learner
 * (SpeechRecognition, mainly Chrome and Edge) and shows which words it heard. Where a feature isn't available, the
 * page says so and the learner can still listen and repeat aloud.
 */

const synthOK = () => typeof window !== "undefined" && "speechSynthesis" in window;

type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: { 0: { transcript: string } }[] & { length: number } }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
const Rec = (): (new () => Recognition) | undefined =>
  typeof window === "undefined"
    ? undefined
    : ((window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => Recognition }).webkitSpeechRecognition);

/** A clear English voice: British first, then Indian English, then any English voice. */
function pickVoice(): SpeechSynthesisVoice | undefined {
  const vs = window.speechSynthesis.getVoices();
  return vs.find((v) => v.lang === "en-GB") ?? vs.find((v) => v.lang === "en-IN") ?? vs.find((v) => v.lang.startsWith("en"));
}

export function say(text: string, rate = 0.9) {
  if (!synthOK()) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\*/g, ""));
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v?.lang ?? "en-GB";
  u.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

const Speaker = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
    <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** Reads `text` aloud. Renders nothing where the browser can't speak. */
export function ListenButton({ text, label = "Listen", slow = false }: { text: string; label?: string; slow?: boolean }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(synthOK()), []);
  if (!ok) return null;
  return (
    <button type="button" className="listen-btn" onClick={() => say(text, slow ? 0.7 : 0.9)} aria-label={`${label}: ${text.replace(/\*/g, "")}`}>
      <Speaker /> {label}
    </button>
  );
}

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

function SayLine({ line }: { line: string }) {
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const R = Rec();

  const start = () => {
    if (!R) return;
    setError(null);
    setHeard(null);
    const r = new R();
    r.lang = "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => setHeard(e.results[0][0].transcript);
    r.onerror = (e) => setError(e.error === "not-allowed" ? "Allow the microphone to use this." : "Didn't catch that. Try again.");
    r.onend = () => setListening(false);
    rec.current = r;
    setListening(true);
    r.start();
  };

  const target = words(line);
  const got = new Set(heard ? words(heard) : []);
  const matched = target.filter((w) => got.has(w)).length;

  return (
    <li className="say-line">
      <p className="say-text">{line.replace(/\*/g, "")}</p>
      <div className="say-actions">
        <ListenButton text={line} />
        <ListenButton text={line} label="Slowly" slow />
        {R && (
          <button type="button" className="listen-btn is-mic" onClick={listening ? () => rec.current?.stop() : start} aria-pressed={listening}>
            {listening ? "Listening… tap to stop" : "Say it"}
          </button>
        )}
      </div>
      {heard !== null && (
        <p className={`say-result ${matched === target.length ? "is-good" : ""}`} role="status">
          <span className="say-heard">Heard: "{heard}"</span>{" "}
          {target.map((w, i) => (
            <span key={i} className={got.has(w) ? "say-w is-got" : "say-w is-missed"}>
              {w}
            </span>
          ))}
          <span className="say-score">
            {" "}
            {matched === target.length ? "All words recognised." : `${matched} of ${target.length} words recognised. Listen again and repeat.`}
          </span>
        </p>
      )}
      {error && (
        <p className="say-result" role="status">
          {error}
        </p>
      )}
    </li>
  );
}

/** Listen-and-repeat practice; the learner can always move on (it isn't marked). */
export function SpeakPractice({ screen, onDone }: { screen: SpeakScreen; onDone: () => void }) {
  const [canListen, setCanListen] = useState(true);
  const [done, setDone] = useState(false);
  useEffect(() => setCanListen(!!Rec()), []);
  return (
    <div className="question speak">
      <p className="question-label">Listen and say it</p>
      <p className="question-text">{screen.prompt}</p>
      {!canListen && (
        <p className="muted say-note">
          Speech checking needs a browser like Chrome. You can still listen to each line and repeat it aloud.
        </p>
      )}
      <ul className="say-lines">
        {screen.lines.map((l) => (
          <SayLine key={l} line={l} />
        ))}
      </ul>
      {!done && (
        <button
          className="btn"
          onClick={() => {
            setDone(true);
            onDone();
          }}
        >
          I've practised these
        </button>
      )}
    </div>
  );
}
