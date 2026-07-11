import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-sidebar',
  imports: [MatSidenavModule, MatListModule, MatIconModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {

  menuItems = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard'
    },
    {
      icon: 'inventory_2',
      label: 'Products',
      route: '/products'
    },
    {
      icon: 'shopping_cart',
      label: 'Orders',
      route: '/orders'
    },
    {
      icon: 'person',
      label: 'Profile',
      route: '/profile'
    },
    {
      icon: 'settings',
      label: 'Settings',
      route: '/settings'
    }
  ];

}
