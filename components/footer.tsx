import Link from "next/link";
import { footerLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__panel">
        <div className="footer__layout">
          <div>
            <p className="footer__brand">{siteConfig.name}</p>
            <p className="footer__description">
              Operational systems design for teams that need cleaner workflows, more dependable data, and practical AI
              leverage.
            </p>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer__link">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
