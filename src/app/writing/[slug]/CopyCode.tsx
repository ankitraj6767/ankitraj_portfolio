'use client';
import { useState } from 'react';

export default function CopyCode({ code, language }: { code: string; language: string }) {
  const [state, setState] = useState('');
  return (
    <div className="panel">
      <span className="eyebrow">{language || 'TEXT'}</span>{' '}
      <button className="button secondary" type="button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setState('Code copied.');
        } catch {
          setState('Copy unavailable. Select the code to copy it manually.');
        }
      }}>Copy code</button>
      <span role="status" className="muted"> {state}</span>
      <pre style={{overflowX:'auto'}}><code>{code}</code></pre>
    </div>
  );
}
