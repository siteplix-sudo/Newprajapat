import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useLogout } from '@workspace/api-client-react';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { user, token, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const logoutMutation = useLogout();

  const toggleLang = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync({});
    } catch (e) {
      console.error(e);
    }
    logout();
    setLocation('/');
  };

  const navItems = [
    { label: t('Home', 'होम'), href: '/' },
    { label: t('Search Profiles', 'प्रोफाइल खोजें'), href: '/profiles' },
    { label: t('Membership Plans', 'सदस्यता योजनाएं'), href: '/membership' },
    { label: t('Business Directory', 'व्यापार निर्देशिका'), href: '/business' },
    { label: t('Success Stories', 'सफलता की कहानियां'), href: '/stories' },
    { label: t('Events', 'कार्यक्रम'), href: '/events' },
    { label: t('Blog', 'ब्लॉग'), href: '/blog' },
    { label: t('Contact Us', 'संपर्क करें'), href: '/contact' },
  ];

  if (user) {
    navItems.push({ label: t('My Interests', 'मेरी रुचियां'), href: '/interests' });
    if (user.isAdmin) {
      navItems.push({ label: t('Admin Dashboard', 'एडमिन डैशबोर्ड'), href: '/admin' });
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xl font-serif font-bold text-primary">PrajapatiSamaj.com</span>
          <span className="text-xs text-muted-foreground hidden sm:block">प्रजापति समाज वैवाहिक एवं व्यवसायिक मंच</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={toggleLang} className="font-semibold">
            {lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}
          </Button>

          {user ? (
            <Button variant="outline" onClick={handleLogout}>{t('Logout', 'लॉग आउट')}</Button>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">{t('Login', 'लॉग इन')}</Button>
              </Link>
              <Link href="/register">
                <Button>{t('Create Account', 'खाता बनाएं')}</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-sm font-medium p-2 hover:bg-muted rounded-md">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 border-t pt-4">
            <Button variant="outline" onClick={toggleLang} className="w-full justify-start">
              {lang === 'en' ? '🇮🇳 हिन्दी में बदलें' : '🇬🇧 Switch to English'}
            </Button>
            {user ? (
              <Button variant="destructive" onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full">
                {t('Logout', 'लॉग आउट')}
              </Button>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">{t('Login', 'लॉग इन')}</Button>
                </Link>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  <Button className="w-full">{t('Create Account', 'खाता बनाएं')}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
