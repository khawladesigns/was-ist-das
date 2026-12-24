// level > topic: [icon, article ('' if none), German, plural, English]
const LEVELS = {
"A1": {
"Food and drink": [
["red-apple","der","Apfel","Äpfel","apple"],["banana","die","Banane","Bananen","banana"],["lemon","die","Zitrone","Zitronen","lemon"],
["tangerine","die","Orange","Orangen","orange"],["strawberry","die","Erdbeere","Erdbeeren","strawberry"],["grapes","die","Traube","Trauben","grape"],
["cherries","die","Kirsche","Kirschen","cherry"],["pear","die","Birne","Birnen","pear"],["tomato","die","Tomate","Tomaten","tomato"],
["potato","die","Kartoffel","Kartoffeln","potato"],["carrot","die","Karotte","Karotten","carrot"],["onion","die","Zwiebel","Zwiebeln","onion"],
["cucumber","die","Gurke","Gurken","cucumber"],["bread","das","Brot","Brote","bread"],["cheese-wedge","der","Käse","","cheese"],
["butter","die","Butter","","butter"],["egg","das","Ei","Eier","egg"],["meat-on-bone","das","Fleisch","","meat"],
["cooked-rice","der","Reis","","rice"],["spaghetti","die","Nudel","Nudeln","pasta, noodle"],["pizza","die","Pizza","Pizzen","pizza"],
["steaming-bowl","die","Suppe","Suppen","soup"],["green-salad","der","Salat","Salate","salad"],["birthday-cake","der","Kuchen","Kuchen","cake"],
["soft-ice-cream","das","Eis","","ice cream"],["chocolate-bar","die","Schokolade","Schokoladen","chocolate"],["salt","das","Salz","","salt"],
["glass-of-milk","die","Milch","","milk"],["hot-beverage","der","Kaffee","Kaffees","coffee"],["beer-mug","das","Bier","Biere","beer"],["wine-glass","der","Wein","Weine","wine"],["potable-water","das","Wasser","","water"]],
"Animals": [
["dog","der","Hund","Hunde","dog"],["cat","die","Katze","Katzen","cat"],["horse","das","Pferd","Pferde","horse"],["cow","die","Kuh","Kühe","cow"],
["pig","das","Schwein","Schweine","pig"],["ewe","das","Schaf","Schafe","sheep"],["chicken","das","Huhn","Hühner","chicken"],["duck","die","Ente","Enten","duck"],
["bird","der","Vogel","Vögel","bird"],["fish","der","Fisch","Fische","fish"],["mouse","die","Maus","Mäuse","mouse"],["rabbit","der","Hase","Hasen","rabbit, hare"],
["bear","der","Bär","Bären","bear"],["lion","der","Löwe","Löwen","lion"],["elephant","der","Elefant","Elefanten","elephant"],["monkey","der","Affe","Affen","monkey"],
["snake","die","Schlange","Schlangen","snake"],["honeybee","die","Biene","Bienen","bee"],["butterfly","der","Schmetterling","Schmetterlinge","butterfly"],["frog","der","Frosch","Frösche","frog"]],
"Home": [
["house","das","Haus","Häuser","house"],["door","die","Tür","Türen","door"],["window","das","Fenster","Fenster","window"],["bed","das","Bett","Betten","bed"],
["chair","der","Stuhl","Stühle","chair"],["couch-and-lamp","das","Sofa","Sofas","sofa"],["light-bulb","die","Glühbirne","Glühbirnen","light bulb"],
["television","der","Fernseher","Fernseher","television"],["shower","die","Dusche","Duschen","shower"],["toilet","die","Toilette","Toiletten","toilet"],
["mirror","der","Spiegel","Spiegel","mirror"],["key","der","Schlüssel","Schlüssel","key"],["spoon","der","Löffel","Löffel","spoon"],["kitchen-knife","das","Messer","Messer","knife"],
["bathtub","die","Badewanne","Badewannen","bathtub"],["soap","die","Seife","Seifen","soap"],["toothbrush","die","Zahnbürste","Zahnbürsten","toothbrush"],["wastebasket","der","Mülleimer","Mülleimer","waste bin"]],
"Clothes": [
["t-shirt","das","T-Shirt","T-Shirts","T-shirt"],["jeans","die","Hose","Hosen","trousers"],["dress","das","Kleid","Kleider","dress"],["coat","der","Mantel","Mäntel","coat"],
["mans-shoe","der","Schuh","Schuhe","shoe"],["womans-boot","der","Stiefel","Stiefel","boot"],["socks","die","Socke","Socken","sock"],["womans-hat","der","Hut","Hüte","hat"],
["billed-cap","die","Mütze","Mützen","cap"],["scarf","der","Schal","Schals","scarf"],["gloves","der","Handschuh","Handschuhe","glove"],["glasses","die","Brille","Brillen","glasses"],
["handbag","die","Tasche","Taschen","bag"],["ring","der","Ring","Ringe","ring"]],
"People and body": [
["man","der","Mann","Männer","man"],["woman","die","Frau","Frauen","woman"],["boy","der","Junge","Jungen","boy"],["girl","das","Mädchen","Mädchen","girl"],
["baby","das","Baby","Babys","baby"],["old-woman","die","Oma","Omas","grandma"],["old-man","der","Opa","Opas","grandpa"],
["man-health-worker","der","Arzt","Ärzte","doctor"],["man-cook","der","Koch","Köche","cook"],["man-police-officer","der","Polizist","Polizisten","police officer"],
["eye","das","Auge","Augen","eye"],["ear","das","Ohr","Ohren","ear"],["nose","die","Nase","Nasen","nose"],["mouth","der","Mund","Münder","mouth"],
["tooth","der","Zahn","Zähne","tooth"],["raised-hand","die","Hand","Hände","hand"],["leg","das","Bein","Beine","leg"],["foot","der","Fuß","Füße","foot"],["red-heart","das","Herz","Herzen","heart"]],
"Travel and town": [
["automobile","das","Auto","Autos","car"],["bus","der","Bus","Busse","bus"],["high-speed-train","der","Zug","Züge","train"],["bicycle","das","Fahrrad","Fahrräder","bicycle"],
["airplane","das","Flugzeug","Flugzeuge","airplane"],["ship","das","Schiff","Schiffe","ship"],["motorcycle","das","Motorrad","Motorräder","motorcycle"],["taxi","das","Taxi","Taxis","taxi"],
["hospital","das","Krankenhaus","Krankenhäuser","hospital"],["school","die","Schule","Schulen","school"],["church","die","Kirche","Kirchen","church"],["castle","das","Schloss","Schlösser","castle"],["factory","die","Fabrik","Fabriken","factory"],
["luggage","der","Koffer","Koffer","suitcase"],["world-map","die","Landkarte","Landkarten","map"],["vertical-traffic-light","die","Ampel","Ampeln","traffic light"],["ticket","das","Ticket","Tickets","ticket"]],
"Everyday things": [
["books","das","Buch","Bücher","book"],["pencil","der","Bleistift","Bleistifte","pencil"],["newspaper","die","Zeitung","Zeitungen","newspaper"],["envelope","der","Brief","Briefe","letter"],
["mobile-phone","das","Handy","Handys","mobile phone"],["laptop","der","Computer","Computer","computer"],["camera","die","Kamera","Kameras","camera"],["watch","die","Uhr","Uhren","watch, clock"],
["scissors","die","Schere","Scheren","scissors"],["umbrella","der","Regenschirm","Regenschirme","umbrella"],["wrapped-gift","das","Geschenk","Geschenke","present"],["soccer-ball","der","Ball","Bälle","ball"],
["guitar","die","Gitarre","Gitarren","guitar"],["euro-banknote","das","Geld","","money"],["shopping-cart","der","Einkaufswagen","Einkaufswagen","shopping trolley"],["spiral-calendar","der","Kalender","Kalender","calendar"],["pill","die","Tablette","Tabletten","pill"]],
"Nature and weather": [
["sun","die","Sonne","Sonnen","sun"],["crescent-moon","der","Mond","Monde","moon"],["star","der","Stern","Sterne","star"],["cloud","die","Wolke","Wolken","cloud"],
["cloud-with-rain","der","Regen","","rain"],["snowman","der","Schneemann","Schneemänner","snowman"],["high-voltage","der","Blitz","Blitze","lightning"],["rainbow","der","Regenbogen","Regenbögen","rainbow"],["fire","das","Feuer","Feuer","fire"],
["deciduous-tree","der","Baum","Bäume","tree"],["tulip","die","Blume","Blumen","flower"],["fallen-leaf","das","Blatt","Blätter","leaf"],["snow-capped-mountain","der","Berg","Berge","mountain"],["beach-with-umbrella","der","Strand","Strände","beach"]],
"Verbs": [
["person-running","","laufen","","to run"],["person-swimming","","schwimmen","","to swim"],["person-in-bed","","schlafen","","to sleep"],["woman-dancing","","tanzen","","to dance"],
["writing-hand","","schreiben","","to write"],["person-biking","","Rad fahren","","to cycle"],["shopping-bags","","einkaufen","","to shop"],["cooking","","kochen","","to cook"],["person-walking","","gehen","","to walk, to go"],["fork-and-knife-with-plate","","essen","","to eat"],["cup-with-straw","","trinken","","to drink"],["musical-notes","","singen","","to sing"]],
"Colours and feelings": [
["red-circle","","rot","","red"],["blue-circle","","blau","","blue"],["yellow-circle","","gelb","","yellow"],["green-circle","","grün","","green"],["orange-circle","","orange","","orange"],
["purple-circle","","lila","","purple"],["brown-circle","","braun","","brown"],["black-circle","","schwarz","","black"],["white-circle","","weiß","","white"],
["grinning-face","","glücklich","","happy"],["crying-face","","traurig","","sad"],["yawning-face","","müde","","tired"],["face-with-thermometer","","krank","","ill"],["angry-face","","wütend","","angry"],["cold-face","","kalt","","cold"],["hot-face","","heiß","","hot"]],
"Numbers": [
["keycap-1","","eins","","one"],["keycap-2","","zwei","","two"],["keycap-3","","drei","","three"],["keycap-4","","vier","","four"],["keycap-5","","fünf","","five"],
["keycap-6","","sechs","","six"],["keycap-7","","sieben","","seven"],["keycap-8","","acht","","eight"],["keycap-9","","neun","","nine"],["keycap-10","","zehn","","ten"]]
},
"A2": {
"Food and cooking": [
["fork-and-knife","das","Besteck","","cutlery"],["teapot","die","Teekanne","Teekannen","teapot"],["bowl-with-spoon","die","Schüssel","Schüsseln","bowl"],["hamburger","der","Hamburger","Hamburger","hamburger"],
["french-fries","die","Pommes","","chips, fries"],["honey-pot","der","Honig","","honey"],["garlic","der","Knoblauch","","garlic"],["brown-mushroom","der","Pilz","Pilze","mushroom"],
["pineapple","die","Ananas","Ananas","pineapple"],["watermelon","die","Wassermelone","Wassermelonen","watermelon"],["peach","der","Pfirsich","Pfirsiche","peach"],["bell-pepper","die","Paprika","Paprikas","pepper"],
["broccoli","der","Brokkoli","","broccoli"],["pancakes","der","Pfannkuchen","Pfannkuchen","pancake"],["cookie","der","Keks","Kekse","biscuit, cookie"],["pretzel","die","Brezel","Brezeln","pretzel"]],
"Animals and plants": [
["fox","der","Fuchs","Füchse","fox"],["wolf","der","Wolf","Wölfe","wolf"],["hedgehog","der","Igel","Igel","hedgehog"],["owl","die","Eule","Eulen","owl"],
["penguin","der","Pinguin","Pinguine","penguin"],["turtle","die","Schildkröte","Schildkröten","turtle, tortoise"],["snail","die","Schnecke","Schnecken","snail"],["spider","die","Spinne","Spinnen","spider"],
["goat","die","Ziege","Ziegen","goat"],["rooster","der","Hahn","Hähne","rooster"],["giraffe","die","Giraffe","Giraffen","giraffe"],["dolphin","der","Delfin","Delfine","dolphin"],
["shark","der","Hai","Haie","shark"],["crocodile","das","Krokodil","Krokodile","crocodile"],["rose","die","Rose","Rosen","rose"],["cactus","der","Kaktus","Kakteen","cactus"],
["sunflower","die","Sonnenblume","Sonnenblumen","sunflower"],["evergreen-tree","die","Tanne","Tannen","fir tree"]],
"Around the house": [
["hammer","der","Hammer","Hämmer","hammer"],["screwdriver","der","Schraubenzieher","Schraubenzieher","screwdriver"],["ladder","die","Leiter","Leitern","ladder"],["candle","die","Kerze","Kerzen","candle"],
["broom","der","Besen","Besen","broom"],["bucket","der","Eimer","Eimer","bucket"],["sponge","der","Schwamm","Schwämme","sponge"],["battery","die","Batterie","Batterien","battery"],
["elevator","der","Aufzug","Aufzüge","lift, elevator"],["radio","das","Radio","Radios","radio"],["razor","der","Rasierer","Rasierer","razor"],["potted-plant","die","Pflanze","Pflanzen","plant"],
["framed-picture","das","Bild","Bilder","picture"],["basket","der","Korb","Körbe","basket"],["sewing-needle","die","Nadel","Nadeln","needle"]],
"Clothes and shopping": [
["necktie","die","Krawatte","Krawatten","tie"],["womans-clothes","die","Bluse","Blusen","blouse"],["backpack","der","Rucksack","Rucksäcke","backpack"],["sunglasses","die","Sonnenbrille","Sonnenbrillen","sunglasses"],
["womans-sandal","die","Sandale","Sandalen","sandal"],["running-shoe","der","Turnschuh","Turnschuhe","trainer, sneaker"],["bikini","der","Bikini","Bikinis","bikini"],["lipstick","der","Lippenstift","Lippenstifte","lipstick"],
["purse","das","Portemonnaie","Portemonnaies","purse, wallet"],["coin","die","Münze","Münzen","coin"],["credit-card","die","Kreditkarte","Kreditkarten","credit card"],["receipt","die","Quittung","Quittungen","receipt"],
["package","das","Paket","Pakete","parcel"]],
"Travel and town": [
["station","der","Bahnhof","Bahnhöfe","railway station"],["bus-stop","die","Haltestelle","Haltestellen","bus stop"],["bank","die","Bank","Banken","bank"],["hotel","das","Hotel","Hotels","hotel"],
["bridge-at-night","die","Brücke","Brücken","bridge"],["fountain","der","Brunnen","Brunnen","fountain"],["stadium","das","Stadion","Stadien","stadium"],["fuel-pump","die","Tankstelle","Tankstellen","petrol station"],
["tent","das","Zelt","Zelte","tent"],["ambulance","der","Krankenwagen","Krankenwagen","ambulance"],["police-car","das","Polizeiauto","Polizeiautos","police car"],["fire-engine","die","Feuerwehr","Feuerwehren","fire brigade"],
["tram","die","Straßenbahn","Straßenbahnen","tram"],["delivery-truck","der","Lastwagen","Lastwagen","lorry, truck"],["helicopter","der","Hubschrauber","Hubschrauber","helicopter"],["ferry","die","Fähre","Fähren","ferry"],
["desert-island","die","Insel","Inseln","island"]],
"Jobs and body": [
["man-teacher","der","Lehrer","Lehrer","teacher"],["man-farmer","der","Bauer","Bauern","farmer"],["man-pilot","der","Pilot","Piloten","pilot"],["man-mechanic","der","Mechaniker","Mechaniker","mechanic"],
["woman-singer","die","Sängerin","Sängerinnen","singer"],["woman-artist","die","Künstlerin","Künstlerinnen","artist"],["detective","der","Detektiv","Detektive","detective"],["tongue","die","Zunge","Zungen","tongue"],
["bone","der","Knochen","Knochen","bone"],["brain","das","Gehirn","Gehirne","brain"],["flexed-biceps","der","Muskel","Muskeln","muscle"]],
"Free time": [
["kite","der","Drachen","Drachen","kite"],["chess-pawn","das","Schach","","chess"],["violin","die","Geige","Geigen","violin"],["trumpet","die","Trompete","Trompeten","trumpet"],
["drum","die","Trommel","Trommeln","drum"],["balloon","der","Luftballon","Luftballons","balloon"],["trophy","der","Pokal","Pokale","trophy"],["ice-skate","der","Schlittschuh","Schlittschuhe","ice skate"],
["game-die","der","Würfel","Würfel","dice"],["teddy-bear","der","Teddybär","Teddybären","teddy bear"],["christmas-tree","der","Weihnachtsbaum","Weihnachtsbäume","Christmas tree"],["fireworks","das","Feuerwerk","Feuerwerke","fireworks"]],
"Weather": [
["snowflake","der","Schnee","","snow"],["fog","der","Nebel","Nebel","fog"],["wind-face","der","Wind","Winde","wind"],["cloud-with-lightning-and-rain","das","Gewitter","Gewitter","thunderstorm"],
["water-wave","die","Welle","Wellen","wave"],["thermometer","das","Thermometer","Thermometer","thermometer"]],
"Verbs": [
["person-climbing","","klettern","","to climb"],["speaking-head","","sprechen","","to speak"],["thinking-face","","denken","","to think"],["clapping-hands","","klatschen","","to clap"],
["face-with-tears-of-joy","","lachen","","to laugh"],["loudly-crying-face","","weinen","","to cry"],["face-blowing-a-kiss","","küssen","","to kiss"],["open-book","","lesen","","to read"],
["headphone","","hören","","to hear, to listen"],["eyes","","sehen","","to see"],["telephone-receiver","","telefonieren","","to phone"],["person-taking-bath","","baden","","to have a bath"],
["camera-with-flash","","fotografieren","","to take photos"],["artist-palette","","malen","","to paint"]]
},
"B1": {
"Work and learning": [
["briefcase","der","Beruf","Berufe","profession"],["graduation-cap","der","Abschluss","Abschlüsse","degree, qualification"],["woman-scientist","die","Wissenschaftlerin","Wissenschaftlerinnen","scientist"],["man-judge","der","Richter","Richter","judge"],
["microscope","das","Mikroskop","Mikroskope","microscope"],["test-tube","der","Versuch","Versuche","experiment"],["bar-chart","die","Statistik","Statistiken","statistics"],["printer","der","Drucker","Drucker","printer"],
["tear-off-calendar","der","Termin","Termine","appointment"],["clipboard","die","Liste","Listen","list"],["memo","die","Notiz","Notizen","note"],["magnifying-glass-tilted-left","die","Suche","Suchen","search"],
["identification-card","der","Ausweis","Ausweise","identity card"],["busts-in-silhouette","die","Gruppe","Gruppen","group"],["bullseye","das","Ziel","Ziele","goal, target"]],
"Health": [
["syringe","die","Impfung","Impfungen","vaccination"],["adhesive-bandage","das","Pflaster","Pflaster","plaster"],["stethoscope","die","Untersuchung","Untersuchungen","medical examination"],["face-with-medical-mask","die","Maske","Masken","mask"],
["sneezing-face","der","Schnupfen","Schnupfen","cold, runny nose"],["face-with-head-bandage","die","Verletzung","Verletzungen","injury"],["x-ray","das","Röntgenbild","Röntgenbilder","X-ray image"],["drop-of-blood","das","Blut","","blood"],
["pregnant-woman","die","Schwangerschaft","Schwangerschaften","pregnancy"],["lungs","die","Lunge","Lungen","lung"],["no-smoking","das","Rauchverbot","Rauchverbote","smoking ban"],["person-getting-massage","die","Massage","Massagen","massage"],
["microbe","das","Virus","Viren","virus"]],
"Feelings": [
["face-screaming-in-fear","die","Angst","Ängste","fear"],["astonished-face","die","Überraschung","Überraschungen","surprise"],["worried-face","die","Sorge","Sorgen","worry"],["pouting-face","die","Wut","","rage"],
["broken-heart","der","Liebeskummer","","heartbreak"],["four-leaf-clover","das","Glück","","luck"],["party-popper","die","Feier","Feiern","celebration"],["shushing-face","die","Ruhe","","quiet"],
["unamused-face","","gelangweilt","","bored"],["flushed-face","","verlegen","","embarrassed"],["confused-face","","verwirrt","","confused"],["star-struck","","begeistert","","thrilled"],
["smiling-face-with-hearts","","verliebt","","in love"],["zany-face","","verrückt","","crazy"]],
"Travel and traffic": [
["construction","die","Baustelle","Baustellen","roadworks, building site"],["motorway","die","Autobahn","Autobahnen","motorway"],["compass","die","Richtung","Richtungen","direction"],["passport-control","die","Passkontrolle","Passkontrollen","passport control"],
["customs","der","Zoll","Zölle","customs"],["baggage-claim","die","Gepäckausgabe","Gepäckausgaben","baggage claim"],["airplane-departure","der","Abflug","Abflüge","departure (by air)"],["airplane-arrival","die","Ankunft","Ankünfte","arrival"],
["railway-track","das","Gleis","Gleise","railway track"],["camping","der","Campingplatz","Campingplätze","campsite"],["hourglass-not-done","die","Wartezeit","Wartezeiten","waiting time"]],
"Media and technology": [
["loudspeaker","der","Lautsprecher","Lautsprecher","loudspeaker"],["megaphone","die","Durchsage","Durchsagen","announcement"],["keyboard","die","Tastatur","Tastaturen","keyboard"],["desktop-computer","der","Bildschirm","Bildschirme","screen"],
["clapper-board","der","Film","Filme","film"],["microphone","das","Mikrofon","Mikrofone","microphone"],["incoming-envelope","die","Nachricht","Nachrichten","message"],["locked-with-key","das","Passwort","Passwörter","password"],
["electric-plug","der","Stecker","Stecker","plug"],["globe-with-meridians","das","Internet","","internet"],["rolled-up-newspaper","die","Schlagzeile","Schlagzeilen","headline"],["bookmark","das","Lesezeichen","Lesezeichen","bookmark"],
["speech-balloon","das","Gespräch","Gespräche","conversation"]],
"Nature and environment": [
["globe-showing-europe-africa","die","Erde","","Earth"],["milky-way","das","Weltall","","outer space"],["sunrise","der","Sonnenaufgang","Sonnenaufgänge","sunrise"],["volcano","der","Vulkan","Vulkane","volcano"],
["desert","die","Wüste","Wüsten","desert"],["rock","der","Felsen","Felsen","rock"],["wood","das","Holz","Hölzer","wood"],["seedling","das","Wachstum","","growth"],
["feather","die","Feder","Federn","feather"],["spider-web","das","Netz","Netze","web, net"],["paw-prints","die","Spur","Spuren","track, trace"],["litter-in-bin-sign","der","Abfall","Abfälle","rubbish, waste"],
["recycling-symbol","das","Recycling","","recycling"]],
"Verbs": [
["person-bowing","","sich entschuldigen","","to apologise"],["person-lifting-weights","","trainieren","","to train, to work out"],["people-hugging","","umarmen","","to hug"],["person-in-lotus-position","","sich entspannen","","to relax"],
["lying-face","","lügen","","to lie"],["sleeping-face","","schnarchen","","to snore"],["face-with-hand-over-mouth","","kichern","","to giggle"],["hammer-and-wrench","","reparieren","","to repair"],
["paintbrush","","streichen","","to paint (a wall)"],["cigarette","","rauchen","","to smoke"],["fishing-pole","","angeln","","to fish"],["waving-hand","","winken","","to wave"],
["folded-hands","","beten","","to pray"],["crossed-fingers","","hoffen","","to hope"]]
},
"B2": {
"Politics and society": [
["classical-building","das","Parlament","Parlamente","parliament"],["ballot-box-with-ballot","die","Abstimmung","Abstimmungen","vote, ballot"],["scroll","die","Verfassung","Verfassungen","constitution"],["balance-scale","die","Gerechtigkeit","","justice"],
["crown","die","Macht","Mächte","power"],["raised-fist","der","Widerstand","Widerstände","resistance"],["placard","der","Protest","Proteste","protest"],["dove","der","Frieden","","peace"],
["crossed-swords","die","Auseinandersetzung","Auseinandersetzungen","conflict, dispute"],["broken-chain","die","Freiheit","Freiheiten","freedom"],["chains","die","Abhängigkeit","Abhängigkeiten","dependence"],["rainbow-flag","die","Vielfalt","","diversity"],
["wheelchair-symbol","die","Barrierefreiheit","","accessibility"],["houses","die","Nachbarschaft","Nachbarschaften","neighbourhood"],["shield","der","Schutz","","protection"],["globe-showing-americas","die","Globalisierung","","globalisation"]],
"Work and economy": [
["chart-increasing","der","Aufschwung","Aufschwünge","upturn"],["chart-decreasing","der","Rückgang","Rückgänge","decline"],["money-with-wings","die","Verschwendung","Verschwendungen","waste, extravagance"],["money-bag","das","Vermögen","Vermögen","wealth, fortune"],
["currency-exchange","der","Wechselkurs","Wechselkurse","exchange rate"],["atm-sign","der","Geldautomat","Geldautomaten","cash machine"],["gem-stone","der","Luxus","","luxury"],["slot-machine","das","Glücksspiel","Glücksspiele","gambling"],
["handshake","die","Vereinbarung","Vereinbarungen","agreement"],["hourglass-done","die","Frist","Fristen","deadline"],["abacus","die","Berechnung","Berechnungen","calculation"],["card-file-box","das","Archiv","Archive","archive"],
["label","das","Etikett","Etiketten","label"],["building-construction","der","Wohnungsbau","","housing construction"]],
"Science and environment": [
["dna","das","Erbgut","","genetic material"],["petri-dish","die","Bakterie","Bakterien","bacterium"],["robot","die","Automatisierung","Automatisierungen","automation"],["rocket","die","Raumfahrt","","space travel"],
["satellite","der","Satellit","Satelliten","satellite"],["telescope","die","Erforschung","","exploration, research"],["gear","das","Zahnrad","Zahnräder","cogwheel"],["magnet","die","Anziehungskraft","Anziehungskräfte","attraction, pull"],
["atom-symbol","die","Kernenergie","","nuclear energy"],["radioactive","die","Strahlung","Strahlungen","radiation"],["oil-drum","der","Rohstoff","Rohstoffe","raw material"],["low-battery","der","Energieverbrauch","","energy consumption"],
["non-potable-water","die","Verschmutzung","Verschmutzungen","pollution"],["dodo","das","Aussterben","","extinction"],["tornado","der","Wirbelsturm","Wirbelstürme","cyclone, tornado"],["sheaf-of-rice","die","Ernte","Ernten","harvest"],
["tractor","die","Landwirtschaft","","agriculture"]],
"Ideas and opinions": [
["thumbs-up","die","Zustimmung","","approval"],["thumbs-down","die","Ablehnung","Ablehnungen","rejection"],["link","der","Zusammenhang","Zusammenhänge","connection, context"],["crystal-ball","die","Vorhersage","Vorhersagen","prediction"],
["warning","die","Warnung","Warnungen","warning"],["right-anger-bubble","der","Vorwurf","Vorwürfe","accusation, reproach"],["zipper-mouth-face","die","Verschwiegenheit","","discretion"],["face-with-monocle","die","Skepsis","","scepticism"],
["no-one-under-eighteen","die","Altersgrenze","Altersgrenzen","age limit"],["infinity","die","Unendlichkeit","","infinity"],["performing-arts","die","Vorstellung","Vorstellungen","performance"]],
"Moods": [
["exploding-head","","überwältigt","","overwhelmed"],["face-with-raised-eyebrow","","misstrauisch","","suspicious"],["smirking-face","","überheblich","","arrogant"],["pensive-face","","nachdenklich","","pensive"],
["weary-face","","erschöpft","","exhausted"],["relieved-face","","erleichtert","","relieved"],["grimacing-face","","angespannt","","tense"]],
"Verbs": [
["person-juggling","","jonglieren","","to juggle"],["person-facepalming","","bereuen","","to regret"],["person-gesturing-no","","verweigern","","to refuse"],["saluting-face","","gehorchen","","to obey"],
["disguised-face","","sich verkleiden","","to disguise oneself"],["mending-heart","","verzeihen","","to forgive"],["fire-extinguisher","","löschen","","to extinguish"],["ring-buoy","","retten","","to rescue"],
["bomb","","zerstören","","to destroy"],["baby-bottle","","ernähren","","to feed, to nourish"],["knot","","verknüpfen","","to tie, to link"],["unlocked","","entsperren","","to unlock"],
["man-mage","","zaubern","","to do magic"]]
}
};
// never offered together, because the pictures could both fit
const CONFUSABLE = [
["tangerine","orange-circle"],["automobile","taxi"],["luggage","handbag"],["shopping-cart","shopping-bags","handbag"],["person-running","person-walking"],
["steaming-bowl","fork-and-knife-with-plate","spaghetti","cooked-rice"],["egg","cooking"],["potable-water","glass-of-milk","cup-with-straw","beer-mug","wine-glass","hot-beverage"],
["bicycle","person-biking"],["yawning-face","person-in-bed","crying-face","bed"],["cloud","cloud-with-rain","high-voltage"],["face-with-thermometer","cold-face","hot-face"],["angry-face","hot-face"],
["man","old-man","man-health-worker","man-cook","man-police-officer","boy"],["woman","old-woman","girl","woman-dancing"],["cooking","man-cook"],["mans-shoe","womans-boot"],["coat","dress"],["writing-hand","raised-hand","pencil"],["house","school","castle"],["billed-cap","womans-hat"],["umbrella","beach-with-umbrella"],
["evergreen-tree","christmas-tree","deciduous-tree"],["face-with-tears-of-joy","face-with-hand-over-mouth"],["fog","bridge-at-night"],["bus-stop","tram"],["credit-card","identification-card"],
["loudspeaker","megaphone"],["incoming-envelope","speech-balloon"],["globe-with-meridians","globe-showing-europe-africa"],["worried-face","confused-face","unamused-face"],["star-struck","smiling-face-with-hearts"],["passport-control","customs","baggage-claim"],
["clipboard","memo"],["syringe","stethoscope"],["money-bag","money-with-wings","currency-exchange","atm-sign"],["pensive-face","relieved-face","weary-face"],["face-with-raised-eyebrow","smirking-face","face-with-monocle"],["chains","broken-chain","link"],
["raised-fist","placard","crossed-swords"],["atom-symbol","radioactive"],["person-gesturing-no","person-facepalming"],["thumbs-down","right-anger-bubble"],["rocket","satellite","telescope"],["tractor","sheaf-of-rice"],["petri-dish","dna"]
];
