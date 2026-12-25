/* =========================================================
   THE BOROUGH ATLAS
   Main data and interactive map
   ========================================================= */


/* ---------------------------------------------------------
   1. RESTAURANT DATA

   Add new restaurants to this array.

   Important:
   - Coordinates marked approximate represent a neighbourhood
     location, not a verified storefront.
   - Update coordinates when an exact location is confirmed.
   - Keep the review text in the user's own editorial voice.
   --------------------------------------------------------- */

const restaurants = [
  {
    id: "north-dumpling",
    name: "North Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    summary: "A fantastic value and one of Chinatown's great casual dining options.",
    review: "A fantastic value and one of Chinatown's great casual dining options. The scallion pancake is particularly memorable: considerably thicker than the typical version, with a wonderfully satisfying texture. The rest of the menu is equally impressive. It's the sort of place where it's difficult to go wrong with an order.",
    dishes: ["Scallion pancake"],
    lat: 40.7178,
    lng: -73.9962,
    locationPrecision: "Neighbourhood-level map position; confirm the intended branch before treating this as a storefront pin."
  },
  {
    id: "golden-unicorn",
    name: "Golden Unicorn",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    summary: "A more refined dim sum experience in a grand, traditional dining room.",
    review: "For a more refined dim sum experience, Golden Unicorn is an excellent choice. The venue itself is a major part of the appeal, offering a grander and more traditional dining-room atmosphere than many of Chinatown's smaller establishments. A great place to enjoy a leisurely dim sum meal.",
    dishes: ["Dim sum"],
    lat: 40.7138,
    lng: -73.9974,
    locationPrecision: "Approximate Chinatown map position."
  },
  {
    id: "jin-mei-dumpling",
    name: "Jin Mei Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    summary: "A hole-in-the-wall dumpling shop with extraordinary value.",
    review: "Possibly the best dumplings in New York City. This is a hole-in-the-wall in the most literal sense, but don't let appearances deceive you. The value is extraordinary: you pay in cash, and the chef hands over five dumplings for every dollar. The pork fried dumplings are an absolute must. Five dollars is enough for a genuinely satisfying meal. It's difficult to imagine better value anywhere in the city.",
    dishes: ["Pork fried dumplings"],
    lat: 40.7153,
    lng: -73.9971,
    locationPrecision: "Approximate Chinatown map position."
  },
  {
    id: "tacos-el-bronco",
    name: "Tacos El Bronco",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    summary: "A fantastic food-truck operation specialising in Tijuana-style fare.",
    review: "Birria Landia without the hype. Somehow, the geniuses at the New York Times haven't quite caught on. Tacos El Bronco is a fantastic food-truck operation specialising in Tijuana-style fare. The birria con queso is the standout: compared with Birria-Landia, there's slightly less cinnamon and consommé, with a greater emphasis on the cheese. At around $4.25 per taco, they're already excellent value, but they'd be a bargain at almost any price.",
    dishes: ["Birria con queso"],
    lat: 40.6510,
    lng: -74.0004,
    locationPrecision: "Approximate food-truck area around Fifth Avenue between 37th and 38th Streets. Confirm the truck's current position."
  },
  {
    id: "la-flor-de-izucar",
    name: "La Flor De Izucar",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    summary: "A great stop for traditional Mexican bakery fare.",
    review: "A great stop for traditional Mexican bakery fare. Be sure to try the pan dulce, Mexican sweet bread, alongside a cup of champurrado. This traditional hot drink combines corn masa, cinnamon, chocolate and piloncillo (unrefined cane sugar). A particularly comforting combination.",
    dishes: ["Pan dulce", "Champurrado"],
    lat: 40.6458,
    lng: -74.0102,
    locationPrecision: "Approximate Sunset Park map position."
  },
  {
    id: "ricas-pupusas",
    name: "Ricas Pupusas & Mas",
    cuisine: "Salvadoran",
    neighbourhood: "Sunnyside",
    borough: "Queens",
    summary: "An understated pupusa spot that deserves more attention.",
    review: "An understated pupusa spot that deserves more attention. Order the revuelta, filled with pork, cheese and beans. Make sure to accompany it with the tomato sauce, hot sauce and pickled onions. A wonderful introduction to Salvadoran comfort food.",
    dishes: ["Pupusas revueltas"],
    lat: 40.7432,
    lng: -73.9196,
    locationPrecision: "Approximate Sunnyside map position."
  },
  {
    id: "sarajevo-grill",
    name: "Sarajevo Grill",
    cuisine: "Bosnian",
    neighbourhood: "Astoria",
    borough: "Queens",
    summary: "A neighbourhood establishment offering a wonderful introduction to Bosnian cuisine.",
    review: "A neighbourhood establishment that offers a wonderful introduction to Bosnian cuisine. It is particularly notable for representing a cuisine that remains relatively difficult to find in New York. Order the Bosnian burek and ćevapi, grilled skinless sausages that are a staple of the region.",
    dishes: ["Bosnian burek", "Ćevapi"],
    lat: 40.7647,
    lng: -73.9212,
    locationPrecision: "Approximate Astoria map position."
  },
  {
    id: "cka-ka-qellu",
    name: "Çka Ka Qëllu",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "The Bronx",
    summary: "A memorable Albanian restaurant with a traditional interior and hearty cooking.",
    review: "Perhaps the quintessential Albanian restaurant in New York's Albanian enclave. The interior is particularly memorable, with wooden floors, walls and ceilings, carpets, jars and ceramics reminiscent of pre-communist Albania. Among our favourites are the feta, mantia, Albanian bread and the traditional mixed grill platter.",
    dishes: ["Feta", "Mantia", "Albanian bread", "Mixed grill platter"],
    lat: 40.8612,
    lng: -73.8905,
    locationPrecision: "Approximate Fordham map position."
  },
  {
    id: "dea-burek",
    name: "Dea Burek",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "The Bronx",
    summary: "A burek shop reminiscent of the traditional bakeries of Tirana.",
    review: "This burek shop is reminiscent of the traditional burek shops found throughout Tirana. The ordering process is similarly straightforward to visiting a pizzeria: choose your preferred variety from an assortment of fillings, including cheese, spinach and different meats. A great place to experience one of Albania's most beloved everyday foods.",
    dishes: ["Cheese burek", "Spinach burek", "Meat burek"],
    lat: 40.8600,
    lng: -73.8893,
    locationPrecision: "Approximate Fordham map position."
  },
  {
    id: "mum-feteer",
    name: "Mum Feteer",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    summary: "The quintessential New York feteer shop, specialising in Egypt's traditional layered pastry.",
    review: "Mum Feteer is the quintessential feteer shop in New York. Feteer is a traditional Egyptian layered pastry made by stretching dough paper-thin, folding it with ghee or butter, and baking it until crisp and flaky. There are plenty of fillings to choose from, but we recommend the beef: spiced beef, a copious amount of cheese, peppers and olives. The white sauce and hot sauce on the table elevate the meal further. If you're still hungry, the dessert feteers are decadent and make for a wonderful finish. If you're lucky, you'll catch the chefs putting on a show, spinning the feteer dough across their hands and tossing it between one another in an extraordinary display of athleticism, precision and coordination.",
    dishes: ["Beef feteer", "Dessert feteer"],
    lat: 40.7572,
    lng: -73.9165,
    locationPrecision: "Approximate Steinway Street map position."
  },
  {
    id: "al-sham-sweets",
    name: "Al-Sham Sweets & Pastries",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    summary: "A bakery specialising in intensely sweet Egyptian desserts.",
    review: "A bakery devoted to Egyptian sweets and pastries, and particularly suited to those with a serious sweet tooth. We recommend the basbousa, a dense, moist semolina cake soaked in syrup and topped with almonds and coconut. A word of warning: the syrup is generous and will leave your fingers sticky, so make sure you have a napkin handy.",
    dishes: ["Basbousa"],
    lat: 40.7584,
    lng: -73.9151,
    locationPrecision: "Approximate Steinway Street map position."
  },
  {
    id: "arth-aljanathain",
    name: "Arth Aljanathain",
    cuisine: "Yemeni",
    neighbourhood: "Van Nest",
    borough: "The Bronx",
    summary: "A Yemeni restaurant serving mandi with traditional accompaniments.",
    review: "A Yemeni restaurant in Van Nest, not far from the Bronx Zoo. With each meal, they bring a bowl of maraq, a broth seasoned with spices and lemon, alongside taboon, a large flatbread. We recommend the mandi: tender chicken served over a bed of deeply flavourful rice. The name is associated with the Arabic word for dew, a reference to the tenderness of the meat.",
    dishes: ["Mandi", "Maraq", "Taboon"],
    lat: 40.8468,
    lng: -73.8666,
    locationPrecision: "Approximate Van Nest map position."
  },
  {
    id: "birria-landia",
    name: "Birria-Landia",
    cuisine: "Mexican",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    summary: "One of the city's standout Tijuana-style birria operations.",
    review: "Birria-Landia has been a household name ever since the New York Times ventured beyond its usual stomping grounds on the Upper East Side and around Prospect Park to discover that Queens has some excellent food, too. The Times' occasional cosplay as a real New Yorker does little to diminish Birria-Landia's greatness. It serves some of the most flavourful Tijuana-style birria in the city, and at around $3.50 per taco, the value is hard to beat. The meat is deeply spiced, with an intense cinnamon undertone, while the consommé makes the whole experience. One of the best meals in the city.",
    dishes: ["Birria tacos", "Consommé"],
    lat: 40.7487,
    lng: -73.8918,
    locationPrecision: "Approximate Jackson Heights map position. Confirm the truck's current location."
  },
  {
    id: "nepali-bhanchha-ghar",
    name: "Nepali Bhanchha Ghar",
    cuisine: "Nepalese",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    summary: "A great introduction to Nepalese food, with excellent momos and sel roti.",
    review: "Fantastic Nepalese food, with the momos an absolute must-order. We would also recommend the sel roti, a traditional Nepalese ring-shaped sweet fried bread made from rice batter. Crisp on the outside and soft within, it is served here with a tomato sauce. Particularly enjoyable on a warm day.",
    dishes: ["Momos", "Sel roti"],
    lat: 40.7478,
    lng: -73.8910,
    locationPrecision: "Approximate Jackson Heights map position."
  },
  {
    id: "ny-lhasa-liang-fen",
    name: "NY Lhasa Liang Fen",
    cuisine: "Tibetan",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    summary: "A Tibetan restaurant with excellent momos, fried thenthuk and tingmo.",
    review: "Named after Tibet's holiest city, NY Lhasa clearly holds a special place in the lives of many Tibetan New Yorkers. You'll often see monks from the nearby monastery eating here. The momos are terrific and come steamed, fried or ‘C’ style; the C on the menu means chilli, and in this case the momos are fried before being tossed in a spicy Tibetan hot sauce. We would also recommend the fried thenthuk, a flavourful chicken dish with mushrooms, bell peppers and thick, hand-cut noodles. The food can be relatively spicy, so order some tingmo, a steamed Tibetan bread that makes a great addition to the meal.",
    dishes: ["Momos", "Fried thenthuk", "Tingmo"],
    lat: 40.7485,
    lng: -73.8895,
    locationPrecision: "Approximate Jackson Heights map position."
  },
  {
    id: "kebab-king",
    name: "Kebab King",
    cuisine: "Indian & Pakistani",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    summary: "A second-floor restaurant overlooking the busy streets around the 74th Street–Roosevelt Avenue transit hub.",
    review: "A favourite of Mayor Mamdani's, Kebab King is well worth a visit. Tucked away on the second floor, it offers the opportunity to sit overlooking the busy streets around the 74th Street–Roosevelt Avenue transit hub. The food is excellent: spicy kebabs and momos pair particularly well with a sweet lassi. The upstairs setting also makes for a great vantage point from which to watch the neighbourhood go by.",
    dishes: ["Kebabs", "Momos", "Sweet lassi"],
    lat: 40.7470,
    lng: -73.8919,
    locationPrecision: "Approximate Jackson Heights map position."
  }
];


/* ---------------------------------------------------------
   2. CUISINE INFORMATION

   Flags are visual identifiers for the map and directory.
   The Chinese cuisine marker deliberately uses Taiwan's flag,
   as requested, as a visual design choice.
   --------------------------------------------------------- */

const cuisineInfo = {
  "Chinese": {
    flag: "🇹🇼",
    description: "Dumplings, dim sum and the food traditions of Chinese New York.",
    color: "#b85b47"
  },
  "Mexican": {
    flag: "🇲🇽",
    description: "Tacos, birria, bakeries and Mexican neighbourhood food.",
    color: "#c77a42"
  },
  "Salvadoran": {
    flag: "🇸🇻",
    description: "Pupusas and the everyday food of El Salvador.",
    color: "#6486a2"
  },
  "Bosnian": {
    flag: "🇧🇦",
    description: "Burek, ćevapi and Balkan neighbourhood cooking.",
    color: "#527c9c"
  },
  "Albanian": {
    flag: "🇦🇱",
    description: "Burek, mantia and the food traditions of Albania.",
    color: "#a6533f"
  },
  "Egyptian": {
    flag: "🇪🇬",
    description: "Feteer, pastries and Egyptian sweets.",
    color: "#b18a4d"
  },
  "Yemeni": {
    flag: "🇾🇪",
    description: "Mandi, maraq and traditional Yemeni cooking.",
    color: "#6e8060"
  },
  "Nepalese": {
    flag: "🇳🇵",
    description: "Momos, sel roti and Nepalese comfort food.",
    color: "#a6533f"
  },
  "Tibetan": {
  flag: "",
  flagImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_Tibet.svg",
  description: "Momos, noodles and Tibetan breads.",
  color: "#7a779b"
},
  "Indian & Pakistani": {
    flag: "🇮🇳",
    description: "Kebabs, momos and food from the Indian subcontinent.",
    color: "#c28b3c"
  }
};


/* ---------------------------------------------------------
   3. CULTURAL AREAS

   These are editorial map overlays, not official boundaries.

   A neighbourhood can have multiple cultural associations.
   Jackson Heights is intentionally represented by several
   overlapping communities rather than one exclusive label.

   Coordinates are approximate polygon outlines.
   --------------------------------------------------------- */

const culturalAreas = [
  {
    id: "chinatown",
    name: "Chinatown",
    label: "Chinese Cultural Area",
    cuisines: ["Chinese"],
    center: [40.7155, -73.9970],
    polygon: [
      [40.7194, -73.9995],
      [40.7190, -73.9910],
      [40.7115, -73.9917],
      [40.7114, -73.9998]
    ]
  },
  {
    id: "flushing",
    name: "Flushing",
    label: "Chinese Cultural Area",
    cuisines: ["Chinese"],
    center: [40.7590, -73.8300],
    polygon: [
      [40.7660, -73.8390],
      [40.7660, -73.8210],
      [40.7520, -73.8210],
      [40.7520, -73.8390]
    ]
  },
  {
    id: "bensonhurst",
    name: "Bensonhurst",
    label: "Chinese Cultural Area",
    cuisines: ["Chinese"],
    center: [40.6115, -73.9940],
    polygon: [
      [40.6200, -74.0050],
      [40.6200, -73.9820],
      [40.6020, -73.9820],
      [40.6020, -74.0050]
    ]
  },
  {
    id: "sunset-park",
    name: "Sunset Park",
    label: "Mexican Cultural Area",
    cuisines: ["Mexican"],
    center: [40.6490, -74.0060],
    polygon: [
      [40.6590, -74.0160],
      [40.6590, -73.9920],
      [40.6390, -73.9920],
      [40.6390, -74.0160]
    ]
  },
  {
    id: "sunnyside",
    name: "Sunnyside",
    label: "Salvadoran Community Area",
    cuisines: ["Salvadoran"],
    center: [40.7430, -73.9200],
    polygon: [
      [40.7490, -73.9290],
      [40.7490, -73.9100],
      [40.7370, -73.9100],
      [40.7370, -73.9290]
    ]
  },
  {
    id: "astoria",
    name: "Astoria",
    label: "Bosnian Community Area",
    cuisines: ["Bosnian"],
    center: [40.7650, -73.9220],
    polygon: [
      [40.7740, -73.9330],
      [40.7740, -73.9090],
      [40.7560, -73.9090],
      [40.7560, -73.9330]
    ]
  },
  {
    id: "fordham",
    name: "Fordham",
    label: "Albanian Community Area",
    cuisines: ["Albanian"],
    center: [40.8610, -73.8900],
    polygon: [
      [40.8690, -73.9010],
      [40.8690, -73.8780],
      [40.8530, -73.8780],
      [40.8530, -73.9010]
    ]
  },
  {
    id: "steinway",
    name: "Steinway",
    label: "Egyptian Community Area",
    cuisines: ["Egyptian"],
    center: [40.7580, -73.9160],
    polygon: [
      [40.7660, -73.9250],
      [40.7660, -73.9070],
      [40.7500, -73.9070],
      [40.7500, -73.9250]
    ]
  },
  {
    id: "van-nest",
    name: "Van Nest",
    label: "Yemeni Community Area",
    cuisines: ["Yemeni"],
    center: [40.8470, -73.8670],
    polygon: [
      [40.8530, -73.8760],
      [40.8530, -73.8570],
      [40.8410, -73.8570],
      [40.8410, -73.8760]
    ]
  },
  {
    id: "jackson-heights-mexican",
    name: "Jackson Heights",
    label: "Mexican Community Area",
    cuisines: ["Mexican"],
    center: [40.7480, -73.8930],
    polygon: [
      [40.7560, -73.9020],
      [40.7560, -73.8840],
      [40.7400, -73.8840],
      [40.7400, -73.9020]
    ]
  },
  {
    id: "jackson-heights-nepalese",
    name: "Jackson Heights",
    label: "Nepalese Community Area",
    cuisines: ["Nepalese"],
    center: [40.7480, -73.8890],
    polygon: [
      [40.7540, -73.8950],
      [40.7540, -73.8860],
      [40.7420, -73.8860],
      [40.7420, -73.8950]
    ]
  },
  {
    id: "jackson-heights-tibetan",
    name: "Jackson Heights",
    label: "Tibetan Community Area",
    cuisines: ["Tibetan"],
    center: [40.7470, -73.8880],
    polygon: [
      [40.7520, -73.8920],
      [40.7520, -73.8830],
      [40.7420, -73.8830],
      [40.7420, -73.8920]
    ]
  },
  {
    id: "jackson-heights-south-asian",
    name: "Jackson Heights",
    label: "Indian and Pakistani Community Area",
    cuisines: ["Indian & Pakistani"],
    center: [40.7470, -73.8920],
    polygon: [
      [40.7520, -73.9000],
      [40.7520, -73.8920],
      [40.7410, -73.8920],
      [40.7410, -73.9000]
    ]
  }
];


/* =========================================================
   THE BOROUGH ATLAS
   Map, flags, subway routes and interactive directory
   ========================================================= */


/* ---------------------------------------------------------
   4. MAP SETUP
   --------------------------------------------------------- */

const map = L.map("map", {
  scrollWheelZoom: true,
  zoomControl: true
}).setView([40.735, -73.94], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


// Independent map layers
const enclaveLayer = L.layerGroup().addTo(map);
const flagLayer = L.layerGroup().addTo(map);
const restaurantLayer = L.layerGroup().addTo(map);
const subwayLayer = L.layerGroup().addTo(map);


// Store references to map features
const restaurantMarkers = {};
const areaLayers = [];
const communityFlags = [];


/* ---------------------------------------------------------
   5. MAP HELPERS
   --------------------------------------------------------- */

function getCuisineColor(cuisine) {
  return cuisineInfo[cuisine]?.color || "#53634d";
}


function makeRestaurantIcon(cuisine) {
  const color = getCuisineColor(cuisine);

  return L.divIcon({
    className: "",
    html: `
      <div
        class="restaurant-marker"
        style="background:${color}"
      ></div>
    `,
    iconSize: [17, 17],
    iconAnchor: [8, 8]
  });
}


// Create a flag without a white circle or background.
// The pole extends down to the enclave boundary.

function makeCommunityFlagIcon(cuisine) {
  const info = cuisineInfo[cuisine];

  let flagHTML = "";

  if (info && info.flagImage) {
    flagHTML = `
      <img
        class="community-flag-image tibetan-flag"
        src="${info.flagImage}"
        alt="${cuisine} flag"
      >
    `;
  } else {
    flagHTML = `
      <span class="community-flag-emoji">
        ${info?.flag || ""}
      </span>
    `;
  }

  return L.divIcon({
    className: "community-flag-icon",
    html: `
      <div class="community-flag">
        ${flagHTML}
        <span class="community-flag-pole"></span>
      </div>
    `,
    iconSize: [30, 38],

    // Anchor the bottom of the pole to the map coordinate.
    iconAnchor: [5, 38]
  });
}


/* ---------------------------------------------------------
   6. CULTURAL AREA POLYGONS

   These are the shaded shapes representing cultural
   neighbourhoods. They are editorial approximations,
   not official demographic boundaries.

   There are no separate circular cultural markers.
   --------------------------------------------------------- */

culturalAreas.forEach(area => {
  const areaColor = getCuisineColor(area.cuisines[0]);

  const polygon = L.polygon(area.polygon, {
    color: areaColor,
    weight: 1.5,
    opacity: 0.75,
    fillColor: areaColor,
    fillOpacity: 0.13
  });

  polygon.bindTooltip(area.label, {
    sticky: true,
    direction: "top"
  });

  polygon.bindPopup(`
    <div class="map-popup-title">${area.name}</div>
    <div class="map-popup-subtitle">${area.label}</div>
    <div class="map-popup-subtitle">
      Approximate editorial cultural area.
    </div>
  `);

  polygon.addTo(enclaveLayer);

  areaLayers.push({
    area,
    polygon
  });
});


/* ---------------------------------------------------------
   7. COMMUNITY FLAGS

   Each flag is positioned above its enclave shape.
   Its pole reaches down to the top boundary.

   When a cuisine is selected, all community flags
   disappear from the map.

   No circular markers are used.
   --------------------------------------------------------- */

culturalAreas.forEach((area, index) => {
  const cuisine = area.cuisines[0];

  // Find the northern edge of the enclave polygon.
  const northernEdge = Math.max(
    ...area.polygon.map(point => point[0])
  );

  // Find the approximate horizontal centre.
  const westernEdge = Math.min(
    ...area.polygon.map(point => point[1])
  );

  const easternEdge = Math.max(
    ...area.polygon.map(point => point[1])
  );

  const horizontalCentre = (westernEdge + easternEdge) / 2;

  // Slightly stagger flags in overlapping areas.
  // This prevents the Jackson Heights flags from
  // occupying exactly the same position.
  const overlapOffset = area.name === "Jackson Heights"
    ? (index % 4) * 0.0018
    : 0;

  const flagPosition = [
    northernEdge + 0.004,
    horizontalCentre + overlapOffset
  ];

  const marker = L.marker(flagPosition, {
    icon: makeCommunityFlagIcon(cuisine),
    interactive: true,
    keyboard: true,
    zIndexOffset: 1000
  });

  marker.bindTooltip(
    `${area.name} · ${area.label}`,
    { direction: "top" }
  );

  marker.addTo(flagLayer);

  communityFlags.push({
    area,
    marker
  });
});


/* ---------------------------------------------------------
   8. RESTAURANT PINS

   Restaurant pins remain independent of the cultural
   area shapes and community flags.
   --------------------------------------------------------- */

restaurants.forEach(restaurant => {
  const marker = L.marker(
    [restaurant.lat, restaurant.lng],
    {
      icon: makeRestaurantIcon(restaurant.cuisine),
      title: `${restaurant.name} — ${restaurant.cuisine}`
    }
  );

  marker.bindTooltip(
    `<strong>${restaurant.name}</strong><br>${restaurant.cuisine}`,
    { direction: "top" }
  );

  marker.bindPopup(`
    <div class="map-popup-title">${restaurant.name}</div>
    <div class="map-popup-subtitle">
      ${restaurant.cuisine} · ${restaurant.neighbourhood}
    </div>
    <button
      class="map-popup-link"
      onclick="openReview('${restaurant.id}')"
    >
      Read review →
    </button>
  `);

  marker.addTo(restaurantLayer);

  restaurantMarkers[restaurant.id] = marker;
});


/* ---------------------------------------------------------
   9. SUBWAY ROUTES

   Uses the MTA Subway Service Lines GeoJSON dataset.
   Source: New York State Open Data / MTA.

   This is a separate layer, so subway routes can be
   switched on and off independently of the food map.
   --------------------------------------------------------- */

const subwayDataURL =
  "https://data.ny.gov/resource/s692-irgq.geojson?$limit=5000";


// Approximate MTA route colours.
// The source provides route geometries; these colours
// are applied according to the service identifiers.

const subwayColors = {
  "1": "#EE352E",
  "2": "#EE352E",
  "3": "#EE352E",

  "4": "#00933C",
  "5": "#00933C",
  "6": "#00933C",
  "6X": "#00933C",

  "7": "#B933AD",
  "7X": "#B933AD",

  "A": "#0039A6",
  "C": "#0039A6",
  "E": "#0039A6",

  "B": "#FF6319",
  "D": "#FF6319",
  "F": "#FF6319",
  "M": "#FF6319",

  "G": "#6CBE45",

  "J": "#996633",
  "Z": "#996633",

  "L": "#A7A9AC",

  "N": "#FCCC0A",
  "Q": "#FCCC0A",
  "R": "#FCCC0A",
  "W": "#FCCC0A",

  "S": "#808183",
  "SIR": "#0039A6"
};


function getSubwayColor(feature) {
  const properties = feature.properties || {};

  const service =
    properties.service ||
    properties.service_name ||
    properties.route ||
    "";

  const serviceCodes = String(service)
    .toUpperCase()
    .split(/[\s,;/]+/)
    .filter(Boolean);

  for (const code of serviceCodes) {
    if (subwayColors[code]) {
      return subwayColors[code];
    }
  }

  return "#777777";
}


function addSubwayRoutes(geojson) {
  if (!geojson || !geojson.features) {
    console.error("Subway GeoJSON did not contain features.");
    return;
  }

  L.geoJSON(geojson, {
    style: feature => ({
      color: getSubwayColor(feature),
      weight: 3,
      opacity: 0.82,
      lineCap: "round",
      lineJoin: "round"
    }),

    onEachFeature: (feature, layer) => {
      const properties = feature.properties || {};

      const service =
        properties.service ||
        properties.service_name ||
        "Subway route";

      layer.bindTooltip(
        `MTA subway · ${service}`,
        { sticky: true }
      );
    }
  }).addTo(subwayLayer);
}


// Fetch the subway routes from the public dataset.
fetch(subwayDataURL)
  .then(response => {
    if (!response.ok) {
      throw new Error("Unable to load subway route data.");
    }

    return response.json();
  })
  .then(addSubwayRoutes)
  .catch(error => {
    console.error("Subway map layer error:", error);

    const mapCaption = document.querySelector(".map-caption");

    if (mapCaption) {
      const warning = document.createElement("span");
      warning.textContent =
        "Subway routes could not be loaded. Please refresh the map.";
      warning.style.color = "#a6533f";
      mapCaption.appendChild(warning);
    }
  });


/* ---------------------------------------------------------
   10. FILTER DROPDOWNS
   --------------------------------------------------------- */

const cuisineFilter =
  document.getElementById("cuisine-filter");

const neighbourhoodFilter =
  document.getElementById("neighbourhood-filter");

const reviewCuisineFilter =
  document.getElementById("review-cuisine-filter");


const cuisineNames = Object.keys(cuisineInfo)
  .sort((a, b) => a.localeCompare(b));


cuisineNames.forEach(cuisine => {
  const option1 = document.createElement("option");
  option1.value = cuisine;
  option1.textContent = cuisine;
  cuisineFilter.appendChild(option1);

  const option2 = document.createElement("option");
  option2.value = cuisine;
  option2.textContent = cuisine;
  reviewCuisineFilter.appendChild(option2);
});


const neighbourhoodNames = [
  ...new Set(
    restaurants.map(restaurant => restaurant.neighbourhood)
  )
].sort((a, b) => a.localeCompare(b));


neighbourhoodNames.forEach(neighbourhood => {
  const option = document.createElement("option");

  option.value = neighbourhood;
  option.textContent = neighbourhood;

  neighbourhoodFilter.appendChild(option);
});


/* ---------------------------------------------------------
   11. FILTER MATCHING
   --------------------------------------------------------- */

function restaurantMatchesFilters(restaurant) {
  const selectedCuisine = cuisineFilter.value;
  const selectedNeighbourhood = neighbourhoodFilter.value;

  const cuisineMatch =
    selectedCuisine === "all" ||
    restaurant.cuisine === selectedCuisine;

  const neighbourhoodMatch =
    selectedNeighbourhood === "all" ||
    restaurant.neighbourhood === selectedNeighbourhood;

  return cuisineMatch && neighbourhoodMatch;
}


function areaMatchesFilters(area) {
  const selectedCuisine = cuisineFilter.value;
  const selectedNeighbourhood = neighbourhoodFilter.value;

  const cuisineMatch =
    selectedCuisine === "all" ||
    area.cuisines.includes(selectedCuisine);

  const neighbourhoodMatch =
    selectedNeighbourhood === "all" ||
    area.name === selectedNeighbourhood;

  return cuisineMatch && neighbourhoodMatch;
}


/* ---------------------------------------------------------
   12. APPLY MAP FILTERS

   Behaviour:
   - Matching enclave shapes are highlighted.
   - Non-matching shapes are subdued.
   - Restaurant pins are filtered.
   - ALL community flags disappear when a cuisine
     is selected.
   - Flags return when "All cuisines" is selected.
   --------------------------------------------------------- */

function updateMapFilters() {
  const selectedCuisine = cuisineFilter.value;

  // Highlight and subdue enclave shapes.
  areaLayers.forEach(({ area, polygon }) => {
    const matches = areaMatchesFilters(area);

    polygon.setStyle({
      fillOpacity: matches ? 0.25 : 0.035,
      opacity: matches ? 0.9 : 0.18,
      weight: matches ? 2 : 1
    });
  });


  // Hide every flag whenever an individual cuisine
  // has been selected.
  if (selectedCuisine !== "all") {
    if (map.hasLayer(flagLayer)) {
      map.removeLayer(flagLayer);
    }
  } else {
    if (!map.hasLayer(flagLayer)) {
      map.addLayer(flagLayer);
    }

    // If a neighbourhood is selected, only show flags
    // associated with that neighbourhood.
    communityFlags.forEach(({ area, marker }) => {
      const neighbourhoodMatch =
        neighbourhoodFilter.value === "all" ||
        area.name === neighbourhoodFilter.value;

      if (neighbourhoodMatch) {
        if (!flagLayer.hasLayer(marker)) {
          marker.addTo(flagLayer);
        }
      } else {
        if (flagLayer.hasLayer(marker)) {
          flagLayer.removeLayer(marker);
        }
      }
    });
  }


  // Filter restaurant pins.
  restaurants.forEach(restaurant => {
    const marker = restaurantMarkers[restaurant.id];

    const matches = restaurantMatchesFilters(restaurant);

    if (matches) {
      if (!restaurantLayer.hasLayer(marker)) {
        marker.addTo(restaurantLayer);
      }

      marker.setOpacity(1);
    } else {
      if (restaurantLayer.hasLayer(marker)) {
        restaurantLayer.removeLayer(marker);
      }
    }
  });


  updateReviewCards();
}


cuisineFilter.addEventListener("change", updateMapFilters);
neighbourhoodFilter.addEventListener("change", updateMapFilters);


/* ---------------------------------------------------------
   13. MAP LAYER TOGGLES
   --------------------------------------------------------- */

document
  .getElementById("show-enclaves")
  .addEventListener("change", event => {
    if (event.target.checked) {
      map.addLayer(enclaveLayer);
    } else {
      map.removeLayer(enclaveLayer);
    }
  });


document
  .getElementById("show-flags")
  .addEventListener("change", event => {
    if (event.target.checked) {
      // Do not show flags if a cuisine is selected.
      if (cuisineFilter.value === "all") {
        map.addLayer(flagLayer);
        updateMapFilters();
      }
    } else {
      map.removeLayer(flagLayer);
    }
  });


document
  .getElementById("show-restaurants")
  .addEventListener("change", event => {
    if (event.target.checked) {
      map.addLayer(restaurantLayer);
      updateMapFilters();
    } else {
      map.removeLayer(restaurantLayer);
    }
  });


document
  .getElementById("show-subway")
  .addEventListener("change", event => {
    if (event.target.checked) {
      map.addLayer(subwayLayer);
    } else {
      map.removeLayer(subwayLayer);
    }
  });


/* ---------------------------------------------------------
   14. CUISINE DIRECTORY CARDS
   --------------------------------------------------------- */

const cuisineGrid =
  document.getElementById("cuisine-grid");


cuisineNames.forEach(cuisine => {
  const info = cuisineInfo[cuisine];

  const count = restaurants.filter(
    restaurant => restaurant.cuisine === cuisine
  ).length;

  const card = document.createElement("button");

  card.type = "button";
  card.className = "cuisine-card";

  const flagMarkup = info.flagImage
    ? `<img
         src="${info.flagImage}"
         alt="${cuisine} flag"
         style="width:30px;height:19px;object-fit:fill;display:block;margin-bottom:12px;"
       >`
    : `<span class="cuisine-flag">${info.flag}</span>`;

  card.innerHTML = `
    ${flagMarkup}
    <h3>${cuisine}</h3>
    <p>${info.description}</p>
    <p>${count} ${count === 1 ? "place" : "places"} in the atlas</p>
  `;

  card.addEventListener("click", () => {
    cuisineFilter.value = cuisine;
    neighbourhoodFilter.value = "all";

    updateMapFilters();

    document.getElementById("explore").scrollIntoView({
      behavior: "smooth"
    });
  });

  cuisineGrid.appendChild(card);
});


/* ---------------------------------------------------------
   15. RESTAURANT REVIEW CARDS
   --------------------------------------------------------- */

const restaurantGrid =
  document.getElementById("restaurant-grid");

const restaurantCount =
  document.getElementById("restaurant-count");

const restaurantSearch =
  document.getElementById("restaurant-search");


function createRestaurantCard(restaurant) {
  const card = document.createElement("article");

  card.className = "restaurant-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");

  card.setAttribute(
    "aria-label",
    `Read review of ${restaurant.name}`
  );

  card.innerHTML = `
    <div class="restaurant-card-top">
      <span class="restaurant-cuisine">
        ${restaurant.cuisine}
      </span>

      <span class="restaurant-neighbourhood">
        ${restaurant.neighbourhood}, ${restaurant.borough}
      </span>
    </div>

    <h3>${restaurant.name}</h3>

    <p>${restaurant.summary}</p>

    <span class="read-review">
      Read the review →
    </span>
  `;

  card.addEventListener("click", () => {
    openReview(restaurant.id);
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openReview(restaurant.id);
    }
  });

  return card;
}


function updateReviewCards() {
  const selectedCuisine = reviewCuisineFilter.value;
  const searchTerm = restaurantSearch.value.trim().toLowerCase();

  const filteredRestaurants = restaurants.filter(restaurant => {
    const cuisineMatch =
      selectedCuisine === "all" ||
      restaurant.cuisine === selectedCuisine;

    const searchText = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.neighbourhood,
      restaurant.borough,
      restaurant.summary,
      restaurant.review,
      ...(restaurant.dishes || [])
    ].join(" ").toLowerCase();

    const searchMatch =
      searchText.includes(searchTerm);

    return cuisineMatch && searchMatch;
  });


  restaurantGrid.innerHTML = "";

  filteredRestaurants.forEach(restaurant => {
    restaurantGrid.appendChild(
      createRestaurantCard(restaurant)
    );
  });


  restaurantCount.textContent =
    `${filteredRestaurants.length} ${
      filteredRestaurants.length === 1
        ? "restaurant"
        : "restaurants"
    } in the atlas`;


  if (filteredRestaurants.length === 0) {
    restaurantGrid.innerHTML = `
      <p class="no-results">
        No restaurants match that search. Try another term.
      </p>
    `;
  }
}


reviewCuisineFilter.addEventListener(
  "change",
  updateReviewCards
);

restaurantSearch.addEventListener(
  "input",
  updateReviewCards
);


/* ---------------------------------------------------------
   16. REVIEW MODAL
   --------------------------------------------------------- */

const reviewModal =
  document.getElementById("review-modal");


function openReview(restaurantId) {
  const restaurant = restaurants.find(
    item => item.id === restaurantId
  );

  if (!restaurant) return;

  document.getElementById("modal-category").textContent =
    restaurant.cuisine;

  document.getElementById("modal-title").textContent =
    restaurant.name;

  document.getElementById("modal-location").textContent =
    `${restaurant.neighbourhood}, ${restaurant.borough}`;

  document.getElementById("modal-summary").textContent =
    restaurant.summary;

  document.getElementById("modal-review").textContent =
    restaurant.review;

  document.getElementById("modal-note").textContent =
    restaurant.locationPrecision || "";

  reviewModal.classList.add("open");
  reviewModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}


function closeReview() {
  reviewModal.classList.remove("open");
  reviewModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


document
  .getElementById("modal-close")
  .addEventListener("click", closeReview);


reviewModal.addEventListener("click", event => {
  if (event.target === reviewModal) {
    closeReview();
  }
});


document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeReview();
  }
});


window.openReview = openReview;


/* ---------------------------------------------------------
   17. PRINT MAP
   --------------------------------------------------------- */

document
  .getElementById("print-map-button")
  .addEventListener("click", () => {
    window.print();
  });


/* ---------------------------------------------------------
   18. MOBILE NAVIGATION
   --------------------------------------------------------- */

const mobileMenuButton =
  document.getElementById("mobile-menu-button");

const mainNav =
  document.querySelector(".main-nav");


mobileMenuButton.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});


mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});


/* ---------------------------------------------------------
   19. INITIAL RENDER
   --------------------------------------------------------- */

updateReviewCards();
updateMapFilters();

setTimeout(() => {
  map.invalidateSize();
}, 250);
