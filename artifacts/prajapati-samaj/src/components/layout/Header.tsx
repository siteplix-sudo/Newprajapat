import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Mail, Facebook, Instagram, MessageCircle, ChevronDown, LayoutDashboard, Heart } from 'lucide-react';
import { useLogout } from '@workspace/api-client-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const ANNOUNCEMENTS = [
  'Prajapat Samaj – Ek Parivar, Ek Pahchan | प्रजापत समाज – एक परिवार, एक पहचान',
  'New: Samuhik Vivah Mahotsav 2026 – Register Now | सामूहिक विवाह महोत्सव में पंजीकरण करें',
  '850+ Successful Matches | 850+ सफल विवाह सम्पन्न',
  'Prajapat Parichay Sammelan – Udaipur, June 2026',
];

function Marquee() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % ANNOUNCEMENTS.length);
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="font-medium text-xs tracking-wide transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0, color: '#fde68a' }}
    >
      {ANNOUNCEMENTS[idx]}
    </span>
  );
}

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useLocation();
  const logoutMutation = useLogout();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    try { await logoutMutation.mutateAsync({}); } catch {}
    logout();
    setLocation('/');
  };

  const navItems = [
    { label: t('Home', 'होम'), href: '/' },
    { label: t('Profiles', 'प्रोफ़ाइल'), href: '/profiles' },
    { label: t('Membership', 'सदस्यता'), href: '/membership' },
    { label: t('Business', 'व्यवसाय'), href: '/business' },
    { label: t('Stories', 'कहानियाँ'), href: '/stories' },
    { label: t('Events', 'कार्यक्रम'), href: '/events' },
    { label: t('Blog', 'ब्लॉग'), href: '/blog' },
    { label: t('Contact', 'संपर्क'), href: '/contact' },
  ];

  return (
    <>
      {/* ── TOP BAR ── */}
      <div
        className="w-full py-2 px-4 flex items-center justify-between gap-4"
        style={{ background: `linear-gradient(90deg, #3d0917 0%, ${MAROON} 50%, #3d0917 100%)` }}
      >
        {/* Rotating announcements */}
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <div
            className="hidden sm:flex items-center justify-center w-5 h-5 rounded-full shrink-0"
            style={{ backgroundColor: GOLD }}
          >
            <Heart className="w-2.5 h-2.5 text-white fill-white" />
          </div>
          <div className="overflow-hidden whitespace-nowrap">
            <Marquee />
          </div>
        </div>

        {/* Contact + Social */}
        <div className="hidden md:flex items-center gap-4 shrink-0 text-xs text-white/80">
          <a href="tel:+911234567890" className="flex items-center gap-1 hover:text-white transition-colors">
            <Phone className="w-3 h-3" />
            <span>+91 1234 567 890</span>
          </a>
          <a href="mailto:support@prajapatsamaj.com" className="flex items-center gap-1 hover:text-white transition-colors">
            <Mail className="w-3 h-3" />
            <span>support@prajapatsamaj.com</span>
          </a>
          <div className="flex items-center gap-2 ml-1 border-l border-white/20 pl-3">
            <a href="#" aria-label="Facebook" className="hover:text-white transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
            <a href="#" aria-label="WhatsApp" className="hover:text-white transition-colors"><MessageCircle className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ── */}
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}
        style={{ borderBottom: `3px solid ${GOLD}` }}
      >
        <div className="container mx-auto px-4 h-[68px] flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md shrink-0"
              style={{ background: `linear-gradient(135deg, ${MAROON} 0%, #c41e3a 50%, ${GOLD} 100%)` }}
            >
              ॐ
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-extrabold tracking-tight" style={{ color: MAROON }}>
                PrajapatSamaj<span style={{ color: GOLD }}>.com</span>
              </span>
              <span className="text-[10px] text-gray-400 font-medium hidden sm:block" style={{ letterSpacing: '0.03em' }}>
                प्रजापत समाज वैवाहिक एवं व्यवसायिक मंच
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center">
            {navItems.map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative text-[13px] font-semibold px-3 py-5 transition-colors group"
                  style={{ color: active ? MAROON : '#374151' }}
                >
                  {item.label}
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] rounded-t-full transition-all duration-200"
                    style={{
                      backgroundColor: GOLD,
                      width: active ? '70%' : '0%',
                    }}
                  />
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] rounded-t-full bg-yellow-400 w-0 group-hover:w-[70%] transition-all duration-200"
                    style={{ backgroundColor: GOLD }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 border rounded-full hover:bg-gray-50 transition-colors"
              style={{ borderColor: '#d1d5db', color: '#374151' }}
            >
              {lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}
              <ChevronDown className="w-3 h-3" />
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <button
                    className="flex items-center gap-1.5 text-[13px] font-semibold px-4 py-2 rounded-full border-2 transition-colors hover:bg-red-50"
                    style={{ borderColor: MAROON, color: MAROON }}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    {t('Dashboard', 'डैशबोर्ड')}
                  </button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-[13px] font-medium px-4 py-2 rounded-full border transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#d1d5db', color: '#6b7280' }}
                >
                  {t('Logout', 'लॉग आउट')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <button
                    className="text-[13px] font-semibold px-4 py-2 rounded-full border-2 transition-colors hover:bg-red-50"
                    style={{ borderColor: MAROON, color: MAROON }}
                  >
                    {t('Login', 'लॉगिन')}
                  </button>
                </Link>
                <Link href="/register">
                  <button
                    className="text-[13px] font-bold px-5 py-2 rounded-full text-white shadow-md transition-opacity hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}
                  >
                    {t('Create Account', 'खाता बनाएं')} ✨
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-full transition-colors hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {/* ── MOBILE NAV ── */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-1 shadow-xl">
            {navItems.map((item) => {
              const active = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium py-2.5 px-4 rounded-lg transition-colors"
                  style={{
                    backgroundColor: active ? `${MAROON}12` : 'transparent',
                    color: active ? MAROON : '#374151',
                    fontWeight: active ? '700' : '500',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="border-t border-gray-100 mt-2 pt-3 flex flex-col gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className="text-sm py-2.5 px-4 border border-gray-200 rounded-lg text-left text-gray-700"
              >
                {lang === 'en' ? '🇮🇳 हिन्दी में बदलें' : '🇬🇧 Switch to English'}
              </button>
              {user ? (
                <div className="space-y-2">
                  <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                    <button
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold text-white"
                      style={{ backgroundColor: MAROON }}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      {t('My Dashboard', 'मेरा डैशबोर्ड')}
                    </button>
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsOpen(false); }}
                    className="w-full py-2.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600"
                  >
                    {t('Logout', 'लॉग आउट')}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <button
                      className="w-full py-2.5 rounded-lg text-sm font-bold border-2"
                      style={{ borderColor: MAROON, color: MAROON }}
                    >
                      {t('Login', 'लॉगिन')}
                    </button>
                  </Link>
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    <button
                      className="w-full py-2.5 rounded-lg text-sm font-bold text-white"
                      style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}
                    >
                      {t('Create Account', 'खाता बनाएं')} ✨
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
