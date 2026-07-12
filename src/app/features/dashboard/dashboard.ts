import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardData } from '../../core/models/dashboard.model';
import { StatsCard } from '../../shared/components/stats-card/stats-card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { NgClass, CurrencyPipe } from '@angular/common';
import { SalesChart } from '../../shared/components/sales-chart/sales-chart';
@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule,
    MatChipsModule,
    MatTableModule,
    CurrencyPipe,
    NgClass,
    StatsCard,
    SalesChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  stats?: DashboardData;
  displayedColumns: string[] = [
    'id',
    'customer',
    'status',
    'amount'
  ];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getDashboardStats().subscribe(data => {
      this.stats = data;
    });
  }
}
