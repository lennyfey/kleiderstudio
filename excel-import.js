"use strict";

const ExcelInventory = (() => {
  const W = Wardrobe;
  const maxBytes = 5_000_000;
  const maxRows = 600;
  const columns = [
    { key: "name", label: "Name", required: true, aliases: ["Kleidungsstück", "Bezeichnung"] },
    { key: "category", label: "Kategorie", required: true },
    { key: "cut", label: "Schnitt", required: true, aliases: ["Typ"] },
    { key: "color", label: "Grundfarbe", required: true, aliases: ["Farbe"] },
    { key: "style", label: "Stil", aliases: ["Stile"] },
    { key: "fit", label: "Passform" },
    { key: "pattern", label: "Muster" },
    { key: "accent", label: "Musterfarbe", aliases: ["Musterfarbe Hex"] },
    { key: "sole", label: "Sohlenfarbe", aliases: ["Sohlenfarbe Hex"] },
    { key: "warmth", label: "Wärme" },
    { key: "protection", label: "Wetterschutz" },
    { key: "colorName", label: "Farbname" },
    { key: "sleeve", label: "Ärmel", aliases: ["Ärmellänge"] },
    { key: "composition", label: "Stoffzusammensetzung", aliases: ["Material", "Materialzusammensetzung"] },
    { key: "value", label: "Wert (€)", aliases: ["Kleidungswert", "Preis"] },
    { key: "condition", label: "Zustand" }
  ];

  const text = (value) => String(value ?? "").trim();
  const fold = (value) => text(value).toLocaleLowerCase("de").replace(/ß/g, "ss").normalize("NFKD")
    .replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
  const headerKeys = new Map(columns.flatMap(({ key, label, aliases = [] }) =>
    [label, ...aliases].map((name) => [fold(name), key])));
  const palette = Object.fromEntries(Object.entries(W.colors).map(([key, color]) => [key, color.name]));

  function lookup(values) {
    return new Map(Object.entries(values).flatMap(([key, label]) =>
      [key, label, ...label.split("/")].map((name) => [fold(name), key])));
  }
  const categories = lookup(Object.fromEntries(W.keys.map((key) => [key, W.slots[key].name + "/" + W.slots[key].short])));
  const cuts = Object.fromEntries(W.keys.map((key) => [key, lookup(W.slots[key].cuts)]));
  for (const [label, cut] of [["Kardigan", "cardigan"], ["Strickjacke", "cardigan"],
    ["Kurzer Kardigan", "cardigan"], ["Langer Kardigan", "longcardigan"]]) cuts.mid.set(fold(label), cut);
  cuts.dress.set("medi", "midi");
  cuts.dress.set("medikleid", "midi");
  cuts.shoes.set("sandale", "sandal");
  const colors = lookup(palette);
  const fibers = lookup(W.fibers);
  fibers.set("nylon", "polyamide");
  fibers.set("acryl", "acrylic");
  fibers.set("spandex", "elastane");
  const styles = lookup(W.styles);
  const sleeves = lookup(W.sleeves);
  sleeves.set("kurz", "short");
  sleeves.set("lang", "long");
  const optional = [
    ["fit", lookup(W.fits), "regular", "Passform"],
    ["pattern", lookup(W.patterns), "solid", "Muster"],
    ["warmth", lookup(Weather.warmth), "auto", "Wärme"],
    ["protection", lookup(Weather.protection), "unknown", "Wetterschutz"],
    ["condition", lookup(W.garmentConditions), "unknown", "Zustand"]
  ];

  function validateArchive(data) {
    if (data.byteLength > maxBytes) throw new Error("Die Excel-Datei darf höchstens 5 MB groß sein.");
    const invalid = "Die Excel-Datei ist beschädigt oder kein gültiges .xlsx. Speichere sie in Excel als .xlsx und versuche es erneut.";
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    if (view.byteLength < 22 || view.getUint32(0, true) !== 0x04034b50) throw new Error(invalid);
    let end = -1;
    for (let i = view.byteLength - 22; i >= Math.max(0, view.byteLength - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50 && i + 22 + view.getUint16(i + 20, true) === view.byteLength) {
        end = i;
        break;
      }
    }
    if (end < 0 || view.getUint16(end + 4, true) || view.getUint16(end + 6, true)) throw new Error(invalid);
    const count = view.getUint16(end + 10, true);
    const start = view.getUint32(end + 16, true);
    if (!count || count > 300 || view.getUint16(end + 8, true) !== count ||
      start + view.getUint32(end + 12, true) !== end) throw new Error(invalid);
    const decoder = new TextDecoder();
    const names = new Set();
    let cursor = start;
    let expanded = 0;
    for (let i = 0; i < count; i++) {
      if (cursor + 46 > end || view.getUint32(cursor, true) !== 0x02014b50) throw new Error(invalid);
      if (view.getUint16(cursor + 8, true) & 1) throw new Error("Speichere die Excel-Datei ohne Kennwortschutz.");
      const length = view.getUint16(cursor + 28, true);
      const next = cursor + 46 + length + view.getUint16(cursor + 30, true) + view.getUint16(cursor + 32, true);
      const local = view.getUint32(cursor + 42, true);
      if (!length || next > end || local + 30 > start || view.getUint32(local, true) !== 0x04034b50) throw new Error(invalid);
      const dataStart = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      if (dataStart + view.getUint32(cursor + 20, true) > start) throw new Error(invalid);
      const name = decoder.decode(data.subarray(cursor + 46, cursor + 46 + length));
      if (names.has(name)) throw new Error(invalid);
      names.add(name);
      expanded += view.getUint32(cursor + 24, true);
      if (expanded > 24_000_000) throw new Error("Diese Arbeitsmappe enthält zu viele Daten. Kopiere die Kleidungszeilen in eine neue .xlsx-Datei.");
      cursor = next;
    }
    if (cursor !== end || !names.has("[Content_Types].xml") || !names.has("xl/workbook.xml")) throw new Error(invalid);
  }

  function tone(value) {
    if (W.validHex(value)) return value.toLowerCase();
    const key = colors.get(fold(value));
    return key ? W.colors[key].hex : "";
  }

  function composition(value) {
    if (!value) return [];
    const parts = value.split(/\s*(?:[+;·]|(?<!\d),)\s*/).map((part) => {
      const match = /^(\d+(?:[.,]\d{1,2})?)\s*%\s*(.+)$/.exec(part.trim());
      return match && { fiber: fibers.get(fold(match[2])), percent: W.parseDecimal(match[1]) };
    });
    if (!W.validComposition(parts))
      throw new Error("Stoffzusammensetzung prüfen. Gib jede Faser einmal an und ergänze insgesamt 100 %, etwa 95 % Baumwolle + 5 % Elasthan.");
    return parts;
  }

  function clothing(cells) {
    const value = (key) => text(cells[key]?.v);
    if (Object.values(cells).some((cell) => cell.f || cell.F || cell.t === "e"))
      throw new Error("Formeln und Excel-Fehler bitte durch Textwerte ersetzen.");
    const name = value("name");
    if (!W.nameValue(name, 48)) throw new Error("Name fehlt oder ist länger als 48 Zeichen.");
    let category = categories.get(fold(value("category")));
    if (!category) throw new Error("Kategorie fehlt oder ist unbekannt.");
    const cutText = fold(value("cut"));
    if (category === "layer" && W.isCardigan(cuts.mid.get(cutText))) category = "mid";
    const cut = cuts[category].get(cutText);
    if (!cut) throw new Error("Schnitt fehlt oder passt nicht zur Kategorie.");
    const colorText = value("color");
    const customColor = W.validHex(colorText) ? colorText.toLowerCase() : "";
    const color = customColor ? "grey" : colors.get(fold(colorText));
    if (!color) throw new Error("Grundfarbe fehlt oder ist unbekannt. Verwende einen Farbnamen oder einen Hex-Wert wie #6B344C.");
    const colorName = value("colorName");
    if (colorName.length > 30) throw new Error("Farbname ist länger als 30 Zeichen.");
    if (colorName && !customColor) throw new Error("Ein eigener Farbname braucht einen Hex-Wert als Grundfarbe.");
    const styleText = value("style");
    const itemStyles = styleText ? [...new Set(styleText.split(/[,;|\/]/).map((tag) => styles.get(fold(tag))))] : ["casual"];
    if (!W.validStyles(itemStyles)) throw new Error("Stil ist unbekannt. Trenne mehrere Stile mit einem Komma, etwa Casual, Elegant.");
    const item = { name, category, cut, color, styles: itemStyles, customColor, colorName, accent: "#eedfcb", demo: false };
    const sleeveOptions = W.sleeveChoices(category, cut);
    const sleeveText = value("sleeve");
    if (sleeveOptions) {
      const sleeve = sleeveText ? sleeves.get(fold(sleeveText)) : Object.keys(sleeveOptions)[0];
      if (!Object.hasOwn(sleeveOptions, sleeve)) throw new Error("Ärmel passt nicht zum Schnitt. Prüfe die Werte in der Vorlage.");
      item.sleeve = sleeve;
    } else if (sleeveText) {
      throw new Error("Die Ärmel-Spalte ist für Kleider und Cardigans vorgesehen.");
    }
    for (const [key, choices, fallback, label] of optional) {
      const raw = value(key);
      item[key] = raw ? choices.get(fold(raw)) : fallback;
      if (!item[key]) throw new Error(label + " ist unbekannt. Prüfe die Werte in der Vorlage.");
    }
    item.composition = composition(value("composition"));
    item.valueCents = W.parseValue(value("value"));
    if (!W.validValue(item.valueCents)) throw new Error("Wert muss ein Euro-Betrag ab 0 mit höchstens zwei Nachkommastellen sein.");
    const accent = value("accent");
    if (accent) {
      item.accent = tone(accent);
      if (!item.accent) throw new Error("Musterfarbe ist unbekannt.");
      if (item.pattern === "solid") throw new Error("Wähle ein Muster zur Musterfarbe.");
    }
    const sole = value("sole");
    if (sole) {
      if (category !== "shoes") throw new Error("Eine Sohlenfarbe ist nur bei Schuhen möglich.");
      item.soleColor = tone(sole);
      if (!item.soleColor) throw new Error("Sohlenfarbe ist unbekannt.");
    }
    return item;
  }

  function read(bytes) {
    const input = new Uint8Array(bytes);
    validateArchive(input);
    if (typeof XLSX === "undefined") throw new Error("Der Excel-Import ist gerade nicht verfügbar. Öffne die App erneut.");
    let workbook;
    try {
      workbook = XLSX.read(input, { type: "array", dense: false, cellFormula: true, cellHTML: false, cellText: false });
    } catch {
      throw new Error("Diese .xlsx-Datei konnte nicht gelesen werden. Speichere sie erneut in Excel.");
    }
    const sheetName = workbook.SheetNames.find((name) => fold(name) === "kleidung") ?? workbook.SheetNames[0];
    if (sheetName === undefined) throw new Error("Die Arbeitsmappe enthält kein Tabellenblatt.");
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) throw new Error("Das Tabellenblatt konnte nicht gelesen werden.");
    const selected = new Map();
    const used = new Set();
    for (const [address, cell] of Object.entries(sheet)) {
      if (!/^[A-Z]{1,3}1$/.test(address)) continue;
      const key = headerKeys.get(fold(cell.v));
      if (!key) continue;
      if (used.has(key)) throw new Error("Die Spalte „" + columns.find((column) => column.key === key).label + "“ kommt in Zeile 1 doppelt vor.");
      selected.set(XLSX.utils.decode_cell(address).c, key);
      used.add(key);
    }
    const missing = columns.filter(({ key, required }) => required && !used.has(key)).map(({ label }) => label);
    if (missing.length) throw new Error("In Zeile 1 fehlen Pflichtspalten. Ergänze " + missing.join(", ") + ".");
    const rows = new Map();
    for (const [address, cell] of Object.entries(sheet)) {
      if (!/^[A-Z]{1,3}[1-9]\d{0,6}$/.test(address) || (!cell.f && !cell.F && cell.t !== "e" && !text(cell.v))) continue;
      const { r, c } = XLSX.utils.decode_cell(address);
      const key = selected.get(c);
      if (!r || !key) continue;
      if (!rows.has(r)) {
        if (rows.size >= maxRows) throw new Error("Die Tabelle enthält mehr als 600 befüllte Kleidungszeilen. Teile sie in mehrere Dateien auf.");
        rows.set(r, {});
      }
      rows.get(r)[key] = cell;
    }
    if (!rows.size) throw new Error("Unter den Spaltenüberschriften stehen noch keine Kleidungsstücke.");
    const records = [...rows].sort(([a], [b]) => a - b).map(([row, cells]) => {
      try {
        return { row: row + 1, item: clothing(cells) };
      } catch (error) {
        return { row: row + 1, error: error.message };
      }
    });
    return { sheetName, records };
  }

  function preview(records, inventory) {
    const identity = (item) => JSON.stringify([fold(item.name), item.category, item.cut, W.itemColor(item).hex,
      item.pattern, item.pattern === "solid" ? "" : item.accent, item.soleColor ?? "", item.fit, item.sleeve ?? ""]);
    const seen = new Set(inventory.map(identity));
    const items = [];
    const issues = [];
    let duplicates = 0;
    for (const entry of records) {
      if (entry.error) {
        issues.push("Zeile " + entry.row + " · " + entry.error);
        continue;
      }
      const key = identity(entry.item);
      if (seen.has(key)) {
        duplicates++;
        continue;
      }
      seen.add(key);
      items.push(entry.item);
    }
    return { items, issues, duplicates };
  }

  return { headers: columns.map(({ label }) => label), maxBytes, read, preview };
})();
