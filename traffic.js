// Backend B.Max: mengambil data lalu lintas dari TomTom.
// API Key dibaca dari Vercel Environment Variables (TOMTOM_API_KEY),
// jadi tidak pernah muncul di kode frontend.

module.exports = async function handler(req, res) {
  // 1. Pastikan kunci tersedia di server
  const apiKey = process.env.TOMTOM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "TOMTOM_API_KEY belum diatur di Vercel." });
  }

  // 2. Baca dan periksa koordinat dari alamat: /api/traffic?lat=...&lon=...
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  const koordinatValid =
    Number.isFinite(lat) && Number.isFinite(lon) &&
    lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;

  if (!koordinatValid) {
    return res.status(400).json({ error: "Parameter lat dan lon harus berupa angka yang valid." });
  }

  // 3. Panggil TomTom Flow Segment Data (batas waktu 8 detik)
  const url =
    "https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json" +
    "?key=" + encodeURIComponent(apiKey) +
    "&point=" + lat + "," + lon;

  const pengendali = new AbortController();
  const timer = setTimeout(() => pengendali.abort(), 8000);

  try {
    const response = await fetch(url, { signal: pengendali.signal });

    if (!response.ok) {
      return res.status(502).json({ error: "TomTom menjawab dengan status " + response.status + "." });
    }

    const hasil = await response.json();
    const segmen = hasil.flowSegmentData;

    if (!segmen) {
      return res.status(502).json({ error: "Format data TomTom tidak dikenali." });
    }

    // 4. Kirim hanya data yang dipakai dashboard
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=30");
    return res.status(200).json({
      currentSpeed: segmen.currentSpeed,
      freeFlowSpeed: segmen.freeFlowSpeed,
      currentTravelTime: segmen.currentTravelTime,
      freeFlowTravelTime: segmen.freeFlowTravelTime,
      confidence: segmen.confidence,
      roadClosure: segmen.roadClosure
    });
  } catch (error) {
    const pesan = error.name === "AbortError" ? "TomTom terlalu lama menjawab." : "Gagal menghubungi TomTom.";
    return res.status(502).json({ error: pesan });
  } finally {
    clearTimeout(timer);
  }
};