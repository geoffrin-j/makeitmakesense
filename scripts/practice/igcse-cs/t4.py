"""IGCSE Computer Science Topic 4 Software: practice bank. Run: python3 scripts/practice/igcse-cs/t4.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, GRID, build

SS, IN, LT = "system-software", "interrupts", "languages-translators"
TF = ["True", "False"]

QS = [
# ============================== EASY ==============================
MC(SS, "os", "easy", r"Which of these is an operating system?", [
  ("Android", True, "Yes."), ("A web browser", False, "That's application software."), ("A spreadsheet", False, "That's application software."), ("A keyboard", False, "That's hardware.")]),
MC(IN, "key", "easy", r"Pressing a key on a keyboard generates which type of interrupt?", [
  ("A hardware interrupt", True, "Yes."), ("A software interrupt", False, "It comes from a device, so it is a hardware interrupt."),
  ("A compiler error", False, "That isn't an interrupt."), ("No interrupt", False, "The keyboard sends an interrupt to the CPU.")]),
W(SS, "def-app", "definition", 1, "easy", r"State what is meant by application software.", "Software that provides the services the user requires (e.g. a word processor or web browser)."),
W(LT, "def-hll", "definition", 1, "easy", r"State what is meant by a high-level language.", "A programming language that uses English-like statements, is machine independent and must be translated into machine code."),
W(SS, "short-examples", "short", 2, "easy", r"Give one example of system software and one example of application software.", "System software: an operating system (or anti-virus / utility software).\nApplication software: a word processor (or a web browser, game, spreadsheet)."),
W(IN, "short-examples", "short", 2, "easy", r"Give two examples of events that cause a hardware interrupt.", "Pressing a key on the keyboard.\nMoving the mouse (or a printer running out of paper)."),
W(SS, "desc-functions", "descriptive", 3, "easy", r"Describe three functions of an operating system.",
  "It manages files: saving, opening, naming and organising them in folders.\nIt provides an interface (e.g. a GUI) so the user can interact with the computer.\nIt manages memory, deciding where programs and data are stored in RAM (or multitasking, peripherals and drivers, security, user accounts, interrupts)."),
W(LT, "desc-interpreter", "descriptive", 3, "easy", r"Describe how an interpreter translates a high-level language program.",
  "The interpreter translates one line (statement) of the program at a time.\nEach line is executed straight after it is translated.\nIf an error is found, the interpreter stops and reports it."),
GRID(SS, "g-type", "easy", r"Tick (✓) one box in each row to show whether each is system software or application software.", ["System software", "Application software"], [
  ("Operating system", 0), ("Photo-editing program", 1), ("Anti-virus software", 0), ("Web browser", 1)],
  "Operating systems and utilities such as anti-virus are system software; programs the user works with are application software."),
GRID(LT, "g-translator", "easy", r"Tick (✓) one box in each row to show which translator is described.", ["Compiler", "Interpreter", "Assembler"], [
  ("Translates assembly language into machine code", 2), ("Translates and executes one line at a time", 1), ("Translates the whole program, producing an executable file", 0)],
  "Assembler: assembly language. Interpreter: line by line. Compiler: the whole program, producing an executable."),
ST(IN, "st-printer", "easy", r"A student is printing an essay when the printer runs out of paper.", [
  (r"State what is meant by an interrupt.", 1, "A signal sent to the CPU to show that a device or program needs attention."),
  ("mcq", r"What type of interrupt does the printer send?", [
    ("Hardware", True, "Yes. It comes from a device."), ("Software", False, "It comes from the printer, a device."),
    ("Firmware", False, "Interrupts are hardware or software."), ("Assembly", False, "That's a language.")]),
  (r"Give one example of a software interrupt.", 1, "Division by zero (or two processes trying to access the same memory location)."),
]),
ST(LT, "st-learn", "easy", r"A student is learning to program in Python, a high-level language.", [
  (r"Give one advantage of using a high-level language.", 1, "It is easy to read and write, because it uses English-like statements (or easier to debug, machine independent)."),
  ("mcq", r"The student's IDE colours keywords and indents code automatically. What is this function called?", [
    ("Prettyprint", True, "Yes."), ("Auto-correction", False, "That fixes mistakes."), ("Run-time environment", False, "That runs the code."), ("Error diagnostics", False, "That highlights errors.")]),
  (r"State the name of the type of translator that runs Python code one line at a time.", 1, "An interpreter."),
]),
# ============================== MEDIUM ==============================
MC(SS, "driver", "average", r"What is the purpose of a device driver?", [
  ("To let the operating system communicate with a peripheral device", True, "Yes."), ("To translate a program into machine code", False, "That's a translator."),
  ("To start the computer", False, "That's the bootloader."), ("To protect against viruses", False, "That's anti-virus software.")]),
MC(LT, "mnemonic", "average", r"Which language uses mnemonics such as LDA and ADD?", [
  ("Assembly language", True, "Yes. It's a low-level language."), ("Python", False, "Python is high-level."),
  ("Machine code", False, "Machine code is binary, not mnemonics."), ("HTML", False, "HTML is a markup language for web pages.")]),
W(IN, "def-isr", "definition", 1, "average", r"State what is meant by an interrupt service routine (ISR).", "The program code that is run to handle (deal with) a particular interrupt."),
W(SS, "def-firmware", "definition", 1, "average", r"State what is meant by firmware, and give an example.", "Software stored permanently in ROM that controls the hardware, for example the bootloader."),
W(LT, "short-low", "short", 2, "average", r"Give two advantages of writing a program in a low-level language.", "It allows direct manipulation of the hardware.\nThe program can run faster and use less memory (useful for embedded systems)."),
W(SS, "short-multitask", "short", 2, "average", r"Explain how an operating system manages multitasking.", "It shares the CPU's processing time between the processes (programs) that are running.\nEach process gets a turn, so several programs appear to run at the same time."),
W(IN, "desc-handle", "descriptive", 4, "average", r"Describe how an interrupt is handled.",
  "The interrupt signal is received by the CPU, which checks for interrupts (at the end of each FDE cycle).\nIf it has a higher priority than the current task, the current task's state (register contents) is saved.\nThe interrupt service routine (ISR) for the interrupt is run.\nWhen the ISR is finished, the saved state is restored and the original task continues."),
W(LT, "desc-compiler", "descriptive", 3, "average", r"Describe how a compiler translates a high-level language program and how it reports errors.",
  "The compiler translates the whole program (source code) at once, before it is executed.\nIt produces an executable file of machine code that can be run without the compiler.\nIf errors are found, it produces an error report for the whole code (and no executable)."),
GRID(SS, "g-functions", "average", r"Tick (✓) to show whether each is a function of an operating system.", ["Function of an OS", "Not a function of an OS"], [
  ("Managing user accounts", 0), ("Writing a letter", 1), ("Managing memory", 0), ("Handling interrupts", 0)],
  "Managing user accounts, memory and interrupts are OS functions; writing a letter is done by application software."),
GRID(IN, "g-interrupts", "average", r"Tick (✓) one box in each row to show whether each causes a hardware or a software interrupt.", ["Hardware", "Software"], [
  ("Moving the mouse", 0), ("Dividing a number by zero", 1), ("Two processes trying to use the same memory location", 1), ("A printer running out of paper", 0)],
  "Devices cause hardware interrupts; errors inside programs cause software interrupts."),
ST(SS, "st-boot", "average", r"When a tablet is switched on, it starts up and then the user opens a music app.", [
  (r"Explain how the hardware, firmware and operating system are needed to run the music app.", 3,
   "The hardware runs the firmware (the bootloader, stored in ROM).\nThe bootloader loads the operating system, which runs on the firmware.\nThe music app runs on the operating system, which gives it access to the hardware."),
  ("mcq", r"Where is the bootloader stored?", [
    ("ROM", True, "Yes. It must stay when the power is off."), ("RAM", False, "RAM is empty when the power comes on."),
    ("Cache", False, "Cache is temporary."), ("Virtual memory", False, "Virtual memory is used while running.")]),
  (r"State one way the operating system provides security on the tablet.", 1, "It manages user accounts with passwords (or permissions, biometrics)."),
]),
ST(LT, "st-ide", "average", r"A team of programmers is writing a game using an IDE.", [
  (r"Describe two functions of an IDE that would help the team find and fix mistakes.", 2, "Error diagnostics highlight and explain errors in the code.\nAuto-correction fixes simple mistakes as they type (or a run-time environment lets them test the code)."),
  (r"While developing the game, they use an interpreter. Explain why.", 2, "The interpreter stops at the first error and shows where it is, so it can be fixed straight away.\nParts of the program can be tested without translating the whole program."),
  (r"The finished game is compiled. Give one reason why.", 1, "The executable file runs without a translator and faster (and the source code is not shared with customers)."),
]),
# ============================== DIFFICULT ==============================
MC(LT, "machine-indep", "difficult", r"What is meant by saying a high-level language is machine independent?", [
  ("The same program can run on different types of computer once translated", True, "Yes."), ("It doesn't need a CPU", False, "Every program runs on a CPU."),
  ("It doesn't need translating", False, "It must be translated."), ("It can control the hardware directly", False, "That's a feature of low-level languages.")]),
MC(IN, "priority", "difficult", r"An interrupt is received while the CPU is executing a task with a higher priority. What happens?", [
  ("The interrupt waits until the higher-priority task allows it to be handled", True, "Yes. Interrupts are handled in order of priority."),
  ("The current task is cancelled", False, "Tasks are paused or continued, not cancelled."),
  ("The interrupt is deleted", False, "It is kept until it can be handled."), ("The computer restarts", False, "Interrupts don't restart the computer.")]),
W(LT, "def-compiler", "definition", 1, "difficult", r"State what is meant by a compiler.", "A translator that converts the whole high-level program into machine code at once, before it is executed, producing an executable file."),
W(SS, "def-utility", "definition", 1, "difficult", r"State what is meant by utility software, and give one example.", "System software that helps to maintain or protect the computer, for example anti-virus software (or a defragmenter, backup software)."),
W(LT, "short-errors", "short", 2, "difficult", r"Explain the difference in the way a compiler and an interpreter report errors.",
  "A compiler checks the whole program and produces an error report for all the errors it finds, after translation.\nAn interpreter stops as soon as it finds an error, reporting that one error, and won't continue until it is fixed."),
W(IN, "short-why", "short", 2, "difficult", r"Explain why interrupts are needed in a computer.",
  "They let devices and programs get the CPU's attention as soon as something needs dealing with.\nWithout them the CPU would have to keep checking every device, wasting processing time (and urgent events could be missed)."),
W(SS, "desc-memory", "descriptive", 4, "difficult", r"Explain how the operating system manages memory and peripherals.",
  "It decides which programs and data are loaded into RAM, and where, and frees memory when a program closes.\nIt makes sure programs don't overwrite each other's memory (and uses virtual memory when RAM is full).\nIt uses device drivers to communicate with peripherals such as printers and keyboards.\nIt manages the data sent to and from peripherals (e.g. queuing print jobs)."),
W(LT, "desc-compare", "descriptive", 4, "difficult", r"A programmer is writing software to control a washing machine's motor. Explain whether she should use a high-level or a low-level language.",
  "A low-level language allows direct manipulation of the hardware, such as the motor's registers.\nLow-level code can run quickly and use very little memory, which suits a small embedded system.\nHowever it is harder to write and debug, and only works on that type of processor.\nA high-level language would be easier to write and maintain, so the choice depends on how much direct hardware control and efficiency are needed."),
GRID(LT, "g-features", "difficult", r"Tick (✓) one box in each row to show whether each statement describes a compiler or an interpreter.", ["Compiler", "Interpreter"], [
  ("Produces an executable file", 0), ("Stops at the first error", 1), ("Mostly used while a program is being developed", 1), ("Must be present every time the program is run", 1)],
  "A compiler produces an executable that runs alone. An interpreter stops at errors, is used during development, and is needed each time the program runs."),
GRID(LT, "g-levels", "difficult", r"Tick (✓) one box in each row to show whether each statement applies to high-level or low-level languages.", ["High-level", "Low-level"], [
  ("Easy to read and debug", 0), ("Allows direct manipulation of hardware", 1), ("Machine independent", 0), ("Includes assembly language", 1)],
  "High-level languages are readable and machine independent; low-level languages (machine code, assembly) give direct hardware control."),
ST(IN, "st-isr", "difficult", r"A computer is running a long calculation when the user presses a key.", [
  (r"Explain what the CPU does with the calculation before handling the key press.", 2, "It saves the current state of the calculation (the contents of the registers).\nSo the calculation can be continued later from the same point."),
  (r"State what is meant by an interrupt service routine and explain its role here.", 2, "An ISR is the code that handles a particular interrupt.\nHere it reads which key was pressed and passes it to the program that needs it."),
  ("grid", r"Tick (✓) to show whether each statement about interrupts is true or false.", TF, [("The CPU checks for interrupts at the end of each FDE cycle", 0), ("A software interrupt can be caused by division by zero", 0), ("After the ISR, the original task is restarted from the beginning", 1)],
   "Interrupts are checked each cycle; division by zero causes a software interrupt; the original task resumes from where it stopped, not from the start."),
]),
ST(LT, "st-assembly", "difficult", r"A program for a small microcontroller is written in assembly language.", [
  (r"State what is meant by assembly language.", 1, "A low-level language that uses mnemonics (such as LDA, ADD) to represent machine code instructions."),
  (r"State the translator needed and what it produces.", 2, "The translator needed is an assembler.\nIt produces machine code that the processor can execute."),
  (r"Give one disadvantage of writing the program in assembly language.", 1, "It is hard to read, write and debug (and it only works on one type of processor)."),
  ("mcq", r"Why might assembly language be chosen for the microcontroller?", [
    ("It allows direct manipulation of the hardware and efficient code", True, "Yes."), ("It is machine independent", False, "Assembly is machine dependent."),
    ("It is easier to read than Python", False, "It's harder to read."), ("It doesn't need translating", False, "It needs an assembler.")]),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "software", QS)
