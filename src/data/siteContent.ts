export type Locale = 'id' | 'en';

export type ProgramCategory = 'all' | 'ai-agentic-automation' | 'data-science' | 'data-analytics-bi' | 'data-engineering' | 'nlp-cv';
export type ProjectCategory = 'all' | 'ai-data' | 'data-analytics-bi' | 'nlp-cv' | 'web-ar';

export interface TrainingProgram {
  id: string;
  index: string;
  category: Exclude<ProgramCategory, 'all'>;
  additionalCategories?: Array<Exclude<ProgramCategory, 'all'>>;
  title: string;
  shortDesc: string;
  duration: string;
  hoursLabel: string;
  scheduleNote: string;
  level: string;
  audience: string;
  format: string;
  image: string;
  imageAlt: string;
  tools: string[];
  outcomes: string[];
  modules: {
    title: string;
    detail: string;
  }[];
}

export interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  additionalCategories?: Array<Exclude<ProjectCategory, 'all'>>;
  title: string;
  type: string;
  year: string;
  location: string;
  description: string;
  url: string;
  stack: string;
  image: string;
  imageAlt: string;
  youtubeId?: string;
  youtubeUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocalizedSiteContent {
  nav: {
    program: string;
    methodology: string;
    portfolio: string;
    about: string;
    faq: string;
    cta: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    highlights: {
      value: string;
      label: string;
    }[];
  };
  programsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: ProgramCategory; label: string }[];
    viewSyllabus: string;
    durationLabel: string;
    levelLabel: string;
    scheduleLabel: string;
    formatLabel: string;
    audienceLabel: string;
    toolsLabel: string;
    outcomesLabel: string;
    modulesLabel: string;
    requestProgram: string;
    closeLabel: string;
  };
  programs: TrainingProgram[];
  methodologySection: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: {
      index: string;
      title: string;
      description: string;
    }[];
    tracksTitle: string;
    tracksSubtitle: string;
    tracks: {
      name: string;
      audience: string;
      focus: string;
      approach: string;
      output: string;
    }[];
    trackLabels: {
      audience: string;
      focus: string;
      approach: string;
      output: string;
    };
  };
  portfolioSection: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    visitLabel: string;
    videoLabel: string;
    playVideoLabel: string;
    stackLabel: string;
  };
  projects: PortfolioProject[];
  aboutSection: {
    kicker: string;
    title: string;
    role: string;
    location: string;
    paragraphs: string[];
    expertiseLabel: string;
    expertiseList: string[];
    credentialsLabel: string;
    credentials: string[];
    certificatesCta: string;
    linkedinCta: string;
    githubCta: string;
    portraitAlt: string;
  };
  faqSection: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    directLabel: string;
    locationValue: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    programLabel: string;
    programPlaceholder: string;
    formatLabel: string;
    formats: string[];
    participantsLabel: string;
    participantsOptions: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitLabel: string;
    validationError: string;
    emailError: string;
    successTitle: string;
    successBody: string;
    sendWhatsApp: string;
    sendEmail: string;
    copySummary: string;
    copiedLabel: string;
    resetForm: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    contactHeading: string;
    copyright: string;
    switchLangLabel: string;
  };
}

export const SITE_MEDIA = {
  hero: '/src/assets/images/hero_ai_training_v2_1798723926000.jpg',
  portrait: 'https://ik.imagekit.io/ainoid/training/sardi-irfansyah-founder-ceo-ai-noid.png?v=2',
  // Program images (unique & topic-accurate per program)
  progAgentic: '/src/assets/images/prog_agentic_ai_v2_1798723926471.jpg',
  progGenAi: '/src/assets/images/prog_gen_ai_v2_1798723926549.jpg',
  progAutomation: '/src/assets/images/program_workflow_automation_1798719218711.jpg',
  progDataEng: '/src/assets/images/prog_data_eng_v2_1798723927491.jpg',
  progDataSci: '/src/assets/images/prog_data_sci_v2_1798723927647.jpg',
  progDataAnalytics: '/src/assets/images/prog_data_analytics_v2_1798723927707.jpg',
  progDlNlpCv: '/src/assets/images/prog_dl_nlp_cv_1798871368156.jpg',
  progTimeSeries: '/src/assets/images/prog_time_series_1798871366794.jpg',
  progLookerStudio: '/src/assets/images/prog_looker_studio_1798871988084.jpg',
  progTableau: '/src/assets/images/prog_tableau_dashboard_1798871987498.jpg',
  progApacheSuperset: '/src/assets/images/prog_apache_superset_clean_1798872261970.jpg',
  progApacheDoris: '/src/assets/images/prog_apache_doris_1798872230106.jpg',
  // Portfolio images (real screenshots & YouTube thumbnails from Sardi Irfansyah's repos)
  portTelco: '/src/assets/images/portfolio_telco_yt.jpg',
  portMars: '/src/assets/images/portfolio_mars_yt.jpg',
  portTravelChatbot: '/src/assets/images/portfolio_travel_chatbot_yt.jpg',
  portPowerBiSales: '/src/assets/images/portfolio_powerbi_sales_yt.jpg',
  portAinoidEdtech: '/src/assets/images/portfolio_ainoid_edtech_yt.jpg',
  portGeminiElection: '/src/assets/images/portfolio_gemini_election_yt.jpg',
  portLookerSuperstore: '/src/assets/images/portfolio_looker_superstore_yt.jpg',
  portDisasterNlp: '/src/assets/images/portfolio_disaster_nlp_1798870935122.jpg',
  portPneumoniaCnn: '/src/assets/images/portfolio_pneumonia_cnn_1798870935566.jpg',
  portMovieRecsys: '/src/assets/images/portfolio_movie_recsys_1798870935974.jpg',
  portAiNoid: '/src/assets/images/portfolio_ai_noid.png',
  portDataRepo: '/src/assets/images/portfolio_data_ml_repo_1798719219653.jpg',
  portArDance: '/src/assets/images/portfolio_ar_dance.jpg',
  portFootball: '/src/assets/images/portfolio_football_pwa.jpg',
  portResto: '/src/assets/images/portfolio_resto_pwa.jpg',
};

export const CONTACT_INFO = {
  name: 'Sardi Irfansyah',
  email: 'sardiirfan27@gmail.com',
  whatsappDigits: '6285691315308',
  whatsappDisplay: '+62 856-9131-5308',
  linkedin: 'https://www.linkedin.com/in/sardi-irfansyah-947bb554/',
  github: 'https://github.com/Sardiirfan27',
  instagram: 'https://www.instagram.com/sardi_irfansyah/',
  certificates: 'https://drive.google.com/drive/folders/15dt-bIJVMhynsflysAYt4XxG2yMFem_a?usp=sharing',
  canonicalUrl: 'https://sardiirfan27.github.io/',
};

export const SITE_CONTENT: Record<Locale, LocalizedSiteContent> = {
  id: {
    nav: {
      program: 'Program',
      methodology: 'Metodologi',
      portfolio: 'Portofolio',
      about: 'Tentang',
      faq: 'FAQ',
      cta: 'Konsultasi Gratis',
    },
    hero: {
      locationLine: 'Jakarta, Indonesia · In-House, Private & Live Online Training',
      headline: 'Corporate training AI, Agentic AI, dan Data yang siap diterapkan tim Anda.',
      subheadline:
        'Menyediakan program pelatihan komprehensif dan konsultasi project di bidang Artificial Intelligence, AI Agent, Automation, Data Science, Data Analytics, serta Data Engineering—cocok untuk BUMN, kementerian, dan perusahaan swasta untuk berbagai sektor.',
      primaryCta: 'Jadwalkan Konsultasi',
      secondaryCta: 'Lihat Program Pelatihan',
      imageAlt: 'Sesi corporate training AI, Agentic AI, dan Data di ruang rapat modern Jakarta bersama Sardi Irfansyah',
      highlights: [
        { value: 'Durasi Fleksibel', label: 'Menyesuaikan kedalaman materi, level peserta, dan cakupan capstone project' },
        { value: '12 Program Utama', label: 'AI, Agentic AI, Automation, Deep Learning, Data Science, Time Series, Data Analytics & BI (Power BI, Looker Studio, Tableau, Apache Superset, Apache Doris) & Data Engineering' },
        { value: '2 Jalur', label: 'No-Code / Low-Code untuk tim bisnis dan Coding untuk tim teknis' },
        { value: 'In-House & Private', label: 'Tersedia pelatihan perusahaan, private 1-on-1, grup kecil, on-site, dan live online' },
      ],
    },
    programsSection: {
      kicker: 'Program Pelatihan',
      title: 'Kurikulum komprehensif berbasis kebutuhan industri.',
      subtitle:
        'Struktur materi disusun mengacu pada standar kompetensi korporat dengan durasi fleksibel—mulai dari executive training terfokus, jadwal modular mingguan, hingga intensive bootcamp beserta capstone project.',
      filters: [
        { id: 'all', label: 'Semua Program' },
        { id: 'ai-agentic-automation', label: 'AI, Agentic AI & Automation' },
        { id: 'data-science', label: 'Data Science' },
        { id: 'data-analytics-bi', label: 'Data Analytics & BI' },
        { id: 'data-engineering', label: 'Data Engineering' },
        { id: 'nlp-cv', label: 'NLP & Computer Vision' },
      ],
      viewSyllabus: 'Lihat Silabus',
      durationLabel: 'Estimasi Durasi',
      levelLabel: 'Level',
      scheduleLabel: 'Skema Jadwal',
      formatLabel: 'Format',
      audienceLabel: 'Peserta Ideal',
      toolsLabel: 'Ekosistem & Tools',
      outcomesLabel: 'Hasil yang Dicapai',
      modulesLabel: 'Struktur Materi Inti',
      requestProgram: 'Ajukan Program Ini',
      closeLabel: 'Tutup',
    },
    programs: [
      {
        id: 'agentic-ai',
        index: '01.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progAgentic,
        imageAlt: 'Diagram arsitektur multi-agent LangGraph, RAG, dan MCP untuk pelatihan AI Agents dan Agentic AI Workflows',
        title: 'AI Agents & Agentic AI Workflows',
        shortDesc:
          'Rancang sistem multi-agent otonom berbasis LangGraph, RAG, tool calling, MCP, dan evaluasi produksi dengan kontrol human-in-the-loop.',
        duration: '10 Hari Kerja',
        hoursLabel: '60 Jam (6 jam efektif/hari)',
        scheduleNote: 'Intensif 2 minggu (6 jam efektif/hari) atau modular 2–3x/minggu (±4 minggu)',
        level: 'Lanjutan',
        audience: 'AI Engineer, Backend Developer, Solutions Architect, Tech Lead',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'LangGraph', 'MCP', 'Agentic RAG', 'Vector DB', 'RAGAS / LangSmith'],
        outcomes: [
          'Merancang pola arsitektur agentic (ReAct, Router, Supervisor, Evaluator-Optimizer) sesuai kasus bisnis.',
          'Mengintegrasikan AI agent secara aman ke API internal, database, dan dokumen perusahaan dengan standar MCP.',
          'Membangun regression evaluation harness, guardrail keamanan, dan pemantauan biaya token sebelum rilis produksi.',
        ],
        modules: [
          {
            title: 'Fondasi Agentic AI & Design Patterns',
            detail: 'Perbedaan static prompting vs ReAct loop, pola routing, parallelization, orchestrator-workers, serta batasan otonomi aman di perusahaan.',
          },
          {
            title: 'Tool Calling, Structured Outputs & MCP',
            detail: 'Validasi skema JSON dengan Pydantic, integrasi API eksternal, standar Model Context Protocol (MCP), serta memori jangka pendek dan panjang.',
          },
          {
            title: 'Orkestrasi Multi-Agent dengan LangGraph',
            detail: 'State, nodes, conditional edges, persistensi state dengan PostgreSQL, mekanisme retry, dan alur persetujuan Human-in-the-Loop (HITL).',
          },
          {
            title: 'Agentic RAG & Enterprise Retrieval',
            detail: 'Query rewriting, Adaptive/Corrective RAG, hybrid search vektor dan terstruktur, serta evaluasi relevansi konteks dokumen internal.',
          },
          {
            title: 'Evaluasi, Guardrails & Production Ops',
            detail: 'Golden test dataset, metrik faithfulness & tool call accuracy (RAGAS/LangSmith), mitigasi prompt injection, tracing, dan kontrol biaya token.',
          },
          {
            title: 'Capstone Enterprise Agent & Review',
            detail: 'Pembangunan sistem multi-agent end-to-end (misal: triage tiket atau riset dokumen internal) beserta presentasi arsitektur produksi.',
          },
        ],
      },
      {
        id: 'generative-ai',
        index: '02.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progGenAi,
        imageAlt: 'Sesi executive corporate training Applied AI, Generative AI, prompt engineering, dan tata kelola AI di Jakarta',
        title: 'Applied AI & Generative AI untuk Perusahaan',
        shortDesc:
          'Tingkatkan produktivitas lintas divisi melalui prompt & context engineering, pemetaan use case bernilai tinggi, serta kepatuhan UU PDP dan tata kelola AI.',
        duration: '2–3 Hari',
        hoursLabel: '12–18 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif (6 jam efektif/hari) atau jadwal modular fleksibel',
        level: 'Dasar – Menengah',
        audience: 'Eksekutif, HR, Finance, Legal, Marketing, Sales, Operations',
        format: 'Executive Training & Capstone Project',
        tools: ['ChatGPT Enterprise', 'Gemini Workspace', 'Claude', 'RT-CCO Prompting', 'AI Governance'],
        outcomes: [
          'Menyusun pustaka prompt terstandar untuk laporan manajemen, legal drafting, riset pasar, dan komunikasi bisnis.',
          'Menghasilkan draf AI Usage Policy internal yang selaras dengan regulasi privasi data di Indonesia (UU PDP).',
          'Menetapkan prioritas use case AI dan roadmap adopsi 90 hari per departemen.',
        ],
        modules: [
          {
            title: 'Lanskap Generative AI & Kepatuhan Regulasi',
            detail: 'Kapabilitas LLM modern untuk bisnis, prinsip UU PDP (UU No. 27/2022), etika AI (SE Menkominfo), dan klasifikasi data aman.',
          },
          {
            title: 'Context & Prompt Engineering Bisnis',
            detail: 'Kerangka RT-CCO, few-shot prompting, chain-of-thought untuk analisis dokumen panjang, perbandingan kontrak, dan ringkasan berbahasa Indonesia.',
          },
          {
            title: 'Audit Proses & Pemetaan Use Case ROI',
            detail: 'Identifikasi tugas repetitif di tiap divisi, penyusunan feasibility matrix, dan studi kasus penerapan pada sektor perbankan, ritel, serta jasa.',
          },
          {
            title: 'Studi Kasus Terapan Lintas Departemen',
            detail: 'Penerapan langsung pada tugas nyata peserta (SOP, materi presentasi, evaluasi kandidat, analisis penjualan, dan FAQ pelanggan).',
          },
          {
            title: 'Capstone: AI Usage Policy & Roadmap Adopsi',
            detail: 'Prosedur fact-checking anti-halusinasi, draf kebijakan penggunaan AI internal, dan presentasi rencana adopsi departemen.',
          },
        ],
      },
      {
        id: 'workflow-automation',
        index: '03.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progAutomation,
        imageAlt: 'Perancangan alur kerja Workflow Automation dengan n8n, REST API, dan webhook untuk operasional perusahaan',
        title: 'Workflow & Process Automation',
        shortDesc:
          'Otomasi alur operasional end-to-end menggunakan n8n, integrasi API/webhook, pemrosesan dokumen berbasis AI, serta arsitektur self-hosted yang aman.',
        duration: '2–3 Hari',
        hoursLabel: '12–18 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif (6 jam efektif/hari) atau jadwal modular fleksibel',
        level: 'Menengah',
        audience: 'Operations, Admin, Finance Ops, Marketing Ops, IT Support',
        format: 'Executive Training & Capstone Project',
        tools: ['n8n', 'Make / Zapier', 'REST API & Webhook', 'Google Workspace', 'WhatsApp API', 'Python'],
        outcomes: [
          'Memetakan bottleneck operasional yang paling cepat memberikan efisiensi waktu dan biaya.',
          'Membangun 1–2 workflow otomatis terintegrasi lengkap dengan mekanisme penanganan error dasar.',
          'Menyusun dokumentasi standar operasional dan akses kredensial agar mudah dikelola tim internal.',
        ],
        modules: [
          {
            title: 'Process Mapping & Prioritas Otomasi',
            detail: 'Audit alur manual harian, perhitungan volume pekerjaan, estimasi ROI waktu, dan pemilihan proses prioritas.',
          },
          {
            title: 'Fondasi n8n & Arsitektur Self-Hosted',
            detail: 'Triggers, nodes, data expressions, manajemen kredensial, serta perbandingan cloud vs self-hosted di server internal perusahaan.',
          },
          {
            title: 'Integrasi Ekosistem Bisnis & API',
            detail: 'Menghubungkan Google Sheets/Microsoft 365, CRM, SQL database, email, dan WhatsApp Business API melalui webhook serta REST API.',
          },
          {
            title: 'Automation Berbasis AI Node & Dokumen',
            detail: 'Klasifikasi otomatis tiket pelanggan, ekstraksi data PDF/invoice ke spreadsheet/database, serta alur tanya-jawab SOP internal.',
          },
          {
            title: 'Error Handling, HITL & Capstone Workflow',
            detail: 'Retry logic, notifikasi kegagalan alur, gerbang persetujuan manusia, dokumentasi pemeliharaan, dan demo workflow nyata perusahaan.',
          },
        ],
      },
      {
        id: 'data-engineering',
        index: '04.',
        category: 'data-engineering',
        image: SITE_MEDIA.progDataEng,
        imageAlt: 'Sesi corporate training Data Engineering membahas arsitektur pipeline ETL/ELT, dbt, Airflow, dan data warehouse',
        title: 'Data Engineering & Modern Data Pipelines',
        shortDesc:
          'Bangun infrastruktur data perusahaan yang andal dan skalabel mencakup SQL lanjutan, Python ingestion, transformasi dbt, orkestrasi Airflow, dan cloud warehouse.',
        duration: '25 Hari Kerja',
        hoursLabel: '150 Jam (6 jam efektif/hari)',
        scheduleNote: 'Bootcamp 5 minggu (6 jam efektif/hari) atau modular 3x/minggu (±9 minggu)',
        level: 'Menengah – Lanjutan',
        audience: 'Data Engineer, Backend Engineer, DBA, Analytics Engineer, BI Dev',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['SQL', 'Python', 'Git', 'dbt Core/Cloud', 'Apache Airflow', 'BigQuery / Cloud DW'],
        outcomes: [
          'Merancang arsitektur data modern (Data Warehouse / Lakehouse) yang siap mendukung BI maupun AI.',
          'Membangun pipeline ingest–transform–orchestrate yang teruji kualitasnya, terdokumentasi, dan terkelola di Git.',
          'Menerapkan praktik produksi meliputi pemantauan SLA, backfill, optimasi biaya query, dan keamanan akses.',
        ],
        modules: [
          {
            title: 'Arsitektur Data Modern & SQL Lanjutan',
            detail: 'OLTP vs OLAP, ETL vs ELT, Data Warehouse/Lakehouse, CTE, Window Functions, partisi, dan tuning performa query.',
          },
          {
            title: 'Python Ingestion & Engineering Practices',
            detail: 'Ekstraksi API/database, format JSON/CSV/Parquet, logging terstruktur, Git branching, dan alur pull request review.',
          },
          {
            title: 'Analytics Engineering dengan dbt',
            detail: 'Desain DAG staging–intermediate–marts, Jinja/macros, incremental models, dan pemodelan dimensi Star Schema.',
          },
          {
            title: 'Data Quality, Lineage & Governance',
            detail: 'Schema tests (unique, not_null, accepted_values), custom assertions, dokumentasi lineage otomatis, dan kontrol akses data.',
          },
          {
            title: 'Orkestrasi Pipeline dengan Apache Airflow',
            detail: 'Arsitektur scheduler/executor, penulisan DAG Python, operators, XCom, retries, alerting kegagalan, dan backfill historis.',
          },
          {
            title: 'Cloud Warehouse & Capstone Pipeline',
            detail: 'Implementasi BigQuery/Cloud DW, efisiensi biaya komputasi, serta proyek akhir pipeline end-to-end siap produksi.',
          },
        ],
      },
      {
        id: 'data-science',
        index: '05.',
        category: 'data-science',
        additionalCategories: ['ai-agentic-automation'],
        image: SITE_MEDIA.progDataSci,
        imageAlt: 'Tampilan dual monitor notebook Python, evaluasi machine learning, dan forecasting untuk pelatihan Data Science',
        title: 'Data Science & Applied Machine Learning',
        shortDesc:
          'Ubah data historis menjadi model prediktif terukur seperti churn prediction, demand forecasting, deteksi anomali, hingga deployment prototype dan dasar MLOps.',
        duration: '25 Hari Kerja',
        hoursLabel: '150 Jam (6 jam efektif/hari)',
        scheduleNote: 'Bootcamp 5 minggu (6 jam efektif/hari) atau modular 3x/minggu (±9 minggu)',
        level: 'Menengah – Lanjutan',
        audience: 'Data Scientist, Senior Analyst, Quantitative Team, R&D',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'TensorFlow', 'SHAP / Streamlit'],
        outcomes: [
          'Menjalankan siklus penuh proyek data science dari perumusan masalah bisnis hingga evaluasi model.',
          'Memilih metrik evaluasi dan ambang keputusan yang selaras langsung dengan KPI finansial perusahaan.',
          'Merilis prototype model interaktif lengkap dengan penjelasan interpretabilitas bagi pemangku kepentingan.',
        ],
        modules: [
          {
            title: 'Problem Framing, Statistik & A/B Testing',
            detail: 'Menerjemahkan masalah bisnis ke target pemodelan, distribusi statistik, uji hipotesis, dan perancangan eksperimen.',
          },
          {
            title: 'EDA & Feature Engineering Terapan',
            detail: 'Penanganan missing values, outlier, encoding kategorikal, scaling, serta rekayasa fitur perilaku dan time-series.',
          },
          {
            title: 'Supervised Learning untuk Kasus Bisnis',
            detail: 'Regresi, klasifikasi churn/kredit/risiko, model tree ensemble (Random Forest, XGBoost/LightGBM), dan tuning hiperparameter.',
          },
          {
            title: 'Unsupervised Learning & Forecasting',
            detail: 'Segmentasi pelanggan (clustering), deteksi anomali transaksi, serta peramalan permintaan deret waktu.',
          },
          {
            title: 'Evaluasi, Interpretabilitas & MLOps Dasar',
            detail: 'Cross-validation, trade-off precision/recall & ROC-AUC, analisis SHAP, deteksi drift, dan pengemasan API serving.',
          },
          {
            title: 'Deployment Prototype & Capstone Defense',
            detail: 'Membangun aplikasi web demo model (Streamlit/FastAPI) dan mempresentasikan estimasi dampak bisnis kepada manajemen.',
          },
        ],
      },
      {
        id: 'data-analytics',
        index: '06.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progDataAnalytics,
        imageAlt: 'Presentasi dashboard KPI eksekutif Power BI pada sesi pelatihan Data Analytics dan Business Intelligence di Jakarta',
        title: 'Data Analytics & Business Intelligence',
        shortDesc:
          'Percepat pengambilan keputusan berbasis data melalui penguasaan SQL analitik, Power Query, Star Schema modeling, DAX, dan desain dashboard eksekutif.',
        duration: '15 Hari Kerja',
        hoursLabel: '90 Jam (6 jam efektif/hari)',
        scheduleNote: 'Intensif 3 minggu (6 jam efektif/hari) atau modular 2–3x/minggu (±6 minggu)',
        level: 'Dasar – Menengah',
        audience: 'Business Analyst, Finance, Commercial, HR Analytics, Manager',
        format: 'Executive Training & Capstone Project',
        tools: ['SQL', 'Power BI / Looker Studio', 'Power Query', 'DAX', 'Excel / Google Sheets'],
        outcomes: [
          'Membersihkan dan mengolah dataset bisnis lintas tabel secara mandiri dan akurat.',
          'Membangun semantic model Star Schema dan dashboard KPI interaktif dengan keamanan akses per peran.',
          'Menyajikan analisis tren dan rekomendasi keputusan melalui narasi data yang ringkas untuk pimpinan.',
        ],
        modules: [
          {
            title: 'Analytical Thinking & Desain KPI Bisnis',
            detail: 'Perumusan pertanyaan bisnis, pohon metrik KPI, identifikasi vanity metrics, dan kerangka pelaporan eksekutif.',
          },
          {
            title: 'SQL Analitik & Data Cleaning',
            detail: 'JOIN, agregasi, kohort retensi, pembersihan data tidak konsisten dengan SQL dan Power Query M.',
          },
          {
            title: 'Data Modeling & DAX / Kalkulasi Lanjutan',
            detail: 'Relasi Star Schema, perbedaan row vs filter context, fungsi Time Intelligence (YoY, MoM, YTD), dan optimasi model.',
          },
          {
            title: 'Desain Dashboard & Tata Kelola BI',
            detail: 'Pemilihan grafik akurat, hierarki visual, interaktivitas filter, scheduled refresh, dan Row-Level Security (RLS).',
          },
          {
            title: 'Data Storytelling & Capstone Dashboard',
            detail: 'Presentasi dashboard eksekutif berbasis kasus perusahaan beserta rekomendasi tindak lanjut yang terukur.',
          },
        ],
      },
      {
        id: 'deep-learning-nlp-cv',
        index: '07.',
        category: 'ai-agentic-automation',
        additionalCategories: ['data-science', 'nlp-cv'],
        image: SITE_MEDIA.progDlNlpCv,
        imageAlt: 'Workstation dual monitor menampilkan arsitektur neural network, heatmap attention NLP, dan deteksi objek Computer Vision untuk bootcamp Deep Learning',
        title: 'Deep Learning, NLP & Computer Vision',
        shortDesc:
          'Bangun model deep learning untuk teks dan citra mulai dari arsitektur neural network, klasifikasi & NER (NLP), hingga deteksi objek dan deployment ringan (Computer Vision).',
        duration: '20 Hari Kerja',
        hoursLabel: '120 Jam (6 jam efektif/hari)',
        scheduleNote: 'Bootcamp 4 minggu (6 jam efektif/hari) atau modular 3x/minggu (±7 minggu)',
        level: 'Menengah – Lanjutan',
        audience: 'AI Engineer, Data Scientist, ML Engineer, Computer Vision / NLP Developer, R&D',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'TensorFlow / Keras', 'PyTorch', 'Hugging Face', 'OpenCV / YOLO', 'TFLite / ONNX'],
        outcomes: [
          'Merancang dan melatih arsitektur Deep Learning (MLP, CNN, RNN/LSTM, Transformer) sesuai karakteristik data tidak terstruktur.',
          'Membangun solusi NLP produksi meliputi klasifikasi teks, analisis sentimen, dan Named Entity Recognition (NER).',
          'Mengembangkan model Computer Vision untuk klasifikasi citra dan deteksi objek lengkap dengan optimasi kuantisasi TFLite/ONNX.',
        ],
        modules: [
          {
            title: 'Fondasi Deep Learning & Optimasi Neural Network',
            detail: 'Backpropagation, fungsi aktivasi, regularization (dropout/batch norm), learning rate scheduling, dan transfer learning.',
          },
          {
            title: 'Natural Language Processing (NLP) Terapan',
            detail: 'Text preprocessing, embeddings, model sekuensial (LSTM/GRU), klasifikasi sentimen, dan ekstraksi entitas (NER).',
          },
          {
            title: 'Transformers & Fine-Tuning Bahasa',
            detail: 'Mekanisme self-attention, penggunaan Hugging Face Transformers, fine-tuning untuk teks Bahasa Indonesia, dan evaluasi F1-score.',
          },
          {
            title: 'Computer Vision & Convolutional Networks (CNN)',
            detail: 'Augmentasi citra, arsitektur modern (ResNet/EfficientNet/DenseNet), interpretabilitas Grad-CAM, dan klasifikasi medis/industri.',
          },
          {
            title: 'Object Detection & Optimasi Edge Deployment',
            detail: 'Konsep bounding box & deteksi objek (YOLO), evaluasi mAP/IoU, serta kompresi model menggunakan TFLite Quantization atau ONNX.',
          },
          {
            title: 'Capstone End-to-End NLP / Computer Vision',
            detail: 'Pembangunan aplikasi demo model (Streamlit/FastAPI) dengan evaluasi performa dan presentasi arsitektur produksi.',
          },
        ],
      },
      {
        id: 'time-series-forecasting',
        index: '08.',
        category: 'data-science',
        additionalCategories: ['ai-agentic-automation'],
        image: SITE_MEDIA.progTimeSeries,
        imageAlt: 'Dashboard analitik Time Series Forecasting menampilkan grafik proyeksi penjualan, dekomposisi musiman, dan perbandingan model SARIMA, SARIMAX, XGBoost, Prophet, serta LSTM',
        title: 'Time Series Forecasting & Predictive Analytics',
        shortDesc:
          'Kuasai peramalan data deret waktu end-to-end menggunakan AR, MA, SARIMA, SARIMAX, model berbasis Tree (XGBoost/LightGBM), Prophet, hingga deep learning LSTM.',
        duration: '10 Hari Kerja',
        hoursLabel: '60 Jam (6 jam efektif/hari)',
        scheduleNote: 'Intensif 2 minggu (6 jam efektif/hari) atau modular 2–3x/minggu (±4 minggu)',
        level: 'Menengah – Lanjutan',
        audience: 'Data Scientist, Demand Planner, Supply Chain Analyst, Finance Analyst, Risk Team',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'Statsmodels', 'Prophet', 'XGBoost / LightGBM', 'TensorFlow (LSTM)', 'Time Series CV'],
        outcomes: [
          'Menganalisis tren, musiman, stasioneritas, serta autokorelasi (ACF/PACF) pada data bisnis deret waktu.',
          'Membandingkan akurasi model statistik klasik (AR, MA, SARIMA, SARIMAX) dengan model machine learning dan deep learning (Tree, Prophet, LSTM).',
          'Menerapkan backtesting multi-horizon yang bebas data leakage dengan metrik evaluasi selaras KPI bisnis (MAE, RMSE, MAPE/sMAPE).',
        ],
        modules: [
          {
            title: 'Eksplorasi Deret Waktu & Stasioneritas',
            detail: 'Dekomposisi trend/seasonality/residual, uji ADF, differencing, transformasi Box-Cox, serta pembacaan plot ACF dan PACF.',
          },
          {
            title: 'Model Statistik Klasik: AR, MA & ARIMA',
            detail: 'Pemodelan Autoregressive (AR) dan Moving Average (MA), pemilihan orde (p, d, q), diagnostik residual, dan baseline forecast.',
          },
          {
            title: 'Musiman & Variabel Eksternal: SARIMA & SARIMAX',
            detail: 'Penanganan pola musiman (SARIMA), integrasi variabel eksogen seperti promo/libur/harga (SARIMAX), dan interval kepercayaan.',
          },
          {
            title: 'Peramalan Modern: Prophet & Model Berbasis Tree',
            detail: 'Dekomposisi aditif/multiplikatif dan kalender libur di Prophet, serta rekayasa fitur lag/rolling untuk XGBoost dan LightGBM.',
          },
          {
            title: 'Deep Learning untuk Time Series: LSTM',
            detail: 'Persiapan sliding window sequence, arsitektur LSTM univariat/multivariat, pencegahan overfitting, dan scaling target.',
          },
          {
            title: 'Backtesting, Evaluasi & Capstone Forecasting',
            detail: 'Walk-forward validation, perbandingan model (SARIMAX vs Tree vs Prophet vs LSTM), dan penyajian dashboard proyeksi bisnis.',
          },
        ],
      },
      {
        id: 'looker-studio-dashboard',
        index: '09.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progLookerStudio,
        imageAlt: 'Monitor menampilkan dashboard Business Intelligence interaktif Looker Studio (Data Studio) dengan KPI scorecard, filter tanggal, dan grafik penjualan',
        title: 'Membangun Dashboard Menggunakan Looker Data Studio',
        shortDesc:
          'Pelatihan spesialis fokus penuh pada Looker Studio untuk membangun dashboard interaktif berbasis cloud—menghubungkan Google Sheets, CSV, dan BigQuery lengkap dengan filter dinamis serta calculated fields.',
        duration: '1 Hari',
        hoursLabel: '6 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif 1 hari (6 jam efektif/hari) atau 2 sesi modular @ 3 jam',
        level: 'Dasar – Menengah',
        audience: 'Business Analyst, Marketing Ops, Finance, Sales, HR Analytics, Tim Non-Teknis',
        format: 'Executive Training & Capstone Project',
        tools: ['Looker Studio', 'Google Sheets', 'BigQuery', 'SQL', 'Calculated Fields', 'Data Blending'],
        outcomes: [
          'Menghubungkan dan menggabungkan (blending) berbagai sumber data cloud ke dalam satu report terstruktur di Looker Studio.',
          'Merancang KPI scorecard, filter tanggal/wilayah dinamis, peta geografis, serta calculated fields yang akurat.',
          'Membagikan dan mengelola akses dashboard secara aman untuk pemantauan rutin oleh manajemen.',
        ],
        modules: [
          {
            title: 'Koneksi Data & Persiapan Sumber di Looker Studio',
            detail: 'Integrasi Google Sheets, Excel/CSV, Google Analytics, SQL/BigQuery, serta penataan tipe data dan dimensi.',
          },
          {
            title: 'Calculated Fields, Parameter & Data Blending',
            detail: 'Pembuatan metrik kustom (rasio, konversi, pertumbuhan), parameter interaktif, dan penggabungan multi-sumber data.',
          },
          {
            title: 'Visualisasi Interaktif & Kontrol Filter Dinamis',
            detail: 'Bar/stacked bar, time series harian-mingguan-bulanan, pie/donut, geo map, drill-down, dan cross-filtering.',
          },
          {
            title: 'Tata Letak Eksekutif & Storytelling Dashboard',
            detail: 'Hierarki visual KPI card, konsistensi palet warna, navigasi multi-halaman, dan pengalaman mobile-friendly.',
          },
          {
            title: 'Capstone: Dashboard Bisnis Looker Studio',
            detail: 'Membangun dan mempublikasikan dashboard Looker Studio end-to-end berbasis studi kasus penjualan atau operasional.',
          },
        ],
      },
      {
        id: 'tableau-dashboard',
        index: '10.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progTableau,
        imageAlt: 'Laptop dan monitor menampilkan Tableau Dashboard eksekutif dengan peta penjualan, grafik kombinasi revenue vs profit, dan breakdown segmen',
        title: 'Membangun Dashboard Menggunakan Tableau (Tableau Dashboard)',
        shortDesc:
          'Pelatihan komprehensif membangun Tableau Dashboard interaktif mulai dari koneksi data, Calculated Fields & LOD Expressions, parameter dinamis, hingga data storytelling untuk keputusan eksekutif.',
        duration: '2 Hari',
        hoursLabel: '12 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif 2 hari (6 jam efektif/hari) atau jadwal modular fleksibel',
        level: 'Dasar – Menengah',
        audience: 'Data Analyst, BI Specialist, Finance, Commercial, Operations, Manager',
        format: 'Executive Training & Capstone Project',
        tools: ['Tableau Desktop', 'Tableau Public', 'LOD Expressions', 'Calculated Fields', 'SQL', 'Tableau Prep'],
        outcomes: [
          'Mengolah dan merelasikan berbagai sumber data bisnis secara rapi di Tableau Desktop maupun Tableau Prep.',
          'Membangun analisis lanjutan menggunakan Table Calculations, Calculated Fields, Parameters, dan dasar LOD Expressions.',
          'Menghasilkan Tableau Dashboard interaktif yang responsif, cepat diakses, dan siap dipresentasikan ke manajemen.',
        ],
        modules: [
          {
            title: 'Koneksi Data, Joins & Relationships di Tableau',
            detail: 'Impor database/spreadsheet, perbedaan joins, relationships, blending, serta pembersihan awal di Data Source pane.',
          },
          {
            title: 'Visual Analytics & Grafik Bisnis Lanjutan',
            detail: 'Dual-axis chart, combo chart, peta geografis, heat map, treemap, dan pemilihan visual yang tepat untuk KPI.',
          },
          {
            title: 'Calculated Fields, Parameters & LOD Dasar',
            detail: 'Kalkulasi agregasi, fungsi logika/tanggal, parameter dinamis untuk what-if analysis, serta konsep FIXED/INCLUDE/EXCLUDE.',
          },
          {
            title: 'Desain Interaktif & Dashboard Actions',
            detail: 'Pengaturan container layout, filter global, highlight/URL/parameter actions, serta optimasi performa dashboard.',
          },
          {
            title: 'Capstone: Executive Tableau Dashboard',
            detail: 'Publikasi Tableau Dashboard interaktif berbasis data perusahaan lengkap dengan insight dan rekomendasi strategis.',
          },
        ],
      },
      {
        id: 'apache-superset-dashboard',
        index: '11.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progApacheSuperset,
        imageAlt: 'Monitor ultrawide di ruang kerja modern menampilkan Apache Superset dengan SQL Lab, grafik time series forecast, dan manajemen hak akses RBAC',
        title: 'Membangun Dashboard Menggunakan Apache Superset',
        shortDesc:
          'Pelatihan membangun platform BI open-source dengan Apache Superset—mulai dari analisis lanjutan di SQL Lab, koneksi database/data warehouse, One Big Table, forecasting dengan Prophet, hingga tata kelola akses RBAC.',
        duration: '2 Hari',
        hoursLabel: '12 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif 2 hari (6 jam efektif/hari) atau jadwal modular fleksibel',
        level: 'Menengah',
        audience: 'Data Analyst, BI Engineer, Analytics Engineer, IT & Data Team, Manager',
        format: 'Executive Training & Capstone Project',
        tools: ['Apache Superset', 'SQL Lab', 'Prophet', 'One Big Table (OBT)', 'Data Warehouse', 'RBAC Security'],
        outcomes: [
          'Melakukan analisis data lanjutan menggunakan SQL Lab serta menghubungkan Superset ke berbagai database dan data warehouse.',
          'Merancang One Big Table (OBT), membangun dashboard interaktif, dan menerapkan time series forecasting menggunakan Prophet.',
          'Mengelola role, keamanan data, serta hak akses pengguna (RBAC) secara aman untuk kebutuhan korporat.',
        ],
        modules: [
          {
            title: 'Analisis Data Lanjutan dengan SQL Lab',
            detail: 'Eksplorasi dataset lintas tabel, kueri SQL lanjutan, parameterized templates, dan penyimpanan hasil kueri menjadi virtual dataset.',
          },
          {
            title: 'Koneksi Database & Data Warehouse',
            detail: 'Integrasi Apache Superset dengan PostgreSQL, MySQL, BigQuery, Apache Doris, dan berbagai data warehouse perusahaan.',
          },
          {
            title: 'One Big Table & Dashboard Interaktif',
            detail: 'Perancangan One Big Table (OBT) siap analisis, konfigurasi chart, filter dinamis, drill-down, dan tata letak dashboard eksekutif.',
          },
          {
            title: 'Time Series Forecasting dengan Prophet',
            detail: 'Penerapan prediksi deret waktu langsung di Apache Superset menggunakan Prophet lengkap dengan interval kepercayaan dan evaluasi tren.',
          },
          {
            title: 'Manajemen Role, Keamanan & Hak Akses',
            detail: 'Pengaturan Role-Based Access Control (RBAC), Row-Level Security (RLS), serta pembatasan akses dataset untuk beragam tipe pengguna.',
          },
        ],
      },
      {
        id: 'apache-doris-analytics',
        index: '12.',
        category: 'data-analytics-bi',
        additionalCategories: ['data-engineering'],
        image: SITE_MEDIA.progApacheDoris,
        imageAlt: 'Workstation dual-monitor menampilkan arsitektur distributed analytical database Apache Doris, query execution profile, dan full-text search',
        title: 'Advanced Data Analytics dengan Apache Doris',
        shortDesc:
          'Pelatihan mendalam database analitik terdistribusi Apache Doris—mencakup arsitektur FE/BE, pemodelan tabel, optimasi kueri, JSON & full-text search, Python UDF, hingga integrasi Data Catalog dan AI Functions.',
        duration: '3 Hari',
        hoursLabel: '18 Jam (6 jam efektif/hari)',
        scheduleNote: 'Sesi intensif 3 hari (6 jam efektif/hari) atau jadwal modular fleksibel',
        level: 'Menengah – Lanjutan',
        audience: 'Data Engineer, Analytics Engineer, Data Analyst, BI Architect, Database Engineer',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Apache Doris', 'Advanced SQL', 'AI Functions', 'Inverted Index', 'Python UDF', 'Data Catalog'],
        outcomes: [
          'Memahami arsitektur terdistribusi Apache Doris serta merancang model tabel, partitioning, dan bucketing yang efisien.',
          'Menjalankan analisis SQL tingkat lanjut, AI Functions, query optimization berbasis execution plan/profile, serta full-text search JSON/ARRAY.',
          'Mengembangkan Python UDF dan menghubungkan sumber data eksternal lintas platform melalui Data Catalog.',
        ],
        modules: [
          {
            title: 'Apache Doris Fundamentals & Architecture',
            detail: 'Konsep inti database analitik terdistribusi, komponen FE/BE, alur penyimpanan kolom, dan skenario analitik real-time.',
          },
          {
            title: 'Table Design & Data Modeling',
            detail: 'Merancang model tabel Duplicate Key, Unique Key, dan Aggregate Key sesuai kebutuhan bisnis serta pola kueri analitik.',
          },
          {
            title: 'Partitioning & Bucketing',
            detail: 'Optimasi manajemen data, distribusi penyimpanan, dan pruning untuk mempercepat efisiensi kueri berskala besar.',
          },
          {
            title: 'Advanced SQL Analytics & AI Functions',
            detail: 'Praktik agregasi multi-dimensi, JOINs, window & analytical functions, subqueries, CTEs, custom functions, serta AI Functions.',
          },
          {
            title: 'Query Performance Analysis & Optimization',
            detail: 'Membaca execution plan dan query profile, mengidentifikasi bottleneck, dan menerapkan teknik optimasi performa kueri.',
          },
          {
            title: 'Semi-Structured Data & Full-Text Search',
            detail: 'Pengolahan tipe data JSON dan ARRAY serta implementasi pencarian teks cepat menggunakan Inverted Indexes dan Full-Text Search Operators.',
          },
          {
            title: 'Python Integration & User-Defined Functions (UDF)',
            detail: 'Integrasi Python untuk membangun fungsi analitik kustom (UDF) guna memperluas kapabilitas pemrosesan data.',
          },
          {
            title: 'Data Integration with Data Catalog',
            detail: 'Menghubungkan Apache Doris ke berbagai sumber data eksternal melalui Data Catalog untuk kebutuhan analitik lintas sumber.',
          },
        ],
      },
    ],
    methodologySection: {
      kicker: 'Metodologi Pelatihan',
      title: 'Dirancang dari proses kerja nyata, bukan materi teori umum.',
      subtitle:
        'Pendekatan empat tahap memastikan durasi dan cakupan pelatihan selaras dengan target bisnis serta memberikan dampak terukur bagi tim.',
      steps: [
        {
          index: '01.',
          title: 'Training Needs Analysis',
          description:
            'Sesi pemetaan awal bersama HRD, L&D, atau pimpinan tim untuk menyelaraskan tujuan bisnis, level peserta, durasi, dan tools yang digunakan.',
        },
        {
          index: '02.',
          title: 'Kustomisasi Silabus & Dataset',
          description:
            'Materi, latihan, dan contoh kasus disesuaikan dengan konteks industri perusahaan—baik perbankan, manufaktur, ritel, logistik, maupun jasa.',
        },
        {
          index: '03.',
          title: 'Training & Hands-on Lab',
          description:
            'Porsi praktik langsung mendominasi sesi agar peserta terbiasa membangun solusi nyata hingga tahap capstone project.',
        },
        {
          index: '04.',
          title: 'Evaluasi & Action Plan',
          description:
            'Pre/post assessment, review kode atau output kerja, serta rekomendasi implementasi lanjutan untuk 30–90 hari setelah pelatihan.',
        },
      ],
      tracksTitle: 'Dua Jalur Pembelajaran',
      tracksSubtitle: 'Pilih pendekatan yang sesuai dengan komposisi latar belakang tim Anda.',
      tracks: [
        {
          name: 'Jalur Bisnis (No-Code / Low-Code)',
          audience: 'Manajemen, HR, Finance, Sales, Marketing, Operations',
          focus: 'Literasi AI, tata kelola UU PDP, automasi no-code/low-code, analisis KPI',
          approach: 'No-code / low-code berbasis template kerja dan studi kasus divisi',
          output: 'Pustaka prompt, kebijakan AI, peta automasi, dashboard laporan tim',
        },
        {
          name: 'Jalur Teknis (Coding)',
          audience: 'Software Engineer, Data Analyst, Data Engineer, IT Team',
          focus: 'Agentic AI, LangGraph, RAG, Python, SQL, dbt, Airflow, API',
          approach: 'Hands-on coding lab intensif, review arsitektur, dan deployment',
          output: 'Sistem AI Agent, workflow terintegrasi, pipeline data & model ML',
        },
      ],
      trackLabels: {
        audience: 'Target Peserta',
        focus: 'Fokus Materi',
        approach: 'Pendekatan',
        output: 'Keluaran Akhir',
      },
    },
    portfolioSection: {
      kicker: 'Portofolio & Karya',
      title: 'Karya nyata di bidang AI, Data, Web, dan AR.',
      subtitle:
        'Ringkasan proyek yang telah dibangun dan dapat diakses langsung melalui live demo maupun repositori GitHub.',
      filters: [
        { id: 'all', label: 'Semua Karya' },
        { id: 'ai-data', label: 'AI & Data Science' },
        { id: 'data-analytics-bi', label: 'Data Analytics & BI' },
        { id: 'nlp-cv', label: 'NLP & Computer Vision' },
        { id: 'web-ar', label: 'Web & AR' },
      ],
      visitLabel: 'Lihat Proyek',
      videoLabel: 'YouTube',
      playVideoLabel: 'Putar video demo',
      stackLabel: 'Skills / Tools',
    },
    projects: [
      {
        id: 'telco-intelligence',
        category: 'ai-data',
        additionalCategories: ['data-analytics-bi'],
        title: 'Telco Intelligence System',
        type: 'Full-Stack Data Science & AI',
        year: '2025',
        location: 'GitHub · YouTube',
        description:
          'Solusi Data Science & AI end-to-end untuk industri telekomunikasi guna menekan churn dan mengoptimalkan operasional. Dilengkapi dashboard & AI agent untuk menghasilkan insight serta visualisasi instan tanpa keahlian teknis, plus AI chatbot untuk meningkatkan layanan pelanggan dan mengurangi beban tim support.',
        url: 'https://github.com/Sardiirfan27/full_stack_data_science_ai',
        stack: 'Generative AI/LLM, RAG (Gemini API, ChromaDB), ETL, PostgreSQL, BigQuery, Airflow, XGBoost, MLflow, Bayesian Optimization, Docker, FastAPI, Streamlit, Redis, Scikit-learn, SHAP',
        image: SITE_MEDIA.portTelco,
        imageAlt: 'Video demo Telco Intelligence System menampilkan dashboard analisis customer churn, prediksi, dan chatbot AI telekomunikasi',
        youtubeId: 'FD1qKWHBNN8',
        youtubeUrl: 'https://youtu.be/FD1qKWHBNN8',
      },
      {
        id: 'mars-recommender',
        category: 'ai-data',
        additionalCategories: ['nlp-cv'],
        title: 'MARS (Multimodal Furniture Recommender)',
        type: 'Multimodal AI Application',
        year: '2025',
        location: 'GitHub · YouTube',
        description:
          'Aplikasi rekomendasi furnitur cerdas berbasis AI yang memahami preferensi warna, material, dan gaya pengguna. Menggabungkan pemrosesan teks, analisis gambar, dan multimodal embeddings sehingga mampu menangkap maksud pengguna jauh lebih kontekstual dibanding sistem rekomendasi tradisional.',
        url: 'https://github.com/Sardiirfan27/MARS',
        stack: 'GCP, Vertex AI, Pinecone, Generative AI, LLM, Prompting, LangChain, HTML, CSS, FastAPI',
        image: SITE_MEDIA.portMars,
        imageAlt: 'Video demo MARS Multimodal AI-Powered Furniture Recommender System dengan pencarian teks, unggah gambar, dan chatbot AI',
        youtubeId: 'WjVX-1Qbzrw',
        youtubeUrl: 'https://youtu.be/WjVX-1Qbzrw',
      },
      {
        id: 'travel-agent-chatbot',
        category: 'ai-data',
        title: 'AI-Powered Travel Agent Chatbot',
        type: 'AI Automation & Chatbot',
        year: '2026',
        location: 'Make · YouTube',
        description:
          'Chatbot AI terintegrasi Make untuk menjawab pertanyaan paket Umrah, prosedur pendaftaran, dan layanan umum secara otomatis sekaligus mengekstrak serta menyimpan data pelanggan ke database atau Google Sheets—mengurangi pekerjaan manual hingga 90% lebih cepat.',
        url: 'https://youtu.be/1NWGxa49wpI',
        stack: 'Make.com, Google Sheets API, Google Drive API, Gemini, Prompt Engineering',
        image: SITE_MEDIA.portTravelChatbot,
        imageAlt: 'Video demo AI-Powered Travel Agent Chatbot dengan otomasi Make dan Google Sheets untuk layanan paket Umrah',
        youtubeId: '1NWGxa49wpI',
        youtubeUrl: 'https://youtu.be/1NWGxa49wpI',
      },
      {
        id: 'powerbi-sales-dashboard',
        category: 'data-analytics-bi',
        additionalCategories: ['ai-data'],
        title: 'Power BI: Sales Dashboard',
        type: 'Business Intelligence Dashboard',
        year: '2025',
        location: 'Power BI · YouTube',
        description:
          'Dashboard interaktif berbasis Power BI dan DAX dengan bar/stacked bar chart, peta, decomposition tree, dynamic title, dan KPI cards. Membantu manajemen membaca tren penjualan, membandingkan performa segmen serta biaya pengiriman per wilayah, dan mempercepat keputusan strategis berbasis data.',
        url: 'https://youtu.be/rVjrxNV_qKc',
        stack: 'Power BI · DAX · Data Visualization',
        image: SITE_MEDIA.portPowerBiSales,
        imageAlt: 'Video demo Power BI Sales Dashboard menampilkan analisis biaya pengiriman, grafik stacked bar, dan filter interaktif',
        youtubeId: 'rVjrxNV_qKc',
        youtubeUrl: 'https://youtu.be/rVjrxNV_qKc',
      },
      {
        id: 'ainoid-edtech',
        category: 'ai-data',
        additionalCategories: ['web-ar'],
        title: 'AI-NOID – EdTech & IT Solutions Platform',
        type: 'Platform Web & AI Chatbot',
        year: '2026',
        location: 'Web · YouTube',
        description:
          'Platform EdTech dan solusi IT terintegrasi yang menghadirkan program bootcamp, corporate training, kursus online, serta Learning Management System (LMS). Dilengkapi AI chatbot untuk menjawab pertanyaan pengunjung serta memberikan informasi program pelatihan dan layanan.',
        url: 'https://youtu.be/Iz3Y8ZOnoOo',
        stack: 'Web Development, React, Firebase, Gemini, LMS, AI Chatbot',
        image: SITE_MEDIA.portAinoidEdtech,
        imageAlt: 'Video demo platform AI-NOID EdTech dan IT Solutions menampilkan halaman utama dan asisten chatbot AI',
        youtubeId: 'Iz3Y8ZOnoOo',
        youtubeUrl: 'https://youtu.be/Iz3Y8ZOnoOo',
      },
      {
        id: 'gemini-election',
        category: 'ai-data',
        additionalCategories: ['nlp-cv'],
        title: 'Election Analyzer (Google Gemini LLM)',
        type: 'Multimodal LLM & Analytics',
        year: '2024',
        location: 'Streamlit · YouTube',
        description:
          'Aplikasi berbasis LLM (Google Gemini API) untuk mengotomasi analisis hasil pemilu Indonesia dari gambar situs KPU, menganalisis data per wilayah, dan membuat grafik dinamis tren suara. Terintegrasi dengan database untuk input data efisien serta menghasilkan draf narasi artikel berita.',
        url: 'https://youtu.be/ze0rZ-sj_ZU',
        stack: 'Python, Generative AI, LLM, Prompting, Google Gemini API, Streamlit App',
        image: SITE_MEDIA.portGeminiElection,
        imageAlt: 'Video demo Election Analyzer berbasis Google Gemini LLM dan Streamlit untuk ekstraksi serta analisis hasil pemilu KPU',
        youtubeId: 'ze0rZ-sj_ZU',
        youtubeUrl: 'https://youtu.be/ze0rZ-sj_ZU',
      },
      {
        id: 'disaster-tweets-nlp',
        category: 'nlp-cv',
        additionalCategories: ['ai-data'],
        title: 'Disaster Tweets Prediction & Location (NLP)',
        type: 'NLP & Disaster Intelligence',
        year: '2024',
        location: 'Kaggle · GitHub',
        description:
          'Mendeteksi dan menganalisis tweet terkait bencana (seperti kebakaran hutan dan lainnya) sekaligus mengidentifikasi lokasi terdampak secara cepat guna membantu badan penanggulangan bencana serta organisasi kemanusiaan memetakan prioritas penyaluran bantuan.',
        url: 'https://github.com/Sardiirfan27/nlp_disaster_tflite',
        stack: 'NLP, TensorFlow, TFLite with Quantization, LSTM, GRU, Named Entity Recognition, Streamlit App',
        image: SITE_MEDIA.portDisasterNlp,
        imageAlt: 'Ilustrasi dashboard deteksi tweet bencana dan pemetaan lokasi terdampak menggunakan NLP dan Named Entity Recognition',
      },
      {
        id: 'pneumonia-cnn',
        category: 'nlp-cv',
        additionalCategories: ['ai-data'],
        title: 'Pneumonia Detection with CNN (Acc 97% · Recall 98%)',
        type: 'Computer Vision & Healthcare AI',
        year: '2024',
        location: 'Kaggle · GitHub',
        description:
          'Model klasifikasi citra rontgen dada berbasis dataset Kaggle menggunakan TensorFlow, Keras, dan Scikit-learn. Memadukan Convolutional Neural Networks (CNN), augmentasi data, dan transfer learning hingga mencapai akurasi 97% dan recall 98%.',
        url: 'https://github.com/Sardiirfan27/pneumonia-detection-project-irfan',
        stack: 'Computer Vision, TensorFlow, TFLite, Plotly, CNN, Transfer Learning, Streamlit App',
        image: SITE_MEDIA.portPneumoniaCnn,
        imageAlt: 'Ilustrasi aplikasi Computer Vision deteksi pneumonia dari rontgen dada dengan heatmap Grad-CAM, akurasi 97%, dan recall 98%',
      },
      {
        id: 'movie-recommendation',
        category: 'ai-data',
        title: 'Movie Recommendation System',
        type: 'Recommender System',
        year: '2024',
        location: 'Google Colab · TMDB API',
        description:
          'Sistem rekomendasi film menggunakan tiga pendekatan: Content-Based Filtering, Demographic Filtering, dan Collaborative Filtering. Dataset Kaggle diperkaya data dari TMDB API dengan pemrosesan paralel (multiprocessing & ThreadPoolExecutor) untuk mempercepat pengambilan data.',
        url: '',
        stack: 'SVD (Singular Value Decomposition), Deep Learning (Neural Networks), Parallel Processing, API',
        image: SITE_MEDIA.portMovieRecsys,
        imageAlt: 'Ilustrasi sistem rekomendasi film dengan SVD latent factors dan matriks kemiripan collaborative filtering',
      },
      {
        id: 'looker-superstore',
        category: 'data-analytics-bi',
        additionalCategories: ['ai-data'],
        title: 'Superstore Dashboard (Looker Studio)',
        type: 'Business Intelligence Dashboard',
        year: '2023',
        location: 'Looker Studio · YouTube',
        description:
          'Dashboard interaktif Looker Studio untuk menyajikan insight penjualan meliputi bar chart, pie chart, peta distribusi profit, dan line chart dinamis dengan filter harian, mingguan, serta bulanan guna mempermudah eksplorasi dan analisis data bisnis.',
        url: 'https://www.youtube.com/watch?v=n6PXAPfuOOc',
        stack: 'Looker Studio · Data Visualization',
        image: SITE_MEDIA.portLookerSuperstore,
        imageAlt: 'Video demo Superstore Sales Dashboard di Looker Studio dengan grafik tren penjualan, pie chart, peta profit, dan filter dinamis',
        youtubeId: 'n6PXAPfuOOc',
        youtubeUrl: 'https://www.youtube.com/watch?v=n6PXAPfuOOc',
      },
      {
        id: 'ai-noid',
        category: 'ai-data',
        title: 'AI-NOID Chatbot',
        type: 'Multimodal AI Chatbot',
        year: '2024',
        location: 'Streamlit',
        description:
          'Chatbot multimodal berbasis Google Gemini Pro yang menerima input teks dan unggahan gambar untuk menjelaskan foto serta menjawab pertanyaan lanjutan secara interaktif.',
        url: 'https://ai-noid.streamlit.app/',
        stack: 'Generative AI, Prompt Engineering, Gemini API, Streamlit App',
        image: SITE_MEDIA.portAiNoid,
        imageAlt: 'Tangkapan layar aplikasi AI-NOID Chatbot berbasis Gemini Pro yang menjelaskan gambar makanan rendang',
      },
      {
        id: 'data-ml-ai',
        category: 'ai-data',
        title: 'Data, ML & AI Repository',
        type: 'Open Learning Repository',
        year: '2023',
        location: 'GitHub',
        description:
          'Repositori dokumentasi, notebook eksperimen, dan materi terstruktur mengenai analisis data, machine learning, serta dasar kecerdasan artifisial dengan Python.',
        url: 'https://github.com/Sardiirfan27/Data-ML-AI',
        stack: 'Python · TensorFlow · Scikit-learn',
        image: SITE_MEDIA.portDataRepo,
        imageAlt: 'Visualisasi notebook dan grafik analitik untuk repositori Data, Machine Learning & AI',
      },
      {
        id: 'ar-dance',
        category: 'web-ar',
        title: 'AR-Dance (Augmented Reality)',
        type: 'Aplikasi Mobile AR (Android)',
        year: '2022',
        location: 'GitHub',
        description:
          'Aplikasi Augmented Reality berbasis marker untuk smartphone (Android APK) yang memindai 4 gambar pemicu (marker) guna menampilkan konten visual berbeda—seperti video, animasi, atau objek 3D—di atas marker.',
        url: 'https://github.com/Sardiirfan27/AR-Dance',
        stack: 'Unity Engine, Android APK, Marker-based AR',
        image: SITE_MEDIA.portArDance,
        imageAlt: 'Ilustrasi aplikasi Augmented Reality berbasis marker pada perangkat mobile',
      },
      {
        id: 'pwa-football',
        category: 'web-ar',
        title: 'Fútbol Apps (Standings PWA)',
        type: 'Progressive Web App',
        year: '2021',
        location: 'Firebase Hosting',
        description:
          'Aplikasi web informasi sepak bola LaLiga untuk memantau klasemen, jadwal pertandingan, dan daftar tim favorit dengan dukungan akses offline.',
        url: 'https://pwa-sardi-543df.web.app/#klasemen',
        stack: 'PWA · Firebase · JavaScript',
        image: SITE_MEDIA.portFootball,
        imageAlt: 'Tangkapan layar aplikasi Fútbol Apps menampilkan klasemen LaLiga',
      },
      {
        id: 'pwa-resto',
        category: 'web-ar',
        title: 'Restaurant Reviews PWA',
        type: 'Progressive Web App',
        year: '2021',
        location: 'Netlify',
        description:
          'Katalog direktori restoran di New York dilengkapi peta interaktif, filter wilayah dan kategori masakan, serta halaman detail ulasan pengunjung.',
        url: 'https://pwa-restoapps.netlify.app/',
        stack: 'PWA · Service Worker · HTML/JS',
        image: SITE_MEDIA.portResto,
        imageAlt: 'Tangkapan layar aplikasi Restaurant Reviews dengan peta interaktif dan daftar restoran',
      },
    ],
    aboutSection: {
      kicker: 'Profil Trainer & Konsultan',
      title: 'Sardi Irfansyah',
      role: 'Professional AI & Data Trainer & Mentor · SME & Consultant · AI Engineer & Data Scientist',
      location: 'Jakarta, Indonesia',
      paragraphs: [
        'Trainer dan mentor berpengalaman dengan spesialisasi di bidang AI, Data Science, Data Analytics, dan Automation. Dipercaya sebagai trainer serta pengembang materi pelatihan untuk berbagai program di perusahaan dan instansi, seperti BNI, Kementerian Komunikasi dan Digital (KOMDIGI), Kementerian Perdagangan (KEMENDAG), PLN, SKK Migas, Hacktiv8 Indonesia, Berlian Sistem Informasi, Angkasa Pura II, Shell, Asuransi Jiwa Syariah Al Amin, hingga BINUS University.',
        'Selain aktif sebagai trainer dan konsultan, ia juga membuka sesi private 1-on-1 serta menyediakan jasa pengembangan proyek di bidang AI, Data Science, dan Automation—termasuk pembuatan website atau aplikasi yang disesuaikan dengan kebutuhan klien.',
        'Memiliki berbagai sertifikasi keahlian profesional di bidang Artificial Intelligence, Machine Learning, Data Science, dan Data Analytics yang diterbitkan oleh Pearson VUE, Google, dan IBM.',
      ],
      expertiseLabel: 'Bidang Keahlian Utama',
      expertiseList: [
        'Generative AI & Prompt Engineering',
        'Agentic AI & AI Agent Architecture',
        'Workflow Automation (n8n, Make, Python)',
        'Data Science & Machine Learning',
        'Data Analytics & Business Intelligence',
        'Data Engineering & Cloud (GCP / IBM)',
      ],
      credentialsLabel: 'Peran & Ekosistem',
      credentials: [
        'Professional AI & Data Trainer & Mentor',
        'Subject Matter Expert (SME) & Consultant',
        'AI Engineer & Data Scientist',
        'Google Cloud & IBM Cloud Ecosystem',
      ],
      certificatesCta: 'Lihat Sertifikasi',
      linkedinCta: 'Profil LinkedIn',
      githubCta: 'Repositori GitHub',
      portraitAlt: 'Potret profesional Sardi Irfansyah, trainer profesional, SME, dan konsultan AI, Data Science, Analytics & Engineering di Jakarta',
    },
    faqSection: {
      kicker: 'Pertanyaan Umum',
      title: 'Informasi penting sebelum merencanakan pelatihan.',
      subtitle:
        'Jawaban ringkas seputar kustomisasi silabus, durasi realistis, level peserta, hingga proses pengajuan proposal.',
      items: [
        {
          question: 'Apakah materi corporate training bisa disesuaikan dengan kebutuhan perusahaan?',
          answer:
            'Ya. Setiap silabus dirancang setelah sesi Training Needs Analysis (TNA) bersama tim HRD, L&D, atau pimpinan departemen agar studi kasus, dataset latihan, dan tools relevan dengan proses bisnis perusahaan Anda.',
        },
        {
          question: 'Apakah tersedia kelas untuk tim non-teknis maupun tim IT/teknis?',
          answer:
            'Tersedia dua jalur: jalur bisnis (No-Code / Low-Code) untuk eksekutif, operasional, HR, finance, dan marketing; serta jalur teknis (Coding) dengan praktik langsung dan arsitektur untuk engineer, analyst, dan tim data.',
        },
        {
          question: 'Bagaimana penentuan durasi dan jadwal corporate training?',
          answer:
            'Durasi bersifat fleksibel (rata-rata 6 jam efektif per hari) menyesuaikan kedalaman materi, level peserta, serta kebutuhan praktik dan capstone project. Tersedia opsi executive training, jadwal modular bertahap (2–3 sesi per minggu), kelas private 1-on-1 / grup kecil, hingga intensive bootcamp—baik on-site maupun live online.',
        },
        {
          question: 'Apa perbedaan pelatihan AI generatif biasa dengan Agentic AI dan Automation?',
          answer:
            'AI generatif fokus pada bantuan prompt dan tata kelola konten. Automation menghubungkan aplikasi secara terstruktur berdasarkan aturan. Agentic AI dan AI Agent menggabungkan penalaran model AI dengan akses ke tools, dokumen internal (RAG), dan alur kerja agar sistem dapat merencanakan dan mengeksekusi tugas multi-langkah secara terkendali.',
        },
        {
          question: 'Berapa biaya in-house corporate training dan bagaimana cara meminta proposal?',
          answer:
            'Biaya menyesuaikan topik, level, jumlah peserta, durasi, serta kedalaman kustomisasi studi kasus. Hubungi melalui formulir konsultasi di halaman ini, WhatsApp, atau email untuk mendapatkan draf silabus dan penawaran resmi.',
        },
      ],
    },
    contactSection: {
      kicker: 'Mulai Diskusi',
      title: 'Rancang program pelatihan AI & data untuk tim atau sesi private.',
      subtitle:
        'Ceritakan kebutuhan pelatihan corporate maupun private 1-on-1, level peserta, jumlah orang, dan target jadwal. Anda akan menerima draf rekomendasi silabus serta estimasi pelaksanaan.',
      directLabel: 'Kontak Langsung',
      locationValue: 'Jakarta, Indonesia (melayani on-site seluruh Indonesia, live online & private)',
      formTitle: 'Formulir Permintaan Proposal / Silabus',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Budi Santoso',
      companyLabel: 'Perusahaan / Organisasi (atau Individu)',
      companyPlaceholder: 'Contoh: PT Maju Bersama / Pribadi',
      emailLabel: 'Email',
      emailPlaceholder: 'budi@perusahaan.co.id',
      programLabel: 'Topik Pelatihan Utama',
      programPlaceholder: 'Pilih topik pelatihan',
      formatLabel: 'Format Pelaksanaan',
      formats: ['In-House On-Site', 'Live Online', 'Hybrid', 'Private / 1-on-1'],
      participantsLabel: 'Estimasi Jumlah Peserta',
      participantsOptions: ['1–3 orang (Private)', '4–9 orang (Grup Kecil)', '10–20 orang', '21–35 orang', '36–50 orang', 'Lebih dari 50 orang'],
      notesLabel: 'Catatan Kebutuhan & Target Jadwal',
      notesPlaceholder: 'Ceritakan level peserta (dasar/menengah/lanjutan), opsi intensif atau bertahap, serta tantangan bisnis...',
      submitLabel: 'Siapkan Permintaan Konsultasi',
      validationError: 'Mohon lengkapi nama, perusahaan/individu, email, dan topik pelatihan.',
      emailError: 'Format email belum valid. Mohon periksa kembali.',
      successTitle: 'Ringkasan permintaan siap dikirim.',
      successBody: 'Pilih kanal di bawah ini untuk langsung mengirim detail kebutuhan Anda melalui WhatsApp atau Email.',
      sendWhatsApp: 'Kirim via WhatsApp',
      sendEmail: 'Kirim via Email',
      copySummary: 'Salin Ringkasan',
      copiedLabel: 'Tersalin',
      resetForm: 'Ubah Detail',
    },
    footer: {
      tagline: 'Corporate Training AI, Agentic AI, Automation, Data Science, Analytics & Engineering.',
      navHeading: 'Navigasi',
      contactHeading: 'Hubungi',
      copyright: 'Hak cipta dilindungi.',
      switchLangLabel: 'English',
    },
  },
  en: {
    nav: {
      program: 'Programs',
      methodology: 'Methodology',
      portfolio: 'Portfolio',
      about: 'About',
      faq: 'FAQ',
      cta: 'Book Consultation',
    },
    hero: {
      locationLine: 'Jakarta, Indonesia · In-House, Private & Live Online Training',
      headline: 'Corporate training in AI, Agentic AI, and Data built for real workflows.',
      subheadline:
        'Providing comprehensive training programs and project consulting across Artificial Intelligence, AI Agents, Automation, Data Science, Data Analytics, and Data Engineering—suited for state-owned enterprises (SOEs), ministries, and private companies across various sectors.',
      primaryCta: 'Schedule Consultation',
      secondaryCta: 'Explore Programs',
      imageAlt: 'Corporate AI, Agentic AI, and Data strategy training session in a modern Jakarta boardroom with Sardi Irfansyah',
      highlights: [
        { value: 'Flexible Duration', label: 'Tailored to curriculum depth, participant level, and capstone project scope' },
        { value: '12 Core Programs', label: 'AI, Agentic AI, Automation, Deep Learning, Data Science, Time Series, Data Analytics & BI (Power BI, Looker Studio, Tableau, Apache Superset, Apache Doris) & Data Engineering' },
        { value: '2 Tracks', label: 'No-Code / Low-Code for business teams and Coding for technical teams' },
        { value: 'In-House & Private', label: 'Available for corporate training, private 1-on-1, small groups, on-site, and live online' },
      ],
    },
    programsSection: {
      kicker: 'Training Programs',
      title: 'Comprehensive curricula built around industry demand.',
      subtitle:
        'Each syllabus reflects real corporate skill requirements with flexible durations—from focused executive training and weekly modular sessions to intensive capstone bootcamps.',
      filters: [
        { id: 'all', label: 'All Programs' },
        { id: 'ai-agentic-automation', label: 'AI, Agentic AI & Automation' },
        { id: 'data-science', label: 'Data Science' },
        { id: 'data-analytics-bi', label: 'Data Analytics & BI' },
        { id: 'data-engineering', label: 'Data Engineering' },
        { id: 'nlp-cv', label: 'NLP & Computer Vision' },
      ],
      viewSyllabus: 'View Syllabus',
      durationLabel: 'Est. Duration',
      levelLabel: 'Level',
      scheduleLabel: 'Delivery Schedule',
      formatLabel: 'Format',
      audienceLabel: 'Ideal Audience',
      toolsLabel: 'Ecosystem & Tools',
      outcomesLabel: 'Expected Outcomes',
      modulesLabel: 'Core Module Structure',
      requestProgram: 'Request This Program',
      closeLabel: 'Close',
    },
    programs: [
      {
        id: 'agentic-ai',
        index: '01.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progAgentic,
        imageAlt: 'Consultant workspace sketching Agentic AI and multi-agent architectures',
        title: 'AI Agents & Agentic AI Workflows',
        shortDesc:
          'Architect autonomous multi-agent systems with LangGraph, Agentic RAG, tool calling, MCP, and production evaluation with human-in-the-loop controls.',
        duration: '10 Working Days',
        hoursLabel: '60 Hours (6 effective hrs/day)',
        scheduleNote: '2-week intensive (6 effective hrs/day) or modular 2–3x/week (~4 weeks)',
        level: 'Advanced',
        audience: 'AI Engineers, Backend Developers, Solutions Architects, Tech Leads',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'LangGraph', 'MCP', 'Agentic RAG', 'Vector DB', 'RAGAS / LangSmith'],
        outcomes: [
          'Design agentic architecture patterns (ReAct, Router, Supervisor, Evaluator-Optimizer) matched to real operations.',
          'Integrate AI agents safely into internal APIs, databases, and enterprise docs using MCP.',
          'Build regression evaluation harnesses, guardrails, and token cost tracking before production release.',
        ],
        modules: [
          {
            title: 'Agentic AI Foundations & Design Patterns',
            detail: 'Static prompting vs ReAct loops, routing, parallelization, orchestrator-workers, and safe enterprise autonomy boundaries.',
          },
          {
            title: 'Tool Calling, Structured Outputs & MCP',
            detail: 'Strict JSON schemas via Pydantic, external API integration, Model Context Protocol (MCP), and short/long-term memory.',
          },
          {
            title: 'Multi-Agent Orchestration with LangGraph',
            detail: 'State, nodes, conditional edges, PostgreSQL checkpointing, retries, and Human-in-the-Loop (HITL) approval gates.',
          },
          {
            title: 'Agentic RAG & Enterprise Retrieval',
            detail: 'Query rewriting, Adaptive/Corrective RAG, hybrid vector and structured search, and retrieval faithfulness evaluation.',
          },
          {
            title: 'Evaluation, Guardrails & Production Ops',
            detail: 'Golden test datasets, RAGAS/LangSmith metrics, prompt injection defense, tracing, and token budgeting.',
          },
          {
            title: 'Capstone Enterprise Agent & Review',
            detail: 'Deliver an end-to-end multi-agent system (e.g., ticket triage or document research) with architecture defense.',
          },
        ],
      },
      {
        id: 'generative-ai',
        index: '02.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progGenAi,
        imageAlt: 'Executive corporate training on Generative AI, prompt engineering, and governance',
        title: 'Applied AI & Generative AI for Teams',
        shortDesc:
          'Increase cross-department productivity through structured prompt and context engineering, ROI-driven use-case mapping, and AI governance compliance.',
        duration: '2–3 Days',
        hoursLabel: '12–18 Hours (6 effective hrs/day)',
        scheduleNote: 'Intensive sessions (6 effective hrs/day) or flexible modular schedule',
        level: 'Beginner – Intermediate',
        audience: 'Executives, HR, Finance, Legal, Marketing, Sales, Operations',
        format: 'Executive Training & Capstone Project',
        tools: ['ChatGPT Enterprise', 'Gemini Workspace', 'Claude', 'RT-CCO Prompting', 'AI Governance'],
        outcomes: [
          'Build standardized prompt libraries for reporting, legal review, market research, and corporate communications.',
          'Draft an internal AI Usage Policy aligned with data privacy regulations (Indonesia UU PDP).',
          'Prioritize high-value AI use cases and a 90-day adoption roadmap per division.',
        ],
        modules: [
          {
            title: 'Enterprise Generative AI & Compliance',
            detail: 'LLM capabilities for business, UU PDP privacy principles, AI ethics guidelines, and safe data classification.',
          },
          {
            title: 'Business Context & Prompt Engineering',
            detail: 'RT-CCO framework, few-shot prompting, and chain-of-thought for long documents, contracts, and executive summaries.',
          },
          {
            title: 'Process Audit & ROI Use-Case Mapping',
            detail: 'Identifying repetitive division tasks, feasibility matrices, and industry case studies.',
          },
          {
            title: 'Cross-Department Applied Case Studies',
            detail: 'Hands-on exercises built from real SOPs, reports, hiring briefs, sales insights, and customer FAQs.',
          },
          {
            title: 'Capstone: AI Usage Policy & Adoption Roadmap',
            detail: 'Hallucination checks, internal usage policy drafting, and division adoption presentation.',
          },
        ],
      },
      {
        id: 'workflow-automation',
        index: '03.',
        category: 'ai-agentic-automation',
        image: SITE_MEDIA.progAutomation,
        imageAlt: 'Minimalist workspace illustrating connected automation workflows and API nodes',
        title: 'Workflow & Process Automation',
        shortDesc:
          'Automate end-to-end business operations with n8n, REST API/webhook integrations, AI document processing, and secure self-hosted deployment.',
        duration: '2–3 Days',
        hoursLabel: '12–18 Hours (6 effective hrs/day)',
        scheduleNote: 'Intensive sessions (6 effective hrs/day) or flexible modular schedule',
        level: 'Intermediate',
        audience: 'Operations, Admin, Finance Ops, Marketing Ops, IT Support',
        format: 'Executive Training & Capstone Project',
        tools: ['n8n', 'Make / Zapier', 'REST API & Webhook', 'Google Workspace', 'WhatsApp API', 'Python'],
        outcomes: [
          'Map operational bottlenecks delivering the fastest time and cost savings.',
          'Build 1–2 integrated automated workflows complete with basic error handling.',
          'Document clean credentials and maintenance SOPs for internal team ownership.',
        ],
        modules: [
          {
            title: 'Process Mapping & ROI Prioritization',
            detail: 'Auditing repetitive manual processes, task volume scoring, and automation priority matrix.',
          },
          {
            title: 'n8n Foundations & Self-Hosted Security',
            detail: 'Triggers, nodes, expressions, credential handling, and cloud vs on-premise deployment.',
          },
          {
            title: 'Business Ecosystem & API Integration',
            detail: 'Connecting Google Workspace/Microsoft 365, CRM, SQL databases, email, and WhatsApp Business API.',
          },
          {
            title: 'AI Nodes & Automated Document Processing',
            detail: 'Automated ticket triage, PDF/invoice extraction to structured tables, and internal SOP Q&A flows.',
          },
          {
            title: 'Error Handling, HITL & Capstone Workflow',
            detail: 'Retries, failure alerts, human approval checkpoints, handover docs, and live workflow demo.',
          },
        ],
      },
      {
        id: 'data-engineering',
        index: '04.',
        category: 'data-engineering',
        image: SITE_MEDIA.progDataEng,
        imageAlt: 'Data engineering team reviewing ETL/ELT pipelines and cloud warehouse architecture',
        title: 'Data Engineering & Modern Data Pipelines',
        shortDesc:
          'Build scalable enterprise data foundations covering advanced SQL, Python ingestion, dbt transformations, Apache Airflow orchestration, and cloud warehousing.',
        duration: '25 Working Days',
        hoursLabel: '150 Hours (6 effective hrs/day)',
        scheduleNote: '5-week bootcamp (6 effective hrs/day) or modular 3x/week (~9 weeks)',
        level: 'Intermediate – Advanced',
        audience: 'Data Engineers, Backend Engineers, DBAs, Analytics Engineers, BI Devs',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['SQL', 'Python', 'Git', 'dbt Core/Cloud', 'Apache Airflow', 'BigQuery / Cloud DW'],
        outcomes: [
          'Architect modern Data Warehouse / Lakehouse stacks ready for BI and AI.',
          'Deliver tested, documented, Git-managed ingest–transform–orchestrate pipelines.',
          'Apply production SLA monitoring, backfilling, cost optimization, and access controls.',
        ],
        modules: [
          {
            title: 'Modern Data Architecture & Advanced SQL',
            detail: 'OLTP vs OLAP, ETL vs ELT, Warehouse/Lakehouse concepts, CTEs, Window Functions, partitioning, and tuning.',
          },
          {
            title: 'Python Ingestion & Engineering Practices',
            detail: 'API/database ingestion, JSON/CSV/Parquet formats, structured logging, Git branching, and PR reviews.',
          },
          {
            title: 'Analytics Engineering with dbt',
            detail: 'Staging–intermediate–marts DAGs, Jinja/macros, incremental models, and Star Schema modeling.',
          },
          {
            title: 'Data Quality, Lineage & Governance',
            detail: 'Schema tests, custom assertions, automated lineage docs, and role-based access control.',
          },
          {
            title: 'Pipeline Orchestration with Apache Airflow',
            detail: 'Scheduler/executor architecture, Python DAGs, operators, XCom, retries, alerting, and historical backfills.',
          },
          {
            title: 'Cloud Warehouse & Capstone Pipeline',
            detail: 'BigQuery/Cloud DW implementation, compute cost tuning, and end-to-end production pipeline defense.',
          },
        ],
      },
      {
        id: 'data-science',
        index: '05.',
        category: 'data-science',
        additionalCategories: ['ai-agentic-automation'],
        image: SITE_MEDIA.progDataSci,
        imageAlt: 'Data scientists evaluating machine learning charts and Python notebooks on dual displays',
        title: 'Data Science & Applied Machine Learning',
        shortDesc:
          'Turn historical data into measurable predictions including churn modeling, demand forecasting, anomaly detection, prototype deployment, and MLOps basics.',
        duration: '25 Working Days',
        hoursLabel: '150 Hours (6 effective hrs/day)',
        scheduleNote: '5-week bootcamp (6 effective hrs/day) or modular 3x/week (~9 weeks)',
        level: 'Intermediate – Advanced',
        audience: 'Data Scientists, Senior Analysts, Quant Teams, R&D',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'TensorFlow', 'SHAP / Streamlit'],
        outcomes: [
          'Execute end-to-end data science lifecycles from framing to evaluation.',
          'Tie evaluation metrics and decision thresholds directly to business KPIs.',
          'Deploy an interactive model prototype with explainability for stakeholders.',
        ],
        modules: [
          {
            title: 'Problem Framing, Statistics & A/B Testing',
            detail: 'Mapping business questions to modeling targets, probability distributions, hypothesis testing, and experiments.',
          },
          {
            title: 'EDA & Applied Feature Engineering',
            detail: 'Missing values, outliers, categorical encoding, scaling, and behavioral/time-series features.',
          },
          {
            title: 'Supervised Learning for Business',
            detail: 'Regression, churn/credit/risk classification, Random Forest, XGBoost/LightGBM, and hyperparameter tuning.',
          },
          {
            title: 'Unsupervised Learning & Forecasting',
            detail: 'Customer segmentation clustering, transaction anomaly detection, and time-series demand forecasting.',
          },
          {
            title: 'Evaluation, Interpretability & MLOps Basics',
            detail: 'Cross-validation, precision/recall & ROC-AUC trade-offs, SHAP explainability, drift tracking, and API serving.',
          },
          {
            title: 'Prototype Deployment & Capstone Defense',
            detail: 'Interactive Streamlit/FastAPI demo app and executive business-impact presentation.',
          },
        ],
      },
      {
        id: 'data-analytics',
        index: '06.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progDataAnalytics,
        imageAlt: 'Business analyst presenting executive KPI dashboard trends to corporate managers',
        title: 'Data Analytics & Business Intelligence',
        shortDesc:
          'Accelerate data-driven decision-making with analytical SQL, Power Query, Star Schema modeling, DAX calculations, and executive BI dashboards.',
        duration: '15 Working Days',
        hoursLabel: '90 Hours (6 effective hrs/day)',
        scheduleNote: '3-week intensive (6 effective hrs/day) or modular 2–3x/week (~6 weeks)',
        level: 'Beginner – Intermediate',
        audience: 'Business Analysts, Finance, Commercial, HR Analytics, Managers',
        format: 'Executive Training & Capstone Project',
        tools: ['SQL', 'Power BI / Looker Studio', 'Power Query', 'DAX', 'Excel / Google Sheets'],
        outcomes: [
          'Clean and analyze multi-table business datasets accurately without bottlenecks.',
          'Build Star Schema semantic models and interactive KPI dashboards with role security.',
          'Present concise executive recommendations grounded in defensible metrics.',
        ],
        modules: [
          {
            title: 'Analytical Thinking & Business KPI Design',
            detail: 'Framing business questions, metric trees, avoiding vanity metrics, and executive reporting design.',
          },
          {
            title: 'Analytical SQL & Data Cleaning',
            detail: 'JOINs, aggregations, retention cohorts, and cleansing messy datasets using SQL and Power Query M.',
          },
          {
            title: 'Data Modeling & DAX Calculations',
            detail: 'Star Schema relationships, row vs filter context, Time Intelligence (YoY, MoM, YTD), and model tuning.',
          },
          {
            title: 'Dashboard Design & BI Governance',
            detail: 'Accurate chart selection, visual hierarchy, scheduled refreshes, and Row-Level Security (RLS).',
          },
          {
            title: 'Data Storytelling & Capstone Dashboard',
            detail: 'Presenting an executive dashboard based on realistic business data with clear action items.',
          },
        ],
      },
      {
        id: 'deep-learning-nlp-cv',
        index: '07.',
        category: 'ai-agentic-automation',
        additionalCategories: ['data-science', 'nlp-cv'],
        image: SITE_MEDIA.progDlNlpCv,
        imageAlt: 'Dual-monitor AI engineering workstation showing neural network diagrams, NLP attention heatmaps, and Computer Vision object detection',
        title: 'Deep Learning, NLP & Computer Vision',
        shortDesc:
          'Build deep learning models for unstructured text and imagery—from neural network foundations and NLP classification/NER to CNNs, object detection, and lightweight deployment.',
        duration: '20 Working Days',
        hoursLabel: '120 Hours (6 effective hrs/day)',
        scheduleNote: '4-week bootcamp (6 effective hrs/day) or modular 3x/week (~7 weeks)',
        level: 'Intermediate – Advanced',
        audience: 'AI Engineers, Data Scientists, ML Engineers, NLP / CV Developers, R&D Teams',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'TensorFlow / Keras', 'PyTorch', 'Hugging Face', 'OpenCV / YOLO', 'TFLite / ONNX'],
        outcomes: [
          'Design and train deep learning architectures (MLP, CNN, RNN/LSTM, Transformers) for unstructured data.',
          'Deliver production-ready NLP pipelines including sentiment classification and Named Entity Recognition (NER).',
          'Build Computer Vision classifiers and object detectors optimized for deployment with TFLite or ONNX quantization.',
        ],
        modules: [
          {
            title: 'Deep Learning Foundations & Optimization',
            detail: 'Backpropagation, activations, regularization, learning-rate schedules, and transfer learning workflows.',
          },
          {
            title: 'Applied Natural Language Processing (NLP)',
            detail: 'Text preprocessing, word embeddings, LSTM/GRU sequence modeling, sentiment analysis, and Named Entity Recognition (NER).',
          },
          {
            title: 'Transformers & Language Fine-Tuning',
            detail: 'Self-attention mechanisms, Hugging Face Transformers, domain fine-tuning, and F1/precision-recall evaluation.',
          },
          {
            title: 'Computer Vision & CNN Architectures',
            detail: 'Image augmentation, modern backbones (ResNet/EfficientNet/DenseNet), Grad-CAM explainability, and industrial/medical imaging.',
          },
          {
            title: 'Object Detection & Edge Model Optimization',
            detail: 'Bounding boxes and YOLO object detection, mAP/IoU metrics, and TFLite quantization or ONNX conversion.',
          },
          {
            title: 'Capstone End-to-End NLP / CV Application',
            detail: 'Ship an interactive model demo (Streamlit/FastAPI) with benchmarked evaluation and architecture defense.',
          },
        ],
      },
      {
        id: 'time-series-forecasting',
        index: '08.',
        category: 'data-science',
        additionalCategories: ['ai-agentic-automation'],
        image: SITE_MEDIA.progTimeSeries,
        imageAlt: 'Ultrawide analytics monitor displaying a Time Series Forecasting dashboard comparing SARIMA, SARIMAX, XGBoost, Prophet, and LSTM models',
        title: 'Time Series Forecasting & Predictive Analytics',
        shortDesc:
          'Master end-to-end time series forecasting using AR, MA, SARIMA, SARIMAX, tree-based models (XGBoost/LightGBM), Prophet, and LSTM deep learning.',
        duration: '10 Working Days',
        hoursLabel: '60 Hours (6 effective hrs/day)',
        scheduleNote: '2-week intensive (6 effective hrs/day) or modular 2–3x/week (~4 weeks)',
        level: 'Intermediate – Advanced',
        audience: 'Data Scientists, Demand Planners, Supply Chain Analysts, Finance & Risk Teams',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Python', 'Statsmodels', 'Prophet', 'XGBoost / LightGBM', 'TensorFlow (LSTM)', 'Time Series CV'],
        outcomes: [
          'Diagnose trend, seasonality, stationarity, and autocorrelation (ACF/PACF) across real business time series.',
          'Benchmark classical statistical models (AR, MA, SARIMA, SARIMAX) against modern ML and deep learning (Tree, Prophet, LSTM).',
          'Run leak-free multi-horizon backtesting aligned with business KPIs (MAE, RMSE, MAPE/sMAPE).',
        ],
        modules: [
          {
            title: 'Time Series Exploration & Stationarity',
            detail: 'Trend/seasonality/residual decomposition, ADF tests, differencing, Box-Cox transforms, and ACF/PACF diagnostics.',
          },
          {
            title: 'Classical Models: AR, MA & ARIMA',
            detail: 'Autoregressive (AR) and Moving Average (MA) modeling, order selection (p, d, q), residual checks, and baseline forecasts.',
          },
          {
            title: 'Seasonality & Exogenous Drivers: SARIMA & SARIMAX',
            detail: 'Seasonal modeling (SARIMA), adding promotions/holidays/pricing regressors (SARIMAX), and confidence intervals.',
          },
          {
            title: 'Modern Forecasting: Prophet & Tree-Based Models',
            detail: 'Additive/multiplicative components and holidays in Prophet, plus lag/rolling feature engineering for XGBoost & LightGBM.',
          },
          {
            title: 'Deep Learning for Time Series: LSTM',
            detail: 'Sliding-window sequence framing, univariate/multivariate LSTM architectures, regularization, and target scaling.',
          },
          {
            title: 'Backtesting, Evaluation & Capstone Forecast',
            detail: 'Walk-forward validation, cross-model comparison (SARIMAX vs Tree vs Prophet vs LSTM), and executive forecast delivery.',
          },
        ],
      },
      {
        id: 'looker-studio-dashboard',
        index: '09.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progLookerStudio,
        imageAlt: 'Modern monitor displaying an interactive Looker Studio (Data Studio) BI dashboard with KPI scorecards, filters, and monthly sales trends',
        title: 'Building Dashboards with Looker Data Studio',
        shortDesc:
          'Dedicated specialist training focused on Looker Studio for cloud-based interactive dashboards—connecting Google Sheets, CSV, and BigQuery with dynamic filters and calculated fields.',
        duration: '1 Day',
        hoursLabel: '6 Hours (6 effective hrs/day)',
        scheduleNote: '1-day intensive (6 effective hrs/day) or 2 modular 3-hour sessions',
        level: 'Beginner – Intermediate',
        audience: 'Business Analysts, Marketing Ops, Finance, Sales, HR Analytics, Non-Technical Teams',
        format: 'Executive Training & Capstone Project',
        tools: ['Looker Studio', 'Google Sheets', 'BigQuery', 'SQL', 'Calculated Fields', 'Data Blending'],
        outcomes: [
          'Connect and blend multiple cloud data sources into one clean, structured Looker Studio report.',
          'Build KPI scorecards, dynamic date/region filters, geo maps, and accurate calculated fields.',
          'Share and govern dashboard access securely for recurring executive reporting.',
        ],
        modules: [
          {
            title: 'Data Connectors & Source Preparation',
            detail: 'Integrating Google Sheets, CSV/Excel, Google Analytics, and SQL/BigQuery with clean field schemas.',
          },
          {
            title: 'Calculated Fields, Parameters & Data Blending',
            detail: 'Custom business metrics (ratios, growth, conversion), interactive parameters, and multi-source blending.',
          },
          {
            title: 'Interactive Visualizations & Dynamic Filters',
            detail: 'Bar/stacked charts, daily-weekly-monthly trends, donut charts, geo maps, drill-downs, and cross-filtering.',
          },
          {
            title: 'Executive Layout & Dashboard Storytelling',
            detail: 'KPI card hierarchy, cohesive styling, multi-page navigation, and mobile-friendly layouts.',
          },
          {
            title: 'Capstone: Looker Studio Business Dashboard',
            detail: 'Build and publish an end-to-end Looker Studio dashboard grounded in realistic sales or ops data.',
          },
        ],
      },
      {
        id: 'tableau-dashboard',
        index: '10.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progTableau,
        imageAlt: 'Laptop and monitor displaying an executive Tableau Dashboard with geographic sales map, dual-axis revenue vs profit chart, and segment breakdown',
        title: 'Building Dashboards with Tableau (Tableau Dashboard)',
        shortDesc:
          'Focused training on building interactive Tableau Dashboards—covering data connections, Calculated Fields & LOD Expressions, dynamic parameters, and executive data storytelling.',
        duration: '2 Days',
        hoursLabel: '12 Hours (6 effective hrs/day)',
        scheduleNote: '2-day intensive (6 effective hrs/day) or flexible modular schedule',
        level: 'Beginner – Intermediate',
        audience: 'Data Analysts, BI Specialists, Finance, Commercial, Operations, Managers',
        format: 'Executive Training & Capstone Project',
        tools: ['Tableau Desktop', 'Tableau Public', 'LOD Expressions', 'Calculated Fields', 'SQL', 'Tableau Prep'],
        outcomes: [
          'Connect, relate, and prepare multi-table business datasets cleanly in Tableau Desktop and Prep.',
          'Create advanced metrics using Table Calculations, Calculated Fields, Parameters, and core LOD Expressions.',
          'Deliver fast, interactive Tableau Dashboards ready for executive reviews and ongoing decisions.',
        ],
        modules: [
          {
            title: 'Data Connections, Joins & Relationships',
            detail: 'Connecting spreadsheets/databases, joins vs relationships vs blending, and initial Data Source prep.',
          },
          {
            title: 'Visual Analytics & Business Charts',
            detail: 'Dual-axis and combo charts, geographic maps, heat maps, treemaps, and chart selection best practices.',
          },
          {
            title: 'Calculated Fields, Parameters & Core LOD',
            detail: 'Logic/date formulas, dynamic what-if parameters, and FIXED/INCLUDE/EXCLUDE Level of Detail expressions.',
          },
          {
            title: 'Interactive Design & Dashboard Actions',
            detail: 'Layout containers, global filters, highlight/URL/parameter actions, and dashboard performance tuning.',
          },
          {
            title: 'Capstone: Executive Tableau Dashboard',
            detail: 'Publish an interactive Tableau Dashboard based on business data with actionable recommendations.',
          },
        ],
      },
      {
        id: 'apache-superset-dashboard',
        index: '11.',
        category: 'data-analytics-bi',
        image: SITE_MEDIA.progApacheSuperset,
        imageAlt: 'Ultrawide monitor on a minimalist office desk displaying Apache Superset SQL Lab, Prophet time series forecast chart, and RBAC permissions table',
        title: 'Building Dashboards with Apache Superset',
        shortDesc:
          'Hands-on training on open-source BI with Apache Superset—covering advanced SQL Lab analysis, database & data warehouse connections, One Big Table modeling, Prophet forecasting, and RBAC governance.',
        duration: '2 Days',
        hoursLabel: '12 Hours (6 effective hrs/day)',
        scheduleNote: '2-day intensive (6 effective hrs/day) or flexible modular schedule',
        level: 'Intermediate',
        audience: 'Data Analysts, BI Engineers, Analytics Engineers, IT & Data Teams, Managers',
        format: 'Executive Training & Capstone Project',
        tools: ['Apache Superset', 'SQL Lab', 'Prophet', 'One Big Table (OBT)', 'Data Warehouse', 'RBAC Security'],
        outcomes: [
          'Perform advanced data analysis in SQL Lab and connect Superset to multiple databases and data warehouses.',
          'Design a One Big Table (OBT), build interactive dashboards, and configure time series forecasting with Prophet.',
          'Manage user roles, data security, and access permissions (RBAC) across enterprise teams.',
        ],
        modules: [
          {
            title: 'Advanced Data Analysis with SQL Lab',
            detail: 'Multi-table exploration, advanced SQL queries, parameterized templates, and saving virtual datasets for reporting.',
          },
          {
            title: 'Database & Data Warehouse Connectivity',
            detail: 'Connecting Superset with PostgreSQL, MySQL, BigQuery, Apache Doris, and modern enterprise data warehouses.',
          },
          {
            title: 'One Big Table & Interactive Dashboards',
            detail: 'Modeling analytics-ready One Big Tables (OBT), charts, dynamic filters, drill-downs, and executive dashboard layouts.',
          },
          {
            title: 'Time Series Forecasting with Prophet',
            detail: 'Running native time series forecasting in Superset using Prophet with confidence intervals and trend interpretation.',
          },
          {
            title: 'Roles, Security & Access Permissions',
            detail: 'Configuring Role-Based Access Control (RBAC), Row-Level Security (RLS), and granular dataset permissions for different user groups.',
          },
        ],
      },
      {
        id: 'apache-doris-analytics',
        index: '12.',
        category: 'data-analytics-bi',
        additionalCategories: ['data-engineering'],
        image: SITE_MEDIA.progApacheDoris,
        imageAlt: 'Dual-monitor workstation displaying Apache Doris distributed analytical database architecture, query execution profile, and inverted index full-text search',
        title: 'Advanced Data Analytics with Apache Doris',
        shortDesc:
          'Deep-dive training on Apache Doris distributed analytical database—covering architecture, table modeling, partitioning & bucketing, advanced SQL & AI Functions, query optimization, JSON/full-text search, Python UDFs, and Data Catalog integration.',
        duration: '3 Days',
        hoursLabel: '18 Hours (6 effective hrs/day)',
        scheduleNote: '3-day intensive (6 effective hrs/day) or flexible modular schedule',
        level: 'Intermediate – Advanced',
        audience: 'Data Engineers, Analytics Engineers, Data Analysts, BI Architects, Database Engineers',
        format: 'Intensive Bootcamp & Capstone Project',
        tools: ['Apache Doris', 'Advanced SQL', 'AI Functions', 'Inverted Index', 'Python UDF', 'Data Catalog'],
        outcomes: [
          'Understand Apache Doris distributed architecture and design efficient table models, partitioning, and bucketing strategies.',
          'Execute advanced SQL analytics, AI Functions, execution plan/profile tuning, and fast full-text search over JSON/ARRAY data.',
          'Build Python UDFs and unify cross-source external analytics through Data Catalog integration.',
        ],
        modules: [
          {
            title: 'Apache Doris Fundamentals & Architecture',
            detail: 'Core concepts, FE/BE components, columnar storage flow, and real-time distributed analytical database patterns.',
          },
          {
            title: 'Table Design & Data Modeling',
            detail: 'Designing Duplicate Key, Unique Key, and Aggregate Key table models tailored to diverse business and analytical workloads.',
          },
          {
            title: 'Partitioning & Bucketing',
            detail: 'Optimizing data management, storage distribution, and partition pruning for high-efficiency analytical queries.',
          },
          {
            title: 'Advanced SQL Analytics & AI Functions',
            detail: 'Hands-on aggregation, filtering, JOINs, multi-dimensional aggregation, window/analytical functions, subqueries, CTEs, custom functions, and AI Functions.',
          },
          {
            title: 'Query Performance Analysis & Optimization',
            detail: 'Reading execution plans and query profiles, identifying bottlenecks, and applying query tuning techniques.',
          },
          {
            title: 'Semi-Structured Data & Full-Text Search',
            detail: 'Working with JSON and ARRAY types alongside high-speed search powered by Inverted Indexes and Full-Text Search Operators.',
          },
          {
            title: 'Python Integration & User-Defined Functions (UDF)',
            detail: 'Integrating Python to develop custom analytical UDFs that extend native data processing capabilities.',
          },
          {
            title: 'Data Integration with Data Catalog',
            detail: 'Connecting Apache Doris to external data sources via Data Catalog for unified cross-source analytics.',
          },
        ],
      },
    ],
    methodologySection: {
      kicker: 'Training Methodology',
      title: 'Built around real operations, never generic slide decks.',
      subtitle:
        'A focused four-stage process ensures duration and curriculum scope stay aligned with business goals and measurable execution.',
      steps: [
        {
          index: '01.',
          title: 'Training Needs Analysis',
          description:
            'Discovery alignment with HR, L&D, or department leads to clarify business goals, participant levels, duration, and existing tools.',
        },
        {
          index: '02.',
          title: 'Syllabus & Dataset Customization',
          description:
            'Modules, exercises, and case studies tailored to your industry—banking, manufacturing, retail, logistics, or services.',
        },
        {
          index: '03.',
          title: 'Training & Hands-on Lab',
          description:
            'Practice-heavy sessions where participants build tangible outputs all the way through a capstone project.',
        },
        {
          index: '04.',
          title: 'Evaluation & Action Plan',
          description:
            'Pre/post assessments, code or output reviews, and clear 30–90 day adoption recommendations post-training.',
        },
      ],
      tracksTitle: 'Two Learning Tracks',
      tracksSubtitle: 'Choose the delivery depth matched to your team composition.',
      tracks: [
        {
          name: 'Business Track (No-Code / Low-Code)',
          audience: 'Management, HR, Finance, Sales, Marketing, Operations',
          focus: 'AI literacy, UU PDP governance, no-code/low-code automation, KPI analytics',
          approach: 'No-code / low-code workflows driven by work templates and team cases',
          output: 'Prompt libraries, AI policy, automation maps, team dashboards',
        },
        {
          name: 'Technical Track (Coding)',
          audience: 'Software Engineers, Data Analysts, Data Engineers, IT Teams',
          focus: 'Agentic AI, LangGraph, RAG, Python, SQL, dbt, Airflow, APIs',
          approach: 'Intensive hands-on coding labs, architecture reviews, deployment practice',
          output: 'AI Agent systems, integrated workflows, data pipelines & ML models',
        },
      ],
      trackLabels: {
        audience: 'Target Audience',
        focus: 'Core Focus',
        approach: 'Approach',
        output: 'Key Deliverable',
      },
    },
    portfolioSection: {
      kicker: 'Portfolio & Projects',
      title: 'Selected projects across AI, Data, Web, and AR.',
      subtitle:
        'Concise summaries of each built project linked directly to its live demo or GitHub repository.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'ai-data', label: 'AI & Data Science' },
        { id: 'data-analytics-bi', label: 'Data Analytics & BI' },
        { id: 'nlp-cv', label: 'NLP & Computer Vision' },
        { id: 'web-ar', label: 'Web & AR' },
      ],
      visitLabel: 'View Project',
      videoLabel: 'YouTube',
      playVideoLabel: 'Play demo video',
      stackLabel: 'Skills / Tools',
    },
    projects: [
      {
        id: 'telco-intelligence',
        category: 'ai-data',
        additionalCategories: ['data-analytics-bi'],
        title: 'Telco Intelligence System',
        type: 'Full-Stack Data Science & AI',
        year: '2025',
        location: 'GitHub · YouTube',
        description:
          'End-to-end Data Science & AI solution for telecommunications that helps reduce churn and optimize operations. Features an AI-powered dashboard and agent for instant insights and visualizations without technical expertise, plus an AI chatbot that improves customer experience and reduces support workload.',
        url: 'https://github.com/Sardiirfan27/full_stack_data_science_ai',
        stack: 'Generative AI/LLM, RAG (Gemini API, ChromaDB), ETL, PostgreSQL, BigQuery, Airflow, XGBoost, MLflow, Bayesian Optimization, Docker, FastAPI, Streamlit, Redis, Scikit-learn, SHAP',
        image: SITE_MEDIA.portTelco,
        imageAlt: 'Demo video of Telco Intelligence System showcasing customer churn dashboard, prediction tools, and telecom AI chatbot',
        youtubeId: 'FD1qKWHBNN8',
        youtubeUrl: 'https://youtu.be/FD1qKWHBNN8',
      },
      {
        id: 'mars-recommender',
        category: 'ai-data',
        additionalCategories: ['nlp-cv'],
        title: 'MARS (Multimodal Furniture Recommender)',
        type: 'Multimodal AI Application',
        year: '2025',
        location: 'GitHub · YouTube',
        description:
          'AI-powered application helping users discover furniture matching their personal preferences—color, materials, style, and more. Combines text processing, image analysis, and multimodal embeddings to understand user intent with greater contextual depth than traditional recommenders.',
        url: 'https://github.com/Sardiirfan27/MARS',
        stack: 'GCP, Vertex AI, Pinecone, Generative AI, LLM, Prompting, LangChain, HTML, CSS, FastAPI',
        image: SITE_MEDIA.portMars,
        imageAlt: 'Demo video of MARS Multimodal AI-Powered Furniture Recommender System with text search, image upload, and AI chatbot',
        youtubeId: 'WjVX-1Qbzrw',
        youtubeUrl: 'https://youtu.be/WjVX-1Qbzrw',
      },
      {
        id: 'travel-agent-chatbot',
        category: 'ai-data',
        title: 'AI-Powered Travel Agent Chatbot',
        type: 'AI Automation & Chatbot',
        year: '2026',
        location: 'Make · YouTube',
        description:
          'AI chatbot automated with Make that answers inquiries about Umrah packages, registration procedures, and general services while automatically extracting and storing customer data in a database or Google Sheets—reducing manual work by up to 90% faster.',
        url: 'https://youtu.be/1NWGxa49wpI',
        stack: 'Make.com, Google Sheets API, Google Drive API, Gemini, Prompt Engineering',
        image: SITE_MEDIA.portTravelChatbot,
        imageAlt: 'Demo video of AI-Powered Travel Agent Chatbot integrated with Make automation and Google Sheets for Umrah inquiries',
        youtubeId: '1NWGxa49wpI',
        youtubeUrl: 'https://youtu.be/1NWGxa49wpI',
      },
      {
        id: 'powerbi-sales-dashboard',
        category: 'data-analytics-bi',
        additionalCategories: ['ai-data'],
        title: 'Power BI: Sales Dashboard',
        type: 'Business Intelligence Dashboard',
        year: '2025',
        location: 'Power BI · YouTube',
        description:
          'Interactive Power BI dashboard powered by DAX with bar and stacked bar charts, maps, decomposition trees, dynamic titles, and KPI cards—helping teams track sales trends, compare regional and shipping performance, and accelerate data-driven business decisions.',
        url: 'https://youtu.be/rVjrxNV_qKc',
        stack: 'Power BI · DAX · Data Visualization',
        image: SITE_MEDIA.portPowerBiSales,
        imageAlt: 'Demo video of Power BI Sales Dashboard featuring stacked bar charts, interactive filters, and regional shipping analysis',
        youtubeId: 'rVjrxNV_qKc',
        youtubeUrl: 'https://youtu.be/rVjrxNV_qKc',
      },
      {
        id: 'ainoid-edtech',
        category: 'ai-data',
        additionalCategories: ['web-ar'],
        title: 'AI-NOID – EdTech & IT Solutions Platform',
        type: 'Web Platform & AI Chatbot',
        year: '2026',
        location: 'Web · YouTube',
        description:
          'Integrated EdTech and IT solutions platform featuring bootcamps, corporate training, online courses, and a Learning Management System (LMS). Equipped with an AI-powered chatbot to assist visitors with inquiries and provide information about training programs and services.',
        url: 'https://youtu.be/Iz3Y8ZOnoOo',
        stack: 'Web Development, React, Firebase, Gemini, LMS, AI Chatbot',
        image: SITE_MEDIA.portAinoidEdtech,
        imageAlt: 'Demo video of AI-NOID EdTech and IT Solutions platform showing homepage and interactive AI assistant chatbot',
        youtubeId: 'Iz3Y8ZOnoOo',
        youtubeUrl: 'https://youtu.be/Iz3Y8ZOnoOo',
      },
      {
        id: 'gemini-election',
        category: 'ai-data',
        additionalCategories: ['nlp-cv'],
        title: 'Election Analyzer (Google Gemini LLM)',
        type: 'Multimodal LLM & Analytics',
        year: '2024',
        location: 'Streamlit · YouTube',
        description:
          'Application built with LLM (Google Gemini API) to automate election result analysis from KPU website images, analyze voting data by region, and generate dynamic charts uncovering voting trends. Integrates with a database for efficient entry and generates news article drafts.',
        url: 'https://youtu.be/ze0rZ-sj_ZU',
        stack: 'Python, Generative AI, LLM, Prompting, Google Gemini API, Streamlit App',
        image: SITE_MEDIA.portGeminiElection,
        imageAlt: 'Demo video of Election Analyzer powered by Google Gemini LLM and Streamlit for KPU election data extraction and visualization',
        youtubeId: 'ze0rZ-sj_ZU',
        youtubeUrl: 'https://youtu.be/ze0rZ-sj_ZU',
      },
      {
        id: 'disaster-tweets-nlp',
        category: 'nlp-cv',
        additionalCategories: ['ai-data'],
        title: 'Disaster Tweets Prediction & Location (NLP)',
        type: 'NLP & Disaster Intelligence',
        year: '2024',
        location: 'Kaggle · GitHub',
        description:
          'Detects and analyzes disaster-related tweets (such as wildfires and other emergencies) to swiftly identify affected locations—supporting disaster management agencies and humanitarian organizations in targeting aid distribution.',
        url: 'https://github.com/Sardiirfan27/nlp_disaster_tflite',
        stack: 'NLP, TensorFlow, TFLite with Quantization, LSTM, GRU, Named Entity Recognition, Streamlit App',
        image: SITE_MEDIA.portDisasterNlp,
        imageAlt: 'Illustration of disaster tweet detection and location mapping dashboard powered by NLP and Named Entity Recognition',
      },
      {
        id: 'pneumonia-cnn',
        category: 'nlp-cv',
        additionalCategories: ['ai-data'],
        title: 'Pneumonia Detection with CNN (Acc 97% · Recall 98%)',
        type: 'Computer Vision & Healthcare AI',
        year: '2024',
        location: 'Kaggle · GitHub',
        description:
          'Chest X-ray classification model trained on a Kaggle dataset using TensorFlow, Keras, and Scikit-learn. Combines Convolutional Neural Networks (CNN), data augmentation, and transfer learning to achieve 97% accuracy and 98% recall.',
        url: 'https://github.com/Sardiirfan27/pneumonia-detection-project-irfan',
        stack: 'Computer Vision, TensorFlow, TFLite, Plotly, CNN, Transfer Learning, Streamlit App',
        image: SITE_MEDIA.portPneumoniaCnn,
        imageAlt: 'Illustration of a Computer Vision pneumonia detection app showing chest X-ray, Grad-CAM heatmap, 97% accuracy, and 98% recall',
      },
      {
        id: 'movie-recommendation',
        category: 'ai-data',
        title: 'Movie Recommendation System',
        type: 'Recommender System',
        year: '2024',
        location: 'Google Colab · TMDB API',
        description:
          'Movie recommendation system combining Content-Based Filtering, Demographic Filtering, and Collaborative Filtering. Augments Kaggle data with TMDB API records using parallel processing (multiprocessing and ThreadPoolExecutor) to accelerate data ingestion.',
        url: '',
        stack: 'SVD (Singular Value Decomposition), Deep Learning (Neural Networks), Parallel Processing, API',
        image: SITE_MEDIA.portMovieRecsys,
        imageAlt: 'Illustration of a movie recommendation system featuring SVD latent factors and collaborative filtering similarity matrix',
      },
      {
        id: 'looker-superstore',
        category: 'data-analytics-bi',
        additionalCategories: ['ai-data'],
        title: 'Superstore Dashboard (Looker Studio)',
        type: 'Business Intelligence Dashboard',
        year: '2023',
        location: 'Looker Studio · YouTube',
        description:
          'Interactive Looker Studio dashboard presenting sales insights through bar charts, pie charts, geographic profit maps, and dynamic line charts with daily, weekly, and monthly filters to enhance data exploration and analysis.',
        url: 'https://www.youtube.com/watch?v=n6PXAPfuOOc',
        stack: 'Looker Studio · Data Visualization',
        image: SITE_MEDIA.portLookerSuperstore,
        imageAlt: 'Demo video of Superstore Dashboard built in Looker Studio featuring sales trend lines, pie charts, profit maps, and dynamic filters',
        youtubeId: 'n6PXAPfuOOc',
        youtubeUrl: 'https://www.youtube.com/watch?v=n6PXAPfuOOc',
      },
      {
        id: 'ai-noid',
        category: 'ai-data',
        title: 'AI-NOID Chatbot',
        type: 'Multimodal AI Chatbot',
        year: '2024',
        location: 'Streamlit',
        description:
          'Multimodal chatbot powered by Google Gemini Pro that accepts both text prompts and image uploads to explain photos and answer follow-up questions.',
        url: 'https://ai-noid.streamlit.app/',
        stack: 'Generative AI, Prompt Engineering, Gemini API, Streamlit App',
        image: SITE_MEDIA.portAiNoid,
        imageAlt: 'Screenshot of AI-NOID Chatbot powered by Gemini Pro analyzing an uploaded food photo',
      },
      {
        id: 'data-ml-ai',
        category: 'ai-data',
        title: 'Data, ML & AI Repository',
        type: 'Open Learning Repository',
        year: '2023',
        location: 'GitHub',
        description:
          'Curated open-source repository containing notebooks, experiments, and structured guides covering data analysis, machine learning, and AI in Python.',
        url: 'https://github.com/Sardiirfan27/Data-ML-AI',
        stack: 'Python · TensorFlow · Scikit-learn',
        image: SITE_MEDIA.portDataRepo,
        imageAlt: 'Clean laptop workspace showing data curves for Data, Machine Learning & AI repository',
      },
      {
        id: 'ar-dance',
        category: 'web-ar',
        title: 'AR-Dance (Augmented Reality)',
        type: 'Mobile AR App (Android)',
        year: '2022',
        location: 'GitHub',
        description:
          'Marker-based Augmented Reality smartphone app (Android APK) that scans 4 trigger marker images to display a distinct pre-prepared output—such as video, animation, or 3D content—on top of each marker.',
        url: 'https://github.com/Sardiirfan27/AR-Dance',
        stack: 'Unity Engine, Android APK, Marker-based AR',
        image: SITE_MEDIA.portArDance,
        imageAlt: 'Illustration of a marker-based Augmented Reality mobile application',
      },
      {
        id: 'pwa-football',
        category: 'web-ar',
        title: 'Fútbol Apps (Standings PWA)',
        type: 'Progressive Web App',
        year: '2021',
        location: 'Firebase Hosting',
        description:
          'LaLiga football information web app for browsing league standings, match schedules, and saved favorite teams with offline support.',
        url: 'https://pwa-sardi-543df.web.app/#klasemen',
        stack: 'PWA · Firebase · JavaScript',
        image: SITE_MEDIA.portFootball,
        imageAlt: 'Screenshot of Fútbol Apps displaying LaLiga standings table',
      },
      {
        id: 'pwa-resto',
        category: 'web-ar',
        title: 'Restaurant Reviews PWA',
        type: 'Progressive Web App',
        year: '2021',
        location: 'Netlify',
        description:
          'New York restaurant directory featuring an interactive map, neighborhood and cuisine filters, and customer review detail pages.',
        url: 'https://pwa-restoapps.netlify.app/',
        stack: 'PWA · Service Worker · HTML/JS',
        image: SITE_MEDIA.portResto,
        imageAlt: 'Screenshot of Restaurant Reviews web app featuring interactive map and restaurant cards',
      },
    ],
    aboutSection: {
      kicker: 'Trainer & Consultant Profile',
      title: 'Sardi Irfansyah',
      role: 'Professional AI & Data Trainer & Mentor · SME & Consultant · AI Engineer & Data Scientist',
      location: 'Jakarta, Indonesia',
      paragraphs: [
        'Experienced trainer and mentor specializing in AI, Data Science, Data Analytics, and Automation. Trusted as a trainer and curriculum developer across programs for enterprises and institutions including BNI, Kementerian Komunikasi dan Digital (KOMDIGI), Kementerian Perdagangan (KEMENDAG), PLN, SKK Migas, Hacktiv8 Indonesia, Berlian Sistem Informasi, Angkasa Pura II, Shell, Asuransi Jiwa Syariah Al Amin, and BINUS University.',
        'Alongside working as a trainer and consultant, he offers private 1-on-1 sessions and builds custom project solutions in AI, Data Science, and Automation—including websites and applications tailored to client needs.',
        'Holds multiple professional certifications across Artificial Intelligence, Machine Learning, Data Science, and Data Analytics issued by Pearson VUE, Google, and IBM.',
      ],
      expertiseLabel: 'Core Expertise',
      expertiseList: [
        'Generative AI & Prompt Engineering',
        'Agentic AI & AI Agent Architecture',
        'Workflow Automation (n8n, Make, Python)',
        'Data Science & Machine Learning',
        'Data Analytics & Business Intelligence',
        'Data Engineering & Cloud (GCP / IBM)',
      ],
      credentialsLabel: 'Roles & Ecosystem',
      credentials: [
        'Professional AI & Data Trainer & Mentor',
        'Subject Matter Expert (SME) & Consultant',
        'AI Engineer & Data Scientist',
        'Google Cloud & IBM Cloud Ecosystem',
      ],
      certificatesCta: 'View Certificates',
      linkedinCta: 'LinkedIn Profile',
      githubCta: 'GitHub Repositories',
      portraitAlt: 'Editorial portrait of Sardi Irfansyah, AI and Data Trainer, SME, and Consultant based in Jakarta',
    },
    faqSection: {
      kicker: 'Frequently Asked Questions',
      title: 'Key details before planning your training.',
      subtitle:
        'Quick answers on syllabus customization, realistic durations, participant levels, and requesting an official proposal.',
      items: [
        {
          question: 'Can the corporate training syllabus be customized for our company?',
          answer:
            'Yes. Every syllabus is tailored after a Training Needs Analysis (TNA) session with HR, L&D, or department leads so case studies, datasets, and tools align with your business processes.',
        },
        {
          question: 'Do you offer tracks for both non-technical and technical/IT teams?',
          answer:
            'Yes. Two tracks are available: a business track (No-Code / Low-Code) for executives, operations, HR, finance, and marketing; and a technical track (Coding) with hands-on labs and architecture for engineers, analysts, and data teams.',
        },
        {
          question: 'How are training duration and scheduling determined?',
          answer:
            'Duration is flexible (typically 6 effective hours per day) and tailored to curriculum depth, participant levels, and capstone scope. Options range from executive training, modular weekly schedules (2–3 sessions per week), and private 1-on-1 / small-group mentoring to intensive bootcamps—on-site or live online.',
        },
        {
          question: 'How does Agentic AI training differ from standard Generative AI and Automation?',
          answer:
            'Generative AI focuses on prompting and content governance. Automation connects tools with deterministic rules. Agentic AI and AI Agents combine LLM reasoning with tool access and internal knowledge (RAG) to plan and execute controlled multi-step workflows.',
        },
        {
          question: 'How is corporate training priced and how do we request a proposal?',
          answer:
            'Pricing depends on topic depth, level, participant count, duration, and case-study customization. Reach out via the consultation form, WhatsApp, or email to receive a draft syllabus and formal quotation.',
        },
      ],
    },
    contactSection: {
      kicker: 'Start a Conversation',
      title: 'Plan an AI & data training program for your team or private session.',
      subtitle:
        'Share your corporate or private 1-on-1 training goals, participant level, group size, and preferred timeline to receive a tailored syllabus outline and quotation.',
      directLabel: 'Direct Channels',
      locationValue: 'Jakarta, Indonesia (on-site across Indonesia, live online & private)',
      formTitle: 'Proposal & Syllabus Request',
      nameLabel: 'Full Name',
      namePlaceholder: 'Example: Alex Pratama',
      companyLabel: 'Company / Organization (or Individual)',
      companyPlaceholder: 'Example: PT Example Indonesia / Individual',
      emailLabel: 'Email',
      emailPlaceholder: 'alex@company.co.id',
      programLabel: 'Primary Training Topic',
      programPlaceholder: 'Select a training topic',
      formatLabel: 'Delivery Format',
      formats: ['In-House On-Site', 'Live Online', 'Hybrid', 'Private / 1-on-1'],
      participantsLabel: 'Estimated Group Size',
      participantsOptions: ['1–3 people (Private)', '4–9 people (Small Group)', '10–20 people', '21–35 people', '36–50 people', 'More than 50 people'],
      notesLabel: 'Goals & Preferred Timeline',
      notesPlaceholder: 'Share participant level (beginner/intermediate/advanced), intensive or modular schedule, and key goals...',
      submitLabel: 'Prepare Inquiry Summary',
      validationError: 'Please complete your name, company/individual, email, and training topic.',
      emailError: 'Please enter a valid email address.',
      successTitle: 'Your inquiry summary is ready.',
      successBody: 'Choose a channel below to send your training request directly via WhatsApp or Email.',
      sendWhatsApp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      copySummary: 'Copy Summary',
      copiedLabel: 'Copied',
      resetForm: 'Edit Details',
    },
    footer: {
      tagline: 'Corporate Training in AI, Agentic AI, Automation, Data Science, Analytics & Engineering.',
      navHeading: 'Navigation',
      contactHeading: 'Connect',
      copyright: 'All rights reserved.',
      switchLangLabel: 'Bahasa Indonesia',
    },
  },
};
