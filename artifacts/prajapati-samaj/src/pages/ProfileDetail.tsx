import { useRoute, Link } from 'wouter';
import { useGetProfile, useSendInterest } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { MapPin, GraduationCap, Briefcase, Heart, Shield, Phone, Mail, MessageCircle, ArrowLeft, Calendar, Ruler, IndianRupee } from 'lucide-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

export default function ProfileDetail() {
  const [, params] = useRoute('/profiles/:id');
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const id = parseInt(params?.id ?? '0');

  const { data: profile, isLoading } = useGetProfile(id, { query: { enabled: !!id } });
  const sendInterest = useSendInterest();

  const getPhoto = () => {
    if (profile?.photoUrl) return profile.photoUrl;
    return profile?.gender === 'bride'
      ? 'https://randomuser.me/api/portraits/women/44.jpg'
      : 'https://randomuser.me/api/portraits/men/32.jpg';
  };

  const handleSendInterest = async () => {
    if (!user) { toast({ title: t('Please login first', 'पहले लॉगिन करें'), variant: 'destructive' }); return; }
    try {
      await sendInterest.mutateAsync({ data: { toProfileId: id } });
      toast({ title: t('Interest sent successfully!', 'रुचि सफलतापूर्वक भेज दी गई!') });
    } catch {
      toast({ title: t('Already sent or error occurred', 'रुचि पहले ही भेजी जा चुकी है'), variant: 'destructive' });
    }
  };

  if (isLoading) return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto animate-pulse grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="aspect-[3/4] bg-gray-200 rounded-2xl" />
        <div className="md:col-span-2 space-y-4 pt-4">{[...Array(6)].map((_, i) => <div key={i} className="h-8 bg-gray-200 rounded" />)}</div>
      </div>
    </div>
  );

  if (!profile) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <p className="text-gray-500 text-lg mb-4">{t('Profile not found', 'प्रोफ़ाइल नहीं मिली')}</p>
      <Link href="/profiles"><Button style={{ backgroundColor: MAROON }} className="text-white">← {t('Browse Profiles', 'प्रोफ़ाइलें देखें')}</Button></Link>
    </div>
  );

  const details = [
    { icon: Calendar, label: t('Age', 'आयु'), value: `${profile.age} ${t('years', 'वर्ष')}` },
    { icon: Ruler, label: t('Height', 'ऊंचाई'), value: profile.height },
    { icon: GraduationCap, label: t('Education', 'शिक्षा'), value: profile.education },
    { icon: Briefcase, label: t('Occupation', 'व्यवसाय'), value: profile.occupation },
    { icon: IndianRupee, label: t('Income', 'आय'), value: profile.income },
    { icon: MapPin, label: t('City', 'शहर'), value: profile.city },
    { icon: MapPin, label: t('State', 'राज्य'), value: profile.state },
  ].filter(d => d.value);

  return (
    <div className="min-h-screen bg-[#fdf8f5] pb-12">
      <div className="py-3 px-4 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto">
          <Link href="/profiles" className="flex items-center gap-2 text-sm font-medium hover:underline" style={{ color: MAROON }}>
            <ArrowLeft className="w-4 h-4" /> {t('Back to Profiles', 'प्रोफ़ाइलों पर वापस')}
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4] bg-gray-100">
              <img src={getPhoto()} alt={profile.name} className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=7B112C&color=fff&size=400`; }} />
            </div>
            {profile.isVerified && (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3 text-green-700 text-sm font-medium">
                <Shield className="w-4 h-4" /> {t('Verified Profile', 'सत्यापित प्रोफ़ाइल')}
              </div>
            )}
            {profile.membershipPlan && (
              <div className="rounded-lg p-2 text-center text-sm font-bold capitalize" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                {profile.membershipPlan} {t('Member', 'सदस्य')}
              </div>
            )}
            <Button onClick={handleSendInterest} disabled={sendInterest.isPending} className="w-full text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90" style={{ backgroundColor: MAROON }}>
              <Heart className="w-5 h-5" /> {sendInterest.isPending ? t('Sending...', 'भेज रहे हैं...') : t('Send Interest', 'रुचि भेजें')}
            </Button>
          </div>
          <div className="md:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h1 className="text-2xl md:text-3xl font-bold font-serif mb-1" style={{ color: MAROON }}>{profile.name}</h1>
              <p className="text-gray-500 capitalize mb-4">{t(profile.gender === 'groom' ? 'Groom' : 'Bride', profile.gender === 'groom' ? 'वर' : 'वधू')}</p>
              <div className="grid grid-cols-2 gap-4">
                {details.map(({ icon: Icon, label, value }, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MAROON }} />
                    <div><p className="text-xs text-gray-500">{label}</p><p className="text-sm font-medium text-gray-800">{value}</p></div>
                  </div>
                ))}
              </div>
            </div>
            {profile.about && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-base mb-3" style={{ color: MAROON }}>{t('About', 'परिचय')}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{profile.about}</p>
              </div>
            )}
            {(profile.prefAge || profile.prefEducation || profile.prefLocation) && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-base mb-3" style={{ color: MAROON }}>{t('Partner Preferences', 'जीवनसाथी प्राथमिकताएँ')}</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  {profile.prefAge && <div><p className="text-xs text-gray-500">{t('Age', 'आयु')}</p><p className="font-medium">{profile.prefAge}</p></div>}
                  {profile.prefEducation && <div><p className="text-xs text-gray-500">{t('Education', 'शिक्षा')}</p><p className="font-medium">{profile.prefEducation}</p></div>}
                  {profile.prefLocation && <div><p className="text-xs text-gray-500">{t('Location', 'स्थान')}</p><p className="font-medium">{profile.prefLocation}</p></div>}
                </div>
              </div>
            )}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-base mb-3" style={{ color: MAROON }}>{t('Contact Details', 'संपर्क विवरण')}</h3>
              {user ? (
                <div className="space-y-2">
                  {profile.parentMobile && <a href={`tel:${profile.parentMobile}`} className="flex items-center gap-2 text-sm text-gray-700 hover:underline"><Phone className="w-4 h-4" style={{ color: MAROON }} />{profile.parentMobile}</a>}
                  {profile.parentWhatsapp && <a href={`https://wa.me/91${profile.parentWhatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-600 hover:underline"><MessageCircle className="w-4 h-4" />WhatsApp: {profile.parentWhatsapp}</a>}
                  {profile.parentEmail && <a href={`mailto:${profile.parentEmail}`} className="flex items-center gap-2 text-sm text-gray-700 hover:underline"><Mail className="w-4 h-4" style={{ color: MAROON }} />{profile.parentEmail}</a>}
                  {!profile.parentMobile && !profile.parentEmail && <p className="text-sm text-gray-500">{t('Contact details not available', 'संपर्क विवरण उपलब्ध नहीं')}</p>}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500 mb-3">{t('Login to view contact details', 'संपर्क विवरण देखने के लिए लॉगिन करें')}</p>
                  <Link href="/login"><Button style={{ backgroundColor: MAROON }} className="text-white text-sm">{t('Login Now', 'अभी लॉगिन करें')}</Button></Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
