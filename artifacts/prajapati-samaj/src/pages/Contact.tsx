import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.mobile || !form.message) {
      toast({ title: t('Please fill all required fields', 'कृपया सभी आवश्यक फ़ील्ड भरें'), variant: 'destructive' });
      return;
    }
    setSubmitted(true);
    toast({ title: t('Message sent successfully!', 'संदेश सफलतापूर्वक भेजा गया!') });
  };

  const contactItems = [
    { icon: Phone, label: t('Helpline', 'हेल्पलाइन'), value: '+91 1234 567 890', href: 'tel:+911234567890' },
    { icon: Mail, label: t('Email', 'ईमेल'), value: 'support@prajapatisamaj.com', href: 'mailto:support@prajapatisamaj.com' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+91 9876 543 210', href: 'https://wa.me/919876543210' },
    { icon: MapPin, label: t('Address', 'पता'), value: 'Udaipur, Rajasthan, India', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <div className="py-10 px-4 text-white text-center" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
        <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">{t('Contact Us', 'संपर्क करें')}</h1>
        <p className="text-sm opacity-80">{t('We are here to help you find your perfect match', 'हम आपके आदर्श जीवनसाथी खोजने में मदद के लिए यहाँ हैं')}</p>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold mb-5 font-serif" style={{ color: MAROON }}>{t('Get in Touch', 'हमसे जुड़ें')}</h2>
            <div className="space-y-4">
              {contactItems.map(({ icon: Icon, label, value, href }, i) => (
                <a key={i} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${MAROON}15` }}>
                    <Icon className="w-5 h-5" style={{ color: MAROON }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-gray-800 group-hover:underline">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-sm text-gray-700 mb-3">{t('Office Hours', 'कार्यालय समय')}</h3>
              <div className="space-y-1.5 text-sm text-gray-600">
                <p>{t('Monday – Saturday', 'सोमवार – शनिवार')}: 9:00 AM – 7:00 PM</p>
                <p>{t('Sunday', 'रविवार')}: 10:00 AM – 5:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                <CheckCircle className="w-12 h-12 mb-4" style={{ color: MAROON }} />
                <h3 className="text-xl font-bold mb-2" style={{ color: MAROON }}>{t('Message Sent!', 'संदेश भेजा गया!')}</h3>
                <p className="text-gray-600 text-sm">{t('Our team will contact you within 24 hours.', 'हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।')}</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', mobile: '', email: '', message: '' }); }} className="mt-4 text-sm underline" style={{ color: MAROON }}>{t('Send another message', 'एक और संदेश भेजें')}</button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold mb-5 font-serif" style={{ color: MAROON }}>{t('Send a Message', 'संदेश भेजें')}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Your Name *', 'आपका नाम *')}</label>
                    <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder={t('Enter your full name', 'अपना पूरा नाम दर्ज करें')} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Mobile Number *', 'मोबाइल नंबर *')}</label>
                    <Input type="tel" value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Email Address', 'ईमेल पता')}</label>
                    <Input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">{t('Message *', 'संदेश *')}</label>
                    <Textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={4} placeholder={t('Write your message here...', 'यहाँ अपना संदेश लिखें...')} />
                  </div>
                  <Button type="submit" className="w-full text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90" style={{ backgroundColor: MAROON }}>
                    <Send className="w-4 h-4" /> {t('Send Message', 'संदेश भेजें')}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
