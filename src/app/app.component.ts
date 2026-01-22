import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {TopNavComponent} from './components/top-nav/top-nav.component'; 
import {SideBarComponent} from './components/side-bar/side-bar.component'; 
import {FooterComponent} from './components/footer/footer.component'; //IMPORTS FooterComponent
 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TopNavComponent, SideBarComponent, FooterComponent], //IMPORTS FooterComponent
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-app';
}