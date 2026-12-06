import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  Search,
  MapPin,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Bell,
  User,
  Briefcase,
  LayoutDashboard,
  LogOut,
  Plus,
  Wrench,
  HeartPulse,
  GraduationCap,
  Receipt,
  Calendar,
  FileText,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Lock,
  Database,
  Copy,
  Check,
  Building2,
  Phone,
  ArrowRight,
  SlidersHorizontal,
  TrendingUp,
  Users,
  Award,
  Globe,
  Eye,
  Upload,
  MessageSquare
} from 'lucide-react';

// ============================================================================
// CONSTANTS & BILINGUAL LABELS (ENGLISH / URDU)
// ============================================================================

const CATEGORIES = [
  { id: 'Home Services', labelEn: 'Home Services', labelUr: 'گھریلو خدمات', icon: Wrench, color: 'text-teal-600 bg-teal-50 border-teal-200' },
  { id: 'Health Appointments', labelEn: 'Health & Care', labelUr: 'صحت اور دیکھ بھال', icon: HeartPulse, color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { id: 'Tutoring', labelEn: 'Home Tutoring', labelUr: 'ہوم ٹیوشن', icon: GraduationCap, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
  { id: 'Bills & Errands', labelEn: 'Bills & Errands', labelUr: 'بل اور روزمرہ کام', icon: Receipt, color: 'text-amber-600 bg-amber-50 border-amber-200' },
];

const KARACHI_AREAS = [
  'DHA',
  'Clifton',
  'Gulshan-e-Iqbal',
  'PECHS',
  'Gulistan-e-Johar',
  'North Nazimabad',
  'Bahadurabad',
  'Faisal Cantonment',
];

const TIME_SLOTS = [
  'Morning (09:00 AM - 12:00 PM)',
  'Afternoon (12:30 PM - 04:00 PM)',
  'Evening (05:00 PM - 08:30 PM)',
];

const STATUS_FLOW = ['Pending', 'Accepted', 'In Progress', 'Completed'];

// ============================================================================
// SYNTHETIC SAHULAT SEED DATA (PAKISTANI CONTEXT)
// ============================================================================

const INITIAL_USERS = [
  {
    id: 'user-cust-1',
    name: 'Ayesha Khan',
    email: 'customer@sahulat.pk',
    password: 'password123',
    role: 'customer',
    phone: '+92 300 8241920',
    area: 'Gulshan-e-Iqbal',
  },
  {
    id: 'user-cust-2',
    name: 'Usman Tariq',
    email: 'usman@sahulat.pk',
    password: 'password123',
    role: 'customer',
    phone: '+92 321 4491022',
    area: 'DHA',
  },
  {
    id: 'user-prov-1',
    name: 'Bilal Ahmed',
    email: 'provider@sahulat.pk',
    password: 'password123',
    role: 'provider',
    phone: '+92 333 2190481',
    providerId: 'prov-1',
  },
  {
    id: 'user-prov-2',
    name: 'Dr. Sana Malik',
    email: 'sana.physio@sahulat.pk',
    password: 'password123',
    role: 'provider',
    phone: '+92 301 9981234',
    providerId: 'prov-2',
  },
  {
    id: 'user-prov-3',
    name: 'Hamza Siddiqui',
    email: 'hamza.tutor@sahulat.pk',
    password: 'password123',
    role: 'provider',
    phone: '+92 345 6120987',
    providerId: 'prov-3',
  },
  {
    id: 'user-prov-4',
    name: 'Kamran Rizvi',
    email: 'kamran.ac@sahulat.pk',
    password: 'password123',
    role: 'provider',
    phone: '+92 312 7783412',
    providerId: 'prov-4',
  },
  {
    id: 'user-prov-5',
    name: 'Zainab Raza (Pending)',
    email: 'zainab.pending@sahulat.pk',
    password: 'password123',
    role: 'provider',
    phone: '+92 332 5543210',
    providerId: 'prov-5',
  },
  {
    id: 'user-admin-1',
    name: 'Sahulat Admin',
    email: 'admin@sahulat.pk',
    password: 'admin123',
    role: 'admin',
    phone: '+92 21 35678900',
  },
];

const INITIAL_PROVIDERS = [
  {
    id: 'prov-1',
    userId: 'user-prov-1',
    name: 'Bilal Ahmed',
    specialty: 'Master Electrician & UPS/Solar Specialist',
    category: 'Home Services',
    areas: ['Gulshan-e-Iqbal', 'PECHS', 'Bahadurabad', 'Faisal Cantonment'],
    minPrice: 1200,
    maxPrice: 4500,
    status: 'Approved',
    rating: 4.9,
    reviewCount: 42,
    experience: '8 Years',
    bio: 'Certified industrial and residential electrician specializing in UPS wiring, inverter setup, distribution boards, and emergency fault resolution across Karachi.',
    verifiedCnic: true,
  },
  {
    id: 'prov-2',
    userId: 'user-prov-2',
    name: 'Dr. Sana Malik (DPT)',
    specialty: 'Home Physiotherapist & Post-Op Rehab',
    category: 'Health Appointments',
    areas: ['DHA', 'Clifton', 'PECHS'],
    minPrice: 2500,
    maxPrice: 5000,
    status: 'Approved',
    rating: 5.0,
    reviewCount: 31,
    experience: '6 Years',
    bio: 'Doctor of Physical Therapy offering certified home visits for geriatric mobility, sports injuries, back pain therapy, and post-surgical rehabilitation.',
    verifiedCnic: true,
  },
  {
    id: 'prov-3',
    userId: 'user-prov-3',
    name: 'Hamza Siddiqui',
    specialty: 'O/A Levels Physics & Mathematics Tutor',
    category: 'Tutoring',
    areas: ['Gulshan-e-Iqbal', 'North Nazimabad', 'Gulistan-e-Johar'],
    minPrice: 3000,
    maxPrice: 6000,
    status: 'Approved',
    rating: 4.8,
    reviewCount: 27,
    experience: '5 Years',
    bio: 'NED Engineering graduate helping Cambridge O & A Level students master past papers, conceptual physics, and calculus with proven A* track records.',
    verifiedCnic: true,
  },
  {
    id: 'prov-4',
    userId: 'user-prov-4',
    name: 'Kamran Rizvi',
    specialty: 'Inverter AC Technician & Master Plumber',
    category: 'Home Services',
    areas: ['DHA', 'Clifton', 'Gulistan-e-Johar', 'Faisal Cantonment'],
    minPrice: 1500,
    maxPrice: 5500,
    status: 'Approved',
    rating: 4.7,
    reviewCount: 54,
    experience: '10 Years',
    bio: 'Complete split/inverter AC master servicing, gas refilling, concealed plumbing leak detection, and water motor installation.',
    verifiedCnic: true,
  },
  {
    id: 'prov-6',
    userId: 'user-prov-6',
    name: 'Tariq Mahmood',
    specialty: 'KE / SSGC / NADRA Document & Bill Concierge',
    category: 'Bills & Errands',
    areas: ['PECHS', 'Bahadurabad', 'Gulshan-e-Iqbal', 'DHA'],
    minPrice: 800,
    maxPrice: 2500,
    status: 'Approved',
    rating: 4.8,
    reviewCount: 19,
    experience: '4 Years',
    bio: 'Reliable household concierge for utility bill corrections, bank drafts, pharmacy pickups, and verified document dispatch with live photo proof.',
    verifiedCnic: true,
  },
  {
    id: 'prov-5',
    userId: 'user-prov-5',
    name: 'Zainab Raza',
    specialty: 'Certified Home Nursing & Elderly Care',
    category: 'Health Appointments',
    areas: ['Gulshan-e-Iqbal', 'PECHS', 'North Nazimabad'],
    minPrice: 2000,
    maxPrice: 4000,
    status: 'Pending',
    rating: 0,
    reviewCount: 0,
    experience: '3 Years',
    bio: 'Registered nurse (PNC certified) available for vitals monitoring, IV drips, wound dressing, and compassionate home patient care.',
    verifiedCnic: true,
  },
];

const INITIAL_BOOKINGS = [
  {
    id: 'bk-1',
    trackingId: 'SH-2026-0001',
    customerId: 'user-cust-1',
    customerName: 'Ayesha Khan',
    customerPhone: '+92 300 8241920',
    providerId: 'prov-1',
    providerName: 'Bilal Ahmed',
    category: 'Home Services',
    area: 'Gulshan-e-Iqbal',
    address: 'House B-42, Block 13-D, Gulshan-e-Iqbal, Karachi',
    date: '2026-12-07',
    slot: 'Morning (09:00 AM - 12:00 PM)',
    notes: 'Main DB breaker trips whenever the lounge inverter AC turns on. Need inspection and load balancing.',
    attachmentName: 'db_panel_photo.jpg',
    estimatedAmount: 2200,
    status: 'In Progress',
    createdAt: '2026-12-06T09:15:00Z',
    reviewed: false,
  },
  {
    id: 'bk-2',
    trackingId: 'SH-2026-0002',
    customerId: 'user-cust-1',
    customerName: 'Ayesha Khan',
    customerPhone: '+92 300 8241920',
    providerId: 'prov-2',
    providerName: 'Dr. Sana Malik (DPT)',
    category: 'Health Appointments',
    area: 'PECHS',
    address: 'Apt 402, Amber Residency, Block 6 PECHS, Karachi',
    date: '2026-12-04',
    slot: 'Afternoon (12:30 PM - 04:00 PM)',
    notes: 'Lower back sciatica therapy session for mother.',
    attachmentName: 'prescription_note.pdf',
    estimatedAmount: 3000,
    status: 'Completed',
    createdAt: '2026-12-03T14:20:00Z',
    reviewed: true,
    reviewData: {
      rating: 5,
      comment: 'Dr. Sana was punctual, gentle, and explained every exercise clearly in Urdu and English. Highly recommended!',
    },
  },
  {
    id: 'bk-3',
    trackingId: 'SH-2026-0003',
    customerId: 'user-cust-2',
    customerName: 'Usman Tariq',
    customerPhone: '+92 321 4491022',
    providerId: 'prov-1',
    providerName: 'Bilal Ahmed',
    category: 'Home Services',
    area: 'PECHS',
    address: 'Plot 18-C, Tariq Road, PECHS, Karachi',
    date: '2026-12-08',
    slot: 'Evening (05:00 PM - 08:30 PM)',
    notes: 'Install new 1200VA pure sine wave UPS and check kitchen earthing.',
    attachmentName: null,
    estimatedAmount: 2800,
    status: 'Pending',
    createdAt: '2026-12-06T11:40:00Z',
    reviewed: false,
  },
  {
    id: 'bk-4',
    trackingId: 'SH-2026-0004',
    customerId: 'user-cust-2',
    customerName: 'Usman Tariq',
    customerPhone: '+92 321 4491022',
    providerId: 'prov-4',
    providerName: 'Kamran Rizvi',
    category: 'Home Services',
    area: 'DHA',
    address: 'Lane 7, Khayaban-e-Muhafiz, Phase 6 DHA, Karachi',
    date: '2026-12-07',
    slot: 'Afternoon (12:30 PM - 04:00 PM)',
    notes: '1.5 Ton Gree Inverter AC master service and gas pressure check.',
    attachmentName: 'ac_unit_model.jpg',
    estimatedAmount: 3500,
    status: 'Accepted',
    createdAt: '2026-12-06T10:05:00Z',
    reviewed: false,
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    targetRole: 'provider',
    targetUserId: 'user-prov-1',
    title: 'New Booking Request (SH-2026-0003)',
    message: 'Usman Tariq requested Electrician service in PECHS for Dec 8.',
    timestamp: 'Just now',
    read: false,
  },
  {
    id: 'notif-2',
    targetRole: 'customer',
    targetUserId: 'user-cust-1',
    title: 'Job In Progress (SH-2026-0001)',
    message: 'Bilal Ahmed has started working on your electrical inspection.',
    timestamp: '12 mins ago',
    read: false,
  },
  {
    id: 'notif-3',
    targetRole: 'admin',
    targetUserId: 'user-admin-1',
    title: 'New Provider Verification Pending',
    message: 'Zainab Raza submitted PNC credentials for Home Nursing.',
    timestamp: '25 mins ago',
    read: false,
  },
];

// ============================================================================
// SUPABASE POSTGRESQL SCHEMA & ROW LEVEL SECURITY (RLS) POLICIES FOR INSPECTOR
// ============================================================================

const SUPABASE_SQL_SCHEMA = `-- ============================================================================
-- SAHULAT SUPER APP — POSTGRESQL SCHEMA & ROW LEVEL SECURITY (RLS)
-- FemHack 2026 MWAD-I (Enforcing strict database-level multi-tenant security)
-- ============================================================================

-- 1. PROFILES TABLE (Linked to Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('customer', 'provider', 'admin')) DEFAULT 'customer',
  phone TEXT,
  area TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PROVIDERS TABLE (Admin approval required before public visibility)
CREATE TABLE public.providers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
  specialty TEXT NOT NULL,
  category TEXT NOT NULL,
  areas TEXT[] NOT NULL DEFAULT '{}',
  min_price INTEGER NOT NULL,
  max_price INTEGER NOT NULL,
  bio TEXT,
  approval_status TEXT NOT NULL CHECK (approval_status IN ('Pending', 'Approved', 'Rejected')) DEFAULT 'Pending',
  rating NUMERIC(2,1) DEFAULT 0.0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. BOOKINGS TABLE (Sequential Tracking Number SH-2026-XXXX)
CREATE SEQUENCE booking_tracking_seq START 1;

CREATE TABLE public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tracking_id TEXT UNIQUE NOT NULL DEFAULT ('SH-2026-' || LPAD(nextval('booking_tracking_seq')::TEXT, 4, '0')),
  customer_id UUID REFERENCES public.profiles(id) NOT NULL,
  provider_id UUID REFERENCES public.providers(id) NOT NULL,
  category TEXT NOT NULL,
  area TEXT NOT NULL,
  address TEXT NOT NULL,
  scheduled_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  notes TEXT,
  attachment_url TEXT,
  estimated_amount INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled')) DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES — ZERO FRONTEND TRUST
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Helper function to check Admin role securely
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- PROVIDERS RLS: Customers ONLY see 'Approved' providers. Providers see own. Admin sees all.
CREATE POLICY "Public & Customers view only approved providers"
  ON public.providers FOR SELECT
  USING (approval_status = 'Approved' OR user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Providers can update own profile (not approval_status)"
  ON public.providers FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid() AND approval_status = (SELECT approval_status FROM public.providers WHERE id = providers.id));

CREATE POLICY "Only Admin can approve or reject providers"
  ON public.providers FOR UPDATE
  USING (public.is_admin());

-- BOOKINGS RLS: Customers see own, Providers see assigned, Admin sees all
CREATE POLICY "Customers read own bookings"
  ON public.bookings FOR SELECT
  USING (customer_id = auth.uid() OR public.is_admin() OR EXISTS (
    SELECT 1 FROM public.providers WHERE providers.id = bookings.provider_id AND providers.user_id = auth.uid()
  ));

CREATE POLICY "Customers create bookings only for Approved providers"
  ON public.bookings FOR INSERT
  WITH CHECK (
    customer_id = auth.uid() AND
    EXISTS (SELECT 1 FROM public.providers WHERE id = provider_id AND approval_status = 'Approved')
  );

CREATE POLICY "Assigned Providers & Customers update booking status"
  ON public.bookings FOR UPDATE
  USING (
    customer_id = auth.uid() OR
    public.is_admin() OR
    EXISTS (SELECT 1 FROM public.providers WHERE providers.id = bookings.provider_id AND providers.user_id = auth.uid())
  );`;

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

const StatusBadge = ({ status }) => {
  const styles = {
    Pending: 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20',
    Accepted: 'bg-sky-50 text-sky-700 border-sky-200 ring-sky-500/20',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-500/20',
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20',
    Cancelled: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
    Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20',
    Rejected: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
  };

  const dots = {
    Pending: 'bg-amber-500',
    Accepted: 'bg-sky-500',
    'In Progress': 'bg-indigo-500 animate-pulse',
    Completed: 'bg-emerald-500',
    Cancelled: 'bg-rose-500',
    Approved: 'bg-emerald-500',
    Rejected: 'bg-rose-500',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles.Pending}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] || dots.Pending}`} />
      {status}
    </span>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persistent State via localStorage so cross-role flows work seamlessly
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('sahulat_users_v1');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem('sahulat_providers_v1');
    return saved ? JSON.parse(saved) : INITIAL_PROVIDERS;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('sahulat_bookings_v1');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sahulat_notifs_v1');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('sahulat_session_v1');
    return saved ? JSON.parse(saved) : null;
  });

  // UI & Navigation State
  const [activeTab, setActiveTab] = useState('marketplace'); // 'marketplace' | 'dashboard'
  const [lang, setLang] = useState('en'); // 'en' | 'ur'
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [selectedProviderForBooking, setSelectedProviderForBooking] = useState(null);
  const [reviewBookingModal, setReviewBookingModal] = useState(null);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [toast, setToast] = useState(null);

  // Marketplace Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sahulat_users_v1', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sahulat_providers_v1', JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem('sahulat_bookings_v1', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('sahulat_notifs_v1', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('sahulat_session_v1', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('sahulat_session_v1');
    }
  }, [currentUser]);

  // Toast helper
  const triggerToast = (title, message, type = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast(null);
    }, 4200);
  };

  // Push Real-time Notification helper
  const pushNotification = (targetRole, targetUserId, title, message) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      targetRole,
      targetUserId,
      title,
      message,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Reset Demo Data
  const handleResetDemo = () => {
    localStorage.removeItem('sahulat_users_v1');
    localStorage.removeItem('sahulat_providers_v1');
    localStorage.removeItem('sahulat_bookings_v1');
    localStorage.removeItem('sahulat_notifs_v1');
    localStorage.removeItem('sahulat_session_v1');
    setUsers(INITIAL_USERS);
    setProviders(INITIAL_PROVIDERS);
    setBookings(INITIAL_BOOKINGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCurrentUser(null);
    setActiveTab('marketplace');
    triggerToast('Demo Reset Complete', 'All synthetic Sahulat data restored to initial state.', 'info');
  };

  // Auth Actions
  const handleLogin = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { error: 'Invalid email or password. Try the 1-click Demo Login buttons below!' };
    }
    setCurrentUser(found);
    setShowAuthModal(false);
    setActiveTab(found.role === 'customer' ? 'marketplace' : 'dashboard');
    triggerToast(`Welcome back, ${found.name}!`, `Logged in as ${found.role.toUpperCase()}`, 'success');
    return { success: true };
  };

  const handleQuickDemoLogin = (email) => {
    const found = users.find((u) => u.email === email);
    if (found) {
      setCurrentUser(found);
      setShowAuthModal(false);
      setActiveTab(found.role === 'customer' ? 'marketplace' : 'dashboard');
      triggerToast(`Switched to ${found.name}`, `Active Role: ${found.role.toUpperCase()}`, 'success');
    }
  };

  const handleSignup = (formData) => {
    const exists = users.some((u) => u.email.toLowerCase() === formData.email.trim().toLowerCase());
    if (exists) {
      return { error: 'An account with this email already exists.' };
    }

    const newUserId = `user-${Date.now()}`;
    let newProviderId = null;

    if (formData.role === 'provider') {
      newProviderId = `prov-${Date.now()}`;
      const newProvider = {
        id: newProviderId,
        userId: newUserId,
        name: formData.name,
        specialty: formData.specialty || 'General Service Specialist',
        category: formData.category || 'Home Services',
        areas: formData.areas && formData.areas.length > 0 ? formData.areas : ['Gulshan-e-Iqbal'],
        minPrice: Number(formData.minPrice) || 1000,
        maxPrice: Number(formData.maxPrice) || 3000,
        status: 'Pending', // Enforces Task 1 & 2: Providers start as Pending!
        rating: 0,
        reviewCount: 0,
        experience: formData.experience || '2 Years',
        bio: formData.bio || 'Verified Sahulat service partner committed to reliable household service.',
        verifiedCnic: true,
      };
      setProviders((prev) => [newProvider, ...prev]);
      pushNotification(
        'admin',
        'user-admin-1',
        'New Provider Approval Needed',
        `${formData.name} registered under ${newProvider.category} and awaits Admin verification.`
      );
    }

    const newUser = {
      id: newUserId,
      name: formData.name,
      email: formData.email.trim(),
      password: formData.password,
      role: formData.role,
      phone: formData.phone || '+92 300 0000000',
      area: formData.area || 'Gulshan-e-Iqbal',
      providerId: newProviderId,
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setShowAuthModal(false);
    setActiveTab('dashboard');

    if (formData.role === 'provider') {
      triggerToast(
        'Provider Account Created (Pending)',
        'Your profile is awaiting Admin approval before appearing in the marketplace.',
        'info'
      );
    } else {
      triggerToast('Account Created!', 'Welcome to Sahulat. You can now book verified services.', 'success');
    }
    return { success: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('marketplace');
    triggerToast('Signed Out', 'You have been securely logged out.', 'info');
  };

  // Booking Creation (Generates SH-2026-XXXX)
  const handleCreateBooking = (bookingPayload) => {
    if (!currentUser || currentUser.role !== 'customer') return;

    const nextNum = bookings.length + 1;
    const trackingId = `SH-2026-${String(nextNum).padStart(4, '0')}`;

    const newBooking = {
      id: `bk-${Date.now()}`,
      trackingId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      providerId: bookingPayload.provider.id,
      providerName: bookingPayload.provider.name,
      category: bookingPayload.provider.category,
      area: bookingPayload.area,
      address: bookingPayload.address,
      date: bookingPayload.date,
      slot: bookingPayload.slot,
      notes: bookingPayload.notes,
      attachmentName: bookingPayload.attachmentName || null,
      estimatedAmount: bookingPayload.provider.minPrice,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      reviewed: false,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedProviderForBooking(null);
    setActiveTab('dashboard');

    // Notify Provider in Real-Time
    pushNotification(
      'provider',
      bookingPayload.provider.userId,
      `New Booking (${trackingId})`,
      `${currentUser.name} booked you in ${bookingPayload.area} for ${bookingPayload.date}.`
    );

    triggerToast(
      `Booking Confirmed: ${trackingId}`,
      `Request sent to ${bookingPayload.provider.name}. Track live status in My Bookings.`,
      'success'
    );
  };

  // Booking Status Transition (Provider / Customer)
  const handleUpdateBookingStatus = (bookingId, newStatus) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    if (!targetBooking) return;

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );

    // Real-time notification to Customer when Provider updates status
    if (newStatus !== 'Cancelled') {
      pushNotification(
        'customer',
        targetBooking.customerId,
        `Booking ${targetBooking.trackingId} → ${newStatus}`,
        `${targetBooking.providerName} updated your ${targetBooking.category} booking to "${newStatus}".`
      );
    } else {
      const prov = providers.find((p) => p.id === targetBooking.providerId);
      if (prov) {
        pushNotification(
          'provider',
          prov.userId,
          `Booking Cancelled (${targetBooking.trackingId})`,
          `${targetBooking.customerName} cancelled the booking scheduled for ${targetBooking.date}.`
        );
      }
    }

    triggerToast(
      `Status Updated: ${newStatus}`,
      `Tracking ID ${targetBooking.trackingId} is now ${newStatus}.`,
      'success'
    );
  };

  // Submit Rating & Review (Stretch Goal)
  const handleSubmitReview = (bookingId, rating, comment) => {
    const target = bookings.find((b) => b.id === bookingId);
    if (!target) return;

    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, reviewed: true, reviewData: { rating, comment } }
          : b
      )
    );

    // Recalculate provider rating
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== target.providerId) return p;
        const totalScore = p.rating * p.reviewCount + rating;
        const newCount = p.reviewCount + 1;
        return {
          ...p,
          rating: Number((totalScore / newCount).toFixed(1)),
          reviewCount: newCount,
        };
      })
    );

    setReviewBookingModal(null);
    triggerToast('Review Submitted!', 'Thank you for helping keep Sahulat trustworthy.', 'success');
  };

  // Admin Provider Approval / Rejection
  const handleProviderApproval = (providerId, newStatus) => {
    const targetProv = providers.find((p) => p.id === providerId);
    if (!targetProv) return;

    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, status: newStatus } : p))
    );

    pushNotification(
      'provider',
      targetProv.userId,
      `Application ${newStatus}`,
      newStatus === 'Approved'
        ? 'Congratulations! Your Sahulat provider profile is now live to customers.'
        : 'Your provider onboarding application was rejected by Admin.'
    );

    triggerToast(
      `Provider ${newStatus}`,
      `${targetProv.name} is now ${newStatus} (${newStatus === 'Approved' ? 'Visible to Customers' : 'Hidden from Marketplace'}).`,
      newStatus === 'Approved' ? 'success' : 'info'
    );
  };

  // Provider Profile Update
  const handleUpdateProviderProfile = (providerId, updates) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === providerId ? { ...p, ...updates } : p))
    );
    triggerToast('Profile Updated', 'Your service rates, areas, and bio have been saved.', 'success');
  };

  // User-specific unread notifications
  const userNotifications = useMemo(() => {
    if (!currentUser) return [];
    return notifications.filter(
      (n) => n.targetUserId === currentUser.id || (currentUser.role === 'admin' && n.targetRole === 'admin')
    );
  }, [notifications, currentUser]);

  const unreadCount = userNotifications.filter((n) => !n.read).length;

  const markAllNotificationsRead = () => {
    if (!currentUser) return;
    setNotifications((prev) =>
      prev.map((n) =>
        n.targetUserId === currentUser.id || (currentUser.role === 'admin' && n.targetRole === 'admin')
          ? { ...n, read: true }
          : n
      )
    );
  };

  // Filtered Approved Providers for Customer Marketplace (Strict RLS Simulation)
  const approvedProviders = useMemo(() => {
    return providers.filter((p) => {
      // RLS Rule: Customers & Public ONLY see Approved providers
      if (p.status !== 'Approved') return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedArea !== 'All' && !p.areas.includes(selectedArea)) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSpec = p.specialty.toLowerCase().includes(q);
        const matchArea = p.areas.some((a) => a.toLowerCase().includes(q));
        if (!matchName && !matchSpec && !matchArea) return false;
      }
      return true;
    });
  }, [providers, selectedCategory, selectedArea, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* ===================================================================== */}
      {/* TOP NAVIGATION BAR                                                    */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveTab('marketplace')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center shadow-md shadow-teal-950/50 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-white">Sahulat</span>
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  سہولت
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                One App for Everyday Pakistani Services
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700/70">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'marketplace'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Browse Services' : 'خدمات تلاش کریں'}</span>
            </button>

            {currentUser && (
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === 'dashboard'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>
                  {currentUser.role === 'customer' && (lang === 'en' ? 'My Bookings' : 'میری بکنگز')}
                  {currentUser.role === 'provider' && (lang === 'en' ? 'Provider Portal' : 'پرووائیڈر پورٹل')}
                  {currentUser.role === 'admin' && (lang === 'en' ? 'Admin Control' : 'ایڈمن کنٹرول')}
                </span>
              </button>
            )}
          </nav>

          {/* Right Actions: Language, Notifications, Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
              title="Toggle English / Urdu Labels"
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-teal-400" />
              <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
            </button>

            {currentUser ? (
              <>
                {/* Real-Time Notifications Bell */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowNotifDropdown(!showNotifDropdown);
                      if (!showNotifDropdown) markAllNotificationsRead();
                    }}
                    className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center justify-center animate-bounce">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifDropdown && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                      <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-teal-400" />
                          <span className="text-sm font-semibold">Live Realtime Alerts</span>
                        </div>
                        <span className="text-[11px] text-teal-300 bg-teal-500/20 px-2 py-0.5 rounded-full">
                          Synced
                        </span>
                      </div>
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                        {userNotifications.length === 0 ? (
                          <div className="p-6 text-center text-sm text-slate-500">
                            No notifications yet.
                          </div>
                        ) : (
                          userNotifications.map((n) => (
                            <div key={n.id} className="p-3.5 hover:bg-slate-50 transition-colors">
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-xs font-bold text-slate-900">{n.title}</p>
                                <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.timestamp}</span>
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Logged-In User Pill & Role Switcher */}
                <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
                  <div className="hidden sm:block text-right">
                    <p className="text-xs font-semibold text-white leading-tight">{currentUser.name}</p>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-teal-400">
                      {currentUser.role}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setAuthMode('login');
                      setShowAuthModal(true);
                    }}
                    title="Switch Role / Account"
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 transition-colors"
                  >
                    Switch Role
                  </button>
                  <button
                    onClick={handleLogout}
                    title="Sign Out"
                    className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-300 hover:text-rose-400 border border-slate-700 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 shadow-sm transition-all"
                >
                  Log In / Demo Roles
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* REAL-TIME TOAST NOTIFICATION BANNER                                   */}
      {/* ===================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-slate-900 text-white border border-teal-500/40 rounded-2xl shadow-2xl p-4 flex items-start gap-3 animate-fade-in">
          <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">{toast.title}</p>
            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MAIN CONTENT VIEWPORT                                                 */}
      {/* ===================================================================== */}
      <main className="flex-1">
        {activeTab === 'marketplace' && (
          <MarketplaceView
            lang={lang}
            currentUser={currentUser}
            approvedProviders={approvedProviders}
            totalProvidersCount={providers.length}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedArea={selectedArea}
            setSelectedArea={setSelectedArea}
            onBookProvider={(provider) => {
              if (!currentUser) {
                setAuthMode('login');
                setShowAuthModal(true);
                triggerToast('Login Required', 'Sign in as a Customer to book verified services.', 'info');
                return;
              }
              if (currentUser.role !== 'customer') {
                triggerToast(
                  'Customer Role Required',
                  `You are logged in as ${currentUser.role}. Switch to a Customer account to create bookings.`,
                  'info'
                );
                return;
              }
              setSelectedProviderForBooking(provider);
            }}
            onOpenDemoLogin={() => {
              setAuthMode('login');
              setShowAuthModal(true);
            }}
          />
        )}

        {activeTab === 'dashboard' && currentUser?.role === 'customer' && (
          <CustomerDashboard
            currentUser={currentUser}
            bookings={bookings.filter((b) => b.customerId === currentUser.id)}
            onCancelBooking={(id) => handleUpdateBookingStatus(id, 'Cancelled')}
            onOpenReview={(booking) => setReviewBookingModal(booking)}
            onBrowseServices={() => setActiveTab('marketplace')}
          />
        )}

        {activeTab === 'dashboard' && currentUser?.role === 'provider' && (
          <ProviderDashboard
            currentUser={currentUser}
            provider={providers.find((p) => p.userId === currentUser.id)}
            bookings={bookings.filter((b) => b.providerId === currentUser.providerId)}
            onUpdateStatus={handleUpdateBookingStatus}
            onUpdateProfile={handleUpdateProviderProfile}
          />
        )}

        {activeTab === 'dashboard' && currentUser?.role === 'admin' && (
          <AdminDashboard
            providers={providers}
            bookings={bookings}
            users={users}
            onApproveReject={handleProviderApproval}
          />
        )}
      </main>

      {/* ===================================================================== */}
      {/* FOOTER WITH DEMO CONTROLS & HACKATHON METADATA                        */}
      {/* ===================================================================== */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <div className="text-xs">
              <span className="text-white font-semibold">Sahulat Super App</span> — Saylani IT FemHack 2026 (MWAD Intermediate Track)
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 hidden md:inline">
              RLS Enforced • Live State Sync • Tracking Format: SH-2026-XXXX
            </span>
            <button
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* MODALS: AUTH (LOGIN / SIGNUP), BOOKING CREATION, REVIEW SUBMISSION    */}
      {/* ===================================================================== */}
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          onSignup={handleSignup}
          onQuickDemo={handleQuickDemoLogin}
        />
      )}

      {selectedProviderForBooking && (
        <BookingModal
          provider={selectedProviderForBooking}
          currentUser={currentUser}
          onClose={() => setSelectedProviderForBooking(null)}
          onSubmit={handleCreateBooking}
        />
      )}

      {reviewBookingModal && (
        <ReviewModal
          booking={reviewBookingModal}
          onClose={() => setReviewBookingModal(null)}
          onSubmit={handleSubmitReview}
        />
      )}
    </div>
  );
}

// ============================================================================
// 1. MARKETPLACE & HERO VIEW (PUBLIC & CUSTOMER BROWSE)
// ============================================================================

function MarketplaceView({
  lang,
  currentUser,
  approvedProviders,
  totalProvidersCount,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedArea,
  setSelectedArea,
  onBookProvider,
  onOpenDemoLogin,
}) {
  const hiddenPendingCount = totalProvidersCount - approvedProviders.length;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 text-white py-12 sm:py-16 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>CNIC Verified Professionals • Instant Tracking (SH-2026-XXXX)</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {lang === 'en' ? (
                <>
                  Everyday Pakistani Household Services,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
                    Booked in Seconds.
                  </span>
                </>
              ) : (
                <>
                  گھریلو اور روزمرہ خدمات،{' '}
                  <span className="text-teal-400">اب ایک ہی ایپ پر بااعتماد</span>
                </>
              )}
            </h1>

            <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'From Master Electricians and Inverter AC technicians to Home Physiotherapists and O/A Level Tutors — book Admin-vetted specialists across Karachi with live status updates.'
                : 'الیکٹریشن، اے سی ٹیکنیشن، ہوم فزیوتھراپی اور ٹیوشن کے لیے تصدیق شدہ ماہرین بک کریں۔'}
            </p>

            {/* Evaluator Quick-Access Banner */}
            {!currentUser && (
              <div className="mt-6 p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    FemHack 2026 Evaluator / Mentor Mode
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Test Customer booking, Provider job acceptance, and Admin approval with 1-click seeded accounts.
                  </p>
                </div>
                <button
                  onClick={onOpenDemoLogin}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap transition-colors shadow-md"
                >
                  Open 1-Click Role Switcher →
                </button>
              </div>
            )}
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-8 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-slate-200 text-slate-900 grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search electrician, physiotherapist, AC, tutor..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="md:col-span-4 relative">
              <MapPin className="w-4 h-4 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="All">All Karachi Areas</option>
                {KARACHI_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(isSelected ? 'All' : cat.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-[1.01]'
                    : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-sm'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${cat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    {lang === 'en' ? cat.labelEn : cat.labelUr}
                  </p>
                  <p className={`text-xs mt-0.5 ${isSelected ? 'text-teal-300' : 'text-slate-500'}`}>
                    {lang === 'en' ? cat.labelUr : cat.labelEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Verified Providers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Verified Service Specialists ({approvedProviders.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Showing only Admin-approved providers (RLS Security Policy enforced)
            </p>
          </div>

          {hiddenPendingCount > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600">
              <Lock className="w-3.5 h-3.5 text-teal-600" />
              <span>
                {hiddenPendingCount} unapproved provider(s) hidden by security policy
              </span>
            </div>
          )}
        </div>

        {approvedProviders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No matching specialists found</h3>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your area or category filter to view all verified Sahulat providers.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedArea('All');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approvedProviders.map((provider) => (
              <div
                key={provider.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-teal-300 transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-6">
                  {/* Top Header: Category & Rating */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-100">
                      {provider.category}
                    </span>
                    <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/70">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-bold text-amber-900">
                        {provider.rating > 0 ? provider.rating.toFixed(1) : 'New'}
                      </span>
                      <span className="text-[11px] text-amber-700">
                        ({provider.reviewCount})
                      </span>
                    </div>
                  </div>

                  {/* Provider Identity */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center shrink-0">
                      {provider.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-teal-700 transition-colors">
                          {provider.name}
                        </h3>
                        <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" title="CNIC & Admin Verified" />
                      </div>
                      <p className="text-xs font-medium text-slate-600 mt-0.5">
                        {provider.specialty}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Experience: {provider.experience}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-4 line-clamp-2 leading-relaxed">
                    {provider.bio}
                  </p>

                  {/* Covered Areas */}
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Service Areas
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {provider.areas.map((area) => (
                        <span
                          key={area}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Price & Book CTA */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-500">Estimated Rate</p>
                    <p className="text-sm font-extrabold text-slate-900">
                      PKR {provider.minPrice.toLocaleString()} – {provider.maxPrice.toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => onBookProvider(provider)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// 2. CUSTOMER DASHBOARD ("MY BOOKINGS" + LIVE TRACKER + REVIEWS)
// ============================================================================

function CustomerDashboard({
  currentUser,
  bookings,
  onCancelBooking,
  onOpenReview,
  onBrowseServices,
}) {
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredBookings = bookings.filter((b) =>
    filterStatus === 'All' ? true : b.status === filterStatus
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
            Customer Dashboard • RLS Isolated
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            My Bookings ({bookings.length})
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Logged in as {currentUser.name} ({currentUser.email})
          </p>
        </div>

        <button
          onClick={onBrowseServices}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold flex items-center gap-2 self-start sm:self-auto shadow-sm"
        >
          <Plus className="w-4 h-4" />
          New Service Booking
        </button>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              filterStatus === st
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-900">No bookings in this view</h3>
          <p className="text-sm text-slate-500 mt-1">
            Book a verified electrician, physiotherapist, or tutor to see real-time tracking here.
          </p>
          <button
            onClick={onBrowseServices}
            className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-teal-600 transition-colors"
          >
            Explore Services
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredBookings.map((booking) => {
            const currentStepIndex = STATUS_FLOW.indexOf(booking.status);

            return (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="p-5 sm:p-6">
                  {/* Top Bar: Tracking Number + Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs font-bold tracking-wider">
                        {booking.trackingId}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {booking.category}
                      </span>
                    </div>
                    <StatusBadge status={booking.status} />
                  </div>

                  {/* Main Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                        Assigned Specialist
                      </p>
                      <p className="text-base font-bold text-slate-900 mt-1">
                        {booking.providerName}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-teal-600" />
                        {booking.area}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                        Schedule & Location
                      </p>
                      <p className="text-sm font-semibold text-slate-800 mt-1">
                        {booking.date} • {booking.slot}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{booking.address}</p>
                    </div>

                    <div className="md:text-right">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                        Estimated Base Charge
                      </p>
                      <p className="text-lg font-extrabold text-slate-900 mt-1">
                        PKR {booking.estimatedAmount.toLocaleString()}
                      </p>
                      {booking.attachmentName && (
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-slate-100 text-[11px] text-slate-600">
                          <FileText className="w-3 h-3 text-teal-600" />
                          {booking.attachmentName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  {booking.notes && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 mb-5">
                      <span className="font-semibold text-slate-800">Task Notes: </span>
                      {booking.notes}
                    </div>
                  )}

                  {/* Real-Time Progress Stepper (if not Cancelled) */}
                  {booking.status !== 'Cancelled' && (
                    <div className="pt-2 pb-4">
                      <div className="grid grid-cols-4 gap-2">
                        {STATUS_FLOW.map((step, idx) => {
                          const completed = idx <= currentStepIndex;
                          return (
                            <div key={step} className="flex flex-col">
                              <div
                                className={`h-2 rounded-full transition-all ${
                                  completed ? 'bg-teal-600' : 'bg-slate-200'
                                }`}
                              />
                              <span
                                className={`text-[11px] font-semibold mt-1.5 ${
                                  completed ? 'text-teal-700' : 'text-slate-400'
                                }`}
                              >
                                {step}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Actions Footer */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Booked on {new Date(booking.createdAt).toLocaleDateString()}
                    </p>

                    <div className="flex items-center gap-3">
                      {booking.status === 'Pending' && (
                        <button
                          onClick={() => onCancelBooking(booking.id)}
                          className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                        >
                          Cancel Request
                        </button>
                      )}

                      {booking.status === 'Completed' && !booking.reviewed && (
                        <button
                          onClick={() => onOpenReview(booking)}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                        >
                          <Star className="w-3.5 h-3.5 fill-slate-950" />
                          Rate & Review Provider
                        </button>
                      )}

                      {booking.reviewed && booking.reviewData && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span className="font-bold">Rated {booking.reviewData.rating}/5:</span>
                          <span className="italic truncate max-w-xs">"{booking.reviewData.comment}"</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. SERVICE PROVIDER DASHBOARD ("MY JOBS" + ONBOARDING STATUS + PROFILE)
// ============================================================================

function ProviderDashboard({
  currentUser,
  provider,
  bookings,
  onUpdateStatus,
  onUpdateProfile,
}) {
  const [subTab, setSubTab] = useState('jobs'); // 'jobs' | 'profile'
  const [specialty, setSpecialty] = useState(provider?.specialty || '');
  const [minPrice, setMinPrice] = useState(provider?.minPrice || 1000);
  const [maxPrice, setMaxPrice] = useState(provider?.maxPrice || 3000);
  const [bio, setBio] = useState(provider?.bio || '');
  const [selectedAreas, setSelectedAreas] = useState(provider?.areas || []);

  if (!provider) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <p className="text-slate-600">Provider profile record not found.</p>
      </div>
    );
  }

  const toggleArea = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile(provider.id, {
      specialty,
      minPrice: Number(minPrice),
      maxPrice: Number(maxPrice),
      bio,
      areas: selectedAreas.length > 0 ? selectedAreas : ['Gulshan-e-Iqbal'],
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Onboarding / Approval Status Banner */}
      {provider.status === 'Pending' && (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-amber-950">
                Onboarding Status: Pending Admin Verification
              </h3>
              <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                Your provider profile is currently hidden from the Customer Marketplace until a Sahulat Admin reviews and approves your credentials. Switch to the <strong>Admin</strong> role to approve this profile live!
              </p>
            </div>
          </div>
          <StatusBadge status="Pending" />
        </div>
      )}

      {provider.status === 'Rejected' && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <XCircle className="w-5 h-5 text-rose-600" />
            <p className="text-xs font-semibold text-rose-900">
              Your provider application was rejected by Admin. Contact support or update your profile details.
            </p>
          </div>
          <StatusBadge status="Rejected" />
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Service Provider Portal
            </span>
            <StatusBadge status={provider.status} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {provider.name}
          </h1>
          <p className="text-sm text-slate-500">
            {provider.category} • {provider.specialty}
          </p>
        </div>

        {/* Sub-navigation */}
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 self-start">
          <button
            onClick={() => setSubTab('jobs')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              subTab === 'jobs' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            My Jobs ({bookings.length})
          </button>
          <button
            onClick={() => setSubTab('profile')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              subTab === 'profile' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Service Profile & Rates
          </button>
        </div>
      </div>

      {subTab === 'jobs' ? (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">No jobs assigned yet</h3>
              <p className="text-sm text-slate-500 mt-1">
                When a customer books your service, it will appear here in real time.
              </p>
            </div>
          ) : (
            bookings.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs font-bold">
                      {job.trackingId}
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      Customer: <strong className="text-slate-900">{job.customerName}</strong> ({job.customerPhone})
                    </span>
                  </div>
                  <StatusBadge status={job.status} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
                  <div>
                    <p className="text-[11px] uppercase font-semibold text-slate-400">Area & Address</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{job.area}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{job.address}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase font-semibold text-slate-400">Date & Time Slot</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{job.date}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{job.slot}</p>
                  </div>
                  <div className="md:text-right">
                    <p className="text-[11px] uppercase font-semibold text-slate-400">Base Payout</p>
                    <p className="text-lg font-extrabold text-teal-700 mt-0.5">
                      PKR {job.estimatedAmount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {job.notes && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 mb-4">
                    <strong>Customer Instructions:</strong> {job.notes}
                    {job.attachmentName && (
                      <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-medium">
                        <FileText className="w-3 h-3 text-teal-600" />
                        {job.attachmentName}
                      </span>
                    )}
                  </div>
                )}

                {/* Provider Job Workflow Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                  {job.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => onUpdateStatus(job.id, 'Cancelled')}
                        className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                      >
                        Reject Job
                      </button>
                      <button
                        onClick={() => onUpdateStatus(job.id, 'Accepted')}
                        className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-sm transition-colors"
                      >
                        Accept Booking
                      </button>
                    </>
                  )}

                  {job.status === 'Accepted' && (
                    <button
                      onClick={() => onUpdateStatus(job.id, 'In Progress')}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      Start Job (Mark In Progress)
                    </button>
                  )}

                  {job.status === 'In Progress' && (
                    <button
                      onClick={() => onUpdateStatus(job.id, 'Completed')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Mark Job Completed
                    </button>
                  )}

                  {job.status === 'Completed' && (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Completed & Settled
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <h3 className="text-lg font-bold text-slate-900">Edit Service Profile & Coverage Areas</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Service Title / Specialty
              </label>
              <input
                type="text"
                required
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Min Rate (PKR)
                </label>
                <input
                  type="number"
                  required
                  min={300}
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Max Rate (PKR)
                </label>
                <input
                  type="number"
                  required
                  min={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Karachi Areas Covered
            </label>
            <div className="flex flex-wrap gap-2">
              {KARACHI_AREAS.map((area) => {
                const active = selectedAreas.includes(area);
                return (
                  <button
                    type="button"
                    key={area}
                    onClick={() => toggleArea(area)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {area}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Professional Bio & Certifications
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-sm font-bold transition-colors"
          >
            Save Profile Changes
          </button>
        </form>
      )}
    </div>
  );
}

// ============================================================================
// 4. ADMIN CONTROL CENTER (APPROVALS + ANALYTICS + RLS SECURITY INSPECTOR)
// ============================================================================

function AdminDashboard({ providers, bookings, users, onApproveReject }) {
  const [adminTab, setAdminTab] = useState('approvals'); // 'approvals' | 'bookings' | 'analytics' | 'rls'
  const [copiedSql, setCopiedSql] = useState(false);

  const pendingProviders = providers.filter((p) => p.status === 'Pending');
  const approvedCount = providers.filter((p) => p.status === 'Approved').length;
  const totalRevenueEst = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.estimatedAmount, 0);

  // Analytics Breakdown (Stretch Goal)
  const categoryStats = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      name: cat.labelEn,
      count: bookings.filter((b) => b.category === cat.id).length,
    }));
  }, [bookings]);

  const areaStats = useMemo(() => {
    const map = {};
    bookings.forEach((b) => {
      map[b.area] = (map[b.area] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [bookings]);

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
          Admin Control Center • Full Database Access
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Sahulat Operations & Governance
        </h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Pending Approvals</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-extrabold text-amber-600">{pendingProviders.length}</p>
            <AlertCircle className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Active Approved Providers</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-extrabold text-teal-600">{approvedCount}</p>
            <ShieldCheck className="w-5 h-5 text-teal-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Platform Bookings</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-2xl font-extrabold text-slate-900">{bookings.length}</p>
            <Calendar className="w-5 h-5 text-indigo-500" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Gross Service Volume</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-700">
              PKR {totalRevenueEst.toLocaleString()}
            </p>
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
        <button
          onClick={() => setAdminTab('approvals')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            adminTab === 'approvals'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          Provider Onboarding ({providers.length})
          {pendingProviders.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px]">
              {pendingProviders.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminTab('bookings')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            adminTab === 'bookings'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          All Platform Bookings ({bookings.length})
        </button>

        <button
          onClick={() => setAdminTab('analytics')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            adminTab === 'analytics'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Analytics (Stretch Goal)
        </button>

        <button
          onClick={() => setAdminTab('rls')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
            adminTab === 'rls'
              ? 'bg-teal-700 text-white'
              : 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-50'
          }`}
        >
          <Database className="w-4 h-4" />
          DB Schema & RLS Security Rules
        </button>
      </div>

      {/* TAB 1: PROVIDER ONBOARDING & APPROVALS */}
      {adminTab === 'approvals' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">
              Service Provider Verification Queue
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Approving a provider immediately makes them visible to Customers in the marketplace.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {providers.map((prov) => (
              <div
                key={prov.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-bold text-base text-slate-900">{prov.name}</h3>
                    <StatusBadge status={prov.status} />
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium">
                      {prov.category}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-700">{prov.specialty}</p>
                  <p className="text-xs text-slate-500">
                    Areas: {prov.areas.join(', ')} • Rate: PKR {prov.minPrice} - {prov.maxPrice}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {prov.status !== 'Approved' && (
                    <button
                      onClick={() => onApproveReject(prov.id, 'Approved')}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve Provider
                    </button>
                  )}
                  {prov.status !== 'Rejected' && (
                    <button
                      onClick={() => onApproveReject(prov.id, 'Rejected')}
                      className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ALL BOOKINGS MASTER LEDGER */}
      {adminTab === 'bookings' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-bold">Tracking ID</th>
                <th className="py-3.5 px-4 font-bold">Customer</th>
                <th className="py-3.5 px-4 font-bold">Provider</th>
                <th className="py-3.5 px-4 font-bold">Category & Area</th>
                <th className="py-3.5 px-4 font-bold">Schedule</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{b.trackingId}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">{b.customerName}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-800">{b.providerName}</td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {b.category} • <span className="font-semibold">{b.area}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{b.date}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={b.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: ANALYTICS (BOOKINGS PER CATEGORY & AREA) */}
      {adminTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4">Bookings per Service Category</h3>
            <div className="space-y-4">
              {categoryStats.map((item) => {
                const pct = bookings.length > 0 ? Math.round((item.count / bookings.length) * 100) : 0;
                return (
                  <div key={item.name}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-700">{item.name}</span>
                      <span className="text-slate-900">{item.count} bookings ({pct}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4">Demand by Karachi Area</h3>
            <div className="space-y-4">
              {areaStats.map(([area, count]) => {
                const pct = bookings.length > 0 ? Math.round((count / bookings.length) * 100) : 0;
                return (
                  <div key={area}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-700">{area}</span>
                      <span className="text-slate-900">{count} bookings ({pct}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SUPABASE POSTGRESQL SCHEMA & RLS INSPECTOR */}
      {adminTab === 'rls' && (
        <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-teal-400" />
                Production PostgreSQL Schema & Row Level Security (RLS)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Ready for Supabase SQL Editor — enforces role isolation at the database layer without exposing the service-role key.
              </p>
            </div>
            <button
              onClick={handleCopySql}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 self-start"
            >
              {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedSql ? 'Copied SQL!' : 'Copy SQL Policies'}
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-teal-200 overflow-x-auto leading-relaxed max-h-[500px]">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. AUTHENTICATION MODAL (LOGIN + SIGNUP + 1-CLICK EVALUATOR DEMO ACCOUNTS)
// ============================================================================

function AuthModal({ mode, setMode, onClose, onLogin, onSignup, onQuickDemo }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('customer');
  const [specialty, setSpecialty] = useState('');
  const [category, setCategory] = useState('Home Services');
  const [area, setArea] = useState('Gulshan-e-Iqbal');
  const [minPrice, setMinPrice] = useState('1200');
  const [maxPrice, setMaxPrice] = useState('3500');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = onLogin(email, password);
      if (res?.error) setError(res.error);
    } else {
      const res = onSignup({
        name,
        email,
        password,
        phone,
        role,
        specialty,
        category,
        areas: [area],
        area,
        minPrice,
        maxPrice,
      });
      if (res?.error) setError(res.error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              {mode === 'login' ? 'Sign In to Sahulat' : 'Create Sahulat Account'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Role-Based Access Control (Customer, Provider, Admin)
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Quick 1-Click Demo Login Section */}
          <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 mb-2.5">
              Instant 1-Click Demo Logins (Seeded Accounts)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onQuickDemo('customer@sahulat.pk')}
                className="p-2.5 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-left transition-all"
              >
                <p className="text-xs font-bold text-slate-900">Customer</p>
                <p className="text-[10px] text-slate-500 truncate">Ayesha Khan</p>
              </button>

              <button
                type="button"
                onClick={() => onQuickDemo('provider@sahulat.pk')}
                className="p-2.5 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-left transition-all"
              >
                <p className="text-xs font-bold text-slate-900">Provider</p>
                <p className="text-[10px] text-slate-500 truncate">Bilal (Approved)</p>
              </button>

              <button
                type="button"
                onClick={() => onQuickDemo('admin@sahulat.pk')}
                className="p-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-left transition-all"
              >
                <p className="text-xs font-bold text-amber-800">Admin</p>
                <p className="text-[10px] text-slate-500 truncate">Control Center</p>
              </button>
            </div>
          </div>

          {/* Toggle Login / Signup */}
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`py-2 rounded-lg text-xs font-bold transition-all ${
                mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              Sign Up (Customer / Provider)
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                {/* Role Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Register As
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRole('customer')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'customer'
                          ? 'border-teal-600 bg-teal-50/70 text-teal-950'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <p className="text-xs font-bold">Household Customer</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Instant booking access</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('provider')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'provider'
                          ? 'border-teal-600 bg-teal-50/70 text-teal-950'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <p className="text-xs font-bold">Service Provider</p>
                      <p className="text-[10px] text-amber-700 mt-0.5">Starts as Pending Approval</p>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Sara Ahmed"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      placeholder="+92 300 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
                    />
                  </div>
                </div>

                {role === 'provider' && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>{c.labelEn}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Primary Area</label>
                        <select
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium bg-white"
                        >
                          {KARACHI_AREAS.map((a) => (
                            <option key={a} value={a}>{a}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Specialty Title
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Certified Plumber & Geyser Specialist"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="name@sahulat.pk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-md transition-colors"
            >
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. CREATE BOOKING MODAL (GENERATES TRACKING ID SH-2026-XXXX + ATTACHMENT)
// ============================================================================

function BookingModal({ provider, currentUser, onClose, onSubmit }) {
  const [area, setArea] = useState(provider.areas[0] || 'Gulshan-e-Iqbal');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('2026-12-08');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [attachmentName, setAttachmentName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    onSubmit({
      provider,
      area,
      address,
      date,
      slot,
      notes,
      attachmentName,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
              Instant Service Booking
            </span>
            <h2 className="text-lg font-extrabold mt-0.5">Book {provider.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleConfirm} className="p-6 space-y-4">
          <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-teal-950">{provider.specialty}</p>
              <p className="text-[11px] text-teal-700 mt-0.5">
                Customer: {currentUser.name} ({currentUser.phone})
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase text-teal-700 font-semibold">Starting At</p>
              <p className="text-sm font-extrabold text-teal-950">
                PKR {provider.minPrice.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Service Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {provider.areas.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {TIME_SLOTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Complete Street Address
            </label>
            <input
              type="text"
              required
              placeholder="House / Flat #, Block, Street, Landmark..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Issue Description / Notes
            </label>
            <textarea
              rows={2}
              required
              placeholder="Describe the problem or requirement briefly..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Stretch Goal: Document / Photo Upload per Booking */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Attach Photo or Document (Optional)
            </label>
            <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
              <span className="text-xs text-slate-600 flex items-center gap-2">
                <Upload className="w-4 h-4 text-teal-600" />
                {attachmentName ? attachmentName : 'Upload photo of issue / prescription / bill...'}
              </span>
              <span className="text-[11px] font-bold text-teal-700">Browse</span>
              <input type="file" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-md transition-colors"
            >
              Confirm Booking & Generate Tracking ID
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 7. CUSTOMER RATING & REVIEW MODAL (STRETCH GOAL)
// ============================================================================

function ReviewModal({ booking, onClose, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(booking.id, rating, comment || 'Great service, punctual and professional.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <h3 className="text-base font-bold">Rate {booking.providerName}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-slate-500">
            Tracking ID: <strong className="text-slate-900">{booking.trackingId}</strong> • {booking.category}
          </p>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Select Star Rating</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-amber-50 transition-colors"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Your Review</label>
            <textarea
              rows={3}
              required
              placeholder="Share your experience with punctuality, quality, and pricing..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-colors"
          >
            Submit Verified Review
          </button>
        </form>
      </div>
    </div>
  );
}