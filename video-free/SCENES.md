# Film B: the Hivelet demo film

About 130 seconds, 1920x1080, rendered at 60 fps (timed in 30 fps frames, which every number
below uses). Made 1 December 2026, after an audit of the film as it stood (the seventh cut's
render of 19 October; the eighth cut's source of 13 November was never rendered on Sean's
machine). Same story and meaning as Film A (`video/`), a new edit: Sean asked for "a completely
new identity of edit, modern edit and motion", "really emphasizing a DEMO VIDEO", about two
minutes, light glass with dark accents, a synthesized track, no voice.

Film A is untouched. This folder has its own `package.json` and `node_modules`.

## Second cut, 7 December 2026 (Sean's notes on the first render)

- **Slower:** the whole film runs 1.15 times slower than its 30 fps numbers (`slow` in
  `timeline.json`, read by `anim.ts`, the score and the stills tools), still drawn at 60 fps; the
  cold open is 900 frames instead of 540, each problem a full bar.
- **Quieter:** the score at 0.5 (was 0.9) and every object sound at 0.85 of its cue (was 1.3).
- **The workbook goes into the drive:** the file narrows into the connector and is drawn only left
  of its mouth, so it disappears inside; then the light comes on.
- **Nothing connected, as the first film did it:** the camera pulls back from the last problem and
  the six already sit on the ring, each at its own depth; the links reach slowly, stop short and
  break, and the ring holds long enough to be read.
- **The first film's hive:** the six bend into hexagons, twelve more cells gather, the hive closes
  into one piece and its outline straightens into the mark (`Open.tsx`, from `video/src/scenes/Act1.tsx`).
- **Title:** "One connected system." and the "Product demo" badge are gone; the mark stays beside
  the name and the first chapter's hexagon grows out of it there.
- **GCash:** Pay with GCash is shown close up as it is tapped; then her To verify card
  (`IncomeCollectionsView.vue`: Waiting for you, the amount, Paid with GCash, the period, the
  reference, Reject and Verify payment) and the press of Verify payment, Verifying, before her row
  turns Verified. The card is shown alone, as a close-up: above it, the app's tab carries "GCash
  payment is not live yet, so no money has reached you. Reject these for now."
- **Results:** the four on one page from the start, counting together.

## What the audit found, and what this film does about it

| The 19 Oct render | Here |
| :--- | :--- |
| 4.59, the first round's rating | 4.84 (users) and 4.90 (three IT evaluators), never averaged |
| Every app screen from before the November redesign | The eighth cut's kit (`src/ui/`), rebuilt from the redesigned app on 13 Nov; the only app changes since are Reserve unit and general inquiries |
| The inquiry dialog asked for an email address | No email anywhere (the eighth cut's dialog) |
| "Receipts, unchecked"; "Your message about unit B3B is saved"; "Copy the link" | Invoices; "Your inquiry is sent"; "Copy the code" |
| Figures reading ₱0 and "0 payments" before they count | Every count appears on its first value |
| Reserve unit (24 Nov) not shown | She reserves B3B from the conversation, in the app's own words |
| 44 s of the old way before the product | 18 s, cut to the beat; the product name at 0:18 |
| Two halves that look like two films (dark, then flat grey) | One light glass world; deep green only for the cold open, the chapter wipes and the results |
| About 25 scenes with the same layout, headline left and app right, fading | Headlines land large, then tuck into the corner while the app comes forward; hexagon wipes between chapters and acts; scenes rise over each other |
| Chapter cards were full stops | Each chapter is one bar: a green hexagon grows over the last scene, the words land, and it opens onto the next |
| Headlines held half-exited on screen | Words leave in under a quarter second |

## The motion language (`src/motion.tsx`)

- **Title**: a headline that lands large (words rising from their own masks, a slight scale
  settle), holds, and glides into the top-left corner (`dockAt`) as the app comes forward; or
  one that arrives straight in the corner (`docked`) once the last has left.
- **Flow**: the app's layer, set back, smaller and soft while a headline lands, then forward,
  larger and moved toward the middle once it has.
- **The hexagon** (the cell in the mark) is the shutter: `ChapterCard` grows a green hexagon
  over a scene, lands the chapter's words, and opens a hexagonal hole onto the next; `iris`
  opens the light out of the mark for the title; `hex` grows the results and the end card.
- **Rise**: inside a chapter, the next scene rises into place while the last sinks back.

## Scenes

| Scene | Frames | What happens | Facts |
| :--- | :-- | :--- | :--- |
| Cold open | 0-540 | Her spreadsheet typed into ("33 units.", "Every peso. Every tenant."); "One spreadsheet. One flash drive.", the sheet folding into her workbook and into the drive; five problems on hard cuts, 45 frames each: "Duplicates, unnoticed." (two invoices, one number, circled), "Rows left incomplete." (402 of 937 with no anniversary date and no deposit), "Repairs, lost in chat.", "Tenants had to ask.", "Inquiries, everywhere." (social media, a text, a walk-in); all six on a ring round "Nothing connected." with the links breaking; each bends into a hexagon with its icon, the six close round the middle and fold into the mark, whole on the brass hit (504) | Chapter 4 and 5; inquiries by social media, text and walk-in from Sean, 29 Sep 2026 |
| Title | 540-720 | The light opens out of the mark; the mark steps left and "Hivelet" wipes in beside it; DEMO, enormous and in outline, behind; "One connected system." and "Product demo" | |
| For the landlady | 720-780 | Chapter | |
| Overview | 780-1080 | Her workspace assembles behind "What needs her, first.", which tucks away; Needs your attention, Rent for September, Income and expenses ("Every peso, counted.") | Sample figures (the eighth cut's) |
| Rooms and rates | 1080-1320 | The 33 units stand up cluster by cluster; 1A lifts ("Every unit, one place.", "Every tenant. Every rate.") | 33 units in five clusters, B3B vacant |
| Monthly Income | 1320-1740 | Records; Record payment rising; 2B; the invoice number typed; the second-payment warning ("Her records. Her layout.", "Her invoice numbers, kept.", "Paid twice? It asks first.", which answers the cold open's duplicates) | The warning's wording is the dialog's own |
| For the tenants | 1740-1800 | Chapter | |
| Tenant | 1800-2520 | The eighth cut's tenant scene: amount due, the months, GCash ("In Adyen's test environment. She verifies it."), her Needs your attention, Verified, a repair across the board, "Your repair is done" | GCash works end to end in Adyen's test environment and takes no real money; the dialog says so in the app's words |
| For guests | 2520-2580 | Chapter | |
| Guests | 2580-3420 | B3B and its floor plan; "Ask here. No account needed."; "Your inquiry is sent" with the code; she answers ("She answers in Hivelet.", "Reply saved"); **Reserve unit**: "Reserve unit B3B?", "For Kaye Ordoñez. New inquiries about B3B will be refused until you unreserve it...", "Unit B3B reserved", the button now Unreserve ("And holds the unit."); the visitor reads the answer and writes back ("Hear back here.") | `InquiriesView.vue` `handleReserveToggle` (24 Nov 2026); the dialog is `ConfirmDialog.vue`; at this width the three buttons wrap under the phone and unit, as the app's `flex-wrap` does |
| Proof | 3420-3660 | 937, 82/83, 4.84, 4.90, one a beat, each filling the frame as it counts; then the four in a row, "Real records. Real results.", "Both ratings out of 5: Very High Quality on ISO/IEC 25010." | Chapter 4: Table 11E and 23A, Section 4.4.3, Table 4-17 |
| End | 3660-3900 | The boarding house in a hexagon, the mark and the name, "One connected system for the Fe Galang Da Silva Boarding House.", hivelet.vercel.app, Group 4, Bicol University, IT 124 Capstone Project 2: Lloyd, Sean, Eljohn, Vince, Kiel | |

Sample people and amounts only (the eighth cut's). "Michelle" is the landlady's greeting as the
app shows it.

## Sound

`capture/score.mjs` writes `public/score.wav` to `src/timeline.json` (120 bpm, every scene on a
bar): drone, a pulse on the beat from "33 units", a low hit on every cut to a problem, a tension
cluster under "Nothing connected", the break, a rising tone, a breath of silence, the brass hit as
the mark closes; one long chord under the title with the arpeggio and bass coming in its last
bar; then a groove in A (I-V-vi-IV) with kick, claps, hats, bass and sixteenth plucks, the pads
ducking under the kick. Each later chapter's bar drops the drums for a chime; the proof lifts;
the end card resolves on a held chord and a lighter hit. No swells or risers made of noise.

`src/cues.mjs` is every object sound, frame by frame, with what it belongs to. The app scenes
keep the eighth cut's cues, moved by each scene's offset; the cold open, the title, Reserve unit,
the proof and the end card are new. `node capture/cuecheck.mjs <scenes>` renders a labelled still
at every cue; read each one. The first check found the first invoice, the early empty rows, the
chat bubbles, the first inquiry and two Reserve unit sounds landing before their objects were in
view, and they were moved.

## Rebuilding

```bash
npm install
npm run score                          # public/score.wav
node capture/stills.mjs 0-3900/150     # a contact sheet, out/stills.png
node capture/cuecheck.mjs              # a still at every cue, out/cues-N.png
npm run render                         # out/hivelet-free.mp4, 60 fps
```

`public/sfx/` and the fonts, floor plans, icon and building photo are copied from `video/public/`
(see SOURCES.md).
