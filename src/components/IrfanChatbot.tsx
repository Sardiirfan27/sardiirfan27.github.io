import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Bot,
  FileText,
  Linkedin,
  Mail,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SITE_CONTENT,
  type Locale,
  type TrainingProgram,
} from '../data/siteContent';

interface ChatAction {
  label: string;
  type: 'whatsapp' | 'email' | 'linkedin' | 'program' | 'scroll';
  href?: string;
  program?: TrainingProgram;
  targetId?: string;
}

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  paragraphs: string[];
  bullets?: string[];
  actions?: ChatAction[];
}

interface IrfanChatbotProps {
  locale: Locale;
  onSelectProgram: (program: TrainingProgram) => void;
}

function buildWhatsAppUrl(locale: Locale, topic?: string): string {
  const defaultMsg =
    locale === 'id'
      ? 'Halo Pak Sardi, saya menghubungi dari website dan ingin berkonsultasi mengenai program training / proyek AI & Data.'
      : 'Hello Sardi, I am reaching out from your website to discuss AI & Data training or consulting.';
  const text = topic
    ? locale === 'id'
      ? `Halo Pak Sardi, saya tertarik berdiskusi mengenai "${topic}". Bisa bantu info jadwal dan penawarannya?`
      : `Hello Sardi, I would like to discuss "${topic}". Could you share availability and details?`
    : defaultMsg;
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

function createGreetingMessage(locale: Locale): ChatMessage {
  if (locale === 'id') {
    return {
      id: 'greeting-id',
      role: 'bot',
      paragraphs: [
        'Halo! Saya IrfanChatbot, asisten yang siap membantu Anda seputar program pelatihan, konsultasi, dan portofolio Sardi Irfansyah.',
        'Anda dapat menanyakan topik pelatihan (AI, Agentic AI, Automation, Data Science, Analytics & BI, Data Engineering), durasi, hingga portofolio proyek.',
        'Untuk respons cepat, silakan langsung hubungi via WhatsApp di bawah ini:',
      ],
      actions: [
        {
          label: `Chat via WhatsApp (${CONTACT_INFO.whatsappDisplay})`,
          type: 'whatsapp',
          href: buildWhatsAppUrl('id'),
        },
      ],
    };
  }

  return {
    id: 'greeting-en',
    role: 'bot',
    paragraphs: [
      'Hello! I am IrfanChatbot, here to help you explore Sardi Irfansyah’s training programs, consulting services, and project portfolio.',
      'Ask about any program (AI, Agentic AI, Automation, Data Science, Analytics & BI, Data Engineering), duration, delivery format, or past work.',
      'For the fastest response, feel free to reach out directly on WhatsApp below:',
    ],
    actions: [
      {
        label: `Chat on WhatsApp (${CONTACT_INFO.whatsappDisplay})`,
        type: 'whatsapp',
        href: buildWhatsAppUrl('en'),
      },
    ],
  };
}

function matchProgram(query: string, programs: TrainingProgram[]): TrainingProgram | null {
  const rules: { id: string; keywords: string[] }[] = [
    { id: 'apache-superset-dashboard', keywords: ['superset', 'sql lab', 'one big table', 'obt', 'rbac'] },
    { id: 'apache-doris-analytics', keywords: ['doris', 'inverted index', 'duplicate key', 'unique key', 'aggregate key', 'python udf', 'data catalog', 'ai function'] },
    { id: 'tableau-dashboard', keywords: ['tableau', 'lod'] },
    { id: 'looker-studio-dashboard', keywords: ['looker', 'data studio'] },
    { id: 'time-series-forecasting', keywords: ['time series', 'forecasting', 'forecast', 'sarima', 'sarimax', 'lstm', 'prophet', 'peramalan', 'deret waktu'] },
    { id: 'deep-learning-nlp-cv', keywords: ['deep learning', 'nlp', 'computer vision', 'cnn', 'transformer', 'yolo', 'natural language'] },
    { id: 'ai-agents-workflows', keywords: ['agentic', 'ai agent', 'langgraph', 'multi-agent', 'mcp', 'rag', 'crewai'] },
    { id: 'applied-genai-enterprise', keywords: ['generative ai', 'genai', 'gen ai', 'prompt engineering', 'llm', 'chatgpt', 'copilot'] },
    { id: 'workflow-automation', keywords: ['automation', 'otomasi', 'n8n', 'make.com', 'zapier', 'webhook', 'workflow'] },
    { id: 'data-engineering-pipelines', keywords: ['data engineering', 'data engineer', 'etl', 'elt', 'airflow', 'dbt', 'pipeline', 'warehouse'] },
    { id: 'data-science-ml', keywords: ['data science', 'machine learning', 'ml', 'klasifikasi', 'regresi', 'clustering'] },
    { id: 'data-analytics-bi', keywords: ['data analytics', 'business intelligence', 'power bi', 'dax', 'power query', 'star schema'] },
  ];

  for (const rule of rules) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      return programs.find((p) => p.id === rule.id) ?? null;
    }
  }
  return null;
}

function generateReply(rawQuery: string, locale: Locale): ChatMessage {
  const q = rawQuery.toLowerCase().trim();
  const content = SITE_CONTENT[locale];
  const programs = content.programs;
  const uid = `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  // 1. Specific program match
  const matchedProgram = matchProgram(q, programs);
  if (matchedProgram) {
    const moduleTitles = matchedProgram.modules.map((m) => m.title);
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              `Program: ${matchedProgram.title}`,
              `${matchedProgram.shortDesc}`,
              `Durasi: ${matchedProgram.duration} · ${matchedProgram.hoursLabel} | Level: ${matchedProgram.level} | Format: ${matchedProgram.format}.`,
              'Topik utama yang dibahas:',
            ]
          : [
              `Program: ${matchedProgram.title}`,
              `${matchedProgram.shortDesc}`,
              `Duration: ${matchedProgram.duration} · ${matchedProgram.hoursLabel} | Level: ${matchedProgram.level} | Format: ${matchedProgram.format}.`,
              'Key topics covered:',
            ],
      bullets: moduleTitles.slice(0, 8),
      actions: [
        {
          label: locale === 'id' ? 'Lihat Silabus Lengkap' : 'View Full Syllabus',
          type: 'program',
          program: matchedProgram,
        },
        {
          label: locale === 'id' ? 'Diskusi via WhatsApp' : 'Discuss on WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, matchedProgram.title),
        },
      ],
    };
  }

  // 2. Contact / WhatsApp / Email / Social
  if (/(wa\b|whatsapp|kontak|hubungi|contact|email|mail|telepon|phone|nomor|linkedin|github|instagram|alamat|lokasi|jakarta)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              'Anda dapat menghubungi Sardi Irfansyah secara langsung melalui kanal berikut:',
              `• WhatsApp: ${CONTACT_INFO.whatsappDisplay}\n• Email: ${CONTACT_INFO.email}\n• Lokasi: Jakarta, Indonesia (tersedia on-site & live online)`,
              'Untuk respons paling cepat, klik tombol WhatsApp di bawah ini.',
            ]
          : [
              'You can reach Sardi Irfansyah directly through these channels:',
              `• WhatsApp: ${CONTACT_INFO.whatsappDisplay}\n• Email: ${CONTACT_INFO.email}\n• Base: Jakarta, Indonesia (on-site & live online available)`,
              'For the fastest reply, click the WhatsApp button below.',
            ],
      actions: [
        {
          label: locale === 'id' ? 'Buka WhatsApp Sekarang' : 'Open WhatsApp Now',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale),
        },
        {
          label: CONTACT_INFO.email,
          type: 'email',
          href: `mailto:${CONTACT_INFO.email}`,
        },
        {
          label: locale === 'id' ? 'Isi Formulir Konsultasi' : 'Open Consultation Form',
          type: 'scroll',
          targetId: 'kontak',
        },
      ],
    };
  }

  // 3. Pricing / Fee / Quotation / Biaya
  if (/(harga|biaya|tarif|fee|price|pricing|budget|investasi|penawaran|proposal|quotation|rab|rate)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              'Biaya pelatihan bersifat fleksibel dan disesuaikan setelah sesi Training Needs Analysis (TNA)—mengacu pada durasi, jumlah peserta, format (in-house korporat / private 1-on-1 / online), serta cakupan capstone project.',
              'Silakan kirim detail kebutuhan tim Anda melalui WhatsApp atau formulir konsultasi untuk mendapatkan proposal resmi dan estimasi biaya.',
            ]
          : [
              'Training investment is tailored after a brief Training Needs Analysis (TNA), depending on duration, participant count, delivery mode (in-house / private 1-on-1 / online), and capstone project scope.',
              'Share your team goals on WhatsApp or via the consultation form to receive a tailored proposal and quote.',
            ],
      actions: [
        {
          label: locale === 'id' ? 'Minta Penawaran via WA' : 'Request Quote on WA',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Proposal & Estimasi Biaya Training' : 'Training Proposal & Pricing'),
        },
        {
          label: locale === 'id' ? 'Ke Formulir Konsultasi' : 'Go to Consultation Form',
          type: 'scroll',
          targetId: 'kontak',
        },
      ],
    };
  }

  // 4. Custom Training Program (checked before general program list)
  if (/(custom|kustom|tailored|disesuaikan|khusus|tna|kebutuhan tim|kebutuhan perusahaan)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              'Ya, seluruh program dapat dirancang khusus (Custom Training) mengikuti kebutuhan bisnis dan level tim Anda.',
              'Proses dimulai dari Training Needs Analysis (TNA) singkat untuk menyesuaikan topik, studi kasus, dataset latihan, tools, jalur (No-Code / Low-Code atau Coding), serta durasi dan capstone project.',
              'Ceritakan kebutuhan tim Anda via WhatsApp atau formulir konsultasi untuk mendapatkan rancangan silabus khusus.',
            ]
          : [
              'Yes—every program can be built as a Custom Training tailored to your team’s workflows and skill level.',
              'We start with a brief Training Needs Analysis (TNA) to customize topics, case studies, practice datasets, tools, track (No-Code / Low-Code or Coding), duration, and capstone scope.',
              'Share your team goals on WhatsApp or via the consultation form to receive a tailored syllabus.',
            ],
      actions: [
        {
          label: locale === 'id' ? 'Diskusi Program Custom via WA' : 'Discuss Custom Program on WA',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Program Pelatihan Custom' : 'Custom Training Program'),
        },
        {
          label: locale === 'id' ? 'Isi Formulir Konsultasi' : 'Open Consultation Form',
          type: 'scroll',
          targetId: 'kontak',
        },
      ],
    };
  }

  // 5. Duration / Format / Private / Online / Schedule (checked before general program list)
  if (/(durasi|jam|hari|format|private|1-on-1|in-house|inhouse|online|offline|on-site|onsite|jadwal|schedule|duration|non-teknis|no-code)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              'Semua program dapat disesuaikan secara fleksibel:',
              '• Tersedia jalur In-House Corporate, Private 1-on-1, grup kecil, on-site, dan live online.\n• Pilihan 2 jalur: No-Code / Low-Code untuk tim bisnis dan Coding untuk tim teknis.\n• Standar pelaksanaan: 6 jam efektif per hari (mulai 1 hari hingga bootcamp intensif multi-minggu / modular).',
            ]
          : [
              'Every program is flexible and customized to your schedule:',
              '• Available as In-House Corporate, Private 1-on-1, small group, on-site, or live online.\n• Two tracks: No-Code / Low-Code for business teams and Coding for technical teams.\n• Standard pacing: 6 effective hours per day (from 1-day focused sessions to multi-week/modular bootcamps).',
            ],
      actions: [
        {
          label: locale === 'id' ? 'Atur Jadwal via WA' : 'Schedule via WA',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Durasi & Format Pelatihan' : 'Duration & Training Format'),
        },
      ],
    };
  }

  // 6. Detail Trainer / About / Clients / Certifications (with LinkedIn attachment)
  if (/(trainer|instruktur|mentor|siapa|sardi|profil|about|tentang|klien|client|pengalaman|experience|sertifikat|sertifikasi|certif|pearson|google|ibm|bni|komdigi|kemendag|pln|skk migas|shell|binus|hacktiv8|al amin)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [
              'Sardi Irfansyah adalah trainer profesional, mentor, Subject Matter Expert (SME), konsultan, AI Engineer, dan Data Scientist berbasis di Jakarta.',
              'Berpengalaman membawakan corporate training & proyek di bidang AI, Agentic AI, Automation, Data Science, Analytics & BI, serta Data Engineering dengan sertifikasi dari Pearson VUE, Google, dan IBM.',
              'Dipercaya oleh BNI, KOMDIGI, KEMENDAG, PLN, SKK Migas, Hacktiv8 Indonesia, Berlian Sistem Informasi, Angkasa Pura II, Shell, Asuransi Jiwa Syariah Al Amin, dan BINUS University.',
            ]
          : [
              'Sardi Irfansyah is a Jakarta-based professional trainer, mentor, Subject Matter Expert (SME), consultant, AI Engineer, and Data Scientist.',
              'Experienced delivering corporate training and projects across AI, Agentic AI, Automation, Data Science, Analytics & BI, and Data Engineering, certified through Pearson VUE, Google, and IBM.',
              'Trusted by BNI, KOMDIGI, KEMENDAG, PLN, SKK Migas, Hacktiv8 Indonesia, Berlian Sistem Informasi, Angkasa Pura II, Shell, Asuransi Jiwa Syariah Al Amin, and BINUS University.',
            ],
      actions: [
        {
          label: locale === 'id' ? 'Lihat Profil LinkedIn' : 'View LinkedIn Profile',
          type: 'linkedin',
          href: CONTACT_INFO.linkedin,
        },
        {
          label: locale === 'id' ? 'Lihat Profil Lengkap di Website' : 'View Full Profile on Website',
          type: 'scroll',
          targetId: 'tentang',
        },
        {
          label: locale === 'id' ? 'Hubungi via WhatsApp' : 'Contact via WhatsApp',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Diskusi dengan Pak Sardi' : 'Connect with Sardi'),
        },
      ],
    };
  }

  // 7. Program list / Catalog
  if (/(program|training|pelatihan|bootcamp|kurikulum|kelas|materi|silabus|syllabus|course|daftar|list)/.test(q)) {
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [`Tersedia ${programs.length} program utama lintas AI, Agentic AI, Automation, Deep Learning (NLP & CV), Data Science, Time Series, Data Analytics & BI, serta Data Engineering:`]
          : [`There are ${programs.length} core programs across AI, Agentic AI, Automation, Deep Learning (NLP & CV), Data Science, Time Series, Data Analytics & BI, and Data Engineering:`],
      bullets: programs.map((p) => `${p.index} ${p.title} (${p.duration})`),
      actions: [
        {
          label: locale === 'id' ? 'Lihat Bagian Program' : 'Browse Programs Section',
          type: 'scroll',
          targetId: 'program',
        },
        {
          label: locale === 'id' ? 'Konsultasi via WA' : 'Consult via WA',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Pemilihan Program Pelatihan' : 'Choosing a Training Program'),
        },
      ],
    };
  }

  // 8. Portfolio / Projects
  if (/(portofolio|portfolio|proyek|project|karya|demo|youtube|repo|contoh)/.test(q)) {
    const topProjects = content.projects.slice(0, 6).map((p) => `${p.title} (${p.year})`);
    return {
      id: uid,
      role: 'bot',
      paragraphs:
        locale === 'id'
          ? [`Beberapa proyek pilihan yang telah dibangun oleh Sardi Irfansyah (total ${content.projects.length} karya di halaman Portofolio):`]
          : [`Selected projects built by Sardi Irfansyah (${content.projects.length} total works in the Portfolio section):`],
      bullets: topProjects,
      actions: [
        {
          label: locale === 'id' ? 'Lihat Semua Portofolio' : 'View Full Portfolio',
          type: 'scroll',
          targetId: 'portofolio',
        },
        {
          label: locale === 'id' ? 'Diskusi Proyek via WA' : 'Discuss a Project on WA',
          type: 'whatsapp',
          href: buildWhatsAppUrl(locale, locale === 'id' ? 'Konsultasi / Pembuatan Proyek AI & Data' : 'Custom AI & Data Project'),
        },
      ],
    };
  }

  // 8. Greetings
  if (/^(halo|hai|hello|hi|hey|selamat|pagi|siang|sore|malam|assalamualaikum|permisi)\b/.test(q)) {
    return createGreetingMessage(locale);
  }

  // 9. Helpful fallback
  return {
    id: uid,
    role: 'bot',
    paragraphs:
      locale === 'id'
        ? [
            'Terima kasih atas pertanyaannya! Saat ini saya dapat membantu informasi cepat seputar 12 program pelatihan (seperti Agentic AI, Deep Learning, Time Series, Looker Studio, Tableau, Apache Superset, Apache Doris), durasi & format, portofolio, profil klien, dan kontak.',
            'Untuk diskusi kebutuhan yang lebih spesifik, Anda bisa langsung chat ke WhatsApp di bawah ini.',
          ]
        : [
            'Thanks for reaching out! I can quickly answer questions about all 12 training programs (Agentic AI, Deep Learning, Time Series, Looker Studio, Tableau, Apache Superset, Apache Doris), duration & format, portfolio, client experience, and contact info.',
            'For specific requirements, feel free to message directly on WhatsApp below.',
          ],
    actions: [
      {
        label: locale === 'id' ? 'Tanya Langsung via WhatsApp' : 'Ask Directly on WhatsApp',
        type: 'whatsapp',
        href: buildWhatsAppUrl(locale, rawQuery),
      },
      {
        label: locale === 'id' ? 'Lihat Semua Program' : 'Browse All Programs',
        type: 'scroll',
        targetId: 'program',
      },
    ],
  };
}

export function IrfanChatbot({ locale, onSelectProgram }: IrfanChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createGreetingMessage(locale)]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const quickPrompts = useMemo(
    () =>
      locale === 'id'
        ? [
            'List Program Pelatihan',
            'Program Pelatihan Custom',
            'Durasi & Format Pelatihan',
            'Detail Trainer',
            'Portofolio',
          ]
        : [
            'Training Program List',
            'Custom Training Program',
            'Duration & Training Format',
            'Trainer Details',
            'Portfolio',
          ],
    [locale]
  );

  // Sync initial greeting cleanly if user toggles locale and hasn't chatted yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith('greeting-')) {
        return [createGreetingMessage(locale)];
      }
      return prev;
    });
  }, [locale]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      paragraphs: [trimmed],
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const botReply = generateReply(trimmed, locale);
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setIsTyping(false);
    setMessages([createGreetingMessage(locale)]);
    setInput('');
  };

  const handleActionClick = (action: ChatAction) => {
    if (action.type === 'program' && action.program) {
      setIsOpen(false);
      onSelectProgram(action.program);
      return;
    }
    if (action.type === 'scroll' && action.targetId) {
      const el = document.getElementById(action.targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setIsOpen(false);
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="IrfanChatbot"
          className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[370px] h-[min(560px,calc(100vh-7.5rem))] bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_24px_60px_rgba(15,23,42,0.22)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#1D4ED8] px-4 py-3.5 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-[15px] font-bold leading-tight truncate">
                  IrfanChatbot
                </h2>
                <p className="text-[11px] font-medium tracking-[0.06em] text-white/90 flex items-center gap-1.5 mt-0.5 uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#34D399] inline-block" />
                  Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title={locale === 'id' ? 'Mulai ulang percakapan' : 'Restart conversation'}
                aria-label={locale === 'id' ? 'Mulai ulang percakapan' : 'Restart conversation'}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title={locale === 'id' ? 'Tutup chat' : 'Close chat'}
                aria-label={locale === 'id' ? 'Tutup chat' : 'Close chat'}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F8FAFC]">
            {messages.map((msg) =>
              msg.role === 'bot' ? (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-[#1D4ED8]" />
                  </div>
                  <div className="max-w-[85%] bg-white border border-[#E2E8F0] rounded-2xl rounded-tl-md px-3.5 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13.5px] leading-relaxed text-[#334155] space-y-2.5">
                    {msg.paragraphs.map((p, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                    {msg.bullets && msg.bullets.length > 0 && (
                      <ul className="space-y-1 pl-4 list-disc text-[12.5px] text-[#334155]">
                        {msg.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="pt-1 flex flex-col gap-2">
                        {msg.actions.map((action, idx) => {
                          if (action.type === 'whatsapp' && action.href) {
                            return (
                              <a
                                key={idx}
                                href={action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-[12.5px] font-semibold transition-colors shadow-xs"
                              >
                                <MessageCircle className="w-4 h-4 shrink-0" />
                                <span className="truncate">{action.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            );
                          }
                          if (action.type === 'linkedin' && action.href) {
                            return (
                              <a
                                key={idx}
                                href={action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-[12.5px] font-semibold transition-colors shadow-xs"
                              >
                                <Linkedin className="w-4 h-4 shrink-0" />
                                <span className="truncate">{action.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            );
                          }
                          if (action.type === 'email' && action.href) {
                            return (
                              <a
                                key={idx}
                                href={action.href}
                                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#1D4ED8] text-[#0B1220] hover:text-[#1D4ED8] text-[12.5px] font-medium transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{action.label}</span>
                              </a>
                            );
                          }
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleActionClick(action)}
                              className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#1D4ED8] text-[#0B1220] hover:text-[#1D4ED8] text-[12.5px] font-medium transition-colors cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{action.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[82%] bg-[#1D4ED8] text-white rounded-2xl rounded-tr-md px-3.5 py-2.5 shadow-[0_2px_10px_rgba(29,78,216,0.22)] text-[13.5px] leading-relaxed">
                    {msg.paragraphs.map((p, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              )
            )}

            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#1D4ED8]" />
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-2xl rounded-tl-md px-3.5 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8] animate-bounce" />
                </div>
              </div>
            )}

            {/* Quick topic buttons */}
            {messages.length === 1 && !isTyping && (
              <div className="pl-10 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-2.5 py-1.5 rounded-md border border-[#CBD5E1] bg-white hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-[11.5px] font-medium text-[#475569] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input footer */}
          <div className="border-t border-[#E2E8F0] bg-white px-3.5 pt-3 pb-2.5 shrink-0">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  locale === 'id'
                    ? 'Tanya tentang IrfanChatbot...'
                    : 'Ask IrfanChatbot...'
                }
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[13.5px] text-[#0B1220] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label={locale === 'id' ? 'Kirim pesan' : 'Send message'}
                className="w-10 h-10 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:bg-[#93C5FD] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
              Powered by IrfanChatbot
            </p>
          </div>
        </section>
      )}

      {/* Floating Tooltip + Circular Launcher */}
      <div className="pointer-events-auto flex flex-col items-end gap-2.5">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative bg-white text-[#0B1220] px-4 py-2 rounded-full border border-[#E2E8F0] shadow-[0_8px_28px_rgba(15,23,42,0.12)] text-[13px] font-semibold tracking-[-0.01em] hover:shadow-[0_12px_32px_rgba(15,23,42,0.16)] transition-shadow cursor-pointer"
          >
            Chat with IrfanChatbot
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 right-5 w-3 h-3 bg-white border-r border-b border-[#E2E8F0] rotate-45"
            />
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Tutup IrfanChatbot' : 'Chat with IrfanChatbot'}
          className="w-14 h-14 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white ring-2 ring-white shadow-[0_10px_30px_rgba(29,78,216,0.38)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageSquare className="w-6 h-6" />
          )}
        </button>
      </div>
    </div>
  );
}
