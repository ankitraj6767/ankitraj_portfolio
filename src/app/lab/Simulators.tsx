'use client';

import { useState } from 'react';
import { accessKey, advance, send, type Bucket, type Cache } from './models';
import styles from './simulator.module.css';

const createCache = (): Cache => ({ keys: [], hits: 0, misses: 0, event: 'The cache is empty. Try A, B, C, A, then D.' });
const createBucket = (tokens: number): Bucket => ({ tokens, time: 0, accepted: 0, blocked: 0, event: 'The bucket starts full. Send several requests without advancing time.' });

function CacheSimulator() {
  const [capacity, setCapacity] = useState(3);
  const [cache, setCache] = useState(createCache);
  return (
    <article className={'panel ' + styles.card}>
      <p className="eyebrow">01 / CACHING</p>
      <h2>LRU cache</h2>
      <p className="muted">A hit moves a key to the front. A miss on a full cache evicts the least recently used key, not the oldest one inserted.</p>
      <label className={styles.setting}>Capacity <select value={capacity} onChange={(e) => { setCapacity(Number(e.target.value)); setCache(createCache()); }}>
        {[2, 3, 4].map((n) => <option key={n} value={n}>{n} slots</option>)}
      </select></label>
      <div className={styles.controls} role="group" aria-label="Access a cache key">
        {['A','B','C','D','E'].map((key) => <button type="button" className="button secondary" key={key} onClick={() => setCache((prior) => accessKey(prior,key,capacity))} aria-label={`Access key ${key}`}>{key}</button>)}
      </div>
      <p className="muted">Most recent → Least recent</p>
      <ol className={styles.slots} aria-label="Cache contents">{Array.from({length:capacity},(_,i) => <li key={i}>{cache.keys[i] ?? '—'}</li>)}</ol>
      <p className={styles.event} role="status">{cache.event} <strong>{cache.hits} hits · {cache.misses} misses</strong></p>
      <button type="button" className="button secondary" onClick={() => setCache(createCache())}>Reset cache</button>
    </article>
  );
}

function BucketSimulator() {
  const [capacity, setCapacity] = useState(5);
  const [bucket, setBucket] = useState(() => createBucket(capacity));
  return (
    <article className={'panel ' + styles.card}>
      <p className="eyebrow">02 / REQUEST CONTROL</p>
      <h2>Token-bucket rate limit</h2>
      <p className="muted">Each allowed request spends one token. Two tokens refill per simulated second up to capacity, allowing bursts without an unlimited request rate.</p>
      <label className={styles.setting}>Capacity <select value={capacity} onChange={(e) => { const next = Number(e.target.value); setCapacity(next); setBucket(createBucket(next)); }}>
        {[3, 5, 8].map((n) => <option key={n} value={n}>{n} tokens</option>)}
      </select></label>
      <div className={styles.controls}>
        <button type="button" className="button" onClick={() => setBucket(send)}>Send request</button>
        <button type="button" className="button secondary" onClick={() => setBucket((prior) => advance(prior,capacity,2))}>Advance +1 s</button>
      </div>
      <label className={styles.setting}>Available tokens <meter min={0} max={capacity} value={bucket.tokens}>{bucket.tokens} of {capacity}</meter></label>
      <p className={styles.event} role="status">{bucket.event} <strong>t={bucket.time}s · {bucket.tokens}/{capacity} tokens · {bucket.accepted} allowed · {bucket.blocked} blocked</strong></p>
      <button type="button" className="button secondary" onClick={() => setBucket(createBucket(capacity))}>Reset bucket</button>
    </article>
  );
}

export default function Simulators() {
  return <div className={styles.layout}><CacheSimulator/><BucketSimulator/></div>;
}
