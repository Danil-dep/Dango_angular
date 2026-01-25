import { Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
    { path: '', component: HeaderComponent },
    { path: 'login', component: LoginComponent },
];
