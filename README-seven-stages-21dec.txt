THE REGISTER REACHES AGE 25: STAGES 5, 6 AND 7
21 December 2026


WHY THIS FILE IS CALLED README-seven-stages-21dec.txt
README.txt and README.md are on your delete-by-hand list, so a file named README.txt
inside the zip would put one back on the site. Delete this one too once you have
pushed, or keep it outside the repo folder.


WHAT IT DOES
The games register stops at four stages today, the last of them Stage 4 for ages 9
to 11. This adds the three stages that were written for older students, so the
register, the games and the placement test all run from age 4 to age 25:

  Stage 5 · Reading for meaning · ages 11–14 · A2 to B1
  Stage 6 · Writing with purpose · ages 14–18 · B1
  Stage 7 · Independent English · ages 18–25 · B1 to B2

Each of the three has six units with its own unit questions, key words and grammar
point. Stages 1 to 4 keep their nine units each and are untouched.

A student on Stage 5, 6 or 7 opens in the layout for teenagers and adults: no
pictures, no stars, a score and a streak, and six games instead of seven, because
Pairs is played with pictures and these stages are words only. If a student on one
of those stages is put on the children's layout instead, Pairs now says so plainly
("No picture cards at this stage") instead of pretending nothing is due.

The placement test gains the two age groups it was missing, 15 to 17 and 18 to 25,
and it now sends a result to the right stage:
  B1 at 15 to 17   →  Stage 6, Writing with purpose
  B1 at 18 to 25   →  Stage 7, Independent English
  A2               →  Stage 4, Longer texts
  A1               →  Stage 3, Reading and writing
  Pre-A1           →  Stage 1, First words
"Set this stage in the register" now sets the layout as well as the stage, so a
teenager or an adult is not handed the children's screen.


HOW TO UNZIP
Right click the zip, Extract All, choose Documents\GitHub\MENNA-ISMAIL, and tick
"Replace the files in the destination". The zip holds only the seven files that
changed, each at its real path, so nothing else on the site is touched.


COMMIT SUMMARY
Stages 5 to 7 in the register up to age 25: a layout for teenagers and adults, and the placement test sending a B1 teenager to Stage 6 and a B1 adult to Stage 7


CHANGED FILES (7)
  games/curriculum.js      the three new stages: six units each, with their unit
                           questions, key words, grammar points, spelling notes and
                           the ten practice sentences for each stage
  games/index.html         the three new stages in the Stage list, the sentence on
                           the page that now says what stages 5 to 7 are, the note
                           under the form, and the source note that says the first
                           four stages come from Cambridge Primary Path and the
                           three above them are written against the CEFR
  games/ui.js              the Stage list is now built from the curriculum rather
                           than typed out, the stage a student is given picks the
                           layout to match, and in the teenagers' list the four
                           primary stages no longer print "ages 4–6" next to a
                           sixteen-year-old
  games/games.js           the Pairs message described above, so an empty game says
                           why it is empty
  placement/index.html     the age groups 15 to 17 and 18 to 25 in place of
                           "15 and over", and the curriculum file loaded
  placement/placement.js   the level-to-stage mapping above, the B1 split by age,
                           and a record started here taking the layout its age calls
                           for
  placement/report.html    the age line on the printed result reads 15 to 17 or
                           18 to 25


WHAT IS NOT IN THIS ZIP
The 20 December zip of this work was a snapshot of whole files from that day, and
it also carried older versions of things you have since changed. None of that is
here. In particular this zip does not touch:

  - the signature comment in games/certificate.html and in games/games.css
  - the footer, the Privacy link, the "How to book" block, or the samples box on
    the homepage
  - any theme colour, and any of the app lines on any page

All of those are on the site as you pushed them this morning. The seven files here
were taken from the 20 December work and put back onto today's site by hand, one
file at a time, so nothing goes backwards.


DELETE BY HAND
  README-seven-stages-21dec.txt   this file; it should not stay in the repo


PUSH ORDER
This one goes last: unzip it after the app zip (website-app-21dec) and after
anything else you still have waiting.

The app zip adds two lines to the head of games/index.html, placement/index.html
and placement/report.html, and this zip replaces those three pages. It replaces
them with today's text plus the seven-stage change, so the two app lines are
already in them and nothing is lost. Unzipping this one first and the app zip
second would also work. What must not happen is one of the older zips (the
corrections, the grammar or the 20 December placement snapshot) going on top of
this one, because those replace whole pages with older text.


WHAT I CHECKED, AND HOW
I put the site together as it will be after both zips: today's repository plus the
app zip, then this change on top. I served it on a local server and drove it in
Chrome at phone width (390 x 844) and at desktop width (1440 x 900), reading what
the browser itself reported.

  - The register offers all seven stages with their ages, in that order, and the
    stage list is built from the curriculum so it cannot drift out of step with it.
  - A student added on Stage 5 saves with that stage and opens in the teenagers'
    and adults' layout: "Ready, <name>", no pictures, six games. A student added on
    Stage 1 still opens in the children's layout with seven.
  - An existing record keeps the layout it already has when its stage is changed,
    and the Layout list in the same dialog changes it. That is how the page was
    written before this change, and I left it that way on purpose: a teacher moving
    a child up should not have the screen change under them without being asked.
  - A child's record moved to Stage 5 and left on the children's layout shows the
    "No picture cards at this stage" message on Pairs, and the other six games work.
  - The placement test, run right through to a result: 18 to 25 at B1 gives Stage 7,
    15 to 17 at B1 gives Stage 6, and "Set the stage in the register" writes the
    stage and the layout together. The printed result reads "age 18 to 25" or
    "age 15 to 17" and carries the same stage.
  - A student started from the placement test at 11 to 14 gets the teenagers'
    layout in the register without anything else being touched.
  - The pages you changed this morning are unchanged: the homepage still has the
    "How to book" block, the Privacy link and the dark theme colour, the
    certificate still says #e9e4d8 with the text signature, and every page still
    carries the two app lines. No page throws an error in the console.
  - The upgrade, on a browser that already has the site as an app and a student in
    the register: with the service worker active and the pages cached, I replaced
    the files the way unzipping does. One ordinary reload brought the seven
    stages, kept the student and their notes exactly as they were, and showed the
    two new age groups in the placement test. Nothing had to be cleared, and
    nothing on the phone needed to be reinstalled. The site asks the network for a
    page first and only falls back to the phone's copy, so a push shows up on the
    next load. If a page ever does look old, Ctrl+Shift+R on the computer, or close
    and reopen the tab on the phone.

Not checked, because it needs a real phone: the same upgrade on her own phone with
the app on the home screen. Nothing in this change touches the records, and the
test above is the closest a desktop browser gets to that.


FOR HER, IN ONE LINE
The register now goes up to age 25, and a teenager or an adult gets their own
screen instead of the children's one.
