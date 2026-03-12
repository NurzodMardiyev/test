import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import Chart from 'chart.js/auto';

(window as any).Chart = Chart;

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
