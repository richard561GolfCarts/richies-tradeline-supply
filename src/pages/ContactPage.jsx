import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Scroll-reveal utility                                              */
/* ------------------------------------------------------------------ */
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-8 transition-all duration-700 ease-out [&.revealed]:opacity-100 [&.revealed]:translate-y-0 ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Subject options                                                    */
/* ------------------------------------------------------------------ */
const SUBJECTS = [
  'General Inquiry',
  'Buy Tradelines',
  'Sell Tradelines',
  'Broker Partnership',
  'Billing / Payments',
  'Technical Support',
  'Other',
];

/* ================================================================== */
/*  ContactPage                                                        */
/* ================================================================== */
export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required.';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required.';
    if (!form.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.subject) errs.subject = 'Please select a subject.';
    if (!form.message.trim()) errs.message = 'Message cannot be empty.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const inputBase =
    'w-full rounded-lg border px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400';

  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative flex items-center justify-center bg-gradient-to-r from-ocean-800 to-ocean-600 py-28 md:py-36 overflow-hidden">
        {/* decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-ocean-400/10 blur-3xl" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
            CONTACT US
          </h1>
          <p className="text-ocean-200 text-lg max-w-xl mx-auto">
            We'd love to hear from you. Reach out and our team will get back to
            you promptly.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TWO-COLUMN LAYOUT                                           */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* ---------- LEFT COLUMN ---------- */}
          <Reveal>
            <div className="space-y-8">
              {/* Company name / logo text */}
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-sunset-500 leading-tight">
                  Richie's Trade Line
                  <br />
                  Supply Company
                </h2>
                <div className="mt-1 h-1 w-24 rounded bg-gradient-to-r from-sunset-400 to-sunset-600" />
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ocean-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-ocean-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Our Office</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    1234 Ocean Drive, Suite 100
                    <br />
                    Miami, FL 33139, U.S.A.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ocean-100 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-ocean-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Phone</p>
                  <a
                    href="tel:3055557424"
                    className="text-ocean-600 hover:text-ocean-800 text-sm font-medium transition"
                  >
                    305-555-RICH (305-555-7424)
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ocean-100 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-ocean-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Email</p>
                  <a
                    href="mailto:info@richietradelines.com"
                    className="text-ocean-600 hover:text-ocean-800 text-sm font-medium transition"
                  >
                    info@richietradelines.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ocean-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-ocean-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Business Hours</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Mon &ndash; Fri: 9 AM &ndash; 6 PM EST
                    <br />
                    Sat: 10 AM &ndash; 2 PM EST
                  </p>
                </div>
              </div>

              {/* Large decorative logo text */}
              <div className="pt-4 select-none">
                <span className="text-6xl sm:text-7xl font-black text-sunset-500/20 leading-none tracking-tighter">
                  RTLS
                </span>
              </div>
            </div>
          </Reveal>

          {/* ---------- RIGHT COLUMN (Form) ---------- */}
          <Reveal delay={150}>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
              {submitted ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-palm-100 flex items-center justify-center">
                    <Send className="w-7 h-7 text-palm-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600">
                    We will get to your issues as quickly as possible.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    Questions? Email us!
                  </h3>
                  <p className="text-gray-500 text-sm mb-8">
                    We will get to your issues as quickly as possible.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Name row */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          placeholder="John"
                          className={`${inputBase} ${errors.firstName ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          placeholder="Doe"
                          className={`${inputBase} ${errors.lastName ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className={`${inputBase} ${errors.email ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Subject
                      </label>
                      <div className="relative">
                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={`${inputBase} appearance-none pr-10 ${errors.subject ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                        >
                          <option value="">Select a subject...</option>
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                      {errors.subject && (
                        <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="How can we help you?"
                        className={`${inputBase} resize-none ${errors.message ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-sunset-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-sunset-500/30 active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FLOATING PHONE WIDGET                                       */}
      {/* ============================================================ */}
      <Reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-gradient-to-r from-ocean-700 to-ocean-600 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">Call Us Anytime</p>
                <p className="text-ocean-200 text-sm">
                  Mon &ndash; Fri 9 AM &ndash; 6 PM EST &bull; Sat 10 AM &ndash; 2 PM EST
                </p>
              </div>
            </div>
            <a
              href="tel:3055557424"
              className="bg-sunset-500 hover:bg-sunset-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl active:scale-[0.98] whitespace-nowrap"
            >
              305-555-RICH (7424)
            </a>
          </div>
        </div>
      </Reveal>

      {/* ============================================================ */}
      {/*  MAP PLACEHOLDER                                             */}
      {/* ============================================================ */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
            {/* Map placeholder */}
            <div className="bg-gray-200 h-72 sm:h-96 flex flex-col items-center justify-center gap-4">
              <MapPin className="w-12 h-12 text-gray-400" />
              <p className="text-gray-500 font-semibold text-lg">Miami, FL</p>
              <p className="text-gray-400 text-sm">Google Maps placeholder</p>
            </div>
            {/* Directions bar */}
            <div className="bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-gray-700 font-medium text-sm">
                1234 Ocean Drive, Suite 100, Miami, FL 33139
              </p>
              <a
                href="https://maps.google.com/?q=1234+Ocean+Drive+Miami+FL+33139"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ocean-600 hover:bg-ocean-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors duration-200 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
