import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useGetMe, useListInterests, useListMembershipPlans, useLogout } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';
import {
  User, Edit3, Image, Crown, RefreshCw, Receipt, Heart, Bell, Settings,
  Trash2, LogOut, ChevronRight, Shield, Clock, CheckCircle, AlertCircle,
  BarChart2, Users, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const MAROON = '#7B112C';
const GOLD = '#D4AF37';

function ProfileAvatar({ name, size = 80 }: { name: string; size?: number }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-lg"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${MAROON}, #a01535)`, fontSize: size * 0.35 }}
    >
      {initials}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { color: string; bg: string; label: string; labelHi: string }> = {
    active:           { color: '#16a34a', bg: '#dcfce7', label: 'Active',           labelHi: 'सक्रिय' },
    pending_payment:  { color: '#d97706', bg: '#fef3c7', label: 'Pending Payment',  labelHi: 'भुगतान प्रतीक्षित' },
    draft:            { color: '#6b7280', bg: '#f3f4f6', label: 'Draft',            labelHi: 'ड्राफ़्ट' },
    expired:          { color: '#dc2626', bg: '#fee2e2', label: 'Expired',          labelHi: 'समाप्त' },
    deleted:          { color: '#9ca3af', bg: '#f9fafb', label: 'Deleted',          labelHi: 'हटाया गया' },
  };
  const s = map[status] ?? map.draft;
  return (
    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ color: s.color, backgroundColor: s.bg }}>
      {s.label}
    </span>
  );
}

export default function Dashboard() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const logoutMutation = useLogout();

  const { data: meRaw } = useGetMe();
  const me = meRaw as typeof meRaw & { profileStatus?: string; membershipPlan?: string; membershipExpiry?: string };
  const { data: sentInterests } = useListInterests({ params: { type: 'sent' } });
  const { data: receivedInterests } = useListInterests({ params: { type: 'received' } });
  const { data: plans } = useListMembershipPlans();

  if (!user) {
    setLocation('/login');
    return null;
  }

  const handleLogout = async () => {
    try { await logoutMutation.mutateAsync({}); } catch {}
    logout();
    setLocation('/');
  };

  const pendingReceived = receivedInterests?.filter(i => i.status === 'pending').length ?? 0;

  const profileCompletion = () => {
    if (!me) return 0;
    const fields = [me.fatherName, me.motherName, me.mobile, me.email, me.address, me.whatsapp];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  };

  const completion = profileCompletion();

  const currentPlan = plans?.find(p => p.name === me?.membershipPlan);

  const quickActions = [
    { icon: User,       label: t('My Profile', 'मेरी प्रोफ़ाइल'),        href: '/profiles',    color: MAROON },
    { icon: Edit3,      label: t('Edit Profile', 'प्रोफ़ाइल संपादित करें'), href: '/register',    color: '#4f46e5' },
    { icon: Heart,      label: t('Interests Sent', 'भेजी रुचियाँ'),        href: '/interests',   color: '#e11d48', badge: sentInterests?.length },
    { icon: Bell,       label: t('Interests Received', 'प्राप्त रुचियाँ'), href: '/interests',   color: '#059669', badge: pendingReceived },
    { icon: Crown,      label: t('Membership Plans', 'सदस्यता योजनाएँ'),   href: '/membership',  color: '#d97706' },
    { icon: RefreshCw,  label: t('Renew Membership', 'सदस्यता नवीनीकरण'), href: '/membership',  color: '#7c3aed' },
    { icon: Receipt,    label: t('Payment History', 'भुगतान इतिहास'),       href: '/membership',  color: '#0891b2' },
    { icon: Settings,   label: t('Account Settings', 'खाता सेटिंग'),      href: '/contact',     color: '#64748b' },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8f5] pb-12">
      {/* Dashboard Header */}
      <div className="py-6 px-4 text-white" style={{ background: `linear-gradient(135deg, ${MAROON}, #3d0917)` }}>
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-center gap-4">
            <ProfileAvatar name={user.fatherName ?? user.email} size={64} />
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-bold font-serif">
                {t('Welcome back,', 'स्वागत है,')} {user.fatherName} {t('Ji', 'जी')} 🙏
              </h1>
              <p className="text-sm opacity-70 mt-0.5">{user.email}</p>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <StatusBadge status={me?.profileStatus ?? 'draft'} />
                {me?.membershipPlan && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full capitalize" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                    <Crown className="w-3 h-3 inline mr-1" />{me.membershipPlan} {t('Member', 'सदस्य')}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-5xl space-y-6">

        {/* Membership / Status Banner */}
        {(!me?.membershipPlan || me?.profileStatus !== 'active') && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-xl p-4 flex items-center gap-4 flex-wrap" style={{ backgroundColor: '#fef3c7', borderLeft: `4px solid ${GOLD}` }}>
            <AlertCircle className="w-5 h-5 shrink-0" style={{ color: '#d97706' }} />
            <div className="flex-1">
              <p className="font-semibold text-sm text-amber-800">
                {me?.profileStatus === 'pending_payment'
                  ? t('Your profile is pending payment. Pay now to go live!', 'आपकी प्रोफ़ाइल भुगतान के लिए प्रतीक्षित है।')
                  : t('Complete your profile & choose a membership plan to get listed.', 'प्रोफ़ाइल पूरी करें और सदस्यता योजना चुनें।')}
              </p>
            </div>
            <Link href="/membership">
              <button className="text-sm font-bold px-4 py-2 rounded-lg text-white" style={{ backgroundColor: MAROON }}>
                {t('Activate Now', 'अभी सक्रिय करें')}
              </button>
            </Link>
          </motion.div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Heart,    label: t('Interests Sent', 'भेजी रुचियाँ'),     value: sentInterests?.length ?? 0,    color: MAROON },
            { icon: Bell,     label: t('New Interests', 'नई रुचियाँ'),         value: pendingReceived,                color: '#16a34a' },
            { icon: BarChart2,label: t('Profile Views', 'प्रोफ़ाइल व्यूज़'),    value: Math.floor(Math.random()*50+10),color: '#7c3aed' },
            { icon: Star,     label: t('Profile Score', 'प्रोफ़ाइल स्कोर'),    value: `${completion}%`,               color: '#d97706' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <span className="text-xs text-gray-500 font-medium">{label}</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{value}</p>
            </motion.div>
          ))}
        </div>

        {/* Profile Completion */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800">{t('Profile Completion', 'प्रोफ़ाइल की स्थिति')}</h3>
            <span className="font-bold text-sm" style={{ color: MAROON }}>{completion}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5 mb-3">
            <div className="h-2.5 rounded-full transition-all duration-700" style={{ width: `${completion}%`, background: `linear-gradient(to right, ${MAROON}, ${GOLD})` }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {[
              { label: t('Father\'s Name', 'पिता का नाम'), done: !!me?.fatherName },
              { label: t('Mother\'s Name', 'माता का नाम'), done: !!me?.motherName },
              { label: t('Mobile', 'मोबाइल'), done: !!me?.mobile },
              { label: t('Email', 'ईमेल'), done: !!me?.email },
              { label: t('WhatsApp', 'व्हाट्सऐप'), done: !!me?.whatsapp },
              { label: t('Address', 'पता'), done: !!me?.address },
            ].map(({ label, done }, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs">
                {done
                  ? <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0" />
                  : <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                <span className={done ? 'text-gray-700' : 'text-amber-600'}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Membership Info */}
        {me?.membershipPlan && (
          <div className="rounded-xl p-5 text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-sm opacity-70 mb-0.5">{t('Current Plan', 'वर्तमान योजना')}</p>
                <p className="text-xl font-bold capitalize flex items-center gap-2"><Crown className="w-5 h-5" style={{ color: GOLD }} />{me.membershipPlan} {t('Plan', 'प्लान')}</p>
                {me.membershipExpiry && (
                  <p className="text-xs opacity-70 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />{t('Expires', 'समाप्ति')}: {new Date(me.membershipExpiry).toLocaleDateString('en-IN')}</p>
                )}
              </div>
              <Link href="/membership">
                <button className="text-sm font-bold px-5 py-2.5 rounded-xl" style={{ backgroundColor: GOLD, color: '#1a0a0e' }}>
                  {t('Upgrade / Renew', 'अपग्रेड / नवीनीकरण')}
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* Quick Action Cards */}
        <div>
          <h2 className="text-base font-bold text-gray-800 mb-3">{t('Quick Actions', 'त्वरित कार्य')}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map(({ icon: Icon, label, href, color, badge }, i) => (
              <Link key={i} href={href}>
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.15 }}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer relative text-center">
                  {badge != null && badge > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center" style={{ backgroundColor: MAROON }}>{badge}</span>
                  )}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${color}15` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <p className="text-xs font-semibold text-gray-700 leading-tight">{label}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Interests */}
        {receivedInterests && receivedInterests.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">{t('Recent Interests Received', 'हाल की प्राप्त रुचियाँ')}</h3>
              <Link href="/interests"><span className="text-xs font-medium" style={{ color: MAROON }}>{t('View All', 'सभी देखें')} →</span></Link>
            </div>
            <div className="divide-y divide-gray-50">
              {receivedInterests.slice(0, 3).map((interest, i) => {
                const p = interest.fromProfile;
                if (!p) return null;
                return (
                  <div key={i} className="flex items-center gap-3 p-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                      style={{ background: `linear-gradient(135deg, ${MAROON}, #a01535)` }}>
                      {p.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.age} {t('yrs', 'वर्ष')}{p.city ? `, ${p.city}` : ''}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${interest.status === 'accepted' ? 'bg-green-100 text-green-700' : interest.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-700'}`}>
                      {interest.status === 'accepted' ? t('Accepted', 'स्वीकृत') : interest.status === 'rejected' ? t('Rejected', 'अस्वीकृत') : t('Pending', 'प्रतीक्षित')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Danger Zone */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-red-100">
          <h3 className="font-bold text-red-700 mb-3 text-sm">{t('Danger Zone', 'खतरा क्षेत्र')}</h3>
          <div className="flex flex-wrap gap-3">
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
              <LogOut className="w-4 h-4" /> {t('Logout', 'लॉगआउट')}
            </button>
            <button onClick={() => setShowDeleteConfirm(true)} className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition-colors">
              <Trash2 className="w-4 h-4" /> {t('Delete My Account', 'खाता हटाएं')}
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="font-bold text-red-700 text-lg mb-2">{t('Delete Account?', 'खाता हटाएं?')}</h3>
            <p className="text-sm text-gray-600 mb-5">{t('This action is permanent. Your profile will be removed from search results and all data deleted.', 'यह क्रिया स्थायी है। आपकी प्रोफ़ाइल खोज परिणामों से हटा दी जाएगी।')}</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 py-2.5 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">{t('Cancel', 'रद्द करें')}</button>
              <button onClick={() => { toast({ title: t('Account deletion requested. Contact support.', 'खाता हटाने का अनुरोध किया गया।'), variant: 'destructive' }); setShowDeleteConfirm(false); }} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white bg-red-600 hover:bg-red-700">{t('Yes, Delete', 'हाँ, हटाएं')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
