"""IGCSE Computer Science Topic 3 Hardware: practice bank. Run: python3 scripts/practice/igcse-cs/t3.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, build

CF, CP, IO, SN, SD, VC, NH = "cpu-fde", "cpu-performance", "input-output", "sensors", "storage-devices", "virtual-cloud", "network-hardware"
TF = ["True", "False"]
IN_OUT = ["Input", "Output"]

QS = [
# ============================== EASY ==============================
MC(CF, "alu", "easy", r"Which part of the CPU carries out calculations?", [
  ("The arithmetic logic unit (ALU)", True, "Yes."), ("The control unit (CU)", False, "The CU decodes instructions and sends control signals."),
  ("The program counter (PC)", False, "The PC holds the address of the next instruction."), ("The address bus", False, "A bus carries signals; it doesn't calculate.")]),
MC(SD, "volatile", "easy", r"Which type of storage loses its contents when the power is switched off?", [
  ("RAM", True, "Yes. RAM is volatile."), ("ROM", False, "ROM is non-volatile."), ("SSD", False, "An SSD is non-volatile."), ("HDD", False, "A hard disk is non-volatile.")]),
MC(SN, "street", "easy", r"Street lights switch on automatically when it gets dark. Which sensor is used?", [
  ("Light", True, "Yes."), ("Temperature", False, "Temperature doesn't show whether it is dark."), ("Proximity", False, "Proximity detects how close objects are."), ("Acoustic", False, "Acoustic detects sound.")]),
MC(NH, "nic", "easy", r"What does a computer need in order to access a network?", [
  ("A network interface card (NIC)", True, "Yes."), ("A 3D printer", False, "That's an output device."), ("More ROM", False, "ROM stores start-up instructions."), ("An actuator", False, "An actuator is an output device for movement.")]),
W(CF, "def-cpu", "definition", 1, "easy", r"State the role of the central processing unit (CPU).", "The CPU processes the instructions and data that are input into the computer, so that the result can be output."),
W(IO, "def-input", "definition", 1, "easy", r"State what is meant by an input device.", "A device that allows data to be entered into a computer so that it can be processed."),
W(SN, "def-sensor", "definition", 1, "easy", r"State what is meant by a sensor.", "An input device that measures a physical property of its surroundings and sends the data to a computer."),
W(VC, "def-cloud", "definition", 1, "easy", r"State what is meant by cloud storage.", "Storing data on remote (physical) servers that are accessed over the internet."),
W(SD, "short-rom", "short", 2, "easy", r"State what ROM stores in a computer, and why it must be non-volatile.", "ROM stores the start-up (boot) instructions.\nThey must stay when the power is off, so the computer can start up next time."),
W(IO, "short-output", "short", 2, "easy", r"Give two examples of output devices.", "A speaker is an output device.\nA laser printer is an output device (or an LCD screen, LED screen, inkjet printer, 3D printer, projector, actuator)."),
W(CP, "short-embedded", "short", 2, "easy", r"Give two examples of devices that contain an embedded system.", "A washing machine.\nA car (or a vending machine, a security system, a lighting system, a microwave)."),
W(NH, "short-ipv4", "short", 2, "easy", r"Give two differences between an IPv4 address and an IPv6 address.", "IPv4 is 32 bits, but IPv6 is 128 bits (so IPv6 has many more addresses).\nIPv4 is written as four denary numbers separated by dots, but IPv6 is written in hexadecimal groups separated by colons."),
W(SD, "desc-optical", "descriptive", 3, "easy", r"Describe how data is read from an optical disc such as a DVD.",
  "The disc spins and a laser is shone onto its surface.\nThe surface has pits and lands, which reflect the laser light differently.\nThe reflected light is detected and converted into binary (1s and 0s)."),
W(IO, "desc-barcode", "descriptive", 3, "easy", r"Describe how a barcode scanner reads a barcode.",
  "A light (laser or LED) is shone onto the barcode.\nThe black bars reflect less light than the white spaces, and a sensor detects the reflected pattern.\nThe pattern is converted into a number (digital data) that the computer can look up."),
W(VC, "desc-virtual", "descriptive", 3, "easy", r"Describe what virtual memory is and when it is used.",
  "Virtual memory is an area of secondary storage used as if it were extra RAM.\nIt is used when RAM is full.\nPages of data that are not needed are moved from RAM to virtual memory, and back again when they are needed."),
W(CP, "desc-performance", "descriptive", 3, "easy", r"Describe three factors that affect the performance of a CPU.",
  "The number of cores: more cores can process more instructions at the same time.\nThe size of the cache: a larger cache stores more frequently used data close to the CPU.\nThe clock speed: a faster clock processes more instructions per second."),
GRID(IO, "g-io", "easy", r"Tick (✓) one box in each row to show whether each device is an input device or an output device.", IN_OUT, [
  ("Microphone", 0), ("Laser printer", 1), ("Optical mouse", 0), ("Actuator", 1)],
  "Microphones and mice send data into the computer (input). Printers and actuators present results or act on them (output)."),
GRID(SD, "g-ram-rom", "easy", r"Tick (✓) one box in each row to show whether each statement is about RAM or ROM.", ["RAM", "ROM"], [
  ("It is volatile", 0), ("It stores the start-up instructions", 1), ("It stores the programs currently in use", 0), ("Its contents can't be changed", 1)],
  "RAM is volatile and stores programs and data in use; ROM is read only and stores the start-up instructions."),
GRID(SN, "g-sensors", "easy", r"Tick (✓) one box in each row to show the most suitable sensor.", ["Temperature", "Moisture", "Light"], [
  ("Switching on a heater when a room is cold", 0), ("Watering plants when the soil is dry", 1), ("Opening blinds when it gets bright", 2)],
  "Heating needs temperature; dry soil needs moisture; brightness needs light."),
GRID(NH, "g-addresses", "easy", r"Tick (✓) one box in each row to show whether each statement describes a MAC address or an IP address.", ["MAC address", "IP address"], [
  ("Given to the device when it is manufactured", 0), ("Allocated by the network", 1), ("Can be static or dynamic", 1), ("Contains a manufacturer code", 0)],
  "The MAC address is fixed at manufacture (manufacturer code + serial code). The IP address is allocated by the network and can be static or dynamic."),
ST(CF, "st-registers", "easy", r"A computer has a CPU with a Von Neumann architecture.", [
  ("mcq", r"Which register holds the address of the next instruction to be fetched?", [
    ("Program counter (PC)", True, "Yes."), ("Accumulator (ACC)", False, "The ACC holds results."), ("Memory data register (MDR)", False, "The MDR holds data or instructions."), ("Current instruction register (CIR)", False, "The CIR holds the current instruction.")]),
  (r"State the purpose of the control unit.", 1, "It decodes instructions and sends control signals to manage the other components."),
  ("grid", r"Tick (✓) to show whether each bus carries signals in one direction or in both directions.", ["One direction", "Both directions"], [("Address bus", 0), ("Data bus", 1), ("Control bus", 1)],
   "The address bus only carries addresses from the CPU to memory; the data and control buses are two-way."),
]),
ST(SD, "st-laptop", "easy", r"Ravi buys a laptop with 16 GiB of RAM and a 512 GiB solid-state drive (SSD).", [
  (r"State what is stored in the RAM while Ravi is using the laptop.", 1, "The data and programs (and parts of the operating system) currently in use."),
  (r"Explain why the laptop also needs secondary storage.", 2, "RAM is volatile, so its contents are lost when the laptop is switched off.\nSecondary storage is non-volatile, so files and programs are kept permanently."),
  ("mcq", r"Which is an advantage of an SSD over a hard disk drive?", [
    ("It has no moving parts, so it is faster and more robust", True, "Yes."), ("It is cheaper per GiB", False, "HDDs are usually cheaper per GiB."),
    ("It uses magnetic platters", False, "That's an HDD."), ("It uses a laser", False, "That's optical storage.")]),
]),
ST(SN, "st-greenhouse", "easy", r"A greenhouse uses sensors and a microprocessor to keep conditions right for the plants.", [
  ("grid", r"Tick (✓) one box in each row to show the sensor used to measure each condition.", ["Humidity", "Light", "Temperature"], [("How warm the air is", 2), ("How much water vapour is in the air", 0), ("How bright it is", 1)],
   "Warmth: temperature. Water vapour in the air: humidity. Brightness: light."),
  (r"State the type of device that opens the windows when the microprocessor sends a signal.", 1, "An actuator."),
  (r"Give one reason why the sensor readings must be converted from analogue to digital.", 1, "The microprocessor can only process digital (binary) data."),
]),
ST(CP, "st-washing", "easy", r"A washing machine contains an embedded system that controls each wash programme.", [
  (r"State what is meant by an embedded system.", 1, "A computer system built into a larger device to perform a dedicated function."),
  (r"Give two advantages of using an embedded system in the washing machine.", 2, "It is small and cheap to produce.\nIt uses little power (and is reliable, because it does one job)."),
  ("mcq", r"Which of these is a general-purpose computer, not an embedded system?", [
    ("A laptop", True, "Yes. It can run many different programs."), ("A vending machine controller", False, "That does one dedicated job."),
    ("A car's engine management system", False, "That's embedded."), ("A home security system", False, "That's embedded.")]),
]),
# ============================== MEDIUM ==============================
MC(CF, "mdr", "average", r"During the fetch stage, which register receives the instruction from memory?", [
  ("Memory data register (MDR)", True, "Yes. It's then copied to the CIR."), ("Memory address register (MAR)", False, "The MAR holds the address."),
  ("Accumulator (ACC)", False, "The ACC holds ALU results."), ("Program counter (PC)", False, "The PC holds the next address.")]),
MC(CP, "cache", "average", r"What does cache store?", [
  ("Frequently used instructions and data, close to the CPU", True, "Yes."), ("All the files on the computer", False, "That's secondary storage."),
  ("The start-up instructions", False, "That's ROM."), ("Web pages only", False, "CPU cache holds any frequently used instructions and data.")]),
MC(IO, "capacitive", "average", r"How does a capacitive touch screen detect a touch?", [
  ("The finger changes the electrical charge on the screen at that point", True, "Yes."), ("Two layers are pressed together to complete a circuit", False, "That's resistive."),
  ("A grid of infra-red beams is broken", False, "That's infra-red."), ("A camera watches the finger", False, "Touch screens don't use cameras.")]),
MC(VC, "pages", "average", r"In virtual memory, what is transferred between RAM and secondary storage?", [
  ("Pages of data", True, "Yes."), ("Packets", False, "Packets are for network transmission."), ("Sectors of ROM", False, "ROM isn't involved."), ("Pixels", False, "Pixels are parts of images.")]),
W(CF, "def-microprocessor", "definition", 1, "average", r"State what is meant by a microprocessor.", "A type of integrated circuit on a single chip (that can carry out the functions of a CPU)."),
W(CP, "def-instruction-set", "definition", 1, "average", r"State what is meant by an instruction set.", "A list of all the commands (in machine code) that can be processed by a CPU."),
W(NH, "def-ip", "definition", 1, "average", r"State what is meant by an IP address.", "An address allocated by a network to a device, used to identify it on that network (so data can be sent to it)."),
W(SD, "def-secondary", "definition", 1, "average", r"State what is meant by secondary storage.", "Non-volatile storage that is not directly accessed by the CPU, used to store data more permanently."),
W(CF, "short-acc", "short", 2, "average", r"State the role of the memory address register (MAR) and the accumulator (ACC).", "The MAR holds the address of the memory location to be read from or written to.\nThe ACC stores the results of calculations carried out by the ALU."),
W(IO, "short-laser", "short", 2, "average", r"A school prints thousands of exam papers each term. Explain why a laser printer is more suitable than an inkjet printer.",
  "A laser printer prints much faster, so large numbers of pages are produced quickly.\nIt has a lower cost per page for high volumes (and its toner lasts longer than ink cartridges)."),
W(VC, "short-slow", "short", 2, "average", r"Explain why using a lot of virtual memory makes a computer run slowly.",
  "Virtual memory is on secondary storage, which is much slower to access than RAM.\nMoving pages between RAM and secondary storage takes time."),
W(NH, "short-dynamic", "short", 2, "average", r"Explain the difference between a static and a dynamic IP address.", "A static IP address is fixed: it is the same every time the device connects.\nA dynamic IP address is allocated by the network each time the device connects, so it can change."),
W(CF, "desc-fetch", "descriptive", 4, "average", r"Describe the fetch stage of the fetch–decode–execute cycle.",
  "The address in the program counter (PC) is copied to the memory address register (MAR).\nThe address is sent along the address bus to RAM, with a read signal on the control bus.\nThe instruction at that address is sent along the data bus to the memory data register (MDR), then copied to the current instruction register (CIR).\nThe PC is incremented to point to the next instruction."),
W(SD, "desc-ssd", "descriptive", 3, "average", r"Describe how a solid-state drive stores data.",
  "It uses flash memory (NAND or NOR technology).\nTransistors act as control gates and floating gates.\nElectrons are trapped in the floating gate to store the binary value, which stays without power."),
W(IO, "desc-resistive", "descriptive", 3, "average", r"Describe how a resistive touch screen works.",
  "It has two flexible layers with a small gap between them.\nWhen the screen is pressed, the layers touch and complete a circuit at that point.\nThe position of the touch is calculated from where the circuit is completed."),
W(VC, "desc-cloud", "descriptive", 4, "average", r"A photographer is deciding whether to store her photos on the cloud or on an external hard drive. Explain two advantages and two disadvantages of using the cloud.",
  "Advantage: she can access the photos from any device, anywhere with internet.\nAdvantage: the provider backs up the data, so it won't be lost if her own device breaks.\nDisadvantage: she needs an internet connection, and uploading large photo files may be slow.\nDisadvantage: the security of her photos depends on the provider (and there may be an ongoing cost)."),
GRID(SD, "g-types", "average", r"Tick (✓) one box in each row to show the type of storage.", ["Magnetic", "Optical", "Solid-state"], [
  ("Blu-ray disc", 1), ("Hard disk drive", 0), ("USB flash drive", 2), ("SD card", 2)],
  "Blu-ray is optical (laser); a hard disk is magnetic; USB drives and SD cards are solid-state (flash)."),
GRID(CF, "g-registers", "average", r"Tick (✓) one box in each row to show which register is described.", ["PC", "MAR", "MDR", "CIR"], [
  ("Holds the instruction being decoded and executed", 3), ("Holds the address of the next instruction", 0), ("Holds the data fetched from memory", 2), ("Holds the address of the location to be accessed", 1)],
  "CIR: current instruction. PC: next instruction's address. MDR: data or instruction fetched. MAR: address being accessed."),
GRID(SN, "g-sensors2", "average", r"Tick (✓) one box in each row to show the most suitable sensor.", ["Proximity", "Accelerometer", "pH", "Flow"], [
  ("Checking the acidity of water in a swimming pool", 2), ("Counting steps in a fitness tracker", 1), ("A car's parking aid", 0), ("Measuring how fast water moves through a pipe", 3)],
  "Acidity: pH. Steps (movement): accelerometer. Parking aid: proximity. Water through a pipe: flow."),
GRID(CP, "g-embedded", "average", r"Tick (✓) one box in each row to show whether each is an embedded system or a general-purpose computer.", ["Embedded system", "General-purpose computer"], [
  ("A laptop", 1), ("The controller in a dishwasher", 0), ("A car's anti-lock braking system", 0), ("A desktop PC", 1)],
  "Embedded systems do a dedicated job inside a device (dishwasher, brakes). Laptops and PCs are general-purpose."),
ST(CP, "st-phone", "average", r"A phone company is designing a new smartphone. It is choosing a CPU.", [
  (r"Explain how increasing the number of cores could improve the phone's performance.", 2, "Each core can process instructions, so more instructions can be processed at the same time.\nSo tasks (or several apps) run faster, if the work can be shared between cores."),
  (r"State what is meant by the clock speed of the CPU.", 1, "The number of (FDE) cycles the CPU can carry out per second (e.g. 3 GHz)."),
  ("mcq", r"A larger cache improves performance because…", [
    ("frequently used data can be fetched from fast cache instead of slower RAM", True, "Yes."), ("it gives the phone more storage for photos", False, "That's secondary storage."),
    ("it makes the clock faster", False, "Cache doesn't change the clock speed."), ("it stores the operating system permanently", False, "The OS is stored on secondary storage; cache is temporary.")]),
  (r"The phone also contains embedded systems. State what is meant by an embedded system.", 1, "A computer system built into a larger device to perform a dedicated function."),
]),
ST(NH, "st-router", "average", r"A family's home network has a router connecting a laptop, two phones and a smart TV to the internet.", [
  (r"Describe two roles of the router.", 2, "It connects the home network to the internet.\nIt assigns IP addresses to the devices (and sends data packets to the correct device)."),
  ("typed", r"How many bits are in an IPv4 address?", [("Bits", "32", "denary")], "IPv4 addresses are 32 bits (four 8-bit numbers)."),
  (r"The smart TV's MAC address is 00:1A:2B:3C:4D:5E. State what the first half of the MAC address identifies.", 1, "The manufacturer of the device (the manufacturer code)."),
  ("mcq", r"The laptop is taken to a café's Wi-Fi. Which address changes?", [
    ("The IP address", True, "Yes. The café's network allocates a new one."), ("The MAC address", False, "It's fixed at manufacture."),
    ("Both", False, "Only the IP address changes."), ("Neither", False, "The IP address changes.")]),
]),
ST(IO, "st-kiosk", "average", r"A cinema has self-service ticket machines. Customers choose films on a touch screen and a ticket is printed.", [
  (r"The cinema chooses capacitive touch screens. Give one advantage and one disadvantage of capacitive screens.", 2, "Advantage: very responsive and clear, and they support multi-touch.\nDisadvantage: they don't work with ordinary gloves (or a normal stylus)."),
  ("grid", r"Tick (✓) to show whether each part of the machine is an input or an output device.", IN_OUT, [("QR code scanner for booked tickets", 0), ("Ticket printer", 1), ("Speaker for spoken instructions", 1)],
   "The QR scanner sends data in; the printer and speaker present output."),
  (r"Describe how the QR code scanner reads a customer's booking.", 2, "A camera captures an image of the QR code.\nThe square pattern is decoded into data (e.g. the booking reference), which the computer uses."),
]),
ST(VC, "st-video", "average", r"A student edits a long video on a computer with 8 GiB of RAM. The RAM becomes full.", [
  (r"State what is meant by virtual memory.", 1, "An area of secondary storage used as an extension of RAM."),
  (r"Describe how virtual memory is used when the RAM is full.", 2, "Pages of data that are not currently needed are moved from RAM to virtual memory.\nWhen they are needed again, they are moved back into RAM (and other pages are moved out)."),
  ("mcq", r"Why does the computer slow down while using virtual memory?", [
    ("Secondary storage is slower to access than RAM", True, "Yes."), ("The CPU's clock speed drops", False, "The clock doesn't change."),
    ("The video is compressed", False, "Compression isn't involved."), ("ROM is being used", False, "ROM isn't used for this.")]),
  (r"Suggest one change to the computer that would reduce the use of virtual memory.", 1, "Install more RAM."),
]),
# ============================== DIFFICULT ==============================
MC(CF, "von-neumann", "difficult", r"What is the key feature of the Von Neumann architecture?", [
  ("Instructions and data are stored in the same memory", True, "Yes. Both are fetched from RAM by the CPU."), ("Each core has its own clock", False, "That isn't what defines it."),
  ("Instructions are stored in ROM and data in RAM", False, "Both are stored in the same memory (RAM)."), ("There is no control unit", False, "It has a control unit.")]),
MC(SD, "hdd-why", "difficult", r"Why is a hard disk drive still used in many data centres?", [
  ("It has a large capacity at a low cost per GiB", True, "Yes. For huge amounts of data, cost matters most."), ("It has no moving parts", False, "HDDs have moving parts."),
  ("It is faster than an SSD", False, "SSDs are faster."), ("It is volatile", False, "HDDs are non-volatile.")]),
MC(VC, "thrash", "difficult", r"A computer spends most of its time moving pages between RAM and virtual memory, and becomes very slow. What would help most?", [
  ("Install more RAM", True, "Yes. More RAM means fewer pages need to go to virtual memory."), ("Use a bigger hard disk", False, "The problem is too little RAM, not disk space."),
  ("Increase the size of ROM", False, "ROM only holds start-up instructions."), ("Use cloud storage", False, "Cloud storage isn't used as virtual memory.")]),
MC(IO, "dlp", "difficult", r"Which output device uses millions of tiny mirrors to create an image?", [
  ("A DLP projector", True, "Yes. Digital light processing uses micromirrors."), ("An LCD projector", False, "LCD projectors pass light through liquid crystal panels."),
  ("An inkjet printer", False, "Inkjets spray ink droplets."), ("An LED screen", False, "LED screens use light emitting diodes.")]),
W(CF, "def-cir", "definition", 1, "difficult", r"State the purpose of the current instruction register (CIR).", "It holds the instruction that is currently being decoded and executed."),
W(SD, "def-volatile", "definition", 1, "difficult", r"State what is meant by volatile memory, and give one example.", "Memory that loses its contents when the power is switched off, for example RAM."),
W(NH, "def-mac", "definition", 1, "difficult", r"State what is meant by a MAC address.", "A unique address given to a device's network interface card at manufacture, made of a manufacturer code and a serial code."),
W(IO, "def-actuator", "definition", 1, "difficult", r"State what is meant by an actuator.", "An output device (such as a motor, valve or switch) that turns a signal from a computer into physical movement or action."),
W(CF, "short-buses", "short", 2, "difficult", r"Explain why the data bus is bidirectional but the address bus is unidirectional.",
  "Data must travel both from memory to the CPU (reading) and from the CPU to memory (writing), so the data bus is two-way.\nAddresses are only sent from the CPU to memory, so the address bus only needs one direction."),
W(CP, "short-embedded-dis", "short", 2, "difficult", r"Give two disadvantages of embedded systems.", "They are difficult to upgrade, because they are built into the device.\nIf they fail, the whole unit may need replacing (and devices connected to the internet can be hacked)."),
W(SN, "short-analogue", "short", 2, "difficult", r"A temperature sensor produces an analogue signal. Explain why this must be converted before the microprocessor can use it.",
  "The microprocessor can only process digital (binary) data.\nAn analogue-to-digital converter (ADC) turns the continuous reading into a digital value."),
W(VC, "short-why-needed", "short", 2, "difficult", r"Explain why virtual memory is necessary in a computer.", "Without it, the computer would run out of memory when RAM is full (programs could crash or fail to open).\nVirtual memory lets more programs and data be used than RAM alone can hold."),
W(CF, "desc-execute", "descriptive", 4, "difficult", r"An instruction to add a number stored in memory to the accumulator is in the CIR. Describe how it is decoded and executed.",
  "The control unit decodes the instruction in the CIR, to find the operation (add) and the address of the data.\nThe address is copied into the MAR and sent along the address bus to RAM.\nThe data at that address is sent along the data bus to the MDR.\nThe ALU adds the value in the MDR to the value in the accumulator, and the result is stored in the ACC."),
W(SD, "desc-compare", "descriptive", 4, "difficult", r"Compare magnetic and solid-state storage for a laptop that is carried every day.",
  "Solid-state has no moving parts, so it is more robust if the laptop is knocked; a hard disk's moving parts can be damaged.\nSolid-state has faster access times, so the laptop starts and opens files more quickly.\nSolid-state uses less power, so the battery lasts longer, and it is lighter and silent.\nMagnetic storage is cheaper per GiB and can offer larger capacity for the same price."),
W(SN, "desc-alarm", "descriptive", 3, "difficult", r"Describe how sensors and a microprocessor could be used in a burglar alarm.",
  "An infra-red (or pressure / acoustic) sensor sends readings to the microprocessor.\nThe microprocessor compares each reading with a stored value (e.g. whether movement or a sound is detected).\nIf the reading is outside the set value, the microprocessor sends a signal to an actuator to sound the alarm (and the process repeats continuously)."),
W(NH, "desc-ipv6", "descriptive", 3, "difficult", r"Explain why IPv6 was introduced, and describe how its addresses differ from IPv4.",
  "IPv4 uses 32 bits, giving only about 4.3 billion addresses, which is not enough for all the devices now connected.\nIPv6 uses 128 bits, giving a vastly larger number of addresses.\nIPv6 addresses are written as eight groups of hexadecimal digits separated by colons, while IPv4 uses four denary numbers separated by dots."),
GRID(CF, "g-fde", "difficult", r"Tick (✓) one box in each row to show which stage of the FDE cycle each step belongs to.", ["Fetch", "Decode", "Execute"], [
  ("The PC is incremented", 0), ("The control unit works out what the instruction means", 1), ("The ALU adds two numbers", 2), ("The instruction is copied from the MDR to the CIR", 0)],
  "Copying the instruction to the CIR and incrementing the PC happen in fetch; the CU decodes; the ALU's calculation is execution."),
GRID(SD, "g-storage-tf", "difficult", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("Optical storage uses pits and lands", 0), ("A hard disk drive uses NAND technology", 1), ("Virtual memory is part of RAM", 1), ("Solid-state storage uses floating gates", 0)],
  "Optical: pits and lands (true). HDDs use magnetic platters, not NAND (false). Virtual memory is on secondary storage (false). Flash uses floating gates (true)."),
GRID(VC, "g-cloud", "difficult", r"Tick (✓) one box in each row to show whether each statement is an advantage or a disadvantage of cloud storage, compared with local storage.", ["Advantage", "Disadvantage"], [
  ("Files can be accessed from any device", 0), ("An internet connection is needed", 1), ("The provider backs up the data", 0), ("The user doesn't control the security of the data", 1)],
  "Anywhere access and backups are advantages; needing the internet and relying on the provider's security are disadvantages."),
GRID(IO, "g-touch", "difficult", r"Tick (✓) one box in each row to show which type of touch screen is described.", ["Resistive", "Capacitive", "Infra-red"], [
  ("Two layers are pressed together", 0), ("A grid of invisible beams is broken by the finger", 2), ("The electrical charge at the point of touch changes", 1), ("Works well with multi-touch on a smartphone", 1)],
  "Resistive: pressure on two layers. Infra-red: beams broken. Capacitive: change in charge, ideal for multi-touch phones."),
ST(SD, "st-server", "difficult", r"A video streaming company stores films on its servers and streams them to customers.", [
  (r"The company uses hard disk drives for its archive of old films. Give two reasons why.", 2, "Hard disk drives have a very large capacity.\nThey have a low cost per GiB, which matters when storing huge amounts of data."),
  (r"Recently released films are stored on SSDs. Explain why.", 2, "SSDs have much faster access times, so popular films can be read quickly.\nMany customers watch new films at the same time, so speed matters most for them."),
  ("grid", r"Tick (✓) one box in each row to show whether each statement applies to RAM or ROM in the servers.", ["RAM", "ROM"], [("Stores the bootloader", 1), ("Holds parts of films being streamed right now", 0), ("Is volatile", 0)],
   "ROM stores the bootloader; RAM holds data in use and is volatile."),
  (r"Explain what would happen to the data in the servers' RAM during a power cut.", 1, "It would be lost, because RAM is volatile."),
]),
ST(SN, "st-smart-home", "difficult", r"A smart home system controls heating and lighting automatically.", [
  ("grid", r"Tick (✓) one box in each row to show the most suitable sensor.", ["Temperature", "Light", "Infra-red"], [("Switch the hall light on when someone walks in", 2), ("Turn the heating off when it is warm enough", 0), ("Close the curtains when it gets dark", 1)],
   "A person walking in: infra-red (motion). Warm enough: temperature. Dark: light."),
  (r"Describe how the heating is controlled using the temperature sensor and a microprocessor.", 3,
   "The sensor sends temperature readings to the microprocessor (after analogue-to-digital conversion).\nThe microprocessor compares each reading with the preset temperature.\nIf it is below the preset value, it sends a signal to turn the heater on; if above, to turn it off (and this repeats continuously)."),
  (r"State the type of output device that opens and closes the curtains.", 1, "An actuator (a motor)."),
]),
ST(CF, "st-fde", "difficult", r"A CPU executes the instruction LDA 20, which loads the value stored at address 20 into the accumulator.", [
  ("grid", r"Tick (✓) to show whether each statement about this instruction's cycle is true or false.", TF, [
    ("The instruction is fetched into the MDR before the CIR", 0), ("The address 20 is sent along the data bus", 1), ("The value from address 20 ends up in the accumulator", 0), ("The PC is incremented during the execute stage", 1)],
   "The instruction goes to the MDR then the CIR; addresses travel on the address bus; the value ends up in the ACC; the PC is incremented during fetch."),
  (r"Describe the role of the control unit in this cycle.", 2, "It decodes the instruction in the CIR.\nIt sends control signals (e.g. a read signal on the control bus) to manage the transfer of data."),
  (r"Explain why increasing the clock speed could make this program run faster.", 2, "The clock speed is the number of cycles per second.\nA faster clock completes more FDE cycles each second, so the instructions are processed sooner."),
]),
ST(IO, "st-printers", "difficult", r"A school needs printers for three jobs: thousands of worksheets each week, photos for a display, and plastic parts for a robotics club.", [
  ("grid", r"Tick (✓) one box in each row to show the most suitable printer.", ["Inkjet", "Laser", "3D printer"], [("Thousands of worksheets", 1), ("High-quality photos", 0), ("Plastic robot parts", 2)],
   "Laser for fast, high-volume printing; inkjet for good-quality photos; 3D printer for solid objects."),
  (r"Describe how a laser printer prints a page.", 3, "A laser is used to put an electrical charge pattern of the page onto a rotating drum.\nPowdered toner sticks to the charged areas of the drum and is transferred onto the paper.\nThe paper is heated (fused) so that the toner sticks permanently."),
  (r"Explain how a 3D printer produces a part.", 2, "It uses a 3D design (digital model) of the part, divided into layers.\nIt builds the part layer by layer, by depositing (e.g. melted plastic) material."),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "hardware", QS)
