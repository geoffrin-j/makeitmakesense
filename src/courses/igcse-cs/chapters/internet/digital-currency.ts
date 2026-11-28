import type { Topic } from "../../schema";

export const digitalCurrency: Topic = {
  id: "digital-currency",
  title: "Digital currency and blockchain",
  summary: "Some money exists only as data: no coins, no notes. What a digital currency is, and how a blockchain keeps a record of transactions that can't be changed.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A gamer pays for an item with a cryptocurrency. No coins or notes change hands, and no bank prints a statement."],
      question: {
        kind: "mcq",
        id: "digital-currency.what",
        question: "Where does that money exist?",
        options: [
          { text: "Only electronically, as data", correct: true, feedback: "Yes. A digital currency only exists electronically." },
          { text: "In a vault, as gold", feedback: "It has no physical form at all." },
          { text: "On a paper receipt", feedback: "Any receipt is just a record; the money itself is electronic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **digital currency** is one that only exists electronically. It can be used to pay for goods and services online, or transferred between people, without physical cash. Cryptocurrencies are examples; many are not controlled by a central bank.",
        "How do we stop people spending the same digital money twice, or changing the record of who paid whom? Many digital currencies use a **blockchain**.",
      ],
    },
    {
      type: "name-it",
      term: "Blockchain",
      statement: "A blockchain, in its basic form, is a digital ledger: a time-stamped series of records that cannot be altered. Each block holds transaction data, a timestamp, its own hash and the hash of the previous block, linking the blocks in a chain.",
    },
    {
      type: "chat",
      messages: [
        "When a new transaction happens, it is added to a new block, which is linked to the previous block. Copies of the blockchain are kept on many computers in a network, not in one place.",
        "Each block's **hash** is a value calculated from its contents. If anyone changes an old block, its hash changes, so it no longer matches the \"previous hash\" stored in the next block. The chain is broken, and the other computers' copies show the change, so it is rejected.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "digital-currency.tamper",
        question: "A hacker changes an old transaction in one copy of a blockchain. Why does it fail?",
        options: [
          { text: "The block's hash changes, so it no longer matches the next block, and other copies disagree", correct: true, feedback: "Yes. That's why the records effectively can't be altered." },
          { text: "Blockchains are stored on paper", feedback: "They are digital, but copies are spread across many computers." },
          { text: "The hacker needs the user's password", feedback: "The protection comes from the linked hashes and many copies." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says digital currency is the same as paying by card from a bank account."],
      question: {
        kind: "mcq",
        id: "digital-currency.card",
        question: "What's the key idea the syllabus uses?",
        options: [
          { text: "A digital currency only exists electronically, and its transactions can be tracked with a blockchain", correct: true, feedback: "Yes. Card payments move ordinary money that also exists as cash." },
          { text: "They are exactly the same", feedback: "A card payment moves national currency held by a bank; a digital currency only exists electronically." },
          { text: "Digital currency can only be spent in shops", feedback: "It's mainly used online and between people." },
          { text: "Digital currency is printed by a bank", feedback: "It is never printed." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "digital-currency.teach",
      prompt: "Teach it: explain what a blockchain is and how it is used to track digital currency transactions.",
      modelAnswer:
        "A blockchain is a digital ledger: a time-stamped series of records that cannot be altered. Each transaction is recorded in a block, along with a timestamp, the block's hash and the hash of the previous block, so the blocks are linked in a chain. Copies of the chain are stored on many computers. If someone tries to change a block, its hash changes and no longer matches the next block, and the other copies disagree, so the change is detected and rejected. This gives a secure record of every digital currency transaction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "digital-currency.exam-define",
          question: "What is a digital currency?",
          options: [
            { text: "A currency that only exists electronically", correct: true, feedback: "Yes." },
            { text: "Coins with a computer chip inside", feedback: "Digital currency has no physical form." },
            { text: "Money kept in a bank vault", feedback: "That's physical currency." },
            { text: "A gift card", feedback: "A gift card stores credit for one shop; it isn't a digital currency." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "digital-currency.exam-blockchain",
          question: "State what is meant by a blockchain. [2]",
          modelAnswer: "A digital ledger (record of transactions).\nIt is a time-stamped series of records that cannot be altered.",
        },
        {
          format: "structured",
          kind: "written",
          id: "digital-currency.exam-secure",
          question: "Explain why the records in a blockchain are difficult to alter. [2]",
          modelAnswer: "Each block contains the hash of the previous block, so changing a block changes its hash and breaks the link to the next block.\nCopies of the blockchain are held on many computers, so a change in one copy is detected and rejected.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Digital currency", meaning: "A currency that only exists electronically." },
        { term: "Blockchain", meaning: "A digital ledger: a time-stamped series of records that cannot be altered." },
      ],
      points: [
        "Each block: transaction data, timestamp, its hash, the previous block's hash.",
        "Blocks are linked by hashes; copies are held on many computers.",
        "Changing a block changes its hash, breaking the chain, so tampering is detected.",
        "Blockchain tracks digital currency transactions.",
      ],
      mistakes: [
        "Don't say a blockchain is stored on one central server.",
      ],
      examTips: [
        "Quote the syllabus phrase: \"a time-stamped series of records that cannot be altered\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "digital-currency.p-def-digital",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a digital currency.",
      "modelAnswer": "A currency that only exists electronically.",
      "form": "definition"
    },
    {
      "id": "digital-currency.p-def-blockchain",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a blockchain.",
      "modelAnswer": "A digital ledger: a time-stamped series of records that cannot be altered.",
      "form": "definition"
    },
    {
      "id": "digital-currency.p-g-blockchain",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) to show whether each statement about blockchain is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "Each block contains the hash of the previous block",
          "answer": [
            0
          ]
        },
        {
          "label": "A blockchain is stored on only one computer",
          "answer": [
            1
          ]
        },
        {
          "label": "Records in a blockchain are time-stamped",
          "answer": [
            0
          ]
        },
        {
          "label": "A digital currency is printed as notes",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Blocks are linked by hashes and time-stamped; copies are spread across many computers; digital currency only exists electronically.",
      "form": "table"
    },
    {
      "id": "digital-currency.p-short-tamper",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain how a blockchain shows that a record has been altered.",
      "modelAnswer": "Each block stores its own hash and the hash of the previous block.\nAltering a block changes its hash, so it no longer matches the hash stored in the next block (and other copies disagree).",
      "form": "short"
    },
    {
      "id": "digital-currency.p-st-currency",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A charity accepts donations in a digital currency. Each donation is recorded in a blockchain.",
      "parts": [
        {
          "kind": "written",
          "id": "digital-currency.p-st-currency-1",
          "question": "Describe what information is stored in each block.",
          "modelAnswer": "The transaction data (e.g. the amount and who paid whom) and a timestamp.\nThe block's own hash and the hash of the previous block.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "digital-currency.p-st-currency-2",
          "question": "Explain why the charity can trust that the donation records have not been altered.",
          "modelAnswer": "Changing any record would change that block's hash, breaking the link with the next block.\nCopies of the blockchain are held on many computers, so any altered copy would be rejected.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "digital-currency.p-st-currency-3",
          "question": "Which describes a digital currency?",
          "options": [
            {
              "text": "It can be printed when needed",
              "feedback": "It has no physical form."
            },
            {
              "text": "It is always issued by a national bank",
              "feedback": "Many digital currencies aren't issued by a central bank."
            },
            {
              "text": "It can only be used in one country",
              "feedback": "It can be sent anywhere online."
            },
            {
              "text": "It only exists electronically",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
