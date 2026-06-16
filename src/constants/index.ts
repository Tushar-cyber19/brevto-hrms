// Status Constants
export const INTERN_STATUSES = {
  SELECTED: 'SELECTED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED',
  ON_HOLD: 'ON_HOLD',
} as const;

export const OFFER_STATUSES = {
  DRAFT: 'DRAFT',
  GENERATED: 'GENERATED',
  SENT: 'SENT',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
} as const;

export const AGREEMENT_STATUSES = {
  DRAFT: 'DRAFT',
  GENERATED: 'GENERATED',
  SENT: 'SENT',
  SIGNED: 'SIGNED',
  REJECTED: 'REJECTED',
} as const;

// Department Constants
export const DEPARTMENTS = [
  { id: 'eng', name: 'Engineering' },
  { id: 'sales', name: 'Sales' },
  { id: 'marketing', name: 'Marketing' },
  { id: 'hr', name: 'HR' },
  { id: 'finance', name: 'Finance' },
  { id: 'operations', name: 'Operations' },
] as const;

// Role Constants
export const ROLES = [
  { id: 'backend_engineer', name: 'Backend Engineer' },
  { id: 'frontend_engineer', name: 'Frontend Engineer' },
  { id: 'fullstack_engineer', name: 'Fullstack Engineer' },
  { id: 'devops_engineer', name: 'DevOps Engineer' },
  { id: 'qa_engineer', name: 'QA Engineer' },
  { id: 'product_manager', name: 'Product Manager' },
  { id: 'data_analyst', name: 'Data Analyst' },
  { id: 'business_analyst', name: 'Business Analyst' },
  { id: 'sales_executive', name: 'Sales Executive' },
  { id: 'marketing_specialist', name: 'Marketing Specialist' },
  { id: 'hr_specialist', name: 'HR Specialist' },
  { id: 'finance_analyst', name: 'Finance Analyst' },
] as const;

// Template Types
export const TEMPLATE_TYPES = {
  OFFER_LETTER: 'OFFER_LETTER',
  AGREEMENT: 'AGREEMENT',
  CERTIFICATE: 'CERTIFICATE',
  EMAIL: 'EMAIL',
} as const;

// Email Types
export const EMAIL_TYPES = {
  OFFER_SENT: 'OFFER_SENT',
  AGREEMENT_SENT: 'AGREEMENT_SENT',
  CERTIFICATE_SENT: 'CERTIFICATE_SENT',
  PASSWORD_RESET: 'PASSWORD_RESET',
  OTHER: 'OTHER',
} as const;

export const EMAIL_STATUSES = {
  PENDING: 'PENDING',
  SENT: 'SENT',
  FAILED: 'FAILED',
} as const;

// Sidebar Navigation
export const SIDEBAR_ITEMS = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    label: 'Intern Management',
    icon: 'Users',
    submenu: [
      { label: 'All Interns', href: '/interns' },
      { label: 'Create Intern', href: '/interns/new' },
    ],
  },
  {
    label: 'Documents',
    icon: 'FileText',
    submenu: [
      { label: 'Offers', href: '/offers' },
      { label: 'Agreements', href: '/agreements' },
      { label: 'Certificates', href: '/certificates' },
    ],
  },
  {
    label: 'Templates',
    icon: 'BookOpen',
    submenu: [
      { label: 'Offer Templates', href: '/templates/offers' },
      { label: 'Agreement Templates', href: '/templates/agreements' },
      { label: 'Email Templates', href: '/templates/emails' },
    ],
  },
  {
    label: 'Administration',
    icon: 'Settings',
    submenu: [
      { label: 'Users', href: '/users' },
      { label: 'Audit Logs', href: '/audit' },
      { label: 'Settings', href: '/settings' },
    ],
  },
] as const;

// Date Formats
export const DATE_FORMAT = 'MMM dd, yyyy';
export const DATE_TIME_FORMAT = 'MMM dd, yyyy HH:mm';
export const INPUT_DATE_FORMAT = 'yyyy-MM-dd';

// Session timeout in minutes
export const SESSION_TIMEOUT_MINUTES = 30;

// Items per page for pagination
export const ITEMS_PER_PAGE = 10;

// Status Badge Colors
export const STATUS_COLORS = {
  SELECTED: 'bg-blue-100 text-blue-800',
  ACTIVE: 'bg-green-100 text-green-800',
  COMPLETED: 'bg-purple-100 text-purple-800',
  REJECTED: 'bg-red-100 text-red-800',
  ON_HOLD: 'bg-yellow-100 text-yellow-800',
  DRAFT: 'bg-gray-100 text-gray-800',
  GENERATED: 'bg-blue-100 text-blue-800',
  SENT: 'bg-cyan-100 text-cyan-800',
  SIGNED: 'bg-green-100 text-green-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  FAILED: 'bg-red-100 text-red-800',
} as const;
