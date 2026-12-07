const grid = document.getElementById("grid");

function showAttractions(list) {
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = "<p>No attractions added yet.</p>";
    return;
  }

  list.forEach(function (item) {
    grid.innerHTML += `
        <article class="card">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" />
            <div class="card-body">
                <h3>${item.name}</h3>
                <p><a href="province.html?name=${encodeURIComponent(item.province)}">${item.province}</a></p>
                          <button class="btn small" data-name="${item.name}">
            ${getTrip().includes(item.name) ? "Added" : "Add to trip"}
          </button>
            </div>
        </article>
        `;
  });
  animateCards(".card");
}

showAttractions(attractions);

const chips = document.querySelectorAll(".chip");

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (c) {
      c.classList.remove("active");
    });
    chip.classList.add("active");

    const province = chip.textContent;

    if (province === "All") {
      showAttractions(attractions);
    } else {
      showAttractions(
        attractions.filter(function (item) {
          return item.province === province;
        }),
      );
    }
  });
});

const searchForm = document.querySelector(".search");
const searchInput = document.querySelector(".search input");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = searchInput.value.trim().toLowerCase();

  showAttractions(
    attractions.filter(function (item) {
      return (
        item.name.toLowerCase().includes(text) ||
        item.province.toLowerCase().includes(text)
      );
    }),
  );

  document.getElementById("attractions").scrollIntoView();

  chips.forEach(function (c) {
    c.classList.remove("active");
  });
});

grid.addEventListener("click", function (event) {
  const name = event.target.dataset.name;
  if (name) {
    addToTrip(name);
    event.target.textContent = "Added";
  }
});
