import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Mail, Facebook, Instagram, MessageCircle, ChevronDown, LayoutDashboard } from 'lucide-react';
import { useLogout } from '@workspace/api-client-react';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try { await logoutMutation.mutateAsync({}); } catch {}
    logout();
    setLocation('/');
  };

  const navItems = [
    { label: t('Home', 'होम'), href: '/' },
    { label: t('Search Profiles', 'प्रोफ़ाइल खोजें'), href: '/profiles' },
    { label: t('Membership Plans', 'सदस्यता योजनाएँ'), href: '/membership' },
    { label: t('Business Directory', 'व्यवसाय निर्देशिका'), href: '/business' },
    { label: t('Success Stories', 'सफलता की कहानियाँ'), href: '/stories' },
    { label: t('Events', 'कार्यक्रम'), href: '/events' },
    { label: t('Blog', 'ब्लॉग'), href: '/blog' },
    { label: t('Contact Us', 'संपर्क करें'), href: '/contact' },
  ];

  return (
    <>
      {/* Top announcement bar */}
      <div className="w-full text-xs text-white py-1.5 px-4 flex items-center justify-between" style={{ backgroundColor: '#5a0c20' }}>
        <div className="flex items-center gap-2">
          <span className="font-medium">{t('Prajapat Samaj – Ek Parivar, Ek Pahchan', 'प्रजापति समाज – एक परिवार, एक पहचान')}</span>
          <span style={{ color: '#D4AF37' }}>→</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +91 1234 567 890</span>
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> support@prajapatsamaj.com</span>
          <div className="flex items-center gap-2 ml-2">
            <a href="#" className="hover:opacity-80"><Facebook className="w-3.5 h-3.5" /></a>
            <a href="#" className="hover:opacity-80"><Instagram className="w-3.5 h-3.5" /></a>
            <a href="#" className="hover:opacity-80"><MessageCircle className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold shadow" style={{ background: 'linear-gradient(135deg, #7B112C, #D4AF37)' }}>
              ॐ
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight" style={{ color: '#7B112C' }}>PrajapatSamaj.com</span>
              <span className="text-[10px] text-gray-500 leading-tight hidden sm:block">प्रजापत समाज वैवाहिक एवं व्यवसायिक मंच</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium px-3 py-1.5 rounded transition-colors hover:text-primary ${location === item.href ? 'text-primary border-b-2 border-primary' : 'text-gray-700'}`}
                style={location === item.href ? { color: '#7B112C', borderBottomColor: '#D4AF37' } : {}}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 text-sm font-medium px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
            >
              {lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}
              <ChevronDown className="w-3 h-3" />
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="flex items-center gap-1.5" style={{ borderColor: '#7B112C', color: '#7B112C' }}>
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    {t('My Dashboard', 'मेरा डैशबोर्ड')}
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout} style={{ borderColor: '#7B112C', color: '#7B112C' }}>
                  {t('Logout', 'लॉग आउट')}
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm" style={{ borderColor: '#7B112C', color: '#7B112C' }}>
                    {t('Login', 'लॉगिन')}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" style={{ backgroundColor: '#7B112C' }} className="text-white hover:opacity-90">
                    {t('Create Account', 'खाता बनाएं')}
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden p-2 text-gray-700" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden border-t bg-white px-4 py-4 flex flex-col gap-3 shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium py-2 px-3 rounded ${location === item.href ? 'bg-red-50 text-primary font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                style={location === item.href ? { color: '#7B112C' } : {}}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t pt-3 flex flex-col gap-2">
              <button onClick={() => setLang(lang === 'en' ? 'hi' : 'en')} className="text-sm py-2 px-3 border border-gray-300 rounded text-left">
                {lang === 'en' ? '🇮🇳 हिन्दी में बदलें' : '🇬🇧 Switch to English'}
              </button>
              {user ? (
                <div className="space-y-2">
                  <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                    <Button className="w-full flex items-center gap-2" style={{ backgroundColor: '#7B112C' }}>
                      <LayoutDashboard className="w-4 h-4" />{t('My Dashboard', 'मेरा डैशबोर्ड')}
                    </Button>
                  </Link>
                  <Button variant="destructive" onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full">
                    {t('Logout', 'लॉग आउट')}
                  </Button>
                </div>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full" style={{ borderColor: '#7B112C', color: '#7B112C' }}>{t('Login', 'लॉगिन')}</Button>
                  </Link>
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    <Button className="w-full text-white" style={{ backgroundColor: '#7B112C' }}>{t('Create Account', 'खाता बनाएं')}</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
