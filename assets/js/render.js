/* ============================================================================
 * RENDER — paint the DOM from config.js.
 *
 * One function per section. All HTML lives here, all data lives in config.js.
 * Edit config.js to change content; only edit this file to change structure.
 * ==========================================================================*/

(function () {
  const C = window.PORTFOLIO_CONFIG;
  if (!C) {
    console.error('[render] PORTFOLIO_CONFIG not found. Did config.js load before render.js?');
    return;
  }

  /* -------------------- helpers -------------------- */

  // Escape HTML to keep arbitrary user content from injecting markup.
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  // Replace **bold** spans with <strong> after escaping.
  const richText = (s) =>
    esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  const set = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  /* -------------------- icons -------------------- */

  const ICONS = {
    arrowUpRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>',
    arrowRight:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></svg>',
    download:     '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    play:         '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    mail:         '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 7l9 6 9-6"/></svg>',
    mailSm:       '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 7l9 6 9-6"/></svg>',
    github:       '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56C20.22 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>',
    githubSm:     '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56C20.22 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>',
    githubBtn:    '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56C20.22 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>',
    linkedin:     '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
    linkedinBtn:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
    file:         '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
    sparkle:      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"/></svg>',
    sun:          '<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon:         '<svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    scholar:      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L1 8l4 2.18v6L12 20l7-3.82v-6l2-1.09V17h2V8L12 2zm6.82 6L12 11.72 5.18 8 12 4.28 18.82 8zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>',
    orcid:        '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 18.63H5.63V7.37h1.75v11.26zM6.5 6.33c-.63 0-1.13-.5-1.13-1.13 0-.63.5-1.13 1.13-1.13.63 0 1.13.5 1.13 1.13 0 .63-.5 1.13-1.13 1.13zm12.13 12.3h-3.94V7.37h3.75c3.44 0 5 2.37 5 5.63 0 3.57-2.25 5.63-4.81 5.63zm-.19-9.75H17.1v8.13h1.44c2 0 3.09-1.37 3.09-4.06 0-2.5-1.13-4.07-3.19-4.07z"/></svg>',
    s2:           '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>',
    cite:         '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21v-4a4 4 0 0 1 4-4h4"/><path d="M7 7v4M11 7v4"/><path d="M21 21v-4a4 4 0 0 0-4-4h-4"/><path d="M17 7v4M21 7v4"/></svg>',
    /* Skill-card icons — lookup by config "icon" key. */
    skill: {
      nlp:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12H5.5L4 17.5V4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="12" x2="13" y2="12"/></svg>',
      graph: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="4" cy="6" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="20" cy="18" r="2"/><path d="M6 6l3 4M6 18l3-4M18 6l-3 4M18 18l-3-4"/></svg>',
      data:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"/></svg>',
      grid:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4"/></svg>',
      tools: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    },
  };

  /* -------------------- nav -------------------- */

  // Sections that appear in the nav (order = display order).
  const NAV_DESKTOP = ['about', 'publications', 'interests', 'projects', 'experience'];
  const NAV_MOBILE  = ['about', 'publications', 'interests', 'projects', 'skills', 'experience', 'education', 'contact'];

  function navLabel(id) {
    if (id === 'publications') return 'Papers';
    if (id === 'interests')    return 'Interests';
    return id.charAt(0).toUpperCase() + id.slice(1);
  }

  function renderNav() {
    document.title = C.meta.pageTitle;
    set('brandMark', esc(C.meta.brandShort));
    set('brandFull', esc(C.meta.brandFull));

    const desktop = NAV_DESKTOP
      .map(id => `<a href="#${id}" data-section="${id}">${navLabel(id)}</a>`).join('') +
      `<a href="#contact" class="nav-cta">Get in touch ${ICONS.arrowUpRight}</a>`;
    set('navLinks', desktop);

    // Inject sun+moon icons into the always-visible theme toggle (in static HTML).
    const tt = document.getElementById('themeToggle');
    if (tt) tt.innerHTML = ICONS.sun + ICONS.moon;

    const mobile = NAV_MOBILE
      .map(id => `<a href="#${id}" data-section="${id}">${navLabel(id)}</a>`).join('');
    set('mobileMenu', mobile);
  }

  /* -------------------- hero -------------------- */

  function renderHeroSocials() {
    const s = C.socials;
    const opt = (url, label, icon) => url
      ? `<a class="icon-btn" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">${icon}</a>`
      : '';
    const html = `
      <a class="icon-btn" href="${esc(s.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
      <a class="icon-btn" href="${esc(s.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
      ${opt(s.scholar,         'Google Scholar',   ICONS.scholar)}
      ${opt(s.orcid,           'ORCID',            ICONS.orcid)}
      ${opt(s.semanticScholar, 'Semantic Scholar', ICONS.s2)}
      <a class="icon-btn" href="mailto:${esc(s.email)}" aria-label="Email">${ICONS.mailSm}</a>
    `;
    set('heroSocials', html);
  }

  function renderHero() {
    const h = C.hero;
    const meta = h.meta.map(m => `<span><strong>${esc(m.strong)}</strong> ${esc(m.rest)}</span>`).join('');

    const text = `
      <div class="hero-text">
        <span class="hero-eyebrow"><span class="dot"></span> ${esc(h.eyebrow)}</span>
        <h1>${esc(h.nameLine1)}<br/>${esc(h.nameLine2)}</h1>
        <p class="hero-role">${esc(h.role)} <span class="accent">${esc(h.roleAccent)}</span> ${esc(h.roleAfter)}</p>
        <p class="hero-tag">${esc(h.tagline)}</p>
        <div class="hero-cta">
          <a href="${esc(h.primaryCta.href)}" class="btn btn-primary">
            ${esc(h.primaryCta.label)} ${ICONS.arrowRight}
          </a>
          <a href="${esc(h.secondaryCta.href)}" class="btn btn-ghost" target="_blank" rel="noopener" id="resumeBtn">
            ${ICONS.download}
            ${esc(h.secondaryCta.label)}
          </a>
        </div>
        <div class="hero-meta">${meta}</div>
      </div>
    `;

    const portrait = h.photo
      ? `
        <div class="hero-portrait">
          <div class="hero-portrait-ring">
            <img src="${esc(h.photo)}" alt="${esc(h.photoAlt || C.meta.brandFull)}" />
          </div>
        </div>
      `
      : '';

    const wrap = document.getElementById('heroWrap');
    if (wrap) {
      wrap.classList.toggle('has-portrait', !!h.photo);
      wrap.innerHTML = text + portrait;
    }
  }

  /* -------------------- news ribbon -------------------- */

  function renderNews() {
    if (!C.news || !C.news.items || !C.news.items.length) return;
    const n = C.news;
    const items = n.items.map(i => `
      <a class="news-item" href="${esc(i.href || '#')}">
        <span class="news-date mono">${esc(i.date)}</span>
        <span class="news-text">${richText(i.text)}</span>
      </a>
    `).join('');

    set('newsWrap', `
      <div class="news-inner reveal">
        <span class="news-label mono">${ICONS.sparkle} <span>${esc(n.label)}</span></span>
        <div class="news-items">${items}</div>
      </div>
    `);
  }

  /* -------------------- about -------------------- */

  function renderAbout() {
    const a = C.about;

    const avatarInner = a.avatar.photo
      ? `<img src="${esc(a.avatar.photo)}" alt="${esc(C.meta.brandFull)}" />`
      : esc(a.avatar.initials);

    const stats = a.stats.map(s => `
      <div class="stat">
        <div class="v">${esc(s.value)}${s.unit ? `<span class="unit">${esc(s.unit)}</span>` : ''}</div>
        <div class="l">${esc(s.label)}</div>
      </div>
    `).join('');

    const paragraphs = a.paragraphs.map(p => `<p>${richText(p)}</p>`).join('');

    set('aboutWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(a.eyebrowNum)} /</span> About</div>
        <h2>${esc(a.heading)}</h2>
      </div>

      <div class="about reveal">
        <div class="avatar-stack">
          <div class="avatar ${a.avatar.photo ? 'has-photo' : ''}" aria-hidden="true">${avatarInner}</div>
          <div class="avatar-info">
            <div class="where">${esc(a.avatar.location)}</div>
            <div>${esc(a.avatar.note)}</div>
          </div>
        </div>

        <div>
          ${paragraphs}
          ${stats ? `<div class="about-stats">${stats}</div>` : ''}
        </div>
      </div>
    `);
  }

  /* -------------------- publications -------------------- */

  function renderPublications() {
    const p = C.publications;
    if (!p || !p.items || !p.items.length) return;

    const items = p.items.map((pub, i) => {
      const highlights = (pub.highlights || []).map(h => `<li>${richText(h)}</li>`).join('');
      const pills = (pub.pills || []).map(t => `<span class="pill">${esc(t)}</span>`).join('');
      const links = (pub.links || []).map(l => {
        const ic = l.kind === 'demo' ? ICONS.play
                 : l.kind === 'pdf'  ? ICONS.file
                 : ICONS.githubSm;
        return `<a class="pub-link" href="${esc(l.href)}" target="_blank" rel="noopener">${ic} ${esc(l.label)}</a>`;
      }).join('');

      const bibtexBlock = pub.bibtex ? `
          <details class="pub-bibtex">
            <summary>${ICONS.cite} BibTeX</summary>
            <pre><code>${esc(pub.bibtex)}</code></pre>
          </details>` : '';
      return `
        <article class="pub reveal pub--${esc(pub.status)}">
          <div class="pub-top">
            <span class="pub-index mono">${String(i + 1).padStart(2, '0')}</span>
            <span class="pub-status pub-status--${esc(pub.status)}">${esc(pub.statusLabel)}</span>
            <span class="pub-venue mono">${esc(pub.venue)}</span>
          </div>
          <h3 class="pub-title">${esc(pub.title)}</h3>
          <div class="pub-authors">${richText(pub.authors)}</div>
          <p class="pub-body">${esc(pub.body)}</p>
          ${highlights ? `<ul class="pub-highlights">${highlights}</ul>` : ''}
          <div class="pub-foot">
            <div class="pub-pills">${pills}</div>
            <div class="pub-links">${links}</div>
          </div>
          ${bibtexBlock}
        </article>
      `;
    }).join('');

    set('publicationsWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(p.eyebrowNum)} /</span> Publications</div>
        <h2>${esc(p.heading)}</h2>
        <p>${esc(p.intro)}</p>
      </div>
      <div class="pub-list">${items}</div>
    `);
  }

  /* -------------------- research interests -------------------- */

  function renderInterests() {
    const r = C.interests;
    if (!r || !r.items || !r.items.length) return;

    const items = r.items.map((it, i) => `
      <div class="interest reveal">
        <div class="interest-num mono">${String(i + 1).padStart(2, '0')}</div>
        <div class="interest-body">
          <h3>${esc(it.title)}</h3>
          <p>${esc(it.body)}</p>
        </div>
      </div>
    `).join('');

    set('interestsWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(r.eyebrowNum)} /</span> Research Interests</div>
        <h2>${esc(r.heading)}</h2>
        ${r.intro ? `<p>${esc(r.intro)}</p>` : ''}
      </div>
      <div class="interest-grid">${items}</div>
    `);
  }

  /* -------------------- skills -------------------- */

  function renderSkills() {
    const s = C.skills;

    const cards = s.cards.map(card => `
      <div class="skill-card reveal">
        <div class="skill-head">
          <div class="skill-icon">${ICONS.skill[card.icon] || ICONS.skill.tools}</div>
          <h3>${esc(card.title)}</h3>
          <span class="count">${esc(card.countLabel)}</span>
        </div>
        <div class="pill-row">
          ${card.items.map(i => `<span class="pill">${esc(i)}</span>`).join('')}
        </div>
      </div>
    `).join('');

    set('skillsWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(s.eyebrowNum)} /</span> Skills</div>
        <h2>${esc(s.heading)}</h2>
        <p>${esc(s.intro)}</p>
      </div>
      <div class="skill-grid">${cards}</div>
    `);
  }

  /* -------------------- projects -------------------- */

  function renderProjects() {
    const p = C.projects;

    const items = p.items.map(it => {
      const highlights = (it.highlights || []).map(h => `<li>${richText(h)}</li>`).join('');
      return `
        <article class="proj reveal">
          <div class="proj-tag-row">
            <span class="proj-num mono">${esc(it.num)}</span>
            <span>${esc(it.tag)}</span>
            <span class="proj-domain">${esc(it.domain)}</span>
          </div>
          <h3>${esc(it.title)}</h3>
          <p>${esc(it.body)}</p>
          ${highlights ? `<ul class="proj-highlights">${highlights}</ul>` : ''}
          <div class="proj-foot">
            <div class="proj-pills">
              ${it.pills.map(t => `<span class="pill">${esc(t)}</span>`).join('')}
            </div>
            <a class="proj-link" href="${esc(it.link)}" target="_blank" rel="noopener">
              ${ICONS.githubSm}
              ${esc(it.linkLabel || 'Code')}
            </a>
          </div>
        </article>
      `;
    }).join('');

    set('projectsWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(p.eyebrowNum)} /</span> Selected Projects</div>
        <h2>${esc(p.heading)}</h2>
        <p>${esc(p.intro)}</p>
      </div>
      <div class="proj-grid">${items}</div>
    `);
  }

  /* -------------------- experience -------------------- */

  function renderExperience() {
    const e = C.experience;

    const items = e.items.map(it => {
      const body = (it.bullets && it.bullets.length)
        ? `${it.context ? `<p class="tl-context">${richText(it.context)}</p>` : ''}
           <ul class="tl-bullets">
             ${it.bullets.map(b => `<li>${richText(b)}</li>`).join('')}
           </ul>`
        : `<p>${esc(it.body || '')}</p>`;
      return `
        <div class="tl-item">
          <div class="tl-time">${esc(it.when)}</div>
          <h3>${esc(it.title)} <span class="at">— ${esc(it.company)}</span>${it.place ? ` <span class="at">· ${esc(it.place)}</span>` : ''}</h3>
          ${body}
          <div class="pill-row">
            ${it.pills.map(t => `<span class="pill dim">${esc(t)}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');

    set('experienceWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(e.eyebrowNum)} /</span> Experience</div>
        <h2>${esc(e.heading)}</h2>
      </div>
      <div class="timeline reveal">${items}</div>
    `);
  }

  /* -------------------- education -------------------- */

  function renderEducation() {
    const e = C.education;

    const items = e.items.map(it => `
      <article class="edu reveal">
        <div class="edu-head">
          <span class="deg">${esc(it.degree)}</span>
          ${it.gpa ? `<span class="gpa">${esc(it.gpa)}</span>` : ''}
        </div>
        <h3>${esc(it.school)}</h3>
        <div class="school">${esc(it.place)}</div>
        <div class="when">${esc(it.when)}</div>
      </article>
    `).join('');

    set('educationWrap', `
      <div class="section-head reveal">
        <div class="section-eyebrow"><span class="num">${esc(e.eyebrowNum)} /</span> Education</div>
        <h2>${esc(e.heading)}</h2>
      </div>
      <div class="edu-grid">${items}</div>
    `);
  }

  /* -------------------- contact + footer -------------------- */

  function renderContact() {
    const c = C.contact;
    const f = C.footer;
    const s = C.socials;

    set('contactWrap', `
      <div class="contact-card reveal">
        <h2>${esc(c.headingBefore)}<span class="accent">${esc(c.headingAccent)}</span>${esc(c.headingAfter)}</h2>
        <p>${richText(c.body)}</p>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:${esc(s.email)}">
            ${ICONS.mail}
            ${esc(s.email)}
          </a>
          <a class="btn btn-ghost" href="${esc(s.linkedin)}" target="_blank" rel="noopener">
            ${ICONS.linkedinBtn}
            LinkedIn
          </a>
          <a class="btn btn-ghost" href="${esc(s.github)}" target="_blank" rel="noopener">
            ${ICONS.githubBtn}
            GitHub
          </a>
        </div>
        <div class="availability">
          <span class="dot"></span>
          ${esc(c.availability)}
        </div>
      </div>

      <footer>
        <div>${esc(f.left)}</div>
        <div class="mono">${esc(f.right)}</div>
      </footer>
    `);
  }

  /* -------------------- run -------------------- */

  renderNav();
  renderHeroSocials();
  renderHero();
  renderNews();
  renderAbout();
  renderPublications();
  renderInterests();
  renderProjects();
  renderSkills();
  renderExperience();
  renderEducation();
  renderContact();

})();
