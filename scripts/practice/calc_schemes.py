"""
Mark schemes for IGCSE calculations (Physics and Chemistry), marked on the device (src/lib/calc.ts), no AI.

Each written calculation gets `calc`: final answers (A1 each; B1 for a decision) and method steps
(C1 each, found in the working by an equation, a substitution or an intermediate value). Marks must
add up to the question's marks. `ecf` expressions use p1, p2 … (her answers to earlier parts of the
same question) and a1, a2 … (her earlier answers in this part).

Run after any rebuild of the practice bank (bank.py rewrites the practice blocks):
    python3 scripts/practice/calc_schemes.py
It is idempotent: it sets `calc` on every listed question and reports any calculation without one.
"""
import itertools, json, math, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
COURSES = ["igcse-physics", "igcse-chemistry", "igcse-cs"]


def A(label, value, unit=None, given=False, tol=None, signed=False, ecf=None):
    a = {"label": label, "value": float(f"{value:.6g}")}
    if unit is not None: a["unit"] = unit
    if given: a["unitGiven"] = True
    if tol is not None: a["tol"] = tol
    if signed: a["signed"] = True
    if ecf: a["ecf"] = ecf
    return a


def B(label, choices, correct, ecf=None):
    b = {"label": label, "choices": choices, "correct": correct}
    if ecf: b["ecf"] = ecf
    return b


def C(text, eq=None, sub=None, value=None, ecf=None, f=0):
    c = {"text": text}
    if eq: c["eq"] = eq
    if sub: c["sub"] = sub
    if value is not None: c["value"] = float(f"{value:.6g}")
    if ecf: c["ecf"] = ecf
    if f: c["for"] = f
    return c


def P(*xs):
    """Every order of a product of three or more numbers: 60*9.8*12, 9.8*60*12 …"""
    return ["*".join(map(str, p)) for p in itertools.permutations(xs)]


deg = lambda r: math.degrees(math.atan(r))
G = "weight"

S = {
    # ---------- 1.1 Measurement ----------
    "measuring-instruments.p-calc-coins": ([A("Thickness of one coin", 47.5 / 25, "mm")], [C("Divides the total height by the number of coins: 47.5 ÷ 25", sub="47.5/25")]),
    "measuring-instruments.p-calc-pendulum": ([A("Period", 1.96, "s")], [C("Divides the time by the number of swings: 19.6 ÷ 10", sub="19.6/10")]),
    "measuring-instruments.p-st-pendulum-2": ([A("Average time for 20 oscillations", 31.2, "s")], []),
    "measuring-instruments.p-st-pendulum-3": ([A("Period", 1.56, "s", ecf="p2 / 20")], [C("Divides the average time by 20 oscillations", sub="31.2/20")]),
    "measuring-instruments.p-calc-wire": ([A("Diameter of the wire", 0.60, "mm", given=True)], [C("Converts the length of the coil to 24 mm", value=24), C("Divides the length of the coil by 40 turns", sub=["24/40", "2.4/40"])]),
    "measuring-instruments.p-calc-paper-ream": ([A("Thickness of one sheet", 0.10, "mm", given=True), A("Maximum number of sheets", 220, ecf="22 / a1")], [C("Divides the thickness of the ream by 500 sheets", sub=["5/500", "50/500"])]),
    "measuring-instruments.p-st-coins-2": ([A("Thickness of one coin", 1.90, "mm")], [C("Divides the height of the stack by 20 coins: 38.0 ÷ 20", sub="38/20")]),
    "measuring-instruments.p-st-coins-3": ([A("Diameter of one coin", 22.7, "mm", given=True)], [C("Converts 45.4 cm to 454 mm and divides by 20", value=454, sub=["454/20", "45.4/20"])]),
    "measuring-instruments.p-st-light-gate-2": ([A("Average speed", 2.0, "m/s")], [C("Uses speed = distance ÷ time, with the length in metres: 0.050 ÷ 0.025", eq="speed", sub=["0.05/0.025", "5/0.025"])]),
    "measuring-instruments.p-st-light-gate-4": ([A("Average time", 0.025, "s")], []),
    "scalars-vectors.p-st-river-2": ([A("Resultant velocity", 5.0, "m/s")], [C("Uses Pythagoras: √(4.0² + 3.0²)", eq="pythagoras", value=25)]),
    "scalars-vectors.p-st-river-3": ([A("Angle from straight across", deg(0.75), "°", given=True)], [C("Uses tan θ = 3.0 ÷ 4.0", eq="tan", value=0.75)]),
    "scalars-vectors.p-calc-plane": ([A("Resultant velocity", 65, "m/s"), A("Angle south of east", deg(25 / 60), "°", given=True)], [C("Uses Pythagoras: √(60² + 25²)", eq="pythagoras", value=4225)]),
    "scalars-vectors.p-st-tow-2": ([A("Resultant force", 500, "N")], [C("Uses Pythagoras: √(300² + 400²)", eq="pythagoras", value=250000)]),
    "scalars-vectors.p-st-tow-3": ([A("Angle east of north", deg(4 / 3), "°", given=True)], [C("Uses tan θ = 400 ÷ 300", eq="tan", value=4 / 3)]),
    "scalars-vectors.p-calc-kite": ([A("Resultant force", 10, "N"), A("Angle above the horizontal", deg(8 / 6), "°", given=True), A("Tension in the string", 10, "N", ecf="a1")], [C("Uses Pythagoras: √(6.0² + 8.0²)", eq="pythagoras", value=100)]),
    "scalars-vectors.p-st-aircraft-2": ([A("Speed over the ground", math.sqrt(42500), "m/s")], [C("Uses Pythagoras: √(200² + 50²)", eq="pythagoras", value=42500)]),
    "scalars-vectors.p-st-aircraft-3": ([A("Angle east of north", deg(0.25), "°", given=True)], [C("Uses tan θ = 50 ÷ 200", eq="tan", value=0.25)]),
    # ---------- 1.2 Motion ----------
    "speed-velocity.p-calc-cyclist": ([A("Average speed", 20, "km/h", given=True)], [C("Uses average speed = total distance ÷ total time: 24 ÷ 1.2", eq="speed", sub="24/1.2")]),
    "speed-velocity.p-calc-train": ([A("(a) Distance", 225, "km", given=True), A("(b) Speed", 300 / 3.6, "m/s", given=True)], [C("Converts 45 minutes to 0.75 h and uses distance = speed × time", value=0.75, sub="300*0.75")]),
    "speed-velocity.p-st-car-trip-1": ([A("Speed on the motorway", 25, "m/s", given=True)], [C("Uses metres and seconds: 12 000 m ÷ 480 s", sub="12000/480", value=480)]),
    "speed-velocity.p-st-car-trip-2": ([A("Average speed in town", 3000 / 360, "m/s", given=True)], [C("Uses metres and seconds: 3000 m ÷ 360 s", sub="3000/360", value=360)]),
    "speed-velocity.p-st-car-trip-3": ([A("Average speed for the whole journey", 15000 / 840, "m/s")], [C("Total distance ÷ total time: 15 000 m ÷ 840 s", sub="15000/840", value=840)]),
    "speed-velocity.p-calc-two-part": ([A("Average speed in km/h", 15, "km/h", given=True), A("Average speed in m/s", 15 / 3.6, "m/s", given=True, ecf="a1 / 3.6")], [C("Finds the time for each part: 6.0 ÷ 20 = 0.30 h (and 6.0 ÷ 12 = 0.50 h)", sub=["6/20", "6/12"], value=0.3), C("Total distance ÷ total time: 12 ÷ 0.80", sub="12/0.8", value=0.8)]),
    "distance-time-graphs.p-st-cyclist-2": ([A("Speed from A to B", 5.0, "m/s")], [C("Uses speed = distance ÷ time: 300 ÷ 60", eq="speed", sub="300/60")]),
    "distance-time-graphs.p-st-cyclist-3": ([A("Speed from C to D", 10, "m/s")], [C("Distance gone ÷ time taken: 600 ÷ 60", sub=["600/60", "(900-300)/(160-100)"], value=600)]),
    "distance-time-graphs.p-st-cyclist-4": ([A("Average speed", 900 / 160, "m/s")], [C("Total distance ÷ total time: 900 ÷ 160", sub="900/160")]),
    "acceleration.p-calc-acc": ([A("Acceleration", 3.0, "m/s²")], [C("Uses a = Δv ÷ Δt: 24 ÷ 8.0", eq="acceleration", sub=["24/8", "(24-0)/8"])]),
    "acceleration.p-calc-final": ([A("Final speed", 19, "m/s")], [C("Change in velocity = a × Δt = 2.5 × 6.0 = 15 m/s", eq="acceleration", sub="2.5*6", value=15), C("Adds the initial speed: 4.0 + 15", sub=["4+15", "15+4"])]),
    "acceleration.p-st-plane-1": ([A("Acceleration", 2.0, "m/s²")], [C("Uses a = Δv ÷ Δt: 80 ÷ 40", eq="acceleration", sub="80/40")]),
    "acceleration.p-st-plane-2": ([A("Distance along the runway", 1600, "m")], [C("Area under the speed–time graph: ½ × 40 × 80", sub=["0.5*40*80", "0.5*80*40", "40*80/2", "40*40"])]),
    "speed-time-graphs.p-calc-area": ([A("Distance", 600, "m")], [C("Area under the graph: 15 × 40", sub="15*40")]),
    "speed-time-graphs.p-st-lift-2": ([A("Distance at constant speed", 24, "m")], [C("Speed × time at constant speed: 3.0 × 8.0", sub=["3*8", "3*(10-2)"], value=8)]),
    "speed-time-graphs.p-st-lift-3": ([A("Total distance", 31.5, "m", ecf="p2 + 7.5")], [C("Adds the two triangles: ½ × 2 × 3.0 + ½ × 3 × 3.0 = 7.5 m", value=7.5)]),
    "speed-time-graphs.p-calc-trapezium": ([A("Distance", 120, "m")], [C("Rectangle: 10 × 8.0 = 80 m", sub="10*8", value=80), C("Triangle: ½ × 8.0 × 10 = 40 m (or average speed 15 m/s × 8.0 s)", sub=["0.5*8*10", "0.5*10*8", "15*8", "0.5*(10+20)*8"], value=40)]),
    "speed-time-graphs.p-st-sprinter-2": ([A("Distance from 5 s to 10 s", 50, "m")], [C("Area under the graph: 10 × 5", sub="10*5")]),
    "speed-time-graphs.p-calc-stopping": ([A("Total stopping distance", 90, "m")], [C("Thinking distance = 30 × 0.50 = 15 m", sub="30*0.5", value=15), C("Time to stop = 30 ÷ 6.0 = 5.0 s", sub="30/6", eq="acceleration"), C("Braking distance = area = ½ × 5.0 × 30 = 75 m", value=75)]),
    "speed-time-graphs.p-st-train-1": ([A("Acceleration", 0.40, "m/s²")], [C("Uses a = Δv ÷ Δt: 24 ÷ 60", eq="acceleration", sub="24/60")]),
    "speed-time-graphs.p-st-train-2": ([A("Total distance", 5760, "m")], [C("Each triangle: ½ × 60 × 24 = 720 m", value=720), C("Rectangle: 24 × 180 = 4320 m", value=4320)]),
    "speed-time-graphs.p-st-train-3": ([A("Average speed", 19.2, "m/s", ecf="p2 / 300")], [C("Total distance ÷ total time (300 s)", eq="speed", sub="5760/300")]),
    "speed-time-graphs.p-st-braking-1": ([A("Thinking distance", 14, "m")], [C("Speed × reaction time: 20 × 0.70", sub="20*0.7")]),
    "speed-time-graphs.p-st-braking-2": ([A("Time to stop", 4.0, "s")], [C("Change in speed ÷ deceleration: 20 ÷ 5.0", eq="acceleration", sub="20/5")]),
    "speed-time-graphs.p-st-braking-3": ([A("Braking distance", 40, "m", ecf="0.5 * p2 * 20"), B("Does the car stop before reaching the child?", ["Yes, it stops in time", "No, it doesn't"], 0, ecf="(p1 + a1) < 60 ? 0 : 1")], [C("Area under the graph: ½ × 4.0 × 20", sub=["0.5*4*20", "0.5*20*4", "10*4"])]),
    "falling-objects.p-st-drop-2": ([A("Speed after 2.0 s", 19.6, "m/s")], [C("Speed gained = acceleration × time: 9.8 × 2.0", eq="acceleration", sub="9.8*2")]),
    "falling-objects.p-st-drop-3": ([A("Distance fallen", 19.6, "m", ecf="0.5 * 2 * p2")], [C("Area of the triangle: ½ × 2.0 × 19.6", sub=["0.5*2*19.6", "0.5*19.6*2"])]),
    "falling-objects.p-prac-cone": ([B("When does the cone reach terminal velocity?", ["At about 0.2 s", "At about 0.4 s", "At about 0.6 s", "At about 1.0 s"], 2), A("Terminal velocity", 1.8, "m/s")], [C("Finds the distance fallen in each 0.2 s interval (0.15, 0.30, 0.35, 0.36, 0.36 m)", value=0.36), C("Constant distance per interval ÷ time: 0.36 ÷ 0.2", sub=["0.36/0.2", "0.72/0.4", "1.08/0.6"], f=1)]),
    "falling-objects.p-calc-throw": ([A("Time to the highest point", 1.5, "s"), A("Maximum height", 0.5 * 1.5 * 14.7, "m", ecf="0.5 * a1 * 14.7")], [C("Time = change in speed ÷ deceleration: 14.7 ÷ 9.8", eq="acceleration", sub="14.7/9.8"), C("Height = area of the triangle: ½ × 1.5 × 14.7", sub=["0.5*1.5*14.7", "0.5*14.7*1.5"], f=1)]),
    # ---------- 1.3 Mass and weight ----------
    "mass-and-weight.p-st-shopping-2": ([A("Mass", 5.0, "kg")], [C("Uses m = W ÷ g: 49 ÷ 9.8", eq=G, sub="49/9.8")]),
    "mass-and-weight.p-st-shopping-3": ([A("Reading on the Moon", 8.0, "N", ecf="p2 * 1.6")], [C("Uses W = mg: 5.0 × 1.6", eq=G, sub="5*1.6")]),
    "mass-and-weight.p-st-crane-1": ([A("Largest mass on Earth", 12000 / 9.8, "kg")], [C("Uses m = W ÷ g: 12 000 ÷ 9.8", eq=G, sub="12000/9.8")]),
    "mass-and-weight.p-st-crane-2": ([A("Largest mass on Mars", 12000 / 3.7, "kg")], [C("Uses m = W ÷ g: 12 000 ÷ 3.7", eq=G, sub="12000/3.7")]),
    "gravitational-field.p-calc-bag": ([A("Weight", 49, "N")], [C("Uses W = mg: 5.0 × 9.8", eq=G, sub="5*9.8")]),
    "gravitational-field.p-calc-mass": ([A("Mass", 75, "kg")], [C("Uses m = W ÷ g: 735 ÷ 9.8", eq=G, sub="735/9.8")]),
    "gravitational-field.p-st-rover-1": ([A("Weight on Earth", 1764, "N")], [C("Uses W = mg: 180 × 9.8", eq=G, sub="180*9.8")]),
    "gravitational-field.p-st-rover-3": ([A("Weight on Mars", 666, "N")], [C("Uses W = mg: 180 × 3.7", eq=G, sub="180*3.7")]),
    "gravitational-field.p-calc-moon-suit": ([A("Total weight on the Moon", 192, "N"), A("Astronaut's weight on Earth (no suit)", 882, "N")], [C("Adds the masses: 90 + 30 = 120 kg", value=120)]),
    "gravitational-field.p-calc-planet": ([A("Gravitational field strength", 11, "N/kg"), A("Weight of the astronaut", 770, "N", ecf="70 * a1")], [C("Uses g = W ÷ m: 22 ÷ 2.0", eq=G, sub="22/2")]),
    "gravitational-field.p-st-planets-1": ([A("Weight on Earth", 24.5, "N"), A("Weight on Mars", 9.25, "N"), A("Weight on the Moon", 4.0, "N")], []),
    "gravitational-field.p-st-graph-2": ([A("Gravitational field strength", 3.7, "N/kg", tol=0.1)], [C("Gradient = weight ÷ mass, read from the line: 18.5 ÷ 5.0", eq=G, sub="18.5/5")]),
    "gravitational-field.p-st-graph-3": ([A("Weight of the rover's body", 3330, "N", ecf="900 * p2")], [C("Uses W = mg: 900 × 3.7", eq=G, sub="900*3.7")]),
    "gravitational-field.p-calc-lander": ([A("Weight on Mars", 5550, "N"), A("Weight on Earth", 14700, "N"), A("Difference", 9150, "N", ecf="a2 - a1")], [C("Uses W = mg", eq=G, sub="1500*3.7")]),
    "gravitational-field.p-calc-rope": ([A("Greatest mass on Earth", 2000 / 9.8, "kg"), A("Greatest mass on the Moon", 1250, "kg")], [C("Uses m = W ÷ g with W = 2000 N", eq=G, sub="2000/9.8"), C("On the Moon: 2000 ÷ 1.6", sub="2000/1.6", f=1)]),
    "gravitational-field.p-st-moon-mission-1": ([A("Weight on the Moon", 24000, "N")], [C("Uses W = mg: 15 000 × 1.6", eq=G, sub="15000*1.6")]),
    "gravitational-field.p-st-moon-mission-3": ([A("Weight on Earth", 147000, "N"), B("Could the engine make it hover on Earth?", ["Yes", "No"], 1, ecf="a1 <= 45000 ? 0 : 1")], [C("Uses W = mg: 15 000 × 9.8", eq=G, sub="15000*9.8")]),
    # ---------- 1.4 Density ----------
    "density.p-calc-concrete": ([A("Mass", 1200, "kg")], [C("Uses m = ρV: 2400 × 0.50", eq="density", sub="2400*0.5")]),
    "density.p-st-concrete-1": ([A("Volume", 0.012, "m³")], [C("Length × width × height: 0.60 × 0.40 × 0.050", sub=P(0.6, 0.4, 0.05))]),
    "density.p-st-concrete-2": ([A("Mass", 28.8, "kg", ecf="2400 * p1")], [C("Uses m = ρV: 2400 × 0.012", eq="density", sub="2400*0.012")]),
    "density.p-st-concrete-3": ([A("Weight", 28.8 * 9.8, "N", ecf="p2 * 9.8")], [C("Uses W = mg: 28.8 × 9.8", eq=G, sub="28.8*9.8")]),
    "density.p-calc-buoy": ([A("Average density", 750, "kg/m³"), B("Does it float in sea water?", ["It floats", "It sinks"], 0, ecf="a1 < 1030 ? 0 : 1")], [C("Uses density = mass ÷ volume", eq="density"), C("Substitutes: 600 ÷ 0.80", sub="600/0.8")]),
    "density.p-calc-room-air": ([A("Mass of air", 60, "kg"), A("Weight of air", 588, "N", ecf="a1 * 9.8")], [C("Volume of the room: 5.0 × 4.0 × 2.5 = 50 m³", value=50, sub=P(5, 4, 2.5)), C("Uses m = ρV: 1.2 × 50", eq="density", sub="1.2*50")]),
    "density.p-st-pond-3": ([A("Mass of the coin", 8.9 * 0.40, "g")], [C("Uses m = ρV: 8.9 × 0.40", eq="density", sub="8.9*0.4")]),
    "density.p-st-iceberg-2": ([A("Mass", 4.6e6, "kg")], [C("Uses m = ρV: 920 × 5000", eq="density", sub="920*5000")]),
    "density.p-st-iceberg-3": ([A("Weight", 4.6e6 * 9.8, "N", ecf="p2 * 9.8")], [C("Uses W = mg", eq=G, sub=["4.6e6*9.8", "4600000*9.8"])]),
    "measuring-density.p-calc-stone": ([A("Density of the stone", 8.0, "g/cm³")], [C("Volume of the stone = 55 − 40 = 15 cm³", value=15, sub="55-40")]),
    "measuring-density.p-st-ring-2": ([A("Density of the ring", 19.3, "g/cm³")], [C("Uses density = mass ÷ volume: 9.65 ÷ 0.50", eq="density", sub="9.65/0.5")]),
    "measuring-density.p-calc-cylinder": ([A("Density", 1000 / (math.pi * 4 * 10), "g/cm³", given=True)], [C("Volume = πr²h = π × 2.0² × 10.0 = 126 cm³", value=math.pi * 40), C("Mass in grams: 1.00 kg = 1000 g", value=1000)]),
    "measuring-density.p-calc-milk": ([A("Density of the milk", 258 / 250, "g/cm³")], [C("Mass of milk = 378 − 120 = 258 g", value=258), C("Uses density = mass ÷ volume: 258 ÷ 250", eq="density", sub="258/250")]),
    "measuring-density.p-st-crown-1": ([A("Density of the crown", 1000 / 60, "g/cm³")], [C("Mass in grams ÷ volume: 1000 ÷ 60", eq="density", sub="1000/60")]),
    "measuring-density.p-st-crown-2": ([A("Volume of a pure gold crown", 1000 / 19.3, "cm³")], [C("Uses V = m ÷ ρ: 1000 ÷ 19.3", eq="density", sub="1000/19.3")]),
    # ---------- 1.5 Forces ----------
    "load-extension.p-calc-predict": ([A("Extension for 3.0 N", 7.5, "cm")], [C("Extension per newton: 5.0 ÷ 2.0 = 2.5 cm/N (or scales by 3.0 ÷ 2.0)", value=2.5, sub=["3*2.5", "5*1.5", "5/2"])]),
    "load-extension.p-st-spring-table-3": ([A("Predicted length", 18.25, "cm")], [C("Extension = 2.5 × 2.5 = 6.25 cm, added to 12.0 cm", value=6.25)]),
    "load-extension.p-calc-k-ext": ([A("Compression", 4.0, "cm", given=True)], [C("Uses x = F ÷ k: 1200 ÷ 30 000", eq="spring", sub="1200/30000"), C("Compression 0.040 m", value=0.04)]),
    "load-extension.p-st-loadgraph-2": ([A("Spring constant", 50, "N/m")], [C("Uses k = F ÷ x with values from the line: 4.0 ÷ 0.080", eq="spring", sub=["4/0.08", "4/8"])]),
    "load-extension.p-st-loadgraph-3": ([A("Extension", 5.0, "cm", ecf="2.5 / p2 * 100")], [C("Uses x = F ÷ k: 2.5 ÷ 50", eq="spring", sub="2.5/50")]),
    "load-extension.p-calc-bungee": ([A("Extension", 686 / 80, "m"), B("Is it within the limit of proportionality?", ["Yes, within the limit", "No, beyond it"], 0, ecf="a1 < 15 ? 0 : 1")], [C("Weight of the jumper = 70 × 9.8 = 686 N", eq=G, value=686), C("Uses x = F ÷ k: 686 ÷ 80", eq="spring", sub="686/80")]),
    "load-extension.p-st-bungee-1": ([A("Spring constant", 150, "N/m")], [C("Uses k = F ÷ x: 300 ÷ 2.0", eq="spring", sub="300/2")]),
    "load-extension.p-st-bungee-2": ([A("Extension", 5.0, "m", ecf="750 / p1")], [C("Uses x = F ÷ k: 750 ÷ 150", eq="spring", sub="750/150")]),
    "resultant-force.p-st-car-forces-1": ([A("Total backward force", 1300, "N")], []),
    "resultant-force.p-st-car-forces-2": ([A("Resultant force", 1200, "N", ecf="2500 - p1"), B("Direction", ["Forwards", "Backwards"], 0)], []),
    "resultant-force.p-calc-boat": ([A("Resultant force", 500, "N"), B("What happens to the boat's speed?", ["It increases", "It stays the same", "It decreases"], 0)], [C("Total backward force: 2600 + 900 = 3500 N", value=3500)]),
    "friction-drag.p-st-lorry-2": ([A("Deceleration", 3.0, "m/s²")], [C("Total backward force = 30 000 + 6000 = 36 000 N", value=36000)]),
    "force-mass-acceleration.p-calc-fma": ([A("Acceleration", 4.0, "m/s²")], [C("Uses a = F ÷ m: 2.0 ÷ 0.50", eq="fma", sub="2/0.5")]),
    "force-mass-acceleration.p-calc-push": ([A("Acceleration", 2.0, "m/s²")], [C("Resultant force = 60 + 50 − 30 = 80 N", value=80), C("Uses a = F ÷ m: 80 ÷ 40", eq="fma", sub="80/40")]),
    "force-mass-acceleration.p-st-lift-1": ([A("Weight", 7840, "N")], [C("Uses W = mg: 800 × 9.8", eq=G, sub="800*9.8")]),
    "force-mass-acceleration.p-st-lift-2": ([A("Resultant force", 800, "N", ecf="8640 - p1"), B("Direction", ["Upwards", "Downwards"], 0)], []),
    "force-mass-acceleration.p-st-lift-3": ([A("Acceleration", 1.0, "m/s²", ecf="p2 / 800")], [C("Uses a = F ÷ m: 800 ÷ 800", eq="fma", sub="800/800")]),
    "force-mass-acceleration.p-calc-brake": ([A("Average braking force", 7000, "N"), B("Direction of the force", ["Opposite to the car's motion", "In the direction of motion"], 0)], [C("Deceleration = (25 − 10) ÷ 3.0 = 5.0 m/s²", eq="acceleration", sub=["15/3", "(25-10)/3"]), C("Uses F = ma: 1400 × 5.0", sub="1400*5", eq="fma")]),
    "force-mass-acceleration.p-st-car-bend-1": ([A("Acceleration", 2.0, "m/s²")], [C("Uses a = Δv ÷ Δt: (20 − 10) ÷ 5.0", eq="acceleration", sub=["10/5", "(20-10)/5"])]),
    "force-mass-acceleration.p-st-car-bend-2": ([A("Resultant force", 2000, "N", ecf="1000 * p1")], [C("Uses F = ma: 1000 × 2.0", eq="fma", sub="1000*2")]),
    "moments.p-calc-door": ([A("Moment", 10, "N m")], [C("Moment = force × perpendicular distance: 25 × 0.40", eq="moment", sub="25*0.4")]),
    "moments.p-calc-seesaw": ([A("Distance of the child from the pivot", 1.5, "m")], [C("Principle of moments: 450 × 1.2 = 360 × d", eq="moment", value=540, sub="540/360")]),
    "moments.p-st-seesaw-1": ([A("Moment", 480, "N m")], [C("Moment = force × distance: 300 × 1.6", eq="moment", sub="300*1.6")]),
    "moments.p-st-seesaw-3": ([A("Distance d", 1.2, "m", ecf="p1 / 400")], [C("Balances the moments: 400 × d = 480", eq="moment", sub="480/400")]),
    "moments.p-calc-wheelbarrow": ([A("Upward force", 200, "N")], [C("Moment of the load: 600 × 0.40 = 240 N m", eq="moment", value=240), C("Principle of moments: F × 1.2 = 240", sub="240/1.2")]),
    "moments.p-st-wheelbarrow-1": ([A("Moment of the weight", 450, "N m")], [C("Moment = force × perpendicular distance: 900 × 0.50", eq="moment", sub="900*0.5")]),
    "moments.p-st-wheelbarrow-2": ([A("Upward force at the handles", 300, "N", ecf="p1 / 1.5")], [C("Principle of moments: F × 1.5 = 450", eq="moment", sub="450/1.5")]),
    "moments.p-calc-beam": ([A("Load W", 350, "N")], [C("Beam's weight acts at its centre, 1.0 m from the pivot: 200 × 1.0 = 200 N m", sub=["200*1"]), C("Moment of the 50 N force: 50 × 3.0 = 150 N m", value=150), C("Clockwise = anticlockwise: W × 1.0 = 350", eq="moment")]),
    "moments.p-calc-crane": ([A("Counterweight", 30000, "N"), A("New position of the counterweight", 4.0, "m", ecf="8000 * 15 / a1")], [C("Moment of the load: 12 000 × 15 = 180 000 N m", value=180000), C("New moment of the load: 8000 × 15 = 120 000 N m", value=120000, f=1)]),
    "moments.p-st-crane-1": ([A("Moment of the load", 180000, "N m")], [C("Moment = force × perpendicular distance: 9000 × 20", eq="moment", sub="9000*20")]),
    "moments.p-st-crane-2": ([A("Distance of the counterweight", 5.0, "m", ecf="p1 / 36000")], [C("Balances the moments: 36 000 × d = 180 000", eq="moment", sub=["180000/36000", "36000*|180000"])]),
    # ---------- 1.6 Momentum ----------
    "momentum-impulse.p-calc-truck": ([A("Momentum", 30000, "kg m/s")], [C("Uses p = mv: 2000 × 15", eq="momentum", sub="2000*15")]),
    "momentum-impulse.p-calc-impulse": ([A("Impulse", 1.0, "N s")], [C("Uses impulse = FΔt: 2000 × 0.0005", eq="impulse", sub="2000*0.0005")]),
    "momentum-impulse.p-st-tennis-1": ([A("Momentum", 2.9, "kg m/s")], [C("Uses p = mv: 0.058 × 50", eq="momentum", sub="0.058*50")]),
    "momentum-impulse.p-st-tennis-2": ([A("Impulse", 2.9, "N s", ecf="p1")], []),
    "momentum-impulse.p-st-tennis-3": ([A("Average force", 580, "N", ecf="p1 / 0.005")], [C("Force = change in momentum ÷ time: 2.9 ÷ 0.0050", eq="impulse", sub="2.9/0.005")]),
    "momentum-impulse.p-calc-wall": ([A("Size of the change in momentum", 7.0, "kg m/s")], [C("Initial momentum = 0.50 × 8.0 = 4.0 kg m/s", sub="0.5*8", eq="momentum"), C("The rebound is in the opposite direction, so the change is 4.0 + 3.0", sub=["4+3", "3+4", "-3-4", "0.5*14", "0.5*(8+6)"])]),
    "momentum-impulse.p-st-force-time-1": ([A("Impulse", 2.0, "N s")], [C("Area of the triangle: ½ × 0.010 × 400", sub=["0.5*0.01*400", "0.5*400*0.01"])]),
    "momentum-impulse.p-st-force-time-2": ([A("Speed of the ball", 2.0 / 0.060, "m/s", ecf="p1 / 0.06")], [C("Change in momentum = impulse, so v = 2.0 ÷ 0.060", eq="momentum", sub="2/0.06")]),
    "momentum-impulse.p-st-force-time-3": ([A("Average force", 200, "N", ecf="p1 / 0.01")], [C("Force = impulse ÷ time: 2.0 ÷ 0.010", eq="impulse", sub="2/0.01")]),
    "momentum-impulse.p-calc-hose": ([A("Force on the wall", 500, "N")], [C("Uses momentum = mass × velocity", eq="momentum"), C("Change in momentum each second: 20 × 25 = 500 kg m/s", sub="20*25"), C("Force = change in momentum ÷ time", eq="impulse")]),
    "momentum-impulse.p-st-crash-test-1": ([A("Size of the change in momentum", 18000, "kg m/s")], [C("Uses Δp = m(v − u): 1200 × 15", eq="momentum", sub=["1200*15", "1200*(0-15)"])]),
    "momentum-impulse.p-st-crash-test-2": ([A("Average force", 360000, "N", ecf="p1 / 0.05")], [C("Force = change in momentum ÷ time: 18 000 ÷ 0.050", eq="impulse", sub="18000/0.05")]),
    "momentum-impulse.p-st-crash-test-3": ([A("Average force", 60000, "N", ecf="p1 / 0.3")], [C("Force = change in momentum ÷ time: 18 000 ÷ 0.30", eq="impulse", sub="18000/0.3")]),
    "conservation-of-momentum.p-st-trolleys-1": ([A("Momentum before", 6.0, "kg m/s")], [C("Uses p = mv: 2.0 × 3.0", eq="momentum", sub="2*3")]),
    "conservation-of-momentum.p-st-trolleys-3": ([A("Speed after the collision", 2.0, "m/s", ecf="p1 / 3")], [C("Same momentum shared by the total mass, 3.0 kg: 6.0 ÷ 3.0", sub="6/3")]),
    "conservation-of-momentum.p-calc-recoil": ([A("Recoil speed of the rifle", 2.0, "m/s")], [C("Momentum of the bullet: 0.010 × 700 = 7.0 kg m/s", eq="momentum", sub="0.01*700"), C("The rifle's momentum is equal and opposite: 7.0 ÷ 3.5", sub="7/3.5")]),
    "conservation-of-momentum.p-st-cars-1": ([A("Total momentum before", 12000, "kg m/s")], [C("Uses p = mv: 1000 × 12", eq="momentum", sub="1000*12")]),
    "conservation-of-momentum.p-st-cars-2": ([A("Speed after the collision", 4.8, "m/s", ecf="p1 / 2500")], [C("Same momentum shared by the total mass, 2500 kg", value=2500, sub="12000/2500")]),
    "conservation-of-momentum.p-st-cars-3": ([A("Average force on the stationary car", 36000, "N", ecf="1500 * p2 / 0.2")], [C("Its change in momentum: 1500 × 4.8 = 7200 kg m/s", value=7200, ecf="1500 * p2")]),
    "conservation-of-momentum.p-calc-two-moving": ([A("Speed just afterwards", 1.5, "m/s"), B("Direction", ["The first skater's original direction", "The second skater's original direction"], 0)], [C("Momentum before: 70 × 4.0 − 50 × 2.0 = 180 kg m/s (opposite directions)", value=180), C("Total mass 120 kg: v = 180 ÷ 120", sub="180/120")]),
    "conservation-of-momentum.p-st-astronaut-2": ([A("Her speed", 0.30, "m/s"), B("Direction", ["Towards the station", "Away from the station"], 0)], [C("Tool's momentum 4.0 × 6.0 = 24 kg m/s; hers is equal and opposite", eq="momentum", value=24, sub="4*6")]),
    "conservation-of-momentum.p-st-astronaut-3": ([A("Time to reach the station", 50, "s", ecf="15 / p2")], [C("Uses time = distance ÷ speed: 15 ÷ 0.30", eq="speed", sub="15/0.3")]),
    # ---------- 1.7 Energy, work and power ----------
    "kinetic-potential-energy.p-calc-gpe": ([A("Gain in GPE", 60 * 9.8 * 12, "J")], [C("Uses ΔEp = mgΔh", eq="gpe"), C("Substitutes: 60 × 9.8 × 12", sub=P(60, 9.8, 12))]),
    "kinetic-potential-energy.p-st-coaster-1": ([A("GPE lost", 98000, "J")], [C("Uses ΔEp = mgΔh: 500 × 9.8 × 20", eq="gpe", sub=P(500, 9.8, 20))]),
    "kinetic-potential-energy.p-st-coaster-2": ([A("Speed at the lowest point", math.sqrt(392), "m/s", ecf="Math.sqrt(p1 / 250)")], [C("GPE lost = KE gained: ½ × 500 × v² = 98 000", eq="ke"), C("v² = 98 000 ÷ 250 = 392", value=392, ecf="p1 / 250")]),
    "kinetic-potential-energy.p-st-coaster-3": ([A("Energy wasted", 17000, "J", ecf="p1 - 81000")], [C("Actual KE = ½ × 500 × 18² = 81 000 J", eq="ke", value=81000)]),
    "kinetic-potential-energy.p-calc-ski": ([A("Speed at the bottom", math.sqrt(588), "m/s")], [C("GPE lost = 65 × 9.8 × 40 = 25 480 J", eq="gpe", value=25480), C("75% of it goes to her kinetic store: 19 110 J", value=19110), C("½ × 65 × v² = 19 110, so v² = 588", eq="ke", value=588)]),
    "kinetic-potential-energy.p-calc-braking": ([A("Braking distance", 40, "m")], [C("KE = ½ × 1200 × 20² = 240 000 J", eq="ke", value=240000), C("Work done by the brakes equals the KE lost: F × d", eq="work"), C("6000 × d = 240 000", sub=["240000/6000", "6000*|240000"])]),
    "kinetic-potential-energy.p-st-swing-1": ([A("GPE lost", 352.8, "J")], [C("Uses ΔEp = mgΔh: 30 × 9.8 × 1.2", eq="gpe", sub=P(30, 9.8, 1.2))]),
    "kinetic-potential-energy.p-st-swing-2": ([A("Maximum speed", math.sqrt(352.8 / 15), "m/s", ecf="Math.sqrt(p1 / 15)")], [C("½ × 30 × v² = 352.8, so v² = 23.5", eq="ke", value=352.8 / 15, ecf="p1 / 15")]),
    "kinetic-potential-energy.p-st-swing-3": ([A("Percentage wasted", (352.8 - 303.75) / 352.8 * 100, "%", ecf="(p1 - 303.75) / p1 * 100")], [C("Actual KE = ½ × 30 × 4.5² = 304 J", eq="ke", value=303.75), C("Energy wasted = 352.8 − 304 = 49 J", value=49.05, ecf="p1 - 303.75")]),
    "work-done.p-calc-push-car": ([A("Work done", 6000, "J")], [C("Uses W = Fd: 300 × 20", eq="work", sub="300*20")]),
    "renewable-resources.p-st-solar-home-1": ([A("Energy generated", 5.4e7, "J")], [C("Uses E = Pt with the time in seconds (18 000 s) and power in watts", eq="power", value=18000, sub="3000*18000")]),
    "efficiency.p-calc-motor": ([A("Efficiency", 75, "%"), A("Energy wasted", 300, "J")], [C("Efficiency = useful energy output ÷ total energy input: 900 ÷ 1200", eq="efficiency", sub="900/1200")]),
    "efficiency.p-st-station-1": ([A("Efficiency", 40, "%")], [C("Efficiency = useful power output ÷ total power input: 600 ÷ 1500", eq="efficiency", sub="600/1500")]),
    "efficiency.p-st-station-2": ([A("Power wasted", 900, "MW")], []),
    "efficiency.p-calc-hydro": ([A("Electrical power output", 0.85 * 392000, "W")], [C("GPE lost each second: 500 × 9.8 × 80 = 392 000 J", eq="gpe", value=392000), C("Input power = energy per second = 392 000 W", eq="power"), C("Useful output = 0.85 × 392 000", sub=["0.85*392000", "392000*0.85"])]),
    "efficiency.p-st-dam-1": ([A("GPE of 1.0 kg", 2940, "J")], [C("Uses ΔEp = mgΔh: 1.0 × 9.8 × 300", eq="gpe", sub=P(1, 9.8, 300) + ["9.8*300", "300*9.8"])]),
    "efficiency.p-st-dam-2": ([A("Input power", 5.88e8, "W", ecf="200000 * p1")], [C("Power = energy per second: 200 000 × 2940", eq="power", sub="200000*2940")]),
    "efficiency.p-st-dam-3": ([A("Electrical power output", 441, "MW", ecf="0.75 * p2 / 1e6")], [C("Output = efficiency × input: 0.75 × 588 MW", eq="efficiency", sub=["0.75*588", "0.75*5.88e8", "0.75*588000000"])]),
    "power.p-calc-power": ([A("Power", 30, "W")], [C("Uses P = ΔE ÷ t: 1800 ÷ 60", eq="power", sub="1800/60")]),
    "power.p-calc-heater": ([A("Energy transferred", 360000, "J")], [C("Uses ΔE = Pt with watts and seconds: 2000 × 180", eq="power", sub="2000*180", value=180)]),
    "power.p-st-climb-1": ([A("Weight", 490, "N")], [C("Uses W = mg: 50 × 9.8", eq=G, sub="50*9.8")]),
    "power.p-st-climb-2": ([A("Work done against gravity", 2940, "J", ecf="p1 * 6")], [C("Work done = force × distance: 490 × 6.0", eq="work", sub="490*6")]),
    "power.p-st-climb-3": ([A("Power", 245, "W", ecf="p2 / 12")], [C("Power = work done ÷ time: 2940 ÷ 12", eq="power", sub="2940/12")]),
    "power.p-calc-lift": ([A("Useful power", 750, "W")], [C("Work done = 500 × 6.0 = 3000 J", eq="work", value=3000), C("Power = work done ÷ time: 3000 ÷ 4.0", eq="power", sub="3000/4")]),
    "power.p-st-ecar-1": ([A("Work done in 1.0 s", 30000, "J")], [C("Moves 25 m in 1.0 s; work = F × d: 1200 × 25", eq="work", sub="1200*25")]),
    "power.p-st-ecar-2": ([A("Useful power output", 30000, "W", ecf="p1")], []),
    "power.p-st-ecar-3": ([A("Efficiency", 75, "%", ecf="p2 / 40000 * 100")], [C("Efficiency = useful power output ÷ total power input: 30 ÷ 40", eq="efficiency", sub=["30/40", "30000/40000"])]),
    "power.p-st-ecar-4": ([A("Time the battery lasts", 5400, "s"), A("Distance travelled", 135000, "m", ecf="25 * a1")], [C("Time = energy ÷ power: 2.16 × 10⁸ ÷ 40 000", eq="power", sub=["2.16e8/40000", "216000000/40000"])]),
    # ---------- 1.8 Pressure ----------
    "pressure.p-calc-box": ([A("Pressure", 800, "Pa")], [C("Uses p = F ÷ A: 400 ÷ 0.50", eq="pressure", sub="400/0.5")]),
    "pressure.p-calc-force": ([A("Force", 600, "N")], [C("Uses F = pA: 2000 × 0.30", eq="pressure", sub="2000*0.3")]),
    "pressure.p-st-brick-1": ([A("Area of the largest face", 0.020, "m²")], []),
    "pressure.p-st-brick-2": ([A("Pressure", 1200, "Pa", ecf="24 / p1")], [C("Uses p = F ÷ A: 24 ÷ 0.020", eq="pressure", sub="24/0.02")]),
    "pressure.p-calc-table": ([A("Pressure under the legs", 225000, "Pa", given=True)], [C("Total area 16 cm² = 1.6 × 10⁻³ m²", value=0.0016), C("Uses p = F ÷ A: 360 ÷ 1.6 × 10⁻³", eq="pressure", sub=["360/0.0016", "360/1.6e-3"])]),
    "pressure.p-st-forklift-1": ([A("Weight", 4410, "N")], [C("Uses W = mg: 450 × 9.8", eq=G, sub="450*9.8")]),
    "pressure.p-st-forklift-2": ([A("Pressure on the floor", 2940, "Pa", ecf="p1 / 1.5")], [C("Area 1.5 m²; uses p = F ÷ A: 4410 ÷ 1.5", eq="pressure", sub="4410/1.5")]),
    "pressure.p-st-forklift-3": ([A("Pressure under the wheels", 29410 / 0.08, "Pa", ecf="(25000 + p1) / 0.08")], [C("Total force = 25 000 + 4410 = 29 410 N", value=29410, ecf="25000 + p1"), C("Total area = 4 × 0.020 = 0.080 m²", value=0.08)]),
    "pressure.p-calc-block": ([A("Maximum pressure", 188.16 / 0.02, "Pa"), A("Minimum pressure", 188.16 / 0.08, "Pa")], [C("Mass = 2400 × 0.0080 = 19.2 kg", eq="density", value=19.2), C("Weight = 19.2 × 9.8 = 188 N", eq=G, value=188.16)]),
    "pressure.p-st-column-1": ([A("Minimum base area", 12, "m²")], [C("Uses A = F ÷ p: 2.4 × 10⁶ ÷ 2.0 × 10⁵", eq="pressure", sub=["2.4e6/2e5", "2400000/200000"])]),
    "pressure.p-st-column-2": ([A("Pressure on the ground", 1.5e5, "Pa")], [C("Area = 4.0 × 4.0 = 16 m²", value=16)]),
    "liquid-pressure.p-calc-submarine": ([A("Increase in pressure", 1030 * 9.8 * 150, "Pa")], [C("Uses Δp = ρgΔh", eq="liquid"), C("Substitutes: 1030 × 9.8 × 150", sub=P(1030, 9.8, 150))]),
    "liquid-pressure.p-st-reservoir-1": ([A("Pressure at the bottom", 245000, "Pa")], [C("Uses Δp = ρgΔh: 1000 × 9.8 × 25", eq="liquid", sub=P(1000, 9.8, 25))]),
    "liquid-pressure.p-st-reservoir-2": ([A("Force on the hatch", 490000, "N", ecf="p1 * 2")], [C("Uses F = pA: 245 000 × 2.0", eq="pressure", sub="245000*2")]),
    "liquid-pressure.p-calc-hatch": ([A("Force on the hatch", 1030 * 9.8 * 200 * 0.5, "N")], [C("Uses Δp = ρgΔh", eq="liquid"), C("Pressure = 1030 × 9.8 × 200 = 2.02 × 10⁶ Pa", value=1030 * 9.8 * 200), C("Uses F = pA", eq="pressure")]),
    "liquid-pressure.p-st-sensor-graph-2": ([A("Gradient", 8000, "Pa/m", given=True, tol=200)], [C("Rise ÷ run from the line: 40 000 ÷ 5.0", sub="40000/5")]),
    "liquid-pressure.p-st-sensor-graph-3": ([A("Density of the liquid", 8000 / 9.8, "kg/m³", ecf="p2 / 9.8")], [C("Gradient = ρg, so ρ = 8000 ÷ 9.8", eq="liquid", sub="8000/9.8")]),
    # ---------- Unit 2: 2.1 Kinetic particle model ----------
    "gas-pressure-temperature.p-calc-37": ([A("Temperature", 310, "K")], []),
    "gas-pressure-temperature.p-calc-77k": ([A("Temperature", -196, "°C", signed=True)], []),
    "gas-pressure-temperature.p-calc-boyle-easy": ([A("New pressure", 400, "kPa")], [C("Uses p₁V₁ = p₂V₂: 200 × 3.0 = p₂ × 1.5", eq="boyle", sub=["200*3", "600/1.5"])]),
    "gas-pressure-temperature.p-calc-change": ([A("Final temperature", 353, "K", given=True), A("Temperature rise", 60, "K", given=True)], []),
    "gas-pressure-temperature.p-calc-boyle": ([A("New pressure", 300, "kPa")], [C("Uses p₁V₁ = p₂V₂: 100 × 120 = p₂ × 40", eq="boyle", sub=["100*120", "12000/40"])]),
    "gas-pressure-temperature.p-calc-boyle-v": ([A("New volume", 5.0, "litres", given=True)], [C("Uses p₁V₁ = p₂V₂: 250 × 2.0 = 100 × V₂", eq="boyle", sub=["250*2", "500/100"])]),
    "gas-pressure-temperature.p-st-syringe-1": ([A("New pressure", 400, "kPa")], [C("Uses p₁V₁ = p₂V₂: 100 × 80 = p₂ × 20", eq="boyle", sub=["100*80", "8000/20"])]),
    "gas-pressure-temperature.p-calc-pa": ([A("New volume", 0.25, "m³")], [C("Uses p₁V₁ = p₂V₂: 1.0 × 10⁵ × 0.50 = 2.0 × 10⁵ × V₂", eq="boyle", sub=["100000*0.5", "50000/200000", "1*0.5/2", "0.5/2"])]),
    "gas-pressure-temperature.p-calc-bubble": ([A("Volume at the surface", 9.0, "cm³")], [C("Uses p₁V₁ = p₂V₂: 300 × 3.0 = 100 × V₂", eq="boyle", sub=["300*3", "900/100"])]),
    "gas-pressure-temperature.p-calc-extremes": ([A("−89 °C in kelvin", 184, "K", given=True), A("5800 K in °C", 5527, "°C", given=True)], []),
    "gas-pressure-temperature.p-st-weather-1": ([A("Volume", 16, "m³")], [C("Uses p₁V₁ = p₂V₂: 100 × 4.0 = 25 × V₂", eq="boyle", sub=["100*4", "400/25"])]),
    # ---------- Unit 2: 2.2 Thermal properties ----------
    "specific-heat-capacity.p-calc-easy": ([A("Energy", 84000, "J")], [C("Uses ΔE = mcΔθ: 2.0 × 4200 × 10", eq="shc", sub=P(2, 4200, 10))]),
    "specific-heat-capacity.p-calc-c": ([A("Specific heat capacity", 900, "J/(kg °C)")], [C("Uses c = ΔE ÷ (mΔθ): 18 000 ÷ (1.0 × 20)", eq="shc", sub=["18000/(1*20)", "18000/20"])]),
    "specific-heat-capacity.p-calc-rise": ([A("Temperature rise", 6.0, "°C", given=True)], [C("Uses Δθ = ΔE ÷ (mc): 12 600 ÷ (0.50 × 4200)", eq="shc", sub=["12600/(0.5*4200)", "12600/2100"])]),
    "specific-heat-capacity.p-st-kettle-1": ([A("Temperature rise", 80, "°C", given=True)], []),
    "specific-heat-capacity.p-st-kettle-2": ([A("Energy", 336000, "J", ecf="4200 * p1")], [C("Uses ΔE = mcΔθ: 1.0 × 4200 × 80", eq="shc", sub=P(1, 4200, 80))]),
    "specific-heat-capacity.p-calc-kettle": ([A("Energy supplied", 360000, "J"), A("Final temperature", 20 + 360000 / (1.2 * 4200), "°C", given=True, tol=0.6, ecf="20 + a1 / (1.2 * 4200)")], []),
    "specific-heat-capacity.p-calc-block": ([A("Specific heat capacity", 30000 / (0.8 * 42), "J/(kg °C)", tol=5)], [C("Energy = Pt = 50 × 600 = 30 000 J", eq="power", sub="50*600", value=30000), C("Uses c = ΔE ÷ (mΔθ): 30 000 ÷ (0.80 × 42)", eq="shc", sub=["30000/(0.8*42)", "30000/33.6"])]),
    "specific-heat-capacity.p-calc-mass": ([A("Mass", 1.0, "kg")], [C("Uses m = ΔE ÷ (cΔθ): 50 400 ÷ (4200 × 12)", eq="shc", sub=["50400/(4200*12)", "50400/50400"])]),
    "specific-heat-capacity.p-st-block-1": ([A("Energy supplied", 12000, "J")], [C("Uses E = Pt: 40 × 300", eq="power", sub="40*300")]),
    "specific-heat-capacity.p-st-block-2": ([A("Specific heat capacity", 12000 / 26, "J/(kg °C)", tol=3, ecf="p1 / 26")], [C("Δθ = 26 °C; uses c = ΔE ÷ (mΔθ): 12 000 ÷ (1.0 × 26)", eq="shc", value=26)]),
    "specific-heat-capacity.p-calc-mix": ([A("Final temperature", 44, "°C", given=True)], [C("Energy lost by hot water = energy gained by cold water: 0.20 × 4200 × (80 − T) = 0.30 × 4200 × (T − 20)", eq="shc"), C("Simplifies to 0.50T = 22", value=22)]),
    "specific-heat-capacity.p-calc-loss": ([A("Energy supplied", 12000, "J"), A("Energy lost", 1200, "J", ecf="a1 - 10800")], []),
    "specific-heat-capacity.p-calc-oil": ([A("Energy", 20000, "J")], [C("Uses ΔE = mcΔθ: 0.40 × 2000 × 25", eq="shc", sub=P(0.4, 2000, 25))]),
    "specific-heat-capacity.p-st-mix-2": ([A("Final temperature", 60, "°C", given=True)], [C("Simplifies to 0.30T = 18", value=18)]),
    # ---------- Unit 2: 2.3 Transfer of thermal energy ----------
    "thermal-radiation.p-calc-balance": ([A("Net rate of gaining energy", 150, "W"), A("Energy gained in 2.0 minutes", 18000, "J", ecf="a1 * 120")], []),
    "thermal-transfer-applications.p-calc-heater": ([A("Energy", 900000, "J")], [C("Uses E = Pt with t = 600 s: 1500 × 600", eq="power", sub="1500*600")]),
    "thermal-transfer-applications.p-calc-insulate": ([A("Energy saved", 4608000, "J")], [C("Reduction in power: 0.40 × 3200 = 1280 W", value=1280), C("Uses E = Pt with t = 3600 s", eq="power", value=3600)]),
    # ======================= IGCSE Chemistry =======================
    # ---------- 1.1 Solids, liquids and gases ----------
    "changes-of-state.p-calc-bromine": ([A("Range of temperatures", 66, "°C")], [C("Subtracts the melting point from the boiling point: 59 − (−7)", sub=["59-(-7)", "59+7"])]),
    "gas-volume.p-calc-syringe": ([A("Increase in volume", 5.5, "cm³")], [C("Subtracts the starting volume from the final volume: 45.5 − 40.0", sub="45.5-40")]),
    "gas-volume.p-st-tyre-3": ([A("Increase in temperature", 33, "°C")], []),
    "gas-volume.p-calc-per-degree": ([A("Average increase per °C", 6.2 / 30, "cm³/°C")], [C("Increase in volume = 66.2 − 60.0 = 6.2 cm³", value=6.2, sub="66.2-60")]),
    "gas-volume.p-st-syringe-data-1": ([A("Increase in volume", 6.1, "cm³")], [C("Subtracts: 36.1 − 30.0", sub="36.1-30")]),
    "heating-cooling-curves.p-calc-time-melt": ([A("Time to melt", 4, "min")], [C("Finds the flat part (66 °C from 3 to 7 minutes): 7 − 3", sub="7-3")]),
    "heating-cooling-curves.p-calc-rate-rise": ([A("Rate of temperature rise", 4.0, "°C/min", given=True)], [C("Rise in temperature = 60 − 24 = 36 °C", value=36, sub="60-24")]),
    "heating-cooling-curves.p-calc-cool-graph": ([A("Freezing point", 74, "°C", tol=1), A("Time to freeze", 6, "min", tol=0.5)], []),
    "heating-cooling-curves.p-st-unknown-y-2": ([A("Time to melt", 4, "min", tol=0.5)], []),
    # ---------- 1.2 Diffusion ----------
    "diffusion.p-calc-rate": ([A("Average rate of diffusion", 2.0, "cm/h", given=True)], [C("Uses rate = distance ÷ time: 6.0 ÷ 3.0", eq="rate", sub="6/3")]),
    "diffusion.p-calc-time": ([A("Time", 8.0, "min")], [C("Uses time = distance ÷ rate: 4.0 ÷ 0.50", sub="4/0.5")]),
    "diffusion.p-st-jelly-2": ([A("Average rate", 0.05, "cm/min", given=True)], [C("Uses rate = distance ÷ time: 0.5 ÷ 10", eq="rate", sub="0.5/10")]),
    "diffusion.p-calc-rate-cms": ([A("Average rate", 42 / 180, "cm/s", given=True)], [C("Converts 3.0 minutes to 180 s", value=180)]),
    "diffusion.p-st-plan-4": ([A("Average rate", 0.08, "cm/min", given=True)], []),
    "diffusion-and-mass.p-calc-mr-hcl": ([A("Mr of HCl", 36.5), A("Mr of HBr", 81)], []),
    "diffusion-and-mass.p-st-tube-2": ([A("Mr of ammonia", 17), A("Mr of hydrogen chloride", 36.5)], []),
    "diffusion-and-mass.p-calc-rates": ([A("Rate for ammonia", 59 / 4, "cm/min", given=True), A("Rate for hydrogen chloride", 41 / 4, "cm/min", given=True), A("How many times faster", 59 / 41, ecf="a1 / a2")], []),
    "diffusion-and-mass.p-calc-mr-compare": ([A("Mr of methane", 16), A("Mr of sulfur dioxide", 64), B("Which gas diffuses faster?", ["Methane", "Sulfur dioxide"], 0, ecf="a1 < a2 ? 0 : 1")], []),
    # ---------- 2.3 Isotopes (Extended): relative atomic mass from abundances ----------
    "isotopes.p-calc-ar-easy": ([A("Relative atomic mass", 7.0)], [C("Multiplies each mass by its abundance and adds: 6 × 50 + 8 × 50", sub=["6*50", "50*6", "8*50", "50*8"], value=700)]),
    "isotopes.p-calc-cl": ([A("Relative atomic mass", 35.5)], [C("Multiplies each mass by its abundance and adds: 35 × 75 + 37 × 25", sub=["35*75", "75*35", "37*25", "25*37"], value=3550)]),
    "isotopes.p-calc-b": ([A("Relative atomic mass", 10.8)], [C("Multiplies each mass by its abundance and adds: 10 × 20 + 11 × 80", sub=["10*20", "20*10", "11*80", "80*11"], value=1080)]),
    "isotopes.p-calc-mg": ([A("Relative atomic mass", 24.3)], [C("Multiplies each mass by its abundance and adds: 24 × 79 + 25 × 10 + 26 × 11", sub=["24*79", "79*24", "26*11", "11*26"], value=2432)]),
    "isotopes.p-st-copper-2": ([A("Relative atomic mass", 63.6)], [C("Multiplies each mass by its abundance and adds: 63 × 69 + 65 × 31", sub=["63*69", "69*63", "65*31", "31*65"], value=6362)]),
    "isotopes.p-st-silicon-2": ([A("Relative atomic mass", 28.1)], [C("Multiplies each mass by its abundance and adds: 28 × 92 + 29 × 5 + 30 × 3", sub=["28*92", "92*28", "30*3", "3*30"], value=2811)]),
    "isotopes.p-calc-abundance": ([A("Abundance of gallium-69", 60, "%")], [C("Sets up 69x + 71(100 − x) = 6980, so 2x = 120", sub=["7100-6980"], value=120)]),
    "diffusion-and-mass.p-st-gases-1": ([A("Mr of methane", 16), A("Mr of chlorine", 71)], []),
    # ======================= IGCSE Computer Science (sizes use 1024) =======================
    "storage-units.p-calc-64": ([A("File size", 4096, "bytes", given=True)], [C("Image size in bits: 64 × 64 × 8 = 32 768", value=32768, sub=P(64, 64, 8))]),
    "storage-units.p-calc-sound": ([A("File size", 1000, "KiB", given=True)], [C("Bits: 16 000 × 8 × 64 = 8 192 000", value=8192000, sub=P(16000, 8, 64)), C("Bytes: ÷ 8 = 1 024 000", value=1024000)]),
    "images.p-calc-mib": ([A("File size", 6, "MiB", given=True)], [C("Bits: 2048 × 1024 × 24 = 50 331 648", value=50331648, sub=P(2048, 1024, 24)), C("Bytes: ÷ 8 = 6 291 456", value=6291456)]),
    "storage-units.p-calc-song-mib": ([A("File size", 21168000 / 1024 / 1024, "MiB", given=True, tol=0.05)], [C("Bits: 44 100 × 16 × 240 (4 minutes = 240 s) = 169 344 000", value=169344000, sub=P(44100, 16, 240)), C("Bytes: ÷ 8 = 21 168 000", value=21168000)]),
    "images.p-calc-colours": ([A("Smallest colour depth", 8, "bits", given=True)], [C("2⁸ = 256 colours is enough (2⁷ = 128 is not)", value=256)]),
    "storage-units.p-st-music-1": ([A("File size", 7.8125, "MiB", given=True, tol=0.02)], [C("Bits: 32 000 × 16 × 128 = 65 536 000", value=65536000, sub=P(32000, 16, 128)), C("Bytes: ÷ 8 = 8 192 000", value=8192000)]),
    "storage-units.p-st-sprite-2": ([A("Total file size", 32, "KiB", given=True)], [C("One sprite: 32 × 32 × 4 = 4096 bits (512 bytes)", value=4096, sub=P(32, 32, 4)), C("All 64 sprites: 32 768 bytes", value=32768)]),
}

# ======================= IGCSE Physics Unit 3 (Waves) =======================
sind = lambda d: math.sin(math.radians(d))
asind = lambda x: math.degrees(math.asin(x))
DEG = "Math.asin({})*180/Math.PI"
S.update({
    # ---------- 3.1 General properties of waves ----------
    "wave-features.p-calc-speed": ([A("Wave speed", 2.0, "m/s")], [C("Uses v = fλ: 4.0 × 0.50", eq="wave", sub="4*0.5")]),
    "wave-features.p-calc-wavelength": ([A("Wavelength", 2.0, "m")], [C("Uses λ = v ÷ f: 340 ÷ 170", eq="wave", sub="340/170")]),
    "wave-features.p-calc-frequency": ([A("Frequency", 5.0, "Hz")], [C("Uses f = v ÷ λ: 1.5 ÷ 0.30", eq="wave", sub="1.5/0.3")]),
    "wave-features.p-st-harbour-3": ([A("Wave speed", 6.0, "m/s", ecf="p1 * p2")], [C("Uses v = fλ: 3.0 × 2.0", eq="wave", sub="3*2")]),
    "wave-features.p-calc-ripple": ([A("Wavelength", 0.015, "m")], [C("Uses λ = v ÷ f: 0.18 ÷ 12", eq="wave", sub="0.18/12")]),
    "wave-features.p-calc-radio": ([A("Wavelength", 3.0e8 / 96e6, "m")], [C("Uses λ = v ÷ f with f = 96 × 10⁶ Hz", eq="wave", sub=["3e8/96e6", "3e8/(96e6)", "3e8/9.6e7", "300000000/96000000"])]),
    "wave-features.p-calc-time": ([A("Frequency", 0.40, "Hz"), A("Time between crests", 2.5, "s", ecf="1 / a1")], []),
    "wave-features.p-st-tank-calc-1": ([A("Wavelength", 0.015, "m", given=True)], [C("Divides 9.0 cm by 6 wavelengths: 1.5 cm", sub="9/6", value=1.5)]),
    "wave-features.p-st-tank-calc-2": ([A("Wave speed", 0.12, "m/s", ecf="8 * p1")], [C("Uses v = fλ: 8.0 × 0.015", eq="wave", sub="8*0.015")]),
    "wave-features.p-calc-light": ([A("Wavelength", 3.0e8 / 4.3e14, "m")], [C("Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 4.3 × 10¹⁴", eq="wave", sub="3e8/4.3e14")]),
    "wave-features.p-calc-deep-shallow": ([A("Wavelength in deep water", 0.025, "m"), A("Speed in shallow water", 0.16, "m/s")], [C("Keeps f = 10 Hz in the shallow water: 10 × 0.016", sub=["10*0.016", "10*1.6"])]),
    "wave-features.p-calc-crests": ([A("Wave speed", 4.8, "m/s")], [C("Frequency = 24 ÷ 60 = 0.40 Hz", sub="24/60", value=0.4), C("Uses v = fλ: 0.40 × 12", eq="wave", sub="0.4*12")]),
    "wave-features.p-st-wave-graph-3": ([A("Frequency", 0.40, "Hz", ecf="0.8 / p2")], [C("Uses f = v ÷ λ: 0.80 ÷ 2.0", eq="wave", sub="0.8/2")]),
    "wave-features.p-st-wave-graph-4": ([A("New wavelength", 1.5, "m", ecf="0.6 / p3")], [C("Keeps the same frequency: 0.60 ÷ 0.40", sub="0.6/0.4")]),
    "transverse-longitudinal.p-st-earthquake-3": ([A("Wavelength", 3000, "m")], [C("Uses λ = v ÷ f: 6000 ÷ 2.0", eq="wave", sub=["6000/2", "6/2"])]),
    "transverse-longitudinal.p-st-sound-slinky-2": ([A("Wavelength", 0.50, "m")], [C("Uses λ = v ÷ f: 340 ÷ 680", eq="wave", sub="340/680")]),
    "wave-behaviour.p-st-tank-all-1": ([A("Speed in the deep part", 0.20, "m/s")], [C("Uses v = fλ: 10 × 0.020", eq="wave", sub=["10*0.02", "10*2"])]),
    "wave-behaviour.p-st-tank-all-2": ([A("Wavelength in the shallow part", 0.012, "m", ecf="0.12 / 10")], [C("Keeps f = 10 Hz: 0.12 ÷ 10", sub="0.12/10")]),
    # ---------- 3.2 Light ----------
    "reflection.p-calc-between": ([A("Angle of reflection", 25, "°"), A("Angle between the rays", 50, "°", ecf="2 * a1")], []),
    "reflection.p-calc-image-dist": ([A("Distance from girl to image", 6.0, "m")], [C("The image is 3.0 m behind the mirror: 3.0 + 3.0", sub=["3+3", "2*3"])]),
    "reflection.p-st-dressing-2": ([A("Distance from girl to image", 2.4, "m", ecf="2 * p1")], []),
    "reflection.p-calc-angles": ([A("Angle of incidence", 70, "°"), A("Angle of reflection", 70, "°", ecf="a1"), A("Angle between the rays", 140, "°", ecf="2 * a2")], []),
    "reflection.p-calc-two-mirrors": ([A("Angle of incidence at the second mirror", 60, "°"), B("Direction of the ray leaving the second mirror", ["Parallel to the original ray, travelling the opposite way", "At 90° to the original ray", "In the same direction as the original ray, along the same line"], 0)], [C("Angle between the reflected ray and the first mirror: 90° − 30° = 60°", sub="90-30")]),
    "refraction.p-calc-n-easy": ([A("Refractive index", sind(30) / sind(19))], [C("Uses n = sin i ÷ sin r: sin 30° ÷ sin 19°", eq="snell", value=sind(19))]),
    "refraction.p-calc-n": ([A("Refractive index", sind(45) / sind(28))], [C("Uses n = sin i ÷ sin r: sin 45° ÷ sin 28°", eq="snell", value=sind(28))]),
    "refraction.p-calc-speed": ([A("Speed of light in the plastic", 3.0e8 / 1.6, "m/s")], [C("Divides the speed in air by n: 3.0 × 10⁸ ÷ 1.6", eq="nspeed", sub="3e8/1.6")]),
    "refraction.p-st-pool-2": ([A("Angle of refraction", asind(1.33 * 0.5), "°")], [C("sin r = 1.33 × sin 30° = 0.665", eq="snell", value=0.665)]),
    "refraction.p-calc-r-60": ([A("Angle of refraction", asind(sind(55) / 1.52), "°")], [C("Uses sin r = sin i ÷ n", eq="snell"), C("sin r = 0.819 ÷ 1.52 = 0.539", value=sind(55) / 1.52)]),
    "refraction.p-calc-speed-n": ([A("Refractive index", 3.0 / 1.24), A("Critical angle", asind(1.24 / 3.0), "°", ecf=DEG.format("1 / a1"))], [C("sin c = 1 ÷ n = 0.413", eq="critical", value=1.24 / 3.0)]),
    "refraction.p-st-snell-2": ([A("Refractive index", sind(49) / sind(30))], [C("Uses n = sin 49° ÷ sin 30° (the larger angle is in air)", eq="snell", value=sind(49))]),
    "refraction.p-st-snell-3": ([A("Critical angle", asind(sind(30) / sind(49)), "°", ecf=DEG.format("1 / p2"))], [C("Uses sin c = 1 ÷ n", eq="critical", value=sind(30) / sind(49))]),
    "total-internal-reflection.p-calc-c-easy": ([A("Critical angle", asind(1 / 1.5), "°")], [C("Uses sin c = 1 ÷ n = 1 ÷ 1.5 = 0.667", eq="critical", value=1 / 1.5)]),
    "total-internal-reflection.p-calc-c-water": ([A("Critical angle", asind(1 / 1.33), "°")], [C("Uses sin c = 1 ÷ n = 1 ÷ 1.33 = 0.752", eq="critical", value=1 / 1.33)]),
    "total-internal-reflection.p-st-fibre-1": ([A("Critical angle", asind(1 / 1.5), "°")], [C("Uses sin c = 1 ÷ n = 1 ÷ 1.5 = 0.667", eq="critical", value=1 / 1.5)]),
    "total-internal-reflection.p-calc-n-from-c": ([A("Refractive index", 1 / sind(40))], [C("Uses n = 1 ÷ sin c: 1 ÷ sin 40° = 1 ÷ 0.643", eq="critical", value=sind(40))]),
    # ---------- 3.3 Electromagnetic spectrum ----------
    "em-spectrum.p-calc-radio": ([A("Wavelength", 300, "m")], [C("Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 1.0 × 10⁶", eq="wave", sub="3e8/1e6")]),
    "em-spectrum.p-calc-micro-f": ([A("Frequency", 1.0e10, "Hz")], [C("Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 0.030", eq="wave", sub="3e8/0.03")]),
    "em-spectrum.p-calc-micro-wl": ([A("Wavelength", 3.0e8 / 1.8e9, "m")], [C("Uses λ = v ÷ f with f = 1.8 × 10⁹ Hz", eq="wave", sub=["3e8/1.8e9", "300000000/1800000000"])]),
    "em-spectrum.p-calc-uv-f": ([A("Frequency", 1.0e15, "Hz")], [C("Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 3.0 × 10⁻⁷", eq="wave", sub="3e8/3e-7")]),
    "em-spectrum.p-st-phone-2": ([A("Wavelength", 1 / 3, "m")], [C("Uses λ = v ÷ f with f = 9.0 × 10⁸ Hz", eq="wave", sub=["3e8/9e8", "3e8/900e6", "300000000/900000000"])]),
    "em-spectrum.p-calc-gamma": ([A("Wavelength", 1.0e-12, "m")], [C("Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 3.0 × 10²⁰", eq="wave", sub="3e8/3e20")]),
    "em-spectrum.p-st-spectrum-calc-1": ([A("Frequency", 3.0e18, "Hz")], [C("Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 1.0 × 10⁻¹⁰", eq="wave", sub="3e8/1e-10")]),
    "communication.p-calc-delay": ([A("Time taken", 0.24, "s")], [C("Total distance up and down: 72 000 km = 7.2 × 10⁷ m", value=7.2e7), C("Uses time = distance ÷ speed with 3.0 × 10⁸ m/s", eq="speed", sub=["7.2e7/3e8", "72000000/300000000"])]),
    # ---------- 3.4 Sound ----------
    "sound-waves.p-calc-speed": ([A("Speed of sound", 340, "m/s")], [C("Uses speed = distance ÷ time: 1020 ÷ 3.0", eq="speed", sub="1020/3")]),
    "sound-waves.p-calc-thunder": ([A("Distance", 1700, "m")], [C("Uses distance = speed × time: 340 × 5.0", eq="speed", sub="340*5")]),
    "sound-waves.p-calc-echo": ([A("Speed of sound", 340, "m/s")], [C("Doubles the distance for the echo: 2 × 85 = 170 m", value=170)]),
    "sound-waves.p-st-cricket-1": ([A("Speed of sound", 340, "m/s")], [C("Uses speed = distance ÷ time: 170 ÷ 0.50", eq="speed", sub="170/0.5")]),
    "sound-waves.p-calc-stadium": ([A("Length of the field", 204, "m")], [C("Uses distance = speed × time: 340 × 0.60", eq="speed", sub="340*0.6")]),
    "sound-waves.p-calc-wl": ([A("Wavelength", 340 / 512, "m")], [C("Uses λ = v ÷ f: 340 ÷ 512", eq="wave", sub="340/512")]),
    "sound-waves.p-st-field-2": ([A("Speed of sound", 300 / 0.88, "m/s")], [C("Uses speed = distance ÷ time: 300 ÷ 0.88", eq="speed", sub="300/0.88")]),
    "sound-waves.p-calc-rail": ([A("Time through the steel", 680 / 5100, "s"), A("Time through the air", 2.0, "s"), A("Time between the sounds", 2.0 - 680 / 5100, "s", ecf="a2 - a1")], []),
    "sound-waves.p-calc-claps": ([A("Speed of sound", 330, "m/s")], [C("Time for one echo: 12.0 ÷ 30 = 0.40 s", sub="12/30", value=0.4), C("Distance for one echo: 2 × 66 = 132 m", value=132)]),
    "sound-waves.p-st-two-sounds-1": ([A("Distance to the lightning", 1530, "m")], [C("Uses distance = speed × time: 340 × 4.5", eq="speed", sub="340*4.5")]),
    "sound-properties.p-calc-sonar": ([A("Depth of the fish", 150, "m")], [C("Distance travelled = 1500 × 0.20 = 300 m", sub="1500*0.2", value=300), C("Halves it: the pulse goes there and back", sub="300/2")]),
    "sound-properties.p-st-ship-2": ([A("Depth of the sea", 300, "m")], [C("Distance travelled = 1500 × 0.40 = 600 m", sub="1500*0.4", value=600), C("Halves it: the pulse goes there and back", sub="600/2")]),
    "sound-properties.p-calc-bat": ([A("Wavelength", 340 / 50000, "m"), A("Distance to the wall", 5.1, "m")], [C("Distance there and back = 340 × 0.030 = 10.2 m", sub="340*0.03", value=10.2)]),
    "sound-properties.p-st-ndt-1": ([A("Time there and back", 1.6e-4, "s")], []),
    "sound-properties.p-st-ndt-2": ([A("Depth of the crack", 0.15, "m")], [C("Distance there and back = 5000 × 60 × 10⁻⁶ = 0.30 m", value=0.30)]),
    "sound-properties.p-st-hearing-2": ([A("Wavelength", 0.034, "m")], [C("Uses λ = v ÷ f: 340 ÷ 10 000", eq="wave", sub="340/10000")]),
})

# ======================= IGCSE Physics Unit 4 (Electricity and magnetism) =======================
FUSES = ["3 A", "5 A", "13 A"]
S.update({
    # ---------- 4.2 Electrical quantities ----------
    "electric-current.p-st-meters-3": ([A("Resistance", 12, "Ω")], [C("Uses R = V ÷ I: 3.0 ÷ 0.25", eq="ohm", sub="3/0.25")]),
    "electric-current.p-calc-q": ([A("Charge", 60, "C")], [C("Uses Q = It with t = 150 s", eq="charge", sub=["0.4*150", "0.40*150"])]),
    "electric-current.p-calc-electrons": ([A("Charge", 1.6, "C"), A("Number of electrons", 1.0e19, ecf="a1 / 1.6e-19")], [C("Uses Q = It: 0.32 × 5.0", eq="charge", sub="0.32*5")]),
    "electric-current.p-st-charge-flow-1": ([A("Charge", 1800, "C")], [C("Uses Q = It with t = 2.0 × 3600 = 7200 s", eq="charge", sub="0.25*7200")]),
    "electric-current.p-st-charge-flow-2": ([A("Energy", 6660, "J", ecf="3.7 * p1")], [C("Uses W = EQ: 3.7 × 1800", eq="wq", sub="3.7*1800")]),
    "emf-pd.p-calc-pd": ([A("Potential difference", 15, "V")], [C("Uses V = W ÷ Q: 450 ÷ 30", eq="wq", sub="450/30")]),
    "emf-pd.p-st-battery-1": ([A("Charge", 6000, "C")], [C("Uses Q = It with t = 1200 s", eq="charge", sub="5*1200")]),
    "emf-pd.p-st-battery-2": ([A("Work done", 72000, "J", ecf="12 * p1")], [C("Uses W = EQ: 12 × 6000", eq="wq", sub="12*6000")]),
    "resistance.p-calc-r": ([A("Resistance", 20, "Ω")], [C("Uses R = V ÷ I: 6.0 ÷ 0.30", eq="ohm", sub="6/0.3")]),
    "resistance.p-calc-v": ([A("Potential difference", 12, "V")], [C("Uses V = IR: 2.0 × 6.0", eq="ohm", sub="2*6")]),
    "resistance.p-st-measure-1": ([A("Resistance", 15, "Ω")], [C("Uses R = V ÷ I: 3.0 ÷ 0.20", eq="ohm", sub="3/0.2")]),
    "resistance.p-calc-wire": ([A("Resistance", 6.0, "Ω")], [C("Scales R with length: 2.4 × 2.5", sub="2.4*2.5")]),
    "resistance.p-st-wires-2": ([A("Resistance", 1.4, "Ω")], [C("Halves 2.8 Ω because the area is doubled", sub="2.8/2")]),
    "resistance.p-calc-r-wire": ([A("Resistance", 3.0, "Ω")], [C("Length × 2.5 gives 9.0 Ω", value=9.0, sub="3.6*2.5"), C("Area × 3 divides R by 3", sub="9/3")]),
    "resistance.p-st-lamp-graph-1": ([A("Resistance at 1.0 V", 10, "Ω"), A("Resistance at 6.0 V", 24, "Ω")], []),
    "electrical-energy.p-calc-power": ([A("Power", 1150, "W")], [C("Uses P = IV: 5.0 × 230", eq="pvi", sub="5*230")]),
    "electrical-energy.p-calc-kwh-cost": ([A("Energy", 6.0, "kW h"), A("Cost", 120, "cents", ecf="20 * a1")], [C("Energy = 1.5 kW × 4.0 h", eq="kwh", sub="1.5*4")]),
    "electrical-energy.p-st-kettle-1": ([A("Current", 10, "A")], [C("Uses I = P ÷ V: 2300 ÷ 230", eq="pvi", sub="2300/230")]),
    "electrical-energy.p-st-kettle-2": ([A("Energy", 0.23, "kW h")], [C("Energy = 2.3 kW × 0.1 h", eq="kwh", sub="2.3*0.1")]),
    "electrical-energy.p-calc-energy": ([A("Energy", 3240, "J")], [C("Uses E = IVt with t = 1800 s", eq="eivt", sub=P(0.2, 9, 1800))]),
    "electrical-energy.p-st-bill-1": ([A("Energy", 1.5, "kW h")], [C("Energy = 3.0 kW × 0.50 h", eq="kwh", sub="3*0.5")]),
    "electrical-energy.p-st-bill-2": ([A("Cost", 1125, "cents", ecf="30 * 25 * p1")], [C("Energy for 30 days = 45 kW h", value=45)]),
    "electrical-energy.p-st-bill-3": ([A("Current", 3000 / 230, "A")], [C("Uses I = P ÷ V: 3000 ÷ 230", eq="pvi", sub="3000/230")]),
    "electrical-energy.p-calc-cost-mix": ([A("Cost", 4.65 * 22, "cents")], [C("Washing machine: 2.5 kW × 1.5 h = 3.75 kW h", value=3.75), C("Television: 0.15 kW × 6.0 h = 0.90 kW h (total 4.65 kW h)", value=4.65)]),
    "electrical-energy.p-calc-time": ([A("Current", 2000 / 230, "A"), A("Time", 180, "s")], [C("Uses t = E ÷ P: 360 000 ÷ 2000", eq="power", sub="360000/2000")]),
    "electrical-energy.p-st-heater-1": ([A("Current", 10, "A")], [C("Uses I = V ÷ R: 230 ÷ 23", eq="ohm", sub="230/23")]),
    "electrical-energy.p-st-heater-2": ([A("Power", 2300, "W", ecf="230 * p1")], [C("Uses P = IV: 10 × 230", eq="pvi", sub="10*230")]),
    "electrical-energy.p-st-heater-3": ([A("Cost", 230, "cents", ecf="p2 / 1000 * 5 * 20")], [C("Energy = 2.3 kW × 5.0 h = 11.5 kW h", value=11.5)]),
    # ---------- 4.3 Electric circuits ----------
    "series-circuits.p-calc-total-r": ([A("Combined resistance", 12, "Ω"), A("Current", 0.50, "A", ecf="6 / a1")], []),
    "series-circuits.p-calc-emf": ([A("Current", 0.50, "A")], [C("Total e.m.f. = 4 × 1.5 = 6.0 V", value=6.0)]),
    "series-circuits.p-calc-three-r": ([A("Current", 0.20, "A")], [C("Total resistance = 10 + 20 + 30 = 60 Ω", eq="seriesr", value=60)]),
    "series-circuits.p-st-fairy-2": ([A("p.d. across each light", 11.5, "V")], [C("Shares 230 V equally between 20 lights", sub="230/20")]),
    "series-circuits.p-st-ser-calc-1": ([A("Total resistance", 6.0, "Ω")], []),
    "series-circuits.p-st-ser-calc-2": ([A("Current", 2.0, "A", ecf="12 / p1")], [C("Uses I = V ÷ R: 12 ÷ 6.0", eq="ohm", sub="12/6")]),
    "series-circuits.p-st-ser-calc-3": ([A("p.d. across 2.0 Ω", 4.0, "V", ecf="2 * p2"), A("p.d. across 4.0 Ω", 8.0, "V", ecf="4 * p2")], []),
    "series-circuits.p-st-cells-lamps-1": ([A("Total e.m.f.", 1.5, "V")], []),
    "series-circuits.p-st-cells-lamps-3": ([A("Current", 0.15, "A", ecf="p1 / 10")], [C("Total resistance = 5.0 + 5.0 = 10 Ω", value=10)]),
    "series-circuits.p-st-cells-lamps-4": ([A("New current", 0.45, "A")], []),
    "parallel-circuits.p-st-lamps-2": ([A("Current from the battery", 1.0, "A")], []),
    "parallel-circuits.p-calc-par-r": ([A("Combined resistance", 2.0, "Ω")], [C("Uses 1/R = 1/6.0 + 1/3.0 = 0.50", eq="parallelr", value=0.5)]),
    "parallel-circuits.p-calc-branch": ([A("Current in 6.0 Ω", 2.0, "A"), A("Current in 12 Ω", 1.0, "A"), A("Current from the supply", 3.0, "A", ecf="a1 + a2")], []),
    "parallel-circuits.p-st-par-calc-2": ([A("Current in 3.0 Ω", 2.0, "A"), A("Current in 6.0 Ω", 1.0, "A")], []),
    "parallel-circuits.p-st-par-calc-3": ([A("Current from the battery", 3.0, "A", ecf="p2 + 1")], []),
    "parallel-circuits.p-st-par-calc-4": ([A("Combined resistance", 2.0, "Ω")], [C("Uses 1/R = 1/3.0 + 1/6.0 = 0.50", eq="parallelr", value=0.5)]),
    "parallel-circuits.p-calc-mixed": ([A("Total resistance", 6.0, "Ω"), A("Current", 2.0, "A", ecf="12 / a1")], [C("Parallel pair: 1/R = 1/6.0 + 1/3.0, so 2.0 Ω", eq="parallelr", value=2.0)]),
    "parallel-circuits.p-calc-branch-r": ([A("Current in the other resistor", 0.50, "A"), A("Resistance", 12, "Ω", ecf="6 / a1")], [C("Current in the 6.0 Ω resistor = 6.0 ÷ 6.0 = 1.0 A", sub="6/6", value=1.0)]),
    "parallel-circuits.p-st-mixed-1": ([A("Resistance of the pair", 2.0, "Ω")], []),
    "parallel-circuits.p-st-mixed-2": ([A("Total resistance", 4.0, "Ω", ecf="p1 + 2"), A("Current", 3.0, "A", ecf="12 / a1")], []),
    "parallel-circuits.p-st-mixed-3": ([A("p.d. across the pair", 6.0, "V", ecf="p2 * p1"), A("Current in each 4.0 Ω", 1.5, "A", ecf="a1 / 4")], []),
    "potential-dividers.p-calc-divider": ([A("p.d. across 8.0 kΩ", 8.0, "V")], [C("Shares 10 V in the ratio 2 : 8 (8/10 of 10 V)", eq="divider", sub=["8/10*10", "8/10"])]),
    "potential-dividers.p-st-night-light-1": ([A("Output p.d.", 1.0, "V")], [C("LDR's share is 2.0/12 of 6.0 V", eq="divider", sub=["2/12*6", "2/12"])]),
    "potential-dividers.p-st-night-light-2": ([A("Output p.d.", 5.0, "V")], [C("LDR's share is 50/60 of 6.0 V", eq="divider", sub=["50/60*6", "50/60"])]),
    "potential-dividers.p-calc-find-r": ([A("Resistance of the thermistor", 6.0, "kΩ")], [C("The 12 kΩ resistor has 9.0 − 3.0 = 6.0 V across it", eq="divider", sub="9-3")]),
    "potential-dividers.p-st-alarm-div-2": ([A("Resistance of the thermistor", 10, "kΩ")], [C("The fixed resistor has 6.0 − 4.0 = 2.0 V across it", eq="divider", sub="6-4")]),
    # ---------- 4.4 Electrical safety ----------
    "fuses-earthing.p-calc-current": ([A("Current", 3.0, "A")], [C("Uses I = P ÷ V: 690 ÷ 230", eq="pvi", sub="690/230")]),
    "fuses-earthing.p-st-kettle-1": ([A("Normal current", 10, "A")], [C("Uses I = P ÷ V: 2300 ÷ 230", eq="pvi", sub="2300/230")]),
    "fuses-earthing.p-calc-fuse": ([A("Normal current", 1000 / 230, "A"), B("Fuse", FUSES, 1, ecf="a1 < 3 ? 0 : a1 < 5 ? 1 : 2")], [C("Uses I = P ÷ V: 1000 ÷ 230", eq="pvi", sub="1000/230")]),
    "fuses-earthing.p-st-toaster-1": ([A("Normal current", 4.0, "A")], [C("Uses I = P ÷ V: 920 ÷ 230", eq="pvi", sub="920/230")]),
    "fuses-earthing.p-calc-two": ([A("Total current", 4000 / 230, "A"), B("Would a 13 A fuse blow?", ["Yes", "No"], 0, ecf="a1 > 13 ? 0 : 1")], [C("Total power 4000 W; I = 4000 ÷ 230", eq="pvi", sub="4000/230")]),
    "mains-hazards.p-st-extension-1": ([A("Total current", 5200 / 230, "A")], [C("Total power 5200 W; I = 5200 ÷ 230", eq="pvi", sub="5200/230")]),
    # ---------- 4.5 Electromagnetic effects ----------
    "transformers.p-calc-vs": ([A("Secondary voltage", 11.5, "V")], [C("Uses Vₚ ÷ Vₛ = Nₚ ÷ Nₛ: 230 × 50 ÷ 1000", eq="turns", sub=P(230, 50) + ["230*50/1000", "230/20"])]),
    "transformers.p-calc-ns": ([A("Secondary turns", 200)], [C("Uses Nₛ = Nₚ × Vₛ ÷ Vₚ: 4000 × 12 ÷ 240", eq="turns", sub=["4000*12/240", "4000/20"])]),
    "transformers.p-calc-vp": ([A("Primary voltage", 240, "V")], [C("Uses Vₚ = Vₛ × Nₚ ÷ Nₛ: 6.0 × 1200 ÷ 30", eq="turns", sub=["6*1200/30", "6*40"])]),
    "transformers.p-st-charger-2": ([A("Secondary turns", 50)], [C("Uses Nₛ = Nₚ × Vₛ ÷ Vₚ: 2300 × 5.0 ÷ 230", eq="turns", sub=["2300*5/230", "2300/46"])]),
    "transformers.p-calc-is": ([A("Output current", 10, "A")], [C("Uses IₚVₚ = IₛVₛ: 0.50 × 240 ÷ 12", eq="ivpower", sub=["0.5*240/12", "120/12"])]),
    "transformers.p-calc-loss": ([A("Power lost", 160000, "W")], [C("Uses P = I²R: 200² × 4.0", eq="i2r", sub=["200^2*4", "40000*4"])]),
    "transformers.p-calc-up": ([A("Output voltage", 500000, "V")], [C("Uses Vₛ = Vₚ × Nₛ ÷ Nₚ: 25 000 × 4000 ÷ 200", eq="turns", sub=["25000*4000/200", "25000*20", "25*20"])]),
    "transformers.p-st-grid-1": ([A("Current", 2000, "A")], [C("Uses I = P ÷ V: 50 000 000 ÷ 25 000", eq="pvi", sub="50000000/25000")]),
    "transformers.p-st-grid-2": ([A("Power lost", 8.0e6, "W", ecf="p1 * p1 * 2")], [C("Uses P = I²R: 2000² × 2.0", eq="i2r", sub=["2000^2*2", "4000000*2"])]),
    "transformers.p-st-grid-3": ([A("New current", 125, "A"), B("Why the loss is much less", ["The loss depends on I², so 16 times less current gives 256 times less loss", "The loss depends on the voltage, so it rises", "The loss stays the same because the power is the same"], 0)], []),
    "transformers.p-calc-full": ([A("Current in the lamp", 4.0, "A"), A("Current in the primary", 0.20, "A")], [C("Uses I = P ÷ V for the lamp: 46 ÷ 11.5", eq="pvi", sub="46/11.5")]),
    "transformers.p-calc-transmit": ([A("Current", 50, "A"), A("Power lost", 12500, "W", ecf="a1 * a1 * 5")], [C("Uses I = P ÷ V: 20 000 000 ÷ 400 000", eq="pvi", sub="20000000/400000")]),
    "transformers.p-calc-turns-two": ([A("Input voltage", 230, "V"), A("Secondary turns", 150)], [C("Uses Vₚ = Vₛ × Nₚ ÷ Nₛ: 11.5 × 20", eq="turns", sub="11.5*20")]),
    "transformers.p-st-adapter-1": ([A("Turns ratio", 11.5)], []),
    "transformers.p-st-adapter-2": ([A("Primary current", 60 / 230, "A")], [C("Uses IₚVₚ = IₛVₛ: 3.0 × 20 ÷ 230", eq="ivpower", sub=["3*20/230", "60/230"])]),
})

# ======================= IGCSE Physics Units 5–6 (Nuclear and space physics) =======================
YEAR = 365 * 24 * 3600
S.update({
    # ---------- 5.1 The nuclear model of the atom ----------
    "nucleus.p-calc-neutrons": ([A("Neutrons", 30)], []),
    "nucleus.p-calc-electrons": ([A("Electrons", 8)], []),
    "nucleus.p-calc-all": ([A("Protons", 19), A("Neutrons", 20), A("Electrons", 19)], []),
    "nucleus.p-st-lithium-2": ([A("Neutrons", 4)], []),
    "nucleus.p-calc-ion": ([A("Electrons", 10), A("Neutrons", 14)], []),
    "nucleus.p-calc-isotopes": ([A("Nucleon number of the heaviest", 18), A("Nucleon number of the lightest", 16)], []),
    "nucleus.p-calc-two-ions": ([A("Electrons", 18), A("Neutrons", 16)], []),
    "fission-fusion.p-calc-balance": ([A("A", 1), A("Z", 0)], []),
    "fission-fusion.p-st-fission-1": ([A("x", 3)], []),
    "fission-fusion.p-calc-fission": ([A("A", 97), B("Do the proton numbers balance?", ["Yes: 92 = 55 + 37", "No"], 0)], []),
    "fission-fusion.p-calc-fusion-he": ([A("A", 1), A("Z", 1)], []),
    # ---------- 5.2 Radioactivity ----------
    "background-radiation.p-calc-rate": ([A("Count rate", 300, "counts/minute")], []),
    "background-radiation.p-st-bg-1": ([A("Background count rate", 30, "counts/minute")], []),
    "background-radiation.p-calc-corrected": ([A("Corrected count rate", 575, "counts/minute")], [C("Measured count rate = 1800 ÷ 3.0 = 600 counts/minute", sub="1800/3", value=600)]),
    "background-radiation.p-calc-bg-total": ([A("Corrected count rate", 450, "counts/minute")], [C("Measured = 4800 ÷ 10 = 480 counts/minute", sub="4800/10", value=480), C("Background = 240 ÷ 8.0 = 30 counts/minute", sub="240/8", value=30)]),
    "nuclear-emissions.p-st-absorb-2": ([A("Corrected count rate due to β", 280, "counts/minute")], []),
    "half-life.p-calc-left": ([A("Nuclei left", 1000)], [C("9 hours is 3 half-lives (8000 → 4000 → 2000)", value=4000)]),
    "half-life.p-calc-hl": ([A("Half-life", 5, "days")], [C("600 → 300 → 150 is 2 half-lives", value=300)]),
    "half-life.p-calc-fraction": ([A("Fraction left", 1 / 8)], [C("6 years is 3 half-lives", sub="6/2", value=3)]),
    "half-life.p-st-sample-1": ([A("Nuclei left", 400)], [C("8 days is 2 half-lives (1600 → 800)", value=800)]),
    "half-life.p-st-sample-2": ([A("Time", 12, "days")], []),
    "half-life.p-calc-time": ([A("Time", 20, "minutes")], [C("960 → 480 → 240 → 120 → 60 is 4 half-lives", value=4)]),
    "half-life.p-calc-mass": ([A("Mass left", 2.0, "g")], [C("10 days is 5 half-lives", sub="10/2", value=5)]),
    "half-life.p-st-curve-3": ([A("Count rate", 25, "counts/minute")], [C("30 hours is 5 half-lives", sub="30/6", value=5)]),
    "half-life.p-calc-bg-hl": ([A("Half-life", 12, "minutes")], [C("Corrected start: 335 − 15 = 320", sub="335-15", value=320), C("Corrected end: 95 − 15 = 80", sub="95-15", value=80)]),
    "half-life.p-calc-age": ([A("Age", 3.9e9, "years")], [C("1/8 left means 3 half-lives", value=3)]),
    "half-life.p-st-bg-half-1": ([A("Corrected count rate at 0 min", 360, "counts/minute"), A("Corrected count rate at 8 min", 90, "counts/minute")], []),
    "radiation-uses.p-st-tracer-3": ([A("Fraction left", 1 / 16)], []),
    "radiation-uses.p-st-sterilise-3": ([A("Fraction left", 1 / 16)], [C("21.2 ÷ 5.3 = 4 half-lives", sub="21.2/5.3", value=4)]),
    "radioactive-decay.p-calc-alpha": ([A("Nucleon number", 234), A("Proton number", 90)], []),
    "radioactive-decay.p-calc-chain": ([A("Nucleon number", 228), A("Proton number", 90)], [C("After the α-decay: A = 228, Z = 88", value=88)]),
    # ---------- 6.1 The Earth and the Solar System ----------
    "earth-moon.p-calc-v-earth": ([A("Average orbital speed", 2 * math.pi * 1.5e11 / YEAR, "m/s")], [C("T = 365 × 24 × 3600 = 3.15 × 10⁷ s", value=YEAR), C("Uses v = 2πr ÷ T", eq="orbit")]),
    "earth-moon.p-st-moon-3": ([A("Average orbital speed", 2 * math.pi * 3.8e8 / 2.4e6, "m/s")], [C("Uses v = 2πr ÷ T", eq="orbit")]),
    "earth-moon.p-calc-v-mars": ([A("Average orbital speed", 2 * math.pi * 2.3e11 / (687 * 86400) / 1000, "km/s", given=True)], [C("T = 687 × 24 × 3600 = 5.94 × 10⁷ s", value=687 * 86400), C("Uses v = 2πr ÷ T", eq="orbit")]),
    "earth-moon.p-calc-period": ([A("Orbital period", 2 * math.pi * 4.2e7 / 3.1e3 / 3600, "hours", given=True)], [C("Uses T = 2πr ÷ v", eq="orbit"), C("T = 8.5 × 10⁴ s", value=2 * math.pi * 4.2e7 / 3.1e3)]),
    "earth-moon.p-st-satellite-1": ([A("Average orbital speed", 2 * math.pi * 4.2e7 / 86400, "m/s")], [C("T = 24 × 3600 = 86 400 s", value=86400), C("Uses v = 2πr ÷ T", eq="orbit")]),
    "gravity-orbits.p-calc-light-sun": ([A("Time", 500, "s")], [C("Uses time = distance ÷ speed", eq="speed", sub="1.5e11/3e8")]),
    "gravity-orbits.p-calc-light-moon": ([A("Time", 3.8e8 / 3e8, "s")], [C("Uses time = distance ÷ speed", eq="speed", sub="3.8e8/3e8")]),
    "gravity-orbits.p-calc-weight": ([A("Weight", 259, "N")], [C("Uses W = mg: 70 × 3.7", eq="weight", sub="70*3.7")]),
    "gravity-orbits.p-st-orbit-3": ([A("Time", 500, "s")], [C("Uses time = distance ÷ speed", eq="speed", sub="1.5e11/3e8")]),
    "gravity-orbits.p-calc-light-jupiter": ([A("Time", 7.8e11 / 3e8 / 60, "minutes", given=True)], [C("t = 7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s", eq="speed", value=2600)]),
    "gravity-orbits.p-calc-weight-jupiter": ([A("Weight on Jupiter", 11500, "N")], [C("Mass = 4900 ÷ 9.8 = 500 kg", eq="weight", value=500)]),
    "gravity-orbits.p-calc-light-saturn": ([A("Time for the reply", 8000, "s")], [C("One way: 1.2 × 10¹² ÷ 3.0 × 10⁸ = 4000 s", eq="speed", value=4000)]),
    "gravity-orbits.p-st-data-3": ([A("Weight", 550, "N")], [C("Uses W = mg: 50 × 11", eq="weight", sub="50*11")]),
    "gravity-orbits.p-st-data-4": ([A("Time", 15000, "s")], [C("Uses time = distance ÷ speed with 4.5 × 10¹² m", eq="speed", sub="4.5e12/3e8")]),
    # ---------- 6.2 Stars and the Universe ----------
    "sun-stars.p-calc-light-years": ([A("Time", 8.6, "years")], []),
    "sun-stars.p-calc-ly-m": ([A("Distance", 3.8e16, "m")], [C("Multiplies 4.0 by 9.5 × 10¹⁵", sub="4*9.5e15")]),
    "sun-stars.p-calc-ly": ([A("One light-year", 3.0e8 * YEAR, "m")], [C("One year = 365 × 24 × 3600 = 3.15 × 10⁷ s", value=YEAR), C("Uses distance = speed × time", eq="speed", sub=["3e8*3.15e7", "3e8*31536000"])]),
    "sun-stars.p-st-distance-2": ([A("Distance", 8.6 * 9.5e15, "m")], [C("Multiplies 8.6 by 9.5 × 10¹⁵", sub="8.6*9.5e15")]),
    "sun-stars.p-calc-mw-m": ([A("Diameter", 9.5e20, "m")], [C("Multiplies 100 000 by 9.5 × 10¹⁵", sub=["100000*9.5e15", "1e5*9.5e15"])]),
    "universe.p-calc-hubble-easy": ([A("Speed", 4.4e6, "m/s")], [C("Uses v = H₀d", eq="hubble", sub="2.2e-18*2e24")]),
    "universe.p-calc-d": ([A("Distance", 3.0e24, "m")], [C("Uses d = v ÷ H₀", eq="hubble", sub="6.6e6/2.2e-18")]),
    "universe.p-calc-age": ([A("Age", 1 / 2.2e-18, "s")], [C("Uses age ≈ 1 ÷ H₀", eq="hubble", sub="1/2.2e-18")]),
    "universe.p-st-hubble-1": ([A("Speed", 9.9e6, "m/s")], [C("Uses v = H₀d", eq="hubble", sub="2.2e-18*4.5e24")]),
    "universe.p-calc-age-years": ([A("Age", 1 / 2.2e-18 / 3.15e7, "years", given=True)], [C("Age = 1 ÷ H₀ = 4.5 × 10¹⁷ s", eq="hubble", value=1 / 2.2e-18), C("Divides by 3.15 × 10⁷ s per year", sub=["4.5e17/3.15e7", "4.55e17/3.15e7"])]),
    "universe.p-calc-h0": ([A("H₀", 1.8e7 / 8.0e24, "/s")], [C("Uses H₀ = v ÷ d", eq="hubble", sub="1.8e7/8e24")]),
    "universe.p-st-age-1": ([A("H₀", 2.2e-18, "/s")], [C("Uses H₀ = v ÷ d", eq="hubble", sub="4.4e7/2e25")]),
    "universe.p-st-age-2": ([A("d ÷ v", 2.0e25 / 4.4e7, "s")], []),
})

# Written plans that mention a calculation: still marked by the answer checker.
NOT_CALC = {"electrical-energy.p-desc-cost", "load-extension.p-prac-two-springs", "load-extension.p-st-spring-table-1", "specific-heat-capacity.p-desc-solid", "isotopes.p-desc-ar"}
CALC_Q = re.compile(r"\bcalculate\b", re.I)


def main():
    import glob
    seen, errs, missing = set(), [], []
    for path in sorted(p for c in COURSES for p in glob.glob(f"{ROOT}/src/courses/{c}/chapters/*/*.ts")):
        src = open(path).read()
        m = re.search(r"\n  practice: \[\n(.*?)\n  \],\n  // practice-bank:end", src, re.S)
        if not m: continue
        items = json.loads("[" + m.group(1).rstrip().rstrip(",") + "]")

        def apply(q, marks):
            if q["id"] in S:
                answers, method = S[q["id"]]
                n = len(answers) + len(method)
                if n != marks: errs.append(f"{q['id']}: scheme has {n} marks, question has {marks}")
                q["calc"] = {"answers": answers, **({"method": method} if method else {})}
                seen.add(q["id"])
            elif q["kind"] == "written" and q["id"] not in NOT_CALC and (q.get("form") == "calculation" or CALC_Q.search(q["question"])):
                q.pop("calc", None)
                missing.append(q["id"])

        for it in items:
            if it["kind"] == "case":
                for p in it["parts"]:
                    if p["kind"] == "written": apply(p, p.get("marks", 1))
            elif it["kind"] == "written":
                apply(it, it["marks"])
        body = "\n".join("\n".join("    " + l for l in json.dumps(it, ensure_ascii=False, indent=2).split("\n")) + "," for it in items)
        src = src[: m.start(1)] + body + src[m.end(1):]
        open(path, "w").write(src)
    for k in S:
        if k not in seen: errs.append("no such question: " + k)
    print(f"{len(seen)} calculations have a mark scheme")
    if missing: print("No scheme (marked by the checker):", *missing, sep="\n  ")
    if errs:
        print("ERRORS", *errs, sep="\n  ")
        sys.exit(1)


if __name__ == "__main__":
    main()
