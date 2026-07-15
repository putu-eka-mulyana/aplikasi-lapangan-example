export interface Project {
  id: string;
  name: string;
  location: string;
  progress: number;
  status: 'Berjalan' | 'Selesai' | 'Perencanaan';
}

export interface ActivityItem {
  id: string;
  jobItem: string;
  location: string;
  volume: number;
  unit: string;
  status: 'Berjalan' | 'Selesai' | 'Tertunda';
  photoUrl?: string;
}

export interface DailyReport {
  id: string;
  projectId: string;
  date: string;
  weather: 'Cerah' | 'Berawan' | 'Hujan' | 'Badai';
  siteNotes?: string;
  workersCount: number;
  activities: ActivityItem[];
  issues: string;
  actionPlan?: string;
  status: 'Draft' | 'Terkirim' | 'Disetujui' | 'Revisi';
  createdBy: string;
}

export interface ProgressItem {
  id: string;
  projectId: string;
  name: string;
  category: 'Struktur' | 'Arsitektur' | 'MEP' | 'Lainnya';
  totalVolume: number;
  installedVolume: number;
  unit: string;
  status: 'On-track' | 'Delay' | 'Ahead' | 'Selesai';
}

export interface MaterialRequestItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
}

export interface MaterialRequest {
  id: string;
  projectId: string;
  mrNumber: string;
  date: string;
  relatedJob?: string;
  workLocation: string;
  items: MaterialRequestItem[];
  requiredDate: string;
  status: 'Draft' | 'Menunggu Persetujuan' | 'Disetujui' | 'Ditolak';
  createdBy: string;
  rejectReason?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  photoUrl: string;
}
