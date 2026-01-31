import { NavItem } from '@/types';

export type Shop = {
  id: number;
  domain: string;
  isActive: boolean;
  shopData: {
    domain: string;
    email: string;
    country: string;
    currency: string;
  };
  settings: {
    timezone: string;
    language: string;
  };
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};

export type Activity = {
  id: number;
  title: string;
  details: string;
  activityType: string;
  createdAt: string;
  updatedAt: string;
};

export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: 'dashboard',
    isActive: false,
    items: [] // Empty array as there are no child items for Dashboard
  },
  {
    title: 'Shops',
    url: '/dashboard/shops',
    icon: 'store',
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Users',
    url: '/dashboard/users',
    icon: 'user',
    isActive: false,
    items: [] // No child items
  }
];
