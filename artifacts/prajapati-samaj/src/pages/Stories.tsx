import { useLanguage } from '@/context/LanguageContext';
import { useListStories } from '@workspace/api-client-react';
import { Heart, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const COUPLE_PHOTOS = [
  'https://randomuser.me/api/portraits/men/41.jpg',
  'https://randomuser.me/api/portraits/men/62.jpg',
  'https://randomuser.me/api/portraits/men/83.jpg',
];

export default function Stories() {
  const { t, lang } = useLanguage();
  const { data: stories, isLoading } = useListStories();

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-10 px-4 text-white text-center" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <Heart className="w-8 h-8 mx-auto mb-3" style={{ color: GOLD }} />
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">{t('Success Stories', 'सफलता की कहानियाँ')}</h1>
        <p className="text-sm opacity-80 max-w-xl mx-auto">{t('Real couples who found their perfect match through PrajapatiSamaj.com', 'वे जोड़े जिन्होंने PrajapatiSamaj.com के माध्यम से अपना आदर्श जीवनसाथी पाया')}</p>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-6xl">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => <div key={i} className="h-64 bg-gray-200 rounded-2xl animate-pulse" />)}
          </div>
        ) : stories && stories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story, i) => (
              <motion.div key={story.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-48 relative overflow-hidden bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center gap-4">
                  <img src={COUPLE_PHOTOS[i % COUPLE_PHOTOS.length]} alt={story.groomName} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md" />
                  <Heart className="w-6 h-6 shrink-0" style={{ color: MAROON }} />
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-100 to-red-100 border-4 border-white shadow-md flex items-center justify-center text-3xl">
                    👰
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: MAROON }}>
                      <Heart className="w-3 h-3 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900">{story.groomName} <span style={{ color: MAROON }}>&amp;</span> {story.brideName}</h3>
                  </div>
                  <p className="text-xs font-medium mb-2" style={{ color: GOLD }}>{t('Married in', 'विवाह वर्ष')} {story.marriageYear}</p>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {lang === 'hi' && story.descriptionHi ? story.descriptionHi : story.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Users className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">{t('No success stories yet. Be the first!', 'अभी तक कोई सफलता की कहानी नहीं। पहले बनें!')}</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 text-center rounded-2xl p-8 text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #3d0917)` }}>
          <h2 className="text-2xl font-bold font-serif mb-3">{t('Your Story Could Be Next!', 'अगली कहानी आपकी हो सकती है!')}</h2>
          <p className="text-sm opacity-80 mb-5">{t('Join thousands of Prajapati families who found their perfect match here.', 'हजारों प्रजापति परिवारों में शामिल हों जिन्होंने यहाँ अपना आदर्श जीवनसाथी पाया।')}</p>
          <a href="/register">
            <button className="px-8 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
              {t('Create Your Profile Now', 'अभी प्रोफ़ाइल बनाएं')}
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
