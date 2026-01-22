// chart-data.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ChartDataService {
  
  constructor() { }

  getBarChartData() {
    return [
      ['Jan', 24232],
      ['Feb', 56000],
      ['Mar', 34234],
      ['Apr', 18323],
      ['May', 89999],
      ['Jun', 89134], 
      ['Jul', 75344],
      ['Aug', 71000],
      ['Sep', 68000],
      ['Oct', 66000], 
      ['Nov', 72000],
      ['Dec', 81435]
    ];
  }  
  
  getComboChartData() {
    return [
      ['Jan', 6000, 7000, 4500, 6732],
      ['Feb', 15000, 12000, 14000, 15000],
      ['Mar', 9000, 8000, 9000, 8224],
      ['Apr', 4500, 4200, 4500, 4123],
      ['May', 23000, 22000, 21000, 23999],
      ['Jun', 23000, 22000, 21000, 23134],
      ['Jul', 18000, 19000, 17000, 21344],
      ['Aug', 18000, 17000, 17000, 19000],
      ['Sep', 16000, 18000, 15000, 19000],
      ['Oct', 17000, 16000, 15000, 18000],
      ['Nov', 18000, 17000, 17000, 20000],
      ['Dec', 20000, 19000, 21000, 21435]
    ];
  } 
  
  getPieChartData() {
    return [
      ['West', 20000],
      ['Southwest', 19000],
      ['North', 21000],
      ['Southeast', 21435]
    ];
  } 
}