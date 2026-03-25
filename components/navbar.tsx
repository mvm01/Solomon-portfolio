"use client";

import Link from "next/link";
import { useState } from "react";
import { navigationLinks, siteConfig } from "@/lib/site";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link href="/" className="navbar__brand">
          {siteConfig.name}
        </Link>
        <button
          type="button"
          className="button button--menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          Menu
        </button>
        <nav className="navbar__links" aria-label="Primary navigation">
          {navigationLinks.map((link) => (
            <Link key={link.label} href={link.href} className="navbar__link">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="navbar__cta">
            Book a Strategy Call
          </Link>
        </nav>
      </div>
      {isOpen ? (
        <nav id="mobile-nav" className="navbar__mobile" aria-label="Mobile navigation">
          <div className="navbar__mobile-list">
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="navbar__mobile-link"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" className="navbar__mobile-cta" onClick={() => setIsOpen(false)}>
              Book a Strategy Call
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
