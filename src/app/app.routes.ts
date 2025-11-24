import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { ResumeComponent } from './resume/resume.component';

export const routes: Routes = [
    {path:'login',component:LoginComponent},
    {path:'home',pathMatch:'full',component:HomeComponent},
     {path:'',pathMatch:'full',component:ResumeComponent}
];
