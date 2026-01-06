
import { Category, CategoryGroup } from './types';

export const COLORS = {
  obsidian: '#0A0A0B',
  crimson: '#CF202E',
  emerald: '#00DF81',
  charcoal: '#1F1F23',
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Ventas', icon: 'TrendingUp', color: '#00DF81', group: CategoryGroup.PROFESSIONAL },
  { id: 'cat-2', name: 'Sueldos', icon: 'UserCircle', color: '#CF202E', group: CategoryGroup.PROFESSIONAL },
  { id: 'cat-3', name: 'Alquiler', icon: 'Home', color: '#3B82F6', group: CategoryGroup.PROFESSIONAL },
  { id: 'cat-4', name: 'BNI / Networking', icon: 'Users', color: '#CF202E', group: CategoryGroup.PROFESSIONAL },
  { id: 'cat-5', name: 'Comida', icon: 'Utensils', color: '#F59E0B', group: CategoryGroup.PERSONAL },
  { id: 'cat-6', name: 'Transporte', icon: 'Car', color: '#6366F1', group: CategoryGroup.PERSONAL },
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatCurrencyCompact = (amount: number) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
};

export const MONTHS_2026 = [
  'Ene 2026', 'Feb 2026', 'Mar 2026', 'Abr 2026', 'May 2026', 'Jun 2026',
  'Jul 2026', 'Ago 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dic 2026'
];
