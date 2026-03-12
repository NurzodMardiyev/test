import { Routes } from '@angular/router';
import {Root} from './layout/root/root';
import {Dashboard} from './module/dashboard/dashboard';
import {Error401Component} from './component/pages/error/401.component';
import {Error403Component} from './component/pages/error/403.component';
import {Error404Component} from './component/pages/error/404.component';
import {Error500Component} from './component/pages/error/500.component';
import {ShipmentInfo} from './module/shipment-info/shipment-info';
import {authGuard, guestGuard} from './services/auth/auth.guard';
import {Login} from './module/login/login';

export const routes: Routes = [
  {
    path: '401', component: Error401Component,
    data: {
      title: 'Рўйхатдан ўтмаган!'
    }
  },
  {
    path: '403', component: Error403Component,
    data: {
      title: 'Тақиқланган!'
    }
  },
  {
    path: '404', component: Error404Component,
    data: {
      title: 'Саҳифа топилмади!'
    }
  },
  {
    path: '500', component: Error500Component, data: {
      title: 'Сервер хатолиги!'
    }
  },
  {
    path: 'login',
    component: Login,
    canActivate: [guestGuard],
    data: { title: 'Kirish' }
  },
  {
    path: '',
    component: Root,
    canActivate: [authGuard],
    children: [
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},

      {
        path: 'dashboard',
        component: Dashboard,
        data: {
          title: 'Asosiy oyna',
          breadcrumb: 'Asosiy oyna'
        }
      },
      {
        path: 'info',
        component: ShipmentInfo,
        data: { title: 'Yuk ma\'lumoti', breadcrumb: 'Yuk ma\'lumoti' }
      },

    ]
  }
];
