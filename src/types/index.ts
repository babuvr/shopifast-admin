import { Icons } from '@/components/icons';
import { Shop } from '@/constants/data';

export interface NavItem {
  title: string;
  url: string;
  disabled?: boolean;
  external?: boolean;
  icon?: keyof typeof Icons;
  label?: string;
  description?: string;
  isActive?: boolean;
  items?: NavItem[];
}

export interface NavItemWithChildren extends NavItem {
  items: NavItemWithChildren[];
}

export interface NavItemWithOptionalChildren extends NavItem {
  items?: NavItemWithChildren[];
}

export interface FooterItem {
  title: string;
  items: {
    title: string;
    href: string;
    external?: boolean;
  }[];
}

export type MainNavItem = NavItemWithOptionalChildren;

export type SidebarNavItem = NavItemWithChildren;

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}
export type ApiResponse<T> =
  | {
      data: T;
      error: null;
    }
  | {
      data: null;
      error: {
        message: string;
        code: string;
        status: number;
      };
    };

export type RequestOptions<TData = unknown> = {
  url: string;
  params?: Record<string, unknown>;
  data?: TData;
};

export type ApiClientOptions<TData = unknown> = {
  url: string;
  params?: Record<string, unknown>;
  data?: TData;
};
