// Longer stories behind "Read more" on each sock page. Keyed by sock id.
const MORE = {
'signature': [
 ['Where it started', 'Before there was a shop, there was a stream, a pair of socks and one question that kept coming up in chat. The Signature is that question turned into a sock: the red, yellow, blue and pink we live in, outlined thick and black like a sticker on a laptop.'],
 ['The design', 'Flat color, no gradients, nothing trying too hard. The W sits on the leg with two drips falling off it, one red, one blue. It is the first sock we made and the one every other sock is measured against.'],
 ['Wear it', 'With anything. That is the point of a flagship.']],
'plugg-heaven': [
 ['The sound', 'Plugg is the soft side of the underground. Bouncy 808s, chimey synths, melodies that sound like a video game menu at 2am. It made a generation of kids realise rap could feel weightless.'],
 ['The design', 'Pink clouds stacked up the leg, drawn round and cartoonish, the way the beats feel. The foot fades lighter, like you are standing above the cloud line.']],
'rage-mode': [
 ['The sound', 'Rage is synths turned so far up they stop being background. The crowd stops nodding and starts jumping. Shows turn into weather systems.'],
 ['The design', 'Flames climbing the leg in hot colors, because nobody walks out of a rage show at the temperature they walked in. Built to be jumped in, stepped on and worn again tomorrow.']],
'records': [
 ['The idea', 'Every scene starts with somebody pressing play. A record is a circle, a sound wave is a circle, the pit at a show is a circle.'],
 ['The design', 'Ring after ring down the leg, simple enough to go with everything. This is the everyday pair, the one you grab without thinking.']],
'wet-monogram': [
 ['The idea', 'The old fashion houses all have a monogram, a pattern that tells you who made it from across the room. We wanted ours.'],
 ['The design', 'The drippy W repeated like a house print, all over, in our colors. A brand that started as a question deserves its own crest.']],
'slow-drip': [
 ['The mood', 'Not every song is a mosh. Some are for the late drive home, the headphones on the bus, the track you run back twice because the second listen hits different.'],
 ['The design', 'Calm colors and one long slow drip down the leg. Quiet on purpose.']],
'mosh-leopard': [
 ['The mood', 'The pit is a jungle. Leopard print has always meant one thing: you are not here to blend in.'],
 ['The design', 'Leopard spots in our own colors, packed tight so they still look good after somebody lands on your foot. Built for getting stepped on.']],
'christmas-rage': [
 ['The moment', 'Christmas Day 2020. An album that a lot of fans hated on the first listen, argued about for weeks, then could not stop playing. It became the blueprint for the rage sound that followed.'],
 ['The design', 'Blood red with black ink dripping off the cuff, a bite mark up top and bats rising from the heel. No names, no faces, just the date. If you know, you know.']],
'class-of-2016': [
 ['The moment', '2016 felt like the year the underground walked through the front door. A freshman class people still argue about, producer tags louder than the verses, and the start of a lot of the sounds we have now.'],
 ['The design', 'The cover colors done grown: a cyan-to-magenta sunset fade with a halftone screen, black cuff, yellow stripe. Ten line-drawn symbols for the ten: a pickle, a knife, a palm tree, a pink diamond, a panda, a cracked record for the wrong beat, a Chicago star, the Empire State, a snare drum, and a boat in the gold ring for the 10th spot.']],
'blown-speaker': [
 ['The moment', 'The SoundCloud explosion. Bass so loud it distorted, and nobody fixed it because the distortion was the point. Laptop speakers and car subs suffered for it.'],
 ['The design', 'A waveform drawn right up the leg, clipping into the red on hot orange. If your speaker never blew, were you even listening?']],
'bell-season': [
 ['The moment', 'The year the bells were on every beat and every video. You heard it on your phone before you heard it anywhere else.'],
 ['The design', 'Sold as a pair, because the story only works as a duo: one heel says LIZZY, the other says RIZZY. Gold bells all the way down.']],
'jerk-revival': [
 ['The moment', 'Jerk was an LA dance and a sound from the late 2000s. Then it came back louder and more distorted, and a new generation learned moves their older siblings made up.'],
 ['The design', 'Neon pink checkerboard with skinny-jean energy. Bright enough to see from the back of the room.']],
'drumless': [
 ['The moment', 'Some of the hardest records of the last decade have no drums at all. Just a dusty loop, a voice and space for the words to land.'],
 ['The design', 'Charcoal grain like an old record sleeve, with gold grooves running through it. Quiet on purpose, heavy anyway.']],
'crank': [
 ['The moment', 'Go-go is the heartbeat of the DMV: congas, cowbells and a crowd that never lets the band stop. Crank took that pocket and turned it into a sound the rest of the country started hearing.'],
 ['The design', 'Navy with rows of conga drums in warm wood tones. For the region that keeps the beat live.']],
'dark-plugg': [
 ['The sound', 'Same bounce as plugg, but the lights are off. Darker chords, colder melodies, music for the drive when everyone else is asleep.'],
 ['The design', 'Deep navy with dim violet stars and one crescent moon.']],
'cloud-rap': [
 ['The sound', 'Hazy, slow and floating. The sound that taught rap it could drift instead of punch.'],
 ['The design', 'Soft lilac with layered clouds you can half see through, so the colors underneath peek out.']],
'sigilkore': [
 ['The sound', 'Bit-crushed, chopped-up vocals and old-internet symbols. It sounds like a forum post from 2006 that got haunted.'],
 ['The design', 'Black with hand-drawn white sigils. A sock that looks like a spell.']],
'digicore': [
 ['The sound', 'Made on laptops, finished on Discord. Kids in different time zones sending each other stems at 4am and dropping songs the same night.'],
 ['The design', 'White with pixel cursors and hearts in hot magenta and cyan, like a desktop that never got cleaned up.']],
'trap-metal': [
 ['The sound', 'Screamed, not sung. Distorted 808s colliding with mosh-pit guitars.'],
 ['The design', 'Black with steel spikes and a chain running down the leg, finished with a red cuff. Built to survive the pit.']],
'horrorcore': [
 ['The sound', 'Horror-movie imagery over heavy bass. Scary on purpose, and proud of it.'],
 ['The design', 'Swamp green with rows of bone-white skulls and a slime cuff.']],
'emo-rap': [
 ['The sound', 'Guitar loops, sad lyrics and loud feelings. The genre that let rappers cry on the record.'],
 ['The design', 'Black with broken hearts and teardrops in hot pink and pale blue. Heart on your sleeve, now on your sock.']],
'drill': [
 ['The sound', 'Sliding 808s, dark piano and no wasted motion.'],
 ['The design', 'Black with red and white slide waves cutting across the leg, straight lines like the beat.']],
'boom-bap': [
 ['The sound', 'Dusty drums, chopped samples and lyrics first. Where a lot of this started.'],
 ['The design', 'Pad-grid squares in tan, rust and brown, like the buttons on a drum machine.']],
'lo-fi': [
 ['The sound', 'Warm, worn and quiet. Tape hiss, rain on the window, something to study or drive to.'],
 ['The design', 'Dusty rose with soft sage rain streaks and a sage cuff.']],
'nerdcore': [
 ['The sound', 'Video games, anime and big vocabularies. Nerds always ran the internet, and some of them rap.'],
 ['The design', 'Terminal-green dice outlines on black, like a character sheet on an old monitor.']],
'lil-uzi-vert': [
 ['The design', 'The elite runs pink-and-white stripes under a black starfield, and the foot drifts off into deep space past a neon planet. The regular is black with one pink marquise diamond, the stone he wore in his forehead, plus the two bridge piercings. Spiky black hair sticks up off every cuff.'],
 ['Why it fits', 'From the Luv tapes to Eternal Atake to Pink Tape, the arc has always gone further out. The sock goes with it.']],
'baby-osamaa': [
 ['The design', 'The elite is a hot-pink shooting target: rings, numbers and bullet holes. The regular is baby pink with her white and purple beaded necklace and a little baseball bat charm. Beaded strands with wooden beads hang off every cuff, like her braids.'],
 ['Why it fits', 'Out of the Bronx, pretty and dangerous at the same time. The sock is cute until you look closer.']],
'trigopov': [
 ['The design', 'The elite is the purple demon from his cover: slimy veined purple skin, two yellow eyes glaring up the leg, and the foot is its open jaw full of fangs and drool. The regular is black with claw tears ripping through to purple flesh and two eyes glowing in the dark. The cuff is a black satin durag with the straps hanging down.'],
 ['Why it fits', 'Independent, hundreds of songs deep, music for whoever is still up with something on their chest. A sock for the 3am listeners.']],
'2slimey': [
 ['The design', 'The elite is a bad trip in candy colors: a hypnotic tunnel full of bloodshot eyeballs, neon slime and glossy jelly bits. The regular is the grey-blue urban camo of his puffer with a calavera in round shades, curly hair and a bleeding third eye. Every cuff is the Mexican flag with green slime dripping off it, and the heel and toe are red like his pants.'],
 ['Why it fits', 'Neo-jerk that sounds like a candy game breaking on purpose. Controlled chaos, in sock form.']],
'playboi-carti': [
 ['The design', 'The elite is a punk zine: ransom-note scraps, barcodes, stars and safety pins, with red dripping from the cuff and VAMP on the heel. The regular is black with a thin chain and a white cross, and red running from the very top. The alt flips black and white.'],
 ['Why it fits', 'From the 2016 breakout to the vampire punk era that turned rage into a whole wave. Cut-and-paste, loud and a little bit dangerous.']],
'nettspend': [
 ['The design', 'The elite is a street collage like his first tape: paper scraps, red spray, cash, neon drips and pink hearts. The regular is speckled black like his sneakers, with a scribbled jack-o-lantern drawn the way a little brother would draw it. The pink coiled cord from his shoe release hangs off every cuff, alts included.'],
 ['Why it fits', 'A kid recording on a phone who blew up off a snippet. The sock looks homemade on purpose.']],
'osamason': [
 ['The design', 'The elite is a lowcountry night on the creek: live oaks dripping Spanish moss, geese flying a V past the moon and black marsh reeds, all against a blown-out blood-red sky. The regular is black with a glitched palmetto and crescent moon. Spanish moss hangs off every cuff.'],
 ['Why it fits', 'Goose Creek, South Carolina. Short songs, huge 808s, a sound so loud it blows out, like that red sky.']],
'nine-vicious': [
 ['The design', 'The elite is a red bandana like his cover: white paisley, curling music staves and notes. The regular is black with his tattoos as white flash art: the iced hand pendant on a Cuban chain, the spiderweb and the cross from his arm, with a red cuff for his red locs. The alt goes purple like his other cover.'],
 ['Why it fits', 'From SoundCloud uploads in Athens, Georgia to big stages. Melodic one bar, cracked and screaming the next.']],
'che': [
 ['The design', 'The elite is that cover\'s paint bleed: red, cobalt, pink and orange soaking into yellow, with black spatter. The regular is cream with a band of the leopard headwrap he wears, with fringe hanging off it like the scarf.'],
 ['Why it fits', 'From TikTok virals to Rest in Bass. Pop hooks over blown-out beats, color bleeding everywhere.']],
'tezzus': [
 ['The design', 'The elite is the sketchbook from The Resurrection covers: hand-scrawled marker writing and blood splatter. The regular is the glossy red from his painted cover, with a crown of thorns and a white crossed-out O. Red goo drips off the cuff of every version. The alt is the black-and-white sketch edition.'],
 ['Why it fits', 'Southside Atlanta to Brooklyn, rock bottom to resurrection. A sock for coming back.']],
'pz': [
 ['The design', 'Cobalt porcelain florals under black fishnet, like the mesh-and-china-print look, with a faded-denim regular wearing a leopard patch. Locs-style tassels hang off the cuff with wooden and gold beads.'],
 ['Why it fits', 'Fashion and the underground in one pair, for the model who started rapping.']],
'xaviersobased': [
 ['The design', 'The elite is the laundromat from the Once More EP: rows of washer windows over blue plaid with paint splats. The regular is navy with the stick-legged remote from Mo Control. Every version gets a two-tone jester cuff with little bells, like his navy and yellow hat, and 1C34, his crew, is on the heel.'],
 ['Why it fits', 'A skate crew that became a collective and a sound people started calling jerk. Weird on purpose, and it works.']],
'diamond': [
 ['The design', 'His look as a sock: a maximal pink collage of six-point stars, all-seeing eyes and checker strips. The regular is all black with silver studs placed exactly like his face piercings: three down the forehead, one above the lip, two under it. The iced starfish from his chain sits on the foot.'],
 ['Why it fits', 'Goodwill, a concrete company, the Post Office and vintage tees on the side, then music. Born to shine, and he dressed like it the whole time.']]
};
