// Las dos listas de la web: gráficas y juegos. Para añadir algo, basta con escribir una línea aquí.

// GRÁFICAS
// - nombre: como la llama la gente.
// - modelo: como aparece en la tabla de potencia.mjs.
// - steam: con qué nombre exacto la llama Steam. Algunas tienen más de uno.
// Elegidas entre las que más declaran los jugadores en opiniones recientes, dando sitio a las veteranas.
const nvidia = (n) => [`NVIDIA GeForce ${n}`];
const amd = (n) => [`AMD Radeon ${n}`];
export const GRAFICAS = [
  // NVIDIA de sobremesa, de la más antigua a la más nueva
  { id: "gtx-1050-ti", nombre: "GTX 1050 Ti", modelo: "1050 ti", steam: nvidia("GTX 1050 Ti") },
  { id: "gtx-1060", nombre: "GTX 1060 6 GB", modelo: "1060", steam: nvidia("GTX 1060 6GB") },
  { id: "gtx-1070", nombre: "GTX 1070", modelo: "1070", steam: nvidia("GTX 1070") },
  { id: "gtx-1080", nombre: "GTX 1080", modelo: "1080", steam: nvidia("GTX 1080") },
  { id: "gtx-1080-ti", nombre: "GTX 1080 Ti", modelo: "1080 ti", steam: nvidia("GTX 1080 Ti") },
  { id: "gtx-1650", nombre: "GTX 1650", modelo: "1650", steam: nvidia("GTX 1650") },
  { id: "gtx-1660-super", nombre: "GTX 1660 Super", modelo: "1660 super", steam: nvidia("GTX 1660 SUPER") },
  { id: "rtx-2060", nombre: "RTX 2060", modelo: "2060", steam: nvidia("RTX 2060") },
  { id: "rtx-2070-super", nombre: "RTX 2070 Super", modelo: "2070 super", steam: nvidia("RTX 2070 SUPER") },
  { id: "rtx-3050", nombre: "RTX 3050", modelo: "3050", steam: nvidia("RTX 3050") },
  { id: "rtx-3060", nombre: "RTX 3060", modelo: "3060", steam: nvidia("RTX 3060") },
  { id: "rtx-3060-ti", nombre: "RTX 3060 Ti", modelo: "3060 ti", steam: nvidia("RTX 3060 Ti") },
  { id: "rtx-3070", nombre: "RTX 3070", modelo: "3070", steam: nvidia("RTX 3070") },
  { id: "rtx-3080", nombre: "RTX 3080", modelo: "3080", steam: nvidia("RTX 3080") },
  { id: "rtx-4060", nombre: "RTX 4060", modelo: "4060", steam: nvidia("RTX 4060") },
  { id: "rtx-4060-ti", nombre: "RTX 4060 Ti", modelo: "4060 ti", steam: nvidia("RTX 4060 Ti") },
  { id: "rtx-4070", nombre: "RTX 4070", modelo: "4070", steam: nvidia("RTX 4070") },
  { id: "rtx-4070-super", nombre: "RTX 4070 Super", modelo: "4070 super", steam: nvidia("RTX 4070 SUPER") },
  { id: "rtx-4080-super", nombre: "RTX 4080 Super", modelo: "4080 super", steam: nvidia("RTX 4080 SUPER") },
  { id: "rtx-4090", nombre: "RTX 4090", modelo: "4090", steam: nvidia("RTX 4090") },
  { id: "rtx-5060", nombre: "RTX 5060", modelo: "5060", steam: nvidia("RTX 5060") },
  { id: "rtx-5060-ti", nombre: "RTX 5060 Ti", modelo: "5060 ti", steam: nvidia("RTX 5060 Ti") },
  { id: "rtx-5070", nombre: "RTX 5070", modelo: "5070", steam: nvidia("RTX 5070") },
  { id: "rtx-5070-ti", nombre: "RTX 5070 Ti", modelo: "5070 ti", steam: nvidia("RTX 5070 Ti") },
  { id: "rtx-5080", nombre: "RTX 5080", modelo: "5080", steam: nvidia("RTX 5080") },
  { id: "rtx-5090", nombre: "RTX 5090", modelo: "5090", steam: nvidia("RTX 5090") },
  // NVIDIA de portátil: se llaman casi igual, pero rinden menos. Por eso van aparte.
  { id: "rtx-3050-portatil", nombre: "RTX 3050 portátil", modelo: "3050 portatil", steam: [...nvidia("RTX 3050 Laptop GPU"), ...nvidia("RTX 3050 6GB Laptop GPU")] },
  { id: "rtx-3060-portatil", nombre: "RTX 3060 portátil", modelo: "3060 portatil", steam: nvidia("RTX 3060 Laptop GPU") },
  { id: "rtx-4050-portatil", nombre: "RTX 4050 portátil", modelo: "4050 portatil", steam: nvidia("RTX 4050 Laptop GPU") },
  { id: "rtx-4060-portatil", nombre: "RTX 4060 portátil", modelo: "4060 portatil", steam: nvidia("RTX 4060 Laptop GPU") },
  { id: "rtx-4070-portatil", nombre: "RTX 4070 portátil", modelo: "4070 portatil", steam: nvidia("RTX 4070 Laptop GPU") },
  { id: "rtx-5050-portatil", nombre: "RTX 5050 portátil", modelo: "5050 portatil", steam: nvidia("RTX 5050 Laptop GPU") },
  { id: "rtx-5060-portatil", nombre: "RTX 5060 portátil", modelo: "5060 portatil", steam: nvidia("RTX 5060 Laptop GPU") },
  { id: "rtx-5070-portatil", nombre: "RTX 5070 portátil", modelo: "5070 portatil", steam: nvidia("RTX 5070 Laptop GPU") },
  // AMD de sobremesa
  { id: "rx-570", nombre: "RX 570", modelo: "rx 570", steam: ["Radeon RX 570 Series"] },
  { id: "rx-580", nombre: "RX 580", modelo: "rx 580", steam: ["Radeon RX 580 Series", "AMD Radeon RX 580 2048SP"] },
  { id: "rx-5700-xt", nombre: "RX 5700 XT", modelo: "rx 5700 xt", steam: amd("RX 5700 XT") },
  { id: "rx-6600", nombre: "RX 6600", modelo: "rx 6600", steam: amd("RX 6600") },
  { id: "rx-6700-xt", nombre: "RX 6700 XT", modelo: "rx 6700 xt", steam: amd("RX 6700 XT") },
  { id: "rx-6800-xt", nombre: "RX 6800 XT", modelo: "rx 6800 xt", steam: amd("RX 6800 XT") },
  { id: "rx-7600", nombre: "RX 7600", modelo: "rx 7600", steam: amd("RX 7600") },
  { id: "rx-7800-xt", nombre: "RX 7800 XT", modelo: "rx 7800 xt", steam: [...amd("RX 7800 XT"), "AMD  Radeon RX 7800 XT"] },
  { id: "rx-7900-xt", nombre: "RX 7900 XT", modelo: "rx 7900 xt", steam: amd("RX 7900 XT") },
  { id: "rx-7900-xtx", nombre: "RX 7900 XTX", modelo: "rx 7900 xtx", steam: amd("RX 7900 XTX") },
  { id: "rx-9060-xt", nombre: "RX 9060 XT", modelo: "rx 9060 xt", steam: amd("RX 9060 XT") },
  { id: "rx-9070", nombre: "RX 9070", modelo: "rx 9070", steam: amd("RX 9070") },
  { id: "rx-9070-xt", nombre: "RX 9070 XT", modelo: "rx 9070 xt", steam: amd("RX 9070 XT") },
];

// JUEGOS: el número con el que Steam identifica cada uno. El nombre bueno se lo pedimos a Steam;
// el que va al lado es solo para que nos entendamos al leer esta lista.
// Son los más jugados y los que más exigen a la gráfica.
export const JUEGOS = [
  1091500, // Cyberpunk 2077
  2246340, // Monster Hunter Wilds
  553850, // Helldivers 2
  1245620, // Elden Ring
  1086940, // Baldur's Gate 3
  3240220, // GTA V Enhanced
  1174180, // Red Dead Redemption 2
  990080, // Hogwarts Legacy
  2807960, // Battlefield 6
  1144200, // Ready or Not
  2694490, // Path of Exile 2
  1172470, // Apex Legends
  730, // Counter-Strike 2
  578080, // PUBG
  2767030, // Marvel Rivals
  359550, // Rainbow Six Siege
  1030300, // Hollow Knight: Silksong
  1145350, // Hades II
  292030, // The Witcher 3
  2358720, // Black Myth: Wukong
  1903340, // Clair Obscur: Expedition 33
  2050650, // Resident Evil 4
  1888930, // The Last of Us Parte I
  2651280, // Spider-Man 2
  949230, // Cities: Skylines II
  1716740, // Starfield
  1551360, // Forza Horizon 5
  1643320, // Stalker 2
  2623190, // Oblivion Remastered
  3764200, // Resident Evil Requiem
  // Añadidos el 30 de diciembre de 2026
  2483190, // Forza Horizon 6
  3321460, // Crimson Desert
  4115450, // Phantom Blade Zero
  4080220, // EA Sports FC 27
  1808500, // ARC Raiders
  1938090, // Call of Duty
  1867240, // Wardogs
  1623730, // Palworld
  252490, // Rust
  570, // Dota 2
  381210, // Dead by Daylight
  2357570, // Overwatch
  230410, // Warframe
  236390, // War Thunder
  2507950, // Delta Force
  2073620, // Arena Breakout: Infinite
  3932890, // Escape from Tarkov
  3513350, // Wuthering Waves
  271590, // GTA V Legacy
  252950, // Rocket League
  1222670, // Los Sims 4
  489830, // Skyrim Special Edition
  227300, // Euro Truck Simulator 2
  284160, // BeamNG.drive
  892970, // Valheim
  221100, // DayZ
  1326470, // Sons of the Forest
  2399830, // ARK: Survival Ascended
  1142710, // Total War: Warhammer III
  1426210, // It Takes Two
  2001120, // Split Fiction
  739630, // Phasmophobia
  2183900, // Space Marine 2
  2622380, // Elden Ring Nightreign
  594650, // Hunt: Showdown 1896
  1203620, // Enshrouded
  261550, // Bannerlord
  1364780, // Street Fighter 6
  2300320, // Farming Simulator 25
  289070, // Civilization VI
  1295660, // Civilization VII
  2124490, // Silent Hill 2
  2947440, // Silent Hill f
  1771300, // Kingdom Come: Deliverance II
  1845910, // Dragon Age: The Veilguard
  1817070, // Spider-Man Remastered
  2322010, // God of War Ragnarök
  1593500, // God of War
  1240440, // Halo Infinite
  870780, // Control
  2215430, // Ghost of Tsushima
  2677660, // Indiana Jones y el Gran Círculo
  2840770, // Avatar: Frontiers of Pandora
  2420110, // Horizon Forbidden West
  582010, // Monster Hunter: World
  2054970, // Dragon's Dogma 2
  2208920, // Assassin's Creed Valhalla
  812140, // Assassin's Creed Odyssey
  3159330, // Assassin's Creed Shadows
  814380, // Sekiro
  1778820, // Tekken 8
  1196590, // Resident Evil Village
  2909400, // Final Fantasy VII Rebirth
  1085660, // Destiny 2
  526870, // Satisfactory
  3017860, // DOOM: The Dark Ages
  3489700, // Stellar Blade
  275850, // No Man's Sky
  534380, // Dying Light 2
  1774580, // Star Wars Jedi: Survivor
  1361210, // Warhammer 40,000: Darktide
  // Ampliación: los más populares del catálogo de Steam que exigen algo a la gráfica
  1250410, // Microsoft Flight Simulator (2020) 40th Anniversary Edition
  2537590, // Microsoft Flight Simulator 2024
  2406770, // Bodycam
  1172710, // Dune: Awakening
  3768760, // 007 First Light
  2668510, // Red Dead Redemption
  2958130, // Jurassic World Evolution 3
  39210, // FINAL FANTASY XIV Online
  1149460, // ICARUS
  1407200, // World of Tanks
  2288340, // ACE COMBAT 8: WINGS OF THEVE
  1172620, // Sea of Thieves: 2026 Edition
  1462040, // FINAL FANTASY VII REMAKE INTERGRADE
  3059520, // F1 25
  3564740, // Where Winds Meet
  3751260, // The Blood of Dawnwalker
  3751950, // Assassin's Creed Black Flag Resynced
  1285190, // Borderlands 4
  1962663, // Call of Duty: Warzone
  3357650, // PRAGMATA
  1466860, // Age of Empires IV: Anniversary Edition
  2186680, // Warhammer 40,000: Rogue Trader
  1665460, // eFootball
  3527290, // PEAK
  1282100, // REMNANT II
  1962700, // Subnautica 2
  2584270, // Mortal Shell II
  3219030, // Planet Zoo 2
  2344520, // Diablo IV
  518790, // theHunter: Call of the Wild
  4078430, // STAR WARS: Galactic Racer
  3058630, // Assetto Corsa EVO
  3156770, // Witchfire
  668580, // Atomic Heart
  3010850, // Gears of War: E-Day
  2531310, // The Last of Us Parte II Remastered
  1888160, // ARMORED CORE VI FIRES OF RUBICON
  1222140, // Detroit: Become Human
  3008130, // Dying Light: The Beast
  1547000, // Grand Theft Auto: San Andreas – The Definitive Edition
  1659040, // HITMAN World of Assassination
  2399420, // Le Mans Ultimate
  1151340, // Fallout 76
  3274580, // Anno 117: Pax Romana
  2139460, // Once Human
  4162040, // Zenless Zone Zero
  306130, // The Elder Scrolls Online
  377160, // Fallout 4
  2456740, // inZOI
  1790600, // DRAGON BALL: Sparking! ZERO
  3280350, // DEATH STRANDING 2: ON THE BEACH
  3669870, // CONTROL Resonant
  1374490, // RuneScape: Dragonwilds
  2661300, // Grounded 2
  244210, // Assetto Corsa
  2842040, // Star Wars Outlaws
  3450310, // Europa Universalis V
  376210, // The Isle
  1371980, // No Rest for the Wicked
  3065800, // Marathon
  1627720, // Lies of P
  346110, // ARK: Survival Evolved
  962130, // Grounded
  251570, // 7 Days to Die
  976730, // Halo: The Master Chief Collection
  2638890, // Onimusha: Way of the Sword
  2215200, // LEGO Batman: El Legado del Caballero Oscuro
  1693980, // Dead Space
  1874880, // Arma Reforger
  1284190, // The Planet Crafter
  1297900, // Gothic 1 Remake
  1659420, // UNCHARTED: Colección Legado de los Ladrones
  1943950, // Escape the Backrooms
  1272080, // PAYDAY 3
  2221490, // Tom Clancy’s The Division 2
  524220, // NieR:Automata
  1363080, // Manor Lords
  1954200, // Kena: Bridge of Spirits
  1817190, // Marvel’s Spider-Man: Miles Morales
  1895880, // Ratchet & Clank: Una dimensión aparte
  368260, // Marvel's Midnight Suns
  3917090, // Assetto Corsa Rally
  1465360, // SnowRunner
  3493540, // Transport Fever 3
  1677280, // Company of Heroes 3
  2073850, // THE FINALS
  1446780, // MONSTER HUNTER RISE
  1190000, // Car Mechanic Simulator 2021
  223750, // DCS World Steam Edition
  440900, // Conan Exiles Enhanced
  582160, // Assassin's Creed Origins
  881020, // Granblue Fantasy: Relink
  2688950, // Planet Coaster 2
  427410, // Abiotic Factor
  239140, // Dying Light
  805550, // Assetto Corsa Competizione
  1172380, // STAR WARS Jedi: La Orden caída
  2417610, // METAL GEAR SOLID Δ: SNAKE EATER
  2074920, // The First Descendant
  3681010, // Nioh 3
  1620730, // Hell is Us
  750920, // Shadow of the Tomb Raider: Definitive Edition
  1238840, // Battlefield 1
  2072450, // Like a Dragon: Infinite Wealth
  1332010, // Stray
  2515020, // FINAL FANTASY XVI
  3595270, // Call of Duty: Modern Warfare III
  1328670, // Mass Effect Legendary Edition
  997010, // Police Simulator: Patrol Officers
  699130, // World War Z
  1812450, // Bellwright
  1167630, // Teardown
  208650, // Batman: Arkham Knight
  883710, // Resident Evil 2
  2479810, // Gray Zone Warfare
  548430, // Deep Rock Galactic
  3595230, // Call of Duty: Modern Warfare II
  2138720, // REMATCH
  393380, // Squad
  1449110, // The Outer Worlds 2
  782330, // DOOM Eternal
  2567870, // Chained Together
  1601580, // Frostpunk 2
  391220, // Rise of the Tomb Raider
  412020, // Metro Exodus
  952060, // Resident Evil 3
  304390, // FOR HONOR
  2627260, // NINJA GAIDEN 4
  2698940, // The Crew Motorfest
  916440, // Anno 1800
  374320, // DARK SOULS III
  1850570, // DEATH STRANDING DIRECTOR'S CUT
  552520, // Far Cry 5
  397540, // Borderlands 3
  1237970, // Titanfall 2
  2101960, // Cronos: The New Dawn
  1151640, // Horizon Zero Dawn Complete Edition
  1604030, // V Rising
  1601570, // The Alters
  356190, // Middle-earth: Shadow of War
  379430, // Kingdom Come: Deliverance
  2290180, // Riders Republic
  1971870, // Mortal Kombat 1
  1238810, // Battlefield V
  107410, // Arma 3
  1631270, // StarRupture
  690790, // DiRT Rally 2.0
  3035570, // Assassin's Creed Mirage
  305620, // The Long Dark
  2429640, // Throne and Liberty
  1248130, // Farming Simulator 22
  2670630, // Supermarket Simulator
  2384580, // DYNASTY WARRIORS: ORIGINS
  2014780, // X-Plane 12
  1133870, // Space Engineers 2
  2713000, // Resonance: A Plague Tale Legacy
  703080, // Planet Zoo
  2806050, // Halo: Campaign Evolved
  920210, // LEGO Star Wars: La Saga Skywalker
  2104890, // RoadCraft
  1237950, // STAR WARS Battlefront II
  1501750, // Lords of the Fallen
  747660, // Five Nights at Freddy's: Security Breach
  934700, // Dead Island 2
  2457220, // Avowed
  368500, // Assassin's Creed Syndicate
  2680010, // The First Berserker: Khazan
  3164330, // Infinity Nikki
  2231380, // Tom Clancy's Ghost Recon Breakpoint
  289650, // Assassin's Creed Unity
  1846380, // Need for Speed Unbound
  686810, // Hell Let Loose
  1941540, // Mafia: El Viejo Continente
  601150, // Devil May Cry 5
  851850, // DRAGON BALL Z: KAKAROT
  2369390, // Far Cry 6
  513710, // SCUM
  2561580, // Horizon Zero Dawn remasterizado
  244850, // Space Engineers
  379720, // DOOM
  2168680, // Nuclear Option
  287700, // METAL GEAR SOLID V: THE PHANTOM PAIN
  460930, // Tom Clancy's Ghost Recon Wildlands
  1824220, // Chivalry 2
  1817230, // Hi-Fi RUSH
  1849250, // EA SPORTS WRC
  268500, // XCOM 2
  203160, // Tomb Raider Game of the Year
  1114150, // CarX Street
  3079210, // Hell Let Loose: Vietnam
  848450, // Subnautica: Below Zero
  264710, // Subnautica
  976310, // Mortal Kombat 11
  924970, // Back 4 Blood
  298110, // Far Cry 4
  899770, // Last Epoch
  493520, // GTFO
  1182900, // A Plague Tale: Requiem
  2440510, // Forza Motorsport
  359320, // Elite Dangerous
  480490, // Prey
  1030840, // Mafia: Edición Definitiva
  362890, // Black Mesa
  1544020, // The Callisto Protocol
  1088850, // Marvel's Guardians of the Galaxy
  447040, // Watch_Dogs 2
  1517290, // Battlefield 2042
  2461850, // Hellblade II: Senua’s Saga
  502500, // ACE COMBAT 7: SKIES UNKNOWN
  1097840, // Gears 5
  1458140, // Pacific Drive
  2277560, // WUCHANG: Fallen Feathers
  386180, // Crossout Remastered
  2051620, // Enlisted
  389730, // TEKKEN 7
  1238860, // Battlefield 4
  612880, // Wolfenstein II: The New Colossus
  476600, // Call of Duty: WWII
  1985810, // Call of Duty: Black Ops Cold War
  4384550, // Call of Duty: Black Ops 6
  4435490, // Call of Duty: Modern Warfare 4
  3028330, // Battlefield REDSEC
  311210, // Call of Duty: Black Ops III
  1934680, // Age of Mythology: Retold
  779340, // Total War: THREE KINGDOMS
  813780, // Age of Empires II: Definitive Edition
  1158310, // Crusader Kings III
  281990, // Stellaris
  3241660, // R.E.P.O.
  3164500, // Schedule I
  270880, // American Truck Simulator
  1129580, // Medieval Dynasty
  1966720, // Lethal Company
  438100, // VRChat
  12210, // Grand Theft Auto IV: The Complete Edition
  // Ligeros pero muy jugados: los mueve casi cualquier gráfica, y la gente también los busca
  413150, // Stardew Valley
  105600, // Terraria
  367520, // Hollow Knight
  945360, // Among Us
  294100, // RimWorld
  108600, // Project Zomboid
  427520, // Factorio
  550, // Left 4 Dead 2
  440, // Team Fortress 2
  4000, // Garry's Mod
  322330, // Don't Starve Together
  1145360, // Hades
  250900, // The Binding of Isaac: Rebirth
  218620, // PAYDAY 2
  620, // Portal 2
  // Segunda ampliación, hasta 1.000: populares en Steam, sin apuestas ni contenido sexual
  1203220, // NARAKA: BLADEPOINT
  4262460, // ROB RUN
  2868840, // Slay the Spire 2
  648800, // Raft
  394360, // Hearts of Iron IV
  1599340, // Lost Ark
  552990, // World of Warships
  242760, // The Forest
  255710, // Cities: Skylines
  632360, // Risk of Rain 2
  361420, // ASTRONEER
  268910, // Cuphead
  1868140, // DAVE THE DIVER
  1973530, // Limbus Company
  1313140, // Cult of the Lamb
  2592160, // Dispatch
  435150, // Divinity: Original Sin 2 - Definitive Edition
  4001890, // How to Fish
  1304930, // The Outlast Trials
  753640, // Outer Wilds
  1818450, // STALZONE
  8870, // BioShock Infinite
  433340, // Slime Rancher
  444200, // World of Tanks Blitz
  1671210, // DELTARUNE
  1721470, // Poppy Playtime
  291550, // Brawlhalla
  1449850, // Yu-Gi-Oh! Master Duel
  1092790, // Inscryption
  632470, // Disco Elysium - The Final Cut
  1229490, // ULTRAKILL
  582660, // Black Desert
  1259420, // Days Gone
  477160, // Human Fall Flat
  761890, // Albion Online
  766570, // Russian Fishing 4
  3393110, // AION 2
  1049590, // Eternal Return
  1687950, // Persona 5 Royal
  1942280, // Brotato
  728880, // Overcooked! 2
  1478500, // Big Walk
  1286830, // STAR WARS: The Old Republic
  686060, // Mewgenics
  236850, // Europa Universalis IV
  546560, // Half-Life: Alyx
  219990, // Grim Dawn
  418370, // Resident Evil 7 Biohazard
  1794680, // Vampire Survivors
  3949040, // RV There Yet?
  1222700, // A Way Out
  588650, // Dead Cells
  594570, // Total War: WARHAMMER II
  457140, // Oxygen Not Included
  1222680, // Need for Speed Heat
  960090, // Bloons TD 6
  570940, // DARK SOULS: REMASTERED
  3405340, // Megabonk
  714010, // Aimlabs
  2161700, // Persona 3 Reload
  2349820, // Hero's Land
  239030, // Papers, Please
  322170, // Geometry Dash
  391540, // Undertale
  4348910, // Probably Stolen - Cyberpunk Shopkeeper Sim
  1366540, // Dyson Sphere Program
  220200, // Kerbal Space Program
  4126040, // Aniimo
  238960, // Path of Exile
  646570, // Slay the Spire
  1260320, // Party Animals
  529340, // Victoria 3
  504230, // Celeste
  4019220, // Dressmaker
  602960, // Barotrauma
  620980, // Beat Saber
  22380, // Fallout: New Vegas
  214950, // Total War: ROME II - Emperor Edition
  1657630, // Slime Rancher 2
  835570, // Conqueror's Blade
  1217060, // Gunfire Reborn
  3070070, // TCG Card Shop Simulator
  1809540, // Nine Sols
  1562430, // DREDGE
  400750, // Call to Arms - Gates of Hell: Ostfront
  2141910, // Magic: The Gathering Arena
  1621690, // Core Keeper
  262060, // Darkest Dungeon
  613100, // House Flipper
  1062090, // Timberborn
  238320, // Outlast
  1466060, // Tainted Grail: The Fall of Avalon
  1336490, // Against the Storm
  380600, // Fishing Planet
  3124540, // Far Far West
  629730, // Blade and Sorcery
  108710, // Alan Wake
  774361, // Blasphemous
  960170, // DJMAX RESPECT V
  211500, // RaceRoom Racing Experience
  3041230, // Windrose
  49520, // Borderlands 2
  1384160, // GUILTY GEAR -STRIVE-
  286160, // Tabletop Simulator
  3678970, // TBH: Task Bar Hero
  454650, // DRAGON BALL XENOVERSE 2
  2000950, // Call of Duty: Modern Warfare
  1150690, // OMORI
  2142790, // Fields of Mistria
  220, // Half-Life 2
  1527950, // Wartales
  1057090, // Ori and the Will of the Wisps
  2075800, // STAR WARS Zero Company
  767560, // War Robots
  304050, // Trove
  880940, // Pummel Party
  544810, // KARDS - El juego de cartas de la Segunda Guerra Mundial
  505460, // Foxhole
  625960, // Stoneshard
  787480, // Phoenix Wright: Ace Attorney Trilogy
  285900, // Gang Beasts
  815370, // Green Hell
  535930, // Two Point Hospital
  2231450, // Pizza Tower
  1113000, // Persona 4 Golden
  323190, // Frostpunk
  637650, // FINAL FANTASY XV WINDOWS EDITION
  201810, // Wolfenstein: The New Order
  17390, // SPORE
  400, // Portal
  617290, // Remnant: From the Ashes
  508440, // Totally Accurate Battle Simulator
  1449690, // The Walking Dead: The Telltale Definitive Series
  1206560, // WorldBox - God Simulator
  1184370, // Pathfinder: Wrath of the Righteous - Enhanced Edition
  8500, // EVE Online
  214490, // Alien: Isolation
  387990, // Scrap Mechanic
  364360, // Total War: WARHAMMER
  1401590, // Disney Dreamlight Valley
  2141730, // Backrooms: Escape Together
  1290000, // PowerWash Simulator
  1799840, // Queen's Domain
  213670, // South Park: The Stick of Truth
  7670, // BioShock (2007)
  233860, // Kenshi
  5335510, // Moon Sweepers
  1256670, // Library Of Ruina
  2062430, // BALL x PIT
  641990, // The Escapists 2
  488790, // South Park: The Fractured But Whole
  2527500, // MiSide
  1284210, // Guild Wars 2
  414700, // Outlast 2
  500, // Left 4 Dead
  568220, // Lobotomy Corporation | Monster Management Simulation
  233450, // Prison Architect
  1989270, // Slay the Princess — The Pristine Cut
  8930, // Sid Meier's Civilization V
  392160, // X4: Foundations
  1588550, // Cairn
  47890, // The Sims 3
  881100, // Noita
  325610, // Total War: ATTILA
  1533390, // Gorilla Tag
  420530, // OneShot
  678950, // DRAGON BALL FighterZ
  1607250, // MY HERO ULTRA RUMBLE
  2707930, // Palia
  221040, // Resident Evil 6
  3180070, // No, I'm not a Human
  431240, // Golf With Your Friends
  335300, // DARK SOULS II: Scholar of the First Sin
  204100, // Max Payne 3
  349040, // NARUTO SHIPPUDEN: Ultimate Ninja STORM 4
  10090, // Call of Duty: World at War
  571740, // Golf It!
  1922560, // Plants vs. Zombies Garden Warfare 2: Edición Deluxe
  70, // Half-Life
  202970, // Call of Duty: Black Ops II
  644930, // They Are Billions
  1637320, // Dome Keeper
  2881650, // Content Warning
  386940, // Ultimate Chicken Horse
  635260, // CarX Drift Racing Online
  1274570, // DEVOUR
  21690, // Resident Evil 5
  2784470, // 9 Kings
  933110, // Age of Empires III: Definitive Edition
  784150, // Workers & Resources: Soviet Republic
  312520, // Rain World
  3812600, // ReStory: Chill Electronics Repairs
  1262350, // SIGNALIS
  985810, // GrandChase
  3679080, // The Seven Deadly Sins: Origin
  1876890, // Wandering Sword
  2437170, // SMITE 2
  2679460, // Metaphor: ReFantazio
  552500, // Warhammer: Vermintide 2
  2584990, // Shadowverse: Worlds Beyond
  1040200, // Crime Scene Cleaner
  4197610, // Librarian: Tidy Up the Arcane Library!
  2321470, // Deep Rock Galactic: Survivor
  3105440, // Heroes of Might and Magic: Olden Era
  216150, // MapleStory
  413420, // Danganronpa 2: Goodbye Despair
  1029690, // Sniper Elite 5
  1044720, // Farthest Frontier
  373420, // Divinity: Original Sin - Enhanced Edition
  10, // Counter-Strike
  205100, // Dishonored
  588430, // Fallout Shelter
  1235140, // Yakuza: Like a Dragon
  1703340, // The Stanley Parable: Ultra Deluxe
  960990, // Beyond: Two Souls
  1940340, // Darkest Dungeon II
  1669000, // Age of Wonders 4
  495420, // State of Decay 2: Juggernaut Edition
  33230, // Assassin's Creed 2
  220240, // Far Cry 3
  424840, // Little Nightmares
  655500, // MX Bikes
  47780, // Dead Space 2
  2272360, // Warhammer 40,000: Dawn of War IV
  1974050, // Torchlight: Infinite
  2397300, // Half Sword
  690830, // Foundation
  249130, // LEGO Marvel Super Heroes
  1604270, // Broken Arrow
  4025700, // Heartopia
  254700, // Resident Evil 4 (2005)
  20920, // The Witcher 2: Assassins of Kings Enhanced Edition
  1190970, // House Flipper 2
  2114740, // Blasphemous 2
  219740, // Don't Starve
  261570, // Ori and the Blind Forest
  1931770, // Chants of Sennaar
  110800, // L.A. Noire
  1118520, // Paralives
  996580, // Spyro Reignited Trilogy
  573090, // Stormworks: Build and Rescue
  683320, // GRIS
  1017180, // The Long Drive
  585420, // Trailmakers
  12200, // Bully: Scholarship Edition
  2416450, // MOUSE: P.I. For Hire
  2198150, // Tiny Glade
  307690, // Sleeping Dogs: Definitive Edition
  2129530, // REANIMAL
  42700, // Call of Duty: Black Ops
  246620, // Plague Inc: Evolved
  1984270, // Digimon Story Time Stranger
  1135690, // Unpacking
  24200, // DC Universe Online
  824270, // KovaaK's
  701160, // Kingdom Two Crowns
  646910, // The Crew 2
  282070, // This War of Mine
  860510, // Little Nightmares II
  1154030, // Titan Quest II
  501300, // What Remains of Edith Finch
  2950790, // IRON NEST: Heavy Turret Simulator
  1569580, // Blue Prince
  1158160, // Coral Island
  24010, // Train Simulator Classic
  359870, // FINAL FANTASY X/X-2 HD Remaster
  287390, // METRO Last Light Redux
  392110, // ENDLESS Space 2
  3590, // Plants vs. Zombies GOTY Edition
  2524890, // Pixel Gun 3D: PC Edition
  365360, // Battle Brothers
  231430, // Company of Heroes 2
  312660, // Sniper Elite 4
  1782120, // ZERO Sievert
  972660, // Spiritfarer: Edición Farewell
  209000, // Batman: Arkham Origins
  3722330, // Shift At Midnight
  1030830, // Mafia II: Edición Definitiva
  371660, // Far Cry Primal
  235460, // METAL GEAR RISING: REVENGEANCE
  1761390, // Hatsune Miku: Project DIVA Mega Mix+
  1997040, // MARVEL SNAP
  10180, // Call of Duty: Modern Warfare 2 (2009)
  633230, // NARUTO TO BORUTO: SHINOBI STRIKER
  1672970, // Minecraft Dungeons
  975370, // Dwarf Fortress
  19680, // Alice: Madness Returns
  4358690, // Graveyard Keeper 2
  413410, // Danganronpa: Trigger Happy Havoc
  2486820, // Sonic Racing: CrossWorlds
  736260, // Baba Is You
  752590, // A Plague Tale: Innocence
  1066890, // Automobilista 2
  9900, // Star Trek Online
  304240, // Resident Evil
  2273430, // BlazBlue Entropy Effect
  4570720, // DragonSword : Awakening
  311690, // Enter the Gungeon
  2552430, // KINGDOM HEARTS -HD 1.5+2.5 ReMIX-
  516750, // My Summer Car
  3061570, // Persona5: The Phantom X
  1237320, // Sonic Frontiers
  3404260, // Dead as Disco
  244450, // Men of War: Assault Squad 2
  2138710, // Sifu
  292730, // Call of Duty: Infinite Warfare
  1372110, // JoJo's Bizarre Adventure: All-Star Battle R
  784080, // MechWarrior 5: Mercenaries
  1783560, // The Last Caretaker
  2625420, // Drive Beyond Horizons
  2799860, // INAZUMA ELEVEN: Heroes' Victory Road
  2239150, // Thronefall
  3199170, // Blood Strike
  1465460, // Infection Free Zone
  1369630, // ENDER LILIES: Quietus of the Knights
  48700, // Mount & Blade: Warband
  1113560, // NieR Replicant ver.1.22474487139...
  2426960, // Summoners' War: Sky Arena
  2475490, // Mouthwashing
  1262560, // Need for Speed Most Wanted
  360430, // Mafia III: Edición Definitiva
  109600, // Neverwinter
  1238060, // Dead Space 3
  22370, // Fallout 3: Game of the Year Edition
  286690, // METRO 2033 Redux
  2325290, // Sky: Niños de la Luz
  960910, // Heavy Rain
  4231820, // Castlevania: Belmont's Curse
  1574820, // Until Then
  292000, // No More Room in Hell 2
  1210320, // Potion Craft: Alchemist Simulator
  813230, // ANIMAL WELL
  1592190, // BONELAB
  225540, // Just Cause 3
  731490, // Crash Bandicoot N. Sane Trilogy
  2605790, // Deep Rock Galactic: Rogue Core
  740130, // Tales of ARISE
  2057760, // Esoteric Ebb
  1118200, // People Playground
  460790, // Bayonetta
  581320, // Insurgency: Sandstorm
  48190, // Assassin’s Creed Brotherhood
  212500, // The Lord of the Rings Online
  2185060, // Two Point Museum
  2904000, // The Spell Brigade
  1324780, // Easy Red 2
  5037200, // just volleyball
  1912410, // Minecraft Dungeons II
  1244090, // Sea of Stars: Sunset Edition
  850190, // Goat Simulator 3
  521890, // Hello Neighbor
  567640, // Danganronpa V3: Killing Harmony
  4656000, // BOMBANANA!
  1056640, // Phantasy Star Online 2 New Genesis
  1435790, // Escape Simulator
  1211020, // Wobbly Life
  1875580, // Mina the Hollower
  282140, // SOMA
  4508340, // NTE: Neverness to Everness
  447020, // Farming Simulator 17
  704850, // Thief Simulator
  466560, // Northgard: Definitive Edition
  2968420, // PowerWash Simulator 2
  1611600, // WARNO
  17410, // Mirror's Edge
  3259780, // FINAL FANTASY RESONANCE
  638230, // Journey
  3419520, // Quarantine Zone: The Last Check
  5246700, // Defilade
  1244460, // Jurassic World Evolution 2
  314650, // SpaceEngine
  209160, // Call of Duty: Ghosts
  1663850, // REPLACED
  2436940, // Sephiria
  307780, // Mortal Kombat X
  744900, // Dead Frontier 2
  3556750, // Warhammer 40,000: Dawn of War - Definitive Edition
  552100, // Brick Rigs
  492720, // Tropico 6
  1913370, // OPERATOR
  234140, // Mad Max
  319630, // Life is Strange - Episode 1
  631510, // Devil May Cry HD Collection
  2444750, // Shape of Dreams
  2124120, // SULFUR
  1054490, // WINGSPAN
  460950, // Katana ZERO
  337320, // Paint the Town Red
  2513280, // SONIC X SHADOW GENERATIONS
  293760, // Automation - The Car Company Tycoon Game
  493490, // City Car Driving
  302510, // Ryse: Son of Rome
  2929250, // over the hill
  3195790, // White Knuckle
  1568590, // Goose Goose Duck
  4700, // Total War: MEDIEVAL II – Definitive Edition
  8850, // BioShock 2
  675010, // MudRunner
  1331550, // Big Ambitions
  553420, // TUNIC
  362680, // Fran Bow
  1815780, // Asphalt Legends
  1222730, // STAR WARS: Squadrons
  599140, // Graveyard Keeper
  3552140, // Retro Rewind - Video Store Simulator
  1089090, // ONE PIECE: PIRATE WARRIORS 4
  1583230, // High On Life
  1929610, // Demonologist
  42680, // Call of Duty: Modern Warfare 3 (2011)
  494840, // UBOAT
  2432860, // MENACE
  756800, // Contraband Police
  921570, // OCTOPATH TRAVELER
  2060160, // The Farmer Was Replaced
  219150, // Hotline Miami
  450540, // Hot Dogs, Horseshoes & Hand Grenades
  1677740, // Stumble Guys
  1676840, // For The King II
  2407270, // AI LIMIT
  2495100, // Hello Kitty Island Adventure
  589290, // Holdfast: Nations At War
  1857950, // VEIN
  2333000, // Silver Pines
  1971650, // OCTOPATH TRAVELER II
  1169040, // Necesse
  470220, // UNO
  261640, // Borderlands: The Pre-Sequel
  1325200, // Nioh 2 – The Complete Edition
  2993780, // FANTASY LIFE i: La pequeña ladrona del tiempo
  2071280, // Ravenswatch
  2948190, // World of Sea Battle
  448510, // Overcooked
  780310, // The Riftbreaker
  2753900, // The King is Watching
  872200, // Rogue Company
  1451190, // Undisputed
  319510, // Five Nights at Freddy's
  287290, // Resident Evil Revelations 2
  895870, // Project Wingman
  242050, // Assassin’s Creed IV Black Flag
  22330, // The Elder Scrolls IV: Oblivion Game of the Year Edition (2009)
  3373660, // Look Outside
  274170, // Hotline Miami 2: Wrong Number
  4732690, // Arknights: Endfield
  329050, // Devil May Cry 4 Special Edition
  2646460, // Soulmask
  201870, // Assassin's Creed Revelations
  1372280, // MELTY BLOOD: TYPE LUMINA
  2239710, // Into the Dead: Our Darkest Days
  1904480, // Absolum
  2684630, // Endacopia
  1262540, // Need for Speed
  678960, // CODE VEIN
  350080, // Wolfenstein: The Old Blood
  3293260, // Waterpark Simulator
  1874000, // Life is Strange: Double Exposure
  2445690, // Lost Castle 2
  636480, // Ravenfield
  32440, // LEGO Star Wars - The Complete Saga
  337000, // Deus Ex: Mankind Divided
  1577120, // The Quarry
  243470, // Watch_Dogs
  3218230, // ArcheAge Chronicles
  5275590, // Dirt Town
  3669620, // Warhammer Survivors
  15100, // Assassin's Creed: Director's Cut Edition
  1948280, // Stacklands
  2536520, // Diablo II: Resurrected – Infernal Edition
  307960, // IL-2 Sturmovik: Battle of Stalingrad
  203770, // Crusader Kings II
  371970, // Barony
  47810, // Dragon Age: Origins - Ultimate Edition
  3405690, // EA SPORTS FC 26
  1432860, // Sun Haven
  911400, // Assassin's Creed III Remastered
  2162800, // shapez 2 - Factory
  2373990, // Solo Leveling: ARISE OVERDRIVE
  1066780, // Transport Fever 2
  346010, // Besiege
  339340, // Resident Evil 0
  1084600, // My Time at Sandrock
  393080, // Call of Duty: Modern Warfare Remastered (2017)
  1139900, // Ghostrunner
  751780, // Forager
  3024040, // Stronghold Crusader: Definitive Edition
  210970, // The Witness
  1029780, // Going Medieval
  266410, // iRacing
  403640, // Dishonored 2
  2751000, // Prince of Persia The Lost Crown
  621830, // WRC 7 FIA World Rally Championship
  1681430, // RoboCop: Rogue City
  1113120, // IXION
  2754380, // The Roottrees are Dead
  1617400, // The Bazaar
  232090, // Killing Floor 2
  1473480, // A.V.A Global
  333640, // Caves of Qud
  2452280, // Mecha BREAK
  858810, // Dawn of Man
  1341290, // We Were Here Forever
  1419170, // My Singing Monsters
  1684350, // The Thaumaturge
  939960, // Far Cry New Dawn
  410340, // Liftoff: FPV Drone Racing
  7940, // Call of Duty 4: Modern Warfare (2007)
  304430, // INSIDE
  1273400, // Construction Simulator
  1486920, // Tempest Rising
  1096530, // Solasta: Crown of the Magister
  20900, // The Witcher: Enhanced Edition Director's Cut
  427730, // Who's Your Daddy?!
  1875830, // Shin Megami Tensei V: Vengeance
  17470, // Dead Space (2008)
  667970, // VTOL VR
  2116120, // Incursion Red River
  895400, // Deadside
  32470, // STAR WARS Empire at War - Gold Pack
  2169200, // Sniper Elite: Resistance
  247080, // Crypt of the NecroDancer
  4069520, // Super Battle Golf
  1718570, // ASTLIBRA Revision
  613830, // CHRONO TRIGGER
  2887580, // Active Matter
  1496790, // Gotham Knights
  1594320, // Captain of Industry
  1611910, // Warhammer 40,000: Chaos Gate - Daemonhunters
  1752080, // HUNGER
  1343370, // Old School RuneScape
  1265920, // Life is Strange Remastered
  311560, // Assassin’s Creed Rogue
  1056960, // Wolfenstein: Youngblood
  365590, // Tom Clancy’s The Division
  481510, // Night in the Woods
  2186990, // Fatekeeper
  606280, // Darksiders III
  1150440, // Aliens: Dark Descent
  601430, // The Evil Within 2
  332800, // Five Nights at Freddy's 2
  2852190, // Monster Hunter Stories 3: Twisted Reflection
  460920, // Steep
  2634950, // Tokyo Xtreme Racer
  3219630, // Halloween: The Game
  732690, // FIVE NIGHTS AT FREDDY'S: HELP WANTED
  10500, // Total War: EMPIRE – Definitive Edition
  1295510, // DRAGON QUEST XI S: Ecos de un pasado perdido – Edición definitiva
  313160, // Farming Simulator 15
  1164940, // Trepang2
  1392860, // Little Nightmares III
  1202130, // Starship Troopers: Terran Command
  241930, // Middle-earth: Shadow of Mordor
  627270, // Injustice 2
  3681810, // Blue Protocol: Star Resonance
  1682970, // Uncrashed : FPV Drone Simulator
  2420660, // Neva
  2016590, // Dark and Darker
  2119830, // MISERY
  427290, // Vampyr
  1049410, // Superliminal
  252530, // OMSI 2: Steam Edition
  1225570, // Unravel Two
  1343400, // RuneScape
  1139980, // Travellers Rest
  801800, // Atomfall
  228380, // Wreckfest
  2052410, // WITCH ON THE HOLY NIGHT
  1089980, // The Henry Stickmin Collection
  527430, // Warhammer 40,000: Inquisitor - Martyr
  1012880, // 60 Seconds! Reatomized
  2163330, // Yet Another Zombie Survivors
  274520, // Darkwood
  1268750, // Starship Troopers: Extermination
  4356430, // NBA 2K27
  268050, // The Evil Within
  1757300, // Jump Space
  1455840, // Dorfromantik
  1106840, // Hydroneer
  3862670, // Shelldiver
  2005010, // Warhammer 40,000: Boltgun
  629820, // Maneater
  491540, // The Bus
  961200, // Predecessor
  1324130, // Stranded: Alien Dawn
  16900, // GROUND BRANCH
  288470, // Fable Anniversary
  1605220, // Dune: Spice Wars
  1238000, // Edición Deluxe de Mass Effect: Andromeda
  3834090, // YAPYAP
  1062520, // Dinkum
  2280, // DOOM + DOOM II
  2933130, // The Lord of the Rings: Return to Moria
  245170, // Skullgirls 2nd Encore
  719040, // Wasteland 3
  1162750, // Songs of Syx
  1286220, // Sea Power : Naval Combat in the Missile Age
  594330, // Visage
  34030, // Total War: NAPOLEON – Definitive Edition
  692850, // Bloodstained: Ritual of the Night
  3375780, // Trails in the Sky 1st Chapter
  292120, // FINAL FANTASY XIII
  115320, // Prototype 2
  2780980, // LOCKDOWN Protocol
  4530370, // Football Manager 27
  1222690, // Dragon Age Inquisition
  1766060, // HumanitZ
  1599600, // PlateUp!
  985890, // Streets of Rage 4
  2240620, // UNBEATABLE
  517630, // Just Cause 4 Reloaded
  532210, // Life is Strange 2
  698670, // Scorn
  2212330, // Your Only Move Is HUSTLE
  4128580, // Rey de la Subasta
  2742830, // Monster Train 2
  3052450, // Morimens
  499170, // Order of the Sinking Star
  3228590, // Deadzone: Rogue
  1239080, // Door Kickers 2: Task Force North
  894020, // Death's Door
  2828860, // The Forever Winter
  1353230, // Bomb Rush Cyberfunk
  1404210, // Red Dead Online
  1243830, // Overcooked! All You Can Eat
  2058190, // Lost Judgment
  595520, // FINAL FANTASY XII THE ZODIAC AGE
  647830, // LEGO Marvel Super Heroes 2
  463530, // Empires of the Undergrowth
  872410, // ROMANCE OF THE THREE KINGDOMS XIV
  704270, // Generation Zero
  1608070, // CRISIS CORE –FINAL FANTASY VII– REUNION
  1238820, // Battlefield 3
  750130, // The Sinking City Remastered
  986130, // Shadows of Doubt
  1262580, // Need for Speed Payback
  1213210, // Command & Conquer Remastered Collection
  2362060, // CODE VEIN II
  1430190, // Killing Floor 3
  1286680, // Tiny Tina's Wonderlands
  250760, // Shovel Knight: Treasure Trove
  238460, // BattleBlock Theater
  1124300, // HUMANKIND
  1233570, // Mirror's Edge Catalyst
  1282730, // Loop Hero
  1004640, // FINAL FANTASY TACTICS - The Ivalice Chronicles
  1448440, // Wo Long: Fallen Dynasty
  1557740, // ROUNDS
  304930, // Unturned
  584400, // Sonic Mania
  794260, // Outward Definitive Edition
];
