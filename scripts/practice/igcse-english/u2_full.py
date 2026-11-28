"""Full Paper 1 Question 2 practice for IGCSE First Language English 0500 (Unit 2), imported by u2_2.py and u2_3.py.
Laid out like the 2027 specimen: Text B (an article with a clear viewpoint, giving both sides); 2(a) a selective
summary of one side, continuous writing, own words, no more than 120 words, 15 marks (10 reading + 5 writing);
2(b) "Assess the writer's attitude towards… Use three details from Text B", 5 marks.
2(a) model answers list the relevant ideas in text order (as the mark scheme does), then the writing criteria.
All passages and questions are original."""
from bank import FULL

E, A, D = "easy", "average", "difficult"
SO, S1, OR = "summary-own-words", "summary-120", "organising-summary"
AA, AB = "assessing-attitude", "answering-2b"

SUMMARY_RULES = ("Use continuous writing (not note form) and use your own words as far as possible. "
                 "Your summary should not be more than 120 words. Up to 10 marks are available for reading and up to 5 marks for writing.")
WRITING = ("Writing: continuous sentences, not notes, in your own words as far as possible.\n"
           "Writing: ideas grouped and organised clearly, not just in the text's order.\n"
           "Writing: concise, no more than 120 words, with no introduction, examples or comment.\n"
           "Writing: clear, accurate expression that someone who hasn't read Text B could follow.\n"
           "Writing: a range of precise, appropriate vocabulary.")


def q2(topic, name, level, text, focus, ideas, attitude_q, attitude):
    assert len(ideas) >= 10, name
    return FULL(topic, name, level, text, [
        (f"According to Text B, {focus}\n{SUMMARY_RULES} [15]", 15, "\n".join(ideas) + "\n" + WRITING),
        (f"Assess the writer's attitude towards {attitude_q}. Use three details from Text B to support your answer. [5]", 5, "\n".join(attitude)),
    ])


ROOFTOPS = """Read Text B, *Farming above the traffic*, an article, and answer Question 2.
(1) Look up in many crowded cities today and you may spot something unexpected: lettuces, tomatoes and beans growing on the flat roofs of offices, car parks and schools. Rooftop farming is still small, but its supporters believe it could change the way cities feed themselves, and, having visited several, I think they may be right.
(2) The most obvious benefit is freshness. Vegetables grown on a roof can be picked in the morning and sold in a shop below by lunchtime, rather than spending days in lorries. Because they travel only a few metres, they also need no long-distance transport, which cuts fuel use and pollution.
(3) The gardens help the buildings too. A layer of soil and plants keeps the rooms beneath cooler in summer and warmer in winter, so owners spend less on air conditioning and heating. Plants also soak up heavy rain that would otherwise rush into overflowing drains. On one office roof I visited, staff told me the building had felt noticeably cooler since the first crops went in.
(4) There are social gains as well. Many rooftop farms are run with local volunteers, who learn how food is grown and meet neighbours they would never otherwise have spoken to. Schools use them as outdoor classrooms. Bees and butterflies, rare in city centres, have begun to return.
(5) Of course, not every roof is suitable. Soil is heavy when wet, so older buildings may need costly strengthening first, and safety rails and water supplies must be installed. Rooftop farms will never grow enough to feed a whole city. Critics also point out that yields are small compared with those of ordinary farms.
(6) Yet these objections miss the point. Nobody is suggesting that rooftops replace the countryside. What they offer is something cities badly need: fresher food, cooler buildings and a reason for neighbours to meet. That is surely worth a few bags of soil."""

ROOF_IDEAS = [
    "1 food is very fresh: picked and sold the same day",
    "2 little or no transport needed, so less fuel use and pollution",
    "3 keeps the rooms below cooler in summer",
    "4 keeps the building warmer in winter",
    "5 owners spend less on air conditioning and heating",
    "6 plants absorb heavy rain, easing pressure on drains",
    "7 volunteers learn how food is grown",
    "8 brings neighbours together / builds community",
    "9 schools can use them as outdoor classrooms",
    "10 wildlife such as bees and butterflies returns",
]
ROOF_ATT = [
    "The writer is enthusiastic about rooftop farming and believes in its potential.",
    "They say supporters \"may be right\" after visiting several farms, showing a view based on experience.",
    "They are realistic, admitting \"Of course, not every roof is suitable\" and that rooftops will never feed a whole city.",
    "They dismiss critics firmly: \"these objections miss the point\".",
    "The light, confident ending \"surely worth a few bags of soil\" shows warm support.",
]

CAR_FREE = """Read Text B, *Taking back the streets*, an opinion article, and answer Question 2.
(1) Ten years ago, the main square of my city was a car park with a fountain nobody could reach. Today it is full of café tables, children on scooters and old men playing chess. The change came when the council banned private cars from the centre, and I have yet to meet anyone who wants them back, apart from a few people who seem to have mistaken shouting for an argument.
(2) The first gain was the air. With fewer engines running, the fumes that once hung over the square have largely gone, and people with asthma say they can finally walk through the centre without coughing. The noise has gone too: you can hear birds, conversations, even the fountain.
(3) Walking became safer, especially for children and older people, who no longer have to dodge vans at every corner. Many more people now cycle, which keeps them fitter. Buses, freed from traffic jams, run on time for once.
(4) Shopkeepers were the loudest objectors. Customers, they warned, would never come if they couldn't park outside. In fact, most found the opposite: people on foot linger, look in windows and come back more often. Several empty shops have reopened as bakeries and bookshops.
(5) None of this was free of problems. Deliveries had to be moved to early mornings, and disabled drivers needed special permits, which took far too long to arrive. Some residents on the edge of the zone complain that traffic has simply moved to their streets, and they deserve to be heard.
(6) But the critics who predicted the death of the city centre were spectacularly wrong. Our square is alive again. Other cities should stop debating and start digging up their car parks."""

CAR_IDEAS = [
    "1 public space returned to people: cafés, play and games instead of parked cars",
    "2 cleaner air because fewer engines run",
    "3 people with breathing problems can walk through without coughing",
    "4 much quieter: people can hear birds and conversation",
    "5 safer walking, especially for children and older people",
    "6 more people cycle, so they are fitter",
    "7 buses are no longer stuck in traffic, so they run on time",
    "8 pedestrians stay longer and return more often to shops",
    "9 empty shops have reopened",
    "10 the centre feels lively and well used again",
]
CAR_ATT = [
    "The writer strongly supports the car-free centre and is delighted with the change.",
    "They mock opponents as people who \"mistaken shouting for an argument\", showing impatience with them.",
    "They are fair about some problems, admitting \"None of this was free of problems\" and that edge residents \"deserve to be heard\".",
    "They are scornful of critics who were \"spectacularly wrong\" about the centre dying.",
    "The urgent final command to \"start digging up their car parks\" shows passionate, confident support.",
]

LAB_MEAT = """Read Text B, *Meat without the animal?*, an article, and answer Question 2.
(1) In a laboratory somewhere, a few cells taken from a cow are multiplying in a steel tank. Fed on a nutrient broth, they will grow into something that looks, cooks and, its makers promise, tastes like beef. Cultivated meat, as it is called, has been hailed as the answer to the environmental cost of farming. I am not yet convinced.
(2) Its supporters make a strong case. Raising livestock uses vast areas of land and huge amounts of water, and cattle release gases that warm the planet. Growing meat from cells, they argue, could need far less land and spare billions of animals from slaughter.
(3) But serious questions remain. The first is cost. Producing even a small amount of cultivated meat has been extraordinarily expensive, and although prices have fallen, it is far from clear that it can ever compete with ordinary meat in a supermarket.
(4) The second is energy. The tanks must be kept warm and sterile around the clock, and if that power comes from burning fossil fuels, some of the environmental benefit could disappear. Several studies suggest the true footprint depends heavily on where the energy comes from.
(5) Then there is the question of what goes into the broth. Early versions relied on ingredients taken from animals, which rather undermined the claim that no animals are harmed, though companies say they are replacing them.
(6) Consumers may simply not want it. Surveys suggest many people are uneasy about eating food grown in a factory, and farmers, understandably, fear for their livelihoods. Some countries have already moved to ban its sale.
(7) None of this means the idea should be abandoned. The science is genuinely fascinating, and it may one day earn a place on our plates. But for now, it is a promise, not a solution."""

LAB_IDEAS = [
    "1 it is still very expensive to produce",
    "2 it may never be cheap enough to compete with ordinary meat",
    "3 the tanks need constant energy to stay warm and sterile",
    "4 if that energy comes from fossil fuels, the environmental benefit shrinks",
    "5 its real environmental impact is uncertain and depends on the energy source",
    "6 early growth liquids used animal ingredients",
    "7 so the claim that no animals are harmed is weakened",
    "8 many consumers are uneasy about food grown in factories",
    "9 farmers fear losing their jobs or income",
    "10 some countries have already banned its sale",
    "11 for now it is unproven: a promise rather than a working answer",
]
LAB_ATT = [
    "The writer is cautious and sceptical about cultivated meat, saying \"I am not yet convinced\".",
    "They are fair to supporters, admitting they \"make a strong case\".",
    "They raise doubts firmly: \"serious questions remain\", and prices are \"extraordinarily expensive\".",
    "They show sympathy for farmers, who \"understandably\" fear for their jobs.",
    "They are still curious and open, calling the science \"genuinely fascinating\", but conclude it is \"a promise, not a solution\".",
]

PHONES = """Read Text B, *Should phones be banned in schools?*, an article by a teacher, and answer Question 2.
(1) When our school banned phones last year, I expected a rebellion. Instead, after a week of grumbling, something remarkable happened: the corridors got louder. Students were talking to each other again.
(2) The case for a ban is not hard to make. Phones are designed to grab attention, and a single notification can break a student's concentration for several minutes. Teachers spent lessons asking students to put them away, time that is now spent teaching.
(3) There were less obvious gains too. Break times became more active: football and card games returned, and the library was busier than I had seen it in years. Without cameras everywhere, students worried less about embarrassing photos being shared, and reports of online bullying during the school day fell. Several told me, a little reluctantly, that they slept better once they stopped checking messages late into the night.
(4) Yet I have doubts, and they are worth stating. Phones are also tools. Some students used them to check homework, look up words or record notes, and families who cannot afford a laptop rely on them. Parents, too, are uneasy about being unable to reach their children, especially on the journey home.
(5) There is also the question of whether we are teaching anything. A ban protects students for six hours a day; it does not show them how to manage a device they will use for the rest of their lives. Self-control, surely, is a skill schools should help them build.
(6) On balance, I would keep our ban, at least for younger students. The atmosphere in our school is happier and calmer. But I would want to see it paired with real lessons in using technology wisely, or we will have simply postponed the problem."""

PHONE_IDEAS = [
    "1 phones are designed to grab attention",
    "2 notifications break concentration",
    "3 teachers no longer waste lesson time telling students to put phones away",
    "4 students talk to each other face to face again",
    "5 break times are more active, with games and sport",
    "6 libraries are used more",
    "7 students worry less about embarrassing photos being shared",
    "8 less online bullying during the school day",
    "9 students sleep better when they stop late-night checking",
    "10 the school atmosphere is happier and calmer",
]
PHONE_ATT = [
    "The writer, a teacher, mostly supports the ban but has mixed feelings.",
    "They are pleasantly surprised by its effects, calling the change \"remarkable\".",
    "They admit real doubts, saying \"I have doubts, and they are worth stating\" and that phones \"are also tools\".",
    "They worry the ban teaches no self-control, as it only \"postponed the problem\".",
    "Their conclusion \"On balance, I would keep our ban\" shows a careful, balanced judgement.",
]

SPACE = """Read Text B, *Tickets to nowhere*, an article, and answer Question 2.
(1) For a few minutes, high above the Earth, a handful of very rich passengers float weightless, gaze at the curve of the planet, and then return to be photographed with champagne. Space tourism, its promoters tell us, is the beginning of humanity's future among the stars. I watched the latest launch with a mixture of wonder and unease.
(2) The wonder is easy to explain. The engineering is breathtaking, and the sight of the Earth from above has moved almost everyone who has seen it. Supporters argue that tourist flights will eventually make spaceflight cheaper for scientists, too.
(3) The unease is harder to shake. Each launch burns enormous quantities of fuel, and rockets release soot high into the atmosphere, where it lingers far longer than pollution at ground level. For a trip lasting minutes, the cost to the climate is hard to justify.
(4) Then there is the price. A single seat costs more than most people earn in a lifetime. The experience is, for now, a playground for billionaires, and the publicity surrounding it can feel tasteless when millions struggle to afford food.
(5) Safety is another concern. Spaceflight remains dangerous, and the rules governing private companies are far looser than those for government agencies. Passengers sign forms accepting the risks, but one serious accident could set back genuine space science for years.
(6) Finally, the money. The fortunes poured into these joyrides could fund research into problems on our own planet, from clean energy to disease. Space will still be there when we have solved a few of those.
(7) I do not doubt the courage of the crews or the brilliance of the engineers. But until spaceflight offers something to more than a privileged few, I will keep my feet, and my admiration, firmly on the ground."""

SPACE_IDEAS = [
    "1 launches burn huge amounts of fuel",
    "2 rockets release soot high in the atmosphere, where it lasts much longer",
    "3 the climate cost is too great for such a short trip",
    "4 tickets are far too expensive for ordinary people",
    "5 it is a luxury only for the very wealthy",
    "6 the publicity seems insensitive while many cannot afford food",
    "7 spaceflight is still dangerous",
    "8 private companies face weaker safety rules than government agencies",
    "9 an accident could damage serious space science for years",
    "10 the money could fund research into problems on Earth, such as clean energy and disease",
]
SPACE_ATT = [
    "The writer is critical of space tourism, though impressed by the technology behind it.",
    "They admit to \"wonder\", calling the engineering \"breathtaking\".",
    "They are scornful of the trips, calling them \"joyrides\" and \"a playground for billionaires\".",
    "They find the publicity \"tasteless\" when millions struggle, showing moral disapproval.",
    "They respect the crews' \"courage\" and the engineers' \"brilliance\", but end by keeping their \"admiration, firmly on the ground\".",
]

CARE_ROBOTS = """Read Text B, *Robots that care?*, an article, and answer Question 2.
(1) In a care home I visited last spring, a small white robot rolled into the lounge, greeted each resident by name and suggested a quiz. Several people laughed; one woman patted its head. Robots like this are being tested in care homes in many countries, and they raise questions that deserve more than either excitement or panic.
(2) Their supporters point to a real crisis. In many countries the number of older people is rising fast, while the number of carers is not. Staff are stretched thin, and robots could take on routine tasks, such as reminding residents to take medicine, carrying trays or lifting people safely.
(3) Yet the concerns are serious. The most obvious is loneliness. A robot can repeat a name, but it cannot understand a life. If machines replace human contact rather than adding to it, residents may become more isolated, not less.
(4) There are questions of privacy too. Many robots record sound and video to do their work, and residents, some of whom have memory problems, may not fully understand what is being collected or who can see it.
(5) Then there is dignity. Being washed or fed by a machine may feel humiliating to some older people, who have every right to be cared for by another human being. Families, understandably, worry that cost-cutting managers will see robots as a cheap substitute for staff.
(6) Robots are also expensive to buy and maintain, and when they break down, as machines do, residents who have come to depend on them could be left without help.
(7) The carers I met were remarkable: patient, funny, endlessly kind. Robots may yet help them. But if we let machines take their place, we will have solved the wrong problem."""

CARE_IDEAS = [
    "1 robots cannot truly understand or connect with people",
    "2 replacing human contact could make residents lonelier",
    "3 robots record sound and video, threatening privacy",
    "4 residents with memory problems may not understand what is recorded",
    "5 it may be unclear who can see the recordings",
    "6 care from a machine may feel humiliating",
    "7 older people have a right to human care",
    "8 managers may use robots as a cheap replacement for staff",
    "9 robots are costly to buy and maintain",
    "10 breakdowns could leave dependent residents without help",
]
CARE_ATT = [
    "The writer is cautious about care robots: open to them as helpers but opposed to them replacing people.",
    "They are balanced, saying the issue deserves \"more than either excitement or panic\".",
    "They take the concerns seriously, calling them \"serious\" and stressing loneliness, privacy and dignity.",
    "They sympathise with families who \"understandably\" fear cost-cutting.",
    "They deeply admire human carers as \"remarkable: patient, funny, endlessly kind\", concluding that replacing them would solve \"the wrong problem\".",
]

SUMMARY_FULL = [
    q2(SO, "full-q2-rooftops", E, ROOFTOPS, "what are the benefits of rooftop farming?", ROOF_IDEAS, "rooftop farming", ROOF_ATT),
    q2(S1, "full-q2-lab-meat", A, LAB_MEAT, "what are the concerns about cultivated meat?", LAB_IDEAS, "cultivated meat", LAB_ATT),
    q2(OR, "full-q2-space", D, SPACE, "what are the criticisms of space tourism?", SPACE_IDEAS, "space tourism", SPACE_ATT),
]
ATTITUDE_FULL = [
    q2(AA, "full-q2-car-free", E, CAR_FREE, "what have been the benefits of banning cars from the city centre?", CAR_IDEAS, "the car-free city centre", CAR_ATT),
    q2(AB, "full-q2-phones", A, PHONES, "what are the benefits of banning phones in school?", PHONE_IDEAS, "the school phone ban", PHONE_ATT),
    q2(AB, "full-q2-care-robots", D, CARE_ROBOTS, "what are the concerns about using robots in care homes?", CARE_IDEAS, "robots in care homes", CARE_ATT),
]
