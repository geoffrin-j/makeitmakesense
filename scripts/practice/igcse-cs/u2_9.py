"""IGCSE Computer Science Topic 9 Databases: practice bank (Paper 2).
Run: python3 scripts/practice/igcse-cs/u2_9.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, TRACE, build
from u2lib import code, model, books_table, select, alts, BOOKS

DB, SQ = "databases", "sql"
DTYPES = ["Text", "Integer", "Real", "Boolean", "Date/time"]
TABLE = "The table Books:\n" + books_table()

# A second table, used for variety: a school's sports club members.
MEMBERS_COLS = ["MemberID", "Name", "Sport", "Age", "Fee", "Paid"]
MEMBERS = [
    ("M01", "Aditi", "Tennis", 14, 500.0, True),
    ("M02", "Ben", "Football", 15, 350.0, False),
    ("M03", "Chen", "Tennis", 16, 500.0, True),
    ("M04", "Dina", "Swimming", 13, 420.0, True),
    ("M05", "Eli", "Football", 14, 350.0, True),
    ("M06", "Femi", "Swimming", 16, 420.0, False),
]
MTABLE = "The table Members:\n" + books_table(MEMBERS, MEMBERS_COLS)


def msel(fields, where=lambda r: True, order=None, desc=False):
    idx = {c: i for i, c in enumerate(MEMBERS_COLS)}
    got = [r for r in MEMBERS if where(dict(zip(MEMBERS_COLS, r)))]
    if order: got = sorted(got, key=lambda r: r[idx[order]], reverse=desc)
    cell = lambda v: ("TRUE" if v else "FALSE") if isinstance(v, bool) else f"{v:.2f}" if isinstance(v, float) else str(v)
    return [[cell(r[idx[f]]) for f in fields] for r in got]


def out(rows, spare=1):
    return rows + [[""] * len(rows[0]) for _ in range(spare)]


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


def Q(name, level, marks, q, points, *lines):
    """An SQL-writing question: one mark per correct clause, as in mark schemes."""
    points = [p if len(p) >= 24 else f"A correct clause: {p}." for p in points]
    return W(SQ, name, "code", marks, level, q, model(points, *lines), code=True)


def count(where, rows=BOOKS, cols=("BookID", "Title", "Author", "Year", "Price", "OnLoan")):
    return sum(1 for r in rows if where(dict(zip(cols, r))))


QS = [
# ================================ EASY ================================
m(DB, "field", "easy", r"In a database table, what is a field?", ("One item of data stored for every record: a column", "Yes."), [("All the data about one item: a row", "That's a record."), ("The whole table", "A field is one column."), ("A query", "A query searches the table.")]),
m(DB, "key", "easy", r"Which field in the Books table is the most suitable primary key?", ("BookID", "Yes. Every book has a different ID."), [("Title", "Two books could share a title."), ("Author", "Authors write many books."), ("OnLoan", "Many books are on loan.")]),
m(SQ, "select", "easy", r"Which SQL keyword lists the fields to show in a query's result?", ("SELECT", "Yes."), [("FROM", "FROM names the table."), ("WHERE", "WHERE gives the condition."), ("ORDER BY", "ORDER BY sorts the result.")]),
W(DB, "def-record", "definition", 1, "easy", r"State what is meant by a record in a database table.", "All the data stored about one item (one row of the table)."),
W(DB, "def-key", "definition", 1, "easy", r"State what is meant by a primary key.", "A field that uniquely identifies each record in a table."),
W(DB, "short-count", "short", 2, "easy", TABLE + "\n\nState how many records and how many fields the Books table has.", f"It has {len(BOOKS)} records (rows).\nIt has 6 fields (columns)."),
W(SQ, "short-parts", "short", 2, "easy", r"State the purpose of FROM and WHERE in an SQL query.", "FROM names the table the data comes from.\nWHERE gives the condition that records must meet to be included."),
W(DB, "desc-design", "descriptive", 3, "easy", r"A vet stores data about pets: a pet ID, the pet's name, its weight in kg and whether it is vaccinated. Describe a suitable data type for three of these fields.", "Pet ID: text (alphanumeric), as it may contain letters and digits.\nWeight in kg: real, as it can have decimals.\nVaccinated: Boolean, as it is TRUE or FALSE (pet name: text)."),
GRID(DB, "g-types", "easy", r"Tick (✓) the most suitable data type for each field.", DTYPES, [("Author's name", 0), ("Year published", 1), ("Price", 2), ("On loan", 3), ("Date borrowed", 4)], "Name: text. Year: integer. Price: real. On loan: Boolean. Date: date/time."),
GRID(SQ, "g-keywords", "easy", r"Tick (✓) the SQL keyword that does each job.", ["SELECT", "FROM", "WHERE", "ORDER BY"], [("Sorts the results", 3), ("Names the table", 1), ("Gives the condition", 2), ("Lists the fields to show", 0)], "SELECT fields, FROM table, WHERE condition, ORDER BY sorts."),
TRACE(SQ, "t-loan", "easy", TABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Title", "FROM Books", "WHERE OnLoan = TRUE;"), ["Title"], out(select(["Title"], lambda r: r["OnLoan"])), [], "The Hobbit, Holes and The BFG are on loan, in table order."),
TRACE(SQ, "t-dahl", "easy", TABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Title, Year", "FROM Books", "WHERE Author = 'Dahl';"), ["Title", "Year"], out(select(["Title", "Year"], lambda r: r["Author"] == "Dahl")), [], "Two books by Dahl: Matilda (1988) and The BFG (1982)."),
TRACE(SQ, "t-members", "easy", MTABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Name", "FROM Members", "WHERE Sport = 'Tennis';"), ["Name"], out(msel(["Name"], lambda r: r["Sport"] == "Tennis")), [], "Aditi and Chen play tennis."),
Q("c-price", "easy", 3, TABLE + "\n\nWrite an SQL query to show the Title of every book that costs more than 6.00.", ["SELECT Title", "FROM Books", "WHERE Price > 6.00"], "SELECT Title", "FROM Books", "WHERE Price > 6.00;"),
TY(SQ, "c-fill", "easy", TABLE + "\n\nComplete the query to show the BookID and Title of books published after 2000." + "\n" + code("SELECT BookID, Title", "(i) Books", "WHERE (ii);"), [("(i)", "FROM", "text"), ("(ii)", alts("Year > 2000"), "text")], "FROM Books WHERE Year > 2000.", form="code"),
Q("c-members", "easy", 3, MTABLE + "\n\nWrite an SQL query to show the Name and Age of members who have not paid.", ["SELECT Name, Age", "FROM Members", "WHERE Paid = FALSE"], "SELECT Name, Age", "FROM Members", "WHERE Paid = FALSE;"),
ST(DB, "st-library", "easy", TABLE, [
  ("mcq", r"Which field would hold the data type Boolean?", [("OnLoan", True, "Yes: TRUE or FALSE."), ("Year", False, "Year is an integer."), ("Price", False, "Price is real."), ("Title", False, "Title is text.")]),
  (r"Explain why Title is not a suitable primary key.", 1, "Two different books could have the same title, so it might not be unique."),
  (r"Suggest one validation check for the Year field.", 1, "A range check, e.g. Year from 1450 to the current year (or a type check: whole number)."),
]),
ST(SQ, "st-query", "easy", TABLE + "\n\nThis query is run:\n" + code("SELECT Title, Price", "FROM Books", "WHERE Price < 6.00", "ORDER BY Price ASC;"), [
  ("typed", r"How many records are in the result?", [("Records", str(count(lambda r: r["Price"] < 6)), "denary")], "Holes, Matilda and The BFG cost under 6.00."),
  ("typed", r"Which title is first in the result?", [("Title", ["Matilda", "\"Matilda\""], "text")], "Ascending price: Matilda (4.99) is the cheapest."),
  (r"Explain what ASC means in this query.", 1, "The results are sorted in ascending order (smallest price first)."),
]),
# ================================ AVERAGE ================================
m(SQ, "or", "average", TABLE + "\n\nHow many records match WHERE Author = 'Dahl' OR Year > 2000?", (str(count(lambda r: r["Author"] == "Dahl" or r["Year"] > 2000)), "Yes: Matilda, The BFG (Dahl), Wonder and Coraline (after 2000)."), [("2", "OR includes books meeting either condition."), ("0", "That would be AND here."), ("6", "Holes and The Hobbit match neither.")]),
m(SQ, "count", "average", r"Which query counts the books that are on loan?", ("SELECT COUNT(BookID) FROM Books WHERE OnLoan = TRUE;", "Yes."), [("SELECT SUM(BookID) FROM Books WHERE OnLoan = TRUE;", "SUM adds numbers; COUNT counts records."), ("SELECT OnLoan FROM Books;", "That lists values; it doesn't count."), ("COUNT Books WHERE OnLoan;", "That isn't valid SQL.")]),
m(DB, "date", "average", r"Which data type is best for a field that stores the date a member joined a club?", ("Date/time", "Yes."), [("Integer", "A date isn't a single whole number."), ("Boolean", "Boolean is TRUE/FALSE."), ("Real", "Real is for numbers with decimals.")]),
W(SQ, "def-sql", "definition", 1, "average", r"State what SQL is used for.", "SQL (structured query language) is used to query a database: to search for and display data that meets conditions."),
W(DB, "def-table", "definition", 1, "average", r"State what is meant by a single-table database.", "A database whose data is stored in one table of records (rows) and fields (columns)."),
W(DB, "short-validation", "short", 2, "average", r"Explain why validation is set up on fields in a database.", "To make sure only sensible data that follows the rules is entered.\nThis reduces errors in the stored data (e.g. an impossible year)."),
W(SQ, "short-sum", "short", 2, "average", r"Explain the difference between SUM and COUNT in SQL.", "SUM adds up the values in a numeric field for the matching records.\nCOUNT counts how many records match."),
W(SQ, "desc-query", "descriptive", 3, "average", r"Explain what each line of this query does." + "\n" + code("SELECT Name", "FROM Members", "WHERE Age >= 15 AND Paid = TRUE", "ORDER BY Name DESC;"), "It shows only the Name field of the Members table.\nOnly members aged 15 or over who have paid are included (both conditions must be true).\nThe names are sorted in descending (Z to A) order."),
GRID(SQ, "g-match", "average", MTABLE + "\n\nTick (✓) whether each member is included by WHERE Sport = 'Football' OR Age = 16.", ["Included", "Not included"], [("Aditi", 1), ("Ben", 0), ("Chen", 0), ("Dina", 1), ("Femi", 0)], "Ben plays football; Chen and Femi are 16. Aditi (14, tennis) and Dina (13, swimming) match neither."),
GRID(DB, "g-key", "average", MTABLE + "\n\nTick (✓) whether each field could be the primary key of this table.", ["Could be", "Could not be"], [("MemberID", 0), ("Name", 1), ("Sport", 1), ("Age", 1)], "Only MemberID is guaranteed to be unique: names could repeat, and sports and ages already repeat."),
TRACE(SQ, "t-order", "average", TABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Title, Price", "FROM Books", "WHERE OnLoan = FALSE", "ORDER BY Price DESC;"), ["Title", "Price"], out(select(["Title", "Price"], lambda r: not r["OnLoan"], "Price", True)), [], "Not on loan: Wonder 6.50, Matilda 4.99, Coraline 6.99. Highest price first: Coraline, Wonder, Matilda."),
TRACE(SQ, "t-members-b", "average", MTABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Name, Sport", "FROM Members", "WHERE Age < 15 AND Paid = TRUE", "ORDER BY Name ASC;"), ["Name", "Sport"], out(msel(["Name", "Sport"], lambda r: r["Age"] < 15 and r["Paid"], "Name")), [], "Under 15 and paid: Aditi (14), Dina (13), Eli (14), in alphabetical order."),
TRACE(SQ, "t-agg", "average", TABLE + "\n\nGive the output of each query." + "\n" + code("SELECT COUNT(BookID) FROM Books WHERE Year < 1990;", "SELECT SUM(Price) FROM Books WHERE Author = 'Dahl';"), ["Query", "Output"], [["COUNT", str(count(lambda r: r["Year"] < 1990))], ["SUM", f"{sum(r[4] for r in BOOKS if r[2] == 'Dahl'):.2f}"]], [0], "Before 1990: The Hobbit, Matilda, The BFG (3). Dahl's prices: 4.99 + 5.49 = 10.48."),
Q("c-order", "average", 4, TABLE + "\n\nWrite an SQL query to show the Title and Author of books published before 2000, sorted by Title in ascending order.", ["SELECT Title, Author", "FROM Books", "WHERE Year < 2000", "ORDER BY Title ASC"], "SELECT Title, Author", "FROM Books", "WHERE Year < 2000", "ORDER BY Title ASC;"),
Q("c-count", "average", 3, MTABLE + "\n\nWrite an SQL query to count how many members play Swimming.", ["SELECT COUNT(MemberID) (or COUNT(any field))", "FROM Members", "WHERE Sport = 'Swimming'"], "SELECT COUNT(MemberID)", "FROM Members", "WHERE Sport = 'Swimming';"),
Q("c-sum", "average", 4, MTABLE + "\n\nWrite an SQL query to find the total of the fees that have been paid by Tennis members.", ["SELECT SUM(Fee)", "FROM Members", "WHERE Sport = 'Tennis'", "AND Paid = TRUE"], "SELECT SUM(Fee)", "FROM Members", "WHERE Sport = 'Tennis' AND Paid = TRUE;"),
ST(DB, "st-design", "average", r"A cinema wants a single-table database of its films. For each film it stores a code (e.g. F0123), the title, the running time in minutes, the ticket price, the release date and whether it is suitable for children.", [
  ("grid", r"Tick (✓) the data type for each field.", DTYPES, [("FilmCode", 0), ("RunningTime", 1), ("TicketPrice", 2), ("ReleaseDate", 4), ("ForChildren", 3)], "Code: text. Minutes: integer. Price: real. Date: date/time. Suitable: Boolean."),
  (r"Identify the primary key and explain your choice.", 2, "FilmCode should be the primary key.\nEach film has a different code, so it uniquely identifies each record (titles could repeat)."),
  (r"Suggest a validation check for RunningTime, with a rule.", 1, "Range check: RunningTime between 1 and 300 minutes."),
]),
ST(SQ, "st-library-b", "average", TABLE, [
  ("trace", r"Complete the result of: SELECT Title FROM Books WHERE Price > 5.50 AND Year > 1990 ORDER BY Title ASC;", ["Title"], out(select(["Title"], lambda r: r["Price"] > 5.5 and r["Year"] > 1990, "Title")), [], "Over 5.50 and after 1990: Coraline, Holes, Wonder (alphabetical)."),
  (r"Write a query to show the Author and Title of books by Tolkien or Gaiman.", 3, "A correct clause: SELECT Author, Title.\nA correct clause: FROM Books.\nA correct clause: WHERE Author = 'Tolkien' OR Author = 'Gaiman'.\n```\nSELECT Author, Title\nFROM Books\nWHERE Author = 'Tolkien' OR Author = 'Gaiman';\n```", True),
  ("mcq", r"Which query lists every field of every book?", [("SELECT * FROM Books;", True, "Yes: * means all fields."), ("SELECT Books;", False, "It needs FROM and the fields."), ("SELECT ALL WHERE Books;", False, "That isn't valid SQL."), ("FROM Books SELECT;", False, "SELECT comes first.")]),
]),
# ================================ DIFFICULT ================================
m(SQ, "and-none", "difficult", TABLE + "\n\nHow many records match WHERE OnLoan = TRUE AND Price > 6.00?", (str(count(lambda r: r["OnLoan"] and r["Price"] > 6)), "Yes: only The Hobbit (8.99) is on loan and over 6.00."), [("3", "That's how many are on loan; AND needs both."), ("2", "Wonder and Coraline cost over 6.00 but aren't on loan."), ("0", "The Hobbit matches both.")]),
m(SQ, "order-first", "difficult", TABLE + "\n\nWhat is the first row of: SELECT Title FROM Books ORDER BY Year DESC;", ("Wonder", "Yes: 2012 is the latest year."), [("The Hobbit", "That's the earliest (1937): ascending."), ("Coraline", "2002 is before 2012."), ("Holes", "1998 isn't the latest.")]),
m(DB, "key-choice", "difficult", r"A school table stores StudentID, Email, Name and Form. Every student has a unique ID and a unique school email. Which statement is true?", ("Either StudentID or Email could be the primary key", "Yes. Both are unique; one is chosen."), [("Name must be the primary key", "Names can repeat."), ("A table needs two primary keys", "A table has one primary key."), ("Form could be the primary key", "Many students share a form.")]),
W(DB, "def-field", "definition", 1, "difficult", r"Define a field, and give an example from a table of students.", "A field is one item of data stored for every record (a column), e.g. DateOfBirth."),
W(SQ, "def-query", "definition", 1, "difficult", r"State what is meant by a query.", "A request to search a database for data that meets given conditions (and show it)."),
W(DB, "short-text-phone", "short", 2, "difficult", r"Explain why a phone number field should be stored as text rather than integer.", "Phone numbers can start with 0 (or contain + or spaces), which would be lost or not allowed in an integer.\nNo arithmetic is ever done on phone numbers."),
W(SQ, "short-error", "short", 2, "difficult", r"Identify and correct two errors in this query, which should list the titles of books by Dahl." + "\n" + code("SELECT Title", "WHERE Author = Dahl", "FROM Books;"), "FROM Books must come before WHERE.\n'Dahl' must be in quotes: WHERE Author = 'Dahl'."),
W(SQ, "desc-and-or", "descriptive", 3, "difficult", MTABLE + "\n\nExplain why these two queries give different results:\nA: WHERE Sport = 'Tennis' AND Age = 16\nB: WHERE Sport = 'Tennis' OR Age = 16", "Query A includes only records where both conditions are true: Chen (tennis and 16).\nQuery B includes records where either condition is true: Aditi, Chen and Femi.\nSo B returns more records than A, because OR is less strict than AND."),
GRID(SQ, "g-results", "difficult", TABLE + "\n\nTick (✓) the number of records each query returns.", ["0", "1", "2", "3"], [("WHERE Author = 'Dahl' AND Price < 5.00", 1), ("WHERE Year > 2010", 1), ("WHERE OnLoan = TRUE AND Year > 2000", 0), ("WHERE Price < 6.00 AND Price > 5.00", 2)], "Matilda only (4.99). Wonder only (2012). None: books after 2000 aren't on loan. Holes (5.99) and The BFG (5.49)."),
GRID(DB, "g-terms", "difficult", r"Tick (✓) the term that each describes.", ["Record", "Field", "Primary key", "Validation"], [("All the data about one book", 0), ("A rule that rejects a negative price", 3), ("The Price column", 1), ("BookID, unique for every book", 2)], "A row is a record; a column is a field; the unique field is the primary key; a rule on entry is validation."),
TRACE(SQ, "t-complex", "difficult", MTABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Name, Fee", "FROM Members", "WHERE Sport = 'Swimming' OR Paid = FALSE", "ORDER BY Age DESC;"), ["Name", "Fee"], out(msel(["Name", "Fee"], lambda r: r["Sport"] == "Swimming" or not r["Paid"], "Age", True)), [], "Swimming or not paid: Ben (15, not paid), Dina (13), Femi (16). Oldest first: Femi, Ben, Dina, with their fees."),
TRACE(SQ, "t-agg-b", "difficult", MTABLE + "\n\nGive the output of each query." + "\n" + code("SELECT COUNT(MemberID) FROM Members WHERE Paid = TRUE AND Age > 13;", "SELECT SUM(Fee) FROM Members WHERE Sport = 'Football';"), ["Query", "Output"], [["COUNT", str(sum(1 for r in MEMBERS if r[5] and r[3] > 13))], ["SUM", f"{sum(r[4] for r in MEMBERS if r[2] == 'Football'):.2f}"]], [0], "Paid and over 13: Aditi, Chen, Eli (3). Football fees: 350 + 350 = 700.00."),
TRACE(SQ, "t-order-b", "difficult", TABLE + "\n\nComplete the result of this query." + "\n" + code("SELECT Author, Title", "FROM Books", "WHERE Year > 1980 AND Year < 2005", "ORDER BY Year ASC;"), ["Author", "Title"], out(select(["Author", "Title"], lambda r: 1980 < r["Year"] < 2005, "Year")), [], "1982 The BFG, 1988 Matilda, 1998 Holes, 2002 Coraline."),
Q("c-complex", "difficult", 5, TABLE + "\n\nWrite an SQL query to show the BookID, Title and Price of books that are not on loan and cost less than 7.00, with the most expensive first.", ["SELECT BookID, Title, Price", "FROM Books", "WHERE OnLoan = FALSE", "AND Price < 7.00", "ORDER BY Price DESC"], "SELECT BookID, Title, Price", "FROM Books", "WHERE OnLoan = FALSE AND Price < 7.00", "ORDER BY Price DESC;"),
Q("c-or", "difficult", 4, MTABLE + "\n\nWrite an SQL query to show the names of members who play Tennis or Swimming and are 15 or older, in alphabetical order.", ["SELECT Name FROM Members", "WHERE (Sport = 'Tennis' OR Sport = 'Swimming')", "AND Age >= 15 (brackets so the OR is done first)", "ORDER BY Name ASC"], "SELECT Name", "FROM Members", "WHERE (Sport = 'Tennis' OR Sport = 'Swimming') AND Age >= 15", "ORDER BY Name ASC;"),
TY(SQ, "c-fill-b", "difficult", MTABLE + "\n\nComplete the query to count the members aged 14 who have paid." + "\n" + code("SELECT (i)", "FROM Members", "WHERE (ii) AND (iii);"), [("(i)", ["COUNT(MemberID)", "COUNT(Name)", "COUNT(*)"], "text"), ("(ii)", alts("Age = 14"), "text"), ("(iii)", alts("Paid = TRUE"), "text")], "SELECT COUNT(MemberID) FROM Members WHERE Age = 14 AND Paid = TRUE; (Aditi and Eli: 2).", form="code"),
ST(DB, "st-shop", "difficult", r"A shop keeps a single-table database of its products: ProductCode, Description, Category, Price, StockLevel and Discontinued.", [
  ("grid", r"Tick (✓) the data type for each field.", DTYPES, [("Description", 0), ("Price", 2), ("StockLevel", 1), ("Discontinued", 3)], "Description: text. Price: real. StockLevel: integer. Discontinued: Boolean."),
  (r"Write an SQL query to show the Description and StockLevel of products in the 'Snacks' category with fewer than 10 in stock.", 3, "A correct clause: SELECT Description, StockLevel FROM Products.\nA correct clause: WHERE Category = 'Snacks'.\nA correct clause: AND StockLevel < 10.\n```\nSELECT Description, StockLevel\nFROM Products\nWHERE Category = 'Snacks' AND StockLevel < 10;\n```", True),
  (r"Write an SQL query to show the total number of items in stock across all products.", 2, "A correct clause: SELECT SUM(StockLevel).\nA correct clause: FROM Products.\n```\nSELECT SUM(StockLevel)\nFROM Products;\n```", True),
]),
ST(SQ, "st-members-c", "difficult", MTABLE, [
  ("trace", r"Complete the result of: SELECT Name, Age FROM Members WHERE Fee > 400.00 ORDER BY Name DESC;", ["Name", "Age"], out(msel(["Name", "Age"], lambda r: r["Fee"] > 400, "Name", True)), [], "Fee over 400: Aditi (500), Chen (500), Dina (420), Femi (420). Names Z to A: Femi, Dina, Chen, Aditi."),
  (r"Write a query to find how many members have not paid.", 3, "A correct clause: SELECT COUNT(MemberID).\nA correct clause: FROM Members.\nA correct clause: WHERE Paid = FALSE.\n```\nSELECT COUNT(MemberID)\nFROM Members\nWHERE Paid = FALSE;\n```", True),
  (r"Explain why WHERE Sport = 'Tennis' AND Sport = 'Swimming' returns no records.", 1, "A member has only one sport, so no record can have both values at once (OR is needed)."),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "databases", QS)
