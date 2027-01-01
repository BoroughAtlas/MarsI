/* Map libraries are loaded only when the map is initialised. This keeps the
   restaurant reviews and cuisine directory working if a map CDN is unavailable. */
let L = null;

/* =========================================================
   THE BOROUGH ATLAS
   Application script

   Important structure:
   1. Restaurant and cuisine data
   2. Reviews and cuisine directory (independent of map)
   3. Map initialisation and filtering
   4. Optional subway overlay

   To add a restaurant, add an object to the restaurants
   array. Keep the same property names.
   ========================================================= */


/* ---------------------------------------------------------
   1. CUISINES
   This list is the single source of truth for the dropdown
   and cuisine directory.
   --------------------------------------------------------- */

const cuisineInfo = {
  "Chinese": {
    flag: "🇹🇼",
    description: "Dumplings, dim sum and regional Chinese cooking.",
    color: "#b66b58"
  },
  "Mexican": {
    flag: "🇲🇽",
    description: "Tacos, birria, bakeries and traditional drinks.",
    color: "#c18a54"
  },
  "Salvadoran": {
    flag: "🇸🇻",
    description: "Pupusas and the flavours of El Salvador.",
    color: "#7794a2"
  },
  "Bosnian": {
    flag: "🇧🇦",
    description: "Burek, ćevapi and Balkan neighbourhood cooking.",
    color: "#7b91a7"
  },
  "Albanian": {
    flag: "🇦🇱",
    description: "Burek, mantia and traditional Albanian cooking.",
    color: "#a85a4d"
  },
  "Egyptian": {
    flag: "🇪🇬",
    description: "Feteer, pastries and Egyptian sweets.",
    color: "#b58a55"
  },
  "Yemeni": {
    flag: "🇾🇪",
    description: "Mandi, maraq and traditional Yemeni bread.",
    color: "#a87955"
  },
  "Nepalese": {
    flag: "🇳🇵",
    description: "Momos, sel roti and Nepalese comfort food.",
    color: "#8e6570"
  },
  "Tibetan": {
    flag: "",
    flagImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Tibet.svg",
    description: "Momos, noodles and Tibetan breads.",
    color: "#7a779b"
  },
  "Indian & Pakistani": {
    flag: "🇮🇳 🇵🇰",
    description: "Kebabs, momos and South Asian cooking.",
    color: "#82905f"
  },
  "Bukharan Uzbek": {
    flag: "🇺🇿",
    description: "Plov, manti, chebureki and Bukharan Jewish cooking.",
    color: "#3f8a86"
  },
  "Former Soviet": {
    flag: "🇷🇺",
    description: "Uzbek, Caucasian and Russian dishes under one roof.",
    color: "#5f6f52"
  },
  "Georgian": {
    flag: "🇬🇪",
    description: "Khachapuri and Georgian baking.",
    color: "#9c4f6e"
  },
  "Malaysian": {
    flag: "🇲🇾",
    description: "Nasi lemak, roti canai, laksa and Malaysian snacks.",
    color: "#a8842a"
  },
  "Thai": {
    flag: "🇹🇭",
    description: "Isan dishes, noodles, curries and Thai sweets.",
    color: "#8a4fa0"
  },
  "Indonesian": {
    flag: "🇮🇩",
    description: "Rendang, satay, sambal and Indonesian groceries.",
    color: "#b8456b"
  },
  "Jewish": {
    flag: "🇮🇱",
    description: "Kosher bakeries, delis and Hasidic food shops.",
    color: "#4a5a8a"
  },
  "Palestinian": {
    flag: "🇵🇸",
    description: "Knafeh, musakhan and Palestinian home cooking.",
    color: "#2e5d4b"
  },
  "Italian": {
    flag: "🇮🇹",
    description: "Pork stores, pastry shops and Italian dining rooms.",
    color: "#4f9a4f"
  },
  "Sri Lankan": {
    flag: "🇱🇰",
    description: "Hoppers, lamprais, curries and Sri Lankan groceries.",
    color: "#8b5a2b"
  },
  "Colombian": {
    flag: "🇨🇴",
    description: "Bakeries, arepas and bandeja paisa.",
    color: "#d4a017"
  },
  "Ecuadorian": {
    flag: "🇪🇨",
    description: "Encebollado, hornado and Ecuadorian bakeries.",
    color: "#2b8cbe"
  },
  "Russian": {
    flag: "🇷🇺",
    description: "Pelmeni, borscht, smoked fish and Russian delis.",
    color: "#36508f"
  },
  "Azerbaijani": {
    flag: "🇦🇿",
    description: "Kebabs, qutab, plov and Azerbaijani tea.",
    color: "#c2412d"
  },
  "Korean": {
    flag: "🇰🇷",
    description: "Barbecue, soups, noodles and Korean bakeries.",
    color: "#d2691e"
  },
  "Greek": {
    flag: "🇬🇷",
    description: "Tavernas, bakeries, souvlaki and seafood.",
    color: "#2fa4c7"
  },
  "Dominican": {
    flag: "🇩🇴",
    description: "Mangú, mofongo, chimis and Dominican bakeries.",
    color: "#6a3d9a"
  },
  "Trinidadian": {
    flag: "🇹🇹",
    description: "Doubles, roti and Trinidad and Tobago street food.",
    color: "#a3195b"
  },
  "Uyghur": {
    flag: "",
    flagImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Kokbayraq_flag.svg",
    description: "Lagman, manti, lamb kebabs and naan.",
    color: "#556cc9"
  },
  "Turkmen": {
    flag: "🇹🇲",
    description: "Fitchi meat pies, stews and Turkmen home cooking.",
    color: "#0f7b52"
  }
};


/* ---------------------------------------------------------
   2. RESTAURANTS AND REVIEWS
   --------------------------------------------------------- */

const restaurants = [
  {
    id: "north-dumpling",
    name: "North Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    address: "21 Division St, New York, NY 10002",
    lat: 40.713952,
    lng: -73.996441,
    price: "$",
    priceRange: "$1–10",
    summary: "A fantastic value and one of Chinatown's great casual dining options.",
    review: "A fantastic value and one of Chinatown's great casual dining options. The scallion pancake is particularly memorable: considerably thicker than the typical version, with a wonderfully satisfying texture. The rest of the menu is equally impressive. It's the sort of place where it's difficult to go wrong with an order."
  },
  {
    id: "golden-unicorn",
    name: "Golden Unicorn",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    address: "18 E Broadway, New York, NY 10002",
    lat: 40.713701,
    lng: -73.997193,
    price: "$$",
    priceRange: "$20–40",
    summary: "A grander, traditional dim sum experience.",
    review: "For a more refined dim sum experience, Golden Unicorn is an excellent choice. The venue itself is a major part of the appeal, offering a grander and more traditional dining-room atmosphere than many of Chinatown's smaller establishments. A great place to enjoy a leisurely dim sum meal."
  },
  {
    id: "jin-mei-dumpling",
    name: "Jin Mei Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    address: "25B Henry St, New York, NY 10002",
    lat: 40.712940,
    lng: -73.996568,
    price: "$",
    priceRange: "$1–10",
    summary: "Possibly the best dumplings in New York City.",
    review: "Possibly the best dumplings in New York City. This is a hole-in-the-wall in the most literal sense, but don't let appearances deceive you. The value is extraordinary: you pay in cash, and the chef hands over five dumplings for every dollar. The pork fried dumplings are an absolute must. Five dollars is enough for a genuinely satisfying meal. It's difficult to imagine better value anywhere in the city."
  },
  {
    id: "tacos-el-bronco",
    name: "Tacos El Bronco",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    address: "860 5th Ave, Brooklyn, NY 11232",
    lat: 40.652107,
    lng: -74.003153,
    price: "$",
    priceRange: "$10–20",
    summary: "Excellent Tijuana-style tacos from a neighbourhood food-truck institution.",
    review: "Birria Landia without the hype. Somehow, the geniuses at the New York Times haven't quite caught on. Tacos El Bronco is a fantastic food-truck operation specialising in Tijuana-style fare. The birria con queso is the standout: compared with Birria-Landia, there's slightly less cinnamon and consommé, with a greater emphasis on the cheese. At around $4.25 per taco, they're already excellent value, but they'd be a bargain at almost any price."
  },
  {
    id: "la-flor-de-izucar",
    name: "La Flor De Izucar",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    address: "4021 5th Ave, Brooklyn, NY 11232",
    lat: 40.650171,
    lng: -74.004750,
    price: "$",
    priceRange: "$1–10",
    summary: "Traditional Mexican bakery fare, pan dulce and champurrado.",
    review: "A great stop for traditional Mexican bakery fare. Be sure to try the pan dulce, Mexican sweet bread, alongside a cup of champurrado. This traditional hot drink combines corn masa, cinnamon, chocolate and piloncillo (unrefined cane sugar). A particularly comforting combination."
  },
  {
    id: "ricas-pupusas",
    name: "Ricas Pupusas & Mas",
    cuisine: "Salvadoran",
    neighbourhood: "Sunnyside",
    borough: "Queens",
    address: "47-55 47th St, Woodside, NY 11377",
    lat: 40.739444,
    lng: -73.918309,
    price: "$",
    priceRange: "$10–20",
    summary: "An understated pupusa spot that deserves more attention.",
    review: "An understated pupusa spot that deserves more attention. Order the revuelta, filled with pork, cheese and beans. Make sure to accompany it with the tomato sauce, hot sauce and pickled onions. A wonderful introduction to Salvadoran comfort food."
  },
  {
    id: "sarajevo-grill",
    name: "Sarajevo Grill",
    cuisine: "Bosnian",
    neighbourhood: "Astoria",
    borough: "Queens",
    address: "37-18 34th Ave, Long Island City, NY 11101",
    lat: 40.757017,
    lng: -73.921899,
    price: "$",
    priceRange: "$10–20",
    summary: "A neighbourhood introduction to Bosnian cuisine.",
    review: "A neighbourhood establishment that offers a wonderful introduction to Bosnian cuisine. It is particularly notable for representing a cuisine that remains relatively difficult to find in New York. Order the Bosnian burek and ćevapi, grilled skinless sausages that are a staple of the region."
  },
  {
    id: "cka-ka-qellu",
    name: "Çka Ka Qëllu",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "Bronx",
    address: "2321 Hughes Ave, Bronx, NY 10458",
    lat: 40.853934,
    lng: -73.888212,
    price: "$$",
    priceRange: "$20–40",
    summary: "A distinctive Albanian restaurant in the Bronx's Albanian enclave.",
    review: "Perhaps the quintessential Albanian restaurant in New York's Albanian enclave. The interior is particularly memorable, with wooden floors, walls and ceilings, carpets, jars and ceramics reminiscent of pre-communist Albania. Among our favourites are the feta, mantia, Albanian bread and the traditional mixed grill platter."
  },
  {
    id: "dea-burek",
    name: "Dea Burek",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "Bronx",
    address: "608 Crescent Ave, Bronx, NY 10458",
    lat: 40.853379,
    lng: -73.888548,
    price: "$",
    priceRange: "$1–10",
    summary: "A traditional burek shop reminiscent of Tirana.",
    review: "This burek shop is reminiscent of the traditional burek shops found throughout Tirana. The ordering process is similarly straightforward to visiting a pizzeria: choose your preferred variety from an assortment of fillings, including cheese, spinach and different meats. A great place to experience one of Albania's most beloved everyday foods."
  },
  {
    id: "mum-feteer",
    name: "Mum Feteer",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    address: "25-48 Steinway St, Astoria, NY 11103",
    lat: 40.766850,
    lng: -73.912895,
    price: "$$",
    priceRange: "$20–30",
    summary: "A quintessential feteer shop, with savoury and sweet pastries.",
    review: "Mum Feteer is the quintessential feteer shop in New York. Feteer is a traditional Egyptian layered pastry made by stretching dough paper-thin, folding it with ghee or butter, and baking it until crisp and flaky. There are plenty of fillings to choose from, but we recommend the beef: spiced beef, a copious amount of cheese, peppers and olives. The white sauce and hot sauce on the table elevate the meal further. If you're still hungry, the dessert feteers are decadent and make for a wonderful finish. If you're lucky, you'll catch the chefs putting on a show, spinning the feteer dough across their hands and tossing it between one another in an extraordinary display of athleticism, precision and coordination."
  },
  {
    id: "al-sham-sweets",
    name: "Al-Sham Sweets & Pastries",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    address: "24-39 Steinway St, Astoria, NY 11103",
    lat: 40.768086,
    lng: -73.911377,
    price: "$",
    priceRange: "$1–10",
    summary: "Egyptian sweets and pastries for those with a serious sweet tooth.",
    review: "A bakery devoted to Egyptian sweets and pastries, and particularly suited to those with a serious sweet tooth. We recommend the basbousa, a dense, moist semolina cake soaked in syrup and topped with almonds and coconut. A word of warning: the syrup is generous and will leave your fingers sticky, so make sure you have a napkin handy."
  },
  {
    id: "arth-aljanathain",
    name: "Arth Aljanathain",
    cuisine: "Yemeni",
    neighbourhood: "Van Nest",
    borough: "Bronx",
    address: "700 Rhinelander Ave, Bronx, NY 10462",
    lat: 40.847385,
    lng: -73.866674,
    price: "$$",
    priceRange: "$20–40",
    summary: "Yemeni mandi, maraq and taboon in the Bronx.",
    review: "A Yemeni restaurant in Van Nest, not far from the Bronx Zoo. With each meal, they bring a bowl of maraq, a broth seasoned with spices and lemon, alongside taboon, a large flatbread. We recommend the mandi: tender chicken served over a bed of deeply flavourful rice. The name is associated with the Arabic word for dew, a reference to the tenderness of the meat."
  },
  {
    id: "birria-landia",
    name: "Birria-Landia",
    cuisine: "Mexican",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    address: "77-05 Roosevelt Ave, Jackson Heights, NY 11372",
    lat: 40.747414,
    lng: -73.888446,
    price: "$",
    priceRange: "$10–20",
    summary: "Some of the city's most flavourful Tijuana-style birria.",
    review: "Birria-Landia has been a household name ever since the New York Times ventured beyond its usual stomping grounds on the Upper East Side and around Prospect Park to discover that Queens has some excellent food, too. The Times' occasional cosplay as a real New Yorker does little to diminish Birria-Landia's greatness. It serves some of the most flavourful Tijuana-style birria in the city, and at around $3.50 per taco, the value is hard to beat. The meat is deeply spiced, with an intense cinnamon undertone, while the consommé makes the whole experience. One of the best meals in the city."
  },
  {
    id: "nepali-bhanchha-ghar",
    name: "Nepali Bhanchha Ghar",
    cuisine: "Nepalese",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    address: "74-15 Roosevelt Ave, Jackson Heights, NY 11372",
    lat: 40.747101,
    lng: -73.890901,
    price: "$",
    priceRange: "$10–20",
    summary: "Fantastic Nepalese food, especially momos and sel roti.",
    review: "Fantastic Nepalese food, with the momos an absolute must-order. We would also recommend the sel roti, a traditional Nepalese ring-shaped sweet fried bread made from rice batter. Crisp on the outside and soft within, it is served here with a tomato sauce. Particularly enjoyable on a warm day."
  },
  {
    id: "ny-lhasa-liang-fen",
    name: "NY Lhasa Liang Fen",
    cuisine: "Tibetan",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    address: "74-17 Roosevelt Ave, Jackson Heights, NY 11372",
    lat: 40.747053,
    lng: -73.890828,
    flagSide: "left",
    price: "$$",
    priceRange: "$15–25",
    summary: "Tibetan momos, thenthuk and tingmo in Jackson Heights.",
    review: "Named after Tibet's holiest city, NY Lhasa clearly holds a special place in the lives of many Tibetan New Yorkers. You'll often see monks from the nearby monastery eating here. The momos are terrific and come steamed, fried or ‘C’ style; the C on the menu means chilli, and in this case the momos are fried before being tossed in a spicy Tibetan hot sauce. We would also recommend the fried thenthuk, a flavourful chicken dish with mushrooms, bell peppers and thick, hand-cut noodles. The food can be relatively spicy, so order some tingmo, a steamed Tibetan bread that makes a great addition to the meal."
  },
  {
    id: "kebab-king",
    name: "Kebab King",
    cuisine: "Indian & Pakistani",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    address: "73-01 37th Rd, Jackson Heights, NY 11372",
    lat: 40.747332,
    lng: -73.892215,
    price: "$",
    priceRange: "$10–20",
    summary: "Kebabs, momos and lassi overlooking the 74th Street transit hub.",
    review: "A favourite of Mayor Mamdani's, Kebab King is well worth a visit. Tucked away on the second floor, it offers the opportunity to sit overlooking the busy streets around the 74th Street–Roosevelt Avenue transit hub. The food is excellent: spicy kebabs and momos pair particularly well with a sweet lassi. The upstairs setting also makes for a great vantage point from which to watch the neighbourhood go by."
  },
  {
    id: "lhasa-fast-food",
    name: "Lhasa Fast Food",
    cuisine: "Tibetan",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    address: "76-03 37th Ave, Jackson Heights, NY 11372",
    lat: 40.749354,
    lng: -73.889748,
    price: "$",
    priceRange: "$10–20",
    summary: "A lowkey Tibetan spot with amazing momos and breads, away from the Roosevelt Avenue rush.",
    review: "A lowkey Tibetan restaurant on 37th Avenue, insulated from the noise of the 7 train running above Roosevelt Avenue and from the crowds below. This place has amazing momos as well as breads. We particularly enjoyed the Amdo bread, a crusty, leavened Tibetan bread from the Amdo region of northeastern Tibet. Theirs had a slightly chewy interior and dark charred spots, like leopard spotting. We also enjoyed the laphing, a cold mung bean starch noodle with a very spicy sauce. It is definitely worth getting the bodja, a Tibetan milk tea which pairs well with the meal."
  },
  {
    id: "marakand",
    name: "Marakand",
    cuisine: "Bukharan Uzbek",
    neighbourhood: "Rego Park",
    borough: "Queens",
    address: "98-98 Queens Blvd, Rego Park, NY 11374",
    lat: 40.727120,
    lng: -73.854985,
    price: "$$",
    priceRange: "$20–40",
    summary: "Great Bukharan cooking, with generous plov and juicy lyulya kebabs.",
    review: "A great Bukharan Jewish restaurant offering amazing Uzbek staples: manti, plov and samsa. The plov is always served in generous portions, and the lyulya kebabs were incredible and juicy. They also serve gözleme, a Turkic flatbread."
  },
  {
    id: "cheburechnaya",
    name: "Cheburechnaya",
    cuisine: "Bukharan Uzbek",
    neighbourhood: "Rego Park",
    borough: "Queens",
    address: "92-09 63rd Dr, Rego Park, NY 11374",
    lat: 40.727668,
    lng: -73.864085,
    price: "$$",
    priceRange: "$20–40",
    summary: "Come for the chebureki, stay for the manti and one of the city's best plovs.",
    review: "Because the restaurant is named for the cheburek, a large, crispy, half-moon fried turnover made from thin unleavened dough stuffed with seasoned ground meat and onions, this was the first thing that I tried. However, the show was stolen by the manti, an Uzbek dumpling, and the plov. I went with a friend, and the plov would have been enough for both of us. It had a fairly intense lamb flavour, given that the rice was cooked in lamb fat. I would consider this one of the best plovs in the city. Make sure you like the taste of lamb if you order it. You will always leave this place stuffed and happy."
  },
  {
    id: "euroasia-cafe",
    name: "Euroasia Cafe",
    cuisine: "Former Soviet",
    neighbourhood: "Brighton Beach",
    borough: "Brooklyn",
    address: "602 Brighton Beach Ave, Brooklyn, NY 11235",
    lat: 40.577405,
    lng: -73.961286,
    price: "$$",
    priceRange: "$20–40",
    summary: "Uzbek, Caucasian and Russian dishes side by side, with especially good kebabs.",
    review: "Euroasia Cafe sits somewhere between cuisines, with Uzbek dishes alongside Caucasian and Russian ones. Some of the dishes are distinctly Uzbek, like the carrot salad, while others are more Russian, like beef stroganoff. Fairly good, especially the kebabs."
  },
  {
    id: "little-georgia",
    name: "Little Georgia",
    cuisine: "Georgian",
    neighbourhood: "Brighton Beach",
    borough: "Brooklyn",
    address: "3089 Brighton 6th St, Brooklyn, NY 11235",
    lat: 40.577291,
    lng: -73.961257,
    flagSide: "left",
    price: "$",
    priceRange: "$10–20",
    summary: "A Georgian bakery serving freshly made Adjaruli khachapuri near the boardwalk.",
    review: "This Georgian bakery is certainly worth checking out. We recommend the khachapuri, a true Georgian staple: a sort of cheese boat filled with salted white Georgian cheeses like sulguni and imeruli. Theirs is Adjaruli style, the canoe-shaped bread, with the cheese topped with butter and an egg yolk. They make it fresh, so allow around 15 minutes, which is just enough time to walk on the Brighton Beach boardwalk and take in the Atlantic views."
  },
  {
    id: "mei-lai-wah",
    name: "Mei Lai Wah",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    address: "41 Mott St, New York, NY 10013",
    lat: 40.715173,
    lng: -73.998906,
    price: "$",
    priceRange: "$1–10",
    summary: "A very affordable Chinatown bakery that does a few things extremely well, led by its pineapple bun with roast pork.",
    review: "A very affordable bakery that does a limited number of items extremely well. When I went, I found two items on the menu: the pineapple bun with roast pork and the baked roast pork bun. The pineapple bun is a classic Cantonese creation, pairing a soft, sweet milk-bread bun with a crackly, sugary crust, and here it is filled with savoury char siu barbecue pork. There is no pineapple involved; the name comes from the way the crust looks. The parts of the bun without pork, like the edges, can feel like a dessert, while the middle feels more like a savoury meal. Despite typically not liking it when sweet and savoury things merge, I was a huge fan of this one. The pineapple bun was $3.30 and the regular was $2.75, making it one of the best deals in the city. The bakery has recently gone fairly viral, so there is often a line. The ordering process is partially automated and takes credit cards, often a feature of going viral. Unlike at most places, though, going viral has some upsides here: because of the increased volume, you can count on getting a piping fresh bun. This place is definitely worth checking out."
  },
  {
    id: "hk-wonton-garden",
    name: "H.K. Wonton Garden",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    address: "79 Mulberry St, New York, NY 10013",
    lat: 40.716421,
    lng: -73.999161,
    price: "$",
    priceRange: "$10–20",
    summary: "A massive menu from a small kitchen. Get the classic wonton soup for its light but deeply savoury broth.",
    review: "This place has a massive menu, despite its relatively small kitchen and dining room. I would definitely recommend the wonton soup. While there are pages and pages of modifications and additions that you can make, my best experience there has been with the classic wonton soup. The broth is what truly sets it apart: it is light, yet deeply salty and savoury. The wontons are flavourful and well put together."
  },
  {
    id: "shanghai-you-garden",
    name: "Shanghai You Garden",
    cuisine: "Chinese",
    neighbourhood: "Flushing",
    borough: "Queens",
    address: "135-33 40th Rd, Flushing, NY 11354",
    lat: 40.758892,
    lng: -73.830471,
    flagSide: "left",
    price: "$",
    priceRange: "$10–20",
    summary: "My favourite xiao long bao so far, along with a broad Shanghainese menu in the middle of Flushing.",
    review: "So far, this has been my favourite xiao long bao, the Shanghainese soup dumpling. The restaurant offers a great selection of Shanghainese cuisine in the middle of Flushing, and I particularly enjoyed the thick-cut noodles with beef. There is a special, permanent dine-in promotion: if you order more than $10, you get a free order of xiao long bao for the table. Because it is one order per table, it stretches much further for a party of two than for a party of ten."
  },
  {
    id: "new-world-mall",
    name: "New World Mall",
    cuisine: "Chinese",
    neighbourhood: "Flushing",
    borough: "Queens",
    address: "136-20 Roosevelt Ave, Flushing, NY 11354",
    lat: 40.759160,
    lng: -73.829252,
    alsoServes: ["Uyghur", "Korean"],
    price: "$",
    priceRange: "$10–20",
    summary: "A huge basement food court with Chinese regional cooking, including Xinjiang, plus Taiwanese and Korean food.",
    review: "New World Mall is a massive mall, with hair salons, clothing shops and grocery stores on levels one and two. In the basement there is a huge food court, with cuisines from many Chinese provinces, including Xinjiang, the home of Uyghur cooking, as well as food from Korea and Taiwan. It is an easy place to try several regional styles in a single visit, and it is definitely worth checking out."
  },
  {
    id: "trini-delite",
    name: "Trini Delite Roti Shop",
    cuisine: "Trinidadian",
    neighbourhood: "South Richmond Hill",
    borough: "Queens",
    address: "110-02 Liberty Ave, South Richmond Hill, NY 11419",
    lat: 40.684226,
    lng: -73.831883,
    price: "$",
    priceRange: "$1–10",
    summary: "A Trinidadian roti shop where doubles, curried chickpeas between two pieces of fried flatbread, are the thing to get.",
    review: "This is a roti and doubles shop, and doubles are the thing to get. A classic Trinidadian street food with Indian roots, doubles are curried chickpeas (channa) sandwiched between two soft, deep-fried flatbreads (bara) and finished with chutneys and sauces. You can adjust the toppings to your liking, asking for more of the sweet, savoury, salty or spicy chutneys and sauces."
  },
  {
    id: "village-cafe",
    name: "Village Cafe",
    cuisine: "Azerbaijani",
    neighbourhood: "Brighton Beach",
    borough: "Brooklyn",
    address: "1077 Brighton Beach Ave, Brooklyn, NY 11235",
    lat: 40.578377,
    lng: -73.957251,
    price: "$$",
    priceRange: "$20–40",
    summary: "Relatively affordable and very tasty Azeri cooking, with a standout chicken tabaka and juicy lulya kebabs.",
    review: "A relatively affordable and very tasty Azeri restaurant. When we went, they gave us a complimentary soup to start. I am not sure what it was, but it was lemony and had a distinctive dill taste. The chicken tabaka really stood out: chicken that is flattened and pan-fried under a heavy weight for shatteringly crisp skin and juicy meat. It is traditionally a Georgian dish, but it is popular all across the Caucasus. It was crispy, flavourful and succulent. I also enjoyed the chicken lulya kebab, an Azeri favourite. The name comes from the Persian word lula, meaning a tube or barrel, after its shape. It is seasoned with onion, garlic, parsley, sumac, cumin, coriander and paprika. It was flavourful and really juicy; I'm not sure how they got it so juicy."
  },
  {
    id: "kashkar-cafe",
    name: "Kashkar Cafe",
    cuisine: "Uyghur",
    neighbourhood: "Brighton Beach",
    borough: "Brooklyn",
    address: "1141 Brighton Beach Ave, Brooklyn, NY 11235",
    lat: 40.577802,
    lng: -73.955471,
    price: "$$",
    priceRange: "$20–30",
    summary: "A low-key Uyghur spot for fried manti, naan, lamb kebabs and great lagman.",
    review: "A low-key Uyghur place. I would recommend the fried manti (dumplings), the non (naan bread) and the lamb kebab; the onions make a great addition to the kebab. The lagman, a Central Asian dish of hand-pulled noodles with meat and vegetables, is also great there."
  },
  {
    id: "fitchi-house",
    name: "Fitchi House",
    cuisine: "Turkmen",
    neighbourhood: "Coney Island",
    borough: "Brooklyn",
    address: "1005 Surf Ave, Brooklyn, NY 11224",
    lat: 40.575687,
    lng: -73.978343,
    price: "$",
    priceRange: "$10–20",
    summary: "The city's only Turkmen spot, hidden at the back of a steakhouse. Get the fitchi, a juicy baked meat pie.",
    review: "This is the city's only Turkmen place, and it is literally a hidden gem, emphasis on the hidden. Fitchi House is at the back of a Coney Island steakhouse. Allow five minutes to find it once you get there, and if you get confused, ask the steakhouse staff. It is a small kitchen overlooking a couple of tables, and the chef brings you the food. They could not be more friendly. There were two things on the menu when I went: a beef and onion stew, a soup with bread croutons mixed in, and fitchi. Fitchi is a traditional Turkmen baked meat pie; theirs has unleavened wheat dough wrapped around a juicy filling of chopped beef and seasonings, and it is definitely worth getting. You eat the meal with a painted, very circular wooden spoon. The restaurant was incredibly cool, and the experience was irreplaceable."
  },
  {
    id: "stolovaya",
    name: "Stolovaya",
    cuisine: "Russian",
    neighbourhood: "Gravesend",
    borough: "Brooklyn",
    address: "813 Avenue U, Brooklyn, NY 11223",
    lat: 40.598312,
    lng: -73.962577,
    price: "$$",
    priceRange: "$20–30",
    summary: "A community pillar since 2000, styled like a Soviet canteen. The Siberian pelmeni are always a great choice.",
    review: "Stolovaya is a Russian restaurant and a community pillar, open since 2000. The name translates to dining room, or canteen, in Russian, and it is made to look like a Soviet-era canteen. The Siberian pelmeni are always a great choice. You can also get some dishes with more unusual meats, such as rabbit. PETA, beware."
  }
];


/* ---------------------------------------------------------
   3. CULTURAL AREAS
   Approximate editorial shapes, not official boundaries.
   Newer shapes follow the streets where each community's
   shops and restaurants cluster.
   flagAt is the point near the middle of an area where its
   flag stands when All cuisines is selected. Optional:
   label renames the area in the hover tooltip, and also
   lists other neighbourhood menu choices that should show
   the area.
   --------------------------------------------------------- */

const culturalAreas = [
  {
    id: "chinatown",
    name: "Chinatown",
    cuisines: ["Chinese"],
    flagAt: [40.71524, -73.99481],
    polygon: [[40.7192,-73.9981],[40.7163,-73.9893],[40.7139,-73.9896],[40.7118,-73.9955],[40.7122,-73.9980],[40.7146,-74.0005]]
  },
  {
    id: "chinatown-malaysian",
    name: "Chinatown",
    cuisines: ["Malaysian"],
    flagAt: [40.71528, -73.99839],
    polygon: [[40.71510,-73.99778],[40.71481,-73.99728],[40.71455,-73.99729],[40.71437,-73.99755],[40.71448,-73.99816],[40.71398,-73.99828],[40.71370,-73.99851],[40.71363,-73.99894],[40.71381,-73.99931],[40.71414,-73.99940],[40.71598,-73.99900],[40.71673,-73.99869],[40.71699,-73.99841],[40.71701,-73.99797],[40.71680,-73.99764],[40.71647,-73.99761],[40.71589,-73.99786],[40.71580,-73.99758],[40.71548,-73.99741],[40.71516,-73.99758]]
  },
  {
    id: "flushing",
    name: "Flushing",
    cuisines: ["Chinese"],
    flagAt: [40.75310, -73.82453],
    polygon: [[40.76404,-73.83461],[40.76431,-73.83427],[40.76488,-73.82930],[40.76360,-73.82628],[40.76023,-73.82271],[40.75771,-73.81841],[40.75333,-73.81639],[40.73963,-73.81459],[40.73928,-73.81496],[40.73930,-73.81672],[40.74307,-73.82068],[40.74268,-73.82636],[40.74300,-73.82681],[40.74595,-73.82681],[40.75277,-73.82984],[40.75419,-73.83359],[40.75839,-73.83559]]
  },
  {
    id: "flushing-korean",
    name: "Flushing",
    cuisines: ["Korean"],
    flagAt: [40.76367, -73.81902],
    polygon: [[40.77143,-73.82725],[40.77166,-73.82699],[40.77156,-73.82662],[40.76893,-73.82398],[40.76286,-73.80168],[40.76255,-73.80145],[40.76175,-73.80165],[40.76153,-73.80200],[40.76153,-73.80899],[40.76123,-73.81546],[40.75739,-73.82157],[40.75736,-73.82198],[40.75994,-73.82765],[40.76303,-73.82855]]
  },
  {
    id: "bensonhurst",
    name: "Bensonhurst",
    cuisines: ["Chinese"],
    flagAt: [40.61001, -73.99205],
    polygon: [[40.62089,-73.98963],[40.62094,-73.98903],[40.61524,-73.98023],[40.61480,-73.98018],[40.61024,-73.98503],[40.59989,-73.99001],[40.59968,-73.99037],[40.59958,-73.99197],[40.60593,-74.00453],[40.60635,-74.00467],[40.60802,-74.00349],[40.61071,-74.00001]]
  },
  {
    id: "sunset-park",
    name: "Sunset Park",
    cuisines: ["Mexican"],
    flagAt: [40.65075, -74.00600],
    polygon: [[40.66277,-73.99668],[40.66279,-73.99614],[40.66099,-73.99394],[40.66065,-73.99390],[40.65415,-73.99950],[40.64733,-74.00632],[40.63933,-74.01482],[40.63927,-74.01529],[40.63997,-74.01679],[40.64154,-74.01838],[40.64188,-74.01837],[40.64807,-74.01128],[40.65487,-74.00478]]
  },
  {
    id: "sunset-park-chinese",
    name: "Sunset Park",
    cuisines: ["Chinese"],
    flagAt: [40.63917, -74.00564],
    polygon: [[40.64627,-73.99834],[40.64595,-73.99805],[40.64245,-73.99885],[40.63774,-74.00234],[40.63472,-74.00205],[40.63445,-74.00228],[40.63155,-74.01258],[40.63167,-74.01301],[40.63327,-74.01411],[40.63357,-74.01408],[40.63809,-74.00936],[40.64329,-74.00956],[40.64354,-74.00936],[40.64506,-74.00551],[40.64646,-74.00001]]
  },
  {
    id: "sunnyside",
    name: "Sunnyside",
    cuisines: ["Salvadoran"],
    flagAt: [40.74127, -73.91822],
    polygon: [[40.74074,-73.91962],[40.74037,-73.92064],[40.74033,-73.92145],[40.74075,-73.92206],[40.74137,-73.92211],[40.74183,-73.92156],[40.74264,-73.91938],[40.74311,-73.91931],[40.74384,-73.91879],[40.74408,-73.91775],[40.74362,-73.91677],[40.74403,-73.91567],[40.74407,-73.91486],[40.74366,-73.91424],[40.74304,-73.91419],[40.74257,-73.91473],[40.74185,-73.91663],[40.73904,-73.91700],[40.73830,-73.91738],[40.73771,-73.91813],[40.73769,-73.91922],[40.73827,-73.92000],[40.73910,-73.92002],[40.73968,-73.91972]]
  },
  {
    id: "astoria",
    name: "Astoria",
    cuisines: ["Bosnian"],
    flagAt: [40.76220, -73.91895],
    polygon: [[40.75535,-73.93572],[40.75549,-73.93633],[40.75591,-73.93663],[40.75638,-73.93645],[40.75661,-73.93590],[40.75760,-73.92273],[40.76335,-73.92183],[40.76364,-73.92160],[40.76530,-73.91835],[40.76557,-73.91827],[40.76598,-73.91743],[40.76582,-73.91646],[40.76333,-73.91149],[40.76270,-73.91092],[40.76195,-73.91111],[40.76153,-73.91193],[40.76167,-73.91291],[40.76270,-73.91504],[40.76225,-73.91508],[40.75635,-73.92098],[40.75623,-73.92161],[40.75637,-73.92205]]
  },
  {
    id: "fordham",
    name: "Fordham",
    cuisines: ["Albanian"],
    flagAt: [40.85590, -73.88870],
    polygon: [[40.85312,-73.88759],[40.85257,-73.88796],[40.85181,-73.88906],[40.85177,-73.88983],[40.85216,-73.89040],[40.85275,-73.89045],[40.85403,-73.88988],[40.85423,-73.89022],[40.85471,-73.89030],[40.85499,-73.89002],[40.85544,-73.89099],[40.85596,-73.89104],[40.85636,-73.89060],[40.85639,-73.88992],[40.85603,-73.88848],[40.85823,-73.88682],[40.85859,-73.88621],[40.85852,-73.88545],[40.85805,-73.88498],[40.85747,-73.88508],[40.85567,-73.88644],[40.85557,-73.88566],[40.85530,-73.88508],[40.85479,-73.88492],[40.85435,-73.88528],[40.85429,-73.88564],[40.85389,-73.88503],[40.85341,-73.88504],[40.85306,-73.88549],[40.85307,-73.88612],[40.85336,-73.88703]]
  },
  {
    id: "pelham-parkway-albanian",
    name: "Pelham Parkway",
    cuisines: ["Albanian"],
    flagAt: [40.85462, -73.86350],
    polygon: [[40.85499,-73.86636],[40.85567,-73.85788],[40.85537,-73.85598],[40.85651,-73.85621],[40.85695,-73.85607],[40.85718,-73.85557],[40.85707,-73.85499],[40.85669,-73.85469],[40.85491,-73.85433],[40.85482,-73.85416],[40.85424,-73.85403],[40.85395,-73.85429],[40.85284,-73.85443],[40.85245,-73.85471],[40.85231,-73.85527],[40.85253,-73.85579],[40.85296,-73.85597],[40.85377,-73.85586],[40.85412,-73.85788],[40.85388,-73.86190],[40.85341,-73.86645],[40.85217,-73.86652],[40.85173,-73.86679],[40.85157,-73.86739],[40.85177,-73.86796],[40.85223,-73.86818],[40.85357,-73.86810],[40.85390,-73.86839],[40.85448,-73.86824],[40.85458,-73.86804],[40.85743,-73.86788],[40.85787,-73.86761],[40.85803,-73.86701],[40.85783,-73.86644],[40.85737,-73.86622]]
  },
  {
    id: "steinway",
    name: "Steinway",
    cuisines: ["Egyptian"],
    flagAt: [40.76675, -73.91295],
    polygon: [[40.7701,-73.9117],[40.7692,-73.9089],[40.7634,-73.9142],[40.7643,-73.9170]]
  },
  {
    id: "van-nest",
    name: "Van Nest",
    cuisines: ["Yemeni"],
    flagAt: [40.84440, -73.86985],
    polygon: [[40.84683,-73.86231],[40.84678,-73.86154],[40.84633,-73.86104],[40.84575,-73.86111],[40.84537,-73.86169],[40.84437,-73.86623],[40.84228,-73.86631],[40.84181,-73.86659],[40.84162,-73.86723],[40.84184,-73.86785],[40.84232,-73.86809],[40.84310,-73.86806],[40.84312,-73.86862],[40.84343,-73.86898],[40.84389,-73.86890],[40.84336,-73.87121],[40.84342,-73.87198],[40.84388,-73.87246],[40.84446,-73.87239],[40.84484,-73.87179],[40.84569,-73.86795],[40.84671,-73.86791],[40.84658,-73.86885],[40.84669,-73.86951],[40.84713,-73.86988],[40.84764,-73.86973],[40.84792,-73.86915],[40.84809,-73.86783],[40.84963,-73.86774],[40.85010,-73.86745],[40.85028,-73.86681],[40.85006,-73.86619],[40.84957,-73.86596],[40.84833,-73.86604],[40.84852,-73.86465],[40.84841,-73.86399],[40.84797,-73.86362],[40.84746,-73.86377],[40.84711,-73.86485],[40.84688,-73.86444],[40.84632,-73.86441]]
  },
  {
    id: "jackson-heights-colombian",
    name: "Jackson Heights",
    cuisines: ["Colombian"],
    flagAt: [40.74942, -73.87804],
    polygon: [[40.74816,-73.87602],[40.74771,-73.87636],[40.74758,-73.87702],[40.74774,-73.87739],[40.74766,-73.87945],[40.74748,-73.88217],[40.74687,-73.88625],[40.74696,-73.88683],[40.74733,-73.88716],[40.74778,-73.88704],[40.74803,-73.88655],[40.74824,-73.88513],[40.74883,-73.88474],[40.74892,-73.88539],[40.74944,-73.88585],[40.75005,-73.88569],[40.75040,-73.88501],[40.75053,-73.88417],[40.75584,-73.88495],[40.75621,-73.88481],[40.75639,-73.88437],[40.75629,-73.88389],[40.75596,-73.88365],[40.75072,-73.88289],[40.75125,-73.87658],[40.75189,-73.87326],[40.75180,-73.87245],[40.75130,-73.87197],[40.75068,-73.87209],[40.75031,-73.87274],[40.74974,-73.87573]]
  },
  {
    id: "jackson-heights-ecuadorian",
    name: "Jackson Heights",
    cuisines: ["Ecuadorian"],
    flagAt: [40.74755, -73.88095],
    polygon: [[40.74818,-73.88439],[40.74834,-73.88389],[40.74821,-73.88347],[40.74856,-73.87920],[40.74942,-73.87472],[40.74956,-73.87288],[40.74943,-73.87229],[40.74901,-73.87200],[40.74856,-73.87218],[40.74834,-73.87272],[40.74821,-73.87438],[40.74734,-73.87897],[40.74699,-73.88318],[40.74646,-73.88318],[40.74608,-73.88339],[40.74592,-73.88389],[40.74608,-73.88439],[40.74688,-73.88460],[40.74674,-73.88626],[40.74600,-73.89042],[40.74608,-73.89102],[40.74646,-73.89138],[40.74692,-73.89128],[40.74720,-73.89078],[40.74795,-73.88658]]
  },
  {
    id: "jackson-heights-mexican",
    name: "Jackson Heights",
    cuisines: ["Mexican"],
    flagOffset: -0.008,
    flagAt: [40.74829, -73.88408],
    polygon: [[40.7486,-73.8900],[40.7497,-73.8765],[40.7474,-73.8765],[40.7463,-73.8900]]
  },
  {
    id: "jackson-heights-nepalese",
    name: "Jackson Heights",
    cuisines: ["Nepalese"],
    flagOffset: -0.003,
    flagAt: [40.74638, -73.88980],
    polygon: [[40.7478,-73.8917],[40.7478,-73.8880],[40.7462,-73.8878],[40.7462,-73.8915]]
  },
  {
    id: "jackson-heights-tibetan",
    name: "Jackson Heights",
    cuisines: ["Tibetan"],
    flagOffset: 0.003,
    flagAt: [40.74889, -73.88963],
    polygon: [[40.7497,-73.8920],[40.7497,-73.8892],[40.7460,-73.8893],[40.7460,-73.8918]]
  },
  {
    id: "jackson-heights-south-asian",
    name: "Jackson Heights",
    cuisines: ["Indian & Pakistani"],
    flagOffset: 0.008,
    flagAt: [40.74807, -73.89273],
    polygon: [[40.7497,-73.8932],[40.7497,-73.8905],[40.7468,-73.8903],[40.7468,-73.8930]]
  },
  {
    id: "corona-ecuadorian",
    name: "Corona",
    cuisines: ["Ecuadorian"],
    flagAt: [40.75685, -73.86719],
    polygon: [[40.75291,-73.86510],[40.75266,-73.86548],[40.75269,-73.86597],[40.75297,-73.86630],[40.75642,-73.86778],[40.75665,-73.86944],[40.75628,-73.87287],[40.75642,-73.87357],[40.75690,-73.87394],[40.75743,-73.87376],[40.75772,-73.87313],[40.75811,-73.86952],[40.75787,-73.86797],[40.75885,-73.86215],[40.75878,-73.86143],[40.75834,-73.86099],[40.75779,-73.86108],[40.75745,-73.86165],[40.75660,-73.86649],[40.75329,-73.86506]]
  },
  {
    id: "elmhurst-thai",
    name: "Elmhurst",
    cuisines: ["Thai"],
    flagAt: [40.74333, -73.88689],
    polygon: [[40.74345,-73.88340],[40.74327,-73.88303],[40.74295,-73.88294],[40.74266,-73.88317],[40.74259,-73.88360],[40.74293,-73.88589],[40.74278,-73.88647],[40.74279,-73.88770],[40.74251,-73.88789],[40.74241,-73.88837],[40.74259,-73.88881],[40.74264,-73.88966],[40.74306,-73.89006],[40.74357,-73.88996],[40.74388,-73.88941],[40.74399,-73.88880],[40.74434,-73.88856],[40.74444,-73.88808],[40.74417,-73.88761],[40.74414,-73.88633],[40.74378,-73.88567]]
  },
  {
    id: "elmhurst-malaysian",
    name: "Elmhurst",
    cuisines: ["Malaysian"],
    flagAt: [40.74137, -73.88173],
    polygon: [[40.74203,-73.88160],[40.74137,-73.88028],[40.74097,-73.87994],[40.74049,-73.88006],[40.74023,-73.88059],[40.74033,-73.88122],[40.74129,-73.88332],[40.74177,-73.88340],[40.74216,-73.88301],[40.74246,-73.88298],[40.74268,-73.88263],[40.74265,-73.88218]]
  },
  {
    id: "elmhurst-indonesian",
    name: "Elmhurst",
    cuisines: ["Indonesian"],
    flagAt: [40.74177, -73.87824],
    polygon: [[40.73722,-73.87415],[40.73689,-73.87390],[40.73652,-73.87404],[40.73634,-73.87447],[40.73617,-73.87740],[40.73584,-73.87823],[40.73609,-73.87897],[40.73689,-73.87997],[40.73747,-73.88027],[40.73804,-73.87994],[40.73817,-73.87950],[40.74135,-73.87917],[40.74163,-73.88019],[40.74202,-73.88076],[40.74261,-73.88080],[40.74304,-73.88028],[40.74307,-73.87951],[40.74277,-73.87841],[40.74233,-73.87728],[40.74188,-73.87679],[40.74129,-73.87686],[40.74092,-73.87745],[40.74096,-73.87807],[40.73797,-73.87838],[40.73717,-73.87741],[40.73732,-73.87463]]
  },
  {
    id: "south-williamsburg-jewish",
    name: "South Williamsburg",
    cuisines: ["Jewish"],
    flagAt: [40.70365, -73.95792],
    polygon: [[40.70888,-73.96812],[40.70953,-73.96444],[40.70863,-73.96225],[40.70802,-73.95983],[40.70699,-73.95786],[40.70609,-73.95028],[40.70445,-73.94880],[40.70264,-73.94751],[40.70032,-73.94994],[40.69862,-73.95374],[40.69801,-73.95717],[40.69816,-73.95951],[40.69994,-73.96188],[40.70325,-73.96430],[40.70594,-73.96739]]
  },
  {
    id: "rego-park-uzbek",
    name: "Rego Park",
    cuisines: ["Bukharan Uzbek"],
    flagAt: [40.72950, -73.85608],
    polygon: [[40.72512,-73.85982],[40.72553,-73.86037],[40.72612,-73.86037],[40.72654,-73.85983],[40.72713,-73.85801],[40.72773,-73.85968],[40.72750,-73.86265],[40.72667,-73.86353],[40.72666,-73.86462],[40.72724,-73.86540],[40.72861,-73.86534],[40.72953,-73.86495],[40.72997,-73.86382],[40.73016,-73.85991],[40.73277,-73.85744],[40.73304,-73.85686],[40.73325,-73.85055],[40.73453,-73.84969],[40.73489,-73.84914],[40.73484,-73.84842],[40.73442,-73.84795],[40.73387,-73.84801],[40.72979,-73.85065],[40.72790,-73.85287],[40.72772,-73.85155],[40.72731,-73.85071],[40.72657,-73.85050],[40.72593,-73.85103],[40.72576,-73.85201],[40.72625,-73.85555],[40.72512,-73.85905]]
  },
  {
    id: "south-brooklyn-uzbek",
    name: "South Brooklyn",
    cuisines: ["Bukharan Uzbek"],
    label: "Uzbek",
    also: ["Brighton Beach", "Sheepshead Bay"],
    flagAt: [40.60301, -73.95893],
    polygon: [[40.62678,-73.96671],[40.62712,-73.96626],[40.62692,-73.96356],[40.62666,-73.96319],[40.60966,-73.95862],[40.60122,-73.94719],[40.59842,-73.94700],[40.57842,-73.95380],[40.57628,-73.95517],[40.57588,-73.96377],[40.57620,-73.96421],[40.58198,-73.96421],[40.59679,-73.96658],[40.60297,-73.98281],[40.60577,-73.98311],[40.60610,-73.98284],[40.61073,-73.96524]]
  },
  {
    id: "brighton-russian",
    name: "Brighton Beach",
    cuisines: ["Russian"],
    also: ["Sheepshead Bay"],
    flagAt: [40.57508, -73.96731],
    polygon: [[40.57649,-73.96873],[40.58156,-73.96785],[40.59054,-73.96535],[40.59873,-73.96435],[40.59897,-73.96407],[40.60022,-73.95479],[40.59202,-73.93979],[40.59175,-73.93965],[40.58365,-73.94145],[40.58343,-73.94174],[40.58226,-73.95125],[40.57695,-73.95416],[40.57455,-73.96136],[40.57473,-73.96752],[40.57489,-73.96783]]
  },
  {
    id: "brighton-georgian",
    name: "Brighton Beach",
    cuisines: ["Georgian"],
    also: ["Sheepshead Bay"],
    flagAt: [40.59126, -73.97270],
    polygon: [[40.57593,-73.96773],[40.57619,-73.96806],[40.58192,-73.96835],[40.59086,-73.97531],[40.59788,-73.97982],[40.59817,-73.97977],[40.59937,-73.97847],[40.59944,-73.97803],[40.59024,-73.95583],[40.58523,-73.94482],[40.58495,-73.94465],[40.58325,-73.94505],[40.58303,-73.94536],[40.58254,-73.95138],[40.57881,-73.95874],[40.57566,-73.96119],[40.57553,-73.96153]]
  },
  {
    id: "sheepshead-azeri",
    name: "Sheepshead Bay",
    cuisines: ["Azerbaijani"],
    flagAt: [40.58798, -73.94995],
    polygon: [[40.58326,-73.94670],[40.58274,-73.95228],[40.57727,-73.95609],[40.57713,-73.95644],[40.57733,-73.95904],[40.57763,-73.95935],[40.58499,-73.95816],[40.59288,-73.96033],[40.59713,-73.96488],[40.59909,-73.96413],[40.59927,-73.96383],[40.59987,-73.95453],[40.59969,-73.95417],[40.59112,-73.95018],[40.58614,-73.94610],[40.58443,-73.94585]]
  },
  {
    id: "bay-ridge-italian",
    name: "Bay Ridge",
    cuisines: ["Italian"],
    flagAt: [40.62694, -74.02974],
    polygon: [[40.62183,-74.03109],[40.61745,-74.03303],[40.61716,-74.03335],[40.61713,-74.03385],[40.61737,-74.03423],[40.61775,-74.03427],[40.62215,-74.03232],[40.62439,-74.03152],[40.62502,-74.03167],[40.63214,-74.02880],[40.63457,-74.02708],[40.63494,-74.02648],[40.63487,-74.02572],[40.63442,-74.02523],[40.63383,-74.02532],[40.63161,-74.02691],[40.62458,-74.02973],[40.62412,-74.03027]]
  },
  {
    id: "bay-ridge-yemeni",
    name: "Bay Ridge",
    cuisines: ["Yemeni"],
    flagAt: [40.62734, -74.02392],
    polygon: [[40.62859,-74.02422],[40.63545,-74.02160],[40.63603,-74.02101],[40.63612,-74.02007],[40.63567,-74.01932],[40.63495,-74.01920],[40.63023,-74.02091],[40.62704,-74.02227],[40.62502,-74.02343],[40.62451,-74.02412],[40.62453,-74.02481],[40.62232,-74.02819],[40.62219,-74.02870],[40.62238,-74.02919],[40.62277,-74.02936],[40.62314,-74.02911],[40.62536,-74.02572],[40.62626,-74.02543],[40.62805,-74.02571],[40.63200,-74.02527],[40.63198,-74.02763],[40.63213,-74.02810],[40.63248,-74.02829],[40.63283,-74.02810],[40.63298,-74.02765],[40.63299,-74.02493],[40.63459,-74.02360],[40.63483,-74.02315],[40.63476,-74.02262],[40.63442,-74.02231],[40.63401,-74.02240],[40.63232,-74.02381]]
  },
  {
    id: "bay-ridge-palestinian",
    name: "Bay Ridge",
    cuisines: ["Palestinian"],
    flagAt: [40.63040, -74.02265],
    polygon: [[40.63506,-74.01901],[40.63117,-74.02137],[40.62808,-74.02264],[40.62603,-74.02303],[40.62228,-74.02448],[40.62191,-74.02486],[40.62186,-74.02548],[40.62216,-74.02596],[40.62262,-74.02602],[40.62633,-74.02459],[40.62831,-74.02423],[40.63012,-74.02349],[40.63032,-74.02737],[40.62886,-74.02834],[40.62862,-74.02872],[40.62865,-74.02921],[40.62894,-74.02954],[40.62932,-74.02950],[40.63098,-74.02839],[40.63411,-74.02702],[40.63440,-74.02669],[40.63442,-74.02619],[40.63417,-74.02582],[40.63379,-74.02578],[40.63120,-74.02692],[40.63100,-74.02313],[40.63554,-74.02049],[40.63587,-74.02005],[40.63587,-74.01943],[40.63553,-74.01900]]
  },
  {
    id: "tompkinsville-sri-lankan",
    name: "Tompkinsville",
    cuisines: ["Sri Lankan"],
    flagAt: [40.63363, -74.08601],
    polygon: [[40.63766,-74.07529],[40.62576,-74.07468],[40.62541,-74.07486],[40.62525,-74.07532],[40.62539,-74.07578],[40.62574,-74.07598],[40.63198,-74.07615],[40.63663,-74.07659],[40.63692,-74.07947],[40.63520,-74.08261],[40.63500,-74.08250],[40.63398,-74.08306],[40.63239,-74.08492],[40.63186,-74.08620],[40.63217,-74.08759],[40.63315,-74.08828],[40.63421,-74.08788],[40.63602,-74.08574],[40.63645,-74.08440],[40.63624,-74.08375],[40.63819,-74.08017],[40.63830,-74.07956],[40.63792,-74.07588]]
  },
  {
    id: "astoria-greek",
    name: "Astoria",
    cuisines: ["Greek"],
    flagAt: [40.77498, -73.91313],
    polygon: [[40.76074,-73.92211],[40.76040,-73.92268],[40.76047,-73.92340],[40.76144,-73.92561],[40.76158,-73.92690],[40.76235,-73.92752],[40.76322,-73.92725],[40.77118,-73.91975],[40.77393,-73.91616],[40.77455,-73.91739],[40.77511,-73.91770],[40.77811,-73.91690],[40.77824,-73.91659],[40.78025,-73.91927],[40.78107,-73.91974],[40.78191,-73.91931],[40.78228,-73.91823],[40.78195,-73.91713],[40.78005,-73.91453],[40.77733,-73.91188],[40.77701,-73.91075],[40.77642,-73.91014],[40.77522,-73.90705],[40.77342,-73.90405],[40.77143,-73.90141],[40.77060,-73.90096],[40.76977,-73.90141],[40.76942,-73.90250],[40.76977,-73.90359],[40.77162,-73.90602],[40.77275,-73.90791],[40.76945,-73.90829],[40.76913,-73.90951],[40.77248,-73.91371],[40.76974,-73.91732],[40.76695,-73.91992],[40.76488,-73.91562],[40.76437,-73.91516],[40.76375,-73.91531],[40.76340,-73.91598],[40.76352,-73.91678],[40.76474,-73.91928],[40.76468,-73.92205],[40.76247,-73.92415],[40.76173,-73.92246],[40.76129,-73.92202]]
  },
  {
    id: "dominican-manhattan",
    name: "Washington Heights & Inwood",
    cuisines: ["Dominican"],
    flagAt: [40.84911, -73.93373],
    polygon: [[40.83228,-73.94454],[40.83259,-73.94477],[40.84067,-73.94008],[40.85011,-73.93716],[40.85512,-73.93355],[40.86061,-73.92926],[40.86529,-73.92647],[40.86967,-73.91919],[40.87217,-73.91539],[40.87218,-73.91503],[40.87098,-73.91283],[40.87067,-73.91276],[40.85639,-73.92673],[40.83993,-73.93392],[40.83190,-73.93893],[40.83178,-73.93924]]
  },
  {
    id: "dominican-bronx",
    name: "West Bronx",
    cuisines: ["Dominican"],
    flagAt: [40.84950, -73.91248],
    polygon: [[40.82627,-73.92853],[40.82649,-73.92880],[40.83499,-73.92910],[40.84310,-73.92626],[40.85012,-73.92145],[40.85761,-73.91506],[40.87130,-73.90607],[40.87219,-73.90184],[40.86905,-73.89571],[40.86595,-73.89491],[40.85790,-73.89734],[40.84989,-73.90274],[40.84189,-73.90874],[40.83389,-73.91674],[40.82591,-73.92123],[40.82577,-73.92153]]
  }
];


/* ---------------------------------------------------------
   4. SHARED PAGE STATE AND BASIC HELPERS
   --------------------------------------------------------- */

const cuisineFilter = document.getElementById("cuisine-filter");
const neighbourhoodFilter = document.getElementById("neighbourhood-filter");
const reviewSearch = document.getElementById("review-search");
const reviewGrid = document.getElementById("review-grid");
const emptyState = document.getElementById("empty-state");
const cuisineGrid = document.getElementById("cuisine-grid");

const showEnclaves = document.getElementById("show-enclaves");
const showFlags = document.getElementById("show-flags");
const showRestaurants = document.getElementById("show-restaurants");
const showSubway = document.getElementById("show-subway");
const showBus = document.getElementById("show-bus");

let selectedRestaurantId = null;
let map = null;
let enclaveLayer = null;
let flagLayer = null;
let restaurantLayer = null;
let subwayLayer = null;
let busLayer = null;
let busRequested = false;
let restaurantMarkers = {};
let areaLayers = {};


function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}


// A restaurant may list extra cuisines in alsoServes (a food court,
// for example), so that it shows up under each of them.
function servesCuisine(restaurant, cuisine) {
  return restaurant.cuisine === cuisine ||
    (restaurant.alsoServes || []).includes(cuisine);
}


/* ---------------------------------------------------------
   5. POPULATE THE CUISINE DROPDOWN
   The list is generated from cuisineInfo, not hard-coded
   in a second place. This prevents missing options.
   --------------------------------------------------------- */

function populateCuisineDropdown() {
  cuisineFilter.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All cuisines";
  cuisineFilter.appendChild(allOption);

  Object.keys(cuisineInfo).forEach(cuisine => {
    const option = document.createElement("option");
    option.value = cuisine;
    option.textContent = cuisine;
    cuisineFilter.appendChild(option);
  });
}

// Adds any restaurant or area neighbourhood not already listed in index.html.
function populateNeighbourhoodDropdown() {
  const names = [
    ...restaurants.map(restaurant => restaurant.neighbourhood),
    ...culturalAreas.map(area => area.name)
  ];

  names.forEach(name => {
    const listed = Array.from(neighbourhoodFilter.options)
      .some(option => option.value === name);
    if (listed) return;

    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    neighbourhoodFilter.appendChild(option);
  });
}


/* ---------------------------------------------------------
   6. REVIEWS
   This section is deliberately independent of Leaflet.
   It renders before the map is even initialised.
   --------------------------------------------------------- */

function getVisibleRestaurants() {
  const neighbourhood = neighbourhoodFilter.value;
  const searchTerm = reviewSearch.value.trim().toLowerCase();

  // Cuisine selection does not remove other reviews. It only changes
  // their order in the directory, placing the selected cuisine first.
  return restaurants.filter(restaurant => {
    const neighbourhoodMatches =
      neighbourhood === "all" || restaurant.neighbourhood === neighbourhood;

    const searchMatches =
      !searchTerm ||
      restaurant.name.toLowerCase().includes(searchTerm) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm) ||
      (restaurant.alsoServes || []).join(" ").toLowerCase().includes(searchTerm) ||
      restaurant.neighbourhood.toLowerCase().includes(searchTerm) ||
      restaurant.summary.toLowerCase().includes(searchTerm) ||
      restaurant.review.toLowerCase().includes(searchTerm);

    return neighbourhoodMatches && searchMatches;
  });
}

function createReviewCard(restaurant) {
  const card = document.createElement("article");
  card.className = "review-card";

  card.innerHTML = `
    <p class="eyebrow">${escapeHTML(restaurant.price)} · ${escapeHTML(restaurant.cuisine)} · ${escapeHTML(restaurant.neighbourhood)}</p>
    <h3>${escapeHTML(restaurant.name)}</h3>
    <p>${escapeHTML(restaurant.summary)}</p>
    <button class="text-button" type="button">Read review ↗</button>
  `;

  card.querySelector("button").addEventListener("click", () => {
    openReview(restaurant.id);
  });

  return card;
}

function appendReviewGroupHeading(label, count) {
  const heading = document.createElement("div");
  heading.className = "review-group-heading";
  heading.innerHTML = `
    <span>${escapeHTML(label)}</span>
    <span class="review-group-count">${count}</span>
  `;
  reviewGrid.appendChild(heading);
}

function renderReviews() {
  const visibleRestaurants = getVisibleRestaurants();
  const selectedCuisine = cuisineFilter.value;

  reviewGrid.innerHTML = "";

  if (selectedCuisine === "all") {
    visibleRestaurants.forEach(restaurant => {
      reviewGrid.appendChild(createReviewCard(restaurant));
    });
  } else {
    const selectedRestaurants = visibleRestaurants.filter(
      restaurant => servesCuisine(restaurant, selectedCuisine)
    );
    const otherRestaurants = visibleRestaurants.filter(
      restaurant => !servesCuisine(restaurant, selectedCuisine)
    );

    if (selectedRestaurants.length > 0) {
      appendReviewGroupHeading(selectedCuisine, selectedRestaurants.length);
      selectedRestaurants.forEach(restaurant => {
        reviewGrid.appendChild(createReviewCard(restaurant));
      });
    }

    if (otherRestaurants.length > 0) {
      appendReviewGroupHeading("More from the atlas", otherRestaurants.length);
      otherRestaurants.forEach(restaurant => {
        reviewGrid.appendChild(createReviewCard(restaurant));
      });
    }
  }

  emptyState.hidden = visibleRestaurants.length > 0;
}


/* ---------------------------------------------------------
   7. CUISINE DIRECTORY
   --------------------------------------------------------- */

function renderCuisineCards() {
  cuisineGrid.innerHTML = "";

  Object.entries(cuisineInfo).forEach(([cuisine, info]) => {
    const count = restaurants.filter(item => servesCuisine(item, cuisine)).length;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "cuisine-card";
    card.dataset.cuisine = cuisine;

    const flagMarkup = info.flagImage
      ? `<img src="${info.flagImage}" alt="${escapeHTML(cuisine)} flag">`
      : escapeHTML(info.flag);

    card.innerHTML = `
      <span class="cuisine-card-flag">${flagMarkup}</span>
      <h3>${escapeHTML(cuisine)}</h3>
      <p>${escapeHTML(info.description)}</p>
      <p>${count === 0 ? "Reviews coming soon" : `${count} ${count === 1 ? "restaurant" : "restaurants"}`}</p>
    `;

    card.addEventListener("click", () => {
      cuisineFilter.value = cuisine;
      applyFilters();
      document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
    });

    cuisineGrid.appendChild(card);
  });
}

function updateActiveCuisineCard() {
  document.querySelectorAll(".cuisine-card").forEach(card => {
    card.classList.toggle("active", card.dataset.cuisine === cuisineFilter.value);
  });
}


/* ---------------------------------------------------------
   8. REVIEW MODAL
   --------------------------------------------------------- */

const reviewModal = document.getElementById("review-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalCuisine = document.getElementById("modal-cuisine");
const modalReview = document.getElementById("modal-review");
const modalMapLink = document.getElementById("modal-map-link");

function openReview(restaurantId) {
  const restaurant = restaurants.find(item => item.id === restaurantId);
  if (!restaurant) return;

  selectedRestaurantId = restaurantId;
  modalTitle.textContent = restaurant.name;
  modalMeta.textContent = `${restaurant.neighbourhood} · ${restaurant.borough}`;
  modalCuisine.textContent =
    `${restaurant.price} · ${restaurant.priceRange} per person (estimate) · ${[restaurant.cuisine, ...(restaurant.alsoServes || [])].join(", ")}`;
  modalReview.textContent = restaurant.review;

  reviewModal.classList.add("is-open");
  reviewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeReview() {
  reviewModal.classList.remove("is-open");
  reviewModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeReview);

reviewModal.addEventListener("click", event => {
  if (event.target === reviewModal) closeReview();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeReview();
});

modalMapLink.addEventListener("click", () => {
  const restaurant = restaurants.find(item => item.id === selectedRestaurantId);
  if (!restaurant) return;

  closeReview();

  if (!map) {
    document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
    return;
  }

  cuisineFilter.value = "all";
  neighbourhoodFilter.value = restaurant.neighbourhood;
  applyFilters();

  map.setView([restaurant.lat, restaurant.lng], 15);

  const marker = restaurantMarkers[restaurant.id];
  if (marker && map.hasLayer(restaurantLayer)) marker.openPopup();

  document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
});


/* ---------------------------------------------------------
   9. MAP ICONS
   --------------------------------------------------------- */

function createRestaurantIcon(cuisine) {
  // The dot uses the same colour as its cuisine's enclave area.
  const info = cuisineInfo[cuisine];
  const color = info ? info.color : "#82927c";

  return L.divIcon({
    className: "restaurant-marker-wrap",
    html: `<div class="restaurant-marker" style="background: ${color}"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}

function createFlagIcon(cuisine, side) {
  const info = cuisineInfo[cuisine];
  if (!info) return null;

  // A left-hand flag is mirrored so two close neighbours stay visible.
  const isLeft = side === "left";
  const poleStyle = isLeft ? "left: 31px" : "";
  const flagStyle = isLeft ? "left: 3px" : "";

  const flagMarkup = info.flagImage
    ? `<img class="community-flag-image tibetan-flag" style="${flagStyle}" src="${info.flagImage}" alt="">`
    : `<span class="community-flag-emoji" style="${flagStyle}">${escapeHTML(info.flag)}</span>`;

  return L.divIcon({
    className: "community-flag-icon",
    html: `<div class="community-flag">
      <span class="community-flag-pole" style="${poleStyle}"></span>${flagMarkup}
    </div>`,
    iconSize: [38, 43],
    iconAnchor: isLeft ? [33, 42] : [5, 42]
  });
}

function getFlagPosition(area) {
  // The Leaflet icon anchor is [5, 42], so the bottom of the pole
  // stands exactly on this point.
  if (area.flagAt) return area.flagAt;

  // A new area without flagAt gets its flag at the centre of its bounds.
  const center = L.latLngBounds(area.polygon).getCenter();
  return [center.lat, center.lng];
}


/* ---------------------------------------------------------
   BASEMAP STYLE
   Maptoolkit Summer without highways, primary roads or
   ramps. The blue tint on the remaining road details is
   turned to grey, and rail lines are thin light grey.
   Water, parks and land are unchanged.
   --------------------------------------------------------- */

const basemapStyleUrl = "https://styles.maptoolkit.org/summer.json";

// True for highways, primary roads and on/off ramps.
const isMajorRoad = [
  "any",
  ["in", ["get", "type"], ["literal", ["motorway", "trunk", "primary"]]],
  ["==", ["get", "ramp"], 1]
];

// Turns every blue-hued (225) colour into grey of the same lightness.
function removeBlue(paint) {
  return JSON.parse(
    JSON.stringify(paint).replace(/hsla\(\s*225\s*,\s*[\d.]+%/g, "hsla(0, 0%")
  );
}

// Turns the gold rail colours into light grey. Transparency is kept,
// so tracks that were hidden at some zoom levels stay hidden.
function greyRail(paint) {
  return JSON.parse(
    JSON.stringify(paint).replace(/hsla\(\s*45\s*,\s*[\d.]+%\s*,\s*[\d.]+%/g, "hsla(0, 0%, 78%")
  );
}

// Thin line width for Metro-North, NJ Transit, LIRR and other rail.
const railWidth = ["interpolate", ["linear"], ["zoom"], 10, 0.6, 15, 1, 19, 2];

async function loadBasemapStyle() {
  const response = await fetch(basemapStyleUrl);
  if (!response.ok) throw new Error(`Basemap style request failed: ${response.status}`);

  const style = await response.json();

  // Blue highways and their shields, then the rail cross-ties and
  // bridge shadow that made the rail lines look thick.
  const removedLayers = [
    "road_major_dark", "road_major_dark_bridge", "road_major_shield",
    "road_rail_hatching", "road_rail_hatching_bridge", "road_rail_blur_bridge"
  ];
  style.layers = style.layers.filter(layer => !removedLayers.includes(layer.id));

  style.layers.forEach(layer => {
    if (!["road", "road_label"].includes(layer["source-layer"])) return;

    // Shared layers keep secondary and tertiary streets only.
    if (layer.id.startsWith("road_major")) {
      layer.filter = ["all", layer.filter, ["!", isMajorRoad]];
    }

    if (layer.paint) layer.paint = removeBlue(layer.paint);

    // Track lines only; station and line names are left as they are.
    if (["road_rail", "road_rail_bridge", "road_rail_tunnel"].includes(layer.id)) {
      layer.paint = greyRail(layer.paint);
      layer.paint["line-width"] = railWidth;
    }
  });

  return style;
}


/* ---------------------------------------------------------
   10. INITIALISE MAP
   If Leaflet is unavailable, the rest of the website still
   works. This is important for the Reviews section.
   --------------------------------------------------------- */

async function initialiseMap() {
  const mapFallback = document.getElementById("map-fallback");

  try {
    // Load Leaflet and MapLibre lazily, after reviews have already rendered.
    const leafletModule = await import("https://esm.sh/leaflet@1.9.4");
    L = leafletModule.default || leafletModule;

    const maplibreModule = await import("https://cdn.jsdelivr.net/npm/maplibre-gl@6.16.0/dist/maplibre-gl.mjs");

    // The Leaflet adapter is a UMD plugin: it reads these globals and adds
    // maplibreGL() to the Leaflet object.
    window.L = L;
    window.maplibregl = maplibreModule;
    await import("https://cdn.jsdelivr.net/npm/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js");

    // If the style cannot be loaded, pins and areas still appear.
    const basemapStyle = await loadBasemapStyle().catch(error => {
      console.warn("Basemap unavailable:", error);
      return null;
    });

    map = L.map("map", {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([40.735, -73.94], 11);

    // Maptoolkit Summer basemap.
    if (basemapStyle) {
      L.maplibreGL({
        style: basemapStyle,
        attribution: '&copy; <a href="https://www.maptoolkit.org/copyright/">Maptoolkit</a> · &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
    }

    enclaveLayer = L.layerGroup().addTo(map);
    flagLayer = L.layerGroup().addTo(map);
    restaurantLayer = L.layerGroup().addTo(map);
    subwayLayer = L.layerGroup();

    // Bus routes get their own pane underneath the areas and subway lines,
    // so they never block hovering or clicking.
    const busPane = map.createPane("busPane");
    busPane.style.zIndex = 350;
    busPane.style.pointerEvents = "none";
    busLayer = L.layerGroup();

    createAreaLayers();
    createRestaurantMarkers();
    applyMapFilters();
    loadSubwayLines();
    updateBusRoutes();

    setTimeout(() => map.invalidateSize(), 250);

    // Redraw whenever the map box changes size (for example when the
    // sidebar grows or fonts finish loading), so no grey strip is left.
    if (window.ResizeObserver) {
      new ResizeObserver(() => map.invalidateSize())
        .observe(document.getElementById("map"));
    }
  } catch (error) {
    console.error("Map initialisation failed:", error);
    if (mapFallback) mapFallback.hidden = false;
    map = null;
  }
}


/* ---------------------------------------------------------
   11. CULTURAL AREAS
   --------------------------------------------------------- */

function createAreaLayers() {
  culturalAreas.forEach(area => {
    const cuisine = area.cuisines[0];
    const info = cuisineInfo[cuisine];
    const color = info ? info.color : "#82927c";

    const polygon = L.polygon(area.polygon, {
      color,
      weight: 1.2,
      opacity: 0.85,
      fillColor: color,
      fillOpacity: 0.22
    });

    polygon.bindTooltip(
      `<strong>${escapeHTML(area.name)}</strong><br>${escapeHTML(area.label || cuisine)}`,
      { sticky: true, direction: "top" }
    );

    areaLayers[area.id] = polygon;
  });
}


/* ---------------------------------------------------------
   12. RESTAURANT MARKERS
   --------------------------------------------------------- */

function createRestaurantMarkers() {
  restaurants.forEach(restaurant => {
    const marker = L.marker([restaurant.lat, restaurant.lng], {
      icon: createRestaurantIcon(restaurant.cuisine),
      title: restaurant.name,
      riseOnHover: true
    });

    marker.bindPopup(`
      <div class="popup-name">${escapeHTML(restaurant.name)}</div>
      <div class="popup-meta">${escapeHTML(restaurant.price)} · ${escapeHTML(restaurant.cuisine)} · ${escapeHTML(restaurant.neighbourhood)}</div>
      <a class="popup-link" href="#" data-restaurant="${escapeHTML(restaurant.id)}">Read the review ↗</a>
    `);

    marker.on("popupopen", () => {
      const link = document.querySelector(`[data-restaurant="${restaurant.id}"]`);
      if (link) {
        link.addEventListener("click", event => {
          event.preventDefault();
          openReview(restaurant.id);
        });
      }
    });

    restaurantMarkers[restaurant.id] = marker;
  });
}


/* ---------------------------------------------------------
   13. APPLY MAP FILTERS
   - Matching cuisine areas remain highlighted but more transparent.
   - Other areas are gently faded, not hidden.
   - Only matching restaurants remain visible.
   - All cuisines: one flag in the middle of each area.
   - One cuisine: a flag on each matching restaurant dot
     instead, and no area flags.
   --------------------------------------------------------- */

function isInNeighbourhood(area, neighbourhood) {
  return area.name === neighbourhood || (area.also || []).includes(neighbourhood);
}

function applyMapFilters() {
  if (!map) return;

  enclaveLayer.clearLayers();
  flagLayer.clearLayers();
  restaurantLayer.clearLayers();

  const selectedCuisine = cuisineFilter.value;
  const selectedNeighbourhood = neighbourhoodFilter.value;

  // Community areas
  if (showEnclaves.checked) {
    culturalAreas.forEach(area => {
      const areaCuisine = area.cuisines[0];
      const cuisineMatches =
        selectedCuisine === "all" || area.cuisines.includes(selectedCuisine);
      const neighbourhoodMatches =
        selectedNeighbourhood === "all" || isInNeighbourhood(area, selectedNeighbourhood);

      if (!neighbourhoodMatches) return;

      const polygon = areaLayers[area.id];
      if (!polygon) return;

      const info = cuisineInfo[areaCuisine];
      const color = info ? info.color : "#82927c";

      polygon.setStyle({
        color,
        fillColor: color,
        weight: cuisineMatches ? 1.8 : 0.8,
        opacity: cuisineMatches ? 1 : 0.62,
        fillOpacity: selectedCuisine === "all"
          ? 0.18
          : (cuisineMatches ? 0.23 : 0.12)
      });

      polygon.addTo(enclaveLayer);
    });
  }

  // All cuisines: one flag in the middle of each area. One cuisine:
  // the area flags are removed and a flag stands on each of that
  // cuisine's restaurant dots.
  if (showFlags.checked) {
    const addFlag = (position, cuisine, side) => {
      const icon = createFlagIcon(cuisine, side);
      if (!icon) return;

      L.marker(position, {
        icon,
        interactive: false,
        keyboard: false,
        zIndexOffset: -1000 // keeps the dot on top of the pole
      }).addTo(flagLayer);
    };

    if (selectedCuisine === "all") {
      culturalAreas.forEach(area => {
        const neighbourhoodMatches =
          selectedNeighbourhood === "all" || isInNeighbourhood(area, selectedNeighbourhood);

        if (neighbourhoodMatches) {
          addFlag(getFlagPosition(area), area.cuisines[0]);
        }
      });
    } else {
      restaurants.forEach(restaurant => {
        const neighbourhoodMatches =
          selectedNeighbourhood === "all" ||
          restaurant.neighbourhood === selectedNeighbourhood;

        if (servesCuisine(restaurant, selectedCuisine) && neighbourhoodMatches) {
          addFlag([restaurant.lat, restaurant.lng], selectedCuisine, restaurant.flagSide);
        }
      });
    }
  }

  // Restaurant markers
  if (showRestaurants.checked) {
    restaurants.forEach(restaurant => {
      const cuisineMatches =
        selectedCuisine === "all" || servesCuisine(restaurant, selectedCuisine);
      const neighbourhoodMatches =
        selectedNeighbourhood === "all" ||
        restaurant.neighbourhood === selectedNeighbourhood;

      if (cuisineMatches && neighbourhoodMatches) {
        restaurantMarkers[restaurant.id].addTo(restaurantLayer);
      }
    });
  }
}


/* ---------------------------------------------------------
   14. CENTRAL FILTER FUNCTION
   Every filter change updates the map, reviews and directory
   together. This keeps the page consistent.
   --------------------------------------------------------- */

function applyFilters() {
  applyMapFilters();
  renderReviews();
  updateActiveCuisineCard();
}

cuisineFilter.addEventListener("change", applyFilters);
neighbourhoodFilter.addEventListener("change", applyFilters);
reviewSearch.addEventListener("input", renderReviews);

showEnclaves.addEventListener("change", applyMapFilters);
showFlags.addEventListener("change", applyMapFilters);
showRestaurants.addEventListener("change", applyMapFilters);

showSubway.addEventListener("change", () => {
  if (!map || !subwayLayer) return;

  if (showSubway.checked) {
    if (!map.hasLayer(subwayLayer)) subwayLayer.addTo(map);
  } else if (map.hasLayer(subwayLayer)) {
    map.removeLayer(subwayLayer);
  }
});


/* ---------------------------------------------------------
   15. SUBWAY OVERLAY
   This is optional. A data-service failure does not affect
   the map, cuisine filters or restaurant reviews.
   --------------------------------------------------------- */

const subwayColors = {
  "1": "#ee352e", "2": "#ee352e", "3": "#ee352e",
  "4": "#00933c", "5": "#00933c", "6": "#00933c",
  "7": "#b933ad",
  "A": "#0039a6", "C": "#0039a6", "E": "#0039a6",
  "B": "#ff6319", "D": "#ff6319", "F": "#ff6319", "M": "#ff6319",
  "G": "#6cbe45",
  "J": "#996633", "Z": "#996633",
  "L": "#a7a9ac",
  "N": "#fccc0a", "Q": "#fccc0a", "R": "#fccc0a", "W": "#fccc0a",
  "S": "#808183", "SI": "#0039a6"
};

function getSubwayColor(feature) {
  const properties = feature.properties || {};
  const text = [
    properties.service,
    properties.service_name,
    properties.route,
    properties.route_id,
    properties.name
  ].filter(Boolean).join(" ").toUpperCase();

  const match = text.match(/\b(1|2|3|4|5|6|7|A|B|C|D|E|F|G|J|L|M|N|Q|R|S|W|Z|SI)\b/);
  return match ? subwayColors[match[1]] : "#e2a23a";
}

async function loadSubwayLines() {
  if (!map || !subwayLayer) return;

  const url = "https://data.ny.gov/resource/s692-irgq.geojson?$limit=5000";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Subway data request failed: ${response.status}`);

    const data = await response.json();
    if (!Array.isArray(data.features)) throw new Error("No GeoJSON features returned.");

    L.geoJSON(data, {
      style: feature => ({
        color: getSubwayColor(feature),
        weight: 2.5,
        opacity: 0.82
      }),
      interactive: false
    }).addTo(subwayLayer);

    if (showSubway.checked) subwayLayer.addTo(map);
  } catch (error) {
    console.warn("Subway overlay unavailable:", error);
  }
}


/* ---------------------------------------------------------
   BUS ROUTE OVERLAY
   Optional. The data is large, so it is only downloaded the
   first time the toggle is switched on.
   --------------------------------------------------------- */

const busRoutesUrl = "https://data.ny.gov/resource/h2wf-afav.geojson?$limit=5000";

async function loadBusRoutes() {
  if (busRequested) return;
  busRequested = true;

  try {
    const response = await fetch(busRoutesUrl);
    if (!response.ok) throw new Error(`Bus data request failed: ${response.status}`);

    const data = await response.json();
    if (!Array.isArray(data.features) || !data.features.some(feature => feature.geometry)) {
      throw new Error("No bus route lines returned.");
    }

    L.geoJSON(data, {
      renderer: L.canvas({ pane: "busPane" }),
      style: { color: "#6d6875", weight: 1.2, opacity: 0.6 },
      interactive: false
    }).addTo(busLayer);
  } catch (error) {
    busRequested = false; // switching the toggle on again retries
    console.warn("Bus overlay unavailable:", error);
  }
}

function updateBusRoutes() {
  if (!map || !busLayer) return;

  if (showBus.checked) {
    if (!map.hasLayer(busLayer)) busLayer.addTo(map);
    loadBusRoutes();
  } else if (map.hasLayer(busLayer)) {
    map.removeLayer(busLayer);
  }
}

showBus.addEventListener("change", updateBusRoutes);


/* ---------------------------------------------------------
   16. PRINT MAP
   --------------------------------------------------------- */

document.getElementById("print-map-button").addEventListener("click", () => {
  window.print();
});


/* ---------------------------------------------------------
   17. MOBILE NAVIGATION
   --------------------------------------------------------- */

const mobileMenuButton = document.getElementById("mobile-menu-button");
const mainNav = document.getElementById("main-nav");

mobileMenuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    mobileMenuButton.setAttribute("aria-expanded", "false");
  });
});


/* ---------------------------------------------------------
   18. STARTUP
   The review and cuisine sections render FIRST.
   Map loading happens only after those sections are ready.
   --------------------------------------------------------- */

populateCuisineDropdown();
populateNeighbourhoodDropdown();
renderCuisineCards();
renderReviews();
initialiseMap();
updateActiveCuisineCard();
