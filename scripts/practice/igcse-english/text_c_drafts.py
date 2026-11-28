"""Narrative passages first written as Question 1 practice. The 2027 specimen paper uses an informative article
for Text A, while Text C (Questions 3 and 4) is narrative, so these are kept for Unit 3/4 practice.
Both have since been rewritten as full Question 3s in u3_full.py (*The boatyard*, *The audition*); this file is kept
for reference only. Not built by any script."""


def mo(right, *wrongs):
    return [(right, True, "Yes.")] + [(t, False, f) for t, f in wrongs]

BOATYARD = """Read Text C, from a novel, and answer the questions.
(1) On his first morning at the boatyard, Samir arrived twenty minutes early and waited outside the locked gate, holding his new gloves as if they might be taken away from him. The yard smelt of tar and wet wood. Somewhere inside, a radio was playing, and a dog barked once and then lost interest.
(2) Mr Costa, the owner, opened the gate at seven exactly. He was a short, wide man with a grey beard and forearms like ships' ropes. He looked at Samir's gloves, then at Samir, and said nothing at all. He simply handed him a broom.
(3) For the whole of that first week, Samir swept. He swept sawdust from the workshop floor, shavings from under the benches and leaves from the slipway. He watched the older men shape planks with tools he did not know the names of, and he learnt to stay out of their way. Nobody asked his opinion about anything.
(4) On Friday afternoon, as Samir was putting the broom away, Mr Costa called him over to a half-built fishing boat. He ran a hand along its side and nodded at a small gap between two planks. \"What would you do about that?\" he asked.
(5) Samir's mouth went dry. He had watched the men all week. \"Fill it with a thin strip,\" he said slowly, \"cut from the same wood, so it moves the same way when it's wet.\"
(6) Mr Costa looked at him for a long moment. Then he took a small plane from the bench and put it, handle first, into Samir's hands. \"Monday,\" he said. \"Bring your gloves.\""""

BOAT_PARTS = [
    ("mcq", "Re-read paragraph 1. When did Samir arrive at the boatyard?", mo("Twenty minutes early", ("Exactly at seven", "That's when Mr Costa opened the gate."), ("Late", "He was early."), ("On Friday", "It was his first morning."))),
    ("Re-read paragraph 1. What does *holding his new gloves as if they might be taken away from him* suggest about Samir's feelings? [2]", 2, "He is nervous or anxious about the new job.\nThe gloves matter a lot to him, so he is proud or excited to have the job."),
    ("Re-read paragraph 1. Give two things Samir could smell or hear while waiting. [2]", 2, "He could smell tar and wet wood.\nHe could hear a radio playing, or a dog barking once."),
    ("typed", "Re-read paragraph 2. Type the three-word phrase that compares Mr Costa's forearms to something strong.", [(None, ["like ships' ropes", "like ships ropes"], "text")], "The simile suggests thick, strong arms."),
    ("Re-read paragraph 2. What impression does the writer give of Mr Costa when he first meets Samir? [3]", 3, "He seems strong and tough, with forearms \"like ships' ropes\".\nHe seems unfriendly or a man of few words, as he says \"nothing at all\".\nHe is practical and direct, simply handing Samir a broom without explanation."),
    ("Re-read paragraph 3. Using your own words, explain how Samir spent his first week. [2]", 2, "He spent all his time cleaning the floors and the yard.\nHe observed the experienced workers and kept out of their way."),
    ("grid", "Says or suggests? (paragraphs 3–5)", ["The text says", "The text suggests"],
     [("Samir swept all week", 0), ("Samir was learning by watching", 1), ("Samir was nervous when asked", 1)], "Explicit and implicit meaning.", 3),
    ("tap", "Re-read paragraph 5. Tap the detail that shows Samir was nervous.", "[Samir's mouth went dry]. He had watched the men all week.", "A dry mouth is a physical sign of nerves."),
    ("Re-read paragraph 6. What does Mr Costa's response suggest about what he now thinks of Samir? Support your answer. [5]", 5, "He is impressed by Samir's answer, looking at him \"for a long moment\".\nHe realises Samir has been learning carefully by watching the men all week.\nHanding him the plane shows he now trusts Samir to do real work.\nSaying \"Monday\" shows Samir has passed a test and will be kept on.\n\"Bring your gloves\" suggests he now accepts Samir as a proper worker."),
]


AUDITION = """Read Text C, from a short story, and answer the questions.
(1) The waiting room was painted the colour of weak tea. Twelve chairs stood against the walls, and on eleven of them sat young musicians who all seemed to know each other. They talked in easy, loud voices about conductors and summer schools. Mei sat on the twelfth chair, her violin case across her knees like a barrier.
(2) She had practised the piece every day for four months, in the cramped bedroom she shared with her sister, with a towel pushed under the door so the neighbours wouldn't complain. She knew every note. She had stopped being sure she knew anything else.
(3) \"Is that a student instrument?\" asked the girl beside her, glancing at the case. The question was friendly enough. The smile that came with it was not. Mei said that it was, and the girl said, \"Oh, how brave,\" and turned back to her friends.
(4) When her name was called, Mei's legs carried her into the hall before her mind had agreed to go. Three judges sat behind a long table. One was writing; one was drinking coffee; the third, an elderly woman with silver rings, was looking straight at her.
(5) Mei lifted the violin, and the room went away. There was only the piece, and the bedroom, and the towel under the door, and four months of evenings. She did not hear the last note end. She heard, instead, the silence after it, which was longer than she expected.
(6) The elderly woman put down her pen. \"Where did you learn to play like that?\" she asked. Mei thought of the towel, and the sister asleep in the next bed, and said: \"At home.\""""

AUD_PARTS = [
    ("Re-read paragraph 1. Using your own words, explain what the writer suggests by describing the waiting room as *the colour of weak tea*. [2]", 2, "It was a dull, pale brownish colour.\nIt suggests the room is dreary and uninviting, adding to the uncomfortable mood."),
    ("Re-read paragraph 1. What does the simile *her violin case across her knees like a barrier* suggest about Mei's feelings? [2]", 2, "She feels like an outsider, separate from the other musicians.\nShe is defensive or protecting herself, perhaps because she feels nervous or shy."),
    ("Re-read paragraph 2. Give two details that show Mei had worked hard in difficult conditions. [2]", 2, "She practised every day for four months.\nShe practised in a small shared bedroom, with a towel under the door so the neighbours wouldn't complain."),
    ("Re-read paragraph 2. Explain what the writer means by *She had stopped being sure she knew anything else*. [3]", 3, "Practising had taken over her whole life, so the piece was all she was certain of.\nShe had lost confidence in everything apart from the music.\nIt hints that nerves before the audition have made her doubt herself."),
    ("Re-read paragraph 3. What do the other girl's words and smile suggest about her attitude to Mei? Support your answer. [3]", 3, "She looks down on Mei because of her cheaper, \"student\" instrument.\nThe smile \"was not\" friendly, so her politeness hides scorn.\n\"Oh, how brave\" is sarcastic, suggesting Mei has no real chance."),
    ("tap", "Re-read paragraph 4. Tap the phrase that suggests Mei moved before she felt ready.", "Mei's legs carried her into the hall [before her mind had agreed to go].", "Her body moved before she had decided."),
    ("mcq", "Re-read paragraph 4. Why does the writer describe what each judge is doing?", mo("To show only one judge is giving Mei her full attention", ("To show they are all bored", "One is looking straight at her."), ("To describe the furniture", "The focus is the judges."), ("To show the judges are angry", "Nothing suggests anger."))),
    ("Re-read paragraph 5. How does the writer show that Mei becomes completely absorbed in her playing? Support your answer. [4]", 4, "\"the room went away\" shows she no longer notices her surroundings.\nShe thinks only of the piece and of all her evenings practising at home.\nShe \"did not hear the last note end\", showing how lost in the music she was.\nThe silence after it \"was longer than she expected\", suggesting the judges were stunned."),
    ("Re-read paragraph 6. What does Mei's answer *At home* suggest about her? [2]", 2, "She is quietly proud of where she learned, without the advantages of the others.\nIt hints that hard work in difficult conditions, not expensive training, made her so good."),
]

