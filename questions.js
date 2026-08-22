const QUESTIONS = [
  {
    "q": "What is the capital of Finland?",
    "a": "Helsinki"
  },
  {
    "q": "In the Mario Kart series, which game introduced the \"Shield Drifting\" mechanic?",
    "a": "Mario Kart Arcade GP DX"
  },
  {
    "q": "What is the romanized Arabic word for \"moon\"?",
    "a": "Qamar"
  },
  {
    "q": "In season one of the US Kitchen Nightmares, Gordan Ramsay tried to save 10 different restaurants. How many ended up closing afterwards?",
    "a": "9"
  },
  {
    "q": "Which one of these games wasn't released in 2016?",
    "a": "Metal Gear Solid V"
  },
  {
    "q": "Which sport is NOT traditionally played during the Mongolian Naadam festival?",
    "a": "American Football"
  },
  {
    "q": "What was the year of estabilishment of the Bari Italian Football Club?",
    "a": "1908"
  },
  {
    "q": "Who was the King of Gods in Ancient Greek mythology?",
    "a": "Zeus"
  },
  {
    "q": "When was Final Fantasy XV released?",
    "a": "November 29th, 2016"
  },
  {
    "q": "What team did England beat to win in the 1966 World Cup final?",
    "a": "West Germany"
  },
  {
    "q": "Which Twitch streamer is the vocalist for Red Vox?",
    "a": "Vinesauce"
  },
  {
    "q": "Who is Manchester United's leading appearance maker?",
    "a": "Ryan Giggs"
  },
  {
    "q": "In a standard Gregorian calendar, how many months begin with the letter 'J'?",
    "a": "Three"
  },
  {
    "q": "Who directed the movies \"Pulp Fiction\", \"Reservoir Dogs\" and \"Django Unchained\"?",
    "a": "Quentin Tarantino"
  },
  {
    "q": "Which of the following countries does \"JoJo's Bizarre Adventure: Stardust Crusaders\" not take place in?",
    "a": "Philippines"
  },
  {
    "q": "The Hippogriff, not to be confused with the Griffon, is a magical creature with the front half of an eagle, and the back half of what?",
    "a": "A Horse"
  },
  {
    "q": "In the 1980s, a service called Gameline allowed users to download games to what console?",
    "a": "Atari 2600"
  },
  {
    "q": "In \"Xenoblade Chronicles 2\", Which party member cannot use normal blades?",
    "a": "Tora"
  },
  {
    "q": "Who painted the painting \"Nighthawks\"?",
    "a": "Edward Hopper"
  },
  {
    "q": "Which German sportswear company's logo is the 'Formstripe'?",
    "a": "Puma"
  },
  {
    "q": "Which Crypt of the NecroDancer (2015) character has a soundtrack by Jake \"Virt\" Kaufman?",
    "a": "Uncle Eli"
  },
  {
    "q": "How many flagship monsters appear in Monster Hunter Gernerations?",
    "a": "4"
  },
  {
    "q": "In \"Gravity Falls\", what does Quentin Trembley do when he is driven out from the White House?",
    "a": "Eat a salamander and jump out the window."
  },
  {
    "q": "What is the name of the first boss the player encounters in the 2017 game, \"Little Nightmares\"?",
    "a": "The Janitor"
  },
  {
    "q": "Which song by Swedish electronic musician Avicii samples the song \"Something's Got A Hold On Me\" by Etta James?",
    "a": "Levels"
  },
  {
    "q": "In the lore of the PAYDAY series, which criminal was arrested and then latered rescued by the PAYDAY gang?",
    "a": "Hoxton"
  },
  {
    "q": "Brian May was the guitarist for which band?",
    "a": "Queen"
  },
  {
    "q": "How many players are there in an association football/soccer team?",
    "a": "11"
  },
  {
    "q": "What is the highest mountain in the world?",
    "a": "Mt. Everest"
  },
  {
    "q": "Which of the following car manufacturers had a war named after it?",
    "a": "Toyota"
  },
  {
    "q": "Which Shakespeare play features the stage direction \"Enter a messenger, with two heads and a hand\"?",
    "a": "Titus Andronicus"
  },
  {
    "q": "In \"The Binding of Isaac\", which item instantly kills Mom and Mom's Heart?",
    "a": "The Bible"
  },
  {
    "q": "Which country did Kabaddi, a contact sport involving tackling, originate from?",
    "a": "India"
  },
  {
    "q": "What do the letters of the fast food chain KFC stand for?",
    "a": "Kentucky Fried Chicken"
  },
  {
    "q": "Which famous 90's rap album is commonly referred to as \"The Bible of Hip Hop\"?",
    "a": "Illmatic"
  },
  {
    "q": "Dry ice is the solid form of what substance?",
    "a": "Carbon dioxide"
  },
  {
    "q": "Which car is NOT featured in \"Need for Speed: Hot Pursuit 2\"?",
    "a": "Toyota MR2"
  },
  {
    "q": "Stars consist mainly of hydrogen and which other gas?",
    "a": "Helium"
  },
  {
    "q": "In \"Hunter x Hunter\", which of the following is NOT a type of Nen aura?",
    "a": "Restoration"
  },
  {
    "q": "Bohdan Khmelnytsky was which of the following?",
    "a": "Leader of the Ukrainian Cossacks"
  },
  {
    "q": "What does GHz stand for?",
    "a": "Gigahertz"
  },
  {
    "q": "What is the largest organ of the human body?",
    "a": "Skin"
  },
  {
    "q": "What does the 'S' in the RSA encryption algorithm stand for?",
    "a": "Shamir"
  },
  {
    "q": "Which of these 1900s tanks were designed and built BEFORE the others?",
    "a": "Renault FT"
  },
  {
    "q": "The Arab Spring was a series of protests and rebellions that began in which of these Arab nations?",
    "a": "Tunisia"
  },
  {
    "q": "The Andaman and Nicobar Islands in South East Asia are controlled by which country?",
    "a": "India"
  },
  {
    "q": "Which essential condiment is also known as Japanese horseradish?",
    "a": "Wasabi "
  },
  {
    "q": "According to Bram Stoker's novel, in which British coastal town did Dracula come ashore?",
    "a": "Whitby"
  },
  {
    "q": "What was the official German currency until 2002?",
    "a": "Mark"
  },
  {
    "q": "What type of angle is greater than 90\u00b0?",
    "a": "Obtuse"
  },
  {
    "q": "In the 2016 Global Peace Index poll, out of 163 countries, what was the United States of America ranked?",
    "a": "103"
  },
  {
    "q": "Which of these characters from Final Fantasy VIII primarily spoke in one word sentences?",
    "a": "Fujin"
  },
  {
    "q": "Which movie contains the quote, \"Say hello to my little friend!\"?",
    "a": "Scarface"
  },
  {
    "q": "Which film star has his statue in Leicester Square?",
    "a": "Charlie Chaplin"
  },
  {
    "q": "The 2010 song \"Eenie Meenie\" was a collaboration between which two popular artists?",
    "a": "Sean Kingston & Justin Bieber"
  },
  {
    "q": "What's the race of Invincible's father?",
    "a": "Viltrumite"
  },
  {
    "q": "In what year was the first Indian movie submitted for an Oscar?",
    "a": "1957"
  },
  {
    "q": "The mountainous Khyber Pass connects which of the two following countries?",
    "a": "Afghanistan and Pakistan"
  },
  {
    "q": "In the fighting game \"Skullgirls,\" which character utilizes a folding chair called the \"Hurting\" as a weapon?",
    "a": "Beowulf"
  },
  {
    "q": "What type is \"Magic Drain\" in Yugioh! Trading Card Game?",
    "a": "Counter Trap"
  },
  {
    "q": "Which DC superhero was NOT included in the 2017 movie \"Justice League\"?",
    "a": "Green Arrow"
  },
  {
    "q": "This mobile OS held the largest market share in 2012.",
    "a": "iOS"
  },
  {
    "q": "What was the religion of famous singer \"Freddie Mercury\"?",
    "a": "Zoroastrianism"
  },
  {
    "q": "On which day did the attempted coup d'etat of 1991 in the Soviet Union begin?",
    "a": "August 19"
  },
  {
    "q": "Who is the character you play as in Yume Nikki?",
    "a": "Madotsuki"
  },
  {
    "q": "What is Canada's smallest province?",
    "a": "Prince Edward Island"
  },
  {
    "q": "The '64' in the Nintendo-64 console refers to what?",
    "a": "The bits in the CPU architecture"
  },
  {
    "q": "What is the name of the wildman that Gilgamesh befriends and goes on adventures with?",
    "a": "Enkidu"
  },
  {
    "q": "Which was the first \"Call Of Duty: Zombies\" map to introduce the \"Wunderwaffe DG-2\"?",
    "a": "Shi No Numa"
  },
  {
    "q": "What's the Team Fortress 2 Scout's city of origin?",
    "a": "Boston"
  },
  {
    "q": "What airline was the owner of the plane that crashed off the coast of Nova Scotia in 1998?",
    "a": "Swiss Air"
  },
  {
    "q": "The board game, Nightmare was released in what year?",
    "a": "1991"
  },
  {
    "q": "What date was the first flight of the P-40 Warhawk?",
    "a": "October 14 1938"
  },
  {
    "q": "Which actors made up the trio in \"The Good, the Bad, and the Ugly\"? ",
    "a": "Clint Eastwood, Eli Wallach, and Lee Van Cleef"
  },
  {
    "q": "In which African country was the 2006 film 'Blood Diamond' mostly set in?",
    "a": "Sierra Leone"
  },
  {
    "q": "What is the main ship used by Commander Shepard in the Mass Effect Franchise called?",
    "a": "Normandy"
  },
  {
    "q": "\"Strangereal\" is a fictitious Earth-like world for which game series?",
    "a": "Ace Combat"
  },
  {
    "q": "Which country does the band Rammstein hail from?",
    "a": "Germany"
  },
  {
    "q": "What causes the sound of a heartbeat?",
    "a": "Closure of the heart valves"
  },
  {
    "q": "What is the standard SI unit for distance?",
    "a": "Metre"
  },
  {
    "q": "Complete the following analogy: Audi is to Volkswagen as Infiniti is to ?",
    "a": "Nissan"
  },
  {
    "q": "Which Pokemon generation did the fan-named \"Masuda Method\" first appear in? ",
    "a": "Diamond/Pearl"
  },
  {
    "q": "Who is a pioneer of \"Minimal Music\" in 1960s?",
    "a": "Steve Reich"
  },
  {
    "q": "The Sun consists of mostly which two elements?",
    "a": "Hydrogen & Helium"
  },
  {
    "q": "What is the name of the company in Lethal Company?",
    "a": "The Company"
  },
  {
    "q": "In the game \"Overwatch,\" what are the names of the two Australian criminals from the Junkers faction?",
    "a": "Junkrat and Roadhog"
  },
  {
    "q": "What is the smallest number that can be expressed as the sum of two positive cubes in two different ways?",
    "a": "1729"
  },
  {
    "q": "What is the real name of viral internet meme Grumpy Cat?",
    "a": "Tardar Sauce"
  },
  {
    "q": "What was the first ever London Underground line to be built?",
    "a": "Metropolitan Line"
  },
  {
    "q": " What Russian automatic gas-operated assault rifle was developed in the Soviet Union in 1947, and is still popularly used today?",
    "a": "AK-47"
  },
  {
    "q": "What is the derivative of sin(x)",
    "a": "cos(x)"
  },
  {
    "q": "How many playable characters are there in Super Smash Bros. for Nintendo 3DS and Wii U?",
    "a": "58"
  },
  {
    "q": "The word \"abulia\" means which of the following?",
    "a": "The inability to make decisions"
  },
  {
    "q": "Nickelodeon is owned by what parent company?",
    "a": "Viacom"
  },
  {
    "q": "My Hero Academia's main character Midoriya goes by what superhero name?",
    "a": "Deku"
  },
  {
    "q": "Which one of these songs did the group \"Men At Work\" NOT make?",
    "a": "Safety Dance"
  },
  {
    "q": "The \u201cfairy\u201d type made it\u2019s debut in which generation of the Pokemon core series games?",
    "a": "6th"
  },
  {
    "q": "Which company designed the \"Betamax\" video cassette format?",
    "a": "Sony"
  },
  {
    "q": "In the PAYDAY series, who is the iconic leader of the PAYDAY gang?",
    "a": "Dallas"
  },
  {
    "q": "How many countries share a land border with Luxembourg?",
    "a": "3"
  },
  {
    "q": "\"Some people call me the space cowboy\" is the first line from what song?",
    "a": "The Joker"
  },
  {
    "q": "Which of the following Pokemon Types was present in the original games, Red and Blue?",
    "a": "Ice"
  },
  {
    "q": "Which of these is NOT a real tectonic plate?",
    "a": "Atlantic Plate"
  },
  {
    "q": "In the anime series \"Full Metal Alchemist\", what do Alchemists consider the greatest taboo?",
    "a": "Human Transmutation "
  },
  {
    "q": "What is isobutylphenylpropanoic acid more commonly known as?",
    "a": "Ibuprofen"
  },
  {
    "q": "In what year was the card game Magic: the Gathering first introduced?",
    "a": "1993"
  },
  {
    "q": "Which of the following is another name for the \"Poecilotheria Metallica Tarantula\"?",
    "a": "Gooty"
  },
  {
    "q": "In the Halo series, which era of SPARTAN is Master Chief? ",
    "a": "SPARTAN-II"
  },
  {
    "q": "Which star actor was in \"Top Gun\", \"Jerry Maguire\" and \"Born on the Fourth of July\"?",
    "a": "Tom Cruise"
  },
  {
    "q": "Which classical composer wrote the \"Moonlight Sonata\"?",
    "a": "Ludvig Van Beethoven"
  },
  {
    "q": "Which of these is NOT a Humongous Entertainment game franchise?",
    "a": "Commander Keen"
  },
  {
    "q": "Which of these places is a location in Cornwall?",
    "a": "Barcelona"
  },
  {
    "q": "What year did the game \"Overwatch\" enter closed beta?",
    "a": "2015"
  },
  {
    "q": "Which area of Eastern Europe is famous for its association with vampires?",
    "a": "Transylvania"
  },
  {
    "q": "While Apple was formed in California, in which western state was Microsoft founded?",
    "a": "New Mexico"
  },
  {
    "q": "In the PAYDAY series, who is the iconic leader of the PAYDAY gang?",
    "a": "Dallas"
  },
  {
    "q": "Which of the following Inuit languages was the FIRST to use a unique writing system not based on the Latin alphabet?",
    "a": "Inuktitut"
  },
  {
    "q": "Who was world chess champion between 1894 and 1921",
    "a": "Emanuel Lasker"
  },
  {
    "q": "How long was the World Record Speed Run of Valve Software's \"Half-Life\" that was done in 2014.",
    "a": "20 Minutes, 41 Seconds"
  },
  {
    "q": "Which of these English football clubs is based in Liverpool?",
    "a": "Everton"
  },
  {
    "q": "Killing Floor started as a mod for which Unreal Engine 2 game?",
    "a": "Unreal Tournament 2004"
  },
  {
    "q": "How many provinces are in the Netherlands?",
    "a": "12"
  },
  {
    "q": "Who was the first Jazz Musician to win the Pulitzer Prize for Music",
    "a": "Wynton Marsalis"
  },
  {
    "q": "In Yakuza 4 who is the first character you play as?",
    "a": "Shun Akiyama"
  },
  {
    "q": "Which virtual assistant is developed by Amazon?",
    "a": "Alexa"
  },
  {
    "q": "In which game does a character say, \"Sometimes, I dream about cheese\"?",
    "a": "Half Life 2"
  },
  {
    "q": "Which of these is NOT DLC for the video game called \"Tabletop Simulator\"?",
    "a": "The Binding of Isaac: Four Souls"
  },
  {
    "q": "Which Nation did NOT have a Colony in modern-day North America?",
    "a": "Portugal"
  },
  {
    "q": "In Minecraft, how many items can a single piece of coal smelt when used in a furnace?",
    "a": "8"
  },
  {
    "q": "Who is the lead singer of Foo Fighters?",
    "a": "Dave Grohl"
  },
  {
    "q": "What did the first vending machines in the early 1880's dispense?",
    "a": "Post cards"
  },
  {
    "q": "In Canadian football, scoring a rouge is worth how many points?",
    "a": "1"
  },
  {
    "q": "Who is the god of war in Polynesian mythology?",
    "a": "'Oro"
  },
  {
    "q": "In Portal 2, the iconic character GLaDOS is turned into:",
    "a": "A potato"
  },
  {
    "q": "Where does the book \"The Silence of the Lambs\" get its title from?",
    "a": "The main character's trauma in childhood"
  },
  {
    "q": "Which of these is NOT a part of the structure of a typical neuron?",
    "a": "Islets of Langerhans"
  },
  {
    "q": "All the following metal elements are liquids at or near room temperature EXCEPT:",
    "a": "Beryllium"
  },
  {
    "q": "When someone is inexperienced they are said to be what color?",
    "a": "Green"
  },
  {
    "q": "What was the first \"Call Of Duty: Zombies\" map to be directed by Jason Blundell?",
    "a": "Mob Of The Dead"
  },
  {
    "q": "What does the term \"isolation\" refer to in microbiology?",
    "a": "The separation of a strain from a natural, mixed population of living microbes"
  },
  {
    "q": "In the TV series \"Person of Interest\", who plays the character \"Harold Finch\"?",
    "a": "Michael Emerson"
  },
  {
    "q": "What is the name of the extra pedal on a manual or standard transmission car?",
    "a": "Clutch"
  },
  {
    "q": "What is the name of the former country that was succeeded by countries such as Serbia, Croatia and Slovenia?",
    "a": "Yugoslavia"
  },
  {
    "q": "In Undertale, MEGALOVANIA is a theme for which character?",
    "a": "Sans"
  },
  {
    "q": "What is the fifth largest country by area?",
    "a": "Brazil"
  },
  {
    "q": "Where would you find the \"Spanish Steps\"?",
    "a": "Rome, Italy"
  },
  {
    "q": "When was the Declaration of Independence approved by the Second Continental Congress?",
    "a": "July 4, 1776"
  },
  {
    "q": "In \"Pok\u00e9mon Sun and Moon\", Team Skull took over which town?",
    "a": "Po Town"
  },
  {
    "q": "Who is the Pink Floyd song \"Shine On You Crazy Diamond\" written about?",
    "a": "Syd Barrett"
  },
  {
    "q": "What animal is pictured on the logo of the automobile manufacturer Porsche?",
    "a": "Horse"
  },
  {
    "q": "In the MMO RPG \"Realm of the Mad God\", what class is known for having the highest possible defense?",
    "a": "The Knight"
  },
  {
    "q": "What was Bank of America originally established as?",
    "a": "Bank of Italy"
  },
  {
    "q": "In what year did Clint Eastwood star as Inspector Harry Callahan in the film \"Dirty Harry\"?",
    "a": "1971"
  },
  {
    "q": "\"Banjo-Kazooie\" originally started its development as a totally different game for the SNES under which codename?",
    "a": "Project Dream"
  },
  {
    "q": "Down Syndrome is usually caused by an extra copy of which chromosome?",
    "a": "21"
  },
  {
    "q": "What was the title of Sakamoto Kyu's song \"Ue o Muite Arukou\" (I Look Up As I Walk) changed to in the United States?",
    "a": "Sukiyaki"
  },
  {
    "q": "What is the symbol for Displacement?",
    "a": "\u0394r"
  },
  {
    "q": "What is the official language of Brazil?",
    "a": "Portuguese"
  },
  {
    "q": "Which of the following is NOT a venomous snake?",
    "a": "Reticulated python"
  },
  {
    "q": "In the Lord of the Rings: The Two Towers, where are the party of orcs taking the hobbits?",
    "a": "Isengard"
  },
  {
    "q": "Which movie of film director Stanley Kubrick is known to be an adaptation of a Stephen King novel?",
    "a": "The Shining"
  },
  {
    "q": "In Danganronpa: Trigger Happy Havoc, what is the protagonist's name?",
    "a": "Makoto Naegi"
  },
  {
    "q": "Which data structure does FILO apply to?",
    "a": "Stack"
  },
  {
    "q": "Painter Piet Mondrian (1872 - 1944) was a part of what movement?",
    "a": "Neoplasticism"
  },
  {
    "q": "Who created the pump \"F.L.U.D.D.\" Mario uses in Super Mario Sunshine?",
    "a": "Elvin Gadd"
  },
  {
    "q": "In which Mario game did the Mega Mushroom make its debut?",
    "a": "Mario Party 4"
  },
  {
    "q": "Which band had hits in 1972 with the songs \"Baby I'm A Want You\", \"Everything I Own\" and \"The Guitar Man\"",
    "a": "Bread"
  },
  {
    "q": "The Bohemian Revolt (1618-1620) started after Protestants in Prague did what to their Catholic Lords Regents?",
    "a": "Threw them out of a window"
  },
  {
    "q": "Which one of these scientists conducted the Gold Foil Experiment which concluded that atoms are mostly made of empty space?",
    "a": "Ernest Rutherford"
  },
  {
    "q": "Which of these countries is \"doubly landlocked\" (surrounded entirely by one or more landlocked countries)?",
    "a": "Uzbekistan"
  },
  {
    "q": "In 1547 who became the 1st Tsar of Russia",
    "a": "Ivan the Terrible"
  },
  {
    "q": "In Star Trek: The Next Generation, what is the name of Data's cat?",
    "a": "Spot"
  },
  {
    "q": "In the book series \"Odd Thomas\", Danny Jessup has what genetic disease? ",
    "a": " Osteogenesis Imperfecta"
  },
  {
    "q": "Who was Firestorm's rival during the original run of UK Robot Wars?",
    "a": "Panic Attack"
  },
  {
    "q": "Which popular First Person Shooter (FPS) franchise, got a Real Time Strategy (RTS) game developed based on its universe?",
    "a": "Halo"
  },
  {
    "q": "In \"The Amazing World of Gumball\", who is the principal of Elmore Junior High?",
    "a": "Principal Brown"
  },
  {
    "q": "What is the fastest animal?",
    "a": "Peregrine Falcon"
  },
  {
    "q": "What otherworldly land does Thor come from?",
    "a": "Asgard"
  },
  {
    "q": "Which of the following is NOT a Nintendo game console?",
    "a": "Dreamcast"
  },
  {
    "q": "Which company developed the Hololens?",
    "a": "Microsoft"
  },
  {
    "q": "In computing, how many bits are in a nibble?",
    "a": "4"
  },
  {
    "q": "Which movie served as the KTMA pilot episode for the show \"Mystery Science Theater 3000\"?",
    "a": "The Green Slime"
  },
  {
    "q": "In the Harry Potter universe, what is Cornelius Fudge's middle name?",
    "a": "Oswald"
  },
  {
    "q": "Which of the following are cells of the adaptive immune system?",
    "a": "Cytotoxic T cells"
  },
  {
    "q": "How many controllers could a Nintendo GameCube have plugged in at one time?",
    "a": "4"
  },
  {
    "q": "What was Taylor Swift's 5th album called?",
    "a": "1989"
  },
  {
    "q": "The minigun was designed in 1960 by which manufacturer.",
    "a": "General Electric"
  },
  {
    "q": "What is the largest animal currently on Earth?",
    "a": "Blue Whale"
  },
  {
    "q": "In the game \"Subnautica\", which feature was removed due to performance issues in 2016?",
    "a": "Terraforming"
  },
  {
    "q": "The film Mad Max: Fury Road features the Dies Irae  from which composer's requiem?",
    "a": "Verdi"
  },
  {
    "q": "An Ankh is the Egyptian Hieroglyph for what?",
    "a": "Life"
  },
  {
    "q": "What was the nickname of the original model for Half-Life's protagonist Gordon Freeman?",
    "a": "Ivan the Space Biker"
  },
  {
    "q": "Which essential condiment is also known as Japanese horseradish?",
    "a": "Wasabi "
  },
  {
    "q": "Which of the following actors does not play a role in the movie \"The Usual Suspects?\"",
    "a": "Steve Buscemi"
  },
  {
    "q": "Who is the creator of the comic series \"The Walking Dead\"?",
    "a": "Robert Kirkman"
  },
  {
    "q": "In 2013, virtual pop-star Hatsune Miku had a sponsorship with which pizza chain?",
    "a": "Domino's"
  },
  {
    "q": "The rights to the \"Rayman\" series are owned by which company?",
    "a": "Ubisoft"
  },
  {
    "q": "When was the Grand Patriotic War in the USSR concluded?",
    "a": "May 9th, 1945"
  },
  {
    "q": "What does IWHBYD stand for on the skull in the Halo series?",
    "a": "I Would Have Been Your Daddy"
  },
  {
    "q": "How many kilobytes in one gigabyte (in decimal)?",
    "a": "1000000"
  },
  {
    "q": "Which member of the Velvet Room is not a playable character in Persona 4 Arena Ultimax?",
    "a": "Theodore"
  },
  {
    "q": "How many Star Spirits do you rescue in the Nintendo 64 video game \"Paper Mario\"?",
    "a": "7"
  },
  {
    "q": "Who is the leader of Team Mystic in Pok\u00e9mon Go?",
    "a": "Blanche"
  },
  {
    "q": "A doctor with a PhD is a doctor of what?",
    "a": "Philosophy"
  },
  {
    "q": "What was Sir Handel's original name in \"The Railway Series\" and it's animated counterpart \"Thomas and Friends?\"",
    "a": "Falcon"
  },
  {
    "q": "In the Friday The 13th series, what is Jason's mother's first name?",
    "a": "Pamela"
  },
  {
    "q": "When was the DVD invented?",
    "a": "1995"
  },
  {
    "q": "What type of function is x\u00b2+2x+1?",
    "a": "Quadratic"
  },
  {
    "q": "Which of these is NOT the name of an album released by Miami-based producer DJ Khaled?",
    "a": "Don't Ever Play Yourself"
  },
  {
    "q": "In \"Clash Royale\" what is Arena 4 called?",
    "a": "Spell Valley"
  },
  {
    "q": "Which character is from \"Splatoon\"?",
    "a": "Marie"
  },
  {
    "q": "Who wrote the novel 'Fear And Loathing In Las Vegas'?",
    "a": "Hunter S. Thompson"
  },
  {
    "q": "What was Maggie Simpson's first canonical word, not including the Tracey Ullman shorts?",
    "a": "Daddy."
  },
  {
    "q": "Who voiced Metalbeard in \"The Lego Movie\"?",
    "a": "Nick Offerman"
  },
  {
    "q": "Which of these Russian cities did NOT contain a stadium that was used in the 2018 FIFA World Cup?",
    "a": "Vladivostok"
  },
  {
    "q": "How many soccer players should be on the field at the same time?",
    "a": "22"
  },
  {
    "q": "The medical term for the belly button is which of the following?",
    "a": "Umbilicus"
  },
  {
    "q": "What is the capital of Peru?",
    "a": "Lima"
  },
  {
    "q": "What is former United States President Bill Clinton's full name?",
    "a": "William Jefferson Clinton"
  },
  {
    "q": "Computer manufacturer Compaq was acquired for $25 billion dollars in 2002 by which company?",
    "a": "Hewlett-Packard"
  },
  {
    "q": "Which song made by MAN WITH A MISSION was used as the opening for the anime \"Log Horizon\"?",
    "a": "\"Database\""
  },
  {
    "q": "What element has the chemical symbol Kr?",
    "a": "Krypton"
  },
  {
    "q": "Which of these is NOT a name of an album released by American rapper Pitbull?",
    "a": "Welcome to Miami"
  },
  {
    "q": "In the anime Initial D, how does Takumi Fujiwara describe a drift?",
    "a": "'. . . the front tires slide so the car won't face the inside'"
  },
  {
    "q": "What is the French word for \"fish\"?",
    "a": "poisson"
  },
  {
    "q": "Who was the first President of the People's Republic of China?",
    "a": "Mao Zedong"
  },
  {
    "q": "What is the longest bridge in the world?",
    "a": "Danyang\u2013Kunshan Grand Bridge, China"
  },
  {
    "q": "Which country produced football players such as Cafu, Roberto Carlos and Pel\u00e9?",
    "a": "Brazil"
  },
  {
    "q": "What is Jean ValJean's first prisoner number?",
    "a": "24601"
  },
  {
    "q": "Who did the score to the original Blade Runner?",
    "a": "Vangelis"
  },
  {
    "q": "Which water-type Pok\u00e9mon starter was introduced in the 4th generation of the series?",
    "a": "Piplup"
  },
  {
    "q": "Which artist curated the official soundtrack for \"The Hunger Games: Mockingjay - Part 1\"?",
    "a": "Lorde"
  },
  {
    "q": "The Mexican Beer \"Corona\" is what type of beer?",
    "a": "Pale Lager"
  },
  {
    "q": "What animal is featured on the cover of English electronic music group The Prodigy's album, \"The Fat of the Land\"?",
    "a": "Crab"
  },
  {
    "q": "The Fallingwater House, located in Pennsylvania, was designed by which architect?",
    "a": "Frank Lloyd Wright"
  },
  {
    "q": "In \"A Certain Scientific Railgun\", how many \"sisters\" did Accelerator have to kill to achieve the rumored level 6?",
    "a": "20,000"
  },
  {
    "q": "In \"Star Trek: Voyager\", which episode did Voyager establish real-time communication with Starfleet Headquarters?",
    "a": "Pathfinder"
  },
  {
    "q": "Which Crypt of the NecroDancer (2015) character has a soundtrack by Jake \"Virt\" Kaufman?",
    "a": "Uncle Eli"
  },
  {
    "q": "The main protagonist of the fifth part of JoJo's Bizarre Adventure is which of the following?",
    "a": "Giorno Giovanna"
  },
  {
    "q": "What is the name of Niccol\u00f2 Machiavelli's work that argued effective leaders needed to crush their opponents at all costs?",
    "a": "The Prince"
  },
  {
    "q": "What was Ash Ketchum's second Pokemon?",
    "a": "Caterpie"
  },
  {
    "q": "What mythology did the god \"Apollo\" come from?",
    "a": "Greek and Roman"
  },
  {
    "q": "Which of the following characters is NOT playable in \"Resident Evil 6\"?",
    "a": "Jill Valentine"
  },
  {
    "q": "The \"To Love-Ru\" Manga was started in what year?",
    "a": "2006"
  },
  {
    "q": "In Baseball, how many times does the ball have to be pitched outside of the strike zone before the batter is walked?",
    "a": "4"
  },
  {
    "q": "A classic 1976 song by Blue Oyster Cult features the advice \u201cDon\u2019t Fear The\u201d what?",
    "a": "Reaper"
  },
  {
    "q": "In what year did the North American Video Game Crash occur?",
    "a": "1983"
  },
  {
    "q": "\"Decapods\" are an order of ten-footed crustaceans.  Which of these are NOT decapods?",
    "a": "Krill"
  },
  {
    "q": "Who played the sun baby in the original run of Teletubbies?",
    "a": "Jessica Smith"
  },
  {
    "q": "What is Ron Weasley's middle name?",
    "a": "Bilius"
  },
  {
    "q": "Which product did Nokia, the telecommunications company, originally sell?",
    "a": "Paper"
  },
  {
    "q": "This Greek goddess's name was chosen for the dwarf planet responsible for discord on Pluto's classification amongst astronomers.",
    "a": "Eris"
  },
  {
    "q": "Who was the British Prime Minister at the outbreak of the Second World War in 1939?",
    "a": "Neville Chamberlain"
  },
  {
    "q": "Who is the leader of Team Instinct in Pok\u00e9mon Go?",
    "a": "Spark"
  },
  {
    "q": "Which NFL team plays for New England?",
    "a": "Patriots"
  },
  {
    "q": "With which team did Michael Schumacher make his Formula One debut at the 1991 Belgian Grand Prix?",
    "a": "Jordan"
  },
  {
    "q": "Neil Hamburger is played by which comedian?",
    "a": "Gregg Turkington"
  },
  {
    "q": "The main objective of the German operation \"Case Blue\" during World War II was originally to capture what?",
    "a": "Caucasus"
  },
  {
    "q": "Which letter do you need to have on a European driver license in order to ride any motorbikes?",
    "a": "A"
  },
  {
    "q": "What's the name of the halloween-related Sims 4 Stuff Pack released September 29th, 2015?",
    "a": "Spooky Stuff"
  },
  {
    "q": "What is the largest Muslim country in the world?",
    "a": "Indonesia"
  },
  {
    "q": "In which order do you need to hit some Deku Scrubs to open the first boss door in \"Ocarina of Time\"?",
    "a": "2, 3, 1"
  },
  {
    "q": "How many chromosomes are in your body cells?",
    "a": "23"
  },
  {
    "q": "In Naruto: Shippuden, which of the following elements is a \"Kekkei T\u014dta?\"",
    "a": "Particle Style"
  },
  {
    "q": "Who provided a majority of the songs and lyrics for \"Spirit: Stallion of the Cimarron\"?",
    "a": "Bryan Adams"
  },
  {
    "q": "The city of Rockport is featured in which of the following video games?",
    "a": "Need for Speed: Most Wanted (2005)"
  },
  {
    "q": "In \"Super Mario Sunshine\", how do you unlock the \"Corona Mountain\" level?",
    "a": "By clearing every 7th episode"
  },
  {
    "q": "Which country did the Eureka Rebellion, an 1856 battle against colonial rule, take place in?",
    "a": "Australia"
  },
  {
    "q": "In the TV show \"Cheers\", Sam Malone was a former relief pitcher for which baseball team?",
    "a": "Boston Red Sox"
  },
  {
    "q": "Which is the only US state located entirely within the Appalachia region?",
    "a": "West Virginia"
  },
  {
    "q": "Which 'Family Guy' character got his own spin-off show in 2009?",
    "a": "Cleveland Brown"
  },
  {
    "q": "Which city is the capital of Michigan?",
    "a": "Lansing"
  },
  {
    "q": "What is the name of the main character from the music video of \"Shelter\" by Porter Robinson and A-1 Studios?",
    "a": "Rin"
  },
  {
    "q": "Who is Batman?",
    "a": "Bruce Wayne"
  },
  {
    "q": "Which song by Swedish electronic musician Avicii samples the song \"Something's Got A Hold On Me\" by Etta James?",
    "a": "Levels"
  },
  {
    "q": "What is the name of the company in Lethal Company?",
    "a": "The Company"
  },
  {
    "q": "\"Nephelococcygia\" is the practice of doing what? ",
    "a": "Finding shapes in clouds"
  },
  {
    "q": "In what year was the original Sonic the Hedgehog game released?",
    "a": "1991"
  },
  {
    "q": "What is the 4th boss in the 1997 video game \"Crash Bandicoot 2: Cortex Strikes Back\"?",
    "a": "Dr. N. Gin"
  },
  {
    "q": "In Counter-Strike: Global Offensive, what's the rarity of discontinued skins called?",
    "a": "Contraband"
  },
  {
    "q": "Which of these artists was NOT a member of the electronic music supergroup Swedish House Mafia, which split up in 2013?",
    "a": "Alesso"
  },
  {
    "q": "Which Dota 1 hero changed gender when ported to Dota 2?",
    "a": "Legion Commander"
  },
  {
    "q": "What city is the Terracotta Army located in?",
    "a": "Xi'an"
  },
  {
    "q": "Korean girl group TWICE is under which Entertainment Label?",
    "a": "JYP"
  },
  {
    "q": "Where did the Great Storm of 1987 make landfall at, first?",
    "a": "Cornwall"
  },
  {
    "q": "The World Health Organization headquarters is located in which European country?",
    "a": "Switzerland"
  },
  {
    "q": "Nidhogg is a mythical creature from what mythology?",
    "a": "Norse"
  },
  {
    "q": "What type of animal is Disney's Bambi?",
    "a": "Deer"
  },
  {
    "q": "In Minecraft, what update did foods like steak become stackable?",
    "a": "Beta 1.8"
  },
  {
    "q": "Which musical group won the Brit Awards in 1985, with George Michael as a member?",
    "a": "Wham!"
  },
  {
    "q": "Which game did NOT get financed via Crowdfunding?",
    "a": "Enter the Gungeon"
  },
  {
    "q": "Which of the following Pacific Islander countries is ruled by a constitutional monarchy?",
    "a": "Tonga"
  },
  {
    "q": "Which Teenage Mutant Ninja Turtle traditionally wears an orange bandana?",
    "a": "Michelangelo"
  },
  {
    "q": "In Margaret Atwood's \"The Handmaid's Tale\", what is Offred's real name is implied to be?",
    "a": "June"
  },
  {
    "q": "How tall is One World Trade Center in New York City?",
    "a": "1,776 ft"
  },
  {
    "q": "Who wrote the children's story \"The Little Match Girl\"?",
    "a": "Hans Christian Andersen"
  },
  {
    "q": "What is the primary addictive substance found in tobacco?",
    "a": "Nicotine"
  },
  {
    "q": "Which of the following games was NOT included in Valve's \"The Orange Box\"?",
    "a": "Left 4 Dead"
  },
  {
    "q": "In the game Warframe, what Mastery Rank do you need to have to build the Tigris Prime?",
    "a": "13"
  },
  {
    "q": "In the Pixar film, \"Toy Story\" what was the name of the child who owned the toys?",
    "a": "Andy"
  },
  {
    "q": "Who wrote \"The Scarlet Letter\", published in 1850?",
    "a": "Nathaniel Hawthorne"
  },
  {
    "q": "In a normal distribution, 95% of the data lies within how many standard deviations of the mean?",
    "a": "2"
  },
  {
    "q": "Which Kingdom Hearts game featured the cast of \"The World Ends With You\"?",
    "a": "Dream Drop Distance"
  },
  {
    "q": "Pink Floyd made this song for their previous lead singer Syd Barrett.",
    "a": "Shine On You Crazy Diamond"
  },
  {
    "q": "Which actor plays the character \"Tommy Jarvis\" in \"Friday the 13th: The Final Chapter\" (1984)?",
    "a": "Corey Feldman"
  },
  {
    "q": "What is the title of the first Sherlock Holmes book by Arthur Conan Doyle?",
    "a": "A Study in Scarlet"
  },
  {
    "q": "What is the Swedish word for \"window\"?",
    "a": "F\u00f6nster"
  },
  {
    "q": "Rolex is a company that specializes in what type of product?",
    "a": "Watches"
  },
  {
    "q": "Which of the stands from \"JoJo's Bizarre Adventure\" mimics the likeness of a tomato?",
    "a": "Pearl Jam"
  },
  {
    "q": "On a standard American QWERTY keyboard, what symbol will you enter if you hold the shift key and press 1?",
    "a": "Exclamation Mark"
  },
  {
    "q": "What is the world's oldest board game?",
    "a": "Senet"
  },
  {
    "q": "Which M83 album is the song \"Midnight City\" featured in?",
    "a": "Hurry Up, We're Dreaming"
  },
  {
    "q": "Which British writer wrote for both Doctor Who and Sherlock?",
    "a": "Steven Moffatt"
  },
  {
    "q": "In \"JoJo's Bizarre Adventure\", which of the following Stands does NOT have a time-based ability?",
    "a": "20th Century Boy"
  },
  {
    "q": "What is the Alien Race in the game \"Lego Racers 2\" known as?",
    "a": "Ramas"
  },
  {
    "q": "In the game Silent Hill 2, who was James Sunderland's late wife?",
    "a": "Mary"
  },
  {
    "q": "What was the first Disney movie to use CGI?",
    "a": "The Black Cauldron"
  },
  {
    "q": "Who is the lead singer of Bastille?",
    "a": "Dan Smith"
  },
  {
    "q": "What year was the first San Diego Comic-Con?",
    "a": "1970"
  },
  {
    "q": "Which of these countries is not written in its native language?",
    "a": "Slova\u0161ko"
  },
  {
    "q": "Which supercar company is from Sweden?",
    "a": "Koenigsegg"
  },
  {
    "q": "Which of these books was NOT written by the Czech author Karel \u010capek?",
    "a": "Journey to the Center of the Earth"
  },
  {
    "q": "According to the International System of Units, how many bytes are in a kilobyte of RAM?",
    "a": "1000"
  },
  {
    "q": "What are Sans and Papyrus named after in \"Undertale\"?",
    "a": "Fonts"
  },
  {
    "q": "What element has the chemical symbol Kr?",
    "a": "Krypton"
  },
  {
    "q": "Who was the first footballer to score 200 goals in the English Premier League?",
    "a": "Alan Shearer"
  },
  {
    "q": "Which nation hosted the FIFA World Cup in 2006?",
    "a": "Germany"
  },
  {
    "q": "Who is the author of the series \"Malazan Book of the Fallen\"?",
    "a": "Steven Erikson"
  },
  {
    "q": "The seed drill was invented by which British inventor?",
    "a": "Jethro Tull"
  },
  {
    "q": "In which video game did Michael Fassbender star?",
    "a": "Fable 3"
  },
  {
    "q": "What's the famous line Vaas says in \"Far Cry 3\"?",
    "a": "Did I ever tell you the definition of Insanity?"
  },
  {
    "q": "Which player holds the NHL record of 2,857 points?",
    "a": "Wayne Gretzky"
  },
  {
    "q": "What dog breed is one of the oldest breeds of dog and has flourished since before 400 BCE.",
    "a": "Pugs"
  },
  {
    "q": "If a \"360 no-scope\" is one full rotation before shooting, how many rotations would a \"1080 no-scope\" be?",
    "a": "3"
  },
  {
    "q": "What is the name of the Supermassive Black Hole in the centre of the Milky Way?",
    "a": "Sagittarius A*"
  },
  {
    "q": "What is the real full name of Captain America?",
    "a": "Steven Grant Rogers "
  },
  {
    "q": "What town was \"Springfield\" from \"The Simpsons\" originally named after?",
    "a": "Springfield, Oregon"
  },
  {
    "q": "Which student in Yandere Simulator is known for asking irritating and stupid questions?",
    "a": "Midori Gurin"
  },
  {
    "q": "In \"Magic: The Gathering\", during the design for Planar Chaos, what color did the developers think of adding in as the sixth color?",
    "a": "Purple"
  },
  {
    "q": "Which Nation did NOT have a Colony in modern-day North America?",
    "a": "Portugal"
  },
  {
    "q": "Which of the following Copy Abilities was only featured in \"Kirby & The Amazing Mirror\"?",
    "a": "Mini"
  },
  {
    "q": "The cake depicted in Valve's \"Portal\" franchise most closely resembles which real-world type of cake?",
    "a": "Black Forest"
  },
  {
    "q": "When did construction of the Suez Canal finish?",
    "a": "1869"
  },
  {
    "q": "Who performed \"I Took A Pill In Ibiza\"?",
    "a": "Mike Posner"
  },
  {
    "q": "What alcoholic drink is mainly made from juniper berries?",
    "a": "Gin"
  },
  {
    "q": "In flight systems, what does the initialism \"TCAS\" stand for?",
    "a": "Traffic Collision Avoidance System"
  },
  {
    "q": "What organ of the body produces bile?",
    "a": "Liver"
  },
  {
    "q": "Which of the following manga have the most tankouban volumes?",
    "a": "Golgo 13"
  },
  {
    "q": "\"Grande Valse\" is a phrase from the song \"Gran Vals\". What is that song segment known as?",
    "a": "Nokia Tune"
  },
  {
    "q": "Which country developed the AK-47 assault rifle?",
    "a": "Soviet Union"
  },
  {
    "q": "Which of these is not a DLC vehicle in \"Mario Kart 8\"?",
    "a": "Wild Wiggler"
  },
  {
    "q": "How many heads does Cerberus have?",
    "a": "3"
  },
  {
    "q": "Who is \"James Rolfe\" better known as?",
    "a": "The Angry Video Game Nerd"
  },
  {
    "q": "What Nickelodeon game show featured a house on the set that the contestants would ransack to find hidden objects?",
    "a": "Finders Keepers"
  },
  {
    "q": "In the game Nuclear Throne, what character is only usable in a play through with Melting?",
    "a": "Skeleton"
  },
  {
    "q": "Which of these is NOT a name of a city in the main island of PLAYERUNKNOWN'S BATTLEGROUNDS?",
    "a": "Belushya Guba"
  },
  {
    "q": "Which classical composer wrote the \"Moonlight Sonata\"?",
    "a": "Ludvig Van Beethoven"
  },
  {
    "q": "Pat Cashman, the announcer for Super Smash Brothers: Brawl, also featured prominently in what famous TV show?",
    "a": "Bill Nye the Science Guy"
  },
  {
    "q": "Of the following, which Stephen King novel was published earliest?",
    "a": "\"Cujo\""
  },
  {
    "q": "What is the world's first video game console?",
    "a": "Magnavox Odyssey"
  },
  {
    "q": "On which continent/s is the entire country of Spain specifically located when taking into account all of its territory?",
    "a": "Europe and Africa"
  },
  {
    "q": "What five letter word is the motto of the IBM Computer company?",
    "a": "Think"
  },
  {
    "q": "Which of these is not a playable character in \"Enter The Gungeon?\"",
    "a": "The Heavy"
  },
  {
    "q": "What candidate won the 2012 US Presidential Election?",
    "a": "Barack Obama"
  },
  {
    "q": "What is the name of a rabbit's abode?",
    "a": "Burrow"
  },
  {
    "q": "In \"Kingdom Hearts\", what mission are Donald and Goofy assigned by King Mickey?",
    "a": "To find the Key bearer and stick with him!"
  },
  {
    "q": "Which French duo had UK hits in 1998 with the songs 'Sexy Boy', 'Kelly Watch The Stars' & 'All I Need'?",
    "a": "Air"
  },
  {
    "q": "What is the name of the city that The Flintstones is based in?",
    "a": "Bedrock"
  },
  {
    "q": "What is the unit of electrical capacitance?",
    "a": "Farad"
  },
  {
    "q": "In the \"Call Of Duty: Zombies\" map \"Origins\", where is \"Stamin-Up\" located?",
    "a": "Generator 5"
  },
  {
    "q": "What is the standard SI unit for temperature?",
    "a": "Kelvin"
  },
  {
    "q": "What is the atomic number of Uranium ",
    "a": "92"
  },
  {
    "q": "In World of Warcraft the default UI color that signifies Druid is what?",
    "a": "Orange"
  },
  {
    "q": "The Rush song \"YYZ\" derives its name from the IATA aiport identification code for which city?",
    "a": "Toronto"
  },
  {
    "q": "In \"Toriko\", which of the following foods is knowingly compatible with Toriko?",
    "a": "Poison Potato"
  },
  {
    "q": "In Call of Duty: United Offensive, what two soldiers share a name of a video game character?",
    "a": "Gordon & Freeman"
  },
  {
    "q": "In the \"Sailor Moon\" series, what is Sailor Jupiter's civilian name?",
    "a": "Makoto Kino"
  },
  {
    "q": "Which of the following Copy Abilities was only featured in \"Kirby & The Amazing Mirror\"?",
    "a": "Mini"
  },
  {
    "q": "Which of the following carbonated soft drinks were introduced first?",
    "a": "Dr. Pepper"
  },
  {
    "q": "How many partners can you obtain in Paper Mario: The Thousand-Year Door?",
    "a": "7"
  },
  {
    "q": "In what year did the anime adaptation of \"March Comes In Like A Lion\" air?",
    "a": "2016"
  },
  {
    "q": "When Gmail first launched, how much storage did it provide for your email?",
    "a": "1GB"
  },
  {
    "q": "In the Lord of the Rings: The Two Towers, where are the party of orcs taking the hobbits?",
    "a": "Isengard"
  },
  {
    "q": "What year did Australia become a federation?",
    "a": "1901"
  },
  {
    "q": "The word \"aprosexia\" means which of the following?",
    "a": "The inability to concentrate on anything"
  },
  {
    "q": "What breed of dog is \"Scooby Doo\"?",
    "a": "Great Dane"
  },
  {
    "q": "Which actor auditioned for the role of Luke Skywalker?",
    "a": "Kurt Russell"
  },
  {
    "q": "Which novel by John Grisham was conceived on a road trip to Florida while thinking about stolen books with his wife?",
    "a": "Camino Island"
  },
  {
    "q": "What Cartoon Network show aired its first episode on November 4th, 2013?",
    "a": "Steven Universe"
  },
  {
    "q": "Which color cannot be produced in Roses, even through genetic alteration?",
    "a": "Blue"
  },
  {
    "q": "In Magic: The Gathering, what was a tribute card to Jamie Wakefield's late wife Marilyn, who loved horses?",
    "a": "Timbermare"
  },
  {
    "q": "Which of Michael Jackson's albums sold the most copies?",
    "a": "Thriller"
  },
  {
    "q": "What is the official language of Brazil?",
    "a": "Portuguese"
  },
  {
    "q": "'The Safety Dance' was the biggest hit single for which Canadian act?",
    "a": "Men Without Hats"
  },
  {
    "q": "What is the standard SI unit for luminous intensity?",
    "a": "Candela"
  },
  {
    "q": "Which of these mythological creatures is said to be half-man and half-horse?",
    "a": "Centaur"
  },
  {
    "q": "What are the smallest blood vessels in the human body?",
    "a": "Capillaries"
  },
  {
    "q": "What is the name of Sid's dog in \"Toy Story\"?",
    "a": "Scud"
  },
  {
    "q": "In any programming language, what is the most common way to iterate through an array?",
    "a": "'For' loops"
  },
  {
    "q": "When was the DVD invented?",
    "a": "1995"
  },
  {
    "q": "Five dollars is worth how many nickels?",
    "a": "100"
  },
  {
    "q": "In the title of the game \"Luigi's Mansion\", what is the only letter to not appear with a pair of eyes in it?",
    "a": "s"
  },
  {
    "q": "How many points did LeBron James score in his first NBA game?",
    "a": "25"
  },
  {
    "q": "Who out of these Team Fortress 2 characters, does not use a Shotgun as a secondary weapon?",
    "a": "Engineer"
  },
  {
    "q": "What war did George Orwell famously volunteer for and nearly died in?",
    "a": "Spanish Civil War"
  },
  {
    "q": "Which movie of film director Stanley Kubrick is known to be an adaptation of a Stephen King novel?",
    "a": "The Shining"
  },
  {
    "q": "How many zeptometres are inside one femtometre?",
    "a": "1,000,000"
  },
  {
    "q": "Which of the following is another name for the \"Poecilotheria Metallica Tarantula\"?",
    "a": "Gooty"
  },
  {
    "q": "What nation produces roughly 40% of the world\u2019s vanilla?",
    "a": "Madagascar"
  },
  {
    "q": "What otherworldly land does Thor come from?",
    "a": "Asgard"
  },
  {
    "q": "Which Pok\u00e9mon can learn the move \"Secret Power\" by leveling up?",
    "a": "Audino"
  },
  {
    "q": "How many French Open's did Bj\u00f6rn Borg win?",
    "a": "6"
  },
  {
    "q": "Due to the Nagoya Resolution, China agreed to allow Taiwan to compete separately in international sporting events under what name?",
    "a": "Chinese Taipei"
  },
  {
    "q": "How does the character Dragowizard, Qinus Axia's from the anime \"Buddyfight\" differ between the Japanese and English dubs?",
    "a": "Different Gender"
  },
  {
    "q": "Directly between the Washington Monument and the Reflecting Pool is a memorial to which war?",
    "a": "World War II"
  },
  {
    "q": "The name of Junko Enoshima's imposter at the beginning of Danganronpa: Trigger Happy Havoc is?",
    "a": "Mukuro Ikusaba"
  },
  {
    "q": "Which water-type Pok\u00e9mon starter was introduced in the 4th generation of the series?",
    "a": "Piplup"
  },
  {
    "q": "What is the scientific name for the Bald Eagle?",
    "a": "Haliaeetus Leucocephalus "
  },
  {
    "q": "In \"Puella Magi Madoka Magica\", what is the first name of Madoka's younger brother?",
    "a": "Tatsuya"
  },
  {
    "q": "Which of these is NOT a song on The Beatles' 1968 self titled album, also known as the White album?",
    "a": "Being For The Benefit Of Mr. Kite!"
  },
  {
    "q": "In the Half-Life universe, the Black Mesa Research Facility is located in which US state?",
    "a": "New Mexico"
  },
  {
    "q": "How many studio albums have the duo Daft Punk released?",
    "a": "4"
  },
  {
    "q": "Who is the star of the AMC series Breaking Bad?",
    "a": "Walter White"
  },
  {
    "q": "Which of these teams has Jaromir Jagr not played for?",
    "a": "New York Islanders"
  },
  {
    "q": "What year did Albrecht D\u00fcrer create the painting \"The Young Hare\"?",
    "a": "1502"
  },
  {
    "q": "Which one of these films did David Lynch direct, but not write?",
    "a": "The Straight Story"
  },
  {
    "q": "What is the name of the poker hand containing three of a kind and a pair?",
    "a": "Full House"
  },
  {
    "q": "Who was the British Prime Minister at the outbreak of the Second World War?",
    "a": "Neville Chamberlain"
  },
  {
    "q": "Which Nirvana album had a naked baby on the cover?",
    "a": "Nevermind"
  },
  {
    "q": "The fictional movie 'Rochelle, Rochelle' features in which sitcom?",
    "a": "Seinfeld"
  },
  {
    "q": "Who played \"Charlie Price\" in the musical \"Kinky Boots\" on Broadway in New York from May 26th - Aug 6th 2017?",
    "a": "Brendon Urie"
  },
  {
    "q": "Which of the following plastic is commonly used for window frames, gutters and drain pipes?",
    "a": "Polyvinylchloride (PVC) "
  },
  {
    "q": "The \"Trail of Tears\" was a result of which United States President's Indian Removal Policy?",
    "a": "Andrew Jackson"
  },
  {
    "q": "In Macbeth, the eyes of what animals were used in the Witches' cauldron?",
    "a": "Newts"
  },
  {
    "q": "In Canadian football, scoring a rouge is worth how many points?",
    "a": "1"
  },
  {
    "q": "Bikini Atoll is in which country?",
    "a": "Marshall Islands"
  },
  {
    "q": "What is the name of Sherlock Holmes's brother?",
    "a": "Mycroft Holmes"
  },
  {
    "q": "What video game company developed the 2004 racing game \"Burnout 3: Takedown\"?",
    "a": "Criterion Games"
  },
  {
    "q": "Which pulp hero made appearances in Hellboy and BPRD comics before getting his own spin-off?",
    "a": "Lobster Johnson"
  },
  {
    "q": "What is the name of the peninsula containing Spain and Portugal?",
    "a": "Iberian Peninsula"
  },
  {
    "q": "What film did James Cameron's Avatar dethrone as the highest-grossing film ever?",
    "a": "Titanic"
  },
  {
    "q": "Australia, Japan, and Southeast Asia are in which ITU Region?",
    "a": "Region 3"
  },
  {
    "q": "Who built the first laser?",
    "a": "Theodore Harold Maiman"
  },
  {
    "q": "What is the name of JoJo's Bizarre Adventure Part 5?",
    "a": "Vento Aureo"
  },
  {
    "q": "Krusty is the guild master of which guild in \"Log Horizon\"?",
    "a": "D. D. D"
  },
  {
    "q": "How many obsidian blocks are required to build a nether portal in Minecraft?",
    "a": "10"
  },
  {
    "q": "What collaborative album was released by Kanye West and Jay-Z in 2011?",
    "a": "Watch the Throne"
  },
  {
    "q": "Which Oceanian nation is known in M\u0101ori as Aotearoa?",
    "a": "New Zealand"
  },
  {
    "q": "In Game of Thrones, what continent lies across the Narrow Sea from Westeros?",
    "a": "Essos"
  },
  {
    "q": "In the \"Harry Potter\" novels, what must a Hogwarts student do to enter the Ravenclaw Common Room?",
    "a": "Answer a riddle"
  },
  {
    "q": "Neptune's greek name was...",
    "a": "Poseidon"
  },
  {
    "q": "In which Shakespearean play will you find the suicide of Ophelia?",
    "a": "Hamlet"
  },
  {
    "q": "What is the first track on Kanye West's 808s & Heartbreak?",
    "a": "Say You Will"
  },
  {
    "q": "Which of these is NOT one of Donald Trump's children?",
    "a": "Julius"
  },
  {
    "q": "In what engine was Titanfall made in?",
    "a": "Source Engine"
  },
  {
    "q": "What was George Michael's chart-topping 1987 debut studio album?",
    "a": "Faith"
  },
  {
    "q": "\"Silhouette\", a song performed by the group 'KANA-BOON' is featured as the sixteenth opening of which anime?",
    "a": "Naruto: Shipp\u016bden"
  },
  {
    "q": "Which one of these superhero teams appears in the Invincible comics?",
    "a": "Guardians of the Globe"
  },
  {
    "q": "How old was the famous King Tutankhamen (Tut) when he died?",
    "a": "19"
  },
  {
    "q": "Which country is the home of the largest Japanese population outside of Japan?",
    "a": "Brazil"
  },
  {
    "q": "British actor David Morrissey stars as which role in \"The Walking Dead\"?",
    "a": "The Governor"
  },
  {
    "q": "Which US state was the first to allow women to vote in 1869?",
    "a": "Wyoming"
  },
  {
    "q": "In \"Hunter x Hunter\", which of the following is NOT a type of Nen aura?",
    "a": "Restoration"
  },
  {
    "q": "In Counter Strike: Global Offensive, what is the code implanted onto the C4 as the Terrorists plant the bomb?",
    "a": "7355608"
  },
  {
    "q": "The Mexican Beer \"Corona\" is what type of beer?",
    "a": "Pale Lager"
  },
  {
    "q": "When did construction of the Suez Canal finish?",
    "a": "1869"
  },
  {
    "q": "What battle was the longest in World War I, lasting approximately 303 days?",
    "a": "Battle of Verdun "
  },
  {
    "q": "Where are Terror Fiends more commonly found in the Nintendo game Miitopia?",
    "a": "New Lumos"
  },
  {
    "q": "Who was featured in the song \"Words\" by Feint? ",
    "a": "Laura Brehm"
  },
  {
    "q": "Which British band won the first edition of the Brit Awards in 1977?",
    "a": "The Beatles"
  },
  {
    "q": "What is the same in Celsius and Fahrenheit?",
    "a": "-40"
  },
  {
    "q": "In what year did the first \"The Walking Dead\" comic come out?",
    "a": "2003"
  },
  {
    "q": "Which musical has won the most Tony awards?",
    "a": "The Producers"
  },
  {
    "q": "The Watergate Scandal occured in what year?",
    "a": "1972"
  },
  {
    "q": "Which of these is not a member of the virtual band Gorillaz?",
    "a": "Phi Cypher"
  },
  {
    "q": "When was Nintendo founded?",
    "a": "September 23rd, 1889"
  },
  {
    "q": "Which of the following was not an actor/actress on the American television show \"Saturday Night Live\" in Season 42?",
    "a": "Tina Fey"
  },
  {
    "q": "On which day did the World Wide Web go online?",
    "a": "December 20, 1990"
  },
  {
    "q": "Which German city is located on the River Isar?",
    "a": "Munich"
  },
  {
    "q": "What is the name of the robot in the 1951 science fiction film classic 'The Day the Earth Stood Still'?",
    "a": "Gort"
  },
  {
    "q": "Which species of Brown Bear is not extinct?",
    "a": "Syrian Brown Bear"
  },
  {
    "q": "In the Magic: The Gathering universe,  the Antiquities, Ice Age, and Alliances expansions take place on which continent?",
    "a": "Terisiare"
  },
  {
    "q": "Velma Kelly and Roxie Hart are the protagonists of which Oscar winning movie?",
    "a": "Chicago"
  },
  {
    "q": "In the show \"Dragonball Z\", what is the name of Cell's most powerful attack?",
    "a": "Solar Kamehameha"
  },
  {
    "q": "This field is sometimes known as \u201cThe Dismal Science.\u201d",
    "a": "Economics"
  },
  {
    "q": "Which Batman sidekick is the son of Talia al Ghul?",
    "a": "Damian Wayne"
  },
  {
    "q": "Which car manufacturer created the \"Aventador\"?",
    "a": "Lamborghini"
  },
  {
    "q": "The computer OEM manufacturer Clevo, known for its Sager notebook line, is based in which country?",
    "a": "Taiwan"
  },
  {
    "q": "Who was Firestorm's rival during the original run of UK Robot Wars?",
    "a": "Panic Attack"
  },
  {
    "q": "Which popular rock band has a one-armed drummer?",
    "a": "Def Leppard"
  },
  {
    "q": "The original mascot of the popular Nintendo game, \"Splatoon\" was going to be...",
    "a": "Mario"
  },
  {
    "q": "Laserjet and inkjet printers are both examples of what type of printer?",
    "a": "Non-impact printer"
  },
  {
    "q": "This weapon in Counter-Strike: Global Offensive does not exist in real life.",
    "a": "M4A4"
  },
  {
    "q": "Named after the mallow flower, mauve is a shade of what?",
    "a": "Purple"
  },
  {
    "q": "Which of the following actors has only been in a Quentin Tarantino directed film once?",
    "a": "John Travolta"
  },
  {
    "q": "Which of the following Call of Duty games was a PS3 launch title?",
    "a": "Call of Duty 3"
  },
  {
    "q": "What is the name of the first boss the player encounters in the 2017 game, \"Little Nightmares\"?",
    "a": "The Janitor"
  },
  {
    "q": "What was the first movie to ever use a Wilhelm Scream?",
    "a": "Distant Drums"
  },
  {
    "q": "The character Plum from \"No Game No Life\" is of what race?",
    "a": "Dhampir"
  },
  {
    "q": "What was Bank of America originally established as?",
    "a": "Bank of Italy"
  }
];
