const cities = [
  { name: "Cape Town", province: "Western Cape", lat: -33.92, lng: 18.42 },
  { name: "Johannesburg", province: "Gauteng", lat: -26.2, lng: 28.05 },
  { name: "Durban", province: "KwaZulu-Natal", lat: -29.86, lng: 31.02 },
  { name: "Gqeberha", province: "Eastern Cape", lat: -33.96, lng: 25.6 },
  { name: "Polokwane", province: "Limpopo", lat: -23.9, lng: 29.45 },
  { name: "Mbombela", province: "Mpumalanga", lat: -25.47, lng: 30.99 },
  { name: "Bloemfontein", province: "Free State", lat: -29.12, lng: 26.21 },
  { name: "Mahikeng", province: "North West", lat: -25.86, lng: 25.64 },
  { name: "Kimberley", province: "Northern Cape", lat: -28.74, lng: 24.77 },
];

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");

cities.forEach(function (city) {
  fromSelect.innerHTML += `<option value="${city.name}">${city.name}</option>`;
  toSelect.innerHTML += `<option value="${city.name}">${city.name}</option>`;
});

toSelect.selectedIndex = 1;

function distanceKm(a, b) {
  const toRad = function (deg) {
    return (deg * Math.PI) / 180;
  };
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function formatTime(hours) {
  const total = Math.round(hours * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h + " h " + m + " min";
}

document.getElementById("planner").addEventListener("submit", function (event) {
  event.preventDefault();

  const from = cities.find(function (c) {
    return c.name === fromSelect.value;
  });
  const to = cities.find(function (c) {
    return c.name === toSelect.value;
  });
  const result = document.getElementById("result");

  if (from.name === to.name) {
    result.innerHTML = "<p>Please choose two different cities.</p>";
    return;
  }

  const straight = distanceKm(from, to);
  const road = Math.round(straight * 1.2);
  const driveTime = formatTime(road / 85);
  const flightTime = formatTime(straight / 750 + 1);

  const flightsLink =
    "https://www.google.com/travel/flights?q=" +
    encodeURIComponent("Flights from " + from.name + " to " + to.name);
  const mapsLink =
    "https://www.google.com/maps/dir/?api=1&origin=" +
    encodeURIComponent(from.name + ", South Africa") +
    "&destination=" +
    encodeURIComponent(to.name + ", South Africa");

  result.innerHTML = `
    <div class="route-card">
      <h2>${from.name} to ${to.name}</h2>
      <p class="meta">About ${road} km by road. These times are estimates.</p>
      <div class="route-options">
        <div class="route-option"><strong>Drive</strong><span>${driveTime}</span><a class="btn small" href="${mapsLink}" target="_blank" rel="noopener">Open in Maps</a></div>
        <div class="route-option"><strong>Fly</strong><span>${flightTime}</span><a class="btn small" href="${flightsLink}" target="_blank" rel="noopener">Search flights</a></div>
        <div class="route-option"><strong>Bus</strong><span>Check times and prices</span><a class="btn small" href="https://www.intercape.co.za" target="_blank" rel="noopener">Intercape</a> <a class="btn small remove" href="https://www.flixbus.co.za" target="_blank" rel="noopener">FlixBus</a></div>
      </div>
    </div>
  `;

  const places = attractions.filter(function (item) {
    return item.province === to.province;
  });

  let cards = "";
  places.forEach(function (item) {
    cards += `
      <article class="card">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" />
        <div class="card-body">
          <h3>${item.name}</h3>
          <p>${item.category}</p>
          <a class="btn small" href="details.html?name=${encodeURIComponent(item.name)}">View details</a>
          <button class="btn small remove" data-name="${item.name}">
            ${getTrip().includes(item.name) ? "Added" : "Add to trip"}
          </button>
        </div>
      </article>
    `;
  });

  result.innerHTML += `<h2 class="places-title">Things to do in ${to.province}</h2><div class="grid">${cards}</div>`;
  animateCards(".card");
});

document.getElementById("result").addEventListener("click", function (event) {
  const name = event.target.dataset.name;
  if (name) {
    addToTrip(name);
    event.target.textContent = "Added";
  }
});
