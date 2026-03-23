import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShieldCheck,
  Zap,
  CalendarCheck,
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  Phone,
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
/*  Benefits data                                                      */
/* ------------------------------------------------------------------ */
const BENEFITS = [
  {
    icon: DollarSign,
    title: 'Passive Income',
    description:
      'Earn money simply by adding authorized users to your existing credit cards. No extra effort required once set up.',
    color: 'bg-sand-100 text-sand-700',
  },
  {
    icon: ShieldCheck,
    title: 'No Risk to Your Credit',
    description:
      'Authorized users cannot make charges on your account. Your credit score and account remain fully protected.',
    color: 'bg-palm-100 text-palm-700',
  },
  {
    icon: Zap,
    title: 'Easy Process',
    description:
      'We handle everything from finding buyers to removing authorized users. You just sit back and earn.',
    color: 'bg-sky-100 text-sky-700',
  },
  {
    icon: CalendarCheck,
    title: 'Weekly Payments',
    description:
      'Get paid every week via direct deposit. No waiting around for your earnings to arrive.',
    color: 'bg-coral-100 text-coral-700',
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function SellTradelinesPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    agreed: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Enter a valid email';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    if (!form.agreed) errs.agreed = 'You must agree to the terms';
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
      <section className="relative bg-gradient-to-br from-sky-600 via-sky-500 to-ocean-600 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-sunset-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-palm-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <Reveal>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                  Earn a Side Income by Selling Authorized User Tradelines
                </h1>
              </Reveal>
              <Reveal delay={150}>
                <p className="mt-6 text-lg md:text-xl text-sky-100 max-w-xl">
                  Get a quote to find out how much you could earn by selling
                  authorized user tradelines.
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
                      Thank You!
                    </h3>
                    <p className="text-gray-600">
                      We have received your information and will be in touch
                      shortly with your personalized quote.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">
                      Get Your Free Quote
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                      Fill out the form and we will reach out with pricing details.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* First / Last name */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              name="firstName"
                              value={form.firstName}
                              onChange={handleChange}
                              placeholder="John"
                              className={`w-full rounded-lg border ${
                                errors.firstName
                                  ? 'border-red-400 focus:ring-red-300'
                                  : 'border-gray-300 focus:ring-ocean-400'
                              } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                            />
                          </div>
                          {errors.firstName && (
                            <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                              type="text"
                              name="lastName"
                              value={form.lastName}
                              onChange={handleChange}
                              placeholder="Doe"
                              className={`w-full rounded-lg border ${
                                errors.lastName
                                  ? 'border-red-400 focus:ring-red-300'
                                  : 'border-gray-300 focus:ring-ocean-400'
                              } bg-gray-50 pl-10 pr-3 py-2.5 text-sm focus:ring-2 focus:border-transparent transition`}
                            />
                          </div>
                          {errors.lastName && (
                            <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
                          )}
                        </div>
                      </div>

                      {/* Email */}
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
                            placeholder="john@example.com"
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

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="(555) 123-4567"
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

                      {/* Agree */}
                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          name="agreed"
                          id="agreed"
                          checked={form.agreed}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-ocean-600 focus:ring-ocean-400"
                        />
                        <label htmlFor="agreed" className="text-sm text-gray-600">
                          I agree to the{' '}
                          <Link
                            to="/terms"
                            className="text-ocean-600 hover:text-ocean-800 underline"
                          >
                            terms and conditions
                          </Link>
                        </label>
                      </div>
                      {errors.agreed && (
                        <p className="text-xs text-red-500 -mt-2">{errors.agreed}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98]"
                      >
                        <Send className="w-4 h-4" />
                        Submit
                      </button>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Notice ---- */}
      <section className="bg-sand-50 border-y border-sand-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-sand-600 mt-0.5 shrink-0" />
          <p className="text-sm text-sand-800">
            <span className="font-bold">NOTICE:</span> At this time we are only
            accepting Credit Cards that are 2 years old or older. Your card must
            also have a limit of $5,000 or more.
          </p>
        </div>
      </section>

      {/* ---- Benefits ---- */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Why Sell With Us?
              </h2>
              <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
                Thousands of cardholders already earn extra income every month through our platform.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 120}>
                <div className="group text-center p-8 rounded-2xl border border-gray-100 hover:border-ocean-200 hover:shadow-lg transition-all duration-300">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${b.color} mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <b.icon className="w-7 h-7" />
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
    </>
  );
}
