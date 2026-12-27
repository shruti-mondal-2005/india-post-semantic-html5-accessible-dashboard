# Task 03 — Semantic HTML5 & Accessible Component Architecture

## Deliverable
An accessible enterprise-style dashboard prototype implemented with semantic HTML5 structure and reusable React components.

## Semantic structure
- `<header>` — global brand and service action.
- `<aside>` + `<nav>` — dashboard navigation and accessibility note.
- `<main>` — primary page content.
- `<section>` — overview, tracking, history, and support regions.
- `<article>` — independent dashboard statistic cards.
- `<table>` — delivery history with caption, column headers, and row headers.
- `<fieldset>` / `<legend>` — grouped subscription form controls.
- `<footer>` + `<nav>` — global footer navigation.

## Accessibility implementation
- Skip link targets `#main-content`.
- Every form control has a programmatic label.
- Help text is associated with controls using `aria-describedby`.
- Required fields use native `required` validation.
- Status messages use `role="status"` and `aria-live="polite"`.
- Dialog uses `role="dialog"`, `aria-modal`, and an accessible label.
- Interactive elements are native buttons/links and receive visible `:focus-visible` outlines.
- Table uses a caption plus scoped headers.
- Responsive layout supports mobile, tablet, and desktop widths.

## Validation
The project avoids obsolete presentational markup and keeps document structure in valid HTML5-compatible form. The client is a Vite React application; `client/index.html` is a minimal standards-compliant HTML5 entry document.
