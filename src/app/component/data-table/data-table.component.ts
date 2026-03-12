import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { Table, TableFilterEvent, TableModule } from 'primeng/table';
import { Skeleton } from 'primeng/skeleton';
import { Tooltip } from 'primeng/tooltip';
import { DatePipe, NgClass } from '@angular/common';
import { FilterMetadata, SortEvent } from 'primeng/api';
import { firstValueFrom, Observable } from 'rxjs';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Button } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ThousandSpacePipe } from '../pipes/thousand-space.pipe';
import { ThousandSpaceNumberPipe } from '../pipes/thousand-space-number.pipe';
import { Tag } from 'primeng/tag';
import { startOfMonth } from 'date-fns';
import {DataTableInput, TableHeaderDTO, TableRowDto} from './datatable-input.model';
import { TableSortComponent } from '../table-sort/table-sort.component';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    TableModule, Tooltip, NgClass, Button, DatePicker,
    IconField, InputIcon, InputText, FormsModule,
    ThousandSpacePipe, ThousandSpaceNumberPipe,
    Skeleton, DatePipe, Tag, TableSortComponent,
  ],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss'
})
export class DataTableComponent implements OnInit, OnChanges {

  public permissions: Record<string, boolean> = {};

  @Input() tableHeader: TableHeaderDTO  = { headerCol: [], headerRow: [] };
  @Input() tableData: TableRowDto[] = [];
  @Input() loadFn?: (input: DataTableInput) => Observable<any>;
  @Input() dateStart: Date = startOfMonth(new Date());
  @Input() dateEnd: Date = new Date();
  @Input() timeName: string = '';
  @Input() isOutlet: boolean = false;
  @Input() severityMap: Record<string, string> = {};
  @Input() canCreate: boolean = false;

  @ViewChild('dtMainTablePaidUp') dt!: Table;
  @Output() openModal = new EventEmitter<any>();
  @Output() cardClick = new EventEmitter<string>();

  isLoading: boolean = false;
  isError: boolean = false;
  first: number = 0;
  totalRecords: number = 0;
  totalSum: number = 0;
  rows: number = 15;
  currentPage: number = 1;
  rowsPerPageOptions: number[] = [15, 25, 50];
  filters: any = {};
  searchValue: string | undefined;
  countFrozen = true;
  excelFilters: { [key: string]: string } = {};
  globalFilterFields: string[] = [];

  dataTableInput: DataTableInput = {
    draw: 0, start: 0, length: 15,
    search: { value: '', regex: false },
    order: [{ column: 0, dir: 'desc' }],
    columns: []
  };

  constructor(private translateService: TranslateService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tableHeader'] && this.tableHeader?.headerRow) {
      this.dataTableInput = { ...this.dataTableInput, columns: this.tableHeader.headerRow };
      this.globalFilterFields = this.tableHeader.headerRow
        .filter((col: any) => col.globalFilterFields === true)
        .map((col: any) => col.field);
    }
  }

  async ngOnInit(): Promise<void> {
    this.dataTableInput.columns = this.tableHeader?.headerRow ?? [];
    this.globalFilterFields = (this.tableHeader?.headerRow ?? [])
      .filter((col: any) => col.globalFilterFields === true)
      .map((col: any) => col.field);
    if (this.loadFn) await this.loadData();
  }

  async loadData(): Promise<void> {
    if (!this.loadFn) return;
    this.isLoading = true;
    this.isError = false;
    this.prepareColumnFilters();
    try {
      const response = await firstValueFrom(this.loadFn(this.dataTableInput));
      this.totalSum     = response.totalSum ?? 0;
      this.tableData    = response.data ?? [];
      this.totalRecords = response.recordsFiltered ?? response.recordsTotal ?? this.tableData.length;
    } catch (error) {
      this.isError = true;
      this.tableData = [];
      this.totalRecords = 0;
    } finally {
      this.isLoading = false;
    }
  }

  handleCardClick(event: MouseEvent, id: string | number): void {
    if (this.isLoading) return;
    this.cardClick.emit(String(id));
  }

  getSeverity(status: any): string {
    return this.severityMap[String(status)] ?? 'secondary';
  }

  getTagSeverity(value: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    const map: Record<string, any> = {
      'Ofragile': 'warn', 'General': 'secondary',
      'Oversize': 'info', 'Fragile': 'contrast', 'Hazardous': 'danger'
    };
    return map[value] ?? 'secondary';
  }

  getStatusSeverity(value: string, row: any): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast' {
    if (row?.holatType) return row.holatType;
    const map: Record<string, any> = {
      'Faol': 'success', "Yo'lda": 'warn',
      'Yetkazildi': 'info', 'Bekor qilindi': 'danger'
    };
    return map[value] ?? 'secondary';
  }

  getDateValue(rowData: any, col: any): any {
    if (!rowData || !col?.field) return null;
    const field = col.field;
    if (field.includes('.')) return field.split('.').reduce((a: any, p: string) => a?.[p], rowData) ?? null;
    if (rowData[field] !== undefined) return rowData[field];
    return rowData[field.toLowerCase()] ?? null;
  }

  public prepareColumnFilters(): void {
    this.excelFilters = {};
    this.dataTableInput.columns.forEach((column: any) => {
      const columnFilters = (this.filters as any)[column.data];
      if (!Array.isArray(columnFilters)) return;
      const glue = (columnFilters[0]?.operator || 'or').toLowerCase() === 'and' ? '&&' : '||';
      const searchParts = columnFilters.flatMap((filter: any) => {
        const v = filter.value;
        if (v === null || v === undefined ||
          (Array.isArray(v) && !v.length) ||
          (typeof v === 'string' && !v.trim())) return [];
        return Array.isArray(v) ? v.map((val: any) => `${filter.matchMode}:${val}`) : [`${filter.matchMode}:${v}`];
      });
      column.search = searchParts.length ? { value: searchParts.join(glue), regex: false } : { value: '', regex: false };
      if (searchParts.length) this.excelFilters[column.data] = searchParts.join(glue);
    });
    if (this.searchValue != null) {
      this.tableData = [];
      this.dataTableInput.start = 0;
      this.dataTableInput.search.value = this.searchValue;
    }
    if (this.timeName) {
      const col = this.dataTableInput.columns.find((c: any) => c.data === this.timeName);
      if (col) col.search.value = `${this.formatDate(this.dateStart)};${this.formatDate(this.dateEnd)}`;
    }
  }

  onFilter(event: TableFilterEvent): void { this.filters = event.filters || {}; this.loadData(); }

  onSort(event: SortEvent): void {
    const idx = this.dataTableInput.columns.findIndex((c: any) => c.data === event.field);
    if (idx !== -1) {
      this.dataTableInput.order = [{ column: idx, dir: event.order === 1 ? 'asc' : 'desc' }];
      this.loadData();
    }
  }

  clear(table: Table): void { table.clear(); this.searchValue = ''; this.filters = {}; this.loadData(); }

  pageChange(event: any): void {
    if (event.first !== this.dataTableInput.start || event.rows !== this.dataTableInput.length) {
      this.dataTableInput.start = event.first;
      this.dataTableInput.length = event.rows;
      this.first = event.first;
      this.currentPage = event.page + 1;
      this.loadData();
    }
  }

  public formatDate(date: Date | null | undefined): string {
    if (!date) return '';
    return `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2,'0')}-${date.getDate().toString().padStart(2,'0')}`;
  }

  isColumnFiltered(field: string): boolean {
    const m = (this.filters as any)?.[field];
    if (!m) return false;
    const check = (f: any) => f?.value !== null && f?.value !== undefined &&
      (!Array.isArray(f.value) || f.value.length > 0) &&
      (typeof f.value !== 'string' || f.value.trim() !== '');
    return Array.isArray(m) ? m.some(check) : check(m);
  }
}
