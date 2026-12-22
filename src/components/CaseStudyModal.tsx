import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  FileText,
  Image as ImageIcon,
  Link2,
  X,
} from 'lucide-react';
import { MediaRequirement, Project } from '../types';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (topic: string) => void;
  currentIndex: number;
  totalCount: number;
}

function getMediaIcon(type: MediaRequirement['type'], fulfilled?: boolean) {
  if (fulfilled) {
    return <Check className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />;
  }
  switch (type) {
    case 'Video':
      return <Film className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />;
    case 'Tautan':
      return <Link2 className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />;
    case 'Dokumen':
      return <FileText className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />;
    default:
      return <ImageIcon className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />;
  }
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  onInquire,
  currentIndex,
  totalCount,
}: CaseStudyModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setActiveVideoIdx(0);
    setVideoError(false);
  }, [project?.id]);

  useEffect(() => {
    setVideoError(false);
  }, [activeVideoIdx]);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const gallery = project.gallery ?? [];
  const hasGallery = gallery.length > 0;
  const currentShot = hasGallery ? gallery[activeSlide] ?? gallery[0] : null;
  const videoList =
    project.videos && project.videos.length > 0
      ? project.videos
      : project.videoSrc
      ? [
          {
            src: project.videoSrc,
            poster: project.videoPoster,
            eyebrow: 'Contoh Video Reels · 9:16',
            title: 'Secercah Nasihat Islami',
            caption:
              'Produksi dan penyuntingan video Reels vertikal untuk akun @bdipertamina menampilkan Ustadz DR Idrianto Faishal, MA—lengkap dengan opening title, lower-third, teks Arab & subtitle Indonesia, elemen grafis, serta penyesuaian audio di CapCut.',
            sizeLabel: 'MP4 · 7,4 MB',
          },
        ]
      : [];
  const activeVideo =
    videoList.length > 0 ? videoList[activeVideoIdx] ?? videoList[0] : null;
  const remainingMedia = project.mediaNeeded.filter((m) => !m.fulfilled);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto t-surface-solid t-text rounded-2xl border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 t-header backdrop-blur-md border-b">
          <div className="flex items-center gap-2 text-xs sm:text-sm t-muted font-mono tabular-nums">
            <span className="t-accent-text font-semibold">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-sans">{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl t-btn-ghost transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          <div className="max-w-3xl mb-7">
            <p className="text-xs sm:text-sm t-muted mb-2.5">
              <span>{project.organization}</span>
              <span className="mx-2 opacity-50" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums font-mono">{project.year}</span>
            </p>
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-tight t-text leading-tight text-balance mb-3"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base t-body leading-relaxed">
              {project.summary}
            </p>
          </div>

          {hasGallery && currentShot ? (
            currentShot.orientation === 'landscape' ? (
              <div className="mb-9 rounded-2xl border border-[#232630] bg-[#070709] p-4 sm:p-6 space-y-5">
                <div className="relative rounded-xl overflow-hidden bg-[#12141A] aspect-[16/9] border border-[#232630]">
                  <img
                    src={currentShot.src}
                    alt={currentShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#0B0C10]"
                  />

                  {currentShot.src.toLowerCase().endsWith('.gif') && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#07080D]/80 border border-[#D4AF63]/55 text-[11px] font-mono font-semibold text-[#D4AF63] tracking-wider backdrop-blur-sm">
                      GIF · Animasi
                    </span>
                  )}

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Desain sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#07080D]/80 backdrop-blur-md border border-white/15 text-[#F5F4F0] hover:border-[#D4AF63]/70 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Desain berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#07080D]/80 backdrop-blur-md border border-white/15 text-[#F5F4F0] hover:border-[#D4AF63]/70 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-xs font-mono text-[#D4AF63] tabular-nums mb-1">
                      Tampilan {String(activeSlide + 1).padStart(2, '0')} dari{' '}
                      {String(gallery.length).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#F5F4F0]">
                      {currentShot.title}
                    </h3>
                    <p className="text-sm text-[#A1A6B0] leading-relaxed mt-1">
                      {currentShot.caption}
                    </p>
                  </div>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#07080D] bg-[#D4AF63] hover:bg-[#E4C583] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{project.externalLabel ?? 'Buka Tautan'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div
                    className={`grid gap-2.5 pt-2 border-t border-[#1E212B] ${
                      gallery.length >= 6
                        ? 'grid-cols-4 sm:grid-cols-8'
                        : 'grid-cols-3 sm:grid-cols-5'
                    }`}
                  >
                    {gallery.map((shot, idx) => {
                      const isSelected = idx === activeSlide;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Lihat desain ${shot.title}`}
                          className={`group rounded-lg overflow-hidden border p-0.5 transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#D4AF63] bg-[#D4AF63]/15'
                              : 'border-[#232630] bg-[#12141A] hover:border-[#3A3E4D]'
                          }`}
                        >
                          <div className="rounded-[5px] overflow-hidden aspect-[4/3] bg-[#0B0C10]">
                            <img
                              src={shot.src}
                              alt={shot.title}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover object-top transition-opacity ${
                                isSelected
                                  ? 'opacity-100'
                                  : 'opacity-65 group-hover:opacity-100'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : currentShot.orientation === 'poster' ? (
              <div className="mb-9 rounded-2xl border border-[#232630] bg-[#070709] p-5 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-6 flex items-center justify-center">
                    <div className="relative flex items-center gap-2 sm:gap-3 w-full justify-center">
                      {gallery.length > 1 && (
                        <button
                          type="button"
                          onClick={handlePrevSlide}
                          aria-label="Poster sebelumnya"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#15171D] border border-[#262A36] text-[#F5F4F0] hover:border-[#D4AF63]/60 transition-colors cursor-pointer shrink-0"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                      )}

                      <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-xl overflow-hidden border border-[#343845] bg-[#0B0C10] aspect-[4/5] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                        <img
                          src={currentShot.src}
                          alt={currentShot.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain bg-[#0B0C10]"
                        />
                      </div>

                      {gallery.length > 1 && (
                        <button
                          type="button"
                          onClick={handleNextSlide}
                          aria-label="Poster berikutnya"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#15171D] border border-[#262A36] text-[#F5F4F0] hover:border-[#D4AF63]/60 transition-colors cursor-pointer shrink-0"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-4">
                    <p className="text-xs font-mono text-[#D4AF63] tabular-nums">
                      Karya {String(activeSlide + 1).padStart(2, '0')} dari{' '}
                      {String(gallery.length).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F4F0] tracking-tight">
                      {currentShot.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A1A6B0] leading-relaxed">
                      {currentShot.caption}
                    </p>

                    {project.externalUrl && (
                      <div className="pt-1">
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#07080D] bg-[#D4AF63] hover:bg-[#E4C583] rounded-lg transition-colors whitespace-nowrap"
                        >
                          <span>{project.externalLabel ?? 'Buka Tautan'}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {gallery.length > 1 && (
                  <div
                    className={`grid gap-2.5 pt-4 border-t border-[#1E212B] ${
                      gallery.length <= 4
                        ? 'grid-cols-3 sm:grid-cols-4'
                        : 'grid-cols-4 sm:grid-cols-8'
                    }`}
                  >
                    {gallery.map((shot, idx) => {
                      const isSelected = idx === activeSlide;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Lihat karya ${shot.title}`}
                          className={`group rounded-lg overflow-hidden border p-0.5 transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#D4AF63] bg-[#D4AF63]/15'
                              : 'border-[#232630] bg-[#12141A] hover:border-[#3A3E4D]'
                          }`}
                        >
                          <div className="rounded-[5px] overflow-hidden aspect-[4/3] bg-[#0B0C10]">
                            <img
                              src={shot.src}
                              alt={shot.title}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover object-top transition-opacity ${
                                isSelected
                                  ? 'opacity-100'
                                  : 'opacity-65 group-hover:opacity-100'
                              }`}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="mb-9">
                <div className="rounded-2xl border border-[#232630] bg-[#070709] p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="md:col-span-6 flex items-center justify-center">
                    <div className="relative flex items-center gap-2 sm:gap-3">
                      {gallery.length > 1 && (
                        <button
                          type="button"
                          onClick={handlePrevSlide}
                          aria-label="Screenshot sebelumnya"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#15171D] border border-[#262A36] text-[#F5F4F0] hover:border-[#D4AF63]/60 transition-colors cursor-pointer shrink-0"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                      )}

                      <div className="w-[210px] sm:w-[240px] rounded-[28px] border border-[#343845] bg-[#12141A] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                        <div className="w-10 h-1 rounded-full bg-[#2A2E3A] mx-auto mb-1.5" />
                        <div className="rounded-[20px] overflow-hidden bg-white aspect-[9/19.5]">
                          <img
                            src={currentShot.src}
                            alt={currentShot.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>

                      {gallery.length > 1 && (
                        <button
                          type="button"
                          onClick={handleNextSlide}
                          aria-label="Screenshot berikutnya"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#15171D] border border-[#262A36] text-[#F5F4F0] hover:border-[#D4AF63]/60 transition-colors cursor-pointer shrink-0"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-4">
                    <p className="text-xs font-mono text-[#D4AF63] tabular-nums">
                      Layar {String(activeSlide + 1).padStart(2, '0')} dari{' '}
                      {String(gallery.length).padStart(2, '0')}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F4F0] tracking-tight">
                      {currentShot.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A1A6B0] leading-relaxed">
                      {currentShot.caption}
                    </p>

                    {project.externalUrl && (
                      <div className="pt-1">
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#07080D] bg-[#D4AF63] hover:bg-[#E4C583] rounded-lg transition-colors whitespace-nowrap"
                        >
                          <span>{project.externalLabel ?? 'Buka Tautan'}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    )}

                    {gallery.length > 1 && (
                      <div className="pt-4 border-t border-[#1E212B]">
                        <p className="text-xs text-[#8D93A0] mb-3">
                          Pilih layar untuk melihat detail
                        </p>
                        <div className="grid grid-cols-4 gap-2.5">
                          {gallery.map((shot, idx) => {
                            const isSelected = idx === activeSlide;
                            return (
                              <button
                                key={shot.src}
                                type="button"
                                onClick={() => setActiveSlide(idx)}
                                aria-label={`Lihat layar ${shot.title}`}
                                className={`group rounded-lg overflow-hidden border p-0.5 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'border-[#D4AF63] bg-[#D4AF63]/15'
                                    : 'border-[#232630] bg-[#12141A] hover:border-[#3A3E4D]'
                                }`}
                              >
                                <div
                                  className={`rounded-[5px] overflow-hidden bg-[#0B0C10] ${
                                    gallery.some(
                                      (g) =>
                                        g.orientation === 'landscape' ||
                                        g.orientation === 'poster'
                                    )
                                      ? 'aspect-[4/3]'
                                      : 'aspect-[9/14] bg-white'
                                  }`}
                                >
                                  <img
                                    src={shot.src}
                                    alt={shot.title}
                                    referrerPolicy="no-referrer"
                                    className={`w-full h-full object-cover object-top transition-opacity ${
                                      isSelected
                                        ? 'opacity-100'
                                        : 'opacity-65 group-hover:opacity-100'
                                    }`}
                                  />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          ) : (
            <ProjectArtwork
              project={project}
              className="rounded-xl w-full min-h-[240px] sm:min-h-[320px] mb-8"
            />
          )}

          {activeVideo && (
            <div className="mb-9 rounded-2xl border border-[#232630] bg-[#070709] p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-[260px] rounded-[24px] border border-[#D4AF63]/40 bg-[#12141A] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
                  <div className="rounded-[18px] overflow-hidden bg-black aspect-[9/16] relative">
                    {videoError ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-[#0F1219]">
                        <Film className="w-7 h-7 text-[#D4AF63] mb-3" />
                        <p className="text-xs text-[#A4AAB6] leading-relaxed mb-4">
                          Pemutar bawaan tidak dapat memuat video pada browser ini.
                        </p>
                        <a
                          href={activeVideo.src}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07080D] bg-[#D4AF63] rounded-lg"
                        >
                          <span>Buka Video MP4</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : (
                      <video
                        key={activeVideo.src}
                        controls
                        playsInline
                        preload="metadata"
                        poster={activeVideo.poster}
                        onError={() => setVideoError(true)}
                        className="w-full h-full object-cover"
                      >
                        <source src={activeVideo.src} type="video/mp4" />
                      </video>
                    )}
                  </div>
                </div>
              </div>
              <div className="md:col-span-7 space-y-4">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#D4AF63] tabular-nums">
                    {activeVideo.eyebrow ?? 'Contoh Video Reels · 9:16'}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F4F0] tracking-tight">
                    {activeVideo.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A1A6B0] leading-relaxed">
                    {activeVideo.caption}
                  </p>
                </div>

                {videoList.length > 1 && (
                  <div className="pt-3 border-t border-[#1E212B]">
                    <p className="text-xs text-[#8D93A0] mb-3">
                      Pilih contoh video Reels ({videoList.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {videoList.map((vid, idx) => {
                        const isSelected = idx === activeVideoIdx;
                        return (
                          <button
                            key={vid.src}
                            type="button"
                            onClick={() => setActiveVideoIdx(idx)}
                            className={`flex items-center gap-3 p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#D4AF63] bg-[#D4AF63]/10'
                                : 'border-[#232630] bg-[#12141A] hover:border-[#3A3E4D]'
                            }`}
                          >
                            <div className="w-11 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                              {vid.poster ? (
                                <img
                                  src={vid.poster}
                                  alt={vid.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Film className="w-4 h-4 text-[#D4AF63]" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] font-mono text-[#D4AF63] tabular-nums">
                                Reels {String(idx + 1).padStart(2, '0')}
                              </p>
                              <p className="text-xs font-medium text-[#F5F4F0] line-clamp-2 leading-snug mt-0.5">
                                {vid.title}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href={activeVideo.src}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#D4AF63] hover:text-[#E4C583] transition-colors"
                  >
                    <span>
                      Buka / Unduh Video
                      {activeVideo.sizeLabel ? ` (${activeVideo.sizeLabel})` : ''}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y t-border mb-8">
            <div>
              <p className="text-xs t-muted mb-1">Peran</p>
              <p className="text-sm font-medium t-text">{project.role}</p>
            </div>
            <div>
              <p className="text-xs t-muted mb-1">Teknologi &amp; Perangkat</p>
              <p className="text-sm font-medium t-text">
                {project.stackOrTools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-display text-xl font-semibold t-text mb-4">
              Kontribusi &amp; Pelaksanaan
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base t-body leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="t-accent-text shrink-0 font-mono" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Media Assets Status */}
          <div className="rounded-xl border t-surface p-5 sm:p-6 mb-8">
            <h3 className="font-display text-lg font-semibold t-text mb-1">
              {remainingMedia.length > 0
                ? hasGallery
                  ? 'Materi Tambahan (Opsional)'
                  : 'Materi yang Diperlukan untuk Proyek Ini'
                : 'Semua Materi Utama Sudah Terpasang'}
            </h3>
            <p className="text-xs sm:text-sm t-muted mb-4">
              {hasGallery
                ? remainingMedia.length > 0
                  ? 'Materi visual utama sudah ditampilkan di galeri interaktif atas. Anda dapat melengkapi materi opsional berikut bila ada.'
                  : 'Seluruh dokumentasi visual dan tautan utama proyek ini sudah terpasang di galeri interaktif atas.'
                : 'Kirimkan file berikut agar slot pratinjau di atas dapat diganti dengan karya asli Anda.'}
            </p>
            <div className="divide-y t-divide">
              {project.mediaNeeded.map((media) => (
                <div key={media.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                  {getMediaIcon(media.type, media.fulfilled)}
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        media.fulfilled ? 't-muted' : 't-text'
                      }`}
                    >
                      <span>{media.title}</span>
                      <span className="mx-2 opacity-40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-medium t-accent-text">
                        {media.fulfilled ? 'Terpasang' : media.type}
                      </span>
                    </p>
                    <p className="text-xs t-muted mt-0.5">{media.spec}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t t-border">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-2 py-2.5 px-3.5 text-xs sm:text-sm font-medium t-btn-ghost rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 t-accent-text" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 py-2.5 px-3.5 text-xs sm:text-sm font-medium t-btn-ghost rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Berikutnya</span>
                <ArrowRight className="w-4 h-4 t-accent-text" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = project.title;
                onClose();
                onInquire(`Diskusi proyek: ${title}`);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold t-btn-accent rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Diskusikan Proyek</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
