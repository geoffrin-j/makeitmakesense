import type { Option } from "../schema";

/** The standard board-exam assertion–reason options. */
export const AR_OPTIONS = [
  "Both A and R are true, and R is the correct explanation of A.",
  "Both A and R are true, but R is not the correct explanation of A.",
  "A is true, but R is false.",
  "A is false, but R is true.",
];

/** Assertion–reason options with the right one marked and feedback for each choice. */
export function ar(correct: number, feedback: [string, string, string, string]): Option[] {
  return AR_OPTIONS.map((text, i) => ({ text, correct: i === correct || undefined, feedback: feedback[i] }));
}
