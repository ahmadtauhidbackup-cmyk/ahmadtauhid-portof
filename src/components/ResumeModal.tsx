import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EducationItem,
  ExperienceItem,
  PortfolioProfile,
  SkillGroup,
} from '../types';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  profile: PortfolioProfile;
  experiences: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
}

export function ResumeModal({
  open,
  onClose,
  profile,
  experiences,
  skills,
  education,
}: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/82 backdrop-blur-sm print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white text-[#0E1116] rounded-2xl border border-[#232630] print:border-0 print:rounded-none print:max-h-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-[#E2E5EB] print:hidden">
          <p className="text-sm font-medium text-[#525B69]">
            Curriculum Vitae — {profile.name}
          </p>
          <div className="flex items-center gap-2">
            <a
              href={profile.cvUrl}
              download="CV_AhmadTauhid.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0E1116] hover:bg-[#232630] rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh PDF Asli</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0E1116] bg-[#F0F2F5] hover:bg-[#E2E5EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#0E1116] hover:bg-[#F0F2F5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-7">
          <header className="pb-5 border-b border-[#E2E5EB]">
            <h2
              id="resume-title"
              className="font-display text-3xl font-semibold tracking-tight text-[#0E1116]"
            >
              {profile.name}
            </h2>
            <p className="text-sm font-semibold text-[#8A6A24] mt-1">
              {profile.role}
            </p>
            <p className="text-xs sm:text-sm text-[#525B69] mt-2">
              {profile.location} · {profile.phone} · {profile.email}
            </p>
          </header>

          <section>
            <h3 className="text-xs font-semibold text-[#525B69] mb-2">
              Profil Profesional
            </h3>
            <p className="text-sm text-[#0E1116] leading-relaxed">
              {profile.bio}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-[#525B69] mb-3">
              Pengalaman Kerja
            </h3>
            <div className="divide-y divide-[#E2E5EB]">
              {experiences.map((exp) => (
                <div key={exp.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="text-sm font-semibold text-[#0E1116]">
                      {exp.company} — {exp.role}
                    </p>
                    <p className="text-xs font-mono text-[#525B69] tabular-nums">
                      {exp.period}
                    </p>
                  </div>
                  <p className="text-xs text-[#525B69] mt-0.5">{exp.employmentType}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-[#525B69] mb-3">
              Keahlian
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((s) => (
                <div key={s.index}>
                  <p className="text-sm font-semibold text-[#0E1116]">
                    {s.title}
                  </p>
                  <p className="text-xs text-[#525B69] leading-relaxed mt-0.5">
                    {s.skills}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-4 border-t border-[#E2E5EB]">
            <h3 className="text-xs font-semibold text-[#525B69] mb-3">
              Pendidikan
            </h3>
            <div className="space-y-2">
              {education.map((edu) => (
                <p key={edu.school} className="text-sm text-[#0E1116]">
                  <span className="font-semibold">{edu.school}</span>
                  <span className="mx-2 text-[#8A94A6]">·</span>
                  <span className="text-[#525B69]">{edu.detail}</span>
                  {edu.note && (
                    <>
                      <span className="mx-2 text-[#8A94A6]">·</span>
                      <span className="text-[#8A6A24] font-medium">{edu.note}</span>
                    </>
                  )}
                </p>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
