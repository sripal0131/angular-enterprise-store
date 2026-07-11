import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardStats } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  getDashboardStats(): Observable<DashboardStats> {
    return of({
      products: 120,
      orders: 35,
      customers: 52,
    });
  }
}