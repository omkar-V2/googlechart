import { Component, OnInit } from '@angular/core';
//1. Import the GoogleChartInterface and the ChartDataService
import { GoogleChartsModule, ChartType } from 'angular-google-charts';
import { ChartDataService } from '../../services/chart-data.service'; 

@Component({
  selector: 'app-combo-chart',
  standalone: true,
  imports: [GoogleChartsModule],  //2.  Import GoogleChartsModule
  templateUrl: './combo-chart.component.html',
  styleUrl: './combo-chart.component.css'
})
export class ComboChartComponent {
    
  //3. CREATE BINDING PROPERTIES 
  chartData: any
   
  chartType = ChartType.ComboChart; 
  
  chartColumns = ['Month', 'West', 'Southwest', 'North', 'Southeast']
  chartOptions = {
          title: 'Monthly Sales by Region',
          hAxis: { title: 'Month' },
          vAxis: { title: 'Sales ($)' }, 
          chartArea: { width: '50%' }, 
          seriesType: 'bars',
          series: { 
             3: { type: 'line' }
          }};  
      
   constructor(private chartDataService: ChartDataService) {} //4. Inject the ChartDataService

  ngOnInit() {
    //5.  Fetch data
    this.chartData = this.chartDataService.getComboChartData(); 
  }
}