// Artifacts Gallery, Index table & Dark Fullscreen Lightbox with Hotspots, Compare & Parsed Text
(function () {
  const ArtifactsView = {
    galleryEl: null,
    indexEl: null,
    lightboxEl: null,
    panZoomEl: null,
    panelEl: null,
    comparePaneEl: null,

    galleryZoom: 1,
    activeCategory: "all", // 'all' | 'heraldry' | 'portraits' | 'places' | 'documents'
    onlyOriginalScans: false,
    searchQuery: "",
    currentIdx: 0,
    infoOpen: false,
    parsedMode: false,
    activeHotspotId: null,
    compareArtifactId: null,

    // Lightbox pan/zoom state
    lbScale: 1,
    lbTx: 0,
    lbTy: 0,
    dragging: false,
    dragOrigin: { x: 0, y: 0 },
    txOrigin: { x: 0, y: 0 },

    init() {
      this.galleryEl = document.getElementById("artifactsGallery");
      this.indexEl = document.getElementById("artifactsIndex");
      this.lightboxEl = document.getElementById("artifactLightbox");
      this.panZoomEl = document.getElementById("lbPanZoom");
      this.panelEl = document.getElementById("lbPanel");
      this.comparePaneEl = document.getElementById("lbComparePane");

      this.bindLightboxEvents();
      this.render();
    },

    setMode(mode) {
      Store.state.artifactsMode = mode;
      const isGallery = mode === "gallery";
      this.galleryEl.hidden = !isGallery;
      this.indexEl.hidden = isGallery;
      this.render();
    },

    setGalleryZoom(next) {
      this.galleryZoom = Math.min(1.5, Math.max(0.6, next));
      this.galleryEl.style.transform = `scale(${this.galleryZoom})`;
      const el = document.getElementById("artifactsZoomReadout");
      if (el) el.textContent = `${Math.round(this.galleryZoom * 100)}%`;
    },

    setBranch(branch) {
      Store.state.artifactsBranch = branch;
      this.render();
    },

    render() {
      const allItems = Store.data.artifacts || [];
      const activeBranch = Store.state.artifactsBranch;
      const cat = this.activeCategory;

      const branchCounts = { all: allItems.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      allItems.forEach((a) => {
        const info = Store.getEntityBranchInfo(a.peopleIds, a.branch || null);
        Store.BRANCH_ORDER.forEach((k) => {
          if (info.branches.includes(k)) branchCounts[k]++;
        });
      });

      const branchFiltered = allItems.filter((a) =>
        Store.matchesBranch(Store.getEntityBranchInfo(a.peopleIds, a.branch || null), activeBranch)
      );

      const q = (this.searchQuery || "").trim().toLowerCase();
      const matchesQuery = (a) => {
        if (!q) return true;
        return (
          (a.title || "").toLowerCase().includes(q) ||
          (a.date || "").toLowerCase().includes(q) ||
          (a.archiveRef || "").toLowerCase().includes(q) ||
          (a.summary || "").toLowerCase().includes(q)
        );
      };
      const isOrigScan = (a) => Boolean(a.imageUrl && !a.isReconstructed && (a.category || "documents") === "documents");

      const items = branchFiltered.filter((a) => {
        if (cat !== "all" && (a.category || "documents") !== cat) return false;
        if (this.onlyOriginalScans && !isOrigScan(a)) return false;
        return matchesQuery(a);
      });

      const counts = {
        all: branchFiltered.length,
        heraldry: branchFiltered.filter((a) => a.category === "heraldry").length,
        portraits: branchFiltered.filter((a) => a.category === "portraits").length,
        places: branchFiltered.filter((a) => a.category === "places").length,
        documents: branchFiltered.filter((a) => (a.category || "documents") === "documents").length,
        origScans: branchFiltered.filter(isOrigScan).length
      };

      // Branch sub-tabs above gallery/index
      let branchBar = document.getElementById("artifactsBranchBar");
      if (!branchBar) {
        branchBar = document.createElement("div");
        branchBar.id = "artifactsBranchBar";
        branchBar.className = "view-subtabs-wrap";
        branchBar.style.marginBottom = "12px";
        this.galleryEl.parentElement.insertBefore(branchBar, this.galleryEl);
      }
      branchBar.innerHTML = Store.renderBranchTabs(activeBranch, {
        allLabel: "Alla grenar",
        counts: branchCounts,
        dataAttr: "data-art-branch"
      });
      branchBar.querySelectorAll("[data-art-branch]").forEach((btn) => {
        btn.addEventListener("click", () => this.setBranch(btn.dataset.artBranch));
      });

      // Category filter chips above gallery
      let filterBar = document.getElementById("artifactsFilterBar");
      if (!filterBar) {
        filterBar = document.createElement("div");
        filterBar.id = "artifactsFilterBar";
        filterBar.className = "artifacts-filter-bar";
        this.galleryEl.parentElement.insertBefore(filterBar, this.galleryEl);
      }
      filterBar.hidden = false;
      const chipHtml = [
        ["all", `Alla (${counts.all})`],
        ["documents", `Källor & dokument (${counts.documents})`],
        ["places", `Platser (${counts.places})`],
        ["heraldry", `Vapen & tavlor (${counts.heraldry})`],
        ["portraits", `Porträtt, mynt & sigill (${counts.portraits})`]
      ]
        .map(
          ([k, label]) =>
            `<button class="filter-chip ${cat === k ? "active" : ""}" data-art-cat="${k}" type="button">${label}</button>`
        )
        .join("");

      const existingInput = filterBar.querySelector("#artifactsSearchInput");
      const hadFocus = existingInput && document.activeElement === existingInput;
      const selStart = existingInput ? existingInput.selectionStart : null;

      filterBar.innerHTML =
        chipHtml +
        `<button class="filter-chip ${this.onlyOriginalScans ? "active" : ""}" id="artifactsOrigToggle" type="button" title="Visa endast skannade originalhandlingar">Endast originalscans (${counts.origScans})</button>` +
        `<input type="search" id="artifactsSearchInput" class="artifacts-search-input" placeholder="Filtrera arkiv (ort, namn, år)…" value="${String(this.searchQuery || "").replace(/"/g, "&quot;")}" />`;

      filterBar.querySelectorAll("[data-art-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeCategory = btn.dataset.artCat;
          this.render();
        });
      });
      filterBar.querySelector("#artifactsOrigToggle")?.addEventListener("click", () => {
        this.onlyOriginalScans = !this.onlyOriginalScans;
        this.render();
      });
      const newInput = filterBar.querySelector("#artifactsSearchInput");
      newInput?.addEventListener("input", (e) => {
        this.searchQuery = e.target.value;
        this.render();
      });
      if (hadFocus && newInput) {
        newInput.focus();
        if (selStart !== null) newInput.setSelectionRange(selStart, selStart);
      }

      // Gallery wall
      this.galleryEl.innerHTML =
        items
          .map((art) => {
            const isHeraldry = art.category === "heraldry";
            const isPortrait = art.category === "portraits";
            const isContain = isHeraldry || isPortrait || art.thumbFit === "contain";
            const tall = isHeraldry || isPortrait || (art.template && art.template !== "obituary-1969");
            const bInfo = Store.getEntityBranchInfo(art.peopleIds, art.branch || null);
            const badgesHtml = bInfo.branches
              .map((k) => {
                const bm = Store.BRANCHES[k];
                return `<span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.label}</span>`;
              })
              .join(" ");
            return `<button class="artifact-wall-item" data-open-art="${art.id}" type="button">
              <div class="artifact-paper ${tall ? "tall" : ""} ${isHeraldry ? "heraldry" : ""} ${isPortrait ? "portraits" : ""} ${isContain ? "media-contain" : ""}">
                ${window.Facsimile.renderArtifactVisual(art)}
              </div>
              <div class="artifact-wall-label">${art.title}</div>
              <div class="artifact-wall-date">${art.isReconstructed ? "Återskapad sammanfattning · " : ""}${art.date || ""}${art.type ? ` · ${art.type}` : ""}</div>
              <div class="artifact-branch-row">${badgesHtml}</div>
            </button>`;
          })
          .join("") +
        `<button class="artifact-upload-tile" id="uploadArtifactTile" type="button">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          <span style="font-family:var(--font-serif);font-size:16px">Ladda upp eget foto eller skanning</span>
          <span style="font-size:11.5px;color:var(--ink-muted)">Pärmsidor, betyg, porträtt eller brev</span>
        </button>`;

      this.galleryEl.querySelectorAll("[data-open-art]").forEach((btn) => {
        btn.addEventListener("click", () => this.openLightbox(btn.dataset.openArt));
      });
      this.galleryEl.querySelector("#uploadArtifactTile")?.addEventListener("click", () => {
        window.Modals.openAddArtifact();
      });

      // Index table
      this.indexEl.innerHTML = `
        <table class="index-table">
          <thead>
            <tr>
              <th>År / Datum</th>
              <th>Objekt</th>
              <th>Gren</th>
              <th>Typ</th>
              <th>Arkivkälla</th>
            </tr>
          </thead>
          <tbody>
            ${items
              .map((art) => {
                const bm = Store.getEntityBranchInfo(art.peopleIds, art.branch || null).meta;
                return `<tr data-open-art="${art.id}">
                  <td style="white-space:nowrap;color:var(--ink-secondary)">${art.date || art.year || "—"}</td>
                  <td style="font-family:var(--font-serif);font-size:15.5px;font-weight:500">${art.title}</td>
                  <td><span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.label}</span></td>
                  <td>${art.type || ""}</td>
                  <td style="color:var(--ink-muted);font-size:12.5px">${art.archiveRef || ""}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>`;

      this.indexEl.querySelectorAll("[data-open-art]").forEach((tr) => {
        tr.addEventListener("click", () => this.openLightbox(tr.dataset.openArt));
      });
    },

    openLightbox(artifactId, openInfo = false) {
      const idx = Store.data.artifacts.findIndex((a) => a.id === artifactId);
      if (idx === -1) return;
      this.currentIdx = idx;
      this.infoOpen = openInfo;
      this.parsedMode = false;
      this.activeHotspotId = null;
      this.compareArtifactId = null;
      this.resetTransform();
      this.renderLightbox();
      this.lightboxEl.hidden = false;
    },

    closeLightbox() {
      this.lightboxEl.hidden = true;
      this.compareArtifactId = null;
      this.activeHotspotId = null;
    },

    resetTransform() {
      this.lbScale = 1;
      this.lbTx = 0;
      this.lbTy = 0;
      this.applyTransform();
    },

    applyTransform() {
      this.panZoomEl.style.transform = `translate(${this.lbTx}px, ${this.lbTy}px) scale(${this.lbScale})`;
      const pct = document.getElementById("lbZoomPct");
      if (pct) pct.textContent = `${Math.round(this.lbScale * 100)}%`;
    },

    focusHotspot(hotspot) {
      if (!hotspot) {
        this.activeHotspotId = null;
        this.resetTransform();
        this.renderLightboxDocument();
        this.renderLightboxPanel();
        return;
      }
      if (this.activeHotspotId === hotspot.id) {
        this.focusHotspot(null);
        return;
      }
      this.activeHotspotId = hotspot.id;
      this.lbScale = hotspot.zoom || 2.3;
      const stageRect = document.getElementById("lbStage").getBoundingClientRect();
      const docEl = this.panZoomEl.querySelector(".lb-doc-wrap");
      const docW = docEl ? docEl.offsetWidth : 460;
      const docH = docEl ? docEl.offsetHeight : 600;
      // Offset so the hotspot (x,y in 0..1) centers in the viewport
      this.lbTx = (0.5 - hotspot.x) * docW * this.lbScale;
      this.lbTy = (0.5 - hotspot.y) * docH * this.lbScale;
      // Keep reasonable bounds
      const limitX = stageRect.width * 0.85;
      const limitY = stageRect.height * 0.85;
      this.lbTx = Math.max(-limitX, Math.min(limitX, this.lbTx));
      this.lbTy = Math.max(-limitY, Math.min(limitY, this.lbTy));
      this.applyTransform();
      this.renderLightboxDocument();
      this.renderLightboxPanel();
    },

    renderLightbox() {
      const items = Store.data.artifacts;
      const art = items[this.currentIdx];
      if (!art) return;

      const pad = (n) => String(n).padStart(3, "0");
      document.getElementById("lightboxCounter").textContent = `${pad(this.currentIdx + 1)} / ${pad(items.length)}`;
      document.getElementById("lbCaptionTitle").textContent = art.title;
      document.getElementById("lbCaptionSub").textContent = `${art.date || ""}${art.archiveRef ? " · " + art.archiveRef : ""}`;

      const infoBtn = document.getElementById("lbInfoBtn");
      infoBtn.classList.toggle("active", this.infoOpen);
      this.panelEl.hidden = !this.infoOpen;

      const compareCloseBtn = document.getElementById("lbCompareCloseBtn");
      compareCloseBtn.hidden = !this.compareArtifactId;
      this.comparePaneEl.hidden = !this.compareArtifactId;
      if (this.compareArtifactId) {
        const other = Store.getArtifact(this.compareArtifactId);
        if (other) {
          this.comparePaneEl.innerHTML = `
            <div style="font-size:11.5px;color:var(--ink-dark-muted);letter-spacing:0.04em;text-transform:uppercase">Jämförelse</div>
            ${window.Facsimile.renderArtifactVisual(other)}
            <div style="font-family:var(--font-serif);font-style:italic;font-size:16px">${other.title}</div>
          `;
        }
      }

      this.renderLightboxDocument();
      this.renderLightboxPanel();
      this.applyTransform();
    },

    renderLightboxDocument() {
      const art = Store.data.artifacts[this.currentIdx];
      if (!art) return;
      const hs = (art.hotspots || []).find((h) => h.id === this.activeHotspotId);
      const ring = hs
        ? `<div class="lb-hotspot-ring" style="left:${hs.x * 100}%;top:${hs.y * 100}%"></div>`
        : "";
      this.panZoomEl.innerHTML = `
        <div class="lb-doc-wrap">
          ${window.Facsimile.renderArtifactVisual(art)}
          ${ring}
        </div>`;
    },

    renderLightboxPanel() {
      const art = Store.data.artifacts[this.currentIdx];
      if (!art || !this.infoOpen) return;

      if (this.parsedMode) {
        this.panelEl.innerHTML = `
          <button class="lb-btn" id="lbBackToArtBtn" type="button" style="margin-bottom:14px">← Tillbaka till dokument</button>
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px">
            <h3 class="lb-panel-title" style="margin:0">Tolkad text</h3>
            <span style="font-size:12px;color:var(--ink-dark-muted)">Svenska</span>
          </div>
          ${art.parsedText?.notes ? `<p class="lb-panel-summary">${art.parsedText.notes}</p>` : ""}
          <pre class="lb-parsed-pre">${art.parsedText?.sv || "Ingen tolkad text angiven."}</pre>
        `;
        this.panelEl.querySelector("#lbBackToArtBtn")?.addEventListener("click", () => {
          this.parsedMode = false;
          this.renderLightboxPanel();
        });
        return;
      }

      const hotspots = art.hotspots || [];
      const compares = (art.compareWith || []).map((id) => Store.getArtifact(id)).filter(Boolean);
      const people = (art.peopleIds || []).map((id) => Store.getPerson(id)).filter(Boolean);
      const activeHs = hotspots.find((h) => h.id === this.activeHotspotId);

      this.panelEl.innerHTML = `
        <div class="lb-panel-eyebrow">${art.type || "Dokument"} · ${art.date || ""}</div>
        ${art.isReconstructed ? `<div style="display:inline-block;margin-bottom:10px;padding:3px 9px;border-radius:99px;background:rgba(233,198,128,0.16);color:#EBD8B2;font-size:11px;font-weight:500">Återskapad sammanfattning · ej originaldokument</div>` : ""}
        <h3 class="lb-panel-title">${art.title}</h3>
        <p class="lb-panel-summary">${art.summary || ""}</p>

        ${
          hotspots.length
            ? `<div class="lb-hotspot-list">
                ${hotspots
                  .map(
                    (h) => `
                  <button class="lb-hotspot-btn ${this.activeHotspotId === h.id ? "active" : ""}" data-hotspot="${h.id}" type="button">
                    <span>⌖</span>
                    <span>${h.label}</span>
                  </button>
                  ${
                    activeHs && activeHs.id === h.id && h.note
                      ? `<div class="lb-hotspot-note">${h.note}</div>`
                      : ""
                  }`
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          compares.length
            ? `<div class="lb-hotspot-list">
                ${compares
                  .map(
                    (c) => `<button class="lb-hotspot-btn ${this.compareArtifactId === c.id ? "active" : ""}" data-compare="${c.id}" type="button">
                      <span>▯▯</span>
                      <span>Jämför · ${c.title}</span>
                    </button>`
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          people.length
            ? `<div style="margin-bottom:14px">
                <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-dark-muted);margin-bottom:7px">Kopplade personer</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${people
                    .map(
                      (p) => `<button class="lb-btn" data-lb-person="${p.id}" type="button" style="height:28px;font-size:12px">${p.shortName || p.name}</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }

        ${
          art.parsedText?.sv
            ? `<div class="lb-parsed-box">
                <div class="lb-parsed-head">
                  <strong style="font-size:13.5px">Tolkad text &amp; bakgrund</strong>
                  <button class="lb-btn" id="lbOpenParsedBtn" type="button" style="height:28px;font-size:12px">Läs hela ›</button>
                </div>
                <p class="lb-panel-summary" style="margin:0;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden">${art.parsedText.sv}</p>
              </div>`
            : ""
        }

        ${
          art.credit
            ? `<div class="artifact-license-tag">
                Bildkälla: ${art.credit}${art.sourceUrl ? ` · <a href="${art.sourceUrl}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>` : ""}
              </div>`
            : ""
        }
      `;

      this.panelEl.querySelectorAll("[data-hotspot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hs = hotspots.find((h) => h.id === btn.dataset.hotspot);
          this.focusHotspot(hs);
        });
      });

      this.panelEl.querySelectorAll("[data-compare]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.compare;
          this.compareArtifactId = this.compareArtifactId === id ? null : id;
          this.renderLightbox();
        });
      });

      this.panelEl.querySelectorAll("[data-lb-person]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.closeLightbox();
          window.PersonDrawer.open(btn.dataset.lbPerson);
        });
      });

      this.panelEl.querySelector("#lbOpenParsedBtn")?.addEventListener("click", () => {
        this.parsedMode = true;
        this.renderLightboxPanel();
      });
    },

    bindLightboxEvents() {
      document.getElementById("lbCloseBtn").addEventListener("click", () => this.closeLightbox());
      document.getElementById("lbInfoBtn").addEventListener("click", () => {
        this.infoOpen = !this.infoOpen;
        this.renderLightbox();
      });
      document.getElementById("lbCompareCloseBtn").addEventListener("click", () => {
        this.compareArtifactId = null;
        this.renderLightbox();
      });

      document.getElementById("lbPrevBtn").addEventListener("click", () => {
        const len = Store.data.artifacts.length;
        this.currentIdx = (this.currentIdx - 1 + len) % len;
        this.activeHotspotId = null;
        this.parsedMode = false;
        this.resetTransform();
        this.renderLightbox();
      });

      document.getElementById("lbNextBtn").addEventListener("click", () => {
        const len = Store.data.artifacts.length;
        this.currentIdx = (this.currentIdx + 1) % len;
        this.activeHotspotId = null;
        this.parsedMode = false;
        this.resetTransform();
        this.renderLightbox();
      });

      document.getElementById("lbZoomIn").addEventListener("click", () => {
        this.lbScale = Math.min(5, this.lbScale * 1.25);
        this.applyTransform();
      });

      document.getElementById("lbZoomOut").addEventListener("click", () => {
        this.lbScale = Math.max(0.6, this.lbScale / 1.25);
        if (this.lbScale <= 1.02) {
          this.lbTx = 0;
          this.lbTy = 0;
        }
        this.applyTransform();
      });

      const stage = document.getElementById("lbStage");
      stage.addEventListener("mousedown", (e) => {
        this.dragging = true;
        this.panZoomEl.classList.add("dragging");
        this.dragOrigin = { x: e.clientX, y: e.clientY };
        this.txOrigin = { x: this.lbTx, y: this.lbTy };
      });

      window.addEventListener("mousemove", (e) => {
        if (!this.dragging) return;
        this.lbTx = this.txOrigin.x + (e.clientX - this.dragOrigin.x);
        this.lbTy = this.txOrigin.y + (e.clientY - this.dragOrigin.y);
        this.applyTransform();
      });

      window.addEventListener("mouseup", () => {
        if (!this.dragging) return;
        this.dragging = false;
        this.panZoomEl.classList.remove("dragging");
      });

      stage.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.15 : 0.87;
          this.lbScale = Math.min(6, Math.max(0.6, this.lbScale * factor));
          this.applyTransform();
        },
        { passive: false }
      );

      // Mobile touch pan & pinch in lightbox
      let lbTouch = { x: 0, y: 0, tx: 0, ty: 0, dist: 0, scale: 1 };
      stage.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            this.panZoomEl.classList.add("dragging");
            lbTouch.x = e.touches[0].clientX;
            lbTouch.y = e.touches[0].clientY;
            lbTouch.tx = this.lbTx;
            lbTouch.ty = this.lbTy;
          } else if (e.touches.length === 2) {
            e.preventDefault();
            lbTouch.dist = Math.hypot(
              e.touches[1].clientX - e.touches[0].clientX,
              e.touches[1].clientY - e.touches[0].clientY
            );
            lbTouch.scale = this.lbScale;
          }
        },
        { passive: false }
      );
      stage.addEventListener(
        "touchmove",
        (e) => {
          e.preventDefault();
          if (e.touches.length === 1) {
            this.lbTx = lbTouch.tx + (e.touches[0].clientX - lbTouch.x);
            this.lbTy = lbTouch.ty + (e.touches[0].clientY - lbTouch.y);
            this.applyTransform();
          } else if (e.touches.length === 2 && lbTouch.dist > 0) {
            const dist = Math.hypot(
              e.touches[1].clientX - e.touches[0].clientX,
              e.touches[1].clientY - e.touches[0].clientY
            );
            this.lbScale = Math.min(6, Math.max(0.6, lbTouch.scale * (dist / lbTouch.dist)));
            this.applyTransform();
          }
        },
        { passive: false }
      );
      stage.addEventListener("touchend", () => {
        this.panZoomEl.classList.remove("dragging");
      });
    }
  };

  window.ArtifactsView = ArtifactsView;
})();
