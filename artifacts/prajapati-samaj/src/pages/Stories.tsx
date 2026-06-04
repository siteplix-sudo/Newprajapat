import { useLanguage } from '@/context/LanguageContext';
import { useListStories } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Stories() {
  const { t, lang } = useLanguage();
  const { data, isLoading } = useListStories();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">
        {t('Success Stories', 'सफलता की कहानियां')}
      </h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        {t('Read the beautiful journeys of couples who found their perfect match through our platform.', 'उन जोड़ों की खूबसूरत यात्राएं पढ़ें जिन्होंने हमारे मंच के माध्यम से अपना जीवनसाथी पाया।')}
      </p>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-64 w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data?.map(story => (
            <Card key={story.id} className="overflow-hidden border-primary/10">
              <div className="md:flex h-full">
                <div className="md:w-1/3 bg-muted aspect-square md:aspect-auto">
                  {story.photoUrl ? (
                    <img src={story.photoUrl} alt={`${story.groomName} & ${story.brideName}`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-cream-100 text-primary">💍</div>
                  )}
                </div>
                <CardContent className="p-6 md:w-2/3 flex flex-col justify-center">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-1">
                    {story.groomName} & {story.brideName}
                  </h3>
                  <p className="text-sm text-gold-600 font-medium mb-4" style={{ color: '#D4AF37' }}>
                    {t('Married in', 'विवाह वर्ष')} {story.marriageYear}
                  </p>
                  <p className="text-muted-foreground line-clamp-4">
                    {lang === 'en' ? story.description : (story.descriptionHi || story.description)}
                  </p>
                </CardContent>
              </div>
            </Card>
          ))}
          {(!data || data.length === 0) && (
            <div className="col-span-full text-center text-muted-foreground py-12">
              {t('No stories published yet.', 'अभी तक कोई कहानी प्रकाशित नहीं हुई है।')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
