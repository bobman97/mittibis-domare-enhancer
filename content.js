(() => {
  // src/extension/constants.ts
  var aMonths = {
    jan: 0,
    feb: 1,
    mar: 2,
    apr: 3,
    maj: 4,
    jun: 5,
    jul: 6,
    aug: 7,
    sep: 8,
    okt: 9,
    nov: 10,
    dec: 11
  };
  var levelWeights = {
    DE: 5,
    K4: 4,
    K3: 3,
    K2: 2,
    K1: 1
  };
  var levelColors = {
    K1: "#7C3AED",
    K2: "#DC2626",
    K3: "#D97706",
    K4: "#0284C7",
    DE: "#15803D"
  };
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
  var seriesRequirements = {
    "herrar division 2": { base: "DE", conditional: "K4" },
    "herrar division 3": { base: "K4", conditional: "K3" },
    "herrar division 4": { base: "K3", conditional: "K2" },
    "herrar division 5": { base: "K2", conditional: "K1" },
    "damer division 1": { base: "DE", conditional: "K4" },
    "damer division 2": { base: "K3", conditional: "K2" },
    "damer division 3": { base: "K2", conditional: "K1" },
    "herrar veteran division 1": { base: "K3", conditional: "K2" },
    "herrar veteran division 2": { base: "K2", conditional: "K1" },
    "herrar veteran oldboys": { base: "K2", conditional: "K1" },
    "damer veteran": { base: "K2", conditional: "K1" },
    "herrjuniorer division 1": { base: "K4", conditional: "K3" },
    "herrjuniorer division 2": { base: "K3", conditional: "K2" },
    "herrjuniorer division 3": { base: "K3", conditional: "K1" },
    "damjuniorer division 1": { base: "K4", conditional: "K3" },
    "damjuniorer division 2": { base: "K3", conditional: "K1" },
    "herr- och damjuniorer \u2013 slutspel": { base: "K4", conditional: "K3" },
    juniorallsvenskan: { base: "K4", conditional: "K3" },
    "pojkar r\xF6d 2009 a": { base: "K4", conditional: "K3" },
    "pojkar r\xF6d 2009 b": { base: "K3", conditional: "K2" },
    "pojkar r\xF6d 2010 a": { base: "K3", conditional: "K2" },
    "pojkar r\xF6d 2010 b": { base: "K2", conditional: "K1" },
    "pojkar r\xF6d 2010 c": { base: "K2", conditional: "K1" },
    "pojkar r\xF6d 2011 a": { base: "K3", conditional: "K2" },
    "pojkar r\xF6d 2011 b": { base: "K2", conditional: "K1" },
    "pojkar r\xF6d 2011 c": { base: "K1", conditional: null },
    "pojkar r\xF6d 2012 a": { base: "K2", conditional: "K1" },
    "pojkar r\xF6d 2012 b": { base: "K1", conditional: null },
    "pojkar r\xF6d 2012 c": { base: "K1", conditional: null },
    "pojkar r\xF6d 2013 a": { base: "K2", conditional: "K1" },
    "pojkar r\xF6d 2013 b": { base: "K1", conditional: null },
    "pojkar r\xF6d 2013 c": { base: "K1", conditional: null },
    "flickor r\xF6d 2009/2010 a": { base: "K4", conditional: "K3" },
    "flickor r\xF6d 2009/2010 b": { base: "K3", conditional: "K2" },
    "flickor r\xF6d 2009/2010 c": { base: "K3", conditional: "K2" },
    "flickor r\xF6d 2011/2012 a": { base: "K3", conditional: "K2" },
    "flickor r\xF6d 2011/2012 b": { base: "K1", conditional: null },
    "flickor r\xF6d 2011/2012 c": { base: "K1", conditional: null },
    "flickor r\xF6d 2012/2013 a": { base: "K2", conditional: "K1" },
    "flickor r\xF6d 2012/2013 b": { base: "K1", conditional: null },
    "flickor r\xF6d 2012/2013 c": { base: "K1", conditional: null },
    "flickor r\xF6d 2013 a": { base: "K1", conditional: null },
    "flickor r\xF6d 2013 b": { base: "K1", conditional: null },
    "pojkar bl\xE5 \u2013 samtliga niv\xE5er": { base: "K1", conditional: null },
    "flickor bl\xE5 \u2013 samtliga niv\xE5er": { base: "K1", conditional: null },
    "ungdoms-sm \u2013 kvalspel": { base: "K4", conditional: "K3" },
    "ungdoms-sm \u2013 regionslutspel": { base: "K4", conditional: "K3" },
    "b\xE4st i stan \u2013 seniorer slutspel": { base: "DE", conditional: "K4" },
    "b\xE4st i stan \u2013 seniorer gruppspel": { base: "K4", conditional: "K3" },
    "b\xE4st i stan \u2013 juniorer gruppspel": { base: "K4", conditional: "K3" },
    "b\xE4st i stan \u2013 juniorer slutspel": { base: "K4", conditional: "K3" },
    "b\xE4st i stan \u2013 pojkar och flickor 16": { base: "K4", conditional: "K3" },
    "b\xE4st i stan \u2013 pojkar och flickor 15": { base: "K3", conditional: "K2" },
    "b\xE4st i stan \u2013 pojkar och flickor 14": { base: "K2", conditional: "K1" }
  };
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

  // src/extension/utils.ts
  function detectPageType(pathname) {
    const p = pathname.toLowerCase();
    if (p.includes("/domare/assigned")) return "assigned";
    if (p.includes("/domare/proposed")) return "proposed";
    if (p.includes("/domare/available")) return "available";
    if (p.includes("/domare/history")) return "history";
    if (p.includes("/domarersattning/assignments")) return "comp-assignments";
    if (p.includes("/domarersattning/travelexpenses")) return "comp-travel";
    if (p.includes("/domarersattning/summary")) return "comp-summary";
    return "other";
  }
  function getCardContainer(doc) {
    return doc.querySelector(
      '#myAssignedAssignments, #myAssignments, #myTravelExpenses, div[id$="Assignments"], div[id*="Proposed"], div[id*="Available"], div[id*="Assigned"]'
    ) || doc.querySelector(".assignment.card")?.closest('.row, div[class*="container"]') || null;
  }
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function findBestMatch(seriesName) {
    const rawLower = seriesName.toLowerCase().replace(/–/g, "-").replace(/\s+/g, " ").trim();
    const isPantamera = /\bpantamera\b/.test(rawLower);
    const normalized = rawLower.replace(/\bpantamera\b/g, "").replace(/\s+/g, " ").trim();
    if (!normalized && !isPantamera) return null;
    if (normalized.includes("juniorallsvenskan")) return "juniorallsvenskan";
    if (/\busm\b/.test(normalized) || normalized.includes("ungdoms-sm")) {
      return normalized.includes("slutspel") ? "ungdoms-sm \u2013 regionslutspel" : "ungdoms-sm \u2013 kvalspel";
    }
    if (normalized.includes("b\xE4st i stan")) {
      if (normalized.includes("junior") || normalized.includes("damjunior") || normalized.includes("herrjunior")) {
        return normalized.includes("slutspel") ? "b\xE4st i stan \u2013 juniorer slutspel" : "b\xE4st i stan \u2013 juniorer gruppspel";
      }
      if (normalized.includes("herr") || normalized.includes("dam")) {
        return normalized.includes("slutspel") ? "b\xE4st i stan \u2013 seniorer slutspel" : "b\xE4st i stan \u2013 seniorer gruppspel";
      }
      if (normalized.includes("16")) return "b\xE4st i stan \u2013 pojkar och flickor 16";
      if (normalized.includes("15")) return "b\xE4st i stan \u2013 pojkar och flickor 15";
      if (normalized.includes("14")) return "b\xE4st i stan \u2013 pojkar och flickor 14";
    }
    if (/^dj\b/.test(normalized) || normalized.includes("damjunior")) {
      if (normalized.includes("division 2") || normalized.includes("div 2")) return "damjuniorer division 2";
      return "damjuniorer division 1";
    }
    if (/^hj\b/.test(normalized) || normalized.includes("herrjunior")) {
      if (normalized.includes("division 3") || normalized.includes("div 3")) return "herrjuniorer division 3";
      if (normalized.includes("division 2") || normalized.includes("div 2")) return "herrjuniorer division 2";
      return "herrjuniorer division 1";
    }
    if (normalized.includes("herrar veteran")) {
      if (normalized.includes("division 1")) return "herrar veteran division 1";
      if (normalized.includes("division 2")) return "herrar veteran division 2";
      if (normalized.includes("oldboys")) return "herrar veteran oldboys";
    }
    const isBoys = normalized.includes("pojkar") || /\bp(20)?1\d\b|\bp202\d\b/.test(normalized);
    const isGirls = normalized.includes("flickor") || /\bf(20)?1\d\b|\bf202\d\b/.test(normalized);
    const tierMatch = normalized.match(/\b([abc])\b/);
    const tier = tierMatch ? tierMatch[1] : null;
    if (isGirls && normalized.includes("2012/2013") && tier) {
      const key = `flickor r\xF6d 2012/2013 ${tier}`;
      if (seriesRequirements[key]) return key;
    }
    if (isGirls && normalized.includes("2011/2012") && tier) {
      const key = `flickor r\xF6d 2011/2012 ${tier}`;
      if (seriesRequirements[key]) return key;
    }
    if (isGirls && normalized.includes("2009/2010") && tier) {
      const key = `flickor r\xF6d 2009/2010 ${tier}`;
      if (seriesRequirements[key]) return key;
    }
    const yearMatch = normalized.match(/(2009|201[0-9]|202\d)/);
    if (yearMatch) {
      const year = parseInt(yearMatch[0], 10);
      if (year >= 2015) {
        if (isGirls) return "flickor bl\xE5 \u2013 samtliga niv\xE5er";
        return "pojkar bl\xE5 \u2013 samtliga niv\xE5er";
      }
      if (year === 2014) {
        if (isGirls) return "flickor bl\xE5 \u2013 samtliga niv\xE5er";
        if (isBoys) return "pojkar r\xF6d 2013 b";
      }
      if (isBoys && tier) {
        const key = `pojkar r\xF6d ${year} ${tier}`;
        if (seriesRequirements[key]) return key;
      }
      if (isGirls && tier) {
        const key = `flickor r\xF6d ${year} ${tier}`;
        if (seriesRequirements[key]) return key;
      }
    } else if (isPantamera && !normalized.includes("r\xF6d")) {
      return isGirls ? "flickor bl\xE5 \u2013 samtliga niv\xE5er" : "pojkar bl\xE5 \u2013 samtliga niv\xE5er";
    }
    let bestMatch = {
      key: null,
      score: 0,
      relevance: 0
    };
    const words = new Set(normalized.split(/[\s/]+/));
    for (const key in seriesRequirements) {
      const keyWords = new Set(
        key.replace(/\bröd\b/g, "").split(/[\s/]+/).filter(Boolean)
      );
      let currentScore = 0;
      for (const word of words) {
        if (keyWords.has(word)) {
          currentScore++;
        }
      }
      if (currentScore > 0) {
        const relevance = currentScore / keyWords.size;
        if (relevance > bestMatch.relevance || relevance === bestMatch.relevance && currentScore > bestMatch.score) {
          bestMatch = { key, score: currentScore, relevance };
        }
      }
    }
    return bestMatch.score > 1 ? bestMatch.key : null;
  }
  function getRefereeLevel(seriesName) {
    if (!seriesName) return null;
    const bestMatchKey = findBestMatch(seriesName);
    return bestMatchKey ? seriesRequirements[bestMatchKey] : null;
  }
  function formatLocalYMD(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function parseLocalYMD(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }
  function parseGameDateTime(card) {
    const metas = card.querySelector(".card-item-metas");
    if (!metas) return null;
    let dateEl = metas.querySelector(".card-item-meta-date.mb-0");
    const metaSpans = Array.from(metas.querySelectorAll(".card-item-meta-date"));
    const timeEl = metaSpans.find((span) => /\b\d{1,2}:\d{2}\b/.test(span.textContent?.trim() || ""));
    if (!dateEl) {
      const containerSpan = metas.querySelector(".lh-normal");
      if (containerSpan) {
        const tempContainer = containerSpan.cloneNode(true);
        tempContainer.querySelectorAll(".card-item-meta-date").forEach((s) => s.remove());
        dateEl = tempContainer;
      }
    }
    if (!dateEl || !timeEl) return null;
    const dateStr = (dateEl.textContent || "").trim();
    const timeStr = (timeEl.textContent || "").trim().match(/\b\d{1,2}:\d{2}\b/)?.[0] || "";
    const dateParts = dateStr.replace(/\s+/g, " ").split(" ");
    if (dateParts.length < 3) return null;
    const day = parseInt(dateParts[1], 10);
    const monthStr = dateParts[2].replace(".", "").toLowerCase();
    const month = aMonths[monthStr];
    const yearPart = dateParts.find((p) => /^\d{4}$/.test(p));
    const explicitYear = yearPart ? parseInt(yearPart, 10) : null;
    const [hour, minute] = timeStr.split(":").map(Number);
    if (Number.isNaN(day) || month === void 0 || Number.isNaN(hour) || Number.isNaN(minute)) {
      return null;
    }
    const now = /* @__PURE__ */ new Date();
    const currentYear = now.getFullYear();
    const gameDate = new Date(explicitYear || currentYear, month, day, hour, minute);
    if (!explicitYear) {
      const twoMonthsFromNow = new Date(now);
      twoMonthsFromNow.setMonth(now.getMonth() + 2);
      if (gameDate > twoMonthsFromNow) {
        gameDate.setFullYear(now.getFullYear() - 1);
      } else if (now.getMonth() === 11 && month === 0) {
        gameDate.setFullYear(currentYear + 1);
      }
    }
    return gameDate;
  }
  function getWeekNumber(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  }
  function getWeekInfo(date) {
    const d = new Date(date);
    const day = d.getDay();
    const monday = new Date(d);
    monday.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const weekNum = getWeekNumber(d);
    const header = `Vecka ${weekNum} (${monday.getDate()} ${monday.toLocaleString("sv-SE", {
      month: "short"
    })} \u2013 ${sunday.getDate()} ${sunday.toLocaleString("sv-SE", { month: "short" })})`;
    return { weekId: `${d.getFullYear()}-W${weekNum}`, header, weekNum };
  }
  function multiSort(cards, criteria) {
    cards.sort((a, b) => {
      for (const criterion of criteria) {
        const { sortBy, order } = criterion;
        let valA;
        let valB;
        switch (sortBy) {
          case "level":
            valA = parseFloat(a.dataset.levelWeight || "0");
            valB = parseFloat(b.dataset.levelWeight || "0");
            break;
          case "arena":
            valA = `${a.dataset.arena || ""}-${a.dataset.blockSortKey || ""}`;
            valB = `${b.dataset.arena || ""}-${b.dataset.blockSortKey || ""}`;
            break;
          case "block":
            valA = parseInt(a.dataset.blockSize || "1", 10) || 1;
            valB = parseInt(b.dataset.blockSize || "1", 10) || 1;
            break;
          default:
            valA = parseInt(a.dataset.gameTimestamp || "0", 10) || 0;
            valB = parseInt(b.dataset.gameTimestamp || "0", 10) || 0;
            break;
        }
        const comparison = typeof valA === "string" && typeof valB === "string" ? valA.localeCompare(valB, "sv") : Number(valA) - Number(valB);
        if (comparison !== 0) return order === "asc" ? comparison : -comparison;
      }
      const timeA = parseInt(a.dataset.gameTimestamp || "0", 10) || 0;
      const timeB = parseInt(b.dataset.gameTimestamp || "0", 10) || 0;
      return timeA - timeB;
    });
  }
  function normalizeArenaComplex(arenaName) {
    return arenaName.toLowerCase().replace(/\s+\d+[a-z]?$/i, "").replace(/\s+hall\s*\d+$/i, "").replace(/\s+/g, " ").trim();
  }
  function matchesRegularColleague(colleagueName, regularColleague) {
    const first = regularColleague.firstName.trim().toLowerCase();
    const last = regularColleague.lastName.trim().toLowerCase();
    if (!first && !last) return false;
    const target = colleagueName.trim().toLowerCase();
    if (!target || target === "zzz") return false;
    if (first && last) {
      return target.includes(first) && target.includes(last);
    }
    const single = first || last;
    return single.length >= 2 && target.includes(single);
  }
  function parseSwedishMoney(raw) {
    const cleaned = raw.replace(/\u00a0/g, "").replace(/kr/gi, "").replace(/\s+/g, "").replace(",", ".").trim();
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? num : 0;
  }
  function formatSwedishMoney(amount) {
    return new Intl.NumberFormat("sv-SE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount) + " kr";
  }

  // src/extension/autocomplete.ts
  function attachAutocomplete(doc, input, options) {
    let allItems = [];
    let visibleItems = [];
    let activeIndex = -1;
    const parent = input.parentElement;
    if (parent) {
      parent.classList.add("ibis-autocomplete-wrap");
    }
    const listEl = doc.createElement("ul");
    listEl.className = "ibis-autocomplete-list";
    listEl.hidden = true;
    parent?.appendChild(listEl);
    const close = () => {
      listEl.hidden = true;
      listEl.innerHTML = "";
      visibleItems = [];
      activeIndex = -1;
    };
    const render = (query) => {
      const trimmed = query.trim();
      if (!trimmed) {
        close();
        return;
      }
      const max = options.maxItems ?? 10;
      visibleItems = options.getSuggestions(trimmed, allItems).slice(0, max);
      if (visibleItems.length === 0) {
        close();
        return;
      }
      const rx = new RegExp(`(${escapeRegExp(trimmed)})`, "gi");
      listEl.innerHTML = visibleItems.map((item, idx) => {
        const [cat, rest] = item.label.split(/:(.*)/s);
        const catText = escapeHtml((cat || item.category).trim());
        const valText = escapeHtml((rest ?? item.label).trim()).replace(rx, "<mark>$1</mark>");
        return `
          <li class="ibis-ac-item ${idx === activeIndex ? "active" : ""}" data-idx="${idx}">
            <span class="ibis-ac-cat">${catText}</span>
            <span class="ibis-ac-val">${valText}</span>
          </li>`;
      }).join("");
      listEl.hidden = false;
    };
    const selectIndex = (idx) => {
      const chosen = visibleItems[idx];
      if (!chosen) return;
      options.onSelect(chosen);
      input.value = "";
      close();
    };
    input.addEventListener("input", () => {
      activeIndex = -1;
      render(input.value);
    });
    input.addEventListener("keydown", (e) => {
      if (listEl.hidden) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % visibleItems.length;
        render(input.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? visibleItems.length - 1 : activeIndex - 1;
        render(input.value);
      } else if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        selectIndex(activeIndex);
      } else if (e.key === "Escape") {
        close();
      }
    });
    listEl.addEventListener("mousedown", (e) => {
      const li = e.target.closest(".ibis-ac-item");
      if (li && li.dataset.idx !== void 0) {
        e.preventDefault();
        selectIndex(parseInt(li.dataset.idx, 10));
      }
    });
    doc.addEventListener("click", (e) => {
      if (!parent?.contains(e.target)) {
        close();
      }
    });
    return {
      setItems(items) {
        allItems = items;
      },
      close,
      isOpen() {
        return !listEl.hidden;
      }
    };
  }

  // src/extension/icons.ts
  var ICON_PATHS = {
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "maximize-2": '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
    "minimize-2": '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "user-2": '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    "arrow-down": '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "loader-2": '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    "thumbs-up": '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>',
    "thumbs-down": '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    calculator: '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="1" x2="7" y1="14" y2="14"/><line x1="9" x2="15" y1="8" y2="8"/><line x1="17" x2="23" y1="16" y2="16"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
  };
  function iconSvg(name, className = "", size = 16) {
    const path = ICON_PATHS[name] || "";
    const cls = ["ibis-icon", `ibis-icon-${name}`, className].filter(Boolean).join(" ");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${path}</svg>`;
  }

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
  var DEFAULT_UI_PREFS = {
    preferredLayout: "list",
    viewWidth: "wide",
    controlsCollapsed: false,
    pastCollapsed: true,
    activeSorts: [
      { sortBy: "date", order: "asc" },
      { sortBy: "arena", order: "asc" }
    ],
    avoidTerms: [],
    taxIncludeSubmitted: false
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
  function normalizeTextKey(str) {
    return str.toLowerCase().replace(/\s+/g, " ").trim();
  }
  function makeTeamRatingKey(teamName, seriesName) {
    return `${normalizeTextKey(teamName)}::${normalizeTextKey(seriesName)}`;
  }
  function makeColleagueRatingKey(colleagueName) {
    return normalizeTextKey(colleagueName);
  }
  function makeArenaKey(arenaName) {
    return normalizeTextKey(arenaName);
  }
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
  async function saveRatings(ratings) {
    await storageAdapter.set(STORAGE_KEYS.RATINGS, ratings);
  }
  async function getFeeOverrides() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.FEE_OVERRIDES,
      {}
    );
    return saved && typeof saved === "object" ? saved : {};
  }
  async function saveFeeOverrides(overrides) {
    await storageAdapter.set(STORAGE_KEYS.FEE_OVERRIDES, overrides);
  }
  async function upsertFeeOverride(seriesKey, seriesSample, amount, source) {
    const current = await getFeeOverrides();
    const next = {
      ...current,
      [seriesKey]: {
        seriesKey,
        seriesSample,
        amount: Math.round(amount),
        source,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      }
    };
    await saveFeeOverrides(next);
    return next;
  }
  async function deleteFeeOverride(seriesKey) {
    const current = await getFeeOverrides();
    const next = { ...current };
    delete next[seriesKey];
    await saveFeeOverrides(next);
    return next;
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
  async function saveArenaCoords(coords) {
    await storageAdapter.set(STORAGE_KEYS.ARENA_COORDS, coords);
  }
  async function getRouteCache() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.ROUTE_CACHE,
      {}
    );
    return saved && typeof saved === "object" ? saved : {};
  }
  async function saveRouteCache(cache) {
    await storageAdapter.set(STORAGE_KEYS.ROUTE_CACHE, cache);
  }
  async function getUiPrefs() {
    const saved = await storageAdapter.get(
      STORAGE_KEYS.UI_PREFS,
      DEFAULT_UI_PREFS
    );
    return {
      ...DEFAULT_UI_PREFS,
      ...saved,
      activeSorts: Array.isArray(saved.activeSorts) && saved.activeSorts.length > 0 ? saved.activeSorts : DEFAULT_UI_PREFS.activeSorts,
      avoidTerms: Array.isArray(saved.avoidTerms) ? saved.avoidTerms : []
    };
  }
  async function saveUiPrefs(patch) {
    const current = await getUiPrefs();
    const next = { ...current, ...patch };
    await storageAdapter.set(STORAGE_KEYS.UI_PREFS, next);
    return next;
  }

  // src/extension/fees.ts
  var HANDBOOK_2026_27_RULES = [
    // --- BÄST I STAN ---
    {
      label: "B\xE4st i Stan \u2013 Seniorer semifinal & final",
      amount: 1150,
      match: (s) => s.includes("b\xE4st i stan") && /(senior|herrar|damer)/.test(s) && !s.includes("junior") && /(semifinal|final)/.test(s)
    },
    {
      label: "B\xE4st i Stan \u2013 Seniorer slutspel",
      amount: 720,
      match: (s) => s.includes("b\xE4st i stan") && /(senior|herrar|damer)/.test(s) && !s.includes("junior") && /(slutspel|kvartsfinal|åttondel|sextondel)/.test(s)
    },
    {
      label: "B\xE4st i Stan \u2013 Seniorer gruppspel",
      amount: 430,
      match: (s) => s.includes("b\xE4st i stan") && /(senior|herrar|damer)/.test(s) && !s.includes("junior")
    },
    {
      label: "B\xE4st i Stan \u2013 Juniorer final",
      amount: 670,
      match: (s) => s.includes("b\xE4st i stan") && /(junior|hj|dj)/.test(s) && /\bfinal\b/.test(s) && !s.includes("semifinal")
    },
    {
      label: "B\xE4st i Stan \u2013 Juniorer slutspel",
      amount: 600,
      match: (s) => s.includes("b\xE4st i stan") && /(junior|hj|dj)/.test(s) && /(slutspel|semifinal|kvartsfinal|åttondel|sextondel)/.test(s)
    },
    {
      label: "B\xE4st i Stan \u2013 Juniorer gruppspel",
      amount: 430,
      match: (s) => s.includes("b\xE4st i stan") && /(junior|hj|dj)/.test(s)
    },
    {
      label: "B\xE4st i Stan \u2013 Para grupp- & slutspel",
      amount: 310,
      match: (s) => s.includes("b\xE4st i stan") && s.includes("para")
    },
    {
      label: "B\xE4st i Stan \u2013 Veteran grupp- & slutspel",
      amount: 370,
      match: (s) => s.includes("b\xE4st i stan") && s.includes("veteran")
    },
    {
      label: "B\xE4st i Stan \u2013 Pojkar & Flickor 16, 15, 14 final",
      amount: 400,
      match: (s) => s.includes("b\xE4st i stan") && /(pojkar|flickor|p16|p15|p14|f16|f15|f14)/.test(s) && /\bfinal\b/.test(s) && !s.includes("semifinal")
    },
    {
      label: "B\xE4st i Stan \u2013 Pojkar & Flickor 16, 15, 14 slutspel",
      amount: 370,
      match: (s) => s.includes("b\xE4st i stan") && /(pojkar|flickor|p16|p15|p14|f16|f15|f14)/.test(s) && /(slutspel|semifinal|kvartsfinal|åttondel|sextondel)/.test(s)
    },
    {
      label: "B\xE4st i Stan \u2013 Pojkar & Flickor 16, 15, 14 gruppspel",
      amount: 340,
      match: (s) => s.includes("b\xE4st i stan") && /(pojkar|flickor|p16|p15|p14|f16|f15|f14)/.test(s)
    },
    // --- UNGDOMS-SM (USM) ---
    {
      label: "Ungdoms-SM \u2013 Regionslutspel",
      amount: 600,
      match: (s) => /(ungdoms-sm|\busm\b)/.test(s) && /(regionslutspel|slutspel)/.test(s)
    },
    {
      label: "Ungdoms-SM \u2013 Kvalspel",
      amount: 500,
      match: (s) => /(ungdoms-sm|\busm\b)/.test(s)
    },
    // --- JUNIORALLSVENSKAN (JAS) ---
    {
      label: "Juniorallsvenskan \u2013 slutspel",
      amount: 1e3,
      match: (s) => /(juniorallsvenskan|\bjas\b)/.test(s) && /(slutspel|playoff|kval|final)/.test(s)
    },
    {
      label: "Juniorallsvenskan",
      amount: 950,
      match: (s) => /(juniorallsvenskan|\bjas\b)/.test(s)
    },
    // --- HERR- & DAMJUNIORER ---
    {
      label: "Herr- & Damjuniorer \u2013 slutspel",
      amount: 600,
      match: (s) => /(herrjunior|damjunior|\bhj\b|\bdj\b)/.test(s) && !s.includes("uppland") && /(slutspel|kval|final)/.test(s)
    },
    {
      label: "Herrjuniorer Division 1",
      amount: 600,
      match: (s) => /(herrjunior|\bhj\b)/.test(s) && /div(ision)?\.?\s*1\b/.test(s)
    },
    {
      label: "Herrjuniorer Division 2",
      amount: 500,
      match: (s) => /(herrjunior|\bhj\b)/.test(s) && /div(ision)?\.?\s*2\b/.test(s)
    },
    {
      label: "Herrjuniorer Division 3",
      amount: 450,
      match: (s) => /(herrjunior|\bhj\b)/.test(s) && /div(ision)?\.?\s*3\b/.test(s)
    },
    {
      label: "Damjuniorer Division 1",
      amount: 600,
      match: (s) => /(damjunior|\bdj\b)/.test(s) && !s.includes("uppland") && /div(ision)?\.?\s*1\b/.test(s)
    },
    {
      label: "Damjuniorer Division 2",
      amount: 470,
      match: (s) => /(damjunior|\bdj\b)/.test(s) && !s.includes("uppland") && /div(ision)?\.?\s*2\b/.test(s)
    },
    // --- SENIOR- & VETERANSERIER ---
    {
      label: "Herrar Veteran Division 1",
      amount: 500,
      match: (s) => /herr/.test(s) && s.includes("veteran") && /div(ision)?\.?\s*1\b/.test(s)
    },
    {
      label: "Herrar Veteran Division 2",
      amount: 430,
      match: (s) => /herr/.test(s) && s.includes("veteran") && /div(ision)?\.?\s*2\b/.test(s)
    },
    {
      label: "Herrar Veteran Oldboys",
      amount: 320,
      match: (s) => /herr/.test(s) && s.includes("oldboys")
    },
    {
      label: "Damer Veteran",
      amount: 430,
      match: (s) => /dam/.test(s) && s.includes("veteran")
    },
    {
      label: "Herrar Division 2",
      amount: 850,
      match: (s) => /herrar/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*2\b/.test(s)
    },
    {
      label: "Herrar Division 3",
      amount: 670,
      match: (s) => /herrar/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*3\b/.test(s)
    },
    {
      label: "Herrar Division 4",
      amount: 620,
      match: (s) => /herrar/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*4\b/.test(s)
    },
    {
      label: "Herrar Division 5",
      amount: 560,
      match: (s) => /herrar/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*5\b/.test(s)
    },
    {
      label: "Damer Division 1",
      amount: 850,
      match: (s) => /damer/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*1\b/.test(s)
    },
    {
      label: "Damer Division 2",
      amount: 630,
      match: (s) => /damer/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*2\b/.test(s)
    },
    {
      label: "Damer Division 3",
      amount: 560,
      match: (s) => /damer/.test(s) && !s.includes("junior") && !s.includes("veteran") && /div(ision)?\.?\s*3\b/.test(s)
    },
    // --- UNGDOMS- & BARNSERIER ---
    {
      label: "Pojkar R\xF6d 2010 A",
      amount: 390,
      match: (s) => /pojkar/.test(s) && /2010/.test(s) && /\ba\b/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar R\xF6d 2010 B/C",
      amount: 370,
      match: (s) => /pojkar/.test(s) && /2010/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar R\xF6d 2011 A/B/C",
      amount: 370,
      match: (s) => /pojkar/.test(s) && /2011/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar 2012 A/B/C",
      amount: 370,
      match: (s) => /pojkar/.test(s) && /2012/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar 2013 A/B/C",
      amount: 300,
      match: (s) => /pojkar/.test(s) && /2013/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar 2014 A/B/C",
      amount: 300,
      match: (s) => /pojkar/.test(s) && /2014/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Flickor 2010/2011 A",
      amount: 390,
      match: (s) => /flickor/.test(s) && /(2010|2011)/.test(s) && /\ba\b/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Flickor 2010/2011 B/C",
      amount: 370,
      match: (s) => /flickor/.test(s) && /(2010|2011)/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Flickor 2012/2013 A/B/C",
      amount: 300,
      match: (s) => /flickor/.test(s) && /(2012|2013)/.test(s) && !s.includes("bl\xE5")
    },
    {
      label: "Pojkar Bl\xE5 / Pantamera (2015+) \u2013 samtliga niv\xE5er",
      amount: 250,
      match: (s) => /pojkar|\bp(20)?1[5-9]\b|\bp202\d\b/.test(s) && (s.includes("bl\xE5") || /(201[5-9]|202\d)/.test(s) || s.includes("pantamera") && !/(200\d|201[0-4])/.test(s) && !s.includes("r\xF6d"))
    },
    {
      label: "Flickor Bl\xE5 / Pantamera (2015+) \u2013 samtliga niv\xE5er",
      amount: 250,
      match: (s) => /flickor|\bf(20)?1[5-9]\b|\bf202\d\b/.test(s) && (s.includes("bl\xE5") || /(201[5-9]|202\d)/.test(s) || s.includes("pantamera") && !/(200\d|201[0-4])/.test(s) && !s.includes("r\xF6d"))
    },
    {
      label: "Pantamera Bl\xE5 niv\xE5 (2015+)",
      amount: 250,
      match: (s) => s.includes("pantamera") && (s.includes("bl\xE5") || /(201[5-9]|202\d)/.test(s) || !/(200\d|201[0-4])/.test(s) && !s.includes("r\xF6d"))
    }
  ];
  function makeFeeSeriesKey(series) {
    const cleaned = series.toLowerCase().replace(/\b(norra|södra|östra|västra|mellersta|nordöstra|nordvästra|sydöstra|sydvästra)\b/g, " ").replace(/\b(grupp|omgång|omg|pulje)\s+[a-z0-9]+\b/g, " ").replace(/\b(höst|vår|vt|ht)\s*\d{0,4}\b/g, " ").replace(/\s+\d{4}\/\d{2,4}\b/g, " ").replace(/[–—-]+\s*$/g, " ").replace(/\s+/g, " ").trim();
    return cleaned || series.toLowerCase().trim();
  }
  function lookupHandbookFee(series) {
    const normalized = series.toLowerCase().replace(/\s+/g, " ").trim();
    if (!normalized) return null;
    if (normalized.includes("tr\xE4ningsmatch")) return null;
    for (const rule of HANDBOOK_2026_27_RULES) {
      if (rule.match(normalized)) {
        return { amount: rule.amount, label: rule.label };
      }
    }
    return null;
  }
  function resolveMatchFee(series, overrides) {
    const seriesKey = makeFeeSeriesKey(series);
    const exactKey = series.toLowerCase().replace(/\s+/g, " ").trim();
    const handbook = lookupHandbookFee(series);
    const override = overrides[exactKey] || overrides[seriesKey];
    if (override) {
      return {
        amount: override.amount,
        source: override.source,
        seriesKey: override.seriesKey || seriesKey,
        matchedLabel: override.source === "ibis" ? `H\xE4mtat fr\xE5n iBIS Ers\xE4ttning (${override.seriesSample})` : `Eget sparat arvode (${override.seriesSample})`,
        handbookDefault: handbook?.amount ?? null
      };
    }
    if (handbook) {
      return {
        amount: handbook.amount,
        source: "handbook",
        seriesKey,
        matchedLabel: `Domarhandboken 2026/27: ${handbook.label}`,
        handbookDefault: handbook.amount
      };
    }
    return {
      amount: null,
      source: "unknown",
      seriesKey,
      matchedLabel: "Ok\xE4nd serie \u2014 klicka f\xF6r att ange arvode",
      handbookDefault: null
    };
  }
  function renderFeeBadgeHtml(series, fee) {
    const encodedSeries = escapeHtml(series);
    const encodedKey = escapeHtml(fee.seriesKey);
    if (fee.amount === null) {
      return `
      <button
        type="button"
        class="ibis-fee-btn unknown"
        data-edit-fee-series="${encodedSeries}"
        data-edit-fee-key="${encodedKey}"
        title="Ok\xE4nt matcharvode f\xF6r ${encodedSeries}. Klicka f\xF6r att fylla i belopp som sparas f\xF6r liknande matcher."
      >
        + Ange arvode
      </button>
    `;
    }
    const sourceMark = fee.source === "ibis" ? '<span class="ibis-fee-src">iBIS</span>' : fee.source === "user" ? '<span class="ibis-fee-src">Sparat</span>' : "";
    const tooltip = `${fee.matchedLabel}. Klicka f\xF6r att \xE4ndra beloppet.`;
    return `
    <button
      type="button"
      class="ibis-fee-btn ${fee.source}"
      data-edit-fee-series="${encodedSeries}"
      data-edit-fee-key="${encodedKey}"
      title="${escapeHtml(tooltip)}"
    >
      <span class="ibis-fee-amount">${fee.amount} kr</span>${sourceMark}
    </button>
  `;
  }
  function ensureFeeModal(doc) {
    let modal = doc.getElementById("ibis-fee-modal");
    if (modal) return modal;
    doc.body.insertAdjacentHTML(
      "beforeend",
      `
    <div id="ibis-fee-modal" class="enhancer-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ibis-fee-modal-title">
      <div class="enhancer-modal-content">
        <div class="enhancer-modal-header">
          <h5 id="ibis-fee-modal-title">${iconSvg("coins", "icon-left", 17)} Matcharvode</h5>
          <button type="button" class="ibis-modal-close" id="ibis-fee-close" aria-label="St\xE4ng">
            ${iconSvg("x", "", 18)}
          </button>
        </div>
        <div class="enhancer-modal-body-scroll" id="ibis-fee-body"></div>
        <div class="enhancer-modal-footer">
          <button type="button" class="ibis-btn" id="ibis-fee-reset" style="margin-right:auto;display:none;">\xC5terst\xE4ll tabellv\xE4rde</button>
          <button type="button" class="ibis-btn" id="ibis-fee-cancel">Avbryt</button>
          <button type="button" class="ibis-btn ibis-btn-primary" id="ibis-fee-save">Spara arvode</button>
        </div>
      </div>
    </div>
  `
    );
    modal = doc.getElementById("ibis-fee-modal");
    return modal;
  }
  async function openFeeEditModal(doc, series, onSaved) {
    const modal = ensureFeeModal(doc);
    const body = doc.getElementById("ibis-fee-body");
    const saveBtn = doc.getElementById("ibis-fee-save");
    const resetBtn = doc.getElementById("ibis-fee-reset");
    const cancelBtn = doc.getElementById("ibis-fee-cancel");
    const closeBtn = doc.getElementById("ibis-fee-close");
    if (!body || !saveBtn || !resetBtn || !cancelBtn || !closeBtn) return;
    const overrides = await getFeeOverrides();
    const resolved = resolveMatchFee(series, overrides);
    const hasOverride = Boolean(overrides[resolved.seriesKey]);
    resetBtn.style.display = hasOverride ? "inline-flex" : "none";
    resetBtn.textContent = resolved.handbookDefault !== null ? `\xC5terst\xE4ll (${resolved.handbookDefault} kr)` : "Ta bort sparat v\xE4rde";
    body.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div>
        <div style="font-size:0.78rem;font-weight:700;color:#64748B;text-transform:uppercase;letter-spacing:0.03em;">Serie</div>
        <div style="font-size:0.95rem;font-weight:700;color:#0F172A;margin-top:2px;">${escapeHtml(series)}</div>
        <div style="font-size:0.76rem;color:#64748B;margin-top:2px;">
          Sparas p\xE5 seriemall <code style="font-family:var(--ibis-font-mono);background:#F1F5F9;padding:1px 5px;border-radius:4px;">${escapeHtml(
      resolved.seriesKey
    )}</code> s\xE5 att liknande matcher f\xE5r samma arvode automatiskt.
        </div>
      </div>

      <div>
        <label class="ibis-label" for="ibis-fee-amount-input">Matcharvode (kr)</label>
        <input
          id="ibis-fee-amount-input"
          class="ibis-input"
          type="number"
          min="0"
          max="10000"
          step="10"
          placeholder="t.ex. 670"
          value="${resolved.amount !== null ? resolved.amount : ""}"
          style="font-family:var(--ibis-font-mono);font-size:1rem;font-weight:700;"
        />
        <div style="font-size:0.76rem;color:#64748B;margin-top:6px;">
          ${resolved.handbookDefault !== null ? `Domarhandboken 2026/27 anger <strong>${resolved.handbookDefault} kr</strong>.` : "Denna serie saknas i StIBF:s standardtabell 2026/27 (t.ex. annat distrikt, cup eller tr\xE4ningsmatch)."}
          ${resolved.source === "ibis" ? " Nuvarande belopp \xE4r automatiskt h\xE4mtat fr\xE5n Mitt iBIS Ers\xE4ttning." : ""}
        </div>
      </div>
    </div>
  `;
    modal.style.display = "flex";
    const input = doc.getElementById("ibis-fee-amount-input");
    setTimeout(() => input?.focus(), 30);
    const cleanup = () => {
      modal.style.display = "none";
      saveBtn.removeEventListener("click", handleSave);
      resetBtn.removeEventListener("click", handleReset);
      cancelBtn.removeEventListener("click", handleClose);
      closeBtn.removeEventListener("click", handleClose);
      modal.removeEventListener("click", handleOverlay);
      doc.removeEventListener("keydown", handleKey);
    };
    const handleSave = async () => {
      const raw = parseFloat((input?.value || "").replace(",", "."));
      if (!Number.isFinite(raw) || raw < 0) {
        input?.focus();
        return;
      }
      const updated = await upsertFeeOverride(resolved.seriesKey, series, raw, "user");
      cleanup();
      onSaved(updated);
    };
    const handleReset = async () => {
      const updated = await deleteFeeOverride(resolved.seriesKey);
      cleanup();
      onSaved(updated);
    };
    const handleClose = () => cleanup();
    const handleOverlay = (e) => {
      if (e.target === modal) cleanup();
    };
    const handleKey = (e) => {
      if (e.key === "Escape") cleanup();
      if (e.key === "Enter" && doc.activeElement === input) {
        e.preventDefault();
        void handleSave();
      }
    };
    saveBtn.addEventListener("click", handleSave);
    resetBtn.addEventListener("click", handleReset);
    cancelBtn.addEventListener("click", handleClose);
    closeBtn.addEventListener("click", handleClose);
    modal.addEventListener("click", handleOverlay);
    doc.addEventListener("keydown", handleKey);
  }
  function extractCompensationPairsFromDom(root) {
    const results = [];
    const feeInputs = root.querySelectorAll("input[name$='.Arvode']");
    feeInputs.forEach((inp) => {
      const amount = parseSwedishMoney(inp.value);
      if (!Number.isFinite(amount) || amount <= 0) return;
      const container = inp.closest("[data-domaruppdrag-index]") || inp.closest(".card, .form-group, tr, .border") || inp.parentElement?.parentElement;
      if (!container) return;
      const seriesCandidate = container.querySelector(
        ".card-item-desc, .series-name, [data-series], small, .text-muted"
      )?.textContent?.trim() || findSeriesLineInText(container.textContent || "");
      if (seriesCandidate && seriesCandidate.length >= 3) {
        results.push({ series: seriesCandidate, amount: Math.round(amount) });
      }
    });
    const candidateNodes = root.querySelectorAll(
      "#myAssignments .card, #myAssignments tr, #myTravelExpenses .card, #myTravelExpenses tr, [data-ibis-comp-row]"
    );
    candidateNodes.forEach((node) => {
      if (node.querySelector("input[name$='.Arvode']")) return;
      const explicitSeries = node.dataset.series || "";
      const explicitFee = node.dataset.arvode ? parseSwedishMoney(node.dataset.arvode) : NaN;
      if (explicitSeries && Number.isFinite(explicitFee) && explicitFee > 0) {
        results.push({ series: explicitSeries, amount: Math.round(explicitFee) });
        return;
      }
      const text = (node.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      const feeMatch = text.match(/(?:match)?arvode\s*:?\s*([\d\s.,]+)\s*(?:kr|sek)?/i);
      if (!feeMatch) return;
      const parsedFee = parseSwedishMoney(feeMatch[1]);
      if (!Number.isFinite(parsedFee) || parsedFee <= 0 || parsedFee > 1e4) return;
      const seriesText = node.querySelector(".card-item-desc, [data-series]")?.textContent?.trim() || findSeriesLineInText(text);
      if (seriesText && seriesText.length >= 3) {
        results.push({ series: seriesText, amount: Math.round(parsedFee) });
      }
    });
    return results;
  }
  function findSeriesLineInText(text) {
    const knownPattern = /(Herrar\s+Division\s+\d+[^,\n|]*|Damer\s+Division\s+\d+[^,\n|]*|Herrjuniorer\s+Division\s+\d+[^,\n|]*|Damjuniorer\s+Division\s+\d+[^,\n|]*|Juniorallsvenskan[^,\n|]*|Bäst\s+i\s+Stan[^,\n|]*|Ungdoms-SM[^,\n|]*|USM[^,\n|]*|Pantamera[^,\n|]*|Pojkar\s+(?:Röd\s+|Blå\s+)?20\d{2}[^,\n|]*|Flickor\s+(?:Röd\s+|Blå\s+)?20\d{2}[^,\n|]*|DJ\s+Uppland[^,\n|]*|HJ\s+[^,\n|]*)/i;
    const m = text.match(knownPattern);
    return m ? m[1].trim() : "";
  }
  async function reconcileFeesFromPairs(pairs) {
    const overrides = await getFeeOverrides();
    const next = { ...overrides };
    const items = [];
    let changed = false;
    for (const pair of pairs) {
      if (!pair.series || !Number.isFinite(pair.amount) || pair.amount <= 0) continue;
      const resolved = resolveMatchFee(pair.series, next);
      const rounded = Math.round(pair.amount);
      if (resolved.amount === null) {
        next[resolved.seriesKey] = {
          seriesKey: resolved.seriesKey,
          seriesSample: pair.series,
          amount: rounded,
          source: "ibis",
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        changed = true;
        items.push({
          series: pair.series,
          seriesKey: resolved.seriesKey,
          previousAmount: null,
          ibisAmount: rounded,
          status: "added"
        });
      } else if (Math.abs(resolved.amount - rounded) >= 1) {
        next[resolved.seriesKey] = {
          seriesKey: resolved.seriesKey,
          seriesSample: pair.series,
          amount: rounded,
          source: "ibis",
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        changed = true;
        items.push({
          series: pair.series,
          seriesKey: resolved.seriesKey,
          previousAmount: resolved.amount,
          ibisAmount: rounded,
          status: "updated"
        });
      } else {
        items.push({
          series: pair.series,
          seriesKey: resolved.seriesKey,
          previousAmount: resolved.amount,
          ibisAmount: rounded,
          status: "matched"
        });
      }
    }
    if (changed) {
      await saveFeeOverrides(next);
    }
    return { items, overrides: next };
  }
  async function reconcileFeesFromDom(root) {
    const pairs = extractCompensationPairsFromDom(root);
    if (pairs.length === 0) {
      return { items: [], overrides: await getFeeOverrides() };
    }
    return reconcileFeesFromPairs(pairs);
  }

  // src/extension/geo.ts
  var NOMINATIM_ENDPOINT = "https://nominatim.openstreetmap.org/search";
  var OSRM_CAR_ENDPOINT = "https://routing.openstreetmap.de/routed-car/route/v1/driving";
  var OSRM_BIKE_ENDPOINT = "https://routing.openstreetmap.de/routed-bike/route/v1/driving";
  var OSRM_FALLBACK_CAR_ENDPOINT = "https://router.project-osrm.org/route/v1/driving";
  var lastNominatimCall = 0;
  var lastRouteCall = 0;
  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function makeRouteCacheKey(from, to) {
    return `${from.lat.toFixed(4)},${from.lon.toFixed(4)}->${to.lat.toFixed(4)},${to.lon.toFixed(4)}`;
  }
  function formatCompensationKr(amount) {
    const roundedHalf = Math.round(amount * 2) / 2;
    if (Math.abs(roundedHalf % 1) > 0.01) {
      return `${roundedHalf.toFixed(1).replace(".", ",")} kr`;
    }
    return `${Math.round(roundedHalf).toLocaleString("sv-SE")} kr`;
  }
  async function sendRuntimeRoute(from, to) {
    const g = globalThis;
    const payload = {
      type: "IBIS_ROUTE",
      from: { lat: from.lat, lon: from.lon },
      to: { lat: to.lat, lon: to.lon }
    };
    if (g.browser?.runtime?.sendMessage) {
      try {
        const res = await g.browser.runtime.sendMessage(payload);
        return res?.route ?? null;
      } catch {
        return void 0;
      }
    }
    if (g.chrome?.runtime?.sendMessage) {
      return new Promise((resolve) => {
        try {
          g.chrome.runtime.sendMessage(payload, (resp) => {
            if (g.chrome?.runtime?.lastError) {
              resolve(void 0);
              return;
            }
            const r = resp;
            resolve(r?.route ?? null);
          });
        } catch {
          resolve(void 0);
        }
      });
    }
    return void 0;
  }
  async function fetchOsrmDirectLeg(baseUrl, from, to) {
    const url = `${baseUrl}/${from.lon},${from.lat};${to.lon},${to.lat}?overview=false`;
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
  async function fetchRealRoute(from, to) {
    const fromWorker = await sendRuntimeRoute(from, to);
    if (fromWorker !== void 0) {
      return fromWorker ? { ...fromWorker, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : null;
    }
    const now = Date.now();
    const waitMs = Math.max(0, 260 - (now - lastRouteCall));
    if (waitMs > 0) await delay(waitMs);
    lastRouteCall = Date.now();
    let car = await fetchOsrmDirectLeg(OSRM_CAR_ENDPOINT, from, to);
    if (!car) {
      car = await fetchOsrmDirectLeg(OSRM_FALLBACK_CAR_ENDPOINT, from, to);
    }
    const bike = await fetchOsrmDirectLeg(OSRM_BIKE_ENDPOINT, from, to);
    if (!car && !bike) return null;
    const carKm = car ? Math.max(0.5, Math.round(car.distanceM / 1e3 * 10) / 10) : Math.max(0.5, Math.round(bike.distanceM * 1.12 / 1e3 * 10) / 10);
    const carMin = car ? Math.max(4, Math.round(car.durationS / 60 * 1.22 + 2)) : Math.max(5, Math.round(carKm / 34 * 60 + 4));
    const bikeKm = bike ? Math.max(0.5, Math.round(bike.distanceM / 1e3 * 10) / 10) : Math.max(0.5, Math.round(carKm * 0.92 * 10) / 10);
    const bikeMin = bike ? Math.max(4, Math.round(bike.durationS / 60 * 1.05)) : Math.max(4, Math.round(bikeKm / 14.5 * 60 + 2));
    return {
      carKm,
      carMin,
      bikeKm,
      bikeMin,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  async function resolveMissingRoutes(homeCoords, arenaNames, arenaCoords, onProgress) {
    const cache = await getRouteCache();
    if (!homeCoords || !Number.isFinite(homeCoords.lat)) return cache;
    const uniqueArenas = Array.from(new Set(arenaNames.map((a) => a.trim()).filter(Boolean)));
    const pending = [];
    for (const arenaName of uniqueArenas) {
      const coord = arenaCoords[makeArenaKey(arenaName)];
      if (!coord || coord.status !== "resolved") continue;
      const key = makeRouteCacheKey(homeCoords, coord);
      if (!cache[key]) {
        pending.push({ key, coord });
      }
    }
    if (pending.length === 0) return cache;
    let changed = false;
    for (const item of pending) {
      if (cache[item.key]) continue;
      const routed = await fetchRealRoute(homeCoords, item.coord);
      if (routed) {
        cache[item.key] = routed;
        changed = true;
        await saveRouteCache(cache);
        if (onProgress) onProgress({ ...cache });
      }
    }
    if (changed) {
      await saveRouteCache(cache);
    }
    return cache;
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
  async function resolveMissingArenas(arenaNames, onProgress) {
    const coordsMap = await getArenaCoords();
    const missing = Array.from(
      new Set(
        arenaNames.map((a) => a.trim()).filter((a) => a.length > 1 && !coordsMap[makeArenaKey(a)])
      )
    );
    if (missing.length === 0) {
      return coordsMap;
    }
    let changed = false;
    for (const arenaName of missing) {
      const key = makeArenaKey(arenaName);
      const coords = await geocodeAddress(arenaName);
      if (coords) {
        coordsMap[key] = {
          name: arenaName,
          lat: coords.lat,
          lon: coords.lon,
          status: "resolved",
          displayName: coords.displayName,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
      } else {
        coordsMap[key] = {
          name: arenaName,
          lat: 0,
          lon: 0,
          status: "not_found",
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      changed = true;
      await saveArenaCoords(coordsMap);
      if (onProgress) onProgress({ ...coordsMap });
    }
    if (changed) {
      await saveArenaCoords(coordsMap);
    }
    return coordsMap;
  }
  function haversineKm(a, b) {
    const R = 6371;
    const toRad = (deg) => deg * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const sinDLat = Math.sin(dLat / 2);
    const sinDLon = Math.sin(dLon / 2);
    const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function estimateRoadTravel(from, to) {
    if (!from || !to) return null;
    if (!Number.isFinite(from.lat) || !Number.isFinite(to.lat)) return null;
    if (to.lat === 0 && to.lon === 0) return null;
    const straightKm = haversineKm(from, to);
    const distanceKm = Math.max(1, Math.round(straightKm * 1.45 * 10) / 10);
    const avgSpeedKmh = distanceKm < 10 ? 32 : distanceKm < 25 ? 48 : 64;
    const durationMin = Math.max(5, Math.round(distanceKm / avgSpeedKmh * 60 + 4));
    return { distanceKm, durationMin };
  }
  function estimateStockholmTransitMinutes(roadKm) {
    const avgSpeed = roadKm < 10 ? 19.5 : roadKm < 22 ? 25 : 31;
    const accessAndWaitMin = roadKm < 6 ? 11 : roadKm < 15 ? 14 : 18;
    return Math.max(12, Math.round(roadKm / avgSpeed * 60 + accessAndWaitMin));
  }
  function estimateMultiModeTravel(from, to, settings, routeCache) {
    if (!from || !to) return null;
    if (!Number.isFinite(from.lat) || !Number.isFinite(to.lat)) return null;
    if (to.lat === 0 && to.lon === 0) return null;
    const ratePerMil = settings?.carMileageRatePerMil ?? 25;
    const ticketPrice = settings?.transitTicketPrice ?? 43;
    const transitRoundTripKr = Math.round(ticketPrice * 2);
    const cached = routeCache?.[makeRouteCacheKey(from, to)];
    if (cached) {
      const carRoundTripKr2 = Math.round(cached.carKm * 2 * (ratePerMil / 10) * 2) / 2;
      const transitDurationMin2 = estimateStockholmTransitMinutes(cached.carKm);
      return {
        source: "osrm",
        car: {
          mode: "car",
          distanceKm: cached.carKm,
          durationMin: cached.carMin,
          roundTripCompensationKr: carRoundTripKr2
        },
        transit: {
          mode: "transit",
          distanceKm: cached.carKm,
          durationMin: transitDurationMin2,
          roundTripCompensationKr: transitRoundTripKr
        },
        bike: {
          mode: "bike",
          distanceKm: cached.bikeKm,
          durationMin: cached.bikeMin,
          roundTripCompensationKr: 0
        }
      };
    }
    const carBase = estimateRoadTravel(from, to);
    if (!carBase) return null;
    const straightKm = haversineKm(from, to);
    const carRoundTripKr = Math.round(carBase.distanceKm * 2 * (ratePerMil / 10) * 2) / 2;
    const transitDurationMin = estimateStockholmTransitMinutes(carBase.distanceKm);
    const bikeKm = Math.max(0.8, Math.round(straightKm * 1.32 * 10) / 10);
    const bikeDurationMin = Math.max(4, Math.round(bikeKm / 14.5 * 60 + 2));
    return {
      source: "estimate",
      car: {
        mode: "car",
        distanceKm: carBase.distanceKm,
        durationMin: carBase.durationMin,
        roundTripCompensationKr: carRoundTripKr
      },
      transit: {
        mode: "transit",
        distanceKm: carBase.distanceKm,
        durationMin: transitDurationMin,
        roundTripCompensationKr: transitRoundTripKr
      },
      bike: {
        mode: "bike",
        distanceKm: bikeKm,
        durationMin: bikeDurationMin,
        roundTripCompensationKr: 0
      }
    };
  }
  function getTravelForMode(multi, mode) {
    if (!multi) return null;
    return multi[mode];
  }
  function transportModeLabel(mode) {
    switch (mode) {
      case "car":
        return "Bil";
      case "transit":
        return "Kollektivt";
      case "bike":
        return "Cykel";
    }
  }
  var ESTIMATED_GAME_DURATION_MS = 95 * 60 * 1e3;
  var MAX_CONTIGUOUS_START_GAP_MS = 195 * 60 * 1e3;
  function scoreSingleGame(game, settings, ratings) {
    let score = 40;
    const notes = [];
    const userLevelWeight = levelWeights[settings.refereeLevel] || 3;
    if (game.level) {
      const baseW = levelWeights[game.level.base] || 0;
      const condW = game.level.conditional ? levelWeights[game.level.conditional] : 99;
      if (userLevelWeight === baseW) {
        score += 34;
        notes.push(`Passar din niv\xE5 (${game.level.base})`);
      } else if (userLevelWeight >= baseW) {
        const diff = userLevelWeight - baseW;
        score += Math.max(8, 26 - diff * 8);
        notes.push(`Inom din beh\xF6righet (${game.level.base})`);
      } else if (userLevelWeight >= condW) {
        score += 20;
        notes.push(`Villkorad niv\xE5 (${game.level.conditional}*)`);
      } else {
        score -= 28;
        notes.push(`\xD6ver din niv\xE5 (${game.level.base})`);
      }
    }
    if (settings.preferredSeries.length > 0) {
      const sLower = game.series.toLowerCase();
      const matchedPref = settings.preferredSeries.some((pref) => {
        const p = pref.toLowerCase();
        if (p.includes("usm")) return sLower.includes("usm") || sLower.includes("b\xE4st i stan");
        if (p.includes("pojkar r\xF6d"))
          return sLower.includes("pojkar") && /2009|2010|2011|2012|2013/.test(sLower);
        if (p.includes("flickor r\xF6d"))
          return sLower.includes("flickor") && /2009|2010|2011|2012|2013/.test(sLower);
        return sLower.includes(p);
      });
      if (matchedPref) {
        score += 20;
        notes.push("\xD6nskad serie");
      }
    }
    if (game.fee.amount !== null && game.fee.amount > 0) {
      score += Math.min(25, Math.round(game.fee.amount / 40));
    }
    if (game.isRegularColleague) {
      score += 38;
      notes.push("Fast kollega");
    }
    const homeRating = ratings.teams[makeTeamRatingKey(game.homeTeam, game.series)];
    const awayRating = ratings.teams[makeTeamRatingKey(game.awayTeam, game.series)];
    const collRating = game.colleague ? ratings.colleagues[makeColleagueRatingKey(game.colleague)] : void 0;
    if (homeRating?.vote === "up") score += 10;
    if (homeRating?.vote === "down") score -= 18;
    if (awayRating?.vote === "up") score += 10;
    if (awayRating?.vote === "down") score -= 18;
    if (collRating?.vote === "up") {
      score += 14;
      notes.push("Tumme upp p\xE5 kollega");
    }
    if (collRating?.vote === "down") {
      score -= 22;
      notes.push("Tumme ner p\xE5 kollega");
    }
    return { score, notes };
  }
  function computeTravelPenalty(mode, distanceKm, durationMin) {
    if (distanceKm === null || durationMin === null) {
      return { penalty: 0, note: null };
    }
    if (mode === "bike") {
      if (distanceKm <= 6) {
        return { penalty: Math.round(distanceKm * 0.8), note: `Cykelv\xE4nligt (${distanceKm} km \xB7 ~${durationMin} min)` };
      }
      if (distanceKm <= 12) {
        return { penalty: Math.round(6 + (distanceKm - 6) * 3.5), note: `Cykel ~${durationMin} min` };
      }
      return {
        penalty: Math.min(130, Math.round(27 + (distanceKm - 12) * 5.2)),
        note: `L\xE5ng cykelstr\xE4cka (${distanceKm} km \xB7 ~${durationMin} min)`
      };
    }
    if (mode === "transit") {
      if (durationMin <= 35) {
        return { penalty: Math.round(durationMin * 0.45), note: `Smidigt kollektivt (~${durationMin} min)` };
      }
      if (durationMin <= 55) {
        return { penalty: Math.round(16 + (durationMin - 35) * 1.15), note: null };
      }
      return {
        penalty: Math.min(95, Math.round(39 + (durationMin - 55) * 1.8)),
        note: `L\xE5ng kollektivresa (~${durationMin} min)`
      };
    }
    const penalty = Math.min(55, Math.round(distanceKm * 0.85));
    const note = distanceKm <= 15 ? `N\xE4ra med bil (${distanceKm} km \xB7 ~${durationMin} min)` : null;
    return { penalty, note };
  }
  function buildContiguousBlocks(games, settings, ratings, dayModeMap) {
    const byDayVenue = /* @__PURE__ */ new Map();
    for (const g of games) {
      if (!g.dateYMD || !g.timestamp) continue;
      const key = `${g.dateYMD}::${g.arenaComplex}`;
      if (!byDayVenue.has(key)) byDayVenue.set(key, []);
      byDayVenue.get(key).push(g);
    }
    const blocks = [];
    for (const [key, venueGames] of byDayVenue.entries()) {
      const sorted = [...venueGames].sort((a, b) => a.timestamp - b.timestamp);
      const subBlocks = [];
      for (const game of sorted) {
        const current = subBlocks[subBlocks.length - 1];
        if (!current) {
          subBlocks.push([game]);
        } else {
          const prev = current[current.length - 1];
          if (game.timestamp - prev.timestamp <= MAX_CONTIGUOUS_START_GAP_MS) {
            current.push(game);
          } else {
            subBlocks.push([game]);
          }
        }
      }
      subBlocks.forEach((group, idx) => {
        const first = group[0];
        const last = group[group.length - 1];
        const isMulti = group.length >= 2;
        const mode = dayModeMap && dayModeMap[first.dateYMD] || settings.defaultTransportMode || "car";
        let gameScoreSum = 0;
        let matchFeesKr = 0;
        let unknownFeeCount = 0;
        const reasonSet = /* @__PURE__ */ new Set();
        for (const g of group) {
          const { score, notes } = scoreSingleGame(g, settings, ratings);
          gameScoreSum += score;
          notes.forEach((n) => reasonSet.add(n));
          if (g.fee.amount !== null) {
            matchFeesKr += g.fee.amount;
          } else {
            unknownFeeCount += 1;
          }
        }
        const blockPriorityBonus = isMulti ? 140 * (group.length - 1) + 45 : 0;
        if (isMulti) {
          reasonSet.add(`${group.length}-matchers block i samma hall (h\xF6gsta prioritet)`);
        }
        const modeTravel = getTravelForMode(first.multiTravel, mode);
        const distKm = modeTravel?.distanceKm ?? first.distanceKm;
        const durMin = modeTravel?.durationMin ?? first.durationMin;
        const travelCompensationKr = modeTravel?.roundTripCompensationKr ?? 0;
        const { penalty: travelPenalty, note: travelNote } = computeTravelPenalty(
          mode,
          distKm,
          durMin
        );
        if (travelNote) reasonSet.add(travelNote);
        const totalScore = Math.round(gameScoreSum + blockPriorityBonus - travelPenalty);
        const uniqueArenas = Array.from(new Set(group.map((g) => g.arena)));
        const arenaDisplay = uniqueArenas.length > 1 ? `${first.arena.replace(/\s+\d+$/, "")} (${uniqueArenas.join(" & ")})` : first.arena;
        blocks.push({
          blockId: `${key}#${idx}`,
          dateYMD: first.dateYMD,
          arenaComplex: first.arenaComplex,
          arenaDisplay,
          games: group,
          startTime: first.timestamp,
          endTime: last.timestamp + ESTIMATED_GAME_DURATION_MS,
          transportMode: mode,
          distanceKm: distKm,
          durationMin: durMin,
          travelCompensationKr,
          matchFeesKr,
          unknownFeeCount,
          totalEstimatedPayoutKr: matchFeesKr + travelCompensationKr,
          score: totalScore,
          reasons: Array.from(reasonSet),
          isMultiGameBlock: isMulti
        });
      });
    }
    return blocks.sort((a, b) => {
      if (a.isMultiGameBlock !== b.isMultiGameBlock && Math.abs(b.score - a.score) < 80) {
        return a.isMultiGameBlock ? -1 : 1;
      }
      return b.score - a.score;
    });
  }
  function canChainBlocks(a, b, arenaCoords, mode, settings) {
    if (a.endTime > b.startTime) return false;
    const gapMin = (b.startTime - a.endTime) / 6e4;
    if (a.arenaComplex === b.arenaComplex) {
      return gapMin >= 0;
    }
    const coordA = arenaCoords[makeArenaKey(a.games[0].arena)];
    const coordB = arenaCoords[makeArenaKey(b.games[0].arena)];
    const multi = coordA?.status === "resolved" && coordB?.status === "resolved" ? estimateMultiModeTravel(coordA, coordB, settings) : null;
    const leg = getTravelForMode(multi, mode);
    const buffer = mode === "car" ? 20 : 25;
    const neededMin = (leg?.durationMin ?? (mode === "car" ? 30 : 45)) + buffer;
    return gapMin >= neededMin;
  }
  function optimizeDayPlans(games, settings, ratings, arenaCoords, dayModeMap, routeCache) {
    const allBlocks = buildContiguousBlocks(games, settings, ratings, dayModeMap);
    const blocksByDay = /* @__PURE__ */ new Map();
    for (const block of allBlocks) {
      if (!blocksByDay.has(block.dateYMD)) blocksByDay.set(block.dateYMD, []);
      blocksByDay.get(block.dateYMD).push(block);
    }
    const recommendations = [];
    const sortedDays = Array.from(blocksByDay.keys()).sort();
    for (const dateYMD of sortedDays) {
      const dayBlocks = blocksByDay.get(dateYMD);
      const mode = dayModeMap && dayModeMap[dateYMD] || settings.defaultTransportMode || "car";
      const chronological = [...dayBlocks].sort((a, b) => a.startTime - b.startTime);
      let bestCombo = [];
      let bestComboScore = -Infinity;
      const search = (index, chosen, currentScore) => {
        if (chosen.length > 0) {
          const switchCost = mode === "car" ? 18 : mode === "transit" ? 30 : 38;
          const venueSwitchPenalty = chosen.length > 1 ? (chosen.length - 1) * switchCost : 0;
          const effectiveScore = currentScore - venueSwitchPenalty;
          if (effectiveScore > bestComboScore) {
            bestComboScore = effectiveScore;
            bestCombo = [...chosen];
          }
        }
        if (index >= chronological.length || chosen.length >= 3) return;
        for (let i = index; i < chronological.length; i++) {
          const candidate = chronological[i];
          const prev = chosen[chosen.length - 1];
          if (!prev || canChainBlocks(prev, candidate, arenaCoords, mode, settings)) {
            chosen.push(candidate);
            search(i + 1, chosen, currentScore + candidate.score);
            chosen.pop();
          }
        }
      };
      search(0, [], 0);
      const totalGames = bestCombo.reduce((sum, b) => sum + b.games.length, 0);
      const assignmentIds = bestCombo.flatMap(
        (b) => b.games.map((g) => g.assignmentId).filter(Boolean)
      );
      const estimatedMatchFeesKr = bestCombo.reduce((sum, b) => sum + b.matchFeesKr, 0);
      const unknownFeeCount = bestCombo.reduce((sum, b) => sum + b.unknownFeeCount, 0);
      let roundTripKm = null;
      let totalTravelMin = null;
      let estimatedTravelCompensationKr = 0;
      if (settings.homeCoords && bestCombo.length > 0) {
        let km = 0;
        let min = 0;
        let valid = true;
        let prevCoord = settings.homeCoords;
        for (const b of bestCombo) {
          const c = arenaCoords[makeArenaKey(b.games[0].arena)];
          if (!c || c.status !== "resolved") {
            valid = false;
            break;
          }
          const multiLeg = estimateMultiModeTravel(prevCoord, c, settings, routeCache);
          const leg = getTravelForMode(multiLeg, mode);
          if (leg) {
            km += leg.distanceKm;
            min += leg.durationMin;
          }
          prevCoord = c;
        }
        if (valid) {
          const homeMulti = bestCombo.length === 1 ? estimateMultiModeTravel(settings.homeCoords, prevCoord, settings, routeCache) : estimateMultiModeTravel(prevCoord, settings.homeCoords, settings, routeCache);
          const homeLeg = getTravelForMode(homeMulti, mode);
          if (homeLeg) {
            km += homeLeg.distanceKm;
            min += homeLeg.durationMin;
          }
          roundTripKm = Math.round(km * 10) / 10;
          totalTravelMin = Math.round(min);
          if (mode === "car") {
            estimatedTravelCompensationKr = Math.round(km * ((settings.carMileageRatePerMil ?? 25) / 10) * 2) / 2;
          } else if (mode === "transit") {
            const legsCount = bestCombo.length > 1 ? bestCombo.length + 1 : 2;
            estimatedTravelCompensationKr = Math.round(
              legsCount * (settings.transitTicketPrice ?? 43)
            );
          } else {
            estimatedTravelCompensationKr = 0;
          }
        }
      }
      const modeName = transportModeLabel(mode).toLowerCase();
      const hasBlock = bestCombo.some((b) => b.isMultiGameBlock);
      let summaryReason = "";
      if (hasBlock) {
        const mainBlock = bestCombo.find((b) => b.isMultiGameBlock);
        summaryReason = `Med ${modeName}: prioriterar ${mainBlock.games.length}-matchers block i ${mainBlock.arenaDisplay} f\xF6re enstaka singelmatcher.`;
      } else if (bestCombo.length > 1) {
        summaryReason = `Med ${modeName}: kombinerar ${totalGames} icke-\xF6verlappande matcher med rimlig restid emellan.`;
      } else if (bestCombo.length === 1) {
        const b = bestCombo[0];
        summaryReason = `B\xE4sta singelmatchen med ${modeName} utifr\xE5n niv\xE5 (${settings.refereeLevel})${b.distanceKm !== null ? ` och resa (${b.distanceKm} km \xB7 ~${b.durationMin} min)` : ""}.`;
      }
      const dObj = parseLocalYMD(dateYMD);
      const dateLabel = dObj.toLocaleDateString("sv-SE", {
        weekday: "long",
        day: "numeric",
        month: "long"
      });
      recommendations.push({
        dateYMD,
        dateLabel: dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1),
        transportMode: mode,
        recommendedBlocks: bestCombo,
        allBlocks: dayBlocks,
        totalGames,
        totalScore: Math.round(bestComboScore),
        estimatedRoundTripKm: roundTripKm,
        estimatedTravelMin: totalTravelMin,
        estimatedTravelCompensationKr,
        estimatedMatchFeesKr,
        unknownFeeCount,
        totalEstimatedPayoutKr: estimatedMatchFeesKr + estimatedTravelCompensationKr,
        summaryReason,
        assignmentIds
      });
    }
    return recommendations;
  }

  // src/extension/features/dayOptimizer.ts
  var selectedDayYMD = null;
  var dayTransportOverrides = {};
  function formatKr(amount) {
    return formatCompensationKr(amount);
  }
  function renderDayOptimizer(doc, anchorBefore, games, settings, ratings, arenaCoords, onSelectAssignments, routeCache) {
    let root = doc.getElementById("ibis-day-optimizer");
    if (!root) {
      root = doc.createElement("div");
      root.id = "ibis-day-optimizer";
      anchorBefore.parentElement?.insertBefore(root, anchorBefore);
    }
    if (games.length === 0) {
      root.innerHTML = `
      <div class="ibis-opt-header">
        <div class="ibis-opt-title">
          ${iconSvg("layers", "", 18)}
          <div>
            <h5>Dag-optimerare &amp; Smart matchf\xF6rslag</h5>
            <p class="ibis-opt-subtitle">Inga lediga uppdrag laddade just nu. S\xF6k lediga uppdrag ovan f\xF6r att f\xE5 block-prioriterade f\xF6rslag.</p>
          </div>
        </div>
      </div>
    `;
      return;
    }
    const plans = optimizeDayPlans(
      games,
      settings,
      ratings,
      arenaCoords,
      dayTransportOverrides,
      routeCache
    );
    if (plans.length === 0) {
      root.style.display = "none";
      return;
    }
    root.style.display = "block";
    if (!selectedDayYMD || !plans.some((p) => p.dateYMD === selectedDayYMD)) {
      const blockDay = plans.find((p) => p.recommendedBlocks.some((b) => b.isMultiGameBlock));
      selectedDayYMD = blockDay ? blockDay.dateYMD : plans[0].dateYMD;
    }
    const activePlan = plans.find((p) => p.dateYMD === selectedDayYMD) || plans[0];
    const activeMode = activePlan.transportMode;
    const homeSummary = settings.homeCoords ? `Utg\xE5r fr\xE5n ${escapeHtml(settings.homeAddress || settings.homeCoords.displayName || "hemadress")}` : "Ange hemadress i Profil f\xF6r avst\xE5nd/restid";
    const dayTabsHtml = plans.map((p) => {
      const hasBlock = p.allBlocks.some((b) => b.isMultiGameBlock);
      const isActive = p.dateYMD === activePlan.dateYMD;
      const customMode = dayTransportOverrides[p.dateYMD];
      const modeTag = customMode ? ` \xB7 ${transportModeLabel(customMode)}` : "";
      return `
        <button type="button" class="ibis-day-tab ${isActive ? "active" : ""}" data-opt-day="${p.dateYMD}">
          <span>${escapeHtml(p.dateLabel)}</span>
          <span class="tab-meta">${p.totalGames} ${hasBlock ? "\xB7 Block" : "match"}${escapeHtml(modeTag)}</span>
        </button>
      `;
    }).join("");
    const modeButtons = [
      {
        mode: "car",
        label: "Bil",
        icon: "car",
        rateHint: `${settings.carMileageRatePerMil} kr/mil`
      },
      {
        mode: "transit",
        label: "Kollektivt",
        icon: "bus",
        rateHint: `${settings.transitTicketPrice * 2} kr t/r`
      },
      {
        mode: "bike",
        label: "Cykel",
        icon: "bike",
        rateHint: "0 kr ers."
      }
    ];
    const modeSwitcherHtml = modeButtons.map(
      (b) => `
      <button
        type="button"
        class="${activeMode === b.mode ? "active" : ""}"
        data-opt-mode="${b.mode}"
        title="Anv\xE4nd ${b.label.toLowerCase()} f\xF6r ${escapeHtml(activePlan.dateLabel)} (${b.rateHint})"
      >
        ${iconSvg(b.icon, "", 13)}
        <span>${b.label}</span>
        <span class="ibis-mode-rate">${b.rateHint}</span>
      </button>
    `
    ).join("");
    const recIds = new Set(activePlan.recommendedBlocks.map((b) => b.blockId));
    const sortedBlocks = [...activePlan.allBlocks].sort((a, b) => {
      const aRec = recIds.has(a.blockId) ? 1 : 0;
      const bRec = recIds.has(b.blockId) ? 1 : 0;
      if (aRec !== bRec) return bRec - aRec;
      return b.score - a.score;
    });
    const blocksHtml = sortedBlocks.map((block) => {
      const isRec = recIds.has(block.blockId);
      const travelText = block.distanceKm !== null ? `${transportModeLabel(block.transportMode)}: ${block.distanceKm} km \xB7 ~${block.durationMin} min enkel v\xE4g \xB7 Reseers\xE4ttning ${formatKr(
        block.travelCompensationKr
      )}` : "Avst\xE5nd saknas";
      const gamesListHtml = block.games.map((g) => {
        const badge = g.level ? `<span class="referee-level-badge" style="background:${levelColors[g.level.base]}">${g.level.base}</span>` : "";
        const colText = g.colleague ? `${escapeHtml(g.colleague)}${g.isRegularColleague ? " \u2605" : ""}` : "2 platser \xF6ppna";
        const feeBadge = renderFeeBadgeHtml(g.series, g.fee);
        return `
            <li>
              <span class="ibis-opt-game-time">${escapeHtml(g.timeStr)}</span>
              <span style="flex:1;min-width:0;">
                <strong>${escapeHtml(g.homeTeam)} \u2013 ${escapeHtml(g.awayTeam)}</strong>
                <div style="font-size:0.74rem;color:#64748B;">${escapeHtml(g.series)} \xB7 ${colText}</div>
              </span>
              <span style="display:inline-flex;align-items:center;gap:5px;">
                ${feeBadge}
                ${badge}
              </span>
            </li>
          `;
      }).join("");
      const blockAssignIds = block.games.map((g) => g.assignmentId).filter(Boolean).join(",");
      const payoutLabel = block.unknownFeeCount > 0 ? `${formatKr(block.totalEstimatedPayoutKr)}+ (${block.unknownFeeCount} ok\xE4nd)` : formatKr(block.totalEstimatedPayoutKr);
      return `
        <div class="ibis-opt-block-card ${isRec ? "recommended" : ""}">
          <div class="ibis-opt-block-head">
            <div>
              <div class="ibis-opt-block-venue">${escapeHtml(block.arenaDisplay)}</div>
              <div class="ibis-distance-meta">${escapeHtml(travelText)}</div>
            </div>
            <div style="text-align:right;">
              <div class="ibis-opt-block-type ${block.isMultiGameBlock ? "" : "single"}">
                ${block.isMultiGameBlock ? `${block.games.length}-matchers block` : "Singelmatch"}
              </div>
              <div style="font-size:0.76rem;font-family:var(--ibis-font-mono);font-weight:700;color:#0F172A;margin-top:2px;">
                Totalt ${escapeHtml(payoutLabel)}
              </div>
              <div style="font-size:0.7rem;color:${isRec ? "#0B57D0" : "#64748B"};font-weight:600;">
                ${isRec ? "Rekommenderat val" : "Alternativ"}
              </div>
            </div>
          </div>
          <ul class="ibis-opt-game-list">${gamesListHtml}</ul>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:0.5rem;">
            <div class="ibis-opt-reasons">${escapeHtml(
        block.reasons.slice(0, 3).join(" \xB7 ") || "Standardrankning"
      )}</div>
            ${blockAssignIds ? `<button type="button" class="ibis-btn" style="padding:0.3rem 0.65rem;font-size:0.75rem;" data-opt-select="${escapeHtml(
        blockAssignIds
      )}">Markera</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
    const totalPayoutText = activePlan.unknownFeeCount > 0 ? `${formatKr(activePlan.totalEstimatedPayoutKr)}+ (${activePlan.unknownFeeCount} ok\xE4nd)` : formatKr(activePlan.totalEstimatedPayoutKr);
    root.innerHTML = `
    <div class="ibis-opt-header">
      <div class="ibis-opt-title">
        ${iconSvg("layers", "", 18)}
        <div>
          <h5>Dag-optimerare &amp; Smart matchf\xF6rslag</h5>
          <p class="ibis-opt-subtitle">Niv\xE5 ${escapeHtml(settings.refereeLevel)} \xB7 ${homeSummary} \xB7 V\xE4lj f\xE4rdmedel f\xF6r dagen nedan</p>
        </div>
      </div>
      ${activePlan.assignmentIds.length > 0 ? `<button type="button" class="ibis-btn ibis-btn-primary" id="ibis-opt-select-day" data-opt-select="${escapeHtml(
      activePlan.assignmentIds.join(",")
    )}">
              ${iconSvg("check", "", 14)} Markera dagsf\xF6rslag (${activePlan.totalGames} ${activePlan.totalGames === 1 ? "match" : "matcher"})
            </button>` : ""}
    </div>
    <div class="ibis-opt-days">${dayTabsHtml}</div>
    <div class="ibis-opt-mode-bar">
      <span class="ibis-opt-mode-label">F\xE4rdmedel f\xF6r ${escapeHtml(activePlan.dateLabel)}:</span>
      <div class="ibis-segmented ibis-opt-mode-switch">${modeSwitcherHtml}</div>
    </div>
    <div class="ibis-opt-body">
      <div class="ibis-opt-summary">
        <div style="font-size:0.86rem;color:#0F172A;font-weight:600;">
          ${escapeHtml(activePlan.summaryReason)}
        </div>
        <div class="ibis-opt-metrics">
          <span>Matcher: <strong>${activePlan.totalGames}</strong></span>
          <span>Arvoden: <strong>${formatKr(activePlan.estimatedMatchFeesKr)}${activePlan.unknownFeeCount > 0 ? "+" : ""}</strong></span>
          <span>Reseers\xE4ttning (${escapeHtml(transportModeLabel(activeMode))}): <strong>${formatKr(
      activePlan.estimatedTravelCompensationKr
    )}</strong></span>
          <span>Totalt ber\xE4knat: <strong>${escapeHtml(totalPayoutText)}</strong></span>
          ${activePlan.estimatedRoundTripKm !== null ? `<span>Resa t/r: <strong>${activePlan.estimatedRoundTripKm} km \xB7 ~${activePlan.estimatedTravelMin} min</strong></span>` : ""}
        </div>
      </div>
      <div class="ibis-opt-blocks">${blocksHtml}</div>
    </div>
  `;
    root.querySelectorAll("[data-opt-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDayYMD = btn.dataset.optDay || null;
        renderDayOptimizer(
          doc,
          anchorBefore,
          games,
          settings,
          ratings,
          arenaCoords,
          onSelectAssignments,
          routeCache
        );
      });
    });
    root.querySelectorAll("[data-opt-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.optMode;
        if (!nextMode) return;
        dayTransportOverrides[activePlan.dateYMD] = nextMode;
        renderDayOptimizer(
          doc,
          anchorBefore,
          games,
          settings,
          ratings,
          arenaCoords,
          onSelectAssignments,
          routeCache
        );
      });
    });
    root.querySelectorAll("[data-opt-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ids = (btn.dataset.optSelect || "").split(",").map((s) => s.trim()).filter(Boolean);
        onSelectAssignments(ids);
        const orig = btn.innerHTML;
        btn.innerHTML = `${iconSvg("check", "", 14)} Markerade i listan!`;
        setTimeout(() => {
          btn.innerHTML = orig;
        }, 1800);
      });
    });
  }

  // src/extension/features/feeSyncPanel.ts
  var SANDBOX_SAMPLE_COMPENSATION_PAIRS = [
    { series: "DJ Uppland Grupp A", amount: 470 },
    { series: "Herrar Division 3 Norra", amount: 670 },
    { series: "B\xE4st i Stan Damjunior Slutspel", amount: 620 }
  ];
  async function mountFeeSyncPanel(doc, options) {
    const hostCol = doc.querySelector(".col-12.py-3");
    if (!hostCol) return;
    let panel = doc.getElementById("ibis-fee-sync-panel");
    if (!panel) {
      panel = doc.createElement("div");
      panel.id = "ibis-fee-sync-panel";
      panel.className = "ibis-fee-sync-card";
      const firstCard = hostCol.querySelector(".card");
      if (firstCard) {
        hostCol.insertBefore(panel, firstCard);
      } else {
        hostCol.appendChild(panel);
      }
    }
    let lastItems = [];
    async function renderPanel() {
      if (!panel) return;
      const overrides = await getFeeOverrides();
      const overrideList = Object.values(overrides).sort(
        (a, b) => b.updatedAt.localeCompare(a.updatedAt)
      );
      const addedCount = lastItems.filter((i) => i.status === "added").length;
      const updatedCount = lastItems.filter((i) => i.status === "updated").length;
      const matchedCount = lastItems.filter((i) => i.status === "matched").length;
      let statusText = "Skannar automatiskt dina uppdrag p\xE5 Ers\xE4ttning och i reser\xE4kningsmodalen f\xF6r att st\xE4mma av faktiska iBIS-arvoden mot Domarhandboken 2026/27.";
      if (lastItems.length > 0) {
        statusText = `St\xE4mde av ${lastItems.length} iBIS-rader: ${addedCount} nya sparade, ${updatedCount} uppdaterade, ${matchedCount} st\xE4mde redan.`;
      }
      const diffRowsHtml = lastItems.length > 0 ? `
        <div class="ibis-fee-sync-log">
          ${lastItems.map((item) => {
        const badge = item.status === "added" ? '<span class="ibis-sync-tag added">Ny fr\xE5n iBIS</span>' : item.status === "updated" ? `<span class="ibis-sync-tag updated">Uppdaterad (${item.previousAmount} \u2192 ${item.ibisAmount} kr)</span>` : '<span class="ibis-sync-tag matched">St\xE4mmer</span>';
        return `
                <div class="ibis-fee-sync-row">
                  <span><strong>${escapeHtml(item.series)}</strong></span>
                  <span style="display:inline-flex;align-items:center;gap:8px;font-family:var(--ibis-font-mono);">
                    ${badge}
                    <strong>${item.ibisAmount} kr</strong>
                  </span>
                </div>
              `;
      }).join("")}
        </div>
      ` : "";
      const overridesHtml = overrideList.length > 0 ? `
        <div class="ibis-fee-overrides-wrap">
          <div class="ibis-fee-overrides-title">Sparade egna &amp; iBIS-synkade arvoden (${overrideList.length})</div>
          <div class="ibis-fee-overrides-list">
            ${overrideList.map(
        (ov) => `
              <div class="ibis-fee-override-item">
                <div>
                  <span class="ibis-fee-ov-name">${escapeHtml(ov.seriesSample)}</span>
                  <span class="ibis-fee-ov-meta">Mall: ${escapeHtml(ov.seriesKey)} \xB7 ${ov.source === "ibis" ? "Auto-synkat fr\xE5n iBIS" : "Manuellt sparat"}</span>
                </div>
                <div style="display:inline-flex;align-items:center;gap:6px;">
                  <strong style="font-family:var(--ibis-font-mono);">${ov.amount} kr</strong>
                  <button type="button" class="ibis-btn" style="padding:3px 8px;font-size:0.74rem;" data-sync-edit="${escapeHtml(
          ov.seriesSample
        )}">\xC4ndra</button>
                  <button type="button" class="ibis-btn" style="padding:3px 8px;font-size:0.74rem;" data-sync-del="${escapeHtml(
          ov.seriesKey
        )}" title="Ta bort sparat v\xE4rde">\xD7</button>
                </div>
              </div>
            `
      ).join("")}
          </div>
        </div>
      ` : "";
      const testBtnHtml = options.sandboxMode ? `<button type="button" class="ibis-btn" id="ibis-simulate-sync-btn">${iconSvg(
        "refresh-cw",
        "",
        13
      )} Testa iBIS-avst\xE4mning (3 exempelrader)</button>` : `<button type="button" class="ibis-btn" id="ibis-rescan-sync-btn">${iconSvg(
        "refresh-cw",
        "",
        13
      )} Skanna sidan nu</button>`;
      panel.innerHTML = `
      <div class="ibis-fee-sync-head">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="color:var(--ibis-accent);margin-top:2px;">${iconSvg("coins", "", 18)}</span>
          <div>
            <h6>Automatisk arvodesavst\xE4mning mot iBIS</h6>
            <p>${escapeHtml(statusText)}</p>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${testBtnHtml}
        </div>
      </div>
      ${diffRowsHtml}
      ${overridesHtml}
    `;
      panel.querySelector("#ibis-rescan-sync-btn")?.addEventListener("click", async () => {
        const res = await reconcileFeesFromDom(doc);
        lastItems = res.items;
        await renderPanel();
      });
      panel.querySelector("#ibis-simulate-sync-btn")?.addEventListener("click", async () => {
        const res = await reconcileFeesFromPairs(SANDBOX_SAMPLE_COMPENSATION_PAIRS);
        lastItems = res.items;
        await renderPanel();
      });
      panel.querySelectorAll("[data-sync-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const series = btn.dataset.syncEdit || "";
          if (!series) return;
          void openFeeEditModal(doc, series, () => {
            void renderPanel();
          });
        });
      });
      panel.querySelectorAll("[data-sync-del]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const key = btn.dataset.syncDel || "";
          if (!key) return;
          await deleteFeeOverride(key);
          await renderPanel();
        });
      });
    }
    const initial = await reconcileFeesFromDom(doc);
    lastItems = initial.items;
    await renderPanel();
    const watchTarget = doc.getElementById("myAssignments") || doc.getElementById("myTravelExpenses");
    if (watchTarget) {
      const observer = new MutationObserver(() => {
        void reconcileFeesFromDom(watchTarget).then((res) => {
          if (res.items.length > 0) {
            lastItems = res.items;
            void renderPanel();
          }
        });
      });
      observer.observe(watchTarget, { childList: true, subtree: true });
      options.cleanups.push(() => observer.disconnect());
    }
  }

  // src/extension/features/ratings.ts
  function renderRatingIndicatorHtml(rating, contextLabel) {
    if (!rating) return "";
    const isUp = rating.vote === "up";
    const icon = isUp ? iconSvg("thumbs-up", "", 13) : iconSvg("thumbs-down", "", 13);
    const voteText = isUp ? "Tumme upp" : "Tumme ner";
    const dateStr = rating.updatedAt ? new Date(rating.updatedAt).toLocaleDateString("sv-SE") : "";
    const commentHtml = rating.comment ? `<div style="margin-top:3px;opacity:0.95;">"${escapeHtml(rating.comment)}"</div>` : '<div style="margin-top:3px;opacity:0.7;">Ingen kommentar sparad</div>';
    return `
    <span class="ibis-rating-indicator ${isUp ? "vote-up" : "vote-down"}" title="${escapeHtml(
      `${voteText}: ${rating.comment || contextLabel}`
    )}">
      ${icon}
      <span class="ibis-rating-tooltip">
        <strong>${escapeHtml(contextLabel)}</strong> \xB7 ${voteText}
        ${commentHtml}
        ${dateStr ? `<div style="margin-top:4px;font-size:0.68rem;opacity:0.65;">Sparat ${dateStr}</div>` : ""}
      </span>
    </span>
  `;
  }
  function renderHistoryRateButtonsHtml(params) {
    const { entityType, name, series = "", existing } = params;
    if (!name || name === "Ej tilldelad") return "";
    const upActive = existing?.vote === "up" ? "active-up" : "";
    const downActive = existing?.vote === "down" ? "active-down" : "";
    const hasComment = existing?.comment ? iconSvg("message-square", "", 11) : "";
    const dataAttrs = `data-rate-type="${entityType}" data-rate-name="${escapeHtml(
      name
    )}" data-rate-series="${escapeHtml(series)}"`;
    return `
    <span class="ibis-rating-controls">
      <button type="button" class="ibis-rate-btn ${upActive}" ${dataAttrs} data-rate-vote="up" title="Ge tumme upp (${escapeHtml(
      series ? `${name} \xB7 ${series}` : name
    )})">
        ${iconSvg("thumbs-up", "", 13)}
      </button>
      <button type="button" class="ibis-rate-btn ${downActive}" ${dataAttrs} data-rate-vote="down" title="Ge tumme ner (${escapeHtml(
      series ? `${name} \xB7 ${series}` : name
    )})">
        ${iconSvg("thumbs-down", "", 13)}
      </button>
      ${existing?.comment ? `<span class="ibis-rating-indicator ${existing.vote === "up" ? "vote-up" : "vote-down"}">${hasComment}<span class="ibis-rating-tooltip">${escapeHtml(
      existing.comment
    )}</span></span>` : ""}
    </span>
  `;
  }
  function ensureRatingModal(doc) {
    let modal = doc.getElementById("ibis-rating-modal");
    if (modal) return modal;
    doc.body.insertAdjacentHTML(
      "beforeend",
      `
    <div id="ibis-rating-modal" class="enhancer-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ibis-rating-title">
      <div class="enhancer-modal-content">
        <div class="enhancer-modal-header">
          <h5 id="ibis-rating-title">Betygs\xE4tt</h5>
          <button type="button" class="ibis-modal-close" id="ibis-rating-close" aria-label="St\xE4ng">
            ${iconSvg("x", "", 18)}
          </button>
        </div>
        <div id="ibis-rating-body"></div>
        <div class="enhancer-modal-footer" style="justify-content:space-between;">
          <button type="button" class="ibis-btn" id="ibis-rating-clear" style="color:#DC2626;">Ta bort betyg</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="ibis-btn" id="ibis-rating-cancel">Avbryt</button>
            <button type="button" class="ibis-btn ibis-btn-primary" id="ibis-rating-save">Spara betyg</button>
          </div>
        </div>
      </div>
    </div>
  `
    );
    modal = doc.getElementById("ibis-rating-modal");
    return modal;
  }
  async function openRatingModal(doc, target, onChanged) {
    const modal = ensureRatingModal(doc);
    const titleEl = doc.getElementById("ibis-rating-title");
    const bodyEl = doc.getElementById("ibis-rating-body");
    const saveBtn = doc.getElementById("ibis-rating-save");
    const clearBtn = doc.getElementById("ibis-rating-clear");
    const cancelBtn = doc.getElementById("ibis-rating-cancel");
    const closeBtn = doc.getElementById("ibis-rating-close");
    if (!titleEl || !bodyEl || !saveBtn || !clearBtn || !cancelBtn || !closeBtn) return;
    const ratings = await getRatings();
    const key = target.entityType === "team" ? makeTeamRatingKey(target.name, target.series) : makeColleagueRatingKey(target.name);
    const existing = target.entityType === "team" ? ratings.teams[key] : ratings.colleagues[key];
    let selectedVote = target.initialVote || existing?.vote || "up";
    titleEl.textContent = target.entityType === "team" ? "Betygs\xE4tt lag" : "Betygs\xE4tt domarkollega";
    bodyEl.innerHTML = `
    <div style="margin-bottom:0.85rem;">
      <div style="font-weight:700;font-size:0.98rem;color:#0F172A;">${escapeHtml(target.name)}</div>
      ${target.entityType === "team" ? `<div style="font-size:0.8rem;color:#64748B;margin-top:2px;">Serie/klass (unik nyckel): <strong>${escapeHtml(
      target.series
    )}</strong></div>` : '<div style="font-size:0.8rem;color:#64748B;margin-top:2px;">Domarkollega</div>'}
    </div>
    <div style="display:flex;gap:8px;margin-bottom:0.9rem;">
      <button type="button" id="ibis-vote-pick-up" class="ibis-btn ${selectedVote === "up" ? "ibis-btn-success" : ""}" style="flex:1;">
        ${iconSvg("thumbs-up", "", 15)} Tumme upp
      </button>
      <button type="button" id="ibis-vote-pick-down" class="ibis-btn ${selectedVote === "down" ? "ibis-btn-danger" : ""}" style="flex:1;">
        ${iconSvg("thumbs-down", "", 15)} Tumme ner
      </button>
    </div>
    <div>
      <label class="ibis-label" for="ibis-rating-comment">Kort kommentar (valfritt)</label>
      <textarea id="ibis-rating-comment" class="ibis-input" rows="3" placeholder="t.ex. Bra st\xE4mning, tydligt samarbete eller tuff publik...">${escapeHtml(
      existing?.comment || ""
    )}</textarea>
    </div>
  `;
    clearBtn.style.visibility = existing ? "visible" : "hidden";
    modal.style.display = "flex";
    const upPick = doc.getElementById("ibis-vote-pick-up");
    const downPick = doc.getElementById("ibis-vote-pick-down");
    const commentEl = doc.getElementById("ibis-rating-comment");
    const updatePickUI = () => {
      upPick?.classList.toggle("ibis-btn-success", selectedVote === "up");
      downPick?.classList.toggle("ibis-btn-danger", selectedVote === "down");
    };
    upPick?.addEventListener("click", () => {
      selectedVote = "up";
      updatePickUI();
    });
    downPick?.addEventListener("click", () => {
      selectedVote = "down";
      updatePickUI();
    });
    const cleanup = () => {
      modal.style.display = "none";
      saveBtn.removeEventListener("click", handleSave);
      clearBtn.removeEventListener("click", handleClear);
      cancelBtn.removeEventListener("click", handleClose);
      closeBtn.removeEventListener("click", handleClose);
      modal.removeEventListener("click", handleOverlay);
      doc.removeEventListener("keydown", handleKey);
    };
    const handleSave = async () => {
      const comment = commentEl?.value.trim() || "";
      const fresh = await getRatings();
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      if (target.entityType === "team") {
        fresh.teams[key] = {
          teamName: target.name,
          seriesName: target.series,
          vote: selectedVote,
          comment,
          updatedAt: nowIso
        };
      } else {
        fresh.colleagues[key] = {
          name: target.name,
          vote: selectedVote,
          comment,
          updatedAt: nowIso
        };
      }
      await saveRatings(fresh);
      cleanup();
      onChanged(fresh);
    };
    const handleClear = async () => {
      const fresh = await getRatings();
      if (target.entityType === "team") {
        delete fresh.teams[key];
      } else {
        delete fresh.colleagues[key];
      }
      await saveRatings(fresh);
      cleanup();
      onChanged(fresh);
    };
    const handleClose = () => cleanup();
    const handleOverlay = (e) => {
      if (e.target === modal) cleanup();
    };
    const handleKey = (e) => {
      if (e.key === "Escape") cleanup();
    };
    saveBtn.addEventListener("click", handleSave);
    clearBtn.addEventListener("click", handleClear);
    cancelBtn.addEventListener("click", handleClose);
    closeBtn.addEventListener("click", handleClose);
    modal.addEventListener("click", handleOverlay);
    doc.addEventListener("keydown", handleKey);
  }

  // src/extension/features/settingsModal.ts
  function ensureSettingsModal(doc) {
    let modal = doc.getElementById("ibis-settings-modal");
    if (modal) return modal;
    doc.body.insertAdjacentHTML(
      "beforeend",
      `
    <div id="ibis-settings-modal" class="enhancer-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="ibis-settings-title">
      <div class="enhancer-modal-content wide">
        <div class="enhancer-modal-header">
          <h5 id="ibis-settings-title">${iconSvg("settings", "icon-left", 18)} Profil &amp; Inst\xE4llningar</h5>
          <button type="button" class="ibis-modal-close" id="ibis-settings-close" aria-label="St\xE4ng">
            ${iconSvg("x", "", 18)}
          </button>
        </div>
        <div class="enhancer-modal-body-scroll" id="ibis-settings-body"></div>
        <div class="enhancer-modal-footer">
          <button type="button" class="ibis-btn" id="ibis-settings-cancel">Avbryt</button>
          <button type="button" class="ibis-btn ibis-btn-primary" id="ibis-settings-save">Spara inst\xE4llningar</button>
        </div>
      </div>
    </div>
  `
    );
    modal = doc.getElementById("ibis-settings-modal");
    return modal;
  }
  async function openSettingsModal(doc, onSaved) {
    const modal = ensureSettingsModal(doc);
    const body = doc.getElementById("ibis-settings-body");
    const saveBtn = doc.getElementById("ibis-settings-save");
    const cancelBtn = doc.getElementById("ibis-settings-cancel");
    const closeBtn = doc.getElementById("ibis-settings-close");
    if (!body || !saveBtn || !cancelBtn || !closeBtn) return;
    const current = await getSettings();
    let resolvedHomeCoords = current.homeCoords;
    const levelOptions = Object.keys(REFEREE_LEVEL_LABELS).map(
      (code) => `<option value="${code}" ${current.refereeLevel === code ? "selected" : ""}>${escapeHtml(
        REFEREE_LEVEL_LABELS[code]
      )}</option>`
    ).join("");
    const seriesCheckboxes = PREFERRED_SERIES_PRESETS.map((series) => {
      const checked = current.preferredSeries.includes(series) ? "checked" : "";
      return `
      <label>
        <input type="checkbox" class="ibis-pref-series-cb" value="${escapeHtml(series)}" ${checked} />
        <span>${escapeHtml(series)}</span>
      </label>
    `;
    }).join("");
    body.innerHTML = `
    <div class="ibis-form-grid">
      <div>
        <label class="ibis-label" for="ibis-set-refnum">Domarnummer</label>
        <input id="ibis-set-refnum" class="ibis-input" type="text" placeholder="t.ex. 12345" value="${escapeHtml(
      current.refereeNumber
    )}" />
      </div>
      <div>
        <label class="ibis-label" for="ibis-set-tax">Skattesats f\xF6r restskatt (%)</label>
        <input id="ibis-set-tax" class="ibis-input" type="number" min="0" max="65" step="0.5" value="${current.taxRatePercent}" />
      </div>

      <div>
        <label class="ibis-label" for="ibis-set-col-first">Fast domarkollega \u2014 F\xF6rnamn</label>
        <input id="ibis-set-col-first" class="ibis-input" type="text" placeholder="t.ex. John" value="${escapeHtml(
      current.regularColleague.firstName
    )}" />
      </div>
      <div>
        <label class="ibis-label" for="ibis-set-col-last">Fast domarkollega \u2014 Efternamn</label>
        <input id="ibis-set-col-last" class="ibis-input" type="text" placeholder="t.ex. Doe" value="${escapeHtml(
      current.regularColleague.lastName
    )}" />
      </div>

      <div class="ibis-form-full">
        <label class="ibis-label" for="ibis-set-home">Hemadress (f\xF6r avst\xE5nd och restid via OpenStreetMap)</label>
        <div style="display:flex;gap:8px;">
          <input id="ibis-set-home" class="ibis-input" type="text" placeholder="t.ex. Exempelgatan 1, Stockholm" value="${escapeHtml(
      current.homeAddress
    )}" />
          <button type="button" class="ibis-btn" id="ibis-geocode-home-btn">${iconSvg(
      "navigation",
      "",
      14
    )} Sl\xE5 upp</button>
        </div>
        <div id="ibis-home-geo-status" class="ibis-geocode-status">
          ${resolvedHomeCoords ? `Sparad position: ${escapeHtml(
      resolvedHomeCoords.displayName || current.homeAddress
    )} (${resolvedHomeCoords.lat.toFixed(4)}, ${resolvedHomeCoords.lon.toFixed(4)})` : 'Ingen hemkoordinat sparad \xE4nnu. Klicka "Sl\xE5 upp" eller spara f\xF6r att geokoda.'}
        </div>
      </div>

      <div class="ibis-form-full">
        <label class="ibis-label" for="ibis-set-level">Din domarniv\xE5</label>
        <select id="ibis-set-level" class="ibis-input">${levelOptions}</select>
      </div>

      <div>
        <label class="ibis-label" for="ibis-set-transport">Standardf\xE4rdmedel</label>
        <select id="ibis-set-transport" class="ibis-input">
          <option value="car" ${current.defaultTransportMode === "car" ? "selected" : ""}>Bil (${current.carMileageRatePerMil} kr/mil)</option>
          <option value="transit" ${current.defaultTransportMode === "transit" ? "selected" : ""}>Kollektivt (${current.transitTicketPrice * 2} kr t/r)</option>
          <option value="bike" ${current.defaultTransportMode === "bike" ? "selected" : ""}>Cykel (0 kr ers\xE4ttning)</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div>
          <label class="ibis-label" for="ibis-set-mil-rate">Bil (kr/mil)</label>
          <input id="ibis-set-mil-rate" class="ibis-input" type="number" min="0" max="100" step="0.5" value="${current.carMileageRatePerMil}" />
        </div>
        <div>
          <label class="ibis-label" for="ibis-set-ticket">SL-biljett (kr)</label>
          <input id="ibis-set-ticket" class="ibis-input" type="number" min="0" max="200" step="1" value="${current.transitTicketPrice}" />
        </div>
      </div>

      <div class="ibis-form-full">
        <label class="ibis-label">\xD6nskade serier (prioriteras i matchf\xF6rslag)</label>
        <div class="ibis-series-checks">${seriesCheckboxes}</div>
      </div>
    </div>
  `;
    modal.style.display = "flex";
    const geoBtn = doc.getElementById("ibis-geocode-home-btn");
    const homeInput = doc.getElementById("ibis-set-home");
    const geoStatus = doc.getElementById("ibis-home-geo-status");
    const runGeocode = async () => {
      const query = homeInput?.value.trim() || "";
      if (!query) {
        resolvedHomeCoords = null;
        if (geoStatus) geoStatus.textContent = "Ingen adress angiven.";
        return null;
      }
      if (geoBtn) {
        geoBtn.disabled = true;
        geoBtn.innerHTML = `${iconSvg("loader-2", "ibis-spin", 14)} S\xF6ker...`;
      }
      if (geoStatus) geoStatus.textContent = "Sl\xE5r upp koordinater via OpenStreetMap Nominatim...";
      const coords = await geocodeAddress(query);
      if (geoBtn) {
        geoBtn.disabled = false;
        geoBtn.innerHTML = `${iconSvg("navigation", "", 14)} Sl\xE5 upp`;
      }
      if (coords) {
        resolvedHomeCoords = coords;
        if (geoStatus) {
          geoStatus.textContent = `Hittad: ${coords.displayName || query} (${coords.lat.toFixed(
            4
          )}, ${coords.lon.toFixed(4)})`;
        }
      } else if (geoStatus) {
        geoStatus.textContent = "Kunde inte hitta adressen \u2014 prova att l\xE4gga till ort eller kommun.";
      }
      return coords;
    };
    geoBtn?.addEventListener("click", () => {
      void runGeocode();
    });
    const cleanup = () => {
      modal.style.display = "none";
      saveBtn.removeEventListener("click", handleSave);
      cancelBtn.removeEventListener("click", handleClose);
      closeBtn.removeEventListener("click", handleClose);
      modal.removeEventListener("click", handleOverlay);
      doc.removeEventListener("keydown", handleKey);
    };
    const handleSave = async () => {
      const refNum = doc.getElementById("ibis-set-refnum")?.value.trim() || "";
      const firstName = doc.getElementById("ibis-set-col-first")?.value.trim() || "";
      const lastName = doc.getElementById("ibis-set-col-last")?.value.trim() || "";
      const homeAddress = homeInput?.value.trim() || "";
      const refereeLevel = doc.getElementById("ibis-set-level")?.value || "K3";
      const taxRaw = parseFloat(
        doc.getElementById("ibis-set-tax")?.value || "32"
      );
      const taxRatePercent = Number.isFinite(taxRaw) ? Math.min(65, Math.max(0, taxRaw)) : 32;
      const preferredSeries = Array.from(
        body.querySelectorAll(".ibis-pref-series-cb:checked")
      ).map((cb) => cb.value);
      if (homeAddress && homeAddress !== current.homeAddress && (!resolvedHomeCoords || resolvedHomeCoords === current.homeCoords)) {
        saveBtn.disabled = true;
        saveBtn.textContent = "Sparar & sl\xE5r upp adress...";
        await runGeocode();
        saveBtn.disabled = false;
        saveBtn.textContent = "Spara inst\xE4llningar";
      } else if (!homeAddress) {
        resolvedHomeCoords = null;
      }
      const defaultTransportMode = doc.getElementById("ibis-set-transport")?.value || "car";
      const milRaw = parseFloat(
        doc.getElementById("ibis-set-mil-rate")?.value || "25"
      );
      const carMileageRatePerMil = Number.isFinite(milRaw) && milRaw >= 0 ? milRaw : 25;
      const ticketRaw = parseFloat(
        doc.getElementById("ibis-set-ticket")?.value || "43"
      );
      const transitTicketPrice = Number.isFinite(ticketRaw) && ticketRaw >= 0 ? ticketRaw : 43;
      const updated = {
        refereeNumber: refNum,
        regularColleague: { firstName, lastName },
        homeAddress,
        homeCoords: resolvedHomeCoords,
        refereeLevel,
        preferredSeries,
        taxRatePercent,
        defaultTransportMode,
        carMileageRatePerMil,
        transitTicketPrice,
        githubRepo: current.githubRepo || ""
      };
      await saveSettings(updated);
      cleanup();
      onSaved(updated);
    };
    const handleClose = () => cleanup();
    const handleOverlay = (e) => {
      if (e.target === modal) cleanup();
    };
    const handleKey = (e) => {
      if (e.key === "Escape") cleanup();
    };
    saveBtn.addEventListener("click", handleSave);
    cancelBtn.addEventListener("click", handleClose);
    closeBtn.addEventListener("click", handleClose);
    modal.addEventListener("click", handleOverlay);
    doc.addEventListener("keydown", handleKey);
  }

  // src/extension/features/taxCalculator.ts
  function parseSummaryTable(doc) {
    const form = doc.getElementById("ersattning-form");
    const table = form?.querySelector("table");
    if (!table) return null;
    const periodTitle = form?.querySelector(".card.mt-2 .card-header h6")?.textContent?.trim() || "Ers\xE4ttningar";
    const lines = [];
    table.querySelectorAll("tbody tr").forEach((tr) => {
      const cells = tr.querySelectorAll("td");
      if (cells.length < 3) return;
      const rawLabel = cells[0].textContent || "";
      const indent = rawLabel.includes("Varav");
      lines.push({
        label: rawLabel.replace(/\u00a0/g, " ").trim(),
        paid: parseSwedishMoney(cells[1].textContent || "0"),
        submitted: parseSwedishMoney(cells[2].textContent || "0"),
        indent
      });
    });
    let taxablePaid = 0;
    let taxableSubmitted = 0;
    let taxFreePaid = 0;
    let taxFreeSubmitted = 0;
    table.querySelectorAll("tfoot tr").forEach((tr) => {
      const cells = tr.querySelectorAll("th, td");
      if (cells.length < 3) return;
      const label = (cells[0].textContent || "").toLowerCase();
      const paid = parseSwedishMoney(cells[1].textContent || "0");
      const submitted = parseSwedishMoney(cells[2].textContent || "0");
      if (label.includes("skattepliktigt")) {
        taxablePaid = paid;
        taxableSubmitted = submitted;
      } else if (label.includes("skattefritt")) {
        taxFreePaid = paid;
        taxFreeSubmitted = submitted;
      }
    });
    return {
      periodTitle,
      lines,
      taxablePaid,
      taxableSubmitted,
      taxFreePaid,
      taxFreeSubmitted
    };
  }
  async function renderTaxCalculator(doc) {
    const summaryData = parseSummaryTable(doc);
    if (!summaryData) return;
    const form = doc.getElementById("ersattning-form");
    if (!form) return;
    const settings = await getSettings();
    const prefs = await getUiPrefs();
    let container = doc.getElementById("ibis-tax-calculator");
    if (!container) {
      container = doc.createElement("div");
      container.id = "ibis-tax-calculator";
      form.insertAdjacentElement("afterend", container);
    }
    let taxRate = settings.taxRatePercent;
    let includeSubmitted = prefs.taxIncludeSubmitted;
    const draw = () => {
      if (!container) return;
      const taxableBase = summaryData.taxablePaid + (includeSubmitted ? summaryData.taxableSubmitted : 0);
      const taxFreeBase = summaryData.taxFreePaid + (includeSubmitted ? summaryData.taxFreeSubmitted : 0);
      const totalGross = taxableBase + taxFreeBase;
      const taxReserve = taxableBase * (taxRate / 100);
      const netAfterTax = taxableBase - taxReserve + taxFreeBase;
      const hasSubmittedAmounts = summaryData.taxableSubmitted > 0 || summaryData.taxFreeSubmitted > 0;
      container.innerHTML = `
      <div class="ibis-tax-header">
        <div>
          <h5>${iconSvg("calculator", "", 18)} Skattekalkylator \u2014 Restskatt</h5>
          <div style="font-size:0.78rem;color:#64748B;margin-top:2px;">
            ${escapeHtml(summaryData.periodTitle)} \xB7 Skiljer p\xE5 skattepliktigt arvode och skattefri kostnads-/milers\xE4ttning
          </div>
        </div>
        <div class="ibis-tax-controls">
          <div class="ibis-segmented" role="group" aria-label="Urval f\xF6r skatteber\xE4kning">
            <button type="button" data-tax-mode="paid" class="${!includeSubmitted ? "active" : ""}">
              Endast Utbetalt
            </button>
            <button type="button" data-tax-mode="both" class="${includeSubmitted ? "active" : ""}">
              Inkludera Inskickat${hasSubmittedAmounts ? "" : " (0 kr)"}
            </button>
          </div>
          <label class="ibis-tax-rate-inline">
            <span>Skattesats:</span>
            <input type="number" id="ibis-tax-rate-input" min="0" max="65" step="0.5" value="${taxRate}" />
            <span>%</span>
          </label>
        </div>
      </div>

      <div class="ibis-tax-grid">
        <div class="ibis-tax-kpi">
          <div class="ibis-tax-kpi-label">Skattepliktigt underlag</div>
          <div class="ibis-tax-kpi-val">${formatSwedishMoney(taxableBase)}</div>
          <div class="ibis-tax-kpi-sub">Arvoden &amp; skattepliktig reseers\xE4ttning</div>
        </div>
        <div class="ibis-tax-kpi">
          <div class="ibis-tax-kpi-label">L\xE4gg undan f\xF6r restskatt (${taxRate}%)</div>
          <div class="ibis-tax-kpi-val tax-reserve">${formatSwedishMoney(taxReserve)}</div>
          <div class="ibis-tax-kpi-sub">Ber\xE4knat p\xE5 skattepliktig del</div>
        </div>
        <div class="ibis-tax-kpi">
          <div class="ibis-tax-kpi-label">Skattefri ers\xE4ttning (0% skatt)</div>
          <div class="ibis-tax-kpi-val tax-free">${formatSwedishMoney(taxFreeBase)}</div>
          <div class="ibis-tax-kpi-sub">Skattefri milers\xE4ttning &amp; kostnadsutl\xE4gg</div>
        </div>
        <div class="ibis-tax-kpi">
          <div class="ibis-tax-kpi-label">Ber\xE4knat netto kvar</div>
          <div class="ibis-tax-kpi-val">${formatSwedishMoney(netAfterTax)}</div>
          <div class="ibis-tax-kpi-sub">Efter avsatt skatt + skattefri del</div>
        </div>
      </div>

      <div class="ibis-tax-footnote">
        <span>Total bruttoers\xE4ttning (${includeSubmitted ? "Utbetalt + Inskickat" : "Utbetalt"}): <strong style="font-family:var(--ibis-font-mono);color:#0F172A;">${formatSwedishMoney(totalGross)}</strong></span>
        <span>Skattesatsen synkas automatiskt med din sparade profil.</span>
      </div>
    `;
      container.querySelectorAll("[data-tax-mode]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          includeSubmitted = btn.dataset.taxMode === "both";
          await saveUiPrefs({ taxIncludeSubmitted: includeSubmitted });
          draw();
        });
      });
      const rateInput = container.querySelector("#ibis-tax-rate-input");
      rateInput?.addEventListener("change", async () => {
        const val = parseFloat(rateInput.value);
        if (Number.isFinite(val)) {
          taxRate = Math.min(65, Math.max(0, val));
          const cur = await getSettings();
          await saveSettings({ ...cur, taxRatePercent: taxRate });
          draw();
        }
      });
    };
    draw();
  }

  // src/extension/legacyModals.ts
  function calculateMileageCompensation(container) {
    const tripsInput = container.querySelector("#AntalResor");
    const numberOfTrips = parseInt(tripsInput?.value || "0", 10) || 0;
    container.querySelectorAll("[id^='resaContainer']").forEach((resaContainer, i) => {
      if (i < numberOfTrips) {
        let totalMiles = 0;
        let totalCompensation = 0;
        let taxFreeCompensation = 0;
        const mileageRate = parseFloat(
          container.querySelector(`[name='Resor[${i}].MilersattningPerMil']`)?.value.replace(",", ".") || "0"
        );
        const homeTripMiles = parseFloat(
          container.querySelector(`[name='Resor[${i}].MilHemresa']`)?.value.replace(",", ".") || "0"
        );
        const isHomeTripTaxFree = Boolean(
          container.querySelector(
            `[name='Resor[${i}].MilersattningHemresaSkattefri']`
          )?.checked
        );
        resaContainer.querySelectorAll("[id^='domaruppdragContainer'] [data-domaruppdrag-index]").forEach((assignmentContainer) => {
          const x = assignmentContainer.dataset.domaruppdragIndex;
          const miles = parseFloat(
            container.querySelector(`[name='Resor[${i}].Domaruppdrag[${x}].Mil']`)?.value.replace(",", ".") || "0"
          );
          const isTaxFree = Boolean(
            container.querySelector(
              `[name='Resor[${i}].Domaruppdrag[${x}].MilersattningArSkattefri']`
            )?.checked
          );
          totalMiles += miles;
          const compensation = miles * mileageRate;
          totalCompensation += compensation;
          if (isTaxFree) {
            taxFreeCompensation += Math.min(mileageRate, 25) * miles;
          }
        });
        if (homeTripMiles > 0) {
          totalMiles += homeTripMiles;
          totalCompensation += homeTripMiles * mileageRate;
          if (isHomeTripTaxFree) {
            taxFreeCompensation += Math.min(mileageRate, 25) * homeTripMiles;
          }
        }
        const totalMilesField = container.querySelector(
          `[name='Resor[${i}].MilTotalt']`
        );
        const totalCompensationField = container.querySelector(
          `[name='Resor[${i}].MilersattningTotalt']`
        );
        const taxFreeField = container.querySelector(
          `[name='Resor[${i}].MilersattningSkattefri']`
        );
        if (totalMilesField) totalMilesField.value = totalMiles.toFixed(2).replace(".", ",");
        if (totalCompensationField)
          totalCompensationField.value = totalCompensation.toFixed(2).replace(".", ",");
        if (taxFreeField) taxFreeField.value = taxFreeCompensation.toFixed(2).replace(".", ",");
      }
    });
  }
  function calculateSummaries(container) {
    let totalAssignmentIncome = 0;
    let totalMiles = 0;
    let totalTravelExpense = 0;
    let totalTaxFreeTravelExpense = 0;
    let totalTravelTimeIncome = 0;
    let totalCostExpenses = 0;
    const tripsInput = container.querySelector("#AntalResor");
    const numberOfTrips = parseInt(tripsInput?.value || "0", 10) || 0;
    container.querySelectorAll("[id^='resaContainer']").forEach((_, i) => {
      if (i < numberOfTrips) {
        totalMiles += parseFloat(
          container.querySelector(`[name='Resor[${i}].MilTotalt']`)?.value.replace(",", ".") || "0"
        );
        totalTravelExpense += parseFloat(
          container.querySelector(`[name='Resor[${i}].MilersattningTotalt']`)?.value.replace(",", ".") || "0"
        );
        totalTaxFreeTravelExpense += parseFloat(
          container.querySelector(`[name='Resor[${i}].MilersattningSkattefri']`)?.value.replace(",", ".") || "0"
        );
        totalTravelTimeIncome += parseFloat(
          container.querySelector(`[name='Resor[${i}].RestidsersattningTotalt']`)?.value.replace(",", ".") || "0"
        );
        [
          "Pavgift",
          "Taxi",
          "Drivmedel",
          "Hyrbil",
          "ForloradArbetsfortjanst",
          "OvrigtTotalt",
          "Kollektivtrafik"
        ].forEach((field) => {
          totalCostExpenses += parseFloat(
            container.querySelector(`[name='Resor[${i}].${field}']`)?.value.replace(",", ".") || "0"
          );
        });
        container.querySelectorAll(`[name^='Resor[${i}].Domaruppdrag']`).forEach((__, x) => {
          totalAssignmentIncome += parseFloat(
            container.querySelector(`[name='Resor[${i}].Domaruppdrag[${x}].Arvode']`)?.value.replace(",", ".") || "0"
          );
          totalTravelTimeIncome += parseFloat(
            container.querySelector(`[name='Resor[${i}].Domaruppdrag[${x}].Restidsersattning']`)?.value.replace(",", ".") || "0"
          );
          totalCostExpenses += parseFloat(
            container.querySelector(`[name='Resor[${i}].Domaruppdrag[${x}].OvrigaTillagg']`)?.value.replace(",", ".") || "0"
          );
        });
        let travelTotal = 0;
        [
          "MilersattningTotalt",
          "RestidsersattningTotalt",
          "Pavgift",
          "Taxi",
          "Drivmedel",
          "Hyrbil",
          "ForloradArbetsfortjanst",
          "Logi",
          "OvrigtTotalt",
          "Kollektivtrafik"
        ].forEach((field) => {
          travelTotal += parseFloat(
            container.querySelector(`[name='Resor[${i}].${field}']`)?.value.replace(",", ".") || "0"
          );
        });
        container.querySelectorAll(`[name^='Resor[${i}].Domaruppdrag']`).forEach((__, x) => {
          travelTotal += parseFloat(
            container.querySelector(`[name='Resor[${i}].Domaruppdrag[${x}].Arvode']`)?.value.replace(",", ".") || "0"
          );
        });
        const travelTotalSpan = container.querySelector(`#Resor\\[${i}\\]\\.SummaTotalt`);
        if (travelTotalSpan) travelTotalSpan.innerText = travelTotal.toFixed(2).replace(".", ",");
      }
    });
    container.querySelectorAll("[name^='Domaruppdrag']:not([name*='Resor'])").forEach((_, x) => {
      totalAssignmentIncome += parseFloat(
        container.querySelector(`[name='Domaruppdrag[${x}].Arvode']`)?.value.replace(",", ".") || "0"
      );
      totalTravelTimeIncome += parseFloat(
        container.querySelector(`[name='Domaruppdrag[${x}].Restidsersattning']`)?.value.replace(",", ".") || "0"
      );
      totalCostExpenses += parseFloat(
        container.querySelector(`[name='Domaruppdrag[${x}].OvrigaTillagg']`)?.value.replace(",", ".") || "0"
      );
    });
    const setText = (selector, val) => {
      const el = container.querySelector(selector);
      if (el) el.innerText = val.toFixed(2).replace(".", ",");
    };
    setText("#SumAssignmentIncome", totalAssignmentIncome);
    setText("#SumTravelLength", totalMiles);
    setText("#SumTravelExpenseIncome", totalTravelExpense);
    setText("#SumTravelExpenseIncomeTaxfree", totalTaxFreeTravelExpense);
    setText("#SumTravelTimeIncome", totalTravelTimeIncome);
    setText("#SumCostExpenses", totalCostExpenses);
    setText(
      "#SummaTotalt",
      totalAssignmentIncome + totalTravelExpense + totalTravelTimeIncome + totalCostExpenses
    );
  }
  async function handleProtocolApproval(doc, originalButton) {
    const modal = doc.getElementById("enhancer-protocol-modal");
    const modalBody = doc.getElementById("enhancer-protocol-modal-body");
    const submitBtn = doc.getElementById("enhancer-protocol-submit");
    const closeBtn = doc.getElementById("enhancer-protocol-close");
    const cancelBtn = doc.getElementById("enhancer-protocol-cancel");
    if (!modal || !modalBody || !submitBtn || !closeBtn || !cancelBtn) return;
    modal.style.display = "flex";
    modalBody.innerHTML = `<div class="text-center p-5">${iconSvg("loader-2", "ibis-spin", 36)}</div>`;
    submitBtn.disabled = true;
    try {
      const url = originalButton.href;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const htmlText = await response.text();
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(htmlText, "text/html");
      const summaryCard = parsedDoc.querySelector(".card-item_match");
      const infoAlert = parsedDoc.querySelector(".alert-info");
      const eventCards = parsedDoc.querySelectorAll(".card-item-matchevent");
      let summaryHtml = "";
      if (summaryCard) summaryHtml += summaryCard.outerHTML;
      if (infoAlert) summaryHtml += infoAlert.outerHTML;
      let eventsHtml = "";
      if (eventCards.length > 0) {
        eventCards.forEach((card) => {
          eventsHtml += card.outerHTML;
        });
      } else {
        eventsHtml = '<div class="alert alert-secondary">Inga h\xE4ndelser har rapporterats f\xF6r denna match.</div>';
      }
      if (!summaryHtml) {
        throw new Error("Match summary could not be found on the page.");
      }
      modalBody.innerHTML = `
      <div class="protocol-layout">
        <div class="protocol-summary-col">${summaryHtml}</div>
        <div class="protocol-events-col">${eventsHtml}</div>
      </div>
    `;
      const approvalForm = parsedDoc.querySelector("#ApproveMatchProtocol form");
      if (!approvalForm) throw new Error("Could not find approval form in fetched page.");
      const token = approvalForm.querySelector('input[name="__RequestVerificationToken"]')?.value;
      const matchId = approvalForm.querySelector('input[name="matchId"]')?.value;
      const lagpersonId = approvalForm.querySelector('input[name="lagpersonId"]')?.value;
      const formAction = approvalForm.action;
      if (!token || !formAction || !matchId) {
        throw new Error("Could not extract token, action, or matchId from approval form.");
      }
      submitBtn.dataset.token = token;
      submitBtn.dataset.action = formAction;
      submitBtn.dataset.matchId = matchId;
      submitBtn.dataset.lagpersonId = lagpersonId || "0";
      submitBtn.disabled = false;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      modalBody.innerHTML = `<div class="alert alert-danger">Kunde inte ladda protokollet. F\xF6rs\xF6k igen eller \xF6ppna l\xE4nken i en ny flik.<br><small>${escapeHtml(msg)}</small></div>`;
      submitBtn.disabled = true;
    }
    const cleanup = () => {
      modal.style.display = "none";
      submitBtn.removeEventListener("click", handleSubmit);
      closeBtn.removeEventListener("click", handleCancel);
      cancelBtn.removeEventListener("click", handleCancel);
      modal.removeEventListener("click", handleOverlayClick);
      doc.removeEventListener("keydown", handleKeydown);
    };
    const handleSubmit = async () => {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `${iconSvg("loader-2", "ibis-spin icon-left", 14)} Godk\xE4nner...`;
      try {
        const formData = new FormData();
        formData.append("__RequestVerificationToken", submitBtn.dataset.token || "");
        formData.append("matchId", submitBtn.dataset.matchId || "");
        formData.append("lagpersonId", submitBtn.dataset.lagpersonId || "0");
        const submitResponse = await fetch(submitBtn.dataset.action || "", {
          method: "POST",
          body: formData
        });
        if (submitResponse.ok) {
          cleanup();
          originalButton.textContent = "Godk\xE4nd";
          originalButton.classList.remove("btn-danger", "enhancer-protocol-btn");
          originalButton.classList.add("btn-secondary", "disabled");
          originalButton.removeAttribute("href");
        } else {
          throw new Error(`Submission failed. Status: ${submitResponse.status}`);
        }
      } catch {
        submitBtn.textContent = "Fel!";
        setTimeout(() => {
          submitBtn.innerHTML = "Godk\xE4nn matchprotokoll";
          submitBtn.disabled = false;
        }, 2e3);
      }
    };
    const handleCancel = () => cleanup();
    const handleOverlayClick = (e) => {
      if (e.target === modal) handleCancel();
    };
    const handleKeydown = (e) => {
      if (e.key === "Escape") handleCancel();
    };
    submitBtn.addEventListener("click", handleSubmit);
    closeBtn.addEventListener("click", handleCancel);
    cancelBtn.addEventListener("click", handleCancel);
    modal.addEventListener("click", handleOverlayClick);
    doc.addEventListener("keydown", handleKeydown);
  }
  async function handleCompensationRequest(doc, originalButton) {
    const modal = doc.getElementById("enhancer-compensation-modal");
    const modalBody = doc.getElementById("enhancer-compensation-modal-body");
    const saveBtn = doc.getElementById("enhancer-compensation-save");
    const submitBtn = doc.getElementById("enhancer-compensation-submit");
    const closeBtn = doc.getElementById("enhancer-compensation-close");
    const cancelBtn = doc.getElementById("enhancer-compensation-cancel");
    if (!modal || !modalBody || !saveBtn || !submitBtn || !closeBtn || !cancelBtn) return;
    modal.style.display = "flex";
    modalBody.innerHTML = `<div class="text-center p-5">${iconSvg("loader-2", "ibis-spin", 36)}</div>`;
    submitBtn.disabled = true;
    saveBtn.disabled = true;
    const attachBehaviors = (container) => {
      container.querySelectorAll('[data-toggle="collapse"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const targetSelector = btn.dataset.target;
          const targetElement = targetSelector ? container.querySelector(targetSelector) : null;
          if (targetElement) targetElement.classList.toggle("show");
        });
      });
      const calculateAll = () => {
        calculateMileageCompensation(container);
        calculateSummaries(container);
      };
      container.querySelectorAll("input[name^='Resor'], input[name^='Domaruppdrag']").forEach((input) => {
        input.addEventListener("input", calculateAll);
        input.addEventListener("change", calculateAll);
      });
      calculateAll();
    };
    const cleanup = () => {
      modal.style.display = "none";
      saveBtn.removeEventListener("click", handleSave);
      submitBtn.removeEventListener("click", handleSubmit);
      closeBtn.removeEventListener("click", handleCancel);
      cancelBtn.removeEventListener("click", handleCancel);
      modal.removeEventListener("click", handleOverlayClick);
      doc.removeEventListener("keydown", handleKeydown);
    };
    const attachPartialSaveHandler = (formElement) => {
      if (!formElement) return;
      formElement.addEventListener("click", async (e) => {
        const target = e.target.closest(
          'button[type="submit"][name="action"]'
        );
        if (target && (target.value.startsWith("saveTime-") || target.value.startsWith("delete-"))) {
          e.preventDefault();
          e.stopPropagation();
          target.disabled = true;
          target.innerHTML = `${iconSvg("loader-2", "ibis-spin icon-left", 14)} Bearbetar...`;
          await handleFormSubmit(target.value, true);
        }
      });
    };
    const handleFormSubmit = async (action, isPartialSave = false) => {
      const form = modalBody.querySelector("#enhancer-compensation-form");
      if (!form) return;
      if (!isPartialSave) {
        submitBtn.disabled = true;
        saveBtn.disabled = true;
        const buttonToUpdate = action === "submitForm" ? submitBtn : saveBtn;
        buttonToUpdate.innerHTML = `${iconSvg("loader-2", "ibis-spin icon-left", 14)} ${action === "submitForm" ? "Skickar..." : "Sparar..."}`;
      }
      try {
        const formData = new FormData(form);
        formData.append("action", action);
        const submitResponse = await fetch("/Domarersattning/DailyCompilation", {
          method: "POST",
          body: formData
        });
        if (submitResponse.ok) {
          if (isPartialSave) {
            const htmlText = await submitResponse.text();
            const parser = new DOMParser();
            const parsedDoc = parser.parseFromString(htmlText, "text/html");
            const formContent = parsedDoc.querySelector(
              'form.form-default[action="/Domarersattning/DailyCompilation"]'
            );
            if (formContent) {
              const origBtns = formContent.querySelector(
                'button[name="action"][value="submitForm"]'
              )?.parentElement;
              if (origBtns?.classList.contains("form-row")) origBtns.remove();
              const formWrapper = doc.createElement("div");
              while (formContent.firstChild) formWrapper.appendChild(formContent.firstChild);
              modalBody.innerHTML = `<form id="enhancer-compensation-form">${formWrapper.innerHTML}</form>`;
              const newForm = modalBody.querySelector("#enhancer-compensation-form");
              newForm?.addEventListener("click", (e) => e.stopPropagation());
              attachPartialSaveHandler(newForm);
              attachBehaviors(modalBody);
              void reconcileFeesFromDom(modalBody);
            }
          } else if (action === "submitForm") {
            cleanup();
            const textSpan = doc.createElement("span");
            textSpan.className = "action-text-state";
            textSpan.textContent = "Beg\xE4rd";
            originalButton.replaceWith(textSpan);
          } else {
            cleanup();
            originalButton.textContent = "Sparad";
          }
        } else {
          throw new Error(`Submission failed. Status: ${submitResponse.status}`);
        }
      } catch {
        const errorButtons = modal.querySelectorAll(
          '.enhancer-modal-buttons button, button[type="submit"][name="action"]'
        );
        errorButtons.forEach((btn) => {
          const origText = btn.dataset.originalText || (btn.id === "enhancer-compensation-submit" ? "Skicka in" : "Spara");
          btn.innerHTML = "Fel!";
          setTimeout(() => {
            btn.innerHTML = origText;
            btn.disabled = false;
          }, 2e3);
        });
      }
    };
    try {
      const response = await fetch(originalButton.href);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const htmlText = await response.text();
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(htmlText, "text/html");
      const formContent = parsedDoc.querySelector(
        'form.form-default[action="/Domarersattning/DailyCompilation"]'
      );
      if (!formContent) throw new Error("Could not find compensation form in fetched page.");
      const origBtns = formContent.querySelector(
        'button[name="action"][value="submitForm"]'
      )?.parentElement;
      if (origBtns?.classList.contains("form-row")) origBtns.remove();
      const formWrapper = doc.createElement("div");
      while (formContent.firstChild) formWrapper.appendChild(formContent.firstChild);
      modalBody.innerHTML = `<form id="enhancer-compensation-form">${formWrapper.innerHTML}</form>`;
      const form = modalBody.querySelector("#enhancer-compensation-form");
      if (!form) throw new Error("Could not create form in modal.");
      form.addEventListener("click", (e) => e.stopPropagation());
      attachBehaviors(modalBody);
      attachPartialSaveHandler(form);
      void reconcileFeesFromDom(modalBody);
      submitBtn.disabled = false;
      saveBtn.disabled = false;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      modalBody.innerHTML = `<div class="alert alert-danger">Kunde inte ladda ers\xE4ttningsformul\xE4ret. F\xF6rs\xF6k igen eller \xF6ppna l\xE4nken i en ny flik.<br><small>${escapeHtml(msg)}</small></div>`;
      submitBtn.disabled = true;
      saveBtn.disabled = true;
    }
    const handleSave = () => handleFormSubmit("saveForm");
    const handleSubmit = () => handleFormSubmit("submitForm");
    const handleCancel = () => cleanup();
    const handleOverlayClick = (e) => {
      if (e.target === modal) handleCancel();
    };
    const handleKeydown = (e) => {
      if (e.key === "Escape") handleCancel();
    };
    saveBtn.addEventListener("click", handleSave);
    submitBtn.addEventListener("click", handleSubmit);
    closeBtn.addEventListener("click", handleCancel);
    cancelBtn.addEventListener("click", handleCancel);
    modal.addEventListener("click", handleOverlayClick);
    doc.addEventListener("keydown", handleKeydown);
  }
  function promptForComment(doc) {
    return new Promise((resolve, reject) => {
      const modal = doc.getElementById("enhancer-comment-modal");
      const textarea = doc.getElementById("enhancer-comment-textarea");
      const submitBtn = doc.getElementById("enhancer-comment-submit");
      const cancelBtn = doc.getElementById("enhancer-comment-cancel");
      if (!modal || !textarea || !submitBtn || !cancelBtn) {
        reject(new Error("Comment modal missing."));
        return;
      }
      textarea.value = "";
      modal.style.display = "flex";
      textarea.focus();
      const cleanup = () => {
        modal.style.display = "none";
        submitBtn.removeEventListener("click", handleSubmit);
        cancelBtn.removeEventListener("click", handleCancel);
        modal.removeEventListener("click", handleOverlayClick);
        doc.removeEventListener("keydown", handleKeydown);
      };
      const handleSubmit = () => {
        cleanup();
        resolve(textarea.value);
      };
      const handleCancel = () => {
        cleanup();
        reject(new Error("User cancelled."));
      };
      const handleOverlayClick = (e) => {
        if (e.target === modal) handleCancel();
      };
      const handleKeydown = (e) => {
        if (e.key === "Escape") handleCancel();
      };
      submitBtn.addEventListener("click", handleSubmit);
      cancelBtn.addEventListener("click", handleCancel);
      modal.addEventListener("click", handleOverlayClick);
      doc.addEventListener("keydown", handleKeydown);
    });
  }
  async function submitInterestDirectly(win, buttonEl, comment = "", sandboxMode = false) {
    const originalText = buttonEl.textContent || "Ans\xF6k";
    buttonEl.textContent = "Anm\xE4ler...";
    buttonEl.style.pointerEvents = "none";
    if (sandboxMode) {
      await new Promise((r) => setTimeout(r, 350));
      const idMatch = buttonEl.getAttribute("href")?.match(/\/(\d+)$/);
      buttonEl.textContent = "Avanm\xE4l";
      buttonEl.classList.remove("btn-success", "enhancer-interest-btn");
      buttonEl.classList.add("btn-danger", "enhancer-cancel-btn");
      buttonEl.dataset.assignmentId = idMatch?.[1] || "demo";
      buttonEl.style.pointerEvents = "";
      return;
    }
    try {
      const confirmationPageUrl = buttonEl.href || new URL(`/Domare/Interest/${buttonEl.dataset.assignmentId}`, win.location.origin).href;
      const response = await fetch(confirmationPageUrl);
      if (!response.ok) throw new Error(`Could not fetch confirmation page. Status: ${response.status}`);
      const htmlText = await response.text();
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(htmlText, "text/html");
      const token = parsedDoc.querySelector('input[name="__RequestVerificationToken"]')?.value;
      const assignmentId = parsedDoc.querySelector("#Assignment_DomaruppdragID")?.value;
      const refereeId = parsedDoc.querySelector("#Assignment_DomareID")?.value;
      if (!token || !assignmentId) throw new Error("Could not find necessary form data.");
      const formData = new FormData();
      formData.append("__RequestVerificationToken", token);
      formData.append("Assignment.DomaruppdragID", assignmentId);
      formData.append("Assignment.DomareID", refereeId || "0");
      formData.append("Kommentar", comment);
      const submitUrl = new URL("/Domare/SubmitInterest", win.location.origin).href;
      const submitResponse = await fetch(submitUrl, { method: "POST", body: formData });
      if (submitResponse.ok && submitResponse.redirected) {
        buttonEl.textContent = "Avanm\xE4l";
        buttonEl.classList.remove("btn-success", "enhancer-interest-btn");
        buttonEl.classList.add("btn-danger", "enhancer-cancel-btn");
        buttonEl.dataset.assignmentId = assignmentId;
        buttonEl.style.pointerEvents = "";
      } else {
        throw new Error(`Submission failed. Status: ${submitResponse.status}`);
      }
    } catch {
      buttonEl.textContent = "Fel - F\xF6rs\xF6k igen";
      setTimeout(() => {
        buttonEl.textContent = originalText;
        buttonEl.style.pointerEvents = "";
      }, 3e3);
    }
  }
  async function cancelInterestDirectly(win, buttonEl, sandboxMode = false) {
    const originalText = buttonEl.textContent || "Avanm\xE4l";
    const assignmentId = buttonEl.dataset.assignmentId;
    if (!assignmentId) return;
    buttonEl.textContent = "Avanm\xE4ler...";
    buttonEl.style.pointerEvents = "none";
    if (sandboxMode) {
      await new Promise((r) => setTimeout(r, 300));
      buttonEl.textContent = "Ans\xF6k";
      buttonEl.classList.remove("btn-danger", "enhancer-cancel-btn");
      buttonEl.classList.add("btn-success", "enhancer-interest-btn");
      delete buttonEl.dataset.assignmentId;
      buttonEl.style.pointerEvents = "";
      return;
    }
    try {
      const confirmationPageUrl = new URL(`/Domare/Interest/${assignmentId}`, win.location.origin).href;
      const response = await fetch(confirmationPageUrl);
      if (!response.ok) throw new Error(`Could not fetch page to get token. Status: ${response.status}`);
      const htmlText = await response.text();
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(htmlText, "text/html");
      const token = parsedDoc.querySelector('input[name="__RequestVerificationToken"]')?.value;
      if (!token) throw new Error("Could not find security token to cancel interest.");
      const formData = new FormData();
      formData.append("__RequestVerificationToken", token);
      formData.append("Assignment.DomaruppdragID", assignmentId);
      formData.append("Assignment.DomareID", "0");
      const cancelUrl = new URL("/Domare/CancelInterest", win.location.origin).href;
      const cancelResponse = await fetch(cancelUrl, { method: "POST", body: formData });
      if (cancelResponse.ok && cancelResponse.redirected) {
        buttonEl.textContent = "Ans\xF6k";
        buttonEl.classList.remove("btn-danger", "enhancer-cancel-btn");
        buttonEl.classList.add("btn-success", "enhancer-interest-btn");
        delete buttonEl.dataset.assignmentId;
        buttonEl.style.pointerEvents = "";
      } else {
        throw new Error(`Cancellation failed. Status: ${cancelResponse.status}`);
      }
    } catch {
      buttonEl.textContent = "Fel - F\xF6rs\xF6k igen";
      setTimeout(() => {
        buttonEl.textContent = originalText;
        buttonEl.style.pointerEvents = "";
      }, 3e3);
    }
  }
  function promptForWithdrawalComment(doc) {
    return new Promise((resolve, reject) => {
      const modal = doc.getElementById("enhancer-withdraw-modal");
      const textarea = doc.getElementById("enhancer-withdraw-textarea");
      const submitBtn = doc.getElementById("enhancer-withdraw-submit");
      const cancelBtn = doc.getElementById("enhancer-withdraw-cancel");
      if (!modal || !textarea || !submitBtn || !cancelBtn) {
        reject(new Error("Withdraw modal missing."));
        return;
      }
      textarea.value = "";
      submitBtn.disabled = true;
      modal.style.display = "flex";
      textarea.focus();
      const checkText = () => {
        submitBtn.disabled = textarea.value.trim() === "";
      };
      textarea.addEventListener("input", checkText);
      const cleanup = () => {
        modal.style.display = "none";
        textarea.removeEventListener("input", checkText);
        submitBtn.removeEventListener("click", handleSubmit);
        cancelBtn.removeEventListener("click", handleCancel);
        modal.removeEventListener("click", handleOverlayClick);
        doc.removeEventListener("keydown", handleKeydown);
      };
      const handleSubmit = () => {
        cleanup();
        resolve(textarea.value);
      };
      const handleCancel = () => {
        cleanup();
        reject(new Error("User cancelled withdrawal."));
      };
      const handleOverlayClick = (e) => {
        if (e.target === modal) handleCancel();
      };
      const handleKeydown = (e) => {
        if (e.key === "Escape") handleCancel();
      };
      submitBtn.addEventListener("click", handleSubmit);
      cancelBtn.addEventListener("click", handleCancel);
      modal.addEventListener("click", handleOverlayClick);
      doc.addEventListener("keydown", handleKeydown);
    });
  }
  async function withdrawFromGame(win, buttonEl, comment, sandboxMode = false) {
    const originalText = buttonEl.textContent || "\xC5terbud";
    buttonEl.textContent = "L\xE4mnar \xE5terbud...";
    buttonEl.style.pointerEvents = "none";
    if (sandboxMode) {
      await new Promise((r) => setTimeout(r, 350));
      buttonEl.textContent = "\xC5terbud l\xE4mnat";
      buttonEl.classList.remove("btn-danger", "btn-info", "enhancer-withdraw-btn", "card-action-btn");
      buttonEl.classList.add("btn-secondary", "disabled");
      buttonEl.removeAttribute("href");
      return;
    }
    try {
      const response = await fetch(buttonEl.href);
      if (!response.ok) throw new Error(`Could not fetch retreat page. Status: ${response.status}`);
      const htmlText = await response.text();
      const parser = new DOMParser();
      const parsedDoc = parser.parseFromString(htmlText, "text/html");
      const token = parsedDoc.querySelector('input[name="__RequestVerificationToken"]')?.value;
      const assignmentId = parsedDoc.querySelector("#Assignment_DomaruppdragID")?.value;
      const refereeId = parsedDoc.querySelector("#Assignment_DomareID")?.value;
      if (!token || !assignmentId || !refereeId) {
        throw new Error("Could not find form data on retreat page.");
      }
      const formData = new FormData();
      formData.append("__RequestVerificationToken", token);
      formData.append("Assignment.DomaruppdragID", assignmentId);
      formData.append("Assignment.DomareID", refereeId);
      formData.append("Kommentar", comment);
      const submitUrl = new URL("/Domare/SaveRetreat", win.location.origin).href;
      const submitResponse = await fetch(submitUrl, { method: "POST", body: formData });
      if (submitResponse.ok) {
        buttonEl.textContent = "\xC5terbud l\xE4mnat";
        buttonEl.classList.remove("btn-danger", "btn-info", "enhancer-withdraw-btn", "card-action-btn");
        buttonEl.classList.add("btn-secondary", "disabled");
        buttonEl.removeAttribute("href");
        setTimeout(() => buttonEl.closest(".assignment.card")?.classList.add("enhancer-hidden"), 1e3);
      } else {
        throw new Error(`Withdrawal failed. Status: ${submitResponse.status}`);
      }
    } catch {
      buttonEl.textContent = "Fel - F\xF6rs\xF6k igen";
      setTimeout(() => {
        buttonEl.textContent = originalText;
        buttonEl.style.pointerEvents = "";
      }, 3e3);
    }
  }
  function copyGamesAsTextHelper(cards) {
    let textString = "";
    Array.from(cards).forEach((card) => {
      const homeTeam = card.dataset.hometeamDisplay || card.dataset.hometeam || "Ok\xE4nt";
      const awayTeam = card.dataset.awayteamDisplay || card.dataset.awayteam || "Ok\xE4nt";
      const series = card.dataset.seriesDisplay || "Ok\xE4nd serie";
      const arena = card.dataset.arenaDisplay || "Ok\xE4nd hall";
      const colleague = card.dataset.colleagueDisplay || "Ej tilldelad";
      let dateTimeString = "Ok\xE4nt datum";
      const timestamp = parseInt(card.dataset.gameTimestamp || "0", 10);
      if (timestamp) {
        const gameDate = new Date(timestamp);
        dateTimeString = gameDate.toLocaleString("sv-SE", {
          weekday: "long",
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit"
        }).replace(" ", ", kl. ");
      }
      let levelText = "Beh\xF6righet: N/A";
      const level = getRefereeLevel(series);
      if (level) {
        levelText = `Beh\xF6righet: ${level.base}`;
        if (level.conditional) {
          levelText += ` (eller ${level.conditional}* med DKs godk\xE4nnande)`;
        }
      }
      textString += `${homeTeam} \u2013 ${awayTeam}
${series}
${levelText}
Datum: ${dateTimeString}
Hall: ${arena}
Kollega: ${colleague}

`;
    });
    return textString.trim();
  }
  async function copySelectedGames(doc, btn) {
    const originalText = btn.textContent || "Kopiera uppdrag";
    const cards = doc.querySelectorAll(".assignment.card.card-selected");
    if (cards.length === 0) return;
    btn.textContent = "Kopierar...";
    btn.disabled = true;
    const textString = copyGamesAsTextHelper(cards);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textString);
      } else {
        const ta = doc.createElement("textarea");
        ta.value = textString;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        doc.execCommand("copy");
        ta.remove();
      }
      btn.textContent = "Kopierat till urklipp!";
    } catch {
      btn.textContent = "Misslyckades";
    } finally {
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 1800);
    }
  }

  // src/extension/styles.ts
  var ENHANCER_CSS = `
:root {
  --ibis-canvas: #F8FAFC;
  --ibis-surface: #FFFFFF;
  --ibis-surface-subtle: #F1F5F9;
  --ibis-border: #E2E8F0;
  --ibis-ink: #0F172A;
  --ibis-muted: #64748B;
  --ibis-accent: #0B57D0;
  --ibis-accent-soft: #EFF6FF;
  --ibis-amber: #B45309;
  --ibis-amber-bg: #FFFBEB;
  --ibis-amber-border: #FCD34D;
  --ibis-green: #15803D;
  --ibis-green-bg: #F0FDF4;
  --ibis-red: #DC2626;
  --ibis-red-bg: #FEF2F2;
  --ibis-radius-lg: 14px;
  --ibis-radius-md: 10px;
  --ibis-radius-sm: 6px;
  --ibis-font-display: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --ibis-font-body: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --ibis-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

body.ibis-enhanced {
  background-color: var(--ibis-canvas) !important;
  font-family: var(--ibis-font-body) !important;
  color: var(--ibis-ink) !important;
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}

body.ibis-enhanced h1,
body.ibis-enhanced h2,
body.ibis-enhanced h3,
body.ibis-enhanced h4,
body.ibis-enhanced h5,
body.ibis-enhanced h6 {
  font-family: var(--ibis-font-display) !important;
  font-weight: 700 !important;
  letter-spacing: -0.02em;
  color: var(--ibis-ink);
}

/* Fix: D\xF6lj bara ev. gammal feedback-banner, ALDRIG loggan & hamburgermenyn */
.header-login .bg-feedback {
  display: none !important;
}

.enhancer-hidden,
.layout-list .assignment.card.enhancer-hidden,
.ibis-native-hidden {
  display: none !important;
}

.layout-container.collapsed {
  display: none !important;
}

body.enhancer-wide-mode .container,
body.enhancer-wide-mode .container-sm,
body.enhancer-wide-mode .container-md,
body.enhancer-wide-mode .container-lg,
body.enhancer-wide-mode .container-xl {
  max-width: 1320px !important;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

/* --- Inline SVG icons --- */
.ibis-icon {
  display: inline-block;
  vertical-align: -0.15em;
  flex-shrink: 0;
}
.icon-left { margin-right: 6px; }
.icon-right { margin-left: 4px; }
@keyframes ibis-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.ibis-spin { animation: ibis-spin 1s linear infinite; }

/* --- Toppnavigering --- */
.enhancer-main-nav {
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-lg);
  margin-bottom: 1.25rem;
}
.enhancer-primary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--ibis-border);
  flex-wrap: wrap;
}
.enhancer-primary-nav {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}
.enhancer-primary-nav .nav-link {
  padding: 0.45rem 0.9rem;
  font-family: var(--ibis-font-display);
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--ibis-muted);
  border-radius: var(--ibis-radius-sm);
  text-decoration: none;
  white-space: nowrap;
  transition: color 150ms ease, background-color 150ms ease;
}
.enhancer-primary-nav .nav-link:hover {
  color: var(--ibis-ink);
  background: var(--ibis-surface-subtle);
}
.enhancer-primary-nav .nav-link.active {
  color: var(--ibis-accent);
  background: var(--ibis-accent-soft);
}

.ibis-nav-profile-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border-radius: var(--ibis-radius-sm);
  border: 1px solid var(--ibis-border);
  background: var(--ibis-surface);
  color: var(--ibis-ink);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.ibis-nav-profile-btn:hover {
  border-color: var(--ibis-accent);
  background: var(--ibis-accent-soft);
  color: var(--ibis-accent);
}
.ibis-nav-meta {
  font-family: var(--ibis-font-mono);
  font-size: 0.78rem;
  color: var(--ibis-muted);
}

.enhancer-secondary-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.55rem 1rem;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.enhancer-secondary-links {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}
.enhancer-secondary-links .nav-link {
  padding: 0.4rem 0.85rem;
  color: var(--ibis-muted);
  border-radius: var(--ibis-radius-sm);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.enhancer-secondary-links .nav-link:hover {
  background: var(--ibis-surface-subtle);
  color: var(--ibis-ink);
}
.enhancer-secondary-links .nav-link.active {
  background: var(--ibis-ink);
  color: #FFFFFF;
}

/* --- Kontrollpanel --- */
#schedule-enhancer-controls {
  border: 1px solid var(--ibis-border) !important;
  border-radius: var(--ibis-radius-lg) !important;
  background: var(--ibis-surface) !important;
  box-shadow: none !important;
  margin-bottom: 1.25rem;
  overflow: visible !important;
}
#enhancer-controls-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid var(--ibis-border);
  user-select: none;
}
#enhancer-controls-header .header-left {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}
#enhancer-controls-header h5 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
}
#enhancer-controls-toggle {
  transition: transform 0.2s ease;
  color: var(--ibis-muted);
}
#enhancer-controls-toggle.collapsed {
  transform: rotate(-90deg);
}
#enhancer-controls-body {
  padding: 1.15rem 1.25rem;
}

.ibis-controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 0.9rem;
  margin-bottom: 0.95rem;
}

.ibis-label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ibis-muted);
  margin-bottom: 0.35rem;
}

.ibis-input,
#schedule-enhancer-controls .form-control {
  border-radius: var(--ibis-radius-sm) !important;
  background-color: var(--ibis-surface) !important;
  border: 1px solid var(--ibis-border) !important;
  padding: 0.52rem 0.75rem !important;
  font-size: 0.88rem;
  color: var(--ibis-ink);
  width: 100%;
  box-sizing: border-box;
}
.ibis-input:focus,
#schedule-enhancer-controls .form-control:focus {
  outline: none;
  border-color: var(--ibis-accent) !important;
  box-shadow: 0 0 0 3px rgba(11, 87, 208, 0.12) !important;
}

.search-wrapper {
  position: relative;
  width: 100%;
}
.search-wrapper .ibis-icon-search {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ibis-muted);
  pointer-events: none;
}
#gameFilterInput {
  padding-left: 34px !important;
}

/* Autocomplete */
.ibis-autocomplete-wrap {
  position: relative;
}
.ibis-autocomplete-list {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 950;
  margin: 0;
  padding: 4px;
  list-style: none;
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-md);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
  max-height: 260px;
  overflow-y: auto;
}
.ibis-ac-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
}
.ibis-ac-item:hover,
.ibis-ac-item.active {
  background: var(--ibis-surface-subtle);
}
.ibis-ac-cat {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--ibis-muted);
  min-width: 68px;
}
.ibis-ac-val mark {
  background: #FEF08A;
  color: var(--ibis-ink);
  padding: 0 1px;
  border-radius: 2px;
}

/* Filter-taggar (interaktiva borttagbara filterknappar) */
.filter-pill,
.avoid-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  margin: 3px 4px 3px 0;
  border: 1px solid transparent;
}
.filter-pill {
  background: var(--ibis-ink);
  color: #FFFFFF;
}
.avoid-pill {
  background: var(--ibis-red-bg);
  color: var(--ibis-red);
  border-color: #FECACA;
}
.pill-category {
  opacity: 0.75;
  font-size: 0.7rem;
}

/* Segmented controls & knappar */
.ibis-segmented {
  display: inline-flex;
  background: var(--ibis-surface-subtle);
  padding: 3px;
  border-radius: var(--ibis-radius-sm);
  gap: 2px;
}
.ibis-segmented button {
  border: none;
  background: transparent;
  color: var(--ibis-muted);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.38rem 0.75rem;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.ibis-segmented button:hover {
  color: var(--ibis-ink);
}
.ibis-segmented button.active {
  background: var(--ibis-surface);
  color: var(--ibis-ink);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.ibis-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0.45rem 0.9rem;
  border-radius: var(--ibis-radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid var(--ibis-border);
  background: var(--ibis-surface);
  color: var(--ibis-ink);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 150ms ease, border-color 150ms ease;
}
.ibis-btn:hover {
  background: var(--ibis-surface-subtle);
}
.ibis-btn-primary {
  background: var(--ibis-accent);
  border-color: var(--ibis-accent);
  color: #FFFFFF !important;
}
.ibis-btn-primary:hover {
  background: #0946A8;
  border-color: #0946A8;
}
.ibis-btn-success {
  background: var(--ibis-green);
  border-color: var(--ibis-green);
  color: #FFFFFF !important;
}
.ibis-btn-danger {
  background: var(--ibis-red);
  border-color: var(--ibis-red);
  color: #FFFFFF !important;
}

.ibis-toolbar-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--ibis-border);
}

/* Dropdown */
.nav-dropdown {
  position: relative;
  display: inline-block;
}
.nav-dropdown-content {
  display: none;
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-md);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
  z-index: 900;
  min-width: 180px;
  padding: 4px;
}
.nav-dropdown-content.show {
  display: block;
}
.nav-dropdown-item {
  display: block;
  padding: 0.48rem 0.75rem;
  color: var(--ibis-ink);
  border-radius: 6px;
  font-size: 0.84rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}
.nav-dropdown-item:hover {
  background: var(--ibis-surface-subtle);
}

/* --- Sektioner, veckor & dagar --- */
.enhancer-section {
  margin-bottom: 1.75rem;
}
.enhancer-section .section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 0.85rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--ibis-border);
  gap: 0.75rem;
  flex-wrap: wrap;
}
.enhancer-section .section-header small {
  font-family: var(--ibis-font-mono);
  font-size: 0.85rem;
  color: var(--ibis-muted);
  font-weight: 500;
}
.enhancer-section .section-controls {
  display: flex;
  gap: 0.4rem;
}

.week-header {
  font-size: 1rem;
  font-weight: 700;
  color: var(--ibis-ink);
  margin: 1.5rem 0 0.65rem 0;
}
.day-header {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--ibis-muted);
  text-transform: capitalize;
  margin: 0.9rem 0 0.45rem 0.25rem;
}

/* --- Listvy (fixade kolumner inkl. kryssruta, avst\xE5nd, betyg & knappar) --- */
#enhancer-list-header {
  display: none;
}
.layout-list #enhancer-list-header {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.6rem 1rem;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--ibis-muted);
  border-bottom: 1px solid var(--ibis-border);
  background: var(--ibis-surface-subtle);
  border-radius: var(--ibis-radius-md) var(--ibis-radius-md) 0 0;
}

.layout-list .assignment.card {
  position: relative;
  display: flex !important;
  flex-direction: row !important;
  align-items: stretch;
  border: 1px solid var(--ibis-border) !important;
  border-radius: var(--ibis-radius-md) !important;
  background: var(--ibis-surface) !important;
  margin-bottom: 6px !important;
  box-shadow: none !important;
  transition: border-color 150ms ease, background-color 150ms ease;
}
.layout-list .assignment.card:hover {
  border-color: #CBD5E1 !important;
  z-index: 4;
}
.layout-list .card-body {
  padding: 0 !important;
  display: flex;
  flex-grow: 1;
}
.layout-list .card-item-content {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.72rem 1rem;
  flex-grow: 1;
  width: 100%;
  box-sizing: border-box;
}
.layout-list .card-item-metas,
#enhancer-list-header .card-item-metas,
.layout-list hr {
  display: none !important;
}

.layout-list .enhancer-time-info,
#enhancer-list-header .time-info {
  flex: 0 0 58px;
  font-family: var(--ibis-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ibis-ink);
}
.layout-list .enhancer-time-info .ibis-icon-clock {
  display: none;
}

.layout-list .teams-wrapper,
#enhancer-list-header .teams-wrapper {
  flex: 1.5 1 230px;
  min-width: 190px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.layout-list .team-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.layout-list .card-item-title {
  padding: 0 !important;
  margin: 0 !important;
  font-size: 0.88rem !important;
  font-weight: 600 !important;
  line-height: 1.3;
  color: var(--ibis-ink);
}

.layout-list .badge-column,
#enhancer-list-header .badge-column {
  flex: 0 0 74px;
  display: flex;
  align-items: center;
  gap: 3px;
}

.layout-list .series-desc,
#enhancer-list-header .series-desc {
  flex: 1.1 1 165px;
  margin: 0 !important;
  padding: 0 !important;
  font-size: 0.82rem;
  color: var(--ibis-muted);
}

.layout-list .arena-desc,
#enhancer-list-header .arena-desc {
  flex: 1 1 160px;
  margin: 0 !important;
  padding: 0 !important;
  font-size: 0.82rem;
  color: var(--ibis-ink);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ibis-distance-meta {
  font-family: var(--ibis-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.74rem;
  color: var(--ibis-muted);
}

.layout-list .colleague-desc,
#enhancer-list-header .colleague-desc {
  flex: 0.9 1 145px;
  margin: 0 !important;
  padding: 0 !important;
  font-size: 0.82rem;
  color: var(--ibis-muted);
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.layout-list .details-column,
#enhancer-list-header .details-column {
  flex: 0 0 36px;
  text-align: center;
}
.layout-list .spots-desc,
#enhancer-list-header .spots-desc {
  flex: 0 0 54px;
  text-align: center;
  font-size: 0.78rem;
  color: var(--ibis-muted);
}
.layout-list .list-view-actions-placeholder,
#enhancer-list-header .list-view-actions-placeholder {
  flex: 0 0 170px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}
.layout-list .card-item-desc > .ibis-icon-trophy,
.layout-list .card-item-desc > .ibis-icon-map-pin,
.layout-list .card-item-desc > .ibis-icon-users {
  display: none;
}

.details-link {
  color: var(--ibis-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 5px;
}
.details-link:hover {
  color: var(--ibis-accent);
  background: var(--ibis-accent-soft);
}

/* Niv\xE5-markering */
.referee-level-badge-wrapper {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}
.referee-level-badge {
  display: inline-block;
  padding: 2px 6px;
  font-family: var(--ibis-font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: #FFFFFF !important;
  border-radius: 4px;
}
.referee-level-badge.conditional {
  opacity: 0.72;
}

/* --- FUNKTION 2: Highlighting av fast domarkollega --- */
.assignment.card.ibis-colleague-highlight {
  background-color: var(--ibis-amber-bg) !important;
  border-color: var(--ibis-amber-border) !important;
  box-shadow: inset 0 0 0 1px rgba(217, 119, 6, 0.25) !important;
}
.schedule-table tr.ibis-colleague-highlight td {
  background-color: var(--ibis-amber-bg) !important;
}
.ibis-colleague-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--ibis-amber);
}

/* --- Block-gruppering (subtil ytkontrast, inga tjocka v\xE4nsterkanter) --- */
.block-color-a.is-block-item {
  background-color: #F8FBFF !important;
  border-color: #BFDBFE !important;
}
.block-color-b.is-block-item {
  background-color: #F5F9FF !important;
  border-color: #93C5FD !important;
}
.layout-list .is-block-item:not(.is-block-last) {
  border-bottom-left-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
  margin-bottom: 0 !important;
  border-bottom-style: dashed !important;
}
.layout-list .is-block-item:not(.is-block-first) {
  border-top-left-radius: 0 !important;
  border-top-right-radius: 0 !important;
  border-top: none !important;
}
.ibis-block-tag {
  font-family: var(--ibis-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--ibis-accent);
}

.avoid-referee {
  opacity: 0.42 !important;
  filter: grayscale(85%);
}
.avoid-referee:hover {
  opacity: 1 !important;
  filter: none;
}
.card.card-selected,
tr.card-selected td {
  box-shadow: inset 0 0 0 2px var(--ibis-accent) !important;
}
.action-text-state {
  font-size: 0.78rem;
  color: var(--ibis-muted);
  font-weight: 600;
}

/* --- FUNKTION 3: Betygssystem (Tumme upp / Tumme ner + kommentar) --- */
.ibis-rating-controls {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 4px;
}
.ibis-rate-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: #94A3B8;
  cursor: pointer;
  padding: 0;
  transition: color 120ms ease, background-color 120ms ease, border-color 120ms ease;
}
.ibis-rate-btn:hover {
  background: var(--ibis-surface-subtle);
  color: var(--ibis-ink);
}
.ibis-rate-btn.active-up {
  background: var(--ibis-green-bg);
  color: var(--ibis-green);
  border-color: #BBF7D0;
}
.ibis-rate-btn.active-down {
  background: var(--ibis-red-bg);
  color: var(--ibis-red);
  border-color: #FECACA;
}

.ibis-rating-indicator {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: default;
  vertical-align: middle;
}
.ibis-rating-indicator.vote-up {
  color: var(--ibis-green);
}
.ibis-rating-indicator.vote-down {
  color: var(--ibis-red);
}
.ibis-rating-tooltip {
  display: none;
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  min-width: 200px;
  max-width: 280px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--ibis-ink);
  color: #FFFFFF;
  font-size: 0.76rem;
  font-weight: 400;
  line-height: 1.4;
  z-index: 1200;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.22);
  pointer-events: none;
  white-space: normal;
}
.ibis-rating-indicator:hover .ibis-rating-tooltip {
  display: block;
}

/* --- FUNKTION 4: Smart matchf\xF6rslag & Dag-optimerare --- */
#ibis-day-optimizer {
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-lg);
  margin-bottom: 1.25rem;
  overflow: hidden;
}
.ibis-opt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem 1.25rem;
  border-bottom: 1px solid var(--ibis-border);
  flex-wrap: wrap;
}
.ibis-opt-title {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}
.ibis-opt-title h5 {
  margin: 0;
  font-size: 0.98rem;
}
.ibis-opt-subtitle {
  font-size: 0.8rem;
  color: var(--ibis-muted);
  margin: 2px 0 0 0;
}
.ibis-opt-days {
  display: flex;
  gap: 0.4rem;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid var(--ibis-border);
  background: var(--ibis-canvas);
  overflow-x: auto;
}
.ibis-day-tab {
  border: 1px solid var(--ibis-border);
  background: var(--ibis-surface);
  color: var(--ibis-ink);
  padding: 0.45rem 0.8rem;
  border-radius: var(--ibis-radius-sm);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ibis-day-tab.active {
  background: var(--ibis-accent);
  border-color: var(--ibis-accent);
  color: #FFFFFF;
}
.ibis-day-tab .tab-meta {
  font-family: var(--ibis-font-mono);
  font-size: 0.73rem;
  opacity: 0.8;
}
.ibis-opt-body {
  padding: 1rem 1.25rem;
}
.ibis-opt-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}
.ibis-opt-metrics {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  font-size: 0.82rem;
  color: var(--ibis-muted);
}
.ibis-opt-metrics strong {
  font-family: var(--ibis-font-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ibis-ink);
}
.ibis-opt-blocks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 0.75rem;
}
.ibis-opt-block-card {
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-md);
  padding: 0.85rem 1rem;
  background: var(--ibis-surface);
}
.ibis-opt-block-card.recommended {
  border-color: var(--ibis-accent);
  background: #FAFCFF;
}
.ibis-opt-block-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.ibis-opt-block-venue {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--ibis-ink);
}
.ibis-opt-block-type {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--ibis-green);
}
.ibis-opt-block-type.single {
  color: var(--ibis-muted);
}
.ibis-opt-game-list {
  list-style: none;
  margin: 0.45rem 0;
  padding: 0;
  border-top: 1px solid var(--ibis-border);
}
.ibis-opt-game-list li {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.4rem 0;
  font-size: 0.81rem;
  border-bottom: 1px solid #F1F5F9;
}
.ibis-opt-game-time {
  font-family: var(--ibis-font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--ibis-accent);
  flex-shrink: 0;
}
.ibis-opt-reasons {
  font-size: 0.76rem;
  color: var(--ibis-muted);
  margin-top: 0.45rem;
}

/* --- FUNKTION 5: Skattekalkylator p\xE5 Summering --- */
#ibis-tax-calculator {
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-lg);
  margin-top: 1.25rem;
  overflow: hidden;
}
.ibis-tax-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid var(--ibis-border);
  flex-wrap: wrap;
}
.ibis-tax-header h5 {
  margin: 0;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.ibis-tax-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.ibis-tax-rate-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--ibis-muted);
}
.ibis-tax-rate-inline input {
  width: 68px;
  padding: 0.3rem 0.5rem;
  border: 1px solid var(--ibis-border);
  border-radius: 6px;
  font-family: var(--ibis-font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  text-align: right;
  color: var(--ibis-ink);
}
.ibis-tax-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--ibis-border);
}
.ibis-tax-kpi {
  padding: 1.1rem 1.25rem;
  border-right: 1px solid var(--ibis-border);
}
.ibis-tax-kpi:last-child {
  border-right: none;
}
.ibis-tax-kpi-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--ibis-muted);
  margin-bottom: 0.3rem;
}
.ibis-tax-kpi-val {
  font-family: var(--ibis-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 1.32rem;
  font-weight: 700;
  color: var(--ibis-ink);
}
.ibis-tax-kpi-val.tax-reserve {
  color: var(--ibis-red);
}
.ibis-tax-kpi-val.tax-free {
  color: var(--ibis-green);
}
.ibis-tax-kpi-sub {
  font-size: 0.74rem;
  color: var(--ibis-muted);
  margin-top: 0.2rem;
}
.ibis-tax-footnote {
  padding: 0.8rem 1.25rem;
  font-size: 0.8rem;
  color: var(--ibis-muted);
  background: var(--ibis-canvas);
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

/* --- Tabellvy --- */
#schedule-table-container {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: var(--ibis-radius-md);
}
.schedule-table {
  width: 100%;
  background: var(--ibis-surface);
  border-radius: var(--ibis-radius-md);
  border: 1px solid var(--ibis-border);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  font-size: 0.84rem;
}
.schedule-table thead th {
  background: var(--ibis-surface-subtle);
  color: var(--ibis-muted);
  font-weight: 700;
  font-size: 0.74rem;
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid var(--ibis-border);
  text-align: left;
}
.schedule-table td {
  padding: 0.65rem 0.75rem;
  border-top: 1px solid #F1F5F9;
  vertical-align: middle;
}
.table-date-divider td,
.table-week-divider td {
  font-weight: 700;
  background: var(--ibis-canvas);
  color: var(--ibis-ink);
  font-size: 0.8rem;
  padding: 0.5rem 0.75rem !important;
  text-transform: capitalize;
}
.print-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-md);
  margin-bottom: 0.85rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* --- Modaler (Protokoll, Ers\xE4ttning, Inst\xE4llningar, Betyg, Kommentar, \xC5terbud) --- */
.enhancer-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  z-index: 99999 !important;
  display: none;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}
.enhancer-modal-content {
  background: var(--ibis-surface);
  padding: 1.35rem 1.5rem;
  border-radius: var(--ibis-radius-lg);
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--ibis-border);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.2);
}
.enhancer-modal-content.wide {
  max-width: 780px;
}
.enhancer-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--ibis-border);
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
}
.enhancer-modal-header h5 {
  margin: 0;
  font-size: 1.05rem;
}
.enhancer-modal-body-scroll {
  overflow-y: auto;
  padding-right: 4px;
}
.enhancer-modal-footer,
.enhancer-modal-buttons {
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--ibis-border);
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
.ibis-modal-close {
  border: none;
  background: transparent;
  color: var(--ibis-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
}
.ibis-modal-close:hover {
  background: var(--ibis-surface-subtle);
  color: var(--ibis-ink);
}

/* Inst\xE4llningsformul\xE4r */
.ibis-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}
.ibis-form-full {
  grid-column: 1 / -1;
}
.ibis-series-checks {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 6px;
  max-height: 150px;
  overflow-y: auto;
  padding: 8px;
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-sm);
  background: var(--ibis-canvas);
}
.ibis-series-checks label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  margin: 0;
  cursor: pointer;
}
.ibis-geocode-status {
  font-size: 0.78rem;
  margin-top: 4px;
  color: var(--ibis-muted);
}

/* Dot nav */
#enhancer-dot-nav {
  position: fixed;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  z-index: 800;
  display: none;
}
#enhancer-dot-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
#enhancer-dot-nav a {
  display: block;
  width: 8px;
  height: 8px;
  background: #CBD5E1;
  border-radius: 50%;
  position: relative;
  transition: transform 150ms ease, background-color 150ms ease;
}
#enhancer-dot-nav li.active a,
#enhancer-dot-nav a:hover {
  background: var(--ibis-accent);
  transform: scale(1.4);
}
#enhancer-dot-nav a::before {
  content: attr(data-tooltip);
  position: absolute;
  top: 50%;
  right: 100%;
  transform: translateY(-50%);
  margin-right: 12px;
  background: var(--ibis-ink);
  color: #FFFFFF;
  padding: 3px 8px;
  border-radius: 5px;
  white-space: nowrap;
  font-size: 0.72rem;
  opacity: 0;
  pointer-events: none;
}
#enhancer-dot-nav a:hover::before {
  opacity: 1;
}

/* Utskrift */
.print-only-header { display: none; }
#enhancer-print-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: #FFFFFF;
  z-index: 9998;
  overflow-y: auto;
  padding: 1rem;
}
body.is-printing-overlay > *:not(#enhancer-print-overlay) {
  display: none !important;
}
body.is-printing-overlay #enhancer-print-overlay {
  display: block !important;
}
@media print {
  body > *:not(#enhancer-print-overlay) { display: none !important; }
  #enhancer-print-overlay { display: block !important; position: static; padding: 0; }
  #enhancer-print-overlay .print-header,
  #enhancer-print-overlay .actions-col,
  #enhancer-print-overlay .spots-col { display: none; }
}

/* Protokoll-layout (desktop 2 kolumner, mobil 1 kolumn) */
.protocol-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

/* Touch-optimering p\xE5 interaktiva kontroller */
.ibis-btn,
.ibis-rate-btn,
.ibis-fee-btn,
.ibis-day-tab,
.ibis-segmented button,
.ibis-nav-profile-btn,
.enhancer-primary-nav .nav-link,
.enhancer-secondary-links .nav-link {
  touch-action: manipulation;
}

.ibis-rating-indicator:focus-within .ibis-rating-tooltip,
.ibis-rating-indicator:active .ibis-rating-tooltip {
  display: block;
}

/* Responsivitet (surfplatta & mobiltelefon) */
@media (max-width: 1100px) {
  #enhancer-dot-nav { display: none !important; }
  .ibis-tax-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  body.ibis-enhanced {
    overflow-x: hidden;
  }
  body.ibis-enhanced .container,
  body.enhancer-wide-mode .container,
  body.enhancer-wide-mode .container-sm,
  body.enhancer-wide-mode .container-md,
  body.enhancer-wide-mode .container-lg,
  body.enhancer-wide-mode .container-xl {
    padding-left: 0.65rem !important;
    padding-right: 0.65rem !important;
    max-width: 100% !important;
  }

  /* Toppnavigering anpassad f\xF6r mobil */
  .enhancer-main-nav {
    border-radius: var(--ibis-radius-md);
    margin-bottom: 0.9rem;
  }
  .enhancer-primary-row {
    padding: 0.6rem 0.75rem;
    gap: 0.55rem;
    flex-direction: column;
    align-items: stretch;
  }
  .enhancer-primary-nav {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .enhancer-primary-nav::-webkit-scrollbar,
  .enhancer-secondary-links::-webkit-scrollbar,
  .ibis-opt-days::-webkit-scrollbar {
    display: none;
  }
  .enhancer-primary-nav .nav-link {
    min-height: 38px;
    display: inline-flex;
    align-items: center;
    padding: 0.45rem 0.8rem;
  }
  .ibis-nav-profile-btn {
    width: 100%;
    justify-content: center;
    min-height: 40px;
  }
  .ibis-nav-meta {
    display: block;
    width: 100%;
    font-size: 0.74rem;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .enhancer-secondary-nav {
    padding: 0.5rem 0.75rem;
  }
  .enhancer-secondary-links {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    width: 100%;
    gap: 0.35rem;
  }
  .enhancer-secondary-links .nav-link {
    min-height: 36px;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  /* Kontrollpanel & inputs (16px f\xF6rhindrar mobil auto-zoom) */
  #enhancer-controls-header {
    padding: 0.75rem 0.9rem;
  }
  #enhancer-controls-body {
    padding: 0.85rem 0.9rem;
  }
  .ibis-controls-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
  .ibis-input,
  #schedule-enhancer-controls .form-control,
  .enhancer-modal-content input[type="text"],
  .enhancer-modal-content input[type="number"],
  .enhancer-modal-content select,
  .enhancer-modal-content textarea,
  .ibis-tax-rate-inline input {
    font-size: 16px !important;
    min-height: 40px;
  }
  #width-toggle-btn {
    display: none !important;
  }
  .ibis-toolbar-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 0.65rem;
  }
  .ibis-toolbar-footer > * {
    width: 100%;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  .ibis-segmented {
    width: 100%;
    display: flex;
  }
  .ibis-segmented button {
    flex: 1 1 auto;
    justify-content: center;
    min-height: 38px;
    padding: 0.4rem 0.5rem;
  }
  .ibis-btn {
    min-height: 38px;
  }

  /* Sektioner */
  .enhancer-section .section-header {
    font-size: 1.08rem;
    gap: 0.5rem;
  }
  .enhancer-section .section-controls {
    width: 100%;
    flex-wrap: wrap;
  }
  .enhancer-section .section-controls .ibis-btn {
    flex: 1 1 auto;
  }

  /* Matchkort i mobilvy */
  .layout-list #enhancer-list-header { display: none !important; }
  .layout-list .card-item-content {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.5rem !important;
    padding: 0.8rem 0.85rem !important;
  }
  .layout-list .card-item-content > * {
    flex: 1 1 auto !important;
    width: 100% !important;
    min-width: 0 !important;
    text-align: left !important;
  }
  .layout-list .enhancer-time-info {
    font-size: 0.92rem;
    color: var(--ibis-accent);
  }
  .layout-list .card-item-title {
    font-size: 0.94rem !important;
  }
  .layout-list .badge-column {
    flex-wrap: wrap;
    gap: 6px;
  }
  .layout-list .spots-desc,
  .layout-list .details-column {
    text-align: left !important;
  }
  .layout-list .list-view-actions-placeholder {
    justify-content: flex-start;
    flex-wrap: wrap;
    gap: 6px;
    padding-top: 0.55rem;
    margin-top: 0.15rem;
    border-top: 1px solid var(--ibis-border);
  }
  .layout-list .list-view-actions-placeholder .btn,
  .layout-list .list-view-actions-placeholder .ibis-btn {
    min-height: 38px;
    padding: 0.42rem 0.78rem;
  }

  /* Touch-v\xE4nliga betygsknappar & arvodesknappar */
  .ibis-rate-btn {
    width: 34px;
    height: 34px;
  }
  .ibis-fee-btn {
    min-height: 30px;
    padding: 4px 9px;
    font-size: 0.78rem;
  }
  .ibis-travel-strip {
    font-size: 0.74rem;
    margin-top: 4px;
  }
  .ibis-travel-modes {
    gap: 4px 10px;
  }
  .ibis-rating-tooltip {
    max-width: min(260px, 80vw);
  }

  /* Tabellvy scrollar sidledes p\xE5 mobil */
  .schedule-table {
    min-width: 760px;
  }

  /* Dag-optimerare p\xE5 mobil */
  .ibis-opt-header {
    padding: 0.8rem 0.9rem;
    gap: 0.6rem;
  }
  .ibis-opt-mode-bar {
    padding: 0.65rem 0.9rem;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .ibis-opt-mode-switch {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr);
    width: 100%;
  }
  .ibis-opt-mode-switch button {
    flex-direction: column;
    gap: 1px;
    padding: 0.45rem 0.25rem;
    font-size: 0.76rem;
    line-height: 1.25;
  }
  .ibis-opt-mode-switch .ibis-mode-rate {
    margin-left: 0;
    font-size: 0.66rem;
  }
  .ibis-opt-days {
    padding: 0.65rem 0.9rem;
  }
  .ibis-day-tab {
    min-height: 38px;
    flex-shrink: 0;
  }
  .ibis-opt-body {
    padding: 0.85rem 0.9rem;
  }
  .ibis-opt-summary {
    flex-direction: column;
    align-items: stretch;
    gap: 0.65rem;
  }
  .ibis-opt-summary .ibis-btn {
    width: 100%;
  }
  .ibis-opt-metrics {
    gap: 0.5rem 0.95rem;
    font-size: 0.78rem;
  }
  .ibis-opt-blocks {
    grid-template-columns: 1fr;
  }
  .ibis-opt-game-list li {
    flex-wrap: wrap;
  }

  /* Skattekalkylator p\xE5 mobil */
  .ibis-tax-header {
    padding: 0.85rem 0.9rem;
    gap: 0.7rem;
  }
  .ibis-tax-controls {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0.6rem;
  }
  .ibis-tax-rate-inline {
    justify-content: space-between;
  }
  .ibis-tax-grid {
    grid-template-columns: 1fr;
  }
  .ibis-tax-kpi {
    border-right: none;
    border-bottom: 1px solid var(--ibis-border);
    padding: 0.9rem 0.95rem;
  }
  .ibis-tax-kpi:last-child {
    border-bottom: none;
  }
  .ibis-tax-footnote {
    padding: 0.75rem 0.9rem;
    flex-direction: column;
    gap: 0.4rem;
  }

  /* iBIS Arvodesavst\xE4mning p\xE5 mobil */
  .ibis-fee-sync-card {
    padding: 0.85rem 0.9rem;
  }
  .ibis-fee-sync-head .ibis-btn {
    width: 100%;
  }
  .ibis-fee-sync-row,
  .ibis-fee-override-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  /* Modaler anpassade f\xF6r mobilsk\xE4rm */
  .enhancer-modal-overlay {
    padding: 0.5rem;
    align-items: flex-end;
  }
  .enhancer-modal-content,
  .enhancer-modal-content.wide {
    padding: 1rem;
    border-radius: 14px;
    max-width: 100%;
    max-height: 92dvh;
  }
  .enhancer-modal-footer,
  .enhancer-modal-buttons {
    flex-wrap: wrap;
  }
  .enhancer-modal-footer .ibis-btn,
  .enhancer-modal-buttons .ibis-btn,
  .enhancer-modal-buttons button {
    flex: 1 1 auto;
    min-height: 40px;
  }
  .ibis-form-grid {
    grid-template-columns: 1fr;
  }
  .ibis-series-checks {
    grid-template-columns: 1fr;
  }
  .protocol-layout {
    grid-template-columns: 1fr;
  }
}

/* --- Matcharvode (klickbar knapp) --- */
.ibis-fee-slot {
  display: inline-flex;
  align-items: center;
  margin-top: 3px;
}
.ibis-fee-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid #CBD5E1;
  background: #F8FAFC;
  color: #0F172A;
  font-family: var(--ibis-font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  line-height: 1.3;
  transition: border-color 140ms ease, background-color 140ms ease;
}
.ibis-fee-btn:hover {
  border-color: var(--ibis-accent);
  background: #EFF6FF;
}
.ibis-fee-btn.unknown {
  border-style: dashed;
  border-color: #D97706;
  background: #FFFBEB;
  color: #92400E;
  font-family: inherit;
  font-weight: 600;
}
.ibis-fee-btn.ibis {
  border-color: #86EFAC;
  background: #F0FDF4;
  color: #166534;
}
.ibis-fee-btn.user {
  border-color: #93C5FD;
  background: #EFF6FF;
  color: #1E40AF;
}
.ibis-fee-src {
  font-family: inherit;
  font-size: 0.65rem;
  font-weight: 700;
  opacity: 0.8;
}

/* --- 3-l\xE4ges reseinfo (Bil / Kollektivt / Cykel + ers\xE4ttning) --- */
.ibis-travel-strip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 3px;
  font-family: var(--ibis-font-mono);
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;
  color: #475569;
  line-height: 1.35;
}
.ibis-travel-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.ibis-travel-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: #475569;
  white-space: nowrap;
}
.ibis-travel-chip.primary {
  color: #0F172A;
  font-weight: 700;
}
.ibis-travel-chip .ibis-travel-kr {
  color: #15803D;
  font-weight: 600;
}
.ibis-travel-chip.zero .ibis-travel-kr {
  color: #64748B;
  font-weight: 500;
}

/* --- Dag-optimerare: f\xE4rdmedelsv\xE4ljare --- */
.ibis-opt-mode-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0.65rem 1.15rem;
  background: #F8FAFC;
  border-bottom: 1px solid var(--ibis-border);
}
.ibis-opt-mode-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
}
.ibis-opt-mode-switch .ibis-mode-rate {
  font-family: var(--ibis-font-mono);
  font-size: 0.68rem;
  opacity: 0.72;
  margin-left: 2px;
}

/* --- iBIS Arvodesavst\xE4mning p\xE5 Ers\xE4ttning --- */
.ibis-fee-sync-card {
  background: var(--ibis-surface);
  border: 1px solid var(--ibis-border);
  border-radius: var(--ibis-radius-md);
  padding: 1rem 1.15rem;
  margin-bottom: 1rem;
}
.ibis-fee-sync-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.ibis-fee-sync-head h6 {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--ibis-ink);
}
.ibis-fee-sync-head p {
  margin: 3px 0 0 0;
  font-size: 0.8rem;
  color: var(--ibis-muted);
}
.ibis-fee-sync-log {
  margin-top: 0.85rem;
  border-top: 1px solid var(--ibis-border);
  padding-top: 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ibis-fee-sync-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  padding: 5px 8px;
  background: #F8FAFC;
  border-radius: 6px;
}
.ibis-sync-tag {
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}
.ibis-sync-tag.added {
  background: #DBEAFE;
  color: #1E40AF;
}
.ibis-sync-tag.updated {
  background: #FEF3C7;
  color: #92400E;
}
.ibis-sync-tag.matched {
  background: #DCFCE7;
  color: #166534;
}
.ibis-fee-overrides-wrap {
  margin-top: 0.85rem;
  border-top: 1px solid var(--ibis-border);
  padding-top: 0.65rem;
}
.ibis-fee-overrides-title {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--ibis-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-bottom: 6px;
}
.ibis-fee-overrides-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ibis-fee-override-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border: 1px solid var(--ibis-border);
  border-radius: 6px;
  background: #FFFFFF;
  font-size: 0.8rem;
}
.ibis-fee-ov-name {
  display: block;
  font-weight: 600;
  color: var(--ibis-ink);
}
.ibis-fee-ov-meta {
  display: block;
  font-size: 0.72rem;
  color: var(--ibis-muted);
}
`;

  // src/extension/engine.ts
  async function runMittIbisEnhancer(doc, win, options = {}) {
    const pathname = options.pathnameOverride ?? win.location.pathname;
    const pageType = detectPageType(pathname);
    const sandboxMode = Boolean(options.sandboxMode);
    if (!doc.getElementById("ibis-mv3-styles")) {
      const style = doc.createElement("style");
      style.id = "ibis-mv3-styles";
      style.textContent = ENHANCER_CSS;
      doc.head.appendChild(style);
    }
    doc.body.classList.add("ibis-enhanced");
    let settings = await getSettings();
    let ratings = await getRatings();
    let feeOverrides = await getFeeOverrides();
    let arenaCoords = await getArenaCoords();
    let routeCache = await getRouteCache();
    let uiPrefs = await getUiPrefs();
    let activeFilters = [];
    let currentBlockSizeFilter = "all";
    let printFilter = "all-upcoming";
    let isProcessingDOM = false;
    let filterAutocomplete = null;
    let suggestionList = [];
    let cardSeq = 0;
    const cleanups = [];
    const isMatchListPage = pageType === "assigned" || pageType === "proposed" || pageType === "available" || pageType === "history";
    function cleanNativeChrome() {
      const stickyNav = doc.querySelector(".col-12.py-3 > .sticky");
      if (stickyNav) {
        stickyNav.classList.add("ibis-native-hidden");
      } else {
        doc.querySelectorAll("ul#pills-tab, ul.nav.nav-pills").forEach((ul) => {
          if (ul.closest(".col-12.py-3")) {
            ul.classList.add("ibis-native-hidden");
          }
        });
      }
      const sortMenuWrapper = doc.getElementById("sortMenuWrapper");
      if (sortMenuWrapper) {
        sortMenuWrapper.classList.add("ibis-native-hidden");
      }
    }
    function injectNavigation() {
      const container = doc.querySelector(".col-12.py-3");
      if (!container || doc.getElementById("ibis-main-nav")) return;
      const isComp = pageType === "comp-assignments" || pageType === "comp-travel" || pageType === "comp-summary";
      const secondaryLinks = isComp ? [
        { key: "comp-assignments", label: "Domaruppdrag", href: "/Domarersattning/Assignments" },
        { key: "comp-travel", label: "Reser\xE4kningar", href: "/Domarersattning/TravelExpenses" },
        { key: "comp-summary", label: "Summering", href: "/Domarersattning/Summary" }
      ] : [
        { key: "assigned", label: "Tilldelade", href: "/Domare/Assigned" },
        { key: "proposed", label: "F\xF6reslagna", href: "/Domare/Proposed" },
        { key: "available", label: "Lediga", href: "/Domare/Available" },
        { key: "history", label: "Historik", href: "/Domare/History" }
      ];
      const colName = [settings.regularColleague.firstName, settings.regularColleague.lastName].filter(Boolean).join(" ");
      const profileMeta = [
        settings.refereeLevel,
        settings.refereeNumber ? `#${settings.refereeNumber}` : "",
        colName ? `Kollega: ${colName}` : ""
      ].filter(Boolean).join(" \xB7 ");
      const navHtml = `
      <div id="ibis-main-nav" class="enhancer-main-nav">
        <div class="enhancer-primary-row">
          <div class="enhancer-primary-nav">
            <a class="nav-link ${!isComp && pageType !== "other" ? "active" : ""}" href="/Domare/Assigned" data-ibis-link="/Domare/Assigned">Uppdrag</a>
            <a class="nav-link ${isComp ? "active" : ""}" href="/Domarersattning/Assignments" data-ibis-link="/Domarersattning/Assignments">Ers\xE4ttning</a>
            <a class="nav-link ${pageType === "other" ? "active" : ""}" href="/DomareOvrigt/Availabilities" data-ibis-link="/DomareOvrigt/Availabilities">\xD6vrigt</a>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span id="ibis-nav-profile-meta" class="ibis-nav-meta">${escapeHtml(profileMeta)}</span>
            <button type="button" id="ibis-open-settings-btn" class="ibis-nav-profile-btn">
              ${iconSvg("settings", "", 15)} Profil &amp; Inst\xE4llningar
            </button>
          </div>
        </div>
        <div class="enhancer-secondary-nav">
          <div class="enhancer-secondary-links">
            ${secondaryLinks.map(
        (item) => `<a class="nav-link ${item.key === pageType ? "active" : ""}" href="${item.href}" data-ibis-link="${item.href}">${item.label}</a>`
      ).join("")}
          </div>
        </div>
      </div>
    `;
      container.insertAdjacentHTML("afterbegin", navHtml);
      if (sandboxMode && options.onNavigate) {
        const navEl = doc.getElementById("ibis-main-nav");
        navEl?.querySelectorAll("[data-ibis-link]").forEach((a) => {
          a.addEventListener("click", (e) => {
            const target = a.dataset.ibisLink;
            if (target && target !== "/DomareOvrigt/Availabilities") {
              e.preventDefault();
              options.onNavigate(target);
            }
          });
        });
      }
      doc.getElementById("ibis-open-settings-btn")?.addEventListener("click", () => {
        void openSettingsModal(doc, async (updated) => {
          settings = updated;
          await refreshVisualState();
        });
      });
    }
    function updateNavProfileMeta() {
      const el = doc.getElementById("ibis-nav-profile-meta");
      if (!el) return;
      const colName = [settings.regularColleague.firstName, settings.regularColleague.lastName].filter(Boolean).join(" ");
      el.textContent = [
        settings.refereeLevel,
        settings.refereeNumber ? `#${settings.refereeNumber}` : "",
        colName ? `Kollega: ${colName}` : ""
      ].filter(Boolean).join(" \xB7 ");
    }
    function applyViewWidth(width) {
      doc.body.classList.toggle("enhancer-wide-mode", width === "wide");
      const btn = doc.getElementById("width-toggle-btn");
      if (btn) {
        btn.innerHTML = iconSvg(width === "wide" ? "minimize-2" : "maximize-2", "", 15);
      }
    }
    function injectModals() {
      if (doc.getElementById("enhancer-comment-modal")) return;
      doc.body.insertAdjacentHTML(
        "beforeend",
        `
      <div id="enhancer-comment-modal" class="enhancer-modal-overlay">
        <div class="enhancer-modal-content">
          <div class="enhancer-modal-header"><h5>L\xE4gg till kommentar (valfritt)</h5></div>
          <textarea id="enhancer-comment-textarea" class="ibis-input" rows="3" placeholder="Valfri kommentar till tills\xE4ttare..."></textarea>
          <div class="enhancer-modal-buttons">
            <button id="enhancer-comment-cancel" type="button" class="ibis-btn">Avbryt</button>
            <button id="enhancer-comment-submit" type="button" class="ibis-btn ibis-btn-primary">Skicka intresseanm\xE4lan</button>
          </div>
        </div>
      </div>

      <div id="enhancer-withdraw-modal" class="enhancer-modal-overlay">
        <div class="enhancer-modal-content">
          <div class="enhancer-modal-header"><h5>Anledning till \xE5terbud (obligatorisk)</h5></div>
          <textarea id="enhancer-withdraw-textarea" class="ibis-input" rows="3" placeholder="Ange orsak till \xE5terbud..."></textarea>
          <div class="enhancer-modal-buttons">
            <button id="enhancer-withdraw-cancel" type="button" class="ibis-btn">Avbryt</button>
            <button id="enhancer-withdraw-submit" type="button" class="ibis-btn ibis-btn-danger">L\xE4mna \xE5terbud</button>
          </div>
        </div>
      </div>

      <div id="enhancer-protocol-modal" class="enhancer-modal-overlay">
        <div class="enhancer-modal-content wide">
          <div class="enhancer-modal-header">
            <h5 id="enhancer-protocol-modal-title">Godk\xE4nn Matchprotokoll</h5>
            <button id="enhancer-protocol-close" class="ibis-modal-close" type="button">${iconSvg("x", "", 18)}</button>
          </div>
          <div id="enhancer-protocol-modal-body" class="enhancer-modal-body-scroll"></div>
          <div class="enhancer-modal-footer">
            <button id="enhancer-protocol-cancel" type="button" class="ibis-btn">Avbryt</button>
            <button id="enhancer-protocol-submit" type="button" class="ibis-btn ibis-btn-success">Godk\xE4nn matchprotokoll</button>
          </div>
        </div>
      </div>

      <div id="enhancer-compensation-modal" class="enhancer-modal-overlay">
        <div class="enhancer-modal-content wide">
          <div class="enhancer-modal-header">
            <h5 id="enhancer-compensation-modal-title">Beg\xE4r ers\xE4ttning</h5>
            <button id="enhancer-compensation-close" class="ibis-modal-close" type="button">${iconSvg("x", "", 18)}</button>
          </div>
          <div id="enhancer-compensation-modal-body" class="enhancer-modal-body-scroll"></div>
          <div class="enhancer-modal-footer">
            <button id="enhancer-compensation-cancel" type="button" class="ibis-btn">Avbryt</button>
            <button id="enhancer-compensation-save" type="button" class="ibis-btn ibis-btn-primary">Spara</button>
            <button id="enhancer-compensation-submit" type="button" class="ibis-btn ibis-btn-success">Skicka in</button>
          </div>
        </div>
      </div>

      <div id="enhancer-print-overlay"></div>
      <nav id="enhancer-dot-nav"><ul></ul></nav>
    `
      );
    }
    function injectControlsPanel() {
      if (!isMatchListPage || doc.getElementById("schedule-enhancer-controls")) return;
      const nav = doc.getElementById("ibis-main-nav");
      if (!nav) return;
      const availableExtra = pageType === "available" ? `
        <div>
          <label class="ibis-label" for="avoidTermInput">Undvik (lag, domare, hall, serie)</label>
          <input type="text" id="avoidTermInput" class="ibis-input" placeholder="Skriv f\xF6r att d\xF6lja/tona ner..." />
          <div id="avoid-terms-container" style="margin-top:4px;"></div>
        </div>
        <div>
          <label class="ibis-label">Sortera &amp; filtrera block</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div id="multi-sort-controls" class="ibis-segmented" role="group">
              <button type="button" class="sort-available" data-sortby="date">Datum</button>
              <button type="button" class="sort-available" data-sortby="level">Niv\xE5</button>
              <button type="button" class="sort-available" data-sortby="block">Block</button>
            </div>
            <div id="block-size-filter" class="ibis-segmented" role="group">
              <button type="button" class="active" data-size="all">Alla</button>
              <button type="button" data-size="1">1</button>
              <button type="button" data-size="2">2</button>
              <button type="button" data-size="3+">3+</button>
            </div>
          </div>
        </div>
      ` : "";
      const html = `
      <div id="schedule-enhancer-controls">
        <div id="enhancer-controls-header">
          <div class="header-left">
            <span id="enhancer-controls-toggle" class="${uiPrefs.controlsCollapsed ? "collapsed" : ""}">${iconSvg("chevron-down", "", 16)}</span>
            <h5>Filter, S\xF6k &amp; Vy</h5>
          </div>
          <span style="font-size:0.78rem;color:#64748B;">${pageType === "history" ? "Klicka tumme upp/ner vid lag eller kollega f\xF6r att spara betyg" : "Snabbfiltrera p\xE5 lag, serie, hall, kollega eller beh\xF6righet"}</span>
        </div>
        <div id="enhancer-controls-body" class="${uiPrefs.controlsCollapsed ? "enhancer-hidden" : ""}">
          <div id="copy-container" style="display:none;margin-bottom:0.85rem;">
            <button type="button" id="copy-selected-btn" class="ibis-btn ibis-btn-primary copy-btn">Kopiera markerade uppdrag</button>
          </div>
          <div class="ibis-controls-grid">
            <div>
              <label class="ibis-label" for="gameFilterInput">S\xF6k och filtrera uppdrag</label>
              <div class="search-wrapper">
                ${iconSvg("search", "", 15)}
                <input type="text" id="gameFilterInput" class="ibis-input" placeholder="Lag, hall, serie, kollega, beh\xF6righet..." />
              </div>
              <div id="active-filters-container" style="margin-top:4px;"></div>
            </div>
            ${availableExtra}
          </div>
          <div class="ibis-toolbar-footer">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="layout-group ibis-segmented" role="group">
                <button type="button" data-layout="list" class="${uiPrefs.preferredLayout === "list" ? "active" : ""}">Lista</button>
                <button type="button" data-layout="table" class="${uiPrefs.preferredLayout === "table" ? "active" : ""}">Tabell</button>
              </div>
              <button type="button" id="width-toggle-btn" class="ibis-btn" title="V\xE4xla sidbredd">
                ${iconSvg(uiPrefs.viewWidth === "wide" ? "minimize-2" : "maximize-2", "", 15)}
              </button>
            </div>
            <div class="nav-dropdown" id="ibis-print-dropdown">
              <button type="button" class="ibis-btn nav-dropdown-button">
                ${iconSvg("printer", "", 15)} Skriv ut ${iconSvg("chevron-down", "", 14)}
              </button>
              <div class="nav-dropdown-content">
                <a href="#" class="nav-dropdown-item print-button" data-print-filter="next-day">N\xE4sta dag</a>
                <a href="#" class="nav-dropdown-item print-button" data-print-filter="next-week">N\xE4sta vecka</a>
                <a href="#" class="nav-dropdown-item print-button" data-print-filter="all-upcoming">Alla kommande</a>
                <a href="#" class="nav-dropdown-item print-button" data-print-filter="all">Allt</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="schedule-table-container" style="display:none;"></div>
    `;
      nav.insertAdjacentHTML("afterend", html);
    }
    function createSectionContainers(parentEl) {
      if (doc.getElementById("enhancer-sections-wrapper")) return;
      const wrapper = doc.createElement("div");
      wrapper.id = "enhancer-sections-wrapper";
      if (pageType === "assigned") {
        wrapper.innerHTML = `
        <div id="upcoming-section" class="enhancer-section">
          <h2 class="section-header">
            <span>Kommande uppdrag <small id="upcoming-count">(0)</small></span>
            <div class="section-controls">
              <button type="button" class="ibis-btn sort-btn" data-target="upcoming-games-list" data-order="asc">\xC4ldst f\xF6rst</button>
              <button type="button" class="ibis-btn toggle-btn" data-target="upcoming-games-list">[\u2013]</button>
            </div>
          </h2>
          <div id="upcoming-games-list" class="layout-container"></div>
        </div>
        <div id="unhandled-section" class="enhancer-section">
          <h2 class="section-header">
            <span>Ohanterade uppdrag <small id="unhandled-count">(0)</small></span>
            <div class="section-controls">
              <button type="button" class="ibis-btn sort-btn" data-target="unhandled-games-list" data-order="desc">Nyast f\xF6rst</button>
              <button type="button" class="ibis-btn toggle-btn" data-target="unhandled-games-list">[\u2013]</button>
            </div>
          </h2>
          <div id="unhandled-games-list" class="layout-container"></div>
        </div>
        <div id="past-section" class="enhancer-section">
          <h2 class="section-header">
            <span>Passerade uppdrag <small id="past-count">(0)</small></span>
            <div class="section-controls">
              <button type="button" class="ibis-btn sort-btn" data-target="past-games-list" data-order="desc">Nyast f\xF6rst</button>
              <button type="button" class="ibis-btn toggle-btn" data-target="past-games-list">[\u2013]</button>
            </div>
          </h2>
          <div id="past-games-list" class="layout-container"></div>
        </div>
      `;
      } else if (pageType === "available") {
        wrapper.innerHTML = `
        <div id="available-section" class="enhancer-section">
          <h2 class="section-header"><span>Lediga uppdrag <small id="available-count">(0)</small></span></h2>
          <div id="available-games-list" class="layout-container"></div>
        </div>
      `;
      } else if (pageType === "proposed") {
        wrapper.innerHTML = `
        <div id="proposed-section" class="enhancer-section">
          <h2 class="section-header"><span>F\xF6reslagna uppdrag <small id="proposed-count">(0)</small></span></h2>
          <div id="proposed-games-list" class="layout-container"></div>
        </div>
      `;
      } else if (pageType === "history") {
        wrapper.innerHTML = `
        <div id="history-section" class="enhancer-section">
          <h2 class="section-header">
            <span>Matchhistorik &amp; Betygs\xE4ttning <small id="history-count">(0)</small></span>
            <div class="section-controls">
              <button type="button" class="ibis-btn sort-btn" data-target="history-games-list" data-order="desc">Nyast f\xF6rst</button>
            </div>
          </h2>
          <div id="history-games-list" class="layout-container"></div>
        </div>
      `;
      }
      parentEl.appendChild(wrapper);
    }
    function enhanceDateSearch() {
      const searchCard = doc.getElementById("SearchCard");
      if (!searchCard) return;
      const headerLink = searchCard.previousElementSibling?.querySelector(
        '[data-toggle="collapse"]'
      );
      if (headerLink && !headerLink.dataset.ibisCollapseBound) {
        headerLink.dataset.ibisCollapseBound = "true";
        headerLink.addEventListener("click", (e) => {
          if (sandboxMode) {
            e.preventDefault();
            searchCard.classList.toggle("show");
          }
        });
      }
      if (pageType !== "available") return;
      if (searchCard.querySelector(".date-quick-actions")) return;
      const btnSearch = searchCard.querySelector("#btnSearch");
      const btnRow = btnSearch?.closest(".form-row");
      if (!btnRow) return;
      const quickHtml = `
      <div class="form-row date-quick-actions" style="margin-bottom:0.75rem;">
        <div class="col-12">
          <div class="ibis-segmented" style="width:100%;justify-content:space-between;" role="group">
            <button type="button" data-action="this-week" style="flex:1;">Denna vecka</button>
            <button type="button" data-action="next-week" style="flex:1;">N\xE4sta vecka</button>
            <button type="button" data-action="this-month" style="flex:1;">Denna m\xE5nad</button>
            <button type="button" data-action="next-month" style="flex:1;">N\xE4sta m\xE5nad</button>
          </div>
        </div>
      </div>
    `;
      btnRow.insertAdjacentHTML("beforebegin", quickHtml);
      searchCard.querySelector(".date-quick-actions")?.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const startInput = doc.getElementById("StartDate");
        const endInput = doc.getElementById("EndDate");
        if (!startInput || !endInput) return;
        const now = /* @__PURE__ */ new Date();
        let start = null;
        let end = null;
        switch (btn.dataset.action) {
          case "this-week": {
            start = new Date(now);
            const day = start.getDay();
            start.setDate(start.getDate() - day + (day === 0 ? -6 : 1));
            end = new Date(start);
            end.setDate(start.getDate() + 6);
            break;
          }
          case "next-week": {
            start = new Date(now);
            const day = start.getDay();
            start.setDate(start.getDate() - day + (day === 0 ? -6 : 1) + 7);
            end = new Date(start);
            end.setDate(start.getDate() + 6);
            break;
          }
          case "this-month":
            start = new Date(now.getFullYear(), now.getMonth(), 1);
            end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            break;
          case "next-month":
            start = new Date(now.getFullYear(), now.getMonth() + 1, 1);
            end = new Date(now.getFullYear(), now.getMonth() + 2, 0);
            break;
        }
        if (start && end) {
          startInput.value = formatLocalYMD(start);
          endInput.value = formatLocalYMD(end);
        }
      });
    }
    function moveCardsToSections(cardContainer) {
      const allCards = Array.from(cardContainer.querySelectorAll(".assignment.card"));
      if (allCards.length === 0) {
        if (pageType === "proposed") {
          const list = doc.getElementById("proposed-games-list");
          if (list && list.children.length === 0) {
            list.innerHTML = '<div style="padding:1.25rem;background:#fff;border:1px solid #E2E8F0;border-radius:10px;color:#64748B;font-size:0.9rem;">Du har f\xF6r n\xE4rvarande inga f\xF6reslagna uppdrag.</div>';
          }
        }
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const attachDateMeta = (card) => {
        const gameDate = parseGameDateTime(card);
        if (gameDate) {
          card.dataset.gameTimestamp = String(gameDate.getTime());
          card.dataset.date = formatLocalYMD(gameDate);
        }
        return gameDate;
      };
      if (pageType === "assigned") {
        const upcomingList = doc.getElementById("upcoming-games-list");
        const unhandledList = doc.getElementById("unhandled-games-list");
        const pastList = doc.getElementById("past-games-list");
        allCards.forEach((card) => {
          const gameDate = attachDateMeta(card);
          const protocolBtn = card.querySelector('a.btn[href*="/Match/MatchEvents/"]');
          const hasProtocolButton = Boolean(
            protocolBtn && protocolBtn.textContent?.includes("Godk\xE4nn matchprotokoll")
          );
          const compBtn = card.querySelector(
            'a.btn[href*="/Domarersattning/Assignment"]'
          );
          const compText = compBtn?.textContent?.trim() || "";
          const hasCompensationButton = Boolean(
            compBtn && (compText.includes("Beg\xE4r ers\xE4ttning") || compText.includes("Arvode") || compText.includes("Sparad"))
          );
          const isPaidOrSent = Boolean(
            compBtn && (compText.includes("Betald") || compText.includes("Skickad") || compText.includes("Beg\xE4rd"))
          );
          const hasWithdrawButton = Boolean(card.querySelector('a[href*="/Domare/Retreat"]'));
          const isFuture = gameDate ? gameDate.getTime() >= now.getTime() - 4 * 3600 * 1e3 : false;
          if (hasProtocolButton || hasCompensationButton) {
            unhandledList.appendChild(card);
          } else if (hasWithdrawButton || !isPaidOrSent && isFuture) {
            upcomingList.appendChild(card);
          } else {
            pastList.appendChild(card);
          }
        });
        const setCount = (id, list) => {
          const el = doc.getElementById(id);
          if (el) el.textContent = `(${list.querySelectorAll(".assignment.card").length})`;
        };
        setCount("upcoming-count", upcomingList);
        setCount("unhandled-count", unhandledList);
        setCount("past-count", pastList);
        const unhandledSec = doc.getElementById("unhandled-section");
        if (unhandledSec) {
          unhandledSec.style.display = unhandledList.querySelectorAll(".assignment.card").length > 0 ? "block" : "none";
        }
      } else if (pageType === "proposed") {
        const list = doc.getElementById("proposed-games-list");
        allCards.forEach((card) => {
          attachDateMeta(card);
          list.appendChild(card);
        });
        const el = doc.getElementById("proposed-count");
        if (el) el.textContent = `(${list.querySelectorAll(".assignment.card").length})`;
      } else if (pageType === "history") {
        const list = doc.getElementById("history-games-list");
        allCards.forEach((card) => {
          attachDateMeta(card);
          list.appendChild(card);
        });
        const el = doc.getElementById("history-count");
        if (el) el.textContent = `(${list.querySelectorAll(".assignment.card").length})`;
      } else if (pageType === "available") {
        const list = doc.getElementById("available-games-list");
        allCards.forEach((card) => {
          attachDateMeta(card);
          list.appendChild(card);
        });
      }
      cardContainer.style.display = "none";
    }
    function buildRefereeBadgeHtml(seriesText) {
      const level = getRefereeLevel(seriesText);
      if (!level) return "";
      let html = `<span class="referee-level-badge-wrapper"><span class="referee-level-badge" style="background:${levelColors[level.base]};">${level.base}</span>`;
      if (level.conditional) {
        html += `<span class="referee-level-badge conditional" style="background:${levelColors[level.conditional]};">${level.conditional}*</span>`;
      }
      html += "</span>";
      return html;
    }
    function prepareCards(container) {
      const cards = Array.from(container.querySelectorAll(".assignment.card"));
      for (const card of cards) {
        const content = card.querySelector(".card-item-content");
        if (!content) continue;
        if (!content.dataset.restructured) {
          cardSeq += 1;
          const checkbox = card.querySelector("input.assignment-checkbox");
          const interestLink = card.querySelector('a[href*="/Domare/Interest/"]');
          const assignmentId = checkbox?.value || interestLink?.getAttribute("href")?.match(/\/(\d+)$/)?.[1] || `seq-${cardSeq}`;
          card.dataset.enhancerId = `ibis-card-${assignmentId}-${cardSeq}`;
          card.dataset.assignmentId = assignmentId;
          card.dataset.matchId = card.id || "";
          const titles = Array.from(content.querySelectorAll(".card-item-title"));
          const homeTeamRaw = titles[0]?.textContent?.trim() || "";
          const awayTeamRaw = titles[1]?.textContent?.trim() || "";
          const hr = content.querySelector("hr");
          const descs = Array.from(content.querySelectorAll(".card-item-desc"));
          let metas = card.querySelector(".card-item-metas");
          const detailLink = card.querySelector("a.card-item-metas")?.getAttribute("href") || card.querySelector('a[href*="/Match/MatchEvents/"]')?.getAttribute("href") || "#";
          const actionWrapper = content.querySelector(".px-3.pb-3") || card.querySelector(".px-3.pb-3") || card.querySelector(".card-footer");
          const actionNodes = [];
          if (actionWrapper) {
            const cbLabel = actionWrapper.querySelector("label");
            if (cbLabel) {
              const cb = cbLabel.querySelector("input.assignment-checkbox");
              if (cb) {
                cb.style.width = "18px";
                cb.style.height = "18px";
                cb.style.cursor = "pointer";
                cb.style.margin = "0";
                cb.title = "Markera f\xF6r gemensam intresseanm\xE4lan";
              }
              cbLabel.style.margin = "0 6px 0 0";
              actionNodes.push(cbLabel);
            }
            actionWrapper.querySelectorAll("a.btn, button.btn").forEach((btn) => {
              btn.classList.remove("btn-block");
              actionNodes.push(btn);
            });
            actionWrapper.remove();
          } else {
            card.querySelectorAll("a.btn, button.btn").forEach((btn) => {
              if (!btn.closest(".list-view-actions-placeholder")) {
                actionNodes.push(btn);
              }
            });
          }
          if (metas && metas.tagName === "A") {
            const newMetas = doc.createElement("div");
            newMetas.className = metas.className;
            newMetas.innerHTML = metas.innerHTML;
            metas.replaceWith(newMetas);
            metas = newMetas;
          }
          let seriesText = "";
          let arenaText = "";
          let colleagueText = "";
          const colIdx = descs.findIndex((d) => d.textContent?.includes("Kollega:"));
          if (colIdx > -1) {
            colleagueText = (descs.splice(colIdx, 1)[0].textContent || "").replace(/Kollega:/i, "").trim();
          }
          if (descs.length > 0) seriesText = (descs.shift()?.textContent || "").trim();
          if (descs.length > 0) arenaText = (descs.shift()?.textContent || "").trim();
          descs.forEach((stray) => stray.remove());
          card.dataset.hometeamDisplay = homeTeamRaw;
          card.dataset.awayteamDisplay = awayTeamRaw;
          card.dataset.seriesDisplay = seriesText;
          card.dataset.arenaDisplay = arenaText;
          card.dataset.colleagueDisplay = colleagueText;
          card.dataset.hometeam = homeTeamRaw.toLowerCase() || "zzz";
          card.dataset.awayteam = awayTeamRaw.toLowerCase() || "zzz";
          card.dataset.arena = arenaText.toLowerCase() || "zzz";
          card.dataset.arenaComplex = normalizeArenaComplex(arenaText || "zzz");
          card.dataset.colleague = colleagueText.toLowerCase() || "zzz";
          const level = getRefereeLevel(seriesText);
          card.dataset.level = level?.base.toLowerCase() || "";
          card.dataset.levelWeight = String(level ? levelWeights[level.base] : 0);
          const ts = parseInt(card.dataset.gameTimestamp || "0", 10);
          if (ts) {
            card.dataset.dayname = new Date(ts).toLocaleDateString("sv-SE", { weekday: "long" }).toLowerCase();
          }
          content.innerHTML = "";
          if (hr) hr.remove();
          const gameDate = ts ? new Date(ts) : parseGameDateTime(card);
          const timeStr = gameDate ? gameDate.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" }) : "--:--";
          card.dataset.timeStr = timeStr;
          const timeInfo = doc.createElement("div");
          timeInfo.className = "enhancer-time-info";
          timeInfo.innerHTML = `${iconSvg("clock", "", 13)} ${escapeHtml(timeStr)}`;
          const teamsWrapper = doc.createElement("div");
          teamsWrapper.className = "teams-wrapper";
          teamsWrapper.innerHTML = `
          <div class="team-row" data-role="home-team-row">
            <h3 class="card-item-title">${escapeHtml(homeTeamRaw)}</h3>
            <span class="ibis-team-rating-slot" data-team-slot="home"></span>
          </div>
          <div class="team-row" data-role="away-team-row">
            <h3 class="card-item-title">${escapeHtml(awayTeamRaw)}</h3>
            <span class="ibis-team-rating-slot" data-team-slot="away"></span>
          </div>
        `;
          const badgeColumn = doc.createElement("div");
          badgeColumn.className = "badge-column";
          badgeColumn.innerHTML = buildRefereeBadgeHtml(seriesText);
          const seriesEl = doc.createElement("div");
          seriesEl.className = "card-item-desc series-desc";
          seriesEl.innerHTML = `
          <span>${iconSvg("trophy", "", 13)} ${escapeHtml(seriesText)}</span>
          <span class="ibis-fee-slot" data-fee-slot></span>
        `;
          const arenaEl = doc.createElement("div");
          arenaEl.className = "card-item-desc arena-desc";
          arenaEl.innerHTML = `
          <span>${iconSvg("map-pin", "", 13)} ${escapeHtml(arenaText)}</span>
          <span class="ibis-distance-meta" data-distance-slot></span>
        `;
          const colleagueEl = doc.createElement("div");
          colleagueEl.className = "card-item-desc colleague-desc";
          colleagueEl.innerHTML = `
          <span>${iconSvg("users", "", 13)} ${escapeHtml(colleagueText || "\u2013")}</span>
          <span class="ibis-colleague-badge-slot"></span>
          <span class="ibis-colleague-rating-slot"></span>
        `;
          const detailsColumn = doc.createElement("div");
          detailsColumn.className = "details-column";
          if (detailLink && detailLink !== "#") {
            detailsColumn.innerHTML = `<a href="${escapeHtml(
              detailLink
            )}" class="details-link" title="Visa matchdetaljer" target="_blank" rel="noopener">${iconSvg(
              "external-link",
              "",
              15
            )}</a>`;
          }
          const placeholder = doc.createElement("div");
          placeholder.className = "list-view-actions-placeholder";
          actionNodes.forEach((node) => placeholder.appendChild(node));
          content.append(
            timeInfo,
            teamsWrapper,
            badgeColumn,
            seriesEl,
            arenaEl,
            colleagueEl,
            detailsColumn,
            placeholder
          );
          if (metas) content.appendChild(metas);
          const intBtn = placeholder.querySelector('a[href*="/Domare/Interest/"]');
          if (intBtn) {
            intBtn.textContent = "Ans\xF6k";
            intBtn.classList.add("enhancer-interest-btn");
          }
          const retreatBtn = placeholder.querySelector('a[href*="/Domare/Retreat"]');
          if (retreatBtn) {
            retreatBtn.textContent = "\xC5terbud";
            retreatBtn.classList.add("enhancer-withdraw-btn");
          }
          const protBtn = placeholder.querySelector(
            'a.btn[href*="/Match/MatchEvents/"]'
          );
          if (protBtn && protBtn.textContent?.includes("Godk\xE4nn matchprotokoll")) {
            protBtn.textContent = "Godk\xE4nn";
            protBtn.classList.add("enhancer-protocol-btn");
          }
          const compBtn = placeholder.querySelector(
            'a.btn[href*="/Domarersattning/Assignment"]'
          );
          if (compBtn) {
            const t = compBtn.textContent?.trim() || "";
            if (t.includes("Beg\xE4r ers\xE4ttning")) {
              compBtn.textContent = "Arvode";
              compBtn.classList.add("enhancer-compensation-btn");
            } else if (t === "Betald" || t === "Skickad" || t === "Beg\xE4rd") {
              const span = doc.createElement("span");
              span.className = "action-text-state";
              span.textContent = t;
              compBtn.replaceWith(span);
            }
          }
          content.dataset.restructured = "true";
        }
      }
    }
    function enrichCardsWithFeatures() {
      const cards = Array.from(doc.querySelectorAll(".assignment.card"));
      for (const card of cards) {
        const homeTeam = card.dataset.hometeamDisplay || "";
        const awayTeam = card.dataset.awayteamDisplay || "";
        const series = card.dataset.seriesDisplay || "";
        const arena = card.dataset.arenaDisplay || "";
        const colleague = card.dataset.colleagueDisplay || "";
        const isRegCol = (pageType === "available" || pageType === "proposed" || pageType === "assigned") && matchesRegularColleague(colleague, settings.regularColleague);
        card.classList.toggle("ibis-colleague-highlight", isRegCol);
        const colBadgeSlot = card.querySelector(".ibis-colleague-badge-slot");
        if (colBadgeSlot) {
          colBadgeSlot.innerHTML = isRegCol ? `<span class="ibis-colleague-tag">${iconSvg("star", "", 12)} Fast kollega</span>` : "";
        }
        const homeKey = makeTeamRatingKey(homeTeam, series);
        const awayKey = makeTeamRatingKey(awayTeam, series);
        const colKey = makeColleagueRatingKey(colleague);
        const homeRating = ratings.teams[homeKey];
        const awayRating = ratings.teams[awayKey];
        const colRating = colleague ? ratings.colleagues[colKey] : void 0;
        const homeSlot = card.querySelector('[data-team-slot="home"]');
        const awaySlot = card.querySelector('[data-team-slot="away"]');
        const colRatingSlot = card.querySelector(".ibis-colleague-rating-slot");
        if (pageType === "history") {
          if (homeSlot) {
            homeSlot.innerHTML = renderHistoryRateButtonsHtml({
              entityType: "team",
              name: homeTeam,
              series,
              existing: homeRating
            });
          }
          if (awaySlot) {
            awaySlot.innerHTML = renderHistoryRateButtonsHtml({
              entityType: "team",
              name: awayTeam,
              series,
              existing: awayRating
            });
          }
          if (colRatingSlot) {
            colRatingSlot.innerHTML = renderHistoryRateButtonsHtml({
              entityType: "colleague",
              name: colleague,
              existing: colRating
            });
          }
        } else {
          if (homeSlot) {
            homeSlot.innerHTML = renderRatingIndicatorHtml(homeRating, `${homeTeam} (${series})`);
          }
          if (awaySlot) {
            awaySlot.innerHTML = renderRatingIndicatorHtml(awayRating, `${awayTeam} (${series})`);
          }
          if (colRatingSlot) {
            colRatingSlot.innerHTML = renderRatingIndicatorHtml(colRating, colleague);
          }
        }
        const feeSlot = card.querySelector("[data-fee-slot]");
        const feeRes = resolveMatchFee(series, feeOverrides);
        if (feeSlot) {
          feeSlot.innerHTML = renderFeeBadgeHtml(series, feeRes);
        }
        if (feeRes.amount !== null) {
          card.dataset.feeAmount = String(feeRes.amount);
        } else {
          delete card.dataset.feeAmount;
        }
        const distSlot = card.querySelector("[data-distance-slot]");
        if (distSlot) {
          const aCoord = arenaCoords[makeArenaKey(arena)];
          const multiTravel = settings.homeCoords && aCoord?.status === "resolved" ? estimateMultiModeTravel(settings.homeCoords, aCoord, settings, routeCache) : null;
          if (multiTravel) {
            const defMode = settings.defaultTransportMode || "car";
            const showFullModes = pageType === "available" || pageType === "assigned" || pageType === "proposed";
            const routeSourceLabel = multiTravel.source === "osrm" ? "Verklig rutt via OpenStreetMap (OSRM)" : "Uppskattning (h\xE4mtar v\xE4grutt...)";
            const venueAddr = aCoord?.displayName || arena;
            const approxPrefix = multiTravel.source === "osrm" ? "" : "~";
            if (showFullModes) {
              const carKr = formatCompensationKr(multiTravel.car.roundTripCompensationKr);
              const transitKr = formatCompensationKr(multiTravel.transit.roundTripCompensationKr);
              const carDist = multiTravel.car.distanceKm.toFixed(1).replace(".", ",");
              distSlot.innerHTML = `
              <div class="ibis-travel-strip">
                <div class="ibis-travel-modes">
                  <span class="ibis-travel-chip ${defMode === "car" ? "primary" : ""}" title="${escapeHtml(
                `${routeSourceLabel} till ${venueAddr} \xB7 Bil ${carDist} km enkel v\xE4g (${(multiTravel.car.distanceKm * 2).toFixed(1).replace(".", ",")} km t/r \xD7 ${settings.carMileageRatePerMil} kr/mil)`
              )}">
                    ${iconSvg("car", "", 11)} ${approxPrefix}${carDist} km \xB7 ${approxPrefix}${multiTravel.car.durationMin}m <span class="ibis-travel-kr">${carKr}</span>
                  </span>
                  <span class="ibis-travel-chip ${defMode === "transit" ? "primary" : ""}" title="${escapeHtml(
                `Kollektivt till ${venueAddr} \xB7 ca ${multiTravel.transit.durationMin} min enkel v\xE4g, 2\xD7${settings.transitTicketPrice} kr t/r`
              )}">
                    ${iconSvg("bus", "", 11)} ~${multiTravel.transit.durationMin}m <span class="ibis-travel-kr">${transitKr}</span>
                  </span>
                  <span class="ibis-travel-chip zero ${defMode === "bike" ? "primary" : ""}" title="${escapeHtml(
                `${routeSourceLabel} \xB7 Cykel ${multiTravel.bike.distanceKm.toFixed(1).replace(".", ",")} km enkel v\xE4g, ingen reseers\xE4ttning`
              )}">
                    ${iconSvg("bike", "", 11)} ${approxPrefix}${multiTravel.bike.durationMin}m <span class="ibis-travel-kr">0 kr</span>
                  </span>
                </div>
              </div>
            `;
            } else {
              distSlot.textContent = `${approxPrefix}${multiTravel.car.distanceKm.toFixed(1).replace(".", ",")} km \xB7 ${approxPrefix}${multiTravel.car.durationMin} min`;
            }
            card.dataset.distanceKm = String(multiTravel.car.distanceKm);
            card.dataset.durationMin = String(multiTravel.car.durationMin);
          } else {
            distSlot.innerHTML = "";
            delete card.dataset.distanceKm;
            delete card.dataset.durationMin;
          }
        }
        if (pageType === "available") {
          applyAvoidFilterToCard(card);
        }
      }
    }
    function applyAvoidFilterToCard(card) {
      card.classList.remove("avoid-referee");
      if (uiPrefs.avoidTerms.length === 0) return;
      const isMatch = uiPrefs.avoidTerms.some((term) => {
        if (!term.includes(":")) {
          return (card.textContent || "").toLowerCase().includes(term.toLowerCase());
        }
        const [category, value] = term.split(/:(.*)/s);
        if (!value) return false;
        const v = value.trim().toLowerCase();
        switch (category.trim().toLowerCase()) {
          case "lag":
            return (card.dataset.hometeam || "").includes(v) || (card.dataset.awayteam || "").includes(v);
          case "domare":
            return (card.dataset.colleague || "").includes(v);
          case "hall":
            return (card.dataset.arena || "").includes(v);
          case "serie":
            return (card.dataset.seriesDisplay || "").toLowerCase().includes(v);
          default:
            return (card.textContent || "").toLowerCase().includes(v);
        }
      });
      if (isMatch) card.classList.add("avoid-referee");
    }
    function calculateBlockData(cards) {
      const blockMap = /* @__PURE__ */ new Map();
      cards.forEach((card) => {
        const ts = parseInt(card.dataset.gameTimestamp || "0", 10);
        if (!ts) return;
        const dateYMD = card.dataset.date || formatLocalYMD(new Date(ts));
        const arenaComplex = card.dataset.arenaComplex || card.dataset.arena || "unknown";
        const key = `${dateYMD}::${arenaComplex}`;
        if (!blockMap.has(key)) blockMap.set(key, []);
        blockMap.get(key).push(card);
      });
      for (const [key, group] of blockMap.entries()) {
        const uniqueGames = new Set(
          group.map((c) => `${c.dataset.gameTimestamp}-${c.dataset.hometeam}-${c.dataset.awayteam}`)
        );
        const size = uniqueGames.size;
        const firstTs = Math.min(...group.map((c) => parseInt(c.dataset.gameTimestamp || "0", 10)));
        group.forEach((card) => {
          card.dataset.blockId = key;
          card.dataset.blockSize = String(size);
          card.dataset.blockSortKey = String(firstTs);
        });
      }
    }
    function addWeekHeaders(container) {
      if (pageType === "assigned" || pageType === "history") {
        container.querySelectorAll(".week-header").forEach((h) => h.remove());
        return;
      }
      container.querySelectorAll(".week-header").forEach((h) => h.remove());
      let lastWeekId = null;
      container.querySelectorAll(".assignment.card").forEach((card) => {
        if (card.dataset.hideDuplicate === "true") return;
        const ts = parseInt(card.dataset.gameTimestamp || "0", 10);
        if (!ts) return;
        const { weekId, header } = getWeekInfo(new Date(ts));
        if (weekId !== lastWeekId) {
          const h2 = doc.createElement("h2");
          h2.className = "week-header";
          h2.textContent = header;
          container.insertBefore(h2, card.closest(".week-group") || card);
          lastWeekId = weekId;
        }
      });
    }
    function addDayHeaders(container) {
      container.querySelectorAll(".day-header").forEach((h) => h.remove());
      const cards = Array.from(container.children).filter(
        (el) => el.matches(".assignment.card")
      );
      let lastDate = null;
      cards.forEach((card) => {
        if (card.dataset.hideDuplicate === "true") return;
        const ymd = card.dataset.date;
        if (!ymd) return;
        if (ymd !== lastDate) {
          const headerEl = doc.createElement("div");
          headerEl.className = "day-header";
          headerEl.textContent = parseLocalYMD(ymd).toLocaleDateString("sv-SE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          });
          container.insertBefore(headerEl, card);
          lastDate = ymd;
        }
      });
    }
    function wrapWeekGroups(container) {
      container.querySelectorAll(".week-group").forEach((group) => {
        const cardWrapper = group.querySelector(".card-grid-wrapper");
        const items = cardWrapper ? [...cardWrapper.children] : [...group.children];
        const header = group.querySelector(".week-header");
        if (header) container.insertBefore(header, group);
        items.forEach((child) => container.insertBefore(child, group));
        group.remove();
      });
      const children = Array.from(container.children);
      let currentGroup = null;
      children.forEach((child) => {
        if (child.classList.contains("week-header")) {
          currentGroup = doc.createElement("div");
          currentGroup.className = "week-group";
          container.appendChild(currentGroup);
          currentGroup.appendChild(child);
          const grid = doc.createElement("div");
          grid.className = "card-grid-wrapper";
          currentGroup.appendChild(grid);
        } else if (currentGroup && (child.classList.contains("day-header") || child.classList.contains("assignment"))) {
          currentGroup.querySelector(".card-grid-wrapper").appendChild(child);
        }
      });
    }
    function applyVisualGrouping(container) {
      const cards = Array.from(container.querySelectorAll(".assignment.card"));
      cards.forEach((c) => {
        c.classList.remove(
          "is-block-item",
          "is-block-first",
          "is-block-last",
          "block-color-a",
          "block-color-b"
        );
        delete c.dataset.hideDuplicate;
        c.querySelector(".spots-desc")?.remove();
      });
      if (pageType === "available" || pageType === "proposed") {
        const gameMap = /* @__PURE__ */ new Map();
        cards.forEach((card) => {
          const key = `${card.dataset.gameTimestamp}-${card.dataset.hometeam}-${card.dataset.awayteam}-${card.dataset.arena}`;
          if (!gameMap.has(key)) gameMap.set(key, []);
          gameMap.get(key).push(card);
        });
        gameMap.forEach((group) => {
          group[0].dataset.openSpots = String(group.length);
          for (let i = 1; i < group.length; i++) {
            group[i].dataset.hideDuplicate = "true";
          }
        });
        if (pageType === "available") {
          cards.forEach((card) => {
            if (card.dataset.hideDuplicate === "true") return;
            const spots = parseInt(card.dataset.openSpots || "1", 10);
            const spotsEl = doc.createElement("div");
            spotsEl.className = "spots-desc";
            spotsEl.title = spots > 1 ? `${spots} lediga domarplatser` : "1 ledig domarplats";
            spotsEl.innerHTML = `${iconSvg(spots > 1 ? "users" : "user-2", "", 14)} ${spots}`;
            const content = card.querySelector(".card-item-content");
            const placeholder = content?.querySelector(".list-view-actions-placeholder");
            if (content && placeholder) {
              content.insertBefore(spotsEl, placeholder);
            }
          });
        }
        const countEl = doc.getElementById("available-count");
        if (countEl && pageType === "available") {
          const visibleCount = cards.filter((c) => c.dataset.hideDuplicate !== "true").length;
          countEl.textContent = `(${visibleCount} unika matcher)`;
        }
      }
      const visibleCards = cards.filter((c) => c.dataset.hideDuplicate !== "true");
      for (let i = 0; i < visibleCards.length - 1; i++) {
        const c1 = visibleCards[i];
        const c2 = visibleCards[i + 1];
        if (c1.dataset.blockId && c1.dataset.blockId === c2.dataset.blockId && parseInt(c1.dataset.blockSize || "1", 10) > 1) {
          c1.classList.add("is-block-item");
          c2.classList.add("is-block-item");
        }
      }
      let lastBlockId = null;
      let evenBlock = false;
      visibleCards.forEach((card, idx) => {
        const bid = card.dataset.blockId || null;
        const bSize = parseInt(card.dataset.blockSize || "1", 10);
        if (bid && bid !== lastBlockId) {
          if (bSize > 1) evenBlock = !evenBlock;
          lastBlockId = bid;
        }
        if (bSize > 1 && card.classList.contains("is-block-item")) {
          card.classList.add(evenBlock ? "block-color-b" : "block-color-a");
          const prev = visibleCards[idx - 1];
          const next = visibleCards[idx + 1];
          if (!prev || prev.dataset.blockId !== bid) card.classList.add("is-block-first");
          if (!next || next.dataset.blockId !== bid) card.classList.add("is-block-last");
        }
      });
    }
    function sortContainerCards(container, order) {
      const content = container.querySelector(".list-view-content-wrapper") || container;
      const cards = Array.from(content.querySelectorAll(".assignment.card"));
      cards.sort((a, b) => {
        const tA = parseInt(a.dataset.gameTimestamp || "0", 10);
        const tB = parseInt(b.dataset.gameTimestamp || "0", 10);
        return order === "desc" ? tB - tA : tA - tB;
      });
      cards.forEach((c) => content.appendChild(c));
      addWeekHeaders(content);
      addDayHeaders(content);
      wrapWeekGroups(content);
      applyVisualGrouping(content);
    }
    function addListViewHeaders() {
      const lists = doc.querySelectorAll(
        "#available-games-list, #upcoming-games-list, #unhandled-games-list, #past-games-list, #proposed-games-list, #history-games-list"
      );
      lists.forEach((container) => {
        const oldHeader = container.querySelector("#enhancer-list-header");
        const oldWrapper = container.querySelector(".list-view-content-wrapper");
        if (oldWrapper) {
          while (oldWrapper.firstChild) container.appendChild(oldWrapper.firstChild);
          oldWrapper.remove();
        }
        oldHeader?.remove();
        const isAvail = container.id === "available-games-list";
        const headerHtml = `
        <div id="enhancer-list-header">
          <span class="time-info">Tid</span>
          <span class="teams-wrapper">Lag${pageType === "history" ? " (betyg per Lag + Serie)" : ""}</span>
          <span class="badge-column">Niv\xE5</span>
          <span class="series-desc">Serie</span>
          <span class="arena-desc">Hall &amp; Avst\xE5nd</span>
          <span class="colleague-desc">Kollega</span>
          <span class="details-column">Info</span>
          ${isAvail ? '<span class="spots-desc">Platser</span>' : ""}
          <span class="list-view-actions-placeholder">\xC5tg\xE4rd</span>
        </div>
      `;
        const contentWrapper = doc.createElement("div");
        contentWrapper.className = "list-view-content-wrapper";
        while (container.firstChild) contentWrapper.appendChild(container.firstChild);
        container.insertAdjacentHTML("afterbegin", headerHtml);
        container.appendChild(contentWrapper);
      });
    }
    function injectCopyUI() {
      if (pageType !== "assigned") return;
      doc.querySelectorAll("#upcoming-games-list .assignment.card, #past-games-list .assignment.card").forEach((card) => {
        const hasAction = card.querySelector(
          'a[href*="/Domare/Retreat"], a[href*="/Domarersattning"], .action-text-state, .enhancer-protocol-btn, .enhancer-compensation-btn'
        );
        if (!hasAction && !card.querySelector(".game-select-toggle")) {
          const placeholder = card.querySelector(".list-view-actions-placeholder");
          if (placeholder) {
            placeholder.innerHTML = '<button type="button" class="ibis-btn game-select-toggle">Markera</button>';
          }
        }
      });
    }
    function renderTable() {
      const tableContainer = doc.getElementById("schedule-table-container");
      if (!tableContainer) return;
      const showSpots = pageType === "available";
      const colCount = showSpots ? 10 : 9;
      const filterButtons = pageType === "assigned" ? [
        { id: "all-upcoming", label: "Alla kommande" },
        { id: "next-day", label: "N\xE4sta dag" },
        { id: "next-week", label: "N\xE4sta vecka" },
        { id: "all", label: "Alla" }
      ] : [
        { id: "all-upcoming", label: "Alla" },
        { id: "next-day", label: "N\xE4sta dag" },
        { id: "next-week", label: "N\xE4sta vecka" },
        { id: "next-month", label: "N\xE4sta m\xE5nad" }
      ];
      tableContainer.innerHTML = `
      <div class="print-header">
        <button type="button" class="ibis-btn ibis-btn-primary print-button">${iconSvg("printer", "", 15)} Skriv ut</button>
        <div class="ibis-segmented">
          ${filterButtons.map(
        (f) => `<button type="button" class="filter-button ${printFilter === f.id ? "active" : ""}" data-print-filter="${f.id}">${f.label}</button>`
      ).join("")}
        </div>
      </div>
    `;
      const buildTable = (cards) => {
        const visible = cards.filter((c) => c.dataset.hideDuplicate !== "true");
        let html = `
        <table class="schedule-table">
          <thead>
            <tr>
              <th>Tid</th>
              <th>Hemmalag</th>
              <th>Bortalag</th>
              <th>Serie</th>
              <th>Niv\xE5</th>
              <th>Hall</th>
              <th>Kollega</th>
              <th>Info</th>
              ${showSpots ? '<th class="spots-col">Platser</th>' : ""}
              <th class="actions-col">\xC5tg\xE4rd</th>
            </tr>
          </thead>
          <tbody>
      `;
        let lastDate = null;
        visible.forEach((card) => {
          const ts = parseInt(card.dataset.gameTimestamp || "0", 10);
          const gameDate = ts ? new Date(ts) : null;
          if (gameDate) {
            const dateStr = gameDate.toLocaleDateString("sv-SE", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric"
            });
            if (dateStr !== lastDate) {
              html += `<tr class="table-date-divider"><td colspan="${colCount}">${escapeHtml(dateStr)}</td></tr>`;
              lastDate = dateStr;
            }
          }
          const classes = ["game-row"];
          if (card.classList.contains("ibis-colleague-highlight")) classes.push("ibis-colleague-highlight");
          if (card.classList.contains("card-selected")) classes.push("card-selected");
          if (card.classList.contains("avoid-referee")) classes.push("avoid-referee");
          const distHtml = card.querySelector("[data-distance-slot]")?.innerHTML || "";
          const feeHtml = card.querySelector("[data-fee-slot]")?.innerHTML || "";
          const homeRatingHtml = card.querySelector('[data-team-slot="home"]')?.innerHTML || "";
          const awayRatingHtml = card.querySelector('[data-team-slot="away"]')?.innerHTML || "";
          const colRatingHtml = card.querySelector(".ibis-colleague-rating-slot")?.innerHTML || "";
          const colBadgeHtml = card.querySelector(".ibis-colleague-badge-slot")?.innerHTML || "";
          html += `
          <tr class="${classes.join(" ")}" data-enhancer-id="${escapeHtml(card.dataset.enhancerId || "")}">
            <td style="font-family:var(--ibis-font-mono);font-variant-numeric:tabular-nums;">${escapeHtml(
            card.dataset.timeStr || "--:--"
          )}</td>
            <td>${escapeHtml(card.dataset.hometeamDisplay || "")} ${homeRatingHtml}</td>
            <td>${escapeHtml(card.dataset.awayteamDisplay || "")} ${awayRatingHtml}</td>
            <td><div>${escapeHtml(card.dataset.seriesDisplay || "")}</div><div class="ibis-fee-slot">${feeHtml}</div></td>
            <td>${buildRefereeBadgeHtml(card.dataset.seriesDisplay || "")}</td>
            <td><div>${escapeHtml(card.dataset.arenaDisplay || "")}</div>${distHtml}</td>
            <td>${escapeHtml(card.dataset.colleagueDisplay || "\u2013")} ${colBadgeHtml} ${colRatingHtml}</td>
            <td>${card.querySelector(".details-column")?.innerHTML || ""}</td>
            ${showSpots ? `<td class="spots-col">${card.querySelector(".spots-desc")?.innerHTML || ""}</td>` : ""}
            <td class="actions-col">${card.querySelector(".list-view-actions-placeholder")?.innerHTML || ""}</td>
          </tr>
        `;
        });
        html += "</tbody></table>";
        return html;
      };
      const filterCardsByDateWindow = (list) => {
        if (list.length === 0) return list;
        if (printFilter === "next-day") {
          const firstDate = list[0].dataset.date;
          return list.filter((c) => c.dataset.date === firstDate);
        }
        if (printFilter === "next-week") {
          const now = /* @__PURE__ */ new Date();
          const today = now.getDay();
          const daysToMon = today === 0 ? 1 : 8 - today;
          const startNextWeek = new Date(now);
          startNextWeek.setDate(now.getDate() + daysToMon);
          startNextWeek.setHours(0, 0, 0, 0);
          const firstNext = list.find(
            (c) => parseInt(c.dataset.gameTimestamp || "0", 10) >= startNextWeek.getTime()
          );
          if (!firstNext) return [];
          const targetWeek = getWeekNumber(new Date(parseInt(firstNext.dataset.gameTimestamp || "0", 10)));
          return list.filter(
            (c) => getWeekNumber(new Date(parseInt(c.dataset.gameTimestamp || "0", 10))) === targetWeek
          );
        }
        if (printFilter === "next-month") {
          const now = /* @__PURE__ */ new Date();
          const start = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime();
          const end = new Date(now.getFullYear(), now.getMonth() + 2, 0, 23, 59, 59).getTime();
          return list.filter((c) => {
            const ts = parseInt(c.dataset.gameTimestamp || "0", 10);
            return ts >= start && ts <= end;
          });
        }
        return list;
      };
      const appendSectionTable = (title, cards) => {
        if (cards.length === 0) return;
        const h = doc.createElement("h4");
        h.style.margin = "1rem 0 0.5rem 0";
        h.innerHTML = `${title} <small style="color:#64748B;">(${cards.filter((c) => c.dataset.hideDuplicate !== "true").length})</small>`;
        const wrap = doc.createElement("div");
        wrap.style.overflowX = "auto";
        wrap.innerHTML = buildTable(cards);
        tableContainer.append(h, wrap);
      };
      if (pageType === "assigned") {
        const upcoming = filterCardsByDateWindow(
          Array.from(doc.querySelectorAll("#upcoming-games-list .assignment.card"))
        );
        const unhandled = Array.from(
          doc.querySelectorAll("#unhandled-games-list .assignment.card")
        );
        const past = printFilter === "all" ? Array.from(doc.querySelectorAll("#past-games-list .assignment.card")) : [];
        appendSectionTable("Kommande uppdrag", upcoming);
        appendSectionTable("Ohanterade uppdrag", unhandled);
        appendSectionTable("Passerade uppdrag", past);
      } else {
        const listSelector = pageType === "proposed" ? "#proposed-games-list" : pageType === "history" ? "#history-games-list" : "#available-games-list";
        const cards = filterCardsByDateWindow(
          Array.from(doc.querySelectorAll(`${listSelector} .assignment.card`))
        );
        appendSectionTable(
          pageType === "history" ? "Matchhistorik" : pageType === "proposed" ? "F\xF6reslagna uppdrag" : "Lediga uppdrag",
          cards
        );
      }
    }
    function extractAutocompleteData() {
      const suggestions = [];
      const seen = /* @__PURE__ */ new Set();
      const add = (label, value, category) => {
        if (value && !seen.has(label)) {
          seen.add(label);
          suggestions.push({ label, value: value.toLowerCase(), category });
        }
      };
      doc.querySelectorAll(".assignment.card").forEach((card) => {
        if (card.dataset.hideDuplicate === "true") return;
        add(`Hemmalag: ${card.dataset.hometeamDisplay || ""}`, card.dataset.hometeamDisplay || "", "hometeam");
        add(`Bortalag: ${card.dataset.awayteamDisplay || ""}`, card.dataset.awayteamDisplay || "", "awayteam");
        add(`Serie: ${card.dataset.seriesDisplay || ""}`, card.dataset.seriesDisplay || "", "serie");
        add(`Hall: ${card.dataset.arenaDisplay || ""}`, card.dataset.arenaDisplay || "", "hall");
        if (card.dataset.colleagueDisplay) {
          add(`Kollega: ${card.dataset.colleagueDisplay}`, card.dataset.colleagueDisplay, "kollega");
        }
        const lv = getRefereeLevel(card.dataset.seriesDisplay || "");
        if (lv?.base) add(`Beh\xF6righet: ${lv.base}`, lv.base, "level");
        if (card.dataset.dayname) {
          const d = card.dataset.dayname;
          add(`Dag: ${d.charAt(0).toUpperCase() + d.slice(1)}`, d, "day");
        }
      });
      return suggestions;
    }
    function renderActiveFilters() {
      const container = doc.getElementById("active-filters-container");
      if (!container) return;
      container.innerHTML = activeFilters.map((f, idx) => {
        const [cat, val] = f.label.split(/:(.*)/s);
        return `
          <span class="filter-pill" data-filter-idx="${idx}">
            <span class="pill-category">${escapeHtml(cat)}</span>
            ${escapeHtml((val || f.label).trim())}
            ${iconSvg("x", "", 12)}
          </span>
        `;
      }).join("");
    }
    function renderAvoidPills() {
      const container = doc.getElementById("avoid-terms-container");
      if (!container) return;
      container.innerHTML = uiPrefs.avoidTerms.map((term) => {
        const [cat, val] = term.split(/:(.*)/s);
        return `
          <span class="avoid-pill" data-remove-avoid="${escapeHtml(term)}">
            <span class="pill-category">${escapeHtml(cat)}</span>
            ${escapeHtml((val || term).trim())}
            ${iconSvg("x", "", 12)}
          </span>
        `;
      }).join("");
    }
    function applyFilter() {
      const freeText = doc.getElementById("gameFilterInput")?.value.toLowerCase().trim() || "";
      const cardsById = /* @__PURE__ */ new Map();
      doc.querySelectorAll(".assignment.card").forEach((c) => {
        if (c.dataset.enhancerId) cardsById.set(c.dataset.enhancerId, c);
      });
      doc.querySelectorAll(".assignment.card, .schedule-table .game-row").forEach((item) => {
        if (item.dataset.hideDuplicate === "true") {
          item.classList.add("enhancer-hidden");
          return;
        }
        const card = item.tagName === "TR" ? cardsById.get(item.dataset.enhancerId || "") || item : item;
        let visible = true;
        if (visible && (pageType === "available" || pageType === "proposed")) {
          const bSize = parseInt(card.dataset.blockSize || "1", 10);
          if (currentBlockSizeFilter === "3+") {
            if (bSize < 3) visible = false;
          } else if (currentBlockSizeFilter !== "all") {
            if (bSize !== parseInt(currentBlockSizeFilter, 10)) visible = false;
          }
        }
        if (visible && freeText && !(card.textContent || "").toLowerCase().includes(freeText)) {
          visible = false;
        }
        if (visible && activeFilters.length > 0) {
          const allMatch = activeFilters.every((f) => {
            switch (f.category) {
              case "hometeam":
                return (card.dataset.hometeam || "").includes(f.value);
              case "awayteam":
                return (card.dataset.awayteam || "").includes(f.value);
              case "serie":
                return (card.dataset.seriesDisplay || "").toLowerCase().includes(f.value);
              case "hall":
                return (card.dataset.arena || "").includes(f.value);
              case "kollega":
                return (card.dataset.colleague || "").includes(f.value);
              case "level":
                return (card.dataset.level || "") === f.value;
              case "day":
                return (card.dataset.dayname || "").includes(f.value);
              default:
                return (card.textContent || "").toLowerCase().includes(f.value);
            }
          });
          if (!allMatch) visible = false;
        }
        item.classList.toggle("enhancer-hidden", !visible);
      });
      doc.querySelectorAll(".week-group").forEach((g) => {
        const hasVis = Boolean(g.querySelector(".assignment.card:not(.enhancer-hidden)"));
        g.classList.toggle("enhancer-hidden", !hasVis);
      });
      doc.querySelectorAll(".day-header").forEach((divider) => {
        let next = divider.nextElementSibling;
        let hasVis = false;
        while (next && !next.matches(".day-header, .week-header")) {
          if (next.matches(".assignment.card:not(.enhancer-hidden)")) {
            hasVis = true;
            break;
          }
          next = next.nextElementSibling;
        }
        divider.classList.toggle("enhancer-hidden", !hasVis);
      });
    }
    function updateSortButtonsUI() {
      doc.querySelectorAll(".sort-available").forEach((btn) => {
        const sortBy = btn.dataset.sortby;
        const label = btn.dataset.originalLabel || btn.textContent?.trim() || "";
        if (!btn.dataset.originalLabel) btn.dataset.originalLabel = label;
        const idx = uiPrefs.activeSorts.findIndex((s) => s.sortBy === sortBy);
        if (idx >= 0) {
          const s = uiPrefs.activeSorts[idx];
          btn.classList.add("active");
          btn.innerHTML = `${escapeHtml(label)} <sup>${idx + 1}</sup> ${iconSvg(
            s.order === "asc" ? "arrow-up" : "arrow-down",
            "",
            12
          )}`;
        } else {
          btn.classList.remove("active");
          btn.textContent = label;
        }
      });
    }
    async function applyLayout(layout, persist = true) {
      uiPrefs.preferredLayout = layout;
      doc.querySelectorAll(".layout-container").forEach((c) => {
        c.classList.toggle("layout-list", layout === "list");
      });
      const tableContainer = doc.getElementById("schedule-table-container");
      const sectionsWrapper = doc.getElementById("enhancer-sections-wrapper");
      if (layout === "table") {
        if (sectionsWrapper) sectionsWrapper.style.display = "none";
        if (tableContainer) tableContainer.style.display = "block";
        renderTable();
      } else {
        if (sectionsWrapper) sectionsWrapper.style.display = "block";
        if (tableContainer) tableContainer.style.display = "none";
      }
      doc.querySelectorAll("#schedule-enhancer-controls [data-layout]").forEach((btn) => btn.classList.toggle("active", btn.dataset.layout === layout));
      if (persist) {
        await saveUiPrefs({ preferredLayout: layout });
      }
      applyFilter();
      updateDotNav();
    }
    function updateDotNav() {
      const nav = doc.getElementById("enhancer-dot-nav");
      const ul = nav?.querySelector("ul");
      if (!nav || !ul) return;
      ul.innerHTML = "";
      const headers = doc.querySelectorAll(
        '#enhancer-sections-wrapper:not([style*="display: none"]) .section-header, #enhancer-sections-wrapper:not([style*="display: none"]) .week-header'
      );
      if (headers.length < 2) {
        nav.style.display = "none";
        return;
      }
      nav.style.display = "block";
      headers.forEach((h, i) => {
        if (!h.id) h.id = `ibis-sec-${i}`;
        const li = doc.createElement("li");
        const a = doc.createElement("a");
        a.href = `#${h.id}`;
        a.dataset.tooltip = (h.querySelector("span")?.textContent || h.textContent || "").trim();
        a.addEventListener("click", (e) => {
          e.preventDefault();
          h.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        li.appendChild(a);
        ul.appendChild(li);
      });
    }
    function updateDayOptimizerView() {
      if (pageType !== "available") return;
      const sectionsWrapper = doc.getElementById("enhancer-sections-wrapper");
      if (!sectionsWrapper) return;
      const cards = Array.from(
        doc.querySelectorAll("#available-games-list .assignment.card")
      ).filter((c) => c.dataset.hideDuplicate !== "true");
      const parsedGames = cards.map((card) => {
        const series = card.dataset.seriesDisplay || "";
        const arena = card.dataset.arenaDisplay || "";
        const aCoord = arenaCoords[makeArenaKey(arena)];
        const multiTravel = settings.homeCoords && aCoord?.status === "resolved" ? estimateMultiModeTravel(settings.homeCoords, aCoord, settings, routeCache) : null;
        const colleague = card.dataset.colleagueDisplay || "";
        const fee = resolveMatchFee(series, feeOverrides);
        return {
          enhancerId: card.dataset.enhancerId || "",
          matchId: card.dataset.matchId || "",
          assignmentId: card.dataset.assignmentId || "",
          homeTeam: card.dataset.hometeamDisplay || "",
          awayTeam: card.dataset.awayteamDisplay || "",
          series,
          arena,
          arenaComplex: card.dataset.arenaComplex || normalizeArenaComplex(arena),
          colleague,
          timestamp: parseInt(card.dataset.gameTimestamp || "0", 10),
          dateYMD: card.dataset.date || "",
          timeStr: card.dataset.timeStr || "--:--",
          level: getRefereeLevel(series),
          levelWeight: parseInt(card.dataset.levelWeight || "0", 10),
          openSpots: parseInt(card.dataset.openSpots || "1", 10),
          distanceKm: multiTravel?.car.distanceKm ?? null,
          durationMin: multiTravel?.car.durationMin ?? null,
          multiTravel,
          fee,
          isRegularColleague: matchesRegularColleague(colleague, settings.regularColleague)
        };
      });
      renderDayOptimizer(
        doc,
        sectionsWrapper,
        parsedGames,
        settings,
        ratings,
        arenaCoords,
        (assignmentIds) => {
          const idSet = new Set(assignmentIds);
          doc.querySelectorAll("input.assignment-checkbox").forEach((cb) => {
            cb.checked = idSet.has(cb.value);
            cb.closest(".assignment.card")?.classList.toggle("card-selected", cb.checked);
          });
        },
        routeCache
      );
    }
    async function processMatchPage() {
      if (isProcessingDOM) return;
      isProcessingDOM = true;
      try {
        const cardContainer = getCardContainer(doc);
        if (cardContainer) {
          createSectionContainers(cardContainer.parentElement || doc.body);
          moveCardsToSections(cardContainer);
        }
        const wrapper = doc.getElementById("enhancer-sections-wrapper");
        if (wrapper) {
          prepareCards(wrapper);
        }
        if (pageType === "assigned") {
          const up = doc.getElementById("upcoming-games-list");
          const un = doc.getElementById("unhandled-games-list");
          const pa = doc.getElementById("past-games-list");
          if (up) {
            calculateBlockData(Array.from(up.querySelectorAll(".assignment.card")));
            sortContainerCards(up, "asc");
          }
          if (un) {
            calculateBlockData(Array.from(un.querySelectorAll(".assignment.card")));
            sortContainerCards(un, "desc");
          }
          if (pa) {
            calculateBlockData(Array.from(pa.querySelectorAll(".assignment.card")));
            sortContainerCards(pa, "desc");
            if (uiPrefs.pastCollapsed) {
              pa.classList.add("collapsed");
              const toggleBtn = pa.previousElementSibling?.querySelector(".toggle-btn");
              if (toggleBtn) toggleBtn.textContent = "[+]";
            }
          }
          injectCopyUI();
        } else if (pageType === "available") {
          const av = doc.getElementById("available-games-list");
          if (av) {
            const content = av.querySelector(".list-view-content-wrapper") || av;
            const cards = Array.from(content.querySelectorAll(".assignment.card"));
            calculateBlockData(cards);
            multiSort(cards, uiPrefs.activeSorts);
            cards.forEach((c) => content.appendChild(c));
            applyVisualGrouping(content);
            addWeekHeaders(content);
            addDayHeaders(content);
            wrapWeekGroups(content);
            updateSortButtonsUI();
          }
        } else if (pageType === "proposed") {
          const pr = doc.getElementById("proposed-games-list");
          if (pr) {
            const content = pr.querySelector(".list-view-content-wrapper") || pr;
            const cards = Array.from(content.querySelectorAll(".assignment.card"));
            calculateBlockData(cards);
            multiSort(cards, uiPrefs.activeSorts);
            cards.forEach((c) => content.appendChild(c));
            applyVisualGrouping(content);
            addWeekHeaders(content);
            addDayHeaders(content);
            wrapWeekGroups(content);
          }
        } else if (pageType === "history") {
          const hi = doc.getElementById("history-games-list");
          if (hi) {
            calculateBlockData(Array.from(hi.querySelectorAll(".assignment.card")));
            sortContainerCards(hi, "desc");
          }
        }
        addListViewHeaders();
        enrichCardsWithFeatures();
        updateDayOptimizerView();
        await applyLayout(uiPrefs.preferredLayout, false);
        suggestionList = extractAutocompleteData();
        filterAutocomplete?.setItems(suggestionList);
        const allArenas = Array.from(doc.querySelectorAll(".assignment.card")).map((c) => c.dataset.arenaDisplay || "").filter(Boolean);
        const syncRoutes = (coordsMap) => {
          if (!settings.homeCoords) return;
          void resolveMissingRoutes(settings.homeCoords, allArenas, coordsMap, (updatedRoutes) => {
            routeCache = updatedRoutes;
            enrichCardsWithFeatures();
            updateDayOptimizerView();
            if (uiPrefs.preferredLayout === "table") renderTable();
          });
        };
        syncRoutes(arenaCoords);
        void resolveMissingArenas(allArenas, (updatedMap) => {
          arenaCoords = updatedMap;
          enrichCardsWithFeatures();
          updateDayOptimizerView();
          if (uiPrefs.preferredLayout === "table") renderTable();
          syncRoutes(updatedMap);
        });
      } finally {
        isProcessingDOM = false;
      }
    }
    async function refreshVisualState() {
      settings = await getSettings();
      ratings = await getRatings();
      feeOverrides = await getFeeOverrides();
      arenaCoords = await getArenaCoords();
      routeCache = await getRouteCache();
      uiPrefs = await getUiPrefs();
      updateNavProfileMeta();
      applyViewWidth(uiPrefs.viewWidth);
      if (isMatchListPage) {
        renderAvoidPills();
        enrichCardsWithFeatures();
        updateDayOptimizerView();
        if (uiPrefs.preferredLayout === "table") {
          renderTable();
        }
        applyFilter();
        if (settings.homeCoords) {
          const allArenas = Array.from(doc.querySelectorAll(".assignment.card")).map((c) => c.dataset.arenaDisplay || "").filter(Boolean);
          void resolveMissingRoutes(settings.homeCoords, allArenas, arenaCoords, (updatedRoutes) => {
            routeCache = updatedRoutes;
            enrichCardsWithFeatures();
            updateDayOptimizerView();
            if (uiPrefs.preferredLayout === "table") renderTable();
          });
        }
      }
      if (pageType === "comp-summary") {
        await renderTaxCalculator(doc);
      }
    }
    function bindEvents() {
      const filterInput = doc.getElementById("gameFilterInput");
      if (filterInput) {
        filterAutocomplete = attachAutocomplete(doc, filterInput, {
          getSuggestions: (q, items) => {
            const lower = q.toLowerCase();
            return items.filter((item) => item.label.toLowerCase().includes(lower));
          },
          onSelect: (item) => {
            if (!activeFilters.some((f) => f.label === item.label)) {
              activeFilters.push(item);
            }
            renderActiveFilters();
            applyFilter();
          }
        });
        filterInput.addEventListener("input", () => applyFilter());
      }
      const avoidInput = doc.getElementById("avoidTermInput");
      if (avoidInput) {
        attachAutocomplete(doc, avoidInput, {
          maxItems: 4,
          getSuggestions: (q) => ["lag", "domare", "hall", "serie"].map((cat) => ({
            label: `${cat.charAt(0).toUpperCase() + cat.slice(1)}: ${q}`,
            value: `${cat}:${q}`,
            category: cat
          })),
          onSelect: async (item) => {
            if (!uiPrefs.avoidTerms.includes(item.value)) {
              uiPrefs = await saveUiPrefs({ avoidTerms: [...uiPrefs.avoidTerms, item.value] });
              renderAvoidPills();
              enrichCardsWithFeatures();
            }
          }
        });
      }
      doc.getElementById("block-size-filter")?.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-size]");
        if (!btn) return;
        currentBlockSizeFilter = btn.dataset.size || "all";
        doc.querySelectorAll("#block-size-filter button").forEach((b) => b.classList.toggle("active", b === btn));
        applyFilter();
      });
      doc.querySelectorAll("#schedule-enhancer-controls [data-layout]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const l = btn.dataset.layout === "table" ? "table" : "list";
          void applyLayout(l, true);
        });
      });
      doc.getElementById("width-toggle-btn")?.addEventListener("click", async () => {
        const next = uiPrefs.viewWidth === "wide" ? "compact" : "wide";
        uiPrefs = await saveUiPrefs({ viewWidth: next });
        applyViewWidth(next);
      });
      const printDrop = doc.getElementById("ibis-print-dropdown");
      const printBtnToggle = printDrop?.querySelector(".nav-dropdown-button");
      const printMenu = printDrop?.querySelector(".nav-dropdown-content");
      printBtnToggle?.addEventListener("click", (e) => {
        e.stopPropagation();
        printMenu?.classList.toggle("show");
      });
      const onDocClickCloseMenus = () => printMenu?.classList.remove("show");
      doc.addEventListener("click", onDocClickCloseMenus);
      cleanups.push(() => doc.removeEventListener("click", onDocClickCloseMenus));
      const onBodyClick = async (e) => {
        const targetEl = e.target;
        const rateBtn = targetEl.closest(".ibis-rate-btn");
        if (rateBtn) {
          e.preventDefault();
          e.stopPropagation();
          const entityType = rateBtn.dataset.rateType === "colleague" ? "colleague" : "team";
          const name = rateBtn.dataset.rateName || "";
          const series = rateBtn.dataset.rateSeries || "";
          const initialVote = rateBtn.dataset.rateVote === "down" ? "down" : "up";
          await openRatingModal(doc, { entityType, name, series, initialVote }, async (updated) => {
            ratings = updated;
            enrichCardsWithFeatures();
            if (uiPrefs.preferredLayout === "table") renderTable();
          });
          return;
        }
        const filterPill = targetEl.closest(".filter-pill");
        if (filterPill && filterPill.dataset.filterIdx !== void 0) {
          activeFilters.splice(parseInt(filterPill.dataset.filterIdx, 10), 1);
          renderActiveFilters();
          applyFilter();
          return;
        }
        const avoidPill = targetEl.closest("[data-remove-avoid]");
        if (avoidPill) {
          const term = avoidPill.dataset.removeAvoid;
          uiPrefs = await saveUiPrefs({
            avoidTerms: uiPrefs.avoidTerms.filter((t) => t !== term)
          });
          renderAvoidPills();
          enrichCardsWithFeatures();
          return;
        }
        const editFeeBtn = targetEl.closest("[data-edit-fee-series]");
        if (editFeeBtn) {
          e.preventDefault();
          e.stopPropagation();
          const series = editFeeBtn.dataset.editFeeSeries || "";
          if (series) {
            await openFeeEditModal(doc, series, (nextOverrides) => {
              feeOverrides = nextOverrides;
              enrichCardsWithFeatures();
              updateDayOptimizerView();
              if (uiPrefs.preferredLayout === "table") renderTable();
            });
          }
          return;
        }
        const protBtn = targetEl.closest(".enhancer-protocol-btn");
        if (protBtn) {
          e.preventDefault();
          await handleProtocolApproval(doc, protBtn);
          return;
        }
        const compBtn = targetEl.closest(".enhancer-compensation-btn");
        if (compBtn) {
          e.preventDefault();
          await handleCompensationRequest(doc, compBtn);
          return;
        }
        const intBtn = targetEl.closest(".enhancer-interest-btn");
        if (intBtn) {
          e.preventDefault();
          try {
            const comment = await promptForComment(doc);
            await submitInterestDirectly(win, intBtn, comment, sandboxMode);
          } catch {
          }
          return;
        }
        const cancelIntBtn = targetEl.closest(".enhancer-cancel-btn");
        if (cancelIntBtn) {
          e.preventDefault();
          await cancelInterestDirectly(win, cancelIntBtn, sandboxMode);
          return;
        }
        const withdrawBtn = targetEl.closest(".enhancer-withdraw-btn");
        if (withdrawBtn) {
          e.preventDefault();
          try {
            const comment = await promptForWithdrawalComment(doc);
            await withdrawFromGame(win, withdrawBtn, comment, sandboxMode);
          } catch {
          }
          return;
        }
        if (sandboxMode && targetEl.closest("#btnSelectAllAssignments")) {
          const cbs = Array.from(doc.querySelectorAll("input.assignment-checkbox"));
          const allChecked = cbs.length > 0 && cbs.every((c) => c.checked);
          cbs.forEach((c) => {
            c.checked = !allChecked;
            c.closest(".assignment.card")?.classList.toggle("card-selected", c.checked);
          });
          return;
        }
        const copyBtn = targetEl.closest(".copy-btn");
        if (copyBtn) {
          await copySelectedGames(doc, copyBtn);
          return;
        }
        const printBtn = targetEl.closest(".print-button");
        if (printBtn) {
          e.preventDefault();
          if (printBtn.dataset.printFilter) {
            printFilter = printBtn.dataset.printFilter;
          }
          renderTable();
          const tableContainer = doc.getElementById("schedule-table-container");
          const overlay = doc.getElementById("enhancer-print-overlay");
          if (overlay && tableContainer) {
            overlay.innerHTML = tableContainer.innerHTML;
            doc.body.classList.add("is-printing-overlay");
            const afterPrint = () => {
              doc.body.classList.remove("is-printing-overlay");
              overlay.innerHTML = "";
              win.removeEventListener("afterprint", afterPrint);
            };
            win.addEventListener("afterprint", afterPrint);
            win.print();
          }
          return;
        }
        const filterBtn = targetEl.closest(".filter-button");
        if (filterBtn && filterBtn.dataset.printFilter) {
          printFilter = filterBtn.dataset.printFilter;
          renderTable();
          applyFilter();
          return;
        }
        if (targetEl.closest("#enhancer-controls-header")) {
          const body = doc.getElementById("enhancer-controls-body");
          const icon = doc.getElementById("enhancer-controls-toggle");
          if (body && icon) {
            const collapsed = body.classList.toggle("enhancer-hidden");
            icon.classList.toggle("collapsed", collapsed);
            uiPrefs = await saveUiPrefs({ controlsCollapsed: collapsed });
          }
          return;
        }
        const sortBtn = targetEl.closest(".sort-btn");
        if (sortBtn && sortBtn.dataset.target) {
          const list = doc.getElementById(sortBtn.dataset.target);
          if (list) {
            const newOrder = sortBtn.dataset.order === "desc" ? "asc" : "desc";
            sortBtn.dataset.order = newOrder;
            sortBtn.textContent = newOrder === "desc" ? "Nyast f\xF6rst" : "\xC4ldst f\xF6rst";
            sortContainerCards(list, newOrder);
            addListViewHeaders();
          }
          return;
        }
        const toggleBtn = targetEl.closest(".toggle-btn");
        if (toggleBtn && toggleBtn.dataset.target) {
          const list = doc.getElementById(toggleBtn.dataset.target);
          if (list) {
            const isCollapsed = list.classList.toggle("collapsed");
            toggleBtn.textContent = isCollapsed ? "[+]" : "[\u2013]";
            if (list.id === "past-games-list") {
              uiPrefs = await saveUiPrefs({ pastCollapsed: isCollapsed });
            }
          }
          return;
        }
        const sortAvailBtn = targetEl.closest(".sort-available");
        if (sortAvailBtn && sortAvailBtn.dataset.sortby) {
          const sortBy = sortAvailBtn.dataset.sortby;
          const sorts = [...uiPrefs.activeSorts];
          const idx = sorts.findIndex((s) => s.sortBy === sortBy);
          if (idx === -1) {
            sorts.push({ sortBy, order: "asc" });
          } else if (sorts[idx].order === "asc") {
            sorts[idx] = { ...sorts[idx], order: "desc" };
          } else {
            sorts.splice(idx, 1);
            if (sorts.length === 0) sorts.push({ sortBy: "date", order: "asc" });
          }
          uiPrefs = await saveUiPrefs({ activeSorts: sorts });
          await processMatchPage();
          return;
        }
        const selectToggle = targetEl.closest(".game-select-toggle");
        if (selectToggle) {
          const card = selectToggle.closest(".assignment.card");
          if (card) {
            const selected = card.classList.toggle("card-selected");
            selectToggle.textContent = selected ? "Markerad" : "Markera";
            selectToggle.classList.toggle("ibis-btn-primary", selected);
          }
          const checked = doc.querySelectorAll(".assignment.card.card-selected").length;
          const copyContainer = doc.getElementById("copy-container");
          if (copyContainer) {
            copyContainer.style.display = checked > 0 ? "flex" : "none";
            const btn = doc.getElementById("copy-selected-btn");
            if (btn) btn.textContent = `Kopiera ${checked} markerade uppdrag`;
          }
          return;
        }
      };
      doc.body.addEventListener("click", onBodyClick);
      cleanups.push(() => doc.body.removeEventListener("click", onBodyClick));
      const cardContainer = getCardContainer(doc);
      if (cardContainer && isMatchListPage) {
        const obs = new MutationObserver(() => {
          if (!isProcessingDOM && cardContainer.querySelector(".assignment.card")) {
            void processMatchPage();
          }
        });
        obs.observe(cardContainer, { childList: true });
        cleanups.push(() => obs.disconnect());
      }
      const unsub = storageAdapter.subscribe(() => {
        void refreshVisualState();
      });
      cleanups.push(unsub);
    }
    applyViewWidth(uiPrefs.viewWidth);
    cleanNativeChrome();
    injectNavigation();
    injectModals();
    injectControlsPanel();
    enhanceDateSearch();
    bindEvents();
    if (isMatchListPage) {
      renderAvoidPills();
      await processMatchPage();
    }
    if (pageType === "comp-summary") {
      await renderTaxCalculator(doc);
    }
    if (pageType === "comp-assignments" || pageType === "comp-travel") {
      await mountFeeSyncPanel(doc, { sandboxMode, cleanups });
    }
    return {
      destroy() {
        cleanups.forEach((fn) => fn());
      },
      refreshFromStorage: refreshVisualState
    };
  }

  // src/extension/mv3/contentEntry.ts
  function boot() {
    if (window.__ibisEnhancerBooted) {
      return;
    }
    window.__ibisEnhancerBooted = true;
    void runMittIbisEnhancer(document, window, { sandboxMode: false });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
