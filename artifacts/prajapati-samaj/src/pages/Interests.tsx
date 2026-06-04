import { useLanguage } from '@/context/LanguageContext';
import { useListInterests, useUpdateInterest } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';
import { Heart, Check, X, MapPin, GraduationCap } from 'lucide-react';
import { useState } from 'react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const DUMMY_PHOTOS: Record<string, string[]> = {
  groom: ['https://randomuser.me/api/portraits/men/32.jpg','https://randomuser.me/api/portraits/men/55.jpg'],
  bride: ['https://randomuser.me/api/portraits/women/44.jpg','https://randomuser.me/api/portraits/women/68.jpg'],
};

type Tab = 'received' | 'sent';

export default function Interests() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>('received');
  const updateInterest = useUpdateInterest();

  const { data: interests, isLoading, refetch } = useListInterests({ params: { type: tab } });

  const handleUpdate = async (id: number, status: 'accepted' | 'rejected') => {
    try {
      await updateInterest.mutateAsync({ id, data: { status } });
      toast({ title: status === 'accepted' ? t('Interest accepted!', 'रुचि स्वीकार की गई!') : t('Interest rejected', 'रुचि अस्वीकार की गई') });
      refetch();
    } catch {
      toast({ title: t('Something went wrong', 'कुछ गलत हो गया'), variant: 'destructive' });
    }
  };

  if (!user) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <Heart className="w-12 h-12 mx-auto text-gray-300 mb-4" />
      <p className="text-gray-500 mb-4">{t('Please login to view your interests', 'रुचियाँ देखने के लिए लॉगिन करें')}</p>
      <Link href="/login"><Button style={{ backgroundColor: MAROON }} className="text-white">{t('Login Now', 'अभी लॉगिन करें')}</Button></Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-8 px-4 text-white" style={{ backgroundColor: MAROON }}>
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold font-serif mb-1 flex items-center gap-2"><Heart className="w-6 h-6" style={{ color: GOLD }} />{t('My Interests', 'मेरी रुचियाँ')}</h1>
          <p className="text-sm opacity-80">{t('Manage your sent and received interests', 'भेजी और प्राप्त रुचियाँ प्रबंधित करें')}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-3xl">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-gray-100 mb-6">
          {(['received', 'sent'] as Tab[]).map(t_ => (
            <button key={t_} onClick={() => setTab(t_)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === t_ ? 'text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
              style={tab === t_ ? { backgroundColor: MAROON } : {}}>
              {t_ === 'received' ? t('Received', 'प्राप्त') : t('Sent', 'भेजी')}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-24 bg-gray-200 rounded-2xl animate-pulse" />)}</div>
        ) : interests && interests.length > 0 ? (
          <div className="space-y-4">
            {interests.map((interest, i) => {
              const profile = tab === 'received' ? interest.fromProfile : interest.toProfile;
              if (!profile) return null;
              const photo = profile.photoUrl ?? (DUMMY_PHOTOS[profile.gender]?.[i % 2] ?? 'https://randomuser.me/api/portraits/men/32.jpg');
              const isAccepted = interest.status === 'accepted';
              const isPending = interest.status === 'pending';
              return (
                <div key={interest.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4">
                  <img src={photo} alt={profile.name} className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=7B112C&color=fff&size=100`; }} />
                  <div className="flex-1 min-w-0">
                    <Link href={`/profiles/${profile.id}`}><h3 className="font-bold text-gray-900 hover:underline">{profile.name}</h3></Link>
                    <p className="text-xs text-gray-500">{profile.age} {t('yrs', 'वर्ष')}{profile.education ? `, ${profile.education}` : ''}</p>
                    {profile.city && <p className="text-xs text-gray-400 flex items-center gap-0.5 mt-0.5"><MapPin className="w-3 h-3" />{profile.city}</p>}
                    {isAccepted && interest.fromProfile?.parentMobile && tab === 'received' && (
                      <p className="text-xs text-green-600 font-medium mt-1">📞 {interest.fromProfile.parentMobile}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${isAccepted ? 'bg-green-100 text-green-700' : interest.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700'}`}>
                      {interest.status === 'accepted' ? t('Accepted', 'स्वीकृत') : interest.status === 'rejected' ? t('Rejected', 'अस्वीकृत') : t('Pending', 'प्रतीक्षित')}
                    </span>
                    {tab === 'received' && isPending && (
                      <>
                        <button onClick={() => handleUpdate(interest.id, 'accepted')} className="w-9 h-9 rounded-full flex items-center justify-center bg-green-50 text-green-600 hover:bg-green-100 transition-colors" title={t('Accept', 'स्वीकार करें')}><Check className="w-4 h-4" /></button>
                        <button onClick={() => handleUpdate(interest.id, 'rejected')} className="w-9 h-9 rounded-full flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-100 transition-colors" title={t('Reject', 'अस्वीकार करें')}><X className="w-4 h-4" /></button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-base">{tab === 'received' ? t('No interests received yet', 'अभी तक कोई रुचि प्राप्त नहीं') : t('You have not sent any interests yet', 'अभी तक कोई रुचि नहीं भेजी')}</p>
            {tab === 'sent' && <Link href="/profiles"><Button className="mt-4 text-white text-sm" style={{ backgroundColor: MAROON }}>{t('Browse Profiles', 'प्रोफ़ाइलें देखें')}</Button></Link>}
          </div>
        )}
      </div>
    </div>
  );
}
