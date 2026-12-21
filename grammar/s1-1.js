/* ============================================================
   Stage 1 · Step 1 · I am, you are, he is.
   Ages 4–6. The child never sees a rule: pictures, a voice, and
   repetition. The grammar is named at the foot, for the teacher.
   Course: Cambridge Primary Path, Second edition, Level F, unit 1.
   ============================================================ */

window.GR_UNIT = {
  stage: 1,
  step: 1,
  stageName: "First words",
  title: "I am, you are, he is",
  sub: "`I am` and one describing word: pictures, a voice and repetition for ages 4 to 6. Nothing on this page needs reading.",
  age: "4–6",
  cefr: "Pre-A1",
  covers: "Level F, units 1, 4 and 5",
  minutes: "5 minutes, then again next lesson",
  courseUnit: 1,
  stageId: "F",
  tier: "kid",

  blocks: [
    {
      type: "kid-listen",
      ask: "Tap a face. It will tell you how it feels.",
      hint: "Tap each one twice. Let the child copy the voice.",
      pics: [
        { emoji: "😀", cap: "happy", sentence: "I am happy." },
        { emoji: "😢", cap: "sad", sentence: "I am sad." },
        { emoji: "😴", cap: "sleepy", sentence: "I am sleepy." },
        { emoji: "😮", cap: "surprised", sentence: "I am surprised." }
      ]
    },

    {
      type: "kid-choose",
      ask: "Listen. Tap the picture that matches.",
      items: [
        { say: "I am happy.", right: { emoji: "😀", cap: "happy" }, wrong: { emoji: "😢", cap: "sad" } },
        { say: "I am sleepy.", right: { emoji: "😴", cap: "sleepy" }, wrong: { emoji: "😮", cap: "surprised" } },
        { say: "I am sad.", right: { emoji: "😢", cap: "sad" }, wrong: { emoji: "😀", cap: "happy" } },
        { say: "I am a girl.", right: { emoji: "👧", cap: "a girl" }, wrong: { emoji: "👦", cap: "a boy" } },
        { say: "I am a boy.", right: { emoji: "👦", cap: "a boy" }, wrong: { emoji: "👧", cap: "a girl" } },
        { say: "I am tall.", right: { emoji: "🧒", cap: "tall", size: "lg" }, wrong: { emoji: "🧒", cap: "short", size: "sm" } }
      ]
    },

    {
      type: "kid-choose",
      ask: "Listen for the word not. Tap the picture it means.",
      items: [
        { say: "I am not tall.", right: { emoji: "🧒", cap: "short", size: "sm" }, wrong: { emoji: "🧒", cap: "tall", size: "lg" } },
        { say: "I am not happy.", right: { emoji: "😢", cap: "sad" }, wrong: { emoji: "😀", cap: "happy" } },
        { say: "I am not sleepy.", right: { emoji: "😀", cap: "awake" }, wrong: { emoji: "😴", cap: "sleepy" } },
        { say: "I am not sad.", right: { emoji: "😀", cap: "happy" }, wrong: { emoji: "😢", cap: "sad" } }
      ]
    },

    {
      type: "kid-say",
      ask: "Now you say it.",
      hint: "The child listens, then says the sentence. Tap the star when it is said.",
      items: [
        { emoji: "😀", say: "I am happy." },
        { emoji: "😢", say: "I am sad." },
        { emoji: "😴", say: "I am sleepy." },
        { emoji: "😮", say: "I am surprised." },
        { emoji: "😀", say: "I am not sad." }
      ]
    },

    {
      type: "kid-me",
      ask: "This is you. Tap your picture and say it.",
      hint: "The child says: I am … and their name. Two words after I am is enough."
    },

    {
      type: "text",
      eyebrow: "For you",
      title: "How to run this page",
      paras: [
        "Sit beside the child. Nothing on this page needs reading: a picture speaks when it is tapped, and the child answers by tapping another picture.",
        "Three short rounds and a speaking turn, then stop. The same page comes back next lesson: repetition on separate days is what makes the pattern stick."
      ],
      list: [
        "Round 1: tap each face and listen. Say the sentence with the voice.",
        "Round 2: the voice says a sentence; the child taps the picture that matches.",
        "Round 3: the voice says a sentence with not; the child taps what it means.",
        "Then the child says five sentences and you tap the star. That is the lesson."
      ]
    },

    {
      type: "teacher",
      title: "The grammar behind this page, and what to watch for",
      sections: [
        {
          h: "The grammar, named",
          paras: [
            "This is the verb be in the present: `am` with I, `are` with you, `is` with he, she and it, followed by an adjective (happy) or a noun with its article (a girl).",
            "Negative: the word not goes after the verb, `I am not happy`, and in speech it contracts: `I'm not`, `isn't`, `aren't`.",
            "The course introduces I am and you are in Level F unit 1, the questions in unit 4 and they are in unit 5. This page covers the statement and the negative only, which is what a four-year-old can hold."
          ]
        },
        {
          h: "Why pictures and a voice, and no rule on the child's screen",
          paras: [
            "A four-year-old cannot hold a rule in mind and apply it while speaking. Grammar at this age arrives as whole sentences the child uses and repeats; the pattern is felt before it is named. That is why the page gives the child a picture, a sentence and a second chance, and gives you the analysis.",
            "The rule is not hidden from the child out of caution. It is hidden because a written rule at this stage takes attention away from the sound of the sentence, which is the thing being learned."
          ],
          list: [
            "The voice is the browser's own, set to British English where the device has it. If the device has no voice, read each line aloud: the words are printed under the picture for you.",
            "Do not translate the sentence into Arabic for the child. Point at the picture and say the English again."
          ]
        },
        {
          h: "What Arabic invites, and how to answer it",
          paras: [
            "Arabic has no present-tense copula: a nominal sentence is a subject and a predicate with nothing between them, [ar]هو مدرس[/ar], literally he teacher. So the natural first sentence a child builds is `I happy` or `I six`, with the be left out.",
            "Do not explain the missing verb. Say the sentence back correctly and let the child hear it: child `I happy`, you `Yes! I am happy.` Recasting like this is the correction that young learners take up most readily.",
            "The same absence of a copula comes back in adult writing as `I am agree` and `He is work here`, so the sentence frame laid down now is worth the five minutes."
          ]
        },
        {
          h: "How to correct without stopping the game",
          list: [
            "Say the right sentence, not the wrong one: `I am happy`, never `Not I happy`.",
            "Keep the face and the sentence together: point at the picture as you say it.",
            "If the child says the sentence with the verb left out twice, go back to round 1 for a minute, then try round 3 again.",
            "Never ask a four-year-old to repeat a correction three times in a row; one clean repetition and move on."
          ]
        },
        {
          h: "Where this goes next",
          paras: [
            "Stage 1, Step 2 takes the next thing a child needs for the same sentences: a pencil, an eraser, and whose it is (my, your, his, her). It is listed on the section page, not written yet."
          ]
        }
      ]
    },

    {
      type: "sources",
      title: "Where this comes from",
      sub: "The course gives the grammar; the teaching method has its own sources. Nothing on this page is taken from a book without saying which.",
      ids: ["CPP2", "CAMERON", "SHIN", "BREWSTER", "LYSTER", "LEARNER", "RYDING", "PEU", "RETRIEVAL", "GBL"]
    }
  ]
};
