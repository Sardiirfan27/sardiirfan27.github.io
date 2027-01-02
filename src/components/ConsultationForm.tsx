import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageSquare } from 'lucide-react';
import { CONTACT_INFO, type LocalizedSiteContent, type TrainingProgram } from '../data/siteContent';

interface ConsultationFormProps {
  copy: LocalizedSiteContent['contactSection'];
  programs: TrainingProgram[];
  selectedTopic: string;
}

export function ConsultationForm({
  copy,
  programs,
  selectedTopic,
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(selectedTopic);
  const [format, setFormat] = useState(copy.formats[0]);
  const [participants, setParticipants] = useState(copy.participantsOptions[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setProgram(selectedTopic);
      setSubmitted(false);
    }
  }, [selectedTopic]);

  useEffect(() => {
    setFormat(copy.formats[0]);
    setParticipants(copy.participantsOptions[0]);
  }, [copy.formats, copy.participantsOptions]);

  const summaryText = [
    `Halo Sardi Irfansyah,`,
    ``,
    `Saya ingin berdiskusi mengenai program Corporate Training:`,
    `- Nama: ${name.trim()}`,
    `- Perusahaan: ${company.trim()}`,
    `- Email Kerja: ${email.trim()}`,
    `- Topik Pelatihan: ${program}`,
    `- Format: ${format}`,
    `- Estimasi Peserta: ${participants}`,
    notes.trim() ? `- Catatan: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://api.whatsapp.com/send?phone=${CONTACT_INFO.whatsappDigits}&text=${encodeURIComponent(
    summaryText
  )}`;

  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Corporate Training Inquiry – ${program} (${company.trim()})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !company.trim() || !email.trim() || !program.trim()) {
      setError(copy.validationError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(copy.emailError);
      return;
    }

    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#1D4ED8] flex items-center gap-2">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{copy.successTitle}</span>
          </p>
          <p className="text-sm text-[#475569] leading-relaxed">{copy.successBody}</p>
        </div>

        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#1E293B] bg-[#F7F8FA] border border-[#E2E8F0] rounded-md p-4 overflow-x-auto">
          {summaryText}
        </pre>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{copy.sendWhatsApp}</span>
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0B1220] bg-white border border-[#CBD5E1] hover:border-[#0B1220] rounded-md transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{copy.sendEmail}</span>
          </a>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] text-sm">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#0B1220] transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? copy.copiedLabel : copy.copySummary}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
          >
            {copy.resetForm}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5"
    >
      <h3 className="font-display text-lg font-semibold text-[#0B1220] pb-3 border-b border-[#E2E8F0]">
        {copy.formTitle}
      </h3>

      {error && (
        <p
          role="alert"
          className="text-sm text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2.5"
        >
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-name" className="block text-sm font-medium text-[#0B1220] mb-1.5">
            {copy.nameLabel}
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            required
            className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors placeholder:text-[#94A3B8]"
          />
        </div>

        <div>
          <label htmlFor="inquiry-company" className="block text-sm font-medium text-[#0B1220] mb-1.5">
            {copy.companyLabel}
          </label>
          <input
            id="inquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={copy.companyPlaceholder}
            required
            className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors placeholder:text-[#94A3B8]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-email" className="block text-sm font-medium text-[#0B1220] mb-1.5">
            {copy.emailLabel}
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            required
            className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors placeholder:text-[#94A3B8]"
          />
        </div>

        <div>
          <label htmlFor="inquiry-participants" className="block text-sm font-medium text-[#0B1220] mb-1.5">
            {copy.participantsLabel}
          </label>
          <select
            id="inquiry-participants"
            value={participants}
            onChange={(e) => setParticipants(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors"
          >
            {copy.participantsOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-program" className="block text-sm font-medium text-[#0B1220] mb-1.5">
          {copy.programLabel}
        </label>
        <select
          id="inquiry-program"
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          required
          className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors"
        >
          <option value="">{copy.programPlaceholder}</option>
          {programs.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Custom Program (AI + Automation + Data)">
            Custom Program (AI + Automation + Data)
          </option>
        </select>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-[#0B1220] mb-2">
          {copy.formatLabel}
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-[#F1F5F9] rounded-md">
          {copy.formats.map((opt) => {
            const active = format === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setFormat(opt)}
                className={`py-2 px-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap truncate ${
                  active
                    ? 'bg-white text-[#0B1220] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B1220]'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="inquiry-notes" className="block text-sm font-medium text-[#0B1220] mb-1.5">
          {copy.notesLabel}
        </label>
        <textarea
          id="inquiry-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={copy.notesPlaceholder}
          className="w-full px-3.5 py-2.5 text-sm text-[#0B1220] bg-white border border-[#CBD5E1] rounded-md focus:border-[#1D4ED8] focus:outline-none transition-colors placeholder:text-[#94A3B8] resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 px-5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
      >
        {copy.submitLabel}
      </button>
    </form>
  );
}
