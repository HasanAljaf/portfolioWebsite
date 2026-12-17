# Portfolio Update: Summary of Changes

**Site:** hasanaljaf.com (static: `index.html`, `homeStyles.css`, `main.js`, `media/`)
**Branch:** `portfolio-update` (8 commits on top of `main`, one per task; not pushed, not merged)
**Date:** 2026-12-16

No frameworks, libraries or build tools were added. The four sections (Home, About, Projects, Contact) are unchanged in number and order.

---

## Git setup

The repo had no commits yet, so the existing files were first committed to `main` as **"Initial portfolio site"**. Each task was then committed on a new branch, `portfolio-update`, so every change can be reviewed or reverted on its own. To publish:

```bash
git checkout main
git merge portfolio-update
```

The original files use Windows (CRLF) line endings, and those were kept, so the diffs show only real changes. `.DS_Store` was left untracked. Consider adding it to a `.gitignore`.

| # | Commit | Task |
|---|--------|------|
| 1 | `9bc9209` | Fix markup and accessibility |
| 2 | `f26e5ff` | Fix CSS bugs |
| 3 | `489b3ba` | Rename and size the profile photo |
| 4 | `f386944` | Replace the About Me text |
| 5 | `e840324` | Restructure the Projects section |
| 6 | `12f6343` | Update the tech stack |
| 7 | `1d93040` | Update the contact form |
| 8 | `4e57102` | Rewrite `main.js` |

---

## Task 1: Markup and accessibility (`index.html`, `favicon.svg`)

- **Headings:** One `<h1>` ("Hasan Aljaf"). "About Me", "Projects" and "Let's Connect" are now `<h2>`. The tagline is now `<p class="hero-role">`, styled at `--fs-md` / weight 500 so it looks the same as before.
- **Head:** New title, `Hasan Aljaf | Software Developer`. Added the meta description. Removed the `language`, `format-detection` and `HandheldFriendly` meta tags.
- **Favicon:** New `favicon.svg`: the "H" logo, cleaned up (no `SVGRepo_*` groups, no empty `transform`), on a rounded `#324d67` square (`hsl(210, 35%, 30%)`, the nav color). Linked as `/favicon.svg`.
- **Menu button:** Added `aria-expanded="false"` and `aria-controls="nav-menu"`. `.nav-links` got `id="nav-menu"`. The label is now "Open menu" (previously "Open Menu").
- **Nav logo:** Wrapped in `<a class="logo" href="#Home" aria-label="Back to top">`, with `aria-hidden="true"` on the SVG. Added `.logo svg` sizing so it still shows at 45px on desktop. It stays hidden on mobile, as before.
- **Social links:** Added `aria-label="LinkedIn"` and `aria-label="GitHub"`, and `aria-hidden="true"` on their SVGs. Removed the GitHub `<title>` and `<desc>`.
- **Footer:** Now a `<footer>`. The text reads `© <span id="year"></span> Hasan Aljaf. Designed and built by me.`
- **Internal links:** Removed `rel="noopener noreferrer"` from "View My Work" and "Let's Connect".

## Task 2: CSS fixes (`homeStyles.css`)

- `font: 1rem;` → `font-size: var(--fs-base);` on the primary, secondary and accent buttons.
- Replaced `--shadow-color` with `--shadow-sm` and `--shadow-md`, and used them on the buttons, project cards and form button. Removed the stray `/*`.
- **Judgment call:** The broken shadow on `.social-icons svg` was **removed, not replaced**. It never rendered before, and a real `box-shadow` would draw a square box behind the round icons. The icons look the same as before.
- `scroll-margin-top: 4rem` on all four sections, with corrected comments.
- **Skill cards:** Removed the fixed height. Added `padding: 1rem 1.25rem` and `width: 100%`, with `max-width: 15.625rem` from 840px up. Removed the margin hacks.
- **Inputs:** The selector is now `.inputField input`, with `font: inherit`. The textarea also inherits Poppins.
- Added a visible `:focus-visible` outline on inputs and the message field.
- **Hamburger:** Animates into an "X" when `.is-active` is on (0.3s).
- **Reduced motion:** `prefers-reduced-motion` turns off smooth scrolling and transitions. It also cancels the hover lift and scale, which a transition-only rule would leave as a jump.

## Task 3: Profile photo

- `git mv "media/profile-photo 2.jpg" media/profile.jpg`
- `<img src="/media/profile.jpg" alt="Hasan Aljaf" width="420" height="420">`, matching the real 420×420 size. `height: auto` was added in CSS.
- The image itself was not edited.

## Task 4: About Me

- Both paragraphs were replaced with the exact text from the brief.
- **Apostrophes:** Straight `'` is now used everywhere in the file. The old curly `’` in the contact intro was converted.

## Task 5: Projects

- Replaced the three old cards with `<ul class="project-list">`, in this order: **Project 1** (placeholder), **Project 2** (placeholder), **Ecom Store**.
- Each placeholder card has a `TODO(hasan)` comment and bracketed placeholder text. Its button links to `#` for now.
- **Ecom Store:** Uses a `<span class="badge-soon">Coming soon</span>` pill (not a link). The card has a dashed border.
- **New CSS:** `.project-list`, `.project-stack` (small, muted), `.badge-soon`, `.project-card--soon`, and a white background on `.project-card`.

## Task 6: Tech stack

- **Frontend:** HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS
- **Backend:** Java (OOP), C
- **Tools:** Git / Git Bash, GitHub, VS Code, JetBrains IntelliJ, Claude & Claude Code
- **Markup:** Group titles are now `<h4>`. Items are `<ul class="skill-list">`. GitLab was removed.
- **CSS:** `.fs-sm-p` was replaced by `.skill-list li`, and a base `h4` rule was added.

## Task 7: Contact form

- **Fields:** Email is `type="email"` with `autocomplete="email"`. Name has `autocomplete="name"`.
- **Hidden fields:** `_subject` ("New message from hasanaljaf.com") and the `_gotcha` honeypot, which uses a new `.visually-hidden` utility (clip pattern).
- **Submit button:** Now `<button id="form-submit" type="submit">Send message</button>`. It keeps the old styles, plus `font-family: inherit` and a dimmed `:disabled` state.
- **Status message:** `<p id="form-status" role="status" aria-live="polite">` sits under the form.
- **Submission:** JavaScript sends the form with `fetch` and shows the result on the page. Without JavaScript, the form still posts to Formspree normally. The endpoint is unchanged, and the email address is not printed on the page.

## Task 8: `main.js`

The file was rewritten with fixed indentation and no `DOMContentLoaded` wrapper (the script loads with `defer`). It now:

1. Toggles the menu, keeping `.active`, `.is-active`, `aria-expanded` and the label ("Open menu" / "Close menu") in sync, using one `setMenuOpen()` helper.
2. Closes the menu when a nav link is clicked, resetting all of that state.
3. Closes the menu on Escape and moves focus back to the menu button.
4. Fills in the footer year.
5. Submits the form with `fetch`. The button shows "Sending…" while it sends. On success the form resets and a thank-you appears. On failure an error appears and the typed text is kept. The button is re-enabled either way.

---

## Checklist

These were tested in headless Chrome against a local server. **All 29 automated checks passed.** Screenshots were also reviewed at 375px and 1280px.

- [x] Only one `<h1>` on the page; no heading levels skipped (h1 → h2 → h3 → h4).
- [x] Favicon is served (`200`, `image/svg+xml`) and linked from the page.
- [x] Each nav link lands with the section title below the sticky nav, at 375px and 1280px.
- [x] Mobile menu opens and closes, `aria-expanded` and the label update, and Escape closes it and returns focus.
- [x] Skill cards grow with their content. Nothing overflows at 375px, and cards are at most 250px wide on desktop.
- [x] The "Coming soon" badge is a plain `<span>` with `cursor: default`. It isn't clickable and can't reload the page.
- [x] The contact form rejects an invalid email (no request is sent). It shows the thank-you on success and the error message on a network failure or non-OK response.
- [x] With JavaScript off, the form keeps its `action`, `method` and submit button, so it posts normally.
- [x] The footer shows the current year (2026).
- [x] No console errors.

**How the form was tested:** `fetch` was stubbed in the browser, so no test messages were sent to Formspree. Send one real message from the live site to confirm it reaches your inbox with the new subject line.

---

## Remaining placeholders (`TODO(hasan)`)

| File | Line | What to fill in |
|------|------|-----------------|
| `index.html` | 94 | Project 1: title, stack, two-sentence description, GitHub repo URL (currently `href="#"`) |
| `index.html` | 101 | Project 2: title, stack, two-sentence description, GitHub repo URL (currently `href="#"`) |

Also planned, but not a code TODO: swap in the tighter-cropped photo at `media/profile.jpg`. If its pixel size changes from 420×420, update the `width` and `height` attributes on the `<img>`.
