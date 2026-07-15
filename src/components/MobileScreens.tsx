import React, { useState } from 'react';
import { 
  Project, DailyReport, ProgressItem, MaterialRequest, UserProfile, ActivityItem, MaterialRequestItem 
} from '../types';
import { 
  Building2, MapPin, Layers, Calendar, Cloud, Users, FileText, ChevronRight, 
  Plus, Trash2, Camera, Check, AlertCircle, ShoppingCart, User, LogOut, ArrowLeft, 
  Clock, CheckCircle2, ChevronDown, CheckCircle, AlertTriangle, FileSpreadsheet, Send
} from 'lucide-react';

// Preset construction photos for camera simulation
const PRESET_PHOTOS = [
  { id: 'p1', name: 'Pengecoran Beton', url: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400' },
  { id: 'p2', name: 'Pemasangan Keramik', url: 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=400' },
  { id: 'p3', name: 'Instalasi Kabel & Panel', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { id: 'p4', name: 'Pembesian Kolom', url: 'https://images.unsplash.com/photo-1513828742140-ccaa34f3bfc1?auto=format&fit=crop&q=80&w=400' },
  { id: 'p5', name: 'Plesteran Dinding', url: 'https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&q=80&w=400' }
];

// Helper to get relative date string (Indonesian)
export const getIndoDate = (dateStr: string) => {
  const d = new Date(dateStr);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

// ==========================================
// 1. BOTTOM NAVIGATION
// ==========================================
interface BottomNavProps {
  activeTab: 'home' | 'reports' | 'progress' | 'material' | 'profile';
  setActiveTab: (tab: 'home' | 'reports' | 'progress' | 'material' | 'profile') => void;
  pendingReportsCount: number;
  pendingMRCount: number;
}

export function BottomNavigation({ activeTab, setActiveTab, pendingReportsCount, pendingMRCount }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Building2, badge: undefined },
    { id: 'reports', label: 'Laporan', icon: FileSpreadsheet, badge: pendingReportsCount },
    { id: 'progress', label: 'Progress', icon: Layers, badge: undefined },
    { id: 'material', label: 'Material', icon: ShoppingCart, badge: pendingMRCount },
    { id: 'profile', label: 'Profil', icon: User, badge: undefined }
  ] as const;

  return (
    <div className="bg-slate-900 border-t border-slate-800 px-2 py-1.5 flex justify-around items-center text-white sticky bottom-0 z-30 select-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center justify-center flex-1 py-1 relative transition active:scale-95 cursor-pointer"
          >
            <div className={`p-1.5 rounded-xl transition ${isActive ? 'bg-amber-500 text-slate-950 scale-105' : 'text-slate-400 hover:text-slate-200'}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className={`text-[9px] font-medium mt-0.5 tracking-tight ${isActive ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
              {tab.label}
            </span>
            {tab.badge && tab.badge > 0 ? (
              <span className="absolute top-0 right-3 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-slate-900 animate-pulse">
                {tab.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// 2. LOGIN SCREEN
// ==========================================
interface LoginScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('budi.hartono@fieldconstruct.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email/No HP dan Kata Sandi wajib diisi!');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate short network delay
    setTimeout(() => {
      setLoading(false);
      if (
        (email === 'budi.hartono@fieldconstruct.com' || email === '081234567890') &&
        password === 'password123'
      ) {
        onLoginSuccess({
          name: 'Budi Hartono',
          role: 'Site Supervisor / Mandor',
          email: 'budi.hartono@fieldconstruct.com',
          phone: '0812-3456-7890',
          photoUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200'
        });
      } else {
        setError('Kredensial salah! Gunakan sandi default.');
      }
    }, 700);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-slate-950 text-white">
      <div className="my-auto space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Building2 className="w-9 h-9 text-slate-950 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-black tracking-tight font-sans">FIELDCONSTRUCT</h1>
          <p className="text-xs text-slate-400 max-w-[280px] mx-auto leading-relaxed">
            Sistem Pencatatan & Pengajuan Lapangan Real-time Mandor Konstruksi
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3 rounded-xl flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email atau Nomor HP</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
              placeholder="budi.hartono@fieldconstruct.com"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kata Sandi</label>
              <span className="text-[10px] text-amber-500 cursor-pointer">Lupa?</span>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold py-3.5 px-4 rounded-xl text-sm transition shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2 cursor-pointer"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                <span>Menghubungkan...</span>
              </span>
            ) : (
              <span>Masuk Sekarang</span>
            )}
          </button>
        </form>
      </div>

      {/* Demo Credentials Hint */}
      <div className="bg-slate-900/60 border border-slate-800/60 p-3 rounded-xl text-center space-y-1 mt-4">
        <div className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-mono">Kredensial Demo</div>
        <div className="text-[11px] text-slate-400">
          Email: <span className="text-slate-200 font-mono">budi.hartono@fieldconstruct.com</span>
        </div>
        <div className="text-[11px] text-slate-400">
          Sandi: <span className="text-slate-200 font-mono">password123</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. PROJECT LIST SCREEN
// ==========================================
interface ProjectListScreenProps {
  projects: Project[];
  onSelectProject: (proj: Project) => void;
  user: UserProfile;
}

export function ProjectListScreen({ projects, onSelectProject, user }: ProjectListScreenProps) {
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Berjalan' | 'Selesai' | 'Perencanaan'>('Semua');

  const filteredProjects = projects.filter(
    (p) => statusFilter === 'Semua' || p.status === statusFilter
  );

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white p-4 space-y-4">
      {/* Mini Profile Header */}
      <div className="flex items-center justify-between bg-slate-900/50 p-3 rounded-xl border border-slate-800/80">
        <div className="flex items-center space-x-3">
          <img
            src={user.photoUrl}
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-amber-500 object-cover"
          />
          <div>
            <div className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Selamat Datang</div>
            <div className="text-sm font-bold text-slate-200">{user.name}</div>
          </div>
        </div>
        <span className="text-[9px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded font-mono font-bold border border-amber-500/20">
          MANDOR
        </span>
      </div>

      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold tracking-tight">Pilih Proyek Aktif</h2>
        <p className="text-xs text-slate-400">Silahkan pilih proyek konstruksi yang sedang Anda awasi hari ini.</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1.5 overflow-x-auto pb-1">
        {(['Semua', 'Berjalan', 'Perencanaan', 'Selesai'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              statusFilter === status
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="flex-1 space-y-3 overflow-y-auto pr-0.5 pb-6">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-sm">
            Tidak ada proyek dengan status ini.
          </div>
        ) : (
          filteredProjects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="w-full text-left bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 hover:bg-slate-900 p-5 rounded-[20px] flex flex-col justify-between space-y-3.5 transition group active:scale-[0.98] cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-start">
                  <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-mono uppercase tracking-wider ${
                    proj.status === 'Berjalan' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                    proj.status === 'Perencanaan' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-slate-700/30 text-slate-400 border border-slate-700/30'
                  }`}>
                    {proj.status}
                  </span>
                  <div className="text-slate-500 group-hover:text-amber-500 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-base font-extrabold text-slate-100 group-hover:text-amber-400 transition leading-snug">
                  {proj.name}
                </h3>
                <div className="flex items-center text-xs text-slate-400 space-x-1">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-500" />
                  <span className="truncate">{proj.location}</span>
                </div>
              </div>

              {proj.status !== 'Perencanaan' && (
                <div className="space-y-1.5 pt-1 border-t border-slate-800/60 w-full">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400 font-medium">Progres Fisik</span>
                    <span className="font-bold text-slate-200 font-mono">{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full"
                      style={{ width: `${proj.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. PROJECT DASHBOARD (HOME)
// ==========================================
interface ProjectDashboardProps {
  project: Project;
  dailyReports: DailyReport[];
  materialRequests: MaterialRequest[];
  progressItems: ProgressItem[];
  setActiveTab: (tab: 'home' | 'reports' | 'progress' | 'material' | 'profile') => void;
  onCreateReportShortcut: () => void;
  onCreateMRShortcut: () => void;
  onUpdateProgressShortcut: () => void;
}

export function ProjectDashboardScreen({
  project,
  dailyReports,
  materialRequests,
  progressItems,
  setActiveTab,
  onCreateReportShortcut,
  onCreateMRShortcut,
  onUpdateProgressShortcut
}: ProjectDashboardProps) {
  // Check if today's report exists
  const todayStr = '2026-07-15'; // system fixed date for demo sync
  const todayReport = dailyReports.find(
    (r) => r.projectId === project.id && r.date === todayStr
  );

  const pendingMRs = materialRequests.filter(
    (m) => m.projectId === project.id && m.status === 'Menunggu Persetujuan'
  );

  // Workers count simulation
  const totalWorkersToday = todayReport ? todayReport.workersCount : 0;

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white p-4 space-y-4">
      {/* Header Project Title */}
      <div className="space-y-1 px-1">
        <div className="flex items-center text-amber-500 text-[10px] space-x-1 uppercase tracking-wider font-extrabold font-mono">
          <Building2 className="w-3.5 h-3.5" />
          <span>Project Workspace</span>
        </div>
        <h1 className="text-xl font-black text-slate-100 leading-tight truncate">
          {project.name}
        </h1>
        <p className="text-[11px] text-slate-400 flex items-center font-mono">
          <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
          Hari Ini: {getIndoDate(todayStr)}
        </p>
      </div>

      {/* Bento Item Hero: Alert Banner / Daily Report Status */}
      {!todayReport ? (
        <div className="bento-item accent-orange flex flex-col justify-between p-4 min-h-[130px] relative overflow-hidden group">
          <div className="absolute -top-3 -right-3 p-4 opacity-15 group-hover:scale-110 transition-transform duration-300">
            <AlertCircle className="w-24 h-24 text-white" />
          </div>
          <div className="z-10">
            <span className="tag">Hari Ini</span>
            <h2 className="text-base font-bold leading-tight">Laporan Belum Dibuat</h2>
            <p className="text-[11px] text-white/90 leading-snug mt-1 max-w-[85%]">
              Segera ajukan laporan cuaca, pekerja & aktivitas site agar PM dapat menyetujui progres.
            </p>
          </div>
          <button
            onClick={onCreateReportShortcut}
            className="mt-3 bg-white/20 hover:bg-white/30 text-white font-extrabold py-2 px-3.5 rounded-xl text-xs transition flex items-center justify-center space-x-1.5 self-start cursor-pointer border border-white/10 active:scale-95"
          >
            <span>Buat Sekarang</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="bento-item accent-purple flex flex-col justify-between p-4 min-h-[130px] relative overflow-hidden group">
          <div className="absolute -top-3 -right-3 p-4 opacity-15 group-hover:scale-110 transition-transform duration-300">
            <CheckCircle className="w-24 h-24 text-white" />
          </div>
          <div className="z-10">
            <span className="tag">Hari Ini</span>
            <h2 className="text-base font-bold leading-tight">Laporan Terkirim</h2>
            <p className="text-[11px] text-white/90 leading-snug mt-1 max-w-[85%]">
              Laporan hari ini telah diajukan dengan status: <span className="font-extrabold underline">{todayReport.status}</span>.
            </p>
          </div>
          <div className="mt-3 flex items-center text-[10px] text-white/95 font-mono z-10">
            <Clock className="w-3.5 h-3.5 mr-1" />
            <span>Menunggu approval web portal</span>
          </div>
        </div>
      )}

      {/* KPI Cards Bento Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Row 1: Progres (Spans 2 cols) */}
        <div className="bento-item flex flex-col justify-between col-span-2">
          <div className="flex justify-between items-start">
            <div>
              <span className="tag tag-purple">Fisik Progres</span>
              <p className="text-3xl font-black text-white font-mono leading-none mt-1">{project.progress}%</p>
              <p className="text-[10px] text-slate-400 mt-1">Keseluruhan Volume Terpasang</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
              <Layers className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
            <div className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full" style={{ width: `${project.progress}%` }}></div>
          </div>
        </div>

        {/* Row 2, Col 1: Pekerja */}
        <div className="bento-item flex flex-col justify-between h-[115px]">
          <div>
            <span className="tag tag-emerald">Tenaga Kerja</span>
            <p className="text-2xl font-black text-emerald-400 font-mono mt-1">
              {totalWorkersToday > 0 ? `${totalWorkersToday}` : '--'}
            </p>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400">
            <span>Pekerja Site</span>
            <span className="font-mono bg-emerald-500/15 text-emerald-400 px-1.5 py-0.5 rounded text-[8px] font-bold">ORANG</span>
          </div>
        </div>

        {/* Row 2, Col 2: MR Pending */}
        <div className="bento-item flex flex-col justify-between h-[115px]">
          <div>
            <span className="tag tag-orange">Logistik</span>
            <p className="text-2xl font-black text-amber-500 font-mono mt-1">{pendingMRs.length}</p>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400">
            <span>MR Pending</span>
            <span className="font-mono bg-amber-500/15 text-amber-400 px-1.5 py-0.5 rounded text-[8px] font-bold">REQUEST</span>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS BUTTONS */}
      <div className="space-y-2">
        <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider px-1">Aksi Cepat Lapangan</h3>
        <div className="grid grid-cols-1 gap-2.5">
          
          <button
            onClick={onCreateReportShortcut}
            className="bento-item flex items-center justify-between hover:border-amber-500/40 hover:bg-slate-900/40 transition active:scale-[0.98] cursor-pointer text-left"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
                <FileSpreadsheet className="w-5.5 h-5.5 text-amber-500" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Buat Laporan Harian</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Cuaca, tenaga kerja, kendala & aktivitas site</div>
              </div>
            </div>
            <Plus className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={onUpdateProgressShortcut}
            className="bento-item flex items-center justify-between hover:border-sky-500/40 hover:bg-slate-900/40 transition active:scale-[0.98] cursor-pointer text-left"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center border border-sky-500/20">
                <Layers className="w-5.5 h-5.5 text-sky-400" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Update Progres Pekerjaan</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Suntik volume terpasang real-time BOQ</div>
              </div>
            </div>
            <Plus className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={onCreateMRShortcut}
            className="bento-item flex items-center justify-between hover:border-emerald-500/40 hover:bg-slate-900/40 transition active:scale-[0.98] cursor-pointer text-left"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <ShoppingCart className="w-5.5 h-5.5 text-emerald-400" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">Permintaan Material Baru</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Ajukan material dari gudang pusat</div>
              </div>
            </div>
            <Plus className="w-4 h-4 text-slate-400" />
          </button>

        </div>
      </div>

      {/* Brief Status Logs */}
      <div className="flex-1 flex flex-col space-y-2 min-h-0 pb-6">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Aktivitas Terakhir</h3>
          <span className="text-[10px] text-amber-500 cursor-pointer font-bold" onClick={() => setActiveTab('reports')}>Lihat Semua</span>
        </div>
        <div className="bento-item flex-1 overflow-y-auto space-y-3">
          {dailyReports.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs">Belum ada riwayat laporan harian</div>
          ) : (
            dailyReports.slice(0, 3).map((r) => (
              <div key={r.id} className="flex justify-between items-center text-xs pb-2.5 border-b border-slate-800/60 last:border-b-0 last:pb-0">
                <div className="space-y-0.5 max-w-[70%]">
                  <span className="font-bold text-slate-200 block truncate">Laporan Harian - {r.date}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{r.activities.length} Pekerjaan · {r.workersCount} Pekerja</span>
                </div>
                <div>
                  {r.status === 'Disetujui' && <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-mono font-bold border border-emerald-500/20">APPROVED</span>}
                  {r.status === 'Terkirim' && <span className="bg-amber-500/10 text-amber-400 text-[9px] px-2 py-0.5 rounded font-mono font-bold border border-amber-500/20">PENDING</span>}
                  {r.status === 'Draft' && <span className="bg-slate-800 text-slate-400 text-[9px] px-2 py-0.5 rounded font-mono font-bold border border-slate-700">DRAFT</span>}
                  {r.status === 'Revisi' && <span className="bg-red-500/10 text-red-400 text-[9px] px-2 py-0.5 rounded font-mono font-bold border border-red-500/20">REVISI</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. DAILY REPORT SCREEN (LIST + FORM + DETAIL)
// ==========================================
interface DailyReportScreenProps {
  project: Project;
  dailyReports: DailyReport[];
  progressItems: ProgressItem[];
  onCreateReport: (report: Omit<DailyReport, 'id' | 'projectId' | 'createdBy'>) => void;
  onUpdateReport: (report: DailyReport) => void;
}

export function DailyReportScreen({
  project,
  dailyReports,
  progressItems,
  onCreateReport,
  onUpdateReport
}: DailyReportScreenProps) {
  const [view, setView] = useState<'list' | 'create' | 'detail'>('list');
  const [selectedReport, setSelectedReport] = useState<DailyReport | null>(null);

  // Form states
  const [date, setDate] = useState('2026-07-15');
  const [weather, setWeather] = useState<'Cerah' | 'Berawan' | 'Hujan' | 'Badai'>('Cerah');
  const [siteNotes, setSiteNotes] = useState('');
  const [workersCount, setWorkersCount] = useState(30);
  const [issues, setIssues] = useState('');
  const [actionPlan, setActionPlan] = useState('');
  
  // Activities in form
  const [formActivities, setFormActivities] = useState<Omit<ActivityItem, 'id'>[]>([
    { jobItem: progressItems[0]?.name || '', location: '', volume: 0, unit: progressItems[0]?.unit || 'm³', status: 'Berjalan', photoUrl: '' }
  ]);

  // Camera simulator state
  const [cameraTargetIndex, setCameraTargetIndex] = useState<number | null>(null);
  const [showCameraModal, setShowCameraModal] = useState(false);

  const handleOpenCreate = () => {
    setDate('2026-07-15');
    setWeather('Cerah');
    setSiteNotes('');
    setWorkersCount(32);
    setIssues('');
    setActionPlan('');
    // Prep one empty row
    setFormActivities([
      { jobItem: progressItems[0]?.name || '', location: 'Area Blok A Lantai 3', volume: 10, unit: progressItems[0]?.unit || 'm³', status: 'Berjalan', photoUrl: '' }
    ]);
    setView('create');
  };

  const handleAddActivityRow = () => {
    setFormActivities([
      ...formActivities,
      { jobItem: progressItems[0]?.name || '', location: '', volume: 0, unit: progressItems[0]?.unit || 'm³', status: 'Berjalan', photoUrl: '' }
    ]);
  };

  const handleRemoveActivityRow = (index: number) => {
    if (formActivities.length === 1) return;
    const updated = [...formActivities];
    updated.splice(index, 1);
    setFormActivities(updated);
  };

  const handleActivityChange = (index: number, field: keyof Omit<ActivityItem, 'id'>, value: any) => {
    const updated = [...formActivities];
    updated[index] = {
      ...updated[index],
      [field]: value
    };

    // If changing the jobItem, automatically update the matching unit
    if (field === 'jobItem') {
      const match = progressItems.find(p => p.name === value);
      if (match) {
        updated[index].unit = match.unit;
      }
    }
    setFormActivities(updated);
  };

  const triggerCameraMock = (index: number) => {
    setCameraTargetIndex(index);
    setShowCameraModal(true);
  };

  const handleSelectMockPhoto = (url: string) => {
    if (cameraTargetIndex !== null) {
      handleActivityChange(cameraTargetIndex, 'photoUrl', url);
    }
    setShowCameraModal(false);
    setCameraTargetIndex(null);
  };

  const handleSaveDraft = () => {
    // Generate valid structure
    const activitiesWithIds: ActivityItem[] = formActivities.map((act, i) => ({
      ...act,
      id: `act-form-${Date.now()}-${i}`
    }));

    onCreateReport({
      date,
      weather,
      siteNotes,
      workersCount,
      activities: activitiesWithIds,
      issues,
      actionPlan,
      status: 'Draft'
    });
    setView('list');
  };

  const handleKirimReport = () => {
    const activitiesWithIds: ActivityItem[] = formActivities.map((act, i) => ({
      ...act,
      id: `act-form-${Date.now()}-${i}`
    }));

    onCreateReport({
      date,
      weather,
      siteNotes,
      workersCount,
      activities: activitiesWithIds,
      issues,
      actionPlan,
      status: 'Terkirim'
    });
    setView('list');
  };

  const handleOpenDetail = (rep: DailyReport) => {
    setSelectedReport(rep);
    setView('detail');
  };

  const handleEditDraft = (rep: DailyReport) => {
    setSelectedReport(rep);
    setDate(rep.date);
    setWeather(rep.weather);
    setSiteNotes(rep.siteNotes || '');
    setWorkersCount(rep.workersCount);
    setIssues(rep.issues);
    setActionPlan(rep.actionPlan || '');
    setFormActivities(rep.activities.map(act => ({
      jobItem: act.jobItem,
      location: act.location,
      volume: act.volume,
      unit: act.unit,
      status: act.status,
      photoUrl: act.photoUrl || ''
    })));
    setView('create');
  };

  // filter reports of current project
  const currentProjectReports = dailyReports.filter((r) => r.projectId === project.id);

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white select-none">
      {/* List View */}
      {view === 'list' && (
        <div className="flex-1 flex flex-col p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Laporan Harian</h2>
              <p className="text-xs text-slate-400">Arsip pencatatan aktivitas harian proyek</p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold p-2.5 rounded-xl shadow-lg transition flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pb-6">
            {currentProjectReports.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                Belum ada laporan dibuat. Ketuk tombol '+' untuk mulai pencatatan harian.
              </div>
            ) : (
              currentProjectReports.slice().reverse().map((rep) => (
                <button
                  key={rep.id}
                  onClick={() => handleOpenDetail(rep)}
                  className="w-full text-left bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 hover:border-slate-700 p-4 rounded-2xl flex flex-col space-y-2.5 transition active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-sm font-bold text-slate-100">{getIndoDate(rep.date)}</span>
                    <div>
                      {rep.status === 'Draft' && <span className="bg-slate-800 text-slate-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-slate-700 uppercase">DRAFT</span>}
                      {rep.status === 'Terkirim' && <span className="bg-amber-500/10 text-amber-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-amber-500/20 uppercase">TERKIRIM</span>}
                      {rep.status === 'Disetujui' && <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-emerald-500/20 uppercase">DISETUJUI</span>}
                      {rep.status === 'Revisi' && <span className="bg-red-500/10 text-red-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-red-500/20 uppercase">REVISI</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs text-slate-400">
                    <div className="flex items-center space-x-1">
                      <Cloud className="w-3.5 h-3.5 text-slate-500" />
                      <span>Cuaca: <strong className="text-slate-300">{rep.weather}</strong></span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-slate-500" />
                      <span>Tenaga: <strong className="text-slate-300">{rep.workersCount} orang</strong></span>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 line-clamp-1 border-t border-slate-800/60 pt-2 w-full">
                    Aktivitas: <span className="text-slate-300 font-medium">{rep.activities.map(a => a.jobItem).join(', ')}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Create / Form View */}
      {view === 'create' && (
        <div className="flex-1 flex flex-col bg-slate-950">
          {/* Form Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-200 p-1 flex items-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">Batal</span>
            </button>
            <span className="text-sm font-extrabold text-slate-200">
              {selectedReport?.status === 'Draft' || selectedReport?.status === 'Revisi' ? 'Edit Laporan' : 'Laporan Baru'}
            </span>
            <div className="w-10"></div>
          </div>

          {/* Form Fields */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12">
            
            {selectedReport?.status === 'Revisi' && selectedReport.actionPlan && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl space-y-1">
                <div className="flex items-center space-x-2 text-red-400 text-xs font-extrabold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>CATATAN REVISI PM</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed italic">
                  "{selectedReport.actionPlan}"
                </p>
              </div>
            )}

            {/* Date Pick */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tanggal Laporan</label>
                <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 font-bold font-mono">
                  {date}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kondisi Cuaca</label>
                <select
                  value={weather}
                  onChange={(e) => setWeather(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 font-bold outline-none focus:border-amber-500"
                >
                  <option value="Cerah">Cerah ☀️</option>
                  <option value="Berawan">Berawan ☁️</option>
                  <option value="Hujan">Hujan 🌧️</option>
                  <option value="Badai">Badai ⛈️</option>
                </select>
              </div>
            </div>

            {/* Workers Count */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Jumlah Tenaga Kerja Lapangan (Orang)</label>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setWorkersCount(Math.max(1, workersCount - 1))}
                  className="w-10 h-10 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl font-bold flex items-center justify-center text-lg active:scale-90 cursor-pointer"
                >
                  -
                </button>
                <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl py-2.5 text-center text-sm font-black text-slate-100 font-mono">
                  {workersCount} Pekerja
                </div>
                <button
                  type="button"
                  onClick={() => setWorkersCount(workersCount + 1)}
                  className="w-10 h-10 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl font-bold flex items-center justify-center text-lg active:scale-90 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Dynamic Activity Rows */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Aktivitas & Output Fisik</label>
                <button
                  type="button"
                  onClick={handleAddActivityRow}
                  className="text-amber-500 hover:text-amber-400 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Baris</span>
                </button>
              </div>

              {formActivities.map((act, index) => (
                <div key={index} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3.5 space-y-2.5 relative">
                  {formActivities.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveActivityRow(index)}
                      className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <span className="text-[9px] font-mono text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                    Aktivitas #{index + 1}
                  </span>

                  {/* Job Item Select */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Item Pekerjaan BOQ</span>
                    <select
                      value={act.jobItem}
                      onChange={(e) => handleActivityChange(index, 'jobItem', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-200 outline-none"
                    >
                      {progressItems.map(p => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Location and Status */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Zona / Lokasi Spesifik</span>
                      <input
                        type="text"
                        value={act.location}
                        onChange={(e) => handleActivityChange(index, 'location', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 outline-none"
                        placeholder="mis. Kolom 2-B barat"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Status Pekerjaan</span>
                      <select
                        value={act.status}
                        onChange={(e) => handleActivityChange(index, 'status', e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 outline-none"
                      >
                        <option value="Berjalan">Berjalan ⚡</option>
                        <option value="Selesai">Selesai ✅</option>
                        <option value="Tertunda">Tertunda ⚠️</option>
                      </select>
                    </div>
                  </div>

                  {/* Volume and Photo */}
                  <div className="grid grid-cols-2 gap-2 items-end">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Volume Capaian ({act.unit})</span>
                      <div className="relative">
                        <input
                          type="number"
                          value={act.volume}
                          onChange={(e) => handleActivityChange(index, 'volume', Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-2.5 pr-8 py-1.5 text-xs text-slate-100 outline-none font-mono font-bold"
                        />
                        <span className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-[10px] text-slate-400 font-bold">{act.unit}</span>
                      </div>
                    </div>

                    {/* Camera Trigger */}
                    <div>
                      {act.photoUrl ? (
                        <div className="relative rounded-xl overflow-hidden aspect-[4/2.5] border border-slate-800">
                          <img src={act.photoUrl} alt="Visual Field" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => triggerCameraMock(index)}
                            className="absolute inset-0 bg-black/50 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider hover:bg-black/60 transition cursor-pointer"
                          >
                            Ganti Foto
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => triggerCameraMock(index)}
                          className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-[10px] font-bold text-amber-500 flex items-center justify-center space-x-1.5 active:scale-95 transition cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>Ambil Kamera</span>
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Site Notes */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Catatan Lapangan & Kejadian Khusus</label>
              <textarea
                value={siteNotes}
                onChange={(e) => setSiteNotes(e.target.value)}
                rows={2}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500"
                placeholder="mis. Kejadian penting, pengujian material, kunjungan tamu owner..."
              />
            </div>

            {/* Obstacles & Problem */}
            <div className="space-y-2.5 border-t border-slate-800/60 pt-3">
              <label className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">⚠️ KENDALA & MASALAH LAPANGAN</label>
              
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Deskripsi Kendala (Jika Ada)</span>
                <textarea
                  value={issues}
                  onChange={(e) => setIssues(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500"
                  placeholder="Ketik kendala di lapangan, cuaca buruk ekstrem, keterlambatan material..."
                />
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Rencana Tindakan / Tindak Lanjut</span>
                <textarea
                  value={actionPlan}
                  onChange={(e) => setActionPlan(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 outline-none focus:border-amber-500"
                  placeholder="mis. Pengalihan regu pekerja, lembur, pengerjaan area indoor..."
                />
              </div>
            </div>

            {/* Actions CTA */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="py-3.5 bg-slate-900 hover:bg-slate-850 active:bg-slate-950 text-slate-300 text-xs font-bold rounded-xl border border-slate-800 flex items-center justify-center space-x-1 transition cursor-pointer"
              >
                <span>Simpan Draft</span>
              </button>
              <button
                type="button"
                onClick={handleKirimReport}
                className="py-3.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 text-xs font-black rounded-xl shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Laporan</span>
              </button>
            </div>

          </div>

          {/* Camera Simulator Modal */}
          {showCameraModal && (
            <div className="absolute inset-0 bg-black/85 flex flex-col justify-end z-50 p-4">
              <div className="bg-slate-900 rounded-3xl p-5 space-y-4 max-h-[80%] overflow-y-auto">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-200">Simulasi Kamera HP Mandor</h3>
                    <p className="text-[10px] text-slate-500">Pilih foto lokasi nyata konstruksi di bawah ini:</p>
                  </div>
                  <button
                    onClick={() => setShowCameraModal(false)}
                    className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {PRESET_PHOTOS.map((photo) => (
                    <button
                      key={photo.id}
                      onClick={() => handleSelectMockPhoto(photo.url)}
                      className="group relative rounded-2xl overflow-hidden aspect-video border border-slate-800 hover:border-amber-500 transition cursor-pointer text-left"
                    >
                      <img src={photo.url} alt={photo.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-2">
                        <span className="text-[9px] font-bold text-white">{photo.name}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="text-[10px] text-slate-500 text-center leading-relaxed">
                  * Pada HP fisik, tombol ini membuka kamera perangkat untuk menjepret langsung di tempat kerja.
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Detail View */}
      {view === 'detail' && selectedReport && (
        <div className="flex-1 flex flex-col bg-slate-950">
          {/* Detail Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-200 p-1 flex items-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">Kembali</span>
            </button>
            <span className="text-sm font-extrabold text-slate-200">Detail Laporan Harian</span>
            <div>
              {selectedReport.status === 'Draft' ? (
                <button
                  onClick={() => handleEditDraft(selectedReport)}
                  className="text-xs font-bold text-amber-500 hover:text-amber-400 cursor-pointer"
                >
                  Edit
                </button>
              ) : selectedReport.status === 'Revisi' ? (
                <button
                  onClick={() => handleEditDraft(selectedReport)}
                  className="text-xs font-bold text-red-400 hover:text-red-300 underline cursor-pointer"
                >
                  Perbaiki
                </button>
              ) : (
                <div className="w-6"></div>
              )}
            </div>
          </div>

          {/* Details Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 text-xs">
            
            {/* Status Bar Banner */}
            <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
              selectedReport.status === 'Disetujui' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
              selectedReport.status === 'Terkirim' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
              selectedReport.status === 'Revisi' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
              'bg-slate-900 border-slate-850 text-slate-400'
            }`}>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider">Status Dokumen</span>
                <div className="text-xs font-black uppercase font-mono">
                  {selectedReport.status === 'Draft' ? 'Draft Lokal di HP' :
                   selectedReport.status === 'Terkirim' ? 'Menunggu Review PM' :
                   selectedReport.status === 'Disetujui' ? 'Disetujui Project Manager' :
                   'Ditolak / Perlu Revisi'}
                </div>
              </div>
              <div className="font-mono text-right text-[10px] font-bold">
                {selectedReport.status}
              </div>
            </div>

            {selectedReport.status === 'Revisi' && selectedReport.actionPlan && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">⚠️ Alasan Revisi dari PM:</span>
                <p className="text-slate-300 italic">"{selectedReport.actionPlan}"</p>
              </div>
            )}

            {/* Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Tanggal Kerja:</span>
                <span className="font-extrabold text-slate-200">{getIndoDate(selectedReport.date)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 block">Cuaca Lapangan</span>
                  <span className="font-semibold text-slate-300">{selectedReport.weather}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Jumlah Pekerja</span>
                  <span className="font-semibold text-slate-300">{selectedReport.workersCount} Orang</span>
                </div>
              </div>
              {selectedReport.siteNotes && (
                <div className="pt-2 border-t border-slate-800/60">
                  <span className="text-slate-500 block">Catatan Supervisor:</span>
                  <p className="text-slate-300 italic leading-relaxed mt-0.5">{selectedReport.siteNotes}</p>
                </div>
              )}
            </div>

            {/* Activities List */}
            <div className="space-y-2.5">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Output Fisik yang Dilaporkan</h3>
              {selectedReport.activities.map((act) => (
                <div key={act.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-bold text-slate-200 leading-snug">{act.jobItem}</h4>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">{act.location}</span>
                    </div>
                    <span className={`text-[9px] px-2 py-0.5 rounded font-bold font-mono ${
                      act.status === 'Selesai' ? 'bg-emerald-500/10 text-emerald-400' :
                      act.status === 'Berjalan' ? 'bg-sky-500/10 text-sky-400' :
                      'bg-amber-500/10 text-amber-400'
                    }`}>
                      {act.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-800/60">
                    <span className="text-slate-400">Volume Terpasang:</span>
                    <span className="font-bold text-slate-100 font-mono text-sm">
                      {act.volume} {act.unit}
                    </span>
                  </div>

                  {act.photoUrl && (
                    <div className="mt-2.5 rounded-xl overflow-hidden aspect-video border border-slate-850">
                      <img src={act.photoUrl} alt="Visual Field" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Obstacles Block if present */}
            {selectedReport.issues && (
              <div className="bg-red-500/5 border border-red-500/15 rounded-2xl p-4 space-y-2">
                <span className="text-red-400 font-bold uppercase tracking-wider text-[10px] block">⚠️ Kendala yang Dialami</span>
                <p className="text-slate-300 leading-relaxed italic">"{selectedReport.issues}"</p>
                {selectedReport.actionPlan && selectedReport.status !== 'Revisi' && (
                  <div className="pt-2 border-t border-slate-800/40 mt-1">
                    <span className="text-slate-500 block">Rencana Tindak Lanjut:</span>
                    <p className="text-slate-300 mt-0.5">{selectedReport.actionPlan}</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 6. PROGRESS SCREEN (BOQ LIST & UPDATE)
// ==========================================
interface ProgressScreenProps {
  project: Project;
  progressItems: ProgressItem[];
  onUpdateVolume: (itemId: string, increment: number, isFinished: boolean) => void;
}

export function ProgressScreen({ project, progressItems, onUpdateVolume }: ProgressScreenProps) {
  const [activeCategory, setActiveCategory] = useState<'Semua' | 'Struktur' | 'Arsitektur' | 'MEP'>('Semua');
  const [updatingItem, setUpdatingItem] = useState<ProgressItem | null>(null);
  const [inputVolume, setInputVolume] = useState(5);
  const [checkFinished, setCheckFinished] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const filteredItems = progressItems.filter(
    (item) => item.projectId === project.id && (activeCategory === 'Semua' || item.category === activeCategory)
  );

  const handleOpenUpdate = (item: ProgressItem) => {
    setUpdatingItem(item);
    setInputVolume(5);
    setCheckFinished(false);
  };

  const handleSaveUpdate = () => {
    if (!updatingItem) return;
    setIsSaving(true);
    
    setTimeout(() => {
      onUpdateVolume(updatingItem.id, inputVolume, checkFinished);
      setIsSaving(false);
      setUpdatingItem(null);
    }, 500);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white select-none">
      
      {updatingItem ? (
        // Update Form View
        <div className="flex-1 flex flex-col bg-slate-950">
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <button onClick={() => setUpdatingItem(null)} className="text-slate-400 hover:text-slate-200 p-1 flex items-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">Kembali</span>
            </button>
            <span className="text-sm font-extrabold text-slate-200">Suntik Progress Fisik</span>
            <div className="w-10"></div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs pb-12">
            <div className="bg-slate-900 border border-slate-850 p-4 rounded-2xl space-y-3">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{updatingItem.category}</span>
              <h3 className="text-sm font-extrabold text-slate-100 leading-snug">{updatingItem.name}</h3>
              
              <div className="flex justify-between text-slate-400 pt-2 border-t border-slate-800">
                <span>Volume Total:</span>
                <span className="font-bold text-slate-200 font-mono">{updatingItem.totalVolume} {updatingItem.unit}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Capaian Kumulatif:</span>
                <span className="font-bold text-slate-200 font-mono">{updatingItem.installedVolume} {updatingItem.unit} ({Math.round((updatingItem.installedVolume / updatingItem.totalVolume) * 100)}%)</span>
              </div>
            </div>

            {/* Input Incremental */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Volume Tambahan Hari Ini</label>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setInputVolume(Math.max(1, inputVolume - 1))}
                  className="w-10 h-10 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl font-bold flex items-center justify-center text-lg active:scale-90 cursor-pointer"
                >
                  -
                </button>
                <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-center text-base font-black text-slate-100 font-mono flex items-center justify-center space-x-1">
                  <span>{inputVolume}</span>
                  <span className="text-xs text-slate-400 font-medium">{updatingItem.unit}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInputVolume(inputVolume + 1)}
                  className="w-10 h-10 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl font-bold flex items-center justify-center text-lg active:scale-90 cursor-pointer"
                >
                  +
                </button>
              </div>
              <p className="text-[10px] text-slate-500 italic mt-1 leading-snug">
                * Kuantitas ini akan langsung diakumulasikan ke volume progres kumulatif proyek.
              </p>
            </div>

            {/* Is Selesai Checkbox */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between active:bg-slate-850 cursor-pointer" onClick={() => setCheckFinished(!checkFinished)}>
              <div className="space-y-0.5 pr-4">
                <span className="text-xs font-bold text-slate-200">Pekerjaan Selesai 100%?</span>
                <p className="text-[10px] text-slate-500">Centang apabila seluruh volume item pekerjaan ini sudah terpasang.</p>
              </div>
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                checkFinished ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-700 bg-slate-950'
              }`}>
                {checkFinished && <Check className="w-4 h-4 stroke-[3]" />}
              </div>
            </div>

            <button
              onClick={handleSaveUpdate}
              disabled={isSaving}
              className="w-full bg-amber-500 hover:bg-amber-400 active:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-black py-4 rounded-xl text-xs transition shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isSaving ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                  <span>Menyimpan Progress...</span>
                </>
              ) : (
                <span>Simpan Progress Fisik</span>
              )}
            </button>
          </div>
        </div>
      ) : (
        // Overview List View
        <div className="flex-1 flex flex-col p-4 space-y-4">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">Monitoring Progres</h2>
            <p className="text-xs text-slate-400">Pagu volume rencana vs capaian riil (BOQ)</p>
          </div>

          {/* Categories Horizontal Tabs */}
          <div className="flex space-x-1.5 overflow-x-auto pb-1">
            {(['Semua', 'Struktur', 'Arsitektur', 'MEP'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pb-6">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                Belum ada item untuk kategori ini.
              </div>
            ) : (
              filteredItems.map((item) => {
                const percent = Math.min(100, Math.round((item.installedVolume / item.totalVolume) * 100));
                return (
                  <div
                    key={item.id}
                    className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 p-4 rounded-2xl space-y-3"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{item.category}</span>
                        <h4 className="font-extrabold text-slate-200 text-sm mt-0.5 leading-snug">{item.name}</h4>
                      </div>
                      <div>
                        {item.status === 'On-track' && <span className="bg-sky-500/10 text-sky-400 text-[9px] px-2 py-0.5 rounded font-bold border border-sky-500/20 font-mono uppercase">On-track</span>}
                        {item.status === 'Ahead' && <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold border border-emerald-500/20 font-mono uppercase">Ahead</span>}
                        {item.status === 'Delay' && <span className="bg-amber-500/10 text-amber-400 text-[9px] px-2 py-0.5 rounded font-bold border border-amber-500/20 font-mono uppercase text-right block">Delay</span>}
                        {item.status === 'Selesai' && <span className="bg-slate-700 text-slate-300 text-[9px] px-2 py-0.5 rounded font-bold border border-slate-600 font-mono uppercase">Selesai</span>}
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1.5 border-t border-slate-800/40">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Capaian Fisik</span>
                        <span className="font-bold text-slate-100 font-mono">{percent}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            item.status === 'Selesai' ? 'bg-slate-400' :
                            percent >= 100 ? 'bg-emerald-500' :
                            item.status === 'Ahead' ? 'bg-emerald-400' :
                            item.status === 'Delay' ? 'bg-amber-500' : 'bg-sky-500'
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-1">
                        <span>Terpasang: <strong>{item.installedVolume} {item.unit}</strong></span>
                        <span>Sisa: <strong>{Math.max(0, item.totalVolume - item.installedVolume)} {item.unit}</strong></span>
                      </div>
                    </div>

                    {item.status !== 'Selesai' && (
                      <button
                        onClick={() => handleOpenUpdate(item)}
                        className="w-full py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-500 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1.5 active:scale-95 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Suntik Progres Lapangan</span>
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 7. MATERIAL REQUEST SCREEN (LIST + CREATE + DETAIL)
// ==========================================
interface MaterialRequestScreenProps {
  project: Project;
  materialRequests: MaterialRequest[];
  progressItems: ProgressItem[];
  onCreateMR: (mr: Omit<MaterialRequest, 'id' | 'projectId' | 'mrNumber' | 'date' | 'createdBy'>) => void;
}

export function MaterialRequestScreen({
  project,
  materialRequests,
  progressItems,
  onCreateMR
}: MaterialRequestScreenProps) {
  const [view, setView] = useState<'list' | 'create' | 'detail'>('list');
  const [selectedMR, setSelectedMR] = useState<MaterialRequest | null>(null);

  // Catalogue options for simulation
  const MATERIAL_CATALOGUE = [
    { name: 'Semen Portland Gresik (50kg)', unit: 'sak' },
    { name: 'Semen Mortar Perekat MU-400 (40kg)', unit: 'sak' },
    { name: 'Pasir Cor Gunung Merapi', unit: 'm³' },
    { name: 'Besi Beton Polos Ø10 SNI (12m)', unit: 'batang' },
    { name: 'Besi Beton Ulir D16 SNI (12m)', unit: 'batang' },
    { name: 'Granite Tile 60x60 Indogress Glossy White', unit: 'dus' },
    { name: 'Kabel Listrik NYM 3x2.5mm² Supreme', unit: 'roll' },
    { name: 'Batu Bata Merah Jumbo Oven', unit: 'pcs' },
    { name: 'Pipa PVC Wavin AW 3 Inch', unit: 'batang' }
  ];

  // Form states
  const [workLocation, setWorkLocation] = useState('');
  const [relatedJob, setRelatedJob] = useState(progressItems[0]?.name || '');
  const [requiredDate, setRequiredDate] = useState('2026-07-20');
  const [formItems, setFormItems] = useState<Omit<MaterialRequestItem, 'id'>[]>([
    { name: MATERIAL_CATALOGUE[0].name, quantity: 50, unit: MATERIAL_CATALOGUE[0].unit, notes: 'Sesuai standard spesifikasi struktur' }
  ]);

  const handleOpenCreate = () => {
    setWorkLocation('Area Zona C Lantai 3');
    setRelatedJob(progressItems[0]?.name || '');
    setRequiredDate('2026-07-20');
    setFormItems([
      { name: MATERIAL_CATALOGUE[0].name, quantity: 50, unit: MATERIAL_CATALOGUE[0].unit, notes: 'Sesuai spesifikasi gambar kerja kolom L3' }
    ]);
    setView('create');
  };

  const handleAddItemRow = () => {
    setFormItems([
      ...formItems,
      { name: MATERIAL_CATALOGUE[0].name, quantity: 10, unit: MATERIAL_CATALOGUE[0].unit, notes: '' }
    ]);
  };

  const handleRemoveItemRow = (index: number) => {
    if (formItems.length === 1) return;
    const updated = [...formItems];
    updated.splice(index, 1);
    setFormItems(updated);
  };

  const handleItemChange = (index: number, field: keyof Omit<MaterialRequestItem, 'id'>, value: any) => {
    const updated = [...formItems];
    updated[index] = {
      ...updated[index],
      [field]: value
    };

    // Auto set matching unit if changing material name
    if (field === 'name') {
      const match = MATERIAL_CATALOGUE.find(m => m.name === value);
      if (match) {
        updated[index].unit = match.unit;
      }
    }
    setFormItems(updated);
  };

  const handleSubmitMR = (status: 'Draft' | 'Menunggu Persetujuan') => {
    const itemsWithIds: MaterialRequestItem[] = formItems.map((item, i) => ({
      ...item,
      id: `mri-form-${Date.now()}-${i}`
    }));

    onCreateMR({
      workLocation,
      relatedJob,
      requiredDate,
      items: itemsWithIds,
      status
    });
    setView('list');
  };

  const handleOpenDetail = (mr: MaterialRequest) => {
    setSelectedMR(mr);
    setView('detail');
  };

  const currentProjectMRs = materialRequests.filter(m => m.projectId === project.id);

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white select-none">
      
      {view === 'list' && (
        <div className="flex-1 flex flex-col p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">Permintaan Material</h2>
              <p className="text-xs text-slate-400">Pengadaan barang dari gudang utama ke site</p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold p-2.5 rounded-xl shadow-lg transition flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pb-6">
            {currentProjectMRs.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                Belum ada permintaan material dibuat. Ketuk tombol '+' untuk mulai pengadaan material lapangan.
              </div>
            ) : (
              currentProjectMRs.slice().reverse().map((mr) => (
                <button
                  key={mr.id}
                  onClick={() => handleOpenDetail(mr)}
                  className="w-full text-left bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 hover:border-slate-700 p-4 rounded-2xl flex flex-col space-y-2.5 transition active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-slate-200">{mr.mrNumber}</span>
                      <span className="text-[10px] text-slate-500 block">Diajukan: {mr.date}</span>
                    </div>
                    <div>
                      {mr.status === 'Draft' && <span className="bg-slate-800 text-slate-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-slate-700">DRAFT</span>}
                      {mr.status === 'Menunggu Persetujuan' && <span className="bg-amber-500/10 text-amber-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-amber-500/20 uppercase">PENDING</span>}
                      {mr.status === 'Disetujui' && <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-emerald-500/20 uppercase">APPROVED</span>}
                      {mr.status === 'Ditolak' && <span className="bg-red-500/10 text-red-400 text-[9px] px-2.5 py-0.5 rounded font-mono font-bold border border-red-500/20 uppercase">DITOLAK</span>}
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1 pt-1.5 border-t border-slate-800/60 w-full">
                    <div>Lokasi Kerja: <strong className="text-slate-300 font-medium">{mr.workLocation}</strong></div>
                    <div>Target Tiba: <strong className="text-amber-500 font-mono">{mr.requiredDate}</strong></div>
                  </div>

                  <div className="text-[11px] text-slate-400 line-clamp-1 italic">
                    Barang: {mr.items.map(i => `${i.name} (${i.quantity} ${i.unit})`).join(', ')}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {view === 'create' && (
        <div className="flex-1 flex flex-col bg-slate-950">
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-200 p-1 flex items-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">Batal</span>
            </button>
            <span className="text-sm font-extrabold text-slate-200">Pengajuan Material</span>
            <div className="w-10"></div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 text-xs">
            
            {/* General Info */}
            <div className="space-y-3">
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Pekerjaan Terkait</span>
                <select
                  value={relatedJob}
                  onChange={(e) => setRelatedJob(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none"
                >
                  {progressItems.map(p => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Lokasi Pengantaran Barang</span>
                <input
                  type="text"
                  value={workLocation}
                  onChange={(e) => setWorkLocation(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none"
                  placeholder="mis. Lantai 3 Area Blok B Barat"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Tanggal Kebutuhan di Site</span>
                <input
                  type="date"
                  value={requiredDate}
                  onChange={(e) => setRequiredDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 outline-none font-mono"
                />
              </div>
            </div>

            {/* Dynamic Items Row */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Daftar Material & Volume</label>
                <button
                  type="button"
                  onClick={handleAddItemRow}
                  className="text-amber-500 hover:text-amber-400 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Barang</span>
                </button>
              </div>

              {formItems.map((item, index) => (
                <div key={index} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3.5 space-y-2.5 relative">
                  {formItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItemRow(index)}
                      className="absolute top-2.5 right-2.5 text-slate-500 hover:text-red-400 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <span className="text-[9px] font-mono text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                    Barang #{index + 1}
                  </span>

                  {/* Name Dropdown */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Nama Material</span>
                    <select
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-200 outline-none"
                    >
                      {MATERIAL_CATALOGUE.map((c, i) => (
                        <option key={i} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity & Notes */}
                  <div className="grid grid-cols-2 gap-2 items-end">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Kuantitas</span>
                      <div className="relative">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-2.5 pr-10 py-1.5 text-xs text-slate-100 outline-none font-mono font-bold"
                        />
                        <span className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-[9px] text-slate-400 font-bold font-mono">{item.unit}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Catatan / Spesifikasi</span>
                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => handleItemChange(index, 'notes', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 outline-none"
                        placeholder="Catatan tambahan..."
                      />
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Actions CTA */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleSubmitMR('Draft')}
                className="py-3.5 bg-slate-900 hover:bg-slate-850 active:bg-slate-950 text-slate-300 font-bold rounded-xl border border-slate-800 flex items-center justify-center space-x-1 transition cursor-pointer"
              >
                <span>Simpan Draft</span>
              </button>
              <button
                type="button"
                onClick={() => handleSubmitMR('Menunggu Persetujuan')}
                className="py-3.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-black rounded-xl shadow-lg flex items-center justify-center space-x-1 transition cursor-pointer"
              >
                <span>Kirim Permintaan</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {view === 'detail' && selectedMR && (
        <div className="flex-1 flex flex-col bg-slate-950">
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-200 p-1 flex items-center cursor-pointer">
              <ArrowLeft className="w-5 h-5 mr-1" />
              <span className="text-xs font-semibold">Kembali</span>
            </button>
            <span className="text-sm font-extrabold text-slate-200">Detail Material Request</span>
            <div className="w-6"></div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-12 text-xs">
            
            {/* Status Banner */}
            <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
              selectedMR.status === 'Disetujui' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
              selectedMR.status === 'Menunggu Persetujuan' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
              selectedMR.status === 'Ditolak' ? 'bg-red-500/10 border-red-500/30 text-red-400' :
              'bg-slate-900 border-slate-850 text-slate-400'
            }`}>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold uppercase tracking-wider">Status Approval</span>
                <div className="text-xs font-black uppercase font-mono">
                  {selectedMR.status === 'Draft' ? 'Draft Lokal di HP' :
                   selectedMR.status === 'Menunggu Persetujuan' ? 'Menunggu Review PM' :
                   selectedMR.status === 'Disetujui' ? 'Material Disetujui' :
                   'Pengajuan Ditolak'}
                </div>
              </div>
              <div className="font-mono text-right text-[10px] font-bold uppercase">
                {selectedMR.status === 'Menunggu Persetujuan' ? 'PENDING' : selectedMR.status}
              </div>
            </div>

            {selectedMR.status === 'Ditolak' && selectedMR.rejectReason && (
              <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">⚠️ Alasan Penolakan Procurement:</span>
                <p className="text-slate-300 italic">"{selectedMR.rejectReason}"</p>
              </div>
            )}

            {/* General Info Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between pb-2 border-b border-slate-800">
                <span className="text-slate-400">Nomor Request:</span>
                <span className="font-extrabold text-slate-200 font-mono">{selectedMR.mrNumber}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 block">Lokasi Kirim</span>
                  <span className="font-semibold text-slate-300">{selectedMR.workLocation}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Target Pengantaran</span>
                  <span className="font-semibold text-amber-500 font-mono">{selectedMR.requiredDate}</span>
                </div>
              </div>
              {selectedMR.relatedJob && (
                <div className="pt-2 border-t border-slate-800/60 text-xs">
                  <span className="text-slate-500 block">Pekerjaan Terkait:</span>
                  <span className="text-slate-300 font-medium">{selectedMR.relatedJob}</span>
                </div>
              )}
            </div>

            {/* Item List Table */}
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Item Material Yang Diminta</h3>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 text-[9px] font-mono border-b border-slate-850">
                      <th className="p-3">Material</th>
                      <th className="p-3 text-right">Kuantitas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMR.items.map((item) => (
                      <tr key={item.id} className="border-b border-slate-850 last:border-0">
                        <td className="p-3">
                          <div className="font-bold text-slate-200">{item.name}</div>
                          {item.notes && <div className="text-[10px] text-slate-500 italic mt-0.5">{item.notes}</div>}
                        </td>
                        <td className="p-3 text-right font-mono font-bold text-slate-300 text-sm">
                          {item.quantity} {item.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 8. PROFILE SCREEN
// ==========================================
interface ProfileScreenProps {
  user: UserProfile;
  activeProject: Project;
  onLogout: () => void;
  onSwitchProject: () => void;
}

export function ProfileScreen({ user, activeProject, onLogout, onSwitchProject }: ProfileScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-white p-5 space-y-5">
      <div className="text-center space-y-3 mt-4">
        {/* Profile Pic */}
        <div className="relative inline-block">
          <img
            src={user.photoUrl}
            alt="Budi"
            className="w-24 h-24 rounded-full border-4 border-amber-500 mx-auto object-cover shadow-xl"
          />
          <span className="absolute bottom-1 right-2 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>
        </div>
        
        <div>
          <h2 className="text-lg font-black text-slate-100">{user.name}</h2>
          <p className="text-xs text-amber-500 font-bold uppercase tracking-wider mt-0.5">{user.role}</p>
        </div>
      </div>

      {/* User Details */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 space-y-3 text-xs">
        <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
          <span className="text-slate-500">Email Utama</span>
          <span className="text-slate-300 font-mono">{user.email}</span>
        </div>
        <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
          <span className="text-slate-500">Nomor HP / WhatsApp</span>
          <span className="text-slate-300 font-mono">{user.phone}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500">Status Akun</span>
          <span className="text-emerald-400 font-bold">AKTIFF</span>
        </div>
      </div>

      {/* Active Project Switcher */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 space-y-3">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Proyek Dipantau Saat Ini</span>
        <div className="space-y-1">
          <h4 className="text-xs font-black text-slate-200 leading-snug">{activeProject.name}</h4>
          <p className="text-[10px] text-slate-400 flex items-center">
            <MapPin className="w-3 h-3 mr-1 text-slate-500 flex-shrink-0" />
            {activeProject.location}
          </p>
        </div>
        <button
          onClick={onSwitchProject}
          className="w-full mt-1.5 py-2.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 text-xs font-black rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <span>Ganti Proyek Aktif</span>
        </button>
      </div>

      {/* Log Out Button */}
      <div className="flex-1 flex items-end pb-8">
        <button
          onClick={onLogout}
          className="w-full py-3 bg-red-600/10 hover:bg-red-600/20 text-red-400 font-bold border border-red-500/20 rounded-xl text-xs flex items-center justify-center space-x-2 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar Dari Sistem</span>
        </button>
      </div>
    </div>
  );
}
