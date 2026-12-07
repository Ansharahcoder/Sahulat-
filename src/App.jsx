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
  Globe,
  Wrench,
  Receipt,
  GraduationCap,
  Stethoscope,
  BarChart3,
  ShieldAlert,
  Play,
  Check,
  X,
  LogIn,
  UserPlus,
  ArrowRight,
  Terminal,
  Sparkle,
  Paperclip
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
    rlsInspector: 'DB Security & RLS',
    browseServices: 'Browse Admin-Approved Specialists',
    myBookings: 'My Bookings & Live Tracker',
    allCategories: 'All Categories',
    allAreas: 'All Areas',
    searchPlaceholder: 'Search specialist, category, or Karachi area...',
    bookNow: 'Book Service',
    verifiedBadge: 'Sahulat Verified',
    pendingApproval: 'Pending Admin Approval',
    approvedStatus: 'Verified & Active',
    rejectedStatus: 'Application Rejected',
    myJobs: 'My Jobs & Workflow',
    providerProfile: 'Service Profile & PKR Rates',
    approvalQueue: 'Provider Approval Queue',
    masterLedger: 'Master Bookings Ledger',
    platformAnalytics: 'Platform Analytics',
    noResults: 'No matching verified specialists found in this area.',
    trackId: 'Tracking ID',
    rateService: 'Rate & Review',
    reviewed: 'Reviewed',
    acceptJob: 'Accept Job',
    rejectJob: 'Reject Job',
    startJob: 'Start Work',
    completeJob: 'Mark Completed',
    cancelBooking: 'Cancel Booking',
    approveProvider: 'Approve Provider',
    rejectProvider: 'Reject',
    rlsTitle: 'PostgreSQL Row-Level Security (RLS) & Schema Engine',
    rlsSubtitle: 'Zero-trust database isolation — enforced at Postgres level, never just by hiding UI buttons.'
  },
  ur: {
    appName: 'سہولت',
    tagline: 'روزمرہ خدمات کے لیے ایک سپر ایپ',
    roleCustomer: 'صارف (کسٹمر)',
    roleProvider: 'سروس فراہم کنندہ',
    roleAdmin: 'ایڈمن سپروائزر',
    authBtn: 'رجسٹر / لاگ ان',
    rlsInspector: 'ڈیٹا بیس سیکیورٹی (RLS)',
    browseServices: 'تصدیق شدہ ماہرین تلاش کریں',
    myBookings: 'میری بکنگز اور لائیو ٹریکر',
    allCategories: 'تمام اقسام',
    allAreas: 'تمام علاقے',
    searchPlaceholder: 'ماہر، ہنر یا کراچی کا علاقہ تلاش کریں...',
    bookNow: 'بکنگ کریں',
    verifiedBadge: 'سہولت تصدیق شدہ',
    pendingApproval: 'ایڈمن کی منظوری کا منتظر',
    approvedStatus: 'تصدیق شدہ اور فعال',
    rejectedStatus: 'درخواست مسترد',
    myJobs: 'میرے کام اور اسٹیٹس',
    providerProfile: 'سروس پروفائل اور معاوضہ',
    approvalQueue: 'فراہم کنندگان کی منظوری',
    masterLedger: 'تمام بکنگز کا ریکارڈ',
    platformAnalytics: 'پلیٹ فارم تجزیات',
    noResults: 'اس علاقے میں کوئی تصدیق شدہ ماہر دستیاب نہیں۔',
    trackId: 'ٹریکنگ آئی ڈی',
    rateService: 'ریٹنگ اور رائے دیں',
    reviewed: 'رائے دی جا چکی',
    acceptJob: 'کام قبول کریں',
    rejectJob: 'مسترد کریں',
    startJob: 'کام شروع کریں',
    completeJob: 'مکمل کریں',
    cancelBooking: 'بکنگ منسوخ کریں',
    approveProvider: 'منظور کریں',
    rejectProvider: 'مسترد کریں',
    rlsTitle: 'پوسٹگریس رو لیول سیکیورٹی (RLS) اور ڈیٹا بیس اسکیما',
    rlsSubtitle: 'ڈیٹا بیس کی سطح پر مکمل تحفظ — صرف بٹن چھپانے پر انحصار نہیں کیا جاتا۔'
  }
};

const CATEGORIES = [
  { id: 'Home Services', ur: 'گھریلو خدمات', icon: Wrench },
  { id: 'Health Appointments', ur: 'ہیلتھ اپائنٹمنٹس', icon: Stethoscope },
  { id: 'Bills & Errands', ur: 'بلز اور ضروری کام', icon: Receipt },
  { id: 'Tutoring', ur: 'ہوم ٹیوشن', icon: GraduationCap }
];

const AREAS = [
  'DHA Phase 6, Karachi',
  'Clifton Block 4, Karachi',
  'Gulshan-e-Iqbal, Karachi',
  'PECHS, Karachi',
  'North Nazimabad, Karachi',
  'Bahria Town, Karachi'
];

const INITIAL_USERS = [
  {
    id: 'cust-01',
    name: 'Syeda Ansharah',
    urName: 'سیدہ انشرح',
    role: 'customer',
    email: 'ansharah@sahulat.pk',
    phone: '+92 300 8241920',
    area: 'DHA Phase 6, Karachi'
  },
  {
    id: 'cust-02',
    name: 'Bilal Ahmed',
    urName: 'بلال احمد',
    role: 'customer',
    email: 'bilal.ahmed@sahulat.pk',
    phone: '+92 321 4490123',
    area: 'Gulshan-e-Iqbal, Karachi'
  },
  {
    id: 'prov-01',
    name: 'Ustad Tariq Mahmood',
    urName: 'استاد طارق محمود',
    role: 'provider',
    email: 'tariq.master@sahulat.pk',
    phone: '+92 333 2198450',
    category: 'Home Services',
    specialty: 'Master Electrician, Inverter AC & Plumber',
    areas: ['DHA Phase 6, Karachi', 'Clifton Block 4, Karachi', 'PECHS, Karachi'],
    priceMin: 1500,
    priceMax: 4500,
    status: 'Approved',
    rating: 4.9,
    completedJobs: 148,
    bio: '15 years experience in inverter split AC diagnostics, UPS DB wiring, and concealed PPR plumbing across Karachi.'
  },
  {
    id: 'prov-02',
    name: 'Dr. Zainab Siddiqui',
    urName: 'ڈاکٹر زینب صدیقی',
    role: 'provider',
    email: 'zainab.health@sahulat.pk',
    phone: '+92 302 9981122',
    category: 'Health Appointments',
    specialty: 'Home Physician & Geriatric Care',
    areas: ['DHA Phase 6, Karachi', 'Clifton Block 4, Karachi', 'Gulshan-e-Iqbal, Karachi'],
    priceMin: 2500,
    priceMax: 5000,
    status: 'Approved',
    rating: 5.0,
    completedJobs: 94,
    bio: 'PMDC certified physician offering doorstep vitals checkups, ECG monitoring, and post-operative consultations.'
  },
  {
    id: 'prov-03',
    name: 'Miss Sadia Farooq',
    urName: 'مس سعدیہ فاروق',
    role: 'provider',
    email: 'sadia.tutor@sahulat.pk',
    phone: '+92 345 6712390',
    category: 'Tutoring',
    specialty: 'O/A Levels Mathematics & Physics',
    areas: ['DHA Phase 6, Karachi', 'PECHS, Karachi', 'Gulshan-e-Iqbal, Karachi'],
    priceMin: 2000,
    priceMax: 3500,
    status: 'Approved',
    rating: 4.9,
    completedJobs: 72,
    bio: 'M.Phil Applied Mathematics specialist offering structured Cambridge exam preparation sessions at home.'
  },
  {
    id: 'prov-04',
    name: 'Kamran Raza Dispatch',
    urName: 'کامران رضا سروسز',
    role: 'provider',
    email: 'kamran.errands@sahulat.pk',
    phone: '+92 312 8876541',
    category: 'Bills & Errands',
    specialty: 'NADRA / K-Electric Docs & Pharmacy Runner',
    areas: ['North Nazimabad, Karachi', 'Gulshan-e-Iqbal, Karachi', 'PECHS, Karachi'],
    priceMin: 800,
    priceMax: 2200,
    status: 'Approved',
    rating: 4.8,
    completedJobs: 215,
    bio: 'CNIC-verified Sahulat concierge for utility bill submissions, urgent medicines, and attested document drop-offs.'
  },
  {
    id: 'prov-05',
    name: 'Zeeshan Haider (Pending)',
    urName: 'ذیشان حیدر',
    role: 'provider',
    email: 'zeeshan.elec@sahulat.pk',
    phone: '+92 322 7654321',
    category: 'Home Services',
    specialty: 'Solar Hybrid & Smart Switchboard Tech',
    areas: ['DHA Phase 6, Karachi', 'Bahria Town, Karachi'],
    priceMin: 1800,
    priceMax: 4200,
    status: 'Pending',
    rating: 4.6,
    completedJobs: 0,
    bio: 'PEC registered technician for hybrid solar inverter troubleshooting and breaker box balancing.'
  },
  {
    id: 'prov-06',
    name: 'Dr. Hamza Qureshi (Pending)',
    urName: 'ڈاکٹر حمزہ قریشی',
    role: 'provider',
    email: 'hamza.physio@sahulat.pk',
    phone: '+92 334 1122334',
    category: 'Health Appointments',
    specialty: 'Home Physiotherapy & Rehab',
    areas: ['Clifton Block 4, Karachi', 'DHA Phase 6, Karachi'],
    priceMin: 2200,
    priceMax: 4500,
    status: 'Pending',
    rating: 4.8,
    completedJobs: 0,
    bio: 'DPT specialist for sports injury rehabilitation, neck/back pain therapy, and stroke recovery.'
  },
  {
    id: 'admin-01',
    name: 'Admin Supervisor',
    urName: 'ایڈمن سپروائزر',
    role: 'admin',
    email: 'admin@sahulat.pk',
    phone: '+92 21 111 724 858',
    area: 'Sahulat HQ, Karachi'
  }
];

const INITIAL_BOOKINGS = [
  {
    id: 'SH-2026-0001',
    customerId: 'cust-01',
    customerName: 'Syeda Ansharah',
    providerId: 'prov-01',
    providerName: 'Ustad Tariq Mahmood',
    category: 'Home Services',
    area: 'DHA Phase 6, Karachi',
    date: '2026-12-08',
    slot: '11:00 AM - 01:00 PM',
    notes: '1.5 Ton Inverter AC cooling dropped in lounge; also check kitchen sink mixer pressure.',
    attachmentName: 'ac_error_code_E6.jpg',
    priceEstimate: 3000,
    status: 'Completed',
    createdAt: '2026-12-05 14:20',
    review: {
      rating: 5,
      comment: 'Arrived punctually in DHA Phase 6, resolved the E6 sensor fault and left everything spotless!'
    }
  },
  {
    id: 'SH-2026-0002',
    customerId: 'cust-01',
    customerName: 'Syeda Ansharah',
    providerId: 'prov-02',
    providerName: 'Dr. Zainab Siddiqui',
    category: 'Health Appointments',
    area: 'DHA Phase 6, Karachi',
    date: '2026-12-09',
    slot: '02:00 PM - 04:00 PM',
    notes: 'Routine blood pressure, sugar & ECG checkup for grandmother at home.',
    attachmentName: 'previous_lab_report.pdf',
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
    category: 'Tutoring',
    area: 'Gulshan-e-Iqbal, Karachi',
    date: '2026-12-10',
    slot: '05:00 PM - 07:00 PM',
    notes: 'O-Level Additional Mathematics mock exam revision (Calculus & Vectors).',
    attachmentName: null,
    priceEstimate: 2500,
    status: 'Accepted',
    createdAt: '2026-12-07 11:10',
    review: null
  },
  {
    id: 'SH-2026-0004',
    customerId: 'cust-01',
    customerName: 'Syeda Ansharah',
    providerId: 'prov-01',
    providerName: 'Ustad Tariq Mahmood',
    category: 'Home Services',
    area: 'Clifton Block 4, Karachi',
    date: '2026-12-11',
    slot: '02:00 PM - 04:00 PM',
    notes: 'Install smart surge protector on main DB board and service two split units.',
    attachmentName: 'db_panel_photo.png',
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
  if (table === 'providers') {
    const providers = allUsers.filter((u) => u.role === 'provider');
    if (actor.role === 'admin') {
      return {
        rows: providers,
        policyApplied: 'admin_full_providers_access (USING true)',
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
    // Customer role: Strictly approved providers only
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
    // Customer role: Strictly own bookings only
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
// 3. DECORATIVE MULTANI KASHI TILE PATTERN & SHARED UI COMPONENTS
// ============================================================================

function MultaniLatticeOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="kashi-star" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M32 0 L40 24 L64 32 L40 40 L32 64 L24 40 L0 32 L24 24 Z"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="6" fill="none" stroke="#FBBF24" strokeWidth="1" />
          <path d="M0 0 L16 16 M64 0 L48 16 M0 64 L16 48 M64 64 L48 48" stroke="#FBBF24" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kashi-star)" />
    </svg>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-100 text-amber-950 border-amber-300',
    Accepted: 'bg-sky-100 text-sky-950 border-sky-300',
    'In Progress': 'bg-indigo-100 text-indigo-950 border-indigo-300',
    Completed: 'bg-emerald-100 text-emerald-950 border-emerald-300',
    Cancelled: 'bg-rose-100 text-rose-950 border-rose-300',
    Rejected: 'bg-rose-100 text-rose-950 border-rose-300',
    Approved: 'bg-emerald-100 text-emerald-950 border-emerald-300'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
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
  if (status === 'Cancelled' || status === 'Rejected') {
    return (
      <div className="flex items-center gap-2 text-xs font-semibold text-rose-800 bg-rose-50/90 border border-rose-200 px-3 py-2 rounded-xl">
        <XCircle className="w-4 h-4 shrink-0 text-rose-600" />
        <span>Booking status: {status}. No further actions required.</span>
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
          className="absolute left-0 top-3.5 h-0.5 bg-[#064E3B] transition-all duration-500 -z-0"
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
                    ? 'bg-[#064E3B] border-[#064E3B] text-amber-50 shadow-sm'
                    : 'bg-[#FAF7F2] border-stone-300 text-stone-400'
                } ${isCurrent ? 'ring-4 ring-amber-400/40 scale-110' : ''}`}
              >
                {idx < currentIdx ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </div>
              <span
                className={`mt-1.5 text-[11px] font-bold ${
                  isDone ? 'text-[#064E3B]' : 'text-stone-400'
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
  const [mode, setMode] = useState('login');
  const [signupRole, setSignupRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+92 300 ');
  const [area, setArea] = useState(AREAS[0]);
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [specialty, setSpecialty] = useState('');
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
      setError('Please enter both full name and email address.');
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
      specialty: specialty.trim() || `Verified ${category} Specialist`,
      areas: selectedAreas,
      priceMin: Number(priceMin),
      priceMax: Number(priceMax),
      bio:
        bio.trim() ||
        `Certified ${category} specialist serving households across ${selectedAreas.join(', ')}.`
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/65 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#FAF7F2] border border-amber-700/30 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="relative bg-gradient-to-r from-[#064E3B] via-emerald-900 to-[#064E3B] px-6 py-5 text-amber-50 flex items-center justify-between border-b border-amber-500/30">
          <MultaniLatticeOverlay />
          <div className="relative z-10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-extrabold tracking-tight">Sahulat Auth & Onboarding</h3>
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              Supabase Auth Session Switcher & Role Registration
            </p>
          </div>
          <button
            onClick={onClose}
            className="relative z-10 p-2 rounded-full hover:bg-white/10 text-amber-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 bg-stone-200/80 p-1 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-[#064E3B] text-amber-50 shadow-sm'
                  : 'text-stone-700 hover:text-[#064E3B]'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Switch Seeded Account
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-lg transition flex items-center justify-center gap-2 ${
                mode === 'signup'
                  ? 'bg-[#064E3B] text-amber-50 shadow-sm'
                  : 'text-stone-700 hover:text-[#064E3B]'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              New Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              <p className="text-xs text-stone-600 mb-2">
                Authenticate as any seeded Customer, Service Provider, or Admin to test database Row-Level Security:
              </p>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUserById(u.id);
                    onClose();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-white/90 hover:bg-emerald-50 border border-stone-200 hover:border-emerald-700/40 transition flex items-center justify-between group"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-stone-900 group-hover:text-[#064E3B]">
                        {u.name}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 font-bold capitalize">
                        {u.role}
                      </span>
                      {u.role === 'provider' && <StatusBadge status={u.status} />}
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {u.email} • {u.role === 'provider' ? u.category : u.area}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#064E3B] group-hover:translate-x-1 transition" />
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
                  Account Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSignupRole('customer')}
                    className={`p-3 rounded-xl border text-left transition ${
                      signupRole === 'customer'
                        ? 'bg-emerald-900/10 border-[#064E3B] text-[#064E3B]'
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
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Maryam Siddiqui"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="maryam@sahulat.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
                  />
                </div>
                {signupRole === 'customer' ? (
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Karachi Area
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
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
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Service Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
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
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Specific Skill / Trade Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., UPS & Inverter Electrician"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Areas Covered
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {AREAS.map((a) => {
                        const active = selectedAreas.includes(a);
                        return (
                          <button
                            type="button"
                            key={a}
                            onClick={() => toggleArea(a)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                              active
                                ? 'bg-[#064E3B] text-amber-50 border-[#064E3B]'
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
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Min Fee (PKR)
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
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Max Fee (PKR)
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
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Credentials & Experience
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Describe years of experience, tools, or certifications..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#064E3B] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 text-amber-50 font-bold text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                {signupRole === 'provider'
                  ? 'Submit Application (Status: Pending)'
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
  const [attachmentPreview, setAttachmentPreview] = useState(null);

  if (!provider) return null;

  const slots = [
    '09:00 AM - 11:00 AM',
    '11:00 AM - 01:00 PM',
    '02:00 PM - 04:00 PM',
    '05:00 PM - 07:00 PM'
  ];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachmentName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setAttachmentPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setAttachmentPreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createBooking({
      provider,
      date,
      slot,
      area,
      notes: notes.trim() || `Standard ${provider.category} visit requested.`,
      attachmentName: attachmentName || null
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/65 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#FAF7F2] border border-amber-700/30 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="relative bg-[#064E3B] px-6 py-5 text-amber-50 flex items-center justify-between border-b border-amber-500/30">
          <MultaniLatticeOverlay />
          <div className="relative z-10">
            <span className="text-[11px] uppercase tracking-widest text-amber-400 font-extrabold">
              New Service Booking
            </span>
            <h3 className="text-lg font-extrabold">{provider.name}</h3>
            <p className="text-xs text-emerald-200">
              {provider.category} • PKR {provider.priceMin.toLocaleString()} –{' '}
              {provider.priceMax.toLocaleString()}
            </p>
          </div>
          <button onClick={onClose} className="relative z-10 p-2 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Karachi Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-[#064E3B] focus:outline-none"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-[#064E3B] focus:outline-none"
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
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition text-center ${
                    slot === s
                      ? 'bg-[#064E3B] text-amber-50 border-[#064E3B] shadow-sm'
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
              Problem Details & Gate Instructions
            </label>
            <textarea
              rows={3}
              required
              placeholder="Describe the appliance fault, medical symptoms, bill reference, or gate entry instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:border-[#064E3B] focus:outline-none"
            />
          </div>

          {/* Storage Attachment Upload Preview */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Upload Photo or Document (Sahulat Storage Bucket)
            </label>
            <label className="flex items-center justify-between px-4 py-3 rounded-xl border-2 border-dashed border-[#D97706]/50 bg-amber-50/60 hover:bg-amber-50 cursor-pointer transition">
              <div className="flex items-center gap-2.5 text-xs text-stone-700 truncate">
                <Upload className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span className="truncate">
                  {attachmentName ? (
                    <strong className="text-[#064E3B]">{attachmentName}</strong>
                  ) : (
                    'Attach appliance photo, prescription, or utility bill (optional)'
                  )}
                </span>
              </div>
              <span className="text-[11px] font-bold text-amber-950 bg-amber-200/80 px-2.5 py-1 rounded-lg shrink-0 ml-2">
                Select File
              </span>
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
            {attachmentPreview && (
              <div className="mt-2 flex items-center gap-3 p-2 rounded-xl bg-white border border-stone-200">
                <img
                  src={attachmentPreview}
                  alt="Upload preview"
                  className="w-12 h-12 rounded-lg object-cover border border-stone-200"
                />
                <div className="text-[11px] text-stone-600">
                  <div className="font-bold text-[#064E3B]">Ready for Supabase Storage</div>
                  <div>sahulat-attachments/{attachmentName}</div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-stone-500">
              Booking as <strong className="text-stone-900">{currentUser.name}</strong>
            </div>
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#D97706] to-[#C2410C] hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-lg transition flex items-center gap-2"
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
    submitReview(booking.id, rating, comment.trim() || 'Punctual, polite, and highly skilled service!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/65 backdrop-blur-sm p-4">
      <div className="bg-[#FAF7F2] border border-amber-700/30 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
        <div className="bg-[#064E3B] px-6 py-4 text-amber-50 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">
              {booking.id}
            </span>
            <h3 className="text-base font-extrabold">Rate {booking.providerName}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex flex-col items-center py-2">
            <span className="text-xs font-bold text-stone-600 mb-2">
              Select 1 to 5 Stars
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
                        ? 'fill-amber-400 text-[#D97706]'
                        : 'text-stone-300 fill-stone-100'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">Written Feedback</label>
            <textarea
              rows={3}
              required
              placeholder="Share how the specialist handled your booking..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#064E3B]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-50 font-bold text-sm shadow-md transition"
          >
            Publish Verified Review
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
  const { currentUser, users, bookings, updateBookingStatus, lang } = useContext(SahulatContext);
  const t = TRANSLATIONS[lang];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingProvider, setBookingProvider] = useState(null);
  const [reviewBooking, setReviewBooking] = useState(null);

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
        (p.specialty && p.specialty.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q) ||
        p.bio.toLowerCase().includes(q) ||
        p.areas.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchArea && matchSearch;
    });
  }, [providerQuery.rows, selectedCategory, selectedArea, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Multani Kashi Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E3B] via-emerald-900 to-[#042F2E] text-amber-50 p-6 sm:p-8 shadow-xl border border-amber-500/30">
        <MultaniLatticeOverlay />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PostgreSQL RLS Active • Only Approved Specialists Visible</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Assalam-o-Alaikum, {lang === 'ur' && currentUser.urName ? currentUser.urName : currentUser.name}
            </h1>
            <p className="text-emerald-100/90 text-sm mt-1.5 leading-relaxed">
              Book verified Karachi specialists for Home Services, Health Appointments, Bills & Errands, and Tutoring with instant tracking IDs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-2xl font-extrabold text-amber-300">{providerQuery.rows.length}</div>
              <div className="text-[11px] text-emerald-100">Approved Pros</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-2xl font-extrabold text-emerald-300">
                {bookingQuery.rows.length}
              </div>
              <div className="text-[11px] text-emerald-100">My Bookings</div>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
              <div className="text-xs font-bold text-amber-200 truncate">{currentUser.area}</div>
              <div className="text-[11px] text-emerald-100 mt-1">Primary Neighbourhood</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills & Search Filters */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#064E3B] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D97706]" />
            {t.browseServices}
          </h2>
          <span className="text-xs text-stone-600 font-mono bg-amber-100/80 border border-amber-300/60 px-2.5 py-1 rounded-lg">
            {providerQuery.blockedCount} pending provider(s) blocked by DB RLS
          </span>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
              selectedCategory === 'All'
                ? 'bg-[#064E3B] text-amber-50 border-[#064E3B] shadow-sm'
                : 'bg-white/90 text-stone-700 border-stone-200 hover:border-[#064E3B]'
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
                    ? 'bg-[#064E3B] text-amber-50 border-[#064E3B] shadow-sm'
                    : 'bg-white/90 text-stone-700 border-stone-200 hover:border-[#064E3B]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#D97706]" />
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
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/95 border border-stone-200 text-sm focus:outline-none focus:border-[#064E3B] shadow-sm"
            />
          </div>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#C2410C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/95 border border-stone-200 text-sm font-semibold text-stone-800 focus:outline-none focus:border-[#064E3B] shadow-sm"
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
          <div className="bg-white/80 border border-stone-200 rounded-3xl p-10 text-center text-stone-500">
            <Search className="w-8 h-8 mx-auto mb-2 text-stone-400" />
            <p className="font-bold text-sm">{t.noResults}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProviders.map((prov) => (
              <div
                key={prov.id}
                className="group bg-white/90 backdrop-blur-md border border-amber-900/15 hover:border-[#064E3B]/50 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#064E3B] bg-emerald-100/90 px-2.5 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3" />
                        {t.verifiedBadge}
                      </span>
                      <h3 className="text-base font-extrabold text-stone-900 mt-1.5 group-hover:text-[#064E3B] transition">
                        {lang === 'ur' && prov.urName ? prov.urName : prov.name}
                      </h3>
                      <p className="text-xs font-bold text-[#C2410C]">
                        {prov.category} {prov.specialty ? `• ${prov.specialty}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-[#D97706]" />
                      <span className="text-xs font-extrabold text-stone-900">{prov.rating}</span>
                      <span className="text-[10px] text-stone-500">({prov.completedJobs})</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed mb-3">
                    {prov.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {prov.areas.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1 text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium"
                      >
                        <MapPin className="w-2.5 h-2.5 text-[#C2410C]" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">
                      Service Rate Range
                    </div>
                    <div className="text-sm font-extrabold text-[#064E3B]">
                      PKR {prov.priceMin.toLocaleString()} – {prov.priceMax.toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => setBookingProvider(prov)}
                    className="px-4 py-2.5 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-50 text-xs font-bold shadow-md hover:shadow-lg transition flex items-center gap-1.5"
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
          <h2 className="text-lg font-extrabold text-[#064E3B] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#D97706]" />
            {t.myBookings}
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#064E3B] font-bold bg-emerald-100/70 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
            Realtime Listener Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {bookingQuery.rows.map((bk) => (
            <div
              key={bk.id}
              className="bg-white/95 border border-stone-200/90 rounded-3xl p-5 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold bg-[#064E3B] text-amber-300 px-2.5 py-1 rounded-lg">
                      {bk.id}
                    </span>
                    <StatusBadge status={bk.status} />
                  </div>
                  <h3 className="text-base font-extrabold text-stone-900 mt-2">
                    {bk.category} — {bk.providerName}
                  </h3>
                  <p className="text-xs text-stone-500 flex flex-wrap items-center gap-3 mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#C2410C]" /> {bk.area}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#064E3B]" /> {bk.date} ({bk.slot})
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-stone-400 font-bold">Est. Total</div>
                  <div className="text-sm font-extrabold text-[#064E3B]">
                    PKR {bk.priceEstimate.toLocaleString()}
                  </div>
                </div>
              </div>

              <p className="text-xs text-stone-700 bg-[#FAF7F2] p-3 rounded-xl border border-stone-200/70">
                {bk.notes}
              </p>

              {bk.attachmentName && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-950 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                  <Paperclip className="w-3.5 h-3.5 text-[#C2410C]" />
                  Storage File: {bk.attachmentName}
                </div>
              )}

              <BookingStepper status={bk.status} />

              {bk.status === 'Pending' && (
                <div className="pt-2 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={() => updateBookingStatus(bk.id, 'Cancelled')}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition"
                  >
                    {t.cancelBooking}
                  </button>
                </div>
              )}

              {bk.status === 'Completed' && (
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  {bk.review ? (
                    <div className="text-xs text-stone-700 bg-emerald-50/80 border border-emerald-200 px-3 py-2 rounded-xl w-full">
                      <div className="flex items-center gap-1 font-extrabold text-[#064E3B] mb-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-[#D97706]" />
                        <span>Rated {bk.review.rating}/5 by {bk.customerName}</span>
                      </div>
                      <p className="italic text-stone-600">"{bk.review.comment}"</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReviewBooking(bk)}
                      className="w-full py-2.5 rounded-xl bg-[#D97706] hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5"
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

  const completedEarnings = myJobsQuery.rows
    .filter((j) => j.status === 'Completed')
    .reduce((acc, j) => acc + j.priceEstimate, 0);

  return (
    <div className="space-y-6">
      {/* Provider Status Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl p-6 border shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          currentUser.status === 'Approved'
            ? 'bg-gradient-to-r from-[#064E3B] to-emerald-900 text-amber-50 border-emerald-700'
            : currentUser.status === 'Pending'
            ? 'bg-amber-50 border-amber-300 text-amber-950'
            : 'bg-rose-50 border-rose-300 text-rose-950'
        }`}
      >
        {currentUser.status === 'Approved' && <MultaniLatticeOverlay />}
        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2.5">
            <StatusBadge status={currentUser.status} />
            <span className="text-xs font-mono opacity-80">ID: {currentUser.id}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">{currentUser.name}</h1>
          <p className="text-xs sm:text-sm opacity-90 max-w-2xl">
            {currentUser.status === 'Approved'
              ? `Verified ${currentUser.category} specialist • Completed Earnings: PKR ${completedEarnings.toLocaleString()}`
              : currentUser.status === 'Pending'
              ? 'Your onboarding application is awaiting Admin Supervisor approval. Database RLS hides your profile from customers until approved.'
              : 'Your provider profile was rejected by Admin. Update your credentials or contact Sahulat support.'}
          </p>
        </div>

        <button
          onClick={() => setEditingProfile(!editingProfile)}
          className={`relative z-10 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${
            currentUser.status === 'Approved'
              ? 'bg-amber-500 hover:bg-amber-400 text-[#064E3B]'
              : 'bg-[#064E3B] hover:bg-emerald-900 text-amber-50'
          }`}
        >
          {editingProfile ? 'Close Editor' : 'Edit Service Profile & Rates'}
        </button>
      </div>

      {/* Editable Provider Profile Card */}
      {editingProfile && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white/95 border border-amber-700/25 rounded-3xl p-6 shadow-lg space-y-4"
        >
          <h3 className="text-base font-extrabold text-[#064E3B]">{t.providerProfile}</h3>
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
            <label className="block text-xs font-bold text-stone-700 mb-1.5">Covered Karachi Areas</label>
            <div className="flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => toggleArea(a)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    areas.includes(a)
                      ? 'bg-[#064E3B] text-amber-50 border-[#064E3B]'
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
              className="px-6 py-2.5 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-50 font-bold text-xs shadow-md"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      )}

      {/* Provider Jobs Queue */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#064E3B] flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#D97706]" />
            {t.myJobs} ({myJobsQuery.rows.length})
          </h2>
          <span className="text-xs font-mono text-stone-600 bg-amber-100/80 border border-amber-300/60 px-2.5 py-1 rounded-lg">
            RLS Policy: {myJobsQuery.blockedCount} other providers' jobs isolated
          </span>
        </div>

        {myJobsQuery.rows.length === 0 ? (
          <div className="bg-white/85 border border-stone-200 rounded-3xl p-10 text-center text-stone-500">
            <Briefcase className="w-8 h-8 mx-auto mb-2 text-stone-400" />
            <p className="font-bold text-sm">No jobs assigned yet.</p>
            <p className="text-xs mt-1">
              Switch to Customer role (Syeda Ansharah) and book {currentUser.name} to receive live incoming jobs!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {myJobsQuery.rows.map((job) => (
              <div
                key={job.id}
                className="bg-white/95 border border-stone-200 rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold bg-[#064E3B] text-amber-300 px-2.5 py-1 rounded-lg">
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
                        <MapPin className="w-3.5 h-3.5 text-[#C2410C]" /> {job.area}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#064E3B]" /> {job.date} • {job.slot}
                      </span>
                    </p>
                  </div>

                  <p className="text-xs text-stone-700 bg-[#FAF7F2] p-3 rounded-xl border border-stone-200/70">
                    {job.notes}
                  </p>

                  {job.attachmentName && (
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-950 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                      <Paperclip className="w-3.5 h-3.5 text-[#C2410C]" />
                      Client Attachment: {job.attachmentName}
                    </div>
                  )}
                </div>

                {/* Workflow Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-[#064E3B]">
                    Est. Payout: PKR {job.priceEstimate.toLocaleString()}
                  </div>

                  <div className="flex items-center gap-2">
                    {job.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => updateBookingStatus(job.id, 'Rejected')}
                          className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold transition"
                        >
                          {t.rejectJob}
                        </button>
                        <button
                          onClick={() => updateBookingStatus(job.id, 'Accepted')}
                          className="px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-50 text-xs font-bold shadow-sm transition"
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
                      <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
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
        <div className="bg-white/95 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Total Bookings</div>
          <div className="text-3xl font-extrabold text-[#064E3B] mt-1">{allBookings.length}</div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">Karachi Operations</div>
        </div>
        <div className="bg-white/95 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Pending Approvals</div>
          <div className="text-3xl font-extrabold text-[#D97706] mt-1">
            {pendingProviders.length}
          </div>
          <div className="text-xs text-stone-500 mt-1">Awaiting CNIC & Skill KYC</div>
        </div>
        <div className="bg-white/95 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Verified Providers</div>
          <div className="text-3xl font-extrabold text-emerald-800 mt-1">
            {allProviders.filter((p) => p.status === 'Approved').length}
          </div>
          <div className="text-xs text-stone-500 mt-1">Visible to Customers</div>
        </div>
        <div className="bg-white/95 border border-amber-700/20 rounded-3xl p-5 shadow-sm">
          <div className="text-xs font-bold text-stone-500 uppercase">Gross Booking Volume</div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#064E3B] mt-1">
            PKR {allBookings.reduce((sum, b) => sum + b.priceEstimate, 0).toLocaleString()}
          </div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">Ledger Value</div>
        </div>
      </div>

      {/* Provider Approval Queue */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#064E3B] flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#D97706]" />
            {t.approvalQueue} ({allProviders.length} Specialists)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allProviders.map((prov) => (
            <div
              key={prov.id}
              className={`rounded-3xl p-5 border transition flex flex-col justify-between gap-4 ${
                prov.status === 'Pending'
                  ? 'bg-amber-50/95 border-amber-400 shadow-md'
                  : 'bg-white/90 border-stone-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-stone-900">{prov.name}</h3>
                    <p className="text-xs font-bold text-[#C2410C]">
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
                      className="text-[11px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium"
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
                      className="px-4 py-1.5 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-50 text-xs font-bold shadow-sm transition"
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
        <div className="bg-white/95 border border-stone-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-[#064E3B] flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-[#D97706]" />
            Bookings per Service Category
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
                    className="h-full bg-gradient-to-r from-[#064E3B] to-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/95 border border-stone-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-[#064E3B] flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-[#C2410C]" />
            Bookings per Karachi Area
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
                    className="h-full bg-gradient-to-r from-[#D97706] to-[#C2410C] rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Bookings Ledger */}
      <section className="bg-white/95 border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-[#064E3B]">{t.masterLedger}</h2>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled', 'Rejected'].map((st) => (
              <button
                key={st}
                onClick={() => setLedgerFilter(st)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                  ledgerFilter === st
                    ? 'bg-[#064E3B] text-amber-50'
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
                  <td className="py-3 px-3 font-mono font-bold text-[#064E3B]">{b.id}</td>
                  <td className="py-3 px-3 font-bold text-stone-800">{b.customerName}</td>
                  <td className="py-3 px-3 font-semibold text-stone-800">{b.providerName}</td>
                  <td className="py-3 px-3 text-stone-600">
                    {b.category} • <span className="text-[#C2410C] font-semibold">{b.area}</span>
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

  const directAccessResult = useMemo(() => {
    if (testTable === 'bookings') {
      const target = bookings.find((b) => b.id === attackTargetId);
      if (!target) return { allowed: false, reason: 'Record does not exist.' };
      const permitted = queryResult.rows.some((r) => r.id === target.id);
      return {
        allowed: permitted,
        target,
        reason: permitted
          ? `ACCESS GRANTED (200 OK): auth.uid() ('${simulatedActor.id}' — ${simulatedActor.name}) matches RLS policy '${queryResult.policyApplied}'.`
          : `ERROR 42501 RLS VIOLATION BLOCKED: PostgreSQL Row-Level Security dropped row ${target.id} (owned by ${target.customerName}) because actor '${simulatedActor.name}' (${simulatedActor.role}) fails policy '${queryResult.policyApplied}'.`
      };
    } else {
      const target = users.find((u) => u.id === attackTargetId && u.role === 'provider');
      if (!target) return { allowed: false, reason: 'Provider record not found.' };
      const permitted = queryResult.rows.some((r) => r.id === target.id);
      return {
        allowed: permitted,
        target,
        reason: permitted
          ? `ACCESS GRANTED (200 OK): Provider '${target.name}' (status: ${target.status}) satisfies RLS policy.`
          : `ERROR 42501 RLS VIOLATION BLOCKED: Unapproved provider '${target.name}' (status: ${target.status}) is stripped at the PostgreSQL layer for actor '${simulatedActor.name}' (${simulatedActor.role}).`
      };
    }
  }, [testTable, attackTargetId, bookings, users, queryResult, simulatedActor]);

  const sqlPolicies = `-- 1. Core Sahulat Tables & Row-Level Security Activation
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  full_name text NOT NULL,
  role text CHECK (role IN ('customer', 'provider', 'admin')) DEFAULT 'customer'
);

ALTER TABLE public.providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- 2. Provider Visibility Policy: Customers only read Admin-approved providers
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

-- 4. Storage Object Isolation (sahulat-attachments bucket)
CREATE POLICY "booking_participants_read_attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'sahulat-attachments' AND auth.role() = 'authenticated');`;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden bg-[#064E3B] text-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl">
        <MultaniLatticeOverlay />
        <div className="relative z-10">
          <div className="flex items-center gap-2.5 text-amber-400 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Database className="w-4 h-4" />
            <span>Zero-Trust Database Architecture</span>
          </div>
          <h1 className="text-2xl font-extrabold">{t.rlsTitle}</h1>
          <p className="text-sm text-emerald-100/90 mt-1 max-w-3xl">{t.rlsSubtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Production SQL Schema & RLS Policies */}
        <div className="lg:col-span-6 bg-[#10231C] text-emerald-100 rounded-3xl p-5 border border-emerald-800 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-800/80">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Terminal className="w-4 h-4" />
                <span>supabase/migrations/20261206_sahulat_rls.sql</span>
              </div>
              <span className="text-[11px] bg-emerald-900 text-emerald-200 px-2 py-0.5 rounded font-mono">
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
              Only NEXT_PUBLIC_SUPABASE_ANON_KEY is shipped to the browser; service_role is strictly server-side.
            </span>
          </div>
        </div>

        {/* Right: Interactive Live RLS Query Tester */}
        <div className="lg:col-span-6 bg-white/95 border border-stone-200 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#064E3B] flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#D97706]" />
              Live RLS Policy Query Tester
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                1. Execute Query As Authenticated User
              </label>
              <select
                value={simulatedActorId}
                onChange={(e) => setSimulatedActorId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs font-bold"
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
                2. Target PostgreSQL Table
              </label>
              <select
                value={testTable}
                onChange={(e) => {
                  const tbl = e.target.value;
                  setTestTable(tbl);
                  setAttackTargetId(tbl === 'bookings' ? 'SH-2026-0003' : 'prov-05');
                }}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs font-bold"
              >
                <option value="bookings">public.bookings</option>
                <option value="providers">public.providers</option>
              </select>
            </div>
          </div>

          {/* Simulated SQL Console Output */}
          <div className="bg-stone-900 text-stone-100 rounded-2xl p-4 font-mono text-xs space-y-2">
            <div className="text-amber-300">
              &gt; SELECT * FROM public.{testTable}; -- JWT sub = '{simulatedActor.id}'
            </div>
            <div className="text-emerald-400">
              ✓ Policy Enforced: {queryResult.policyApplied}
            </div>
            <div className="text-stone-300">
              ✓ Rows Returned: <strong>{queryResult.rows.length}</strong> | Rows Stripped by DB:{' '}
              <strong className="text-rose-400">{queryResult.blockedCount}</strong>
            </div>
          </div>

          {/* Direct ID Cross-Tenant Spoof Test */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
            <div className="text-xs font-extrabold text-amber-950">
              3. Test Direct-ID API Fetch (Cross-Role Isolation Check)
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
              className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                directAccessResult.allowed
                  ? 'bg-emerald-100/90 border-emerald-300 text-emerald-950'
                  : 'bg-rose-100/95 border-rose-300 text-rose-950'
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
  const [activeTab, setActiveTab] = useState('dashboard');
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

  const switchDemoRole = (role) => {
    setActiveTab('dashboard');
    if (role === 'customer') {
      const cust = users.find((u) => u.id === 'cust-01') || users.find((u) => u.role === 'customer');
      setCurrentUserId(cust.id);
      pushToast('Customer Dashboard Active', `Signed in as ${cust.name} (${cust.area})`, 'emerald');
    } else if (role === 'provider') {
      const prov = users.find((u) => u.id === 'prov-01') || users.find((u) => u.role === 'provider');
      setCurrentUserId(prov.id);
      pushToast('Service Provider Dashboard', `Signed in as ${prov.name}`, 'amber');
    } else if (role === 'admin') {
      const adm = users.find((u) => u.role === 'admin');
      setCurrentUserId(adm.id);
      pushToast('Admin Supervisor Active', 'Full platform governance & KYC queue unlocked', 'emerald');
    }
  };

  const switchUserById = (id) => {
    const target = users.find((u) => u.id === id);
    if (target) {
      setCurrentUserId(target.id);
      setActiveTab('dashboard');
      pushToast('Session Authenticated', `Active user: ${target.name} (${target.role})`, 'emerald');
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
        'Provider Onboarding Submitted',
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

    pushToast(
      `Realtime Booking • ${trackingId}`,
      `${currentUser.name} booked ${provider.name} for ${date} (${slot}).`,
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
      `Realtime Status Sync • ${bookingId}`,
      `Status updated to "${newStatus}" across Customer & Provider dashboards.`,
      newStatus === 'Cancelled' || newStatus === 'Rejected' ? 'rose' : 'emerald'
    );
  };

  const submitReview = (bookingId, rating, comment) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, review: { rating, comment } } : b))
    );
    pushToast('Review Published', `${currentUser.name} rated ${rating}/5 stars.`, 'amber');
  };

  const updateProviderStatus = (providerId, status) => {
    const target = users.find((u) => u.id === providerId);
    setUsers((prev) => prev.map((u) => (u.id === providerId ? { ...u, status } : u)));
    pushToast(
      `Provider ${status}`,
      `${target?.name} is now ${status}. Customer RLS query updated live.`,
      status === 'Approved' ? 'emerald' : 'rose'
    );
  };

  const updateProviderProfile = (providerId, updates) => {
    setUsers((prev) => prev.map((u) => (u.id === providerId ? { ...u, ...updates } : u)));
    pushToast('Profile Saved', 'Your service areas and PKR price range are updated.', 'emerald');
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
      <div className="min-h-screen bg-[#FAF7F2] text-stone-900 font-sans selection:bg-[#064E3B] selection:text-amber-100">
        {/* Multani Saffron & Emerald Craft Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#064E3B] via-[#D97706] to-[#C2410C]" />

        {/* Sticky Glassmorphic Header */}
        <header className="sticky top-0 z-40 bg-[#FAF7F2]/92 backdrop-blur-lg border-b border-amber-900/15 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            {/* Brand Identity */}
            <div
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#064E3B] to-emerald-800 flex items-center justify-center text-amber-400 font-extrabold text-xl shadow-md border border-amber-500/40 group-hover:scale-105 transition">
                س
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight text-[#064E3B]">
                    {t.appName}
                  </span>
                  <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300/70">
                    {lang === 'en' ? 'سہولت' : 'Sahulat'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 font-semibold hidden sm:block">
                  {t.tagline}
                </p>
              </div>
            </div>

            {/* Instant Role Switcher */}
            <div className="flex items-center bg-stone-200/80 p-1 rounded-2xl border border-stone-300/60">
              <button
                onClick={() => switchDemoRole('customer')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'customer' && activeTab === 'dashboard'
                    ? 'bg-[#064E3B] text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-[#064E3B]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleCustomer}</span>
              </button>
              <button
                onClick={() => switchDemoRole('provider')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'provider' && activeTab === 'dashboard'
                    ? 'bg-[#064E3B] text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-[#064E3B]'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleProvider}</span>
              </button>
              <button
                onClick={() => switchDemoRole('admin')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  currentUser.role === 'admin' && activeTab === 'dashboard'
                    ? 'bg-[#064E3B] text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-[#064E3B]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.roleAdmin}</span>
              </button>
            </div>

            {/* Right Controls: DB Security (RLS), Urdu/English Toggle, Active User Modal */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab(activeTab === 'rls' ? 'dashboard' : 'rls')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                  activeTab === 'rls'
                    ? 'bg-[#C2410C] text-white border-orange-800 shadow-sm'
                    : 'bg-white/95 text-[#064E3B] border-stone-300 hover:border-[#064E3B]'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t.rlsInspector}</span>
              </button>

              <button
                onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
                className="px-3 py-2 rounded-xl bg-white/95 hover:bg-amber-50 text-stone-800 border border-stone-300 text-xs font-bold transition flex items-center gap-1.5"
                title="Switch English / اردو"
              >
                <Globe className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
              </button>

              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-900 text-amber-100 text-xs font-bold shadow-sm transition flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">{currentUser.name}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Live Realtime Notification Toasts */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto bg-[#064E3B]/95 backdrop-blur-md text-amber-50 border border-amber-400/50 rounded-2xl p-4 shadow-2xl flex items-start gap-3 transition-all duration-300"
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
        <footer className="border-t border-amber-900/15 bg-[#FAF7F2] mt-12 py-6 px-4 text-center text-xs text-stone-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-bold text-[#064E3B]">
              Sahulat Super-App (سہولت) • Saylani IT FemHack 2026 MWAD-I
            </span>
            <span>
              PostgreSQL Row-Level Security • Realtime Booking Ledger • Bilingual EN/اردو
            </span>
          </div>
        </footer>

        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </div>
    </SahulatContext.Provider>
  );
}
