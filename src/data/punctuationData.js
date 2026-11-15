export const PUNCTUATION_SURGERY_ITEMS = [
  {
    "id": "speech-1",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Starter",
    "label": "Speech Practice 1 • Direct Speech Opener",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "who said you could call me polly asked the parrot",
    "correctSentence": "\"Who said you could call me Polly?\" asked the parrot.",
    "clueList": [
      "1. Opening speech marks (\") before the spoken words",
      "2. Capital \"W\" to begin the spoken sentence (\"Who\")",
      "3. Capital \"P\" for the character name \"Polly\"",
      "4. Question mark (?) inside closing speech marks (\"Polly?\")",
      "5. Full stop (.) after \"parrot.\""
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "who",
        "fixed": "\"Who",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital W",
        "explain": "Open speech marks (\") and capitalize the first word spoken by Madison!"
      },
      {
        "id": "t2",
        "raw": "said",
        "fixed": "said",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "you",
        "fixed": "you",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "could",
        "fixed": "could",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "call",
        "fixed": "call",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "me",
        "fixed": "me",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "polly",
        "fixed": "Polly?\"",
        "needsFix": true,
        "fixType": "Capital P + Question Mark ? + Close Speech \"",
        "explain": "Polly is a name (Capital P). Keep the question mark (?) INSIDE closing speech marks!"
      },
      {
        "id": "t8",
        "raw": "asked",
        "fixed": "asked",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "parrot",
        "fixed": "parrot.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish the narrative sentence with a full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-2",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 2 • Reporting Verb Opener (LB p. 98)",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "sibongile replied a new basketball please",
    "correctSentence": "Sibongile replied, \"A new basketball, please.\"",
    "clueList": [
      "1. Capital \"S\" for proper noun \"Sibongile\"",
      "2. Comma (,) after reporting verb \"replied,\"",
      "3. Opening speech marks (\") and Capital \"A\" for spoken words",
      "4. Comma (,) before the polite word \"please\"",
      "5. Full stop (.) inside closing speech marks"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "sibongile",
        "fixed": "Sibongile",
        "needsFix": true,
        "fixType": "Capital S (Proper Noun)",
        "explain": "Sibongile is a person's name, so it must start with a capital letter!"
      },
      {
        "id": "t2",
        "raw": "replied",
        "fixed": "replied,",
        "needsFix": true,
        "fixType": "Comma after reporting verb (,)",
        "explain": "Rule (LB p. 98): A comma appears before spoken words when the speaker is introduced first!"
      },
      {
        "id": "t3",
        "raw": "a",
        "fixed": "\"A",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital A",
        "explain": "Open speech marks (\") and capitalize the first letter of the words spoken!"
      },
      {
        "id": "t4",
        "raw": "new",
        "fixed": "new",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "basketball",
        "fixed": "basketball,",
        "needsFix": true,
        "fixType": "Comma in speech (,)",
        "explain": "Insert a pause comma before \"please\"!"
      },
      {
        "id": "t6",
        "raw": "please",
        "fixed": "please.\"",
        "needsFix": true,
        "fixType": "Full Stop . + Close Speech \"",
        "explain": "Place the full stop (.) inside the closing speech marks!"
      }
    ]
  },
  {
    "id": "speech-3",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 3 • Punctuation Inside Quotes (LB p. 98)",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "i think i can do that said anwar smiling",
    "correctSentence": "\"I think I can do that,\" said Anwar, smiling.",
    "clueList": [
      "1. Opening speech marks (\") + Capital \"I\"",
      "2. Capitalize pronoun \"I\" in \"think I can\"",
      "3. Comma (,) inside closing speech marks (\"that,\")",
      "4. Capital \"A\" for proper noun \"Anwar\"",
      "5. Comma after Anwar and full stop at end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "i",
        "fixed": "\"I",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital I",
        "explain": "Open speech marks (\") and capitalize the pronoun \"I\"!"
      },
      {
        "id": "t2",
        "raw": "think",
        "fixed": "think",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "i",
        "fixed": "I",
        "needsFix": true,
        "fixType": "Capital I (Pronoun)",
        "explain": "The pronoun \"I\" is always capitalized, even mid-sentence!"
      },
      {
        "id": "t4",
        "raw": "can",
        "fixed": "can",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "do",
        "fixed": "do",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "that",
        "fixed": "that,\"",
        "needsFix": true,
        "fixType": "Comma , + Close Speech \"",
        "explain": "A comma appears INSIDE closing speech marks before the reporting verb!"
      },
      {
        "id": "t7",
        "raw": "said",
        "fixed": "said",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "anwar",
        "fixed": "Anwar,",
        "needsFix": true,
        "fixType": "Capital A (Proper Noun) + Comma ,",
        "explain": "Anwar is a name (Capital A) followed by a comma before the participle \"smiling\"!"
      },
      {
        "id": "t9",
        "raw": "smiling",
        "fixed": "smiling.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-4",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Starter",
    "label": "Speech Practice 4 • Exclamation in Speech (LB p. 96)",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "hold on to your hats shouted the reviewer",
    "correctSentence": "\"Hold on to your hats!\" shouted the reviewer.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"H\"",
      "2. Exclamation mark (!) inside closing speech marks",
      "3. Full stop (.) at the end of the narrative sentence"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "hold",
        "fixed": "\"Hold",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital H",
        "explain": "Open speech marks (\") and capitalize \"Hold\" at the start of the quote!"
      },
      {
        "id": "t2",
        "raw": "on",
        "fixed": "on",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "your",
        "fixed": "your",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "hats",
        "fixed": "hats!\"",
        "needsFix": true,
        "fixType": "Exclamation ! + Close Speech \"",
        "explain": "The Financial Times reviewer shouted with excitement — put (!) inside quotes!"
      },
      {
        "id": "t6",
        "raw": "shouted",
        "fixed": "shouted",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "reviewer",
        "fixed": "reviewer.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish the narrative statement with a full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-5",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 5 • Doctor Dolittle Secret Language",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "polynesia whispered animals have their own secret language",
    "correctSentence": "Polynesia whispered, \"Animals have their own secret language.\"",
    "clueList": [
      "1. Capital \"P\" for character name \"Polynesia\"",
      "2. Comma (,) after \"whispered,\"",
      "3. Opening speech marks (\") and Capital \"A\" for \"Animals\"",
      "4. Full stop (.) inside closing speech marks"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "polynesia",
        "fixed": "Polynesia",
        "needsFix": true,
        "fixType": "Capital P (Proper Noun)",
        "explain": "Polynesia the clever parrot is a proper noun!"
      },
      {
        "id": "t2",
        "raw": "whispered",
        "fixed": "whispered,",
        "needsFix": true,
        "fixType": "Comma after reporting verb (,)",
        "explain": "Put a comma after \"whispered\" before opening speech marks!"
      },
      {
        "id": "t3",
        "raw": "animals",
        "fixed": "\"Animals",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital A",
        "explain": "Open speech marks (\") and start spoken sentence with a capital letter!"
      },
      {
        "id": "t4",
        "raw": "have",
        "fixed": "have",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "their",
        "fixed": "their",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "own",
        "fixed": "own",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "secret",
        "fixed": "secret",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "language",
        "fixed": "language.\"",
        "needsFix": true,
        "fixType": "Full Stop . + Close Speech \"",
        "explain": "Full stop (.) goes inside the closing speech marks (\")!"
      }
    ]
  },
  {
    "id": "speech-6",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 6 • Story Climax Punchline (LB p. 104)",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "call me dad said mad with a cheeky grin",
    "correctSentence": "\"Call me Dad,\" said Mad with a cheeky grin.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"C\" for \"Call\"",
      "2. Capital \"D\" for \"Dad\" used as a proper name",
      "3. Comma (,) inside speech marks after \"Dad,\"",
      "4. Capital \"M\" for the parrot's nickname \"Mad\"",
      "5. Full stop (.) at the end of the sentence"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "call",
        "fixed": "\"Call",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital C",
        "explain": "Open speech marks (\") and capitalize \"Call\"!"
      },
      {
        "id": "t2",
        "raw": "me",
        "fixed": "me",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "dad",
        "fixed": "Dad,\"",
        "needsFix": true,
        "fixType": "Capital D (Proper Noun) + Comma , + Close Speech \"",
        "explain": "Dad is addressed as a proper name (Capital D) with comma inside closing speech marks!"
      },
      {
        "id": "t4",
        "raw": "said",
        "fixed": "said",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "mad",
        "fixed": "Mad",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun)",
        "explain": "Mad is the proper nickname of the parrot (Madison)!"
      },
      {
        "id": "t6",
        "raw": "with",
        "fixed": "with",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "a",
        "fixed": "a",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "cheeky",
        "fixed": "cheeky",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "grin",
        "fixed": "grin.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End the narrative sentence with a full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-7",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 7 • Question Asked in Speech",
    "marks": "1.5 marks",
    "targetCount": 5,
    "rawSentence": "doctor dolittle asked can you teach me bird language",
    "correctSentence": "Doctor Dolittle asked, \"Can you teach me bird language?\"",
    "clueList": [
      "1. Capital \"D\" for title \"Doctor\"",
      "2. Capital \"D\" for proper surname \"Dolittle\"",
      "3. Comma (,) after \"asked,\"",
      "4. Opening speech marks (\") and Capital \"C\" for \"Can\"",
      "5. Question mark (?) inside closing speech marks"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "doctor",
        "fixed": "Doctor",
        "needsFix": true,
        "fixType": "Capital D (Title)",
        "explain": "Doctor is an official title and starts the sentence!"
      },
      {
        "id": "t2",
        "raw": "dolittle",
        "fixed": "Dolittle",
        "needsFix": true,
        "fixType": "Capital D (Proper Noun)",
        "explain": "Dolittle is the character's surname!"
      },
      {
        "id": "t3",
        "raw": "asked",
        "fixed": "asked,",
        "needsFix": true,
        "fixType": "Comma after reporting verb (,)",
        "explain": "Place a comma before opening speech marks!"
      },
      {
        "id": "t4",
        "raw": "can",
        "fixed": "\"Can",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital C",
        "explain": "Open speech marks (\") and capitalize the first spoken word!"
      },
      {
        "id": "t5",
        "raw": "you",
        "fixed": "you",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "teach",
        "fixed": "teach",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "me",
        "fixed": "me",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "bird",
        "fixed": "bird",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "language",
        "fixed": "language?\"",
        "needsFix": true,
        "fixType": "Question Mark ? + Close Speech \"",
        "explain": "Put the question mark (?) inside the closing speech marks!"
      }
    ]
  },
  {
    "id": "speech-8",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 8 • Incredulous Question in Speech",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "is that bird really talking gasped mrs holdsworth",
    "correctSentence": "\"Is that bird really talking?\" gasped Mrs Holdsworth.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"I\"",
      "2. Question mark (?) inside closing speech marks",
      "3. Capital \"M\" for title \"Mrs\"",
      "4. Capital \"H\" for family name \"Holdsworth\" + full stop"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "is",
        "fixed": "\"Is",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital I",
        "explain": "Open speech marks (\") and capitalize \"Is\"!"
      },
      {
        "id": "t2",
        "raw": "that",
        "fixed": "that",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "bird",
        "fixed": "bird",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "really",
        "fixed": "really",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "talking",
        "fixed": "talking?\"",
        "needsFix": true,
        "fixType": "Question Mark ? + Close Speech \"",
        "explain": "Place the question mark (?) inside closing speech marks!"
      },
      {
        "id": "t6",
        "raw": "gasped",
        "fixed": "gasped",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "mrs",
        "fixed": "Mrs",
        "needsFix": true,
        "fixType": "Capital M (Title)",
        "explain": "Mrs is an official title!"
      },
      {
        "id": "t8",
        "raw": "holdsworth",
        "fixed": "Holdsworth.",
        "needsFix": true,
        "fixType": "Capital H (Proper Noun) + Full Stop .",
        "explain": "Holdsworth is a proper family name. End with full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-9",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Core",
    "label": "Speech Practice 9 • Shouted Warning in Speech",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "look out behind you yelled the frightened sailor",
    "correctSentence": "\"Look out behind you!\" yelled the frightened sailor.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"L\" for \"Look\"",
      "2. Exclamation mark (!) inside closing speech marks",
      "3. Full stop (.) at the end of the sentence"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "look",
        "fixed": "\"Look",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital L",
        "explain": "Open speech marks (\") and capitalize \"Look\"!"
      },
      {
        "id": "t2",
        "raw": "out",
        "fixed": "out",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "behind",
        "fixed": "behind",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "you",
        "fixed": "you!\"",
        "needsFix": true,
        "fixType": "Exclamation ! + Close Speech \"",
        "explain": "Put an exclamation mark (!) inside closing speech marks!"
      },
      {
        "id": "t5",
        "raw": "yelled",
        "fixed": "yelled",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "frightened",
        "fixed": "frightened",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "sailor",
        "fixed": "sailor.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish the narrative sentence with a full stop (.)!"
      }
    ]
  },
  {
    "id": "speech-10",
    "category": "Speech & Dialogue",
    "paper": "💬 Speech & Dialogue",
    "level": "Challenger",
    "label": "Speech Practice 10 • Written Will Extract (LB p. 96)",
    "marks": "2 marks",
    "targetCount": 5,
    "rawSentence": "great uncle george wrote madison is no ordinary parrot",
    "correctSentence": "Great Uncle George wrote, \"Madison is no ordinary parrot.\"",
    "clueList": [
      "1. Capital \"G\" and \"U\" for \"Great Uncle\"",
      "2. Capital \"G\" for proper noun \"George\"",
      "3. Comma (,) after reporting verb \"wrote,\"",
      "4. Opening speech marks (\") and Capital \"M\" for \"Madison\"",
      "5. Full stop (.) inside closing speech marks"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "great",
        "fixed": "Great",
        "needsFix": true,
        "fixType": "Capital G (Title)",
        "explain": "Great is capitalized at the start of the title Great Uncle!"
      },
      {
        "id": "t2",
        "raw": "uncle",
        "fixed": "Uncle",
        "needsFix": true,
        "fixType": "Capital U (Title)",
        "explain": "Uncle is part of Great Uncle George's proper title!"
      },
      {
        "id": "t3",
        "raw": "george",
        "fixed": "George",
        "needsFix": true,
        "fixType": "Capital G (Proper Noun)",
        "explain": "George is a proper noun!"
      },
      {
        "id": "t4",
        "raw": "wrote",
        "fixed": "wrote,",
        "needsFix": true,
        "fixType": "Comma after reporting verb (,)",
        "explain": "Put a comma before opening speech marks!"
      },
      {
        "id": "t5",
        "raw": "madison",
        "fixed": "\"Madison",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital M",
        "explain": "Open speech marks (\") and capitalize \"Madison\"!"
      },
      {
        "id": "t6",
        "raw": "is",
        "fixed": "is",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "no",
        "fixed": "no",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "ordinary",
        "fixed": "ordinary",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "parrot",
        "fixed": "parrot.\"",
        "needsFix": true,
        "fixType": "Full Stop . + Close Speech \"",
        "explain": "Place the full stop (.) inside closing speech marks!"
      }
    ]
  },
  {
    "id": "apos-1",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Starter",
    "label": "Apostrophe Practice 1 • Contraction (could not)",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "harry couldnt believe his eyes when madison spoke",
    "correctSentence": "Harry couldn't believe his eyes when Madison spoke.",
    "clueList": [
      "1. Capital \"H\" for proper noun \"Harry\"",
      "2. Contraction apostrophe in \"couldn't\" (could not -> couldn't)",
      "3. Capital \"M\" for \"Madison\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "harry",
        "fixed": "Harry",
        "needsFix": true,
        "fixType": "Capital H (Proper Noun)",
        "explain": "Harry is a boy's name and starts the sentence!"
      },
      {
        "id": "t2",
        "raw": "couldnt",
        "fixed": "couldn't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (could not)",
        "explain": "\"couldn't\" is short for \"could not\" — the apostrophe replaces the missing \"o\"!"
      },
      {
        "id": "t3",
        "raw": "believe",
        "fixed": "believe",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "his",
        "fixed": "his",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "eyes",
        "fixed": "eyes",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "when",
        "fixed": "when",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "madison",
        "fixed": "Madison",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun)",
        "explain": "Madison is the parrot's proper name!"
      },
      {
        "id": "t8",
        "raw": "spoke",
        "fixed": "spoke.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-2",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Core",
    "label": "Apostrophe Practice 2 • Singular Possession",
    "marks": "1.5 marks",
    "targetCount": 3,
    "rawSentence": "harrys pet parrot loved playing monopoly on rainy saturdays",
    "correctSentence": "Harry's pet parrot loved playing Monopoly on rainy Saturdays.",
    "clueList": [
      "1. Possessive apostrophe in \"Harry's\" (the parrot belongs to Harry)",
      "2. Capital \"M\" for board game \"Monopoly\"",
      "3. Capital \"S\" for day of the week \"Saturdays\" + full stop"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "harrys",
        "fixed": "Harry's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The parrot belongs to Harry -> Harry's!"
      },
      {
        "id": "t2",
        "raw": "pet",
        "fixed": "pet",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "parrot",
        "fixed": "parrot",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "loved",
        "fixed": "loved",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "playing",
        "fixed": "playing",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "monopoly",
        "fixed": "Monopoly",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun)",
        "explain": "Monopoly is the official name of the board game!"
      },
      {
        "id": "t7",
        "raw": "on",
        "fixed": "on",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "rainy",
        "fixed": "rainy",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "saturdays",
        "fixed": "Saturdays.",
        "needsFix": true,
        "fixType": "Capital S (Day of Week) + Full Stop .",
        "explain": "Days of the week are proper nouns! End with a full stop."
      }
    ]
  },
  {
    "id": "apos-3",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Core",
    "label": "Apostrophe Practice 3 • It's (It is) vs. Doctor's",
    "marks": "1.5 marks",
    "targetCount": 3,
    "rawSentence": "its time to feed the doctors animals in the clinic",
    "correctSentence": "It's time to feed the doctor's animals in the clinic.",
    "clueList": [
      "1. Contraction apostrophe in \"It's\" (short for \"It is\")",
      "2. Possessive apostrophe in \"doctor's\" (animals belonging to the doctor)",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "its",
        "fixed": "It's",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (It is)",
        "explain": "\"It's\" is short for \"It is\" — capital I and an apostrophe!"
      },
      {
        "id": "t2",
        "raw": "time",
        "fixed": "time",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "feed",
        "fixed": "feed",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "doctors",
        "fixed": "doctor's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The animals belong to the doctor -> doctor's!"
      },
      {
        "id": "t7",
        "raw": "animals",
        "fixed": "animals",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "clinic",
        "fixed": "clinic.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-4",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Starter",
    "label": "Apostrophe Practice 4 • Animal Possession",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "the monkeys long tail wrapped around the branches",
    "correctSentence": "The monkey's long tail wrapped around the branches.",
    "clueList": [
      "1. Capital \"T\" for \"The\" at the start",
      "2. Possessive apostrophe in \"monkey's\" (tail belongs to the monkey)",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T",
        "explain": "Start the sentence with a capital T!"
      },
      {
        "id": "t2",
        "raw": "monkeys",
        "fixed": "monkey's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The tail belongs to the monkey -> monkey's!"
      },
      {
        "id": "t3",
        "raw": "long",
        "fixed": "long",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "tail",
        "fixed": "tail",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "wrapped",
        "fixed": "wrapped",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "around",
        "fixed": "around",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "branches",
        "fixed": "branches.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-5",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Core",
    "label": "Apostrophe Practice 5 • Plural vs. Singular Possession",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "the boys were searching for their fathers missing keys",
    "correctSentence": "The boys were searching for their father's missing keys.",
    "clueList": [
      "1. Capital \"T\" at the start",
      "2. Note: \"boys\" is just a plural (no apostrophe!)",
      "3. Possessive apostrophe in \"father's\" (keys belonging to their father)",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T",
        "explain": "Start with capital T!"
      },
      {
        "id": "t2",
        "raw": "boys",
        "fixed": "boys",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "were",
        "fixed": "were",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "searching",
        "fixed": "searching",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "for",
        "fixed": "for",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "their",
        "fixed": "their",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "fathers",
        "fixed": "father's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The keys belong to their father -> father's!"
      },
      {
        "id": "t8",
        "raw": "missing",
        "fixed": "missing",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "keys",
        "fixed": "keys.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-6",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Core",
    "label": "Apostrophe Practice 6 • Warning Contraction & Possession",
    "marks": "1.5 marks",
    "targetCount": 3,
    "rawSentence": "dont touch the sleeping cats whiskers or she will scratch",
    "correctSentence": "Don't touch the sleeping cat's whiskers or she will scratch!",
    "clueList": [
      "1. Contraction apostrophe in \"Don't\" (do not -> don't)",
      "2. Possessive apostrophe in \"cat's\" (whiskers belonging to the cat)",
      "3. Exclamation mark (!) at the end of the warning"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "dont",
        "fixed": "Don't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (do not)",
        "explain": "\"Don't\" is short for \"do not\" — capital D and an apostrophe!"
      },
      {
        "id": "t2",
        "raw": "touch",
        "fixed": "touch",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "sleeping",
        "fixed": "sleeping",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "cats",
        "fixed": "cat's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The whiskers belong to the cat -> cat's!"
      },
      {
        "id": "t6",
        "raw": "whiskers",
        "fixed": "whiskers",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "or",
        "fixed": "or",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "she",
        "fixed": "she",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "will",
        "fixed": "will",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "scratch",
        "fixed": "scratch!",
        "needsFix": true,
        "fixType": "Exclamation Mark !",
        "explain": "This urgent warning ends with an exclamation mark (!)."
      }
    ]
  },
  {
    "id": "apos-7",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Core",
    "label": "Apostrophe Practice 7 • Contraction (were not)",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "the holdsworths werent expecting an articulate african grey",
    "correctSentence": "The Holdsworths weren't expecting an articulate African Grey.",
    "clueList": [
      "1. Capital \"T\" at the start",
      "2. Capital \"H\" for proper family name \"Holdsworths\"",
      "3. Contraction apostrophe in \"weren't\" (were not)",
      "4. Capital \"A\" for \"African\" and full stop at end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T",
        "explain": "Start with capital T!"
      },
      {
        "id": "t2",
        "raw": "holdsworths",
        "fixed": "Holdsworths",
        "needsFix": true,
        "fixType": "Capital H (Proper Family Name)",
        "explain": "Holdsworths is the proper family surname!"
      },
      {
        "id": "t3",
        "raw": "werent",
        "fixed": "weren't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (were not)",
        "explain": "\"weren't\" is short for \"were not\"!"
      },
      {
        "id": "t4",
        "raw": "expecting",
        "fixed": "expecting",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "an",
        "fixed": "an",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "articulate",
        "fixed": "articulate",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "african",
        "fixed": "African",
        "needsFix": true,
        "fixType": "Capital A (Proper Adjective)",
        "explain": "African must be capitalized!"
      },
      {
        "id": "t8",
        "raw": "grey",
        "fixed": "Grey.",
        "needsFix": true,
        "fixType": "Capital G + Full Stop .",
        "explain": "African Grey is the official parrot breed. End with full stop!"
      }
    ]
  },
  {
    "id": "apos-8",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Starter",
    "label": "Apostrophe Practice 8 • Bird's Feathers",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "the children cheered when they saw the birds colourful feathers",
    "correctSentence": "The children cheered when they saw the bird's colourful feathers.",
    "clueList": [
      "1. Capital \"T\" at the start",
      "2. Possessive apostrophe in \"bird's\" (feathers belonging to the bird)",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T",
        "explain": "Capital T at the start!"
      },
      {
        "id": "t2",
        "raw": "children",
        "fixed": "children",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "cheered",
        "fixed": "cheered",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "when",
        "fixed": "when",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "they",
        "fixed": "they",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "saw",
        "fixed": "saw",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "birds",
        "fixed": "bird's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The feathers belong to the bird -> bird's!"
      },
      {
        "id": "t9",
        "raw": "colourful",
        "fixed": "colourful",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "feathers",
        "fixed": "feathers.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-9",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Challenger",
    "label": "Apostrophe Practice 9 • Contraction + Plural Possession (s')",
    "marks": "1.5 marks",
    "targetCount": 3,
    "rawSentence": "theyve hidden the stolen cage in the thieves secret den",
    "correctSentence": "They've hidden the stolen cage in the thieves' secret den.",
    "clueList": [
      "1. Contraction apostrophe in \"They've\" (they have -> they've)",
      "2. Plural possessive apostrophe after the s in \"thieves'\"",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "theyve",
        "fixed": "They've",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (they have)",
        "explain": "\"They've\" is short for \"they have\" — capital T and an apostrophe!"
      },
      {
        "id": "t2",
        "raw": "hidden",
        "fixed": "hidden",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "stolen",
        "fixed": "stolen",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "cage",
        "fixed": "cage",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "thieves",
        "fixed": "thieves'",
        "needsFix": true,
        "fixType": "Plural Possessive Apostrophe (s')",
        "explain": "For plural nouns ending in s (thieves), place the apostrophe AFTER the s (thieves')!"
      },
      {
        "id": "t9",
        "raw": "secret",
        "fixed": "secret",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "den",
        "fixed": "den.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "apos-10",
    "category": "Apostrophes Lab",
    "paper": "🪄 Apostrophes Lab",
    "level": "Challenger",
    "label": "Apostrophe Practice 10 • Contraction Inside Spoken Dialogue",
    "marks": "2 marks",
    "targetCount": 4,
    "rawSentence": "we cant leave the injured puppy without water said menna",
    "correctSentence": "\"We can't leave the injured puppy without water,\" said Menna.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"W\" for \"We\"",
      "2. Contraction apostrophe in \"can't\" (cannot -> can't)",
      "3. Comma (,) inside closing speech marks after \"water,\"",
      "4. Capital \"M\" for proper name \"Menna\" + full stop"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "we",
        "fixed": "\"We",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital W",
        "explain": "Open speech marks (\") and capitalize \"We\"!"
      },
      {
        "id": "t2",
        "raw": "cant",
        "fixed": "can't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (cannot)",
        "explain": "\"can't\" is short for \"cannot\" — apostrophe replaces \"no\"!"
      },
      {
        "id": "t3",
        "raw": "leave",
        "fixed": "leave",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "injured",
        "fixed": "injured",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "puppy",
        "fixed": "puppy",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "without",
        "fixed": "without",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "water",
        "fixed": "water,\"",
        "needsFix": true,
        "fixType": "Comma , + Close Speech \"",
        "explain": "Place a comma inside closing speech marks before the reporting verb!"
      },
      {
        "id": "t9",
        "raw": "said",
        "fixed": "said",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "menna",
        "fixed": "Menna.",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun) + Full Stop .",
        "explain": "Menna is a proper noun (name). End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-1",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Starter",
    "label": "Comma Practice 1 • List of Nouns",
    "marks": "1.5 marks",
    "targetCount": 5,
    "rawSentence": "madison enjoyed eating apples sunflower seeds walnuts and crackers",
    "correctSentence": "Madison enjoyed eating apples, sunflower seeds, walnuts, and crackers.",
    "clueList": [
      "1. Capital \"M\" for \"Madison\"",
      "2. Comma after \"apples,\"",
      "3. Comma after \"sunflower seeds,\"",
      "4. Comma after \"walnuts,\" in the list",
      "5. Full stop (.) after \"crackers.\""
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "madison",
        "fixed": "Madison",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun)",
        "explain": "Madison starts the sentence and is a proper noun!"
      },
      {
        "id": "t2",
        "raw": "enjoyed",
        "fixed": "enjoyed",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "eating",
        "fixed": "eating",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "apples",
        "fixed": "apples,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Separate the items in a list with commas!"
      },
      {
        "id": "t5",
        "raw": "sunflower",
        "fixed": "sunflower",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "seeds",
        "fixed": "seeds,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Comma after sunflower seeds in the food list!"
      },
      {
        "id": "t7",
        "raw": "walnuts",
        "fixed": "walnuts,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Comma after walnuts before \"and crackers\"!"
      },
      {
        "id": "t8",
        "raw": "and",
        "fixed": "and",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "crackers",
        "fixed": "crackers.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End the list statement with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-2",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Core",
    "label": "Comma Practice 2 • Fronted Adverbial of Time",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "early the next morning harry tiptoed downstairs into the kitchen",
    "correctSentence": "Early the next morning, Harry tiptoed downstairs into the kitchen.",
    "clueList": [
      "1. Capital \"E\" for \"Early\"",
      "2. Comma (,) after fronted time phrase \"Early the next morning,\"",
      "3. Capital \"H\" for proper noun \"Harry\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "early",
        "fixed": "Early",
        "needsFix": true,
        "fixType": "Capital E",
        "explain": "Start with capital E!"
      },
      {
        "id": "t2",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "next",
        "fixed": "next",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "morning",
        "fixed": "morning,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "\"Early the next morning\" tells us WHEN — put a comma after fronted time adverbials!"
      },
      {
        "id": "t5",
        "raw": "harry",
        "fixed": "Harry",
        "needsFix": true,
        "fixType": "Capital H (Proper Noun)",
        "explain": "Harry is a proper noun (name)!"
      },
      {
        "id": "t6",
        "raw": "tiptoed",
        "fixed": "tiptoed",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "downstairs",
        "fixed": "downstairs",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "into",
        "fixed": "into",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "kitchen",
        "fixed": "kitchen.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-3",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Core",
    "label": "Comma Practice 3 • Place Adverbial & Adjective Pair",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "deep inside the african jungle monkeys leaped through the tall green trees",
    "correctSentence": "Deep inside the African jungle, monkeys leaped through the tall, green trees.",
    "clueList": [
      "1. Capital \"D\" at the start",
      "2. Capital \"A\" for proper adjective \"African\"",
      "3. Comma (,) after fronted place phrase \"...jungle,\"",
      "4. Comma between adjectives \"tall, green\"",
      "5. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "deep",
        "fixed": "Deep",
        "needsFix": true,
        "fixType": "Capital D",
        "explain": "Start with capital D!"
      },
      {
        "id": "t2",
        "raw": "inside",
        "fixed": "inside",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "african",
        "fixed": "African",
        "needsFix": true,
        "fixType": "Capital A (Proper Adjective)",
        "explain": "African comes from Africa and must be capitalized!"
      },
      {
        "id": "t5",
        "raw": "jungle",
        "fixed": "jungle,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "\"Deep inside the African jungle\" tells us WHERE — follow with a comma!"
      },
      {
        "id": "t6",
        "raw": "monkeys",
        "fixed": "monkeys",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "leaped",
        "fixed": "leaped",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "through",
        "fixed": "through",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "tall",
        "fixed": "tall,",
        "needsFix": true,
        "fixType": "Comma between adjectives ,",
        "explain": "Separate the two descriptive adjectives \"tall, green\" with a comma!"
      },
      {
        "id": "t11",
        "raw": "green",
        "fixed": "green",
        "needsFix": false
      },
      {
        "id": "t12",
        "raw": "trees",
        "fixed": "trees.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-4",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Core",
    "label": "Comma Practice 4 • Fronted Adverbial of Manner",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "without making a sound the cunning bird unlocked the latch",
    "correctSentence": "Without making a sound, the cunning bird unlocked the latch.",
    "clueList": [
      "1. Capital \"W\" at the start",
      "2. Comma (,) after fronted manner phrase \"Without making a sound,\"",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "without",
        "fixed": "Without",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start the sentence with capital W!"
      },
      {
        "id": "t2",
        "raw": "making",
        "fixed": "making",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "a",
        "fixed": "a",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "sound",
        "fixed": "sound,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "\"Without making a sound\" tells us HOW — place a comma after this fronted adverbial!"
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "cunning",
        "fixed": "cunning",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "bird",
        "fixed": "bird",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "unlocked",
        "fixed": "unlocked",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "latch",
        "fixed": "latch.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-5",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Core",
    "label": "Comma Practice 5 • Place Adverbial + List of Classroom Items",
    "marks": "2 marks",
    "targetCount": 5,
    "rawSentence": "on his desk the teacher kept pens rulers pencils and paperclips",
    "correctSentence": "On his desk, the teacher kept pens, rulers, pencils, and paperclips.",
    "clueList": [
      "1. Capital \"O\" at the start",
      "2. Comma after fronted phrase \"On his desk,\"",
      "3. Commas after \"pens,\" and \"rulers,\" and \"pencils,\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "on",
        "fixed": "On",
        "needsFix": true,
        "fixType": "Capital O",
        "explain": "Start with capital O!"
      },
      {
        "id": "t2",
        "raw": "his",
        "fixed": "his",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "desk",
        "fixed": "desk,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "Comma after the fronted place phrase \"On his desk,\"!"
      },
      {
        "id": "t4",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "teacher",
        "fixed": "teacher",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "kept",
        "fixed": "kept",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "pens",
        "fixed": "pens,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Comma after pens in list!"
      },
      {
        "id": "t8",
        "raw": "rulers",
        "fixed": "rulers,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Comma after rulers in list!"
      },
      {
        "id": "t9",
        "raw": "pencils",
        "fixed": "pencils,",
        "needsFix": true,
        "fixType": "List Comma ,",
        "explain": "Comma after pencils before \"and paperclips\"!"
      },
      {
        "id": "t10",
        "raw": "and",
        "fixed": "and",
        "needsFix": false
      },
      {
        "id": "t11",
        "raw": "paperclips",
        "fixed": "paperclips.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-6",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Core",
    "label": "Comma Practice 6 • Fronted Participle Phrase",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "smiling warmly the kind doctor greeted the worried villagers",
    "correctSentence": "Smiling warmly, the kind doctor greeted the worried villagers.",
    "clueList": [
      "1. Capital \"S\" at the start",
      "2. Comma (,) after participle phrase \"Smiling warmly,\"",
      "3. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "smiling",
        "fixed": "Smiling",
        "needsFix": true,
        "fixType": "Capital S",
        "explain": "Start the sentence with capital S!"
      },
      {
        "id": "t2",
        "raw": "warmly",
        "fixed": "warmly,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "Comma after the fronted manner phrase \"Smiling warmly,\"!"
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "kind",
        "fixed": "kind",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "doctor",
        "fixed": "doctor",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "greeted",
        "fixed": "greeted",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "worried",
        "fixed": "worried",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "villagers",
        "fixed": "villagers.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-7",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Challenger",
    "label": "Comma Practice 7 • Complex Sentence Subordinate Clause",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "although madison was a small bird he possessed remarkable intelligence",
    "correctSentence": "Although Madison was a small bird, he possessed remarkable intelligence.",
    "clueList": [
      "1. Capital \"A\" for conjunction \"Although\"",
      "2. Capital \"M\" for proper noun \"Madison\"",
      "3. Comma (,) after the subordinate clause \"...small bird,\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "although",
        "fixed": "Although",
        "needsFix": true,
        "fixType": "Capital A",
        "explain": "Start the subordinate clause with capital A!"
      },
      {
        "id": "t2",
        "raw": "madison",
        "fixed": "Madison",
        "needsFix": true,
        "fixType": "Capital M (Proper Noun)",
        "explain": "Madison is a proper noun!"
      },
      {
        "id": "t3",
        "raw": "was",
        "fixed": "was",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "a",
        "fixed": "a",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "small",
        "fixed": "small",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "bird",
        "fixed": "bird,",
        "needsFix": true,
        "fixType": "Clause Boundary Comma ,",
        "explain": "When a subordinate clause comes first (\"Although Madison was a small bird,\"), separate it with a comma!"
      },
      {
        "id": "t7",
        "raw": "he",
        "fixed": "he",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "possessed",
        "fixed": "possessed",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "remarkable",
        "fixed": "remarkable",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "intelligence",
        "fixed": "intelligence.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "comma-8",
    "category": "Commas & Adverbials",
    "paper": "🌿 Commas & Adverbials",
    "level": "Challenger",
    "label": "Comma Practice 8 • Double Adverbial & Adjective Pair",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "nervously and quietly the little mouse scampered across the cold stone floor",
    "correctSentence": "Nervously and quietly, the little mouse scampered across the cold, stone floor.",
    "clueList": [
      "1. Capital \"N\" at the start",
      "2. Comma after fronted adverbials \"Nervously and quietly,\"",
      "3. Comma between adjectives \"cold, stone\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "nervously",
        "fixed": "Nervously",
        "needsFix": true,
        "fixType": "Capital N",
        "explain": "Start with capital N!"
      },
      {
        "id": "t2",
        "raw": "and",
        "fixed": "and",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "quietly",
        "fixed": "quietly,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma ,",
        "explain": "Comma after fronted adverbial pair \"Nervously and quietly,\"!"
      },
      {
        "id": "t4",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "little",
        "fixed": "little",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "mouse",
        "fixed": "mouse",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "scampered",
        "fixed": "scampered",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "across",
        "fixed": "across",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "cold",
        "fixed": "cold,",
        "needsFix": true,
        "fixType": "Comma between adjectives ,",
        "explain": "Separate descriptive adjectives \"cold, stone\" with a comma!"
      },
      {
        "id": "t11",
        "raw": "stone",
        "fixed": "stone",
        "needsFix": false
      },
      {
        "id": "t12",
        "raw": "floor",
        "fixed": "floor.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "End with a full stop (.)!"
      }
    ]
  },
  {
    "id": "bound-1",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 1 • Days, Cities & Countries",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "every monday in cairo students learn about ancient egypt",
    "correctSentence": "Every Monday in Cairo, students learn about ancient Egypt.",
    "clueList": [
      "1. Capital \"E\" at the start",
      "2. Capital \"M\" for day of week \"Monday\"",
      "3. Capital \"C\" for city \"Cairo\" + comma after fronted time/place",
      "4. Capital \"E\" for country \"Egypt\" + full stop"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "every",
        "fixed": "Every",
        "needsFix": true,
        "fixType": "Capital E",
        "explain": "Start with capital E!"
      },
      {
        "id": "t2",
        "raw": "monday",
        "fixed": "Monday",
        "needsFix": true,
        "fixType": "Capital M (Day of Week)",
        "explain": "Days of the week are proper nouns!"
      },
      {
        "id": "t3",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "cairo",
        "fixed": "Cairo,",
        "needsFix": true,
        "fixType": "Capital C (Proper Noun) + Comma ,",
        "explain": "Cairo is a city (Capital C), followed by a comma after the fronted phrase!"
      },
      {
        "id": "t5",
        "raw": "students",
        "fixed": "students",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "learn",
        "fixed": "learn",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "about",
        "fixed": "about",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "ancient",
        "fixed": "ancient",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "egypt",
        "fixed": "Egypt.",
        "needsFix": true,
        "fixType": "Capital E (Country Name) + Full Stop .",
        "explain": "Egypt is a country (Capital E). End with a full stop!"
      }
    ]
  },
  {
    "id": "bound-2",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Starter",
    "label": "Boundary Practice 2 • Exclamation Sentence (\"What an...\")",
    "marks": "1 mark",
    "targetCount": 2,
    "rawSentence": "what an astonishing discovery the professor made in the pyramid",
    "correctSentence": "What an astonishing discovery the professor made in the pyramid!",
    "clueList": [
      "1. Capital \"W\" at the start",
      "2. Exclamation mark (!) at the end (Sentences starting with \"What a/an...\" that express awe are exclamations, not questions!)"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "what",
        "fixed": "What",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start the sentence with capital W!"
      },
      {
        "id": "t2",
        "raw": "an",
        "fixed": "an",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "astonishing",
        "fixed": "astonishing",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "discovery",
        "fixed": "discovery",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "professor",
        "fixed": "professor",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "made",
        "fixed": "made",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "pyramid",
        "fixed": "pyramid!",
        "needsFix": true,
        "fixType": "Exclamation Mark !",
        "explain": "\"What an astonishing discovery...\" expresses wonder — end with an exclamation mark (!), not a question mark!"
      }
    ]
  },
  {
    "id": "bound-3",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 3 • Question Tag & Contraction",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "african grey parrots can imitate human speech accurately cant they",
    "correctSentence": "African Grey parrots can imitate human speech accurately, can't they?",
    "clueList": [
      "1. Capital \"A\" for proper adjective \"African\"",
      "2. Capital \"G\" for breed name \"Grey\"",
      "3. Comma before the question tag \"..., can't they?\"",
      "4. Contraction apostrophe in \"can't\" + Question mark (?)"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "african",
        "fixed": "African",
        "needsFix": true,
        "fixType": "Capital A (Proper Adjective)",
        "explain": "African must be capitalized!"
      },
      {
        "id": "t2",
        "raw": "grey",
        "fixed": "Grey",
        "needsFix": true,
        "fixType": "Capital G (Breed Name)",
        "explain": "Grey is part of the proper breed name African Grey!"
      },
      {
        "id": "t3",
        "raw": "parrots",
        "fixed": "parrots",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "can",
        "fixed": "can",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "imitate",
        "fixed": "imitate",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "human",
        "fixed": "human",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "speech",
        "fixed": "speech",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "accurately",
        "fixed": "accurately,",
        "needsFix": true,
        "fixType": "Comma before Question Tag ,",
        "explain": "Separate the statement from the question tag with a comma!"
      },
      {
        "id": "t9",
        "raw": "cant",
        "fixed": "can't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (cannot)",
        "explain": "\"can't\" is short for \"cannot\"!"
      },
      {
        "id": "t10",
        "raw": "they",
        "fixed": "they?",
        "needsFix": true,
        "fixType": "Question Mark ?",
        "explain": "The question tag turns the whole ending into a question (?)!"
      }
    ]
  },
  {
    "id": "bound-4",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 4 • Interjection & Possession",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "ouch the prickly cactus needle poked baders thumb",
    "correctSentence": "Ouch! The prickly cactus needle poked Bader's thumb.",
    "clueList": [
      "1. Capital \"O\" and exclamation mark (!) for interjection \"Ouch!\"",
      "2. Capital \"T\" for \"The\" starting the next sentence",
      "3. Capital \"B\" and possessive apostrophe in \"Bader's\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "ouch",
        "fixed": "Ouch!",
        "needsFix": true,
        "fixType": "Capital O + Exclamation !",
        "explain": "\"Ouch!\" is a sharp interjection expressing pain!"
      },
      {
        "id": "t2",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T",
        "explain": "Start the new sentence after \"Ouch!\" with a capital T!"
      },
      {
        "id": "t3",
        "raw": "prickly",
        "fixed": "prickly",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "cactus",
        "fixed": "cactus",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "needle",
        "fixed": "needle",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "poked",
        "fixed": "poked",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "baders",
        "fixed": "Bader's",
        "needsFix": true,
        "fixType": "Capital B (Proper Noun) + Possessive Apostrophe 's",
        "explain": "Bader is a person's name (Capital B), and the thumb belongs to him (Bader's)!"
      },
      {
        "id": "t8",
        "raw": "thumb",
        "fixed": "thumb.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "bound-5",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Starter",
    "label": "Boundary Practice 5 • Polite Modal Question",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "could you please pass the grammar workbook to dania",
    "correctSentence": "Could you please pass the grammar workbook to Dania?",
    "clueList": [
      "1. Capital \"C\" for modal verb \"Could\"",
      "2. Capital \"D\" for proper noun \"Dania\"",
      "3. Question mark (?) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "could",
        "fixed": "Could",
        "needsFix": true,
        "fixType": "Capital C",
        "explain": "Start the question with a capital C!"
      },
      {
        "id": "t2",
        "raw": "you",
        "fixed": "you",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "please",
        "fixed": "please",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "pass",
        "fixed": "pass",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "grammar",
        "fixed": "grammar",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "workbook",
        "fixed": "workbook",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "dania",
        "fixed": "Dania?",
        "needsFix": true,
        "fixType": "Capital D (Proper Noun) + Question Mark ?",
        "explain": "Dania is a student's name (Capital D). End the question with a question mark (?)!"
      }
    ]
  },
  {
    "id": "bound-6",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 6 • Months, Formal Grade & Comma",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "in february grade 4 will celebrate the annual language festival",
    "correctSentence": "In February, Grade 4 will celebrate the annual language festival.",
    "clueList": [
      "1. Capital \"I\" for \"In\"",
      "2. Capital \"F\" for month \"February\" + comma after fronted time",
      "3. Capital \"G\" for formal title \"Grade 4\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "in",
        "fixed": "In",
        "needsFix": true,
        "fixType": "Capital I",
        "explain": "Start with capital I!"
      },
      {
        "id": "t2",
        "raw": "february",
        "fixed": "February,",
        "needsFix": true,
        "fixType": "Capital F (Month) + Comma ,",
        "explain": "Months are proper nouns (Capital F). Put a comma after the fronted time adverbial!"
      },
      {
        "id": "t3",
        "raw": "grade",
        "fixed": "Grade",
        "needsFix": true,
        "fixType": "Capital G (Title)",
        "explain": "Grade 4 is an official title (Capital G)!"
      },
      {
        "id": "t4",
        "raw": "4",
        "fixed": "4",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "will",
        "fixed": "will",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "celebrate",
        "fixed": "celebrate",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "annual",
        "fixed": "annual",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "language",
        "fixed": "language",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "festival",
        "fixed": "festival.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "bound-7",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 7 • Command Shouted in Hallway",
    "marks": "1.5 marks",
    "targetCount": 3,
    "rawSentence": "stop running in the hallway shouted the headteacher sternly",
    "correctSentence": "\"Stop running in the hallway!\" shouted the headteacher sternly.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"S\" for command \"Stop\"",
      "2. Exclamation mark (!) inside closing speech marks",
      "3. Full stop (.) after \"sternly.\""
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "stop",
        "fixed": "\"Stop",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital S",
        "explain": "Open speech marks (\") and capitalize \"Stop\"!"
      },
      {
        "id": "t2",
        "raw": "running",
        "fixed": "running",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "hallway",
        "fixed": "hallway!\"",
        "needsFix": true,
        "fixType": "Exclamation ! + Close Speech \"",
        "explain": "The headteacher shouted a strict command — put (!) inside quotes!"
      },
      {
        "id": "t6",
        "raw": "shouted",
        "fixed": "shouted",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "headteacher",
        "fixed": "headteacher",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "sternly",
        "fixed": "sternly.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "bound-8",
    "category": "Capitals & End Marks",
    "paper": "🛑 Capitals & End Marks",
    "level": "Core",
    "label": "Boundary Practice 8 • Subordinate Clause & Proper Name",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "while the storm raged outside yousif read an exciting adventure novel",
    "correctSentence": "While the storm raged outside, Yousif read an exciting adventure novel.",
    "clueList": [
      "1. Capital \"W\" at the start",
      "2. Comma (,) after subordinate clause \"While the storm raged outside,\"",
      "3. Capital \"Y\" for proper noun \"Yousif\"",
      "4. Full stop (.) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "while",
        "fixed": "While",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start with capital W!"
      },
      {
        "id": "t2",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "storm",
        "fixed": "storm",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "raged",
        "fixed": "raged",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "outside",
        "fixed": "outside,",
        "needsFix": true,
        "fixType": "Clause Boundary Comma ,",
        "explain": "Put a comma after the subordinate clause \"While the storm raged outside,\"!"
      },
      {
        "id": "t6",
        "raw": "yousif",
        "fixed": "Yousif",
        "needsFix": true,
        "fixType": "Capital Y (Proper Noun)",
        "explain": "Yousif is a student's name!"
      },
      {
        "id": "t7",
        "raw": "read",
        "fixed": "read",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "an",
        "fixed": "an",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "exciting",
        "fixed": "exciting",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "adventure",
        "fixed": "adventure",
        "needsFix": false
      },
      {
        "id": "t11",
        "raw": "novel",
        "fixed": "novel.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish with a full stop (.)!"
      }
    ]
  },
  {
    "id": "p1-a",
    "category": "Exam Papers",
    "paper": "Paper 1 (Non-Fiction)",
    "level": "Starter",
    "label": "Paper 1 • Question a)",
    "marks": "0.5 marks",
    "targetCount": 2,
    "rawSentence": "how do camels survive in the hot dry desert",
    "correctSentence": "How do camels survive in the hot, dry desert?",
    "clueList": [
      "1. Capital letter \"H\" at the start of the sentence (\"How\")",
      "2. Question mark \"?\" at the end (because it asks \"How do...\")",
      "(Bonus star if you also spotted the comma between adjectives \"hot, dry\"!)"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "how",
        "fixed": "How",
        "needsFix": true,
        "fixType": "Capital H",
        "explain": "Every sentence must start with a capital letter!"
      },
      {
        "id": "t2",
        "raw": "do",
        "fixed": "do",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "camels",
        "fixed": "camels",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "survive",
        "fixed": "survive",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "hot",
        "fixed": "hot",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "dry",
        "fixed": "dry",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "desert",
        "fixed": "desert?",
        "needsFix": true,
        "fixType": "Question Mark ?",
        "explain": "\"How do camels...\" is a question, so it ends with a (?)!"
      }
    ]
  },
  {
    "id": "p1-b",
    "category": "Exam Papers",
    "paper": "Paper 1 (Non-Fiction)",
    "level": "Core",
    "label": "Paper 1 • Question b)",
    "marks": "1.5 marks",
    "targetCount": 5,
    "rawSentence": "alawia said the picnic basket is on the bench",
    "correctSentence": "Alawia said, \"The picnic basket is on the bench.\"",
    "clueList": [
      "1. Capital \"A\" for the proper noun / start \"Alawia\"",
      "2. Comma (,) after the reporting verb \"said,\"",
      "3. Opening speech marks (\") before the spoken words",
      "4. Capital \"T\" at the start of the speech (\"The)",
      "5. Full stop (.) at the end inside the closing speech marks"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "alawia",
        "fixed": "Alawia",
        "needsFix": true,
        "fixType": "Capital A (Proper Noun)",
        "explain": "Alawia is a person’s name and starts the sentence!"
      },
      {
        "id": "t2",
        "raw": "said",
        "fixed": "said,",
        "needsFix": true,
        "fixType": "Comma after reporting verb (,)",
        "explain": "Always put a comma after \"said\" before opening speech marks!"
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "\"The",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital T",
        "explain": "Open speech marks (\") and start the spoken sentence with a capital \"T\"!"
      },
      {
        "id": "t4",
        "raw": "picnic",
        "fixed": "picnic",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "basket",
        "fixed": "basket",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "is",
        "fixed": "is",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "on",
        "fixed": "on",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "bench",
        "fixed": "bench.\"",
        "needsFix": true,
        "fixType": "Full Stop . + Close Speech Marks \"",
        "explain": "Put a full stop (.) inside the closing speech marks (\")!"
      }
    ]
  },
  {
    "id": "p1-c",
    "category": "Exam Papers",
    "paper": "Paper 1 (Non-Fiction)",
    "level": "Core",
    "label": "Paper 1 • Question c)",
    "marks": "1 mark",
    "targetCount": 4,
    "rawSentence": "where did hamid leave his sisters blue umbrella",
    "correctSentence": "Where did Hamid leave his sister's blue umbrella?",
    "clueList": [
      "1. Capital \"W\" at the start (\"Where\")",
      "2. Capital \"H\" for the person’s name (\"Hamid\")",
      "3. Apostrophe for possession in \"sister's\" (the umbrella belongs to his sister)",
      "4. Question mark (?) at the end of the question"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "where",
        "fixed": "Where",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start of the question needs a capital W!"
      },
      {
        "id": "t2",
        "raw": "did",
        "fixed": "did",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "hamid",
        "fixed": "Hamid",
        "needsFix": true,
        "fixType": "Capital H (Proper Noun)",
        "explain": "Hamid is a proper noun (a boy’s name)!"
      },
      {
        "id": "t4",
        "raw": "leave",
        "fixed": "leave",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "his",
        "fixed": "his",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "sisters",
        "fixed": "sister's",
        "needsFix": true,
        "fixType": "Possessive Apostrophe ('s)",
        "explain": "The blue umbrella belongs to his sister -> sister's!"
      },
      {
        "id": "t7",
        "raw": "blue",
        "fixed": "blue",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "umbrella",
        "fixed": "umbrella?",
        "needsFix": true,
        "fixType": "Question Mark ?",
        "explain": "\"Where did...\" asks a question, so end with (?)!"
      }
    ]
  },
  {
    "id": "p1-d",
    "category": "Exam Papers",
    "paper": "Paper 1 (Non-Fiction)",
    "level": "Core",
    "label": "Paper 1 • Question d)",
    "marks": "1 mark",
    "targetCount": 4,
    "rawSentence": "in the morning dan ate pancakes and strawberries",
    "correctSentence": "In the morning, Dan ate pancakes and strawberries.",
    "clueList": [
      "1. Capital \"I\" at the start (\"In\")",
      "2. Comma (,) after the fronted time adverbial (\"In the morning,\")",
      "3. Capital \"D\" for the proper noun (\"Dan\")",
      "4. Full stop (.) at the end of the statement"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "in",
        "fixed": "In",
        "needsFix": true,
        "fixType": "Capital I",
        "explain": "Start the sentence with a capital I!"
      },
      {
        "id": "t2",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "morning",
        "fixed": "morning,",
        "needsFix": true,
        "fixType": "Fronted Adverbial Comma (,)",
        "explain": "\"In the morning,\" tells us WHEN at the start of the sentence, so put a comma after it!"
      },
      {
        "id": "t4",
        "raw": "dan",
        "fixed": "Dan",
        "needsFix": true,
        "fixType": "Capital D (Proper Noun)",
        "explain": "Dan is a person’s name!"
      },
      {
        "id": "t5",
        "raw": "ate",
        "fixed": "ate",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "pancakes",
        "fixed": "pancakes",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "and",
        "fixed": "and",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "strawberries",
        "fixed": "strawberries.",
        "needsFix": true,
        "fixType": "Full Stop (.)",
        "explain": "End this statement with a full stop (.)!"
      }
    ]
  },
  {
    "id": "p1-e",
    "category": "Exam Papers",
    "paper": "Paper 1 (Non-Fiction)",
    "level": "Challenger",
    "label": "Paper 1 • Question e)",
    "marks": "1 mark",
    "targetCount": 4,
    "rawSentence": "facts are statements that everyone believes to be true arent they",
    "correctSentence": "Facts are statements that everyone believes to be true, aren't they?",
    "clueList": [
      "1. Capital \"F\" at the start (\"Facts\")",
      "2. Comma (,) before the question tag (\", aren't they?\")",
      "3. Contraction apostrophe in \"aren't\" (are not -> aren't)",
      "4. Question mark (?) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "facts",
        "fixed": "Facts",
        "needsFix": true,
        "fixType": "Capital F",
        "explain": "Start the sentence with a capital F!"
      },
      {
        "id": "t2",
        "raw": "are",
        "fixed": "are",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "statements",
        "fixed": "statements",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "that",
        "fixed": "that",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "everyone",
        "fixed": "everyone",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "believes",
        "fixed": "believes",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "be",
        "fixed": "be",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "true",
        "fixed": "true,",
        "needsFix": true,
        "fixType": "Comma before Question Tag (,)",
        "explain": "Separate the main statement from \"aren't they?\" with a comma!"
      },
      {
        "id": "t10",
        "raw": "arent",
        "fixed": "aren't",
        "needsFix": true,
        "fixType": "Apostrophe for Contraction (n't)",
        "explain": "\"aren't\" is short for \"are not\" — the apostrophe replaces the missing \"o\"!"
      },
      {
        "id": "t11",
        "raw": "they",
        "fixed": "they?",
        "needsFix": true,
        "fixType": "Question Mark (?)",
        "explain": "\"...aren't they?\" turns the end into a question!"
      }
    ]
  },
  {
    "id": "p2-a",
    "category": "Exam Papers",
    "paper": "Paper 2 (Fiction)",
    "level": "Core",
    "label": "Paper 2 • Question 16a)",
    "marks": "1 mark",
    "targetCount": 3,
    "rawSentence": "wow the trip to the park was exceptional",
    "correctSentence": "Wow! The trip to the park was exceptional.",
    "clueList": [
      "1. Capital \"W\" for \"Wow\"",
      "2. Exclamation mark (!) after the interjection \"Wow!\"",
      "3. Capital \"T\" for \"The\" starting the sentence",
      "4. Full stop (.) or exclamation at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "wow",
        "fixed": "Wow!",
        "needsFix": true,
        "fixType": "Capital W + Exclamation/Comma (!)",
        "explain": "\"Wow!\" is a strong interjection at the start!"
      },
      {
        "id": "t2",
        "raw": "the",
        "fixed": "The",
        "needsFix": true,
        "fixType": "Capital T after !",
        "explain": "Start the new sentence after \"Wow!\" with a capital T!"
      },
      {
        "id": "t3",
        "raw": "trip",
        "fixed": "trip",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "park",
        "fixed": "park",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "was",
        "fixed": "was",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "exceptional",
        "fixed": "exceptional.",
        "needsFix": true,
        "fixType": "Full Stop .",
        "explain": "Finish the sentence with a full stop or exclamation mark!"
      }
    ]
  },
  {
    "id": "p2-b",
    "category": "Exam Papers",
    "paper": "Paper 2 (Fiction)",
    "level": "Starter",
    "label": "Paper 2 • Question 16b)",
    "marks": "0.5 marks",
    "targetCount": 2,
    "rawSentence": "what an enormous animal the elephant is",
    "correctSentence": "What an enormous animal the elephant is!",
    "clueList": [
      "1. Capital \"W\" at the start (\"What\")",
      "2. Exclamation mark (!) at the end (Sentences starting with \"What a/an...\" that don't ask a question are Exclamations!)"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "what",
        "fixed": "What",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start the sentence with a capital W!"
      },
      {
        "id": "t2",
        "raw": "an",
        "fixed": "an",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "enormous",
        "fixed": "enormous",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "animal",
        "fixed": "animal",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "elephant",
        "fixed": "elephant",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "is",
        "fixed": "is!",
        "needsFix": true,
        "fixType": "Exclamation Mark (!)",
        "explain": "Careful! \"What an enormous animal the elephant is!\" is an EXCLAMATION, not a question!"
      }
    ]
  },
  {
    "id": "p2-c",
    "category": "Exam Papers",
    "paper": "Paper 2 (Fiction)",
    "level": "Core",
    "label": "Paper 2 • Question 16c)",
    "marks": "1.5 marks",
    "targetCount": 4,
    "rawSentence": "will you be brave on the icy mountain asked the grandmother",
    "correctSentence": "\"Will you be brave on the icy mountain?\" asked the grandmother.",
    "clueList": [
      "1. Opening speech marks (\") and Capital \"W\" for \"Will\"",
      "2. Question mark (?) inside closing speech marks (\"mountain?\")",
      "3. Lowercase \"asked\" after quotes",
      "4. Full stop (.) after \"grandmother.\""
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "will",
        "fixed": "\"Will",
        "needsFix": true,
        "fixType": "Speech Marks \" + Capital W",
        "explain": "Grandmother’s spoken words start right away: open speech marks (\") + capital W!"
      },
      {
        "id": "t2",
        "raw": "you",
        "fixed": "you",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "be",
        "fixed": "be",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "brave",
        "fixed": "brave",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "on",
        "fixed": "on",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "icy",
        "fixed": "icy",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "mountain",
        "fixed": "mountain?\"",
        "needsFix": true,
        "fixType": "Question Mark ? + Close Speech \"",
        "explain": "She is asking a question, so put (?) INSIDE the closing speech marks (\")!"
      },
      {
        "id": "t9",
        "raw": "asked",
        "fixed": "asked",
        "needsFix": false
      },
      {
        "id": "t10",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t11",
        "raw": "grandmother",
        "fixed": "grandmother.",
        "needsFix": true,
        "fixType": "Full Stop (.) at end",
        "explain": "Finish the whole sentence with a full stop after \"grandmother.\""
      }
    ]
  },
  {
    "id": "p2-d",
    "category": "Exam Papers",
    "paper": "Paper 2 (Fiction)",
    "level": "Core",
    "label": "Paper 2 • Question 16d)",
    "marks": "1 mark",
    "targetCount": 4,
    "rawSentence": "why did the emperor trap the dragon in silver peak",
    "correctSentence": "Why did the Emperor trap the dragon in Silver Peak?",
    "clueList": [
      "1. Capital \"W\" at the start (\"Why\")",
      "2. Capital \"S\" for place name \"Silver\"",
      "3. Capital \"P\" for place name \"Peak\"",
      "4. Question mark (?) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "why",
        "fixed": "Why",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start the question with a capital W!"
      },
      {
        "id": "t2",
        "raw": "did",
        "fixed": "did",
        "needsFix": false
      },
      {
        "id": "t3",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t4",
        "raw": "emperor",
        "fixed": "Emperor",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "trap",
        "fixed": "trap",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "the",
        "fixed": "the",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "dragon",
        "fixed": "dragon",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "in",
        "fixed": "in",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "silver",
        "fixed": "Silver",
        "needsFix": true,
        "fixType": "Capital S (Proper Noun)",
        "explain": "Silver Peak is the special name of the village/mountain!"
      },
      {
        "id": "t10",
        "raw": "peak",
        "fixed": "Peak?",
        "needsFix": true,
        "fixType": "Capital P + Question Mark ?",
        "explain": "Capital P for Peak, and a question mark (?) because it asks \"Why did...\"!"
      }
    ]
  },
  {
    "id": "p2-e",
    "category": "Exam Papers",
    "paper": "Paper 2 (Fiction)",
    "level": "Core",
    "label": "Paper 2 • Question 16e)",
    "marks": "1 mark",
    "targetCount": 4,
    "rawSentence": "why didnt ali bring his football to school today",
    "correctSentence": "Why didn't Ali bring his football to school today?",
    "clueList": [
      "1. Capital \"W\" at the start (\"Why\")",
      "2. Apostrophe for contraction in \"didn't\" (did not -> didn't)",
      "3. Capital \"A\" for proper noun \"Ali\"",
      "4. Question mark (?) at the end"
    ],
    "tokens": [
      {
        "id": "t1",
        "raw": "why",
        "fixed": "Why",
        "needsFix": true,
        "fixType": "Capital W",
        "explain": "Start the question with a capital W!"
      },
      {
        "id": "t2",
        "raw": "didnt",
        "fixed": "didn't",
        "needsFix": true,
        "fixType": "Contraction Apostrophe (n't)",
        "explain": "\"didn't\" is short for \"did not\" — put an apostrophe where the \"o\" was!"
      },
      {
        "id": "t3",
        "raw": "ali",
        "fixed": "Ali",
        "needsFix": true,
        "fixType": "Capital A (Proper Noun)",
        "explain": "Ali is a boy’s name, so it must start with a capital A!"
      },
      {
        "id": "t4",
        "raw": "bring",
        "fixed": "bring",
        "needsFix": false
      },
      {
        "id": "t5",
        "raw": "his",
        "fixed": "his",
        "needsFix": false
      },
      {
        "id": "t6",
        "raw": "football",
        "fixed": "football",
        "needsFix": false
      },
      {
        "id": "t7",
        "raw": "to",
        "fixed": "to",
        "needsFix": false
      },
      {
        "id": "t8",
        "raw": "school",
        "fixed": "school",
        "needsFix": false
      },
      {
        "id": "t9",
        "raw": "today",
        "fixed": "today?",
        "needsFix": true,
        "fixType": "Question Mark (?)",
        "explain": "End the \"Why...\" question with a question mark (?)!"
      }
    ]
  }
];
