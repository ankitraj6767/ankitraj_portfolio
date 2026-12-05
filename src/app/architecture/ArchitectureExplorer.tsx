'use client';
import { useState } from 'react';
import styles from './explorer.module.css';

type Step = { label: string; effect: string; decision: string; failure: string };
type Scenario = { name: string; intro: string; steps: Step[] };
const scenarios: Scenario[] = [
  {
    name: 'Commerce order',
    intro: 'An educational flow inspired by transaction and inventory problems. It is not a diagram of a live system.',
    steps: [
      { label: 'Customer', effect: 'Send a cart and a unique request key.', decision: 'Keep prices authoritative on the server. The client sends product IDs and quantities.', failure: 'Retry the same request key after a lost response rather than create a second order.' },
      { label: 'API', effect: 'Validate input, identify the shopper and verify the cart.', decision: 'Separate request validation from authorization. A valid ID does not grant access.', failure: 'Reject stale carts and return the conflict without making a payment.' },
      { label: 'Inventory', effect: 'Lock the relevant rows and reserve the requested stock.', decision: 'Acquire multiple locks in a stable order. Short transactions protect consistency without holding a lock during payment.', failure: 'An expired reservation releases stock; insufficient stock leaves all rows unchanged.' },
      { label: 'Payment', effect: 'Create a payment attempt and wait for verified confirmation.', decision: 'Validate the provider signature and match the expected amount, currency and order server-side.', failure: 'A repeated provider event becomes an idempotent no-op. A late payment after expiry needs reconciliation.' },
      { label: 'Outbox', effect: 'Write the confirmed state and its event in one transaction.', decision: 'A worker publishes committed outbox rows asynchronously, so broker availability does not determine the database commit.', failure: 'Publishing may succeed before an acknowledgement is recorded. Consumers deduplicate by event ID.' },
      { label: 'Updates', effect: 'Notify operational views after durable confirmation.', decision: 'Treat real-time delivery as a convenience. The API remains the source of truth when clients reconnect.', failure: 'If a push update is lost, refresh the durable order state rather than guessing.' },
    ],
  },
  {
    name: 'Offline ledger',
    intro: 'An educational illustration of local writes and eventual sync. All activity is simulated.',
    steps: [
      { label: 'Edit', effect: 'Write the change and a sync operation to local storage together.', decision: 'Render from durable local data so the app remains useful without connectivity.', failure: 'If the local transaction fails, do not show the change as saved.' },
      { label: 'Queue', effect: 'Preserve pending operations with a stable identifier.', decision: 'Use bounded exponential backoff and avoid parallel writes that depend on one another.', failure: 'Keep transient failures queued; persistent failures need a meaningful user-visible state.' },
      { label: 'Authorize', effect: 'Renew the session and verify data ownership on the server.', decision: 'A local device unlock never substitutes for remote authorization.', failure: 'An expired session pauses sync without deleting unacknowledged changes.' },
      { label: 'Sync', effect: 'Submit the operation and store its durable acknowledgement.', decision: 'Choose an explicit conflict policy rather than quietly overwriting newer financial data.', failure: 'A lost acknowledgement is safe to retry with the same operation ID.' },
    ],
  },
  {
    name: 'Reliable release',
    intro: 'A conceptual delivery flow illustrating checks, safe exposure and rollback.',
    steps: [
      { label: 'Commit', effect: 'Create a versioned change with a repeatable build.', decision: 'Use locked dependencies and reproducible settings.', failure: 'Fail early when toolchain versions drift.' },
      { label: 'Verify', effect: 'Run type checks, tests and a production build.', decision: 'Target failure paths as well as healthy requests.', failure: 'A failing check blocks promotion rather than becoming a warning.' },
      { label: 'Preview', effect: 'Exercise the deployed artifact before exposing it to visitors.', decision: 'Keep preview and production configuration separate.', failure: 'Do not promote until health checks represent real readiness.' },
      { label: 'Release', effect: 'Promote the tested artifact and watch overall system health.', decision: 'Make rollback cheap and backward compatibility deliberate.', failure: 'Revert the artifact when regressions are detected; plan data rollback separately.' },
    ],
  },
  {
    name: 'Tenant isolation',
    intro: 'A conceptual shared-database model. Tenant identity controls access; an ID in a URL never grants permission.',
    steps: [
      { label: 'Authenticate', effect: 'Verify the request session and understand who is calling.', decision: 'Validate issuer, audience and expiry before relying on identity claims.', failure: 'Reject an expired or unverifiable session without revealing which tenant owns a resource.' },
      { label: 'Scope', effect: 'Resolve membership and establish the tenant context.', decision: 'Scope every request and background task. Do not infer membership from a user-supplied tenant ID.', failure: 'A missing or ambiguous tenant context fails closed.' },
      { label: 'Authorize', effect: 'Require permission for the action and check the resource in its tenant scope.', decision: 'Combine permission checks with tenant-scoped query predicates; database row-level security adds another boundary.', failure: 'A foreign record ID stays inaccessible even if it was correctly formatted.' },
      { label: 'Cache', effect: 'Keep cached data keyed by tenant and authorization-sensitive context.', decision: 'Invalidate on writes or changes to membership. Use short TTLs only where stale data is an acceptable trade-off.', failure: 'Disable an unscoped cache rather than risk serving another tenant’s records.' },
    ],
  },

];

export default function ArchitectureExplorer() {
  const [scenarioIndex, setScenario] = useState(0);
  const [stepIndex, setStep] = useState(0);
  const [showFailure, setFailure] = useState(false);
  const scenario = scenarios[scenarioIndex];
  const step = scenario.steps[stepIndex];
  return (
    <section className={styles.shell} aria-label="Architecture explorer">
      <div className={styles.options} aria-label="Choose a flow" role="group">
        {scenarios.map((item, i) => (
          <button key={item.name} className={'button ' + (i === scenarioIndex ? '' : 'secondary')} type="button" aria-pressed={i === scenarioIndex} onClick={() => {setScenario(i); setStep(0);}}>
            {item.name}
          </button>
        ))}
      </div>
      <p className="muted">{scenario.intro}</p>
      <ol className={styles.flow} aria-label={scenario.name + ' steps'}>
        {scenario.steps.map((item, i) => (
          <li key={item.label}>
            <button type="button" aria-current={i === stepIndex ? 'step' : undefined} onClick={() => setStep(i)}>
              <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span><span>{item.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <article className="panel" aria-live="polite">
        <p className="eyebrow">Step {stepIndex + 1} / {scenario.steps.length}</p>
        <h2>{step.label}</h2>
        <p>{step.effect}</p>
        <p className="muted"><strong>Design decision:</strong> {step.decision}</p>
        {showFailure && <p><strong>Failure path:</strong> {step.failure}</p>}
      </article>
      <div className={styles.options}>
        <button type="button" className="button secondary" onClick={() => setStep(stepIndex === scenario.steps.length - 1 ? 0 : stepIndex + 1)}>
          {stepIndex === scenario.steps.length - 1 ? 'Restart flow ↻' : 'Advance one step →'}
        </button>
        <button type="button" className="button secondary" onClick={() => setFailure(!showFailure)} aria-pressed={showFailure}>
          {showFailure ? 'Hide failure path' : 'Show failure path'}
        </button>
      </div>
    </section>
  );
}
