import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

export function Footer() {
  const { t, setLang, lang } = useLanguage();

  return (
    <footer style={{ backgroundColor: '#1a0a0e' }} className="text-white">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ background: 'linear-gradient(135deg, #7B112C, #D4AF37)' }}>ॐ</div>
            <div>
              <p className="font-bold text-white text-sm">PrajapatiSamaj.com</p>
              <p className="text-xs text-gray-400">प्रजापति समाज वैवाहिक एवं व्यवसायिक मंच</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-4 leading-relaxed">
            {t('A trusted matrimonial and business platform for the Prajapati community of Rajasthan.', 'राजस्थान के प्रजापति समाज के लिए एक विश्वसनीय वैवाहिक और व्यवसायिक मंच।')}
          </p>
          <p className="text-xs text-gray-500">एक परिवार, एक पहचान</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4 text-sm" style={{ color: '#D4AF37' }}>{t('Quick Links', 'त्वरित लिंक')}</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {[
              { href: '/', en: 'Home', hi: 'होम' },
              { href: '/profiles', en: 'Search Profiles', hi: 'प्रोफ़ाइल खोजें' },
              { href: '/membership', en: 'Membership Plans', hi: 'सदस्यता योजनाएँ' },
              { href: '/business', en: 'Business Directory', hi: 'व्यवसाय निर्देशिका' },
            ].map(item => (
              <li key={item.href}><Link href={item.href} className="hover:text-white transition-colors">{t(item.en, item.hi)}</Link></li>
            ))}
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="font-semibold mb-4 text-sm" style={{ color: '#D4AF37' }}>{t('Community', 'समाज')}</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {[
              { href: '/stories', en: 'Success Stories', hi: 'सफलता की कहानियाँ' },
              { href: '/events', en: 'Events', hi: 'कार्यक्रम' },
              { href: '/blog', en: 'Blog', hi: 'ब्लॉग' },
              { href: '/contact', en: 'Contact Us', hi: 'संपर्क करें' },
            ].map(item => (
              <li key={item.href}><Link href={item.href} className="hover:text-white transition-colors">{t(item.en, item.hi)}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-sm" style={{ color: '#D4AF37' }}>{t('Contact Us', 'संपर्क करें')}</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#D4AF37' }} /> +91 1234 567 890</li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#D4AF37' }} /> support@prajapatisamaj.com</li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#D4AF37' }} /> Udaipur, Rajasthan, India</li>
          </ul>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: '#7B112C' }}>
              <Facebook className="w-4 h-4 text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: '#7B112C' }}>
              <Instagram className="w-4 h-4 text-white" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: '#7B112C' }}>
              <MessageCircle className="w-4 h-4 text-white" />
            </a>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => setLang('hi')} className={`text-xs px-3 py-1 rounded-full transition-colors ${lang === 'hi' ? 'text-black' : 'text-white border border-gray-600 hover:border-gray-400'}`} style={lang === 'hi' ? { backgroundColor: '#D4AF37' } : {}}>हिन्दी</button>
            <button onClick={() => setLang('en')} className={`text-xs px-3 py-1 rounded-full transition-colors ${lang === 'en' ? 'text-black' : 'text-white border border-gray-600 hover:border-gray-400'}`} style={lang === 'en' ? { backgroundColor: '#D4AF37' } : {}}>English</button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} PrajapatiSamaj.com | {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')} | Udaipur, Rajasthan</p>
      </div>
    </footer>
  );
}
