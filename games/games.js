/* ============================================================
   The games themselves.
   Rounds are built from the unit's words; every answer is handed
   to the record book with the word it was about.
   ============================================================ */
(function () {
  'use strict';

  var C = window.GM_CURRICULUM;
  var Store = window.GMStore;

  /* ---------------------------------------------------------- small helpers */

  function shuffle(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  function pick(list, n) { return shuffle(list).slice(0, n); }

  function sample(list, n, avoid) {
    var pool = list.filter(function (x) { return x !== avoid; });
    return pick(pool, n);
  }

  var actx = null;
  function tone(freq, ms, type) {
    try {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      if (!actx) actx = new Ctor();
      if (actx.state === 'suspended') actx.resume();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.09, actx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + ms / 1000);
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + ms / 1000 + 0.02);
    } catch (e) { /* silence is fine */ }
  }
  function good() { tone(660, 130); setTimeout(function () { tone(990, 170); }, 110); }
  function bad() { tone(220, 220, 'triangle'); }

  var voice = null;
  function chooseVoice() {
    if (!window.speechSynthesis) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    var en = vs.filter(function (v) { return /^en(-|_)?/i.test(v.lang); });
    var gb = en.filter(function (v) { return /en[-_]GB/i.test(v.lang); });
    var pickGb = gb.filter(function (v) { return /female|Google|Serena|Kate|Sonia|Libby|Hazel/i.test(v.name); });
    return (pickGb[0] || gb[0] || en[0] || null);
  }
  if (window.speechSynthesis) {
    chooseVoice();
    window.speechSynthesis.onvoiceschanged = function () { voice = chooseVoice(); };
  }

  function speak(text, rate) {
    if (!window.speechSynthesis) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      voice = voice || chooseVoice();
      if (voice) u.voice = voice;
      u.lang = (voice && voice.lang) || 'en-GB';
      u.rate = rate || 0.86;
      u.pitch = 1.05;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function picHTML(p) {
    if (!p) return '';
    if (p.indexOf('art:') === 0) {
      var key = p.slice(4);
      return (window.GM_ART && window.GM_ART[key]) || '';
    }
    var em = window.GM_EMOJI_ART && window.GM_EMOJI_ART[p];
    if (em) return em;
    return '<span aria-hidden="true">' + p + '</span>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  /* ---------------------------------------------------------- the word pool */

  /* Words that would tell a teenager this is a child's game. */
  var TEEN_BLOCK = ('toy toys teddy doll dolls dollhouse puppet monkey bars jump rope action figure ' +
    'spaceship dinosaur candy balloon birthday party ice cream muffin chocolate popcorn pumpkin ' +
    'puppy kitten baby girl boy children child play basketball sandcastle peacock hummingbird ' +
    'snack cupcakes sticker').split(' ');

  function forTeens(word) {
    return TEEN_BLOCK.indexOf(String(word).toLowerCase()) < 0;
  }

  function wordsOf(stage, unit, needPic, mode) {
    var out = [], seen = {};
    function add(u) {
      u.words.forEach(function (w) {
        if (needPic && !w[1]) return;
        if (mode === 'teens' && !forTeens(w[0])) return;
        var key = w[0].toLowerCase();
        if (seen[key]) return;
        seen[key] = 1;
        out.push({ w: w[0], p: w[1] || '' });
      });
    }
    add(unit);
    if (out.length < 8) stage.units.forEach(function (u) { if (u !== unit) add(u); });
    return out;
  }

  function firstSound(word) {
    var w = word.toLowerCase().replace(/[^a-z]/g, '');
    var two = ['sh', 'ch', 'th', 'wh', 'ph', 'qu'];
    if (two.indexOf(w.slice(0, 2)) >= 0) return w.slice(0, 2);
    return w.slice(0, 1);
  }

  /* ---------------------------------------------------------- round makers */

  function roundChoice(pool) {
    var target = pick(pool, 1)[0];
    var others = sample(pool.map(function (x) { return x.w; }), 3, target.w)
      .map(function (w) {
        var found = pool.filter(function (x) { return x.w === w; })[0];
        return { w: w, p: found ? found.p : '' };
      });
    var options = shuffle([{ w: target.w, p: target.p, ok: true }].concat(others));
    return { kind: 'choice', word: target.w, pic: target.p, options: options };
  }

  function roundWordChoice(pool) {
    var target = pick(pool, 1)[0];
    var others = sample(pool.map(function (x) { return x.w; }), 3, target.w);
    return {
      kind: 'word-choice', word: target.w, pic: target.p,
      options: shuffle([{ w: target.w, ok: true }].concat(others.map(function (w) { return { w: w, ok: false }; })))
    };
  }

  function roundSound(pool) {
    var target = pick(pool, 1)[0];
    var answer = firstSound(target.w);
    var letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
    var opts = [answer].concat(sample(letters, 3, answer));
    return { kind: 'sound', word: target.w, pic: target.p, answer: answer, options: shuffle(opts) };
  }

  function roundSpell(pool) {
    var target = pick(pool, 1)[0];
    var letters = target.w.toLowerCase().replace(/[^a-z]/g, '').split('');
    var extra = sample('abcdefghijklmnopqrstuvwxyz'.split(''), 2, letters[0]);
    return { kind: 'spell', word: target.w, pic: target.p, answer: letters, letters: shuffle(letters.concat(extra)) };
  }

  function roundSentence(stage) {
    var pool = (C.sentences && C.sentences[stage.id]) || [];
    if (!pool.length) return null;
    var text = pick(pool, 1)[0];
    var tokens = text.split(' ').filter(Boolean);
    return { kind: 'sentence', text: text, answer: tokens, tokens: shuffle(tokens) };
  }

  function buildRounds(game, stage, unit, mode) {
    var rounds = [], i;
    if (game === 'pairs') {
      var wp = wordsOf(stage, unit, true, 'kids');
      if (wp.length < 2) return [];
      var chosen = pick(wp, Math.min(6, wp.length));
      return [{ kind: 'pairs', pairs: chosen }];
    }
    if (game === 'sentence') {
      for (i = 0; i < 6; i++) { var r = roundSentence(stage); if (r) rounds.push(r); }
      return rounds;
    }
    if (game === 'review') {
      var due = Store.due(stage._studentId, 12);
      if (!due.length) return [];
      var byWord = {};
      stage.units.forEach(function (u) { u.words.forEach(function (w) { byWord[w[0].toLowerCase()] = { w: w[0], p: w[1] || '' }; }); });
      due.forEach(function (row) {
        var word = row.k.replace(/^w:/, '');
        var hit = byWord[word.toLowerCase()];
        if (!hit) return;
        rounds.push(hit.p ? roundChoice([hit]) : roundSpell([hit]));
        if (rounds.length && rounds[rounds.length - 1].kind === 'choice') {
          var r2 = rounds[rounds.length - 1];
          var extra = sample(Object.keys(byWord).map(function (k) { return byWord[k].w; }).filter(function (w) { return w !== hit.w && byWord[w.toLowerCase()].p; }), 3);
          r2.options = shuffle([{ w: hit.w, p: hit.p, ok: true }].concat(extra.map(function (w) { return { w: w, p: byWord[w.toLowerCase()].p }; })));
        }
      });
      return rounds.slice(0, 12);
    }
    var picPool = wordsOf(stage, unit, true, mode);
    var anyPool = wordsOf(stage, unit, false, mode);
    var n = game === 'duel' ? 8 : 8;
    for (i = 0; i < n; i++) {
      if (game === 'listen' || game === 'duel') {
        if (mode === 'teens') rounds.push(roundWordChoice(anyPool));
        else rounds.push(roundChoice(picPool.length >= 4 ? picPool : anyPool));
      } else if (game === 'sound') {
        rounds.push(roundSound(anyPool));
      } else if (game === 'spell') {
        rounds.push(roundSpell(anyPool));
      }
    }
    return rounds;
  }

  /* ---------------------------------------------------------- the play screen */

  var run = null;

  function stageOf(student) {
    for (var i = 0; i < C.stages.length; i++) if (C.stages[i].id === student.stage) return C.stages[i];
    return C.stages[0];
  }

  function unitOf(stage, n) {
    for (var i = 0; i < stage.units.length; i++) if (stage.units[i].n === n) return stage.units[i];
    return stage.units[0];
  }

  function dots(rounds, idx, results) {
    var out = '<div class="gm-dots" aria-hidden="true">';
    for (var i = 0; i < rounds.length; i++) {
      var cls = 'gm-dot';
      if (results[i] === true) cls += ' gm-dot--ok';
      else if (results[i] === false) cls += ' gm-dot--no';
      out += '<span class="' + cls + '"></span>';
    }
    return out + '</div>';
  }

  function start(student, game) {
    var stage = stageOf(student);
    var unit = unitOf(stage, student.unit || 1);
    stage._studentId = student.id;
    var rounds = buildRounds(game, stage, unit, student.mode || 'kids');
    var host = document.getElementById('gm-stage');
    document.getElementById('gm-games').hidden = true;
    document.getElementById('gm-play').hidden = false;
    if (!rounds.length) {
      /* the review can be empty because everything is scheduled ahead; Pairs
         can be empty because a stage has words but no pictures */
      var isReview = game === 'review';
      host.innerHTML = '<div class="gm-result"><p class="big">' + (isReview ? 'Nothing due today.' : 'No picture cards at this stage.') + '</p>' +
        '<p class="said">' + (isReview
          ? 'Every word has been reviewed and is waiting for its next turn. Play another game, and the review will fill up again.'
          : 'Pairs is played with pictures, and the units at this stage are words only. Listen, First sound, Build the word and Sentence all work here.') + '</p>' +
        '<div class="gm-actions"><button class="gm-btn gm-btn--main" type="button" data-back>Back to the games</button></div></div>';
      wireBack(host);
      return;
    }
    run = {
      student: student, stage: stage, unit: unit, game: game,
      rounds: rounds, i: 0, score: 0, items: [], results: [],
      started: Date.now(), locked: false, streak: 0, bestStreak: 0,
      mode: student.mode || 'kids'
    };
    renderRun();
  }

  function wireBack(host) {
    var b = host.querySelector('[data-back]');
    if (b) b.addEventListener('click', stop);
  }

  function stop() {
    // a game left halfway still counts: keep the answers already given
    if (run && !run.saved && run.items && run.items.length) {
      Store.record(run.student.id, {
        game: run.game, stage: run.stage.id, unit: run.unit.n,
        score: run.score, total: run.items.length, items: run.items
      });
    }
    run = null;
    var play = document.getElementById('gm-play');
    var grid = document.getElementById('gm-games');
    if (play) play.hidden = true;
    if (grid) grid.hidden = false;
    if (window.GMUI && window.GMUI.refreshPlay) window.GMUI.refreshPlay();
  }

  function header() {
    var who = document.getElementById('gm-play-who');
    var meta = document.getElementById('gm-play-meta');
    var game = window.GMGAMES.filter(function (g) { return g.id === run.game; })[0];
    if (who) who.innerHTML = 'Playing: <b>' + esc(run.student.name) + '</b> &middot; ' + esc(game ? game.name : '') +
      ' &middot; Unit ' + run.unit.n + ': ' + esc(run.unit.q);
    if (meta) meta.innerHTML = dots(run.rounds, run.i, run.results) + '<span class="gm-play-who">' + run.score + ' / ' + run.rounds.length + '</span>';
  }

  function renderRun() {
    header();
    var host = document.getElementById('gm-stage');
    var r = run.rounds[run.i];
    run.locked = false;
    host.innerHTML = '';
    if (r.kind === 'choice') renderChoice(host, r);
    else if (r.kind === 'word-choice') renderWordChoice(host, r);
    else if (r.kind === 'sound') renderSound(host, r);
    else if (r.kind === 'spell') renderSpell(host, r);
    else if (r.kind === 'sentence') renderSentence(host, r);
    else if (r.kind === 'pairs') renderPairs(host, r);
  }

  function answer(ok, word) {
    if (run.locked) return;
    run.locked = true;
    run.results[run.i] = ok;
    if (ok) {
      run.score++;
      run.streak = (run.streak || 0) + 1;
      run.bestStreak = Math.max(run.bestStreak || 0, run.streak);
      good();
    } else {
      run.streak = 0;
      bad();
    }
    sayFeedback(ok);
    run.items.push({ k: 'w:' + word, ok: ok });
    var delay = ok ? 620 : 1150;
    setTimeout(function () {
      run.i++;
      if (run.i >= run.rounds.length) finish();
      else renderRun();
    }, delay);
  }

  function sayFeedback(ok) {
    var el = document.getElementById('gm-feedback');
    if (!el) return;
    var teen = run.mode === 'teens';
    var text;
    if (ok) {
      if (teen) {
        text = run.streak >= 4 ? words(run.streak) + ' in a row.' : 'Correct.';
      } else {
        text = run.streak >= 4 ? words(run.streak) + ' in a row!' : 'Yes! Well done.';
      }
    } else {
      text = teen ? 'Not quite. Try again.' : 'Not quite. Have another look.';
    }
    el.textContent = text;
    el.className = 'gm-feedback' + (ok ? ' gm-feedback--ok' : ' gm-feedback--no');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.textContent = ''; el.className = 'gm-feedback'; }, 1800);
  }

  var NUMBER_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  function words(n) { return NUMBER_WORDS[n] || String(n); }

  function finish() {
    var seconds = Math.round((Date.now() - run.started) / 1000);
    var st = Store.record(run.student.id, {
      game: run.game, stage: run.stage.id, unit: run.unit.n,
      score: run.score, total: run.rounds.length, items: run.items
    });
    run.saved = true;
    var pct = run.rounds.length ? run.score / run.rounds.length : 0;
    var teen = run.mode === 'teens';
    var stars = pct >= 0.9 ? '★★★' : pct >= 0.65 ? '★★☆' : '★☆☆';
    var got = [], missed = [];
    run.items.forEach(function (it) {
      var w = it.k.replace(/^w:/, '');
      if (it.ok && got.indexOf(w) < 0) got.push(w);
      if (!it.ok && missed.indexOf(w) < 0) missed.push(w);
    });
    var said = missed.length
      ? (run.mode === 'teens' ? 'To review: ' : 'These ones to look at again: ') + missed.slice(0, 6).join(', ') + '.'
      : (run.mode === 'teens' ? 'All correct.' : 'Every word right. That is ' + run.score + ' of ' + run.rounds.length + '.');
    var host = document.getElementById('gm-stage');
    var head = teen
      ? '<p class="big">' + esc(run.student.name) + ' &middot; ' + run.score + ' / ' + run.rounds.length + '</p>' +
        '<p class="score">' + Math.round(pct * 100) + '% &middot; ' + seconds + ' seconds' +
          (run.bestStreak > 1 ? ' &middot; best run ' + run.bestStreak + ' in a row' : '') + '</p>' +
        '<p class="said">' + esc(said) + '</p>'
      : '<p class="big">Well done, ' + esc(run.student.name) + '!</p>' +
        '<div class="stars">' + stars + '</div>' +
        '<p class="score">' + run.score + ' of ' + run.rounds.length + ' &middot; ' + seconds + ' seconds</p>' +
        '<p class="said">' + esc(said) + '</p>';
    host.innerHTML =
      '<div class="gm-result' + (teen ? ' gm-result--teen' : '') + '">' +
        head +
        (got.length ? '<div class="gm-words">' + got.map(function (w) { return '<span class="got">' + esc(w) + '</span>'; }).join('') + '</div>' : '') +
        (missed.length ? '<div class="gm-words">' + missed.map(function (w) { return '<span class="miss">' + esc(w) + '</span>'; }).join('') + '</div>' : '') +
        '<div class="gm-actions">' +
          '<button class="gm-btn gm-btn--main" type="button" data-again>Play again</button>' +
          '<button class="gm-btn" type="button" data-back>Another game</button>' +
          (st && window.GMUI ? '<button class="gm-btn" type="button" data-cert>Certificate</button>' : '') +
        '</div>' +
      '</div>';
    var again = host.querySelector('[data-again]');
    if (again) again.addEventListener('click', function () { start(run.student, run.game); });
    var back = host.querySelector('[data-back]');
    if (back) back.addEventListener('click', stop);
    var cert = host.querySelector('[data-cert]');
    if (cert) cert.addEventListener('click', function () {
      var s = run.student;
      stop();
      if (window.GMUI) window.GMUI.openCert(s.id);
    });
    header();
    if (window.GMUI && window.GMUI.refreshPlay) window.GMUI.refreshPlay();
  }

  /* ---------------------------------------------------------- round views */

  function speakButton(text) {
    if (!window.speechSynthesis) return '';
    return '<button class="gm-speak" type="button" data-say="' + esc(text) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.4L13 5.4v13.2L7.4 14.5H4z"/><path d="M16.4 8.6a4.6 4.6 0 0 1 0 6.8"/></svg>Say it again</button>';
  }

  function wireSay(host) {
    var b = host.querySelector('[data-say]');
    if (b) b.addEventListener('click', function () { speak(b.getAttribute('data-say')); });
  }

  function renderChoice(host, r) {
    var duel = run.game === 'duel';
    var silent = !window.speechSynthesis;
    host.innerHTML =
      '<p class="gm-ask">Tap the picture you hear.<small>' + esc(run.student.name) + ', listen first, then tap.' +
        (silent ? ' <b style="color:var(--purple-soft)">' + esc(r.word) + '</b>' : '') + '</small></p>' +
      speakButton(r.word) +
      (duel ? '<div class="gm-robot"><span>robot</span><span class="track"><span class="fill" data-fill></span></span><span>you</span></div>' : '') +
      '<div class="gm-tiles">' + r.options.map(function (o, i) {
        return '<button class="gm-tile" type="button" data-i="' + i + '">' +
          '<span class="pic">' + picHTML(o.p) + '</span>' +
          (o.p ? '<span class="cap">' + esc(o.w) + '</span>' : '<span class="word">' + esc(o.w) + '</span>') +
        '</button>';
      }).join('') + '</div>';
    wireSay(host);
    setTimeout(function () { speak(r.word); }, 260);
    if (duel) {
      var fill = host.querySelector('[data-fill]');
      var started = Date.now();
      var span = 11000;
      var tick = setInterval(function () {
        var pct = Math.min(100, ((Date.now() - started) / span) * 100);
        if (fill) fill.style.width = pct + '%';
        if (pct >= 100) {
          clearInterval(tick);
          if (!run.locked) {
            Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (b) {
              b.disabled = true;
              var ob = r.options[+b.getAttribute('data-i')];
              if (ob.ok) b.classList.add('gm-tile--ok');
            });
            answer(false, r.word);
          }
        }
      }, 100);
      // stop the clock as soon as the child answers
      host.addEventListener('click', function () { setTimeout(function () { clearInterval(tick); }, 0); }, true);
    }
    Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (btn) {
      btn.addEventListener('click', function () {
        if (run.locked) return;
        var o = r.options[+btn.getAttribute('data-i')];
        Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (b) {
          var ob = r.options[+b.getAttribute('data-i')];
          b.disabled = true;
          if (ob.ok) b.classList.add('gm-tile--ok');
        });
        if (!o.ok) btn.classList.add('gm-tile--no');
        if (o.ok) speak(r.word, 0.9);
        answer(!!o.ok, r.word);
      });
    });
  }

  function renderWordChoice(host, r) {
    var teen = run.mode === 'teens';
    host.innerHTML =
      '<p class="gm-ask">' + (teen ? 'Choose the word you hear.' : 'Tap the word you hear.') +
        '<small>' + esc(run.student.name) + (teen ? ', one of four.' : ', listen first.') + '</small></p>' +
      speakButton(r.word) +
      (run.game === 'duel' ? '<div class="gm-robot"><span>robot</span><span class="track"><span class="fill" data-fill></span></span><span>you</span></div>' : '') +
      '<div class="gm-tiles gm-tiles--words">' + r.options.map(function (o, i) {
        return '<button class="gm-tile" type="button" data-i="' + i + '"><span class="word">' + esc(o.w) + '</span></button>';
      }).join('') + '</div>';
    wireSay(host);
    setTimeout(function () { speak(r.word); }, 240);
    Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (btn) {
      btn.addEventListener('click', function () {
        if (run.locked) return;
        var o = r.options[+btn.getAttribute('data-i')];
        Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (b) {
          b.disabled = true;
          if (r.options[+b.getAttribute('data-i')].ok) b.classList.add('gm-tile--ok');
        });
        if (!o.ok) btn.classList.add('gm-tile--no');
        answer(!!o.ok, r.word);
      });
    });
    if (run.game === 'duel') {
      var fill2 = host.querySelector('[data-fill]');
      var t0 = Date.now();
      var tick2 = setInterval(function () {
        var pct = Math.min(100, ((Date.now() - t0) / 11000) * 100);
        if (fill2) fill2.style.width = pct + '%';
        if (pct >= 100) {
          clearInterval(tick2);
          if (!run.locked) {
            Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (b) {
              b.disabled = true;
              if (r.options[+b.getAttribute('data-i')].ok) b.classList.add('gm-tile--ok');
            });
            answer(false, r.word);
          }
        }
      }, 100);
      host.addEventListener('click', function () { setTimeout(function () { clearInterval(tick2); }, 0); }, true);
    }
  }

  function renderSound(host, r) {
    host.innerHTML =
      '<p class="gm-ask">Which sound does this word start with?<small>' + esc(r.word) + '</small></p>' +
      '<div class="gm-tiles" style="grid-template-columns:repeat(4,1fr)">' +
        r.options.map(function (o, i) {
          return '<button class="gm-tile" type="button" data-i="' + i + '" style="min-height:96px"><span class="word" style="font-size:1.5rem;font-family:var(--font-display)">' + esc(o) + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="gm-actions"><button class="gm-btn gm-btn--quiet" type="button" data-say="' + esc(r.word) + '">Hear the word</button></div>';
    wireSay(host);
    setTimeout(function () { speak(r.word); }, 200);
    Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (btn) {
      btn.addEventListener('click', function () {
        if (run.locked) return;
        var v = r.options[+btn.getAttribute('data-i')];
        var ok = v === r.answer;
        Array.prototype.forEach.call(host.querySelectorAll('.gm-tile'), function (b) {
          b.disabled = true;
          if (r.options[+b.getAttribute('data-i')] === r.answer) b.classList.add('gm-tile--ok');
        });
        if (!ok) btn.classList.add('gm-tile--no');
        answer(ok, r.word);
      });
    });
  }

  function renderSpell(host, r) {
    var slots = r.answer.map(function () { return '<span class="gm-slot"></span>'; }).join('');
    host.innerHTML =
      '<p class="gm-ask">Build the word.<small>' + esc(r.w || '') + '</small></p>' +
      '<div style="display:flex;gap:16px;align-items:center;justify-content:center;margin:6px 0 0">' +
        '<span class="pic" style="font-size:52px;line-height:1">' + picHTML(r.pic) + '</span>' +
        '<button class="gm-speak" type="button" data-say="' + esc(r.word) + '">Hear it</button>' +
      '</div>' +
      '<div class="gm-slots">' + slots + '</div>' +
      '<div class="gm-letters">' + r.letters.map(function (ch, i) {
        return '<button class="gm-letter" type="button" data-i="' + i + '">' + esc(ch) + '</button>';
      }).join('') + '</div>' +
      '<div class="gm-actions"><button class="gm-btn gm-btn--quiet" type="button" data-clear>Start again</button></div>';
    wireSay(host);
    var typed = [];
    var slotEls = host.querySelectorAll('.gm-slot');
    var letterEls = host.querySelectorAll('.gm-letter');
    function paint() {
      Array.prototype.forEach.call(slotEls, function (s, i) {
        s.textContent = typed[i] || '';
        s.classList.toggle('gm-slot--filled', !!typed[i]);
      });
    }
    Array.prototype.forEach.call(letterEls, function (btn) {
      btn.addEventListener('click', function () {
        if (run.locked || typed.length >= r.answer.length) return;
        typed.push(btn.textContent);
        btn.disabled = true;
        paint();
        if (typed.length === r.answer.length) {
          var ok = typed.join('') === r.answer.join('');
          Array.prototype.forEach.call(slotEls, function (s) { s.classList.add(ok ? 'gm-slot--ok' : 'gm-slot--no'); });
          if (ok) speak(r.word, 0.9);
          answer(ok, r.word);
        }
      });
    });
    var clear = host.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', function () {
      if (run.locked) return;
      typed = [];
      Array.prototype.forEach.call(letterEls, function (b) { b.disabled = false; });
      paint();
    });
    setTimeout(function () { speak(r.word); }, 220);
  }

  function renderSentence(host, r) {
    host.innerHTML =
      '<p class="gm-ask">Put the words in order.<small>' + esc(run.student.name) + ', tap a word to add it.</small></p>' +
      '<div class="gm-sentence" data-answer></div>' +
      '<div class="gm-letters" data-bank></div>' +
      '<div class="gm-actions"><button class="gm-btn gm-btn--quiet" type="button" data-clear>Start again</button></div>';
    var bank = host.querySelector('[data-bank]');
    var answerRow = host.querySelector('[data-answer]');
    var chosen = [];
    function paint() {
      answerRow.innerHTML = r.answer.map(function (_, i) {
        return '<span class="gm-sent-slot' + (chosen[i] ? ' gm-sent-slot--filled' : '') + '">' + esc(chosen[i] || '') + '</span>';
      }).join('');
    }
    paint();
    r.tokens.forEach(function (t) {
      var b = document.createElement('button');
      b.className = 'gm-letter';
      b.type = 'button';
      b.style.fontFamily = 'var(--font-text)';
      b.style.fontSize = '1rem';
      b.textContent = t;
      b.addEventListener('click', function () {
        if (run.locked || chosen.length >= r.answer.length) return;
        chosen.push(t);
        b.disabled = true;
        paint();
        if (chosen.length === r.answer.length) {
          var ok = chosen.join(' ') === r.answer.join(' ');
          if (ok) speak(r.text, 0.9);
          answer(ok, r.answer.filter(function (x) { return x.length > 3; })[0] || r.answer[0]);
        }
      });
      bank.appendChild(b);
    });
    var clear = host.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', function () {
      if (run.locked) return;
      chosen = [];
      Array.prototype.forEach.call(bank.querySelectorAll('button'), function (b) { b.disabled = false; });
      paint();
    });
  }

  function renderPairs(host, r) {
    var cards = [];
    r.pairs.forEach(function (p, i) {
      cards.push({ id: i, type: 'pic', p: p.p, w: p.w });
      cards.push({ id: i, type: 'word', w: p.w });
    });
    cards = shuffle(cards);
    host.innerHTML =
      '<p class="gm-ask">Find the pairs.<small>A word and its picture. ' + esc(run.student.name) + ', tap two cards.</small></p>' +
      '<div class="gm-pairs">' + cards.map(function (c, i) {
        return '<button class="gm-pair" type="button" data-i="' + i + '"><span class="back">?</span></button>';
      }).join('') + '</div>';
    var els = host.querySelectorAll('.gm-pair');
    var open = [], done = 0, wrong = 0, busy = false;
    function face(c) {
      if (c.type === 'pic') return '<span class="pic">' + picHTML(c.p) + '</span>';
      return '<span>' + esc(c.w) + '</span>';
    }
    Array.prototype.forEach.call(els, function (btn, i) {
      btn.addEventListener('click', function () {
        if (busy || btn.classList.contains('gm-pair--done') || btn.classList.contains('gm-pair--open')) return;
        btn.classList.add('gm-pair--open');
        btn.innerHTML = face(cards[i]);
        open.push(i);
        if (open.length === 2) {
          var a = cards[open[0]], b = cards[open[1]];
          if (a.id === b.id && a.type !== b.type) {
            good();
            open.forEach(function (k) { els[k].classList.add('gm-pair--done'); });
            open = [];
            done++;
            if (done === r.pairs.length) {
              run.locked = true;
              setTimeout(function () {
                run.items = r.pairs.map(function (p) { return { k: 'w:' + p.w, ok: true }; });
                run.score = r.pairs.length;
                run.rounds = r.pairs.slice();
                run.i = 0;
                finish();
              }, 500);
            }
          } else {
            bad();
            wrong++;
            busy = true;
            var keep = open.slice();
            open = [];
            setTimeout(function () {
              keep.forEach(function (k) {
                els[k].classList.remove('gm-pair--open');
                els[k].innerHTML = '<span class="back">?</span>';
              });
              busy = false;
            }, 780);
          }
        }
      });
    });
  }

  function ico(paths) {
    return '<svg class="card-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }

  window.GMGAMES = [
    { id: 'listen', name: 'Listen', line: 'Hear a word, then pick it.', kidsLine: 'Hear a word, then tap its picture.', ico: ico('<path d="M4 9.5h3.2L13 5.4v13.2L7.2 14.5H4z"/><path d="M16.4 8.6a4.6 4.6 0 0 1 0 6.8"/>'), kids: true, teens: true },
    { id: 'pairs', name: 'Pairs', line: 'Turn two cards: a word and its picture.', ico: ico('<rect x="3.6" y="6.4" width="9" height="12" rx="1.6"/><rect x="11.4" y="4.6" width="9" height="12" rx="1.6"/>'), kids: true, teens: false },
    { id: 'sound', name: 'First sound', line: 'Which sound does the word start with?', ico: ico('<path d="M4 18V7M4 7h6M10 7 6.6 18M13.4 18V11h3.2a2.4 2.4 0 0 1 0 4.8h-3.2M19.4 11v7"/>'), kids: true, teens: true },
    { id: 'spell', name: 'Build the word', line: 'Tap the letters in the right order.', ico: ico('<path d="M4.6 19.4h4l10-10a2.2 2.2 0 0 0-3.1-3.1l-10 10z"/><path d="M14.4 7.4 16.6 9.6"/>'), kids: true, teens: true },
    { id: 'sentence', name: 'Sentence', line: 'Put the words in order to make a sentence.', ico: ico('<path d="M4 8h16M4 12h10M4 16h13"/><path d="M17.4 19.4 20 17l-2.6-2.4"/>'), kids: true, teens: true },
    { id: 'duel', name: 'Beat the robot', line: 'Eight quick rounds, before the robot.', ico: ico('<rect x="5" y="8" width="14" height="10" rx="2.4"/><circle cx="9.6" cy="13" r="1.2"/><circle cx="14.4" cy="13" r="1.2"/><path d="M12 8V5.4M9 18v2M15 18v2"/>'), kids: true, teens: true },
    { id: 'review', name: 'Today’s review', line: 'Only the words that are due today.', ico: ico('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.4V9h-4.6"/>'), kids: true, teens: true }
  ];

  window.GMGames = {
    start: start, stop: stop, speak: speak, picHTML: picHTML, esc: esc, shuffle: shuffle
  };
})();
