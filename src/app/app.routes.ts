import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home.component';  //IMPORT HOME COMPONENT
import {SalesComponent} from './components/sales/sales.component';  //IMPORT SALES COMPONENT
 
export const routes: Routes = [
     { path: '', component: HomeComponent },       // Default route
     { path: 'sales', component: SalesComponent }, //Sales route
     { path: '**', redirectTo: '' } // Redirects any unknown route to HomeComponent    
];