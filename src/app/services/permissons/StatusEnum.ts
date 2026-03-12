
export enum ShipmentStatus {
  FAOL           = 'Faol',
  YOLDA          = "Yo'lda",
  YETKAZILDI     = 'Yetkazildi',
  BEKOR_QILINDI  = 'Bekor qilindi',
  KUTILMOQDA     = 'Kutilmoqda',
  MODERATSIYA    = 'Moderatsiya',
}

export enum YukTuri {
  GENERAL   = 'General',
  OFRAGILE  = 'Ofragile',
  FRAGILE   = 'Fragile',
  OVERSIZE  = 'Oversize',
  HAZARDOUS = 'Hazardous',
}

export enum UserRole {
  ADMIN  = 'ROLE_ADMIN',
  USER   = 'ROLE_USER',
  DRIVER = 'ROLE_DRIVER',
}

export enum PermissionRole {
  LOGISTICS_READ          = 'ROLE_LOGISTICS_READ',
  LOGISTICS_CREATE        = 'ROLE_LOGISTICS_CREATE',
  LOGISTICS_UPDATE        = 'ROLE_LOGISTICS_UPDATE',
  LOGISTICS_DELETE        = 'ROLE_LOGISTICS_DELETE',
  LOGISTICS_STATUS_CHANGE = 'ROLE_LOGISTICS_STATUS_CHANGE',
  LOGISTICS_ADMIN         = 'ROLE_LOGISTICS_ADMIN',
}

export const SHIPMENT_STATUS_SEVERITY: Record<ShipmentStatus, string> = {
  [ShipmentStatus.FAOL]:          'success',
  [ShipmentStatus.YOLDA]:         'warn',
  [ShipmentStatus.YETKAZILDI]:    'info',
  [ShipmentStatus.BEKOR_QILINDI]: 'danger',
  [ShipmentStatus.KUTILMOQDA]:    'secondary',
  [ShipmentStatus.MODERATSIYA]:   'secondary',
};

export type PTagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';

export const YUK_TURI_SEVERITY: Record<YukTuri, PTagSeverity> = {
  [YukTuri.GENERAL]:   'secondary',
  [YukTuri.OFRAGILE]:  'warn',
  [YukTuri.FRAGILE]:   'contrast',
  [YukTuri.OVERSIZE]:  'info',
  [YukTuri.HAZARDOUS]: 'danger',
};

export const ALLOWED_STATUS_TRANSITIONS: Record<ShipmentStatus, ShipmentStatus[]> = {
  [ShipmentStatus.KUTILMOQDA]:    [ShipmentStatus.MODERATSIYA, ShipmentStatus.BEKOR_QILINDI],
  [ShipmentStatus.MODERATSIYA]:   [ShipmentStatus.FAOL, ShipmentStatus.BEKOR_QILINDI],
  [ShipmentStatus.FAOL]:          [ShipmentStatus.YOLDA, ShipmentStatus.BEKOR_QILINDI],
  [ShipmentStatus.YOLDA]:         [ShipmentStatus.YETKAZILDI, ShipmentStatus.BEKOR_QILINDI],
  [ShipmentStatus.YETKAZILDI]:    [],
  [ShipmentStatus.BEKOR_QILINDI]: [],
};

