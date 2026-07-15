import React, { useState, useEffect } from 'react';
import { Project, DailyReport, ProgressItem, MaterialRequest, UserProfile } from './types';
import { 
  INITIAL_USER, INITIAL_PROJECTS, INITIAL_DAILY_REPORTS, 
  INITIAL_MATERIAL_REQUESTS, INITIAL_PROGRESS_ITEMS, loadData, saveData 
} from './mockData';
import DeviceEmulator from './components/DeviceEmulator';
import BackofficeSimulator from './components/BackofficeSimulator';
import { 
  BottomNavigation, LoginScreen, ProjectListScreen, 
  ProjectDashboardScreen, DailyReportScreen, ProgressScreen, 
  MaterialRequestScreen, ProfileScreen 
} from './components/MobileScreens';
import { 
  Smartphone, Monitor, Info, Check, ShieldAlert, Zap, Layers, RefreshCw 
} from 'lucide-react';

export default function App() {
  // Global States
  const [user, setUser] = useState<UserProfile | null>(() => loadData<UserProfile | null>('user', null));
  const [projects, setProjects] = useState<Project[]>(() => loadData<Project[]>('projects', INITIAL_PROJECTS));
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    const saved = loadData<Project | null>('selected_project', null);
    return saved || INITIAL_PROJECTS[0]; // Default to first project
  });
  
  const [dailyReports, setDailyReports] = useState<DailyReport[]>(() => 
    loadData<DailyReport[]>('daily_reports', INITIAL_DAILY_REPORTS)
  );
  const [materialRequests, setMaterialRequests] = useState<MaterialRequest[]>(() => 
    loadData<MaterialRequest[]>('material_requests', INITIAL_MATERIAL_REQUESTS)
  );
  const [progressItems, setProgressItems] = useState<ProgressItem[]>(() => 
    loadData<ProgressItem[]>('progress_items', INITIAL_PROGRESS_ITEMS)
  );

  // Mobile App Navigation
  const [activeTab, setActiveTab] = useState<'home' | 'reports' | 'progress' | 'material' | 'profile'>('home');
  const [showProjectList, setShowProjectList] = useState(false);

  // Desktop Responsive View State (for smaller screens that can't fit both)
  const [desktopViewMode, setDesktopViewMode] = useState<'both' | 'phone' | 'web'>('both');

  // Sync to local storage
  useEffect(() => {
    saveData('user', user);
  }, [user]);

  useEffect(() => {
    saveData('projects', projects);
  }, [projects]);

  useEffect(() => {
    saveData('selected_project', selectedProject);
  }, [selectedProject]);

  useEffect(() => {
    saveData('daily_reports', dailyReports);
  }, [dailyReports]);

  useEffect(() => {
    saveData('material_requests', materialRequests);
  }, [materialRequests]);

  useEffect(() => {
    saveData('progress_items', progressItems);
  }, [progressItems]);

  // Handle responsive view on mount / resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setDesktopViewMode('phone'); // default to phone on tablet/mobile screens
      } else {
        setDesktopViewMode('both');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset Data Helper
  const handleResetData = () => {
    setProjects(INITIAL_PROJECTS);
    setSelectedProject(INITIAL_PROJECTS[0]);
    setDailyReports(INITIAL_DAILY_REPORTS);
    setMaterialRequests(INITIAL_MATERIAL_REQUESTS);
    setProgressItems(INITIAL_PROGRESS_ITEMS);
    setActiveTab('home');
    setShowProjectList(false);
    // Force clear local storage keys
    localStorage.removeItem('fieldconstruct_projects');
    localStorage.removeItem('fieldconstruct_selected_project');
    localStorage.removeItem('fieldconstruct_daily_reports');
    localStorage.removeItem('fieldconstruct_material_requests');
    localStorage.removeItem('fieldconstruct_progress_items');
  };

  // Helper: Recalculate Project Progress based on ProgressItems
  const recalculateProjectProgress = (projId: string, currentProgressItems: ProgressItem[]) => {
    const items = currentProgressItems.filter(item => item.projectId === projId);
    if (items.length === 0) return;
    
    // Total completion % is the average of completion percentage of all progress items
    const totalPercentage = items.reduce((sum, item) => {
      const itemPercent = (item.installedVolume / item.totalVolume) * 100;
      return sum + Math.min(100, itemPercent);
    }, 0);
    
    const averageProgress = Math.round(totalPercentage / items.length);
    
    setProjects(prev => prev.map(proj => {
      if (proj.id === projId) {
        const updated = { ...proj, progress: averageProgress };
        if (selectedProject?.id === projId) {
          setSelectedProject(updated);
        }
        return updated;
      }
      return proj;
    }));
  };

  // 1. APPROVE DAILY REPORT (PM ACTION)
  const handleApproveReport = (reportId: string) => {
    const reportToApprove = dailyReports.find(r => r.id === reportId);
    if (!reportToApprove) return;

    // Update Daily Reports state
    const updatedReports = dailyReports.map(r => {
      if (r.id === reportId) {
        return { ...r, status: 'Disetujui' as const };
      }
      return r;
    });
    setDailyReports(updatedReports);

    // Accumulate volumes from approved report activities into progress items
    let updatedProgressItems = [...progressItems];
    reportToApprove.activities.forEach(act => {
      updatedProgressItems = updatedProgressItems.map(item => {
        if (item.projectId === reportToApprove.projectId && item.name === act.jobItem) {
          const newVolume = Math.min(item.totalVolume, item.installedVolume + act.volume);
          const isFinished = newVolume >= item.totalVolume || act.status === 'Selesai';
          return {
            ...item,
            installedVolume: newVolume,
            status: isFinished ? ('Selesai' as const) : item.status
          };
        }
        return item;
      });
    });
    setProgressItems(updatedProgressItems);

    // Recalculate Project Progress %
    recalculateProjectProgress(reportToApprove.projectId, updatedProgressItems);
  };

  // 2. REJECT / REQUEST REVISION OF DAILY REPORT (PM ACTION)
  const handleRejectReport = (reportId: string, reason: string) => {
    setDailyReports(prev => prev.map(r => {
      if (r.id === reportId) {
        return { 
          ...r, 
          status: 'Revisi' as const,
          actionPlan: reason // Store rejection reason in actionPlan for supervisor to edit
        };
      }
      return r;
    }));
  };

  // 3. APPROVE MATERIAL REQUEST (PROCUREMENT ACTION)
  const handleApproveMR = (mrId: string) => {
    setMaterialRequests(prev => prev.map(m => {
      if (m.id === mrId) {
        return { ...m, status: 'Disetujui' as const };
      }
      return m;
    }));
  };

  // 4. REJECT MATERIAL REQUEST (PROCUREMENT ACTION)
  const handleRejectMR = (mrId: string, reason: string) => {
    setMaterialRequests(prev => prev.map(m => {
      if (m.id === mrId) {
        return { ...m, status: 'Ditolak' as const, rejectReason: reason };
      }
      return m;
    }));
  };

  // 5. UPDATE PROGRESS MANUALLY (MANDOR ACTION)
  const handleUpdateVolume = (itemId: string, increment: number, isFinished: boolean) => {
    const updatedItems = progressItems.map(item => {
      if (item.id === itemId) {
        const newVolume = Math.min(item.totalVolume, item.installedVolume + increment);
        const resolvedFinished = isFinished || newVolume >= item.totalVolume;
        return {
          ...item,
          installedVolume: newVolume,
          status: resolvedFinished ? ('Selesai' as const) : item.status
        };
      }
      return item;
    });
    setProgressItems(updatedItems);
    
    // Recalculate project overall progress
    if (selectedProject) {
      recalculateProjectProgress(selectedProject.id, updatedItems);
    }
  };

  // 6. CREATE DAILY REPORT (MANDOR ACTION)
  const handleCreateReport = (newReportData: Omit<DailyReport, 'id' | 'projectId' | 'createdBy'>) => {
    if (!selectedProject || !user) return;

    // Check if we are updating an existing draft or creating a new report
    const existingIndex = dailyReports.findIndex(
      r => r.projectId === selectedProject.id && r.date === newReportData.date
    );

    if (existingIndex > -1) {
      // Overwrite / Update the report
      const updated = [...dailyReports];
      updated[existingIndex] = {
        ...updated[existingIndex],
        ...newReportData,
        createdBy: user.name
      };
      setDailyReports(updated);
    } else {
      // Append a brand new report
      const newReport: DailyReport = {
        ...newReportData,
        id: `rep-form-${Date.now()}`,
        projectId: selectedProject.id,
        createdBy: user.name
      };
      setDailyReports(prev => [...prev, newReport]);
    }
  };

  // 7. CREATE MATERIAL REQUEST (MANDOR ACTION)
  const handleCreateMR = (newMRData: Omit<MaterialRequest, 'id' | 'projectId' | 'mrNumber' | 'date' | 'createdBy'>) => {
    if (!selectedProject || !user) return;

    const currentProjectMRs = materialRequests.filter(m => m.projectId === selectedProject.id);
    const nextNum = currentProjectMRs.length + 1;
    const padNum = String(nextNum).padStart(3, '0');
    const mrNumber = `MR-2026-${padNum}`;

    const newMR: MaterialRequest = {
      ...newMRData,
      id: `mr-form-${Date.now()}`,
      projectId: selectedProject.id,
      mrNumber,
      date: '2026-07-15', // Demolink date
      createdBy: user.name
    };

    setMaterialRequests(prev => [...prev, newMR]);
  };

  // Badge notification counts
  const pendingReportsCount = dailyReports.filter(
    (r) => selectedProject && r.projectId === selectedProject.id && r.status === 'Revisi'
  ).length;

  const pendingMRCount = materialRequests.filter(
    (m) => selectedProject && m.projectId === selectedProject.id && m.status === 'Ditolak'
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none antialiased">
      {/* Top Main Navigation Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 flex justify-between items-center z-50 sticky top-0 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-amber-500/10">
            <Building2Icon className="w-5.5 h-5.5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight uppercase leading-none text-slate-100">FIELDCONSTRUCT</h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide mt-1">Sistem Konstruksi Terintegrasi (Mobile + Web Webportal)</p>
          </div>
        </div>

        {/* Desktop Layout Switcher */}
        <div className="hidden lg:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setDesktopViewMode('both')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              desktopViewMode === 'both' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Dual Screen (Demo)</span>
          </button>
          <button
            onClick={() => setDesktopViewMode('phone')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              desktopViewMode === 'phone' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>HP Mandor Saja</span>
          </button>
          <button
            onClick={() => setDesktopViewMode('web')}
            className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              desktopViewMode === 'web' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Dashboard PM Saja</span>
          </button>
        </div>

        {/* Small screen layout selector tabs */}
        <div className="flex lg:hidden bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setDesktopViewMode('phone')}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              desktopViewMode === 'phone' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'
            }`}
          >
            HP Mandor
          </button>
          <button
            onClick={() => setDesktopViewMode('web')}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              desktopViewMode === 'web' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'
            }`}
          >
            Web PM
          </button>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-12 gap-6 items-stretch min-h-0">
        
        {/* Left Column: Mobile App Device Emulator */}
        {(desktopViewMode === 'both' || desktopViewMode === 'phone') && (
          <div className={`${desktopViewMode === 'both' ? 'col-span-12 lg:col-span-5 xl:col-span-4' : 'col-span-12'} flex flex-col justify-center items-center`}>
            
            {/* Emulator Header Identifier Info */}
            <div className="mb-3 text-center space-y-1">
              <span className="inline-flex items-center space-x-1 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 font-mono">
                <Smartphone className="w-3 h-3" />
                <span>DEVICE EMULATOR: HP MANDOR</span>
              </span>
              <p className="text-[11px] text-slate-500 italic max-w-[280px]">
                Interaksikan layar di bawah layaknya aplikasi lapangan mandor di proyek fisik.
              </p>
            </div>

            <DeviceEmulator>
              {!user ? (
                <LoginScreen onLoginSuccess={(loggedIn) => setUser(loggedIn)} />
              ) : showProjectList || !selectedProject ? (
                <ProjectListScreen
                  projects={projects}
                  user={user}
                  onSelectProject={(proj) => {
                    setSelectedProject(proj);
                    setShowProjectList(false);
                    setActiveTab('home');
                  }}
                />
              ) : (
                <div className="flex-1 flex flex-col bg-slate-950">
                  {/* Screen Content Switcher */}
                  <div className="flex-1 flex flex-col overflow-y-auto">
                    {activeTab === 'home' && (
                      <ProjectDashboardScreen
                        project={selectedProject}
                        dailyReports={dailyReports}
                        materialRequests={materialRequests}
                        progressItems={progressItems}
                        setActiveTab={setActiveTab}
                        onCreateReportShortcut={() => setActiveTab('reports')}
                        onCreateMRShortcut={() => setActiveTab('material')}
                        onUpdateProgressShortcut={() => setActiveTab('progress')}
                      />
                    )}

                    {activeTab === 'reports' && (
                      <DailyReportScreen
                        project={selectedProject}
                        dailyReports={dailyReports}
                        progressItems={progressItems}
                        onCreateReport={handleCreateReport}
                        onUpdateReport={() => {}}
                      />
                    )}

                    {activeTab === 'progress' && (
                      <ProgressScreen
                        project={selectedProject}
                        progressItems={progressItems}
                        onUpdateVolume={handleUpdateVolume}
                      />
                    )}

                    {activeTab === 'material' && (
                      <MaterialRequestScreen
                        project={selectedProject}
                        materialRequests={materialRequests}
                        progressItems={progressItems}
                        onCreateMR={handleCreateMR}
                      />
                    )}

                    {activeTab === 'profile' && (
                      <ProfileScreen
                        user={user}
                        activeProject={selectedProject}
                        onLogout={() => setUser(null)}
                        onSwitchProject={() => setShowProjectList(true)}
                      />
                    )}
                  </div>

                  {/* Phone Bottom Tab Navigator */}
                  <BottomNavigation
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    pendingReportsCount={pendingReportsCount}
                    pendingMRCount={pendingMRCount}
                  />
                </div>
              )}
            </DeviceEmulator>
          </div>
        )}

        {/* Right Column: Web Backoffice Simulator Control Panel */}
        {(desktopViewMode === 'both' || desktopViewMode === 'web') && (
          <div className={`${desktopViewMode === 'both' ? 'col-span-12 lg:col-span-7 xl:col-span-8' : 'col-span-12'} flex flex-col`}>
            
            {/* Guide Info Banner for developers */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-4 rounded-2xl mb-4 text-xs flex items-start space-x-3 shadow-md">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 flex-shrink-0">
                <Info className="w-4 h-4" />
              </div>
              <div className="space-y-1 leading-relaxed">
                <h4 className="font-extrabold text-slate-200">Petunjuk Simulasi Integrasi Lapangan (Mobile ⇆ Web)</h4>
                <p className="text-slate-400 text-[11px]">
                  1. Masuk ke HP Mandor di sebelah kiri menggunakan kredensial demo. <br />
                  2. Buat & <strong>Kirim Laporan Harian</strong> atau <strong>Kirim Permintaan Material</strong> baru di HP Mandor.<br />
                  3. Laporan tersebut akan seketika masuk ke tab pending di <strong>Web PM Dashboard</strong> sebelah kanan!<br />
                  4. Klik <strong>Setujui Laporan</strong> di web: sistem otomatis mengkalkulasikan tambahan volume fisik dan memperbarui progres proyek di HP mandor secara real-time!
                </p>
              </div>
            </div>

            <div className="flex-1">
              <BackofficeSimulator
                projects={projects}
                dailyReports={dailyReports}
                materialRequests={materialRequests}
                progressItems={progressItems}
                onApproveReport={handleApproveReport}
                onRejectReport={handleRejectReport}
                onApproveMR={handleApproveMR}
                onRejectMR={handleRejectMR}
                onResetData={handleResetData}
              />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// Simple Helper Icon replacements for building icons
function Building2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}
