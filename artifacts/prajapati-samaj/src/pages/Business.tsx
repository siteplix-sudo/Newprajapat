import { useListBusinesses } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function Business() {
  const { t } = useLanguage();
  const { data, isLoading } = useListBusinesses();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">
            {t('Business Directory', 'व्यापार निर्देशिका')}
          </h1>
          <p className="text-muted-foreground">
            {t('Support and connect with Prajapati businesses', 'प्रजापति व्यवसायों का समर्थन करें और उनसे जुड़ें')}
          </p>
        </div>
        <Link href="/business/list">
          <Button className="bg-gold-500 hover:bg-gold-600 text-black" style={{ backgroundColor: '#D4AF37' }}>
            {t('List Your Business', 'अपना व्यवसाय सूचीबद्ध करें')}
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}><CardContent className="p-6"><Skeleton className="h-24 w-full" /></CardContent></Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.businesses?.map((biz) => (
            <Card key={biz.id} className="overflow-hidden hover:shadow-md transition-all border-primary/10">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-cream-100 border flex items-center justify-center shrink-0 overflow-hidden">
                    {biz.logoUrl ? <img src={biz.logoUrl} alt={biz.name} className="w-full h-full object-cover" /> : <span className="text-2xl text-primary font-bold">{biz.name.charAt(0)}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg truncate text-primary">{biz.name}</h3>
                    <p className="text-sm text-gold-600 font-medium mb-2">{biz.category}</p>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p className="truncate">📍 {biz.city}</p>
                      {biz.phone && <p>📞 {biz.phone}</p>}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
