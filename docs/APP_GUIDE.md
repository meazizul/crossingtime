# App Guide — CrossingTime: Crossing Practice

How the app works and how to operate it. Written for someone picking it up for
the first time, including reviewers who are not the intended end user.

---

## 1. The idea

A traveler who is blind or has low vision needs to judge whether the warning
time of an approaching vehicle is long enough to cross. That judgment is a
*felt sense of duration*, and like any physical skill it improves with
calibrated practice and immediate feedback.

This app provides that feedback loop. It does **not** tell the student "you were
1.2 seconds late." It plays back their crossing as rhythm, so the error is felt
in the same modality it will be needed in on the street.

**Design rule that governs everything:** feedback is duration and texture, never
a number.

---

## 1b. Use with an O&M Specialist

The app is meant to be used under the guidance of an Orientation and Mobility
Specialist. It is not a replacement for instruction and does not cover all the
skills needed to cross streets. A notice says so on first run (it cannot be
skipped with Escape, and appears even from the conference link), Home carries
the same line, and Help can show it again.

## 1c. Where the crossing times come from

Every activity compares against two reference times: the **first half of the
street** (traffic from the left) and the **full street** (traffic from the
right; the other way round where vehicles drive on the left, see **Vehicles
drive on the** below). These are measured and set by the O&M Specialist: time at least three
crossings and use the longest, because if it took that long once it may take
that long again. The instructor enters them in **Instructor setup**, or sends
the student a link that sets them (see section 2). The app does not measure
them; a student pressing buttons while crossing a street cannot do that safely
or precisely.

Until both times exist, all four activities stay locked and the Home screen
says where to get them.

---

## 1d. The four activities

The home screen presents them in the order the skill is taught. Each is one
button whose name is its title and description, so a screen reader reads one
item per activity. The instructor can hide any of them.

| # | Activity | What you do | Why |
|---|---|---|---|
| **1** | **Practice my timing** | Tap out how long you think the crossing takes | Develop an accurate sense of your crossing times through practice and feedback |
| **2** | **Comparison preparation** | Wait for the sound, and stop it at your crossing time | Get ready to compare your time to various sample times |
| **3** | **Comparison practice** | Judge a sample warning time as longer, shorter or about the same as your crossing time; optionally, how much | Build the skills you will need to compare your crossing time with actual vehicles |
| **4** | **At the street** | Swipe when you think you detect a vehicle, tap when it passes, then judge | Get warning times of actual vehicles, and compare them with your crossing time |

### 2. Comparison preparation

Choose which crossing. Press **READY**. The app says **"Get ready"** out loud
(with two light taps on the hand), and the button reads **WAIT**. After a wait
the sound starts, like hearing a vehicle, and the button reads **NOW**. Press it
when you think you would finish crossing.

- **The sound** is either a steady sound that keeps going until you press, or
  one short beep then silence. The instructor fixes it, or the student chooses
  under **Options**.
- **Waits vary**: some quick (under 2 seconds), some medium (2 to 5), some long
  (5 to 10), mixed so the same kind never comes three times in a row.
- Pressing before the sound starts is a false start: the app says so and
  records nothing. If nobody presses, the sound stops by itself and nothing is
  recorded.

The replay uses the Practice vocabulary: the sound for as long as you let it
run, your own sound where you pressed, and the right or the wrong sound where
your real crossing time ends.

### 3. Comparison practice

Choose which crossing, then press **Play a sample warning time**. The app plays
a sound whose length stands for a vehicle's warning time: from first detecting
it until it passes in front of you. It is **one steady sound at one loudness**,
with no fade, so a student with hearing loss hears all of it. Two beeps with
silence between is the alternative.

When it ends, a **full-screen answer pad** opens. It never scrolls the page.

- **swipe up** for longer, **swipe down** for shorter, **tap** for about the
  same, anywhere on the pad;
- or the three large buttons on the pad: **Longer than my crossing**, **About
  the same**, **Shorter than my crossing**;
- on a keyboard, the up and down arrow keys.

With a screen reader running, swipes belong to the screen reader, so use the
buttons. Focus lands on **About the same**, so one flick reaches either of the
other two. The instructor can turn the swipe pad off (buttons only).

Right or wrong is given straight away on every channel: the chime or the low
pulse, the haptic pattern, and with visual feedback on, the green circle or the
orange triangle.

Then the **replay**: the sample and your crossing time start together. You hear
the sample, and your own "this is your time" sound (and flash) where your
crossing time ends. There is no right/wrong cue inside the replay. Nothing
starts by itself: press Play for the next sample.

**How much longer or shorter?** If switched on, this is offered only after a
correct "longer" or "shorter" answer. A full-screen button appears: tap to
start, tap again to end, holding the difference in mind. Then one of two
replays, chosen by the instructor:

- **(a) Combined** (the default): the steady sound for the sample warning
  time, the same as when the sample played; your own sound where your crossing
  time ends, and again at your crossing time plus your estimate (for longer) or
  minus it (for shorter), which is where you thought the warning time ended;
  and the right or the wrong sound where the warning time really ended (right if
  your estimate was within the margin). Example: crossing 6 s, sample 8.5 s,
  estimate 3.5 s: sound from 0 to 8.5 s, your sound at 6 s and at 9.5 s, the
  wrong sound at 8.5 s.
- **(b) Like Practice my timing**: the comparison replay, then your sound at
  the start and where your estimate ended, and the right or the wrong sound
  where the true difference ends.

Under **Options**: the sound style, **Sound loudness** (default 100%) and
**Sound pitch** (lowest to high, shared with Comparison preparation) with a
two-second preview, **Start the sample after a random pause**, and the "how
much" switch. Options the instructor has fixed are hidden here.

A note at the top, **"Longer does not mean long enough"**, stays until the
student hides it.

### 4. At the street

The instructions: position yourself as directed by your O&M Specialist, so
you can look or listen for approaching vehicles. Mark whether you are using
**hearing** or **vision**; it is saved with each vehicle.

Press **START**. A full-screen pad opens.

1. **Swipe left or right** the moment you think you detect (see or hear) a
   vehicle, toward the side it comes from. From the left compares with your
   first-half time; from the right, with your full-street time.
2. **Tap** when it passes in front of you. **Swipe down** if it never comes.
3. Then **you judge**: longer, shorter or about the same as your crossing time,
   on the same answer pad as Comparison practice. The app does not give the
   answer first.
4. If switched on, "how much longer or shorter" follows a correct
   longer/shorter answer.

With swipes on (the default) the whole pad below its header is the swipe
area, and there are no buttons. If the instructor sets **Buttons only**, the
pad shows **Vehicle from the left**, **Vehicle from the right**, then **It
passed in front of me** and **It never came** instead. **Back**, top left,
ends the street session; a vehicle in progress is recorded as cancelled.
After a replay, **Play it again** (when the instructor allows it) replays the
last vehicle; it is never recorded.

**VoiceOver (iPhone app):** the pad's swipe area is a Direct Touch area and
the VoiceOver cursor lands on it as the pad opens, so the first swipe or tap
already counts. Turn Direct Touch on for CrossingTime once, from the rotor. Back
is outside the area: touch it, hear "Back", double-tap. VoiceOver's two-finger
scrub does the same as Back. **TalkBack (Android):** swipe with two fingers on
the pad, or double-tap to tap.

**Replay** is set to one of: after every vehicle, only after a wrong answer, or
never (then only the right or wrong sound plays, keeping the street quiet).
Judging can be switched off; the warning time is then recorded without a
verdict.

The app does not use the microphone.

### Progress

Accuracy per activity and a strip showing your recent timing attempts. At the
street, only vehicles you judged count towards the score.

Each activity's box reads as one sentence to a screen reader, for example
"Comparison practice: 56 percent, 9 of 16 correct. How much longer or shorter:
0 of 5 estimates within margin." Cancelled tries are counted apart and never
scored.

**Show my report to send** opens the full report first and puts the cursor at
its start. Nothing is sent automatically, and nothing passes through a server.
Under it, the ways to send:

- **Text to my instructor** opens Messages with the report filled in, and the
  instructor's number when the setup has one.
- **Email to my instructor** appears only when an instructor email is set and
  a mail app can open on this phone. If no mail app opens, the app says so and
  points to the other ways.
- **Send with another app** opens the phone's share menu (WhatsApp, AirDrop,
  Mail, anything).
- **Export for Excel (CSV file)** shares or downloads a spreadsheet file
  (`crossingtime-report-<code>-<date>.csv`), one try per row, with every time
  in seconds. Its date is written as year-month-day and its time of day on a
  24-hour clock, the same on every phone whatever its language, so Excel reads
  them as dates and times (build 21).
- **Copy report** copies the text; **Hide report** closes it.

The report shows the actual times of every try (the sample or warning time,
the crossing time, the difference and the margin, in seconds, with the time of
day), so the instructor can see what was judged. During practice the app
still never shows or says a number of seconds. The report carries the student
code, never a name.

**No session code.** Builds 17 to 31 asked for a session code, for the
SOMA/SWOMA 2026 sessions. Build 32 (5 December 2026) switched it off
(`GS_SESSION_LOCK_ENABLED` in `js/app.js`): all four activities are open on a
fresh install.

---

## 2. Instructor setup

Open **Instructor setup** from Home, or from **Settings** (gear icon). Under
**Crossing times**:

| Field | Meaning | How to get it |
|---|---|---|
| **Vehicles drive on the** | Right side of the road (default) or left side (United Kingdom, Ireland, Australia, Japan, India…). It decides which side is the first half: driving on the right, traffic from the left; driving on the left, traffic from the right. At the street and both comparison activities follow it, and it travels in the setup link (build 22) | The country where the student practises. One-way streets have no setting |
| **First half of the street, traffic from the left (seconds)** | How long this student takes to clear the first half | Instructor times at least three crossings, uses the longest |
| **Full street, traffic from the right (seconds)** | How long to cross the whole street | Same |
| **Margin of error (seconds)** | How close counts as "on time" in Practice my timing, Comparison preparation and "how much" | Chosen by the instructor. The app starts at 0.4 s; 0.5 s has historically been taught; there is no research yet on the right value. It must be more than 0 and at most 60 s |
| **"About the same" range** (build 24) | How close a sample or warning time must be to the crossing time to count as "about the same", in Comparison practice and At the street | A share of the crossing time, 12% by default (8% to 25%), so longer crossings get wider ranges. Inside the range "about the same" is correct, and so is "longer" or "shorter" in the right direction. The group is still choosing the value |

Until both street times are entered, the activities stay locked. The app also
refuses a setup it cannot use and says why: a crossing time over 600 s, a
first-half time that is not shorter than the full-street time, or a missing or
zero margin. The same check applies to setup links.

> **Try it quickly:** first half = `4`, full street = `8`, margin = `0.4`. Or
> press **Try it now with example times** on the Home screen.

### What the student sees and can change

- **Activities the student sees**: any of the four.
- **Practice my timing**: which modes are offered (at least one stays on).
- **Comparison preparation**: the sound (steady until stopped, one beep, or
  student chooses).
- **Comparison practice**: the sample sound, how the student answers (swipe pad
  and buttons, or buttons only), random pause, "how much" (on, off, or student
  chooses), and the replay after "how much" (combined, or like Practice).
- **At the street**: hearing or vision (student marks it, or fixed), judging
  after each vehicle, "how much", and replay (every vehicle, only after a wrong
  answer, never, or student chooses).

"Student chooses" puts a switch on the student's screen. "On" or "off" hides it,
with a short note saying the instructor set it.

### Students on this phone (build 20)
For students who practice on the instructor's phone (Cynthia "Cindi" Lashinsky, 1
November 2026). It is the first section of Instructor setup.

- With one student nothing changes. **Add a student** asks for a **student
  code** (letters and digits, up to 8, never a name) and the **date started**
  (today on the phone's clock, editable). The practice already on the phone
  stays with the first student, under the code it had.
- **Student** lists every student by code. Choosing one starts the app again
  with that student's crossing times, margin, activities, sounds and practice
  history. Home then says "Student: AB12". The report gives the code and the
  date started.
- **Remove student** opens a warning that says where the student's data is
  deleted from (this phone and, at its next backup, the phone's backup) and
  offers **Export the report first (CSV file)**, then Cancel or Remove student.
  The export says what really happened; if it was cancelled or failed, the
  warning says the history has not been saved anywhere else (build 21).
  Removing deletes only that student; the next one in the list takes over, and
  with none left the app is back to one empty student.
- With several students, **Delete all my practice history** names the student
  ("Delete all practice history for student AB12?") and deletes only theirs.
- Two students cannot have the same code: the Student code field refuses a
  code another student on the phone already has. A **setup link** goes to the
  student it was made for: if another student on the phone has its code, the
  app switches to that student first; if no one has it, that student is added
  (build 21). The installed app's own link (`gapsense://setup`) does the same
  since build 26; before then only the web link did.
- Adding, switching and removing are all or nothing: if the phone's storage
  for the app is full, nothing changes and the app says so (build 21).
- Accessibility settings (sound, visual or vibration feedback, voice,
  verbosity, text size and the rest) belong to each student: choosing a
  student brings back that student's settings. A new student starts with the
  settings in use when they are added (build 22; until build 21 they stayed
  with the phone). The instructor code and the instructor's number and email
  are the instructor's, so they stay with the phone.
- Every student is kept in the durable copy and the phone's own backup, like
  the rest (`om-students`, `students.js`).

### Instructor and student

| Field | Purpose |
|---|---|
| **Instructor mobile number** (optional) | "Text to my instructor" on the report opens Messages addressed to it; travels in the setup link |
| **Instructor email** (optional) | "Email to my instructor" on the report, when a mail app can open; travels in the setup link |
| **Student code** (optional) | Letters and digits, up to 8. Identifies the student in links and reports **without a name**, because those travel by ordinary text or email. Use a code that cannot be linked to the person |

### Instructor code (optional)

A code of digits so the student cannot change the setup. Instructor setup then
asks for it. It locks again whenever you leave the screen. Leave it empty for no
code. It is a guard against accidental changes, not security.

### Swiping with VoiceOver on (iPhone)

The swipe areas in the iPhone app are **direct touch areas**. Turn on Direct
Touch for CrossingTime once (VoiceOver rotor, Direct Touch), and swipes and taps
there work exactly as they do with VoiceOver off: no double tap, no hunting for
a button, and the vehicle is timed from the touch. On the iPhone's touch area
the answers are also offered by name (Longer, Shorter, About the same; Vehicle
from the left or right; It passed in front of me, It never came) in
VoiceOver's actions and in Switch Control's menu.

The buttons take the place of the swipe areas when the instructor chooses
**Buttons only**, and, since build 28, by themselves whenever the phone
reports that the student cannot draw a swipe: Switch Control on iPhone;
Switch Access, Voice Access or TalkBack on Android. The app cannot tell that
Voice Control (iPhone) is in use, so for a student who uses it the instructor
should choose Buttons only.

### Backing out of an answer screen

Every answer screen has **Back** in its top-left corner, outside the swipe
area (Escape on a keyboard, the system Back on Android, and VoiceOver's
two-finger scrub do the same). Back is the way out of a try that was
interrupted or started by mistake. It is not a way to decline a judgment: a
student who is unsure gives their best judgment. Back goes up one level. On
"longer, shorter or about the same" it cancels the try; on "how much" it keeps
the judgment and cancels the estimate; at the street it returns to the street
pad for the next vehicle, and on the street pad itself it ends the session. A
cancelled try is recorded and shown in the log and the report as "cancelled
(not scored)", so the instructor sees it, but it never counts as right or
wrong and never moves a score or an adaptive margin. (Design: Cynthia "Cindi" Lashinsky,
October 2026.)

### Sound at the street

Under **At the street**, **Confirm a swipe or tap at the street with** can be
set to vibration only. Then nothing sounds while the student is listening for
traffic; the short confirmation sound is the default.

### Adaptive margin (experimental)

Off by default; the instructor decides, in Instructor setup. When on, each
activity, skill and street type keeps its own margin (a "lane"). Judging a
sample and tapping out "how much" are two lanes, because they are two skills.
After every block of ten attempts in that lane: accuracy of 80% or better
tightens the margin by eight per cent; below 60% it goes straight back to the
set margin; in between it holds. It never goes easier than the set margin or
tighter than 0.10 s.
**Reset adaptive margins** starts every lane again. The research on the right
pace is not settled, which is why it is marked experimental.

### Sending the setup to a student

Under **Send this setup to the student**, tick what the link carries: crossing
times and margin, instructor email and student code, and the activities and
options chosen above. Then:

If an instructor code is set, the last tick box, **Lock Instructor setup on
the student's phone with my instructor code**, puts that lock on the student's
phone too (the link carries a hash, never the code). The student cannot turn
an activity back on; the instructor unlocks with the same code.

- **Share the setup link** opens the phone's share menu;
- **Text it to the student** opens Messages with the message filled in; add the
  number and send;
- **Show the message text** has the message and a plain practice link to copy.

The student taps the link once. In a browser it applies at once, then offers
**Open in the CrossingTime app**, which hands the same setup to the installed app.
Links made inside the installed app always point at the public web address. The
link carries a version tag and a checksum, so a corrupted or truncated link is
rejected rather than silently applied. Links from earlier versions still work.

Since build 13 the link is short, about 150 characters with no periods inside
it, so a text message does not break it; the activities and options travel as
a short code. A full stop, bracket, space or line break that a messaging app
adds to the link is ignored. The message puts the link alone on its last line.

---

## 3. Practicing

### Choose a mode

| Mode | Waypoints | Use when |
|---|---|---|
| **Start → Halfway** | 2 | Teaching the first-half time |
| **Start → Finish** | 2 | Teaching the whole crossing |
| **Start → Halfway → Finish** | 3 | Full crossing with a midpoint check |

### The tap sequence

The large button is the only control needed while walking.

1. **BEGIN** — tap as you step off the curb. The button changes color, shape,
   and label, and now reads **MARK**.
2. **MARK** — tap at each waypoint as you reach it.
3. After the final tap the button reads **REPLAY** and the feedback plays
   automatically. A line under the button then shows how many of your last
   ten attempts were within the margin.

The button's appearance encodes the current stage four different ways at once —
color, corner shape, border style, and a symbol — so the stage is never
communicated by color alone:

| Stage | Color | Shape | Symbol |
|---|---|---|---|
| Start | Indigo | Square corners | ● |
| Halfway | Orange | Fully rounded | ▲ |
| Finish | Green | Sharp corners | ■ |

Leaving the screen mid-run cancels the run; nothing is recorded and nothing
stays locked.

### Reading the replay

After a short lead-in, the app plays back:

- **Your taps** — your own sound (a short tap) at the moment you tapped, the
  same sound you heard when you tapped.
- **The reference** — at each correct time, either:
  - **three notes going up** → you were within the margin, or
  - **a short, low sound** → you were outside it.

Since build 28 these are designed recordings rather than plain tones, in two
styles, **Bright** (the default) and **Warm**; **Classic** brings back the
tones of earlier versions (a short, bright chime and a longer, low, buzzing
pulse). Choose under Settings, Sound calibration, **Sound style**; each
sound has a Play button there, and each style offers a second right sound
and a second wrong sound (B). In every style the right and the wrong sound
differ from their first moment, so they are not confused even through a
phone speaker next to traffic. **Sound pitch**, on the activity pages, makes
all the sounds lower or higher.

**What you are listening for is the distance between your tone and the
reference tone.** If they land together, you were on time. The further apart
they sound, the further off you were. That distance is the lesson. The replays
in Comparison preparation use the same vocabulary. In the comparison replays,
your own sound marks where your crossing time ends.

**Said and shown (build 15).** Every replay is announced with the word
"Replay", and the tones wait for it. While it plays, a bar under the button
fills for its length and marks each sound where it played: your own sound,
the sample as a blue span, the chime in green, the pulse in orange. When it is
over the app says what you heard, in words and never in seconds: "That was
your taps, then the crossing time: within the margin." In the comparison
activities the right-or-wrong sound is followed by "Correct." or "Not
correct. It was longer.", and the replay starts only when the words are over.
"Replay" can be turned off under Accessibility > Speech, and the results in
words can be set there to Full, Short or Off (build 31, below). With
VoiceOver or TalkBack running, the words go through the screen reader
instead.

---

## 4. Accessibility options

Open with the person icon, top right.

### Output mode
- **Audio only** (default) — sounds alone.
- **Audio + Visual** — adds the full-screen visual replay.
- **Visual only** — no sound at all, for Deaf or hard-of-hearing users, or noisy
  environments.

### The visual replay
With **Audio + Visual** or **Visual only**, the screen goes black during
playback and shows (there is no separate switch since build 20):

| Element | Meaning |
|---|---|
| Grey flash (full screen) | Your tap, or where your crossing time ends |
| Blue bar across the middle | The sample warning time, held for its length |
| **Green circle** | Within the margin, or a right answer |
| **Orange triangle** | Outside the margin, or a wrong answer |

Circle vs triangle is a *shape* difference, not just a color one, so it works for
color-blind users. Triangle orientation (up/down) and the grey flash's brightness
are both adjustable under **Settings → Visual calibration**.

**Play a test sound** plays a steady tone and a chime, and says whether the
sound engine is running.

### Touch feedback
**Vibrate on cue** (on by default) plus a **Test haptic pulse** button. See
[`HAPTICS.md`](HAPTICS.md) — this behaves very differently on the native iOS app
than in a browser, and the note under the button always states which is active.

### Vision preferences
- **Theme** — System / Light / Dark / Inverted (yellow on black, for some
  low-vision conditions).
- **Text size** — **Same as my phone** (the default since build 27) follows
  the text size chosen in the phone's own settings: Dynamic Type on an iPhone
  (Settings, Accessibility, Display & Text Size, Larger Text) and Font size on
  Android. In a browser it reads **Same as my browser** and follows the
  browser's default font size. It is checked again whenever the app comes back
  from the background. Choosing any other size keeps that size, whatever the
  phone says; a size chosen before build 27 is kept. Sizes go up to **300%**,
  at which point the layout reflows to single
  columns so nothing is clipped. On the answer screens the question and the
  instructions are shown as large as the pad can hold on one screen, never
  larger than your size, so the pad never scrolls and nothing is cut off
  (build 25). At the larger sizes, without a screen reader, a line at the foot
  of the swipe area says **Press and hold to read it larger**: a press and
  hold there, without moving, opens everything on the pad at your own size,
  scrolling if it has to, with **Close** (or Back, or Escape) to return. A
  press and hold is never an answer. With buttons only, the pad scrolls up
  and down and its buttons follow your size.
- **High contrast** — all gradients flattened. With the Light theme it is black
  on white; with Dark or Inverted it stays white (or yellow) on black. Until it
  is set in the app it follows the phone: on when Increase Contrast (iPhone) or
  a high-contrast setting the browser reports is on (build 27).
- **Pinch zoom** works in the web app and, since build 13, in the iPhone and
  Android apps too. Double-tap zoom is off so a fast tap never zooms.
- **Focus boost** — thicker focus outlines for keyboard and switch users.

### Speech
**Speak directions aloud** (self-voicing) makes the app read its own
directions and results, for students still learning VoiceOver or TalkBack. A
**Speaking rate** sets slower, normal or faster. Speech always stops while a
sound is being timed.

**Voice** (build 28): **Natural voice** (the default) plays the app's own
sentences ("Get ready", "Replay", "Correct", the directions on each screen)
from recordings of one natural voice that come with the app. A sentence with
a number or a student's code in it cannot be recorded ahead of time, so the
phone's voice says those. **This phone's own voice** uses the phone's voice
for everything, as before build 28. On iPhone the phone's voice sounds much
better with a Premium or Enhanced voice downloaded (on iOS 27: Settings,
General, Read & Speak, Voices; on iOS 26 and earlier: Settings,
Accessibility, Spoken Content, Voices); the app uses it when it is there.

For what the recordings do not cover, on iPhone and Android the app speaks
through the system's own voice (the Android app only since build 15; before that the
Android web view had no speech engine and said nothing). When VoiceOver or
TalkBack is running, the app does not speak for itself, so the two never talk
over each other (build 23); the screen reader says everything instead. The
timing sounds wait until the screen reader has finished (build 25): on iPhone
the app waits until VoiceOver reports the words are over, and on Android until
TalkBack's voice has gone quiet. A phone that does not report TalkBack's voice
waits as long as slow speech would take.

**How much the app says (verbosity)**, build 20, like a screen reader's:

| Level | What the app says |
|---|---|
| **High** | Everything at Medium, and when a screen opens, what is on it: its sections and buttons in order. For first-time users |
| **Medium** (default) | Directions, "Replay" before each replay, the result and the replay in words afterwards (Results in words: Full). What builds 15 to 19 did |
| **Low** | The basics: screens say only their name; no "Replay", and only the short result after a try (Results in words: Short). The result still shows |

**The swipe pads follow the level too (build 35, tracker 31.5).** What a
pad's swipe area says to VoiceOver or TalkBack when the cursor lands on it:

| Level | What the swipe area says |
|---|---|
| **High** | Its full instructions every time, then the hint about Direct Touch in the VoiceOver rotor |
| **Medium** (default) | The full instructions and the hint the first time each pad opens in a visit to the screen; after that only its short name: "Answer area", "Street", or the How much question ("How much longer?") |
| **Low** | Only the short name, never the hint |

At the street the swipe area keeps one label for the whole visit, with both
steps in it ("swipe left or right... then tap when it passes"). It is not
read again after a swipe, and VoiceOver's cursor stays on it from vehicle to
vehicle, so nothing is read over a vehicle or a replay.

**Say "Replay" before each replay** (on by default, build 15) and **Results
in words** are the two parts that slow a practised user down. Choosing a
level sets both: High and Medium set Results in words to Full, Low sets it to
Short. Each can then be changed on its own. They work with or without
self-voicing, never with a number of seconds. The native apps ask the system
whether VoiceOver or TalkBack is running and, if so, hand the same words to
the screen reader.

**Results in words: Full, Short or Off (build 31).** What the app says after
a try, once the sounds and the replay are over. Until build 30 this was the
tick box "Announce results and describe the sounds", and with it unticked the
short result was still read out by a screen reader or by "Speak directions
aloud"; there was no way to have no words at all (tracker 28.10, found by
Cynthia "Cindi" Lashinsky; the three choices were agreed by her on 27 November 2026).

| Choice | What is said after a try |
|---|---|
| **Full** (default) | The whole sentence, for example "That was your taps, then the crossing time: within the margin. Ready for another try.", for the first three tries in an activity. From the fourth try on, only the short result. The whole sentence comes back after three days without a try in that activity, or after a try in another activity |
| **Short** | Only the short result, every try: "Within the margin. Ready for another try.", "Correct.", "Not correct." |
| **Off** | Nothing: not the result, and not "Ready for another try". Nothing is spoken by the app and nothing is given to VoiceOver or TalkBack. The right and wrong sounds and the vibration carry the result, and it still shows on the screen |

The short result is said the same way as the whole sentence, and to the same
people: by VoiceOver or TalkBack when one is running, otherwise by the app's
own voice, with or without "Speak directions aloud". It is never said by
both, and the next step waits for the words to end.

A changed choice is confirmed in words. Off is only ever chosen by hand: no
verbosity level sets it. When the app is updated from build 30, a ticked box
becomes Full and an unticked box becomes Short. "Replay" before a replay is
its own tick box and is not changed by this choice. The words themselves
("within the margin", "outside the margin") are the same as before.

**Choose this: here, or on each activity page (build 27).** Below "Results in
words", **Choose this** decides where that choice is made. **Here, for every
activity** (the default) keeps one choice for the whole app. **On each
activity page** gives Practice my timing, Comparison preparation, Comparison
practice and At the street their own Full, Short or Off choice, just below
the page's introduction, so a student can have the whole sentence where a
task is harder or the street is noisy, and fewer words or none in a quiet
room (Cindi, 15 Nov 2026). Each page starts from the current choice. Choosing
a verbosity level resets every page to that level.

### Screen reader
**Announce cues** (ticked by default) decides whether the app gives anything
to VoiceOver or TalkBack. Ticked: directions, "Replay" and the results in
words go to the screen reader, never over a sound being timed or a replay.
The word "Replay" before the tones and the description after them are placed
so they never overlap a tone. Unticked (build 35, tracker 34.5): the app
gives the screen reader nothing at all, on iPhone and on Android alike, and
nothing waits for words that were not sent. The sounds and the vibration
still carry the result, and the app's own voice ("Speak directions aloud")
is not affected. Until build 34, VoiceOver still got "Replay" and the results
with the box unticked, and TalkBack users got a silent pause instead.

Buttons that are busy during a try or a replay are no longer marked as
unavailable to the screen reader (build 35, tracker 31.5): VoiceOver said
"dimmed" over the sample and the replay. A press while busy is still
ignored. The main buttons also keep one name through a try ("Begin",
"Ready...", "Play a sample warning time"); only what is shown changes, so
VoiceOver does not read the button again while the student is timing.

### Answering
**Answer with buttons instead of swipes** (off by default, build 35, tracker
34.15). The answer pads show buttons (Longer, Shorter, About the same; From
the left, From the right; It passed, It never came) in place of the swipe
area, whatever the instructor chose for swipes. For a student who finds
swiping hard. Buttons also appear by themselves when Switch Control, Switch
Access, Voice Access or TalkBack is on; since build 35 a pad that is already
open changes at once when one of them is turned on (tracker 34.3).

**Read it larger with VoiceOver** (build 35, tracker 34.14). With large text,
the iPhone's swipe area has one more action in the VoiceOver actions rotor
and in Switch Control's menu: "Read it larger". It opens the same reading
view as a press and hold, and never counts as an answer.

### Siri and shortcuts
On iPhone, say "Practice my timing in CrossingTime", "Comparison preparation in
CrossingTime", "Comparison practice in CrossingTime" or "At the street in CrossingTime".
They appear in the Shortcuts app; the first time, Siri may ask whether to turn
them on. On Android, touch and hold the app icon.

**Your own Siri phrase (iPhone, build 26).** The **Siri and shortcuts** screen
lists the four activities, like Seeing AI's Siri Shortcuts page. A check mark
and the phrase show which ones have a phrase. Choosing one with no phrase adds
it at once and shows Apple's sheet ("Shortcut added"), where **Change Voice
Phrase** records the student's own words; choosing one that has a phrase
offers to change or remove it. Saying the phrase opens that activity. Each
row is one button, so VoiceOver reads the activity and its phrase together.

---

## 5. Training examples

**Settings → Training examples** plays a *correct* crossing at the configured
times, with no marking required. This lets a student hear the target rhythm
before attempting it. There is one per mode.

---

## 6. Where the settings live

Everything persists on the device in `localStorage` under `om-*` keys, with a
durable copy in the phone's native storage (`store.js`, build 14). Both are
included in the phone's own backup (iCloud Backup, Android Backup) when it is
on; if backup is off or iCloud or Google is not available, nothing changes in
the app. A new phone restored from that backup gets the data back. There is no
app account and no server. Clearing browser data resets the web version;
deleting the app removes its data from the phone.

**Delete all my practice history** (Progress, My data; build 15, tracker 14.2
and 14.4) opens a confirmation dialog first: Cancel comes before Delete
history, the heading is focused for VoiceOver, and the text says where the
history is deleted from (this phone now, the phone's backup at its next
backup; the browser on the web). Only Delete history deletes, and only the
history: settings, crossing times and instructor setup stay. The emptied
history is written to the durable copy at once (`gsStore.clearHistoryNow`),
so it cannot be restored on the next start.

---

## 7. Tuning the sounds

The sound design is data-driven and documented inline for non-programmers. In
`ios-app/www/js/engine.js`, search for:

- **`const TEST_TUNING`** — lead-in delays, end padding, and the four volume
  controls.
- **`const SOUND_PRESET_LIBRARY`** — the named tone families (duration plus the
  frequency/gain layers that shape timbre), including the two-blip
  `reference_tick` used as the start signal.

The sample warning time's pitch steps, partials and steady envelope live in
`ios-app/www/js/comparison.js` (`GS_SAMPLE_PITCHES`, `gsSamplePartials`,
`gsPlaySample`).

**One rule when editing:** keep the sum of a preset's partial gains at or below
about **0.80**. Above that you are only feeding the master limiter — the output
gets squashed, not louder. Values above `1` in `TEST_TUNING` do the same thing.

---

## 8. Architecture, briefly

- **No build step, no framework.** `ios-app/www/index.html` is the markup,
  `css/app.css` the styles, and six plain scripts share one global scope:
  `js/engine.js` (practice, replay, audio, haptics, speech, setup link,
  settings), `js/history.js` (attempt log, adaptive margin, report),
  `js/features.js` (Instructor setup choices), `js/comparison.js` (Comparison
  practice and At the street), `js/signal.js` (Comparison preparation), and
  `js/app.js` (screens, Home, Progress, sending, Siri page, demo mode).
- **Native shell** (Capacitor). On iOS, `GapSenseNative.swift` adds a haptics
  plugin with one long-lived Core Haptics engine, the Siri App Shortcuts, the
  student's own Siri phrases (build 26: one `NSUserActivity` per activity and
  Apple's add and edit voice shortcut sheets), and
  `gapsense://` link handling. Android declares the same link scheme and four
  launcher shortcuts, and (build 15) `GSAndroidPlugin` gives the window the
  page's background colour, so the edge-to-edge strips above and below the
  page on Android 15 and 16 match the theme. The iPhone app ships a privacy
  manifest (`PrivacyInfo.xcprivacy`: no tracking, no data collected, the
  UserDefaults and file-timestamp APIs declared).
- **Audio** is synthesized on demand. In the iPhone app the native player
  (`GapSenseAudio.swift`) plays it, so the silent switch cannot mute it. In
  the browser and on Android it is the Web Audio API, scheduled on the
  `AudioContext` clock, which does not drift the way `setTimeout` does. The
  context is created at load and warmed on the first touch so the first tone is
  on time. Either way every cue passes through a soft clipper that makes it
  louder without crackling.
- **A master limiter** (`DynamicsCompressorNode`) sits between every tone and the
  output, so a user marker and a feedback cue landing at the same instant — which
  is exactly what happens when the student is *accurate* — cannot clip.
- **The visual replay** runs a `requestAnimationFrame` loop that reads the same
  `AudioContext` clock, keeping picture locked to sound.
- **Classification** (within margin vs outside) happens in one function,
  `classifyMark()`, which feeds audio, visuals, cues, haptics and the attempt
  log from a single decision, so they can never disagree.
- **Every activity can be cancelled.** Changing screen calls each module's
  cancel routine, which clears its timers and haptics, un-suppresses speech,
  unlocks Settings and closes any open gesture pad.
- **Browser tests** live in `ios-app/tests/` and run with `npm test` (Playwright
  in the installed Google Chrome).

**Known architectural caveat:** audio is on the AudioContext clock, but UI stage
changes and haptics still use `setTimeout`. Close enough in practice; on a heavily
loaded device the visuals and haptics can drift slightly from the sound. Driving
everything from the replay timeline is the proper fix and is a larger refactor.
