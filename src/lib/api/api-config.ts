// lib/api/api-config.ts
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
  endpoints: {
    shops: '/api/admin/shops'
  },
  headers: {
    'Content-Type': 'application/json'
  }
} as const;
