# html-to-pdf

A small HTTP service that converts HTML into PDF using headless Chromium (Playwright).

PDFs are rendered at Letter size with backgrounds enabled, 40–60px margins, and a centered footer reading `Página X de Y`. A page size set in the HTML's CSS (`@page { size: ... }`) takes precedence.

## API

### `POST /generate-pdf`

Send HTML either as raw `text/html` or as JSON. Maximum body size is 10 MB.

**Raw HTML**

```bash
curl -X POST http://localhost:3000/generate-pdf \
  -H "Content-Type: text/html" \
  --data '<h1>Hello</h1>' \
  -o document.pdf
```

**JSON**

```bash
curl -X POST http://localhost:3000/generate-pdf \
  -H "Content-Type: application/json" \
  -d '{"html": "<h1>Hello</h1>"}' \
  -o document.pdf
```

**Responses**

| Status | Body |
| ------ | ---- |
| `200` | The PDF (`application/pdf`, inline as `document.pdf`) |
| `400` | `{"error": "Invalid content type. Use 'text/html' or 'application/json'."}` |
| `500` | `{"error": "Failed to generate PDF"}` |

### `GET /`

Health check. Returns `200 {"status":"ok"}`.

## Running locally

Requires Node.js 18+.

```bash
npm install
npx playwright install chromium   # if the browser wasn't downloaded on install
node src/server.js
```

The server listens on `PORT` (default `3000`).

## Docker

```bash
docker compose up --build
```

The service is exposed on http://localhost:8080 (container port 3000).

## Deployment

Build the image and push it to your container registry:

```bash
docker build -t <registry>/html-to-pdf-api:latest .
docker push <registry>/html-to-pdf-api:latest
```

Any platform that runs containers works; point its health check at `GET /` on port 3000.

For DigitalOcean App Platform, copy `app-spec-example.yaml` to `app-spec.yaml` (git-ignored), set your registry, and deploy it.

## Notes

- A new Chromium instance is launched per request, so each conversion has some startup overhead.
- There is no authentication; restrict access at the network level if exposed publicly.
