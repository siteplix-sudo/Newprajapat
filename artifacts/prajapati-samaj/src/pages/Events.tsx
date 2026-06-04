import { useLanguage } from '@/context/LanguageContext';
import { useListEvents } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function Events() {
  const { t, lang } = useLanguage();
  const { data, isLoading } = useListEvents();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">
        {t('Upcoming Events', 'आगामी कार्यक्रम')}
      </h1>
      
      {isLoading ? (
        <div className="space-y-6 max-w-4xl mx-auto">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto">
          {data?.map(event => (
            <Card key={event.id} className="overflow-hidden border-primary/10">
              <CardContent className="p-0 flex">
                <div className="bg-primary text-primary-foreground p-6 flex flex-col justify-center items-center w-32 shrink-0">
                  <span className="text-3xl font-bold">{format(new Date(event.eventDate), 'dd')}</span>
                  <span className="uppercase text-sm font-medium">{format(new Date(event.eventDate), 'MMM yyyy')}</span>
                </div>
                <div className="p-6 flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {lang === 'en' ? event.title : event.titleHi}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 flex items-center gap-1">
                    📍 {event.location || t('Location TBA', 'स्थान घोषित किया जाएगा')}
                  </p>
                  <p className="text-muted-foreground">
                    {lang === 'en' ? event.description : (event.descriptionHi || event.description)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
          {(!data || data.length === 0) && (
            <div className="text-center text-muted-foreground py-12">
              {t('No upcoming events found.', 'कोई आगामी कार्यक्रम नहीं मिला।')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
