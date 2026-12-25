/* =========================================================
   THE BOROUGH ATLAS
   Main application script

   To add a restaurant, add another object to the
   restaurants array below. Keep the same field names.
   ========================================================= */


/* ---------------------------------------------------------
   1. RESTAURANTS
   --------------------------------------------------------- */

const restaurants = [
  {
    id: "north-dumpling",
    name: "North Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7177,
    lng: -73.9958,
    summary: "A fantastic value and one of Chinatown's great casual dining options.",
    review: "A fantastic value and one of Chinatown's great casual dining options. The scallion pancake is particularly memorable: considerably thicker than the typical version, with a wonderfully satisfying texture. The rest of the menu is equally impressive. It's the sort of place where it's difficult to go wrong with an order."
  },
  {
    id: "golden-unicorn",
    name: "Golden Unicorn",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7137,
    lng: -73.9975,
    summary: "A grander, traditional dim sum experience.",
    review: "For a more refined dim sum experience, Golden Unicorn is an excellent choice. The venue itself is a major part of the appeal, offering a grander and more traditional dining-room atmosphere than many of Chinatown's smaller establishments. A great place to enjoy a leisurely dim sum meal."
  },
  {
    id: "jin-mei-dumpling",
    name: "Jin Mei Dumpling",
    cuisine: "Chinese",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7171,
    lng: -73.9946,
    summary: "Possibly the best dumplings in New York City.",
    review: "Possibly the best dumplings in New York City. This is a hole-in-the-wall in the most literal sense, but don't let appearances deceive you. The value is extraordinary: you pay in cash, and the chef hands over five dumplings for every dollar. The pork fried dumplings are an absolute must. Five dollars is enough for a genuinely satisfying meal. It's difficult to imagine better value anywhere in the city."
  },
  {
    id: "tacos-el-bronco",
    name: "Tacos El Bronco",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    lat: 40.6515,
    lng: -74.0025,
    summary: "Excellent Tijuana-style tacos from a neighbourhood food-truck institution.",
    review: "Birria Landia without the hype. Somehow, the geniuses at the New York Times haven't quite caught on. Tacos El Bronco is a fantastic food-truck operation specialising in Tijuana-style fare. The birria con queso is the standout: compared with Birria-Landia, there's slightly less cinnamon and consommé, with a greater emphasis on the cheese. At around $4.25 per taco, they're already excellent value, but they'd be a bargain at almost any price."
  },
  {
    id: "la-flor-de-izucar",
    name: "La Flor De Izucar",
    cuisine: "Mexican",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    lat: 40.6487,
    lng: -74.0068,
    summary: "Traditional Mexican bakery fare, pan dulce and champurrado.",
    review: "A great stop for traditional Mexican bakery fare. Be sure to try the pan dulce, Mexican sweet bread, alongside a cup of champurrado. This traditional hot drink combines corn masa, cinnamon, chocolate and piloncillo (unrefined cane sugar). A particularly comforting combination."
  },
  {
    id: "ricas-pupusas",
    name: "Ricas Pupusas & Mas",
    cuisine: "Salvadoran",
    neighbourhood: "Sunnyside",
    borough: "Queens",
    lat: 40.7438,
    lng: -73.9205,
    summary: "An understated pupusa spot that deserves more attention.",
    review: "An understated pupusa spot that deserves more attention. Order the revuelta, filled with pork, cheese and beans. Make sure to accompany it with the tomato sauce, hot sauce and pickled onions. A wonderful introduction to Salvadoran comfort food."
  },
  {
    id: "sarajevo-grill",
    name: "Sarajevo Grill",
    cuisine: "Bosnian",
    neighbourhood: "Astoria",
    borough: "Queens",
    lat: 40.7645,
    lng: -73.9238,
    summary: "A neighbourhood introduction to Bosnian cuisine.",
    review: "A neighbourhood establishment that offers a wonderful introduction to Bosnian cuisine. It is particularly notable for representing a cuisine that remains relatively difficult to find in New York. Order the Bosnian burek and ćevapi, grilled skinless sausages that are a staple of the region."
  },
  {
    id: "cka-ka-qellu",
    name: "Çka Ka Qëllu",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "Bronx",
    lat: 40.8627,
    lng: -73.8972,
    summary: "A distinctive Albanian restaurant in the Bronx's Albanian enclave.",
    review: "Perhaps the quintessential Albanian restaurant in New York's Albanian enclave. The interior is particularly memorable, with wooden floors, walls and ceilings, carpets, jars and ceramics reminiscent of pre-communist Albania. Among our favourites are the feta, mantia, Albanian bread and the traditional mixed grill platter."
  },
  {
    id: "dea-burek",
    name: "Dea Burek",
    cuisine: "Albanian",
    neighbourhood: "Fordham",
    borough: "Bronx",
    lat: 40.8612,
    lng: -73.8991,
    summary: "A traditional burek shop reminiscent of Tirana.",
    review: "This burek shop is reminiscent of the traditional burek shops found throughout Tirana. The ordering process is similarly straightforward to visiting a pizzeria: choose your preferred variety from an assortment of fillings, including cheese, spinach and different meats. A great place to experience one of Albania's most beloved everyday foods."
  },
  {
    id: "mum-feteer",
    name: "Mum Feteer",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    lat: 40.7644,
    lng: -73.9125,
    summary: "A quintessential feteer shop, with savoury and sweet pastries.",
    review: "Mum Feteer is the quintessential feteer shop in New York. Feteer is a traditional Egyptian layered pastry made by stretching dough paper-thin, folding it with ghee or butter, and baking it until crisp and flaky. There are plenty of fillings to choose from, but we recommend the beef: spiced beef, a copious amount of cheese, peppers and olives. The white sauce and hot sauce on the table elevate the meal further. If you're still hungry, the dessert feteers are decadent and make for a wonderful finish. If you're lucky, you'll catch the chefs putting on a show, spinning the feteer dough across their hands and tossing it between one another in an extraordinary display of athleticism, precision and coordination."
  },
  {
    id: "al-sham-sweets",
    name: "Al-Sham Sweets & Pastries",
    cuisine: "Egyptian",
    neighbourhood: "Steinway",
    borough: "Queens",
    lat: 40.7649,
    lng: -73.9114,
    summary: "Egyptian sweets and pastries for those with a serious sweet tooth.",
    review: "A bakery devoted to Egyptian sweets and pastries, and particularly suited to those with a serious sweet tooth. We recommend the basbousa, a dense, moist semolina cake soaked in syrup and topped with almonds and coconut. A word of warning: the syrup is generous and will leave your fingers sticky, so make sure you have a napkin handy."
  },
  {
    id: "arth-aljanathain",
    name: "Arth Aljanathain",
    cuisine: "Yemeni",
    neighbourhood: "Van Nest",
    borough: "Bronx",
    lat: 40.8464,
    lng: -73.8645,
    summary: "Yemeni mandi, maraq and taboon in the Bronx.",
    review: "A Yemeni restaurant in Van Nest, not far from the Bronx Zoo. With each meal, they bring a bowl of maraq, a broth seasoned with spices and lemon, alongside taboon, a large flatbread. We recommend the mandi: tender chicken served over a bed of deeply flavourful rice. The name is associated with the Arabic word for dew, a reference to the tenderness of the meat."
  },
  {
    id: "birria-landia",
    name: "Birria-Landia",
    cuisine: "Mexican",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    lat: 40.7552,
    lng: -73.8831,
    summary: "Some of the city's most flavourful Tijuana-style birria.",
    review: "Birria-Landia has been a household name ever since the New York Times ventured beyond its usual stomping grounds on the Upper East Side and around Prospect Park to discover that Queens has some excellent food, too. The Times' occasional cosplay as a real New Yorker does little to diminish Birria-Landia's greatness. It serves some of the most flavourful Tijuana-style birria in the city, and at around $3.50 per taco, the value is hard to beat. The meat is deeply spiced, with an intense cinnamon undertone, while the consommé makes the whole experience. One of the best meals in the city."
  },
  {
    id: "nepali-bhanchha-ghar",
    name: "Nepali Bhanchha Ghar",
    cuisine: "Nepalese",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    lat: 40.7488,
    lng: -73.8862,
    summary: "Fantastic Nepalese food, especially momos and sel roti.",
    review: "Fantastic Nepalese food, with the momos an absolute must-order. We would also recommend the sel roti, a traditional Nepalese ring-shaped sweet fried bread made from rice batter. Crisp on the outside and soft within, it is served here with a tomato sauce. Particularly enjoyable on a warm day."
  },
  {
    id: "ny-lhasa-liang-fen",
    name: "NY Lhasa Liang Fen",
    cuisine: "Tibetan",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    lat: 40.7472,
    lng: -73.8912,
    summary: "Tibetan momos, thenthuk and tingmo in Jackson Heights.",
    review: "Named after Tibet's holiest city, NY Lhasa clearly holds a special place in the lives of many Tibetan New Yorkers. You'll often see monks from the nearby monastery eating here. The momos are terrific and come steamed, fried or ‘C’ style; the C on the menu means chilli, and in this case the momos are fried before being tossed in a spicy Tibetan hot sauce. We would also recommend the fried thenthuk, a flavourful chicken dish with mushrooms, bell peppers and thick, hand-cut noodles. The food can be relatively spicy, so order some tingmo, a steamed Tibetan bread that makes a great addition to the meal."
  },
  {
    id: "kebab-king",
    name: "Kebab King",
    cuisine: "Indian & Pakistani",
    neighbourhood: "Jackson Heights",
    borough: "Queens",
    lat: 40.7496,
    lng: -73.8903,
    summary: "Kebabs, momos and lassi overlooking the 74th Street transit hub.",
    review: "A favourite of Mayor Mamdani's, Kebab King is well worth a visit. Tucked away on the second floor, it offers the opportunity to sit overlooking the busy streets around the 74th Street–Roosevelt Avenue transit hub. The food is excellent: spicy kebabs and momos pair particularly well with a sweet lassi. The upstairs setting also makes for a great vantage point from which to watch the neighbourhood go by."
  }
];


/* ---------------------------------------------------------
   2. CUISINE INFORMATION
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
    description: "Pupusas and the comforting flavours of El Salvador.",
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
  }
};


/* ---------------------------------------------------------
   3. CULTURAL AREAS
   Approximate editorial polygons, not official boundaries.
   Each polygon is an array of [latitude, longitude].
   --------------------------------------------------------- */

const culturalAreas = [
  {
    id: "chinatown",
    name: "Chinatown",
    label: "Chinese",
    cuisines: ["Chinese"],
    center: [40.7165, -73.9970],
    polygon: [
      [40.7214, -73.9995],
      [40.7205, -73.9918],
      [40.7140, -73.9912],
      [40.7115, -73.9975],
      [40.7140, -74.0017],
      [40.7190, -74.0015]
    ]
  },
  {
    id: "flushing",
    name: "Flushing",
    label: "Chinese",
    cuisines: ["Chinese"],
    center: [40.7590, -73.8310],
    polygon: [
      [40.7652, -73.8370],
      [40.7655, -73.8260],
      [40.7570, -73.8230],
      [40.7520, -73.8305],
      [40.7555, -73.8385]
    ]
  },
  {
    id: "bensonhurst",
    name: "Bensonhurst",
    label: "Chinese",
    cuisines: ["Chinese"],
    center: [40.6115, -73.9940],
    polygon: [
      [40.6170, -74.0015],
      [40.6175, -73.9870],
      [40.6070, -73.9840],
      [40.6040, -73.9930],
      [40.6080, -74.0020]
    ]
  },
  {
    id: "sunset-park",
    name: "Sunset Park",
    label: "Mexican",
    cuisines: ["Mexican"],
    center: [40.6505, -74.0060],
    polygon: [
      [40.6595, -74.0120],
      [40.6580, -73.9970],
      [40.6440, -73.9970],
      [40.6420, -74.0085],
      [40.6480, -74.0140]
    ]
  },
  {
    id: "sunnyside",
    name: "Sunnyside",
    label: "Salvadoran",
    cuisines: ["Salvadoran"],
    center: [40.7435, -73.9210],
    polygon: [
      [40.7490, -73.9270],
      [40.7495, -73.9150],
      [40.7390, -73.9130],
      [40.7370, -73.9220],
      [40.7415, -73.9290]
    ]
  },
  {
    id: "astoria",
    name: "Astoria",
    label: "Bosnian",
    cuisines: ["Bosnian"],
    center: [40.7650, -73.9235],
    polygon: [
      [40.7720, -73.9300],
      [40.7720, -73.9160],
      [40.7610, -73.9140],
      [40.7580, -73.9240],
      [40.7640, -73.9320]
    ]
  },
  {
    id: "fordham",
    name: "Fordham",
    label: "Albanian",
    cuisines: ["Albanian"],
    center: [40.8620, -73.8980],
    polygon: [
      [40.8680, -73.9050],
      [40.8685, -73.8900],
      [40.8570, -73.8880],
      [40.8550, -73.9000],
      [40.8600, -73.9070]
    ]
  },
  {
    id: "steinway",
    name: "Steinway",
    label: "Egyptian",
    cuisines: ["Egyptian"],
    center: [40.7650, -73.9120],
    polygon: [
      [40.7710, -73.9180],
      [40.7715, -73.9060],
      [40.7610, -73.9040],
      [40.7590, -73.9130],
      [40.7640, -73.9200]
    ]
  },
  {
    id: "van-nest",
    name: "Van Nest",
    label: "Yemeni",
    cuisines: ["Yemeni"],
    center: [40.8465, -73.8650],
    polygon: [
      [40.8520, -73.8720],
      [40.8520, -73.8590],
      [40.8410, -73.8570],
      [40.8390, -73.8670],
      [40.8440, -73.8740]
    ]
  },
  {
    id: "jackson-heights-mexican",
    name: "Jackson Heights",
    label: "Mexican",
    cuisines: ["Mexican"],
    center: [40.7550, -73.8830],
    polygon: [
      [40.7590, -73.8890],
      [40.7590, -73.8790],
      [40.7520, -73.8780],
      [40.7500, -73.8850],
      [40.7540, -73.8910]
    ]
  },
  {
    id: "jackson-heights-nepalese",
    name: "Jackson Heights",
    label: "Nepalese",
    cuisines: ["Nepalese"],
    center: [40.7485, -73.8860],
    polygon: [
      [40.7530, -73.8910],
      [40.7530, -73.8810],
      [40.7450, -73.8800],
      [40.7430, -73.8870],
      [40.7480, -73.8930]
    ]
  },
  {
    id: "jackson-heights-tibetan",
    name: "Jackson Heights",
    label: "Tibetan",
    cuisines: ["Tibetan"],
    center: [40.7470, -73.8910],
    polygon: [
      [40.7510, -73.8970],
      [40.7510, -73.8870],
      [40.7430, -73.8860],
      [40.7410, -73.8930],
      [40.7460, -73.8990]
    ]
  },
  {
    id: "jackson-heights-south-asian",
    name: "Jackson Heights",
    label: "Indian & Pakistani",
    cuisines: ["Indian & Pakistani"],
    center: [40.7500, -73.8900],
    polygon: [
      [40.7550, -73.8970],
      [40.7550, -73.8870],
      [40.7470, -73.8850],
      [40.7450, -73.8930],
      [40.7500, -73.9000]
    ]
  }
];


/* ---------------------------------------------------------
   4. MAP INITIALISATION
   --------------------------------------------------------- */

const map = L.map("map", {
  zoomControl: true,
  scrollWheelZoom: true
}).setView([40.735, -73.94], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const enclaveLayer = L.layerGroup().addTo(map);
const flagLayer = L.layerGroup().addTo(map);
const restaurantLayer = L.layerGroup().addTo(map);
const subwayLayer = L.layerGroup();

let selectedRestaurantId = null;
let selectedCuisine = "all";
let selectedNeighbourhood = "all";


/* ---------------------------------------------------------
   5. MAP ICONS
   --------------------------------------------------------- */

function createRestaurantIcon() {
  return L.divIcon({
    className: "restaurant-marker-wrap",
    html: '<div class="restaurant-marker"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}

function createFlagIcon(cuisine) {
  const info = cuisineInfo[cuisine];

  if (!info) return null;

  let flagContent = "";

  if (info.flagImage) {
    flagContent = `<img class="community-flag-image tibetan-flag" src="${info.flagImage}" alt="${cuisine} flag">`;
  } else {
    flagContent = `<span class="community-flag-emoji">${info.flag}</span>`;
  }

  return L.divIcon({
    className: "community-flag-icon",
    html: `
      <div class="community-flag">
        <span class="community-flag-pole"></span>
        ${flagContent}
      </div>
    `,
    iconSize: [38, 43],
    iconAnchor: [5, 42]
  });
}


/* ---------------------------------------------------------
   6. DRAW CULTURAL AREAS AND FLAGS
   --------------------------------------------------------- */

const areaPolygons = {};

function getAreaFlagPosition(area, index) {
  const northmost = Math.max(...area.polygon.map(point => point[0]));

  // Flags sit just north of the northern boundary.
  let lat = northmost + 0.001;
  let lng = area.center[1];

  // Jackson Heights has several overlapping cultural areas.
  // Small horizontal offsets keep the flags distinguishable.
  if (area.id.startsWith("jackson-heights")) {
    const offsets = {
      "jackson-heights-mexican": -0.008,
      "jackson-heights-nepalese": -0.003,
      "jackson-heights-tibetan": 0.003,
      "jackson-heights-south-asian": 0.008
    };

    lng += offsets[area.id] || 0;
  }

  return [lat, lng];
}

culturalAreas.forEach((area, index) => {
  const info = cuisineInfo[area.cuisines[0]];
  const color = info ? info.color : "#82927c";

  const polygon = L.polygon(area.polygon, {
    color: color,
    weight: 1.2,
    opacity: 0.8,
    fillColor: color,
    fillOpacity: 0.22
  });

  polygon.bindTooltip(
    `<strong>${area.name}</strong><br>${area.label}`,
    { sticky: true, direction: "top" }
  );

  polygon.addTo(enclaveLayer);
  areaPolygons[area.id] = polygon;

  const flagIcon = createFlagIcon(area.cuisines[0]);

  if (flagIcon) {
    const flagPosition = getAreaFlagPosition(area, index);
    const flagMarker = L.marker(flagPosition, {
      icon: flagIcon,
      interactive: false,
      keyboard: false,
      zIndexOffset: 700
    });

    flagMarker.addTo(flagLayer);
  }
});


/* ---------------------------------------------------------
   7. DRAW RESTAURANT MARKERS
   --------------------------------------------------------- */

const restaurantMarkers = {};

restaurants.forEach(restaurant => {
  const marker = L.marker(
    [restaurant.lat, restaurant.lng],
    {
      icon: createRestaurantIcon(),
      title: restaurant.name,
      riseOnHover: true
    }
  );

  marker.bindPopup(`
    <div class="popup-name">${restaurant.name}</div>
    <div class="popup-meta">${restaurant.cuisine} · ${restaurant.neighbourhood}</div>
    <a class="popup-link" href="#reviews-section" data-restaurant="${restaurant.id}">
      Read the review ↗
    </a>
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

  marker.addTo(restaurantLayer);
  restaurantMarkers[restaurant.id] = marker;
});


/* ---------------------------------------------------------
   8. FILTERS AND MAP LAYER VISIBILITY
   --------------------------------------------------------- */

const cuisineFilter = document.getElementById("cuisine-filter");
const neighbourhoodFilter = document.getElementById("neighbourhood-filter");

const showEnclaves = document.getElementById("show-enclaves");
const showFlags = document.getElementById("show-flags");
const showRestaurants = document.getElementById("show-restaurants");
const showSubway = document.getElementById("show-subway");

function updateMapFilters() {
  selectedCuisine = cuisineFilter.value;
  selectedNeighbourhood = neighbourhoodFilter.value;

  // Enclave polygons
  enclaveLayer.clearLayers();

  if (showEnclaves.checked) {
    culturalAreas.forEach(area => {
      const cuisineMatches =
        selectedCuisine === "all" ||
        area.cuisines.includes(selectedCuisine);

      const neighbourhoodMatches =
        selectedNeighbourhood === "all" ||
        area.name === selectedNeighbourhood;

      const polygon = areaPolygons[area.id];

      if (polygon && neighbourhoodMatches) {
        const info = cuisineInfo[area.cuisines[0]];
        const baseColor = info ? info.color : "#82927c";

        polygon.setStyle({
          color: baseColor,
          fillColor: baseColor,
          fillOpacity: selectedCuisine === "all"
            ? 0.22
            : (cuisineMatches ? 0.34 : 0.07),
          opacity: selectedCuisine === "all"
            ? 0.8
            : (cuisineMatches ? 1 : 0.25),
          weight: cuisineMatches ? 1.4 : 0.8
        });

        polygon.addTo(enclaveLayer);
      }
    });
  }

  // Flags: hide every flag when one cuisine is selected.
  // Also respect the user's independent flags toggle.
  flagLayer.clearLayers();

  if (selectedCuisine === "all" && showFlags.checked) {
    culturalAreas.forEach((area, index) => {
      const neighbourhoodMatches =
        selectedNeighbourhood === "all" ||
        area.name === selectedNeighbourhood;

      if (!neighbourhoodMatches) return;

      const icon = createFlagIcon(area.cuisines[0]);
      if (!icon) return;

      L.marker(getAreaFlagPosition(area, index), {
        icon: icon,
        interactive: false,
        keyboard: false,
        zIndexOffset: 700
      }).addTo(flagLayer);
    });
  }

  // Restaurants
  restaurantLayer.clearLayers();

  if (showRestaurants.checked) {
    restaurants.forEach(restaurant => {
      const cuisineMatches =
        selectedCuisine === "all" ||
        restaurant.cuisine === selectedCuisine;

      const neighbourhoodMatches =
        selectedNeighbourhood === "all" ||
        restaurant.neighbourhood === selectedNeighbourhood;

      if (cuisineMatches && neighbourhoodMatches) {
        restaurantMarkers[restaurant.id].addTo(restaurantLayer);
      }
    });
  }

  updateCuisineCards();
  updateReviewCards();
}

cuisineFilter.addEventListener("change", updateMapFilters);
neighbourhoodFilter.addEventListener("change", updateMapFilters);

showEnclaves.addEventListener("change", updateMapFilters);
showFlags.addEventListener("change", updateMapFilters);
showRestaurants.addEventListener("change", updateMapFilters);

showSubway.addEventListener("change", () => {
  if (showSubway.checked) {
    if (!map.hasLayer(subwayLayer)) {
      subwayLayer.addTo(map);
    }
  } else if (map.hasLayer(subwayLayer)) {
    map.removeLayer(subwayLayer);
  }
});


/* ---------------------------------------------------------
   9. CUISINE FILTER OPTIONS
   --------------------------------------------------------- */

function populateCuisineFilter() {
  const cuisines = Object.keys(cuisineInfo);

  cuisines.forEach(cuisine => {
    const option = document.createElement("option");
    option.value = cuisine;
    option.textContent = cuisine;
    cuisineFilter.appendChild(option);
  });
}


/* ---------------------------------------------------------
   10. CUISINE DIRECTORY
   --------------------------------------------------------- */

function updateCuisineCards() {
  const grid = document.getElementById("cuisine-grid");
  grid.innerHTML = "";

  Object.entries(cuisineInfo).forEach(([cuisine, info]) => {
    const count = restaurants.filter(item => item.cuisine === cuisine).length;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "cuisine-card";

    const flagMarkup = info.flagImage
      ? `<img src="${info.flagImage}" alt="${cuisine} flag">`
      : info.flag;

    card.innerHTML = `
      <span class="cuisine-card-flag">${flagMarkup}</span>
      <h3>${cuisine}</h3>
      <p>${info.description}</p>
      <p>${count} ${count === 1 ? "restaurant" : "restaurants"}</p>
    `;

    card.addEventListener("click", () => {
      cuisineFilter.value = cuisine;
      updateMapFilters();
      document.getElementById("map-section").scrollIntoView({
        behavior: "smooth"
      });
    });

    grid.appendChild(card);
  });
}


/* ---------------------------------------------------------
   11. RESTAURANT REVIEWS
   --------------------------------------------------------- */

const reviewGrid = document.getElementById("review-grid");
const reviewSearch = document.getElementById("review-search");
const emptyState = document.getElementById("empty-state");

function updateReviewCards() {
  const searchTerm = reviewSearch.value.trim().toLowerCase();

  const visibleRestaurants = restaurants.filter(restaurant => {
    const cuisineMatches =
      selectedCuisine === "all" ||
      restaurant.cuisine === selectedCuisine;

    const neighbourhoodMatches =
      selectedNeighbourhood === "all" ||
      restaurant.neighbourhood === selectedNeighbourhood;

    const searchMatches =
      !searchTerm ||
      restaurant.name.toLowerCase().includes(searchTerm) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm) ||
      restaurant.neighbourhood.toLowerCase().includes(searchTerm) ||
      restaurant.summary.toLowerCase().includes(searchTerm);

    return cuisineMatches && neighbourhoodMatches && searchMatches;
  });

  reviewGrid.innerHTML = "";

  visibleRestaurants.forEach(restaurant => {
    const card = document.createElement("article");
    card.className = "review-card";

    card.innerHTML = `
      <p class="eyebrow">${restaurant.cuisine} · ${restaurant.neighbourhood}</p>
      <h3>${restaurant.name}</h3>
      <p>${restaurant.summary}</p>
      <button class="text-button" type="button" data-review="${restaurant.id}">
        Read review ↗
      </button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openReview(restaurant.id);
    });

    reviewGrid.appendChild(card);
  });

  emptyState.hidden = visibleRestaurants.length !== 0;
}

reviewSearch.addEventListener("input", updateReviewCards);


/* ---------------------------------------------------------
   12. REVIEW MODAL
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
  modalCuisine.textContent = restaurant.cuisine;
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
  if (event.target === reviewModal) {
    closeReview();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeReview();
  }
});

modalMapLink.addEventListener("click", () => {
  if (!selectedRestaurantId) return;

  const restaurant = restaurants.find(item => item.id === selectedRestaurantId);
  if (!restaurant) return;

  closeReview();

  cuisineFilter.value = "all";
  neighbourhoodFilter.value = restaurant.neighbourhood;
  updateMapFilters();

  map.setView([restaurant.lat, restaurant.lng], 15);

  const marker = restaurantMarkers[restaurant.id];
  if (marker && map.hasLayer(restaurantLayer)) {
    marker.openPopup();
  }

  document.getElementById("map-section").scrollIntoView({
    behavior: "smooth"
  });
});


/* ---------------------------------------------------------
   13. SUBWAY OVERLAY
   MTA Subway Service Lines public GeoJSON dataset.
   The overlay is optional: failure will not break the map.
   --------------------------------------------------------- */

const subwayDataUrl =
  "https://data.ny.gov/resource/s692-irgq.geojson?$limit=5000";

const subwayColors = {
  "1": "#ee352e",
  "2": "#ee352e",
  "3": "#ee352e",
  "4": "#00933c",
  "5": "#00933c",
  "6": "#00933c",
  "7": "#b933ad",
  "A": "#0039a6",
  "C": "#0039a6",
  "E": "#0039a6",
  "B": "#ff6319",
  "D": "#ff6319",
  "F": "#ff6319",
  "M": "#ff6319",
  "G": "#6cbe45",
  "J": "#996633",
  "Z": "#996633",
  "L": "#a7a9ac",
  "N": "#fccc0a",
  "Q": "#fccc0a",
  "R": "#fccc0a",
  "W": "#fccc0a",
  "S": "#808183",
  "SI": "#0039a6"
};

function getSubwayColor(feature) {
  const properties = feature.properties || {};

  const serviceText = [
    properties.service,
    properties.service_name,
    properties.route,
    properties.route_id,
    properties.name
  ]
    .filter(Boolean)
    .join(" ")
    .toUpperCase();

  const routeMatch = serviceText.match(/\b(1|2|3|4|5|6|7|A|B|C|D|E|F|G|J|L|M|N|Q|R|S|W|Z|SI)\b/);

  if (routeMatch && subwayColors[routeMatch[1]]) {
    return subwayColors[routeMatch[1]];
  }

  return "#e2a23a";
}

async function loadSubwayLines() {
  try {
    const response = await fetch(subwayDataUrl);

    if (!response.ok) {
      throw new Error(`Subway data request failed: ${response.status}`);
    }

    const geojson = await response.json();

    if (!geojson || !Array.isArray(geojson.features)) {
      throw new Error("The subway dataset did not return GeoJSON features.");
    }

    L.geoJSON(geojson, {
      style: feature => ({
        color: getSubwayColor(feature),
        weight: 2.5,
        opacity: 0.82
      }),
      interactive: false
    }).addTo(subwayLayer);

    if (showSubway.checked && !map.hasLayer(subwayLayer)) {
      subwayLayer.addTo(map);
    }
  } catch (error) {
    console.warn("The subway overlay could not be loaded.", error);
  }
}


/* ---------------------------------------------------------
   14. PRINT MAP
   --------------------------------------------------------- */

document.getElementById("print-map-button").addEventListener("click", () => {
  window.print();
});


/* ---------------------------------------------------------
   15. MOBILE NAVIGATION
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
   16. START THE WEBSITE
   --------------------------------------------------------- */

populateCuisineFilter();
updateCuisineCards();
updateReviewCards();
updateMapFilters();
loadSubwayLines();

// Leaflet sometimes calculates the map size before the page
// has finished laying out. This refreshes it after rendering.
setTimeout(() => {
  map.invalidateSize();
}, 250);
