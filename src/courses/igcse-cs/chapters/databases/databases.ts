import type { Topic } from "../../schema";

export const databases: Topic = {
  id: "databases",
  title: "Single-table databases",
  summary: "A library keeps thousands of books, each with a title, author, year and whether it's on loan. Tables, fields, records, data types, validation and primary keys.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A library has two books called \"The Hobbit\": different editions, on different shelves. A student asks to borrow \"The Hobbit\"."],
      question: {
        kind: "mcq",
        id: "databases.unique",
        question: "How can the library's database tell the two books apart?",
        options: [
          { text: "Give every book a unique code, such as a book ID, that no other book shares", correct: true, feedback: "Yes. That's a primary key." },
          { text: "Use the title", feedback: "Two books share the title." },
          { text: "Use the author", feedback: "Many books share an author." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **database** is a structured collection of data. In this syllabus it has a single **table**. Each **record** (row) holds the data about one item, such as one book; each **field** (column) holds one piece of data about every item, such as the title.",
        "| BookID | Title | Author | Year | OnLoan |\n|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | TRUE |\n| B002 | Wonder | Palacio | 2012 | FALSE |\n| B003 | The Hobbit | Tolkien | 1995 | FALSE |",
        "This table has 3 records and 5 fields.",
      ],
    },
    {
      type: "name-it",
      term: "Primary key",
      statement: "A primary key is a field that uniquely identifies each record in a table: no two records can have the same value in it, and it can't be left empty.",
    },
    {
      type: "chat",
      messages: [
        "Each field has a **data type**: **text/alphanumeric** (letters, digits and symbols, e.g. a title or a phone number), **character** (one character, e.g. a grade 'A'), **Boolean** (TRUE/FALSE, e.g. OnLoan), **integer** (whole number, e.g. Year), **real** (number with decimals, e.g. Price) and **date/time** (e.g. DateBorrowed).",
        "Fields can have **validation** to stop invalid data being entered, e.g. a range check on Year (1450 to 2030), a presence check on Title, a format check on BookID (a letter then three digits).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "databases.key",
        question: "A student table has fields: StudentID, FirstName, Surname, DateOfBirth, Form. Which is the most suitable primary key?",
        options: [
          { text: "StudentID", correct: true, feedback: "Yes. Every student has a different ID." },
          { text: "Surname", feedback: "Several students can share a surname." },
          { text: "DateOfBirth", feedback: "Many students share a birthday." },
          { text: "Form", feedback: "A whole class shares a form." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says the Year field in the library table should be text, \"because it's just four digits\"."],
      question: {
        kind: "mcq",
        id: "databases.year-type",
        question: "What's the better choice, and why?",
        options: [
          { text: "Integer: years are whole numbers that can be compared and sorted numerically", correct: true, feedback: "Yes. As integers, searches like Year > 2000 work as numbers." },
          { text: "Boolean, because a year is either right or wrong", feedback: "Boolean holds TRUE/FALSE only." },
          { text: "Real, because years can have decimals", feedback: "Years are whole numbers." },
          { text: "Character", feedback: "A character is a single symbol." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "databases.teach",
      prompt: "Teach it: design a single-table database for a sports club's members. Name four fields with data types, choose the primary key, and suggest one validation check.",
      modelAnswer:
        "Fields: MemberID (text), Name (text), DateJoined (date/time), FeesPaid (Boolean), and Age (integer). MemberID is the primary key because each member has a unique ID, so it identifies one record; names can be shared. Validation: a range check on Age, for example 8 to 90, or a presence check on Name so it can't be left blank. Each member is one record and each of these items is a field.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "databases.exam-record",
          question: "In a database table, what is a record?",
          options: [
            { text: "All the data about one item (one row)", correct: true, feedback: "Yes." },
            { text: "One column of data", feedback: "That's a field." },
            { text: "The unique identifier", feedback: "That's the primary key." },
            { text: "A validation rule", feedback: "Validation checks the data entered." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "databases.exam-key",
          question: "Explain the purpose of a primary key. [2]",
          modelAnswer: "A primary key is a field that uniquely identifies each record in the table.\nNo two records can have the same value, so each record can be found and referred to without confusion.",
        },
        {
          format: "structured",
          kind: "written",
          id: "databases.exam-types",
          question: "Give a suitable data type for each field: Price of a book; Date returned; Whether a book is damaged. [3]",
          modelAnswer: "Price of a book: real.\nDate returned: date/time.\nWhether a book is damaged: Boolean.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Table", meaning: "Data organised in rows (records) and columns (fields)." },
        { term: "Record", meaning: "All the data about one item: one row." },
        { term: "Field", meaning: "One item of data stored for every record: one column." },
        { term: "Primary key", meaning: "A field that uniquely identifies each record." },
      ],
      points: [
        "Data types: text/alphanumeric, character, Boolean, integer, real, date/time.",
        "Validation on fields: range, length, type, presence, format checks.",
        "Primary key: unique and never empty (e.g. an ID, not a name).",
      ],
      mistakes: ["Don't choose a name or date as a primary key: they can repeat."],
      examTips: ["When choosing a data type, think about what the data is used for (phone numbers are text)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "databases.p-field",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a database table, what is a field?",
      "options": [
        {
          "text": "The whole table",
          "feedback": "A field is one column."
        },
        {
          "text": "One item of data stored for every record: a column",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All the data about one item: a row",
          "feedback": "That's a record."
        },
        {
          "text": "A query",
          "feedback": "A query searches the table."
        }
      ]
    },
    {
      "id": "databases.p-key",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which field in the Books table is the most suitable primary key?",
      "options": [
        {
          "text": "Title",
          "feedback": "Two books could share a title."
        },
        {
          "text": "Author",
          "feedback": "Authors write many books."
        },
        {
          "text": "OnLoan",
          "feedback": "Many books are on loan."
        },
        {
          "text": "BookID",
          "correct": true,
          "feedback": "Yes. Every book has a different ID."
        }
      ]
    },
    {
      "id": "databases.p-def-record",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a record in a database table.",
      "modelAnswer": "All the data stored about one item (one row of the table).",
      "form": "definition"
    },
    {
      "id": "databases.p-def-key",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a primary key.",
      "modelAnswer": "A field that uniquely identifies each record in a table.",
      "form": "definition"
    },
    {
      "id": "databases.p-short-count",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |\n\nState how many records and how many fields the Books table has.",
      "modelAnswer": "It has 6 records (rows).\nIt has 6 fields (columns).",
      "form": "short"
    },
    {
      "id": "databases.p-desc-design",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A vet stores data about pets: a pet ID, the pet's name, its weight in kg and whether it is vaccinated. Describe a suitable data type for three of these fields.",
      "modelAnswer": "Pet ID: text (alphanumeric), as it may contain letters and digits.\nWeight in kg: real, as it can have decimals.\nVaccinated: Boolean, as it is TRUE or FALSE (pet name: text).",
      "form": "descriptive"
    },
    {
      "id": "databases.p-g-types",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "Tick (✓) the most suitable data type for each field.",
      "columns": [
        "Text",
        "Integer",
        "Real",
        "Boolean",
        "Date/time"
      ],
      "rows": [
        {
          "label": "Author's name",
          "answer": [
            0
          ]
        },
        {
          "label": "Year published",
          "answer": [
            1
          ]
        },
        {
          "label": "Price",
          "answer": [
            2
          ]
        },
        {
          "label": "On loan",
          "answer": [
            3
          ]
        },
        {
          "label": "Date borrowed",
          "answer": [
            4
          ]
        }
      ],
      "explanation": "Name: text. Year: integer. Price: real. On loan: Boolean. Date: date/time.",
      "form": "table"
    },
    {
      "id": "databases.p-st-library",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "The table Books:\n| BookID | Title | Author | Year | Price | OnLoan |\n|---|---|---|---|---|---|\n| B001 | The Hobbit | Tolkien | 1937 | 8.99 | TRUE |\n| B002 | Wonder | Palacio | 2012 | 6.50 | FALSE |\n| B003 | Holes | Sachar | 1998 | 5.99 | TRUE |\n| B004 | Matilda | Dahl | 1988 | 4.99 | FALSE |\n| B005 | The BFG | Dahl | 1982 | 5.49 | TRUE |\n| B006 | Coraline | Gaiman | 2002 | 6.99 | FALSE |",
      "parts": [
        {
          "kind": "mcq",
          "id": "databases.p-st-library-1",
          "question": "Which field would hold the data type Boolean?",
          "options": [
            {
              "text": "Title",
              "feedback": "Title is text."
            },
            {
              "text": "Price",
              "feedback": "Price is real."
            },
            {
              "text": "OnLoan",
              "correct": true,
              "feedback": "Yes: TRUE or FALSE."
            },
            {
              "text": "Year",
              "feedback": "Year is an integer."
            }
          ]
        },
        {
          "kind": "written",
          "id": "databases.p-st-library-2",
          "question": "Explain why Title is not a suitable primary key.",
          "modelAnswer": "Two different books could have the same title, so it might not be unique.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "databases.p-st-library-3",
          "question": "Suggest one validation check for the Year field.",
          "modelAnswer": "A range check, e.g. Year from 1450 to the current year (or a type check: whole number).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "databases.p-date",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which data type is best for a field that stores the date a member joined a club?",
      "options": [
        {
          "text": "Boolean",
          "feedback": "Boolean is TRUE/FALSE."
        },
        {
          "text": "Date/time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Real",
          "feedback": "Real is for numbers with decimals."
        },
        {
          "text": "Integer",
          "feedback": "A date isn't a single whole number."
        }
      ]
    },
    {
      "id": "databases.p-def-table",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a single-table database.",
      "modelAnswer": "A database whose data is stored in one table of records (rows) and fields (columns).",
      "form": "definition"
    },
    {
      "id": "databases.p-short-validation",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why validation is set up on fields in a database.",
      "modelAnswer": "To make sure only sensible data that follows the rules is entered.\nThis reduces errors in the stored data (e.g. an impossible year).",
      "form": "short"
    },
    {
      "id": "databases.p-g-key",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "The table Members:\n| MemberID | Name | Sport | Age | Fee | Paid |\n|---|---|---|---|---|---|\n| M01 | Aditi | Tennis | 14 | 500.00 | TRUE |\n| M02 | Ben | Football | 15 | 350.00 | FALSE |\n| M03 | Chen | Tennis | 16 | 500.00 | TRUE |\n| M04 | Dina | Swimming | 13 | 420.00 | TRUE |\n| M05 | Eli | Football | 14 | 350.00 | TRUE |\n| M06 | Femi | Swimming | 16 | 420.00 | FALSE |\n\nTick (✓) whether each field could be the primary key of this table.",
      "columns": [
        "Could be",
        "Could not be"
      ],
      "rows": [
        {
          "label": "MemberID",
          "answer": [
            0
          ]
        },
        {
          "label": "Name",
          "answer": [
            1
          ]
        },
        {
          "label": "Sport",
          "answer": [
            1
          ]
        },
        {
          "label": "Age",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Only MemberID is guaranteed to be unique: names could repeat, and sports and ages already repeat.",
      "form": "table"
    },
    {
      "id": "databases.p-st-design",
      "kind": "case",
      "marks": 8,
      "level": "average",
      "passage": "A cinema wants a single-table database of its films. For each film it stores a code (e.g. F0123), the title, the running time in minutes, the ticket price, the release date and whether it is suitable for children.",
      "parts": [
        {
          "kind": "grid",
          "id": "databases.p-st-design-1",
          "question": "Tick (✓) the data type for each field.",
          "columns": [
            "Text",
            "Integer",
            "Real",
            "Boolean",
            "Date/time"
          ],
          "rows": [
            {
              "label": "FilmCode",
              "answer": [
                0
              ]
            },
            {
              "label": "RunningTime",
              "answer": [
                1
              ]
            },
            {
              "label": "TicketPrice",
              "answer": [
                2
              ]
            },
            {
              "label": "ReleaseDate",
              "answer": [
                4
              ]
            },
            {
              "label": "ForChildren",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "Code: text. Minutes: integer. Price: real. Date: date/time. Suitable: Boolean.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "databases.p-st-design-2",
          "question": "Identify the primary key and explain your choice.",
          "modelAnswer": "FilmCode should be the primary key.\nEach film has a different code, so it uniquely identifies each record (titles could repeat).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "databases.p-st-design-3",
          "question": "Suggest a validation check for RunningTime, with a rule.",
          "modelAnswer": "Range check: RunningTime between 1 and 300 minutes.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "databases.p-key-choice",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A school table stores StudentID, Email, Name and Form. Every student has a unique ID and a unique school email. Which statement is true?",
      "options": [
        {
          "text": "A table needs two primary keys",
          "feedback": "A table has one primary key."
        },
        {
          "text": "Name must be the primary key",
          "feedback": "Names can repeat."
        },
        {
          "text": "Form could be the primary key",
          "feedback": "Many students share a form."
        },
        {
          "text": "Either StudentID or Email could be the primary key",
          "correct": true,
          "feedback": "Yes. Both are unique; one is chosen."
        }
      ]
    },
    {
      "id": "databases.p-def-field",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Define a field, and give an example from a table of students.",
      "modelAnswer": "A field is one item of data stored for every record (a column), e.g. DateOfBirth.",
      "form": "definition"
    },
    {
      "id": "databases.p-short-text-phone",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a phone number field should be stored as text rather than integer.",
      "modelAnswer": "Phone numbers can start with 0 (or contain + or spaces), which would be lost or not allowed in an integer.\nNo arithmetic is ever done on phone numbers.",
      "form": "short"
    },
    {
      "id": "databases.p-g-terms",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) the term that each describes.",
      "columns": [
        "Record",
        "Field",
        "Primary key",
        "Validation"
      ],
      "rows": [
        {
          "label": "All the data about one book",
          "answer": [
            0
          ]
        },
        {
          "label": "A rule that rejects a negative price",
          "answer": [
            3
          ]
        },
        {
          "label": "The Price column",
          "answer": [
            1
          ]
        },
        {
          "label": "BookID, unique for every book",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "A row is a record; a column is a field; the unique field is the primary key; a rule on entry is validation.",
      "form": "table"
    },
    {
      "id": "databases.p-st-shop",
      "kind": "case",
      "marks": 9,
      "level": "difficult",
      "passage": "A shop keeps a single-table database of its products: ProductCode, Description, Category, Price, StockLevel and Discontinued.",
      "parts": [
        {
          "kind": "grid",
          "id": "databases.p-st-shop-1",
          "question": "Tick (✓) the data type for each field.",
          "columns": [
            "Text",
            "Integer",
            "Real",
            "Boolean",
            "Date/time"
          ],
          "rows": [
            {
              "label": "Description",
              "answer": [
                0
              ]
            },
            {
              "label": "Price",
              "answer": [
                2
              ]
            },
            {
              "label": "StockLevel",
              "answer": [
                1
              ]
            },
            {
              "label": "Discontinued",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "Description: text. Price: real. StockLevel: integer. Discontinued: Boolean.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "databases.p-st-shop-2",
          "question": "Write an SQL query to show the Description and StockLevel of products in the 'Snacks' category with fewer than 10 in stock.",
          "modelAnswer": "A correct clause: SELECT Description, StockLevel FROM Products.\nA correct clause: WHERE Category = 'Snacks'.\nA correct clause: AND StockLevel < 10.\n```\nSELECT Description, StockLevel\nFROM Products\nWHERE Category = 'Snacks' AND StockLevel < 10;\n```",
          "marks": 3,
          "code": true
        },
        {
          "kind": "written",
          "id": "databases.p-st-shop-3",
          "question": "Write an SQL query to show the total number of items in stock across all products.",
          "modelAnswer": "A correct clause: SELECT SUM(StockLevel).\nA correct clause: FROM Products.\n```\nSELECT SUM(StockLevel)\nFROM Products;\n```",
          "marks": 2,
          "code": true
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
