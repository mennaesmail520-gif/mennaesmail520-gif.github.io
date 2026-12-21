/* The languages line, in one place.
   ------------------------------------------------------------------
   The home page and the CV say the same sentence about her languages, and it
   is written here once so the two can never drift apart. A page takes part by
   putting data-languages on an element; the sentence is written into it when
   the page loads. Nothing is sent anywhere and nothing is stored.

   TODO (Menna): this is the one line to edit. It is the sentence that settles
   a disagreement between the two pages: the CV said "Arabic, English, Spanish
   translator" and the home page said "English into Arabic" only. Both facts
   are kept here, all three languages and the direction, so neither page
   claims more than the other. Change the wording below and both pages change
   with it. If you also translate out of Spanish, say so here; if Spanish is a
   language you studied rather than one you work in, take it out of the first
   half and leave it in the Languages section of the CV. */
(function () {
  'use strict';

  var SENTENCE = 'Arabic, English and Spanish; translation from English into Arabic.';

  function fill() {
    var nodes = document.querySelectorAll('[data-languages]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = SENTENCE;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
