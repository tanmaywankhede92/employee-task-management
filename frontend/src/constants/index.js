export const ROLES = {
  ADMIN: 'admin',
  EMPLOYEE: 'employee'
};

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed'
};

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

export const STATUS_COLORS = {
  pending: { bg: '#FEF3C7', color: '#92400E' },
  in_progress: { bg: '#DBEAFE', color: '#1E40AF' },
  completed: { bg: '#D1FAE5', color: '#065F46' },
  overdue: { bg: '#FEE2E2', color: '#991B1B' }
};

export const PRIORITY_COLORS = {
  low: { bg: '#E0E7FF', color: '#3730A3' },
  medium: { bg: '#FEF3C7', color: '#92400E' },
  high: { bg: '#FED7AA', color: '#9A3412' },
  urgent: { bg: '#FEE2E2', color: '#991B1B' }
};

export const NOTIFICATION_TYPES = {
  TASK_ASSIGNED: 'task_assigned',
  TASK_COMPLETED: 'task_completed',
  DUE_TOMORROW: 'due_tomorrow',
  OVERDUE: 'overdue',
  INFO: 'info'
};

export const SORT_ORDERS = {
  ASC: 'asc',
  DESC: 'desc'
};

export const DEFAULT_PAGE_SIZE = 10;

export const FILE_TYPES = '.pdf,.jpg,.jpeg,.png';

export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    EMPLOYEES: '/admin/employees',
    EMPLOYEES_ADD: '/admin/employees/add',
    EMPLOYEES_EDIT: (id) => `/admin/employees/${id}/edit`,
    EMPLOYEES_DETAILS: (id) => `/admin/employees/${id}`,
    TASKS: '/admin/tasks',
    TASKS_ADD: '/admin/tasks/add',
    TASKS_EDIT: (id) => `/admin/tasks/${id}/edit`,
    TASKS_DETAILS: (id) => `/admin/tasks/${id}`,
    REPORTS: '/admin/reports',
    PROFILE: '/admin/profile'
  },
  EMPLOYEE: {
    DASHBOARD: '/employee/dashboard',
    TASKS: '/employee/tasks',
    TASKS_DETAILS: (id) => `/employee/tasks/${id}`,
    PROFILE: '/employee/profile'
  }
};
