"""Foundation English 2.1 Sentence basics: practice bank.
Run: python3 scripts/practice/english-foundation/f2_1.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-foundation"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, ST, TAP, FIX, GRID, build

SP, TY, PC = "subject-predicate", "sentence-types", "phrases-clauses"
E, A, D = "easy", "average", "difficult"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


QS = [
    # MCQ
    m(SP, "subject", E, "\"The new teacher smiled.\" What is the subject?",
      ("The new teacher", "Yes. Who smiled? The new teacher."),
      [("smiled", "That's the verb."), ("new", "New only describes the teacher; the subject is the whole group."), ("teacher smiled", "Smiled is the verb, part of the predicate.")]),
    m(TY, "question", E, "Which sentence is a question?",
      ("Have you seen my keys?", "Yes. It asks something and ends with a question mark."),
      [("I have seen your keys.", "That's a statement."), ("Look for my keys.", "That's a command."), ("What a mess my keys are in!", "That's an exclamation.")]),
    m(PC, "clause", A, "Which is a main clause?",
      ("the dog barked", "Yes. Subject + verb, and it makes sense alone."),
      [("when the dog barked", "When makes it a subordinate clause."), ("the noisy dog next door", "No verb: a noun phrase."), ("barking at the gate", "No subject and no full verb: a phrase.")]),
    m(SP, "inverted", A, "\"Across the field galloped three wild horses.\" What is the subject?",
      ("three wild horses", "Yes. What galloped? Three wild horses, placed after the verb."),
      [("the field", "The field didn't gallop."), ("Across the field", "That's a phrase saying where."), ("galloped", "That's the verb.")]),
    m(TY, "exclamation", D, "Which is an exclamation in the strict grammar sense?",
      ("How brightly the stars shine tonight!", "Yes. It starts with How, has a verb (shine) and shows strong feeling."),
      [("Look at the stars!", "It ends with !, but it starts with a verb and tells you to act: a command."),
       ("The stars are bright tonight!", "That's a statement said with feeling; it doesn't start with What or How."),
       ("Are the stars bright tonight?", "That's a question.")]),
    m(PC, "ing-phrase", D, "\"Running towards the finish line with his arms raised.\" Why isn't this a sentence?",
      ("It has no subject and no full verb, so it's a phrase", "Yes. Who was running? Add a subject and helping verb: \"He was running…\""),
      [("It has no capital letter", "It does. The problem is grammar: no subject or full verb."),
       ("It's too long", "Length isn't the issue."),
       ("It has no adjectives", "Adjectives aren't needed for a sentence.")]),
    # Tap
    TAP(SP, "tap-subject", E, "Tap the main noun in the subject.",
        "The [kittens] in the basket were asleep.",
        "What were asleep? The kittens in the basket; its main noun is kittens."),
    TAP(PC, "tap-subordinator", A, "Tap the word that starts the subordinate clause.",
        "We kept walking [although] our feet were sore.",
        "Although starts \"although our feet were sore\", which can't stand alone."),
    TAP(SP, "tap-real-subject", D, "Tap the main noun of the real subject.",
        "There were several [mistakes] in the first paragraph.",
        "There is a place-holder; what existed? Several mistakes."),
    # Sort
    GRID(TY, "sort-types", E, "What type is each sentence?", ["Statement", "Question", "Command", "Exclamation"],
         [("Stir the soup slowly.", 2), ("Why is the sky blue?", 1), ("What a long day it has been!", 3), ("The library is closed today.", 0)],
         "Stir (verb first) is a command; why … ? is a question; What a … ! is an exclamation; the library sentence informs."),
    GRID(PC, "sort-groups", A, "Phrase, main clause or subordinate clause?", ["Phrase", "Main clause", "Subordinate clause"],
         [("before the sun rose", 2), ("the sun rose", 1), ("before sunrise", 0), ("the pale winter sun", 0)],
         "Before the sun rose has a subject and verb but can't stand alone; before sunrise and the pale winter sun have no verb."),
    GRID(SP, "sort-subjects", D, "Where is the subject in each sentence?", ["Before the verb", "After the verb", "Understood (you)"],
         [("Close the window.", 2), ("Down the hill rolled the ball.", 1), ("My little brother laughed.", 0), ("Here comes the bus.", 1)],
         "Commands hide you; in the inverted sentences, the ball and the bus come after the verb."),
    # Fix
    FIX(TY, "fix-question", E, "Add the missing punctuation: \"what time does the film start\"",
        ["What time does the film start?"], "A question: capital letter and question mark."),
    FIX(TY, "fix-exclamation", E, "Add the missing punctuation: \"what a brilliant goal that was\"",
        ["What a brilliant goal that was!"], "An exclamation (What … was): capital letter and exclamation mark."),
    FIX(SP, "fix-there", A, "Correct the verb: \"There was dozens of people at the gate.\"",
        ["There were dozens of people at the gate."], "The real subject is dozens of people (plural): there were."),
    FIX(PC, "fix-fragment", A, "Make it a complete sentence by adding a subject and helping verb: \"Waiting for the bus in the rain.\"",
        [["We were waiting for the bus in the rain.", "I was waiting for the bus in the rain.", "They were waiting for the bus in the rain.", "She was waiting for the bus in the rain.", "He was waiting for the bus in the rain."]],
        "Add a subject and a helping verb, e.g. \"We were waiting for the bus in the rain.\""),
    FIX(TY, "fix-command", D, "Rewrite as a command: \"You should switch off your phone.\"",
        ["Switch off your phone.", "Switch your phone off."], "A command starts with the verb, and the subject you is understood: Switch off your phone."),
    FIX(SP, "fix-there-is", D, "Correct the two verbs: \"There is lots of reasons why there are a problem.\"",
        ["There are lots of reasons why there is a problem."], "Lots of reasons is plural (there are); a problem is singular (there is).", marks=2),
    # Short
    W(SP, "short-find", "short", 2, E, "Explain how to find the subject of \"The tall man in the grey coat waved.\" [2]",
      "Find the verb first: waved.\nAsk who waved: the tall man in the grey coat, which is the subject."),
    W(TY, "short-rhetorical", "short", 2, A, "Explain what a rhetorical question is, with an example. [2]",
      "A rhetorical question is asked for effect, not to get an answer (it makes the listener think or agree).\nA correct example, e.g. \"Who wants to breathe dirty air?\""),
    W(PC, "short-main-sub", "short", 3, D, "\"Because the road was icy, the bus was cancelled.\" Identify the main clause and the subordinate clause, and explain how you can tell. [3]",
      "Main clause: the bus was cancelled.\nSubordinate clause: because the road was icy.\nThe subordinate clause starts with because and can't stand alone, while the main clause makes sense on its own."),
    # Writing
    W(TY, "write-four", "writing", 4, E, "Write four sentences about your favourite food: one statement, one question, one command and one exclamation. [4]",
      "Writes a correct statement ending with a full stop.\nWrites a correct question ending with a question mark.\nWrites a correct command starting with a verb.\nWrites a correct exclamation (starting with What or How) ending with an exclamation mark."),
    W(PC, "write-noun-phrases", "writing", 4, A, "Write a short description (3–4 sentences) of an old building. Use at least three expanded noun phrases. [4]",
      "Writes 3–4 sentences describing an old building.\nUses at least three expanded noun phrases (adjectives before and/or a phrase after a noun).\nThe detail creates a clear picture for the reader.\nEach sentence has a main clause and is correctly punctuated."),
    W(TY, "write-persuade", "writing", 5, D, "Write a short persuasive paragraph (5–6 sentences) asking students to walk or cycle to school. Use at least one rhetorical question and one command. [5]",
      "Argues clearly for walking or cycling to school.\nUses at least one rhetorical question effectively.\nUses at least one command that speaks directly to the reader.\nGives at least two reasons.\nSentences are complete and correctly punctuated."),
    # Structured
    ST(SP, "st-park", E,
       "Read the passage.\n\"The old park was empty. In the middle of the grass stood a broken swing. Nobody had played there for years.\"",
       [("tap", "Tap the main noun in the subject of the second sentence.", "In the middle of the grass stood a broken [swing].",
         "What stood? A broken swing: the subject comes after the verb.", 1),
        ("mcq", "What type of sentence is \"The old park was empty.\"?",
         [("A statement", True, "Yes. It gives information and ends with a full stop."),
          ("A question", False, "Nothing is asked."), ("A command", False, "It doesn't tell anyone to act."), ("An exclamation", False, "No What or How, and no strong feeling marked.")]),
        ("Rewrite the first sentence as a question, and explain what you changed.", 2,
         "A correct question, e.g. \"Was the old park empty?\"\nExplains the change: the verb (was) moves before the subject and the full stop becomes a question mark.")]),
    ST(PC, "st-storm", A,
       "Read the passage.\n\"When the storm arrived, the fishermen pulled their boats onto the beach. The angry grey waves crashed against the rocks.\"",
       [("grid", "Label each part.", ["Phrase", "Main clause", "Subordinate clause"],
         [("When the storm arrived", 2), ("the fishermen pulled their boats onto the beach", 1), ("onto the beach", 0), ("the angry grey waves", 0)],
         "When the storm arrived can't stand alone; the fishermen… is the main clause; the other two have no verb.", 4),
        ("tap", "Tap the main noun in the subject of the second sentence.", "The angry grey [waves] crashed against the rocks.",
         "What crashed? The angry grey waves.", 1),
        ("Explain the effect of the expanded noun phrase \"the angry grey waves\".", 2,
         "The adjective grey helps the reader picture a dark, stormy sea.\nAngry makes the waves seem alive and violent (personification), so the scene feels threatening.")]),
    ST(TY, "st-speech", D,
       "Read the opening of a speech.\n\"Look around you. What do you see? Plastic on every beach, in every river, in every sea. How much longer can we ignore it? Act now, before it is too late.\"",
       [("grid", "What type is each sentence?", ["Statement", "Question", "Command"],
         [("Look around you.", 2), ("What do you see?", 1), ("How much longer can we ignore it?", 1), ("Act now, before it is too late.", 2)],
         "Look and Act start with verbs: commands. The other two ask.", 4),
        ("mcq", "\"How much longer can we ignore it?\" is a rhetorical question. Why does the speaker use it?",
         [("To make the audience think and feel the problem is urgent", True, "Yes. No answer is expected; it pushes the audience to agree."),
          ("Because the speaker wants a number", False, "No answer is expected."),
          ("To give an instruction", False, "That's what the commands do."),
          ("To state a fact", False, "It's a question used for effect.")]),
        ("Explain why the speaker uses commands at the start and end.", 2,
         "Commands speak directly to the audience and make them feel personally involved.\nEnding with a command (Act now) urges the audience to take action, giving the speech urgency.")]),
]

build("english-foundation", "sentence-basics", QS)
