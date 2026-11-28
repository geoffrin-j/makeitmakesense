"""IGCSE Chemistry 1.1 Solids, liquids and gases: practice bank. Run: python3 scripts/practice/igcse-chemistry/c1_1.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-chemistry"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, NUM, PLOT, SKETCH, PARTICLES, panels, graph, build
from instruments import thermometer, gas_syringe, stopwatch
from chemfigs import solid, liquid, gas, spaced_rows, heating_curve

SM, CS, HC, GV = "states-of-matter", "changes-of-state", "heating-cooling-curves", "gas-volume"
D, P = "diagram", "practical"

STATES4 = panels("Four boxes of particles. (a) particles touching in regular rows. (b) particles touching but jumbled, at the bottom of the box. "
                 "(c) a few particles far apart, spread through the box. (d) particles in regular rows with large gaps between them.",
                 solid("a"), liquid("b"), gas("c"), spaced_rows("d"))

WATER_HC = heating_curve("Heating curve for water, heated at a steady rate: temperature rises from −20 °C to 0 °C (0 to 2 min), is flat at 0 °C (2 to 6 min), "
                         "rises to 100 °C (6 to 11 min), is flat at 100 °C (11 to 21 min), then rises to 120 °C (21 to 23 min). Points P (1 min), Q (4 min), R (8 min), S (16 min) are marked.",
                         [(0, -20), (2, 0), (6, 0), (11, 100), (21, 100), (23, 120)], ymin=-30, ymax=130, xticks=[0, 5, 10, 15, 20],
                         yticks=[-20, 0, 20, 40, 60, 80, 100, 120], labels=[((1, -2), "P"), ((4, 8), "Q"), ((8, 52), "R"), ((16, 108), "S")])

COOL_X = heating_curve("Cooling curve for substance X: temperature falls from 95 °C at 0 min to 74 °C at 4 min, stays at 74 °C from 4 to 10 min, then falls to 50 °C at 15 min.",
                       [(0, 95), (2, 83), (4, 74), (10, 74), (12, 63), (15, 50)], ymin=40, ymax=100, xticks=[0, 5, 10, 15], yticks=[40, 50, 60, 70, 80, 90, 100])

HC_Y = heating_curve("Heating curve for substance Y: temperature rises from 20 °C at 0 min to 54 °C at 3 min, stays at 54 °C from 3 to 7 min, then rises to 90 °C at 10 min.",
                     [(0, 20), (3, 54), (7, 54), (10, 90)], ymin=0, ymax=100, xticks=[0, 2, 4, 6, 8, 10], yticks=[0, 20, 40, 60, 80, 100])

QS = [
# ============================== EASY ==============================
MC(SM, "gas-property", "easy", r"Which statement is true for all gases?", [
  ("They have no fixed shape and no fixed volume", True, "Yes. A gas spreads out to fill whatever container it is in."),
  ("They have a fixed volume but no fixed shape", False, "That describes a liquid."),
  ("They have a fixed shape and a fixed volume", False, "That describes a solid."),
  ("They cannot be compressed", False, "Gases can be compressed easily, because their particles are far apart.")]),
MC(SM, "juice", "easy", r"Orange juice is poured from a carton into a glass. Which describes the juice?", [
  ("fixed volume, takes the shape of its container", True, "Yes. Liquids keep their volume but flow into the container's shape."),
  ("fixed volume, fixed shape", False, "A fixed shape belongs to a solid. The juice changes shape when poured."),
  ("no fixed volume, takes the shape of its container", False, "That's a gas: it would spread to fill the whole glass and room."),
  ("no fixed volume, fixed shape", False, "No state has a fixed shape without a fixed volume.")]),
MC(SM, "solid-row", "easy", r"Which row describes the particles in a solid?", [
  ("touching · regular · vibrate about fixed positions", True, "Yes. That's the particle description of a solid."),
  ("touching · irregular · move around each other", False, "That's a liquid."),
  ("far apart · random · move quickly in all directions", False, "That's a gas."),
  ("far apart · regular · vibrate about fixed positions", False, "Solid particles are touching, not far apart.")]),
MC(SM, "compress", "easy", r"Which can be compressed most easily?", [
  ("air in a sealed syringe", True, "Yes. Gas particles are far apart, so they can be pushed closer together."),
  ("water in a sealed syringe", False, "Liquid particles are already touching, so water hardly compresses."),
  ("a steel ball", False, "Solid particles are touching and held in place; steel hardly compresses."),
  ("oil in a sealed syringe", False, "Oil is a liquid: its particles are touching, so it hardly compresses.")]),
MC(CS, "name-melt", "easy", r"What is the name of the change from a solid to a liquid?", [
  ("melting", True, "Yes. Solid → liquid is melting."),
  ("freezing", False, "Freezing is the reverse: liquid → solid."),
  ("condensing", False, "Condensing is gas → liquid."),
  ("evaporating", False, "Evaporating is liquid → gas.")]),
MC(CS, "mirror", "easy", r"After a hot shower, the bathroom mirror is covered in tiny drops of water. Which change of state has happened?", [
  ("condensation", True, "Yes. Water vapour in the air cools on the cold mirror and turns into liquid water."),
  ("evaporation", False, "Evaporation makes water vapour from liquid water; the drops on the mirror are the reverse."),
  ("melting", False, "Nothing solid is involved: water vapour becomes liquid water."),
  ("freezing", False, "The drops are liquid, not ice.")]),
MC(CS, "salt-state", "easy", r"Sodium chloride melts at 801 °C and boils at 1413 °C. What is its state at 25 °C?", [
  ("solid", True, "Yes. 25 °C is below its melting point."),
  ("liquid", False, "It would only be liquid between 801 °C and 1413 °C."),
  ("gas", False, "It would only be a gas above 1413 °C."),
  ("a mixture of liquid and gas", False, "Liquid and gas are only both present at the boiling point, 1413 °C.")]),
MC(CS, "freeze-water", "easy", r"At which temperature does pure water freeze?", [
  ("0 °C", True, "Yes. Pure water freezes at 0 °C, the same temperature at which ice melts."),
  ("100 °C", False, "100 °C is the boiling point of pure water."),
  ("−10 °C", False, "Pure water freezes at 0 °C; colder freezers just freeze it faster."),
  ("4 °C", False, "Water is densest at 4 °C, but it freezes at 0 °C.")]),
MC(GV, "heat-syringe", "easy", r"A sealed syringe of gas is warmed. The plunger is free to move, so the pressure stays the same. What happens to the volume of the gas?", [
  ("It increases", True, "Yes. At constant pressure, a gas expands when its temperature rises."),
  ("It decreases", False, "That happens when a gas is cooled."),
  ("It stays the same", False, "The plunger is free to move, so the gas can expand, and it does."),
  ("It becomes zero", False, "Warming makes the volume larger, not smaller.")]),
MC(GV, "push-syringe", "easy", r"The plunger of a sealed syringe of air is pushed in harder, at a constant temperature. What happens to the volume of the air?", [
  ("It decreases", True, "Yes. Increasing the pressure on a gas decreases its volume."),
  ("It increases", False, "Pushing harder squashes the gas into a smaller volume."),
  ("It stays the same", False, "Gases can be compressed, so the volume goes down."),
  ("It increases, then decreases", False, "The volume decreases steadily as the pressure increases.")]),
W(CS, "def-mp", "definition", 1, "easy", r"State what is meant by the melting point of a substance.",
  "It is the temperature at which the solid substance turns into a liquid."),
W(CS, "def-evap", "definition", 1, "easy", r"State what is meant by evaporation.",
  "Evaporation is a liquid turning into a gas at its surface, at a temperature below its boiling point."),
W(SM, "short-liquid", "short", 2, "easy", r"State two properties of a liquid.",
  "A liquid has a fixed volume.\nA liquid has no fixed shape: it flows and takes the shape of its container."),
W(GV, "short-football", "short", 2, "easy", r"A football is pumped up in a warm room, then taken outside on a very cold day. It feels softer. Describe what has happened to the air inside the ball.",
  "The air inside the ball has cooled (its temperature has decreased).\nWhen a gas is cooled its volume decreases (or its pressure decreases), so the ball feels softer."),
W(CS, "calc-bromine", "calculation", 2, "easy", r"Bromine melts at −7 °C and boils at 59 °C. Calculate the range of temperatures over which bromine is a liquid.",
  "Range = boiling point − melting point = 59 − (−7).\nSo bromine is a liquid over a range of 66 °C (from −7 °C to 59 °C)."),
W(GV, "calc-syringe", "calculation", 2, "easy", r"A gas syringe contains 40.0 cm³ of air at 20 °C. It is heated to 60 °C at constant pressure, and the volume becomes 45.5 cm³. Calculate the increase in volume.",
  "Increase in volume = final volume − starting volume = 45.5 − 40.0.\nSo the volume increases by 5.5 cm³."),
W(SM, "desc-gas", "descriptive", 3, "easy", r"Describe the separation, arrangement and motion of the particles in a gas.",
  "Separation: the particles are far apart (with large spaces between them).\nArrangement: the particles are arranged randomly.\nMotion: the particles move quickly in all directions."),
W(CS, "desc-boil-evap", "descriptive", 3, "easy", r"Describe three differences between evaporation and boiling.",
  "Evaporation happens only at the surface of a liquid, but boiling happens throughout the liquid.\nEvaporation happens at temperatures below the boiling point, but boiling happens only at the boiling point.\nEvaporation is slow, but boiling is fast, with bubbles of gas forming inside the liquid."),
NUM(HC, "x-thermo", "easy", r"Read the temperature shown on the thermometer.", 23, 0.5,
    "The top of the liquid column is 3 small marks above 20 °C, and each small mark is 1 °C, so the reading is 23 °C. Read with your eye level with the top of the column.",
    unit="°C", units=["C", "oC"], decimals=0, figure=thermometer(23, 0, 50, 1, 10)),
NUM(GV, "x-syringe-read", "easy", r"Read the volume of gas in the gas syringe.", 64, 1,
    "The front of the plunger is 2 small marks past 60 cm³, and each small mark is 2 cm³, so the volume is 64 cm³.",
    unit="cm³", units=["cm3", "ml"], figure=gas_syringe(64, 100, 2, 10)),
W(HC, "prac-apparatus", "practical", 2, "easy", r"A student wants to find the melting point of a solid by heating it in a water bath and taking readings every minute. Name two measuring instruments she needs.",
  "A thermometer, to measure the temperature.\nA stopwatch (or clock), to time each minute."),
MC(HC, "x-heading", "easy", r"A student records the temperature of a liquid every minute in a table. Which is the best heading for the temperature column?", [
  ("temperature / °C", True, "Yes. The quantity, a solidus, then the unit: this is the Cambridge convention."),
  ("°C", False, "A heading needs the quantity as well as the unit."),
  ("temperature", False, "The unit is missing: it belongs in the heading."),
  ("temp in degrees / minute", False, "That mixes in the time unit. Give the quantity and its unit: temperature / °C.")], form=P),
PARTICLES(SM, "d-draw-solid", "easy", r"Complete the box to show the arrangement of the particles in a solid. Use circles for the particles.", "solid",
    "Solid: particles touching each other, in a regular arrangement (rows). Draw at least 9 particles, so the pattern is clear."),
MC(SM, "d-which-gas", "easy", r"Which diagram shows the arrangement of the particles in a gas?", [
  ("(c)", True, "Yes. A few particles, far apart, spread randomly through the whole space."),
  ("(a)", False, "Touching, in regular rows: that's a solid."),
  ("(b)", False, "Touching but jumbled: that's a liquid."),
  ("(d)", False, "Gas particles are random, not in rows.")], figure=STATES4, form=D),
ST(CS, "st-puddle", "easy", r"After a rain shower, a puddle forms on a path. Two hours later, on a warm day, the puddle has gone. The air temperature was 26 °C.", [
  (r"Name the change of state that made the puddle disappear.", 1, "Evaporation."),
  (r"State the state of the water after this change.", 1, "A gas (water vapour)."),
  (r"Describe the separation and motion of the particles in liquid water.", 2, "The particles are touching (close together).\nThey move around (slide past) each other."),
  ("mcq", r"Which change would make the puddle disappear faster?", [
    ("a higher air temperature", True, "Yes. Particles with more energy evaporate faster."),
    ("a lower air temperature", False, "Cooler water evaporates more slowly."),
    ("a deeper puddle with the same surface area", False, "Evaporation happens at the surface, so more depth doesn't help it go faster."),
    ("putting a cover over the puddle", False, "A cover traps the vapour, slowing evaporation.")]),
]),
ST(CS, "st-table", "easy", r"The table shows the melting points and boiling points of four substances.\n\n| substance | melting point / °C | boiling point / °C |\n|---|---|---|\n| A | −210 | −196 |\n| B | −39 | 357 |\n| C | 44 | 280 |\n| D | 1538 | 2862 |", [
  (r"State which substance is a gas at 25 °C.", 1, "Substance A."),
  (r"State which substance is a liquid at 25 °C.", 1, "Substance B."),
  (r"State the physical state of substance C at 100 °C. Explain your answer.", 2, "Substance C is a liquid at 100 °C.\n100 °C is above its melting point (44 °C) but below its boiling point (280 °C)."),
  ("mcq", r"Which substance has the strongest forces of attraction between its particles?", [
    ("D", True, "Yes. It has by far the highest melting and boiling points, so the most energy is needed to separate its particles."),
    ("A", False, "A has the lowest melting and boiling points: the weakest forces."),
    ("B", False, "B's melting and boiling points are much lower than D's."),
    ("C", False, "C's melting and boiling points are much lower than D's.")]),
]),
# ============================== MEDIUM ==============================
MC(SM, "liquid-flow", "average", r"Why can a liquid flow?", [
  ("Its particles can move around each other", True, "Yes. Liquid particles are touching but not fixed, so they slide past each other."),
  ("Its particles are far apart", False, "Liquid particles are touching; that's why liquids don't compress."),
  ("Its particles do not move", False, "All particles move. Liquid particles move around each other, so the liquid flows."),
  ("Its particles are in a regular arrangement", False, "Regular arrangements belong to solids; liquids are irregular.")]),
MC(SM, "spaces", "average", r"In which state are the spaces between particles largest?", [
  ("gas", True, "Yes. Gas particles are far apart."),
  ("liquid", False, "Liquid particles are touching."),
  ("solid", False, "Solid particles are touching, in fixed positions."),
  ("They are the same in all three states", False, "Gas particles are much further apart than solid or liquid particles.")]),
MC(SM, "heated-solid", "average", r"A solid is heated but does not melt. What happens to its particles?", [
  ("They vibrate faster", True, "Yes. They gain kinetic energy and vibrate more about their fixed positions."),
  ("They get bigger", False, "Particles don't change size when heated."),
  ("They start to move freely", False, "That would mean the solid has melted. Below its melting point they just vibrate faster."),
  ("They stop moving", False, "Heating makes particles move more, not less.")]),
MC(CS, "state-at", "average", r"Ethanoic acid melts at 17 °C and boils at 118 °C. A bottle of it is stored in a cold laboratory at 10 °C. What state is it in?", [
  ("solid", True, "Yes. 10 °C is below its melting point (17 °C), so it freezes in a cold lab."),
  ("liquid", False, "It is a liquid only between 17 °C and 118 °C."),
  ("gas", False, "It is a gas only above 118 °C."),
  ("liquid and gas", False, "That only happens at its boiling point.")]),
MC(CS, "frost", "average", r"On a freezing night, water vapour in the air turns into ice crystals on car windscreens. The water vapour first turns into liquid water on the cold glass, then into ice. Which two changes of state happen, in order?", [
  ("condensation, then freezing", True, "Yes. Gas → liquid (condensing), then liquid → solid (freezing)."),
  ("evaporation, then freezing", False, "Evaporation is liquid → gas. Here the vapour (gas) becomes liquid: condensation."),
  ("freezing, then condensation", False, "The order is the other way: condensing first, then freezing."),
  ("melting, then condensation", False, "Melting is solid → liquid. Here gas becomes liquid, then solid.")]),
MC(CS, "boil-where", "average", r"Which statement about boiling is correct?", [
  ("It happens throughout the liquid, at the boiling point", True, "Yes. Bubbles of gas form all through the liquid."),
  ("It happens only at the surface of the liquid", False, "That describes evaporation."),
  ("It happens at any temperature", False, "Evaporation happens at any temperature; boiling only at the boiling point."),
  ("It is a change from gas to liquid", False, "That's condensation. Boiling is liquid → gas.")]),
MC(CS, "ke-melt", "average", r"**Extended:** when a solid melts, what must the particles gain enough energy to do?", [
  ("overcome the forces of attraction that hold them in fixed positions", True, "Yes. Then they can move around each other, as in a liquid."),
  ("break into smaller particles", False, "Particles stay the same; melting is a physical change."),
  ("escape completely from each other", False, "That's boiling. In melting the particles stay touching."),
  ("stop vibrating", False, "They move more, not less.")], ext=True),
MC(HC, "read-flat", "average", r"**Extended:** the heating curve shows water heated at a steady rate. At which point is the water boiling?", [
  ("S", True, "Yes. S is on the flat part at 100 °C: the boiling point."),
  ("P", False, "P is on the first slope: ice warming up."),
  ("Q", False, "Q is on the flat part at 0 °C: the ice is melting."),
  ("R", False, "R is on a slope: liquid water warming up.")], figure=WATER_HC, ext=True),
MC(HC, "states-q", "average", r"**Extended:** which state or states are present at point Q on the heating curve for water?", [
  ("solid and liquid", True, "Yes. Q is on the flat part at 0 °C, while the ice melts: ice and water together."),
  ("solid only", False, "Solid only is the first slope (P). At Q the ice is melting."),
  ("liquid only", False, "Liquid only is the slope from 0 °C to 100 °C (R)."),
  ("liquid and gas", False, "That's the flat part at 100 °C (S).")], figure=WATER_HC, ext=True),
MC(GV, "balloon-sun", "average", r"A balloon is moved from a cool room into hot sunshine. Which describes what happens?", [
  ("the temperature of the air inside rises and its volume increases", True, "Yes. The balloon gets bigger."),
  ("the temperature of the air inside rises and its volume decreases", False, "Heating a gas makes its volume increase, not decrease."),
  ("the number of air particles inside increases", False, "The balloon is sealed, so the number of particles stays the same."),
  ("the air particles inside get bigger", False, "Particles don't get bigger; the gas takes up more space.")]),
W(SM, "def-kpt", "definition", 1, "average", r"State the main idea of the kinetic particle theory of matter.",
  "All matter is made of tiny particles that are constantly moving."),
W(CS, "def-bp", "definition", 1, "average", r"State what is meant by the boiling point of a liquid.",
  "It is the temperature at which the liquid boils, turning into a gas throughout the liquid."),
W(SM, "short-squash", "short", 2, "average", r"Explain why a liquid cannot easily be compressed.",
  "The particles in a liquid are already touching (very close together).\nSo there is almost no space for them to be pushed into, and the volume hardly changes."),
W(CS, "short-mp-water", "short", 2, "average", r"Ice cubes from a freezer at −18 °C are put into a glass of water at room temperature. State and explain what happens to the ice.",
  "The ice warms up and melts.\nThe room temperature is above the melting point of ice (0 °C), so the ice turns into liquid water."),
W(HC, "calc-time-melt", "calculation", 2, "average", r"A student heats a solid and records its temperature every minute: 22, 41, 58, 66, 66, 66, 66, 66, 80, 93 °C (at 0, 1, 2 … 9 minutes). Calculate how long the solid takes to melt.",
  "The temperature stays at 66 °C from 3 minutes to 7 minutes.\nTime taken to melt = 7 − 3 = 4 minutes."),
W(HC, "calc-rate-rise", "calculation", 2, "average", r"A beaker of water is heated steadily. Its temperature rises from 24 °C to 60 °C in 9.0 minutes. Calculate the average rate of temperature rise, in °C per minute.",
  "Rise in temperature = 60 − 24 = 36 °C.\nRate = 36 ÷ 9.0, so the temperature rises by 4.0 °C per minute."),
W(CS, "desc-condense", "descriptive", 3, "average", r"Describe what you would see if a cold glass is held above a pan of boiling water, and name the changes of state involved.",
  "Bubbles form throughout the water in the pan as it boils: liquid water turns into water vapour (boiling).\nThe water vapour rises and touches the cold glass.\nDrops of liquid water form on the glass as the water vapour cools and condenses."),
W(GV, "desc-syringe", "descriptive", 3, "average", r"Describe how you could show that a gas is easier to compress than a liquid, using two syringes.",
  "Fill one syringe with air and the other with water, and seal the ends (for example with a finger or a cap).\nPush each plunger in with the same force.\nThe plunger of the air syringe moves in a long way, but the plunger of the water syringe hardly moves, so the gas is easier to compress."),
NUM(HC, "x-thermo-2", "average", r"Read the temperature shown on the thermometer, to the nearest 0.5 °C.", 78.5, 0.3,
    "The column is between 78 °C and 79 °C, halfway: 78.5 °C. Each small mark is 1 °C, so estimating to half a mark gives 0.5 °C precision.",
    unit="°C", units=["C", "oC"], decimals=1, figure=thermometer(78.5, 70, 90, 1, 5)),
PLOT(GV, "x-plot-volume", "average", r"A student measures the volume of a fixed amount of air at different temperatures, at constant pressure. Plot volume against temperature, draw the line of best fit and find its gradient.",
    [(20, 50.0), (30, 51.6), (40, 53.5), (50, 55.1), (60, 56.9), (70, 58.5)], ("temperature / °C", 80, 10), ("volume / cm³", 60, 2, 48),
    "the increase in volume for each 1 °C rise",
    "The points lie on a straight line: the volume increases steadily as the temperature rises. The gradient, about {m} cm³ per °C, is the increase in volume for each degree.",
    gradient_unit="cm³/°C", form=P),
W(HC, "prac-water-bath", "practical", 2, "average", r"A student finds the melting point of a solid by heating it in a test-tube in a beaker of water. Give two reasons for using a water bath rather than heating the test-tube directly in a flame.",
  "The water bath heats the solid slowly and evenly, so the melting point can be read accurately.\nIt is safer: the solid will not overheat, catch fire or spit out of the tube (the water cannot rise above 100 °C)."),
W(HC, "prac-stir", "practical", 3, "average", r"A student heats a beaker of crushed ice and records the temperature every 30 seconds. Suggest three things she should do to get reliable readings.",
  "Stir the ice (and water) so the temperature is the same all through it.\nKeep the thermometer bulb in the middle of the ice, not touching the bottom of the beaker.\nRead the thermometer with her eye level with the top of the column, at exactly each 30 s interval."),
SKETCH(HC, "d-sketch-water", "average", r"**Extended:** ice at −20 °C is heated at a steady rate. It warms to 0 °C in 2 minutes, melts for the next 4 minutes, warms to 100 °C over 5 minutes, then boils. Sketch the heating curve for the first 15 minutes.",
    ("time / min", 15, [0, 5, 10, 15]), ("temperature / °C", 120, [0, 50, 100], -30),
    [(0, 2, "rise", "Ice warming from −20 °C to 0 °C"), (2.3, 5.7, "flat", "Flat at 0 °C while the ice melts"), (6.3, 10.7, "rise", "Water warming from 0 °C to 100 °C"), (11.3, 15, "flat", "Flat at 100 °C while the water boils")],
    [(0, -20), (2, 0), (6, 0), (11, 100), (15, 100)],
    "The temperature rises while one state is heated, and stays constant during each change of state, because the energy is used to overcome the forces of attraction between the particles.",
    through=[(0, -20, 1, 12, "Starts at −20 °C")], ext=True),
PARTICLES(SM, "d-draw-liquid", "average", r"Complete the box to show the arrangement of the particles in a liquid. Use circles for the particles.", "liquid",
    "Liquid: most particles touching each other, but in an irregular (random) arrangement, not in rows. Draw at least 9 particles."),
ST(SM, "st-three-states", "average", r"Water can exist as ice, liquid water and steam.", [
  (r"Describe the arrangement of the particles in ice and in liquid water.", 2, "In ice the particles are in a regular arrangement.\nIn liquid water the particles are in an irregular (random) arrangement."),
  (r"Describe the motion of the particles in steam.", 1, "The particles move quickly in all directions (randomly)."),
  (r"Explain why steam fills its container but liquid water does not.", 2, "In steam (a gas) the particles move quickly in all directions and are far apart, so they spread out to fill the container.\nIn liquid water the particles are touching and held close together by forces of attraction, so the water keeps a fixed volume at the bottom of the container."),
  ("mcq", r"Which change of state turns steam into liquid water?", [
    ("condensation", True, "Yes. Gas → liquid."),
    ("evaporation", False, "That's liquid → gas, the reverse."),
    ("freezing", False, "Freezing is liquid → solid."),
    ("melting", False, "Melting is solid → liquid.")]),
]),
ST(GV, "st-tyre", "average", r"A car's tyres are pumped up in the morning, when the air temperature is 12 °C. In the afternoon, after a long drive on a hot day, the air inside the tyres is at 45 °C. The tyres hardly change size.", [
  (r"State what happens to the pressure of the air in the tyres during the day.", 1, "The pressure increases."),
  (r"**Extended:** explain your answer using the kinetic particle theory.", 3, "The air particles gain kinetic energy and move faster.\nThey collide with the walls of the tyre more often.\nThey collide with more force, so the pressure increases."),
  (r"Calculate the increase in temperature of the air.", 1, "Increase = 45 − 12 = 33 °C."),
  ("mcq", r"A balloon was left in the same car. What would happen to its volume?", [
    ("It would increase", True, "Yes. The balloon's rubber can stretch, so the heated gas expands."),
    ("It would decrease", False, "Heating makes a gas expand."),
    ("It would stay the same", False, "A balloon can stretch, so the heated gas expands."),
    ("It would become zero", False, "The gas would expand, not vanish.")]),
], ext=True),
# ============================== DIFFICULT ==============================
MC(SM, "density-why", "difficult", r"1 g of water takes up about 1 cm³ as a liquid but about 1700 cm³ as steam at 100 °C. Which statement explains this?", [
  ("The particles in steam are much further apart", True, "Yes. Same particles, same number, but far bigger spaces between them."),
  ("The particles in steam are much bigger", False, "Particles don't change size between states."),
  ("Steam contains more particles", False, "1 g of water has the same number of particles in either state."),
  ("Steam particles are in a regular arrangement", False, "Gas particles are random. The difference is the spacing.")]),
MC(SM, "shape-why", "difficult", r"Why does a solid keep its shape?", [
  ("Strong forces of attraction hold its particles in fixed positions", True, "Yes. The particles vibrate but can't move past each other."),
  ("Its particles do not move at all", False, "They vibrate about fixed positions."),
  ("Its particles are much larger than those of liquids", False, "Size isn't the reason; it's the forces holding particles in place."),
  ("There are no spaces at all between its particles", False, "Liquid particles are touching too, yet liquids flow. It's the fixed positions that matter.")]),
MC(CS, "evap-cool", "difficult", r"**Extended:** after swimming, you feel cold as water evaporates from your skin. Which statement explains why?", [
  ("The most energetic water particles escape, so the average energy of those left falls", True, "Yes. Losing the fastest particles lowers the average kinetic energy, so the remaining water (and your skin) cools."),
  ("The water particles absorb cold from the air", False, "There's no such thing as 'absorbing cold'. The water loses its most energetic particles."),
  ("All the water particles slow down together", False, "Only the fastest particles escape; that lowers the average."),
  ("Evaporation only happens at 100 °C", False, "Evaporation happens below the boiling point, at the surface.")], ext=True),
MC(CS, "boil-forces", "difficult", r"**Extended:** liquid X boils at 35 °C and liquid Y boils at 118 °C. Which statement is correct?", [
  ("The forces of attraction between particles are stronger in Y than in X", True, "Yes. More energy (a higher temperature) is needed to separate Y's particles."),
  ("The particles of X are heavier than those of Y", False, "A lower boiling point points to weaker forces between particles; you can't tell mass from this alone."),
  ("X evaporates more slowly than Y at room temperature", False, "X, with weaker forces, evaporates faster."),
  ("Y is a gas at 50 °C", False, "50 °C is below Y's boiling point, so Y is liquid.")], ext=True),
MC(CS, "sealed-flask", "difficult", r"A little water is left in a sealed flask on a sunny windowsill. In the afternoon the inside of the flask is misty with drops of water; at night more drops appear on the glass. Which describes what happens?", [
  ("Water evaporates in the warmth and the vapour condenses on the cooler glass", True, "Yes. Evaporation then condensation; the total mass in the sealed flask doesn't change."),
  ("Water boils in the sunshine and the steam freezes on the glass", False, "The water never reaches 100 °C, and the drops are liquid, not ice."),
  ("New water is made by the sunlight", False, "No new water is made; it just changes state."),
  ("The glass melts slightly", False, "Glass melts at hundreds of degrees; the drops are water.")]),
MC(HC, "longer-flat", "difficult", r"**Extended:** on a heating curve for water, why is the flat part at 100 °C longer than the flat part at 0 °C?", [
  ("Boiling needs more energy than melting, to separate the particles completely", True, "Yes. Melting only loosens particles from fixed positions; boiling must overcome the forces of attraction completely."),
  ("Water is heated less strongly at 100 °C", False, "The heating rate is steady; the boiling part needs more energy in total."),
  ("The thermometer is slower at 100 °C", False, "The flat parts are real changes of state, not instrument errors."),
  ("Boiling only happens at the surface", False, "Boiling happens throughout the liquid.")], ext=True),
MC(HC, "cool-freeze", "difficult", r"**Extended:** the cooling curve shows substance X cooling. Between 4 and 10 minutes the temperature stays at 74 °C. What is happening?", [
  ("X is freezing, releasing energy as its particles are held in fixed positions", True, "Yes. The energy released as it freezes balances the energy it loses, so the temperature stays constant."),
  ("X has stopped losing energy", False, "It keeps losing energy to the surroundings; freezing releases energy at the same time."),
  ("X is boiling at 74 °C", False, "It's cooling, so it can't be boiling; a liquid that cools freezes."),
  ("X is a gas condensing at 74 °C", False, "X starts at 95 °C and ends as a solid; the flat part is freezing.")], figure=COOL_X, ext=True),
MC(HC, "flat-particles", "difficult", r"**Extended:** ice is melting at 0 °C while being heated steadily. Which statement about its particles is correct?", [
  ("Their average kinetic energy stays the same while forces of attraction between them are overcome", True, "Yes. The temperature (average kinetic energy) is constant; the energy goes into changing the state."),
  ("Their average kinetic energy increases while forces of attraction between them are overcome", False, "If kinetic energy increased, the temperature would rise. It stays at 0 °C."),
  ("Their average kinetic energy stays the same and nothing else changes", False, "Something does change: the forces holding the particles in fixed positions are being overcome."),
  ("They break apart into hydrogen and oxygen atoms", False, "Melting is a change of state; the water molecules stay whole.")], figure=None, ext=True),
MC(GV, "explain-hot", "difficult", r"**Extended:** a gas is heated in a container with a freely moving piston, at constant pressure. Why does the volume increase?", [
  ("The particles move faster and hit the walls harder and more often, pushing the piston out", True, "Yes. The gas expands until the pressure is back to its starting value."),
  ("The particles get bigger and need more space", False, "Particles don't grow when heated."),
  ("More particles are made when the gas is heated", False, "The number of particles stays the same."),
  ("The particles stop colliding with the walls", False, "They collide more often, not less.")], ext=True),
MC(GV, "explain-squeeze", "difficult", r"**Extended:** the volume of a gas is halved at constant temperature. What happens to the collisions of its particles with the walls?", [
  ("They happen more often, so the pressure increases", True, "Yes. The same particles at the same speed in half the space hit each part of the wall about twice as often."),
  ("They happen less often, so the pressure decreases", False, "Less space means more frequent collisions, not fewer."),
  ("They become harder because the particles move faster", False, "At constant temperature the particles' speed doesn't change; collisions become more frequent."),
  ("They stop, because the particles are touching", False, "Halving the volume of a gas still leaves the particles far apart.")], ext=True),
W(HC, "def-cooling-curve", "definition", 1, "difficult", r"**Extended:** state what the flat part of a cooling curve shows.",
  "It shows a change of state (the liquid freezing, or a gas condensing) at constant temperature.", ext=True),
W(SM, "def-pressure", "definition", 1, "difficult", r"State what causes the pressure of a gas in a container, in terms of particles.",
  "The particles colliding with the walls of the container cause the pressure."),
W(CS, "short-evap-surface", "short", 2, "difficult", r"**Extended:** water in a wide, shallow dish evaporates faster than the same volume of water in a narrow glass. Explain why.",
  "Evaporation happens only at the surface of the liquid.\nThe shallow dish has a larger surface area, so more particles at the surface have enough energy to escape each second.", ext=True),
W(HC, "short-flat-energy", "short", 2, "difficult", r"**Extended:** a solid is heated at a constant rate. Its temperature stays constant while it melts. Explain this.",
  "The energy supplied is used to overcome the forces of attraction between the particles.\nIt is not used to increase the kinetic energy of the particles, so the temperature stays the same.", ext=True),
W(HC, "calc-cool-graph", "calculation", 2, "difficult", r"**Extended:** use the cooling curve to find the freezing point of substance X, and calculate how long it takes to freeze.",
  "The freezing point is the temperature of the flat part: 74 °C.\nTime to freeze = 10 − 4 = 6 minutes.", figure=COOL_X, ext=True),
W(GV, "calc-per-degree", "calculation", 2, "difficult", r"A fixed amount of gas at constant pressure has a volume of 60.0 cm³ at 20 °C and 66.2 cm³ at 50 °C. Calculate the average increase in volume per °C.",
  "Increase in volume = 66.2 − 60.0 = 6.2 cm³, for a rise of 50 − 20 = 30 °C.\nAverage increase = 6.2 ÷ 30, about 0.21 cm³ per °C."),
W(CS, "desc-melt-boil", "descriptive", 3, "difficult", r"**Extended:** explain, in terms of particles and energy, what happens as liquid water is heated from 20 °C until it has all boiled away.",
  "As the water is heated, the particles gain kinetic energy and move faster, so the temperature rises.\nAt 100 °C (the boiling point) the energy supplied is used to overcome the forces of attraction between the particles, so the temperature stays constant.\nThe particles escape from the liquid and move far apart, quickly and randomly, as a gas (steam).", ext=True),
W(GV, "desc-explain-volume", "descriptive", 3, "difficult", r"**Extended:** explain, using the kinetic particle theory, why the volume of a gas decreases when it is cooled at constant pressure.",
  "When the gas is cooled, the particles lose kinetic energy and move more slowly.\nThey collide with the walls of the container less often and with less force.\nSo, to keep the pressure the same, the gas contracts: the particles take up less space and the volume decreases.", ext=True),
PLOT(GV, "x-plot-scale", "difficult", r"A student heats a fixed amount of gas at constant pressure. Choose suitable scales, plot volume against temperature, draw the line of best fit and find its gradient.",
    [(0, 46.6), (20, 50.1), (40, 53.5), (60, 56.8), (80, 60.2), (100, 63.7)], ("temperature / °C", 100, 20), ("volume / cm³", 66, 2, 44),
    "the increase in volume for each 1 °C rise",
    "Suitable scales use more than half the grid each way. The gradient, about {m} cm³ per °C, is the increase in volume for each degree; the straight line shows the volume rises steadily with temperature.",
    gradient_unit="cm³/°C", scale=([10, 20, 50], [2, 5, 10], [5, 11]), form=P),
NUM(HC, "x-stopwatch-melt", "difficult", r"A student starts a stopwatch when a solid starts to melt and stops it when all of it has melted. The stopwatch shows the reading in the diagram. Record the melting time in seconds.", 185, 1,
    "03:05 means 3 minutes and 5 seconds: 3 × 60 + 5 = 185 s.",
    unit="s", figure=stopwatch("03:05.00")),
W(HC, "prac-plan-curve", "practical", 4, "difficult", r"**Extended:** plan an experiment to find the freezing point of stearic acid by drawing a cooling curve. Stearic acid melts at about 69 °C.",
  "Melt the stearic acid in a test-tube in a beaker of hot water (above 70 °C), with a thermometer in it.\nTake the tube out of the water bath and let it cool, recording the temperature every 30 seconds (with a stopwatch) until it is about 55 °C.\nStir gently with the thermometer while it is still liquid, and read at eye level.\nPlot temperature against time; the temperature of the flat part of the curve is the freezing point.", ext=True),
W(GV, "prac-volume-temp", "practical", 3, "difficult", r"Describe how a student could investigate how the volume of air in a gas syringe changes with temperature, at constant pressure.",
  "Put the sealed gas syringe (with the plunger free to move) in a water bath and record the temperature with a thermometer.\nRead the volume on the syringe when the reading is steady.\nHeat the water bath to several higher temperatures and read the volume at each one, then plot volume against temperature."),
SKETCH(HC, "d-sketch-cool", "difficult", r"**Extended:** a liquid at 90 °C cools. It reaches its freezing point, 60 °C, after 4 minutes, freezes for the next 5 minutes, then the solid cools to 40 °C by 15 minutes. Sketch its cooling curve.",
    ("time / min", 15, [0, 5, 10, 15]), ("temperature / °C", 100, [0, 20, 40, 60, 80, 100]),
    [(0, 3.8, "fall", "Liquid cooling to 60 °C"), (4.3, 8.7, "flat", "Flat at 60 °C while the liquid freezes"), (9.3, 15, "fall", "Solid cooling below 60 °C")],
    [(0, 90), (4, 60), (9, 60), (15, 40)],
    "The temperature falls while the liquid cools, stays at the freezing point while it freezes (energy is released as the particles are held in fixed positions), then falls again as the solid cools.",
    through=[(0, 90, 1, 8, "Starts at 90 °C"), (6.5, 60, 2, 6, "Flat at 60 °C")], ext=True),
PARTICLES(SM, "d-draw-gas", "difficult", r"Steam is trapped in a closed container. Complete the box to show the arrangement of the particles in the steam.", "gas",
    "Gas: particles far apart (none touching), arranged randomly and spread through the whole container. Draw at least 5 particles."),
ST(HC, "st-unknown-y", "difficult", r"A student heats a sample of a solid, substance Y, at a steady rate and plots the heating curve shown.", [
  (r"Use the graph to state the melting point of Y.", 1, "The melting point of Y is 54 °C."),
  (r"Calculate how long Y takes to melt.", 1, "Y takes 7 − 3 = 4 minutes to melt."),
  (r"**Extended:** explain why the temperature stays constant from 3 to 7 minutes.", 2, "The energy supplied is used to overcome the forces of attraction between the particles (to change the state).\nIt does not increase the kinetic energy of the particles, so the temperature stays constant."),
  (r"State the states of Y present at 5 minutes.", 1, "Solid and liquid are both present."),
  ("mcq", r"Which describes the particles of Y at 9 minutes?", [
    ("touching, irregular arrangement, moving around each other", True, "Yes. At 9 minutes Y is a liquid, warming up."),
    ("touching, regular arrangement, vibrating about fixed positions", False, "That's a solid; by 9 minutes Y has melted."),
    ("far apart, random, moving quickly", False, "That's a gas; Y hasn't reached its boiling point."),
    ("touching, regular arrangement, not moving", False, "Particles always move, and Y is a liquid by then.")]),
], figure=HC_Y, ext=True),
ST(GV, "st-syringe-data", "difficult", r"A student traps 30.0 cm³ of air in a gas syringe at 20 °C and normal pressure. The syringe is sealed and the plunger is free to move.", [
  (r"The syringe is put into a water bath at 80 °C. The volume becomes 36.1 cm³. Calculate the increase in volume.", 2, "Increase = 36.1 − 30.0.\nThe volume increases by 6.1 cm³."),
  (r"**Extended:** explain, using the kinetic particle theory, why the volume increases.", 3, "The air particles gain kinetic energy and move faster.\nThey collide with the walls and the plunger more often and with more force.\nSo the plunger is pushed out until the pressure is the same as before, and the volume increases."),
  (r"The syringe is cooled back to 20 °C and the plunger is then pushed in until the volume is 15.0 cm³. State what happens to the pressure of the air.", 1, "The pressure of the air increases (it doubles)."),
  ("mcq", r"**Extended:** why does the pressure change when the plunger is pushed in?", [
    ("The particles are closer together, so they collide with the walls more often", True, "Yes. Same speed, less space, more frequent collisions."),
    ("The particles move faster because they are squashed", False, "At the same temperature their speed is the same."),
    ("The particles get smaller", False, "Particles don't change size."),
    ("Some particles escape", False, "The syringe is sealed.")]),
], ext=True),
]

if __name__ == "__main__":
    build("igcse-chemistry", "solids-liquids-gases", QS)
