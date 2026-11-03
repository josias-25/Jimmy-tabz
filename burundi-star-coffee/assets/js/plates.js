/* Burundi Star Coffee — art plates
   Every image slot on the site is a <div class="plate" data-art="..."> that paints an original,
   rights-clean artwork on canvas. Add data-photo="assets/photos/file.jpg" to any plate and the
   photograph replaces the artwork (the artwork stays as the loading/fallback layer). */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var C = {
    ink: "#120d0a", char: "#1b1511", espresso: "#2b1b12", roast: "#3d2618", bronze: "#b48d57",
    bronzeHi: "#d6b27c", cream: "#ece2d0", ivory: "#f7f1e6", cherry: "#9c3326", leaf: "#3e4a2c"
  };

  function rng(seed) {
    var a = seed >>> 0 || 1;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function grad(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function radial(ctx, x, y, r0, r1, stops) {
    var g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function grain(ctx, w, h, r, amount) {
    var n = Math.floor((w * h) / 90);
    ctx.save();
    for (var i = 0; i < n; i++) {
      ctx.fillStyle = r() > 0.5 ? "rgba(255,240,220," + amount + ")" : "rgba(0,0,0," + amount * 1.6 + ")";
      ctx.fillRect(r() * w, r() * h, 1, 1);
    }
    ctx.restore();
  }
  function vignette(ctx, w, h, strength) {
    ctx.fillStyle = radial(ctx, w / 2, h / 2, Math.min(w, h) * 0.3, Math.max(w, h) * 0.8, [[0, "rgba(0,0,0,0)"], [1, "rgba(8,5,3," + strength + ")"]]);
    ctx.fillRect(0, 0, w, h);
  }

  /* ---- highlands at first light: layered ridges with terraces & mist ---- */
  function ridges(ctx, w, h, r, o) {
    var t = o.t || 0, mx = o.mx || 0, my = o.my || 0;
    ctx.fillStyle = grad(ctx, 0, 0, 0, h, [[0, "#1a110c"], [0.42, "#4a2e1c"], [0.62, "#9a6a3e"], [0.75, "#3a2416"], [1, C.ink]]);
    ctx.fillRect(0, 0, w, h);
    var sx = w * 0.7 + mx * 10, sy = h * 0.5 + my * 6;
    ctx.fillStyle = radial(ctx, sx, sy, 0, h * 0.75, [[0, "rgba(246,214,160,0.75)"], [0.12, "rgba(226,170,104,0.42)"], [0.45, "rgba(150,90,50,0.12)"], [1, "rgba(0,0,0,0)"]]);
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,232,190,0.9)";
    ctx.beginPath(); ctx.arc(sx, sy, Math.max(10, h * 0.035), 0, Math.PI * 2); ctx.fill();

    var layers = 6;
    var phases = []; for (var p = 0; p < layers * 4; p++) phases.push(r() * Math.PI * 2);
    for (var L = 0; L < layers; L++) {
      var depth = L / (layers - 1);
      var base = h * (0.5 + depth * 0.36);
      var amp = h * (0.05 + depth * 0.08);
      var shift = (mx * (6 + depth * 34)) + t * (2 + depth * 6);
      var tone = Math.round(150 - depth * 132);
      var col = "rgb(" + Math.round(tone * 0.95 + 18) + "," + Math.round(tone * 0.62 + 12) + "," + Math.round(tone * 0.42 + 9) + ")";
      ctx.beginPath(); ctx.moveTo(0, h);
      var pts = [];
      for (var x = -20; x <= w + 20; x += 6) {
        var u = (x + shift - w / 2) / Math.max(w, 1100) + 0.5;
        var y = base
          - Math.sin(u * (2.2 + L * 0.7) * Math.PI + phases[L * 4]) * amp
          - Math.sin(u * (5.1 + L) * Math.PI + phases[L * 4 + 1]) * amp * 0.35
          - Math.sin(u * 13 * Math.PI + phases[L * 4 + 2]) * amp * 0.06
          + my * depth * 8;
        pts.push([x, y]); ctx.lineTo(x, y);
      }
      ctx.lineTo(w + 20, h); ctx.closePath();
      ctx.fillStyle = col; ctx.fill();
      // terraces of coffee rows on the middle ridges
      if (L >= 2 && L <= 4) {
        ctx.save(); ctx.clip();
        ctx.strokeStyle = "rgba(20,12,8," + (0.18 + depth * 0.12) + ")"; ctx.lineWidth = 1;
        for (var k = 1; k < 9; k++) {
          ctx.beginPath();
          for (var i = 0; i < pts.length; i++) { var q = pts[i]; var yy = q[1] + k * (h * 0.012 + depth * 6) + Math.sin(i * 0.3 + k) * 1.2; i ? ctx.lineTo(q[0], yy) : ctx.moveTo(q[0], yy); }
          ctx.stroke();
        }
        ctx.restore();
      }
      // mist between layers
      var my2 = base - amp * 0.2;
      ctx.fillStyle = grad(ctx, 0, my2 - h * 0.06, 0, my2 + h * 0.08, [[0, "rgba(220,170,120,0)"], [0.5, "rgba(214,170,120," + (0.12 - depth * 0.1) + ")"], [1, "rgba(220,170,120,0)"]]);
      ctx.fillRect(0, my2 - h * 0.06, w, h * 0.14);
    }
    grain(ctx, w, h, rng(7), 0.035);
  }

  /* ---- coffee beans scattered on a dark surface ---- */
  function bean(ctx, x, y, s, a, r, light) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath(); ctx.ellipse(s * 0.12, s * 0.16, s * 0.62, s * 0.44, 0, 0, Math.PI * 2); ctx.fill();
    var base = light ? ["#8a5a35", "#5c3a22", "#3a2414"] : ["#6a4128", "#41271a", "#24150d"];
    ctx.fillStyle = radial(ctx, -s * 0.2, -s * 0.15, s * 0.05, s * 0.75, [[0, base[0]], [0.55, base[1]], [1, base[2]]]);
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.6, s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(15,8,4,0.85)"; ctx.lineWidth = Math.max(1, s * 0.06); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-s * 0.5, s * 0.02);
    ctx.bezierCurveTo(-s * 0.15, -s * 0.16, s * 0.15, s * 0.18, s * 0.5, -s * 0.02); ctx.stroke();
    ctx.fillStyle = "rgba(255,225,190,0.14)";
    ctx.beginPath(); ctx.ellipse(-s * 0.18, -s * 0.2, s * 0.22, s * 0.08, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function beans(ctx, w, h, r, o) {
    ctx.fillStyle = radial(ctx, w * 0.45, h * 0.4, 0, Math.max(w, h), [[0, "#3a2416"], [1, C.ink]]);
    ctx.fillRect(0, 0, w, h);
    var s = Math.max(16, Math.min(w, h) * (o.scale || 0.07));
    var cols = Math.ceil(w / (s * 1.05)) + 1, rows = Math.ceil(h / (s * 0.85)) + 1;
    for (var j = -1; j < rows; j++) for (var i = -1; i < cols; i++) {
      if (o.sparse && r() < 0.55) continue;
      bean(ctx, i * s * 1.05 + r() * s * 0.5, j * s * 0.85 + r() * s * 0.4, s * (0.85 + r() * 0.3), r() * Math.PI, r, r() > 0.8);
    }
    vignette(ctx, w, h, 0.7); grain(ctx, w, h, r, 0.03);
  }

  /* ---- top-down cup with latte art ---- */
  function cup(ctx, w, h, r, o) {
    var light = o.ground === "light";
    ctx.fillStyle = light ? grad(ctx, 0, 0, w, h, [[0, "#efe5d3"], [1, "#d9c9ad"]]) : grad(ctx, 0, 0, w, h, [[0, "#2e1e14"], [1, "#140e0a"]]);
    ctx.fillRect(0, 0, w, h);
    if (!light) { ctx.strokeStyle = "rgba(255,220,180,0.035)"; for (var g = 0; g < h; g += 7) { ctx.beginPath(); ctx.moveTo(0, g + r() * 3); ctx.bezierCurveTo(w * 0.3, g + r() * 8, w * 0.7, g - r() * 8, w, g + r() * 3); ctx.stroke(); } }
    var cx = w * (o.cx || 0.5), cy = h * (o.cy || 0.52), R = Math.min(w, h) * (o.size || 0.3);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(cx + R * 0.12, cy + R * 0.16, R * 1.55, R * 1.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = radial(ctx, cx - R * 0.3, cy - R * 0.3, R * 0.2, R * 1.6, [[0, "#faf6ee"], [1, "#d8cdbb"]]);
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(120,90,60,0.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, Math.PI * 2); ctx.stroke();
    // handle
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.handle || 0.5);
    ctx.fillStyle = "#e9e1d3"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(R * 0.9, -R * 0.16, R * 0.62, R * 0.32, R * 0.16) : ctx.rect(R * 0.9, -R * 0.16, R * 0.62, R * 0.32); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.arc(cx + R * 0.05, cy + R * 0.07, R * 1.02, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = radial(ctx, cx - R * 0.3, cy - R * 0.35, R * 0.1, R * 1.1, [[0, "#ffffff"], [1, "#e2d8c8"]]);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    var lr = R * 0.86;
    ctx.fillStyle = radial(ctx, cx, cy, lr * 0.1, lr, [[0, "#b9844f"], [0.65, "#8a5530"], [1, "#4e2c17"]]);
    ctx.beginPath(); ctx.arc(cx, cy, lr, 0, Math.PI * 2); ctx.fill();
    if (o.art !== "none") {
      // rosetta: stacked hearts pulled through
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, lr * 0.98, 0, Math.PI * 2); ctx.clip();
      ctx.translate(cx, cy + lr * 0.05); ctx.rotate(o.tilt || -0.25);
      for (var k = 0; k < 6; k++) {
        var hw = lr * (0.62 - k * 0.075), y0 = lr * (0.42 - k * 0.15);
        ctx.fillStyle = k % 2 ? "rgba(140,88,50,0.55)" : "#f3e7d4";
        ctx.beginPath();
        ctx.moveTo(0, y0 + hw * 0.35);
        ctx.bezierCurveTo(-hw * 1.05, y0 - hw * 0.1, -hw * 0.55, y0 - hw * 0.85, 0, y0 - hw * 0.35);
        ctx.bezierCurveTo(hw * 0.55, y0 - hw * 0.85, hw * 1.05, y0 - hw * 0.1, 0, y0 + hw * 0.35);
        ctx.fill();
      }
      ctx.strokeStyle = "#f3e7d4"; ctx.lineWidth = Math.max(1.5, lr * 0.035); ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -lr * 0.62); ctx.lineTo(0, lr * 0.62); ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R * 0.995, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
    if (o.beans) for (var b = 0; b < 7; b++) bean(ctx, w * (0.08 + r() * 0.25), h * (0.1 + r() * 0.8), R * 0.16, r() * 3, r, false);
    vignette(ctx, w, h, light ? 0.25 : 0.55); grain(ctx, w, h, r, 0.03);
  }

  /* ---- coffee cherries on the branch ---- */
  function cherries(ctx, w, h, r) {
    ctx.fillStyle = grad(ctx, 0, 0, w, h, [[0, "#22180f"], [0.6, "#2f2416"], [1, "#0f0b07"]]);
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = radial(ctx, w * 0.8, h * 0.15, 0, w, [[0, "rgba(220,180,120,0.25)"], [1, "rgba(0,0,0,0)"]]); ctx.fillRect(0, 0, w, h);
    var m = Math.min(w, h);
    // background leaves (blurred)
    function leaf(x, y, len, ang, dark) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = grad(ctx, 0, -len * 0.2, 0, len * 0.2, dark ? [[0, "#1d2414"], [1, "#11160b"]] : [[0, "#55663c"], [0.5, C.leaf], [1, "#232c17"]]);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -len * 0.26, len, 0); ctx.quadraticCurveTo(len * 0.5, len * 0.26, 0, 0); ctx.fill();
      ctx.strokeStyle = "rgba(230,230,180,0.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.95, 0); ctx.stroke();
      ctx.restore();
    }
    for (var i = 0; i < 9; i++) leaf(r() * w, r() * h, m * (0.3 + r() * 0.2), r() * 6.28, true);
    // branch
    var p0 = [-w * 0.05, h * 0.82], p1 = [w * 0.35, h * 0.55], p2 = [w * 0.7, h * 0.48], p3 = [w * 1.05, h * 0.18];
    ctx.strokeStyle = "#4b3522"; ctx.lineWidth = Math.max(4, m * 0.022); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]); ctx.stroke();
    function bz(t, a, b, c, d) { var u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; }
    var palette = [["#c2412f", "#7d1f15"], ["#a8301f", "#5e140c"], ["#c95f2a", "#7a3110"], ["#8a2a1e", "#4b0f09"], ["#9aa053", "#5b6328"]];
    for (var n = 0; n < 5; n++) {
      var t = 0.12 + n * 0.19, x = bz(t, p0[0], p1[0], p2[0], p3[0]), y = bz(t, p0[1], p1[1], p2[1], p3[1]);
      leaf(x, y, m * (0.26 + r() * 0.1), -0.9 - r() * 0.8, false);
      leaf(x, y, m * (0.24 + r() * 0.1), 0.7 + r() * 0.8, false);
      var count = 5 + Math.floor(r() * 5);
      for (var c = 0; c < count; c++) {
        var a = r() * 6.28, d = m * 0.03 * r() + m * 0.01, cr = m * (0.028 + r() * 0.012);
        var col = palette[r() < 0.18 ? 4 : Math.floor(r() * 4)];
        var cx = x + Math.cos(a) * d * 1.6, cy = y + Math.sin(a) * d + m * 0.01;
        ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.arc(cx + cr * 0.2, cy + cr * 0.25, cr, 0, 6.28); ctx.fill();
        ctx.fillStyle = radial(ctx, cx - cr * 0.35, cy - cr * 0.35, cr * 0.1, cr * 1.1, [[0, col[0]], [1, col[1]]]);
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 6.28); ctx.fill();
        ctx.fillStyle = "rgba(255,240,220,0.5)"; ctx.beginPath(); ctx.arc(cx - cr * 0.38, cy - cr * 0.38, cr * 0.18, 0, 6.28); ctx.fill();
      }
    }
    vignette(ctx, w, h, 0.6); grain(ctx, w, h, r, 0.03);
  }

  /* ---- topographic contour lines ---- */
  function contour(ctx, w, h, r, o) {
    var light = o.ground === "light";
    ctx.fillStyle = light ? C.cream : C.ink; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = light ? "rgba(122,87,40,0.35)" : "rgba(214,178,124,0.28)"; ctx.lineWidth = 1;
    var hills = 3 + Math.floor(r() * 3), m = Math.max(w, h);
    for (var k = 0; k < hills; k++) {
      var cx = r() * w, cy = r() * h, ph = [r() * 6, r() * 6, r() * 6];
      for (var l = 1; l < 22; l++) {
        var rad = l * m * 0.022;
        ctx.beginPath();
        for (var a = 0; a <= 6.30; a += 0.05) {
          var rr = rad * (1 + 0.16 * Math.sin(a * 3 + ph[0] + l * 0.08) + 0.08 * Math.sin(a * 5 + ph[1]) + 0.05 * Math.sin(a * 7 + ph[2] - l * 0.1));
          var x = cx + Math.cos(a) * rr * 1.25, y = cy + Math.sin(a) * rr;
          a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath(); ctx.stroke();
      }
    }
    if (o.pin) {
      var px = w * o.pin[0], py = h * o.pin[1];
      ctx.fillStyle = light ? "#7a5728" : C.bronzeHi;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, 6.28); ctx.fill();
      ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.arc(px, py, 16, 0, 6.28); ctx.stroke();
    }
  }

  /* ---- pour-over: dripper, stream and carafe in line-light ---- */
  function pour(ctx, w, h, r, o) {
    var t = o.t || 0;
    ctx.fillStyle = grad(ctx, 0, 0, 0, h, [[0, "#1d140e"], [1, "#0e0a07"]]); ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = radial(ctx, w * 0.5, h * 0.35, 0, h * 0.7, [[0, "rgba(214,178,124,0.22)"], [1, "rgba(0,0,0,0)"]]); ctx.fillRect(0, 0, w, h);
    var cx = w / 2, s = Math.min(w, h);
    ctx.lineWidth = Math.max(1.2, s * 0.004); ctx.strokeStyle = C.bronzeHi; ctx.lineJoin = "round";
    // kettle spout + stream
    ctx.beginPath(); ctx.moveTo(cx - s * 0.42, h * 0.08); ctx.quadraticCurveTo(cx - s * 0.2, h * 0.1, cx - s * 0.04, h * 0.2); ctx.stroke();
    ctx.strokeStyle = "rgba(214,178,124,0.8)"; ctx.lineWidth = Math.max(1, s * 0.003);
    ctx.beginPath(); ctx.moveTo(cx - s * 0.04, h * 0.2); ctx.quadraticCurveTo(cx - s * 0.01, h * 0.26, cx, h * 0.33); ctx.stroke();
    ctx.strokeStyle = C.bronzeHi; ctx.lineWidth = Math.max(1.2, s * 0.004);
    // dripper cone
    var top = h * 0.32, bot = h * 0.52, tw = s * 0.22, bw = s * 0.07;
    ctx.beginPath(); ctx.moveTo(cx - tw, top); ctx.lineTo(cx + tw, top); ctx.lineTo(cx + bw, bot); ctx.lineTo(cx - bw, bot); ctx.closePath(); ctx.stroke();
    for (var i = 1; i < 6; i++) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(cx - tw + (tw * 2 * i) / 6, top); ctx.lineTo(cx - bw + (bw * 2 * i) / 6, bot); ctx.stroke(); }
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.moveTo(cx - s * 0.14, bot + s * 0.012); ctx.lineTo(cx + s * 0.14, bot + s * 0.012); ctx.stroke();
    // drip
    ctx.fillStyle = C.bronzeHi; var dy = (t * 60) % (s * 0.12);
    ctx.beginPath(); ctx.arc(cx, bot + s * 0.03 + dy, Math.max(1.5, s * 0.006), 0, 6.28); ctx.fill();
    // carafe
    var ct = bot + s * 0.02, cb = h * 0.9, cw = s * 0.2;
    ctx.beginPath(); ctx.moveTo(cx - s * 0.08, ct); ctx.lineTo(cx - s * 0.08, ct + s * 0.06);
    ctx.bezierCurveTo(cx - cw * 1.4, ct + s * 0.16, cx - cw * 1.1, cb, cx - cw * 0.6, cb); ctx.lineTo(cx + cw * 0.6, cb);
    ctx.bezierCurveTo(cx + cw * 1.1, cb, cx + cw * 1.4, ct + s * 0.16, cx + s * 0.08, ct + s * 0.06); ctx.lineTo(cx + s * 0.08, ct); ctx.stroke();
    // coffee level
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx - s * 0.08, ct + s * 0.06);
    ctx.bezierCurveTo(cx - cw * 1.4, ct + s * 0.16, cx - cw * 1.1, cb, cx - cw * 0.6, cb); ctx.lineTo(cx + cw * 0.6, cb);
    ctx.bezierCurveTo(cx + cw * 1.1, cb, cx + cw * 1.4, ct + s * 0.16, cx + s * 0.08, ct + s * 0.06); ctx.closePath(); ctx.clip();
    var lvl = cb - (cb - ct) * 0.38;
    ctx.fillStyle = grad(ctx, 0, lvl, 0, cb, [[0, "rgba(140,80,40,0.85)"], [1, "rgba(60,30,14,0.95)"]]);
    ctx.fillRect(0, lvl, w, cb - lvl);
    ctx.restore();
    // steam
    ctx.strokeStyle = "rgba(239,230,214,0.18)"; ctx.lineWidth = Math.max(1, s * 0.006); ctx.lineCap = "round";
    for (var k = 0; k < 3; k++) {
      ctx.beginPath();
      for (var y = 0; y < s * 0.16; y += 3) { var x = cx + s * 0.16 + k * s * 0.03 + Math.sin(y * 0.06 + t * 1.5 + k) * s * 0.012; y ? ctx.lineTo(x, ct - y + s * 0.04) : ctx.moveTo(x, ct + s * 0.04); }
      ctx.stroke();
    }
    grain(ctx, w, h, r, 0.03);
  }

  /* ---- café interior: window light, pendant lamps, bokeh ---- */
  function interior(ctx, w, h, r) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, h, [[0, "#1a120c"], [0.7, "#2c1d13"], [1, "#120c08"]]); ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 2; i++) {
      var x = w * (0.1 + i * 0.32), ww = w * 0.22;
      ctx.fillStyle = grad(ctx, x, 0, x + ww, h, [[0, "rgba(246,214,160,0.32)"], [1, "rgba(246,214,160,0.06)"]]);
      ctx.fillRect(x, h * 0.12, ww, h * 0.5);
      ctx.strokeStyle = "rgba(18,13,10,0.8)"; ctx.lineWidth = Math.max(2, w * 0.006);
      ctx.strokeRect(x, h * 0.12, ww, h * 0.5);
      ctx.beginPath(); ctx.moveTo(x + ww / 2, h * 0.12); ctx.lineTo(x + ww / 2, h * 0.62); ctx.moveTo(x, h * 0.37); ctx.lineTo(x + ww, h * 0.37); ctx.stroke();
      // light spill on floor
      ctx.fillStyle = "rgba(246,214,160,0.06)";
      ctx.beginPath(); ctx.moveTo(x, h * 0.78); ctx.lineTo(x + ww, h * 0.78); ctx.lineTo(x + ww * 1.6, h); ctx.lineTo(x + ww * 0.4, h); ctx.fill();
    }
    for (var l = 0; l < 3; l++) {
      var lx = w * (0.62 + l * 0.13), ly = h * (0.22 + (l % 2) * 0.06);
      ctx.strokeStyle = "rgba(214,178,124,0.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly); ctx.stroke();
      ctx.fillStyle = radial(ctx, lx, ly + 6, 0, h * 0.25, [[0, "rgba(255,210,140,0.55)"], [0.2, "rgba(255,190,110,0.15)"], [1, "rgba(0,0,0,0)"]]);
      ctx.fillRect(lx - h * 0.25, ly - h * 0.25, h * 0.5, h * 0.5);
      ctx.fillStyle = "#c79a5e"; ctx.beginPath(); ctx.arc(lx, ly, Math.max(6, w * 0.018), Math.PI, 0); ctx.fill();
    }
    ctx.fillStyle = "#0e0906"; ctx.fillRect(0, h * 0.72, w, h * 0.04);
    ctx.fillStyle = grad(ctx, 0, h * 0.76, 0, h, [[0, "#24170f"], [1, "#0f0a07"]]); ctx.fillRect(0, h * 0.76, w, h * 0.24);
    for (var b = 0; b < 26; b++) {
      var bx = r() * w, by = r() * h * 0.7, br = 4 + r() * Math.min(w, h) * 0.04;
      ctx.fillStyle = radial(ctx, bx, by, 0, br, [[0, "rgba(255,215,150," + (0.08 + r() * 0.12) + ")"], [1, "rgba(255,215,150,0)"]]);
      ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.28); ctx.fill();
    }
    // cups on the counter
    for (var c = 0; c < 3; c++) { var cx = w * (0.2 + c * 0.12), cy = h * 0.72; ctx.fillStyle = "#e9e1d3"; ctx.fillRect(cx - 10, cy - 18, 20, 18); ctx.fillStyle = "rgba(233,225,211,0.8)"; ctx.fillRect(cx - 14, cy - 2, 28, 3); }
    vignette(ctx, w, h, 0.55); grain(ctx, w, h, r, 0.035);
  }

  /* ---- food plates: avocado toast, sambousa, croissant ---- */
  function food(ctx, w, h, r, o) {
    ctx.fillStyle = grad(ctx, 0, 0, w, h, [[0, "#e9dfcc"], [1, "#cdbb9c"]]); ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(122,87,40,0.08)"; for (var g = 0; g < w; g += 9) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g + r() * 6, h); ctx.stroke(); }
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.36;
    ctx.fillStyle = "rgba(60,40,20,0.22)"; ctx.beginPath(); ctx.ellipse(cx + R * 0.08, cy + R * 0.12, R * 1.05, R, 0, 0, 6.28); ctx.fill();
    ctx.fillStyle = radial(ctx, cx - R * 0.3, cy - R * 0.3, R * 0.1, R * 1.2, [[0, "#ffffff"], [1, "#e4dccd"]]);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.28); ctx.fill();
    ctx.strokeStyle = "rgba(120,90,60,0.15)"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.8, 0, 6.28); ctx.stroke();
    var kind = o.kind || "toast";
    if (kind === "toast") {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.25);
      var bw = R * 1.05, bh = R * 0.95;
      ctx.fillStyle = "#b07a3e"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-bw / 2, -bh / 2, bw, bh, R * 0.18) : ctx.rect(-bw / 2, -bh / 2, bw, bh); ctx.fill();
      ctx.fillStyle = "#e3bf83"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-bw / 2 + 7, -bh / 2 + 7, bw - 14, bh - 14, R * 0.14) : ctx.rect(-bw / 2 + 7, -bh / 2 + 7, bw - 14, bh - 14); ctx.fill();
      for (var s = 0; s < 6; s++) {
        var sy = -bh * 0.32 + s * bh * 0.13;
        ctx.fillStyle = grad(ctx, -bw * 0.35, sy, bw * 0.35, sy, [[0, "#c9d27a"], [0.7, "#8fa046"], [1, "#4f6b26"]]);
        ctx.beginPath(); ctx.ellipse(0, sy, bw * 0.36, bh * 0.07, 0, 0, Math.PI); ctx.fill();
      }
      for (var f = 0; f < 30; f++) { ctx.fillStyle = r() > 0.5 ? "#7d1f15" : "#2a1a12"; ctx.fillRect((r() - 0.5) * bw * 0.7, (r() - 0.5) * bh * 0.7, 2, 2); }
      ctx.restore();
    } else if (kind === "sambousa") {
      for (var k = 0; k < 3; k++) {
        ctx.save(); ctx.translate(cx + Math.cos(k * 2.1) * R * 0.32, cy + Math.sin(k * 2.1) * R * 0.32); ctx.rotate(k * 2.1 + 0.3);
        var sz = R * 0.48;
        ctx.fillStyle = "rgba(60,40,20,0.25)"; ctx.beginPath(); ctx.moveTo(4, -sz * 0.6 + 5); ctx.lineTo(sz * 0.6 + 4, sz * 0.45 + 5); ctx.lineTo(-sz * 0.6 + 4, sz * 0.45 + 5); ctx.fill();
        ctx.fillStyle = grad(ctx, 0, -sz * 0.6, 0, sz * 0.45, [[0, "#e7b46a"], [1, "#a8662a"]]);
        ctx.beginPath(); ctx.moveTo(0, -sz * 0.6); ctx.lineTo(sz * 0.6, sz * 0.45); ctx.lineTo(-sz * 0.6, sz * 0.45); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(120,60,20,0.5)"; ctx.beginPath(); ctx.moveTo(0, -sz * 0.6); ctx.lineTo(sz * 0.1, sz * 0.45); ctx.stroke();
        ctx.restore();
      }
    } else {
      ctx.save(); ctx.translate(cx, cy + R * 0.1);
      for (var j = 0; j < 7; j++) {
        var a = Math.PI * (1.15 + j * 0.115), rr = R * 0.45, sc = 1 - Math.abs(j - 3) * 0.17;
        ctx.save(); ctx.translate(Math.cos(a) * rr, Math.sin(a) * rr + R * 0.2); ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = grad(ctx, 0, -R * 0.2 * sc, 0, R * 0.2 * sc, [[0, "#e8b56c"], [0.5, "#c47f36"], [1, "#8c4f1c"]]);
        ctx.beginPath(); ctx.ellipse(0, 0, R * 0.14 * sc, R * 0.24 * sc, 0, 0, 6.28); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    vignette(ctx, w, h, 0.25); grain(ctx, w, h, r, 0.025);
  }

  var ARTS = { ridges: ridges, beans: beans, cup: cup, cherries: cherries, contour: contour, pour: pour, interior: interior, food: food };

  function opts(el) {
    var o = {};
    try { if (el.dataset.opts) o = JSON.parse(el.dataset.opts); } catch (e) {}
    return o;
  }

  function paint(el, extra) {
    var fn = ARTS[el.dataset.art]; if (!fn) return;
    var canvas = el.__canvas;
    if (!canvas) { canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); el.prepend(canvas); el.__canvas = canvas; }
    var rect = el.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width)), h = Math.max(1, Math.round(rect.height));
    var dpr = Math.min(window.devicePixelRatio || 1, el.dataset.live ? 1.5 : 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var o = opts(el); if (extra) for (var k in extra) o[k] = extra[k];
    fn(ctx, w, h, rng(parseInt(el.dataset.seed || "11", 10)), o);
  }

  function attachPhoto(el) {
    var src = el.dataset.photo; if (!src || el.__img) return;
    var img = new Image(); img.alt = el.getAttribute("aria-label") || ""; img.decoding = "async"; img.loading = "lazy";
    img.onload = function () { el.appendChild(img); el.classList.add("has-photo"); };
    img.src = src; el.__img = img;
  }

  function live(el) {
    var t0 = performance.now(), mx = 0, my = 0, tx = 0, ty = 0, visible = true, raf = 0;
    function frame(now) {
      raf = 0; if (!visible) return;
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      paint(el, { t: (now - t0) / 1000, mx: mx, my: my });
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(el);
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", function (e) { tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; }, { passive: true });
    }
    document.addEventListener("visibilitychange", function () { visible = !document.hidden; if (visible && !raf) raf = requestAnimationFrame(frame); });
  }

  function init(root) {
    var plates = (root || document).querySelectorAll(".plate[data-art]");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { paint(e.target); attachPhoto(e.target); io.unobserve(e.target); e.target.__painted = true; } });
    }, { rootMargin: "400px 0px" });
    plates.forEach(function (el) {
      if (el.dataset.live && !reduce) { paint(el); live(el); return; }
      io.observe(el);
    });
    var ro = new ResizeObserver(function (entries) { entries.forEach(function (e) { if (e.target.__painted && !e.target.dataset.live) paint(e.target); }); });
    plates.forEach(function (el) { ro.observe(el); });
  }

  window.BSCPlates = { init: init, paint: paint };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();
