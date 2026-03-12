import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {HistoryModel} from './history.model';
import {firstValueFrom} from 'rxjs';
import {Dialog} from 'primeng/dialog';
import {Timeline} from 'primeng/timeline';
import {Tag} from 'primeng/tag';
import {DatePipe, NgClass} from '@angular/common';
import {ProgressSpinner} from 'primeng/progressspinner';
import {LogisticService} from '../../services/logistic/logistic';

@Component({
  selector: 'app-history',
  imports: [
    Dialog,
    Timeline,
    Tag,
    DatePipe,
    ProgressSpinner,
    NgClass
  ],
  templateUrl: './history.html',
  standalone: true,
  styleUrl: './history.scss'
})
export class History implements OnChanges {

  @Input() visible: boolean = false;
  @Input() shipmentId!: number;
  @Input() titleName: string = '';

  @Output() closed = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  listHistory: HistoryModel[] = [];
  isLoading: boolean = false;
  isError: boolean = false;

  readonly severityMap: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
    ACTIVE:    'success',
    ON_ROAD:   'warn',
    DELIVERED: 'info',
    CANCELLED: 'danger',
  };

  readonly iconMap: Record<string, string> = {
    ACTIVE:    'pi pi-check-circle',
    ON_ROAD:   'pi pi-truck',
    DELIVERED: 'pi pi-box',
    CANCELLED: 'pi pi-times-circle',
  };

  readonly colorMap: Record<string, string> = {
    ACTIVE:    'bg-emerald-500',
    ON_ROAD:   'bg-amber-500',
    DELIVERED: 'bg-blue-500',
    CANCELLED: 'bg-red-500',
  };

  constructor(private logisticService: LogisticService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible && this.shipmentId) {
      this.loadHistory();
    }
    if (changes['visible'] && !this.visible) {
      this.listHistory = [];
      this.isError = false;
    }
  }

  async loadHistory(): Promise<void> {
    if (!this.shipmentId) return;

    this.isLoading = true;
    this.isError = false;

    try {
      this.listHistory = await firstValueFrom(
        this.logisticService.getHistory(this.shipmentId)
      );
    } catch (err) {
      console.error('Tarix yuklanmadi:', err);
      this.isError = true;
      this.listHistory = [];
    } finally {
      this.isLoading = false;
    }
  }

  onHide(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.closed.emit();
  }

  getSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    return this.severityMap[status] ?? 'secondary';
  }

  getIcon(status: string): string {
    return this.iconMap[status] ?? 'pi pi-circle';
  }

  getColor(status: string): string {
    return this.colorMap[status] ?? 'bg-gray-400';
  }
}
