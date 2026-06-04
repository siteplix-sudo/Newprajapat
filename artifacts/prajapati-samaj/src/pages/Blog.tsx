import { useLanguage } from '@/context/LanguageContext';
import { useListBlogPosts } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'wouter';
import { format } from 'date-fns';

export default function Blog() {
  const { t, lang } = useLanguage();
  const { data, isLoading } = useListBlogPosts();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">
        {t('Community Blog', 'समाज ब्लॉग')}
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-80 w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.map(post => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow border-primary/10 cursor-pointer flex flex-col">
                {post.imageUrl && (
                  <div className="aspect-video w-full overflow-hidden">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-gold-600 font-bold uppercase mb-2" style={{ color: '#D4AF37' }}>
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                    {lang === 'en' ? post.title : post.titleHi}
                  </h3>
                  <div className="text-sm text-muted-foreground mt-auto pt-4 border-t border-border">
                    {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
