import type { Topic } from "../../schema";

export const packets: Topic = {
  id: "packets",
  title: "Packets and packet switching",
  summary: "A video call to another country is chopped into thousands of small packets, which may each travel a different way. Packet structure and packet switching.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You send a 5 MiB photo to a friend in another country. The network doesn't send it as one big block."],
      question: {
        kind: "mcq",
        id: "packets.split",
        question: "What does it do instead?",
        options: [
          { text: "Breaks it into many small packets, which are sent separately and put back together at the end", correct: true, feedback: "Yes. Data is broken down into packets to be transmitted." },
          { text: "Sends it one bit at a time along a single private wire", feedback: "Networks are shared; data travels in packets that can take different routes." },
          { text: "Compresses it until it is a single packet", feedback: "Even compressed, it's split into many packets." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each **packet** has three parts. The **header** holds the destination address, the packet number and the originator's (sender's) address. The **payload** is the actual data being carried. The **trailer** marks the end of the packet and can include an error check.",
        "Small packets share the network fairly, and if one packet is damaged, only that packet needs to be sent again, not the whole file.",
      ],
    },
    {
      type: "name-it",
      term: "Packet structure",
      statement: "A packet contains a header (destination address, packet number, originator's address), a payload (the data) and a trailer (marks the end; may include an error check).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "packets.number",
        question: "Why does each packet need a packet number?",
        options: [
          { text: "So the receiving device can put the packets back in the right order", correct: true, feedback: "Yes. Packets may arrive out of order, so they are reordered by their numbers." },
          { text: "So the router knows how big the file is", feedback: "The number shows the packet's position in the data, for reordering." },
          { text: "So the packet travels faster", feedback: "The number doesn't change speed; it's used to reorder the packets." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Packet switching:** the data is broken into packets, and each packet may take a different route across the network. At each step a **router** reads the destination address and decides where to send the packet next, often the least busy route.",
        "Packets may arrive out of order. Once the last packet has arrived, the receiving device reorders them using the packet numbers and rebuilds the data.",
      ],
    },
    {
      type: "visual",
      visual: "packet-switching",
      caption: "Send the message. Watch packets take different routes and arrive out of order, then get reordered.",
    },
    {
      type: "trap",
      messages: ["A student says packet switching is bad because packets arrive in the wrong order."],
      question: {
        kind: "mcq",
        id: "packets.order",
        question: "Why isn't that a problem?",
        options: [
          { text: "The packet numbers let the receiver reorder them once the last packet arrives", correct: true, feedback: "Yes. The order of arrival doesn't matter." },
          { text: "Routers make sure packets always arrive in order", feedback: "Routers choose routes for each packet separately; they can arrive out of order." },
          { text: "The data is still readable in any order", feedback: "Out-of-order data would be scrambled; it must be reordered first." },
          { text: "Only one packet is ever sent", feedback: "Data is always broken into many packets." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "packets.teach",
      prompt: "Teach it: describe how a file is sent across the internet using packet switching.",
      modelAnswer:
        "The file is broken down into packets. Each packet has a header containing the destination address, the packet number and the originator's address, a payload of data, and a trailer. Each packet is sent separately and may take a different route; routers read the destination address and send each packet on towards its destination. The packets may arrive out of order, so when the last packet has arrived they are put back in order using the packet numbers.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "packets.exam-header",
          question: "Which is NOT stored in a packet header?",
          options: [
            { text: "The data being sent", correct: true, feedback: "Yes. The data is in the payload." },
            { text: "The destination address", feedback: "That is in the header." },
            { text: "The packet number", feedback: "That is in the header." },
            { text: "The originator's address", feedback: "That is in the header." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "packets.exam-structure",
          question: "Describe the structure of a packet. [3]",
          modelAnswer: "A header, containing the destination address, the packet number and the originator's address.\nA payload, containing the actual data.\nA trailer, marking the end of the packet (it may contain an error check).",
        },
        {
          format: "structured",
          kind: "written",
          id: "packets.exam-switching",
          question: "Describe the process of packet switching. [4]",
          modelAnswer: "The data is broken down into packets.\nEach packet can take a different route to the destination.\nRouters control the route each packet takes, using the destination address.\nPackets may arrive out of order and are reordered (using the packet numbers) once the last packet arrives.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Packet", meaning: "A small unit of data sent over a network, with a header, a payload and a trailer." },
        { term: "Packet switching", meaning: "Sending data as packets that may each take a different route, then reordering them at the destination." },
      ],
      points: [
        "Header: destination address, packet number, originator's address.",
        "Payload: the data. Trailer: marks the end; may include an error check.",
        "Each packet may take a different route; a router controls the route.",
        "Packets may arrive out of order; once the last arrives, they are reordered using packet numbers.",
      ],
      mistakes: [
        "Don't put the data in the header: it's the payload.",
        "Don't say all packets take the same route.",
      ],
      examTips: [
        "\"Describe packet switching\" marks: broken into packets, different routes, routers, out of order, reordered.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "packets.p-payload",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which part of a packet contains the actual data being sent?",
      "options": [
        {
          "text": "The trailer",
          "feedback": "The trailer marks the end of the packet."
        },
        {
          "text": "The router",
          "feedback": "A router is a device, not part of a packet."
        },
        {
          "text": "The header",
          "feedback": "The header holds addresses and the packet number."
        },
        {
          "text": "The payload",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "packets.p-def-packet",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a data packet.",
      "modelAnswer": "A small unit of data that a larger piece of data is broken into, to be transmitted over a network.",
      "form": "definition"
    },
    {
      "id": "packets.p-desc-structure",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the structure of a data packet.",
      "modelAnswer": "A header, which contains the destination address, the packet number and the originator's address.\nA payload, which contains the data being sent.\nA trailer, which marks the end of the packet (and may include an error check).",
      "form": "descriptive"
    },
    {
      "id": "packets.p-g-header",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show which part of a packet contains each item.",
      "columns": [
        "Header",
        "Payload",
        "Trailer"
      ],
      "rows": [
        {
          "label": "Destination address",
          "answer": [
            0
          ]
        },
        {
          "label": "The data being sent",
          "answer": [
            1
          ]
        },
        {
          "label": "Packet number",
          "answer": [
            0
          ]
        },
        {
          "label": "Marks the end of the packet",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The header holds the destination address, the packet number and the originator's address; the payload is the data; the trailer marks the end.",
      "form": "table"
    },
    {
      "id": "packets.p-st-photo",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Sara sends a photo to her cousin over the internet. The photo is broken down into packets.",
      "parts": [
        {
          "kind": "written",
          "id": "packets.p-st-photo-1",
          "question": "State two items stored in a packet header.",
          "modelAnswer": "The destination address.\nThe packet number (or the originator's address).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "packets.p-st-photo-2",
          "question": "What controls the route each packet takes across the internet?",
          "options": [
            {
              "text": "The trailer",
              "feedback": "The trailer marks the end of the packet."
            },
            {
              "text": "A router",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Sara's keyboard",
              "feedback": "Input devices don't route packets."
            },
            {
              "text": "The payload",
              "feedback": "The payload is the data."
            }
          ]
        },
        {
          "kind": "written",
          "id": "packets.p-st-photo-3",
          "question": "The packets arrive out of order. Explain how the photo is rebuilt correctly.",
          "modelAnswer": "Each packet has a packet number in its header.\nOnce the last packet has arrived, the packets are put back into order using the packet numbers.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "packets.p-desc-switching",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how packet switching is used to send an email across the internet.",
      "modelAnswer": "The email is broken down into packets.\nEach packet may take a different route; routers use the destination address to send each packet on.\nThe packets may arrive out of order.\nWhen the last packet arrives, they are reordered using the packet numbers to rebuild the email.",
      "form": "descriptive"
    },
    {
      "id": "packets.p-short-why-packets",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Give two benefits of breaking data into packets for transmission.",
      "modelAnswer": "If a packet is lost or damaged, only that packet needs to be resent, not all the data.\nPackets can take different routes, so busy or broken routes can be avoided (and the network is shared fairly).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
