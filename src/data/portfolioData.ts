import {
  EducationItem,
  ExperienceItem,
  PortfolioProfile,
  Project,
  ProjectCategory,
  SkillGroup,
} from '../types';

export const HERO_PORTRAIT_URL =
  '/assets/aistudio/IMG-20261222-WA0019_177d31b2.jpg';

export const HERO_ROLES = [
  'Multidisciplinary IT & Digital Professional',
  'Web & Mobile Application Developer',
  'Live Streaming & Multimedia Support',
  'Digital Content & Visual Designer',
];

export function getGmailComposeUrl(
  to: string,
  subject = 'Peluang Kerja / Kolaborasi — Ahmad Tauhid',
  body = 'Halo Ahmad Tauhid,\n\nSaya tertarik untuk berdiskusi terkait peluang kerja / kolaborasi proyek.'
) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Ahmad Tauhid',
  role: 'Multidisciplinary IT & Digital Professional',
  location: 'Maros, Sulawesi Selatan, Indonesia',
  phone: '082290342042',
  whatsappUrl:
    'https://wa.me/6282290342042?text=Halo%20Ahmad%20Tauhid%2C%20saya%20tertarik%20untuk%20berdiskusi%20terkait%20peluang%20kerja%20%2F%20kolaborasi.',
  email: 'ahmadtauhidbackup@gmail.com',
  cvUrl: '/assets/aistudio/CV_AhmadTauhid_0ec98ca9.pdf',
  headline: "I'm Ahmad Tauhid",
  lead: 'Profesional multidisiplin di bidang teknologi informasi, pengembangan aplikasi web & mobile, produksi live streaming YouTube, desain komunikasi visual, serta operasional acara.',
  bio: 'Berpengalaman bekerja di BDI Pertamina Kantor Pusat, mengelola media sosial untuk ASportCenter dan NiagaraSwim, serta menyelesaikan magang di BDI Pertamina dan PKL di BAZMA Pertamina. Saya menginisiasi pengembangan aplikasi mobile BDI Islamic Center (BDI iCENTER) sebagai kontribusi terhadap digitalisasi layanan organisasi. Terbiasa beradaptasi lintas fungsi, memecahkan masalah teknis, dan berkolaborasi rapi di dalam tim.',
  availability: 'Terbuka untuk peluang kerja & kolaborasi proyek',
  instagram: 'https://www.instagram.com/ahmdthd_?avpt=MXBjbmd5bG1sam90dw==',
  instagramHandle: '@ahmdthd_',
};

export const KEY_HIGHLIGHTS = [
  {
    value: '5 Bidang',
    label: 'IT Support, Web & Mobile, Backend Tools, Desain/Multimedia, Administrasi',
  },
  {
    value: 'BDI Pertamina',
    label: 'Digital Media, Multimedia & Operational Support (Sep 2025 – Sekarang)',
  },
  {
    value: 'BDI iCENTER',
    label: 'Inisiator & pengembang aplikasi mobile React, Firebase & Capacitor (2026)',
  },
  {
    value: '6 Pelatihan',
    label: 'Data Science, Network Security, IoT, Public Speaking & Leadership',
  },
];

export const MARQUEE_ITEMS = [
  'Web & Mobile Development',
  'Live Streaming OBS',
  'Desain Komunikasi Visual',
  'Manajemen Media Sosial',
  'IT Support & Troubleshooting',
  'Operasional Acara',
  'Administrasi & Data',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Aplikasi',
  'Multimedia',
  'Desain Grafis',
  'Media Sosial',
  'Event',
  'Kerelawanan',
];

export const PROJECTS: Project[] = [
  {
    id: 'bdi-icenter',
    title: 'BDI Islamic Center (BDI iCENTER)',
    subtitle:
      'Aplikasi mobile & web untuk digitalisasi informasi kajian, jadwal salat, dan Al-Qur’an digital di lingkungan BDI Pertamina.',
    category: 'Aplikasi',
    organization: 'BDI Pertamina',
    year: '2026',
    role: 'Initiator & Mobile Application Developer',
    visualType: 'mobile-app',
    featured: true,
    summary:
      'Inisiatif pengembangan aplikasi mobile guna mendukung transformasi digital dan memudahkan akses layanan keislaman di lingkungan BDI Pertamina, lengkap dengan dashboard admin terpadu.',
    highlights: [
      'Menginisiasi konsep, mengidentifikasi kebutuhan organisasi, dan menyusun alur fitur aplikasi dari awal.',
      'Membangun antarmuka dengan React, TypeScript, dan Vite serta mengintegrasikan Android menggunakan Capacitor dan otomatisasi build via GitHub Actions.',
      'Menghubungkan Firebase Authentication, Cloud Firestore, dan Firebase Storage untuk autentikasi, data, serta penyimpanan berkas.',
      'Mengintegrasikan jadwal salat melalui layanan SIHAT Kementerian Agama RI, fitur Al-Qur’an digital, informasi kajian, dan dashboard admin.',
      'Melakukan konfigurasi, pengujian, dan troubleshooting menyeluruh pada aplikasi dan layanan backend.',
    ],
    stackOrTools: [
      'React',
      'TypeScript',
      'Vite',
      'Capacitor',
      'Firebase Auth',
      'Cloud Firestore',
      'Firebase Storage',
      'GitHub Actions',
    ],
    gallery: [
      {
        src: '/assets/aistudio/Screenshot_20261220_160210_BDI_iCenter_51e7201a.jpg',
        title: 'Beranda Utama',
        caption: 'Halaman utama dengan jam real-time, tanggal Hijriah, tombol Mode Gelap, serta hitung mundur waktu salat berikutnya berbasis GPS & SIHAT Kemenag RI.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261220_160219_BDI_iCenter_cf2e545e.jpg',
        title: 'Layanan Utama & Al-Qur’an',
        caption: 'Akses cepat ke Jadwal Sholat, Al-Qur’an 30 Juz (114 Surah lengkap & terjemahan Indonesia), Jadwal Kajian, serta Info & Program BDI.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261216_174914_BDI_iCenter_0527905f.jpg',
        title: 'Jadwal Waktu Sholat',
        caption: 'Sinkronisasi real-time SIHAT Kemenag RI lengkap dengan kebijakan pengingat 10 menit sebelumnya, audio azan resmi, dan alarm Android terjadwal.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261216_174929_BDI_iCenter_8d00ffee.jpg',
        title: 'Jadwal Sholat Bulanan',
        caption: 'Tabel jadwal resmi bulanan Kemenag RI per kabupaten dengan penanda hari ini dan navigasi antar bulan.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261216_174935_BDI_iCenter_e4c49e5a.jpg',
        title: 'Jadwal Kajian',
        caption: 'Agenda dakwah resmi BDI beserta flyer kegiatan yang dapat diperbesar, lengkap dengan informasi penceramah, waktu, dan lokasi.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261216_174958_BDI_iCenter_16eef9a8.jpg',
        title: 'Info & Program BDI',
        caption: 'Pusat pengumuman resmi, publikasi kegiatan program BDI, serta lampiran visual dan dokumen.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261216_175005_BDI_iCenter_601e27b6.jpg',
        title: 'Dashboard Admin BDI',
        caption: 'Panel admin internal untuk mengelola Jadwal Kajian (upload flyer 16:9), Program BDI, Informasi, Jadwal Salat & Azan, Announcer Suara, dan Kelola Admin.',
      },
      {
        src: '/assets/aistudio/Screenshot_20261220_160234_BDI_iCenter_e5c30060.jpg',
        title: 'Splash Screen Aplikasi',
        caption: 'Tampilan layar pembuka resmi aplikasi mobile BDI Islamic Center.',
      },
    ],
    mediaNeeded: [
      {
        id: 'icenter-ss-app',
        type: 'Gambar',
        title: 'Screenshot layar utama aplikasi (Beranda, Jadwal Salat, Al-Qur’an, Kajian)',
        spec: 'Sudah terpasang — 7 layar aplikasi pengguna',
        fulfilled: true,
      },
      {
        id: 'icenter-ss-admin',
        type: 'Gambar',
        title: 'Screenshot dashboard admin pengelolaan konten',
        spec: 'Sudah terpasang — Dashboard Admin BDI v1.0.34',
        fulfilled: true,
      },
      {
        id: 'icenter-demo-video',
        type: 'Video',
        title: 'Rekaman layar singkat demo penggunaan aplikasi (opsional)',
        spec: 'MP4 vertikal/horizontal · 30–60 detik',
      },
      {
        id: 'icenter-link',
        type: 'Tautan',
        title: 'Link demo aplikasi / APK (opsional)',
        spec: 'URL publik atau konfirmasi bersifat internal',
      },
    ],
  },
  {
    id: 'bdi-livestream',
    title: 'Live Streaming YouTube BDI Pertamina',
    subtitle:
      'Persiapan perangkat siaran, konfigurasi OBS Studio, dan pemantauan jalannya live streaming YouTube BDI.',
    category: 'Multimedia',
    organization: 'BDI Pertamina Kantor Pusat',
    year: '2025 – Sekarang',
    role: 'Multimedia & Live Streaming Operator',
    visualType: 'livestream',
    summary:
      'Menangani keseluruhan rangkaian teknis siaran langsung YouTube BDI Pertamina—mulai dari persiapan perangkat, pengaturan scene dan audio di OBS Studio, hingga pemantauan kestabilan siaran.',
    highlights: [
      'Menyiapkan perangkat kamera, audio, dan kebutuhan teknis siaran sebelum kegiatan dimulai.',
      'Melakukan konfigurasi scene, overlay, serta pengoperasian OBS Studio selama live streaming YouTube BDI.',
      'Memantau kestabilan koneksi, kualitas gambar, dan audio hingga siaran selesai.',
    ],
    stackOrTools: ['OBS Studio', 'YouTube Live', 'Audio Mix', 'Operasional Teknis'],
    gallery: [
      {
        src: '/assets/aistudio/IMG-20261222-WA0018_87667ec7.jpg',
        title: 'Pengoperasian OBS Studio — Live Kajian Internal BDI',
        caption:
          'Dokumentasi di balik layar saat menjalankan OBS Studio dalam Studio Mode (Preview & Program scene, overlay banner, lower third, dan monitoring audio/bitrate) untuk siaran kajian internal BDI Pertamina Kantor Pusat. Video siaran tidak dipublikasikan karena bersifat internal.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/IMG-20261222-WA0030_7d275072.jpg',
        title: 'Live Streaming Kajian Ustadz Oemar Mita (11 Feb 2026)',
        caption:
          'Pengoperasian langsung OBS Studio Mode saat siaran kajian “Energi untuk Melangkah Penuh Harapan” di Musholla Al-Kautsar, Fastron Tower Lt. 6 Grha Pertamina—lengkap dengan running text, scene Footer, kontrol Audio Mixer (Desktop & Mic/Aux), dan status siaran aktif.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/IMG-20260211-WA0052_1__896e801c.jpg',
        title: 'Monitoring Output HP & Transisi Poster Kajian Tarhib Ramadan',
        caption:
          'Pemantauan kualitas siaran secara real-time melalui perangkat ponsel sembari menyiapkan transisi Preview Scene 2 (poster Kajian Tarhib Ramadan bersama Ustadz Oemar Mita) menuju layar Program utama di OBS Studio.',
        orientation: 'poster',
      },
    ],
    mediaNeeded: [
      {
        id: 'bdi-bts-photo',
        type: 'Gambar',
        title: 'Foto behind-the-scenes saat setup/mengoperasikan OBS & perangkat live',
        spec: 'Sudah terpasang — 3 dokumentasi pengoperasian OBS Studio & monitoring siaran',
        fulfilled: true,
      },
    ],
  },
  {
    id: 'bdi-media',
    title: 'Media & Publikasi BDI Pertamina',
    subtitle:
      'Pengelolaan konten visual, poster, flyer, dan dokumentasi program untuk akun Instagram resmi BDI Pertamina.',
    category: 'Media Sosial',
    organization: 'BDI Pertamina Kantor Pusat',
    year: '2025 – Sekarang',
    role: 'Digital Media & Visual Content',
    visualType: 'media-bdi',
    summary:
      'Merancang komunikasi visual serta mendokumentasikan berbagai program dan kegiatan BDI Pertamina untuk kebutuhan publikasi resmi di kanal Instagram organisasi.',
    highlights: [
      'Merancang dan membuat poster, flyer, serta konten publikasi digital untuk menyampaikan informasi kegiatan BDI.',
      'Mendokumentasikan program dan kegiatan BDI sebagai materi publikasi akun Instagram resmi.',
      'Menyesuaikan format visual dan mendukung kelancaran kebutuhan komunikasi digital organisasi.',
    ],
    stackOrTools: ['Instagram', 'Canva', 'Adobe Photoshop', 'CapCut', 'Dokumentasi'],
    videoSrc: '/assets/aistudio/reels_bdi_secercah_nasihat_web.mp4',
    videoPoster: '/assets/aistudio/reels_bdi_secercah_nasihat_poster.jpg',
    externalUrl: 'https://www.instagram.com/bdipertamina?fqnt=OTdreWV0N3oxOGVr',
    externalLabel: 'Buka Instagram @bdipertamina',
    gallery: [
      {
        src: '/assets/aistudio/IMG-20261222-WA0024_a08acfca.jpg',
        title: 'Profil & Feed Instagram @bdipertamina',
        caption:
          'Tampilan akun resmi BDI Pertamina Pusat di Instagram (36 postingan, 166 pengikut) berisi dokumentasi kajian rutin, Reels dakwah, publikasi hari besar, dan informasi program organisasi.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/Flyer_Rutin_BDI_20261222_163523_0000_e5911481.png',
        title: 'Flyer Kajian Dzuhur — Ustadz Nur Komarudin',
        caption: 'Materi publikasi rutin kajian BDI Pertamina Holding (Senin, 21 Desember 2026) di Musholla Al-Kautsar, Fastron Tower Lt. 6 Grha Pertamina.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/Flyer_Rutin_BDI_20261220_165458_0000_9eba95c5.png',
        title: 'Flyer Kajian Dzuhur — Ustadz Ari Irawan, Al-Hafidz',
        caption: 'Desain publikasi Kajian Dzuhur BDI Pertamina (Selasa, 22 Desember 2026) di Musholla As-Salaam, Sopo Del Tower Lt. 38.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/Flyer_Rutin_BDI_20261222_163411_0000_96dfc835.png',
        title: 'Maklumat Sholat Jum’at — Masjid As Salaam',
        caption: 'Flyer pengumuman resmi pelaksanaan Sholat Jum’at berjamaah di Masjid As Salaam Sopodel Tower Lt. 38 bagi jemaah WFO.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/Flyer_barcode_sedekah_20261222_163307_0000_d643e0a2.png',
        title: 'Kampanye Follow Instagram @bdipertamina',
        caption: 'Materi visual promosi kanal informasi resmi Instagram @bdipertamina agar perwira Pertamina selalu terhubung dengan program rutin BDI.',
        orientation: 'landscape',
      },
    ],
    mediaNeeded: [
      {
        id: 'bdi-poster-samples',
        type: 'Gambar',
        title: 'Contoh poster, flyer, atau foto dokumentasi kegiatan BDI terbaik',
        spec: 'Sudah terpasang — 4 desain flyer 16:9 BDI Pertamina',
        fulfilled: true,
      },
      {
        id: 'bdi-media-feed',
        type: 'Gambar',
        title: 'Screenshot tampilan profil/feed Instagram BDI Pertamina',
        spec: 'Sudah terpasang — tampilan profil & feed @bdipertamina',
        fulfilled: true,
      },
      {
        id: 'bdi-media-link',
        type: 'Tautan',
        title: 'Tautan akun Instagram resmi Media BDI',
        spec: 'Sudah terpasang — instagram.com/bdipertamina',
        fulfilled: true,
      },
      {
        id: 'bdi-media-reels',
        type: 'Video',
        title: 'Contoh video Reels — Secercah Nasihat Islami',
        spec: 'Sudah terpasang — Reels 9:16 (Ustadz DR Idrianto Faishal, MA)',
        fulfilled: true,
      },
    ],
  },
  {
    id: 'sesama-pertamina',
    title: 'Desain Publikasi SESAMA Pertamina',
    subtitle:
      'Perancangan materi komunikasi visual, poster kegiatan, dan desain ID card crew.',
    category: 'Desain Grafis',
    organization: 'SESAMA Pertamina',
    year: '2025',
    role: 'Graphic Design',
    visualType: 'print-design',
    summary:
      'Karya pendukung yang berfokus pada konsistensi identitas visual kegiatan melalui pembuatan poster publikasi dan atribut crew yang rapi serta siap cetak.',
    highlights: [
      'Membuat materi visual publikasi dan poster untuk mendukung penyampaian informasi kegiatan.',
      'Mendesain ID card crew serta aset komunikasi visual pendukung di lokasi acara.',
    ],
    stackOrTools: ['Canva', 'Adobe Photoshop', 'Adobe Illustrator'],
    gallery: [
      {
        src: '/assets/aistudio/ID_CARD_20261222_191023_0000_66fe5b61.png',
        title: 'ID Card CREW — Varian A (Pita Tengah)',
        caption:
          'Desain ID card resmi crew program SESAMA (Seribu Seragam Sekolah Bersama Pertamina) dilengkapi logo Danantara Indonesia & Pertamina, tipografi CREW kontras merah-biru, motif garis dinamis, serta aksen pita geometris di bagian bawah.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/ID_CARD_20261222_191023_0001_25654c5a.png',
        title: 'ID Card CREW — Varian B (Pita Sudut)',
        caption:
          'Alternatif desain ID card crew SESAMA Pertamina dengan tata letak identitas konsisten dan aksen pita geometris merah-biru-hijau di sudut kiri & kanan bawah siap cetak.',
        orientation: 'poster',
      },
    ],
    mediaNeeded: [
      {
        id: 'sesama-idcard',
        type: 'Gambar',
        title: 'Desain ID card crew SESAMA Pertamina',
        spec: 'Sudah terpasang — 2 varian desain ID card CREW siap cetak',
        fulfilled: true,
      },
      {
        id: 'sesama-poster',
        type: 'Gambar',
        title: 'File hasil desain poster publikasi SESAMA Pertamina (opsional)',
        spec: '1–2 file PNG/JPG (resolusi tinggi, siap tampil)',
      },
    ],
  },
  {
    id: 'asportcenter-social',
    title: 'Konten Digital ASportCenter (@asportcenter_)',
    subtitle:
      'Desain poster apresiasi atlet, produksi Reels hiburan & edukasi renang, serta pengelolaan feed Instagram @asportcenter_.',
    category: 'Media Sosial',
    organization: 'ASportCenter',
    year: 'Side Job',
    role: 'Digital Content & Social Media Management',
    visualType: 'social-sport',
    summary:
      'Menangani siklus penyiapan konten media sosial untuk akun Instagram @asportcenter_ (Sports Program & Coaching · Swimming Jabodetabek), mulai dari dokumentasi di kolam, desain poster juara & motivasi atlet, hingga editing Reels.',
    highlights: [
      'Mendokumentasikan aktivitas latihan dan perlombaan renang sebagai bahan utama konten feed dan Reels.',
      'Merancang poster ucapan juara (Champion 2nd Place) dan poster motivasi atlet dengan identitas visual @asportcenter_.',
      'Memproduksi video Reels singkat bergaya ringan & relatable untuk meningkatkan interaksi audiens Instagram.',
      'Menjaga kerapian tampilan grid feed, sorotan cerita (highlights), dan konsistensi publikasi akun @asportcenter_.',
    ],
    stackOrTools: ['Instagram', 'Canva', 'CapCut', 'Dokumentasi Visual'],
    externalUrl: 'https://www.instagram.com/asportcenter_?bqrl=NG01M2piODlnaThi',
    externalLabel: 'Buka Instagram @asportcenter_',
    videos: [
      {
        src: '/assets/aistudio/reels_asport_web.mp4',
        poster: '/assets/aistudio/reels_asport_poster.jpg',
        eyebrow: 'Contoh Video Reels · 9:16 · 00:17',
        title: 'Reels Hiburan — Momen Latihan Renang',
        caption:
          'Penyuntingan video Reels vertikal ringan dan relatable untuk akun @asportcenter_ dengan teks hook pembuka, transisi cuplikan latihan kolam renang anak, caption ekspresif, serta sinkronisasi audio di CapCut.',
        sizeLabel: 'MP4 · 1,8 MB',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/IMG-20261222-WA0025_2d94d6bf.jpg',
        title: 'Profil & Feed Instagram @asportcenter_',
        caption:
          'Tampilan akun resmi A Sport Center di Instagram (32 postingan, 115 pengikut) berisi edukasi renang, profil pelatih, poster prestasi atlet, dokumentasi latihan, serta Reels hiburan.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/IMG-20260119-WA0044_8789a53d.jpg',
        title: 'Poster Champion 2nd Place — Ryunosuke Sawachi',
        caption:
          'Desain ucapan apresiasi peraih juara 2 kompetisi renang lengkap dengan medali, sertifikat, dan footer resmi @asportcenter_.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/IMG-20260110-WA0002_1__5acc110b.jpg',
        title: 'Poster Motivasi — Lets Fight Swimmer',
        caption:
          'Materi visual apresiasi & semangat bertanding (“Small Waves Growing Stronger”) untuk publikasi rutin @asportcenter_.',
        orientation: 'poster',
      },
    ],
    mediaNeeded: [
      {
        id: 'asport-grid',
        type: 'Gambar',
        title: 'Screenshot profil/feed Instagram @asportcenter_ + poster unggulan',
        spec: 'Sudah terpasang — 1 screenshot profil/feed + 2 poster 4:5',
        fulfilled: true,
      },
      {
        id: 'asport-reels',
        type: 'Video',
        title: 'Contoh video Reels hiburan & latihan renang',
        spec: 'Sudah terpasang — Reels 9:16 (17 detik · 1,8 MB)',
        fulfilled: true,
      },
      {
        id: 'asport-link',
        type: 'Tautan',
        title: 'Tautan akun Instagram @asportcenter_',
        spec: 'Sudah terpasang — instagram.com/asportcenter_',
        fulfilled: true,
      },
    ],
  },
  {
    id: 'niagaraswim-social',
    title: 'Konten Digital Niagara Swim (@niagaraswim_)',
    subtitle:
      'Produksi visual event #OCEANMANBALI, desain kaos finisher, dan pengelolaan feed Instagram @niagaraswim_.',
    category: 'Media Sosial',
    organization: 'Niagara Swim',
    year: 'Side Job',
    role: 'Digital Content & Visual Design',
    visualType: 'social-swim',
    summary:
      'Mengelola kebutuhan konten visual, seri poster apresiasi finisher #OCEANMANBALI, ucapan terima kasih sponsor, desain kaos finisher open water swim, serta publikasi rutin di akun Instagram @niagaraswim_.',
    highlights: [
      'Merancang seri poster apresiasi finisher #OCEANMANBALI (500 M, 2 KM, dan 10 KM) serta poster tim dengan identitas visual konsisten.',
      'Memproduksi dan menyunting video Reels promo testimoni serta teaser event 2nd Niagara Open Water Swim (Semak Daun Island).',
      'Mendesain materi publikasi ucapan terima kasih sponsor dan mockup kaos Finisher Open Water Swim lengkap dengan penempatan logo mitra.',
      'Mengelola penataan dan konsistensi tampilan grid feed pada akun Instagram resmi @niagaraswim_.',
    ],
    stackOrTools: ['Instagram', 'Canva', 'Adobe Photoshop', 'CapCut', 'Desain Poster & Apparel'],
    externalUrl: 'https://www.instagram.com/niagaraswim_?knvt=MTl2eXVnbzJsOHIzOQ==',
    externalLabel: 'Buka Instagram @niagaraswim_',
    videos: [
      {
        src: '/assets/aistudio/reels_niagara_promo_web.mp4',
        poster: '/assets/aistudio/reels_niagara_promo_poster.jpg',
        eyebrow: 'Reels 01 · 9:16 · 00:48',
        title: 'Promo & Testimoni — 2nd Niagara Open Water Swim',
        caption:
          'Video Reels vertikal memadukan footage drone laut terbuka, cuplikan testimoni peserta, transisi dinamis, musik pengiring, dan poster penutup event 2nd Niagara Open Water Swim di Semak Daun Island (23 Mei 2026).',
        sizeLabel: 'MP4 · 5,2 MB',
      },
      {
        src: '/assets/aistudio/reels_niagara_teaser_web.mp4',
        poster: '/assets/aistudio/reels_niagara_teaser_poster.jpg',
        eyebrow: 'Reels 02 · 9:16 · 00:13',
        title: 'Teaser Coming Soon — Open Water Swim',
        caption:
          'Teaser Reels berdurasi singkat dengan ritme potongan cepat, tipografi kinetik (Situation, Excitement, Sensational, Coming Soon), efek light flash, dan shot drone aerial sebagai pembuka kampanye acara.',
        sizeLabel: 'MP4 · 1,5 MB',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/Screenshot_20261222_171911_Instagram_637b2d24.jpg',
        title: 'Feed Instagram @niagaraswim_',
        caption:
          'Tampilan grid profil Instagram @niagaraswim_ yang tertata seragam dengan rangkaian publikasi apresiasi finisher #OCEANMANBALI.',
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/2K_20261222_171228_0000_5f601a42.png',
        title: 'Poster Tim 2 KM — #OCEANMANBALI',
        caption:
          'Komposisi foto kolase tim perenang kategori 2 KM (Adel, Dinda, Fauzan, Nisye, Syarif, Yoyo, Joel) untuk publikasi Instagram @niagaraswim_.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/2K_20261222_171133_0000_a526ceeb.png',
        title: 'Congratulations Syarif — 2 KM',
        caption:
          'Poster apresiasi individu finisher Oceanman Bali kategori 2 KM dengan catatan waktu 01 Jam 31 Menit.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/2K_20261222_171321_0000_f0101c52.png',
        title: 'Congratulations Adel — 2 KM',
        caption:
          'Poster apresiasi individu finisher Oceanman Bali kategori 2 KM dengan catatan waktu 45 Menit.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/2K_20261222_171143_0000_f613e654.png',
        title: 'Poster Kategori 10 KM — Fakhry',
        caption:
          'Visual publikasi perenang kategori jarak jauh 10 KM pada ajang #OCEANMANBALI.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/2K_20261222_171252_0000_e4572edd.png',
        title: 'Poster Kategori 500 M — Gavin',
        caption:
          'Visual publikasi perenang muda kategori 500 M pada ajang #OCEANMANBALI.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/More_Informatiom_20261222_171452_0000_66a7a3ac.png',
        title: 'Thank You — Supported By Sponsors',
        caption:
          'Grafis apresiasi mitra pendukung (Frame Sport & TBD) untuk publikasi penutup rangkaian kegiatan Niagara Swim.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/T_shirt_20261222_171603_0000_88701f5e.png',
        title: 'Desain Kaos Finisher Open Water Swim',
        caption:
          'Mockup tampak depan dan belakang kaos resmi Finisher Open Water Swim Niagara Swim lengkap dengan tata letak logo sponsor.',
        orientation: 'landscape',
      },
    ],
    mediaNeeded: [
      {
        id: 'niagara-grid',
        type: 'Gambar',
        title: 'Screenshot feed Instagram, poster publikasi & desain kaos @niagaraswim_',
        spec: 'Sudah terpasang — 1 screenshot feed + 6 poster 4:5 + 1 desain kaos 16:9',
        fulfilled: true,
      },
      {
        id: 'niagara-link',
        type: 'Tautan',
        title: 'Tautan akun Instagram @niagaraswim_',
        spec: 'Sudah terpasang — instagram.com/niagaraswim_',
        fulfilled: true,
      },
      {
        id: 'niagara-video',
        type: 'Video',
        title: '2 contoh video Reels — Promo & Teaser Open Water Swim',
        spec: 'Sudah terpasang — Reels 9:16 (48 detik & 13 detik)',
        fulfilled: true,
      },
    ],
  },
  {
    id: 'event-banyu-hilir',
    title: 'Kompetisi Renang Banyu Hilir – Hikaru Potential',
    subtitle:
      'Kepanitiaan, koordinasi peserta & official, serta dukungan operasional teknis perlombaan renang.',
    category: 'Event',
    organization: 'Banyu Hilir – Hikaru Potential',
    year: '2026',
    role: 'Event Committee – Swimming Competition',
    visualType: 'event-ops',
    summary:
      'Terlibat langsung sebagai panitia lapangan pada kompetisi renang Banyu Hilir – Hikaru Potential—mulai dari persiapan perlombaan, koordinasi peserta dan official, hingga menjaga kelancaran operasional acara.',
    highlights: [
      'Mendukung persiapan dan pelaksanaan rangkaian kompetisi renang di area kolam perlombaan.',
      'Membantu koordinasi peserta dan official serta kebutuhan teknis jalannya lomba.',
      'Menjaga kelancaran operasional acara dan komunikasi antar tim panitia di lapangan.',
    ],
    stackOrTools: ['Koordinasi Acara', 'Operasional Lomba', 'Kerja Tim'],
    gallery: [
      {
        src: '/assets/aistudio/IMG-20260811-WA0019_d6e54564.jpg',
        title: 'Tim Panitia Banyu Hilir – Hikaru Potential',
        caption:
          'Foto bersama seluruh panitia dan official kompetisi renang Banyu Hilir – Hikaru Potential di area kolam renang setelah rangkaian pelaksanaan lomba.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/IMG-20261222-WA0026_4461a2e6.jpg',
        title: 'Petugas Lapangan & Koordinasi Lomba',
        caption:
          'Dokumentasi saat bertugas menggunakan rompi panitia biru Hikaru Potential bersama rekan tim di tepi lintasan kolam selama kegiatan berlangsung.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/IMG-20261222-WA0027_1b6be2e0.jpg',
        title: 'Kebersamaan & Silaturahmi Tim',
        caption:
          'Momen kebersamaan tim di luar arena kolam pada sesi foto bersama di lapangan mini soccer.',
        orientation: 'landscape',
      },
    ],
    mediaNeeded: [
      {
        id: 'event-photos',
        type: 'Gambar',
        title: 'Foto dokumentasi di lokasi acara (Banyu Hilir – Hikaru Potential)',
        spec: 'Sudah terpasang — 3 foto dokumentasi panitia & tim',
        fulfilled: true,
      },
      {
        id: 'event-video',
        type: 'Video',
        title: 'Highlight singkat suasana acara kompetisi renang (opsional)',
        spec: 'MP4 15–40 detik',
      },
    ],
  },
  {
    id: 'event-pensiunan-jambi',
    title: 'Silaturahmi Pensiunan Pertamina EP Jambi',
    subtitle:
      'Desain backdrop animasi (GIF), materi PowerPoint layar utama, sound system, dan multimedia pembukaan acara di Hotel Patra Jakarta.',
    category: 'Event',
    organization: 'Pertamina EP Jambi',
    year: 'Event',
    role: 'Event Operations & Multimedia Support',
    visualType: 'event-jambi',
    summary:
      'Mendukung kebutuhan teknis, visual bergerak (motion backdrop GIF), dan operasional multimedia pada acara Silaturahim Alumni / Pensiunan Pertamina EP Jambi di Hotel Patra Jakarta—memastikan tampilan layar, audio, dan rangkaian opening ceremony berjalan lancar.',
    highlights: [
      'Merancang motion backdrop animasi (GIF 16:9) resmi bertema “Satu Energi, Menguatkan Sinergi, Menyambung Silaturahmi”.',
      'Membuat dan menyiapkan materi presentasi PowerPoint (termasuk slide sambutan pembicara) untuk layar utama selama kegiatan.',
      'Mengoperasikan meja teknis, laptop presentasi, komunikasi HT, sound system, serta pemutaran lagu Indonesia Raya dan multimedia pembukaan.',
    ],
    stackOrTools: ['PowerPoint', 'Motion GIF', 'Sound System', 'Multimedia Acara', 'Koordinasi Teknis'],
    gallery: [
      {
        src: '/assets/aistudio/Backdrop_EP_20261222_192722_0000_3a081caa.gif',
        title: 'Motion Backdrop Animasi (GIF) — Silaturahim Alumni',
        caption:
          'Desain backdrop bergerak berformat GIF (960×540) untuk layar utama acara Silaturahim Alumni Pertamina EP Jambi di Hotel Patra Jakarta dengan tema “Satu Energi, Menguatkan Sinergi, Menyambung Silaturahmi”.',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/IMG-20260811-WA0020_4f2bc1a6.jpg',
        title: 'Meja Operator Teknis & Slide Sambutan',
        caption:
          'Dokumentasi dari meja operator saat mengoperasikan laptop presentasi (slide sambutan Dr. Ir. H. Rasyidi H.Y., M.M., C.P.A., M.A.), koordinasi HT, dan proyeksi langsung ke layar utama ruangan.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/IMG-20261222-WA0036_fe359fe2.jpg',
        title: 'Foto Bersama Alumni & Pensiunan EP Jambi',
        caption:
          'Momen foto bersama seluruh peserta Silaturahim Alumni Pertamina EP Jambi di depan layar utama yang menampilkan backdrop acara di Hotel Patra Jakarta.',
        orientation: 'landscape',
      },
    ],
    mediaNeeded: [
      {
        id: 'jambi-photos',
        type: 'Gambar',
        title: 'Backdrop animasi GIF & foto dokumentasi acara Pertamina EP Jambi',
        spec: 'Sudah terpasang — 1 motion backdrop GIF + 2 foto dokumentasi asli',
        fulfilled: true,
      },
    ],
  },
  {
    id: 'relawan-aceh-bazma',
    title: 'Relawan Perwira Pertamina — Bantuan Bencana Aceh',
    subtitle:
      'Aksi kemanusiaan pengemasan, pelabelan, dan dukungan logistik bantuan bencana Aceh bersama BAZMA Pertamina & UPZ Pertamina.',
    category: 'Kerelawanan',
    organization: 'BAZMA Pertamina & BDI Pertamina',
    year: '2025 – 2026',
    role: 'Relawan Logistik & Dokumentasi Lapangan',
    visualType: 'volunteer-ops',
    summary:
      'Berperan sebagai relawan Perwira Pertamina bersama BAZMA Pertamina, UPZ Pertamina, dan BDI Pertamina Kantor Pusat dalam menyiapkan, mengemas, melabeli, serta mendukung pemberangkatan bantuan kemanusiaan untuk masyarakat terdampak bencana di Aceh dan Sumatera.',
    highlights: [
      'Membantu proses penyortiran, pengemasan, dan pelabelan karung serta kardus logistik bantuan (makanan & kebutuhan pokok) tujuan Bireuen, Aceh.',
      'Mendukung koordinasi lapangan saat pemuatan bantuan ke kontainer dan truk pengangkut bersama tim relawan BAZMA & UPZ Pertamina.',
      'Menjadi bagian dari sinergi Relawan Perwira Pertamina dalam dokumentasi dan kelancaran distribusi bantuan kemanusiaan Sumatera.',
    ],
    stackOrTools: ['Logistik Kemanusiaan', 'Koordinasi Tim', 'Komunikasi HT', 'Dokumentasi'],
    gallery: [
      {
        src: '/assets/aistudio/IMG-20261222-WA0033_55664eb3.jpg',
        title: 'Tim Relawan di Depan Kontainer Bantuan',
        caption:
          'Foto bersama tim Relawan Perwira Pertamina, BDI Pertamina Kantor Pusat, UPZ Pertamina, dan BAZMA di depan kontainer logistik bertuliskan “Bantuan Kemanusiaan untuk Sumatera dari Sobat BAZMA”.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/Screenshot_20261222_181357_Instagram_ef3d0440.jpg',
        title: 'Kesiapan Lapangan & Koordinasi Truk Bantuan',
        caption:
          'Bertugas di lapangan mengenakan atribut relawan lengkap dengan perangkat komunikasi HT di samping truk armada bantuan kemanusiaan BDI Pertamina Kantor Pusat & UPZ Pertamina.',
        orientation: 'poster',
      },
      {
        src: '/assets/aistudio/IMG-20260129-WA0025_570a548e.jpg',
        title: 'Pengemasan & Pelabelan Logistik Tujuan Aceh',
        caption:
          'Proses penandaan dan pelabelan karung serta kardus bantuan makanan di lingkungan UPZ Pertamina sebelum dikirimkan menuju posko penerima manfaat di Kab. Bireuen, Aceh.',
        orientation: 'poster',
      },
    ],
    mediaNeeded: [
      {
        id: 'aceh-doc-photos',
        type: 'Gambar',
        title: 'Dokumentasi aksi relawan, tim kontainer & pengemasan logistik Aceh',
        spec: 'Sudah terpasang — 3 foto dokumentasi asli lapangan',
        fulfilled: true,
      },
    ],
  },
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-bdi-kontrak',
    period: 'Akhir Sep 2025 – Sekarang',
    role: 'Digital Media, Multimedia & Operational Support',
    company: 'BDI Pertamina Kantor Pusat',
    employmentType: 'Tenaga Kerja / Kontrak',
    points: [
      'Menangani rangkaian produksi live streaming YouTube BDI, meliputi persiapan perangkat, konfigurasi serta pengoperasian OBS, dan pemantauan jalannya siaran.',
      'Merancang dan membuat materi komunikasi visual seperti poster, flyer, serta konten publikasi kegiatan BDI.',
      'Mendokumentasikan program dan kegiatan BDI sebagai bahan publikasi pada akun Instagram organisasi.',
      'Memberikan dukungan multimedia, teknis, dan operasional selama kegiatan berlangsung.',
    ],
  },
  {
    id: 'exp-asport',
    period: 'Selama di BDI',
    role: 'Digital Content & Social Media Management',
    company: 'ASportCenter',
    employmentType: 'Side Job',
    points: [
      'Mengelola penyiapan dan publikasi konten pada akun Instagram @asportcenter_.',
      'Mendokumentasikan kegiatan sebagai bahan konten media sosial.',
      'Menyiapkan materi visual, melakukan penyesuaian konten untuk publikasi, dan mengunggah materi ke media sosial.',
    ],
  },
  {
    id: 'exp-niagara',
    period: 'Selama di BDI',
    role: 'Digital Content & Social Media Management',
    company: 'Niagara Swim',
    employmentType: 'Side Job',
    points: [
      'Mengelola penyiapan dan publikasi konten pada akun Instagram @niagaraswim_.',
      'Mendokumentasikan kegiatan sebagai bahan konten media sosial.',
      'Menyiapkan materi visual, melakukan penyesuaian konten, dan mengunggah materi ke media sosial.',
    ],
  },
  {
    id: 'exp-bdi-magang',
    period: '2025',
    role: 'Peserta Magang',
    company: 'BDI Pertamina Kantor Pusat',
    employmentType: 'Magang',
    points: [
      'Mendukung kegiatan operasional dan kebutuhan multimedia BDI selama periode magang.',
      'Membantu dokumentasi program dan kegiatan organisasi serta menyiapkan materi untuk publikasi Instagram.',
      'Mendukung pembuatan desain dan persiapan materi publikasi kegiatan.',
    ],
  },
  {
    id: 'exp-bazma-pkl',
    period: '2025',
    role: 'Peserta Praktik Kerja Lapangan (PKL)',
    company: 'BAZMA Pertamina',
    employmentType: 'PKL',
    points: [
      'Melakukan troubleshooting sistem operasi Windows dan perangkat lunak komputer untuk penanganan kendala perangkat kerja.',
      'Mendukung administrasi perkantoran melalui pengelolaan surat-menyurat, penataan dokumen, dan dokumentasi.',
      'Mengolah data penerima bantuan menggunakan Microsoft Excel serta menyusun rekapitulasi penyaluran bantuan.',
      'Memeriksa kelengkapan dan konsistensi data administrasi agar sesuai prosedur kerja.',
    ],
  },
];

export const EVENT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'evt-jambi',
    period: 'Periode tidak dicantumkan',
    role: 'Event Operations & Multimedia Support',
    company: 'Silaturahmi Pensiunan EP Jambi',
    employmentType: 'Operasional Acara',
    points: [
      'Berkontribusi dalam penyusunan konsep dan persiapan kebutuhan teknis acara.',
      'Membuat dan menyiapkan materi presentasi PowerPoint untuk layar selama kegiatan.',
      'Mengoperasikan sound system serta pemutaran lagu Indonesia Raya, opening ceremony, dan multimedia lainnya.',
      'Mendukung kelancaran teknis selama acara berlangsung.',
    ],
  },
  {
    id: 'evt-banyu-hilir',
    period: '2026',
    role: 'Event Committee – Swimming Competition',
    company: 'Banyu Hilir – Hikaru Potential',
    employmentType: 'Kepanitiaan',
    points: [
      'Mendukung persiapan dan pelaksanaan kegiatan kompetisi renang.',
      'Membantu koordinasi peserta dan official serta kebutuhan teknis perlombaan.',
      'Mendukung operasional kegiatan dan menjaga kelancaran acara selama pelaksanaan.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'IT Support',
    skills:
      'Instalasi sistem operasi Windows, troubleshooting hardware dan software, dukungan teknis komputer, serta dasar jaringan komputer.',
  },
  {
    index: '02',
    title: 'Web & Mobile Development',
    skills:
      'HTML, CSS, JavaScript, TypeScript, React, Vite, PHP, MySQL, Bootstrap, Capacitor, dan pengembangan aplikasi Android.',
  },
  {
    index: '03',
    title: 'Backend & Development Tools',
    skills:
      'Firebase Authentication, Cloud Firestore, Firebase Storage, Git, GitHub, GitHub Actions, dan Google AI Studio.',
  },
  {
    index: '04',
    title: 'Design & Multimedia',
    skills:
      'Canva, Adobe Photoshop, Adobe Illustrator, desain poster/flyer/publikasi digital, CapCut, OBS, serta produksi dan operasional live streaming.',
  },
  {
    index: '05',
    title: 'Administrasi & Perkantoran',
    skills:
      'Microsoft Word, Excel, PowerPoint, pengolahan dan rekapitulasi data, pemeriksaan dokumen, administrasi, dan surat-menyurat.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: 'SMK TI BAZMA PERTAMINA',
    detail: 'Sistem Informasi Jaringan dan Aplikasi (SIJA)',
    note: 'Beasiswa',
  },
  {
    school: 'SMP TAHFIZH AND ENTREPRENEUR THURSINA YBM PLN',
    detail: 'Pendidikan Menengah Pertama',
    note: 'Beasiswa',
  },
  {
    school: 'SD IT AL-MADINAH',
    detail: 'Maros, Sulawesi Selatan',
  },
];

export const TRAININGS = [
  'ASEAN Data Science Explores — Mei 2023',
  'Bootcamp Network Security — Februari 2024',
  'Bootcamp Internet of Things — Februari 2024',
  'Training ISC – Public Speaking — Mei 2024',
  'Webinar Nasional Public Speaking — Agustus 2024',
  'Vocational Future Leader MNC Group — Agustus 2024',
];

export const ORGANIZATIONS = [
  'Divisi Keamanan OSIS SMP Tahfizh Entrepreneur YBM PLN',
  'Divisi Kreatif dan Humas OSIS SMK TI Bazma',
  'Forum Komunikasi OSIS Kabupaten Bogor',
  'Forum OSIS SMK Jawa Barat',
  'Ruang SMK',
];

export const VOLUNTEERING = [
  'Relawan kegiatan khitanan massal Pertamina.',
  'Relawan pengemasan bantuan kemanusiaan untuk Aceh bersama BAZMA Pertamina.',
  'Berpartisipasi dalam kegiatan berbagi makanan bersama SSC Pertamina.',
  'Berpartisipasi dalam kegiatan bantuan untuk yayasan keagamaan dan panti asuhan dalam rangka HUT ke-68 Pertamina.',
];

export const GENERAL_MEDIA_NEEDS = [
  {
    id: 'gen-portrait',
    type: 'Gambar' as const,
    title: 'Foto profil utama (portrait formal atau smart-casual)',
    spec: 'Sudah terpasang — ditampilkan di halaman pertama (Hero)',
    fulfilled: true,
  },
  {
    id: 'gen-socials',
    type: 'Tautan' as const,
    title: 'Kontak aktif WhatsApp, Gmail, dan Instagram',
    spec: 'Sudah terpasang — WhatsApp 082290342042, Gmail langsung kirim, dan Instagram @ahmdthd_.',
    fulfilled: true,
  },
  {
    id: 'gen-cert',
    type: 'Gambar' as const,
    title: 'Scan sertifikat pelatihan / penghargaan pilihan (opsional)',
    spec: 'PDF atau JPG jika ingin ditampilkan dalam galeri sertifikat interaktif.',
    fulfilled: false,
  },
];
