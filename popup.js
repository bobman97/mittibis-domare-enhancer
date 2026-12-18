(() => {
  // src/extension/constants.ts
  var REFEREE_LEVEL_LABELS = {
    K1: "K1 \u2014 Bl\xE5 / Yngre R\xF6d & l\xE4gre senior",
    K2: "K2 \u2014 R\xF6d medel & Div 5 / Dam Div 3",
    K3: "K3 \u2014 R\xF6d \xE4ldre, HJ/DJ & Div 4 / Dam Div 2",
    K4: "K4 \u2014 Div 3, JAS, HJ/DJ Div 1 & USM",
    DE: "DE \u2014 Distriktselit (Herr Div 2 / Dam Div 1)"
  };
  var PREFERRED_SERIES_PRESETS = [
    "Herrar Division 2",
    "Herrar Division 3",
    "Herrar Division 4",
    "Herrar Division 5",
    "Damer Division 1",
    "Damer Division 2",
    "Damer Division 3",
    "Juniorallsvenskan",
    "Herrjuniorer Division 1",
    "Herrjuniorer Division 2",
    "Damjuniorer Division 1",
    "Damjuniorer Division 2",
    "Herrar Veteran",
    "USM / B\xE4st i Stan",
    "Pojkar R\xF6d (2009\u20132014)",
    "Flickor R\xF6d (2009\u20132013)",
    "Pantamera / Bl\xE5 niv\xE5 (2015+)"
  ];
  var SEED_TS = "2026-12-16T00:00:00Z";
  var SEED_ARENA_COORDS = {
    rotebrohallen: { name: "Rotebrohallen", lat: 59.4765, lon: 17.9136, status: "resolved", displayName: "Rotebrohallen, Sollentuna", updatedAt: SEED_TS },
    "t\xF6jnahallen": { name: "T\xF6jnahallen", lat: 59.4337, lon: 17.9432, status: "resolved", displayName: "T\xF6jnahallen, Sollentuna", updatedAt: SEED_TS },
    "tr\xE4dg\xE5rdsstadshallen (tullinge)": { name: "Tr\xE4dg\xE5rdsstadshallen (Tullinge)", lat: 59.2054, lon: 17.9022, status: "resolved", displayName: "Tr\xE4dg\xE5rdsstadshallen, Tullinge", updatedAt: SEED_TS },
    "skogs\xE4ngshallen": { name: "Skogs\xE4ngshallen", lat: 59.2016, lon: 17.7681, status: "resolved", displayName: "Skogs\xE4ngshallen, Salem", updatedAt: SEED_TS },
    "viksj\xF6 sporthall": { name: "Viksj\xF6 Sporthall", lat: 59.4063, lon: 17.8012, status: "resolved", displayName: "Viksj\xF6 Sporthall, J\xE4rf\xE4lla", updatedAt: SEED_TS },
    grindtorpshallen: { name: "Grindtorpshallen", lat: 59.4426, lon: 18.0672, status: "resolved", displayName: "Grindtorpshallen, T\xE4by", updatedAt: SEED_TS },
    ormingehallen: { name: "Ormingehallen", lat: 59.3228, lon: 18.2584, status: "resolved", displayName: "Ormingehallen, Nacka", updatedAt: SEED_TS },
    "pr\xE4st\xE4ngshallen": { name: "Pr\xE4st\xE4ngshallen", lat: 59.6223, lon: 17.7219, status: "resolved", displayName: "Pr\xE4st\xE4ngshallen, Sigtuna", updatedAt: SEED_TS },
    "sj\xF6stadshallen": { name: "Sj\xF6stadshallen", lat: 59.3025, lon: 18.1069, status: "resolved", displayName: "Sj\xF6stadshallen, Skeppsm\xE4klargatan 1, Hammarby Sj\xF6stad", updatedAt: SEED_TS },
    "strandhallen - tyres\xF6": { name: "Strandhallen - Tyres\xF6", lat: 59.2392, lon: 18.2994, status: "resolved", displayName: "Strandhallen, Tyres\xF6", updatedAt: SEED_TS },
    "v\xE4rmd\xF6 sporthall": { name: "V\xE4rmd\xF6 sporthall", lat: 59.3204, lon: 18.4976, status: "resolved", displayName: "V\xE4rmd\xF6 Sporthall, Hemmesta", updatedAt: SEED_TS },
    tullingehallen: { name: "Tullingehallen", lat: 59.2069, lon: 17.8994, status: "resolved", displayName: "Tullingehallen, Tullinge", updatedAt: SEED_TS },
    "h\xE4gerneholmshallen": { name: "H\xE4gerneholmshallen", lat: 59.4797, lon: 18.1282, status: "resolved", displayName: "H\xE4gerneholmshallen, T\xE4by", updatedAt: SEED_TS },
    "v\xE4stertorpshallen": { name: "V\xE4stertorpshallen", lat: 59.2912, lon: 17.9678, status: "resolved", displayName: "V\xE4stertorpshallen, H\xE4gersten", updatedAt: SEED_TS },
    "smedsg\xE4rdshallen": { name: "Smedsg\xE4rdshallen", lat: 59.5208, lon: 17.9052, status: "resolved", displayName: "Smedsg\xE4rdshallen, Upplands V\xE4sby", updatedAt: SEED_TS },
    "ingar\xF6 sporthall": { name: "Ingar\xF6 Sporthall", lat: 59.2611, lon: 18.4275, status: "resolved", displayName: "Ingar\xF6 Sporthall, Ingar\xF6", updatedAt: SEED_TS },
    "storvreta sporthall": { name: "Storvreta Sporthall", lat: 59.9619, lon: 17.7072, status: "resolved", displayName: "Storvreta Sporthall, Uppsala", updatedAt: SEED_TS },
    "bro sporthall": { name: "Bro Sporthall", lat: 59.5159, lon: 17.6388, status: "resolved", displayName: "Bro Sporthall, Upplands-Bro", updatedAt: SEED_TS },
    "rosendalsskolan norra sporthall": { name: "Rosendalsskolan Norra Sporthall", lat: 59.5469, lon: 18.0819, status: "resolved", displayName: "Rosendalsskolan Norra, Vallentuna", updatedAt: SEED_TS },
    "stora mossen 1": { name: "Stora Mossen 1", lat: 59.3324, lon: 17.9647, status: "resolved", displayName: "Stora Mossen IP, Bromma", updatedAt: SEED_TS },
    "stora mossen 2": { name: "Stora Mossen 2", lat: 59.3324, lon: 17.9647, status: "resolved", displayName: "Stora Mossen IP, Bromma", updatedAt: SEED_TS }
  };

  // src/extension/storage.ts
  var STORAGE_KEYS = {
    SETTINGS: "ibis_settings_v1",
    RATINGS: "ibis_ratings_v1",
    ARENA_COORDS: "ibis_arena_coords_v1",
    ROUTE_CACHE: "ibis_route_cache_v1",
    UI_PREFS: "ibis_ui_prefs_v1",
    FEE_OVERRIDES: "ibis_fee_overrides_v1"
  };
  var DEFAULT_SETTINGS = {
    refereeNumber: "",
    regularColleague: {
      firstName: "",
      lastName: ""
    },
    homeAddress: "",
    homeCoords: null,
    refereeLevel: "K3",
    preferredSeries: [],
    taxRatePercent: 32,
    defaultTransportMode: "car",
    carMileageRatePerMil: 25,
    transitTicketPrice: 43,
    githubRepo: ""
  };
  var DEFAULT_RATINGS = {
    teams: {},
    colleagues: {}
  };
  var SANDBOX_PREFIX = "mittibis_mv3_";
  var SANDBOX_EVENT = "mittibis-storage-changed";
  function getBrowserExtensionStorage() {
    const g = globalThis;
    if (g.browser?.storage?.local) {
      return g.browser.storage.local;
    }
    if (g.chrome?.storage?.local) {
      const local = g.chrome.storage.local;
      return {
        get: (keys) => new Promise((resolve) => {
          local.get(keys, (res) => resolve(res || {}));
        }),
        set: (items) => new Promise((resolve) => {
          local.set(items, () => resolve());
        })
      };
    }
    return null;
  }
  var storageAdapter = {
    isExtensionRuntime() {
      return getBrowserExtensionStorage() !== null;
    },
    async get(key, fallback) {
      const extStorage = getBrowserExtensionStorage();
      if (extStorage) {
        const res = await extStorage.get({ [key]: fallback });
        return res[key] !== void 0 ? res[key] : fallback;
      }
      try {
        const raw = globalThis.localStorage.getItem(SANDBOX_PREFIX + key);
        if (!raw) return fallback;
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    async set(key, value) {
      const extStorage = getBrowserExtensionStorage();
      if (extStorage) {
        await extStorage.set({ [key]: value });
        return;
      }
      try {
        globalThis.localStorage.setItem(SANDBOX_PREFIX + key, JSON.stringify(value));
        globalThis.dispatchEvent(
          new CustomEvent(SANDBOX_EVENT, { detail: { key, newValue: value } })
        );
      } catch (err) {
        console.error("[Mitt iBIS] Failed to write localStorage:", err);
      }
    },
    subscribe(callback) {
      const g = globalThis;
      const api = g.browser?.storage?.onChanged || g.chrome?.storage?.onChanged;
      if (api) {
        const listener = (changes, area) => {
          if (area === "local") {
            callback(Object.keys(changes));
          }
        };
        api.addListener(listener);
        return () => api.removeListener(listener);
      }
      const onCustom = (e) => {
        const detail = e.detail;
        if (detail?.key) callback([detail.key]);
      };
      const onNative = (e) => {
        if (e.key?.startsWith(SANDBOX_PREFIX)) {
          callback([e.key.slice(SANDBOX_PREFIX.length)]);
        }
      };
      globalThis.addEventListener(SANDBOX_EVENT, onCustom);
      globalThis.addEventListener("storage", onNative);
      return () => {
        globalThis.removeEventListener(SANDBOX_EVENT, onCustom);
        globalThis.removeEventListener("storage", onNative);
      };
    }
  };
  async function getSettings() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.SETTINGS,
      DEFAULT_SETTINGS
    );
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      regularColleague: {
        ...DEFAULT_SETTINGS.regularColleague,
        ...saved.regularColleague || {}
      },
      preferredSeries: Array.isArray(saved.preferredSeries) ? saved.preferredSeries : DEFAULT_SETTINGS.preferredSeries,
      defaultTransportMode: saved.defaultTransportMode === "car" || saved.defaultTransportMode === "transit" || saved.defaultTransportMode === "bike" ? saved.defaultTransportMode : DEFAULT_SETTINGS.defaultTransportMode,
      carMileageRatePerMil: typeof saved.carMileageRatePerMil === "number" && Number.isFinite(saved.carMileageRatePerMil) ? saved.carMileageRatePerMil : DEFAULT_SETTINGS.carMileageRatePerMil,
      transitTicketPrice: typeof saved.transitTicketPrice === "number" && Number.isFinite(saved.transitTicketPrice) ? saved.transitTicketPrice : DEFAULT_SETTINGS.transitTicketPrice,
      githubRepo: typeof saved.githubRepo === "string" ? saved.githubRepo : ""
    };
  }
  async function saveSettings(settings) {
    await storageAdapter.set(STORAGE_KEYS.SETTINGS, settings);
  }
  async function getRatings() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.RATINGS,
      DEFAULT_RATINGS
    );
    return {
      teams: saved.teams || {},
      colleagues: saved.colleagues || {}
    };
  }
  async function getArenaCoords() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.ARENA_COORDS,
      {}
    );
    return {
      ...SEED_ARENA_COORDS,
      ...saved
    };
  }

  // src/extension/utils.ts
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // src/extension/geo.ts
  var NOMINATIM_ENDPOINT = "https://nominatim.openstreetmap.org/search";
  var lastNominatimCall = 0;
  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  async function sendRuntimeGeocode(query) {
    const g = globalThis;
    if (g.browser?.runtime?.sendMessage) {
      try {
        const res = await g.browser.runtime.sendMessage({
          type: "IBIS_GEOCODE",
          query
        });
        return res?.coords ?? null;
      } catch {
        return void 0;
      }
    }
    if (g.chrome?.runtime?.sendMessage) {
      return new Promise((resolve) => {
        try {
          g.chrome.runtime.sendMessage({ type: "IBIS_GEOCODE", query }, (resp) => {
            if (g.chrome?.runtime?.lastError) {
              resolve(void 0);
              return;
            }
            const r = resp;
            resolve(r?.coords ?? null);
          });
        } catch {
          resolve(void 0);
        }
      });
    }
    return void 0;
  }
  async function fetchNominatimDirect(query) {
    const now = Date.now();
    const waitMs = Math.max(0, 1100 - (now - lastNominatimCall));
    if (waitMs > 0) await delay(waitMs);
    lastNominatimCall = Date.now();
    const url = `${NOMINATIM_ENDPOINT}?format=json&countrycodes=se&limit=1&q=${encodeURIComponent(
      query
    )}`;
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" }
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) return null;
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return {
        lat,
        lon,
        displayName: data[0].display_name || query
      };
    } catch {
      return null;
    }
  }
  async function geocodeAddress(query) {
    const cleaned = query.trim();
    if (!cleaned) return null;
    const fromWorker = await sendRuntimeGeocode(cleaned);
    if (fromWorker !== void 0) {
      return fromWorker;
    }
    const candidates = [
      cleaned,
      cleaned.replace(/\([^)]*\)/g, "").replace(/\s+\d+$/, "").trim() + ", Sverige"
    ];
    for (const candidate of candidates) {
      const coords = await fetchNominatimDirect(candidate);
      if (coords) return coords;
    }
    return null;
  }
  var ESTIMATED_GAME_DURATION_MS = 95 * 60 * 1e3;
  var MAX_CONTIGUOUS_START_GAP_MS = 195 * 60 * 1e3;

  // src/extension/mv3/popupEntry.ts
  async function initPopup() {
    const app = document.getElementById("popup-root");
    if (!app) return;
    const [settings, ratings, arenas] = await Promise.all([
      getSettings(),
      getRatings(),
      getArenaCoords()
    ]);
    let homeCoords = settings.homeCoords;
    const teamRatingCount = Object.keys(ratings.teams).length;
    const colRatingCount = Object.keys(ratings.colleagues).length;
    const cachedArenaCount = Object.values(arenas).filter((a) => a.status === "resolved").length;
    const levelOptions = Object.keys(REFEREE_LEVEL_LABELS).map(
      (code) => `<option value="${code}" ${settings.refereeLevel === code ? "selected" : ""}>${escapeHtml(
        REFEREE_LEVEL_LABELS[code]
      )}</option>`
    ).join("");
    const seriesHtml = PREFERRED_SERIES_PRESETS.map((series) => {
      const checked = settings.preferredSeries.includes(series) ? "checked" : "";
      return `<label class="series-item"><input type="checkbox" class="pref-series" value="${escapeHtml(
        series
      )}" ${checked} /><span>${escapeHtml(series)}</span></label>`;
    }).join("");
    app.innerHTML = `
    <header class="popup-header">
      <h1>Mitt iBIS Domare</h1>
      <span class="popup-meta">${teamRatingCount} lagbetyg \xB7 ${colRatingCount} kollegor \xB7 ${cachedArenaCount} hallar</span>
    </header>

    <form id="popup-form" class="popup-body">
      <div class="grid-2">
        <div class="field">
          <label for="p-refnum">Domarnummer</label>
          <input id="p-refnum" type="text" placeholder="t.ex. 12345" value="${escapeHtml(
      settings.refereeNumber
    )}" />
        </div>
        <div class="field">
          <label for="p-tax">Skattesats (%)</label>
          <input id="p-tax" type="number" min="0" max="65" step="0.5" value="${settings.taxRatePercent}" />
        </div>
      </div>

      <div class="grid-2">
        <div class="field">
          <label for="p-col-first">Fast kollega \u2014 F\xF6rnamn</label>
          <input id="p-col-first" type="text" placeholder="t.ex. John" value="${escapeHtml(
      settings.regularColleague.firstName
    )}" />
        </div>
        <div class="field">
          <label for="p-col-last">Fast kollega \u2014 Efternamn</label>
          <input id="p-col-last" type="text" placeholder="t.ex. Doe" value="${escapeHtml(
      settings.regularColleague.lastName
    )}" />
        </div>
      </div>

      <div class="field">
        <label for="p-home">Hemadress (OpenStreetMap)</label>
        <div class="inline-row">
          <input id="p-home" type="text" placeholder="t.ex. Exempelgatan 1, Stockholm" value="${escapeHtml(
      settings.homeAddress
    )}" />
          <button type="button" id="p-geo-btn" class="btn-secondary">Sl\xE5 upp</button>
        </div>
        <div id="p-geo-status" class="hint">
          ${homeCoords ? `Position: ${escapeHtml(homeCoords.displayName || settings.homeAddress)}` : "Ej geokodad \xE4nnu"}
        </div>
      </div>

      <div class="field">
        <label for="p-level">Domarniv\xE5</label>
        <select id="p-level">${levelOptions}</select>
      </div>

      <div class="grid-2">
        <div class="field">
          <label for="p-transport">Standardf\xE4rdmedel</label>
          <select id="p-transport">
            <option value="car" ${settings.defaultTransportMode === "car" ? "selected" : ""}>Bil (${settings.carMileageRatePerMil} kr/mil)</option>
            <option value="transit" ${settings.defaultTransportMode === "transit" ? "selected" : ""}>Kollektivt (${settings.transitTicketPrice * 2} kr t/r)</option>
            <option value="bike" ${settings.defaultTransportMode === "bike" ? "selected" : ""}>Cykel (0 kr)</option>
          </select>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="p-mil-rate">Bil kr/mil</label>
            <input id="p-mil-rate" type="number" min="0" max="100" step="0.5" value="${settings.carMileageRatePerMil}" />
          </div>
          <div class="field">
            <label for="p-ticket">Biljett kr</label>
            <input id="p-ticket" type="number" min="0" max="200" step="1" value="${settings.transitTicketPrice}" />
          </div>
        </div>
      </div>

      <div class="field">
        <label>\xD6nskade serier</label>
        <div class="series-box">${seriesHtml}</div>
      </div>

      <div class="popup-footer">
        <span id="p-save-status" class="save-msg"></span>
        <button type="submit" class="btn-primary">Spara profil</button>
      </div>
    </form>
  `;
    const geoBtn = document.getElementById("p-geo-btn");
    const geoStatus = document.getElementById("p-geo-status");
    const homeInput = document.getElementById("p-home");
    geoBtn?.addEventListener("click", async () => {
      const q = homeInput?.value.trim() || "";
      if (!q) return;
      geoBtn.disabled = true;
      geoBtn.textContent = "S\xF6ker...";
      const res = await geocodeAddress(q);
      geoBtn.disabled = false;
      geoBtn.textContent = "Sl\xE5 upp";
      if (res) {
        homeCoords = res;
        if (geoStatus) {
          geoStatus.textContent = `Hittad: ${res.displayName || q} (${res.lat.toFixed(
            3
          )}, ${res.lon.toFixed(3)})`;
        }
      } else if (geoStatus) {
        geoStatus.textContent = "Kunde inte hitta adressen \u2014 prova att ange kommun/ort.";
      }
    });
    document.getElementById("popup-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const saveMsg = document.getElementById("p-save-status");
      const addr = homeInput?.value.trim() || "";
      if (addr && addr !== settings.homeAddress && (!homeCoords || homeCoords === settings.homeCoords)) {
        const res = await geocodeAddress(addr);
        if (res) homeCoords = res;
      } else if (!addr) {
        homeCoords = null;
      }
      const milRaw = parseFloat(
        document.getElementById("p-mil-rate")?.value || "25"
      );
      const ticketRaw = parseFloat(
        document.getElementById("p-ticket")?.value || "43"
      );
      const updated = {
        refereeNumber: document.getElementById("p-refnum")?.value.trim() || "",
        regularColleague: {
          firstName: document.getElementById("p-col-first")?.value.trim() || "",
          lastName: document.getElementById("p-col-last")?.value.trim() || ""
        },
        homeAddress: addr,
        homeCoords,
        refereeLevel: document.getElementById("p-level")?.value || "K3",
        preferredSeries: Array.from(
          document.querySelectorAll(".pref-series:checked")
        ).map((cb) => cb.value),
        taxRatePercent: parseFloat(document.getElementById("p-tax")?.value || "32") || 32,
        defaultTransportMode: document.getElementById("p-transport")?.value || "car",
        carMileageRatePerMil: Number.isFinite(milRaw) && milRaw >= 0 ? milRaw : 25,
        transitTicketPrice: Number.isFinite(ticketRaw) && ticketRaw >= 0 ? ticketRaw : 43,
        githubRepo: settings.githubRepo || ""
      };
      await saveSettings(updated);
      if (saveMsg) {
        saveMsg.textContent = "Sparat & synkat!";
        setTimeout(() => {
          saveMsg.textContent = "";
        }, 2200);
      }
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    void initPopup();
  });
})();
