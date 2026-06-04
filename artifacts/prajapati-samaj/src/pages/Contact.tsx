import { useLanguage } from '@/context/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: t('Message sent!', 'संदेश भेजा गया!') });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <h1 className="text-4xl font-serif font-bold text-primary mb-8 text-center">
        {t('Contact Us', 'संपर्क करें')}
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">{t('Get in Touch', 'संपर्क में रहें')}</h2>
          <div className="space-y-6 text-muted-foreground">
            <div>
              <strong className="block text-foreground">{t('Address:', 'पता:')}</strong>
              Prajapati Samaj Bhawan,<br/>
              Udaipur, Rajasthan, India
            </div>
            <div>
              <strong className="block text-foreground">{t('Email:', 'ईमेल:')}</strong>
              info@prajapatisamaj.com
            </div>
            <div>
              <strong className="block text-foreground">{t('Phone:', 'फोन:')}</strong>
              +91 98765 43210
            </div>
            <div className="pt-4">
              <Button className="bg-green-600 hover:bg-green-700 text-white w-full md:w-auto">
                {t('Chat on WhatsApp', 'व्हाट्सएप पर चैट करें')}
              </Button>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('Send us a message', 'हमें एक संदेश भेजें')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">{t('Name', 'नाम')}</label>
                <Input required />
              </div>
              <div>
                <label className="text-sm font-medium">{t('Email or Phone', 'ईमेल या फोन')}</label>
                <Input required />
              </div>
              <div>
                <label className="text-sm font-medium">{t('Message', 'संदेश')}</label>
                <Textarea rows={4} required />
              </div>
              <Button type="submit" className="w-full">{t('Submit', 'सबमिट करें')}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
