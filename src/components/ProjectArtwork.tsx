import { Project } from '../types';

interface ProjectArtworkProps {
  project: Project;
  className?: string;
}

export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  if (project.videoSrc && (!project.gallery || project.gallery.length === 0)) {
    return (
      <div className={`relative overflow-hidden bg-[#0F1014] ${className}`}>
        <video
          src={project.videoSrc}
          controls
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (project.mediaSrc) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] ${className}`}
      >
        <img
          src={project.mediaSrc}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[50%_56%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07080D]/65 via-transparent to-transparent pointer-events-none"
        />
      </div>
    );
  }

  switch (project.visualType) {
    case 'mobile-app':
      if (project.gallery && project.gallery.length >= 3) {
        const heroScreen = project.gallery[0];
        const leftScreen = project.gallery[2];
        const rightScreen = project.gallery[6] ?? project.gallery[1];

        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] px-5 pt-7 pb-0 sm:px-8 sm:pt-9 flex items-end justify-center ${className}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(212,175,99,0.16),transparent_62%)]" />
            <div className="relative z-10 flex items-end justify-center gap-0 w-full max-w-[540px]">
              {/* Left side phone */}
              <div className="hidden sm:block w-[138px] md:w-[152px] -mr-6 mb-0 translate-y-4 rounded-t-[20px] border border-b-0 border-[#2E3240] bg-[#0B0C10] p-1.5 opacity-80 transition-transform duration-300 ease-out group-hover:-translate-x-1.5 group-hover:opacity-95 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <div className="rounded-t-[15px] overflow-hidden bg-white aspect-[9/17.5]">
                  <img
                    src={leftScreen.src}
                    alt={leftScreen.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Center hero phone */}
              <div className="relative z-20 w-[190px] sm:w-[186px] md:w-[202px] rounded-t-[24px] border border-b-0 border-[#D4AF63]/45 bg-[#090A0E] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                <div className="w-10 h-1 rounded-full bg-[#2A2E3A] mx-auto mb-1.5" />
                <div className="rounded-t-[16px] overflow-hidden bg-white aspect-[9/17]">
                  <img
                    src={heroScreen.src}
                    alt={heroScreen.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Right side phone */}
              <div className="hidden sm:block w-[138px] md:w-[152px] -ml-6 mb-0 translate-y-4 rounded-t-[20px] border border-b-0 border-[#2E3240] bg-[#0B0C10] p-1.5 opacity-80 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:opacity-95 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <div className="rounded-t-[15px] overflow-hidden bg-white aspect-[9/17.5]">
                  <img
                    src={rightScreen.src}
                    alt={rightScreen.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex items-center justify-center ${className}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(212,175,99,0.12),transparent_55%)]" />
          <div className="relative z-10 w-full max-w-[440px] flex items-center justify-center gap-5 sm:gap-7">
            <div className="w-[156px] sm:w-[178px] rounded-[24px] border border-[#323644] bg-[#12141A] p-3.5 shrink-0 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="w-10 h-1 rounded-full bg-[#2B2F3B] mx-auto mb-3.5" />
              <p className="text-[10px] font-mono text-[#D4AF63] tracking-wider mb-1">
                BDI iCENTER
              </p>
              <p className="font-display text-sm font-semibold text-[#F5F4F0] leading-tight mb-3">
                Jadwal Salat &amp; Kajian
              </p>
            </div>
          </div>
        </div>
      );

    case 'livestream':
      if (project.gallery && project.gallery.length >= 3) {
        const mainShot = project.gallery[0];
        const sideOne = project.gallery[1];
        const sideTwo = project.gallery[2];
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="flex flex-col gap-2">
              <div className="rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[16/9] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={mainShot.src}
                  alt={mainShot.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_54%]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[sideOne, sideTwo].map((shot) => (
                  <div
                    key={shot.src}
                    className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[16/10] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  >
                    <img
                      src={shot.src}
                      alt={shot.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_38%]"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>OBS Studio · YouTube Live</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Dokumentasi BTS
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex flex-col justify-between ${className}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,99,0.1),transparent_55%)]" />
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A1A6B0] border-b border-[#232630] pb-3">
            <span>OBS BROADCAST SUITE</span>
            <span className="tabular-nums text-[#D4AF63]">16:9 · 1080p</span>
          </div>

          <div className="relative z-10 my-5 grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-8 rounded-xl border border-[#2D313D] bg-[#12141A] p-4 flex flex-col justify-between min-h-[116px]">
              <p className="text-[10px] font-mono text-[#A1A6B0]">PROGRAM SCENE</p>
              <div>
                <p className="font-display text-base sm:text-lg font-semibold text-[#F5F4F0] leading-tight">
                  Siaran Langsung YouTube BDI
                </p>
                <p className="text-[11px] text-[#A1A6B0] mt-1">
                  Kamera utama · Overlay · Audio mix
                </p>
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="flex-1 rounded-lg border border-[#232630] bg-[#12141A] p-2.5 flex items-end">
                <span className="text-[10px] font-mono text-[#A1A6B0]">CAM 02</span>
              </div>
              <div className="flex-1 rounded-lg border border-[#232630] bg-[#12141A] p-2.5 flex items-end">
                <span className="text-[10px] font-mono text-[#D4AF63]">SLIDE</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-[11px] font-mono text-[#A1A6B0]">
            <span>Audio</span>
            <div className="flex-1 h-1.5 rounded-full bg-[#1E212B] overflow-hidden">
              <div className="h-full w-3/4 bg-[#D4AF63] rounded-full" />
            </div>
            <span className="tabular-nums">-12 dB</span>
          </div>
        </div>
      );

    case 'media-bdi':
      if (project.gallery && project.gallery.length > 0) {
        const previewShots = project.gallery.slice(0, 4);
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="grid grid-cols-2 gap-2.5">
              {previewShots.map((shot, i) => (
                <div
                  key={shot.src}
                  className={`rounded-lg overflow-hidden border bg-[#13151B] aspect-[16/9] transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                    i === 0 ? 'border-[#D4AF63]/45' : 'border-[#262A36]'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>@bdipertamina</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Gambar{project.videoSrc ? ' + 1 Reels' : ''}
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex flex-col justify-center ${className}`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-sm font-semibold text-[#F5F4F0]">
              Media BDI Pertamina
            </span>
            <span className="text-[11px] font-mono text-[#D4AF63]">IG &amp; Publikasi</span>
          </div>
        </div>
      );

    case 'print-design':
      if (project.gallery && project.gallery.length >= 2) {
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-4 sm:p-5 flex flex-col justify-center ${className}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,99,0.12),transparent_60%)]" />
            <div className="relative z-10 flex items-center justify-center gap-3.5 sm:gap-5 py-1">
              {project.gallery.slice(0, 2).map((card, i) => (
                <div
                  key={card.src}
                  className={`w-[44%] max-w-[148px] rounded-xl overflow-hidden border bg-white p-1 shadow-[0_18px_42px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out ${
                    i === 0
                      ? 'border-[#D4AF63]/55 -rotate-2 group-hover:-rotate-3 group-hover:-translate-y-1'
                      : 'border-[#343845] rotate-2 translate-y-2 group-hover:rotate-3 group-hover:translate-y-1'
                  }`}
                >
                  <div className="rounded-lg overflow-hidden aspect-[9/16] bg-white">
                    <img
                      src={card.src}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>SESAMA Pertamina · CREW</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} ID Card
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex items-center justify-center ${className}`}
        >
          <p className="font-display text-lg font-semibold text-[#F5F4F0]">
            SESAMA Pertamina
          </p>
        </div>
      );

    case 'social-sport':
      if (project.gallery && project.gallery.length >= 3) {
        const feedShot = project.gallery[0];
        const posterOne = project.gallery[1];
        const posterTwo = project.gallery[2];
        const reelsPoster = project.videos?.[0]?.poster;
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-5 rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[9/14] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={reelsPoster ?? posterOne.src}
                  alt={project.videos?.[0]?.title ?? posterOne.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="col-span-7 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {[posterOne, posterTwo].map((shot) => (
                    <div
                      key={shot.src}
                      className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[4/5] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex-1 min-h-[68px] rounded-lg overflow-hidden border border-[#262A36] bg-white transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={feedShot.src}
                    alt={feedShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>@asportcenter_</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Gambar
                {project.videos && project.videos.length > 0
                  ? ` + ${project.videos.length} Reels`
                  : ''}
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex flex-col justify-center ${className}`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-sm font-semibold text-[#F5F4F0]">
              @asportcenter_
            </span>
            <span className="text-[11px] font-mono text-[#A1A6B0]">Instagram Grid</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {['01', '02', '03', '04', '05', '06'].map((slot, i) => (
              <div
                key={slot}
                className={`aspect-square rounded-lg border p-2.5 flex flex-col justify-between ${
                  i === 1
                    ? 'border-[#D4AF63]/45 bg-[#191815]'
                    : 'border-[#232630] bg-[#13151B]'
                }`}
              >
                <span className="text-[9px] font-mono text-[#A1A6B0] tabular-nums">
                  {slot}
                </span>
                <span className="text-[10px] text-[#F5F4F0] font-medium truncate">
                  {i === 0
                    ? 'Jadwal'
                    : i === 1
                    ? 'Match'
                    : i === 2
                    ? 'Story'
                    : i === 3
                    ? 'Liputan'
                    : i === 4
                    ? 'Reels'
                    : 'Info'}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'social-swim':
      if (project.gallery && project.gallery.length >= 4) {
        const feedShot = project.gallery[0];
        const teamPoster = project.gallery[1];
        const soloPoster = project.gallery[2];
        const shirtMockup = project.gallery[project.gallery.length - 1];
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-5 rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[9/14] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={feedShot.src}
                  alt={feedShot.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="col-span-7 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {[teamPoster, soloPoster].map((shot) => (
                    <div
                      key={shot.src}
                      className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[4/5] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    >
                      <img
                        src={shot.src}
                        alt={shot.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex-1 min-h-[68px] rounded-lg overflow-hidden border border-[#262A36] bg-black transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={shirtMockup.src}
                    alt={shirtMockup.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>@niagaraswim_</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Gambar
                {project.videos && project.videos.length > 0
                  ? ` + ${project.videos.length} Reels`
                  : ''}
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex flex-col justify-center ${className}`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-sm font-semibold text-[#F5F4F0]">
              @niagaraswim_
            </span>
            <span className="text-[11px] font-mono text-[#A1A6B0]">Konten &amp; Reels</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-5 aspect-[3/4] rounded-xl border border-[#D4AF63]/40 bg-[#14171F] p-3.5 flex flex-col justify-between">
              <span className="text-[9px] font-mono text-[#D4AF63]">REELS</span>
              <p className="font-display text-sm font-semibold text-[#F5F4F0] leading-snug">
                Dokumentasi Sesi Renang
              </p>
            </div>
            <div className="col-span-7 flex flex-col gap-2.5">
              <div className="flex-1 rounded-xl border border-[#232630] bg-[#13151B] p-3 flex flex-col justify-between">
                <span className="text-[9px] font-mono text-[#A1A6B0]">FEED 01</span>
                <p className="text-xs text-[#F5F4F0]">Highlight Latihan</p>
              </div>
              <div className="flex-1 rounded-xl border border-[#232630] bg-[#13151B] p-3 flex flex-col justify-between">
                <span className="text-[9px] font-mono text-[#A1A6B0]">FEED 02</span>
                <p className="text-xs text-[#F5F4F0]">Informasi Program</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'volunteer-ops':
      if (project.gallery && project.gallery.length >= 3) {
        const teamShot = project.gallery[0];
        const truckShot = project.gallery[1];
        const packShot = project.gallery[2];
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="grid grid-cols-12 gap-2.5 items-stretch">
              <div className="col-span-6 rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[3/4] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={teamShot.src}
                  alt={teamShot.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_40%]"
                />
              </div>
              <div className="col-span-6 flex flex-col gap-2.5">
                <div className="flex-1 min-h-[96px] rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={truckShot.src}
                    alt={truckShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_38%]"
                  />
                </div>
                <div className="flex-1 min-h-[96px] rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={packShot.src}
                    alt={packShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_44%]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>BAZMA × BDI Pertamina</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Dokumentasi
              </span>
            </div>
          </div>
        );
      }

      return null;

    case 'event-ops':
      if (project.gallery && project.gallery.length >= 3) {
        const heroGroup = project.gallery[0];
        const crewShot = project.gallery[1];
        const teamShot = project.gallery[2];
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="flex flex-col gap-2">
              <div className="rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[16/9] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={heroGroup.src}
                  alt={heroGroup.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_54%]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[crewShot, teamShot].map((shot) => (
                  <div
                    key={shot.src}
                    className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[16/10] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  >
                    <img
                      src={shot.src}
                      alt={shot.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_35%]"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>Banyu Hilir – Hikaru Potential</span>
              <span className="text-[#D4AF63] tabular-nums">
                {project.gallery.length} Dokumentasi
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-6 sm:p-8 flex flex-col justify-between ${className}`}
        >
          <p className="text-[10px] font-mono text-[#D4AF63]">
            BANYU HILIR – HIKARU POTENTIAL 2026
          </p>
          <p className="text-sm font-medium text-[#F5F4F0]">
            Koordinasi Peserta, Official &amp; Teknis Lomba
          </p>
        </div>
      );

    case 'event-jambi':
      if (project.gallery && project.gallery.length >= 3) {
        const gifBackdrop = project.gallery[0];
        const operatorShot = project.gallery[1];
        const groupShot = project.gallery[2];
        return (
          <div
            className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-3.5 sm:p-4 flex flex-col justify-center ${className}`}
          >
            <div className="flex flex-col gap-2">
              <div className="relative rounded-lg overflow-hidden border border-[#D4AF63]/45 bg-[#090A0E] aspect-[16/9] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                <img
                  src={gifBackdrop.src}
                  alt={gifBackdrop.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#07080D]/80 border border-[#D4AF63]/50 text-[10px] font-mono font-semibold text-[#D4AF63] tracking-wider backdrop-blur-sm">
                  GIF
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[16/10] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={operatorShot.src}
                    alt={operatorShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_62%]"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#262A36] bg-[#13151B] aspect-[16/10] transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                  <img
                    src={groupShot.src}
                    alt={groupShot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_58%]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#A4AAB6] px-0.5">
              <span>Pertamina EP Jambi</span>
              <span className="text-[#D4AF63] tabular-nums">
                1 GIF + 2 Foto
              </span>
            </div>
          </div>
        );
      }

      return (
        <div
          className={`relative overflow-hidden bg-[#0D0E12] border border-[#232630] p-5 sm:p-7 flex flex-col justify-between ${className}`}
        >
          <p className="font-display text-lg font-semibold text-[#F5F4F0]">
            Silaturahim Alumni Pertamina EP Jambi
          </p>
        </div>
      );
  }
}
