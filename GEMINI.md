# CaseBook Modular — Mandatory Project Rules (GEMINI.md)

> **STOP & READ BEFORE ANY WORK:** Every rule in this file is **mandatory** and applies to all tasks in this repository. Never violate these rules.

---

## 1. Pre-Work & Workflow Rules
1. **Mandatory `DESIGN.md` Check:** Before starting ANY UI, CSS, HTML, or component task, you **MUST** read `DESIGN.md` first and adhere strictly to its token architecture, button standards, and dark mode rules.
2. **Flow with uniformity in design** Proceed with same design pattern for same element.
3. **Post-Audit User Report Review ("Audit Ke Baad Report Review Jaroor Karvayo"):** After completing any tab or module mobile audit, do **NOT** jump directly to the next step. Present a formal review report (findings, test results, applied fixes, and screenshots) and wait for explicit user approval before marking it `Verified [✅]` or moving on.

---

## 2. Design System, Tokens & Colors
1. **Zero Hard-Coded Colors:** Never hard-code raw hex, `rgb()`, or `hsl()` colors in any component, tab, or stylesheet. Always use CSS design tokens (`var(--...)`) from `styles/tokens.css` (Advocate Charcoal & Gold + AMOLED Dark `#12131A`).
2. **Prohibited Static Light Tokens in `.act` Buttons:** Never use `--info-soft` or `--success-soft` on action buttons (they render as bright white pastels in dark mode). Always use `--feedback-info-soft`, `--feedback-success-soft`, and `--feedback-warning-soft`.
3. **No Generic Dark Flattening:** In dark mode (`[data-theme="dark"]`), never flatten `.act:not(.primary)` to generic `#1e293b`. Always exclude `.act-call`, `.act-whatsapp`, and `.act-passover`:
   ```css
   [data-theme="dark"] .act:not(.primary):not(.act-call):not(.act-whatsapp):not(.act-passover) { ... }
   ```
4. **Soft Borders Only:** Use `--border-subtle` and `--border-default` for borders. Avoid harsh or high-contrast borders.
5. **Important Button Glow:** Primary/important CTA buttons must use Tailwind-theme glow tokens (`--btn-glow-border`, `--btn-glow-ring`, `--btn-glow-shadow`).
6. **Universal Tailwind CSS & DRY Styling:** Use Tailwind CSS standard utility architecture alongside existing shared classes (`styles/components.css`). Never duplicate shared component styles (buttons, cards, forms, tables, badges, modals).
7. **Eradicate Browser Defaults & WebKit Ugliness:** Keep default scrollbars, number spinners, native date icons, raw blue focus halos (use `var(--shadow-focus)`), and mobile tap gray highlights (`-webkit-tap-highlight-color: transparent`) reset via `styles/reset.css`.
8. **Minimal Pills / Anti-Badge-Clutter:** Avoid pill-heavy UI designs. Do not overuse rounded `999px` pills, chips, or badges for labels, metadata, or sub-items; prefer clean plain typography, subtle inline dividers, or minimal structured rows/tags.

---

## 3. Icons & Multi-Tab Component Parity
1. **Lucide Icons Only:** Exclusively use **Lucide** icons (`<i data-lucide="..."></i>`, `<svg class="lucide ...">`, or `utils/lucideIcons.js`). **Never** use FontAwesome, Material Icons, Heroicons, or Emojis for UI graphics.
2. **Strict Icon & Text Color Sync:** `.act svg` must always inherit button text color:
   ```css
   .act svg { color: inherit !important; stroke: currentColor; flex-shrink: 0; }
   ```
3. **Multi-Tab Component Parity (100% Sync):** The following three tabs must maintain **100% identical** docket rows/cards, collapsible drawers, 5-column sorting headers, `.act` action buttons (`Update Next Date`, `Open Dossier`, `Call Client`, `WhatsApp`, `Pass-Over Slip`), token bindings, and dark mode behavior:
   - **Daily Cause List** (`components/tabs/causelist/tab-causelist.css`)
   - **Upcoming Hearings** (`components/tabs/upcoming/tab-upcoming.css`)
   - **Calendar Scheduler** (`components/tabs/calendar/tab-calendar.css`)
   Any fix or refinement in one must be synchronized across all three.

---

## 4. Strict Tab Isolation & CSS Scoping
1. **Strict Tab Scope:** Every tab's CSS **MUST** be strictly scoped to its container/scope selector (e.g., `:is(#causelist, [data-causelist-scope])`, `:is(#upcoming, [data-upcoming-scope])`, `:is(#calendar, [data-calendar-scope])`, `:is(#todo, [data-todo-scope])`).
2. **Zero Cross-Tab Side Effects:** Never write broad, un-scoped global selectors that bleed into other views. Modifying one tab must **never** alter, break, or regress any other tab.

---

## 5. Mobile-First & Realme 9 Pro+ Standards (Zero Desktop Regression)
1. **Zero Desktop Regression (0.00% Effect):** Mobile responsive fixes, touch-target expansions, and safe-area paddings must have **0.00% effect on Desktop View (`>= 769px` / `>= 1025px`)**. Encapsulate all mobile adjustments strictly within mobile media queries (`@media (max-width: 768px)` / `@media (max-width: 640px)`), and verify desktop (`1280px` / `1440px`) after every mobile fix.
2. **Zero Horizontal Overflow:** Maintain `window.innerWidth === document.documentElement.clientWidth` across `412×915`, `392×872`, and landscape `915×412` (enforce `minmax(0, 1fr)` and `min-width: 0` on grids/flex children).
3. **Touch Targets >= 44 × 44 px:** All interactive controls (`button`, `a`, `.act`, checkboxes, chips, pagination, close buttons) must have at least `44×44 CSS px` tap targets.
4. **Prevent Mobile Auto-Zoom:** All `<input>`, `<select>`, and `<textarea>` elements must have `font-size: >= 16px` on mobile.
5. **Safe Area & Smart Dock Clearance:** Account for `.cb-smart-dock` / `#fixedBottomNav` + `env(safe-area-inset-bottom)` (`~88px+` bottom clearance) and top punch-hole (`env(safe-area-inset-top)`). Keep FAB strictly above the smart dock.
6. **Gboard Resilience:** Ensure focused inputs and submit buttons remain visible/accessible when the virtual keyboard (`~300px`) is open.

---

## 6. Git & Repository Target
1. **Strict Git Target (`casebooknew` Only):** All commits and pushes **MUST** target `casebooknew` (`https://github.com/Atulmishra2/CaseBookNew.git`) on branch `main`.
2. **Keep `origin` Untouched:** Never push to or modify the old `origin` (`caseBook` / `caseBook-modular`) repository.
