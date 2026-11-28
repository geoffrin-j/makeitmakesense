"""IGCSE Computer Science Topic 7 Algorithm design and problem-solving: practice bank (Paper 2).
Run: python3 scripts/practice/igcse-cs/u2_7.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, TRACE, build
from u2lib import code, numbered, model, Tracer, flow

DLC, FP, SM, VV, TD, TT = "development-life-cycle", "flowcharts-pseudocode", "standard-methods", "validation-verification", "test-data", "trace-tables"
TDCOLS = ["Normal", "Abnormal", "Extreme"]


def m(topic, name, level, q, right, wrongs, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], figure=figure)


def C(topic, name, level, marks, q, points, *lines):
    """A write-the-algorithm question (form "code"): mark points and an example answer."""
    return W(topic, name, "code", marks, level, q, model(points, *lines), code=True)


# ---------- traces worked out in Python ----------
def tr_total(nums):
    t = Tracer("Total", "Count", "Number", "OUTPUT")
    total = count = 0
    t.set(Total=0, Count=0)
    while True:
        n = nums[count]; t.set(Number=n)
        total += n; t.set(Total=total)
        count += 1; t.set(Count=count)
        if count == len(nums): break
    t.out(total)
    return t.rows()


def tr_for_square():
    t = Tracer("Count", "Square", "OUTPUT")
    for c in range(1, 5):
        t.set(Count=c); t.set(Square=c * c); t.out(c * c)
    return t.rows()


def tr_pass(marks):
    t = Tracer("Mark", "Passes", "OUTPUT")
    p = 0; t.set(Passes=0)
    for mk in marks:
        t.set(Mark=mk)
        if mk >= 40: p += 1; t.set(Passes=p)
    t.out(p)
    return t.rows()


def tr_max(vals):
    t = Tracer("Index", "Max", "Min", "OUTPUT")
    mx = mn = vals[0]; t.set(Max=mx, Min=mn)
    for i in range(2, len(vals) + 1):
        t.set(Index=i); v = vals[i - 1]
        if v > mx: mx = v; t.set(Max=mx)
        if v < mn: mn = v; t.set(Min=mn)
    t.out(mx); t.out(mn)
    return t.rows()


def tr_search(names, target):
    t = Tracer("Index", "Found", "OUTPUT")
    found, i = False, 1
    t.set(Found=found, Index=i)
    while True:
        if names[i - 1] == target: found = True; t.set(Found=True)
        else: i += 1; t.set(Index=i)
        if found or i > len(names): break
    t.out(i if found else "Not found")
    return t.rows()


def tr_bubble_pass(vals):
    t = Tracer("Index", "Temp", "V1", "V2", "V3", "V4")
    v = list(vals)
    t.set(V1=v[0], V2=v[1], V3=v[2], V4=v[3])
    for i in range(1, 4):
        t.set(Index=i)
        if v[i - 1] > v[i]:
            temp = v[i - 1]; t.set(Temp=temp)
            v[i - 1] = v[i]; t.put(f"V{i}", v[i - 1])
            v[i] = temp; t.put(f"V{i + 1}", v[i])
    return t.rows()


def tr_while_x(x0):
    t = Tracer("X", "Y", "OUTPUT")
    x, y = x0, 0; t.set(X=x, Y=y)
    while x > 1:
        x = x // 2 if x % 2 == 0 else 3 * x + 1; t.set(X=x)
        y += 1; t.set(Y=y)
    t.out(y)
    return t.rows()


def tr_digits(n):
    t = Tracer("Number", "Digit", "Sum", "OUTPUT")
    s = 0; t.set(Number=n, Sum=0)
    while n > 0:
        d = n % 10; t.set(Digit=d)
        s += d; t.set(Sum=s)
        n //= 10; t.set(Number=n)
    t.out(s)
    return t.rows()


def tr_flow(nums):
    """Flowchart: Count ← 0, Total ← 0; input N; IF N > 0 add to Total and Count; repeat until N = 0."""
    t = Tracer("N", "Total", "Count", "OUTPUT")
    total = count = 0; t.set(Total=0, Count=0)
    for n in nums:
        t.set(N=n)
        if n == 0: break
        if n > 0: total += n; count += 1; t.set(Total=total, Count=count)
    t.out(total); t.out(count)
    return t.rows()


FLOW_POS = flow(
    "Flowchart: Start; process Total ← 0, Count ← 0; input N; decision N = 0? Yes leads to output Total and Count then Stop. "
    "No leads to decision N > 0? Yes leads to process Total ← Total + N, Count ← Count + 1, then back to input N; No leads straight back to input N.",
    [("terminator", 110, 16, 70, 20, "Start"), ("process", 110, 54, 130, 30, "Total ← 0\nCount ← 0"), ("io", 110, 98, 90, 24, "INPUT N"),
     ("decision", 110, 146, 90, 40, "N = 0?"), ("decision", 110, 206, 90, 40, "N > 0?"), ("process", 110, 262, 150, 30, "Total ← Total + N\nCount ← Count + 1"),
     ("io", 205, 146, 50, 40, "OUTPUT\nTotal,\nCount"), ("terminator", 205, 200, 46, 18, "Stop")],
    [[(110, 26), (110, 39)], [(110, 69), (110, 86)], [(110, 110), (110, 126)], [(155, 146), (178, 146), "Yes"], [(205, 166), (205, 191)],
     [(110, 166), (110, 186), "No"], [(110, 226), (110, 247), "Yes"], [(110, 277), (110, 292), (16, 292), (16, 98), (62, 98)],
     [(65, 206), (30, 206), (30, 98), "No"]],
    w=240, h=300)

QS = [
# ================================ EASY ================================
m(DLC, "stages", "easy", r"Which is the correct order of the program development life cycle?", ("Analysis, design, coding, testing", "Yes."), [("Design, analysis, testing, coding", "Analysis comes first; testing last."), ("Coding, testing, analysis, design", "Code is written after the design."), ("Analysis, coding, design, testing", "Design comes before coding.")]),
m(FP, "terminator", "easy", r"Which flowchart symbol is used for Start and Stop?", ("Terminator (rounded ends)", "Yes."), [("Decision (diamond)", "A diamond is a decision."), ("Process (rectangle)", "A rectangle is a process."), ("Input/output (parallelogram)", "That's for INPUT and OUTPUT.")]),
m(SM, "count-init", "easy", r"Before a loop that counts how many marks are over 50, what should the counter be set to?", ("0", "Yes. Nothing has been counted yet."), [("1", "Starting at 1 would count one too many."), ("50", "50 is the pass mark, not the count."), ("The first mark", "That's how a maximum starts, not a count.")]),
m(VV, "presence", "easy", r"Which validation check makes sure a user has not left the Surname box empty?", ("Presence check", "Yes."), [("Length check", "A length check counts characters."), ("Range check", "A range check tests limits on a value."), ("Visual check", "That's verification.")]),
W(DLC, "def-abstraction", "definition", 1, "easy", r"State what is meant by abstraction.", "Removing unnecessary details from a problem so only the important parts are kept."),
W(VV, "def-validation", "definition", 1, "easy", r"State what is meant by validation.", "An automatic check that input data is sensible and follows set rules before it is accepted."),
W(DLC, "short-stages", "short", 2, "easy", r"Name the four stages of the program development life cycle, in order.", "Analysis and then design.\nCoding and then testing."),
W(SM, "short-counting", "short", 2, "easy", r"Describe how counting is done in an algorithm.", "A counter variable is set to 0 before the loop.\nEach time the event happens, 1 is added to it: Count ← Count + 1."),
W(TD, "short-normal", "short", 2, "easy", r"A program accepts ages from 11 to 16. Give one example of normal data and one example of abnormal data.", "Normal data: any whole number from 11 to 16, e.g. 14.\nAbnormal data: a value that should be rejected, e.g. 25 (or −3, or \"twelve\")."),
W(VV, "desc-checks", "descriptive", 3, "easy", r"Describe a range check, a length check and a type check, giving an example of each.", "A range check makes sure a value is between a lower and an upper limit, e.g. a mark from 0 to 100.\nA length check makes sure the data has a set number of characters, or is within a limit, e.g. a password of at least 8 characters.\nA type check makes sure the data is the right data type, e.g. an age is a whole number."),
W(FP, "desc-decision", "descriptive", 3, "easy", r"Describe how a decision and a loop are shown in a flowchart.", "A decision is shown by a diamond containing a question or condition.\nTwo flow lines leave it, labelled Yes and No (or True and False).\nA loop is shown by a flow line that goes back from a decision to an earlier step."),
GRID(TD, "g-ages", "easy", r"A program accepts whole numbers from 1 to 10. Tick (✓) the type of test data for each value.", TDCOLS, [("5", 0), ("10", 2), ("15", 1), ("1", 2), ("\"seven\"", 1)], "5 is normal; 1 and 10 are the smallest and largest accepted (extreme); 15 and \"seven\" should be rejected (abnormal)."),
GRID(VV, "g-checks", "easy", r"Tick (✓) one box to show whether each is a validation check or a verification check.", ["Validation", "Verification"], [("Range check", 0), ("Double entry check", 1), ("Format check", 0), ("Visual check", 1), ("Presence check", 0)], "Range, format and presence checks are validation (data is sensible); double entry and visual checks are verification (data copied accurately)."),
GRID(FP, "g-symbols", "easy", r"Tick (✓) the flowchart symbol used for each step.", ["Terminator", "Process", "Input/output", "Decision"], [("Start", 0), ("Total ← Total + Mark", 1), ("INPUT Mark", 2), ("Is Mark > 50?", 3)], "Start: terminator. Assignment: process. INPUT: input/output. A question with two outcomes: decision."),
TRACE(TT, "t-total", "easy", r"Complete the trace table for this algorithm. The inputs are 6, 3, 8." + "\n" + code("Total ← 0", "Count ← 0", "REPEAT", "    INPUT Number", "    Total ← Total + Number", "    Count ← Count + 1", "UNTIL Count = 3", "OUTPUT Total"), ["Total", "Count", "Number", "OUTPUT"], tr_total([6, 3, 8]), [], "Total: 0, 6, 9, 17. Count: 0, 1, 2, 3. Number: 6, 3, 8. Output: 17."),
TRACE(TT, "t-square", "easy", r"Complete the trace table for this algorithm." + "\n" + code("FOR Count ← 1 TO 4", "    Square ← Count * Count", "    OUTPUT Square", "NEXT Count"), ["Count", "Square", "OUTPUT"], tr_for_square(), [], "Count goes 1 to 4; each Square is Count × Count and is output: 1, 4, 9, 16."),
TRACE(SM, "t-pass", "easy", r"Complete the trace table for this algorithm. The marks input are 35, 62, 40, 18." + "\n" + code("Passes ← 0", "FOR Student ← 1 TO 4", "    INPUT Mark", "    IF Mark >= 40", "      THEN", "        Passes ← Passes + 1", "    ENDIF", "NEXT Student", "OUTPUT Passes"), ["Mark", "Passes", "OUTPUT"], tr_pass([35, 62, 40, 18]), [], "Passes starts at 0 and increases for 62 and 40 (40 >= 40 is true). Output: 2."),
TRACE(TT, "t-flow", "easy", r"Complete the trace table for the flowchart, using the inputs 4, −2, 5, 0.", ["N", "Total", "Count", "OUTPUT"], tr_flow([4, -2, 5, 0]), [], "4 is added (Total 4, Count 1); −2 is not positive, so nothing changes; 5 is added (Total 9, Count 2); 0 ends the loop and 9 and 2 are output.", figure=FLOW_POS),
C(SM, "c-total5", "easy", 4, r"Write pseudocode to input 5 numbers and output their total.", ["Initialises a total to 0 before the loop.", "Uses a loop that runs 5 times (e.g. FOR … 1 TO 5).", "Inputs a number inside the loop and adds it to the total.", "Outputs the total after the loop."], "Total ← 0", "FOR Count ← 1 TO 5", "    INPUT Number", "    Total ← Total + Number", "NEXT Count", "OUTPUT Total"),
C(VV, "c-range", "easy", 3, r"Write pseudocode to input a number from 1 to 10, asking again until a valid number is entered.", ["Uses a loop that repeats the input (e.g. REPEAT … UNTIL).", "Inputs the number inside the loop (with a prompt).", "Ends the loop only when Number >= 1 AND Number <= 10."], "REPEAT", "    OUTPUT \"Enter a number from 1 to 10\"", "    INPUT Number", "UNTIL Number >= 1 AND Number <= 10"),
C(SM, "c-positives", "easy", 4, r"Write pseudocode to input 20 numbers and output how many of them are positive (greater than 0).", ["Initialises a counter to 0 before the loop.", "Loops 20 times, inputting a number each time.", "Uses IF Number > 0 to add 1 to the counter.", "Outputs the counter after the loop."], "Count ← 0", "FOR Index ← 1 TO 20", "    INPUT Number", "    IF Number > 0", "      THEN", "        Count ← Count + 1", "    ENDIF", "NEXT Index", "OUTPUT Count"),
TY(SM, "c-fill", "easy", r"Complete the missing parts of this algorithm, which counts how many of 10 input temperatures are below 0." + "\n" + code("Count ← (i)", "FOR Day ← 1 TO 10", "    INPUT Temperature", "    IF Temperature (ii)", "      THEN", "        Count ← (iii)", "    ENDIF", "NEXT Day", "OUTPUT Count"), [("(i)", "0", "denary"), ("(ii)", ["< 0", "<0"], "text"), ("(iii)", ["Count + 1", "Count+1", "1 + Count", "1+Count"], "text")], "The count starts at 0; the condition is Temperature < 0; each match adds 1: Count + 1.", form="code"),
ST(DLC, "st-quiz", "easy", r"A teacher wants a program that asks 10 quiz questions, inputs each answer, and outputs the student's score at the end. The scores are saved in a file.", [
  ("mcq", r"In which stage of the program development life cycle are the requirements of the program identified?", [("Analysis", True, "Yes."), ("Design", False, "Design plans how the requirements will be met."), ("Coding", False, "Coding writes the program."), ("Testing", False, "Testing checks it.")]),
  (r"Identify the input, process, output and storage in this program.", 4, "Input: the student's answers.\nProcess: checking each answer and adding to the score.\nOutput: the score shown at the end.\nStorage: the scores saved in the file."),
  (r"Explain one benefit of decomposing this problem.", 1, "Each smaller part (asking questions, marking, saving) is easier to design, code and test separately."),
]),
ST(TD, "st-test", "easy", r"A program accepts a password length from 6 to 12 characters.", [
  ("grid", r"Tick (✓) the type of test data for each password length.", TDCOLS, [("8", 0), ("12", 2), ("3", 1), ("6", 2)], "8 is normal; 6 and 12 are extreme; 3 is abnormal."),
  (r"Give the boundary data for the upper limit.", 2, "12 characters, which should be accepted.\n13 characters, which should be rejected."),
  (r"Explain why the program should be tested with abnormal data.", 1, "To check that invalid data is rejected rather than accepted."),
]),
# ================================ AVERAGE ================================
m(SM, "max-init", "average", r"An algorithm finds the highest of 10 temperatures, some of which are below 0. What should Max be set to before the loop?", ("The first temperature", "Yes. It then compares the rest with a real value."), [("0", "If all values are negative, Max would wrongly stay 0."), ("100", "Nothing would ever be bigger than 100."), ("−1", "All values might be below −1.")]),
m(SM, "linear-unsorted", "average", r"Which statement about a linear search is true?", ("It works on a list that is not sorted", "Yes. It checks each item in turn."), [("The list must be sorted first", "That's not needed for a linear search."), ("It always checks every item", "It stops when the item is found."), ("It sorts the list as it searches", "It doesn't change the list.")]),
m(TT, "dry-run", "average", r"What is a dry run?", ("Working through an algorithm by hand with test data", "Yes."), [("Running a program with no data", "A dry run uses test data."), ("Compiling a program", "A dry run is done by hand."), ("Testing hardware", "It traces an algorithm.")]),
m(TD, "boundary", "average", r"A program accepts marks from 0 to 100. Which pair is boundary data for the lower limit?", ("0 and −1", "Yes: the smallest accepted value and the largest rejected value below it."), [("0 and 100", "Those are the extreme values."), ("−1 and −2", "Both are rejected."), ("1 and 2", "Both are normal data.")]),
W(TD, "def-extreme", "definition", 1, "average", r"State what is meant by extreme test data.", "The largest and smallest values that should be accepted."),
W(VV, "def-verification", "definition", 1, "average", r"State what is meant by verification.", "A check that data has been entered or copied accurately, so it matches the original."),
W(SM, "short-temp", "short", 2, "average", r"Explain why a bubble sort uses a temporary variable when swapping two values.", "When one value is overwritten by the other, its original value would be lost.\nThe temporary variable stores it so it can be copied into the other position."),
W(VV, "short-double", "short", 2, "average", r"Describe how a double entry check works.", "The data is entered twice.\nThe two entries are compared, and if they don't match the data must be entered again."),
W(DLC, "short-structure", "short", 2, "average", r"Explain what a structure diagram shows.", "It shows how a system is broken down (decomposed) into sub-systems.\nEach level shows smaller parts of the level above, like a tree."),
W(SM, "desc-linear", "descriptive", 3, "average", r"Describe how a linear search finds whether a name is in a list of 50 names.", "Start at the first name in the list.\nCompare each name with the name being searched for, in turn.\nStop when it is found (output the position) or when all 50 names have been checked (output not found)."),
W(TD, "desc-types", "descriptive", 4, "average", r"A program accepts temperatures from −10 to 40. Describe the four types of test data, with an example of each for this program.", "Normal data is data that should be accepted, e.g. 20.\nAbnormal data should be rejected, e.g. 55 or \"hot\".\nExtreme data is the largest and smallest accepted values: −10 and 40.\nBoundary data is each limit with the value just outside it, e.g. 40 and 41 (or −10 and −11)."),
GRID(VV, "g-names", "average", r"Tick (✓) the validation check described in each row.", ["Range", "Length", "Format", "Presence"], [("A postcode must be two letters followed by three digits", 2), ("A quantity must be from 1 to 99", 0), ("A password must have at least 8 characters", 1), ("An email address must be entered", 3)], "Pattern: format. Limits on a value: range. Number of characters: length. Not left blank: presence."),
GRID(SM, "g-methods", "average", r"Tick (✓) the standard method each statement belongs to.", ["Totalling", "Counting", "Linear search", "Bubble sort"], [("Compares neighbouring items and swaps them", 3), ("Adds each value to a running total", 0), ("Checks each item in turn until found", 2), ("Adds 1 each time a condition is met", 1)], "Swapping neighbours: bubble sort. Running total: totalling. Checking each item: linear search. Adding 1: counting."),
GRID(DLC, "g-stages", "average", r"Tick (✓) the stage of the program development life cycle in which each task is done.", ["Analysis", "Design", "Coding", "Testing"], [("Drawing a flowchart", 1), ("Identifying the requirements", 0), ("Writing program code and testing each module", 2), ("Running the program with test data", 3), ("Abstraction", 0)], "Requirements and abstraction: analysis. Flowcharts: design. Writing code with iterative testing: coding. Test data on the finished program: testing."),
TRACE(SM, "t-maxmin", "average", r"Complete the trace table. Values holds 7, 3, 12, 5, 1 at indexes 1 to 5." + "\n" + code("Max ← Values[1]", "Min ← Values[1]", "FOR Index ← 2 TO 5", "    IF Values[Index] > Max", "      THEN", "        Max ← Values[Index]", "    ENDIF", "    IF Values[Index] < Min", "      THEN", "        Min ← Values[Index]", "    ENDIF", "NEXT Index", "OUTPUT Max", "OUTPUT Min"), ["Index", "Max", "Min", "OUTPUT"], tr_max([7, 3, 12, 5, 1]), [], "Max: 7 then 12. Min: 7, 3, then 1. Index runs 2 to 5. Outputs 12 then 1."),
TRACE(SM, "t-search", "average", r"Complete the trace table when Target is \"Eve\". Names holds \"Ali\", \"Bo\", \"Eve\", \"Kim\" at indexes 1 to 4." + "\n" + code("Found ← FALSE", "Index ← 1", "REPEAT", "    IF Names[Index] = Target", "      THEN", "        Found ← TRUE", "      ELSE", "        Index ← Index + 1", "    ENDIF", "UNTIL Found OR Index > 4", "IF Found", "  THEN", "    OUTPUT Index", "  ELSE", "    OUTPUT \"Not found\"", "ENDIF"), ["Index", "Found", "OUTPUT"], tr_search(["Ali", "Bo", "Eve", "Kim"], "Eve"), [], "Index goes 1, 2, 3; at index 3 Names[3] = \"Eve\", so Found becomes TRUE and 3 is output."),
TRACE(TT, "t-digits", "average", r"Complete the trace table when Number is 472." + "\n" + code("Sum ← 0", "WHILE Number > 0 DO", "    Digit ← MOD(Number, 10)", "    Sum ← Sum + Digit", "    Number ← DIV(Number, 10)", "ENDWHILE", "OUTPUT Sum"), ["Number", "Digit", "Sum", "OUTPUT"], tr_digits(472), [], "Each pass takes the last digit (MOD 10), adds it, and removes it (DIV 10): digits 2, 7, 4; Sum 2, 9, 13; Number 47, 4, 0. Output 13."),
TRACE(TT, "t-total-b", "average", r"Complete the trace table for this algorithm. The inputs are 12, 5, 9, 4." + "\n" + code("Total ← 0", "Count ← 0", "REPEAT", "    INPUT Number", "    Total ← Total + Number", "    Count ← Count + 1", "UNTIL Count = 4", "OUTPUT Total"), ["Total", "Count", "Number", "OUTPUT"], tr_total([12, 5, 9, 4]), [], "Total: 0, 12, 17, 26, 30. Count: 0 to 4. Output 30."),
C(SM, "c-average", "average", 5, r"Write pseudocode to input 30 test marks, then output the average mark and the highest mark.", ["Initialises Total to 0 (and Highest, e.g. to −1 or the first mark).", "Loops 30 times, inputting a mark each time.", "Adds each mark to Total.", "Updates Highest when a mark is greater than it.", "Outputs Total / 30 and Highest after the loop."], "Total ← 0", "Highest ← -1", "FOR Student ← 1 TO 30", "    INPUT Mark", "    Total ← Total + Mark", "    IF Mark > Highest", "      THEN", "        Highest ← Mark", "    ENDIF", "NEXT Student", "OUTPUT \"Average: \", Total / 30", "OUTPUT \"Highest: \", Highest"),
C(VV, "c-double", "average", 4, r"Write pseudocode for a double entry check: input a new PIN twice, and repeat until both entries match. Then output \"PIN set\".", ["Uses a loop (e.g. REPEAT … UNTIL).", "Inputs the PIN twice inside the loop, with prompts.", "Ends the loop when the two entries are equal.", "Outputs \"PIN set\" after the loop."], "REPEAT", "    OUTPUT \"Enter new PIN\"", "    INPUT Pin1", "    OUTPUT \"Enter PIN again\"", "    INPUT Pin2", "UNTIL Pin1 = Pin2", "OUTPUT \"PIN set\""),
C(SM, "c-search", "average", 5, r"An array Codes[1:100] holds product codes. Write pseudocode to input a code and use a linear search to output its position, or \"Not found\".", ["Inputs the code to search for.", "Sets Found to FALSE and the index to 1 before the loop.", "Compares Codes[Index] with the code, setting Found to TRUE if equal, otherwise adding 1 to the index.", "Stops the loop when found or when the index passes 100.", "Outputs the position if found, otherwise \"Not found\"."], "INPUT Target", "Found ← FALSE", "Index ← 1", "REPEAT", "    IF Codes[Index] = Target", "      THEN", "        Found ← TRUE", "      ELSE", "        Index ← Index + 1", "    ENDIF", "UNTIL Found OR Index > 100", "IF Found", "  THEN", "    OUTPUT Index", "  ELSE", "    OUTPUT \"Not found\"", "ENDIF"),
TY(TT, "c-errors", "average", r"This algorithm should output the total of 10 input numbers. Give the number of the line with the error, and the corrected line." + "\n" + numbered("Total ← 0", "FOR Count ← 1 TO 10", "    INPUT Number", "    Total ← Total * Number", "NEXT Count", "OUTPUT Total"), [("Line number", "4", "denary"), ("Corrected line", ["Total ← Total + Number", "Total <- Total + Number", "Total = Total + Number", "Total ← Number + Total", "Total <- Number + Total"], "text")], "Line 4 multiplies instead of adding: it should be Total ← Total + Number.", form="code"),
ST(SM, "st-sort", "average", r"An array Values[1:4] holds 9, 4, 7, 2. A bubble sort puts it in ascending order. Part of the algorithm is:" + "\n" + code("FOR Index ← 1 TO 3", "    IF Values[Index] > Values[Index + 1]", "      THEN", "        Temp ← Values[Index]", "        Values[Index] ← Values[Index + 1]", "        Values[Index + 1] ← Temp", "    ENDIF", "NEXT Index"), [
  ("trace", r"Complete the trace table for one pass (V1 to V4 are Values[1] to Values[4]).", ["Index", "Temp", "V1", "V2", "V3", "V4"], tr_bubble_pass([9, 4, 7, 2]), [], "9 > 4: swap (Temp 9); 9 > 7: swap; 9 > 2: swap. After the pass: 4, 7, 2, 9."),
  ("typed", r"Write the list after this first pass, separated by commas.", [("List", ["4,7,2,9", "4, 7, 2, 9"], "text")], "4, 7, 2, 9: the largest value has moved to the end."),
  (r"Explain how the full algorithm knows when the list is sorted.", 2, "A flag (e.g. Swapped) records whether any swap was made in a pass.\nWhen a pass makes no swaps, the list is sorted and the loop stops."),
]),
ST(VV, "st-signup", "average", r"A website sign-up form asks for a username (5 to 15 characters), a date of birth and an email address, which is entered twice.", [
  ("grid", r"Tick (✓) the check being used in each case.", ["Length check", "Presence check", "Double entry check", "Format check"], [("The username must have 5 to 15 characters", 0), ("The email is typed twice and compared", 2), ("The date must be in the form DD/MM/YYYY", 3), ("The username box can't be left blank", 1)], "Number of characters: length. Typed twice: double entry (verification). Pattern: format. Not blank: presence."),
  (r"Explain why entering the email twice is verification, not validation.", 2, "It checks that the email has been typed accurately, matching what the user intended.\nIt doesn't check the email follows rules or is sensible (that would be validation)."),
  (r"State why validation can't make sure the date of birth is correct.", 1, "A wrong date can still be sensible and pass the checks (validation only checks data is reasonable)."),
]),
# ================================ DIFFICULT ================================
m(SM, "bubble-passes", "difficult", r"A bubble sort with a Swapped flag sorts the list 1, 2, 3, 5, 4. How many passes does it make?", ("2", "Yes. Pass 1 swaps 5 and 4; pass 2 makes no swaps, so it stops."), [("1", "The flag needs a pass with no swaps before it stops."), ("4", "The Swapped flag stops it early."), ("5", "It never needs more passes than items − 1.")]),
m(TT, "loop-times", "difficult", r"How many times is the OUTPUT statement executed?" + "\n" + code("FOR i ← 1 TO 4", "    FOR j ← i TO 4", "        OUTPUT i * j", "    NEXT j", "NEXT i"), ("10", "Yes: 4 + 3 + 2 + 1."), [("16", "The inner loop starts at i, not 1."), ("8", "Count each inner loop: 4, 3, 2, 1."), ("4", "The inner loop runs several times for each i.")]),
m(TD, "flaw", "difficult", r"A validation loop is `UNTIL Age > 11 AND Age < 16`, but ages 11 to 16 should be accepted. Which test data shows the error?", ("11 and 16 (extreme data)", "Yes. Both are wrongly rejected; it should use >= and <=."), [("13", "13 is accepted either way."), ("25", "25 is rejected either way."), ("−4", "−4 is rejected either way.")]),
m(VV, "format-vs-type", "difficult", r"A car registration must be 2 letters, 2 digits, a space, then 3 letters (e.g. AB12 CDE). Which single check tests this best?", ("A format check", "Yes. It checks the pattern of character types."), [("A type check", "Every character is text; the pattern matters."), ("A length check", "Length alone allows ABCDEFGH."), ("A range check", "It isn't a number with limits.")]),
W(DLC, "def-decomposition", "definition", 1, "difficult", r"Define decomposition.", "Breaking a problem down into smaller sub-problems that are easier to solve."),
W(TT, "def-trace", "definition", 1, "difficult", r"State the purpose of a trace table.", "To record the values of variables (and outputs) at each step of a dry run, to check an algorithm works or find errors."),
W(SM, "short-stop", "short", 2, "difficult", r"Explain why a linear search on an unsorted list of 1000 items might check all 1000 items.", "The item might be the last one, or not in the list at all.\nThe search can only stop early when the item is found."),
W(DLC, "short-subsys", "short", 2, "difficult", r"Explain, with an example, what is meant by a sub-system.", "A sub-system is a smaller part of a larger system, which may itself be made of further sub-systems.\nFor example, an online shop has a payment sub-system, which includes a card-checking sub-system."),
W(TT, "short-error", "short", 3, "difficult", r"This algorithm should output the largest of 10 input numbers, but it always outputs the last number. Explain why, and correct it." + "\n" + numbered("Largest ← 0", "FOR Count ← 1 TO 10", "    INPUT Number", "    Largest ← Number", "    IF Number > Largest", "      THEN", "        OUTPUT Largest", "    ENDIF", "NEXT Count"), "Line 4 sets Largest to every number, so it always ends as the last number.\nThe assignment should be inside the IF: IF Number > Largest THEN Largest ← Number.\nThe OUTPUT should be after the loop (and Largest should start at the first number or a very low value)."),
W(SM, "desc-bubble", "descriptive", 4, "difficult", r"Describe how a bubble sort puts a list into ascending order, including how it knows when to stop.", "Neighbouring pairs of items are compared, starting from the beginning of the list.\nIf a pair is in the wrong order, they are swapped (using a temporary variable).\nThis is repeated to the end of the list (one pass), which moves the largest item to the end.\nPasses are repeated until a pass makes no swaps (a flag records this), so the list is sorted."),
W(TD, "desc-plan", "descriptive", 4, "difficult", r"A program accepts a quantity from 1 to 50. Explain how you would test its validation thoroughly, giving test data and expected results.", "Normal data, e.g. 25, should be accepted.\nAbnormal data, e.g. 75 or \"ten\", should be rejected with an error message.\nExtreme data, 1 and 50, should be accepted.\nBoundary data 0 and 51 should be rejected, to check the limits are exactly right."),
GRID(TD, "g-tricky", "difficult", r"A program accepts a test mark from 0 to 60. Tick (✓) all the types of test data each value is.", ["Normal", "Abnormal", "Extreme", "Boundary"], [("0", [2, 3]), ("61", [1, 3]), ("30", [0]), ("60", [2, 3]), ("−5", [1])], "0 and 60 are extreme and also boundary (accepted side). 61 is abnormal and boundary (rejected side). 30 is normal. −5 is abnormal only.", multi=True),
GRID(TT, "g-loops", "difficult", r"Tick (✓) how many times the body of each loop runs.", ["0", "1", "5"], [("X ← 10, WHILE X < 5 DO … X ← X + 1 … ENDWHILE", 0), ("X ← 10, REPEAT … X ← X + 1 … UNTIL X > 5", 1), ("FOR X ← 1 TO 5 … NEXT X", 2), ("FOR X ← 10 TO 6 STEP -1 … NEXT X", 2)], "WHILE tests first (10 < 5 false): 0. REPEAT runs once before testing. FOR 1 TO 5 and 10 down to 6 both run 5 times."),
GRID(VV, "g-catch", "difficult", r"A user means to type the age 15. Tick (✓) whether a range check (11 to 18) would catch each mistake.", ["Caught", "Not caught"], [("Types 51", 0), ("Types 16", 1), ("Types 1", 0), ("Leaves it blank", 1)], "51 and 1 are out of range. 16 is wrong but in range, so validation accepts it. A blank needs a presence check."),
TRACE(TT, "t-collatz", "difficult", r"Complete the trace table when X is 6." + "\n" + code("Y ← 0", "WHILE X > 1 DO", "    IF MOD(X, 2) = 0", "      THEN", "        X ← DIV(X, 2)", "      ELSE", "        X ← 3 * X + 1", "    ENDIF", "    Y ← Y + 1", "ENDWHILE", "OUTPUT Y"), ["X", "Y", "OUTPUT"], tr_while_x(6), [], "X: 6, 3, 10, 5, 16, 8, 4, 2, 1. Y counts the steps: 8 is output."),
TRACE(SM, "t-search-miss", "difficult", r"Complete the trace table when Target is \"Zed\". Names holds \"Ali\", \"Bo\", \"Eve\", \"Kim\" at indexes 1 to 4." + "\n" + code("Found ← FALSE", "Index ← 1", "REPEAT", "    IF Names[Index] = Target", "      THEN", "        Found ← TRUE", "      ELSE", "        Index ← Index + 1", "    ENDIF", "UNTIL Found OR Index > 4", "IF Found", "  THEN", "    OUTPUT Index", "  ELSE", "    OUTPUT \"Not found\"", "ENDIF"), ["Index", "Found", "OUTPUT"], tr_search(["Ali", "Bo", "Eve", "Kim"], "Zed"), [], "Index goes up to 5 without a match; Found stays FALSE; \"Not found\" is output."),
TRACE(SM, "t-bubble-b", "difficult", r"Complete the trace table for one pass of this bubble sort. Values holds 5, 8, 3, 6 (V1 to V4)." + "\n" + code("FOR Index ← 1 TO 3", "    IF Values[Index] > Values[Index + 1]", "      THEN", "        Temp ← Values[Index]", "        Values[Index] ← Values[Index + 1]", "        Values[Index + 1] ← Temp", "    ENDIF", "NEXT Index"), ["Index", "Temp", "V1", "V2", "V3", "V4"], tr_bubble_pass([5, 8, 3, 6]), [], "5 < 8: no swap. 8 > 3: swap (Temp 8). 8 > 6: swap (Temp 8). After the pass: 5, 3, 6, 8."),
TRACE(TT, "t-flow-b", "difficult", r"Complete the trace table for the flowchart, using the inputs 7, 3, −6, −1, 0.", ["N", "Total", "Count", "OUTPUT"], tr_flow([7, 3, -6, -1, 0]), [], "7 and 3 are added (Total 10, Count 2); −6 and −1 are skipped; 0 ends the loop. Outputs 10 and 2.", figure=FLOW_POS),
C(SM, "c-bubble", "difficult", 6, r"An array Scores[1:20] holds integers. Write pseudocode for a bubble sort that sorts Scores into descending order (highest first) and stops when a pass makes no swaps.", ["Uses an outer loop that repeats until no swaps are made (e.g. REPEAT … UNTIL NOT Swapped).", "Sets Swapped to FALSE at the start of each pass.", "Uses an inner loop over Index 1 to 19 (or to Last − 1).", "Compares Scores[Index] < Scores[Index + 1] (descending order).", "Swaps the two values using a temporary variable.", "Sets Swapped to TRUE when a swap is made."], "REPEAT", "    Swapped ← FALSE", "    FOR Index ← 1 TO 19", "        IF Scores[Index] < Scores[Index + 1]", "          THEN", "            Temp ← Scores[Index]", "            Scores[Index] ← Scores[Index + 1]", "            Scores[Index + 1] ← Temp", "            Swapped ← TRUE", "        ENDIF", "    NEXT Index", "UNTIL NOT Swapped"),
C(SM, "c-minmax-rogue", "difficult", 6, r"Write pseudocode to input positive numbers until −1 is entered. Then output the smallest number, the largest number and the average (not counting −1). Assume at least one number is entered.", ["Inputs the first number before the loop and sets Smallest and Largest to it.", "Uses a pre-condition loop WHILE Number <> -1.", "Adds each number to a total and adds 1 to a count.", "Updates Smallest and Largest with IF comparisons.", "Inputs the next number at the end of the loop body.", "Outputs Smallest, Largest and Total / Count after the loop."], "INPUT Number", "Smallest ← Number", "Largest ← Number", "Total ← 0", "Count ← 0", "WHILE Number <> -1 DO", "    Total ← Total + Number", "    Count ← Count + 1", "    IF Number < Smallest", "      THEN", "        Smallest ← Number", "    ENDIF", "    IF Number > Largest", "      THEN", "        Largest ← Number", "    ENDIF", "    INPUT Number", "ENDWHILE", "OUTPUT Smallest, Largest, Total / Count"),
C(VV, "c-length", "difficult", 5, r"Write pseudocode to input a password and keep asking until it is at least 8 characters long and is not the same as the username, which is already stored in Username. Then output \"Accepted\".", ["Uses a loop that repeats the input (e.g. REPEAT … UNTIL).", "Inputs the password inside the loop with a prompt.", "Uses LENGTH(Password) >= 8 as part of the condition.", "Uses Password <> Username as part of the condition, joined with AND.", "Outputs \"Accepted\" after the loop."], "REPEAT", "    OUTPUT \"Enter a password of at least 8 characters\"", "    INPUT Password", "UNTIL LENGTH(Password) >= 8 AND Password <> Username", "OUTPUT \"Accepted\""),
TY(TT, "c-errors-b", "difficult", r"This algorithm should output how many of 25 input heights are over 1.5 metres. It contains two errors. Give the line number of each error." + "\n" + numbered("Count ← 0", "FOR Index ← 1 TO 25", "    INPUT Height", "    Count ← 0", "    IF Height < 1.5", "      THEN", "        Count ← Count + 1", "    ENDIF", "NEXT Index", "OUTPUT Count"), [("First error (line)", "4", "denary"), ("Second error (line)", "5", "denary")], "Line 4 resets Count to 0 every time (it should be removed). Line 5 counts heights under 1.5; it should be IF Height > 1.5.", form="code"),
ST(TT, "st-fix", "difficult", r"This algorithm should input 10 numbers and output the average of the numbers that are greater than 0." + "\n" + numbered("Total ← 0", "Count ← 0", "FOR Index ← 1 TO 10", "    INPUT Number", "    IF Number > 0", "      THEN", "        Total ← Total + Number", "    ENDIF", "    Count ← Count + 1", "NEXT Index", "OUTPUT Total / Count"), [
  ("typed", r"Give the line number of the error.", [("Line", "9", "denary")], "Line 9 counts every number, not just positive ones."),
  (r"Explain the error and how to correct it.", 2, "Count is increased for every number, so the average divides by 10 instead of the number of positive values.\nMove Count ← Count + 1 inside the IF, after line 7 (before ENDIF)."),
  (r"Explain a second problem that could happen if all ten numbers are negative, and how to avoid it.", 2, "Count would be 0, so Total / Count would divide by zero (an error).\nCheck IF Count > 0 before dividing, and output a message otherwise."),
]),
ST(SM, "st-search-plan", "difficult", r"A shop stores 500 product names in an array Products[1:500]. A user types a product name to find whether it is in stock.", [
  (r"Explain why a linear search is suitable here.", 2, "The names are not necessarily in order, and a linear search works on an unsorted list.\nIt checks each name in turn until the product is found (or the end is reached)."),
  (r"Write pseudocode to input a product name and output \"In stock\" if it is in the array, or \"Not stocked\" if it is not.", 5, "Inputs the product name to search for.\nInitialises Found to FALSE and Index to 1.\nLoops, comparing Products[Index] with the name and setting Found to TRUE on a match, otherwise adding 1 to Index.\nStops when Found is TRUE or Index > 500.\nOutputs \"In stock\" or \"Not stocked\" after the loop.\n```\nINPUT Item\nFound ← FALSE\nIndex ← 1\nREPEAT\n    IF Products[Index] = Item\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nUNTIL Found OR Index > 500\nIF Found\n  THEN\n    OUTPUT \"In stock\"\n  ELSE\n    OUTPUT \"Not stocked\"\nENDIF\n```", True),
  ("mcq", r"What is the most comparisons the search could need?", [("500", True, "Yes, if the item is last or missing."), ("1", False, "That's the fewest, if it is first."), ("250", False, "That's the average, not the most."), ("501", False, "There are only 500 items.")]),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "algorithm-design", QS)
