import { Project, DailyReport, ProgressItem, MaterialRequest, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  name: 'Budi Hartono',
  role: 'Site Supervisor / Mandor',
  email: 'budi.hartono@fieldconstruct.com',
  phone: '0812-3456-7890',
  photoUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200'
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Proyek Gedung Kantor Utama - Block A',
    location: 'Jakarta Barat, DKI Jakarta',
    progress: 45,
    status: 'Berjalan'
  },
  {
    id: 'proj-2',
    name: 'Renovasi Gudang Distribusi Prima',
    location: 'Cikarang, Bekasi',
    progress: 78,
    status: 'Berjalan'
  },
  {
    id: 'proj-3',
    name: 'Pembangunan Jalan Tol Trans-Seksi IV',
    location: 'Tangerang, Banten',
    progress: 0,
    status: 'Perencanaan'
  }
];

export const INITIAL_PROGRESS_ITEMS: ProgressItem[] = [
  // Project 1 items
  {
    id: 'prog-1-1',
    projectId: 'proj-1',
    name: 'Pengecoran Kolom Struktur L-3',
    category: 'Struktur',
    totalVolume: 150,
    installedVolume: 95,
    unit: 'm³',
    status: 'On-track'
  },
  {
    id: 'prog-1-2',
    projectId: 'proj-1',
    name: 'Pemasangan Keramik Lantai 2 (Lobby & Koridor)',
    category: 'Arsitektur',
    totalVolume: 800,
    installedVolume: 320,
    unit: 'm²',
    status: 'Delay'
  },
  {
    id: 'prog-1-3',
    projectId: 'proj-1',
    name: 'Instalasi Kabel Listrik Utama (Feeder)',
    category: 'MEP',
    totalVolume: 1200,
    installedVolume: 900,
    unit: 'm',
    status: 'Ahead'
  },
  {
    id: 'prog-1-4',
    projectId: 'proj-1',
    name: 'Pengecatan Tembok Eksterior Lantai Dasar',
    category: 'Arsitektur',
    totalVolume: 450,
    installedVolume: 0,
    unit: 'm²',
    status: 'On-track'
  },
  // Project 2 items
  {
    id: 'prog-2-1',
    projectId: 'proj-2',
    name: 'Pembongkaran Konstruksi Atap Seng Lama',
    category: 'Struktur',
    totalVolume: 300,
    installedVolume: 300,
    unit: 'm²',
    status: 'Selesai'
  },
  {
    id: 'prog-2-2',
    projectId: 'proj-2',
    name: 'Pemasangan Rangka Baja WF Atap Utama',
    category: 'Struktur',
    totalVolume: 12,
    installedVolume: 9.6,
    unit: 'ton',
    status: 'On-track'
  },
  {
    id: 'prog-2-3',
    projectId: 'proj-2',
    name: 'Instalasi Sistem Pemadam Kebakaran (Sprinkler)',
    category: 'MEP',
    totalVolume: 80,
    installedVolume: 15,
    unit: 'titik',
    status: 'Delay'
  }
];

export const INITIAL_DAILY_REPORTS: DailyReport[] = [
  {
    id: 'rep-1',
    projectId: 'proj-1',
    date: '2026-07-14',
    weather: 'Cerah',
    siteNotes: 'Pekerjaan berjalan lancar. Suhu cukup terik di siang hari namun tidak menghambat aktivitas pengecoran kolam.',
    workersCount: 35,
    createdBy: 'Budi Hartono',
    issues: 'Pasir pasang terlambat datang 2 jam karena kendala kemacetan di jalan arteri.',
    actionPlan: 'Pekerja melakukan lembur selama 1 jam di sore hari untuk menyelesaikan target volume plesteran dinding.',
    status: 'Disetujui',
    activities: [
      {
        id: 'act-1-1',
        jobItem: 'Pengecoran Kolom Struktur L-3',
        location: 'Zona B Barat',
        volume: 12,
        unit: 'm³',
        status: 'Selesai',
        photoUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=300'
      },
      {
        id: 'act-1-2',
        jobItem: 'Pemasangan Keramik Lantai 2 (Lobby & Koridor)',
        location: 'Koridor Utama Lantai 2',
        volume: 25,
        unit: 'm²',
        status: 'Berjalan',
        photoUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=300'
      }
    ]
  },
  {
    id: 'rep-2',
    projectId: 'proj-1',
    date: '2026-07-15',
    weather: 'Hujan',
    siteNotes: 'Hujan lebat terjadi mulai pukul 13.45 hingga 15.30. Seluruh aktivitas pengecoran luar ruangan dihentikan demi menjaga kualitas beton.',
    workersCount: 32,
    createdBy: 'Budi Hartono',
    issues: 'Hujan deras mendadak membasahi area struktur kolam luar ruangan.',
    actionPlan: 'Pekerja dialihkan ke pemasangan keramik dan pekerjaan instalasi kabel dalam ruangan lantai 2.',
    status: 'Terkirim',
    activities: [
      {
        id: 'act-2-1',
        jobItem: 'Instalasi Kabel Listrik Utama (Feeder)',
        location: 'Ruang Panel Lantai 2',
        volume: 45,
        unit: 'm',
        status: 'Berjalan',
        photoUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=300'
      }
    ]
  }
];

export const INITIAL_MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: 'mr-1',
    projectId: 'proj-1',
    mrNumber: 'MR-2026-001',
    date: '2026-07-12',
    relatedJob: 'Pengecoran Kolom Struktur L-3',
    workLocation: 'Lantai 3 Blok C',
    requiredDate: '2026-07-16',
    status: 'Disetujui',
    createdBy: 'Budi Hartono',
    items: [
      {
        id: 'mri-1-1',
        name: 'Semen Portland Gresik (50kg)',
        quantity: 120,
        unit: 'sak',
        notes: 'Semen kualitas tinggi untuk beton kolom K-350'
      },
      {
        id: 'mri-1-2',
        name: 'Pasir Cor Merapi',
        quantity: 15,
        unit: 'm³',
        notes: 'Harus pasir cor bersih dari lumpur'
      }
    ]
  },
  {
    id: 'mr-2',
    projectId: 'proj-1',
    mrNumber: 'MR-2026-002',
    date: '2026-07-14',
    relatedJob: 'Pemasangan Keramik Lantai 2 (Lobby & Koridor)',
    workLocation: 'Lobby Utama Lantai 2',
    requiredDate: '2026-07-18',
    status: 'Menunggu Persetujuan',
    createdBy: 'Budi Hartono',
    items: [
      {
        id: 'mri-2-1',
        name: 'Granite Tile 60x60 Indogress Glossy White',
        quantity: 180,
        unit: 'dus',
        notes: 'Sesuai spek material approved oleh owner'
      },
      {
        id: 'mri-2-2',
        name: 'Semen Mortar Perekat MU-400',
        quantity: 35,
        unit: 'sak',
        notes: 'Untuk perekat lantai granit instan'
      }
    ]
  },
  {
    id: 'mr-3',
    projectId: 'proj-1',
    mrNumber: 'MR-2026-003',
    date: '2026-07-10',
    relatedJob: 'Instalasi Kabel Listrik Utama (Feeder)',
    workLocation: 'Ruang Genset Utama ke Panel Dist',
    requiredDate: '2026-07-14',
    status: 'Ditolak',
    createdBy: 'Budi Hartono',
    rejectReason: 'Spesifikasi diameter kabel NYY yang diminta keliru. Seharusnya ukuran 4x95mm² sesuai addendum gambar elektrikal terbaru.',
    items: [
      {
        id: 'mri-3-1',
        name: 'Kabel NYY 4x70mm² Supreme',
        quantity: 150,
        unit: 'm',
        notes: 'Untuk tarikan kabel genset'
      }
    ]
  }
];

// Local Storage Helper Functions
export const loadData = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(`fieldconstruct_${key}`);
  if (data) {
    try {
      return JSON.parse(data) as T;
    } catch (e) {
      console.error('Error parsing local storage data for key:', key, e);
    }
  }
  return defaultValue;
};

export const saveData = <T>(key: string, value: T): void => {
  localStorage.setItem(`fieldconstruct_${key}`, JSON.stringify(value));
};
