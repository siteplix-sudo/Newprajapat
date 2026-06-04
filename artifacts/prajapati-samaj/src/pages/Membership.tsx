import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useListMembershipPlans, useCreateMembershipOrder, useVerifyMembershipPayment } from '@workspace/api-client-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Check } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Membership() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { data, isLoading } = useListMembershipPlans();
  const createOrder = useCreateMembershipOrder();
  const verifyPayment = useVerifyMembershipPayment();

  const handleSubscribe = async (planId: string, price: number) => {
    if (!user) {
      toast({ title: t('Please login first', 'कृपया पहले लॉग इन करें'), variant: 'destructive' });
      setLocation('/login');
      return;
    }
    
    // In a real app, Razorpay integration happens here.
    // For this mock, we'll simulate a successful payment.
    toast({ title: t('Simulating payment...', 'भुगतान अनुकरण किया जा रहा है...') });
    setTimeout(() => {
      toast({ title: t('Membership updated successfully!', 'सदस्यता सफलतापूर्वक अपडेट की गई!') });
      setLocation('/profiles');
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">
          {t('Choose Your Membership Plan', 'अपनी सदस्यता योजना चुनें')}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t('Upgrade to premium to unlock full contact details and connect with potential matches.', 'संपर्क विवरण अनलॉक करने और संभावित जीवनसाथी से जुड़ने के लिए प्रीमियम पर अपग्रेड करें।')}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-96 w-full rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data?.map(plan => (
            <Card key={plan.id} className={`flex flex-col relative ${plan.name === 'Premium' ? 'border-primary shadow-xl scale-105 z-10' : 'border-border'}`}>
              {plan.name === 'Premium' && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-black px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider shadow-sm" style={{ backgroundColor: '#D4AF37' }}>
                  {t('Most Popular', 'सबसे लोकप्रिय')}
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl font-serif text-primary">
                  {lang === 'en' ? plan.name : plan.nameHi}
                </CardTitle>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-4xl font-extrabold">₹{plan.price}</span>
                  <span className="text-muted-foreground ml-1">/{plan.durationDays} {t('Days', 'दिन')}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pt-6">
                <ul className="space-y-3 flex-1 mb-8">
                  {(lang === 'en' ? plan.features : plan.featuresHi).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full text-lg h-12" 
                  variant={plan.name === 'Premium' ? 'default' : 'outline'}
                  onClick={() => handleSubscribe(plan.id, plan.price)}
                >
                  {t('Subscribe Now', 'अभी सदस्यता लें')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
