import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  X,
  Star,
  Zap,
  Crown,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Shield,
  CreditCard,
  Users,
  Headphones,
  MessageSquare,
  Settings,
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
/*  Pricing data                                                       */
/* ------------------------------------------------------------------ */
const TIERS = [
  {
    name: 'Starter',
    price: '$299 - $599',
    tagline: 'Perfect for first-time buyers',
    accent: 'ocean',
    icon: Star,
    popular: false,
    features: [
      '1 Tradeline',
      'Up to $10K credit limit',
      '2+ years age',
      '2 bureau posting',
      'Email support',
    ],
    cta: 'Get Started',
    ctaLink: '/buy-tradelines',
  },
  {
    name: 'Professional',
    price: '$599 - $999',
    tagline: 'Best value for credit building',
    accent: 'sunset',
    icon: Zap,
    popular: true,
    features: [
      '2-3 Tradelines',
      'Up to $25K credit limit',
      '5+ years age',
      '2 bureau posting',
      'Priority support',
      'Free consultation',
    ],
    cta: 'Choose Plan',
    ctaLink: '/buy-tradelines',
  },
  {
    name: 'Enterprise',
    price: '$999 - $1,499+',
    tagline: 'Maximum impact package',
    accent: 'sand',
    icon: Crown,
    popular: false,
    features: [
      '4+ Tradelines',
      'Up to $50K+ credit limit',
      '10+ years age',
      '2 bureau posting',
      'Dedicated account manager',
      'Custom tradeline selection',
      'Broker pricing available',
    ],
    cta: 'Contact Sales',
    ctaLink: '/contact',
  },
];

const COMPARISON = [
  {
    feature: 'Number of Tradelines',
    starter: '1',
    professional: '2-3',
    enterprise: '4+',
  },
  {
    feature: 'Credit Limit Range',
    starter: 'Up to $10K',
    professional: 'Up to $25K',
    enterprise: '$50K+',
  },
  {
    feature: 'Account Age',
    starter: '2+ years',
    professional: '5+ years',
    enterprise: '10+ years',
  },
  {
    feature: 'Bureau Posting',
    starter: true,
    professional: true,
    enterprise: true,
  },
  {
    feature: 'Support Level',
    starter: 'Email',
    professional: 'Priority',
    enterprise: 'Dedicated Manager',
  },
  {
    feature: 'Consultation',
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: 'Custom Selection',
    starter: false,
    professional: false,
    enterprise: true,
  },
];

const FAQS = [
  {
    q: 'Can I upgrade my package?',
    a: 'Absolutely! You can upgrade your package at any time. Contact our team and we will apply a prorated credit from your current plan toward the upgrade. We make it seamless so you never miss a reporting cycle.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), ACH bank transfers, Zelle, and wire transfers. All payments are processed through our secure, PCI-compliant payment gateway.',
  },
  {
    q: 'Is there a money-back guarantee?',
    a: 'Yes. If the tradeline does not post to the agreed-upon bureaus within the specified timeframe, we offer a full refund or a replacement tradeline at no additional cost. Your satisfaction is our priority.',
  },
  {
    q: 'Do you offer broker pricing?',
    a: 'We do! We have a dedicated broker program with volume discounts, white-label options, and priority fulfillment. Visit our Brokers page or contact our sales team to learn more about partnership opportunities.',
  },
];

/* ------------------------------------------------------------------ */
/*  Accent color map helper                                            */
/* ------------------------------------------------------------------ */
const accentMap = {
  ocean: {
    badge: 'bg-ocean-100 text-ocean-700',
    border: 'border-ocean-200',
    ring: 'ring-ocean-500',
    iconBg: 'bg-ocean-100',
    iconText: 'text-ocean-600',
    btn: 'bg-ocean-500 hover:bg-ocean-600 shadow-ocean-500/25 hover:shadow-ocean-500/30',
    btnOutline: 'border-2 border-ocean-500 text-ocean-600 hover:bg-ocean-50',
    header: 'from-ocean-500 to-ocean-600',
    check: 'text-ocean-500',
  },
  sunset: {
    badge: 'bg-sunset-100 text-sunset-700',
    border: 'border-sunset-200',
    ring: 'ring-sunset-500',
    iconBg: 'bg-sunset-100',
    iconText: 'text-sunset-600',
    btn: 'bg-sunset-500 hover:bg-sunset-600 shadow-sunset-500/25 hover:shadow-sunset-500/30',
    btnOutline: 'border-2 border-sunset-500 text-sunset-600 hover:bg-sunset-50',
    header: 'from-sunset-500 to-sunset-600',
    check: 'text-sunset-500',
  },
  sand: {
    badge: 'bg-sand-100 text-sand-700',
    border: 'border-sand-200',
    ring: 'ring-sand-500',
    iconBg: 'bg-sand-100',
    iconText: 'text-sand-600',
    btn: 'bg-sand-500 hover:bg-sand-600 shadow-sand-500/25 hover:shadow-sand-500/30',
    btnOutline: 'border-2 border-sand-500 text-sand-600 hover:bg-sand-50',
    header: 'from-sand-500 to-sand-600',
    check: 'text-sand-500',
  },
};

/* ================================================================== */
/*  PricingPage                                                        */
/* ================================================================== */
export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative flex items-center justify-center bg-gradient-to-br from-ocean-700 to-sky-600 py-28 md:py-36 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
            Pricing
          </h1>
          <p className="text-sky-200 text-lg max-w-xl mx-auto">
            Transparent pricing for every budget
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PRICING TIERS                                               */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier, i) => {
            const a = accentMap[tier.accent];
            const Icon = tier.icon;
            return (
              <Reveal key={tier.name} delay={i * 120}>
                <div
                  className={`relative bg-white rounded-2xl shadow-xl border ${
                    tier.popular
                      ? `${a.border} ring-2 ${a.ring}`
                      : 'border-gray-100'
                  } flex flex-col h-full overflow-hidden`}
                >
                  {/* Popular badge */}
                  {tier.popular && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-gradient-to-r from-sunset-500 to-sunset-600 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-bl-xl">
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Header */}
                  <div className="p-8 pb-6">
                    <div className={`w-12 h-12 rounded-xl ${a.iconBg} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${a.iconText}`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {tier.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4">{tier.tagline}</p>
                    <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                      {tier.price}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="mx-8 h-px bg-gray-100" />

                  {/* Features */}
                  <div className="p-8 pt-6 flex-1">
                    <ul className="space-y-3">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${a.check}`} />
                          <span className="text-gray-700 text-sm">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="p-8 pt-0">
                    <Link
                      to={tier.ctaLink}
                      className={`w-full flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-[0.98] ${
                        tier.popular
                          ? `${a.btn} text-white shadow-lg`
                          : a.btnOutline
                      }`}
                    >
                      {tier.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  COMPARISON TABLE                                            */}
      {/* ============================================================ */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-10">
            Feature Comparison
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 font-semibold text-gray-600 w-1/4">
                    Feature
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-ocean-600">
                    Starter
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-sunset-600">
                    Professional
                  </th>
                  <th className="text-center px-6 py-4 font-semibold text-sand-600">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-gray-100 ${
                      i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {row.feature}
                    </td>
                    {['starter', 'professional', 'enterprise'].map((tier) => (
                      <td key={tier} className="px-6 py-4 text-center">
                        {typeof row[tier] === 'boolean' ? (
                          row[tier] ? (
                            <Check className="w-5 h-5 text-palm-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{row[tier]}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Reveal>

      {/* ============================================================ */}
      {/*  FAQ SECTION                                                 */}
      {/* ============================================================ */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-center mb-10">
              Have more questions?{' '}
              <Link
                to="/contact"
                className="text-ocean-600 hover:text-ocean-800 font-medium underline underline-offset-2 transition"
              >
                Contact us
              </Link>
            </p>
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <Reveal key={i} delay={i * 80}>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50 transition"
                    >
                      <span className="font-semibold text-gray-900">{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 flex-shrink-0 text-ocean-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 flex-shrink-0 text-gray-400" />
                      )}
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  BOTTOM CTA                                                  */}
      {/* ============================================================ */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="bg-gradient-to-r from-ocean-700 to-sky-600 rounded-2xl p-10 sm:p-14 text-center text-white shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Not sure which plan is right for you?
            </h2>
            <p className="text-ocean-200 max-w-lg mx-auto mb-8">
              Our credit specialists will help you choose the perfect tradeline
              package for your goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="bg-sunset-500 hover:bg-sunset-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg shadow-sunset-500/25 transition-all duration-200 hover:shadow-xl active:scale-[0.98]"
              >
                Talk to a Specialist
              </Link>
              <Link
                to="/buy-tradelines"
                className="border-2 border-white/30 hover:border-white/60 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                Browse Tradelines
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
