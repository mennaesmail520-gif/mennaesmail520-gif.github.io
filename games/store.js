/* ============================================================
   The record book.
   Everything lives in this browser's localStorage on this device.
   Nothing is uploaded: the site is static and has no server.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'menna.games.v1';
  var INTERVALS = [1, 2, 4, 7, 15, 30, 60];

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayString(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return dayString(new Date()); }
  function addDays(str, n) {
    var p = str.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayString(d);
  }
  function daysBetween(a, b) {
    var pa = a.split('-'), pb = b.split('-');
    var da = new Date(+pa[0], +pa[1] - 1, +pa[2]);
    var db = new Date(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((db - da) / 86400000);
  }

  var db = null;

  function blank() { return { v: 1, students: [], settings: {} }; }

  function load() {
    if (db) return db;
    try {
      var raw = localStorage.getItem(KEY);
      db = raw ? JSON.parse(raw) : null;
    } catch (e) { db = null; }
    if (!db || typeof db !== 'object' || !Array.isArray(db.students)) db = blank();
    if (!db.settings || typeof db.settings !== 'object') db.settings = {};
    db.students.forEach(function (s) {
      if (!Array.isArray(s.sessions)) s.sessions = [];
      if (!s.items || typeof s.items !== 'object') s.items = {};
    });
    return db;
  }

  function save() {
    load();
    db.updated = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      return false;
    }
  }

  function uid() {
    return 'st_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function all() { return load().students.slice(); }

  function get(id) {
    var list = load().students;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function add(data) {
    load();
    var st = {
      id: uid(),
      name: (data.name || '').trim() || 'Student',
      stage: data.stage || 'F',
      mode: data.mode === 'teens' ? 'teens' : 'kids',
      avatar: data.avatar || '🐣',
      note: (data.note || '').trim(),
      createdAt: today(),
      unit: 1,
      sessions: [],
      items: {}
    };
    db.students.push(st);
    save();
    return st;
  }

  function update(id, patch) {
    var st = get(id);
    if (!st) return null;
    Object.keys(patch).forEach(function (k) { st[k] = patch[k]; });
    save();
    return st;
  }

  function remove(id) {
    load();
    db.students = db.students.filter(function (s) { return s.id !== id; });
    if (db.settings.activeId === id) delete db.settings.activeId;
    save();
  }

  function setting(k, v) {
    load();
    if (arguments.length > 1) { db.settings[k] = v; save(); return v; }
    return db.settings[k];
  }

  /* One finished game. items = [{k:'w:cat', ok:true}, ...] */
  function record(id, session) {
    var st = get(id);
    if (!st) return null;
    var t = today();
    (session.items || []).forEach(function (row) {
      if (!row || !row.k) return;
      var it = st.items[row.k];
      if (!it) it = st.items[row.k] = { n: 0, ok: 0, days: [], due: t, streak: 0 };
      it.n++;
      it.last = t;
      if (row.ok) {
        it.ok++;
        if (it.days.indexOf(t) < 0) it.days.push(t);
        it.streak = (it.streak || 0) + 1;
        it.due = addDays(t, INTERVALS[Math.min(it.streak, INTERVALS.length - 1)]);
      } else {
        it.streak = 0;
        it.due = addDays(t, 1);
      }
    });
    st.sessions.push({
      ts: new Date().toISOString(),
      day: t,
      game: session.game || '',
      stage: session.stage || st.stage,
      unit: session.unit || 1,
      score: session.score || 0,
      total: session.total || 0,
      items: (session.items || []).length
    });
    if (st.sessions.length > 400) st.sessions = st.sessions.slice(-400);
    save();
    return st;
  }

  function mastery(it) {
    if (!it || !it.n) return 'new';
    if (it.days && it.days.length >= 3) return 'secure';
    return 'learning';
  }

  function stats(id) {
    var st = get(id);
    var out = {
      sessions: 0, answers: 0, right: 0, accuracy: 0,
      secure: 0, learning: 0, newWords: 0, due: 0, last: '',
      streakDays: 0, wordsTouched: 0, minutes: 0
    };
    if (!st) return out;
    out.sessions = st.sessions.length;
    var t = today();
    Object.keys(st.items).forEach(function (k) {
      var it = st.items[k];
      out.answers += it.n || 0;
      out.right += it.ok || 0;
      var m = mastery(it);
      if (m === 'secure') out.secure++;
      else if (m === 'learning') out.learning++;
      if (it.due && it.due <= t && it.last !== t) out.due++;
      out.wordsTouched++;
    });
    out.accuracy = out.answers ? Math.round((out.right / out.answers) * 100) : 0;
    if (st.sessions.length) {
      out.last = st.sessions[st.sessions.length - 1].day;
      out.streakDays = 0;
      var days = {};
      st.sessions.forEach(function (s) { days[s.day] = 1; });
      var d = t;
      while (days[d]) { out.streakDays++; d = addDays(d, -1); }
    }
    return out;
  }

  /* Which items are due for review, oldest first */
  function due(id, limit) {
    var st = get(id);
    var t = today();
    if (!st) return [];
    var rows = [];
    Object.keys(st.items).forEach(function (k) {
      var it = st.items[k];
      if (it.due && it.due <= t) rows.push({ k: k, it: it });
    });
    rows.sort(function (a, b) { return a.it.due < b.it.due ? -1 : 1; });
    return limit ? rows.slice(0, limit) : rows;
  }

  /* How many words the child has learned and kept: right on three different days. */
  function secureCount(st) {
    var n = 0;
    if (!st) return 0;
    Object.keys(st.items || {}).forEach(function (k) {
      if (mastery(st.items[k]) === 'secure') n++;
    });
    return n;
  }

  /* The grammar of the units this student actually played, in the order met. */
  function grammarLabel(text) {
    var t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) return '';
    var m = t.search(/\s(?:I|you|he|she|it|we|they|the|this|that|these|those|a|an|my|your|his|her|our|their|there|do|does|can|is|are|was|were|what|who|where|when|why|how|yes|no|listen|march|stop|stand|sit|jump|don't)\b/i);
    if (m > 2) t = t.slice(0, m);
    t = t.replace(/[.:;,\/]+$/, '').trim();
    var cut = t.search(/[,:]/);
    if (cut > 3) t = t.slice(0, cut);
    t = t.replace(/\s+/g, ' ').trim().toLowerCase();
    return t;
  }

  /* A few units need a name shorter than their scope-and-sequence sentence. */
  var GRAMMAR_NAMES = {
    'F:6': 'can / can\'t',
    '1:3': 'there is / there are',
    '2:5': 'past simple: irregular verbs',
    '2:7': 'past simple: irregular verbs',
    '2:8': 'comparative adjectives',
    '3:1': 'could / couldn\'t',
    '3:5': 'comparatives',
    '3:6': 'zero conditional',
    '3:8': 'will for the future',
    '3:9': 'will for promises and offers'
  };

  function grammarWorked(st) {
    var C = window.GM_CURRICULUM;
    if (!C || !st) return [];
    var out = [], seen = {};
    (st.sessions || []).forEach(function (s) {
      if (!s || !s.stage || !s.unit) return;
      var key = s.stage + ':' + s.unit;
      if (seen[key]) return;
      seen[key] = 1;
      var stage = null, unit = null;
      C.stages.forEach(function (x) { if (x.id === s.stage) stage = x; });
      if (!stage) return;
      stage.units.forEach(function (u) { if (u.n === s.unit) unit = u; });
      if (!unit || !unit.g) return;
      var label = GRAMMAR_NAMES[s.stage + ':' + s.unit] || grammarLabel(unit.g);
      if (label && out.indexOf(label) < 0) out.push(label);
    });
    return out;
  }

  function exportJSON() {
    load();
    return JSON.stringify(db, null, 1);
  }

  function importJSON(text) {
    var incoming;
    try { incoming = JSON.parse(text); } catch (e) { return { ok: false, why: 'That file is not a backup this page can read.' }; }
    if (!incoming || !Array.isArray(incoming.students)) return { ok: false, why: 'That file does not have a student list in it.' };
    load();
    var added = 0, merged = 0;
    incoming.students.forEach(function (s) {
      if (!s || !s.name) return;
      var match = null;
      db.students.forEach(function (x) { if (x.id === s.id) match = x; });
      if (match) {
        // merge sessions and items rather than losing either side
        var seen = {};
        match.sessions.forEach(function (x) { seen[x.ts] = 1; });
        (s.sessions || []).forEach(function (x) { if (!seen[x.ts]) match.sessions.push(x); });
        Object.keys(s.items || {}).forEach(function (k) {
          var a = match.items[k], b = s.items[k];
          if (!a) { match.items[k] = b; return; }
          a.n += b.n || 0; a.ok += b.ok || 0;
          (b.days || []).forEach(function (d) { if (a.days.indexOf(d) < 0) a.days.push(d); });
          a.streak = Math.max(a.streak || 0, b.streak || 0);
          if (b.due && (!a.due || b.due > a.due)) a.due = b.due;
        });
        merged++;
      } else {
        db.students.push(s);
        added++;
      }
    });
    save();
    return { ok: true, added: added, merged: merged };
  }

  function reset() {
    db = blank();
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  window.GMStore = {
    all: all, get: get, add: add, update: update, remove: remove,
    record: record, stats: stats, due: due, mastery: mastery,
    setting: setting, today: today, addDays: addDays, daysBetween: daysBetween,
    secureCount: secureCount, grammarWorked: grammarWorked, grammarLabel: grammarLabel,
    exportJSON: exportJSON, importJSON: importJSON, reset: reset
  };
})();
