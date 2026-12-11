// Modèles 3D des matières : chaque constructeur pose des sphères (t:0) et des segments (t:1),
// chacun rattaché à une partie p (index dans FICHES[…].parts). Repris tel quel de la maquette.
// Le hasard est « graine » : le même modèle sort à chaque fois.

const TAU = Math.PI * 2;
const mk = (seed) => {
  let a = seed >>> 0;
  const rnd = () => {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const it = [];
  const g = {
    it,
    rnd,
    s: (x, y, z, r, p) => {
      it.push({ t: 0, x, y, z, r, p });
    },
    l: (a1, b1, p, w) => {
      it.push({ t: 1, a: a1, b: b1, p, w: w || 2 });
    },
    fib: (n, Rr) => {
      const o = [];
      for (let i = 0; i < n; i++) {
        const y = 1 - 2 * (i + 0.5) / n, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
        o.push([Math.cos(th) * rr * Rr, y * Rr, Math.sin(th) * rr * Rr]);
      }
      return o;
    },
    shell: (c, Rr, n, r, p, keep) => {
      g.fib(n, Rr).forEach((q) => {
        if (!keep || keep(q)) g.s(c[0] + q[0], c[1] + q[1], c[2] + q[2], r, p);
      });
    },
    circ: (c, Rr, n, ax, a0, a1) => {
      const o = [];
      const s0 = a0 || 0, s1 = a1 === undefined ? TAU : a1;
      const full = a1 === undefined;
      for (let i = 0; i < n; i++) {
        const th = s0 + (s1 - s0) * i / (full ? n : n - 1), u = Math.cos(th) * Rr, v = Math.sin(th) * Rr;
        o.push(ax === 'x' ? [c[0], c[1] + u, c[2] + v] : ax === 'z' ? [c[0] + u, c[1] + v, c[2]] : [c[0] + u, c[1], c[2] + v]);
      }
      return o;
    },
    poly: (pts, p, w, closed) => {
      for (let i = 0; i < pts.length - 1; i++) g.l(pts[i], pts[i + 1], p, w);
      if (closed) g.l(pts[pts.length - 1], pts[0], p, w);
    },
    box: (a1, b1, p, w) => {
      const [x0, y0, z0] = a1, [x1, y1, z1] = b1;
      const c = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
      [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach((e) => g.l(c[e[0]], c[e[1]], p, w));
    },
    inball: (Rr) => {
      for (; ; ) {
        const x = g.rnd() * 2 - 1, y = g.rnd() * 2 - 1, z = g.rnd() * 2 - 1;
        if (x * x + y * y + z * z <= 1) return [x * Rr, y * Rr, z * Rr];
      }
    },
    walk: (c, Rr, n, step, p, w) => {
      let q = [c[0], c[1], c[2]];
      const pts = [q];
      for (let i = 0; i < n; i++) {
        let nq;
        for (let k = 0; k < 20; k++) {
          const d = g.inball(step);
          nq = [q[0] + d[0], q[1] + d[1], q[2] + d[2]];
          if ((nq[0] - c[0]) ** 2 + (nq[1] - c[1]) ** 2 + (nq[2] - c[2]) ** 2 < Rr * Rr) break;
          nq = q;
        }
        q = nq;
        pts.push(q);
      }
      g.poly(pts, p, w);
    },
    rbc: (c, sc, p) => {
      const a2 = g.rnd() * TAU, b = g.rnd() * TAU;
      const ca = Math.cos(a2), sa = Math.sin(a2), cb = Math.cos(b), sb = Math.sin(b);
      for (let i = 0; i < 13; i++) {
        const th = i / 13 * TAU, u = Math.cos(th) * sc, v = Math.sin(th) * sc;
        const x = u * ca, y1 = u * sa, z = v;
        g.s(c[0] + x, c[1] + y1 * cb - z * sb, c[2] + y1 * sb + z * cb, sc * 0.34, p);
      }
      g.s(c[0], c[1], c[2], sc * 0.26, p);
    }
  };
  return g;
};
const M = {
  chimie: (g) => {
    const C1 = [-0.4, 0, 0], C2 = [0.3, 0.25, 0], Ox = [0.85, -0.2, 0], HO = [1.25, 0.05, 0];
    const hs = [[-0.45, -0.35, 0.45, C1], [-0.45, -0.35, -0.45, C1], [-0.85, 0.35, 0, C1], [0.3, 0.68, 0.45, C2], [0.3, 0.68, -0.45, C2]];
    g.l(C1, C2, 3, 5);
    g.l(C2, Ox, 3, 5);
    g.l(Ox, HO, 3, 4);
    hs.forEach((h) => {
      g.l([h[0], h[1], h[2]], h[3], 3, 4);
      g.s(h[0], h[1], h[2], 0.13, 1);
    });
    g.s(HO[0], HO[1], HO[2], 0.13, 1);
    g.s(C1[0], C1[1], C1[2], 0.22, 0);
    g.s(C2[0], C2[1], C2[2], 0.22, 0);
    g.s(Ox[0], Ox[1], Ox[2], 0.2, 2);
  },
  biochimieS: (g) => {
    const n = 18, bb = [];
    for (let i = 0; i < n; i++) {
      const th = i * 100 * Math.PI / 180, y = -0.9 + 1.8 * i / (n - 1);
      bb.push([Math.cos(th) * 0.32, y, Math.sin(th) * 0.32, th]);
    }
    bb.forEach((q, i) => {
      g.s(q[0], q[1], q[2], 0.095, 0);
      if (i) g.l(bb[i - 1], q, 0, 4);
      const sx = Math.cos(q[3]) * 0.62, sz = Math.sin(q[3]) * 0.62;
      g.l(q, [sx, q[1], sz], 1, 3);
      g.s(sx, q[1], sz, 0.075, 1);
      if (i + 4 < n) g.l(q, bb[i + 4], 2, 1.5);
    });
  },
  microbio: (g) => {
    g.fib(260, 0.34).forEach((q) => {
      const sh = q[0] > 0 ? 0.5 : -0.5;
      if (!(q[2] > 0.12 && q[1] > 0.05)) g.s(q[0] + sh, q[1], q[2], 0.03, 0);
    });
    for (let i = 0; i < 9; i++) g.circ([-0.5 + i * 0.125, 0, 0], 0.34, 16, 'x').forEach((q) => {
      if (!(q[2] > 0.12 && q[1] > 0.05)) g.s(q[0], q[1], q[2], 0.03, 0);
    });
    g.walk([0, 0, 0], 0.26, 70, 0.16, 1, 2.5);
    const fl = [];
    for (let i = 0; i <= 40; i++) {
      const x = 0.84 + i * 0.022;
      fl.push([x, Math.sin(i * 0.6) * 0.1, Math.cos(i * 0.6) * 0.1]);
    }
    g.poly(fl, 2, 2.5);
    g.fib(16, 0.34).forEach((q) => {
      const sh = q[0] > 0 ? 0.5 : -0.5;
      g.l([q[0] + sh, q[1], q[2]], [q[0] * 1.5 + sh, q[1] * 1.5, q[2] * 1.5], 3, 1.2);
    });
  },
  bioCell: (g) => {
    g.shell([0, 0, 0], 0.95, 300, 0.034, 0, (q) => !(q[0] > 0 && q[1] > -0.1 && q[2] > 0));
    g.shell([-0.12, 0, -0.05], 0.34, 90, 0.04, 1);
    g.s(-0.12, 0, -0.05, 0.12, 1);
    for (let i = 0; i < 6; i++) {
      const c = g.inball(0.5), d = g.inball(0.09);
      const k = 1.25 + g.rnd() * 0.2, cx = c[0] * k + 0.25, cy = c[1] * k - 0.1, cz = c[2] * k + 0.25;
      for (let j = -1; j <= 1; j++) g.s(cx + d[0] * j, cy + d[1] * j, cz + d[2] * j, 0.075, 2);
    }
    for (let i = 0; i < 4; i++) g.poly(g.circ([0.42, -0.3 + i * 0.07, 0.3], 0.2 - i * 0.02, 9, 'y', 0.4, 2.6), 3, 3.5);
  },
  neurone: (g) => {
    const so = [-0.5, 0, 0];
    g.s(so[0], so[1], so[2], 0.22, 0);
    const br = (a, dir, len, d) => {
      const b = [a[0] + dir[0] * len, a[1] + dir[1] * len, a[2] + dir[2] * len];
      g.l(a, b, 1, d ? 1.6 : 2.6);
      if (d < 2) for (let k = 0; k < 2; k++) {
        const j = g.inball(0.9);
        br(b, [dir[0] + j[0], dir[1] + j[1], dir[2] + j[2]], len * 0.62, d + 1);
      }
    };
    g.fib(8, 1).forEach((q) => {
      if (q[0] < 0.45) br([so[0] + q[0] * 0.2, so[1] + q[1] * 0.2, so[2] + q[2] * 0.2], q, 0.3, 0);
    });
    g.l([-0.3, 0, 0], [0.82, 0, 0], 2, 2.5);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) g.s(-0.18 + i * 0.2 + j * 0.05, 0, 0, 0.062, 2);
    for (let k = 0; k < 5; k++) {
      const a = k / 5 * TAU, e = [1.1, Math.sin(a) * 0.28, Math.cos(a) * 0.28];
      g.l([0.82, 0, 0], e, 3, 2);
      g.s(e[0], e[1], e[2], 0.055, 3);
    }
  },
  physique: (g) => {
    g.s(-1.05, 0, 0, 0.14, 0);
    g.fib(10, 0.22).forEach((q) => g.l([-1.05, 0, 0], [-1.05 + q[0], q[1], q[2]], 0, 1.2));
    [-0.05, 0, 0.05].forEach((o) => {
      g.l([-0.9, o, 0], [-0.16, o, 0], 1, 3.5);
      g.l([0.16, o, 0], [0.82, o, 0], 1, 1.4);
    });
    g.box([-0.16, -0.36, -0.16], [0.16, 0.36, 0.16], 2, 2.2);
    g.poly([[-0.16, 0.2, -0.16], [0.16, 0.2, -0.16], [0.16, 0.2, 0.16], [-0.16, 0.2, 0.16]], 2, 1.5, true);
    for (let i = 0; i < 34; i++) g.s((g.rnd() - 0.5) * 0.26, -0.33 + g.rnd() * 0.5, (g.rnd() - 0.5) * 0.26, 0.022, 2);
    g.box([0.84, -0.2, -0.2], [1.1, 0.2, 0.2], 3, 2.2);
    g.s(0.86, 0, 0, 0.07, 3);
  },
  maths: (g) => {
    const f = (x, z) => Math.exp(-(x * x + z * z) / 0.2) * 0.95 - 0.5, n = 14;
    for (let i = 0; i <= n; i++) {
      const a = -0.95 + 1.9 * i / n, r1 = [], r2 = [];
      for (let j = 0; j <= 28; j++) {
        const b = -0.95 + 1.9 * j / 28;
        r1.push([a, f(a, b), b]);
        r2.push([b, f(b, a), a]);
      }
      g.poly(r1, 0, 1.1);
      g.poly(r2, 0, 1.1);
    }
    g.l([0, -0.5, 0], [0, 0.62, 0], 1, 3);
    g.s(0, 0.47, 0, 0.055, 1);
    g.poly(g.circ([0, f(0.316, 0), 0], 0.316, 36, 'y'), 2, 3.5, true);
    for (let i = 0; i < 34; i++) {
      const a = g.rnd() * TAU, r = Math.sqrt(-0.2 * Math.log(1 - g.rnd() * 0.97)) * 0.72;
      g.s(Math.cos(a) * r, -0.5, Math.sin(a) * r, 0.032, 3);
    }
  },
  methodo: (g) => {
    [0.86, 0.3].forEach((r) => g.poly(g.circ([0, 0, 0], r, 40, 'y'), 0, 2.5, true));
    g.poly(g.circ([0, -0.3, 0], 0.86, 40, 'y'), 0, 1.5, true);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + 0.39, c = Math.cos(a), s = Math.sin(a);
      g.l([c * 0.3, 0, s * 0.3], [c * 0.86, 0, s * 0.86], 0, 1.2);
    }
    g.l([0, -0.55, 0], [0, 0.3, 0], 1, 6);
    g.s(0, 0.3, 0, 0.1, 1);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU, c = Math.cos(a), s = Math.sin(a);
      g.l([c * 0.42, 0.1, s * 0.42], [c * 0.8, -0.24, s * 0.8], 2, 7);
      g.s(c * 0.8, -0.24, s * 0.8, 0.062, 3);
    }
  },
  hemato: (g) => {
    const cs = [[-0.7, 0.35, 0.1], [-0.55, -0.4, -0.3], [0.1, 0.6, -0.4], [0.7, 0.3, 0.3], [0.65, -0.45, -0.1], [-0.1, -0.65, 0.4], [-0.15, 0.2, 0.7], [0.2, -0.15, -0.75]];
    cs.forEach((c) => g.rbc(c, 0.2, 0));
    g.shell([0, 0, 0], 0.32, 70, 0.045, 1, (q) => !(q[0] > 0 && q[1] > 0 && q[2] > 0));
    [[-0.08, 0.05, 0], [0.09, -0.04, 0.05], [0.02, 0.12, -0.08]].forEach((q) => g.s(q[0], q[1], q[2], 0.12, 2));
    for (let i = 0; i < 12; i++) {
      const q = g.inball(0.95);
      if (q[0] * q[0] + q[1] * q[1] + q[2] * q[2] > 0.25) g.s(q[0], q[1], q[2], 0.045, 3);
    }
  },
  immuno: (g) => {
    [-1, 1].forEach((sd) => {
      for (let i = 0; i < 6; i++) g.s(sd * 0.085, -0.95 + i * 0.17, 0, 0.09, 0);
      for (let i = 1; i <= 6; i++) {
        const t = i / 6;
        g.s(sd * (0.085 + t * 0.62), -0.1 + t * 0.78, 0, 0.09, 0);
      }
      for (let i = 2; i <= 6; i++) {
        const t = i / 6;
        g.s(sd * (0.085 + t * 0.62 + 0.13), -0.1 + t * 0.78 - 0.11, 0.02, 0.075, 1);
      }
      g.s(sd * 0.76, 0.82, 0, 0.1, 2);
      g.s(sd * 0.9, 0.7, 0.02, 0.09, 2);
    });
    g.l([-0.085, -0.3, 0], [0.085, -0.3, 0], 0, 2);
    g.l([-0.085, -0.13, 0], [0.085, -0.13, 0], 0, 2);
    [[0.95, 0.98, 0], [1.08, 0.88, 0.08], [1.02, 1.08, -0.08], [1.14, 1.02, 0.02], [0.92, 1.12, 0.08]].forEach((q) => g.s(q[0], q[1], q[2], 0.085, 3));
  },
  bacterio: (g) => {
    [-0.06, 0.1].forEach((y) => g.poly(g.circ([0, y, 0], 0.98, 48, 'y'), 0, 2.5, true));
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU;
      g.l([Math.cos(a) * 0.98, -0.06, Math.sin(a) * 0.98], [Math.cos(a) * 0.98, 0.1, Math.sin(a) * 0.98], 0, 1.2);
    }
    [0.3, 0.6, 0.9].forEach((r) => g.poly(g.circ([0, -0.06, 0], r, 40, 'y'), 0, 0.8, true));
    const ds = [[0.42, 0.42, 0.3], [-0.42, 0.42, 0.2], [-0.42, -0.42, 0.12], [0.42, -0.42, 0.26]];
    ds.forEach((d) => {
      g.poly(g.circ([d[0], -0.04, d[1]], 0.07, 12, 'y'), 2, 3, true);
      g.s(d[0], -0.03, d[1], 0.05, 2);
      g.poly(g.circ([d[0], -0.05, d[1]], d[2], 30, 'y'), 3, 1.6, true);
    });
    let n = 0;
    while (n < 46) {
      const a = g.rnd() * TAU, r = Math.sqrt(g.rnd()) * 0.9, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (ds.every((d) => Math.hypot(x - d[0], z - d[1]) > d[2] + 0.04)) {
        g.s(x, -0.03, z, 0.03 + g.rnd() * 0.035, 1);
        n++;
      }
    }
  },
  glucose: (g) => {
    const ring = [];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      ring.push([Math.cos(a) * 0.44, i % 2 ? 0.09 : -0.09, Math.sin(a) * 0.44, a]);
    }
    ring.forEach((q, i) => {
      g.l(q, ring[(i + 1) % 6], 3, 5);
    });
    ring.forEach((q, i) => {
      if (i === 0) {
        g.s(q[0], q[1], q[2], 0.17, 1);
        return;
      }
      g.s(q[0], q[1], q[2], 0.18, 0);
      const up = i % 2 ? 1 : -1;
      if (i === 5) {
        const c6 = [Math.cos(q[3]) * 0.82, 0.3, Math.sin(q[3]) * 0.82], o6 = [Math.cos(q[3]) * 1.12, 0.05, Math.sin(q[3]) * 1.12];
        g.l(q, c6, 3, 5);
        g.s(c6[0], c6[1], c6[2], 0.18, 0);
        g.l(c6, o6, 3, 5);
        g.s(o6[0], o6[1], o6[2], 0.15, 2);
        return;
      }
      const o = [Math.cos(q[3]) * 0.82, q[1] + up * 0.2, Math.sin(q[3]) * 0.82];
      g.l(q, o, 3, 5);
      g.s(o[0], o[1], o[2], 0.15, 2);
    });
  },
  anapath: (g) => {
    g.box([-1.05, -0.14, -0.55], [1.05, -0.09, 0.55], 0, 2);
    g.box([-0.8, -0.03, -0.45], [0.8, -0.01, 0.45], 0, 1);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) {
      const x = -0.7 + i * 0.175 + j % 2 * 0.05, z = -0.36 + j * 0.18;
      const bad = Math.hypot(x - 0.32, z - 0.05) < 0.27;
      if (bad) {
        g.s(x, -0.05, z, 0.1, 2);
        g.s(x + 0.01, 0.02, z, 0.068, 3);
      } else {
        g.s(x, -0.05, z, 0.078, 1);
        g.s(x, 0.01, z, 0.032, 3);
      }
    }
  },
  hemostase: (g) => {
    for (let i = 0; i < 52; i++) {
      const a = g.inball(0.85), d = g.inball(0.55);
      g.l(a, [a[0] + d[0], a[1] + d[1], a[2] + d[2]], 0, 1.8);
    }
    for (let i = 0; i < 26; i++) {
      const q = g.inball(0.42);
      g.s(q[0], q[1], q[2], 0.05, 1);
    }
    for (let i = 0; i < 8; i++) {
      const q = g.inball(0.75);
      g.rbc(q, 0.16, 2);
    }
  },
  viro: (g) => {
    g.shell([0, 0, 0], 0.8, 170, 0.034, 0, (q) => !(q[0] > 0 && q[1] > 0 && q[2] > 0));
    g.fib(28, 1).forEach((q) => {
      if (!(q[0] > 0 && q[1] > 0 && q[2] > 0)) {
        g.l([q[0] * 0.8, q[1] * 0.8, q[2] * 0.8], [q[0] * 1.02, q[1] * 1.02, q[2] * 1.02], 1, 2.2);
        g.s(q[0] * 1.04, q[1] * 1.04, q[2] * 1.04, 0.05, 1);
      }
    });
    const ph = 1.618, vs = [];
    [-1, 1].forEach((a) => [-1, 1].forEach((b) => {
      vs.push([0, a * 0.25, b * ph * 0.25], [a * 0.25, b * ph * 0.25, 0], [a * ph * 0.25, 0, b * 0.25]);
    }));
    vs.forEach((q) => g.s(q[0], q[1], q[2], 0.06, 2));
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.hypot(vs[i][0] - vs[j][0], vs[i][1] - vs[j][1], vs[i][2] - vs[j][2]) < 0.52) g.l(vs[i], vs[j], 2, 2.2);
    g.walk([0, 0, 0], 0.27, 46, 0.16, 3, 3);
  },
  physiopath: (g) => {
    for (let i = 0; i <= 10; i++) g.poly(g.circ([-1 + i * 0.2, 0, 0], 0.52, 26, 'x'), 0, 1.6, true);
    for (let k = 0; k < 10; k++) {
      const a = k / 10 * TAU;
      g.l([-1, Math.cos(a) * 0.52, Math.sin(a) * 0.52], [1, Math.cos(a) * 0.52, Math.sin(a) * 0.52], 0, 1);
    }
    for (let i = 0; i < 34; i++) {
      const x = (g.rnd() - 0.5) * 0.9, a = Math.PI * 1.5 + (g.rnd() - 0.5) * 1.5, h = 0.5 - g.rnd() * 0.3 * (1 - Math.abs(x) / 0.5);
      g.s(x, Math.sin(a) * h, Math.cos(a) * h, 0.085, 1);
    }
    for (let i = 0; i < 12; i++) g.rbc([-0.95 + i * 0.17, 0.12 + g.rnd() * 0.22, (g.rnd() - 0.5) * 0.4], 0.09, 2);
  },
  culture: (g) => {
    g.box([-0.98, -0.16, -0.66], [0.98, 0.16, 0.66], 0, 2.2);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const c = [-0.64 + i * 0.64, 0, -0.32 + j * 0.64];
      g.poly(g.circ([c[0], 0.16, c[2]], 0.27, 26, 'y'), 0, 2, true);
      g.poly(g.circ([c[0], -0.12, c[2]], 0.27, 26, 'y'), 0, 1, true);
      g.poly(g.circ([c[0], 0.02, c[2]], 0.26, 26, 'y'), 1, 2.2, true);
      for (let k = 0; k < 16; k++) {
        const a = g.rnd() * TAU, r = Math.sqrt(g.rnd()) * 0.23;
        g.s(c[0] + Math.cos(a) * r, -0.1, c[2] + Math.sin(a) * r, 0.03, 2);
      }
    }
  },
  adn: (g) => {
    const n = 30, A = [], Bq = [];
    for (let i = 0; i < n; i++) {
      const th = i * 0.44, y = -1 + 2 * i / (n - 1);
      A.push([Math.cos(th) * 0.42, y, Math.sin(th) * 0.42]);
      Bq.push([Math.cos(th + 2.4) * 0.42, y, Math.sin(th + 2.4) * 0.42]);
    }
    for (let i = 0; i < n; i++) {
      g.s(A[i][0], A[i][1], A[i][2], 0.06, 0);
      g.s(Bq[i][0], Bq[i][1], Bq[i][2], 0.06, 0);
      if (i) {
        g.l(A[i - 1], A[i], 0, 4);
        g.l(Bq[i - 1], Bq[i], 0, 4);
      }
      const p = g.rnd() < 0.5 ? 1 : 2;
      g.l(A[i], Bq[i], p, 4.5);
    }
  },
  plasmide: (g) => {
    [0.8, 0.72].forEach((r) => g.poly(g.circ([0, 0, 0], r, 72, 'y'), 0, 2.4, true));
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * TAU;
      g.l([Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8], [Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72], 0, 1);
    }
    [[0.3, 1.7, 1, 13], [2.75, 3.3, 2, 6], [4, 5.4, 3, 13]].forEach((s) => g.circ([0, 0, 0], 0.76, s[3], 'y', s[0], s[1]).forEach((q) => g.s(q[0], q[1], q[2], 0.07, s[2])));
  },
  bioinfo: (g) => {
    g.s(-0.95, 0, 0, 0.085, 0);
    const gr = (a, d, sy, sz) => {
      if (d === 4) {
        g.s(a[0], a[1], a[2], 0.06, 2);
        return;
      }
      [-1, 1].forEach((k) => {
        const b = [a[0] + 0.46, a[1] + k * sy, a[2] + k * sz * (d % 2 ? 1 : -1)];
        g.l(a, [a[0], b[1], b[2]], 1, 2.2);
        g.l([a[0], b[1], b[2]], b, 1, 2.2);
        if (d < 3) g.s(b[0], b[1], b[2], 0.035, 1);
        gr(b, d + 1, sy * 0.5, sz * 0.62);
      });
    };
    gr([-0.95, 0, 0], 0, 0.44, 0.34);
  },
  enzymo: (g) => {
    let n = 0;
    while (n < 74) {
      const q = g.inball(0.68);
      if (!(q[0] > 0.12 && Math.hypot(q[1], q[2]) < 0.3)) {
        g.s(q[0] - 0.15, q[1], q[2], 0.14, 0);
        n++;
      }
    }
    g.circ([0.08, 0, 0], 0.3, 7, 'x').forEach((q) => g.s(q[0], q[1], q[2], 0.1, 1));
    g.s(-0.08, 0, 0, 0.1, 1);
    [[0.3, 0, 0], [0.46, 0.08, 0.02], [0.62, 0, -0.04], [0.76, 0.1, 0.02]].forEach((q, i, a) => {
      g.s(q[0], q[1], q[2], 0.085, 2);
      if (i) g.l(a[i - 1], q, 2, 4);
    });
  },
  pharmaco: (g) => {
    for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) {
      const x = -0.95 + i * 0.19, z = -0.57 + j * 0.19;
      if (Math.hypot(x, z) < 0.3) continue;
      [-1, 1].forEach((k) => {
        g.s(x, k * 0.26, z, 0.062, 0);
        g.l([x, k * 0.2, z], [x, k * 0.04, z], 0, 1.4);
      });
    }
    for (let h = 0; h < 7; h++) {
      const a = h / 7 * TAU;
      for (let i = 0; i < 7; i++) g.s(Math.cos(a) * 0.19, -0.36 + i * 0.12, Math.sin(a) * 0.19, 0.072, 1);
      if (h) {
        const b = (h - 1) / 7 * TAU, y = h % 2 ? 0.4 : -0.4;
        g.l([Math.cos(b) * 0.19, y, Math.sin(b) * 0.19], [Math.cos(a) * 0.19, y, Math.sin(a) * 0.19], 1, 2);
      }
    }
    [[0, 0.62, 0], [0.09, 0.72, 0.04], [-0.08, 0.74, -0.03], [0.01, 0.84, 0.02]].forEach((q) => g.s(q[0], q[1], q[2], 0.075, 2));
  },
  toxico: (g) => {
    g.box([-0.98, -0.12, -0.62], [0.98, 0.06, 0.62], 3, 2.2);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) {
      const p = i < 3 ? 0 : i < 6 ? 1 : 2;
      g.s(-0.8 + i * 0.229, 0.02, -0.44 + j * 0.22, 0.085, p);
    }
  },
  bioreact: (g) => {
    [-0.8, -0.27, 0.27, 0.8].forEach((y) => g.poly(g.circ([0, y, 0], 0.56, 36, 'y'), 0, 2, true));
    for (let k = 0; k < 10; k++) {
      const a = k / 10 * TAU;
      g.l([Math.cos(a) * 0.56, -0.8, Math.sin(a) * 0.56], [Math.cos(a) * 0.56, 0.8, Math.sin(a) * 0.56], 0, 1.1);
    }
    g.l([0, 1, 0], [0, -0.55, 0], 1, 4.5);
    g.s(0, 1, 0, 0.09, 1);
    [-0.5, 0].forEach((y) => {
      for (let k = 0; k < 4; k++) {
        const a = k / 4 * TAU + (y ? 0 : 0.78);
        g.l([0, y, 0], [Math.cos(a) * 0.3, y, Math.sin(a) * 0.3], 1, 6);
      }
    });
    for (let i = 0; i < 34; i++) {
      const a = g.rnd() * TAU, r = Math.sqrt(g.rnd()) * 0.48;
      g.s(Math.cos(a) * r, -0.75 + g.rnd() * 1.05, Math.sin(a) * r, 0.025 + g.rnd() * 0.035, 2);
    }
    [[0.4, 0.15], [-0.36, -0.2]].forEach((q) => {
      g.l([q[0], 0.95, q[1]], [q[0], -0.2, q[1]], 3, 3);
      g.s(q[0], -0.2, q[1], 0.055, 3);
    });
  },
  organoide: (g) => {
    const cut = (q) => !(q[0] > 0 && q[1] > 0 && q[2] > 0);
    g.shell([0, 0, 0], 0.6, 96, 0.1, 0, cut);
    g.shell([0, 0, 0], 0.4, 60, 0.028, 1, cut);
    [[-0.62, 0.42, 0.25], [0.3, -0.7, 0.3], [-0.2, -0.3, -0.78]].forEach((c) => g.shell(c, 0.22, 24, 0.08, 2));
  },
  alveole: (g) => {
    g.l([0, 1.05, 0], [0, 0.25, 0], 2, 9);
    g.fib(8, 0.5).forEach((q) => {
      const c = [q[0], q[1] * 0.8 - 0.2, q[2]];
      g.l([0, 0.25, 0], [c[0] * 0.5, c[1] * 0.5 + 0.12, c[2] * 0.5], 2, 4);
      g.shell(c, 0.27, 34, 0.036, 0);
      const a = g.rnd() * TAU;
      [0, 1].forEach((k) => {
        const pts = g.circ([0, 0, 0], 0.3, 18, k ? 'x' : 'z').map((p) => {
          const ca = Math.cos(a), sa = Math.sin(a);
          return [c[0] + p[0] * ca - p[2] * sa, c[1] + p[1], c[2] + p[0] * sa + p[2] * ca];
        });
        g.poly(pts, 1, 1.8, true);
      });
    });
  },
  amp: (g) => {
    g.shell([0, 0, 0], 0.5, 130, 0.046, 0);
    g.s(0, 0.56, 0, 0.075, 0);
    g.shell([0, 0, 0], 0.64, 150, 0.026, 1);
    g.poly(g.circ([-0.66, 0, 0], 0.14, 16, 'x'), 2, 2.5, true);
    g.poly(g.circ([-1.35, 0, 0], 0.14, 16, 'x'), 2, 2, true);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU;
      g.l([-0.66, Math.cos(a) * 0.14, Math.sin(a) * 0.14], [-1.35, Math.cos(a) * 0.14, Math.sin(a) * 0.14], 2, 2);
    }
    g.l([1.35, 0.03, 0], [0.12, 0, 0], 3, 3);
    g.l([1.35, -0.03, 0], [0.12, 0, 0], 3, 3);
    g.s(0.2, 0, 0, 0.032, 3);
  },
  anglais: (g) => {
    for (let i = 0; i < 4; i++) {
      const y = 0.52 - i * 0.36;
      g.box([-0.75, y, -0.48], [0.75, y + 0.2, 0.48], i, 2.4);
      for (let k = 0; k < 4; k++) g.l([-0.6, y + 0.2, -0.3 + k * 0.2], [0.6 - (k === 3 ? 0.5 : 0), y + 0.2, -0.3 + k * 0.2], i, 1.5);
      g.s(-0.75, y + 0.1, 0.48, 0.07, i);
    }
  },
  communication: (g) => {
    g.s(-0.85, 0, 0, 0.22, 0);
    g.s(0.85, 0, 0, 0.22, 2);
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      g.s(-0.85 + 1.7 * t, Math.sin(t * Math.PI) * 0.5, 0, 0.055 + (i % 3 === 0 ? 0.03 : 0), 1);
    }
    const back = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      back.push([0.85 - 1.7 * t, -Math.sin(t * Math.PI) * 0.5, 0]);
    }
    for (let i = 0; i < 20; i += 2) g.l(back[i], back[i + 1], 3, 3);
    g.s(-0.62, -0.2, 0, 0.05, 3);
    g.fib(14, 0.34).forEach((q) => {
      g.l([-0.85 + q[0] * 0.75, q[1] * 0.75, q[2] * 0.75], [-0.85 + q[0], q[1], q[2]], 0, 1);
    });
  },
  qualite: (g) => {
    for (let p = 0; p < 4; p++) for (let i = 0; i < 12; i++) {
      const a = (p * 12 + i) / 48 * TAU, y = -0.35 + (p * 12 + i) / 48 * 0.6;
      g.s(Math.cos(a) * 0.75, y, Math.sin(a) * 0.75, i === 0 ? 0.1 : 0.065, p);
    }
    g.l([0, -0.6, 0], [0, 0.7, 0], 0, 1.2);
  },
  ppp: (g) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60, a = t * TAU * 1.25;
      pts.push([Math.cos(a) * (0.9 - t * 0.5), -0.8 + t * 1.6, Math.sin(a) * (0.9 - t * 0.5)]);
    }
    for (let i = 0; i < 60; i++) {
      const p = Math.min(3, Math.floor(i / 15));
      g.l(pts[i], pts[i + 1], p, 3.5);
      if (i % 3 === 0) g.l(pts[i], [pts[i][0], pts[i][1] - 0.1, pts[i][2]], p, 1);
    }
    [14, 29, 44, 60].forEach((k, p) => g.s(pts[k][0], pts[k][1], pts[k][2], 0.11, p));
  }
};

// Construit (une seule fois) le modèle d’une fiche : éléments, direction d’écartement de chaque partie, rayon.
const cache = {};
export const build = (s) => {
  if (cache[s.id]) return cache[s.id];
  const g = mk(s.id.length * 977 + s.n.length * 131 + 7);
  M[s.model](g);
  const np = s.parts.length, cen = [];
  for (let p = 0; p < np; p++) cen.push([0, 0, 0, 0]);
  g.it.forEach((o) => {
    const c = cen[o.p];
    if (o.t === 0) {
      c[0] += o.x;
      c[1] += o.y;
      c[2] += o.z;
      c[3]++;
    } else {
      c[0] += (o.a[0] + o.b[0]) / 2;
      c[1] += (o.a[1] + o.b[1]) / 2;
      c[2] += (o.a[2] + o.b[2]) / 2;
      c[3]++;
    }
  });
  const dirs = cen.map((c, p) => {
    const n = c[3] || 1;
    let v = [c[0] / n, c[1] / n, c[2] / n];
    const len = Math.hypot(v[0], v[1], v[2]);
    if (len < 0.12) {
      const a = p / np * TAU + 0.6;
      v = [Math.cos(a) * 0.7, 0.55 * (p % 2 ? 1 : -1), Math.sin(a) * 0.7];
    } else v = [v[0] / len, v[1] / len, v[2] / len];
    return v;
  });
  let ext = 0.5;
  g.it.forEach((o) => {
    if (o.t === 0) ext = Math.max(ext, Math.hypot(o.x, o.y, o.z) + o.r);
    else ext = Math.max(ext, Math.hypot(o.a[0], o.a[1], o.a[2]), Math.hypot(o.b[0], o.b[1], o.b[2]));
  });
  return cache[s.id] = { it: g.it, dirs, ext };
};
