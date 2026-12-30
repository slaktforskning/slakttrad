// Interactive High-DPI Canvas Radial Fan Chart (Solfjäderdiagram) + Antavla Pedigree View
(function () {
  const FAN_SWEEP_DEG = 216; // Wide archival fan sweep (like reference video)
  const START_ANGLE = (-90 - FAN_SWEEP_DEG / 2) * (Math.PI / 180);
  const END_ANGLE = (-90 + FAN_SWEEP_DEG / 2) * (Math.PI / 180);

  const TreeView = {
    canvas: null,
    ctx: null,
    tooltip: null,
    pedigreeEl: null,
    legendEl: null,
    cells: [],
    hoveredCell: null,
    selectedId: null,

    // Camera state (world coords centered at root person = 0,0)
    cam: { x: 0, y: 120, scale: 0.72 },
    targetCam: { x: 0, y: 120, scale: 0.72 },
    animating: false,
    dragging: false,
    dragStart: { x: 0, y: 0 },
    dragMoved: false,
    camStart: { x: 0, y: 0 },

    init() {
      this.canvas = document.getElementById("fanCanvas");
      this.ctx = this.canvas.getContext("2d");
      this.tooltip = document.getElementById("fanTooltip");
      this.pedigreeEl = document.getElementById("pedigreeContainer");
      this.legendEl = document.getElementById("treeLegend");

      this.resize();
      window.addEventListener("resize", () => this.resize());
      this.bindEvents();
      this.rebuild();
      this.focusStartView(false);
    },

    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.width = rect.width || window.innerWidth;
      this.height = rect.height || window.innerHeight;
      this.canvas.width = Math.round(this.width * dpr);
      this.canvas.height = Math.round(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.render();
    },

    // Compute subtree leaf count so every verified branch stays beautifully legible up to Gen 21
    computeWeight(personId, gen, maxGen, memo) {
      const key = `${personId}:${gen}`;
      if (memo.has(key)) return memo.get(key);
      if (!personId || gen >= maxGen) {
        memo.set(key, 1);
        return 1;
      }
      const p = Store.getPerson(personId);
      if (!p) {
        memo.set(key, 1);
        return 1;
      }
      const { father, mother } = Store.getParents(p);
      if (!father && !mother) {
        memo.set(key, 1);
        return 1;
      }
      const wf = father ? this.computeWeight(father.id, gen + 1, maxGen, memo) : 0;
      const wm = mother ? this.computeWeight(mother.id, gen + 1, maxGen, memo) : 0;
      const total = Math.max(1, wf + wm);
      memo.set(key, total);
      return total;
    },

    getRingMetrics(gen) {
      // Smoothly tapered ring thicknesses so inner generations are spacious and Gen 4..41 form an elegant tall skyline
      const innerR = 64;
      let r = innerR;
      for (let g = 2; g <= gen; g++) {
        const thickness = g === 2 ? 76 : g === 3 ? 72 : g <= 6 ? 56 : g <= 14 ? 46 : g <= 22 ? 38 : g <= 32 ? 34 : 30;
        if (g === gen) {
          return { r0: r, r1: r + thickness };
        }
        r += thickness;
      }
      return { r0: 0, r1: innerR };
    },

    rebuild() {
      const rootId = Store.state.rootPersonId;
      const root = Store.getPerson(rootId);
      const maxGen = Store.state.maxGenerations;
      this.cells = [];
      if (!root) return;

      const memo = new Map();
      const branches = Store.data.branches;

      // Gen 1 (center circle)
      this.cells.push({
        person: root,
        gen: 1,
        r0: 0,
        r1: 64,
        a0: START_ANGLE,
        a1: END_ANGLE,
        branchKey: "root",
        fill: "#E5E3DD"
      });

      const addSubtree = (person, gen, a0, a1, branchKey) => {
        if (!person || gen > maxGen) return;
        const { r0, r1 } = this.getRingMetrics(gen);
        const bInfo = branches[branchKey] || branches.fm;
        // Subtle generation lightness gradient (slightly lighter towards outer edges, like parchment wash)
        const fade = Math.min(0.28, Math.max(0, (gen - 3) * 0.012));
        const fill = person.isMyth
          ? "#D6C5B3"
          : person.certainty === "hypothetical"
          ? this.mixHex("#D5CBC5", "#EAE6E2", Math.min(0.24, Math.max(0, (gen - 21) * 0.015)))
          : person.certainty === "secondary"
          ? this.mixHex("#C5CED4", "#E6EAED", Math.min(0.24, Math.max(0, (gen - 10) * 0.015)))
          : person.isProbable
          ? this.mixHex("#D9C598", "#EFE6D0", Math.min(0.24, Math.max(0, (gen - 21) * 0.015)))
          : this.mixHex(bInfo.color, "#ECEAE4", fade);

        this.cells.push({
          person,
          gen,
          r0,
          r1,
          a0,
          a1,
          branchKey,
          fill,
          hoverFill: person.isMyth
            ? "#C8B199"
            : person.certainty === "hypothetical"
            ? "#C4B6AE"
            : person.certainty === "secondary"
            ? "#B2BFC8"
            : person.isProbable
            ? "#CAB078"
            : bInfo.colorHover
        });

        if (gen >= maxGen) return;
        const { father, mother } = Store.getParents(person);
        if (!father && !mother) return;

        if (father && mother) {
          // For Gen 2 -> Gen 3 (grandparents) when rooted on root person, keep balanced iconic 4-sector proportions
          let fracF = 0.5;
          if (gen === 2 && rootId === "utgangsperson") {
            fracF = branchKey === "ff" ? 0.30 : 0.44;
          } else {
            const wf = this.computeWeight(father.id, gen + 1, maxGen, memo);
            const wm = this.computeWeight(mother.id, gen + 1, maxGen, memo);
            // Soft compression so single-leaf spouses still get readable width
            const sf = Math.pow(wf, 0.72);
            const sm = Math.pow(wm, 0.72);
            fracF = sf / (sf + sm);
          }
          const mid = a0 + (a1 - a0) * fracF;
          const bF = gen === 2 ? (branchKey === "ff" ? "ff" : "mf") : branchKey;
          const bM = gen === 2 ? (branchKey === "ff" ? "fm" : "mm") : branchKey;
          addSubtree(father, gen + 1, a0, mid, bF);
          addSubtree(mother, gen + 1, mid, a1, bM);
        } else if (father) {
          const bF = gen === 2 ? (branchKey === "ff" ? "ff" : "mf") : branchKey;
          addSubtree(father, gen + 1, a0, a1, bF);
        } else if (mother) {
          const bM = gen === 2 ? (branchKey === "ff" ? "fm" : "mm") : branchKey;
          addSubtree(mother, gen + 1, a0, a1, bM);
        }
      };

      const { father, mother } = Store.getParents(root);
      const span = END_ANGLE - START_ANGLE;
      // Slight tasteful weight favoring paternal (21-gen) left half if rooted on root person
      const splitRatio = rootId === "utgangsperson" ? 0.58 : 0.50;
      const midAngle = START_ANGLE + span * splitRatio;

      if (father) addSubtree(father, 2, START_ANGLE, midAngle, "ff");
      if (mother) addSubtree(mother, 2, midAngle, END_ANGLE, "mm");

      this.maxRadius = this.cells.reduce((m, c) => Math.max(m, c.r1), 160);
      this.render();
      if (Store.state.treeMode === "pedigree") {
        this.renderPedigree();
      }
    },

    mixHex(hexA, hexB, t) {
      const a = parseInt(hexA.slice(1), 16);
      const b = parseInt(hexB.slice(1), 16);
      const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
      const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
      const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
      return `rgb(${r}, ${g}, ${bl})`;
    },

    focusStartView(animate = true) {
      const isMobile = this.width < 640;
      const r = isMobile ? 250 : 350; // Gen 1–4 on mobile, Gen 1–5 on desktop
      const margin = isMobile ? 20 : 80;
      const availW = Math.max(260, this.width - margin * 2);
      const availH = Math.max(280, this.height - 150);
      const worldW = r * 2.02;
      const worldH = r * 1.38;
      const scale = Math.min(availW / worldW, availH / worldH, 1.25);
      const target = { x: 0, y: r * 0.36, scale };
      if (animate) {
        this.animateTo(target);
      } else {
        this.cam = { ...target };
        this.targetCam = { ...target };
        this.syncZoomReadout();
        this.render();
      }
    },

    fitToScreen(animate = true) {
      const margin = 95;
      const r = this.maxRadius || 600;
      const availW = Math.max(300, this.width - margin * 2);
      const availH = Math.max(300, this.height - 170);
      const worldW = r * 2.02;
      const worldH = r * 1.38;
      const scale = Math.min(availW / worldW, availH / worldH, 1.35);
      const target = { x: 0, y: r * 0.34, scale };
      if (animate) {
        this.animateTo(target);
      } else {
        this.cam = { ...target };
        this.targetCam = { ...target };
        this.syncZoomReadout();
        this.render();
      }
    },

    focusPerson(personId) {
      const cell = this.cells.find((c) => c.person.id === personId);
      if (!cell) {
        this.fitToScreen(true);
        return;
      }
      if (cell.gen === 1) {
        this.animateTo({ x: 0, y: 120, scale: 1.0 });
        return;
      }
      const midA = (cell.a0 + cell.a1) / 2;
      const midR = (cell.r0 + cell.r1) / 2;
      const wx = Math.cos(midA) * midR;
      const wy = Math.sin(midA) * midR;
      // Offset slightly left so the right-hand Person Drawer doesn't cover it
      const scale = cell.gen <= 4 ? 1.15 : cell.gen <= 10 ? 1.65 : 2.15;
      const drawerOffsetWorld = (window.innerWidth > 900 ? 180 : 0) / scale;
      this.animateTo({ x: -wx - drawerOffsetWorld, y: -wy, scale });
    },

    animateTo(target) {
      this.targetCam = { ...target };
      if (this.animating) return;
      this.animating = true;
      const step = () => {
        const k = 0.16;
        this.cam.x += (this.targetCam.x - this.cam.x) * k;
        this.cam.y += (this.targetCam.y - this.cam.y) * k;
        this.cam.scale += (this.targetCam.scale - this.cam.scale) * k;
        this.syncZoomReadout();
        this.render();
        const done =
          Math.abs(this.targetCam.x - this.cam.x) < 0.4 &&
          Math.abs(this.targetCam.y - this.cam.y) < 0.4 &&
          Math.abs(this.targetCam.scale - this.cam.scale) < 0.004;
        if (done) {
          this.cam = { ...this.targetCam };
          this.animating = false;
          this.syncZoomReadout();
          this.render();
        } else {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    },

    zoomBy(factor, cx = this.width / 2, cy = this.height / 2) {
      const oldScale = this.cam.scale;
      const newScale = Math.min(6, Math.max(0.22, oldScale * factor));
      const wx = (cx - this.width / 2) / oldScale - this.cam.x;
      const wy = (cy - this.height / 2) / oldScale - this.cam.y;
      this.cam.scale = newScale;
      this.cam.x = (cx - this.width / 2) / newScale - wx;
      this.cam.y = (cy - this.height / 2) / newScale - wy;
      this.targetCam = { ...this.cam };
      this.syncZoomReadout();
      this.render();
    },

    syncZoomReadout() {
      const pct = Math.round(this.cam.scale * 100);
      Store.state.zoomLevels.tree = this.cam.scale;
      const el = document.getElementById("treeZoomReadout");
      if (el) el.textContent = `${pct}%`;
      if (this.legendEl) {
        this.legendEl.style.opacity = this.cam.scale > 1.25 ? "0" : "1";
      }
    },

    screenToWorld(sx, sy) {
      return {
        x: (sx - this.width / 2) / this.cam.scale - this.cam.x,
        y: (sy - this.height / 2) / this.cam.scale - this.cam.y
      };
    },

    hitTest(sx, sy) {
      const { x, y } = this.screenToWorld(sx, sy);
      const dist = Math.hypot(x, y);
      let angle = Math.atan2(y, x);
      // Normalize angle into [START_ANGLE, START_ANGLE + 2PI)
      while (angle < START_ANGLE) angle += Math.PI * 2;
      while (angle >= START_ANGLE + Math.PI * 2) angle -= Math.PI * 2;

      for (let i = this.cells.length - 1; i >= 0; i--) {
        const c = this.cells[i];
        if (c.gen === 1) {
          if (dist <= c.r1) return c;
        } else if (dist >= c.r0 && dist <= c.r1 && angle >= c.a0 && angle <= c.a1) {
          return c;
        }
      }
      return null;
    },

    render() {
      if (!this.ctx || Store.state.treeMode !== "fan") return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      ctx.save();
      ctx.translate(this.width / 2, this.height / 2);
      ctx.scale(this.cam.scale, this.cam.scale);
      ctx.translate(this.cam.x, this.cam.y);

      const s = this.cam.scale;

      // Draw outer cells first, center circle last
      for (let i = 1; i < this.cells.length; i++) {
        const c = this.cells[i];
        const isHover = this.hoveredCell === c;
        const isSelected = this.selectedId === c.person.id;

        ctx.beginPath();
        ctx.arc(0, 0, c.r1, c.a0, c.a1);
        ctx.arc(0, 0, c.r0, c.a1, c.a0, true);
        ctx.closePath();

        ctx.fillStyle = isSelected ? "#C8B89E" : isHover ? (c.hoverFill || c.fill) : c.fill;
        ctx.fill();

        ctx.lineWidth = isSelected || isHover ? 1.5 / s : 0.85 / s;
        ctx.strokeStyle = isSelected
          ? "rgba(29, 28, 25, 0.72)"
          : isHover
          ? "rgba(29, 28, 25, 0.45)"
          : "rgba(232, 230, 224, 0.65)";
        if (c.person.isMyth || c.person.certainty === "hypothetical") {
          ctx.setLineDash([4 / s, 3 / s]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        this.drawCellLabel(ctx, c, s);
      }

      // Draw center root node (Gen 1)
      const rootCell = this.cells[0];
      if (rootCell) {
        const isHover = this.hoveredCell === rootCell;
        ctx.beginPath();
        ctx.arc(0, 0, rootCell.r1, 0, Math.PI * 2);
        ctx.fillStyle = isHover ? "#ECEAE4" : "#DFDDD7";
        ctx.fill();
        ctx.lineWidth = 1.2 / s;
        ctx.strokeStyle = "rgba(29, 28, 25, 0.14)";
        ctx.stroke();

        // Inner circular portrait/monogram frame
        ctx.beginPath();
        ctx.arc(0, -10, 22, 0, Math.PI * 2);
        ctx.fillStyle = "#CBC8C0";
        ctx.fill();
        ctx.fillStyle = "#3E3C37";
        ctx.font = 'italic 500 18px "Newsreader", Georgia, serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(rootCell.person.initials || "U", 0, -9);

        ctx.fillStyle = "#1D1C19";
        ctx.font = '500 12.5px "Newsreader", Georgia, serif';
        ctx.fillText(rootCell.person.name, 0, 24);
        ctx.fillStyle = "#76726A";
        ctx.font = '400 9.5px "Inter", sans-serif';
        ctx.fillText("Gen 1", 0, 38);
      }

      ctx.restore();
    },

    drawCellLabel(ctx, c, scale) {
      const midA = (c.a0 + c.a1) / 2;
      const midR = (c.r0 + c.r1) / 2;
      const arcSpanPx = (c.a1 - c.a0) * midR * scale;
      const radialSpanPx = (c.r1 - c.r0) * scale;

      // Skip labels only when truly too small on screen
      if (Math.max(arcSpanPx, radialSpanPx) < 22 || Math.min(arcSpanPx, radialSpanPx) < 10) {
        return;
      }

      const name = c.person.shortName || c.person.name;
      const life = Store.formatLifespan(c.person);

      // Decide orientation: tangential for wide arcs (inner rings), radial for tall narrow arcs (outer rings)
      const useTangential = arcSpanPx >= radialSpanPx * 1.15;

      ctx.save();
      ctx.translate(Math.cos(midA) * midR, Math.sin(midA) * midR);

      let rot;
      let maxWidthWorld;
      let maxHeightWorld;

      if (useTangential) {
        rot = midA + Math.PI / 2;
        // Keep text right-side up
        if (rot > Math.PI / 2 || rot < -Math.PI / 2) rot += Math.PI;
        maxWidthWorld = (c.a1 - c.a0) * midR * 0.86;
        maxHeightWorld = (c.r1 - c.r0) * 0.82;
      } else {
        rot = midA;
        if (Math.cos(midA) < 0) rot += Math.PI;
        maxWidthWorld = (c.r1 - c.r0) * 0.86;
        maxHeightWorld = (c.a1 - c.a0) * midR * 0.86;
      }

      ctx.rotate(rot);

      const idealFont = c.gen <= 3 ? 16 : c.gen <= 6 ? 12.5 : c.gen <= 12 ? 10.5 : 9.2;
      const fontSize = Math.min(idealFont, maxHeightWorld * 0.56);
      if (fontSize * scale < 6.5) {
        ctx.restore();
        return;
      }

      ctx.font = `500 ${fontSize}px "Newsreader", Georgia, serif`;
      ctx.fillStyle = c.person.isOpenLead ? "rgba(29, 28, 25, 0.55)" : "#1F1E1B";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      let label = name;
      while (label.length > 4 && ctx.measureText(label).width > maxWidthWorld) {
        label = label.slice(0, -2) + "…";
      }

      const showLife = life && maxHeightWorld >= fontSize * 2.15 && fontSize * scale >= 9;
      ctx.fillText(label, 0, showLife ? -fontSize * 0.45 : 0);

      if (showLife) {
        const subSize = Math.max(6.5, fontSize * 0.72);
        ctx.font = `400 ${subSize}px "Inter", sans-serif`;
        ctx.fillStyle = "rgba(29, 28, 25, 0.56)";
        let sub = life;
        while (sub.length > 4 && ctx.measureText(sub).width > maxWidthWorld) {
          sub = sub.slice(0, -2) + "…";
        }
        ctx.fillText(sub, 0, fontSize * 0.58);
      }

      ctx.restore();
    },

    bindEvents() {
      const c = this.canvas;
      c.addEventListener("mousedown", (e) => {
        this.dragging = true;
        this.dragMoved = false;
        this.animating = false;
        this.dragStart = { x: e.clientX, y: e.clientY };
        this.camStart = { x: this.cam.x, y: this.cam.y };
      });

      window.addEventListener("mousemove", (e) => {
        if (this.dragging) {
          const dx = e.clientX - this.dragStart.x;
          const dy = e.clientY - this.dragStart.y;
          if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
          this.cam.x = this.camStart.x + dx / this.cam.scale;
          this.cam.y = this.camStart.y + dy / this.cam.scale;
          this.targetCam = { ...this.cam };
          this.tooltip.hidden = true;
          this.render();
          return;
        }
        if (Store.state.activeView !== "tree" || Store.state.treeMode !== "fan") return;
        const rect = c.getBoundingClientRect();
        const hit = this.hitTest(e.clientX - rect.left, e.clientY - rect.top);
        if (hit !== this.hoveredCell) {
          this.hoveredCell = hit;
          c.style.cursor = hit ? "pointer" : "grab";
          this.render();
        }
        if (hit) {
          const life = Store.formatLifespan(hit.person);
          const certTag = hit.person.isMyth
            ? "Släktmyt"
            : hit.person.certainty === "keylink"
            ? "Nyckellänk · indirekt"
            : hit.person.certainty === "secondary"
            ? (hit.person.isProbable ? "Sekundärkälla · Geni" : "Sekundärkälla · Avskrift")
            : hit.person.isProbable
            ? "Trolig linje"
            : hit.person.certainty === "established"
            ? "Medeltidsgenealogi"
            : "";
          const meta = [life, certTag].filter(Boolean).join(" · ");
          this.tooltip.innerHTML = `${hit.person.name}${meta ? `<small>${meta}</small>` : ""}`;
          this.tooltip.style.left = `${e.clientX}px`;
          this.tooltip.style.top = `${e.clientY - 10}px`;
          this.tooltip.hidden = false;
        } else {
          this.tooltip.hidden = true;
        }
      });

      window.addEventListener("mouseup", (e) => {
        if (!this.dragging) return;
        this.dragging = false;
        if (!this.dragMoved && Store.state.activeView === "tree" && Store.state.treeMode === "fan") {
          const rect = c.getBoundingClientRect();
          const hit = this.hitTest(e.clientX - rect.left, e.clientY - rect.top);
          if (hit) {
            this.selectedId = hit.person.id;
            this.render();
            window.PersonDrawer.open(hit.person.id);
          }
        }
      });

      c.addEventListener("mouseleave", () => {
        this.hoveredCell = null;
        this.tooltip.hidden = true;
        this.render();
      });

      c.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          const rect = c.getBoundingClientRect();
          const factor = e.deltaY < 0 ? 1.14 : 0.88;
          this.zoomBy(factor, e.clientX - rect.left, e.clientY - rect.top);
        },
        { passive: false }
      );

      // Mobile touch support: 1-finger pan, tap to open person, 2-finger pinch-to-zoom
      let touchState = { mode: null, startX: 0, startY: 0, moved: false, camX: 0, camY: 0, pinchDist: 0, pinchScale: 1 };

      c.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            const t = e.touches[0];
            this.animating = false;
            touchState = {
              mode: "pan",
              startX: t.clientX,
              startY: t.clientY,
              moved: false,
              camX: this.cam.x,
              camY: this.cam.y,
              pinchDist: 0,
              pinchScale: this.cam.scale
            };
          } else if (e.touches.length === 2) {
            e.preventDefault();
            const [t1, t2] = e.touches;
            touchState.mode = "pinch";
            touchState.moved = true;
            touchState.pinchDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
            touchState.pinchScale = this.cam.scale;
          }
        },
        { passive: false }
      );

      c.addEventListener(
        "touchmove",
        (e) => {
          e.preventDefault();
          if (touchState.mode === "pan" && e.touches.length === 1) {
            const t = e.touches[0];
            const dx = t.clientX - touchState.startX;
            const dy = t.clientY - touchState.startY;
            if (Math.hypot(dx, dy) > 6) touchState.moved = true;
            this.cam.x = touchState.camX + dx / this.cam.scale;
            this.cam.y = touchState.camY + dy / this.cam.scale;
            this.targetCam = { ...this.cam };
            this.render();
          } else if (touchState.mode === "pinch" && e.touches.length === 2) {
            const [t1, t2] = e.touches;
            const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
            if (touchState.pinchDist > 0) {
              const rect = c.getBoundingClientRect();
              const midX = (t1.clientX + t2.clientX) / 2 - rect.left;
              const midY = (t1.clientY + t2.clientY) / 2 - rect.top;
              const desired = Math.min(6, Math.max(0.22, touchState.pinchScale * (dist / touchState.pinchDist)));
              this.zoomBy(desired / this.cam.scale, midX, midY);
            }
          }
        },
        { passive: false }
      );

      c.addEventListener("touchend", (e) => {
        if (touchState.mode === "pan" && !touchState.moved && e.changedTouches.length === 1) {
          const t = e.changedTouches[0];
          const rect = c.getBoundingClientRect();
          const hit = this.hitTest(t.clientX - rect.left, t.clientY - rect.top);
          if (hit) {
            this.selectedId = hit.person.id;
            this.render();
            window.PersonDrawer.open(hit.person.id);
          }
        }
        if (e.touches.length === 0) touchState.mode = null;
      });
    },

    setMode(mode) {
      Store.state.treeMode = mode;
      const isFan = mode === "fan";
      this.canvas.hidden = !isFan;
      this.pedigreeEl.hidden = isFan;
      this.legendEl.hidden = !isFan;
      if (isFan) {
        this.resize();
      } else {
        this.renderPedigree();
      }
    },

    renderPedigree() {
      const activeBranch = Store.state.pedigreeBranch || "all";
      const allCounts = { all: this.cells.length, ff: 0, fm: 0, mm: 0, mf: 0 };
      this.cells.forEach((cell) => {
        const bk = cell.branchKey || cell.person.branch;
        if (allCounts[bk] !== undefined) allCounts[bk]++;
      });

      const filteredCells =
        activeBranch === "all"
          ? this.cells
          : this.cells.filter((cell) => cell.gen === 1 || (cell.branchKey || cell.person.branch) === activeBranch);

      // Group ancestors by generation from root
      const byGen = new Map();
      filteredCells.forEach((cell) => {
        if (!byGen.has(cell.gen)) byGen.set(cell.gen, []);
        byGen.get(cell.gen).push(cell);
      });

      const genTitles = {
        1: "Generation 1 · Utgångsperson",
        2: "Generation 2 · Föräldrar",
        3: "Generation 3 · Far- och morföräldrar",
        4: "Generation 4 · Gammelföräldrar"
      };

      const sortedGens = Array.from(byGen.entries()).sort((a, b) => a[0] - b[0]);
      const jumpTargets = [
        { label: "Gen 1–5", min: 1 },
        { label: "Gen 6–12", min: 6 },
        { label: "Gen 13–20", min: 13 },
        { label: "Medeltid (21+)", min: 21 }
      ].filter((j) => sortedGens.some(([g]) => g >= j.min));

      let html = `<div class="pedigree-toolbar">
        ${Store.renderBranchTabs(activeBranch, {
          allLabel: "Alla grenar",
          counts: allCounts,
          dataAttr: "data-ped-branch"
        })}
        ${
          jumpTargets.length > 1
            ? `<div class="pedigree-jump-row">${jumpTargets
                .map((j) => `<button class="filter-chip" data-ped-jump="${j.min}" type="button">${j.label}</button>`)
                .join("")}</div>`
            : ""
        }
      </div><div class="pedigree-grid">`;
      sortedGens.forEach(([gen, list]) => {
          const title = genTitles[gen] || `Generation ${gen}`;
          html += `<section class="pedigree-gen-group" data-ped-gen="${gen}">
            <div class="pedigree-gen-header">
              <div class="pedigree-gen-title">${title}</div>
              <div class="pedigree-gen-count">${list.length} ${list.length === 1 ? "person" : "personer"}</div>
            </div>
            <div class="pedigree-cards">
              ${list
                .map((c) => {
                  const p = c.person;
                  const life = Store.formatLifespan(p) || p.birthPlace || "";
                  const badge = p.isMyth
                    ? `<span class="badge badge-myth">Släktmyt</span>`
                    : p.certainty === "hypothetical"
                    ? `<span class="badge badge-hypothetical">Obevisad</span>`
                    : p.certainty === "secondary"
                    ? `<span class="badge badge-secondary">${p.isProbable ? "Sekundärkälla" : "Avskrift"}</span>`
                    : p.certainty === "keylink"
                    ? `<span class="badge badge-keylink">Nyckellänk</span>`
                    : p.isProbable
                    ? `<span class="badge badge-probable">Trolig linje</span>`
                    : "";
                  return `<button class="pedigree-card" data-open-person="${p.id}" type="button">
                    <span class="pedigree-dot" style="background:${c.fill}">${p.initials || "?"}</span>
                    <div>
                      <div class="pedigree-card-name">${p.name}</div>
                      <div class="pedigree-card-meta">${life}${badge ? ` ${badge}` : ""}</div>
                    </div>
                  </button>`;
                })
                .join("")}
            </div>
          </section>`;
        });
      html += "</div>";
      this.pedigreeEl.innerHTML = html;

      this.pedigreeEl.querySelectorAll("[data-open-person]").forEach((btn) => {
        btn.addEventListener("click", () => window.PersonDrawer.open(btn.dataset.openPerson));
      });
      this.pedigreeEl.querySelectorAll("[data-ped-branch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Store.state.pedigreeBranch = btn.dataset.pedBranch;
          this.renderPedigree();
        });
      });
      this.pedigreeEl.querySelectorAll("[data-ped-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const minGen = Number(btn.dataset.pedJump);
          const groups = Array.from(this.pedigreeEl.querySelectorAll("[data-ped-gen]"));
          const target = groups.find((el) => Number(el.dataset.pedGen) >= minGen);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }
  };

  window.TreeView = TreeView;
})();
