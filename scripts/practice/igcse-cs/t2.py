"""IGCSE Computer Science Topic 2 Data transmission: practice bank. Run: python3 scripts/practice/igcse-cs/t2.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TY, GRID, build

PK, TM, ED, CD, EN = "packets", "transmission-methods", "error-detection", "check-digits-arq", "encryption"
TF = ["True", "False"]


def par(bits7, even=True):
    """Parity bit for 7 data bits."""
    ones = bits7.count("1")
    return str(ones % 2) if even else str(1 - ones % 2)


def isbn13(d12):
    total = sum(int(c) * (1 if i % 2 == 0 else 3) for i, c in enumerate(d12))
    return total, (10 - total % 10) % 10


T1, C1 = isbn13("978030640615")
T2, C2 = isbn13("978186197271")
assert (T1, C1) == (93, 7)


# A parity block (even parity) with one bit changed: generated, so the failing row and column are right.
BLOCK_DATA = ["0110010", "1100110", "1010010", "0011110"]
BLOCK_COLS = ["P", "b1", "b2", "b3", "b4", "b5", "b6", "b7"]
BAD_ROW, BAD_COL = 2, 4
rows = [par(d) + d for d in BLOCK_DATA]
pbyte = "".join(str(sum(int(r[c]) for r in rows) % 2) for c in range(8))
rows[BAD_ROW] = rows[BAD_ROW][:BAD_COL] + ("1" if rows[BAD_ROW][BAD_COL] == "0" else "0") + rows[BAD_ROW][BAD_COL + 1:]
fail_rows = [i for i, r in enumerate(rows) if r.count("1") % 2]
fail_cols = [c for c in range(8) if (sum(int(r[c]) for r in rows) + int(pbyte[c])) % 2]
assert fail_rows == [BAD_ROW] and fail_cols == [BAD_COL], (fail_rows, fail_cols)
table = "| Row | " + " | ".join(BLOCK_COLS) + " |\n|" + "---|" * 9 + "\n" + "\n".join(f"| {i + 1} | " + " | ".join(r) + " |" for i, r in enumerate(rows)) + "\n| Parity byte | " + " | ".join(pbyte) + " |"
BLOCK_Q = ("Even parity is used on this block of four bytes. The first column (P) is each byte's parity bit; the last row is the parity byte for each column.\n\n"
           + table + "\n\nOne bit was changed during transmission. Give the row number and the column name of the bit that is wrong.")
col_total = sum(int(r[BAD_COL]) for r in rows) + int(pbyte[BAD_COL])
BLOCK_EXPL = (f"Row {BAD_ROW + 1} contains {rows[BAD_ROW].count('1')} ones, an odd number, so it fails; every other row is even. "
              f"Column {BLOCK_COLS[BAD_COL]} contains {col_total} ones (including the parity byte), an odd number, so it fails. "
              f"The wrong bit is where row {BAD_ROW + 1} and column {BLOCK_COLS[BAD_COL]} cross, so it can be corrected by flipping it.")

QS = [
# ============================== EASY ==============================
MC(PK, "payload", "easy", r"Which part of a packet contains the actual data being sent?", [
  ("The payload", True, "Yes."), ("The header", False, "The header holds addresses and the packet number."),
  ("The trailer", False, "The trailer marks the end of the packet."), ("The router", False, "A router is a device, not part of a packet.")]),
MC(TM, "simplex", "easy", r"A TV station broadcasts to televisions, which never send data back. Which method of data transmission is this?", [
  ("Simplex", True, "Yes. Data travels in one direction only."), ("Half-duplex", False, "Half-duplex allows both directions, one at a time."),
  ("Full-duplex", False, "Full-duplex allows both directions at once."), ("Parallel", False, "Parallel describes how many bits are sent at once, not direction.")]),
W(PK, "def-packet", "definition", 1, "easy", r"State what is meant by a data packet.", "A small unit of data that a larger piece of data is broken into, to be transmitted over a network."),
W(EN, "def-encryption", "definition", 1, "easy", r"State the purpose of encryption.", "To make data meaningless (unreadable) if it is intercepted."),
W(TM, "short-serial", "short", 2, "easy", r"Describe serial data transmission.", "Data is sent one bit at a time.\nThe bits are sent along a single wire (channel), one after another."),
W(ED, "short-cause", "short", 2, "easy", r"Explain why data should be checked for errors after it has been transmitted.",
  "Interference during transmission can cause errors.\nBits may be lost, gained or changed, so the data received may not be the same as the data sent."),
TY(ED, "c-parity-even", "easy", r"Even parity is used. The seven data bits are 1101000. What should the parity bit be?", [("Parity bit", par("1101000"), "binary", 1)],
   f"There are three 1s, an odd number, so the parity bit is {par('1101000')} to make the total even."),
TY(ED, "c-count", "easy", r"Odd parity is used. The byte 10110110 is received. How many 1s does it contain, and is it correct (yes or no)?", [("Number of 1s", "5", "denary"), ("Correct?", ["yes", "y"], "text")],
   "It has 5 ones, an odd number, so it passes the odd parity check.", marks=2),
W(PK, "desc-structure", "descriptive", 3, "easy", r"Describe the structure of a data packet.",
  "A header, which contains the destination address, the packet number and the originator's address.\nA payload, which contains the data being sent.\nA trailer, which marks the end of the packet (and may include an error check)."),
W(EN, "desc-symmetric", "descriptive", 3, "easy", r"Describe how symmetric encryption is used to send a message securely.",
  "The sender uses an encryption key and an algorithm to turn the plaintext into ciphertext.\nThe ciphertext is sent; if it is intercepted it cannot be understood.\nThe receiver uses the same key to decrypt the ciphertext back into plaintext."),
GRID(TM, "g-methods", "easy", r"Tick (✓) one box in each row to show the method of data transmission described.", ["Simplex", "Half-duplex", "Full-duplex"], [
  ("Data is sent in both directions at the same time", 2), ("Data is sent in one direction only", 0), ("Data is sent in both directions, but only one way at a time", 1)],
  "Simplex: one direction only. Half-duplex: both directions, one at a time. Full-duplex: both directions at once."),
GRID(PK, "g-header", "easy", r"Tick (✓) one box in each row to show which part of a packet contains each item.", ["Header", "Payload", "Trailer"], [
  ("Destination address", 0), ("The data being sent", 1), ("Packet number", 0), ("Marks the end of the packet", 2)],
  "The header holds the destination address, the packet number and the originator's address; the payload is the data; the trailer marks the end."),
ST(PK, "st-photo", "easy", r"Sara sends a photo to her cousin over the internet. The photo is broken down into packets.", [
  (r"State two items stored in a packet header.", 2, "The destination address.\nThe packet number (or the originator's address)."),
  ("mcq", r"What controls the route each packet takes across the internet?", [
    ("A router", True, "Yes."), ("Sara's keyboard", False, "Input devices don't route packets."), ("The trailer", False, "The trailer marks the end of the packet."), ("The payload", False, "The payload is the data.")]),
  (r"The packets arrive out of order. Explain how the photo is rebuilt correctly.", 2,
   "Each packet has a packet number in its header.\nOnce the last packet has arrived, the packets are put back into order using the packet numbers."),
]),
ST(ED, "st-parity", "easy", r"A computer sends bytes to a printer using even parity. The first bit of each byte is the parity bit.", [
  ("typed", r"The seven data bits are 0110101. Write the full byte, with the parity bit first.", [("Byte", par("0110101") + "0110101", "binary", 8)],
   f"0110101 has four 1s, which is even, so the parity bit is {par('0110101')}: {par('0110101')}0110101."),
  ("grid", r"Tick (✓) to show whether each received byte passes the even parity check.", ["Passes", "Fails"], [("11000110", 0), ("01110000", 1), ("10010011", 0)],
   "11000110 has four 1s (passes). 01110000 has three 1s (fails). 10010011 has four 1s (passes)."),
  (r"Explain why a parity check might not detect an error.", 2, "If two bits (an even number of bits) are changed during transmission,\nthe number of 1s is still even, so the check still passes."),
]),
# ============================== MEDIUM ==============================
MC(ED, "echo-drawback", "average", r"What is a drawback of an echo check?", [
  ("If the data doesn't match, you can't tell whether the error happened on the way there or on the way back", True, "Yes."),
  ("It can't detect any errors", False, "It detects that the data changed somewhere."),
  ("It needs a check digit", False, "Echo checks compare the returned data with the original."),
  ("It encrypts the data", False, "Echo checks don't encrypt.")]),
MC(EN, "public-key", "average", r"In asymmetric encryption, which key is used to decrypt a message sent to Leo?", [
  ("Leo's private key", True, "Yes. Only Leo has it."), ("Leo's public key", False, "The public key encrypts; it can't decrypt."),
  ("The sender's public key", False, "The message was encrypted with Leo's public key, so Leo's private key decrypts it."), ("Any key", False, "Only the matching private key works.")]),
W(CD, "def-check-digit", "definition", 1, "average", r"State what is meant by a check digit.", "An extra digit, calculated from the other digits of a number, added to it to detect data-entry errors."),
W(ED, "def-checksum", "definition", 2, "average", r"State what is meant by a checksum.",
  "A value calculated from the data (using an agreed algorithm) before it is sent.\nIt is sent with the data and recalculated by the receiver to check for errors."),
W(TM, "short-usb", "short", 2, "average", r"Give two drawbacks of the USB interface.", "The maximum cable length is limited (about 5 m).\nSome (older) versions of USB transmit data more slowly than other connections."),
W(CD, "short-arq-timeout", "short", 2, "average", r"Explain the purpose of a timeout in an automatic repeat query (ARQ).",
  "The sender starts a timer when it sends data and waits for an acknowledgement.\nIf no acknowledgement arrives before the timeout, the data is sent again automatically."),
TY(CD, "c-isbn", "average", r"An ISBN-13 starts 978-0-306-40615-?. Multiply the 12 digits alternately by 1 and 3 and add them. The check digit is 10 minus the remainder after dividing by 10 (0 if the remainder is 0). Give the weighted total and the check digit.", [("Weighted total", str(T1), "denary"), ("Check digit", str(C1), "denary")],
   f"9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 6 + 3 + 1 + 15 = {T1}. {T1} ÷ 10 leaves remainder {T1 % 10}, so the check digit is 10 − {T1 % 10} = {C1}.", marks=2),
TY(ED, "c-parity-odd", "average", r"Odd parity is used. Give the parity bit for each set of seven data bits.", [("1110011", par("1110011", False), "binary", 1), ("0000000", par("0000000", False), "binary", 1)],
   f"1110011 has five 1s (odd) so the parity bit is {par('1110011', False)}. 0000000 has no 1s (even) so the parity bit is {par('0000000', False)}."),
W(ED, "desc-echo", "descriptive", 3, "average", r"Describe how an echo check is used to detect errors in data after transmission.",
  "The receiving device sends a copy of the data it received back to the sender.\nThe sender compares the returned data with the data it originally sent.\nIf they are different, an error has occurred and the data is sent again."),
W(PK, "desc-switching", "descriptive", 4, "average", r"Describe how packet switching is used to send an email across the internet.",
  "The email is broken down into packets.\nEach packet may take a different route; routers use the destination address to send each packet on.\nThe packets may arrive out of order.\nWhen the last packet arrives, they are reordered using the packet numbers to rebuild the email."),
GRID(ED, "g-checks", "average", r"Tick (✓) one box in each row to show which error detection method is described.", ["Parity check", "Checksum", "Echo check", "Check digit"], [
  ("The receiver sends the data back to the sender to be compared", 2), ("A value calculated from all the data is sent with it and recalculated", 1),
  ("The number of 1s in each byte is counted", 0), ("A digit at the end of a bar code is recalculated when it is scanned", 3)],
  "Echo check: data sent back. Checksum: a value calculated from the data. Parity: count the 1s. Check digit: recalculated on entry."),
GRID(TM, "g-serial-parallel", "average", r"Tick (✓) one box in each row to show whether each statement applies to serial or parallel transmission.", ["Serial", "Parallel"], [
  ("Sends one bit at a time", 0), ("Bits may arrive out of step (skew) over long distances", 1), ("Uses a single wire", 0), ("Is often faster over very short distances", 1)],
  "Serial: one bit at a time over one wire. Parallel: several bits at once over several wires, faster over short distances but bits can skew over long ones."),
ST(EN, "st-shop", "average", r"An online shop uses encryption when customers pay.", [
  (r"Explain why the payment details need to be encrypted.", 2, "The data could be intercepted while it is transmitted.\nIf it is encrypted, the intercepted data cannot be understood (so card details can't be stolen)."),
  ("grid", r"Tick (✓) to show whether each statement about asymmetric encryption is true or false.", TF, [
    ("It uses a public key and a private key", 0), ("The private key is sent to everyone", 1), ("Data encrypted with the public key is decrypted with the private key", 0)],
   "Asymmetric encryption uses a key pair; the public key encrypts and only the matching private key, kept secret, decrypts."),
  (r"Give one advantage of asymmetric encryption compared with symmetric encryption.", 1, "The private key never has to be sent, so it cannot be intercepted (only the public key is shared)."),
]),
ST(CD, "st-arq", "average", r"A school's file server uses ARQ to make sure files are received without errors.", [
  (r"Describe what happens when a packet is received without errors.", 1, "The receiver sends a positive acknowledgement back to the sender."),
  (r"Describe what happens when an error is found in a packet.", 2, "The receiver sends a negative acknowledgement to the sender.\nThe sender then resends the packet."),
  ("mcq", r"What happens if the sender receives no acknowledgement?", [
    ("It resends the packet after a timeout", True, "Yes."), ("It assumes the packet arrived", False, "No acknowledgement isn't treated as success."),
    ("It stops sending all data", False, "It retries the packet."), ("It sends a check digit", False, "ARQ uses acknowledgements and timeouts.")]),
  ("typed", r"How many types of acknowledgement are used in ARQ?", [("Number", "2", "denary")], "Two: positive and negative acknowledgements."),
]),
# ============================== DIFFICULT ==============================
MC(ED, "two-flips", "difficult", r"Even parity is used. The byte 01100110 is sent, and two bits are changed during transmission. What does the parity check show?", [
  ("No error, because the number of 1s is still even", True, "Yes. Flipping two bits keeps the count even (or changes it by 2), so the error is missed."),
  ("An error, because two bits changed", False, "Parity only checks whether the count is even; two flips leave it even."),
  ("Which two bits changed", False, "A single parity bit can't locate errors."),
  ("It depends on which two bits changed", False, "Whichever two bits flip, the count changes by 0 or 2, so it stays even.")]),
MC(TM, "full-duplex", "difficult", r"Why does a video call need full-duplex transmission?", [
  ("Both people need to send and receive sound and video at the same time", True, "Yes."),
  ("Video needs parallel wires", False, "Duplex is about direction, not the number of wires."),
  ("So that the data is encrypted", False, "Full-duplex doesn't encrypt."),
  ("Simplex can't carry video", False, "Simplex can carry video one way (like TV); a call needs both ways at once.")]),
W(CD, "def-arq", "definition", 1, "difficult", r"State what is meant by an automatic repeat query (ARQ).", "A method that uses acknowledgements and timeouts so that data with errors (or no acknowledgement) is automatically resent until it is received correctly."),
W(EN, "def-keys", "definition", 2, "difficult", r"State what is meant by plaintext and ciphertext.", "Plaintext is the original data before it is encrypted.\nCiphertext is the encrypted (scrambled) data."),
W(ED, "short-block", "short", 2, "difficult", r"Explain how a parity block can identify which bit in the block is wrong.",
  "A parity bit is used for each byte (row) and a parity byte for each column.\nThe row and the column that both fail the parity check cross at the bit that is wrong, so it can be identified (and corrected)."),
W(PK, "short-why-packets", "short", 2, "difficult", r"Give two benefits of breaking data into packets for transmission.",
  "If a packet is lost or damaged, only that packet needs to be resent, not all the data.\nPackets can take different routes, so busy or broken routes can be avoided (and the network is shared fairly)."),
TY(CD, "c-isbn-2", "difficult", r"Calculate the ISBN-13 check digit for 978-1-86197-271-?. (Weights 1, 3, 1, 3 …; check digit = 10 − (total mod 10), or 0 if the remainder is 0.)", [("Check digit", str(C2), "denary")],
   f"Weighted total = {T2}. {T2} mod 10 = {T2 % 10}, so the check digit is {C2}."),
TY(ED, "c-block", "difficult", BLOCK_Q, [("Row", str(BAD_ROW + 1), "denary"), ("Column", [BLOCK_COLS[BAD_COL].lower(), BLOCK_COLS[BAD_COL]], "text")], BLOCK_EXPL, marks=2),
W(EN, "desc-asym", "descriptive", 4, "difficult", r"Explain how asymmetric encryption allows two people who have never met to send each other secret messages over the internet.",
  "Each person has a key pair: a public key, which can be shared with anyone, and a private key, which is kept secret.\nTo send a message, the sender encrypts it with the receiver's public key.\nThe ciphertext can be intercepted, but it cannot be decrypted with the public key.\nOnly the receiver's private key can decrypt it, and that key is never transmitted, so no secret key ever has to be shared."),
W(TM, "desc-suit", "descriptive", 4, "difficult", r"A factory needs to connect a sensor to a computer 50 m away, and a computer to a printer on the same desk. Explain which method (serial or parallel) is most suitable for each, and why.",
  "The sensor should use serial transmission.\nOver 50 m, parallel bits could skew (arrive out of step) and corrupt the data; serial is reliable and needs fewer wires (cheaper).\nThe printer could use parallel (or serial such as USB), because it is very close.\nOver a short distance parallel bits stay in step and it can transfer data faster."),
GRID(EN, "g-enc", "difficult", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("Encryption stops data from being intercepted", 1), ("In symmetric encryption the same key encrypts and decrypts", 0),
  ("A public key can decrypt data encrypted with the same public key", 1), ("Encrypted data is called ciphertext", 0)],
  "Encryption doesn't stop interception; it makes data meaningless. Symmetric uses one key. A public key can't decrypt what it encrypted; the private key does. Encrypted data is ciphertext."),
GRID(CD, "g-errors", "difficult", r"Tick (✓) one box in each row to show whether each method detects errors in data entry or in data transmission.", ["Data entry", "Data transmission"], [
  ("Check digit", 0), ("Parity check", 1), ("Checksum", 1), ("Automatic repeat query (ARQ)", 1)],
  "Check digits catch data-entry mistakes (typing or scanning). Parity, checksums and ARQ check data after transmission."),
ST(ED, "st-checks", "difficult", r"A bank sends account data between its branches. It must detect any errors in transmission.", [
  (r"Describe how a checksum detects errors.", 3, "The sender calculates a checksum from the data using an algorithm and sends it with the data.\nThe receiver recalculates the checksum from the data it received.\nIf the two checksums do not match, an error has occurred."),
  (r"The bank also uses ARQ. Describe how ARQ uses acknowledgements.", 2, "The receiver sends a positive acknowledgement if the data has no errors,\nor a negative acknowledgement if it has errors, so the sender resends the data."),
  ("typed", r"Using odd parity, give the parity bit for the data bits 1001110.", [("Parity bit", par("1001110", False), "binary", 1)], f"1001110 has four 1s (even), so the odd parity bit is {par('1001110', False)}."),
  ("mcq", r"Why is a parity check alone not enough for the bank?", [
    ("It cannot detect an even number of changed bits, or locate errors", True, "Yes."), ("It is too slow", False, "Speed isn't the issue; it misses some errors."),
    ("It encrypts the data", False, "Parity doesn't encrypt."), ("It only works on text", False, "It works on any bytes, but misses even numbers of flipped bits.")]),
]),
ST(TM, "st-usb", "difficult", r"A student connects a new graphics tablet to a laptop using USB.", [
  ("mcq", r"USB uses which kind of transmission?", [
    ("Serial", True, "Yes: universal serial bus."), ("Parallel", False, "USB is serial."), ("Simplex", False, "That's direction; USB is a serial interface."), ("Wireless", False, "USB is a cable interface.")]),
  (r"Describe two benefits of USB for connecting the tablet.", 2, "The laptop detects the tablet automatically and loads the right driver.\nThe connector only fits one way / it can power the tablet, so no separate power supply is needed."),
  (r"The tablet sends pen positions to the laptop and the laptop sends settings back, but not at the same time. State and explain the type of transmission.", 2,
   "It is half-duplex transmission.\nData travels in both directions, but only one direction at a time."),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "data-transmission", QS)
