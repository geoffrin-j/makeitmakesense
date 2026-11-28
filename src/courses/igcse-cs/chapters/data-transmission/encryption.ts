import type { Topic } from "../../schema";

export const encryption: Topic = {
  id: "encryption",
  title: "Encryption",
  summary: "Anyone on the same café Wi-Fi could capture your data, but encryption makes it meaningless to them. Symmetric and asymmetric encryption, and public and private keys.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You log in to your bank on a café's public Wi-Fi. A hacker on the same network captures the packets you send."],
      question: {
        kind: "mcq",
        id: "encryption.cafe",
        question: "If the data is encrypted, what does the hacker see?",
        options: [
          { text: "Scrambled data they can't understand without the key", correct: true, feedback: "Yes. Encryption doesn't stop data being intercepted; it makes it meaningless to anyone without the key." },
          { text: "Nothing: encryption stops packets being captured", feedback: "Packets can still be intercepted. Encryption makes them unreadable." },
          { text: "Your password, but not your account number", feedback: "All the encrypted data is scrambled." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Encryption** scrambles data so that if it is intercepted it cannot be understood. The original data is the **plaintext**; the scrambled data is the **ciphertext**. An encryption algorithm and a **key** turn plaintext into ciphertext; decryption with the right key turns it back.",
        "Encryption is needed because data sent over a network can be intercepted. It protects personal data, passwords and payments.",
      ],
    },
    {
      type: "name-it",
      term: "Symmetric and asymmetric encryption",
      statement: "Symmetric encryption uses the same key to encrypt and decrypt. Asymmetric encryption uses two keys: a public key to encrypt, and a matching private key to decrypt.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "encryption.problem",
        question: "With symmetric encryption, what is the main risk?",
        options: [
          { text: "The key itself has to be sent to the receiver, and it could be intercepted", correct: true, feedback: "Yes. Anyone who intercepts the key can decrypt every message." },
          { text: "The data can't be decrypted", feedback: "The receiver can decrypt it with the same key." },
          { text: "It needs two different keys", feedback: "That's asymmetric. Symmetric uses one key for both." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Asymmetric encryption solves the key problem. The receiver (say, Amara) has a **key pair**. She gives her **public key** to anyone; it can only encrypt. She keeps her **private key** secret; only it can decrypt.",
        "So Ben encrypts his message with Amara's public key and sends it. Even if someone intercepts it, and even though they know the public key, only Amara's private key can decrypt it.",
      ],
    },
    {
      type: "trap",
      messages: ["Ben wants to send a secret message to Amara using asymmetric encryption."],
      question: {
        kind: "mcq",
        id: "encryption.which-key",
        question: "Which key does Ben use to encrypt it?",
        options: [
          { text: "Amara's public key", correct: true, feedback: "Yes. Then only Amara's private key can decrypt it." },
          { text: "Amara's private key", feedback: "Only Amara has her private key; it is never shared." },
          { text: "Ben's private key", feedback: "Then anyone with Ben's public key could read it. For secrecy, use the receiver's public key." },
          { text: "Any key, as long as he sends it with the message", feedback: "Sending a key with the message is the risk asymmetric encryption avoids." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "encryption.teach",
      prompt: "Teach it: explain how asymmetric encryption keeps a message secret, and why it is safer than symmetric encryption for sending data over the internet.",
      modelAnswer:
        "In asymmetric encryption the receiver has a public key and a matching private key. The sender encrypts the plaintext with the receiver's public key, producing ciphertext. Only the receiver's private key, which is never shared, can decrypt it. In symmetric encryption the same key encrypts and decrypts, so the key must be shared with the receiver and could be intercepted; with asymmetric encryption the private key is never transmitted, so it can't be intercepted.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "encryption.exam-purpose",
          question: "What is the purpose of encrypting data before it is transmitted?",
          options: [
            { text: "So that if it is intercepted, it cannot be understood", correct: true, feedback: "Yes." },
            { text: "So that it cannot be intercepted", feedback: "Encryption doesn't stop interception." },
            { text: "So that it takes up less space", feedback: "That's compression." },
            { text: "So that errors can be detected", feedback: "That's error detection, such as parity." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "encryption.exam-symmetric",
          question: "Describe how symmetric encryption works. [2]",
          modelAnswer: "The same key is used to encrypt the plaintext into ciphertext and to decrypt it.\nThe key must be shared with the receiver (so it could be intercepted).",
        },
        {
          format: "structured",
          kind: "written",
          id: "encryption.exam-asymmetric",
          question: "Explain how asymmetric encryption uses a public key and a private key. [3]",
          modelAnswer: "The receiver has a key pair: a public key and a matching private key.\nThe sender encrypts the data using the receiver's public key, which anyone can have.\nOnly the receiver's private key, which is kept secret, can decrypt the data.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Encryption", meaning: "Scrambling data (plaintext into ciphertext) so that it cannot be understood if intercepted." },
        { term: "Symmetric encryption", meaning: "The same key is used to encrypt and decrypt." },
        { term: "Asymmetric encryption", meaning: "A public key encrypts and a matching private key decrypts." },
      ],
      points: [
        "Encryption doesn't stop interception; it makes intercepted data meaningless.",
        "Plaintext + key + algorithm → ciphertext; decryption reverses it.",
        "Symmetric weakness: the key must be sent and could be intercepted.",
        "Asymmetric: encrypt with the receiver's public key; only the receiver's private key decrypts.",
      ],
      mistakes: [
        "Don't say encryption prevents hacking or interception.",
        "Don't encrypt with the private key when the aim is secrecy.",
      ],
      examTips: [
        "Use the words plaintext, ciphertext, key, public key and private key.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "encryption.p-def-encryption",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the purpose of encryption.",
      "modelAnswer": "To make data meaningless (unreadable) if it is intercepted.",
      "form": "definition"
    },
    {
      "id": "encryption.p-desc-symmetric",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how symmetric encryption is used to send a message securely.",
      "modelAnswer": "The sender uses an encryption key and an algorithm to turn the plaintext into ciphertext.\nThe ciphertext is sent; if it is intercepted it cannot be understood.\nThe receiver uses the same key to decrypt the ciphertext back into plaintext.",
      "form": "descriptive"
    },
    {
      "id": "encryption.p-public-key",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In asymmetric encryption, which key is used to decrypt a message sent to Leo?",
      "options": [
        {
          "text": "Leo's private key",
          "correct": true,
          "feedback": "Yes. Only Leo has it."
        },
        {
          "text": "Any key",
          "feedback": "Only the matching private key works."
        },
        {
          "text": "Leo's public key",
          "feedback": "The public key encrypts; it can't decrypt."
        },
        {
          "text": "The sender's public key",
          "feedback": "The message was encrypted with Leo's public key, so Leo's private key decrypts it."
        }
      ]
    },
    {
      "id": "encryption.p-st-shop",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "An online shop uses encryption when customers pay.",
      "parts": [
        {
          "kind": "written",
          "id": "encryption.p-st-shop-1",
          "question": "Explain why the payment details need to be encrypted.",
          "modelAnswer": "The data could be intercepted while it is transmitted.\nIf it is encrypted, the intercepted data cannot be understood (so card details can't be stolen).",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "encryption.p-st-shop-2",
          "question": "Tick (✓) to show whether each statement about asymmetric encryption is true or false.",
          "columns": [
            "True",
            "False"
          ],
          "rows": [
            {
              "label": "It uses a public key and a private key",
              "answer": [
                0
              ]
            },
            {
              "label": "The private key is sent to everyone",
              "answer": [
                1
              ]
            },
            {
              "label": "Data encrypted with the public key is decrypted with the private key",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Asymmetric encryption uses a key pair; the public key encrypts and only the matching private key, kept secret, decrypts.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "encryption.p-st-shop-3",
          "question": "Give one advantage of asymmetric encryption compared with symmetric encryption.",
          "modelAnswer": "The private key never has to be sent, so it cannot be intercepted (only the public key is shared).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "encryption.p-def-keys",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "State what is meant by plaintext and ciphertext.",
      "modelAnswer": "Plaintext is the original data before it is encrypted.\nCiphertext is the encrypted (scrambled) data.",
      "form": "definition"
    },
    {
      "id": "encryption.p-desc-asym",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain how asymmetric encryption allows two people who have never met to send each other secret messages over the internet.",
      "modelAnswer": "Each person has a key pair: a public key, which can be shared with anyone, and a private key, which is kept secret.\nTo send a message, the sender encrypts it with the receiver's public key.\nThe ciphertext can be intercepted, but it cannot be decrypted with the public key.\nOnly the receiver's private key can decrypt it, and that key is never transmitted, so no secret key ever has to be shared.",
      "form": "descriptive"
    },
    {
      "id": "encryption.p-g-enc",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) to show whether each statement is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "Encryption stops data from being intercepted",
          "answer": [
            1
          ]
        },
        {
          "label": "In symmetric encryption the same key encrypts and decrypts",
          "answer": [
            0
          ]
        },
        {
          "label": "A public key can decrypt data encrypted with the same public key",
          "answer": [
            1
          ]
        },
        {
          "label": "Encrypted data is called ciphertext",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Encryption doesn't stop interception; it makes data meaningless. Symmetric uses one key. A public key can't decrypt what it encrypted; the private key does. Encrypted data is ciphertext.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
