import { Component } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-sales-chart',
  imports: [BaseChartDirective,MatCardModule],
  templateUrl: './sales-chart.html',
  styleUrl: './sales-chart.scss',
})
export class SalesChart {

  public lineChartType: ChartType = 'line';

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [125000, 142000, 118000, 165000, 181000, 172000],
        label: 'Monthly Sales',
        fill: false,
        tension: 0.3
      }
    ]
  };

}
