import { useState } from 'react';
import { useListProfiles } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';
import { Search, Filter, Heart, MapPin, GraduationCap, Shield, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const DUMMY_PHOTOS: Record<string, string[]> = {
  groom: ['https://randomuser.me/api/portraits/men/32.jpg','https://randomuser.me/api/portraits/men/55.jpg','https://randomuser.me/api/portraits/men/78.jpg','https://randomuser.me/api/portraits/men/22.jpg','https://randomuser.me/api/portraits/men/45.jpg','https://randomuser.me/api/portraits/men/67.jpg'],
  bride: ['https://randomuser.me/api/portraits/women/44.jpg','https://randomuser.me/api/portraits/women/68.jpg','https://randomuser.me/api/portraits/women/90.jpg','https://randomuser.me/api/portraits/women/33.jpg','https://randomuser.me/api/portraits/women/56.jpg','https://randomuser.me/api/portraits/women/79.jpg'],
};

export default function Profiles() {
  const { t } = useLanguage();
  const [filters, setFilters] = useState({ gender: '', minAge: '', maxAge: '', education: '', city: '', state: '', premium: false });
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const params = {
    gender: filters.gender || undefined,
    minAge: filters.minAge ? parseInt(filters.minAge) : undefined,
    maxAge: filters.maxAge ? parseInt(filters.maxAge) : undefined,
    education: filters.education || undefined,
    city: filters.city || undefined,
    state: filters.state || undefined,
    premium: filters.premium || undefined,
    page, limit: 12,
  };

  const { data, isLoading } = useListProfiles({ params });

  const getPhoto = (profile: any, index: number) => {
    if (profile.photoUrl) return profile.photoUrl;
    const arr = DUMMY_PHOTOS[profile.gender] ?? DUMMY_PHOTOS.groom;
    return arr[index % arr.length];
  };

  const resetFilters = () => { setFilters({ gender: '', minAge: '', maxAge: '', education: '', city: '', state: '', premium: false }); setPage(1); };

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      {/* Header bar */}
      <div className="py-6 px-4 text-white" style={{ backgroundColor: MAROON }}>
        <div className="container mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold font-serif mb-1">{t('Search Profiles', 'प्रोफ़ाइल खोजें')}</h1>
          <p className="text-sm opacity-80">{t('Find your perfect life partner from the Prajapati community', 'प्रजापति समाज में अपना आदर्श जीवनसाथी खोजें')}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex gap-2">
              {(['', 'groom', 'bride'] as const).map(g => (
                <button key={g} onClick={() => { setFilters(f => ({ ...f, gender: g })); setPage(1); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${filters.gender === g ? 'text-white border-transparent' : 'border-gray-300 text-gray-600 hover:border-gray-400 bg-white'}`}
                  style={filters.gender === g ? { backgroundColor: MAROON, borderColor: MAROON } : {}}>
                  {g === '' ? t('All', 'सभी') : g === 'groom' ? t('Groom', 'वर') : t('Bride', 'वधू')}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-xs border border-gray-300 rounded-lg px-3 py-2 bg-white">
              <Search className="w-4 h-4 text-gray-400" />
              <Input value={filters.city} onChange={e => { setFilters(f => ({ ...f, city: e.target.value })); setPage(1); }} placeholder={t('Search by city...', 'शहर से खोजें...')} className="border-0 p-0 h-auto text-sm focus-visible:ring-0" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" /> {t('More Filters', 'अधिक फ़िल्टर')}
            </button>
            {(filters.gender || filters.city || filters.minAge || filters.education) && (
              <button onClick={resetFilters} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700">
                <X className="w-4 h-4" /> {t('Clear', 'साफ़ करें')}
              </button>
            )}
          </div>

          {showFilters && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-100">
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">{t('Min Age', 'न्यूनतम आयु')}</label>
                <Input type="number" min={18} max={60} value={filters.minAge} onChange={e => setFilters(f => ({ ...f, minAge: e.target.value }))} placeholder="18" /></div>
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">{t('Max Age', 'अधिकतम आयु')}</label>
                <Input type="number" min={18} max={60} value={filters.maxAge} onChange={e => setFilters(f => ({ ...f, maxAge: e.target.value }))} placeholder="45" /></div>
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">{t('Education', 'शिक्षा')}</label>
                <Input value={filters.education} onChange={e => setFilters(f => ({ ...f, education: e.target.value }))} placeholder={t('e.g. B.Tech', 'जैसे: MBA')} /></div>
              <div><label className="text-xs font-medium text-gray-600 mb-1 block">{t('State', 'राज्य')}</label>
                <Input value={filters.state} onChange={e => setFilters(f => ({ ...f, state: e.target.value }))} placeholder={t('e.g. Rajasthan', 'जैसे: राजस्थान')} /></div>
            </div>
          )}
        </div>

        {/* Results count */}
        {!isLoading && data && (
          <p className="text-sm text-gray-500 mb-4">{data.total} {t('profiles found', 'प्रोफ़ाइलें मिलीं')}</p>
        )}

        {/* Profile Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => <div key={i} className="rounded-xl bg-gray-200 animate-pulse aspect-[3/4]" />)}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {data?.profiles?.map((profile, i) => (
                <Link key={profile.id} href={`/profiles/${profile.id}`}>
                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer group">
                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                      <img src={getPhoto(profile, i)} alt={profile.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=7B112C&color=fff&size=200`; }} />
                      {profile.isVerified && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5 font-medium">
                          <Shield className="w-2.5 h-2.5" /> {t('Verified', 'सत्यापित')}
                        </div>
                      )}
                      {profile.membershipPlan && (
                        <div className="absolute top-2 right-2 text-[10px] px-1.5 py-0.5 rounded-full font-bold capitalize" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                          {profile.membershipPlan}
                        </div>
                      )}
                      <button className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition-transform" onClick={(e) => e.preventDefault()}>
                        <Heart className="w-3.5 h-3.5" style={{ color: MAROON }} />
                      </button>
                    </div>
                    <div className="p-2.5">
                      <p className="font-semibold text-xs text-gray-900 truncate">{profile.name}</p>
                      <p className="text-xs text-gray-500">{profile.age} {t('Yrs', 'वर्ष')}{profile.education ? `, ${profile.education}` : ''}</p>
                      {profile.city && <p className="text-xs text-gray-400 flex items-center gap-0.5 truncate mt-0.5"><MapPin className="w-2.5 h-2.5" />{profile.city}</p>}
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Empty state */}
            {data?.profiles?.length === 0 && (
              <div className="text-center py-20">
                <Search className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">{t('No profiles found', 'कोई प्रोफ़ाइल नहीं मिली')}</p>
                <p className="text-gray-400 text-sm mt-1">{t('Try adjusting your filters', 'फ़िल्टर बदलकर देखें')}</p>
                <Button variant="outline" onClick={resetFilters} className="mt-4">{t('Clear Filters', 'फ़िल्टर साफ़ करें')}</Button>
              </div>
            )}

            {/* Pagination */}
            {data && data.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>{t('Previous', 'पिछला')}</Button>
                <span className="flex items-center px-4 text-sm text-gray-600">{t('Page', 'पृष्ठ')} {page} / {data.totalPages}</span>
                <Button variant="outline" disabled={page === data.totalPages} onClick={() => setPage(p => p + 1)}>{t('Next', 'अगला')}</Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
