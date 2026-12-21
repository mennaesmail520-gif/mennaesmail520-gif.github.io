/* ============================================================
   Stage 7 · Step 1 · Tense and aspect.
   Ages 18–25, B1 to B2. The adult step: the forms are known, the
   choice between them is not. Two questions sit behind every verb
   phrase, and the Arabic contrast is where the choice usually fails.
   ============================================================ */

window.GR_UNIT = {
  stage: 7,
  step: 1,
  stageName: "Independent English",
  title: "Tense and aspect: the two choices behind every verb form",
  sub: "At this level the forms are not the problem. The problem is choosing between them under pressure, and that choice is not about time alone. This step separates the two questions English asks of every verb, then shows where Arabic answers them differently.",
  age: "18–25",
  cefr: "B1 to B2",
  covers: "Stage 7, the verb phrase across the band",
  minutes: "40 minutes, plus a writing task",
  courseUnit: 1,
  stageId: "6",

  blocks: [
    {
      type: "text",
      eyebrow: "Why this step comes first",
      title: "You do not need another form",
      paras: [
        "By B1 you have met every tense English has, most of them several times. What still goes wrong in a piece of writing is rarely a form you have never seen: it is a form chosen correctly in isolation and wrongly in the sentence.",
        "The choice is usually taught as a table of twelve tenses, which is a list of forms rather than a way of deciding. Behind the table are two questions. First, where is the situation placed in time: before now, now, or after now. Second, where is the speaker standing to look at it: outside the situation seeing it whole, or inside it seeing it in progress. The first is tense. The second is aspect.",
        "A third question sits on top: what is the speaker doing with the sentence, asserting, predicting, obliging, imagining. That is modality, and it is why `will` is not simply the future.",
        "This step takes the three apart. The last part shows the five sentences that give an Arabic speaker away, because those are the choices your own grammar makes differently."
      ]
    },

    {
      type: "notice",
      eyebrow: "01 · Notice",
      title: "Two sentences, one difference",
      sub: "Read each pair. Decide what changed between A and B before you are told. Three answers are possible, and one of them is right each time.",
      ask: "What changed between A and B?",
      label: "notice",
      options: [
        { key: "when", label: "When it happened" },
        { key: "view", label: "How we look at it" },
        { key: "stance", label: "What the speaker is doing" }
      ],
      pairs: [
        {
          a: "I read the report.",
          b: "I was reading the report.",
          answer: "view",
          tag: "aspect",
          why: "The time is the same: both are past. What changes is the viewpoint. `read` presents the whole act as one finished thing; `was reading` puts you inside it, with no beginning or end in sight. That is the difference between the perfective view and the progressive one."
        },
        {
          a: "I have read the report.",
          b: "I read the report yesterday.",
          answer: "when",
          tag: "reference point",
          why: "Both are past events. In A the event is placed before a reference point that is now, and the result is present: the report is read, so I can talk about it. In B the event is attached to a finished past time, yesterday, and nothing is claimed about now. The word yesterday is what makes `have read` impossible there."
        },
        {
          a: "She lives in Cairo.",
          b: "She is living in Cairo.",
          answer: "view",
          tag: "aspect",
          why: "Not a difference in time: both are true now. A presents the residence as the ordinary state of things; B presents it as temporary, a period she is inside. The progressive does that to any situation: it frames it as bounded and provisional."
        },
        {
          a: "The train leaves at seven.",
          b: "The train will leave at seven.",
          answer: "stance",
          tag: "modality",
          why: "Both point to the future, so this is not tense. A states a timetable: the speaker reports the schedule as fact. B is a prediction or a promise. English has no future tense in the verb itself, so every future sentence carries one of these stances whether the speaker means to or not."
        },
        {
          a: "They built the bridge in 1902.",
          b: "The bridge was built in 1902.",
          answer: "stance",
          tag: "voice",
          why: "The same event, the same date. The active sentence makes the builders the topic; the passive makes the bridge the topic and leaves the builders out, because they are unknown or irrelevant. The choice is about what the sentence is about, not about when."
        },
        {
          a: "I walked to school.",
          b: "I used to walk to school.",
          answer: "view",
          tag: "aspect",
          why: "Both are past. A reports one occasion, or a fact. B reports a habit that no longer holds: repeated occasions viewed as a pattern, and explicitly discontinued. Habit is an aspectual idea, which is why English marks it with its own construction rather than with a tense."
        }
      ]
    },

    {
      type: "sort",
      eyebrow: "02 · Work it out",
      title: "Which view is this?",
      sub: "Tap a sentence, then tap the box it belongs in. Every one is past or present in time; what separates them is the view.",
      label: "sort",
      buckets: [
        { key: "whole", title: "The whole thing", note: "One bounded situation, seen from outside." },
        { key: "inside", title: "From inside", note: "In progress, with no edge in view." },
        { key: "before", title: "Before a point we have reached", note: "Placed earlier than a reference point that the sentence has already set." }
      ],
      items: [
        { t: "She wrote three letters.", bucket: "whole", why: "Three finished letters, counted as a completed set: the perfective view." },
        { t: "She was writing a letter.", bucket: "inside", why: "We are inside the writing; the letter may not be finished. Progressive." },
        { t: "She has written three letters.", bucket: "before", why: "The writing happened before now, and the count is what matters now: perfect." },
        { t: "I have been waiting since six.", bucket: "before", why: "Perfect and progressive together: the waiting began before now and is still open. The perfect supplies the reference point, the progressive supplies the inside view." },
        { t: "They are building a hospital.", bucket: "inside", why: "Inside an activity that is not finished. Present progressive." },
        { t: "He has never eaten sushi.", bucket: "before", why: "His whole life up to now is the reference period, and nothing in it includes sushi: perfect with a negative." },
        { t: "We watched the match.", bucket: "whole", why: "One finished event, seen from outside. Past simple." },
        { t: "I was walking home when it started.", bucket: "inside", why: "The walking is the frame; the starting happens inside it. The progressive sets the scene." },
        { t: "The results have just arrived.", bucket: "before", why: "Before now, and the news is present: just marks how close the reference point is, not a past time." }
      ]
    },

    {
      type: "rule",
      eyebrow: "03 · Name it",
      title: "The grammar's own name for what you just did",
      sub: "Four statements, each with the book it comes from. Where two books disagree, the next block says so rather than hiding it.",
      cards: [
        {
          h: "Tense is deictic: it points",
          paras: [
            "Tense locates a situation in time relative to a reference point, usually the moment of speaking. That is what deictic means: it points, like this and here.",
            "English marks tense on the verb itself in two places only: present and past. Everything else that looks like a tense is a combination of a modal or an auxiliary with one of those two."
          ],
          list: [
            "`She works` present, `she worked` past: the verb changes.",
            "`She will work` is a modal plus a bare verb, not a third tense inflection.",
            "`She has worked` places the event before now: a reference point, not a new time zone."
          ],
          src: "Comrie 1985; Huddleston and Pullum 2002"
        },
        {
          h: "Aspect is the view",
          paras: [
            "Aspect is not about when a situation happens but about how its internal make-up is presented. The perfective view takes the situation as a single whole, from outside; the imperfective view takes it from inside, in progress.",
            "English has two aspectual devices: the progressive (`be` + `-ing`), which gives the inside view, and the perfect (`have` + `-en`), which places the situation before a reference point. The simple form, with neither, gives the outside, whole view."
          ],
          list: [
            "`He repaired the car`: whole, finished.",
            "`He was repairing the car`: inside, unfinished at that moment.",
            "`He has repaired the car`: before now, with a present result."
          ],
          src: "Comrie 1976; Quirk et al. 1985"
        },
        {
          h: "The kind of situation limits the view",
          paras: [
            "Verbs describe different kinds of situation, and the kind decides which views are available. The standard four are states, activities, accomplishments and achievements.",
            "States (know, own, believe) have no natural end and no progress to be inside of, which is why `I am knowing` is not English. Activities (run, wait) have no built-in endpoint and sit happily in the progressive. Accomplishments (write a letter, build a bridge) have an endpoint, so the progressive says the endpoint has not been reached. Achievements (arrive, notice) happen at a point, so the progressive usually marks the run-up to them."
          ],
          list: [
            "`I am knowing the answer` is not available; `I know the answer` is.",
            "`I am loving it` was not available to earlier generations of speakers and is ordinary now: the boundary is a usage fact, not a law.",
            "A verb can change kind with its object: `read` is an activity, `read a book` is an accomplishment."
          ],
          src: "Vendler 1957; Biber et al. 1999"
        },
        {
          h: "The verb phrase is a chain, and the first word carries the grammar",
          paras: [
            "The English verb phrase is built in a fixed order: modal, then perfect, then progressive, then passive, then the lexical verb. Only the first word of the chain carries tense, agreement and negation.",
            "That single fact explains a great deal of what looks irregular: the tense lives in the auxiliary, so the main verb never changes for tense once an auxiliary is present."
          ],
          list: [
            "`She has been writing`: perfect, then progressive.",
            "`The letter has been written`: perfect, then passive.",
            "`She might have been being interviewed`: the chain at full length, and grammatical, if rare.",
            "`She doesn't write`, not `she not writes`: the operator takes the tense and the negation, and the lexical verb goes bare."
          ],
          src: "Quirk et al. 1985; Biber et al. 1999; Carter and McCarthy 2006"
        }
      ]
    },

    {
      type: "disagree",
      eyebrow: "04 · Where the sources disagree",
      title: "The same facts, two analyses",
      sub: "You will meet both in your reading and both in your exams. Learn to name which one is being used rather than deciding that one of them is wrong.",
      items: [
        {
          q: "How many tenses does English have?",
          a: { who: "Traditional grammars and most course books", text: "Twelve: present, past and future, each in simple, progressive, perfect and perfect progressive. The table is a teaching device that has been in classrooms for a century." },
          b: { who: "Huddleston and Pullum 2002", text: "Two: present and past. The perfect is a secondary past tense, the progressive is an aspect, and the future is expressed by modals, not by a tense." },
          so: "Teach the twelve-form table because the exams and the course books use it, but teach the two-question decision underneath it, because the table cannot tell a student which form to choose. Name both in class, and say which one the exam expects."
        },
        {
          q: "Is the perfect an aspect or a tense?",
          a: { who: "Comrie 1976; Quirk et al. 1985", text: "An aspect: it says how the situation is viewed relative to a reference point, not where it sits in absolute time." },
          b: { who: "Huddleston and Pullum 2002", text: "A secondary tense: `has written` is past in relation to a present reference point, so it belongs with tense, and English has two past tenses, preterite and perfect." },
          so: "For the student the practical difference is small and the analytical one is real: whichever label you use, the perfect needs a reference point, and a sentence with a finished past time in it cannot take one. Mark the reference point, not the label."
        },
        {
          q: "Does English have a future tense?",
          a: { who: "Traditional grammars", text: "Yes: `will` plus the verb is the future tense, and `shall` for the first person in formal British usage." },
          b: { who: "Huddleston and Pullum 2002; Comrie 1985", text: "No. There is no future inflection. `Will` is a modal that expresses prediction or willingness, and the future is also expressed by `be going to`, the present progressive, the present simple and other means." },
          so: "This one changes what you teach. If `will` is a future tense, every other way of talking about tomorrow looks like a substitute. If `will` is a modal, then choosing between `will`, `going to` and the present progressive becomes a question about stance and evidence, which is what the student actually needs."
        },
        {
          q: "Can a state verb go in the progressive?",
          a: { who: "Course-book rule", text: "No. State verbs such as know, want, love and believe do not take the progressive." },
          b: { who: "Biber et al. 1999, and any corpus", text: "They do, and increasingly: `I'm loving it`, `I'm wanting to ask`, `she's understanding more`. The progressive with a state marks a temporary or an emotional stance, and in conversation it is common." },
          so: "Do not teach the rule as a law. Teach the reason: the progressive says temporary or in-progress, so with a state it produces a marked meaning. Then a student can judge when the marking is what they want, and a teacher can tell an error from a choice."
        }
      ]
    },

    {
      type: "contrast",
      eyebrow: "05 · Your own grammar",
      title: "Where Arabic answers the two questions differently",
      sub: "Arabic grammaticalises aspect rather than tense, and its present nominal sentence has no copula. Neither fact is a mistake in Arabic. Both produce a predictable mistake in English.",
      paras: [
        "Modern Standard Arabic marks perfective and imperfective forms: the same verb has a form for a completed situation and a form for one that is ongoing or habitual, and the time is often carried by context rather than by the verb. English marks both time and view, and makes the speaker choose both. That is the mismatch behind most of the sentences below.",
        "The dialects add a further layer: Egyptian Arabic marks the progressive with b- before the imperfective, which is closer to English than MSA is, and that is often why a student who speaks only the dialect gets the progressive right and the perfect wrong."
      ],
      rows: [
        ["She is a teacher.", "هي مدرسة.", "No copula in the Arabic present nominal sentence. English needs `is`. This is the Stage 1 sentence coming back in adult writing as `She teacher`."],
        ["I have lived here since 2019.", "أعيش هنا منذ 2019.", "Arabic uses the imperfective for a situation that began in the past and continues; English needs the perfect, because the reference point is now and the situation started before it."],
        ["I saw him yesterday.", "رأيته أمس.", "The Arabic perfective covers both English past simple and present perfect. The English choice is decided by the time expression: `yesterday` closes the past, so the perfect is not available."],
        ["She is studying now.", "هي تدرس الآن.", "The MSA imperfective covers progressive and habitual alike; Egyptian Arabic marks the progressive with بـ. English always marks it, and the marking is obligatory, not stylistic."],
        ["I will call you when I arrive.", "سأتصل بك عندما أصل.", "Arabic can put the future marker on both verbs. English puts the present in the when-clause, because the arrival is not being predicted, only located."]
      ]
    },

    {
      type: "quiz",
      variant: "diagnose",
      eyebrow: "06 · Diagnose",
      title: "Six sentences from real writing",
      sub: "Each sentence comes from Arabic-speaking students at this level. Decide what went wrong before you see the fix. One option per sentence is right.",
      label: "diagnose",
      items: [
        {
          q: "`I live in Cairo since 2019.`",
          choices: [
            "The time is wrong",
            "The viewpoint is wrong: the perfect is needed",
            "The subject does not agree with the verb",
            "Nothing: the sentence is correct"
          ],
          correct: 1,
          why: "`Since 2019` sets a reference point at now and a start before it, which is the perfect's job: `I have lived in Cairo since 2019`. The present simple would describe a permanent fact and cannot carry `since`."
        },
        {
          q: "`I have seen him yesterday.`",
          choices: [
            "The perfect is impossible with a finished past time",
            "The verb should be progressive",
            "The object pronoun is wrong",
            "Nothing: the sentence is correct"
          ],
          correct: 0,
          why: "`Yesterday` closes the past, so the event belongs to a finished past time: `I saw him yesterday`. The perfect needs a reference point that is still open, which yesterday is not."
        },
        {
          q: "`She is knowing the answer.`",
          choices: [
            "The tense is wrong",
            "A state verb is being put in the progressive",
            "The article is missing",
            "Nothing: the sentence is correct"
          ],
          correct: 1,
          why: "`Know` is a state: it has no inside to be in progress. `She knows the answer`. If the meaning really is temporary, English marks it another way, with a different verb or an adverbial, not with the progressive."
        },
        {
          q: "`When I will arrive, I will call you.`",
          choices: [
            "The main clause needs the present",
            "The subordinate clause needs the present, not will",
            "Both verbs need the perfect",
            "Nothing: the sentence is correct"
          ],
          correct: 1,
          why: "The when-clause locates the arrival rather than predicting it, so it takes the present: `When I arrive, I will call you`. The future marker stays in the main clause."
        },
        {
          q: "`I am here since two hours.`",
          choices: [
            "`Since` should be `for`",
            "The verb should be the perfect, and `since` should be `for`",
            "The adverb is in the wrong place",
            "Nothing: the sentence is correct"
          ],
          correct: 1,
          why: "Two things: a period of time takes `for`, and a situation that began in the past and continues to now takes the perfect: `I have been here for two hours`. `Since` would need a starting point, `since two o'clock`."
        },
        {
          q: "`He has finished his homework and then he watched TV.`",
          choices: [
            "The perfect is wrong for a finished sequence",
            "The past simple should be the perfect too",
            "`Then` should be `after`",
            "Nothing: the sentence is correct"
          ],
          correct: 0,
          why: "A sequence of finished events, both closed, takes the past simple: `He finished his homework and then he watched TV`. The perfect would need a present reference point, and `then` puts the second event in the finished past."
        }
      ]
    },

    {
      type: "quiz",
      eyebrow: "07 · Use it",
      title: "Ten items, no explanations until you answer",
      sub: "Read the whole sentence before you choose. The time expression is usually the clue, and the clue is there to be used.",
      label: "practice",
      items: [
        {
          q: "By the time the meeting started, we ___ the report.",
          choices: ["finished", "had finished", "have finished"],
          correct: 1,
          why: "The finishing happened before a past reference point, the meeting starting, so the perfect auxiliary goes past: `had finished`."
        },
        {
          q: "I ___ the news when you called.",
          choices: ["watched", "was watching", "have watched"],
          correct: 1,
          why: "The call happened inside the watching: the progressive sets the frame, the past simple puts the event in it."
        },
        {
          q: "She ___ in Alexandria for six years, then she moved to Cairo.",
          choices: ["has lived", "lived", "was living"],
          correct: 1,
          why: "A closed period followed by a finished event: the past simple. `Has lived` would claim she still lives there, which `then she moved` denies."
        },
        {
          q: "Look at the road: it ___ all morning.",
          choices: ["rains", "has been raining", "was raining"],
          correct: 1,
          why: "It started before now, it is still relevant, and the period is open: perfect plus progressive, `has been raining`. `Was raining` would need a past reference point."
        },
        {
          q: "This time next week I ___ the last chapter.",
          choices: ["write", "will be writing", "have written"],
          correct: 1,
          why: "A future reference point with the activity in progress at it: `will be writing`. The progressive after `will` gives the inside view at that future moment."
        },
        {
          q: "He ___ three novels by the age of thirty.",
          choices: ["wrote", "had written", "has written"],
          correct: 1,
          why: "`By the age of thirty` is a past reference point and the writing precedes it: `had written`. `Has written` would anchor the count to now, which the age phrase contradicts."
        },
        {
          q: "I ___ him since we were at school.",
          choices: ["didn't see", "haven't seen", "don't see"],
          correct: 1,
          why: "`Since` plus a past point and a continuing state of not seeing: the perfect, `haven't seen`. The reference point is now."
        },
        {
          q: "She ___ the letter and put it in the drawer.",
          choices: ["has written", "wrote", "was writing"],
          correct: 1,
          why: "Two finished events in sequence, with nothing claimed about now: the past simple for both, and the second verb is already past."
        },
        {
          q: "At nine last night I ___ for the exam.",
          choices: ["revised", "was revising", "have revised"],
          correct: 1,
          why: "A point in the past, with the activity in progress at it: `was revising`. `Revised` would present the whole evening's work as one finished block."
        },
        {
          q: "He ___ in Cairo since 2019 and he still lives there.",
          choices: ["lives", "has lived", "lived"],
          correct: 1,
          why: "Started before now, still true now, reference point now: `has lived`. `Lives` cannot take `since`, and `lived` would say it is over."
        }
      ]
    },

    {
      type: "text",
      eyebrow: "08 · Keep it",
      title: "What to do with this before the next lesson",
      paras: [
        "Write three sentences about your own week: one thing you did, one thing you were doing when something else happened, and one thing you have done that matters now. Underline the verb phrase in each and say which question it answers: where in time, or where the speaker stands.",
        "Then take the same ten items again in three days, and again next week. The second and third attempts are what make the choice automatic; the first attempt only makes it visible.",
        "Next at this stage: the conditionals, and the mixed ones that real writing needs."
      ]
    },

    {
      type: "teacher",
      title: "For the teacher: what to mark, and what to leave alone",
      sections: [
        {
          h: "What this step is, in one line",
          paras: [
            "A contrastive treatment of the English verb phrase for B1 to B2 adults: tense as deixis, aspect as viewpoint, situation types, and the verb-phrase chain, with the Arabic mismatch made explicit. It is not a review of the twelve tenses."
          ]
        },
        {
          h: "What to mark in their writing",
          list: [
            "Mark the reference point, not the label: ask `what is the point this is measured from?` and let the student answer.",
            "Do not mark `I am loving it` or `I'm wanting` as an error. Ask whether the temporary meaning is what they want.",
            "Do mark a perfect with a finished past time (`have seen him yesterday`) every time: it is the single most visible B1 error in this pair of languages.",
            "Do mark a missing copula (`She teacher`, `I agree` for `I am agree`) even at B2: it survives because it is never noticed, not because it is hard."
          ]
        },
        {
          h: "Where the exam and the analysis part company",
          paras: [
            "If the student is sitting a grammar exam, the twelve-tense table is what the paper will use, and they should be able to produce it. This step gives them the decision underneath it, which is what the table cannot give. Say both out loud in class so neither sounds like the wrong answer.",
            "The block on disagreement above is written to be read by the student, not hidden from them: at B2 the disagreement is part of the subject, and knowing that grammarians differ is what stops a student treating a rule as a law of nature."
          ]
        },
        {
          h: "What comes next",
          paras: [
            "Stage 7, Step 2: the conditionals and the mixed ones. Step 3: passives, nominalisation and the register of written English. Both are listed on the section page."
          ]
        }
      ]
    },

    {
      type: "sources",
      title: "Where every claim comes from",
      sub: "The unit is built on these books. Each entry says what it was used for, so a claim can be checked against the page it came from.",
      ids: ["COMRIE-T", "COMRIE-A", "VENDLER", "CGEL", "SIEG", "QUIRK", "LGSWE", "CGE", "LEECH", "PALMER", "PEU", "YULE", "PARROTT", "TGB", "LEARNER", "RYDING", "HOLES", "ASPECTWEB"]
    }
  ]
};
