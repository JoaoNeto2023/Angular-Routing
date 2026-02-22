import { Routes } from '@angular/router';
import { ListComponent } from './pages/list/list.component';
import { DetailComponent } from './pages/detail/detail.component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', component: ListComponent },
    { path: 'detail/:id', component: DetailComponent },
    { path: 'admin', component: ListComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: '' }
];