import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useListBlogPosts } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { BookOpen, Calendar, Tag, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const CATEGORIES = ['Community News', 'Marriage Success Stories', 'Events', 'Announcements'];
const CATEGORIES_HI = ['सामुदायिक समाचार', 'विवाह सफलता कहानियाँ', 'कार्यक्रम', 'घोषणाएँ'];

export default function Blog() {
  const { t, lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('');
  const { data: posts, isLoading } = useListBlogPosts({ params: { category: selectedCategory || undefined } });

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-10 px-4 text-white text-center" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <BookOpen className="w-8 h-8 mx-auto mb-3" style={{ color: GOLD }} />
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">{t('Community Blog', 'सामुदायिक ब्लॉग')}</h1>
        <p className="text-sm opacity-80">{t('News, stories and announcements from the Prajapati community', 'प्रजापति समाज की खबरें, कहानियाँ और घोषणाएँ')}</p>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={() => setSelectedCategory('')} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCategory ? 'text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`} style={!selectedCategory ? { backgroundColor: MAROON } : {}}>
            {t('All', 'सभी')}
          </button>
          {CATEGORIES.map((cat, i) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat ? 'text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
              style={selectedCategory === cat ? { backgroundColor: MAROON } : {}}>
              {lang === 'hi' ? CATEGORIES_HI[i] : cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1,2,3,4].map(i => <div key={i} className="h-56 bg-gray-200 rounded-2xl animate-pulse" />)}
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                <Link href={`/blog/${post.id}`}>
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer group">
                    <div className="h-40 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${MAROON}15, ${GOLD}15)` }}>
                      {post.imageUrl ? (
                        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen className="w-12 h-12 opacity-30" style={{ color: MAROON }} />
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: MAROON, color: 'white' }}>{post.category}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 mb-2 group-hover:underline line-clamp-2" style={{ textDecorationColor: MAROON }}>
                        {lang === 'hi' ? post.titleHi : post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{lang === 'hi' ? post.contentHi?.substring(0, 120) : post.content?.substring(0, 120)}...</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <Calendar className="w-3 h-3" />{new Date(post.createdAt).toLocaleDateString('en-IN')}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-medium" style={{ color: MAROON }}>
                          {t('Read more', 'और पढ़ें')} <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">{t('No blog posts yet', 'अभी कोई ब्लॉग पोस्ट नहीं')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
