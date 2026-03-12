import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tag } from 'primeng/tag';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { Skeleton } from 'primeng/skeleton';
import { firstValueFrom } from 'rxjs';
import { LogisticService } from '../../services/logistic/logistic';
import {PermissionsService} from '../../services/permissons/permissions';
import {
  ALLOWED_STATUS_TRANSITIONS, PTagSeverity, SHIPMENT_STATUS_SEVERITY, ShipmentStatus, YUK_TURI_SEVERITY, YukTuri,
} from '../../services/permissons/StatusEnum';

@Component({
  selector: 'app-shipment-info',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Tag,
    Button,
    Select,
    Skeleton,
  ],
  templateUrl: './shipment-info.html',
  styleUrl:    './shipment-info.scss'
})
export class ShipmentInfo implements OnInit {

  shipmentId!: number;
  info: any    = null;
  isLoading    = false;
  isError      = false;

  selectedStatus: { label: string; value: string } | null = null;
  statusOptions:  { label: string; value: string }[] = [];
  isSaving = false;

  canChangeStatus = false;

  constructor(
    private route:       ActivatedRoute,
    private router:      Router,
    private logisticsService: LogisticService,
    private permissions: PermissionsService,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.shipmentId = id;
        this.loadInfo(id);
      } else {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  private async loadInfo(id: number): Promise<void> {
    this.isLoading = true;
    this.isError   = false;
    this.info      = null;

    try {
      const data = await firstValueFrom(this.logisticsService.getShipmentInfo(id));
      this.info  = data;

      this.canChangeStatus = this.permissions.canAccess(
        ShipmentInfo,
        'status_change',
        data.holat
      );

      const transitions = ALLOWED_STATUS_TRANSITIONS[data.holat as ShipmentStatus] ?? [];
      this.statusOptions = transitions.map(s => ({ label: s, value: s }));
      this.selectedStatus = null;

    } catch (err) {
      console.error('Shipment info yuklanmadi:', err);
      this.isError = true;
    } finally {
      this.isLoading = false;
    }
  }

  async onStatusSave(): Promise<void> {
    if (!this.selectedStatus || !this.info || this.isSaving) return;
    this.isSaving = true;
    try {
      await firstValueFrom(
        this.logisticsService.updateShipmentStatus(this.info.id, this.selectedStatus.value)
      );
      this.info.holat = this.selectedStatus.value;
      this.canChangeStatus = this.permissions.canAccess(
        ShipmentInfo, 'status_change', this.info.holat
      );
      const transitions = ALLOWED_STATUS_TRANSITIONS[this.info.holat as ShipmentStatus] ?? [];
      this.statusOptions  = transitions.map(s => ({ label: s, value: s }));
      this.selectedStatus = null;
    } catch (err) {
      console.error('Holat o\'zgartirilmadi:', err);
    } finally {
      this.isSaving = false;
    }
  }

  getStatusSeverity(value: string, historyItem?: any): any {
    if (historyItem?.type) return historyItem.type;
    return SHIPMENT_STATUS_SEVERITY[value as ShipmentStatus] ?? 'secondary';
  }

  getTagSeverity(value: string): PTagSeverity {
    return YUK_TURI_SEVERITY[value as YukTuri] ?? 'secondary';
  }

  formatCurrency(value: number): string {
    if (!value && value !== 0) return '-';
    return new Intl.NumberFormat('uz-UZ').format(value) + ' so\'m';
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  ref(): void {
    console.log(1)
  }
}
