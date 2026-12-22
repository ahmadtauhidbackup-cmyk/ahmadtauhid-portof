import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/usePortfolioMotion';

export type PortfolioPage =
  | 'beranda'
  | 'proyek'
  | 'pengalaman'
  | 'keahlian'
  | 'kontak';

interface HeaderProps {
  brandName: string;
  activePage: PortfolioPage;
  onNavigate: (page: PortfolioPage) => void;
  onContactClick: () => void;
}

const NAV_LINKS: { id: PortfolioPage; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'kontak', label: 'Kontak' },
];

export function Header({
  brandName,
  activePage,
  onNavigate,
  onContactClick,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progress = useScrollProgress();

  const handleSelect = (page: PortfolioPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 t-header backdrop-blur-xl border-b transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="font-display text-lg font-semibold tracking-tight t-text hover:t-accent-text transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg t-accent-soft border text-[11px] font-mono font-semibold">
            AT
          </span>
          <span>{brandName}</span>
        </button>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-1 p-1 rounded-xl border t-border bg-[var(--th-surface-subtle)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSelect(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 't-btn-accent font-semibold shadow-sm'
                    : 't-muted hover:t-text'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold t-btn-accent rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hubungi Saya
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg t-text hover:bg-[var(--th-surface-subtle)] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Animated scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#9A7225] via-[#D4AF63] to-[#3B82F6] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t t-border t-surface-solid backdrop-blur-xl">
          <nav
            aria-label="Navigasi seluler"
            className="px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelect(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 px-3 text-left text-base font-medium rounded-lg border-b t-border last:border-b-0 flex items-center justify-between transition-colors cursor-pointer ${
                    isActive ? 't-accent-soft border' : 't-text t-row-hover'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--th-accent)]" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="mt-4 w-full py-3.5 px-4 text-sm font-semibold t-btn-accent rounded-lg transition-colors cursor-pointer"
            >
              Hubungi Saya
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
