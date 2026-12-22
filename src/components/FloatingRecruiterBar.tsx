import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  FileText,
  Instagram,
  Mail,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { PortfolioProfile } from '../types';
import { getGmailComposeUrl } from '../data/portfolioData';

interface FloatingRecruiterBarProps {
  profile: PortfolioProfile;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function FloatingRecruiterBar({
  profile,
  theme,
  onToggleTheme,
  onOpenResume,
}: FloatingRecruiterBarProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const gmailUrl = getGmailComposeUrl(profile.email);

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 print:hidden">
      {expanded && (
        <div
          role="region"
          aria-label="Aksi cepat rekruter"
          className="fab-pop t-surface-solid border rounded-2xl p-2.5 w-[248px] backdrop-blur-xl"
        >
          <p className="px-2.5 pt-1 pb-2 text-[11px] font-mono uppercase tracking-wider t-accent-text border-b t-border mb-1.5">
            Akses Cepat Rekruter
          </p>

          <div className="space-y-1">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setExpanded(false)}
              className="flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl t-row-hover transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold t-text">Chat WhatsApp</p>
                  <p className="text-[11px] t-muted font-mono tabular-nums truncate">
                    {profile.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 t-muted group-hover:t-accent-text shrink-0" />
            </a>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setExpanded(false)}
              className="flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl t-row-hover transition-colors group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/15 t-accent-text shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold t-text">Kirim Gmail</p>
                  <p className="text-[11px] t-muted truncate">Langsung tulis email</p>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 t-muted group-hover:t-accent-text shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl t-row-hover transition-colors text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400 shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold t-text">Lihat &amp; Unduh CV</p>
                  <p className="text-[11px] t-muted">Ringkasan &amp; PDF asli</p>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 t-muted shrink-0" />
            </button>

            <div className="pt-1.5 mt-1 border-t t-border">
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                onClick={() => setExpanded(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl t-btn-ghost text-xs font-medium transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 t-accent-text" />
                <span>Instagram {profile.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 t-muted" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating Control Cluster */}
      <div className="t-surface-solid border rounded-full p-1.5 flex items-center gap-1.5 backdrop-blur-xl">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
          }
          title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full t-btn-ghost transition-transform duration-150 hover:scale-105 cursor-pointer"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-[#D4AF63]" />
          ) : (
            <Moon className="w-4 h-4 text-[#9A7225]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={
            expanded ? 'Tutup aksi cepat rekruter' : 'Buka kontak cepat rekruter'
          }
          className="inline-flex items-center gap-2 h-10 px-4 rounded-full t-btn-accent text-xs sm:text-sm font-semibold transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap cursor-pointer"
        >
          {expanded ? (
            <>
              <X className="w-4 h-4" />
              <span>Tutup</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" />
              <span>Kontak Cepat</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
