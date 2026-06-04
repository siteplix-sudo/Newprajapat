import { useParams, Link } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useGetBlogPost } from '@workspace/api-client-react';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const postId = parseInt(id || '0');
  const { t, lang } = useLanguage();
  
  const { data: post, isLoading } = useGetBlogPost(postId, {
    query: { enabled: !!postId, queryKey: ['blog', postId] }
  });

  if (isLoading) return <div className="container mx-auto p-8 max-w-3xl"><Skeleton className="h-96 w-full" /></div>;
  if (!post) return <div className="container mx-auto p-8 text-center">{t('Post not found', 'पोस्ट नहीं मिला')}</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/blog" className="text-primary hover:underline mb-8 inline-block">
        ← {t('Back to Blog', 'ब्लॉग पर वापस जाएं')}
      </Link>
      
      {post.imageUrl && (
        <img src={post.imageUrl} alt={post.title} className="w-full aspect-video object-cover rounded-xl mb-8 shadow-md" />
      )}
      
      <div className="mb-8">
        <span className="text-sm font-bold uppercase text-gold-600" style={{ color: '#D4AF37' }}>{post.category}</span>
        <h1 className="text-4xl font-serif font-bold text-foreground mt-2 mb-4">
          {lang === 'en' ? post.title : post.titleHi}
        </h1>
        <div className="text-sm text-muted-foreground">
          {format(new Date(post.createdAt), 'MMMM dd, yyyy')}
        </div>
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert">
        {(lang === 'en' ? post.content : post.contentHi).split('\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
