"""Full Paper 1 Question 1 practice for IGCSE First Language English 0500 (Unit 1), imported by u1_3.py.
Laid out like the 2027 specimen: Text A is an informative non-fiction text; nine written items labelled
(a), (b)(i), (b)(ii), (c), (d), (e)(i), (e)(ii), (f)(i), (f)(ii), worth 1, 2, 2, 2, 2, 3, 3, 2, 3 = 20 marks.
(a) retrieval; (b) own words for a two-word phrase (one mark per word); (c) and (d) give or identify two;
(e) explain, in own words as far as possible (three points); (f)(i) why this word rather than another;
(f)(ii) what the writer suggests in a phrase. Paragraph references quote the paragraph's first and last words.
All passages and questions are original."""
from bank import FULL

QS_, MT = "q1-subquestions", "marks-timing"
E, A, D = "easy", "average", "difficult"

NIGHT_MARKET = """Read Text A, *The night market*, a travel writer's account, and answer the questions.
(1) The night market appears without warning. At six o'clock the car park behind the bus station is grey and empty; by seven it has become a town of lights. Traders arrive in battered vans and unfold their stalls with the speed of people who have done it ten thousand times: poles slot together, awnings snap open, strings of bulbs are hung and switched on.
(2) The first thing that reaches you is the smoke. It drifts from a row of grills where skewers of chicken and corn hiss over the coals, and it carries the smell of chilli and charred sugar halfway across the town. The second is the noise: a cheerful roar of bargaining, sizzling oil and music from three different radios, none of them playing the same song.
(3) I had come for the food, but I stayed for the people. A woman selling sweet pancakes remembered me from the night before and slipped an extra one into my bag, refusing to take any more money. Two boys, no older than ten, ran a stall selling phone covers and argued about prices with the seriousness of bankers. An old man sat quietly behind a table of hand-carved wooden birds; he did not call out to customers, and he did not need to. People stopped anyway.
(4) By midnight the crowds have thinned. The traders count their takings, swap leftover food with each other and joke about the customers who haggled hardest. Then, as quickly as it arrived, the market folds itself away. By one o'clock the car park is empty again, and only the smell of smoke, caught in your clothes, tells you it was ever there."""

NIGHT_PARTS = [
    ("What time has the car park become 'a town of lights', according to paragraph 1? [1]", 1, "By seven o'clock."),
    ("Use your own words to explain what the text means by 'battered vans' (paragraph 1). [2]", 2,
     "battered: damaged and worn out by years of hard use\nvans: vehicles or small trucks used to carry goods"),
    ("Use your own words to explain what the text means by 'charred sugar' (paragraph 2). [2]", 2,
     "charred: burnt or blackened by the heat of the grill\nsugar: something sweet, a sweet coating or ingredient"),
    ("Reread paragraph 2 ('The first thing … same song.'). Give two things that reach visitors as they arrive at the market. [2]", 2,
     "The smoke from the grills, carrying the smell of the food.\nThe noise of bargaining, cooking and several radios."),
    ("Reread paragraph 3 ('I had come … stopped anyway.'). Identify two ways in which the pancake seller is kind to the writer. [2]", 2,
     "She remembers the writer from the night before.\nShe gives the writer an extra pancake free, refusing more money."),
    ("Reread paragraph 3. Explain why the writer finds the people at the market more memorable than the food. [3]", 3,
     "The pancake seller's generosity and friendliness make the writer feel welcome.\nThe young boys are entertaining, bargaining as seriously as adults.\nThe old man's quiet skill draws people to him without any effort to sell."),
    ("Reread paragraph 4 ('By midnight … ever there.'). Explain, using your own words as far as possible, what happens at the market after midnight. [3]", 3,
     "Fewer people are left as the customers go home.\nThe traders add up their money, share unsold food and laugh about the toughest bargainers.\nThe stalls are packed up quickly, so within an hour the car park is bare again."),
    ("Why does the writer use the word 'roar' rather than the word 'sound' to describe the noise of the market (paragraph 2)? [2]", 2,
     "Roar suggests the noise is very loud and powerful, even overwhelming.\nIt suggests many voices and noises blending into one lively, energetic din, which 'sound' does not show."),
    ("Explain what the writer suggests about the market in the phrase 'the market folds itself away' (paragraph 4). [3]", 3,
     "The packing up happens quickly and neatly, as if without effort.\nThe market seems almost alive or magical, as though it packs itself up.\nIt is only temporary, disappearing as suddenly as it appeared."),
]

BEEKEEPER = """Read Text A, *The beekeeper of the hillside*, a magazine article, and answer the questions.
(1) Grace Mwangi did not choose bees; they chose her. Twelve years ago, a swarm settled in the mango tree outside her kitchen window, and instead of calling someone to remove it, she borrowed a book from the library. Today she keeps sixty hives on the hillside above her village, and her honey is sold in shops two hundred kilometres away.
(2) Beekeeping, she insists, is mostly patience. "People imagine it is exciting," she says, lifting the lid of a hive with slow, deliberate movements. "It is not. You move quietly, you watch, and you wait. The bees will tell you what they need if you are calm enough to notice." Thousands of bees crawl over her bare hands. She does not flinch.
(3) The work has changed the village as well as Grace. She has trained more than forty local farmers, many of them women, to keep their own hives, and the extra income has paid for school fees, new roofs and, in one case, a small truck. Farmers have also noticed that their crops do better: bees pollinate the coffee and beans on the slopes, and harvests have grown.
(4) Not everything has been easy. Two dry seasons in a row left the hives short of flowers, and Grace lost almost a third of her colonies. Pesticides sprayed on a neighbouring estate killed bees in their thousands. She speaks about these losses quietly, without self-pity. "You cannot control the weather," she says. "You can only plant more trees and hope."
(5) She has planted more than three thousand so far."""

BEE_PARTS = [
    ("How many hives does Grace keep today, according to paragraph 1? [1]", 1, "Sixty."),
    ("Use your own words to explain what the text means by 'swarm settled' (paragraph 1). [2]", 2,
     "swarm: a large group of bees flying together\nsettled: came to rest and stayed in one place"),
    ("Use your own words to explain what the text means by 'deliberate movements' (paragraph 2). [2]", 2,
     "deliberate: slow, careful and done on purpose\nmovements: the actions she makes, the way she moves her body"),
    ("Reread paragraph 2 ('Beekeeping … flinch.'). Give two things Grace says a beekeeper must do. [2]", 2,
     "Move quietly around the hives.\nWatch and wait calmly, noticing what the bees need."),
    ("Reread paragraph 3 ('The work … grown.'). Identify two things the extra income from bees has paid for. [2]", 2,
     "School fees for the farmers' children.\nNew roofs, or in one case a small truck."),
    ("Reread paragraph 3. Explain how Grace's work has benefited her village. [3]", 3,
     "She has taught over forty farmers, many of them women, to keep bees themselves.\nThe honey brings in extra money for school fees, roofs and even a truck.\nThe bees pollinate the coffee and beans, so the farmers' harvests are bigger."),
    ("Reread paragraph 4 ('Not everything … and hope.'). Explain, using your own words as far as possible, the difficulties Grace has faced and how she responds to them. [3]", 3,
     "Two years with little rain meant too few flowers, and nearly a third of her colonies died.\nChemicals sprayed on nearby farmland killed huge numbers of her bees.\nShe stays calm and does not feel sorry for herself, planting trees to help the bees in future."),
    ("Why does the writer say the bees 'chose' Grace rather than that she 'found' them (paragraph 1)? [2]", 2,
     "It suggests Grace did not plan to keep bees: it happened to her, as if by fate.\nIt makes the bees seem active, as though they picked her specially, which hints she was meant to do this work."),
    ("Explain what the writer suggests about Grace in the final paragraph: 'She has planted more than three thousand so far.' [3]", 3,
     "She acts on her words: she does not just hope, she plants trees.\nThe huge number shows how determined and hard-working she is.\n\"so far\" suggests she will keep going, and the short, separate sentence makes the reader admire her."),
]

FLOOD = """Read Text A, *The night the river came*, a memoir of a town flood, and answer the questions.
(1) The river had always been part of our town's furniture: brown, slow and polite, it stayed inside its banks and minded its own business. So when the warnings came that October, most people did what we had always done. We moved the rugs upstairs, lifted the sofa onto bricks and told each other it would never reach the high street.
(2) It reached the high street at four in the morning. I woke to a sound I had never heard before, a low, steady rushing, as if the whole street were breathing out. From my bedroom window I watched brown water pour round the corner by the bakery, carrying a plastic chair, a shoe and, absurdly, a single orange that bobbed along like a small sun.
(3) By the next afternoon the water had gone, and the town came out to look at what it had left. Mud lay thick on every floor. The smell, sour and rotten, got into everything. Mrs Bello from the corner shop stood in her doorway holding a ruined box of birthday cards, and for the first time in my life I saw an adult cry in public.
(4) What I remember most, though, is what happened next. People who had never spoken to each other turned up with shovels and buckets. The bakery, its own ovens ruined, handed out bread from a neighbouring town. Teenagers who were usually accused of doing nothing carried furniture for strangers until it was dark. Within a week, Mrs Bello's shop had reopened, its shelves half-empty but its door wide open.
(5) The river is polite again now. But nobody in our town quite trusts it, and nobody quite forgets what we did when it wasn't."""

FLOOD_PARTS = [
    ("At what time did the water reach the high street, according to paragraph 2? [1]", 1, "At four o'clock in the morning."),
    ("Use your own words to explain what the text means by 'minded its own business' (paragraph 1). [2]", 2,
     "minded: kept to, paid attention only to\nits own business: its own affairs, so it did not interfere with or trouble the town"),
    ("Use your own words to explain what the text means by 'sour and rotten' (paragraph 3). [2]", 2,
     "sour: sharp and unpleasant, like something gone off\nrotten: decaying or decomposing, like food that has gone bad"),
    ("Reread paragraph 1 ('The river … high street.'). Give two things people did to prepare for the flood. [2]", 2,
     "They carried their rugs upstairs.\nThey raised the sofa off the floor on bricks."),
    ("Reread paragraph 3 ('By the next … in public.'). Identify two signs of the damage the flood left behind. [2]", 2,
     "Thick mud covered every floor.\nA sour, rotten smell got into everything, and shop stock such as birthday cards was ruined."),
    ("Reread paragraph 4 ('What I remember … wide open.'). Explain how the people of the town helped each other after the flood. [3]", 3,
     "Strangers came to clear up with shovels and buckets.\nThe bakery gave out bread brought from another town, even though its own ovens were ruined.\nTeenagers carried furniture for people they did not know until it got dark."),
    ("Reread paragraphs 1 and 2. Explain, using your own words as far as possible, why the flood took the town by surprise. [3]", 3,
     "The river had always been calm and slow and had never left its banks.\nPeople were so sure it would not reach the town centre that they only made small preparations.\nThe water arrived in the early hours, while people were asleep."),
    ("Why does the writer use the word 'polite' rather than the word 'calm' to describe the river (paragraph 1)? [2]", 2,
     "Polite makes the river seem like a well-behaved person who respects others, not just still water.\nIt suggests the river could choose how to behave, so the flood feels like a betrayal, which 'calm' would not show."),
    ("Explain what the writer suggests in the phrase 'a single orange that bobbed along like a small sun' (paragraph 2). [3]", 3,
     "The bright orange stands out against the brown flood water.\nIt is a strange, almost funny detail in the middle of a disaster, as \"absurdly\" shows.\nThe light, bobbing movement and the image of a sun add a small touch of cheerfulness or hope."),
]

TRAM = """Read Text A, *The last tram*, a newspaper column, and answer the questions.
(1) Next month, after ninety-one years, the number 7 tram will make its final journey. The city council describes the decision as "modernisation". The trams are slow, it says, expensive to repair and in the way of traffic. A fleet of electric buses will replace them, quieter, cheaper and, we are assured, just as charming.
(2) I have ridden the number 7 for most of my life, so I am not a neutral witness. I know the trams are slow; that is partly the point. On a number 7 you can read a whole chapter between the station and the university. The seats are wooden and polished by generations of passengers. When it rains, the windows steam up, and children draw faces on them, as I did, as my mother did.
(3) Nor is the council entirely wrong. The trams break down more often than anyone admits. Last winter I spent forty minutes on a stranded number 7 outside the fish market, and I did not feel especially charmed. The buses will run more often and will reach the new housing estates the tram lines never served. For thousands of people, that will matter more than polished seats.
(4) Still, something will be lost, and it is worth naming. A city is not only a machine for moving people from one place to another. It is also a collection of shared habits and small rituals that remind us we belong to the same place. The tram bell at the corner of Market Street is one of them. On the last day, I suspect, the crowds will be large, the speeches will be short and many of us will be standing at that corner, listening for it.
(5) Then we will catch the bus."""

TRAM_PARTS = [
    ("How long has the number 7 tram been running, according to paragraph 1? [1]", 1, "Ninety-one years."),
    ("Use your own words to explain what the text means by 'neutral witness' (paragraph 2). [2]", 2,
     "neutral: not taking sides, unbiased\nwitness: someone who has seen or experienced what they describe"),
    ("Use your own words to explain what the text means by 'shared habits' (paragraph 4). [2]", 2,
     "shared: common to many people, done together\nhabits: routines, things people do regularly"),
    ("Reread paragraph 1 ('Next month … charming.'). Give two reasons the council gives for replacing the trams. [2]", 2,
     "The trams are slow and get in the way of other traffic.\nThey cost a lot to repair."),
    ("Reread paragraph 3 ('Nor is … seats.'). Identify two advantages of the buses that the writer accepts. [2]", 2,
     "The buses will run more often than the trams.\nThey will reach new housing estates that the trams never served."),
    ("Reread paragraph 2 ('I have ridden … my mother did.'). Explain why the writer values the slow tram journeys. [3]", 3,
     "The slow ride gives passengers time to read a whole chapter.\nThe wooden seats polished by generations give a sense of history.\nDrawing on the steamed-up windows is a family tradition passed down from mother to child."),
    ("Reread paragraph 4 ('Still, something … listening for it.'). Explain, using your own words as far as possible, what the writer thinks the city will lose when the tram stops. [3]", 3,
     "A routine that many people share and take part in together.\nThe feeling that everyone belongs to the same community.\nA familiar sound, the bell at the corner, that marks the place as their own."),
    ("Why does the writer put 'modernisation' in inverted commas rather than writing it without them (paragraph 1)? [2]", 2,
     "The inverted commas show it is the council's word, quoted, not the writer's own.\nThey suggest doubt or sarcasm: the writer is not convinced the change is really an improvement."),
    ("Explain what the writer suggests in the final sentence: 'Then we will catch the bus.' [3]", 3,
     "The writer accepts, with some resignation, that life will go on after the tram.\nThe short, flat sentence is an anticlimax after the emotional paragraph before it.\nIt hints that practical needs win over feelings, with a touch of dry humour."),
]

CHOCOLATE = """Read Text A, *Chocolate's long journey*, an article, and answer the questions.
(1) Today chocolate is sold in almost every corner shop in the world, wrapped in foil and eaten without a second thought. For most of its history, however, it was not a sweet at all. It was a bitter drink, and it was treated with something close to reverence.
(2) Chocolate comes from the seeds of the cacao tree, which grows in hot, wet forests near the equator. The seeds, often called beans, grow inside large pods that sprout directly from the tree's trunk. Fresh from the pod, they taste nothing like chocolate: they must first be fermented, dried and roasted before their familiar flavour appears.
(3) For many years, historians believed that people in Central America were the first to use cacao. The evidence seemed persuasive. Ancient pots from the region contained traces of the drink, carvings showed rulers being served it, and Spanish visitors in the sixteenth century reported that cacao beans were valuable enough to be used as money.
(4) Then, in 2018, a team of researchers examined pottery from a site in the Amazon forest of Ecuador, in South America. Chemical traces inside the pots showed that cacao had been used there more than five thousand years ago, about fifteen hundred years earlier than the oldest evidence from Central America. The finding suggested that the plant had first been used in South America and had travelled north later, carried along trade routes.
(5) When cacao reached Europe, it changed again. European drinkers found the bitter drink hard to enjoy, so they added sugar, and later milk. For two centuries it remained an expensive treat for the wealthy. Only in the nineteenth century did new machines make it possible to press cacao into solid bars cheaply enough for ordinary people to buy.
(6) Today, the drink once reserved for rulers is everywhere. Yet most of the world's cacao is grown on small family farms, where the price paid for the beans is often low. The long story of chocolate, it seems, is not yet finished."""
# REVIEW: paragraph 4 follows the 2018 study of pottery from Santa Ana–La Florida, Ecuador (cacao use about
# 5,300 years ago, about 1,500 years before the earliest Central American evidence).

CHOC_PARTS = [
    ("What was chocolate for most of its history, according to paragraph 1? [1]", 1, "A bitter drink (not a sweet)."),
    ("Use your own words to explain what the text means by 'close to reverence' (paragraph 1). [2]", 2,
     "close to: almost, very nearly\nreverence: deep respect or awe, as if it were sacred"),
    ("Use your own words to explain what the text means by 'sprout directly' (paragraph 2). [2]", 2,
     "sprout: grow out, start to grow\ndirectly: straight from the trunk, without branches or stalks in between"),
    ("Reread paragraph 2 ('Chocolate comes … appears.'). Give two things that must be done to cacao beans before they taste like chocolate. [2]", 2,
     "They must be fermented and dried.\nThey must be roasted."),
    ("Reread paragraph 3 ('For many years … money.'). Identify two pieces of evidence that made historians think Central America was where cacao was first used. [2]", 2,
     "Old pots from the region held traces of the drink.\nCarvings showed rulers being served it, and beans were reported to be used as money."),
    ("Reread paragraph 4 ('Then, in 2018 … trade routes.'). Explain why the discovery in 2018 changed historians' ideas. [3]", 3,
     "Traces of cacao were found in pottery from Ecuador, in South America.\nThis evidence was older, over five thousand years, about fifteen hundred years earlier than in Central America.\nSo cacao was probably first used in South America and spread north later through trade."),
    ("Reread paragraph 5 ('When cacao … to buy.'). Explain, using your own words as far as possible, how chocolate changed after it arrived in Europe. [3]", 3,
     "Europeans disliked the bitterness, so they sweetened it with sugar and later added milk.\nFor a long time it stayed costly, a luxury only rich people could afford.\nIn the 1800s machinery made solid bars cheap enough for everyone to buy."),
    ("Why does the writer use the word 'reserved' rather than the word 'drunk' in 'the drink once reserved for rulers' (paragraph 6)? [2]", 2,
     "Reserved suggests the drink was kept only for rulers, so other people could not have it.\nIt emphasises privilege and high status, which 'drunk' would not show: drunk only says who consumed it."),
    ("Explain what the writer suggests in the final sentence: 'The long story of chocolate, it seems, is not yet finished.' [3]", 3,
     "Chocolate's history is still going on and changing, like the changes described earlier.\nIt hints at an unsolved problem: the low prices paid to small farmers.\n\"it seems\" is cautious, inviting the reader to think about what should happen next."),
]

BAMBOO = """Read Text A, *The grass that builds cities*, an article, and answer the questions.
(1) Walk past a building site in Hong Kong and you may see something surprising: workers climbing scaffolding that rises thirty storeys or more, built not from steel tubes but from poles of bamboo tied together with plastic strips. To visitors it can look alarmingly fragile. For generations, builders there have trusted it.
(2) Bamboo is not a tree but a giant grass, and it grows with astonishing speed. Some species can grow almost a metre in a single day, and a stem can reach its full height within a few months. Once cut, bamboo grows back from the same roots, so a bamboo forest can be harvested again and again without being replanted.
(3) Its strength is just as remarkable. Bamboo stems are hollow, but they are divided at intervals by solid joints, which stop them from buckling. For its weight, bamboo is extremely strong when pulled, and it bends in high winds rather than snapping. Builders also value it because it is light, cheap and quick to put up and take down.
(4) Architects have begun to notice. In parts of Asia, Africa and South America, bamboo is being used for schools, bridges and homes, and some designers praise it as a greener alternative to concrete and steel, whose production releases huge amounts of carbon dioxide.
(5) Bamboo does have weaknesses. Untreated, it can be attacked by insects and fungi, and it rots if it stays wet. No two poles are exactly alike, which makes it harder for engineers to calculate how much weight a structure can safely hold. For these reasons, many building regulations still do not allow it to be used for large permanent buildings.
(6) Its supporters are patient. A material that grows back by itself, they point out, has time on its side."""

BAMBOO_PARTS = [
    ("What are the bamboo poles in the scaffolding tied together with, according to paragraph 1? [1]", 1, "Plastic strips."),
    ("Use your own words to explain what the text means by 'alarmingly fragile' (paragraph 1). [2]", 2,
     "alarmingly: worryingly, in a way that frightens people\nfragile: weak and easily broken"),
    ("Use your own words to explain what the text means by 'astonishing speed' (paragraph 2). [2]", 2,
     "astonishing: amazing, extremely surprising\nspeed: how fast it happens, its rate of growth"),
    ("Reread paragraph 2 ('Bamboo is not … replanted.'). Give two facts that show bamboo grows quickly. [2]", 2,
     "Some kinds grow nearly a metre in one day.\nA stem can reach its full height in a few months."),
    ("Reread paragraph 3 ('Its strength … take down.'). Identify two reasons, apart from its strength, why builders like using bamboo. [2]", 2,
     "It is light and cheap.\nIt is quick to put up and take down."),
    ("Reread paragraphs 2 and 4. Explain why some people think bamboo is good for the environment. [3]", 3,
     "It grows back from its roots after cutting, so it does not need replanting.\nIt grows so fast that the same forest can be harvested again and again.\nIt could replace concrete and steel, whose production releases a great deal of carbon dioxide."),
    ("Reread paragraph 5 ('Bamboo does … buildings.'). Explain, using your own words as far as possible, why bamboo is not yet widely used for large permanent buildings. [3]", 3,
     "Unless it is treated, insects and fungus can damage it, and it decays if it stays damp.\nEvery pole is different, so engineers find it hard to work out how much load is safe.\nThe rules for building often forbid it for big permanent structures."),
    ("Why does the writer use the word 'buckling' rather than the word 'breaking' (paragraph 3)? [2]", 2,
     "Buckling means bending or collapsing inwards under pressure, which is how a hollow tube would fail.\nIt is more precise: it explains how the solid joints help the stems keep their shape, which 'breaking' would not show."),
    ("Explain what the writer suggests in the phrase 'has time on its side' (paragraph 6). [3]", 3,
     "Bamboo keeps growing back, so there will always be more of it.\nIts supporters believe it will be accepted in the end, even if the rules change slowly.\nThere is a play on words: bamboo literally grows over time, so waiting suits it."),
]

FULL_QS = [
    FULL(QS_, "full-night-market", E, NIGHT_MARKET, NIGHT_PARTS),
    FULL(QS_, "full-bamboo", E, BAMBOO, BAMBOO_PARTS),
    FULL(QS_, "full-beekeeper", A, BEEKEEPER, BEE_PARTS),
    FULL(MT, "full-chocolate", A, CHOCOLATE, CHOC_PARTS),
    FULL(MT, "full-flood", D, FLOOD, FLOOD_PARTS),
    FULL(MT, "full-tram", D, TRAM, TRAM_PARTS),
]
