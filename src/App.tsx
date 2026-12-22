import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ClipboardList,
  Copy,
  Download,
  FileText,
  FolderOpen,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  DEFAULT_PROFILE,
  EDUCATION,
  EVENT_EXPERIENCES,
  HERO_PORTRAIT_URL,
  HERO_ROLES,
  KEY_HIGHLIGHTS,
  MARQUEE_ITEMS,
  ORGANIZATIONS,
  PROJECT_CATEGORIES,
  PROJECTS,
  SKILL_GROUPS,
  TRAININGS,
  VOLUNTEERING,
  WORK_EXPERIENCES,
  getGmailComposeUrl,
} from './data/portfolioData';
import {
  ContactMessage,
  Project,
  ProjectCategory,
} from './types';
import {
  handleSpotlightMove,
  useRoleCycler,
} from './hooks/usePortfolioMotion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Header, PortfolioPage } from './components/Header';
import { Reveal } from './components/Reveal';
import { ProjectArtwork } from './components/ProjectArtwork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AssetChecklistModal } from './components/AssetChecklistModal';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { FloatingRecruiterBar } from './components/FloatingRecruiterBar';

const STORAGE_MESSAGES_KEY = 'portfolio_ahmad_messages_v1';
const STORAGE_CHECKLIST_KEY = 'portfolio_ahmad_checklist_v1';
const STORAGE_THEME_KEY = 'portfolio_ahmad_theme_v1';

const VALID_PAGES: PortfolioPage[] = [
  'beranda',
  'proyek',
  'pengalaman',
  'keahlian',
  'kontak',
];

function parsePageFromHash(): PortfolioPage {
  if (typeof window === 'undefined') return 'beranda';
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGES.includes(cleaned as PortfolioPage)) {
    return cleaned as PortfolioPage;
  }
  return 'beranda';
}

function loadTheme(): 'dark' | 'light' {
  try {
    const raw = localStorage.getItem(STORAGE_THEME_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // Abaikan jika penyimpanan lokal tidak tersedia
  }
  return 'dark';
}

function loadMessages(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch {
    return [];
  }
}

function loadChecklist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

interface PageFooterNavProps {
  prev?: { id: PortfolioPage; label: string };
  next?: { id: PortfolioPage; label: string };
  onNavigate: (page: PortfolioPage) => void;
}

function PageFooterNav({ prev, next, onNavigate }: PageFooterNavProps) {
  return (
    <div className="mt-14 pt-8 border-t t-border flex flex-wrap items-center justify-between gap-4">
      {prev ? (
        <button
          type="button"
          onClick={() => onNavigate(prev.id)}
          className="t-btn-ghost inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 hover:-translate-x-0.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 t-accent-text" />
          <span>{prev.label}</span>
        </button>
      ) : (
        <span />
      )}
      {next && (
        <button
          type="button"
          onClick={() => onNavigate(next.id)}
          className="t-btn-accent inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>{next.label}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

const MANAGED_IG_ACCOUNTS = [
  {
    handle: '@bdipertamina',
    label: 'BDI Pertamina',
    url: 'https://www.instagram.com/bdipertamina?fqnt=OTdreWV0N3oxOGVr',
  },
  {
    handle: '@niagaraswim_',
    label: 'Niagara Swim',
    url: 'https://www.instagram.com/niagaraswim_?knvt=MTl2eXVnbzJsOHIzOQ==',
  },
  {
    handle: '@asportcenter_',
    label: 'ASportCenter',
    url: 'https://www.instagram.com/asportcenter_?bqrl=NG01M2piODlnaThi',
  },
];

export default function App() {
  const profile = DEFAULT_PROFILE;
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());
  const [messages, setMessages] = useState<ContactMessage[]>(() => loadMessages());
  const [checkedAssetIds, setCheckedAssetIds] = useState<string[]>(() =>
    loadChecklist()
  );
  const [activePage, setActivePage] = useState<PortfolioPage>(() =>
    parsePageFromHash()
  );
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Semua');
  const [experienceTab, setExperienceTab] = useState<'kerja' | 'event'>('kerja');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const activeRoleIndex = useRoleCycler(HERO_ROLES, 2800);
  const gmailComposeUrl = getGmailComposeUrl(
    profile.email,
    `Peluang Kerja / Kolaborasi — ${profile.name}`,
    `Halo ${profile.name},\n\nSaya tertarik untuk berdiskusi lebih lanjut terkait peluang kerja atau kolaborasi.\n\nSalam,`
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parsePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PortfolioPage) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_CHECKLIST_KEY,
        JSON.stringify(checkedAssetIds)
      );
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
  }, [checkedAssetIds]);

  useEffect(() => {
    const pageTitles: Record<PortfolioPage, string> = {
      beranda: `${profile.name} — ${profile.role}`,
      proyek: `Proyek — ${profile.name}`,
      pengalaman: `Pengalaman — ${profile.name}`,
      keahlian: `Keahlian & Profil — ${profile.name}`,
      kontak: `Kontak — ${profile.name}`,
    };
    document.title = pageTitles[activePage];
  }, [activePage, profile.name, profile.role]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activeProjectIndex = useMemo(() => {
    if (!activeProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === activeProjectId);
  }, [activeProjectId, filteredProjects]);

  const activeProject: Project | null =
    activeProjectIndex >= 0 ? filteredProjects[activeProjectIndex] : null;

  const openContact = (topic?: string) => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  const handleToggleChecklist = (id: string) => {
    setCheckedAssetIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handlePrevProject = () => {
    if (filteredProjects.length === 0) return;
    const prevIdx =
      (activeProjectIndex - 1 + filteredProjects.length) %
      filteredProjects.length;
    setActiveProjectId(filteredProjects[prevIdx].id);
  };

  const handleNextProject = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (activeProjectIndex + 1) % filteredProjects.length;
    setActiveProjectId(filteredProjects[nextIdx].id);
  };

  const displayedExperiences =
    experienceTab === 'kerja' ? WORK_EXPERIENCES : EVENT_EXPERIENCES;

  const quickExploreCards: {
    id: PortfolioPage;
    index: string;
    title: string;
    desc: string;
    meta: string;
    icon: typeof FolderOpen;
  }[] = [
    {
      id: 'proyek',
      index: '01',
      title: 'Proyek & Karya',
      desc: 'Aplikasi mobile, live streaming, desain grafis, Reels, event, & kerelawanan.',
      meta: `${PROJECTS.length} Proyek`,
      icon: FolderOpen,
    },
    {
      id: 'pengalaman',
      index: '02',
      title: 'Pengalaman',
      desc: 'Rekam jejak kerja di BDI Pertamina, side job digital, magang, PKL, dan event.',
      meta: `${WORK_EXPERIENCES.length + EVENT_EXPERIENCES.length} Peran`,
      icon: Briefcase,
    },
    {
      id: 'keahlian',
      index: '03',
      title: 'Keahlian & Profil',
      desc: '5 bidang kompetensi utama, pendidikan, pelatihan, organisasi, dan relawan.',
      meta: `${SKILL_GROUPS.length} Bidang`,
      icon: Layers,
    },
    {
      id: 'kontak',
      index: '04',
      title: 'Kontak',
      desc: 'Terhubung langsung via WhatsApp, Gmail, atau Instagram pribadi.',
      meta: 'Langsung',
      icon: Mail,
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col t-text">
      <AmbientBackdrop />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          brandName={profile.name}
          activePage={activePage}
          onNavigate={navigateTo}
          onContactClick={() => openContact()}
        />

        <main className="flex-1 flex flex-col">
          {activePage === 'beranda' && (
            <div key="beranda" className="page-enter">
              {/* Viewport 1: Minimal, Editorial Full-Viewport Hero */}
              <section
                id="beranda"
                className="relative max-w-7xl mx-auto px-5 sm:px-8 min-h-[calc(100svh-4.15rem)] flex flex-col justify-center py-10 sm:py-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div className="lg:col-span-5 flex justify-center lg:justify-start hero-photo-in order-1">
                    <div className="hero-photo-float crop-frame relative w-full max-w-[330px] sm:max-w-[385px] lg:max-w-[425px]">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-3 rounded-[34px] bg-gradient-to-br from-[#D4AF63]/28 via-transparent to-[#3B82F6]/22 blur-2xl opacity-70"
                      />
                      <div className="relative t-surface-solid rounded-[26px] border p-2.5">
                        <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] bg-[#121622]">
                          <img
                            src={HERO_PORTRAIT_URL}
                            alt={`Foto profil ${profile.name}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[58%_68%] scale-[1.06] transition-transform duration-700 ease-out hover:scale-[1.1]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#080A10]/72 via-transparent to-transparent pointer-events-none"
                          />
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#07080D]/68 backdrop-blur-md border border-white/12 text-[#F5F4F0]">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium truncate">
                              <MapPin className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
                              <span className="truncate">{profile.location}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D4AF63] shrink-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              Tersedia
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 text-center lg:text-left order-2">
                    <p className="hero-rise-1 eyebrow-line text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] t-accent-text mb-4">
                      Portofolio · {new Date().getFullYear()}
                    </p>

                    <h1 className="hero-rise-1 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-bold tracking-[-0.04em] leading-[1.02] text-gold-shimmer text-balance">
                      {profile.headline}
                    </h1>

                    <div className="hero-rise-2 mt-5 min-h-[2rem] flex items-center justify-center lg:justify-start">
                      <p
                        key={HERO_ROLES[activeRoleIndex]}
                        className="role-enter text-base sm:text-xl font-medium t-accent-text tracking-[0.005em]"
                      >
                        {HERO_ROLES[activeRoleIndex]}
                      </p>
                    </div>

                    <p className="hero-rise-3 mt-5 text-base sm:text-lg t-body leading-[1.75] max-w-[54ch] mx-auto lg:mx-0">
                      {profile.lead}
                    </p>
                  </div>
                </div>

                <a
                  href="#ringkasan"
                  aria-label="Gulir ke ringkasan"
                  className="scroll-cue absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full t-btn-ghost transition-colors"
                >
                  <ArrowDown className="w-4 h-4 t-accent-text" />
                </a>
              </section>

              {/* Editorial Summary + Quick Page Navigation Cards */}
              <section
                id="ringkasan"
                className="border-t t-band backdrop-blur-md"
              >
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
                    {KEY_HIGHLIGHTS.map((item, idx) => (
                      <Reveal key={item.value} delayMs={idx * 60}>
                        <div
                          onMouseMove={handleSpotlightMove}
                          className="spotlight-card h-full rounded-2xl border t-surface p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--th-border-strong)]"
                        >
                          <p className="relative z-10 text-[11px] font-mono t-accent-text mb-2.5 tabular-nums">
                            0{idx + 1}
                          </p>
                          <p className="relative z-10 font-display text-lg sm:text-xl font-semibold tracking-tight t-text">
                            {item.value}
                          </p>
                          <p className="relative z-10 mt-1.5 text-sm t-muted leading-relaxed">
                            {item.label}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                      <div>
                        <p className="eyebrow-line text-[11px] font-mono uppercase tracking-[0.14em] t-accent-text mb-2">
                          Navigasi Cepat
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight t-text">
                          Jelajahi Portofolio
                        </h2>
                        <p className="mt-1.5 text-sm sm:text-base t-muted">
                          Pilih halaman sesuai kebutuhan Anda tanpa perlu scroll panjang.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setResumeOpen(true)}
                          className="t-btn-accent inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                        >
                          <FileText className="w-4 h-4" />
                          <span>Lihat CV</span>
                        </button>
                        <a
                          href={profile.cvUrl}
                          download="CV_AhmadTauhid.pdf"
                          className="t-btn-ghost inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                        >
                          <Download className="w-4 h-4 t-accent-text" />
                          <span>Unduh PDF</span>
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                      {quickExploreCards.map((card) => {
                        const Icon = card.icon;
                        return (
                          <button
                            key={card.id}
                            type="button"
                            onMouseMove={handleSpotlightMove}
                            onClick={() => navigateTo(card.id)}
                            className="spotlight-card group text-left h-full rounded-2xl border t-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--th-border-strong)] flex flex-col justify-between cursor-pointer"
                          >
                            <div className="relative z-10">
                              <div className="flex items-center justify-between gap-3 mb-5">
                                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl border t-accent-soft">
                                  <Icon className="w-5 h-5" />
                                </div>
                                <span className="text-[11px] font-mono t-muted tabular-nums">
                                  {card.index} · {card.meta}
                                </span>
                              </div>
                              <h3 className="font-display text-lg font-semibold t-text group-hover:t-accent-text transition-colors">
                                {card.title}
                              </h3>
                              <p className="mt-1.5 text-sm t-muted leading-relaxed">
                                {card.desc}
                              </p>
                            </div>
                            <span className="relative z-10 mt-6 pt-4 border-t t-border w-full inline-flex items-center justify-between text-xs font-semibold t-accent-text">
                              <span>Buka halaman</span>
                              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* Editorial Marquee Strip */}
              <div
                aria-hidden="true"
                className="border-y t-footer backdrop-blur-sm py-3.5 overflow-hidden select-none"
              >
                <div className="marquee-track text-sm t-muted">
                  {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                    (item, idx) => (
                      <span
                        key={`${item}-${idx}`}
                        className="inline-flex items-center"
                      >
                        <span className="px-6 whitespace-nowrap font-medium tracking-tight">
                          {item}
                        </span>
                        <span className="t-accent-text opacity-70">·</span>
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {activePage === 'proyek' && (
            <section
              key="proyek"
              id="proyek"
              className="page-enter max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 flex-1"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
                <div className="max-w-2xl">
                  <p className="eyebrow-line text-[11px] sm:text-xs font-mono t-accent-text tracking-[0.14em] uppercase mb-3">
                    Halaman 02 · {PROJECTS.length} Proyek &amp; Kegiatan
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] t-text text-balance">
                    Proyek &amp; Karya Pilihan
                  </h1>
                  <p className="mt-3 text-base t-muted leading-relaxed">
                    Klik setiap kartu untuk membuka studi kasus, galeri gambar,
                    pemutar video Reels, dan tautan akun Instagram asli.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setChecklistOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border t-accent-soft rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer w-fit"
                >
                  <ClipboardList className="w-4 h-4" />
                  <span>Daftar Foto &amp; Video</span>
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="flex items-center gap-1 p-1.5 t-surface border backdrop-blur-md rounded-xl overflow-x-auto max-w-full w-fit mb-10"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 't-btn-accent font-semibold shadow-sm'
                          : 't-muted hover:t-text t-row-hover'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, idx) => {
                  const isWide = selectedCategory === 'Semua' && idx === 0;
                  return (
                    <article
                      key={project.id}
                      className={`${
                        isWide ? 'lg:col-span-2' : 'col-span-1'
                      } h-full flex flex-col`}
                    >
                      <button
                        type="button"
                        onMouseMove={handleSpotlightMove}
                        onClick={() => setActiveProjectId(project.id)}
                        className="spotlight-card group w-full h-full text-left flex flex-col rounded-2xl border t-surface p-3 sm:p-3.5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[var(--th-border-strong)] cursor-pointer"
                      >
                        <ProjectArtwork
                          project={project}
                          className={`w-full rounded-xl transition-colors duration-200 ${
                            isWide
                              ? 'min-h-[260px] sm:min-h-[300px]'
                              : 'min-h-[235px] sm:min-h-[255px] flex-1'
                          }`}
                        />

                        <div className="relative z-10 px-1.5 pt-4 pb-1 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono t-accent-text mb-1.5">
                              <span>{project.category}</span>
                              <span className="mx-1.5 opacity-50" aria-hidden="true">
                                ·
                              </span>
                              <span className="tabular-nums">{project.year}</span>
                            </p>
                            <h2 className="font-display text-lg sm:text-xl font-semibold tracking-tight t-text group-hover:t-accent-text transition-colors">
                              {project.title}
                            </h2>
                            <p className="mt-1.5 text-sm t-muted line-clamp-2 leading-relaxed">
                              {project.subtitle}
                            </p>
                            <p className="mt-2.5 text-xs font-medium t-body opacity-80">
                              {project.organization}
                            </p>
                          </div>

                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl t-btn-ghost shrink-0 mt-0.5 transition-all duration-200 group-hover:border-[var(--th-border-strong)]">
                            <ArrowUpRight className="w-4 h-4 t-muted group-hover:t-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>

              <PageFooterNav
                prev={{ id: 'beranda', label: 'Kembali ke Beranda' }}
                next={{ id: 'pengalaman', label: 'Lanjut ke Pengalaman' }}
                onNavigate={navigateTo}
              />
            </section>
          )}

          {activePage === 'pengalaman' && (
            <section
              key="pengalaman"
              id="pengalaman"
              className="page-enter max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 flex-1"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="eyebrow-line text-[11px] sm:text-xs font-mono t-accent-text tracking-[0.14em] uppercase mb-3">
                    Halaman 03 · Rekam Jejak
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] t-text text-balance">
                    Pengalaman Kerja &amp; Acara
                  </h1>
                  <p className="mt-3 text-base t-muted leading-relaxed">
                    Perjalanan profesional lintas peran media digital, dukungan
                    teknis IT, administrasi, dan operasional acara.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Jenis pengalaman"
                  className="flex items-center gap-1 p-1.5 t-surface border rounded-xl w-fit shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={experienceTab === 'kerja'}
                    onClick={() => setExperienceTab('kerja')}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      experienceTab === 'kerja'
                        ? 't-btn-accent font-semibold shadow-sm'
                        : 't-muted hover:t-text t-row-hover'
                    }`}
                  >
                    Kerja, Magang &amp; PKL
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={experienceTab === 'event'}
                    onClick={() => setExperienceTab('event')}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      experienceTab === 'event'
                        ? 't-btn-accent font-semibold shadow-sm'
                        : 't-muted hover:t-text t-row-hover'
                    }`}
                  >
                    Event &amp; Multimedia
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border t-surface px-5 sm:px-9 divide-y t-divide">
                {displayedExperiences.map((exp, idx) => (
                  <div
                    key={`${experienceTab}-${exp.id}`}
                    className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 transition-colors duration-200 t-row-hover -mx-3 px-3 rounded-xl"
                  >
                    <div className="lg:col-span-4">
                      <p className="text-xs font-mono t-accent-text tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {exp.period}
                      </p>
                      <h2 className="font-display text-xl font-semibold t-text mt-2">
                        {exp.company}
                      </h2>
                      <p className="text-sm t-muted mt-1">{exp.employmentType}</p>
                    </div>

                    <div className="lg:col-span-8">
                      <p className="text-base font-semibold t-text mb-3">
                        {exp.role}
                      </p>
                      <ul className="space-y-2.5 text-sm sm:text-base t-body leading-relaxed">
                        {exp.points.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              className="t-accent-text shrink-0 font-mono"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <PageFooterNav
                prev={{ id: 'proyek', label: 'Proyek & Karya' }}
                next={{ id: 'keahlian', label: 'Lanjut ke Keahlian & Profil' }}
                onNavigate={navigateTo}
              />
            </section>
          )}

          {activePage === 'keahlian' && (
            <section
              key="keahlian"
              id="keahlian"
              className="page-enter max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 flex-1"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="eyebrow-line text-[11px] sm:text-xs font-mono t-accent-text tracking-[0.14em] uppercase mb-3">
                    Halaman 04 · Profil &amp; Kompetensi
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] t-text text-balance">
                    Keahlian &amp; Profil Lengkap
                  </h1>
                  <p className="mt-3 text-base t-body leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="t-btn-accent inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Lihat CV</span>
                  </button>
                  <a
                    href={profile.cvUrl}
                    download="CV_AhmadTauhid.pdf"
                    className="t-btn-ghost inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 t-accent-text" />
                    <span>Unduh PDF</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-7 space-y-8">
                  <div className="rounded-3xl border t-surface p-6 sm:p-8">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight t-text mb-6">
                      Keahlian Utama
                    </h2>
                    <div className="divide-y t-divide border-t t-border">
                      {SKILL_GROUPS.map((group) => (
                        <div
                          key={group.index}
                          className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline transition-colors t-row-hover px-2 -mx-2 rounded-lg"
                        >
                          <div className="sm:col-span-5 flex items-baseline gap-3">
                            <span className="text-xs font-mono t-accent-text tabular-nums">
                              {group.index}.
                            </span>
                            <h3 className="font-display text-lg font-semibold t-text">
                              {group.title}
                            </h3>
                          </div>
                          <p className="sm:col-span-7 text-sm t-muted leading-relaxed">
                            {group.skills}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border t-surface p-6 sm:p-8">
                    <h2 className="font-display text-2xl font-semibold tracking-tight t-text mb-5">
                      Pelatihan &amp; Pengembangan Kompetensi
                    </h2>
                    <ul className="divide-y t-divide border-t t-border">
                      {TRAININGS.map((training) => (
                        <li
                          key={training}
                          className="py-3.5 text-sm sm:text-base t-body"
                        >
                          {training}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card rounded-3xl border t-surface p-6 sm:p-7"
                  >
                    <h2 className="relative z-10 font-display text-2xl font-semibold tracking-tight t-text mb-5">
                      Pendidikan
                    </h2>
                    <div className="relative z-10 space-y-5 border-t t-border pt-5">
                      {EDUCATION.map((edu) => (
                        <div key={edu.school}>
                          <h3 className="text-base font-semibold t-text">
                            {edu.school}
                          </h3>
                          <p className="text-sm t-muted mt-1">
                            <span>{edu.detail}</span>
                            {edu.note && (
                              <>
                                <span
                                  className="mx-2 opacity-40"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span className="t-accent-text font-semibold">
                                  {edu.note}
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card rounded-3xl border t-surface p-6 sm:p-7"
                  >
                    <h2 className="relative z-10 font-display text-2xl font-semibold tracking-tight t-text mb-4">
                      Organisasi
                    </h2>
                    <ul className="relative z-10 space-y-2.5 text-sm t-body leading-relaxed border-t t-border pt-5">
                      {ORGANIZATIONS.map((org) => (
                        <li key={org} className="flex items-start gap-2.5">
                          <span className="t-accent-text" aria-hidden="true">
                            —
                          </span>
                          <span>{org}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card rounded-3xl border t-surface p-6 sm:p-7"
                  >
                    <h2 className="relative z-10 font-display text-2xl font-semibold tracking-tight t-text mb-4">
                      Kegiatan Sosial &amp; Kerelawanan
                    </h2>
                    <ul className="relative z-10 space-y-2.5 text-sm t-body leading-relaxed border-t t-border pt-5">
                      {VOLUNTEERING.map((act) => (
                        <li key={act} className="flex items-start gap-2.5">
                          <span className="t-accent-text" aria-hidden="true">
                            —
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <PageFooterNav
                prev={{ id: 'pengalaman', label: 'Pengalaman' }}
                next={{ id: 'kontak', label: 'Lanjut ke Kontak' }}
                onNavigate={navigateTo}
              />
            </section>
          )}

          {activePage === 'kontak' && (
            <section
              key="kontak"
              id="kontak"
              className="page-enter max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 flex-1 flex flex-col justify-center"
            >
              <div className="max-w-3xl">
                <p className="eyebrow-line text-[11px] sm:text-xs font-mono t-accent-text tracking-[0.14em] uppercase mb-3">
                  Halaman 05 · Hubungi Saya
                </p>
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium t-accent-text mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{profile.availability}</span>
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.07] t-text text-balance">
                  Siap berkontribusi untuk tim dan proyek Anda berikutnya.
                </h1>
                <p className="mt-4 text-base sm:text-lg t-muted leading-relaxed max-w-[56ch]">
                  Pilih jalur komunikasi tercepat di bawah—WhatsApp, Gmail
                  langsung, Instagram pribadi, atau formulir pesan.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="t-btn-accent inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="t-btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 t-accent-text" />
                    <span>Kirim via Gmail</span>
                    <ArrowUpRight className="w-4 h-4 t-muted" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openContact()}
                    className="t-btn-ghost inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Formulir Pesan</span>
                  </button>
                </div>
              </div>

              {/* 3-Card Direct Recruiter Contact Grid */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card group rounded-2xl border t-surface p-5 flex flex-col justify-between gap-6 transition-all duration-150 hover:-translate-y-1 hover:border-[var(--th-border-strong)]"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 t-muted group-hover:t-accent-text transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <p className="text-xs t-muted">WhatsApp Langsung</p>
                    <p className="font-display text-lg font-semibold t-text group-hover:t-accent-text transition-colors mt-0.5 font-mono tabular-nums truncate">
                      {profile.phone}
                    </p>
                  </div>
                </a>

                <div
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card group rounded-2xl border t-surface p-5 flex flex-col justify-between gap-6 transition-all duration-150 hover:-translate-y-1 hover:border-[var(--th-border-strong)]"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Kirim email lewat Gmail"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl border t-accent-soft"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Salin alamat email"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg t-btn-ghost text-[11px] font-medium cursor-pointer"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 t-accent-text" />
                          <span className="t-accent-text">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 t-muted" />
                          <span className="t-muted">Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 min-w-0 block"
                  >
                    <p className="text-xs t-muted">Gmail (langsung kirim)</p>
                    <p className="font-display text-sm sm:text-base font-semibold t-text group-hover:t-accent-text transition-colors mt-0.5 truncate">
                      {profile.email}
                    </p>
                  </a>
                </div>

                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  onMouseMove={handleSpotlightMove}
                  className="spotlight-card group rounded-2xl border t-surface p-5 flex flex-col justify-between gap-6 transition-all duration-150 hover:-translate-y-1 hover:border-[var(--th-border-strong)]"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
                      <Instagram className="w-5 h-5" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 t-muted group-hover:t-accent-text transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <p className="text-xs t-muted">Instagram Pribadi</p>
                    <p className="font-display text-lg font-semibold t-text group-hover:t-accent-text transition-colors mt-0.5 truncate">
                      {profile.instagramHandle}
                    </p>
                  </div>
                </a>
              </div>

              {/* Managed Portfolio Instagram Accounts */}
              <div className="mt-10 pt-8 border-t t-border">
                <p className="text-xs font-mono uppercase tracking-[0.12em] t-muted mb-4">
                  Akun Instagram Portofolio yang Dikelola
                </p>
                <div className="flex flex-wrap gap-3">
                  {MANAGED_IG_ACCOUNTS.map((acc) => (
                    <a
                      key={acc.handle}
                      href={acc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="t-btn-ghost inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 hover:-translate-y-0.5"
                    >
                      <Instagram className="w-3.5 h-3.5 t-accent-text" />
                      <span className="font-semibold t-text">{acc.handle}</span>
                      <span className="t-muted hidden sm:inline">
                        · {acc.label}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 t-muted" />
                    </a>
                  ))}
                </div>
              </div>

              <PageFooterNav
                prev={{ id: 'keahlian', label: 'Keahlian & Profil' }}
                next={{ id: 'beranda', label: 'Kembali ke Beranda' }}
                onNavigate={navigateTo}
              />
            </section>
          )}
        </main>

        {/* Quiet Editorial Footer (with safe space for floating button cluster) */}
        <footer className="border-t t-footer backdrop-blur-md pb-24 sm:pb-0">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm t-muted">
            <p className="tabular-nums">
              © {new Date().getFullYear()} {profile.name} · {profile.location}
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:t-accent-text transition-colors whitespace-nowrap"
              >
                WhatsApp
              </a>
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:t-accent-text transition-colors whitespace-nowrap"
              >
                Gmail
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:t-accent-text transition-colors whitespace-nowrap"
              >
                {profile.instagramHandle}
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Recruiter Action Bar & Theme Toggle */}
      <FloatingRecruiterBar
        profile={profile}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Modals & Drawers */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onInquire={(topic) => openContact(topic)}
        currentIndex={activeProjectIndex}
        totalCount={filteredProjects.length}
      />

      <AssetChecklistModal
        open={checklistOpen}
        onClose={() => setChecklistOpen(false)}
        checkedIds={checkedAssetIds}
        onToggleId={handleToggleChecklist}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={profile.email}
        phone={profile.phone}
        whatsappUrl={profile.whatsappUrl}
        initialTopic={contactTopic}
        savedMessages={messages}
        onSaveMessage={(msg) => setMessages((prev) => [msg, ...prev])}
        onDeleteMessage={(id) =>
          setMessages((prev) => prev.filter((m) => m.id !== id))
        }
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
        experiences={WORK_EXPERIENCES}
        skills={SKILL_GROUPS}
        education={EDUCATION}
      />
    </div>
  );
}
