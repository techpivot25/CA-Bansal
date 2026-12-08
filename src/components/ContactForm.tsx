import { useState, useEffect, FormEvent } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import { FIRM_CONFIG, PRACTICE_AREAS } from '../data/firmData';
import { Reveal } from './MotionPrimitives';

interface ContactFormProps {
  preselectedService?: string;
  preselectedHub?: string;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  hub: string;
  message: string;
  acknowledgedNotice: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  acknowledgedNotice?: string;
}

export function ContactForm({ preselectedService, preselectedHub }: ContactFormProps) {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    service: preselectedService || '',
    hub: preselectedHub || 'Bathinda',
    message: '',
    acknowledgedNotice: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedHub) {
      setFormData((prev) => ({ ...prev, hub: preselectedHub }));
    }
  }, [preselectedHub]);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanedPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or landline number.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please select a practice area for your inquiry.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief summary of your requirement (at least 10 characters).';
    }
    if (!formData.acknowledgedNotice) {
      nextErrors.acknowledgedNotice = 'Please confirm that this inquiry is initiated voluntarily for informational consultation.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      service: '',
      hub: 'Bathinda',
      message: '',
      acknowledgedNotice: true,
    });
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(
      `Consultation Inquiry: ${data.service} — ${data.fullName} (${data.hub})`
    );
    const body = encodeURIComponent(
      `Name: ${data.fullName}\nOrganization: ${data.organization || 'Individual / Not Specified'}\nEmail: ${data.email}\nPhone: ${data.phone}\nPreferred Hub: ${data.hub}\nPractice Area: ${data.service}\n\nInquiry Details:\n${data.message}`
    );
    return `mailto:${FIRM_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-white py-16 lg:py-24 border-b border-[#D8E2EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Color-Filled Deep Navy Contact Card */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1B4D7E] mb-2">
                Consultation &amp; Contact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2B4C] [text-wrap:balance] mb-4">
                Schedule a Professional Discussion
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Reach out to {FIRM_CONFIG.firmName} for statutory audit engagements, tax representation, GST advisory, or corporate compliance matters across Bathinda, Delhi NCR, and Chandigarh.
              </p>

              <div className="bg-[#0F2B4C] text-white border border-[#1E4E7F] rounded-md divide-y divide-white/15 mb-6">
                {FIRM_CONFIG.phones.map((phone) => (
                  <div key={phone.display} className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone className="w-4 h-4 text-[#E6B865] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-300">{phone.label}</p>
                        <a
                          href={phone.href}
                          className="text-sm font-semibold text-white hover:text-[#E6B865] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(phone.display, phone.label)}
                      aria-label={`Copy ${phone.label} number`}
                      className="p-2 text-slate-300 hover:text-white rounded transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                    >
                      {copiedField === phone.label ? (
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                ))}

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#E6B865] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-300">Official Correspondence</p>
                      <a
                        href={`mailto:${FIRM_CONFIG.email}`}
                        className="text-sm font-semibold text-white hover:text-[#E6B865] transition-colors truncate block"
                      >
                        {FIRM_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(FIRM_CONFIG.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 text-slate-300 hover:text-white rounded transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E6B865] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-300">Regional Service Hubs</p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {FIRM_CONFIG.hubsList.join(' · ')}
                    </p>
                    <p className="text-xs text-slate-300 mt-1 tabular-nums">
                      {FIRM_CONFIG.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#EEF4FA] border border-[#D8E2EE] rounded-md">
                <p className="text-xs font-semibold text-[#0F2B4C] mb-1">
                  ICAI Informational Notice
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {FIRM_CONFIG.icaiDisclaimer}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Consultation Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="bg-[#F4F7FB] border border-[#D8E2EE] rounded-md p-6 sm:p-8">
                {submittedData ? (
                  <div className="py-6 bg-white border border-[#D8E2EE] rounded p-6">
                    <div className="flex items-start gap-3 pb-5 border-b border-slate-200">
                      <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0F2B4C]">
                          Consultation Request Recorded
                        </h3>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          Thank you, <strong className="text-[#0F2B4C]">{submittedData.fullName}</strong>. Your inquiry details for <strong className="text-[#0F2B4C]">{submittedData.service}</strong> ({submittedData.hub} Hub) have been prepared.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-slate-100 my-5 text-sm">
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Entity / Organization</dt>
                        <dd className="font-medium text-[#0F2B4C] text-right">
                          {submittedData.organization || 'Individual Inquiry'}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Contact Phone</dt>
                        <dd className="font-medium text-[#0F2B4C] tabular-nums text-right">
                          {submittedData.phone}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="font-medium text-[#0F2B4C] text-right">{submittedData.email}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Practice Area</dt>
                        <dd className="font-medium text-[#0F2B4C] text-right">{submittedData.service}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                      <a
                        href={buildMailtoHref(submittedData)}
                        className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
                      >
                        Send via Email Client
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0F2B4C] border border-slate-200 rounded hover:bg-slate-50 transition-colors min-h-[44px]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-[#D8E2EE]">
                      <h3 className="font-display text-lg font-bold text-[#0F2B4C]">
                        Consultation Request Form
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        Provide basic engagement context so our desk can route your inquiry appropriately.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g., Rajesh Sharma"
                          aria-invalid={Boolean(errors.fullName)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="organization" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Company / Entity Name
                        </label>
                        <input
                          id="organization"
                          type="text"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="e.g., Malwa Agro Industries Pvt. Ltd."
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.in"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded tabular-nums focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="service" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Service Required <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="service"
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          aria-invalid={Boolean(errors.service)}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        >
                          <option value="">Select practice area...</option>
                          {PRACTICE_AREAS.map((area) => (
                            <option key={area.id} value={area.title}>
                              {area.index}. {area.title}
                            </option>
                          ))}
                          <option value="General Statutory Inquiry">General Statutory Inquiry</option>
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.service}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="hub" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                          Preferred Regional Hub
                        </label>
                        <select
                          id="hub"
                          value={formData.hub}
                          onChange={(e) => setFormData({ ...formData, hub: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                        >
                          {FIRM_CONFIG.hubsList.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-[#0F2B4C] mb-1.5">
                        Brief Inquiry / Matter Description <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe the nature of audit, tax notice, GST review, or compliance requirement..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F2B4C] bg-white border border-[#C7D6E8] rounded focus:outline-none focus:border-[#0F2B4C] focus:ring-1 focus:ring-[#0F2B4C]"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.acknowledgedNotice}
                          onChange={(e) =>
                            setFormData({ ...formData, acknowledgedNotice: e.target.checked })
                          }
                          className="mt-1 w-4 h-4 accent-[#0F2B4C] rounded border-slate-300"
                        />
                        <span className="text-xs text-slate-600 leading-relaxed">
                          I confirm that I am requesting information and a professional consultation of my own accord, and that there has been no solicitation or advertisement by {FIRM_CONFIG.firmName}.
                        </span>
                      </label>
                      {errors.acknowledgedNotice && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.acknowledgedNotice}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2B4C]"
                      >
                        Submit Consultation Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
