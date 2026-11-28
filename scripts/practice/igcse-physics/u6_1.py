"""IGCSE Physics 6.1 The Earth and the Solar System: practice bank. Run: python3 scripts/practice/igcse-physics/u6_1.py"""
import math, os, sys
os.environ["BANK_COURSE"] = "igcse-physics"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, NUM, PLOT, build, scene, graph

EM, SS, GO = "earth-moon", "solar-system", "gravity-orbits"
P, D = "practical", "diagram"


def m(topic, name, level, q, right, wrongs, ext=False, form=None, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], ext=ext, form=form, figure=figure)


# Approximate planetary data (distance from the Sun in millions of km, period, density, surface g, mean surface temperature).
DATA = ("Planet data (approximate). Mercury: 58 million km, 88 days, 5400 kg/m³, 3.7 N/kg, 170 °C. Venus: 108, 225 days, 5200, 8.9, 460 °C. "
        "Earth: 150, 365 days, 5500, 9.8, 15 °C. Mars: 228, 687 days, 3900, 3.7, −60 °C. Jupiter: 778, 12 years, 1300, 23, −110 °C. "
        "Saturn: 1430, 29 years, 690, 9.0, −140 °C. Uranus: 2870, 84 years, 1300, 8.7, −195 °C. Neptune: 4500, 165 years, 1600, 11, −200 °C.")
SPEED = graph("Orbital speed of the planets against their distance from the Sun: the speed falls from 48 km/s at 58 million km (Mercury) to 30 km/s at 150 million km (Earth), 13 km/s at 778 million km (Jupiter) and 5 km/s at 4500 million km (Neptune).",
              ("distance from Sun / million km", 4500, [0, 1000, 2000, 3000, 4000]), ("orbital speed / km/s", 50, [0, 10, 20, 30, 40, 50]),
              [{"points": [(58, 47.9), (108, 35.0), (150, 29.8), (228, 24.1), (778, 13.1), (1430, 9.7), (2870, 6.8), (4500, 5.4)], "smooth": True}])
ELLIPSE = scene("A comet's elliptical orbit around the Sun. The Sun is not at the centre of the ellipse but close to one end. Point A is the closest point to the Sun; point B is the furthest point; C is part-way round.", 300, 150, [
    {"poly": [(round(150 + 130 * math.cos(t / 30 * math.pi), 1), round(75 + 55 * math.sin(t / 30 * math.pi), 1)) for t in range(61)]},
    {"circle": [255, 75, 10], "fill": "solid"}, {"text": "Sun", "at": [255, 100], "anchor": "middle", "small": True},
    {"circle": [280, 75, 4], "fill": "solid"}, {"text": "A", "at": [292, 79]},
    {"circle": [20, 75, 4], "fill": "solid"}, {"text": "B", "at": [6, 79]},
    {"circle": [150, 20, 4], "fill": "solid"}, {"text": "C", "at": [150, 12], "anchor": "middle"}])
PHASES = scene("The Moon shown at four positions, P, Q, R and S, around the Earth. Sunlight comes from the left. P is between the Earth and the Sun; R is on the far side of the Earth from the Sun; Q is below the Earth and S above it.", 260, 160, [
    {"text": "sunlight →", "at": [8, 16], "small": True}, {"circle": [150, 80, 16]}, {"text": "Earth", "at": [150, 84], "anchor": "middle", "small": True},
    {"circle": [150, 80, 60]},
    {"circle": [90, 80, 7], "fill": "soft"}, {"text": "P", "at": [76, 84], "anchor": "end"},
    {"circle": [150, 140, 7], "fill": "soft"}, {"text": "Q", "at": [162, 154]},
    {"circle": [210, 80, 7], "fill": "soft"}, {"text": "R", "at": [224, 84]},
    {"circle": [150, 20, 7], "fill": "soft"}, {"text": "S", "at": [162, 16]}])
TILT = scene("The Earth at two opposite points of its orbit around the Sun, X on the left and Y on the right. Its axis is tilted the same way (towards the right) at both points, so at Y the northern half leans away from the Sun.", 300, 120, [
    {"circle": [150, 60, 18], "fill": "solid"}, {"text": "Sun", "at": [150, 95], "anchor": "middle", "small": True},
    {"circle": [40, 60, 14]}, {"line": [32, 78, 48, 42]}, {"text": "N", "at": [50, 38], "small": True}, {"text": "X", "at": [40, 100], "anchor": "middle"},
    {"circle": [260, 60, 14]}, {"line": [252, 78, 268, 42]}, {"text": "N", "at": [270, 38], "small": True}, {"text": "Y", "at": [260, 100], "anchor": "middle"}])

QS = [
# ============================== EASY ==============================
m(EM, "day", "easy", r"What causes day and night?", ("The Earth rotating on its axis", "Yes."), [("The Earth orbiting the Sun", "That takes a year."), ("The Moon orbiting the Earth", "That takes a month."), ("The Sun moving round the Earth", "The Sun only appears to move.")]),
m(EM, "24h", "easy", r"How long does the Earth take to rotate once on its axis?", ("About 24 hours", "Yes."), [("About 365 days", "That's one orbit of the Sun."), ("About one month", "That's the Moon's orbit."), ("About 1 hour", "About 24 hours.")]),
m(EM, "year", "easy", r"How long does the Earth take to orbit the Sun?", ("About 365 days", "Yes."), [("About 24 hours", "That's one rotation."), ("About 30 days", "That's the Moon."), ("About 10 years", "One year.")]),
m(EM, "moon-month", "easy", r"About how long does the Moon take to orbit the Earth?", ("About one month", "Yes."), [("About one day", "The Earth rotates in a day."), ("About one year", "The Earth orbits the Sun in a year."), ("About one week", "About a month.")]),
m(EM, "sun-rises", "easy", r"Why does the Sun appear to rise in the east and set in the west?", ("The Earth rotates on its axis", "Yes. The Sun's motion is only apparent."), [("The Sun orbits the Earth daily", "The Earth turns."), ("The Moon pushes the Sun", "No."), ("The Earth's orbit is elliptical", "It's the rotation.")]),
m(SS, "star", "easy", r"How many stars are in the Solar System?", ("One: the Sun", "Yes."), [("Eight", "There are eight planets."), ("Millions", "Other stars are outside the Solar System."), ("None", "The Sun is a star.")]),
m(SS, "order", "easy", r"Which planet is closest to the Sun?", ("Mercury", "Yes."), [("Venus", "Venus is second."), ("Earth", "Earth is third."), ("Mars", "Mars is fourth.")]),
m(SS, "largest", "easy", r"Which of these planets is a large gas planet?", ("Jupiter", "Yes."), [("Mars", "Rocky."), ("Venus", "Rocky."), ("Mercury", "Rocky.")]),
m(SS, "pluto", "easy", r"What is Pluto?", ("A dwarf planet", "Yes."), [("The ninth planet", "It's a dwarf planet."), ("A moon of Earth", "It orbits the Sun."), ("A star", "It's a dwarf planet.")]),
m(SS, "belt", "easy", r"Where is the asteroid belt?", ("Between Mars and Jupiter", "Yes."), [("Between Earth and Mars", "Between Mars and Jupiter."), ("Beyond Neptune", "That's further out."), ("Around the Sun's surface", "Between Mars and Jupiter.")]),
m(GO, "force", "easy", r"Which force keeps the planets in orbit around the Sun?", ("The gravitational attraction of the Sun", "Yes."), [("Magnetism", "It's gravity."), ("Friction", "There's no friction in space."), ("Air resistance", "Space has no air.")]),
m(GO, "mass", "easy", r"Why do the planets orbit the Sun rather than the Sun orbiting a planet?", ("The Sun contains most of the mass of the Solar System", "Yes."), [("The Sun is hottest", "It's about mass."), ("The planets are magnetic", "It's gravity and mass."), ("The Sun is at the edge", "It's at the centre because it has most of the mass.")]),
m(GO, "g-mass", "easy", r"What does the gravitational field strength at the surface of a planet depend on?", ("The planet's mass (and size)", "Yes."), [("The planet's temperature", "It depends on mass."), ("The planet's colour", "No."), ("The number of moons", "It depends on the planet's mass.")]),
W(EM, "def-rotation", "definition", 1, "easy", r"State what causes the cycle of day and night on Earth.", "The rotation of the Earth on its axis (about once every 24 hours)."),
W(SS, "def-moon", "definition", 1, "easy", r"State what is meant by a moon.", "A natural satellite that orbits a planet."),
W(SS, "def-solar", "definition", 1, "easy", r"Name the star at the centre of the Solar System.", "The Sun."),
W(EM, "short-seasons", "short", 2, "easy", r"State the two facts about the Earth that cause the seasons.", "The Earth orbits the Sun once a year.\nIts axis is tilted (and stays tilted the same way)."),
W(SS, "short-inner-outer", "short", 2, "easy", r"Compare the four planets nearest the Sun with the four furthest away.", "The inner four are small and rocky.\nThe outer four are large and gaseous."),
W(GO, "short-g", "short", 2, "easy", r"State how the gravitational field strength around a planet changes as you move further from it, and what the surface field strength depends on.", "It decreases with distance from the planet.\nThe surface field strength depends on the mass of the planet."),
W(GO, "calc-light-sun", "calculation", 2, "easy", r"The Sun is 1.5 × 10¹¹ m from the Earth. Light travels at 3.0 × 10⁸ m/s. Calculate the time for light to travel from the Sun to the Earth.", "time = distance ÷ speed = 1.5 × 10¹¹ ÷ 3.0 × 10⁸.\ntime = 500 s."),
W(GO, "calc-light-moon", "calculation", 2, "easy", r"The Moon is 3.8 × 10⁸ m from the Earth. Calculate the time for light to travel from the Moon to the Earth. (Speed of light = 3.0 × 10⁸ m/s)", "time = 3.8 × 10⁸ ÷ 3.0 × 10⁸.\ntime = 1.3 s."),
W(GO, "calc-weight", "calculation", 2, "easy", r"An astronaut has a mass of 70 kg. The gravitational field strength on Mars is 3.7 N/kg. Calculate her weight on Mars.", "W = mg = 70 × 3.7.\nW = 259 N (about 260 N)."),
W(SS, "desc-contents", "descriptive", 3, "easy", r"Describe what the Solar System contains.", "One star (the Sun) and eight planets.\nMinor planets, including dwarf planets such as Pluto and asteroids in the asteroid belt.\nMoons orbiting planets, and smaller bodies such as comets."),
W(EM, "desc-phases", "descriptive", 3, "easy", r"Explain why the Moon appears to change shape over a month.", "The Moon orbits the Earth about once a month.\nThe half facing the Sun is always lit; the Moon gives out no light of its own.\nAs it orbits we see different amounts of the lit half (new, crescent, half, gibbous, full)."),
W(EM, "desc-day", "descriptive", 3, "easy", r"Explain why we have day and night, and why the Sun appears to move across the sky.", "The Earth spins (rotates) on its axis about once every 24 hours.\nThe side facing the Sun has day; the side facing away has night.\nAs the Earth turns, the Sun appears to rise in the east, move across the sky and set in the west."),
NUM(GO, "x-light-mars", "easy", r"Mars is 2.25 × 10¹¹ m from the Sun. Calculate the time light takes to travel from the Sun to Mars. (Speed of light = 3.0 × 10⁸ m/s)", 750, 5, "time = 2.25 × 10¹¹ ÷ 3.0 × 10⁸ = 750 s.", unit="s", form=P),
m(SS, "x-data-hot", "easy", DATA + r" Which planet has the highest surface temperature?", ("Venus", "Yes. 460 °C, even though Mercury is closer to the Sun."), [("Mercury", "Mercury is closer, but Venus is hotter."), ("Earth", "15 °C."), ("Jupiter", "−110 °C.")], form=P),
m(EM, "d-full", "easy", r"The diagram shows the Moon at four positions around the Earth. At which position do we see a full moon?", ("R", "Yes. The Earth is between the Sun and the Moon, so we see the whole lit half."), [("P", "That's a new moon."), ("Q", "That's a half (quarter) moon."), ("S", "That's a half (quarter) moon.")], figure=PHASES, form=D),
m(GO, "d-closest", "easy", r"The diagram shows a comet's orbit. At which point is the comet closest to the Sun?", ("A", "Yes."), [("B", "B is the furthest point."), ("C", "C is part-way round."), ("All points are the same distance", "The orbit is an ellipse.")], figure=ELLIPSE, form=D),
m(EM, "d-tilt", "easy", r"The diagram shows the Earth at two positions in its orbit. At which position does the northern hemisphere have summer?", ("X", "Yes. At X the northern half leans towards the Sun."), [("Y", "At Y it leans away: winter."), ("Both", "The seasons are opposite at X and Y."), ("Neither", "At X it's summer in the north.")], figure=TILT, form=D),
ST(EM, "st-earth", "easy", r"The Earth spins on its axis and orbits the Sun.", [
  (r"State the time for one rotation of the Earth.", 1, "About 24 hours."),
  (r"State the time for one orbit of the Sun.", 1, "About 365 days."),
  (r"Explain why it is summer in one hemisphere when it is winter in the other.", 2, "The Earth's axis is tilted.\nOne hemisphere is tilted towards the Sun (summer) while the other is tilted away (winter)."),
]),
ST(SS, "st-planets", "easy", r"The Solar System has eight planets.", [
  (r"List the planets in order from the Sun.", 2, "Mercury, Venus, Earth, Mars,\nJupiter, Saturn, Uranus, Neptune."),
  (r"Name the dwarf planet that was once called the ninth planet.", 1, "Pluto."),
  ("mcq", r"What orbits a planet?", [("A moon", True, "Yes."), ("A star", False, "Planets orbit stars."), ("An asteroid belt", False, "That orbits the Sun."), ("The Sun", False, "Planets orbit the Sun.")]),
]),
ST(GO, "st-orbit", "easy", r"The Earth orbits the Sun at a distance of about 1.5 × 10¹¹ m.", [
  (r"Name the force that keeps the Earth in its orbit.", 1, "The gravitational attraction (gravity) of the Sun."),
  (r"Explain why the Sun, not the Earth, is at the centre of the Earth's orbit.", 1, "The Sun has far more mass (most of the mass of the Solar System)."),
  (r"Calculate the time for light from the Sun to reach the Earth. (Speed of light = 3.0 × 10⁸ m/s)", 2, "t = 1.5 × 10¹¹ ÷ 3.0 × 10⁸.\nt = 500 s."),
]),
# ============================== MEDIUM ==============================
m(EM, "seasons-cause", "average", r"What is the main cause of the seasons?", ("The tilt of the Earth's axis as it orbits the Sun", "Yes."), [("The changing distance from the Sun", "Then both hemispheres would have the same season."), ("The Moon's orbit", "No."), ("The Sun's activity changing", "It's the tilt.")]),
m(EM, "summer-sun", "average", r"In summer, why is it warmer?", ("The Sun is higher in the sky and days are longer, so more energy arrives per square metre", "Yes."), [("The Earth is closer to the Sun", "Not the reason."), ("The Sun is bigger in summer", "No."), ("The Earth spins faster", "It doesn't.")]),
m(EM, "new-moon", "average", r"Where is the Moon at new moon?", ("Between the Earth and the Sun", "Yes. Its lit side faces away from us."), [("Behind the Earth, opposite the Sun", "That's full moon."), ("At 90° to the Sun", "That's a half moon."), ("Inside the Earth's shadow", "That's a lunar eclipse.")]),
m(EM, "lit-half", "average", r"Which statement about the Moon is correct?", ("Half of it is always lit by the Sun", "Yes. We see different amounts of that half."), [("It produces its own light", "It reflects sunlight."), ("Its shape really changes", "Only how much of the lit half we see changes."), ("The Earth's shadow causes its phases", "That's an eclipse.")]),
m(EM, "v-def", "average", r"**Extended:** what is the equation for average orbital speed?", ("v = 2πr ÷ T", "Yes. Circumference ÷ period."), [("v = r ÷ T", "Use the distance round the orbit, 2πr."), ("v = 2πT ÷ r", "Upside down."), ("v = πr² ÷ T", "That uses the area.")], ext=True),
m(SS, "accretion", "average", r"According to the accretion model, what did the Solar System form from?", ("A rotating cloud of gas and dust", "Yes."), [("A single exploding planet", "It formed from a cloud."), ("Pieces of the Sun", "From a cloud of gas and dust."), ("Comets crashing together", "From a cloud of gas and dust.")]),
m(SS, "disc", "average", r"Why did the cloud that formed the Solar System flatten into a disc?", ("It was rotating as gravity pulled it inwards", "Yes. An accretion disc."), [("The Sun's light pushed it flat", "It's rotation."), ("Magnets squashed it", "It's rotation and gravity."), ("It was always flat", "It flattened as it spun.")]),
m(SS, "rocky-why", "average", r"Why are the inner planets rocky?", ("Near the hot young Sun, only materials with high melting points could form solids", "Yes."), [("They formed first", "It's about temperature."), ("Gases are attracted to the outer planets by magnetism", "It's about temperature."), ("They are older", "It's temperature.")]),
m(SS, "comet", "average", r"Which statement about comets is correct?", ("They orbit the Sun in very elongated (elliptical) orbits", "Yes."), [("They orbit the Earth", "They orbit the Sun."), ("They are stars", "They are small icy bodies."), ("They are planets", "They are smaller bodies.")]),
m(GO, "g-distance", "average", r"How does the gravitational field strength of a planet change as you move away from it?", ("It decreases", "Yes."), [("It increases", "It weakens with distance."), ("It stays the same", "It weakens."), ("It reverses", "It weakens.")]),
m(GO, "ellipse", "average", r"**Extended:** where is the Sun in a planet's elliptical orbit?", ("Not at the centre, except when the orbit is nearly circular", "Yes."), [("Exactly at the centre", "Only for a circle."), ("Outside the orbit", "Inside the orbit, off-centre."), ("At the furthest point", "Near one end, inside.")], ext=True),
m(GO, "faster-close", "average", r"**Extended:** where is a comet moving fastest?", ("Closest to the Sun", "Yes."), [("Furthest from the Sun", "It's slowest there."), ("It moves at a steady speed", "Its speed changes."), ("Half-way round", "Fastest at the closest point.")], ext=True),
m(GO, "speeds", "average", r"**Extended:** how do the orbital speeds of the planets change with distance from the Sun?", ("They decrease", "Yes."), [("They increase", "Further planets move more slowly."), ("They are all the same", "They decrease."), ("They depend only on the planet's mass", "They depend on distance from the Sun.")], ext=True),
W(EM, "def-v", "definition", 1, "average", r"**Extended:** state the equation that defines average orbital speed.", "v = 2πr ÷ T, where r is the average orbital radius and T is the orbital period.", ext=True),
W(SS, "def-accretion", "definition", 1, "average", r"State what is meant by an accretion disc in the formation of the Solar System.", "A rotating, flattened disc of gas and dust around the young Sun, in which material clumped together to form planets."),
W(GO, "def-orbit-force", "definition", 1, "average", r"State the force that keeps an object in orbit around the Sun.", "The gravitational attraction of the Sun."),
W(SS, "short-accretion", "short", 2, "average", r"Explain why the outer planets are large and gaseous.", "Far from the Sun it was cold, so gases (and ices) could collect as well as rock.\nThe large amounts of material gathered by gravity made large gas planets."),
W(GO, "short-comet-ext", "short", 2, "average", r"**Extended:** use conservation of energy to explain why a comet speeds up as it approaches the Sun.", "As it falls towards the Sun it loses gravitational potential energy.\nThis is transferred to kinetic energy, so its speed increases.", ext=True),
W(EM, "short-moon-phase", "short", 2, "average", r"Explain why we see a full moon when the Earth is between the Sun and the Moon.", "The lit half of the Moon faces the Sun, which is behind us.\nSo the whole lit half faces the Earth and we see a full disc."),
W(EM, "calc-v-earth", "calculation", 3, "average", r"**Extended:** the Earth's orbit has an average radius of 1.5 × 10¹¹ m and a period of 365 days. Calculate its average orbital speed.", "T = 365 × 24 × 3600 = 3.15 × 10⁷ s.\nv = 2πr ÷ T = 2π × 1.5 × 10¹¹ ÷ 3.15 × 10⁷.\nv = 3.0 × 10⁴ m/s.", ext=True),
W(GO, "calc-light-jupiter", "calculation", 2, "average", r"Jupiter is 7.8 × 10¹¹ m from the Sun. Calculate the time for sunlight to reach Jupiter, in minutes. (Speed of light = 3.0 × 10⁸ m/s)", "t = 7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s.\nt = 2600 ÷ 60 = 43 minutes."),
W(GO, "calc-weight-jupiter", "calculation", 2, "average", r"A space probe weighs 4900 N on Earth (g = 9.8 N/kg). Calculate its weight on Jupiter, where g = 23 N/kg.", "Mass = 4900 ÷ 9.8 = 500 kg.\nWeight on Jupiter = 500 × 23 = 11 500 N."),
W(SS, "desc-accretion", "descriptive", 4, "average", r"Describe the accretion model for the formation of the Solar System.", "The Solar System formed from an interstellar cloud of gas and dust containing many elements.\nGravity pulled the cloud together; the Sun formed at the centre.\nThe cloud was rotating, so it flattened into an accretion disc.\nIn the disc, material clumped together under gravity to form the planets."),
W(EM, "desc-seasons", "descriptive", 3, "average", r"Explain why the northern hemisphere has summer when it is tilted towards the Sun.", "The Sun is higher in the sky, so its energy is spread over a smaller area (more concentrated).\nThe days are longer than the nights.\nSo each part of the hemisphere receives more energy each day."),
W(GO, "desc-orbits", "descriptive", 3, "average", r"**Extended:** describe the shapes of the orbits of planets and comets, and where the Sun is.", "Planets, minor planets and comets move in elliptical orbits.\nMost planets' orbits are nearly circular, with the Sun close to the centre.\nComets have very elongated ellipses, with the Sun near one end (not at the centre).", ext=True),
PLOT(GO, "x-plot-signal", "average", r"Mission control times radio signals to a space probe as it travels away from the Earth. Plot the probe's distance d against the signal time t, draw the line of best fit and find its gradient.",
    [(100, 31), (200, 59), (300, 91), (400, 119), (500, 151), (600, 179)], ("signal time / s", 600, 100), ("distance / 10⁹ m", 200, 20),
    "the speed of the radio signals (10⁹ m/s)", "The gradient, about {m} × 10⁹ m/s, is the speed of the radio waves: about 3 × 10⁸ m/s, the speed of light (all EM waves travel at this speed).",
    gradient_unit="10⁹ m/s"),
m(GO, "x-data-g", "average", DATA + r" Which two planets have the same surface gravitational field strength?", ("Mercury and Mars", "Yes. Both 3.7 N/kg."), [("Earth and Venus", "9.8 and 8.9 N/kg."), ("Saturn and Uranus", "9.0 and 8.7 N/kg."), ("Jupiter and Neptune", "23 and 11 N/kg.")], form=P),
m(SS, "d-light-time", "average", r"The diagram shows a comet's orbit. Light from the Sun reaches the comet at A in 8 minutes. How long does it take to reach the comet at B, about 10 times further away?", ("About 80 minutes", "Yes. Time is proportional to distance."), [("8 minutes", "B is further away."), ("0.8 minutes", "Further means longer."), ("800 minutes", "10 times, not 100.")], figure=ELLIPSE, form=D),
m(EM, "d-quarter", "average", r"In the phases diagram, what does the Moon look like from Earth at position Q?", ("Half lit (a quarter moon)", "Yes."), [("Full", "That's at R."), ("New (dark)", "That's at P."), ("A thin crescent", "At Q we see half of the lit side.")], figure=PHASES, form=D),
W(GO, "d-speed-graph", "diagram", 2, "average", r"**Extended:** a graph of orbital speed against distance from the Sun is plotted for the eight planets. Describe the shape of the graph and what it shows.", "A curve falling steeply at first and then less steeply (speed decreases with distance).\nPlanets further from the Sun move more slowly (the Sun's field is weaker there).", ext=True),
ST(GO, "st-comet", "average", r"**Extended:** the diagram shows a comet's elliptical orbit around the Sun.", [
  (r"State where the comet's speed is greatest.", 1, "At A (closest to the Sun)."),
  (r"Explain, using energy, why the comet slows down between A and B.", 2, "As it moves away from the Sun it gains gravitational potential energy.\nThis comes from its kinetic energy, so it slows down."),
  (r"State one way in which the comet's orbit differs from the Earth's.", 1, "It is much more elongated (elliptical); the Earth's is nearly circular."),
], figure=ELLIPSE, ext=True),
ST(SS, "st-form", "average", r"The Solar System formed about 4.6 billion years ago.", [
  (r"State what the Solar System formed from.", 1, "An interstellar cloud of gas and dust."),
  (r"State the force that pulled the material together.", 1, "Gravity."),
  (r"Explain why the planets all orbit in nearly the same plane.", 2, "The cloud was rotating, so it flattened into a disc.\nThe planets formed in this disc."),
]),
ST(EM, "st-moon", "average", r"The Moon orbits the Earth.", [
  (r"State the approximate time for one orbit.", 1, "About one month (27–29 days)."),
  (r"Explain why we see different phases.", 2, "Half of the Moon is always lit by the Sun.\nAs it orbits the Earth, we see different amounts of the lit half."),
  (r"**Extended:** the Moon's orbital radius is 3.8 × 10⁸ m and its period is 2.4 × 10⁶ s. Calculate its average orbital speed.", 2, "v = 2πr ÷ T = 2π × 3.8 × 10⁸ ÷ 2.4 × 10⁶.\nv = 990 m/s (about 1000 m/s)."),
]),
# ============================== DIFFICULT ==============================
m(EM, "perihelion", "difficult", r"The Earth is closest to the Sun in early January. Why is it winter in the northern hemisphere then?", ("The northern hemisphere is tilted away from the Sun", "Yes. Tilt matters far more than distance."), [("The Sun is weaker in January", "It's the tilt."), ("The Earth spins more slowly", "It's the tilt."), ("The Moon blocks the Sun", "It's the tilt.")]),
m(EM, "equator", "difficult", r"Why are seasons much less noticeable near the equator?", ("The Sun stays high in the sky all year, so the energy received changes little", "Yes."), [("The equator is closer to the Sun", "Only slightly; it's the angle of the Sun."), ("The equator doesn't rotate", "It does."), ("There is no tilt at the equator", "The tilt applies to the whole Earth.")]),
m(EM, "v-calc", "difficult", r"**Extended:** a satellite orbits at a radius of 7.0 × 10⁶ m with a period of 5900 s. What is its orbital speed?", ("7.5 × 10³ m/s", "Yes. 2π × 7.0 × 10⁶ ÷ 5900."), [("1.2 × 10³ m/s", "Use 2πr."), ("4.7 × 10⁴ m/s", "Divide by T."), ("2.6 × 10¹⁰ m/s", "Divide 2πr by T.")], ext=True),
m(EM, "moon-rise", "difficult", r"Why does the Moon rise about 50 minutes later each day?", ("It moves along its orbit each day, so the Earth must turn a bit further to bring it back into view", "Yes."), [("The Earth spins more slowly each day", "The spin is steady."), ("The Moon spins faster", "It's the Moon's orbital motion."), ("The Sun pushes the Moon back", "It's the Moon's orbit.")]),
m(SS, "dwarf", "difficult", r"Which of these is a minor planet?", ("An asteroid in the asteroid belt", "Yes. Dwarf planets and asteroids are minor planets."), [("Jupiter's moon Europa", "That's a moon."), ("The Moon", "That's Earth's moon."), ("Saturn", "That's a planet.")]),
m(SS, "elements", "difficult", r"The accretion model says the original cloud contained many elements. Which observation supports this?", ("The rocky planets contain heavy elements such as iron and silicon", "Yes."), [("The Sun is mostly hydrogen", "That doesn't show many elements."), ("Planets orbit in the same direction", "That supports the rotating disc."), ("Comets have long orbits", "That's about orbits.")]),
m(SS, "same-direction", "difficult", r"Why do all the planets orbit the Sun in the same direction?", ("They formed from the same rotating disc", "Yes."), [("Magnetism pushes them", "It's the rotating disc."), ("The Sun's light pushes them", "No."), ("By chance", "The rotating disc explains it.")]),
m(GO, "g-depends", "difficult", r"Jupiter has about 300 times the Earth's mass, but its surface g is only about 2.4 times the Earth's. Why?", ("Jupiter's surface is much further from its centre (it has a far larger radius)", "Yes. g also falls with distance from the centre."), [("Jupiter is made of gas", "It's the radius."), ("Jupiter is colder", "Temperature doesn't affect g."), ("Jupiter spins faster", "It's mainly the radius.")]),
m(GO, "energy-ellipse", "difficult", r"**Extended:** for a planet in an elliptical orbit, which quantity stays constant?", ("The total of its kinetic and gravitational potential energy", "Yes. Energy is conserved."), [("Its speed", "Speed changes."), ("Its distance from the Sun", "It changes."), ("Its kinetic energy", "KE changes.")], ext=True),
m(GO, "sun-field", "difficult", r"**Extended:** why do outer planets have lower orbital speeds?", ("The Sun's gravitational field is weaker further out", "Yes."), [("They have more mass", "Speed depends on distance from the Sun."), ("They are colder", "It's the weaker field."), ("They have more moons", "It's the weaker field.")], ext=True),
m(GO, "data-period", "difficult", r"**Extended:** " + DATA + r" What pattern do these data show between distance from the Sun and orbital period?", ("The further the planet, the longer its period", "Yes."), [("The further the planet, the shorter its period", "It's longer."), ("No pattern", "Period increases with distance."), ("Period depends only on density", "It depends on distance.")], ext=True),
m(GO, "data-density", "difficult", r"**Extended:** " + DATA + r" Which conclusion about density do the data support?", ("The rocky inner planets are much denser than the gas giants", "Yes."), [("Density increases with distance from the Sun", "It falls for the outer planets."), ("All planets have the same density", "They differ greatly."), ("Saturn is denser than Earth", "Saturn's density is the lowest.")], ext=True),
m(GO, "light-neptune", "difficult", r"Neptune is 4.5 × 10¹² m from the Sun. About how long does sunlight take to reach it?", ("About 4 hours", "Yes. 4.5 × 10¹² ÷ 3.0 × 10⁸ = 15 000 s."), [("About 8 minutes", "That's for the Earth."), ("About 40 minutes", "That's for Jupiter."), ("About 4 years", "15 000 s is about 4 hours.")]),
W(EM, "def-tilt", "definition", 1, "difficult", r"State why the Earth's tilted axis causes seasons rather than the same weather all year.", "As the Earth orbits, each hemisphere is tilted towards the Sun for part of the year and away for another part."),
W(SS, "def-minor", "definition", 1, "difficult", r"State what is meant by a minor planet.", "A body smaller than a planet that orbits the Sun, such as a dwarf planet or an asteroid."),
W(GO, "def-ellipse", "definition", 1, "difficult", r"**Extended:** state where the Sun is in the elliptical orbit of a comet.", "Not at the centre: near one end of the ellipse (at a focus).", ext=True),
W(EM, "short-day-length", "short", 2, "difficult", r"Explain why days are longer in summer than in winter in the northern hemisphere.", "In summer the northern hemisphere is tilted towards the Sun.\nSo, as the Earth rotates, a place spends more than half of each turn on the sunlit side."),
W(GO, "short-g-surface", "short", 2, "difficult", r"Explain why a person would weigh less on Mars than on Earth, although their mass is unchanged.", "Mars has a smaller mass than Earth, so its surface gravitational field strength is smaller (3.7 N/kg instead of 9.8 N/kg).\nWeight = mg, so with the same mass the weight is smaller."),
W(SS, "short-temp", "short", 2, "difficult", r"Venus is further from the Sun than Mercury, but has a higher surface temperature. Suggest why.", "Venus has a very thick atmosphere (of carbon dioxide).\nIt traps the energy from the Sun (a strong greenhouse effect), so it stays very hot."),
W(EM, "calc-v-mars", "calculation", 3, "difficult", r"**Extended:** Mars orbits the Sun at an average radius of 2.3 × 10¹¹ m with a period of 687 days. Calculate its average orbital speed in km/s.", "T = 687 × 24 × 3600 = 5.94 × 10⁷ s.\nv = 2π × 2.3 × 10¹¹ ÷ 5.94 × 10⁷ = 2.4 × 10⁴ m/s.\nv = 24 km/s.", ext=True),
W(EM, "calc-period", "calculation", 3, "difficult", r"**Extended:** a satellite orbits the Earth at 3.1 × 10³ m/s at a radius of 4.2 × 10⁷ m. Calculate its orbital period in hours.", "T = 2πr ÷ v = 2π × 4.2 × 10⁷ ÷ 3.1 × 10³.\nT = 8.5 × 10⁴ s.\nT = 85 000 ÷ 3600 = 24 hours.", ext=True),
W(GO, "calc-light-saturn", "calculation", 2, "difficult", r"A radio signal is sent from Earth to a spacecraft near Saturn, 1.2 × 10¹² m away. Calculate the time before a reply can be received back on Earth. (Speed of radio waves = 3.0 × 10⁸ m/s)", "One way: t = 1.2 × 10¹² ÷ 3.0 × 10⁸ = 4000 s.\nThere and back: 8000 s (about 2.2 hours)."),
W(GO, "desc-energy", "descriptive", 4, "difficult", r"**Extended:** explain why an object in an elliptical orbit travels faster when it is closer to the Sun.", "The total energy (kinetic + gravitational potential) of the object stays constant (energy is conserved).\nAs it moves closer to the Sun, its gravitational potential energy decreases.\nSo its kinetic energy increases: it speeds up.\nMoving away, GPE increases and KE decreases, so it slows down.", ext=True),
W(GO, "desc-data", "descriptive", 4, "difficult", r"**Extended:** " + DATA + r" Describe two patterns in these data and one exception.", "Orbital period increases with distance from the Sun.\nSurface temperature generally decreases with distance from the Sun.\nException: Venus is hotter than Mercury despite being further away (thick atmosphere).\nAlso the inner planets are dense (rocky) and the outer planets have low densities (gas).", ext=True),
W(SS, "desc-model", "descriptive", 3, "difficult", r"Explain how the accretion model accounts for the four inner planets being small and rocky.", "Near the young Sun the disc was very hot.\nOnly rocky and metallic materials with high melting points could stay solid there; light gases were not captured.\nSo the planets that formed there were built from rock and metal, and were small."),
NUM(GO, "x-weight-data", "difficult", DATA + r" A rover has a mass of 900 kg. Calculate its weight on Venus.", 8010, 10, "W = mg = 900 × 8.9 = 8010 N.", unit="N", form=P),
m(GO, "x-speed-read", "difficult", r"**Extended:** from the graph, estimate the orbital speed of a minor planet orbiting at 400 million km from the Sun.", ("About 18 km/s", "Yes. Between Mars (24 km/s) and Jupiter (13 km/s)."), [("About 48 km/s", "That's at Mercury's distance."), ("About 5 km/s", "That's at Neptune's distance."), ("About 30 km/s", "That's at Earth's distance.")], figure=SPEED, form=P, ext=True),
m(GO, "d-speed-trend", "difficult", r"**Extended:** the graph shows the orbital speeds of the planets. Which statement does it support?", ("Orbital speed decreases as distance from the Sun increases, quickly at first", "Yes."), [("Orbital speed is proportional to distance", "It decreases."), ("Orbital speed is the same for all planets", "It varies."), ("Orbital speed increases with distance", "It decreases.")], figure=SPEED, form=D, ext=True),
m(GO, "d-c-speed", "difficult", r"**Extended:** in the diagram, how does the comet's speed at C compare with its speeds at A and B?", ("Slower than at A but faster than at B", "Yes. It is between its closest and furthest points."), [("Faster than at A", "A is closest: fastest."), ("Slower than at B", "B is furthest: slowest."), ("The same as at A", "It changes round the orbit.")], figure=ELLIPSE, form=D, ext=True),
m(EM, "d-y", "difficult", r"In the diagram, it is summer in the southern hemisphere at one position. Which, and why?", ("Y: the southern half leans towards the Sun there", "Yes."), [("X: the southern half leans towards the Sun there", "At X the northern half leans towards the Sun."), ("Both", "The southern summer is at Y only."), ("Neither", "At Y the southern half leans towards the Sun.")], figure=TILT, form=D),
ST(GO, "st-data", "difficult", r"**Extended:** " + DATA, [
  (r"Describe how the orbital period changes with distance from the Sun.", 1, "The period increases as the distance increases."),
  (r"Suggest why the four outer planets have low densities.", 1, "They are made mostly of gas (hydrogen and helium)."),
  (r"A 50 kg probe lands on Neptune. Calculate its weight there.", 2, "W = mg = 50 × 11.\nW = 550 N."),
  (r"Calculate the time for sunlight to reach Neptune (4500 million km away). (Speed of light = 3.0 × 10⁸ m/s)", 2, "t = 4.5 × 10¹² ÷ 3.0 × 10⁸.\nt = 15 000 s (about 4 hours)."),
], ext=True),
ST(EM, "st-satellite", "difficult", r"**Extended:** a communications satellite orbits the Earth once every 24 hours at a radius of 4.2 × 10⁷ m.", [
  (r"Calculate its average orbital speed.", 3, "T = 24 × 3600 = 86 400 s.\nv = 2πr ÷ T = 2π × 4.2 × 10⁷ ÷ 86 400.\nv = 3.1 × 10³ m/s."),
  (r"Explain why this satellite appears to stay above the same point on the equator.", 1, "Its period equals the time for the Earth to rotate once (24 hours), so it keeps pace with the Earth's spin."),
  ("mcq", r"Which force provides the pull towards the Earth that keeps it in orbit?", [("The Earth's gravity", True, "Yes."), ("The Sun's gravity only", False, "It orbits the Earth."), ("Magnetism", False, "Gravity."), ("Air resistance", False, "There's almost no air.")]),
], ext=True),
ST(SS, "st-system", "difficult", r"The Solar System contains many kinds of objects.", [
  (r"State two differences between a planet and a comet.", 2, "A planet is much larger; a comet is a small icy body.\nA planet's orbit is nearly circular; a comet's orbit is very elongated."),
  (r"Explain why the Sun's gravity, not Jupiter's, controls the orbits of the planets.", 1, "The Sun contains most of the mass of the Solar System, so its gravitational pull dominates."),
  (r"State how the strength of the Sun's gravitational field changes with distance.", 1, "It decreases as distance from the Sun increases."),
]),
]

if __name__ == "__main__":
    build("igcse-physics", "earth-solar-system", QS)
