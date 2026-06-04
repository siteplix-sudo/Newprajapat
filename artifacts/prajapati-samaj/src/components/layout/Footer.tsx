import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-serif font-bold text-primary-foreground mb-4">PrajapatiSamaj.com</h3>
          <p className="text-slate-400 text-sm mb-4">
            {t('A premium matrimonial and business platform for the Prajapati community of Rajasthan.', 'राजस्थान के प्रजापति समाज के लिए एक प्रीमियम वैवाहिक और व्यवसायिक मंच।')}
          </p>
          <p className="text-slate-400 text-sm">
            प्रजापति समाज वैवाहिक एवं व्यवसायिक मंच
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-gold-500" style={{ color: '#D4AF37' }}>{t('Quick Links', 'त्वरित लिंक')}</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link href="/" className="hover:text-white">{t('Home', 'होम')}</Link></li>
            <li><Link href="/profiles" className="hover:text-white">{t('Search Profiles', 'प्रोफाइल खोजें')}</Link></li>
            <li><Link href="/membership" className="hover:text-white">{t('Membership', 'सदस्यता')}</Link></li>
            <li><Link href="/business" className="hover:text-white">{t('Business Directory', 'व्यापार निर्देशिका')}</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4" style={{ color: '#D4AF37' }}>{t('Community', 'समाज')}</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link href="/stories" className="hover:text-white">{t('Success Stories', 'सफलता की कहानियां')}</Link></li>
            <li><Link href="/events" className="hover:text-white">{t('Events', 'कार्यक्रम')}</Link></li>
            <li><Link href="/blog" className="hover:text-white">{t('Blog', 'ब्लॉग')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4" style={{ color: '#D4AF37' }}>{t('Contact', 'संपर्क करें')}</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Udaipur, Rajasthan</li>
            <li>info@prajapatisamaj.com</li>
            <li>+91 98765 43210</li>
            <li className="pt-2">
              <Link href="/contact" className="text-primary-foreground hover:underline">
                {t('Send a Message', 'संदेश भेजें')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} PrajapatiSamaj.com. {t('All rights reserved.', 'सर्वाधिकार सुरक्षित।')}</p>
      </div>
    </footer>
  );
}
