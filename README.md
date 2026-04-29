# Mohammad Arifur Rahman — Portfolio

A single-page portfolio site. Dark theme with a teal accent, animated graph-network hero,
six project cards, research highlights, experience timeline, education, and contact.

## How to run it

It's plain static HTML/CSS/JS — no build step.

**Just open `index.html` in a browser.** That's it.

If your browser is strict about loading local files, run a tiny static server instead:

```bash
# from the project folder
python -m http.server 8000
# then open http://localhost:8000
```

## File map

```
Portfolio_Rahman/
├── index.html               ← the shell. Mostly empty divs with IDs.
├── README.md                ← this file
└── assets/
    ├── css/
    │   ├── theme.css        ← design tokens (colors, radii, fonts) — the main style knob
    │   ├── base.css         ← reset + body + reveal animation
    │   ├── layout.css       ← .wrap, sections, responsive breakpoints
    │   ├── components.css   ← buttons, pills, icon buttons, back-to-top
    │   ├── nav.css          ← top nav + mobile menu
    │   ├── hero.css         ← hero only
    │   └── sections.css     ← about / skills / projects / research / experience / education / contact / footer
    ├── js/
    │   ├── config.js        ← ★ ALL content lives here — edit this to change text/links/projects
    │   ├── render.js        ← reads config.js and paints the DOM (don't usually need to edit)
    │   └── interactions.js  ← scroll spy, mobile menu, fade-ins, hero animation
    ├── images/
    │   └── rahman.jpeg      ← profile photo (used in the About avatar)
    └── docs/
        └── Arifur-Rahman-Resume-MLE.pdf
```

## Customizing the site

Two files cover 95% of customization:

### 1. `assets/js/config.js` — content (text, links, projects, etc.)

Open it. Every piece of user-facing text is in there, organized by section:

- `meta` — page title, brand name
- `hero` — eyebrow, name, role, tagline, CTAs, meta strip
- `socials` — GitHub, LinkedIn, email
- `about` — heading, avatar (photo or initials), paragraphs (use `**bold**` for emphasis), stats
- `skills` — four cards, each with an icon (`graph` / `data` / `grid` / `tools`), title, count, items
- `projects` — array of project cards (num, tag, domain, title, body, pills, link)
- `research` — array of research highlights with advisor, institution, dates, optional CTA
- `experience` — timeline items
- `education` — degree cards
- `contact` — heading, body, availability message
- `footer` — left + right text

**Add a new project**: copy any object inside `projects.items` and edit the fields.
**Change the resume link**: `hero.secondaryCta.href`. Currently set to your Google Drive link;
you can also point to `assets/docs/Arifur-Rahman-Resume-MLE.pdf` for an offline copy.
**Swap the photo**: drop a new file in `assets/images/` and update `about.avatar.photo`.
Set it to `null` and the avatar will fall back to the `initials`.

### 2. `assets/css/theme.css` — colors, fonts, radii

Open it. The whole color system is three teal CSS variables:

```css
--teal:      #00B4A6;
--teal-soft: rgba(0, 180, 166, 0.12);
--teal-line: rgba(0, 180, 166, 0.35);
```

Change the hex / rgba values to recolor the whole site. Same for backgrounds (`--bg`, `--card`),
text (`--text`, `--text-dim`, `--text-mute`), or geometry (`--radius`, `--max`).

Fonts come from Google Fonts (Inter + JetBrains Mono). To swap families, update the
`<link>` in `index.html` and the `--font-sans` / `--font-mono` values in `theme.css`.

## Customizing structure (rare)

Only needed if you want to add a new section, change the nav order, or restructure markup:

- **Add a section**: add a `<section>` shell to `index.html`, a `render*` function in `render.js`,
  the corresponding data block in `config.js`, and a CSS block in `assets/css/sections.css`.
- **Reorder nav**: edit `NAV_DESKTOP` and `NAV_MOBILE` arrays at the top of `render.js`.
- **Add a new skill icon**: append an entry to `ICONS.skill` in `render.js`, then reference its key
  in `config.js` (e.g. `icon: "myNewIcon"`).

## Notes

- All inline content rendered from config is HTML-escaped, so quotes, ampersands, and tags
  in your text are safe.
- Use `**double asterisks**` inside `about.paragraphs` and `contact.body` for white-bold emphasis;
  other fields are plain strings.
- The animated graph-network background and scroll-spy nav need no configuration —
  they auto-adapt to any content / viewport.
