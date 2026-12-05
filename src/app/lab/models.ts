export type Cache = { keys: string[]; hits: number; misses: number; event: string };

export function accessKey(cache: Cache, key: string, capacity: number): Cache {
  const hit = cache.keys.includes(key);
  const keys = [key, ...cache.keys.filter((item) => item !== key)];
  const evicted = keys.length > capacity ? keys.pop() : undefined;
  return {
    keys,
    hits: cache.hits + Number(hit),
    misses: cache.misses + Number(!hit),
    event: hit ? `Hit: ${key} is now most recent.` : `Miss: loaded ${key}.${evicted ? ` Evicted ${evicted}.` : ''}`,
  };
}

export type Bucket = { tokens: number; time: number; accepted: number; blocked: number; event: string };

export function send(bucket: Bucket): Bucket {
  const granted = bucket.tokens > 0;
  return {
    ...bucket,
    tokens: bucket.tokens - Number(granted),
    accepted: bucket.accepted + Number(granted),
    blocked: bucket.blocked + Number(!granted),
    event: granted ? 'Allowed: consumed one token.' : 'Blocked: no tokens left. Advance time to refill.',
  };
}

export function advance(bucket: Bucket, capacity: number, refill: number): Bucket {
  const tokens = Math.min(capacity, bucket.tokens + refill);
  return {
    ...bucket, tokens, time: bucket.time + 1,
    event: `Advanced one second. Added ${tokens - bucket.tokens} token${tokens - bucket.tokens === 1 ? '' : 's'}.`,
  };
}
