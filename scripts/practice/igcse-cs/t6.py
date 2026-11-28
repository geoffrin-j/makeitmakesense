"""IGCSE Computer Science Topic 6 Automated and emerging technologies: practice bank. Run: python3 scripts/practice/igcse-cs/t6.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, GRID, build

AS, RB, AI = "automated-systems", "robotics", "artificial-intelligence"
TF = ["True", "False"]
ADV = ["Advantage", "Disadvantage"]

QS = [
# ============================== EASY ==============================
MC(AS, "actuator", "easy", r"In an automated system, which component carries out the physical action, such as opening a valve?", [
  ("An actuator", True, "Yes."), ("A sensor", False, "A sensor measures."), ("A microprocessor", False, "The microprocessor decides and sends the signal."), ("A router", False, "A router sends network data.")]),
MC(AI, "kb", "easy", r"Which part of an expert system stores the facts?", [
  ("The knowledge base", True, "Yes."), ("The inference engine", False, "It applies rules to the facts."), ("The interface", False, "It lets the user interact."), ("The actuator", False, "Expert systems don't need actuators.")]),
W(RB, "def-robotics", "definition", 1, "easy", r"State what is meant by robotics.", "A branch of computer science that incorporates the design, construction and operation of robots."),
W(AI, "def-ai", "definition", 1, "easy", r"State what is meant by artificial intelligence (AI).", "A branch of computer science dealing with the simulation of intelligent behaviours by computers."),
W(RB, "short-uses", "short", 2, "easy", r"Give two areas where robots are used.", "In industry, e.g. car assembly lines.\nIn medicine, e.g. assisting surgery (or transport, agriculture, domestic settings, entertainment)."),
W(AS, "short-adv", "short", 2, "easy", r"Give two advantages of automated traffic lights that respond to the number of cars waiting.", "They reduce waiting times and traffic jams, because the lights change according to the traffic.\nThey work 24 hours a day without a person controlling them (and reduce fuel use and pollution)."),
W(RB, "desc-characteristics", "descriptive", 3, "easy", r"Describe the characteristics of a robot.", "It has a mechanical structure or framework.\nIt has electrical components such as sensors, microprocessors and actuators.\nIt is programmable."),
W(AS, "desc-lights", "descriptive", 3, "easy", r"Describe how sensors, a microprocessor and actuators are used to switch street lights on automatically.",
  "A light sensor measures the light level and sends readings to the microprocessor.\nThe microprocessor compares each reading with a preset value.\nIf it is too dark, it sends a signal to the actuator (switch) to turn the lights on (and this repeats continuously)."),
GRID(AS, "g-roles", "easy", r"Tick (✓) one box in each row to show which component does each job in an automated system.", ["Sensor", "Microprocessor", "Actuator"], [
  ("Measures the temperature", 0), ("Compares a reading with a stored value", 1), ("Opens a window", 2)],
  "Sensors measure, the microprocessor compares and decides, actuators act."),
GRID(AI, "g-components", "easy", r"Tick (✓) one box in each row to show which component of an expert system is described.", ["Knowledge base", "Rule base", "Inference engine", "Interface"], [
  ("Lets the user enter answers and see the result", 3), ("Stores the facts", 0), ("Applies the rules to the facts to reach a conclusion", 2), ("Stores the rules for using the facts", 1)],
  "Interface: user input and output. Knowledge base: facts. Inference engine: reasons. Rule base: rules."),
ST(RB, "st-vacuum", "easy", r"A family buys a robot vacuum cleaner.", [
  ("mcq", r"Which sensor helps it avoid bumping into furniture?", [
    ("Proximity", True, "Yes."), ("pH", False, "pH measures acidity."), ("Humidity", False, "Humidity measures water vapour."), ("Gas", False, "Gas sensors detect gases.")]),
  (r"Give one advantage and one disadvantage of the robot vacuum cleaner for the family.", 2, "Advantage: it cleans automatically, saving the family time (it can clean while they're out).\nDisadvantage: it is expensive (or can get stuck, can't clean stairs, needs maintenance)."),
  (r"State the type of component that drives its wheels.", 1, "An actuator (a motor)."),
]),
ST(AI, "st-chess", "easy", r"A chess app uses artificial intelligence to play against the user.", [
  (r"State two characteristics of AI.", 2, "It collects data and has rules for using that data.\nIt has the ability to reason (and can learn and adapt)."),
  ("mcq", r"The app improves by analysing thousands of games it has played. What is this called?", [
    ("Machine learning", True, "Yes."), ("An expert system's interface", False, "The interface is for user input/output."), ("Robotics", False, "Robotics is about robots."), ("Encryption", False, "Unrelated.")]),
  (r"Give one other example of where AI is used.", 1, "Medical diagnosis (or spam filters, face recognition, voice assistants, recommendations)."),
]),
# ============================== MEDIUM ==============================
MC(AS, "loop", "average", r"Why does an automated system keep taking sensor readings after it has acted?", [
  ("Conditions keep changing, so it must keep monitoring and adjusting", True, "Yes. The process repeats continuously."), ("To use up the sensor's battery", False, "That isn't the reason."),
  ("Because the actuator asks for readings", False, "The microprocessor controls the loop."), ("It doesn't: it stops after one action", False, "Automated systems loop continuously.")]),
MC(AI, "ml-define", "average", r"Which statement describes machine learning?", [
  ("The program can automatically adapt its own processes and/or data", True, "Yes."), ("The program only follows rules written by a programmer", False, "That isn't learning."),
  ("The program is stored in ROM", False, "Unrelated to learning."), ("The program controls a robot arm", False, "That's robotics.")]),
W(AI, "def-expert", "definition", 1, "average", r"State what is meant by an expert system.", "An AI system that simulates the knowledge and decision-making of a human expert in a particular field."),
W(AS, "def-automated", "definition", 1, "average", r"State what is meant by an automated system.", "A system that uses sensors, microprocessors and actuators to carry out a process without human involvement."),
W(RB, "short-dis", "short", 2, "average", r"Give two disadvantages of using robots in a car factory.", "They are expensive to buy, set up and maintain.\nThey may replace workers' jobs (or can only do what they are programmed for, and stop production if they break down)."),
W(AI, "short-ml-example", "short", 2, "average", r"Explain how a spam filter uses machine learning.", "It is trained on many emails labelled as spam or not spam, and finds patterns.\nWhen users mark new emails as spam, it adapts its own processes, so it gets better at detecting spam."),
W(AS, "desc-irrigation", "descriptive", 4, "average", r"Describe how an automated irrigation system on a farm works.",
  "Moisture sensors measure the amount of water in the soil and send readings to the microprocessor.\nThe readings are converted from analogue to digital.\nThe microprocessor compares each reading with a preset value; if the soil is too dry it sends a signal to an actuator to open a valve (or switch on a pump).\nWhen the moisture reaches the preset value, the valve is closed, and the process repeats continuously."),
W(AI, "desc-expert", "descriptive", 3, "average", r"Describe how an expert system is used to diagnose a fault in a car.",
  "The mechanic enters the symptoms through the interface, answering questions.\nThe inference engine uses the rules in the rule base to search the facts in the knowledge base.\nIt reaches a conclusion (the likely fault) and shows it through the interface, with possible solutions."),
GRID(RB, "g-advdis", "average", r"Tick (✓) one box in each row to show whether each is an advantage or a disadvantage of using robots in a warehouse.", ADV, [
  ("They can work 24 hours a day", 0), ("They are expensive to maintain", 1), ("They can lift heavy loads safely", 0), ("They may replace human jobs", 1)],
  "Working non-stop and lifting heavy loads safely are advantages; maintenance cost and job losses are disadvantages."),
GRID(AS, "g-scenarios", "average", r"Tick (✓) one box in each row to show the most suitable sensor for each automated system.", ["Light", "Infra-red", "Moisture", "Level"], [
  ("Automatic doors in a supermarket", 1), ("Watering a football pitch when the grass is dry", 2), ("Stopping a water tank from overflowing", 3), ("Switching on car headlights at dusk", 0)],
  "Doors: infra-red detects people. Dry grass: moisture. Tank: level. Headlights at dusk: light."),
ST(AS, "st-factory", "average", r"A chemical factory uses an automated system to keep a tank of liquid at 60 °C.", [
  (r"Describe how the system keeps the liquid at 60 °C.", 3, "A temperature sensor measures the liquid's temperature and sends readings to the microprocessor.\nThe microprocessor compares each reading with 60 °C.\nIf it is below 60 °C it sends a signal to switch the heater on; if above, it switches it off (repeating continuously)."),
  ("grid", r"Tick (✓) one box in each row to show whether each is an advantage or disadvantage of the system.", ADV, [("It responds faster than a human", 0), ("A faulty sensor could cause the liquid to overheat", 1), ("Workers don't need to be near hot, dangerous chemicals", 0)],
   "Speed and safety are advantages; dependence on sensors working correctly is a disadvantage."),
  (r"State why the sensor's readings must be converted before the microprocessor can use them.", 1, "The sensor produces analogue data, and the microprocessor can only process digital data."),
]),
ST(RB, "st-drone", "average", r"A company uses drones to deliver parcels.", [
  (r"Describe the characteristics that make a drone a robot.", 3, "It has a mechanical structure (frame and propellers).\nIt has electrical components: sensors (e.g. GPS, cameras), a microprocessor and actuators (motors).\nIt is programmable (e.g. with a delivery route)."),
  (r"Give one advantage and one disadvantage of using drones for deliveries.", 2, "Advantage: fast delivery, avoiding traffic (or can reach remote places).\nDisadvantage: limited range and weight they can carry (or affected by weather, privacy and safety concerns)."),
  ("mcq", r"Which sensor lets the drone avoid flying into a building?", [
    ("Proximity", True, "Yes. It detects how close objects are."), ("Humidity", False, "Humidity measures water vapour."), ("pH", False, "pH measures acidity."), ("Moisture", False, "Moisture measures water in soil.")]),
]),
# ============================== DIFFICULT ==============================
MC(AI, "reason", "difficult", r"Which feature allows an AI system to reach new conclusions from facts and rules it already has?", [
  ("The ability to reason", True, "Yes."), ("A larger monitor", False, "Hardware output doesn't reason."), ("Encryption", False, "Unrelated."), ("A faster network", False, "Speed doesn't create conclusions.")]),
MC(AS, "gaming", "difficult", r"A games console detects how a player moves and makes the controller vibrate when they are hit. Which pair is correct?", [
  ("Accelerometer (sensor) and vibration motor (actuator)", True, "Yes. The accelerometer detects movement; the motor gives haptic feedback."),
  ("Vibration motor (sensor) and accelerometer (actuator)", False, "That's the wrong way round."),
  ("Light sensor and speaker", False, "Neither detects movement or vibrates."), ("pH sensor and heater", False, "Unrelated to gaming.")]),
W(AI, "def-inference", "definition", 1, "difficult", r"State the purpose of the inference engine in an expert system.", "It applies the rules in the rule base to the facts in the knowledge base to reach conclusions."),
W(RB, "def-domestic", "definition", 1, "difficult", r"Give one example of a domestic robot and state the task it performs.", "A robot lawn mower, which cuts the grass automatically (or a robot vacuum cleaner that cleans floors)."),
W(AS, "short-dis", "short", 2, "difficult", r"Explain two disadvantages of using automated systems for weather stations in remote places.", "If a sensor fails or is damaged, incorrect readings may be recorded, and it may not be noticed for some time.\nThey are expensive to set up and maintain in remote locations (and need a power supply and communication link)."),
W(AI, "short-ml-vs-expert", "short", 2, "difficult", r"Explain one difference between an expert system and a machine learning system.", "An expert system uses a fixed knowledge base and rule base provided by human experts.\nA machine learning system automatically adapts its own processes and/or data as it receives new data."),
W(AI, "desc-medical", "descriptive", 4, "difficult", r"A hospital is considering using an expert system to help doctors diagnose illnesses. Describe how the system would be used, and give one advantage and one disadvantage.",
  "The doctor enters the patient's symptoms through the interface; the inference engine applies the rule base to the knowledge base to suggest a diagnosis.\nThe system can ask further questions and explain its reasoning, with the probability of each possible illness.\nAdvantage: it can hold the knowledge of many experts and give consistent, fast advice.\nDisadvantage: it is only as good as its knowledge base and can't use common sense or notice things the doctor would."),
W(RB, "desc-surgery", "descriptive", 4, "difficult", r"Evaluate the use of robots in medicine.",
  "Robots can make very precise, steady movements, so surgery can be less invasive and recovery faster.\nThey don't get tired, so they can perform long or repetitive tasks consistently (e.g. delivering medicines in hospitals).\nHowever, they are very expensive to buy and maintain, and staff need training to use them.\nThey can only do what they are programmed for and may fail, so a human expert must supervise."),
GRID(AI, "g-ai-tf", "difficult", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("All AI systems can learn by themselves", 1), ("An expert system has a knowledge base and a rule base", 0), ("Machine learning adapts its own processes and/or data", 0), ("The interface of an expert system applies the rules", 1)],
  "Not all AI learns (expert systems may not). Expert systems have knowledge and rule bases. Machine learning adapts itself. The inference engine, not the interface, applies the rules."),
GRID(AS, "g-areas", "difficult", r"Tick (✓) one box in each row to show which area each automated system belongs to.", ["Transport", "Agriculture", "Science", "Lighting"], [
  ("A driverless train", 0), ("Feeding livestock at set times", 1), ("Recording results of a long experiment overnight", 2), ("Turning street lights on at dusk", 3)],
  "Trains: transport. Livestock: agriculture. Experiments: science. Street lights: lighting."),
ST(AI, "st-assistant", "difficult", r"A voice assistant answers spoken questions and recommends music.", [
  (r"Explain how the music recommendations use machine learning.", 2, "The assistant collects data about the music the user plays and skips.\nIt automatically adapts its processes / data to recommend music the user is more likely to enjoy."),
  ("mcq", r"Which input device captures the user's questions?", [
    ("A microphone", True, "Yes."), ("A speaker", False, "That's output."), ("An actuator", False, "That's output."), ("A barcode scanner", False, "That reads barcodes.")]),
  (r"Give two characteristics of AI shown by the voice assistant.", 2, "It collects data and has rules for using that data (to answer questions).\nIt can learn and adapt (or reason) from what the user does."),
]),
ST(AS, "st-greenhouse", "difficult", r"A greenhouse uses an automated system to control temperature and humidity.", [
  ("grid", r"Tick (✓) one box in each row to show whether each device is a sensor or an actuator in this system.", ["Sensor", "Actuator"], [("Humidity sensor", 0), ("Motor that opens the windows", 1), ("Water sprinkler valve", 1), ("Temperature sensor", 0)],
   "Humidity and temperature sensors measure; the motor and valve act."),
  (r"Describe how the system controls the humidity.", 3, "The humidity sensor sends readings to the microprocessor, which compares them with a preset range.\nIf the humidity is too low, the microprocessor signals an actuator to open the sprinkler valve (or mister).\nIf it is too high, it signals the motor to open the windows; the readings are taken continuously."),
  (r"Give one disadvantage of the automated system for the grower.", 1, "It is expensive to set up and maintain (or a sensor fault could damage the crop)."),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "emerging-tech", QS)
