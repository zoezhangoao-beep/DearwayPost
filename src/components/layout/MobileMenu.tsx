import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  MOBILE_DRAWER_COMPANY_LINKS,
  MOBILE_DRAWER_EXPLORE_LINKS,
  MOBILE_DRAWER_PRIMARY_LINKS,
} from '../../data/navigation';
import { withBase } from '../../utils/paths';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    // Swipe right on right-docked drawer closes it
    if (endX - touchStartX.current > 56) {
      setOpen(false);
    }
    touchStartX.current = null;
  };

  const drawerContent = open ? (
    <div
      className="dw-drawer-backdrop"
      role="presentation"
      onClick={() => setOpen(false)}
    >
      <aside
        id="dw-mobile-drawer"
        className="dw-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="dw-drawer-header">
          <span className="dw-drawer-brand">DearwayPost</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="dw-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="dw-drawer-nav" aria-label="Mobile Pages">
          {MOBILE_DRAWER_PRIMARY_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="dw-drawer-link"
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}

          <div className="dw-drawer-group-label">Explore</div>
          {MOBILE_DRAWER_EXPLORE_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="dw-drawer-link dw-drawer-sublink"
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              {item.badge && <span className="dw-badge-soon">{item.badge}</span>}
            </a>
          ))}

          <div className="dw-drawer-group-label">About &amp; Legal</div>
          {MOBILE_DRAWER_COMPANY_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="dw-drawer-link dw-drawer-sublink"
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="dw-drawer-actions">
          <a
            href={withBase('/create')}
            className="dw-btn dw-btn-primary"
            style={{ width: '100%' }}
            onClick={() => setOpen(false)}
          >
            Create Postcard
          </a>
          <a
            href={withBase('/auth')}
            className="dw-btn dw-btn-secondary"
            style={{ width: '100%' }}
            onClick={() => setOpen(false)}
          >
            Sign In / Sign Up
          </a>
        </div>
      </aside>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        className="dw-menu-trigger"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="dw-mobile-drawer"
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      {mounted && drawerContent ? createPortal(drawerContent, document.body) : null}
    </>
  );
}
