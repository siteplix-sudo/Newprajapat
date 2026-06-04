import { useLanguage } from '@/context/LanguageContext';
import { useCreateBusiness } from '@workspace/api-client-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const businessSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  description: z.string().optional(),
  phone: z.string().optional(),
  city: z.string().optional(),
  planTier: z.coerce.number().min(1),
});

export default function BusinessList() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createBusiness = useCreateBusiness();

  const form = useForm<z.infer<typeof businessSchema>>({
    resolver: zodResolver(businessSchema),
    defaultValues: { name: '', category: '', description: '', phone: '', city: '', planTier: 1 },
  });

  const onSubmit = async (data: z.infer<typeof businessSchema>) => {
    try {
      await createBusiness.mutateAsync({ data });
      toast({ title: t('Business listed successfully!', 'व्यवसाय सफलतापूर्वक सूचीबद्ध हुआ!') });
      setLocation('/business');
    } catch (error: any) {
      toast({ variant: 'destructive', title: t('Failed to list business', 'व्यवसाय सूचीबद्ध करने में विफल'), description: error.message });
    }
  };

  const categories = ['Construction', 'Interior Design', 'Hotels', 'Restaurants', 'Healthcare', 'Education', 'Real Estate', 'Manufacturing', 'Traders', 'Services'];

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-serif font-bold text-primary mb-8">{t('List Your Business', 'अपना व्यवसाय सूचीबद्ध करें')}</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem><FormLabel>{t('Business Name', 'व्यवसाय का नाम')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
              <FormLabel>{t('Category', 'श्रेणी')}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue placeholder={t('Select a category', 'एक श्रेणी चुनें')} /></SelectTrigger></FormControl>
                <SelectContent>
                  {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem><FormLabel>{t('Contact Phone', 'संपर्क फोन')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="city" render={({ field }) => (
            <FormItem><FormLabel>{t('City', 'शहर')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="description" render={({ field }) => (
            <FormItem><FormLabel>{t('Description', 'विवरण')}</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="planTier" render={({ field }) => (
            <FormItem>
              <FormLabel>{t('Listing Plan', 'लिस्टिंग योजना')}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                <FormControl><SelectTrigger><SelectValue placeholder="Select plan" /></SelectTrigger></FormControl>
                <SelectContent>
                  <SelectItem value="1">Basic - ₹1,999/yr</SelectItem>
                  <SelectItem value="2">Premium - ₹4,999/yr</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <Button type="submit" className="w-full" disabled={createBusiness.isPending}>
            {createBusiness.isPending ? t('Submitting...', 'सबमिट हो रहा है...') : t('Submit Listing', 'लिस्टिंग सबमिट करें')}
          </Button>
        </form>
      </Form>
    </div>
  );
}
