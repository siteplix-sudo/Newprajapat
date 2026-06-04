import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegister, useCreateProfile } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, User, Users, ChevronRight, Upload } from 'lucide-react';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const parentSchema = z.object({
  fatherName: z.string().min(2, 'Required'),
  motherName: z.string().min(2, 'Required'),
  mobile: z.string().min(10, 'Enter valid mobile'),
  whatsapp: z.string().optional(),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
  address: z.string().optional(),
});

const profileSchema = z.object({
  gender: z.enum(['groom', 'bride']),
  name: z.string().min(2, 'Required'),
  dateOfBirth: z.string().min(1, 'Required'),
  height: z.string().optional(),
  education: z.string().optional(),
  occupation: z.string().optional(),
  income: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  about: z.string().optional(),
  prefAge: z.string().optional(),
  prefEducation: z.string().optional(),
  prefLocation: z.string().optional(),
});

type ParentData = z.infer<typeof parentSchema>;
type ProfileData = z.infer<typeof profileSchema>;

const STATES = ['Rajasthan', 'Gujarat', 'Maharashtra', 'Madhya Pradesh', 'Uttar Pradesh', 'Delhi', 'Punjab', 'Haryana', 'Other'];
const HEIGHTS = ["4'10\"", "4'11\"", "5'0\"", "5'1\"", "5'2\"", "5'3\"", "5'4\"", "5'5\"", "5'6\"", "5'7\"", "5'8\"", "5'9\"", "5'10\"", "5'11\"", "6'0\"", "6'1\"", "6'2\""];
const EDUCATIONS = ['10th Pass', '12th Pass', 'Diploma', 'ITI', 'B.A', 'B.Sc', 'B.Com', 'B.Tech / B.E', 'BBA', 'MBA', 'M.A', 'M.Sc', 'M.Com', 'M.Tech', 'MBBS / MD', 'LLB', 'CA', 'PhD', 'Other'];

export default function Register() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [parentToken, setParentToken] = useState('');

  const registerMutation = useRegister();
  const createProfileMutation = useCreateProfile();

  const parentForm = useForm<ParentData>({ resolver: zodResolver(parentSchema) });
  const profileForm = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { gender: 'groom' },
  });

  const handleParentSubmit = async (data: ParentData) => {
    try {
      const res = await registerMutation.mutateAsync({ data });
      if (res.token && res.user) {
        login(res.token, res.user);
        setParentToken(res.token);
        toast({ title: t('Account created! Now complete your profile.', 'खाता बन गया! अब अपनी प्रोफ़ाइल पूरी करें।') });
        setStep(2);
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: t('Registration failed', 'पंजीकरण विफल'), description: error?.message ?? 'Please try again' });
    }
  };

  const handleProfileSubmit = async (data: ProfileData) => {
    try {
      await createProfileMutation.mutateAsync({ data: { ...data, photoUrl: photoPreview ?? undefined } });
      toast({ title: t('Profile created!', 'प्रोफ़ाइल बन गई!') });
      setLocation('/membership');
    } catch (error: any) {
      toast({ variant: 'destructive', title: t('Profile creation failed', 'प्रोफ़ाइल निर्माण विफल'), description: error?.message ?? 'Please try again' });
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const genderWatch = profileForm.watch('gender');

  return (
    <div className="min-h-screen py-10 px-4" style={{ background: 'linear-gradient(135deg, #fdf8f5 0%, #fff5f7 100%)' }}>
      <div className="max-w-3xl mx-auto">
        {/* Steps */}
        <div className="flex items-center justify-center mb-8 gap-0">
          {[
            { num: 1, en: 'Parent Details', hi: 'अभिभावक विवरण' },
            { num: 2, en: 'Profile Details', hi: 'प्रोफ़ाइल विवरण' },
            { num: 3, en: 'Payment', hi: 'भुगतान' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className={`flex flex-col items-center`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step >= s.num ? 'text-white border-transparent' : 'text-gray-400 border-gray-300 bg-white'}`} style={step >= s.num ? { backgroundColor: MAROON, borderColor: MAROON } : {}}>
                  {step > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-xs mt-1 font-medium ${step >= s.num ? 'text-primary' : 'text-gray-400'}`} style={step >= s.num ? { color: MAROON } : {}}>
                  {t(s.en, s.hi)}
                </span>
              </div>
              {i < 2 && <div className={`w-16 h-0.5 mx-2 mb-5 ${step > s.num ? '' : 'bg-gray-200'}`} style={step > s.num ? { backgroundColor: MAROON } : {}} />}
            </div>
          ))}
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
              <h2 className="text-xl font-bold flex items-center gap-2">
                {step === 1 ? <><Users className="w-5 h-5" /> {t('Parent / Family Details', 'अभिभावक / परिवार विवरण')}</> : <><User className="w-5 h-5" /> {t('Bride / Groom Profile', 'वर / वधू प्रोफ़ाइल')}</>}
              </h2>
              <p className="text-sm opacity-80 mt-1">
                {step === 1 ? t('Step 1: Enter parent details to create your family account', 'चरण 1: परिवार खाता बनाने के लिए अभिभावक विवरण दर्ज करें') : t('Step 2: Complete the candidate profile', 'चरण 2: उम्मीदवार की प्रोफ़ाइल पूरी करें')}
              </p>
            </div>

            <div className="p-6">
              {/* STEP 1: Parent Details */}
              {step === 1 && (
                <form onSubmit={parentForm.handleSubmit(handleParentSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: 'fatherName' as const, en: "Father's Name *", hi: 'पिता का नाम *' },
                      { name: 'motherName' as const, en: "Mother's Name *", hi: 'माता का नाम *' },
                      { name: 'mobile' as const, en: 'Mobile Number *', hi: 'मोबाइल नंबर *', type: 'tel' },
                      { name: 'whatsapp' as const, en: 'WhatsApp Number', hi: 'व्हाट्सएप नंबर', type: 'tel' },
                      { name: 'email' as const, en: 'Email Address *', hi: 'ईमेल पता *', type: 'email' },
                      { name: 'password' as const, en: 'Password *', hi: 'पासवर्ड *', type: 'password' },
                    ].map(({ name, en, hi, type = 'text' }) => (
                      <div key={name}>
                        <Label className="text-sm font-medium text-gray-700 mb-1 block">{t(en, hi)}</Label>
                        <Input type={type} {...parentForm.register(name)} className="border-gray-300 focus:border-primary" style={{ '--tw-ring-color': MAROON } as any} />
                        {parentForm.formState.errors[name] && (
                          <p className="text-xs text-red-500 mt-1">{parentForm.formState.errors[name]?.message}</p>
                        )}
                      </div>
                    ))}
                    <div className="md:col-span-2">
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Address', 'पता')}</Label>
                      <Input {...parentForm.register('address')} className="border-gray-300" />
                    </div>
                  </div>
                  <div className="pt-2 flex justify-end">
                    <Button type="submit" className="text-white px-8 py-2.5 rounded flex items-center gap-2 hover:opacity-90" style={{ backgroundColor: MAROON }} disabled={registerMutation.isPending}>
                      {registerMutation.isPending ? t('Creating...', 'बना रहे हैं...') : <>{t('Next: Profile Details', 'अगला: प्रोफ़ाइल विवरण')} <ChevronRight className="w-4 h-4" /></>}
                    </Button>
                  </div>
                  <p className="text-center text-sm text-gray-500">
                    {t('Already have an account?', 'पहले से खाता है?')} <a href="/login" className="font-semibold hover:underline" style={{ color: MAROON }}>{t('Login here', 'यहाँ लॉगिन करें')}</a>
                  </p>
                </form>
              )}

              {/* STEP 2: Profile Details */}
              {step === 2 && (
                <form onSubmit={profileForm.handleSubmit(handleProfileSubmit)} className="space-y-5">
                  {/* Gender Toggle */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">{t('Looking for *', 'रिश्ता *')}</Label>
                    <div className="flex gap-3">
                      {(['groom', 'bride'] as const).map((g) => (
                        <button key={g} type="button" onClick={() => profileForm.setValue('gender', g)}
                          className={`flex-1 py-3 rounded-lg border-2 font-medium text-sm transition-colors ${genderWatch === g ? 'text-white border-transparent' : 'border-gray-300 text-gray-600 bg-white hover:border-gray-400'}`}
                          style={genderWatch === g ? { backgroundColor: MAROON, borderColor: MAROON } : {}}>
                          {g === 'groom' ? t('Groom (Var)', 'वर (लड़का)') : t('Bride (Vadhu)', 'वधू (लड़की)')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t("Candidate's Full Name *", 'उम्मीदवार का पूरा नाम *')}</Label>
                      <Input {...profileForm.register('name')} />
                      {profileForm.formState.errors.name && <p className="text-xs text-red-500 mt-1">{profileForm.formState.errors.name.message}</p>}
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Date of Birth *', 'जन्म तिथि *')}</Label>
                      <Input type="date" {...profileForm.register('dateOfBirth')} max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]} />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Height', 'ऊंचाई')}</Label>
                      <select {...profileForm.register('height')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                        <option value="">{t('Select Height', 'ऊंचाई चुनें')}</option>
                        {HEIGHTS.map(h => <option key={h}>{h}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Education', 'शिक्षा')}</Label>
                      <select {...profileForm.register('education')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                        <option value="">{t('Select Education', 'शिक्षा चुनें')}</option>
                        {EDUCATIONS.map(e => <option key={e}>{e}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Occupation', 'व्यवसाय')}</Label>
                      <Input {...profileForm.register('occupation')} placeholder={t('e.g. Software Engineer', 'जैसे: शिक्षक, डॉक्टर')} />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('Annual Income', 'वार्षिक आय')}</Label>
                      <select {...profileForm.register('income')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                        <option value="">{t('Select Income', 'आय चुनें')}</option>
                        {['Below 2 LPA', '2-4 LPA', '4-6 LPA', '6-10 LPA', '10-15 LPA', '15-25 LPA', '25 LPA+'].map(i => <option key={i}>{i}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('City', 'शहर')}</Label>
                      <Input {...profileForm.register('city')} placeholder={t('e.g. Udaipur', 'जैसे: उदयपुर')} />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('State', 'राज्य')}</Label>
                      <select {...profileForm.register('state')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                        <option value="">{t('Select State', 'राज्य चुनें')}</option>
                        {STATES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* About */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-1 block">{t('About Candidate', 'उम्मीदवार के बारे में')}</Label>
                    <Textarea {...profileForm.register('about')} rows={3} placeholder={t('Write a brief description about the candidate...', 'उम्मीदवार के बारे में संक्षिप्त विवरण लिखें...')} />
                  </div>

                  {/* Photo Upload */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">{t('Upload Photo (Optional)', 'फोटो अपलोड करें (वैकल्पिक)')}</Label>
                    <div className="flex items-center gap-4">
                      {photoPreview ? (
                        <img src={photoPreview} alt="Preview" className="w-20 h-20 rounded-full object-cover border-2" style={{ borderColor: MAROON }} />
                      ) : (
                        <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                          <User className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      <label className="cursor-pointer">
                        <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                        <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                          <Upload className="w-4 h-4" /> {t('Choose Photo', 'फोटो चुनें')}
                        </div>
                      </label>
                      {!photoPreview && (
                        <button type="button" onClick={() => setPhotoPreview(
                          genderWatch === 'groom'
                            ? 'https://randomuser.me/api/portraits/men/32.jpg'
                            : 'https://randomuser.me/api/portraits/women/44.jpg'
                        )} className="text-xs underline" style={{ color: MAROON }}>
                          {t('Use sample photo', 'सैंपल फोटो उपयोग करें')}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Partner Preferences */}
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <h4 className="font-semibold text-sm text-gray-700 mb-3">{t('Partner Preferences (Optional)', 'जीवनसाथी प्राथमिकताएँ (वैकल्पिक)')}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <Label className="text-xs font-medium text-gray-600 mb-1 block">{t('Preferred Age Range', 'आयु सीमा')}</Label>
                        <Input {...profileForm.register('prefAge')} placeholder="e.g. 22-28" />
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-gray-600 mb-1 block">{t('Preferred Education', 'शिक्षा प्राथमिकता')}</Label>
                        <Input {...profileForm.register('prefEducation')} placeholder="e.g. Graduate" />
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-gray-600 mb-1 block">{t('Preferred Location', 'स्थान प्राथमिकता')}</Label>
                        <Input {...profileForm.register('prefLocation')} placeholder="e.g. Rajasthan" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="px-6">{t('Back', 'वापस')}</Button>
                    <Button type="submit" className="flex-1 text-white hover:opacity-90" style={{ backgroundColor: MAROON }} disabled={createProfileMutation.isPending}>
                      {createProfileMutation.isPending ? t('Saving...', 'सहेज रहे हैं...') : <>{t('Save Profile & Choose Plan', 'प्रोफ़ाइल सहेजें और योजना चुनें')} <ChevronRight className="w-4 h-4 inline ml-1" /></>}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
