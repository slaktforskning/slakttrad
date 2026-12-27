// Archival visual renderer: real local historical photos + clearly labeled reconstructed summary cards
(function () {
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function reconBanner(w) {
    return `
  <rect x="0" y="0" width="${w}" height="34" fill="#3B3833"/>
  <text x="${w / 2}" y="21" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="600" letter-spacing="1.6" fill="#EFECE3">ÅTERSKAPAD SAMMANFATTNING · EJ ORIGINALDOKUMENT</text>`;
  }

  function renderArtifactVisual(artifact) {
    if (artifact.imageDataUrl) {
      return `<img src="${artifact.imageDataUrl}" alt="${esc(artifact.title)}" loading="lazy" />`;
    }
    if (artifact.imageUrl) {
      return `<img src="${esc(artifact.imageUrl)}" alt="${esc(artifact.title)}" loading="lazy" />`;
    }

    switch (artifact.template) {
      case "official-1976":
        return `
<svg width="600" height="760" viewBox="0 0 600 760" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="760" fill="#F3F0E7"/>
  ${reconBanner(600)}
  <rect x="28" y="54" width="544" height="678" fill="none" stroke="#C8C0AE" stroke-width="1.2"/>
  <text x="300" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="3.5" fill="#5A554A">LÄNSSTYRELSEN I ÄLVSBORGS LÄN</text>
  <line x1="150" y1="118" x2="450" y2="118" stroke="#9B9384" stroke-width="1"/>
  <text x="300" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#1E1D1A">Medborgarskapsbeslut 1976</text>
  <text x="300" y="194" text-anchor="middle" font-family="monospace" font-size="13.5" fill="#4E4A42">Beslut: 13 maj 1976  ·  Ansökan: 30 april 1976</text>

  <g font-family="monospace" font-size="13.5" fill="#2A2824">
    <text x="66" y="264" font-weight="700">SÖKANDE (SAMMANFATTNING):</text>
    <text x="66" y="298">Alfred Nielsen, f. 1933-01-06 i Ørum, Danmark</text>
    <text x="66" y="326">Eira Viola Nielsen (f. Henriksson),</text>
    <text x="66" y="348">f. 1936-12-29 i Västanfjärd, Finland</text>
    <text x="66" y="388" fill="#595449">Hemort: Surte (Nödinge församling)</text>
    <text x="66" y="410" fill="#7C766A" font-size="11.5">(Gatuadress &amp; nu levande barns namn/datum maskerade)</text>

    <line x1="66" y1="444" x2="534" y2="444" stroke="#BEB6A3" stroke-width="1"/>
    <text x="66" y="486" font-weight="700">MEDFÖLJANDE BARN (FÖDDA 1959–1972):</text>
    <text x="82" y="528" fill="#595449">Fem medföljande barn (födda 1959–1972).</text>
    <text x="82" y="558" fill="#7C766A" font-size="12">Namn och födelsedatum dolda av integritetsskäl</text>
    <text x="82" y="582" fill="#7C766A" font-size="12">för nu levande släktingar.</text>
  </g>
  <text x="300" y="706" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12" fill="#736D60">Källkort baserat på familjens handling (original ej uppladdat)</text>
</svg>`;

      case "parish-1936":
        return `
<svg width="600" height="760" viewBox="0 0 600 760" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="760" fill="#EFEAD9"/>
  ${reconBanner(600)}
  <rect x="28" y="52" width="544" height="680" fill="none" stroke="#B6AB91" stroke-width="1.3"/>
  <text x="300" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" letter-spacing="3" fill="#5A5344">BORGÅ STIFT · PASTORSÄMBETET I VÄSTANFJÄRD</text>
  <text x="300" y="138" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="28" fill="#231F1A">Ämbetsbetyg (sammanfattning)</text>
  <text x="300" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#61594B">Original utfärdat 29 januari 1936 av kyrkoherde Bertel Glade</text>
  <line x1="72" y1="186" x2="528" y2="186" stroke="#9F947B" stroke-width="1"/>

  <g font-family="Georgia,serif" font-size="14" fill="#2A2620">
    <text x="72" y="220"><tspan font-weight="700">Småbrukaren Gustaf Edvin Henriksson</tspan> · f. 11/9 1896</text>
    <text x="72" y="244"><tspan font-weight="700">Hustru Väini Juliana f. Holmström</tspan> · f. 5/9 1900 · Vigda 22/5 1920</text>
  </g>

  <g font-family="Georgia,serif" font-style="italic" font-size="13.5" fill="#322C24">
    <text x="74" y="290">†  1. Greta Maria — 20/9 1921</text>
    <text x="74" y="318">   2. Gertrud Elise — 27/8 1923 (tvilling)</text>
    <text x="74" y="344">   3. Gunnel Elvira — 27/8 1923 (tvilling)</text>
    <text x="74" y="372">   4. Gunnar Erland — 9/1 1926 (d. 6/4 1976)</text>
    <text x="74" y="400">†  5. Gunvor Elisabeth — 6/4 1927</text>
    <text x="74" y="428">   6. Gretel Linnea (1928) · 7. Allan Erik (1929)</text>
    <text x="74" y="456">   8. Karl Gustav (1930) · 9. Göta Ingeborg (1931)</text>
    <text x="74" y="484">  10. Svea Marita (1933) · 11. Östen Edvard (1935)</text>
  </g>

  <line x1="72" y1="510" x2="528" y2="510" stroke="#B6AB91" stroke-dasharray="4 4"/>
  <text x="74" y="538" font-family="sans-serif" font-size="10.5" letter-spacing="1.4" fill="#7A6F5A">KOMPLETTERING FRÅN ORIGINALETS BAKSIDA</text>
  <g font-family="Georgia,serif" font-style="italic" font-size="14.5" fill="#2A3A4A">
    <text x="74" y="572" font-weight="700">  12. Eira Viola — 29 december 1936</text>
    <text x="74" y="602">  13. Syskon (f. 1938)</text>
    <text x="74" y="632">† 14. Henry Viking &amp; 15. Tvillingbror (f. 1939)</text>
    <text x="74" y="662">  16. Yngsta syskonet (f. 1941 · namn dolt)</text>
  </g>
  <text x="300" y="712" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12" fill="#736B5B">Sammanfattning av originalhandling (skanning kan laddas upp via +)</text>
</svg>`;

      case "obituary-1969":
        return `
<svg width="600" height="440" viewBox="0 0 600 440" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="440" fill="#ECEAE2"/>
  ${reconBanner(600)}
  <rect x="44" y="54" width="512" height="352" fill="#F4F2EB" stroke="#22211E" stroke-width="2.5"/>
  <rect x="52" y="62" width="496" height="336" fill="none" stroke="#22211E" stroke-width="0.8"/>
  <path d="M300 88 v32 M289 100 h22" stroke="#22211E" stroke-width="2.2"/>
  <text x="300" y="162" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#4E4C46">Avskrift av dödsannons (januari 1969)</text>
  <text x="300" y="204" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="600" fill="#1D1C19">Väini Juliana Henriksson</text>
  <text x="300" y="232" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#4E4C46">f. Holmström</text>
  <text x="300" y="272" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#2B2A27">* 5 september 1900 i Västanfjärd   ·   † 10 januari 1969 i Dalsbruk</text>
  <line x1="180" y1="302" x2="420" y2="302" stroke="#8C877C" stroke-width="0.8"/>
  <text x="300" y="338" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#4E4C46">Jordfästningen ägde rum den 26 januari 1969</text>
  <text x="300" y="360" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#4E4C46">på Västanfjärds nya begravningsplats.</text>
</svg>`;

      case "binder-typewritten":
        return `
<svg width="600" height="760" viewBox="0 0 600 760" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="760" fill="#EFECE1"/>
  ${reconBanner(600)}
  <circle cx="38" cy="250" r="11" fill="#D5D2C8" stroke="#BBB5A6"/>
  <circle cx="38" cy="530" r="11" fill="#D5D2C8" stroke="#BBB5A6"/>
  <line x1="76" y1="34" x2="76" y2="760" stroke="#D9C8B8" stroke-width="1"/>
  <g font-family="Courier New, monospace" fill="#2A2825">
    <text x="102" y="88" font-size="17" font-weight="700">SLÄKTFORSKNINGSPÄRM · TJÖRN (LED 1–14)</text>
    <text x="102" y="114" font-size="12.5" fill="#635D52">Utgångsperson: Niklas Albin Johansson, Tolleby / Bö</text>
    <line x1="102" y1="130" x2="546" y2="130" stroke="#8C8678" stroke-dasharray="3 2"/>

    <text x="102" y="172" font-size="13.5" font-weight="700">Led 13 · NIKLAS ALBIN JOHANSSON</text>
    <text x="102" y="196" font-size="12.5">Född 12 aug 1880 i Tolleby (12 sept i barnlistan).</text>
    <text x="102" y="218" font-size="12.5">Sjöman i ungdomen, Billströmska folkhögskolan.</text>
    <text x="102" y="240" font-size="12.5">Köpte gård i Bö 1919 · Kyrkoråd &amp; kommunalfullmäktige.</text>
    <text x="102" y="262" font-size="12.5">Död 9 okt 1942 efter olycka med tjur på gården.</text>

    <text x="102" y="310" font-size="13.5" font-weight="700">Bror: AXEL IVAR JOHANSSON (f. 29/12 1882)</text>
    <text x="102" y="334" font-size="12.5">Jordbrukare i Tolleby, gift med Anna Olausson Roy (f. 1886).</text>
    <text x="102" y="356" font-size="12.5">Son: Gustav Johansson (1927–2016, Brattöns gård).</text>

    <rect x="96" y="400" width="458" height="150" rx="4" fill="#E6DEC8" stroke="#B69974"/>
    <text x="114" y="428" font-size="12" font-weight="700" fill="#7D4628">KÄLLKRITISKA RÄTTELSER I PÄRMEN:</text>
    <text x="114" y="452" font-size="11.8" fill="#4A382B">• Led 1–2 (Birger Jarl / Minnesköld) = Släktmyt</text>
    <text x="114" y="474" font-size="11.8" fill="#4A382B">• Knut Pedersson f. "1550" → verkligt ca 1580</text>
    <text x="114" y="496" font-size="11.8" fill="#4A382B">• "Kjerstin Jörgensdotter Due" → Kerstin Dufva</text>
    <text x="114" y="518" font-size="11.8" fill="#4A382B">• Birgittas dödsår "1947" → skrivfel för 1647</text>

    <text x="102" y="602" font-size="12.5" fill="#4F4B43">Korskontrollerad mot:</text>
    <text x="102" y="626" font-size="12" fill="#4F4B43">- Tjörns släktforskare</text>
    <text x="102" y="648" font-size="12" fill="#4F4B43">- Svenska adelns ättartavlor (supplement 2008)</text>
    <text x="102" y="670" font-size="12" fill="#4F4B43">- Äldre svenska frälsesläkter (Ätten Krumme)</text>
  </g>
</svg>`;

      case "manuscript-1680":
      case "manuscript-1647":
      case "deed-1633":
      default: {
        const cfg = {
          "manuscript-1680": {
            stamp: "ORUSTS OCH TJÖRNS HÄRADSRÄTT",
            date: "December 1680",
            head: "Domboksreferat · Olsnäs",
            lines: [
              "Inför rätten trädde kapten Peder Månesköld",
              "samt brodern Jörgens hustru Börta Olofsdotter",
              "Green till Rossö.",
              "",
              "Om Jörgen Knutsson Månesköld anförde brodern",
              "att han befanns vara:",
              "»ofullkomlig och omyndig och ej man",
              "att stå något före«",
              "",
              "Jörgens hustru Börta Green förde istället själv",
              "familjens talan på tinget och räddade gårdarna."
            ]
          },
          "manuscript-1647": {
            stamp: "FAURÅS HÄRADS DOMBOK · HALLAND",
            date: "19 juni 1647",
            head: "Referat · Kopplingen för Kerstin Dufva",
            lines: [
              "År 1647 den 19 juni handlade Peder Krabbe,",
              "styvfader till sönerna Peder och Jörgen,",
              "med sin svåger »Anders Due«.",
              "",
              "Genom arkivforskning (Sture Svengren 2003)",
              "knöts »Anders Due« med hög sannolikhet",
              "till Anders Larsson Dufva — broder till",
              "Kerstin Larsdotter Dufva på Kårtorp.",
              "",
              "Tillsammans med Elgenstierna (tab. 3) styrker",
              "detta vägen till ätterna Daa, Present & Bille."
            ]
          },
          "deed-1633": {
            stamp: "PANTFÖRSKRIVNING · STENKYRKA SOCKEN",
            date: "30 januari 1633",
            head: "Sammanfattning · Pantsättningen av Sunna",
            lines: [
              "Den 30 januari 1633 tvingades Knut Pedersson",
              "Månesköld till Olsnäs pantsätta gårdarna",
              "Sunna, Rössmet, Sumpen och Steffansholmen",
              "på Tjörn.",
              "",
              "Lånesumma: 166 danska silverdaler.",
              "",
              "Historisk efterdyning: Först omkring 130 år",
              "senare lyckades släkten lösa tillbaka panten,",
              "då ättlingen Rutger Olsson (f. 1749) åter",
              "kunde bosätta sig på Sunna Östergård."
            ]
          }
        }[artifact.template] || {
          stamp: "ARKIVREFERAT",
          date: "",
          head: artifact.title || "Dokument",
          lines: []
        };

        return `
<svg width="600" height="760" viewBox="0 0 600 760" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="760" fill="#ECE6D6"/>
  ${reconBanner(600)}
  <rect x="28" y="54" width="544" height="678" fill="none" stroke="#A6977B" stroke-width="1.2" opacity="0.7"/>
  <text x="300" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" letter-spacing="3" fill="#6B5A3E">${esc(cfg.stamp)}</text>
  <text x="300" y="146" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="25" fill="#2D2317">${esc(cfg.head)}</text>
  <text x="300" y="176" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#635139">${esc(cfg.date)}</text>
  <line x1="120" y1="196" x2="480" y2="196" stroke="#9B8662" stroke-width="0.9"/>
  <g font-family="Georgia,serif" font-size="16.5" fill="#322618">
    ${cfg.lines.map((line, i) => `<text x="70" y="${252 + i * 38}">${esc(line)}</text>`).join("")}
  </g>
  <text x="300" y="710" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12" fill="#766852">Historiskt referat · inte foto av originalhandlingen</text>
</svg>`;
      }
    }
  }

  // Hand-drawn archival style route maps for the Summary book
  function renderBookMap(kind) {
    if (kind === "tjorn") {
      return `
<svg width="640" height="340" viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" style="background:transparent">
  <rect width="640" height="340" fill="none"/>
  <path d="M135 235 Q110 180 155 130 Q205 88 285 95 Q348 100 370 155 Q385 215 340 265 Q275 296 195 276 Z" fill="rgba(182,190,175,0.34)" stroke="#8B897F" stroke-width="1.2"/>
  <path d="M362 96 Q396 66 446 84 Q470 112 436 146 Q390 152 362 96 Z" fill="rgba(182,190,175,0.34)" stroke="#8B897F" stroke-width="1.2"/>
  <path d="M510 30 Q495 140 530 220 Q548 270 520 325" fill="none" stroke="#8B897F" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M408 112 Q325 130 218 158 Q232 184 252 195 Q274 206 276 228 Q355 248 532 252" fill="none" stroke="#4D4A43" stroke-width="1.6" stroke-dasharray="5 4"/>

  <g font-family="Newsreader, Georgia, serif" font-size="15" fill="#24231F">
    <circle cx="408" cy="112" r="5" fill="#8E633A" stroke="#F4F2EC" stroke-width="1.8"/>
    <text x="422" y="110">Sundsby säteri</text>
    <text x="422" y="126" font-size="11.5" font-style="italic" fill="#5A7472">Ätten Green · 1530-tal</text>

    <circle cx="218" cy="158" r="5.5" fill="#8E633A" stroke="#F4F2EC" stroke-width="1.8"/>
    <text x="148" y="154">Olsnäs</text>
    <text x="122" y="170" font-size="11.5" font-style="italic" fill="#5A7472">Månesköld · 1594</text>

    <circle cx="252" cy="195" r="4.5" fill="#3B5450" stroke="#F4F2EC" stroke-width="1.6"/>
    <text x="264" y="191">Stenkyrka</text>

    <circle cx="276" cy="228" r="4.5" fill="#3B5450" stroke="#F4F2EC" stroke-width="1.6"/>
    <text x="288" y="232">Sunna &amp; Tolleby</text>

    <circle cx="532" cy="252" r="5" fill="#3B5450" stroke="#F4F2EC" stroke-width="1.8"/>
    <text x="480" y="278">Bohus &amp; Surte</text>
  </g>

  <g transform="translate(568, 72)" stroke="#55524B" fill="none">
    <circle r="16" stroke-width="0.9"/>
    <path d="M0 -22 L4 0 L0 22 L-4 0 Z M-22 0 L0 -4 L22 0 L0 4 Z" stroke-width="0.9"/>
    <text x="0" y="-26" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12" fill="#46433D" stroke="none">N</text>
  </g>
  <g transform="translate(52, 294)" stroke="#55524B">
    <line x1="0" y1="0" x2="86" y2="0" stroke-width="1.1"/>
    <line x1="0" y1="-4" x2="0" y2="4"/>
    <line x1="86" y1="-4" x2="86" y2="4"/>
    <text x="43" y="-10" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="12" fill="#55524B" stroke="none">ca 10 km</text>
  </g>
</svg>`;
    }

    return `
<svg width="640" height="340" viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg">
  <text x="128" y="290" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#767D7E">Kattegatt</text>
  <text x="395" y="265" font-family="Georgia,serif" font-style="italic" font-size="13" fill="#767D7E">Östersjön</text>
  <path d="M120 228 Q175 182 268 188" fill="none" stroke="#4C6275" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M532 104 Q415 110 268 188" fill="none" stroke="#7E535A" stroke-width="2" stroke-dasharray="5 4"/>

  <g font-family="Newsreader, Georgia, serif" font-size="15.5" fill="#24231F">
    <circle cx="120" cy="228" r="6" fill="#4C6275" stroke="#F4F2EC" stroke-width="2"/>
    <text x="56" y="212">Ørum, Nordjylland</text>
    <text x="56" y="252" font-size="12" font-style="italic" fill="#58554F">Alfred Nielsen · 1933–2018</text>

    <circle cx="532" cy="104" r="6" fill="#7E535A" stroke="#F4F2EC" stroke-width="2"/>
    <text x="436" y="84">Västanfjärd, Kimitoön</text>
    <text x="436" y="128" font-size="12" font-style="italic" fill="#58554F">Eira Viola Henriksson · 1936–2026</text>

    <circle cx="268" cy="188" r="7" fill="#8E633A" stroke="#F4F2EC" stroke-width="2.2"/>
    <text x="282" y="182" font-weight="600">Surte (Nödinge)</text>
    <text x="282" y="202" font-size="12.5" font-style="italic" fill="#5A7472">Svenska medborgare · 13 maj 1976</text>
  </g>
</svg>`;
  }

  window.Facsimile = {
    renderArtifactVisual,
    renderBookMap
  };
})();
