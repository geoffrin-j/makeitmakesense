"""IGCSE Physics 6.2 Stars and the Universe: practice bank. Run: python3 scripts/practice/igcse-physics/u6_2.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-physics"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, NUM, PLOT, build, scene, graph

SN, SL, UN = "sun-stars", "star-life-cycle", "universe"
P, D = "practical", "diagram"


def m(topic, name, level, q, right, wrongs, ext=False, form=None, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], ext=ext, form=form, figure=figure)


def flow(alt, boxes, w=300):
    """A row (or two) of stage boxes joined by arrows; '?' boxes are blanks to identify."""
    items, n = [], len(boxes)
    bw = (w - 20) / n
    for k, t in enumerate(boxes):
        x = 10 + k * bw
        items.append({"box": "process", "at": [round(x + bw / 2 - 4, 1), 40], "w": round(bw - 14, 1), "h": 40, "text": t})
        if k < n - 1: items.append({"line": [round(x + bw - 11, 1), 40, round(x + bw + 3, 1), 40], "arrow": True})
    return scene(alt, w, 80, items)


LOW = flow("The life cycle of a Sun-like star in five boxes: nebula, then box A, then stable star, then red giant, then box B.", ["nebula", "A", "stable\nstar", "red\ngiant", "B"])
HIGH = flow("The life cycle of a very massive star in five boxes: stable star, then red supergiant, then box X, then box Y, with a nebula also formed.", ["stable\nstar", "red\nsuper-\ngiant", "X", "Y"], w=280)
SPECTRA = scene("Two absorption spectra, with violet on the left and red on the right. Top: from the Sun, with dark lines at three positions. Bottom: from a distant galaxy, with the same pattern of three dark lines, all moved towards the red end.", 300, 110, [
    {"poly": [(20, 15), (280, 15), (280, 45), (20, 45)], "closed": True, "fill": "soft"}, {"text": "Sun", "at": [16, 35], "anchor": "end", "small": True},
    {"line": [80, 15, 80, 45]}, {"line": [140, 15, 140, 45]}, {"line": [210, 15, 210, 45]},
    {"poly": [(20, 60), (280, 60), (280, 90), (20, 90)], "closed": True, "fill": "soft"}, {"text": "galaxy", "at": [16, 80], "anchor": "end", "small": True},
    {"line": [100, 60, 100, 90]}, {"line": [162, 60, 162, 90]}, {"line": [234, 60, 234, 90]},
    {"text": "violet", "at": [20, 105], "small": True}, {"text": "red", "at": [280, 105], "anchor": "end", "small": True}])
HUBBLE = graph("Graph of recession speed against distance for galaxies: a straight line through the origin, reaching a speed of 2.2 × 10⁷ m/s at a distance of 1.0 × 10²⁵ m.",
               ("distance / 10²⁴ m", 10, [0, 2, 4, 6, 8, 10]), ("speed / 10⁶ m/s", 25, [0, 5, 10, 15, 20, 25]), [[(0, 0), (10, 22)]])

QS = [
# ============================== EASY ==============================
m(SN, "sun-size", "easy", r"What kind of star is the Sun?", ("A medium-sized star", "Yes."), [("The largest star", "It's medium-sized."), ("A white dwarf", "It's a stable star now."), ("A red giant", "Not yet.")]),
m(SN, "made-of", "easy", r"The Sun is mostly made of…", ("hydrogen and helium", "Yes."), [("iron and nickel", "No."), ("oxygen and nitrogen", "No."), ("carbon and silicon", "Mostly hydrogen and helium.")]),
m(SN, "radiates", "easy", r"In which regions of the EM spectrum does the Sun radiate most of its energy?", ("Infrared, visible and ultraviolet", "Yes."), [("Radio and microwave", "Mostly IR, visible and UV."), ("X-rays and gamma", "Mostly IR, visible and UV."), ("Visible only", "Also infrared and ultraviolet.")]),
m(SN, "galaxy", "easy", r"What is a galaxy?", ("A collection of many billions of stars", "Yes."), [("A single large star", "It contains billions."), ("A planet and its moons", "That's a planetary system."), ("A cloud of dust only", "It's billions of stars.")]),
m(SN, "milky", "easy", r"Which galaxy is the Sun in?", ("The Milky Way", "Yes."), [("Andromeda", "That's another galaxy."), ("The Solar galaxy", "It's the Milky Way."), ("It isn't in a galaxy", "It's in the Milky Way.")]),
m(SN, "ly", "easy", r"What is a light-year?", ("The distance light travels in space in one year", "Yes."), [("A unit of time", "It's a distance."), ("The speed of light", "It's a distance."), ("The age of a star", "It's a distance.")]),
m(SN, "far", "easy", r"How do the distances to other stars in the Milky Way compare with the distance to the Sun?", ("They are much further away", "Yes."), [("About the same", "Much further."), ("Closer", "The Sun is the nearest star."), ("Exactly 1 light-year", "Most are many light-years away.")]),
m(SL, "nebula", "easy", r"**Extended:** what does a star form from?", ("An interstellar cloud of gas and dust containing hydrogen", "Yes."), [("A planet", "Stars form from clouds."), ("A black hole", "From a cloud of gas and dust."), ("A comet", "From a cloud of gas and dust.")], ext=True),
m(SL, "red-giant", "easy", r"**Extended:** what does a Sun-like star become when most of the hydrogen in its centre has been used up?", ("A red giant", "Yes."), [("A black hole", "That's from a massive star."), ("A protostar", "That's earlier."), ("A neutron star", "That's from a supernova.")], ext=True),
m(UN, "galaxies", "easy", r"How many galaxies are there in the Universe?", ("Many billions", "Yes."), [("One", "The Milky Way is one of billions."), ("Eight", "That's planets."), ("About a hundred", "Many billions.")]),
m(UN, "redshift-def", "easy", r"What is redshift?", ("An increase in the observed wavelength of light from a galaxy moving away", "Yes."), [("A galaxy turning red with age", "It's about wavelength and motion."), ("A decrease in wavelength", "That's blueshift."), ("Light from red stars only", "It's a shift in wavelength.")]),
m(UN, "expanding", "easy", r"What does the redshift of distant galaxies show?", ("The Universe is expanding", "Yes."), [("The Universe is shrinking", "Galaxies are moving apart."), ("Galaxies are getting hotter", "It's about motion."), ("The Sun is moving", "Distant galaxies are receding.")]),
m(UN, "bigbang", "easy", r"Which theory does the redshift of distant galaxies support?", ("The Big Bang Theory", "Yes."), [("The theory that the Universe never changes", "Redshift shows expansion."), ("The accretion model", "That's for the Solar System."), ("Plate tectonics", "That's about the Earth.")]),
m(UN, "mw-size", "easy", r"About how wide is the Milky Way?", ("100 000 light-years", "Yes."), [("100 light-years", "Far bigger."), ("1 light-year", "Far bigger."), ("100 000 km", "It's light-years.")]),
W(SN, "def-ly", "definition", 1, "easy", r"State what is meant by a light-year.", "The distance travelled by light in space (a vacuum) in one year."),
W(SN, "def-galaxy", "definition", 1, "easy", r"State what a galaxy is.", "A collection of many billions of stars."),
W(UN, "def-redshift", "definition", 1, "easy", r"Describe what is meant by redshift.", "An increase in the observed wavelength of EM radiation from stars or galaxies that are moving away from us."),
W(SN, "short-sun", "short", 2, "easy", r"Describe the Sun as a star.", "A medium-sized star, made mostly of hydrogen and helium.\nIt radiates most of its energy as infrared, visible light and ultraviolet."),
W(UN, "short-evidence", "short", 2, "easy", r"State what redshift from distant galaxies tells us about the Universe, and which theory it supports.", "The Universe is expanding (galaxies are moving away).\nIt supports the Big Bang Theory."),
W(SL, "short-stable", "short", 2, "easy", r"**Extended:** state why a stable star doesn't collapse.", "The inward force of gravity is balanced\nby an outward force due to the high temperature in its centre.", ext=True),
W(SN, "calc-light-years", "calculation", 1, "easy", r"A star is 8.6 light-years away. State how long its light takes to reach us.", "8.6 years."),
W(SN, "calc-ly-m", "calculation", 2, "easy", r"**Extended:** a star is 4.0 light-years away. Calculate its distance in metres. (1 light-year = 9.5 × 10¹⁵ m)", "Distance = 4.0 × 9.5 × 10¹⁵.\n= 3.8 × 10¹⁶ m.", ext=True),
W(UN, "calc-hubble-easy", "calculation", 2, "easy", r"**Extended:** a galaxy is 2.0 × 10²⁴ m away. Using H₀ = 2.2 × 10⁻¹⁸ /s, calculate the speed at which it is moving away.", "v = H₀d = 2.2 × 10⁻¹⁸ × 2.0 × 10²⁴.\nv = 4.4 × 10⁶ m/s.", ext=True),
W(SN, "desc-galaxy", "descriptive", 3, "easy", r"Describe the position of the Sun in the Universe.", "The Sun is one of many billions of stars in a galaxy called the Milky Way.\nThe other stars in the Milky Way are much further away than the Sun.\nThe Milky Way is one of many billions of galaxies in the Universe."),
W(UN, "desc-redshift", "descriptive", 3, "easy", r"Explain how astronomers know that distant galaxies are moving away from us.", "The light from distant galaxies is compared with light emitted on Earth.\nThe patterns of lines in their spectra are shifted to longer wavelengths (redshift).\nRedshift happens when the source is moving away."),
W(SL, "desc-low", "descriptive", 3, "easy", r"**Extended:** describe what happens to a star like the Sun after it has used up most of the hydrogen in its centre.", "It expands to become a red giant.\nIts outer layers drift away to form a planetary nebula.\nA white dwarf is left at the centre.", ext=True),
m(UN, "x-spectrum", "easy", r"How do astronomers measure the redshift of a galaxy?", ("By comparing the wavelengths of lines in its spectrum with the same lines measured on Earth", "Yes."), [("By measuring its temperature", "They compare spectral lines."), ("By measuring its size", "They compare spectral lines."), ("By timing its orbit", "They compare spectral lines.")], form=P),
m(UN, "d-spectra", "easy", r"The diagram shows spectra from the Sun and from a distant galaxy. What does it show?", ("The galaxy's light is redshifted, so it is moving away", "Yes."), [("The galaxy is moving towards us", "That would shift the lines to the violet end."), ("The galaxy contains different elements", "The pattern of lines is the same."), ("The galaxy is not moving", "The lines have shifted.")], figure=SPECTRA, form=D),
m(SL, "d-low-a", "easy", r"**Extended:** the diagram shows the life cycle of a Sun-like star. What is stage A?", ("Protostar", "Yes."), [("White dwarf", "That's at the end."), ("Supernova", "That's for massive stars."), ("Black hole", "That's for massive stars.")], figure=LOW, form=D, ext=True),
ST(SN, "st-sun", "easy", r"The Sun is our nearest star.", [
  (r"State two substances that make up most of the Sun.", 2, "Hydrogen.\nHelium."),
  (r"Name the galaxy the Sun belongs to.", 1, "The Milky Way."),
  ("mcq", r"In which regions of the spectrum does the Sun radiate most of its energy?", [("Infrared, visible and ultraviolet", True, "Yes."), ("Radio waves only", False, "Mostly IR, visible and UV."), ("Gamma rays only", False, "Mostly IR, visible and UV."), ("Sound", False, "Sound isn't EM radiation.")]),
]),
ST(UN, "st-universe", "easy", r"Astronomers study light from distant galaxies.", [
  (r"State what is observed about the light from distant galaxies.", 1, "It is redshifted (its wavelengths are longer than expected)."),
  (r"State what this tells us about the galaxies.", 1, "They are moving away from us."),
  (r"Name the theory of the origin of the Universe that this supports.", 1, "The Big Bang Theory."),
]),
ST(SN, "st-ly", "easy", r"Astronomers use the light-year to measure distances to stars.", [
  (r"State what is meant by a light-year.", 1, "The distance light travels in space in one year."),
  (r"Explain why astronomers use light-years rather than metres.", 1, "Distances to stars are so large that numbers in metres are enormous and awkward."),
  (r"**Extended:** state the value of one light-year in metres.", 1, "9.5 × 10¹⁵ m."),
]),
# ============================== MEDIUM ==============================
m(SN, "fusion", "average", r"**Extended:** what process releases energy in a stable star?", ("Nuclear fusion of hydrogen into helium", "Yes."), [("Burning of hydrogen in oxygen", "It's nuclear fusion."), ("Nuclear fission of uranium", "Stars use fusion."), ("Radioactive decay of helium", "It's fusion.")], ext=True),
m(SN, "ly-value", "average", r"**Extended:** what is one light-year in metres?", ("9.5 × 10¹⁵ m", "Yes."), [("3.0 × 10⁸ m", "That's the distance light travels in one second."), ("1.5 × 10¹¹ m", "That's the Earth–Sun distance."), ("3.2 × 10⁷ m", "That's the number of seconds in a year.")], ext=True),
m(SN, "ly-time", "average", r"A galaxy is 2.5 million light-years away. What does this tell you about the light we see from it?", ("It left the galaxy 2.5 million years ago", "Yes."), [("It left 2.5 million seconds ago", "Light-years link to years."), ("It travels at 2.5 million m/s", "It travels at the speed of light."), ("It will arrive in 2.5 million years", "It has already arrived.")]),
m(SL, "protostar", "average", r"**Extended:** what is a protostar?", ("A collapsing cloud of gas and dust that heats up because of its own gravity", "Yes."), [("A star that has run out of hydrogen", "That's a red giant stage."), ("The remains of a supernova", "That's a neutron star or nebula."), ("A star made of protons only", "It's a collapsing, heating cloud.")], ext=True),
m(SL, "balance", "average", r"**Extended:** what is balanced in a stable star?", ("The inward force of gravity and an outward force due to the high temperature at its centre", "Yes."), [("Gravity and magnetism", "It's gravity and the outward force from the high temperature."), ("Fusion and fission", "It's a force balance."), ("Heat in and heat out only", "It's a force balance.")], ext=True),
m(SL, "white-dwarf", "average", r"**Extended:** what is left at the centre of a planetary nebula?", ("A white dwarf", "Yes."), [("A black hole", "That's from a supernova."), ("A neutron star", "That's from a supernova."), ("A planet", "A white dwarf.")], ext=True),
m(SL, "supernova", "average", r"**Extended:** what happens to a red supergiant at the end of its life?", ("It explodes as a supernova", "Yes."), [("It becomes a white dwarf directly", "That's for less massive stars."), ("It becomes a protostar", "That's the start."), ("It turns into a planet", "It explodes.")], ext=True),
m(SL, "remnant", "average", r"**Extended:** what can be left at the centre after a supernova?", ("A neutron star or a black hole", "Yes."), [("A white dwarf", "That's from a red giant."), ("A protostar", "That's a young star."), ("A red giant", "That's earlier.")], ext=True),
m(UN, "further-faster", "average", r"How does the redshift of a galaxy depend on its distance?", ("Further galaxies have larger redshifts", "Yes. They are moving away faster."), [("Further galaxies have smaller redshifts", "The opposite."), ("All galaxies have the same redshift", "It increases with distance."), ("Nearby galaxies have the largest redshift", "It increases with distance.")]),
m(UN, "cmbr-is", "average", r"**Extended:** what is the cosmic microwave background radiation (CMBR)?", ("Microwave radiation observed at all points in space, left over from shortly after the Universe formed", "Yes."), [("Radiation from mobile phones in space", "It's from the early Universe."), ("Microwaves from the Sun only", "It comes from every direction."), ("Radio waves from the Milky Way", "It's microwave radiation from the early Universe.")], ext=True),
m(UN, "h0", "average", r"**Extended:** what is the Hubble constant?", ("The ratio of a galaxy's recession speed to its distance from the Earth", "Yes. H₀ = v ÷ d."), [("The age of the Universe", "1/H₀ estimates the age."), ("The speed of light", "No."), ("The size of the Milky Way", "No.")], ext=True),
m(UN, "h0-value", "average", r"**Extended:** what is the current estimate of H₀?", ("2.2 × 10⁻¹⁸ per second", "Yes."), [("3.0 × 10⁸ m/s", "That's the speed of light."), ("9.5 × 10¹⁵ m", "That's a light-year."), ("2.2 × 10¹⁸ per second", "Check the sign of the power.")], ext=True),
m(UN, "distance-method", "average", r"**Extended:** how can the distance to a far galaxy be found?", ("From the brightness of a supernova in that galaxy", "Yes."), [("From its redshift alone", "Redshift gives its speed."), ("With a long tape measure", "Far too far."), ("From its colour", "From supernova brightness.")], ext=True),
m(UN, "speed-method", "average", r"**Extended:** how is the speed at which a galaxy moves away found?", ("From the change in wavelength (redshift) of its starlight", "Yes."), [("From the brightness of a supernova", "That gives distance."), ("From its size", "From its redshift."), ("From the CMBR", "From its redshift.")], ext=True),
W(SL, "def-protostar", "definition", 1, "average", r"**Extended:** define a protostar.", "An interstellar cloud (of gas and dust) that is collapsing and increasing in temperature due to its internal gravitational attraction.", ext=True),
W(UN, "def-cmbr", "definition", 1, "average", r"**Extended:** state what is meant by the CMBR.", "Microwave radiation (of a specific frequency) observed at all points in space around us.", ext=True),
W(UN, "def-h0", "definition", 1, "average", r"**Extended:** define the Hubble constant.", "The ratio of the speed at which a galaxy is moving away from the Earth to its distance from the Earth (H₀ = v ÷ d).", ext=True),
W(SL, "short-planetary", "short", 2, "average", r"**Extended:** describe what happens to a red giant formed from a less massive star.", "Its outer layers drift away to form a planetary nebula.\nA white dwarf is left at its centre.", ext=True),
W(UN, "short-cmbr", "short", 2, "average", r"**Extended:** explain why the CMBR is evidence for the Big Bang.", "It was produced shortly after the Universe was formed and is found in every direction.\nIts wavelength has been stretched into the microwave region by the expansion of the Universe.", ext=True),
W(SN, "short-energy", "short", 2, "average", r"**Extended:** explain where the Sun's energy comes from.", "Nuclear fusion reactions in its core.\nHydrogen nuclei fuse to form helium, releasing energy.", ext=True),
W(SN, "calc-ly", "calculation", 3, "average", r"**Extended:** show that one light-year is about 9.5 × 10¹⁵ m. (Speed of light = 3.0 × 10⁸ m/s)", "One year = 365 × 24 × 3600 = 3.15 × 10⁷ s.\nDistance = speed × time = 3.0 × 10⁸ × 3.15 × 10⁷.\n= 9.5 × 10¹⁵ m.", ext=True),
W(UN, "calc-d", "calculation", 2, "average", r"**Extended:** a galaxy is moving away at 6.6 × 10⁶ m/s. Using H₀ = 2.2 × 10⁻¹⁸ /s, calculate its distance.", "d = v ÷ H₀ = 6.6 × 10⁶ ÷ 2.2 × 10⁻¹⁸.\nd = 3.0 × 10²⁴ m.", ext=True),
W(UN, "calc-age", "calculation", 2, "average", r"**Extended:** use H₀ = 2.2 × 10⁻¹⁸ /s to estimate the age of the Universe in seconds.", "Age ≈ 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸.\nAge ≈ 4.5 × 10¹⁷ s.", ext=True),
W(SL, "desc-birth", "descriptive", 3, "average", r"**Extended:** describe how a star forms.", "An interstellar cloud of gas and dust (containing hydrogen) starts to collapse under gravity.\nAs it collapses it heats up, forming a protostar.\nWhen it is hot enough for fusion, and gravity is balanced by the outward force from the high temperature, it becomes a stable star.", ext=True),
W(SL, "desc-massive", "descriptive", 3, "average", r"**Extended:** describe what happens to a star much more massive than the Sun when its core hydrogen runs out.", "It expands to form a red supergiant.\nThis explodes as a supernova, forming a nebula containing hydrogen and new heavier elements.\nA neutron star or a black hole is left at the centre.", ext=True),
W(UN, "desc-bigbang", "descriptive", 3, "average", r"Explain how the redshift of galaxies supports the Big Bang Theory.", "Light from distant galaxies is redshifted, so they are moving away from us.\nThe further away a galaxy is, the greater its redshift (the faster it recedes), so the Universe is expanding.\nIf the expansion is traced back, all the matter was once at a single point: the Big Bang."),
PLOT(UN, "x-plot-hubble", "average", r"**Extended:** astronomers measure the distances d and recession speeds v of six galaxies. Plot v against d, draw the line of best fit and find its gradient.",
    [(1.0, 2.4), (2.0, 4.2), (3.0, 6.8), (4.0, 8.6), (5.0, 11.2), (6.0, 13.0)], ("distance / 10²⁴ m", 6, 1), ("speed / 10⁶ m/s", 14, 2),
    "the Hubble constant (in units of 10⁻¹⁸ /s)", "v ÷ d is the Hubble constant: a gradient of about {m} × 10⁶ ÷ 10²⁴ = {m} × 10⁻¹⁸ per second, close to the accepted 2.2 × 10⁻¹⁸ /s.",
    gradient_unit="× 10⁻¹⁸ /s", ext=True),
m(UN, "d-hubble-read", "average", r"**Extended:** use the graph to find the recession speed of a galaxy 5.0 × 10²⁴ m away.", ("1.1 × 10⁷ m/s", "Yes. 11 × 10⁶ m/s."), [("2.2 × 10⁷ m/s", "That's at 10 × 10²⁴ m."), ("5.0 × 10⁶ m/s", "Read the speed axis: 11 × 10⁶."), ("1.1 × 10²⁴ m/s", "Mixed up the axes.")], figure=HUBBLE, form=D, ext=True),
m(SL, "d-low-b", "average", r"**Extended:** in the diagram of a Sun-like star's life, what is stage B?", ("A planetary nebula with a white dwarf", "Yes."), [("A supernova", "That's for massive stars."), ("A black hole", "That's for massive stars."), ("A protostar", "That's stage A.")], figure=LOW, form=D, ext=True),
ST(UN, "st-hubble", "average", r"**Extended:** a galaxy is 4.5 × 10²⁴ m from the Earth. H₀ = 2.2 × 10⁻¹⁸ /s.", [
  (r"Calculate the speed at which the galaxy is moving away.", 2, "v = H₀d = 2.2 × 10⁻¹⁸ × 4.5 × 10²⁴.\nv = 9.9 × 10⁶ m/s."),
  (r"State how this speed could be measured directly.", 1, "From the redshift (change in wavelength) of the galaxy's starlight."),
  (r"State how the distance could be measured.", 1, "From the brightness of a supernova in the galaxy."),
], ext=True),
ST(SL, "st-life", "average", r"**Extended:** the Sun is a stable star that will eventually change.", [
  (r"Explain why the Sun is stable at present.", 2, "The inward force of gravity\nis balanced by the outward force due to the high temperature in its centre."),
  (r"State what the Sun will become when it runs out of hydrogen in its core.", 1, "A red giant."),
  (r"State what will finally be left at its centre.", 1, "A white dwarf."),
], ext=True),
ST(SN, "st-distance", "average", r"**Extended:** Sirius is 8.6 light-years from the Earth. (1 light-year = 9.5 × 10¹⁵ m)", [
  (r"State how long light takes to reach us from Sirius.", 1, "8.6 years."),
  (r"Calculate the distance to Sirius in metres.", 2, "8.6 × 9.5 × 10¹⁵.\n= 8.2 × 10¹⁶ m."),
  ("mcq", r"Which statement about Sirius is correct?", [("It is much further away than the Sun", True, "Yes."), ("It is in another galaxy", False, "It's in the Milky Way."), ("It is closer than the Sun", False, "The Sun is the nearest star."), ("It is a planet", False, "It's a star.")]),
], ext=True),
# ============================== DIFFICULT ==============================
m(SN, "milky-ly", "difficult", r"Light takes about 100 000 years to cross the Milky Way. What does this tell you?", ("The Milky Way is about 100 000 light-years across", "Yes."), [("The Milky Way is 100 000 years old", "It's a distance."), ("Light is slow in galaxies", "It travels at its normal speed."), ("The Milky Way is 100 000 km wide", "Light-years.")]),
m(SN, "old-light", "difficult", r"When you look at a star 500 light-years away, what do you see?", ("The star as it was 500 years ago", "Yes. The light left it 500 years ago."), [("The star as it is now", "The light took 500 years to arrive."), ("The star as it will be in 500 years", "It's the past."), ("Nothing", "You see old light.")]),
m(SL, "elements", "difficult", r"**Extended:** where do heavy elements such as iron and gold in the Earth come from?", ("Stars and supernovae that existed before the Solar System", "Yes. Supernova nebulae contain new heavier elements."), [("The Big Bang", "That made mainly hydrogen and helium."), ("Chemical reactions on Earth", "They can't make new elements."), ("The Sun's current fusion", "The Sun makes helium now.")], ext=True),
m(SL, "mass-decides", "difficult", r"**Extended:** what decides whether a star ends as a white dwarf or as a neutron star or black hole?", ("Its mass", "Yes."), [("Its colour at birth", "It's the mass."), ("Its distance from the Earth", "No."), ("The number of planets it has", "It's the mass.")], ext=True),
m(SL, "new-stars", "difficult", r"**Extended:** what can happen to the nebula left after a supernova?", ("It can form new stars with orbiting planets", "Yes."), [("It always becomes a black hole", "The nebula can form new stars."), ("It turns back into the same star", "New stars form."), ("Nothing: it disappears", "It can form new stars and planets.")], ext=True),
m(SL, "hydrogen-runs", "difficult", r"**Extended:** why does a star eventually leave the stable stage?", ("It runs out of hydrogen in its centre to fuse", "Yes."), [("It gets too cold", "Fuel runs out in its core."), ("Its gravity disappears", "Gravity remains."), ("It is hit by a comet", "It runs out of fuel.")], ext=True),
m(UN, "every-direction", "difficult", r"Galaxies in every direction are moving away from us. Does this mean we are at the centre of the Universe?", ("No: in an expanding Universe, observers in every galaxy see the others moving away", "Yes."), [("Yes", "Every galaxy would see the same."), ("Only in the Milky Way's direction", "It's everywhere."), ("Yes, because the Sun is special", "Every observer sees the same.")]),
m(UN, "age-years", "difficult", r"**Extended:** 1 ÷ H₀ is about 4.5 × 10¹⁷ s. About how many years is that?", ("1.4 × 10¹⁰ years", "Yes. Divide by 3.15 × 10⁷ s per year."), [("4.5 × 10¹⁷ years", "Convert seconds to years."), ("1.4 × 10²⁵ years", "Divide, don't multiply."), ("4.5 × 10⁹ years", "That's the age of the Earth.")], ext=True),
m(UN, "single-point", "difficult", r"**Extended:** what does d ÷ v = 1 ÷ H₀ being the same for all galaxies suggest?", ("All the matter in the Universe was once together at a single point", "Yes."), [("Galaxies are all the same distance away", "It's the same ratio, not distance."), ("Galaxies move at the same speed", "Further ones are faster."), ("The Universe is not expanding", "It is expanding.")], ext=True),
m(UN, "cmbr-stretch", "difficult", r"**Extended:** why is the CMBR now in the microwave region?", ("The expansion of the Universe has stretched its wavelength", "Yes."), [("It was always microwaves", "It started at much shorter wavelengths."), ("It is produced by stars today", "It comes from the early Universe."), ("It has been absorbed by dust", "It has been stretched.")], ext=True),
m(UN, "double-d", "difficult", r"**Extended:** galaxy Q is twice as far away as galaxy P. How does Q's recession speed compare?", ("It is twice as fast", "Yes. v = H₀d."), [("It is half as fast", "Further is faster."), ("The same", "v is proportional to d."), ("Four times as fast", "Directly proportional: twice.")], ext=True),
m(UN, "supernova-d", "difficult", r"**Extended:** why can a particular type of supernova be used to find the distance to a galaxy?", ("Its true brightness is known, so how dim it appears shows how far away it is", "Yes."), [("Supernovae are always red", "It's about known brightness."), ("Supernovae don't move", "It's about brightness."), ("Supernovae are nearby", "They are seen in distant galaxies.")], ext=True),
m(UN, "blueshift", "difficult", r"The Andromeda galaxy's light is shifted towards shorter wavelengths. What does this tell you?", ("Andromeda is moving towards us", "Yes. A blueshift."), [("Andromeda is moving away", "That would be a redshift."), ("Andromeda is not moving", "Its lines are shifted."), ("The Universe is shrinking", "One nearby galaxy can move towards us while the Universe expands.")]),
m(SN, "uv-ir", "difficult", r"Why do space telescopes study the Sun in infrared and ultraviolet as well as visible light?", ("The Sun radiates a lot of its energy in these regions, and UV is largely absorbed by the atmosphere", "Yes."), [("The Sun gives out only IR and UV", "It gives out visible too."), ("Visible light from the Sun doesn't reach space", "It does."), ("IR and UV travel faster", "All EM waves travel at the same speed.")]),
W(SL, "def-supernova", "definition", 1, "difficult", r"**Extended:** state what is meant by a supernova.", "The explosion of a red supergiant (very massive star) at the end of its life.", ext=True),
W(SN, "def-mw", "definition", 1, "difficult", r"State the approximate diameter of the Milky Way.", "About 100 000 light-years."),
W(UN, "def-age", "definition", 1, "difficult", r"**Extended:** state what 1 ÷ H₀ represents.", "An estimate of the age of the Universe.", ext=True),
W(SL, "short-nebula", "short", 2, "difficult", r"**Extended:** explain why the nebula from a supernova is different from the cloud that formed the original star.", "It contains new heavier elements made in the star and in the supernova.\nThe original cloud was mainly hydrogen (and helium).", ext=True),
W(UN, "short-age", "short", 2, "difficult", r"**Extended:** explain why 1 ÷ H₀ gives an estimate of the age of the Universe.", "d ÷ v is the time a galaxy has taken to reach distance d at speed v, starting from the same point.\nSince v ÷ d = H₀ for all galaxies, this time (1 ÷ H₀) is the same for all: the time since the expansion began.", ext=True),
W(SN, "short-old", "short", 2, "difficult", r"Explain why looking at very distant galaxies lets astronomers see the Universe as it was long ago.", "Light takes a very long time to travel such huge distances (millions or billions of years).\nSo the light we see now left the galaxies long ago, showing them as they were then."),
W(UN, "calc-age-years", "calculation", 3, "difficult", r"**Extended:** use H₀ = 2.2 × 10⁻¹⁸ /s to estimate the age of the Universe in years. (1 year = 3.15 × 10⁷ s)", "Age = 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸.\n= 4.5 × 10¹⁷ s.\nIn years: 4.5 × 10¹⁷ ÷ 3.15 × 10⁷ = 1.4 × 10¹⁰ years.", ext=True),
W(UN, "calc-h0", "calculation", 2, "difficult", r"**Extended:** a galaxy at 8.0 × 10²⁴ m is receding at 1.8 × 10⁷ m/s. Calculate the value of H₀ given by these data.", "H₀ = v ÷ d = 1.8 × 10⁷ ÷ 8.0 × 10²⁴.\nH₀ = 2.3 × 10⁻¹⁸ /s.", ext=True),
W(SN, "calc-mw-m", "calculation", 2, "difficult", r"**Extended:** the Milky Way is about 100 000 light-years across. Calculate its diameter in metres. (1 light-year = 9.5 × 10¹⁵ m)", "Diameter = 100 000 × 9.5 × 10¹⁵.\n= 9.5 × 10²⁰ m.", ext=True),
W(SL, "desc-full", "descriptive", 4, "difficult", r"**Extended:** compare the life cycles of a star like the Sun and a star much more massive than the Sun, after the stable stage.", "Both stars run out of hydrogen in their centres.\nThe Sun-like star expands into a red giant; the massive star into a red supergiant.\nThe red giant forms a planetary nebula with a white dwarf at its centre.\nThe red supergiant explodes as a supernova, forming a nebula with heavier elements and leaving a neutron star or black hole.", ext=True),
W(UN, "desc-evidence", "descriptive", 4, "difficult", r"**Extended:** describe two pieces of evidence for the Big Bang Theory and explain how each supports it.", "Redshift: light from distant galaxies is redshifted, more so for further galaxies.\nSo galaxies are moving apart and the Universe is expanding from a single point.\nCMBR: microwave radiation is observed from all directions in space.\nIt is radiation from shortly after the Universe formed, stretched to microwave wavelengths by the expansion.", ext=True),
W(SL, "desc-stable", "descriptive", 3, "difficult", r"**Extended:** explain how a protostar becomes a stable star, and what keeps it stable.", "Gravity makes the cloud collapse, so it gets hotter and denser.\nWhen the centre is hot enough, hydrogen nuclei fuse into helium, releasing energy.\nThe outward force due to the high temperature then balances the inward pull of gravity, so the star is stable.", ext=True),
NUM(UN, "x-h0-num", "difficult", r"**Extended:** a galaxy 6.0 × 10²⁴ m away recedes at 1.4 × 10⁷ m/s. Calculate H₀ in units of 10⁻¹⁸ /s, to 2 significant figures.", 2.3, 0.05, "H₀ = 1.4 × 10⁷ ÷ 6.0 × 10²⁴ = 2.3 × 10⁻¹⁸ /s.", sigfigs=(2, 2), ext=True, form=P),
m(UN, "d-hubble-gradient", "difficult", r"**Extended:** what does the gradient of the graph shown represent?", ("The Hubble constant", "Yes. v ÷ d."), [("The age of the Universe", "That's 1 ÷ gradient."), ("The speed of light", "No."), ("The distance to the nearest galaxy", "It's v ÷ d.")], figure=HUBBLE, form=D, ext=True),
m(SL, "d-high", "difficult", r"**Extended:** the diagram shows the end of a massive star's life. What are X and Y?", ("X supernova; Y neutron star or black hole", "Yes."), [("X white dwarf; Y planetary nebula", "That's a Sun-like star."), ("X protostar; Y stable star", "Those are early stages."), ("X red giant; Y supernova", "The supergiant comes before X.")], figure=HIGH, form=D, ext=True),
ST(UN, "st-cmbr", "difficult", r"**Extended:** the CMBR was discovered in the 1960s.", [
  (r"Describe the CMBR.", 1, "Microwave radiation of a specific frequency observed at all points in space."),
  (r"Explain how it was produced and why it is now microwaves.", 2, "It was produced shortly after the Universe formed (at much shorter wavelengths).\nAs the Universe expanded, the radiation was stretched into the microwave region."),
  (r"State one other piece of evidence for the Big Bang.", 1, "The redshift of light from distant galaxies (the further the galaxy, the bigger the redshift)."),
], ext=True),
ST(UN, "st-age", "difficult", r"**Extended:** a galaxy is observed 2.0 × 10²⁵ m away, moving away at 4.4 × 10⁷ m/s.", [
  (r"Calculate H₀ from these data.", 2, "H₀ = v ÷ d = 4.4 × 10⁷ ÷ 2.0 × 10²⁵.\nH₀ = 2.2 × 10⁻¹⁸ /s."),
  (r"Calculate d ÷ v for this galaxy.", 1, "2.0 × 10²⁵ ÷ 4.4 × 10⁷ = 4.5 × 10¹⁷ s."),
  (r"State what d ÷ v estimates and what this suggests about the early Universe.", 2, "The age of the Universe.\nAll the matter in the Universe was once at a single point."),
], ext=True),
ST(SL, "st-cycle", "difficult", r"**Extended:** a star 20 times the mass of the Sun reaches the end of its stable stage.", [
  (r"State what it becomes when most of the hydrogen in its centre has been converted to helium.", 1, "A red supergiant."),
  (r"Describe what happens next and what is left.", 2, "It explodes as a supernova.\nA neutron star or black hole is left at the centre, inside a nebula."),
  (r"Explain why the nebula is important for forming planets like the Earth.", 1, "It contains new heavier elements, which can form new stars and rocky planets."),
], ext=True),
]

if __name__ == "__main__":
    build("igcse-physics", "stars-universe", QS)
