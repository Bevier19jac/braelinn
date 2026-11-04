/* The season high hand, ranked properly.

   For two months the app stored only a CATEGORY. Quad tens and quad sevens
   were both "quads", so it called Erik V and Guy tied for the season record
   when one hand plainly beats the other. These tests pin the ranking down,
   including the awkward part: records written before the rank existed must
   not be silently promoted or demoted. */
const fs = require('fs'), vm = require('vm');
const ctx = { console, window: {}, document: { addEventListener() {} } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/data.js', 'utf8') + '\n;globalThis.__B=BPL;', ctx);
const B = ctx.__B;

const fails = [];
const ok = (k, c, d) => {
  console.log('  ' + (c ? 'ok  ' : 'FAIL') + '  ' + k + (d !== undefined ? '  ' + JSON.stringify(d) : ''));
  if (!c) fails.push(k);
};

/* A finalized record of the smallest shape isRealGame will accept. */
const night = (date, hh) => ({
  gameId: date, date: date, field: 2, winner: 'X', finalizedAt: 1,
  finish: [{ place: 1, name: 'X', points: 300, itm: true, winnings: 10 },
           { place: 2, name: 'Y', points: 100, itm: false, winnings: 0 }],
  highHand: hh
});
const season = (...hands) => {
  const out = {};
  hands.forEach((h, i) => { const d = '2026-0' + (i + 1) + '-01'; out[d] = night(d, h); });
  return out;
};
const hand = (name, cat, rank) => (rank === undefined ? { name, cat } : { name, cat, rank });

console.log('\n== THE REAL CASE: quad tens beat quad sevens ==');
{
  const hh = B.highHand(season(hand('Erik V', 'quads', 10), hand('Guy', 'quads', 7)));
  ok('tens_hold_the_record', hh.holders.length === 1 && hh.holders[0].name === 'Erik V',
     hh.holders.map(h => h.name));
  ok('and_it_says_which_quads', hh.full === 'Four of a kind, tens', hh.full);
  ok('sevens_do_not_appear_as_holders', !hh.holders.some(h => h.name === 'Guy'));
}

console.log('\n== GENUINELY LEVEL HANDS STILL TIE ==');
{
  const hh = B.highHand(season(hand('Erik V', 'quads', 7), hand('Guy', 'quads', 7)));
  ok('same_quads_tie', hh.holders.length === 2, hh.holders.map(h => h.name));
  ok('earliest_is_named_first', hh.holders[0].name === 'Erik V', hh.holders.map(h => h.name));
}

console.log('\n== CATEGORY STILL OUTRANKS CARD ==');
{
  const hh = B.highHand(season(hand('A', 'quads', 14), hand('B', 'sflush', 2)));
  ok('worst_straight_flush_beats_best_quads', hh.holders[0].name === 'B', hh.holders[0]);
  const r = B.highHand(season(hand('A', 'sflush', 14), hand('B', 'royal')));
  ok('royal_beats_an_ace_high_straight_flush', r.holders[0].name === 'B', r.holders[0]);
}

console.log('\n== OLD RECORDS WITH NO RANK ==');
{
  const hh = B.highHand(season(hand('Old', 'quads'), hand('New', 'quads', 2)));
  ok('a_known_card_beats_an_unknown_one', hh.holders.length === 1 && hh.holders[0].name === 'New',
     hh.holders.map(h => h.name));
  const both = B.highHand(season(hand('Old', 'quads'), hand('Older', 'quads')));
  ok('two_unknowns_stay_tied', both.holders.length === 2, both.holders.map(h => h.name));
  ok('and_it_does_not_invent_a_card', both.full === 'Four of a kind', both.full);
}

console.log('\n== ROYAL FLUSHES ARE ALL THE SAME HAND ==');
{
  const hh = B.highHand(season(hand('A', 'royal'), hand('B', 'royal')));
  ok('royals_always_tie', hh.holders.length === 2, hh.holders.map(h => h.name));
  ok('no_rank_asked_for_a_royal', B.cardsFor('royal').length === 0);
}

console.log('\n== HOW HANDS READ ==');
{
  ok('made_of_hands_name_the_card',  B.handFull({ cat: 'quads', rank: 7 }) === 'Four of a kind, sevens',
     B.handFull({ cat: 'quads', rank: 7 }));
  ok('top_card_hands_say_high',      B.handFull({ cat: 'flush', rank: 14 }) === 'Flush, ace high',
     B.handFull({ cat: 'flush', rank: 14 }));
  ok('boat_names_the_trips',         B.handFull({ cat: 'boat', rank: 3 }) === 'Full house, threes',
     B.handFull({ cat: 'boat', rank: 3 }));
  ok('unknown_rank_degrades_quietly', B.handFull({ cat: 'quads' }) === 'Four of a kind',
     B.handFull({ cat: 'quads' }));
  ok('picker_offers_thirteen_cards', B.cardsFor('quads').length === 13);
  ok('picker_reads_as_high_for_flushes', B.cardsFor('flush')[0].label === 'ace high',
     B.cardsFor('flush')[0].label);
}

console.log('\n== NOTHING RECORDED AT ALL ==');
ok('no_hands_means_no_record', B.highHand({}) === null);

console.log('');
if (fails.length) { console.log('FAILED: ' + fails.join(', ')); process.exit(1); }
console.log('ALL PASSED — the season record can tell one four of a kind from another.');
