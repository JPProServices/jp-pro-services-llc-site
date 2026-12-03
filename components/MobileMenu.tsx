"use client";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { roofingMenu, services } from "@/components/services";

type Props = {
  phone: string;
  phoneHref: string;
};

export default function MobileMenu({ phone, phoneHref }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const scrollY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    const previousPosition = document.body.style.position;
    const previousWidth = document.body.style.width;
    const previousTop = document.body.style.top;
    const previousLeft = document.body.style.left;
    const previousRight = document.body.style.right;

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";

    // Focus moves into the menu; Escape closes it; Tab stays inside it.
    closeRef.current?.focus();
    const toggle = toggleRef.current;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setServicesOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.position = previousPosition;
      document.body.style.width = previousWidth;
      document.body.style.top = previousTop;
      document.body.style.left = previousLeft;
      document.body.style.right = previousRight;
      // "instant" so closing the menu doesn't visibly scroll the page from the top
      window.scrollTo({ top: scrollY, behavior: "instant" });
      toggle?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const toggleMenu = () => {
    if (isOpen) {
      setServicesOpen(false);
    }
    setIsOpen(!isOpen);
  };
  const closeMenu = () => {
    setIsOpen(false);
    setServicesOpen(false);
  };

  const toggleServices = () => setServicesOpen(!servicesOpen);

  return (
    <div className="xl:hidden relative">
      <button
        ref={toggleRef}
        className="inline-flex h-11 w-11 items-center justify-center hover:bg-slate-700 rounded-md transition-colors duration-200"
        onClick={toggleMenu}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      
      {/* Mobile Menu Overlay */}
      {/* Portal to <body>: the sticky header's backdrop-filter would otherwise position the fixed menu off-screen after scrolling */}
      {isOpen && createPortal(
        <div 
          className="fixed inset-0 bg-black bg-opacity-75" 
          style={{
            zIndex: 9999,
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(30, 26, 21, 0.75)',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden',
            WebkitTransform: 'translateZ(0)',
            transform: 'translateZ(0)',
            touchAction: 'none',
            overscrollBehavior: 'none'
          }}
          onClick={closeMenu}
        >
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="w-72 max-w-[85vw] h-full shadow-lg border-r border-zinc-700" 
            style={{ 
              position: 'fixed',
              top: 0,
              left: 0,
              backgroundColor: '#1e1a15',
              backgroundImage: 'none',
              opacity: '1',
              zIndex: 10000,
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden',
              WebkitTransform: 'translateZ(0)',
              transform: 'translateZ(0)',
              height: '100vh',
              maxHeight: '100vh',
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch'
            }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-zinc-700">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold">Menu</span>
                <button
                  ref={closeRef}
                  className="inline-flex h-11 w-11 items-center justify-center hover:bg-zinc-700 rounded"
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <nav className="p-4 space-y-2">
              {/* Roofing & Gutters */}
              <div>
                <button 
                  onClick={toggleServices}
                  aria-expanded={servicesOpen}
                  className="w-full flex items-center justify-between py-3 px-2 text-slate-300 hover:text-white hover:bg-zinc-700 rounded transition-colors text-left"
                >
                  <span>Roofing &amp; Gutters</span>
                  <svg className={`w-5 h-5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {servicesOpen && (
                  <div className="ml-4 mt-2 space-y-1">
                    <a href="/roofing-gutters" className="block py-3 px-3 font-semibold text-white hover:bg-zinc-700 rounded transition-colors text-sm" onClick={closeMenu}>All Roofing &amp; Gutters</a>
                    {roofingMenu.map((group) => (
                      <div key={group.title} className="pt-2">
                        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{group.title}</p>
                        {group.links.map((item) => (
                          <a key={item.href} href={item.href} className="block py-3 px-3 text-slate-400 hover:text-white hover:bg-zinc-700 rounded transition-colors text-sm" onClick={closeMenu}>{item.label}</a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {services.filter((service) => service.slug !== "roofing-gutters").map((service) => (
                <a key={service.slug} href={`/${service.slug}`} className="block py-3 px-2 text-slate-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={closeMenu}>{service.name}</a>
              ))}

              {/* Direct Links */}
              <a href="/gallery" className="block py-3 px-2 text-slate-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={closeMenu}>Gallery</a>
              <a href="/#faq" className="block py-3 px-2 text-slate-300 hover:text-white hover:bg-zinc-700 rounded transition-colors" onClick={closeMenu}>FAQs</a>
              
              <div className="pt-4 border-t border-zinc-700">
                <a 
                  href={`tel:${phoneHref}`} 
                  className="btn-gold block px-4 py-3 rounded-lg font-semibold text-center"
                  onClick={closeMenu}
                >
                  Call {phone}
                </a>
              </div>
            </nav>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
