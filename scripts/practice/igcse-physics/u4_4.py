"""IGCSE Physics 4.4 Electrical safety: practice bank. Run: python3 scripts/practice/igcse-physics/u4_4.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-physics"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, NUM, build, scene

MH, FE = "mains-hazards", "fuses-earthing"
P, D = "practical", "diagram"


def m(topic, name, level, q, right, wrongs, ext=False, form=None, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], ext=ext, form=form, figure=figure)


def mains(alt, switch_wire="live", fault=False, earth=True):
    """Mains supply on the left (live, neutral, earth) feeding a metal-cased heater; a fuse and switch in one wire."""
    items = [{"text": "live", "at": [8, 34], "small": True}, {"text": "neutral", "at": [8, 94], "small": True},
             {"line": [50, 30, 250, 30]}, {"line": [50, 90, 250, 90]},
             {"poly": [(250, 15), (330, 15), (330, 105), (250, 105)], "closed": True, "fill": "soft"},
             {"text": "metal case", "at": [290, 125], "anchor": "middle", "small": True},
             {"poly": [(270, 50), (310, 50), (310, 70), (270, 70)], "closed": True}, {"text": "heater", "at": [290, 64], "anchor": "middle", "small": True},
             {"line": [250, 30, 270, 55]}, {"line": [250, 90, 270, 65]}]
    y = 30 if switch_wire == "live" else 90
    items += [{"poly": [(90, y - 4), (120, y - 4), (120, y + 4), (90, y + 4)], "closed": True}, {"text": "fuse", "at": [105, y - 10], "anchor": "middle", "small": True},
              {"line": [160, y, 178, y - 10]}, {"text": "switch", "at": [170, y + 18], "anchor": "middle", "small": True}]
    if earth:
        items += [{"text": "earth", "at": [8, 148], "small": True}, {"line": [50, 144, 300, 144]}, {"line": [300, 144, 300, 105]}]
    if fault:
        items += [{"line": [215, 30, 258, 18], "accent": True}, {"text": "fault", "at": [220, 14], "anchor": "middle", "small": True}]
    return scene(alt, 340, 160, items)


GOOD = mains("A mains circuit: the live wire passes through a fuse and a switch to a heater inside a metal case; the neutral wire returns from the heater; the earth wire is connected to the metal case.")
FAULT = mains("The same mains circuit with a fault: a loose part of the live wire touches the metal case, which is connected to the earth wire.", fault=True)
NEUTRAL_SW = mains("A mains circuit in which the fuse and the switch are in the neutral wire instead of the live wire. The earth wire is connected to the metal case.", switch_wire="neutral")

QS = [
# ============================== EASY ==============================
m(MH, "insulation", "easy", r"What is the main danger of damaged insulation on a mains cable?", ("Someone could touch a live wire and get an electric shock", "Yes. It can also cause a fire."), [("The appliance uses more energy", "The danger is shock or fire."), ("The cable becomes magnetic", "It's about exposed live wires."), ("The fuse gets bigger", "Fuses don't change.")]),
m(MH, "damp", "easy", r"Why is it dangerous to use electrical appliances with wet hands?", ("Water conducts electricity, so current could pass through you", "Yes."), [("Water makes the appliance work faster", "It's about conduction."), ("Water is an insulator", "Impure water conducts."), ("Water stops the fuse working", "The danger is a shock.")]),
m(MH, "overload", "easy", r"What can happen if too many appliances are plugged into one extension lead?", ("The current is too large and the cable overheats, which could cause a fire", "Yes."), [("The appliances get too much voltage", "The danger is excess current."), ("The lead stops working safely", "It overheats."), ("Nothing: extension leads have no limit", "They can overheat.")]),
m(MH, "wires", "easy", r"Which three wires make up a mains circuit?", ("Live, neutral and earth", "Yes."), [("Positive, negative and earth", "Mains is a.c.: live, neutral and earth."), ("Live, positive and neutral", "Live, neutral and earth."), ("North, south and earth", "Those are magnetic poles.")]),
m(MH, "switch-live", "easy", r"In which wire should a switch be connected?", ("The live wire", "Yes."), [("The neutral wire", "The appliance would stay live when off."), ("The earth wire", "The earth wire is for safety only."), ("Any wire", "It must be the live wire.")]),
m(FE, "fuse-does", "easy", r"What does a fuse do when the current is too large?", ("It melts and breaks the circuit", "Yes."), [("It increases the current", "It cuts the current off."), ("It earths the appliance", "That's the earth wire."), ("It stores the extra charge", "It melts.")]),
m(FE, "earth-case", "easy", r"Which appliances need an earth wire?", ("Appliances with a metal case", "Yes."), [("Appliances with a plastic case", "Double-insulated appliances don't need one."), ("All battery appliances", "Batteries don't use the mains."), ("None", "Metal-cased appliances need one.")]),
m(FE, "trip", "easy", r"What is an advantage of a trip switch over a fuse?", ("It can be reset after it trips", "Yes. (It's also faster.)"), [("It never needs to work", "It works when the current is too large."), ("It lets more current through", "It cuts off too much current."), ("It doesn't need electricity", "Its advantage is that it can be reset.")]),
W(MH, "def-earth", "definition", 1, "easy", r"State the purpose of the earth wire.", "A safety wire that carries current to the ground if a fault makes the metal case live."),
W(FE, "def-fuse", "definition", 1, "easy", r"State what is meant by a fuse.", "A thin wire that melts and breaks the circuit if the current exceeds its rating."),
W(MH, "short-hazards", "short", 2, "easy", r"State two hazards of using mains electricity.", "Damaged insulation (electric shock or fire).\nOverloading sockets or extension leads (overheating, fire); also damp conditions, overheating cables."),
W(FE, "short-double", "short", 2, "easy", r"Explain why a hair dryer with a plastic case doesn't need an earth wire.", "Its outer case is non-conducting (double-insulated).\nSo the case can't become live, even if a fault occurs inside."),
W(FE, "calc-current", "calculation", 2, "easy", r"A 690 W iron is connected to a 230 V supply. Calculate the current it takes.", "I = P ÷ V = 690 ÷ 230.\nI = 3.0 A."),
W(MH, "desc-overload", "descriptive", 3, "easy", r"Explain why overloading a multi-socket adapter is dangerous.", "Each appliance draws current, and the total current through the adapter and its cable is very large.\nThe large current heats the cable and plug.\nThe insulation could melt and a fire could start."),
W(FE, "desc-fuse", "descriptive", 3, "easy", r"Describe how a fuse protects an appliance and its cable.", "The fuse is a thin wire in the live wire with a rating just above the normal current.\nIf the current becomes too large, the fuse wire heats up and melts.\nThis breaks the circuit, so the current stops before the cables overheat."),
m(FE, "x-choose", "easy", r"An appliance normally takes 2.0 A. Which fuse should be fitted: 3 A, 5 A or 13 A?", ("3 A", "Yes. The lowest rating just above 2.0 A."), [("5 A", "3 A is closer to 2.0 A while still above it."), ("13 A", "Far too high to protect it."), ("1 A", "It would blow in normal use.")], form=P),
m(FE, "d-earth", "easy", r"The diagram shows a heater connected to the mains. What is the earth wire connected to?", ("The metal case", "Yes."), [("The heating element", "It's connected to the case."), ("The switch", "The switch is in the live wire."), ("The fuse", "The fuse is in the live wire.")], figure=GOOD, form=D),
ST(FE, "st-kettle", "easy", r"A 2.3 kW kettle with a metal case works on a 230 V mains supply.", [
  (r"Calculate the normal current in the kettle.", 2, "I = P ÷ V = 2300 ÷ 230.\nI = 10 A."),
  ("mcq", r"Which fuse should be fitted: 3 A, 5 A or 13 A?", [("13 A", True, "Yes. Just above 10 A."), ("3 A", False, "It would blow in normal use."), ("5 A", False, "It would blow in normal use."), ("No fuse is needed", False, "A fuse is always needed.")]),
  (r"State why the kettle's metal case must be earthed.", 1, "So that if the live wire touches the case, current flows to earth (and the fuse blows) instead of through a person."),
]),
ST(MH, "st-bathroom", "easy", r"Electrical sockets aren't allowed near baths and showers in many countries.", [
  (r"Explain why water near mains electricity is dangerous.", 2, "Water (with dissolved impurities) conducts electricity.\nCurrent could flow through a wet person, giving them an electric shock."),
  ("mcq", r"In which wire must the light switch be connected?", [("Live", True, "Yes."), ("Neutral", False, "The light would stay live when off."), ("Earth", False, "The earth is for safety."), ("Any", False, "The live wire.")]),
  (r"Name the three wires in a mains circuit.", 1, "Live, neutral and earth."),
]),
# ============================== MEDIUM ==============================
m(MH, "neutral-switch", "average", r"Why is it dangerous to put an appliance's switch in the neutral wire?", ("When switched off, the appliance is still connected to the live wire", "Yes."), [("The appliance won't switch on", "It works, but stays live when off."), ("The neutral wire carries more current", "The same current flows in both."), ("It makes the fuse blow", "The danger is the appliance staying live.")]),
m(MH, "cables-hot", "average", r"Why does a thin cable overheat when it carries a large current?", ("Its resistance makes the current transfer energy to heat in the cable", "Yes."), [("Thin cables have no resistance", "Thin cables have more resistance."), ("Thin cables carry no current", "They carry current and heat up."), ("Heat flows in from the appliance", "The cable itself heats up.")]),
m(MH, "coiled", "average", r"Why should an extension lead be fully unwound when carrying a large current?", ("A coiled lead can't lose heat easily, so it could overheat", "Yes."), [("Coiled leads have less resistance", "The problem is heat build-up."), ("Coiled leads become magnets that switch off", "The danger is overheating."), ("It makes the current smaller", "Unwinding lets heat escape.")]),
m(MH, "neutral-v", "average", r"Which statement about the neutral wire is correct?", ("It completes the circuit and is at about 0 V", "Yes."), [("It carries the high alternating p.d.", "That's the live wire."), ("It only carries current in a fault", "That's the earth wire."), ("It contains the fuse", "The fuse is in the live wire.")]),
m(FE, "rating-low", "average", r"Why shouldn't a fuse rating be much higher than the appliance's normal current?", ("It might not melt quickly enough in a fault, so cables could overheat", "Yes."), [("It would melt in normal use", "That's if it is too low."), ("Higher ratings are more expensive", "The problem is protection."), ("It would make the appliance less efficient", "It's about protection.")]),
m(FE, "earth-fault", "average", r"In a metal-cased appliance, a fault connects the live wire to the case. What happens?", ("A large current flows to earth and the fuse melts, cutting off the live supply", "Yes."), [("The case becomes live and stays live", "Not if it's earthed."), ("The neutral wire melts", "The fuse is designed to melt."), ("Nothing happens", "The earth and fuse act.")]),
m(FE, "fuse-alone", "average", r"A double-insulated appliance has a fuse but no earth wire. What does the fuse protect?", ("The circuit and the cabling", "Yes."), [("The user from touching a live case", "The case can't become live: it's insulating."), ("Nothing", "It protects the cable."), ("The earth wire", "There is no earth wire.")]),
m(FE, "trip-setting", "average", r"A circuit's appliances normally take a total of 18 A. Which trip switch setting is most suitable?", ("20 A", "Yes. Just above the normal current."), [("10 A", "It would trip in normal use."), ("60 A", "Too high to protect the circuit."), ("15 A", "Below the normal current.")]),
W(MH, "def-live", "definition", 1, "average", r"State the function of the live wire.", "It carries the alternating (high) p.d. from the supply to the appliance."),
W(FE, "def-trip", "definition", 1, "average", r"State what a trip switch does.", "It automatically switches off (breaks) the circuit when the current is too large; it can be reset."),
W(MH, "short-switch-live", "short", 2, "average", r"Explain why the switch must be in the live wire for an appliance to be switched off safely.", "With the switch in the live wire, switching off disconnects the appliance from the high p.d.\nIf it were in the neutral wire, parts of the appliance would still be live when off, so touching them could give a shock."),
W(FE, "short-rating", "short", 2, "average", r"Explain how to choose the correct fuse rating for an appliance.", "Calculate the normal working current (I = P ÷ V).\nChoose the fuse with the lowest rating that is above (slightly higher than) this current."),
W(FE, "calc-fuse", "calculation", 3, "average", r"A 1.0 kW microwave oven works on a 230 V supply. Calculate the normal current, and choose a fuse from 3 A, 5 A and 13 A.", "I = P ÷ V = 1000 ÷ 230.\nI = 4.3 A.\nChoose the 5 A fuse."),
W(FE, "desc-earth", "descriptive", 3, "average", r"Explain how the earth wire and fuse protect a person if the live wire touches the metal case of a washing machine.", "The metal case is connected to the earth wire, which has a very low resistance.\nA large current flows from the live wire through the case to earth.\nThis large current melts the fuse, disconnecting the live supply, so the case is no longer live."),
W(MH, "desc-damp-insulation", "descriptive", 3, "average", r"Describe the hazards of (a) damaged insulation and (b) damp conditions when using a mains supply.", "(a) Bare live wires can be touched, giving an electric shock.\n(a) Wires can touch each other (short circuit), causing overheating and fire.\n(b) Water conducts, so current can flow through a person: electric shock."),
NUM(FE, "x-current", "average", r"An appliance's label reads \"230 V, 1.15 kW\". Calculate the normal current.", 5.0, 0.05, "I = P ÷ V = 1150 ÷ 230 = 5.0 A.", unit="A", form=P),
m(MH, "d-neutral", "average", r"The diagram shows a heater with its fuse and switch. What is wrong?", ("The fuse and switch are in the neutral wire, so the heater stays live when switched off", "Yes."), [("There is no earth wire", "The earth wire is connected to the case."), ("The heater is in parallel", "The problem is the switch position."), ("Nothing", "The fuse and switch must be in the live wire.")], figure=NEUTRAL_SW, form=D),
ST(FE, "st-toaster", "average", r"A toaster has a metal case and is rated 920 W, 230 V.", [
  (r"Calculate the normal current.", 2, "I = P ÷ V = 920 ÷ 230.\nI = 4.0 A."),
  ("mcq", r"Which fuse should be used: 3 A, 5 A or 13 A?", [("5 A", True, "Yes."), ("3 A", False, "It would blow in normal use."), ("13 A", False, "Too high to protect it well."), ("1 A", False, "It would blow in normal use.")]),
  (r"A fault makes the live wire touch the case. Describe what happens.", 2, "A large current flows from the live wire through the case and earth wire to the ground.\nThe fuse melts, cutting off the live supply."),
]),
ST(MH, "st-extension", "average", r"A student plugs a 2.0 kW heater, a 2.2 kW kettle and a 1.0 kW toaster into one extension lead on a 230 V supply. The lead is rated at 13 A.", [
  (r"Calculate the total current drawn.", 2, "Total power = 5.2 kW; I = 5200 ÷ 230.\nI = 23 A."),
  (r"Explain why this is dangerous.", 2, "The current (23 A) is much bigger than the lead's rating (13 A).\nThe lead overheats, which could melt the insulation and start a fire."),
  (r"Suggest one way to use these appliances safely.", 1, "Plug them into separate wall sockets (or use only one high-power appliance on the lead at a time)."),
]),
# ============================== DIFFICULT ==============================
m(MH, "earth-no-current", "difficult", r"When does the earth wire carry a current?", ("Only when there is a fault, such as the live wire touching a metal case", "Yes."), [("All the time", "Normally it carries no current."), ("Only when the appliance is switched off", "Only in a fault."), ("Whenever the neutral wire is broken", "It's for faults connecting live to the case.")]),
m(MH, "both-dangers", "difficult", r"A cable's insulation melts because it was carrying too much current. Which two hazards are linked here?", ("Overheating cables and damaged insulation", "Yes. One leads to the other."), [("Damp conditions and overloading", "Not directly here."), ("Neutral switching and earthing", "These are different issues."), ("Low voltage and low current", "The current was too high.")]),
m(MH, "live-shock", "difficult", r"Why can touching the live wire give a shock even when the appliance is switched off at a switch in the neutral wire?", ("The live wire is still at a high p.d. relative to earth, so current can flow through the body to earth", "Yes."), [("The neutral wire is at high p.d.", "The live wire is."), ("Switches store charge", "It's because live is still connected."), ("It can't: the switch protects you", "The switch must be in the live wire to protect you.")]),
m(FE, "double-why", "difficult", r"Why does a double-insulated appliance still need a fuse?", ("To protect the circuit and cable from excess current", "Yes."), [("To protect the user from a live case", "The case can't be live."), ("It doesn't need one", "It still needs one for the cable."), ("To earth the appliance", "There's no earth wire.")]),
m(FE, "fuse-earth-together", "difficult", r"A metal-cased appliance has an earth wire but the fuse has been replaced with a thick nail. A fault connects live to the case. What is the danger?", ("The large current flows to earth but nothing melts, so the cables overheat and could catch fire", "Yes."), [("None: the earth wire makes it safe", "The fuse is needed to cut off the current."), ("The case becomes insulating", "It's metal."), ("The appliance switches itself off", "Nothing breaks the circuit.")]),
m(FE, "fuse-calc", "difficult", r"A 3.1 kW heater works on a 230 V supply. Which fuse is suitable: 3 A, 5 A, 13 A or 20 A?", ("20 A", "Yes. The current is 13.5 A, so 13 A would blow."), [("13 A", "13.5 A is above 13 A."), ("5 A", "Far too low."), ("3 A", "Far too low.")]),
m(FE, "trip-fast", "difficult", r"Why do some sockets in bathrooms have very sensitive trip switches?", ("They cut off the supply very quickly if current leaks through a person or water", "Yes."), [("They make appliances use less power", "They are for safety."), ("They allow larger currents", "They trip at small leakage currents."), ("They replace the earth wire", "They work alongside it.")]),
m(FE, "earth-low-r", "difficult", r"Why must the earth wire have a very low resistance?", ("So a fault current is large enough to blow the fuse quickly", "Yes."), [("So it carries current all the time", "It carries current only in a fault."), ("To keep the case cold", "It's so the fuse blows."), ("So it doesn't need insulation", "Low resistance ensures a large fault current.")]),
W(FE, "def-double", "definition", 1, "difficult", r"State what is meant by a double-insulated appliance.", "An appliance whose outer casing is non-conducting (with extra insulation), so it can't become live and needs no earth wire."),
W(MH, "def-overload", "definition", 1, "difficult", r"State what is meant by overloading a socket.", "Plugging in so many appliances that the total current exceeds what the socket and cable can safely carry."),
W(FE, "short-trip-fuse", "short", 2, "difficult", r"Give two advantages of a trip switch over a fuse.", "It can be reset instead of replaced.\nIt acts (switches off) faster."),
W(MH, "short-neutral-0", "short", 2, "difficult", r"Explain why touching the neutral wire is normally much less dangerous than touching the live wire.", "The neutral wire is at about 0 V (earth potential), so little or no current flows through the body.\nThe live wire is at a high p.d., so a large current could flow through the body to earth."),
W(FE, "calc-two", "calculation", 3, "difficult", r"A 2.8 kW kettle and a 1.2 kW toaster are used on the same 230 V socket. Calculate the total current, and explain whether a 13 A fuse in the socket circuit would blow.", "Total power = 4000 W; I = 4000 ÷ 230.\nI = 17 A.\nThis is more than 13 A, so the fuse would blow (melt)."),
W(FE, "desc-compare", "descriptive", 4, "difficult", r"Explain why an appliance must have either an earthed metal case or a double-insulated case, and how each protects the user.", "If a fault inside makes the live wire touch a metal case, anyone touching the case could get a fatal shock.\nAn earthed case lets a large fault current flow to earth, which blows the fuse (or trips the switch), disconnecting the live supply.\nA double-insulated (plastic) case doesn't conduct, so it can never become live.\nEither way, the user can't touch a live outer surface."),
W(MH, "desc-plug-hazards", "descriptive", 3, "difficult", r"A student finds a cable with split insulation, plugged into an adapter with four appliances, beside a sink. Describe three hazards in this situation.", "Damaged insulation exposes live wires: risk of electric shock or fire.\nOverloading the adapter with four appliances draws a large current, so the cables could overheat: fire.\nDamp conditions near the sink: water conducts, increasing the risk of shock."),
m(FE, "x-fuse-test", "difficult", r"A student tests fuse wires of different thickness by increasing the current until each melts. Which safety step is most important?", ("Use a low-voltage supply and place the wire on a heat-proof mat, with safety glasses", "Yes."), [("Use the mains supply to get large currents", "Never use the mains for this."), ("Hold the fuse wire in your fingers", "It gets very hot."), ("Do it near water to cool the wire", "Water and electricity are dangerous.")], form=P),
m(FE, "d-fault", "difficult", r"The diagram shows a fault in a heater with a metal case. What path does the fault current take?", ("Live wire → case → earth wire → ground", "Yes. Then the fuse melts."), [("Live wire → neutral wire", "That's the normal path through the heater."), ("Earth wire → live wire", "The current flows from live to earth."), ("No current flows", "A large current flows to earth.")], figure=FAULT, form=D),
ST(FE, "st-fault", "difficult", r"A washing machine with a metal case is connected to a 230 V supply through a 13 A fuse. A fault occurs: the live wire touches the case.", [
  (r"Explain why a very large current flows.", 2, "The live wire is connected to earth through the case and the earth wire.\nThis path has a very low resistance, so the current is very large."),
  (r"Explain what happens to the fuse and why this makes the machine safe.", 2, "The large current melts the fuse.\nThe live supply is disconnected, so the case is no longer live."),
  ("mcq", r"Why must the fuse be in the live wire?", [("So that when it melts, the appliance is disconnected from the high p.d.", True, "Yes."), ("Because the live wire is thicker", False, "It's about disconnecting the high p.d."), ("Because the neutral wire carries no current", False, "Both carry the same current normally."), ("To make the earth wire work", False, "It isolates the appliance from the live supply.")]),
]),
ST(MH, "st-wiring", "difficult", r"An electrician checks the lighting circuit in an old house.", [
  (r"The light switches are found in the neutral wires. Explain why this must be changed.", 2, "With the switch in the neutral wire, the lamp holder is still connected to the live wire when switched off.\nSomeone changing a bulb could get an electric shock."),
  (r"Some cables are thin and warm. Explain the hazard.", 2, "Too much current for the thin cable makes it overheat.\nThe insulation could melt, causing a short circuit or fire."),
  ("mcq", r"Which protective device can be reset after it switches the circuit off?", [("A trip switch (circuit breaker)", True, "Yes."), ("A fuse", False, "A fuse melts and must be replaced."), ("An earth wire", False, "It doesn't switch anything."), ("A neutral wire", False, "It doesn't switch anything.")]),
]),
]

if __name__ == "__main__":
    build("igcse-physics", "electrical-safety", QS)
