import type { Topic } from "../../schema";

export const internetWeb: Topic = {
  id: "internet-web",
  title: "The internet, the web, URLs and browsers",
  summary: "Type a web address and a page appears in under a second. The internet versus the world wide web, URLs, HTTP and HTTPS, browsers, and how a page is found and displayed.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A friend says: \"the internet and the web are the same thing.\""],
      question: {
        kind: "mcq",
        id: "internet-web.same",
        question: "Are they?",
        options: [
          { text: "No: the internet is the network infrastructure; the web is the websites and pages accessed using it", correct: true, feedback: "Yes. Email and online games also use the internet, but they aren't the web." },
          { text: "Yes, they are two names for one thing", feedback: "The internet is the infrastructure; the world wide web is one service that runs on it." },
          { text: "No: the web is bigger than the internet", feedback: "The web runs on the internet, so it can't be bigger." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **internet** is the infrastructure: a global network of interconnected networks (cables, routers, servers). The **world wide web** is the collection of websites and web pages accessed using the internet.",
        "A **URL** (uniform resource locator) is a text-based address for a web page. It can contain the **protocol** (https://), the **domain name** (www.example.com) and the **web page or file name** (/news/today.html).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "internet-web.url",
        question: "In https://www.bbc.co.uk/sport/football.html, what is www.bbc.co.uk?",
        options: [
          { text: "The domain name", correct: true, feedback: "Yes. https is the protocol, and /sport/football.html is the file name and its location." },
          { text: "The protocol", feedback: "The protocol is https." },
          { text: "The file name", feedback: "The file name is football.html." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**HTTP** (hypertext transfer protocol) is the set of rules for transferring web pages between a web server and a browser. **HTTPS** is HTTP secure: the data is encrypted (using SSL/TLS), so if it is intercepted it can't be understood. Use HTTPS for logins and payments.",
        "A **web browser** is software whose main purpose is to **render HTML** and display web pages. Its other functions: storing bookmarks and favourites, recording user history, allowing multiple tabs, storing cookies, providing navigation tools (back, forward, refresh) and providing an address bar.",
      ],
    },
    {
      type: "name-it",
      term: "Locating and displaying a web page",
      statement: "The user enters a URL in the browser. The browser sends the domain name to a DNS (domain name server), which finds the matching IP address and returns it. The browser sends a request to the web server at that IP address. The web server sends the web page (HTML) back. The browser renders the HTML and displays the page.",
    },
    {
      type: "visual",
      visual: "dns-lookup",
      caption: "Step through what happens when a URL is entered. If the first DNS server doesn't know the address, it asks another.",
    },
    {
      type: "trap",
      messages: ["A student says: \"the DNS server sends the web page to the browser.\""],
      question: {
        kind: "mcq",
        id: "internet-web.dns",
        question: "What is wrong?",
        options: [
          { text: "The DNS only returns the IP address; the web server sends the page", correct: true, feedback: "Yes. DNS is like a phone book: it gives the number (IP address), not the conversation." },
          { text: "Nothing: DNS stores all web pages", feedback: "DNS stores domain names and IP addresses, not pages." },
          { text: "The browser makes the page itself", feedback: "The browser renders the HTML sent by the web server." },
          { text: "The router sends the page", feedback: "Routers pass packets along; the web server sends the page." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "internet-web.teach",
      prompt: "Teach it: describe how a web page is located, retrieved and displayed when a user types a URL into a browser.",
      modelAnswer:
        "The user types the URL into the browser's address bar. The browser sends the domain name to a domain name server (DNS), which looks up the matching IP address; if it doesn't have it, it asks another DNS. The IP address is returned to the browser. The browser sends a request to the web server at that IP address (using HTTP or HTTPS). The web server sends the web page's HTML files back to the browser, which renders the HTML and displays the page.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "internet-web.exam-https",
          question: "What does HTTPS add to HTTP?",
          options: [
            { text: "Encryption of the data transferred", correct: true, feedback: "Yes. The S stands for secure." },
            { text: "Faster loading", feedback: "The main difference is security (encryption)." },
            { text: "Compression of images", feedback: "Compression isn't what HTTPS adds." },
            { text: "A domain name", feedback: "Both use domain names." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "internet-web.exam-browser",
          question: "Give three functions of a web browser. [3]",
          modelAnswer: "It renders HTML to display web pages.\nIt stores bookmarks and favourites (and records history).\nIt allows multiple tabs (or stores cookies, provides navigation tools, an address bar).",
        },
        {
          format: "structured",
          kind: "written",
          id: "internet-web.exam-difference",
          question: "Explain the difference between the internet and the world wide web. [2]",
          modelAnswer: "The internet is the infrastructure: a global network of interconnected computer networks.\nThe world wide web is the collection of websites and web pages that are accessed using the internet.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Internet", meaning: "The infrastructure: a global network of interconnected networks." },
        { term: "World wide web", meaning: "The collection of websites and web pages accessed using the internet." },
        { term: "URL", meaning: "A text-based address for a web page: protocol, domain name and page/file name." },
        { term: "HTTP / HTTPS", meaning: "Protocols for transferring web pages; HTTPS encrypts the data." },
      ],
      points: [
        "Browser's main purpose: render HTML and display web pages.",
        "Browser functions: bookmarks/favourites, history, multiple tabs, cookies, navigation tools, address bar.",
        "Retrieving a page: URL → DNS → IP address → request to web server → HTML returned → rendered.",
      ],
      mistakes: [
        "Don't say the DNS sends the web page.",
        "Don't use \"internet\" and \"web\" as if they mean the same.",
      ],
      examTips: [
        "In the page-retrieval sequence, name every role: browser, DNS, IP address, web server, HTML.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "internet-web.p-browser-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the main purpose of a web browser?",
      "options": [
        {
          "text": "To find IP addresses",
          "feedback": "That's the DNS."
        },
        {
          "text": "To render HTML and display web pages",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To block malware",
          "feedback": "That's anti-malware software."
        },
        {
          "text": "To store all the websites in the world",
          "feedback": "Websites are stored on web servers."
        }
      ]
    },
    {
      "id": "internet-web.p-short-url",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what is meant by a URL, and name two parts it can contain.",
      "modelAnswer": "A URL is a text-based address for a web page.\nIt can contain the protocol and the domain name (and the web page / file name).",
      "form": "short"
    },
    {
      "id": "internet-web.p-desc-browser",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe three functions of a web browser, other than displaying web pages.",
      "modelAnswer": "It stores bookmarks and favourites so the user can return to pages quickly.\nIt records the user's history of visited pages.\nIt allows multiple tabs to be open at once (or stores cookies, provides navigation tools, an address bar).",
      "form": "descriptive"
    },
    {
      "id": "internet-web.p-st-url",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A student visits the web page https://www.museum.org/visit/tickets.html",
      "parts": [
        {
          "kind": "grid",
          "id": "internet-web.p-st-url-1",
          "question": "Tick (✓) one box in each row to show which part of the URL each is.",
          "columns": [
            "Protocol",
            "Domain name",
            "File name"
          ],
          "rows": [
            {
              "label": "https",
              "answer": [
                0
              ]
            },
            {
              "label": "www.museum.org",
              "answer": [
                1
              ]
            },
            {
              "label": "tickets.html",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "https is the protocol, www.museum.org the domain name, and tickets.html the web page / file name.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "internet-web.p-st-url-2",
          "question": "State what the S in HTTPS means and why it is important on the ticket page.",
          "modelAnswer": "S means secure: the data is encrypted.\nPayment details for tickets can't be understood if they are intercepted.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "internet-web.p-st-url-3",
          "question": "Which is the infrastructure that carries the web page to the student?",
          "options": [
            {
              "text": "The internet",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A cookie",
              "feedback": "Cookies are small text files."
            },
            {
              "text": "The world wide web",
              "feedback": "The web is the pages, not the infrastructure."
            },
            {
              "text": "The browser",
              "feedback": "The browser displays pages."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "internet-web.p-dns",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What does a domain name server (DNS) do when a URL is entered?",
      "options": [
        {
          "text": "Encrypts the data",
          "feedback": "That's SSL/HTTPS."
        },
        {
          "text": "Stores cookies",
          "feedback": "Cookies are stored on the user's device."
        },
        {
          "text": "Sends the web page to the browser",
          "feedback": "The web server sends the page."
        },
        {
          "text": "Finds the IP address that matches the domain name",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "internet-web.p-desc-retrieve",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how a web page is located and retrieved when a user enters a URL into a browser.",
      "modelAnswer": "The browser sends the domain name from the URL to a domain name server (DNS).\nThe DNS finds the matching IP address (asking another DNS if needed) and returns it to the browser.\nThe browser sends a request to the web server at that IP address.\nThe web server sends the HTML of the page back, and the browser renders it to display the page.",
      "form": "descriptive"
    },
    {
      "id": "internet-web.p-st-web",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A café offers free Wi-Fi. A customer uses a browser to visit an online banking website.",
      "parts": [
        {
          "kind": "written",
          "id": "internet-web.p-st-web-1",
          "question": "Explain the difference between the internet and the world wide web.",
          "modelAnswer": "The internet is the infrastructure (the global network of networks).\nThe world wide web is the collection of websites and web pages accessed using the internet.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "internet-web.p-st-web-2",
          "question": "Explain why the banking website uses HTTPS rather than HTTP.",
          "modelAnswer": "HTTPS encrypts the data sent between the browser and the server.\nOn public Wi-Fi the data could be intercepted, but it couldn't be understood.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "internet-web.p-st-web-3",
          "question": "State the role of the web server when the banking page is requested.",
          "modelAnswer": "It stores the web page and sends its HTML files to the browser.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
