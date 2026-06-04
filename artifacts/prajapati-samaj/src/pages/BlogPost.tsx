import { useRoute, Link } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useGetBlogPost } from '@workspace/api-client-react';
import { ArrowLeft, Calendar, BookOpen } from 'lucide-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

export default function BlogPost() {
  const [, params] = useRoute('/blog/:id');
  const { t, lang } = useLanguage();
  const id = parseInt(params?.id ?? '0');
  const { data: post, isLoading } = useGetBlogPost(id, { query: { enabled: !!id } });

  if (isLoading) return (
    <div className="container mx-auto px-4 py-8 max-w-3xl animate-pulse">
      <div className="h-8 w-32 bg-gray-200 rounded mb-6" />
      <div className="h-10 bg-gray-200 rounded mb-4" />
      <div className="h-64 bg-gray-200 rounded mb-6" />
      {[1,2,3,4,5].map(i => <div key={i} className="h-4 bg-gray-200 rounded mb-3" />)}
    </div>
  );

  if (!post) return (
    <div className="container mx-auto px-4 py-20 text-center">
      <p className="text-gray-500 mb-4">{t('Post not found', 'पोस्ट नहीं मिली')}</p>
      <Link href="/blog"><span className="text-sm font-medium underline" style={{ color: MAROON }}>← {t('Back to Blog', 'ब्लॉग पर वापस')}</span></Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fdf8f5] pb-12">
      <div className="py-3 px-4 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto">
          <Link href="/blog" className="flex items-center gap-2 text-sm font-medium hover:underline" style={{ color: MAROON }}>
            <ArrowLeft className="w-4 h-4" /> {t('Back to Blog', 'ब्लॉग पर वापस')}
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {post.imageUrl && (
            <div className="h-64 overflow-hidden">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: MAROON, color: 'white' }}>{post.category}</span>
              <span className="flex items-center gap-1 text-xs text-gray-400"><Calendar className="w-3 h-3" />{new Date(post.createdAt).toLocaleDateString('en-IN')}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-serif mb-4" style={{ color: MAROON }}>
              {lang === 'hi' ? post.titleHi : post.title}
            </h1>
            <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
              {(lang === 'hi' ? post.contentHi : post.content).split('\n').map((para, i) => (
                <p key={i} className="mb-3">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
