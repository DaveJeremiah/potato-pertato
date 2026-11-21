/**
 * Play Translate — Interactive Story Decoder Data
 * Real Grade 4 Cambridge Primary English extracts with:
 *  - 30-Second Movie Trailer intro (read BEFORE opening the book!)
 *  - 4 Door-Key Gesture Words
 *  - Inline highlighted tricky phrases ('phrase') & hard vocabulary ('vocab')
 *  - 2026 Kid-English translations, gesture cues & example sentences
 */

export const PLAY_TRANSLATE_STORIES = [
  {
    id: 'doctor-dolittle',
    weekTag: 'Week 2 • Unit 4.9',
    title: 'The Story of Doctor Dolittle',
    subtitle: 'Chapter VIII: "Are you a good noticer?" — Hugh Lofting (1922)',
    emoji: '🦜',
    accentColor: '#7B3F9E',
    movieTrailer:
      'Today we’re meeting a poor 9-year-old boy named Tommy who brings an injured squirrel to a magical animal doctor. While they sit by the fire, a 182-year-old parrot starts talking to Tommy and asks if he can read. Tommy gets super embarrassed because he can’t — and the doctor does something really kind.',
    gestureWords: [
      { word: 'cobbler', gesture: '🔨 Pretend to hammer a shoe', meaning: 'A person who makes and fixes shoes' },
      { word: 'hearth', gesture: '🔥 Warm your hands by a fire', meaning: 'The stone floor in front of a fireplace' },
      { word: 'ashamed', gesture: '😳 Cover blushing cheeks & look down', meaning: 'Feeling embarrassed or shy' },
      { word: 'noticer', gesture: '👀 Make binoculars with your hands', meaning: 'Someone who spots tiny details' }
    ],
    paragraphs: [
      [
        { type: 'text', text: '"Do you mean to say," I asked, "that animals really have a language of their own?"' }
      ],
      [
        { type: 'text', text: '"Of course they do, Tommy!" replied Polynesia, Doctor Dolittle\'s wise grey parrot, fluffing her feathers beside the warm ' },
        {
          type: 'vocab',
          id: 'dd-hearth',
          text: 'hearth',
          modern: 'fireplace floor',
          whyHard: 'Old-fashioned house word from 100+ years ago.',
          gesture: '🔥 Rub your hands together like warming them by a cosy fire!',
          example: 'The cat curled up asleep on the warm hearth.'
        },
        { type: 'text', text: '. "Animals don\'t always speak with their mouths. They talk with their ears, with their feet, with their tails — with everything! Tell me, ' },
        {
          type: 'phrase',
          id: 'dd-noticer',
          text: 'are you a good noticer?',
          modern: 'Are you good at spotting tiny clues?',
          whyHard: '"Noticer" is an unusual made-up-sounding noun from the verb "notice".',
          gesture: '👀 Make binoculars around your eyes and scan the room!',
          example: 'Polynesia wants to know if Tommy pays close attention to small animal movements.'
        },
        { type: 'text', text: '"' }
      ],
      [
        { type: 'text', text: 'I thought for a moment. "I try to be," I answered. Then Polynesia asked if I could write down animal words in a notebook. My cheeks turned bright red and I looked down at the floor. "' },
        {
          type: 'phrase',
          id: 'dd-savage',
          text: "I'm not much more than a savage",
          modern: "I feel totally uneducated / like a wild kid who doesn't know anything!",
          whyHard: 'In 1922, people used "savage" to mean wild or unschooled.',
          gesture: '🙈 Shrug your shoulders shyly and look down.',
          example: 'Tommy is being hard on himself because he never got to go to school.'
        },
        { type: 'text', text: '," I whispered, feeling ' },
        {
          type: 'vocab',
          id: 'dd-ashamed',
          text: 'ashamed',
          modern: 'really embarrassed',
          whyHard: 'Stronger feeling word than just "shy".',
          gesture: '😳 Cover your cheeks like they are turning bright red!',
          example: 'Tommy felt ashamed because he was 9½ and could not read.'
        },
        { type: 'text', text: '. "I still cannot read or write my A-B-C. My father is a poor ' },
        {
          type: 'vocab',
          id: 'dd-cobbler',
          text: 'cobbler',
          modern: 'shoemaker',
          whyHard: 'An old job title we rarely hear today.',
          gesture: '🔨 Pretend to tap nails into the bottom of a leather boot!',
          example: 'In the olden days, every village had a cobbler to repair worn-out shoes.'
        },
        { type: 'text', text: ' and ' },
        {
          type: 'phrase',
          id: 'dd-poor',
          text: "my father's too poor to send me to school",
          modern: "My dad doesn't have enough money to pay for school",
          whyHard: 'Notice "father\'s" here is a contraction for "father is" — NOT ownership!',
          gesture: '💸 Turn your pockets inside out to show empty pockets.',
          example: 'Back in the 1800s, school wasn\'t free for every child.'
        },
        { type: 'text', text: '."' }
      ],
      [
        { type: 'text', text: 'Doctor Dolittle smiled warmly and handed me a biscuit. "' },
        {
          type: 'phrase',
          id: 'dd-scandal',
          text: "'Twould be a great scandal if a clever boy like you stayed without letters",
          modern: 'It would be crazy and unfair if a smart kid like you never learned to read and write!',
          whyHard: '"\'Twould" = It would; "scandal" = something shocking; "without letters" = unable to read.',
          gesture: '🙅 Shake your head in disbelief, then point kindly at a book!',
          example: 'Doctor Dolittle is saying Tommy is way too bright to miss out on learning.'
        },
        { type: 'text', text: '," he said kindly. "After tea, I will teach you myself!"' }
      ]
    ]
  },
  {
    id: 'scorpion-and-frog',
    weekTag: 'Week 2 • Unit 4.11–4.12',
    title: 'The Scorpion and the Frog',
    subtitle: 'Traditional Fable & Proverbs (LB pp. 123–127)',
    emoji: '🦂',
    accentColor: '#C85103',
    movieTrailer:
      'A dangerous scorpion wants to cross a rushing river, but he can’t swim. He begs a kind frog for a ride on his back and swears he won’t sting him because they’d both drown. The frog agrees — and halfway across the river, something shocking happens!',
    gestureWords: [
      { word: 'persuade', gesture: '🙏 Put hands together & plead', meaning: 'Talk someone into saying yes' },
      { word: 'poisonous', gesture: '☠️ Cross arms in an X', meaning: 'Full of deadly venom' },
      { word: 'nature', gesture: '❤️ Point to your heart/instinct', meaning: 'Who you truly are inside' },
      { word: 'moral', gesture: '💡 Point up like a lightbulb!', meaning: 'The wise life lesson of a story' }
    ],
    paragraphs: [
      [
        { type: 'text', text: 'One sunny morning, a scorpion stood by the ' },
        {
          type: 'vocab',
          id: 'sf-bank',
          text: 'riverbank',
          modern: 'edge of the river',
          whyHard: 'Students sometimes confuse "bank" with a money bank!',
          gesture: '🌊 Wave one hand like flowing water beside the ground.',
          example: 'The scorpion waited on the muddy riverbank looking for a ride.'
        },
        { type: 'text', text: '. He wanted to reach the other side, but he could not swim. Spotting a friendly green frog on a lily pad, the scorpion tried to ' },
        {
          type: 'vocab',
          id: 'sf-persuade',
          text: 'persuade',
          modern: 'convince / talk someone into it',
          whyHard: 'Academic verb for getting someone to agree.',
          gesture: '🙏 Clasp your hands and give your best puppy-dog eyes!',
          example: 'The scorpion used clever logic to persuade the nervous frog.'
        },
        { type: 'text', text: ' him: "Excuse me, Mr Frog! Would you kindly carry me across on your back?"' }
      ],
      [
        { type: 'text', text: 'The frog hopped back nervously. "Certainly not!" he croaked. "You will sting me with your ' },
        {
          type: 'vocab',
          id: 'sf-poisonous',
          text: 'poisonous',
          modern: 'deadly / full of venom',
          whyHard: 'Tricky spelling with -ous ending.',
          gesture: '🦂 Curl your hand behind your back like a scorpion stinger!',
          example: 'Every animal by the river feared the scorpion\'s poisonous tail.'
        },
        { type: 'text', text: ' tail!"' }
      ],
      [
        { type: 'text', text: '"Don\'t be silly," replied the scorpion smoothly. "' },
        {
          type: 'phrase',
          id: 'sf-logic',
          text: 'If I sting you in mid-stream, you will sink and I shall drown too!',
          modern: 'Why would I sting you in the middle of the water? If you sink, I’m going down with you!',
          whyHard: '"Mid-stream" = middle of the river; "shall" = formal word for "will".',
          gesture: '🤷 Spread both hands wide like "That makes zero sense!"',
          example: 'This clever argument is what finally convinced the frog.'
        },
        { type: 'text', text: '" The frog thought carefully and agreed.' }
      ],
      [
        { type: 'text', text: 'Halfway across, the scorpion suddenly raised his tail and stung the frog! "Why did you do that?" gasped the poor frog. "Now we will both drown!"' }
      ],
      [
        { type: 'text', text: '"I am sorry," sighed the scorpion as they sank. "' },
        {
          type: 'phrase',
          id: 'sf-nature',
          text: "I couldn't help it — it is in my nature!",
          modern: "I can't stop myself — stinging is just how I'm built!",
          whyHard: 'Here "nature" does NOT mean trees and grass; it means your built-in personality/instinct.',
          gesture: '❤️ Tap your chest twice — "It\'s just who I am!"',
          example: 'This matches the proverb: "A leopard cannot change its spots."'
        },
        { type: 'text', text: '"' }
      ]
    ]
  },
  {
    id: 'harrys-mad',
    weekTag: 'Week 1 • Unit 4.4',
    title: "Harry's Mad",
    subtitle: 'Chapter 2: "Meeting Madison" — Dick King-Smith',
    emoji: '🗣️',
    accentColor: '#1D5B79',
    movieTrailer:
      'Harry is disappointed that his late Great Uncle George left him a grey parrot instead of money. Harry tries offering the bird a peanut in a silly baby voice — and nearly falls over when the parrot answers back in perfect, sassy American English!',
    gestureWords: [
      { word: 'amiably', gesture: '😊 Give a big warm friendly smile', meaning: 'In a friendly, pleasant way' },
      { word: 'hoarse', gesture: '🗣️ Hold throat & whisper croakily', meaning: 'Rough, scratchy voice (not the animal!)' },
      { word: 'linguistics', gesture: '📚 Mime opening a giant dictionary', meaning: 'The study of languages' },
      { word: 'practical joke', gesture: '😜 Wink & hide behind a curtain', meaning: 'A sneaky prank or trick' }
    ],
    paragraphs: [
      [
        { type: 'text', text: '"Want – a – peanut – Polly?" Harry said slowly and loudly, ' },
        {
          type: 'phrase',
          id: 'hm-foreigner',
          text: 'as if speaking to a foreigner',
          modern: 'talking super slowly like the bird didn’t understand English',
          whyHard: 'Simile showing Harry assumed the parrot was just a dumb bird.',
          gesture: '🐢 Move hands in slow motion while mouthing words slowly.',
          example: 'Harry didn\'t realise Madison spoke better English than most humans!'
        },
        { type: 'text', text: '.' }
      ],
      [
        { type: 'text', text: '"Correct," said the parrot ' },
        {
          type: 'vocab',
          id: 'hm-amiably',
          text: 'amiably',
          modern: 'in a super friendly, polite way',
          whyHard: 'Adverb from "amiable" (-ble changes to -bly!).',
          gesture: '😊 Give a polite little bow with a big friendly grin!',
          example: 'Madison wasn\'t angry yet — he answered Harry amiably.'
        },
        { type: 'text', text: '. "I would indeed be grateful for a peanut. However, who said you could call me Polly? My name is Madison."' }
      ],
      [
        { type: 'text', text: 'Harry stood frozen in shock and looked under the bed and behind the curtains. "' },
        {
          type: 'phrase',
          id: 'hm-cat',
          text: 'Cat got your tongue?',
          modern: 'Why have you suddenly gone totally silent?',
          whyHard: 'Famous English IDIOM — has nothing to do with a real cat!',
          gesture: '🤐 Zip your lips shut and widen your eyes in shock!',
          example: 'Madison teased Harry because Harry was too stunned to say a word.'
        },
        { type: 'text', text: '" asked Madison in a dry, ' },
        {
          type: 'vocab',
          id: 'hm-hoarse',
          text: 'hoarse',
          modern: 'rough and croaky voice',
          whyHard: 'Homophone trap! "hoarse" = scratchy throat; "horse" = the riding animal.',
          gesture: '🗣️ Gently hold your throat and cough lightly.',
          example: 'After cheering at the football game, my voice was hoarse.'
        },
        { type: 'text', text: ' whisper. "Great Uncle George was an eminent ' },
        {
          type: 'vocab',
          id: 'hm-linguistics',
          text: 'professor of linguistics',
          modern: 'a super-smart university teacher who studies languages',
          whyHard: 'Two long academic words combined.',
          gesture: '🤓 Adjust invisible glasses and open a giant book!',
          example: 'That\'s how Madison learned to speak English so brilliantly for 30 years.'
        },
        { type: 'text', text: '!"' }
      ]
    ]
  },
  {
    id: 'mummy-mystery',
    weekTag: 'Week 3 Preview • Unit 5.2',
    title: 'Mummy Mystery Baffles Experts',
    subtitle: '1903 Newspaper Report — Valley of the Kings (LB p. 132)',
    emoji: '🏛️',
    accentColor: '#1B7A43',
    movieTrailer:
      'Over 100 years ago, archaeologists in Egypt opened a secret tomb in the Valley of the Kings and found a royal mummy — with a huge mystery! Even the smartest scientists couldn’t figure out who the mummy really was.',
    gestureWords: [
      { word: 'baffles', gesture: '🤔 Scratch head with confused face', meaning: 'Completely puzzles or confuses' },
      { word: 'archaeologist', gesture: '⛏️ Gently brush dust off a relic', meaning: 'Scientist who digs up ancient history' },
      { word: 'sarcophagus', gesture: '⚰️ Trace a giant stone coffin', meaning: 'A decorated ancient stone coffin' },
      { word: 'preserved', gesture: '🛡️ Wrap arms tightly to protect', meaning: 'Kept safe from rotting over time' }
    ],
    paragraphs: [
      [
        { type: 'text', text: 'CAIRO, 1903 — A remarkable discovery in Egypt\'s Valley of the Kings has ' },
        {
          type: 'vocab',
          id: 'mm-baffled',
          text: 'baffled',
          modern: 'totally confused / stumped',
          whyHard: 'Punchy newspaper headline verb!',
          gesture: '🤔 Scratch your head and squint like solving an impossible riddle.',
          example: 'The missing name on the tomb baffled every expert in Cairo.'
        },
        { type: 'text', text: ' leading scientists this week. Inside a hidden chamber, an ' },
        {
          type: 'vocab',
          id: 'mm-archaeologist',
          text: 'archaeologist',
          modern: 'ancient-history detective who digs up tombs',
          whyHard: 'Long Greek-root spelling (arch-ae-o-logist).',
          gesture: '⛏️ Pretend to gently brush sand off a golden treasure!',
          example: 'Howard Carter was a famous archaeologist in Egypt.'
        },
        { type: 'text', text: ' uncovered a sealed stone ' },
        {
          type: 'vocab',
          id: 'mm-sarcophagus',
          text: 'sarcophagus',
          modern: 'decorated ancient stone coffin',
          whyHard: 'Ancient Egypt topic vocabulary.',
          gesture: '📦 Trace a big heavy rectangular stone box in the air.',
          example: 'The pharaoh\'s golden mask lay inside the heavy sarcophagus.'
        },
        { type: 'text', text: ' holding a remarkably ' },
        {
          type: 'vocab',
          id: 'mm-preserved',
          text: 'preserved',
          modern: 'kept in amazing condition for thousands of years',
          whyHard: 'Formal non-fiction word meaning "protected from decay".',
          gesture: '🛡️ Cross arms protectively like a shield!',
          example: 'The dry desert air preserved the mummy for over 3,000 years.'
        },
        { type: 'text', text: ' royal mummy — yet ' },
        {
          type: 'phrase',
          id: 'mm-identity',
          text: 'no inscription reveals the royal occupant\'s identity',
          modern: 'there is no name written anywhere to tell us who is inside!',
          whyHard: '"Inscription" = carved writing; "occupant" = the person inside.',
          gesture: '🔍 Squint at an invisible stone wall looking for a name tag!',
          example: 'Without a name carved on the wall, experts had to become history detectives.'
        },
        { type: 'text', text: '.' }
      ]
    ]
  }
];
