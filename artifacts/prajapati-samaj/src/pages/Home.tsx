import { useLanguage } from '@/context/LanguageContext';
import { useGetStats, useListRecentProfiles } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Home() {
  const { t } = useLanguage();
  const { data: stats } = useGetStats();
  const { data: recentProfiles } = useListRecentProfiles();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url(/hero-bg.png)',
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-20 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 leading-tight">
              {t('Find Your Perfect Match', 'अपना जीवनसाथी खोजें')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gold-200" style={{ color: '#D4AF37' }}>
              {t('The most trusted matrimonial platform for the Prajapati community', 'प्रजापति समाज के लिए सबसे विश्वसनीय वैवाहिक मंच')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8">
                  {t('Register Free', 'मुफ्त पंजीकरण करें')}
                </Button>
              </Link>
              <Link href="/profiles">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/20 text-lg px-8">
                  {t('Browse Profiles', 'प्रोफाइल देखें')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="w-full flex justify-center -mt-8 relative z-30 mb-12">
        <img src="/mandala.png" alt="Decorative Mandala" className="w-24 h-24 drop-shadow-lg" />
      </div>

      {/* Stats Section */}
      <section className="py-16 bg-cream-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">
                {stats?.registeredFamilies || '5000+'}
              </h3>
              <p className="text-muted-foreground">{t('Registered Families', 'पंजीकृत परिवार')}</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">
                {stats?.profilesListed || '10000+'}
              </h3>
              <p className="text-muted-foreground">{t('Profiles Listed', 'प्रोफाइल सूचीबद्ध')}</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">
                {stats?.successfulMatches || '1500+'}
              </h3>
              <p className="text-muted-foreground">{t('Successful Matches', 'सफल विवाह')}</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary mb-2">
                {stats?.verifiedProfiles || '8000+'}
              </h3>
              <p className="text-muted-foreground">{t('Verified Profiles', 'सत्यापित प्रोफाइल')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
