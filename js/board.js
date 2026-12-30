/* A rail of sockets with cords hanging above it. Used for my name at the top of the page and for
   the story about the wrong model.

   Everything is drawn in one SVG that lies over the host element: sockets at the back, then
   cords and plugs, then the front of each socket and its lamp. */
(function (root) {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const make = (name, attrs = {}, parent) => {
    const node = document.createElementNS(NS, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.append(node);
    return node;
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
  let count = 0;

  class Board {
    /** cords: [{ id, end(), free }], where end() answers { x, y, leaves } in pixels inside the host.
        sockets(width): the x of every socket. thick(): how thick a cord is, in pixels. */
    constructor(host, { cords, sockets, thick }) {
      this.host = host;
      this.rail = host.querySelector(".rail");
      this.place = { sockets, thick };
      this.key = `board${count++}`;
      this.svg = make("svg", { class: "strands", "aria-hidden": "true" }, host);
      this.svg.innerHTML =
        `<defs><linearGradient id="${this.key}-brass" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7a6126"/><stop offset=".28" stop-color="#e9cf86"/><stop offset=".55" stop-color="#b8953f"/><stop offset="1" stop-color="#5d4818"/></linearGradient>` +
        `<radialGradient id="${this.key}-glow"><stop offset="0" stop-color="#ffd86a" stop-opacity=".85"/><stop offset=".4" stop-color="#ffc840" stop-opacity=".32"/><stop offset="1" stop-color="#ffc840" stop-opacity="0"/></radialGradient>` +
        `<clipPath id="${this.key}-above"><rect x="-400" y="-2000"/></clipPath></defs>`;
      this.cut = this.svg.querySelector("clipPath rect");
      this.back = make("g", {}, this.svg);
      this.middle = make("g", {}, this.svg);
      this.shades = make("g", {}, this.middle);
      this.front = make("g", {}, this.svg);
      this.cords = cords.map((c, i) => new Cord(this, c, `${this.key}-${i}`));
      this.running = false;
      this.measure();
      new ResizeObserver(() => this.measure()).observe(host);
      host.addEventListener("pointermove", (e) => this.brush(e));
    }

    measure() {
      const box = this.host.getBoundingClientRect();
      if (!box.width) return;
      const rail = this.rail.getBoundingClientRect();
      const same = this.box && this.box.width === box.width && this.box.top === rail.top - box.top;
      if (same) return;
      this.box = { width: box.width, top: rail.top - box.top, left: rail.left - box.left, right: rail.right - box.left, high: rail.height };
      const c = (this.c = this.place.thick());
      this.svg.style.setProperty("--w", c);
      this.rim = this.box.top - c * 0.95;
      this.xs = this.place.sockets(rail.width, c).map((x) => x + this.box.left);
      this.cut.setAttribute("width", box.width + 800);
      this.cut.setAttribute("height", 2000 + this.rim + c * 0.3);
      this.drawSockets();
      for (const cord of this.cords) cord.reset();
      this.host.dispatchEvent(new CustomEvent("measured"));
    }

    drawSockets() {
      const { c, rim, box } = this;
      this.back.replaceChildren();
      this.front.replaceChildren();
      const rx = c * 1.42, ry = c * 0.46;
      this.sockets = this.xs.map((x) => {
        make("ellipse", { cx: x, cy: rim, rx, ry, class: "hole" }, this.back);
        make("path", { d: `M${x - rx},${rim} A${rx},${ry} 0 0 1 ${x + rx},${rim}`, class: "lip back" }, this.back);
        const g = make("g", { class: "socket" }, this.front);
        make("path", { d: `M${x - rx},${rim} A${rx},${ry} 0 0 0 ${x + rx},${rim} L${x + rx * 1.12},${box.top + 1} L${x - rx * 1.12},${box.top + 1} Z`, fill: `url(#${this.key}-brass)` }, g);
        make("path", { d: `M${x - rx},${rim} A${rx},${ry} 0 0 0 ${x + rx},${rim}`, class: "lip", stroke: "#f5e2a8" }, g);
        const y = box.top + box.high * 0.54;
        make("circle", { cx: x, cy: y, r: c * 3.1, class: "halo", fill: `url(#${this.key}-glow)` }, g);
        make("circle", { cx: x, cy: y, r: c * 0.66, class: "bulb" }, g);
        return g;
      });
    }

    /** The free socket nearest to x. */
    nearest(x, taken = []) {
      let best = -1;
      this.xs.forEach((at, i) => {
        if (!taken.includes(i) && (best < 0 || Math.abs(at - x) < Math.abs(this.xs[best] - x))) best = i;
      });
      return best;
    }

    light(i, on) {
      if (this.sockets[i]) this.sockets[i].classList.toggle("lit", on);
    }

    run() {
      if (this.running) return;
      this.running = true;
      let last = performance.now(), owed = 0;
      const frame = (now) => {
        owed = Math.min(owed + (now - last), 50);
        last = now;
        let busy = false;
        for (; owed >= 1000 / 60; owed -= 1000 / 60) for (const cord of this.cords) cord.step();
        for (const cord of this.cords) { cord.draw(); busy = busy || cord.busy; }
        this.running = busy;
        if (busy) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    brush(e) {
      if (e.pointerType !== "mouse" || still.matches) return;
      const box = this.host.getBoundingClientRect();
      const x = e.clientX - box.left, y = e.clientY - box.top;
      const dx = Math.max(-14, Math.min(14, e.movementX)), dy = Math.max(-14, Math.min(14, e.movementY));
      for (const cord of this.cords) if (cord.rope.brush(x, y, dx, dy, this.c * 2.4)) { cord.busy = true; this.run(); }
    }
  }

  class Cord {
    constructor(board, { id, end, free }, key) {
      this.board = board;
      this.id = id;
      this.where = end;
      this.free = free; // how long it hangs when it is loose, if there is nothing below it
      this.key = key;
      this.socket = null; // the socket it belongs in, or null when it hangs loose
      this.moves = [];
      this.angle = 0;
      const defs = board.svg.querySelector("defs");
      this.line = make("path", { id: key }, defs);
      const shade = make("g", { class: "shade" }, board.shades);
      make("use", { href: `#${key}` }, shade);
      this.shade = make("g", { class: "plug-shade" }, board.shades);
      const g = (this.group = make("g", { class: `cord ${id}` }, board.middle));
      for (const layer of ["gap", "edge", "core", "weave", "shine"]) make("use", { href: `#${key}`, class: layer }, g);
      this.plug = make("g", { class: "plug" }, g);
      this.plug.addEventListener("pointerdown", (e) => this.grab(e));
    }

    /** From the top of the grip to the rim, when it is plugged in. */
    get reach() { return this.board.c * 6.1; }

    reset() {
      const { board } = this;
      const c = board.c, end = this.where();
      const at = this.home();
      this.rope = new Rope({ plug: at, end, leaves: end.leaves, thick: c });
      const room = board.rim - end.y; // hang clear of the sockets, if there is room to
      const above = end.x > board.box.left - c * 3 && end.x < board.box.right + c * 3;
      this.rope.short = this.free && !above ? c * this.free : Math.max(c * 2.6, Math.min(c * 9, room * 0.5, room - c * 13));
      this.moves = [];
      this.angle = 0;
      if (this.socket === null) this.rope.loose = true;
      this.rope.settle();
      this.drawPlug();
      this.busy = false;
      this.draw();
    }

    home() {
      const { board } = this;
      if (this.socket === null) { const e = this.where(); return { x: e.x + e.leaves.x * board.c * 2, y: e.y + board.c * 4 }; }
      return { x: board.xs[Math.min(this.socket, board.xs.length - 1)], y: board.rim - this.reach };
    }

    /** Drawn once, pointing down from (0, 0), where the cord comes in. */
    drawPlug() {
      const c = this.board.c, r = (v) => (v * c).toFixed(1);
      const box = (cls, x, y, w, h, round = 0) => `<rect class="${cls}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${r(round)}"/>`;
      this.plug.innerHTML =
        box("metal", -0.5, 5.6, 1, 2.9, 0.1) + box("metal-dark", 0.18, 5.6, 0.32, 2.9) + box("band", -0.5, 7.2, 1, 0.24) +
        `<path class="metal" d="M${r(-0.5)},${r(8.4)} L${r(-0.62)},${r(9)} L0,${r(9.7)} L${r(0.62)},${r(9)} L${r(0.5)},${r(8.4)} Z"/>` +
        box("grip", -0.78, -0.35, 1.56, 1.5, 0.45) + box("band", -0.78, 0.2, 1.56, 0.16) + box("band", -0.78, 0.62, 1.56, 0.16) +
        box("grip", -1.2, 0.95, 2.4, 4.3, 0.42) + box("grip-face", -1.2, 0.95, 1.94, 4.3, 0.42) + box("glint", -0.82, 1.35, 0.3, 3.4, 0.15) +
        box("grip", -1.2, 4.05, 2.4, 0.2) +
        box("metal", -0.86, 5.15, 1.72, 0.75, 0.12) + box("metal-dark", 0.3, 5.15, 0.56, 0.75, 0.12);
      this.shade.innerHTML = box("", -1.2, 0.4, 2.4, 5.2, 0.42);
    }

    /** Go to a socket, or hang loose if it is null. */
    go(socket, wait = 0) {
      const { board } = this;
      if (socket === this.socket && !this.moves.length) return;
      if (this.socket !== null) board.light(this.socket, false);
      const plugged = this.socket !== null && !this.rope.loose && !this.moves.length;
      this.socket = socket;
      if (still.matches || !board.box) {
        this.reset();
        if (socket !== null) board.light(socket, true);
        return;
      }
      const c = board.c, out = board.rim - this.reach - c * 4.6;
      const from = this.rope.points[0];
      this.moves = [];
      if (wait) this.moves.push({ ms: wait });
      if (plugged) this.moves.push({ y: out, ms: 120 });
      if (socket === null) this.moves.push({ drop: true });
      else {
        const x = board.xs[socket];
        this.moves.push({ x, y: out, ms: Math.min(620, 260 + Math.abs(x - from.x) * 0.7), arc: Math.min(c * 4, Math.abs(x - from.x) * 0.12) });
        this.moves.push({ y: board.rim - this.reach, ms: 110, click: true });
      }
      this.busy = true;
      board.run();
    }

    step() {
      const { rope } = this;
      if (this.held) {
        rope.plug.x += (this.held.x - rope.plug.x) * 0.5;
        rope.plug.y += (this.held.y - rope.plug.y) * 0.5;
      }
      const move = this.moves[0];
      if (move) {
        if (move.drop) { rope.loose = true; this.moves.shift(); }
        else {
          if (!move.begun) {
            if (move.x !== undefined || move.y !== undefined) {
              if (rope.loose) { rope.loose = false; rope.length = Math.max(rope.length, rope.short); }
              const p = rope.points[0];
              rope.plug = { x: p.x, y: p.y };
              move.from = { x: p.x, y: p.y };
            }
            move.begun = true;
            move.t = 0;
          }
          move.t += 1000 / 60;
          const t = Math.min(1, move.t / move.ms);
          if (move.from) {
            const before = rope.plug.x;
            if (move.x !== undefined) rope.plug.x = move.from.x + (move.x - move.from.x) * ease(t);
            rope.plug.y = move.from.y + (move.y - move.from.y) * ease(t) - (move.arc || 0) * Math.sin(Math.PI * t);
            this.swing = (rope.plug.x - before) * 1.5;
          }
          if (t === 1) {
            this.moves.shift();
            if (move.click) {
              this.swing = 0;
              this.board.light(this.socket, true);
              if (this.onclick) this.onclick();
            }
          }
        }
      }
      const moving = rope.step();
      const turn = rope.loose ? rope.lean() : Math.max(-26, Math.min(26, this.swing || 0));
      this.angle += (turn - this.angle) * (rope.loose ? 0.35 : 0.22);
      const a = (this.angle * Math.PI) / 180;
      rope.up = { x: Math.sin(a), y: -Math.cos(a) };
      this.busy = moving || this.moves.length > 0 || !!this.held || Math.abs(turn - this.angle) > 0.2;
    }

    draw() {
      const { x, y } = this.rope.points[0], c = this.board.c;
      const cut = this.rope.loose || this.held ? "none" : `url(#${this.board.key}-above)`;
      this.group.setAttribute("clip-path", cut);
      this.line.setAttribute("d", this.rope.path());
      this.plug.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${this.angle.toFixed(1)})`);
      this.shade.setAttribute("transform", `translate(${(x + c * 0.4).toFixed(1)} ${(y + c * 0.7).toFixed(1)}) rotate(${this.angle.toFixed(1)})`);
    }

    /** Pull a plug about with the mouse. It finds its own way home. */
    grab(e) {
      if (e.pointerType !== "mouse" || still.matches || !this.board.box) return;
      e.preventDefault();
      const { board, rope } = this;
      const back = this.socket;
      if (back !== null) board.light(back, false);
      const track = (ev) => {
        const box = board.host.getBoundingClientRect();
        this.held = { x: ev.clientX - box.left, y: Math.min(ev.clientY - box.top - board.c * 3, board.rim - this.reach - board.c * 2) };
      };
      const p = rope.points[0];
      rope.loose = false;
      rope.plug = { x: p.x, y: p.y };
      this.moves = [];
      track(e);
      this.busy = true;
      board.run();
      const drop = () => {
        removeEventListener("pointermove", track);
        removeEventListener("pointerup", drop);
        removeEventListener("pointercancel", drop);
        this.held = null;
        rope.loose = true;
        this.socket = null;
        if (back !== null) this.go(back, 260);
      };
      addEventListener("pointermove", track);
      addEventListener("pointerup", drop);
      addEventListener("pointercancel", drop);
    }
  }

  root.Board = Board;
  root.stillness = still;
})(self);
