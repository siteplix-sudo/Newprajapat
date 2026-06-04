import { useState } from 'react';
import { useListBusinesses, useListBusinessCategories } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';
import { Phone, Globe, MapPin, MessageCircle, Building2, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const CAT_ICONS: Record<string, string> = {
  Construction: '🏗️', 'Interior Design': '🛋️', Hotels: '🏨', Restaurants: '🍽️',
  Healthcare: '🏥', Education: '📚', 'Real Estate': '🏠', Manufacturing: '🏭',
  Traders: '📦', Services: '⚙️',
};

const CAT_HI: Record<string, string> = {
  Construction: 'निर्माण', 'Interior Design': 'इंटीरियर डिज़ाइन', Hotels: 'होटल', Restaurants: 'रेस्तराँ',
  Healthcare: 'स्वास्थ्य सेवा', Education: 'शिक्षा', 'Real Estate': 'रियल एस्टेट',
  Manufacturing: 'विनिर्माण', Traders: 'व्यापारी', Services: 'सेवाएँ',
};

export default function Business() {
  const { t, lang } = useLanguage();
  const [selectedCat, setSelectedCat] = useState('');
  const [page, setPage] = useState(1);

  const { data } = useListBusinesses({ params: { category: selectedCat || undefined, page, limit: 12 } });
  const { data: categories } = useListBusinessCategories();

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-10 px-4 text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-serif mb-1">{t('Business Directory', 'व्यवसाय निर्देशिका')}</h1>
            <p className="text-sm opacity-80">{t('Find trusted Prajapati community businesses', 'विश्वसनीय प्रजापति समाज व्यवसाय खोजें')}</p>
          </div>
          <Link href="/business/list">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
              <Plus className="w-4 h-4" /> {t('List Your Business', 'व्यवसाय सूचीबद्ध करें')}
            </button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={() => { setSelectedCat(''); setPage(1); }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCat ? 'text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
            style={!selectedCat ? { backgroundColor: MAROON } : {}}>
            {t('All Categories', 'सभी श्रेणियाँ')}
          </button>
          {categories?.map(({ category, count }) => (
            <button key={category} onClick={() => { setSelectedCat(category); setPage(1); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCat === category ? 'text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              style={selectedCat === category ? { backgroundColor: MAROON } : {}}>
              {CAT_ICONS[category] ?? '🏢'} {lang === 'hi' ? (CAT_HI[category] ?? category) : category} ({count})
            </button>
          ))}
        </div>

        {!data || data.businesses.length === 0 ? (
          <div className="text-center py-16">
            <Building2 className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">{t('No businesses found in this category', 'इस श्रेणी में कोई व्यवसाय नहीं मिला')}</p>
            <Link href="/business/list"><button className="mt-4 px-5 py-2 rounded-xl text-white text-sm font-medium" style={{ backgroundColor: MAROON }}>{t('Be the first to list!', 'पहले सूचीबद्ध हों!')}</button></Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.businesses.map((biz, i) => (
                <motion.div key={biz.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: `${MAROON}12` }}>
                      {biz.logoUrl ? <img src={biz.logoUrl} alt={biz.name} className="w-full h-full object-cover rounded-xl" /> : (CAT_ICONS[biz.category] ?? '🏢')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">{biz.name}</h3>
                      <p className="text-xs font-medium" style={{ color: MAROON }}>{lang === 'hi' ? (CAT_HI[biz.category] ?? biz.category) : biz.category}</p>
                    </div>
                    {biz.planTier >= 3 && <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>{t('Top', 'शीर्ष')}</span>}
                  </div>
                  {biz.description && <p className="text-xs text-gray-600 mb-3 line-clamp-2">{biz.description}</p>}
                  {biz.city && <p className="flex items-center gap-1 text-xs text-gray-500 mb-3"><MapPin className="w-3 h-3" />{biz.city}</p>}
                  <div className="flex gap-2 flex-wrap">
                    {biz.phone && (
                      <a href={`tel:${biz.phone}`} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full border font-medium hover:bg-gray-50 transition-colors" style={{ borderColor: MAROON, color: MAROON }}>
                        <Phone className="w-3 h-3" /> {t('Call', 'कॉल')}
                      </a>
                    )}
                    {biz.whatsapp && (
                      <a href={`https://wa.me/91${biz.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full border font-medium hover:bg-green-50 transition-colors text-green-600 border-green-400">
                        <MessageCircle className="w-3 h-3" /> WhatsApp
                      </a>
                    )}
                    {biz.website && (
                      <a href={biz.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
                        <Globe className="w-3 h-3" /> {t('Website', 'वेबसाइट')}
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            {data.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50">{t('Previous', 'पिछला')}</button>
                <span className="flex items-center px-4 text-sm text-gray-600">{page} / {data.totalPages}</span>
                <button disabled={page === data.totalPages} onClick={() => setPage(p => p + 1)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50">{t('Next', 'अगला')}</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
