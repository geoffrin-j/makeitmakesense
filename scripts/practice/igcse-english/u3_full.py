"""Full Paper 1 Question 3 practice for IGCSE First Language English 0500 (Unit 3), imported by u3_2.py and u3_3.py.
Laid out like the 2027 specimen: Text C (a story or memoir); 3(a)(i)–(ii) identify a word or phrase that suggests the
same idea as the words in bold [1 each]; 3(b)(i)–(iii) explain three words in own words [1 each]; 3(c) one example
explained in own words [5]; 3(d) three powerful words or phrases analysed, about 200–250 words [10]. 20 marks.
3(c) and 3(d) model answers give creditable points (any well-explained choices earn the marks).
All passages and questions are original. (The boatyard and audition stories began in text_c_drafts.py.)"""
from bank import FULL

E, A, D = "easy", "average", "difficult"
PW, EE = "powerful-words", "explaining-effects"
SL, LR = "short-language-questions", "language-response"

A_STEM = "Identify a word or phrase from the text which suggests the same idea as the words in bold:\n"
B_STEM = "Use your own words to explain what the writer means by the word in bold:\n"


def q3(topic, name, level, passage, a, b, c, d):
    """a: two (sentence, answer); b: three (sentence with **word**, answer); c: (focus, extract, 5 lines); d: (focus, extract, 10 lines)."""
    (cf, cx, cm), (df, dx, dm) = c, d
    assert len(cm) == 5 and len(dm) == 10, name
    parts = [(A_STEM + s + " [1]", 1, ans) for s, ans in a]
    parts += [(B_STEM + f"'{s}' [1]", 1, ans) for s, ans in b]
    parts.append((f"Use one example from the text below to explain how the writer uses language to suggest {cf}.\n"
                  f"Use your own words in your explanation.\n'{cx}' [5]", 5, "\n".join(cm)))
    parts.append((f"Choose three powerful words or phrases from the extract below to analyse how the writer uses language to describe {df}.\n"
                  f"'{dx}'\nWrite about 200 to 250 words. Up to 10 marks are available for the content of your answer. [10]", 10, "\n".join(dm)))
    return FULL(topic, name, level, passage, parts)


BOATYARD = """Read Text C, *The boatyard*, from a novel, and answer Question 3.
(1) On his first morning at the boatyard, Samir arrived twenty minutes early and waited outside the locked gate, holding his new gloves as if they might be taken away from him. The yard smelt of tar and wet wood. Somewhere inside, a radio was playing, and a dog barked once and then lost interest.
(2) Mr Costa, the owner, opened the gate at seven exactly. He was a short, wide man with a grey beard and forearms like ships' ropes. He looked at Samir's gloves, then at Samir, and said nothing at all. He simply handed him a broom.
(3) For the whole of that first week, Samir swept. He swept sawdust from the workshop floor, shavings from under the benches and leaves from the slipway. He watched the older men coax curved planks from straight timber with tools he could not name, and he learnt to keep out of their way. Nobody asked his opinion about anything, and by Thursday he had stopped expecting them to.
(4) On Friday afternoon, as Samir was putting the broom away, Mr Costa called him over to a half-built fishing boat. He ran a hand along its side and nodded at a small gap between two planks. "What would you do about that?" he asked.
(5) Samir's mouth went dry. He had watched the men all week. "Fill it with a thin strip," he said slowly, "cut from the same wood, so it moves the same way when it's wet."
(6) Mr Costa looked at him for a long moment. Then he took a small plane from the bench and put it, handle first, into Samir's hands. "Monday," he said. "Bring your gloves.\""""

BOATYARD_Q = q3(
    PW, "full-q3-boatyard", E, BOATYARD,
    [("Samir **treated his gloves as very precious**.", "as if they might be taken away from him (paragraph 1)"),
     ("Samir **was nervous** when Mr Costa asked him a question.", "Samir's mouth went dry (paragraph 5)")],
    [("He watched the older men **coax** curved planks from straight timber", "coax: gently and patiently work or persuade (the wood into shape)"),
     ("He watched the older men coax curved planks from straight **timber**", "timber: wood used for building"),
     ("by Thursday he had stopped **expecting** them to", "expecting: thinking it would happen, hoping for it")],
    ("Mr Costa's character", "He was a short, wide man with a grey beard and forearms like ships' ropes. He looked at Samir's gloves, then at Samir, and said nothing at all. He simply handed him a broom.",
     ["Example: forearms like ships' ropes.",
      "The simile compares his arms to thick, twisted ropes on a ship.",
      "It suggests great strength built up by years of hard physical work.",
      "Ropes are tough and practical, suggesting he is a no-nonsense working man, part of the boatyard itself.",
      "It makes him seem impressive and a little intimidating to Samir, which fits his silence and the plain broom."]),
    ("how Mr Costa tests Samir and what he decides", "On Friday afternoon, as Samir was putting the broom away, Mr Costa called him over to a half-built fishing boat. He ran a hand along its side and nodded at a small gap between two planks. \"What would you do about that?\" he asked. Samir's mouth went dry. … Mr Costa looked at him for a long moment. Then he took a small plane from the bench and put it, handle first, into Samir's hands. \"Monday,\" he said. \"Bring your gloves.\"",
     ["Overview: a quiet, almost ceremonial test, after which Samir is accepted.",
      "ran a hand along its side: a slow, affectionate gesture, as if the boat were an animal he cares for.",
      "It shows Mr Costa's love of the craft, so Samir's answer about it really matters.",
      "nodded at a small gap: he doesn't explain; the silent nod makes the question a test Samir must read for himself.",
      "Samir's mouth went dry: a physical sign of sudden fear, showing how much he wants to pass.",
      "looked at him for a long moment: the pause builds tension; Mr Costa is weighing him up.",
      "handle first: the polite, careful way of passing a tool, showing new respect and trust.",
      "It feels like a ceremony, as if Samir is being handed his place in the boatyard.",
      "Bring your gloves: the gloves he clutched in paragraph 1 now have a purpose; he is accepted as a real worker.",
      "Conclusion: the short sentences and few words match Mr Costa's quiet character, making the acceptance more powerful."]),
)

STUCK = """Read Text C, *Stuck*, from a short story, and answer Question 3.
(1) The lift shuddered, gave a small metallic cough, and stopped between the fourteenth and fifteenth floors. For a moment nobody moved. Then the lights dimmed to a sulky orange, and the man in the grey suit began jabbing at the buttons as though they had personally insulted him.
(2) "This is unacceptable," he said, to no one in particular. "I have a meeting at nine." He pressed the alarm. A bell rang somewhere far below, faint and unconcerned, and then stopped.
(3) The other passenger was a woman in a cleaner's blue overall, with a bucket at her feet. She had stepped back into the corner when he began pressing buttons, and now she watched him with the patience of someone who had seen many men in grey suits. "They'll come," she said. "They always do. Twenty minutes, usually."
(4) He looked at her properly for the first time. "You've been stuck before?"
(5) "Four times. This lift has moods." She lowered herself onto the upturned bucket and unscrewed a flask. Steam curled out of it, smelling of cardamom. After a moment's hesitation, she held out the cup.
(6) He meant to refuse. Instead, he found himself sitting on the floor of the lift, his expensive jacket crumpled beside him, sipping sweet tea while she told him about her daughter, who was studying engineering and would, she said, build lifts that behaved themselves. He told her about the meeting, and then, for reasons he could not afterwards explain, about his father, whom he had not phoned in a year.
(7) When the doors finally slid open, twenty-two minutes later, an engineer peered in at them, astonished. The man stood, brushed down his trousers and picked up his jacket. At the fifteenth floor he stepped out, then turned back, as if he had forgotten something. "Thank you," he said, and meant it.
(8) That evening, for the first time in a year, he phoned his father."""

STUCK_Q = q3(
    EE, "full-q3-stuck", A, STUCK,
    [("The man pressed the buttons **angrily, as if they had offended him**.", "as though they had personally insulted him (paragraph 1)"),
     ("The alarm bell **did not seem to care** about the people in the lift.", "unconcerned (paragraph 2)")],
    [("When the doors **finally** slid open, twenty-two minutes later", "finally: at last, after a long wait"),
     ("an engineer **peered** in at them", "peered: looked closely, as if trying to see clearly"),
     ("an engineer peered in at them, **astonished**", "astonished: very surprised, amazed")],
    ("the cleaner's attitude to being stuck", "The other passenger was a woman in a cleaner's blue overall, with a bucket at her feet. She had stepped back into the corner when he began pressing buttons, and now she watched him with the patience of someone who had seen many men in grey suits. \"They'll come,\" she said. \"They always do. Twenty minutes, usually.\"",
     ["Example: she watched him with the patience of someone who had seen many men in grey suits.",
      "It means she calmly observes him without joining in his panic.",
      "Patience suggests she is used to waiting, and perhaps used to being ignored by important people.",
      "Many men in grey suits makes him one of a type, gently mocking his self-importance: she has seen it all before.",
      "It conveys a calm, experienced, slightly amused attitude, in contrast to his anger, and hints she understands more than he does."]),
    ("the lift breaking down and the man's reaction", "The lift shuddered, gave a small metallic cough, and stopped between the fourteenth and fifteenth floors. For a moment nobody moved. Then the lights dimmed to a sulky orange, and the man in the grey suit began jabbing at the buttons as though they had personally insulted him. \"This is unacceptable,\" he said, to no one in particular. \"I have a meeting at nine.\" He pressed the alarm. A bell rang somewhere far below, faint and unconcerned, and then stopped.",
     ["Overview: the lift is made to seem alive and moody, while the man's reaction is shown as childish and self-important.",
      "shuddered: a violent shiver, as if the lift is a frightened or ill body, which makes the stop sudden and alarming.",
      "a small metallic cough: personification of a sick person, almost comic; small makes the breakdown undramatic, like a minor illness.",
      "sulky orange: the lights are personified as a sulking child, suggesting the lift is in a bad mood, and the dim colour makes the space gloomy.",
      "This links to the cleaner's later comment that the lift has moods.",
      "jabbing: short, sharp, repeated pokes, suggesting impatience and aggression.",
      "as though they had personally insulted him: the comparison mocks him; he treats a machine's failure as a personal attack, showing his self-importance.",
      "to no one in particular: he complains without expecting an answer, showing he is used to people listening to him.",
      "faint and unconcerned: the bell is personified as not caring; far below emphasises how cut off they are, making his anger pointless.",
      "Conclusion: the writer uses gentle humour, so the reader expects the proud man to be changed by the experience."]),
)

FLOOD = """Read Text C, *The water*, from a novel, and answer Question 3.
(1) The rain had not stopped for four days, and on the fifth morning the river came into the village like a thief, quietly, through the back way. Nobody saw it arrive. Old Anand, who rose before anyone, opened his door to find the lane gone and in its place a sheet of brown water, smooth as oil, sliding past his step.
(2) By noon it was everywhere. It nosed under doors and climbed the stairs one patient step at a time. It lifted the benches outside the tea shop and set them gently afloat, like toy boats launched by a child. Chickens stood in a miserable row along the ridge of a roof, and a single red sandal turned slow circles in the current where the market had been.
(3) Priya's family carried what they could upstairs: the rice, the photographs, her grandmother's sewing machine, wrapped in a sari as carefully as a sleeping baby. Then there was nothing to do but wait. From the upstairs window she watched the water rise against the school wall, swallowing the painted alphabet one letter at a time, until only the first few letters remained above the surface, like a word someone had begun and abandoned.
(4) Towards evening the boats came: two orange rescue dinghies, their engines snarling, and behind them a fleet of fishing boats rowed by men from the coast who had heard the news on the radio and simply set out. Nobody had asked them. One of them, a broad man with a voice like a foghorn, lifted Priya's grandmother into his boat as if she weighed nothing, and she, who had complained about every visitor for thirty years, thanked him in a whisper.
(5) That night they slept on the floor of a school on the hill, two hundred people in one hall, wrapped in borrowed blankets. Somebody's radio murmured. Somebody's baby cried and was soothed. Priya lay awake listening to the rain, which had softened at last to a whisper, and found, to her surprise, that she was not afraid."""

FLOOD_Q = q3(
    PW, "full-q3-flood", D, FLOOD,
    [("The water rose up the stairs **slowly but steadily**.", "one patient step at a time (paragraph 2)"),
     ("The fishermen **came to help without being asked**.", "simply set out (paragraph 4)")],
    [("behind them a **fleet** of fishing boats", "fleet: a large group of boats travelling together"),
     ("a **broad** man with a voice like a foghorn", "broad: wide and strongly built"),
     ("who had **complained** about every visitor for thirty years", "complained: grumbled, found fault, said she was unhappy")],
    ("how the family feel about what the flood is destroying", "Priya's family carried what they could upstairs: the rice, the photographs, her grandmother's sewing machine, wrapped in a sari as carefully as a sleeping baby. Then there was nothing to do but wait. From the upstairs window she watched the water rise against the school wall, swallowing the painted alphabet one letter at a time, until only the first few letters remained above the surface, like a word someone had begun and abandoned.",
     ["Example: swallowing the painted alphabet one letter at a time.",
      "It means the water slowly covers the letters painted on the school wall.",
      "Swallowing personifies the flood as a creature eating the village, greedy and unstoppable.",
      "The alphabet stands for school and children's futures, so the family watch their ordinary life and hopes being consumed.",
      "One letter at a time makes the loss slow and painful to watch, conveying helplessness: there is nothing to do but wait."]),
    ("the arrival of the flood", "The rain had not stopped for four days, and on the fifth morning the river came into the village like a thief, quietly, through the back way. Nobody saw it arrive. … By noon it was everywhere. It nosed under doors and climbed the stairs one patient step at a time. It lifted the benches outside the tea shop and set them gently afloat, like toy boats launched by a child. Chickens stood in a miserable row along the ridge of a roof, and a single red sandal turned slow circles in the current where the market had been.",
     ["Overview: the flood is presented not as violent but as quiet, calm and patient, which makes it more unsettling.",
      "like a thief, quietly, through the back way: the simile makes the river a criminal who sneaks in unseen.",
      "It suggests something has been stolen from the village, and the danger is sly rather than dramatic.",
      "nosed under doors: like an animal sniffing its way in, curious and searching; nothing can keep it out.",
      "climbed the stairs one patient step at a time: personification of a calm, determined intruder; patient makes it slow but certain.",
      "set them gently afloat, like toy boats launched by a child: the gentleness is eerie, and the image shrinks the village to a child's toy.",
      "It suggests the people are powerless, and the destruction looks almost playful.",
      "miserable row: the chickens seem to share human misery, a slightly comic but sad image of everything displaced.",
      "a single red sandal turned slow circles: one small, bright object stands for lost people and lives; slow circles suggests aimless drifting where busy life used to be.",
      "Conclusion: the soft, slow verbs contrast with the scale of the disaster, so the reader feels a quiet, creeping dread."]),
)

KITE = """Read Text C, *The kite*, from a short story, and answer Question 3.
(1) Every January, on the day of the kite festival, the rooftops of the old city filled with people, and the sky above them filled with colour. Arjun had watched from his grandfather's roof since he was four. This year, for the first time, he was allowed to fly a kite of his own.
(2) It was a small kite, diamond-shaped, the colour of a ripe mango, and he had made it himself from tissue paper and split bamboo. His grandfather had shown him how to balance the frame and how to tie the string so that the kite would sit steady in the wind. "A kite wants to fly," his grandfather said. "Your job is only to let it."
(3) At first it would not let him do anything. It dipped, spun and dived at the water tanks like a bird that had lost its mind. Twice it crashed onto the neighbour's washing line. Arjun's face burned. On the next roof, a boy of about his age was flying a huge black kite with a tail like a comet, and he laughed every time the little orange kite fell.
(4) Then the wind changed. It came steady and strong off the river, and the orange kite, as if it had suddenly remembered what it was for, leapt into the air and climbed. Arjun let out the string, metre after metre, until the kite was a bright speck among a hundred others, tugging at his fingers like a living thing.
(5) The black kite drifted towards it. Arjun knew what that meant: at the festival, kites fight, their strings crossing and sawing until one is cut free. His hands were shaking. He remembered his grandfather's words, and instead of pulling, he let the string run.
(6) There was a sudden slackness, and the black kite, cut loose, floated away over the river like a sheet of burnt paper. On the next roof the boy stared at his empty hands. Behind Arjun, his grandfather said nothing at all, but Arjun could feel him smiling."""

KITE_Q = q3(
    SL, "full-q3-kite", E, KITE,
    [("Arjun **was embarrassed** when his kite kept falling.", "Arjun's face burned (paragraph 3)"),
     ("The kite **pulled hard** on the string.", "tugging at his fingers (paragraph 4)")],
    [("It came **steady** and strong off the river", "steady: constant and even, not gusting"),
     ("until the kite was a bright **speck** among a hundred others", "speck: a tiny dot"),
     ("The black kite **drifted** towards it.", "drifted: moved slowly, carried along by the air")],
    ("Arjun's victory", "There was a sudden slackness, and the black kite, cut loose, floated away over the river like a sheet of burnt paper. On the next roof the boy stared at his empty hands. Behind Arjun, his grandfather said nothing at all, but Arjun could feel him smiling.",
     ["Example: floated away over the river like a sheet of burnt paper.",
      "It means the cut black kite drifts off helplessly over the river.",
      "The simile makes the once-impressive kite seem light, flimsy and ruined, like ash.",
      "Burnt matches its black colour and suggests it has been destroyed, defeated in the fight.",
      "The contrast with the huge kite that laughed at Arjun earlier makes his quiet victory feel complete and satisfying."]),
    ("the kite's flight", "At first it would not let him do anything. It dipped, spun and dived at the water tanks like a bird that had lost its mind. Twice it crashed onto the neighbour's washing line. … Then the wind changed. It came steady and strong off the river, and the orange kite, as if it had suddenly remembered what it was for, leapt into the air and climbed. Arjun let out the string, metre after metre, until the kite was a bright speck among a hundred others, tugging at his fingers like a living thing.",
     ["Overview: the kite changes from wild and out of control to free and alive, and it seems to have a mind of its own throughout.",
      "would not let him do anything: personifies the kite as stubborn and disobedient, as if it is the one in charge.",
      "dipped, spun and dived: a list of quick verbs that makes the movement jerky and chaotic, matching Arjun's frustration.",
      "like a bird that had lost its mind: the simile suggests panic and madness, comic but humiliating for Arjun.",
      "as if it had suddenly remembered what it was for: personification; the kite seems to wake up and find its purpose, echoing the grandfather's words.",
      "leapt into the air and climbed: energetic verbs of joy and confidence, a complete contrast to dived and crashed.",
      "metre after metre: the repetition stretches out the moment, showing how high and far the kite goes.",
      "a bright speck among a hundred others: the kite is tiny but still bright, part of the festival sky.",
      "tugging at his fingers like a living thing: the simile makes the kite feel alive and eager, connected to Arjun through the string.",
      "Conclusion: the change in the kite mirrors Arjun's change from embarrassment to confidence."]),
)

AUDITION = """Read Text C, *The audition*, from a short story, and answer Question 3.
(1) The waiting room was painted the colour of weak tea. Twelve chairs stood against the walls, and on eleven of them sat young musicians who all seemed to know each other. They talked in easy, loud voices about conductors and summer schools. Mei sat on the twelfth chair, her violin case across her knees like a barrier.
(2) She had practised the piece every day for four months, in the cramped bedroom she shared with her sister, with a towel pushed under the door so the neighbours wouldn't complain. She knew every note. She had stopped being sure she knew anything else.
(3) "Is that a student instrument?" asked the girl beside her, glancing at the case. The question was friendly enough. The smile that came with it was not. Mei said that it was, and the girl said, "Oh, how brave," and turned back to her friends.
(4) When her name was called, Mei's legs carried her into the hall before her mind had agreed to go. Three judges sat behind a long table. One was writing; one was drinking coffee; the third, an elderly woman with silver rings, was looking straight at her.
(5) Mei lifted the violin, and the room went away. There was only the piece, and the bedroom, and the towel under the door, and four months of evenings. She did not hear the last note end. She heard, instead, the silence after it, which was longer than she expected.
(6) The elderly woman put down her pen. "Where did you learn to play like that?" she asked. Mei thought of the towel, and the sister asleep in the next bed, and said: "At home.\""""

AUDITION_Q = q3(
    LR, "full-q3-audition", A, AUDITION,
    [("The other musicians **seemed relaxed and confident**.", "talked in easy, loud voices (paragraph 1)"),
     ("Mei **walked into the hall before she felt ready**.", "before her mind had agreed to go (paragraph 4)")],
    [("in the **cramped** bedroom she shared with her sister", "cramped: small and crowded, without enough space"),
     ("so the neighbours wouldn't **complain**", "complain: object, protest about the noise"),
     ("asked the girl beside her, **glancing** at the case", "glancing: looking quickly or briefly")],
    ("Mei's feelings in the waiting room", "The waiting room was painted the colour of weak tea. Twelve chairs stood against the walls, and on eleven of them sat young musicians who all seemed to know each other. They talked in easy, loud voices about conductors and summer schools. Mei sat on the twelfth chair, her violin case across her knees like a barrier.",
     ["Example: her violin case across her knees like a barrier.",
      "It means she holds the case across her lap.",
      "The simile suggests she is using it to protect herself, as if from an attack.",
      "A barrier also separates, so it shows she feels shut out from the group who all know each other.",
      "It conveys her nervousness and sense of being an outsider, which the twelfth chair, set apart from the eleven, reinforces."]),
    ("Mei's performance and its effect", "Mei lifted the violin, and the room went away. There was only the piece, and the bedroom, and the towel under the door, and four months of evenings. She did not hear the last note end. She heard, instead, the silence after it, which was longer than she expected. The elderly woman put down her pen. \"Where did you learn to play like that?\" she asked.",
     ["Overview: the performance is shown as total absorption, and its effect through silence rather than applause.",
      "the room went away: the room doesn't really vanish; the phrase shows how completely she stops noticing her surroundings.",
      "It suggests her nerves disappear as soon as she plays.",
      "and the bedroom, and the towel under the door, and four months of evenings: the repeated and builds a flowing list, like the music.",
      "The list brings back her hard work in poor conditions, as if all those evenings are being poured into the piece.",
      "She did not hear the last note end: she is so lost in the music that its end passes without her noticing.",
      "the silence after it, which was longer than she expected: the silence replaces applause; its length suggests the judges are stunned.",
      "The short sentences slow the moment down and build suspense about the reaction.",
      "put down her pen: the judge stops judging and simply listens, a sign of deep respect.",
      "Conclusion: the quiet language makes Mei's triumph feel more moving, contrasting with the loud, confident musicians in the waiting room."]),
)

LAST_BUS = """Read Text C, *The last bus*, from a travel memoir, and answer Question 3.
(1) The bus to the mountain villages left at dawn, or whenever the driver had finished his tea. It was a battered blue machine, older than I was, with a cracked windscreen held together by tape and faith, and a horn that played the first four notes of a film song. Inside, every seat was taken twice over: by passengers, by sacks of onions, and by a goat that regarded me with deep suspicion.
(2) For the first hour the road behaved itself, winding gently between terraced fields where women in bright shawls were already at work. Then it began to climb. The bends tightened into hairpins, the tarmac crumbled into gravel, and on my side of the bus the edge of the road simply stopped, giving way to a drop so vast and blue with distance that I could not see the bottom. I fixed my eyes on the back of the seat in front and counted my breaths.
(3) The driver, by contrast, seemed to be enjoying himself enormously. He took each bend with one hand, using the other to wave at shepherds, adjust the radio or gesture during a long argument with the conductor about cricket. At the sharpest corners he sounded his musical horn, a cheerful warning to anything coming the other way, and the passengers, without looking up, swayed together like a field of grass in the wind.
(4) Halfway up, the engine began to wheeze. Steam crept from under the bonnet, and the bus slowed to a crawl and then, with a long, defeated sigh, to a stop. Nobody seemed surprised. The men climbed down, lit cigarettes and offered advice; the goat was lifted out and tied to a rock; an old woman unpacked a tin of sweets and passed it round as if we had stopped for a picnic.
(5) Forty minutes later, after some energetic work with a spanner and a bottle of river water, the engine coughed back to life. The passengers cheered. The driver bowed. And as we ground on towards the pass, through air so thin and bright it seemed to ring, I realised that I had stopped looking at the drop. I was looking at the mountains."""

LAST_BUS_Q = q3(
    SL, "full-q3-last-bus", D, LAST_BUS,
    [("The windscreen **was only just holding together**.", "held together by tape and faith (paragraph 1)"),
     ("The passengers **treated the breakdown like a pleasant outing**.", "as if we had stopped for a picnic (paragraph 4)")],
    [("The driver, by contrast, seemed to be enjoying himself **enormously**.", "enormously: very much, hugely"),
     ("using the other to wave at shepherds, adjust the radio or **gesture** during a long argument", "gesture: move his hand to express what he means"),
     ("the passengers, without looking up, **swayed** together", "swayed: moved slowly from side to side")],
    ("the bus breaking down", "Halfway up, the engine began to wheeze. Steam crept from under the bonnet, and the bus slowed to a crawl and then, with a long, defeated sigh, to a stop. Nobody seemed surprised.",
     ["Example: with a long, defeated sigh.",
      "It means the engine makes a final, drawn-out noise as it stops.",
      "The bus is personified as an exhausted person or animal giving up after a struggle.",
      "Defeated suggests the mountain has beaten it, and long makes the sound weary and slow.",
      "It makes the breakdown seem sad but almost comic, especially as nobody is surprised, suggesting it happens often."]),
    ("the journey up the mountain and the writer's feelings", "For the first hour the road behaved itself, winding gently between terraced fields where women in bright shawls were already at work. Then it began to climb. The bends tightened into hairpins, the tarmac crumbled into gravel, and on my side of the bus the edge of the road simply stopped, giving way to a drop so vast and blue with distance that I could not see the bottom. I fixed my eyes on the back of the seat in front and counted my breaths.",
     ["Overview: the extract moves from a gentle, safe road to frightening danger, and the writer's fear grows with it.",
      "the road behaved itself: personifies the road as a well-behaved child, hinting that it is about to misbehave.",
      "winding gently: soft, slow words that create a calm, peaceful start, in contrast to what follows.",
      "Then it began to climb: a short sentence marks the turning point, and the tension rises with the road.",
      "tightened into hairpins: the bends close in like something squeezing; hairpins suggests impossibly sharp turns.",
      "crumbled into gravel: the road is falling apart, so the writer's sense of safety crumbles too.",
      "simply stopped: plain, abrupt words for a terrifying fact; the calm phrasing makes the drop more shocking.",
      "so vast and blue with distance that I could not see the bottom: the drop is so deep it turns blue, suggesting a huge, endless fall.",
      "fixed my eyes… counted my breaths: the writer copes by controlling small things, showing fear close to panic.",
      "Conclusion: the growing list of dangers, against the writer's frozen stillness, makes the reader share the fear, preparing for the change at the end."]),
)

EFFECTS_FULL = [BOATYARD_Q, STUCK_Q, FLOOD_Q]
TASK_FULL = [KITE_Q, AUDITION_Q, LAST_BUS_Q]
