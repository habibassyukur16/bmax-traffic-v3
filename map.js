// Peta Live Traffic (Leaflet)
let trafficMap;
let statusMarker;

const STATUS_COLORS = {
  Lancar: "#31d6a0",
  Padat: "#ffc857",
  Macet: "#ff5d78",
  Ditutup: "#ff5d78"
};

function initTrafficMap() {
  const container = document.getElementById("traffic-map");

  if (!container || typeof L === "undefined") {
    console.error("Peta gagal dibuat: elemen #traffic-map atau Leaflet tidak ditemukan.");
    return;
  }

  // Titik pemantauan: Medan City Center
  const lat = 3.5952;
  const lon = 98.6722;

  trafficMap = L.map("traffic-map").setView([lat, lon], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
    subdomains: "abc"
  }).addTo(trafficMap);

  statusMarker = L.circleMarker([lat, lon], {
    radius: 10,
    color: "#27d9f2",
    weight: 2,
    fillColor: "#ffc857",
    fillOpacity: 0.85
  })
    .addTo(trafficMap)
    .bindPopup("Titik pemantauan: Medan City Center");

  // Jaga-jaga kalau ukuran kotak peta baru final setelah halaman selesai dimuat
  setTimeout(function () {
    trafficMap.invalidateSize();
  }, 300);
}

// Dipanggil app.js setiap data TomTom diperbarui
function updateMapStatus(status) {
  if (!statusMarker) return;
  statusMarker.setStyle({ fillColor: STATUS_COLORS[status] || "#ffc857" });
}