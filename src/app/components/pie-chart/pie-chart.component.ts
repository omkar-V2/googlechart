import { Component, OnInit } from '@angular/core';
//1. Import the GoogleChartInterface and the ChartDataService
import { GoogleChartsModule, ChartType } from 'angular-google-charts';
import { ChartDataService } from '../../services/chart-data.service'; 

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [GoogleChartsModule],  //2.  Import GoogleChartsModule
  templateUrl: './pie-chart.component.html',
  styleUrl: './pie-chart.component.css'
})
export class PieChartComponent {
  //3. CREATE BINDING PROPERTIES 
  chartData: any
   
  chartType = ChartType.PieChart; 
  
  chartColumns = ['Region', 'Sales']
  chartOptions = { 
        title: 'Sales Percentage by Region (December)',
        chartArea: { width: '70%' }, 
         colors: ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728']
      };
      
   constructor(private chartDataService: ChartDataService) {} //4. Inject the ChartDataService

  ngOnInit() {
    //5.  Fetch data
    this.chartData = this.chartDataService.getPieChartData(); 
  }
}
