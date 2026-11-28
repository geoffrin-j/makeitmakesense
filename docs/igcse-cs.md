# IGCSE Computer Science (course `igcse-cs`)

Cambridge IGCSE Computer Science 0478, following the **2026–2028 syllabus** (version 6). Built the same way
as IGCSE Physics and Chemistry (`docs/igcse-physics.md`), with the differences below.

## Sources used
- Official syllabus PDF (cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf).
- `../IGCSE-COMPUTER SCIENCE` (read-only): the user's outline and notes (Computer Science (0478).pdf, two
  tracks), the Watson & Williams textbook, and topic-sorted questions from the older syllabus (CS/QP, CS/answers),
  for question style only. The 9608 papers are A Level. Questions on the site are our own.

## Papers
| Paper | Content | Format |
|---|---|---|
| 1 Computer Systems | Topics 1–6 (Section 1) | 1 h 45 min, 75 marks, short-answer and structured, no calculator |
| 2 Algorithms, Programming and Logic | Topics 7–10 (Section 2) | 1 h 45 min, 75 marks, includes a 15-mark scenario question |

No multiple-choice paper and no Core/Extended tiers (everyone sits both papers, grades A*–G), so the course
has no timed MCQ paper and no "Core only" filter. File sizes use 1024 (KiB, MiB …), as the syllabus requires.
Paper 2 marks pseudocode only, except the scenario question (pseudocode, Python, Visual Basic or Java).

## Unit 1 · Computer systems (Section 1, Paper 1)
| Chapter | Lessons |
|---|---|
| 1 Data representation | Binary and denary; hexadecimal; binary addition and overflow; logical shifts; two's complement; text and sound; images; storage units and file sizes; compression |
| 2 Data transmission | Packets and packet switching; transmission methods and USB; parity, checksum, echo check; check digits and ARQ; encryption |
| 3 Hardware | CPU and FDE cycle; CPU performance, instruction sets, embedded systems; input and output devices; sensors; primary and secondary storage; virtual memory and cloud; network hardware |
| 4 Software | System software and the OS; interrupts; languages, translators and IDEs |
| 5 The internet and its uses | Internet, web, URLs, browsers, DNS; cookies; digital currency and blockchain; cyber threats; keeping data safe |
| 6 Automated and emerging technologies | Automated systems; robotics; artificial intelligence |

32 lessons, 14 interactive visuals (`src/courses/igcse-cs/visuals.tsx`, classes `cs-*`): binary switches with
nibble hex, binary adder with carries and overflow, logical shifts, two's complement, sound sampling, pixel
resolution and colour depth, RLE, packet switching, parity check, FDE cycle stepper, compiler vs interpreter,
DNS lookup, automated greenhouse. The subject colour is teal (`--cs*` tokens, `.subject-computer-science`);
the answer checker is Byte.

## Unit 2 · Algorithms, programming and logic (Section 2, Paper 2)
| Chapter | Lessons |
|---|---|
| 7 Algorithm design and problem-solving | Program development life cycle; flowcharts and pseudocode; standard methods (totalling, counting, max/min/average, linear search, bubble sort); validation and verification; test data; trace tables and finding errors |
| 8 Programming | Variables, constants, data types, input/output; selection (IF, CASE); iteration (FOR, REPEAT, WHILE); strings, operators and library routines; procedures, functions and maintainable programs; arrays (1D, 2D); file handling |
| 9 Databases | Single-table databases; SQL (SELECT, FROM, WHERE, ORDER BY, SUM, COUNT, AND, OR) |
| 10 Boolean logic | Logic gates and truth tables; logic circuits and logic expressions |

17 lessons, written in Cambridge pseudocode as the syllabus prints it (keywords in capitals, ← for assignment,
four-space indents, THEN/ELSE two spaces); lessons say ← may be typed as <-. Code helper: `chapters/code.ts`.
Visuals (`visuals-u2.tsx`): flowchart and pseudocode side by side, linear search and bubble sort, trace-table
stepper (three algorithms), SQL query builder on a Books table, logic gate simulator, 3-input logic circuits.

## Practice bank (Unit 1: 294 questions; Unit 2: 261)
- Chapter scripts: `scripts/practice/igcse-cs/t1.py` … `t6.py`; binary, hex, parity bits, check digits and the
  parity block are computed in the scripts. Run a script, then `python3 scripts/practice/calc_schemes.py`.
- Forms (`FORMS["igcse-cs"]`): MCQ (practice only), definition, short answer, calculation, descriptive,
  **table** ("Tables & tick boxes") and structured. Counts (`PER["igcse-cs"]`), weighted by learning outcomes:
  Topic 1: 3 per pair with 6 calculations per level; Topic 2: 2; Topic 3: 4; Topics 4–6: 2; Topics 3–6 have no
  calculations. Per chapter: 72, 42, 72, 36, 36, 36.
- **Typed answers** (`kind: "typed"`, `TY(...)`): one or more boxes marked exactly on the device
  (`src/lib/typed.ts`): binary (with a required number of bits, so leading zeros count), hex (any case, 0x
  allowed), denary (± and the − sign), or short text with listed variants. One mark per box (or scaled).
- **Tick-box tables** (`kind: "grid"`, `GRID(...)`): rows × columns, one tick per row (or `multi`), marked
  per row and scaled to the marks, rounded down. Both kinds also work as parts of structured questions
  (`("typed", …)` and `("grid", …)` in `ST`), in exam mode, and score their share of marks in tests.
- File-size calculations (7) carry `calc` mark schemes; the marker knows bits, bytes, nibbles and
  KiB–EiB (powers of 1024; KB/MB/GB accepted as the same values).
- Chapter test: `paperBlueprint` (2 MCQ, definition, 2 short, 2 calculations, descriptive, 2 tables, 2
  structured); chapters without calculations skip those slots. Unit test: a Paper 1-style paper of about 60
  marks (about 85 minutes) at the real pace, 105 min / 75 marks.

- **Unit 2 (Paper 2)** scripts: `u2_7.py` … `u2_10.py`, helpers in `u2lib.py`: trace tables are worked out
  by running each algorithm in Python (`Tracer`), truth tables from the expressions (`truth`), SQL results
  from the tables (`select`), and figures for logic circuits (`circuit`, standard gate symbols) and flowcharts
  (`flow`). Counts per chapter (per level): Topic 7: 24, Topic 8: 26, Topic 9: 18, Topic 10: 19.
- New forms: **trace** ("Trace & truth tables": `kind: "trace"`, a table with given cells and cells to fill;
  trace tables marked by column, ignoring blank cells and row alignment; truth tables and query results by
  cells, `perMark` cells a mark) and **code** ("Writing algorithms": pseudocode and SQL answers with
  `code: true`, checked by Byte against mark points, with an example program shown afterwards; logic
  expressions typed with format `logic`, marked by truth table; fill-in-the-gap typed answers).
- Byte is told to judge pseudocode and SQL by logic, not exact syntax (`check-answer.mts`).
- Chapter tests and the unit test for Unit 2 use a Paper 2 layout (`byUnit[2]` in the registry): the unit
  test is about 50 marks at the real pace (105 min / 75 marks).
- Not yet: drawing logic circuits or flowcharts by hand (questions use "which circuit/flowchart" choices and
  descriptions instead), and the 15-mark scenario question as a single long task (structured questions and
  6-mark algorithms cover the skills).

## Status
| Unit | Lessons | Practice bank |
|---|---|---|
| 1 Computer systems (Topics 1–6) | 32 topics | 294 (40 typed-answer, 56 tick-box tables; 7 calculations marked by mark scheme) |
| 2 Algorithms, programming and logic (Topics 7–10) | 17 topics | 261 (45 trace/truth tables and query results, 45 writing algorithms, SQL and logic expressions, plus more inside structured questions) |

Next for Units 1 and 2: teacher review and a pilot with past-paper questions, as for Physics.
