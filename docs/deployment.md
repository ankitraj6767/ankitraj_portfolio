# Vercel and domain runbook

- Use a development branch and verify its Vercel preview before any promotion. For connected Git repos, configure the framework as Next.js and the project root as the repository root.
- No credentials are required. `PORTFOLIO_SITE_URL` is an optional canonical origin override. By default, the app uses Vercel's URL on Vercel and localhost locally. It sends a no-index directive until a production deployment has an explicitly configured canonical origin.
- Do not modify the existing ankit-raj.in project, domains, or DNS as part of this build. The new project should use its Vercel preview URL.
- For a separately approved domain cutover, confirm project ownership, intended canonical host (apex or www), existing redirects, DNS records and mail before making changes. Verify that both variants serve or redirect correctly. Enable the production canonical only after checking the domain. Retain a rollback target.
