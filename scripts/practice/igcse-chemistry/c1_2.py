"""IGCSE Chemistry 1.2 Diffusion: practice bank. Run: python3 scripts/practice/igcse-chemistry/c1_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-chemistry"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, NUM, PLOT, panels, build
from instruments import ruler, stopwatch
from chemfigs import tube, gas_jars, two_gases, LEFT, RIGHT, MIX_A, MIX_B, BOTTOM, TOP

DF, DM = "diffusion", "diffusion-and-mass"
D, P = "diagram", "practical"

JARS = gas_jars("Two gas jars, one on top of the other, with a glass cover between them. The top jar contains colourless air; the bottom jar contains brown bromine gas.")
MIX4 = panels("Four boxes of two gases, shown as filled and open circles. (a) filled circles all on the left, open circles all on the right. "
              "(b) filled and open circles evenly mixed through the box. (c) filled circles all at the bottom, open circles all at the top. "
              "(d) only open circles, spread through the box.",
              two_gases("a", LEFT, RIGHT), two_gases("b", MIX_A, MIX_B), two_gases("c", BOTTOM, TOP), two_gases("d", [], MIX_A + MIX_B))
TUBE_PQR = tube("A long glass tube. At end A, cotton wool soaked in ammonia solution; at end B, cotton wool soaked in concentrated hydrochloric acid. "
                "Three positions are marked along the tube: P (30% of the way from A), Q (halfway) and R (70% of the way from A).",
                marks=[(0.3, "P"), (0.5, "Q"), (0.7, "R")])
TUBE_RING = tube("A glass tube 50 cm long, with ammonia at end A and hydrogen chloride at end B. A white ring has formed 30 cm from end A (20 cm from end B).", ring=0.6)

QS = [
# ============================== EASY ==============================
MC(DF, "define", "easy", r"What is diffusion?", [
  ("the net movement of particles from a higher to a lower concentration, by random movement", True, "Yes. That's the full definition."),
  ("the movement of particles from a lower to a higher concentration", False, "That's the wrong direction: diffusion goes from higher to lower concentration."),
  ("the change of a liquid into a gas at its surface", False, "That's evaporation."),
  ("the mixing of liquids by stirring", False, "Diffusion needs no stirring: the particles' own random movement does it.")]),
MC(DF, "smell", "easy", r"Someone cooks onions in a kitchen. Soon the smell reaches the next room, even with the door almost shut and no breeze. Which process carries the smell?", [
  ("diffusion", True, "Yes. Smell particles move randomly and spread out through the air."),
  ("condensation", False, "Condensation is a gas turning into a liquid."),
  ("melting", False, "Melting is a solid turning into a liquid."),
  ("freezing", False, "Freezing is a liquid turning into a solid.")]),
MC(DF, "fastest-state", "easy", r"In which state does diffusion happen fastest?", [
  ("gas", True, "Yes. Gas particles are far apart and move quickly."),
  ("liquid", False, "Liquid particles are touching, so they keep colliding; diffusion is much slower."),
  ("solid", False, "Solid particles vibrate about fixed positions, so diffusion in solids is extremely slow."),
  ("It is the same in all three states", False, "It's fastest in gases, slower in liquids and slowest in solids.")]),
MC(DF, "purple", "easy", r"A crystal of purple potassium manganate(VII) is put at the bottom of a beaker of still water. What is seen after a few hours?", [
  ("The purple colour has spread through all the water", True, "Yes. The particles spread out by diffusion until they are evenly mixed."),
  ("The purple colour stays around the crystal", False, "No stirring is needed: the particles move randomly and spread out."),
  ("The water has turned solid", False, "Nothing freezes; the colour just spreads out."),
  ("All the colour has risen to the surface", False, "The particles spread in all directions until evenly mixed.")]),
MC(DF, "hot-tea", "easy", r"A tea bag is put into hot water and another into cold water. In which does the colour spread faster, and why?", [
  ("hot water, because the particles move faster", True, "Yes. At a higher temperature particles have more kinetic energy, so diffusion is faster."),
  ("cold water, because the particles are closer together", False, "Colder particles move more slowly, so diffusion is slower."),
  ("cold water, because the particles move faster", False, "Particles move faster when they are hotter, not colder."),
  ("They spread at the same rate", False, "Temperature changes the speed of the particles, so it changes the rate of diffusion.")]),
MC(DM, "mr-nh3", "easy", r"**Extended:** what is the relative molecular mass of ammonia, NH₃? (H = 1, N = 14)", [
  ("17", True, "Yes. 14 + (3 × 1) = 17."),
  ("15", False, "That's 14 + 1: only one hydrogen. NH₃ has three."),
  ("42", False, "That's 3 × 14. There is one N and three H."),
  ("45", False, "Add 14 for N and 1 for each of the three H atoms: 17.")], ext=True),
W(DF, "def-diffusion", "definition", 2, "easy", r"Define diffusion.",
  "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.\nIt happens because of the random movement of the particles."),
W(DM, "def-mr", "definition", 1, "easy", r"**Extended:** state what is meant by the relative molecular mass, Mr, of a substance.",
  "It is the sum of the relative atomic masses of all the atoms in one molecule of the substance.", ext=True),
W(DF, "short-perfume", "short", 2, "easy", r"Explain why you can smell perfume across a room soon after the bottle is opened.",
  "Perfume particles evaporate and move randomly through the air.\nThey spread out (diffuse) from where they are concentrated, near the bottle, across the room to your nose."),
W(DF, "short-no-stir", "short", 2, "easy", r"A drop of food colouring spreads through a glass of water without stirring. State the name of this process and what causes it.",
  "The process is diffusion.\nIt is caused by the random movement of the particles of the colouring and the water."),
W(DF, "calc-rate", "calculation", 2, "easy", r"In a jelly, a coloured dye spreads 6.0 cm in 3.0 hours. Calculate the average rate of diffusion in cm per hour.",
  "Rate = distance ÷ time = 6.0 ÷ 3.0.\nSo the average rate of diffusion is 2.0 cm per hour."),
W(DF, "calc-time", "calculation", 2, "easy", r"A smell diffuses through still air at an average rate of 0.50 m per minute. Calculate the time it takes to reach a person 4.0 m away.",
  "Time = distance ÷ rate = 4.0 ÷ 0.50.\nSo it takes 8.0 minutes."),
W(DF, "desc-crystal", "descriptive", 3, "easy", r"Describe what you would see when a crystal of potassium manganate(VII) is placed at the bottom of a beaker of water and left for a day, and explain your observations.",
  "The purple colour spreads slowly outwards from the crystal until all the water is evenly pale purple.\nThe crystal dissolves, and its particles move randomly among the water particles.\nThey move from where they are concentrated (around the crystal) to where there are fewer (diffusion), until they are evenly spread."),
W(DF, "desc-bromine", "descriptive", 3, "easy", r"A gas jar of brown bromine gas is placed below a gas jar of air, and the cover between them is removed. Describe and explain what happens over the next hour.",
  "The brown colour slowly spreads upwards into the top jar.\nAfter about an hour both jars are the same pale brown colour.\nThis is because the bromine and air particles move randomly and diffuse until they are evenly mixed."),
NUM(DF, "x-ruler-colour", "easy", r"A coloured dye is placed at the 1.0 cm mark of a strip of jelly. The diagram shows how far the colour has spread after 30 minutes. Record the distance the colour has spread.", 4.6, 0.05,
    "The colour runs from the 1.0 cm mark to the 5.6 cm mark: 5.6 − 1.0 = 4.6 cm. The ruler has millimetre marks, so give the reading to 0.1 cm.",
    unit="cm", decimals=1, figure=ruler(1.0, 5.6, 0, 8, "coloured region")),
NUM(DF, "x-stopwatch", "easy", r"A student times how long it takes for the smell of a drop of perfume to reach her across a room. The stopwatch shows the reading in the diagram. Record the time in seconds.", 47.3, 0.05,
    "The stopwatch reads 0 minutes and 47.3 seconds (00:47.30), so the time is 47.3 s.",
    unit="s", figure=stopwatch("00:47.30")),
W(DF, "prac-apparatus", "practical", 2, "easy", r"A student wants to time how long it takes for a crystal's colour to spread to the edge of a beaker of water. Name two measuring instruments she needs.",
  "A stopwatch (or clock), to measure the time.\nA thermometer, to measure (and keep the same) the temperature of the water; or a ruler to measure the distance."),
MC(DM, "x-safety", "easy", r"**Extended:** concentrated ammonia solution and concentrated hydrochloric acid are used in the diffusion tube experiment. Which is the most important safety precaution?", [
  ("Wear eye protection and use them in a fume cupboard", True, "Yes. Both give off harmful, irritating gases."),
  ("Heat the tube to make the gases move faster", False, "Heating these could release more harmful gas; it isn't needed."),
  ("Shake the tube to mix the gases", False, "Shaking spoils the experiment and doesn't make it safer."),
  ("Smell each end to check the gases are there", False, "Never smell these gases directly: they are harmful.")], form=P, ext=True),
MC(DF, "d-jars", "easy", r"The diagram shows a gas jar of bromine below a gas jar of air. The cover is removed. Which describes the jars after an hour?", [
  ("Both jars are the same pale brown colour", True, "Yes. The particles diffuse until they are evenly mixed."),
  ("The bottom jar is dark brown and the top jar is colourless", False, "Bromine diffuses upwards too, even though it is denser than air."),
  ("The top jar is dark brown and the bottom jar is colourless", False, "The particles mix evenly; they don't swap places."),
  ("Both jars are colourless", False, "The bromine is still there, spread through both jars.")], figure=JARS, form=D),
MC(DF, "d-mixed", "easy", r"Two different gases are separated by a barrier, which is then removed. Which diagram shows the particles after diffusion is complete?", [
  ("(b)", True, "Yes. The two kinds of particle are evenly mixed throughout."),
  ("(a)", False, "That's before diffusion: the gases are still separate."),
  ("(c)", False, "The gases don't settle into layers; random movement mixes them evenly."),
  ("(d)", False, "Diffusion doesn't make particles disappear; both gases are still there.")], figure=MIX4, form=D),
ST(DF, "st-room", "easy", r"A teacher opens a bottle of a strong-smelling liquid at the front of a classroom. Students in the front row smell it after 20 seconds; students in the back row smell it after 60 seconds.", [
  (r"Name the process by which the smell spreads.", 1, "Diffusion."),
  (r"Explain why the students at the back smell it later.", 2, "The particles move randomly, colliding with air particles, so they spread out gradually.\nThey take longer to reach the back of the room, which is further from the bottle."),
  (r"Suggest why the smell would spread faster on a hot day.", 2, "On a hot day the particles have more kinetic energy.\nSo they move faster and diffuse faster."),
  ("mcq", r"The liquid's particles first change state before they spread. Which change of state happens?", [
    ("evaporation", True, "Yes. The liquid evaporates, and its gas particles diffuse through the air."),
    ("condensation", False, "Condensation is gas → liquid, the reverse."),
    ("melting", False, "Melting is solid → liquid."),
    ("freezing", False, "Freezing is liquid → solid.")]),
]),
ST(DF, "st-jelly", "easy", r"A student puts a drop of blue ink in the centre of a dish of clear jelly. She measures how far the blue colour has spread at different times: 0.5 cm after 10 minutes, 1.0 cm after 40 minutes and 1.5 cm after 90 minutes.", [
  (r"Name the process that makes the colour spread.", 1, "Diffusion."),
  (r"Calculate the average rate of spreading over the first 10 minutes, in cm per minute.", 2, "Rate = distance ÷ time = 0.5 ÷ 10.\nSo the average rate is 0.05 cm per minute."),
  (r"Describe how the rate of spreading changes as time goes on.", 1, "The rate of spreading decreases (the colour spreads more slowly as time goes on)."),
  ("mcq", r"How could the student make the colour spread faster?", [
    ("Use warmer jelly", True, "Yes. Particles move faster at a higher temperature."),
    ("Use colder jelly", False, "Colder particles move more slowly, so diffusion is slower."),
    ("Use a bigger dish", False, "The size of the dish doesn't change how fast the particles move."),
    ("Cover the dish", False, "A cover doesn't change the speed of the particles in the jelly.")]),
]),
# ============================== MEDIUM ==============================
MC(DF, "random", "average", r"Why do particles in a gas spread out by diffusion?", [
  ("They move randomly, so more move away from where they are crowded than back into it", True, "Yes. Random movement gives a net movement from higher to lower concentration."),
  ("They are pulled towards places with fewer particles", False, "Nothing pulls them. Random movement alone spreads them out."),
  ("They repel each other strongly", False, "Diffusion happens because of random movement, not repulsion."),
  ("They all move in the same direction", False, "Each particle moves randomly; only the net movement has a direction.")]),
MC(DF, "solid-slow", "average", r"Why is diffusion through a solid extremely slow?", [
  ("The particles vibrate about fixed positions and cannot move past each other", True, "Yes. Particles can hardly get through a solid."),
  ("The particles in a solid do not move", False, "They vibrate; but they stay in fixed positions."),
  ("Solid particles are far apart", False, "Solid particles are touching."),
  ("Solids have no particles", False, "All matter is made of particles.")]),
MC(DF, "liquid-slower", "average", r"A purple colour spreads through water far more slowly than a smell spreads through air. Why?", [
  ("Liquid particles are touching, so they collide very often and move only short distances", True, "Yes. In a gas, particles are far apart and move quickly between collisions."),
  ("Liquid particles do not move", False, "Liquid particles do move around each other; they just keep colliding."),
  ("Diffusion only happens in gases", False, "It happens in liquids too, just more slowly."),
  ("The purple particles are lighter than air particles", False, "The difference is the state of the medium, liquid versus gas.")]),
MC(DF, "temp-why", "average", r"Why does diffusion happen faster at a higher temperature?", [
  ("The particles have more kinetic energy and move faster", True, "Yes."),
  ("The particles become larger", False, "Particles don't change size with temperature."),
  ("The particles become heavier", False, "Mass doesn't change with temperature."),
  ("There are more particles at a higher temperature", False, "The number of particles doesn't change.")]),
MC(DM, "mr-faster", "average", r"**Extended:** which gas diffuses faster than oxygen, O₂ (Mr = 32)?", [
  ("helium, He (Mr = 4)", True, "Yes. Lower Mr, so it diffuses faster."),
  ("carbon dioxide, CO₂ (Mr = 44)", False, "Higher Mr than oxygen, so slower."),
  ("chlorine, Cl₂ (Mr = 71)", False, "Much higher Mr, so much slower."),
  ("sulfur dioxide, SO₂ (Mr = 64)", False, "Higher Mr than oxygen, so slower.")], ext=True),
MC(DM, "ring-place", "average", r"**Extended:** in the diffusion tube shown, where does the white ring of ammonium chloride form?", [
  ("R", True, "Yes. Ammonia (Mr 17) diffuses faster than hydrogen chloride (Mr 36.5), so it travels further: the ring forms nearer end B."),
  ("P", False, "That's nearer the ammonia end, which would mean hydrogen chloride was faster. It isn't."),
  ("Q", False, "The ring forms halfway only if both gases diffuse at the same rate. Their Mr values differ."),
  ("No ring forms", False, "The gases meet and react to form solid ammonium chloride, seen as a white ring.")], figure=TUBE_PQR, ext=True),
W(DF, "def-concentration", "definition", 1, "average", r"In the definition of diffusion, what is meant by a region of higher concentration?",
  "A region where there are more particles of the substance in a given volume."),
W(DM, "def-ar", "definition", 1, "average", r"**Extended:** where would you find the relative atomic mass, Ar, of an element, and what is it used for when comparing rates of diffusion?",
  "The Ar values are on the Periodic Table; adding the Ar of every atom in a molecule gives its Mr, and the gas with the lower Mr diffuses faster.", ext=True),
W(DF, "short-solid", "short", 2, "average", r"Explain why a smell does not diffuse into a sealed metal tin.",
  "The particles in the solid metal are touching and held in fixed positions (they only vibrate).\nSo the smell particles cannot move between them, and cannot get into the tin."),
W(DM, "short-faster", "short", 2, "average", r"**Extended:** hydrogen (Mr = 2) and carbon dioxide (Mr = 44) are released at the same time at one end of a long tube. State which reaches the other end first, and explain why.",
  "Hydrogen reaches the other end first.\nIt has a much lower Mr, so its particles move faster on average and it diffuses faster.", ext=True),
W(DM, "calc-mr-hcl", "calculation", 2, "average", r"**Extended:** calculate the relative molecular masses of hydrogen chloride, HCl, and hydrogen bromide, HBr. (H = 1, Cl = 35.5, Br = 80)",
  "Mr of HCl = 1 + 35.5 = 36.5.\nMr of HBr = 1 + 80 = 81.", ext=True),
W(DF, "calc-rate-cms", "calculation", 2, "average", r"A white ring forms 42 cm from one end of a tube, 3.0 minutes after the gas at that end was released. Calculate the average rate at which that gas diffused, in cm per second.",
  "3.0 minutes = 180 s.\nRate = distance ÷ time = 42 ÷ 180, about 0.23 cm per second."),
W(DF, "desc-temp", "descriptive", 3, "average", r"Describe how the rate of diffusion of a gas changes with temperature, and explain why.",
  "The rate of diffusion increases as the temperature increases.\nAt a higher temperature the particles have more kinetic energy.\nSo they move faster and spread out more quickly."),
W(DM, "desc-tube", "descriptive", 3, "average", r"**Extended:** describe the diffusion tube experiment with ammonia and hydrogen chloride, and state what is seen.",
  "Cotton wool soaked in ammonia solution is put in one end of a long glass tube, and cotton wool soaked in concentrated hydrochloric acid in the other end, at the same time.\nThe two gases diffuse along the tube towards each other.\nWhere they meet they react, and a white ring (of ammonium chloride) forms, nearer the hydrochloric acid end.", ext=True),
NUM(DF, "x-mean-time", "average", r"A student times how long a dye takes to spread 2.0 cm in jelly, three times: 61 s, 58 s and 64 s. Calculate the mean time.", 61, 0.5,
    "Mean = (61 + 58 + 64) ÷ 3 = 183 ÷ 3 = 61 s. Repeating and averaging makes the result more reliable.",
    unit="s"),
PLOT(DM, "x-plot-ring", "average", r"**Extended:** students use tubes of different lengths and measure where the white ring forms. Plot distance of the ring from the ammonia end against the length of the tube, draw the line of best fit and find its gradient.",
    [(20, 11.8), (40, 23.5), (60, 35.6), (80, 47.0), (100, 59.2)], ("length of tube / cm", 100, 20), ("distance from ammonia end / cm", 60, 10),
    "the fraction of the tube's length that the ammonia travels",
    "The points lie on a straight line through the origin. The gradient, about {m}, means the ring always forms about 0.6 of the way from the ammonia end: ammonia diffuses faster than hydrogen chloride, whatever the length of the tube. The gradient has no unit (cm ÷ cm).",
    ext=True, form=P),
W(DF, "prac-variables", "practical", 3, "average", r"A student investigates how temperature affects the time for the colour of a potassium manganate(VII) crystal to spread through water. State the independent variable, the dependent variable and one variable she must keep the same.",
  "Independent variable: the temperature of the water.\nDependent variable: the time taken for the colour to spread (to the edge of the beaker).\nKeep the same: the volume of water (or the size of the crystal, or the size of the beaker)."),
W(DF, "prac-repeat", "practical", 2, "average", r"Suggest why a student should repeat each timing in a diffusion experiment, and what she should do with the results.",
  "Repeating shows whether the results are reliable (and lets her spot anomalous results).\nShe should calculate the mean of the repeated results."),
NUM(DF, "d-ruler-ring", "average", r"The diagram shows a ruler laid along part of a diffusion tube, with the zero at the end of the tube. Record the distance from the end of the tube to the white ring.", 6.3, 0.05,
    "The coloured region (end of the tube to the ring) runs from 0.0 to 6.3 cm on the ruler. Read to the nearest millimetre: 6.3 cm.",
    unit="cm", decimals=1, figure=ruler(0.0, 6.3, 0, 8, "region from the tube end to the white ring"), form=D),
MC(DM, "d-ring-ratio", "average", r"**Extended:** the diagram shows a 50 cm tube with the white ring formed. Which statement is correct?", [
  ("Ammonia travelled 30 cm while hydrogen chloride travelled 20 cm, so ammonia diffuses faster", True, "Yes. In the same time, ammonia went further."),
  ("Hydrogen chloride travelled 30 cm, so it diffuses faster", False, "The ring is 30 cm from the ammonia end, so ammonia travelled 30 cm."),
  ("Both gases travelled 25 cm", False, "The ring isn't in the middle: it is 30 cm from A and 20 cm from B."),
  ("The ring shows that the gases did not move", False, "The ring forms where the moving gases meet and react.")], figure=TUBE_RING, form=D, ext=True),
ST(DM, "st-tube", "average", r"**Extended:** a student sets up a 1.0 m glass tube with cotton wool soaked in ammonia solution at one end and cotton wool soaked in concentrated hydrochloric acid at the other. After 5 minutes a white ring forms 60 cm from the ammonia end. $\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$", [
  (r"Name the white solid.", 1, "Ammonium chloride."),
  (r"Calculate the Mr of ammonia and of hydrogen chloride. (H = 1, N = 14, Cl = 35.5)", 2, "Mr of NH₃ = 14 + 3 × 1 = 17.\nMr of HCl = 1 + 35.5 = 36.5."),
  (r"Explain why the ring forms nearer the hydrochloric acid end.", 2, "Ammonia has a lower Mr than hydrogen chloride.\nSo ammonia diffuses faster and travels further in the same time."),
  ("mcq", r"The experiment is repeated in a warmer room. What happens?", [
    ("The ring forms sooner, in about the same place", True, "Yes. Both gases diffuse faster, so they meet sooner; their relative speeds stay about the same."),
    ("The ring forms later", False, "Warmer particles move faster, so the gases meet sooner."),
    ("The ring forms in the middle", False, "Ammonia is still the faster gas, so the ring stays nearer the HCl end."),
    ("No ring forms", False, "The gases still meet and react.")]),
], ext=True),
ST(DF, "st-beakers", "average", r"A student puts identical crystals of a coloured dye into three beakers of water at 10 °C, 30 °C and 50 °C, and times how long the colour takes to spread evenly through each beaker.", [
  (r"Predict which beaker the colour spreads through fastest.", 1, "The beaker at 50 °C."),
  (r"Explain your prediction.", 2, "At a higher temperature the particles have more kinetic energy.\nSo they move faster and diffuse faster."),
  (r"State two things the student must keep the same to make it a fair test.", 2, "The volume of water in each beaker.\nThe size (mass) of the crystal (or the size of the beakers; not stirring any beaker)."),
  ("mcq", r"Why must the student not stir the water?", [
    ("Stirring mixes the water, so the results would not show diffusion alone", True, "Yes. She is measuring diffusion, which happens without stirring."),
    ("Stirring stops diffusion", False, "Stirring speeds mixing; it would hide the effect of diffusion."),
    ("Stirring cools the water", False, "That isn't the reason; stirring mixes the water itself."),
    ("Stirring makes the crystal bigger", False, "Stirring doesn't change the crystal's size.")]),
]),
# ============================== DIFFICULT ==============================
MC(DF, "net-movement", "difficult", r"Diffusion is described as the net movement of particles. Why is the word net used?", [
  ("Particles move in all directions; overall, more move from higher to lower concentration than the other way", True, "Yes. Some particles move back, but the overall (net) movement is from higher to lower concentration."),
  ("All the particles move in one direction only", False, "Each particle moves randomly in all directions."),
  ("The particles are caught in a net", False, "\"Net\" means overall: the balance of movement in each direction."),
  ("The particles stop moving once they are spread out", False, "They keep moving; once evenly spread, there is simply no net movement.")]),
MC(DF, "even-stop", "difficult", r"After a long time, the dye in a beaker of water is evenly spread. Which statement is correct?", [
  ("The particles are still moving, but there is no net movement", True, "Yes. Particles always move; when evenly spread, equal numbers move each way."),
  ("All the particles have stopped moving", False, "Particles never stop moving at ordinary temperatures."),
  ("The dye particles have all moved to the surface", False, "Evenly spread means the same concentration everywhere."),
  ("The dye particles have changed into water particles", False, "The dye stays as dye; it is just evenly mixed.")]),
MC(DM, "pot-pressure", "difficult", r"**Extended:** a porous pot full of air is surrounded by hydrogen (Mr = 2). Air is mainly nitrogen (Mr = 28) and oxygen (Mr = 32). What happens to the pressure inside the pot at first, and why?", [
  ("It increases, because hydrogen diffuses in faster than air diffuses out", True, "Yes. More particles get in than out, so for a while the pressure inside rises."),
  ("It decreases, because hydrogen diffuses in faster than air diffuses out", False, "More particles getting in means more collisions with the walls: the pressure rises."),
  ("It stays the same, because diffusion happens both ways at the same rate", False, "The rates differ: the lighter hydrogen is much faster."),
  ("It increases, because hydrogen particles are larger", False, "It's about Mr and speed, not particle size.")], ext=True),
MC(DM, "pot-co2", "difficult", r"**Extended:** the porous pot full of air is now surrounded by carbon dioxide (Mr = 44) instead. What happens to the pressure inside the pot at first?", [
  ("It decreases, because air diffuses out faster than carbon dioxide diffuses in", True, "Yes. Air (Mr about 29) is lighter than CO₂ (44), so more particles leave than enter, and the pressure falls."),
  ("It increases, because carbon dioxide diffuses in faster", False, "CO₂ has the higher Mr, so it diffuses more slowly than air."),
  ("It stays the same", False, "The two gases diffuse at different rates, so the pressure changes."),
  ("It increases, because carbon dioxide is denser", False, "The pressure falls: air leaves faster than CO₂ enters.")], ext=True),
MC(DM, "methylamine", "difficult", r"**Extended:** methylamine, CH₃NH₂, reacts with hydrogen chloride to form a white solid. In a diffusion tube, methylamine replaces ammonia. (H = 1, C = 12, N = 14, Cl = 35.5) Compared with the ammonia experiment, where does the white ring form?", [
  ("Closer to the middle, but still nearer the hydrogen chloride end", True, "Yes. Methylamine's Mr is 31: still lower than HCl's 36.5, but much closer to it than ammonia's 17, so the speeds are more alike."),
  ("Exactly in the middle", False, "The Mr values (31 and 36.5) aren't equal, so the rates aren't equal."),
  ("Nearer the methylamine end", False, "Methylamine (Mr 31) is still lighter than HCl, so it is still faster."),
  ("Even nearer the hydrogen chloride end than before", False, "Methylamine is heavier than ammonia, so it is slower; the ring moves towards the middle.")], ext=True),
MC(DM, "same-time", "difficult", r"**Extended:** why must both pieces of cotton wool be put into the tube at the same time?", [
  ("So both gases diffuse for the same time; otherwise one has a head start", True, "Yes. It's a race: they must start together."),
  ("So the gases do not react", False, "The point is for them to react where they meet."),
  ("So the tube does not get too hot", False, "Starting together is about timing, not temperature."),
  ("So the white ring forms in the middle", False, "The ring forms where the gases meet; starting together makes the comparison fair.")], ext=True),
W(DF, "def-net", "definition", 1, "difficult", r"Explain what is meant by random movement of particles.",
  "Each particle moves in a straight line until it collides with another particle, then changes direction unpredictably, so it moves in any direction."),
W(DM, "def-rule", "definition", 1, "difficult", r"**Extended:** state how the relative molecular mass of a gas affects its rate of diffusion.",
  "The lower the relative molecular mass, the faster the gas diffuses (at the same temperature).", ext=True),
W(DF, "short-even", "short", 2, "difficult", r"Explain why diffusion stops making any visible change once the particles are evenly spread, even though the particles are still moving.",
  "The particles keep moving randomly in all directions.\nOnce they are evenly spread, equal numbers move in each direction, so there is no net movement and the concentration stays the same everywhere."),
W(DM, "short-pot", "short", 2, "difficult", r"**Extended:** a beaker of hydrogen is held over a porous pot containing air. The pot is joined to a U-tube of water. Explain why the water level on the pot's side of the U-tube goes down.",
  "Hydrogen has a lower Mr than air, so it diffuses into the pot faster than air diffuses out.\nThe number of gas particles in the pot increases, so the pressure inside rises and pushes the water down.", ext=True),
W(DM, "calc-rates", "calculation", 3, "difficult", r"**Extended:** in a 100 cm diffusion tube, a white ring forms 59 cm from the ammonia end after 4.0 minutes. Calculate the average rate of diffusion of ammonia and of hydrogen chloride, in cm per minute, and how many times faster ammonia diffused.",
  "Ammonia: 59 ÷ 4.0 = 14.75, about 15 cm per minute.\nHydrogen chloride travelled 100 − 59 = 41 cm: 41 ÷ 4.0 = 10.25, about 10 cm per minute.\nRatio = 14.75 ÷ 10.25, so ammonia diffused about 1.4 times faster.", ext=True),
W(DM, "calc-mr-compare", "calculation", 3, "difficult", r"**Extended:** calculate the Mr of methane, CH₄, and of sulfur dioxide, SO₂. Use them to state which gas diffuses faster. (H = 1, C = 12, O = 16, S = 32)",
  "Mr of CH₄ = 12 + 4 × 1 = 16.\nMr of SO₂ = 32 + 2 × 16 = 64.\nMethane has the lower Mr, so methane diffuses faster.", ext=True),
W(DF, "desc-kpt", "descriptive", 3, "difficult", r"Explain, using the kinetic particle theory, why a smell spreads across a room faster than a colour spreads through a beaker of water.",
  "In air (a gas) the particles are far apart and move quickly, so smell particles travel a long way between collisions.\nIn water (a liquid) the particles are touching, so dye particles collide very often and move only short distances between collisions.\nSo diffusion in the gas is much faster than diffusion in the liquid."),
W(DM, "desc-porous", "descriptive", 3, "difficult", r"**Extended:** describe and explain how a porous pot and a U-tube of water can show that hydrogen diffuses faster than air.",
  "A porous pot full of air, sealed to a U-tube of water, has a beaker of hydrogen placed over it.\nHydrogen (Mr 2) diffuses into the pot faster than air (Mr about 29) diffuses out, because it has a lower Mr.\nSo the pressure inside the pot increases, and the water level on the pot's side of the U-tube goes down.", ext=True),
W(DF, "prac-plan-temp", "practical", 4, "difficult", r"Plan an experiment to investigate how temperature affects the rate of diffusion of a dye in water.",
  "Set up beakers with the same volume of water at different temperatures (for example 20, 40 and 60 °C), measured with a thermometer.\nAdd an identical crystal (or drop) of dye to the centre of each beaker, without stirring, and start a stopwatch.\nTime how long the colour takes to reach the edge of the beaker (or spread evenly), keeping each temperature steady.\nRepeat each temperature and calculate the mean time; a shorter time means a faster rate of diffusion."),
W(DM, "prac-improve", "practical", 3, "difficult", r"**Extended:** in a diffusion tube experiment, the white ring forms in a different place each time the experiment is repeated. Suggest three improvements to make the results more reliable.",
  "Put both pieces of cotton wool in at exactly the same time.\nUse the same volume and concentration of each solution on the cotton wool each time.\nKeep the tube level, sealed at both ends and away from draughts, and repeat to find a mean distance.", ext=True),
NUM(DM, "x-ring-fraction", "difficult", r"**Extended:** in a tube 120 cm long, the white ring forms 71 cm from the ammonia end. Calculate the fraction of the tube's length travelled by the ammonia, to 2 significant figures.", 0.59, 0.006,
    "Fraction = 71 ÷ 120 = 0.5917, which is 0.59 to 2 significant figures. Ammonia covers about 0.6 of the length because it diffuses faster than hydrogen chloride.",
    sigfigs=(2, 2), ext=True),
MC(DF, "x-control", "difficult", r"A student measures the time for a dye to spread across beakers of water at different temperatures. Which is a control variable?", [
  ("the volume of water in each beaker", True, "Yes. It is kept the same, so only temperature changes."),
  ("the temperature of the water", False, "That's the independent variable: the one she changes."),
  ("the time for the dye to spread", False, "That's the dependent variable: the one she measures."),
  ("the colour of the dye at the end", False, "That's an observation, not a variable kept the same.")], form=P),
PLOT(DM, "d-plot-ring-scale", "difficult", r"**Extended:** students record where the white ring forms in tubes of different lengths. Choose suitable scales, plot distance of the ring from the ammonia end against tube length, draw the line of best fit and find its gradient.",
    [(30, 17.7), (50, 29.6), (70, 41.5), (90, 53.0), (110, 65.1)], ("length of tube / cm", 120, 20), ("distance from ammonia end / cm", 70, 10),
    "the fraction of the tube's length that the ammonia travels",
    "Suitable scales are 20 cm across and 10 cm up per large square, so the points use more than half the grid. The gradient, about {m}, is the same for every tube: ammonia travels about 0.6 of the length because it diffuses faster than hydrogen chloride.",
    scale=([10, 20, 50], [5, 10, 20], [6, 7]), ext=True, form=D),
MC(DM, "d-panel-tube", "difficult", r"**Extended:** the same experiment is set up with ammonia at end A and hydrogen bromide (Mr = 81) at end B, instead of hydrogen chloride (Mr = 36.5). Compared with the ammonia–hydrogen chloride tube, the white ring forms…", [
  ("even nearer end B", True, "Yes. HBr is heavier than HCl, so it is slower; ammonia gets even further before they meet."),
  ("nearer end A", False, "Ammonia (17) is still much the lighter gas, so it still travels further."),
  ("in the middle", False, "The Mr values (17 and 81) are very different, so the rates are too."),
  ("in the same place", False, "HBr diffuses more slowly than HCl, so the meeting point moves towards B.")], figure=TUBE_PQR, form=D, ext=True),
ST(DM, "st-gases", "difficult", r"**Extended:** the table gives four gases. (H = 1, C = 12, N = 14, O = 16, Cl = 35.5)\n\n| gas | formula |\n|---|---|\n| methane | CH₄ |\n| nitrogen | N₂ |\n| carbon dioxide | CO₂ |\n| chlorine | Cl₂ |", [
  (r"Calculate the Mr of methane and of chlorine.", 2, "Mr of CH₄ = 12 + 4 × 1 = 16.\nMr of Cl₂ = 2 × 35.5 = 71."),
  (r"Put the four gases in order of rate of diffusion, fastest first.", 1, "Methane (16), nitrogen (28), carbon dioxide (44), chlorine (71)."),
  (r"Explain why the gas with the lowest Mr diffuses fastest.", 2, "At the same temperature, particles with a lower mass move faster on average.\nSo they spread out (diffuse) more quickly."),
  ("mcq", r"A small leak of each gas happens at the same time in a closed room. Which would be detected first by a sensor across the room?", [
    ("methane", True, "Yes. Lowest Mr, so fastest diffusion."),
    ("nitrogen", False, "Nitrogen (28) is slower than methane (16)."),
    ("carbon dioxide", False, "CO₂ (44) is slower than methane and nitrogen."),
    ("chlorine", False, "Chlorine (71) has the highest Mr: the slowest.")]),
], ext=True),
ST(DF, "st-plan", "difficult", r"A student wants to compare how fast a coloured dye diffuses in water and in a jelly made with the same water.", [
  (r"Predict in which the colour spreads faster.", 1, "In the water."),
  (r"Suggest a reason for your prediction.", 2, "In the jelly the dye particles have to move through the jelly's network, so they collide more often and move shorter distances.\nIn water they can move around more freely, so they diffuse faster."),
  (r"Describe how the student could make the comparison fair.", 2, "Use the same volume of water and jelly, at the same temperature.\nAdd the same amount of the same dye in the same way, and measure the distance spread after the same time."),
  (r"After 20 minutes the colour has spread 1.6 cm in the water. Calculate the average rate of spreading in cm per minute.", 1, "Rate = 1.6 ÷ 20 = 0.080 cm per minute."),
]),
]

if __name__ == "__main__":
    build("igcse-chemistry", "diffusion", QS)
