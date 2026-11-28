/**
 * Pseudocode in lesson text: a block of lines in Cambridge style (keywords in capitals, ← for assignment,
 * four-space indents, THEN/ELSE two spaces). RichText shows it in a code box.
 */
export const code = (...lines: string[]) => "```\n" + lines.join("\n") + "\n```";
/** The same, with line numbers (for "which line has the error?"). */
export const numbered = (...lines: string[]) => "```numbered\n" + lines.join("\n") + "\n```";
