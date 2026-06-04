import { useGetAdminDashboard, useVerifyProfile, useAdminDeleteProfile } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  if (!user?.isAdmin) {
    setLocation('/');
    return null;
  }

  const { data, isLoading, refetch } = useGetAdminDashboard();
  const verifyMutation = useVerifyProfile();
  const deleteMutation = useAdminDeleteProfile();

  const handleVerify = async (id: number) => {
    try {
      await verifyMutation.mutateAsync({ id, data: { isVerified: true } });
      toast({ title: 'Profile verified' });
      refetch();
    } catch (e: any) {
      toast({ variant: 'destructive', title: 'Error', description: e.message });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this profile?')) return;
    try {
      await deleteMutation.mutateAsync({ id });
      toast({ title: 'Profile deleted' });
      refetch();
    } catch (e: any) {
      toast({ variant: 'destructive', title: 'Error', description: e.message });
    }
  };

  if (isLoading) return <div className="p-8"><Skeleton className="h-[80vh] w-full" /></div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total Users</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{data?.totalUsers}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Active Profiles</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{data?.activeProfiles}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total Revenue</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold text-green-600">₹{data?.totalRevenue}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Business Listings</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{data?.businessListings}</div></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardHeader><CardTitle>Revenue by Plan</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.revenueByPlan || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="plan" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#7B112C" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent Profiles Needs Verification</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.recentProfiles?.filter(p => !p.isVerified).map(profile => (
                <div key={profile.id} className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <p className="font-bold">{profile.name}</p>
                    <p className="text-sm text-muted-foreground">{profile.parentMobile}</p>
                  </div>
                  <div className="space-x-2">
                    <Button size="sm" onClick={() => handleVerify(profile.id)}>Verify</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(profile.id)}>Delete</Button>
                  </div>
                </div>
              ))}
              {data?.recentProfiles?.filter(p => !p.isVerified).length === 0 && <p className="text-muted-foreground">No pending profiles.</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
