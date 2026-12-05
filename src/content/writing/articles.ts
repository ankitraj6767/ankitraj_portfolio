export type Article = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  tags: string[];
  /** Reviewed Markdown only. Draft working files are never imported or scanned. */
  markdown: string;
};

export const articles: readonly Article[] = [
  {
    slug: "inventory-reservations",
    title: "Reserve stock without overselling",
    description: "A practical design for reserving inventory, handling expiry, and reconciling late payment events without counting stock twice.",
    publishedAt: "2026-12-05",
    category: "Inventory and consistency",
    tags: ["Distributed systems", "Transactions", "Inventory"],
    markdown: `
## Start with the invariant

A cart can show that one item is available even when two shoppers are looking at it. A reservation is different: it is a durable claim on a specific quantity. Define what must hold even under retries: available stock never goes below zero, and each reservation can move from held to consumed or released only once.

## Keep the transaction short

In one transaction, reduce available stock only if enough remains, then insert the reservation and its expiry. If the guarded stock update affects zero rows, roll back the checkout attempt. Give each reservation request a stable idempotency key with a uniqueness constraint. If a concurrent retry hits that constraint, roll back its attempted decrement and return the existing reservation in a fresh read.

For a multi-item checkout, hold locks in a stable SKU order and roll back all changes if any item cannot be reserved. Do not hold the inventory transaction open while waiting for a payment provider.

## Decide what happens when payment is late

Treat expiry and payment confirmation as competing transitions out of held. If expiry wins, release the quantity in the same transaction as the status change. If payment wins, consume the reservation without decrementing available stock again. Verify incoming payment events and deduplicate them. If a confirmed payment arrives after stock was released, send the order to reconciliation: either reserve stock again through the normal path or refund according to policy. Never revive the old reservation silently.

## Check the race, not just the happy path

In a synthetic test with one unit left, have two checkouts attempt to reserve it concurrently. Expect one held reservation, one rejection, and zero available units. Then replay the winning request and race payment against expiry. Verify that stock is restored only if expiry wins, and that duplicate events never restore it twice. This is a design example, not a claim about a particular production implementation.
`.trim(),
  },
  {
    slug: "transactional-outbox",
    title: "Why a transactional outbox is not exactly-once delivery",
    description: "Where an outbox closes the database-to-broker gap, where duplicates still happen, and what consumers can do about them.",
    publishedAt: "2026-12-05",
    category: "Event-driven systems",
    tags: ["Distributed systems", "Transactions", "Messaging"],
    markdown: `
## Find the failure boundary

An order service may need to persist an order and tell a separate message broker about it. If the database commits first and publish fails, a real order may never be announced. Publish first and a database rollback can leave consumers reacting to an order that never existed.

## Put the intent to publish in the transaction

Save the order and an outbox row in one database transaction. They commit or roll back together. After commit, a dispatcher reads the outbox row and sends the event to the broker. The order API can acknowledge what it actually knows: the order and the intent to publish are durable. That is not a promise that a consumer has seen the event.

## Design for duplicate delivery

Consider a synthetic order-confirmed event. The broker accepts it, but the dispatcher crashes before recording the broker acknowledgement. On restart, it sees the outbox row as pending and sends it again. Give the event a stable ID. A database-backed consumer can record that ID and make its local business change in the same transaction. On replay, a uniqueness constraint lets it skip the change it already committed. If the side effect lives in another service, use that service’s idempotency support or add reconciliation; a local database transaction cannot make a remote effect atomic.

## Verify recovery and measure delay

Simulate a dispatcher crash immediately after broker acknowledgement, then replay the event. Expect two deliveries but one committed local effect. If ordering matters for an order, use a per-order version or sequence and define how the consumer handles gaps. Monitor the oldest pending event, retry count, and end-to-end lag. A fast publisher is not useful if one stuck event can hide for hours.
`.trim(),
  },
];

export function minutesToRead(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.trim().split(/\s+/).length / 220));
}
