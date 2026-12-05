export type Project = {
  slug: string;
  name: string;
  description: string;
  tags: readonly string[];
  index: string;
  category: string;
  status: string;
  label: string;
  audience: string;
  problem: string;
  scope: string;
  flow: readonly string[];
  decisions: readonly { title: string; detail: string }[];
  validation: string;
  boundary: string;
  next: string;
  repo: string;
  evidence: readonly { label: string; path: string }[];
};

export const projects = [
  {
    slug: 'nexora', name: 'Nexora', index: '01', category: 'Social platform',
    label: 'A social platform assembled around one backend',
    description: 'A social platform for communities, discovery, and conversation, built across web, mobile, creator, and moderation clients.',
    tags: ['Java 21','Spring Boot','Next.js','Flutter','PostgreSQL','Redis'],
    status: 'Development',
    audience: 'People joining communities, creators publishing content, and staff reviewing reports.',
    problem: 'A social app needs to let people discover and discuss content while enforcing audience boundaries and keeping the review tools separate from the public experience.',
    scope: 'The repository contains the web app, Flutter app, creator studio, staff console, API, and realtime gateway. Its development status documents community posts, event discussion, polls, audience controls, moderation, and queued mobile messages. Feature coverage differs across clients.',
    flow: ['Web & mobile clients','Java API modules','PostgreSQL + outbox','Workers & realtime'],
    decisions: [
      {title:'A modular monolith, first',detail:'The API shares a deployment boundary while keeping domain code in modules. Services can be split later if operational measurements justify independent scaling.'},
      {title:'Separate background work from requests',detail:'Worker processes handle feed fan-out, media work, notifications, and draining the outbox. The realtime gateway serves a different client workload.'},
      {title:'Treat visibility as part of the data flow',detail:'The documented audience, mute, and block controls shape what reaches viewers. Moderation uses a separate staff client.'},
    ],
    validation:'Public status documentation records contract checks, backend tests, and web and mobile suites. It also distinguishes local verification from staging and provider checks.',
    boundary:'No verified production scale, user counts, or end-to-end encryption claim.',
    next:'Verify staging reliability, provider flows, and release gates with a small community beta.',
    repo:'nexora',
    evidence:[{label:'Repository overview',path:'README.md'},{label:'Development status',path:'TODO.md'},{label:'API specification',path:'docs/api/API_SPEC.md'}],
  },
  {
    slug: 'novamart', name: 'NovaMart', index: '02', category: 'Commerce',
    label: 'Marketplace correctness under concurrency',
    description: 'A multi-vendor marketplace for India that puts inventory correctness, payment verification, and fulfillment behind a shared commerce API.',
    tags:['NestJS','Fastify','Next.js','Flutter','PostgreSQL','Supabase'],
    status:'Documented implementation',
    audience:'Shoppers, sellers, warehouse operators, delivery partners, and support teams.',
    problem:'Independent clients need one answer for whether inventory was reserved, a payment was confirmed, and an order is ready for fulfillment.',
    scope:'The monorepo separates customer, seller, warehouse, delivery, and operations clients. A NestJS API running on Fastify owns commerce logic; workers consume domain events through an outbox.',
    flow:['Customer checkout','Commerce API','Stock lock + transaction','Outbox consumer'],
    decisions:[
      {title:'Reserve stock in PostgreSQL',detail:'Lock stock rows in a stable order, guard decrements, write reservation records, and expire abandoned holds. Keep payment-provider calls outside the lock window.'},
      {title:'Calculate money in integer paise',detail:'Exact minor units avoid floating-point errors in pricing and financial calculations. The domain package has dedicated money tests.'},
      {title:'Publish events after the transaction commits',detail:'The outbox keeps business records and event intent together. Worker consumers process follow-up work without coupling it to the checkout request.'},
    ],
    validation:'Public source includes SQL inventory functions, a reservation concurrency test, money tests, and separate dispatcher and consumer implementations.',
    boundary:'Architecture and tests are visible. Traffic, production readiness, and load capacity were not independently measured.',
    next:'Measure hot-SKU lock contention and retry safety under staged traffic before adding complexity.',
    repo:'novamart',
    evidence:[{label:'Inventory locking decision',path:'docs/adr/0006-inventory-pessimistic-locking.md'},{label:'Transactional outbox decision',path:'docs/adr/0005-transactional-outbox.md'},{label:'Repository overview',path:'README.md'}],
  },
  {
    slug:'nonveg-junction', name:'NonVeg Junction', index:'03', category:'Commerce',
    label:'Fresh commerce with four role-specific apps',
    description:'A hyperlocal delivery marketplace with customer, shop, rider, and admin apps sharing one Flutter and Supabase foundation.',
    tags:['Flutter','Dart','Riverpod','Supabase','PostgreSQL','Razorpay'],
    status:'Documented implementation',
    audience:'Customers, verified local shops, delivery partners, and marketplace administrators.',
    problem:'Fresh preparation after each order creates more coordination than a storefront alone can handle: the shop must accept and prepare, the rider needs current status, and the customer needs a reliable order view.',
    scope:'The current public repository shows three Flutter mobile apps and a Flutter Web admin dashboard. They share models, configuration, repositories, design tokens, and data-access packages.',
    flow:['Customer checkout','Postgres reservation','Payment verification','Shop & rider updates'],
    decisions:[
      {title:'Make availability advisory until reservation',detail:'Checkout locks the inventory row and records a time-limited reservation. Successful payment consumes it; failed payment, cancellations, and expiry release stock.'},
      {title:'Keep role boundaries at the data layer',detail:'Supabase RLS and database functions act as authorization boundaries across customer, shop, delivery, and admin interfaces.'},
      {title:'Share contracts, not screens',detail:'Each app has role-specific navigation while shared models and repositories keep order and configuration behavior consistent.'},
    ],
    validation:'Public evidence includes SQL migrations and pgTAP suites for RLS, lifecycle, payment, and admin rules, as well as tracking screens and server-side Razorpay integrations.',
    boundary:'Fast delivery is a product objective, not a measured delivery guarantee.',
    next:'Exercise reservation expiry, payment cancellation, and delivery assignment together with synthetic orders.',
    repo:'non-veg-junction',
    evidence:[{label:'Inventory locking',path:'docs/INVENTORY_LOCKING.md'},{label:'Data access boundaries',path:'docs/RLS_SECURITY.md'},{label:'Repository overview',path:'README.md'}],
  },
  {
    slug:'bites-box', name:'Bites Box', index:'04', category:'Commerce',
    label:'Restaurant operations with one authoritative backend',
    description:'A single-brand restaurant commerce system for the kitchen, delivery, management, and customer sides of an order.',
    tags:['Flutter','Next.js','Supabase','PostgreSQL','Deno'],
    status:'Documented implementation',
    audience:'Restaurant customers, kitchen staff, delivery partners, managers, and operations teams.',
    problem:'Every interface has a different view of the order, but price, refund eligibility, delivery state, and access cannot vary by interface.',
    scope:'The architecture documents a unified multi-role Flutter app, Next.js administration and web storefront, and a Supabase/PostgreSQL backend.',
    flow:['Customer or operator','Permission-gated RPC','Postgres state change','Role-based views'],
    decisions:[
      {title:'Keep money and state authoritative',detail:'SQL functions calculate price, discount, fees, and refund rules and validate order transitions, rather than trusting the client.'},
      {title:'Separate roles at every entry point',detail:'Clients display what a role needs; backend permissions and RLS decide what the role can actually read or change.'},
      {title:'Isolate privileged integrations',detail:'Deno Edge Functions handle selected external integrations. The shared domain types document contracts across web and mobile.'},
    ],
    validation:'The repository contains schema migrations, SQL tests, a shared-type package, and documented Android update workflows.',
    boundary:'No customer records, usage metrics, or business performance claims are included.',
    next:'Exercise order, kitchen, and delivery handoff with synthetic data and audit role visibility at each step.',
    repo:'bitesbox',
    evidence:[{label:'Backend authority and topology',path:'docs/architecture.md'},{label:'Repository overview',path:'README.md'}],
  },
  {
    slug:'ledgerpro', name:'LedgerPro', index:'05', category:'Fintech',
    label:'Local-first ledger writes with visible sync state',
    description:'A cross-platform ledger that captures work locally, queues changes, and retries remote writes without misleading users about sync.',
    tags:['Flutter','Dart','Drift','Riverpod','Supabase','PostgreSQL'],
    status:'Internal-use project',
    audience:'Mobile and desktop users tracking business ledgers and project finances.',
    problem:'Ledger records need to remain usable when connectivity drops, but an operation queued locally cannot be treated as safely synced.',
    scope:'The public repo documents a local-first ledger, a wider finance module with partial offline coverage, secure storage protections, PDFs, and Windows release packaging.',
    flow:['Local Drift write','Pending mutation queue','Remote RPC / writer','Sync receipt or retry'],
    decisions:[
      {title:'Acknowledge only after the remote write',detail:'Moves go from pending to in-flight to synced; failures remain visible and retryable with exponential backoff.'},
      {title:'Separate cache from cloud authority',detail:'Drift supports local ledger data. Authoritative permissions and protected financial mutations remain on the Supabase side.'},
      {title:'Make release output reproducible',detail:'The repository includes a Windows packaging script and GitHub Actions release workflow for versioned ZIPs and checksums.'},
    ],
    validation:'Sync architecture and tests cover the queue and offline service. The release workflow is published, but installed binaries were not audited.',
    boundary:'Not every infrastructure finance screen has complete offline editing, and a guided conflict merge UI remains pending.',
    next:'Finish local cache coverage and test conflict recovery before broadening offline support.',
    repo:'ledgerpro',
    evidence:[{label:'Sync architecture and limits',path:'docs/sync_architecture.md'},{label:'Repository overview',path:'README.md'},{label:'Windows release workflow',path:'.github/workflows/windows-desktop-release.yml'}],
  },
  {
    slug:'eduverse', name:'Eduverse', index:'06', category:'SaaS',
    label:'Tenant boundaries for school operations',
    description:'A school-management SaaS under development, with school-scoped access, OIDC sign-in, and configurable branding.',
    tags:['Java 21','Spring Boot','PostgreSQL','Keycloak','Flutter','OpenAPI'],
    status:'Under development · not deployed',
    audience:'School staff, administrators, and guardians with appropriate school relationships.',
    problem:'Multiple schools need one software platform without exposing private school records across tenant or staff boundaries.',
    scope:'The implementation tracker lists initial staff directory, admissions, academic placement, roster, guardian, and attendance workflows. Production deployment and release mobile sign-in are not complete.',
    flow:['School selection','Keycloak identity','Tenant-scoped API check','Postgres RLS guard'],
    decisions:[
      {title:'Enforce tenant isolation twice',detail:'API queries carry school and membership scope, and PostgreSQL RLS supplies a database enforcement layer on documented records.'},
      {title:'Advance admissions atomically',detail:'An approved admission case can create a student record in one transaction, separating public intake from private staff enrollment workflows.'},
      {title:'Gate mobile release capability',detail:'Debug-only sign-in is explicitly distinct from native-device, callback, and production readiness gates.'},
    ],
    validation:'The tracker links API contracts, synthetic fixtures, and testing evidence for initial web and mobile workflows. No real school data is presented.',
    boundary:'Under development; no production deployment or released mobile sign-in claim.',
    next:'Complete release callback and device checks, then validate tenant isolation end-to-end in staging.',
    repo:'Eduverse',
    evidence:[{label:'Implementation tracker',path:'docs/IMPLEMENTATION_TRACKER.md'},{label:'Repository overview',path:'README.md'},{label:'Public school directory API',path:'contracts/openapi/school-directory.yaml'}],
  },
  {
    slug:'shophub', name:'ShopHub', index:'07', category:'Commerce',
    label:'A full-stack storefront and order lifecycle',
    description:'A MERN storefront with search, cart, checkout, orders, and an administration dashboard.',
    tags:['React','Redux Toolkit','Node.js','Express','MongoDB','Razorpay'],
    status:'Documented implementation',
    audience:'Shoppers browsing and buying products, and operators managing catalog and order state.',
    problem:'A storefront must keep browsing and shopping state responsive without trusting the client with account roles or server-side order actions.',
    scope:'React and Redux Toolkit coordinate the storefront. Node.js and Express serve catalog and checkout flows backed by MongoDB. JWT-based authentication and role checks separate customer and admin actions.',
    flow:['Product discovery','React cart state','Express checkout API','Order persistence'],
    decisions:[
      {title:'Organize client state by workflow',detail:'Redux Toolkit slices separate catalog, cart, and payment interactions and keep customer actions predictable across routes.'},
      {title:'Use separate customer and admin actions',detail:'Routes and permissions divide storefront work from catalog administration and order operations.'},
      {title:'Isolate provider handling',detail:'The public payment controller contains conditional Razorpay and Stripe integrations. Available payment flows depend on configured providers.'},
    ],
    validation:'The public repository contains the frontend, API, and payment routes. Résumé performance claims are not presented as independent benchmarks.',
    boundary:'No payment security guarantee, public traffic figure, or successful live deployment is inferred from the source.',
    next:'Verify deployment health and add reproducible performance measurements before publishing benchmark figures.',
    repo:'ShopHub',
    evidence:[{label:'Repository overview',path:'README.md'},{label:'Payment integration source',path:'backend/controllers/paymentController.js'}],
  },
] satisfies readonly Project[];

export function repoUrl(project: Project) {
  return 'https://github.com/ankitraj6767/' + project.repo;
}
