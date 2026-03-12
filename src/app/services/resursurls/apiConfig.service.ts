import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { apiConfigData } from './api-config.data';
import {FindResultApiUrl} from './apiConfigDto';

@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {

  /**
   * Moduldan label bo'yicha URL va host qaytaradi.
   * @param module - api-config.data.ts.ts dagi module nomi
   * @param label  - api-config.data.ts.ts dagi list[].label
   */
  loadConfigAndGetResultUrl(module: string, label: string): Observable<FindResultApiUrl> {
    const moduleConfig = apiConfigData.find(m => m.module === module && m.active);

    if (!moduleConfig) {
      return throwError(() => new Error(`Module topilmadi: "${module}"`));
    }

    const endpoint = moduleConfig.list.find((item: { label: string; active: any; }) => item.label === label && item.active);

    if (!endpoint) {
      return throwError(() => new Error(`Label topilmadi: "${label}" (module: "${module}")`));
    }

    return of({
      host:   moduleConfig.host,
      url:    endpoint.url,
      method: endpoint.method,
      label:  endpoint.label
    });
  }
}
