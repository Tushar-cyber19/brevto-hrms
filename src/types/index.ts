// Auth Types
export type AppUserRole = 'admin' | 'hr' | 'manager';

export interface AppUser {
  id: string;
  email: string;
  role: AppUserRole;
  created_at: string;
}

// Intern Types
export interface Intern {
  id: string;
  intern_code: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  college: string;
  university: string;
  role: string;
  department_id: string;
  manager_id?: string;
  stipend: number;
  start_date: string;
  end_date: string;
  status: 'SELECTED' | 'ACTIVE' | 'COMPLETED' | 'REJECTED' | 'ON_HOLD';
  notes?: string;
  created_at: string;
  updated_at: string;
}

// Offer Letter Types
export interface OfferLetter {
  id: string;
  offer_number: string;
  intern_id: string;
  status: 'DRAFT' | 'GENERATED' | 'SENT' | 'ACCEPTED' | 'REJECTED';
  generated_date: string;
  sent_date?: string;
  template_id?: string;
  pdf_path?: string;
  created_at: string;
  updated_at: string;
}

// Agreement Types
export interface Agreement {
  id: string;
  agreement_number: string;
  intern_id: string;
  offer_letter_id?: string;
  status: 'DRAFT' | 'GENERATED' | 'SENT' | 'SIGNED' | 'REJECTED';
  signed_status: boolean;
  signed_date?: string;
  generated_date: string;
  sent_date?: string;
  template_id?: string;
  pdf_path?: string;
  created_at: string;
  updated_at: string;
}

// Certificate Types
export interface Certificate {
  id: string;
  certificate_number: string;
  intern_id: string;
  issue_date: string;
  completion_date: string;
  performance_remarks?: string;
  pdf_path?: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

// Template Types
export interface Template {
  id: string;
  name: string;
  type: 'OFFER_LETTER' | 'AGREEMENT' | 'CERTIFICATE' | 'EMAIL';
  content: string;
  version: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Email Log Types
export interface EmailLog {
  id: string;
  recipient: string;
  subject: string;
  type: 'OFFER_SENT' | 'AGREEMENT_SENT' | 'CERTIFICATE_SENT' | 'PASSWORD_RESET' | 'OTHER';
  status: 'PENDING' | 'SENT' | 'FAILED';
  sent_date?: string;
  error_message?: string;
  created_at: string;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  previous_value?: Record<string, any>;
  new_value?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

// Dashboard KPI Types
export interface DashboardKPIs {
  total_interns: number;
  active_interns: number;
  completed_interns: number;
  pending_offers: number;
  pending_agreements: number;
  certificates_issued: number;
}

// Recent Activity Types
export interface RecentActivity {
  id: string;
  type: 'INTERN_CREATED' | 'OFFER_GENERATED' | 'AGREEMENT_SIGNED' | 'CERTIFICATE_ISSUED';
  intern_name: string;
  date: string;
  details?: string;
}
