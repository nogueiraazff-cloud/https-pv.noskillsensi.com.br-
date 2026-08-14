import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Protect against circular structure serialization in third-party scripts
if (typeof window !== 'undefined') {
  const _origStringify = JSON.stringify;
  JSON.stringify = function (value: any, replacer?: any, space?: any) {
    const seen = new WeakSet();
    function safeReplacer(this: any, key: string, val: any) {
      if (typeof val === 'object' && val !== null) {
        if (typeof HTMLElement !== 'undefined' && val instanceof HTMLElement) {
          return {
            tagName: val.tagName,
            id: val.id || undefined,
            className: val.className || undefined,
            innerText: (val.innerText || '').slice(0, 100),
          };
        }
        if (typeof Node !== 'undefined' && val instanceof Node) {
          return '[Node]';
        }
        if (key && (key.startsWith('__react') || key.startsWith('_react'))) {
          return undefined;
        }
        if (seen.has(val)) {
          return '[Circular]';
        }
        seen.add(val);
      }
      if (typeof replacer === 'function') {
        return replacer.call(this, key, val);
      }
      return val;
    }
    try {
      if (Array.isArray(replacer)) {
        return _origStringify.call(this, value, replacer, space);
      }
      return _origStringify.call(this, value, safeReplacer, space);
    } catch {
      return '"{}"';
    }
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
