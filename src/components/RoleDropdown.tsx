// Click to open position switcher: the trigger is role glyph + position name, the menu is a list of real ?mode= links
// with Arrow/Home/End/Esc handling; the chosen role is persisted and marks the arrival takeover before navigating.
'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { uiCopy } from '../copy/uiCopy';
import type { RoleId } from '../cv/types';
import { roleModeList } from '../modes/roleModes';
import { writeRole } from '../modes/roleStorage';
import { markTakeover } from '../modes/takeover';
import { ChevronDownIcon } from './icons';
import { RoleGlyph } from './RoleEmblem';

export interface RoleDropdownProps {
  current: RoleId;
}

export function RoleDropdown({ current }: RoleDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const menuId = useId();
  const active = roleModeList.find((mode) => mode.id === current) ?? roleModeList[0];
  const activeIndex = Math.max(
    roleModeList.findIndex((mode) => mode.id === active.id),
    0,
  );

  const close = useCallback((refocus = false) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, []);

  const focusItem = useCallback((index: number) => {
    const items = itemRefs.current.filter((item): item is HTMLAnchorElement => item !== null);
    if (items.length === 0) return;
    items[(index + items.length) % items.length]?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (open) focusItem(activeIndex);
  }, [open, activeIndex, focusItem]);

  const onOptionKeyDown = (index: number) => (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(index + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusItem(roleModeList.length - 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className="role-switch" ref={rootRef}>
      <button
        type="button"
        ref={triggerRef}
        className="role-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={uiCopy.roleSwitch.triggerLabel(active.label)}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setOpen(true);
          } else if (event.key === 'Escape') {
            close();
          }
        }}
      >
        <RoleGlyph role={active.id} className="role-trigger-glyph" />
        <span className="role-trigger-label" aria-hidden="true">
          {active.label}
        </span>
        <span className="role-trigger-short" aria-hidden="true">
          {active.shortLabel}
        </span>
        <ChevronDownIcon className="role-trigger-chevron" />
      </button>

      {open ? (
        <ul id={menuId} className="role-menu" role="menu" aria-label={uiCopy.roleSwitch.menuLabel}>
          {roleModeList.map((mode, index) => {
            const isCurrent = mode.id === active.id;
            return (
              <li key={mode.id} role="none">
                <a
                  role="menuitem"
                  href={`?mode=${mode.id}`}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className={`role-option${isCurrent ? ' is-current' : ''}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => {
                    writeRole(mode.id);
                    markTakeover();
                    setOpen(false);
                  }}
                  onKeyDown={onOptionKeyDown(index)}
                >
                  <RoleGlyph role={mode.id} className="role-option-glyph" />
                  <span className="role-option-body">
                    <span className="role-option-label">{mode.label}</span>
                    <span className="role-option-descriptor">{mode.descriptor}</span>
                  </span>
                  <span className="role-option-tag" aria-hidden="true">
                    {isCurrent ? uiCopy.roleSwitch.activeTag : ''}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
