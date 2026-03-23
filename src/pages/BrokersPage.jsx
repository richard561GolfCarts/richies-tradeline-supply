import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  CheckCircle,
  ClipboardList,
  FileText,
  ShoppingBag,
  DollarSign,
  Headphones,
  BarChart3,
  Settings,
  Zap,
  Megaphone,
  ChevronDown,
  Building2,
  User,
  Mail,
  Phone,
  Globe,
  Hash,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Scroll-reveal                                                      */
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
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const STEPS = [
  {
    icon: ClipboardList,
    title: 'Submit Application',
    description: 'Fill out our broker application form with your company details and wait for approval.',
  },
  {
    icon: FileText,
    title: 'Get Documentation',
    description: 'Receive your broker agreement, wholesale pricing sheet, and onboarding materials.',
  },
  {
    icon: ShoppingBag,
    title: 'Place Orders',
    description: 'Access our real-time inventory and start placing tradeline orders for your clients.',
  },
];

const BENEFITS = [
  {
    icon: DollarSign,
    title: 'Wholesale Pricing',
    description: 'Access exclusive broker-only pricing with significant margins for your business.',
    color: 'bg-sand-100 text-sand-700',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Your own account manager available via phone, email, and chat during business hours.',
    color: 'bg-ocean-100 text-ocean-700',
  },
  {
    icon: BarChart3,
    title: 'Real-time Inventory',
    description: 'Browse and reserve tradelines instantly with live availability and pricing updates.',
    color: 'bg-sky-100 text-sky-700',
  },
  {
    icon: Settings,
    title: 'Custom Solutions',
    description: 'Tailored packages for your clients based on their credit goals and budget.',
    color: 'bg-palm-100 text-palm-700',
  },
  {
    icon: Zap,
    title: 'Priority Processing',
    description: 'Broker orders are processed first with expedited posting timelines.',
    color: 'bg-sunset-100 text-sunset-700',
  },
  {
    icon: Megaphone,
    title: 'Marketing Materials',
    description: 'Co-branded materials, landing pages, and educational content for your audience.',
    color: 'bg-coral-100 text-coral-700',
  },
];

const FAQS = [
  {
    q: 'What are the requirements to become a broker?',
    a: 'We require a registered business entity, a professional website, and at least 6 months of experience in the credit industry. You will also need to sign our broker agreement and complete an onboarding call.',
  },
  {
    q: 'How much can I earn as a broker?',
    a: 'Earnings depend on volume. Our brokers typically earn $200 to $600+ per tradeline sold. High-volume brokers receive additional tier discounts, increasing margins even further.',
  },
  {
    q: 'How quickly do tradelines post to the credit report?',
    a: 'Most tradelines post within one to two statement cycles (approximately 15 to 45 days). Broker orders receive priority processing to minimize wait times.',
  },
  {
    q: 'Is there a minimum order requirement?',
    a: 'There is no minimum order for active brokers. However, to maintain your broker account in good standing, we do ask for at least one order per quarter.',
  },
];

const VOLUME_OPTIONS = [
  'Select volume...',
  '1 - 5 per month',
  '6 - 15 per month',
  '16 - 30 per month',
  '31 - 50 per month',
  '50+ per month',
];

/* ------------------------------------------------------------------ */
/*  FAQ Accordion Item                                                 */
/* ------------------------------------------------------------------ */
function FaqItem({ q, a, isOpen, onToggle }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden transition-colors hover:border-ocean-300">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50 transition"
      >
        <span className="text-base font-semibold text-gray-800 pr-4">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-ocean-500 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        style={{ maxHeight: height }}
        className="overflow-hidden transition-all duration-300 ease-in-out"
      >
        <div ref={contentRef} className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
          {a}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function BrokersPage() {
  const [form, setForm] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    website: '',
    volume: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.company.trim()) errs.company = 'Company name is required';
    if (!form.contact.trim()) errs.contact = 'Contact name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  return (
    <>
      {/* ---- Hero + Form ---- */}
      <section className="relative bg-gradient-to-br from-ocean-700 via-ocean-600 to-ocean-800 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sand-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <Reveal>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                  Broker Tradelines to Your Clients
                </h1>
              </Reveal>
              <Reveal delay={150}>
                <p className="mt-6 text-lg md:text-xl text-ocean-100 max-w-xl">
                  Sign up for wholesale tradelines access and grow your credit
                  services business with our partnership program.
                </p>
              </Reveal>
            </div>

            {/* Right: Form */}
            <Reveal delay={200}>
              <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-palm-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Application Received!
                    </h3>
                    <p className="text-gray-600">
                      Our broker team will review your application and reach out
                      within 1-2 business days.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">
                      Broker Application
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                      Apply for a wholesale broker account today.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Company Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name
                        </label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Acme Credit Services"
                            className={`w-full rounded-lg border ${
                              errors.company
                                ? 'border-red-400 focus:ring-red-300'
                                : 'border-gray-300 focus:ring-ocean-400'
                            } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                          />
                        </div>
                        {errors.company && (
                          <p className="text-xs text-red-500 mt-1">{errors.company}</p>
                        )}
                      </div>

                      {/* Contact Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            name="contact"
                            value={form.contact}
                            onChange={handleChange}
                            placeholder="Jane Smith"
                            className={`w-full rounded-lg border ${
                              errors.contact
                                ? 'border-red-400 focus:ring-red-300'
                                : 'border-gray-300 focus:ring-ocean-400'
                            } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                          />
                        </div>
                        {errors.contact && (
                          <p className="text-xs text-red-500 mt-1">{errors.contact}</p>
                        )}
                      </div>

                      {/* Email + Phone */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="email"
                              name="email"
                              value={form.email}
                              onChange={handleChange}
                              placeholder="jane@acme.com"
                              className={`w-full rounded-lg border ${
                                errors.email
                                  ? 'border-red-400 focus:ring-red-300'
                                  : 'border-gray-300 focus:ring-ocean-400'
                              } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                            />
                          </div>
                          {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="tel"
                              name="phone"
                              value={form.phone}
                              onChange={handleChange}
                              placeholder="(555) 987-6543"
                              className={`w-full rounded-lg border ${
                                errors.phone
                                  ? 'border-red-400 focus:ring-red-300'
                                  : 'border-gray-300 focus:ring-ocean-400'
                              } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      {/* Website */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Website{' '}
                          <span className="text-gray-400 font-normal">(optional)</span>
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="url"
                            name="website"
                            value={form.website}
                            onChange={handleChange}
                            placeholder="https://acmecredit.com"
                            className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition"
                          />
                        </div>
                      </div>

                      {/* Volume */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          How many tradelines do you sell per month?
                        </label>
                        <div className="relative">
                          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <select
                            name="volume"
                            value={form.volume}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-10 pr-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-transparent transition appearance-none"
                          >
                            {VOLUME_OPTIONS.map((v) => (
                              <option key={v} value={v === VOLUME_OPTIONS[0] ? '' : v}>
                                {v}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98]"
                      >
                        <Send className="w-4 h-4" />
                        Submit Application
                      </button>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- 3-Step Process ---- */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                How It Works
              </h2>
              <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
                Getting started as a broker takes just three simple steps.
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-ocean-300 via-ocean-400 to-ocean-300" />

            <div className="grid md:grid-cols-3 gap-10">
              {STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 150}>
                  <div className="relative text-center">
                    {/* Step number circle */}
                    <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-ocean-500 to-ocean-700 shadow-lg mb-6 z-10">
                      <step.icon className="w-10 h-10 text-white" />
                      <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-sunset-500 text-white text-xs font-bold flex items-center justify-center shadow">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Benefits Grid ---- */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <p className="text-sm font-bold text-ocean-600 uppercase tracking-widest mb-2">
                Tradeline Selling Benefits
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Why Partner With Us?
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 100}>
                <div className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-ocean-200 hover:shadow-lg transition-all duration-300">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${b.color} mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <b.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {b.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-gray-500">
                Common questions about our broker program.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <Reveal key={i} delay={i * 100}>
                <FaqItem
                  q={faq.q}
                  a={faq.a}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
