function getTrip() {
  const saved = localStorage.getItem("trip");
  return saved ? JSON.parse(saved) : [];
}

function saveTrip(list) {
  localStorage.setItem("trip", JSON.stringify(list));
}

function addToTrip(name) {
  const trip = getTrip();
  if (!trip.includes(name)) {
    trip.push(name);
    saveTrip(trip);
  }
}

function removeFromTrip(name) {
  const trip = getTrip().filter(function (n) {
    return n !== name;
  });
  saveTrip(trip);
}
