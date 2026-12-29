// LocalStorage-backed state & genealogy helper store
(function () {
  const STORAGE_KEY = "sandblom_slakttrad_v83";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.people) && parsed.people.length > 0) {
          return parsed;
        }
      }
      // Migrate any user-uploaded artifacts from previous versions
      const oldRaw =
        localStorage.getItem("sandblom_slakttrad_v81") ||
        localStorage.getItem("sandblom_slakttrad_v80") ||
        localStorage.getItem("sandblom_slakttrad_v79") ||
        localStorage.getItem("sandblom_slakttrad_v78") ||
        localStorage.getItem("sandblom_slakttrad_v77") ||
        localStorage.getItem("sandblom_slakttrad_v76") ||
        localStorage.getItem("sandblom_slakttrad_v75") ||
        localStorage.getItem("sandblom_slakttrad_v74") ||
        localStorage.getItem("sandblom_slakttrad_v73") ||
        localStorage.getItem("sandblom_slakttrad_v72") ||
        localStorage.getItem("sandblom_slakttrad_v71") ||
        localStorage.getItem("sandblom_slakttrad_v70") ||
        localStorage.getItem("sandblom_slakttrad_v69") ||
        localStorage.getItem("sandblom_slakttrad_v68") ||
        localStorage.getItem("sandblom_slakttrad_v67") ||
        localStorage.getItem("sandblom_slakttrad_v66") ||
        localStorage.getItem("sandblom_slakttrad_v65") ||
        localStorage.getItem("sandblom_slakttrad_v64") ||
        localStorage.getItem("sandblom_slakttrad_v63") ||
        localStorage.getItem("sandblom_slakttrad_v62") ||
        localStorage.getItem("sandblom_slakttrad_v61") ||
        localStorage.getItem("sandblom_slakttrad_v60") ||
        localStorage.getItem("sandblom_slakttrad_v59") ||
        localStorage.getItem("sandblom_slakttrad_v58") ||
        localStorage.getItem("sandblom_slakttrad_v57") ||
        localStorage.getItem("sandblom_slakttrad_v56") ||
        localStorage.getItem("sandblom_slakttrad_v55") ||
        localStorage.getItem("sandblom_slakttrad_v54") ||
        localStorage.getItem("sandblom_slakttrad_v53") ||
        localStorage.getItem("sandblom_slakttrad_v52") ||
        localStorage.getItem("sandblom_slakttrad_v51") ||
        localStorage.getItem("sandblom_slakttrad_v50") ||
        localStorage.getItem("sandblom_slakttrad_v49") ||
        localStorage.getItem("sandblom_slakttrad_v48") ||
        localStorage.getItem("sandblom_slakttrad_v47") ||
        localStorage.getItem("sandblom_slakttrad_v46") ||
        localStorage.getItem("sandblom_slakttrad_v45") ||
        localStorage.getItem("sandblom_slakttrad_v44") ||
        localStorage.getItem("sandblom_slakttrad_v43") ||
        localStorage.getItem("sandblom_slakttrad_v42") ||
        localStorage.getItem("sandblom_slakttrad_v41") ||
        localStorage.getItem("sandblom_slakttrad_v40") ||
        localStorage.getItem("sandblom_slakttrad_v39") ||
        localStorage.getItem("sandblom_slakttrad_v38") ||
        localStorage.getItem("sandblom_slakttrad_v37") ||
        localStorage.getItem("sandblom_slakttrad_v36") ||
        localStorage.getItem("sandblom_slakttrad_v35") ||
        localStorage.getItem("sandblom_slakttrad_v34") ||
        localStorage.getItem("sandblom_slakttrad_v33") ||
        localStorage.getItem("sandblom_slakttrad_v32") ||
        localStorage.getItem("sandblom_slakttrad_v31") ||
        localStorage.getItem("sandblom_slakttrad_v30") ||
        localStorage.getItem("sandblom_slakttrad_v29") ||
        localStorage.getItem("sandblom_slakttrad_v28") ||
        localStorage.getItem("sandblom_slakttrad_v27") ||
        localStorage.getItem("sandblom_slakttrad_v26") ||
        localStorage.getItem("sandblom_slakttrad_v25") ||
        localStorage.getItem("sandblom_slakttrad_v24") ||
        localStorage.getItem("sandblom_slakttrad_v23") ||
        localStorage.getItem("sandblom_slakttrad_v22") ||
        localStorage.getItem("sandblom_slakttrad_v21") ||
        localStorage.getItem("sandblom_slakttrad_v20") ||
        localStorage.getItem("sandblom_slakttrad_v19") ||
        localStorage.getItem("sandblom_slakttrad_v18") ||
        localStorage.getItem("sandblom_slakttrad_v17") ||
        localStorage.getItem("sandblom_slakttrad_v16") ||
        localStorage.getItem("sandblom_slakttrad_v15") ||
        localStorage.getItem("sandblom_slakttrad_v14") ||
        localStorage.getItem("sandblom_slakttrad_v13") ||
        localStorage.getItem("sandblom_slakttrad_v12") ||
        localStorage.getItem("sandblom_slakttrad_v11") ||
        localStorage.getItem("sandblom_slakttrad_v10") ||
        localStorage.getItem("sandblom_slakttrad_v9") ||
        localStorage.getItem("sandblom_slakttrad_v8") ||
        localStorage.getItem("sandblom_slakttrad_v7") ||
        localStorage.getItem("sandblom_slakttrad_v6") ||
        localStorage.getItem("sandblom_slakttrad_v5") ||
        localStorage.getItem("sandblom_slakttrad_v4") ||
        localStorage.getItem("sandblom_slakttrad_v3") ||
        localStorage.getItem("sandblom_slakttrad_v2") ||
        localStorage.getItem("sandblom_slakttrad_v1");
      if (oldRaw) {
        const oldData = JSON.parse(oldRaw);
        const fresh = deepClone(window.FAMILY_DATA_DEFAULT);
        if (Array.isArray(oldData.artifacts)) {
          const userUploads = oldData.artifacts.filter((a) => a.imageDataUrl);
          fresh.artifacts = [...userUploads, ...fresh.artifacts];
        }
        return fresh;
      }
    } catch (e) {
      console.warn("Could not read saved family data:", e);
    }
    return deepClone(window.FAMILY_DATA_DEFAULT);
  }

  const Store = {
    data: loadData(),
    state: {
      activeView: "tree",
      rootPersonId: null,
      maxGenerations: 41,
      treeMode: "fan", // 'fan' | 'pedigree'
      showMyth: false,
      artifactsMode: "gallery", // 'gallery' | 'index'
      timelineMode: "stories", // 'stories' | 'all'
      placesBranch: "all",
      timelineBranch: "all",
      summaryBranch: "all",
      artifactsBranch: "all",
      placesEra: "all", // 'all' | '1300-1599' | '1600-1799' | '1800-1899' | '1900-2000'
      selectedPersonId: null,
      selectedPlaceId: null,
      drawerTab: "story",
      zoomLevels: { tree: 1, artifacts: 1, timeline: 1, places: 1 }
    },
    listeners: new Set(),

    init() {
      this.state.rootPersonId = this.data.meta.rootPersonId || "utgangsperson";
    },

    subscribe(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    },

    notify(reason = "update") {
      this.listeners.forEach((fn) => fn(reason));
    },

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        console.warn("Could not persist family data:", e);
      }
    },

    resetToDefault() {
      localStorage.removeItem(STORAGE_KEY);
      this.data = deepClone(window.FAMILY_DATA_DEFAULT);
      this.state.rootPersonId = this.data.meta.rootPersonId;
      this.notify("reset");
    },

    importData(json) {
      if (!json || !Array.isArray(json.people)) {
        throw new Error("Ogiltig family.json (saknar people-lista).");
      }
      this.data = json;
      this.state.rootPersonId = json.meta?.rootPersonId || json.people[0]?.id;
      this.save();
      this.notify("import");
    },

    getPerson(id) {
      return this.data.people.find((p) => p.id === id) || null;
    },

    getPlace(id) {
      return this.data.places.find((p) => p.id === id) || null;
    },

    getArtifact(id) {
      return this.data.artifacts.find((a) => a.id === id) || null;
    },

    getChildren(personId) {
      return this.data.people.filter(
        (p) => (p.fatherId === personId || p.motherId === personId) && (!p.isMyth || this.state.showMyth)
      );
    },

    getSiblings(personId) {
      const p = this.getPerson(personId);
      if (!p || (!p.fatherId && !p.motherId)) return [];
      return this.data.people.filter(
        (other) =>
          other.id !== p.id &&
          ((p.fatherId && other.fatherId === p.fatherId) ||
            (p.motherId && other.motherId === p.motherId))
      );
    },

    getParents(person) {
      if (!person) return { father: null, mother: null };
      let father = person.fatherId ? this.getPerson(person.fatherId) : null;
      let mother = person.motherId ? this.getPerson(person.motherId) : null;
      if (this.state.showMyth && !father) {
        const mythFather = this.data.people.find((m) => m.isMyth && m.mythLinkChildId === person.id);
        if (mythFather) father = mythFather;
      }
      if (father && father.isMyth && !this.state.showMyth) father = null;
      if (mother && mother.isMyth && !this.state.showMyth) mother = null;
      return { father, mother };
    },

    // Finds all direct lineage paths from rootPersonId up to targetId
    findPathsFromRoot(targetId, rootId = this.data.meta.rootPersonId) {
      const paths = [];
      const visited = new Set();

      const dfs = (currentId, path) => {
        if (path.length > 60) return;
        if (currentId === targetId) {
          paths.push([...path]);
          return;
        }
        const curr = this.getPerson(currentId);
        if (!curr) return;
        const { father, mother } = this.getParents(curr);
        if (father && !visited.has(father.id)) {
          visited.add(father.id);
          dfs(father.id, [...path, father.id]);
          visited.delete(father.id);
        }
        if (mother && !visited.has(mother.id)) {
          visited.add(mother.id);
          dfs(mother.id, [...path, mother.id]);
          visited.delete(mother.id);
        }
      };

      visited.add(rootId);
      dfs(rootId, [rootId]);
      // Sort paths so verified/probable paths always appear before hypothetical paths
      const pathScore = (path) => {
        let worst = 0;
        for (const id of path) {
          const node = this.getPerson(id);
          if (!node) continue;
          if (node.isMyth) worst = Math.max(worst, 4);
          else if (node.isProbable) {
            if (node.certainty === "hypothetical") worst = Math.max(worst, 3);
            else if (node.certainty === "secondary") worst = Math.max(worst, 2);
            else worst = Math.max(worst, 1);
          }
        }
        return worst * 1000 + path.length;
      };
      paths.sort((a, b) => pathScore(a) - pathScore(b));
      return paths;
    },

    // Swedish relationship descriptor from root person to target person
    getRelationshipLabel(personId) {
      const person = this.getPerson(personId);
      if (!person) return "";
      if (person.relationOverride) return person.relationOverride;
      const rootId = this.data.meta.rootPersonId;
      if (personId === rootId) return "Utgångsperson · Gen 1";
      const paths = this.findPathsFromRoot(personId, rootId);
      if (!paths.length) {
        return person.isMyth ? "Obekräftad släktmyt" : "Sidogren i släkten";
      }
      const p = paths[0];
      const gen = p.length;
      if (gen === 2) return person.gender === "F" ? "Mor · Gen 2" : "Far · Gen 2";
      if (gen === 3) {
        const parent = this.getPerson(p[1]);
        const side = parent?.gender === "F" ? "Mor" : "Far";
        return `${side}${person.gender === "F" ? "mor" : "far"} · Gen 3`;
      }
      if (gen === 4) {
        const p2 = this.getPerson(p[1]);
        const p3 = this.getPerson(p[2]);
        const gp = `${p2?.gender === "F" ? "Mor" : "Far"}${p3?.gender === "F" ? "mors" : "fars"}`;
        return `${gp} ${person.gender === "F" ? "mor" : "far"} · Gen 4`;
      }
      if (gen === 5) {
        const p2 = this.getPerson(p[1]);
        const p3 = this.getPerson(p[2]);
        const p4 = this.getPerson(p[3]);
        const gp = `${p2?.gender === "F" ? "Mor" : "Far"}${p3?.gender === "F" ? "mors" : "fars"}`;
        const ggp = `${p4?.gender === "F" ? "mor" : "far"}${person.gender === "F" ? "mor" : "far"}`;
        return `${gp} ${ggp} · Gen 5`;
      }
      const anc = person.gender === "F" ? "Anmoder" : "Anfader";
      if (person.isMyth) return `Släktmyt · Gen ${gen}`;
      if (person.isProbable) {
        if (person.certainty === "hypothetical") return `Obevisat spår · Gen ${gen}`;
        if (person.certainty === "secondary") return `Sekundärkälla · Gen ${gen}`;
        return `Trolig ${anc.toLowerCase()} · Gen ${gen}`;
      }
      return `${anc} · Gen ${gen}`;
    },

    formatLifespan(p) {
      if (!p) return "";
      if (p.birthYear && p.deathYear) return `${p.birthYear} – ${p.deathYear}`;
      if (p.birthYear) return `f. ${p.birthYear}`;
      if (p.deathYear) return `d. ${p.deathYear}`;
      if (p.birthDate) return p.birthDate;
      return "";
    },

    getPersonArtifacts(personId) {
      const p = this.getPerson(personId);
      const set = new Set(p?.artifacts || []);
      this.data.artifacts.forEach((a) => {
        if (a.peopleIds && a.peopleIds.includes(personId)) set.add(a.id);
      });
      return Array.from(set).map((id) => this.getArtifact(id)).filter(Boolean);
    },

    updatePerson(id, patch) {
      const idx = this.data.people.findIndex((p) => p.id === id);
      if (idx === -1) return;
      this.data.people[idx] = { ...this.data.people[idx], ...patch };
      this.save();
      this.notify("person-updated");
    },

    addPerson(person) {
      this.data.people.push(person);
      this.save();
      this.notify("person-added");
    },

    addEventToPerson(personId, evt) {
      const p = this.getPerson(personId);
      if (!p) return;
      if (!Array.isArray(p.events)) p.events = [];
      p.events.push(evt);
      p.events.sort((a, b) => (a.year || 9999) - (b.year || 9999));
      this.save();
      this.notify("event-added");
    },

    BRANCH_ORDER: ["ff", "fm", "mm", "mf"],
    BRANCHES: {
      ff: { key: "ff", label: "Farfar", fullLabel: "Farfars sida · Sandblom", color: "#8C6A4A", fill: "#CBBBA8", tint: "#F4EEE6" },
      fm: { key: "fm", label: "Farmor", fullLabel: "Farmors sida · Tjörn & Europa", color: "#4E6E46", fill: "#BAC6B2", tint: "#EDF2EA" },
      mm: { key: "mm", label: "Mormor", fullLabel: "Mormors sida · Finland", color: "#8B4D59", fill: "#CAB2B5", tint: "#F5ECEE" },
      mf: { key: "mf", label: "Morfar", fullLabel: "Morfars sida · Danmark", color: "#3F627D", fill: "#B3BFC9", tint: "#EBF0F5" },
      shared: { key: "shared", label: "Gemensamt", fullLabel: "Flera grenar", color: "#5C564C", fill: "#D4CEC3", tint: "#F1EEE8" }
    },

    getEntityBranchInfo(peopleIds = [], explicitBranch = null) {
      if (explicitBranch && this.BRANCHES[explicitBranch]) {
        const branches = explicitBranch === "shared" ? ["ff", "fm", "mm", "mf"] : [explicitBranch];
        return { primary: explicitBranch, branches, meta: this.BRANCHES[explicitBranch] };
      }
      const counts = { ff: 0, fm: 0, mm: 0, mf: 0 };
      (peopleIds || []).forEach((pid) => {
        const p = this.getPerson(pid);
        if (p && counts[p.branch] !== undefined) counts[p.branch]++;
      });
      const present = this.BRANCH_ORDER.filter((k) => counts[k] > 0);
      if (present.length === 0) {
        return { primary: "shared", branches: ["ff", "fm", "mm", "mf"], meta: this.BRANCHES.shared };
      }
      if (present.length === 1) {
        return { primary: present[0], branches: present, meta: this.BRANCHES[present[0]] };
      }
      return { primary: "shared", branches: present, meta: this.BRANCHES.shared };
    },

    matchesBranch(branchInfo, activeBranch) {
      if (!activeBranch || activeBranch === "all") return true;
      return (branchInfo?.branches || []).includes(activeBranch);
    },

    renderBranchTabs(activeBranch, { allLabel = "Alla", counts = null, dataAttr = "data-branch-tab" } = {}) {
      const items = [
        { key: "all", label: allLabel, color: "#1D1C19" },
        ...this.BRANCH_ORDER.map((k) => this.BRANCHES[k])
      ];
      return `<div class="branch-subtabs" role="tablist">
        ${items
          .map((item) => {
            const countTxt = counts && counts[item.key] !== undefined ? ` <span class="branch-tab-count">${counts[item.key]}</span>` : "";
            const dot = item.key === "all" ? "" : `<span class="branch-tab-dot" style="background:${item.color}"></span>`;
            const isActive = activeBranch === item.key;
            const style = isActive && item.key !== "all" ? `style="--branch-active:${item.color};--branch-tint:${item.tint}"` : "";
            return `<button class="branch-tab ${isActive ? "active" : ""}" ${dataAttr}="${item.key}" ${style} type="button" role="tab" aria-selected="${isActive}">${dot}<span>${item.label}</span>${countTxt}</button>`;
          })
          .join("")}
      </div>`;
    },

    addArtifact(artifact) {
      this.data.artifacts.unshift(artifact);
      this.save();
      this.notify("artifact-added");
    }
  };

  Store.init();
  window.Store = Store;
})();
