// Mode-switch takeover: one-shot ~700ms arrival transition after a role link navigates (palette wash, emblem lock,
// staged section unlock). Any pointer or key input skips it, and reduced motion never starts it at all.
'use client';

import { useEffect } from 'react';
import { TAKEOVER_MS, consumeTakeover } from '../modes/takeover';

export function ModeTakeover() {
  useEffect(() => {
    if (!consumeTakeover()) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.setAttribute('data-takeover', '');

    let timer = 0;
    const finish = () => {
      window.clearTimeout(timer);
      root.removeAttribute('data-takeover');
      window.removeEventListener('pointerdown', finish);
      window.removeEventListener('keydown', finish);
    };
    timer = window.setTimeout(finish, TAKEOVER_MS);
    window.addEventListener('pointerdown', finish);
    window.addEventListener('keydown', finish);
    return finish;
  }, []);

  return null;
}
