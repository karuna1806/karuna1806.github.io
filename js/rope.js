/* A hanging cord: a row of points joined by short links of fixed length, pulled down by gravity.
   Each point remembers where it was a moment ago, which is all the speed it needs.

   points[0] is the plug. The last point is the end that never moves. */
(function (root) {
  "use strict";

  class Rope {
    /** end: the fixed end, { x, y }. leaves: the direction in which the cord leaves it. */
    constructor({ plug, end, leaves, thick = 9, links = 22 }) {
      this.n = links;
      this.plug = { ...plug };
      this.end = { ...end };
      this.leaves = leaves;
      this.thick = thick;
      this.up = { x: 0, y: -1 }; // the direction in which the cord leaves the plug
      this.loose = false; // true while the plug hangs free
      this.length = this.wanted();
      this.points = Array.from({ length: links + 1 }, (_, i) => {
        const t = i / links;
        const x = plug.x + (end.x - plug.x) * t;
        const y = plug.y + (end.y - plug.y) * t;
        return { x, y, px: x, py: y };
      });
      this.rest = 0;
    }

    /** A little longer than the gap, so that it hangs. */
    wanted() {
      const gap = Math.hypot(this.end.x - this.plug.x, this.end.y - this.plug.y);
      return this.loose ? this.short : gap * 1.08 + this.thick * 4;
    }

    /** One sixtieth of a second. Answers false once the cord has come to rest. */
    step() {
      const { points: p, n } = this;
      this.length += (this.wanted() - this.length) * (this.loose ? 0.05 : 0.16);
      const link = this.length / n;
      const pull = this.thick * 0.1;
      let moved = 0;
      for (const q of p) {
        const vx = (q.x - q.px) * 0.955, vy = (q.y - q.py) * 0.955;
        q.px = q.x; q.py = q.y;
        q.x += vx; q.y += vy + pull;
        moved = Math.max(moved, Math.abs(vx) + Math.abs(vy));
      }
      // A cable bends, but never tighter than its own smallest curve. For three points in a row
      // that means the outer two cannot come closer than this.
      const apart = 2 * link * Math.cos(Math.min(1.1, link / (2 * this.thick * 6)));
      for (let pass = 0; pass < 18; pass++) {
        this.hold(link);
        this.spread(2, apart);
        for (let i = 1; i < n; i++) {
          p[i].x += ((p[i - 1].x + p[i + 1].x) / 2 - p[i].x) * 0.04;
          p[i].y += ((p[i - 1].y + p[i + 1].y) / 2 - p[i].y) * 0.04;
        }
        for (let i = 0; i < n; i++) {
          const a = p[i], b = p[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1e-6;
          const k = (d - link) / d;
          const heavy = i === 0 && this.loose ? 0.12 : 0.5; // the plug is heavier than the cord
          a.x += dx * k * heavy; a.y += dy * k * heavy;
          b.x -= dx * k * (1 - heavy); b.y -= dy * k * (1 - heavy);
        }
      }
      this.hold(link);
      if (!this.loose) this.untie();
      this.rest = moved < pull * 0.25 + 0.03 ? this.rest + 1 : 0;
      return this.rest < 24;
    }

    /** A plug that goes under its own cord ties a loop. Running through the loop in the other
        direction gives the same picture without a crossing, and gravity does the rest. */
    untie() {
      const { points: p, n } = this;
      const side = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
      for (let i = 0; i < n - 1; i++) {
        for (let j = n - 1; j > i + 1; j--) {
          const a = p[i], b = p[i + 1], c = p[j], d = p[j + 1];
          if (side(a, b, c) * side(a, b, d) >= 0 || side(c, d, a) * side(c, d, b) >= 0) continue;
          p.splice(i + 1, j - i, ...p.slice(i + 1, j + 1).reverse());
          return;
        }
      }
    }

    /** Push points that are k links from each other at least this far apart. */
    spread(k, apart) {
      const { points: p, n } = this;
      for (let i = 0; i + k <= n; i++) {
        const a = p[i], b = p[i + k];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6;
        if (d >= apart) continue;
        const push = ((d - apart) / d) * 0.5;
        a.x += dx * push; a.y += dy * push;
        b.x -= dx * push; b.y -= dy * push;
      }
    }

    /** Keep both ends where they belong, and leave each of them in the right direction. */
    hold(link) {
      const { points: p, n } = this;
      if (!this.loose) {
        p[0].x = this.plug.x; p[0].y = this.plug.y;
        p[1].x = p[0].x + this.up.x * link; p[1].y = p[0].y + this.up.y * link;
      }
      p[n].x = this.end.x; p[n].y = this.end.y;
      if (!this.loose) {
        p[n - 1].x = this.end.x + this.leaves.x * link;
        p[n - 1].y = this.end.y + this.leaves.y * link;
        return;
      }
      // With a heavy plug on it, the cord turns downwards in a curve before it hangs.
      let way = Math.atan2(this.leaves.x, this.leaves.y); // 0 is straight down
      const turn = link / (this.thick * 2.6);
      for (let i = n - 1, x = this.end.x, y = this.end.y; i > 2; i--) {
        x += Math.sin(way) * link; y += Math.cos(way) * link;
        p[i].x = x; p[i].y = y;
        if (way === 0) break;
        way = Math.abs(way) <= turn ? 0 : way - Math.sign(way) * turn;
      }
    }

    /** Let it hang until it stops moving, without drawing anything. */
    settle(steps = 600) {
      for (let i = 0; i < steps && this.step(); i++);
      for (const q of this.points) { q.px = q.x; q.py = q.y; }
      this.rest = 24;
    }

    /** Brush past it at (x, y), moving by (dx, dy). Answers true if it was touched. */
    brush(x, y, dx, dy, reach) {
      let touched = false;
      for (const q of this.points) {
        const near = 1 - Math.hypot(q.x - x, q.y - y) / reach;
        if (near > 0) { q.px -= dx * near * 0.4; q.py -= dy * near * 0.4; touched = true; }
      }
      if (touched) this.rest = 0;
      return touched;
    }

    /** Which way the plug points while it hangs, in degrees. 0 is straight down. */
    lean() {
      const [a, , , b] = this.points;
      return (-Math.atan2(a.x - b.x, a.y - b.y) * 180) / Math.PI;
    }

    /** A smooth curve through the points, as an SVG path. */
    path() {
      const p = this.points, r = (v) => Math.round(v * 10) / 10;
      let d = `M${r(p[0].x)},${r(p[0].y)}`;
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
        d += `C${r(b.x + (c.x - a.x) / 6)},${r(b.y + (c.y - a.y) / 6)} ${r(c.x - (e.x - b.x) / 6)},${r(c.y - (e.y - b.y) / 6)} ${r(c.x)},${r(c.y)}`;
      }
      return d;
    }
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { Rope };
  else root.Rope = Rope;
})(typeof self !== "undefined" ? self : this);
