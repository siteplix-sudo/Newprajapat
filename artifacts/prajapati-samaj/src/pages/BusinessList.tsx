import { useLanguage } from '@/context/LanguageContext';
import { useCreateBusiness } from '@workspace/api-client-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { Building2, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const CATEGORIES = ['Construction', 'Interior Design', 'Hotels', 'Restaurants', 'Healthcare', 'Education', 'Real Estate', 'Manufacturing', 'Traders', 'Services'];

const schema = z.object({
  name: z.string().min(2, 'Business name required'),
  category: z.string().min(1, 'Category required'),
  description: z.string().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  website: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  planTier: z.number().min(1).max(3),
});

type FormData = z.infer<typeof schema>;

const PLANS = [
  { tier: 1, name: 'Basic', nameHi: 'बेसिक', price: 1999, features: ['1 year listing', 'Basic profile', '1 photo'] },
  { tier: 2, name: 'Featured', nameHi: 'फ़ीचर्ड', price: 4999, features: ['Featured badge', '5 photos', 'Priority placement'] },
  { tier: 3, name: 'Premium', nameHi: 'प्रीमियम', price: 9999, features: ['Top placement', 'Unlimited photos', 'WhatsApp button', 'Social links'] },
];

export default function BusinessList() {
  const { t, lang } = useLanguage();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [selectedTier, setSelectedTier] = useState(1);
  const createBusiness = useCreateBusiness();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { planTier: 1 },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await createBusiness.mutateAsync({ data: { ...data, planTier: selectedTier } });
      toast({ title: t('Business listed successfully!', 'व्यवसाय सफलतापूर्वक सूचीबद्ध हो गया!') });
      setLocation('/business');
    } catch (e: any) {
      toast({ variant: 'destructive', title: t('Failed to list business', 'व्यवसाय सूचीबद्ध करने में विफल'), description: e?.message });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf8f5] pb-12">
      <div className="py-8 px-4 text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <div className="container mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold font-serif flex items-center gap-2">
            <Building2 className="w-7 h-7" style={{ color: GOLD }} /> {t('List Your Business', 'अपना व्यवसाय सूचीबद्ध करें')}
          </h1>
          <p className="text-sm opacity-80 mt-1">{t('Reach thousands of Prajapati families across Rajasthan', 'राजस्थान भर के हजारों प्रजापति परिवारों तक पहुँचें')}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Plan Selection */}
        <h2 className="text-lg font-bold mb-4 font-serif" style={{ color: MAROON }}>{t('Choose a Listing Plan', 'लिस्टिंग योजना चुनें')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {PLANS.map(plan => (
            <button key={plan.tier} onClick={() => setSelectedTier(plan.tier)}
              className={`rounded-2xl p-5 text-left transition-all border-2 ${selectedTier === plan.tier ? 'text-white' : 'bg-white text-gray-800 border-gray-200 hover:border-gray-300'}`}
              style={selectedTier === plan.tier ? { background: `linear-gradient(135deg, ${MAROON}, #a01535)`, borderColor: MAROON } : {}}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold">{lang === 'hi' ? plan.nameHi : plan.name}</p>
                {selectedTier === plan.tier && <CheckCircle className="w-5 h-5" style={{ color: GOLD }} />}
              </div>
              <p className="text-xl font-extrabold mb-3">₹{plan.price.toLocaleString('en-IN')}/ {t('yr', 'वर्ष')}</p>
              <ul className="space-y-1">
                {plan.features.map((f, i) => <li key={i} className={`text-xs ${selectedTier === plan.tier ? 'opacity-80' : 'text-gray-600'}`}>✓ {f}</li>)}
              </ul>
            </button>
          ))}
        </div>

        {/* Business Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold mb-5 font-serif" style={{ color: MAROON }}>{t('Business Details', 'व्यवसाय विवरण')}</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Business Name *', 'व्यवसाय का नाम *')}</label>
                <Input {...register('name')} placeholder={t('e.g. Prajapati Constructions', 'जैसे: प्रजापति कंस्ट्रक्शन')} />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Category *', 'श्रेणी *')}</label>
                <select {...register('category')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                  <option value="">{t('Select Category', 'श्रेणी चुनें')}</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Phone Number', 'फोन नंबर')}</label>
                <Input type="tel" {...register('phone')} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">WhatsApp</label>
                <Input type="tel" {...register('whatsapp')} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Website', 'वेबसाइट')}</label>
                <Input {...register('website')} placeholder="https://example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('City', 'शहर')}</label>
                <Input {...register('city')} placeholder={t('e.g. Udaipur', 'जैसे: उदयपुर')} />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Address', 'पता')}</label>
                <Input {...register('address')} placeholder={t('Complete business address', 'पूरा व्यवसाय पता')} />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Business Description', 'व्यवसाय विवरण')}</label>
                <Textarea {...register('description')} rows={3} placeholder={t('Describe your business, services, specializations...', 'अपने व्यवसाय, सेवाओं, विशेषताओं का वर्णन करें...')} />
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" className="w-full text-white font-semibold py-3 rounded-xl hover:opacity-90" style={{ backgroundColor: MAROON }} disabled={createBusiness.isPending}>
                {createBusiness.isPending ? t('Submitting...', 'जमा हो रहा है...') : t('Submit & Get Listed', 'जमा करें और सूचीबद्ध हों')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
