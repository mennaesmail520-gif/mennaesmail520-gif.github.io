/* ============================================================
   The spine: what the grammar section covers, in what order.
   One page, seven stages, three steps at each stage.

   Stages 1 to 4 take their grammar from the course the games
   already follow: Cambridge Primary Path, Second edition
   (Cambridge University Press), Levels F to 3, whose published
   Scope and Sequence gives the grammar point of every unit.
   Stages 5 to 7 are the stages built on the CEFR bands, so their
   steps are written to the band, not to a course.

   Every step names the units of that stage it serves, so a step
   can be taught in one sitting beside the course book.
   ============================================================ */

window.GR_LADDER = {

  source: {
    course: "Cambridge Primary Path, Second edition (Cambridge University Press), Levels F, 1, 2 and 3. The grammar point of each unit below is the one that course publishes in its Scope and Sequence, the same source the games use.",
    bands: "Stages 5, 6 and 7 sit on the CEFR bands of the ladder (A2 to B1, B1, B1 to B2). Their steps are written against the band and the reference grammars, because there is no course book behind those stages.",
    rule: "The order below is a proposal. Tell me the order you teach in and I will move the steps before writing the rest."
  },

  /* Fallback labels. If the games' curriculum is on the page, its own
     stage names and ages are used instead, in the same order. */
  stages: [
    { n: 1, id: "F", name: "First words",           age: "4–6",   cefr: "Pre-A1",      tier: "kid" },
    { n: 2, id: "1", name: "First sentences",       age: "6–8",   cefr: "Pre-A1 to A1",tier: "kid" },
    { n: 3, id: "2", name: "Reading and writing",   age: "8–10",  cefr: "A1",          tier: "kid" },
    { n: 4, id: "3", name: "Longer texts",          age: "9–11",  cefr: "A1 to A2",    tier: "teen" },
    { n: 5, id: "4", name: "Reading for meaning",   age: "11–14", cefr: "A2 to B1",    tier: "teen" },
    { n: 6, id: "5", name: "Writing with purpose",  age: "14–18", cefr: "B1",          tier: "teen" },
    { n: 7, id: "6", name: "Independent English",   age: "18–25", cefr: "B1 to B2",    tier: "adult" }
  ],

  steps: [
    /* ---------------- Stage 1 · ages 4–6 ---------------- */
    { id: "s1-1", stage: 1, n: 1, status: "ready", href: "unit-s1-1.html",
      title: "I am, you are, he is",
      line: "The verb be with a describing word: saying who you are and how you feel. Pictures and sound, no rule on the child's screen.",
      covers: "Level F, units 1, 4 and 5",
      grammar: "Verb be, present simple: am / is / are + adjective. Affirmative and negative." },
    { id: "s1-2", stage: 1, n: 2, status: "next",
      title: "a pencil, an eraser",
      line: "One of something: a and an, and whose it is (my, your, his, her).",
      covers: "Level F, unit 2",
      grammar: "Indefinite article a / an; possessive adjectives." },
    { id: "s1-3", stage: 1, n: 3, status: "planned",
      title: "Do it. Don't do it.",
      line: "Telling someone what to do, and telling them not to. The first sentence a child can give as an order.",
      covers: "Level F, unit 3",
      grammar: "Imperative, affirmative and negative." },

    /* ---------------- Stage 2 · ages 6–8 ---------------- */
    { id: "s2-1", stage: 2, n: 1, status: "planned",
      title: "There is a dragonfly",
      line: "Saying that something exists, and where it is.",
      covers: "Level 1, unit 3",
      grammar: "Existential there is / there are; prepositions of place." },
    { id: "s2-2", stage: 2, n: 2, status: "planned",
      title: "He plays, he doesn't play",
      line: "The present simple, the -s that only appears in one place, and the do that carries the negative.",
      covers: "Level 1, units 4, 5, 6 and 8",
      grammar: "Present simple affirmative and negative; third person -s; do-support." },
    { id: "s2-3", stage: 2, n: 3, status: "planned",
      title: "This, that, these, those",
      line: "Pointing at one thing or many, near or far.",
      covers: "Level 1, unit 2",
      grammar: "Demonstrative determiners and pronouns; possessive adjectives." },

    /* ---------------- Stage 3 · ages 8–10 ---------------- */
    { id: "s3-1", stage: 3, n: 1, status: "planned",
      title: "in the morning, on Sunday, at seven",
      line: "Three little words that carry the whole of time in English, and the rule behind which one.",
      covers: "Level 2, unit 1",
      grammar: "Prepositions of time: in, on, at." },
    { id: "s3-2", stage: 3, n: 2, status: "planned",
      title: "always, usually, never",
      line: "How often, and where the word goes: before the verb, after be.",
      covers: "Level 2, unit 2",
      grammar: "Adverbs of frequency and their position." },
    { id: "s3-3", stage: 3, n: 3, status: "planned",
      title: "some honey, any unhealthy food",
      line: "Things you can count and things you cannot, and the words that go with each.",
      covers: "Level 2, unit 3; Level 1, unit 7",
      grammar: "Countable and uncountable nouns; quantifiers a lot of, some, any." },

    /* ---------------- Stage 4 · ages 9–11 ---------------- */
    { id: "s4-1", stage: 4, n: 1, status: "planned",
      title: "It was, they were",
      line: "The past of be, first, before any other past tense: the safest place to start a story.",
      covers: "Level 3, unit 4",
      grammar: "Past simple of be, affirmative and negative." },
    { id: "s4-2", stage: 4, n: 2, status: "planned",
      title: "He went, he didn't go",
      line: "The past simple: the -ed, the irregular list, and the did that takes the tense away from the verb.",
      covers: "Level 3, units 5, 6 and 7",
      grammar: "Past simple regular and irregular; did-support." },
    { id: "s4-3", stage: 4, n: 3, status: "planned",
      title: "smarter than, the best",
      line: "Comparing two things and putting one above all the rest.",
      covers: "Level 3, unit 8; Level 4, unit 4",
      grammar: "Comparative and superlative adjectives." },

    /* ---------------- Stage 5 · ages 11–14 ---------------- */
    { id: "s5-1", stage: 5, n: 1, status: "planned",
      title: "What were you doing when it started?",
      line: "A longer action in the background and a short one that interrupts it.",
      covers: "Level 4, unit 3",
      grammar: "Past progressive; past progressive with past simple; while and when." },
    { id: "s5-2", stage: 5, n: 2, status: "planned",
      title: "If you heat ice, it melts",
      line: "What is always true, and what you are obliged to do.",
      covers: "Level 4, unit 6",
      grammar: "Zero conditional; have to / don't have to; must / mustn't." },
    { id: "s5-3", stage: 5, n: 3, status: "planned",
      title: "Tomorrow: will, going to, or the timetable?",
      line: "English has no future tense, and three ordinary ways of talking about what has not happened yet.",
      covers: "Level 3, unit 8; Level 4, unit 2",
      grammar: "will, be going to, present progressive and present simple for the future." },

    /* ---------------- Stage 6 · ages 14–18 ---------------- */
    { id: "s6-1", stage: 6, n: 1, status: "planned",
      title: "I have finished, I finished",
      line: "The one choice that gives a B1 writer away: a past event with a present result, against a finished past time.",
      covers: "Stage 6, the perfect across the band",
      grammar: "Present perfect and past simple; the perfect as a reference point." },
    { id: "s6-2", stage: 6, n: 2, status: "planned",
      title: "who, which, that, whose",
      line: "Joining two sentences into one, and the pronoun English leaves out that Arabic keeps.",
      covers: "Stage 6, relative clauses",
      grammar: "Defining and non-defining relative clauses; relative pronouns." },
    { id: "s6-3", stage: 6, n: 3, status: "planned",
      title: "He said he had finished",
      line: "Reporting what someone said, and how far the tense moves back.",
      covers: "Stage 6, reported speech",
      grammar: "Reported statements, questions and commands; backshift." },

    /* ---------------- Stage 7 · ages 18–25 ---------------- */
    { id: "s7-1", stage: 7, n: 1, status: "ready", href: "unit-s7-1.html",
      title: "Tense and aspect: the two choices behind every verb form",
      line: "Adults do not need more forms; they need the choice behind the forms. Where the event sits, and where you stand to look at it.",
      covers: "Stage 7, the verb phrase across the band",
      grammar: "Tense (deictic location), aspect (progressive, perfect), situation types, and the verb-phrase chain." },
    { id: "s7-2", stage: 7, n: 2, status: "planned",
      title: "The conditionals, and the mixed ones",
      line: "Four shapes that every course teaches, and the fifth that real writing needs.",
      covers: "Stage 7, conditionals",
      grammar: "First, second, third and zero conditionals; mixed conditionals; unless, provided that." },
    { id: "s7-3", stage: 7, n: 3, status: "planned",
      title: "Passives, nominalisation, and the register of written English",
      line: "Why academic English hides the doer, packs actions into nouns, and how to do it without writing badly.",
      covers: "Stage 7, professional and academic register",
      grammar: "Passive voice; nominalisation; information structure and end weight." }
  ],

  /* ---------------- how a unit is built ---------------- */
  method: [
    { n: "01", title: "Notice", text: "A few sentences, one difference. You look before you are told anything. Noticing is what makes the form stick (Schmidt 1990; Long 1991)." },
    { n: "02", title: "Work it out", text: "You sort or choose and commit to an answer. Being wrong here is the useful part: the correction lands because you had a guess to correct (Ellis 2006)." },
    { n: "03", title: "Name it", text: "The grammar's own name for what you just did, with the book it comes from, and both analyses where the books disagree (Celce-Murcia and Larsen-Freeman 2015)." },
    { n: "04", title: "Use it", text: "The error your first language invites, then items under a little pressure. Producing the form is what turns knowing into doing (Swain 2005; Larsen-Freeman 2003)." },
    { n: "05", title: "Keep it", text: "The same items again next lesson, spaced, and again a week later. Retrieval on separate days is what makes it secure (Goossens et al. 2014, 2016)." }
  ],

  /* ---------------- the books ---------------- */
  sources: [
    { id: "CPP2", cite: "Cambridge Primary Path, Second edition. Cambridge University Press, Levels F, 1, 2 and 3.",
      use: "The grammar point of every unit at Stages 1 to 4, taken from the course's published Scope and Sequence. The course she teaches from; the games already follow it." },
    { id: "QUIRK", cite: "Quirk, R., Greenbaum, S., Leech, G. and Svartvik, J. (1985). A Comprehensive Grammar of the English Language. Longman.",
      use: "The reference grammar for the clause patterns, the verb phrase and the order of auxiliaries." },
    { id: "CGEL", cite: "Huddleston, R. and Pullum, G. K. (2002). The Cambridge Grammar of the English Language. Cambridge University Press.",
      use: "The modern descriptive analysis: two tenses, the perfect as a secondary tense, no future tense, and the argument against a subjunctive mood." },
    { id: "SIEG", cite: "Huddleston, R., Pullum, G. K. and Reynolds, B. (2022). A Student's Introduction to English Grammar, 2nd edition. Cambridge University Press.",
      use: "The same analysis written for students, which is what a university-level learner can actually read.",
      link: "https://www.cambridge.org/highereducation/books/a-students-introduction-to-english-grammar/EB0ABC6005935012E5270C8470B2B740" },
    { id: "LGSWE", cite: "Biber, D., Johansson, S., Leech, G., Conrad, S. and Finegan, E. (1999). Longman Grammar of Spoken and Written English. Longman.",
      use: "What the forms actually do in real conversation and real academic prose, as against what the rules say they do.",
      link: "https://eprints.lancs.ac.uk/id/eprint/1275/" },
    { id: "CGE", cite: "Carter, R. and McCarthy, M. (2006). Cambridge Grammar of English. Cambridge University Press.",
      use: "Spoken grammar: the forms that appear in speech and not in the course book." },
    { id: "PEU", cite: "Swan, M. (2016). Practical English Usage, 4th edition. Oxford University Press.",
      use: "The short answer for each point, and the list of what learners actually get wrong." },
    { id: "TGB", cite: "Celce-Murcia, M. and Larsen-Freeman, D. (2015). The Grammar Book: Form, Meaning and Use for English Language Teachers, 3rd edition. Cengage.",
      use: "The three dimensions of a grammar point, and the reason a unit here is built around meaning before form.",
      link: "https://www.eltbooks.com/p/the-grammar-book-3rd-edition-text/9781111351861/" },
    { id: "COMRIE-A", cite: "Comrie, B. (1976). Aspect: An Introduction to the Study of Verbal Aspect and Related Problems. Cambridge University Press.",
      use: "Aspect as the view of a situation's internal make-up: perfective from outside, imperfective from inside." },
    { id: "COMRIE-T", cite: "Comrie, B. (1985). Tense. Cambridge University Press.",
      use: "Tense as deictic location in time, absolute and relative." },
    { id: "VENDLER", cite: "Vendler, Z. (1957). Verbs and Times. The Philosophical Review 66(2), 143–160.",
      use: "States, activities, accomplishments and achievements: why the progressive sits easily on some verbs and badly on others." },
    { id: "LEECH", cite: "Leech, G. (2004). Meaning and the English Verb, 3rd edition. Pearson.",
      use: "The meaning of each verb form, form by form, without the twelve-tense table." },
    { id: "PALMER", cite: "Palmer, F. R. (2001). Mood and Modality, 2nd edition. Cambridge University Press.",
      use: "Modality, and why will, must and can are not simply tenses." },
    { id: "YULE", cite: "Yule, G. (1998). Explaining English Grammar. Oxford University Press.",
      use: "Explanations written for learners rather than for linguists, used to check that an explanation can be read." },
    { id: "PARROTT", cite: "Parrott, M. (2010). Grammar for English Language Teachers, 2nd edition. Cambridge University Press.",
      use: "The teacher's view of each point, including the mistakes that recur in class." },
    { id: "LEARNER", cite: "Swan, M. and Smith, B. (eds.) (2001). Learner English: A Teacher's Guide to Interference and Other Problems, 2nd edition. Cambridge University Press. Chapter: Arabic speakers.",
      use: "Where Arabic and English pull in different directions, and what that produces in a learner's English.",
      link: "https://www.cambridge.org/core/books/abs/learner-english/arabic-speakers/BAA6351213A5F892E813377349376B46" },
    { id: "RYDING", cite: "Ryding, K. C. (2005). A Reference Grammar of Modern Standard Arabic. Cambridge University Press.",
      use: "The Arabic facts behind the contrast: the nominal sentence with no copula, the perfective and imperfective forms, the future markers." },
    { id: "HOLES", cite: "Holes, C. (2004). Modern Arabic: Structures, Functions and Varieties. Georgetown University Press.",
      use: "The spoken varieties, including the progressive that Egyptian Arabic marks with b-." },
    { id: "GRAMMARING", cite: "Larsen-Freeman, D. (2003). Teaching Language: From Grammar to Grammaring. Heinle.",
      use: "Grammar as something a learner does, not something a learner has." },
    { id: "SCHMIDT", cite: "Schmidt, R. (1990). The role of consciousness in second language learning. Applied Linguistics 11(2), 129–158.",
      use: "Noticing: a form that is never noticed is not learned." },
    { id: "LONG", cite: "Long, M. H. (1991). Focus on form: A design feature in language teaching methodology. In K. de Bot et al. (eds.), Foreign Language Research in Cross-Cultural Perspective. Benjamins, 39–52.",
      use: "Attention to form inside a meaningful task, which is what a unit here is." },
    { id: "ELLIS", cite: "Ellis, R. (2006). Current issues in the teaching of grammar: An SLA perspective. TESOL Quarterly 40(1), 83–107.",
      use: "What the research does and does not support about teaching grammar explicitly." },
    { id: "SWAIN", cite: "Swain, M. (2005). The output hypothesis: Theory and research. In E. Hinkel (ed.), Handbook of Research in Second Language Teaching and Learning. Erlbaum, 471–483.",
      use: "Producing the language, not only understanding it, is what moves the grammar forward." },
    { id: "LYSTER", cite: "Lyster, R. and Ranta, L. (1997). Corrective feedback and learner uptake. Studies in Second Language Acquisition 19(1), 37–66.",
      use: "Recasts: repeating the child's sentence correctly, which is the correction used in the Stage 1 unit." },
    { id: "THORNBURY", cite: "Thornbury, S. (1999). How to Teach Grammar. Longman.",
      use: "The sequence from examples to rule, and when to give the rule at all." },
    { id: "CAMERON", cite: "Cameron, L. (2001). Teaching Languages to Young Learners. Cambridge University Press.",
      use: "Why a four-year-old is given chunks and routines, not rules: grammar for the youngest arrives through use, repetition and meaning." },
    { id: "BREWSTER", cite: "Brewster, J., Ellis, G. and Girard, D. (2002). The Primary English Teacher's Guide. Penguin.",
      use: "Classroom routines and repetition for the primary years." },
    { id: "SHIN", cite: "Shin, J. K. and Crandall, J. (2014). Teaching Young Learners English. National Geographic Learning.",
      use: "Teaching grammar to children through tasks and pictures rather than explanation." },
    { id: "RETRIEVAL", cite: "Goossens, N. A. M. et al. (2014, 2016), on spaced retrieval practice; cited by the games for the same reason.",
      use: "The spacing behind the review round at the end of each unit." },
    { id: "GBL", cite: "Dixon, D. H., Dixon, T. and Jordan, E. (2022). Second language game-based learning. Language Learning and Technology 26(1).",
      use: "The evidence the games already cite for learning through play, used here for the picture rounds." },
    { id: "ASPECTWEB", cite: "Grammatical Features: Aspect (University of Surrey), a free reference page on the same definitions.",
      use: "A free place for a student to read the definitions of perfective and imperfective after the unit.",
      link: "http://www.grammaticalfeatures.net/features/aspect.html" }
  ]
};
