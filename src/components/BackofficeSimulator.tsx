import React, { useState } from 'react';
import { DailyReport, MaterialRequest, Project, ProgressItem } from '../types';
import { Check, X, FileText, ShoppingCart, RefreshCw, Layers, ShieldAlert, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';

interface BackofficeSimulatorProps {
  projects: Project[];
  dailyReports: DailyReport[];
  materialRequests: MaterialRequest[];
  progressItems: ProgressItem[];
  onApproveReport: (reportId: string) => void;
  onRejectReport: (reportId: string, reason: string) => void;
  onApproveMR: (mrId: string) => void;
  onRejectMR: (mrId: string, reason: string) => void;
  onResetData: () => void;
}

export default function BackofficeSimulator({
  projects,
  dailyReports,
  materialRequests,
  progressItems,
  onApproveReport,
  onRejectReport,
  onApproveMR,
  onRejectMR,
  onResetData
}: BackofficeSimulatorProps) {
  const [activeTab, setActiveTab] = useState<'reports' | 'materials' | 'progress'>('reports');
  const [reportRejectReason, setReportRejectReason] = useState<{ [key: string]: string }>({});
  const [mrRejectReason, setMrRejectReason] = useState<{ [key: string]: string }>({});
  const [showRejectInput, setShowRejectInput] = useState<{ type: 'report' | 'mr', id: string } | null>(null);

  const pendingReports = dailyReports.filter(r => r.status === 'Terkirim');
  const pendingMRs = materialRequests.filter(m => m.status === 'Menunggu Persetujuan');

  const handleReportRejectSubmit = (id: string) => {
    const reason = reportRejectReason[id] || 'Revisi kuantitas tenaga kerja dan detail dokumentasi visual lapangan.';
    onRejectReport(id, reason);
    setShowRejectInput(null);
    // clean up
    const newReasons = { ...reportRejectReason };
    delete newReasons[id];
    setReportRejectReason(newReasons);
  };

  const handleMRRejectSubmit = (id: string) => {
    const reason = mrRejectReason[id] || 'Material tidak sesuai spesifikasi teknis / volume melebihi pagu anggaran proyek.';
    onRejectMR(id, reason);
    setShowRejectInput(null);
    // clean up
    const newReasons = { ...mrRejectReason };
    delete newReasons[id];
    setMrRejectReason(newReasons);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col h-full overflow-hidden text-slate-100">
      {/* Header */}
      <div className="bg-slate-950 p-5 border-b border-slate-800 flex justify-between items-center flex-wrap gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 font-mono">Web Backoffice Portal v2.0</span>
          </div>
          <h2 className="text-xl font-bold font-sans mt-0.5">PM & Procurement Dashboard</h2>
          <p className="text-xs text-slate-400">Persetujuan & Pemantauan Real-time Aktivitas Lapangan</p>
        </div>
        <button
          onClick={onResetData}
          className="flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Data Simulasi</span>
        </button>
      </div>

      {/* Stats Ribbon Bento Boxes */}
      <div className="grid grid-cols-3 gap-4 p-5 bg-slate-950/30 border-b border-slate-800/80">
        <div className="bento-item-inset flex flex-col justify-between p-4 bg-slate-900/60 border border-slate-800/80 hover:bg-slate-900/90 hover:border-slate-700 transition">
          <span className="tag tag-orange text-[9px] mb-2 self-start">Laporan</span>
          <div className="flex justify-between items-baseline mt-1">
            <span className="text-2xl font-black text-amber-500 font-mono leading-none">{pendingReports.length}</span>
            <span className="text-[10px] text-slate-400 font-medium">Menunggu Review</span>
          </div>
        </div>
        <div className="bento-item-inset flex flex-col justify-between p-4 bg-slate-900/60 border border-slate-800/80 hover:bg-slate-900/90 hover:border-slate-700 transition">
          <span className="tag tag-purple text-[9px] mb-2 self-start">Logistik</span>
          <div className="flex justify-between items-baseline mt-1">
            <span className="text-2xl font-black text-violet-400 font-mono leading-none">{pendingMRs.length}</span>
            <span className="text-[10px] text-slate-400 font-medium">Request Material</span>
          </div>
        </div>
        <div className="bento-item-inset flex flex-col justify-between p-4 bg-slate-900/60 border border-slate-800/80 hover:bg-slate-900/90 hover:border-slate-700 transition">
          <span className="tag tag-emerald text-[9px] mb-2 self-start">Sistem</span>
          <div className="flex justify-between items-baseline mt-1">
            <span className="text-2xl font-black text-emerald-400 font-mono leading-none">{projects.length}</span>
            <span className="text-[10px] text-slate-400 font-medium">Proyek Aktif</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-slate-950 border-b border-slate-800 text-sm">
        <button
          onClick={() => { setActiveTab('reports'); setShowRejectInput(null); }}
          className={`flex-1 py-3 px-4 font-medium flex items-center justify-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === 'reports'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Laporan Harian ({dailyReports.length})</span>
        </button>
        <button
          onClick={() => { setActiveTab('materials'); setShowRejectInput(null); }}
          className={`flex-1 py-3 px-4 font-medium flex items-center justify-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === 'materials'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Permintaan Material ({materialRequests.length})</span>
        </button>
        <button
          onClick={() => { setActiveTab('progress'); setShowRejectInput(null); }}
          className={`flex-1 py-3 px-4 font-medium flex items-center justify-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === 'progress'
              ? 'border-amber-500 text-amber-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Monitoring Progress ({progressItems.length})</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {activeTab === 'reports' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Daftar Dokumen Laporan Harian</h3>
              <span className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full font-semibold border border-amber-500/20">
                {pendingReports.length} Perlu Review
              </span>
            </div>

            {dailyReports.length === 0 ? (
              <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
                Belum ada laporan harian yang tersimpan.
              </div>
            ) : (
              dailyReports.slice().reverse().map(report => {
                const project = projects.find(p => p.id === report.projectId);
                return (
                  <div key={report.id} className="bg-slate-950/40 border border-slate-800/80 rounded-[20px] p-5 space-y-3.5 hover:border-slate-700/80 transition">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <div className="text-xs text-slate-500 font-mono">{project?.name || 'Proyek Umum'}</div>
                        <div className="text-sm font-bold mt-0.5">Laporan Tanggal: {report.date}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Dibuat oleh: <span className="text-slate-300 font-semibold">{report.createdBy}</span></div>
                      </div>
                      <div>
                        {report.status === 'Draft' && (
                          <span className="bg-slate-800 text-slate-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-slate-700 uppercase">DRAFT DI HP</span>
                        )}
                        {report.status === 'Terkirim' && (
                          <span className="bg-amber-500/10 text-amber-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-amber-500/30 uppercase animate-pulse">MENUNGGU REVIEW</span>
                        )}
                        {report.status === 'Disetujui' && (
                          <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-emerald-500/30 uppercase">DISETUJUI</span>
                        )}
                        {report.status === 'Revisi' && (
                          <span className="bg-red-500/10 text-red-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-red-500/30 uppercase">PERLU REVISI</span>
                        )}
                      </div>
                    </div>

                    {/* Report Content summary */}
                    <div className="bg-slate-900/80 p-3 rounded-lg text-xs space-y-2 border border-slate-800">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-500">Cuaca:</span> <span className="text-slate-300 font-medium">{report.weather}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Tenaga Kerja:</span> <span className="text-slate-300 font-medium">{report.workersCount} orang</span>
                        </div>
                      </div>
                      {report.siteNotes && (
                        <div>
                          <span className="text-slate-500">Catatan Site:</span> <p className="text-slate-300 mt-0.5 italic">{report.siteNotes}</p>
                        </div>
                      )}
                      <div>
                        <span className="text-slate-500">Aktivitas ({report.activities.length}):</span>
                        <ul className="list-disc pl-4 mt-1 space-y-1 text-slate-400">
                          {report.activities.map((act) => (
                            <li key={act.id}>
                              <span className="text-slate-200 font-medium">{act.jobItem}</span> ({act.volume} {act.unit}) - <span className="italic">{act.location}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {report.issues && (
                        <div className="border-t border-slate-800/60 pt-1.5 mt-1">
                          <span className="text-amber-500 font-medium">Kendala:</span> <span className="text-slate-300">{report.issues}</span>
                        </div>
                      )}
                      {report.actionPlan && (
                        <div>
                          <span className="text-slate-500">Solusi:</span> <span className="text-slate-300">{report.actionPlan}</span>
                        </div>
                      )}
                      {report.status === 'Revisi' && report.actionPlan && (
                        <div className="bg-red-500/10 text-red-400 p-2 rounded border border-red-500/20 mt-1">
                          <strong>Alasan Revisi:</strong> {report.actionPlan}
                        </div>
                      )}
                    </div>

                    {/* Actions if Terkirim (Pending) */}
                    {report.status === 'Terkirim' && (
                      <div className="space-y-2 pt-1">
                        {showRejectInput?.type === 'report' && showRejectInput?.id === report.id ? (
                          <div className="space-y-2">
                            <textarea
                              className="w-full text-xs p-2.5 bg-slate-900 border border-red-500/40 rounded-lg text-slate-100 placeholder-slate-500 focus:ring-1 focus:ring-red-500 outline-none"
                              placeholder="Ketik catatan revisi untuk mandor..."
                              value={reportRejectReason[report.id] || ''}
                              onChange={(e) => setReportRejectReason({ ...reportRejectReason, [report.id]: e.target.value })}
                              rows={2}
                            />
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => setShowRejectInput(null)}
                                className="px-2.5 py-1 text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
                              >
                                Batal
                              </button>
                              <button
                                onClick={() => handleReportRejectSubmit(report.id)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-semibold rounded cursor-pointer"
                              >
                                Kirim Catatan Revisi
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => onApproveReport(report.id)}
                              className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Setujui Laporan</span>
                            </button>
                            <button
                              onClick={() => setShowRejectInput({ type: 'report', id: report.id })}
                              className="flex-1 py-1.5 bg-red-600/20 hover:bg-red-600/30 active:bg-red-600/40 text-red-400 border border-red-500/30 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Minta Revisi</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Daftar Permintaan Material (MR)</h3>
              <span className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full font-semibold border border-amber-500/20">
                {pendingMRs.length} Perlu Approval
              </span>
            </div>

            {materialRequests.length === 0 ? (
              <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
                Belum ada permintaan material yang diajukan.
              </div>
            ) : (
              materialRequests.slice().reverse().map(mr => {
                const project = projects.find(p => p.id === mr.projectId);
                return (
                  <div key={mr.id} className="bg-slate-950/40 border border-slate-800/80 rounded-[20px] p-5 space-y-3.5 hover:border-slate-700/80 transition">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <div className="text-xs text-slate-500 font-mono">{project?.name || 'Proyek Umum'}</div>
                        <div className="text-sm font-bold mt-0.5 text-slate-200">{mr.mrNumber}</div>
                        <div className="text-xs text-slate-400 mt-0.5">Dibuat: {mr.date} oleh <span className="text-slate-300 font-semibold">{mr.createdBy}</span></div>
                      </div>
                      <div>
                        {mr.status === 'Draft' && (
                          <span className="bg-slate-800 text-slate-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-slate-700 uppercase">DRAFT</span>
                        )}
                        {mr.status === 'Menunggu Persetujuan' && (
                          <span className="bg-amber-500/10 text-amber-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-amber-500/30 uppercase animate-pulse">PENDING APPROVAL</span>
                        )}
                        {mr.status === 'Disetujui' && (
                          <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-emerald-500/30 uppercase">DISETUJUI</span>
                        )}
                        {mr.status === 'Ditolak' && (
                          <span className="bg-red-500/10 text-red-400 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold border border-red-500/30 uppercase">DITOLAK</span>
                        )}
                      </div>
                    </div>

                    {/* MR Info */}
                    <div className="bg-slate-900/80 p-3 rounded-lg text-xs space-y-2 border border-slate-800">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-500">Lokasi Kerja:</span> <span className="text-slate-300 font-medium">{mr.workLocation}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Target Kedatangan:</span> <span className="text-amber-400 font-mono font-medium">{mr.requiredDate}</span>
                        </div>
                      </div>
                      {mr.relatedJob && (
                        <div>
                          <span className="text-slate-500">Pekerjaan Terkait:</span> <span className="text-slate-300">{mr.relatedJob}</span>
                        </div>
                      )}
                      
                      <div>
                        <span className="text-slate-500 font-semibold">Daftar Material Yang Diminta:</span>
                        <div className="mt-1.5 border border-slate-800 rounded overflow-hidden">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-slate-950 text-slate-400 text-[10px] font-mono border-b border-slate-800">
                                <th className="p-2">Nama Barang</th>
                                <th className="p-2 text-right">Kuantitas</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mr.items.map((item) => (
                                <tr key={item.id} className="border-b border-slate-800/50 hover:bg-slate-850">
                                  <td className="p-2">
                                    <div className="font-semibold text-slate-200">{item.name}</div>
                                    {item.notes && <div className="text-[10px] text-slate-500 italic mt-0.5">{item.notes}</div>}
                                  </td>
                                  <td className="p-2 text-right font-mono font-medium text-slate-300">
                                    {item.quantity} {item.unit}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {mr.status === 'Ditolak' && mr.rejectReason && (
                        <div className="bg-red-500/10 text-red-400 p-2.5 rounded border border-red-500/20 mt-1.5">
                          <strong>Alasan Penolakan:</strong> {mr.rejectReason}
                        </div>
                      )}
                    </div>

                    {/* Actions if Pending */}
                    {mr.status === 'Menunggu Persetujuan' && (
                      <div className="space-y-2 pt-1">
                        {showRejectInput?.type === 'mr' && showRejectInput?.id === mr.id ? (
                          <div className="space-y-2">
                            <textarea
                              className="w-full text-xs p-2.5 bg-slate-900 border border-red-500/40 rounded-lg text-slate-100 placeholder-slate-500 focus:ring-1 focus:ring-red-500 outline-none"
                              placeholder="Ketik alasan penolakan material..."
                              value={mrRejectReason[mr.id] || ''}
                              onChange={(e) => setMrRejectReason({ ...mrRejectReason, [mr.id]: e.target.value })}
                              rows={2}
                            />
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => setShowRejectInput(null)}
                                className="px-2.5 py-1 text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
                              >
                                Batal
                              </button>
                              <button
                                onClick={() => handleMRRejectSubmit(mr.id)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-semibold rounded cursor-pointer"
                              >
                                Kirim Alasan Tolak
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => onApproveMR(mr.id)}
                              className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Setujui Request</span>
                            </button>
                            <button
                              onClick={() => setShowRejectInput({ type: 'mr', id: mr.id })}
                              className="flex-1 py-1.5 bg-red-600/20 hover:bg-red-600/30 active:bg-red-600/40 text-red-400 border border-red-500/30 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Tolak / Batalkan</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Status Capaian Fisik Pekerjaan (BOQ)</h3>
            <div className="space-y-3">
              {progressItems.map(item => {
                const project = projects.find(p => p.id === item.projectId);
                const percent = Math.min(100, Math.round((item.installedVolume / item.totalVolume) * 100));
                return (
                  <div key={item.id} className="bg-slate-950/40 border border-slate-800/80 rounded-[20px] p-5 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{project?.name || 'Proyek'} · {item.category}</span>
                        <div className="text-sm font-bold text-slate-200 mt-0.5">{item.name}</div>
                      </div>
                      <div>
                        {item.status === 'On-track' && <span className="bg-sky-500/10 text-sky-400 text-[9px] px-2 py-0.5 rounded font-bold border border-sky-500/20 font-mono uppercase">On-track</span>}
                        {item.status === 'Ahead' && <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded font-bold border border-emerald-500/20 font-mono uppercase">Ahead</span>}
                        {item.status === 'Delay' && <span className="bg-amber-500/10 text-amber-400 text-[9px] px-2 py-0.5 rounded font-bold border border-amber-500/20 font-mono uppercase">Delay</span>}
                        {item.status === 'Selesai' && <span className="bg-slate-700 text-slate-300 text-[9px] px-2 py-0.5 rounded font-bold border border-slate-600 font-mono uppercase">Selesai</span>}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Volume Terpasang: <span className="text-slate-200 font-medium font-mono">{item.installedVolume} / {item.totalVolume} {item.unit}</span></span>
                        <span className="font-bold text-slate-100 font-mono">{percent}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            item.status === 'Selesai' ? 'bg-slate-400' :
                            percent >= 100 ? 'bg-emerald-500' :
                            item.status === 'Ahead' ? 'bg-emerald-400' :
                            item.status === 'Delay' ? 'bg-amber-500' : 'bg-sky-500'
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 font-mono">
        <span className="flex items-center space-x-1.5">
          <Layers className="w-3.5 h-3.5 text-slate-400" />
          <span>Sync Status:</span>
          <span className="text-emerald-400 flex items-center"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1"></span>Aktif</span>
        </span>
        <span>Developer Mode</span>
      </div>
    </div>
  );
}
