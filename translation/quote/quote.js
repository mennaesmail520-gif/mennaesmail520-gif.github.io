/* The quote request: builds a plain-text message and opens it in the visitor's
   own email app. Nothing is stored, nothing is sent from this page, and no
   request leaves the browser except the mailto: the visitor's own mail client
   handles. */
(function () {
  'use strict';

  var TO = 'mennaesmail520@gmail.com';
  var form = document.getElementById('quote-form');
  var out = document.getElementById('q-preview');
  var note = document.getElementById('q-note');
  if (!form || !out) return;

  var rows = [
    ['q-service', 'Service'],
    ['q-pair', 'Language pair'],
    ['q-length', 'Length'],
    ['q-deadline', 'Needed by'],
    ['q-format', 'File format'],
    ['q-name', 'Name'],
    ['q-email', 'Email']
  ];

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').replace(/\s+$/, '') : '';
  }

  function body() {
    var lines = ['Quote request: translation', ''];
    for (var i = 0; i < rows.length; i++) {
      var v = val(rows[i][0]);
      if (v) lines.push(rows[i][1] + ': ' + v);
    }
    var notes = val('q-notes');
    if (notes) {
      lines.push('');
      lines.push('Notes:');
      lines.push(notes);
    }
    lines.push('');
    lines.push('Sent from the quote form on mennaesmail520-gif.github.io');
    return lines.join('\n');
  }

  function render() {
    out.textContent = body();
  }

  function mailto() {
    var service = val('q-service');
    var subject = 'Quote request' + (service ? ': ' + service : '');
    return 'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body());
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    window.location.href = mailto();
    note.textContent = 'Your email app should be opening. If nothing happens, the text below is the message: copy it and send it to ' + TO + '.';
  });

  var copy = document.getElementById('q-copy');
  if (copy) {
    copy.addEventListener('click', function () {
      var text = body();
      function selectIt() {
        var range = document.createRange();
        range.selectNodeContents(out);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        note.textContent = 'The text is selected: copy it and send it to ' + TO + '.';
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          note.textContent = 'Copied. Send it to ' + TO + '.';
        }, selectIt);
      } else {
        selectIt();
      }
    });
  }

  render();
})();
