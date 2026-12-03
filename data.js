"use strict";

const Wardrobe = (() => {
  const slots = {
    top: { name: "Oberteile", short: "Oberteil", icon: "shirt", cuts: { tee: "T-Shirt", shirt: "Hemd", blouse: "Bluse", polo: "Polo", tank: "Top", longsleeve: "Longsleeve" } },
    mid: { name: "Pullover", short: "Pullover", icon: "layers", cuts: { sweater: "Strickpullover", hoodie: "Hoodie", turtleneck: "Rollkragenpullover", vest: "Pullunder", cardigan: "Kurzer Cardigan", longcardigan: "Langer Cardigan" } },
    bottom: { name: "Unterteile", short: "Unterteil", icon: "pants", cuts: { pants: "Stoffhose", jeans: "Jeans", widepants: "Weite Hose", cargo: "Cargohose", shorts: "Shorts", skirt: "A-Linien-Rock", pencil: "Bleistiftrock", pleated: "Faltenrock" } },
    dress: { name: "Kleider", short: "Kleid", icon: "dress", cuts: { mini: "Minikleid", midi: "Midikleid", maxi: "Maxikleid" } },
    layer: { name: "Jacken", short: "Jacke", icon: "layers", cuts: { jacket: "Jacke", denim: "Jeansjacke", overshirt: "Overshirt", bomber: "Bomberjacke", blazer: "Blazer / Sakko", coat: "Wollmantel", peacoat: "Pea Coat / Caban", trench: "Trenchcoat", puffer: "Steppjacke" } },
    shoes: { name: "Schuhe", short: "Schuhe", icon: "shoe", cuts: { sneaker: "Sneaker", boot: "Boots", loafer: "Loafer", flat: "Ballerinas", sandal: "Sandalen", pumps: "Pumps" } },
    bag: { name: "Taschen", short: "Tasche", icon: "bag", cuts: { tote: "Shopper", crossbody: "Umhängetasche", handbag: "Handtasche", backpack: "Rucksack" } },
    belt: { name: "Gürtel", short: "Gürtel", icon: "belt", cuts: { leather: "Ledergürtel", woven: "Flechtgürtel" } },
    watch: { name: "Uhren", short: "Uhr", icon: "watch", cuts: { watch: "Armbanduhr", smartwatch: "Smartwatch" } },
    necklace: { name: "Ketten", short: "Kette", icon: "necklace", cuts: { chain: "Halskette", pendant: "Kette mit Anhänger" } }
  };

  const styles = { casual: "Casual", smart: "Smart Casual", formal: "Elegant", sport: "Sportlich" };
  const fibers = {
    cotton: "Baumwolle", organicCotton: "Bio-Baumwolle", linen: "Leinen", wool: "Wolle",
    merino: "Merinowolle", cashmere: "Kaschmir", silk: "Seide", hemp: "Hanf",
    viscose: "Viskose", modal: "Modal", lyocell: "Lyocell", polyester: "Polyester",
    recycledPolyester: "Recyceltes Polyester", polyamide: "Polyamid", acrylic: "Polyacryl",
    elastane: "Elasthan", leather: "Leder", other: "Sonstiges"
  };
  const garmentConditions = { unknown: "Nicht angegeben", veryGood: "Sehr gut", good: "Gut", worn: "Abgenutzt", repair: "Reparatur nötig" };
  const sleeves = { short: "Kurzarm", long: "Langarm", sleeveless: "Ärmellos" };
  const cardiganSleeves = { long: sleeves.long, short: sleeves.short };
  const isCardigan = (cut) => cut === "cardigan" || cut === "longcardigan";
  const sleeveChoices = (category, cut) => category === "dress" ? sleeves :
    category === "mid" && isCardigan(cut) ? cardiganSleeves : null;
  const occasions = { any: "Ohne Anlass", office: "Office", beach: "Strand", gala: "Gala", conference: "Tagung",
    dinner: "Dinner", wedding: "Hochzeit", everyday: "Freizeit", trip: "Reise", outdoor: "Outdoor", sport: "Sport" };
  const dressCodes = { auto: "Automatisch", casual: "Casual", smart: "Smart Casual", business: "Business Casual",
    formal: "Business Formal", blackTie: "Black Tie", sport: "Sportlich" };
  const figures = { male: "Männlich", female: "Weiblich" };
  const haircuts = { short: "Kurzhaar", buzz: "Sehr kurz", curls: "Locken", afro: "Offener Afro", afroPuff: "Afro-Puff mit Locken",
    curlyPony: "Afro-Zopf mit langen Locken", ponytail: "Pferdeschwanz", long: "Langes Haar", bald: "Rasierter Kopf" };
  const fits = { slim: "Schmal", regular: "Normal", relaxed: "Locker", oversized: "Oversize" };
  const patterns = { solid: "Uni", stripes: "Querstreifen", pinstripe: "Längsstreifen", checks: "Karo", dots: "Punkte", floral: "Blumen", blocks: "Colorblocking" };
  const measurements = {
    height: { name: "Körpergröße", min: 100, max: 240 },
    chest: { name: "Brustumfang", min: 45, max: 220 },
    waist: { name: "Taillenumfang", min: 45, max: 220 },
    hip: { name: "Hüftumfang", min: 45, max: 230 },
    inseam: { name: "Innenbeinlänge", min: 35, max: 125 },
    arm: { name: "Armlänge", min: 30, max: 100 },
    foot: { name: "Fußlänge", min: 12, max: 40 }
  };
  const garmentMeasurements = {
    chest: { name: "Brustumfang", flat: "Brustweite", min: 20, max: 250 },
    waist: { name: "Taillenumfang", flat: "Taillenweite", min: 20, max: 250 },
    hip: { name: "Hüftumfang", flat: "Hüftweite", min: 20, max: 250 },
    arm: { name: "Ärmellänge", min: 5, max: 110 },
    inseam: { name: "Innenbeinlänge", min: 5, max: 135 },
    foot: { name: "Schuh-Innenlänge", min: 10, max: 45 },
    length: { name: "Gesamtlänge", min: 15, max: 165 }
  };
  const measuresByGarment = {
    top: ["chest", "waist", "arm", "length"],
    mid: ["chest", "waist", "arm", "length"],
    bottom: ["waist", "hip", "inseam", "length"],
    dress: ["chest", "waist", "hip", "arm", "length"],
    layer: ["chest", "waist", "hip", "arm", "length"],
    shoes: ["foot"]
  };
  const garmentMeasureKeys = (category) => measuresByGarment[category] || [];
  const garmentMeasureName = (key, mode) => mode === "flat" && garmentMeasurements[key].flat || garmentMeasurements[key].name;
  const garmentMeasureFactor = (key, mode) => mode === "flat" && garmentMeasurements[key].flat ? 2 : 1;
  const isShirtLayer = (item) => item?.category === "top" && item.layerOverShirt === true;
  const opensOverShirt = (item) => isShirtLayer(item) && ["shirt", "blouse"].includes(item.cut);
  const slotFor = (item) => isShirtLayer(item) ? "mid" : item?.category;
  const isBaseShirt = (item) => slotFor(item) === "top" && ["tee", "tank", "longsleeve"].includes(item.cut);
  const colors = {
    black: { name: "Schwarz", hex: "#30343b", tile: "#eeede9", group: "neutral" },
    grey: { name: "Grau", hex: "#8d969c", tile: "#ecefee", group: "neutral" },
    white: { name: "Weiß", hex: "#f6f5ee", tile: "#eeeef1", group: "neutral" },
    cream: { name: "Creme", hex: "#e8dcc0", tile: "#f5f0e4", group: "neutral" },
    beige: { name: "Beige", hex: "#b89a71", tile: "#f3eddf", group: "neutral" },
    brown: { name: "Braun", hex: "#815946", tile: "#f3e9e1", group: "neutral" },
    navy: { name: "Marineblau", hex: "#354c6a", tile: "#e8edf3", group: "neutral" },
    blue: { name: "Blau", hex: "#6286aa", tile: "#e9eff7", group: "cool" },
    green: { name: "Salbeigrün", hex: "#83a78e", tile: "#e9f1e6", group: "cool" },
    olive: { name: "Olivgrün", hex: "#767e50", tile: "#edf0e1", group: "earth" },
    yellow: { name: "Gelb", hex: "#e8bf58", tile: "#fbf3d9", group: "warm" },
    orange: { name: "Orange", hex: "#d57c50", tile: "#faede3", group: "warm" },
    red: { name: "Rot", hex: "#a8424e", tile: "#f8e8e8", group: "bright" },
    rose: { name: "Rosé", hex: "#d79caa", tile: "#f8ebef", group: "soft" },
    lilac: { name: "Flieder", hex: "#a694c3", tile: "#f1edf8", group: "soft" },
    burgundy: { name: "Burgunder", hex: "#692a41", tile: "#f2e6e9", group: "earth" },
    wine: { name: "Weinrot", hex: "#852b3c", tile: "#f4e6e8", group: "earth" },
    ecru: { name: "Ecru", hex: "#dfd5b6", tile: "#f5f0e5", group: "neutral" },
    camel: { name: "Camel", hex: "#bd8957", tile: "#f4e9d9", group: "neutral" },
    graphite: { name: "Anthrazit", hex: "#4a4c54", tile: "#edecef", group: "neutral" },
    teal: { name: "Petrol", hex: "#3e6c70", tile: "#e5eef0", group: "cool" },
    emerald: { name: "Smaragd", hex: "#367454", tile: "#e5eee6", group: "cool" },
    sky: { name: "Hellblau", hex: "#a7c5dc", tile: "#e9f2f7", group: "cool" },
    rust: { name: "Rost", hex: "#ad5b3e", tile: "#f6e9e3", group: "earth" },
    mustard: { name: "Senf", hex: "#b88b2f", tile: "#f4edda", group: "earth" },
    violet: { name: "Violett", hex: "#675583", tile: "#eeeaf3", group: "soft" },
    ink: { name: "Dunkelblau", hex: "#242e45", tile: "#e9edf4", group: "neutral" }
  };

  const samples = [
    ["tee", "Sonnengelbes T-Shirt", "yellow", "casual", "top"],
    ["tee", "Salbeigrünes T-Shirt", "green", "casual", "top"],
    ["shirt", "Weißes Hemd", "white", "smart", "top"],
    ["sweater", "Cremefarbener Strickpulli", "cream", "casual", "mid"],
    ["shirt", "Hellblaues Hemd", "blue", "smart", "top"],
    ["tee", "Schwarzes T-Shirt", "black", "casual", "top"],
    ["pants", "Schwarze Stoffhose", "black", "smart", "bottom"],
    ["jeans", "Blaue Jeans", "blue", "casual", "bottom"],
    ["pants", "Beige Chino", "beige", "smart", "bottom"],
    ["shorts", "Olivgrüne Shorts", "olive", "casual", "bottom"],
    ["pants", "Rote Hose", "red", "casual", "bottom"],
    ["denim", "Jeansjacke", "blue", "casual", "layer"],
    ["coat", "Beiger Mantel", "beige", "formal", "layer"],
    ["cardigan", "Cremefarbener Cardigan", "cream", "casual", "mid"],
    ["sneaker", "Weiße Sneaker", "white", "casual", "shoes"],
    ["boot", "Schwarze Boots", "black", "smart", "shoes"],
    ["loafer", "Braune Loafer", "brown", "smart", "shoes"],
    ["peacoat", "Marineblauer Pea Coat", "navy", "smart", "layer"],
    ["shirt", "Burgunderfarbenes Karohemd", "burgundy", "casual", "top", "checks", "#eddbca"]
  ];

  const secondSamples = [
    ["tee", "Sonnengelbes T-Shirt", "yellow", "casual", "top"],
    ["tank", "Schwarzes Top", "black", "casual", "top"],
    ["blouse", "Weiße Bluse", "white", "smart", "top"],
    ["sweater", "Fliederfarbener Pullover", "lilac", "casual", "mid"],
    ["blouse", "Roséfarbene Bluse", "rose", "formal", "top"],
    ["tee", "Salbeigrünes T-Shirt", "green", "casual", "top"],
    ["pants", "Schwarze Stoffhose", "black", "smart", "bottom"],
    ["jeans", "Blaue Jeans", "blue", "casual", "bottom"],
    ["skirt", "Beiger Midirock", "beige", "smart", "bottom"],
    ["skirt", "Roter Midirock", "red", "formal", "bottom"],
    ["denim", "Jeansjacke", "blue", "casual", "layer"],
    ["coat", "Schwarzer Mantel", "black", "formal", "layer"],
    ["cardigan", "Cremefarbener Cardigan", "cream", "casual", "mid"],
    ["sneaker", "Weiße Sneaker", "white", "casual", "shoes"],
    ["boot", "Braune Boots", "brown", "smart", "shoes"],
    ["loafer", "Schwarze Loafer", "black", "formal", "shoes"],
    ["peacoat", "Burgunderfarbener Pea Coat", "burgundy", "smart", "layer"],
    ["tee", "Gestreiftes Shirt", "cream", "casual", "top", "stripes", "#364a60"],
    ["midi", "Burgunderfarbenes Midikleid", "burgundy", ["smart", "formal"], "dress", "solid", "#eedfcb", "auto", "unknown", "long"],
    ["maxi", "Salbeigrünes Maxikleid", "green", ["casual", "smart"], "dress", "solid", "#eedfcb", "auto", "unknown", "sleeveless"],
    ["sandal", "Braune Sandalen", "brown", "casual", "shoes"],
    ["pumps", "Schwarze Pumps", "black", "formal", "shoes"]
  ];

  const keys = Object.keys(slots);
  const accessoryKeys = ["bag", "belt", "watch", "necklace"];
  const mainKeys = keys.filter((key) => !accessoryKeys.includes(key));
  const earlierMainKeys = mainKeys.filter((key) => key !== "dress");
  const alternatives = { dress: ["top", "bottom"], top: ["dress"], bottom: ["dress"] };
  const accessorySamples = [
    ["crossbody", "Schwarze Umhängetasche", "black", "casual", "bag"],
    ["leather", "Brauner Ledergürtel", "brown", "smart", "belt"],
    ["watch", "Silbergraue Armbanduhr", "grey", "smart", "watch"],
    ["pendant", "Goldfarbene Kette", "mustard", "smart", "necklace"]
  ];
  const weatherSamples = [
    ["jacket", "Wasserabweisende Jacke", "olive", "casual", "layer", "solid", "#eedfcb", "medium", "both"],
    ["boot", "Wasserabweisende Boots", "black", "casual", "shoes", "solid", "#eedfcb", "warm", "water"]
  ];
  const emptyPieces = () => Object.fromEntries(keys.map((key) => [key, null]));
  const MAX_ITEMS = 300;
  const MAX_LOOKS = 300;
  const MAX_FILE = 12_000_000;
  const MAX_RECENT_LOOKS = 36;
  const has = (obj, key) => typeof key === "string" && Object.hasOwn(obj, key);
  const validStyles = (value, optional = false) => Array.isArray(value) && (optional || value.length > 0) &&
    value.length <= Object.keys(styles).length && new Set(value).size === value.length && value.every((key) => has(styles, key));
  const styleNames = (value) => value.map((key) => styles[key]).join(", ");
  const validHex = (value) => typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
  const baseAvatar = (figure) => ({ hair: figure === "female" ? "long" : "short", skin: figure === "female" ? "#c59376" : "#bb8d73", hairColor: "#3d2d28" });
  const basePlan = () => ({ occasion: "any", dressCode: "auto", fixed: [], excluded: [], excludedMaterials: [], recent: [] });
  function defaults() {
    const profiles = [samples, secondSamples].map((list, index) => {
      const id = "profil-" + (index + 1);
      const items = list.concat(accessorySamples, weatherSamples).map(([cut, name, color, style, category, pattern = "solid", accent = "#eedfcb",
        warmth = "auto", protection = "unknown", sleeve], i) => ({
        id: id + "-teil-" + (i + 1), cut, name, color, styles: Array.isArray(style) ? [...style] : [style], category, pattern, accent,
        fit: "regular", customColor: "", colorName: "", warmth, protection, demo: true, favorite: false, addedAt: null,
        composition: [], valueCents: null, condition: "unknown", layerOverShirt: false, dimensions: {},
        ...(sleeveChoices(category, cut) ? { sleeve: sleeve || "long" } : {})
      }));
      const pieces = { ...emptyPieces(), top: items[0].id, bottom: items[6].id };
      const figure = index === 0 ? "male" : "female";
      return { id, name: "Person " + (index + 1), figure, avatar: baseAvatar(figure), measures: {}, weather: Weather.empty(),
        items, looks: [], pieces, targetStyles: [], matchOnly: false, plan: basePlan() };
    });
    return { version: 8, active: profiles[0].id, profiles };
  }

  const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const idValue = (value) => typeof value === "string" && /^[a-zA-Z0-9_-]{1,65}$/.test(value);
  const nameValue = (value, max) => typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
  function parseDecimal(value) {
    const input = String(value).trim();
    if (!input) return null;
    if (!/^[+−-]?\d+(?:[.,]\d+)?$/.test(input)) return NaN;
    return Number(input.replace(",", ".").replace("−", "-"));
  }

  const percentage = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });
  const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
  const validValue = (value) => value === null || (Number.isSafeInteger(value) && value >= 0 && value <= 99_999_999_999);
  const valueText = (cents) => cents === null ? "" : currency.format(cents / 100);
  const partUnits = (percent) => Math.round(percent * 100);
  const validPercent = (percent) => Number.isFinite(percent) && percent > 0 && percent <= 100 && partUnits(percent) / 100 === percent;
  const compositionText = (composition) => (composition || [])
    .map(({ fiber, percent }) => percentage.format(percent) + " % " + fibers[fiber]).join(", ");

  function parseValue(value) {
    const text = String(value ?? "").trim();
    if (!text) return null;
    const amount = text.replace(/\s*€$/, "");
    const ungrouped = /^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d{1,2})?$/.test(amount) ? amount.replaceAll(".", "") : amount;
    if (!/^\d+(?:[.,]\d{1,2})?$/.test(ungrouped)) return NaN;
    const [euros, cents = ""] = ungrouped.split(/[.,]/);
    const total = Number(euros) * 100 + Number(cents.padEnd(2, "0"));
    return validValue(total) ? total : NaN;
  }

  function validComposition(composition) {
    if (!Array.isArray(composition) || composition.length > Object.keys(fibers).length) return false;
    if (!composition.length) return true;
    const seen = new Set();
    let total = 0;
    for (const part of composition) {
      if (!object(part) || !has(fibers, part.fiber) || seen.has(part.fiber) ||
        !validPercent(part.percent)) return false;
      seen.add(part.fiber);
      total += partUnits(part.percent);
    }
    return total === 10_000;
  }

  function validMaterialRules(rules) {
    return Array.isArray(rules) && rules.length <= Object.keys(fibers).length &&
      rules.every((rule) => object(rule) && has(fibers, rule.fiber) && validPercent(rule.percent)) &&
      new Set(rules.map((rule) => rule.fiber)).size === rules.length;
  }

  function excludedByMaterial(item, rules) {
    return rules.some(({ fiber, percent }) => {
      const family = fiber === "polyester" ? [fiber, "recycledPolyester"] :
        fiber === "cotton" ? [fiber, "organicCotton"] : [fiber];
      return partUnits(fiberShare(item, ...family)) >= partUnits(percent);
    });
  }

  function exclusionIds(profile) {
    const excluded = new Set(profile.plan.excluded);
    const rules = profile.plan.excludedMaterials;
    if (rules.length) for (const item of profile.items) if (excludedByMaterial(item, rules)) excluded.add(item.id);
    return excluded;
  }

  function validGarmentMeasure(key, value) {
    const range = garmentMeasurements[key];
    return Boolean(range) && Number.isFinite(value) && value >= range.min && value <= range.max;
  }

  function check(condition, message) {
    if (!condition) throw new Error(message);
  }

  function validated(raw) {
    check(object(raw) && [1, 2, 3, 4, 5, 6, 7, 8].includes(raw.version), "Die Datei hat kein unterstütztes Kleiderstudio-Format (Version 1 bis 8).");
    const legacy = raw.version === 1;
    const beforeWeather = raw.version < 3;
    const beforePlanning = raw.version < 5;
    const beforeDresses = raw.version < 6;
    const beforeMaterials = raw.version < 7;
    const beforeLayers = raw.version < 8;
    check(Array.isArray(raw.profiles) && raw.profiles.length === 2, "Die Sicherung muss genau zwei Profile enthalten.");
    const seenProfiles = new Set();
    const seenPhotos = new Set();
    const profiles = raw.profiles.map((profile, index) => {
      const label = "Profil " + (index + 1) + ": ";
      check(object(profile) && idValue(profile.id) && !seenProfiles.has(profile.id) && nameValue(profile.name, 30) && has(figures, profile.figure), label + "Name, Figur oder ID ist ungültig.");
      seenProfiles.add(profile.id);
      const targetStyles = beforeDresses ? (profile.style === "any" ? [] : [profile.style]) : profile.targetStyles;
      check(validStyles(targetStyles, true) && typeof profile.matchOnly === "boolean", label + "Die Studio-Einstellungen sind ungültig.");
      const avatar = legacy ? baseAvatar(profile.figure) : profile.avatar;
      check(object(avatar) && has(haircuts, avatar.hair) && validHex(avatar.skin) && validHex(avatar.hairColor), label + "Die Figur enthält ungültige Angaben.");
      const recorded = legacy ? {} : profile.measures;
      check(object(recorded) && Object.keys(recorded).every((key) => has(measurements, key) && validMeasure(key, recorded[key])), label + "Die Körpermaße sind ungültig.");
      const weather = beforeWeather ? Weather.empty() : profile.weather;
      check(Weather.valid(weather), label + "Die Wetterangaben sind ungültig.");
      check(Array.isArray(profile.items) && profile.items.length <= MAX_ITEMS, label + "Die Liste der Kleidungsstücke ist ungültig oder zu groß.");
      const itemsById = new Map();
      const items = profile.items.map((item, i) => {
        const movedToMid = (legacy && item?.category === "top" && item.cut === "sweater") ||
          (beforeDresses && item?.category === "layer" && isCardigan(item.cut));
        const category = movedToMid ? "mid" : item?.category;
        const itemStyles = beforeDresses ? [item?.style] : item?.styles;
        const sleeveOptions = sleeveChoices(category, item?.cut);
        const sleeve = sleeveOptions && beforeDresses ? Object.keys(sleeveOptions)[0] : item?.sleeve;
        const favorite = beforeDresses ? false : item?.favorite ?? false;
        const addedAt = beforeDresses ? null : item?.addedAt ?? null;
        const composition = beforeMaterials || item?.composition === undefined ? [] : item.composition;
        const valueCents = beforeMaterials ? null : item?.valueCents ?? null;
        const condition = beforeMaterials || item?.condition === undefined ? "unknown" : item.condition;
        const layerOverShirt = beforeLayers || item?.layerOverShirt === undefined ? false : item.layerOverShirt;
        const dimensions = beforeLayers || item?.dimensions === undefined ? {} : item.dimensions;
        const accent = legacy ? "#eedfcb" : item?.accent;
        const pattern = legacy ? "solid" : item?.pattern;
        const fit = legacy ? "regular" : item?.fit;
        const customColor = legacy ? "" : item?.customColor;
        const colorName = legacy ? "" : item?.colorName;
        const warmth = beforeWeather ? "auto" : item?.warmth;
        const protection = beforeWeather ? "unknown" : item?.protection;
        const photo = raw.version >= 4 ? item?.photo : undefined;
        check(object(item) && idValue(item.id) && !itemsById.has(item.id) && nameValue(item.name, 48) &&
          has(slots, category) && has(slots[category].cuts, item.cut) &&
          has(colors, item.color) && validStyles(itemStyles) && has(patterns, pattern) && has(fits, fit) &&
          validHex(accent) && (customColor === "" || validHex(customColor)) && (colorName === "" || nameValue(colorName, 30)) &&
          has(Weather.warmth, warmth) && has(Weather.protection, protection) &&
          (sleeveOptions ? has(sleeveOptions, sleeve) : sleeve === undefined) &&
          typeof favorite === "boolean" && (addedAt === null || (Number.isSafeInteger(addedAt) && addedAt > 0 && addedAt <= 8.64e15)) &&
          (item.demo === undefined || typeof item.demo === "boolean"),
        label + "Kleidungsstück " + (i + 1) + " enthält ungültige Angaben.");
        check(validComposition(composition) && validValue(valueCents) && has(garmentConditions, condition),
          label + "Kleidungsstück " + (i + 1) + " enthält ungültige Material-, Zustands- oder Wertangaben.");
        check(typeof layerOverShirt === "boolean" && (!layerOverShirt || category === "top") && object(dimensions) &&
          Object.keys(dimensions).every((key) => garmentMeasureKeys(category).includes(key) && validGarmentMeasure(key, dimensions[key])),
        label + "Kleidungsstück " + (i + 1) + " enthält ungültige Maße oder Angaben zur Schicht.");
        const clean = { id: item.id, name: item.name.trim(), category, cut: item.cut, color: item.color, styles: [...itemStyles], pattern, fit,
          accent: accent.toLowerCase(), customColor: customColor.toLowerCase(), colorName: colorName.trim(), warmth, protection,
          demo: item.demo === true, favorite, addedAt, ...(sleeveOptions ? { sleeve } : {}),
          composition: composition.map(({ fiber, percent }) => ({ fiber, percent })), valueCents, condition,
          layerOverShirt, dimensions: { ...dimensions } };
        if (photo !== undefined) {
          check(idValue(photo) && !seenPhotos.has(photo), label + "Kleidungsstück " + (i + 1) + " hat einen ungültigen Fotoverweis.");
          seenPhotos.add(photo);
          clean.photo = photo;
        }
        if (raw.version >= 4 && item.soleColor !== undefined) {
          check(category === "shoes" && validHex(item.soleColor), label + "Kleidungsstück " + (i + 1) + " hat eine ungültige Sohlenfarbe.");
          clean.soleColor = item.soleColor.toLowerCase();
        }
        itemsById.set(clean.id, clean);
        return clean;
      });

      function cleanPieces(value, history = false) {
        check(object(value), label + "Ein Outfit hat ein ungültiges Format.");
        const result = emptyPieces();
        let migratedMid;
        for (const key of keys) {
          if (beforeDresses && key === "dress") continue;
          if (history && accessoryKeys.includes(key)) continue;
          if (legacy && (key === "mid" || accessoryKeys.includes(key))) continue;
          const id = value[key];
          const item = itemsById.get(id);
          const migrated = item?.category === "mid" && ((legacy && key === "top" && item.cut === "sweater") ||
            (beforeDresses && key === "layer" && isCardigan(item.cut)));
          if (history && id !== null && !migrated && slotFor(item) !== key) return null;
          check(id === null || (idValue(id) && (slotFor(item) === key || migrated)), label + "Ein Outfit verweist auf ein fehlendes oder falsch einsortiertes Teil.");
          if (migrated) migratedMid ??= id;
          else result[key] = id;
        }
        result.mid ??= migratedMid ?? null;
        if (history && result.dress && (result.top || result.bottom)) return null;
        check(!result.dress || (!result.top && !result.bottom), label + "Kleid und separates Ober- oder Unterteil können nicht gleichzeitig gespeichert werden.");
        return result;
      }

      function cleanContext(value) {
        check(object(value) && has(occasions, value.occasion) && has(dressCodes, value.dressCode),
          label + "Anlass oder Dresscode ist ungültig.");
        return { occasion: value.occasion, dressCode: value.dressCode };
      }

      const pieces = cleanPieces(profile.pieces);
      const planning = beforePlanning ? basePlan() : profile.plan;
      const context = cleanContext(planning);
      check(Array.isArray(planning.fixed) && planning.fixed.length <= mainKeys.length && planning.fixed.every(idValue) &&
        new Set(planning.fixed).size === planning.fixed.length, label + "Die fixierten Kleidungsstücke sind ungültig.");
      const exclusions = beforeMaterials ? [] : planning.excluded;
      check(Array.isArray(exclusions) && exclusions.length <= MAX_ITEMS && exclusions.every(idValue) &&
        new Set(exclusions).size === exclusions.length, label + "Die ausgeschlossenen Kleidungsstücke sind ungültig.");
      const excluded = new Set(exclusions.filter((id) => itemsById.has(id)));
      const excludedMaterials = beforeLayers ? [] : planning.excludedMaterials;
      check(validMaterialRules(excludedMaterials), label + "Die Materialausschlüsse sind ungültig.");
      check(Array.isArray(planning.recent) && planning.recent.length <= MAX_RECENT_LOOKS,
        label + "Der Vorschlagsverlauf ist ungültig oder zu groß.");
      const historyKeys = beforeDresses ? earlierMainKeys : mainKeys;
      const recent = planning.recent.flatMap((entry) => {
        const context = cleanContext(entry);
        check(Array.isArray(entry.ids) && entry.ids.length === historyKeys.length && entry.ids.every((id) => id === null || idValue(id)),
          label + "Der Vorschlagsverlauf enthält einen ungültigen Look.");
        const pieces = cleanPieces(Object.fromEntries(historyKeys.map((key, index) => [key, entry.ids[index]])), true);
        const ids = pieces && mainKeys.map((key) => pieces[key]);
        return ids?.some(Boolean) ? [{ ...context, ids }] : [];
      });
      const plan = { ...context, fixed: planning.fixed.filter((id) => !excluded.has(id) &&
        mainKeys.some((key) => pieces[key] === id) && !excludedByMaterial(itemsById.get(id), excludedMaterials)),
        excluded: [...excluded], excludedMaterials: excludedMaterials.map(({ fiber, percent }) => ({ fiber, percent })), recent };

      check(Array.isArray(profile.looks) && profile.looks.length <= MAX_LOOKS, label + "Die Liste gespeicherter Looks ist ungültig oder zu groß.");
      const lookIds = new Set();
      const looks = profile.looks.map((look, i) => {
        check(object(look) && idValue(look.id) && !lookIds.has(look.id) && nameValue(look.name, 48),
          label + "Look " + (i + 1) + " enthält ungültige Angaben.");
        lookIds.add(look.id);
        const pieces = cleanPieces(look.pieces);
        check(keys.some((key) => pieces[key]), label + "Ein gespeicherter Look enthält kein Kleidungsstück.");
        const context = !beforePlanning && look.context !== undefined ? cleanContext(look.context) : undefined;
        return { id: look.id, name: look.name.trim(), pieces, ...(context ? { context } : {}) };
      });
      return { id: profile.id, name: profile.name.trim(), figure: profile.figure, avatar: { hair: avatar.hair, skin: avatar.skin.toLowerCase(), hairColor: avatar.hairColor.toLowerCase() },
        measures: { ...recorded }, weather: { temperature: weather.temperature, sky: weather.sky, precipitation: weather.precipitation, wind: weather.wind },
        items, looks, pieces, targetStyles: [...targetStyles], matchOnly: profile.matchOnly, plan };
    });
    check(seenProfiles.has(raw.active), "Das aktive Profil fehlt in dieser Sicherung.");
    return { version: 8, active: raw.active, profiles };
  }

  function newId() {
    if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
    return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  }

  function outfit(profile, pieces = profile.pieces, items = new Map(profile.items.map((item) => [item.id, item]))) {
    return Object.fromEntries(keys.map((key) => {
      const item = items.get(pieces[key]);
      return [key, slotFor(item) === key ? item : null];
    }));
  }

  function piecesOf(worn) {
    return Object.fromEntries(keys.map((key) => [key, worn[key]?.id ?? null]));
  }

  function withPiece(pieces, key, value) {
    const result = { ...pieces, [key]: value };
    if (value) for (const other of alternatives[key] || []) result[other] = null;
    return result;
  }

  function occupied(pieces, key) {
    return Boolean(pieces[key] || (alternatives[key] || []).some((other) => pieces[other]));
  }

  function searchFor(query) {
    const fold = (value) => value.toLocaleLowerCase("de").replace(/ß/g, "ss").normalize("NFD").replace(/\p{M}/gu, "");
    const expand = (value) => fold(value.toLocaleLowerCase("de").replace(/[äöü]/g, (letter) => ({ ä: "ae", ö: "oe", ü: "ue" })[letter]));
    const words = fold(query).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return () => true;
    return (item) => {
      const details = [item.name, itemColor(item).name, styleNames(item.styles), patterns[item.pattern], fits[item.fit],
        compositionText(item.composition), item.condition !== "unknown" ? garmentConditions[item.condition] : "",
        isShirtLayer(item) ? "Über einem Shirt tragen" : "",
        slots[item.category].name, slots[item.category].cuts[item.cut], sleeves[item.sleeve], isCardigan(item.cut) ? "Kardigan Strickjacke" : "",
        item.warmth === "auto" ? "" : Weather.warmth[item.warmth],
        ["unknown", "none"].includes(item.protection) ? "" : Weather.protection[item.protection]].join(" ");
      const plain = fold(details);
      const expanded = expand(details);
      return words.every((word) => plain.includes(word) || expanded.includes(word));
    };
  }

  function classify(hex) {
    const [r, g, b] = [1, 3, 5].map((position) => parseInt(hex.slice(position, position + 2), 16));
    const max = Math.max(r, g, b);
    const span = max - Math.min(r, g, b);
    if (span < 28 || max < 60) return "neutral";
    if (max === g || (max === b && g > r * 1.13)) return "cool";
    if (max === r && g > b * 1.16) return max < 170 ? "earth" : "warm";
    if (max === r && g < b * .9 && max < 145) return "earth";
    if (max > 180 && span < 95) return "soft";
    return max === b ? "soft" : "bright";
  }

  function itemColor(item) {
    const preset = colors[item.color];
    if (!item.customColor) return preset;
    const hex = item.customColor;
    return { name: item.colorName || hex.toUpperCase(), hex, tile: preset.tile, group: classify(hex) };
  }

  function validMeasure(key, value) {
    const range = measurements[key];
    return Boolean(range) && Number.isFinite(value) && value >= range.min && value <= range.max;
  }

  function colorMatch(a, b) {
    if (a.hex === b.hex) return { score: 2, reason: "Gleiche Farbtöne verbinden die Teile." };
    const first = a.group;
    const second = b.group;
    if ([first, second].includes("neutral")) return { score: 3, reason: a.name + " und " + b.name + " lassen sich durch den neutralen Ton leicht kombinieren." };
    if (first === second || first === "earth" || second === "earth" || (first === "soft" && second === "cool") || (first === "cool" && second === "soft")) {
      return { score: 2, reason: "Die verwandten oder gedeckten Farbtöne wirken stimmig zusammen." };
    }
    if ((first === "warm" && second === "cool") || (first === "cool" && second === "warm")) {
      return { score: 1, reason: "Die Farben erzeugen einen sichtbaren Warm-Kalt-Kontrast." };
    }
    return { score: -2, reason: "Die kräftigen Farbtöne konkurrieren miteinander. Ein neutraler Ton bringt Ruhe in die Kombination." };
  }

  function stylePair(a, b) {
    if (a === b) return 2;
    if ([a, b].includes("smart") && ![a, b].includes("sport")) return 1;
    if ([a, b].includes("casual") && [a, b].includes("sport")) return 1;
    return -2;
  }

  function styleMatch(a, b) {
    if (!a.length || !b.length) return 0;
    return Math.max(...a.flatMap((first) => b.map((second) => stylePair(first, second))));
  }

  const showsCollar = (top, mid) => top && ["shirt", "blouse", "polo"].includes(top.cut) && !["hoodie", "turtleneck"].includes(mid?.cut);
  const coveredByKnit = (top, mid) => top && mid && !isShirtLayer(mid) && mid.cut !== "vest" && !showsCollar(top, mid);
  const fiberShare = (item, ...keys) => (item?.composition || []).reduce((total, part) =>
    total + (keys.includes(part.fiber) ? part.percent : 0), 0);
  const conditionScore = (item) => item.condition === "repair" ? -4 : item.condition === "worn" ? -1 : 0;

  function materialLayer(top, mid) {
    if (!top || !mid || isShirtLayer(mid) || mid.cut === "vest") return null;
    if (["shirt", "blouse", "polo"].includes(top.cut) && fiberShare(top, "linen") >= 70) {
      return { score: -5, reason: "Zu diesem Pullover empfiehlt Kleiderstudio eher ein leichtes Shirt als das Leinenhemd." };
    }
    if (["tee", "tank", "longsleeve"].includes(top.cut) && fiberShare(top, "cotton", "organicCotton") >= 60 &&
      fiberShare(mid, "polyester", "recycledPolyester") >= 60) {
      return { score: .8, reason: "Das Baumwollshirt liegt als Basisschicht unter dem Polyesterteil." };
    }
    return null;
  }

  function pair(a, b) {
    const parts = Object.fromEntries([[slotFor(a), a], [slotFor(b), b]]);
    const { top, mid, layer, bottom, dress } = parts;
    const hiddenTop = coveredByKnit(top, mid);
    const color = hiddenTop ? { score: 0, reason: "" } : colorMatch(itemColor(a), itemColor(b));
    const sharedStyle = hiddenTop ? 0 : styleMatch(a.styles, b.styles);
    let layerScore = 0;
    let layerReason = "";
    if (isShirtLayer(mid) && (top || dress)) {
      layerScore = isBaseShirt(top) ? 2 : -4;
      layerReason = layerScore > 0 ? "Das markierte Oberteil liegt als Schicht über dem Shirt." :
        "Für das markierte Oberteil ist ein Shirt als Basis vorgesehen.";
    } else if (mid && isCardigan(mid.cut) && (top || dress)) {
      layerScore = 2;
      layerReason = "Der Cardigan liegt geschlossen über " + (dress ? "dem Kleid" : "dem Oberteil") + ".";
    } else if (top && mid) {
      layerScore = 2;
      layerReason = showsCollar(top, mid)
        ? "Pullover und Hemd lassen sich übereinander tragen. Der Kragen bleibt sichtbar."
        : "Der Pullover liegt als eigene Schicht über dem Oberteil.";
    } else if (mid && layer) {
      const tight = layer.fit === "slim" || (layer.fit === "regular" && mid.cut === "hoodie" && layer.cut === "blazer");
      layerScore = tight ? -2 : 2;
      layerReason = tight ? "Diese Jacke kann über dem Pullover eng sitzen. Prüfe die Mehrweite." : "Die Jacke liegt als äußere Schicht über dem Pullover.";
    } else if (layer && (dress || (bottom && ["skirt", "pleated"].includes(bottom.cut))) && ["coat", "peacoat", "trench"].includes(layer.cut)) {
      layerScore = layer.fit === "slim" ? -2 : 2;
      layerReason = layerScore < 0 ? "Prüfe am Saum, ob der schmale Mantel genügend Platz lässt." :
        "Der Mantel fällt über " + (dress ? "das Kleid" : "den Rock") + ".";
    }
    const material = materialLayer(top, mid);
    const materialConcern = material?.score < 0;
    const weak = color.score < 0 || sharedStyle < 0 || layerScore < 0 || materialConcern;
    const patternsTogether = !hiddenTop && a.pattern !== "solid" && b.pattern !== "solid";
    const reason = layerScore < 0 ? layerReason : material?.reason || (color.score < 0 ? color.reason :
      sharedStyle < 0 ? "Die Teile mischen unterschiedliche Stile. Für einen einheitlichen Look wähle einen ähnlichen Stil." :
      layerReason || color.reason);
    return { score: color.score + sharedStyle + layerScore + (material?.score ?? 0) - (patternsTogether ? 1 : 0),
      weak, fitConcern: layerScore < 0, materialConcern, reason };
  }

  function rate(item, worn, targetStyles, weather) {
    const slot = slotFor(item);
    const changed = withPiece(worn, slot, item);
    const { top, mid } = changed;
    const peers = Object.values(changed).filter((other) => other && slotFor(other) !== slot);
    let relevantPeers = peers;
    if (coveredByKnit(top, mid)) {
      if (slot === "top") relevantPeers = peers.filter((other) => slotFor(other) === "mid");
      else if (slot !== "mid") relevantPeers = peers.filter((other) => slotFor(other) !== "top");
    }
    const scores = relevantPeers.map((other) => pair(item, other));
    const style = styleMatch(item.styles, targetStyles);
    const climate = Weather.assess(item, weather);
    const score = (scores.length ? scores.reduce((total, match) => total + match.score, 0) / scores.length : 0) +
      style + climate.score + conditionScore(item);
    return {
      score, relevant: scores.length > 0 || targetStyles.length > 0 || climate.score > 0,
      weatherScore: climate.score, compatible: !climate.weak && style >= 0 && scores.every((match) => !match.weak)
    };
  }

  function outfitTip(worn, targetStyles) {
    const items = Object.values(worn).filter(Boolean);
    const visible = coveredByKnit(worn.top, worn.mid) ? items.filter((item) => slotFor(item) !== "top") : items;
    const pairs = visible.flatMap((item, i) => visible.slice(i + 1).map((other) => pair(item, other)));
    if (isShirtLayer(worn.mid) && !isBaseShirt(worn.top)) {
      return { title: "Shirt darunter wählen", body: "Wähle zu „" + worn.mid.name + "“ ein T-Shirt, Top oder Longsleeve als Basis." };
    }
    const fitConcern = pairs.find((entry) => entry.fitConcern);
    if (fitConcern) return { title: "Passform prüfen", body: fitConcern.reason };
    const repair = items.find((item) => item.condition === "repair");
    if (repair) return { title: "Zustand prüfen", body: "Bei „" + repair.name + "“ ist eine Reparatur vermerkt." };
    const material = materialLayer(worn.top, worn.mid);
    if (material) return { title: "Stoffe schichten", body: material.reason };
    if (worn.belt && (worn.bottom || worn.dress) && worn.mid && !opensOverShirt(worn.mid)) {
      return isCardigan(worn.mid.cut)
        ? { title: "Gürtel unter dem Cardigan", body: "Der geschlossene Cardigan bedeckt Gürtel und Schnalle." }
        : { title: "Gürtel unter dem Pullover", body: "Der Pullover bedeckt Gürtel und Schnalle. Ohne Pullover sitzt der Gürtel sichtbar am Bund." };
    }
    if (targetStyles.length && visible.some((item) => styleMatch(item.styles, targetStyles) < 0)) {
      return { title: "Stil abstimmen", body: "Mindestens ein Teil passt wenig zur Auswahl „" + styleNames(targetStyles) + "“. „Nur passende“ hilft bei der Suche nach Alternativen." };
    }
    const base = worn.top || worn.dress || worn.mid;
    if (fiberShare(base, "polyester", "recycledPolyester") >= 60) {
      const note = "Nach starkem Schwitzen kann Polyester intensiver riechen als Baumwolle.";
      return { title: "Pflegehinweis", body: note + (base.category === "mid"
        ? " Bei kühlem Wetter kannst du ein leichtes Baumwollshirt darunter ausprobieren."
        : " Orientiere dich beim Waschen am Pflegeetikett."),
      source: "https://pubmed.ncbi.nlm.nih.gov/25128346/" };
    }
    if (items.length < 2) return { title: "Stiltipp", body: "Kombiniere zwei Teile, um Hinweise zu Farben, Stil und Schichten zu sehen." };
    const match = pairs.find((entry) => entry.weak) || (worn.top && worn.mid && pair(worn.top, worn.mid)) ||
      (worn.mid && worn.layer && pair(worn.mid, worn.layer)) || (worn.layer && worn.bottom && pair(worn.layer, worn.bottom)) || pairs[0];
    return match ? { title: match.weak ? "Das kannst du ausprobieren" : "Darum passt’s", body: match.reason } :
      { title: "Stiltipp", body: "Wähle ein weiteres sichtbares Teil für einen Vergleich." };
  }

  function removeItemReferences(profile, ids) {
    const removed = new Set(ids);
    const clean = (pieces) => Object.fromEntries(keys.map((key) => [key, removed.has(pieces[key]) ? null : pieces[key]]));
    profile.pieces = clean(profile.pieces);
    profile.looks = profile.looks.map((look) => ({ ...look, pieces: clean(look.pieces) }))
      .filter((look) => keys.some((key) => look.pieces[key]));
  }

  function moveItemReferences(profile, item, slot) {
    const previous = slotFor(item);
    const move = (pieces) => {
      if (pieces[previous] !== item.id) return pieces;
      const rest = withPiece(pieces, previous, null);
      return occupied(rest, slot) ? rest : withPiece(rest, slot, item.id);
    };
    profile.pieces = move(profile.pieces);
    profile.looks = profile.looks.map((look) => ({ ...look, pieces: move(look.pieces) }));
  }

  function completeOutfit(profile) {
    const worn = outfit(profile);
    const clothes = Object.fromEntries(mainKeys.map((key) => [key, worn[key]]));
    const weather = profile.weather;
    const outlook = Weather.conditions(weather);
    const fixed = new Set(profile.plan.fixed);
    function option(key, excluded) {
      let best;
      for (const item of profile.items) {
        if (slotFor(item) !== key || item.id === excluded || (isShirtLayer(item) && !isBaseShirt(clothes.top))) continue;
        const match = rate(item, clothes, profile.targetStyles, weather);
        if (match.compatible && (!best || match.score > best.score)) best = { item, score: match.score };
      }
      return best?.item;
    }

    let added = 0;
    if (!clothes.dress && !clothes.top && !clothes.bottom && !clothes.mid &&
      !profile.items.some((item) => slotFor(item) === "top" || slotFor(item) === "mid")) {
      const dress = option("dress");
      if (dress) {
        clothes.dress = dress;
        added++;
      }
    }
    const steps = clothes.dress ? ["dress", "shoes", "mid", "layer"] : ["top", "bottom", "shoes", "mid", "layer"];
    for (const key of steps) {
      const existing = clothes[key];
      if (existing && fixed.has(existing.id)) continue;
      const wanted = key === "mid" ? (!clothes.top && !clothes.dress) || outlook?.mid : key === "layer" ? !outlook || outlook.layer : true;
      const rating = existing && Weather.assess(existing, weather, outlook);
      if (existing && !rating.weak && !(outlook?.wet && ["layer", "shoes"].includes(key))) continue;
      const item = wanted ? option(key, existing?.id) : null;
      if (!existing) {
        if (!item) continue;
        clothes[key] = item;
        added += 1;
      } else if (item && (rating.weak || Weather.assess(item, weather, outlook).score > rating.score + 2.35)) {
        clothes[key] = item;
      } else if (!wanted && rating.weak && ["mid", "layer"].includes(key)) {
        clothes[key] = null;
      }
    }
    const pieces = piecesOf({ ...worn, ...clothes });
    if (mainKeys.some((key) => pieces[key] !== profile.pieces[key])) return { pieces, added };
    return null;
  }

  return { slots, keys, mainKeys, accessoryKeys, styles, occasions, dressCodes, figures, colors, haircuts, measurements, fits, patterns, validHex, validMeasure,
    fibers, garmentConditions, validComposition, compositionText, parseValue, valueText, validValue, conditionScore,
    isShirtLayer, opensOverShirt, isBaseShirt, slotFor, garmentMeasurements, garmentMeasureKeys, garmentMeasureName, garmentMeasureFactor, validGarmentMeasure,
    validMaterialRules, excludedByMaterial, exclusionIds,
    baseAvatar, itemColor, validStyles, styleNames, sleeves, sleeveChoices, isCardigan, defaults, validated, outfit, piecesOf, withPiece,
    occupied, emptyPieces, newId,
    nameValue, parseDecimal, searchFor, rate, outfitTip, removeItemReferences, moveItemReferences, completeOutfit,
    pair, styleMatch, coveredByKnit, MAX_ITEMS, MAX_LOOKS, MAX_FILE, MAX_RECENT_LOOKS };
})();
