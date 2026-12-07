import React, { useState, useEffect, useMemo, createContext, useContext } from 'react';
import {
  ShieldCheck,
  Sparkles,
  UserCheck,
  Briefcase,
  Search,
  MapPin,
  Star,
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Bell,
  Lock,
  Unlock,
  Database,
  FileText,
  Upload,
  Plus,
  Filter,
  ChevronRight,
  Globe,
  Wrench,
  Zap,
  Droplets,
  GraduationCap,
  Sun,
  Stethoscope,
  BarChart3,
  ShieldAlert,
  Play,
  Check,
  X,
  LogIn,
  UserPlus,
  ArrowRight,
  Eye,
  EyeOff,
  Terminal,
  RefreshCw,
  Award,
  Phone
} from 'lucide-react';

// ============================================================================
// 1. SYNTHETIC PAKISTANI SEED DATA & BILINGUAL DICTIONARY
// ============================================================================

const TRANSLATIONS = {
  en: {
    appName: 'Sahulat',
    tagline: 'One App for Everyday Services',
    roleCustomer: 'Customer',
    roleProvider: 'Service Provider',
    roleAdmin: 'Admin',
    authBtn: 'Sign Up / Log In',
    rlsInspector: 'DB Security (RLS)',
    browseServices: 'Browse Verified Specialists',
    myBookings: 'My Bookings & Tracker',
    allCategories: 'All Categories',
    allAreas: 'All Areas',
    searchPlaceholder: 'Search specialist, skill, or area...',
    bookNow: 'Book Service',
    verifiedBadge: 'Sahulat Verified',
    pendingApproval: 'Pending Admin Approval',
    approvedStatus: 'Verified & Active',
    rejectedStatus: 'Application Rejected',
    myJobs: 'Incoming & Active Jobs',
    providerProfile: 'Service Profile & Rates',
    approvalQueue: 'Provider Approval Queue',
    masterLedger: 'Master Bookings Ledger',
    platformAnalytics: 'Platform Analytics',
    noResults: 'No matching specialists found in this area.',
    trackId: 'Tracking ID',
    rateService: 'Rate & Review',
    reviewed: 'Reviewed',
    acceptJob: 'Accept Job',
    rejectJob: 'Decline',
    startJob: 'Start Work',
    completeJob: 'Mark Completed',
    approveProvider: 'Approve Provider',
    rejectProvider: 'Reject',
    rlsTitle: 'PostgreSQL Row-Level Security (RLS) Live Engine',
    rlsSubtitle: 'Database-enforced isolation — UI visibility is never relied upon for security.'
  },
  ur: {
    appName: 'سہولت',
    tagline: 'روزمرہ خدمات کے لیے ایک ایپ',
    roleCustomer: 'صارف (کسٹمر)',
    roleProvider: 'سروس فراہم کنندہ',
    roleAdmin: 'ایڈمن سپروائزر',
    authBtn: 'رجسٹر / لاگ ان',
    rlsInspector: 'ڈیٹا بیس سیکیورٹی (RLS)',
    browseServices: 'تصدیق شدہ ماہرین تلاش کریں',
    myBookings: 'میری بکنگز اور ٹریکر',
    allCategories: 'تمام اقسام',
    allAreas: 'تمام علاقے',
    searchPlaceholder: 'ماہر، ہنر یا علاقہ تلاش کریں...',
    bookNow: 'بکنگ کریں',
    verifiedBadge: 'سہولت تصدیق شدہ',
    pendingApproval: 'ایڈمن کی منظوری کا منتظر',
    approvedStatus: 'تصدیق شدہ اور فعال',
    rejectedStatus: 'درخواست مسترد',
    myJobs: 'موصول شدہ اور جاری کام',
    providerProfile: 'پروفائل اور معاوضہ',
    approvalQueue: 'فراہم کنندگان کی منظوری',
    masterLedger: 'تمام بکنگز کا ریکارڈ',
    platformAnalytics: 'پلیٹ فارم تجزیات',
    noResults: 'اس علاقے میں کوئی ماہر دستیاب نہیں۔',
    trackId: 'ٹریکنگ آئی ڈی',
    rateService: 'ریٹنگ اور رائے دیں',
    reviewed: 'رائے دی جا چکی',
    acceptJob: 'کام قبول کریں',
    rejectJob: 'مسترد کریں',
    startJob: 'کام شروع کریں',
    completeJob: 'مکمل کریں',
    approveProvider: 'منظور کریں',
    rejectProvider: 'مسترد کریں',
    rlsTitle: 'پوسٹگریس رو لیول سیکیورٹی (RLS) لائیو انجن',
    rlsSubtitle: 'ڈیٹا بیس کی سطح پر مکمل تحفظ — صرف بٹن چھپانے پر انحصار نہیں کیا جاتا۔'
  }
};

const CATEGORIES = [
  { id: 'AC Repair', ur: 'اے سی مرمت', icon: Wrench },
  { id: 'Electrician', ur: 'الیکٹریشن', icon: Zap },
  { id: 'Plumber', ur: 'پلمبر', icon: Droplets },
  { id: 'Home Tutoring', ur: 'ہوم ٹیوشن', icon: GraduationCap },
  { id: 'Solar Maintenance', ur: 'سولر مینٹیننس', icon: Sun },
  { id: 'Healthcare Visit', ur: 'ہیلتھ کیئر وزٹ', icon: Stethoscope }
];

const AREAS = [
  'DHA Karachi',
  'Clifton',
  'Gulshan-e-Iqbal',
  'North Nazimabad',
  'Johar Town Lahore',
  'Gulberg Lahore'
];

const INITIAL_USERS = [
  {
    id: 'cust-01',
    name: 'Ayesha Khan',
    urName: 'عائشہ خان',
    role: 'customer',
    email: 'ayesha.khan@sahulat.pk',
    phone: '+92 300 8241920',
    area: 'DHA Karachi'
  },
  {
    id: 'cust-02',
    name: 'Bilal Ahmed',
    urName: 'بلال احمد',
    role: 'customer',
    email: 'bilal.ahmed@sahulat.pk',
    phone: '+92 321 4490123',
    area: 'Johar Town Lahore'
  },
  {
    id: 'prov-01',
    name: 'Ustad Tariq Mahmood',
    urName: 'استاد طارق محمود',
    role: 'provider',
    email: 'tariq.ac@sahulat.pk',
    phone: '+92 333 2198450',
    category: 'AC Repair',
    areas: ['DHA Karachi', 'Clifton', 'Gulshan-e-Iqbal'],
    priceMin: 1500,
    priceMax: 4500,
    status: 'Approved',
    rating: 4.9,
    completedJobs: 142,
    bio: '14 years experience in inverter split AC gas refilling, PCB repair & master service across Karachi.'
  },
  {
    id: 'prov-02',
    name: 'Engr. Kamran Siddiqui',
    urName: 'انجینئر کامران صدیقی',
    role: 'provider',
    email: 'kamran.solar@sahulat.pk',
    phone: '+92 302 9981122',
    category: 'Solar Maintenance',
    areas: ['DHA Karachi', 'North Nazimabad', 'Gulshan-e-Iqbal'],
    priceMin: 2500,
    priceMax: 7000,
    status: 'Approved',
    rating: 4.8,
    completedJobs: 89,
    bio: 'PEC certified solar engineer offering hybrid inverter diagnostics, net-metering checks & panel wash.'
  },
  {
    id: 'prov-03',
    name: 'Miss Sadia Farooq',
    urName: 'مس سعدیہ فاروق',
    role: 'provider',
    email: 'sadia.tutor@sahulat.pk',
    phone: '+92 345 6712390',
    category: 'Home Tutoring',
    areas: ['Johar Town Lahore', 'Gulberg Lahore'],
    priceMin: 2000,
    priceMax: 3500,
    status: 'Approved',
    rating: 5.0,
    completedJobs: 64,
    bio: 'M.Phil Mathematics & O/A Levels Cambridge specialist providing structured home tutoring sessions.'
  },
  {
    id: 'prov-04',
    name: 'Haji Abdul Razzaq',
    urName: 'حاجی عبدالرزاق',
    role: 'provider',
    email: 'razzaq.plumber@sahulat.pk',
    phone: '+92 312 8876541',
    category: 'Plumber',
    areas: ['North Nazimabad', 'Gulshan-e-Iqbal'],
    priceMin: 1000,
    priceMax: 3000,
    status: 'Approved',
    rating: 4.7,
    completedJobs: 210,
    bio: 'Specialist in concealed PPR piping, water motor pressure switches, and geyser installation.'
  },
  {
    id: 'prov-05',
    name: 'Nurse Zainab Bibi',
    urName: 'نرس زینب بی بی',
    role: 'provider',
    email: 'zainab.care@sahulat.pk',
    phone: '+92 301 5543219',
    category: 'Healthcare Visit',
    areas: ['Clifton', 'DHA Karachi'],
    priceMin: 1800,
    priceMax: 4000,
    status: 'Approved',
    rating: 4.9,
    completedJobs: 118,
    bio: 'PNC registered senior nurse for home IV drips, elderly vitals monitoring & post-op wound care.'
  },
  {
    id: 'prov-06',
    name: 'Zeeshan Haider (Pending)',
    urName: 'ذیشان حیدر',
    role: 'provider',
    email: 'zeeshan.elec@sahulat.pk',
    phone: '+92 322 7654321',
    category: 'Electrician',
    areas: ['DHA Karachi', 'Clifton'],
    priceMin: 1200,
    priceMax: 3500,
    status: 'Pending',
    rating: 4.5,
    completedJobs: 0,
    bio: 'UPS pure sine-wave wiring, DB breaker balancing, and smart home switchboard installation.'
  },
  {
    id: 'prov-07',
    name: 'Dr. Hamza Qureshi (Pending)',
    urName: 'ڈاکٹر حمزہ قریشی',
    role: 'provider',
    email: 'hamza.md@sahulat.pk',
    phone: '+92 334 1122334',
    category: 'Healthcare Visit',
    areas: ['Gulberg Lahore', 'Johar Town Lahore'],
    priceMin: 3000,
    priceMax: 5500,
    status: 'Pending',
    rating: 4.8,
    completedJobs: 0,
    bio: 'PMDC licensed general physician available for urgent home consultations and ECG checkups.'
  },
  {
    id: 'admin-01',
    name: 'Admin Supervisor',
    urName: 'ایڈمن سپروائزر',
    role: 'admin',
    email: 'admin@sahulat.pk',
    phone: '+92 21 111 724 858',
    area: 'HQ Karachi'
  }
];

const INITIAL_BOOKINGS = [
  {
    id: 'SH-2026-0001',
    customerId: 'cust-01',
    customerName: 'Ayesha Khan',
    providerId: 'prov-01',
    providerName: 'Ustad Tariq Mahmood',
    category: 'AC Repair',
    area: 'DHA Karachi',
    date: '2026-12-08',
    slot: '11:00 AM - 01:00 PM',
    notes: '1.5 Ton Gree Inverter cooling dropped; outdoor unit fan making slight vibration.',
    attachmentName: 'ac_error_code_E6.jpg',
    priceEstimate: 2800,
    status: 'Completed',
    createdAt: '2026-12-05 14:20',
    review: {
      rating: 5,
      comment: 'Arrived right on time in DHA Phase 6, fixed the sensor and cleaned coils neatly!'
    }
  },
  {
    id: 'SH-2026-0002',
    customerId: 'cust-01',
    customerName: 'Ayesha Khan',
    providerId: 'prov-02',
    providerName: 'Engr. Kamran Siddiqui',
    category: 'Solar Maintenance',
    area: 'DHA Karachi',
    date: '2026-12-09',
    slot: '03:00 PM - 05:00 PM',
    notes: '10kW Nitrox inverter showing grid voltage fluctuation warning + panel cleaning.',
    attachmentName: 'inverter_log.pdf',
    priceEstimate: 3500,
    status: 'In Progress',
    createdAt: '2026-12-07 09:45',
    review: null
  },
  {
    id: 'SH-2026-0003',
    customerId: 'cust-02',
    customerName: 'Bilal Ahmed',
    providerId: 'prov-03',
    providerName: 'Miss Sadia Farooq',
    category: 'Home Tutoring',
    area: 'Johar Town Lahore',
    date: '2026-12-10',
    slot: '05:00 PM - 07:00 PM',
    notes: 'O-Level Additional Mathematics exam prep (Calculus & Vectors).',
    attachmentName: null,
    priceEstimate: 2500,
    status: 'Accepted',
    createdAt: '2026-12-07 11:10',
    review: null
  },
  {
    id: 'SH-2026-0004',
    customerId: 'cust-01',
    customerName: 'Ayesha Khan',
    providerId: 'prov-01',
    providerName: 'Ustad Tariq Mahmood',
    category: 'AC Repair',
    area: 'Clifton',
    date: '2026-12-11',
    slot: '02:00 PM - 04:00 PM',
    notes: 'Master service for 2 split units before guests arrive.',
    attachmentName: null,
    priceEstimate: 3200,
    status: 'Pending',
    createdAt: '2026-12-07 15:50',
    review: null
  }
];

// ============================================================================
// 2. SIMULATED POSTGRESQL ROW-LEVEL SECURITY (RLS) ENGINE & CONTEXT
// ============================================================================

const SahulatContext = createContext(null);

function executeRlsQuery({ table, actor, allUsers, allBookings }) {
  // Simulates actual Postgres RLS Policy Evaluation:
  // Policy 1 (providers_public_approved): SELECT on providers WHERE status = 'Approved' OR id = auth.uid() OR auth.role() = 'admin'
  // Policy 2 (bookings_role_isolation): SELECT on bookings WHERE customer_id = auth.uid() OR provider_id = auth.uid() OR auth.role() = 'admin'
  if (table === 'providers') {
    const providers = allUsers.filter((u) => u.role === 'provider');
    if (actor.role === 'admin') {
      return {
        rows: providers,
        policyApplied: 'admin_full_access_policy (USING true)',
        blockedCount: 0
      };
    }
    if (actor.role === 'provider') {
      const visible = providers.filter((p) => p.status === 'Approved' || p.id === actor.id);
      return {
        rows: visible,
        policyApplied: "providers_self_or_approved (USING status = 'Approved' OR id = auth.uid())",
        blockedCount: providers.length - visible.length
      };
    }
    // Customer role
    const visible = providers.filter((p) => p.status === 'Approved');
    return {
      rows: visible,
      policyApplied: "customers_only_approved_providers (USING status = 'Approved')",
      blockedCount: providers.length - visible.length
    };
  }

  if (table === 'bookings') {
    if (actor.role === 'admin') {
      return {
        rows: allBookings,
        policyApplied: 'admin_all_bookings_policy (USING true)',
        blockedCount: 0
      };
    }
    if (actor.role === 'provider') {
      const visible = allBookings.filter((b) => b.providerId === actor.id);
      return {
        rows: visible,
        policyApplied: 'provider_assigned_jobs_only (USING provider_id = auth.uid())',
        blockedCount: allBookings.length - visible.length
      };
    }
    // Customer role
    const visible = allBookings.filter((b) => b.customerId === actor.id);
    return {
      rows: visible,
      policyApplied: 'customer_own_bookings_only (USING customer_id = auth.uid())',
      blockedCount: allBookings.length - visible.length
    };
  }

  return { rows: [], policyApplied: 'default_deny', blockedCount: 0 };
}

// ============================================================================
// 3. REUSABLE UI COMPONENTS (TOASTS, TRACKER STEPPER, MODALS)
// ============================================================================

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-100 text-amber-900 border-amber-300',
    Accepted: 'bg-sky-100 text-sky-900 border-sky-300',
    'In Progress': 'bg-indigo-100 text-indigo-900 border-indigo-300',
    Completed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    Cancelled: 'bg-rose-100 text-rose-900 border-rose-300',
    Approved: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    Rejected: 'bg-rose-100 text-rose-900 border-rose-300'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[status] || 'bg-stone-100 text-stone-800 border-stone-300'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'Completed' || status === 'Approved'
            ? 'bg-emerald-600'
            : status === 'Pending'
            ? 'bg-amber-600 animate-pulse'
            : status === 'In Progress'
            ? 'bg-indigo-600 animate-ping'
            : status === 'Cancelled' || status === 'Rejected'
            ? 'bg-rose-600'
            : 'bg-sky-600'
        }`}
      />
      {status}
    </span>
  );
}

function BookingStepper({ status }) {
  if (status === 'Cancelled') {
    return (
      <div className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50/90 border border-rose-200 px-3 py-2 rounded-xl">
        <XCircle className="w-4 h-4 shrink-0" />
        <span>Booking was declined or cancelled.</span>
      </div>
    );
  }

  const steps = ['Pending', 'Accepted', 'In Progress', 'Completed'];
  const currentIdx = steps.indexOf(status);

  return (
    <div className="w-full py-2">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 right-0 top-3.5 h-0.5 bg-stone-200 -z-0" />
        <div
          className="absolute left-0 top-3.5 h-0.5 bg-emerald-700 transition-all duration-500 -z-0"
          style={{ width: `${(Math.max(0, currentIdx) / (steps.length - 1)) * 100}%` }}
        />
        {steps.map((step, idx) => {
          const isDone = idx <= currentIdx;
          const isCurrent = idx === currentIdx;
          return (
            <div key={step} className="flex flex-col items-center z-10">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 ${
                  isDone
                    ? 'bg-emerald-800 border-emerald-800 text-amber-50 shadow-sm'
                    : 'bg-[#FAF6EE] border-stone-300 text-stone-400'
                } ${isCurrent ? 'ring-4 ring-amber-400/40 scale-110' : ''}`}
              >
                {idx < currentIdx ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </div>
              <span
                className={`mt-1.5 text-[11px] font-semibold ${
                  isDone ? 'text-emerald-950' : 'text-stone-400'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 4. AUTH & ONBOARDING MODAL
// ============================================================================

function AuthModal({ isOpen, onClose }) {
  const { users, registerUser, switchUserById } = useContext(SahulatContext);
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [signupRole, setSignupRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+92 300 ');
  const [area, setArea] = useState(AREAS[0]);
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [selectedAreas, setSelectedAreas] = useState([AREAS[0], AREAS[1]]);
  const [priceMin, setPriceMin] = useState(1500);
  const [priceMax, setPriceMax] = useState(4000);
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const toggleArea = (a) => {
    setSelectedAreas((prev) =>
      prev.includes(a) ? (prev.length > 1 ? prev.filter((item) => item !== a) : prev) : [...prev, a]
    );
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please fill in your full name and email address.');
      return;
    }
    setError('');
    registerUser({
      name: name.trim(),
      role: signupRole,
      email: email.trim(),
      phone: phone.trim(),
      area,
      category,
      areas: selectedAreas,
      priceMin: Number(priceMin),
      priceMax: Number(priceMax),
      bio:
        bio.trim() ||
        `Certified ${category} specialist offering reliable doorstep service across ${selectedAreas.join(', ')}.`
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#FAF6EE] border border-amber-700/25 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header with subtle geometric motif */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 px-6 py-5 text-amber-50 flex items-center justify-between border-b border-amber-500/30">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold tracking-tight">Sahulat Identity & Onboarding</h3>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Supabase Auth + PostgreSQL Role-Based Access Control
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-amber-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="p-6">
          <div className="grid grid-cols-2 bg-stone-200/80 p-1 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 text-sm font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-emerald-900 text-amber-50 shadow-sm'
                  : 'text-stone-700 hover:text-emerald-950'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Quick Account Switch
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 text-sm font-semibold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'signup'
                  ? 'bg-emerald-900 text-amber-50 shadow-sm'
                  : 'text-stone-700 hover:text-emerald-950'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              New Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              <p className="text-xs text-stone-600 mb-2">
                Select any seeded account below to authenticate as that user and test Row-Level Security isolation:
              </p>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUserById(u.id);
                    onClose();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-white/80 hover:bg-emerald-50 border border-stone-200 hover:border-emerald-600/40 transition flex items-center justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900 group-hover:text-emerald-900">
                        {u.name}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold capitalize">
                        {u.role}
                      </span>
                      {u.role === 'provider' && <StatusBadge status={u.status} />}
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {u.email} • {u.role === 'provider' ? u.category : u.area}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-emerald-800 group-hover:translate-x-1 transition" />
                </button>
              ))}
            </div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                  Register As
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSignupRole('customer')}
                    className={`p-3 rounded-xl border text-left transition ${
                      signupRole === 'customer'
                        ? 'bg-emerald-900/10 border-emerald-800 text-emerald-950'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <div className="font-bold text-sm">Customer</div>
                    <div className="text-[11px] opacity-80">Instant booking access</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignupRole('provider')}
                    className={`p-3 rounded-xl border text-left transition ${
                      signupRole === 'provider'
                        ? 'bg-amber-600/15 border-amber-700 text-amber-950'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <div className="font-bold text-sm">Service Provider</div>
                    <div className="text-[11px] opacity-80">Starts as Pending review</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Usman Tariq"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="usman@sahulat.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                  />
                </div>
                {signupRole === 'customer' ? (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Home Area
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                    >
                      {AREAS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Primary Skill / Service
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {signupRole === 'provider' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Service Areas (Select one or more)
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {AREAS.map((a) => {
                        const active = selectedAreas.includes(a);
                        return (
                          <button
                            type="button"
                            key={a}
                            onClick={() => toggleArea(a)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                              active
                                ? 'bg-emerald-800 text-amber-50 border-emerald-800'
                                : 'bg-white text-stone-600 border-stone-300'
                            }`}
                          >
                            {a}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Min Rate (PKR)
                      </label>
                      <input
                        type="number"
                        min={500}
                        step={100}
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Max Rate (PKR)
                      </label>
                      <input
                        type="number"
                        min={1000}
                        step={100}
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Experience & Credentials
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Describe certifications, tools, and years of household service..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-900 to-emerald-800 hover:from-emerald-800 hover:to-emerald-700 text-amber-50 font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                {signupRole === 'provider'
                  ? 'Submit Provider Application (Status: Pending)'
                  : 'Create Customer Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. BOOKING CREATION MODAL & RATING MODAL
// ============================================================================

function BookingModal({ provider, onClose }) {
  const { createBooking, currentUser } = useContext(SahulatContext);
  const [date, setDate] = useState('2026-12-12');
  const [slot, setSlot] = useState('11:00 AM - 01:00 PM');
  const [area, setArea] = useState(provider?.areas?.[0] || AREAS[0]);
  const [notes, setNotes] = useState('');
  const [attachmentName, setAttachmentName] = useState('');

  if (!provider) return null;

  const slots = [
    '09:00 AM - 11:00 AM',
    '11:00 AM - 01:00 PM',
    '02:00 PM - 04:00 PM',
    '05:00 PM - 07:00 PM'
  ];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createBooking({
      provider,
      date,
      slot,
      area,
      notes: notes.trim() || `Standard ${provider.category} service request.`,
      attachmentName: attachmentName || null
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/60 backdrop-blur-sm p-4">
      <div className="bg-[#FAF6EE] border border-amber-700/30 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="bg-emerald-950 px-6 py-5 text-amber-50 flex items-center justify-between border-b border-amber-500/30">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-amber-400 font-bold">
              New Service Request
            </span>
            <h3 className="text-lg font-bold">{provider.name}</h3>
            <p className="text-xs text-emerald-200">
              {provider.category} • Est. PKR {provider.priceMin.toLocaleString()} –{' '}
              {provider.priceMax.toLocaleString()}
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Service Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-emerald-800 focus:outline-none"
              >
                {provider.areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Preferred Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-emerald-800 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Time Slot</label>
            <div className="grid grid-cols-2 gap-2">
              {slots.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setSlot(s)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition text-center ${
                    slot === s
                      ? 'bg-emerald-900 text-amber-50 border-emerald-900 shadow-sm'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Problem Details / Household Instructions
            </label>
            <textarea
              rows={3}
              required
              placeholder="Describe the issue, appliance model, or gate entry instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-emerald-800 focus:outline-none"
            />
          </div>

          {/* Storage Attachment Upload Preview */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Attach Photo or Document (Sahulat Storage Bucket)
            </label>
            <label className="flex items-center justify-between px-4 py-3 rounded-xl border-2 border-dashed border-amber-700/40 bg-amber-50/50 hover:bg-amber-50 cursor-pointer transition">
              <div className="flex items-center gap-2.5 text-xs text-stone-700">
                <Upload className="w-4 h-4 text-amber-700" />
                <span>
                  {attachmentName ? (
                    <strong className="text-emerald-900">{attachmentName}</strong>
                  ) : (
                    'Upload photo of appliance, bill, or prescription (optional)'
                  )}
                </span>
              </div>
              <span className="text-[11px] font-bold text-amber-800 bg-amber-200/70 px-2.5 py-1 rounded-lg">
                Browse
              </span>
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <div className="text-xs text-stone-500">
              Booking as <strong className="text-stone-800">{currentUser.name}</strong>
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-sm shadow-lg transition flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Confirm & Generate Tracking ID
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ReviewModal({ booking, onClose }) {
  const { submitReview } = useContext(SahulatContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!booking) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    submitReview(booking.id, rating, comment.trim() || 'Excellent and punctual service!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/60 backdrop-blur-sm p-4">
      <div className="bg-[#FAF6EE] border border-amber-700/30 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-emerald-950 px-6 py-4 text-amber-50 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">
              {booking.id}
            </span>
            <h3 className="text-base font-bold">Rate {booking.providerName}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex flex-col items-center py-2">
            <span className="text-xs font-semibold text-stone-600 mb-2">
              Tap stars to rate your experience
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-stone-300 fill-stone-100'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Your Review</label>
            <textarea
              rows={3}
              required
              placeholder="How was the specialist's punctuality, skill, and cleanliness?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-800"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-50 font-bold text-sm shadow-md transition"
          >
            Submit Verified Review
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 6. CUSTOMER DASHBOARD VIEW
// ============================================================================

function CustomerDashboard() {
  const { currentUser, users, bookings, lang } = useContext(SahulatContext);
  const t = TRANSLATIONS[lang];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingProvider, setBookingProvider] = useState(null);
  const [reviewBooking, setReviewBooking] = useState(null);

  // Enforce RLS query for Customer: ONLY Approved providers & ONLY Customer's own bookings
  const providerQuery = useMemo(
    () =>
      executeRlsQuery({
        table: 'providers',
        actor: currentUser,
        allUsers: users,
        allBookings: bookings
      }),
    [currentUser, users, bookings]
  );

  const bookingQuery = useMemo(
    () =>
      executeRlsQuery({
        table: 'bookings',
        actor: currentUser,
        allUsers: users,
        allBookings: bookings
      }),
    [currentUser, users, bookings]
  );

  const filteredProviders = useMemo(() => {
    return providerQuery.rows.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchArea = selectedArea === 'All' || p.areas.includes(selectedArea);
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.bio.toLowerCase().includes(q) ||
        p.areas.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchArea && matchSearch;
    });
  }, [providerQuery.rows, selectedCategory, selectedArea, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-amber-50 p-6 sm:p-8 shadow-xl border border-amber-500/25">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RLS Enforced • Only Admin-Verified Specialists Shown</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Assalam-o-Alaikum, {currentUser.name}
            </h1>
            <p className="text-emerald-100/90 text-sm mt-1.5 leading-relaxed">
              Book trusted Pakistani household technicians, tutors, and healthcare specialists with real-time job tracking and transparent PKR rates.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-2xl font-extrabold text-amber-300">{providerQuery.rows.length}</div>
              <div className="text-[11px] text-emerald-100">Verified Pros</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-2xl font-extrabold text-emerald-300">
                {bookingQuery.rows.length}
              </div>
              <div className="text-[11px] text-emerald-100">My Bookings</div>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-xs font-bold text-amber-200 truncate">{currentUser.area}</div>
              <div className="text-[11px] text-emerald-100 mt-1">Default Location</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills & Search Filters */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-600" />
            {t.browseServices}
          </h2>
          <span className="text-xs text-stone-500 font-mono bg-stone-200/70 px-2.5 py-1 rounded-lg">
            {providerQuery.blockedCount} unapproved provider(s) hidden by DB RLS
          </span>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
              selectedCategory === 'All'
                ? 'bg-emerald-900 text-amber-50 border-emerald-900 shadow-sm'
                : 'bg-white/80 text-stone-700 border-stone-200 hover:border-emerald-700'
            }`}
          >
            {t.allCategories}
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border flex items-center gap-2 ${
                  active
                    ? 'bg-emerald-900 text-amber-50 border-emerald-900 shadow-sm'
                    : 'bg-white/80 text-stone-700 border-stone-200 hover:border-emerald-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-amber-500" />
                <span>{lang === 'ur' ? cat.ur : cat.id}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Area Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/90 border border-stone-200 text-sm focus:outline-none focus:border-emerald-800 shadow-sm"
            />
          </div>
          <div className="relative">
            <MapPin className="w-4 h-4 text-amber-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/90 border border-stone-200 text-sm font-medium text-stone-800 focus:outline-none focus:border-emerald-800 shadow-sm"
            >
              <option value="All">{t.allAreas}</option>
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Approved Provider Cards Grid */}
        {filteredProviders.length === 0 ? (
          <div className="bg-white/70 border border-stone-200 rounded-3xl p-10 text-center text-stone-500">
            <Search className="w-8 h-8 mx-auto mb-2 text-stone-400" />
            <p className="font-semibold text-sm">{t.noResults}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProviders.map((prov) => (
              <div
                key={prov.id}
                className="group bg-white/85 backdrop-blur-md border border-amber-900/15 hover:border-emerald-700/50 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3" />
                        {t.verifiedBadge}
                      </span>
                      <h3 className="text-base font-extrabold text-stone-900 mt-1.5 group-hover:text-emerald-900 transition">
                        {lang === 'ur' && prov.urName ? prov.urName : prov.name}
                      </h3>
                      <p className="text-xs font-semibold text-amber-800">{prov.category}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span className="text-xs font-extrabold text-stone-900">{prov.rating}</span>
                      <span className="text-[10px] text-stone-500">({prov.completedJobs})</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed mb-3 line-clamp-2">
                    {prov.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {prov.areas.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1 text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md"
                      >
                        <MapPin className="w-2.5 h-2.5 text-amber-700" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">
                      Visit Range
                    </div>
                    <div className="text-sm font-extrabold text-emerald-950">
                      PKR {prov.priceMin.toLocaleString()} – {prov.priceMax.toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => setBookingProvider(prov)}
                    className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-50 text-xs font-bold shadow-md hover:shadow-lg transition flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-300" />
                    {t.bookNow}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Customer's My Bookings & Real-Time Tracker */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            {t.myBookings}
          </h2>
          <span className="text-xs text-emerald-800 font-semibold">
            Live Realtime Listener Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {bookingQuery.rows.map((bk) => (
            <div
              key={bk.id}
              className="bg-white/90 border border-stone-200/90 rounded-3xl p-5 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold bg-emerald-950 text-amber-300 px-2.5 py-1 rounded-lg">
                      {bk.id}
                    </span>
                    <StatusBadge status={bk.status} />
                  </div>
                  <h3 className="text-base font-bold text-stone-900 mt-2">
                    {bk.category} — {bk.providerName}
                  </h3>
                  <p className="text-xs text-stone-500 flex items-center gap-3 mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-700" /> {bk.area}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-700" /> {bk.date} ({bk.slot})
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-stone-400 font-semibold">Est. Fee</div>
                  <div className="text-sm font-extrabold text-emerald-950">
                    PKR {bk.priceEstimate.toLocaleString()}
                  </div>
                </div>
              </div>

              <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
                {bk.notes}
              </p>

              {bk.attachmentName && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                  <FileText className="w-3.5 h-3.5 text-amber-700" />
                  Attachment: {bk.attachmentName}
                </div>
              )}

              <BookingStepper status={bk.status} />

              {bk.status === 'Completed' && (
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  {bk.review ? (
                    <div className="text-xs text-stone-700 bg-emerald-50/80 border border-emerald-200 px-3 py-2 rounded-xl w-full">
                      <div className="flex items-center gap-1 font-bold text-emerald-900 mb-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        <span>Rated {bk.review.rating}/5</span>
                      </div>
                      <p className="italic text-stone-600">"{bk.review.comment}"</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReviewBooking(bk)}
                      className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5"
                    >
                      <Star className="w-3.5 h-3.5" />
                      {t.rateService}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <BookingModal provider={bookingProvider} onClose={() => setBookingProvider(null)} />
      <ReviewModal booking={reviewBooking} onClose={() => setReviewBooking(null)} />
    </div>
  );
}

// ============================================================================
// 7. SERVICE PROVIDER DASHBOARD VIEW
// ============================================================================

function ProviderDashboard() {
  const { currentUser, users, bookings, updateBookingStatus, updateProviderProfile, lang } =
    useContext(SahulatContext);
  const t = TRANSLATIONS[lang];

  const [editingProfile, setEditingProfile] = useState(false);
  const [category, setCategory] = useState(currentUser.category || CATEGORIES[0].id);
  const [areas, setAreas] = useState(currentUser.areas || [AREAS[0]]);
  const [priceMin, setPriceMin] = useState(currentUser.priceMin || 1500);
  const [priceMax, setPriceMax] = useState(currentUser.priceMax || 4000);
  const [bio, setBio] = useState(currentUser.bio || '');

  useEffect(() => {
    setCategory(currentUser.category || CATEGORIES[0].id);
    setAreas(currentUser.areas || [AREAS[0]]);
    setPriceMin(currentUser.priceMin || 1500);
    setPriceMax(currentUser.priceMax || 4000);
    setBio(currentUser.bio || '');
  }, [currentUser]);

  // RLS enforced query: Provider ONLY sees jobs assigned to their provider_id
  const myJobsQuery = useMemo(
    () =>
      executeRlsQuery({
        table: 'bookings',
        actor: currentUser,
        allUsers: users,
        allBookings: bookings
      }),
    [currentUser, users, bookings]
  );

  const toggleArea = (a) => {
    setAreas((prev) =>
      prev.includes(a) ? (prev.length > 1 ? prev.filter((item) => item !== a) : prev) : [...prev, a]
    );
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProviderProfile(currentUser.id, {
      category,
      areas,
      priceMin: Number(priceMin),
      priceMax: Number(priceMax),
      bio
    });
    setEditingProfile(false);
  };

  return (
    <div className="space-y-6">
      {/* Onboarding Status Banner */}
      <div
        className={`rounded-3xl p-6 border shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          currentUser.status === 'Approved'
            ? 'bg-gradient-to-r from-emerald-950 to-emerald-900 text-amber-50 border-emerald-700'
            : currentUser.status === 'Pending'
            ? 'bg-amber-50 border-amber-300 text-amber-950'
            : 'bg-rose-50 border-rose-300 text-rose-950'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <StatusBadge status={currentUser.status} />
            <span className="text-xs font-mono opacity-80">ID: {currentUser.id}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">{currentUser.name}</h1>
          <p className="text-xs sm:text-sm opacity-90 max-w-2xl">
            {currentUser.status === 'Approved'
              ? 'Your profile is live in the Sahulat marketplace. Customers in your covered areas can book you immediately.'
              : currentUser.status === 'Pending'
              ? 'Your onboarding application is awaiting Admin Supervisor verification. Database RLS hides your profile from customers until approved.'
              : 'Your application was rejected by Admin. Contact Sahulat support or update your credentials.'}
          </p>
        </div>

        <button
          onClick={() => setEditingProfile(!editingProfile)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${
            currentUser.status === 'Approved'
              ? 'bg-amber-500 hover:bg-amber-400 text-emerald-950'
              : 'bg-emerald-900 hover:bg-emerald-800 text-amber-50'
          }`}
        >
          {editingProfile ? 'Cancel Editing' : 'Edit Service Profile & Rates'}
        </button>
      </div>

      {/* Editable Provider Profile Card */}
      {editingProfile && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white/95 border border-amber-700/25 rounded-3xl p-6 shadow-lg space-y-4"
        >
          <h3 className="text-base font-extrabold text-emerald-950">{t.providerProfile}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Service Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Min Rate (PKR)</label>
              <input
                type="number"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Max Rate (PKR)</label>
              <input
                type="number"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Covered Areas</label>
            <div className="flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => toggleArea(a)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    areas.includes(a)
                      ? 'bg-emerald-900 text-amber-50 border-emerald-900'
                      : 'bg-white text-stone-600 border-stone-300'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Service Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-50 font-bold text-xs shadow-md"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Provider Jobs Queue */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-amber-600" />
            {t.myJobs} ({myJobsQuery.rows.length})
          </h2>
          <span className="text-xs font-mono text-stone-500 bg-stone-200/70 px-2.5 py-1 rounded-lg">
            RLS Policy: {myJobsQuery.blockedCount} other providers' jobs blocked
          </span>
        </div>

        {myJobsQuery.rows.length === 0 ? (
          <div className="bg-white/80 border border-stone-200 rounded-3xl p-10 text-center text-stone-500">
            <Briefcase className="w-8 h-8 mx-auto mb-2 text-stone-400" />
            <p className="font-semibold text-sm">No jobs assigned yet.</p>
            <p className="text-xs mt-1">
              Switch to Customer role (Ayesha Khan) and book {currentUser.name} to see live incoming requests!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {myJobsQuery.rows.map((job) => (
              <div
                key={job.id}
                className="bg-white/90 border border-stone-200 rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold bg-emerald-950 text-amber-300 px-2.5 py-1 rounded-lg">
                      {job.id}
                    </span>
                    <StatusBadge status={job.status} />
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-stone-900">
                      Customer: {job.customerName}
                    </h3>
                    <p className="text-xs text-stone-500 flex flex-wrap items-center gap-3 mt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-700" /> {job.area}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-700" /> {job.date} • {job.slot}
                      </span>
                    </p>
                  </div>

                  <p className="text-xs text-stone-700 bg-stone-50 p-3 rounded-xl border border-stone-100">
                    {job.notes}
                  </p>

                  {job.attachmentName && (
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                      <FileText className="w-3.5 h-3.5 text-amber-700" />
                      Client Attachment: {job.attachmentName}
                    </div>
                  )}
                </div>

                {/* Workflow Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-emerald-950">
                    Est. Payout: PKR {job.priceEstimate.toLocaleString()}
                  </div>

                  <div className="flex items-center gap-2">
                    {job.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => updateBookingStatus(job.id, 'Cancelled')}
                          className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition"
                        >
                          {t.rejectJob}
                        </button>
                        <button
                          onClick={() => updateBookingStatus(job.id, 'Accepted')}
                          className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-50 text-xs font-bold shadow-sm transition"
                        >
                          {t.acceptJob}
                        </button>
                      </>
                    )}

                    {job.status === 'Accepted' && (
                      <button
                        onClick={() => updateBookingStatus(job.id, 'In Progress')}
                        className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5" />
                        {t.startJob}
                      </button>
                    )}

                    {job.status === 'In Progress' && (
                      <button
                        onClick={() => updateBookingStatus(job.id, 'Completed')}
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t.completeJob}
                      </button>
                    )}

                    {job.status === 'Completed' && (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 8. ADMIN SUPERVISOR DASHBOARD VIEW
// ============================================================================

function AdminDashboard() {
  const { currentUser, users, bookings, updateProviderStatus, lang } = useContext(SahulatContext);
  const t = TRANSLATIONS[lang];

  const [ledgerFilter, setLedgerFilter] = useState('All');

  // RLS enforced query: Admin has full visibility
  const allProviders = useMemo(
    () =>
      executeRlsQuery({
        table: 'providers',
        actor: currentUser,
        allUsers: users,
        allBookings: bookings
      }).rows,
    [currentUser, users, bookings]
  );

  const allBookings = useMemo(
    () =>
      executeRlsQuery({
        table: 'bookings',
        actor: currentUser,
        allUsers: users,
        allBookings: bookings
      }).rows,
    [currentUser, users, bookings]
  );

  const pendingProviders = allProviders.filter((p) => p.status === 'Pending');

  // Analytics calculations
  const categoryStats = useMemo(() => {
    const counts = {};
    CATEGORIES.forEach((c) => (counts[c.id] = 0));
    allBookings.forEach((b) => {
      counts[b.category] = (counts[b.category] || 0) + 1;
    });
    const max = Math.max(1, ...Object.values(counts));
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / max) * 100)
    }));
  }, [allBookings]);

  const areaStats = useMemo(() => {
    const counts = {};
    AREAS.forEach((a) => (counts[a] = 0));
    allBookings.forEach((b) => {
      counts[b.area] = (counts[b.area] || 0) + 1;
    });
    const max = Math.max(1, ...Object.values(counts));
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / max) * 100)
    }));
  }, [allBookings]);

  const filteredLedger =
    ledgerFilter === 'All' ? allBookings : allBookings.filter((b) => b.status === ledgerFilter);

  return (
    <div className="space-y-8">
      {/* Admin KPI Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/90 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Total Bookings</div>
          <div className="text-3xl font-extrabold text-emerald-950 mt-1">{allBookings.length}</div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">Across Karachi & Lahore</div>
        </div>
        <div className="bg-white/90 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Pending Providers</div>
          <div className="text-3xl font-extrabold text-amber-600 mt-1">
            {pendingProviders.length}
          </div>
          <div className="text-xs text-stone-500 mt-1">Awaiting KYC approval</div>
        </div>
        <div className="bg-white/90 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Active Providers</div>
          <div className="text-3xl font-extrabold text-emerald-800 mt-1">
            {allProviders.filter((p) => p.status === 'Approved').length}
          </div>
          <div className="text-xs text-stone-500 mt-1">Visible to Customers</div>
        </div>
        <div className="bg-white/90 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Gross Booking Value</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-1">
            PKR {allBookings.reduce((sum, b) => sum + b.priceEstimate, 0).toLocaleString()}
          </div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">Synthetic Ledger Total</div>
        </div>
      </div>

      {/* Provider Approval Queue */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-600" />
            {t.approvalQueue} ({allProviders.length} Total Specialists)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allProviders.map((prov) => (
            <div
              key={prov.id}
              className={`rounded-3xl p-5 border transition flex flex-col justify-between gap-4 ${
                prov.status === 'Pending'
                  ? 'bg-amber-50/90 border-amber-400 shadow-md'
                  : 'bg-white/85 border-stone-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-stone-900">{prov.name}</h3>
                    <p className="text-xs font-semibold text-amber-800">
                      {prov.category} • PKR {prov.priceMin.toLocaleString()} –{' '}
                      {prov.priceMax.toLocaleString()}
                    </p>
                  </div>
                  <StatusBadge status={prov.status} />
                </div>

                <p className="text-xs text-stone-600 mt-2">{prov.bio}</p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {prov.areas.map((a) => (
                    <span
                      key={a}
                      className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200/70 flex items-center justify-between">
                <span className="text-[11px] font-mono text-stone-500">{prov.phone}</span>
                <div className="flex items-center gap-2">
                  {prov.status !== 'Rejected' && (
                    <button
                      onClick={() => updateProviderStatus(prov.id, 'Rejected')}
                      className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold transition"
                    >
                      {t.rejectProvider}
                    </button>
                  )}
                  {prov.status !== 'Approved' && (
                    <button
                      onClick={() => updateProviderStatus(prov.id, 'Approved')}
                      className="px-4 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-50 text-xs font-bold shadow-sm transition"
                    >
                      {t.approveProvider}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Analytics Charts (Category & Area Breakdowns) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/90 border border-stone-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-amber-600" />
            Bookings by Service Category
          </h3>
          <div className="space-y-3">
            {categoryStats.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                  <span>{item.name}</span>
                  <span>{item.count} bookings</span>
                </div>
                <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-800 to-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/90 border border-stone-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-emerald-950 flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-amber-600" />
            Bookings by Neighbourhood / Area
          </h3>
          <div className="space-y-3">
            {areaStats.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                  <span>{item.name}</span>
                  <span>{item.count} bookings</span>
                </div>
                <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-600 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Bookings Ledger */}
      <section className="bg-white/90 border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-emerald-950">{t.masterLedger}</h2>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setLedgerFilter(st)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  ledgerFilter === st
                    ? 'bg-emerald-900 text-amber-50'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500">
                <th className="py-3 px-3">Tracking ID</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Provider</th>
                <th className="py-3 px-3">Category & Area</th>
                <th className="py-3 px-3">Slot</th>
                <th className="py-3 px-3">Est. Fee</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredLedger.map((b) => (
                <tr key={b.id} className="hover:bg-stone-50/80">
                  <td className="py-3 px-3 font-mono font-bold text-emerald-950">{b.id}</td>
                  <td className="py-3 px-3 font-semibold text-stone-800">{b.customerName}</td>
                  <td className="py-3 px-3 font-semibold text-stone-800">{b.providerName}</td>
                  <td className="py-3 px-3 text-stone-600">
                    {b.category} • <span className="text-amber-800 font-medium">{b.area}</span>
                  </td>
                  <td className="py-3 px-3 text-stone-600">
                    {b.date} ({b.slot})
                  </td>
                  <td className="py-3 px-3 font-bold text-stone-900">
                    PKR {b.priceEstimate.toLocaleString()}
                  </td>
                  <td className="py-3 px-3">
                    <StatusBadge status={b.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 9. DATABASE SECURITY & RLS INSPECTOR VIEW
// ============================================================================

function RlsSecurityInspector() {
  const { currentUser, users, bookings, lang } = useContext(SahulatContext);
  const t = TRANSLATIONS[lang];

  const [testTable, setTestTable] = useState('bookings');
  const [simulatedActorId, setSimulatedActorId] = useState(currentUser.id);
  const [attackTargetId, setAttackTargetId] = useState('SH-2026-0003');

  useEffect(() => {
    setSimulatedActorId(currentUser.id);
  }, [currentUser]);

  const simulatedActor = users.find((u) => u.id === simulatedActorId) || currentUser;

  const queryResult = useMemo(
    () =>
      executeRlsQuery({
        table: testTable,
        actor: simulatedActor,
        allUsers: users,
        allBookings: bookings
      }),
    [testTable, simulatedActor, users, bookings]
  );

  // Check if direct ID lookup is permitted under RLS
  const directAccessResult = useMemo(() => {
    if (testTable === 'bookings') {
      const target = bookings.find((b) => b.id === attackTargetId);
      if (!target) return { allowed: false, reason: 'Record does not exist.' };
      const permitted = queryResult.rows.some((r) => r.id === target.id);
      return {
        allowed: permitted,
        target,
        reason: permitted
          ? `ACCESS GRANTED: auth.uid() (${simulatedActor.id}) matches policy (${queryResult.policyApplied}).`
          : `403 RLS VIOLATION BLOCKED: PostgreSQL Row-Level Security dropped row ${target.id} because actor '${simulatedActor.name}' (${simulatedActor.role}) fails policy '${queryResult.policyApplied}'.`
      };
    } else {
      const target = users.find((u) => u.id === attackTargetId && u.role === 'provider');
      if (!target) return { allowed: false, reason: 'Provider record not found.' };
      const permitted = queryResult.rows.some((r) => r.id === target.id);
      return {
        allowed: permitted,
        target,
        reason: permitted
          ? `ACCESS GRANTED: Provider ${target.name} (${target.status}) satisfies policy.`
          : `403 RLS VIOLATION BLOCKED: Unapproved provider '${target.name}' (status: ${target.status}) is stripped at Postgres layer for role '${simulatedActor.role}'.`
      };
    }
  }, [testTable, attackTargetId, bookings, users, queryResult, simulatedActor]);

  const sqlPolicies = `-- 1. Enable Row Level Security on Core Tables
ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- 2. Provider Visibility Policy: Customers only see Admin-approved providers
CREATE POLICY "customers_only_approved_providers"
ON public.providers FOR SELECT
USING (
  status = 'Approved'
  OR id = auth.uid()
  OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);

-- 3. Booking Isolation Policy: Strict ownership across Customer, Provider, Admin
CREATE POLICY "bookings_strict_role_isolation"
ON public.bookings FOR SELECT
USING (
  customer_id = auth.uid()
  OR provider_id = auth.uid()
  OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'
);

-- 4. Guarded Status Transition Policy
CREATE POLICY "providers_update_assigned_jobs"
ON public.bookings FOR UPDATE
USING (provider_id = auth.uid())
WITH CHECK (status IN ('Accepted', 'In Progress', 'Completed', 'Cancelled'));`;

  return (
    <div className="space-y-6">
      <div className="bg-emerald-950 text-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl">
        <div className="flex items-center gap-2.5 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Database className="w-4 h-4" />
          <span>Zero-Trust Database Architecture</span>
        </div>
        <h1 className="text-2xl font-extrabold">{t.rlsTitle}</h1>
        <p className="text-sm text-emerald-100/90 mt-1 max-w-3xl">{t.rlsSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live SQL RLS Policy Code */}
        <div className="lg:col-span-6 bg-[#14221C] text-emerald-100 rounded-3xl p-5 border border-emerald-800 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-800/80">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Terminal className="w-4 h-4" />
                <span>supabase/migrations/20261206_sahulat_rls.sql</span>
              </div>
              <span className="text-[11px] bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded">
                PostgreSQL 16
              </span>
            </div>
            <pre className="text-[11px] sm:text-xs font-mono leading-relaxed overflow-x-auto text-emerald-200/95">
              {sqlPolicies}
            </pre>
          </div>
          <div className="mt-4 pt-3 border-t border-emerald-800/80 text-[11px] text-amber-200/90 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 shrink-0 text-amber-400" />
            <span>
              Anon public key is used in client; service_role key is strictly server-side only.
            </span>
          </div>
        </div>

        {/* Right: Interactive RLS Query & Cross-Role Attack Simulator */}
        <div className="lg:col-span-6 bg-white/95 border border-stone-200 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-emerald-950 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              Live RLS Policy Query Simulator
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                1. Execute Query As JWT User
              </label>
              <select
                value={simulatedActorId}
                onChange={(e) => setSimulatedActorId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs font-semibold"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                2. Target Postgres Table
              </label>
              <select
                value={testTable}
                onChange={(e) => {
                  const tbl = e.target.value;
                  setTestTable(tbl);
                  setAttackTargetId(tbl === 'bookings' ? 'SH-2026-0003' : 'prov-06');
                }}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs font-semibold"
              >
                <option value="bookings">public.bookings</option>
                <option value="providers">public.providers</option>
              </select>
            </div>
          </div>

          {/* Simulated SQL Console Output */}
          <div className="bg-stone-900 text-stone-100 rounded-2xl p-4 font-mono text-xs space-y-2">
            <div className="text-amber-300">
              &gt; SELECT * FROM public.{testTable}; -- auth.uid() = '{simulatedActor.id}'
            </div>
            <div className="text-emerald-400">
              ✓ Active Policy: {queryResult.policyApplied}
            </div>
            <div className="text-stone-300">
              ✓ Rows Returned: <strong>{queryResult.rows.length}</strong> | Rows Filtered Out by DB:{' '}
              <strong className="text-rose-400">{queryResult.blockedCount}</strong>
            </div>
          </div>

          {/* Direct ID Cross-Tenant Spoof Test */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
            <div className="text-xs font-extrabold text-amber-950">
              3. Test Unauthorized Direct-ID Fetch (Simulated API Spoof)
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={attackTargetId}
                onChange={(e) => setAttackTargetId(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-amber-300 text-xs font-mono"
              >
                {testTable === 'bookings'
                  ? bookings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.id} (Customer: {b.customerName} → Provider: {b.providerName})
                      </option>
                    ))
                  : users
                      .filter((u) => u.role === 'provider')
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.id} — {p.name} [Status: {p.status}]
                        </option>
                      ))}
              </select>
            </div>

            <div
              className={`p-3 rounded-xl border text-xs font-medium flex items-start gap-2 ${
                directAccessResult.allowed
                  ? 'bg-emerald-100/80 border-emerald-300 text-emerald-950'
                  : 'bg-rose-100/90 border-rose-300 text-rose-950'
              }`}
            >
              {directAccessResult.allowed ? (
                <Unlock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <Lock className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              )}
              <span>{directAccessResult.reason}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. MAIN APPLICATION SHELL (NAVBAR, TOAST NOTIFICATIONS, ROLE ROUTING)
// ============================================================================

export default function App() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [currentUserId, setCurrentUserId] = useState('cust-01');
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'rls'
  const [lang, setLang] = useState('en');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || users[0],
    [users, currentUserId]
  );

  const t = TRANSLATIONS[lang];

  const pushToast = (title, message, tone = 'emerald') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [{ id, title, message, tone }, ...prev.slice(0, 3)]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 5200);
  };

  // Switch between Demo Role presets (Customer, Provider, Admin) or specific user
  const switchDemoRole = (role) => {
    setActiveTab('dashboard');
    if (role === 'customer') {
      const cust = users.find((u) => u.id === 'cust-01') || users.find((u) => u.role === 'customer');
      setCurrentUserId(cust.id);
      pushToast('Switched to Customer Role', `Logged in as ${cust.name}`, 'emerald');
    } else if (role === 'provider') {
      const prov = users.find((u) => u.id === 'prov-01') || users.find((u) => u.role === 'provider');
      setCurrentUserId(prov.id);
      pushToast('Switched to Service Provider Role', `Logged in as ${prov.name}`, 'amber');
    } else if (role === 'admin') {
      const adm = users.find((u) => u.role === 'admin');
      setCurrentUserId(adm.id);
      pushToast('Switched to Admin Supervisor', `Full platform governance active`, 'emerald');
    }
  };

  const switchUserById = (id) => {
    const target = users.find((u) => u.id === id);
    if (target) {
      setCurrentUserId(target.id);
      setActiveTab('dashboard');
      pushToast('Authenticated', `Active session: ${target.name} (${target.role})`, 'emerald');
    }
  };

  const registerUser = (payload) => {
    const newId = `${payload.role === 'provider' ? 'prov' : 'cust'}-${String(
      users.length + 1
    ).padStart(2, '0')}`;
    const newUser = {
      id: newId,
      ...payload,
      status: payload.role === 'provider' ? 'Pending' : 'Active',
      rating: 5.0,
      completedJobs: 0
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newId);
    setActiveTab('dashboard');
    if (payload.role === 'provider') {
      pushToast(
        'Provider Application Submitted',
        'Status is Pending. Switch to Admin role to approve this profile!',
        'amber'
      );
    } else {
      pushToast('Welcome to Sahulat!', `Account created for ${newUser.name}`, 'emerald');
    }
  };

  const createBooking = ({ provider, date, slot, area, notes, attachmentName }) => {
    const nextNum = bookings.length + 1;
    const trackingId = `SH-2026-${String(nextNum).padStart(4, '0')}`;
    const avgPrice = Math.round((provider.priceMin + provider.priceMax) / 2);

    const newBooking = {
      id: trackingId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      providerId: provider.id,
      providerName: provider.name,
      category: provider.category,
      area,
      date,
      slot,
      notes,
      attachmentName,
      priceEstimate: avgPrice,
      status: 'Pending',
      createdAt: '2026-12-07 Just now',
      review: null
    };

    setBookings((prev) => [newBooking, ...prev]);

    // Real-time notification simulation for both Customer and Provider
    pushToast(
      `Booking Created • ${trackingId}`,
      `Realtime alert dispatched to ${provider.name} for ${date} (${slot}).`,
      'emerald'
    );
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    let updatedBooking = null;
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          updatedBooking = { ...b, status: newStatus };
          return updatedBooking;
        }
        return b;
      })
    );

    if (newStatus === 'Completed' && updatedBooking) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === updatedBooking.providerId
            ? { ...u, completedJobs: (u.completedJobs || 0) + 1 }
            : u
        )
      );
    }

    pushToast(
      `Realtime Status Update • ${bookingId}`,
      `Job marked as "${newStatus}". Customer dashboard synced live!`,
      newStatus === 'Cancelled' ? 'rose' : 'emerald'
    );
  };

  const submitReview = (bookingId, rating, comment) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, review: { rating, comment } } : b))
    );
    pushToast('Review Published', `Thank you! ${rating}-star rating recorded.`, 'amber');
  };

  const updateProviderStatus = (providerId, status) => {
    const target = users.find((u) => u.id === providerId);
    setUsers((prev) => prev.map((u) => (u.id === providerId ? { ...u, status } : u)));
    pushToast(
      `Provider ${status}`,
      `${target?.name} is now ${status}. Customer RLS query updated automatically.`,
      status === 'Approved' ? 'emerald' : 'rose'
    );
  };

  const updateProviderProfile = (providerId, updates) => {
    setUsers((prev) => prev.map((u) => (u.id === providerId ? { ...u, ...updates } : u)));
    pushToast('Profile Updated', 'Your service areas and PKR rates are saved.', 'emerald');
  };

  const contextValue = {
    users,
    bookings,
    currentUser,
    lang,
    switchUserById,
    registerUser,
    createBooking,
    updateBookingStatus,
    submitReview,
    updateProviderStatus,
    updateProviderProfile
  };

  return (
    <SahulatContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F6EFE2] text-stone-900 font-sans selection:bg-emerald-800 selection:text-amber-100">
        {/* Subtle Decorative Top Border (Pakistani Truck-Art / Brass Craft Accent) */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-900 via-amber-500 to-emerald-900" />

        {/* Sticky Glassmorphic Navigation Bar */}
        <header className="sticky top-0 z-40 bg-[#FAF6EE]/90 backdrop-blur-lg border-b border-amber-900/15 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            {/* Brand Identity */}
            <div
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-950 to-emerald-800 flex items-center justify-center text-amber-400 font-extrabold text-xl shadow-md border border-amber-500/30 group-hover:scale-105 transition">
                س
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight text-emerald-950">
                    {t.appName}
                  </span>
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300/60">
                    {lang === 'en' ? 'سہولت' : 'Sahulat'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 font-medium hidden sm:block">
                  {t.tagline}
                </p>
              </div>
            </div>

            {/* Instant Demo Role Switcher */}
            <div className="flex items-center bg-stone-200/80 p-1 rounded-2xl border border-stone-300/60">
              <button
                onClick={() => switchDemoRole('customer')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'customer' && activeTab === 'dashboard'
                    ? 'bg-emerald-900 text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-emerald-950'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleCustomer}</span>
              </button>
              <button
                onClick={() => switchDemoRole('provider')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'provider' && activeTab === 'dashboard'
                    ? 'bg-emerald-900 text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-emerald-950'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleProvider}</span>
              </button>
              <button
                onClick={() => switchDemoRole('admin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'admin' && activeTab === 'dashboard'
                    ? 'bg-emerald-900 text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-emerald-950'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleAdmin}</span>
              </button>
            </div>

            {/* Right Controls: RLS Security Inspector, Urdu/English Toggle, Auth Modal */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab(activeTab === 'rls' ? 'dashboard' : 'rls')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                  activeTab === 'rls'
                    ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                    : 'bg-white/90 text-emerald-950 border-stone-300 hover:border-emerald-800'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t.rlsInspector}</span>
              </button>

              <button
                onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
                className="px-3 py-2 rounded-xl bg-white/90 hover:bg-amber-50 text-stone-800 border border-stone-300 text-xs font-bold transition flex items-center gap-1.5"
                title="Switch English / اردو"
              >
                <Globe className="w-3.5 h-3.5 text-amber-700" />
                <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
              </button>

              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-100 text-xs font-bold shadow-sm transition flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">{currentUser.name.split(' ')[0]}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Live Realtime Notification Toasts */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto bg-emerald-950/95 backdrop-blur-md text-amber-50 border border-amber-500/40 rounded-2xl p-4 shadow-2xl flex items-start gap-3 animate-in slide-in-from-right-5 duration-300"
            >
              <Bell className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-bounce" />
              <div className="flex-1">
                <div className="text-xs font-extrabold text-amber-300">{toast.title}</div>
                <div className="text-xs text-emerald-100 mt-0.5">{toast.message}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Workspace Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {activeTab === 'rls' ? (
            <RlsSecurityInspector />
          ) : currentUser.role === 'customer' ? (
            <CustomerDashboard />
          ) : currentUser.role === 'provider' ? (
            <ProviderDashboard />
          ) : (
            <AdminDashboard />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-amber-900/15 bg-[#FAF6EE]/80 mt-12 py-6 px-4 text-center text-xs text-stone-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-semibold text-emerald-950">
              Sahulat Super-App (سہولت) • Karachi & Lahore Household Services Platform
            </span>
            <span>
              PostgreSQL Row-Level Security • Realtime Booking Ledger • Bilingual UI
            </span>
          </div>
        </footer>

        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </div>
    </SahulatContext.Provider>
  );
}
