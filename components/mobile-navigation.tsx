/* oxlint-disable next/no-html-link-for-pages -- Native links preserve document navigation in the GitHub Pages export; Vinext beta Link fails on static cross-page navigation. */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (
        event.key === 'Escape' &&
        button.current?.getAttribute('aria-expanded') === 'true'
      ) {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, []);
  function close() {
    setOpen(false);
  }
  return (
    <div className="mobile-navigation">
      <Button
        ref={button}
        variant="ghost"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? 'CLOSE' : 'MENU'}
      </Button>
      <nav
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        <a onClick={close} href="/#work">
          Work
        </a>
        <a onClick={close} href="/#experience">
          Experience
        </a>
        <a onClick={close} href="/#about">
          About
        </a>
        <a onClick={close} href="/#contact">
          Contact
        </a>
      </nav>
    </div>
  );
}
