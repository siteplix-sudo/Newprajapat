import { useListProfiles } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Profiles() {
  const { t } = useLanguage();
  const { data, isLoading } = useListProfiles();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8 text-center">
        {t('Browse Profiles', 'प्रोफाइल खोजें')}
      </h1>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="h-64 w-full" />
              <CardContent className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data?.profiles?.map(profile => (
            <Link key={profile.id} href={`/profiles/${profile.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border-primary/10 group">
                <div className="aspect-[3/4] relative overflow-hidden bg-muted">
                  {profile.photoUrl ? (
                    <img src={profile.photoUrl} alt={profile.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-4xl font-serif bg-cream-50">
                      {profile.name.charAt(0)}
                    </div>
                  )}
                  {profile.isVerified && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center shadow-md">
                      ✓ {t('Verified', 'सत्यापित')}
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg text-foreground truncate">{profile.name}</h3>
                  <div className="text-sm text-muted-foreground mt-1 space-y-1">
                    <p>{profile.age} {t('Yrs', 'वर्ष')} • {profile.height}</p>
                    <p className="truncate">{profile.education}</p>
                    <p className="truncate">{profile.city}, {profile.state}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
          {data?.profiles?.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              {t('No profiles found.', 'कोई प्रोफाइल नहीं मिला।')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
