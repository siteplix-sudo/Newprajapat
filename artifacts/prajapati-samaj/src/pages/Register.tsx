import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRegister } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fatherName: z.string().min(2),
  motherName: z.string().min(2),
  mobile: z.string().min(10),
  whatsapp: z.string().optional(),
  address: z.string().optional(),
});

export default function Register() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const registerMutation = useRegister();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '', fatherName: '', motherName: '', mobile: '', whatsapp: '', address: '' },
  });

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    try {
      const res = await registerMutation.mutateAsync({ data });
      if (res.token && res.user) {
        login(res.token, res.user);
        toast({ title: t('Registration successful', 'पंजीकरण सफल') });
        setLocation('/membership');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('Registration failed', 'पंजीकरण विफल'),
        description: error.message || t('Something went wrong', 'कुछ गलत हो गया'),
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[70vh]">
      <Card className="w-full max-w-2xl shadow-xl border-primary/10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif text-primary">
            {t('Register Your Family', 'अपने परिवार का पंजीकरण करें')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="fatherName" render={({ field }) => (
                <FormItem className="mt-4">
                  <FormLabel>{t('Father\'s Name', 'पिता का नाम')}</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="motherName" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Mother\'s Name', 'माता का नाम')}</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="mobile" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Mobile Number', 'मोबाइल नंबर')}</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="whatsapp" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('WhatsApp Number', 'व्हाट्सएप नंबर')}</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Email Address', 'ईमेल पता')}</FormLabel>
                  <FormControl><Input type="email" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('Password', 'पासवर्ड')}</FormLabel>
                  <FormControl><Input type="password" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="col-span-1 md:col-span-2">
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('Address', 'पता')}</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <div className="col-span-1 md:col-span-2 pt-4">
                <Button type="submit" className="w-full text-lg h-12" disabled={registerMutation.isPending}>
                  {registerMutation.isPending ? t('Registering...', 'पंजीकरण हो रहा है...') : t('Register', 'पंजीकरण करें')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
