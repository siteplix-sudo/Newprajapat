import { useGetAdminDashboard, useVerifyProfile, useAdminDeleteProfile, useListStories, useCreateStory, useDeleteStory, useListEvents, useCreateEvent, useDeleteEvent, useListBlogPosts, useCreateBlogPost, useDeleteBlogPost, useListAdvertisements, useCreateAdvertisement, useDeleteAdvertisement } from '@workspace/api-client-react';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Heart, IndianRupee, Building2, Megaphone, Eye, TrendingUp, Shield, Trash2, Plus } from 'lucide-react';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

type Tab = 'overview' | 'profiles' | 'stories' | 'events' | 'blog' | 'ads';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>('overview');

  if (!user?.isAdmin) { setLocation('/'); return null; }

  const { data, isLoading, refetch } = useGetAdminDashboard();
  const verifyMutation = useVerifyProfile();
  const deleteMutation = useAdminDeleteProfile();
  const { data: stories, refetch: refetchStories } = useListStories();
  const deleteStory = useDeleteStory();
  const { data: events, refetch: refetchEvents } = useListEvents();
  const deleteEvent = useDeleteEvent();
  const { data: posts, refetch: refetchPosts } = useListBlogPosts();
  const deleteBlogPost = useDeleteBlogPost();
  const { data: ads, refetch: refetchAds } = useListAdvertisements();
  const deleteAd = useDeleteAdvertisement();

  const handleVerify = async (id: number) => {
    await verifyMutation.mutateAsync({ id, data: { isVerified: true } });
    toast({ title: 'Profile verified' }); refetch();
  };
  const handleDelete = async (id: number) => {
    if (!confirm('Delete this profile?')) return;
    await deleteMutation.mutateAsync({ id });
    toast({ title: 'Profile deleted' }); refetch();
  };

  const statCards = data ? [
    { icon: Users, label: 'Total Users', value: data.totalUsers, color: MAROON },
    { icon: Heart, label: 'Active Profiles', value: data.activeProfiles, color: '#e11d48' },
    { icon: IndianRupee, label: 'Total Revenue', value: `₹${data.totalRevenue.toLocaleString('en-IN')}`, color: '#16a34a' },
    { icon: Building2, label: 'Membership Sales', value: data.membershipSales, color: '#7c3aed' },
    { icon: Building2, label: 'Business Listings', value: data.businessListings, color: '#d97706' },
    { icon: Megaphone, label: 'Active Ads', value: data.advertisements, color: '#0891b2' },
    { icon: Eye, label: 'Daily Visitors', value: data.dailyVisitors, color: '#64748b' },
    { icon: TrendingUp, label: 'Monthly Visitors', value: data.monthlyVisitors, color: '#8b5cf6' },
  ] : [];

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' }, { key: 'profiles', label: 'Profiles' },
    { key: 'stories', label: 'Stories' }, { key: 'events', label: 'Events' },
    { key: 'blog', label: 'Blog' }, { key: 'ads', label: 'Advertisements' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="py-4 px-6 text-white flex items-center justify-between shadow" style={{ backgroundColor: MAROON }}>
        <div>
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <p className="text-xs opacity-70">PrajapatiSamaj.com — Control Panel</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm opacity-80">{user.email}</span>
          <Button size="sm" variant="outline" className="text-white border-white/50 hover:bg-white/20" onClick={() => { logout(); setLocation('/'); }}>Logout</Button>
        </div>
      </div>

      {/* Tab Nav */}
      <div className="bg-white border-b shadow-sm px-6 flex gap-1 overflow-x-auto">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`py-3 px-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${tab === t.key ? 'border-current' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            style={tab === t.key ? { color: MAROON, borderColor: MAROON } : {}}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* OVERVIEW */}
        {tab === 'overview' && (
          <>
            {isLoading ? <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[...Array(8)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />)}</div> : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {statCards.map(({ icon: Icon, label, value, color }, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                          <Icon className="w-5 h-5" style={{ color }} />
                        </div>
                        <span className="text-xs text-gray-500 font-medium">{label}</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-bold text-gray-800 mb-4">Revenue by Plan</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data?.revenueByPlan ?? []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="plan" />
                      <YAxis />
                      <Tooltip formatter={(v: any) => `₹${Number(v).toLocaleString('en-IN')}`} />
                      <Bar dataKey="amount" fill={MAROON} radius={[6,6,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-800 mb-3">Recent Profiles</h3>
                  <div className="space-y-2">
                    {data?.recentProfiles?.map(p => (
                      <div key={p.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: MAROON }}>{p.name.charAt(0)}</div>
                        <div className="flex-1"><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-gray-500">{p.gender} • {p.city}</p></div>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${p.isPublic ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{p.isPublic ? 'Public' : 'Pending'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* PROFILES */}
        {tab === 'profiles' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b"><h3 className="font-bold text-gray-800">All Matrimonial Profiles</h3></div>
            {isLoading ? <div className="p-6 text-center text-gray-400">Loading...</div> : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                    <tr><th className="px-4 py-3 text-left">Name</th><th className="px-4 py-3 text-left">Gender</th><th className="px-4 py-3 text-left">City</th><th className="px-4 py-3 text-left">Plan</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {data?.recentProfiles?.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{p.name}</td>
                        <td className="px-4 py-3 capitalize">{p.gender}</td>
                        <td className="px-4 py-3 text-gray-500">{p.city ?? '—'}</td>
                        <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded capitalize" style={{ backgroundColor: `${GOLD}30`, color: MAROON }}>{p.membershipPlan ?? 'none'}</span></td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${p.isVerified ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {p.isVerified ? 'Verified' : 'Unverified'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {!p.isVerified && <button onClick={() => handleVerify(p.id)} className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-green-50 text-green-700 hover:bg-green-100"><Shield className="w-3 h-3" /> Verify</button>}
                            <button onClick={() => handleDelete(p.id)} className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="w-3 h-3" /> Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* STORIES */}
        {tab === 'stories' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Success Stories</h3>
            </div>
            <div className="p-4 space-y-3">
              {stories?.map(s => (
                <div key={s.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div><p className="font-medium text-sm">{s.groomName} & {s.brideName}</p><p className="text-xs text-gray-500">Married {s.marriageYear}</p></div>
                  <button onClick={async () => { await deleteStory.mutateAsync({ id: s.id }); refetchStories(); toast({ title: 'Story deleted' }); }} className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete</button>
                </div>
              ))}
              {!stories?.length && <p className="text-gray-400 text-sm text-center py-4">No stories yet</p>}
            </div>
          </div>
        )}

        {/* EVENTS */}
        {tab === 'events' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b"><h3 className="font-bold text-gray-800">Events</h3></div>
            <div className="p-4 space-y-3">
              {events?.map(e => (
                <div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div><p className="font-medium text-sm">{e.title}</p><p className="text-xs text-gray-500">{e.eventDate} • {e.location}</p></div>
                  <button onClick={async () => { await deleteEvent.mutateAsync({ id: e.id }); refetchEvents(); toast({ title: 'Event deleted' }); }} className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete</button>
                </div>
              ))}
              {!events?.length && <p className="text-gray-400 text-sm text-center py-4">No events</p>}
            </div>
          </div>
        )}

        {/* BLOG */}
        {tab === 'blog' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b"><h3 className="font-bold text-gray-800">Blog Posts</h3></div>
            <div className="p-4 space-y-3">
              {posts?.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div><p className="font-medium text-sm">{p.title}</p><p className="text-xs text-gray-500">{p.category} • {new Date(p.createdAt).toLocaleDateString('en-IN')}</p></div>
                  <button onClick={async () => { await deleteBlogPost.mutateAsync({ id: p.id }); refetchPosts(); toast({ title: 'Post deleted' }); }} className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete</button>
                </div>
              ))}
              {!posts?.length && <p className="text-gray-400 text-sm text-center py-4">No blog posts</p>}
            </div>
          </div>
        )}

        {/* ADS */}
        {tab === 'ads' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b"><h3 className="font-bold text-gray-800">Advertisements</h3></div>
            <div className="p-4 space-y-3">
              {ads?.map(a => (
                <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div><p className="font-medium text-sm">{a.title}</p><p className="text-xs text-gray-500">{a.placement} • {a.isActive ? 'Active' : 'Inactive'}</p></div>
                  <button onClick={async () => { await deleteAd.mutateAsync({ id: a.id }); refetchAds(); toast({ title: 'Ad removed' }); }} className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button>
                </div>
              ))}
              {!ads?.length && <p className="text-gray-400 text-sm text-center py-4">No advertisements</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
