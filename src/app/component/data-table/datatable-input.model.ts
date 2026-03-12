export interface DataTableInput {
  draw: number;
  start: number;
  length: number;
  search: {
    value: string;
    regex: boolean;
  };
  order: {
    column: number;
    dir: 'asc' | 'desc';
  }[];
  columns: any[];
}

export interface HeaderCol {
  id: number;
  title: string;
  field: string;
  rowspan: number;
  colspan: number;
  className: string;
}

export interface HeaderRowSearch {
  value: string;
  regex: boolean;
}

export interface HeaderRow {
  id: number;
  title: string;
  field: string;
  data: string;
  className: string;
  isType: 'text' | 'tag' | 'status' | 'button';
  orderable: boolean;
  searchable: boolean;
  isHaveFilterIcon: boolean;
  globalFilterFields: boolean;
  tooltip: boolean;
  isSumma: boolean;
  isClickable: boolean;
  isCamelCase: boolean;
  search: HeaderRowSearch;
}

export interface TableHeaderDTO {
  headerCol: HeaderCol[];
  headerRow: HeaderRow[];
}

export interface TableRowDto {
  rowNumber?: number;
  id: string | number;
  marshrut: string;
  yukTuri: string;
  vazn: number;
  narx: number;
  holat: string;
  yaratilganSana: string;
  action?: any;
}
