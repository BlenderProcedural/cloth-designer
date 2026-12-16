// What moves on the page besides the loops: the films, the pattern table, the window recordings, the lessons.
(function () {
  function $(s, r) { return (r || document).querySelector(s); }
  function all(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var v = 'v=' + ($('script[src*="page.js"]').src.split('v=')[1] || '1');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var R = window.CLOTH_RELEASE || {};
  all('[data-release]').forEach(function (e) { var x = R[e.getAttribute('data-release')]; if (x) e.textContent = x; });

  // the lessons are a YouTube player: a chapter moves it there, and the chapter it plays is underlined
  var box = $('#lesson'), rows = all('#lessons button'), now = $('#lessonname'), home = 'https://www.youtube-nocookie.com', heard = false;
  // in the store's frame a player may not start by itself before the visitor has pressed play in it: there the chapter is opened as the player's address
  var framed = window.self !== window.top, played = false;
  var id = rows[0].parentNode.getAttribute('data-c');
  function tell(m) { box.contentWindow.postMessage(JSON.stringify(m), home); }
  function mark(t) {
    var hit = null;
    rows.forEach(function (r) { if (r.parentNode.getAttribute('data-c') === id && +r.getAttribute('data-s') <= t + .5) hit = r; });
    rows.forEach(function (r) { if (r === hit) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current'); });
    if (hit) now.textContent = $('h3', hit.parentNode).firstChild.textContent.trim() + ': ' + hit.firstChild.textContent.trim();
  }
  box.addEventListener('load', function () { heard = false; tell({ event: 'listening', id: 'lesson', channel: 'widget' }); });
  window.addEventListener('message', function (e) {
    if (e.source !== box.contentWindow || e.origin !== home) return;
    heard = true;
    var m; try { m = JSON.parse(e.data); } catch (err) { return; }
    var i = m && m.info;
    if (!i) return;
    if (i.videoData && i.videoData.video_id) id = i.videoData.video_id;
    if (i.playerState === 1) played = true;
    if (i.currentTime > 0) mark(i.currentTime);
  });
  rows.forEach(function (r) {
    r.addEventListener('click', function () {
      var c = r.parentNode.getAttribute('data-c'), t = +r.getAttribute('data-s');
      if (heard && (played || !framed)) tell({ event: 'command', func: 'loadVideoById', args: [{ videoId: c, startSeconds: t }] });
      else box.src = home + '/embed/' + c + '?rel=0&enablejsapi=1' + (framed ? '' : '&autoplay=1') + '&start=' + t;
      id = c; mark(t);
    });
  });

  // the pattern table
  var P = window.CLOTH_PIECES || [], T = $('#table'), S = $('#pieces'), pick = $('.pick', T), read = all('.read p', T);
  function el(n, a, p) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', n);
    for (var k in a) e.setAttribute(k, a[k]);
    p.appendChild(e);
    return e;
  }
  function say(d, p) {
    if (p) {
      read[0].textContent = p.n + ', ' + p.w.toFixed(1) + ' × ' + p.h.toFixed(1) + ' cm';
      read[1].textContent = p.f + '. The dashed line is the seam, the rim outside it the seam allowance.';
      return;
    }
    read[0].textContent = d.what;
    read[1].textContent = 'The pattern the add-on cut for the film’s dancer, from the gallery’s ' + d.from + ' outfit. ' + d.fabrics + ' Point at a piece for its size.';
  }
  function lay(d) {
    T.className = 'f table ' + d.field;
    $('h2', T).textContent = d.num + ' flat pieces, ' + d.seams + ' seams.';
    S.textContent = '';
    S.setAttribute('viewBox', '0 0 ' + d.vw + ' ' + d.vh);
    S.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    S.classList.remove('on');
    d.p.forEach(function (p) {
      var g = el('g', {}, S), n = parseInt(p.c.slice(1), 16);
      var light = (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 120;
      var line = light ? 'rgba(20,20,22,.62)' : 'rgba(251,250,247,.72)';
      el('path', { d: p.d, 'class': 'cut', fill: p.c, stroke: p.c }, g);
      el('path', { d: p.d, 'class': 'sew', stroke: line }, g);
      if (p.h > 20 && p.w > 20) {                                     // the grain line
        var a = p.h * .16, x = p.x, t = p.y - a;
        el('path', { 'class': 'grain', stroke: line, d: 'M' + x + ' ' + t + 'V' + (p.y + a) + 'M' + (x - 1.3) + ' ' + (t + 2) + 'L' + x + ' ' + t + 'L' + (x + 1.3) + ' ' + (t + 2) }, g);
      }
      function on() {
        all('.is', S).forEach(function (o) { o.classList.remove('is'); });
        g.classList.add('is'); S.classList.add('on'); say(d, p);
      }
      g.addEventListener('pointerenter', on);
      g.addEventListener('click', on);
    });
    S.onpointerleave = function () { S.classList.remove('on'); say(d); };
    say(d);
    all('button', pick).forEach(function (b, i) { b.setAttribute('aria-selected', P[i] === d ? 'true' : 'false'); });
  }
  P.forEach(function (d) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = d.name;
    b.addEventListener('click', function () { lay(d); });
    pick.appendChild(b);
  });
  if (P.length) lay(P[0]);

  // draw, sew, simulate: the words follow the loop (seconds at which each part begins, and the end)
  var M = $('#make'), steps = all('#steps > div'), cuts = [0, 3.2, 8.2, 15.07];
  if (still) $('.make').classList.add('still');
  else M.addEventListener('timeupdate', function () {
    var t = M.currentTime, k = t < cuts[1] ? 0 : t < cuts[2] ? 1 : 2;
    steps.forEach(function (s, i) {
      s.classList.toggle('is', i === k);
      $('i', s).style.setProperty('--p', i < k ? 1 : i > k ? 0 : Math.min(1, (t - cuts[k]) / (cuts[k + 1] - cuts[k])));
    });
  });

  // the wall
  var wall = $('#wall'), name = $('b', wall);
  function none() { all('.is', wall).forEach(function (o) { o.classList.remove('is'); }); }
  function who(e) {
    var n = e.target.getAttribute && e.target.getAttribute('data-n');
    if (!n) return;
    none(); e.target.classList.add('is'); name.textContent = n;
  }
  wall.addEventListener('pointerover', who);
  wall.addEventListener('click', who);
  wall.addEventListener('pointerleave', function () { none(); name.textContent = '74 outfits'; });

  // the window recordings play one after the other while they are on the screen
  var U = $('#ui'), L = all('#uilist button'), about = $('#uiabout'), cur = -1, seen = false;
  function play() { var p = U.play(); if (p && p.catch) p.catch(function () { /* the poster stays */ }); }
  function show(i, go) {
    if (cur >= 0) { L[cur].removeAttribute('aria-current'); L[cur].style.setProperty('--p', 0); }
    cur = i;
    var k = L[i].getAttribute('data-k');
    L[i].setAttribute('aria-current', 'true');
    about.textContent = L[i].getAttribute('data-t');
    U.poster = 'media/ui_' + k + '.jpg?' + v;
    if (go) { U.src = 'media/ui_' + k + '.mp4?' + v; play(); }
  }
  L.forEach(function (b, i) { b.addEventListener('click', function () { show(i, true); }); });
  U.addEventListener('ended', function () { if (!still) show((cur + 1) % L.length, seen); });
  U.addEventListener('timeupdate', function () { if (U.duration) L[cur].style.setProperty('--p', U.currentTime / U.duration); });
  show(0, false);
  if (!still && 'IntersectionObserver' in window) new IntersectionObserver(function (e) {
    seen = e[e.length - 1].isIntersecting;
    if (!seen) U.pause();
    else if (!U.getAttribute('src')) show(cur, true);
    else play();
  }, { threshold: .35 }).observe(U);
})();
