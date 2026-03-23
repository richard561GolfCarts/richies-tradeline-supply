import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  CheckCircle,
  Lock,
  Eye,
  Search,
  CreditCard,
  TrendingUp,
  ArrowRight,
  Users,
  BarChart3,
  Award,
  Clock,
  Waves,
  Sun,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Intersection-Observer hook for scroll-triggered animations         */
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
/*  Stat counter component                                             */
/* ------------------------------------------------------------------ */
function StatItem({ value, label, icon: Icon }) {
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <Icon className="w-8 h-8 text-ocean-300 mb-1" />
      <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        {value}
      </span>
      <span className="text-ocean-200 text-sm sm:text-base">{label}</span>
    </div>
  );
}

/* ================================================================== */
/*  HomePage                                                           */
/* ================================================================== */
export default function HomePage() {
  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative min-h-screen sm:min-h-[80vh] flex items-end sm:items-center justify-center overflow-hidden">
        {/* Sailboat hero background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-sailboat.png')" }}
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-900/50 via-ocean-800/35 to-ocean-900/55" />

        {/* Wave decoration at bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" className="w-full h-auto fill-white">
            <path d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,80 1440,64 L1440,120 L0,120 Z" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-8 pb-36 sm:pb-16 text-center">
          <Reveal>
            <div className="hidden sm:inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-6 border border-white/20">
              <Sun className="w-4 h-4 text-sand-400" />
              <span className="text-white/90 text-sm font-medium">
                South Florida's Premier Tradeline Provider
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5">
              Tradelines{' '}
              <span className="bg-gradient-to-r from-sand-300 to-sunset-300 bg-clip-text text-transparent">
                Made Easy
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-base sm:text-lg text-ocean-100 max-w-2xl mx-auto mb-8 leading-relaxed">
              Richie's Trade Line Supply Company is South Florida's premier
              source for authorized user tradelines. We help deliver equal
              credit opportunity.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/buy-tradelines"
                className="inline-flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg shadow-sunset-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-sunset-500/40"
              >
                See Tradelines
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl text-lg border border-white/25 transition-all duration-300 hover:scale-105"
              >
                Learn More
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TRUST BAR                                                    */}
      {/* ============================================================ */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Shield, label: 'Guaranteed to Post' },
                { icon: CheckCircle, label: '3 Credit Bureaus' },
                { icon: Lock, label: 'Low Utilization' },
                { icon: Eye, label: 'Secure & Confidential' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center gap-3 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-ocean-50 flex items-center justify-center group-hover:bg-ocean-100 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-ocean-600" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-gray-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PROVIDING EQUAL OPPORTUNITY                                  */}
      {/* ============================================================ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <span className="inline-block text-ocean-600 font-bold text-sm uppercase tracking-widest mb-4">
                Our Purpose
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Providing Equal Credit Opportunity
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                For decades, access to high-quality tradelines was reserved for
                the privileged few who could leverage personal connections to
                improve their credit profiles. Richie's Trade Line Supply
                Company levels the playing field, giving every American the
                chance to build strong credit through authorized user tradelines.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe that credit-building tools should be accessible to
                everyone, regardless of background or socioeconomic status. Our
                platform connects buyers with carefully vetted tradeline
                sellers, ensuring safety, transparency, and results.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="relative">
              {/* Decorative gradient card */}
              <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-ocean-500 via-sky-400 to-palm-400 p-1 shadow-2xl shadow-ocean-500/20">
                <div className="w-full h-full rounded-3xl bg-gradient-to-br from-ocean-600 via-sky-500 to-palm-500 flex flex-col items-center justify-center text-white p-10">
                  <Waves className="w-16 h-16 mb-6 opacity-80" />
                  <span className="text-5xl font-extrabold mb-2">100%</span>
                  <span className="text-xl font-semibold text-white/90 text-center">
                    Committed to Equal Credit Access
                  </span>
                  <div className="mt-8 flex gap-3">
                    <div className="w-3 h-3 rounded-full bg-sand-400" />
                    <div className="w-3 h-3 rounded-full bg-sunset-400" />
                    <div className="w-3 h-3 rounded-full bg-coral-400" />
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-sunset-400/20 rounded-2xl blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-palm-400/20 rounded-2xl blur-xl" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  OPPORTUNITIES FOR PARTICIPANTS — newspaper callout           */}
      {/* ============================================================ */}
      <section className="bg-sand-400 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <span className="inline-block text-sand-900 font-bold text-xs uppercase tracking-[0.25em] mb-4">
              Opportunities for Participants
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Tradelines Are Now Available To Everyone,{' '}
              <span className="underline decoration-sunset-500 decoration-4 underline-offset-4">
                Not Just The Privileged
              </span>
            </h2>
            <p className="text-gray-800 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              The authorized user tradeline market provides a legitimate pathway
              for consumers to improve their credit profiles quickly and
              effectively. Don't miss your opportunity.
            </p>
            <Link
              to="/buy-tradelines"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Read More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  HOW IT WORKS — 3 STEPS                                      */}
      {/* ============================================================ */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block text-ocean-600 font-bold text-sm uppercase tracking-widest mb-4">
                Simple Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                How It Works
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                icon: Search,
                title: 'Choose Your Tradelines',
                desc: 'Browse our extensive marketplace of high-quality tradelines. Filter by credit limit, age, and price to find the perfect fit for your goals.',
              },
              {
                step: 2,
                icon: CreditCard,
                title: 'Complete Your Purchase',
                desc: 'Securely purchase your selected tradelines through our encrypted platform. Our checkout is fast, simple, and completely confidential.',
              },
              {
                step: 3,
                icon: TrendingUp,
                title: 'Watch Your Credit Grow',
                desc: 'Sit back as your new tradeline is added to your credit profile. Most tradelines post within 1-2 billing cycles across all 3 bureaus.',
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <Reveal key={step} delay={step * 150}>
                <div className="relative bg-ocean-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full group">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-8 w-10 h-10 rounded-xl bg-ocean-600 text-white flex items-center justify-center font-extrabold text-lg shadow-md group-hover:bg-sunset-500 transition-colors duration-300">
                    {step}
                  </div>
                  <div className="mt-4 mb-5">
                    <Icon className="w-10 h-10 text-ocean-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STATS SECTION                                                */}
      {/* ============================================================ */}
      <section className="bg-ocean-700 py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
              <StatItem
                value="10,000+"
                label="Customers Served"
                icon={Users}
              />
              <StatItem
                value="500+"
                label="Active Tradelines"
                icon={BarChart3}
              />
              <StatItem
                value="99.8%"
                label="Post Rate"
                icon={Award}
              />
              <StatItem
                value="15+"
                label="Years Experience"
                icon={Clock}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA SECTION                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-r from-sunset-500 to-coral-500 py-20 lg:py-28 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to Boost Your Credit?
            </h2>
            <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Whether you're looking to buy tradelines or sell your credit
              history, Richie's Trade Line Supply Company has you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/buy-tradelines"
                className="inline-flex items-center justify-center gap-2 bg-white text-sunset-600 font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Buy Tradelines
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/sell-tradelines"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-xl text-lg border border-white/30 transition-all duration-300 hover:scale-105"
              >
                Sell Tradelines
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
