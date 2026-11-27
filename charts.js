let speedChart;

function initTrafficChart() {
  const ctx = document.getElementById("trafficChart");
  speedChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["-5m", "-4m", "-3m", "-2m", "-1m", "Now"],
      datasets: [{
        label: "Kecepatan (km/jam)",
        data: [29, 34, 31, 38, 35, 32],
        borderColor: "#27d9f2",
        backgroundColor: "rgba(39,217,242,.12)",
        fill: true, tension: .38, borderWidth: 2,
        pointRadius: 3, pointBackgroundColor: "#27d9f2"
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: "rgba(120,146,173,.10)" }, ticks: { color: "#7892ad", font: { size: 9 } } },
        y: { min: 0, max: 80, grid: { color: "rgba(120,146,173,.10)" }, ticks: { color: "#7892ad", font: { size: 9 } } }
      }
    }
  });
}

function addSpeedPoint(speed) {
  if (!speedChart) return;
  const now = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  speedChart.data.labels.push(now);
  speedChart.data.datasets[0].data.push(speed);
  if (speedChart.data.labels.length > 8) {
    speedChart.data.labels.shift();
    speedChart.data.datasets[0].data.shift();
  }
  speedChart.update();
}
