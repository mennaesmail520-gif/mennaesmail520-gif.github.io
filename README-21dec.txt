WEBSITE CORRECTIONS AND ADDITIONS
21 December 2026

This is called README-21dec.txt, not README.txt, on purpose: README.txt is one of the
files you asked me to delete from the site root, and a file with that name inside this
zip would put it straight back. Delete this one too once you have pushed, or keep it
outside the repo folder.


HOW TO UNZIP
Right click the zip, choose Extract All, choose the folder Documents\GitHub\MENNA-ISMAIL,
and tick "Replace the files in the destination". The zip holds only the files that
changed, each at its real path, so nothing else on the site is touched.


COMMIT SUMMARY
Text corrections, credits and privacy sections, Arabic teaching and phonics pages, sitemap


CHANGED FILES (26)
  index.html
  terms/index.html
  robots.txt
  phonics/index.html
  phonics/front.js
  phonics/data.js
  phonics/lessons/index.html
  phonics/record/index.html
  phonics/teach/index.html
  ielts/index.html
  ielts/listening/index.html
  ielts/reading/index.html
  ielts/speaking/index.html
  ielts/writing/index.html
  games/index.html
  games/certificate.html
  games/games.css
  library/index.html
  library/cat/index.html
  library/confusable-words/index.html
  library/phonetics/index.html
  cat/index.html
  cv/index.html
  dictionary/index.html
  subtitles/index.html
  writing/index.html

NEW FILES (3)
  ar/teaching/index.html     the Arabic Teaching page for parents
  ar/phonics/index.html      the Arabic Phonics page for parents
  sitemap.xml                the sitemap, at the site root


DELETE BY HAND (unzipping cannot delete anything)
  README.md
  README.txt
  library-index.diff
  menna-confusable-words-2026-12-18/     the whole folder; library/confusable-words/ is the live one

  These are working notes rather than pages, and I am listing them rather than deciding
  for you. Each is a short file about how a section was built, not part of the site:
  phonics/README.txt
  phonics/sounds/README.txt
  library/phonetics/README.md
  library/poetry/README.md
  library/research/README.md
  library/shakespeare/README.md
  Keep phonics/sounds/CREDITS.txt: that one is a real credit file for the recordings,
  not a note.


PUSH ORDER, BEFORE YOU UNZIP THIS ONE
Two of my zips are still unpushed on your side: the seven-stage placement update
(placement/, the games register, the site menu) and the new grammar/ folder. This zip
was built on what is on GitHub today, so it does not contain either of them.

Unzip in this order:
  1. the seven-stage placement zip
  2. the grammar zip
  3. this one

MAY CONFLICT
These files in this zip are also touched by those two zips, because the menu and the
footer live in every page:
  index.html
  phonics/index.html
  games/index.html
  phonics/lessons/index.html, phonics/record/index.html, phonics/teach/index.html
If the Grammar link disappears from the menu after unzipping all three, that is this
zip's older copy of the page winning. Tell me and I will send a one-line patch for the
pages involved; nothing else in them is affected.


WHAT CHANGED, ITEM BY ITEM

A. TEXT ACCURACY
1. Phonics, the chart of sounds: the note on the th set now reads "Two letters, one
   sound, except th: th has two sounds, one with the voice and one without." I kept your
   sentence word for word and changed only the "only one" claim, because the same chart
   has oo above it with a long sound and a short one, and the old line contradicted it.
2. Phonics, the ck note, in two places (the chart and lesson 5): now "ck comes straight
   after a short vowel, in the same syllable." Lesson 5 keeps its two examples: sock, duck.
3. IELTS, results: computer-based results now read "usually 1 to 2 days, up to 5 in some
   countries", and paper-based reads 13 days "where a country still offers it". A new
   line under it says paper-based testing is being phased out in 2026, that the date
   depends on the country, and links the IELTS partners' announcement of 5 March 2026
   and the British Council page on what each country still offers. The "Rests on" line
   at the foot of that section now names the announcement and is dated 21 Dec 2026.
4. Phonics landing page: the sentence about taps now says a child's progress stays on
   their own device in the browser and is not sent anywhere, that the site counts
   visitors and that is the only thing it collects, and links the new Privacy section.

B. REMOVED FROM THE PUBLIC SITE
See DELETE BY HAND above. Nothing was removed from the zip's files: a zip cannot delete,
so the list is yours to do by hand.

C. BROKEN THINGS
1. games/certificate.html does not ask for /games/signature.png. I checked the file on
   GitHub and the file the live site serves: the path appears only inside two comments
   that explain how to swap in a photograph one day, and the signature itself has been
   text in Great Vibes for a while, so no broken image is being requested and no broken
   icon can appear. I rewrote both comments (in certificate.html and in games.css) so
   nobody copies that path again; nothing visible changed.
2. Homepage, Translation: the "Your work goes here ... Nothing is claimed here yet" box
   is gone. A comment sits in its place, marked TODO, where a samples section can go.

D. LEGAL AND HONESTY
1. terms/index.html, section 03: a paragraph now says the dictionary data is an exception
   to the "no dataset, no model" clause. It is Wiktionary through kaikki.org, it stays
   under CC BY-SA and GFDL, anyone may reuse it under those licences, and the clause
   covers your own writing, teaching material, translations, design and code instead.
2. terms/index.html, new section 06 Credits, English and Arabic: the phonics recordings
   with your wording, and the five fonts with their real copyright lines and licence,
   read from the font files' own licence records (all five are SIL Open Font License
   1.1, and none is loaded from another site). The section then says which Library
   images and video still have no credit. The full list of those is at the foot of this
   file for you to fill in.
3. terms/index.html, new section 07 Privacy, English and Arabic: the visitor count and
   abacus.jasoncameron.dev, the two cookies by name (mi_self, mi_instinct) and the fact
   that an ordinary visit sets none, what stays in the browser, and email. The footer of
   every page now has a Privacy link to it.
   The Arabic section was renumbered 08, and its date line now reads 21 December 2026.

E. ADDITIONS
1. /ar/teaching/ and /ar/phonics/: Arabic pages for parents, right to left, in Amiri,
   with the same header and footer as the rest of the site. Each translates the existing
   text and adds nothing new. A switch on each page goes back to English, and the English
   Teaching section and the English phonics page each carry a link to its Arabic page.
   The phonics chart itself is interactive JavaScript on the English page, so the Arabic
   page links to it rather than copying it.
2. Homepage, Teaching: a "How to book" block with the four facts left as marked TODOs.
   The Arabic Teaching page carries the same block, translated, with the same TODOs.
3. sitemap.xml at the root, listing all 24 pages, and a Sitemap line in robots.txt.


WHAT I NEED FROM YOU (the TODOs)
  - How to book: the price of a lesson, whether there is a trial lesson and whether it is
    free, the days and hours, and the time zone. Two places: the homepage Teaching
    section and /ar/teaching/.
  - Credits: a source and a licence for each item in the list at the foot of this file,
    or your word that you made it, in which case I will say so instead.
  - Samples: the CV lists Dune: Part Two and The Slumber Party, so a first credit, a
    sample subtitle file or a before-and-after passage can go where the box was. Send me
    whichever you are happy to publish and I will build it.
  - Your voice on the Arabic pages: I translated them; read them once before you push. If
    you would rather say something differently, tell me and I will change it.

ONE THING TO KNOW ABOUT THE SITEMAP
Every page on the site carries noindex, nofollow, which is what has kept the site out of
search engines so far. A sitemap asks search engines to read the site, and with noindex
on every page they will list nothing. That is not a fault, and I changed nothing about
it: the sitemap is there for the day you decide the site should be findable.


IMAGES AND VIDEO IN library/assets WITH NO CREDIT ON THE SITE
There are 118 image and video files there, 115 different assets once the hashed copies
are counted once. Eight carry a credit on the page that shows them: beowulf-manuscript,
chaucer-ellesmere, elizabeth-armada-portrait, milton-1671, johnson-reynolds,
wordsworth-pickersgill, millais-ophelia, woolf-1902. Your own two (menna-logo,
menna-wordmark-2026) need none. The other 105 have no credit anywhere on the site:

  Portraits of critics and theorists (25)
    angelou, aristotle, arnold, beauvoir, bennett, bhabha, engels, fanon, friedan,
    gramsci, hall, hawthorne-portrait, helford, hill, kristeva, leavis, marx, ngugi,
    payne, said, spivak, walker, williams, wollstonecraft, woolf

  Diagrams and illustrations (56)
    allomorphy, americanization, compounding, culture, derivation, epigraph, exam,
    feminism, feministCriticism, identity, inflection, marxist, newCriticism,
    postcolonial, postcolonialCriticism, practical, productivity, psychoanalytic, quiz,
    readerResponse, roots, structuralism, today, types, typology, what,
    prg-acts, prg-conversation, prg-culture, prg-deixis, prg-grice, prg-inference,
    prg-politeness, prg-presupposition, prg-relevance, prg-what,
    sem-acts, sem-context, sem-features, sem-polysemy, sem-roles, sem-sense-reference,
    sem-sense-relations, sem-sign, sem-what, sem-word-meaning,
    syn-agreement, syn-binding, syn-categories, syn-constituency, syn-heads,
    syn-movement, syn-relations, syn-trees, syn-types, syn-what

  Phrasal verb video clips and their stills (12)
    findout, laststraw, payattention, pickup, takepart, turnout (the .mp4 clips)
    clip-findout, clip-laststraw, clip-payattention, clip-pickup, clip-takepart,
    clip-turnout (their .jpg stills)

  Shakespeare scenes (8)
    scaffold-scene-1, governors-hall-scene-2, forest-meeting-scene-3,
    final-procession-scene-4 (the four .mp4 scenes)
    and the four -poster .jpg stills beside them

  Phonetics recordings (4)
    vocal-tract-mri, vocal-tract-mri-poster, stroboscopy, stroboscopy-poster
    The phonetics page says the vocal-fold clip is under CC BY 3.0, but it does not name
    the author or the source video, which CC BY asks for. That one line is worth adding.

  File names are the base names; the eight characters before the extension are a build
  hash and the same asset is one file.


LINK CHECK
Every href and src in the site that points at a local file was checked after the edits:
982 local links across 28 pages, 0 missing. Links inside the Library's own JavaScript
bundle were not in this check and were not changed.


AFTER UNZIPPING
1. GitHub Desktop: Summary "Text corrections, credits and privacy sections, Arabic
   teaching and phonics pages, sitemap"
2. Commit to main, then Push origin
3. Delete the files under DELETE BY HAND
4. Open https://mennaesmail520-gif.github.io/terms/#privacy and /ar/phonics/ and press
   Ctrl+Shift+R
