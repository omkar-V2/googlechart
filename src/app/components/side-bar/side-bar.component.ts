import { Component } from '@angular/core';
 
@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css',
  /* add the hosts property below */
  host: {
    'class': 'sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary'  
  }
})
export class SideBarComponent {
 
}