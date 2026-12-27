// Editorial Summary Book (Släktkrönika) with clickable ancestors, footnotes, figures & critique
(function () {
  const SummaryView = {
    bookEl: null,
    progressEl: null,
    scrollEl: null,
    openFootnotes: new Set(),

    init() {
      this.bookEl = document.getElementById("summaryBook");
      this.progressEl = document.getElementById("summaryProgress");
      this.scrollEl = document.getElementById("summaryScroll");
      this.render();
      this.scrollEl.addEventListener("scroll", () => this.updateProgress());
    },

    parseInlineLinks(text) {
      return text.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, id, label) => {
        return `<button class="inline-person-link" data-book-person="${id}" type="button">${label}</button>`;
      });
    },

    setBranch(branch) {
      Store.state.summaryBranch = branch;
      this.render();
      if (this.scrollEl) this.scrollEl.scrollTop = 0;
    },

    getVisibleChapters() {
      const all = Store.data.chapters || [];
      const active = Store.state.summaryBranch;
      if (!active || active === "all") return all;
      return all.filter((ch) => ch.branch === active);
    },

    render() {
      const allChapters = Store.data.chapters || [];
      const counts = { all: allChapters.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      allChapters.forEach((ch) => {
        if (counts[ch.branch] !== undefined) counts[ch.branch]++;
      });

      const chapters = this.getVisibleChapters();
      let fnCounter = 0;

      const chaptersHtml = chapters
        .map((ch) => {
          const parasHtml = (ch.paragraphs || [])
            .map((pObj) => {
              let fnBtn = "";
              let fnBox = "";
              if (pObj.footnote) {
                fnCounter++;
                const fnId = `fn-${fnCounter}`;
                fnBtn = `<button class="footnote-ref" data-fn="${fnId}" type="button" title="Visa fotnot ${fnCounter}">${fnCounter}</button>`;
                fnBox = `<div class="footnote-popover" id="${fnId}" ${this.openFootnotes.has(fnId) ? "" : "hidden"}>
                  <strong>Not ${fnCounter}:</strong> ${pObj.footnote}
                </div>`;
              }
              return `<p class="book-para">${this.parseInlineLinks(pObj.text)}${fnBtn}</p>${fnBox}`;
            })
            .join("");

          let figureHtml = "";
          if (ch.artifactId) {
            const art = Store.getArtifact(ch.artifactId);
            if (art) {
              figureHtml += `<figure class="book-figure">
                <div class="book-figure-frame" data-book-art="${art.id}">
                  ${window.Facsimile.renderArtifactVisual(art)}
                </div>
                <figcaption class="book-figcaption">${ch.artifactCaption || art.title}</figcaption>
              </figure>`;
            }
          }
          if (ch.mapIllustration) {
            figureHtml += `<figure class="book-figure">
              <div class="book-map-frame">
                ${window.Facsimile.renderBookMap(ch.mapIllustration)}
              </div>
              <figcaption class="book-figcaption">${ch.mapCaption || ""}</figcaption>
            </figure>`;
          }

          let critiqueHtml = "";
          if (ch.showCritiqueCards) {
            critiqueHtml = `
              <h3 style="font-family:var(--font-serif);font-size:22px;font-weight:500;margin:30px 0 12px">${Store.data.sourceCorrections.length} källfel som rättats från originalpärmen</h3>
              <div class="critique-grid">
                ${Store.data.sourceCorrections
                  .map(
                    (c) => `<div class="critique-card">
                      <div class="critique-card-head">${c.topic}</div>
                      <div class="critique-compare">
                        <div class="critique-old"><strong>I pärmen:</strong> ${c.binder}</div>
                        <div class="critique-new"><strong>Källbelagt:</strong> ${c.reality}</div>
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>

              <h3 style="font-family:var(--font-serif);font-size:22px;font-weight:500;margin:34px 0 12px">Olåsta forskningsspår att gräva vidare i</h3>
              <div class="critique-grid">
                ${Store.data.openLeads
                  .map(
                    (l) => `<div class="lead-card">
                      <div class="lead-region">${l.region}</div>
                      <div class="critique-card-head">${l.title}</div>
                      <div style="font-size:13.5px;color:var(--ink-secondary);line-height:1.55">${l.detail}</div>
                    </div>`
                  )
                  .join("")}
              </div>`;
          }

          const bm = Store.BRANCHES[ch.branch || "shared"] || Store.BRANCHES.shared;
          return `<section class="book-chapter" id="${ch.id}">
            <div class="chapter-head-row">
              <span class="branch-pill" style="--bp-color:${bm.color};--bp-tint:${bm.tint}"><span class="branch-pill-dot"></span>${bm.fullLabel}</span>
              <div class="chapter-eyebrow">${ch.eyebrow}</div>
            </div>
            <h2 class="chapter-title">${ch.title}</h2>
            ${parasHtml}
            ${figureHtml}
            ${critiqueHtml}
          </section>`;
        })
        .join("");

      const activeMeta = Store.state.summaryBranch !== "all" ? Store.BRANCHES[Store.state.summaryBranch] : null;
      this.bookEl.innerHTML = `
        <header class="book-cover">
          <h1 class="book-main-title">${Store.data.meta.title}</h1>
          <p class="book-subtitle">${activeMeta ? activeMeta.fullLabel : Store.data.meta.subtitle}</p>
          <div class="view-subtabs-wrap" style="margin-top:20px;margin-bottom:10px">
            ${Store.renderBranchTabs(Store.state.summaryBranch, {
              allLabel: "Hela krönikan",
              counts,
              dataAttr: "data-sum-branch"
            })}
          </div>
          <div class="book-divider"></div>
        </header>
        ${chaptersHtml}
      `;

      // Progress indicator ticks on left edge (like frame_038.0s.png)
      this.progressEl.innerHTML = chapters
        .map(
          (ch, idx) =>
            `<button class="progress-tick ${idx === 0 ? "active" : ""}" data-scroll-ch="${ch.id}" title="${ch.title}" type="button"></button>`
        )
        .join("");

      this.bindEvents();
    },

    bindEvents() {
      this.bookEl.querySelectorAll("[data-sum-branch]").forEach((btn) => {
        btn.addEventListener("click", () => this.setBranch(btn.dataset.sumBranch));
      });
      this.bookEl.querySelectorAll("[data-book-person]").forEach((btn) => {
        btn.addEventListener("click", () => window.PersonDrawer.open(btn.dataset.bookPerson));
      });
      this.bookEl.querySelectorAll("[data-book-art]").forEach((el) => {
        el.addEventListener("click", () => window.ArtifactsView.openLightbox(el.dataset.bookArt, true));
      });
      this.bookEl.querySelectorAll("[data-fn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.fn;
          const box = document.getElementById(id);
          if (!box) return;
          const willOpen = box.hidden;
          box.hidden = !willOpen;
          if (willOpen) this.openFootnotes.add(id);
          else this.openFootnotes.delete(id);
        });
      });
      this.progressEl.querySelectorAll("[data-scroll-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = document.getElementById(btn.dataset.scrollCh);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        });
      });
    },

    scrollToChapter(chId) {
      if (Store.state.summaryBranch !== "all") {
        Store.state.summaryBranch = "all";
        this.render();
      }
      setTimeout(() => {
        document.getElementById(chId)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    },

    updateProgress() {
      const chapters = this.getVisibleChapters();
      const top = this.scrollEl.scrollTop + 200;
      let activeIdx = 0;
      chapters.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= top) activeIdx = idx;
      });
      this.progressEl.querySelectorAll(".progress-tick").forEach((tick, idx) => {
        tick.classList.toggle("active", idx === activeIdx);
      });
    },

    exportMarkdown() {
      const lines = [`# ${Store.data.meta.title}`, `*${Store.data.meta.subtitle}*`, ""];
      Store.data.chapters.forEach((ch) => {
        lines.push(`## ${ch.title}`, `*${ch.eyebrow}*`, "");
        ch.paragraphs.forEach((p) => {
          lines.push(p.text.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1"), "");
        });
      });
      lines.push("## Källfel i originalpärmen", "");
      Store.data.sourceCorrections.forEach((c) => {
        lines.push(`- **${c.topic}**: Pärmen säger *${c.binder}*; verkligheten: ${c.reality}`);
      });
      lines.push("", "## Olåsta forskningsspår", "");
      Store.data.openLeads.forEach((l) => {
        lines.push(`- **${l.title}** (${l.region}): ${l.detail}`);
      });

      const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "slakten-sandblom-kronika.md";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  window.SummaryView = SummaryView;
})();
