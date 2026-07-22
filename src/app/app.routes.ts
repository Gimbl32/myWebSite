import { Routes } from '@angular/router';
import {UserComponent} from './features/users/pages/user-component/user-component';
import { HomeComponent } from './features/home/pages/home-component/home-component';
import { MainLayout } from './layout/main-layout/main-layout';
import { AboutComponent } from './features/about/about-component/about-component';

export const routes: Routes = 
[
  
     {
      path: '', component: MainLayout, children: 
      [
        
         {
            path: 'users',
            component: UserComponent,
         
         },
         {
            path:'home',
            component: HomeComponent
         },
         {
            path:'about',
            component:AboutComponent
         }
      ]
     }
]
 