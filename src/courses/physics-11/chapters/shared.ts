import type { Option } from "../schema";

/** The board paper's assertion–reason options (as in the current sample papers). */
export const AR_OPTIONS = [
  "Both A and R are true, and R is the correct explanation of A.",
  "Both A and R are true, but R is not the correct explanation of A.",
  "A is true, but R is false.",
  "Both A and R are false.",
];

/** Assertion–reason options with the right one marked and feedback for each choice. */
export function ar(correct: number, feedback: [string, string, string, string]): Option[] {
  return AR_OPTIONS.map((text, i) => ({ text, correct: i === correct || undefined, feedback: feedback[i] }));
}
