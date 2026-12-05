# Ankit Raj · Engineering portfolio

A static-first Next.js portfolio: recruiter-friendly career pages, seven source-linked product case studies, a cached public GitHub dashboard, conceptual architecture walkthroughs, and interactive developer labs.

## Develop and verify

Use Node.js 24 (22 or newer) and npm.

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
npm run dev
```

The first site visit uses the dark theme. The theme toggle persists locally. Open the page navigator with Cmd/Ctrl+K. The online résumé can be printed or downloaded as a PDF without including private contact details.

- [Architecture and maintenance](docs/architecture.md)
- [Content verification](docs/content-verification.md)
- [Deployment and domain runbook](docs/deployment.md)
- [Verification record](docs/verification.md)
