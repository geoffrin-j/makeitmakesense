import type { Topic } from "../../schema";

export const cyberThreats: Topic = {
  id: "cyber-threats",
  title: "Cyber security threats",
  summary: "A fake bank email, a website that suddenly won't load, files locked until you pay. Brute-force attacks, interception, DDoS, hacking, malware, pharming, phishing and social engineering.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["You get an email: \"Your bank account will be closed. Click here to confirm your password.\" The link goes to a site that looks exactly like your bank's."],
      question: {
        kind: "mcq",
        id: "cyber-threats.email",
        question: "What is this?",
        options: [
          { text: "Phishing: a fake email trying to trick you into giving personal details", correct: true, feedback: "Yes. The aim is to steal your login details." },
          { text: "A virus", feedback: "No program is installed by the email itself; it's trying to trick you into entering details." },
          { text: "A genuine bank email", feedback: "Banks never ask for your password by email." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Phishing:** sending legitimate-looking emails (or messages) that contain links to fake websites, to trick users into giving personal details such as passwords or bank details. **Pharming:** malicious code installed on a computer (or a compromised DNS) redirects the user to a fake website even when they type the correct URL, to steal their details.",
        "**Social engineering:** manipulating people into breaking security rules or giving away confidential information, for example pretending to be from IT support on the phone, or leaving an infected USB stick for someone to find.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cyber-threats.pharming",
        question: "You type your bank's correct web address, but you end up on a fake copy of the site. Which threat is this?",
        options: [
          { text: "Pharming", correct: true, feedback: "Yes. You did nothing wrong: malicious code or a corrupted DNS redirected you." },
          { text: "Phishing", feedback: "Phishing tricks you into clicking a link; here you typed the correct URL and were still redirected." },
          { text: "DDoS", feedback: "A DDoS stops a site loading; it doesn't send you to a fake one." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Brute-force attack:** trying every possible password (or combination) until the right one is found, often using software; the aim is to gain access to an account. **Data interception:** capturing data as it is transmitted, for example with a packet sniffer, to steal it. **Hacking:** gaining unauthorised access to a computer system, to steal, change or delete data.",
        "**Distributed denial of service (DDoS):** many computers (often infected with malware, forming a botnet) flood a web server with requests at the same time, so it is overwhelmed and genuine users can't access it.",
      ],
    },
    {
      type: "name-it",
      term: "Malware",
      statement: "Malware is malicious software. Virus: attaches to a file and replicates when the file is run, damaging or deleting data. Worm: replicates itself and spreads across a network on its own. Trojan horse: disguised as legitimate software, with a hidden malicious purpose. Spyware: records the user's activity (e.g. key presses) and sends it to a third party. Adware: displays unwanted adverts. Ransomware: encrypts the user's files and demands payment to decrypt them.",
    },
    {
      type: "trap",
      messages: ["A program spreads by itself from computer to computer across a school network, without anyone opening a file."],
      question: {
        kind: "mcq",
        id: "cyber-threats.worm",
        question: "What type of malware is it most likely to be?",
        options: [
          { text: "A worm", correct: true, feedback: "Yes. Worms replicate and spread across networks without needing a user to run a file." },
          { text: "A virus", feedback: "A virus needs an infected file to be run to spread." },
          { text: "Adware", feedback: "Adware shows adverts; it doesn't usually spread itself." },
          { text: "A Trojan horse", feedback: "A Trojan needs the user to install the disguised program." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "cyber-threats.teach",
      prompt: "Teach it: describe what a DDoS attack is, how it is carried out and what its aim is.",
      modelAnswer:
        "A distributed denial of service attack uses many computers, often a botnet of devices infected with malware, to send huge numbers of requests to a web server at the same time. The server is overwhelmed by the traffic and can't respond, so it slows down or stops. The aim is to stop genuine users accessing the website or service, for example to cause disruption or financial loss.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "cyber-threats.exam-ransom",
          question: "Which malware encrypts a user's files and demands payment?",
          options: [
            { text: "Ransomware", correct: true, feedback: "Yes." },
            { text: "Spyware", feedback: "Spyware records activity." },
            { text: "Adware", feedback: "Adware shows adverts." },
            { text: "A worm", feedback: "A worm spreads across networks." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "cyber-threats.exam-brute",
          question: "Describe what is meant by a brute-force attack, and state its aim. [2]",
          modelAnswer: "Every possible password / combination is tried (often by software) until the correct one is found.\nThe aim is to gain unauthorised access to an account or system.",
        },
        {
          format: "structured",
          kind: "written",
          id: "cyber-threats.exam-phishing",
          question: "Explain the difference between phishing and pharming. [2]",
          modelAnswer: "Phishing uses fake emails or messages with links that trick the user into visiting a fake website and entering personal details.\nPharming uses malicious code (or a corrupted DNS) to redirect the user to a fake website even when they type the genuine URL.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Phishing", meaning: "Fake emails/messages with links to fake websites, to trick users into giving personal details." },
        { term: "Pharming", meaning: "Malicious code redirects a user to a fake website, even when the correct URL is typed." },
        { term: "DDoS attack", meaning: "Many computers flood a server with requests so genuine users can't access it." },
        { term: "Malware", meaning: "Malicious software: virus, worm, Trojan horse, spyware, adware, ransomware." },
      ],
      points: [
        "Brute-force: try every combination to gain access. Data interception: capture data in transit (packet sniffer).",
        "Hacking: unauthorised access to a system, to steal, change or delete data.",
        "Social engineering: manipulating people into giving away information or breaking rules.",
        "Virus needs a host file to be run; worm spreads itself; Trojan is disguised as legitimate software.",
        "Spyware records activity; adware shows adverts; ransomware encrypts files for payment.",
      ],
      mistakes: [
        "Don't mix up phishing (you click a link) and pharming (you're redirected).",
        "Don't say a DDoS steals data: it stops access.",
      ],
      examTips: [
        "For each threat give the process AND the aim; the syllabus asks for both.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cyber-threats.p-phishing",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An email asks you to click a link and enter your bank password. What is this?",
      "options": [
        {
          "text": "Adware",
          "feedback": "Adware displays adverts."
        },
        {
          "text": "A DDoS attack",
          "feedback": "A DDoS floods a server with requests."
        },
        {
          "text": "A brute-force attack",
          "feedback": "That tries every possible password."
        },
        {
          "text": "Phishing",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "cyber-threats.p-desc-virus",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what a virus is and what it can do.",
      "modelAnswer": "A virus is malware that attaches itself to a file or program.\nIt replicates (copies itself) when the infected file is run, spreading to other files.\nIt can damage, corrupt or delete data, or make the computer malfunction.",
      "form": "descriptive"
    },
    {
      "id": "cyber-threats.p-g-malware",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show which type of malware is described.",
      "columns": [
        "Ransomware",
        "Spyware",
        "Adware"
      ],
      "rows": [
        {
          "label": "Displays unwanted adverts",
          "answer": [
            2
          ]
        },
        {
          "label": "Encrypts files and demands payment",
          "answer": [
            0
          ]
        },
        {
          "label": "Records key presses and sends them to a third party",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Adware: adverts. Ransomware: encrypts files for payment. Spyware: records activity.",
      "form": "table"
    },
    {
      "id": "cyber-threats.p-ddos",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the aim of a DDoS attack?",
      "options": [
        {
          "text": "To show adverts",
          "feedback": "That's adware."
        },
        {
          "text": "To encrypt files",
          "feedback": "That's ransomware."
        },
        {
          "text": "To stop genuine users accessing a website or service",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To steal a user's password",
          "feedback": "DDoS doesn't steal data."
        }
      ]
    },
    {
      "id": "cyber-threats.p-short-pharming",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe what is meant by pharming.",
      "modelAnswer": "Malicious code is installed on the user's computer (or a DNS is compromised).\nIt redirects the user to a fake website, even when they type the genuine URL, to steal their personal details.",
      "form": "short"
    },
    {
      "id": "cyber-threats.p-st-ransom",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A hospital's computers are attacked. Files are encrypted and a message demands payment to unlock them.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cyber-threats.p-st-ransom-1",
          "question": "What type of malware is this?",
          "options": [
            {
              "text": "A worm",
              "feedback": "A worm spreads across networks; this one encrypts files."
            },
            {
              "text": "Ransomware",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Adware",
              "feedback": "Adware shows adverts."
            },
            {
              "text": "Spyware",
              "feedback": "Spyware records activity."
            }
          ]
        },
        {
          "kind": "written",
          "id": "cyber-threats.p-st-ransom-2",
          "question": "Explain how the malware might have spread across the hospital's network if it was a worm.",
          "modelAnswer": "A worm replicates itself.\nIt spreads across the network to other computers on its own, without users opening a file.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "cyber-threats.p-st-ransom-3",
          "question": "Describe two ways the hospital could protect its data from future attacks.",
          "modelAnswer": "Install anti-malware software and keep it (and all software) updated automatically.\nUse a firewall to block unauthorised traffic (and train staff not to open suspicious emails / back up data).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "cyber-threats.p-social",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Someone phones a worker, pretending to be from the IT department, and asks for their password to 'fix a problem'. What is this?",
      "options": [
        {
          "text": "Pharming",
          "feedback": "Pharming redirects to a fake website."
        },
        {
          "text": "A brute-force attack",
          "feedback": "No passwords are being guessed."
        },
        {
          "text": "Social engineering",
          "correct": true,
          "feedback": "Yes. It manipulates a person rather than the technology."
        },
        {
          "text": "Data interception",
          "feedback": "Nothing is being intercepted; the worker is being tricked."
        }
      ]
    },
    {
      "id": "cyber-threats.p-def-trojan",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a Trojan horse.",
      "modelAnswer": "Malware disguised as legitimate (useful) software, which carries out a hidden malicious action when installed.",
      "form": "definition"
    },
    {
      "id": "cyber-threats.p-short-interception",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Describe what is meant by data interception, and one way to reduce its effect.",
      "modelAnswer": "Data is captured as it is transmitted, e.g. with a packet sniffer.\nEncrypting the data (e.g. with SSL / HTTPS) means intercepted data can't be understood.",
      "form": "short"
    },
    {
      "id": "cyber-threats.p-desc-ddos",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Describe the process of a distributed denial of service (DDoS) attack and its aim.",
      "modelAnswer": "The attacker infects many computers with malware, creating a network of bots (a botnet).\nThe bots send huge numbers of requests to a web server at the same time.\nThe server is overwhelmed and can't respond to all the requests, so it slows down or crashes.\nThe aim is to stop genuine users accessing the website or service.",
      "form": "descriptive"
    },
    {
      "id": "cyber-threats.p-g-threats",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show which threat is described.",
      "columns": [
        "Brute-force",
        "Pharming",
        "Social engineering",
        "Hacking"
      ],
      "rows": [
        {
          "label": "Trying every possible password combination",
          "answer": [
            0
          ]
        },
        {
          "label": "Redirecting users to a fake website even when they type the correct URL",
          "answer": [
            1
          ]
        },
        {
          "label": "Persuading an employee to reveal confidential information",
          "answer": [
            2
          ]
        },
        {
          "label": "Gaining unauthorised access to a system to change data",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Brute-force tries every combination; pharming redirects; social engineering manipulates people; hacking is unauthorised access.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
