// ============================================================
// THE BOROUGH TABLE
// Restaurant data, map layers, filters and review cards
// ============================================================

// Restaurant coordinates are approximate editorial placements.
// Update latitude and longitude here if you want to refine them.

const restaurants = [
  {
    id: "north-dumpling",
    name: "North Dumpling",
    cuisine: "Chinese",
    category: "Dumplings",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7175,
    lng: -73.9915,
    colour: "#b66b4c",
    summary: "A fantastic value and one of Chinatown's great casual dining options.",
    review: `A fantastic value and one of Chinatown's great casual dining options. The scallion pancake is particularly memorable: considerably thicker than the typical version, with a wonderfully satisfying texture. The rest of the menu is equally impressive. It's the sort of place where it's difficult to go wrong with an order.`,
    addressNote: "Chinatown location; confirm the exact branch before visiting."
  },
  {
    id: "golden-unicorn",
    name: "Golden Unicorn",
    cuisine: "Chinese",
    category: "Dim sum",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7138,
    lng: -73.9972,
    colour: "#b66b4c",
    summary: "A grander, more traditional setting for a leisurely dim sum meal.",
    review: `For a more refined dim sum experience, Golden Unicorn is an excellent choice. The venue itself is a major part of the appeal, offering a grander and more traditional dining-room atmosphere than many of Chinatown's smaller establishments. A great place to enjoy a leisurely dim sum meal.`,
    addressNote: "Chinatown; map position is approximate."
  },
  {
    id: "jin-mei-dumpling",
    name: "Jin Mei Dumpling",
    cuisine: "Chinese",
    category: "Dumplings",
    neighbourhood: "Chinatown",
    borough: "Manhattan",
    lat: 40.7170,
    lng: -73.9945,
    colour: "#b66b4c",
    summary: "Extraordinary dumplings and some of the best value in the city.",
    review: `Possibly the best dumplings in New York City. This is a hole-in-the-wall in the most literal sense, but don't let appearances deceive you. The value is extraordinary: you pay in cash, and the chef hands over five dumplings for every dollar. The pork fried dumplings are an absolute must. Five dollars is enough for a genuinely satisfying meal. It's difficult to imagine better value anywhere in the city.`,
    addressNote: "Chinatown; map position is approximate."
  },
  {
    id: "tacos-el-bronco",
    name: "Tacos El Bronco",
    cuisine: "Mexican",
    category: "Tijuana-style tacos",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    lat: 40.6510,
    lng: -74.0004,
    colour: "#69835e",
    summary: "Birria Landia without the hype. A fantastic Sunset Park food truck.",
    review: `Birria Landia without the hype. Somehow, the geniuses at the New York Times haven't quite caught on. Tacos El Bronco is a fantastic food-truck operation specialising in Tijuana-style fare. The birria con queso is the standout: compared with Birria-Landia, there's slightly less cinnamon and consommé, with a greater emphasis on the cheese. At around $4.25 per taco, they're already excellent value, but they'd be a bargain at almost any price.`,
    addressNote: "Food truck around 5th Avenue between 37th and 38th Streets."
  },
  {
    id: "la-flor-de-izucar",
    name: "La Flor De Izucar",
    cuisine: "Mexican",
    category: "Bakery",
    neighbourhood: "Sunset Park",
    borough: "Brooklyn",
    lat: 40.6488,
    lng: -74.0015,
    colour: "#69835e",
    summary: "A traditional Mexican bakery. Try the pan dulce and champurrado.",
    review: `A great stop for traditional Mexican bakery fare. Be sure to try the pan dulce, Mexican sweet bread, alongside a cup of champurrado. This traditional hot drink combines corn masa, cinnamon, chocolate and piloncillo (unrefined cane sugar). A particularly comforting combination.`,
    addressNote: "Sunset Park; map position is approximate."
  },
  {
    id: "ricas-pupusas",
    name: "Ricas Pupusas & Mas",
    cuisine: "Salvadoran",
    category: "Pupusas",
    neighbourhood: "Sunnyside",
    borough: "Queens",
    lat: 40.7435,
    lng: -73.9195,
    colour: "#7b8eaa",
    summary: "An understated pupusa spot. Order the revuelta.",
    review: `An understated pupusa spot that deserves more attention. Order the revuelta, filled with pork, cheese and beans. Make sure to accompany it with the tomato sauce, hot sauce and pickled onions. A wonderful introduction to Salvadoran comfort food.`,
    addressNote: "Sunnyside; map position is approximate."
  },
  {
    id: "sarajevo-grill",
    name: "Sarajevo Grill",
    cuisine: "Bosnian",
    category: "Balkan cuisine",
    neighbourhood: "Astoria",
    borough: "Queens",
    lat: 40.7645,
    lng: -73.9235,
    colour: "#aa8b53",
    summary: "A neighbourhood establishment and a rare place to explore Bosnian cuisine.",
    review: `A neighbourhood establishment that offers a wonderful introduction to Bosnian cuisine. It is particularly notable for representing a cuisine that remains relatively difficult to find in New York. Order the Bosnian burek and ćevapi, grilled skinless sausages that are a staple of the region.`,
    addressNote: "Astoria; map position is approximate."
  },
  {
    id: "cka-ka-qellu",
    name: "Çka Ka Qëllu",
    cuisine: "Albanian",
    category: "Traditional Albanian",
    neighbourhood: "Fordham",
    borough: "The Bronx",
    lat: 40.8615,
    lng: -73.8905,
    colour: "#876c91",
    summary: "A memorable Albanian restaurant in the Fordham area.",
    review: `Perhaps the quintessential Albanian restaurant in New York's Albanian enclave. The interior is particularly memorable, with wooden floors, walls and ceilings, carpets, jars and ceramics reminiscent of pre-communist Albania. Among our favourites are the feta, mantia, Albanian bread and the traditional mixed grill platter.`,
    addressNote: "Fordham; map position is approximate."
  },
  {
    id: "dea-burek",
    name: "Dea Burek",
    cuisine: "Albanian",
    category: "Burek bakery",
    neighbourhood: "Fordham",
    borough: "The Bronx",
    lat: 40.8628,
    lng: -73.8890,
    colour: "#876c91",
    summary: "A burek shop reminiscent of the traditional bakeries of Tirana.",
    review: `This burek shop is reminiscent of the traditional burek shops found throughout Tirana. The ordering process is similarly straightforward to visiting a pizzeria: choose your preferred variety from an assortment of fillings, including cheese, spinach and different meats. A great place to experience one of Albania's most beloved everyday foods.`,
    addressNote: "Fordham; map position is approximate."
  }
];


// ============================================================
// MAP INITIALISATION
// ============================================================

const map = L.map("map", {
  scrollWheelZoom: false
}).setView([40.745, -73.955], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


// ============================================================
// NEIGHBOURHOOD / ENCLAVE BOUNDARIES
// These are illustrative editorial shapes, not official borders.
// ============================================================

const enclaveData = [
  {
    name: "Chinatown",
    colour: "#b66b4c",
    coordinates: [
      [40.7200, -73.9995],
      [40.7200, -73.9900],
      [40.7140, -73.9890],
      [40.7110, -73.9950],
      [40.7130, -74.0000]
    ]
  },
  {
    name: "Sunset Park",
    colour: "#69835e",
    coordinates: [
      [40.6570, -74.0120],
      [40.6570, -73.9900],
      [40.6410, -73.9900],
      [40.6410, -74.0120]
    ]
  },
  {
    name: "Sunnyside",
    colour: "#7b8eaa",
    coordinates: [
      [40.7500, -73.9290],
      [40.7500, -73.9080],
      [40.7360, -73.9080],
      [40.7360, -73.9290]
    ]
  },
  {
    name: "Astoria",
    colour: "#aa8b53",
    coordinates: [
      [40.7780, -73.9340],
      [40.7780, -73.9080],
      [40.7580, -73.9080],
      [40.7580, -73.9340]
    ]
  },
  {
    name: "Fordham",
    colour: "#876c91",
    coordinates: [
      [40.8710, -73.9030],
      [40.8710, -73.8780],
      [40.8500, -73.8780],
      [40.8500, -73.9030]
    ]
  }
];

const boundaryLayer = L.layerGroup().addTo(map);

enclaveData.forEach(area => {
  L.polygon(area.coordinates, {
    color: area.colour,
    weight: 2,
    opacity: 0.85,
    fillColor: area.colour,
    fillOpacity: 0.08
  })
  .bindTooltip(area.name, { sticky: true })
  .addTo(boundaryLayer);
});


// ============================================================
// CULTURAL CONCENTRATION LAYER
// Circles are illustrative visualisations, not measured data.
// ============================================================

const concentrationLayer = L.layerGroup();

const concentrationAreas = [
  { name: "Chinatown", lat: 40.7160, lng: -73.9950, radius: 650, colour: "#b66b4c" },
  { name: "Sunset Park", lat: 40.6490, lng: -74.0010, radius: 950, colour: "#69835e" },
  { name: "Sunnyside", lat: 40.7430, lng: -73.9190, radius: 550, colour: "#7b8eaa" },
  { name: "Astoria", lat: 40.7680, lng: -73.9210, radius: 850, colour: "#aa8b53" },
  { name: "Fordham", lat: 40.8610, lng: -73.8910, radius: 700, colour: "#876c91" }
];

concentrationAreas.forEach(area => {
  L.circle([area.lat, area.lng], {
    radius: area.radius,
    color: area.colour,
    weight: 1,
    fillColor: area.colour,
    fillOpacity: 0.17
  })
  .bindTooltip(area.name + " — illustrative cultural concentration")
  .addTo(concentrationLayer);
});


// ============================================================
// RESTAURANT MARKERS
// ============================================================

const markerLayer = L.layerGroup().addTo(map);
const markerById = {};

function makeRestaurantIcon(colour) {
  return L.divIcon({
    className: "restaurant-marker-wrapper",
    html: `<span style="
      display:block;
      width:15px;
      height:15px;
      border:2px solid #fffefa;
      border-radius:50%;
      background:${colour};
      box-shadow:0 1px 5px rgba(0,0,0,0.35);
    "></span>`,
    iconSize: [15, 15],
    iconAnchor: [7, 7]
  });
}

function renderMarkers() {
  markerLayer.clearLayers();

  const cuisine = document.getElementById("cuisine-filter").value;
  const neighbourhood = document.getElementById("neighbourhood-filter").value;

  restaurants.forEach(restaurant => {
    const cuisineMatches = cuisine === "all" || restaurant.cuisine === cuisine;
    const neighbourhoodMatches =
      neighbourhood === "all" || restaurant.neighbourhood === neighbourhood;

    if (!cuisineMatches || !neighbourhoodMatches) return;

    const marker = L.marker(
      [restaurant.lat, restaurant.lng],
      { icon: makeRestaurantIcon(restaurant.colour) }
    );

    marker.bindTooltip(
      `<strong>${restaurant.name}</strong><br>${restaurant.cuisine} · ${restaurant.neighbourhood}`,
      { direction: "top", offset: [0, -7] }
    );

    marker.bindPopup(`
      <div class="map-popup-name">${restaurant.name}</div>
      <div class="map-popup-meta">
        ${restaurant.category} · ${restaurant.neighbourhood}
      </div>
      <div>${restaurant.summary}</div>
      <p>
        <span class="map-popup-link" data-restaurant-id="${restaurant.id}">
          Read the review →
        </span>
      </p>
    `);

    marker.on("popupopen", event => {
      const link = event.popup.getElement().querySelector("[data-restaurant-id]");
      if (link) {
        link.addEventListener("click", () => openRestaurant(restaurant.id));
      }
    });

    marker.addTo(markerLayer);
    markerById[restaurant.id] = marker;
  });
}


// ============================================================
// FILTER MENUS
// ============================================================

const cuisineFilter = document.getElementById("cuisine-filter");
const neighbourhoodFilter = document.getElementById("neighbourhood-filter");

const cuisines = [...new Set(restaurants.map(r => r.cuisine))].sort();
const neighbourhoods = [...new Set(restaurants.map(r => r.neighbourhood))].sort();

cuisines.forEach(cuisine => {
  const option = document.createElement("option");
  option.value = cuisine;
  option.textContent = cuisine;
  cuisineFilter.appendChild(option);
});

neighbourhoods.forEach(neighbourhood => {
  const option = document.createElement("option");
  option.value = neighbourhood;
  option.textContent = neighbourhood;
  neighbourhoodFilter.appendChild(option);
});

cuisineFilter.addEventListener("change", () => {
  renderMarkers();
  renderRestaurantCards();
});

neighbourhoodFilter.addEventListener("change", () => {
  renderMarkers();
  renderRestaurantCards();
});

document.getElementById("reset-filters").addEventListener("click", () => {
  cuisineFilter.value = "all";
  neighbourhoodFilter.value = "all";
  renderMarkers();
  renderRestaurantCards();
});


// ============================================================
// MAP LAYER TOGGLES
// ============================================================

document.getElementById("boundary-toggle").addEventListener("change", event => {
  if (event.target.checked) {
    map.addLayer(boundaryLayer);
  } else {
    map.removeLayer(boundaryLayer);
  }
});

document.getElementById("concentration-toggle").addEventListener("change", event => {
  if (event.target.checked) {
    map.addLayer(concentrationLayer);
  } else {
    map.removeLayer(concentrationLayer);
  }
});


// ============================================================
// RESTAURANT CARDS AND REVIEW DISPLAY
// ============================================================

function renderRestaurantCards() {
  const grid = document.getElementById("restaurant-grid");
  const cuisine = cuisineFilter.value;
  const neighbourhood = neighbourhoodFilter.value;

  const visibleRestaurants = restaurants.filter(restaurant => {
    const cuisineMatches = cuisine === "all" || restaurant.cuisine === cuisine;
    const neighbourhoodMatches =
      neighbourhood === "all" || restaurant.neighbourhood === neighbourhood;

    return cuisineMatches && neighbourhoodMatches;
  });

  grid.innerHTML = "";

  if (visibleRestaurants.length === 0) {
    grid.innerHTML = "<p>No restaurants match those filters.</p>";
    return;
  }

  visibleRestaurants.forEach(restaurant => {
    const card = document.createElement("article");
    card.className = "restaurant-card";

    card.innerHTML = `
      <div class="card-topline">
        <span class="card-category">${restaurant.cuisine} · ${restaurant.category}</span>
        <span class="card-neighbourhood">${restaurant.neighbourhood}</span>
      </div>
      <h3>${restaurant.name}</h3>
      <p>${restaurant.summary}</p>
      <button class="card-link" type="button" data-open-id="${restaurant.id}">
        Read the review →
      </button>
    `;

    card.querySelector("[data-open-id]").addEventListener("click", () => {
      openRestaurant(restaurant.id);
    });

    grid.appendChild(card);
  });
}

function openRestaurant(id) {
  const restaurant = restaurants.find(r => r.id === id);
  if (!restaurant) return;

  const existing = document.getElementById("review-detail");
  if (existing) existing.remove();

  const detail = document.createElement("section");
  detail.id = "review-detail";
  detail.className = "review-detail";

  detail.innerHTML = `
    <div class="review-detail-inner">
      <button class="review-close" type="button" aria-label="Close review">×</button>
      <p class="eyebrow">${restaurant.cuisine} · ${restaurant.neighbourhood}</p>
      <h2>${restaurant.name}</h2>
      <p class="review-category">${restaurant.category}</p>
      <div class="review-body">${restaurant.review}</div>
      <p class="review-location">${restaurant.addressNote}</p>
      <button class="review-back" type="button">Close review</button>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .review-detail {
      position: relative;
      margin: 30px 0 0;
      padding: 35px;
      border: 1px solid var(--line);
      background: var(--white);
    }
    .review-detail-inner {
      max-width: 760px;
      margin: 0 auto;
    }
    .review-detail h2 {
      margin: 0;
      font-family: var(--serif);
      font-size: 36px;
      font-weight: 500;
    }
    .review-category, .review-location {
      color: var(--muted);
      font-size: 11px;
    }
    .review-body {
      margin: 25px 0;
      color: #555b53;
      font-family: var(--serif);
      font-size: 18px;
      line-height: 1.9;
    }
    .review-close {
      position: absolute;
      top: 15px;
      right: 20px;
      border: 0;
      background: transparent;
      color: var(--muted);
      font-size: 28px;
      cursor: pointer;
    }
    .review-back {
      padding: 9px 15px;
      border: 1px solid var(--green);
      background: transparent;
      color: var(--green-dark);
      font: inherit;
      font-size: 11px;
      cursor: pointer;
    }
  `;

  detail.appendChild(style);
  document.getElementById("reviews").appendChild(detail);

  detail.querySelector(".review-close").addEventListener("click", () => detail.remove());
  detail.querySelector(".review-back").addEventListener("click", () => detail.remove());

  detail.scrollIntoView({ behavior: "smooth", block: "center" });

  const marker = markerById[id];
  if (marker) {
    map.setView(marker.getLatLng(), 14);
  }
}


// ============================================================
// INITIAL PAGE RENDER
// ============================================================

renderMarkers();
renderRestaurantCards();


// ============================================================
// PRINT SUPPORT
// ============================================================

window.addEventListener("beforeprint", () => {
  map.invalidateSize();
});
