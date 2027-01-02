import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { LocalizedSiteContent } from '../data/siteContent';

interface NavbarProps {
  copy: LocalizedSiteContent['nav'];
}

export function Navbar({ copy }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#program', label: copy.program },
    { href: '#metodologi', label: copy.methodology },
    { href: '#portofolio', label: copy.portfolio },
    { href: '#tentang', label: copy.about },
    { href: '#faq', label: copy.faq },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-[#E2E8F0]'
          : 'bg-white border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          className="font-display text-[17px] font-bold tracking-tight text-[#0B1220] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors"
        >
          Sardi Irfansyah
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] transition-colors border-b border-transparent hover:border-[#1D4ED8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {copy.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0B1220] hover:bg-[#F1F5F9] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-5 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-[#334155] hover:text-[#1D4ED8] border-b border-[#F1F5F9] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center w-full py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors"
            >
              {copy.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
