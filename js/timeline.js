// Editorial Chronological Timeline (Berättelser · Alla händelser)
(function () {
  const ICONS = {
    rings: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="19" cy="24" r="10"/><circle cx="29" cy="24" r="10"/></svg>`,
    shield: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 10h24v13c0 9-12 15-12 15S12 32 12 23V10z"/></svg>`,
    crown: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 33l4-17 12 9 12-9 4 17H8z"/></svg>`,
    castle: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 38V18h6v4h6v-8h4v8h6v-4h6v20H10z"/></svg>`,
    anchor: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="24" cy="12" r="3"/><path d="M24 15v21M16 21h16M12 29c0 6 5.4 9 12 9s12-3 12-9"/></svg>`,
    scales: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M24 10v28M14 38h20M12 16h24M12 16l-4 10h8l-4-10zM36 16l-4 10h8l-4-10z"/></svg>`,
    compass: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="24" cy="24" r="14"/><path d="M29 19l-3 8-8 3 3-8 8-3z"/></svg>`,
    book: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 12h11a3 3 0 0 1 3 3v21a2 2 0 0 0-2-2H10V12zM38 12H27a3 3 0 0 0-3 3v21a2 2 0 0 1 2-2h12V12z"/></svg>`,
    scroll: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="13" y="10" width="22" height="28" rx="3"/><path d="M18 18h12M18 24h12M18 30h8"/></svg>`,
    key: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="17" cy="24" r="6"/><path d="M23 24h15M32 24v5M37 24v4"/></svg>`,
    coins: `<svg class="timeline-media-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="24" cy="16" rx="11" ry="4.5"/><path d="M13 16v8c0 2.5 5 4.5 11 4.5s11-2 11-4.5v-8M13 24v8c0 2.5 5 4.5 11 4.5s11-2 11-4.5v-8"/></svg>`
  };

  const TimelineView = {
    containerEl: null,
    zoom: 1,

    init() {
      this.containerEl = document.getElementById("timelineContainer");
      this.render();
    },

    setMode(mode) {
      Store.state.timelineMode = mode;
      this.render();
    },

    setBranch(branch) {
      Store.state.timelineBranch = branch;
      this.render();
    },

    renderBranchHeader(counts) {
      return `<div class="view-subtabs-wrap">
        ${Store.renderBranchTabs(Store.state.timelineBranch, {
          allLabel: "Alla grenar",
          counts,
          dataAttr: "data-tl-branch"
        })}
      </div>`;
    },

    setZoom(next) {
      this.zoom = Math.min(1.25, Math.max(0.75, next));
      this.containerEl.style.transform = `scale(${this.zoom})`;
      const el = document.getElementById("timelineZoomReadout");
      if (el) el.textContent = `${Math.round(this.zoom * 100)}%`;
    },

    render() {
      if (Store.state.timelineMode === "stories") {
        this.renderStories();
      } else {
        this.renderAllEvents();
      }
    },

    renderStories() {
      const allStories = [...(Store.data.stories || [])].sort((a, b) => a.year - b.year);
      const counts = { all: allStories.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      allStories.forEach((s) => {
        const info = Store.getEntityBranchInfo(s.peopleIds, s.branch || null);
        Store.BRANCH_ORDER.forEach((k) => {
          if (info.branches.includes(k)) counts[k]++;
        });
      });

      const activeBranch = Store.state.timelineBranch;
      const stories = allStories.filter((s) =>
        Store.matchesBranch(Store.getEntityBranchInfo(s.peopleIds, s.branch || null), activeBranch)
      );

      this.containerEl.innerHTML =
        this.renderBranchHeader(counts) +
        (stories.length
          ? `<div class="timeline-spine">
        ${stories
          .map((s) => {
            const art = s.artifactId ? Store.getArtifact(s.artifactId) : null;
            const mediaInner = art
              ? window.Facsimile.renderArtifactVisual(art)
              : ICONS[s.icon] || ICONS.scroll;
            const mediaContain = art && (art.category === "heraldry" || art.category === "portraits" || art.thumbFit === "contain");
            const mediaInnerStyled =
              art && art.thumbPos && !mediaContain
                ? mediaInner.replace("<img ", `<img style="object-position:${art.thumbPos}" `)
                : mediaInner;
            const people = (s.peopleIds || []).map((id) => Store.getPerson(id)).filter(Boolean);
            const bInfo = Store.getEntityBranchInfo(s.peopleIds, s.branch || null);
            const dotColor = activeBranch !== "all" && Store.BRANCHES[activeBranch] ? Store.BRANCHES[activeBranch].color : bInfo.meta.color;
            const badgesHtml = bInfo.branches
              .map((k) => {
                const bm = Store.BRANCHES[k];
                return `<span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.label}</span>`;
              })
              .join("");

            const certBadgeHtml = s.certaintyLabel
              ? `<span class="badge badge-${s.certainty || "probable"}">${s.certaintyLabel}</span>`
              : "";

            return `<article class="timeline-row">
              <div class="timeline-year">${s.yearLabel || s.year}</div>
              <div class="timeline-dot-col"><span class="timeline-dot" style="background:${dotColor};border-color:${dotColor}"></span></div>
              <button class="timeline-media-card ${mediaContain ? "media-contain" : ""}" ${art ? `data-tl-art="${art.id}"` : people[0] ? `data-tl-person="${people[0].id}"` : ""} type="button">
                ${mediaInnerStyled}
              </button>
              <div class="timeline-content">
                <div class="timeline-branch-header">${badgesHtml}${certBadgeHtml}</div>
                <h3>${s.title}</h3>
                <p>${s.text}</p>
                <div class="timeline-chips">
                  ${people
                    .map(
                      (p) => `<button class="person-chip" data-tl-person="${p.id}" type="button">
                        <span class="person-chip-dot">${p.initials || "?"}</span>
                        <span>${p.shortName || p.name}</span>
                      </button>`
                    )
                    .join("")}
                </div>
              </div>
            </article>`;
          })
          .join("")}
      </div>`
          : `<div class="branch-empty-state">Inga berättelser för denna gren ännu.</div>`);

      this.bindClicks();
    },

    renderAllEvents() {
      const allRaw = [];
      Store.data.people.forEach((p) => {
        if (p.isMyth && !Store.state.showMyth) return;
        (p.events || []).forEach((ev) => {
          allRaw.push({
            year: ev.year || 9999,
            date: ev.date || String(ev.year || ""),
            type: ev.type || "Händelse",
            title: ev.title,
            place: ev.place || "",
            person: p,
            branchInfo: Store.getEntityBranchInfo([p.id], p.branch),
            artifactId: ev.artifactId || null
          });
        });
      });

      const counts = { all: allRaw.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      allRaw.forEach((ev) => {
        Store.BRANCH_ORDER.forEach((k) => {
          if (ev.branchInfo.branches.includes(k)) counts[k]++;
        });
      });

      const activeBranch = Store.state.timelineBranch;
      const all = allRaw
        .filter((ev) => Store.matchesBranch(ev.branchInfo, activeBranch))
        .sort((a, b) => a.year - b.year);

      this.containerEl.innerHTML =
        this.renderBranchHeader(counts) +
        (all.length
          ? `<div class="all-events-list">
        ${all
          .map((ev) => {
            const bm = ev.branchInfo.meta;
            return `<button class="event-strip-row" data-tl-person="${ev.person.id}" type="button" style="border-left:3px solid ${bm.color}">
              <div style="font-family:var(--font-serif);font-size:18px;color:var(--ink-secondary)">${ev.date}</div>
              <div>
                <div style="font-weight:600;font-size:14px">${ev.title}</div>
                <div style="font-size:12.5px;color:var(--ink-muted)">${ev.person.name}${ev.place ? ` · ${ev.place}` : ""}</div>
              </div>
              <span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.label}</span>
            </button>`;
          })
          .join("")}
      </div>`
          : `<div class="branch-empty-state">Inga händelser för denna gren ännu.</div>`);

      this.bindClicks();
    },

    bindClicks() {
      this.containerEl.querySelectorAll("[data-tl-branch]").forEach((btn) => {
        btn.addEventListener("click", () => this.setBranch(btn.dataset.tlBranch));
      });
      this.containerEl.querySelectorAll("[data-tl-person]").forEach((el) => {
        el.addEventListener("click", () => window.PersonDrawer.open(el.dataset.tlPerson));
      });
      this.containerEl.querySelectorAll("[data-tl-art]").forEach((el) => {
        el.addEventListener("click", () => window.ArtifactsView.openLightbox(el.dataset.tlArt, true));
      });
    }
  };

  window.TimelineView = TimelineView;
})();
