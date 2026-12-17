# Brief: Portfolio website update (hasanaljaf.com)

## Context for Claude Code

This is a static, informational portfolio site. It has no build step and no framework: just `index.html`, `homeStyles.css`, `main.js` and a `media/` folder. Keep it that way. **Don't add frameworks, libraries, a bundler or new sections.** The four sections stay as they are: Home, About, Projects, Contact.

Work through the tasks below in order. Commit after each numbered task with a short, descriptive message, so each change is easy to review and revert.

When you're done, list any placeholders still left in the code (search for `TODO(hasan)`).

---

## Task 1: Fix markup and accessibility

**File:** `index.html`

1. **Heading levels.** Keep the single `<h1>` for "Hasan Aljaf" in the hero. Change the section titles "About Me", "Projects" and "Let's Connect" from `<h1>` to `<h2>`. Change the hero tagline "Full-Stack Developer" from `<h3>` to a `<p class="hero-role">` and style it in CSS at about the same size, so the headings don't skip a level.
   - Project titles become `<h3>` (see Task 5). "Technical Skills" is already an `<h3>`; leave it.
2. **Page title and description.** Change `<title>` to `Hasan Aljaf | Software Developer`. Add `<meta name="description" content="Hasan Aljaf, a Software Engineering student who builds web apps with TypeScript, React and Next.js.">`. Remove the `language`, `format-detection` and `HandheldFriendly` meta tags, which do nothing useful here.
3. **Favicon.** The current data URI is cut off, so the favicon is broken. Create `favicon.svg` in the site root from the existing "H" logo SVG in the nav (clean it up: drop the `SVGRepo_*` groups and the empty `transform`). Give it a dark background square (`var(--nav-footer-bg)` value: `hsl(210, 35%, 30%)`) so it shows on light browser tabs. Link it with `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`.
4. **Menu button.** Add `aria-expanded="false"` and `aria-controls="nav-menu"` to `.menu-toggle`, and `id="nav-menu"` to `.nav-links`. Task 8 updates the JS to keep `aria-expanded` in sync.
5. **Nav logo.** Add `aria-hidden="true"` to the logo SVG, or wrap it in `<a href="#Home" aria-label="Back to top">`. Prefer the link.
6. **Social icon links.** Add `aria-label="LinkedIn"` and `aria-label="GitHub"` to the two icon links, and `aria-hidden="true"` to the SVGs inside them. Remove the leftover `<title>Github-color</title>` and `<desc>` elements from the GitHub SVG.
7. **Footer.** Replace `<section class="footer">` with `<footer class="footer">`. Change the text to:
   `© <span id="year"></span> Hasan Aljaf. Designed and built by me.`
   Task 8 fills in the year.
8. **Internal links.** Remove `rel="noopener noreferrer"` from the "View My Work" and "Let's Connect" buttons. It only matters for links that open a new tab.

## Task 2: Fix CSS bugs

**File:** `homeStyles.css`

1. **`font: 1rem` does nothing.** In `.primary-button`, `.secondary-button` and `.accent-button`, replace `font: 1rem;` with `font-size: var(--fs-base);`.
2. **Broken shadow variable.** `--shadow-color` holds two bare colors, so `box-shadow: var(--shadow-color)` on `.social-icons svg` is invalid. Replace the variable with real shadows:
   ```css
   --shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.05), 0 8px 20px rgba(0, 0, 0, 0.08);
   --shadow-md: 0 4px 10px rgba(0, 0, 0, 0.05), 0 12px 28px rgba(0, 0, 0, 0.12);
   ```
   Use them in place of the repeated shadow values across the buttons, cards and form button. Remove the stray `/*` on the line after `--shadow-color` (it only works by accident because the next comment closes it).
3. **Sections hide under the sticky nav.** The nav is `4rem` tall, but `.about-me`, `.projects` and `.contact` use `scroll-margin-top: 1rem`, so their titles slide under it. Set all four sections to `scroll-margin-top: 4rem` and fix the wrong `/* 48px */` comments.
4. **Skill cards overflow.** `.skill-group` has a fixed `height: 9.375rem`, which will overflow with the new tech stack. Remove the fixed height, add `padding: 1rem 1.25rem` and remove the `margin-left` / `margin-top` hacks on `.skills-group-title` and `.fs-sm-p`. Let width be `100%` with a `max-width: 15.625rem` on desktop, so the cards are full width on mobile.
5. **Email input styling.** The `#name, #email` rule will still match after Task 7, but change it to `.inputField input` so every text input is styled the same way. Give the inputs `font: inherit` so they use Poppins.
6. **Focus styles for form fields.** Add a visible focus state:
   ```css
   .inputField input:focus-visible,
   .message-field:focus-visible {
     outline: 2px solid var(--accent-one);
     outline-offset: 2px;
   }
   ```
7. **Hamburger "X" state.** `main.js` toggles `.is-active` on the menu button, but no CSS uses it. Either add a simple animation (top and bottom bars rotate into an X, middle bar fades) or remove the toggle from the JS. Prefer adding the animation, kept short (0.3s).
8. **Reduced motion.** Wrap the hover `transform` effects and `scroll-behavior: smooth` in a check, or add:
   ```css
   @media (prefers-reduced-motion: reduce) {
     html { scroll-behavior: auto; }
     *, *::before, *::after { transition: none !important; }
   }
   ```

## Task 3: Rename and size the profile photo

1. Rename `media/profile-photo 2.jpg` to `media/profile.jpg` (use `git mv` so history follows it). The space in the name is fragile in URLs.
2. Update the `src` in `index.html`. Change the alt text to `alt="Hasan Aljaf"`.
3. Add `width` and `height` attributes that match the image's real pixel size, so the layout doesn't jump while it loads. Keep `max-width: 100%` and add `height: auto` in CSS.
4. Hasan will crop the photo tighter and drop it in at the same path. Don't edit the image.

## Task 4: Replace the About Me text

**File:** `index.html`, `#About` section

Replace both existing paragraphs with this text exactly (no emojis, no class year):

```html
<p>
  I'm Hasan, a Software Engineering student at Vermont State University who likes
  building things to see if they work. Most of my ideas start as "what if I tried…"
  and end up as a repo.
</p>
<p>
  I work mostly in TypeScript, React and Next.js, and I've been digging into C and
  Java to understand what happens under the hood. When I'm not in class, I'm learning
  a new tool or breaking an old project to rebuild it better.
</p>
```

Use straight apostrophes or `&rsquo;` consistently across the file. Pick one and apply it everywhere.

## Task 5: Restructure the Projects section

**File:** `index.html`, `#Projects` section, plus CSS for the new elements

Remove all three current cards (Writing Blog, Ecom Store, Student Database). Replace them with three cards in this order: Project 1, Project 2, Ecom Store.

### Card structure

Every card uses the same markup. Wrap the cards in a list for better semantics:

```html
<ul class="project-list">
  <li class="project-card">
    <h3>PROJECT_TITLE</h3>
    <p class="project-stack">TECH • TECH • TECH</p>
    <p class="project-desc">TWO SENTENCES MAX.</p>
    <a class="accent-button"
       href="GITHUB_URL"
       target="_blank"
       rel="noopener noreferrer">
      View on GitHub
    </a>
  </li>
</ul>
```

- Style `.project-list` with `list-style: none` and the same `gap: 1rem` column layout.
- Style `.project-stack` small and muted (`var(--fs-sm)`, `var(--muted-text)`), like the skill items.
- Add `background-color: var(--surface-light)` to `.project-card` so it matches the skill cards.

### Cards 1 and 2: placeholders

The two new projects aren't decided yet. Use clearly marked placeholders and a comment on each card so they're easy to find:

```html
<!-- TODO(hasan): replace with Project 1 title, stack, description and repo URL -->
<li class="project-card">
  <h3>[Project 1 title]</h3>
  <p class="project-stack">[Stack, e.g. TypeScript • Next.js • Tailwind CSS]</p>
  <p class="project-desc">[Sentence 1: what it does.] [Sentence 2: what I learned or what's interesting about it.]</p>
  <a class="accent-button" href="#" target="_blank" rel="noopener noreferrer">View on GitHub</a>
</li>
```

Do the same for Project 2. Don't invent project names, stacks or URLs.

### Card 3: Ecom Store ("Coming soon")

The Ecom Store hasn't been built, so it gets a non-clickable badge instead of a button. The old `href=""` links reloaded the page; don't use an `<a>` here at all.

```html
<li class="project-card project-card--soon">
  <h3>Ecom Store</h3>
  <p class="project-stack">TypeScript • Next.js • Tailwind CSS</p>
  <p class="project-desc">
    An online clothing store I'm designing and building from scratch, with real
    checkout and payments. It's my excuse to practice branding, UX and product
    workflows on something people can actually buy from.
  </p>
  <span class="badge-soon">Coming soon</span>
</li>
```

Style `.badge-soon` as a pill: small text, `var(--muted-text)` color, `1px solid var(--divider-border)` border, `border-radius: 999px`, `padding: 0.25rem 0.75rem`, no shadow, no hover effect, `cursor: default`. Optionally give `.project-card--soon` a dashed border so it reads as "not ready yet".

## Task 6: Update the tech stack

**File:** `index.html`, `.skills-content`

Replace the `<br>`-separated paragraphs with lists. Use this content:

```html
<div class="skill-group">
  <h4 class="skills-group-title">Frontend</h4>
  <ul class="skill-list">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
    <li>TypeScript</li>
    <li>React</li>
    <li>Next.js</li>
    <li>Tailwind CSS</li>
  </ul>
</div>
<div class="skill-group">
  <h4 class="skills-group-title">Backend</h4>
  <ul class="skill-list">
    <li>Java (OOP)</li>
    <li>C</li>
  </ul>
</div>
<div class="skill-group">
  <h4 class="skills-group-title">Tools</h4>
  <ul class="skill-list">
    <li>Git / Git Bash</li>
    <li>GitHub</li>
    <li>VS Code</li>
    <li>JetBrains IntelliJ</li>
    <li>Claude &amp; Claude Code</li>
  </ul>
</div>
```

- GitLab is removed. "Object-Oriented Programming" is folded into "Java (OOP)".
- Move the `.fs-sm-p` styles onto `.skill-list li` (small, muted) and give `.skill-list` `list-style: none`. Remove `.fs-sm-p` if nothing else uses it.
- If `h4` styling is needed, add a base `h4` rule (`font-size: var(--fs-base); font-weight: 500;`).

## Task 7: Update the contact form

**Files:** `index.html`, `homeStyles.css`, `main.js`

Keep Formspree and the existing endpoint (`https://formspree.io/f/xanrjyzq`). Don't print the email address on the page.

1. **Email input type.** Change `<input type="text" id="email" ...>` to `type="email"` and add `autocomplete="email"`. Add `autocomplete="name"` to the name input.
2. **Subject line.** Add a hidden field so the emails are easy to spot in the inbox:
   `<input type="hidden" name="_subject" value="New message from hasanaljaf.com">`
3. **Spam honeypot.** Add Formspree's honeypot field, hidden from people and screen readers:
   ```html
   <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="visually-hidden" aria-hidden="true">
   ```
   Add a `.visually-hidden` utility class to the CSS (the standard clip pattern, not `display: none`).
4. **Submit button.** Change `<input id="form-submit" type="submit">` to `<button id="form-submit" type="submit">Send message</button>`, and keep the existing `#form-submit` styles.
5. **Stay on the page after sending.** Instead of a redirect to Formspree's page, submit with `fetch` and show a message inline. This works on Formspree's free plan. Add a status element under the form:
   ```html
   <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
   ```
   In `main.js`, intercept the submit:
   - `event.preventDefault()`, disable the button and change its text to "Sending…".
   - `fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })`.
   - On `response.ok`: reset the form and show "Thanks! Your message is on its way. I'll get back to you soon."
   - On error or network failure: show "Something went wrong. Please try again, or reach me on LinkedIn." Keep what the person typed.
   - Re-enable the button and restore its text in both cases.
   - Without JavaScript, the form must still submit normally (it will, since `action` and `method` stay on the form).
6. **Social links.** Keep the LinkedIn and GitHub icons next to the submit button, with the `aria-label`s from Task 1.

## Task 8: Update `main.js`

Rewrite the file so it's tidy and does these five things:

1. **Menu toggle.** On click, toggle `.active` on `.nav-links` and `.is-active` on `.menu-toggle`, and set `aria-expanded` to `"true"` or `"false"` to match. Update `aria-label` between "Open menu" and "Close menu".
2. **Close on link click.** When a nav link is clicked, close the menu and reset `aria-expanded`, `aria-label` and `.is-active` too (the current code only removes `.active`).
3. **Close on Escape.** Pressing Escape closes the menu if it's open and moves focus back to the menu button.
4. **Footer year.** `document.getElementById('year').textContent = new Date().getFullYear();`
5. **Contact form submit** from Task 7.

Fix the indentation (the current file is indented one level too far). The script already loads with `defer`, so no `DOMContentLoaded` wrapper is needed.

## Out of scope

Don't do these unless Hasan asks:

- Adding new sections, a blog, dark mode, animations on scroll or a CMS.
- Moving to React, Next.js, Tailwind or any build tool, even though they're in the tech stack.
- Changing the color palette, fonts or overall layout.
- Editing the profile photo.
- Writing the two project descriptions. Leave the placeholders.

## Check before finishing

- [ ] Only one `<h1>` on the page; no heading levels skipped.
- [ ] Favicon shows in the browser tab.
- [ ] Clicking each nav link lands with the section title visible below the sticky nav.
- [ ] Mobile menu opens and closes; `aria-expanded` updates; Escape closes it.
- [ ] Skill cards grow with their content and nothing overflows at 375px wide.
- [ ] "Coming soon" badge isn't clickable and doesn't reload the page.
- [ ] Contact form rejects an invalid email, shows the thank-you message on success, and still works with JavaScript turned off.
- [ ] Footer shows the current year.
- [ ] No console errors.
- [ ] List of remaining `TODO(hasan)` placeholders reported back.
