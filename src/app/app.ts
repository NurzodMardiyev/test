import {Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DeviceDetectorService} from 'ngx-device-detector';
import {TranslateService} from '@ngx-translate/core';
import {PrimengLocaleService} from './config/translate/primeng-locale.service';
import {LanguageService} from './config/translate/language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss'
})
export class App implements OnInit{
  isMobile = false;
  isTablet = false;
  isDesktop = false;

  constructor(
    private deviceService: DeviceDetectorService,
    private translate: TranslateService,
    private languageService: LanguageService,
    private primengLocale: PrimengLocaleService
  ) {
  }

  ngOnInit(): void {
    const lang = (typeof localStorage !== 'undefined' && localStorage.getItem('lang')) || 'oz';
    this.translate.use(lang);
    this.languageService.initLanguage();
    this.primengLocale.setLocale(this.languageService.getCurrentLanguage());

    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.isDesktop = this.deviceService.isDesktop();
  }}
