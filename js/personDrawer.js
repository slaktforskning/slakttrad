// Right-hand floating Person Detail Sheet (Story · Familj · Källor · Anteckningar)
(function () {
  const PersonDrawer = {
    drawerEl: null,
    contentEl: null,
    currentPersonId: null,
    activeTab: "story",
    pathOpen: false,

    init() {
      this.drawerEl = document.getElementById("detailDrawer");
      this.contentEl = document.getElementById("drawerContent");
    },

    open(personId, tab = "story", opts = {}) {
      const person = Store.getPerson(personId);
      if (!person) return;
      this.currentPersonId = personId;
      this.activeTab = tab;
      this.pathOpen = false;
      Store.state.selectedPersonId = personId;
      Store.state.selectedPlaceId = null;
      this.render();
      document.body.classList.add("drawer-open");
      this.drawerEl.classList.add("open");
      this.drawerEl.setAttribute("aria-hidden", "false");
      if (!opts.skipHash && window.App?.syncPersonHash) {
        window.App.syncPersonHash(personId);
      }
    },

    close(opts = {}) {
      document.body.classList.remove("drawer-open");
      this.drawerEl.classList.remove("open");
      this.drawerEl.setAttribute("aria-hidden", "true");
      this.currentPersonId = null;
      Store.state.selectedPersonId = null;
      Store.state.selectedPlaceId = null;
      if (!opts.skipHash && window.App?.clearPersonHash) {
        window.App.clearPersonHash();
      }
      if (window.TreeView) {
        window.TreeView.selectedId = null;
        window.TreeView.render();
      }
      if (window.PlacesView) {
        window.PlacesView.clearSelection();
      }
    },

    render() {
      const p = Store.getPerson(this.currentPersonId);
      if (!p) return;

      const rel = Store.getRelationshipLabel(p.id);
      const life = Store.formatLifespan(p);
      const paths = Store.findPathsFromRoot(p.id);
      const artifacts = Store.getPersonArtifacts(p.id);

      const badges = [];
      if (p.isMyth) badges.push('<span class="badge badge-myth">Släktmyt · ej källbelagd</span>');
      if (p.certainty === "hypothetical") {
        badges.push('<span class="badge badge-hypothetical">Obevisad / hypotetisk</span>');
      } else if (p.certainty === "secondary") {
        badges.push(
          p.isProbable
            ? '<span class="badge badge-secondary">Sekundärkälla · Geni</span>'
            : '<span class="badge badge-secondary">Sekundärkälla · Avskrift</span>'
        );
      } else if (p.certainty === "keylink") {
        badges.push('<span class="badge badge-keylink">Medeltida nyckellänk · indirekt</span>');
      } else if (p.certainty === "established") {
        badges.push('<span class="badge badge-established">Medeltids- &amp; adelsgenealogi</span>');
      } else if (p.isProbable) {
        badges.push('<span class="badge badge-probable">Trolig linje</span>');
      }
      if (p.isOpenLead) badges.push('<span class="badge badge-lead">Öppet forskningsspår</span>');

      const avatarSrc = p.photoDataUrl || p.photoUrl;
      const avatarInner = avatarSrc
        ? `<img src="${avatarSrc}" alt="${p.name}" style="${p.photoFit === "contain" ? "object-fit:contain;background:#F5F2EA;padding:3px" : ""}" />`
        : p.initials || "?";

      let tabBody = "";
      if (this.activeTab === "story") {
        tabBody = this.renderStoryTab(p, paths, artifacts);
      } else if (this.activeTab === "family") {
        tabBody = this.renderFamilyTab(p);
      } else if (this.activeTab === "sources") {
        tabBody = this.renderSourcesTab(p);
      } else {
        tabBody = this.renderNotesTab(p);
      }

      this.contentEl.innerHTML = `
        <div class="drawer-topbar">
          <span style="font-size:12px;color:var(--ink-muted)">${p.birthPlace || ""}</span>
          <div class="drawer-topbar-right">
            <button class="drawer-circle-btn" id="drawerShareBtn" type="button" title="Kopiera direktlänk till denna person" aria-label="Kopiera direktlänk">
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5 11.5 8.5"/><path d="M7 13a3.2 3.2 0 0 1 0-4.5l1.8-1.8a3.2 3.2 0 0 1 4.5 0"/><path d="M13 7a3.2 3.2 0 0 1 0 4.5l-1.8 1.8a3.2 3.2 0 0 1-4.5 0"/></svg>
            </button>
            <button class="drawer-circle-btn" id="drawerSetRootBtn" type="button" title="Visa trädet utifrån denna person">
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="3"/><path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke-linecap="round"/></svg>
            </button>
            <button class="drawer-circle-btn" id="drawerCloseBtn" type="button" title="Stäng">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>
            </button>
          </div>
        </div>

        <div class="person-hero">
          <div class="person-avatar">${avatarInner}</div>
          <div>
            <h2 class="person-name">${p.name}</h2>
            <div class="person-subline">${rel}${life ? ` · ${life}` : ""}</div>
            ${badges.length ? `<div class="badge-row">${badges.join("")}</div>` : ""}
          </div>
        </div>

        <div class="drawer-cta-row">
          <button class="btn-primary" id="showInTreeBtn" type="button">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="15" r="2.2"/><circle cx="5.5" cy="6" r="2.2"/><circle cx="14.5" cy="6" r="2.2"/><path d="M10 12.8V9.5L5.5 8.2M10 9.5l4.5-1.3" stroke-linecap="round"/></svg>
            <span>Visa i trädet</span>
          </button>
          <button class="btn-secondary" id="editPersonBtn" type="button">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13.8 3.6 16.4 6.2 7.2 15.4 3.8 16.2 4.6 12.8Z" stroke-linejoin="round"/></svg>
            <span>Redigera</span>
          </button>
        </div>

        <div class="drawer-tabs">
          <button class="drawer-tab ${this.activeTab === "story" ? "active" : ""}" data-tab="story" type="button">Berättelse</button>
          <button class="drawer-tab ${this.activeTab === "family" ? "active" : ""}" data-tab="family" type="button">Familj</button>
          <button class="drawer-tab ${this.activeTab === "sources" ? "active" : ""}" data-tab="sources" type="button">Källor</button>
          <button class="drawer-tab ${this.activeTab === "notes" ? "active" : ""}" data-tab="notes" type="button">Notiser</button>
        </div>

        ${tabBody}
      `;

      this.bindEvents(p);
    },

    renderStoryTab(p, paths, artifacts) {
      let pathHtml = "";
      if (paths.length > 0 && p.id !== Store.data.meta.rootPersonId) {
        const rootName = Store.getPerson(Store.data.meta.rootPersonId)?.shortName || "Utgångsperson";
        const label =
          paths.length === 1
            ? `Släktskapsstig till ${rootName} (${paths[0].length - 1} led)`
            : `${paths.length} släktskapsstigar till ${rootName}`;

        const describePath = (path, idx) => {
          let worst = "verified";
          for (const id of path) {
            const node = Store.getPerson(id);
            if (!node) continue;
            if (node.certainty === "hypothetical") {
              worst = "hypothetical";
              break;
            }
            if (node.certainty === "secondary" && (worst === "verified" || worst === "established" || worst === "keylink")) worst = "secondary";
            if (node.isProbable && (worst === "verified" || worst === "established" || worst === "keylink")) worst = "probable";
            if (node.certainty === "keylink" && (worst === "verified" || worst === "established")) worst = "keylink";
            if (node.certainty === "established" && worst === "verified") worst = "established";
          }
          const tag =
            worst === "hypothetical"
              ? "Obevisat spår"
              : worst === "secondary"
              ? "Sekundärkälla"
              : worst === "probable"
              ? "Trolig linje"
              : worst === "keylink"
              ? "Etablerad medeltidsgenealogi · indirekt nyckellänk"
              : worst === "established"
              ? "Etablerad medeltids- & adelsgenealogi"
              : "Primärkällebelagd väg";
          const header =
            paths.length > 1
              ? `<div class="path-variant-label">Väg ${idx + 1} · ${tag} (${path.length - 1} led)</div>`
              : "";
          const chain = path
            .map((id, i) => {
              const node = Store.getPerson(id);
              const arrow = i < path.length - 1 ? `<span class="path-arrow">→</span>` : "";
              return `<button class="path-node-btn" data-jump-person="${id}" type="button">${node?.shortName || node?.name || id}</button>${arrow}`;
            })
            .join("");
          return `<div class="path-variant">${header}<div class="path-chain">${chain}</div></div>`;
        };

        pathHtml = `
          <div class="path-accordion">
            <button class="path-accordion-btn" id="togglePathBtn" type="button">
              <span>↳ ${label}</span>
              <span>${this.pathOpen ? "▾" : "›"}</span>
            </button>
            ${
              this.pathOpen
                ? `<div class="path-variants">${paths.slice(0, 4).map((path, idx) => describePath(path, idx)).join("")}</div>`
                : ""
            }
          </div>`;
      }

      const artifactsHtml = artifacts.length
        ? `
          <div class="drawer-section-head">
            <h3 class="drawer-section-title">Arkiv &amp; dokument</h3>
            <span class="drawer-section-link">${artifacts.length} objekt</span>
          </div>
          <div class="artifact-strip">
            ${artifacts
              .map((a) => {
                const mc = a.category === "heraldry" || a.category === "portraits" || a.thumbFit === "contain";
                return `
              <button class="artifact-thumb-card ${mc ? "media-contain" : ""}" data-open-artifact="${a.id}" type="button" title="${a.title}">
                ${window.Facsimile.renderArtifactVisual(a)}
              </button>`;
              })
              .join("")}
          </div>`
        : "";

      const events = p.events || [];
      const eventsHtml = `
        <div class="drawer-section-head">
          <h3 class="drawer-section-title">Livshändelser</h3>
          <button class="drawer-circle-btn" id="addEventBtn" type="button" title="Lägg till händelse">+</button>
        </div>
        ${
          events.length
            ? `<div class="life-events-list">
                ${events
                  .map((ev) => {
                    const doc = ev.artifactId ? Store.getArtifact(ev.artifactId) : null;
                    return `<div class="life-event-item">
                      <div>
                        <div class="life-event-meta">${ev.date || ""}${ev.place ? ` · ${ev.place}` : ""}</div>
                        <div class="life-event-title">${ev.title}</div>
                        <p class="life-event-desc">${ev.description || ""}</p>
                        ${
                          doc
                            ? `<button class="life-event-doc-link" data-open-artifact="${doc.id}" type="button">📄 ${doc.title}</button>`
                            : ""
                        }
                      </div>
                    </div>`;
                  })
                  .join("")}
              </div>`
            : `<p style="font-size:13px;color:var(--ink-muted)">Inga daterade livshändelser inlagda ännu. Klicka på + för att lägga till.</p>`
        }`;

      const relEvidenceHtml = p.relationEvidence
        ? `<div class="relation-evidence-card">
            <div class="relation-evidence-title">Källstatus · Person vs. föräldraled${p.relationEvidence.linkType ? ` (${p.relationEvidence.linkType})` : ""}</div>
            ${p.relationEvidence.personProof ? `<div class="relation-evidence-row"><strong>Personbelägg:</strong> ${p.relationEvidence.personProof}</div>` : ""}
            ${p.relationEvidence.linkProof ? `<div class="relation-evidence-row"><strong>Föräldraled:</strong> ${p.relationEvidence.linkProof}</div>` : ""}
          </div>`
        : "";

      return `
        ${pathHtml}
        <p class="drawer-bio">${p.summary || "Ingen biografi inlagd ännu."}</p>
        ${relEvidenceHtml}
        ${artifactsHtml}
        ${eventsHtml}
      `;
    },

    renderFamilyTab(p) {
      const { father, mother } = Store.getParents(p);
      const parents = [father, mother].filter(Boolean);
      const spouses = (p.spouses || []).map((id) => Store.getPerson(id)).filter(Boolean);
      const children = Store.getChildren(p.id);
      const siblings = Store.getSiblings(p.id);

      const renderGroup = (title, list) => {
        if (!list.length) return "";
        return `
          <div class="rel-group-label">${title}</div>
          ${list
            .map((relP) => {
              const life = Store.formatLifespan(relP);
              return `<button class="rel-person-row" data-jump-person="${relP.id}" type="button">
                <div class="rel-person-left">
                  <span class="rel-avatar-sm">${relP.initials || "?"}</span>
                  <div>
                    <div style="font-weight:500;font-size:13.5px">${relP.name}</div>
                    <div style="font-size:11.5px;color:var(--ink-muted)">${life || relP.birthPlace || ""}</div>
                  </div>
                </div>
                <span style="color:var(--ink-muted)">›</span>
              </button>`;
            })
            .join("")}
        `;
      };

      const body =
        renderGroup("Föräldrar", parents) +
        renderGroup("Partner / Maka / Make", spouses) +
        renderGroup("Barn i trädet", children) +
        renderGroup("Syskon i trädet", siblings);

      return body || `<p style="font-size:13px;color:var(--ink-muted)">Inga kopplade familjemedlemmar ännu.</p>`;
    },

    linkify(text) {
      const escaped = String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      return escaped.replace(/(https?:\/\/[^\s<>"')\]]+)/g, (rawUrl) => {
        const cleanUrl = rawUrl.replace(/[.,;:]+$/, "");
        const trailing = rawUrl.slice(cleanUrl.length);
        return `<a class="source-link" href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${cleanUrl}</a>${trailing}`;
      });
    },

    renderSourcesTab(p) {
      const sources = p.sources || [];
      if (!sources.length) {
        return `<p style="font-size:13px;color:var(--ink-muted)">Inga källor angivna ännu.</p>`;
      }
      return sources.map((s) => `<div class="source-item">📜 ${this.linkify(s)}</div>`).join("");
    },

    renderNotesTab(p) {
      return p.notes
        ? `<div class="notes-box">${this.linkify(p.notes)}</div>`
        : `<p style="font-size:13px;color:var(--ink-muted)">Inga extra anteckningar. Klicka på Redigera för att lägga till.</p>`;
    },

    bindEvents(p) {
      this.contentEl.querySelector("#drawerCloseBtn")?.addEventListener("click", () => this.close());

      const shareBtn = this.contentEl.querySelector("#drawerShareBtn");
      shareBtn?.addEventListener("click", () => {
        window.App.copyPersonLink(p.id, shareBtn);
      });

      this.contentEl.querySelector("#drawerSetRootBtn")?.addEventListener("click", () => {
        window.App.setRootPerson(p.id);
      });

      this.contentEl.querySelector("#showInTreeBtn")?.addEventListener("click", () => {
        window.App.switchView("tree");
        window.TreeView.setMode("fan");
        window.TreeView.selectedId = p.id;
        window.TreeView.focusPerson(p.id);
      });

      this.contentEl.querySelector("#editPersonBtn")?.addEventListener("click", () => {
        window.Modals.openEditPerson(p.id);
      });

      this.contentEl.querySelector("#addEventBtn")?.addEventListener("click", () => {
        window.Modals.openAddEvent(p.id);
      });

      this.contentEl.querySelector("#togglePathBtn")?.addEventListener("click", () => {
        this.pathOpen = !this.pathOpen;
        this.render();
      });

      this.contentEl.querySelectorAll(".drawer-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeTab = btn.dataset.tab;
          this.render();
        });
      });

      this.contentEl.querySelectorAll("[data-jump-person]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.open(btn.dataset.jumpPerson, "story");
        });
      });

      this.contentEl.querySelectorAll("[data-open-artifact]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.ArtifactsView.openLightbox(btn.dataset.openArtifact);
        });
      });
    }
  };

  window.PersonDrawer = PersonDrawer;
})();
