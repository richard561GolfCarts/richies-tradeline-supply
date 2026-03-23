import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  HelpCircle,
  List,
  MousePointerClick,
  FileCheck,
  ShoppingCart,
  Wrench,
  Briefcase,
  Scale,
  Users,
  CreditCard,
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
/*  Accordion Item                                                     */
/* ------------------------------------------------------------------ */
function AccordionItem({ question, answer, isOpen, onToggle }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="border-b border-ocean-100 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 px-4 text-left hover:bg-ocean-50/50 transition-colors duration-200 group"
      >
        <span className="text-ocean-700 font-medium pr-4 group-hover:text-ocean-800 transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-ocean-400 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-[height] duration-300 ease-in-out"
        style={{ height }}
      >
        <div ref={contentRef} className="px-4 pb-5">
          <p className="text-slate-600 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ Data                                                           */
/* ------------------------------------------------------------------ */
const faqCategories = [
  {
    title: 'General Tradeline Information',
    icon: HelpCircle,
    items: [
      {
        q: 'What is a tradeline?',
        a: 'A tradeline is any account that appears on your credit report. This includes credit cards, auto loans, mortgages, student loans, and other forms of credit. When people refer to "buying a tradeline," they typically mean being added as an authorized user on someone else\'s seasoned credit card account to benefit from its positive payment history.',
      },
      {
        q: 'How do tradelines work?',
        a: 'When you are added as an authorized user to a credit card account, the entire history of that account is reported to your credit file. This means the account\'s age, credit limit, and payment history can all appear on your credit report. The positive history from the tradeline can potentially improve your credit profile.',
      },
      {
        q: 'Do tradelines still work in 2026?',
        a: 'Yes, authorized user tradelines continue to be reported by all three major credit bureaus (Experian, TransUnion, and Equifax) in 2026. The Equal Credit Opportunity Act (ECOA) protects the right of authorized users to benefit from tradeline accounts. As long as credit bureaus report authorized user accounts, tradelines remain an effective credit-building strategy.',
      },
      {
        q: 'What is a seasoned tradeline?',
        a: 'A "seasoned" tradeline refers to a credit account that has been open for a significant period of time, typically two years or more. The longer an account has been open with a positive payment history, the more "seasoned" it is considered. Seasoned tradelines are more valuable because account age is an important factor in credit scoring models.',
      },
      {
        q: 'What is a tradeline package? Should I buy one?',
        a: 'A tradeline package is a bundle of multiple tradelines purchased together, typically at a discounted rate compared to buying them individually. Whether you should buy a package depends on your specific credit goals and current credit profile. Our team can help you determine whether a single tradeline or a package would be most beneficial for your situation during a free consultation.',
      },
    ],
  },
  {
    title: 'Our Tradeline List',
    icon: List,
    items: [
      {
        q: 'What is the "Tradeline Deadline"?',
        a: 'The tradeline deadline is the cut-off date by which you must place your order to be added to a tradeline before the next statement cycle. Each tradeline has its own deadline based on the card\'s statement closing date. Orders placed after the deadline will be processed in the following cycle. We clearly display deadlines on each tradeline listing so you can plan accordingly.',
      },
      {
        q: 'Do you have tradelines that will post to my specific accounts?',
        a: 'We carry tradelines from all major banks and card issuers. Different banks report to different combinations of credit bureaus. During the selection process, we can help you identify tradelines that are most likely to report to the specific bureau(s) you need. We guarantee posting to at least two of the three major bureaus.',
      },
      {
        q: 'Can you send me a list of all available tradelines?',
        a: 'Our tradeline inventory is updated in real-time on our website. You can browse all currently available tradelines on our Buy Tradelines page, where you can filter by age, credit limit, price, and posting date. Because availability changes frequently, we recommend checking the live inventory rather than relying on a static list.',
      },
      {
        q: 'What is the difference with your tradelines?',
        a: 'At Richie\'s Tradeline Supply, we differentiate ourselves through guaranteed posting, competitive pricing, and exceptional customer service. All of our tradelines come from carefully vetted cardholders with perfect payment histories. We also offer a money-back guarantee if a tradeline fails to post, and our expert team provides personalized guidance to help you select the right tradeline for your goals.',
      },
    ],
  },
  {
    title: 'Selecting Tradelines',
    icon: MousePointerClick,
    items: [
      {
        q: 'How do I choose a tradeline?',
        a: 'Choosing the right tradeline depends on several factors: your current credit profile, your credit goals, your timeline, and your budget. Key considerations include the age of the tradeline, the credit limit, and which bureaus it reports to. We recommend scheduling a free consultation with our team, who can review your credit report and recommend the best tradeline(s) for your specific situation.',
      },
      {
        q: 'Which is more important: the age of the card or the credit limit?',
        a: 'Both age and credit limit are important, but their relative importance depends on your current credit profile. If you have a thin credit file or low average account age, an older tradeline may be more beneficial. If you have high credit utilization, a tradeline with a high credit limit could help more by lowering your overall utilization ratio. In many cases, a balanced combination of both factors yields the best results.',
      },
      {
        q: 'What factors affect results?',
        a: 'Several factors influence how a tradeline will impact your credit: (1) your current credit profile and score, (2) the number and types of existing accounts, (3) any negative items on your report, (4) your current utilization ratio, (5) the age and limit of the tradeline selected, and (6) how many tradelines you add. Results vary by individual, which is why we offer personalized consultations to set realistic expectations.',
      },
    ],
  },
  {
    title: 'Reporting / Posting FAQs',
    icon: FileCheck,
    items: [
      {
        q: 'Will the tradeline post if I have fraud alerts or credit freezes?',
        a: 'No. Fraud alerts and credit freezes can prevent a tradeline from posting to your credit report. Before your tradeline is scheduled to post, you must remove any fraud alerts and lift any credit freezes on all three bureaus. If a tradeline fails to post due to an active freeze or fraud alert, it may delay the process and could affect your guarantee eligibility.',
      },
      {
        q: 'How long do tradelines stay on your credit?',
        a: 'Our standard tradelines remain on your credit report for approximately two statement cycles (roughly two months) from the date of posting. The account history, however, may continue to appear on your report for some time after you are removed as an authorized user, depending on the credit bureau\'s reporting practices.',
      },
      {
        q: 'How many bureaus do you guarantee?',
        a: 'We guarantee that each tradeline will post to at least two of the three major credit bureaus (Experian, TransUnion, and Equifax). Most of our tradelines post to all three bureaus, but we guarantee a minimum of two. If a tradeline fails to meet this guarantee, we will provide a replacement or a full refund.',
      },
      {
        q: 'Do you have tradelines that will stay on credit for longer than 2 months?',
        a: 'Our standard authorized user period is approximately two months (two statement cycles). We do offer extended posting periods on select tradelines for an additional fee. Please contact our team for availability and pricing on extended tradeline options if you need a longer posting duration.',
      },
    ],
  },
  {
    title: 'Placing an Order & Paying',
    icon: ShoppingCart,
    items: [
      {
        q: 'How do I place an order?',
        a: 'Placing an order is simple: (1) Browse our available tradelines on the Buy Tradelines page, (2) Select the tradeline(s) that fit your needs, (3) Add them to your cart and proceed to checkout, (4) Provide the required personal information (legal name, SSN, and date of birth) needed to add you as an authorized user, and (5) Complete your payment. Our team will then process your order and keep you updated on the posting status.',
      },
      {
        q: 'Do you accept credit cards?',
        a: 'Yes, we accept all major credit cards including Visa, Mastercard, American Express, and Discover. Please note that credit card payments may be subject to a small processing fee. We also offer alternative payment methods that may not incur additional fees.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept a variety of payment methods for your convenience: all major credit and debit cards, bank wire transfers, Zelle, CashApp, PayPal, and cryptocurrency (Bitcoin, Ethereum). Wire transfers and cryptocurrency payments are processed the fastest. Contact our team if you have questions about any specific payment method.',
      },
    ],
  },
  {
    title: 'Credit Repair & Credit Score Information',
    icon: Wrench,
    items: [
      {
        q: 'Do you do credit repair?',
        a: 'We do not provide credit repair services directly. However, we work with trusted credit repair partners and can refer you to reputable professionals who specialize in removing inaccurate, unverifiable, or unfair negative items from your credit report. Combining credit repair with tradelines can be an effective strategy for improving your credit profile.',
      },
      {
        q: 'What is a credit score?',
        a: 'A credit score is a three-digit number (typically ranging from 300 to 850) that represents your creditworthiness. It is calculated based on information in your credit report, including payment history, credit utilization, length of credit history, credit mix, and new credit inquiries. Lenders use your credit score to evaluate the risk of lending to you and to determine interest rates and terms.',
      },
      {
        q: 'How can I check my credit report?',
        a: 'You can check your credit report for free at AnnualCreditReport.com, which provides free reports from all three major bureaus. You can also use free monitoring services like Credit Karma (TransUnion and Equifax) or Experian\'s free service. We recommend checking all three bureau reports regularly to monitor for errors and track your credit-building progress.',
      },
      {
        q: 'What is a good FICO score?',
        a: 'FICO scores range from 300 to 850 and are generally categorized as follows: 300-579 (Poor), 580-669 (Fair), 670-739 (Good), 740-799 (Very Good), and 800-850 (Exceptional). A score of 670 or above is generally considered "good" and qualifies you for competitive interest rates. However, the higher your score, the better terms you\'ll receive on loans and credit products.',
      },
      {
        q: 'How can I get an 800 credit score?',
        a: 'Achieving an 800+ credit score requires a combination of factors maintained over time: (1) 100% on-time payment history, (2) low credit utilization (under 10%), (3) a long average account age (10+ years), (4) a diverse mix of credit types, and (5) minimal hard inquiries. Tradelines can help accelerate this process by adding seasoned accounts with high limits and long histories to your credit profile.',
      },
    ],
  },
  {
    title: 'Business Credit',
    icon: Briefcase,
    items: [
      {
        q: 'Do you sell business tradelines?',
        a: 'Currently, we specialize in personal authorized user tradelines. We do not sell business tradelines (also known as shelf corporation tradelines or business credit accounts). However, improving your personal credit with our tradelines can indirectly benefit your business credit applications, as many business lenders review the owner\'s personal credit as part of their underwriting process. Contact us if you have questions about how personal tradelines may support your business goals.',
      },
    ],
  },
  {
    title: 'Legal Topics',
    icon: Scale,
    items: [
      {
        q: 'Are tradelines legal?',
        a: 'Yes, buying and selling authorized user tradelines is completely legal. The practice is protected under the Equal Credit Opportunity Act (ECOA), which requires creditors to consider authorized user accounts when evaluating creditworthiness. Adding an authorized user to a credit card is a standard feature offered by all major banks and has been a common practice for decades.',
      },
      {
        q: 'Do you report to the IRS?',
        a: 'No. Purchasing a tradeline is not a taxable event and does not generate any tax reporting obligations. You are not receiving income or any taxable benefit when you are added as an authorized user. We do not report any customer transactions to the IRS, and you do not need to report your tradeline purchase on your tax return.',
      },
      {
        q: 'Do you sell CPNs?',
        a: 'No, we do not sell CPNs (Credit Privacy Numbers or Credit Profile Numbers). The use of a CPN to apply for credit in place of a Social Security Number is illegal and constitutes fraud. We strongly advise against using CPNs and will not work with any customer who requests to use one. Our services are 100% legal and compliant with all applicable laws.',
      },
    ],
  },
  {
    title: 'Tradeline Broker Information',
    icon: Users,
    items: [
      {
        q: 'What is the difference between being a broker representative and a white-label broker?',
        a: 'A broker representative refers clients to us and earns a commission on each sale. The client interacts with our brand and our team handles fulfillment. A white-label broker, on the other hand, operates under their own brand name. We provide the tradeline inventory and fulfillment behind the scenes, but the client-facing experience is entirely under the broker\'s brand. White-label brokers have more control over pricing and customer relationships.',
      },
      {
        q: 'What are the requirements for brokers?',
        a: 'To become a tradeline broker with us, you need: (1) a valid government-issued ID, (2) a completed broker application, (3) agreement to our broker terms and conditions, and (4) a minimum volume commitment (varies by broker tier). We offer competitive commissions, real-time inventory access, and dedicated broker support. Visit our Brokers page or contact us to learn more about our broker program.',
      },
    ],
  },
  {
    title: 'Credit Sponsor Information',
    icon: CreditCard,
    items: [
      {
        q: 'What are the requirements for selling my tradelines?',
        a: 'To sell your tradelines through our platform, you must meet the following requirements: (1) the credit card account must be in good standing with perfect payment history, (2) the account must have a zero or low balance (under 5% utilization), (3) you must be the primary account holder, (4) the account must be at least two years old, and (5) you must pass our verification process. Higher limits and older accounts command higher payouts.',
      },
      {
        q: 'What cards do you accept?',
        a: 'We accept tradelines from most major banks and card issuers, including Chase, Bank of America, Capital One, Citi, American Express, Discover, Wells Fargo, US Bank, and others. Cards must be open, in good standing, and meet our minimum requirements for age and credit limit. Some store-branded or secured cards may not be eligible. Contact us with your specific card details for a quick eligibility check.',
      },
    ],
  },
];

/* ================================================================== */
/*  FAQPage                                                            */
/* ================================================================== */
export default function FAQPage() {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (key) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO BANNER                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700 py-24 lg:py-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sand-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <HelpCircle className="w-4 h-4 text-sand-300" />
            <span className="text-sm text-ocean-100 font-medium">
              We&rsquo;re here to help
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg sm:text-xl text-ocean-200 max-w-2xl mx-auto">
            Find answers to common questions about tradelines, credit building,
            and how our services work.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ SECTIONS                                                 */}
      {/* ============================================================ */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <Reveal key={catIdx} delay={catIdx * 50}>
                <div
                  className={`${
                    catIdx > 0 ? 'mt-12 pt-12 border-t border-slate-200' : ''
                  }`}
                >
                  {/* Category heading */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-ocean-100 text-ocean-600">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold text-ocean-800">
                      {category.title}
                    </h2>
                  </div>

                  {/* Accordion items */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    {category.items.map((item, itemIdx) => {
                      const key = `${catIdx}-${itemIdx}`;
                      return (
                        <AccordionItem
                          key={key}
                          question={item.q}
                          answer={item.a}
                          isOpen={openItems.has(key)}
                          onToggle={() => toggleItem(key)}
                        />
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STILL HAVE QUESTIONS CTA                                     */}
      {/* ============================================================ */}
      <section className="py-16 lg:py-20 bg-ocean-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-ocean-200 text-lg mb-8 max-w-2xl mx-auto">
              Our team of credit experts is ready to help. Get a free
              consultation and personalized tradeline recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-sunset-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-sunset-500/30"
              >
                Contact Us
              </Link>
              <Link
                to="/buy-tradelines"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-xl border border-white/20 transition-all duration-200"
              >
                Browse Tradelines
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
