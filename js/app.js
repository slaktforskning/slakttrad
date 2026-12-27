// Main Application Controller & Contextual Floating HUD
(function () {
  const App = {
    toastTimer: null,

    init() {
      window.PersonDrawer.init();
      window.TreeView.init();
      window.ArtifactsView.init();
      window.TimelineView.init();
      window.PlacesView.init();
      window.SummaryView.init();
      window.Modals.init();

      this.bindGlobalHud();
      this.bindKeyboard();

      Store.subscribe(() => {
        window.TreeView.rebuild();
        window.ArtifactsView.render();
        window.TimelineView.render();
        window.SummaryView.render();
        if (window.PlacesView.initialized) {
          window.PlacesView.renderClusters();
        }
        this.renderContextualControls();
        this.updateMythChip();
      });

      this.switchView("tree");
      this.updateMythChip();
      this.applyUrlHash({ isInitial: true });
      window.addEventListener("hashchange", () => this.applyUrlHash({ isInitial: false }));
    },

    bindGlobalHud() {
      // Bottom 5-tab navigation
      document.querySelectorAll("#mainNav .nav-tab").forEach((btn) => {
        btn.addEventListener("click", () => this.switchView(btn.dataset.view));
      });

      // Top-left title dropdown
      const titleBtn = document.getElementById("titleMenuBtn");
      const titleMenu = document.getElementById("titleMenu");
      titleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = titleMenu.hidden;
        this.closeAllDropdowns();
        titleMenu.hidden = !open;
        titleBtn.setAttribute("aria-expanded", String(open));
      });

      titleMenu.querySelectorAll("[data-menu-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.menuAction;
          this.closeAllDropdowns();
          if (act === "toggle-myth") {
            Store.state.showMyth = !Store.state.showMyth;
            Store.notify("myth-toggle");
            this.showToast(
              Store.state.showMyth
                ? "Obekräftad släktmyt visas nu (streckad kant)"
                : "Visar endast källbelagda släktled"
            );
          } else if (act === "open-critique") {
            this.switchView("summary");
            window.SummaryView.scrollToChapter("ch-6");
          } else if (act === "export-gedcom") {
            this.exportGedcom();
          } else if (act === "export-json") {
            this.exportJson();
          } else if (act === "import-json") {
            document.getElementById("jsonImportInput").click();
          } else if (act === "reset-data") {
            if (confirm("Återställa alla ändringar till originaldatan?")) {
              Store.resetToDefault();
              this.showToast("Originaldata återställd");
            }
          }
        });
      });

      document.getElementById("jsonImportInput").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            Store.importData(JSON.parse(reader.result));
            this.showToast("Släktdata importerad!");
          } catch (err) {
            alert("Kunde inte läsa JSON-filen: " + err.message);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });

      document.getElementById("resetRootBtn").addEventListener("click", () => {
        this.setRootPerson(Store.data.meta.rootPersonId);
      });

      document.getElementById("searchBtn").addEventListener("click", () => window.Modals.openSearch());
      document.getElementById("addBtn").addEventListener("click", () => window.Modals.openQuickAddMenu());

      document.addEventListener("click", () => this.closeAllDropdowns());
    },

    closeAllDropdowns() {
      document.querySelectorAll(".dropdown-menu").forEach((m) => (m.hidden = true));
      document.getElementById("titleMenuBtn")?.setAttribute("aria-expanded", "false");
    },

    updateMythChip() {
      const chip = document.getElementById("mythToggleChip");
      if (!chip) return;
      chip.textContent = Store.state.showMyth ? "På" : "Av";
      chip.classList.toggle("on", Store.state.showMyth);
    },

    setRootPerson(personId) {
      const p = Store.getPerson(personId);
      if (!p) return;
      Store.state.rootPersonId = personId;
      const isDefault = personId === Store.data.meta.rootPersonId;
      const ind = document.getElementById("rootIndicator");
      ind.hidden = isDefault;
      if (!isDefault) {
        document.getElementById("rootIndicatorLabel").textContent = `Utgår från ${p.shortName || p.name}`;
      }
      window.TreeView.rebuild();
      this.switchView("tree");
      window.TreeView.fitToScreen(true);
    },

    switchView(viewName) {
      Store.state.activeView = viewName;

      document.querySelectorAll("#mainNav .nav-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.view === viewName);
      });

      document.querySelectorAll(".view").forEach((sec) => {
        const active = sec.id === `view-${viewName}`;
        sec.hidden = !active;
        sec.classList.toggle("active", active);
      });

      // Close drawer if switching away from tree/places cleanly
      if (viewName === "artifacts" || viewName === "timeline" || viewName === "summary") {
        if (Store.state.selectedPlaceId) window.PersonDrawer.close();
      }

      if (viewName === "tree") {
        window.TreeView.resize();
      } else if (viewName === "places") {
        window.PlacesView.ensureMap();
      }

      this.renderContextualControls();
    },

    renderContextualControls() {
      const topCenter = document.getElementById("topCenterControls");
      const bottomRight = document.getElementById("bottomRightControls");
      const view = Store.state.activeView;

      // Top-center segmented toggles (Arkiv & Tidslinje)
      if (view === "artifacts") {
        topCenter.innerHTML = `<div class="pill pill-segment">
          <button class="seg-btn ${Store.state.artifactsMode === "gallery" ? "active" : ""}" data-art-mode="gallery" type="button">Galleri</button>
          <button class="seg-btn ${Store.state.artifactsMode === "index" ? "active" : ""}" data-art-mode="index" type="button">Index</button>
        </div>`;
        topCenter.querySelectorAll("[data-art-mode]").forEach((b) => {
          b.addEventListener("click", () => {
            window.ArtifactsView.setMode(b.dataset.artMode);
            this.renderContextualControls();
          });
        });
      } else if (view === "timeline") {
        topCenter.innerHTML = `<div class="pill pill-segment">
          <button class="seg-btn ${Store.state.timelineMode === "stories" ? "active" : ""}" data-tl-mode="stories" type="button">Berättelser</button>
          <button class="seg-btn ${Store.state.timelineMode === "all" ? "active" : ""}" data-tl-mode="all" type="button">Alla händelser</button>
        </div>`;
        topCenter.querySelectorAll("[data-tl-mode]").forEach((b) => {
          b.addEventListener("click", () => {
            window.TimelineView.setMode(b.dataset.tlMode);
            this.renderContextualControls();
          });
        });
      } else {
        topCenter.innerHTML = "";
      }

      // Bottom-right controls matching the reference video per view
      if (view === "tree") {
        const pct = Math.round((Store.state.zoomLevels.tree || 0.72) * 100);
        const isFan = Store.state.treeMode === "fan";
        const modeLabel = isFan ? "Solfjäder" : "Antavla";
        bottomRight.innerHTML = `
          <div class="dropdown-wrap">
            <button class="pill" id="genDropBtn" type="button">
              <span>${Store.state.maxGenerations} generationer</span>
              <svg class="icon-chevron" viewBox="0 0 16 16" width="13" height="13"><path d="M4.2 6.2 8 10l3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
            <div class="dropdown-menu dropdown-menu-up" id="genDropMenu" hidden>
              ${[10, 15, 21, 28, 35, 41]
                .map(
                  (n) =>
                    `<button class="dropdown-item ${Store.state.maxGenerations === n ? "selected" : ""}" data-set-gen="${n}" type="button"><span>${n} generationer</span></button>`
                )
                .join("")}
            </div>
          </div>

          <div class="dropdown-wrap">
            <button class="pill" id="modeDropBtn" type="button">
              <span>${modeLabel}</span>
              <svg class="icon-chevron" viewBox="0 0 16 16" width="13" height="13"><path d="M4.2 6.2 8 10l3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
            <div class="dropdown-menu dropdown-menu-up" id="modeDropMenu" hidden>
              <button class="dropdown-item ${isFan ? "selected" : ""}" data-set-tmode="fan" type="button"><span>Solfjäderdiagram</span></button>
              <button class="dropdown-item ${!isFan ? "selected" : ""}" data-set-tmode="pedigree" type="button"><span>Antavla (generationer)</span></button>
            </div>
          </div>

          ${
            isFan
              ? `<div class="pill pill-zoom">
            <button id="treeZoomOut" type="button" title="Zooma ut">−</button>
            <span class="zoom-readout" id="treeZoomReadout">${pct}%</span>
            <button id="treeZoomIn" type="button" title="Zooma in">+</button>
          </div>
          <button class="pill" id="treeStartBtn" type="button" title="Zooma in på närmaste generationerna (Gen 1–5)">
            <span>Startvy</span>
          </button>
          <button class="pill pill-icon" id="treeFitBtn" type="button" title="Visa hela solfjädern">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7V4h3M13 4h3v3M16 13v3h-3M7 16H4v-3"/></svg>
          </button>`
              : ""
          }
        `;

        this.wireDropdown("genDropBtn", "genDropMenu");
        this.wireDropdown("modeDropBtn", "modeDropMenu");

        bottomRight.querySelectorAll("[data-set-gen]").forEach((b) => {
          b.addEventListener("click", () => {
            Store.state.maxGenerations = Number(b.dataset.setGen);
            window.TreeView.rebuild();
            window.TreeView.fitToScreen(true);
            this.renderContextualControls();
          });
        });
        bottomRight.querySelectorAll("[data-set-tmode]").forEach((b) => {
          b.addEventListener("click", () => {
            window.TreeView.setMode(b.dataset.setTmode);
            this.renderContextualControls();
          });
        });
        bottomRight.querySelector("#treeZoomIn")?.addEventListener("click", () => window.TreeView.zoomBy(1.25));
        bottomRight.querySelector("#treeZoomOut")?.addEventListener("click", () => window.TreeView.zoomBy(0.8));
        bottomRight.querySelector("#treeStartBtn")?.addEventListener("click", () => window.TreeView.focusStartView(true));
        bottomRight.querySelector("#treeFitBtn")?.addEventListener("click", () => window.TreeView.fitToScreen(true));
      } else if (view === "artifacts" || view === "timeline") {
        // Scrollable document views don't need a floating zoom control
        bottomRight.innerHTML = "";
      } else if (view === "places") {
        const eraLabels = {
          all: "Alla år",
          "700-1299": "800 – 1299",
          "1300-1599": "1300 – 1599",
          "1600-1799": "1600 – 1799",
          "1800-1899": "1800 – 1899",
          "1900-2026": "1900 – nutid"
        };
        bottomRight.innerHTML = `
          <div class="dropdown-wrap">
            <button class="pill" id="eraDropBtn" type="button">
              <span>${eraLabels[Store.state.placesEra] || "Alla år"}</span>
              <svg class="icon-chevron" viewBox="0 0 16 16" width="13" height="13"><path d="M4.2 6.2 8 10l3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
            <div class="dropdown-menu dropdown-menu-up" id="eraDropMenu" hidden>
              ${Object.entries(eraLabels)
                .map(
                  ([k, v]) =>
                    `<button class="dropdown-item ${Store.state.placesEra === k ? "selected" : ""}" data-set-era="${k}" type="button"><span>${v}</span></button>`
                )
                .join("")}
            </div>
          </div>
          <div class="pill pill-zoom">
            <button id="mapZoomOut" type="button">−</button>
            <span class="zoom-readout" id="placesZoomReadout">100%</span>
            <button id="mapZoomIn" type="button">+</button>
          </div>
          <button class="pill pill-icon" id="mapFitBtn" type="button" title="Visa Norden">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7V4h3M13 4h3v3M16 13v3h-3M7 16H4v-3"/></svg>
          </button>`;

        this.wireDropdown("eraDropBtn", "eraDropMenu");
        bottomRight.querySelectorAll("[data-set-era]").forEach((b) => {
          b.addEventListener("click", () => {
            window.PlacesView.setEra(b.dataset.setEra);
            this.renderContextualControls();
          });
        });
        bottomRight.querySelector("#mapZoomIn").addEventListener("click", () => window.PlacesView.zoomIn());
        bottomRight.querySelector("#mapZoomOut").addEventListener("click", () => window.PlacesView.zoomOut());
        bottomRight.querySelector("#mapFitBtn").addEventListener("click", () => window.PlacesView.fitAll());
        window.PlacesView.syncZoomReadout();
      } else if (view === "summary") {
        bottomRight.innerHTML = `
          <div class="dropdown-wrap">
            <button class="pill" id="dlDropBtn" type="button">
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4v9M6.5 9.8 10 13.3l3.5-3.5M4.5 15.5h11"/></svg>
              <span>Ladda ner</span>
              <svg class="icon-chevron" viewBox="0 0 16 16" width="13" height="13"><path d="M4.2 6.2 8 10l3.8-3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
            <div class="dropdown-menu dropdown-menu-up" id="dlDropMenu" hidden>
              <button class="dropdown-item" id="dlPrintBtn" type="button"><span>Skriv ut / Spara som PDF</span></button>
              <button class="dropdown-item" id="dlMdBtn" type="button"><span>Släktkrönika (.md)</span></button>
              <button class="dropdown-item" id="dlGedBtn" type="button"><span>Släktträd i GEDCOM (.ged)</span></button>
              <button class="dropdown-item" id="dlJsonBtn" type="button"><span>Komplett backup (family.json)</span></button>
            </div>
          </div>`;
        this.wireDropdown("dlDropBtn", "dlDropMenu");
        bottomRight.querySelector("#dlPrintBtn").addEventListener("click", () => window.print());
        bottomRight.querySelector("#dlMdBtn").addEventListener("click", () => window.SummaryView.exportMarkdown());
        bottomRight.querySelector("#dlGedBtn").addEventListener("click", () => this.exportGedcom());
        bottomRight.querySelector("#dlJsonBtn").addEventListener("click", () => this.exportJson());
      }
    },

    wireDropdown(btnId, menuId) {
      const btn = document.getElementById(btnId);
      const menu = document.getElementById(menuId);
      if (!btn || !menu) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = menu.hidden;
        this.closeAllDropdowns();
        menu.hidden = !willOpen;
      });
    },

    getPersonShareUrl(personId) {
      const base = `${window.location.origin}${window.location.pathname}${window.location.search}`;
      return `${base}#person=${encodeURIComponent(personId)}`;
    },

    syncPersonHash(personId) {
      if (!personId) return;
      const targetHash = `#person=${encodeURIComponent(personId)}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.replaceState(null, "", targetHash);
        } catch (e) {
          window.location.hash = targetHash;
        }
      }
    },

    clearPersonHash() {
      if (window.location.hash && window.location.hash.startsWith("#person=")) {
        try {
          window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
        } catch (e) {
          window.location.hash = "";
        }
      }
    },

    parsePersonFromLocation() {
      const hash = (window.location.hash || "").replace(/^#/, "");
      const params = new URLSearchParams(hash.includes("=") ? hash : "");
      let personId = params.get("person");
      let tab = params.get("tab") || "story";

      if (!personId && window.location.search) {
        const q = new URLSearchParams(window.location.search);
        personId = q.get("person");
        if (q.get("tab")) tab = q.get("tab");
      }

      const validTabs = new Set(["story", "family", "sources", "notes"]);
      if (!validTabs.has(tab)) tab = "story";
      return { personId: personId ? personId.trim() : null, tab };
    },

    applyUrlHash({ isInitial = false } = {}) {
      const { personId, tab } = this.parsePersonFromLocation();
      if (!personId) return;

      const person = Store.getPerson(personId);
      if (!person) {
        this.clearPersonHash();
        this.showToast("Personen i länken hittades inte i släktträdet");
        return;
      }

      if (person.isMyth && !Store.state.showMyth) {
        Store.state.showMyth = true;
        this.updateMythChip();
        window.TreeView.rebuild();
      }

      if (Store.state.maxGenerations < 41) {
        Store.state.maxGenerations = 41;
        window.TreeView.rebuild();
      }

      if (isInitial || Store.state.activeView !== "tree") {
        this.switchView("tree");
      }
      if (Store.state.treeMode !== "fan") {
        window.TreeView.setMode("fan");
      }
      window.TreeView.selectedId = person.id;
      window.TreeView.focusPerson(person.id);
      window.PersonDrawer.open(person.id, tab, { skipHash: true });
      this.syncPersonHash(person.id);
    },

    async copyPersonLink(personId, btnEl = null) {
      const p = Store.getPerson(personId);
      const url = this.getPersonShareUrl(personId);
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
          copied = true;
        }
      } catch (e) {
        copied = false;
      }
      if (!copied) {
        try {
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) {
          copied = false;
        }
      }

      if (btnEl && copied) {
        const origHtml = btnEl.innerHTML;
        btnEl.classList.add("copied");
        btnEl.innerHTML =
          '<svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5 8.2 14.2 15.5 6.2"/></svg>';
        setTimeout(() => {
          btnEl.classList.remove("copied");
          if (btnEl.isConnected) btnEl.innerHTML = origHtml;
        }, 1600);
      }

      if (copied) {
        this.showToast(`Direktlänk kopierad · ${p?.shortName || p?.name || personId}`);
      } else {
        window.prompt("Kopiera direktlänken:", url);
      }
    },

    exportGedcom() {
      if (!window.GedcomExporter) return;
      const stats = window.GedcomExporter.download(Store.data, {
        includeMyth: Store.state.showMyth
      });
      this.showToast(`GEDCOM nedladdad (${stats.individuals} pers · ${stats.families} familjer)`);
    },

    exportJson() {
      const blob = new Blob([JSON.stringify(Store.data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "family.json";
      a.click();
      URL.revokeObjectURL(url);
      this.showToast("family.json nedladdad");
    },

    bindKeyboard() {
      window.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (document.getElementById("searchModal").hidden) {
            window.Modals.openSearch();
          } else {
            window.Modals.closeSearch();
          }
          return;
        }
        if (e.key === "Escape") {
          if (!document.getElementById("artifactLightbox").hidden) {
            window.ArtifactsView.closeLightbox();
          } else if (!document.getElementById("searchModal").hidden) {
            window.Modals.closeSearch();
          } else if (!document.getElementById("editorModal").hidden) {
            window.Modals.closeEditor();
          } else {
            window.PersonDrawer.close();
          }
        }
      });
    },

    showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        el.hidden = true;
      }, 2800);
    }
  };

  window.App = App;
  document.addEventListener("DOMContentLoaded", () => App.init());
})();
