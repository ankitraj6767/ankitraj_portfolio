# Verification

Run the commands in the README. The suite checks route responses, keyboard navigation, persisted theming, diagram interaction, mobile navigation, viewport overflow, and automated accessibility. Automated checks do not certify WCAG conformance or real-user Core Web Vitals. See the accompanying release report for the last observed results.

## Cloud verification · 2026-12-05

- Type checking, ESLint, Node tests and the production Next.js build passed.
- Five Chromium Playwright tests passed: navigation and seven case-study routes; keyboard palette and theme persistence; overflow checks at 320, 375, 390, 768, 1024, 1440 and 1920 px; automated Axe A/AA checks; and project filtering, architecture and lab interactions.
- Production dependency audit reported zero known vulnerabilities at the time checked.
- Firefox, WebKit, manual assistive-technology testing and field performance metrics were not measured.
- Desktop dark and mobile light layouts were reviewed in Chromium captures.
