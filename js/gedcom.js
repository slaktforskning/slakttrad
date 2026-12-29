// Standard GEDCOM 5.5.1 (UTF-8) Exporter for Släkten Sandblom
// Compatible with Disgen, Genney, Gramps, MyHeritage, Ancestry & FamilySearch.
(function () {
  const MONTHS_EN = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const MONTHS_SV = {
    januari: "JAN", jan: "JAN",
    februari: "FEB", feb: "FEB",
    mars: "MAR", mar: "MAR",
    april: "APR", apr: "APR",
    maj: "MAY", may: "MAY",
    juni: "JUN", jun: "JUN",
    juli: "JUL", jul: "JUL",
    augusti: "AUG", aug: "AUG",
    september: "SEP", sep: "SEP", sept: "SEP",
    oktober: "OCT", okt: "OCT", oct: "OCT",
    november: "NOV", nov: "NOV",
    december: "DEC", dec: "DEC"
  };

  // Words that indicate a medieval/royal epithet or territorial title rather than a modern surname
  const EPITHET_MARKERS = [
    " av ", " af ", " von ", " zu ", " de ", " till ", " i ", " på ",
    " den ", " d.ä.", " d.y.", " den äldre", " den yngre"
  ];
  const ROYAL_NUMERALS = /^(I|II|III|IV|V|VI|VII|VIII|IX|X)$/i;
  const EPITHET_LAST_WORDS = new Set([
    "sejr", "blåtand", "tveskägg", "skötkonung", "segersäll", "lavard",
    "ejegod", "godwinson", "monomach", "monomachos", "jarl", "hertig",
    "kung", "drottning", "kejsare", "kejsarinna", "mor", "far", "utgångsperson"
  ]);

  function utf8ByteLength(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str).length;
    }
    return unescape(encodeURIComponent(str)).length;
  }

  // Wrap long text per GEDCOM 5.5.1 (CONT for newlines, CONC for long lines <= 190 bytes)
  function pushWrapped(lines, level, tag, text) {
    if (text === null || text === undefined) return;
    const raw = String(text).replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!raw) return;

    const maxBytes = 190;
    const paragraphs = raw.split("\n");

    paragraphs.forEach((para, pIdx) => {
      const baseTag = pIdx === 0 ? `${level} ${tag}` : `${level + 1} CONT`;
      if (!para) {
        if (pIdx > 0) lines.push(`${level + 1} CONT`);
        return;
      }

      let remaining = para;
      let firstChunk = true;
      while (remaining.length > 0) {
        const prefix = firstChunk ? `${baseTag} ` : `${level + 1} CONC `;
        const prefixBytes = utf8ByteLength(prefix);
        const budget = Math.max(40, maxBytes - prefixBytes);

        if (utf8ByteLength(remaining) <= budget) {
          lines.push(prefix + remaining);
          break;
        }

        // Find longest prefix of `remaining` fitting within `budget` UTF-8 bytes
        let cut = 0;
        let bytes = 0;
        for (const ch of remaining) {
          const b = utf8ByteLength(ch);
          if (bytes + b > budget) break;
          bytes += b;
          cut += ch.length;
        }
        if (cut === 0) cut = 1;

        // GEDCOM 5.5.1 CONC best practice: never split adjacent to a space
        // (avoids space-loss in readers that trim leading or trailing whitespace)
        let splitAt = cut;
        while (splitAt > 1 && (remaining[splitAt - 1] === " " || remaining[splitAt] === " ")) {
          splitAt--;
        }
        if (splitAt <= 1) splitAt = cut;

        lines.push(prefix + remaining.slice(0, splitAt));
        remaining = remaining.slice(splitAt);
        firstChunk = false;
      }
    });
  }

  function sanitizeSingleLine(text) {
    return String(text || "")
      .replace(/[\r\n]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Format Swedish / archival display name into GEDCOM `Given /Surname/`
  function formatGedcomName(rawName) {
    let clean = sanitizeSingleLine(rawName).replace(/\s*\/\s*/g, " eller ");
    if (!clean) return "Okänd //";

    // Handle explicit privacy/birth-surname parentheticals like "Utgångsperson (Sandblom)", "Mor (f. Nielsen)"
    const simpleParen = clean.match(/^(.+?)\s*\((?:f\.\s*)?([A-ZÅÄÖ][A-Za-zÅÄÖåäöéèü\-]+)\)$/);
    if (simpleParen) {
      const before = simpleParen[1].trim();
      const parenWord = simpleParen[2].trim();
      const beforeWords = before.split(/\s+/);
      if (beforeWords.length === 1 && /^(Utgångsperson|Far|Mor|Farmor|Farfar|Mormor|Morfar)$/i.test(beforeWords[0])) {
        return `${before} /${parenWord}/`;
      }
      // e.g. "Hulda Emilia Sandblom (f. Andersson)" -> keep maiden surname in /.../ or married?
      // Strip "(f. Andersson)" only for clean parsing, but if "(f. X)" was explicit, keep birth surname as surname!
      if (/\(f\.\s*/.test(clean) && beforeWords.length >= 2) {
        const given = beforeWords.slice(0, -1).join(" ");
        return `${given} /${parenWord}/`;
      }
    }

    // Strip descriptive trailing parentheticals like "(Soldat · Näset, Krokstad)" or "(Åseröd, Krokstad · f. ca 1825)"
    let base = clean.replace(/\s*\([^)]*\)\s*$/, "").trim();
    // Strip nickname parens inside name like "Maria (Maja) Nilsdotter" -> keep as Maria "Maja" Nilsdotter
    base = base.replace(/\(([^)]+)\)/g, '"$1"').replace(/\s+/g, " ").trim();

    if (!base) return `${clean.replace(/\//g, "-")} //`;

    const lower = ` ${base.toLowerCase()} `;
    if (/^(Farfars mor|Farmors mor|Morfars mor|Mormors mor|Okänd|N\.N\.)/i.test(base)) {
      return `${base} //`;
    }

    // Check medieval/royal epithets ("Valdemar den store", "Ingeborg av Kiev", "Bolesław I den tappre")
    for (const marker of EPITHET_MARKERS) {
      if (lower.includes(marker)) {
        return `${base} //`;
      }
    }

    const parts = base.split(/\s+/);
    if (parts.length <= 1) {
      return `${base} //`;
    }

    const last = parts[parts.length - 1];
    const lastLower = last.toLowerCase().replace(/[.,;:]+$/, "");
    if (ROYAL_NUMERALS.test(last) || EPITHET_LAST_WORDS.has(lastLower) || /^\d/.test(last)) {
      return `${base} //`;
    }

    // Compound noble/modern surnames like "Olausson Roy" or "Bagge av Berga"
    if (parts.length >= 3 && parts[parts.length - 2] === "Olausson" && last === "Roy") {
      return `${parts.slice(0, -2).join(" ")} /Olausson Roy/`;
    }

    const given = parts.slice(0, -1).join(" ");
    return `${given} /${last}/`;
  }

  // Parse Swedish date strings into standard GEDCOM 5.5.1 uppercase dates
  function formatGedcomDate(dateStr, yearFallback) {
    const raw = sanitizeSingleLine(dateStr);
    if (!raw) {
      return yearFallback ? String(yearFallback) : "";
    }

    const low = raw.toLowerCase();

    // Detect qualifiers
    let qualifier = "";
    let body = raw;
    if (/^(ca|c:a|omkr\.?|omkring|troligen|trol\.?|ung\.?|om hösten|om våren|om sommaren|om vintern)\b/i.test(low)) {
      qualifier = "ABT ";
      body = raw.replace(/^(ca|c:a|omkr\.?|omkring|troligen|trol\.?|ung\.?|om hösten|om våren|om sommaren|om vintern)\.?\s*/i, "").trim();
    } else if (/^(före|f\.?\s*före|senast)\b/i.test(low)) {
      qualifier = "BEF ";
      body = raw.replace(/^(före|f\.?\s*före|senast)\s*/i, "").trim();
    } else if (/^(efter|tidigast|nämnd|levde)\b/i.test(low)) {
      qualifier = "AFT ";
      body = raw.replace(/^(efter|tidigast|nämnd|levde)\s*/i, "").trim();
    }

    // Remove leading "f. " / "d. " / "döpt "
    body = body.replace(/^(f\.|d\.|döpt|född|död)\s*/i, "").trim();

    // Full date: "29 december 1882" or "1 sep 1886"
    const dmy = body.match(/^(\d{1,2})\s+([a-zåäö]+)\.?\s+(\d{3,4})$/i);
    if (dmy) {
      const m = MONTHS_SV[dmy[2].toLowerCase()];
      if (m) return `${qualifier}${parseInt(dmy[1], 10)} ${m} ${dmy[3]}`;
    }

    // ISO date: "1882-12-29"
    const iso = body.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
      const mIdx = parseInt(iso[2], 10) - 1;
      if (mIdx >= 0 && mIdx < 12) {
        return `${qualifier}${parseInt(iso[3], 10)} ${MONTHS_EN[mIdx]} ${iso[1]}`;
      }
    }

    // Swedish slash date: "10/6 1863" or "29/12 1807"
    const dmSlash = body.match(/^(\d{1,2})\/(\d{1,2})\s+(\d{3,4})$/);
    if (dmSlash) {
      const mIdx = parseInt(dmSlash[2], 10) - 1;
      if (mIdx >= 0 && mIdx < 12) {
        return `${qualifier}${parseInt(dmSlash[1], 10)} ${MONTHS_EN[mIdx]} ${dmSlash[3]}`;
      }
    }

    // Month + year: "maj 1825", "september 1915"
    const my = body.match(/^([a-zåäö]+)\.?\s+(\d{3,4})$/i);
    if (my) {
      const m = MONTHS_SV[my[1].toLowerCase()];
      if (m) return `${qualifier}${m} ${my[2]}`;
    }

    // Year range: "1790–1810" or "1497/1498"
    const range = body.match(/^(\d{3,4})\s*[–\-/]\s*(\d{3,4})$/);
    if (range) {
      return `BET ${range[1]} AND ${range[2]}`;
    }

    // Plain year: "1882" or "992"
    const yr = body.match(/^(\d{3,4})$/);
    if (yr) {
      return `${qualifier}${yr[1]}`;
    }

    // Extract year if qualifier + text (e.g. "ca 1650 (90 år)")
    const embeddedYr = body.match(/\b(\d{3,4})\b/);
    if (qualifier && embeddedYr) {
      return `${qualifier}${embeddedYr[1]}`;
    }

    // GEDCOM 5.5.1 date phrase in parentheses when text isn't a standard date (e.g. "(1300-tal)")
    if (raw) {
      return `(${raw.replace(/[()]/g, "")})`;
    }
    return yearFallback ? String(yearFallback) : "";
  }

  function mapEventTag(type) {
    const t = String(type || "").toLowerCase();
    if (t === "födelse") return "BIRT";
    if (t === "död") return "DEAT";
    if (t === "dop") return "BAPM";
    if (t === "begravning") return "BURI";
    if (t === "konfirmation") return "CONF";
    if (t === "folkräkning") return "CENS";
    if (t === "vigsel") return "MARR";
    if (t === "medborgarskap") return "NATU";
    if (t === "utbildning") return "EDUC";
    if (t === "yrke" || t === "ämbete" || t === "karriär" || t === "arbete") return "OCCU";
    if (t === "bosättning" || t === "gård" || t === "hembygd" || t === "flytt") return "RESI";
    return "EVEN";
  }

  function getCertaintyLabel(p) {
    if (p.isMyth) return "Obekräftad släktmyt";
    if (p.certainty === "hypothetical") return "Obevisad / hypotetisk";
    if (p.certainty === "secondary") return p.isProbable ? "Sekundärkälla (t.ex. Geni)" : "Sekundärkälla (kyrkboksavskrift)";
    if (p.certainty === "keylink") return "Medeltida nyckellänk (indirekt föräldraled)";
    if (p.certainty === "established") return "Etablerad medeltids- och adelsgenealogi";
    if (!p.isProbable) return "";
    return "Trolig linje";
  }

  function build(data, options = {}) {
    const includeMyth = Boolean(options.includeMyth);
    const people = (data.people || []).filter((p) => includeMyth || !p.isMyth);
    const personById = new Map(people.map((p) => [p.id, p]));

    // Deterministic GEDCOM XREFs (@I1@ .. @In@)
    const indiXref = new Map();
    people.forEach((p, idx) => {
      indiXref.set(p.id, `@I${idx + 1}@`);
    });

    // Build deduplicated FAM records (handles pedigree collapse / anförlust cleanly)
    const famMap = new Map(); // pairKey -> { id, husb, wife, children: Set, marrEvent }
    const famsByPerson = new Map(); // personId -> Set(famXref)
    const famcByPerson = new Map(); // personId -> famXref

    const ensureFam = (husbId, wifeId) => {
      const h = husbId && personById.has(husbId) ? husbId : "";
      const w = wifeId && personById.has(wifeId) ? wifeId : "";
      if (!h && !w) return null;
      const key = `${h}|${w}`;
      const revKey = h && w ? `${w}|${h}` : null;
      const existingKey = famMap.has(key) ? key : (revKey && famMap.has(revKey) ? revKey : null);
      if (!existingKey) {
        const xref = `@F${famMap.size + 1}@`;
        famMap.set(key, { xref, husb: h || null, wife: w || null, children: new Set(), marrEvent: null });
      }
      const fam = famMap.get(existingKey || key);
      if (fam.husb) {
        if (!famsByPerson.has(fam.husb)) famsByPerson.set(fam.husb, new Set());
        famsByPerson.get(fam.husb).add(fam.xref);
      }
      if (fam.wife) {
        if (!famsByPerson.has(fam.wife)) famsByPerson.set(fam.wife, new Set());
        famsByPerson.get(fam.wife).add(fam.xref);
      }
      return fam;
    };

    // 1) Parent-child links create families
    people.forEach((p) => {
      const fId = p.fatherId && personById.has(p.fatherId) ? p.fatherId : null;
      const mId = p.motherId && personById.has(p.motherId) ? p.motherId : null;
      if (!fId && !mId) return;
      const fam = ensureFam(fId, mId);
      if (fam) {
        fam.children.add(p.id);
        famcByPerson.set(p.id, fam.xref);
      }
    });

    // 2) Explicit spouse links (only create a new FAM if not already represented)
    people.forEach((p) => {
      (p.spouses || []).forEach((spId) => {
        const sp = personById.get(spId);
        if (!sp) return;
        let h = null;
        let w = null;
        if (p.gender === "M" && sp.gender !== "M") {
          h = p.id;
          w = sp.id;
        } else if (sp.gender === "M" && p.gender !== "M") {
          h = sp.id;
          w = p.id;
        } else {
          // Deterministic order when genders match or are unknown
          [h, w] = p.id < sp.id ? [p.id, sp.id] : [sp.id, p.id];
        }
        ensureFam(h, w);
      });
    });

    // Attach marriage events (Vigsel) to matching FAM records when unambiguous
    for (const fam of famMap.values()) {
      const partners = [fam.husb, fam.wife].map((id) => (id ? personById.get(id) : null)).filter(Boolean);
      const otherNameTokens = (selfId) => {
        const other = partners.find((x) => x.id !== selfId);
        if (!other) return [];
        return (other.shortName || other.name || "")
          .toLowerCase()
          .split(/\s+/)
          .filter((tok) => tok.length >= 3);
      };
      for (const partner of partners) {
        const vigselEvents = (partner.events || []).filter((e) => String(e.type || "").toLowerCase() === "vigsel");
        if (!vigselEvents.length) continue;
        const famsCount = (famsByPerson.get(partner.id) || new Set()).size;
        let chosen = null;
        if (vigselEvents.length === 1 && famsCount === 1) {
          chosen = vigselEvents[0];
        } else {
          const toks = otherNameTokens(partner.id);
          chosen = vigselEvents.find((ev) => {
            const txt = `${ev.title || ""} ${ev.description || ""}`.toLowerCase();
            return toks.some((t) => txt.includes(t));
          });
        }
        if (chosen) {
          fam.marrEvent = chosen;
          break;
        }
      }
    }

    // Deduplicated source records (@S1@ .. @Sm@)
    const sourceXref = new Map(); // normalized source string -> xref
    const sourceList = [];
    const registerSource = (srcText) => {
      const clean = sanitizeSingleLine(srcText);
      if (!clean) return null;
      if (!sourceXref.has(clean)) {
        const xref = `@S${sourceList.length + 1}@`;
        sourceXref.set(clean, xref);
        sourceList.push({ xref, title: clean });
      }
      return sourceXref.get(clean);
    };

    // Build GEDCOM lines
    const lines = [];
    const now = new Date();
    const gedNowDate = `${now.getDate()} ${MONTHS_EN[now.getMonth()]} ${now.getFullYear()}`;
    const pad2 = (n) => String(n).padStart(2, "0");
    const gedNowTime = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;

    // HEAD
    lines.push("0 HEAD");
    lines.push("1 SOUR SLAKTTRAD_SANDBLOM");
    lines.push("2 NAME Släktträd · Släkten Sandblom");
    lines.push("2 VERS 58");
    lines.push("1 DEST ANY");
    lines.push(`1 DATE ${gedNowDate}`);
    lines.push(`2 TIME ${gedNowTime}`);
    lines.push("1 SUBM @SUBM1@");
    lines.push("1 FILE slakten-sandblom.ged");
    lines.push("1 GEDC");
    lines.push("2 VERS 5.5.1");
    lines.push("2 FORM LINEAGE-LINKED");
    lines.push("1 CHAR UTF-8");
    lines.push("1 LANG Swedish");

    // SUBM
    lines.push("0 @SUBM1@ SUBM");
    lines.push("1 NAME Släkten Sandblom (slaktforskning.github.io/slakttrad)");

    // INDI records
    people.forEach((p) => {
      const xref = indiXref.get(p.id);
      lines.push(`0 ${xref} INDI`);
      const primaryName = formatGedcomName(p.name);
      lines.push(`1 NAME ${primaryName}`);
      if (p.shortName && sanitizeSingleLine(p.shortName) !== sanitizeSingleLine(p.name)) {
        lines.push(`2 NICK ${sanitizeSingleLine(p.shortName)}`);
      }
      // If name includes "(f. Maiden)" after a married surname, also emit married name
      const marriedMatch = sanitizeSingleLine(p.name).match(/^(.+?)\s+([A-ZÅÄÖ][A-Za-zÅÄÖåäöéèü\-]+)\s*\(f\.\s*([A-ZÅÄÖ][A-Za-zÅÄÖåäöéèü\-]+)\)$/);
      if (marriedMatch && marriedMatch[2].toLowerCase() !== marriedMatch[3].toLowerCase()) {
        lines.push(`1 NAME ${marriedMatch[1].trim()} /${marriedMatch[2].trim()}/`);
        lines.push("2 TYPE married");
      }
      lines.push(`1 SEX ${p.gender === "M" || p.gender === "F" ? p.gender : "U"}`);
      lines.push(`1 REFN ${p.id}`);

      // BIRT
      const bDate = formatGedcomDate(p.birthDate, p.birthYear);
      const bPlace = sanitizeSingleLine(p.birthPlace);
      if (bDate || bPlace) {
        lines.push("1 BIRT");
        if (bDate) lines.push(`2 DATE ${bDate}`);
        if (bPlace) lines.push(`2 PLAC ${bPlace}`);
      }

      // DEAT
      const dDate = formatGedcomDate(p.deathDate, p.deathYear);
      const dPlace = sanitizeSingleLine(p.deathPlace);
      if (dDate || dPlace) {
        lines.push("1 DEAT");
        if (dDate) lines.push(`2 DATE ${dDate}`);
        if (dPlace) lines.push(`2 PLAC ${dPlace}`);
      }

      // Additional life events (skip redundant bare Födelse/Död/Vigsel already captured)
      (p.events || []).forEach((ev) => {
        const tag = mapEventTag(ev.type);
        if (tag === "MARR") return; // Handled on FAM
        const evDate = formatGedcomDate(ev.date, ev.year);
        const evPlace = sanitizeSingleLine(ev.place);
        const evTitle = sanitizeSingleLine(ev.title);
        const evDesc = sanitizeSingleLine(ev.description);

        // If it's a BIRT or DEAT event with extra story text, include as note/detail only if rich
        if (tag === "BIRT" || tag === "DEAT") {
          if (!evDesc) return;
          lines.push("1 EVEN");
          lines.push(`2 TYPE ${sanitizeSingleLine(ev.type || (tag === "BIRT" ? "Födelse" : "Död"))}`);
          if (evDate) lines.push(`2 DATE ${evDate}`);
          if (evPlace) lines.push(`2 PLAC ${evPlace}`);
          pushWrapped(lines, 2, "NOTE", evTitle ? `${evTitle}: ${evDesc}` : evDesc);
          return;
        }

        if (tag === "OCCU" && evTitle) {
          lines.push(`1 OCCU ${evTitle}`);
          if (evDate) lines.push(`2 DATE ${evDate}`);
          if (evPlace) lines.push(`2 PLAC ${evPlace}`);
          if (evDesc) pushWrapped(lines, 2, "NOTE", evDesc);
          return;
        }

        lines.push(`1 ${tag}`);
        if (tag === "EVEN" && ev.type) {
          lines.push(`2 TYPE ${sanitizeSingleLine(ev.type)}`);
        }
        if (evDate) lines.push(`2 DATE ${evDate}`);
        if (evPlace) lines.push(`2 PLAC ${evPlace}`);
        const noteText = evTitle && evDesc ? `${evTitle} — ${evDesc}` : evTitle || evDesc;
        if (noteText) pushWrapped(lines, 2, "NOTE", noteText);
      });

      // Family links
      const famc = famcByPerson.get(p.id);
      if (famc) lines.push(`1 FAMC ${famc}`);
      const fams = famsByPerson.get(p.id);
      if (fams) {
        for (const fXref of fams) {
          lines.push(`1 FAMS ${fXref}`);
        }
      }

      // Notes (certainty + summary + notes)
      const noteParts = [];
      const cert = getCertaintyLabel(p);
      if (cert) noteParts.push(`Källstatus: ${cert}`);
      if (p.summary && p.summary.trim()) noteParts.push(p.summary.trim());
      if (p.notes && p.notes.trim()) noteParts.push(`Notis: ${p.notes.trim()}`);
      if (noteParts.length) {
        pushWrapped(lines, 1, "NOTE", noteParts.join("\n\n"));
      }

      // Sources
      const seenSrc = new Set();
      (p.sources || []).forEach((s) => {
        const sXref = registerSource(s);
        if (sXref && !seenSrc.has(sXref)) {
          seenSrc.add(sXref);
          lines.push(`1 SOUR ${sXref}`);
        }
      });
    });

    // FAM records
    for (const fam of famMap.values()) {
      lines.push(`0 ${fam.xref} FAM`);
      if (fam.husb) lines.push(`1 HUSB ${indiXref.get(fam.husb)}`);
      if (fam.wife) lines.push(`1 WIFE ${indiXref.get(fam.wife)}`);
      for (const cId of fam.children) {
        lines.push(`1 CHIL ${indiXref.get(cId)}`);
      }
      if (fam.marrEvent) {
        lines.push("1 MARR");
        const mDate = formatGedcomDate(fam.marrEvent.date, fam.marrEvent.year);
        const mPlace = sanitizeSingleLine(fam.marrEvent.place);
        if (mDate) lines.push(`2 DATE ${mDate}`);
        if (mPlace) lines.push(`2 PLAC ${mPlace}`);
        if (fam.marrEvent.description) {
          pushWrapped(lines, 2, "NOTE", fam.marrEvent.description);
        }
      }
    }

    // SOUR records
    sourceList.forEach((s) => {
      lines.push(`0 ${s.xref} SOUR`);
      pushWrapped(lines, 1, "TITL", s.title);
    });

    // TRLR
    lines.push("0 TRLR");

    return {
      content: lines.join("\r\n") + "\r\n",
      stats: {
        individuals: people.length,
        families: famMap.size,
        sources: sourceList.length
      }
    };
  }

  function download(data, options = {}) {
    const result = build(data, options);
    const blob = new Blob([result.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "slakten-sandblom.ged";
    a.click();
    URL.revokeObjectURL(url);
    return result.stats;
  }

  window.GedcomExporter = {
    build,
    download,
    formatGedcomName,
    formatGedcomDate
  };
})();
