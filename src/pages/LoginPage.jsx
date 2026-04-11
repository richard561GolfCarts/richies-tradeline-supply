import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  User,
  Phone,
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

/* ================================================================== */
/*  LoginPage                                                          */
/* ================================================================== */
export default function LoginPage() {
  const [view, setView] = useState('login'); // 'login' | 'register'

  /* Login state */
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [remember, setRemember] = useState(false);

  /* Register state */
  const [reg, setReg] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showRegPw, setShowRegPw] = useState(false);
  const [showRegConfirmPw, setShowRegConfirmPw] = useState(false);
  const [regErrors, setRegErrors] = useState({});

  const handleRegChange = (e) => {
    const { name, value } = e.target;
    setReg((prev) => ({ ...prev, [name]: value }));
    if (regErrors[name]) setRegErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateRegister = () => {
    const errs = {};
    if (!reg.firstName.trim()) errs.firstName = 'Required';
    if (!reg.lastName.trim()) errs.lastName = 'Required';
    if (!reg.email.trim()) {
      errs.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email)) {
      errs.email = 'Invalid email';
    }
    if (!reg.password) {
      errs.password = 'Required';
    } else if (reg.password.length < 8) {
      errs.password = 'Min 8 characters';
    }
    if (reg.password !== reg.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    return errs;
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const errs = validateRegister();
    if (Object.keys(errs).length) {
      setRegErrors(errs);
      return;
    }
    // placeholder: handle registration
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // placeholder: handle login
  };

  const inputBase =
    'w-full rounded-lg border px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-ocean-400 focus:border-ocean-400';

  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative flex items-center justify-center bg-gradient-to-br from-ocean-800 to-sky-800 py-28 md:py-36 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
            {view === 'login' ? 'Login' : 'Create An Account'}
          </h1>
          <p className="text-sky-200 text-lg max-w-lg mx-auto">
            {view === 'login'
              ? 'Access your tradeline dashboard and manage your orders.'
              : 'Join thousands building better credit with MLP Trade Lines.'}
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CARD                                                        */}
      {/* ============================================================ */}
      <section className="max-w-md mx-auto px-4 -mt-12 relative z-20 pb-20">
        <Reveal>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 sm:p-10">
            {/* ----- LOGIN VIEW ----- */}
            <div
              className={`transition-all duration-500 ease-in-out ${
                view === 'login'
                  ? 'opacity-100 max-h-[1200px]'
                  : 'opacity-0 max-h-0 overflow-hidden pointer-events-none'
              }`}
            >
              <form onSubmit={handleLoginSubmit} className="space-y-5">
                {/* Username / Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username or Email Address{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className={`${inputBase} border-gray-300 pl-10`}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showLoginPw ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className={`${inputBase} border-gray-300 pl-10 pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPw(!showLoginPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                      aria-label={showLoginPw ? 'Hide password' : 'Show password'}
                    >
                      {showLoginPw ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-ocean-600 focus:ring-ocean-400"
                    />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-ocean-600 hover:text-ocean-800 font-medium transition"
                  >
                    Lost your password?
                  </Link>
                </div>

                {/* Login button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-sunset-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-sunset-500/30 active:scale-[0.98]"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-gray-400 text-sm font-medium">OR</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Create Account toggle */}
              <button
                type="button"
                onClick={() => setView('register')}
                className="w-full flex items-center justify-center gap-2 border-2 border-ocean-500 text-ocean-600 hover:bg-ocean-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                <UserPlus className="w-4 h-4" />
                Create New Account
              </button>
            </div>

            {/* ----- REGISTER VIEW ----- */}
            <div
              className={`transition-all duration-500 ease-in-out ${
                view === 'register'
                  ? 'opacity-100 max-h-[2000px]'
                  : 'opacity-0 max-h-0 overflow-hidden pointer-events-none'
              }`}
            >
              <form onSubmit={handleRegisterSubmit} className="space-y-5">
                {/* Name row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="firstName"
                        value={reg.firstName}
                        onChange={handleRegChange}
                        placeholder="John"
                        className={`${inputBase} pl-10 ${regErrors.firstName ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                      />
                    </div>
                    {regErrors.firstName && (
                      <p className="text-red-500 text-xs mt-1">{regErrors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={reg.lastName}
                      onChange={handleRegChange}
                      placeholder="Doe"
                      className={`${inputBase} ${regErrors.lastName ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                    />
                    {regErrors.lastName && (
                      <p className="text-red-500 text-xs mt-1">{regErrors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={reg.email}
                      onChange={handleRegChange}
                      placeholder="you@example.com"
                      className={`${inputBase} pl-10 ${regErrors.email ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                    />
                  </div>
                  {regErrors.email && (
                    <p className="text-red-500 text-xs mt-1">{regErrors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={reg.phone}
                      onChange={handleRegChange}
                      placeholder="(555) 123-4567"
                      className={`${inputBase} pl-10 border-gray-300`}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showRegPw ? 'text' : 'password'}
                      name="password"
                      value={reg.password}
                      onChange={handleRegChange}
                      placeholder="Min 8 characters"
                      className={`${inputBase} pl-10 pr-10 ${regErrors.password ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPw(!showRegPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                      aria-label={showRegPw ? 'Hide password' : 'Show password'}
                    >
                      {showRegPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {regErrors.password && (
                    <p className="text-red-500 text-xs mt-1">{regErrors.password}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showRegConfirmPw ? 'text' : 'password'}
                      name="confirmPassword"
                      value={reg.confirmPassword}
                      onChange={handleRegChange}
                      placeholder="Re-enter password"
                      className={`${inputBase} pl-10 pr-10 ${regErrors.confirmPassword ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-300'}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPw(!showRegConfirmPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                      aria-label={showRegConfirmPw ? 'Hide password' : 'Show password'}
                    >
                      {showRegConfirmPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {regErrors.confirmPassword && (
                    <p className="text-red-500 text-xs mt-1">{regErrors.confirmPassword}</p>
                  )}
                </div>

                {/* Create Account button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-sunset-500 hover:bg-sunset-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-sunset-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-sunset-500/30 active:scale-[0.98]"
                >
                  <UserPlus className="w-4 h-4" />
                  Create Account
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-gray-400 text-sm font-medium">OR</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Back to login */}
              <button
                type="button"
                onClick={() => setView('login')}
                className="w-full flex items-center justify-center gap-2 border-2 border-ocean-500 text-ocean-600 hover:bg-ocean-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200 active:scale-[0.98]"
              >
                <LogIn className="w-4 h-4" />
                Back to Login
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
