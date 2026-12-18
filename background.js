(() => {
  // src/extension/mv3/backgroundEntry.ts
  var NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
  var OSRM_CAR_URL = "https://routing.openstreetmap.de/routed-car/route/v1/driving";
  var OSRM_BIKE_URL = "https://routing.openstreetmap.de/routed-bike/route/v1/driving";
  var OSRM_FALLBACK_CAR_URL = "https://router.project-osrm.org/route/v1/driving";
  var geocodeQueue = Promise.resolve();
  var lastNominatimAt = 0;
  var routeQueue = Promise.resolve();
  var lastRouteAt = 0;
  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }
  async function queryNominatimOnce(q) {
    const now = Date.now();
    const waitMs = Math.max(0, 1100 - (now - lastNominatimAt));
    if (waitMs > 0) await sleep(waitMs);
    lastNominatimAt = Date.now();
    const url = `${NOMINATIM_URL}?format=json&countrycodes=se&limit=1&q=${encodeURIComponent(q)}`;
    try {
      const resp = await fetch(url, {
        headers: { Accept: "application/json" }
      });
      if (!resp.ok) return null;
      const rows = await resp.json();
      if (!Array.isArray(rows) || rows.length === 0) return null;
      const lat = parseFloat(rows[0].lat);
      const lon = parseFloat(rows[0].lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return {
        lat,
        lon,
        displayName: rows[0].display_name || q
      };
    } catch {
      return null;
    }
  }
  function enqueueGeocode(query) {
    const task = geocodeQueue.then(async () => {
      const cleaned = query.trim();
      if (!cleaned) return null;
      const simplified = cleaned.replace(/\([^)]*\)/g, "").replace(/\s+\d+[a-z]?$/i, "").replace(/\s*-\s*/g, " ").trim();
      const candidates = Array.from(
        /* @__PURE__ */ new Set([cleaned, `${cleaned}, Sverige`, `${simplified}, Sverige`])
      );
      for (const candidate of candidates) {
        const hit = await queryNominatimOnce(candidate);
        if (hit) return hit;
      }
      return null;
    });
    geocodeQueue = task.then(
      () => void 0,
      () => void 0
    );
    return task;
  }
  async function fetchOsrmLeg(baseUrl, fromLon, fromLat, toLon, toLat) {
    const url = `${baseUrl}/${fromLon},${fromLat};${toLon},${toLat}?overview=false`;
    try {
      const resp = await fetch(url, { headers: { Accept: "application/json" } });
      if (!resp.ok) return null;
      const json = await resp.json();
      const route = json.routes?.[0];
      if (json.code !== "Ok" || !route) return null;
      return { distanceM: route.distance, durationS: route.duration };
    } catch {
      return null;
    }
  }
  function enqueueRoute(fromLat, fromLon, toLat, toLon) {
    const task = routeQueue.then(async () => {
      const now = Date.now();
      const waitMs = Math.max(0, 260 - (now - lastRouteAt));
      if (waitMs > 0) await sleep(waitMs);
      lastRouteAt = Date.now();
      let car = await fetchOsrmLeg(OSRM_CAR_URL, fromLon, fromLat, toLon, toLat);
      if (!car) {
        car = await fetchOsrmLeg(OSRM_FALLBACK_CAR_URL, fromLon, fromLat, toLon, toLat);
      }
      const bike = await fetchOsrmLeg(OSRM_BIKE_URL, fromLon, fromLat, toLon, toLat);
      if (!car && !bike) return null;
      const carKm = car ? Math.max(0.5, Math.round(car.distanceM / 1e3 * 10) / 10) : Math.max(0.5, Math.round(bike.distanceM * 1.12 / 1e3 * 10) / 10);
      const carMin = car ? Math.max(4, Math.round(car.durationS / 60 * 1.22 + 2)) : Math.max(5, Math.round(carKm / 36 * 60 + 4));
      const bikeKm = bike ? Math.max(0.5, Math.round(bike.distanceM / 1e3 * 10) / 10) : Math.max(0.5, Math.round(carKm * 0.92 * 10) / 10);
      const bikeMin = bike ? Math.max(4, Math.round(bike.durationS / 60 * 1.05)) : Math.max(4, Math.round(bikeKm / 15 * 60 + 2));
      return { carKm, carMin, bikeKm, bikeMin };
    });
    routeQueue = task.then(
      () => void 0,
      () => void 0
    );
    return task;
  }
  var runtimeApi = globalThis;
  var onMessage = runtimeApi.browser?.runtime?.onMessage || runtimeApi.chrome?.runtime?.onMessage;
  onMessage?.addListener((message, _sender, sendResponse) => {
    if (message?.type === "IBIS_GEOCODE" && typeof message.query === "string") {
      enqueueGeocode(message.query).then((coords) => sendResponse({ coords })).catch(() => sendResponse({ coords: null }));
      return true;
    }
    if (message?.type === "IBIS_ROUTE" && message.from && message.to && Number.isFinite(message.from.lat) && Number.isFinite(message.from.lon) && Number.isFinite(message.to.lat) && Number.isFinite(message.to.lon)) {
      enqueueRoute(message.from.lat, message.from.lon, message.to.lat, message.to.lon).then((route) => sendResponse({ route })).catch(() => sendResponse({ route: null }));
      return true;
    }
    return void 0;
  });
})();
