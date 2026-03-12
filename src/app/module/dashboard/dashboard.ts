import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Observable } from 'rxjs';
import { CardConfig, Status } from '../../component/status/status';
import { Card } from 'primeng/card';
import {DataTableComponent} from '../../component/data-table/data-table.component';
import {shipmentsTableHeader} from './dashboard-table';
import {DataTableInput} from '../../component/data-table/datatable-input.model';
import {History} from '../../component/history/history';
import {LogisticService} from '../../services/logistic/logistic';
import {Router} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DataTableComponent,
    Status,
    DataTableComponent,
    History,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  cardConfigs: CardConfig[] = [];

  tableHeader = shipmentsTableHeader;
  tableData: any[] = [];
  totalRecords = 0;

  historyVisible: boolean = false;
  historyShipmentId: number = 0;
  historyTitleName: string = '';

  shipmentsLoadFn = (input: DataTableInput): Observable<any> =>
    this.logisticsService.getShipments(input);

  constructor(
    private logisticsService: LogisticService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    this.logisticsService.getDashboardStats().subscribe({
      next: (info) => {
        this.cardConfigs = [
          {
            id: '1',
            title: 'Jami_yuklar',
            count: info?.TOTAL_COUNT ?? 0,
            icon: 'pi pi-objects-column',
            countColor: 'text-blue-600',
            footerColor: 'bg-blue-500',
            hoverEffect: true
          },
          {
            id: '2',
            title: 'Faol',
            count: info?.COUNT_ACTIVE ?? 0,
            icon: 'pi pi-check-circle',
            countColor: 'text-emerald-500',
            footerColor: 'bg-emerald-500',
            hoverEffect: true
          },
          {
            id: '3',
            title: 'Yolda',
            count: info?.COUNT_ON_ROAD ?? 0,
            icon: 'pi pi-truck',
            countColor: 'text-amber-500',
            footerColor: 'bg-amber-500',
            hoverEffect: true
          },
          {
            id: '4',
            title: 'Yetkazildi',
            count: info?.COUNT_DELIVERED ?? 0,
            icon: 'pi pi-box',
            countColor: 'text-blue-900',
            footerColor: 'bg-blue-900',
            hoverEffect: true
          },
          {
            id: '5',
            title: 'Bekor_qilindi',
            count: info?.COUNT_CANCELLED ?? 0,
            icon: 'pi pi-times-circle',
            countColor: 'text-red-500',
            footerColor: 'bg-red-500',
            hoverEffect: true
          }
        ];
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Stats yuklanmadi:', err)
    });
  }

  onCardClick(id: string): void {
    console.log('Card clicked:', id);

    this.router.navigate(['/info'], {
      queryParams: { id: id }
    });
  }

  onCardClickStatus(id: string): void {
    console.log('Card clicked:', id);

  }

  onModalOpen(event: any): void {
    console.log(event)
    this.historyShipmentId = Number(event?.id ?? event?.id ?? 0);
    this.historyTitleName  = event?.rowData?.marshrut ?? '';
    this.historyVisible    = true;
  }

  onHistoryClosed(): void {
    this.historyVisible = false;
  }
}
