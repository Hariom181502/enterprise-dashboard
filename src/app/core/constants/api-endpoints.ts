export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh'
  },
  USERS: {
    BASE: '/api/users',
    GET_BY_ID: '/api/users/:id',
    UPDATE: '/api/users/:id',
    DELETE: '/api/users/:id'
  },
  DASHBOARD: {
    STATS: '/api/dashboard/stats',
    CHARTS: '/api/dashboard/charts'
  }
};
