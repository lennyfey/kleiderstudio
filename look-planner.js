"use strict";

const LookPlanner = (() => {
  const W = Wardrobe;
  const separates = ["top", "mid", "bottom", "shoes", "layer"];
  const dressLayers = ["dress", "mid", "shoes", "layer"];
  const editorialLayers = new Set(["blazer", "overshirt"]);
  const cutFor = {
    office: { shirt: 3.2, blouse: 3.2, tee: -1.5, tank: -2, pants: 1.5, polo: 1, pencil: 1, loafer: .8, midi: 2, pumps: .7 },
    beach: { shorts: 6, tank: 3, tee: 2.8, blouse: .5, widepants: 1.5, skirt: 1.4, jeans: -2, mini: 3, midi: 2.5, maxi: 3.5,
      sandal: 4.5, pumps: -4, boot: -4, loafer: -2, blazer: -5 },
    gala: { blazer: 2.5, pants: 1.5, pencil: 1.5, loafer: 1.5, midi: 2.8, maxi: 4, pumps: 3 },
    conference: { blazer: 2, pants: 1.5, widepants: .7, blouse: 1.4, shirt: 1.4, pencil: 1, midi: 2 },
    dinner: { blouse: 1.7, shirt: 1.2, blazer: .8, skirt: 1, loafer: 1.3, mini: 1.7, midi: 2.2, pumps: 1.7 },
    wedding: { blazer: 1.8, blouse: 1.3, pleated: 1.6, skirt: 1.6, loafer: .8, flat: .8, midi: 2.5, maxi: 2.5, pumps: 2.1 },
    everyday: { tee: 1.3, jeans: 1.2, sneaker: 1.5, cardigan: .4 },
    trip: { sneaker: 3, tee: 1.1, cargo: 1.3, widepants: 1.3, jacket: .9, polo: .8 },
    outdoor: { jacket: 2.6, boot: 2.2, cargo: 1.6, sneaker: 1, blazer: -4, loafer: -3 },
    sport: { sneaker: 4, tank: 2.4, tee: 2.2, shorts: 2.5, hoodie: 1.5, jeans: -3.5, loafer: -6, sandal: -4, pumps: -7,
      mini: -3, midi: -4, maxi: -5 }
  };
  const automaticDress = { any: "auto", office: "business", beach: "casual", gala: "blackTie",
    conference: "formal", dinner: "smart", wedding: "formal", everyday: "casual", trip: "casual",
    outdoor: "casual", sport: "sport" };
  const dressFor = {
    casual: { casual: 3, smart: .7, formal: -2.6, sport: .6 },
    smart: { casual: .25, smart: 3.4, formal: 2.3, sport: -4.5 },
    business: { casual: -1.4, smart: 4, formal: 3, sport: -6 },
    formal: { casual: -3.6, smart: 3.1, formal: 5, sport: -8 },
    blackTie: { casual: -5, smart: 2.8, formal: 5.6, sport: -9 },
    sport: { casual: 1.8, smart: -2, formal: -5, sport: 5 }
  };
  const polished = { shirt: 1.7, blouse: 1.7, pants: 1.7, pencil: 1.5, blazer: 2.3, loafer: 2.3, flat: 1.3, midi: 1.8,
    maxi: 1.8, pumps: 2.4, sandal: -2.5, shorts: -4, cargo: -2.9, hoodie: -3, denim: -2.4, sneaker: -2 };
  const tailored = new Set(["business", "formal", "blackTie"]);
  const dark = new Set(["black", "navy", "ink", "graphite"]);
  const recentWindow = 8;
  const complete = (worn) => Boolean((worn.dress || ((worn.top || worn.mid) && worn.bottom)) && worn.shoes);

  const dress = ({ occasion, dressCode }) => dressCode === "auto" ? automaticDress[occasion] : dressCode;
  const context = ({ occasion, dressCode }) => ({ occasion, dressCode });
  const sameContext = (a, b) => a.occasion === b.occasion && a.dressCode === b.dressCode;
  const contextTitle = (plan) => [
    plan.occasion !== "any" ? W.occasions[plan.occasion] : "",
    dress(plan) !== "auto" ? W.dressCodes[dress(plan)] : ""
  ].filter(Boolean).join(" · ");
  const mainIds = (pieces) => W.mainKeys.map((key) => pieces[key] ?? null);
  const signature = (ids) => ids.join("|");
  const hasHistory = (plan) => plan.recent.some((entry) => sameContext(entry, plan));
  const dressValue = (item, code) => dressFor[code] ? Math.max(...item.styles.map((style) => dressFor[code][style])) : 0;

  function remember(plan, pieces) {
    const ids = mainIds(pieces);
    const key = signature(ids);
    const recent = plan.recent.filter((entry) => !sameContext(entry, plan) || signature(entry.ids) !== key);
    recent.push({ ...context(plan), ids });
    return recent.slice(-W.MAX_RECENT_LOOKS);
  }

  function itemValue(item, profile, code, weather) {
    const climate = Weather.assess(item, profile.weather, weather);
    const dressed = dressValue(item, code);
    const purpose = cutFor[profile.plan.occasion]?.[item.cut] ?? 0;
    const detail = tailored.has(code) ? polished[item.cut] ?? 0 : code === "smart" ? (polished[item.cut] ?? 0) * .6 : 0;
    const darkTone = code === "blackTie" && ["bottom", "dress", "shoes", "layer"].includes(item.category) && dark.has(item.color) ? 1.3 : 0;
    const preference = W.styleMatch(item.styles, profile.targetStyles) * (code === "auto" ? 1.7 : .45);
    return dressed + purpose + detail + darkTone + preference + climate.score * 1.8 - (climate.weak ? 10 : 0) +
      W.conditionScore(item);
  }

  function itemOptions(order, profile, code, outlook, fixed, reuse) {
    const items = Object.fromEntries(order.map((key) => [key, profile.items.filter((item) => W.slotFor(item) === key)]));
    const hasBase = Boolean(items.top?.length || items.dress?.length);
    const shirtLayers = items.mid.some(W.isShirtLayer);
    const pinnedShirtLayer = items.mid.some((item) => fixed.has(item.id) && W.isShirtLayer(item));
    function allowable(key, item) {
      if (W.isShirtLayer(item)) return Boolean(items.top?.some(W.isBaseShirt));
      if (key === "mid") return !hasBase || Boolean(outlook?.mid) ||
        (!outlook?.hot && W.isCardigan(item.cut) && ["any", "office", "conference", "dinner", "everyday"].includes(profile.plan.occasion));
      if (key !== "layer" || outlook?.layer) return true;
      if (outlook?.hot) return false;
      if (editorialLayers.has(item.cut) && (tailored.has(code) || code === "smart" || profile.plan.occasion === "any")) return true;
      return !outlook && ["outdoor", "trip"].includes(profile.plan.occasion) && ["jacket", "overshirt", "bomber"].includes(item.cut);
    }
    return Object.fromEntries(order.map((key) => {
      const pinned = items[key].find((item) => fixed.has(item.id));
      const optional = key === "layer" || key === "mid" && hasBase;
      let candidates = pinned ? [pinned] : items[key].filter((item) => allowable(key, item));
      if (key === "top" && pinnedShirtLayer) candidates = candidates.filter(W.isBaseShirt);
      if (!pinned && (code === "formal" || code === "blackTie") && !(outlook?.wet && ["layer", "shoes"].includes(key))) {
        const polishedChoices = candidates.filter((item) => item.styles.some((style) => ["smart", "formal"].includes(style)) &&
          (polished[item.cut] ?? 0) >= 0 && !Weather.assess(item, profile.weather, outlook).weak);
        if (polishedChoices.length) candidates = key === "top" && shirtLayers
          ? [...new Set([...polishedChoices, ...candidates.filter(W.isBaseShirt)])] : polishedChoices;
      }
      const options = candidates.map((item) => {
        const layerValue = key === "layer" ? (outlook?.layer ? 5 : -5.4) :
          key === "mid" && hasBase ? (outlook?.mid ? 4.2 : outlook?.hot ? -6 : -4.1) : 0;
        const itemScore = itemValue(item, profile, code, outlook);
        // A dress covers both areas that are scored separately for a top and a bottom.
        const value = key === "dress" ? itemScore * 1.55 + 3.4 : itemScore + layerValue;
        return { item, value,
          reuse: fixed.has(item.id) ? 0 : reuse.get(item.id) ?? 0 };
      });
      const byRank = [...options].sort((a, b) => (b.value - b.reuse) - (a.value - a.reuse));
      const sample = [...new Set([
        ...byRank.slice(0, 14),
        ...[...options].sort((a, b) => b.value - a.value).slice(0, 6),
        ...(key === "top" && shirtLayers ? byRank.filter(({ item }) => W.isBaseShirt(item)).slice(0, 4) : [])
      ])];
      if (!sample.length || optional && !pinned) sample.push({ item: null, value: 0, reuse: 0 });
      return [key, sample];
    }));
  }

  function assemble(order, options) {
    const pairs = new Map();
    function pairValue(left, right) {
      const id = left.id + "|" + right.id;
      if (!pairs.has(id)) {
        const match = W.pair(left, right);
        const penalty = match.fitConcern ? 11 : match.materialConcern ? 5.2 : match.weak ? 1.25 : 0;
        pairs.set(id, match.score * .37 - penalty);
      }
      return pairs.get(id);
    }
    function harmony(items) {
      const hideTop = W.coveredByKnit(items.top, items.mid);
      const active = order.filter((slot) => items[slot]);
      let score = 0;
      for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
          const left = active[i];
          const right = active[j];
          if (hideTop && left === "top" && right !== "mid") continue;
          score += pairValue(items[left], items[right]);
        }
      }
      return score;
    }
    let beam = [{ items: {}, base: 0, reuse: 0, score: 0, rank: 0 }];
    for (const key of order) {
      const candidates = beam.flatMap((choice) => options[key]
        .filter(({ item }) => !W.isShirtLayer(item) || W.isBaseShirt(choice.items.top)).map((option) => {
        const items = { ...choice.items, [key]: option.item };
        const base = choice.base + option.value;
        const reuse = choice.reuse + option.reuse;
        const score = base + harmony(items);
        return { items, base, reuse, score, rank: score - reuse };
      }));
      // Keep both the highest quality and the most varied partial combinations.
      beam = [...new Set([
        ...[...candidates].sort((a, b) => b.rank - a.rank).slice(0, 82),
        ...candidates.sort((a, b) => b.score - a.score).slice(0, 22)
      ])];
    }
    return beam;
  }

  function note(profile, worn, code, revisited) {
    const parts = [];
    if (code === "blackTie") parts.push("Dieser Vorschlag nähert sich Black Tie mit deinen vorhandenen Teilen an.");
    else if (code !== "auto" && Object.values(worn).some((item) => item && W.mainKeys.includes(item.category) &&
      dressValue(item, code) <= -3 && !(W.slotFor(item) === "top" && W.coveredByKnit(worn.top, worn.mid)))) {
      parts.push("Einige Teile passen nur ungefähr zum gewählten Dresscode.");
    }
    if (!complete(worn)) parts.push("Ergänze fehlende Teile im Schrank.");
    if (revisited) parts.push("Die passenden Varianten wurden bereits gezeigt. Das ist ein früherer Vorschlag.");
    return parts.join(" ");
  }

  function suggest(profile) {
    const { plan } = profile;
    const excluded = W.exclusionIds(profile);
    const available = { ...profile, items: profile.items.filter((item) => !excluded.has(item.id)) };
    if (!available.items.some((item) => W.mainKeys.includes(item.category))) return null;
    const worn = W.outfit(available);
    const recent = plan.recent.filter((entry) => sameContext(entry, plan));
    const code = dress(plan);
    const needsRanking = available.items.some((item) => item.composition?.length || W.conditionScore(item) < 0 || W.isShirtLayer(item));
    if (!recent.length && plan.occasion === "any" && code === "auto" && !needsRanking) {
      const completed = W.completeOutfit(available);
      if (completed && W.mainKeys.some((key) => completed.pieces[key]))
        return { ...completed, note: note(profile, W.outfit(available, completed.pieces), code, false) };
    }

    const reuse = new Map();
    function count(ids, weight) {
      for (const id of ids) if (id) reuse.set(id, (reuse.get(id) ?? 0) + weight);
    }
    recent.slice(-recentWindow).reverse().forEach(({ ids }, index) => count(ids, 3.6 * .78 ** index));
    count(mainIds(profile.pieces), recent.length ? 1.4 : .15);

    const outlook = Weather.conditions(profile.weather);
    const fixed = new Set(plan.fixed.filter((id) => !excluded.has(id)));
    const orders = [];
    if (!fixed.has(worn.dress?.id)) orders.push(separates);
    if (!fixed.has(worn.top?.id) && !fixed.has(worn.bottom?.id) &&
      !(fixed.has(worn.mid?.id) && W.isShirtLayer(worn.mid)) && available.items.some((item) => item.category === "dress"))
      orders.push(dressLayers);
    const accessories = Object.fromEntries(W.accessoryKeys.map((key) => [key, worn[key]]));
    const assembled = orders.flatMap((order) => assemble(order, itemOptions(order, available, code, outlook, fixed, reuse))
      .map((choice) => ({ ...choice, outfit: { ...accessories, ...choice.items } })));
    const beam = assembled.some((choice) => complete(choice.outfit)) ? assembled.filter((choice) => complete(choice.outfit)) : assembled;
    const best = Math.max(...beam.map((choice) => choice.score));
    const seen = new Map(recent.map((entry, index) => [signature(entry.ids), index]));
    const candidates = beam.filter((choice) => choice.score >= best - 9).map(({ outfit, rank }) => {
      const pieces = W.piecesOf(outfit);
      return { outfit, pieces, key: signature(mainIds(pieces)), rank };
    }).filter((choice) => W.keys.some((key) => choice.pieces[key] !== profile.pieces[key]) &&
      W.mainKeys.some((key) => choice.pieces[key]));
    if (!candidates.length) return null;
    candidates.sort((a, b) => (seen.get(a.key) ?? -1) - (seen.get(b.key) ?? -1) || b.rank - a.rank);
    const choice = candidates[0];
    return { pieces: choice.pieces, note: note(profile, choice.outfit, code, seen.has(choice.key)) };
  }

  return { dress, context, contextTitle, hasHistory, remember, suggest };
})();
