THE SITE AS AN APP ON A PHONE
21 December 2026


WHY THIS FILE IS CALLED README-pwa-21dec.txt
README.txt is on your delete-by-hand list, so a file with that name inside the zip
would put it straight back on the site. Delete this one too once you have pushed,
or keep it outside the repo folder.


WHAT IT DOES
A student opens the site on a phone and adds it to the home screen. It gets your
logo as its icon, opens full screen without the browser bar, and the pages they
have already opened keep working with no internet. It works on Android and on
iPhone. Nothing to pay, and nothing to download from a store.

Two limits, said plainly:
  - The dictionary needs the internet for a word nobody has looked up on that
    phone before. A page they have opened stays open; a new word asks the network.
  - An iPhone on iOS 16.3 or older opens it with the browser bar still showing.
    From iOS 16.4 up it opens like an app.


HOW TO UNZIP
Right click the zip, Extract All, choose Documents\GitHub\MENNA-ISMAIL, and tick
"Replace the files in the destination". The zip holds only the files that changed
or are new, each at its real path, so nothing else on the site is touched.


COMMIT SUMMARY
The site installs as an app: manifest, icons, offline pages, status bar colour;
the IELTS pages stop loading the writing script


NEW FILES (7)
  manifest.webmanifest          tells the phone the name, the colour and the icons
  sw.js                         keeps the pages a student has opened on the phone
  offline.html                  the page shown when a page was never opened
  assets/pwa.js                 registers sw.js and shows the small hint
  icons/icon-192.png            home screen icon
  icons/icon-512.png            home screen icon, large
  icons/maskable-512.png        the same with the margin Android's round mask needs

  The three icons are made from your own logo in assets/logo. No new mark.


CHANGED FILES (34)
  33 pages, two lines each, a theme colour that now matches the page itself, and one
  script taken off the five IELTS pages (all listed below), plus one picture:

  assets/logo/apple-touch-icon-180.png
      Same picture as before with a cream background behind it. The old file had
      transparent corners, and an iPhone paints those black. Nothing else changed.

  index.html
  terms/index.html
  cv/index.html
  cat/index.html
  dictionary/index.html
  subtitles/index.html
  writing/index.html
  ar/teaching/index.html
  ar/phonics/index.html
  phonics/index.html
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
  grammar/index.html
  grammar/unit-s1-1.html
  grammar/unit-s7-1.html
  library/index.html
  library/cat/index.html
  library/confusable-words/index.html
  library/phonetics/index.html
  placement/index.html
  placement/report.html
  assets/library/index.html
  assets/library/phonetics/index.html
  menna-confusable-words-2026-12-18/library/index.html
  menna-confusable-words-2026-12-18/library/confusable-words/index.html


WHAT THE TWO LINES ARE
Every page got exactly this, at the end of its head, before </head>:

  <link rel="manifest" href="/manifest.webmanifest">
  <script src="/assets/pwa.js" defer></script>

The theme colour now matches each page's own background. I read the real background
of all 33 pages from the stylesheet (--ground: #0a0a0d) and set the meta from that,
page by page:

  <meta name="theme-color" content="#0a0a0d">      every dark page
  <meta name="theme-color" content="#e9e4d8">      the certificate, and the placement
                                                 report, which print on a cream sheet

Before this, most pages said #f7f4ec, a cream band over a dark page. In the
installed app that band is the status bar, so it now sits on the same colour as
the site. Eleven pages already said #0a0a0d and were left exactly as they were.
The manifest carries the same pair: theme #0a0a0d, background #0a0a0d, so the
splash before the first screen is dark too.

ielts/index.html and its four papers (listening, reading, speaking, writing) each lose
one line:

  <script type="module" src="/writing/app.js"></script>

That is the research-writing script. It looks for the writing workspace, does not
find it on an IELTS page, and threw an error on every visit there. Nothing on any
of those five pages used it: they have their own /ielts/ielts.js and that is
untouched. The real writing workspace, /writing/, keeps the script and is exactly
as it was.

Nothing else on any page was touched. If you add a new page later, paste the same
two lines into its head and set its theme colour to its own background. A page
without them still works; it just does not offer the install on its own.


DELETE BY HAND
  README-pwa-21dec.txt        this file; it should not stay in the repo


PUSH ORDER
This one goes last. It was built on the repo as it stands today, commit bd3c04e
(21 December, 08:28), which already contains the seven-stage placement update, the
grammar folder and the corrections zip. If you still have any of those three to
push on your machine, push them first and this one after them.

Why it matters: those zips replace whole pages, and this zip adds its two lines to
the same pages. If one of them is pushed after this one, that page goes back to
the version without the two lines, and the phone will not offer to install it from
that page until the two lines are back.


MAY CONFLICT
Every page in the list above is a page one of those three zips also rewrites. The
shared ones, by zip:
  corrections zip:  index.html, terms/, cv/, cat/, dictionary/, subtitles/,
                    writing/, ar/teaching/, ar/phonics/, phonics/, ielts/, games/,
                    library/index.html, library/cat/, library/confusable-words/,
                    library/phonetics/
  placement zip:    index.html, games/index.html, placement/index.html
  grammar zip:      grammar/index.html, grammar/unit-s1-1.html, grammar/unit-s7-1.html
Nothing in this zip changes what any of those pages say. The only thing that would
be lost is the two lines in the head, and re-adding them is the same two lines.


WHAT I CHECKED, AND HOW
I served the site on a local server and opened it in Chrome as a phone (390 x 844),
then read what the browser itself reported.

  - The manifest: Chrome parsed it with no errors and reported no installability
    errors. Name, short name, start at "/", display standalone, theme colour
    #0a0a0d, background #0a0a0d.
  - The theme colour: I read the computed background of all 33 pages in the
    browser and set each meta from it, so every page matches its own ground.
  - The IELTS pages: all five opened after taking the writing script out, with no
    error in the console, and their own quizzes and band calculator still work.
  - The service worker: registers from /sw.js, scope "/", reaches "activated",
    and controls the page.
  - The icons: declared 192x192 and 512x512, and the real pixels are 192x192 and
    512x512. Maskable one has the 20% margin Android needs.
  - Offline, with the server stopped: the homepage still opened from the phone's
    copy, styled and complete. A page never opened showed offline.html instead of
    a browser error.
  - A change on a page shows on the very next load, so the copy on the phone never
    hides an update you have pushed.
  - All 33 pages carry the three lines. No 404s anywhere in the run.
  - The hint appears once, in Arabic and English, sits at the bottom, can be
    closed, and stays away for six weeks after it is closed. It does not appear on
    the certificate or on the placement report.
  - On an Arabic page it reads right to left, with the close button on the left.
  - On an iPhone user agent it says Share, then Add to Home Screen, instead of the
    browser menu.

Not checked, because it needs a real phone: the icon on a real home screen, and
the install prompt a real Android shows.


WHAT YOU DO ON THE PHONE
Open https://mennaesmail520-gif.github.io/ in Chrome on Android or Safari on
iPhone, open the browser menu, and choose "Add to Home screen" (on the iPhone it
is under the Share button). The icon appears; open it once with the internet on so
the pages settle in. If the old version still shows on the site, Ctrl+Shift+R on
the computer, or close and reopen the tab on the phone.
