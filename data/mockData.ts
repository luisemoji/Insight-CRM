
import { FunnelData, PieData, BarData, Activity, RecentActivityItem, Customer, RevenueData, DealStageData } from '../types';

export const salesFunnelData: FunnelData[] = [
  { name: 'Visitantes', value: 1500, fill: '#2dd4bf' },
  { name: 'Prospectos', value: 1230, fill: '#14b8a6' },
  { name: 'Leads Calificados', value: 980, fill: '#0d9488' },
  { name: 'Propuestas', value: 750, fill: '#0f766e' },
  { name: 'Negociaciones', value: 500, fill: '#115e59' },
  { name: 'Cierres', value: 390, fill: '#134e4a' },
];

export const leadSourceData: PieData[] = [
  { name: 'Búsqueda Orgánica', value: 400 },
  { name: 'Redes Sociales', value: 300 },
  { name: 'Referencias', value: 300 },
  { name: 'Campaña de Email', value: 200 },
  { name: 'Publicidad Pagada', value: 278 },
];

export const PIE_COLORS = ['#06b6d4', '#14b8a6', '#0d9488', '#0e7490', '#115e59'];

export const campaignPerformanceData: BarData[] = [
  { name: 'WebApp Q1', clicks: 4000, conversions: 2400 },
  { name: 'Mobile App Launch', clicks: 3000, conversions: 1398 },
  { name: 'UI/UX Revamp', clicks: 2000, conversions: 9800 },
  { name: 'E-commerce Sale', clicks: 2780, conversions: 3908 },
  { name: 'Consulting Promo', clicks: 1890, conversions: 4800 },
];

export const activityHeatmapData: Activity[] = [
    { day: 'Dom', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 5) })) },
    { day: 'Lun', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 15) })) },
    { day: 'Mar', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 25) })) },
    { day: 'Mié', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 30) })) },
    { day: 'Jue', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 28) })) },
    { day: 'Vie', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 20) })) },
    { day: 'Sáb', hours: Array.from({ length: 12 }, (_, i) => ({ hour: `${(i*2)}h`, value: Math.floor(Math.random() * 10) })) },
];

export const recentActivityData: RecentActivityItem[] = [
  { id: 1, user: { name: 'Ana Torres', avatar: 'https://picsum.photos/id/1011/40/40' }, action: 'envió una propuesta para', target: 'Proyecto "Aura"', time: 'hace 5 min' },
  { id: 2, user: { name: 'Carlos Vega', avatar: 'https://picsum.photos/id/1012/40/40' }, action: 'se convirtió en un lead de', target: 'Campaña UI/UX', time: 'hace 2 horas' },
  { id: 3, user: { name: 'Sofia Reyes', avatar: 'https://picsum.photos/id/1027/40/40' }, action: 'cerró el trato para', target: 'E-commerce "Natura"', time: 'hace 8 horas' },
  { id: 4, user: { name: 'Javier Peña', avatar: 'https://picsum.photos/id/1005/40/40' }, action: 'solicitó información sobre', target: 'Desarrollo Móvil', time: 'hace 1 día' },
  { id: 5, user: { name: 'Laura Gómez', avatar: 'https://picsum.photos/id/1014/40/40' }, action: 'agendó una llamada para', target: 'Consultoría Estratégica', time: 'hace 1 día' },
];

export const customerData: Customer[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Cliente ${i + 1}`,
  email: `cliente${i + 1}@example.com`,
  company: `Empresa ${String.fromCharCode(65 + (i % 26))}`,
  status: ['Active', 'Lead', 'Churned'][i % 3] as 'Active' | 'Lead' | 'Churned',
  signupDate: `2023-0${(i % 9) + 1}-${(i % 28) + 1}`,
  avatar: `https://picsum.photos/id/${10 + i}/40/40`,
}));

export const revenueData: RevenueData[] = [
  { month: 'Ene', revenue: 4000 }, { month: 'Feb', revenue: 3000 }, { month: 'Mar', revenue: 5000 },
  { month: 'Abr', revenue: 4500 }, { month: 'May', revenue: 6000 }, { month: 'Jun', revenue: 5500 },
  { month: 'Jul', revenue: 7000 },
];

export const dealStageData: DealStageData[] = [
  { stage: 'Prospecto', count: 120 }, { stage: 'Calificado', count: 95 }, { stage: 'Propuesta', count: 75 },
  { stage: 'Negociación', count: 50 }, { stage: 'Cerrado', count: 35 },
];

export const sparklineData = [
  { value: 400 }, { value: 300 }, { value: 500 }, { value: 450 }, { value: 700 }, { value: 600 }, { value: 900 }
];
