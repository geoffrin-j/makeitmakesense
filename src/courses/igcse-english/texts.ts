import type { HighlightSegment } from "./schema";

/**
 * Full texts for IGCSE English workshops (docs/english.md, "notes, then a workshop"). Each Unit 1 chapter shares one
 * Text A, an informative article like the 2027 specimen's, and each lesson's workshop practises a different skill on it.
 * All texts are original. Paragraphs are numbered so questions can refer to them.
 *
 * A text is a list of sentences; `annotate` turns it into highlight segments for one task, marking which sentences
 * give which idea, so several lessons can run different highlight tasks on the same text.
 */
export type Sentence = { t: string; para?: boolean };

/** The plain text, with "(1)", "(2)"… at the start of each paragraph. */
export function textOf(sentences: Sentence[]): string {
  let n = 0;
  return sentences.map((s, i) => (s.para || i === 0 ? `${i ? "\n\n" : ""}(${++n}) ` : " ") + s.t).join("");
}

/** Highlight segments for one task: `marks` gives the idea, kind and note for chosen sentences; the rest are "other". */
export function annotate(
  sentences: Sentence[],
  marks: Record<number, { idea?: number; kind: HighlightSegment["kind"]; note: string }>,
  otherNote: string,
): HighlightSegment[] {
  let n = 0;
  return sentences.map((s, i) => {
    const prefix = s.para || i === 0 ? `(${++n}) ` : "";
    const m = marks[i];
    return { text: prefix + s.t, para: s.para || i === 0, ...(m ?? { kind: "other" as const, note: otherNote }) };
  });
}

/* ---------- 1.1 Explicit meaning: "The ice road" ---------- */
export const ICE_ROAD: Sentence[] = [
  /* 0 */ { para: true, t: "For most of the year, the mining settlements of the far north can be reached only by air." },
  /* 1 */ { t: "Then, in the coldest weeks of winter, something remarkable happens: the lakes freeze so deeply that a road can be built across them." },
  /* 2 */ { t: "For about eight weeks, lorries rumble over four hundred kilometres of ice, carrying everything the settlements will need for the rest of the year." },
  /* 3 */ { para: true, t: "Building the road is painstaking work." },
  /* 4 */ { t: "Crews begin as soon as the ice can bear the weight of a light vehicle, clearing snow so that the cold can reach the ice and thicken it more quickly." },
  /* 5 */ { t: "They measure its depth every few hundred metres with radar, and the road does not open to heavy lorries until the ice is more than a metre thick." },
  /* 6 */ { para: true, t: "Driving on it demands discipline." },
  /* 7 */ { t: "Lorries must keep to a strict speed limit, often no faster than twenty-five kilometres an hour, because a heavy vehicle moving quickly pushes a wave through the water beneath the ice, which can crack it from below." },
  /* 8 */ { t: "Drivers also keep a long distance from the lorry in front, so that the weight is spread out." },
  /* 9 */ { para: true, t: "For the drivers, the work is lonely and exhausting." },
  /* 10 */ { t: "Shifts can last fourteen hours, the landscape is a white blank in every direction, and temperatures can fall below minus forty degrees." },
  /* 11 */ { t: "Many say, however, that they return year after year for the silence and the strange beauty of driving across a frozen lake under the northern lights." },
  /* 12 */ { para: true, t: "The road is becoming harder to build." },
  /* 13 */ { t: "Warmer winters mean the ice forms later and melts earlier, and in some recent years the season has lasted barely six weeks." },
  /* 14 */ { t: "If the road closes before all the deliveries are made, the missing supplies must be flown in at many times the cost." },
  /* 15 */ { para: true, t: "Engineers are now studying whether a permanent road could be built on land, around the lakes." },
  /* 16 */ { t: "It would be expensive and would cross fragile ground, but for the settlements that depend on the ice, the alternative may soon be no road at all." },
];

/* ---------- 1.2 Implicit meaning and attitudes: "Keepers of the light" ---------- */
export const KEEPERS: Sentence[] = [
  /* 0 */ { para: true, t: "The last keeper left Rock Point lighthouse on a grey morning in 1994." },
  /* 1 */ { t: "He locked the door, handed the key to an engineer and did not look back, according to the engineer; he simply walked down to the boat with his kitbag on his shoulder." },
  /* 2 */ { t: "From that day the light was switched on and off by a computer two hundred kilometres away." },
  /* 3 */ { para: true, t: "It is tempting to imagine the keepers' lives as romantic." },
  /* 4 */ { t: "The reality was harsher." },
  /* 5 */ { t: "Three men shared a tower for weeks at a time, climbing the same hundred and twelve steps dozens of times a day to wind the clockwork that turned the lens, polish the brass and trim the wicks." },
  /* 6 */ { t: "In storms, waves broke over the gallery, and supply boats could be delayed for a month." },
  /* 7 */ { t: "Keepers' logbooks record the weather in careful detail, and occasionally, in the margins, a single line: \"No boat again.\"" },
  /* 8 */ { para: true, t: "Yet the keepers were not mere caretakers." },
  /* 9 */ { t: "They were the first to see a ship in trouble, and their logbooks list dozens of rescues, often carried out by rowing out into seas that larger boats would not attempt." },
  /* 10 */ { t: "One keeper, in his sixties, spent a whole night in an open boat holding an injured fisherman's head above the water." },
  /* 11 */ { t: "He never mentioned it to his family; they learned of it from the newspaper." },
  /* 12 */ { para: true, t: "Automation was sensible." },
  /* 13 */ { t: "Machines do not fall ill, ask for wages or need boats to bring them food." },
  /* 14 */ { t: "But something was lost when the keepers left: the human eyes on the sea, the knowledge passed from one generation to the next, and a kind of quiet dedication that is hard to find today." },
  /* 15 */ { para: true, t: "Rock Point's light still flashes every ten seconds, exactly as it always did." },
  /* 16 */ { t: "Nobody is there to see it." },
];

/* ---------- 1.3 Comprehension in the exam: "The seed vaults" ---------- */
export const SEED_VAULTS: Sentence[] = [
  /* 0 */ { para: true, t: "Deep inside a mountain on a frozen Arctic island, more than a million packets of seeds are stored in silent, refrigerated halls." },
  /* 1 */ { t: "The vault, sometimes called the world's agricultural safe, holds back-up copies of seeds from almost every country on Earth." },
  /* 2 */ { para: true, t: "Seeds have been stored for as long as people have farmed." },
  /* 3 */ { t: "Early farmers kept the best seeds from each harvest to plant the following year, and over thousands of years this careful selection produced the enormous variety of crops we have today: thousands of kinds of rice, wheat and beans, each suited to a different soil or climate." },
  /* 4 */ { para: true, t: "Much of that variety is now at risk." },
  /* 5 */ { t: "Modern farms tend to grow a small number of high-yielding varieties, and older types, no longer planted, can disappear within a generation." },
  /* 6 */ { t: "Wars, floods and fires have also destroyed seed collections, some of them irreplaceable." },
  /* 7 */ { para: true, t: "This is why scientists value seed banks so highly." },
  /* 8 */ { t: "Stored dry and at around minus eighteen degrees, many seeds can survive for decades, and some for centuries." },
  /* 9 */ { t: "If a crop is struck by a new disease, or a region's climate changes, breeders can search the collections for a variety with the qualities they need." },
  /* 10 */ { para: true, t: "The vault has already proved its worth." },
  /* 11 */ { t: "In 2015, a research centre whose own seed bank had been cut off by war became the first to withdraw seeds, using them to rebuild its collection elsewhere." },
  /* 12 */ { t: "It later returned new copies to the mountain." },
  /* 13 */ { para: true, t: "Some critics argue that locking seeds away is no substitute for keeping old varieties alive in farmers' fields, where they continue to adapt." },
  /* 14 */ { t: "Most scientists agree that both are needed, but few would want to be without the quiet halls in the mountain, waiting for the day they are needed." },
];

/*
 * Unit 3 (Question 3, writers' effects) uses Text C, a narrative or descriptive piece like the 2027 specimen's. Each
 * chapter shares one; questions quote short extracts from it.
 */

/* ---------- 3.1 How writers create effects: "The night ferry" ---------- */
export const NIGHT_FERRY: Sentence[] = [
  /* 0 */ { para: true, t: "The ferry left the harbour an hour late, and by the time the lights of the town had shrunk to a smudge behind us, the wind had found us." },
  /* 1 */ { t: "It came in hard from the open sea, slapping the waves against the hull and hurling spray across the deck like handfuls of gravel." },
  /* 2 */ { t: "Most of the passengers had already retreated inside." },
  /* 3 */ { para: true, t: "I stayed by the rail with my grandmother, who had made this crossing every winter for fifty years and refused, on principle, to be frightened by it." },
  /* 4 */ { t: "She stood with her feet planted wide, her scarf whipping around her face, watching the black water as calmly as if it were a field of wheat." },
  /* 5 */ { t: "\"It's only grumbling,\" she said." },
  /* 6 */ { t: "\"Wait till it starts to shout.\"" },
  /* 7 */ { para: true, t: "It started to shout soon enough." },
  /* 8 */ { t: "The ferry lurched, climbed a wall of water, hung for a sickening moment at the top and then plunged." },
  /* 9 */ { t: "Somewhere below us, crockery shattered." },
  /* 10 */ { t: "A child began to wail, a thin, rising sound that the wind snatched away almost at once." },
  /* 11 */ { t: "The deck tilted so steeply that I grabbed the rail with both hands, and the cold metal bit into my palms." },
  /* 12 */ { para: true, t: "Inside, the lounge had become a hospital ward." },
  /* 13 */ { t: "Passengers sprawled across the seats, grey-faced and silent, clutching paper bags." },
  /* 14 */ { t: "A man in a business suit was praying under his breath; a teenage boy who had been laughing at the waves an hour earlier now sat hunched in a corner, his phone dark in his hand." },
  /* 15 */ { t: "The engines groaned beneath the floor like some enormous animal in pain." },
  /* 16 */ { para: true, t: "My grandmother sat down, unwrapped a cheese sandwich and offered me half." },
  /* 17 */ { t: "I stared at her." },
  /* 18 */ { t: "The ship was being tossed about like a toy in a bath, and she was eating lunch." },
  /* 19 */ { t: "\"Storms are like bad tempers,\" she said, chewing thoughtfully." },
  /* 20 */ { t: "\"They always feel as if they'll last for ever. They never do.\"" },
  /* 21 */ { para: true, t: "She was right, of course." },
  /* 22 */ { t: "Some time after midnight the wind began to tire." },
  /* 23 */ { t: "The waves softened into long, slow swells, and the ferry, battered but unbroken, crept towards the far harbour, where a single row of lights waited on the shore like a welcome." },
  /* 24 */ { t: "I have made that crossing many times since, and whenever the wind gets up, I find myself thinking of cheese sandwiches." },
];

/* ---------- 3.2 Writing about effects: "The Regal" ---------- */
export const REGAL: Sentence[] = [
  /* 0 */ { para: true, t: "The Regal cinema had been closed for eleven years when my grandfather finally took me inside." },
  /* 1 */ { t: "He unlocked a side door with a key the size of a spoon, and we stepped out of the bright afternoon into a darkness that smelt of dust, damp carpet and something sweet and stale, like the ghost of old popcorn." },
  /* 2 */ { para: true, t: "He found a switch." },
  /* 3 */ { t: "One by one, a few surviving bulbs flickered into life along the walls, and the auditorium unfolded around us." },
  /* 4 */ { t: "Rows of red velvet seats, faded now to the colour of dried roses, sloped down towards a stage." },
  /* 5 */ { t: "Above it hung the curtain, heavy and gold, slumped on its rail like a tired old performer who had forgotten to take a bow." },
  /* 6 */ { t: "Plaster cherubs gazed down from the ceiling, several of them missing noses, one missing its whole head." },
  /* 7 */ { para: true, t: "My grandfather walked slowly down the aisle, trailing his fingers along the backs of the seats as if he were greeting old friends." },
  /* 8 */ { t: "\"Row F,\" he said, stopping." },
  /* 9 */ { t: "\"Seat twelve. That's where I sat with your grandmother, the first time.\"" },
  /* 10 */ { t: "He lowered himself into it carefully, the springs complaining beneath him, and for a long while he said nothing at all." },
  /* 11 */ { para: true, t: "I wandered up to the projection room, a cramped box at the back reached by a ladder." },
  /* 12 */ { t: "The projector was still there, a hulking iron machine furred with dust, its single glass eye staring blindly at the empty screen." },
  /* 13 */ { t: "Reels of film lay coiled in tins on a shelf, their labels curling and brown: a western, a musical, a comedy whose title had faded away entirely." },
  /* 14 */ { para: true, t: "When I came back down, my grandfather was smiling." },
  /* 15 */ { t: "In this room, he told me, the whole town had laughed, gasped and wept together on Saturday nights: eight hundred strangers in the dark, sharing the same story." },
  /* 16 */ { t: "\"You can't get that from a screen in your pocket,\" he said." },
  /* 17 */ { t: "It was not a complaint, exactly; it was more like a fact he wanted me to keep." },
  /* 18 */ { para: true, t: "Next month, the Regal will be knocked down to make room for flats." },
  /* 19 */ { t: "I have kept the key." },
];

/* ---------- 3.3 The language task: "The power cut" ---------- */
export const POWER_CUT: Sentence[] = [
  /* 0 */ { para: true, t: "The heat had been building for nine days." },
  /* 1 */ { t: "By the tenth, the city had stopped pretending to function." },
  /* 2 */ { t: "Shops pulled down their shutters at noon, buses crawled along melting roads, and the river shrank back from its banks, leaving a crust of cracked grey mud that stank in the sun." },
  /* 3 */ { para: true, t: "Then, at a quarter past four, the power failed." },
  /* 4 */ { t: "It happened all at once: the fans in our flat sighed and slowed and stopped, the fridge fell silent, and from every window in the building rose a groan of despair." },
  /* 5 */ { t: "Somewhere, a radio died mid-sentence." },
  /* 6 */ { para: true, t: "My brother Tomas, who was nine and regarded any disaster as a personal gift, was delighted." },
  /* 7 */ { t: "He raced up and down the stairwell announcing the news to neighbours who already knew it, and returned flushed and triumphant with the report that the lift was stuck between floors with Mrs Haddad's shopping inside it." },
  /* 8 */ { para: true, t: "As evening came, people drifted out of the stifling building and onto the street." },
  /* 9 */ { t: "Without televisions, without fans, without anything to do, they did something I had never seen them do before: they talked." },
  /* 10 */ { t: "Old Mr Ferreira, who had not said a word to anyone in the four years we had lived there, carried down a folding chair and began telling stories about the great flood of his childhood, his hands sculpting the water in the air." },
  /* 11 */ { t: "Someone produced a guitar." },
  /* 12 */ { t: "Children chalked a hopscotch grid on the pavement and played by the light of a dozen phones." },
  /* 13 */ { para: true, t: "The power returned just before midnight with a click and a hum." },
  /* 14 */ { t: "Lights blinked on in a hundred windows, and a ragged cheer went up from the street." },
  /* 15 */ { t: "But nobody hurried inside." },
  /* 16 */ { t: "For a long moment we all stood there, blinking in the sudden glare, a little embarrassed, as if we had been caught doing something private." },
  /* 17 */ { t: "Then, one by one, we gathered our chairs and went home." },
  /* 18 */ { para: true, t: "The next morning, in the lift, Mr Ferreira nodded to me." },
  /* 19 */ { t: "It was not much." },
  /* 20 */ { t: "It was a beginning." },
];

/** Paragraph n (1-based) of a text, as plain text, for quoting an extract in a question. */
export function paraOf(sentences: Sentence[], n: number): string {
  const paras: string[][] = [];
  sentences.forEach((s, i) => (s.para || i === 0 ? paras.push([s.t]) : paras[paras.length - 1].push(s.t)));
  return paras[n - 1].join(" ");
}
