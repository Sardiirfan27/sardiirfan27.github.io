/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Play,
} from 'lucide-react';
import { ConsultationForm } from './components/ConsultationForm';
import { ImageWithFallback } from './components/ImageWithFallback';
import { IrfanChatbot } from './components/IrfanChatbot';
import { Navbar } from './components/Navbar';
import { SyllabusModal } from './components/SyllabusModal';
import {
  CONTACT_INFO,
  SITE_CONTENT,
  SITE_MEDIA,
  type Locale,
  type ProgramCategory,
  type ProjectCategory,
  type TrainingProgram,
} from './data/siteContent';

export default function App() {
  const [locale, setLocale] = useState<Locale>('id');
  const [programFilter, setProgramFilter] = useState<ProgramCategory>('all');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [activeProgram, setActiveProgram] = useState<TrainingProgram | null>(null);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [playingVideos, setPlayingVideos] = useState<Record<string, boolean>>({});

  const content = SITE_CONTENT[locale];

  // Keep <html lang>, title, meta description, and canonical URL synchronized for SEO / SPA sharing
  useEffect(() => {
    document.documentElement.lang = locale;

    const seoMeta =
      locale === 'id'
        ? {
            title: 'Sardi Irfansyah – Corporate Training & Konsultan AI, Data',
            description:
              'Profesional trainer, SME & konsultan AI, Agentic AI, Automation, Data Science, Analytics & Engineering untuk BUMN, kementerian & swasta. Corporate & private.',
          }
        : {
            title: 'Sardi Irfansyah – AI & Data Corporate Trainer & Consultant',
            description:
              'Professional trainer, SME & consultant in AI, Agentic AI, Automation, Data Science, Analytics & Engineering for SOEs, ministries & private firms.',
          };

    document.title = seoMeta.title;

    const descTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descTag) {
      descTag.content = seoMeta.description;
    }

    const ogTitleTag = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.content = seoMeta.title;
    }

    const ogDescTag = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.content = seoMeta.description;
    }

    const twTitleTag = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twTitleTag) {
      twTitleTag.content = seoMeta.title;
    }

    const twDescTag = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twDescTag) {
      twDescTag.content = seoMeta.description;
    }

    const canonicalUrl =
      window.location.hostname.includes('github.io')
        ? CONTACT_INFO.canonicalUrl
        : `${window.location.origin}${window.location.pathname}`;

    const canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.href = canonicalUrl;
    }

    const ogUrlTag = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrlTag) {
      ogUrlTag.content = canonicalUrl;
    }
  }, [locale]);

  const filteredPrograms =
    programFilter === 'all'
      ? content.programs
      : content.programs.filter(
          (p) =>
            p.category === programFilter ||
            (p.additionalCategories?.includes(programFilter) ?? false)
        );

  const filteredProjects =
    projectFilter === 'all'
      ? content.projects
      : content.projects.filter(
          (p) =>
            p.category === projectFilter ||
            (p.additionalCategories?.includes(projectFilter) ?? false)
        );

  const handleRequestProgram = (programTitle: string) => {
    setSelectedTopic(programTitle);
    setActiveProgram(null);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#0B1220]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0B1220] focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>

      <Navbar copy={content.nav} />

      <main id="main-content">
        {/* HERO SECTION — Balanced 2-Column Split + Full-Width Capability Row */}
        <section className="border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <p className="text-[13px] text-[#475569] tracking-normal">
                    {content.hero.locationLine}
                  </p>

                  <h1 className="font-display font-bold text-[#0B1220] text-[clamp(2.2rem,3.9vw,3.55rem)] leading-[1.08] tracking-[-0.03em]">
                    {content.hero.headline}
                  </h1>

                  <p className="text-[16px] leading-[1.68] text-[#475569] max-w-[56ch]">
                    {content.hero.subheadline}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#kontak"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>{content.hero.primaryCta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#program"
                      className="inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-[#0B1220] hover:text-[#1D4ED8] border-b border-[#CBD5E1] hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      {content.hero.secondaryCta}
                    </a>
                  </div>
                </div>

                {/* Quiet inline language toggle placed cleanly inside hero utility row */}
                <div className="pt-4 border-t border-[#F1F5F9] flex items-center gap-4 text-xs text-[#64748B]">
                  <span>Bahasa:</span>
                  <div className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setLocale('id')}
                      className={`transition-colors whitespace-nowrap cursor-pointer ${
                        locale === 'id'
                          ? 'text-[#0B1220] font-semibold underline underline-offset-4 decoration-[#1D4ED8]'
                          : 'hover:text-[#0B1220]'
                      }`}
                    >
                      Indonesia
                    </button>
                    <span aria-hidden="true">/</span>
                    <button
                      type="button"
                      onClick={() => setLocale('en')}
                      className={`transition-colors whitespace-nowrap cursor-pointer ${
                        locale === 'en'
                          ? 'text-[#0B1220] font-semibold underline underline-offset-4 decoration-[#1D4ED8]'
                          : 'hover:text-[#0B1220]'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <ImageWithFallback
                    src={SITE_MEDIA.hero}
                    alt={content.hero.imageAlt}
                    loading="eager"
                    fallbackTitle="Corporate Training AI & Data — Jakarta"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-12 lg:mt-14 pt-8 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.hero.highlights.map((item) => (
                <div key={item.value} className="space-y-1.5">
                  <p className="font-display text-lg font-bold text-[#0B1220] tracking-tight tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROGRAMS SECTION — Asymmetric Editorial Bento with Interactive Filter */}
        <section id="program" className="py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-[13px] font-medium text-[#1D4ED8]">
                  {content.programsSection.kicker}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B1220]">
                  {content.programsSection.title}
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  {content.programsSection.subtitle}
                </p>
              </div>

              {/* Functional interactive filter controls */}
              <div
                role="tablist"
                aria-label={content.programsSection.kicker}
                className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-md self-start"
              >
                {content.programsSection.filters.map((filter) => {
                  const active = programFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProgramFilter(filter.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0B1220] text-white'
                          : 'text-[#475569] hover:text-[#0B1220]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program) => (
                <article
                  key={program.id}
                  className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col transition-colors hover:border-[#94A3B8]"
                >
                  <div className="aspect-[16/10] bg-[#F1F5F9] overflow-hidden border-b border-[#E2E8F0]">
                    <ImageWithFallback
                      src={program.image}
                      alt={program.imageAlt}
                      fallbackTitle={program.title}
                      className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                    <div className="space-y-3">
                      <p className="text-xs font-mono text-[#64748B] tabular-nums">
                        {program.index} {program.format}
                      </p>

                      <h3 className="font-display text-lg font-bold tracking-tight text-[#0B1220] leading-snug">
                        {program.title}
                      </h3>

                      <p className="text-sm leading-[1.62] text-[#475569]">
                        {program.shortDesc}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#F1F5F9]">
                      {/* Durasi and Level separated cleanly into distinct rows */}
                      <dl className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <dt className="text-[#64748B] mb-0.5">
                            {content.programsSection.durationLabel}
                          </dt>
                          <dd className="font-semibold text-[#0B1220] tabular-nums">
                            {program.duration}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#64748B] mb-0.5">
                            {content.programsSection.levelLabel}
                          </dt>
                          <dd className="font-semibold text-[#0B1220]">
                            {program.level}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9]">
                        <span className="text-xs text-[#64748B] tabular-nums">
                          {program.hoursLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveProgram(program)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{content.programsSection.viewSyllabus}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* METHODOLOGY & TWO TRACKS — Clean Hairline Hierarchy */}
        <section id="metodologi" className="py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-[13px] font-medium text-[#1D4ED8]">
                  {content.methodologySection.kicker}
                </p>
                <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B1220]">
                  {content.methodologySection.title}
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  {content.methodologySection.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {content.methodologySection.steps.map((step) => (
                  <div
                    key={step.index}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-sm text-[#1D4ED8] tabular-nums">
                      {step.index}
                    </span>
                    <h3 className="sm:col-span-4 font-display text-lg font-semibold text-[#0B1220]">
                      {step.title}
                    </h3>
                    <p className="sm:col-span-7 text-sm leading-[1.68] text-[#475569]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Two-track comparison with clean hairline borders */}
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1220]">
                  {content.methodologySection.tracksTitle}
                </h3>
                <p className="text-sm text-[#475569]">
                  {content.methodologySection.tracksSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {content.methodologySection.tracks.map((track) => (
                  <div
                    key={track.name}
                    className="bg-[#F7F8FA] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5"
                  >
                    <h4 className="font-display text-xl font-bold text-[#0B1220] pb-4 border-b border-[#E2E8F0]">
                      {track.name}
                    </h4>
                    <dl className="space-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#64748B] mb-0.5">
                          {content.methodologySection.trackLabels.audience}
                        </dt>
                        <dd className="text-[#0B1220] font-medium leading-relaxed">
                          {track.audience}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B] mb-0.5">
                          {content.methodologySection.trackLabels.focus}
                        </dt>
                        <dd className="text-[#334155] leading-relaxed">{track.focus}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B] mb-0.5">
                          {content.methodologySection.trackLabels.approach}
                        </dt>
                        <dd className="text-[#334155] leading-relaxed">{track.approach}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B] mb-0.5">
                          {content.methodologySection.trackLabels.output}
                        </dt>
                        <dd className="text-[#0B1220] font-medium leading-relaxed">
                          {track.output}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO & PROOF — Verified Projects from Sardi Irfansyah's Real Repo */}
        <section id="portofolio" className="py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-[13px] font-medium text-[#1D4ED8]">
                  {content.portfolioSection.kicker}
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B1220]">
                  {content.portfolioSection.title}
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  {content.portfolioSection.subtitle}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={content.portfolioSection.kicker}
                className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-md self-start"
              >
                {content.portfolioSection.filters.map((filter) => {
                  const active = projectFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(filter.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0B1220] text-white'
                          : 'text-[#475569] hover:text-[#0B1220]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const isPlaying = Boolean(project.youtubeId && playingVideos[project.id]);
                return (
                  <article
                    key={project.id}
                    className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col transition-colors hover:border-[#94A3B8]"
                  >
                    <div className="relative aspect-[16/10] bg-[#0B1220] overflow-hidden border-b border-[#E2E8F0]">
                      {project.youtubeId && isPlaying ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                          title={`${project.title} — ${content.portfolioSection.videoLabel}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : project.youtubeId ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPlayingVideos((prev) => ({ ...prev, [project.id]: true }))
                          }
                          aria-label={`${content.portfolioSection.playVideoLabel}: ${project.title}`}
                          className="group relative w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                        >
                          <ImageWithFallback
                            src={project.image}
                            alt={project.imageAlt}
                            fallbackTitle={project.title}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#0B1220]/25 group-hover:bg-[#0B1220]/35 transition-colors flex items-center justify-center"
                          >
                            <span className="w-12 h-12 rounded-full bg-[#0B1220]/85 text-white border border-white/80 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </span>
                        </button>
                      ) : (
                        <ImageWithFallback
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02] ${
                            project.image.includes('_1798') ? 'object-center' : 'object-top'
                          }`}
                        />
                      )}
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs text-[#64748B]">
                          <span>{project.type}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span className="tabular-nums">{project.year}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{project.location}</span>
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0B1220] leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-sm leading-[1.62] text-[#475569]">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-[#F1F5F9] space-y-3">
                        <div className="space-y-1">
                          <p className="text-[11px] font-medium text-[#64748B]">
                            {content.portfolioSection.stackLabel}
                          </p>
                          <p className="text-xs leading-relaxed text-[#334155]">
                            {project.stack}
                          </p>
                        </div>
                        {(project.youtubeUrl || project.url) && (
                          <div className="pt-2.5 border-t border-[#F8FAFC] flex items-center justify-end gap-4">
                            {project.youtubeUrl && project.url !== project.youtubeUrl && (
                              <a
                                href={project.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#1D4ED8] whitespace-nowrap transition-colors"
                              >
                                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{content.portfolioSection.videoLabel}</span>
                              </a>
                            )}
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap"
                              >
                                <span>
                                  {project.youtubeUrl && project.url === project.youtubeUrl
                                    ? content.portfolioSection.videoLabel
                                    : project.url.includes('github.com') && project.youtubeUrl
                                      ? 'GitHub'
                                      : content.portfolioSection.visitLabel}
                                </span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT TRAINER — Authoritative Editorial Bio */}
        <section id="tentang" className="py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] aspect-square max-w-md mx-auto lg:max-w-none">
                  <ImageWithFallback
                    src={SITE_MEDIA.portrait}
                    alt={content.aboutSection.portraitAlt}
                    fallbackTitle="Sardi Irfansyah"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-7">
                <div className="space-y-2.5">
                  <p className="text-[13px] font-medium text-[#1D4ED8]">
                    {content.aboutSection.kicker}
                  </p>
                  <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.025em] text-[#0B1220]">
                    {content.aboutSection.title}
                  </h2>
                  <p className="text-sm font-medium text-[#0B1220] leading-relaxed">
                    {content.aboutSection.role}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {content.aboutSection.location}
                  </p>
                </div>

                <div className="space-y-4 text-[15px] leading-[1.72] text-[#334155]">
                  {content.aboutSection.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#E2E8F0]">
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-semibold text-[#0B1220]">
                      {content.aboutSection.expertiseLabel}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#475569]">
                      {content.aboutSection.expertiseList.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-semibold text-[#0B1220]">
                      {content.aboutSection.credentialsLabel}
                    </h3>
                    <ul className="space-y-2 text-sm text-[#475569]">
                      {content.aboutSection.credentials.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-6 text-sm font-medium">
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0B1220] hover:text-[#1D4ED8] border-b border-[#CBD5E1] hover:border-[#1D4ED8] pb-0.5 transition-colors whitespace-nowrap"
                  >
                    <span>{content.aboutSection.linkedinCta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_INFO.certificates}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0B1220] hover:text-[#1D4ED8] border-b border-[#CBD5E1] hover:border-[#1D4ED8] pb-0.5 transition-colors whitespace-nowrap"
                  >
                    <span>{content.aboutSection.certificatesCta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0B1220] hover:text-[#1D4ED8] border-b border-[#CBD5E1] hover:border-[#1D4ED8] pb-0.5 transition-colors whitespace-nowrap"
                  >
                    <span>{content.aboutSection.githubCta}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — Synced with Schema.org FAQPage JSON-LD */}
        <section id="faq" className="py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-[13px] font-medium text-[#1D4ED8]">
                  {content.faqSection.kicker}
                </p>
                <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B1220]">
                  {content.faqSection.title}
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#475569]">
                  {content.faqSection.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0]">
                {content.faqSection.items.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        <span className="font-display text-[15px] sm:text-base font-semibold text-[#0B1220] leading-snug">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-0 text-sm leading-[1.7] text-[#475569]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & CONSULTATION */}
        <section id="kontak" className="py-20 lg:py-24 bg-white">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-[#1D4ED8]">
                    {content.contactSection.kicker}
                  </p>
                  <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#0B1220]">
                    {content.contactSection.title}
                  </h2>
                  <p className="text-[15px] leading-[1.68] text-[#475569]">
                    {content.contactSection.subtitle}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E2E8F0] space-y-4">
                  <p className="text-xs font-medium text-[#64748B]">
                    {content.contactSection.directLabel}
                  </p>

                  <ul className="space-y-3.5 text-sm">
                    <li>
                      <a
                        href={`https://api.whatsapp.com/send?phone=${CONTACT_INFO.whatsappDigits}&text=${encodeURIComponent(
                          'Halo Sardi Irfansyah, saya ingin berkonsultasi mengenai Corporate Training AI & Data.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums font-medium">
                          WhatsApp: {CONTACT_INFO.whatsappDisplay}
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="inline-flex items-center gap-3 text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                        <span className="font-medium">{CONTACT_INFO.email}</span>
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-[#475569]">
                      <MapPin className="w-4 h-4 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{content.contactSection.locationValue}</span>
                    </li>
                  </ul>

                  <div className="pt-4 flex items-center gap-5 text-[#475569]">
                    <a
                      href={CONTACT_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Sardi Irfansyah"
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACT_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Sardiirfan27"
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACT_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram Sardi Irfansyah"
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ConsultationForm
                  copy={content.contactSection}
                  programs={content.programs}
                  selectedTopic={selectedTopic}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#E2E8F0] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E2E8F0]">
            <div className="md:col-span-6 space-y-3">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-[#0B1220]"
              >
                Sardi Irfansyah
              </a>
              <p className="text-sm text-[#475569] max-w-md leading-relaxed">
                {content.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold text-[#0B1220]">
                {content.footer.navHeading}
              </p>
              <ul className="space-y-2 text-sm text-[#475569]">
                <li><a href="#program" className="hover:text-[#1D4ED8]">{content.nav.program}</a></li>
                <li><a href="#metodologi" className="hover:text-[#1D4ED8]">{content.nav.methodology}</a></li>
                <li><a href="#portofolio" className="hover:text-[#1D4ED8]">{content.nav.portfolio}</a></li>
                <li><a href="#tentang" className="hover:text-[#1D4ED8]">{content.nav.about}</a></li>
                <li><a href="#faq" className="hover:text-[#1D4ED8]">{content.nav.faq}</a></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold text-[#0B1220]">
                {content.footer.contactHeading}
              </p>
              <ul className="space-y-2 text-sm text-[#475569]">
                <li>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#1D4ED8]">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D4ED8]"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
            <p>
              &copy; {new Date().getFullYear()} Sardi Irfansyah. {content.footer.copyright}
            </p>
            <button
              type="button"
              onClick={toggleLocale}
              className="text-left sm:text-right font-medium text-[#475569] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              {content.footer.switchLangLabel}
            </button>
          </div>
        </div>
      </footer>

      <SyllabusModal
        program={activeProgram}
        labels={content.programsSection}
        onClose={() => setActiveProgram(null)}
        onRequestProgram={handleRequestProgram}
      />

      <IrfanChatbot
        locale={locale}
        onSelectProgram={(program) => setActiveProgram(program)}
      />
    </div>
  );
}
