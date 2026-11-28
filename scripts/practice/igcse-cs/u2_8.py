"""IGCSE Computer Science Topic 8 Programming: practice bank (Paper 2).
Run: python3 scripts/practice/igcse-cs/u2_8.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, TRACE, build
from u2lib import code, numbered, model, Tracer

VD, SEL, IT, SH, PF, AR, FH = "variables-data-types", "selection", "iteration", "string-handling", "procedures-functions", "arrays", "file-handling"
TYPES = ["INTEGER", "REAL", "CHAR", "STRING", "BOOLEAN"]


def m(topic, name, level, q, right, wrongs, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], figure=figure)


def C(topic, name, level, marks, q, points, *lines):
    return W(topic, name, "code", marks, level, q, model(points, *lines), code=True)


# ---------- traces ----------
def tr_grades(marks):
    t = Tracer("Mark", "Grade", "OUTPUT")
    for mk in marks:
        t.set(Mark=mk)
        g = "A" if mk >= 70 else "B" if mk >= 50 else "C"
        t.set(Grade=g); t.out(g)
    return t.rows()


def tr_nested():
    t = Tracer("Row", "Col", "OUTPUT")
    for r in range(1, 4):
        t.set(Row=r)
        for c in range(1, r + 1):
            t.set(Col=c); t.out(r * c)
    return t.rows()


def tr_vowels(word):
    t = Tracer("Index", "Letter", "Count", "OUTPUT")
    cnt = 0; t.set(Count=0)
    for i in range(1, len(word) + 1):
        t.set(Index=i); ch = word[i - 1]; t.set(Letter=ch)
        if ch.upper() in "AEIOU": cnt += 1; t.set(Count=cnt)
    t.out(cnt)
    return t.rows()


def tr_divmod(n):
    t = Tracer("Number", "Q", "R", "OUTPUT")
    t.set(Number=n)
    while n > 0:
        q, r = n // 2, n % 2
        t.set(Q=q, R=r); t.out(r)
        n = q; t.set(Number=n)
    return t.rows()


def tr_repeat(start):
    t = Tracer("Value", "Steps", "OUTPUT")
    v, s = start, 0; t.set(Value=v, Steps=s)
    while True:
        v = v - 7 if v > 10 else v + 2; t.set(Value=v)
        s += 1; t.set(Steps=s)
        if v >= 8 and v <= 10: break
    t.out(s)
    return t.rows()


def tr_case(moves):
    t = Tracer("Move", "Position", "OUTPUT")
    pos = 50; t.set(Position=50)
    for mv in moves:
        t.set(Move=mv)
        if mv == "W": pos -= 10
        elif mv == "E": pos += 10
        elif mv == "A": pos -= 1
        elif mv == "D": pos += 1
        else: t.out("Beep"); continue
        t.set(Position=pos)
    t.out(pos)
    return t.rows()


def tr_func(pairs):
    t = Tracer("A", "B", "Result", "OUTPUT")
    for a, b in pairs:
        t.set(A=a, B=b)
        r = a * a + b * b; t.set(Result=r); t.out(r)
    return t.rows()


def tr_array_fill():
    t = Tracer("Index", "V", "Total", "OUTPUT")
    vals = []
    for i in range(1, 6):
        t.set(Index=i); v = i * i - 1; vals.append(v); t.set(V=v)
    total = 0; t.set(Total=0)
    for i in range(2, 6, 2):
        t.set(Index=i); total += vals[i - 1]; t.set(Total=total)
    t.out(total)
    return t.rows()


def tr_2d(grid):
    t = Tracer("Row", "RowTotal", "OUTPUT")
    for r, row in enumerate(grid, 1):
        t.set(Row=r); tot = 0; t.set(RowTotal=0)
        for v in row: tot += v; t.set(RowTotal=tot)
        t.out(tot)
    return t.rows()


def tr_string_build(name):
    t = Tracer("Index", "Code", "OUTPUT")
    c = ""; t.set(Code='""')
    for i in range(1, len(name) + 1, 2):
        t.set(Index=i); c += name[i - 1].upper(); t.set(Code=c)
    t.out(c)
    return t.rows()


QS = [
# ================================ EASY ================================
m(VD, "boolean", "easy", r"Which data type should store whether a library book is overdue?", ("BOOLEAN", "Yes: TRUE or FALSE."), [("STRING", "A yes/no value is BOOLEAN."), ("INTEGER", "There are only two possible values."), ("CHAR", "BOOLEAN is the right type for TRUE/FALSE.")]),
m(VD, "assign", "easy", r"Which symbol is used for assignment in Cambridge pseudocode?", ("←", "Yes (type <- if needed)."), [("=", "= compares values in a condition."), ("==", "That's used in some languages, not pseudocode."), (":", "A colon is used in declarations.")]),
m(SEL, "case", "easy", r"Which statement is best for choosing between menu options 1, 2, 3 and 4?", ("CASE OF Choice … ENDCASE", "Yes. One variable, several single values."), [("FOR Choice ← 1 TO 4", "That repeats; it doesn't choose."), ("REPEAT … UNTIL Choice = 4", "That's a loop."), ("DECLARE Choice : CASE", "CASE isn't a data type.")]),
m(IT, "for", "easy", r"Which loop should you use to output the 12 times table from 1 × 12 to 12 × 12?", ("A count-controlled FOR loop", "Yes: it runs a known number of times."), [("A REPEAT loop with no counter", "The number of repeats is known: use FOR."), ("A CASE statement", "CASE chooses; it doesn't repeat."), ("An IF statement", "IF doesn't repeat.")]),
m(AR, "index", "easy", r"Names is declared as ARRAY[1:5] OF STRING. Which statement stores \"Ravi\" in the third element?", ("Names[3] ← \"Ravi\"", "Yes."), [("Names ← \"Ravi\"", "That doesn't say which element."), ("Names(3) = \"Ravi\"", "Arrays use square brackets and ←."), ("3[Names] ← \"Ravi\"", "The identifier comes first.")]),
W(VD, "def-variable", "definition", 1, "easy", r"State what is meant by a variable.", "A named memory location that stores a value that can change while the program runs."),
W(PF, "def-procedure", "definition", 1, "easy", r"State what is meant by a procedure.", "A named set of statements (subroutine) that performs a task and is called by its name."),
W(VD, "short-const", "short", 2, "easy", r"Explain the difference between a variable and a constant.", "A variable's value can change while the program runs.\nA constant's value is set once and cannot change while the program runs."),
W(IT, "short-repeat", "short", 2, "easy", r"State the type of loop REPEAT … UNTIL is, and how many times its body runs at least.", "It is a post-condition loop (the condition is tested at the end).\nThe body always runs at least once."),
W(FH, "short-file", "short", 2, "easy", r"Explain why a program stores data in a file.", "Data in a file is kept permanently after the program closes (variables are lost).\nThe data can be used the next time the program runs or by another program."),
W(SEL, "desc-if", "descriptive", 3, "easy", r"Describe how an IF … THEN … ELSE statement works.", "A condition is tested, giving TRUE or FALSE.\nIf it is TRUE, the statements after THEN are run.\nIf it is FALSE, the statements after ELSE are run instead."),
W(AR, "desc-array", "descriptive", 3, "easy", r"Describe what an array is and how its elements are accessed.", "An array is a data structure that holds several values of the same data type under one identifier.\nIt has a fixed number of elements.\nEach element is accessed by its index (position) in square brackets, e.g. Names[3]."),
GRID(VD, "g-types", "easy", r"Tick (✓) the most suitable data type for each item.", TYPES, [("Number of pupils in a class", 0), ("Price of a pen, e.g. 12.50", 1), ("A grade such as 'B'", 2), ("A pupil's full name", 3), ("Whether a pupil is present", 4)], "Whole number: INTEGER. Decimal: REAL. One character: CHAR. Text: STRING. TRUE/FALSE: BOOLEAN."),
GRID(IT, "g-loops", "easy", r"Tick (✓) the type of each loop.", ["Count-controlled", "Pre-condition", "Post-condition"], [("FOR … TO … NEXT", 0), ("WHILE … DO … ENDWHILE", 1), ("REPEAT … UNTIL", 2)], "FOR: count-controlled. WHILE tests first: pre-condition. REPEAT tests at the end: post-condition."),
TRACE(SEL, "t-grades", "easy", r"Complete the trace table. The marks input are 82, 45, 50." + "\n" + code("FOR Student ← 1 TO 3", "    INPUT Mark", "    IF Mark >= 70", "      THEN", "        Grade ← 'A'", "      ELSE", "        IF Mark >= 50", "          THEN", "            Grade ← 'B'", "          ELSE", "            Grade ← 'C'", "        ENDIF", "    ENDIF", "    OUTPUT Grade", "NEXT Student"), ["Mark", "Grade", "OUTPUT"], tr_grades([82, 45, 50]), [], "82 ≥ 70: A. 45 is under 50: C. 50 ≥ 50: B."),
TRACE(IT, "t-nested", "easy", r"Complete the trace table." + "\n" + code("FOR Row ← 1 TO 3", "    FOR Col ← 1 TO Row", "        OUTPUT Row * Col", "    NEXT Col", "NEXT Row"), ["Row", "Col", "OUTPUT"], tr_nested(), [], "The inner loop runs Row times: Row 1: 1. Row 2: 2, 4. Row 3: 3, 6, 9."),
TRACE(SH, "t-vowels", "easy", r"Complete the trace table when Word is \"PIANO\"." + "\n" + code("Count ← 0", "FOR Index ← 1 TO LENGTH(Word)", "    Letter ← SUBSTRING(Word, Index, 1)", "    IF Letter = 'A' OR Letter = 'E' OR Letter = 'I' OR Letter = 'O' OR Letter = 'U'", "      THEN", "        Count ← Count + 1", "    ENDIF", "NEXT Index", "OUTPUT Count"), ["Index", "Letter", "Count", "OUTPUT"], tr_vowels("PIANO"), [], "Letters P, I, A, N, O; the vowels I, A, O make Count 1, 2, 3. Output 3."),
TRACE(PF, "t-func", "easy", r"Complete the trace table." + "\n" + code("FUNCTION SumSquare(A : INTEGER, B : INTEGER) RETURNS INTEGER", "    Result ← A * A + B * B", "    RETURN Result", "ENDFUNCTION", "", "OUTPUT SumSquare(2, 3)", "OUTPUT SumSquare(4, 1)"), ["A", "B", "Result", "OUTPUT"], tr_func([(2, 3), (4, 1)]), [], "First call: 4 + 9 = 13. Second call: 16 + 1 = 17."),
C(VD, "c-greet", "easy", 3, r"Write pseudocode to input a user's name and their year of birth, and output a message such as \"Hello Mia, you are 15\" (the current year is stored in the constant ThisYear).", ["Inputs the name and the year of birth (with prompts).", "Calculates the age as ThisYear − year of birth.", "Outputs the message with the name and age."], "OUTPUT \"Enter your name\"", "INPUT Name", "OUTPUT \"Enter your year of birth\"", "INPUT BirthYear", "Age ← ThisYear - BirthYear", "OUTPUT \"Hello \", Name, \", you are \", Age"),
C(SEL, "c-even", "easy", 3, r"Write pseudocode to input a whole number and output \"Even\" or \"Odd\".", ["Inputs the number.", "Uses MOD(Number, 2) = 0 in an IF condition.", "Outputs \"Even\" in the THEN branch and \"Odd\" in the ELSE branch."], "INPUT Number", "IF MOD(Number, 2) = 0", "  THEN", "    OUTPUT \"Even\"", "  ELSE", "    OUTPUT \"Odd\"", "ENDIF"),
C(IT, "c-countdown", "easy", 2, r"Write pseudocode using a FOR loop to output the numbers 10, 8, 6, 4, 2, 0.", ["Uses FOR … ← 10 TO 0.", "Uses STEP -2 and outputs the loop variable."], "FOR Count ← 10 TO 0 STEP -2", "    OUTPUT Count", "NEXT Count"),
C(AR, "c-fill", "easy", 3, r"Write pseudocode to input 10 names into the array Names[1:10].", ["Uses a FOR loop from 1 to 10.", "Inputs a value inside the loop.", "Stores it using the loop variable as the index: Names[Index]."], "FOR Index ← 1 TO 10", "    OUTPUT \"Enter name \", Index", "    INPUT Names[Index]", "NEXT Index"),
TY(SH, "c-strings", "easy", r"Give the value returned by each function call." + "\n" + code("LENGTH(\"Mumbai\")", "UCASE(\"chai\")", "SUBSTRING(\"Keyboard\", 4, 5)"), [("LENGTH(\"Mumbai\")", "6", "denary"), ("UCASE(\"chai\")", ["CHAI", "\"CHAI\""], "text"), ("SUBSTRING(\"Keyboard\", 4, 5)", ["board", "\"board\""], "text")], "\"Mumbai\" has 6 characters. UCASE gives \"CHAI\". From position 4 (b), 5 characters: \"board\".", form="code"),
ST(VD, "st-cinema", "easy", r"A cinema program stores: the film title, the number of seats left, the ticket price (e.g. 180.50), the screen letter (e.g. 'C') and whether the film is 3D.", [
  ("grid", r"Tick (✓) the data type for each item.", TYPES, [("Film title", 3), ("Seats left", 0), ("Ticket price", 1), ("Screen letter", 2), ("Is 3D", 4)], "Title: STRING. Seats: INTEGER. Price: REAL. Letter: CHAR. 3D: BOOLEAN."),
  (r"Write a declaration for the number of seats left, and a constant for a booking fee of 25.", 2, "DECLARE SeatsLeft : INTEGER.\nCONSTANT BookingFee ← 25.", True),
  (r"Give one reason for using a constant for the booking fee.", 1, "If the fee changes, it only needs changing in one place (and the name makes the code easier to read)."),
]),
ST(IT, "st-rogue", "easy", r"This algorithm adds up numbers until 0 is entered." + "\n" + code("Total ← 0", "INPUT Number", "WHILE Number <> 0 DO", "    Total ← Total + Number", "    INPUT Number", "ENDWHILE", "OUTPUT Total"), [
  ("mcq", r"What type of loop is used?", [("Pre-condition", True, "Yes: WHILE tests before the body."), ("Post-condition", False, "That's REPEAT … UNTIL."), ("Count-controlled", False, "That's FOR."), ("Nested", False, "There's only one loop.")]),
  ("typed", r"What is output if the inputs are 5, 9, 2, 0?", [("Output", "16", "denary")], "5 + 9 + 2 = 16; 0 stops the loop."),
  (r"Explain what happens if the first number entered is 0.", 2, "The condition Number <> 0 is false at the first test, so the loop body never runs.\nTotal stays 0 and 0 is output."),
]),
ST(FH, "st-score", "easy", r"A game saves the player's high score in the file \"High.txt\".", [
  ("mcq", r"Which statement opens the file so the high score can be read?", [("OPENFILE \"High.txt\" FOR READ", True, "Yes."), ("OPENFILE \"High.txt\" FOR WRITE", False, "WRITE is for saving (and empties the file)."), ("READFILE \"High.txt\"", False, "The file must be opened first."), ("CLOSEFILE \"High.txt\"", False, "That closes it.")]),
  (r"Write pseudocode to save the value of the variable HighScore to the file.", 3, "OPENFILE \"High.txt\" FOR WRITE.\nWRITEFILE \"High.txt\", HighScore.\nCLOSEFILE \"High.txt\".", True),
  (r"State why the file is closed after use.", 1, "To make sure the data is saved and the file is released for other uses."),
]),
# ================================ AVERAGE ================================
m(SEL, "and-or", "average", r"Which condition is TRUE only when Age is from 13 to 19 inclusive?", ("Age >= 13 AND Age <= 19", "Yes."), [("Age >= 13 OR Age <= 19", "OR makes every age TRUE."), ("Age > 13 AND Age < 19", "That leaves out 13 and 19."), ("NOT (Age >= 13)", "That's under 13.")]),
m(SH, "mod", "average", r"What value does MOD(29, 6) return?", ("5", "Yes. 29 = 4 × 6 + 5."), [("4", "4 is DIV(29, 6)."), ("4.83", "That's 29 / 6."), ("174", "That's 29 × 6.")]),
m(PF, "function-call", "average", r"Total ← Total + Cost(3) is a correct statement. What is Cost?", ("A function", "Yes. It returns a value used in the expression."), [("A procedure", "Procedures are called with CALL and return no value."), ("An array", "Arrays use square brackets."), ("A constant", "A constant takes no parameter.")]),
m(PF, "local", "average", r"A variable is declared inside a procedure. Where can it be used?", ("Only inside that procedure", "Yes. It's a local variable."), [("Anywhere in the program", "That's a global variable."), ("Only in the main program", "It belongs to the procedure."), ("Only in other procedures", "It can only be used in its own procedure.")]),
m(AR, "elements", "average", r"How many elements does DECLARE Seats : ARRAY[1:10, 1:6] OF BOOLEAN have?", ("60", "Yes: 10 × 6."), [("16", "Multiply the dimensions."), ("10", "That's one dimension."), ("6", "That's the other dimension.")]),
W(PF, "def-parameter", "definition", 1, "average", r"State what is meant by a parameter.", "A variable in a subroutine's definition that receives a value passed in when the subroutine is called."),
W(PF, "def-function", "definition", 1, "average", r"State what is meant by a function.", "A subroutine that returns a single value to the place where it was called."),
W(SH, "short-library", "short", 2, "average", r"Explain what ROUND(RANDOM() * 10, 0) produces.", "RANDOM() gives a number from 0 to 1, so RANDOM() * 10 is from 0 to 10.\nROUND(…, 0) rounds it to a whole number: a random whole number from 0 to 10."),
W(PF, "short-global", "short", 2, "average", r"Explain why local variables are preferred to global variables in procedures.", "A local variable can only be changed inside its own procedure, so other parts of the program can't change it by mistake.\nThis makes procedures easier to test, debug and reuse."),
W(AR, "short-2d", "short", 2, "average", r"A 2D array Marks[1:30, 1:4] stores marks. Explain what Marks[12, 3] holds.", "The first index (12) is the student (row) and the second (3) is the test (column).\nSo it holds student 12's mark for test 3."),
W(PF, "desc-maintain", "descriptive", 3, "average", r"Describe three ways of making a program easy to maintain.", "Use meaningful identifiers for variables, constants, arrays and subroutines.\nAdd comments that explain what parts of the code do.\nSplit the program into procedures and functions, each doing one task."),
W(IT, "desc-loops", "descriptive", 4, "average", r"Compare REPEAT … UNTIL and WHILE … DO loops.", "Both repeat a block of statements while depending on a condition (not a set number of times).\nA WHILE loop tests its condition before the body, so it may run zero times.\nA REPEAT loop tests its condition after the body, so it always runs at least once.\nWHILE continues while the condition is TRUE; REPEAT stops when the condition becomes TRUE."),
GRID(SEL, "g-operators", "average", r"X is 8 and Y is 3. Tick (✓) whether each condition is TRUE or FALSE.", ["TRUE", "FALSE"], [("X > Y AND Y > 5", 1), ("X <> Y", 0), ("NOT (X >= 8)", 1), ("X < 5 OR Y < 5", 0), ("MOD(X, Y) = 2", 0)], "8 > 3 but 3 > 5 is false: FALSE. 8 <> 3: TRUE. X >= 8 is TRUE, NOT gives FALSE. Y < 5 is TRUE, so OR gives TRUE. MOD(8, 3) = 2: TRUE."),
GRID(PF, "g-proc-func", "average", r"Tick (✓) whether each statement is true of procedures, functions or both.", ["Procedure", "Function", "Both"], [("Returns a value using RETURN", 1), ("Called with CALL", 0), ("Can have parameters", 2), ("Is used inside an expression", 1), ("Is defined once and can be used many times", 2)], "Only functions return a value and are used in expressions; only procedures use CALL; both can have parameters and be reused."),
TRACE(SH, "t-binary", "average", r"Complete the trace table when Number is 11." + "\n" + code("WHILE Number > 0 DO", "    Q ← DIV(Number, 2)", "    R ← MOD(Number, 2)", "    OUTPUT R", "    Number ← Q", "ENDWHILE"), ["Number", "Q", "R", "OUTPUT"], tr_divmod(11), [], "11 → Q 5, R 1; 5 → Q 2, R 1; 2 → Q 1, R 0; 1 → Q 0, R 1. Outputs 1, 1, 0, 1 (11 in binary, read backwards)."),
TRACE(IT, "t-repeat", "average", r"Complete the trace table when Value starts at 25." + "\n" + code("Steps ← 0", "REPEAT", "    IF Value > 10", "      THEN", "        Value ← Value - 7", "      ELSE", "        Value ← Value + 2", "    ENDIF", "    Steps ← Steps + 1", "UNTIL Value >= 8 AND Value <= 10", "OUTPUT Steps"), ["Value", "Steps", "OUTPUT"], tr_repeat(25), [], "25 → 18 → 11 → 4 → 6 → 8: five steps, then 8 is between 8 and 10, so 5 is output."),
TRACE(SEL, "t-case", "average", r"Complete the trace table. Position starts at 50; the moves input are 'E', 'A', 'X', 'W'." + "\n" + code("FOR Turn ← 1 TO 4", "    INPUT Move", "    CASE OF Move", "      'W' : Position ← Position - 10", "      'E' : Position ← Position + 10", "      'A' : Position ← Position - 1", "      'D' : Position ← Position + 1", "      OTHERWISE OUTPUT \"Beep\"", "    ENDCASE", "NEXT Turn", "OUTPUT Position"), ["Move", "Position", "OUTPUT"], tr_case(["E", "A", "X", "W"]), lambda r, c: False, "E: 60. A: 59. X matches no case: Beep. W: 49. Output 49."),
TRACE(AR, "t-2d", "average", r"Complete the trace table. Score[1:3, 1:3] holds rows (4, 7, 2), (5, 5, 9) and (1, 0, 6)." + "\n" + code("FOR Row ← 1 TO 3", "    RowTotal ← 0", "    FOR Col ← 1 TO 3", "        RowTotal ← RowTotal + Score[Row, Col]", "    NEXT Col", "    OUTPUT RowTotal", "NEXT Row"), ["Row", "RowTotal", "OUTPUT"], tr_2d([[4, 7, 2], [5, 5, 9], [1, 0, 6]]), [], "Each row starts at 0 and adds its three values: 13, 19 and 7."),
C(SEL, "c-ticket", "average", 5, r"A ticket costs 300 for adults, 150 for children under 12 and 200 for people aged 65 or over. Write pseudocode to input an age (which must be from 0 to 120, asking again if not) and output the price.", ["Validates the age with a loop until it is from 0 to 120.", "Uses IF Age < 12 for the child price.", "Uses a nested IF (or ELSE IF) for Age >= 65.", "Sets or outputs the right price in each branch (300 otherwise).", "Outputs the price."], "REPEAT", "    OUTPUT \"Enter age\"", "    INPUT Age", "UNTIL Age >= 0 AND Age <= 120", "IF Age < 12", "  THEN", "    Price ← 150", "  ELSE", "    IF Age >= 65", "      THEN", "        Price ← 200", "      ELSE", "        Price ← 300", "    ENDIF", "ENDIF", "OUTPUT \"Price: \", Price"),
C(PF, "c-procedure", "average", 4, r"Write a procedure Line that takes a character and a number, and outputs the character that many times. Then write the statement to call it to output 20 '#' characters.", ["Procedure header with two parameters, e.g. Symbol : CHAR, Size : INTEGER.", "A FOR loop from 1 to Size.", "Outputs Symbol inside the loop, with ENDPROCEDURE.", "Calls it with CALL Line('#', 20)."], "PROCEDURE Line(Symbol : CHAR, Size : INTEGER)", "    FOR Count ← 1 TO Size", "        OUTPUT Symbol", "    NEXT Count", "ENDPROCEDURE", "", "CALL Line('#', 20)"),
C(SH, "c-initials", "average", 4, r"Write pseudocode to input a first name and a surname and output the initials in upper case, e.g. \"aarav\", \"shah\" gives \"AS\".", ["Inputs the first name and surname.", "Uses SUBSTRING(…, 1, 1) to get the first letter of each.", "Uses UCASE to make them upper case.", "Joins the two letters and outputs them."], "INPUT FirstName", "INPUT Surname", "Initials ← UCASE(SUBSTRING(FirstName, 1, 1)) & UCASE(SUBSTRING(Surname, 1, 1))", "OUTPUT Initials"),
C(AR, "c-max-array", "average", 5, r"An array Rain[1:31] holds the rainfall for each day of a month. Write pseudocode to output the highest rainfall and the day it fell on.", ["Sets the highest to Rain[1] and the day to 1 before the loop.", "Loops through days 2 to 31.", "Compares Rain[Day] with the highest so far.", "Updates both the highest and the day when it is bigger.", "Outputs the highest rainfall and the day after the loop."], "Highest ← Rain[1]", "BestDay ← 1", "FOR Day ← 2 TO 31", "    IF Rain[Day] > Highest", "      THEN", "        Highest ← Rain[Day]", "        BestDay ← Day", "    ENDIF", "NEXT Day", "OUTPUT \"Highest: \", Highest, \" on day \", BestDay"),
C(FH, "c-copy", "average", 4, r"Write pseudocode to input a message from the user, write it to the file \"Note.txt\", then read it back from the file and output it.", ["Inputs the message.", "Opens \"Note.txt\" FOR WRITE, writes the message and closes the file.", "Opens \"Note.txt\" FOR READ and reads the message into a variable.", "Outputs it and closes the file."], "INPUT Message", "OPENFILE \"Note.txt\" FOR WRITE", "WRITEFILE \"Note.txt\", Message", "CLOSEFILE \"Note.txt\"", "OPENFILE \"Note.txt\" FOR READ", "READFILE \"Note.txt\", Message", "CLOSEFILE \"Note.txt\"", "OUTPUT Message"),
ST(PF, "st-area", "average", r"A program works out the cost of carpet for rectangular rooms." + "\n" + code("CONSTANT PricePerSqM ← 450", "", "FUNCTION Area(Length : REAL, Width : REAL) RETURNS REAL", "    RETURN Length * Width", "ENDFUNCTION", "", "INPUT RoomLength", "INPUT RoomWidth", "Cost ← Area(RoomLength, RoomWidth) * PricePerSqM", "OUTPUT Cost"), [
  ("grid", r"Tick (✓) what each identifier is.", ["Constant", "Parameter", "Variable in the main program", "Function"], [("PricePerSqM", 0), ("Width", 1), ("Area", 3), ("Cost", 2)], "PricePerSqM is a constant; Length and Width are parameters; Area is a function; RoomLength, RoomWidth and Cost are variables in the main program."),
  ("typed", r"What is output when the inputs are 4.0 and 3.0?", [("Output", ["5400", "5400.0"], "text")], "Area = 12.0; 12.0 × 450 = 5400."),
  (r"Explain why Area is written as a function rather than a procedure.", 2, "It works out and returns a single value (the area).\nThe returned value is used directly in an expression (multiplied by the price)."),
]),
ST(AR, "st-temps", "average", r"A weather station records the temperature at noon for 7 days in the array Temp[1:7].", [
  (r"Write a declaration for the array.", 1, "DECLARE Temp : ARRAY[1:7] OF REAL.", True),
  (r"Write pseudocode to input the 7 temperatures into the array.", 3, "A FOR loop from 1 to 7.\nAn INPUT inside the loop (with a prompt).\nStores each value in Temp[Day], using the loop variable as the index.\n```\nFOR Day ← 1 TO 7\n    OUTPUT \"Temperature for day \", Day\n    INPUT Temp[Day]\nNEXT Day\n```", True),
  (r"Write pseudocode to output how many days were above 30 degrees.", 3, "Initialises a counter to 0.\nLoops through the array, adding 1 when Temp[Day] > 30.\nOutputs the counter after the loop.\n```\nHot ← 0\nFOR Day ← 1 TO 7\n    IF Temp[Day] > 30\n      THEN\n        Hot ← Hot + 1\n    ENDIF\nNEXT Day\nOUTPUT Hot\n```", True),
]),
ST(SH, "st-password", "average", r"A password must have at least 8 characters, and its first character must be an upper-case letter.", [
  ("typed", r"What does LENGTH(\"Cricket7\") return?", [("Value", "8", "denary")], "8 characters."),
  (r"Write a condition that is TRUE when Password has at least 8 characters.", 1, "LENGTH(Password) >= 8", True),
  (r"Explain how UCASE could be used to check the first character is an upper-case letter.", 2, "Take the first character with SUBSTRING(Password, 1, 1).\nIt is upper case if it equals UCASE of itself (and it is a letter)."),
]),
# ================================ DIFFICULT ================================
m(SH, "div-mod-time", "difficult", r"Seconds holds 3725. Which pair of statements converts it to whole minutes and leftover seconds?", ("Minutes ← DIV(Seconds, 60) and Left ← MOD(Seconds, 60)", "Yes: 62 minutes and 5 seconds."), [("Minutes ← MOD(Seconds, 60) and Left ← DIV(Seconds, 60)", "These are swapped."), ("Minutes ← Seconds / 60 and Left ← Seconds - 60", "/ gives a decimal, and the remainder is wrong."), ("Minutes ← ROUND(Seconds / 60, 0) and Left ← 0", "That rounds and loses the seconds.")]),
m(IT, "loop-zero", "difficult", r"Which loop's body never runs when X starts at 10?", ("WHILE X < 10 DO … ENDWHILE", "Yes. It tests first: 10 < 10 is FALSE."), [("REPEAT … UNTIL X >= 10", "REPEAT runs at least once."), ("FOR i ← 1 TO X … NEXT i", "That runs 10 times."), ("FOR i ← X TO 10 … NEXT i", "10 TO 10 runs once.")]),
m(PF, "params-count", "difficult", r"FUNCTION Mean(A : INTEGER, B : INTEGER, C : INTEGER) RETURNS REAL. Which call is correct?", ("Average ← Mean(4, 7, 9)", "Yes: three integer arguments, and the result is used."), [("CALL Mean(4, 7, 9)", "Functions aren't called with CALL."), ("Average ← Mean(4, 7)", "It needs three parameters."), ("Mean(4, 7, 9) ← Average", "You can't assign to a function call.")]),
m(SEL, "nested-out", "difficult", r"What is output when X is 7 and Y is 7?" + "\n" + code("IF X > Y", "  THEN", "    OUTPUT \"A\"", "  ELSE", "    IF X = Y", "      THEN", "        OUTPUT \"B\"", "      ELSE", "        OUTPUT \"C\"", "    ENDIF", "ENDIF"), ("B", "Yes. X > Y is FALSE, then X = Y is TRUE."), [("A", "7 > 7 is FALSE."), ("C", "X = Y is TRUE, so C isn't reached."), ("Nothing", "One branch always runs.")]),
m(FH, "write-mode", "difficult", r"A file holds 100 lines. A program opens it FOR WRITE, writes one line and closes it. How many lines does it now hold?", ("1", "Yes. WRITE mode creates a new file, so the old data is lost."), [("101", "WRITE doesn't add to the end."), ("100", "The old data is replaced."), ("0", "One line was written.")]),
W(PF, "def-local", "definition", 1, "difficult", r"State what is meant by a global variable.", "A variable declared in the main program that can be used anywhere in the program, including inside subroutines."),
W(PF, "def-library", "definition", 1, "difficult", r"State what is meant by a library routine.", "A pre-written, tested subroutine provided with a programming language, such as MOD, DIV, ROUND or RANDOM."),
W(VD, "short-identifier", "short", 2, "difficult", r"Identify two problems with the identifier `2nd score` and suggest a better one.", "It starts with a digit and contains a space, which aren't allowed.\nA better identifier is SecondScore."),
W(SEL, "short-case-if", "short", 2, "difficult", r"A program gives a grade from a mark: A for 80 or more, B for 60 to 79, C below 60. Explain why IF statements suit this better than CASE.", "CASE compares a variable with single values, but grades depend on ranges of marks.\nIF statements can test ranges with relational operators (e.g. Mark >= 80)."),
W(AR, "short-index-var", "short", 2, "difficult", r"Explain why the index of an array can be a variable, and why this is useful.", "The index is any expression that gives an integer, so a variable such as a loop counter can be used.\nA loop can then visit every element in turn with only a few statements."),
W(PF, "desc-proc-func", "descriptive", 4, "difficult", r"Explain the differences between procedures and functions, and between parameters and local variables.", "A procedure performs a task and is called as a statement with CALL.\nA function returns a single value with RETURN and is used as part of an expression.\nParameters receive values passed in from the call.\nLocal variables are declared inside the subroutine and only exist (and can only be used) inside it."),
W(FH, "desc-file", "descriptive", 3, "difficult", r"Describe the steps a program must take to read a line of text from a file and then save a changed version to a different file.", "Open the first file FOR READ and read the line into a variable with READFILE, then close it.\nChange the text in the variable as needed.\nOpen the second file FOR WRITE, write the variable with WRITEFILE, then close it."),
GRID(SH, "g-results", "difficult", r"Tick (✓) the value returned by each expression.", ["2", "3", "4", "5"], [("DIV(17, 4)", 2), ("MOD(23, 6)", 3), ("LENGTH(\"Eye\")", 1), ("ROUND(4.6, 0)", 3), ("2 ^ 2", 2)], "DIV(17, 4) = 4 (17 = 4 × 4 + 1). MOD(23, 6) = 5 (23 = 3 × 6 + 5). LENGTH(\"Eye\") = 3. ROUND(4.6, 0) = 5. 2 ^ 2 = 4."),
GRID(IT, "g-runs", "difficult", r"Tick (✓) how many times OUTPUT runs in each loop.", ["0", "1", "3", "4"], [("FOR i ← 1 TO 7 STEP 2: OUTPUT i", 3), ("i ← 5, WHILE i < 5 DO: OUTPUT i … ENDWHILE", 0), ("i ← 5, REPEAT: OUTPUT i … UNTIL i >= 5", 1), ("FOR i ← 9 TO 1 STEP -3: OUTPUT i", 2)], "1, 3, 5, 7: 4 times. WHILE 5 < 5 is FALSE: 0. REPEAT runs once. 9, 6, 3: 3 times."),
TRACE(AR, "t-fill", "difficult", r"Complete the trace table." + "\n" + code("DECLARE Values : ARRAY[1:5] OF INTEGER", "FOR Index ← 1 TO 5", "    Values[Index] ← Index * Index - 1", "NEXT Index", "Total ← 0", "FOR Index ← 2 TO 5 STEP 2", "    Total ← Total + Values[Index]", "NEXT Index", "OUTPUT Total"), ["Index", "Values[Index]", "Total", "OUTPUT"], tr_array_fill(), [], "The first loop stores 0, 3, 8, 15, 24. Then Total starts at 0 and the second loop (Index 2, 4) adds Values[2] and Values[4]: 3, then 18, which is output."),
TRACE(SH, "t-code", "difficult", r"Complete the trace table when Name is \"Lakshmi\"." + "\n" + code("Code ← \"\"", "FOR Index ← 1 TO LENGTH(Name) STEP 2", "    Code ← Code & UCASE(SUBSTRING(Name, Index, 1))", "NEXT Index", "OUTPUT Code"), ["Index", "Code", "OUTPUT"], tr_string_build("Lakshmi"), lambda r, c: r == 0 and c == 1, "Index 1, 3, 5, 7 takes L, k, h, i in upper case: \"L\", \"LK\", \"LKH\", \"LKHI\"."),
TRACE(IT, "t-repeat-b", "difficult", r"Complete the trace table when Value starts at 30." + "\n" + code("Steps ← 0", "REPEAT", "    IF Value > 10", "      THEN", "        Value ← Value - 7", "      ELSE", "        Value ← Value + 2", "    ENDIF", "    Steps ← Steps + 1", "UNTIL Value >= 8 AND Value <= 10", "OUTPUT Steps"), ["Value", "Steps", "OUTPUT"], tr_repeat(30), [], "30 → 23 → 16 → 9: 9 is from 8 to 10, so the loop ends after 3 steps."),
TRACE(SEL, "t-case-b", "difficult", r"Complete the trace table. Position starts at 50; the moves input are 'D', 'D', 'Q', 'W', 'E', 'W'." + "\n" + code("FOR Turn ← 1 TO 6", "    INPUT Move", "    CASE OF Move", "      'W' : Position ← Position - 10", "      'E' : Position ← Position + 10", "      'A' : Position ← Position - 1", "      'D' : Position ← Position + 1", "      OTHERWISE OUTPUT \"Beep\"", "    ENDCASE", "NEXT Turn", "OUTPUT Position"), ["Move", "Position", "OUTPUT"], tr_case(["D", "D", "Q", "W", "E", "W"]), lambda r, c: False, "D: 51, D: 52, Q: Beep, W: 42, E: 52, W: 42. Output 42."),
C(PF, "c-validate-func", "difficult", 6, r"Write a function Valid that takes a string and returns TRUE if it is exactly 6 characters long and its first character is 'S', and FALSE otherwise. Then write pseudocode that keeps inputting a student code until Valid returns TRUE.", ["Function header with a STRING parameter and RETURNS BOOLEAN.", "Uses LENGTH(…) = 6.", "Uses SUBSTRING(…, 1, 1) = 'S', combined with AND.", "Returns TRUE or FALSE (RETURN in the function, with ENDFUNCTION).", "A loop that inputs the code (e.g. REPEAT … UNTIL).", "Calls Valid(StudentCode) in the loop condition."], "FUNCTION Valid(Code : STRING) RETURNS BOOLEAN", "    IF LENGTH(Code) = 6 AND SUBSTRING(Code, 1, 1) = 'S'", "      THEN", "        RETURN TRUE", "      ELSE", "        RETURN FALSE", "    ENDIF", "ENDFUNCTION", "", "REPEAT", "    OUTPUT \"Enter student code\"", "    INPUT StudentCode", "UNTIL Valid(StudentCode)"),
C(AR, "c-2d-avg", "difficult", 6, r"Marks[1:25, 1:3] holds three test marks for each of 25 students. Write pseudocode to output each student's average mark, and then the number of students whose average is 50 or more.", ["Initialises a counter for averages of 50 or more.", "An outer loop over the 25 students.", "Sets a student total to 0 inside the outer loop.", "An inner loop over the 3 tests, adding Marks[Student, Test].", "Calculates and outputs the average (total / 3) for each student.", "Counts averages >= 50 and outputs the count after the loops."], "PassCount ← 0", "FOR Student ← 1 TO 25", "    Total ← 0", "    FOR Test ← 1 TO 3", "        Total ← Total + Marks[Student, Test]", "    NEXT Test", "    Average ← Total / 3", "    OUTPUT \"Student \", Student, \": \", Average", "    IF Average >= 50", "      THEN", "        PassCount ← PassCount + 1", "    ENDIF", "NEXT Student", "OUTPUT PassCount"),
C(IT, "c-guess", "difficult", 6, r"Write pseudocode for a guessing game: the computer picks a random whole number from 1 to 100; the player keeps guessing; after each guess output \"Higher\" or \"Lower\"; when correct, output the number of guesses.", ["Generates the number with ROUND(RANDOM() * 99, 0) + 1 (or equivalent).", "Initialises a guess counter to 0.", "Uses a loop that ends when the guess is correct (e.g. REPEAT … UNTIL Guess = Target).", "Inputs a guess and adds 1 to the counter inside the loop.", "Outputs \"Higher\" or \"Lower\" using IF comparisons.", "Outputs the number of guesses after the loop."], "Target ← ROUND(RANDOM() * 99, 0) + 1", "Guesses ← 0", "REPEAT", "    INPUT Guess", "    Guesses ← Guesses + 1", "    IF Guess < Target", "      THEN", "        OUTPUT \"Higher\"", "    ENDIF", "    IF Guess > Target", "      THEN", "        OUTPUT \"Lower\"", "    ENDIF", "UNTIL Guess = Target", "OUTPUT \"Correct in \", Guesses, \" guesses\""),
C(FH, "c-names-file", "difficult", 5, r"Write pseudocode to input 5 names into an array, then write each name to the file \"Class.txt\", one item at a time.", ["Declares or uses an array of 5 strings.", "Inputs 5 names into the array with a loop.", "Opens \"Class.txt\" FOR WRITE before writing.", "Uses a loop with WRITEFILE \"Class.txt\", Names[Index].", "Closes the file after the loop."], "DECLARE Names : ARRAY[1:5] OF STRING", "FOR Index ← 1 TO 5", "    INPUT Names[Index]", "NEXT Index", "OPENFILE \"Class.txt\" FOR WRITE", "FOR Index ← 1 TO 5", "    WRITEFILE \"Class.txt\", Names[Index]", "NEXT Index", "CLOSEFILE \"Class.txt\""),
TY(SEL, "c-missing", "difficult", r"Complete the missing parts so the algorithm outputs \"Teen\" for ages 13 to 19 and \"Not teen\" otherwise." + "\n" + code("INPUT Age", "IF Age (i) 13 (ii) Age (iii) 19", "  THEN", "    OUTPUT \"Teen\"", "  (iv)", "    OUTPUT \"Not teen\"", "ENDIF"), [("(i)", ">=", "text"), ("(ii)", "AND", "text"), ("(iii)", "<=", "text"), ("(iv)", "ELSE", "text")], "IF Age >= 13 AND Age <= 19 … ELSE …", form="code"),
ST(PF, "st-scenario", "difficult", r"A school club records the number of hours each of its 12 members volunteers each week, in the array Hours[1:12]. Members who volunteer 5 or more hours get a badge.", [
  (r"Write a function Badges that takes no parameters, counts how many members get a badge and returns the count.", 4, "Function header with RETURNS INTEGER (and ENDFUNCTION).\nA counter set to 0 and a loop from 1 to 12.\nAdds 1 when Hours[Member] >= 5.\nReturns the counter.\n```\nFUNCTION Badges RETURNS INTEGER\n    DECLARE Count : INTEGER\n    Count ← 0\n    FOR Member ← 1 TO 12\n        IF Hours[Member] >= 5\n          THEN\n            Count ← Count + 1\n        ENDIF\n    NEXT Member\n    RETURN Count\nENDFUNCTION\n```", True),
  (r"Write a statement that outputs the number of badges using your function.", 1, "OUTPUT \"Badges: \", Badges()  (or OUTPUT Badges)", True),
  (r"Count in your function is a local variable. Explain one advantage of this.", 1, "It can't be changed accidentally by other parts of the program (and its name can be reused elsewhere)."),
  (r"Explain how the program could keep the hours for next week's meeting.", 2, "Write the values in the array to a file (OPENFILE … FOR WRITE, WRITEFILE, CLOSEFILE).\nRead them back from the file next week, because the array is lost when the program closes."),
]),
ST(SH, "st-username", "difficult", r"A username is made from the first 3 letters of the surname in upper case, followed by the last 2 digits of the year of birth, e.g. \"Kapoor\", 2011 → \"KAP11\".", [
  ("typed", r"Give the username for \"Fernandes\", 2010.", [("Username", "FER10", "text")], "FER + 10."),
  (r"Write an expression that gives the last 2 digits of the integer BirthYear.", 1, "MOD(BirthYear, 100)", True),
  (r"Write pseudocode to input a surname and year of birth and output the username.", 4, "Inputs the surname and the year of birth.\nUses UCASE(SUBSTRING(Surname, 1, 3)).\nUses MOD(BirthYear, 100) for the last two digits.\nJoins the parts and outputs the username.\n```\nINPUT Surname\nINPUT BirthYear\nUsername ← UCASE(SUBSTRING(Surname, 1, 3)) & MOD(BirthYear, 100)\nOUTPUT Username\n```", True),
  (r"Identify one problem with using MOD for a year such as 2005, and suggest a fix.", 2, "MOD(2005, 100) gives 5, not \"05\", so the username would be one character short.\nAdd a leading \"0\" when the result is less than 10."),
]),
ST(IT, "st-pin", "difficult", r"A cash machine allows three attempts to enter the correct PIN, stored in CorrectPin.", [
  (r"Write pseudocode that allows up to three attempts and outputs \"Accepted\" or \"Card retained\".", 5, "Initialises an attempts counter to 0 (and a flag).\nUses a loop that stops when the PIN is right or after 3 attempts.\nInputs the PIN and adds 1 to the counter inside the loop.\nCompares the PIN with CorrectPin.\nOutputs \"Accepted\" or \"Card retained\" after the loop.\n```\nAttempts ← 0\nREPEAT\n    INPUT Pin\n    Attempts ← Attempts + 1\nUNTIL Pin = CorrectPin OR Attempts = 3\nIF Pin = CorrectPin\n  THEN\n    OUTPUT \"Accepted\"\n  ELSE\n    OUTPUT \"Card retained\"\nENDIF\n```", True),
  ("mcq", r"Why is a post-condition loop suitable here?", [("At least one PIN must always be entered", True, "Yes."), ("The number of attempts is always exactly 3", False, "It may stop after 1 or 2."), ("It never ends", False, "It ends after 3 attempts at most."), ("It doesn't need a condition", False, "It needs UNTIL.")]),
  (r"Suggest suitable test data for this algorithm and the expected results.", 2, "Correct PIN on the first attempt: Accepted after one attempt.\nThree wrong PINs: Card retained (and wrong, wrong, right: Accepted on the third attempt)."),
]),
]

assert (17 // 4, 23 % 6, round(4.6)) == (4, 5, 5)

if __name__ == "__main__":
    build("igcse-cs", "programming", QS)
