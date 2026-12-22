import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { GENERAL_MEDIA_NEEDS, PROJECTS } from '../data/portfolioData';

interface AssetChecklistModalProps {
  open: boolean;
  onClose: () => void;
  checkedIds: string[];
  onToggleId: (id: string) => void;
}

export function AssetChecklistModal({
  open,
  onClose,
  checkedIds,
  onToggleId,
}: AssetChecklistModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const allItems = [
    ...GENERAL_MEDIA_NEEDS.map((i) => ({ id: i.id, fulfilled: Boolean(i.fulfilled) })),
    ...PROJECTS.flatMap((p) =>
      p.mediaNeeded.map((m) => ({ id: m.id, fulfilled: Boolean(m.fulfilled) }))
    ),
  ];
  const allItemsCount = allItems.length;
  const completedCount = allItems.filter(
    (item) => item.fulfilled || checkedIds.includes(item.id)
  ).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto t-surface-solid t-text rounded-2xl border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-5 t-header backdrop-blur-md border-b">
          <div>
            <h2
              id="checklist-title"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight t-text"
            >
              Daftar Aset Foto &amp; Video
            </h2>
            <p className="text-xs t-muted mt-1 tabular-nums">
              {completedCount} dari {allItemsCount} materi siap · Tersimpan di peramban
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar aset"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl t-btn-ghost transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          <section>
            <h3 className="font-display text-lg font-semibold t-accent-text mb-3">
              Aset Umum Profil
            </h3>
            <div className="divide-y t-divide border-y t-border">
              {GENERAL_MEDIA_NEEDS.map((item) => {
                const checked = Boolean(item.fulfilled) || checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={Boolean(item.fulfilled)}
                    onClick={() => onToggleId(item.id)}
                    className={`w-full text-left py-3.5 flex items-start gap-3.5 px-2 rounded-lg transition-colors ${
                      item.fulfilled ? 'cursor-default' : 't-row-hover cursor-pointer'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[var(--th-accent)] border-[var(--th-accent)] text-[var(--th-accent-ink)]'
                          : 't-border bg-transparent'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-sm font-medium ${
                          checked ? 'line-through t-muted' : 't-text'
                        }`}
                      >
                        {item.title}
                        <span className="mx-2 opacity-40" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-xs font-medium t-accent-text">
                          {item.fulfilled ? 'Terpasang' : item.type}
                        </span>
                      </span>
                      <span className="block text-xs t-muted mt-0.5">
                        {item.spec}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {PROJECTS.map((project) => (
            <section key={project.id}>
              <h3 className="font-display text-lg font-semibold t-text mb-1">
                {project.title}
              </h3>
              <p className="text-xs t-muted mb-3">
                {project.organization} · {project.category}
              </p>
              <div className="divide-y t-divide border-y t-border">
                {project.mediaNeeded.map((item) => {
                  const checked = Boolean(item.fulfilled) || checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={Boolean(item.fulfilled)}
                      onClick={() => onToggleId(item.id)}
                      className={`w-full text-left py-3.5 flex items-start gap-3.5 px-2 rounded-lg transition-colors ${
                        item.fulfilled ? 'cursor-default' : 't-row-hover cursor-pointer'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[var(--th-accent)] border-[var(--th-accent)] text-[var(--th-accent-ink)]'
                            : 't-border bg-transparent'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block text-sm font-medium ${
                            checked ? 'line-through t-muted' : 't-text'
                          }`}
                        >
                          {item.title}
                          <span className="mx-2 opacity-40" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-medium t-accent-text">
                            {item.fulfilled ? 'Terpasang' : item.type}
                          </span>
                        </span>
                        <span className="block text-xs t-muted mt-0.5">
                          {item.spec}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
