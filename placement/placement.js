/* ============================================================
   Placement test engine — English Pearls.
   Reads and writes the same register as the games (/games/store.js).
   Nothing here is sent anywhere: the record lives in this browser.
   ============================================================ */
(function () {
  'use strict';

  var Items = window.GM_PLACEMENT_ITEMS;
  var Store = window.GMStore;
  var C = window.GM_CURRICULUM;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  /* a, an, or the: a word with one referent in the room takes "the" */
  var THE_WORDS = { sun: 1, moon: 1, sky: 1, sea: 1 };
  function article(word) {
    if (THE_WORDS[String(word).toLowerCase()]) return 'the';
    return /^[aeiou]/i.test(word) ? 'an' : 'a';
  }
  function prettyDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return Number(p[2]) + ' ' + months[Number(p[1]) - 1] + ' ' + p[0];
  }
  function minutesText(n) {
    return n === 1 ? '1 minute' : n + ' minutes';
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* pictures: drawn art first, then Twemoji, never a device emoji font */
  function picHTML(a) {
    if (!a) return '';
    if (a.indexOf('art:') === 0) {
      var k = a.slice(4);
      return (window.GM_ART && window.GM_ART[k]) || '';
    }
    return (window.GM_EMOJI_ART && window.GM_EMOJI_ART[a]) || '';
  }

  /* speech: the same browser voice the games use, slowed down for a small child */
  var voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    var pref = ['Google UK English Female', 'Microsoft Libby', 'Microsoft Sonia', 'Samantha', 'Karen', 'Daniel'];
    for (var p = 0; p < pref.length; p++) {
      for (var i = 0; i < vs.length; i++) if (vs[i].name === pref[p]) return vs[i];
    }
    for (var j = 0; j < vs.length; j++) if (/^en(-|_)/i.test(vs[j].lang)) return vs[j];
    return null;
  }
  if (window.speechSynthesis) {
    voice = pickVoice();
    window.speechSynthesis.onvoiceschanged = function () { voice = pickVoice(); };
  }
  function speak(text, rate) {
    if (!window.speechSynthesis) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (voice && voice.lang) || 'en-GB';
      if (voice) u.voice = voice;
      u.rate = rate || 0.82;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function canSpeak() { return !!window.speechSynthesis; }

  /* ---------- state ---------- */
  var S = {
    sid: null, name: '', age: null, reads: null, path: null,
    seq: [], pos: 0, answers: [], blockNo: 0, startedAt: 0,
    blocks: [], done: false
  };

  function show(step) {
    $$('.pl-step').forEach(function (s) { s.classList.toggle('is-on', s.id === 'step-' + step); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- step 1: who ---------- */
  function renderWho() {
    var list = Store ? Store.all() : [];
    var host = $('#who-list');
    if (!list.length) {
      host.innerHTML = '<p class="pl-note">No students in the register yet. Write a name below and the record starts here.</p>';
      return;
    }
    host.innerHTML = list.map(function (s) {
      var pl = s.placement ? ' &middot; ' + esc(s.placement.level) : '';
      return '<button class="pl-choice" type="button" data-pick="' + esc(s.id) + '" aria-pressed="' +
        (S.sid === s.id ? 'true' : 'false') + '">' + esc(s.name) + pl + '</button>';
    }).join('');
    $$('[data-pick]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        S.sid = b.getAttribute('data-pick');
        S.fresh = false;
        var st = Store.get(S.sid);
        S.name = st ? st.name : '';
        renderWho();
        $('#who-next').disabled = false;
        $('#who-note').hidden = true;
      });
    });
  }

  function wireWho() {
    renderWho();
    $('#who-add').addEventListener('click', function () {
      var inp = $('#who-new');
      var name = inp.value.trim();
      if (!name) { inp.focus(); return; }
      var st = Store.add({ name: name, stage: 'F', mode: 'kids', avatar: '🐣' });
      S.sid = st.id; S.name = st.name; S.fresh = true;
      inp.value = '';
      renderWho();
      $('#who-next').disabled = false;
    });
    $('#who-new').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); $('#who-add').click(); }
    });
    $('#who-next').addEventListener('click', function () {
      if (!S.sid) return;
      var st = Store.get(S.sid);
      S.name = st ? st.name : S.name;
      $('#intake-who').textContent = 'Placement for ' + S.name;
      show('intake');
    });
  }

  /* ---------- step 2: the two questions ---------- */
  function wireIntake() {
    $$('#age-choices .pl-choice').forEach(function (b) {
      b.addEventListener('click', function () {
        S.age = b.getAttribute('data-age');
        $$('#age-choices .pl-choice').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ready();
      });
    });
    $$('#read-choices .pl-choice').forEach(function (b) {
      b.addEventListener('click', function () {
        S.reads = b.getAttribute('data-reads');
        $$('#read-choices .pl-choice').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        ready();
      });
    });
    function ready() { $('#intake-start').disabled = !(S.age && S.reads); }
    $('#intake-back').addEventListener('click', function () { show('who'); });
    $('#intake-start').addEventListener('click', function () {
      if (!(S.age && S.reads)) return;
      /* a record started here takes the layout its age calls for, so a
         fourteen-year-old is not handed stars; an existing record is left as
         she set it */
      if (S.fresh && S.sid && (S.age === '11-14' || S.age === '15-17' || S.age === '18-25' || S.age === '15+')) {
        Store.update(S.sid, { mode: 'teens' });
      }
      startTest();
    });
  }

  /* ---------- building the two paths ---------- */
  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* every key in the bank is written first; the order is shuffled here, and the
     correct index moves with it, so position never gives the answer away */
  function prepare(item) {
    var order = shuffled(item.options.map(function (_, i) { return i; }));
    var opts = order.map(function (i) { return item.options[i]; });
    var copy = {};
    Object.keys(item).forEach(function (k) { copy[k] = item[k]; });
    copy.options = opts;
    copy.answer = order.indexOf(item.answer);
    return copy;
  }

  var READING_LEVELS = ['Pre-A1', 'A1', 'A2', 'B1'];

  function buildPictureSeq() {
    var seq = [];
    /* easiest first: a four-year-old should meet an apple before a volcano */
    var easy = shuffled(Items.point.filter(function (q) { return q.level === 'Pre-A1'; }));
    var harder = shuffled(Items.point.filter(function (q) { return q.level !== 'Pre-A1'; }));
    easy.concat(harder).forEach(function (q) { seq.push({ part: 1, kind: 'point', q: prepare(q) }); });
    shuffled(Items.sound).forEach(function (q) { seq.push({ part: 2, kind: 'sound', q: prepare(q) }); });
    shuffled(Items.letter).forEach(function (q) {
      seq.push({ part: 3, kind: 'letter', q: { id: q.id, word: q.word, options: shuffled(q.options.map(function (t) { return { t: t }; })), answer: 0, _letters: true } });
    });
    /* the letter key moves with the shuffle too */
    seq.forEach(function (row) {
      if (row.kind !== 'letter') return;
      var src = Items.letter.filter(function (x) { return x.id === row.q.id; })[0];
      var want = src.options[src.answer];
      row.q.answer = row.q.options.map(function (o) { return o.t; }).indexOf(want);
    });
    return seq;
  }

  function pushReadingBlock(i) {
    var level = READING_LEVELS[i];
    var items = shuffled(Items.reading[level]).map(function (q) {
      var row = { part: i + 1, kind: 'read', level: level, q: prepare(q) };
      return row;
    });
    S.queue = S.queue.concat(items);
    S.blockAt = S.queue.length;   /* where this block ends */
  }

  function startTest() {
    S.path = (S.reads === 'no') ? 'picture' : 'reading';
    S.answers = []; S.blocks = []; S.pos = 0; S.done = false;
    S.startedAt = Date.now();
    S.queue = [];
    if (S.path === 'picture') {
      S.queue = buildPictureSeq();
    } else {
      pushReadingBlock(0);
    }
    $('#test-name').textContent = S.name;
    $('#test-av').textContent = (S.age === '4-6' || S.age === '7-10') ? '🐣' : '🧑';
    show('test');
    paintQuestion();
  }

  /* ---------- painting one question ---------- */
  function paintQuestion() {
    var row = S.queue[S.pos];
    if (!row) { return; }
    var body = $('#test-body');
    var part = $('#test-part');
    var total = S.path === 'picture' ? S.queue.length : 32;

    if (S.path === 'picture') {
      var names = { 1: 'Part 1 &middot; Listen and point', 2: 'Part 2 &middot; The same first sound', 3: 'Part 3 &middot; The first letter' };
      part.innerHTML = names[row.part] || 'Part';
    } else {
      part.innerHTML = 'Block ' + (row.part) + ' of 4 &middot; ' + esc(row.level);
    }
    $('#test-count').textContent = S.path === 'picture'
      ? 'Question ' + (S.pos + 1) + ' of ' + total
      : 'Question ' + (S.pos + 1) + ' of up to ' + total;
    $('#test-bar').style.width = Math.round((S.pos / (S.path === 'picture' ? total : total)) * 100) + '%';

    if (row.kind === 'point' || row.kind === 'sound' || row.kind === 'letter') {
      paintPicture(row);
    } else {
      paintReading(row);
    }
  }

  function paintPicture(row) {
    var q = row.q;
    var body = $('#test-body');
    var head = '', play = '', tiles = '', hint = '';

    if (row.kind === 'point') {
      head = '<p class="pl-q">Which picture shows <b>' + article(q.word) + ' ' + esc(q.word) + '</b>?</p>';
      play = '<button class="pl-play" type="button" id="play-again">' + svgSound() + 'Hear the word again</button>';
      tiles = q.options.map(function (o, i) {
        return '<button class="pl-pic" type="button" data-i="' + i + '" aria-label="picture ' + (i + 1) + '">' + picHTML(o.a) + '</button>';
      }).join('');
      hint = 'Tap the picture the child points to.';
    } else if (row.kind === 'sound') {
      head = '<p class="pl-q">Which picture begins with the same sound as the word <b>' + esc(q.target) + '</b>?</p>';
      play = '<button class="pl-play" type="button" id="play-again">' + svgSound() + 'Hear the words</button>';
      tiles = q.options.map(function (o, i) {
        return '<button class="pl-pic" type="button" data-i="' + i + '" aria-label="picture ' + (i + 1) + '">' + picHTML(o.a) + '</button>';
      }).join('');
      hint = 'The three words are read aloud. Tap the picture the child points to.';
    } else {
      head = '<p class="pl-q">Which letter does the word <b>' + esc(q.word) + '</b> begin with?</p>';
      play = '<button class="pl-play" type="button" id="play-again">' + svgSound() + 'Hear the word</button>';
      tiles = q.options.map(function (o, i) {
        return '<button class="pl-pic" type="button" data-i="' + i + '" style="font-family:var(--font-display);font-size:2.4rem;color:var(--text)">' + esc(o.t) + '</button>';
      }).join('');
      hint = 'Only if the child knows the letters. If not, tap <b>Skip this part</b>.';
    }

    body.innerHTML = head + play + '<div class="pl-pics">' + tiles + '</div>' + '<p class="pl-note">' + hint + '</p>' +
      (row.kind === 'letter' && S.pos === firstLetterPos() ? '<div class="pl-row"><button class="pl-btn pl-btn--ghost" type="button" id="skip-letters">Skip this part</button></div>' : '');

    var say = function () {
      if (row.kind === 'point') speak(q.word);
      else if (row.kind === 'sound') speak('Listen. Which picture begins with the same sound as the word ' + q.target + '? ' + q.options.map(function (o) { return o.w; }).join(', ') + '.');
      else speak(q.word);
    };
    var again = $('#play-again');
    if (again) again.addEventListener('click', say);
    if (!canSpeak()) {
      body.insertAdjacentHTML('afterbegin', '<p class="pl-note" style="color:#e0a24a">This browser cannot speak the words aloud. Read the word yourself for the child.</p>');
    } else {
      setTimeout(say, 260);
      /* a browser can have the speech engine and no voice installed: say so
         rather than leave the child waiting for a sound that never comes */
      setTimeout(function () {
        var vs = window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : [];
        if (!vs.length && !$('#no-voice')) {
          var n = document.createElement('p');
          n.id = 'no-voice';
          n.className = 'pl-note';
          n.style.color = '#e0a24a';
          n.textContent = 'No voice is installed in this browser, so the word will not be spoken. Read it aloud yourself.';
          body.insertBefore(n, body.firstChild);
        }
      }, 1500);
    }

    $$('.pl-pic', body).forEach(function (t) {
      t.addEventListener('click', function () {
        answer(Number(t.getAttribute('data-i')));
      });
    });
    var skip = $('#skip-letters');
    if (skip) skip.addEventListener('click', skipLetters);
  }

  function firstLetterPos() {
    for (var i = 0; i < S.queue.length; i++) if (S.queue[i].kind === 'letter') return i;
    return -1;
  }
  function skipLetters() {
    while (S.pos < S.queue.length && S.queue[S.pos].kind === 'letter') {
      S.answers.push({ id: S.queue[S.pos].q.id, right: null, skipped: true });
      S.pos++;
    }
    if (S.pos >= S.queue.length) finishPicture(); else paintQuestion();
  }

  function paintReading(row) {
    var q = row.q;
    var letters = ['A', 'B', 'C', 'D'];
    $('#test-body').innerHTML =
      '<p class="pl-q">' + esc(q.stem) + '</p>' +
      '<div class="pl-options">' + q.options.map(function (o, i) {
        return '<button class="pl-opt" type="button" data-i="' + i + '"><span class="letter">' + letters[i] + '</span><span>' + esc(o.t) + '</span></button>';
      }).join('') + '</div>';

    $$('.pl-opt').forEach(function (b) {
      b.addEventListener('click', function () { answer(Number(b.getAttribute('data-i'))); });
    });
  }

  function svgSound() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L13 5.4v13.2L7.4 14.5H4z"/><path d="M16.4 8.6a4.6 4.6 0 0 1 0 6.8"/></svg>';
  }

  function answer(i) {
    var row = S.queue[S.pos];
    if (!row) return;
    var right = (i === row.q.answer);
    S.answers.push({ id: row.q.id, level: row.level || row.q.level || null, right: right });
    var tiles = $$('.pl-pic, .pl-opt');
    tiles.forEach(function (t) { t.disabled = true; });
    var picked = $('[data-i="' + i + '"]');
    if (picked) picked.classList.add('is-picked');
    S.pos++;
    setTimeout(function () {
      if (S.pos >= S.queue.length) {
        if (S.path === 'picture') finishPicture(); else finishReadingBlock();
      } else {
        paintQuestion();
      }
    }, 240);
  }

  /* ---------- the level descriptions ---------- */
  var LEVEL_INFO = {
    'prelit': {
      level: 'Below Pre-A1', name: 'First words', stage: null,
      stageLabel: 'Before Stage 1: sounds and pictures',
      cando: [
        'Understands a few everyday words when they are spoken slowly and shown with a picture.',
        'Is beginning to hear that words start with different sounds.',
        'Does not yet read letters or words.'
      ],
      next: [
        'Start with the sounds: s, a, t, p, i, n, then blend them into words.',
        'Use the picture games first (Listen, Pairs, First sound) with you sitting beside.',
        'Test again in about three months; the picture path is the right one until reading starts.'
      ]
    },
    'emerging': {
      level: 'Pre-A1, not yet secure', name: 'First words', stage: 'F',
      stageLabel: 'Stage 1 &middot; First words',
      cando: [
        'Understands familiar words and a few fixed phrases when people speak slowly and clearly.',
        'Knows some of the first sounds and can hear when two words start the same way.',
        'Reads a few letters, but not yet whole words on their own.'
      ],
      next: [
        'Stage 1, First words: the unit words with pictures, then First sound and Build the word.',
        'Ten minutes a day on the sounds is worth more than a long session once a week.',
        'Test again in about three months.'
      ]
    },
    'pre-a1': {
      level: 'Pre-A1', name: 'First words', stage: 'F',
      stageLabel: 'Stage 1 &middot; First words',
      cando: [
        'Recognises familiar everyday words and very simple phrases about things around them.',
        'Hears the first sound of a word and knows several letters.',
        'Reads a small set of familiar words on sight.'
      ],
      next: [
        'Stage 1, First words, then straight into Stage 2 when the unit words are secure.',
        'Listen and Pairs for meaning, Build the word for spelling, First sound for phonics.',
        'If reading is still slow, keep the picture games alongside the reading ones.'
      ]
    },
    'a1': {
      level: 'A1', name: 'Reading and writing', stage: '2',
      stageLabel: 'Stage 3 &middot; Reading and writing',
      cando: [
        'Understands and uses familiar everyday expressions and very basic phrases aimed at concrete needs.',
        'Can introduce themselves and ask and answer simple questions about personal details.',
        'Reads short sentences and finds one clear piece of information in them.'
      ],
      next: [
        'Stage 3, Reading and writing: past simple, quantifiers, adverbs of frequency.',
        'If reading is still slow, Stage 2 first: present simple, there is / there are, can.',
        'Sentence and Beat the robot for word order; Today\'s review keeps the old words alive.'
      ]
    },
    'a2': {
      level: 'A2', name: 'Reading and writing', stage: '3',
      stageLabel: 'Stage 4 &middot; Longer texts',
      cando: [
        'Understands sentences and frequently used expressions about matters of immediate relevance.',
        'Can communicate in simple, routine tasks that need a direct exchange of information.',
        'Reads a short paragraph and works out what happened, not only what was said.'
      ],
      next: [
        'Stage 4, Longer texts: comparatives and superlatives, past progressive, longer reading.',
        'Work on reading stamina: two short texts a week, then say what happened in each.',
        'Grammar that is still shaky: the past tenses, and the present perfect when it comes.'
      ]
    },
    'b1': {
      level: 'B1', name: 'Writing with purpose', stage: '5',
      stageLabel: 'Stage 6 &middot; Writing with purpose',
      cando: [
        'Understands the main points of clear standard input on familiar matters met at school, work or leisure.',
        'Deals with most situations that arise while travelling where the language is spoken.',
        'Produces simple connected text on familiar topics and gives reasons for an opinion.'
      ],
      next: [
        'Stage 6, Writing with purpose: argument and evidence, reported speech, past perfect, essay structure.',
        'Stage 5, Reading for meaning, is the bridge between A2 and B1 if the B1 reading felt thin.',
        'Above this, Stage 7, Independent English, runs from B1 to B2: discussion, research, professional writing.',
        'Speaking and writing need a person to mark them: this test does not score those.'
      ]
    }
  };

  /* ---------- scoring ---------- */
  function scorePicture() {
    var byPart = { 1: { right: 0, of: 0 }, 2: { right: 0, of: 0 }, 3: { right: 0, of: 0 } };
    S.answers.forEach(function (a) {
      var row = S.queue.filter(function (x) { return x.q.id === a.id; })[0];
      var part = row ? row.part : 1;
      if (a.skipped) return;
      byPart[part].of++;
      if (a.right) byPart[part].right++;
    });
    var a = byPart[1], b = byPart[2], c = byPart[3];
    var code;
    if (a.right <= 4) code = 'prelit';
    else if (a.right >= 8 && b.right >= 4) code = 'pre-a1';
    else code = 'emerging';
    return {
      code: code,
      blocks: [
        { level: 'Listen and point', right: a.right, of: a.of, cut: 8 },
        { level: 'The same first sound', right: b.right, of: b.of, cut: 4 },
        { level: 'First letter', right: c.right, of: c.of, cut: null }
      ],
      right: a.right + b.right + (c.of ? c.right : 0),
      of: a.of + b.of + c.of
    };
  }

  function finishPicture() {
    var res = scorePicture();
    finish(res, 'picture');
  }

  function finishReadingBlock() {
    var level = READING_LEVELS[S.blocks.length];
    var rows = S.answers.filter(function (a) { return a.level === level; });
    var right = rows.filter(function (a) { return a.right; }).length;
    S.blocks.push({ level: level, right: right, of: rows.length, cut: 6 });
    var i = S.blocks.length - 1;
    if (right > 2 && i < READING_LEVELS.length - 1) {
      pushReadingBlock(i + 1);
      paintQuestion();
      return;
    }
    finishReading();
  }

  function finishReading() {
    var placed = null;
    S.blocks.forEach(function (b) { if (b.right >= b.cut) placed = b.level; });
    var code, note = '';
    if (placed === 'Pre-A1') code = 'pre-a1';
    else if (placed === 'A1') code = 'a1';
    else if (placed === 'A2') code = 'a2';
    else if (placed === 'B1') code = 'b1';
    else {
      var first = S.blocks[0];
      if (first && first.right >= 3) { code = 'emerging'; note = 'No block was mastered, but the first words block was partly there.'; }
      else { code = 'prelit'; note = 'No block was mastered. Start with the picture path and sounds.'; }
    }
    var right = S.answers.filter(function (a) { return a.right; }).length;
    finish({ code: code, blocks: S.blocks.slice(), right: right, of: S.answers.length, note: note }, 'reading');
  }

  function confidence(res) {
    if (res.code === 'prelit' || res.code === 'emerging') return 'start of the ladder';
    var idx = S.blocks.map(function (b) { return b.level; }).indexOf(levelOfCode(res.code));
    if (idx < 0) return 'picture path';
    var b = S.blocks[idx];
    var next = S.blocks[idx + 1];
    if (b && b.right === 6) return 'just at the cut for ' + b.level;
    if (next && next.right >= 5) return 'close to ' + next.level;
    return 'clear for ' + b.level;
  }
  function levelOfCode(code) {
    return { 'pre-a1': 'Pre-A1', 'a1': 'A1', 'a2': 'A2', 'b1': 'B1' }[code] || null;
  }

  /* ---------- finish, save, show ---------- */
  /* B1 splits by age. A fifteen- to seventeen-year-old belongs in the B1
     stage; an adult at B1 belongs in the stage that runs from B1 to B2, which
     is the one written for 18 to 25. Everything else about the level is the
     same, so only the stage lines change. */
  function levelInfoFor(code) {
    var base = LEVEL_INFO[code];
    if (!base || code !== 'b1' || S.age !== '18-25') return base;
    var info = {};
    for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k)) info[k] = base[k];
    info.name = 'Independent English';
    info.stage = '6';
    info.stageLabel = 'Stage 7 &middot; Independent English';
    info.next = [
      'Stage 7, Independent English: discussion, research, professional writing, from B1 to B2.',
      'If the B1 reading felt thin, Stage 6, Writing with purpose, covers that ground first.',
      'Speaking and writing need a person to mark them: this test does not score those.'
    ];
    return info;
  }

  function finish(res, path) {
    S.done = true;
    var info = levelInfoFor(res.code);
    var minutes = Math.max(1, Math.round((Date.now() - S.startedAt) / 60000));
    var rec = {
      v: 1,
      ts: new Date().toISOString(),
      date: todayISO(),
      path: path,
      age: S.age,
      reads: S.reads,
      code: res.code,
      level: info.level,
      name: info.name,
      stage: info.stage,
      stageLabel: info.stageLabel.replace(/&middot;/g, '\u00b7'),
      confidence: confidence(res),
      blocks: res.blocks,
      right: res.right,
      of: res.of,
      minutes: minutes,
      note: res.note || '',
      cando: info.cando,
      next: info.next,
      items: S.answers.map(function (a) { return { id: a.id, right: a.right, skipped: !!a.skipped }; })
    };
    try {
      var st = Store.get(S.sid);
      var hist = (st && Array.isArray(st.placementHistory)) ? st.placementHistory.slice() : [];
      hist.push(rec);
      Store.update(S.sid, { placement: rec, placementHistory: hist });
    } catch (e) { /* the result still shows even if storage is full */ }
    renderResult(rec, info);
    show('result');
  }

  function renderResult(rec, info) {
    $('#result-kicker').textContent = 'Placement for ' + S.name + ' \u00b7 ' + prettyDate(rec.date);
    $('#result-title').textContent = 'The level';

    var rows = rec.blocks.map(function (b) {
      var mark = b.cut == null ? 'reported only' : (b.right >= b.cut ? 'mastered' : 'not yet mastered');
      return '<tr><td>' + esc(b.level) + '</td><td class="num">' + b.right + ' / ' + b.of + '</td><td>' +
        (b.cut == null ? '&mdash;' : b.cut + ' / ' + b.of) + '</td><td>' + mark + '</td></tr>';
    }).join('');

    var html =
      '<div class="pl-result">' +
        '<div class="pl-level">' +
          '<p class="cap">Level</p>' +
          '<p class="big">' + esc(info.level) + '</p>' +
          '<p class="stage">' + info.stageLabel + '</p>' +
          '<p class="band">' + esc(rec.confidence) + ' &middot; ' + rec.right + ' of ' + rec.of + ' right &middot; ' + minutesText(rec.minutes) + '</p>' +
          (info.stage ? '<div class="pl-row"><button class="pl-btn" type="button" id="set-stage">Set ' + esc(info.stageLabel.replace(/\s*&middot;.*/, '')) + ' in the register</button></div>' : '') +
        '</div>' +
        '<div>' +
          '<div class="pl-card"><h2>What they can do now</h2><ul class="pl-list">' +
            info.cando.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="pl-card"><h2>What to work on next</h2><ul class="pl-list">' +
            info.next.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="pl-card"><h2>How the level was decided</h2>' +
            '<table class="pl-table"><thead><tr><th>Block</th><th class="num">Right</th><th>Cut</th><th>Result</th></tr></thead><tbody>' +
            rows + '</tbody></table>' +
            '<p class="pl-note">A block counts as mastered at six of eight. ' +
            (rec.path === 'picture'
              ? 'The picture path places a child who does not read yet: point and hear, no reading, no writing.'
              : 'The reading path stops early when a student gets two or fewer of the eight in a block, so nobody is asked thirty-two questions they cannot do.') +
            (rec.note ? ' ' + esc(rec.note) : '') + '</p>' +
            '<p class="pl-note">This test does not score speaking or writing, because they cannot be marked reliably by a page. It is a placement decision, not a certificate.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="pl-row">' +
        '<button class="pl-btn pl-btn--main" type="button" id="to-report">Print the result</button>' +
        '<button class="pl-btn" type="button" id="again">Test again</button>' +
        '<button class="pl-btn pl-btn--ghost" type="button" id="other">Another student</button>' +
      '</div>';

    $('#result-body').innerHTML = html;

    $('#to-report').addEventListener('click', function () {
      window.open('/placement/report.html?sid=' + encodeURIComponent(S.sid) + '&t=' + encodeURIComponent(rec.ts), '_blank', 'noopener');
    });
    $('#again').addEventListener('click', function () {
      S.age = null; S.reads = null;
      $$('.pl-choice').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      $('#intake-start').disabled = true;
      $('#intake-who').textContent = 'Placement for ' + S.name;
      show('intake');
    });
    $('#other').addEventListener('click', function () {
      S.sid = null; S.name = '';
      $('#who-next').disabled = true;
      $('#who-new').value = '';
      renderWho();
      show('who');
    });
    var setStage = $('#set-stage');
    if (setStage) setStage.addEventListener('click', function () {
      /* the stage and the layout agree: a teenager or an adult is not handed
         stars, and a child is not handed a score sheet */
      var payload = { stage: info.stage };
      var found = null;
      if (C && C.stages) C.stages.forEach(function (x) { if (x.id === info.stage) found = x; });
      if (found) payload.mode = found.mode === 'teens' ? 'teens' : 'kids';
      Store.update(S.sid, payload);
      setStage.textContent = 'Stage set in the register';
      setStage.disabled = true;
    });
  }

  /* ---------- wiring ---------- */
  function init() {
    if (!Store || !Items) {
      document.querySelector('.pl-main').innerHTML =
        '<p class="pl-note">This page needs the student register to be available. Open it from the games page once, then come back.</p>';
      return;
    }
    wireWho();
    wireIntake();
    $('#test-stop').addEventListener('click', function () {
      if (!window.confirm('Stop the test here? Nothing is saved until the end.')) return;
      S.queue = []; S.answers = [];
      show('who');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
