import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLogin, LoginInput } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useLocation, Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function Login() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const loginMutation = useLogin();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    try {
      const res = await loginMutation.mutateAsync({ data });
      if (res.token && res.user) {
        login(res.token, res.user);
        toast({ title: t('Login successful', 'लॉगिन सफल') });
        setLocation('/');
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('Login failed', 'लॉगिन विफल'),
        description: error.message || t('Invalid credentials', 'अमान्य क्रेडेंशियल'),
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[60vh]">
      <Card className="w-full max-w-md shadow-xl border-primary/10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif text-primary">
            {t('Welcome Back', 'वापसी पर स्वागत है')}
          </CardTitle>
          <CardDescription>
            {t('Login to your account to continue', 'जारी रखने के लिए अपने खाते में लॉगिन करें')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('Email Address', 'ईमेल पता')}</FormLabel>
                    <FormControl>
                      <Input placeholder="email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('Password', 'पासवर्ड')}</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full text-lg h-12 mt-6" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? t('Logging in...', 'लॉगिन हो रहा है...') : t('Login', 'लॉग इन करें')}
              </Button>
            </form>
          </Form>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {t('Don\'t have an account?', 'खाता नहीं है?')} {' '}
            <Link href="/register" className="text-primary hover:underline font-semibold">
              {t('Register here', 'यहां पंजीकरण करें')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
