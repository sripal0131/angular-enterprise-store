import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardData } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  getDashboardStats(): Observable<DashboardData> {
    return of({
      products:120,
      orders:35,
      customers:52,

      recentOrders:[
        {
          id:'ORD-1001',
          customer:'John Doe',
          status:'Delivered',
          amount:12500
        },
        {
          id:'ORD-1002',
          customer:'Alice Smith',
          status:'Processing',
          amount:8700
        },
        {
          id:'ORD-1003',
          customer:'Robert Brown',
          status:'Pending',
          amount:4300
        }
      ]
    });
  }
}