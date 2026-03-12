// models/auth.model.ts

export interface AuthUser {
  id:          number;
  phone:       string;
  password:    string;
  fullName:    string;
  role:        string;        // 'ROLE_ADMIN' | 'ROLE_USER' | 'ROLE_DRIVER'
  permissions: string[];      // ['ROLE_LOGISTICS_READ', 'ROLE_LOGISTICS_STATUS_CHANGE', ...]
}

export interface LoginRequest {
  phone:    string;           // '+998901234567'
  password: string;
}

export interface AuthSession {
  user:      Omit<AuthUser, 'password'>;  // passwordsiz user
  token:     string;                      // base64(id|role|timestamp)
  expiresAt: number;                      // Date.now() + 8soat (unix ms)
}
