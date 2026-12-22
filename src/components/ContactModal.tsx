import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Trash2,
  X,
} from 'lucide-react';
import { ContactMessage } from '../types';
import { getGmailComposeUrl } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  email: string;
  phone: string;
  whatsappUrl: string;
  initialTopic?: string;
  savedMessages: ContactMessage[];
  onSaveMessage: (msg: ContactMessage) => void;
  onDeleteMessage: (id: string) => void;
}

const TOPIC_OPTIONS = [
  'Peluang Kerja / Rekrutmen',
  'Pengembangan Web & Mobile',
  'Produksi Live Streaming & Multimedia',
  'Desain Grafis & Media Sosial',
  'IT Support & Operasional Acara',
];

export function ContactModal({
  open,
  onClose,
  email,
  phone,
  whatsappUrl,
  initialTopic,
  savedMessages,
  onSaveMessage,
  onDeleteMessage,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    topic: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmittedData(null);
      setError('');
      if (initialTopic) {
        setMessage(initialTopic);
      }
    }
  }, [open, initialTopic]);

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

  const gmailUrl = getGmailComposeUrl(email);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, alamat email, dan isi pesan Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();

    onSaveMessage({
      id: `msg-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      topic,
      message: cleanMessage,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });

    setSubmittedData({ name: cleanName, topic, message: cleanMessage });
    setError('');
    setName('');
    setSenderEmail('');
    setMessage('');
  };

  const composedGmailUrl = submittedData
    ? getGmailComposeUrl(
        email,
        `${submittedData.topic} — ${submittedData.name}`,
        `Halo Ahmad Tauhid,\n\nSaya ${submittedData.name}.\n\n${submittedData.message}`
      )
    : gmailUrl;

  const composedWaUrl = submittedData
    ? `https://wa.me/62${phone.replace(/\D/g, '').replace(/^0/, '')}?text=${encodeURIComponent(
        `Halo Ahmad Tauhid, saya ${submittedData.name} (${submittedData.topic}).\n\n${submittedData.message}`
      )}`
    : whatsappUrl;

  const inputCls =
    'w-full px-3.5 py-2.5 text-sm bg-[var(--th-surface-subtle)] border t-border rounded-lg t-text placeholder:opacity-55 focus:border-[var(--th-accent)] focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto t-surface-solid t-text rounded-2xl border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-5 t-surface-solid border-b t-border">
          <h2
            id="contact-modal-title"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight t-text"
          >
            Hubungi Ahmad Tauhid
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir kontak"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg t-text t-row-hover transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 mb-6 border-b t-border">
            <div>
              <p className="text-xs t-muted mb-1">Gmail (Langsung Kirim Pesan)</p>
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-mono t-text hover:t-accent-text transition-colors break-all"
                >
                  <span>{email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 t-accent-text" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex items-center gap-1 text-xs t-muted hover:t-accent-text transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 t-accent-text" />
                      <span className="t-accent-text">Tersalin</span>
                    </>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs t-muted mb-1">WhatsApp Langsung</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-mono t-text hover:t-accent-text transition-colors tabular-nums"
              >
                <span>{phone}</span>
                <ArrowUpRight className="w-4 h-4 t-accent-text" />
              </a>
            </div>
          </div>

          {submittedData ? (
            <div className="py-5">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl t-btn-accent mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold t-text mb-2">
                Pesan siap dikirim!
              </h3>
              <p className="text-sm sm:text-base t-muted leading-relaxed mb-6">
                Pesan dicatat di riwayat lokal. Lanjutkan dengan satu klik ke
                WhatsApp atau Gmail agar pesan Anda langsung sampai ke Ahmad Tauhid.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={composedWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold t-btn-accent rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim via WhatsApp</span>
                </a>
                <a
                  href={composedGmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium t-btn-ghost rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 t-accent-text" />
                  <span>Kirim via Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="px-4 py-2.5 text-sm font-medium t-muted hover:t-text cursor-pointer"
                >
                  Tulis Pesan Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-700 dark:text-red-300 bg-red-500/10 border border-red-500/35 rounded-lg px-4 py-3"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium t-text mb-1.5"
                  >
                    Nama lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium t-text mb-1.5"
                  >
                    Alamat email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="nama@instansi.id"
                    className={inputCls}
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium t-text mb-1.5"
                >
                  Kebutuhan / Topik
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={inputCls}
                >
                  {TOPIC_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-black">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium t-text mb-1.5"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan ringkasan kebutuhan proyek, posisi kerja, atau jadwal diskusi..."
                  className={`${inputCls} resize-y`}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 t-accent-text hover:underline"
                  >
                    <span>Chat WA</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="t-muted" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 t-accent-text hover:underline"
                  >
                    <span>Langsung Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold t-btn-accent rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Siapkan &amp; Kirim Pesan
                </button>
              </div>
            </form>
          )}

          {savedMessages.length > 0 && (
            <div className="mt-8 pt-6 border-t t-border">
              <h3 className="text-sm font-semibold t-text mb-4">
                Riwayat Pesan ({savedMessages.length})
              </h3>
              <div className="divide-y t-divide">
                {savedMessages.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium t-text">
                        <span>{item.name}</span>
                        <span className="mx-2 t-muted" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-xs font-normal t-accent-text">
                          {item.topic}
                        </span>
                      </p>
                      <p className="text-xs t-muted mt-0.5 tabular-nums">
                        {item.createdAt}
                      </p>
                      <p className="text-sm t-body mt-1 line-clamp-2">
                        {item.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Hapus pesan dari ${item.name}`}
                      onClick={() => onDeleteMessage(item.id)}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg t-muted hover:text-red-500 t-row-hover transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
