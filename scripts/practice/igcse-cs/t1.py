"""IGCSE Computer Science Topic 1 Data representation: practice bank. Run: python3 scripts/practice/igcse-cs/t1.py
Binary and hex answers are computed here, so they can't be mistyped."""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, build

BD, HX, BA, BS, TC, TS, IM, SU, CP = ("binary-denary", "hexadecimal", "binary-addition", "binary-shifts", "twos-complement",
                                      "text-sound", "images", "storage-units", "compression")
TF = ["True", "False"]


def b8(n): return format(n & 255, "08b")
def b16(n): return format(n, "016b")
def hx(n): return format(n, "X")
def tc(n): return format(n & 255, "08b")  # two's complement byte of a (possibly negative) integer
def places(b):
    vals = [128, 64, 32, 16, 8, 4, 2, 1] if len(b) == 8 else [2 ** (15 - i) for i in range(16)]
    return " + ".join(str(v) for v, c in zip(vals, b) if c == "1")


assert b8(45) == "00101101" and tc(-37) == "11011011"

QS = [
# ============================== EASY ==============================
MC(BD, "why-binary", "easy", r"Why must data be converted to binary before a computer can process it?", [
  ("The computer's circuits are made of switches with only two states, on and off", True, "Yes. Logic gates and registers work with two states, 1 and 0."),
  ("Binary takes up less storage space than denary", False, "That isn't the reason; the hardware can only represent two states."),
  ("Binary is easier for people to read", False, "Binary is hard for people to read; that's why we use hex."),
  ("Binary numbers are always smaller", False, "The reason is the hardware: switches with two states.")]),
MC(HX, "digit-d", "easy", r"Which hexadecimal digit represents the denary number 13?", [
  ("D", True, "Yes. A = 10, B = 11, C = 12, D = 13."),
  ("C", False, "C is 12."),
  ("E", False, "E is 14."),
  ("13", False, "Each hex digit is a single character; 13 is D.")]),
MC(CP, "lossless-which", "easy", r"Which method is lossless compression?", [
  ("Run length encoding (RLE)", True, "Yes. RLE can be decoded to give back the original exactly."),
  ("Reducing the resolution of an image", False, "Pixels are removed permanently: that's lossy."),
  ("Reducing the colour depth of an image", False, "Colour information is removed permanently: that's lossy."),
  ("Reducing the sample rate of a sound file", False, "Samples are removed permanently: that's lossy.")]),
W(BD, "def-bit", "definition", 1, "easy", r"State what is meant by a bit.", "A bit is a binary digit: a single 0 or 1."),
W(IM, "def-depth", "definition", 1, "easy", r"State what is meant by the colour depth of an image.", "Colour depth is the number of bits used to represent each colour (pixel)."),
W(SU, "def-byte", "definition", 2, "easy", r"State how many bits there are in a byte, and how many bytes there are in a kibibyte.",
  "There are 8 bits in a byte.\nThere are 1024 bytes in a kibibyte (KiB)."),
W(HX, "short-uses", "short", 2, "easy", r"Give two uses of hexadecimal.", "HTML colour codes.\nMAC addresses (or error codes, memory dumps, assembly code, IPv6 addresses)."),
W(TS, "short-unicode", "short", 2, "easy", r"A website is used by people who speak many different languages. Explain why it uses Unicode rather than ASCII.",
  "Unicode can represent a much larger range of characters than ASCII.\nSo it includes the characters of many different languages (and symbols / emojis), which ASCII cannot."),
W(CP, "short-reasons", "short", 2, "easy", r"Give two benefits of compressing a video before uploading it to a website.",
  "The file takes less time to upload (shorter transmission time).\nIt uses less storage space on the server (and less bandwidth)."),
TY(BD, "c-45", "easy", r"Convert the denary number 45 to 8-bit binary.", [("Binary", b8(45), "binary", 8)],
   f"45 = 32 + 8 + 4 + 1, so the binary is {b8(45)}. Write all 8 bits, including the leading zeros."),
TY(BD, "c-178", "easy", r"Convert the binary number 10110010 to denary.", [("Denary", "178", "denary")],
   f"The 1s are in the {places('10110010')} columns: total 178."),
TY(HX, "c-3f", "easy", r"Convert the hexadecimal number 3F to binary and to denary.", [("Binary", b8(0x3F), "binary", 8), ("Denary", "63", "denary")],
   f"3 = 0011 and F = 1111, so 3F = {b8(0x3F)}. In denary: (3 × 16) + 15 = 63.", marks=2),
TY(HX, "c-d7", "easy", r"Convert the binary number 11010111 to hexadecimal.", [("Hexadecimal", "D7", "hex")],
   "Split into nibbles: 1101 = 13 = D and 0111 = 7, so the answer is D7."),
TY(BS, "c-left1", "easy", r"Perform a logical left shift of 1 place on the binary number 00010110. Give the result.", [("Result", b8(0x16 << 1), "binary", 8)],
   f"Every bit moves one place left and a 0 is shifted in on the right: {b8(0x16 << 1)}. The value doubles: 22 × 2 = 44."),
W(SU, "calc-64", "calculation", 2, "easy", r"An icon is 64 × 64 pixels with a colour depth of 8 bits. Calculate its file size in bytes.",
  "64 × 64 × 8 = 32 768 bits.\n32 768 ÷ 8 = 4096 bytes."),
W(TS, "desc-text", "descriptive", 3, "easy", r"Describe how a computer represents text.",
  "The computer uses a character set (such as ASCII or Unicode).\nEach character in the character set has a unique binary code (number).\nWhen text is stored, the code for each character is stored in binary."),
W(IM, "desc-image", "descriptive", 3, "easy", r"Describe how an image is stored by a computer.",
  "The image is made up of pixels arranged in a grid.\nEach pixel has a colour, stored as a binary code.\nThe number of bits used for each pixel is the colour depth, and the number of pixels is the resolution."),
W(CP, "desc-lossy", "descriptive", 3, "easy", r"Describe how lossy compression reduces the size of an image file.",
  "Lossy compression permanently removes some of the data in the file.\nFor example, it can reduce the resolution (fewer pixels) or reduce the colour depth (fewer bits per pixel).\nThe removed data cannot be recovered, so the file is smaller but the quality may be lower."),
GRID(CP, "g-methods", "easy", r"Tick (✓) one box in each row to show whether each method is lossy or lossless compression.", ["Lossy", "Lossless"], [
  ("Reducing the colour depth of a photo", 0), ("Run length encoding a black-and-white image", 1),
  ("Reducing the sample rate of a song", 0), ("Reducing the resolution of a video", 0)],
  "Lossy methods permanently remove data: reducing colour depth, sample rate or resolution. RLE is lossless: the original can be restored exactly."),
GRID(SU, "g-sizes", "easy", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("1 kibibyte (KiB) is 1024 bytes", 0), ("1 byte is 4 bits", 1), ("1 mebibyte (MiB) is larger than 1 gibibyte (GiB)", 1)],
  "1 KiB = 1024 bytes is true. A byte is 8 bits (4 bits is a nibble). 1 GiB = 1024 MiB, so a MiB is smaller."),
TY(BD, "t-table", "easy", r"Complete the table by writing each denary number as 8-bit binary.", [("9", b8(9), "binary", 8), ("64", b8(64), "binary", 8), ("130", b8(130), "binary", 8)],
   f"9 = 8 + 1 = {b8(9)}. 64 = {b8(64)}. 130 = 128 + 2 = {b8(130)}.", form="table"),
ST(HX, "st-register", "easy", r"A register in a computer contains the binary number 01011010.", [
  ("typed", r"Convert the binary number to denary.", [("Denary", "90", "denary")], f"The 1s are in the {places('01011010')} columns: 90."),
  ("typed", r"Convert the binary number to hexadecimal.", [("Hexadecimal", "5A", "hex")], "0101 = 5 and 1010 = 10 = A, so 5A."),
  (r"Explain why a programmer might write the value in hexadecimal rather than binary.", 2,
   "Hexadecimal is shorter than binary (one hex digit represents four bits).\nSo it is easier for humans to read and write, and fewer mistakes are made."),
  ("mcq", r"What is the largest denary number this 8-bit register can hold?", [
    ("255", True, "Yes. 11111111 = 255."), ("256", False, "256 is the number of different values (0 to 255)."),
    ("128", False, "128 is only the MSB's place value."), ("8", False, "8 is the number of bits.")]),
]),
ST(IM, "st-icon", "easy", r"A black-and-white icon is 10 pixels wide and 10 pixels high. Each pixel is stored using 1 bit.", [
  (r"State what is meant by the resolution of an image.", 1, "The resolution is the number of pixels in the image."),
  ("typed", r"How many bits are needed to store the icon's pixel data?", [("Bits", "100", "denary")], "10 × 10 pixels × 1 bit = 100 bits."),
  (r"The colour depth is increased to 8 bits. Describe two effects of this change.", 2,
   "Each pixel can now be one of 256 colours, so the image can be more detailed / better quality.\nThe file size increases (to 800 bits), because 8 bits are stored for each pixel."),
  ("mcq", r"How many colours can a 1-bit image contain?", [
    ("2", True, "Yes. 2¹ = 2."), ("1", False, "One bit has two values, 0 and 1."), ("8", False, "That's bits in a byte."), ("16", False, "That needs 4 bits.")]),
]),
ST(BA, "st-add", "easy", r"A games console stores scores in 8-bit registers. Two scores are added: 00101100 and 01010001.", [
  ("typed", r"Add the two binary numbers. Give your answer in 8-bit binary.", [("Sum", b8(0b00101100 + 0b01010001), "binary", 8)],
   f"44 + 81 = 125 = {b8(125)}. Add from the right, carrying 1 whenever a column adds to 2 or 3."),
  ("mcq", r"Does this addition cause an overflow?", [
    ("No, because the result is less than 256", True, "Yes. 125 fits in 8 bits."), ("Yes, because there are carries", False, "Carries inside the number are normal; overflow is a carry out of the 128 column."),
    ("Yes, because the result has more 1s", False, "The number of 1s doesn't matter; the value fits."), ("It depends on the console", False, "125 fits in any 8-bit register.")]),
  (r"Explain what is meant by an overflow error.", 2, "An overflow error occurs when a value is too large to be stored in the register.\nFor 8 bits this is a value greater than 255; the extra bit is lost, so the result is wrong."),
]),
# ============================== MEDIUM ==============================
MC(BA, "which-overflow", "average", r"Which addition of two 8-bit binary numbers causes an overflow?", [
  ("10000001 + 10000000", True, "Yes. 129 + 128 = 257, which needs 9 bits."),
  ("01111111 + 00000001", False, "127 + 1 = 128, which fits in 8 bits."),
  ("11110000 + 00001111", False, "240 + 15 = 255, the largest 8-bit value."),
  ("01010101 + 00101010", False, "85 + 42 = 127, which fits.")]),
MC(TC, "range", "average", r"What range of integers can be represented in 8-bit two's complement?", [
  ("−128 to 127", True, "Yes."), ("0 to 255", False, "That's unsigned binary."), ("−127 to 128", False, "The negative side goes to −128 and the positive side to 127."), ("−256 to 255", False, "8 bits give only 256 different values.")]),
MC(TS, "resolution-meaning", "average", r"What is meant by the sample resolution of a sound recording?", [
  ("The number of bits used to store each sample", True, "Yes."), ("The number of samples taken each second", False, "That's the sample rate."),
  ("The length of the recording", False, "That's the duration."), ("The loudness of the recording", False, "Resolution is bits per sample.")]),
W(BA, "def-overflow", "definition", 1, "average", r"State what is meant by an overflow error.", "An overflow error occurs when a value is too large to be stored in the register (more than 255 in 8 bits)."),
W(TS, "def-rate", "definition", 1, "average", r"State what is meant by the sample rate of a sound file.", "The sample rate is the number of samples taken per second."),
W(CP, "def-lossless", "definition", 2, "average", r"Define lossless compression.", "Lossless compression reduces the size of a file.\nIt does this without permanently losing any data, so the original file can be restored exactly."),
W(BS, "short-right2", "short", 2, "average", r"The binary number 01100100 is shifted 2 places to the right. State the result and the effect on the denary value.",
  f"The result is {b8(0b01100100 >> 2)}.\nThe value is divided by 4: 100 becomes 25."),
W(IM, "short-resolution", "short", 2, "average", r"A photographer increases the resolution of a photo. State two effects of this.",
  "The photo has more pixels, so it is more detailed / better quality.\nThe file size increases."),
W(TC, "short-negative", "short", 2, "average", r"Explain how you can tell whether an 8-bit two's complement integer is positive or negative.",
  "Look at the most significant (leftmost) bit, which has a place value of −128.\nIf it is 1 the number is negative; if it is 0 the number is positive."),
TY(HX, "c-172", "average", r"Convert the denary number 172 to hexadecimal.", [("Hexadecimal", "AC", "hex")],
   f"172 ÷ 16 = 10 remainder 12, so the digits are 10 = A and 12 = C: AC. (Or 172 = {b8(172)}: 1010 = A, 1100 = C.)"),
TY(BA, "c-add", "average", r"Add the binary numbers 01101101 and 00110110. Give your answer in 8-bit binary.", [("Sum", b8(0b01101101 + 0b00110110), "binary", 8)],
   f"109 + 54 = 163 = {b8(163)}. There is no carry out of the 128 column, so no overflow."),
TY(TC, "c-neg37", "average", r"Convert the denary number −37 to 8-bit two's complement.", [("Two's complement", tc(-37), "binary", 8)],
   f"+37 = {b8(37)}. Invert every bit: {b8(~37 & 255)}. Add 1: {tc(-37)}. Check: −128 + 64 + 16 + 8 + 2 + 1 = −37."),
TY(BS, "c-right3", "average", r"Perform a logical right shift of 3 places on 11001000. Give the result as 8-bit binary and in denary.", [("Binary", b8(200 >> 3), "binary", 8), ("Denary", "25", "denary")],
   f"Three 0s come in on the left and the three right-hand bits are lost: {b8(25)}. 200 ÷ 8 = 25.", marks=2),
W(SU, "calc-sound", "calculation", 3, "average", r"A sound clip is recorded at a sample rate of 16 000 Hz with a sample resolution of 8 bits. It lasts 64 seconds. Calculate the file size in KiB.",
  "16 000 × 8 × 64 = 8 192 000 bits.\n8 192 000 ÷ 8 = 1 024 000 bytes.\n1 024 000 ÷ 1024 = 1000 KiB."),
W(IM, "calc-mib", "calculation", 3, "average", r"An image is 2048 pixels wide and 1024 pixels high, with a colour depth of 24 bits. Calculate its file size in MiB.",
  "2048 × 1024 × 24 = 50 331 648 bits.\n50 331 648 ÷ 8 = 6 291 456 bytes.\n6 291 456 ÷ 1024 ÷ 1024 = 6 MiB."),
W(BS, "desc-left", "descriptive", 3, "average", r"Describe what happens when a logical left shift of 2 places is performed on a positive 8-bit binary integer.",
  "Each bit moves two places to the left.\nThe two most significant bits are lost and two 0s are shifted in on the right.\nThe value is multiplied by 4, unless a 1 is lost, in which case the result is wrong."),
W(HX, "desc-why", "descriptive", 3, "average", r"Explain why hexadecimal is used as a beneficial method of data representation.",
  "Hexadecimal is a shorter representation of binary: one hex digit represents four bits.\nIt is easier for humans to read, write and remember than long binary numbers.\nSo there are fewer errors, and it converts easily back to binary."),
W(TS, "desc-sound", "descriptive", 3, "average", r"Describe how a sound is converted into binary to be stored by a computer.",
  "The sound wave is sampled: its amplitude (height) is measured at set intervals.\nThe number of samples taken each second is the sample rate.\nEach sample is stored as a binary number, using the number of bits set by the sample resolution."),
GRID(SU, "g-units", "average", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("1 GiB = 1024 MiB", 0), ("1 KiB = 1000 bytes", 1), ("1 nibble = 4 bits", 0), ("1 TiB is larger than 1 PiB", 1)],
  "1 GiB = 1024 MiB and 1 nibble = 4 bits are true. A KiB is 1024 bytes, not 1000. A PiB is 1024 TiB, so a TiB is smaller."),
GRID(TS, "g-effects", "average", r"Tick (✓) one box in each row to show the effect of each change on the file size.", ["File size increases", "File size decreases"], [
  ("Increase the sample rate of a sound file", 0), ("Decrease the colour depth of an image", 1), ("Increase the resolution of an image", 0), ("Decrease the sample resolution of a sound file", 1)],
  "More samples, more pixels or more bits per sample/pixel mean more data, so a bigger file; fewer mean a smaller file."),
TY(CP, "t-rle", "average", r"A row of pixels is W W W W B B B W (W = white, B = black). Write the row using run length encoding, as count then colour (e.g. 2W).", [("RLE", ["4W 3B 1W", "4W3B1W", "4W, 3B, 1W", "4 W 3 B 1 W"], "text")],
   "Count each run: four W, three B, one W: 4W 3B 1W.", form="table"),
ST(TC, "st-thermo", "average", r"A weather station stores temperatures as 8-bit two's complement integers.", [
  ("typed", r"Write −12 as an 8-bit two's complement integer.", [("Two's complement", tc(-12), "binary", 8)], f"+12 = {b8(12)}; invert: {b8(~12 & 255)}; add 1: {tc(-12)}."),
  ("typed", r"The register holds 01011011. Convert this to denary.", [("Denary", "91", "denary")], "The first bit is 0, so it is positive: 64 + 16 + 8 + 2 + 1 = 91."),
  (r"Explain why two's complement is used to store the temperatures.", 2, "The temperatures can be negative (below zero).\nTwo's complement can represent both positive and negative integers in binary."),
  ("mcq", r"What is the lowest temperature the register can store?", [
    ("−128", True, "Yes. 10000000 = −128."), ("−127", False, "10000000 is −128."), ("0", False, "Two's complement goes below zero."), ("−255", False, "8 bits give −128 to 127.")]),
]),
ST(CP, "st-photos", "average", r"A school website shows photos taken by students. The photos are compressed before they are uploaded.", [
  (r"State what is meant by lossy compression.", 1, "Lossy compression reduces the file size by permanently removing data."),
  (r"Describe one method of lossy compression that could be used on the photos.", 2, "Reduce the resolution of the photos (remove pixels),\nor reduce the colour depth (fewer bits per pixel), so less data is stored."),
  (r"The website's text pages are compressed with lossless compression. Explain why lossless compression must be used for text.", 2,
   "Lossy compression would permanently remove data, so characters would be lost or changed.\nLossless compression lets the text be restored exactly as it was."),
  ("typed", r"A banner image row is B B B B B W W. Write it using run length encoding (count then colour).", [("RLE", ["5B 2W", "5B2W", "5B, 2W", "5 B 2 W"], "text")], "Five B, then two W: 5B 2W."),
]),
ST(SU, "st-music", "average", r"A music app stores songs. One song is recorded at 32 000 Hz with a sample resolution of 16 bits, and lasts 128 seconds.", [
  (r"Calculate the file size of the song in MiB. Show your working.", 3,
   "32 000 × 16 × 128 = 65 536 000 bits.\n65 536 000 ÷ 8 = 8 192 000 bytes.\n8 192 000 ÷ 1024 ÷ 1024 = 7.8125 MiB (about 7.8 MiB)."),
  (r"The app reduces the sample rate to save storage. State one effect on the song apart from file size.", 1, "The sound quality / accuracy of the recording is reduced."),
  ("mcq", r"Which type of compression is reducing the sample rate?", [
    ("Lossy", True, "Yes. Samples are removed permanently."), ("Lossless", False, "The removed samples can't be restored."),
    ("Run length encoding", False, "RLE is a lossless method."), ("Neither: it isn't compression", False, "It reduces the file size by removing data, so it's lossy compression.")]),
]),
# ============================== DIFFICULT ==============================
MC(TC, "minus128", "difficult", r"What is the denary value of the 8-bit two's complement integer 10000000?", [
  ("−128", True, "Yes. Only the −128 bit is set."), ("128", False, "In two's complement the first bit is worth −128."),
  ("0", False, "Zero is 00000000."), ("−0", False, "Two's complement has only one zero, 00000000.")]),
MC(HX, "mac", "difficult", r"A MAC address is shown as 00:1A:2B:3C:4D:5E. Why is it written in hexadecimal?", [
  ("It is a shorter, more readable way of writing the 48-bit binary address", True, "Yes. 12 hex digits instead of 48 bits."),
  ("The network card stores it in hexadecimal", False, "It is stored in binary; hex is for people."),
  ("Hexadecimal uses less memory than binary", False, "The memory used is the same 48 bits."),
  ("MAC addresses contain letters of the alphabet", False, "A–F are hex digits for 10–15, not letters of a word.")]),
MC(SU, "largest", "difficult", r"Which of these is the largest amount of data?", [
  ("2 GiB", True, "Yes. 2 GiB = 2048 MiB."), ("2000 MiB", False, "2 GiB = 2048 MiB, so 2000 MiB is smaller."),
  ("2 000 000 KiB", False, "2 000 000 KiB ÷ 1024 ≈ 1953 MiB, smaller than 2048 MiB."), ("16 000 000 000 bits", False, "16 × 10⁹ bits = 2 × 10⁹ bytes ≈ 1907 MiB, smaller than 2048 MiB.")]),
W(TC, "def-tc", "definition", 1, "difficult", r"State what is meant by two's complement.",
  "A way of representing positive and negative binary integers, in which the most significant bit has a negative place value (−128 for 8 bits)."),
W(TS, "def-charset", "definition", 1, "difficult", r"State what is meant by a character set.", "All the characters a computer can represent, each with its own unique binary code."),
W(HX, "def-hex", "definition", 2, "difficult", r"State what is meant by hexadecimal, and how many bits one hexadecimal digit represents.",
  "Hexadecimal is a base 16 number system, using the digits 0–9 and A–F.\nOne hexadecimal digit represents 4 bits (a nibble)."),
W(BS, "short-odd", "short", 2, "difficult", r"The binary number 00010111 (23) is shifted 1 place to the right. Explain why the result is not exactly half of 23.",
  "The least significant bit (a 1) is shifted out of the register and lost.\nSo the result is 00001011 = 11, not 11.5: the remainder is lost and the answer is rounded down."),
W(TS, "short-bigger", "short", 2, "difficult", r"A document saved using Unicode is larger than the same document saved using ASCII. Explain why.",
  "Unicode uses more bits to represent each character than ASCII.\nThe document has the same number of characters, so it needs more bits in total."),
W(CP, "short-rle-bad", "short", 2, "difficult", r"Explain why run length encoding might not reduce the size of a colourful photograph.",
  "RLE only saves space when there are long runs of identical values (e.g. the same colour of pixel).\nA colourful photo has few repeated neighbouring pixels, so storing a count with every value may make the file the same size or larger."),
TY(BD, "c-1000", "difficult", r"Convert the denary number 1000 to 16-bit binary.", [("Binary", b16(1000), "binary", 16)],
   f"1000 = 512 + 256 + 128 + 64 + 32 + 8, so the 16-bit binary is {b16(1000)}."),
TY(HX, "c-a3f0", "difficult", r"Convert the hexadecimal number A3F0 to 16-bit binary.", [("Binary", b16(0xA3F0), "binary", 16)],
   "Write each digit as 4 bits: A = 1010, 3 = 0011, F = 1111, 0 = 0000: 1010 0011 1111 0000."),
TY(TC, "c-b5", "difficult", r"Convert the 8-bit two's complement integer 10110101 to denary.", [("Denary", "-75", "denary")],
   "−128 + 32 + 16 + 4 + 1 = −75."),
TY(BA, "c-overflow", "difficult", r"Add 11001010 and 01100111 in an 8-bit register. Give the 8 bits the register holds, and state whether an overflow has occurred (yes or no).", [("Register", b8(0b11001010 + 0b01100111), "binary", 8), ("Overflow?", ["yes", "y"], "text")],
   f"202 + 103 = 305, which is more than 255. The 9th bit is lost, so the register holds {b8(305)} (= 49) and an overflow has occurred.", marks=2),
W(SU, "calc-song-mib", "calculation", 3, "difficult", r"A recording lasts 4 minutes, with a sample rate of 44 100 Hz and a sample resolution of 16 bits. Calculate the file size in MiB, to 1 decimal place.",
  "4 minutes = 240 seconds; 44 100 × 16 × 240 = 169 344 000 bits.\n169 344 000 ÷ 8 = 21 168 000 bytes.\n21 168 000 ÷ 1024 ÷ 1024 ≈ 20.2 MiB."),
W(IM, "calc-colours", "calculation", 2, "difficult", r"A logo uses 200 different colours. Calculate the smallest colour depth that can represent all of them.",
  "7 bits give 2⁷ = 128 colours, which is not enough; 8 bits give 2⁸ = 256 colours.\nSo the smallest colour depth is 8 bits."),
W(BA, "desc-overflow", "descriptive", 3, "difficult", r"Explain how adding two 8-bit binary integers can produce an incorrect result.",
  "An 8-bit register can only store values from 0 to 255.\nIf the sum is greater than 255, a carry is produced out of the most significant bit, needing a 9th bit.\nThe 9th bit cannot be stored and is lost (an overflow error), so the value left in the register is wrong."),
W(IM, "desc-compare", "descriptive", 3, "difficult", r"Image A is 400 × 300 pixels with 8-bit colour. Image B is 800 × 600 pixels with 4-bit colour. Compare the two images in terms of quality and file size.",
  "Image B has 4 times as many pixels as image A, so it can show more detail (higher resolution).\nImage A can show 256 colours per pixel but image B only 16, so A has more accurate colours.\nB's file size is 4 × pixels × ½ the bits per pixel = 2 times A's file size (1 920 000 bits compared with 960 000 bits)."),
W(TS, "desc-quality", "descriptive", 4, "difficult", r"Explain how the sample rate and the sample resolution affect the accuracy and the file size of a sound recording.",
  "A higher sample rate means more samples are taken each second, so the recording follows the sound wave more closely.\nA higher sample resolution means more bits per sample, so each sample's amplitude is stored more precisely.\nBoth make the recording more accurate (closer to the original sound).\nBoth also mean more bits are stored, so the file size increases."),
GRID(TC, "g-tc", "difficult", r"Tick (✓) to show whether each statement about 8-bit two's complement is true or false.", TF, [
  ("The most significant bit has a place value of −128", 0), ("11111111 represents −1", 0), ("The largest positive value is 128", 1), ("00000000 represents 0", 0)],
  "The MSB is −128; 11111111 = −128 + 127 = −1; the largest positive value is 01111111 = 127; and 00000000 is 0."),
GRID(HX, "g-uses", "difficult", r"Tick (✓) one box in each row to show whether each is usually written in hexadecimal.", ["Hexadecimal", "Not hexadecimal"], [
  ("A MAC address", 0), ("An HTML colour code", 0), ("An IPv4 address such as 192.168.0.1", 1), ("An error code in a memory dump", 0)],
  "MAC addresses, HTML colour codes and error codes / memory dumps use hex. IPv4 addresses are written in denary (IPv6 uses hex)."),
TY(HX, "t-convert", "difficult", r"Complete the table. Each row shows the same number in denary, 8-bit binary and hexadecimal.", [
  ("Denary 200 → hex", "C8", "hex"), ("Binary 00111100 → denary", "60", "denary"), ("Hex 9B → binary", b8(0x9B), "binary", 8)],
  f"200 = {b8(200)} = C8. 00111100 = 32 + 16 + 8 + 4 = 60. 9B = 1001 1011 = {b8(0x9B)}.", form="table"),
ST(BS, "st-shift", "difficult", r"A program uses logical shifts to multiply and divide. A register holds 00110101.", [
  ("typed", r"Give the denary value of the register.", [("Denary", "53", "denary")], "32 + 16 + 4 + 1 = 53."),
  ("typed", r"The register is shifted left 2 places. Give the result.", [("Result", b8(53 << 2), "binary", 8)], f"{b8(53 << 2)} = 212, which is 53 × 4."),
  ("typed", r"The original value is instead shifted left 3 places. Give the 8 bits the register holds.", [("Result", b8(53 << 3), "binary", 8)], f"53 × 8 = 424 needs 9 bits; the leftmost 1 is lost, leaving {b8(53 << 3)} = 168."),
  (r"Explain why the result of the 3-place shift is not 8 times the original value.", 2,
   "A 1 was shifted out of the most significant end of the register and lost.\nSo the result (168) is not 424: the value is too large to store in 8 bits (overflow)."),
]),
ST(SU, "st-sprite", "difficult", r"A game has 64 character sprites. Each sprite is 32 × 32 pixels, with a colour depth of 4 bits.", [
  ("typed", r"How many colours can each pixel be?", [("Colours", "16", "denary")], "2⁴ = 16 colours."),
  (r"Calculate the total file size of all 64 sprites in KiB.", 3,
   "One sprite: 32 × 32 × 4 = 4096 bits = 512 bytes.\nAll 64 sprites: 64 × 512 = 32 768 bytes.\n32 768 ÷ 1024 = 32 KiB."),
  (r"The designer wants more realistic colours without changing the resolution. State the change needed and its effect on file size.", 2,
   "Increase the colour depth (e.g. to 8 bits per pixel).\nThe file size increases (doubles if the colour depth doubles)."),
]),
ST(HX, "st-mac", "difficult", r"A network card has the MAC address 3C:5A:B4:01:9F:E2. Each pair of hex digits is one byte.", [
  ("typed", r"Convert the byte 9F to 8-bit binary.", [("Binary", b8(0x9F), "binary", 8)], "9 = 1001 and F = 1111: 10011111."),
  ("typed", r"Convert the byte B4 to denary.", [("Denary", str(0xB4), "denary")], "(11 × 16) + 4 = 180."),
  ("typed", r"How many bits are there in the whole MAC address?", [("Bits", "48", "denary")], "6 bytes × 8 bits = 48 bits (12 hex digits × 4 bits)."),
  (r"Give one reason why the MAC address is displayed in hexadecimal rather than binary.", 1, "It is shorter and easier for a human to read and check (fewer errors) than 48 binary digits."),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "data-representation", QS)
