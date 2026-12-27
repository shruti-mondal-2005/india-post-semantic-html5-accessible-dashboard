# Repository Architecture

## Goals

The repository is intentionally organized as a small monorepo that can grow from an accessibility audit into a maintainable full-stack service.

## Boundaries

### `client/`
Owns:
- page layout
- accessible components
- keyboard interaction
- focus management
- form validation presentation
- API consumption

The client must not contain server credentials or direct database access.

### `server/`
Owns:
- API routes
- validation
- service adapters
- business rules
- future persistence boundary

The server is the only layer allowed to talk to external service adapters.

### `docs/`
Owns:
- audit evidence
- WCAG mapping
- architecture decisions
- Lighthouse output
- operational notes

### `tests/`
Owns:
- architecture checks
- contract tests
- future integration/accessibility test entry points

## Target architecture

```text
Browser
  |
  v
client/
  |
  | HTTPS / JSON
  v
server/
  |
  +--> tracking adapter
  +--> location adapter
  +--> future persistence
  |
  v
External service integrations

docs/  <--- audit evidence and decisions
tests/ <--- architecture + contract checks
```

## First vertical feature slice

**Feature:** Track a consignment

### User flow

```text
Enter consignment number
        |
        v
Client-side validation
        |
        v
POST /api/tracking
        |
        v
Server validation
        |
        v
Tracking service adapter
        |
        v
Normalized tracking response
        |
        v
Accessible result/status UI
```

### Accessibility contract

The first slice must:
- have a persistent visible label
- expose validation errors programmatically
- maintain focus after submission
- expose loading/result state
- support keyboard-only operation
- avoid relying on placeholder text as the label
- preserve semantic headings and landmarks

## Local setup

Requirements:
- Node.js 20+
- npm 10+

```bash
npm install
npm run dev
```

Client: `http://localhost:5173`  
Server: `http://localhost:3001`

## Architecture decisions

1. Keep the client/server boundary explicit.
2. Normalize external tracking responses before they reach the UI.
3. Make accessibility behavior part of the component contract.
4. Keep audit evidence in version control.
5. Add automated checks before adding more service slices.
