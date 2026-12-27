// Progressive disclosure primitive: a <details> slot that stays collapsed until hover, focus or a scroll-triggered
// reveal opens it, pins on click or Enter/Space, and stays natively expandable without JavaScript.
'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface RevealSlotProps {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
  /** Adds the scroll reveal marker; content is only ever hidden when JS has confirmed motion is allowed. */
  reveal?: boolean;
  defaultPinned?: boolean;
}

let motionFlagged = false;

export function RevealSlot({
  label,
  hint,
  children,
  className = '',
  reveal = false,
  defaultPinned = false,
}: RevealSlotProps) {
  const [pinned, setPinned] = useState(defaultPinned);
  const [peek, setPeek] = useState(false);
  const [inView, setInView] = useState(!reveal);
  const ref = useRef<HTMLDetailsElement>(null);
  const bodyId = useId();
  const open = pinned || peek || (reveal && inView);

  // Flag the document once so CSS only applies reveal transitions when motion is permitted.
  useEffect(() => {
    if (motionFlagged || typeof window === 'undefined') return;
    motionFlagged = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof IntersectionObserver !== 'undefined') {
      document.documentElement.classList.add('motion');
    }
  }, []);

  // A scroll-triggered reveal opens the slot once it reaches the viewport, with or without motion: the fade is
  // gated behind `html.motion`, the disclosure itself is not. Without an observer the slot opens on hover/focus.
  useEffect(() => {
    if (!reveal || inView) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reveal, inView]);

  const toggle = () => setPinned((value) => !value);

  const classes = ['slot', className, inView ? 'is-in' : '', open ? 'is-open' : ''].filter(Boolean).join(' ');

  return (
    <details
      ref={ref}
      className={classes}
      data-reveal={reveal ? '' : undefined}
      open={open}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setPeek(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setPeek(false);
      }}
      onFocus={() => setPeek(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPeek(false);
      }}
    >
      <summary
        className="slot-trigger"
        aria-controls={bodyId}
        onClick={(event) => {
          event.preventDefault();
          toggle();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggle();
          }
        }}
      >
        <span className="slot-marker" aria-hidden="true" />
        <span className="slot-label">{label}</span>
        {hint ? <span className="slot-hint">{hint}</span> : null}
      </summary>
      <div className="slot-body" id={bodyId}>
        {children}
      </div>
    </details>
  );
}
