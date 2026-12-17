// Procedural stand-in for the AI-generated footage.
// Draws the tower flight and the room interiors with plain canvas 2D, so the page
// works before real frames exist. Once frames/ and rooms/ are filled (see
// docs/CINEMATIC_SCROLL.md) this file is only used as a fallback and can be deleted.
//
// Everything is drawn in "frame space": a virtual 1600x900 frame, the same size
// as the exported video frames, so hotspots line up the same way for both.

export const FRAME = { w: 1600, h: 900 };

const FLOOR_H = 3.4;
const FLOORS = 27;
export const TOP = FLOORS * FLOOR_H; // 91.8 m
export const PH_Y = TOP - FLOOR_H; // penthouse floor level

// ---------- small math kit
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
};
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
function rng(seed) {
    return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    };
}

function makeCamera(pos, target, fov) {
    const f = norm(sub(target, pos));
    let r = cross(f, [0, 1, 0]);
    if (Math.hypot(r[0], r[1], r[2]) < 1e-4) r = [1, 0, 0];
    r = norm(r);
    const u = cross(r, f);
    const F = FRAME.h / 2 / Math.tan((fov * Math.PI) / 360);
    return { pos, f, r, u, F };
}
const toCam = (cam, p) => {
    const d = sub(p, cam.pos);
    return [dot(d, cam.r), dot(d, cam.u), dot(d, cam.f)];
};
const NEAR = 0.25;
function clipNear(pts) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const ain = a[2] >= NEAR;
        const bin = b[2] >= NEAR;
        if (ain) out.push(a);
        if (ain !== bin) {
            const t = (NEAR - a[2]) / (b[2] - a[2]);
            out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), NEAR]);
        }
    }
    return out;
}
function screenPts(cam, pts) {
    const c = clipNear(pts.map((p) => toCam(cam, p)));
    return c.map((q) => [FRAME.w / 2 + (q[0] * cam.F) / q[2], FRAME.h / 2 - (q[1] * cam.F) / q[2]]);
}
function tracePoly(ctx, s) {
    ctx.beginPath();
    s.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.closePath();
}
function drawPoly(ctx, cam, pts, color, alpha = 1) {
    const s = screenPts(cam, pts);
    if (s.length < 3) return;
    tracePoly(ctx, s);
    ctx.fillStyle = rgb(color, alpha);
    ctx.fill();
    if (alpha === 1) {
        // Same-colour hairline hides the anti-aliasing seams between faces.
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 0.6;
        ctx.stroke();
    }
}
function project(cam, p) {
    const q = toCam(cam, p);
    if (q[2] < NEAR) return null;
    return [FRAME.w / 2 + (q[0] * cam.F) / q[2], FRAME.h / 2 - (q[1] * cam.F) / q[2]];
}
function glow(ctx, cam, p, radius, color, alpha) {
    const s = project(cam, p);
    if (!s) return;
    const r = (radius * cam.F) / Math.max(1, toCam(cam, p)[2]);
    if (r < 0.5) return;
    const g = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], r);
    g.addColorStop(0, rgb(color, alpha));
    g.addColorStop(1, rgb(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(s[0] - r, s[1] - r, r * 2, r * 2);
}

// ---------- boxes (faces with normals for culling and flat shading)
function boxFaces(x0, x1, y0, y1, z0, z1) {
    const side = (n, o, ua, ulen) => {
        const p = (u, v) => [o[0] + ua[0] * u, o[1] + v, o[2] + ua[2] * u];
        return { n, o, ua, ulen, vlen: y1 - y0, pts: [p(0, 0), p(ulen, 0), p(ulen, y1 - y0), p(0, y1 - y0)], decals: [] };
    };
    return [
        { n: [0, 1, 0], top: true, pts: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], decals: [] },
        side([0, 0, 1], [x0, y0, z1], [1, 0, 0], x1 - x0),
        side([0, 0, -1], [x1, y0, z0], [-1, 0, 0], x1 - x0),
        side([1, 0, 0], [x1, y0, z1], [0, 0, -1], z1 - z0),
        side([-1, 0, 0], [x0, y0, z0], [0, 0, 1], z1 - z0),
    ];
}
function faceQuad(face, u0, u1, v0, v1, off = 0.06) {
    const { o, ua, n } = face;
    const p = (u, v) => [o[0] + ua[0] * u + n[0] * off, o[1] + v, o[2] + ua[2] * u + n[2] * off];
    return [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)];
}

const SUN = norm([-0.75, 0.42, 0.3]); // low dusk sun from the west (the sea)
const WARM = [255, 168, 112];
function shadeFace(base, n, ambient = 0.42) {
    const d = Math.max(0, dot(n, SUN));
    const c = base.map((v) => v * (ambient + (1 - ambient) * d * 0.9 + (n[1] > 0 ? 0.12 : 0)));
    return mix(c, WARM, d * 0.22);
}

function makeBox(x0, x1, y0, y1, z0, z1, color, opts = {}) {
    const faces = boxFaces(x0, x1, y0, y1, z0, z1);
    faces.forEach((f) => (f.color = shadeFace(color, f.n, opts.ambient)));
    return { faces, c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], alpha: opts.alpha ?? 1, noTop: opts.noTop };
}

function drawBox(ctx, cam, box, fogColor, fogT, alpha = box.alpha) {
    for (const f of box.faces) {
        if (f.top && box.noTop) continue;
        if (dot(f.n, sub(cam.pos, f.pts[0])) <= 0) continue; // back face
        drawPoly(ctx, cam, f.pts, fogT ? mix(f.color, fogColor, fogT) : f.color, alpha);
        for (const d of f.decals) drawPoly(ctx, cam, d.pts, fogT ? mix(d.color, fogColor, fogT * 0.7) : d.color, alpha);
    }
}

// ---------- the city
const FOG = [74, 62, 96];
const PALETTE = [
    [64, 68, 82],
    [78, 72, 80],
    [56, 62, 76],
    [88, 80, 78],
    [70, 76, 86],
];
const R = rng(20261216);
const CITY = [];
for (let gx = -7; gx <= 7; gx++) {
    for (let gz = -7; gz <= 7; gz++) {
        const bx = gx * 40;
        const bz = gz * 40;
        if ((gx === 0 && (gz === 0 || gz === 1)) || bx < -90) continue; // tower plaza + forecourt; the sea is west of x = -100
        for (let k = 0; k < 2; k++) {
            if (R() < 0.12) continue;
            const w = 7 + R() * 7;
            const d = 10 + R() * 16;
            const x0 = k ? bx + 1 + R() * (14 - w) : bx - 15 + R() * (14 - w);
            const z0 = bz - 15 + R() * (30 - d);
            const dist = Math.hypot(bx, bz);
            let h = 8 + R() * 22 + (dist > 150 ? R() * 14 : 0);
            if (R() < 0.06) h = 42 + R() * 22;
            const box = makeBox(x0, x0 + w, 0, h, z0, z0 + d, PALETTE[(R() * PALETTE.length) | 0]);
            if (dist < 130) {
                for (const f of box.faces) {
                    if (f.top) continue;
                    const cols = Math.floor(f.ulen / 3.2);
                    const floors = Math.floor(h / 3.4);
                    for (let fl = 0; fl < floors; fl++) {
                        for (let c = 0; c < cols; c++) {
                            if (R() > 0.2) continue;
                            const u0 = 0.6 + c * 3.2;
                            f.decals.push({ pts: faceQuad(f, u0, u0 + 1.8, fl * 3.4 + 1, fl * 3.4 + 2.5), color: [255, 190 + R() * 30, 120 + R() * 40] });
                        }
                    }
                }
            }
            CITY.push(box);
        }
    }
}
// Trees: a ring around the plaza and two rows along the forecourt.
for (const z of [22, 30, 38, 46, 54]) {
    for (const x of [-12, 12]) CITY.push(makeBox(x - 1, x + 1, 0.6, 4, z - 1, z + 1, [48, 70, 52]));
}
for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const x = Math.cos(a) * 13.5;
    const z = Math.sin(a) * 13.5;
    CITY.push(makeBox(x - 0.9, x + 0.9, 0.6, 3.6, z - 0.9, z + 0.9, [52, 74, 54]));
}

// ---------- the tower
const TOWER = makeBox(-10, 10, 0, TOP, -10, 10, [132, 130, 138], { noTop: true, ambient: 0.5 });
{
    const r = rng(27);
    for (const f of TOWER.faces) {
        if (f.top) continue;
        for (let fl = 0; fl < FLOORS; fl++) {
            const reflect = fl / FLOORS;
            for (let i = 0; i < 5; i++) {
                const u0 = 0.5 + i * 4;
                let color = mix([34, 44, 64], [118, 96, 128], reflect);
                if (fl === 0 || fl === FLOORS - 1) color = [255, 214, 160];
                else if (r() < 0.32) color = [255, 186 + r() * 24, 118 + r() * 34];
                f.decals.push({ pts: faceQuad(f, u0, u0 + 3, fl * FLOOR_H + (fl ? 0.45 : 0.15), fl * FLOOR_H + 3.1), color: shadeFace(color, f.n, 0.8) });
            }
        }
    }
}
const ROOF = [
    makeBox(-10, 10, TOP, TOP + 0.4, -10, 10, [104, 104, 112]),
    makeBox(-4, 4, TOP + 0.4, TOP + 2.8, -3, 3, [84, 86, 96]),
];

// ---------- the penthouse interior (floor 27), seen from above once the roof lifts
const PH = PH_Y;
const PH_FLOORS = [
    { x: [-10, 3], z: [-10, -1], c: [158, 118, 82] }, // living
    { x: [3, 10], z: [-10, -1], c: [196, 190, 180] }, // kitchen
    { x: [-10, -1], z: [-1, 10], c: [138, 102, 74] }, // suite
    { x: [-1, 4], z: [3, 10], c: [222, 218, 210] }, // bath
    { x: [-1, 4], z: [-1, 3], c: [170, 132, 96] }, // hall
    { x: [4, 10], z: [-1, 10], c: [122, 94, 68] }, // terrace
];
const WALL = [236, 232, 226];
const GLASS = [170, 204, 224];
const wall = (x0, z0, x1, z1, kind = 'wall') => {
    const t = 0.13;
    const h = kind === 'parapet' ? 1.1 : 2.9;
    const xs = x0 === x1 ? [x0 - t, x0 + t] : [x0, x1];
    const zs = z0 === z1 ? [z0 - t, z0 + t] : [z0, z1];
    return makeBox(xs[0], xs[1], PH, PH + h, zs[0], zs[1], kind === 'wall' ? WALL : GLASS, { alpha: kind === 'wall' ? 1 : 0.3, ambient: 0.75 });
};
const item = (x0, x1, h, z0, z1, c, y0 = 0) => makeBox(x0, x1, PH + y0, PH + h, z0, z1, c, { ambient: 0.75 });
const PH_BOXES = [
    // perimeter glass + columns
    wall(-10, -10, -10, 10, 'glass'), wall(-10, -10, 10, -10, 'glass'), wall(10, -10, 10, -1, 'glass'),
    wall(10, -1, 10, 10, 'parapet'), wall(-10, 10, 4, 10, 'glass'), wall(4, 10, 10, 10, 'parapet'),
    item(-10.2, -9.6, 2.9, -10.2, -9.6, WALL), item(9.6, 10.2, 2.9, -10.2, -9.6, WALL), item(-10.2, -9.6, 2.9, 9.6, 10.2, WALL),
    // interior walls (gaps are doors)
    wall(3, -10, 3, -7.5), wall(-10, -1, -5.5, -1), wall(-4, -1, -1, -1), wall(-1, -1, -0.4, -1), wall(3.4, -1, 4, -1),
    wall(4, -1, 10, -1, 'glass'), wall(-1, -1, -1, 0.5), wall(-1, 2, -1, 10), wall(-1, 3, 0.5, 3), wall(1.8, 3, 4, 3),
    wall(4, -1, 4, 3, 'glass'), wall(4, 3, 4, 10),
    item(1.6, 3.8, 2.9, 0.6, 2.8, [70, 72, 80]), // lift core
    // living
    item(-8, -3, 0.8, -4, -3, [96, 92, 88]), item(-8, -7, 0.8, -7.2, -4, [96, 92, 88]), item(-6, -4.4, 0.4, -6.6, -5, [70, 54, 44]),
    item(-1, 2.2, 0.76, -8.6, -6.6, [92, 70, 52]),
    // kitchen
    item(3.6, 9.6, 0.95, -9.7, -9.1, [52, 52, 58]), item(5, 8.5, 0.95, -6, -4.8, [240, 238, 234]),
    // suite
    item(-8.6, -5, 0.6, 3.8, 8.6, [236, 232, 226]), item(-8.6, -5, 0.65, 3.8, 6.2, [176, 146, 116]), item(-9.7, -9.1, 2.2, 0, 3, [120, 94, 72]),
    // bath
    item(2.1, 3.7, 0.55, 6.4, 9.6, [248, 246, 242]), item(-0.8, -0.1, 0.9, 4.2, 6.2, [64, 64, 70]),
    // terrace loungers
    item(4.8, 5.6, 0.4, 1.5, 3.6, [236, 232, 226]), item(4.8, 5.6, 0.4, 4.4, 6.5, [236, 232, 226]),
];
const PH_LIGHTS = [
    [-4, PH + 2.6, -6], [6.5, PH + 2.6, -5.5], [-5.5, PH + 2.6, 4.5], [1.5, PH + 2.6, 6.5], [1, PH + 2.6, 1],
];

// ---------- camera path for the rise (Catmull-Rom through key shots)
const KEYS = [
    { pos: [9, 1.8, 44], tgt: [0, 30, 0], fov: 62 }, // forecourt, looking up
    { pos: [60, 42, 74], tgt: [0, 34, 0], fov: 52 }, // pull back and up
    { pos: [88, 62, 18], tgt: [0, 58, 0], fov: 50 }, // orbit to the sea side
    { pos: [34, 108, 22], tgt: [0, 86, 0], fov: 50 }, // crest the crown
    { pos: [0, 121, 7], tgt: [0, PH_Y, 0], fov: 50 }, // over the penthouse
];
const cr = (p0, p1, p2, p3, t) =>
    0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
const crVec = (a, b, c, d, t) => [0, 1, 2].map((i) => cr(a[i], b[i], c[i], d[i], t));
function cameraAt(q) {
    const n = KEYS.length - 1;
    const x = clamp(q) * n;
    const i = Math.min(n - 1, Math.floor(x));
    const t = smooth(x - i) * 0.35 + (x - i) * 0.65; // slight ease at each key
    const k = (j) => KEYS[clamp(j, 0, n)];
    return makeCamera(
        crVec(k(i - 1).pos, k(i).pos, k(i + 1).pos, k(i + 2).pos, t),
        crVec(k(i - 1).tgt, k(i).tgt, k(i + 1).tgt, k(i + 2).tgt, t),
        lerp(k(i).fov, k(i + 1).fov, t),
    );
}

// Scroll progress -> camera progress. The last 10% holds on the plan.
const PATH_END = 0.9;
export const ROOF_FADE = [0.8, 0.9];
const FINAL_CAM = cameraAt(1);

/** Frame-space position of a world point in the final (floor plan) shot. */
export function projectPlan(p) {
    return project(FINAL_CAM, p);
}

function horizonY(cam) {
    const d = norm([cam.f[0], 0, cam.f[2]]);
    const z = dot(d, cam.f);
    if (z < 0.05) return -4000;
    return FRAME.h / 2 - (dot(d, cam.u) * cam.F) / z;
}

function drawSky(ctx, cam) {
    const hy = horizonY(cam);
    const g = ctx.createLinearGradient(0, hy - 900, 0, hy + 40);
    g.addColorStop(0, '#0d1228');
    g.addColorStop(0.55, '#3b2f5a');
    g.addColorStop(0.85, '#c06a6e');
    g.addColorStop(1, '#f2a26c');
    ctx.fillStyle = g;
    ctx.fillRect(-FRAME.w, -FRAME.h * 2, FRAME.w * 3, FRAME.h * 5);
    return hy;
}

/** Draws the tower flight at scroll progress p (0..1). */
export function drawRise(ctx, p) {
    const cam = cameraAt(p / PATH_END);
    const hy = drawSky(ctx, cam);

    // Sea, land, roads, plaza. All lie flat, so a fixed order is enough.
    drawPoly(ctx, cam, [[-4000, 0, -4000], [-100, 0, -4000], [-100, 0, 4000], [-4000, 0, 4000]], [44, 52, 82]);
    drawPoly(ctx, cam, [[-100, 0, -4000], [4000, 0, -4000], [4000, 0, 4000], [-100, 0, 4000]], [40, 40, 50]);
    for (let i = -7; i <= 7; i++) {
        const r = i * 40 + 20;
        if (r > -100) drawPoly(ctx, cam, [[r - 4, 0, -300], [r + 4, 0, -300], [r + 4, 0, 300], [r - 4, 0, 300]], [26, 26, 33]);
        drawPoly(ctx, cam, [[-100, 0, r - 4], [300, 0, r - 4], [300, 0, r + 4], [-100, 0, r + 4]], [26, 26, 33]);
    }
    drawPoly(ctx, cam, [[-16, 0, -16], [16, 0, -16], [16, 0, 16], [-16, 0, 16]], [92, 88, 94]);
    drawPoly(ctx, cam, [[-5, 0.01, 16], [5, 0.01, 16], [5, 0.01, 56], [-5, 0.01, 56]], [74, 70, 76]); // forecourt walk

    // Haze where land meets sky.
    if (hy > -1000 && hy < FRAME.h + 1000) {
        const g = ctx.createLinearGradient(0, hy - 60, 0, hy + 160);
        g.addColorStop(0, rgb(FOG, 0));
        g.addColorStop(0.35, rgb([200, 130, 120], 0.55));
        g.addColorStop(1, rgb(FOG, 0));
        ctx.fillStyle = g;
        ctx.fillRect(-FRAME.w, hy - 60, FRAME.w * 3, 220);
    }

    // Buildings back to front (box centres are a good enough painter's order here).
    const roofAlpha = 1 - smooth(clamp((p - ROOF_FADE[0]) / (ROOF_FADE[1] - ROOF_FADE[0])));
    const list = CITY.map((b) => ({ b, d: Math.hypot(...sub(b.c, cam.pos)) }));
    list.push({ b: TOWER, d: Math.hypot(...sub(TOWER.c, cam.pos)), tower: true });
    list.sort((a, b) => b.d - a.d);
    for (const { b, d, tower } of list) {
        if (toCam(cam, b.c)[2] < -40) continue; // well behind the camera
        drawBox(ctx, cam, b, FOG, clamp((d - 90) / 650) * 0.85);
        if (tower) drawCrown(ctx, cam, roofAlpha);
    }
}

function drawCrown(ctx, cam, roofAlpha) {
    if (cam.pos[1] > TOP && roofAlpha < 1) {
        drawPoly(ctx, cam, [[-10, PH, -10], [10, PH, -10], [10, PH, 10], [-10, PH, 10]], [120, 110, 100]);
        for (const r of PH_FLOORS) {
            drawPoly(ctx, cam, [[r.x[0], PH + 0.02, r.z[0]], [r.x[1], PH + 0.02, r.z[0]], [r.x[1], PH + 0.02, r.z[1]], [r.x[0], PH + 0.02, r.z[1]]], r.c);
        }
        drawPoly(ctx, cam, [[6, PH + 0.04, 1.5], [9.4, PH + 0.04, 1.5], [9.4, PH + 0.04, 9.2], [6, PH + 0.04, 9.2]], [72, 164, 196]); // pool
        drawPoly(ctx, cam, [[-7.4, PH + 0.03, -7.4], [-2.4, PH + 0.03, -7.4], [-2.4, PH + 0.03, -2.4], [-7.4, PH + 0.03, -2.4]], [196, 184, 166]); // rug
        const sorted = PH_BOXES.map((b) => ({ b, d: Math.hypot(...sub(b.c, cam.pos)) })).sort((a, b) => b.d - a.d);
        for (const { b } of sorted) drawBox(ctx, cam, b, FOG, 0);
        ctx.globalCompositeOperation = 'lighter';
        for (const l of PH_LIGHTS) glow(ctx, cam, l, 4.5, [255, 190, 120], 0.16 * (1 - roofAlpha));
        ctx.globalCompositeOperation = 'source-over';
    }
    if (roofAlpha > 0) for (const b of ROOF) drawBox(ctx, cam, b, FOG, 0, roofAlpha);
}

// ======================================================================
// Room interiors: one-point views from inside the penthouse.
// ======================================================================

const ROOM_SPECS = {
    living: {
        W: 9, D: 7.5, floor: [160, 120, 84], walls: [228, 222, 212],
        rug: [-3.6, 1.4, -6.3, -3.0, [196, 184, 166]],
        items: [
            [-3.2, 0.8, 0, 0.42, -4.4, -3.5, [104, 98, 92]], [-3.2, 0.8, 0, 0.86, -3.5, -3.15, [96, 90, 86]],
            [-2.1, -0.3, 0, 0.38, -5.8, -5.0, [72, 56, 46]], [1.9, 2.8, 0, 0.72, -5.7, -4.8, [150, 120, 96]],
            [3.95, 4.5, 0, 2.3, -6.8, -4.4, [118, 92, 70]], [-4.3, -4.2, 0, 1.6, -6.6, -6.5, [40, 40, 44]],
        ],
        lamps: [[-4.25, 1.7, -6.55, 0.9]],
    },
    kitchen: {
        W: 7, D: 8, floor: [198, 192, 182], walls: [234, 230, 224],
        items: [
            [-3.5, -2.85, 0, 0.92, -7.6, -1.2, [46, 46, 52]], [-3.5, -3.1, 1.5, 2.3, -7.6, -1.2, [52, 52, 58]],
            [-0.8, 1.6, 0, 0.92, -4.9, -3.6, [242, 240, 236]], [-0.6, -0.2, 0, 0.7, -3.4, -3.0, [70, 60, 52]],
            [0.6, 1.0, 0, 0.7, -3.4, -3.0, [70, 60, 52]], [3.0, 3.5, 0, 2.4, -7.6, -5.2, [212, 206, 198]],
        ],
        lamps: [[-0.2, 2.1, -4.25, 0.7], [1.0, 2.1, -4.25, 0.7]],
    },
    suite: {
        W: 8, D: 7, floor: [136, 100, 74], walls: [216, 208, 200],
        rug: [0.8, 4.0, -5.8, -2.0, [176, 160, 146]],
        items: [
            [3.82, 4.0, 0, 1.25, -5.3, -2.7, [120, 92, 70]], [1.6, 3.82, 0, 0.5, -5.1, -2.9, [238, 234, 228]],
            [1.6, 3.2, 0.5, 0.57, -5.1, -2.9, [178, 146, 116]], [3.3, 3.82, 0, 0.55, -5.9, -5.35, [98, 76, 58]],
            [3.3, 3.82, 0, 0.55, -2.65, -2.1, [98, 76, 58]], [-3.95, -3.4, 0, 2.3, -6.4, -3.6, [128, 100, 78]],
        ],
        lamps: [[3.55, 0.95, -5.6, 0.55], [3.55, 0.95, -2.4, 0.55]],
    },
    bath: {
        W: 5.5, D: 6, floor: [222, 218, 212], walls: [206, 200, 194],
        items: [
            [-1.6, 0.4, 0, 0.56, -5.75, -4.9, [246, 244, 240]], [2.25, 2.75, 0.78, 0.95, -3.7, -1.4, [62, 62, 68]],
            [2.25, 2.75, 0, 0.78, -3.6, -1.5, [128, 104, 84]], [-2.75, -2.2, 0, 1.0, -2.0, -1.5, [64, 96, 70]],
        ],
        mirror: [2.73, -3.6, -1.5, 1.15, 2.2],
        lamps: [[2.6, 2.3, -2.55, 0.6]],
    },
    terrace: {
        W: 9, D: 8, floor: [124, 96, 70], walls: null, open: true,
        pool: [-1.0, 3.6, -7.2, -2.6],
        items: [
            [-3.6, -2.8, 0, 0.4, -6.4, -4.4, [238, 234, 228]], [-2.4, -1.6, 0, 0.4, -6.4, -4.4, [238, 234, 228]],
            [-4.5, -4.3, 0, 3.2, -8, 0.5, [40, 48, 62]], [3.2, 4.2, 0, 0.9, -1.4, -0.6, [70, 96, 72]],
        ],
        lamps: [[-3.2, 0.5, -7.6, 0.5], [4.2, 0.5, -7.6, 0.5]],
    },
    // Rooms for the other homes in the tower (residences.js): smaller, same style.
    'home-living': {
        W: 7, D: 6, floor: [150, 112, 80], walls: [224, 218, 208],
        rug: [-3.2, -0.6, -5.8, -3.8, [190, 178, 160]],
        items: [
            [-3.1, -0.9, 0, 0.42, -4.6, -3.9, [104, 98, 92]], [-3.1, -0.9, 0, 0.86, -3.9, -3.6, [96, 90, 86]],
            [-2.6, -1.5, 0, 0.38, -5.5, -5.0, [72, 56, 46]], [2.9, 3.5, 0, 0.92, -5.8, -3.4, [46, 46, 52]],
            [3.1, 3.5, 1.5, 2.3, -5.8, -3.4, [52, 52, 58]], [0.6, 1.8, 0, 0.75, -4.7, -3.9, [150, 120, 96]],
            [-3.45, -3.35, 0, 1.5, -5.6, -5.5, [40, 40, 44]],
        ],
        lamps: [[-3.4, 1.6, -5.55, 0.8], [1.2, 2.1, -4.3, 0.6]],
    },
    'home-bedroom': {
        W: 4.6, D: 4.8, floor: [136, 102, 76], walls: [214, 206, 198],
        rug: [-0.6, 1.0, -4.2, -1.4, [176, 160, 146]],
        items: [
            [2.15, 2.3, 0, 1.2, -3.6, -1.6, [120, 92, 70]], [0.4, 2.15, 0, 0.5, -3.5, -1.7, [238, 234, 228]],
            [0.4, 1.6, 0.5, 0.57, -3.5, -1.7, [170, 140, 112]], [1.7, 2.15, 0, 0.5, -4.1, -3.65, [98, 76, 58]],
            [1.7, 2.15, 0, 0.5, -1.55, -1.1, [98, 76, 58]], [-2.3, -1.75, 0, 2.3, -4.4, -2.2, [128, 100, 78]],
        ],
        lamps: [[1.92, 0.9, -3.9, 0.5]],
    },
    'home-bath': {
        W: 3.2, D: 3.8, floor: [222, 218, 212], walls: [206, 200, 194],
        items: [
            [-1.5, 0.2, 0, 0.56, -3.7, -2.95, [246, 244, 240]], [1.15, 1.6, 0.78, 0.95, -2.8, -1.2, [62, 62, 68]],
            [1.15, 1.6, 0, 0.78, -2.7, -1.3, [128, 104, 84]], [-1.6, -1.2, 0, 0.9, -1.4, -1.0, [64, 96, 70]],
        ],
        mirror: [1.58, -2.7, -1.3, 1.15, 2.1],
        lamps: [[1.45, 2.2, -2.0, 0.5]],
    },
    'home-balcony': {
        W: 5, D: 2.4, floor: [124, 104, 84], walls: null, open: true,
        items: [
            [-1.6, -1.0, 0, 0.45, -1.9, -1.3, [60, 60, 66]], [0.4, 1.0, 0, 0.45, -1.9, -1.3, [60, 60, 66]],
            [-0.6, 0.0, 0, 0.5, -1.8, -1.4, [150, 120, 96]], [1.8, 2.3, 0, 0.9, -2.2, -1.7, [70, 96, 72]],
        ],
        lamps: [[-2.3, 0.4, -2.3, 0.4]],
    },
};
export const ROOM_IDS = Object.keys(ROOM_SPECS);

// The window view. view.sea = west over the sound (the sunset), otherwise east over the
// city; view.height = metres above the street, so low floors look into the neighbours.
function drawView(ctx, hy, seed, view = {}) {
    if (view.sea === false) drawCityView(ctx, hy, seed);
    else drawSeaView(ctx, hy, seed);
    // The sea side is open water past the promenade, so only the lowest floors see buildings there.
    const sea = view.sea !== false;
    const limit = sea ? 26 : 48;
    const block = clamp((limit - (view.height ?? 92)) / limit) * (sea ? 170 : 330);
    if (block > 0) drawNeighbours(ctx, hy, seed + 3, block, sea ? 0.55 : 0);
}

function drawNeighbours(ctx, hy, seed, rise, gaps) {
    const r = rng(seed);
    for (let x = -FRAME.w; x < FRAME.w * 2; ) {
        const w = 90 + r() * 170;
        if (r() < gaps) {
            x += w;
            continue;
        }
        const top = hy - rise * (0.35 + r() * 0.65);
        ctx.fillStyle = rgb([34 + r() * 10, 32 + r() * 8, 50 + r() * 10]);
        ctx.fillRect(x, top, w - 8, 2000);
        for (let wy = top + 14; wy < hy + 500; wy += 26) {
            for (let wx = x + 10; wx < x + w - 24; wx += 22) {
                if (r() < 0.22) {
                    ctx.fillStyle = `rgba(255,${190 + r() * 30},${120 + r() * 40},0.85)`;
                    ctx.fillRect(wx, wy, 9, 12);
                }
            }
        }
        x += w;
    }
}

function drawCityView(ctx, hy, seed) {
    const g = ctx.createLinearGradient(0, hy - 520, 0, hy);
    g.addColorStop(0, '#0f1430');
    g.addColorStop(0.6, '#2c2a52');
    g.addColorStop(1, '#6a4a6e');
    ctx.fillStyle = g;
    ctx.fillRect(-FRAME.w, hy - 3000, FRAME.w * 3, 3000);
    ctx.fillStyle = '#1b1a2c';
    ctx.fillRect(-FRAME.w, hy, FRAME.w * 3, 3000);
    // Far skyline and a carpet of lit windows and street lights.
    const r = rng(seed);
    for (let x = -FRAME.w; x < FRAME.w * 2; x += 10 + r() * 26) {
        ctx.fillStyle = '#26243c';
        ctx.fillRect(x, hy - 6 - r() * 34, 8 + r() * 20, 46);
    }
    for (let i = 0; i < 900; i++) {
        const y = hy + Math.pow(r(), 1.6) * 420;
        ctx.fillStyle = `rgba(255,${180 + r() * 50},${110 + r() * 60},${0.35 + r() * 0.5})`;
        ctx.fillRect(-FRAME.w + r() * FRAME.w * 3, y, 2 + (y - hy) / 90, 2 + (y - hy) / 140);
    }
}

function drawSeaView(ctx, hy, seed) {
    const g = ctx.createLinearGradient(0, hy - 520, 0, hy);
    g.addColorStop(0, '#1a1f45');
    g.addColorStop(0.5, '#6c4a78');
    g.addColorStop(0.85, '#e08a7a');
    g.addColorStop(1, '#ffc08a');
    ctx.fillStyle = g;
    ctx.fillRect(-FRAME.w, hy - 3000, FRAME.w * 3, 3000);
    const sea = ctx.createLinearGradient(0, hy, 0, hy + 400);
    sea.addColorStop(0, '#5b5274');
    sea.addColorStop(1, '#1c2238');
    ctx.fillStyle = sea;
    ctx.fillRect(-FRAME.w, hy, FRAME.w * 3, 3000);
    // Sun, its reflection, the far coast and the bridge.
    const sun = ctx.createRadialGradient(980, hy - 26, 0, 980, hy - 26, 140);
    sun.addColorStop(0, 'rgba(255,236,200,1)');
    sun.addColorStop(0.12, 'rgba(255,214,160,0.95)');
    sun.addColorStop(1, 'rgba(255,170,120,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(840, hy - 170, 280, 170);
    ctx.fillStyle = 'rgba(255,200,150,0.35)';
    for (let i = 0; i < 9; i++) ctx.fillRect(950 - i * 3, hy + 6 + i * 14, 60 + i * 6, 3);
    const r = rng(seed);
    ctx.fillStyle = '#3a3150';
    for (let x = 1100; x < 1900; x += 8 + r() * 18) ctx.fillRect(x, hy - 4 - r() * 18, 6 + r() * 12, 24);
    ctx.fillRect(-200, hy - 5, 1000, 3);
    for (const px of [180, 520]) ctx.fillRect(px, hy - 46, 4, 44);
    ctx.strokeStyle = '#3a3150';
    ctx.lineWidth = 1;
    for (const px of [180, 520]) {
        for (let k = 1; k <= 4; k++) {
            ctx.beginPath();
            ctx.moveTo(px + 2, hy - 44 + k * 6);
            ctx.lineTo(px + 2 - k * 40, hy - 4);
            ctx.moveTo(px + 2, hy - 44 + k * 6);
            ctx.lineTo(px + 2 + k * 40, hy - 4);
            ctx.stroke();
        }
    }
}

const ROOM_LIGHT = norm([0.25, 0.55, -1]); // daylight from the window wall
function roomShade(c, n) {
    // Dusk: rooms sit darker than the sky so the window and the lamps carry the light.
    const d = Math.max(0, dot(n, ROOM_LIGHT));
    return mix(c.map((v) => v * (0.4 + 0.32 * d)), [96, 62, 52], 0.12);
}

/** Draws room `id`. sway (-1..1) pans the camera a little for life; view: see drawView. */
export function drawRoom(ctx, id, sway = 0, view) {
    const S = ROOM_SPECS[id];
    const { W, D } = S;
    const H = 3;
    const cam = makeCamera([sway * 0.5, 1.5, -0.2], [sway * 0.15, 1.38, -D], 68);
    const hy = horizonY(cam);
    const q = (x0, x1, y, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];

    if (S.open) {
        drawView(ctx, hy, 5, view);
    } else {
        ctx.fillStyle = rgb(S.walls);
        ctx.fillRect(-FRAME.w, -FRAME.h, FRAME.w * 3, FRAME.h * 3);
        drawPoly(ctx, cam, q(-W / 2, W / 2, H, -D, 1), roomShade(mix(S.walls, [255, 255, 255], 0.3), [0, -1, 0])); // ceiling
        drawPoly(ctx, cam, [[-W / 2, 0, 1], [-W / 2, 0, -D], [-W / 2, H, -D], [-W / 2, H, 1]], roomShade(S.walls, [1, 0, 0]));
        drawPoly(ctx, cam, [[W / 2, 0, -D], [W / 2, 0, 1], [W / 2, H, 1], [W / 2, H, -D]], roomShade(S.walls, [-1, 0, 0]));
        drawPoly(ctx, cam, [[-W / 2, 0, -D], [W / 2, 0, -D], [W / 2, H, -D], [-W / 2, H, -D]], roomShade(S.walls, [0, 0, 1]));
        // Floor-to-ceiling window in the back wall.
        const win = screenPts(cam, [[-W / 2 + 0.3, 0.12, -D + 0.01], [W / 2 - 0.3, 0.12, -D + 0.01], [W / 2 - 0.3, H - 0.15, -D + 0.01], [-W / 2 + 0.3, H - 0.15, -D + 0.01]]);
        ctx.save();
        tracePoly(ctx, win);
        ctx.clip();
        drawView(ctx, hy, 9 + W, view);
        ctx.restore();
        for (let x = -W / 2 + 0.3; x <= W / 2 - 0.2; x += (W - 0.6) / Math.round((W - 0.6) / 1.6)) {
            drawPoly(ctx, cam, [[x - 0.04, 0.12, -D + 0.02], [x + 0.04, 0.12, -D + 0.02], [x + 0.04, H - 0.15, -D + 0.02], [x - 0.04, H - 0.15, -D + 0.02]], [52, 50, 54]);
        }
    }

    const floorPts = q(-W / 2, W / 2, 0, -D, 1);
    drawPoly(ctx, cam, floorPts, roomShade(S.floor, [0, 1, 0]));
    // Sunset light spilling onto the floor (clipped to the floor).
    const spill = project(cam, [0, 0, -D + 1.2]);
    if (spill) {
        ctx.save();
        tracePoly(ctx, screenPts(cam, floorPts));
        ctx.clip();
        const g = ctx.createRadialGradient(spill[0], spill[1], 0, spill[0], spill[1], 760);
        g.addColorStop(0, 'rgba(255,190,140,0.34)');
        g.addColorStop(1, 'rgba(255,190,140,0)');
        ctx.fillStyle = g;
        ctx.fillRect(spill[0] - 760, spill[1] - 760, 1520, 1520);
        ctx.restore();
    }
    if (S.rug) drawPoly(ctx, cam, q(S.rug[0], S.rug[1], 0.01, S.rug[2], S.rug[3]), roomShade(S.rug[4], [0, 1, 0]));
    if (S.pool) {
        drawPoly(ctx, cam, q(S.pool[0], S.pool[1], 0.02, S.pool[2], S.pool[3]), [66, 150, 186]);
        drawPoly(ctx, cam, q(S.pool[0] + 0.2, S.pool[1] - 0.2, 0.03, S.pool[2] + 0.2, S.pool[2] + 1.2), [150, 200, 214], 0.5);
    }
    if (S.open) {
        drawPoly(ctx, cam, [[-W / 2, 0, -D], [W / 2, 0, -D], [W / 2, 1.1, -D], [-W / 2, 1.1, -D]], GLASS, 0.22);
        drawPoly(ctx, cam, [[-W / 2, 1.08, -D], [W / 2, 1.08, -D], [W / 2, 1.12, -D], [-W / 2, 1.12, -D]], [60, 60, 66]);
    }
    if (S.mirror) {
        const [x, z0, z1, y0, y1] = S.mirror;
        drawPoly(ctx, cam, [[x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1]], [176, 186, 196]);
    }
    const boxes = S.items.map(([x0, x1, y0, y1, z0, z1, c]) => {
        const b = makeBox(x0, x1, y0, y1, z0, z1, c);
        b.faces.forEach((f) => (f.color = roomShade(c, f.n)));
        return b;
    });
    boxes.sort((a, b) => Math.hypot(...sub(b.c, cam.pos)) - Math.hypot(...sub(a.c, cam.pos)));
    for (const b of boxes) drawBox(ctx, cam, b, FOG, 0);
    ctx.globalCompositeOperation = 'lighter';
    for (const [x, y, z, r] of S.lamps || []) {
        glow(ctx, cam, [x, y, z], r, [255, 190, 120], 0.55);
        glow(ctx, cam, [x, y, z], r * 0.18, [255, 240, 210], 0.9);
    }
    ctx.globalCompositeOperation = 'source-over';
    // Soft vignette.
    const v = ctx.createRadialGradient(FRAME.w / 2, FRAME.h / 2, FRAME.h * 0.35, FRAME.w / 2, FRAME.h / 2, FRAME.w * 0.75);
    v.addColorStop(0, 'rgba(10,8,16,0)');
    v.addColorStop(1, 'rgba(10,8,16,0.45)');
    ctx.fillStyle = v;
    ctx.fillRect(-FRAME.w, -FRAME.h, FRAME.w * 3, FRAME.h * 3);
}
