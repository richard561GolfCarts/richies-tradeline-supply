import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  ShieldCheck,
  Lightbulb,
  HeartHandshake,
  ArrowRight,
  Star,
  Target,
  Compass,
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

/* ================================================================== */
/*  AboutPage                                                          */
/* ================================================================== */
export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO BANNER                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-ocean-800 to-ocean-600 py-28 lg:py-36 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-ocean-400/10 blur-3xl pointer-events-none" />

        {/* Wave at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full h-auto fill-sand-400">
            <path d="M0,40 C480,80 960,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              About{' '}
              <span className="bg-gradient-to-r from-sand-300 to-sunset-300 bg-clip-text text-transparent">
                Richie's Trade Line Supply Company
              </span>
              , LLC
            </h1>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TRUST BANNER                                                 */}
      {/* ============================================================ */}
      <section className="bg-sand-400 py-6">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-wide uppercase">
              The Industry's Most Trusted Source.{' '}
              <span className="text-ocean-700">
                Richie's Trade Line Supply Co.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ABOUT US SECTION                                             */}
      {/* ============================================================ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block text-ocean-600 font-bold text-sm uppercase tracking-widest mb-4">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8">
                About Us
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
                Richie's Trade Line Supply Company, LLC is the leading niche
                fintech platform designed exclusively for the tradeline
                industry. Over the years we have built the highest quality
                peer-to-peer tradeline marketplace, servicing direct-to-consumer
                businesses and supporting the secondary tradeline reseller
                market.
              </p>
            </div>
          </Reveal>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mb-16">
            <div className="h-px w-16 bg-ocean-200" />
            <Star className="w-5 h-5 text-sand-500" />
            <div className="h-px w-16 bg-ocean-200" />
          </div>

          {/* Mission & Vision side by side on large screens */}
          <div className="grid lg:grid-cols-2 gap-10">
            <Reveal delay={100}>
              <div className="bg-ocean-50 rounded-2xl p-8 lg:p-10 h-full border border-ocean-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-ocean-600 flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900">
                    Our Mission
                  </h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Richie's Trade Line Supply Company, LLC aims to reduce
                  financial inequalities and promote equal credit opportunity by
                  advocating for the rights of our clients to have access to the
                  same credit-building techniques that many others have had
                  access to for over 40 years.
                </p>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="bg-sky-50 rounded-2xl p-8 lg:p-10 h-full border border-sky-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-sky-600 flex items-center justify-center">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900">
                    Our Vision
                  </h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Richie's Trade Line Supply Company, LLC seeks to enlighten and
                  empower all Americans with financial knowledge and access to
                  resources that historically have only been available to
                  affluent members of society.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  VALUES GRID                                                  */}
      {/* ============================================================ */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block text-ocean-600 font-bold text-sm uppercase tracking-widest mb-4">
                What Drives Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                Our Core Values
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Eye,
                title: 'Transparency',
                color: 'ocean',
                desc: 'We believe in open communication and honest business practices. Every tradeline listing is accurate, every fee is disclosed upfront, and every client knows exactly what to expect.',
              },
              {
                icon: ShieldCheck,
                title: 'Integrity',
                color: 'sky',
                desc: 'We operate with the highest ethical standards. Our vetting process ensures that every participant in our marketplace meets strict compliance and quality benchmarks.',
              },
              {
                icon: Lightbulb,
                title: 'Innovation',
                color: 'sunset',
                desc: 'We continuously improve our platform and processes to deliver the best possible experience. Technology powers our marketplace and drives efficiency at every step.',
              },
              {
                icon: HeartHandshake,
                title: 'Community',
                color: 'palm',
                desc: 'We are committed to the financial well-being of the communities we serve. By promoting equal credit access, we help build stronger neighborhoods and brighter futures.',
              },
            ].map(({ icon: Icon, title, color, desc }, idx) => {
              const colorMap = {
                ocean: {
                  bg: 'bg-ocean-50',
                  iconBg: 'bg-ocean-600',
                  border: 'border-ocean-100',
                },
                sky: {
                  bg: 'bg-sky-50',
                  iconBg: 'bg-sky-600',
                  border: 'border-sky-100',
                },
                sunset: {
                  bg: 'bg-sunset-50',
                  iconBg: 'bg-sunset-600',
                  border: 'border-sunset-100',
                },
                palm: {
                  bg: 'bg-palm-50',
                  iconBg: 'bg-palm-600',
                  border: 'border-palm-100',
                },
              };
              const c = colorMap[color];
              return (
                <Reveal key={title} delay={idx * 120}>
                  <div
                    className={`${c.bg} border ${c.border} rounded-2xl p-7 h-full hover:shadow-lg transition-shadow duration-300 group`}
                  >
                    <div
                      className={`w-14 h-14 rounded-xl ${c.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA SECTION                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-r from-ocean-700 to-sky-600 py-20 lg:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
              Ready to Get Started?
            </h2>
            <p className="text-ocean-100 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join thousands of satisfied clients who have trusted Richie's
              Trade Line Supply Company to help them build stronger credit
              profiles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/tradelines"
                className="inline-flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg shadow-sunset-500/30 transition-all duration-300 hover:scale-105"
              >
                Browse Tradelines
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-xl text-lg border border-white/25 transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
