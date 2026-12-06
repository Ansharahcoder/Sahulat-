import React, { useState, useEffect } from 'react';
import { 
  Shield, CheckCircle, Clock, XCircle, Search, Filter, User, LogOut, 
  Settings, Star, Plus, Eye, Check, AlertCircle, FileText, Upload, 
  MapPin, Calendar, DollarSign, ChevronRight, Menu, X, ArrowRight,
  TrendingUp, Users, Briefcase, Activity, CheckSquare, Award, Zap, Phone,
  Lock, Key, Globe, Bell, Sparkles, HelpCircle, CheckCheck
} from 'lucide-react';

// Seed initial data for demonstration purposes
const INITIAL_PROVIDERS = [
  { id: 'p1', name: 'Ahmad Electricians', service: 'Home Services', area: 'Clifton, Karachi', priceRange: 'Rs. 1,500 - 4,000', status: 'Approved', rating: 4.8, phone: '+92 300 1234567', avatar: 'https://placehold.co/100x100/4f46e5/ffffff?text=AE' },
  { id: 'p2', name: 'Dr. Fatima Specialist Clinic', service: 'Health', area: 'Gulshan, Karachi', priceRange: 'Rs. 2,000 - 5,000', status: 'Approved', rating: 4.9, phone: '+92 321 9876543', avatar: 'https://placehold.co/100x100/3b82f6/ffffff?text=FC' },
  { id: 'p3', name: 'Prof. Tariq Mathematics Tutor', service: 'Tutoring', area: 'DHA Phase 5, Karachi', priceRange: 'Rs. 5,000 / mo', status: 'Approved', rating: 4.7, phone: '+92 333 5554433', avatar: 'https://placehold.co/100x100/6366f1/ffffff?text=TT' },
  { id: 'p4', name: 'QuickFix Plumbing Experts', service: 'Home Services', area: 'North Nazimabad', priceRange: 'Rs. 1,000 - 3,500', status: 'Pending', rating: 4.0, phone: '+92 312 4443322', avatar: 'https://placehold.co/100x100/818cf8/ffffff?text=QF' },
];

const INITIAL_BOOKINGS = [
  { 
    id: 'b1', 
    trackingNo: 'SH-2026-0001', 
    customerEmail: 'customer@sahulat.pk', 
    customerName: 'Zainab Khan',
    providerId: 'p1', 
    providerName: 'Ahmad Electricians', 
    service: 'Home Services', 
    area: 'Clifton, Karachi',
    slot: 'Tomorrow, 02:00 PM', 
    status: 'In Progress', 
    amount: 'Rs. 2,500', 
    notes: 'Wiring issue in kitchen main board.',
    documentUrl: null,
    rating: null,
    review: null,
    createdAt: '2026-06-06 10:30'
  },
  { 
    id: 'b2', 
    trackingNo: 'SH-2026-0002', 
    customerEmail: 'customer@sahulat.pk', 
    customerName: 'Zainab Khan',
    providerId: 'p2', 
    providerName: 'Dr. Fatima Specialist Clinic', 
    service: 'Health', 
    area: 'Gulshan, Karachi',
    slot: 'Today, 05:00 PM', 
    status: 'Accepted', 
    amount: 'Rs. 3,000', 
    notes: 'General checkup and consultation.',
    documentUrl: 'prescription_note.pdf',
    rating: null,
    review: null,
    createdAt: '2026-06-06 11:15'
  }
];

export default function App() {
  // Navigation & Role State
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'login', 'signup', 'dashboard'
  const [authRole, setAuthRole] = useState('customer'); // 'customer', 'provider', 'admin'
  const [currentUser, setCurrentUser] = useState(null); // { email, role, name }
  
  // Persistent Database States
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to Sahulat Super App 2026! Book trusted everyday services securely.', time: 'Just now' }
  ]);

  // Modal & Toast States
  const [toast, setToast] = useState(null);
  const [selectedBookingForDoc, setSelectedBookingForDoc] = useState(null);
  const [selectedBookingForReview, setSelectedBookingForReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedProviderForBooking, setSelectedProviderForBooking] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [selectedAreaFilter, setSelectedAreaFilter] = useState('All');

  // Trigger Toast Notification
  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(null), 4000);
  };

  const addNotification = (text) => {
    setNotifications(prev => [{ id: Date.now(), text, time: 'Just now' }, ...prev]);
  };

  // Helper for tracking number generation
  const generateTrackingNo = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `SH-2026-${randomNum}`;
  };

  // Login handler with pre-seeded demo accounts
  const handleLogin = (email, password, role) => {
    let name = 'User';
    if (role === 'admin') name = 'Admin Master';
    else if (role === 'provider') name = 'Ahmad Electricians';
    else name = 'Zainab Khan';

    const userObj = { email, role, name };
    setCurrentUser(userObj);
    setAuthRole(role);
    setCurrentView('dashboard');
    showToast(`Logged in successfully as ${role.toUpperCase()}`);
    addNotification(`User ${email} logged in as ${role}`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    showToast('Logged out successfully');
  };

  // ----------------------------------------------------
  // RENDER VIEWS
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-600 selection:text-white relative antialiased">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-950 border border-indigo-500/40 text-indigo-200 px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 backdrop-blur-md animate-bounce">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-11 h-11 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">Sahulat</span>
              <span className="text-xs uppercase tracking-widest text-indigo-400 block font-semibold">Super App 2026</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <button onClick={() => setCurrentView('landing')} className="hover:text-indigo-400 transition">Home</button>
            <a href="#services" onClick={() => setCurrentView('landing')} className="hover:text-indigo-400 transition">Services</a>
            <a href="#features" onClick={() => setCurrentView('landing')} className="hover:text-indigo-400 transition">AI Assistant</a>
            <a href="#faqs" onClick={() => setCurrentView('landing')} className="hover:text-indigo-400 transition">FAQ</a>
          </nav>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setCurrentView('dashboard')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Dashboard ({currentUser.role})</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setCurrentView('login')}
                  className="px-4 py-2 text-slate-300 hover:text-white text-sm font-semibold transition">
                  Log In
                </button>
                <button 
                  onClick={() => setCurrentView('signup')}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Switcher */}
      {currentView === 'landing' && <LandingView setCurrentView={setCurrentView} providers={providers} />}
      {currentView === 'login' && <LoginView handleLogin={handleLogin} setCurrentView={setCurrentView} />}
      {currentView === 'signup' && <SignupView setProviders={setProviders} setCurrentView={setCurrentView} showToast={showToast} addNotification={addNotification} />}
      {currentView === 'dashboard' && (
        <DashboardView 
          currentUser={currentUser} 
          authRole={authRole} 
          setAuthRole={setAuthRole}
          providers={providers} 
          setProviders={setProviders}
          bookings={bookings}
          setBookings={setBookings}
          notifications={notifications}
          addNotification={addNotification}
          showToast={showToast}
          // Booking modal triggers
          setBookingModalOpen={setBookingModalOpen}
          setSelectedProviderForBooking={setSelectedProviderForBooking}
          selectedBookingForDoc={selectedBookingForDoc}
          setSelectedBookingForDoc={setSelectedBookingForDoc}
          selectedBookingForReview={selectedBookingForReview}
          setSelectedBookingForReview={setSelectedBookingForReview}
        />
      )}

      {/* Booking Modal */}
      {bookingModalOpen && selectedProviderForBooking && (
        <BookingModal 
          provider={selectedProviderForBooking}
          currentUser={currentUser}
          onClose={() => setBookingModalOpen(false)}
          onBook={(newBooking) => {
            setBookings(prev => [newBooking, ...prev]);
            setBookingModalOpen(false);
            showToast(`Booking created! Tracking: ${newBooking.trackingNo}`);
            addNotification(`New booking created (${newBooking.trackingNo}) for ${selectedProviderForBooking.name}`);
            setCurrentView('dashboard');
          }}
        />
      )}

      {/* Document Upload Modal */}
      {selectedBookingForDoc && (
        <DocUploadModal 
          booking={selectedBookingForDoc}
          onClose={() => setSelectedBookingForDoc(null)}
          onUpload={(docName) => {
            setBookings(prev => prev.map(b => b.id === selectedBookingForDoc.id ? { ...b, documentUrl: docName } : b));
            setSelectedBookingForDoc(null);
            showToast('Document uploaded successfully to Secure Storage!');
            addNotification(`Document uploaded for booking ${selectedBookingForDoc.trackingNo}`);
          }}
        />
      )}

      {/* Review Modal */}
      {selectedBookingForReview && (
        <ReviewModal 
          booking={selectedBookingForReview}
          onClose={() => setSelectedBookingForReview(null)}
          onSubmit={(rating, comment) => {
            setBookings(prev => prev.map(b => b.id === selectedBookingForReview.id ? { ...b, rating, review: comment } : b));
            setSelectedBookingForReview(null);
            showToast('Thank you! Rating & review submitted successfully.');
          }}
        />
      )}
    </div>
  );
}

// ====================================================
// 1. LANDING / MARKETING VIEW
// ====================================================
function LandingView({ setCurrentView, providers }) {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-8 shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Pakistan's Premier Super App for Everyday Services</span>
            <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full text-[10px]">v2.4</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight max-w-4xl mx-auto leading-none mb-8">
            One App for <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">Everyday Household Services</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Book verified home professionals, health specialists, utility bill assistants, and expert tutors instantly in English or Urdu with AI-driven matching.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => setCurrentView('signup')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/30 transition flex items-center justify-center space-x-3">
              <span>Book a Service Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentView('login')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-2xl font-bold transition">
              Provider & Admin Portal
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20 pt-12 border-t border-slate-800/80">
            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              <div className="text-3xl font-black text-indigo-400">15,000+</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Active Bookings</div>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              <div className="text-3xl font-black text-blue-400">99.8%</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Verified Providers</div>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              <div className="text-3xl font-black text-indigo-300">4.9 / 5</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Customer Rating</div>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/60">
              <div className="text-3xl font-black text-blue-300">24 / 7</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">AI Assistant Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Core Everyday Services</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Everything your household needs, delivered right to your doorstep with guaranteed security and tracking.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { title: 'Home Services', desc: 'Electricians, plumbers, AC repair & deep cleaning.', icon: Briefcase, color: 'from-indigo-600 to-indigo-800' },
            { title: 'Health Appointments', desc: 'Verified home doctors, nurses & lab sample pickups.', icon: Activity, color: 'from-blue-600 to-blue-800' },
            { title: 'Bill Management', desc: 'Utility bill payment tracking & doorstep collection.', icon: FileText, color: 'from-indigo-500 to-blue-600' },
            { title: 'Expert Tutoring', desc: 'Certified math, science & language home tutors.', icon: Award, color: 'from-blue-500 to-indigo-700' },
            { title: 'AI Assistant', desc: 'Smart dispatch, price quotes & instant chat support.', icon: Zap, color: 'from-violet-600 to-indigo-600' },
          ].map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 hover:border-indigo-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-xl">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${cat.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{cat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{cat.desc}</p>
                <button onClick={() => setCurrentView('signup')} className="text-xs font-semibold text-indigo-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore providers</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Verified Providers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Top Rated Providers</h2>
            <p className="text-slate-400">Approved professionals ready for instant booking</p>
          </div>
          <button onClick={() => setCurrentView('signup')} className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm flex items-center space-x-1">
            <span>View all directory</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {providers.filter(p => p.status === 'Approved').slice(0, 3).map(prov => (
            <div key={prov.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <img src={prov.avatar} alt={prov.name} className="w-14 h-14 rounded-2xl object-cover border border-indigo-500/30" />
                  <div>
                    <h3 className="font-bold text-lg text-white">{prov.name}</h3>
                    <span className="text-xs px-2.5 py-1 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-lg font-medium">{prov.service}</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-400 mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-indigo-400" />
                    <span>{prov.area}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-indigo-400" />
                    <span>{prov.priceRange}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-slate-200">{prov.rating} / 5.0</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setCurrentView('signup')}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-indigo-600/30 transition">
                Book This Provider
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-400">Got questions about booking on Sahulat? We have answers.</p>
        </div>

        <div className="space-y-4">
          {[
            { q: 'How does Sahulat verify service providers?', a: 'Every provider goes through strict CNIC verification, background checks, and manual admin approval before appearing in customer listings.' },
            { q: 'How are bookings tracked?', a: 'Every booking gets a secure tracking number (e.g., SH-2026-0001) with live status updates ranging from Pending to Completed.' },
            { q: 'Can I upload files or photos of my issue?', a: 'Yes! Customers can upload photos or documents per booking directly into secure storage for the provider to inspect before arrival.' }
          ].map((faq, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-2 text-indigo-200 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-indigo-400" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-sm text-slate-400 pl-7 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ====================================================
// 2. AUTHENTICATION (LOGIN & SIGNUP VIEWS)
// ====================================================
function LoginView({ handleLogin, setCurrentView }) {
  const [email, setEmail] = useState('customer@sahulat.pk');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('customer');

  const onSubmit = (e) => {
    e.preventDefault();
    handleLogin(email, password, role);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-indigo-600/30 mb-4">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-black">Welcome Back</h2>
          <p className="text-sm text-slate-400 mt-1">Log in to access your Sahulat dashboard</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Select Role</label>
            <div className="grid grid-cols-3 gap-2">
              {['customer', 'provider', 'admin'].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => {
                    setRole(r);
                    if (r === 'customer') setEmail('customer@sahulat.pk');
                    if (r === 'provider') setEmail('provider@sahulat.pk');
                    if (r === 'admin') setEmail('admin@sahulat.pk');
                  }}
                  className={`py-2.5 rounded-xl text-xs font-bold capitalize transition border ${role === r ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition text-slate-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition text-slate-200"
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition">
            Log In Securely
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <button onClick={() => setCurrentView('signup')} className="text-indigo-400 font-semibold hover:underline">
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}

function SignupView({ setProviders, setCurrentView, showToast, addNotification }) {
  const [role, setRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [service, setService] = useState('Home Services');
  const [area, setArea] = useState('Clifton, Karachi');
  const [priceRange, setPriceRange] = useState('Rs. 1,500 - 3,000');
  const [phone, setPhone] = useState('+92 300 0000000');

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (role === 'provider') {
      const newProv = {
        id: 'p_' + Date.now(),
        name,
        service,
        area,
        priceRange,
        status: 'Pending', // Providers sign up as Pending as per requirements
        rating: 5.0,
        phone,
        avatar: 'https://placehold.co/100x100/4f46e5/ffffff?text=' + name.substring(0,2).toUpperCase()
      };
      setProviders(prev => [newProv, ...prev]);
      showToast('Provider application submitted! Status is PENDING admin approval.');
      addNotification(`New provider application: ${name} (${service})`);
    } else {
      showToast('Customer account created successfully!');
      addNotification(`New customer registered: ${email}`);
    }
    setCurrentView('login');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black">Create Sahulat Account</h2>
          <p className="text-sm text-slate-400 mt-1">Join Pakistan's top service network</p>
        </div>

        <form onSubmit={handleSignupSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Register As</label>
            <div className="grid grid-cols-2 gap-3">
              {['customer', 'provider'].map((r) => (
                <button
                  type="button"
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-2.5 rounded-xl text-xs font-bold capitalize transition border ${role === r ? 'bg-indigo-600 border-indigo-500 text-white shadow-md' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                  {r === 'provider' ? 'Service Provider' : 'Customer'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Full Name</label>
            <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ali Ahmed" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Password</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
          </div>

          {role === 'provider' && (
            <>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Service Category</label>
                <select value={service} onChange={e => setService(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                  <option>Home Services</option>
                  <option>Health</option>
                  <option>Bills</option>
                  <option>Tutoring</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Service Area</label>
                  <input type="text" value={area} onChange={e => setArea(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Price Range</label>
                  <input type="text" value={priceRange} onChange={e => setPriceRange(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="w-full py-4 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition mt-4">
            {role === 'provider' ? 'Submit Provider Application (Pending)' : 'Create Customer Account'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <button onClick={() => setCurrentView('login')} className="text-indigo-400 font-semibold hover:underline">
            Log in
          </button>
        </div>
      </div>
    </div>
  );
}

// ====================================================
// 3. ROLE-BASED DASHBOARDS (CUSTOMER, PROVIDER, ADMIN)
// ====================================================
function DashboardView({ 
  currentUser, authRole, setAuthRole, providers, setProviders, 
  bookings, setBookings, notifications, addNotification, showToast,
  setBookingModalOpen, setSelectedProviderForBooking,
  setSelectedBookingForDoc, setSelectedBookingForReview
}) {
  const activeRole = currentUser ? currentUser.role : authRole;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 md:space-y-0">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-blue-600 rounded-2xl flex items-center justify-center font-black text-2xl text-white shadow-lg shadow-indigo-600/30">
            {activeRole.substring(0,1).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-extrabold capitalize">{activeRole} Dashboard</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-950 text-indigo-300 border border-indigo-800">Live Secure Session</span>
            </div>
            <p className="text-sm text-slate-400 mt-0.5">Logged in as <strong className="text-slate-200">{currentUser ? currentUser.email : `${activeRole}@sahulat.pk`}</strong></p>
          </div>
        </div>

        {/* Role Switcher for Evaluation convenience */}
        <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 px-3">Switch Role:</span>
          {['customer', 'provider', 'admin'].map(r => (
            <button
              key={r}
              onClick={() => setAuthRole(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${activeRole === r ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Render Appropriate Dashboard */}
      {activeRole === 'customer' && (
        <CustomerDashboard 
          providers={providers} 
          bookings={bookings} 
          setBookings={setBookings}
          setBookingModalOpen={setBookingModalOpen}
          setSelectedProviderForBooking={setSelectedProviderForBooking}
          setSelectedBookingForDoc={setSelectedBookingForDoc}
          setSelectedBookingForReview={setSelectedBookingForReview}
        />
      )}

      {activeRole === 'provider' && (
        <ProviderDashboard 
          bookings={bookings} 
          setBookings={setBookings}
          showToast={showToast}
          addNotification={addNotification}
        />
      )}

      {activeRole === 'admin' && (
        <AdminDashboard 
          providers={providers} 
          setProviders={setProviders}
          bookings={bookings}
          showToast={showToast}
          addNotification={addNotification}
        />
      )}
    </div>
  );
}

// ====================================================
// CUSTOMER DASHBOARD
// ====================================================
function CustomerDashboard({ 
  providers, bookings, setBookings, setBookingModalOpen, 
  setSelectedProviderForBooking, setSelectedBookingForDoc, setSelectedBookingForReview 
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [areaFilter, setAreaFilter] = useState('All');

  const filteredProviders = providers.filter(p => {
    if (p.status !== 'Approved') return false;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.area.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.service === categoryFilter;
    const matchesArea = areaFilter === 'All' || p.area.toLowerCase().includes(areaFilter.toLowerCase());
    return matchesSearch && matchesCategory && matchesArea;
  });

  return (
    <div className="space-y-10">
      {/* Search & Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h2 className="text-xl font-bold flex items-center space-x-2">
          <Search className="w-5 h-5 text-indigo-400" />
          <span>Browse Verified Service Providers</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
            <input 
              type="text" 
              placeholder="Search by provider name or area..." 
              value={search} 
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <select 
            value={categoryFilter} 
            onChange={e => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
            <option value="All">All Categories</option>
            <option value="Home Services">Home Services</option>
            <option value="Health">Health</option>
            <option value="Bills">Bills</option>
            <option value="Tutoring">Tutoring</option>
          </select>

          <select 
            value={areaFilter} 
            onChange={e => setAreaFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
            <option value="All">All Areas / Locations</option>
            <option value="Clifton">Clifton</option>
            <option value="Gulshan">Gulshan</option>
            <option value="DHA">DHA</option>
          </select>
        </div>
      </div>

      {/* Provider Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProviders.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-slate-500 bg-slate-900 border border-slate-800 rounded-3xl">
            No approved providers found matching your filter.
          </div>
        ) : (
          filteredProviders.map(prov => (
            <div key={prov.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between hover:border-indigo-500/40 transition">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <img src={prov.avatar} alt={prov.name} className="w-14 h-14 rounded-2xl object-cover border border-indigo-500/30" />
                  <div>
                    <h3 className="font-bold text-lg text-white">{prov.name}</h3>
                    <span className="text-xs px-2.5 py-1 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-lg font-medium">{prov.service}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-slate-400 mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-indigo-400" />
                    <span>{prov.area}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-indigo-400" />
                    <span>{prov.priceRange}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-slate-200">{prov.rating} / 5.0</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  setSelectedProviderForBooking(prov);
                  setBookingModalOpen(true);
                }}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/30 transition flex items-center justify-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Book Time Slot</span>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Customer Bookings Table & Tracking */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center space-x-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          <span>My Active & Past Bookings (Tracking Enabled)</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase text-xs">
                <th className="pb-4">Tracking No</th>
                <th className="pb-4">Provider</th>
                <th className="pb-4">Service</th>
                <th className="pb-4">Slot</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Document / Photo</th>
                <th className="pb-4">Action / Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-4 font-mono font-bold text-indigo-300">{b.trackingNo}</td>
                  <td className="py-4 font-semibold text-white">{b.providerName}</td>
                  <td className="py-4 text-slate-300">{b.service}</td>
                  <td className="py-4 text-slate-400">{b.slot}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      b.status === 'Completed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                      b.status === 'In Progress' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                      b.status === 'Accepted' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' :
                      b.status === 'Cancelled' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                      'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-4">
                    {b.documentUrl ? (
                      <span className="text-xs text-indigo-400 font-semibold flex items-center space-x-1">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{b.documentUrl}</span>
                      </span>
                    ) : (
                      <button 
                        onClick={() => setSelectedBookingForDoc(b)}
                        className="text-xs px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition flex items-center space-x-1 font-semibold">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Doc</span>
                      </button>
                    )}
                  </td>
                  <td className="py-4">
                    {b.status === 'Completed' ? (
                      b.rating ? (
                        <div className="flex items-center space-x-1 text-yellow-400 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-yellow-400" />
                          <span>{b.rating} / 5 Rated</span>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setSelectedBookingForReview(b)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow">
                          Leave Review
                        </button>
                      )
                    ) : (
                      <span className="text-xs text-slate-500">Pending completion</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ====================================================
// SERVICE PROVIDER DASHBOARD
// ====================================================
function ProviderDashboard({ bookings, setBookings, showToast, addNotification }) {
  const updateJobStatus = (bookingId, newStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    showToast(`Job status updated to: ${newStatus}`);
    addNotification(`Booking ${bookingId} status changed to ${newStatus}`);
  };

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <span>My Assigned Jobs Workflow</span>
          </h2>
          <span className="text-xs bg-indigo-950 text-indigo-300 px-3 py-1 rounded-full border border-indigo-800 font-semibold">Real-time Listener Active</span>
        </div>

        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-indigo-300">{b.trackingNo}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    b.status === 'Completed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                    b.status === 'In Progress' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                    b.status === 'Accepted' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800' :
                    'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    {b.status}
                  </span>
                </div>
                <div className="text-sm text-slate-300">
                  Customer: <strong className="text-white">{b.customerName}</strong> ({b.customerEmail})
                </div>
                <div className="text-xs text-slate-400 flex items-center space-x-4">
                  <span>Slot: {b.slot}</span>
                  <span>Amount: <strong className="text-emerald-400">{b.amount}</strong></span>
                </div>
                {b.notes && <p className="text-xs text-slate-400 italic bg-slate-900 p-2.5 rounded-xl border border-slate-800">Notes: "{b.notes}"</p>}
                {b.documentUrl && <p className="text-xs text-indigo-400 font-semibold">Attached Doc: {b.documentUrl}</p>}
              </div>

              {/* Action Workflow Buttons */}
              <div className="flex flex-wrap gap-2">
                {b.status === 'Pending' && (
                  <>
                    <button 
                      onClick={() => updateJobStatus(b.id, 'Accepted')}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow">
                      Accept Job
                    </button>
                    <button 
                      onClick={() => updateJobStatus(b.id, 'Cancelled')}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-rose-400 rounded-xl text-xs font-bold">
                      Reject
                    </button>
                  </>
                )}
                {b.status === 'Accepted' && (
                  <button 
                    onClick={() => updateJobStatus(b.id, 'In Progress')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow">
                    Start In Progress
                  </button>
                )}
                {b.status === 'In Progress' && (
                  <button 
                    onClick={() => updateJobStatus(b.id, 'Completed')}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow">
                    Mark Completed
                  </button>
                )}
                {b.status === 'Completed' && (
                  <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800">
                    <CheckCheck className="w-4 h-4" />
                    <span>Job Finished</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ====================================================
// ADMIN DASHBOARD
// ====================================================
function AdminDashboard({ providers, setProviders, bookings, showToast, addNotification }) {
  const toggleProviderApproval = (id, newStatus) => {
    setProviders(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    showToast(`Provider status updated to: ${newStatus}`);
    addNotification(`Admin updated provider ${id} to ${newStatus}`);
  };

  return (
    <div className="space-y-8">
      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Total Bookings</div>
          <div className="text-3xl font-black text-indigo-400">{bookings.length}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Approved Providers</div>
          <div className="text-3xl font-black text-emerald-400">{providers.filter(p => p.status === 'Approved').length}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Pending Approvals</div>
          <div className="text-3xl font-black text-amber-400">{providers.filter(p => p.status === 'Pending').length}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Platform Revenue</div>
          <div className="text-3xl font-black text-blue-400">Rs. 18,500</div>
        </div>
      </div>

      {/* Provider Approvals Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-6 flex items-center space-x-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          <span>Provider Onboarding & Approval Queue</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase text-xs">
                <th className="pb-4">Provider Name</th>
                <th className="pb-4">Service</th>
                <th className="pb-4">Area</th>
                <th className="pb-4">Price Range</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {providers.map(p => (
                <tr key={p.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-4 font-bold text-white flex items-center space-x-3">
                    <img src={p.avatar} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <span>{p.name}</span>
                  </td>
                  <td className="py-4 text-indigo-300">{p.service}</td>
                  <td className="py-4 text-slate-400">{p.area}</td>
                  <td className="py-4 text-slate-300">{p.priceRange}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      p.status === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4">
                    {p.status === 'Pending' ? (
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => toggleProviderApproval(p.id, 'Approved')}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow">
                          Approve
                        </button>
                        <button 
                          onClick={() => toggleProviderApproval(p.id, 'Rejected')}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-rose-400 rounded-xl text-xs font-bold">
                          Reject
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => toggleProviderApproval(p.id, 'Pending')}
                        className="text-xs text-slate-400 hover:text-white underline">
                        Revoke Approval
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ====================================================
// MODALS (Booking, Doc Upload, Review)
// ====================================================
function BookingModal({ provider, currentUser, onClose, onBook }) {
  const [slot, setSlot] = useState('Tomorrow, 02:00 PM');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trackingNo = 'SH-2026-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: 'b_' + Date.now(),
      trackingNo,
      customerEmail: currentUser ? currentUser.email : 'customer@sahulat.pk',
      customerName: currentUser ? currentUser.name : 'Zainab Khan',
      providerId: provider.id,
      providerName: provider.name,
      service: provider.service,
      area: provider.area,
      slot,
      status: 'Pending',
      amount: provider.priceRange.split('-')[0].trim() || 'Rs. 2,000',
      notes,
      documentUrl: null,
      rating: null,
      review: null,
      createdAt: '2026-06-06 12:00'
    };
    onBook(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold mb-2">Book Service</h3>
        <p className="text-sm text-indigo-400 font-semibold mb-6">{provider.name} ({provider.service})</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Preferred Time Slot</label>
            <select value={slot} onChange={e => setSlot(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
              <option>Today, 04:00 PM</option>
              <option>Tomorrow, 10:00 AM</option>
              <option>Tomorrow, 02:00 PM</option>
              <option>Day After, 11:00 AM</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Job Description / Notes</label>
            <textarea rows="3" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Describe your issue or requirements..." className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"></textarea>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span>Estimated Fee:</span>
              <strong className="text-emerald-400">{provider.priceRange}</strong>
            </div>
            <div className="flex justify-between">
              <span>Tracking Number:</span>
              <strong className="text-indigo-300 font-mono">Auto-Generated on Confirm</strong>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition">
            Confirm & Create Booking
          </button>
        </form>
      </div>
    </div>
  );
}

function DocUploadModal({ booking, onClose, onUpload }) {
  const [fileName, setFileName] = useState('issue_photo_2026.jpg');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold mb-2">Upload Booking Document</h3>
        <p className="text-sm text-slate-400 mb-6">Attach a photo or receipt for tracking <strong className="text-indigo-300 font-mono">{booking.trackingNo}</strong></p>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center bg-slate-950">
            <Upload className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-200">{fileName}</p>
            <p className="text-xs text-slate-500 mt-1">Supports PNG, JPG, PDF up to 10MB</p>
          </div>

          <button onClick={() => onUpload(fileName)} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition">
            Upload to Secure Storage
          </button>
        </div>
      </div>
    </div>
  );
}

function ReviewModal({ booking, onClose, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('Amazing service, highly professional!');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold mb-2">Rate & Review Provider</h3>
        <p className="text-sm text-slate-400 mb-6">For booking <strong className="text-indigo-300 font-mono">{booking.trackingNo}</strong> ({booking.providerName})</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Rating (1 to 5 Stars)</label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRating(num)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg transition border ${rating >= num ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400' : 'bg-slate-950 border-slate-800 text-slate-600'}`}>
                  ★ {num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Review Comments</label>
            <textarea rows="3" value={comment} onChange={e => setComment(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"></textarea>
          </div>

          <button onClick={() => onSubmit(rating, comment)} className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/30 transition">
            Submit Rating
          </button>
        </div>
      </div>
    </div>
  );
}