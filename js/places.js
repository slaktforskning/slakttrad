// Interactive Archival Places Map (Leaflet + CartoDB Positron No-Labels + Dynamic Clustering + Offline SVG Fallback)
(function () {
  const PlacesView = {
    map: null,
    markersLayer: null,
    selectedPlaceId: null,
    usingFallback: false,
    initialized: false,

    init() {
      // Lazy-initialize when Places tab opens so Leaflet measures non-zero container size
    },

    ensureMap() {
      if (this.initialized) {
        if (this.map) {
          setTimeout(() => this.map.invalidateSize(), 60);
        }
        return;
      }
      this.initialized = true;

      if (typeof window.L === "undefined") {
        this.enableSvgFallback();
        return;
      }

      try {
        this.map = L.map("placesMap", {
          center: [57.9, 14.8],
          zoom: 5,
          minZoom: 2,
          maxZoom: 14,
          zoomControl: false,
          attributionControl: false
        });

        // Esri World Light Gray Base — clean minimalist no-labels archival cartography, no API key required
        const tileLayer = L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
          {
            maxZoom: 16
          }
        );
        tileLayer.addTo(this.map);

        this.markersLayer = L.layerGroup().addTo(this.map);

        this.map.on("zoomend moveend", () => {
          this.renderClusters();
          this.syncZoomReadout();
        });

        this.renderBranchBar();
        this.renderClusters();
        this.syncZoomReadout();
      } catch (e) {
        console.warn("Leaflet failed, switching to offline archival map:", e);
        this.enableSvgFallback();
      }
    },

    getPlaceBranchInfo(pl) {
      return Store.getEntityBranchInfo(pl.peopleIds || [], pl.branch || null);
    },

    renderBranchBar() {
      const viewEl = document.getElementById("view-places");
      if (!viewEl) return;
      let bar = document.getElementById("placesBranchOverlay");
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "placesBranchOverlay";
        bar.className = "places-branch-overlay";
        viewEl.appendChild(bar);
      }
      const allPlaces = Store.data.places || [];
      const counts = { all: allPlaces.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      allPlaces.forEach((pl) => {
        const info = this.getPlaceBranchInfo(pl);
        Store.BRANCH_ORDER.forEach((k) => {
          if (info.branches.includes(k)) counts[k]++;
        });
      });
      const sortedPlaces = [...allPlaces].sort((a, b) => a.name.localeCompare(b.name, "sv"));
      bar.innerHTML =
        Store.renderBranchTabs(Store.state.placesBranch, {
          allLabel: "Alla platser",
          counts,
          dataAttr: "data-places-branch"
        }) +
        `<select id="placesQuickJump" class="places-jump-select" aria-label="Hoppa till region eller plats">
          <option value="">Hoppa till region / plats…</option>
          <optgroup label="Regioner">
            <option value="region:tjorn">Tjörn &amp; Bohuslän</option>
            <option value="region:dk-north">Nordjylland &amp; Læsø</option>
            <option value="region:fi">Kimitoön &amp; Åboland</option>
            <option value="region:dalarna">Älvdalen &amp; Eda</option>
            <option value="region:europe">Medeltida Europa</option>
          </optgroup>
          <optgroup label="Alla platser (${sortedPlaces.length})">
            ${sortedPlaces.map((pl) => `<option value="place:${pl.id}">${this.cleanClusterName(pl.name)}</option>`).join("")}
          </optgroup>
        </select>`;
      bar.querySelectorAll("[data-places-branch]").forEach((btn) => {
        btn.addEventListener("click", () => this.setBranch(btn.dataset.placesBranch));
      });
      bar.querySelector("#placesQuickJump")?.addEventListener("change", (e) => {
        const val = e.target.value;
        e.target.value = "";
        if (!val || !this.map) return;
        const regionViews = {
          "region:tjorn": { lat: 58.18, lng: 11.68, z: 9 },
          "region:dk-north": { lat: 57.18, lng: 10.15, z: 8 },
          "region:fi": { lat: 60.05, lng: 22.52, z: 9 },
          "region:dalarna": { lat: 60.6, lng: 13.1, z: 7 },
          "region:europe": { lat: 52.5, lng: 15.0, z: 4 }
        };
        if (regionViews[val]) {
          const rv = regionViews[val];
          this.map.flyTo([rv.lat, rv.lng], rv.z, { duration: 0.65 });
        } else if (val.startsWith("place:")) {
          const pid = val.slice(6);
          const pl = Store.getPlace(pid);
          if (pl) {
            this.map.flyTo([pl.lat, pl.lng], Math.max(this.map.getZoom(), 10), { duration: 0.65 });
            this.openPlaceDrawer(pid);
          }
        }
      });
    },

    setBranch(branch) {
      Store.state.placesBranch = branch;
      this.renderBranchBar();
      this.renderClusters();
      if (this.map) {
        const filtered = this.getFilteredPlaces();
        if (filtered.length === 1) {
          this.map.flyTo([filtered[0].lat, filtered[0].lng], 9, { duration: 0.65 });
        } else if (filtered.length > 1) {
          if (branch === "all") {
            this.fitAll();
          } else {
            const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
            this.map.flyToBounds(bounds.pad(0.28), { maxZoom: 10, duration: 0.65 });
          }
        }
      }
    },

    getFilteredPlaces() {
      const era = Store.state.placesEra;
      const activeBranch = Store.state.placesBranch;
      return Store.data.places.filter((pl) => {
        const info = this.getPlaceBranchInfo(pl);
        if (!Store.matchesBranch(info, activeBranch)) return false;
        if (era === "all") return true;
        const nums = (pl.yearSpan || "").match(/\b\d{3,4}\b/g);
        if (!nums) return true;
        const years = nums.map(Number);
        const minY = Math.min(...years);
        const maxY = Math.max(...years);
        const [a, b] = era.split("-").map(Number);
        return maxY >= a && minY <= b;
      });
    },

    getPlaceScore(pl) {
      const pCount = (pl.peopleIds || []).length;
      let evCount = 0;
      (pl.peopleIds || []).forEach((pid) => {
        const p = Store.getPerson(pid);
        (p?.events || []).forEach((ev) => {
          if (ev.placeId === pl.id) evCount++;
        });
      });
      return Math.max(1, pCount + evCount);
    },

    cleanClusterName(rawName) {
      let s = String(rawName || "").trim();
      // Remove parenthetical suffixes before splitting on comma so parentheses never break
      s = s.replace(/\s*\([^)]*\)/g, "").trim();
      if (s.includes(",")) s = s.split(",")[0].trim();
      return s || rawName;
    },

    getClusterDisplayName(places, main) {
      if (places.length <= 1) return main.name;
      const ids = new Set(places.map((p) => p.id));
      const tjornIds = ["tolleby", "bo-tjorn", "olsnas", "sunna", "sundsby", "stenkyrka", "hovlanda", "tyfta", "valla-tjorn"];
      const westSeIds = [...tjornIds, "krokstad", "sanne", "rannelanda", "mo-bohuslan", "hedekas", "bohus", "dragsmark", "surte", "masthugget", "kallandso", "kartorp", "forstena", "falkenberg", "arlosa"];
      const dkNorthIds = ["orum", "fjerritslev", "lild", "hellevad", "hals", "laeso"];
      const dkZealandIds = ["soro", "snedinge", "ravnstrup-sj", "kopenhamn", "skarsholm", "malmo"];
      const fiAbolandIds = ["vastanfjard", "dragsfjard", "kimito", "hitis", "nagu", "dalsbruk", "pusula"];

      if (places.every((p) => tjornIds.includes(p.id))) return "Tjörn";
      if (places.length >= 6 && places.filter((p) => westSeIds.includes(p.id)).length >= 5) return "Bohuslän med omnejd";
      if (places.length >= 3 && places.filter((p) => dkNorthIds.includes(p.id)).length >= 3) return "Nordjylland & Læsø";
      if (places.length >= 3 && places.filter((p) => dkZealandIds.includes(p.id)).length >= 3) return "Själland & Öresund";
      if (places.length >= 3 && places.filter((p) => fiAbolandIds.includes(p.id)).length >= 3) return "Åbolands skärgård";
      return this.cleanClusterName(main.name);
    },

    // Screen-space clustering so Tjörn's 7 close villages smoothly merge at regional zoom and split as you zoom in!
    renderClusters() {
      if (!this.map || !this.markersLayer) return;
      this.markersLayer.clearLayers();
      const places = this.getFilteredPlaces();
      const zoom = this.map.getZoom();
      const clusterPx = zoom >= 11 ? 26 : zoom >= 8 ? 46 : 56;

      const clusters = [];
      places.forEach((pl) => {
        const pt = this.map.latLngToContainerPoint([pl.lat, pl.lng]);
        let found = null;
        for (const cl of clusters) {
          if (Math.hypot(cl.pt.x - pt.x, cl.pt.y - pt.y) < clusterPx) {
            found = cl;
            break;
          }
        }
        if (found) {
          found.places.push(pl);
          found.score += this.getPlaceScore(pl);
        } else {
          clusters.push({
            pt,
            lat: pl.lat,
            lng: pl.lng,
            places: [pl],
            score: this.getPlaceScore(pl)
          });
        }
      });

      // Sort highest-priority clusters first so important pins keep visible labels during collision check
      clusters.sort((a, b) => {
        const aSel = a.places.some((p) => p.id === this.selectedPlaceId) ? 1 : 0;
        const bSel = b.places.some((p) => p.id === this.selectedPlaceId) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
        return b.score - a.score;
      });

      const placedLabelBoxes = [];

      clusters.forEach((cl) => {
        // Pick primary place (most people or selected)
        cl.places.sort((a, b) => (b.peopleIds?.length || 0) - (a.peopleIds?.length || 0));
        const main = cl.places.find((p) => p.id === this.selectedPlaceId) || cl.places[0];
        const isSelected = cl.places.some((p) => p.id === this.selectedPlaceId);
        const baseName = this.getClusterDisplayName(cl.places, main);
        const label = cl.places.length > 1 ? `${baseName} (+${cl.places.length - 1})` : baseName;
        const activeBranch = Store.state.placesBranch;
        const mainInfo = this.getPlaceBranchInfo(main);
        const pinColor =
          activeBranch && activeBranch !== "all" && Store.BRANCHES[activeBranch]
            ? Store.BRANCHES[activeBranch].color
            : mainInfo.meta.color;

        // Generous screen-space bounding-box collision avoidance so nearby pins (e.g. Jelling & Skarsholm) never overlap
        const estW = Math.min(230, Math.max(82, label.length * 7.6 + 24));
        const box = { x1: cl.pt.x - estW / 2, x2: cl.pt.x + estW / 2, y1: cl.pt.y - 16, y2: cl.pt.y + 34 };
        const collides =
          !isSelected &&
          zoom < 9 &&
          placedLabelBoxes.some(
            (b) => !(box.x2 < b.x1 - 10 || box.x1 > b.x2 + 10 || box.y2 < b.y1 - 6 || box.y1 > b.y2 + 6)
          );
        if (!collides) placedLabelBoxes.push(box);

        const icon = L.divIcon({
          className: "",
          html: `<div class="archival-pin-wrap ${isSelected ? "selected" : ""} ${collides ? "label-compact" : ""}" style="--pin-color:${pinColor}" title="${label}">
            <div class="archival-pin-circle">${cl.score}</div>
            <div class="archival-pin-label">${label}</div>
          </div>`,
          iconSize: [0, 0]
        });

        const marker = L.marker([main.lat, main.lng], { icon }).addTo(this.markersLayer);
        marker.on("click", () => {
          if (cl.places.length > 1 && this.map.getZoom() < 10) {
            const bounds = L.latLngBounds(cl.places.map((p) => [p.lat, p.lng]));
            this.map.flyToBounds(bounds.pad(0.45), { maxZoom: 11, duration: 0.65 });
          } else {
            this.openPlaceDrawer(main.id, cl.places);
          }
        });
      });
    },

    openPlaceDrawer(placeId, nearbyList = null) {
      const place = Store.getPlace(placeId);
      if (!place) return;
      this.selectedPlaceId = placeId;
      Store.state.selectedPlaceId = placeId;
      Store.state.selectedPersonId = null;
      window.App?.clearPersonHash?.();
      this.renderClusters();

      const drawerEl = document.getElementById("detailDrawer");
      const contentEl = document.getElementById("drawerContent");
      const pSet = new Set(place.peopleIds || []);
      (Store.data.people || []).forEach((p) => {
        if (p.birthPlaceId === place.id) pSet.add(p.id);
      });
      const people = Array.from(pSet).map((id) => Store.getPerson(id)).filter(Boolean);

      const aSet = new Set(place.artifactIds || []);
      (Store.data.artifacts || []).forEach((a) => {
        if (a.placeId === place.id) aSet.add(a.id);
      });
      const artifacts = Array.from(aSet).map((id) => Store.getArtifact(id)).filter(Boolean);

      // Find nearby places within 45 km
      const nearby =
        nearbyList && nearbyList.length > 1
          ? nearbyList
          : Store.data.places.filter(
              (other) =>
                other.id !== place.id &&
                Math.hypot(other.lat - place.lat, other.lng - place.lng) < 0.45
            );

      const renderList = (query = "") => {
        const q = query.trim().toLowerCase();
        const listEl = contentEl.querySelector("#placePeopleList");
        if (!listEl) return;

        const filtered = people.filter((p) => {
          if (!q) return true;
          const evText = (p.events || []).map((e) => `${e.date} ${e.title}`).join(" ").toLowerCase();
          return p.name.toLowerCase().includes(q) || evText.includes(q);
        });

        listEl.innerHTML = filtered
          .map((p) => {
            const rel = Store.getRelationshipLabel(p.id);
            const evs = (p.events || []).filter((e) => e.placeId === place.id);
            return `<button class="rel-person-row" data-place-person="${p.id}" type="button" style="align-items:flex-start">
              <div class="rel-person-left" style="align-items:flex-start">
                <span class="rel-avatar-sm" style="margin-top:2px">${p.initials || "?"}</span>
                <div>
                  <div style="font-weight:600;font-size:14px">${p.name}</div>
                  <div style="font-size:12px;color:var(--ink-muted);margin-bottom:4px">${rel}</div>
                  ${
                    evs.length
                      ? evs
                          .map(
                            (e) => `<div style="font-size:12.5px;color:var(--ink-primary);margin-top:3px">
                              <strong>${e.date || ""}</strong> · ${e.title}
                            </div>`
                          )
                          .join("")
                      : `<div style="font-size:12px;color:var(--ink-secondary)">${Store.formatLifespan(p)}</div>`
                  }
                </div>
              </div>
              <span style="color:var(--ink-muted);margin-top:6px">›</span>
            </button>`;
          })
          .join("");

        listEl.querySelectorAll("[data-place-person]").forEach((btn) => {
          btn.addEventListener("click", () => window.PersonDrawer.open(btn.dataset.placePerson));
        });
      };

      contentEl.innerHTML = `
        <div class="drawer-topbar">
          <div style="font-size:12.5px;color:var(--ink-secondary)">
            ${
              nearby.length
                ? `<select id="nearbyPlaceSelect" style="border:none;background:none;font-weight:500;cursor:pointer;outline:none">
                    <option value="${place.id}">${nearby.length} närliggande platser ⌄</option>
                    ${nearby.map((n) => `<option value="${n.id}">${n.name}</option>`).join("")}
                  </select>`
                : `<span>Platsarkiv</span>`
            }
          </div>
          <button class="drawer-circle-btn" id="placeDrawerClose" type="button">×</button>
        </div>

        <h2 class="person-name" style="font-size:30px;margin-bottom:4px">${place.name}</h2>
        <div class="person-subline" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
          <span>${place.region} · ${place.yearSpan || ""}</span>
          ${this.getPlaceBranchInfo(place)
            .branches.map((k) => {
              const bm = Store.BRANCHES[k];
              return `<span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.label}</span>`;
            })
            .join("")}
        </div>
        <div style="font-size:12px;color:var(--ink-muted);margin:6px 0 14px">${people.length} personer · ${artifacts.length} dokument</div>
        <p class="drawer-bio" style="margin-bottom:16px">${place.description || ""}</p>

        ${
          artifacts.length
            ? `<div class="artifact-strip" style="margin-bottom:18px">
                ${artifacts
                  .map(
                    (a) => {
                      const mc = a.category === "heraldry" || a.category === "portraits" || a.thumbFit === "contain";
                      return `<button class="artifact-thumb-card ${mc ? "media-contain" : ""}" data-place-art="${a.id}" type="button" title="${a.title}">
                      ${window.Facsimile.renderArtifactVisual(a)}
                    </button>`;
                    }
                  )
                  .join("")}
              </div>`
            : ""
        }

        <h3 class="drawer-section-title" style="margin-bottom:10px">Personer &amp; händelser</h3>
        <input type="text" class="place-filter-input" id="placeFilterInput" placeholder="Filtrera på namn, årtal eller händelse…" />
        <div id="placePeopleList"></div>
      `;

      renderList("");
      contentEl.querySelector("#placeFilterInput")?.addEventListener("input", (e) => renderList(e.target.value));
      contentEl.querySelector("#placeDrawerClose")?.addEventListener("click", () => window.PersonDrawer.close());
      contentEl.querySelector("#nearbyPlaceSelect")?.addEventListener("change", (e) => {
        if (e.target.value && e.target.value !== place.id) {
          const target = Store.getPlace(e.target.value);
          if (target && this.map) this.map.flyTo([target.lat, target.lng], Math.max(this.map.getZoom(), 11), { duration: 0.5 });
          this.openPlaceDrawer(e.target.value);
        }
      });
      contentEl.querySelectorAll("[data-place-art]").forEach((btn) => {
        btn.addEventListener("click", () => window.ArtifactsView.openLightbox(btn.dataset.placeArt, true));
      });

      document.body.classList.add("drawer-open");
      drawerEl.classList.add("open");
      drawerEl.setAttribute("aria-hidden", "false");
    },

    clearSelection() {
      this.selectedPlaceId = null;
      this.renderClusters();
    },

    zoomIn() {
      if (this.map) this.map.zoomIn();
    },

    zoomOut() {
      if (this.map) this.map.zoomOut();
    },

    fitAll() {
      if (!this.map) return;
      const filtered = this.getFilteredPlaces().filter((p) => p.lng > -20); // Exclude distant North America unless specifically filtered
      if (filtered.length > 1) {
        const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
        this.map.flyToBounds(bounds, { paddingTopLeft: [48, 120], paddingBottomRight: [48, 110], maxZoom: 6, duration: 0.7 });
      } else {
        this.map.flyTo([58.3, 14.5], 5, { duration: 0.7 });
      }
    },

    syncZoomReadout() {
      const el = document.getElementById("placesZoomReadout");
      if (el && this.map) {
        const pct = Math.round(Math.pow(2, this.map.getZoom() - 5) * 100);
        el.textContent = `${pct}%`;
      }
    },

    setEra(era) {
      Store.state.placesEra = era;
      this.renderClusters();
    },

    // Clean offline fallback map if Leaflet CDN is unavailable
    enableSvgFallback() {
      this.usingFallback = true;
      document.getElementById("placesMap").hidden = true;
      const fb = document.getElementById("placesSvgFallback");
      fb.hidden = false;
      const places = this.getFilteredPlaces();
      fb.innerHTML = `<div style="padding:100px 40px;max-width:960px;margin:0 auto;overflow:auto;height:100%">
        <h2 style="font-family:var(--font-serif);font-size:28px;margin:0 0 18px">Släktens platser (offline-vy)</h2>
        <div class="pedigree-cards">
          ${places
            .map(
              (pl) => `<button class="pedigree-card" data-fb-place="${pl.id}" type="button">
                <span class="pedigree-dot" style="background:#364B48;color:#fff">${this.getPlaceScore(pl)}</span>
                <div>
                  <div class="pedigree-card-name">${pl.name}</div>
                  <div class="pedigree-card-meta">${pl.region} · ${pl.yearSpan || ""}</div>
                </div>
              </button>`
            )
            .join("")}
        </div>
      </div>`;
      fb.querySelectorAll("[data-fb-place]").forEach((b) => {
        b.addEventListener("click", () => this.openPlaceDrawer(b.dataset.fbPlace));
      });
    }
  };

  window.PlacesView = PlacesView;
})();
