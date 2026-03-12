export interface HistoryModel {
  id: number;
  shipmentId: number;
  status: string;
  statusName: string;
  insTime: string;
  insUserName: string;
  comment: string | null;
}
