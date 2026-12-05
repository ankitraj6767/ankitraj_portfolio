# Architecture and maintenance

- Next.js App Router, React and strict TypeScript. Static generation handles the profile, projects and diagrams. Client components are restricted to meaningful interactions (palette, theme, filtering, architecture exploration and simulation).
- The GitHub page revalidates hourly and requests public data server-side. Nothing publishes private-repository data or an access token; upstream unavailability is visible. GitHub's accessible repo list is an explicitly limited public sample.
- Use `src/content/profile.ts` and `src/content/projects.ts` to change claims. Link to public sources and distinguish present implementation, conceptual design, and measured results. Verify every new public link at release.
- Engineering Journal routes are implemented but return a not-found result while the approved collection is empty. Update route metadata, navigation and sitemap only after Ankit reviews and approves the first article.
- Contact uses an explicit email action; there is no form, email submission endpoint, or data collection service to misrepresent. A later email provider should be server-side, with consent, validation, spam controls, and rate limiting.
- System diagrams and lab data are illustrative and are not representations of live users, employer systems, or production capacity.
- No custom analytics, credentials, or private résumé are included. The policy limits third-party resource origins. Next's inline hydration scripts and a first-paint theme script require `'unsafe-inline'` in the current static build; do not claim nonce enforcement.
