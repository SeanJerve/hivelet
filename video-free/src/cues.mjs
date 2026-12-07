// Every sound effect in the film, and the thing on screen it belongs to:
//   [frame on the scene's own clock, sound, volume, what it belongs to]
// A scene's own clock starts when it begins to come into view (Video.tsx, sceneStart). Nothing
// here is a swell or a swoosh: camera moves and transitions are silent, and a sound plays only
// when an object on screen lands, slides, is written on, clicked, typed into or arrives.
//
// The app scenes keep the eighth cut's cues (video/src/cues.mjs), each moved by how much later
// that scene's app starts here (LAND in Landlady.tsx, GUESTS_OFF in People.tsx), and the guests'
// cues after her reply by the 102 frames Reserve unit added. Typing comes from typing.mjs, the
// same times that put each character on screen.
import {TYPING, doneOf, timesOf} from './typing.mjs';

const KEYS = ['key1', 'key2', 'key3'];
const typing = (k, vol, what, off = 0) => timesOf(k).map((t, i) => [Math.ceil(t) + off, KEYS[(i * 7) % 3], vol * (0.85 + ((i * 13) % 4) * 0.05), `${what} (${JSON.stringify(TYPING[k].text[i])})`]);
const range = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
const shift = (list, off) => list.map(([t, ...rest]) => [t + off, ...rest]);

// Open.tsx OPEN.
const P = [212, 272, 332, 392, 452], SNAP = 612, HIVE = 664;
const enter = ['sheet1', 'sheet2'].map((k) => Math.round(doneOf(k) + 7));

// Landlady.tsx LAND, People.tsx GUESTS_OFF.
const OV = 20, ROOMS = 0, INC = 6, GU = 16, RES = 102;

export const CUES = {
  open: [
    ...typing('sheet1', 0.2, 'a digit typed into the Rent cell'),
    [enter[0], 'tick-b', 0.16, 'Enter: 4800 becomes 4,800.00'],
    ...typing('sheet2', 0.18, 'a digit typed into the next Rent cell'),
    [enter[1], 'tick-b', 0.15, 'Enter: 4500 becomes 4,500.00'],
    [134, 'settle-a', 0.14, 'the folded sheet settles as her workbook file'],
    [153, 'card-slide', 0.2, 'the file slides toward the drive'],
    [184, 'soft-click', 0.3, 'the file goes into the drive'],
    [192, 'beep', 0.12, "the drive's light comes on"],
    [P[0] + 9, 'paper', 0.16, 'the first invoice lands'],
    [P[0] + 17, 'paper-slide', 0.14, 'the second invoice, the same number, lands over it'],
    [P[0] + 28, 'pen', 0.16, 'the two matching numbers are circled'],
    ...[0, 1, 3, 4, 6, 8].map((r, i) => [P[1] + 6 + 3 * r, `tick-${'abcdef'[i]}`, 0.08, `an empty anniversary and deposit in row ${r + 1}`]),
    [P[1] + 31, 'fill', 0.14, 'the 43% ring fills'],
    [P[2] + 8, 'msg-in', 0.16, "a tenant's message about the faucet"],
    [P[2] + 19, 'msg-out', 0.15, "her reply, 'Noted po'"],
    [P[2] + 29, 'msg-in', 0.15, "another tenant's message about a light"],
    [P[3] + 11, 'msg-in', 0.18, 'a tenant asks what they owe'],
    [P[4] + 9, 'msg-in', 0.15, 'a message arrives on social media'],
    [P[4] + 12, 'sms', 0.22, 'a text message arrives'],
    [P[4] + 27, 'step-a', 0.28, 'the visitor steps toward the landlady'],
    [P[4] + 33, 'step-b', 0.24, 'the visitor stops in front of her'],
    [SNAP + 1, 'snap', 0.14, 'the dashed links between the problems break'],
    [HIVE + 3, 'glass', 0.16, 'the problems bend into hexagons'],
    ...range(3, (i) => [HIVE + 80 + 8 * i, i % 2 ? 'lock-b' : 'lock-a', 0.12, `cells ${2 * i + 1} and ${2 * i + 2} lock into the hive`]),
  ],
  title: [
    [26, 'shimmer', 0.2, 'the name Hivelet wipes in beside the mark'],
  ],
  overview: shift([
    ...[8, 16, 24, 32, 40].map((a, i) => [a + 10, ['settle-a', 'settle-b', 'settle-c', 'settle-a', 'settle-b'][i], 0.22,
      ['the sidebar lands', 'Needs your attention lands', 'Rent for September lands', 'Occupancy lands', 'the Income and expenses tile lands'][i]]),
    [134, 'blip', 0.09, 'the counts under Needs your attention pop in'],
    ...range(9, (i) => [234 + 3 * i, `pluck-${i + 1}`, [0.18, 0.14, 0.1, 0.09, 0.1, 0.11, 0.09, 0.05, 0.07][i], `the ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][i]} bar grows`]),
  ], OV),
  rooms: shift([
    ...range(14, (d) => [10 + 3 * d, `flip-${'abc'[d % 3]}`, 0.18, `diagonal ${d + 1} of units stands up`]),
    [142, 'open', 0.16, 'unit 1A lifts off the page'],
  ], ROOMS),
  income: [
    ...shift([
      ...[8, 14, 20, 26].map((a, i) => [a + 10, ['settle-a', 'settle-b', 'settle-c', 'settle-a'][i], [0.2, 0.33, 0.2, 0.2][i],
        ['Rent for September lands', 'the Income by cluster tile lands', 'Records and its toolbar land', 'the Boarding House records land'][i]]),
      ...range(6, (i) => [38 + 11 * i, `tick-${'abcdef'[i]}`, [0.16, 0.12, 0.13, 0.12, 0.11, 0.07][i], `ledger row ${i + 1} slides in`]),
      [123, 'soft-click', 0.27, 'the pointer clicks Record payment'],
      [129, 'open', 0.2, 'the Record payment sheet rises'],
      [167, 'soft-click', 0.27, 'the pointer clicks the Unit field'],
      [171, 'tick-c', 0.1, 'the unit list drops open'],
      [205, 'soft-click', 0.27, 'the pointer picks 2B, Renzo Abrenica'],
      [233, 'soft-click', 0.27, 'the pointer clicks the invoice number field'],
      [287, 'soft-click', 0.27, 'the pointer clicks Record payment in the sheet'],
      [295, 'open', 0.18, 'the confirmation opens'],
      [303, 'soft-warn', 0.24, '"2B already has a payment recorded for this period" appears and shakes'],
    ], INC),
    ...typing('or', 0.08, 'a digit of the invoice number is typed', INC),
  ],
  tenant: [
    [18, 'settle-deep', 0.45, 'the phone lands'],
    [28, 'settle-a', 0.22, 'the Amount due close-up lands'],
    [64, 'blip', 0.16, '"Due in 6 days" pops in'],
    [101, 'nav', 0.3, 'the phone moves to her Payments page'],
    [122, 'settle-a', 0.22, 'the month-by-month close-up lands'],
    [127, 'fill', 0.14, 'her months arrive one by one'],
    [201, 'nav', 0.3, 'the phone goes back to her Overview'],
    [212, 'settle-a', 0.18, 'the Pay with GCash close-up lands'],
    [232, 'tap', 0.15, 'Pay with GCash is tapped'],
    [239, 'open', 0.18, 'the Pay with GCash dialog opens the payment page'],
    [271, 'bell', 0.07, '"Payment sent": waiting for the landlady to verify it'],
    [307, 'flick', 0.1, 'the ₱4,700.00 chip lifts off the phone'],
    [328, 'settle-b', 0.33, "Needs your attention lands, and Andrea's payment arrives in it"],
    [377, 'soft-click', 0.27, 'the pointer opens Payments to verify'],
    [402, 'settle-a', 0.2, 'her To verify card lands'],
    [428, 'soft-click', 0.27, 'the pointer presses Verify payment'],
    [463, 'chime', 0.06, 'the payment on the phone turns to Verified'],
    [489, 'nav', 0.3, 'the phone moves to Repairs'],
    [512, 'settle-c', 0.23, 'the form close-up lands'],
    ...typing('title', 0.05, 'a letter of the repair title is typed'),
    ...typing('details', 0.04, 'a letter of the details is typed'),
    [636, 'tap', 0.15, 'Send request is tapped'],
    [643, 'flick', 0.1, 'the repair card lifts off the phone'],
    [648, 'settle-a', 0.22, 'her repairs board lands'],
    [665, 'status-1', 0.26, 'the card lands in To dispatch'],
    [679, 'card-slide', 0.27, 'the card slides toward In progress'],
    [692, 'status-2', 0.15, 'the card lands at the top of In progress'],
    [699, 'card-slide', 0.27, 'the card slides toward Done'],
    [712, 'status-3', 0.12, 'the card lands at the top of Done'],
    [721, 'bell', 0.065, '"Your repair is done" drops onto the phone'],
  ],
  guests: [
    ...shift([
      [18, 'settle-a', 0.17, 'the B3B showcase lands'],
      [27, 'sketch', 0.105, 'the floor plan draws itself in'],
      [77, 'blip', 0.065, 'the B3B label pops onto the plan'],
      [131, 'settle-b', 0.21, 'the plan settles, lifted out for a closer look'],
      [200, 'settle-c', 0.255, 'the plan settles back into the showcase'],
      [206, 'soft-click', 0.18, 'the pointer clicks Ask about unit B3B'],
      [213, 'open', 0.135, 'the Ask about unit B3B dialog opens'],
      [232, 'tick-a', 0.24, 'the name fills in'],
      [236, 'tick-b', 0.14, 'the phone number fills in'],
      [338, 'soft-click', 0.18, 'the pointer clicks Send inquiry'],
      [359, 'chime', 0.08, '"Your inquiry is sent" rises in, with the way back and the code'],
      [401, 'flick', 0.15, 'the question lifts off the dialog'],
      [419, 'settle-a', 0.17, 'her Inquiries lands'],
      [430, 'bell', 0.14, "Kaye's inquiry lands at the top of her list"],
      [446, 'soft-click', 0.18, "the pointer picks Kaye's inquiry"],
      [554, 'soft-click', 0.18, 'the pointer clicks send in her reply box'],
      [559, 'msg-out', 0.16, 'her answer appears, the inquiry reads Answered, "Reply saved" drops in'],
      // Reserve unit (People.tsx G.reserve, decide, confirm, held).
      [596, 'soft-click', 0.18, 'the pointer clicks Reserve unit'],
      [605, 'open', 0.135, '"Reserve unit B3B?" opens'],
      [632, 'soft-click', 0.18, 'the pointer clicks Reserve unit in the dialog'],
      [643, 'settle-b', 0.2, '"Unit B3B reserved" drops in, and the button reads Unreserve'],
      [575 + RES, 'flick', 0.15, 'her answer lifts off her screen'],
      [590 + RES, 'settle-b', 0.2, "the visitor's conversation page lands"],
      [601 + RES, 'bell', 0.14, "her answer lands on the visitor's page"],
      [666 + RES, 'soft-click', 0.18, 'the pointer clicks Send'],
      [671 + RES, 'msg-out', 0.16, 'their answer appears under hers'],
    ], GU),
    ...typing('question', 0.045, 'a letter of the question is typed', GU),
    ...typing('reply', 0.045, 'a letter of her answer is typed', GU),
    ...typing('back', 0.045, 'a letter of their answer is typed', GU),
  ],
  proof: [
    [10, 'settle-deep', 0.35, 'the four results land side by side'],
    [106, 'chime', 0.2, '"Very High Quality" comes in under them'],
  ],
  end: [
    [34, 'shimmer', 0.2, 'the name Hivelet rises beside the mark'],
  ],
};
