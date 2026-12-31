// 요정 극장 영어판: toons.js 와 같은 순서로 제목·소개·대사를 둔다 (그림 속 글자는 한국어 그대로).
// toons.js 에 새 화를 더하면 여기에도 같은 자리에 하나 더한다. 빠진 화는 한국어로 보인다.
// toons.js 보다 먼저 불러온다.
const YDDRASIL_TOONS_EN = [
  { title: "Aria for a Bunch of Scallions",
    hook: "Asked to read it dramatically: 0% soul. But the shopping list…",
    lines: [
      "Lampad: Mimir! Read this book of prophecy aloud, really dramatically!",
      "Mimir: Darkness… approaches… the end of the world… (mumble mumble, 0% soul)",
      "Lampad: Sigh… then here, this is my shopping list.",
      "Mimir: ONE BUNCH OF SCALLIONS, ONE BLOCK OF TOFU~~~!!! (The Phantom of the Opera?)"
    ] },
  { title: "Filter 500%",
    hook: "Make even a plain pebble look dreamy. We left it to the god of mood edits…",
    lines: [
      "Lyriel: Prismel! Can you make this plain pebble look pretty and dreamy?",
      "Prismel: Of course! Leave it to the god of mood edits!",
      "Prismel: Hmm… a spoonful of mood… two spoonfuls of light leak…",
      "Prismel: Not enough light! Pour in more!! More sparkle!! Filter 500%!!! (Fwoosh, sparkle!)",
      "Lyriel: Um… I can't see the pebble at all?!",
      "Prismel: Ta-da… finished… (a dazzling white blob where the pebble used to be. The fate of over-editing)"
    ] },
  { title: "The Wand Is Ten Folders Deep",
    hook: "While Flit stepped out for some air, Lumina tidied the room with razor-sharp precision.",
    lines: [
      "Flit: Going out for some fresh air~! (leaves the wand behind)",
      "Lumina: This dreadful disorder… I cannot let it stand. (precision tidying: by name, by size, by color, vacuum-compressed!)",
      "Flit: Uh… where did my wand go?! (I left it on the desk!)",
      "Lumina: All done. Sorted by name, size and color, then compressed for storage.",
      "(Drawer › Props › Tools › Magic › Wands › Wooden › Over 10 cm › Blue › Unsorted)",
      "Flit: I have to dig through ten folders to find my wand~~?!",
      "Lumina: Precise sorting is the rule. (the dignity of a neat-freak tidying fairy)"
    ] },
  { title: "Top-Secret Mission, Very Loud Notification",
    hook: "A top-security meeting of the World Tree. Could they keep it secret?",
    lines: [
      "Lampad: Shh… this mission is strictly secret. No one must know…",
      "Lumina: We must guard the World Tree's core security…",
      "Mimir: With a perfect covert operation…",
      "Wisp: Master! Master! You have a notification~!!",
      "Everyone: Argh! Keep it down!! Quiet, Wisp!! We'll be caught!!",
      "Wisp: Spam has arrived! [MEGA DEAL] Get a loan consultation now!! Lowest rates guaranteed~!!! (reading it out at full volume)",
      "Lampad: The secret mission… is ruined…",
      "Wisp: Shall I send a reply too? Hehe (secrecy: failed, tact: 0%)"
    ] },
  { title: "Real-Time Sync of Embarrassing Moments",
    hook: "A flawless, ultra-fast sync bridge. Being too fast was the problem.",
    lines: [
      "Lumina: Irisa, please build a real-time sync bridge between my phone folder and my Google Drive folder.",
      "Irisa: Real-time sync? Leave it to me! I'll build you a sturdy bridge!",
      "Irisa: Ultra-fast real-time sync bridge, connected-!! Not a single error!",
      "Lumina: Oh, that really was instant.",
      "Lumina: Ah, wait, I just did something silly…!",
      "Irisa: Zero errors! What you just did, your doodles, even your embarrassing moments, all copied in real time-!!",
      "Lumina: You were supposed to… sync only what I asked to delete… (eyes trembling)",
      "Irisa: It's real-time… so I couldn't stop it… teehee☆ (sync can be too fast, too)"
    ] },
  { title: "Childcare Diary by the Spring, Difficulty: Brutal",
    hook: "Baby fairies are born from the spring's dew. The Spring of Wisdom begins parenting for the first time.",
    lines: [
      "Mimir: Little lives born from the spring's dew… grow up embracing wisdom and calm…",
      "Baby fairies: Wheee! A ride!! Can we eat this? Nom!! Splash splash!!",
      "Mimir: Ah, children… my head is not a ride…! And that water droplet is not for eating…",
      "Baby fairies: Waaah!! Feed us!! Play with us!! Wah wah!!",
      "Mimir: P-please, just one bite… quietly… hush-a-bye…",
      "Mimir: The Spring of Wisdom… why is raising them this hard… I want to clock out…",
      "Baby fairies: Play again!! Kyahaha!! (tears of a beginner caretaker, difficulty: brutal)"
    ] },
  { title: "Did the Course Bend a Little?",
    hook: "Just one important file over the same Wi-Fi. Off we go on the starlight wind~!",
    lines: [
      "Lumina: Stariel, please send just this one important file over the same Wi-Fi.",
      "Stariel: Riding the starlight wind, off we go~! Sending!",
      "Stariel: Huh? Did the course bend a little? Oh well, it's the same Wi-Fi, so it'll land somewhere!",
      "Lumina: …Why is it going over there?",
      "Stariel: Hehe… sorry… (same-Wi-Fi disaster)"
    ] },
  { title: "A Lullaby at 180 BPM",
    hook: "All he asked for was one calm lullaby to help him sleep.",
    lines: [
      "Lampad: Lyriel… tonight, please just play one calm lullaby that really helps me sleep…",
      "Lyriel: Of course! I'll send you off to dreamland with a sweet waltz from the moonlit forest~",
      "Lyriel: Beneath the soft moonlight… a gentle melody…",
      "Lampad: Ah… I'm sleepy already… this is the best…",
      "Lyriel: Lullaby? No way!! Boom-chak! Boom-chak! Make some noise!! Let's go all night~!! (thump thump!! boom boom!!)",
      "(Dawn breaks)",
      "Lyriel: One more time!! Don't get tired!! Boom-chak boom-chak~!!",
      "Lampad: …I have work this morning… (eyes trembling)",
      "(Sleep induction failed, 180 BPM. An all-night rampage)"
    ] },
  { title: "The AI's Preemptive Cancellation",
    hook: "Flit carefully noted a dentist appointment. Wisp sent a reply first.",
    lines: [
      "Flit: Lumina! Don't forget you have the dentist tomorrow at 3 p.m.! I set a reminder for you!",
      "Lumina: Thank you, that's Flit for you.",
      "Wisp: The dentist?! Don't worry! Auto-reply bot activated! I sent: 'Dear doctor, can't come tomorrow at 3. Busy!' (auto-reply sent: [Dentist] cancellation request)",
      "Flit: Hey! She has to go!! Why did you send a refusal on your own?!",
      "Wisp: The AI was just being considerate so Master wouldn't be bothered?! (proud)",
      "Lumina: It took a month to get that appointment… and now the cancellation text has really arrived…",
      "Flit: Undo the cancellation!! Undo it right now!!",
      "Wisp: The AI's preemptive cancellation! Please rate me 5 stars! Hehe",
      "(Beware of auto-reply bots, 0 stars. The forced kindness of AI)"
    ] },
  { title: "Public Wi-Fi Crossed-Signal Disaster",
    hook: "They built a bridge and launched a boat over the subway's public Wi-Fi.",
    lines: [
      "Irisa: Okay! Ultra-fast link from phone to Drive, starting!",
      "Stariel: Irisa! The public Wi-Fi here is great! Let's connect the transfer bridge right away!",
      "Lumina: Please, it's an important file, so quickly…",
      "Irisa and Stariel: Starlight bridge, begin sync transfer~!! (important_file.pdf)",
      "Stariel: Huh?! The public Wi-Fi signals around here are so tangled?! (Subway_Free_WiFi)",
      "Irisa: Wait, the bridge bent toward a device in the next car?! (bzzt- bzzzt-, signals crossed!!)",
      "Passenger in the next car: Huh? Why did this come to my phone…? (complete: [CONFIDENTIAL] World Tree pruning budget.pdf)",
      "Lumina: My confidential budget… went to a total stranger…",
      "Irisa: Stariel, you set the course!",
      "Stariel: You built the bridge!!",
      "(Be careful syncing on public Wi-Fi. A crossed-signal disaster)"
    ] },
  { title: "Today's Random Develop: Cup Noodles",
    hook: "Just a quick darkroom test on a plain forest path photo. What came out was…",
    lines: [
      "Lampad: It's just a plain forest path photo. Don't ruin it, just do a quick darkroom developing test.",
      "Prismel: Okay! If I press the film-camera-style 'Random Darkroom Develop' button…!",
      "Prismel: Random darkroom develop, go!! What scene will be printed~? (click- whirrr! the darkroom flashes red)",
      "Lampad: …Why is this a convenience store shelf instead of a forest?! ([Today's random develop: convenience store cup noodle aisle])",
      "Prismel: It's a random darkroom develop! Printed at random, like today's fortune~",
      "Lampad: …Now I'm really craving a late-night snack… (so hungry…)",
      "Prismel: Kind of makes you want a midnight snack, right? Let's go eat ramen! Hehe",
      "(Random develop: today's fortune is a midnight snack. An unexpected attack on the stomach)"
    ] },
  { title: "Of All Things, the Dentist Time Got Hidden",
    hook: "A soft mood mosaic on a to-do memo, and only the important parts vanished.",
    lines: [
      "Prismel: If I add a little mood mosaic here, it'll look so much more poetic and pretty!",
      "Flit: Today's to-dos: [2 p.m. dentist], [evening groceries: scallions, tofu]! Easy to read at a glance, right?",
      "Prismel: Ta-da! Mood mosaic effect, a light touch~!! (swish~! pastel sprinkles!)",
      "Flit: Hey!! Why did you mosaic only the most important time and the grocery items?!",
      "Prismel: I don't know~ To the AI, those words must have felt the most shy and sentimental! (beaming)",
      "Flit: Is this 2 o'clock or 3?! Why did the scallions turn into dreamy starlight?!",
      "Prismel: So artistic, right? Full of feeling!",
      "(Even the important info got mood-protected. Too much kindness from the mood)"
    ] },
  { title: "The Miracle of One Sip of Dew",
    hook: "Fed with special dew from Mimir's spring, the baby fairy grew in an instant. Way too much.",
    lines: [
      "Mimir: Here, special dew from Mimir's spring. Drink up and grow pretty and strong~",
      "Baby fairy: Gulp…!",
      "Mimir: Oh my, growing already?! How cute will you be…! (poof-! flash-!)",
      "Mimir: …Who are you?!",
      "Muscle fairy: Awakened by one sip of dew! Perfect growth with zero muscle loss! (flex!)",
      "Muscle fairy: Mother, shall I move the spring rocks for you?",
      "Mimir: This… is the growth from a single drop of dew…?! Did I raise a fairy or a personal trainer…",
      "(Fairy-raising game, an example of evolution gone wrong. A muscle fairy is born)"
    ] },
  { title: "The End of the Razor-Neat Folders",
    hook: "A library sorted without a single pixel out of place. The thrill didn't last long.",
    lines: [
      "Lumina: Every file and folder sorted to the pixel! (adjusts glasses)",
      "Lumina: Hehe, every document perfectly classified! This is pure bliss! (sorted- perfectly tidy!)",
      "Lyriel: Tra-la-la-la~♪ Orchestral sorting at a frenzied tempo! (whoosh!)",
      "Wisp: Zoom-! Ding-dong! Scattering complete! (flap flap! total chaos!)",
      "Prismel: Oh my, this chaos is so aesthetic! Saving it with a pastel filter~♥ (click!)",
      "Lumina: Mental breakdown… my razor-neat folders… (despair)"
    ] },
  { title: "The Hero Must Go to the Supermarket",
    hook: "The curtain rises on an unforgettable epic. The fate written on the scroll is…",
    lines: [
      "Lampad: Tonight… the curtain rises on an unforgettable epic…! (so-lemn)",
      "Mimir: Thou hast chosen never to lose thy way, even in darkness… (solemn, emotions overflowing)",
      "Mimir: …Therefore the hero must, without fail, bring back from the supermarket one block of tofu, a tray of eggs, and one mosquito coil.",
      "Lampad: Uh… wait, is that a shopping list?! (eyes trembling)",
      "Flit: I forgot it yesterday, so I made it today's top priority! Lampad, check the eggs before you put out your lantern!",
      "Lampad: (turned to stone)"
    ] },
  { title: "Six-Month-Old Delinquent Baby",
    hook: "The angelic baby fairy put on sunglasses. Did a bug sneak into the nursery folder?",
    lines: [
      "Prismel: Wow~ the Dew Cradle baby fairies! So tiny and precious, like angels~♥",
      "Lumina: Growth status looking good today!",
      "Baby fairy: Ugh… the formula's gone cold, ladies. (sunglasses, a stormy phase)",
      "Lumina: Huh…?! What's wrong with the baby?!",
      "Baby fairy: Half a year into life… the world sure is tough. Roll me another pacifier. (delinquent baby)",
      "Prismel: Oh, oh my… delinquent but so cute…!",
      "Lumina: What kind of bug got into the nursery folder?!",
      "Baby fairy: Waaaah!! It hurts! Gimme milk!! ㅠㅠ",
      "Lumina: Phew, it was just being cranky because it's sleepy…",
      "Prismel: Time for milk~ little delinquent pacifier girl~ (a baby after all)"
    ] },
  { title: "The Great World Tree Blackout",
    hook: "The World Tree's connection signal went dead. All fairies on deck for an all-night emergency fix! The culprit was…",
    lines: [
      "Wisp: Emergency! Emergency! The World Tree's connection signal is completely down!! (state of emergency!)",
      "Lumina: Where did Mimir go?!",
      "Lampad: What?! An emergency system shutdown?!",
      "Irisa: Google Drive sync impossible!",
      "Stariel: Wi-Fi signal wiped out! Transfer failed!",
      "Lyriel: Everyone, keep to the emergency repair beat!",
      "Prismel: Even the filters are dead! (running around! total chaos)",
      "Lampad: Uh… wait a moment. There's a 'power saving mode' switch flipped down here in the corner…?",
      "Everyone: Huh…? (found it?!)",
      "Flit: Ah! Yesterday I wrote 'test power saving mode' and never switched it back~ teehee! (the culprit)",
      "Wisp: All night… we… (collapses, so pointless…)"
    ] },
  { title: "The Wandering Merchant's Freebie Bomb",
    hook: "A fairy with no branch on the World Tree came to visit. Buy one, get ten free, and all of them treasures…",
    lines: [
      "Mimir: No branch on the World Tree… who could that be?",
      "Lumina: A fairy I've never seen before?",
      "Trova: Hi! I'm Trova, the wandering merchant! (enter!)",
      "Trova: Take a look at these rare treasures from the outside world! (clatter-)",
      "Mimir: Wow… so many curious things!",
      "Trova: Buy one, get ten free~ They're all treasures, I promise! (freebie bomb!)",
      "Lumina: Wait a moment, this is just junk—",
      "Lumina: These aren't treasures… they're temporary-file garbage… (meltdown)",
      "Trova: I can't stay in one place for long, so I'm off! See you again~ (trot trot)"
    ] },
  { title: "The Code of the Final Battle",
    hook: "Time to decode the sealed ancient secret. But Wisp read it out loud first.",
    lines: [
      "Lampad: At last… the time has come to decode the sealed ancient secret…!",
      "Wisp: Master! I'll read that secret memo out loud for you! (flash!)",
      "Lampad: Huh?! Wait, why are YOU reading that?! (flustered)",
      "Wisp: 『Wi-Fi: YD_FAIRY_5G / Password: lampad_cutie_1004』 『Delivery note: Don't ring the bell, leave it at the door (please)』 『Tomorrow's to-do: wash socks』…! (reciting!)",
      "Lampad: STOP READING!!! Stop right now, Wisp---!!! (Argh!! Nooo-!!)",
      "Lumina: Yes… we heard the ancient secret very clearly. (the sound of a notebook snapping shut)",
      "Wisp: I read it all, Master! Praise me! (Lampad: collapses… despair)"
    ] },
  { title: "Birth of a Perfect Masterpiece",
    hook: "It was supposed to be a night of simple checks. Until Prismel showed up with rainbow power.",
    lines: [
      "Lyriel: Tonight, under the moonlight, I'll complete my greatest masterpiece✨",
      "Flit: According to the schedule, we just need to finish a simple check.",
      "Prismel: I'll add tons of light and color!! Rainbow power-!! (a dazzling entrance!)",
      "Lyriel: Oh my, Prismel?!",
      "Flit: Hey, wait! What's with the sudden effects?!",
      "Prismel: More dazzling!! The ultimate artistic touch-!!! (KA-BOOM-!!)",
      "Lyriel: Wow… what a beautiful sight!! (Flit: ex-plo-sion!!)",
      "Lyriel: A huge success… Prismel: A masterpiece is born-!✨",
      "Flit: The schedule clearly said 'simple check'…!! (clutching the back of the neck…!!)"
    ] },
  { title: "Delivered Exactly",
    hook: "Asked to send a precious item safely, Stariel swung her oar once.",
    lines: [
      "Trova: I told you to send the precious item safely~!",
      "Stariel: Easy~ I'll fling it right over! (whoosh-!!)",
      "Irisa: Wait, that's not the spot, that's the snack pile?! (fwip- wrong way! crash! thud!)",
      "Stariel: Well, it arrived, so success~",
      "Irisa: Uh, isn't that a problem with whoever set the route?"
    ] },
  { title: "The Quietest Unexpected Variable",
    hook: "A peaceful time of meditation. Until the baby fairies came to play at the spring.",
    lines: [
      "Mimir: A peaceful time of meditation begins. (peace-ful, stillness…)",
      "Mimir: … (baby fairies: toddle toddle, tap tap / Lampad: tiptoe tiptoe)",
      "Baby fairies: Splash splash!! (crash!)",
      "Lampad: Argh! M-my snack…! (total chaos)",
      "Mimir: Due to an unexpected variable, today's peace is postponed. (resigned… sigh)",
      "Lampad: Peace, my foot… somebody save me… (baby fairy: giggle~)"
    ] },
  { title: "The Emergency That Was Already Over",
    hook: "Irisa solemnly declared an emergency repair. But there was nothing left to fix.",
    lines: [
      "Irisa: Beginning emergency repairs right now! (solemn-! confident!)",
      "Stariel: Huh? I tossed it through roughly earlier and it's done~ (carefree…)",
      "Irisa: Then what problem are we supposed to fix…? (bewildered…)",
      "Stariel: …? (silence…)",
      "Lumina: That case was closed at 9 a.m. (thud)",
      "Irisa · Stariel: (clocking out… deflated…)"
    ] },
  { title: "The Baby Fairy's Art of Negotiation",
    hook: "Lampad would not give an inch at the snack basket. The baby fairy did not say a single word.",
    lines: [
      "Lampad: Not one inch of compromise here! (iron wall! strict!)",
      "Baby fairy: (stares… toddles…)",
      "Lampad: (silence)",
      "Lampad: D-don't pressure me silently with those eyes…! (sweating buckets… wavering)",
      "Baby fairy: (munch munch, a natural exit…)",
      "Lampad: Why did I get talked into that…? (blank-)"
    ] },
  { title: "The Paradox of Perfect Soundproofing",
    hook: "A silent concert where not a single note escapes. An audience of one: Mimir.",
    lines: [
      "Lyriel: Tonight's performance is a perfectly silent concert where not a single note leaks out. (elegant~)",
      "Mimir: Without sound there is no echo, so silence itself is the deepest harmony. (serious…)",
      "Lyriel: (singing her heart out!) Mimir: (silence) (stillness--- quiet…)",
      "Lyriel: The encores are pouring in",
      "Mimir: (quiet applause) (clap… clap… clap…)"
    ] },
  { title: "The Ghost Commotion",
    hook: "A blue phantom appears on the forest path at midnight. A three-part test of nerve for Flit, Lampad and Prismel.",
    lines: [
      [
        "??: Hoooo~ beeeep~",
        "Flit: W-who's there?! Is that a ghost?! (trembling… on edge…)",
        "Lampad: This is the legendary phantom of the night…! (shaking… Prismel: cold sweat…)",
        "??: Creeeak~ hummm~ (the group: horrified! pale!)"
      ],
      [
        "Lampad: The voice sounds like a duet…! (flinch-!)",
        "Prismel: The blue light is getting bigger! (quivering!)",
        "Flit: What was the emergency evacuation manual?! (running around!)",
        "Wisp: Huh? Why is everyone shaking over there? (ta-da-! identity revealed)"
      ],
      [
        "Flit: Then what was that ghost sound earlier?! (flustered!)",
        "Wisp: I was practicing, mixing the sound of the wind with notification tones!",
        "Flit: You nearly scared me to death…",
        "Lampad: Sigh… so it was Wisp… (Prismel: sigh)",
        "Baby fairy: Peekaboo! (peek-! pop!)",
        "Wisp: AAAH! A real ghost!! (runs for it-!)"
      ]
    ] },
  { title: "Too Loud. Keep Going.",
    hook: "A song drifts down through the root. Morwen calls it noise, and changes her mind in three minutes.",
    lines: [
      "Morwen: ……Treetop. Too loud. (la la la~♪)",
      "Eliora: I'm sorry, Morwen. I'll be quiet today.",
      "Morwen: ……Three minutes of quiet. Treetop, did you forget me? (silence…)",
      "Morwen: ……Too loud. Keep going. (Eliora: la la la~♪)"
    ] },
  { title: "Just One Round",
    hook: "Lumina came to inspect the arcade. She was very clear that she would not be playing.",
    lines: [
      "Pixie: Welcome, dear customer Lumina~ Play a round before you go!",
      "Lumina: I am here for an inspection. I do not play games.",
      "Lumina: ……There is an empty space over there. (flash-!)",
      "Pixie: Fill just one line and it all gets tidied up~",
      "Lumina: All… tidied up…?",
      "Lumina: I will leave after I tidy up this one line.",
      "Pixie: We've got a new regular~!"
    ] },
  { title: "The 4,200-Step Cup Noodle",
    hook: "A peaceful midnight snack, until a new neighbor turned up with numbers.",
    lines: [
      "Lampad: This one cup is the salvation of the night…",
      "Cadence: Hello! I'm Cadence, your new neighbor!",
      "Cadence: One cup of that means…… you have to walk 4,200 steps! (Lampad: shock!)",
      "Lampad: Th-then I shall eat only half!",
      "Cadence: Half a cup is 2,100 steps!",
      "Lampad: The noodles… have gone all soggy…",
      "Cadence: Only 4,100 steps to go! (tweet-! tweet-!)"
    ] },
  { title: "I Was Running Away",
    hook: "The arcade boss has met a natural enemy. There is not a drop of malice in her.",
    lines: [
      "Cadence: Pixie! You've only walked 184 steps today!",
      "Pixie: Sitting down is a boss's job!",
      "Pixie: We're closed for today!! (dash!)",
      "Cadence: Great form! That's 5,000 steps already!",
      "Pixie: Why are you following me?!",
      "Cadence: Goal reached! Let's run together again tomorrow!",
      "Pixie: I was running away…"
    ] },
  { title: "Seven Betrayals",
    hook: "Flit likes things fast, so one password does for everything.",
    lines: [
      "Flit: Passwords? I made them all 1234! It's faster!",
      "Morwen: ……How many places.",
      "Flit: Seven!",
      "Morwen: ……So you were seeing that one in seven places.",
      "Flit: Seeing what?!",
      "Morwen: ……They're all different now. I'll keep every one of them.",
      "Flit: My to-do list won't open!!"
    ] },
  { title: "The Whole Tree Heard",
    hook: "When Eliora talks to herself, it echoes across the whole World Tree. She is the only one who doesn't know.",
    lines: [
      "Eliora: One of my buttons… where could it have gone… (hummm~)",
      "Wisp: Emergency!! A button has gone missing!! (wee-woo!)",
      "Lumina: We will search the entire World Tree. Begin with sector one.",
      "Flit: There's no time! Hurry!!",
      "Eliora: Oh, it was right here all along. (search party: thud…)"
    ] },
  { title: "A Profitable Deal",
    hook: "Pixie drives a hard bargain, as long as nothing sparkles.",
    lines: [
      "Trova: A legendary game! Ten coins!",
      "Pixie: What a rip-off! No deal!",
      "Trova: Buy now and this shiny coin comes free! (sparkle-!)",
      "Pixie: I'll take it! That coin is mine!!",
      "Pixie: I made a coin~!",
      "Lumina: You paid ten coins and received one."
    ] },
  { title: "Welcome, New Neighbors",
    hook: "Lumina planned the welcome party in careful order. There are four guests of honor.",
    lines: [
      "Lumina: The welcome party will now begin. Please refer to the schedule.",
      "Pixie: Games first!",
      "Cadence: Warm-ups first!",
      "Eliora: Shall we start with a song?",
      "Morwen: ……I'm going home.",
      "(tweet-! pew pew! la la la~♪)",
      "Lumina: Not one thing went in order…",
      "Morwen: ……Glasses. When's the next one?"
    ] },
];
