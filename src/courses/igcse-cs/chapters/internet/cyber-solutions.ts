import type { Topic } from "../../schema";

export const cyberSolutions: Topic = {
  id: "cyber-solutions",
  title: "Keeping data safe",
  summary: "Two-step verification, firewalls, anti-malware, HTTPS and checking links. How each solution protects data from security threats.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A hacker has stolen your password. But when they try to log in, your phone shows a 6-digit code, and they can't get in."],
      question: {
        kind: "mcq",
        id: "cyber-solutions.2sv",
        question: "Which protection stopped them?",
        options: [
          { text: "Two-step verification", correct: true, feedback: "Yes. A second step (the code sent to your phone) is needed as well as the password." },
          { text: "A firewall", feedback: "A firewall filters network traffic; it doesn't ask for a code." },
          { text: "Anti-virus software", feedback: "Anti-virus finds malware; it doesn't control logins." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Authentication** checks that a user is who they say they are. **Username and password** (use strong passwords: long, mixed characters, not shared). **Biometrics** (fingerprint, face, iris, voice): unique to the person and hard to copy. **Two-step verification**: a second step, such as a code sent to a phone, so a stolen password alone isn't enough.",
        "**Access levels** give users access only to the data they need (read only, or read and write), so a student can't change exam marks, for example.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cyber-solutions.brute",
        question: "Which helps most against a brute-force attack on an account?",
        options: [
          { text: "A long, complex password, plus locking the account after several wrong attempts", correct: true, feedback: "Yes. It makes guessing every combination take far too long." },
          { text: "Clearing browser cookies", feedback: "Cookies don't affect password guessing." },
          { text: "A larger monitor", feedback: "Hardware like that doesn't help security." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Anti-malware** (including anti-virus and anti-spyware) scans files and compares them against a database of known malware, and watches for suspicious behaviour; it quarantines or deletes threats. **Automating software updates** installs security patches as soon as they are released, closing weaknesses that hackers exploit.",
        "A **firewall** monitors traffic coming into and out of a network or computer, and blocks traffic that doesn't meet its set rules (e.g. from blocked IP addresses). A **proxy server** sits between users and the internet: it hides the user's IP address, can filter web traffic and block websites, and can help absorb a DDoS attack.",
      ],
    },
    {
      type: "name-it",
      term: "SSL (secure socket layer)",
      statement: "SSL is a security protocol that encrypts data sent between a browser and a web server. The server has a digital certificate to prove it is genuine; HTTPS and a padlock in the address bar show it is in use.",
    },
    {
      type: "chat",
      messages: [
        "Some solutions depend on the user. **Checking the spelling and tone** of communications: phishing emails often have spelling mistakes and urgent or threatening tone. **Checking the URL attached to a link** (hover over it) to see whether it goes to the genuine site. **Privacy settings** control who can see your personal information on social media and websites.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"I have anti-virus software, so I'm safe from phishing.\""],
      question: {
        kind: "mcq",
        id: "cyber-solutions.antivirus",
        question: "Why is that wrong?",
        options: [
          { text: "Phishing tricks the user rather than installing software; checking links, spelling and tone is the defence", correct: true, feedback: "Yes. Different threats need different solutions." },
          { text: "Anti-virus software stops all threats", feedback: "It targets malware; phishing relies on fooling a person." },
          { text: "Phishing only affects phones", feedback: "Phishing emails target anyone, on any device." },
          { text: "Anti-virus software makes phishing worse", feedback: "It doesn't make it worse; it just doesn't address it." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "cyber-solutions.teach",
      prompt: "Teach it: explain how a firewall and two-step verification each help to keep data safe.",
      modelAnswer:
        "A firewall monitors the traffic entering and leaving a computer or network and compares it with a set of rules; traffic that doesn't meet the rules, such as from a blocked IP address or an unauthorised program, is blocked, which helps prevent hacking and malware getting in. Two-step verification asks for a second form of authentication, such as a code sent to the user's phone, as well as the password, so even if a hacker has stolen the password, they can't log in without the user's phone.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "cyber-solutions.exam-firewall",
          question: "What does a firewall do?",
          options: [
            { text: "Monitors network traffic and blocks traffic that doesn't meet set rules", correct: true, feedback: "Yes." },
            { text: "Encrypts data on a hard disk", feedback: "That's encryption." },
            { text: "Backs up files to the cloud", feedback: "That's backup." },
            { text: "Speeds up the internet connection", feedback: "Firewalls are about security, not speed." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "cyber-solutions.exam-biometric",
          question: "Explain why biometrics can be more secure than a password. [2]",
          modelAnswer: "Biometric data (e.g. a fingerprint) is unique to the person.\nIt can't be forgotten, guessed or easily shared or copied like a password.",
        },
        {
          format: "structured",
          kind: "written",
          id: "cyber-solutions.exam-ssl",
          question: "Describe how SSL helps to keep data safe when shopping online. [2]",
          modelAnswer: "SSL encrypts the data sent between the browser and the web server, so intercepted data can't be understood.\nThe web server's digital certificate shows the website is genuine (shown by HTTPS / a padlock).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Firewall", meaning: "Monitors traffic into and out of a network and blocks traffic that doesn't meet set rules." },
        { term: "Proxy server", meaning: "Sits between users and the internet; hides IP addresses and filters traffic." },
        { term: "Two-step verification", meaning: "A second authentication step (e.g. a code sent to a phone) as well as the password." },
      ],
      points: [
        "Solutions: access levels, anti-malware (anti-virus, anti-spyware), authentication (username/password, biometrics, two-step verification), automating software updates, checking spelling and tone, checking the URL of links, firewalls, privacy settings, proxy servers, SSL.",
        "SSL: encrypts browser–server data; digital certificate; HTTPS padlock.",
        "Match solution to threat: phishing → check links, spelling and tone; malware → anti-malware, updates; hacking → firewall, strong authentication; brute force → strong passwords, lock-outs.",
      ],
      mistakes: [
        "Don't say a firewall removes viruses: anti-malware does.",
        "Don't say encryption stops interception.",
      ],
      examTips: [
        "\"Explain how\" means describe how the solution works AND how that protects the data.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cyber-solutions.p-short-auth",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two methods of authentication.",
      "modelAnswer": "A username and password.\nBiometrics, such as a fingerprint (or two-step verification).",
      "form": "short"
    },
    {
      "id": "cyber-solutions.p-st-passwords",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A school sets up accounts for students on its network.",
      "parts": [
        {
          "kind": "written",
          "id": "cyber-solutions.p-st-passwords-1",
          "question": "Give two features of a strong password.",
          "modelAnswer": "It is long (e.g. at least 8 characters).\nIt mixes upper and lower case letters, numbers and symbols (and isn't a real word or personal detail).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "cyber-solutions.p-st-passwords-2",
          "question": "The school gives students and teachers different access levels. Explain why.",
          "modelAnswer": "Each user can only access the data they need.\nStudents can't view or change confidential data such as exam marks.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "cyber-solutions.p-st-passwords-3",
          "question": "Which protection asks for a code sent to a phone as well as a password?",
          "options": [
            {
              "text": "A firewall",
              "feedback": "A firewall filters traffic."
            },
            {
              "text": "Two-step verification",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A proxy server",
              "feedback": "A proxy hides IP addresses and filters traffic."
            },
            {
              "text": "Privacy settings",
              "feedback": "Those control who can see your information."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "cyber-solutions.p-def-firewall",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a firewall.",
      "modelAnswer": "Software or hardware that monitors traffic into and out of a network and blocks traffic that doesn't meet a set of rules.",
      "form": "definition"
    },
    {
      "id": "cyber-solutions.p-desc-antimalware",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how anti-malware software helps keep data safe.",
      "modelAnswer": "It scans files and programs, comparing them with a database of known malware.\nIt can detect suspicious behaviour of programs.\nIt quarantines or deletes any malware found, so it can't damage or steal data.",
      "form": "descriptive"
    },
    {
      "id": "cyber-solutions.p-g-solutions",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Tick (✓) one box in each row to show the best solution for each threat.",
      "columns": [
        "Anti-malware",
        "Firewall",
        "Checking the URL of links"
      ],
      "rows": [
        {
          "label": "A phishing email",
          "answer": [
            2
          ]
        },
        {
          "label": "A Trojan horse downloaded by mistake",
          "answer": [
            0
          ]
        },
        {
          "label": "A hacker trying to access the network from outside",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Phishing: check where links really go. Trojans (malware): anti-malware. Outside hacking attempts: a firewall.",
      "form": "table"
    },
    {
      "id": "cyber-solutions.p-proxy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How can a proxy server help to keep a network safe?",
      "options": [
        {
          "text": "It hides users' IP addresses and filters traffic between the network and the internet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It checks the spelling of emails",
          "feedback": "Users check spelling and tone."
        },
        {
          "text": "It stores the blockchain",
          "feedback": "Unrelated."
        },
        {
          "text": "It encrypts every file on the hard disk",
          "feedback": "That isn't a proxy's job."
        }
      ]
    },
    {
      "id": "cyber-solutions.p-def-ssl",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by SSL.",
      "modelAnswer": "Secure socket layer: a security protocol that encrypts the data sent between a browser and a web server.",
      "form": "definition"
    },
    {
      "id": "cyber-solutions.p-desc-phishing",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain how a user can protect themselves against phishing.",
      "modelAnswer": "Check the spelling and tone of emails: phishing emails often contain mistakes or urgent threats.\nCheck the URL attached to a link (e.g. by hovering) before clicking, to see if it goes to the genuine site.\nNever give personal details in reply to an unexpected email; contact the organisation directly.\nUse anti-phishing / spam filters and two-step verification, so a stolen password alone isn't enough.",
      "form": "descriptive"
    },
    {
      "id": "cyber-solutions.p-g-tf",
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
          "label": "A firewall can block traffic from specific IP addresses",
          "answer": [
            0
          ]
        },
        {
          "label": "Biometric data can be easily forgotten",
          "answer": [
            1
          ]
        },
        {
          "label": "Automatic updates can fix security weaknesses",
          "answer": [
            0
          ]
        },
        {
          "label": "A padlock in the address bar shows SSL is being used",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Firewalls can block IP addresses; biometrics can't be forgotten; updates patch weaknesses; the padlock shows SSL/HTTPS.",
      "form": "table"
    },
    {
      "id": "cyber-solutions.p-st-bank",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "An online bank wants to protect its customers' accounts and data.",
      "parts": [
        {
          "kind": "written",
          "id": "cyber-solutions.p-st-bank-1",
          "question": "Explain how two-step verification protects a customer's account.",
          "modelAnswer": "As well as a password, the customer must enter a code sent to their phone (or another device).\nSo a hacker who has stolen the password still can't log in.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "cyber-solutions.p-st-bank-2",
          "question": "Explain how SSL protects the customer's data.",
          "modelAnswer": "It encrypts the data sent between the customer's browser and the bank's server.\nIf the data is intercepted it can't be understood, and the certificate shows the website is genuine.",
          "marks": 2
        },
        {
          "kind": "grid",
          "id": "cyber-solutions.p-st-bank-3",
          "question": "Tick (✓) one box in each row to show whether each is a threat or a solution.",
          "columns": [
            "Threat",
            "Solution"
          ],
          "rows": [
            {
              "label": "Pharming",
              "answer": [
                0
              ]
            },
            {
              "label": "Firewall",
              "answer": [
                1
              ]
            },
            {
              "label": "Spyware",
              "answer": [
                0
              ]
            },
            {
              "label": "Privacy settings",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Pharming and spyware are threats; firewalls and privacy settings are solutions.",
          "marks": 4
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
