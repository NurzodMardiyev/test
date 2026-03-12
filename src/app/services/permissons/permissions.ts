import { Injectable } from '@angular/core';
import {ShipmentInfo} from '../../module/shipment-info/shipment-info';
import {PermissionRole, ShipmentStatus} from './StatusEnum';
import {AuthService} from '../auth/auth-service';

interface PermissionConfig {
  roles: string[];
  conditions?: (status: string) => boolean;
}

@Injectable({ providedIn: 'root' })
export class PermissionsService {

  private userRoles: string[] = [];

  private readonly permissionsMap = new Map<Function, Record<string, PermissionConfig>>([

    [ShipmentInfo, {

      'status_change': {
        roles: [PermissionRole.LOGISTICS_STATUS_CHANGE, PermissionRole.LOGISTICS_ADMIN],
        conditions: (status) => [
          ShipmentStatus.FAOL,
          ShipmentStatus.YOLDA,
          ShipmentStatus.MODERATSIYA,
          ShipmentStatus.KUTILMOQDA,
        ].includes(status as ShipmentStatus)
      },

      'delete': {
        roles: [PermissionRole.LOGISTICS_ADMIN],
      },

      'read': {
        roles: [
          PermissionRole.LOGISTICS_READ,
          PermissionRole.LOGISTICS_ADMIN,
        ],
      },
    }],

  ]);

  constructor(private authService: AuthService) {
    this.userRoles = this.authService.getUserPermissions();
  }

  canAccess(component: Function, key: string, status: string): boolean {
    const permission = this.permissionsMap.get(component)?.[key];
    if (!permission) return false;

    const hasRole = this.userRoles.some(role => permission.roles.includes(role));
    if (status !== 'null') {
      const meetsCondition = permission.conditions ? permission.conditions(status) : true;
      return hasRole && meetsCondition;
    }

    return hasRole;
  }
}
