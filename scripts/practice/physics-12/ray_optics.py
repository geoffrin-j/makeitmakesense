"""Class 12 Physics, Chapter 9 Ray Optics and Optical Instruments: practice bank (72 items, 4 per form × level).
Run: python3 scripts/practice/physics-12/ray_optics.py   (numericals are checked in check() first)."""
import os, sys, math
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
os.environ["BANK_COURSE"] = "physics-12"
from bank import Q, M, AR, CASE, build

SM, ME, RI, TI, SS = "spherical-mirrors", "mirror-equation", "refraction-index", "total-internal-reflection", "spherical-surface"
TL, LP, PR, MI, TE = "thin-lenses", "lens-power", "prism", "microscope", "telescopes"


def mirror_v(u, f): return 1 / (1 / f - 1 / u)
def lens_v(u, f): return 1 / (1 / f + 1 / u)
def near(a, b, tol=0.01): return abs(a - b) <= tol * abs(b)


def check():
    d = math.radians
    assert near(mirror_v(-20, -15), -60) and near(-mirror_v(-20, -15) / -20, -3)      # m = -v/u = -3
    assert near(mirror_v(-30, 20), 12)                                                # convex mirror
    assert near(mirror_v(-10, -15), 30)                                               # virtual, m = +3
    assert near(lens_v(-30, 20), 60) and near(lens_v(-30, -15), -10)
    assert near(lens_v(-25, 20), 100) and near(lens_v(-10, 20), -20)
    assert near(lens_v(-20, 15), 60) and near(lens_v(-60, 15), 20)
    assert near(1 / (1 / 0.3 - 1 / 0.2), -0.6)                                       # +30 cm with -20 cm
    assert near(math.degrees(math.asin(1 / 1.5)), 41.8) and near(math.degrees(math.asin(1 / 2.42)), 24.4)
    assert near(math.sin(d(45)) / math.sin(d(30)), 1.414) and near(math.sin(d(50)) / math.sin(d(30)), 1.532)
    assert near(math.sin(d(49)) / math.sin(d(30)), 1.509)
    assert near(3e8 / math.sqrt(2), 2.12e8)
    assert near(1.5 * 12 / 0.5, 36) and near(1.5 / (0.05 - 1 / 30), 90)
    assert near(16 / 2 * 25 / 4, 50) and near(15 / 1.5 * (1 + 25 / 5), 60)
    f_w = 20 * 0.5 / (1.5 / 1.33 - 1); assert 77 < f_w < 79
    assert near((1.6 - 1) * 6, 3.6)
    assert near(12 / (4 / 3) + 6 / 1.5, 13)
    assert near(1 / (1 / 15 * 0.5 * 2), 15)                                           # biconvex R = 15, n = 1.5
    # mirror m = ±3 with f = -12: real at u = -16, virtual at u = -8
    assert near(mirror_v(-16, -12), -48) and near(mirror_v(-8, -12), 24)
    assert near(lens_v(-18, 12), 36) and near(lens_v(-24, 12), 24)


check()

QS = [
    # ===================== EASY =====================
    M(SM, "f-concave", 1, "easy", "A concave mirror has a radius of curvature of 30 cm. Its focal length, with sign, is", [
        ("−15 cm", True, "f = R/2, and the focus of a concave mirror is in front (negative)."),
        ("+15 cm", False, "A concave mirror's focus is on the incident side: negative."),
        ("−30 cm", False, "That's R. f = R/2."),
        ("−60 cm", False, "f = R/2, not 2R."),
    ]),
    M(RI, "towards", 1, "easy", "A ray of light bends towards the normal when it passes", [
        ("into an optically denser medium", True, "Light slows down and bends towards the normal."),
        ("into an optically rarer medium", False, "Then it bends away from the normal."),
        ("along the normal", False, "Along the normal it doesn't bend at all."),
        ("from glass into air", False, "That's into a rarer medium: away from the normal."),
    ]),
    M(LP, "power-50", 1, "easy", "The power of a convex lens of focal length 50 cm is", [
        ("+2 D", True, "P = 1/0.5 m."),
        ("+0.02 D", False, "Use metres: 50 cm = 0.5 m."),
        ("−2 D", False, "A convex lens has positive power."),
        ("+50 D", False, "P = 1/f with f in metres."),
    ]),
    M(TE, "m-20", 1, "easy", "A telescope has an objective of focal length 100 cm and an eyepiece of focal length 5 cm. Its magnifying power in normal adjustment is", [
        ("20", True, "m = f_o/f_e = 100/5."),
        ("0.05", False, "That's f_e/f_o: upside down."),
        ("105", False, "That's the tube length in cm."),
        ("500", False, "Divide, don't multiply."),
    ]),
    AR(TI, "ar-diamond", "easy",
       "A cut diamond sparkles brilliantly.",
       "Diamond has a small critical angle (about 24°), so light entering it is totally internally reflected many times.", 0, [
        "Correct. The light is trapped and reflected repeatedly before it escapes.",
        "R is the reason for the sparkle.",
        "R is true.",
        "Both are true.",
    ]),
    AR(ME, "ar-virtual", "easy",
       "A concave mirror can form a virtual image.",
       "A concave mirror always forms a real image.", 2, [
        "R is false: with the object inside F, the image is virtual.",
        "R is false.",
        "Correct. A is true (object between P and F); R is false.",
        "A is true.",
    ]),
    AR(PR, "ar-red", "easy",
       "A prism deviates red light more than violet light.",
       "The refractive index of glass is greater for red light than for violet.", 3, [
        "A is false: violet is deviated more.",
        "A is false.",
        "A is false.",
        "Correct. Both are false: n is greater for violet, so violet is deviated more.",
    ]),
    AR(MI, "ar-erect", "easy",
       "A simple microscope forms an erect image.",
       "The near point of a normal eye is about 25 cm.", 1, [
        "Both are true, but the near point doesn't explain why the image is erect (the object is inside F).",
        "Correct. Both are true, but R does not explain A.",
        "R is true.",
        "A is true: the image is virtual and erect.",
    ]),
    Q(SM, "focus", 2, "easy", "Define the principal focus of a concave mirror. How is its focal length related to its radius of curvature?",
      "The principal focus is the point on the principal axis where paraxial rays parallel to the axis meet after reflection from a concave mirror.\n"
      "Its focal length is half the radius of curvature: f = R/2."),
    Q(RI, "apparent", 2, "easy", "A mark at the bottom of a glass block 15 cm thick (n = 1.5) is viewed from directly above. Find its apparent depth and how much it appears raised.",
      "Apparent depth = real depth ÷ n = 15 ÷ 1.5 = 10 cm.\n"
      "So the mark appears raised by 15 − 10 = 5 cm."),
    Q(LP, "combo", 2, "easy", "Lenses of power +3 D and −1 D are placed in contact. Find the power and focal length of the combination.",
      "The powers add: P = +3 − 1 = +2 D.\n"
      "So f = 1/P = 1/2 m = 50 cm, a converging combination."),
    Q(TE, "aperture", 2, "easy", "Why does the objective of an astronomical telescope have a large focal length and a large aperture?",
      "A large focal length gives a large magnifying power, since m = f_o/f_e.\n"
      "A large aperture gathers more light, so faint objects can be seen, and gives better resolution."),
    Q(ME, "concave-3", 3, "easy", "An object is placed 20 cm in front of a concave mirror of focal length 15 cm. Find the position, magnification and nature of the image.",
      "Using the signs u = −20 cm and f = −15 cm: 1/v = 1/f − 1/u = −1/15 + 1/20 = −1/60, so v = −60 cm.\n"
      "The image is 60 cm in front of the mirror, and m = −v/u = −(−60)/(−20) = −3.\n"
      "So the image is real, inverted and three times the size of the object."),
    Q(TI, "critical", 3, "easy", "Define critical angle. How is it related to refractive index? Find the critical angle for glass of refractive index 1.5.",
      "The critical angle is the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°.\n"
      "It is related to the refractive index by sin i_c = 1/n.\n"
      "For glass, sin i_c = 1/1.5 = 0.667, so i_c ≈ 41.8°."),
    Q(TL, "convex-3", 3, "easy", "An object 3 cm tall is placed 30 cm in front of a convex lens of focal length 20 cm. Find the image position, size and nature.",
      "Using the signs u = −30 cm and f = +20 cm: 1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60, so v = +60 cm.\n"
      "The magnification is m = v/u = 60/(−30) = −2, so the image is 6 cm tall.\n"
      "It is real, inverted and magnified, 60 cm on the other side of the lens."),
    Q(MI, "magnifier", 3, "easy", "A magnifying glass has a focal length of 5 cm. Find its magnifying power when the image is formed (a) at the near point (25 cm), (b) at infinity. Describe the image.",
      "(a) With the image at the near point, m = 1 + D/f = 1 + 25/5 = 6.\n"
      "(b) With the image at infinity, m = D/f = 25/5 = 5.\n"
      "In both cases the image is virtual, erect and magnified."),
    CASE(TI, "case-fibre", "easy",
         "An optical fibre has a glass core of refractive index 1.50 surrounded by cladding of refractive index 1.45. Light travelling along the core hits the core–cladding boundary at large angles and is reflected back each time, so signals travel many kilometres with little loss.",
         [("The light stays in the core because of", [
              ("total internal reflection", True, "It hits the boundary above the critical angle."),
              ("refraction into the cladding", False, "If it refracted out, it would be lost."),
              ("dispersion", False, "Dispersion separates colours; it doesn't trap light."),
              ("diffraction", False, "The trapping is by total internal reflection."),
          ]),
          ("For this to happen, the cladding must have", [
              ("a lower refractive index than the core", True, "TIR needs denser → rarer."),
              ("a higher refractive index than the core", False, "Then light couldn't be totally reflected."),
              ("the same refractive index as the core", False, "Then there'd be no boundary to reflect from."),
              ("a mirror coating", False, "No coating is needed."),
          ]),
          ("The critical angle at the core–cladding boundary is about", [
              ("75°", True, "sin i_c = 1.45/1.50 = 0.967."),
              ("42°", False, "That's glass against air."),
              ("15°", False, "sin i_c = 1.45/1.50 is close to 1, so i_c is large."),
              ("90°", False, "That would need equal indices."),
          ]),
          ("Which is NOT a use of optical fibres?", [
              ("Correcting short sight", True, "Spectacle lenses do that."),
              ("Telephone and internet signals", False, "That's a main use."),
              ("Endoscopes to see inside the body", False, "That's a use."),
              ("Decorative lamps", False, "Fibres are used there too."),
          ])]),
    CASE(ME, "case-rearview", "easy",
         "A scooter's rear-view mirror is convex, with radius of curvature 2.0 m. A car is 9.0 m behind the scooter.",
         [("The focal length of the mirror is", [
              ("+1.0 m", True, "f = R/2, positive for convex."),
              ("−1.0 m", False, "Convex mirror: f positive."),
              ("+2.0 m", False, "That's R."),
              ("+4.0 m", False, "f = R/2."),
          ]),
          ("The image of the car is", [
              ("0.9 m behind the mirror", True, "1/v = 1/1 + 1/9 = 10/9, so v = 0.9 m."),
              ("1.0 m behind the mirror", False, "That's for an object at infinity."),
              ("9 m in front of the mirror", False, "A convex mirror forms a virtual image behind it."),
              ("1.125 m behind the mirror", False, "Check: 1/v = 1/f − 1/u = 1 + 1/9."),
          ]),
          ("The magnification is", [
              ("+0.1", True, "m = −v/u = −0.9/(−9)."),
              ("−0.1", False, "The image is erect: m is positive."),
              ("+10", False, "The image is diminished."),
              ("+1", False, "The image is much smaller."),
          ]),
          ("Convex mirrors are used here because they", [
              ("give a wide field of view with an erect image", True, "Diminished, virtual, erect images over a wide area."),
              ("give magnified images", False, "Images are diminished."),
              ("form real images", False, "They form virtual images."),
              ("have negative focal length", False, "Their focal length is positive."),
          ])]),
    CASE(TL, "case-camera", "easy",
         "A simple camera has a convex lens of focal length 5.0 cm. It photographs a tree far away and then a flower 30 cm in front of the lens.",
         [("For the distant tree, the image forms", [
              ("at the focal point, 5.0 cm behind the lens", True, "Object at infinity, image at F."),
              ("at 10 cm", False, "That's 2f."),
              ("in front of the lens", False, "A convex lens forms a real image behind it."),
              ("at infinity", False, "The object is at infinity; the image is at F."),
          ]),
          ("For the flower, the image distance is", [
              ("6.0 cm", True, "1/v = 1/5 − 1/30 = 5/30."),
              ("5.0 cm", False, "That's for a distant object."),
              ("4.3 cm", False, "Check signs: 1/v = 1/f + 1/u with u = −30."),
              ("25 cm", False, "Solve 1/v = 1/5 − 1/30."),
          ]),
          ("So to focus on the flower, the lens must move", [
              ("away from the film, by 1.0 cm", True, "From 5.0 cm to 6.0 cm."),
              ("towards the film, by 1.0 cm", False, "The image is now further away."),
              ("not at all", False, "The image distance changed."),
              ("away by 25 cm", False, "Only 1.0 cm."),
          ]),
          ("The image on the film is", [
              ("real and inverted", True, "Like all convex-lens images of objects beyond F."),
              ("virtual and erect", False, "That needs the object inside F."),
              ("real and erect", False, "Real images from a single lens are inverted."),
              ("virtual and inverted", False, "Virtual images are erect."),
          ])]),
    CASE(PR, "case-lab", "easy",
         "A student uses an equilateral glass prism (A = 60°). She finds that the angle of deviation is least, 38°, when the ray inside the prism is parallel to its base.",
         [("At minimum deviation, the angle of incidence equals", [
              ("the angle of emergence", True, "The path is symmetric."),
              ("the angle of the prism", False, "i = e at minimum deviation."),
              ("zero", False, "That's normal incidence."),
              ("90°", False, "That's grazing incidence."),
          ]),
          ("The angle of refraction inside at each face is", [
              ("30°", True, "r = A/2."),
              ("60°", False, "That's A."),
              ("49°", False, "That's i = (A + D_m)/2."),
              ("19°", False, "r = A/2 = 30°."),
          ]),
          ("The refractive index of the glass is about", [
              ("1.51", True, "sin 49°/sin 30° = 0.755/0.5."),
              ("1.33", False, "Use sin((A + D_m)/2)/sin(A/2)."),
              ("1.15", False, "Check: (60 + 38)/2 = 49°."),
              ("1.73", False, "That's for D_m = 60°."),
          ]),
          ("With white light, the colour deviated most is", [
              ("violet", True, "Glass has the largest n for violet."),
              ("red", False, "Red is deviated least."),
              ("green", False, "Violet is deviated most."),
              ("all equally", False, "n depends on colour: dispersion."),
          ])]),
    Q(ME, "derive-mirror", 5, "easy",
      "Derive the mirror equation 1/v + 1/u = 1/f for a concave mirror, and the expression m = −v/u for its magnification.",
      "Let an object AB form an image A′B′ in a concave mirror; a ray from A parallel to the axis reflects at M through F, and a ray from A to the pole P reflects symmetrically.\n"
      "For paraxial rays, triangles A′B′F and MPF are similar, so B′A′/BA = B′F/FP (since PM = BA).\n"
      "Triangles A′B′P and ABP are similar, so B′A′/BA = B′P/BP; hence (B′P − FP)/FP = B′P/BP.\n"
      "With signs B′P = −v, FP = −f and BP = −u, this gives (v − f)/f = v/u, which rearranges to 1/v + 1/u = 1/f.\n"
      "The image is inverted, so m = h′/h = −B′A′/BA = −B′P/BP = −v/u."),
    Q(TL, "derive-lensmaker", 5, "easy",
      "Derive the lens maker's formula for a thin lens and use it to obtain the thin lens formula.",
      "For the first surface (radius R₁), light from the object in medium n₁ enters the lens n₂: n₂/v₁ − n₁/u = (n₂ − n₁)/R₁.\n"
      "The image at v₁ acts as the object for the second surface (radius R₂), and the lens is thin: n₁/v − n₂/v₁ = (n₁ − n₂)/R₂.\n"
      "Adding the two equations gives n₁/v − n₁/u = (n₂ − n₁)(1/R₁ − 1/R₂).\n"
      "For an object at infinity v = f, so 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂), the lens maker's formula.\n"
      "Comparing the two results gives the thin lens formula 1/v − 1/u = 1/f."),
    Q(MI, "compound", 5, "easy",
      "Explain the working of a compound microscope, write the expression for its magnifying power with the final image at infinity, and calculate it for f_o = 2 cm, f_e = 4 cm, tube length 16 cm (D = 25 cm).",
      "The objective, of short focal length, forms a real, inverted, magnified image of a small object placed just beyond its focus.\n"
      "This image lies at the focal point of the eyepiece, which acts as a simple magnifier and forms the final image at infinity.\n"
      "The magnifying power is m = m_o × m_e = (L/f_o)(D/f_e), where L is the tube length.\n"
      "Here m_o = 16/2 = 8 and m_e = 25/4 = 6.25.\n"
      "So the magnifying power is 8 × 6.25 = 50, and the final image is inverted."),
    Q(TI, "tir-full", 5, "easy",
      "What is total internal reflection? State its two conditions, give the relation between critical angle and refractive index, and describe two applications.",
      "Total internal reflection is the complete reflection of light back into a denser medium at its boundary with a rarer medium.\n"
      "It happens only when light travels from a denser to a rarer medium, and when the angle of incidence exceeds the critical angle.\n"
      "The critical angle is related to the refractive index by sin i_c = 1/n.\n"
      "In optical fibres, light is totally reflected at the core–cladding boundary again and again, so it travels long distances.\n"
      "In totally reflecting prisms (45°–90°–45°), light is turned through 90° or 180°, as in binoculars; diamonds sparkle for the same reason."),

    # ===================== AVERAGE =====================
    M(ME, "at-c", 1, "average", "An object is at the centre of curvature of a concave mirror. Its image is", [
        ("at C, real, inverted and the same size", True, "u = 2f gives v = 2f and m = −1."),
        ("at F, real and diminished", False, "That's for an object at infinity."),
        ("behind the mirror, virtual", False, "Real images form for objects beyond F."),
        ("at infinity", False, "That's for an object at F."),
    ]),
    M(SS, "flat", 1, "average", "Putting R = ∞ in the formula for refraction at a spherical surface gives the relation for", [
        ("apparent depth at a plane surface", True, "v = u/n for viewing from air."),
        ("the critical angle", False, "That comes from sin r = 1 in Snell's law."),
        ("the lens maker's formula", False, "That needs two curved surfaces."),
        ("the mirror equation", False, "That's for reflection."),
    ]),
    M(PR, "n-30", 1, "average", "An equilateral prism gives a minimum deviation of 30°. Its refractive index is", [
        ("√2 ≈ 1.41", True, "sin 45°/sin 30° = 0.707/0.5."),
        ("1.5", False, "Use sin((60 + 30)/2)/sin 30°."),
        ("1.73", False, "That's sin 60°/sin 30°."),
        ("2", False, "sin 45° is 0.707, not 1."),
    ]),
    M(TE, "length", 1, "average", "A telescope has lenses of focal lengths 60 cm and 3 cm. Its length in normal adjustment is", [
        ("63 cm", True, "f_o + f_e."),
        ("57 cm", False, "Add, don't subtract."),
        ("20 cm", False, "That's the magnifying power."),
        ("180 cm", False, "Add the focal lengths."),
    ]),
    AR(TL, "ar-same-n", "average",
       "A glass lens (n = 1.5) dipped in a liquid of refractive index 1.5 behaves like a plane sheet of glass.",
       "Then $n_{21} = 1$, so the lens maker's formula gives $1/f = 0$.", 0, [
        "Correct. No refraction at either surface, so infinite focal length.",
        "R is exactly why.",
        "R is true.",
        "Both are true.",
    ]),
    AR(LP, "ar-dioptre", "average",
       "The power of a convex lens is positive.",
       "The dioptre is the SI unit of power of a lens.", 1, [
        "Both are true, but the unit doesn't explain the sign (convex lenses converge, f > 0).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    AR(SM, "ar-allrays", "average",
       "The relation f = R/2 holds for paraxial rays.",
       "The relation f = R/2 holds equally for rays far from the principal axis.", 2, [
        "R is false: wide rays focus closer to the mirror (spherical aberration).",
        "R is false.",
        "Correct. A is true; R is false: the derivation uses small-angle approximations.",
        "A is true.",
    ]),
    AR(TE, "ar-chromatic", "average",
       "Reflecting telescopes are free from chromatic aberration.",
       "In a Cassegrain telescope, a small convex secondary mirror reflects light back through a hole in the primary mirror.", 1, [
        "Both are true, but R describes the design, not why there are no colour fringes (mirrors reflect all colours alike).",
        "Correct. Both are true, but R doesn't explain A.",
        "R is true.",
        "A is true.",
    ]),
    Q(ME, "convex-2", 2, "average", "An object is 30 cm in front of a convex mirror of focal length 20 cm. Find the position and magnification of the image.",
      "With u = −30 cm and f = +20 cm: 1/v = 1/20 + 1/30 = 5/60, so v = +12 cm (behind the mirror).\n"
      "m = −v/u = −12/(−30) = +0.4: virtual, erect and diminished."),
    Q(TI, "n-45", 2, "average", "The critical angle of a medium is 45°. Find its refractive index and the speed of light in it (c = 3 × 10⁸ m/s).",
      "n = 1/sin 45° = √2 ≈ 1.41.\n"
      "The speed of light in it is v = c/n = 3 × 10⁸ / 1.41 ≈ 2.1 × 10⁸ m/s."),
    Q(SS, "parallel", 2, "average", "Parallel rays in air fall on the convex surface of a long glass rod (n = 1.5, R = 12 cm). Where do they meet inside the glass?",
      "With u = ∞, n₂/v = (n₂ − n₁)/R gives 1.5/v = 0.5/12.\n"
      "So v = 1.5 × 12/0.5 = 36 cm inside the rod."),
    Q(MI, "compound-2", 2, "average", "A compound microscope has f_o = 2 cm, f_e = 4 cm and tube length 16 cm. Find its magnifying power for the final image at infinity (D = 25 cm).",
      "m_o = L/f_o = 16/2 = 8 and m_e = D/f_e = 25/4 = 6.25.\n"
      "So m = m_o × m_e = 8 × 6.25 = 50."),
    Q(TL, "concave-3", 3, "average", "An object 6 cm tall is 30 cm in front of a concave lens of focal length 15 cm. Find the position, size and nature of the image.",
      "With u = −30 cm and f = −15 cm: 1/v = 1/f + 1/u = −1/15 − 1/30 = −1/10, so v = −10 cm.\n"
      "The magnification is m = v/u = (−10)/(−30) = 1/3, so the image is 2 cm tall.\n"
      "It is virtual, erect and diminished, 10 cm from the lens on the same side as the object."),
    Q(LP, "derive-combo", 3, "average", "Derive the expression for the effective focal length of two thin lenses in contact.",
      "The first lens alone forms an image I₁ of the object at v₁: 1/v₁ − 1/u = 1/f₁.\n"
      "I₁ acts as the object for the second lens, which forms the final image at v: 1/v − 1/v₁ = 1/f₂.\n"
      "Adding gives 1/v − 1/u = 1/f₁ + 1/f₂, so the combination has 1/f = 1/f₁ + 1/f₂ (P = P₁ + P₂)."),
    Q(PR, "derive-n", 3, "average", "Derive the relation n = sin((A + D_m)/2)/sin(A/2) for a prism.",
      "At minimum deviation the ray passes symmetrically, so i = e and r₁ = r₂ = r; since r₁ + r₂ = A, r = A/2.\n"
      "From δ = i + e − A, at minimum deviation D_m = 2i − A, so i = (A + D_m)/2.\n"
      "By Snell's law, n = sin i/sin r = sin((A + D_m)/2)/sin(A/2)."),
    Q(RI, "sunrise", 3, "average", "Explain why the Sun is visible before it actually rises, and why a ray passing through a glass slab emerges parallel to its original direction.",
      "The refractive index of the atmosphere increases closer to the Earth, so sunlight bends gradually towards the ground and the Sun appears higher than it really is.\n"
      "As a result it is visible about 2 minutes before actual sunrise (and after sunset).\n"
      "In a glass slab, the ray bends towards the normal at the first face and away from it by the same amount at the parallel second face, so it emerges parallel to the incident ray, only shifted sideways."),
    CASE(SS, "case-rod", "average",
         "One end of a long glass rod (n = 1.5) is ground into a convex hemispherical surface of radius 10 cm. A small lamp is placed on the axis in air in front of this end. Use n₂/v − n₁/u = (n₂ − n₁)/R.",
         [("With the lamp 30 cm from the surface, the image forms inside the rod at", [
              ("90 cm", True, "1.5/v = 0.05 − 1/30 = 1/60."),
              ("30 cm", False, "Solve 1.5/v = 0.05 − 0.0333."),
              ("45 cm", False, "Remember the factor 1.5 on the left."),
              ("60 cm", False, "That's 1/(1/60); multiply by 1.5."),
          ]),
          ("Moving the lamp to 20 cm from the surface makes the refracted rays", [
              ("parallel (image at infinity)", True, "1.5/v = 0.05 − 0.05 = 0."),
              ("meet at 30 cm", False, "That's for parallel incident light."),
              ("diverge from a point in air", False, "At exactly 20 cm the rays become parallel."),
              ("meet at 20 cm", False, "Check: the right side becomes zero."),
          ]),
          ("For parallel incident light, the image is at", [
              ("30 cm inside the rod", True, "1.5/v = 0.5/10."),
              ("20 cm", False, "That's n₁R/(n₂ − n₁), the first focal length on the air side."),
              ("10 cm", False, "That's R."),
              ("15 cm", False, "Solve 1.5/v = 0.05."),
          ]),
          ("This formula is valid only for", [
              ("paraxial rays", True, "Small-angle approximations are used."),
              ("all rays", False, "Wide rays don't meet at the same point."),
              ("normal incidence only", False, "It holds for any paraxial ray."),
              ("concave surfaces", False, "It holds for both, with signs."),
          ])]),
    CASE(MI, "case-micro", "average",
         "A school microscope has an objective of focal length 1.5 cm and an eyepiece of focal length 5 cm. The tube length is 15 cm. Take D = 25 cm.",
         [("The magnification of the objective is about", [
              ("10", True, "L/f_o = 15/1.5."),
              ("5", False, "That's D/f_e."),
              ("22.5", False, "Divide L by f_o."),
              ("0.1", False, "That's f_o/L."),
          ]),
          ("With the final image at infinity, the total magnifying power is", [
              ("50", True, "10 × 25/5."),
              ("60", False, "That's with the image at the near point."),
              ("15", False, "Multiply the two magnifications."),
              ("500", False, "m_e = 25/5 = 5."),
          ]),
          ("With the final image at the near point, it becomes", [
              ("60", True, "10 × (1 + 25/5) = 10 × 6."),
              ("50", False, "That's at infinity."),
              ("51", False, "Add 1 to m_e, not to the total."),
              ("40", False, "It increases at the near point."),
          ]),
          ("The final image seen is", [
              ("virtual and inverted", True, "Inverted by the objective, kept so by the eyepiece."),
              ("real and erect", False, "The final image is virtual."),
              ("virtual and erect", False, "The objective inverts it."),
              ("real and inverted", False, "The eyepiece forms a virtual image."),
          ])]),
    CASE(TI, "case-binoculars", "average",
         "Binoculars use right-angled isosceles glass prisms (angles 45°, 90°, 45°) to fold the light path. The glass has refractive index 1.5. Light enters normally through one face.",
         [("Light meets the hypotenuse at an angle of incidence of", [
              ("45°", True, "Entering normally through a short face."),
              ("90°", False, "It enters along the normal of the first face, then meets the hypotenuse at 45°."),
              ("30°", False, "The prism's angles are 45°."),
              ("0°", False, "That's at the entry face."),
          ]),
          ("The critical angle of the glass is about", [
              ("42°", True, "sin i_c = 1/1.5."),
              ("48°", False, "That's water."),
              ("24°", False, "That's diamond."),
              ("56°", False, "sin i_c = 0.667: 41.8°."),
          ]),
          ("At the hypotenuse the light is", [
              ("totally internally reflected, since 45° > 42°", True, "It is turned through 90°."),
              ("refracted out of the prism", False, "45° exceeds the critical angle."),
              ("partly reflected and partly refracted", False, "Above the critical angle, all is reflected."),
              ("absorbed", False, "It's reflected."),
          ]),
          ("If the prism were made of a material with n = 1.3, the light would", [
              ("refract out at the hypotenuse", True, "Its critical angle (~50°) exceeds 45°."),
              ("still be totally reflected", False, "sin i_c = 1/1.3 = 0.77: i_c ≈ 50°, more than 45°."),
              ("be turned through 180°", False, "It wouldn't be totally reflected at all."),
              ("not enter the prism", False, "It enters normally."),
          ])]),
    CASE(LP, "case-optician", "average",
         "An optician has three thin lenses: A (+2.5 D), B (−1.5 D) and C (focal length +20 cm). She places some of them in contact to make the lens a customer needs.",
         [("The power of lens C is", [
              ("+5 D", True, "1/0.20 m."),
              ("+0.05 D", False, "Use metres."),
              ("+20 D", False, "P = 1/f in metres."),
              ("−5 D", False, "C converges."),
          ]),
          ("A and B in contact have a focal length of", [
              ("+1.0 m", True, "P = +1 D."),
              ("+0.25 m", False, "Add the powers: 2.5 − 1.5."),
              ("−1.0 m", False, "The total power is positive."),
              ("+4.0 m", False, "f = 1/1."),
          ]),
          ("All three in contact have a power of", [
              ("+6 D", True, "2.5 − 1.5 + 5."),
              ("+9 D", False, "B is negative."),
              ("+4 D", False, "Include C (+5 D)."),
              ("+1 D", False, "Include C."),
          ]),
          ("For a customer needing −1.5 D, she should use", [
              ("lens B alone", True, "It's exactly −1.5 D."),
              ("A and B together", False, "That's +1 D."),
              ("lens A alone", False, "That's +2.5 D."),
              ("C alone", False, "That's +5 D."),
          ])]),
    Q(SS, "derive-surface", 5, "average",
      "Derive the relation n₂/v − n₁/u = (n₂ − n₁)/R for refraction at a convex spherical surface separating media of refractive indices n₁ and n₂.",
      "Let a point object O on the axis in medium n₁ form an image I in medium n₂; a ray from O meets the surface at N, with C the centre of curvature and NM perpendicular to the axis.\n"
      "With ∠NOM = α, ∠NCM = β, ∠NIM = γ, for paraxial rays α ≈ MN/OM, β ≈ MN/MC and γ ≈ MN/MI.\n"
      "From the triangles, the angle of incidence is i = α + β and the angle of refraction is r = β − γ.\n"
      "Snell's law for small angles gives n₁i = n₂r, so n₁(α + β) = n₂(β − γ), which leads to n₁/OM + n₂/MI = (n₂ − n₁)/MC.\n"
      "With OM = −u, MI = +v and MC = +R, this becomes n₂/v − n₁/u = (n₂ − n₁)/R."),
    Q(PR, "prism-full", 5, "average",
      "For a ray through a prism, show that δ = i + e − A. Describe how δ changes with i. Find the refractive index of a prism with A = 60° and D_m = 40°.",
      "The deviation is the sum of the deviations at the two faces: δ = (i − r₁) + (e − r₂).\n"
      "The normals at the faces meet at 180° − A, so r₁ + r₂ = A, giving δ = i + e − A.\n"
      "As i increases, δ first decreases, reaches a minimum D_m when the ray passes symmetrically (i = e), and then increases again.\n"
      "At minimum deviation n = sin((A + D_m)/2)/sin(A/2) = sin 50°/sin 30°.\n"
      "So n = 0.766/0.5 ≈ 1.53."),
    Q(TE, "telescope-full", 5, "average",
      "Describe how a refracting telescope forms an image in normal adjustment, write its magnifying power and length, and calculate them for f_o = 120 cm and f_e = 4 cm. Give two advantages of a reflecting telescope.",
      "The objective (long focal length, large aperture) forms a real, inverted image of a distant object at its focal point.\n"
      "In normal adjustment this image is at the focal point of the eyepiece, which forms the final image at infinity.\n"
      "The magnifying power is m = f_o/f_e = 120/4 = 30, and the length is f_o + f_e = 124 cm.\n"
      "A reflecting telescope has no chromatic aberration, because mirrors reflect all colours alike.\n"
      "Its mirror is lighter than an equivalent lens and can be supported over its whole back, so larger apertures are possible."),
    Q(TL, "lens-full", 5, "average",
      "A convex lens has a focal length of 20 cm. (a) Find its power. (b) Find the image position and magnification for an object 25 cm away. (c) Repeat for an object 10 cm away, and describe both images.",
      "(a) Its power is P = 1/0.20 = +5 D.\n"
      "(b) With u = −25 cm: 1/v = 1/20 − 1/25 = 1/100, so v = +100 cm and m = v/u = −4.\n"
      "This image is real, inverted and four times magnified.\n"
      "(c) With u = −10 cm: 1/v = 1/20 − 1/10 = −1/20, so v = −20 cm and m = +2.\n"
      "This image is virtual, erect and twice the size, on the same side as the object."),

    # ===================== DIFFICULT =====================
    M(TL, "in-water", 1, "difficult", "A convex glass lens (n = 1.5) has a focal length of 20 cm in air. In water (n = 1.33) its focal length is about", [
        ("78 cm", True, "f_w/f_a = (1.5 − 1)/(1.5/1.33 − 1) = 0.5/0.128 ≈ 3.9."),
        ("20 cm", False, "The focal length depends on n relative to the surroundings."),
        ("27 cm", False, "That just multiplies by 1.33."),
        ("15 cm", False, "In water the lens bends light less: f increases."),
    ]),
    M(ME, "m-plus3", 1, "difficult", "An object is 10 cm in front of a concave mirror of focal length 15 cm. The magnification is", [
        ("+3", True, "v = +30 cm; m = −v/u = −30/(−10)."),
        ("−3", False, "The image is virtual and erect: m is positive."),
        ("+1.5", False, "Find v first: 1/v = −1/15 + 1/10."),
        ("−0.6", False, "Check the signs: u = −10, f = −15."),
    ]),
    M(PR, "thin", 1, "difficult", "A thin prism of angle 6° is made of glass of refractive index 1.6. Its deviation is", [
        ("3.6°", True, "(n − 1)A = 0.6 × 6°."),
        ("9.6°", False, "Use (n − 1)A, not nA."),
        ("6°", False, "Multiply by (n − 1)."),
        ("10°", False, "(1.6 − 1) × 6 = 3.6."),
    ]),
    M(MI, "halve", 1, "difficult", "If the focal length of the objective of a compound microscope is halved (other things unchanged), its magnifying power", [
        ("doubles", True, "m ∝ 1/f_o."),
        ("halves", False, "f_o is in the denominator."),
        ("is unchanged", False, "m depends on f_o."),
        ("becomes four times", False, "Only f_o changed: factor 2."),
    ]),
    AR(ME, "ar-wide", "difficult",
       "Convex mirrors are used as rear-view mirrors in vehicles.",
       "A convex mirror always forms a virtual, erect and diminished image, covering a wide field of view.", 0, [
        "Correct. The erect, diminished images let a wide area be seen.",
        "R is the reason.",
        "R is true.",
        "Both are true.",
    ]),
    AR(SS, "ar-always-real", "difficult",
       "The image formed by refraction at a single spherical surface is always real.",
       "The formula for refraction at a spherical surface holds for all rays, however far from the axis.", 3, [
        "A is false: images can be virtual (e.g. apparent depth).",
        "A is false.",
        "A is false.",
        "Correct. Both are false: images can be virtual, and the formula holds only for paraxial rays.",
    ]),
    AR(TI, "ar-cladding", "difficult",
       "The cladding of an optical fibre has a lower refractive index than the core.",
       "Total internal reflection occurs when light travels from a rarer to a denser medium.", 2, [
        "R is false: TIR needs denser → rarer.",
        "R is false.",
        "Correct. A is true; R is false: it's from denser to rarer, which is why the cladding is rarer.",
        "A is true.",
    ]),
    AR(RI, "ar-slab", "difficult",
       "A ray of light passing obliquely through a parallel-sided glass slab emerges parallel to the incident ray.",
       "The ray is bent by equal and opposite amounts at the two parallel faces.", 0, [
        "Correct. The net deviation is zero; only a lateral shift remains.",
        "R is the reason.",
        "R is true.",
        "Both are true.",
    ]),
    Q(SM, "real-convex", 2, "difficult", "Can a convex mirror ever form a real image? Explain.",
      "Not of a real object, since the reflected rays always diverge.\n"
      "Yes, if converging light falls on it, heading for a point behind the mirror within its focal length (a virtual object); the reflected rays then meet in front of the mirror and form a real image."),
    Q(TL, "find-n", 2, "difficult", "A double convex lens has both radii of curvature 15 cm and a focal length of 15 cm. Find the refractive index of its glass.",
      "With R₁ = +15 cm and R₂ = −15 cm: 1/15 = (n − 1)(1/15 + 1/15) = (n − 1)(2/15).\n"
      "So n − 1 = 0.5, giving n = 1.5."),
    Q(TE, "find-f", 2, "difficult", "A telescope in normal adjustment has magnifying power 20 and length 105 cm. Find the focal lengths of its lenses.",
      "f_o/f_e = 20 and f_o + f_e = 105 cm, so 21 f_e = 105 cm.\n"
      "So f_e = 5 cm and f_o = 100 cm."),
    Q(PR, "base", 2, "difficult", "At minimum deviation in an equilateral prism, why is the ray inside the prism parallel to its base?",
      "At minimum deviation the path is symmetric, so r₁ = r₂ = A/2 = 30°.\n"
      "The ray then makes equal angles with the two faces, which are symmetric about the base, so it runs parallel to the base."),
    Q(ME, "two-positions", 3, "difficult", "A concave mirror of focal length 12 cm forms an image three times the size of the object. Find the two possible object distances.",
      "For a real image m = −3, so v = 3u; with u = −x, −1/(3x) − 1/x = −1/12, giving x = 16 cm.\n"
      "For a virtual image m = +3, so v = −3u = 3x; then 1/(3x) − 1/x = −1/12, giving x = 8 cm.\n"
      "So the object is 16 cm from the mirror (real, inverted image) or 8 cm from it (virtual, erect image)."),
    Q(LP, "diverging-combo", 3, "difficult", "A convex lens of focal length 30 cm is placed in contact with a concave lens of focal length 20 cm. Find the power and focal length of the combination and its nature.",
      "The powers are +1/0.30 ≈ +3.33 D and −1/0.20 = −5 D.\n"
      "The combined power is P = 3.33 − 5 ≈ −1.67 D.\n"
      "So f = 1/P = −0.60 m = −60 cm: the combination is diverging."),
    Q(SS, "rod-two", 3, "difficult", "A glass rod (n = 1.5) has a convex hemispherical end of radius 10 cm. Find where the image forms for a point object in air (a) 30 cm and (b) 20 cm from the curved surface.",
      "Use n₂/v − n₁/u = (n₂ − n₁)/R, with n₁ = 1, n₂ = 1.5 and R = +10 cm.\n"
      "(a) For u = −30 cm, 1.5/v = 0.05 − 1/30 = 1/60, so v = 90 cm inside the rod (a real image).\n"
      "(b) For u = −20 cm, 1.5/v = 0.05 − 0.05 = 0, so the refracted rays are parallel and the image is at infinity."),
    Q(MI, "near-point", 3, "difficult", "A compound microscope has f_o = 1.5 cm, f_e = 5 cm and tube length 15 cm. Find its magnifying power when the final image is at the near point (D = 25 cm).",
      "The objective magnification is m_o = L/f_o = 15/1.5 = 10.\n"
      "With the final image at the near point, m_e = 1 + D/f_e = 1 + 25/5 = 6.\n"
      "So the magnifying power is m = m_o × m_e = 10 × 6 = 60."),
    CASE(TL, "case-immersion", "difficult",
         "A thin convex lens made of glass of refractive index 1.5 has a focal length of 20 cm in air. It is placed in turn in water (n = 1.33) and in carbon disulphide (n = 1.63).",
         [("In water, the lens", [
              ("still converges, with a longer focal length (about 78 cm)", True, "n₂₁ = 1.13 > 1, but smaller than 1.5."),
              ("diverges", False, "Glass is still denser than water: it converges."),
              ("has a shorter focal length", False, "Bending is weaker: longer f."),
              ("has the same focal length", False, "f depends on the surrounding medium."),
          ]),
          ("In carbon disulphide, the lens", [
              ("diverges", True, "n₂₁ = 1.5/1.63 < 1, so (n₂₁ − 1) is negative."),
              ("converges more strongly", False, "The liquid is denser than the glass."),
              ("acts as a plane sheet", False, "That needs equal indices."),
              ("is unchanged", False, "n₂₁ changes sign of (n₂₁ − 1)."),
          ]),
          ("In a liquid of refractive index 1.5, its focal length would be", [
              ("infinite", True, "n₂₁ = 1."),
              ("zero", False, "1/f = 0 means f is infinite."),
              ("20 cm", False, "n₂₁ − 1 = 0."),
              ("40 cm", False, "The lens stops bending light."),
          ]),
          ("The quantity that decides all three results is", [
              ("the refractive index of the lens relative to the liquid", True, "n₂₁ in the lens maker's formula."),
              ("the thickness of the lens", False, "Thin lens: thickness doesn't enter."),
              ("the colour of the liquid", False, "It's the relative refractive index."),
              ("the radius of curvature only", False, "R is unchanged in all three."),
          ])]),
    CASE(PR, "case-data", "difficult",
         "In an experiment with a prism of angle 60°, the angle of deviation was measured for several angles of incidence: i = 35°, δ = 42.3°; i = 40°, δ = 39.5°; i = 49°, δ = 38.0°; i = 58°, δ = 39.1°; i = 71°, δ = 44.1°.",
         [("The angle of minimum deviation is about", [
              ("38°", True, "The smallest δ in the table."),
              ("46°", False, "That's the largest value shown."),
              ("60°", False, "That's A."),
              ("52°", False, "That's the angle of incidence at the minimum."),
          ]),
          ("At minimum deviation, the angle of emergence is about", [
              ("49° (equal to i)", True, "i = e = (A + D_m)/2 = 49°."),
              ("60°", False, "i = e at the minimum."),
              ("30°", False, "That's r inside."),
              ("38°", False, "That's δ."),
          ]),
          ("The refractive index of the prism is about", [
              ("1.51", True, "sin 49°/sin 30°."),
              ("1.73", False, "That's sin 60°/sin 30°."),
              ("1.33", False, "Use (A + D_m)/2 = 49°."),
              ("1.20", False, "sin 49° = 0.755."),
          ]),
          ("For i = 35°, δ = 42.3°. Reversing the ray, which other angle of incidence gives the same deviation?", [
              ("About 67°: the old angle of emergence, e = δ + A − i", True, "e = 42.3 + 60 − 35 = 67.3°; a reversed ray retraces the path with the same deviation."),
              ("35° only", False, "A reversed ray, entering at the old angle of emergence, is deviated by the same amount."),
              ("42.3°", False, "That's δ, not an angle of incidence."),
              ("60°", False, "Find e = δ + A − i."),
          ])]),
    CASE(TE, "case-reflecting", "difficult",
         "A Cassegrain telescope has a concave primary mirror of radius of curvature 4.0 m. Its eyepiece has a focal length of 2.5 cm. Large research telescopes use mirrors many metres across.",
         [("The focal length of the primary mirror is", [
              ("2.0 m", True, "f = R/2."),
              ("4.0 m", False, "That's R."),
              ("8.0 m", False, "f = R/2."),
              ("1.0 m", False, "f = R/2 = 2 m."),
          ]),
          ("Treating the primary as the objective, the magnifying power is about", [
              ("80", True, "200 cm/2.5 cm."),
              ("160", False, "Use f, not R."),
              ("0.0125", False, "That's f_e/f_o."),
              ("8", False, "Convert 2.0 m to 200 cm."),
          ]),
          ("The secondary mirror in a Cassegrain telescope is", [
              ("convex", True, "It reflects light back through a hole in the primary."),
              ("concave", False, "The secondary is convex."),
              ("plane", False, "That's the Newtonian design."),
              ("a lens", False, "It's a mirror."),
          ]),
          ("A large mirror is preferred over a large lens because", [
              ("it can be supported over its whole back and has no chromatic aberration", True, "Both advantages."),
              ("it magnifies more", False, "Magnification depends on focal lengths."),
              ("it needs no eyepiece", False, "An eyepiece is still used."),
              ("it bends different colours by different amounts", False, "Mirrors reflect all colours alike."),
          ])]),
    CASE(ME, "case-shaving", "difficult",
         "A shaving mirror is concave with focal length 24 cm. A man holds it 12 cm from his face. Later he uses it to focus sunlight on a scrap of paper.",
         [("The image of his face is formed at", [
              ("24 cm behind the mirror", True, "1/v = −1/24 + 1/12 = 1/24."),
              ("24 cm in front", False, "Object inside F: virtual image behind."),
              ("8 cm behind", False, "Check: 1/v = 1/f − 1/u with u = −12, f = −24."),
              ("12 cm behind", False, "Solve 1/v = 1/24."),
          ]),
          ("The magnification is", [
              ("+2", True, "m = −24/(−12)."),
              ("−2", False, "The image is erect."),
              ("+0.5", False, "It is magnified."),
              ("+3", False, "m = −v/u = 2."),
          ]),
          ("To burn the paper with sunlight, he should hold it", [
              ("24 cm in front of the mirror", True, "Parallel rays focus at F."),
              ("48 cm in front", False, "That's C."),
              ("12 cm in front", False, "Sunlight focuses at F, 24 cm."),
              ("behind the mirror", False, "A concave mirror focuses in front."),
          ]),
          ("If he moved the mirror to 36 cm from his face, the image would be", [
              ("real and inverted, 72 cm in front", True, "1/v = −1/24 + 1/36 = −1/72."),
              ("virtual and erect", False, "The object is now beyond F."),
              ("at infinity", False, "That's at 24 cm."),
              ("real and erect", False, "Real images from a mirror are inverted."),
          ])]),
    Q(LP, "lens-full-d", 5, "difficult",
      "Derive the formula for the focal length of two thin lenses in contact and show that their magnifications multiply. Three lenses of focal lengths +20 cm, +40 cm and −25 cm are placed in contact: find the power and focal length of the combination.",
      "Lens 1 forms an image I₁ of the object at v₁ with 1/v₁ − 1/u = 1/f₁; I₁ is the object for lens 2, which forms the final image at v with 1/v − 1/v₁ = 1/f₂.\n"
      "Adding gives 1/v − 1/u = 1/f₁ + 1/f₂, so 1/f = 1/f₁ + 1/f₂ and P = P₁ + P₂.\n"
      "The total magnification is m = v/u = (v₁/u)(v/v₁) = m₁m₂, so magnifications multiply.\n"
      "For the three lenses, P = 1/0.2 + 1/0.4 − 1/0.25 = 5 + 2.5 − 4 = +3.5 D.\n"
      "So f = 1/3.5 m ≈ 28.6 cm, a converging combination."),
    Q(TI, "tir-full-d", 5, "difficult",
      "Find the critical angles for diamond (n = 2.42) and glass (n = 1.5). Use them to explain why diamond sparkles, how a 45°–90°–45° glass prism turns light through 90°, and how a mirage forms.",
      "For diamond, sin i_c = 1/2.42, so i_c ≈ 24.4°; for glass, sin i_c = 1/1.5, so i_c ≈ 41.8°.\n"
      "Because diamond's critical angle is small, light entering a cut diamond strikes the inner faces at more than 24° and is totally reflected many times before it escapes, so it sparkles.\n"
      "In a 45°–90°–45° glass prism, light entering normally meets the hypotenuse at 45°, which is more than 41.8°, so it is totally reflected and turned through 90°.\n"
      "On a hot day, air near the road is hotter and less dense, with a lower refractive index than the air above.\n"
      "Light from the sky bends more and more away from the normal as it comes down, until it is totally reflected upwards, so the observer sees an image of the sky that looks like water on the road."),
    Q(MI, "derive-simple", 5, "difficult",
      "Derive the magnifying power of a simple microscope when the image is at the near point, and give it for the image at infinity. Explain why a compound microscope is used for higher magnifications.",
      "The image is virtual and at the near point, so v = −D, and the lens formula gives 1/(−D) − 1/u = 1/f.\n"
      "So 1/u = −1/D − 1/f, and the magnification is m = v/u = −D(−1/D − 1/f) = 1 + D/f.\n"
      "With the object at F and the image at infinity, the angular magnification is m = D/f.\n"
      "A large m needs a very short focal length, which is hard to make without serious lens defects.\n"
      "A compound microscope multiplies two magnifications, m = (L/f_o)(D/f_e), so it gives high magnification with lenses of reasonable focal length."),
    Q(RI, "layers", 5, "difficult",
      "State Snell's law. A tank contains 12 cm of water (n = 4/3) with 6 cm of oil (n = 1.5) floating on it. Find the apparent depth of the bottom viewed from above, the refractive index of oil with respect to water, and the critical angle at the oil–water boundary for light going from oil into water.",
      "Snell's law states that sin i/sin r = n₂₁ is constant for a given pair of media and colour of light.\n"
      "Each layer appears shallower by its own refractive index: water 12 ÷ 4/3 = 9 cm and oil 6 ÷ 1.5 = 4 cm.\n"
      "So the bottom appears to be 9 + 4 = 13 cm below the surface, instead of 18 cm.\n"
      "The refractive index of oil with respect to water is n_ow = 1.5/(4/3) = 1.125.\n"
      "For light going from oil into water, sin i_c = 1/1.125 = 0.889, so i_c ≈ 62.7°."),
]

from figs12p import apply
apply("ray-optics", QS)
build("physics-12", "ray-optics", QS)
