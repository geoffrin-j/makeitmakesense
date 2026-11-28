"""IGCSE Computer Science Topic 5 The internet and its uses: practice bank. Run: python3 scripts/practice/igcse-cs/t5.py"""
import os, sys
os.environ["BANK_COURSE"] = "igcse-cs"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, GRID, build

IW, CK, DC, CT, CS = "internet-web", "cookies", "digital-currency", "cyber-threats", "cyber-solutions"
TF = ["True", "False"]

QS = [
# ============================== EASY ==============================
MC(IW, "browser-purpose", "easy", r"What is the main purpose of a web browser?", [
  ("To render HTML and display web pages", True, "Yes."), ("To store all the websites in the world", False, "Websites are stored on web servers."),
  ("To find IP addresses", False, "That's the DNS."), ("To block malware", False, "That's anti-malware software.")]),
MC(CT, "phishing", "easy", r"An email asks you to click a link and enter your bank password. What is this?", [
  ("Phishing", True, "Yes."), ("A DDoS attack", False, "A DDoS floods a server with requests."), ("A brute-force attack", False, "That tries every possible password."), ("Adware", False, "Adware displays adverts.")]),
W(DC, "def-digital", "definition", 1, "easy", r"State what is meant by a digital currency.", "A currency that only exists electronically."),
W(CK, "def-cookie", "definition", 1, "easy", r"State what is meant by a cookie.", "A small text file that a website stores on the user's device."),
W(IW, "short-url", "short", 2, "easy", r"State what is meant by a URL, and name two parts it can contain.", "A URL is a text-based address for a web page.\nIt can contain the protocol and the domain name (and the web page / file name)."),
W(CS, "short-auth", "short", 2, "easy", r"Give two methods of authentication.", "A username and password.\nBiometrics, such as a fingerprint (or two-step verification)."),
W(IW, "desc-browser", "descriptive", 3, "easy", r"Describe three functions of a web browser, other than displaying web pages.",
  "It stores bookmarks and favourites so the user can return to pages quickly.\nIt records the user's history of visited pages.\nIt allows multiple tabs to be open at once (or stores cookies, provides navigation tools, an address bar)."),
W(CT, "desc-virus", "descriptive", 3, "easy", r"Describe what a virus is and what it can do.",
  "A virus is malware that attaches itself to a file or program.\nIt replicates (copies itself) when the infected file is run, spreading to other files.\nIt can damage, corrupt or delete data, or make the computer malfunction."),
GRID(CT, "g-malware", "easy", r"Tick (✓) one box in each row to show which type of malware is described.", ["Ransomware", "Spyware", "Adware"], [
  ("Displays unwanted adverts", 2), ("Encrypts files and demands payment", 0), ("Records key presses and sends them to a third party", 1)],
  "Adware: adverts. Ransomware: encrypts files for payment. Spyware: records activity."),
GRID(CK, "g-cookies", "easy", r"Tick (✓) one box in each row to show whether each describes a session cookie or a persistent cookie.", ["Session cookie", "Persistent cookie"], [
  ("Deleted when the browser is closed", 0), ("Remembers login details for the next visit", 1), ("Stays on the device until it expires", 1), ("Holds items in a shopping cart during one visit", 0)],
  "Session cookies are temporary (one visit); persistent cookies stay after the browser closes."),
ST(IW, "st-url", "easy", r"A student visits the web page https://www.museum.org/visit/tickets.html", [
  ("grid", r"Tick (✓) one box in each row to show which part of the URL each is.", ["Protocol", "Domain name", "File name"], [("https", 0), ("www.museum.org", 1), ("tickets.html", 2)],
   "https is the protocol, www.museum.org the domain name, and tickets.html the web page / file name."),
  (r"State what the S in HTTPS means and why it is important on the ticket page.", 2, "S means secure: the data is encrypted.\nPayment details for tickets can't be understood if they are intercepted."),
  ("mcq", r"Which is the infrastructure that carries the web page to the student?", [
    ("The internet", True, "Yes."), ("The world wide web", False, "The web is the pages, not the infrastructure."), ("The browser", False, "The browser displays pages."), ("A cookie", False, "Cookies are small text files.")]),
]),
ST(CS, "st-passwords", "easy", r"A school sets up accounts for students on its network.", [
  (r"Give two features of a strong password.", 2, "It is long (e.g. at least 8 characters).\nIt mixes upper and lower case letters, numbers and symbols (and isn't a real word or personal detail)."),
  (r"The school gives students and teachers different access levels. Explain why.", 2, "Each user can only access the data they need.\nStudents can't view or change confidential data such as exam marks."),
  ("mcq", r"Which protection asks for a code sent to a phone as well as a password?", [
    ("Two-step verification", True, "Yes."), ("A firewall", False, "A firewall filters traffic."), ("A proxy server", False, "A proxy hides IP addresses and filters traffic."), ("Privacy settings", False, "Those control who can see your information.")]),
]),
# ============================== MEDIUM ==============================
MC(IW, "dns", "average", r"What does a domain name server (DNS) do when a URL is entered?", [
  ("Finds the IP address that matches the domain name", True, "Yes."), ("Sends the web page to the browser", False, "The web server sends the page."),
  ("Encrypts the data", False, "That's SSL/HTTPS."), ("Stores cookies", False, "Cookies are stored on the user's device.")]),
MC(CT, "ddos", "average", r"What is the aim of a DDoS attack?", [
  ("To stop genuine users accessing a website or service", True, "Yes."), ("To steal a user's password", False, "DDoS doesn't steal data."),
  ("To show adverts", False, "That's adware."), ("To encrypt files", False, "That's ransomware.")]),
W(DC, "def-blockchain", "definition", 1, "average", r"State what is meant by a blockchain.", "A digital ledger: a time-stamped series of records that cannot be altered."),
W(CS, "def-firewall", "definition", 1, "average", r"State what is meant by a firewall.", "Software or hardware that monitors traffic into and out of a network and blocks traffic that doesn't meet a set of rules."),
W(CT, "short-pharming", "short", 2, "average", r"Describe what is meant by pharming.", "Malicious code is installed on the user's computer (or a DNS is compromised).\nIt redirects the user to a fake website, even when they type the genuine URL, to steal their personal details."),
W(CK, "short-uses", "short", 2, "average", r"Give two ways an online shop might use persistent cookies.", "To store the user's login details so they don't have to log in again.\nTo remember the user's preferences (or to show adverts based on what they viewed)."),
W(IW, "desc-retrieve", "descriptive", 4, "average", r"Describe how a web page is located and retrieved when a user enters a URL into a browser.",
  "The browser sends the domain name from the URL to a domain name server (DNS).\nThe DNS finds the matching IP address (asking another DNS if needed) and returns it to the browser.\nThe browser sends a request to the web server at that IP address.\nThe web server sends the HTML of the page back, and the browser renders it to display the page."),
W(CS, "desc-antimalware", "descriptive", 3, "average", r"Describe how anti-malware software helps keep data safe.",
  "It scans files and programs, comparing them with a database of known malware.\nIt can detect suspicious behaviour of programs.\nIt quarantines or deletes any malware found, so it can't damage or steal data."),
GRID(CS, "g-solutions", "average", r"Tick (✓) one box in each row to show the best solution for each threat.", ["Anti-malware", "Firewall", "Checking the URL of links"], [
  ("A phishing email", 2), ("A Trojan horse downloaded by mistake", 0), ("A hacker trying to access the network from outside", 1)],
  "Phishing: check where links really go. Trojans (malware): anti-malware. Outside hacking attempts: a firewall."),
GRID(DC, "g-blockchain", "average", r"Tick (✓) to show whether each statement about blockchain is true or false.", TF, [
  ("Each block contains the hash of the previous block", 0), ("A blockchain is stored on only one computer", 1), ("Records in a blockchain are time-stamped", 0), ("A digital currency is printed as notes", 1)],
  "Blocks are linked by hashes and time-stamped; copies are spread across many computers; digital currency only exists electronically."),
ST(CT, "st-ransom", "average", r"A hospital's computers are attacked. Files are encrypted and a message demands payment to unlock them.", [
  ("mcq", r"What type of malware is this?", [
    ("Ransomware", True, "Yes."), ("Adware", False, "Adware shows adverts."), ("Spyware", False, "Spyware records activity."), ("A worm", False, "A worm spreads across networks; this one encrypts files.")]),
  (r"Explain how the malware might have spread across the hospital's network if it was a worm.", 2, "A worm replicates itself.\nIt spreads across the network to other computers on its own, without users opening a file."),
  (r"Describe two ways the hospital could protect its data from future attacks.", 2, "Install anti-malware software and keep it (and all software) updated automatically.\nUse a firewall to block unauthorised traffic (and train staff not to open suspicious emails / back up data)."),
]),
ST(IW, "st-web", "average", r"A café offers free Wi-Fi. A customer uses a browser to visit an online banking website.", [
  (r"Explain the difference between the internet and the world wide web.", 2, "The internet is the infrastructure (the global network of networks).\nThe world wide web is the collection of websites and web pages accessed using the internet."),
  (r"Explain why the banking website uses HTTPS rather than HTTP.", 2, "HTTPS encrypts the data sent between the browser and the server.\nOn public Wi-Fi the data could be intercepted, but it couldn't be understood."),
  (r"State the role of the web server when the banking page is requested.", 1, "It stores the web page and sends its HTML files to the browser."),
]),
# ============================== DIFFICULT ==============================
MC(CT, "social", "difficult", r"Someone phones a worker, pretending to be from the IT department, and asks for their password to 'fix a problem'. What is this?", [
  ("Social engineering", True, "Yes. It manipulates a person rather than the technology."), ("Pharming", False, "Pharming redirects to a fake website."),
  ("Data interception", False, "Nothing is being intercepted; the worker is being tricked."), ("A brute-force attack", False, "No passwords are being guessed.")]),
MC(CS, "proxy", "difficult", r"How can a proxy server help to keep a network safe?", [
  ("It hides users' IP addresses and filters traffic between the network and the internet", True, "Yes."), ("It encrypts every file on the hard disk", False, "That isn't a proxy's job."),
  ("It checks the spelling of emails", False, "Users check spelling and tone."), ("It stores the blockchain", False, "Unrelated.")]),
W(CT, "def-trojan", "definition", 1, "difficult", r"State what is meant by a Trojan horse.", "Malware disguised as legitimate (useful) software, which carries out a hidden malicious action when installed."),
W(CS, "def-ssl", "definition", 1, "difficult", r"State what is meant by SSL.", "Secure socket layer: a security protocol that encrypts the data sent between a browser and a web server."),
W(DC, "short-tamper", "short", 2, "difficult", r"Explain how a blockchain shows that a record has been altered.", "Each block stores its own hash and the hash of the previous block.\nAltering a block changes its hash, so it no longer matches the hash stored in the next block (and other copies disagree)."),
W(CT, "short-interception", "short", 2, "difficult", r"Describe what is meant by data interception, and one way to reduce its effect.", "Data is captured as it is transmitted, e.g. with a packet sniffer.\nEncrypting the data (e.g. with SSL / HTTPS) means intercepted data can't be understood."),
W(CS, "desc-phishing", "descriptive", 4, "difficult", r"Explain how a user can protect themselves against phishing.",
  "Check the spelling and tone of emails: phishing emails often contain mistakes or urgent threats.\nCheck the URL attached to a link (e.g. by hovering) before clicking, to see if it goes to the genuine site.\nNever give personal details in reply to an unexpected email; contact the organisation directly.\nUse anti-phishing / spam filters and two-step verification, so a stolen password alone isn't enough."),
W(CT, "desc-ddos", "descriptive", 4, "difficult", r"Describe the process of a distributed denial of service (DDoS) attack and its aim.",
  "The attacker infects many computers with malware, creating a network of bots (a botnet).\nThe bots send huge numbers of requests to a web server at the same time.\nThe server is overwhelmed and can't respond to all the requests, so it slows down or crashes.\nThe aim is to stop genuine users accessing the website or service."),
GRID(CT, "g-threats", "difficult", r"Tick (✓) one box in each row to show which threat is described.", ["Brute-force", "Pharming", "Social engineering", "Hacking"], [
  ("Trying every possible password combination", 0), ("Redirecting users to a fake website even when they type the correct URL", 1), ("Persuading an employee to reveal confidential information", 2), ("Gaining unauthorised access to a system to change data", 3)],
  "Brute-force tries every combination; pharming redirects; social engineering manipulates people; hacking is unauthorised access."),
GRID(CS, "g-tf", "difficult", r"Tick (✓) to show whether each statement is true or false.", TF, [
  ("A firewall can block traffic from specific IP addresses", 0), ("Biometric data can be easily forgotten", 1), ("Automatic updates can fix security weaknesses", 0), ("A padlock in the address bar shows SSL is being used", 0)],
  "Firewalls can block IP addresses; biometrics can't be forgotten; updates patch weaknesses; the padlock shows SSL/HTTPS."),
ST(CS, "st-bank", "difficult", r"An online bank wants to protect its customers' accounts and data.", [
  (r"Explain how two-step verification protects a customer's account.", 2, "As well as a password, the customer must enter a code sent to their phone (or another device).\nSo a hacker who has stolen the password still can't log in."),
  (r"Explain how SSL protects the customer's data.", 2, "It encrypts the data sent between the customer's browser and the bank's server.\nIf the data is intercepted it can't be understood, and the certificate shows the website is genuine."),
  ("grid", r"Tick (✓) one box in each row to show whether each is a threat or a solution.", ["Threat", "Solution"], [("Pharming", 0), ("Firewall", 1), ("Spyware", 0), ("Privacy settings", 1)],
   "Pharming and spyware are threats; firewalls and privacy settings are solutions."),
]),
ST(DC, "st-currency", "difficult", r"A charity accepts donations in a digital currency. Each donation is recorded in a blockchain.", [
  (r"Describe what information is stored in each block.", 2, "The transaction data (e.g. the amount and who paid whom) and a timestamp.\nThe block's own hash and the hash of the previous block."),
  (r"Explain why the charity can trust that the donation records have not been altered.", 2, "Changing any record would change that block's hash, breaking the link with the next block.\nCopies of the blockchain are held on many computers, so any altered copy would be rejected."),
  ("mcq", r"Which describes a digital currency?", [
    ("It only exists electronically", True, "Yes."), ("It is always issued by a national bank", False, "Many digital currencies aren't issued by a central bank."),
    ("It can be printed when needed", False, "It has no physical form."), ("It can only be used in one country", False, "It can be sent anywhere online.")]),
]),
]

if __name__ == "__main__":
    build("igcse-cs", "internet", QS)
