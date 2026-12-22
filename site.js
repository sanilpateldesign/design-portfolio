// Site behaviour: loading sequence, navigation, carousel, lightbox, logo ticker, Home button.
/* Each section can carry a visual slot spec:
   panel: [w,h] one image in a grey panel
   pair: two images side by side
   stack: several image panels stacked
   row4: four tall screens in a row
   single: one wide image
   badges: award images with labels
   stats: three numbers */


var IMG_BY_CASE = {"train-swap": "images/e4a3a4f83c0caeca118f1869f0e0537a.webp", "app-redesign": "images/4231bc5f5fd9296351aba2d963dc30cd.webp", "british-airways": "images/96391b8bc9a34261cc1cfa9e846d7540.webp", "national-lottery": "images/a097b039ef45fd1a87cf4a6705f36189.webp", "orange": "images/5f32aaf268812b67da7dbf3bb78e92d7.webp", "1000-days": "images/dc9cdce8487e6a564bb54efa045ff6db.webp"};
function brandHTML(name) {
  var L = {
    'trainline': ['images/d7771a0b50f8f8a73ef08e126d99e0d9.svg', 'Trainline'],
    'orange': ['images/59799b3c64b534db0ab0b774d239f8f6.svg', 'orange', 'height:64px;width:64px;object-fit:contain;'],
    'British Airways': ['images/5af84aca2b6fb063b1c5e040c8f0dbcf.svg', 'British Airways'],
    'The National Lottery': ['images/4b2ed70bf0f48c8a8fd746c7ffc4ff0c.webp', 'The National Lottery'],
    'Instagram': ['images/bd470d84463155b02faed2e6ed145438.webp', 'Instagram', 'height:64px;width:64px;border-radius:12px;object-fit:cover;']
  };
  return L[name] ? '<img class="logo-img" src="' + L[name][0] + '" alt="' + L[name][1] + '"' + (L[name][2] ? ' style="' + L[name][2] + '"' : '') + '>' : esc(name);
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function slotHTML(slot) {
  var L = slot.labels || [];
  var h = '';
  if (slot.type === 'panel') h = '<div class="panel"><div class="slot wide" style="height:498px">' + esc(L[0]) + '</div></div>';
  if (slot.type === 'pair') h = '<div class="pair">' + L.map(function (l) { return '<div class="slot">' + esc(l) + '</div>'; }).join('') + '</div>';
  if (slot.type === 'stack') h = '<div class="panel">' + L.map(function (l, i) { return '<div class="slot wide" style="height:' + (i === 0 ? 300 : 240) + 'px;margin-bottom:' + (i < L.length - 1 ? 20 : 0) + 'px">' + esc(l) + '</div>'; }).join('') + '</div>';
  if (slot.type === 'row4') h = '<div class="row4">' + L.map(function (l) { return '<div class="slot">' + esc(l) + '</div>'; }).join('') + '</div>';
  if (slot.type === 'arrow-stack') h = '<div class="arrow-stack">' + (slot.images || []).map(function (src, i) { return (i > 0 ? '<div class="stack-arrow" aria-hidden="true"><svg viewBox="0 0 24 40" width="24" height="40"><path d="M12 2 V34 M5 27 L12 35 L19 27" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' : '') + '<div class="slot-image hug"><img src="' + src + '" alt="' + esc((slot.alts || [])[i] || '') + '"></div>'; }).join('') + '</div>';
  if (slot.type === 'hoverVideo') h = '<div class="slot-video' + (slot.gradient ? ' has-grad' : '') + '" style="width:100%;max-width:' + (slot.maxWidth ? slot.maxWidth + 'px' : '100%') + '"><video style="display:block;width:100%;height:auto;background:transparent" src="' + slot.src + '" muted autoplay loop playsinline preload="auto" onmouseenter="this.controls=true" onmouseleave="this.controls=false"></video></div>';
  if (slot.type === 'columns') h = '<div class="cols3 swipe3">' + (slot.items || []).map(function (it) { return '<div class="col3"><h3 class="col3-t">' + esc(it.title) + '</h3><p class="col3-s">' + esc(it.sub) + '</p>' + (it.src ? '<div class="slot-image hug"><img src="' + it.src + '" alt="' + esc(it.alt || '') + '"></div>' : '<div class="col3-ph">[ image ]</div>') + '</div>'; }).join('') + '</div>';
  if (slot.type === 'cols-top') h = '<div class="cols3">' + (slot.items || []).map(function (it) { return '<div class="col3">' + (it.src ? '<div class="col3-top"><img src="' + it.src + '" alt="' + esc(it.alt || '') + '"></div>' : '') + '<h3 class="col3-t">' + esc(it.title) + '</h3><p class="col3-s">' + esc(it.sub) + '</p></div>'; }).join('') + '</div>';
  if (slot.type === 'variants') h = '<div class="variants">' + (slot.items || []).map(function (it) { return '<div class="variant"><span class="variant-tag">' + esc(it.tag) + '</span><h3 class="variant-h">' + it.heading + '</h3><div class="slot-image hug"><img src="' + it.src + '" alt="' + esc(it.alt || '') + '"></div></div>'; }).join('') + '</div>';
  if (slot.type === 'grid10') h = '<div class="grid10">' + (slot.images || []).map(function (src) { return '<img src="' + src + '" alt="">'; }).join('') + '</div>';
  if (slot.type === 'phones') h = '<div class="phones-row">' + (slot.screens || []).map(function(s) {
    return '<div class="phone-wrap">' +
      (s.gif ? '<img class="phone-gif" src="' + s.gif + '" alt="">' : '') +
      '<img class="phone-frame" src="' + s.img + '" alt="">' +
    '</div>';
  }).join('') + '</div>';
  if (slot.type === 'image') h = '<div class="slot-image hug"><img src="' + slot.src + '" alt="' + esc(slot.alt || '') + '"' + (slot.maxWidth ? ' style="display:block;margin:0 auto;width:100%;max-width:' + slot.maxWidth + 'px;height:auto"' : '') + '></div>';
  if (slot.type === 'video') h = '<div class="slot-video"><video src="' + slot.src + '" autoplay loop muted playsinline controls></video></div>';
  if (slot.type === 'awards') {
    var badges = (slot.awards || []).map(function(label, i) {
      return '<div class="award-badge"><a class="award-img" href="' + ((slot.links || [])[i] || '#') + '" target="_blank" rel="noopener"><img src="' + slot.badge + '" alt="Gold Winner"></a><p><a href="' + ((slot.links || [])[i] || '#') + '" target="_blank" rel="noopener">' + esc(label) + '</a></p></div>';
    }).join('');
    h = '<div class="awards-row">' +
      '<div class="awards-centre">' + badges + '</div>' +
    '</div>';
  }
  if (slot.type === 'campaign-ticker') {
    var items = (slot.pairs || []).map(function(p) {
      return '<div class="ct-pair"><img src="' + p[0] + '" alt=""><img src="' + p[1] + '" alt=""></div>';
    }).join('');
    h = '<div class="camp-ticker-wrap"><div class="camp-ticker">' + items + items + '</div></div>';
  }
  if (slot.type === 'pair-img') h = '<div class="pair-img">' + (slot.images || []).map(function(src, i) { return '<div class="slot-image"><img src="' + src + '" alt="' + esc((slot.alts || [])[i] || '') + '"></div>'; }).join('') + '</div>';
  if (slot.type === 'stack-img') h = '<div class="stack-img">' + (slot.images || []).map(function(src, i) { return '<div class="slot-image"><img src="' + src + '" alt="' + esc((slot.alts || [])[i] || '') + '"></div>'; }).join('') + '</div>';
  if (slot.type === 'single') h = '<div class="slot single">' + esc(L[0]) + '</div>';
  return h;
}

function moreHTML(currentId) {
  var HOME = {
    'train-swap': ['Flexibility with Train Swap', 'Introducing a new way to swap trains alongside a nationwide campaign to drive usage for key Travel & Disruptions features.'],
    'app-redesign': ['App homepage redesign', 'Designing the app\u2019s biggest homepage redesign in over a decade, driving a 12% increase in purchase conversion and 1.2m additional ticket sales annually.'],
    'british-airways': ['Reward flights design sprint', 'A hyper focussed sprint to uncover insights, design and prototype a new way for users to discover and choose flights using Avios.'],
    'national-lottery': ['Smoother sign in experience', 'Optimising one of our highest-traffic pages to reduce drop-off and improve the user experience, delivering a 12% reduction in drop-off and contributing to over \u00a33m in ticket sales.'],
    'orange': ['UEFA Euro Campaign Website', 'Crafting an immersive campaign website that turned social engagement into a shared fan experience, which attracted more than 1.7m visits.'],
    '1000-days': ['1,000 posts, 1,000 days', 'A personal challenge to create and post a design, illustration or animation on Instagram every single day for 1,000 days.']
  };
  var BRAND = { 'train-swap': 'trainline', 'app-redesign': 'trainline', 'british-airways': 'British Airways', 'national-lottery': 'The National Lottery', 'orange': 'orange', '1000-days': 'Instagram' };
  var all = Object.keys(HOME);
  var nxt = (CASES[currentId] && CASES[currentId].next) || null;
  var s = nxt ? all.indexOf(nxt) : -1;
  if (s < 0) s = (all.indexOf(currentId) + 1) % all.length;
  var ids = all.slice(s).concat(all.slice(0, s)).filter(function (k) { return k !== currentId; });
  var slides = ids.map(function (k, i) {
    return '<div class="more-slide' + (i === 0 ? ' on' : '') + '">' +
      '<div class="more-copy">' +
        '<div class="more-brand">' + brandHTML(BRAND[k]) + '</div>' +
        '<h3>' + esc(HOME[k][0]) + '</h3>' +
        '<p>' + esc(HOME[k][1]) + '</p>' +
        '<a class="btn" href="#' + k + '">View project</a>' +
      '</div>' +
      '<a class="more-art" href="#' + k + '" style="background-image:url(' + IMG_BY_CASE[k] + ')" aria-label="' + esc(HOME[k][0]) + '"></a>' +
    '</div>';
  }).join('');
  var dots = ids.map(function (k, i) {
    return '<button class="more-dot' + (i === 0 ? ' on' : '') + '" aria-label="Project ' + (i + 1) + '"></button>';
  }).join('');
  return '<section class="more scroll-reveal"><h2 class="more-title">More projects</h2>' +
    '<div class="more-wrap">' +
      '<button class="more-arrow prev" aria-label="Previous project"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>' +
      '<div class="more-track">' + slides + '</div>' +
      '<button class="more-arrow next" aria-label="Next project"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>' +
    '</div>' +
    '<div class="more-dots">' + dots + '</div></section>';
}
function titleHTML(t) {
  var parts = t.split('|');
  if (parts.length === 2 && /^1,000 posts/.test(parts[0])) {
    return '<span class="tl-wrap"><span class="tl-posts">' + esc(parts[0]) + '</span><span class="tl-days">' + esc(parts[1]) + '</span></span>';
  }
  return esc(t).replace(/\|/g, '<br>');
}
function buildCase(id, c) {
  var h = '<section class="view" id="' + id + '" data-title="' + esc(c.title).replace(/\|/g,' ') + '"><div class="frame">';
  var heroImg = null;
  h += '<div class="cs-hero scroll-reveal"' + (heroImg ? ' style="background:url(' + heroImg + ') center/cover no-repeat;border:0"' : '') + '>';
  h += '<span class="brand reveal" style="--d:0">' + brandHTML(c.brand) + '</span>';
  h += '<h1 class="reveal" style="--d:1" data-raw="' + esc(c.title) + '">' + titleHTML(c.title) + '</h1>';
  h += '<p class="summary reveal" style="--d:2">' + esc(c.summary) + '</p>';
  h += '</div>';

  if (c.team) {
    var allLines = [];
    c.team.forEach(function (t) { allLines = allLines.concat(t[1]); });
    h += '<div class="band scroll-reveal"><div class="inner"><div class="team">';
    h += '<h2>Team setup</h2>';
    h += '<ul>' + allLines.map(function (li) { return '<li>' + esc(li) + '</li>'; }).join('') + '</ul>';
    h += '</div></div></div>';
  }

  var sections = c.sections || [
    { title: "Overview", paras: ["[Full case study copy to come]"], slot: { type: "panel", labels: ["[ hero image ]"] } },
    { title: "Challenge", paras: ["[Describe the problem]"], slot: { type: "pair", labels: ["[ image ]", "[ image ]"] } },
    { title: "Approach", paras: ["[Research, design, testing]"], slot: { type: "row4", labels: ["[ screen ]", "[ screen ]", "[ screen ]", "[ screen ]"] } },
    { title: "Outcome", paras: ["[Results and impact]"], slot: { type: "single", labels: ["[ result ]"] } }
  ];
  sections.forEach(function (s) {
    h += '<div class="band' + (s.noreveal ? '' : ' scroll-reveal') + '"><div class="inner"><h2>' + esc(s.title) + '</h2>';
    (s.paras || []).forEach(function (p) { h += '<p>' + esc(p) + '</p>'; });
    if (s.points && s.cards) h += '<div class="pcards">' + s.points.map(function (p) { return '<div class="pcard">' + esc(p) + '</div>'; }).join('') + '</div>';
    else if (s.points) h += '<ul class="points">' + s.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    if (s.quotes) h += s.quotes.map(function (q) { return '<p class="quote">“' + esc(q) + '”</p>'; }).join('');
    if (s.stats) h += '<div class="stats">' + s.stats.map(function (st) { return '<div class="glass lift"><strong>' + esc(st[0]) + '</strong><span>' + esc(st[1]) + '</span></div>'; }).join('') + '</div>';
    if (s.badges) {
      h += '<div class="badges-row">' + s.badges.map(function (b, i) { return '<div><div class="slot">' + esc((s.badgeLabels || [])[i] || '[ award ]') + '</div><div class="label">' + esc(b) + '</div></div>'; }).join('') + '</div>';
    }
    if (s.slot) h += slotHTML(s.slot);
    if (s.slots) s.slots.forEach(function(sl) { h += slotHTML(sl); });
    h += '</div></div>';
  });

  h += moreHTML(id);
  h += '<div class="contact-bar"><a class="mail" href="mailto:sanilpateldesign@gmail.com?subject=I%20want%20to%20hire%20you">sanilpateldesign@gmail.com</a><div class="soc"><a href="http://www.linkedin.com/in/sanilpatel-"><svg class="soc-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1 8h4v13H1zM8 8h3.8v1.8h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-6.4c0-1.5 0-3.5-2.1-3.5s-2.4 1.6-2.4 3.3V21H8z"/></svg>LinkedIn</a><a href="https://www.instagram.com/sanilpateldesign/"><svg class="soc-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>Instagram</a></div></div>';
  h += '</div></section>';
  return h;
}

(function () {
  var out = '';
  Object.keys(CASES).forEach(function (id) {
    var c = CASES[id];
    if (c.placeholder) { c.team = c.team || [["Team setup", ["[Roles to add]"]]]; }
    out += buildCase(id, c);
  });
  document.getElementById('cases').innerHTML = out;

  window.addEventListener('load', function () {
    setTimeout(function () { document.getElementById('veil').classList.add('done'); }, 1900);
  });

  var views = document.querySelectorAll('.view');
  var links = document.querySelectorAll('[data-nav]');
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observe(scope) {
    var els = scope.querySelectorAll('.scroll-reveal');
    for (var k = 0; k < els.length; k++) { if (io) io.observe(els[k]); else els[k].classList.add('in'); }
  }
  /* Impact numbers count up to their value; symbols such as + , % £ and units are kept. */
  function parseStat(txt) {
    var m = txt.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return null;
    var numStr = m[2];
    return {
      prefix: m[1], suffix: m[3],
      value: parseFloat(numStr.replace(/,/g, '')),
      decimals: (numStr.split('.')[1] || '').length,
      commas: numStr.indexOf(',') > -1
    };
  }
  function formatStat(st, v) {
    var s = v.toFixed(st.decimals);
    if (st.commas) {
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = parts.join('.');
    }
    return st.prefix + s + st.suffix;
  }
  /* Each impact number counts up once it scrolls into view. */
  var statIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); statIO.unobserve(e.target); }
    });
  }, { threshold: 0.6 }) : null;
  /* Impact numbers fade in slowly as they scroll into view. */
  function countUp(el) {
    el.classList.add('in');
  }
  document.querySelectorAll('.stats strong').forEach(function (el) {
    var txt = el.textContent.trim();
    el._stat = parseStat(txt);
    el.setAttribute('aria-label', txt);
    el.textContent = '';
    for (var i = 0; i < txt.length; i++) {
      var s = document.createElement('span');
      s.className = 'dg';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = txt[i] === ' ' ? '\u00a0' : txt[i];
      el.appendChild(s);
    }
  });

  function show() {
    var id = (location.hash || '#home').slice(1);
    var sectionId = (id === 'work' || id === 'contact') ? 'home' : id;
    var found = document.getElementById(sectionId);
    if (!found || !found.classList.contains('view')) { sectionId = 'home'; found = document.getElementById('home'); }
    var __cur = document.querySelector('.view.active');
    if (__cur && __cur.id === 'home' && sectionId !== 'home') window.__homeScroll = window.scrollY;
    for (var i = 0; i < views.length; i++) views[i].classList.remove('active');
    found.classList.add('active');
    observe(found);
    document.body.classList.toggle('home-bg', sectionId === 'home');
    found.querySelectorAll('.stats strong').forEach(function (el) {
      if (!el._stat) return;
      el.classList.remove('in');
      if (statIO) { statIO.unobserve(el); statIO.observe(el); } else { countUp(el); }
    });
    for (var j = 0; j < links.length; j++) links[j].classList.toggle('on', links[j].getAttribute('href') === '#' + id);
    document.title = sectionId === 'home' ? 'Sanil Patel' : found.getAttribute('data-title') + ' · Sanil Patel';
    if (id === 'work' || id === 'contact') {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home' && window.__homeScroll != null) { window.scrollTo(0, window.__homeScroll); window.__homeScroll = null; } else { window.scrollTo(0, 0); }
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  document.documentElement.classList.add('booting');
  function pinTop() { if (!location.hash || location.hash === '#home') window.scrollTo(0, 0); window.dispatchEvent(new Event('scroll')); }
  pinTop();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinTop);
  [120, 400, 900].forEach(function (ms) { setTimeout(pinTop, ms); });
  window.addEventListener('load', function () { setTimeout(function () { pinTop(); document.documentElement.classList.remove('booting'); window.dispatchEvent(new Event('scroll')); }, 1900); });
  window.addEventListener('hashchange', show);
  window.addEventListener('hashchange', function () { window.dispatchEvent(new Event('scroll')); });
  show();
  window.addEventListener('load', function () {
    if (window.__homeScroll == null && !(location.hash === '' || location.hash === '#home')) window.scrollTo(0, 0);
    if (location.hash === '' || location.hash === '#home') window.scrollTo(0, 0);
  });

  document.addEventListener('pointermove', function (e) {
    var g = e.target.closest && e.target.closest('.glass');
    if (!g) return;
    var r = g.getBoundingClientRect();
    g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    g.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  var orbs = document.querySelectorAll('.orb[data-speed]'), ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      for (var i = 0; i < orbs.length; i++) orbs[i].style.translate = '0 ' + (y * parseFloat(orbs[i].getAttribute('data-speed'))) + 'px';
      ticking = false;
    });
  }, { passive: true });
})();

/* Clicking a project image opens the same project as its "View project" button. */
document.querySelectorAll('.prow').forEach(function (row) {
  var btn = row.querySelector('a.btn');
  var art = row.querySelector('.art');
  if (!btn || !art) return;
  art.setAttribute('role', 'link');
  art.setAttribute('tabindex', '0');
  art.addEventListener('click', function () { location.hash = btn.getAttribute('href'); });
  art.addEventListener('keydown', function (e) { if (e.key === 'Enter') location.hash = btn.getAttribute('href'); });
});

/* Once the name has finished drawing in, hovering it switches to outline; leaving fills it back in. */
(function () {
  var name = document.querySelector('.home-hero h1.name');
  if (!name) return;
  setTimeout(function () {
    var pending = [];
    name.querySelectorAll('.ps-p').forEach(function (p) { p.getAnimations().forEach(function (a) { pending.push(a.finished); }); });
    Promise.all(pending).catch(function () {}).then(function () { name.classList.add('ready'); });
    var paths = Array.prototype.slice.call(name.querySelectorAll('.ps-p'));
    var busy = false;
    function playIntro() {
      if (busy) return;
      busy = true;
      paths.forEach(function (p) {
        p.getAnimations().forEach(function (a) { a.cancel(); });
        var i = parseFloat(p.style.getPropertyValue('--i')) || 0;
        p.animate([
          { strokeDashoffset: 1, fill: 'transparent' },
          { strokeDashoffset: 0, fill: 'transparent' }
        ], { duration: 750, delay: i * 170 + 150, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'both' });
        p.animate([
          { fill: 'transparent' },
          { fill: '#1d1d1f' }
        ], { duration: 450, delay: i * 170 + 800, easing: 'ease', fill: 'both' });
      });
      setTimeout(function () { busy = false; }, 2600);
    }
    name.addEventListener('mouseenter', playIntro);
  }, 2900);
})();

/* Split each case study title into letters, grouped by word so words never break across lines. */
(function () {
  document.querySelectorAll('.view .cs-hero h1').forEach(function (h) {
    var text = h.dataset.raw || h.textContent;
    h.innerHTML = '';
    h.setAttribute('aria-label', text.replace(/\|/g, ' '));
    var idx = 0;
    var parts = text.split('|');
    var twoLine = parts.length === 2 && /^1,000 posts/.test(parts[0]);
    var wrapEl = h;
    if (twoLine) { wrapEl = document.createElement('span'); wrapEl.className = 'tl-wrap'; h.appendChild(wrapEl); }
    parts.forEach(function (line, ln) {
      var lineEl = wrapEl;
      if (twoLine) { lineEl = document.createElement('span'); lineEl.className = ln === 0 ? 'tl-posts' : 'tl-days'; wrapEl.appendChild(lineEl); }
      else if (ln > 0) { h.appendChild(document.createElement('br')); }
      var tokens = [];
      line.split(' ').forEach(function (word) {
        if (word === '#OrangeSponsersYou') { tokens.push('#OrangeSponsers'); tokens.push('\n'); tokens.push('You'); }
        else tokens.push(word);
      });
      tokens.forEach(function (word, w) {
        if (word === '\n') { var mb = document.createElement('br'); mb.className = 'm-br'; lineEl.appendChild(mb); return; }
        if (w > 0 && tokens[w - 1] !== '\n') lineEl.appendChild(document.createTextNode(' '));
        var wordEl = document.createElement('span');
        wordEl.className = 'cw';
        wordEl.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < word.length; i++) {
          var s = document.createElement('span');
          s.className = 'cl';
          s.style.setProperty('--i', idx++);
          s.textContent = word[i];
          wordEl.appendChild(s);
        }
        lineEl.appendChild(wordEl);
      });
    });
  });
})();

/* More projects carousel: side-swipe between slides, direction-aware. */
(function () {
  function setup(section) {
    var slides = Array.prototype.slice.call(section.querySelectorAll('.more-slide'));
    var dots = section.querySelectorAll('.more-dot');
    var i = 0;
    function paint(k, pos, visible) {
      var s = slides[k];
      s.style.transform = pos === 0 ? 'translate3d(0,0,0)' : 'translate3d(' + (pos * 100) + '%,0,0)';
      s.style.zIndex = visible ? 2 : 1;
      s.classList.toggle('on', visible);
    }
    function jumpTo(k, pos) {
      var s = slides[k];
      s.style.transition = 'none';
      paint(k, pos, pos === 0);
      void s.offsetWidth;
      s.style.transition = '';
    }
    for (var k = 0; k < slides.length; k++) { jumpTo(k, k === 0 ? 0 : 1); }
    function show(n, d) {
      var next = (n + slides.length) % slides.length;
      if (next === i) return;
      var dir = d || (next > i ? 1 : -1);
      paint(i, -dir, false);
      jumpTo(next, dir);
      paint(next, 0, true);
      i = next;
      for (var j = 0; j < dots.length; j++) { dots[j].classList.toggle('on', j === i); }
    }
    section.querySelector('.more-arrow.prev').addEventListener('click', function () { show(i - 1, -1); });
    section.querySelector('.more-arrow.next').addEventListener('click', function () { show(i + 1, 1); });
    for (var d = 0; d < dots.length; d++) { (function (idx) { dots[idx].addEventListener('click', function () { show(idx); }); })(d); }
  }
  document.querySelectorAll('.more').forEach(setup);
})();

(function () {
  // Videos: show controls on touch screens, where hover does nothing.
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('video').forEach(function (v) { v.controls = true; });
  }
  // Screenshots and diagrams: tap to enlarge.
  var sel = '.slot-image img, .col3-top img, .variants img, .arrow-stack img';
  function mark() { document.querySelectorAll(sel).forEach(function (i) { if (!i.closest('.variants, .cols3.swipe3')) i.classList.add('zoomable'); }); }
  mark();
  new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
  var box = document.getElementById('lightbox');
  var big = document.getElementById('lightbox-img');
  function close() { box.classList.remove('open'); big.removeAttribute('src'); }
  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest(sel);
    if (img && window.innerWidth <= 600 && !img.closest('.variants, .cols3.swipe3')) { big.src = img.src; big.alt = img.alt || ''; box.classList.add('open'); return; }
    if (e.target === box || e.target.id === 'lightbox-close') close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

(function () {
  var box = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  if (!box || !img) return;
  var tools = document.createElement('div');
  tools.className = 'lightbox-tools';
  tools.innerHTML = '<button type="button" id="lb-out" aria-label="Zoom out">&minus;</button><button type="button" id="lb-in" aria-label="Zoom in">+</button>';
  box.appendChild(tools);
  var s = 1, x = 0, y = 0, startD = 0, startS = 1, pan = null, lastTap = 0;
  function apply() { img.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; }
  function reset() { s = 1; x = 0; y = 0; apply(); }
  function clamp(v) { return Math.min(4, Math.max(1, v)); }
  function dist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
  box.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) { startD = dist(e.touches); startS = s; pan = null; }
    else if (e.touches.length === 1) {
      var now = Date.now();
      if (now - lastTap < 320) { s = s > 1 ? 1 : 2.5; if (s === 1) { x = 0; y = 0; } apply(); lastTap = 0; }
      else { lastTap = now; }
      pan = { x: e.touches[0].clientX - x, y: e.touches[0].clientY - y };
    }
  }, { passive: true });
  box.addEventListener('touchmove', function (e) {
    if (e.touches.length === 2 && startD) {
      e.preventDefault();
      s = clamp(startS * dist(e.touches) / startD);
      if (s === 1) { x = 0; y = 0; }
      apply();
    } else if (e.touches.length === 1 && pan && s > 1) {
      e.preventDefault();
      x = e.touches[0].clientX - pan.x;
      y = e.touches[0].clientY - pan.y;
      apply();
    }
  }, { passive: false });
  box.addEventListener('touchend', function (e) {
    if (e.touches.length === 0) { pan = null; startD = 0; if (s < 1.02) reset(); }
  }, { passive: true });
  box.addEventListener('wheel', function (e) {
    if (!box.classList.contains('open') || window.innerWidth > 600) return;
    e.preventDefault();
    s = clamp(s * (e.deltaY < 0 ? 1.1 : 1 / 1.1));
    if (s <= 1) { x = 0; y = 0; }
    apply();
  }, { passive: false });
  document.getElementById('lb-in').addEventListener('click', function (e) { e.stopPropagation(); s = clamp(s * 1.5); apply(); });
  document.getElementById('lb-out').addEventListener('click', function (e) { e.stopPropagation(); s = clamp(s / 1.5); if (s <= 1) { x = 0; y = 0; } apply(); });
  document.addEventListener('click', function (e) {
    var sel = '.slot-image img, .col3-top img, .variants img, .arrow-stack img';
    if (e.target.closest && e.target.closest(sel)) reset();
  }, true);
})();

(function () {
  var fab = document.querySelector('.home-fab');
  var ready = false;
  function sync() {
    var h = location.hash;
    document.body.classList.toggle('in-project', !!h && h !== '#home');
    if (!ready) { fab.classList.remove('is-compact'); return; }
    var y = window.scrollY, c = fab.classList.contains('is-compact');
    fab.classList.toggle('is-compact', c ? y > 60 : y > 120);
  }
  window.addEventListener('load', function () { setTimeout(function () { ready = true; sync(); }, 1200); });
  window.addEventListener('hashchange', sync);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();
