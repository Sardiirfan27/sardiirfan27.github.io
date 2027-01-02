import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import type { LocalizedSiteContent, TrainingProgram } from '../data/siteContent';

interface SyllabusModalProps {
  program: TrainingProgram | null;
  labels: LocalizedSiteContent['programsSection'];
  onClose: () => void;
  onRequestProgram: (programTitle: string) => void;
}

export function SyllabusModal({
  program,
  labels,
  onClose,
  onRequestProgram,
}: SyllabusModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1220]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E2E8F0] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-white border-b border-[#E2E8F0] px-6 py-5">
          <div>
            <p className="text-xs font-mono text-[#64748B] tabular-nums mb-1">
              {program.index} {program.format}
            </p>
            <h3
              id="syllabus-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0B1220] tracking-tight"
            >
              {program.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#475569] hover:text-[#0B1220] hover:bg-[#F1F5F9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-7">
          <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] aspect-[16/9]">
            <ImageWithFallback
              src={program.image}
              alt={program.imageAlt}
              fallbackTitle={program.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <p className="text-[15px] leading-relaxed text-[#334155]">
            {program.shortDesc}
          </p>

          {/* Duration and Level strictly separated into distinct metadata fields */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-4 border-y border-[#E2E8F0] text-sm">
            <div>
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.durationLabel}</dt>
              <dd className="font-semibold text-[#0B1220] tabular-nums">
                {program.duration}
                <span className="font-normal text-[#475569]"> ({program.hoursLabel})</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.levelLabel}</dt>
              <dd className="font-semibold text-[#0B1220]">{program.level}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.scheduleLabel}</dt>
              <dd className="text-[#334155] leading-relaxed">{program.scheduleNote}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.formatLabel}</dt>
              <dd className="text-[#334155]">{program.format}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.audienceLabel}</dt>
              <dd className="font-medium text-[#0B1220]">{program.audience}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#64748B] mb-0.5">{labels.toolsLabel}</dt>
              <dd className="text-[#334155]">{program.tools.join(' · ')}</dd>
            </div>
          </dl>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0B1220] mb-3">
              {labels.outcomesLabel}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
              {program.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0B1220] mb-3">
              {labels.modulesLabel}
            </h4>
            <ol className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {program.modules.map((mod, idx) => (
                <li
                  key={mod.title}
                  className="py-4 flex items-start gap-4"
                >
                  <span className="font-mono text-xs text-[#1D4ED8] tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0B1220]">{mod.title}</p>
                    <p className="text-sm text-[#475569] mt-0.5 leading-relaxed">
                      {mod.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F7F8FA] border-t border-[#E2E8F0] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-[#475569] hover:text-[#0B1220] transition-colors whitespace-nowrap cursor-pointer"
          >
            {labels.closeLabel}
          </button>
          <button
            type="button"
            onClick={() => onRequestProgram(program.title)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{labels.requestProgram}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
