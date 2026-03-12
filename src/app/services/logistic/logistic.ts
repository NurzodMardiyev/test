import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {map, Observable, switchMap} from 'rxjs';
import {FindResultApiUrl} from '../resursurls/apiConfigDto';
import {ApiConfigService} from '../resursurls/apiConfig.service';
import {DataTableInput} from '../../component/data-table/datatable-input.model';
import {HistoryModel} from '../../component/history/history.model';

@Injectable({
  providedIn: 'root'
})
export class LogisticService {

  private moduleUrl!: FindResultApiUrl;

  constructor(
    private http: HttpClient,
    private apiConfigService: ApiConfigService
  ) {}

  getShipments(input: DataTableInput): Observable<any> {
    return this.apiConfigService
      .loadConfigAndGetResultUrl('logistics-shipments', 'shipments_list')
      .pipe(
        switchMap(cfg => {
          this.moduleUrl = cfg;
          return this.http.get<any>(`${cfg.host}${cfg.url}`);
        })
      );
  }


  getDashboardStats(): Observable<any> {
    return this.apiConfigService
      .loadConfigAndGetResultUrl('logistics-shipments', 'dashboard_stats')
      .pipe(
        switchMap(cfg => this.http.get<any>(`${cfg.host}${cfg.url}`))
      );
  }

  getHistory(shipmentId: number): Observable<HistoryModel[]> {
    return this.apiConfigService
      .loadConfigAndGetResultUrl('logistics-shipments', 'history_list')
      .pipe(
        switchMap(cfg =>
          this.http.get<{ data: HistoryModel[] }>(`${cfg.host}${cfg.url}`)
        ),
        map(response =>
          (response.data ?? []).filter(item => item.shipmentId === shipmentId)
        )
      );
  }

  updateShipmentStatus(id: string, status: any): Observable<any> {
    return this.apiConfigService
      .loadConfigAndGetResultUrl('logistics-routes', 'routes_list')
      .pipe(
        switchMap(cfg => {
          this.moduleUrl = cfg;
          return this.http.get<any>(`${cfg.host}${cfg.url}`);
        })
      );
  }

  getShipmentInfo(id: number): Observable<any> {
    return this.apiConfigService
      .loadConfigAndGetResultUrl('logistics-shipments', 'shipment_info')
      .pipe(switchMap(cfg =>
        this.http.get<any>(`${cfg.host}${cfg.url}`)
      ));
  }


}
