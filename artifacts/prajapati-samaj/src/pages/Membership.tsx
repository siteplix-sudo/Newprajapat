import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useListMembershipPlans, useCreateMembershipOrder, useVerifyMembershipPayment } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Check, Crown, Star, Zap, Shield } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const PLAN_ICONS = { basic: Shield, premium: Star, elite: Crown };
const PLAN_HIGHLIGHTS = {
  basic: { en: 'Get Started', hi: 'शुरुआत करें' },
  premium: { en: 'Most Popular', hi: 'सबसे लोकप्रिय' },
  elite: { en: 'Best Value', hi: 'सर्वोत्तम मूल्य' },
};

declare global { interface Window { Razorpay: any; } }

export default function Membership() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [processing, setProcessing] = useState<string | null>(null);
  const { data: plans, isLoading } = useListMembershipPlans();
  const createOrder = useCreateMembershipOrder();
  const verifyPayment = useVerifyMembershipPayment();

  const loadRazorpay = () => new Promise<boolean>((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  const handleSubscribe = async (planId: string, planName: string, price: number) => {
    if (!user) {
      toast({ title: t('Please login first', 'कृपया पहले लॉगिन करें'), variant: 'destructive' });
      setLocation('/login');
      return;
    }
    setProcessing(planId);
    try {
      const order = await createOrder.mutateAsync({ data: { planId } });

      // Try to load real Razorpay, fall back to simulation
      const loaded = await loadRazorpay();

      if (loaded && window.Razorpay && order.keyId !== 'rzp_test_placeholder') {
        const options = {
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: 'PrajapatiSamaj.com',
          description: `${planName} Membership`,
          order_id: order.orderId,
          handler: async (response: any) => {
            try {
              await verifyPayment.mutateAsync({ data: { razorpayOrderId: response.razorpay_order_id, razorpayPaymentId: response.razorpay_payment_id, razorpaySignature: response.razorpay_signature, planId } });
              toast({ title: t('Payment successful! Membership activated.', 'भुगतान सफल! सदस्यता सक्रिय हो गई।') });
              setLocation('/profiles');
            } catch (e) {
              toast({ variant: 'destructive', title: t('Payment verification failed', 'भुगतान सत्यापन विफल') });
            }
          },
          prefill: { name: user.fatherName, email: user.email, contact: user.mobile },
          theme: { color: MAROON },
          modal: { ondismiss: () => setProcessing(null) },
        };
        new window.Razorpay(options).open();
      } else {
        // Simulation: show payment UI
        toast({ title: t('Opening payment gateway...', 'भुगतान गेटवे खुल रहा है...') });
        await new Promise(r => setTimeout(r, 1200));
        // Simulate payment verification
        await verifyPayment.mutateAsync({ data: { razorpayOrderId: order.orderId, razorpayPaymentId: `pay_demo_${Date.now()}`, razorpaySignature: 'demo_signature', planId } });
        toast({ title: t('Payment successful! Your profile is now live.', 'भुगतान सफल! आपकी प्रोफ़ाइल अब लाइव है।') });
        setLocation('/profiles');
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: t('Payment failed', 'भुगतान विफल'), description: error?.message ?? 'Please try again' });
    } finally {
      setProcessing(null);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: 'linear-gradient(180deg, #fdf8f5 0%, #fff 100%)' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Crown className="w-6 h-6" style={{ color: GOLD }} />
            <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: MAROON }}>{t('Membership Plans', 'सदस्यता योजनाएँ')}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-serif mb-3" style={{ color: MAROON }}>
            {t('Choose Your Membership Plan', 'अपनी सदस्यता योजना चुनें')}
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            {t('Unlock your profile visibility and connect with compatible matches in the Prajapati community.', 'अपनी प्रोफ़ाइल दृश्यता अनलॉक करें और प्रजापति समाज में संगत रिश्तों से जुड़ें।')}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => <div key={i} className="h-96 rounded-2xl bg-gray-100 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans?.map((plan, idx) => {
              const Icon = PLAN_ICONS[plan.id as keyof typeof PLAN_ICONS] ?? Shield;
              const highlight = PLAN_HIGHLIGHTS[plan.id as keyof typeof PLAN_HIGHLIGHTS];
              const isPremium = plan.id === 'premium';
              const isElite = plan.id === 'elite';
              return (
                <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-2xl overflow-hidden flex flex-col ${isPremium ? 'shadow-2xl scale-105 z-10' : 'shadow-md border border-gray-100'}`}>
                  {highlight && (
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold z-10" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                      {t(highlight.en, highlight.hi)}
                    </div>
                  )}
                  <div className={`p-6 pt-10 text-center flex flex-col flex-1 ${isPremium || isElite ? 'text-white' : 'text-gray-800 bg-white'}`}
                    style={isPremium ? { background: `linear-gradient(160deg, ${MAROON}, #a01535)` } : isElite ? { background: 'linear-gradient(160deg, #1a0a0e, #3d0917)', color: 'white' } : {}}>
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${isPremium || isElite ? 'bg-white/20' : 'bg-red-50'}`}>
                      <Icon className="w-7 h-7" style={{ color: isPremium || isElite ? GOLD : MAROON }} />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{lang === 'en' ? plan.name : plan.nameHi}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-extrabold">₹{plan.price.toLocaleString('en-IN')}</span>
                      <span className="text-sm opacity-70 ml-1">/ {t('Year', 'वर्ष')}</span>
                    </div>

                    <ul className="space-y-2.5 text-left mb-6 flex-1">
                      {(lang === 'en' ? plan.features : plan.featuresHi).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPremium || isElite ? 'text-green-300' : 'text-green-600'}`} />
                          <span className={isPremium || isElite ? 'opacity-90' : 'text-gray-600'}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleSubscribe(plan.id, lang === 'en' ? plan.name : plan.nameHi, plan.price)}
                      disabled={processing === plan.id}
                      className="w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 disabled:opacity-60"
                      style={isPremium ? { backgroundColor: GOLD, color: '#1a0a0e' } : isElite ? { backgroundColor: GOLD, color: '#1a0a0e' } : { backgroundColor: MAROON, color: 'white' }}>
                      {processing === plan.id ? t('Processing...', 'प्रक्रिया में...') : t('Subscribe Now', 'अभी सदस्यता लें')}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Demo note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2 text-sm text-amber-800">
            <Zap className="w-4 h-4" />
            {t('Demo mode: Payment will be simulated. Add Razorpay keys to go live.', 'डेमो मोड: भुगतान का अनुकरण किया जाएगा। लाइव के लिए Razorpay कुंजी जोड़ें।')}
          </div>
        </div>

        {/* Business Plans */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold font-serif text-center mb-6" style={{ color: MAROON }}>
            {t('Business Listing Plans', 'व्यवसाय सूचीकरण योजनाएँ')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { price: 1999, name: t('Basic Listing', 'बेसिक लिस्टिंग'), features: [t('1 year listing', '1 वर्ष लिस्टिंग'), t('Basic profile', 'बेसिक प्रोफ़ाइल'), t('1 photo', '1 फोटो')] },
              { price: 4999, name: t('Featured Listing', 'फ़ीचर्ड लिस्टिंग'), features: [t('1 year listing', '1 वर्ष लिस्टिंग'), t('Featured badge', 'फ़ीचर्ड बैज'), t('5 photos', '5 फोटो'), t('Priority placement', 'प्राथमिक स्थान')] },
              { price: 9999, name: t('Premium Listing', 'प्रीमियम लिस्टिंग'), features: [t('1 year listing', '1 वर्ष लिस्टिंग'), t('Top placement', 'शीर्ष स्थान'), t('Unlimited photos', 'असीमित फोटो'), t('WhatsApp button', 'व्हाट्सएप बटन'), t('Social media links', 'सोशल मीडिया लिंक')] },
            ].map((b, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <p className="font-bold text-base mb-1" style={{ color: MAROON }}>{b.name}</p>
                <p className="text-2xl font-extrabold text-gray-800 mb-3">₹{b.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-gray-500">/{t('Year', 'वर्ष')}</span></p>
                <ul className="space-y-1.5 mb-4">
                  {b.features.map((f, j) => <li key={j} className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-3.5 h-3.5 text-green-500" />{f}</li>)}
                </ul>
                <a href="/business/list"><Button className="w-full text-white text-sm hover:opacity-90" style={{ backgroundColor: MAROON }}>{t('Get Started', 'शुरू करें')}</Button></a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
