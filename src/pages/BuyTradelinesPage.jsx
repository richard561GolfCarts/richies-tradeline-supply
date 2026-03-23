import { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  CreditCard,
  Calendar,
  DollarSign,
  Percent,
  Star,
  Leaf,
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
/*  Sample tradeline data                                              */
/* ------------------------------------------------------------------ */
const TRADELINES = [
  {
    id: 1,
    bank: 'Chase',
    cardName: 'Sapphire Preferred',
    creditLimit: 25000,
    age: 12,
    price: 899,
    utilization: 3,
    badge: 'Best Seller',
  },
  {
    id: 2,
    bank: 'American Express',
    cardName: 'Platinum Card',
    creditLimit: 50000,
    age: 18,
    price: 1299,
    utilization: 5,
    badge: 'Low Utilization',
  },
  {
    id: 3,
    bank: 'Capital One',
    cardName: 'Venture Rewards',
    creditLimit: 15000,
    age: 6,
    price: 499,
    utilization: 8,
    badge: null,
  },
  {
    id: 4,
    bank: 'Discover',
    cardName: 'It Cash Back',
    creditLimit: 10000,
    age: 4,
    price: 399,
    utilization: 12,
    badge: null,
  },
  {
    id: 5,
    bank: 'Citi',
    cardName: 'Double Cash',
    creditLimit: 20000,
    age: 8,
    price: 599,
    utilization: 2,
    badge: 'Low Utilization',
  },
  {
    id: 6,
    bank: 'Chase',
    cardName: 'Freedom Unlimited',
    creditLimit: 12000,
    age: 10,
    price: 699,
    utilization: 6,
    badge: 'Best Seller',
  },
  {
    id: 7,
    bank: 'Bank of America',
    cardName: 'Cash Rewards',
    creditLimit: 8000,
    age: 3,
    price: 349,
    utilization: 15,
    badge: null,
  },
  {
    id: 8,
    bank: 'American Express',
    cardName: 'Gold Card',
    creditLimit: 35000,
    age: 22,
    price: 1499,
    utilization: 1,
    badge: 'Low Utilization',
  },
  {
    id: 9,
    bank: 'Wells Fargo',
    cardName: 'Active Cash',
    creditLimit: 18000,
    age: 15,
    price: 799,
    utilization: 4,
    badge: 'Best Seller',
  },
];

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $500', min: 0, max: 499 },
  { label: '$500 - $799', min: 500, max: 799 },
  { label: '$800 - $1,099', min: 800, max: 1099 },
  { label: '$1,100+', min: 1100, max: Infinity },
];

const LIMIT_RANGES = [
  { label: 'All Limits', min: 0, max: Infinity },
  { label: '$5,000 - $10,000', min: 5000, max: 10000 },
  { label: '$10,001 - $25,000', min: 10001, max: 25000 },
  { label: '$25,001 - $50,000', min: 25001, max: 50000 },
];

const AGE_RANGES = [
  { label: 'All Ages', min: 0, max: Infinity },
  { label: '2 - 5 years', min: 2, max: 5 },
  { label: '6 - 10 years', min: 6, max: 10 },
  { label: '11 - 20 years', min: 11, max: 20 },
  { label: '20+ years', min: 20, max: Infinity },
];

const BANKS = ['All Banks', 'Chase', 'American Express', 'Capital One', 'Discover', 'Citi', 'Bank of America', 'Wells Fargo'];

const ITEMS_PER_PAGE = 6;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function BuyTradelinesPage() {
  const [priceRange, setPriceRange] = useState(0);
  const [limitRange, setLimitRange] = useState(0);
  const [ageRange, setAgeRange] = useState(0);
  const [bank, setBank] = useState('All Banks');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [isSticky, setIsSticky] = useState(false);

  const sentinelRef = useRef(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Filtering */
  const filtered = useMemo(() => {
    return TRADELINES.filter((t) => {
      const pr = PRICE_RANGES[priceRange];
      if (t.price < pr.min || t.price > pr.max) return false;

      const lr = LIMIT_RANGES[limitRange];
      if (t.creditLimit < lr.min || t.creditLimit > lr.max) return false;

      const ar = AGE_RANGES[ageRange];
      if (t.age < ar.min || t.age > ar.max) return false;

      if (bank !== 'All Banks' && t.bank !== bank) return false;

      if (search) {
        const q = search.toLowerCase();
        if (
          !t.bank.toLowerCase().includes(q) &&
          !t.cardName.toLowerCase().includes(q)
        )
          return false;
      }

      return true;
    });
  }, [priceRange, limitRange, ageRange, bank, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    setPage(1);
  }, [priceRange, limitRange, ageRange, bank, search]);

  function clearFilters() {
    setPriceRange(0);
    setLimitRange(0);
    setAgeRange(0);
    setBank('All Banks');
    setSearch('');
  }

  const hasActiveFilters =
    priceRange !== 0 || limitRange !== 0 || ageRange !== 0 || bank !== 'All Banks' || search !== '';

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sunset-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Buy Authorized User Tradelines
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 text-lg md:text-xl text-ocean-100 max-w-3xl mx-auto">
              Browse our selection of tradelines guaranteed to post to your credit report.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sentinel for sticky detection */}
      <div ref={sentinelRef} className="h-0" />

      {/* ---- Filters Bar ---- */}
      <div
        className={`bg-white border-b border-gray-200 z-30 transition-shadow duration-300 ${
          isSticky ? 'sticky top-0 shadow-lg' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 mb-3 md:mb-0">
            <SlidersHorizontal className="w-5 h-5 text-ocean-600" />
            <span className="text-sm font-semibold text-ocean-800 uppercase tracking-wide">
              Filters
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mt-3">
            {/* Price Range */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400 transition"
            >
              {PRICE_RANGES.map((r, i) => (
                <option key={i} value={i}>
                  {r.label}
                </option>
              ))}
            </select>

            {/* Credit Limit */}
            <select
              value={limitRange}
              onChange={(e) => setLimitRange(Number(e.target.value))}
              className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400 transition"
            >
              {LIMIT_RANGES.map((r, i) => (
                <option key={i} value={i}>
                  {r.label}
                </option>
              ))}
            </select>

            {/* Age */}
            <select
              value={ageRange}
              onChange={(e) => setAgeRange(Number(e.target.value))}
              className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400 transition"
            >
              {AGE_RANGES.map((r, i) => (
                <option key={i} value={i}>
                  {r.label}
                </option>
              ))}
            </select>

            {/* Bank */}
            <select
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400 transition"
            >
              {BANKS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tradelines..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 pl-9 pr-3 py-2.5 text-sm text-gray-700 focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400 transition"
              />
            </div>

            {/* Clear */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
              >
                <X className="w-4 h-4" />
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ---- Product Grid ---- */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <p className="text-sm text-gray-500 mb-6">
            Showing{' '}
            <span className="font-semibold text-ocean-700">{filtered.length}</span>{' '}
            tradeline{filtered.length !== 1 ? 's' : ''}
          </p>

          {paged.length === 0 ? (
            <div className="text-center py-20">
              <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500 font-medium">
                No tradelines match your filters.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 text-ocean-600 hover:text-ocean-800 font-semibold text-sm transition"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paged.map((t, idx) => (
                <Reveal key={t.id} delay={idx * 100}>
                  <div className="group bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-ocean-200">
                    {/* Card header */}
                    <div className="bg-gradient-to-r from-ocean-600 to-ocean-700 px-6 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-white font-bold text-lg">{t.bank}</p>
                        <p className="text-ocean-200 text-sm">{t.cardName}</p>
                      </div>
                      {t.badge && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                            t.badge === 'Best Seller'
                              ? 'bg-palm-500 text-white'
                              : 'bg-sky-500 text-white'
                          }`}
                        >
                          {t.badge === 'Best Seller' ? (
                            <Star className="w-3 h-3" />
                          ) : (
                            <Leaf className="w-3 h-3" />
                          )}
                          {t.badge}
                        </span>
                      )}
                    </div>

                    {/* Card body */}
                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="flex items-start gap-2">
                          <CreditCard className="w-4 h-4 text-ocean-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">
                              Credit Limit
                            </p>
                            <p className="text-sm font-bold text-gray-800">
                              ${t.creditLimit.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Calendar className="w-4 h-4 text-ocean-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">
                              Age
                            </p>
                            <p className="text-sm font-bold text-gray-800">
                              {t.age} year{t.age !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Percent className="w-4 h-4 text-ocean-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">
                              Utilization
                            </p>
                            <p className="text-sm font-bold text-gray-800">
                              {t.utilization}%
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <DollarSign className="w-4 h-4 text-sunset-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">
                              Price
                            </p>
                            <p className="text-lg font-extrabold text-sunset-600">
                              ${t.price}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 group-hover:shadow-md active:scale-[0.98]">
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-12">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <span className="text-sm text-gray-500">
                Page{' '}
                <span className="font-bold text-ocean-700">{currentPage}</span>{' '}
                of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
