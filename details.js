const params = new URLSearchParams(window.location.search);
const attractionName = params.get("name");

const item = attractions.find(function (a) {
  return a.name === attractionName;
});

const box = document.getElementById("details");

if (item) {
  box.innerHTML = `
    <a class="back" href="province.html?name=${encodeURIComponent(item.province)}">Back to ${item.province}</a>
    <h1 class="province-title">${item.name}</h1>
    <p class="meta">${item.province} | ${item.category}</p>
    <img class="hero-img" src="${item.image}" alt="${item.alt}" />
    <p class="about">${item.description || "More information coming soon."}</p>
    <button class="btn" data-name="${item.name}">${getTrip().includes(item.name) ? "Added" : "Add to trip"}</button>
      `;
} else {
  box.innerHTML = "<p>Attraction not found.</p>";
}

box.addEventListener("click", function (event) {
  const name = event.target.dataset.name;
  if (name) {
    addToTrip(name);
    event.target.textContent = "Added";
  }
});
