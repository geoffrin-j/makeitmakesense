"""IGCSE Physics 3.3 Electromagnetic spectrum: practice bank. Run: python3 scripts/practice/igcse-physics/u3_3.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-physics"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, build, graph, panels
from optics import spectrum

ES, CM = "em-spectrum", "communication"
P, D = "practical", "diagram"


def m(topic, name, level, q, right, wrongs, ext=False, form=None, figure=None):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs], ext=ext, form=form, figure=figure)


SPEC = spectrum("The electromagnetic spectrum drawn as seven boxes in order of increasing frequency. The boxes read: radio waves, A, infrared, visible, B, X-rays, C.",
                ["radio", "A", "infrared", "visible", "B", "X-rays", "C"])
SPEC2 = spectrum("Seven boxes for the electromagnetic spectrum in order of increasing frequency. The first box reads radio, the fourth reads visible, and the second box is labelled P.",
                 ["radio", "P", "", "visible", "", "", ""])
def sig(alt, kind):
    if kind == "analogue":
        import math
        pts = [(round(i / 10, 2), round(2 + 1.5 * math.sin(i / 10 * 1.6) * math.cos(i / 40), 3)) for i in range(0, 101)]
        return graph(alt, ("time", 10, None), ("signal", 4, None), [{"points": pts, "smooth": True}])
    bits = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1]
    pts = []
    for k, b in enumerate(bits):
        y = 3 if b else 1
        pts += [(k, y), (k + 1, y)]
    return graph(alt, ("time", 10, None), ("signal", 4, None), [pts])
SIGS = panels("Two signals plotted against time. Panel (a) varies smoothly and continuously, taking many different values. Panel (b) jumps between just two levels, high and low.",
              sig("(a)", "analogue"), sig("(b)", "digital"))

QS = [
# ============================== EASY ==============================
m(ES, "order-low", "easy", r"Which region of the electromagnetic spectrum has the lowest frequency?", ("Radio waves", "Yes."), [("Gamma rays", "Gamma rays have the highest frequency."), ("Visible light", "Visible light is in the middle."), ("X-rays", "X-rays have a very high frequency.")]),
m(ES, "speed", "easy", r"How do the speeds of X-rays and radio waves in a vacuum compare?", ("They are the same", "Yes. All EM waves travel at the same speed in a vacuum."), [("X-rays are faster", "All EM waves have the same speed in a vacuum."), ("Radio waves are faster", "They're equal in a vacuum."), ("X-rays can't travel in a vacuum", "All EM waves can.")]),
m(ES, "between", "easy", r"Which region lies between visible light and X-rays?", ("Ultraviolet", "Yes."), [("Infrared", "Infrared is on the other side of visible light."), ("Microwaves", "Microwaves are below infrared."), ("Gamma rays", "Gamma rays are beyond X-rays.")]),
m(ES, "remote", "easy", r"Which type of radiation does a TV remote control use?", ("Infrared", "Yes. Short-range communication."), [("Ultraviolet", "UV is used for security marking."), ("Gamma rays", "Gamma rays are dangerous; they're used for sterilising."), ("X-rays", "X-rays are for scanning.")]),
m(ES, "oven", "easy", r"Which type of radiation heats food in a microwave oven?", ("Microwaves", "Yes."), [("Gamma rays", "Gamma rays are used to sterilise food, not cook it."), ("Radio waves", "The oven uses microwaves."), ("Ultraviolet", "UV isn't used in ovens.")]),
m(ES, "bones", "easy", r"Which radiation is used to take images of broken bones?", ("X-rays", "Yes."), [("Infrared", "Infrared is used for thermal imaging."), ("Microwaves", "Microwaves are for phones and cooking."), ("Radio waves", "Radio waves are for broadcasting.")]),
m(ES, "notes", "easy", r"Which radiation is used to detect fake bank notes?", ("Ultraviolet", "Yes. Real notes have marks that glow under UV."), [("Gamma rays", "Gamma rays are used for sterilising."), ("Radio waves", "Radio waves are for broadcasting."), ("X-rays", "X-rays are for scanning bodies and luggage.")]),
m(ES, "uv-harm", "easy", r"What harm can too much ultraviolet radiation do?", ("Damage to skin and eyes, which can lead to skin cancer", "Yes."), [("Internal heating of body cells", "That's microwaves."), ("Nothing at all", "UV damages skin and eyes."), ("Broken bones", "Radiation doesn't break bones.")]),
m(ES, "ir-harm", "easy", r"What is the main danger of too much infrared radiation?", ("Skin burns", "Yes."), [("Cancer of internal organs", "That's X-rays and gamma rays."), ("Internal heating of cells", "That's microwaves."), ("Deafness", "That's very loud sound.")]),
m(ES, "transverse", "easy", r"Electromagnetic waves are…", ("transverse waves that can travel through a vacuum", "Yes."), [("longitudinal waves that need a medium", "That describes sound."), ("transverse waves that need a medium", "EM waves can travel through a vacuum."), ("only visible light", "Visible light is one part of the EM spectrum.")]),
m(CM, "satellite", "easy", r"Which type of EM wave is mainly used to communicate with artificial satellites?", ("Microwaves", "Yes."), [("Gamma rays", "Gamma rays aren't used for communication."), ("Ultraviolet", "UV is absorbed by the atmosphere."), ("Infrared", "Satellites mainly use microwaves.")]),
m(CM, "geo-tv", "easy", r"Direct broadcast satellite television uses…", ("geostationary satellites", "Yes. A fixed dish can point at them."), [("low orbit satellites only", "Those move across the sky."), ("radio telescopes", "Those receive signals from space objects."), ("optical fibres in space", "It uses geostationary satellites.")]),
W(ES, "def-em", "definition", 1, "easy", r"State one property that all electromagnetic waves have in common.", "They all travel at the same speed in a vacuum (or: they are all transverse / can all travel through a vacuum)."),
W(CM, "def-geo", "definition", 1, "easy", r"State what is meant by a geostationary satellite.", "A satellite that stays above the same point on the Earth's surface (orbits once every 24 hours above the equator)."),
W(ES, "def-gamma-use", "definition", 1, "easy", r"State one use of gamma rays.", "Sterilising food or medical equipment (or detecting / treating cancer)."),
W(ES, "short-two-uses", "short", 2, "easy", r"State one use of radio waves and one use of microwaves.", "Radio waves: radio or television broadcasts (or astronomy, RFID).\nMicrowaves: mobile phones (or satellite television, microwave ovens)."),
W(ES, "short-xray-harm", "short", 2, "easy", r"Explain why a radiographer stands behind a screen when taking X-ray images.", "X-rays can cause mutation or damage to cells (and cancer).\nThe radiographer takes many X-rays a day, so must reduce their own exposure."),
W(CM, "short-dish", "short", 2, "easy", r"Explain why a satellite TV dish doesn't need to move to follow the satellite.", "The satellite is geostationary: it orbits once every 24 hours above the equator.\nSo it always stays above the same point on the Earth, in the same place in the sky."),
W(ES, "calc-radio", "calculation", 2, "easy", r"A radio wave has a frequency of 1.0 × 10⁶ Hz. Radio waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.", "λ = v ÷ f = 3.0 × 10⁸ ÷ 1.0 × 10⁶.\nλ = 300 m."),
W(ES, "calc-micro-f", "calculation", 2, "easy", r"Microwaves of wavelength 0.030 m travel at 3.0 × 10⁸ m/s. Calculate their frequency.", "f = v ÷ λ = 3.0 × 10⁸ ÷ 0.030.\nf = 1.0 × 10¹⁰ Hz."),
W(ES, "desc-uses", "descriptive", 3, "easy", r"Describe one use each of infrared, visible light and ultraviolet radiation.", "Infrared: TV remote controls (or electric grills, thermal imaging, intruder alarms).\nVisible light: seeing (vision) or photography (illumination).\nUltraviolet: detecting fake bank notes (or security marking, sterilising water)."),
W(ES, "desc-dangers", "descriptive", 3, "easy", r"Describe the harmful effects of excessive exposure to microwaves, infrared and ultraviolet radiation.", "Microwaves: internal heating of body cells.\nInfrared: skin burns.\nUltraviolet: damage to surface cells and eyes, leading to skin cancer and eye conditions."),
W(CM, "desc-satellites", "descriptive", 3, "easy", r"Describe the two kinds of artificial satellite used for satellite phones.", "Some satellite phones use low orbit satellites, which are close to the Earth and move across the sky.\nSome use geostationary satellites, which are high above the equator and stay over one point.\nBoth communicate with the phones mainly by microwaves."),
m(ES, "x-remote", "easy", r"A student wants to test which materials stop the infrared from a TV remote. What is the best method?", ("Hold each material between the remote and the TV at the same distance and see if the TV still responds", "Yes. Change only the material."), [("Shine the remote at a thermometer", "The signal is too weak to measure that way."), ("Measure the mass of each material", "Mass doesn't test whether it blocks infrared."), ("Use a different remote for each material", "Keep the remote the same.")], form=P),
m(ES, "d-ab", "easy", r"The diagram shows the EM spectrum. What are regions A, B and C?", ("A microwaves, B ultraviolet, C gamma rays", "Yes."), [("A ultraviolet, B microwaves, C gamma rays", "A is between radio and infrared: microwaves."), ("A microwaves, B gamma rays, C ultraviolet", "B is between visible and X-rays: ultraviolet."), ("A infrared, B ultraviolet, C radio", "Infrared is already shown; C is beyond X-rays: gamma.")], figure=SPEC, form=D),
m(CM, "d-signals", "easy", r"**Extended:** the diagram shows two signals. Which is digital?", ("(b), because it has only two values", "Yes."), [("(a), because it varies smoothly", "That describes an analogue signal."), ("Both", "Only (b) has just two levels."), ("Neither", "(b) is digital.")], figure=SIGS, form=D, ext=True),
ST(ES, "st-hospital", "easy", r"A hospital uses several types of electromagnetic radiation.", [
  (r"Name the radiation used to see a broken bone.", 1, "X-rays."),
  (r"Name the radiation used to sterilise surgical instruments.", 1, "Gamma rays."),
  (r"State one harmful effect of these two radiations on the body.", 1, "Mutation or damage to cells (can cause cancer)."),
  ("mcq", r"Which radiation has the highest frequency?", [("Gamma rays", True, "Yes."), ("X-rays", False, "Gamma rays are higher."), ("Ultraviolet", False, "UV is lower than X-rays."), ("Infrared", False, "Infrared is much lower.")]),
]),
ST(ES, "st-kitchen", "easy", r"A kitchen has a microwave oven, an electric grill and a lamp.", [
  (r"Name the EM radiation used by the electric grill to cook food.", 1, "Infrared."),
  (r"State the harmful effect of microwaves on the body.", 1, "Internal heating of body cells."),
  (r"Name the region of the spectrum that lies between microwaves and visible light.", 1, "Infrared."),
  ("mcq", r"How does the speed of light from the lamp compare with the speed of the microwaves in a vacuum?", [("They are the same", True, "Yes."), ("Light is faster", False, "All EM waves have the same speed in a vacuum."), ("Microwaves are faster", False, "They are equal."), ("Microwaves don't travel in a vacuum", False, "All EM waves do.")]),
]),
ST(CM, "st-sat", "easy", r"A family watches satellite television and uses mobile phones.", [
  (r"Name the type of EM wave used to send signals to and from the satellite.", 1, "Microwaves."),
  (r"State the type of satellite used for direct broadcast satellite television.", 1, "Geostationary."),
  (r"State one other use of microwaves in the home.", 1, "Cooking in a microwave oven (or mobile phones, Wi-Fi)."),
]),
# ============================== MEDIUM ==============================
m(ES, "order-wl", "average", r"Which list is in order of increasing wavelength?", ("Gamma rays, ultraviolet, infrared, radio waves", "Yes."), [("Radio waves, infrared, ultraviolet, gamma rays", "That's increasing frequency."), ("Ultraviolet, gamma rays, infrared, radio waves", "Gamma rays have the shortest wavelength."), ("Infrared, radio waves, ultraviolet, gamma rays", "Radio waves have the longest wavelength.")]),
m(ES, "c-value", "average", r"**Extended:** what is the speed of electromagnetic waves in a vacuum?", ("3.0 × 10⁸ m/s", "Yes. About the same in air."), [("340 m/s", "That's sound in air."), ("3.0 × 10⁶ m/s", "Check the power of ten: 10⁸."), ("1500 m/s", "That's sound in water.")], ext=True),
m(ES, "air", "average", r"**Extended:** how does the speed of light in air compare with its speed in a vacuum?", ("It is approximately the same", "Yes. Very slightly less."), [("It is half as fast", "It's almost the same."), ("It is much faster", "Nothing is faster than light in a vacuum."), ("Light can't travel in air", "It can.")], ext=True),
m(ES, "rfid", "average", r"Which radiation is used by RFID tags, such as contactless travel cards?", ("Radio waves", "Yes. Radio frequency identification."), [("Gamma rays", "Gamma rays are dangerous; not used for cards."), ("Ultraviolet", "UV is for security marks."), ("X-rays", "X-rays are for scanning.")]),
m(ES, "thermal", "average", r"Fire-fighters use cameras to find people in smoke-filled rooms. Which radiation do the cameras detect?", ("Infrared", "Yes. Thermal imaging: warm bodies emit more infrared."), [("Ultraviolet", "UV isn't used for thermal imaging."), ("X-rays", "X-rays aren't emitted by people."), ("Microwaves", "Thermal imaging uses infrared.")]),
m(ES, "water", "average", r"Which radiation is used to sterilise drinking water?", ("Ultraviolet", "Yes. It kills bacteria."), [("Infrared", "Infrared heats; UV sterilises water."), ("Radio waves", "Radio waves don't kill bacteria."), ("Visible light", "UV is used.")]),
m(ES, "cancer", "average", r"Which radiation is used both to detect and to treat cancer?", ("Gamma rays", "Yes."), [("Infrared", "Infrared is used for thermal imaging."), ("Radio waves", "Radio waves aren't used to kill cancer cells."), ("Microwaves", "Microwaves heat food.")]),
m(ES, "danger-order", "average", r"Which radiations can cause mutation of cells in the body?", ("X-rays and gamma rays", "Yes."), [("Radio waves and microwaves", "Their main effect is heating (microwaves)."), ("Infrared and visible light", "Infrared causes burns."), ("Microwaves and infrared", "These cause heating and burns.")]),
m(CM, "phones-why", "average", r"**Extended:** why do mobile phones use microwaves?", ("Microwaves can pass through some walls and need only a short aerial", "Yes."), [("Microwaves can pass through any material", "They pass through some walls, not everything."), ("Microwaves travel faster than other EM waves", "All EM waves have the same speed."), ("Microwaves need very long aerials", "They need short aerials.")], ext=True),
m(CM, "bluetooth", "average", r"**Extended:** which radiation does Bluetooth use?", ("Radio waves", "Yes."), [("Microwaves", "Mobile phones and Wi-Fi use microwaves; Bluetooth uses radio waves."), ("Infrared", "Remote controls use infrared."), ("Visible light", "Bluetooth uses radio waves.")], ext=True),
m(CM, "analogue", "average", r"**Extended:** what is an analogue signal?", ("A signal that varies continuously", "Yes."), [("A signal with only two values", "That's digital."), ("A signal carried by light only", "Analogue describes how it varies, not what carries it."), ("A signal with no noise", "All signals pick up noise.")], ext=True),
m(CM, "low-orbit", "average", r"Some satellite phones use low orbit satellites. Why are many such satellites needed?", ("Each one moves across the sky and only covers part of the Earth at a time", "Yes."), [("Each one stays above one point", "That's geostationary."), ("They use gamma rays", "They use microwaves."), ("They are too far away", "They are close to the Earth.")]),
W(ES, "def-order", "definition", 1, "average", r"Name the region of the EM spectrum with the shortest wavelength.", "Gamma rays."),
W(CM, "def-analogue", "definition", 1, "average", r"**Extended:** state what is meant by an analogue signal.", "A signal that varies continuously (can take any value within a range).", ext=True),
W(CM, "def-digital", "definition", 1, "average", r"**Extended:** state what is meant by a digital signal.", "A signal that has only two values (on and off, 1 and 0).", ext=True),
W(CM, "short-phones", "short", 2, "average", r"**Extended:** give two reasons why microwaves are used for mobile phones and wireless internet.", "Microwaves can penetrate (pass through) some walls.\nThey only need a short aerial for sending and receiving.", ext=True),
W(CM, "short-bt", "short", 2, "average", r"**Extended:** explain why Bluetooth headphones may lose their signal when the phone is in another room.", "Bluetooth uses radio waves, which pass through walls.\nBut the signal is weakened on passing through, so at longer range it may be too weak.", ext=True),
W(ES, "short-uv-sun", "short", 2, "average", r"Explain why people should use sun cream and sunglasses on bright sunny days.", "Sunlight contains ultraviolet radiation.\nToo much UV damages skin and eyes, leading to skin cancer and eye conditions."),
W(ES, "calc-micro-wl", "calculation", 2, "average", r"**Extended:** a mobile phone signal has a frequency of 1.8 GHz. Calculate its wavelength.", "λ = v ÷ f = 3.0 × 10⁸ ÷ 1.8 × 10⁹.\nλ = 0.17 m.", ext=True),
W(ES, "calc-uv-f", "calculation", 2, "average", r"**Extended:** ultraviolet radiation has a wavelength of 3.0 × 10⁻⁷ m. Calculate its frequency.", "f = v ÷ λ = 3.0 × 10⁸ ÷ 3.0 × 10⁻⁷.\nf = 1.0 × 10¹⁵ Hz.", ext=True),
W(ES, "desc-high", "descriptive", 3, "average", r"Describe one use and one harmful effect of X-rays, and one use of gamma rays.", "Use of X-rays: medical scanning (or airport security scanners).\nHarmful effect: mutation or damage to cells in the body.\nUse of gamma rays: sterilising food or medical equipment (or detecting / treating cancer)."),
W(CM, "desc-systems", "descriptive", 3, "average", r"**Extended:** name the type of EM radiation used by (a) Wi-Fi, (b) Bluetooth and (c) high-speed broadband in optical fibres.", "(a) Microwaves.\n(b) Radio waves.\n(c) Visible light or infrared.", ext=True),
W(CM, "desc-fibre", "descriptive", 3, "average", r"**Extended:** explain why optical fibres use visible light or infrared to carry cable television and broadband.", "Glass is transparent to visible light and some infrared, so the signal isn't absorbed.\nThe light is kept in the fibre by total internal reflection.\nVisible light and short-wavelength infrared can carry high rates of data.", ext=True),
W(ES, "prac-wl", "practical", 2, "average", r"A student shines a TV remote at the TV through sheets of paper, adding one sheet at a time. Describe how the results show how well paper absorbs infrared.", "Count the number of sheets at which the TV stops responding (keeping the distance and remote the same).\nThe fewer sheets needed to stop the signal, the better the material absorbs (blocks) infrared."),
m(ES, "d-p", "average", r"The diagram shows part of the EM spectrum. Which region is P, and what is one use of it?", ("Microwaves: satellite television", "Yes."), [("Infrared: TV remote controls", "Infrared is the third box."), ("Ultraviolet: detecting fake bank notes", "UV is beyond visible light."), ("Gamma rays: sterilising food", "Gamma rays are at the high-frequency end.")], figure=SPEC2, form=D),
m(CM, "d-noise", "average", r"**Extended:** both signals in the diagram pick up noise on a long cable. Which can be regenerated exactly at a repeater?", ("(b), because the repeater only has to decide between two levels", "Yes."), [("(a), because it varies smoothly", "Amplifying (a) amplifies the noise too."), ("Both equally", "Only the digital signal can be regenerated exactly."), ("Neither", "The digital one can be.")], figure=SIGS, form=D, ext=True),
ST(ES, "st-phone", "average", r"**Extended:** a mobile phone sends signals at a frequency of 900 MHz. The speed of electromagnetic waves is 3.0 × 10⁸ m/s.", [
  (r"Name the region of the EM spectrum used.", 1, "Microwaves."),
  (r"Calculate the wavelength of the signal.", 2, "λ = v ÷ f = 3.0 × 10⁸ ÷ 9.0 × 10⁸.\nλ = 0.33 m."),
  (r"Give one reason why this region is used for mobile phones.", 1, "It can pass through some walls (or only needs a short aerial)."),
  (r"State one possible harmful effect of excessive exposure to microwaves.", 1, "Internal heating of body cells."),
], ext=True),
ST(CM, "st-digital", "average", r"**Extended:** a radio station changes from analogue to digital broadcasting.", [
  (r"State the difference between an analogue and a digital signal.", 2, "An analogue signal varies continuously.\nA digital signal has only two values (1 and 0)."),
  (r"Explain why a digital signal keeps its quality over long distances.", 2, "All signals pick up noise as they travel.\nA digital signal can be regenerated accurately at repeaters, removing the noise."),
  ("mcq", r"Which is another benefit of digital signalling?", [("A higher rate of transmission of data", True, "Yes."), ("It travels faster than light", False, "Signals travel at the speed of the wave carrying them."), ("It needs no aerial", False, "It still needs an aerial."), ("It can't pick up noise", False, "It can; it can also be cleaned up.")]),
], ext=True),
ST(ES, "st-ir-uv", "average", r"Infrared and ultraviolet are on either side of visible light in the EM spectrum.", [
  (r"State which of the two has the higher frequency.", 1, "Ultraviolet."),
  (r"Give one use of infrared in the home.", 1, "TV remote control (or electric grill)."),
  (r"Give one use of ultraviolet.", 1, "Security marking (or detecting fake bank notes, sterilising water)."),
  (r"State one danger of each.", 2, "Infrared: skin burns.\nUltraviolet: skin cancer (damage to surface cells) or eye damage."),
]),
# ============================== DIFFICULT ==============================
m(ES, "f-ratio", "difficult", r"**Extended:** radiation A has a wavelength 1000 times that of radiation B. Both are EM waves. How do their frequencies compare?", ("A's frequency is 1000 times smaller", "Yes. Same speed, so f is inversely proportional to λ."), [("A's frequency is 1000 times larger", "Longer wavelength means lower frequency."), ("They have the same frequency", "Different wavelengths, same speed: different frequencies."), ("A travels 1000 times slower", "All EM waves have the same speed.")], ext=True),
m(ES, "identify", "difficult", r"**Extended:** an EM wave has a wavelength of 5 × 10⁻⁷ m. Which region is it in?", ("Visible light", "Yes. About 400–700 nm."), [("Microwaves", "Microwaves are millimetres to centimetres."), ("X-rays", "X-rays are around 10⁻¹⁰ m."), ("Radio waves", "Radio waves are metres or longer.")], ext=True),
m(ES, "xray-why", "difficult", r"Why are X-rays useful for imaging bones?", ("They pass through soft tissue but are absorbed more by bone", "Yes."), [("They are reflected by bone", "They are absorbed by bone."), ("They make bones glow", "They form a shadow image."), ("They pass through bone but not skin", "The opposite.")]),
m(ES, "security", "difficult", r"Airport security scanners use X-rays to check luggage. Which property makes this possible?", ("X-rays pass through some materials but are absorbed by dense ones such as metal", "Yes."), [("X-rays reflect off clothes", "They pass through most materials."), ("X-rays heat metals", "The point is different absorption."), ("X-rays are visible", "They're invisible; detectors form the image.")]),
m(ES, "gamma-food", "difficult", r"Food is sterilised with gamma rays. Why doesn't this make the food radioactive or hot?", ("Gamma rays kill bacteria by damaging their cells, but don't heat the food much or make it radioactive", "Yes."), [("Gamma rays cool the food", "They don't cool it."), ("Gamma rays only touch the packaging", "They pass through the food."), ("The food absorbs no gamma rays", "Some are absorbed and kill bacteria.")]),
m(ES, "astro", "difficult", r"Why do astronomers use radio telescopes as well as optical telescopes?", ("Many objects in space emit radio waves, and radio waves pass through clouds and dust", "Yes."), [("Radio waves travel faster than light", "Same speed in a vacuum."), ("Light can't travel through space", "It can."), ("Radio waves have the highest frequency", "They have the lowest.")]),
m(ES, "most-dangerous", "difficult", r"Why are gamma rays more dangerous than radio waves?", ("They have much higher frequency (and energy), so they can damage and mutate cells", "Yes."), [("They travel faster", "All EM waves travel at the same speed."), ("They have longer wavelengths", "They have far shorter wavelengths."), ("They are longitudinal", "All EM waves are transverse.")]),
m(CM, "geo-delay", "difficult", r"**Extended:** satellite phone calls via geostationary satellites have a noticeable delay. Why?", ("The satellite is very far away, so the signal takes time to travel up and back", "Yes. About 36 000 km up."), [("Microwaves are slow", "They travel at 3.0 × 10⁸ m/s; the distance is huge."), ("The satellite moves across the sky", "Geostationary satellites stay over one point."), ("The signal is digital", "The delay is due to the distance.")], ext=True),
m(CM, "low-vs-geo", "difficult", r"Why do low orbit satellite phones need less powerful transmitters than ones using geostationary satellites?", ("Low orbit satellites are much closer to the Earth", "Yes."), [("Low orbit satellites use gamma rays", "They use microwaves."), ("Low orbit satellites stay still", "They move across the sky."), ("Geostationary satellites are closer", "They are much further away.")]),
m(CM, "fibre-data", "difficult", r"**Extended:** why can optical fibres carry far more data than radio signals?", ("Visible light and infrared have much higher frequencies, so they can carry higher rates of data", "Yes."), [("Light is faster than radio", "Same speed in a vacuum."), ("Fibres use sound", "They use light or infrared."), ("Radio waves can't carry data", "They can, but at lower rates.")], ext=True),
m(CM, "sound-signal", "difficult", r"**Extended:** which statement about sending sound is correct?", ("Sound can be sent as an analogue signal or converted into a digital signal", "Yes."), [("Sound can only be sent as analogue", "It can be digitised."), ("Sound can only be sent as digital", "Analogue radio sends sound as analogue."), ("Sound can't be sent by EM waves", "It is turned into an electrical signal carried by EM waves.")], ext=True),
m(CM, "amp-noise", "difficult", r"**Extended:** an analogue signal is amplified after travelling a long way. What happens to the noise it has picked up?", ("It is amplified as well", "Yes. That's why quality falls."), [("It is removed", "That's what regeneration does for digital."), ("It disappears by itself", "It stays and is amplified."), ("It becomes digital", "It stays analogue.")], ext=True),
W(ES, "def-uv-use", "definition", 1, "difficult", r"State one use of ultraviolet radiation in security.", "Security marking (marks visible only under UV), or detecting fake bank notes."),
W(CM, "def-regen", "definition", 1, "difficult", r"**Extended:** state what is meant by regeneration of a digital signal.", "Restoring the signal at a repeater to its original clean form of 1s and 0s (removing the noise).", ext=True),
W(ES, "def-speed", "definition", 1, "difficult", r"**Extended:** state the speed of electromagnetic waves in a vacuum.", "3.0 × 10⁸ m/s.", ext=True),
W(CM, "short-wifi", "short", 2, "difficult", r"**Extended:** wireless internet and Bluetooth both pass through walls. Name the radiation each uses and state what happens to a Bluetooth signal as it passes through a wall.", "Wireless internet: microwaves; Bluetooth: radio waves.\nThe Bluetooth signal is weakened as it passes through the wall.", ext=True),
W(CM, "short-benefits", "short", 2, "difficult", r"**Extended:** give two benefits of digital signalling compared with analogue signalling.", "An increased rate of transmission of data.\nAn increased range, because the signal can be accurately regenerated (removing noise).", ext=True),
W(ES, "short-order", "short", 2, "difficult", r"Explain why the order of the EM spectrum by increasing frequency is the reverse of the order by increasing wavelength.", "All EM waves travel at the same speed in a vacuum, and v = fλ.\nSo a higher frequency must mean a shorter wavelength."),
W(ES, "calc-gamma", "calculation", 2, "difficult", r"**Extended:** gamma rays from a source have a frequency of 3.0 × 10²⁰ Hz. Calculate their wavelength.", "λ = v ÷ f = 3.0 × 10⁸ ÷ 3.0 × 10²⁰.\nλ = 1.0 × 10⁻¹² m.", ext=True),
W(CM, "calc-delay", "calculation", 3, "difficult", r"**Extended:** a geostationary satellite is 36 000 km above the Earth. A signal goes from the ground up to the satellite and back down. Calculate the time taken.", "Distance = 2 × 36 000 km = 72 000 000 m (7.2 × 10⁷ m).\ntime = distance ÷ speed = 7.2 × 10⁷ ÷ 3.0 × 10⁸.\ntime = 0.24 s.", ext=True),
W(ES, "desc-safe", "descriptive", 3, "difficult", r"Describe how the danger of EM radiation to people changes across the spectrum, from microwaves to gamma rays.", "Microwaves cause internal heating of body cells; infrared causes skin burns.\nUltraviolet damages surface cells and eyes, leading to skin cancer and eye conditions.\nX-rays and gamma rays (highest frequencies) can cause mutation or damage to cells deep in the body."),
W(CM, "desc-digital", "descriptive", 4, "difficult", r"**Extended:** explain why digital signals give better quality than analogue signals over long distances.", "As any signal travels, it weakens and picks up noise.\nSo it is boosted at intervals by amplifiers or repeaters.\nAmplifying an analogue signal amplifies the noise too, so the quality gets worse.\nA digital signal has only two levels, so the repeater can regenerate it exactly, removing the noise.", ext=True),
W(CM, "desc-satellite-types", "descriptive", 3, "difficult", r"Compare low orbit and geostationary satellites used for communication.", "Geostationary satellites orbit high above the equator once every 24 hours, so they stay above one point: used for direct broadcast TV and some satellite phones.\nLow orbit satellites are much closer to the Earth and move across the sky, so many are needed: used for some satellite phones.\nBoth communicate mainly using microwaves."),
m(ES, "x-uv-detect", "difficult", r"A student wants to show that a 'blacklight' lamp gives out ultraviolet. Which observation would show it?", ("A security mark on a bank note glows when lit by the lamp", "Yes. UV makes these marks fluoresce."), [("The lamp feels warm", "That's infrared."), ("A radio crackles near it", "That's radio interference."), ("A thermometer reading falls", "It wouldn't show UV.")], form=P),
m(ES, "d-wl-p", "difficult", r"**Extended:** the diagram shows part of the EM spectrum. Radiation P has a frequency of 1.0 × 10¹⁰ Hz. What is its wavelength?", ("0.03 m", "Yes. λ = 3.0 × 10⁸ ÷ 1.0 × 10¹⁰: microwaves."), [("30 m", "That's a radio wavelength; check the powers of ten."), ("3.0 × 10¹⁸ m", "That's v × f."), ("3 × 10⁻⁷ m", "That's ultraviolet.")], figure=SPEC2, form=D, ext=True),
m(CM, "d-which", "difficult", r"**Extended:** the diagram shows two ways of sending the same sound. Which way is used by modern broadband and digital radio, and why?", ("(b), because it can be regenerated accurately and carries more data", "Yes."), [("(a), because it uses only two levels", "(a) varies continuously."), ("(a), because it has no noise", "Both pick up noise."), ("(b), because it travels faster", "Both travel at the same speed.")], figure=SIGS, form=D, ext=True),
ST(ES, "st-spectrum-calc", "difficult", r"**Extended:** an X-ray machine produces X-rays of wavelength 1.0 × 10⁻¹⁰ m.", [
  (r"Calculate the frequency of the X-rays.", 2, "f = v ÷ λ = 3.0 × 10⁸ ÷ 1.0 × 10⁻¹⁰.\nf = 3.0 × 10¹⁸ Hz."),
  (r"Explain why X-rays produce an image of bones.", 2, "X-rays pass through soft tissue (flesh).\nBut they are absorbed by bone, so bones show as shadows on the detector."),
  (r"State the danger of X-rays and one way the radiographer is protected.", 2, "They can cause mutation or damage to cells (cancer).\nThe radiographer stands behind a (lead) screen or leaves the room."),
], ext=True),
ST(CM, "st-comms", "difficult", r"**Extended:** a house has Wi-Fi, a Bluetooth speaker, a satellite TV dish and fibre broadband.", [
  (r"Name the radiation used by the satellite dish and state the type of satellite it points at.", 2, "Microwaves.\nA geostationary satellite."),
  (r"Explain why the Wi-Fi works in most rooms of the house.", 1, "Microwaves can pass through some walls (and need only a short aerial)."),
  (r"Explain why the fibre broadband can carry a very high rate of data.", 1, "It uses visible light or infrared (short wavelength), which can carry high rates of data."),
  ("mcq", r"Which statement about the Bluetooth speaker is correct?", [("It uses radio waves, which are weakened as they pass through walls", True, "Yes."), ("It uses infrared, so it needs a clear line of sight", False, "Bluetooth uses radio waves."), ("It uses gamma rays", False, "Radio waves."), ("Its signal is never weakened", False, "Walls weaken it.")]),
], ext=True),
ST(ES, "st-sunbed", "difficult", r"Sunbeds use ultraviolet lamps to tan the skin.", [
  (r"State where ultraviolet lies in the spectrum compared with visible light, in terms of frequency.", 1, "It has a higher frequency than visible light."),
  (r"Describe two harmful effects of using a sunbed too often.", 2, "Damage to surface cells of the skin, which can lead to skin cancer.\nDamage to the eyes (eye conditions such as cataracts)."),
  (r"Suggest why users must wear goggles.", 1, "To protect the eyes from ultraviolet damage."),
  (r"Give one useful application of ultraviolet radiation.", 1, "Sterilising water (or security marking, detecting fake bank notes)."),
]),
]

if __name__ == "__main__":
    build("igcse-physics", "em-spectrum", QS)
