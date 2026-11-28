import type { Topic } from "../../schema";
import { code } from "../code";

const BOOKS =
  "| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |";

export const sql: Topic = {
  id: "sql",
  title: "Querying a database with SQL",
  summary: "Which books by Dahl are on loan? Ask the database in SQL: SELECT, FROM, WHERE, ORDER BY, SUM and COUNT, with AND and OR.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["The librarian wants a list of the titles of all books currently on loan, in alphabetical order. There are 4000 books."],
      question: {
        kind: "mcq",
        id: "sql.query",
        question: "What's the best way to get the list?",
        options: [
          { text: "Write a query that tells the database which fields to show, which records match and how to sort them", correct: true, feedback: "Yes. That's what SQL does." },
          { text: "Scroll through all 4000 records", feedback: "Slow, and easy to miss one." },
          { text: "Delete the books that aren't on loan", feedback: "A query shows matching records without changing the table." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**SQL** (structured query language) is used to query a database. This Books table is used in the examples:",
        BOOKS,
        "The basic query: SELECT the fields to show, FROM the table, WHERE a condition is true.\n" + code("SELECT Title, Author", "FROM Books", "WHERE OnLoan = TRUE;"),
        "Result: The Hobbit, Tolkien; Holes, Sachar; The BFG, Dahl.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Conditions use = < <= > >= <> and can be combined with AND and OR. Text values go in quotes: `WHERE Author = 'Dahl' AND Year < 1985` finds The BFG only.",
        "**ORDER BY** sorts the results: `ORDER BY Title ASC` (A to Z, smallest first) or `ORDER BY Price DESC` (largest first).",
      ],
    },
    {
      type: "visual",
      visual: "sql-query",
      caption: "Build a query: choose the fields, a condition and the order. The SQL and its result update together.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sql.or",
        question: "How many records does this return?\n" + code("SELECT Title", "FROM Books", "WHERE Author = 'Dahl' OR Price > 8.00;"),
        options: [
          { text: "3 (Matilda, The BFG, The Hobbit)", correct: true, feedback: "Yes. OR includes a record if either condition is true." },
          { text: "2", feedback: "The Hobbit also matches, because its price is over 8.00." },
          { text: "1", feedback: "That would be AND, which matches nothing here." },
          { text: "5", feedback: "Wonder and Holes match neither condition." },
        ],
      },
    },
    {
      type: "name-it",
      term: "SUM and COUNT",
      statement: "SUM adds up the values in a numeric field for the matching records; COUNT counts how many records match. Example: SELECT COUNT(BookID) FROM Books WHERE OnLoan = TRUE; returns 3.",
    },
    {
      type: "trap",
      messages: ["A student writes: `SELECT SUM(Title) FROM Books;` to find how many books there are."],
      question: {
        kind: "mcq",
        id: "sql.sum-count",
        question: "What should it be?",
        options: [
          { text: "COUNT, which counts records; SUM only adds numbers", correct: true, feedback: "Yes: SELECT COUNT(BookID) FROM Books; returns 5." },
          { text: "SUM is right", feedback: "You can't add up titles; they're text." },
          { text: "SELECT * FROM Books;", feedback: "That lists every record; it doesn't count them." },
          { text: "ORDER BY Title", feedback: "That sorts; it doesn't count." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write an SQL query to show the title and price of books under 6.00, cheapest first.",
      steps: [
        "Fields to show: SELECT Title, Price.",
        "Table: FROM Books. Condition: WHERE Price < 6.00.",
        "Order: cheapest first is ascending: ORDER BY Price ASC.",
      ],
      answer: code("SELECT Title, Price", "FROM Books", "WHERE Price < 6.00", "ORDER BY Price ASC;") + "\nResult: Matilda 4.99; The BFG 5.49; Holes 5.99.",
    },
    {
      type: "explain-it",
      id: "sql.teach",
      prompt: "Teach it: explain what each part of this query does: SELECT Title FROM Books WHERE Year > 1990 ORDER BY Title DESC;",
      modelAnswer:
        "SELECT Title chooses which field is shown in the result: only the title. FROM Books says which table to search. WHERE Year > 1990 is the condition: only records with a year after 1990 are included (Wonder and Holes). ORDER BY Title DESC sorts the results by title in descending order, Z to A, so Wonder comes before Holes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "sql.exam-count",
          question: "Using the Books table, what does SELECT COUNT(BookID) FROM Books WHERE Author = 'Dahl'; return?",
          options: [
            { text: "2", correct: true, feedback: "Yes: Matilda and The BFG." },
            { text: "1", feedback: "Dahl wrote two of the books." },
            { text: "5", feedback: "Only Dahl's books are counted." },
            { text: "10.48", feedback: "That's the SUM of their prices." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "sql.exam-write",
          question: "Write an SQL query to display the BookID and Title of all books not on loan, in order of year, newest first. [4]",
          code: true,
          modelAnswer: "A correct clause: SELECT BookID, Title.\nA correct clause: FROM Books.\nA correct clause: WHERE OnLoan = FALSE.\nA correct clause: ORDER BY Year DESC.\n```\nSELECT BookID, Title\nFROM Books\nWHERE OnLoan = FALSE\nORDER BY Year DESC;\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "sql.exam-sum",
          question: "Write an SQL query to find the total price of all books by Dahl. [3]",
          code: true,
          modelAnswer: "A correct clause: SELECT SUM(Price).\nA correct clause: FROM Books.\nA correct clause: WHERE Author = 'Dahl'.\n```\nSELECT SUM(Price)\nFROM Books\nWHERE Author = 'Dahl';\n```",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "SQL", meaning: "Structured query language: used to query (search) a database." },
        { term: "Query", meaning: "A request for data that matches given conditions." },
      ],
      points: [
        "SELECT fields FROM table WHERE condition ORDER BY field ASC/DESC;",
        "Conditions: = < <= > >= <>, combined with AND / OR; text in quotes.",
        "SUM(field) adds numeric values; COUNT(field) counts matching records.",
        "ASC: smallest/A first; DESC: largest/Z first.",
      ],
      mistakes: ["Don't use SUM to count records.", "Don't forget FROM."],
      examTips: ["To find a query's output, check each record against the WHERE condition, then sort."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sql.p-select",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which SQL keyword lists the fields to show in a query's result?",
      "options": [
        {
          "text": "SELECT",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ORDER BY",
          "feedback": "ORDER BY sorts the result."
        },
        {
          "text": "WHERE",
          "feedback": "WHERE gives the condition."
        },
        {
          "text": "FROM",
          "feedback": "FROM names the table."
        }
      ]
    },
    {
      "id": "sql.p-short-parts",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the purpose of FROM and WHERE in an SQL query.",
      "modelAnswer": "FROM names the table the data comes from.\nWHERE gives the condition that records must meet to be included.",
      "form": "short"
    },
    {
      "id": "sql.p-g-keywords",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) the SQL keyword that does each job.",
      "columns": [
        "SELECT",
        "FROM",
        "WHERE",
        "ORDER BY"
      ],
      "rows": [
        {
          "label": "Sorts the results",
          "answer": [
            3
          ]
        },
        {
          "label": "Names the table",
          "answer": [
            1
          ]
        },
        {
          "label": "Gives the condition",
          "answer": [
            2
          ]
        },
        {
          "label": "Lists the fields to show",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "SELECT fields, FROM table, WHERE condition, ORDER BY sorts.",
      "form": "table"
    },
    {
      "id": "sql.p-t-loan",
      "kind": "trace",
      "level": "easy",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Title\nFROM Books\nWHERE OnLoan = TRUE;\n```",
      "columns": [
        "Title"
      ],
      "rows": [
        [
          null
        ],
        [
          null
        ],
        [
          null
        ],
        [
          null
        ]
      ],
      "answer": [
        [
          "The Hobbit"
        ],
        [
          "Holes"
        ],
        [
          "The BFG"
        ],
        [
          ""
        ]
      ],
      "explanation": "The Hobbit, Holes and The BFG are on loan, in table order.",
      "form": "trace",
      "marks": 1
    },
    {
      "id": "sql.p-t-dahl",
      "kind": "trace",
      "level": "easy",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Title, Year\nFROM Books\nWHERE Author = 'Dahl';\n```",
      "columns": [
        "Title",
        "Year"
      ],
      "rows": [
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ],
      "answer": [
        [
          "Matilda",
          "1988"
        ],
        [
          "The BFG",
          "1982"
        ],
        [
          "",
          ""
        ]
      ],
      "explanation": "Two books by Dahl: Matilda (1988) and The BFG (1982).",
      "form": "trace",
      "marks": 2
    },
    {
      "id": "sql.p-t-members",
      "kind": "trace",
      "level": "easy",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Name\nFROM Members\nWHERE Sport = 'Tennis';\n```",
      "columns": [
        "Name"
      ],
      "rows": [
        [
          null
        ],
        [
          null
        ],
        [
          null
        ]
      ],
      "answer": [
        [
          "Aditi"
        ],
        [
          "Chen"
        ],
        [
          ""
        ]
      ],
      "explanation": "Aditi and Chen play tennis.",
      "form": "trace",
      "marks": 1
    },
    {
      "id": "sql.p-c-price",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nWrite an SQL query to show the Title of every book that costs more than 6.00.",
      "modelAnswer": "A correct clause: SELECT Title.\nA correct clause: FROM Books.\nA correct clause: WHERE Price > 6.00.\n```\nSELECT Title\nFROM Books\nWHERE Price > 6.00;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-c-fill",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nComplete the query to show the BookID and Title of books published after 2000.\n```\nSELECT BookID, Title\n(i) Books\nWHERE (ii);\n```",
      "fields": [
        {
          "answers": [
            "FROM"
          ],
          "format": "text",
          "label": "(i)"
        },
        {
          "answers": [
            "Year > 2000",
            "Year > 2000;",
            "Year>2000",
            "Year>2000;"
          ],
          "format": "text",
          "label": "(ii)"
        }
      ],
      "explanation": "FROM Books WHERE Year > 2000.",
      "form": "code"
    },
    {
      "id": "sql.p-c-members",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nWrite an SQL query to show the Name and Age of members who have not paid.",
      "modelAnswer": "A correct clause: SELECT Name, Age.\nA correct clause: FROM Members.\nA correct clause: WHERE Paid = FALSE.\n```\nSELECT Name, Age\nFROM Members\nWHERE Paid = FALSE;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-st-query",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nThis query is run:\n```\nSELECT Title, Price\nFROM Books\nWHERE Price < 6.00\nORDER BY Price ASC;\n```",
      "parts": [
        {
          "kind": "typed",
          "id": "sql.p-st-query-1",
          "question": "How many records are in the result?",
          "fields": [
            {
              "answers": [
                "3"
              ],
              "format": "denary",
              "label": "Records"
            }
          ],
          "explanation": "Holes, Matilda and The BFG cost under 6.00.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "sql.p-st-query-2",
          "question": "Which title is first in the result?",
          "fields": [
            {
              "answers": [
                "Matilda",
                "\"Matilda\""
              ],
              "format": "text",
              "label": "Title"
            }
          ],
          "explanation": "Ascending price: Matilda (4.99) is the cheapest.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sql.p-st-query-3",
          "question": "Explain what ASC means in this query.",
          "modelAnswer": "The results are sorted in ascending order (smallest price first).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "sql.p-or",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nHow many records match WHERE Author = 'Dahl' OR Year > 2000?",
      "options": [
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes: Matilda, The BFG (Dahl), Wonder and Coraline (after 2000)."
        },
        {
          "text": "6",
          "feedback": "Holes and The Hobbit match neither."
        },
        {
          "text": "0",
          "feedback": "That would be AND here."
        },
        {
          "text": "2",
          "feedback": "OR includes books meeting either condition."
        }
      ]
    },
    {
      "id": "sql.p-count",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which query counts the books that are on loan?",
      "options": [
        {
          "text": "SELECT SUM(BookID) FROM Books WHERE OnLoan = TRUE;",
          "feedback": "SUM adds numbers; COUNT counts records."
        },
        {
          "text": "SELECT COUNT(BookID) FROM Books WHERE OnLoan = TRUE;",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "COUNT Books WHERE OnLoan;",
          "feedback": "That isn't valid SQL."
        },
        {
          "text": "SELECT OnLoan FROM Books;",
          "feedback": "That lists values; it doesn't count."
        }
      ]
    },
    {
      "id": "sql.p-def-sql",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what SQL is used for.",
      "modelAnswer": "SQL (structured query language) is used to query a database: to search for and display data that meets conditions.",
      "form": "definition"
    },
    {
      "id": "sql.p-short-sum",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between SUM and COUNT in SQL.",
      "modelAnswer": "SUM adds up the values in a numeric field for the matching records.\nCOUNT counts how many records match.",
      "form": "short"
    },
    {
      "id": "sql.p-desc-query",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain what each line of this query does.\n```\nSELECT Name\nFROM Members\nWHERE Age >= 15 AND Paid = TRUE\nORDER BY Name DESC;\n```",
      "modelAnswer": "It shows only the Name field of the Members table.\nOnly members aged 15 or over who have paid are included (both conditions must be true).\nThe names are sorted in descending (Z to A) order.",
      "form": "descriptive"
    },
    {
      "id": "sql.p-g-match",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nTick (✓) whether each member is included by WHERE Sport = 'Football' OR Age = 16.",
      "columns": [
        "Included",
        "Not included"
      ],
      "rows": [
        {
          "label": "Aditi",
          "answer": [
            1
          ]
        },
        {
          "label": "Ben",
          "answer": [
            0
          ]
        },
        {
          "label": "Chen",
          "answer": [
            0
          ]
        },
        {
          "label": "Dina",
          "answer": [
            1
          ]
        },
        {
          "label": "Femi",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ben plays football; Chen and Femi are 16. Aditi (14, tennis) and Dina (13, swimming) match neither.",
      "form": "table"
    },
    {
      "id": "sql.p-t-order",
      "kind": "trace",
      "level": "average",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Title, Price\nFROM Books\nWHERE OnLoan = FALSE\nORDER BY Price DESC;\n```",
      "columns": [
        "Title",
        "Price"
      ],
      "rows": [
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ],
      "answer": [
        [
          "Coraline",
          "6.99"
        ],
        [
          "Wonder",
          "6.50"
        ],
        [
          "Matilda",
          "4.99"
        ],
        [
          "",
          ""
        ]
      ],
      "explanation": "Not on loan: Wonder 6.50, Matilda 4.99, Coraline 6.99. Highest price first: Coraline, Wonder, Matilda.",
      "form": "trace",
      "marks": 2
    },
    {
      "id": "sql.p-t-members-b",
      "kind": "trace",
      "level": "average",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Name, Sport\nFROM Members\nWHERE Age < 15 AND Paid = TRUE\nORDER BY Name ASC;\n```",
      "columns": [
        "Name",
        "Sport"
      ],
      "rows": [
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ],
      "answer": [
        [
          "Aditi",
          "Tennis"
        ],
        [
          "Dina",
          "Swimming"
        ],
        [
          "Eli",
          "Football"
        ],
        [
          "",
          ""
        ]
      ],
      "explanation": "Under 15 and paid: Aditi (14), Dina (13), Eli (14), in alphabetical order.",
      "form": "trace",
      "marks": 2
    },
    {
      "id": "sql.p-t-agg",
      "kind": "trace",
      "level": "average",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nGive the output of each query.\n```\nSELECT COUNT(BookID) FROM Books WHERE Year < 1990;\nSELECT SUM(Price) FROM Books WHERE Author = 'Dahl';\n```",
      "columns": [
        "Query",
        "Output"
      ],
      "rows": [
        [
          "COUNT",
          null
        ],
        [
          "SUM",
          null
        ]
      ],
      "answer": [
        [
          "COUNT",
          "3"
        ],
        [
          "SUM",
          "10.48"
        ]
      ],
      "explanation": "Before 1990: The Hobbit, Matilda, The BFG (3). Dahl's prices: 4.99 + 5.49 = 10.48.",
      "form": "trace",
      "marks": 1
    },
    {
      "id": "sql.p-c-order",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nWrite an SQL query to show the Title and Author of books published before 2000, sorted by Title in ascending order.",
      "modelAnswer": "A correct clause: SELECT Title, Author.\nA correct clause: FROM Books.\nA correct clause: WHERE Year < 2000.\nA correct clause: ORDER BY Title ASC.\n```\nSELECT Title, Author\nFROM Books\nWHERE Year < 2000\nORDER BY Title ASC;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-c-count",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nWrite an SQL query to count how many members play Swimming.",
      "modelAnswer": "SELECT COUNT(MemberID) (or COUNT(any field))\nA correct clause: FROM Members.\nWHERE Sport = 'Swimming'\n```\nSELECT COUNT(MemberID)\nFROM Members\nWHERE Sport = 'Swimming';\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-c-sum",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nWrite an SQL query to find the total of the fees that have been paid by Tennis members.",
      "modelAnswer": "A correct clause: SELECT SUM(Fee).\nA correct clause: FROM Members.\nA correct clause: WHERE Sport = 'Tennis'.\nA correct clause: AND Paid = TRUE.\n```\nSELECT SUM(Fee)\nFROM Members\nWHERE Sport = 'Tennis' AND Paid = TRUE;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-st-library-b",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |",
      "parts": [
        {
          "kind": "trace",
          "id": "sql.p-st-library-b-1",
          "question": "Complete the result of: SELECT Title FROM Books WHERE Price > 5.50 AND Year > 1990 ORDER BY Title ASC;",
          "columns": [
            "Title"
          ],
          "rows": [
            [
              null
            ],
            [
              null
            ],
            [
              null
            ],
            [
              null
            ]
          ],
          "answer": [
            [
              "Coraline"
            ],
            [
              "Holes"
            ],
            [
              "Wonder"
            ],
            [
              ""
            ]
          ],
          "explanation": "Over 5.50 and after 1990: Coraline, Holes, Wonder (alphabetical).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sql.p-st-library-b-2",
          "question": "Write a query to show the Author and Title of books by Tolkien or Gaiman.",
          "modelAnswer": "A correct clause: SELECT Author, Title.\nA correct clause: FROM Books.\nA correct clause: WHERE Author = 'Tolkien' OR Author = 'Gaiman'.\n```\nSELECT Author, Title\nFROM Books\nWHERE Author = 'Tolkien' OR Author = 'Gaiman';\n```",
          "marks": 3,
          "code": true
        },
        {
          "kind": "mcq",
          "id": "sql.p-st-library-b-3",
          "question": "Which query lists every field of every book?",
          "options": [
            {
              "text": "SELECT * FROM Books;",
              "correct": true,
              "feedback": "Yes: * means all fields."
            },
            {
              "text": "SELECT ALL WHERE Books;",
              "feedback": "That isn't valid SQL."
            },
            {
              "text": "FROM Books SELECT;",
              "feedback": "SELECT comes first."
            },
            {
              "text": "SELECT Books;",
              "feedback": "It needs FROM and the fields."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "sql.p-and-none",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nHow many records match WHERE OnLoan = TRUE AND Price > 6.00?",
      "options": [
        {
          "text": "2",
          "feedback": "Wonder and Coraline cost over 6.00 but aren't on loan."
        },
        {
          "text": "3",
          "feedback": "That's how many are on loan; AND needs both."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes: only The Hobbit (8.99) is on loan and over 6.00."
        },
        {
          "text": "0",
          "feedback": "The Hobbit matches both."
        }
      ]
    },
    {
      "id": "sql.p-order-first",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nWhat is the first row of: SELECT Title FROM Books ORDER BY Year DESC;",
      "options": [
        {
          "text": "The Hobbit",
          "feedback": "That's the earliest (1937): ascending."
        },
        {
          "text": "Coraline",
          "feedback": "2002 is before 2012."
        },
        {
          "text": "Holes",
          "feedback": "1998 isn't the latest."
        },
        {
          "text": "Wonder",
          "correct": true,
          "feedback": "Yes: 2012 is the latest year."
        }
      ]
    },
    {
      "id": "sql.p-def-query",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a query.",
      "modelAnswer": "A request to search a database for data that meets given conditions (and show it).",
      "form": "definition"
    },
    {
      "id": "sql.p-short-error",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Identify and correct two errors in this query, which should list the titles of books by Dahl.\n```\nSELECT Title\nWHERE Author = Dahl\nFROM Books;\n```",
      "modelAnswer": "FROM Books must come before WHERE.\n'Dahl' must be in quotes: WHERE Author = 'Dahl'.",
      "form": "short"
    },
    {
      "id": "sql.p-desc-and-or",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nExplain why these two queries give different results:\nA: WHERE Sport = 'Tennis' AND Age = 16\nB: WHERE Sport = 'Tennis' OR Age = 16",
      "modelAnswer": "Query A includes only records where both conditions are true: Chen (tennis and 16).\nQuery B includes records where either condition is true: Aditi, Chen and Femi.\nSo B returns more records than A, because OR is less strict than AND.",
      "form": "descriptive"
    },
    {
      "id": "sql.p-g-results",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nTick (✓) the number of records each query returns.",
      "columns": [
        "0",
        "1",
        "2",
        "3"
      ],
      "rows": [
        {
          "label": "WHERE Author = 'Dahl' AND Price < 5.00",
          "answer": [
            1
          ]
        },
        {
          "label": "WHERE Year > 2010",
          "answer": [
            1
          ]
        },
        {
          "label": "WHERE OnLoan = TRUE AND Year > 2000",
          "answer": [
            0
          ]
        },
        {
          "label": "WHERE Price < 6.00 AND Price > 5.00",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matilda only (4.99). Wonder only (2012). None: books after 2000 aren't on loan. Holes (5.99) and The BFG (5.49).",
      "form": "table"
    },
    {
      "id": "sql.p-t-complex",
      "kind": "trace",
      "level": "difficult",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Name, Fee\nFROM Members\nWHERE Sport = 'Swimming' OR Paid = FALSE\nORDER BY Age DESC;\n```",
      "columns": [
        "Name",
        "Fee"
      ],
      "rows": [
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ],
      "answer": [
        [
          "Femi",
          "420.00"
        ],
        [
          "Ben",
          "350.00"
        ],
        [
          "Dina",
          "420.00"
        ],
        [
          "",
          ""
        ]
      ],
      "explanation": "Swimming or not paid: Ben (15, not paid), Dina (13), Femi (16). Oldest first: Femi, Ben, Dina, with their fees.",
      "form": "trace",
      "marks": 2
    },
    {
      "id": "sql.p-t-agg-b",
      "kind": "trace",
      "level": "difficult",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nGive the output of each query.\n```\nSELECT COUNT(MemberID) FROM Members WHERE Paid = TRUE AND Age > 13;\nSELECT SUM(Fee) FROM Members WHERE Sport = 'Football';\n```",
      "columns": [
        "Query",
        "Output"
      ],
      "rows": [
        [
          "COUNT",
          null
        ],
        [
          "SUM",
          null
        ]
      ],
      "answer": [
        [
          "COUNT",
          "3"
        ],
        [
          "SUM",
          "700.00"
        ]
      ],
      "explanation": "Paid and over 13: Aditi, Chen, Eli (3). Football fees: 350 + 350 = 700.00.",
      "form": "trace",
      "marks": 1
    },
    {
      "id": "sql.p-t-order-b",
      "kind": "trace",
      "level": "difficult",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nComplete the result of this query.\n```\nSELECT Author, Title\nFROM Books\nWHERE Year > 1980 AND Year < 2005\nORDER BY Year ASC;\n```",
      "columns": [
        "Author",
        "Title"
      ],
      "rows": [
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ],
      "answer": [
        [
          "Dahl",
          "The BFG"
        ],
        [
          "Dahl",
          "Matilda"
        ],
        [
          "Sachar",
          "Holes"
        ],
        [
          "Gaiman",
          "Coraline"
        ],
        [
          "",
          ""
        ]
      ],
      "explanation": "1982 The BFG, 1988 Matilda, 1998 Holes, 2002 Coraline.",
      "form": "trace",
      "marks": 2
    },
    {
      "id": "sql.p-c-complex",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nWrite an SQL query to show the BookID, Title and Price of books that are not on loan and cost less than 7.00, with the most expensive first.",
      "modelAnswer": "SELECT BookID, Title, Price\nA correct clause: FROM Books.\nA correct clause: WHERE OnLoan = FALSE.\nA correct clause: AND Price < 7.00.\nA correct clause: ORDER BY Price DESC.\n```\nSELECT BookID, Title, Price\nFROM Books\nWHERE OnLoan = FALSE AND Price < 7.00\nORDER BY Price DESC;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-c-or",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nWrite an SQL query to show the names of members who play Tennis or Swimming and are 15 or older, in alphabetical order.",
      "modelAnswer": "SELECT Name FROM Members\nWHERE (Sport = 'Tennis' OR Sport = 'Swimming')\nAND Age >= 15 (brackets so the OR is done first)\nA correct clause: ORDER BY Name ASC.\n```\nSELECT Name\nFROM Members\nWHERE (Sport = 'Tennis' OR Sport = 'Swimming') AND Age >= 15\nORDER BY Name ASC;\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "sql.p-c-fill-b",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nComplete the query to count the members aged 14 who have paid.\n```\nSELECT (i)\nFROM Members\nWHERE (ii) AND (iii);\n```",
      "fields": [
        {
          "answers": [
            "COUNT(MemberID)",
            "COUNT(Name)",
            "COUNT(*)"
          ],
          "format": "text",
          "label": "(i)"
        },
        {
          "answers": [
            "Age = 14",
            "Age = 14;",
            "Age=14",
            "Age=14;"
          ],
          "format": "text",
          "label": "(ii)"
        },
        {
          "answers": [
            "Paid = TRUE",
            "Paid = TRUE;",
            "Paid=TRUE",
            "Paid=TRUE;"
          ],
          "format": "text",
          "label": "(iii)"
        }
      ],
      "explanation": "SELECT COUNT(MemberID) FROM Members WHERE Age = 14 AND Paid = TRUE; (Aditi and Eli: 2).",
      "form": "code"
    },
    {
      "id": "sql.p-st-members-c",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |",
      "parts": [
        {
          "kind": "trace",
          "id": "sql.p-st-members-c-1",
          "question": "Complete the result of: SELECT Name, Age FROM Members WHERE Fee > 400.00 ORDER BY Name DESC;",
          "columns": [
            "Name",
            "Age"
          ],
          "rows": [
            [
              null,
              null
            ],
            [
              null,
              null
            ],
            [
              null,
              null
            ],
            [
              null,
              null
            ],
            [
              null,
              null
            ]
          ],
          "answer": [
            [
              "Femi",
              "16"
            ],
            [
              "Dina",
              "13"
            ],
            [
              "Chen",
              "16"
            ],
            [
              "Aditi",
              "14"
            ],
            [
              "",
              ""
            ]
          ],
          "explanation": "Fee over 400: Aditi (500), Chen (500), Dina (420), Femi (420). Names Z to A: Femi, Dina, Chen, Aditi.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sql.p-st-members-c-2",
          "question": "Write a query to find how many members have not paid.",
          "modelAnswer": "A correct clause: SELECT COUNT(MemberID).\nA correct clause: FROM Members.\nA correct clause: WHERE Paid = FALSE.\n```\nSELECT COUNT(MemberID)\nFROM Members\nWHERE Paid = FALSE;\n```",
          "marks": 3,
          "code": true
        },
        {
          "kind": "written",
          "id": "sql.p-st-members-c-3",
          "question": "Explain why WHERE Sport = 'Tennis' AND Sport = 'Swimming' returns no records.",
          "modelAnswer": "A member has only one sport, so no record can have both values at once (OR is needed).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
