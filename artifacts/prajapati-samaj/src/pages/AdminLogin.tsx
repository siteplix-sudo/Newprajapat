import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAdminLogin } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from 'wouter';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Lock, Shield } from 'lucide-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

const schema = z.object({ password: z.string().min(1, 'Password required') });

export default function AdminLogin() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const adminLogin = useAdminLogin();

  const { register, handleSubmit, formState: { errors } } = useForm<{ password: string }>({ resolver: zodResolver(schema) });

  const onSubmit = async ({ password }: { password: string }) => {
    try {
      const res = await adminLogin.mutateAsync({ data: { password } });
      if (res.token && res.user) {
        login(res.token, res.user);
        toast({ title: 'Admin login successful' });
        setLocation('/admin');
      }
    } catch {
      toast({ variant: 'destructive', title: 'Invalid admin password' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #1a0a0e 0%, #3d0917 100%)' }}>
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 text-white text-center" style={{ backgroundColor: MAROON }}>
          <Shield className="w-10 h-10 mx-auto mb-2" style={{ color: GOLD }} />
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <p className="text-xs opacity-70 mt-1">PrajapatiSamaj.com — Authorized Access Only</p>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Admin Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input type="password" {...register('password')} className="pl-9" placeholder="Enter admin password" />
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full text-white font-semibold py-3 rounded-xl hover:opacity-90" style={{ backgroundColor: MAROON }} disabled={adminLogin.isPending}>
              {adminLogin.isPending ? 'Logging in...' : 'Login to Admin Panel'}
            </Button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-4">Default password: admin123</p>
        </div>
      </div>
    </div>
  );
}
