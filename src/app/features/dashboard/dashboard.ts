import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { DashboardService } from '../../core/Services/dashboard.service';
import { DashboardStats } from '../../core/models/dashboard.model';
import { StatsCard } from '../../shared/components/stats-card/stats-card';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, StatsCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  stats?: DashboardStats;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getDashboardStats().subscribe(data => {
      this.stats = data;
    });
  }
}
