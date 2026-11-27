
const BMAX_CONFIG = {
  latitude: 3.5952,
  longitude: 98.6722,
  refreshInterval: 60000,
  apiEndpoint: "/api/traffic"
};

const getElement = (id) => document.getElementById(id);

function setText(id, value) {
  const element = getElement(id);
  if (element) element.textContent = value;
}

// Jam digital
function updateClock() {
  const clock = getElement("clock");

  if (clock) {
    clock.textContent = new Date().toLocaleTimeString("id-ID", {
      hour12: false
    });
  }
}

// Memperbarui indikator dashboard
function updateTraffic(data) {
  const speed = Number(data.currentSpeed);
  const freeSpeed = Number(data.freeFlowSpeed);

  if (!Number.isFinite(speed) || !Number.isFinite(freeSpeed)) {
    throw new Error("Data kecepatan tidak valid.");
  }

  const congestion = freeSpeed > 0
    ? Math.round(
        Math.max(0, Math.min(100,
          (1 - speed / freeSpeed) * 100
        ))
      )
    : 0;

  let status = "Lancar";

  if (data.roadClosure) {
    status = "Ditutup";
  } else if (congestion >= 60) {
    status = "Macet";
  } else if (congestion >= 30) {
    status = "Padat";
  }

  setText("avg-speed", speed);
  setText("traffic-status", status);
  setText("congestion-index", congestion);
  setText("data-source", "TOMTOM LIVE");
  setText("connection-label", "LIVE DATA");
  setText("api-status", "Connected");

  setText(
    "last-update",
    "Diperbarui " + new Date().toLocaleTimeString("id-ID")
  );

  setText(
    "traffic-insight",
    data.roadClosure
      ? "TomTom melaporkan penutupan jalan pada segmen yang dipantau."
      : `Kecepatan saat ini ${speed} km/jam dari kecepatan bebas hambatan ${freeSpeed} km/jam. Kondisi: ${status}.`
  );

  // Update warna indikator peta
  if (typeof updateMapStatus === "function") {
    updateMapStatus(status);
  }

  // Masukkan kecepatan ke grafik
  if (typeof addSpeedPoint === "function") {
    addSpeedPoint(speed);
  }

  console.log("B.Max Traffic Data:", data);
}

// Mengambil data dari backend TomTom
async function fetchTraffic() {
  setText("connection-label", "CONNECTING...");

  try {
    const url = new URL(
      BMAX_CONFIG.apiEndpoint,
      window.location.origin
    );

    url.searchParams.set("lat", BMAX_CONFIG.latitude);
    url.searchParams.set("lon", BMAX_CONFIG.longitude);

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json"
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "API request failed.");
    }

    updateTraffic(result);

  } catch (error) {
    console.error("B.Max API Error:", error);

    setText("connection-label", "API OFFLINE");
    setText("data-source", "UNAVAILABLE");
    setText("api-status", "Connection failed");

    setText(
      "traffic-insight",
      "Data TomTom belum tersedia. Periksa koneksi backend dan konfigurasi API."
    );
  }
}

// Mengaktifkan seluruh komponen

function initializeBMax() {
  console.log("B.Max Initializing...");

  // Aktifkan peta
  if (typeof initTrafficMap === "function") {
    initTrafficMap();
    console.log("Map initialized");
  } else {
    console.error("initTrafficMap tidak ditemukan!");
  }

  // Aktifkan grafik
  if (typeof initTrafficChart === "function") {
    initTrafficChart();
    console.log("Chart initialized");
  } else {
    console.error("initTrafficChart tidak ditemukan!");
  }

  updateClock();
  setInterval(updateClock, 1000);

  fetchTraffic();
  setInterval(fetchTraffic, BMAX_CONFIG.refreshInterval);
}
