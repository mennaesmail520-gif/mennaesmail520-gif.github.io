/* ============================================================
   Screens: who is playing, the roster, one student, certificates.
   ============================================================ */
(function () {
  'use strict';

  var C = window.GM_CURRICULUM;
  var Store = window.GMStore;
  var G = window.GMGames;
  var esc = G.esc;

  var AVATARS = ['🐣', '🦊', '🐼', '🦉', '🐨', '🦁', '🐢', '🦄', '🐳', '🌟', '🍀', '🚀'];
  var state = { activeId: null, view: 'play', detailId: null };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function stageById(id) {
    for (var i = 0; i < C.stages.length; i++) if (C.stages[i].id === id) return C.stages[i];
    return C.stages[0];
  }
  var LEVEL_NO = { F: 'Level 1', '1': 'Level 2', '2': 'Level 3', '3': 'Level 4' };
  function stageLine(st) {
    var s = stageById(st.stage);
    if (st.mode === 'teens') return 'Stage ' + (C.stages.indexOf(s) + 1);
    return s.name + ' · ages ' + s.age + ' · ' + s.cefr;
  }
  /* The stage is a level. The age band belongs to the child layout only: a
     sixteen-year-old beginner sits on the low stages and must not be told the
     stage is for six-year-olds. Same rule as the course name, which the teen
     layout already hides. */
  function stageOptionText(s, mode) {
    var n = C.stages.indexOf(s) + 1;
    /* the four primary stages keep their age band out of the teen list: a
       sixteen-year-old beginner sits on Stage 1 and is not told it is for
       four-year-olds. The stages written for teenagers and adults are chosen
       by age, so their band stays in the list either way. */
    var showAge = mode !== 'teens' || s.mode === 'teens';
    return 'Stage ' + n + ' \u00b7 ' + s.name + ' \u00b7 ' +
      (showAge ? 'ages ' + s.age + ' \u00b7 ' : '') + s.cefr;
  }
  function paintStageOptions(mode) {
    var form = $('#form-student');
    if (!form || !form.elements.stage) return;
    var sel = form.elements.stage;
    var keep = sel.value;
    sel.innerHTML = C.stages.map(function (s) {
      return '<option value="' + s.id + '">' + esc(stageOptionText(s, mode)) + '</option>';
    }).join('');
    if (keep && sel.querySelector('option[value="' + keep + '"]')) sel.value = keep;
  }
  /* Every stage says which layout it is written for: the four primary stages
     for the child layout, the three above them for teenagers and adults. The
     stage sets the layout when she picks one, and she can still change it. */
  function defaultMode(id) {
    var s = stageById(id);
    return s && s.mode === 'teens' ? 'teens' : 'kids';
  }
  function initials(name) {
    return String(name).trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join('') || '?';
  }
  function face(st) { return st.mode === 'teens' ? initials(st.name) : st.avatar; }
  function paintMode(st) {
    document.body.classList.toggle('mode-teens', !!(st && st.mode === 'teens'));
  }
  function active() {
    var st = state.activeId ? Store.get(state.activeId) : null;
    if (!st) {
      var list = Store.all();
      st = list.length ? list[0] : null;
      state.activeId = st ? st.id : null;
    }
    return st;
  }

  /* ------------------------------------------------------------ tabs */

  function show(view) {
    state.view = view;
    ['play', 'students', 'cert'].forEach(function (v) {
      var panel = $('#view-' + v);
      if (panel) panel.hidden = v !== view;
    });
    $all('.gm-tab').forEach(function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-view') === view ? 'true' : 'false');
    });
    if (view === 'play') renderPlay();
    if (view === 'students') renderStudents();
    if (view === 'cert') renderCert();
  }

  /* ------------------------------------------------------------ the chips */

  function renderWho() {
    var host = $('#gm-who');
    if (!host) return;
    var list = Store.all();
    var html = '<span class="gm-who-label">Playing as</span>';
    if (!list.length) {
      html += '<button class="gm-chip gm-chip--add" type="button" data-add>＋ Add a student</button>';
    } else {
      list.forEach(function (s) {
        html += '<button class="gm-chip" type="button" data-id="' + s.id + '" aria-pressed="' +
          (s.id === state.activeId ? 'true' : 'false') + '"><span class="av">' + esc(face(s)) + '</span>' + esc(s.name) + '</button>';
      });
      html += '<button class="gm-chip gm-chip--add" type="button" data-add>＋ New</button>';
    }
    host.innerHTML = html;
    $all('.gm-chip[data-id]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeId = b.getAttribute('data-id');
        Store.setting('activeId', state.activeId);
        paintMode(active());
        renderWho();
        if (state.view === 'play') renderPlay();
        if (state.view === 'cert') renderCert();
      });
    });
    var add = $('[data-add]', host);
    if (add) add.addEventListener('click', function () { openStudent(null); });
  }

  /* ------------------------------------------------------------ play */

  function renderPlay() {
    var st = active();
    var hello = $('#gm-hello');
    var grid = $('#gm-games');
    if (!hello || !grid) return;
    if (!st) {
      hello.innerHTML = '<div><h2>No students yet.</h2><p class="sub">Add a name first: the child sees it on every screen, and every answer goes into their record.</p></div>' +
        '<div class="gm-facts"><button class="gm-btn gm-btn--main" type="button" data-add-first>Add a student</button></div>';
      grid.innerHTML = '';
      var b = $('[data-add-first]', hello);
      if (b) b.addEventListener('click', function () { openStudent(null); });
      return;
    }
    var stage = stageById(st.stage);
    var stats = Store.stats(st.id);
    paintMode(st);
    hello.innerHTML =
      '<div><h2>' + (st.mode === 'teens' ? '' : '<span class="av">' + esc(face(st)) + '</span>') +
        (st.mode === 'teens' ? 'Ready, ' : 'Hello, ') + esc(st.name) + (st.mode === 'teens' ? '.' : '!') + '</h2>' +
        '<p class="sub">' + esc(stageLine(st)) +
        (st.mode === 'teens' || !/^Level/.test(stage.course || '') ? '' : ' · ' + esc(C.source.course.split('(')[0].trim()) + ' ' + esc(stage.course)) + '</p></div>' +
      '<div class="gm-facts">' +
        '<div class="gm-fact">Words due<b>' + stats.due + '</b></div>' +
        '<div class="gm-fact">Words secure<b>' + stats.secure + '</b></div>' +
        '<div class="gm-fact">Games played<b>' + stats.sessions + '</b></div>' +
      '</div>';

    var unit = currentUnit(st);
    var sel = $('#gm-unit-select');
    if (sel) {
      sel.innerHTML = stage.units.map(function (u) {
        var label = st.mode === 'teens' ? 'Unit ' + u.n : 'Unit ' + u.n + ' · ' + esc(u.q);
        return '<option value="' + u.n + '"' + (u.n === unit.n ? ' selected' : '') + '>' + label + '</option>';
      }).join('');
      sel.onchange = function () {
        Store.update(st.id, { unit: +sel.value });
        renderPlay();
      };
    }
    var q = $('#gm-unit-q');
    if (q) q.textContent = (unit.g && st.mode !== 'teens') ? 'Grammar in this unit: ' + unit.g : '';

    var mode = st.mode === 'teens' ? 'teens' : 'kids';
    grid.innerHTML = window.GMGAMES.filter(function (g) { return g[mode]; }).map(function (g) {
      var best = bestOf(st, g.id);
      return '<button class="gm-card" type="button" data-game="' + g.id + '">' +
        '<span class="ico">' + g.ico + '</span>' +
        '<span class="name">' + esc(g.name) + '</span>' +
        '<span class="line">' + esc(mode === 'kids' && g.kidsLine ? g.kidsLine : g.line) + '</span>' +
        '<span class="best">' + (best ? 'Best ' + best : 'Not played yet') + '</span>' +
      '</button>';
    }).join('');
    $all('.gm-card', grid).forEach(function (card) {
      card.addEventListener('click', function () {
        G.start(st, card.getAttribute('data-game'));
      });
    });
  }

  function currentUnit(st) {
    var stage = stageById(st.stage);
    for (var i = 0; i < stage.units.length; i++) if (stage.units[i].n === (st.unit || 1)) return stage.units[i];
    return stage.units[0];
  }

  function bestOf(st, game) {
    var best = 0;
    st.sessions.forEach(function (s) {
      if (s.game === game && s.total) best = Math.max(best, Math.round((s.score / s.total) * 100));
    });
    return best ? best + '%' : '';
  }

  window.GMUI = {
    refreshPlay: function () { renderWho(); if (state.view === 'play') renderPlay(); },
    openCert: function (id) { state.activeId = id; show('cert'); }
  };

  /* ------------------------------------------------------------ the roster */

  function renderStudents() {
    var host = $('#view-students');
    if (state.detailId) return renderStudent(state.detailId);
    var list = Store.all();
    var rows = list.map(function (s) {
      var stats = Store.stats(s.id);
      var stage = stageById(s.stage);
      var progress = stats.wordsTouched ? Math.round((stats.secure / Math.max(stats.wordsTouched, 1)) * 100) : 0;
      return '<tr>' +
        '<td><span class="rb-name"><span class="av">' + esc(face(s)) + '</span><button type="button" data-open="' + s.id + '">' + esc(s.name) + '</button></span></td>' +
        '<td>' + (s.mode === 'teens' ? 'Stage ' + (C.stages.indexOf(stage) + 1) : esc(stage.name)) +
          '<br><span class="rb-num" style="font-size:.74rem;color:var(--text-3)">' +
          esc(s.mode === 'teens' ? 'teen and adult layout' : stage.age) + '</span></td>' +
        '<td class="rb-num">' + stats.sessions + '</td>' +
        '<td class="rb-num">' + stats.accuracy + '%</td>' +
        '<td class="rb-num">' + stats.secure + '</td>' +
        '<td class="rb-num">' + stats.learning + '</td>' +
        '<td class="rb-num">' + stats.due + '</td>' +
        '<td><span class="rb-bar"><span class="track"><span class="fill" style="width:' + progress + '%"></span></span><span class="rb-num">' + progress + '%</span></span></td>' +
        '<td class="rb-num">' + (stats.last ? esc(stats.last) : '—') + '</td>' +
      '</tr>';
    }).join('');
    host.innerHTML =
      '<div class="rb-top"><h2>My students</h2><div class="rb-tools">' +
        '<button class="gm-btn gm-btn--main" type="button" data-add>Add a student</button>' +
        '<button class="gm-btn" type="button" data-export>Save a backup</button>' +
        '<button class="gm-btn" type="button" data-import>Open a backup</button>' +
      '</div></div>' +
      (list.length
        ? '<div class="rb-wrap"><table class="rb-table"><thead><tr>' +
            '<th>Student</th><th>Stage</th><th>Games</th><th>Right</th><th>Secure</th><th>Learning</th><th>Due</th><th>Progress</th><th>Last</th>' +
          '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
          '<p class="gm-note">Secure means the word was answered right on three different days. Due means it is time to see it again. Progress is the share of the words touched that are secure. A backup is a file of real children\'s names: keep it out of the repository and never send it in a message. Initials are enough if you would rather not write a full name.</p>'
        : '<div class="rb-wrap"><p class="rb-empty">No students yet. Add the first name and the record starts from their first game.</p></div>') +
      '<input type="file" accept="application/json,.json" id="gm-import-file" hidden>';

    $all('[data-open]', host).forEach(function (b) {
      b.addEventListener('click', function () { state.detailId = b.getAttribute('data-open'); renderStudents(); });
    });
    var add = $('[data-add]', host);
    if (add) add.addEventListener('click', function () { openStudent(null); });
    var exp = $('[data-export]', host);
    if (exp) exp.addEventListener('click', exportBackup);
    var imp = $('[data-import]', host);
    var file = $('#gm-import-file');
    if (imp && file) {
      imp.addEventListener('click', function () { file.click(); });
      file.addEventListener('change', function () {
        var f = file.files && file.files[0];
        if (!f) return;
        var reader = new FileReader();
        reader.onload = function () {
          var res = Store.importJSON(String(reader.result));
          if (res.ok) {
            alert('Backup opened. ' + res.added + ' new student(s), ' + res.merged + ' merged.');
            renderWho(); renderStudents();
          } else {
            alert(res.why);
          }
        };
        reader.readAsText(f);
      });
    }
  }

  function exportBackup() {
    var blob = new Blob([Store.exportJSON()], { type: 'application/json' });
    var a = document.createElement('a');
    var d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = 'menna-students-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }

  /* ------------------------------------------------------------ one student */

  function renderStudent(id) {
    var host = $('#view-students');
    var st = Store.get(id);
    if (!st) { state.detailId = null; return renderStudents(); }
    var stage = stageById(st.stage);
    var stats = Store.stats(st.id);
    var words = Object.keys(st.items).map(function (k) {
      return { w: k.replace(/^w:/, ''), it: st.items[k], m: Store.mastery(st.items[k]) };
    }).sort(function (a, b) { return a.w.localeCompare(b.w); });
    var dueNow = Store.due(st.id);
    var dueSet = {};
    dueNow.forEach(function (r) { dueSet[r.k] = 1; });
    var sessions = st.sessions.slice(-14).reverse();

    host.innerHTML =
      '<div class="sd-head">' +
        '<div class="sd-id"><span class="av">' + esc(face(st)) + '</span><div>' +
          '<h2>' + esc(st.name) + '</h2>' +
          '<p class="meta">' + esc(stageLine(st)) + ' · ' + (st.mode === 'teens' ? 'teen and adult layout' : 'child layout') +
            ' · unit ' + (st.unit || 1) + ' · since ' + esc(st.createdAt) + '</p>' +
        '</div></div>' +
        '<div class="rb-tools">' +
          '<button class="gm-btn" type="button" data-back>All students</button>' +
          '<button class="gm-btn" type="button" data-edit>Edit</button>' +
          '<button class="gm-btn gm-btn--main" type="button" data-cert>Certificate</button>' +
        '</div>' +
      '</div>' +
      '<div class="sd-stats">' +
        '<div class="sd-stat"><span class="k">Games</span><span class="v">' + stats.sessions + '</span></div>' +
        '<div class="sd-stat"><span class="k">Right</span><span class="v">' + stats.accuracy + '%</span></div>' +
        '<div class="sd-stat"><span class="k">Words secure</span><span class="v">' + stats.secure + '</span></div>' +
        '<div class="sd-stat"><span class="k">Learning</span><span class="v">' + stats.learning + '</span></div>' +
        '<div class="sd-stat"><span class="k">Due today</span><span class="v">' + stats.due + '</span></div>' +
        '<div class="sd-stat"><span class="k">Days in a row</span><span class="v">' + stats.streakDays + '</span></div>' +
      '</div>' +
      (st.note ? '<p class="gm-note">' + esc(st.note) + '</p>' : '') +
      '<p class="sd-h3">Last games</p>' +
      (sessions.length
        ? '<div class="sd-sessions">' + sessions.map(function (s) {
            var g = window.GMGAMES.filter(function (x) { return x.id === s.game; })[0];
            return '<div class="sd-row"><span>' + esc(s.day) + '</span><span class="g">' + esc(g ? g.name : s.game) +
              ' · unit ' + s.unit + '</span><span class="s">' + s.score + '/' + s.total + '</span>' +
              '<span class="s">' + (s.total ? Math.round((s.score / s.total) * 100) : 0) + '%</span></div>';
          }).join('') + '</div>'
        : '<p class="gm-note">No games yet. Pick one on the Play screen.</p>') +
      '<p class="sd-h3">Words (' + words.length + ')</p>' +
      (words.length
        ? '<div class="sd-words">' + words.map(function (x) {
            var cls = dueSet['w:' + x.w] ? 'due' : x.m;
            return '<span class="' + cls + '">' + esc(x.w) + '</span>';
          }).join('') + '</div>' +
          '<p class="gm-note">Green is secure (right on three days), purple is still learning, gold is due today.</p>'
        : '<p class="gm-note">Nothing recorded yet.</p>') +
      '<div class="sd-foot"><button class="gm-btn gm-btn--quiet" type="button" data-delete>Delete this student</button></div>';

    $('[data-back]', host).addEventListener('click', function () { state.detailId = null; renderStudents(); });
    $('[data-edit]', host).addEventListener('click', function () { openStudent(st); });
    $('[data-cert]', host).addEventListener('click', function () { state.activeId = st.id; show('cert'); });
    $('[data-delete]', host).addEventListener('click', function () {
      if (confirm('Delete ' + st.name + ' and every game in their record? This cannot be undone here. Save a backup first if you are not sure.')) {
        Store.remove(st.id);
        state.detailId = null;
        if (state.activeId === st.id) state.activeId = null;
        renderWho(); renderStudents();
      }
    });
  }

  /* ------------------------------------------------------------ add / edit */

  function openStudent(st) {
    var dlg = $('#dlg-student');
    var form = $('#form-student');
    var isNew = !st;
    $('#dlg-student-title').textContent = isNew ? 'Add a student' : 'Edit ' + st.name;
    form.elements.name.value = st ? st.name : '';
    form.elements.stage.value = st ? st.stage : 'F';
    form.elements.mode.value = st ? (st.mode || 'kids') : 'kids';
    /* A new student gets the layout its stage is written for; an existing one
       keeps the layout already in the record. */
    form._modeTouched = !!st;
    paintStageOptions(form.elements.mode.value);
    form.elements.note.value = st ? (st.note || '') : '';
    form.dataset.id = st ? st.id : '';
    var chosen = st ? st.avatar : AVATARS[Math.floor(Math.random() * AVATARS.length)];
    var box = $('#gm-avatars');
    box.innerHTML = AVATARS.map(function (a) {
      return '<button type="button" data-a="' + a + '" aria-pressed="' + (a === chosen ? 'true' : 'false') + '">' + a + '</button>';
    }).join('');
    $all('button', box).forEach(function (b) {
      b.addEventListener('click', function () {
        chosen = b.getAttribute('data-a');
        $all('button', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    form._avatar = function () { return chosen; };
    dlg.showModal();
  }

  function wireDialog() {
    var dlg = $('#dlg-student');
    var form = $('#form-student');
    $('#dlg-student-cancel').addEventListener('click', function () { dlg.close(); });
    form.elements.mode.addEventListener('change', function () {
      form._modeTouched = true;
      paintStageOptions(form.elements.mode.value);
    });
    form.elements.stage.addEventListener('change', function () {
      if (!form._modeTouched) {
        form.elements.mode.value = defaultMode(form.elements.stage.value);
        paintStageOptions(form.elements.mode.value);
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      if (!name) { form.elements.name.focus(); return; }
      var id = form.dataset.id;
      var payload = {
        name: name,
        stage: form.elements.stage.value,
        mode: form.elements.mode.value === 'teens' ? 'teens' : 'kids',
        note: form.elements.note.value.trim(),
        avatar: form._avatar ? form._avatar() : '🐣'
      };
      var st;
      if (id) {
        st = Store.update(id, payload);
      } else {
        st = Store.add(payload);
      }
      state.activeId = st.id;
      Store.setting('activeId', st.id);
      dlg.close();
      paintMode(active());
      renderWho();
      if (state.view === 'students') { state.detailId = null; renderStudents(); }
      if (state.view === 'play') renderPlay();
      if (state.view === 'cert') renderCert();
    });
  }

  /* ------------------------------------------------------------ certificates */

  function vocabCount(st) {
    var n = 0;
    Object.keys(st.items || {}).forEach(function (k) { if (st.items[k] && st.items[k].ok > 0) n++; });
    return n;
  }

  function renderCert() {
    var host = $('#view-cert');
    var list = Store.all();
    if (!list.length) {
      host.innerHTML = '<div class="rb-wrap"><p class="rb-empty">Add a student first, then the certificate has a name to print.</p></div>';
      return;
    }
    var st = active();
    var stats = Store.stats(st.id);
    var secure = Store.secureCount(st);
    var met = vocabCount(st);
    var grammar = Store.grammarWorked(st);
    var defaultAward = secure
      ? 'for learning and keeping ' + secure + ' English word' + (secure === 1 ? '' : 's')
      : (met ? 'for building a vocabulary of ' + met + ' English word' + (met === 1 ? '' : 's')
             : 'for excellent work in English');
    var d = new Date();
    var iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    host.innerHTML =
      '<div class="rb-top"><h2>Certificate of achievement</h2><div class="rb-tools">' +
        '<button class="gm-btn gm-btn--main" type="button" data-print>Open and print</button>' +
      '</div></div>' +
      '<p class="gm-hint">A4 landscape, in English, with the child\'s name, what they learned, and the date. In the print dialog choose "Save as PDF" to keep a copy, and untick "Headers and footers" if your browser offers it: that is where a web address would come from.</p>' +
      '<div class="gm-unit" style="margin-top:18px">' +
        '<label class="gm-field" style="margin:0"><span class="lab">Student</span><select class="gm-select" id="cert-student">' +
          list.map(function (s) { return '<option value="' + s.id + '"' + (s.id === st.id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') +
        '</select></label>' +
        '<label class="gm-field" style="margin:0;min-width:220px"><span class="lab">Date</span><input type="date" id="cert-date" value="' + iso + '"></label>' +
      '</div>' +
      '<label class="gm-field"><span class="lab">Award</span><input type="text" id="cert-award" value="' + esc(defaultAward) + '" maxlength="90"></label>' +
      '<p class="gm-note" style="margin:-6px 0 14px">The award carries what ' + esc(st.name) + ' actually learned: ' + secure + ' word' + (secure === 1 ? '' : 's') + ' learned and kept' +
        (grammar.length ? ', and the grammar of the units played (' + esc(grammar.slice(0, 4).join(', ')) + (grammar.length > 4 ? '…' : '') + ')' : '') +
        '. Both come from the record and change by themselves. You can edit the wording.</p>' +
      '<label class="gm-field"><span class="lab">A line about why (optional)</span><input type="text" id="cert-note" placeholder="for learning forty new words and reading every day" maxlength="140"></label>' +
      '<p class="gm-note">In the record: ' + stats.sessions + ' games, ' + stats.secure + ' words secure, ' + stats.accuracy + '% right. The certificate shows these numbers only if you tick the box.</p>' +
      '<label class="gm-field" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="cert-stats" checked style="width:auto"><span style="font-family:var(--font-text);font-size:.86rem;color:var(--text-2)">Show the numbers on the certificate</span></label>';

    var sel = $('#cert-student');
    sel.addEventListener('change', function () {
      state.activeId = sel.value;
      Store.setting('activeId', sel.value);
      renderWho();
      renderCert();
    });
    $('[data-print]', host).addEventListener('click', function () {
      var id = $('#cert-student').value;
      var award = $('#cert-award').value.trim() || 'for excellent work in English';
      var note = $('#cert-note').value.trim();
      var date = $('#cert-date').value || iso;
      var showStats = $('#cert-stats').checked ? '1' : '0';
      var url = 'certificate.html?sid=' + encodeURIComponent(id) +
        '&award=' + encodeURIComponent(award) +
        '&note=' + encodeURIComponent(note) +
        '&date=' + encodeURIComponent(date) +
        '&stats=' + showStats;
      window.open(url, '_blank');
    });
  }

  /* ------------------------------------------------------------ boot */

  function boot() {
    state.activeId = Store.setting('activeId') || null;
    paintMode(active());
    renderWho();
    show('play');
    wireDialog();
    $all('.gm-tab').forEach(function (t) {
      t.addEventListener('click', function () { state.detailId = null; show(t.getAttribute('data-view')); });
    });
    var exit = $('#gm-exit');
    if (exit) exit.addEventListener('click', function () { G.stop(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
