import { useEffect, useState, type FormEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_ADDRESS_LINES, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_E164, SERVICES, buildWhatsAppUrl } from '../data/siteData';

export interface EnquiryPrefill {
  serviceId?: string;
  areaSqFt?: number;
  notes?: string;
  estimateSummary?: string;
}

interface ContactSectionProps {
  prefill: EnquiryPrefill | null;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  sqft: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  location?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  location: '',
  sqft: '',
  message: '',
};

export function ContactSection({ prefill }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    serviceLabel: string;
    location: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedSummary(null);
    setValues((prev) => ({
      ...prev,
      service: prefill.serviceId ?? prev.service,
      sqft: prefill.areaSqFt ? String(prefill.areaSqFt) : prev.sqft,
      message: prefill.notes ?? prev.message,
    }));
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select the primary service required.';
    }
    if (!values.location.trim()) {
      nextErrors.location = 'Please specify your plot location or city.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const matchedService = SERVICES.find((s) => s.id === values.service);
    const serviceLabel = matchedService
      ? `${matchedService.number}. ${matchedService.title}`
      : values.service;

    // Build the enquiry as a WhatsApp message to the business number.
    const lines = [
      'Hello AV Murugan Constructions, I would like to enquire about a project.',
      '',
      `*Name:* ${values.name.trim()}`,
      `*Phone:* ${values.phone.trim()}`,
      `*Email:* ${values.email.trim()}`,
      `*Service:* ${serviceLabel}`,
      `*Location:* ${values.location.trim()}`,
    ];
    if (values.sqft.trim()) lines.push(`*Approx. area:* ${values.sqft.trim()} sq.ft`);
    if (prefill?.estimateSummary) lines.push(`*Estimate reference:* ${prefill.estimateSummary}`);
    if (values.message.trim()) lines.push('', `*Requirements:*`, values.message.trim());
    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));

    // Opened directly in the click handler so browsers don't treat it as a blocked pop-up.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmittedSummary({
      name: values.name.trim(),
      serviceLabel,
      location: values.location.trim(),
      whatsappUrl,
    });
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <section id="enquiry-form" className="py-24 lg:py-32 bg-[#17171B] text-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Studio Contact Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] text-primary-fixed uppercase">
                Direct Communication
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mt-2 mb-5">
                Let’s Build Something Great Together.
              </h2>
              <p className="text-base text-inverse-on-surface/75 mb-10 leading-relaxed">
                Schedule a personalized site consultation or review your architectural plans with AV
                Murugan and our engineering leads.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="w-11 h-11 rounded bg-primary-container/20 text-primary-fixed flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-primary-fixed-dim uppercase tracking-wider">
                      Direct Consultation Phone
                    </span>
                    <a
                      href={`tel:+${BUSINESS_PHONE_E164}`}
                      className="font-display text-lg text-white hover:text-primary-fixed transition-colors font-medium tabular-nums"
                    >
                      {BUSINESS_PHONE_DISPLAY}{' '}
                      <span className="text-xs font-sans text-primary-fixed-dim font-normal">
                        (Primary Line)
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="w-11 h-11 rounded bg-primary-container/20 text-primary-fixed flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-primary-fixed-dim uppercase tracking-wider">
                      Project Enquiries &amp; Blueprints
                    </span>
                    <a
                      href="mailto:contact@avmurugan.com"
                      className="font-display text-lg text-white hover:text-primary-fixed transition-colors font-medium"
                    >
                      contact@avmurugan.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="w-11 h-11 rounded bg-primary-container/20 text-primary-fixed flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-primary-fixed-dim uppercase tracking-wider">
                      Registered Corporate Studio
                    </span>
                    <address className="not-italic text-sm text-inverse-on-surface/80 mt-1 leading-relaxed">
                      AV Murugan Constructions Studio
                      <br />
                      {BUSINESS_ADDRESS_LINES.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/av.murugan_constructions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Camera className="w-5 h-5 text-primary-fixed shrink-0" />
                    <div>
                      <span className="text-[11px] font-semibold text-primary-fixed-dim uppercase tracking-wider block">
                        Official Social Gallery
                      </span>
                      <span className="text-sm text-white font-semibold">
                        @av.murugan_constructions
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-primary-fixed group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs text-inverse-on-surface/60 leading-relaxed">
                Operating Hours: Monday through Saturday, 9:00 AM – 7:30 PM IST. Site supervision
                schedules coordinated directly with project leads.
              </p>
            </div>
          </div>

          {/* Right: Interactive Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-2xl bg-[#1e1e24] border border-white/10 shadow-2xl">
              <h3 className="font-display text-2xl sm:text-3xl text-white font-medium mb-2">
                Request Consultation &amp; Quote
              </h3>
              <p className="text-sm sm:text-[15px] text-inverse-on-surface/75 mb-7 leading-relaxed">
                Share details of your proposed plot or project. Our engineers will review
                specifications and respond within 24 hours.
              </p>

              {prefill?.estimateSummary && !submittedSummary && (
                <div className="mb-6 p-3.5 rounded-lg bg-primary-container/15 border border-primary-container/30 text-xs text-primary-fixed">
                  Pre-filled from Budget Estimator: {prefill.estimateSummary}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      placeholder="e.g. Aravind Subramanian"
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-300 mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container tabular-nums"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-300 mt-1.5">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-300 mt-1.5">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Primary Service *
                    </label>
                    <select
                      id="service-select"
                      value={values.service}
                      onChange={(e) => setValues({ ...values, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface focus:outline-none focus:border-primary-container"
                    >
                      <option value="" disabled>
                        Select Master Service
                      </option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.number}. {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-xs text-red-300 mt-1.5">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-location"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Project Location / City *
                    </label>
                    <input
                      id="client-location"
                      type="text"
                      value={values.location}
                      onChange={(e) => setValues({ ...values, location: e.target.value })}
                      placeholder="e.g. Coimbatore / Chennai / Madurai"
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container"
                    />
                    {errors.location && (
                      <p className="text-xs text-red-300 mt-1.5">{errors.location}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-sqft"
                      className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                    >
                      Approx. Area (Sq. Ft.)
                    </label>
                    <input
                      id="client-sqft"
                      type="number"
                      min={500}
                      value={values.sqft}
                      onChange={(e) => setValues({ ...values, sqft: e.target.value })}
                      placeholder="e.g. 2400"
                      className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-message"
                    className="block text-xs uppercase tracking-wider text-inverse-on-surface/90 mb-2 font-medium"
                  >
                    Project Vision or Specific Requirements
                  </label>
                  <textarea
                    id="client-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Mention number of floors, planned timeline, special interior preferences..."
                    className="w-full px-4 py-3 bg-[#17171B] border border-white/15 rounded text-sm text-inverse-on-surface placeholder:text-inverse-on-surface/40 focus:outline-none focus:border-primary-container"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded transition-colors duration-200 shadow-xl flex items-center justify-center gap-2 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed"
                >
                  <span>Send Enquiry on WhatsApp</span>
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {submittedSummary && (
                  <div
                    role="status"
                    className="p-4 rounded-lg bg-primary-container/20 border border-primary-container/40 text-primary-fixed text-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Thank you, {submittedSummary.name}. WhatsApp is opening with your enquiry.
                      </p>
                      <p className="text-xs text-primary-fixed/85 mt-1">
                        Scope: {submittedSummary.serviceLabel} · Location:{' '}
                        {submittedSummary.location}. Press <strong>Send</strong> in WhatsApp to
                        deliver it; our team will reply there.
                      </p>
                      <a
                        href={submittedSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-xs font-semibold underline underline-offset-2 hover:text-white"
                      >
                        WhatsApp didn’t open? Tap here
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
