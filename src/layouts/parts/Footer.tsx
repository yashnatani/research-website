import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t border-border/30 mt-auto">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <img
                src="/airo-assets/images/logo/horizontal"
                alt="Maison Elara"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-foreground/50 leading-relaxed tracking-wide mt-3">
              Slow fashion, considered always.<br />
              Made with intention, worn with care.
            </p>
            <div className="flex items-center gap-2 mt-5 text-xs text-foreground/50 tracking-wide">
              <Leaf size={13} strokeWidth={1.5} className="text-primary/70" />
              <span>Carbon neutral by 2026</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase font-medium text-foreground/40 mb-5">Shop</h4>
            <ul className="flex flex-col gap-3">
              {['New Arrivals', 'Collections', 'Dresses', 'Tops', 'Trousers', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase font-medium text-foreground/40 mb-5">Brand</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Our Story', href: '/about' },
                { label: 'Sustainability', href: '/sustainability' },
                { label: 'Sourcing', href: '/sustainability' },
                { label: 'Journal', href: '/journal' },
                { label: 'Stockists', href: '/stockists' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help + Newsletter */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase font-medium text-foreground/40 mb-5">Help</h4>
            <ul className="flex flex-col gap-3 mb-8">
              {['Sizing Guide', 'Shipping & Returns', 'Care Instructions', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link
                    to="/contact"
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-foreground/40 tracking-wide">
            © {currentYear} Maison Elara. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-foreground/40 hover:text-foreground/70 transition-colors tracking-wide">
              Privacy
            </Link>
            <Link to="/terms" className="text-xs text-foreground/40 hover:text-foreground/70 transition-colors tracking-wide">
              Terms
            </Link>
            <Link to="/accessibility" className="text-xs text-foreground/40 hover:text-foreground/70 transition-colors tracking-wide">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
