import { Component } from '@angular/core';
import {NavigationEnd, Router, RouterLink, RouterLinkActive} from '@angular/router';
import {MenuItem} from 'primeng/api';
import {Button} from 'primeng/button';
import {Ripple} from 'primeng/ripple';
import {DeviceService} from '../device.service';
import {Popover} from 'primeng/popover';

@Component({
  selector: 'app-menues',
  imports: [
    RouterLink,
    RouterLinkActive,
    Ripple
  ],
  templateUrl: './menues.html',
  styleUrl: './menues.scss',
  standalone: true
})
export class Menues {
  activeIndex = 0;

  constructor(
    public deviceService: DeviceService,
    private router: Router)
  {
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        const idx = this.menuItems.findIndex(m =>
          e.urlAfterRedirects.startsWith(m.routerLink)
        );
        if (idx >= 0) this.activeIndex = idx;
      }
    });
  }

  menuItems: MenuItem[] = [
    {
      icon: 'pi pi-home',
      tooltip: 'Dashboard',
      routerLink: '/dashboard'
    },
    {
      icon: 'pi pi-bookmark',
      tooltip: 'Xizmatlar',
      routerLink: '/services'
    },
    {
      icon: 'pi pi-users',
      tooltip: 'Users',
      routerLink: '/users'
    },
    {
      icon: 'pi pi-comments',
      tooltip: 'Messages',
      routerLink: '/messages'
    },
    {
      icon: 'pi pi-calendar',
      tooltip: 'Calendar',
      routerLink: '/calendar'
    }
  ];

}
