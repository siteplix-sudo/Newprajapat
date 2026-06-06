import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useGetStats, useListRecentProfiles, useListEvents, useListStories, useListAdvertisements } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Shield, Lock, Users, Search, Star, HeartHandshake, CheckCircle, Crown, Heart, MapPin, GraduationCap, ChevronRight, Building2, Megaphone } from 'lucide-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const DUMMY_PROFILES = [
  { id: 1, name: 'Rahul Prajapat', age: 29, education: 'B.Tech', city: 'Udaipur', gender: 'groom' },
  { id: 2, name: 'Neha Prajapat', age: 26, education: 'M.Com', city: 'Udaipur', gender: 'bride' },
  { id: 3, name: 'Vikram Prajapat', age: 31, education: 'MBA', city: 'Jaipur', gender: 'groom' },
  { id: 4, name: 'Pooja Prajapat', age: 25, education: 'B.Sc', city: 'Kota', gender: 'bride' },
  { id: 5, name: 'Saurabh Prajapat', age: 28, education: 'B.E', city: 'Jodhpur', gender: 'groom' },
  { id: 6, name: 'Anjali Prajapat', age: 27, education: 'M.A', city: 'Udaipur', gender: 'bride' },
];

function ProfileAvatar({ name, gender, size = 200 }: { name: string; gender: string; size?: number }) {
  const isBride = gender === 'bride';
  const bg = isBride ? 'linear-gradient(135deg, #7B112C 0%, #c41e3a 60%, #e8839a 100%)' : 'linear-gradient(135deg, #1a3a6b 0%, #2563eb 60%, #7B112C 100%)';
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const symbol = isBride ? '🌸' : '🪔';
  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: bg }}>
      <div className="text-4xl mb-1">{symbol}</div>
      <div className="text-white font-bold text-lg opacity-90">{initials}</div>
      <div className="text-white/60 text-[10px] mt-1 font-medium">{isBride ? 'Bride' : 'Groom'}</div>
    </div>
  );
}

const PARTNERS = ['Shree Cement', 'JK Lakshmi', 'NITCO', 'Paragon', 'Somany', 'RR Label', 'Orient Bell', 'L&T Construction'];

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const observed = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        let start = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString('en-IN')}+</span>;
}

export default function Home() {
  const { t } = useLanguage();
  const { data: stats } = useGetStats();
  const { data: recentProfiles } = useListRecentProfiles();
  const { data: events } = useListEvents();
  const { data: ads } = useListAdvertisements({ params: { placement: 'homepage_banner' } });

  const statItems = [
    { icon: Users, labelEn: 'Registered Families', labelHi: 'पंजीकृत परिवार', value: stats?.registeredFamilies ?? 2847 },
    { icon: Heart, labelEn: 'Profiles Listed', labelHi: 'वैवाहिक प्रोफ़ाइल', value: stats?.profilesListed ?? 5214 },
    { icon: HeartHandshake, labelEn: 'Successful Matches', labelHi: 'सफल विवाह', value: stats?.successfulMatches ?? 387 },
    { icon: Shield, labelEn: 'Verified Profiles', labelHi: 'सत्यापित प्रोफ़ाइल', value: stats?.verifiedProfiles ?? 1923 },
  ];

  const features = [
    { icon: Shield, en: 'Verified Profiles', hi: 'सत्यापित प्रोफ़ाइल' },
    { icon: Lock, en: 'Secure & Private', hi: 'सुरक्षित एवं गोपनीय' },
    { icon: Users, en: 'Community Focused', hi: 'समाज केन्द्रित' },
    { icon: Search, en: 'Easy Search', hi: 'आसान खोज' },
    { icon: Star, en: 'Trusted Platform', hi: 'विश्वसनीय सेवा' },
    { icon: CheckCircle, en: '100% Safe', hi: '100% सुरक्षित' },
    { icon: HeartHandshake, en: 'Dedicated Support', hi: 'समर्पित सहायता' },
    { icon: Lock, en: 'Profile Privacy', hi: 'प्रोफ़ाइल गोपनीयता' },
  ];

  const upcomingEvents = events?.slice(0, 3) ?? [
    { id: 1, eventDate: '2026-06-15', title: 'Prajapat Parichay Sammelan', titleHi: 'प्रजापत परिचय सम्मेलन', location: 'Udaipur, Rajasthan' },
    { id: 2, eventDate: '2026-06-22', title: 'Samuhik Vivah Mahotsav', titleHi: 'सामूहिक विवाह महोत्सव', location: 'Mewar, Rajasthan' },
    { id: 3, eventDate: '2026-07-05', title: 'Yuva Prajapat Meet', titleHi: 'युवा प्रजापत मिलन समारोह', location: 'Jaipur, Rajasthan' },
  ];

  const profiles = (recentProfiles && recentProfiles.length > 0 ? recentProfiles.map((p) => ({
    id: p.id,
    name: p.name,
    age: p.age,
    education: p.education ?? 'Graduate',
    city: p.city ?? 'Udaipur',
    gender: p.gender,
    photo: p.photo ?? null,
  })) : DUMMY_PROFILES.map(p => ({ ...p, photo: null })));

  return (
    <div className="flex flex-col min-h-screen bg-[#fdf8f5]">

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.png" alt="Hero" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.2) 100%)' }} />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col lg:flex-row items-center gap-8">
          {/* Left content */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="flex-1 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-3 leading-tight font-serif">
              {t('Prajapat Samaj\nMatrimonial Platform', 'प्रजापति समाज\nवैवाहिक मंच')}
            </h1>
            <p className="text-xl md:text-2xl mb-2 font-medium" style={{ color: GOLD }}>
              {t('प्रजापति समाज वैवाहिक मंच', 'Prajapat Samaj Matrimonial Platform')}
            </p>
            <p className="text-base md:text-lg mb-2 text-gray-200 leading-relaxed">
              {t(
                'Find the perfect life partner within Prajapat Samaj.',
                'अपने पुत्र या पुत्री के लिए योग्य जीवनसाथी खोजें'
              )}
            </p>
            <p className="text-sm text-gray-300 mb-6">
              {t(
                'Trusted matrimonial platform for Prajapat families from Udaipur, Mewar and Rajasthan.',
                'उदयपुर, मेवाड़ एवं राजस्थान के प्रजापति समाज के परिवारों के लिए विश्वसनीय वैवाहिक मंच।'
              )}
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <Link href="/register">
                <button className="flex items-center gap-2 px-6 py-3 rounded font-semibold text-white text-sm transition-opacity hover:opacity-90" style={{ backgroundColor: MAROON }}>
                  <Users className="w-4 h-4" /> {t('Create Profile', 'प्रोफ़ाइल बनाएं')}
                </button>
              </Link>
              <Link href="/profiles">
                <button className="flex items-center gap-2 px-6 py-3 rounded font-semibold text-white text-sm border border-white/60 hover:bg-white/20 transition-colors">
                  <Search className="w-4 h-4" /> {t('Search Profiles', 'प्रोफ़ाइल खोजें')}
                </button>
              </Link>
            </div>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 text-xs text-gray-300">
              <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-green-400" /> {t('Verified Profiles', 'सत्यापित प्रोफ़ाइल')}</span>
              <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-blue-400" /> {t('Secure & Trusted', 'सुरक्षित एवं विश्वसनीय')}</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5 text-yellow-400" /> {t('100% Community Focused', '100% समाज केन्द्रित')}</span>
            </div>
          </motion.div>

          {/* Register Now Box */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="w-full max-w-xs bg-white rounded-xl shadow-2xl p-6 shrink-0">
            <div className="text-center mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${MAROON}15` }}>
                <Users className="w-5 h-5" style={{ color: MAROON }} />
              </div>
              <h3 className="text-lg font-bold" style={{ color: MAROON }}>{t('Register Now', 'अभी पंजीकरण करें')}</h3>
            </div>
            <ul className="space-y-2.5 mb-5">
              {[
                [t('Create your profile', 'अपनी प्रोफ़ाइल बनाएं')],
                [t('Select membership plan', 'सदस्यता योजना चुनें')],
                [t('Make secure payment', 'सुरक्षित भुगतान करें')],
                [t('Get listed instantly', 'तुरंत सूचीबद्ध हों')],
                [t('Find your perfect match', 'उपयुक्त रिश्ता खोजें')],
              ].map(([item], i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 shrink-0" style={{ color: MAROON }} />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/register">
              <button className="w-full py-3 rounded font-semibold text-white text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: MAROON }}>
                <Users className="w-4 h-4 inline mr-2" />
                {t('Create Account Now', 'अभी खाता बनाएं')}
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-8" style={{ backgroundColor: MAROON }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {statItems.map(({ icon: Icon, labelEn, labelHi, value }, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="flex justify-center mb-2">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-white/30">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <p className="text-2xl md:text-3xl font-bold"><AnimatedCounter target={value} /></p>
                <p className="text-sm opacity-80 mt-1">{t(labelEn, labelHi)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 font-serif" style={{ color: MAROON }}>
            {t('Why Choose PrajapatSamaj.com?', 'हमारी विशेषताएँ')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {features.map(({ icon: Icon, en, hi }, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2 p-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-1" style={{ backgroundColor: `${MAROON}12` }}>
                  <Icon className="w-6 h-6" style={{ color: MAROON }} />
                </div>
                <p className="text-xs font-medium text-gray-700">{t(en, hi)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MIDDLE ROW: Premium + Business */}
      <section className="py-8 bg-[#fdf8f5]">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Premium Membership */}
          <div className="md:col-span-2 rounded-xl p-6 text-white relative overflow-hidden" style={{ backgroundColor: MAROON }}>
            <div className="absolute top-0 right-0 opacity-10 text-9xl font-bold pointer-events-none">♛</div>
            <div className="flex items-center gap-2 mb-2">
              <Crown className="w-5 h-5" style={{ color: GOLD }} />
              <span className="font-bold text-sm uppercase tracking-wider" style={{ color: GOLD }}>{t('PREMIUM MEMBERSHIP', 'प्रीमियम सदस्यता')}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">{t('Get More Visibility & Better Matches', 'अधिक दृश्यता और बेहतर रिश्ते पाएं')}</h3>
            <div className="flex flex-wrap gap-4 mb-5">
              {[
                { icon: Star, en: 'Featured Profile', hi: 'विशेष से प्रदर्शित प्रोफ़ाइल' },
                { icon: Search, en: 'Priority Listing', hi: 'प्राथमिकता सूचीकरण' },
                { icon: Heart, en: 'Unlimited Interest', hi: 'असीमित रुचि प्रेषण' },
              ].map(({ icon: Icon, en, hi }, i) => (
                <div key={i} className="flex flex-col items-center gap-1 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Icon className="w-5 h-5" style={{ color: GOLD }} />
                  </div>
                  <span className="text-xs opacity-80">{t(en, hi)}</span>
                </div>
              ))}
            </div>
            <Link href="/membership">
              <button className="px-6 py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                {t('View Membership Plans', 'सदस्यता योजनाएं देखें')}
              </button>
            </Link>
          </div>

          {/* Business Directory */}
          <div className="rounded-xl p-6 border-2" style={{ borderColor: GOLD, backgroundColor: '#fffbf0' }}>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5" style={{ color: MAROON }} />
              <span className="text-sm font-bold" style={{ color: MAROON }}>{t('Promote Your Business', 'अपने व्यवसाय का प्रचार करें')}</span>
            </div>
            <h3 className="text-base font-bold text-gray-800 mb-2">{t('Join Our Business Directory', 'व्यवसाय निर्देशिका में शामिल हों')}</h3>
            <p className="text-xs text-gray-600 mb-4">{t('Connect with thousands of Prajapat families & grow your business.', 'हजारों प्रजापति परिवारों तक पहुँचें और अपना व्यवसाय बढ़ाएं।')}</p>
            <Link href="/business/list">
              <button className="w-full py-2.5 rounded font-semibold text-white text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: MAROON }}>
                {t('List Your Business', 'अपना व्यवसाय सूचीबद्ध करें')}
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* RECENT PROFILES */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold font-serif" style={{ color: MAROON }}>
              {t('Recent Profiles', 'हाल ही में जोड़ी गई प्रोफ़ाइलें')}
            </h2>
            <Link href="/profiles" className="flex items-center gap-1 text-sm font-medium hover:underline" style={{ color: MAROON }}>
              {t('View All', 'सभी देखें')} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {profiles.slice(0, 6).map((profile, i) => (
              <Link key={profile.id} href={`/profiles/${profile.id}`}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    {profile.photo ? (
                      <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                        <ProfileAvatar name={profile.name} gender={profile.gender} />
                      </div>
                    )}
                    <button className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition-transform">
                      <Heart className="w-3.5 h-3.5" style={{ color: MAROON }} />
                    </button>
                  </div>
                  <div className="p-2">
                    <p className="font-semibold text-xs text-gray-900 truncate">{profile.name}</p>
                    <p className="text-xs text-gray-500">{profile.age} {t('Yrs', 'वर्ष')}, {profile.education}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-0.5 truncate"><MapPin className="w-2.5 h-2.5" />{profile.city}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AD BANNER + EVENTS */}
      <section className="py-10 bg-[#fdf8f5]">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Ad Banner */}
          <div className="md:col-span-2 rounded-xl overflow-hidden">
            <div className="rounded-xl p-8 text-center text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #3d0917)` }}>
              <Megaphone className="w-12 h-12 mx-auto mb-3" style={{ color: GOLD }} />
              <h3 className="text-xl font-bold mb-2">{t('Your Ad Here', 'आपका विज्ञापन यहाँ प्रदर्शित हो सकता है')}</h3>
              <p className="text-sm opacity-80 mb-4">{t('Reach Thousands of Prajapati Families', 'हजारों प्रजापति परिवारों तक अपनी पहुँच बढ़ाएं')}</p>
              <Link href="/contact">
                <button className="px-6 py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                  {t('Advertise Now', 'विज्ञापन दें')}
                </button>
              </Link>
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base" style={{ color: MAROON }}>{t('Upcoming Events', 'आगामी कार्यक्रम')}</h3>
              <Link href="/events" className="text-xs hover:underline" style={{ color: MAROON }}>{t('View All', 'सभी देखें')}</Link>
            </div>
            <div className="space-y-3">
              {upcomingEvents.map((event, i) => {
                const d = new Date(event.eventDate);
                const day = d.getDate();
                const mon = d.toLocaleString('en', { month: 'short' }).toUpperCase();
                return (
                  <div key={i} className="flex gap-3 items-start bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                    <div className="rounded-lg text-center min-w-[44px] py-1 text-white" style={{ backgroundColor: MAROON }}>
                      <p className="text-lg font-bold leading-tight">{day}</p>
                      <p className="text-[10px] font-medium">{mon}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 leading-tight truncate">{t(event.title, event.titleHi)}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-0.5 mt-0.5"><MapPin className="w-3 h-3" />{event.location}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED PARTNERS */}
      <section className="py-8 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h3 className="text-center text-sm font-semibold text-gray-500 mb-6 uppercase tracking-wider">
            {t('Our Trusted Partners & Supporters', 'हमारे विश्वसनीय सहयोगी एवं प्रायोजक')}
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {PARTNERS.map((name, i) => (
              <div key={i} className="px-4 py-2 border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:border-gray-400 transition-colors whitespace-nowrap">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
