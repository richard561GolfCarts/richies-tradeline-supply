import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Menu,
  X,
  ShoppingCart,
  ChevronDown,
  User,
  Calculator,
  BookOpen,
  HelpCircle,
  Shield,
} from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Brokers', to: '/brokers' },
  {
    label: 'Resources',
    children: [
      { label: 'Calculator', to: '/calculator', icon: Calculator },
      { label: 'Blog', to: '/blog', icon: BookOpen },
      { label: 'FAQ', to: '/faq', icon: HelpCircle },
      { label: 'Guarantees', to: '/guarantees', icon: Shield },
    ],
  },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false)
  const dropdownRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setResourcesOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleDropdownEnter = () => {
    clearTimeout(timeoutRef.current)
    setResourcesOpen(true)
  }

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => setResourcesOpen(false), 150)
  }

  const cartCount = 0

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-lg' : 'shadow-none'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 select-none">
              <span className="text-2xl font-extrabold tracking-tight lg:text-3xl">
                <span className="text-sunset-500">Richie&rsquo;s</span>{' '}
                <span className="text-ocean-700">Trade Line Supply</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      onClick={() => setResourcesOpen((v) => !v)}
                      className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-ocean-800 transition-colors hover:text-ocean-500"
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          resourcesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Dropdown */}
                    <div
                      className={`absolute left-1/2 top-full z-50 mt-1 w-52 -translate-x-1/2 rounded-xl border border-gray-100 bg-white py-2 shadow-xl transition-all duration-200 ${
                        resourcesOpen
                          ? 'pointer-events-auto translate-y-0 opacity-100'
                          : 'pointer-events-none -translate-y-2 opacity-0'
                      }`}
                    >
                      {link.children.map((child) => {
                        const Icon = child.icon
                        return (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-ocean-800 transition-colors hover:bg-ocean-50 hover:text-ocean-500"
                          >
                            <Icon className="h-4 w-4 text-ocean-400" />
                            {child.label}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="rounded-md px-3 py-2 text-sm font-medium text-ocean-800 transition-colors hover:text-ocean-500"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* My Account */}
              <Link
                to="/account"
                className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold text-sunset-500 transition-colors hover:text-sunset-600 lg:flex"
              >
                <User className="h-4 w-4" />
                My Account
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative rounded-md p-2 text-ocean-800 transition-colors hover:text-ocean-500"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-sunset-500 text-[10px] font-bold text-white">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-md p-2 text-ocean-800 transition-colors hover:text-ocean-500 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <span className="text-lg font-extrabold">
            <span className="text-sunset-500">Richie&rsquo;s</span>{' '}
            <span className="text-ocean-700">TLS</span>
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-gray-500 hover:text-gray-800"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label}>
                <button
                  onClick={() => setMobileResourcesOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-ocean-800 transition-colors hover:bg-ocean-50"
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileResourcesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    mobileResourcesOpen ? 'max-h-60' : 'max-h-0'
                  }`}
                >
                  {link.children.map((child) => {
                    const Icon = child.icon
                    return (
                      <Link
                        key={child.label}
                        to={child.to}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-lg py-2.5 pl-8 pr-3 text-sm text-ocean-700 transition-colors hover:bg-ocean-50 hover:text-ocean-500"
                      >
                        <Icon className="h-4 w-4 text-ocean-400" />
                        {child.label}
                      </Link>
                    )
                  })}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-3 text-base font-medium text-ocean-800 transition-colors hover:bg-ocean-50"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Drawer footer */}
        <div className="border-t border-gray-100 px-4 py-4">
          <Link
            to="/account"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-sunset-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-sunset-600"
          >
            <User className="h-4 w-4" />
            My Account
          </Link>
        </div>
      </aside>
    </>
  )
}
