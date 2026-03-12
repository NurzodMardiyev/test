export interface ApiUrlItem {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  label: string;
  comment: string;
  active: boolean;
  showSuccess: boolean;
  showWarning: boolean;
  roles: string[];
}

export interface ApiUrls {
  module: string;
  host: string;
  ssl: boolean;
  active: boolean;
  list: ApiUrlItem[];
}

export interface FindResultApiUrl {
  host: string;
  url: string;
  method: string;
  label: string;
}
