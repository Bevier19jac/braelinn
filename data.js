/* ============================================================================
   BRAELINN POKER LEAGUE — LEAGUE DATA
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU EDIT WEEK TO WEEK.
   Everything on the site reads from the LEAGUE object below.

   >>> TODO markers show what still needs real data from Nate. <<<
   ========================================================================== */

const LEAGUE = {
  name: "Braelinn Poker League",
  shortName: "Braelinn",
  abbr: "BPL",
  season: 7,
  location: "Peachtree City, GA",

  /* Who gets offered the Master Control PIN prompt on identifying themselves.
     This is convenience, not security -- the PIN is the only gate, and it is
     bypassable by anyone who opens devtools. See SECURITY.md. */
  hosts: ["Jacob", "Nate"],

  /* Short line shown in the hero and on the schedule page. */
  tagline: "Cards roll at 8:30",

  /* --------------------------------------------------------------------------
     ANNOUNCEMENTS — banner at the top of the home page.
     Set active:false to hide one. First active item wins.
     type: "special" | "info" | "alert"
     ------------------------------------------------------------------------ */
  /* --------------------------------------------------------------------------
     LEAGUE NEWS — the banner on Tonight.

     Every announcement carries `until`: the last day it should be seen. Once
     that day has passed the app stops showing it, on its own. A banner still
     advertising a night that already happened is the same stale-site problem
     as a stale game date, and it went live once already ("Season 7 kicks off
     Thursday, September 3" was still up on the 6th).

     Leave `until` off only for something genuinely timeless.
     ------------------------------------------------------------------------ */
  announcements: [
    /* Only shown when there is nothing derivable to say -- i.e. before the
       first game of a season, when nobody is carrying a bounty yet. */
    {
      active: true,
      type: "special",
      icon: "♠",
      until: "2027-05-31",
      text: "Season 7 is on. Win a night and $20 rides on your head the next one."
    }
  ],

  /* --------------------------------------------------------------------------
     SCHEDULE
     Only Game 1 is confirmed. Add the rest as the dates get set — the app
     shows "more dates coming" until then rather than inventing any.
     ------------------------------------------------------------------------ */
  schedule: [
    { date: "2026-09-03", label: "Event 1", type: "regular", completed: false, note: "Season 7 Kickoff" }
    , { date: "2026-09-15", label: "Event 2", type: "regular", completed: false, note: "" }
    , { date: "2026-10-01", label: "Event 3", type: "regular", completed: false, note: "" }
    , { date: "2026-10-15", label: "Event 4", type: "regular", completed: false, note: "" }
    , { date: "2026-10-22", label: "Event 5", type: "regular", completed: false, note: "" }
    , { date: "2026-11-03", label: "Event 6", type: "regular", completed: false, note: "" }
    , { date: "2026-12-03", label: "Event 7", type: "regular", completed: false, note: "" }
    , { date: "2026-12-08", label: "Event 8", type: "regular", completed: false, note: "" }
    , { date: "2026-12-22", label: "Event 9", type: "regular", completed: false, note: "" }

    /* ---- ADD THE REST HERE AS THE DATES COME IN -------------------------
       Copy a line, change the date and number. Keep them in date order.

       The dates below are PLACEHOLDERS, not real events -- they used to be
       plausible-looking ones, which made this comment read like part of the
       schedule and made a search for a date match twice.

       , { date: "YYYY-MM-DD", label: "Event N", type: "regular", completed: false, note: "" }

       When you get to the end of the season, add the final:
       , { date: "YYYY-MM-DD", label: "Season 7 Final", type: "final", completed: false, note: "" }

       type: "regular" | "tournament" | "final"
       --------------------------------------------------------------------- */
  ],

  /* --------------------------------------------------------------------------
     LAST GAME — populate after each event. Drives the recap card + results table.
     Leave date:"" until Event 1 is in the books.
     ------------------------------------------------------------------------ */
  lastGame: {
    date: "",
    label: "",
    playerCount: 0,
    kitty: 0,
    winner: "",
    recap: "",
    results: [
      // { place: 1, name: "Nate", points: 3600, itm: true, winnings: 240 },
    ]
  },

  /* --------------------------------------------------------------------------
     ROSTER — who's in the league. All 34 names off the Season 6 Final invite.

     >>> THE NUMBERS BELOW ARE NO LONGER MAINTAINED BY HAND. <<<
     events / points / wins / cashes / avgPlace are now DERIVED from finalized
     game results in Firebase. They stay here as zeros so the app still renders
     before the first game is played. Finalizing a tournament on the Game Night
     page writes the real record — you never edit this file after a game again.

     What you DO maintain here:
       name      → what he's called at the table (MUST match RSVP + seat draw)
       fullName  → full name for the roster card
       reg       → true = Season 7 regular (shown by default; others behind a toggle)
       avatar    → "avatars/<file>.png" (200x200). Leave "" for an initials disc.
     ------------------------------------------------------------------------ */
  standings: [
    /* --- Core 18: everyone who was "Going" to the Season 6 Final --------- */
    { name: "Nate",      fullName: "Nate Woods",      reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Jacob",     fullName: "Jacob Bevier",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Aaron",     fullName: "Aaron Wright",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Eric C",    fullName: "Eric Cunningham", reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Joe C",     fullName: "Joe Clark",       reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Drew",      fullName: "Drew Channell",   reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Tod",       fullName: "Tod Ellison",     reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Phil T",    fullName: "Phil Trickey",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Syd",       fullName: "Syd Graham",      reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Tim",       fullName: "Tim Fuller",      reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Matt T",    fullName: "Matt Therriault", reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Chris P",   fullName: "Chris Pettis",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Steele",    fullName: "Steele Persons",  reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Chris F",   fullName: "Chris Frady",     reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Philo",     fullName: "Philo Mitman",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Erik V",    fullName: "Erik Varnadoe",   reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Michael H", fullName: "Michael Hyde",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Guy",       fullName: "Guy Caldwell",    reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },

    /* --- Wider invite list (were "Pending" / "Not going" for the S6 final)
           Still on the roster and can RSVP. Set reg:true if they become
           regulars in Season 7, or delete the row if they're not in the league. */
    { name: "Zak",        fullName: "Zak Ryan",         events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Justin",     fullName: "Justin",           events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Dave A",     fullName: "Dave A",           events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Tyler",      fullName: "Tyler Molleson",   events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Mike L",     fullName: "Mike Leedy",       events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "JH",         fullName: "JH Hooper",        events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Jonathan",   fullName: "Jonathan Moran",   events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Michael S",  fullName: "Michael Shamrock", events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Kelly",      fullName: "Kelly Williams",   events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Andy",       fullName: "Andy Jones",       events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Joe B",      fullName: "Joe Bergeron",     events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Michael L",  fullName: "Michael Lowe",     events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Mark",       fullName: "Mark Fischer",     events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Alieu",      fullName: "Alieu Lette",      events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Jake",       fullName: "Jake Westfall",    events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Sprayberry", fullName: "Tyler Sprayberry", events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Larry",      fullName: "Larry Stewart",    events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Greg",       fullName: "Gregory James Lee",events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    /* Short name is "Matt M" -- "Matt" alone would collide with Matt
       Therriault, and the short name is the database key every RSVP,
       check-in and result is filed under. */
    { name: "Matt M",     fullName: "Matt McCoy",       reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Wes",        fullName: "Wes",              reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Brian",      fullName: "Brian Reilly",     reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Shane",      fullName: "Shane Miner",      reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" },
    { name: "Andy Kalina", fullName: "Andy Kalina",      reg: true, events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0, avatar: "", saying: "" }
  ],

  /* --------------------------------------------------------------------------
     NEXT GAME — the money and the chip counts. NOT the date.

     `date` and `label` below are only a seed: BPL.currentGame() overwrites
     both from the schedule above every time the app loads. Add the night to
     `schedule` and the whole app follows. Editing the date here does nothing.
     ------------------------------------------------------------------------ */
  nextGame: {
    date: "2026-09-03",   // seed only — the schedule decides
    label: "Event 1 — Season 7 Kickoff",   // seed only
    time: "8:30 PM",      // CONFIRMED — games always start 8:30
    buyin: 30,          // CONFIRMED
    rebuy: 30,          // CONFIRMED — same price for a rebuy or the 6,000-chip add-on
    maxTopUps: 1,       // CONFIRMED 29 Aug — ONE top-up per player, all night,
                        // whether they take it as a rebuy or as the add-on.
    startStack: 7000,   // CONFIRMED — buy-in gets you 7,000
    rebuyStack: 6000,   // CONFIRMED — rebuy gets you 6,000 (1k less than a fresh buy-in)
    earlyBonus: 500,    // CONFIRMED — 500 bonus chips for being on time
    maxPlayers: 36,
    notes: "Cards roll at 8:30. $30 buy-in for 7,000 chips, $30 rebuy for 6,000. There by 8:30 = 500 bonus chips."
  },

  /* --------------------------------------------------------------------------
     BLIND STRUCTURE — drives the timer on game.html

     CONFIRMED: starts at 50/100 with 20-minute levels.
     The early levels below follow from that. Levels 5+ (antes, the 15-min
     speed-up, and where the breaks land) are still a sensible guess —
     ask Nate how deep his structure actually goes and edit here.
     mins = length of the level. break:true renders as a break instead.
     ------------------------------------------------------------------------ */
  blinds: [
    /* CONFIRMED with Nate, 29 Aug 2026: the full ladder, and NO ANTES at any
       level. The antes that used to sit on levels 5-8 were my guess and have
       been removed -- a wrong number on the clock is worse than no number.

       The break after 300/600 is the deadline: last chance to rebuy, or to
       buy the 6,000-chip add-on. One top-up per player for the whole night,
       whichever form it takes. After the break the game just plays down. */
    { level: 1,  sb: 50,    bb: 100,    ante: 0, mins: 20 },
    { level: 2,  sb: 100,   bb: 200,    ante: 0, mins: 20 },
    { level: 3,  sb: 200,   bb: 400,    ante: 0, mins: 20 },
    { level: 4,  sb: 300,   bb: 600,    ante: 0, mins: 20 },

    { level: 0,  sb: 0,     bb: 0,      ante: 0, mins: 10, break: true,
      label: "BREAK — Last Rebuy / Add-On (6,000 chips)", lastRebuy: true },

    { level: 5,  sb: 500,   bb: 1000,   ante: 0, mins: 20 },
    { level: 6,  sb: 600,   bb: 1200,   ante: 0, mins: 20 },
    { level: 7,  sb: 1000,  bb: 2000,   ante: 0, mins: 20 },
    { level: 8,  sb: 2500,  bb: 5000,   ante: 0, mins: 20 },
    { level: 9,  sb: 3000,  bb: 6000,   ante: 0, mins: 20 },
    { level: 10, sb: 4000,  bb: 8000,   ante: 0, mins: 20 },
    { level: 11, sb: 5000,  bb: 10000,  ante: 0, mins: 20 }
  ],


  /* --------------------------------------------------------------------------
     POINTS — TODO: confirm this is how Braelinn actually scores.
     Points for a finish = (number of players you outlasted + 1) * 300
     i.e. in a 20-player field: 1st = 6000, 2nd = 5700, ... last = 300
     ------------------------------------------------------------------------ */
  /* --------------------------------------------------------------------------
     SEASON SCORING POLICY
     ----------------------------------------------------------------------------
     How the season table is built FROM the permanent event results. This is a
     separate decision from how an event scores — event points are recorded
     permanently and are never rewritten.

         event result  ->  raw points  ->  season scoring policy  ->  standings

     mode "cumulative" (current): every event counts, nothing dropped.

     RULE NEEDS CONFIRMATION — the Season 7 policy has NOT been decided.
     Other modes are implemented but unused; switching is a one-line change and
     recomputes from history, because raw results are never altered.

       { mode: "cumulative" }
       { mode: "bestN",         n: 8 }        // count the 8 best events
       { mode: "bestPercentage", pct: 0.667 } // count the best two-thirds
       { mode: "dropWorst",     drop: 2 }     // discard the 2 worst events
     ------------------------------------------------------------------------ */
  seasonScoring: {
    mode: "cumulative"
  },

  points: {
    /* CONFIRMED: 300 for busting first, +300 for every place you climb.
       So in a 20-handed field the winner takes 6,000. */
    perPlaceMultiplier: 300,

    /* RULE NEEDS CONFIRMATION — a top-finishers bonus.
       Jacob recalls Nate mentioning "a bonus once you reach the top 5 or so"
       but not the amounts. The mechanism below is built and tested; it is
       switched OFF because nobody has confirmed the numbers, and inventing
       them would quietly change who wins the season.

       To turn it on, list the bonus for 1st, 2nd, 3rd... e.g.
           placeBonus: [1500, 1000, 750, 500, 250]
       Standings recompute from history the moment it changes -- raw results
       are never rewritten, so switching it on later costs nothing. This is
       true because BPL.scoreOf recomputes every row from place/field/itm;
       it was NOT true until 5 Sep, when the stored number was trusted. */
    placeBonus: [],

    /* CONFIRMED 4 Sep — everyone who finishes in the money gets a flat 100 on
       top, however many places happen to pay that night (three some nights,
       six others). Tied to cashing, not to a place number. */
    itmBonus: 100,

    describe: "Points = (players outlasted + 1) × 300, plus 100 for cashing. Win a 20-handed field, take 6,100."
  },

  /* --------------------------------------------------------------------------
     RECAPS — the story of each night, keyed by date.

     Written between games from the finalized record, not generated live: a
     recap that fails has to fail on a Tuesday, not while twenty people are
     waiting to be seated. Plain text; blank lines separate paragraphs.
     ------------------------------------------------------------------------ */
  recaps: {
    "2026-09-03":
      "Twelve came, eleven rebought. Read that again. Every single player at " +
      "Nate's on opening night reached for a second $30 except Chris F — who " +
      "then proceeded to outlast four men who'd bought themselves a whole extra " +
      "life. Seventh place, one buy-in, and the moral high ground.\n\n" +

      "Nate went out first. The host. In his own house. On the opening night of " +
      "the season he runs. Twelve players, twelve finishing positions, and the " +
      "man whose kitchen it is found the bottom of the list before anyone else. " +
      "He rebought. It didn't help.\n\n" +

      "Up top, Tod closed it out for $245 — and inherits something new: the first " +
      "bounty of Season 7 rides on his head next time out. Twenty dollars to " +
      "whoever knocks him out. Win again and it's forty. Tim got heads-up and took " +
      "$165; Eric C and Guy rounded out the money.\n\n" +

      "Greg played his first Braelinn night and finished 8th of 12 — mid-pack, " +
      "rebought like everyone else, blended right in. Sprayberry managed 11th, " +
      "which is one spot better than the host.\n\n" +

      "$690 through the door. $140 to the season kitty. $550 across four places. " +
      "Tod leads the table with 3,700, and everyone else has the rest of the " +
      "season to do something about it.",

    "2026-09-15":
      "Fifteen came. Fifteen rebought. Not fourteen, not most of them \u2014 every " +
      "single man who sat down at Nate's reached for a second thirty before the " +
      "break, and the pot swelled to $900 on the strength of collective weakness. " +
      "Opening night at least had Chris F holding out. This time nobody did.\n\n" +

      "Phil T had not played a hand of Season 7. He turned up for his first night, " +
      "outlasted fourteen people who had, and left with $310. There is no graceful " +
      "way for the rest of the field to describe that.\n\n" +

      "Tod arrived wearing the first bounty of the season \u2014 $20 on his head for " +
      "winning the opener \u2014 and Sprayberry took it off him in sixth. Sprayberry " +
      "finished fifth, out of the money, and still went home with cash. The bounty " +
      "now rides on Phil T. Win again on 1 October and it becomes $40.\n\n" +

      "Erik V made four tens with an ace kicker. It is the best hand anyone has " +
      "shown all season and it stands as the high hand until somebody beats it. He " +
      "finished thirteenth. Quads in the middle of the night and out before the " +
      "last table \u2014 that is poker, and nobody has ever found it funnier than the " +
      "twelve men who finished above him.\n\n" +

      "Steele took second for $190, Eric C third for $130, Guy fourth for $70. " +
      "Which leaves the season table an odd shape: Eric C is top of the standings " +
      "on 7,100 points without winning a single night. Two events, two cashes, no " +
      "trophies. Tod and Steele are level behind him on 6,700.\n\n" +

      "$900 through the door. $180 to the season kitty, $320 banked so far. $700 " +
      "across four places, and $20 to Sprayberry for the scalp.",

    "2026-10-01":
      "Sixteen came. Sixteen rebought. Two nights running now without a single " +
      "man holding his nerve past the break, and $960 through the door on a $30 " +
      "buy-in starts to look less like a game and more like a tax on impatience.\n\n" +

      "Five new faces: Brian Reilly, Aaron, Drew, JH and Andy Kalina. Brian took " +
      "fourth on his first night for $90, which is the kind of debut that makes a " +
      "room quietly reassess you. Andy Kalina took sixteenth, which is the other " +
      "kind of debut.\n\n" +

      "Phil T arrived wearing the bounty and Jacob took it off him. Phil T out in " +
      "tenth, Jacob fifth for $60 and the $20 scalp. That is two events running " +
      "where the defending champion was put out by a man who finished nowhere " +
      "near the top of the table. The crown is not protecting anybody.\n\n" +

      "Guy closed it for $300, his first of the season. Eric C second for $180 " +
      "and Tod third for $120.\n\n" +

      "$960 in. $190 to the kitty. $750 across five places. Eric C still leads on " +
      "11,700 with three cashes in three events and not one win; Guy sits 300 " +
      "behind him holding the only trophy of the two.",

    "2026-10-15":
      "Thirteen came and the streak finally broke. Eleven rebought. Shane and " +
      "Nate kept their hands in their pockets, and one of those two had never sat " +
      "down at this table before.\n\n" +

      "Shane went on the roster four hours before cards and finished fifth on one " +
      "buy-in, two places better than the man whose kitchen it is.\n\n" +

      "Guy was carrying $20 on his head and did not turn up, so nothing came off " +
      "the top. His head keeps the price. The room simply never got the chance to " +
      "collect it, which is a loophole somebody is going to notice eventually.\n\n" +

      "Matt T took it for $260 and his first title. Aaron second for $160, " +
      "Sprayberry third for $100, and Chris F fourth for $60 — the same Chris F " +
      "who refused to rebuy on opening night and has now made the money.\n\n" +

      "$720 in, $140 to the kitty, $580 across four. Erik V finished last of " +
      "thirteen, four events after making the best hand anyone has shown.",

    "2026-10-22":
      "Nine came. Nine rebought. The smallest field of the season and still not " +
      "one man walked away from a second thirty.\n\n" +

      "Matt T had the $20 on his head and stayed home, so for the second event " +
      "running a bounty went uncollected. Two champions in a row have now skipped " +
      "the night their head was worth money, and neither of them paid for it.\n\n" +

      "Phil T won it for $210, his second of the season. Guy second for $130. " +
      "Sprayberry third for $90, back-to-back podiums for a man who has still not " +
      "won a night.\n\n" +

      "That second place put Guy on top of the season table for the first time, " +
      "which is a strange way to take the lead — by turning up to the quiet one.\n\n" +

      "$540 in, $110 to the kitty, $430 across three places.",

    "2026-11-03":
      "Nineteen. The biggest night Season 7 has seen, seventeen rebuys, $1,080 " +
      "through the door, and six men at the table who had never played a Braelinn " +
      "night before.\n\n" +

      "Michael S was one of them. He did not rebuy. He knocked Phil T out and " +
      "took the $20 riding on him, finished ninth and out of the money, and went " +
      "home ahead on a single buy-in. Nineteen players and the most efficient " +
      "night belonged to a man nobody had met.\n\n" +

      "Nate finished second for $200. On opening night the host went out first in " +
      "his own house, twelfth of twelve, and rebought for the privilege. Six " +
      "events later he has his first money of the season, and he had to beat " +
      "seventeen people to get it.\n\n" +

      "Guy won it for $340 — his second title, and the bounty now rides on him. " +
      "He made quads on the way through, sevens with an ace kicker, and it was " +
      "not enough: Erik V has held the high hand since September with four tens " +
      "and the same kicker. Quads in the biggest field of the year and still " +
      "second best. Matt T third for $130, Aaron fourth for $100, Eric C fifth " +
      "for $70.\n\n" +

      "At the far end: Sprayberry nineteenth of nineteen, Phil T eighteenth. The " +
      "defending champion and the man who had just taken a podium, bottom two in " +
      "the largest field of the year.\n\n" +

      "$1,080 in. $220 to the kitty. $840 across five places and $20 to Michael S " +
      "for the scalp. Guy leads on 19,700 and the gap behind him is 2,500.",

    "2026-12-03":
      "Eleven came and ten rebought. Steele was the only one who played a single bullet.\n\n" +

      "Phil T won it for $220, his third title of the season. Jacob finished second " +
      "for $140, his best night yet. Chris P took third for $90 and Chris F fourth " +
      "for $50.\n\n" +

      "Guy was not there, so nobody had the bounty on them to collect and the " +
      "$20 went uncollected. It moves to Phil T for the next game.\n\n" +

      "$630 in. $130 to the kitty. $500 across four places. No high hand.",

    "2026-12-08":
      "Justin had played one night of Braelinn poker before this, a seventh-place " +
      "finish on November 3. On his second night he won it, $210, ahead of eleven " +
      "other players.\n\n" +

      "Phil T walked in with the $20 on his head and Chris F took it, knocking him " +
      "out. Phil T finished eleventh. Chris F then went on to second for $130, " +
      "plus the bounty. Matt T took third for $90 and Shane fourth for $50.\n\n" +

      "Guy finished fifth, one place out of the money, and still leads the season " +
      "on 22,100. Jacob was twelfth.\n\n" +

      "Twelve played and nine rebought. Shane, Nate and Steele all stayed on a " +
      "single buy-in. $630 in, $130 to the kitty, $480 across four places and " +
      "$20 to Chris F. No high hand. The bounty moves to Justin for the 22nd."
  },

  /* --------------------------------------------------------------------------
     BOUNTY — $20 off the top of the night's pot, on the last winner's head.
     Whoever knocks them out takes it. Back-to-back wins stack it: two in a
     row and they carry $40, three and it's $60.
     ------------------------------------------------------------------------ */
  bounty: {
    amount: 20,
    describe: "$20 on the last winner's head, stacking $20 per consecutive win."
  },


  /* --------------------------------------------------------------------------
     PAYOUT STRUCTURE — % of prize pool by field size. Editable live on game.html.
     kittyPct = % skimmed off the top for the season-end championship pot.
     ------------------------------------------------------------------------ */
  payouts: {
    /* kittyPct: % skimmed off the top for a season-end championship pot.
       Set to 0 = no skim, the whole pot pays out tonight. Jacob wasn't sure
       whether Braelinn runs one — 0 is the safe default, since showing money
       going somewhere it doesn't actually go would be worse than showing none.
       If Nate says there IS a season kitty, change this number (or just type
       it into the Payouts tab on game night — no code edit needed). */
    kittyPct: 0,
    tiers: [
      { maxPlayers: 6,   splits: [70, 30] },
      { maxPlayers: 9,   splits: [50, 30, 20] },
      { maxPlayers: 15,  splits: [45, 27, 18, 10] },
      { maxPlayers: 21,  splits: [40, 24, 16, 12, 8] },
      { maxPlayers: 999, splits: [35, 22, 15, 11, 9, 8] }
    ]
  }
};

/* Derived helpers — do not edit below unless you know what you're doing. */
const BPL = {
  dateKey(iso) { return (iso || "").replace(/-/g, "_"); },

  fmtDate(iso, opts) {
    if (!iso) return "TBD";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-US", opts || { weekday: "long", month: "long", day: "numeric" });
  },

  fmtShort(iso) {
    if (!iso) return "TBD";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  },

  money(n) { return "$" + Number(n || 0).toLocaleString("en-US"); },

  chips(n) { return Number(n || 0).toLocaleString("en-US"); },

  initials(name) {
    return (name || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  },

  player(name) {
    return LEAGUE.standings.find(p => p.name === name) || null;
  },

  /** Prize split percentages for a given field size. */
  splitsFor(playerCount) {
    const tier = LEAGUE.payouts.tiers.find(t => playerCount <= t.maxPlayers);
    return (tier ? tier.splits : LEAGUE.payouts.tiers[LEAGUE.payouts.tiers.length - 1].splits).slice();
  },

  /**
   * Points a player earns for finishing `place` out of `field`.
   * LEAGUE RULE — do not change without Nate.
   *
   * `itm` is whether they finished in the money. How many places pay changes
   * with the field — three some nights, six others — so the bonus is tied to
   * cashing, not to a place number. Pass it and the ITM bonus is included.
   */
  pointsFor(place, field, itm) {
    const base  = (field - place + 1) * LEAGUE.points.perPlaceMultiplier;
    const bonus = (LEAGUE.points.placeBonus || [])[place - 1] || 0;
    const cash  = itm ? (LEAGUE.points.itmBonus || 0) : 0;
    return base + bonus + cash;
  },

  /* ------------------------------------------------------------- BOUNTY ---

     $20 comes off the top of the night's pot and rides on the last game's
     winner. Knock them out, take the $20. Win two in a row and they carry
     $40 the next night, three in a row $60.

     Derived from the finalized results, never entered by hand — who the
     champion is and how long the streak runs are facts about games already
     played, and a fact kept in two places drifts.
     --------------------------------------------------------------------- */

  /** A finish list, however Firebase happened to store it. */
  rowsOf(g) {
    if (!g) return null;
    if (Array.isArray(g.finish)) return g.finish;
    if (g.finish && typeof g.finish === "object") return Object.keys(g.finish).map(k => g.finish[k]);
    return null;
  },

  /**
   * Does this record actually look like a finalized tournament?
   *
   * THE definition, used by everything that reads /results. It used to live
   * inside aggregate() only, which meant the standings ignored junk but the
   * front-page banner did not -- a stray write with a `winner` on it put
   * "Ghost" on everybody's home screen carrying a $40 bounty. Anything that
   * reads history has to agree on what history is.
   */
  isRealGame(g) {
    if (!g || typeof g !== "object") return false;
    if (typeof g.gameId !== "string" || typeof g.date !== "string") return false;
    if (typeof g.finalizedAt !== "number") return false;
    if (typeof g.winner !== "string" || !g.winner) return false;
    /* finalize() refuses to write unless the places are exactly 1..field, so
       a record whose row count doesn't match its own field size was not
       written by this app. Checking the invariant the writer guarantees is
       stricter than checking the shape, and it costs nothing. */
    if (typeof g.field !== "number" || g.field < 2) return false;
    const rows = BPL.rowsOf(g);
    if (!rows || rows.length !== g.field) return false;
    return rows.every(r => r && typeof r.name === "string" && r.name &&
                           typeof r.place === "number" && r.place >= 1);
  },

  /** Finalized games, oldest first. Junk never gets in. */
  gamesByDate(results) {
    return Object.keys(results || {})
      .map(k => results[k])
      .filter(BPL.isRealGame)
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  },

  /**
   * Who carries the bounty into the next game, and for how much.
   * null before the first game of the league — nothing to defend yet.
   */
  bountyOn(results, beforeDate) {
    const games = BPL.gamesByDate(results)
      .filter(g => !beforeDate || String(g.date) < String(beforeDate));
    if (!games.length) return null;

    const champ = games[games.length - 1].winner;

    /* Consecutive wins counting back from the most recent game. Somebody else
       winning resets it, whether or not the champion played that night. */
    let streak = 0;
    for (let i = games.length - 1; i >= 0; i--) {
      if (games[i].winner !== champ) break;
      streak++;
    }

    const per = (LEAGUE.bounty && LEAGUE.bounty.amount) || 0;
    return {
      name: champ,
      streak: streak,
      amount: per * streak,
      since: games[games.length - streak].date
    };
  },

  /** Nearest $10. Nobody at this table wants to count out singles. */
  round10(n) { return Math.round(Number(n || 0) / 10) * 10; },

  /**
   * Payouts the way a host actually says them out loud:
   *
   *     "kitty's a hundred and twenty, first gets two hundred, pay four."
   *
   * Give it the money left after the kitty and the bounty, what 1st takes,
   * and how many places pay. Everything below 1st is worked out from the
   * league's own split curve for that many places, scaled to whatever is
   * left, rounded to $10, with the drift pushed into 2nd so the table adds
   * up to the pot exactly.
   *
   * Returns null when the numbers cannot make an honest table, and says why
   * — a payout list that doesn't add up is worse than no payout list.
   */
  payoutPlan(net, first, places, splitsOverride) {
    const pot = Math.max(0, Math.round(Number(net) || 0));
    const n = Math.max(1, Math.round(Number(places) || 1));
    /* Snap 1st to a $10 note too, so no line of the table ever needs a $5
       bill. Everything below it is already rounded; leaving the top raw is
       how you end up handing 2nd $104. */
    const top = BPL.round10(Number(first) || 0);

    const built = BPL._buildPlan(pot, top, n, splitsOverride);
    if (built.table) return built;

    /* Say what WOULD work, not just what is wrong.
     *
     * The first version of this solved only the 1st-vs-2nd constraint
     * algebraically and was wrong more often than right -- a sweep of every
     * pot and place count found 26,067 suggestions that still didn't pay.
     * Bad advice at 1am is worse than none, so this searches for a first
     * prize that actually builds a valid table, in $10 steps, and only
     * suggests a number it has proved.
     *
     * The search is the authority on whether a night is payable, not
     * _buildPlan. _buildPlan only ever lifts 1st, so a number that is too
     * HIGH walks away from the answer and it reports "can't pay" for a pot
     * that pays perfectly well from a lower first -- a sweep found 3,892 of
     * those, $60 to 3 places (30/20/10) among them. Only when nothing in
     * the whole range works is the refusal real. Note the range includes
     * the pot itself, which is the only legal answer when one place pays. */
    let best = null;
    for (let f = 10; f <= pot; f += 10) {
      const t = BPL._buildPlan(pot, f, n, splitsOverride);
      if (!t.table) continue;
      /* Suggest what 1st would ACTUALLY take, not the number probed -- the
         builder lifts, so probing $10 on a $60 pot pays $30, and telling him
         "try $10" when the winner gets $30 is advice that reads like a bug. */
      const real = t.table[0];
      if (!best || Math.abs(real - top) < Math.abs(best - top)) best = real;
    }
    if (best !== null) {
      return { error: built.error + " Try " + BPL.money(best) + " to 1st." };
    }
    return { error: "A " + BPL.money(pot) + " pot can't pay " + n +
                    (n === 1 ? " place." : " places.") };
  },

  /** The arithmetic, with no advice attached. Never call itself. */
  _buildPlan(pot, top, n, splitsOverride) {
    if (top <= 0) return { error: "First place needs a dollar amount." };
    if (top > pot) return { error: "First place is more than the " + BPL.money(pot) + " pot." };
    if (n === 1) {
      return top === pot
        ? { table: [pot] }
        : { error: "Paying one place means 1st takes the whole " + BPL.money(pot) + "." };
    }

    const rest = pot - top;
    if (rest <= 0) return { error: "Nothing left for the other " + (n - 1) + " places." };

    /* Shape the tail on the league's own curve for a field this deep, so
       2nd through last still slope the way they always have. */
    const curve = (Array.isArray(splitsOverride) && splitsOverride.length >= n)
      ? splitsOverride.slice(0, n)
      : BPL.splitsFor(n * 3);
    const tail = (curve.length >= n ? curve : BPL.splitsFor(999)).slice(1, n);
    while (tail.length < n - 1) tail.push(tail[tail.length - 1] || 1);
    const tailSum = tail.reduce((a, b) => a + b, 0) || 1;

    /* Build the table, then LIFT 1st if the pot has outgrown the number the
       host named.
       
       He sets the payouts at the break, when rebuys are shut and the pot has
       stopped moving. But he can still push one through by override -- a man
       handing over cash as the break is called is a real thing -- and that
       grows the pot after the numbers are set. Found by rehearsal: at the
       break, $390 and "first gets $160" paid 160/140/90; one override rebuy
       later the pot was $420, 2nd computed to $160 as well, and the night
       could not be finalized at all.
       
       His number is a FLOOR, not a ceiling. Surplus goes to the winner,
       which is where a room would put it anyway, and the panel says so. */
    let top2 = top;
    let amounts, lifted = 0;
    for (let guard = 0; guard < 200; guard++) {
      const left = pot - top2;
      if (left <= 0) break;
      amounts = [top2].concat(tail.map(w => BPL.round10(left * w / tailSum)));
      amounts[1] += pot - amounts.reduce((a, b) => a + b, 0);
      let bad = amounts.some(a => a <= 0);
      for (let i = 1; !bad && i < amounts.length; i++) if (amounts[i] >= amounts[i - 1]) bad = true;
      if (!bad) return lifted ? { table: amounts, lifted: lifted, asked: top } : { table: amounts };
      top2 += 10; lifted += 10;
    }

    /* Lifting 1st ran out of room. That does NOT mean the pot cannot pay --
       a first prize BELOW the one asked for often can, and payoutPlan goes
       looking. This only describes what is wrong with the number given. */
    return { error: BPL.money(top) + " to 1st leaves too little for " +
                    (n - 1) + " more place" + (n === 2 ? "" : "s") + "." };
  },

  /* --------------------------------------------------------- HIGH HAND

     Ranked by category, best first. A home game does not want to type in
     five cards at 11pm, so the category is the ranking and the note is
     whatever they actually said ("quad 8s", "aces full"). Two royal
     flushes in a season are a genuine tie and are shown as one.
     --------------------------------------------------------------------- */
  HANDS: [
    { key: "royal",    label: "Royal flush" },
    { key: "sflush",   label: "Straight flush" },
    { key: "quads",    label: "Four of a kind" },
    { key: "boat",     label: "Full house" },
    { key: "flush",    label: "Flush" },
    { key: "straight", label: "Straight" },
    { key: "trips",    label: "Three of a kind" },
    { key: "twopair",  label: "Two pair" },
    { key: "pair",     label: "One pair" }
  ],

  handRank(key) {
    const i = BPL.HANDS.findIndex(h => h.key === key);
    return i === -1 ? 99 : i;                 // lower is better
  },

  handLabel(key) {
    const h = BPL.HANDS.find(x => x.key === key);
    return h ? h.label : "";
  },

  /* ---------------------------------------------------------- HAND RANKS

     A category alone cannot settle an argument. Quad tens and quad sevens
     are both "quads", and for two months the app called them tied, which is
     wrong in front of anybody who plays. So alongside the category we store
     the card that DEFINES the hand -- the quads rank, the trips in a full
     house, the top card of a flush -- and break ties on it.

     Records written before November 2026 have no rank. An unknown rank
     never outranks a known one, and two unknowns stay genuinely tied: the
     app refuses to invent a winner out of missing information. */
  CARD_MANY: { 14:"aces", 13:"kings", 12:"queens", 11:"jacks", 10:"tens",
               9:"nines", 8:"eights", 7:"sevens", 6:"sixes", 5:"fives",
               4:"fours", 3:"threes", 2:"deuces" },
  CARD_ONE:  { 14:"ace", 13:"king", 12:"queen", 11:"jack", 10:"ten",
               9:"nine", 8:"eight", 7:"seven", 6:"six", 5:"five",
               4:"four", 3:"three", 2:"deuce" },

  /* These are named by their TOP card ("ace high"), not by the card they
     are made of ("sevens"). A royal flush is always the same five cards. */
  HIGH_CARD_HANDS: ["sflush", "flush", "straight"],
  RANKLESS_HANDS:  ["royal"],

  cardsFor(cat) {
    if (BPL.RANKLESS_HANDS.indexOf(cat) !== -1) return [];
    const many = BPL.HIGH_CARD_HANDS.indexOf(cat) === -1;
    return [14,13,12,11,10,9,8,7,6,5,4,3,2].map(n => ({
      value: n, label: many ? BPL.CARD_MANY[n] : BPL.CARD_ONE[n] + " high"
    }));
  },

  /** "Four of a kind, sevens" -- or just the category when we were not told. */
  handFull(h) {
    if (!h || !h.cat) return "";
    const label = BPL.handLabel(h.cat);
    if (BPL.RANKLESS_HANDS.indexOf(h.cat) !== -1) return label;
    if (typeof h.rank !== "number" || !BPL.CARD_ONE[h.rank]) return label;
    return BPL.HIGH_CARD_HANDS.indexOf(h.cat) === -1
      ? label + ", " + BPL.CARD_MANY[h.rank]
      : label + ", " + BPL.CARD_ONE[h.rank] + " high";
  },

  /**
   * Negative when a is the better hand, 0 when they are genuinely level.
   * Category first, then the card. A missing rank scores -1, so it loses to
   * every real card and ties only with another missing one.
   */
  compareHands(a, b) {
    const ca = BPL.handRank(a && a.cat), cb = BPL.handRank(b && b.cat);
    if (ca !== cb) return ca - cb;                    // lower index is better
    if (BPL.RANKLESS_HANDS.indexOf(a.cat) !== -1) return 0;
    const ra = typeof a.rank === "number" ? a.rank : -1;
    const rb = typeof b.rank === "number" ? b.rank : -1;
    return rb - ra;                                   // higher card is better
  },

  /**
   * The best hand of the season, and everyone tied for it.
   * Returns null until somebody records one.
   */
  highHand(results) {
    const all = [];
    BPL.gamesByDate(results).forEach(g => {
      const h = g.highHand;
      if (h && h.name && h.cat) all.push(Object.assign({ date: g.date }, h));
    });
    if (!all.length) return null;
    /* Best by category AND by the card that makes it, not category alone. */
    const best = all.slice().sort(BPL.compareHands)[0];
    const top = all.filter(h => BPL.compareHands(h, best) === 0)
                   .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    return { cat: top[0].cat, rank: top[0].rank,
             label: BPL.handLabel(top[0].cat),
             full: BPL.handFull(top[0]), holders: top };
  },

  /** Knockout leaderboard, most first. Only games that recorded them count. */
  knockoutBoard(results) {
    const k = BPL.knockouts(results);
    return Object.keys(k)
      .map(n => ({ name: n, kills: k[n].kills, deaths: k[n].deaths }))
      .filter(r => r.kills > 0)
      .sort((a, b) => b.kills - a.kills || a.name.localeCompare(b.name));
  },

  /* ---------------------------------------------------------- KNOCKOUTS

     Who has busted whom, across every finalized game. Only rows that
     recorded a killer count — a night nobody tracked simply isn't in here,
     which is honest and keeps the numbers meaningful.
     --------------------------------------------------------------------- */
  knockouts(results) {
    const out = {};      // name -> { got: {victim:n}, gotBy: {killer:n}, kills, deaths }
    const touch = n => (out[n] = out[n] || { got: {}, gotBy: {}, kills: 0, deaths: 0 });

    BPL.gamesByDate(results).forEach(g => {
      const rows = Array.isArray(g.finish) ? g.finish
                 : Object.keys(g.finish || {}).map(k => g.finish[k]);
      rows.forEach(r => {
        if (!r || !r.outBy || r.outBy === r.name) return;
        const k = touch(r.outBy), v = touch(r.name);
        k.got[r.name] = (k.got[r.name] || 0) + 1;
        k.kills += 1;
        v.gotBy[r.outBy] = (v.gotBy[r.outBy] || 0) + 1;
        v.deaths += 1;
      });
    });
    return out;
  },

  /**
   * The one line worth printing on a player's card: whoever has taken them
   * out most. Needs at least two, because being busted by someone once is
   * not a rivalry, it is a Thursday.
   */
  nemesisOf(results, name) {
    const k = BPL.knockouts(results)[name];
    if (!k) return null;
    let best = null;
    Object.keys(k.gotBy).forEach(n => {
      if (!best || k.gotBy[n] > k.gotBy[best]) best = n;
    });
    return (best && k.gotBy[best] >= 2) ? { name: best, times: k.gotBy[best] } : null;
  },

  /** Head to head, both directions. */
  headToHead(results, a, b) {
    const k = BPL.knockouts(results);
    return {
      aGotB: ((k[a] || { got: {} }).got[b]) || 0,
      bGotA: ((k[b] || { got: {} }).got[a]) || 0
    };
  },

  ordinalOf(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  },

  /**
   * Prize money by place for a given net pool. Every payout lands on a $10
   * note, with the remainder pushed into 1st so the table still sums to the
   * pot exactly. Returns an array indexed by (place - 1).
   *
   * Rounding to tens can push a small last paid place to $0, which would list
   * somebody as "in the money" for nothing — and now that cashing is worth
   * 100 points, a $0 cash would be worth points too. Those places are dropped
   * and their share rolls up, so every paid place is genuinely paid.
   */
  payoutTable(net, field, splitsOverride) {
    const size = Math.max(1, field || 1);
    /* Nothing to pay out. Returning [0] listed 1st as "in the money" for
       zero dollars -- and since cashing is worth 100 points, a $0 cash was
       worth points. Happens for real when a fixed kitty is as big as the
       whole take at a small table. */
    if (!(Number(net) > 0)) return [];
    /* A custom split list longer than the field would allocate money to
       places nobody finished in, and it would never be handed out. */
    const raw = (Array.isArray(splitsOverride) && splitsOverride.length)
      ? splitsOverride : BPL.splitsFor(size);
    const splits = raw.slice(0, size);
    const share = splits.reduce((a, b) => a + b, 0) || 1;
    const amounts = splits.map(p => BPL.round10(net * (p / share) * 100 / 100));
    while (amounts.length > 1 && amounts[amounts.length - 1] <= 0) amounts.pop();
    const drift = net - amounts.reduce((a, b) => a + b, 0);
    if (amounts.length) amounts[0] += drift;
    return amounts;
  },

  /**
   * Season standings, derived from finalized game results in Firebase.
   * `results` is the object at /leagues/braelinn/results.
   * The roster in LEAGUE.standings supplies names and avatars only — every
   * number below is computed from actual recorded games, which is why nobody
   * hand-edits this file after a tournament any more.
   */
  /**
   * Apply the season scoring policy to one player's list of event results.
   * Returns the season points total. NEVER mutates the raw results.
   */
  applySeasonPolicy(eventPoints) {
    const pol = LEAGUE.seasonScoring || { mode: "cumulative" };
    const pts = eventPoints.slice().sort((a, b) => b - a);   // best first
    const sum = arr => arr.reduce((a, b) => a + b, 0);

    switch (pol.mode) {
      case "bestN":
        return sum(pts.slice(0, Math.max(0, pol.n || pts.length)));
      case "bestPercentage": {
        const keep = Math.max(1, Math.ceil(pts.length * (pol.pct || 1)));
        return sum(pts.slice(0, keep));
      }
      case "dropWorst":
        return sum(pts.slice(0, Math.max(0, pts.length - (pol.drop || 0))));
      case "cumulative":
      default:
        return sum(pts);
    }
  },

  /**
   * Season standings, derived from finalized game results in Firebase.
   *
   * The raw event record is the source of truth and is never rewritten. This
   * only READS it, so changing the season policy later recomputes the whole
   * table from history without touching a single stored result.
   */
  /**
   * What a finished row is worth, TODAY.
   *
   * Points are recomputed from the facts the record stores — the place, the
   * size of the field, and whether they got paid — rather than read back out
   * of the record. A game is a permanent record of what HAPPENED; what that
   * is worth is a league rule, and league rules change.
   *
   * Found on 5 Sep: the in-the-money bonus went live after a game was already
   * in the books, so the standings kept scoring that night under the old
   * formula. The comment in `points` above had claimed for weeks that
   * standings "recompute from history the moment it changes". They didn't.
   * Now they do, and switching a scoring rule on genuinely costs nothing.
   *
   * Falls back to the stored number only if the record is too old or too odd
   * to recompute from — better a stale point total than a zero.
   */
  scoreOf(game, row) {
    const field = Number(game && game.field);
    const place = Number(row && row.place);
    if (!isFinite(field) || !isFinite(place) || field < 1 || place < 1) {
      return Number(row && row.points) || 0;
    }
    const itm = row.itm !== undefined ? !!row.itm : (Number(row.winnings) || 0) > 0;
    return BPL.pointsFor(place, field, itm);
  },

  /**
   * Everyone the app should offer by name: the roster in this file, plus
   * anyone who has actually played a night.
   *
   * A walk-in typed in at the door scored like anyone else and showed up in
   * the standings -- but the sign-in gate and the RSVP list both read
   * LEAGUE.standings directly, so the week after, he could not sign in and
   * nobody could RSVP for him. He was a real player everywhere except the
   * two places he needed to be. THE single answer to "who is a person
   * here", so those lists cannot disagree with the standings again.
   */
  people(results) {
    const seen = {};
    const out = LEAGUE.standings.map(p => { seen[p.name] = true; return p; });
    BPL.aggregate(results || {}).players.forEach(p => {
      if (seen[p.name] || !p.events) return;
      seen[p.name] = true;
      out.push({ name: p.name, fullName: p.fullName || p.name,
                 avatar: p.avatar || "", saying: "", reg: false, walkOn: true });
    });
    return out;
  },

  aggregate(results) {
    const byName = {};
    LEAGUE.standings.forEach(p => {
      byName[p.name] = Object.assign({}, p, {
        events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0,
        winnings: 0, rebuys: 0, _places: [], _eventPoints: [], _rawPoints: 0
      });
    });

    /* Firebase stores a finish list as an array when the keys happen to be
       0..n-1 and as an object otherwise; BPL.rowsOf accepts both, or a real
       game quietly vanishes from the standings. And BPL.isRealGame is THE
       test for whether a record may move the season table -- shared with
       everything else that reads history, so they cannot disagree. */
    const rowsOf = BPL.rowsOf;
    const isRealGame = BPL.isRealGame;

    const skipped = Object.keys(results || {}).filter(k => !isRealGame(results[k]));
    if (skipped.length) console.warn("[BPL] ignoring non-game records in /results:", skipped);

    const games = Object.keys(results || {})
      .filter(k => isRealGame(results[k]))
      .map(k => results[k]);

    games.forEach(g => {
      rowsOf(g).forEach(r => {
        if (!byName[r.name]) {
          /* Played but not on the roster in data.js — still counts. */
          byName[r.name] = { name: r.name, fullName: r.name, avatar: "", saying: "",
            events: 0, points: 0, wins: 0, cashes: 0, avgPlace: 0,
            winnings: 0, rebuys: 0, _places: [], _eventPoints: [], _rawPoints: 0 };
        }
        const p = byName[r.name];
        p.events += 1;
        const pts = BPL.scoreOf(g, r);
        p._rawPoints += pts;
        p._eventPoints.push(pts);
        /* Money a player actually took home = pool money + any bounty. The
           two are stored apart so the pool column reconciles against the pot;
           the season total is where they come back together. Old records
           (before Oct 2026) folded the bounty into winnings -- those two rows
           were corrected in the database rather than special-cased here. */
        p.winnings += (r.winnings || 0) + (r.bounty || 0);
        p.rebuys += r.rebuys || 0;
        if (r.place === 1) p.wins += 1;
        /* A cash means you finished in a paying place. Taking the bounty on
           your way out of the money is not a cash, however good it feels. */
        if (r.itm) p.cashes += 1;
        p._places.push(r.place);
      });
    });

    Object.keys(byName).forEach(n => {
      const p = byName[n];
      p.avgPlace = p._places.length
        ? p._places.reduce((a, b) => a + b, 0) / p._places.length : 0;
      p.rawPoints = p._rawPoints;                       // every event, always
      p.points = BPL.applySeasonPolicy(p._eventPoints); // season policy applied
      p.eventsCounted = (LEAGUE.seasonScoring || {}).mode === "cumulative"
        ? p.events : Math.min(p.events, p._eventPoints.length);
      delete p._places; delete p._eventPoints; delete p._rawPoints;
    });

    return { players: Object.keys(byName).map(n => byName[n]), gamesPlayed: games.length, games: games };
  },

  /**
   * Rank players for display, with honest ties.
   *
   * Order: points -> wins -> cashes -> better average finish. Those are real
   * competitive comparisons. If two players are still level after all of them
   * they are genuinely tied and BOTH get the same rank number — name order is
   * only a stable sort so the list does not jump around between renders, and
   * is never presented as though it decided anything.
   */
  rankPlayers(players) {
    const cmp = (a, b) =>
      (b.points - a.points) ||
      (b.wins - a.wins) ||
      (b.cashes - a.cashes) ||
      ((a.avgPlace || 999) - (b.avgPlace || 999)) ||
      a.name.localeCompare(b.name);          // stable display only

    const tied = (a, b) =>
      a.points === b.points && a.wins === b.wins &&
      a.cashes === b.cashes && (a.avgPlace || 999) === (b.avgPlace || 999);

    const sorted = players.slice().sort(cmp);
    let rank = 0;
    return sorted.map((p, i) => {
      if (i === 0 || !tied(p, sorted[i - 1])) rank = i + 1;
      return Object.assign({}, p, { rank: rank, tied: (i > 0 && tied(p, sorted[i - 1])) ||
        (i < sorted.length - 1 && tied(p, sorted[i + 1])) });
    });
  },

  /** Standings sorted by points desc, then wins, then fewer events. */
  sortedStandings() {
    return LEAGUE.standings.slice().sort((a, b) =>
      b.points - a.points || b.wins - a.wins || a.events - b.events || a.name.localeCompare(b.name)
    );
  },

  /**
   * Events still to come: not marked complete AND not already in the past.
   *
   * The date check matters more than the flag. Nobody remembers to tick
   * "completed" the morning after a game, and a past date sitting in the
   * "What's Coming" list is exactly the stale-site problem in miniature --
   * people plan around a night that already happened.
   */
  upcoming() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return LEAGUE.schedule.filter(e => {
      if (!e || !e.date || e.completed) return false;
      const [y, m, d] = e.date.split("-").map(Number);
      return new Date(y, m - 1, d) >= todayStart;
    });
  },

  /**
   * The banner, built from what is actually true tonight.
   *
   * A hand-typed banner is a fact kept in a second place, and it goes stale
   * the moment the night it describes has happened -- which is exactly what
   * did happen. This derives the news from the finalized results instead, so
   * it names the man carrying the money and updates itself the moment
   * somebody takes it off him. `you` is the reader, if the app knows them.
   *
   * Returns null when there is nothing derivable; the typed announcements
   * are the fallback.
   */
  newsLine(results, you) {
    const b = BPL.bountyOn(results);
    if (!b || !b.amount) return null;

    const money = BPL.money(b.amount);
    if (you && you === b.name) {
      return {
        icon: "🎯",
        type: "special",
        text: b.streak > 1
          ? money + " on your head, and " + b.streak + " wins in a row. The whole room is coming for you."
          : money + " on your head — you won the last one. Everybody at that table wants it."
      };
    }
    return {
      icon: "🎯",
      type: "special",
      text: b.streak > 1
        ? money + " sits on " + b.name + "'s head. " + b.streak +
          " wins in a row, and it grows another $" + (LEAGUE.bounty.amount) +
          " every time he takes one down. Knock him out and it's yours."
        : money + " sits on " + b.name + "'s head — he won the last one. " +
          "Knock him out and it's yours."
    };
  },

  /**
   * The banner to show, if any. An announcement past its `until` date is
   * gone whether or not anybody remembered to switch it off.
   */
  activeAnnouncement() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return LEAGUE.announcements.find(a => {
      if (!a || !a.active) return false;
      if (!a.until) return true;
      const [y, m, d] = String(a.until).split("-").map(Number);
      return new Date(y, m - 1, d) >= today;
    }) || null;
  },

  /**
   * Which event is "now"? Derived from the schedule, never hand-entered.
   *
   * THIS IS THE FIX FOR THE STALE-SITE PROBLEM. Previously the active game
   * came from a date typed into nextGame.date. If nobody remembered to roll
   * it forward after a game, the app kept reading LAST game's RSVP node —
   * which looks exactly like "the site went stale". Now the date comes from
   * the schedule, so it advances on its own.
   *
   * An event stays current through its own calendar day (a game at 8:30pm
   * shouldn't flip to the next event at 00:01 that morning), then rolls over
   * at midnight.
   */
  currentGame() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const upcoming = LEAGUE.schedule.filter(e => {
      if (!e || !e.date) return false;
      const [y, m, d] = e.date.split("-").map(Number);
      return new Date(y, m - 1, d) >= todayStart;
    });
    if (upcoming.length) return upcoming[0];
    return LEAGUE.schedule.length ? LEAGUE.schedule[LEAGUE.schedule.length - 1] : null;
  },

  /** True when every scheduled date has passed — nothing left to RSVP to. */
  seasonOver() {
    const g = BPL.currentGame();
    if (!g) return true;
    const [y, m, d] = g.date.split("-").map(Number);
    const todayStart = new Date();
    return new Date(y, m - 1, d) < new Date(todayStart.getFullYear(), todayStart.getMonth(), todayStart.getDate());
  },

  /** Total seconds in the configured blind structure. */
  totalMinutes() {
    return LEAGUE.blinds.reduce((s, l) => s + l.mins, 0);
  }
};

/* ============================================================================
   AUTO-ROLL THE ACTIVE GAME
   ----------------------------------------------------------------------------
   Everything downstream (RSVP node, seat draw, live game state) keys off
   LEAGUE.nextGame.date. Rather than trusting a human to edit that after every
   game, derive it from the schedule at load time.

   Add your dates to `schedule` once and the app rolls itself forever.

   Escape hatch: set nextGame.pinDate = true to freeze it on a specific date
   (useful if you ever need to reopen a past game's RSVPs).
   ========================================================================== */
/* If the calendar has run out, say so loudly in the console. A schedule with
   no future date is not a code bug -- it is missing information -- and it is
   exactly how an app ends up advertising last month's game as "next". */
(function warnIfCalendarRanOut() {
  const g = BPL.currentGame();
  if (!g) { console.warn("[BPL] No games on the schedule at all."); return; }
  const [y, m, d] = g.date.split("-").map(Number);
  const now = new Date();
  if (new Date(y, m - 1, d) < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    console.warn("[BPL] The last scheduled game (" + g.date + ") has passed and nothing " +
                 "follows it. Add the next date to LEAGUE.schedule in data.js.");
  }
})();

(function autoRollActiveGame() {
  if (LEAGUE.nextGame.pinDate) return;
  const g = BPL.currentGame();
  if (!g) return;
  LEAGUE.nextGame.date  = g.date;
  LEAGUE.nextGame.label = g.label + (g.note ? " — " + g.note : "");
})();
