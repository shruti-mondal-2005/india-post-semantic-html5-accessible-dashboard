# Server

The server is the integration boundary. External India Post or approved internal service calls should be implemented as adapters here rather than directly in the browser.

Current endpoints:

- `GET /health`
- `GET /api/tracking?number=...`

The tracking endpoint is intentionally mocked for the repository skeleton.
