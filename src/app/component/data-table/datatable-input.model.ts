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
