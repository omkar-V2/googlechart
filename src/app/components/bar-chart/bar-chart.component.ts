// bar-chart.component.ts
import { Component, OnInit } from '@angular/core';
//1. Import the GoogleChartInterface and the ChartDataService
import { GoogleChartsModule, ChartType } from 'angular-google-charts';
import { ChartDataService } from '../../services/chart-data.service'; 

@Component({
  standalone: true,
  selector: 'app-bar-chart', 
  templateUrl: './bar-chart.component.html',
  imports: [GoogleChartsModule],  //2.  Import GoogleChartsModule
  styleUrls: ['./bar-chart.component.css']  
})


export class BarChartComponent implements OnInit { 
  
  //3. CREATE BINDING PROPERTIES 
  chartData: any
   
  chartType = ChartType.BarChart; 
  
  chartColumns = ['Month', 'Sales']
  chartOptions = { 
        title: 'Monthly Sales for Last 12 Months',
        hAxis: { title: 'Sales ($)' },
        vAxis: { title: 'Month' }, 
        chartArea: { width: '50%' }, 
        colors: ['#1b9e77']
      };

  constructor(private chartDataService: ChartDataService) {} //4. Inject the ChartDataService

  ngOnInit() {
    //5.  Fetch data
    this.chartData = this.chartDataService.getBarChartData(); 
  }
}