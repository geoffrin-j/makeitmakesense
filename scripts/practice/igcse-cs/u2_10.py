"""IGCSE Computer Science Topic 10 Boolean logic: practice bank (Paper 2).
Run: python3 scripts/practice/igcse-cs/u2_10.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, TRACE, build
from u2lib import truth, ones, evaluate, circuit, gate_fig

LG, LC = "logic-gates", "logic-circuits"
GATES = ["NOT", "AND", "OR", "NAND", "NOR", "XOR"]
BIT = ["0", "1"]


def m(topic, name, level, q, right, wrongs, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], figure=figure)


def TT(topic, name, level, q, expr, inputs="ABC", marks=None, figure=None, explanation=None):
    """Complete the output column of a truth table (inputs given), marked by cells as mark schemes do."""
    rows = truth(expr, inputs)
    n = len(rows)
    marks = marks or (2 if n <= 4 else 4)
    return TRACE(topic, name, level, q, list(inputs) + ["X"], rows, list(range(len(inputs))), explanation or f"X = {expr}. Work out each row from the inputs.",
                 marks=marks, by="cells", per_mark=max(1, n // marks), figure=figure)


def EXPR(topic, name, level, q, expr, explanation, figure=None, marks=None):
    """Write a logic expression: marked by its truth table, so any equivalent expression is accepted."""
    return TY(topic, name, level, q, [("X =", expr, "logic")], explanation, form="code", figure=figure, marks=marks)


def multi(alt, *figs):
    return {"alt": alt, "panels": [f["panels"][0] for f in figs]}


# ---------- circuits ----------
C_AND_ORNOT = circuit("Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the outputs of the AND gate and the NOT gate go into an OR gate, whose output is X.",
                      [("AND", 60, 8, ["A", "B"]), ("NOT", 60, 58, ["C"]), ("OR", 150, 33, [0, 1])])
C_OR_ANDNOT = circuit("Logic circuit: inputs A and B go into an OR gate; input C goes into a NOT gate; the OR output and NOT output go into an AND gate, whose output is X.",
                      [("OR", 60, 8, ["A", "B"]), ("NOT", 60, 58, ["C"]), ("AND", 150, 33, [0, 1])])
C_XOR_AND = circuit("Logic circuit: inputs A and B go into an XOR gate; its output and input C go into an AND gate, whose output is X.",
                    [("XOR", 60, 8, ["A", "B"]), ("AND", 150, 30, [0, "C"])], h=72)
C_NOR_AND = circuit("Logic circuit: inputs A and B go into an OR gate, then a NOT gate; the NOT output and input C go into an AND gate, whose output is X.",
                    [("OR", 50, 8, ["A", "B"]), ("NOT", 110, 8, [0]), ("AND", 180, 28, [1, "C"])], w=260, h=70)
C_NAND_OR = circuit("Logic circuit: inputs A and B go into a NAND gate; its output and input C go into an OR gate, whose output is X.",
                    [("NAND", 60, 8, ["A", "B"]), ("OR", 150, 30, [0, "C"])], h=72)
C_NOTA_NOR = circuit("Logic circuit: input A goes into a NOT gate; inputs B and C go into a NOR gate; the NOT output and NOR output go into an OR gate, whose output is X.",
                     [("NOT", 60, 8, ["A"]), ("NOR", 60, 58, ["B", "C"]), ("OR", 150, 33, [0, 1])])
C_AND_XOR_NOT = circuit("Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the AND output and NOT output go into an XOR gate, whose output is X.",
                        [("AND", 60, 8, ["A", "B"]), ("NOT", 60, 58, ["C"]), ("XOR", 150, 33, [0, 1])])
C_TWO = circuit("Logic circuit: inputs A and B go into a NOR gate, whose output is X.", [("NOR", 60, 8, ["A", "B"])], w=140, h=46)

SYMBOLS = multi("Four logic gate symbols: (a) a D-shaped gate with a small circle at its output; (b) a gate with a curved back and pointed front; (c) a curved-back gate with an extra curved line behind it; (d) a curved-back gate with a small circle at its output.",
                gate_fig("NAND"), gate_fig("OR"), gate_fig("XOR"), gate_fig("NOR"))
for k, t in enumerate(["NAND", "OR", "XOR", "NOR"]): assert SYMBOLS["panels"][k]["items"][-3]["gate"] == t

CIRCUIT_CHOICE = multi("Four logic circuits, each with inputs A, B and C and output X. (a) A and B into an AND gate; C into a NOT gate; both into an OR gate. "
                       "(b) A and B into an OR gate; C into a NOT gate; both into an AND gate. (c) A and B into an XOR gate; its output and C into an AND gate. "
                       "(d) A and B into a NAND gate; its output and C into an OR gate.", C_AND_ORNOT, C_OR_ANDNOT, C_XOR_AND, C_NAND_OR)


def gates_row(a, b):
    return {g: str(int(evaluate(f"A {g} B" if g != "NOT" else "NOT A", {"A": a, "B": b}))) for g in GATES}


QS = [
# ================================ EASY ================================
m(LG, "and", "easy", r"What is the output of an AND gate when A = 1 and B = 0?", ("0", "Yes. AND needs both inputs to be 1."), [("1", "That would be OR."), ("It depends on the gate's size", "Only the inputs matter."), ("2", "Outputs are 0 or 1.")]),
m(LG, "not", "easy", r"How many inputs does a NOT gate have?", ("1", "Yes. It reverses a single input."), [("2", "All the other gates have two."), ("0", "It needs an input to reverse."), ("3", "Gates in this syllabus have at most two inputs.")]),
m(LG, "rows", "easy", r"How many rows (not counting the heading) does a truth table for two inputs have?", ("4", "Yes: 00, 01, 10, 11."), [("2", "That's for one input."), ("8", "That's for three inputs."), ("3", "Two inputs give 2 × 2 = 4 combinations.")]),
m(LG, "symbol", "easy", r"Which symbol is an XOR gate?", ("(c)", "Yes: the OR shape with an extra curved line behind it."), [("(a)", "That's NAND (AND shape with a circle)."), ("(b)", "That's OR."), ("(d)", "That's NOR (OR shape with a circle).")], figure=SYMBOLS),
W(LG, "def-or", "definition", 1, "easy", r"Describe the function of an OR gate.", "The output is 1 if either input or both inputs are 1 (it is 0 only when both are 0)."),
W(LG, "def-not", "definition", 1, "easy", r"Describe the function of a NOT gate.", "It has one input, and the output is the opposite of the input (0 becomes 1, 1 becomes 0)."),
W(LG, "short-xor-or", "short", 2, "easy", r"State the difference between the outputs of OR and XOR gates.", "When both inputs are 1, OR outputs 1 but XOR outputs 0.\nFor all other inputs their outputs are the same."),
W(LC, "desc-circuit", "descriptive", 3, "easy", r"Describe the logic circuit shown.", "Inputs A and B go into an AND gate.\nInput C goes into a NOT gate.\nThe outputs of the AND and NOT gates go into an OR gate, which gives X.", figure=C_AND_ORNOT),
GRID(LG, "g-out", "easy", r"Tick (✓) the output of each gate when A = 1 and B = 1.", BIT, [(g, int(gates_row(True, True)[g])) for g in ["AND", "OR", "NAND", "NOR", "XOR"]], "With both inputs 1: AND 1, OR 1, NAND 0, NOR 0, XOR 0."),
GRID(LG, "g-names", "easy", r"Tick (✓) the gate described in each row.", ["AND", "OR", "NOT", "XOR"], [("Output is 1 only if both inputs are 1", 0), ("Output is the opposite of the input", 2), ("Output is 1 if the inputs are different", 3), ("Output is 1 if at least one input is 1", 1)], "Both 1: AND. Opposite: NOT. Different: XOR. At least one: OR."),
TT(LG, "t-nand", "easy", r"Complete the truth table for a NAND gate.", "A NAND B", "AB", explanation="NAND is the opposite of AND: 1, 1, 1, 0."),
TT(LG, "t-nor", "easy", r"Complete the truth table for a NOR gate.", "A NOR B", "AB", explanation="NOR is the opposite of OR: 1, 0, 0, 0."),
TT(LC, "t-two", "easy", r"Complete the truth table for X = A AND NOT B.", "A AND NOT B", "AB", explanation="X is 1 only when A is 1 and B is 0."),
TT(LC, "t-circuit", "easy", r"Complete the truth table for the logic circuit.", "A NOR B", "AB", figure=C_TWO, explanation="The circuit is a single NOR gate: 1 only when both inputs are 0."),
EXPR(LC, "e-statement", "easy", r"A light L is on when switch A is on and switch B is on. Write a logic expression for L (write it as X = …).", "A AND B", "Both switches must be on: X = A AND B."),
EXPR(LC, "e-circuit", "easy", r"Write the logic expression for the logic circuit.", "(A AND B) OR NOT C", "X = (A AND B) OR NOT C.", figure=C_AND_ORNOT),
EXPR(LC, "e-not", "easy", r"A fan F is on when the temperature sensor T is on and the window sensor W is NOT on. Write a logic expression (as X = …), using T and W.", "T AND NOT W", "X = T AND NOT W."),
ST(LG, "st-gates", "easy", r"A logic gate has inputs A and B and output X. Its output is 1 only when both inputs are 0.", [
  ("mcq", r"Which gate is it?", [("NOR", True, "Yes."), ("NAND", False, "NAND is 0 only when both are 1."), ("AND", False, "AND is 1 only when both are 1."), ("XOR", False, "XOR is 0 when both are 0.")]),
  ("trace", r"Complete its truth table.", ["A", "B", "X"], truth("A NOR B", "AB"), [0, 1], "1, 0, 0, 0.", 2, "cells", 2),
  (r"Describe the symbol for this gate.", 1, "The OR shape (curved back, pointed front) with a small circle at the output."),
]),
ST(LC, "st-alarm", "easy", r"A greenhouse alarm X sounds when the temperature is too high (T = 1) or the door is open (D = 1).", [
  ("typed", r"Write the logic expression for X.", [("X =", "T OR D", "logic")], "X = T OR D."),
  ("trace", r"Complete the truth table.", ["T", "D", "X"], truth("T OR D", "TD"), [0, 1], "X is 0 only when T and D are both 0.", 2, "cells", 2),
  ("mcq", r"Which single gate is needed?", [("OR", True, "Yes."), ("AND", False, "AND would need both."), ("NOT", False, "NOT has one input."), ("XOR", False, "XOR would be 0 if both happen.")]),
]),
# ================================ AVERAGE ================================
m(LG, "nand-out", "average", r"Which gate gives the output 0 only when both inputs are 1?", ("NAND", "Yes."), [("NOR", "NOR is 0 unless both inputs are 0."), ("AND", "AND is 1 when both are 1."), ("XOR", "XOR is also 0 when both are 0.")]),
m(LC, "rows3", "average", r"How many rows does the truth table for a three-input circuit have?", ("8", "Yes: 2 × 2 × 2."), [("6", "Each input doubles the rows: 8."), ("9", "It's 2³, not 3²."), ("3", "That's the number of inputs.")]),
m(LC, "which-circuit", "average", r"Which circuit matches X = (A OR B) AND NOT C?", ("(b)", "Yes: OR then AND, with NOT C."), [("(a)", "That's (A AND B) OR NOT C."), ("(c)", "That's (A XOR B) AND C."), ("(d)", "That's (A NAND B) OR C.")], figure=CIRCUIT_CHOICE),
m(LC, "row-eval", "average", r"For X = (A XOR B) AND C, what is X when A = 1, B = 1, C = 1?", ("0", "Yes. A XOR B = 0, so the AND gives 0."), [("1", "1 XOR 1 is 0."), ("It can't be worked out", "Work out the XOR first."), ("2", "Outputs are 0 or 1.")]),
W(LG, "def-nor", "definition", 1, "average", r"Describe the function of a NOR gate.", "The output is 1 only when both inputs are 0 (it is the opposite of OR)."),
W(LG, "def-truth", "definition", 1, "average", r"State what a truth table shows.", "The output of a logic gate or circuit for every possible combination of inputs."),
W(LC, "short-order", "short", 2, "average", r"Explain why brackets are needed in the expression (A AND B) OR C.", "They show that A AND B is worked out first and then ORed with C.\nWithout them it could be read as A AND (B OR C), which is a different circuit."),
W(LC, "desc-from-tt", "descriptive", 3, "average", r"Explain how to write a logic expression from a truth table.", "Find each row where the output is 1.\nWrite each such row as its inputs joined with AND, using NOT for any input that is 0.\nJoin these row expressions together with OR."),
GRID(LC, "g-rows", "average", r"For X = (A AND B) OR NOT C, tick (✓) the output for each row.", BIT, [(f"A = {a}, B = {b}, C = {c}", int(evaluate("(A AND B) OR NOT C", dict(A=bool(a), B=bool(b), C=bool(c))))) for a, b, c in [(0, 0, 0), (0, 1, 1), (1, 1, 1), (1, 0, 1)]], "NOT C is 1 when C = 0, giving 1. With C = 1, X is 1 only when A and B are both 1."),
GRID(LG, "g-zero", "average", r"Tick (✓) the output of each gate when A = 0 and B = 0.", BIT, [(g, int(gates_row(False, False)[g])) for g in ["AND", "OR", "NAND", "NOR", "XOR"]], "With both inputs 0: AND 0, OR 0, NAND 1, NOR 1, XOR 0."),
TT(LC, "t-and-ornot", "average", r"Complete the truth table for the logic circuit.", "(A AND B) OR NOT C", figure=C_AND_ORNOT, explanation="X = (A AND B) OR NOT C: 1 whenever C = 0, and also for A = 1, B = 1, C = 1."),
TT(LC, "t-xor-and", "average", r"Complete the truth table for the logic circuit.", "(A XOR B) AND C", figure=C_XOR_AND, explanation="X = (A XOR B) AND C: 1 only when C = 1 and A and B are different (rows 011 and 101)."),
TT(LC, "t-expr", "average", r"Complete the truth table for X = (A OR B) AND NOT C.", "(A OR B) AND NOT C", explanation="1 when C = 0 and at least one of A and B is 1: rows 010, 100, 110."),
TT(LC, "t-statement", "average", r"A buzzer X sounds when the seat belt is not fastened (S = 0) and the engine is on (E = 1), or when the door is open (D = 1). Complete the truth table.", "(NOT S AND E) OR D", "SED", explanation="X = (NOT S AND E) OR D: every row with D = 1, plus S = 0, E = 1, D = 0."),
EXPR(LC, "e-circuit-b", "average", r"Write the logic expression for the logic circuit.", "(A XOR B) AND C", "X = (A XOR B) AND C.", figure=C_XOR_AND),
EXPR(LC, "e-statement-b", "average", r"A pump P switches on when the water level is low (L = 1) and the tank is not empty (T = 0), or when the manual switch is on (M = 1). Write the logic expression (as X = …), using L, T and M.", "(L AND NOT T) OR M", "X = (L AND NOT T) OR M."),
EXPR(LC, "e-table", "average", r"A truth table has inputs A and B, and X = 1 only in the rows A = 0, B = 1 and A = 1, B = 0. Write a logic expression for X.", "A XOR B", "X is 1 when the inputs are different: X = A XOR B (or (NOT A AND B) OR (A AND NOT B))."),
ST(LC, "st-security", "average", r"A security light X comes on when it is dark (D = 1) and movement is detected (M = 1), or when the test switch is on (S = 1).", [
  ("typed", r"Write the logic expression for X.", [("X =", "(D AND M) OR S", "logic")], "X = (D AND M) OR S."),
  ("trace", r"Complete the truth table.", ["D", "M", "S", "X"], truth("(D AND M) OR S", "DMS"), [0, 1, 2], "X is 1 for every row with S = 1, and for D = 1, M = 1.", 4, "cells", 2),
  (r"Describe the logic circuit for X.", 2, "D and M go into an AND gate.\nThe AND output and S go into an OR gate, whose output is X."),
]),
ST(LG, "st-nand", "average", r"Engineers can build any logic circuit from NAND gates only.", [
  ("trace", r"Complete the truth table for A NAND B.", ["A", "B", "X"], truth("A NAND B", "AB"), [0, 1], "1, 1, 1, 0.", 2, "cells", 2),
  ("mcq", r"If both inputs of a NAND gate are joined to the same input A, what does the gate do?", [("It works as a NOT gate", True, "Yes: A NAND A = NOT A."), ("It works as an AND gate", False, "1 NAND 1 = 0, 0 NAND 0 = 1: that's NOT."), ("Its output is always 1", False, "With A = 1 it gives 0."), ("Its output is always 0", False, "With A = 0 it gives 1.")]),
  (r"Explain how the NAND symbol differs from the AND symbol.", 1, "It has a small circle at the output (showing NOT)."),
]),
# ================================ DIFFICULT ================================
m(LC, "count-ones", "difficult", r"How many rows of the truth table for X = NOT (A OR B) AND C give X = 1?", (str(ones("NOT (A OR B) AND C")), "Yes: only A = 0, B = 0, C = 1."), [("3", "NOT (A OR B) is 1 only when A and B are both 0."), ("4", "C must also be 1."), ("0", "Row 001 gives 1.")]),
m(LC, "equivalent", "difficult", r"Which expression gives the same truth table as NOT (A AND B)?", ("A NAND B", "Yes. NAND is NOT AND."), [("A NOR B", "NOR is NOT OR."), ("NOT A AND NOT B", "That equals NOR."), ("A XOR B", "XOR is 0 when both are 0; NAND gives 1.")]),
m(LC, "from-tt", "difficult", r"A 3-input truth table has X = 1 only in row A = 1, B = 0, C = 1. Which expression fits?", ("A AND NOT B AND C", "Yes. Each input appears, with NOT for the 0."), [("A OR NOT B OR C", "OR gives 1 in many rows."), ("A AND B AND C", "B must be 0."), ("NOT A AND B AND NOT C", "That's row 010.")]),
m(LG, "xor-rows", "difficult", r"For how many of the 8 input rows is (A XOR B) XOR C equal to 1?", (str(ones("(A XOR B) XOR C")), "Yes: whenever an odd number of inputs are 1."), [("2", "Count rows with one or three 1s."), ("6", "Rows with two 1s give 0."), ("8", "Rows with zero or two 1s give 0.")]),
W(LG, "def-xor", "definition", 1, "difficult", r"Describe the function of an XOR gate.", "The output is 1 only when the two inputs are different (one is 0 and the other is 1)."),
W(LC, "def-expr", "definition", 1, "difficult", r"State what is meant by a logic expression.", "A way of writing a logic circuit's output in terms of its inputs and logic operators, e.g. X = (A AND B) OR C."),
W(LC, "short-not-simplify", "short", 2, "difficult", r"A student is asked to draw the circuit for X = NOT (A OR B) and draws a single NOR gate. Explain why this may not get the marks, even though the truth table is the same.", "Circuits must be drawn for the expression as given, without simplifying.\nSo it should be an OR gate followed by a NOT gate."),
W(LC, "desc-design", "descriptive", 4, "difficult", r"A machine M runs when the guard is closed (G = 1) and either the start button is pressed (S = 1) or the timer is on (T = 1), but never when the emergency stop is pressed (E = 1). Explain how to design the logic expression, and write it.", "The start button or the timer is needed: (S OR T).\nThe guard must also be closed: G AND (S OR T).\nThe emergency stop must not be pressed: AND NOT E.\nM = (G AND (S OR T)) AND NOT E."),
GRID(LC, "g-check", "difficult", r"For X = NOT A OR (B NOR C), tick (✓) the output for each row.", BIT, [(f"A = {a}, B = {b}, C = {c}", int(evaluate("NOT A OR (B NOR C)", dict(A=bool(a), B=bool(b), C=bool(c))))) for a, b, c in [(0, 1, 1), (1, 0, 0), (1, 1, 0), (1, 0, 1)]], "NOT A is 1 when A = 0. With A = 1, X is 1 only when B NOR C is 1, i.e. B = 0 and C = 0."),
GRID(LC, "g-same", "difficult", r"Tick (✓) whether each pair of expressions always gives the same output.", ["Same", "Different"], [("NOT (A OR B) and A NOR B", 0), ("NOT (A AND B) and NOT A AND NOT B", 1), ("A XOR B and (A OR B) AND NOT (A AND B)", 0), ("A NAND B and A NOR B", 1)], "NOR is NOT OR. NOT A AND NOT B equals NOR, not NAND. XOR is 'OR but not both'. NAND and NOR differ when one input is 1."),
TT(LC, "t-nor-and", "difficult", r"Complete the truth table for the logic circuit.", "NOT (A OR B) AND C", figure=C_NOR_AND, explanation="X = NOT (A OR B) AND C: 1 only for A = 0, B = 0, C = 1."),
TT(LC, "t-nota-nor", "difficult", r"Complete the truth table for the logic circuit.", "NOT A OR (B NOR C)", figure=C_NOTA_NOR, explanation="X = NOT A OR (B NOR C): every row with A = 0, plus A = 1, B = 0, C = 0."),
TT(LC, "t-xor3", "difficult", r"Complete the truth table for the logic circuit.", "(A AND B) XOR NOT C", figure=C_AND_XOR_NOT, explanation="X = (A AND B) XOR NOT C: 1 when exactly one of (A AND B) and NOT C is 1."),
TT(LC, "t-statement-b", "difficult", r"An oven heater H is on when the door is closed (D = 1) and the temperature is below the setting (T = 0), unless the timer has finished (F = 1). Complete the truth table.", "D AND NOT T AND NOT F", "DTF", explanation="H = D AND NOT T AND NOT F: only the row D = 1, T = 0, F = 0."),
EXPR(LC, "e-circuit-c", "difficult", r"Write the logic expression for the logic circuit.", "NOT (A OR B) AND C", "X = NOT (A OR B) AND C (or (A NOR B) AND C).", figure=C_NOR_AND),
EXPR(LC, "e-table-b", "difficult", r"A truth table for inputs A, B and C has X = 1 only in the rows 001 and 111. Write a logic expression for X.", "(NOT A AND NOT B AND C) OR (A AND B AND C)", "One AND term per row with output 1, joined with OR: X = (NOT A AND NOT B AND C) OR (A AND B AND C)."),
EXPR(LC, "e-statement-c", "difficult", r"A car's warning light W comes on if the fuel is low (F = 1) or the oil pressure is low (P = 1), but only while the engine is running (E = 1). Write the logic expression (as X = …), using F, P and E.", "(F OR P) AND E", "X = (F OR P) AND E."),
ST(LC, "st-machine", "difficult", r"A drinks machine dispenses (X = 1) when a coin is inserted (C = 1) and a drink is selected (S = 1), as long as the machine is not empty (E = 0).", [
  ("typed", r"Write the logic expression for X.", [("X =", "C AND S AND NOT E", "logic")], "X = (C AND S) AND NOT E."),
  ("trace", r"Complete the truth table.", ["C", "S", "E", "X"], truth("(C AND S) AND NOT E", "CSE"), [0, 1, 2], "Only C = 1, S = 1, E = 0 gives 1.", 4, "cells", 2),
  (r"Describe a logic circuit for X using two-input gates.", 3, "C and S go into an AND gate.\nE goes into a NOT gate.\nThe AND output and the NOT output go into a second AND gate, whose output is X."),
]),
ST(LC, "st-circuit", "difficult", r"Study the logic circuit.", [
  ("typed", r"Write the logic expression for the circuit.", [("X =", "(A AND B) XOR NOT C", "logic")], "X = (A AND B) XOR NOT C."),
  ("trace", r"Complete the truth table.", ["A", "B", "C", "X"], truth("(A AND B) XOR NOT C"), [0, 1, 2], "Work out A AND B and NOT C for each row, then XOR them.", 4, "cells", 2),
  ("mcq", r"For which inputs is X = 1 when A AND B = 1?", [("C = 1", True, "Yes: 1 XOR NOT 1 = 1 XOR 0 = 1."), ("C = 0", False, "Then NOT C = 1, and 1 XOR 1 = 0."), ("Any value of C", False, "C changes the XOR result."), ("Never", False, "Row 111 gives 1.")]),
], figure=C_AND_XOR_NOT),
]

assert ones("NOT (A OR B) AND C") == 1 and ones("(A XOR B) XOR C") == 4

if __name__ == "__main__":
    build("igcse-cs", "boolean-logic", QS)
