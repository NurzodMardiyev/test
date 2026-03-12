
// true - local JSON, false - real server
import {ApiUrls} from './apiConfigDto';

const USE_LOCAL = true;

const INTERNAL_API_HOST = 'http://172.16.0.1:8080';
const LOCAL_JSON_HOST   = 'assets/mock';

const getHost = (realPath: string, localPath: string): string =>
  USE_LOCAL ? localPath : realPath;

export const apiConfigData: ApiUrls[] = [

  {
    module: 'logistics-shipments',
    host: getHost(INTERNAL_API_HOST, LOCAL_JSON_HOST),
    ssl: false,
    active: true,
    list: [
      {
        url: '/shipments.json',
        method: 'GET',
        label: 'shipments_list',
        comment: 'Yuk tashishlar ro\'yxati',
        active: true,
        showSuccess: false,
        showWarning: true,
        roles: ['ROLE_LOGISTICS_READ']
      },
      {
        url: '/status.json',
        method: 'GET',
        label: 'dashboard_stats',
        comment: 'Dashboard statistikasi',
        active: true,
        showSuccess: false,
        showWarning: false,
        roles: ['ROLE_LOGISTICS_READ']
      },
      {
        url: '/history.json',
        method: 'GET',
        label: 'history_list',
        comment: 'Yuk tarixi',
        active: true,
        showSuccess: false,
        showWarning: false,
        roles: ['ROLE_LOGISTICS_READ']
      },
      {
        url: '/shipmentinfo.json',
        method: 'GET',
        label: 'shipment_info',
        comment: 'Marshrutlar ro\'yxati',
        active: true,
        showSuccess: false,
        showWarning: true,
        roles: ['ROLE_LOGISTICS_READ']
      },
      {
        url: '/drivers.json',
        method: 'GET',
        label: 'drivers_list',
        comment: 'Haydovchilar ro\'yxati',
        active: true,
        showSuccess: false,
        showWarning: true,
        roles: ['ROLE_LOGISTICS_READ']
      },

    ]
  },
];
