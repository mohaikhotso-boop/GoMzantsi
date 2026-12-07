const list = document.getElementById("trip-list");
const count = document.getElementById("trip-count");

function showTrip() {
  const names = getTrip();
  list.innerHTML = "";
  count.textContent = names.length + " attractions in your trip";

  if (names.length === 0) {
    list.innerHTML =
      "<p>Your trip is empty. Go back and add some attractions.</p>";
    return;
  }

  names.forEach(function (name) {
    const item = attractions.find(function (a) {
      return a.name === name;
    });
    if (item) {
      list.innerHTML += `
        <article class="row">
          <img src="${item.image}" alt="${item.alt}" loading="lazy" />
          <div class="row-body">
            <h3>${item.name}</h3>
            <p>${item.province} | ${item.category}</p>
            <a class="btn small" href="details.html?name=${encodeURIComponent(item.name)}">View details</a>
            <button class="btn small remove" data-remove="${item.name}">Remove</button>
          </div>
        </article>
      `;
    }
  });
  animateCards(".row");
}

showTrip();

list.addEventListener("click", function (event) {
  const name = event.target.dataset.remove;
  if (name) {
    removeFromTrip(name);
    showTrip();
  }
});

document.getElementById("clear-trip").addEventListener("click", function () {
  saveTrip([]);
  showTrip();
});
