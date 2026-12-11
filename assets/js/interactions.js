/* ============================================================================
 * INTERACTIONS — runs after render.js paints the DOM.
 *
 *  - Nav scroll background + scroll-spy active link
 *  - Mobile menu toggle
 *  - Back-to-top button visibility + click
 *  - IntersectionObserver fade-ins for `.reveal`
 *  - Animated graph-network background in the hero
 * ==========================================================================*/

(function () {

  /* ============ NAV: scroll background + scroll-spy ============ */
  const nav = document.getElementById('nav');
  const topBtn = document.getElementById('topBtn');
  const allNavLinks = document.querySelectorAll('[data-section]');
  const sections = ['about', 'publications', 'interests', 'projects', 'skills', 'experience', 'education', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 12);
    topBtn.classList.toggle('visible', y > 600);

    // Active section: the last section whose top has crossed ~32% of viewport.
    let active = null;
    const probe = y + window.innerHeight * 0.32;
    for (const s of sections) {
      if (s.offsetTop <= probe) active = s.id;
    }
    allNavLinks.forEach(a => {
      a.classList.toggle('active', a.dataset.section === active);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ MOBILE MENU ============ */
  const menuBtn = document.getElementById('menuBtn');
  const menuIcon = document.getElementById('menuIcon');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    mobileMenu.classList.toggle('open', open);
    menuIcon.innerHTML = open
      ? '<line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/>'
      : '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
  }
  menuBtn.addEventListener('click', () => setMenu(!menuOpen));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ============ TOP BUTTON ============ */
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ============ FADE-INS ============ */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ============ HERO ANIMATED GRAPH NETWORK ============ */
  (function () {
    const svg = document.getElementById('heroNet');
    if (!svg) return;
    let W = 0, H = 0;
    let nodes = [];
    const NODE_COUNT = 38;
    const LINK_DIST  = 170;

    function size() {
      const r = svg.getBoundingClientRect();
      W = r.width; H = r.height;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    }

    function init() {
      size();
      nodes = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r:  Math.random() < 0.18 ? 2.6 : 1.6,
          big: Math.random() < 0.18,
        });
      }
    }

    let mx = -9999, my = -9999;
    window.addEventListener('mousemove', (e) => {
      const r = svg.getBoundingClientRect();
      if (e.clientY <= r.bottom) { mx = e.clientX - r.left; my = e.clientY - r.top; }
      else                       { mx = -9999; my = -9999; }
    });
    window.addEventListener('resize', init);

    function frame() {
      // re-render entire SVG content each frame (cheap at this count)
      let s = '';

      // links + integrate motion
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;

        // gentle mouse repulsion
        const dxm = a.x - mx, dym = a.y - my;
        const dm2 = dxm * dxm + dym * dym;
        if (dm2 < 22000) {
          const dm = Math.sqrt(dm2) + 0.001;
          a.x += (dxm / dm) * 0.5;
          a.y += (dym / dm) * 0.5;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            const op = (1 - d / LINK_DIST) * 0.35;
            s += `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="rgba(0,180,166,${op.toFixed(3)})" stroke-width="0.7"/>`;
          }
        }
      }
      // nodes
      for (const n of nodes) {
        if (n.big) {
          s += `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r + 3}" fill="rgba(0,180,166,0.08)"/>`;
          s += `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r}" fill="rgba(0,180,166,0.95)"/>`;
        } else {
          s += `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r}" fill="rgba(94,230,216,0.55)"/>`;
        }
      }
      svg.innerHTML = s;
      requestAnimationFrame(frame);
    }

    init();
    requestAnimationFrame(frame);
  })();

  /* ============ THEME TOGGLE ============
   * Dark is the default. Saved choice lives in localStorage['theme'].
   * The initial theme is applied inline in <head> (see index.html) to avoid
   * a flash on load; here we just wire the toggle click. */
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const next = html.dataset.theme === 'light' ? 'dark' : 'light';
      html.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (_) {}
    });
  }
  // Enable smooth transitions only after first paint so the initial render
  // doesn't flicker between the two themes.
  requestAnimationFrame(() => document.documentElement.classList.add('theme-ready'));

})();
