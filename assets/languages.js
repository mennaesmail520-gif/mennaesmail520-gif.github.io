/* The languages line, in one place.
   ------------------------------------------------------------------
   The home page and the CV say the same sentence about her languages, and it
   is written here once so the two can never drift apart. A page takes part by
   putting data-languages on an element; the sentence is written into it when
   the page loads. Nothing is sent anywhere and nothing is stored.

   Settled by Menna on 21 December 2026: Spanish is a language she studied,
   not one she works in, so it stays out of the first half and the direction is
   English into Arabic. To change the wording, edit SENTENCE below and both
   pages change with it. */
(function () {
  'use strict';

  var SENTENCE = 'Arabic and English, with Spanish studied at university. Translation from English into Arabic.';

  function fill() {
    var nodes = document.querySelectorAll('[data-languages]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = SENTENCE;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
