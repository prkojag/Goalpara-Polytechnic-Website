import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Mail, Clock, RefreshCw, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';

interface CaptchaPair {
  a: number;
  b: number;
}

function generateCaptcha(): CaptchaPair {
  return {
    a: Math.floor(Math.random() * 8) + 2,
    b: Math.floor(Math.random() * 8) + 1,
  };
}

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Admissions Enquiry');
  const [message, setMessage] = useState('');
  const [captcha, setCaptcha] = useState<CaptchaPair>(() => generateCaptcha());
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const expectedSum = useMemo(() => captcha.a + captcha.b, [captcha]);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaAnswer('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or landline number.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    if (Number(captchaAnswer.trim()) !== expectedSum) {
      nextErrors.captcha = `Incorrect security answer. Please solve ${captcha.a} + ${captcha.b}.`;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const refId = `GP-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      setSubmittedRef(refId);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      refreshCaptcha();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Contact, Nodal Officers &amp; Campus Map
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-3xl">
          Reach the Office of the Principal, Departmental HODs, Examination Branch, T&amp;P Cell, or State Public Information Officer (SPIO).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Official Contact, Nodal Officers & Interactive Map Block */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Institute Address &amp; Office Hours
            </h2>
            <address className="not-italic space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-blue-800 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </p>
              <p className="flex items-start gap-3 font-mono-tabular">
                <Phone className="w-5 h-5 shrink-0 text-blue-800 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </p>
              <p className="flex items-center gap-3 break-all">
                <Mail className="w-5 h-5 shrink-0 text-blue-800 dark:text-blue-400" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-5 h-5 shrink-0 text-blue-800 dark:text-blue-400 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.officeHours}</span>
              </p>
            </address>
            <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              Transit Distance: 10 minutes from Goalpara Central Bus Stand · 20 minutes from Goalpara Town Railway Station (GLPT).
            </p>
          </section>

          <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-800 dark:text-blue-400" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Key Nodal Contacts
              </h2>
            </div>
            <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-xs sm:text-sm">
              <div className="py-2">
                <dt className="font-semibold text-slate-900 dark:text-white">Principal / FAA</dt>
                <dd className="text-slate-600 dark:text-slate-300">Mr. Ananta Kumar Nath · <span className="font-mono-tabular">+91-9435122373</span></dd>
              </div>
              <div className="py-2">
                <dt className="font-semibold text-slate-900 dark:text-white">RTI SPIO &amp; HOD (i/c) Civil</dt>
                <dd className="text-slate-600 dark:text-slate-300">Mr. Pranab Kumar Ojah · <span className="font-mono-tabular">rti.polyglp@assam.gov.in</span></dd>
              </div>
              <div className="py-2">
                <dt className="font-semibold text-slate-900 dark:text-white">Training &amp; Placement Officer (TPO)</dt>
                <dd className="text-slate-600 dark:text-slate-300">Miss Karabee Devi · <span className="font-mono-tabular">9365821286</span> · <span className="font-mono-tabular">devik3204@gmail.com</span></dd>
              </div>
              <div className="py-2">
                <dt className="font-semibold text-slate-900 dark:text-white">Grievance Redressal Convener</dt>
                <dd className="text-slate-600 dark:text-slate-300">Mrs. Bijuli Goswami · <span className="font-mono-tabular">9864013085</span> · <span className="font-mono-tabular">bijuliaei@gmail.com</span></dd>
              </div>
            </dl>
          </section>

          {/* Accessible Campus Location Map Schematic */}
          <section
            aria-labelledby="map-heading"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 id="map-heading" className="font-display text-base font-bold text-slate-900 dark:text-white">
                Campus Location Schematic (East Goalpara – 783121)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {siteConfig.contact.coordinatesPlaceholder}
              </p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-6">
              <svg
                viewBox="0 0 400 220"
                className="w-full h-auto rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                role="img"
                aria-label="Schematic campus locator map for Goalpara Polytechnic at Mornai Road, Beltola Chariali opposite D.N. Singha Stadium and adjacent to ITI Goalpara"
              >
                <path d="M0 45 L400 45" stroke="#94A3B8" strokeWidth="8" fill="none" />
                <path d="M90 0 L90 220" stroke="#CBD5E1" strokeWidth="6" fill="none" />
                <rect x="20" y="75" width="85" height="65" rx="4" fill="#E2E8F0" stroke="#94A3B8" />
                <text x="62" y="105" textAnchor="middle" fill="#334155" fontSize="8" fontWeight="600">D.N. Singha</text>
                <text x="62" y="117" textAnchor="middle" fill="#475569" fontSize="8">Stadium (West)</text>
                <rect x="145" y="70" width="125" height="70" rx="6" fill="#1E3A8A" />
                <text x="207" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">Goalpara Polytechnic</text>
                <text x="207" y="113" textAnchor="middle" fill="#E2E8F0" fontSize="8.5">30 Bighas · Baladmari</text>
                <text x="207" y="126" textAnchor="middle" fill="#BFDBFE" fontSize="8">PIN: 783121</text>
                <rect x="155" y="162" width="105" height="36" rx="4" fill="#E2E8F0" stroke="#94A3B8" />
                <text x="207" y="183" textAnchor="middle" fill="#334155" fontSize="8" fontWeight="600">ITI Goalpara (South)</text>
                <text x="235" y="34" fill="#334155" fontSize="9" fontWeight="600">Beltola Chariali · Mornai Road (North)</text>
              </svg>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3">
                Lightweight vector schematic keeps page weight minimal on low-bandwidth connections while marking verified campus boundaries.
              </p>
            </div>
          </section>
        </div>

        {/* Right: Validated Contact & Feedback Form with Accessible CAPTCHA */}
        <div className="lg:col-span-7">
          <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Enquiry &amp; Feedback Form
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Fields marked with <span className="font-semibold">*</span> are mandatory. Security verification is required per GIGW 3.0.
            </p>

            {submittedRef && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-md border border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:border-emerald-500 p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-slate-900 dark:text-slate-100">
                  <p className="font-bold">Enquiry Validated (Reference Recorded)</p>
                  <p className="mt-1">
                    Reference ID: <span className="font-mono-tabular font-semibold">{submittedRef}</span>. When connected to the institute mail relay on NIC/S3WaaS, submissions dispatch directly to <span className="font-mono-tabular">goalparapolytechnic@gmail.com</span>.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1 text-xs text-red-700 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1 text-xs text-red-700 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono-tabular"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="mt-1 text-xs text-red-700 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1">
                    Category
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    <option>Admissions Enquiry</option>
                    <option>Examination / Results</option>
                    <option>Scholarship Cell</option>
                    <option>Training &amp; Placement / NATS</option>
                    <option>RTI / Grievance</option>
                    <option>Website Accessibility Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1">
                  Message / Feedback <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1 text-xs text-red-700 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Accessible Math CAPTCHA */}
              <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="contact-captcha" className="text-sm font-semibold text-slate-900 dark:text-white">
                    Security Check (CAPTCHA): What is{' '}
                    <span className="font-mono-tabular px-2 py-0.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded">
                      {captcha.a} + {captcha.b}
                    </span>{' '}
                    ? <span aria-hidden="true">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 dark:text-blue-300 hover:underline"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>New Question</span>
                  </button>
                </div>
                <input
                  id="contact-captcha"
                  type="text"
                  inputMode="numeric"
                  required
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  placeholder="Enter numeric sum"
                  aria-invalid={Boolean(errors.captcha)}
                  aria-describedby={errors.captcha ? 'error-captcha' : undefined}
                  className="w-full sm:w-48 px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono-tabular"
                />
                {errors.captcha && (
                  <p id="error-captcha" className="text-xs text-red-700 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.captcha}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors"
              >
                Submit Enquiry
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};
