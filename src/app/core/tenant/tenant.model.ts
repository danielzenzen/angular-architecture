export interface Tenant {
  id: string;
  name: string;
  description: string;
  url: string;
  isActive: boolean;
  isRequired: boolean;
}

export interface TenantCreate {
  name: string;
  description?: string;
  url: string;
  isActive: boolean;
  isRequired: boolean;
}

export interface TenantUpdate {
  id: string;
  name?: string;
  description?: string;
  url?: string;
  isActive?: boolean;
  isRequired?: boolean;
}
