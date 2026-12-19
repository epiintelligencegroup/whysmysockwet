// Artist profiles waiting on a sock design. Each uses the blank placeholder sock until the inspiration pics come in.
// Bios use only facts from the research file (scratchpad socks/research_artists.md); "Sock ideas" are drafts, not final.
DROPS.push({id: '004', name: 'Drop 004', date: '2027-03-13', live: false});
const BLANK = {el: 's/blank-el.svg', rg: 's/blank-el.svg', wl: 's/blank-el.svg'};
const NEW_ARTISTS = [
 {id: 'de-la-soul', artist: 'De La Soul', from: 'Amityville, NY', name: 'Oodles', sub: 'O\'s all the way down',
  img: {el: 's/rapper-de-la-soul-el.svg', rg: 's/rapper-de-la-soul-rg.svg', wl: 's/rapper-de-la-soul-wl.svg'}, alt: 200,
  story: 'Long Island legends who made rap weird, warm and colorful. Inspired by "Oodles of O\'s": O\'s stacked on O\'s in daisy-age colors, with a little daisy hanging off every cuff.',
  more: [['The design', 'The elite is a cream sock packed with O rings of every size in yellow, green, orange, pink and blue, with a couple of daisies hiding in the pile. The regular is black with one big O made into a daisy and three tiny O\'s on the foot. The wool alternates bands of O\'s and daisy chains. Every cuff is green ribbing with yellow and orange stripes and a daisy charm.'],
         ['Why it fits', 'Their first album, 3 Feet High and Rising, came wrapped in flowers, and "Oodles of O\'s" is from De La Soul Is Dead in 1991. A sock for the people who know the deep cuts.']]},
 {id: 'jaeychino', artist: 'Jaeychino', from: 'Washington, DC',
  story: 'Northwest DC and part of the TooManyStrikers collective. Chaotic sample flips, crank and DC energy, and lyrics that go deeper than the beat lets on. Calls the shows a strike party.',
  more: [['Who', 'Debut single "Larry Bird" in 2020. The WATCH THE THRONE mixtape in 2024 got a Rookie of the Year nomination at the Underground Rap Awards. Water gets handed out to the crowd mid-set.'],
         ['Sound', 'DMV crank and DC drill flavor with chaotic sample flips.'],
         ['Sock ideas (draft)', 'Strike tally marks on the ankle for TooManyStrikers. Water droplets on heather grey, since water gets handed out at the shows and the brand is wet. A plain white-tee texture with a stamped block-letter label.']]},
 {id: 'kuru', artist: 'kuru', from: 'Rockville, MD',
  story: 'Started recording at 14 and never slowed down. Japanese-influenced melodies, internet-born sound, and a TooManyStrikers member who says the best part is being outside with people in real life.',
  more: [['Who', 'From Rockville, Maryland, now in Queens. Part of TooManyStrikers and Helix Tears. Debut album re:wired in 2024, then Stay True Forever and backstage hologram.'],
         ['Sound', 'Digicore and hyperpop, with melodies pulled from Japanese pop and math rock.'],
         ['Sock ideas (draft)', 'Holographic stripes for backstage hologram. Cherry blossom petals over noir black. A backstage-pass lanyard on the cuff.']]},
 {id: 'krby', artist: 'KRBY', from: 'Colorado',
  story: 'Part of the odd squad with boolymon, perubaby and kuru. The 2026 set "ill" pulls the whole crew onto one tape.',
  more: [['Who', 'SoundCloud 1krby, listed in Colorado. The "ill" set has boolymon, perubaby and kuru on it.'],
         ['Sound', 'Underground, plugg-adjacent.'],
         ['Sock ideas (draft)', 'A sick-day theme for "ill": pills and bandages. A puffy foam texture in soft pastel. Colorado mountain-sky gradient. Needs pics to confirm the look.']]},
 {id: 'whotfis2k', artist: 'whotfis2k', from: 'Underground', name: 'Green Light', sub: 'Slime, lasers and orange soda',
  img: {el: 's/rapper-whotfis2k-el.svg', rg: 's/rapper-whotfis2k-rg.svg', wl: 's/rapper-whotfis2k-wl.svg'}, alt: 250,
  story: 'Autotune, aggressive flows and nonstop energy. Green slime pouring off a purple cuff, an orange blimp in a sketchbook sky, a green laser dot that finds you wherever you stand and a green squirt gun, because everybody gets wet.',
  more: [['The design', 'The elite is the sketchbook world from the SHLIME SAY SHLATT cover: cream paper, green slime pouring off the purple cuff, an orange blimp, orange stars, an orange soda, green laser beams and a green squirt gun spraying toward the toe. The regular is his fit: navy like the SURF hoodie, his hand sign big on the leg, the squirt gun, and a white western belt with the silver buckle across the ankle.'],
         ['Why it fits', 'The SHLIME SAY SHLATT tape got a 9.4 on stream, and "sip wit me" was already a WETFENDISOCK favorite. Loud, bright and a little reckless.']]},
 {id: 'boolymon', artist: 'Boolymon', from: 'Minnesota', name: 'Snake Child', sub: 'Terror plugg, hypnotized',
  img: {el: 's/rapper-boolymon-el.svg', rg: 's/rapper-boolymon-rg.svg', wl: 's/rapper-boolymon-wl.svg'}, alt: 250,
  story: 'Called a pioneer of terror plugg and dark plugg. A green snake with a bleeding eye coiling through a hypnotic spiral of pills and cash, and a yellow bootlace tied off every cuff.',
  more: [['The design', 'The elite is the cover world: a black-and-white hypnotic spiral with a green snake coiling down the leg, fangs out and a red eye crying blood, with red-and-white pills and cash flying around it. The regular is black like his track jacket, with the white piping down the side, a big yellow smirk face and a little biscuit on the foot. The heel and toe go silver like his metallic pants. Every cuff is a black beanie rib with a yellow bootlace bow, like the laces on his black boots.'],
         ['Why it fits', 'SnakeChildPain, Megalodon, Party City. Dark plugg that still has a sense of humor.']]},
 {id: 'perubaby', artist: 'perubaby', from: 'Broward County, FL',
  story: 'Blew up off a joke song about asking booly to use the adlibs, then made a whole album with booly. Odd squad, Florida, Spanish wordplay.',
  more: [['Who', 'From Broward County, Florida. "ho chi minh" with boolymon, and the collab album Party City in 2026.'],
         ['Sound', 'Underground, plugg-adjacent, with Spanish wordplay like "soy clave".'],
         ['Sock ideas (draft)', 'Andean woven zigzags in red and white. Florida sunset with a palm. Party City confetti to match the boolymon sock.']]},
 {id: 'lazer-dim-700', artist: 'Lazer Dim 700', from: 'Cordele, GA',
  story: 'Out of Cordele, Georgia and one of the loudest names in chaotic plugg. Polarizing on purpose: people either can\'t stand it or can\'t stop playing it.',
  more: [['Who', 'From Cordele, Georgia, with Atlanta ties. Debut album Keepin It Cloudy in 2024, made with producer 381.'],
         ['Sound', 'Chaotic plugg: off-kilter flows over bouncy, broken-sounding beats.'],
         ['Sock ideas (draft)', 'Laser beams cutting across the leg. A cloudy sky for Keepin It Cloudy. A big 700 worked into the pattern. Needs pics to lock the look.']]},
 {id: 'izaya-tiji', artist: 'Izaya Tiji', from: 'Florida',
  story: 'An early name in plugg and pluggnb and a former Slayworld member. Spaced-out melodies that float like 2010s trap left on overnight.',
  more: [['Who', 'Ex-Slayworld. Albums Alexandria (2023) and O2A (2025). Hometown is listed differently in different places.'],
         ['Sound', 'Plugg and pluggnb, melodic and spacey.'],
         ['Sock ideas (draft)', 'Purple-blue nebula with star specks. An Alexandria lotus and papyrus band. A soft glow halo at the ankle.']]},
 {id: 'bktherula', artist: 'Bktherula', from: 'Atlanta, GA',
  story: 'Made a first song at nine, went viral with "Tweakin\' Together", put on RULAFEST and modeled at London Fashion Week. The Lucy era made the whole thing a mythology.',
  more: [['Who', 'Atlanta, signed to Warner in 2020. Album Lucy in 2025. Part of The Scythe with Denzel Curry, TiaCorine, ASAP Ferg and Key Nyata.'],
         ['Sound', 'Plugg, trap, psychedelic and spacey, with a punk streak on "I Go Punk".'],
         ['Sock ideas (draft)', 'Stained-glass halo in gold for Saint Lucy. A fossil print on a trippy purple-green gradient. Rows of punk safety pins.']]},
 {id: 'molly-santana', artist: 'Molly Santana', from: 'Fontana, CA',
  story: 'The emo princess of underground rap. Raspy, punk-rooted, studied pattern-making in Tokyo, and wears UGG minis with basketball shorts.',
  more: [['Who', 'Raised in Fontana, based in LA. Molly and Her Week of Wonders in 2025, a verse on a number 2 Hot 100 song, and the Black Punk Music imprint.'],
         ['Sound', 'Raspy, Chief Keef-influenced delivery with emo and punk roots.'],
         ['Sock ideas (draft)', 'Dusty orchid pink with black punk studs. Seven tiny day-of-the-week icons for Week of Wonders. A lace ruffle cuff.']]},
 {id: 'babyxsosa', artist: 'Babyxsosa', from: 'Richmond, VA',
  story: 'Competitive cheer, oboe, visual art, then "Everywhereigo" went viral. Lo-fi trap that kept evolving into synth-pop and techno.',
  more: [['Who', 'Richmond, Virginia. Former Surf Gang member. Bling Bling in 2023, and sold-out New York shows in 2026.'],
         ['Sound', 'Lo-fi trap and plugg, high-pitched vocals, later synth-pop and industrial.'],
         ['Sock ideas (draft)', 'Cheer pom-poms and varsity stripes. A pastel Y2K glitch grid. Silver oboe-key dots with sheet-music lines.']]},
 {id: 'bb-trickz', artist: 'BB Trickz', from: 'Barcelona',
  story: 'Barcelona\'s deadpan provocateur. "Missionsuicida" and "Bambi" went viral, then came Charli XCX and a US debut. Very particular about the image.',
  more: [['Who', 'From Barcelona. EPs Trickstar and Sadtrickz. The name comes from a movie assassin.'],
         ['Sound', 'Spanish drill, pop-rap and dembow.'],
         ['Sock ideas (draft)', 'Yellow-and-black stripes, no logos. A bright meadow green with a sun swirl. A Barcelona mosaic tile heel in pink and teal.']]},
 {id: 'soho34', artist: 'Soho34', from: 'DMV',
  story: 'Part of the new generation of the DMV underground. Polished but rooted, with song structures that stretch and shift.',
  more: [['Who', 'DMV underground, works with Slimelew. Releases include rave.it and YAK. Hometown not confirmed yet.'],
         ['Sound', 'DMV sound with rave and rage leanings.'],
         ['Sock ideas (draft)', 'Glow-stick neon bands on black. A rave wristband stripe. A 34 jersey number hidden in a pattern.']]},
 {id: 'killjae', artist: 'Killjae', from: 'Virginia',
  story: 'TooManyStrikers out of Virginia. Dark and minimal on record, then rage with booming 808s on stage.',
  more: [['Who', 'Virginia, a TooManyStrikers member often in New York with the crew. Songs include "Ouu la la", "London Accent" and the set "bloodfall".'],
         ['Sound', 'Dark ambient on record, synth-heavy rage live.'],
         ['Sock ideas (draft)', 'Blood-red drops falling down black for "bloodfall". A grey fog gradient. A grey plaid band for "London Accent".']]}
];
NEW_ARTISTS.forEach(a => {
  SOCKS.push({id: a.id, key: 'rapper-' + a.id, line: 'artist', name: a.name || a.artist + ' sock', sub: a.sub || 'Design in the works', story: a.story,
    drop: '004', img: a.img || {...BLANK}, alt: a.alt || 0, artist: a.artist, from: a.from, pending: !a.img});
  MORE[a.id] = a.more;
});

// Eskimo Bros: WETFENDISOCK line, his group chat (tools/eskimo.py)
SOCKS.push({id: 'eskimo-bros', key: 'eskimo-bros', line: 'wfs', name: 'Eskimo Bros', sub: 'Named after the group chat',
  story: "Eskimo Bros is the name of my group chat with my day ones. We went to school together, ran an intramural hoops team together, took trips together, and somewhere along the way found out we had a lot more in common than we planned. Don't ask. Igloos, snowflakes, a ball in play and somebody always typing. Icicles on the cuff because the chat stays cold and the sock stays wet.",
  more: [['The design', 'Navy elite packed with igloos, snowflakes, basketballs, paper planes for the trips and chat bubbles mid-type, with an orange back stripe like a team jersey. The regular is ice blue with one igloo, the chat bubble above it and a ball rolling toward the toe. The wool knits it all into snowflake, igloo and hoops bands.'],
         ['Why it matters', 'Every sock in this line is a piece of my life. This one is for the guys who knew me before any of this.']],
  drop: '004', img: {el: 's/eskimo-bros-el.svg', rg: 's/eskimo-bros-rg.svg', wl: 's/eskimo-bros-wl.svg'}, alt: 200});

// Eras & Moments: regular + wool versions (tools/eras_variants.py), and an alt hue for the options without their own alt art
const ERA_ALT = {'christmas-rage': 160, 'class-of-2016': 200, 'blown-speaker': 200, 'bell-season': 280, 'jerk-revival': 120, 'drumless': 40, 'crank': 150};
SOCKS.filter(s => s.line === 'era').forEach(s => {
  s.img.rg = s.img.rg || s.img.el.replace(/\.svg$/, '-rg.svg');
  s.img.wl = s.img.wl || s.img.el.replace(/\.svg$/, '-wl.svg');
  if (!s.alt) s.alt = ERA_ALT[s.id] || 180;
});
