import { CheckCircle, XCircle, Shield, AlertTriangle } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const guarantees = [
  'If you buy any tradeline by the purchase deadline, we guarantee that it will post on your credit report in the next "Reporting Period" which is listed for each tradeline.',
  'For all tradelines purchased, we guarantee that you will remain on the card as an authorized user for 2 monthly reporting cycles.',
  'We guarantee that the tradelines will post to any 2 out of the 3 credit bureaus.',
  'We guarantee that all tradelines do not have any late payments ever reported.',
  'We guarantee that the current utilization rate will be 15% or lower while you are on the tradeline.',
];

const nonGuarantees = [
  'We do not guarantee any positive results on your credit score from purchasing any of our tradelines. Credit scores are determined by the credit bureaus and scoring models, and results vary per individual.',
  'We do not guarantee that you will be able to secure any money (loans, credit cards, lines of credit) as a result of purchasing tradelines. Lending decisions are made by lenders based on their own criteria.',
  'Our customer service representatives are specifically trained to NOT answer questions about how tradelines may or may not affect your credit scores. We are not credit repair specialists and do not provide credit advice.',
  'We do not guarantee any results beyond getting a tradeline to post as detailed above.',
  'Tradelines will not post if there is a fraud alert or credit freeze on your credit report. It is the customer\'s responsibility to ensure these are removed prior to the purchase deadline.',
];

/* ------------------------------------------------------------------ */
/*  GuaranteesPage                                                     */
/* ------------------------------------------------------------------ */
export default function GuaranteesPage() {
  return (
    <div className="bg-sand-50 min-h-screen">
      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900 py-20 text-white">
        <div className="absolute inset-0 bg-[url('/wave-pattern.svg')] bg-repeat opacity-5" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <Shield className="mx-auto mb-4 h-14 w-14 text-sunset-400" />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Guarantees
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ocean-200">
            Transparency is at the heart of everything we do. Here is exactly
            what we guarantee — and what we do not.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHAT WE GUARANTEE                                            */}
      {/* ============================================================ */}
      <section className="mx-auto max-w-4xl px-4 pt-16 pb-10">
        <div className="rounded-2xl border border-palm-200 bg-palm-50 p-8 shadow-sm sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-palm-600" />
            <h2 className="text-2xl font-bold text-palm-800">
              Our Guarantees
            </h2>
          </div>

          <p className="mb-6 text-gray-700">
            Richie&rsquo;s Trade Line Supply Company, LLC guarantees all of the
            following:
          </p>

          <ul className="space-y-5">
            {guarantees.map((text, i) => (
              <li key={i} className="flex gap-4">
                <CheckCircle className="mt-0.5 h-6 w-6 shrink-0 text-palm-500" />
                <span className="text-gray-700 leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHAT WE DO NOT GUARANTEE                                     */}
      {/* ============================================================ */}
      <section className="mx-auto max-w-4xl px-4 pb-20">
        <div className="rounded-2xl border border-coral-200 bg-coral-50 p-8 shadow-sm sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-coral-600" />
            <h2 className="text-2xl font-bold text-coral-800">
              What We Do Not Guarantee
            </h2>
          </div>

          <p className="mb-6 text-gray-700">
            Richie&rsquo;s Trade Line Supply Company, LLC does{' '}
            <strong>NOT</strong> guarantee any of the following:
          </p>

          <ul className="space-y-5">
            {nonGuarantees.map((text, i) => (
              <li key={i} className="flex gap-4">
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-coral-500" />
                <span className="text-gray-700 leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
