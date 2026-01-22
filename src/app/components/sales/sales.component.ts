import { Component } from '@angular/core';
import { BarChartComponent } from '../bar-chart/bar-chart.component'; 
import { PieChartComponent } from '../pie-chart/pie-chart.component';  
import { ComboChartComponent } from '../combo-chart/combo-chart.component';  //<<< 1. ADD IMPORT

@Component({
  selector: 'app-sales',
  standalone: true,
  
  imports: [BarChartComponent, PieChartComponent, ComboChartComponent], //<<<< 2. ADD ComboChartComponent TO IMPORTS ARRAY
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css'
})
export class SalesComponent { 

}