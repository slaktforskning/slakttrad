// Command-K Global Search + In-App Add/Edit Modals (Person, Event, Artifact/Photo upload)
(function () {
  const Modals = {
    searchBackdrop: null,
    searchInput: null,
    searchResults: null,
    editorBackdrop: null,
    editorContent: null,

    init() {
      this.searchBackdrop = document.getElementById("searchModal");
      this.searchInput = document.getElementById("globalSearchInput");
      this.searchResults = document.getElementById("globalSearchResults");
      this.editorBackdrop = document.getElementById("editorModal");
      this.editorContent = document.getElementById("editorModalContent");

      this.searchBackdrop.addEventListener("click", (e) => {
        if (e.target === this.searchBackdrop) this.closeSearch();
      });
      this.editorBackdrop.addEventListener("click", (e) => {
        if (e.target === this.editorBackdrop) this.closeEditor();
      });
      this.searchInput.addEventListener("input", () => this.renderSearchResults());
    },

    openSearch() {
      this.searchBackdrop.hidden = false;
      this.searchInput.value = "";
      this.renderSearchResults();
      setTimeout(() => this.searchInput.focus(), 20);
    },

    closeSearch() {
      this.searchBackdrop.hidden = true;
    },

    closeEditor() {
      this.editorBackdrop.hidden = true;
    },

    renderSearchResults() {
      const q = this.searchInput.value.trim().toLowerCase();
      const people = Store.data.people.filter((p) => {
        if (p.isMyth && !Store.state.showMyth && !q.includes("myt") && !q.includes("birger")) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          (p.birthPlace || "").toLowerCase().includes(q) ||
          (p.summary || "").toLowerCase().includes(q) ||
          String(p.birthYear || "").includes(q)
        );
      });

      const places = Store.data.places.filter(
        (pl) => !q || pl.name.toLowerCase().includes(q) || (pl.region || "").toLowerCase().includes(q)
      );

      const artifacts = Store.data.artifacts.filter(
        (a) => !q || a.title.toLowerCase().includes(q) || (a.date || "").toLowerCase().includes(q) || (a.summary || "").toLowerCase().includes(q)
      );

      let html = "";
      if (people.length) {
        html += `<div class="search-group-label">Personer (${people.length})</div>`;
        html += people
          .slice(0, q ? 12 : 6)
          .map(
            (p) => {
              const badgeHtml = p.isMyth
                ? `<span class="badge badge-myth">Släktmyt</span>`
                : p.certainty === "hypothetical"
                ? `<span class="badge badge-hypothetical">Obevisad</span>`
                : p.certainty === "secondary"
                ? `<span class="badge badge-secondary">${p.isProbable ? "Sekundärkälla" : "Avskrift"}</span>`
                : p.certainty === "keylink"
                ? `<span class="badge badge-keylink">Nyckellänk</span>`
                : p.certainty === "established"
                ? `<span class="badge badge-established">Medeltidsgenealogi</span>`
                : p.isProbable
                ? `<span class="badge badge-probable">Trolig linje</span>`
                : "";
              return `<button class="search-result-item" data-sr-person="${p.id}" type="button">
              <div class="search-result-main">
                <div class="search-result-name-row">
                  <span style="font-weight:500">${p.name}</span>
                  ${badgeHtml}
                </div>
                <div style="font-size:12px;color:var(--ink-muted)">${Store.getRelationshipLabel(p.id)}${p.birthPlace ? ` · ${p.birthPlace}` : ""}</div>
              </div>
              <span class="search-result-life">${Store.formatLifespan(p)}</span>
            </button>`;
            }
          )
          .join("");
      }

      if (places.length) {
        html += `<div class="search-group-label">Platser (${places.length})</div>`;
        html += places
          .slice(0, q ? 8 : 4)
          .map(
            (pl) => `<button class="search-result-item" data-sr-place="${pl.id}" type="button">
              <div>
                <div style="font-weight:500">${pl.name}</div>
                <div style="font-size:12px;color:var(--ink-muted)">${pl.region}</div>
              </div>
              <span style="font-size:12px;color:var(--ink-muted)">${pl.yearSpan || ""}</span>
            </button>`
          )
          .join("");
      }

      if (artifacts.length) {
        html += `<div class="search-group-label">Arkiv &amp; dokument (${artifacts.length})</div>`;
        html += artifacts
          .slice(0, q ? 8 : 4)
          .map(
            (a) => `<button class="search-result-item" data-sr-art="${a.id}" type="button">
              <div>
                <div style="font-weight:500">${a.title}</div>
                <div style="font-size:12px;color:var(--ink-muted)">${a.type || ""} · ${a.date || ""}</div>
              </div>
              <span style="font-size:12px;color:var(--ink-muted)">Öppna ›</span>
            </button>`
          )
          .join("");
      }

      if (!html) {
        html = `<div style="padding:28px;text-align:center;color:var(--ink-muted)">Inga träffar för "${this.searchInput.value}".</div>`;
      }

      this.searchResults.innerHTML = html;

      this.searchResults.querySelectorAll("[data-sr-person]").forEach((b) => {
        b.addEventListener("click", () => {
          this.closeSearch();
          window.PersonDrawer.open(b.dataset.srPerson);
        });
      });
      this.searchResults.querySelectorAll("[data-sr-place]").forEach((b) => {
        b.addEventListener("click", () => {
          this.closeSearch();
          window.App.switchView("places");
          setTimeout(() => {
            const pl = Store.getPlace(b.dataset.srPlace);
            if (pl && window.PlacesView.map) {
              window.PlacesView.map.flyTo([pl.lat, pl.lng], 11, { duration: 0.6 });
            }
            window.PlacesView.openPlaceDrawer(b.dataset.srPlace);
          }, 120);
        });
      });
      this.searchResults.querySelectorAll("[data-sr-art]").forEach((b) => {
        b.addEventListener("click", () => {
          this.closeSearch();
          window.ArtifactsView.openLightbox(b.dataset.srArt, true);
        });
      });
    },

    openQuickAddMenu() {
      this.editorContent.innerHTML = `
        <div class="editor-header">
          <h2>Lägg till i släktträdet</h2>
          <button class="drawer-circle-btn" id="closeEditorBtn" type="button">×</button>
        </div>
        <div style="display:grid;gap:10px">
          <button class="rel-person-row" id="qaPersonBtn" type="button" style="padding:14px 16px">
            <div>
              <div style="font-weight:600;font-size:14.5px">Ny person i trädet</div>
              <div style="font-size:12.5px;color:var(--ink-muted)">Lägg till en förfader, släkting eller fyll i ett öppet spår</div>
            </div>
            <span>›</span>
          </button>
          <button class="rel-person-row" id="qaArtifactBtn" type="button" style="padding:14px 16px">
            <div>
              <div style="font-weight:600;font-size:14.5px">Ladda upp foto eller skannat dokument</div>
              <div style="font-size:12.5px;color:var(--ink-muted)">Sidor ur pärmen, ämbetsbetyg, kyrkböcker eller porträtt</div>
            </div>
            <span>›</span>
          </button>
        </div>
      `;
      this.editorBackdrop.hidden = false;
      this.editorContent.querySelector("#closeEditorBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#qaPersonBtn").addEventListener("click", () => this.openAddPerson());
      this.editorContent.querySelector("#qaArtifactBtn").addEventListener("click", () => this.openAddArtifact());
    },

    openEditPerson(personId) {
      const p = Store.getPerson(personId);
      if (!p) return;

      this.editorContent.innerHTML = `
        <div class="editor-header">
          <h2>Redigera ${p.shortName || p.name}</h2>
          <button class="drawer-circle-btn" id="closeEditorBtn" type="button">×</button>
        </div>
        <form id="editPersonForm">
          <div class="form-grid">
            <div class="form-field full">
              <label>Fullständigt namn</label>
              <input name="name" value="${(p.name || "").replace(/"/g, "&quot;")}" required />
            </div>
            <div class="form-field">
              <label>Kortnamn (i solfjädern)</label>
              <input name="shortName" value="${(p.shortName || "").replace(/"/g, "&quot;")}" />
            </div>
            <div class="form-field">
              <label>Initialer</label>
              <input name="initials" maxlength="3" value="${p.initials || ""}" />
            </div>
            <div class="form-field">
              <label>Födelseår / datum</label>
              <input name="birthDate" value="${(p.birthDate || p.birthYear || "").toString().replace(/"/g, "&quot;")}" />
            </div>
            <div class="form-field">
              <label>Dödsår / datum</label>
              <input name="deathDate" value="${(p.deathDate || p.deathYear || "").toString().replace(/"/g, "&quot;")}" />
            </div>
            <div class="form-field full">
              <label>Födelse- / hemort</label>
              <input name="birthPlace" value="${(p.birthPlace || "").replace(/"/g, "&quot;")}" />
            </div>
            <div class="form-field full">
              <label>Porträttfoto (valfritt, sparas lokalt)</label>
              <input type="file" name="photoFile" accept="image/*" />
            </div>
            <div class="form-field full">
              <label>Biografi / sammanfattning</label>
              <textarea name="summary" rows="4">${p.summary || ""}</textarea>
            </div>
            <div class="form-field full">
              <label>Notiser &amp; källkritik</label>
              <textarea name="notes" rows="3">${p.notes || ""}</textarea>
            </div>
          </div>
          <div class="editor-footer">
            <button class="btn-secondary" id="cancelEditBtn" type="button">Avbryt</button>
            <button class="btn-primary" type="submit">Spara ändringar</button>
          </div>
        </form>
      `;

      this.editorBackdrop.hidden = false;
      this.editorContent.querySelector("#closeEditorBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#cancelEditBtn").addEventListener("click", () => this.closeEditor());

      this.editorContent.querySelector("#editPersonForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const birthStr = String(fd.get("birthDate") || "").trim();
        const deathStr = String(fd.get("deathDate") || "").trim();
        const bMatch = birthStr.match(/\b(1\d{3}|20\d{2})\b/);
        const dMatch = deathStr.match(/\b(1\d{3}|20\d{2})\b/);

        const patch = {
          name: String(fd.get("name") || "").trim(),
          shortName: String(fd.get("shortName") || "").trim() || String(fd.get("name") || "").trim(),
          initials: String(fd.get("initials") || "").trim().toUpperCase() || p.initials,
          birthDate: birthStr,
          birthYear: bMatch ? Number(bMatch[1]) : null,
          deathDate: deathStr,
          deathYear: dMatch ? Number(dMatch[1]) : null,
          birthPlace: String(fd.get("birthPlace") || "").trim(),
          summary: String(fd.get("summary") || "").trim(),
          notes: String(fd.get("notes") || "").trim(),
          isOpenLead: false
        };

        const file = fd.get("photoFile");
        const finish = () => {
          Store.updatePerson(personId, patch);
          this.closeEditor();
          window.PersonDrawer.open(personId);
          window.App.showToast("Ändringar sparade lokalt");
        };

        if (file && file.size > 0) {
          const reader = new FileReader();
          reader.onload = () => {
            patch.photoDataUrl = reader.result;
            finish();
          };
          reader.readAsDataURL(file);
        } else {
          finish();
        }
      });
    },

    openAddPerson() {
      const peopleOptions = Store.data.people
        .filter((p) => !p.isMyth)
        .map((p) => `<option value="${p.id}">${p.name}</option>`)
        .join("");

      this.editorContent.innerHTML = `
        <div class="editor-header">
          <h2>Lägg till ny person</h2>
          <button class="drawer-circle-btn" id="closeEditorBtn" type="button">×</button>
        </div>
        <form id="addPersonForm">
          <div class="form-grid">
            <div class="form-field full">
              <label>Fullständigt namn</label>
              <input name="name" required placeholder="t.ex. Karl Erik Sandblom" />
            </div>
            <div class="form-field">
              <label>Födelseår / datum</label>
              <input name="birthDate" placeholder="t.ex. 1930" />
            </div>
            <div class="form-field">
              <label>Hemort</label>
              <input name="birthPlace" placeholder="t.ex. Göteborg" />
            </div>
            <div class="form-field full">
              <label>Koppla som förälder till (valfritt)</label>
              <select name="childId">
                <option value="">Ingen direkt koppling</option>
                ${peopleOptions}
              </select>
            </div>
            <div class="form-field">
              <label>Roll</label>
              <select name="role">
                <option value="father">Far</option>
                <option value="mother">Mor</option>
              </select>
            </div>
            <div class="form-field">
              <label>Släktgren</label>
              <select name="branch">
                <option value="ff">Farfar · Sandblom</option>
                <option value="fm">Farmor · Tjörn &amp; Månesköld</option>
                <option value="mf">Morfar · Nordjylland</option>
                <option value="mm">Mormor · Västanfjärd</option>
              </select>
            </div>
            <div class="form-field full">
              <label>Kort biografi</label>
              <textarea name="summary" rows="3"></textarea>
            </div>
          </div>
          <div class="editor-footer">
            <button class="btn-secondary" id="cancelEditBtn" type="button">Avbryt</button>
            <button class="btn-primary" type="submit">Lägg till</button>
          </div>
        </form>
      `;

      this.editorBackdrop.hidden = false;
      this.editorContent.querySelector("#closeEditorBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#cancelEditBtn").addEventListener("click", () => this.closeEditor());

      this.editorContent.querySelector("#addPersonForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = String(fd.get("name") || "").trim();
        const id = "p-" + Date.now();
        const birthStr = String(fd.get("birthDate") || "").trim();
        const bMatch = birthStr.match(/\b(1\d{3}|20\d{2})\b/);
        const parts = name.split(/\s+/);
        const initials = ((parts[0]?.[0] || "") + (parts[parts.length - 1]?.[0] || "")).toUpperCase();

        const person = {
          id,
          name,
          shortName: parts.slice(0, 2).join(" "),
          initials,
          gender: fd.get("role") === "mother" ? "F" : "M",
          birthDate: birthStr,
          birthYear: bMatch ? Number(bMatch[1]) : null,
          birthPlace: String(fd.get("birthPlace") || "").trim(),
          fatherId: null,
          motherId: null,
          spouses: [],
          branch: String(fd.get("branch") || "ff"),
          summary: String(fd.get("summary") || "").trim(),
          notes: "",
          sources: ["Tillägg i släktträdet"],
          events: []
        };

        Store.addPerson(person);
        const childId = String(fd.get("childId") || "");
        if (childId) {
          const patch = fd.get("role") === "mother" ? { motherId: id } : { fatherId: id };
          Store.updatePerson(childId, patch);
        }

        this.closeEditor();
        window.PersonDrawer.open(id);
        window.App.showToast(`${name} tillagd i trädet`);
      });
    },

    openAddEvent(personId) {
      const p = Store.getPerson(personId);
      if (!p) return;

      this.editorContent.innerHTML = `
        <div class="editor-header">
          <h2>Ny livshändelse · ${p.shortName || p.name}</h2>
          <button class="drawer-circle-btn" id="closeEditorBtn" type="button">×</button>
        </div>
        <form id="addEventForm">
          <div class="form-grid">
            <div class="form-field">
              <label>Datum / årtal</label>
              <input name="date" required placeholder="t.ex. 14 maj 1924" />
            </div>
            <div class="form-field">
              <label>Plats</label>
              <input name="place" placeholder="t.ex. Tolleby, Tjörn" />
            </div>
            <div class="form-field full">
              <label>Rubrik</label>
              <input name="title" required placeholder="t.ex. Flyttade till gården" />
            </div>
            <div class="form-field full">
              <label>Beskrivning</label>
              <textarea name="description" rows="3"></textarea>
            </div>
          </div>
          <div class="editor-footer">
            <button class="btn-secondary" id="cancelEditBtn" type="button">Avbryt</button>
            <button class="btn-primary" type="submit">Spara händelse</button>
          </div>
        </form>
      `;

      this.editorBackdrop.hidden = false;
      this.editorContent.querySelector("#closeEditorBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#cancelEditBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#addEventForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const date = String(fd.get("date") || "").trim();
        const yMatch = date.match(/\b(1\d{3}|20\d{2})\b/);
        Store.addEventToPerson(personId, {
          date,
          year: yMatch ? Number(yMatch[1]) : 9999,
          type: "Händelse",
          title: String(fd.get("title") || "").trim(),
          place: String(fd.get("place") || "").trim(),
          description: String(fd.get("description") || "").trim()
        });
        this.closeEditor();
        window.PersonDrawer.open(personId, "story");
        window.App.showToast("Livshändelse sparad");
      });
    },

    openAddArtifact() {
      const peopleOptions = Store.data.people
        .filter((p) => !p.isMyth)
        .map((p) => `<option value="${p.id}">${p.name}</option>`)
        .join("");

      this.editorContent.innerHTML = `
        <div class="editor-header">
          <h2>Ladda upp foto eller skanning</h2>
          <button class="drawer-circle-btn" id="closeEditorBtn" type="button">×</button>
        </div>
        <form id="addArtifactForm">
          <div class="form-grid">
            <div class="form-field full">
              <label>Välj bildfil (JPG, PNG, WebP)</label>
              <input type="file" name="file" accept="image/*" required />
            </div>
            <div class="form-field full">
              <label>Titel</label>
              <input name="title" required placeholder="t.ex. Pärmens förstasida eller Bröllopsfoto 1920" />
            </div>
            <div class="form-field">
              <label>Datum / år</label>
              <input name="date" placeholder="t.ex. 1936" />
            </div>
            <div class="form-field">
              <label>Kopplad person</label>
              <select name="personId">
                <option value="">Valfritt…</option>
                ${peopleOptions}
              </select>
            </div>
            <div class="form-field full">
              <label>Beskrivning / tolkad text</label>
              <textarea name="summary" rows="3" placeholder="Vad visar bilden eller dokumentet?"></textarea>
            </div>
          </div>
          <div class="editor-footer">
            <button class="btn-secondary" id="cancelEditBtn" type="button">Avbryt</button>
            <button class="btn-primary" type="submit">Lägg till i arkivet</button>
          </div>
        </form>
      `;

      this.editorBackdrop.hidden = false;
      this.editorContent.querySelector("#closeEditorBtn").addEventListener("click", () => this.closeEditor());
      this.editorContent.querySelector("#cancelEditBtn").addEventListener("click", () => this.closeEditor());

      this.editorContent.querySelector("#addArtifactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const file = fd.get("file");
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
          const date = String(fd.get("date") || "").trim();
          const yMatch = date.match(/\b(1\d{3}|20\d{2})\b/);
          const personId = String(fd.get("personId") || "");
          const summary = String(fd.get("summary") || "").trim();

          const art = {
            id: "art-user-" + Date.now(),
            title: String(fd.get("title") || "").trim(),
            type: "Uppladdat dokument",
            date,
            year: yMatch ? Number(yMatch[1]) : null,
            archiveRef: "Eget familjearkiv",
            summary,
            peopleIds: personId ? [personId] : [],
            imageDataUrl: reader.result,
            hotspots: [],
            parsedText: summary ? { sv: summary } : null
          };
          Store.addArtifact(art);
          this.closeEditor();
          window.App.switchView("artifacts");
          window.ArtifactsView.openLightbox(art.id, true);
          window.App.showToast("Dokument tillagt i arkivet");
        };
        reader.readAsDataURL(file);
      });
    }
  };

  window.Modals = Modals;
})();
