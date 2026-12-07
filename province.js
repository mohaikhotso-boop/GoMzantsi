const params = new URLSearchParams(window.location.search);
const province = params.get("name");

document.getElementById("province-title").textContent = province;
const rows = document.getElementById("rows");

const list = attractions.filter(function (item) {
  return item.province === province;
});

function showRows(items) {
  rows.innerHTML = "";
  if (items.length === 0) {
    rows.innerHTML = "<p>No attractions in this category yet.</p>";
    return;
  }
  items.forEach(function (item) {
    rows.innerHTML += `
      <article class="row">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" />
        <div class="row-body">
          <h3>${item.name}</h3>
          <p>${item.category}</p>
          <a class="btn" href="details.html?name=${encodeURIComponent(item.name)}">View details</a>
                    <button class="btn small" data-name="${item.name}">
            ${getTrip().includes(item.name) ? "Added" : "Add to trip"}
          </button>
        </div>
      </article>
    `;
  });
  animateCards(".row");
}

showRows(list);

const chips = document.querySelectorAll(".filters .chip");

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (c) {
      c.classList.remove("active");
    });
    chip.classList.add("active");

    const category = chip.textContent;

    if (category === "All") {
      showRows(list);
    } else {
      showRows(
        list.filter(function (item) {
          return item.category === category;
        }),
      );
    }
  });
});

rows.addEventListener("click", function (event) {
  const name = event.target.dataset.name;
  if (name) {
    addToTrip(name);
    event.target.textContent = "Added";
  }
});
