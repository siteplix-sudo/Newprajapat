import { useLanguage } from '@/context/LanguageContext';
import { useListInterests, useUpdateInterest } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function Interests() {
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const { data: sentInterests, isLoading: sentLoading, refetch: refetchSent } = useListInterests({ type: 'sent' });
  const { data: receivedInterests, isLoading: receivedLoading, refetch: refetchReceived } = useListInterests({ type: 'received' });
  const updateInterest = useUpdateInterest();

  const handleUpdate = async (id: number, status: string) => {
    try {
      await updateInterest.mutateAsync({ id, data: { status } });
      toast({ title: t('Status updated', 'स्थिति अपडेट की गई') });
      refetchSent();
      refetchReceived();
    } catch (e: any) {
      toast({ title: t('Error updating', 'त्रुटि'), description: e.message, variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">{t('My Interests', 'मेरी रुचियां')}</h1>
      
      <Tabs defaultValue="received">
        <TabsList className="mb-6">
          <TabsTrigger value="received">{t('Received', 'प्राप्त')}</TabsTrigger>
          <TabsTrigger value="sent">{t('Sent', 'भेजे गए')}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="received">
          {receivedLoading ? <Skeleton className="h-32 w-full" /> : (
            <div className="space-y-4">
              {receivedInterests?.map(interest => (
                <Card key={interest.id}>
                  <CardContent className="flex items-center justify-between p-6">
                    <div>
                      <h3 className="font-bold">{interest.fromProfile?.name || 'Unknown'}</h3>
                      <p className="text-sm text-muted-foreground">Status: {interest.status}</p>
                    </div>
                    {interest.status === 'pending' && (
                      <div className="space-x-2">
                        <Button onClick={() => handleUpdate(interest.id, 'accepted')} className="bg-green-600 hover:bg-green-700">{t('Accept', 'स्वीकार करें')}</Button>
                        <Button onClick={() => handleUpdate(interest.id, 'rejected')} variant="destructive">{t('Reject', 'अस्वीकार करें')}</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              {(!receivedInterests || receivedInterests.length === 0) && <p className="text-muted-foreground py-8 text-center">{t('No interests received.', 'कोई रुचि प्राप्त नहीं हुई।')}</p>}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="sent">
          {sentLoading ? <Skeleton className="h-32 w-full" /> : (
            <div className="space-y-4">
              {sentInterests?.map(interest => (
                <Card key={interest.id}>
                  <CardContent className="flex items-center justify-between p-6">
                    <div>
                      <h3 className="font-bold">{interest.toProfile?.name || 'Unknown'}</h3>
                      <p className="text-sm text-muted-foreground">Status: <span className="uppercase font-semibold">{interest.status}</span></p>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {(!sentInterests || sentInterests.length === 0) && <p className="text-muted-foreground py-8 text-center">{t('No interests sent.', 'कोई रुचि नहीं भेजी गई।')}</p>}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
