import { useParams, Link } from 'wouter';
import { useGetProfile, useSendInterest } from '@workspace/api-client-react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function ProfileDetail() {
  const { id } = useParams<{ id: string }>();
  const profileId = parseInt(id || '0');
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const { data: profile, isLoading } = useGetProfile(profileId, {
    query: { enabled: !!profileId, queryKey: ['profile', profileId] }
  });

  const sendInterest = useSendInterest();

  const handleSendInterest = async () => {
    if (!user) {
      toast({ title: t('Please login first', 'कृपया पहले लॉग इन करें'), variant: 'destructive' });
      return;
    }
    try {
      await sendInterest.mutateAsync({ data: { toProfileId: profileId } });
      toast({ title: t('Interest sent successfully!', 'रुचि सफलतापूर्वक भेजी गई!') });
    } catch (e: any) {
      toast({ title: t('Failed to send interest', 'रुचि भेजने में विफल'), description: e.message, variant: 'destructive' });
    }
  };

  if (isLoading) return <div className="container mx-auto p-8"><Skeleton className="h-[60vh] w-full" /></div>;
  if (!profile) return <div className="container mx-auto p-8 text-center">{t('Profile not found', 'प्रोफाइल नहीं मिला')}</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link href="/profiles" className="text-primary hover:underline mb-6 inline-block">
        ← {t('Back to Profiles', 'प्रोफाइल पर वापस जाएं')}
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="overflow-hidden shadow-lg border-primary/20">
            <div className="aspect-[3/4] bg-muted relative">
              {profile.photoUrl ? (
                <img src={profile.photoUrl} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground text-6xl font-serif bg-cream-50">
                  {profile.name.charAt(0)}
                </div>
              )}
            </div>
            <CardContent className="p-6 text-center">
              <Button size="lg" className="w-full" onClick={handleSendInterest} disabled={sendInterest.isPending}>
                {sendInterest.isPending ? t('Sending...', 'भेज रहा है...') : t('Send Interest', 'रुचि भेजें')}
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl font-serif font-bold text-primary mb-2 flex items-center gap-3">
              {profile.name}
              {profile.isVerified && <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full tracking-wide">✓ {t('Verified', 'सत्यापित')}</span>}
            </h1>
            <p className="text-lg text-muted-foreground">{profile.age} {t('Years', 'वर्ष')} • {profile.city}, {profile.state}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-cream-50 rounded-lg border border-primary/10">
              <p className="text-sm text-muted-foreground mb-1">{t('Education', 'शिक्षा')}</p>
              <p className="font-medium">{profile.education || '-'}</p>
            </div>
            <div className="p-4 bg-cream-50 rounded-lg border border-primary/10">
              <p className="text-sm text-muted-foreground mb-1">{t('Occupation', 'व्यवसाय')}</p>
              <p className="font-medium">{profile.occupation || '-'}</p>
            </div>
            <div className="p-4 bg-cream-50 rounded-lg border border-primary/10">
              <p className="text-sm text-muted-foreground mb-1">{t('Height', 'ऊंचाई')}</p>
              <p className="font-medium">{profile.height || '-'}</p>
            </div>
            <div className="p-4 bg-cream-50 rounded-lg border border-primary/10">
              <p className="text-sm text-muted-foreground mb-1">{t('Income', 'आय')}</p>
              <p className="font-medium">{profile.income || '-'}</p>
            </div>
          </div>

          {profile.about && (
            <div>
              <h3 className="text-xl font-bold text-foreground mb-3 border-b pb-2">{t('About Me', 'मेरे बारे में')}</h3>
              <p className="text-muted-foreground whitespace-pre-line leading-relaxed">{profile.about}</p>
            </div>
          )}

          <div>
            <h3 className="text-xl font-bold text-foreground mb-3 border-b pb-2">{t('Partner Preferences', 'साथी की प्राथमिकताएं')}</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">{t('Age:', 'आयु:')}</strong> {profile.prefAge || '-'}</li>
              <li><strong className="text-foreground">{t('Education:', 'शिक्षा:')}</strong> {profile.prefEducation || '-'}</li>
              <li><strong className="text-foreground">{t('Location:', 'स्थान:')}</strong> {profile.prefLocation || '-'}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
