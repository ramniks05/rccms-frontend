export interface Tenant {
  id: number;
  lgd_code: string;
  state_name: string;
  state_code: string;
  db_host: string;
  db_port: number;
  db_name: string;
  status: 'active' | 'pending' | 'inactive';
  created_at: string;
  features: TenantFeatures;
  configuration: TenantConfiguration;
}

export interface TenantFeatures {
  dsc: boolean;
  payment: boolean;
  sms: boolean;
  email: boolean;
  notification: boolean;
}

export interface TenantConfiguration {
  case_number_prefix: string;
  auto_assign_officers: boolean;
  require_dsc_signature: boolean;
  payment_gateway: string | null;
  sms_provider: string | null;
}

export interface TenantContext {
  lgd_code: string;
  tenant_id: number;
  state_name: string;
  state_code: string;
}
