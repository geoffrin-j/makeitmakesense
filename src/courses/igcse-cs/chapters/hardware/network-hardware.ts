import type { Topic } from "../../schema";

export const networkHardware: Topic = {
  id: "network-hardware",
  title: "Network hardware: NIC, MAC and IP addresses, routers",
  summary: "Your laptop has two different addresses on your home Wi-Fi. Network interface cards, MAC addresses, IPv4 and IPv6 addresses, and what a router does.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In your phone's Wi-Fi settings you find two addresses: \"MAC address 3C:5A:B4:01:9F:E2\" and \"IP address 192.168.1.23\"."],
      question: {
        kind: "mcq",
        id: "network-hardware.two",
        question: "Why does it need both?",
        options: [
          { text: "The MAC address identifies the device's network hardware; the IP address is its address on the network it has joined", correct: true, feedback: "Yes. The MAC address is fixed when it's made; the IP address is given by the network." },
          { text: "They are the same thing in two formats", feedback: "They are different: one is set at manufacture, the other by the network." },
          { text: "One is for Wi-Fi and one for mobile data", feedback: "Both are used on the Wi-Fi network." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To access a network, a computer needs a **network interface card (NIC)**: the hardware (often built into the motherboard) that connects it to a wired or wireless network.",
        "Each NIC is given a **MAC address** (media access control) at the point of manufacture. It uniquely identifies the device on a network. It is 48 bits, usually written as 12 hexadecimal digits in pairs, e.g. 3C:5A:B4:01:9F:E2. The first half is the **manufacturer code**; the second half is the **serial code** of that device.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "network-hardware.mac-half",
        question: "In the MAC address 3C:5A:B4:01:9F:E2, what does 3C:5A:B4 identify?",
        options: [
          { text: "The manufacturer", correct: true, feedback: "Yes. The first half is the manufacturer code; 01:9F:E2 is the device's serial code." },
          { text: "The device's location", feedback: "MAC addresses don't show location." },
          { text: "The network it is on", feedback: "The MAC address belongs to the device, whatever network it joins." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **IP address** (internet protocol) is allocated by the network to identify a device on that network, so data can be sent to it. It can be **static** (always the same, useful for servers) or **dynamic** (allocated each time the device connects, and may change).",
        "**IPv4** addresses are 32 bits, written as four denary numbers 0–255 separated by dots (192.168.1.23); there are about 4.3 billion of them, not enough for every device. **IPv6** addresses are 128 bits, written as eight groups of four hex digits separated by colons (2001:0db8:85a3:0000:0000:8a2e:0370:7334), giving vastly more addresses.",
      ],
    },
    {
      type: "name-it",
      term: "Router",
      statement: "A router sends data (packets) to a specific destination on a network. It can assign IP addresses to devices on the network, and it can connect a local network to the internet.",
    },
    {
      type: "trap",
      messages: ["You take your laptop from home to school and join the school Wi-Fi."],
      question: {
        kind: "mcq",
        id: "network-hardware.change",
        question: "What changes?",
        options: [
          { text: "Its IP address (allocated by the school's network); the MAC address stays the same", correct: true, feedback: "Yes. The MAC address is fixed in the NIC; the IP address comes from the network." },
          { text: "Its MAC address, because it is on a new network", feedback: "The MAC address is set when the NIC is made and doesn't change between networks." },
          { text: "Both addresses change", feedback: "Only the IP address changes." },
          { text: "Neither changes", feedback: "The school's network gives it a new IP address." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "network-hardware.teach",
      prompt: "Teach it: explain the differences between a MAC address and an IP address.",
      modelAnswer:
        "A MAC address is given to a device's network interface card when it is manufactured; it uniquely identifies the hardware, is 48 bits written in hexadecimal, and is made of a manufacturer code and a serial code. It doesn't normally change. An IP address is allocated by the network the device joins, so it can change when the device moves network (dynamic) or be fixed (static); it identifies the device's location on the network so data can be sent to it. IPv4 addresses are 32 bits in denary; IPv6 are 128 bits in hex.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "network-hardware.exam-ipv6",
          question: "Which is a feature of IPv6 compared with IPv4?",
          options: [
            { text: "It uses 128 bits, so there are far more possible addresses", correct: true, feedback: "Yes. IPv4 uses 32 bits." },
            { text: "It is written as four denary numbers", feedback: "That's IPv4." },
            { text: "It is set when the device is manufactured", feedback: "That's the MAC address." },
            { text: "It uses 48 bits", feedback: "48 bits is a MAC address." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "network-hardware.exam-router",
          question: "Describe the role of a router in a network. [3]",
          modelAnswer: "A router sends data packets to a specific destination on a network.\nIt can assign IP addresses to devices on the network.\nIt can connect a local network to the internet.",
        },
        {
          format: "structured",
          kind: "written",
          id: "network-hardware.exam-mac",
          question: "Describe the structure of a MAC address. [2]",
          modelAnswer: "It is 48 bits (usually written as 12 hexadecimal digits).\nThe first part is the manufacturer code and the second part is the serial code of the device.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "NIC", meaning: "Network interface card: the hardware a computer needs to access a network." },
        { term: "MAC address", meaning: "A unique address given to a NIC at manufacture: manufacturer code + serial code, usually in hex." },
        { term: "IP address", meaning: "An address allocated by a network to identify a device on it; static or dynamic." },
      ],
      points: [
        "MAC: 48 bits, hex, fixed at manufacture.",
        "IPv4: 32 bits, four denary numbers 0–255. IPv6: 128 bits, eight groups of hex, far more addresses.",
        "Static IP: always the same. Dynamic IP: allocated each time, may change.",
        "Router: sends data to a specific destination, assigns IP addresses, connects a LAN to the internet.",
      ],
      mistakes: [
        "Don't say the MAC address is given by the network: that's the IP address.",
        "Don't write IPv4 in hexadecimal.",
      ],
      examTips: [
        "Compare MAC and IP by who allocates it, when it changes, its size and its format.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "network-hardware.p-nic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a computer need in order to access a network?",
      "options": [
        {
          "text": "An actuator",
          "feedback": "An actuator is an output device for movement."
        },
        {
          "text": "More ROM",
          "feedback": "ROM stores start-up instructions."
        },
        {
          "text": "A network interface card (NIC)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A 3D printer",
          "feedback": "That's an output device."
        }
      ]
    },
    {
      "id": "network-hardware.p-short-ipv4",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two differences between an IPv4 address and an IPv6 address.",
      "modelAnswer": "IPv4 is 32 bits, but IPv6 is 128 bits (so IPv6 has many more addresses).\nIPv4 is written as four denary numbers separated by dots, but IPv6 is written in hexadecimal groups separated by colons.",
      "form": "short"
    },
    {
      "id": "network-hardware.p-g-addresses",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show whether each statement describes a MAC address or an IP address.",
      "columns": [
        "MAC address",
        "IP address"
      ],
      "rows": [
        {
          "label": "Given to the device when it is manufactured",
          "answer": [
            0
          ]
        },
        {
          "label": "Allocated by the network",
          "answer": [
            1
          ]
        },
        {
          "label": "Can be static or dynamic",
          "answer": [
            1
          ]
        },
        {
          "label": "Contains a manufacturer code",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "The MAC address is fixed at manufacture (manufacturer code + serial code). The IP address is allocated by the network and can be static or dynamic.",
      "form": "table"
    },
    {
      "id": "network-hardware.p-def-ip",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an IP address.",
      "modelAnswer": "An address allocated by a network to a device, used to identify it on that network (so data can be sent to it).",
      "form": "definition"
    },
    {
      "id": "network-hardware.p-short-dynamic",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between a static and a dynamic IP address.",
      "modelAnswer": "A static IP address is fixed: it is the same every time the device connects.\nA dynamic IP address is allocated by the network each time the device connects, so it can change.",
      "form": "short"
    },
    {
      "id": "network-hardware.p-st-router",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A family's home network has a router connecting a laptop, two phones and a smart TV to the internet.",
      "parts": [
        {
          "kind": "written",
          "id": "network-hardware.p-st-router-1",
          "question": "Describe two roles of the router.",
          "modelAnswer": "It connects the home network to the internet.\nIt assigns IP addresses to the devices (and sends data packets to the correct device).",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "network-hardware.p-st-router-2",
          "question": "How many bits are in an IPv4 address?",
          "fields": [
            {
              "answers": [
                "32"
              ],
              "format": "denary",
              "label": "Bits"
            }
          ],
          "explanation": "IPv4 addresses are 32 bits (four 8-bit numbers).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "network-hardware.p-st-router-3",
          "question": "The smart TV's MAC address is 00:1A:2B:3C:4D:5E. State what the first half of the MAC address identifies.",
          "modelAnswer": "The manufacturer of the device (the manufacturer code).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "network-hardware.p-st-router-4",
          "question": "The laptop is taken to a café's Wi-Fi. Which address changes?",
          "options": [
            {
              "text": "The IP address",
              "correct": true,
              "feedback": "Yes. The café's network allocates a new one."
            },
            {
              "text": "Both",
              "feedback": "Only the IP address changes."
            },
            {
              "text": "Neither",
              "feedback": "The IP address changes."
            },
            {
              "text": "The MAC address",
              "feedback": "It's fixed at manufacture."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "network-hardware.p-def-mac",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a MAC address.",
      "modelAnswer": "A unique address given to a device's network interface card at manufacture, made of a manufacturer code and a serial code.",
      "form": "definition"
    },
    {
      "id": "network-hardware.p-desc-ipv6",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why IPv6 was introduced, and describe how its addresses differ from IPv4.",
      "modelAnswer": "IPv4 uses 32 bits, giving only about 4.3 billion addresses, which is not enough for all the devices now connected.\nIPv6 uses 128 bits, giving a vastly larger number of addresses.\nIPv6 addresses are written as eight groups of hexadecimal digits separated by colons, while IPv4 uses four denary numbers separated by dots.",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
