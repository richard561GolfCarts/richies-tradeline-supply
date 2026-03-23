import { Link } from 'react-router-dom'
import { Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react'

const popularArticles = [
  { label: 'How to Choose a Tradeline: A Buyer\'s Guide', to: '/blog/how-to-choose-a-tradeline' },
  { label: 'Common Mistakes Made When Buying Tradelines', to: '/blog/common-mistakes-buying-tradelines' },
  { label: 'How Tradelines Affect Your Credit Score', to: '/blog/how-tradelines-affect-credit-score' },
  { label: 'The Complete Guide to Authorized User Tradelines', to: '/blog/authorized-user-tradelines-guide' },
  { label: 'Tradeline Age vs. Credit Limit: What Matters More?', to: '/blog/tradeline-age-vs-credit-limit' },
  { label: 'How Long Does a Tradeline Stay on Your Report?', to: '/blog/how-long-tradeline-stays-on-report' },
  { label: 'Understanding Credit Utilization and Tradelines', to: '/blog/credit-utilization-tradelines' },
  { label: 'Top 5 Reasons Your Tradeline Didn\'t Post', to: '/blog/reasons-tradeline-didnt-post' },
]

const resources = [
  { label: 'Purchase Store Credit', to: '/store-credit' },
  { label: 'How to Place an Order', to: '/how-to-order' },
  { label: 'Our Guarantees', to: '/guarantees' },
  { label: 'Tradeline Calculator', to: '/calculator' },
  { label: 'Return Policy', to: '/return-policy' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Fraud Policy', to: '/fraud-policy' },
  { label: 'Terms and Conditions', to: '/terms' },
  { label: 'Tradeline FAQs', to: '/faq' },
  { label: 'Knowledge Center', to: '/knowledge-center' },
  { label: 'Contact', to: '/contact' },
  { label: 'Affiliates', to: '/affiliates' },
]

const socials = [
  { icon: Phone, href: 'tel:+13055557424', label: 'Phone' },
  { icon: Mail, href: 'mailto:info@richiestradeline.com', label: 'Email' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://x.com', label: 'X (Twitter)' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer>
      {/* Main Footer */}
      <div className="bg-sand-50 border-t border-sand-200">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Column 1: Popular Articles */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-ocean-800">
                Most Popular Articles
              </h3>
              <ul className="space-y-2.5">
                {popularArticles.map((article) => (
                  <li key={article.to}>
                    <Link
                      to={article.to}
                      className="text-sm leading-snug text-ocean-700 transition-colors hover:text-ocean-500"
                    >
                      {article.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-ocean-800">
                Richie&rsquo;s Resources
              </h3>
              <ul className="space-y-2.5">
                {resources.map((res) => (
                  <li key={res.to}>
                    <Link
                      to={res.to}
                      className="text-sm text-ocean-700 transition-colors hover:text-ocean-500"
                    >
                      {res.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-ocean-800">
                Contact Us
              </h3>

              {/* Logo */}
              <div className="mb-4">
                <span className="text-xl font-extrabold tracking-tight">
                  <span className="text-sunset-500">Richie&rsquo;s</span>{' '}
                  <span className="text-ocean-700">Trade Line Supply</span>
                </span>
              </div>

              <address className="space-y-3 not-italic text-sm text-ocean-700">
                <p>
                  1234 Ocean Drive, Suite 100
                  <br />
                  Miami, FL 33139
                </p>
                <p>
                  <a
                    href="tel:+13055557424"
                    className="transition-colors hover:text-ocean-500"
                  >
                    305-555-RICH
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@richiestradeline.com"
                    className="transition-colors hover:text-ocean-500"
                  >
                    info@richiestradeline.com
                  </a>
                </p>
              </address>

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-3">
                {socials.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-100 text-ocean-600 transition-all duration-200 hover:bg-ocean-500 hover:text-white hover:scale-110"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-ocean-900 px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-ocean-200">
          &copy;2026 Richie&rsquo;s Trade Line Supply Company, LLC. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
