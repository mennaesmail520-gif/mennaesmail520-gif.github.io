/* ============================================================
   The grammar engine.
   One renderer for the section home and for every unit, so the
   units stay data: a unit file says what to notice, what to sort,
   what to read and what to answer, and this file draws it.

   No build step, no network, no framework. Classic script, so a
   page opened straight from the folder still works.
   ============================================================ */
(function () {
  'use strict';

  var L = window.GR_LADDER || { stages: [], steps: [], sources: [], method: [] };
  var Store = window.GMStore || null;
  var C = window.GM_CURRICULUM || null;
  var PICK_KEY = 'menna.grammar.v1';

  /* ---------------------------------------------------------- helpers */

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* Inline markup inside unit text: `word` becomes a highlighted form,
     ~~word~~ a form to avoid, ++word++ a corrected form. */
  function rich(text) {
    return esc(text)
      .replace(/`([^`]+)`/g, '<span class="gr-say">$1</span>')
      .replace(/~~([^~]+)~~/g, '<span class="gr-say gr-say--bad">$1</span>')
      .replace(/\+\+([^+]+)\+\+/g, '<span class="gr-say gr-say--good">$1</span>')
      .replace(/\[ar\]([\s\S]*?)\[\/ar\]/g, '<span class="gr-ar" lang="ar" dir="rtl">$1</span>');
  }

  function node(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function readPick() {
    try { return localStorage.getItem(PICK_KEY) || ''; } catch (e) { return ''; }
  }
  function savePick(id) {
    try { localStorage.setItem(PICK_KEY, id || ''); } catch (e) { /* ignore */ }
  }

  /* ---------------------------------------------------------- the register */

  function students() {
    if (!Store || !Store.all) return [];
    try { return Store.all() || []; } catch (e) { return []; }
  }

  /* The ladder's stages, with the register's own names where it has them.
     Matching is by position, because the ladder and the register are the
     same ladder: the register's stage 1 is this page's stage 1. */
  function ladderStages() {
    var reg = (C && C.stages) || [];
    return L.stages.map(function (s, i) {
      var r = reg[i];
      return {
        n: s.n, tier: s.tier,
        id: (r && r.id) || s.id,
        name: (r && r.name) || s.name,
        age: (r && r.age) || s.age,
        cefr: (r && r.cefr) || s.cefr,
        inRegister: !!r
      };
    });
  }

  function stageIndexFor(student) {
    var reg = (C && C.stages) || [];
    for (var i = 0; i < reg.length; i++) if (reg[i].id === student.stage) return i;
    for (var j = 0; j < L.stages.length; j++) if (L.stages[j].id === student.stage) return j;
    return 0;
  }

  function stageOf(index) { return ladderStages()[index] || ladderStages()[0]; }

  function stepsOf(stageN) {
    return L.steps.filter(function (s) { return s.stage === stageN; });
  }

  /* ---------------------------------------------------------- the voice */

  var voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    var want = ['Google UK English Female', 'Serena', 'Kate', 'Stephanie', 'Daniel', 'Arthur', 'en-GB'];
    for (var w = 0; w < want.length; w++) {
      for (var i = 0; i < vs.length; i++) {
        if ((vs[i].name || '').indexOf(want[w]) >= 0) return vs[i];
      }
    }
    for (var j = 0; j < vs.length; j++) if (/^en(-|_)/i.test(vs[j].lang || '')) return vs[j];
    return null;
  }
  if (window.speechSynthesis) {
    voice = pickVoice();
    window.speechSynthesis.onvoiceschanged = function () { voice = pickVoice(); };
  }

  function canSpeak() { return !!window.speechSynthesis; }

  function speak(text, rate) {
    if (!window.speechSynthesis) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = rate || 0.85;
      u.pitch = 1;
      if (voice) u.voice = voice;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* ---------------------------------------------------------- the pictures */

  function art(key, size) {
    var cls = 'art' + (size === 'lg' ? ' art--lg' : size === 'sm' ? ' art--sm' : '');
    var map = window.GM_EMOJI_ART || {};
    if (map[key]) return '<div class="' + cls + '">' + map[key] + '</div>';
    var drawn = window.GM_ART || {};
    if (drawn[key]) return '<div class="' + cls + '">' + drawn[key] + '</div>';
    return '<div class="' + cls + '"><span class="glyph">' + esc(key) + '</span></div>';
  }

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4 6.2 20.4l1.1-6.4L2.6 9.4l6.5-.9z" fill="#F0B33C"/></svg>';

  /* ---------------------------------------------------------- recording */

  var session = { right: 0, total: 0, items: [] };

  function addResult(key, ok) {
    session.total++;
    if (ok) session.right++;
    session.items.push({ k: key, ok: !!ok });
  }

  function studentById(id) {
    var list = students();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function currentStudent() { return studentById(readPick()); }

  /* One session per finished block, in the same record book the games use. */
  function saveBlock(label) {
    var st = currentStudent();
    if (!st || !Store || !Store.record || !session.items.length) return;
    var unit = window.GR_UNIT || {};
    var stageId = (stageOf((unit.stage || 1) - 1) || {}).id || unit.stageId;
    try {
      Store.record(st.id, {
        game: 'grammar · ' + label,
        stage: stageId,
        unit: unit.courseUnit || 1,
        score: session.right,
        total: session.total,
        items: session.items
      });
    } catch (e) { /* the record book is optional */ }
  }

  function resetBlock() { session = { right: 0, total: 0, items: [] }; }

  /* A block that is tapped many times writes one session, not one per tap. */
  var savedOnce = {};
  function saveOnce(label) {
    if (savedOnce[label]) return;
    savedOnce[label] = true;
    saveBlock(label);
  }

  /* ---------------------------------------------------------- the student bar */

  function renderBar(host, opts) {
    opts = opts || {};
    var list = students();
    host.innerHTML = '';
    var label = node('p', 'gr-bar-label', opts.label || 'Whose lesson is this?');
    host.appendChild(label);

    if (!list.length) {
      host.appendChild(node('p', 'gr-empty',
        'No students in the register yet. Add one on the <a href="/games/">games page</a>, and their stage will be here.')); 
      return;
    }

    var wrap = node('div', 'gr-who');
    var picked = readPick();

    list.forEach(function (st) {
      var idx = stageIndexFor(st);
      var stage = stageOf(idx);
      var b = node('button', 'gr-chip');
      b.type = 'button';
      b.setAttribute('aria-pressed', st.id === picked ? 'true' : 'false');
      b.innerHTML = '<span class="av">' + esc(st.avatar || '🙂') + '</span>' +
        esc(st.name) + ' <span class="st">Stage ' + stage.n + ' · ' + esc(stage.name) + '</span>';
      b.addEventListener('click', function () {
        savePick(st.id === readPick() ? '' : st.id);
        renderBar(host, opts);
        if (opts.onPick) opts.onPick();
      });
      wrap.appendChild(b);
    });

    host.appendChild(wrap);

    var st = currentStudent();
    if (st) {
      var idx = stageIndexFor(st);
      var stage = stageOf(idx);
      var ready = stepsOf(stage.n).filter(function (s) { return s.status === 'ready'; });
      var line = node('p', 'gr-note');
      line.innerHTML = '<b>' + esc(st.name) + '</b> is on Stage ' + stage.n + ' · ' + esc(stage.name) +
        ' · ages ' + esc(stage.age) + ' · ' + esc(stage.cefr) + '. ' +
        (ready.length
          ? 'Ready for this stage: ' + ready.map(function (s) { return '<a href="' + esc(s.href) + '">' + esc(s.title) + '</a>'; }).join(' · ') + '.'
          : 'No step written for this stage yet; the three planned steps are listed below.');
      host.appendChild(line);
    }
  }

  /* ---------------------------------------------------------- index page */

  function renderIndex() {
    var who = document.getElementById('gr-who');
    if (who) {
      renderBar(who, { label: 'Whose lesson is this?', onPick: function () { renderLadder(); } });
    }

    var m = document.getElementById('gr-method');
    if (m) {
      m.innerHTML = L.method.map(function (s) {
        return '<div class="gr-method-step"><span class="gr-method-n">' + esc(s.n) + '</span>' +
          '<h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
      }).join('');
    }

    renderLadder();
    renderSources('gr-sources');
  }

  function renderLadder() {
    var host = document.getElementById('gr-ladder');
    if (!host) return;
    var stages = ladderStages();
    var st = currentStudent();
    var here = st ? stageIndexFor(st) : -1;
    host.innerHTML = '';

    stages.forEach(function (stage, idx) {
      var card = node('section', 'gr-stage');
      card.id = 'stage-' + stage.n;
      if (idx === here) card.setAttribute('data-here', 'true');

      var head = node('div', 'gr-stage-head');
      head.innerHTML = '<span class="gr-stage-n">Stage ' + stage.n + '</span>' +
        '<h3>' + esc(stage.name) + '</h3>' +
        '<span class="gr-stage-meta">ages ' + esc(stage.age) + ' · ' + esc(stage.cefr) + '</span>' +
        (idx === here ? '<span class="gr-here-tag">' + esc(st.name) + '</span>' : '');
      card.appendChild(head);

      var list = node('ul', 'gr-steps');
      stepsOf(stage.n).forEach(function (step) {
        var li = node('li', 'gr-step');
        var right = step.status === 'ready'
          ? '<a class="gr-step-go" href="' + esc(step.href) + '">Open</a>'
          : '<span class="gr-step-soon">' + (step.status === 'next' ? 'Next' : 'To write') + '</span>';
        li.innerHTML = '<span class="gr-step-n">' + step.n + '</span>' +
          '<span class="gr-step-body"><span class="gr-step-t">' + esc(step.title) + '</span>' +
          '<span class="gr-step-d">' + esc(step.line) + ' <em>(' + esc(step.covers) + ')</em></span></span>' + right;
        list.appendChild(li);
      });
      card.appendChild(list);
      host.appendChild(card);
    });
  }

  function sourceItems(only) {
    var list = only && only.length
      ? L.sources.filter(function (s) { return only.indexOf(s.id) >= 0; })
      : L.sources;
    return list.map(function (s) {
      return '<li class="gr-source"><span class="gr-source-cite">' + esc(s.cite) + '</span>' +
        '<span class="gr-source-use">' + esc(s.use) + '</span>' +
        (s.link ? '<a href="' + esc(s.link) + '" target="_blank" rel="noreferrer">Publisher page</a>' : '') +
        '</li>';
    }).join('');
  }

  function renderSources(hostId, only) {
    var host = document.getElementById(hostId);
    if (!host) return;
    host.innerHTML = sourceItems(only);
  }

  /* ---------------------------------------------------------- unit page */

  function renderUnit() {
    var U = window.GR_UNIT;
    if (!U) return;
    var host = document.getElementById('gr-unit');
    if (!host) return;

    var bar = document.getElementById('gr-bar');
    if (bar) renderBar(bar, { label: 'For the record: whose lesson is this?' });

    var steps = stepsOf(U.stage);
    var idx = U.step - 1;
    var next = steps[idx + 1];
    var prev = steps[idx - 1];

    var html = '';
    html += '<p class="gr-back"><a href="./">&larr; Grammar, stage by stage</a></p>';
    html += '<header class="gr-unit-head">' +
      '<p class="gr-unit-eyebrow">Stage ' + U.stage + ' · Step ' + U.step + ' · ' + esc(U.stageName) + '</p>' +
      '<h1 class="gr-unit-title">' + esc(U.title) + '</h1>' +
      '<p class="gr-unit-sub">' + rich(U.sub) + '</p>' +
      '<div class="gr-unit-facts">' +
        '<span class="gr-fact"><b>Ages</b> ' + esc(U.age) + '</span>' +
        '<span class="gr-fact"><b>Level</b> ' + esc(U.cefr) + '</span>' +
        '<span class="gr-fact"><b>Course</b> ' + esc(U.covers) + '</span>' +
        '<span class="gr-fact"><b>Time</b> ' + esc(U.minutes) + '</span>' +
      '</div></header>';
    var tier = U.tier || (stageOf((U.stage || 1) - 1) || {}).tier || 'teen';
    host.className = 'gr-unit gr-unit--' + tier;
    host.innerHTML = html;

    /* The student bar sits under the head, not above it, so the page opens
       with the unit rather than with a form. */
    if (bar && bar.parentNode !== host) host.appendChild(bar);

    (U.blocks || []).forEach(function (block) {
      var n = drawBlock(block);
      if (n) host.appendChild(n);
    });

    var foot = node('div', 'gr-next');
    foot.innerHTML = '<p>' + (next
      ? 'Next at this stage: <b>' + esc(next.title) + '</b>' + (next.status === 'ready' ? '' : ' — being written.')
      : 'That is the last step at this stage so far.') + '</p>' +
      '<a href="./">All stages</a>';
    host.appendChild(foot);

    if (prev && prev.status === 'ready') {
      var back = node('p', 'gr-back');
      back.innerHTML = '<a href="' + esc(prev.href) + '">&larr; ' + esc(prev.title) + '</a>';
      host.appendChild(back);
    }
  }

  function blockShell(block, extra) {
    var wrap = node('section', 'gr-block' + (extra ? ' ' + extra : ''));
    var head = '<div class="gr-block-h">' +
      (block.eyebrow ? '<span class="gr-block-eyebrow">' + esc(block.eyebrow) + '</span>' : '') +
      (block.title ? '<h2>' + esc(block.title) + '</h2>' : '') + '</div>';
    if (block.sub) head += '<p class="gr-block-sub">' + rich(block.sub) + '</p>';
    wrap.innerHTML = head;
    return wrap;
  }

  function paras(list, cls) {
    return (list || []).map(function (p) {
      return '<p class="' + (cls || 'gr-p') + '">' + rich(p) + '</p>';
    }).join('');
  }

  function drawBlock(block) {
    if (!block || !block.type) return null;
    switch (block.type) {
      case 'text': return drawText(block);
      case 'notice': return drawNotice(block);
      case 'sort': return drawSort(block);
      case 'rule': return drawRule(block);
      case 'disagree': return drawDisagree(block);
      case 'contrast': return drawContrast(block);
      case 'quiz': return drawQuiz(block);
      case 'teacher': return drawTeacher(block);
      case 'sources': return drawSourceBlock(block);
      case 'kid-listen': return drawKidListen(block);
      case 'kid-choose': return drawKidChoose(block);
      case 'kid-say': return drawKidSay(block);
      case 'kid-me': return drawKidMe(block);
      default: return null;
    }
  }

  /* ---------- plain text ---------- */
  function drawText(block) {
    var wrap = blockShell(block, 'gr-block--plain');
    wrap.innerHTML += paras(block.paras);
    if (block.list) {
      wrap.innerHTML += '<ul>' + block.list.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>';
    }
    return wrap;
  }

  /* ---------- notice: two sentences, one difference ---------- */
  function drawNotice(block) {
    var wrap = blockShell(block);
    var host = node('div', 'gr-pairs');
    resetBlock();

    block.pairs.forEach(function (pair, i) {
      var item = node('div', 'gr-pair');
      item.innerHTML = '<div class="gr-pair-two">' +
        '<p class="gr-pair-line"><span class="lab">A</span>' + rich(pair.a) + '</p>' +
        '<p class="gr-pair-line"><span class="lab">B</span>'+ rich(pair.b) + '</p></div>';
      var opts = node('div', 'gr-opts');
      var reveal = node('p', 'gr-reveal');
      reveal.hidden = true;

      block.options.forEach(function (opt) {
        var b = node('button', 'gr-opt', esc(opt.label));
        b.type = 'button';
        b.addEventListener('click', function () {
          var ok = opt.key === pair.answer;
          b.setAttribute('data-state', ok ? 'right' : 'wrong');
          if (!ok) {
            Array.prototype.forEach.call(opts.children, function (c) {
              if (c.dataset.key === pair.answer) c.setAttribute('data-state', 'right');
            });
          }
          Array.prototype.forEach.call(opts.children, function (c) { c.disabled = true; });
          reveal.hidden = false;
          reveal.innerHTML = rich(pair.why) + (pair.tag ? '<span class="tag">' + esc(pair.tag) + '</span>' : '');
          addResult('n' + (i + 1), ok);
          saveBlock(block.label || 'notice');
          resetBlock();
        });
        b.dataset.key = opt.key;
        opts.appendChild(b);
      });

      item.appendChild(opts);
      item.appendChild(reveal);
      host.appendChild(item);
    });

    wrap.appendChild(host);
    return wrap;
  }

  /* ---------- sort ---------- */
  function drawSort(block) {
    var wrap = blockShell(block);
    var itemsHost = node('div', 'gr-sort-items');
    var bucketsHost = node('div', 'gr-buckets');
    var why = node('p', 'gr-why');
    var selected = null;
    var done = 0;
    resetBlock();

    var remaining = block.items.slice();

    block.items.forEach(function (it, i) {
      var b = node('button', 'gr-sort-item', rich(it.t));
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (b.dataset.done) return;
        if (selected === b) {
          b.setAttribute('aria-pressed', 'false');
          selected = null;
          return;
        }
        if (selected) selected.setAttribute('aria-pressed', 'false');
        selected = b;
        b.setAttribute('aria-pressed', 'true');
        why.innerHTML = 'Now choose where it belongs.';
      });
      b._item = it;
      b._key = 's' + (i + 1);
      itemsHost.appendChild(b);
    });

    block.buckets.forEach(function (bk) {
      var box = node('div', 'gr-bucket');
      box.innerHTML = '<h4>' + esc(bk.title) + '</h4><p>' + esc(bk.note || '') + '</p>' +
        '<ul class="gr-dropped"></ul>' +
        '<button class="gr-bucket-btn" type="button">Put it here</button>';
      var btn = box.querySelector('button');
      btn.addEventListener('click', function () {
        if (!selected) { why.innerHTML = 'Tap a sentence first, then tap the box it belongs in.'; return; }
        var it = selected._item;
        var ok = it.bucket === bk.key;
        selected.dataset.done = ok ? 'right' : 'wrong';
        selected.setAttribute('aria-pressed', 'false');
        var li = node('li', null, (ok ? '✓ ' : '✗ ') + rich(it.t));
        li.setAttribute('data-ok', ok ? 'true' : 'false');
        box.querySelector('.gr-dropped').appendChild(li);
        selected.remove();
        why.innerHTML = '<b>' + (ok ? 'Right.' : 'Not here.') + '</b> ' + rich(it.why);
        addResult(selected._key, ok);
        selected = null;
        done++;
        if (done === block.items.length) {
          saveBlock(block.label || 'sort');
          resetBlock();
          why.innerHTML += ' <b>That is the set finished.</b>';
        }
      });
      bucketsHost.appendChild(box);
    });

    wrap.appendChild(itemsHost);
    wrap.appendChild(bucketsHost);
    wrap.appendChild(why);
    return wrap;
  }

  /* ---------- rule cards ---------- */
  function drawRule(block) {
    var wrap = blockShell(block);
    var host = node('div', 'gr-cards');
    (block.cards || []).forEach(function (c) {
      var card = node('div', 'gr-card');
      card.innerHTML = '<h4>' + esc(c.h) + '</h4>' + paras(c.paras) +
        (c.list ? '<ul>' + c.list.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '') +
        (c.src ? '<span class="gr-src-tag">' + esc(c.src) + '</span>' : '');
      host.appendChild(card);
    });
    wrap.appendChild(host);
    return wrap;
  }

  /* ---------- where the sources disagree ---------- */
  function drawDisagree(block) {
    var wrap = blockShell(block);
    var host = node('div', 'gr-dis');
    (block.items || []).forEach(function (d) {
      var it = node('div', 'gr-dis-item');
      it.innerHTML = '<p class="gr-dis-q">' + rich(d.q) + '</p>' +
        '<div class="gr-dis-two">' +
          '<div class="gr-dis-side"><span class="who">' + esc(d.a.who) + '</span><p>' + rich(d.a.text) + '</p></div>' +
          '<div class="gr-dis-side"><span class="who">' + esc(d.b.who) + '</span><p>' + rich(d.b.text) + '</p></div>' +
        '</div>' +
        '<p class="gr-dis-so"><b>What that means in class:</b> ' + rich(d.so) + '</p>';
      host.appendChild(it);
    });
    wrap.appendChild(host);
    return wrap;
  }

  /* ---------- Arabic contrast ---------- */
  function drawContrast(block) {
    var wrap = blockShell(block);
    var html = paras(block.paras);
    if (block.rows && block.rows.length) {
      html += '<table class="gr-contrast"><thead><tr>' +
        '<th>English</th><th>Arabic</th><th>What is different</th></tr></thead><tbody>' +
        block.rows.map(function (r) {
          return '<tr><td>' + rich(r[0]) + '</td><td><span class="gr-ar" lang="ar" dir="rtl">' + esc(r[1]) + '</span></td><td>' + rich(r[2]) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    wrap.innerHTML += html;
    return wrap;
  }

  /* ---------- quiz ---------- */
  function drawQuiz(block) {
    var wrap = blockShell(block);
    var host = node('div', 'gr-qs');
    var answered = 0;
    var right = 0;
    resetBlock();

    (block.items || []).forEach(function (q, i) {
      var item = node('div', 'gr-q');
      item.innerHTML = '<span class="gr-q-n">' + (block.variant === 'diagnose' ? 'Diagnose' : 'Item') + ' ' + (i + 1) + '</span>' +
        '<p class="gr-q-t">' + rich(q.q) + '</p>';
      var choices = node('div', 'gr-choices');
      var why = node('p', 'gr-q-why');
      why.hidden = true;

      q.choices.forEach(function (choice, ci) {
        var b = node('button', 'gr-choice', rich(choice));
        b.type = 'button';
        b.addEventListener('click', function () {
          var ok = ci === q.correct;
          b.setAttribute('data-state', ok ? 'right' : 'wrong');
          if (!ok) {
            Array.prototype.forEach.call(choices.children, function (c, k) {
              if (k === q.correct) c.setAttribute('data-state', 'right');
            });
          }
          Array.prototype.forEach.call(choices.children, function (c) { c.disabled = true; });
          why.hidden = false;
          why.innerHTML = '<b>' + (ok ? 'Right.' : 'Not this one.') + '</b> ' + rich(q.why);
          addResult('q' + (i + 1), ok);
          answered++;
          if (ok) right++;
          if (answered === block.items.length) {
            saveBlock(block.label || 'practice');
            resetBlock();
            score.hidden = false;
            score.querySelector('b').textContent = right + ' / ' + block.items.length;
            score.querySelector('span').textContent = verdict(right, block.items.length);
          }
        });
        choices.appendChild(b);
      });

      item.appendChild(choices);
      item.appendChild(why);
      host.appendChild(item);
    });

    var score = node('div', 'gr-score');
    score.hidden = true;
    score.innerHTML = '<b>0</b><span></span><button class="again" type="button">Try the set again</button>';
    score.querySelector('.again').addEventListener('click', function () {
      renderUnit();
      var top = document.getElementById('gr-unit');
      if (top) top.scrollIntoView({ block: 'start' });
    });

    wrap.appendChild(host);
    wrap.appendChild(score);
    return wrap;
  }

  function verdict(right, total) {
    var pct = Math.round((right / total) * 100);
    if (pct === 100) return 'Every one. Move to the next step, and bring these back in a week.';
    if (pct >= 75) return 'Solid. Read the two you missed, then take the set again tomorrow.';
    if (pct >= 50) return 'Half and half. Go back to the notice step before trying again.';
    return 'Worth another lesson on this one. Start again from the examples.';
  }

  /* ---------- the teacher panel ---------- */
  function drawTeacher(block) {
    var d = node('details', 'gr-teacher');
    var summary = node('summary');
    summary.innerHTML = '<span class="who">For you, not the student</span>' + esc(block.title || 'Teacher panel');
    d.appendChild(summary);
    var body = node('div', 'gr-teacher-body');
    (block.sections || []).forEach(function (s) {
      body.innerHTML += '<h4>' + esc(s.h) + '</h4>' + paras(s.paras, 'gr-p') +
        (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '');
    });
    d.appendChild(body);
    var wrap = node('section');
    wrap.appendChild(d);
    return wrap;
  }

  /* ---------- sources ---------- */
  function drawSourceBlock(block) {
    var wrap = blockShell(block);
    var ul = node('ul', 'gr-sources', sourceItems(block.ids));
    wrap.appendChild(ul);
    return wrap;
  }

  /* ---------- the child's side ---------- */

  function kidStage(block, inner, footNote) {
    var wrap = node('section', 'gr-kid-stage');
    wrap.innerHTML = inner;
    return wrap;
  }

  function hearButton(text, label) {
    var b = node('button', 'gr-hear');
    b.type = 'button';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L13 5.4v13.2l-5.4-4.1H4z"/><path d="M16.4 9.2a4 4 0 0 1 0 5.6"/><path d="M18.9 6.6a7.6 7.6 0 0 1 0 10.8"/></svg>' +
      '<span>' + esc(label || 'Hear it') + '</span>';
    b.addEventListener('click', function () { speak(text); });
    return b;
  }

  /* pictures the child taps to hear one sentence each */
  function drawKidListen(block) {
    var wrap = blockShell(block);
    var box = node('div', 'gr-kid-stage');
    box.innerHTML = '<p class="gr-kid-ask">' + esc(block.ask) +
      '<small>' + esc(block.hint || 'Tap a picture.') + '</small></p>';
    var pics = node('div', 'gr-pics');

    block.pics.forEach(function (p) {
      var b = node('button', 'gr-pic');
      b.type = 'button';
      b.innerHTML = art(p.emoji, p.size) + '<span class="cap">' + esc(p.cap || p.sentence) + '</span>';
      b.addEventListener('click', function () {
        speak(p.sentence);
        b.setAttribute('data-state', 'right');
        window.setTimeout(function () { b.removeAttribute('data-state'); }, 600);
        addResult('listen:' + p.sentence, true);
        saveOnce('pictures');
      });
      pics.appendChild(b);
    });

    box.appendChild(pics);
    if (!canSpeak()) box.appendChild(node('p', 'gr-said', 'This device will not speak. Read each line aloud: the words are under the picture.'));
    wrap.appendChild(box);
    return wrap;
  }

  /* hear one sentence, tap the picture it describes */
  function drawKidChoose(block) {
    var wrap = blockShell(block);
    var box = node('div', 'gr-kid-stage');
    var head = node('div');
    var said = node('p', 'gr-said');
    var pics = node('div', 'gr-pics');
    var i = 0, right = 0;
    resetBlock();

    function round() {
      var item = block.items[i];
      head.innerHTML = '<p class="gr-kid-ask">' + esc(block.ask) + '<small>Round ' + (i + 1) + ' of ' + block.items.length + '</small></p>';
      pics.innerHTML = '';
      said.textContent = '';
      var order = Math.random() < 0.5 ? [item.right, item.wrong] : [item.wrong, item.right];
      order.forEach(function (pic) {
        var b = node('button', 'gr-pic');
        b.type = 'button';
        b.innerHTML = art(pic.emoji, pic.size) + '<span class="cap">' + esc(pic.cap) + '</span>';
        b._pic = pic;
        b.addEventListener('click', function () {
          var ok = pic === item.right;
          b.setAttribute('data-state', ok ? 'right' : 'wrong');
          if (ok) {
            right++;
            said.textContent = 'Yes. ' + item.say;
            speak(item.say);
            addResult('choose:' + item.say, true);
          } else {
            said.textContent = 'Not that one. Listen again.';
            Array.prototype.forEach.call(pics.children, function (c) {
              if (c._pic === item.right) c.setAttribute('data-state', 'right');
            });
            speak(item.say);
            addResult('choose:' + item.say, false);
          }
          Array.prototype.forEach.call(pics.children, function (c) { c.disabled = true; });
          window.setTimeout(function () {
            i++;
            if (i < block.items.length) round();
            else finish();
          }, ok ? 900 : 1400);
        });
        pics.appendChild(b);
      });
      var hear = hearButton(item.say, 'Hear it again');
      head.appendChild(hear);
    }

    function finish() {
      saveBlock('choose');
      resetBlock();
      head.innerHTML = '<p class="gr-kid-ask">Well done.' + '<small>You got ' + right + ' of ' + block.items.length + '.</small></p>';
      pics.innerHTML = '';
      var again = node('button', 'gr-btn gr-btn--main', 'Again');
      again.type = 'button';
      again.addEventListener('click', function () { i = 0; right = 0; round(); });
      head.appendChild(again);
    }

    box.appendChild(head);
    box.appendChild(pics);
    box.appendChild(said);
    wrap.appendChild(box);
    round();
    return wrap;
  }

  /* repetition: the child says it, the teacher taps the star */
  function drawKidSay(block) {
    var wrap = blockShell(block);
    var box = node('div', 'gr-kid-stage');
    box.innerHTML = '<p class="gr-kid-ask">' + esc(block.ask) +
      '<small>' + esc(block.hint || 'Listen, then say it. Tap the star when it is said.') + '</small></p>';
    var pics = node('div', 'gr-pics');

    block.items.forEach(function (p) {
      var b = node('button', 'gr-pic');
      b.type = 'button';
      b.innerHTML = art(p.emoji) + '<span class="cap">' + esc(p.say) + '</span>' +
        '<span class="gr-stars" aria-hidden="true"><span class="star">' + STAR + '</span></span>';
      b.addEventListener('click', function () {
        if (b.dataset.said) { speak(p.say); return; }
        speak(p.say);
        b.dataset.said = '1';
        b.setAttribute('data-state', 'right');
        b.querySelector('.star').classList.add('on');
        addResult('say:' + p.say, true);
        saveOnce('say it');
      });
      pics.appendChild(b);
    });

    box.appendChild(pics);
    wrap.appendChild(box);
    return wrap;
  }

  /* the child's own name */
  function drawKidMe(block) {
    var wrap = blockShell(block);
    var box = node('div', 'gr-kid-stage');
    var st = currentStudent();
    var name = st ? st.name : 'you';
    var av = st ? (st.avatar || '🙂') : '🙂';
    box.innerHTML = '<p class="gr-kid-ask">' + esc(block.ask) + '<small>' + esc(block.hint || '') + '</small></p>' +
      '<div class="gr-pics"><button class="gr-pic gr-pic--big" type="button">' + art(av) +
      '<span class="cap">' + esc('I am ' + name + '.') + '</span></button></div>';
    var b = box.querySelector('button');
    b.addEventListener('click', function () {
      speak('I am ' + name + '.');
      addResult('me:name', true);
      saveOnce('say your name');
    });
    wrap.appendChild(box);
    return wrap;
  }

  /* ---------------------------------------------------------- go */

  function boot() {
    if (document.getElementById('gr-ladder') || document.getElementById('gr-unit')) {
      if (window.GR_UNIT) renderUnit();
      else renderIndex();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.GR = { speak: speak, canSpeak: canSpeak, stages: ladderStages, stepsOf: stepsOf };
})();
